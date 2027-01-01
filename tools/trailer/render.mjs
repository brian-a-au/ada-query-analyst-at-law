// Makes the trailer: npm run trailer. Plays tools/trailer/film.js in headless Chromium on a clock this script owns,
// saves each frame, renders the game's sound and the music offline at the same moments, and joins them with ffmpeg.
//
//   npm run trailer                       the whole thing, 1920x1080 at 30 frames a second, into trailer-out/
//   npm run trailer -- --stills 1,8,28.5  only these moments (in seconds), as pictures, to check a shot
//   npm run trailer -- --sound            only the sound, onto the pictures of the last full run
//   npm run trailer -- --sound --music art-src/music/noir.wav   the same with another piece of music, as trailer-out/noir.mp4
//
// The music is tools/trailer/score.mp3 (made with music.mjs). Without that file it is synthesised by score.js, which is
// also the sketch music.mjs sends along, so that a new piece keeps the film's timing.
//
// It also cuts the silent preview for the README (docs/img/trailer.webp) and the still that the trailer page shows
// before it plays, and puts the film where the site serves it: public/trailer.mp4 and public/trailer.jpg.
//
// Nothing is fetched and no paid service is called: art, voices and type are the game's own files.
import { chromium } from 'playwright';
import { createServer } from 'vite';
import { spawn, spawnSync } from 'node:child_process';
import { copyFileSync, existsSync, mkdirSync, readdirSync, rmSync, writeFileSync } from 'node:fs';
import sharp from 'sharp';
import { fileURLToPath } from 'node:url';
import { basename, dirname, extname, resolve } from 'node:path';

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), '../..');
const OUT = resolve(ROOT, 'trailer-out');
const args = process.argv.slice(2);
const stills = args.includes('--stills') ? args[args.indexOf('--stills') + 1].split(',').map(Number) : null;
const soundOnly = args.includes('--sound');
const trial = args.includes('--music') ? resolve(args[args.indexOf('--music') + 1]) : null;
const music = trial ?? (existsSync(resolve(ROOT, 'tools/trailer/score.mp3')) ? resolve(ROOT, 'tools/trailer/score.mp3') : null);
const FPS = 30, WORKERS = 7, RATE = 48000;
mkdirSync(OUT, { recursive: true });

const server = await createServer({ root: ROOT, logLevel: 'error', server: { port: 4890, hmr: false, watch: null } });
await server.listen();
const url = server.resolvedUrls.local[0];
const browser = await chromium.launch({ args: ['--autoplay-policy=no-user-gesture-required', '--force-device-scale-factor=1.5'] });
const problems = [];

/** A page with the film loaded, its clock stopped at zero, and the same "random" numbers every time. */
async function open() {
  const page = await (await browser.newContext({ viewport: { width: 1280, height: 720 }, deviceScaleFactor: 1.5 })).newPage();
  page.on('pageerror', (e) => problems.push(e.message));
  page.on('console', (m) => m.type() === 'error' && problems.push(m.text()));
  await page.route('**/src/main.ts*', (r) => r.fulfill({ contentType: 'text/javascript', body: "import '/tools/trailer/film.js';" }));
  await page.addInitScript((rate) => {
    let seed = 42;
    Math.random = () => ((seed = (seed * 16807) % 2147483647) / 2147483647);
    // The game's sound goes into an offline recording whose clock is the film's.
    const off = new OfflineAudioContext(2, rate * 75, rate);
    window.__off = off; window.__t = 0;
    Object.defineProperty(off, 'state', { get: () => 'running' });
    Object.defineProperty(off, 'currentTime', { get: () => window.__t });
    window.AudioContext = function () { return off; };
    // "Start now" (no time, or 0) means now in the film, not the start of the recording.
    for (const m of ['start', 'stop']) {
      const o = AudioBufferSourceNode.prototype[m];
      AudioBufferSourceNode.prototype[m] = function (t, ...r) { return o.call(this, t || window.__t, ...r); };
    }
    // The film's clock. From `__begin` on, timers fire only when `__to` moves the time forward, in order and at their
    // exact moment, however long a frame takes to draw. CSS animations and transitions are held still and set to it too.
    const jobs = new Map(), born = new WeakMap(), done = new WeakSet();
    let id = 1e6, now = 0, frame = 0;
    window.__begin = () => {
      const from = performance.now(), date = Date.now();
      const add = (f, ms, every, a) => (jobs.set(++id, { f: () => f(...a), at: now + Math.max(ms || 0, every ? 1 : 0), every, id }), id);
      const [stopT, stopI] = [clearTimeout.bind(window), clearInterval.bind(window)];
      window.setTimeout = (f, ms, ...a) => add(f, ms, 0, a);
      window.setInterval = (f, ms, ...a) => add(f, ms, Math.max(ms || 0, 1), a);
      window.requestAnimationFrame = (f) => add(() => f(from + now), 16, 0, []);
      window.clearTimeout = (n) => { if (!jobs.delete(n)) stopT(n); };
      window.clearInterval = (n) => { if (!jobs.delete(n)) stopI(n); };
      window.cancelAnimationFrame = (n) => jobs.delete(n);
      performance.now = () => from + now;
      Date.now = () => date + now;
    };
    const settle = async () => { for (let i = 0; i < 25; i++) await null; };
    const hold = () => {
      for (const a of document.getAnimations()) {
        if (done.has(a)) continue;
        if (!born.has(a)) { born.set(a, now); a.pause(); }
        const end = a.effect.getComputedTiming().endTime, t = now - born.get(a);
        if (t >= end) { done.add(a); a.finish(); } else a.currentTime = t;
      }
    };
    /** Plays up to frame `n`, one frame at a time. */
    window.__to = async (n, fps) => {
      for (; frame <= n; frame++) {
        const t = (frame * 1000) / fps;
        for (;;) {
          let next = null;
          for (const j of jobs.values()) if (j.at <= t && (!next || j.at < next.at || (j.at === next.at && j.id < next.id))) next = j;
          if (!next) break;
          now = next.at; window.__t = now / 1000;
          if (next.every) next.at += next.every; else jobs.delete(next.id);
          next.f();
          await settle();
        }
        now = t; window.__t = t / 1000;
        hold();
      }
    };
  }, RATE);
  await page.goto(url);
  await page.waitForFunction(() => window.__film);
  const ready = page.evaluate(() => window.__film.ready().then(() => { window.__ready = true; }));
  await ready;
  await page.waitForTimeout(1500); // the voice clips finish decoding
  await page.evaluate(() => { window.__begin(); window.__film.start(); });
  return page;
}
let ms = 0;
/** Plays up to frame `n`. */
const go = (page, n) => page.evaluate(([f, fps]) => window.__to(f, fps), [n, FPS]);
async function shooter(page) {
  const cdp = await page.context().newCDPSession(page);
  return async () => Buffer.from((await cdp.send('Page.captureScreenshot', { format: 'jpeg', quality: 95, optimizeForSpeed: true, fromSurface: true, captureBeyondViewport: false })).data, 'base64');
}

const wav = (l, r) => {
  const n = l.length, b = Buffer.alloc(44 + n * 8);
  b.write('RIFF', 0); b.writeUInt32LE(36 + n * 8, 4); b.write('WAVEfmt ', 8); b.writeUInt32LE(16, 16); b.writeUInt16LE(3, 20); b.writeUInt16LE(2, 22);
  b.writeUInt32LE(RATE, 24); b.writeUInt32LE(RATE * 8, 28); b.writeUInt16LE(8, 32); b.writeUInt16LE(32, 34); b.write('data', 36); b.writeUInt32LE(n * 8, 40);
  for (let i = 0; i < n; i++) { b.writeFloatLE(l[i], 44 + i * 8); b.writeFloatLE(r[i], 48 + i * 8); }
  return b;
};
const channels = (page, expr) => page.evaluate(async (e) => {
  const buf = await (0, eval)(e)();
  const b64 = (a) => { const u = new Uint8Array(a.buffer); let s = ''; for (let i = 0; i < u.length; i += 32768) s += String.fromCharCode(...u.subarray(i, i + 32768)); return btoa(s); };
  return [b64(buf.getChannelData(0)), b64(buf.getChannelData(1))];
}, expr).then((c) => c.map((x) => { const b = Buffer.from(x, 'base64'); return new Float32Array(b.buffer.slice(b.byteOffset, b.byteOffset + b.length)); }));
const ff = (a) => { const r = spawnSync('ffmpeg', ['-hide_banner', '-loglevel', 'error', '-y', ...a], { stdio: ['ignore', 'inherit', 'inherit'] }); if (r.status) throw new Error(`ffmpeg failed: ${a.join(' ')}`); };

const probe = await open();
const total = Math.round((await probe.evaluate(() => window.__film.LENGTH)) * FPS);

if (stills) {
  const shoot = await shooter(probe);
  const want = new Map(stills.map((s) => [Math.round(s * FPS), s]));
  for (const [f, name] of [...want].sort((a, b) => a[0] - b[0])) { await go(probe, f); writeFileSync(resolve(OUT, `still-${String(name).padStart(5, '0')}.jpg`), await shoot()); }
} else {
  ms = Date.now();
  const sound = async () => {
    await go(probe, total);
    writeFileSync(resolve(OUT, 'game.wav'), wav(...await channels(probe, '() => window.__off.startRendering()')));
    writeFileSync(resolve(OUT, 'score.wav'), wav(...await channels(probe, `async () => { const { score } = await import('/tools/trailer/score.js'); const c = new OfflineAudioContext(2, ${RATE * 75}, ${RATE}); score(c); return c.startRendering(); }`)));
  };
  // Each worker plays the whole film and saves only its own part.
  const part = async (w) => {
    const page = await open(), shoot = await shooter(page);
    const a = Math.round((w * total) / WORKERS), b = Math.round(((w + 1) * total) / WORKERS);
    const enc = spawn('ffmpeg', ['-hide_banner', '-loglevel', 'error', '-y', '-f', 'image2pipe', '-c:v', 'mjpeg', '-framerate', String(FPS), '-i', '-', '-c:v', 'libx264', '-preset', 'fast', '-crf', '12', '-pix_fmt', 'yuv420p', resolve(OUT, `part-${w}.mp4`)], { stdio: ['pipe', 'inherit', 'inherit'] });
    for (let f = a; f < b; f++) { await go(page, f); if (!enc.stdin.write(await shoot())) await new Promise((r) => enc.stdin.once('drain', r)); }
    enc.stdin.end();
    await new Promise((r) => enc.on('close', r));
    await page.close();
  };
  await Promise.all([sound(), ...(soundOnly ? [] : Array.from({ length: WORKERS }, (_, w) => part(w)))]);
  if (!soundOnly) writeFileSync(resolve(OUT, 'parts.txt'), Array.from({ length: WORKERS }, (_, w) => `file 'part-${w}.mp4'`).join('\n'));
  const name = trial ? basename(trial, extname(trial)) : 'trailer';
  // The music dips under the voices and effects, and the whole is set to the loudness streaming sites use.
  ff(['-i', resolve(OUT, 'game.wav'), '-i', music ?? resolve(OUT, 'score.wav'), '-filter_complex',
    `[0:a]volume=2.6,alimiter=limit=0.9,asplit[g][key];[1:a]aresample=${RATE},apad,atrim=0:75,volume=${music ? 1.15 : 1}[s];[s][key]sidechaincompress=threshold=0.12:ratio=5:attack=8:release=260[m];[g][m]amix=inputs=2:normalize=0,loudnorm=I=-15:TP=-1.5:LRA=11,afade=t=out:st=72.8:d=0.7`,
    '-ar', String(RATE), '-t', String(total / FPS), resolve(OUT, `mix-${name}.wav`)]);
  if (!soundOnly) {
    ff(['-f', 'concat', '-i', resolve(OUT, 'parts.txt'), '-c:v', 'libx264', '-preset', 'slow', '-crf', '25', '-pix_fmt', 'yuv420p', '-map_metadata', '-1', resolve(OUT, 'picture.mp4')]);
    for (let w = 0; w < WORKERS; w++) rmSync(resolve(OUT, `part-${w}.mp4`));
    rmSync(resolve(OUT, 'parts.txt'));
  }
  ff(['-i', resolve(OUT, 'picture.mp4'), '-i', resolve(OUT, `mix-${name}.wav`), '-map', '0:v', '-map', '1:a', '-c:v', 'copy', '-c:a', 'aac', '-b:a', '160k', '-movflags', '+faststart', '-map_metadata', '-1', '-shortest', resolve(OUT, `${name}.mp4`)]);
  if (!soundOnly) {
    // The preview: the loudest moments, small, silent, ten frames a second. GitHub plays it in a README, unlike a video.
    const CUTS = [[7.4, 8.9], [9.2, 10.6], [11.1, 12.6], [16.2, 16.9], [17.5, 18.9], [19.3, 20.3], [28, 30.9], [31.2, 32.4], [39.3, 41.3], [48.3, 49.7], [57, 58.2], [61.2, 63.7], [68.2, 70.6]];
    const dir = resolve(OUT, 'loop'), film = resolve(OUT, 'trailer.mp4');
    rmSync(dir, { recursive: true, force: true }); mkdirSync(dir);
    ff(['-i', film, '-vf', `select='${CUTS.map(([a, b]) => `between(t,${a},${b})`).join('+')}',setpts=N/${FPS}/TB,fps=10,scale=800:-1:flags=lanczos`, resolve(dir, '%04d.png')]);
    const frames = readdirSync(dir).sort().map((f) => resolve(dir, f));
    await sharp(frames, { join: { animated: true } }).webp({ quality: 72, effort: 4, delay: frames.map(() => 100), loop: 0 }).toFile(resolve(ROOT, 'docs/img/trailer.webp'));
    ff(['-ss', '71.5', '-i', film, '-frames:v', '1', '-vf', 'scale=1280:-1', '-q:v', '4', '-update', '1', resolve(ROOT, 'public/trailer.jpg')]);
    rmSync(dir, { recursive: true, force: true });
  }
  if (!trial) copyFileSync(resolve(OUT, 'trailer.mp4'), resolve(ROOT, 'public/trailer.mp4'));
  console.log(`trailer-out/${name}.mp4, ${total / FPS} seconds, made in ${Math.round((Date.now() - ms) / 1000)}s`);
}
await browser.close();
await server.close();
if (problems.length) { console.error('Problems:', [...new Set(problems)].join('\n')); process.exit(1); }
