#!/usr/bin/env node
/**
 * How loud everything is. Plays the effects, the voices, the text blips, the music and the room tones through the game's
 * own mixer (src/ui/audio.ts) in a headless browser, records what comes out, and prints the loudness of each: the loudest
 * 400 milliseconds in LUFS, which is close to how loud a short sound seems, and the peak. Free: it makes no new audio.
 *
 *   npm run sound:levels                 everything, by group, loudest first
 *   npm run sound:levels -- --keep       also leaves the recordings in sound-out/
 *
 * Takes about a minute. Needs ffmpeg and Playwright's Chromium.
 */
import { createServer } from 'vite';
import { chromium } from 'playwright';
import { execFile } from 'node:child_process';
import { mkdirSync, rmSync, writeFileSync } from 'node:fs';
import { promisify } from 'node:util';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..');
const OUT = path.join(ROOT, 'sound-out');
const keep = process.argv.includes('--keep');
rmSync(OUT, { recursive: true, force: true });
mkdirSync(OUT, { recursive: true });

const server = await createServer({ root: ROOT, logLevel: 'error', server: { port: 4880, hmr: false, watch: null } });
await server.listen();
const { REACTIONS } = await server.ssrLoadModule('/src/data/reactions.ts');
const { CUES, TRACKS, ROOMS } = await server.ssrLoadModule('/src/ui/audio.ts');

/** What to play, how, and for how long to listen. */
const jobs = [
  ...CUES.map((c) => ({ group: 'effect', name: c, ms: 1500, run: ['play', c] })),
  ...['ada/objection', 'ada/hold-it', 'ada/because', 'ada/does-not-tie-out', 'hunter14/hold-it', 'hunter14/because', 'bea/contradiction'].map((k) => ({ group: 'callout', name: k, ms: 1900, run: ['playVoice', k, 1] })),
  ...Object.entries(REACTIONS).flatMap(([who, set]) => Object.entries(set).map(([n, r]) => ({ group: r.opens ? 'ruling' : n === 'broken' ? 'cry' : 'reaction', name: `${who}/${n}`, ms: 1500, run: ['playVoice', `${who}/re-${n}`, r.opens ? 'RULING' : n === 'broken' ? 'CRY' : 'REACTION'] }))),
  ...['square', 'triangle', 'sawtooth', 'sine'].map((wave) => ({ group: 'text', name: `blips ${wave}`, ms: 1500, run: ['blips', wave] })),
  ...TRACKS.map((t) => ({ group: 'music', name: t, ms: 6000, run: ['setMusic', t] })),
  ...ROOMS.map((r) => ({ group: 'room', name: r, ms: 3500, run: ['setAmbience', r] })),
];
const PAGES = 9;
const browser = await chromium.launch({ args: ['--autoplay-policy=no-user-gesture-required', '--disable-audio-output'] });
const url = server.resolvedUrls.local[0];

async function worker(list) {
  const page = await browser.newPage();
  await page.addInitScript(() => {
    // Everything on its way to the speakers is also written down.
    const connect = AudioNode.prototype.connect;
    AudioNode.prototype.connect = function (to, ...rest) {
      if (to instanceof AudioDestinationNode && !window.__tap) {
        const c = this.context;
        const tap = (window.__tap = c.createScriptProcessor(4096, 1, 1));
        window.__rate = c.sampleRate;
        window.__pcm = null;
        tap.onaudioprocess = (e) => window.__pcm?.push(e.inputBuffer.getChannelData(0).slice());
        connect.call(this, tap);
        connect.call(tap, to);
      }
      return connect.call(this, to, ...rest);
    };
  });
  await page.goto(`${url}licenses/`).catch(() => undefined);
  await page.goto(`${url}404.html`);
  await page.evaluate(async () => {
    window.A = await import('/src/ui/audio.ts');
    A.unlockAudio();
  });
  for (const j of list) {
    const data = await page.evaluate(async ({ run: [fn, a, b], ms }) => {
      const rest = (n) => new Promise((r) => setTimeout(r, n));
      const level = b === 'RULING' ? A.LEVELS.ruling : b === 'REACTION' ? A.LEVELS.reaction : b === 'CRY' ? A.LEVELS.cry : b;
      if (fn === 'playVoice') {
        A.preloadVoices([a]);
        await rest(250);
      }
      if (fn === 'setMusic') {
        A.setMusic(a);
        await rest(2600);
      }
      if (fn === 'setAmbience') {
        A.setAmbience(a);
        await rest(1200);
      }
      window.__pcm = [];
      if (fn === 'play') A.play(a);
      if (fn === 'playVoice') A.playVoice(a, level);
      const t = fn === 'blips' ? setInterval(() => A.blip({ pitch: 220, wave: a }), 30) : 0;
      await rest(ms);
      clearInterval(t);
      const got = window.__pcm;
      window.__pcm = null;
      if (fn === 'setMusic') A.setMusic(null);
      if (fn === 'setAmbience') A.setAmbience(null);
      await rest(fn === 'setMusic' ? 1600 : 350);
      const all = new Int16Array(got.reduce((n, x) => n + x.length, 0));
      let i = 0;
      for (const x of got) for (const v of x) all[i++] = Math.max(-1, Math.min(1, v)) * 32767;
      let s = '';
      const bytes = new Uint8Array(all.buffer);
      for (let k = 0; k < bytes.length; k += 0x8000) s += String.fromCharCode(...bytes.subarray(k, k + 0x8000));
      return { rate: window.__rate, pcm: btoa(s) };
    }, j);
    j.file = path.join(OUT, `${j.group}-${j.name.replace(/\W+/g, '-')}.pcm`);
    j.rate = data.rate;
    writeFileSync(j.file, Buffer.from(data.pcm, 'base64'));
  }
  await page.close();
}
const longest = [...jobs].sort((a, b) => b.ms - a.ms);
await Promise.all(Array.from({ length: PAGES }, (_, i) => worker(longest.filter((_, k) => k % PAGES === i))));
await browser.close();
await server.close();

const run = promisify(execFile);
await Promise.all(
  jobs.map(async (j) => {
    // Silence after it, so the 400ms window has room even for a tick.
    const { stderr } = await run('ffmpeg', ['-hide_banner', '-v', 'verbose', '-f', 's16le', '-ar', String(j.rate), '-ac', '1', '-i', j.file, '-af', 'apad=pad_dur=0.5,ebur128=peak=sample', '-f', 'null', '-'], { maxBuffer: 1 << 26 }).catch((e) => e);
    j.loud = Math.max(-99, ...[...String(stderr).matchAll(/ M:\s*(-?[\d.]+)/g)].map((m) => Number(m[1])));
    j.peak = Number(/Peak:\s*(-?[\d.]+|-inf)/.exec(String(stderr))?.[1] ?? NaN);
  }),
);
for (const g of [...new Set(jobs.map((j) => j.group))]) {
  const l = jobs.filter((j) => j.group === g).sort((a, b) => b.loud - a.loud);
  const mid = l[l.length >> 1].loud;
  console.log(`\n${g}  (middle ${mid.toFixed(1)} LUFS)`);
  for (const j of l) console.log(`  ${j.loud.toFixed(1).padStart(6)}  peak ${String(j.peak).padStart(6)}  ${j.name}`);
}
if (!keep) rmSync(OUT, { recursive: true, force: true });
