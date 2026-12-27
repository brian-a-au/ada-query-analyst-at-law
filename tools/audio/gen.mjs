#!/usr/bin/env node
/**
 * Voice pipeline: Gemini speech generation → trim and level → game-ready WAV.
 *
 *   node tools/audio/gen.mjs list                 every callout, by speaker, and which clips exist
 *   node tools/audio/gen.mjs test                 two takes of "Objection!" to check your key and compare deliveries
 *   node tools/audio/gen.mjs make [who…]          generate the missing clips, then pack them
 *        [--only objection,hold-it] [--force] [--tag] [--no-tag]
 *   node tools/audio/gen.mjs pack                 trim and level every raw clip again (after changing PACK)
 *   node tools/audio/gen.mjs review               build art-src/voice.html to listen to everything
 *
 * The lines are read from the case scripts (shoutsOf in src/engine/walk.ts), so nothing is listed by hand.
 * Raw takes live in art-src/voice/ (git-ignored). Packed clips live in src/assets/audio/voice/<who>/<line>.wav
 * and are committed. Existing takes are skipped unless --force.
 * Reads GEMINI_API_KEY from .env. Model: GEMINI_TTS_MODEL, else the first of MODELS that answers.
 */
import { readFile, writeFile, mkdir, readdir, access } from 'node:fs/promises';
import { realpathSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { MODELS, VOICES, QUESTION_STYLE, USE_SHOUT_TAG, ACRONYMS, SAY, PACK, TAKES } from './config.mjs';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..');
const RAW = path.join(ROOT, 'art-src/voice');
const OUT = path.join(ROOT, 'src/assets/audio/voice');
const API = process.env.GEMINI_API_BASE || 'https://generativelanguage.googleapis.com/v1beta';
const RATE = 24000;

// ------------------------------------------------------------------ setup

async function loadEnv() {
  try {
    const text = await readFile(path.join(ROOT, '.env'), 'utf8');
    for (const line of text.split(/\r?\n/)) {
      const m = line.match(/^\s*([A-Z0-9_]+)\s*=\s*(.*)\s*$/);
      if (m && !process.env[m[1]]) process.env[m[1]] = m[2].replace(/^['"]|['"]$/g, '');
    }
  } catch {
    /* no .env: rely on the environment */
  }
}

const args = process.argv.slice(2);
const cmd = args[0];
const flags = {};
const rest = [];
for (let i = 1; i < args.length; i++) {
  if (args[i].startsWith('--')) {
    const k = args[i].slice(2);
    const v = args[i + 1] && !args[i + 1].startsWith('--') ? args[++i] : true;
    flags[k] = v;
  } else rest.push(args[i]);
}

const exists = async (p) => access(p).then(() => true, () => false);
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const rel = (p) => path.relative(ROOT, p);
let made = 0;
/** Who has spoken reactions, and their names: they are packed quieter than a callout ("RE-CUT THE CHART!" also starts with re-). */
const REACTORS = {};

// ------------------------------------------------------------------ the lines

/** Every callout in every case (main game, New Game+ and its opening), read from the scripts through Vite. */
async function lines() {
  const { createServer } = await import('vite');
  const server = await createServer({ root: ROOT, server: { middlewareMode: true, hmr: false, ws: false }, appType: 'custom', logLevel: 'error', optimizeDeps: { noDiscovery: true, include: [] } });
  try {
    const cases = await server.ssrLoadModule('/src/data/cases/index.ts');
    const walk = await server.ssrLoadModule('/src/engine/walk.ts');
    const all = new Map();
    for (const c of [...cases.CASES, ...cases.PLUS_CASES, cases.PLUS_INTRO]) for (const s of walk.shoutsOf(c)) if (!all.has(s.key)) all.set(s.key, s);
    // The spoken reactions: re-order, re-order.2 and so on.
    const { REACTIONS } = await server.ssrLoadModule('/src/data/reactions.ts');
    for (const [who, set] of Object.entries(REACTIONS)) REACTORS[who] = new Set(Object.keys(set));
    const reactions = Object.entries(REACTIONS).flatMap(([who, set]) =>
      Object.entries(set).flatMap(([name, r]) => Array.from({ length: r.takes }, (_, i) => {
        // A take after the first has words of its own (`more`), or says the same thing another way.
        const [text, note] = i ? (r.more?.[i - 1] ?? [r.text, `${r.note} Take ${i + 1}: noticeably different timing and pitch from the obvious reading.`]) : [r.text, r.note];
        return { who, text, note, plain: true, line: `re-${name}`, slug: `re-${name}${i ? `.${i + 1}` : ''}`, key: `${who}/re-${name}` };
      })),
    );
    return [...reactions, ...[...all.values()].flatMap((s) => {
      const line = s.key.split('/')[1];
      // The extra takes of a callout that comes up often: hold-it.2, hold-it.3 and so on.
      return [{ ...s, line, slug: line }, ...(TAKES[s.key] ?? []).map((note, i) => ({ ...s, line, slug: `${line}.${i + 2}`, note }))];
    })];
  } finally {
    await server.close();
  }
}

/** "WHERE'S THE DENOMINATOR?!" → "Where's the denominator?!". Acronyms keep their capitals so they are read as letters. */
export function spoken(text) {
  if (SAY[text]) return SAY[text];
  const lower = text.toLowerCase().replace(/\b[a-z0-9]+\b/g, (w) => (ACRONYMS.includes(w.toUpperCase()) ? w.toUpperCase() : w));
  return lower.replace(/^[^a-zA-Z0-9]*[a-z]/, (m) => m.toUpperCase()).replace(/\bi\b/g, 'I');
}

const styleFor = (who, text, note, plain) => `${(plain && VOICES[who].react) || VOICES[who].style}${/\?/.test(text) && !plain ? ` ${QUESTION_STYLE}` : ''}${note ? ` ${note}` : ''}`;

// ------------------------------------------------------------------ Gemini

async function post(url, body) {
  const res = await fetch(url, { method: 'POST', headers: { 'Content-Type': 'application/json', 'x-goog-api-key': process.env.GEMINI_API_KEY }, body: JSON.stringify(body) });
  const text = await res.text();
  let json = null;
  try {
    json = JSON.parse(text);
  } catch {
    /* not JSON */
  }
  return { status: res.status, json, text };
}

function findAudio(json) {
  for (const cand of json?.candidates ?? []) {
    for (const p of cand.content?.parts ?? []) {
      const d = p.inlineData ?? p.inline_data;
      if (d?.data) return { data: Buffer.from(d.data, 'base64'), mime: d.mimeType ?? d.mime_type ?? '' };
    }
  }
  return null;
}

/** The two request shapes: current models take the style as metadata, earlier ones as a spoken direction in front of the line. */
const SHAPES = {
  metadata: (say, style, voice) => ({
    contents: [{ role: 'user', parts: [{ text: say, speech_metadata: { style } }] }],
    generationConfig: { responseModalities: ['AUDIO'], speechConfig: { voiceConfig: { voice } } },
  }),
  directed: (say, style, voice) => ({
    contents: [{ parts: [{ text: `${style} Say only this: ${say.replace(/<[^>]+>\s*/g, '')}` }] }],
    generationConfig: { responseModalities: ['AUDIO'], speechConfig: { voiceConfig: { prebuiltVoiceConfig: { voiceName: voice } } } },
  }),
};

/** The model and request shape that worked, kept for the rest of the run. */
let route = null;

async function speak(say, style, voice) {
  const models = process.env.GEMINI_TTS_MODEL ? [process.env.GEMINI_TTS_MODEL] : MODELS;
  const routes = route ? [route] : models.flatMap((model) => (/gemini-(2\.5|3\.1)/.test(model) ? [{ model, shape: 'directed' }] : [{ model, shape: 'metadata' }, { model, shape: 'directed' }]));
  let last = '';
  for (const r of routes) {
    for (let attempt = 1; attempt <= 4; attempt++) {
      const res = await post(`${API}/models/${r.model}:generateContent`, SHAPES[r.shape](say, style, voice));
      const audio = findAudio(res.json);
      if (res.status === 200 && audio) {
        if (!route) console.log(`  (using ${r.model})`);
        route = r;
        made++;
        return toPcm(audio);
      }
      last = `${r.model}: ${res.status} ${res.json?.error?.message ?? res.text.slice(0, 200)}`;
      if (res.status === 429 || res.status >= 500) {
        console.log(`  …busy (${res.status}), retrying in ${attempt * 10}s`);
        await sleep(attempt * 10_000);
        continue;
      }
      if (res.status === 200) {
        console.log('  …no audio came back. Retrying.');
        continue;
      }
      if (res.status === 401 || res.status === 403) throw new Error(`Gemini refused the key (${res.status}): ${res.json?.error?.message ?? ''}`);
      break; // 400 or 404: this model or request shape is not available, try the next
    }
  }
  throw new Error(`No speech model answered. Last reply: ${last}`);
}

// ------------------------------------------------------------------ audio

/** Samples (16-bit mono) out of whatever came back: a WAV file, or bare PCM. */
function toPcm({ data, mime }) {
  let rate = Number(/rate=(\d+)/.exec(mime)?.[1]) || RATE;
  let body = data;
  if (data.subarray(0, 4).toString() === 'RIFF') {
    let channels = 1;
    let bits = 16;
    for (let i = 12; i + 8 <= data.length; ) {
      const id = data.subarray(i, i + 4).toString();
      const size = data.readUInt32LE(i + 4);
      if (id === 'fmt ') {
        channels = data.readUInt16LE(i + 10);
        rate = data.readUInt32LE(i + 12);
        bits = data.readUInt16LE(i + 22);
      }
      if (id === 'data') {
        body = data.subarray(i + 8, Math.min(i + 8 + size, data.length));
        break;
      }
      i += 8 + size + (size % 2);
    }
    if (bits !== 16) throw new Error(`Expected 16-bit audio, got ${bits}-bit.`);
    if (channels > 1) {
      const mono = Buffer.alloc(Math.floor(body.length / 2 / channels) * 2);
      for (let i = 0; i < mono.length / 2; i++) mono.writeInt16LE(body.readInt16LE(i * 2 * channels), i * 2);
      body = mono;
    }
  }
  const pcm = new Int16Array(Math.floor(body.length / 2));
  for (let i = 0; i < pcm.length; i++) pcm[i] = body.readInt16LE(i * 2);
  return { pcm, rate };
}

function wav({ pcm, rate }) {
  const b = Buffer.alloc(44 + pcm.length * 2);
  b.write('RIFF', 0);
  b.writeUInt32LE(36 + pcm.length * 2, 4);
  b.write('WAVEfmt ', 8);
  b.writeUInt32LE(16, 16);
  b.writeUInt16LE(1, 20);
  b.writeUInt16LE(1, 22);
  b.writeUInt32LE(rate, 24);
  b.writeUInt32LE(rate * 2, 28);
  b.writeUInt16LE(2, 32);
  b.writeUInt16LE(16, 34);
  b.write('data', 36);
  b.writeUInt32LE(pcm.length * 2, 40);
  for (let i = 0; i < pcm.length; i++) b.writeInt16LE(pcm[i], 44 + i * 2);
  return b;
}

/** One biquad over the samples. */
function biquad(x, [b0, b1, b2, a1, a2]) {
  const y = new Float64Array(x.length);
  let x1 = 0, x2 = 0, y1 = 0, y2 = 0;
  for (let i = 0; i < x.length; i++) {
    y[i] = b0 * x[i] + b1 * x1 + b2 * x2 - a1 * y1 - a2 * y2;
    x2 = x1; x1 = x[i]; y2 = y1; y1 = y[i];
  }
  return y;
}

/**
 * How loud a clip seems, in LUFS: its loudest 400 milliseconds after the filters of ITU-R BS.1770 (a lift above 1.7 kHz,
 * a cut below 40 Hz). Two clips with the same peak can be 13 dB apart by this measure, a hum against a short "Ha!".
 */
export function loudness({ pcm, rate }) {
  const x = Float64Array.from(pcm, (v) => v / 32768);
  const shelf = () => {
    const K = Math.tan((Math.PI * 1681.974) / rate), Q = 0.7071752, Vh = 10 ** (3.99984385 / 20), Vb = Vh ** 0.4996667741, a0 = 1 + K / Q + K * K;
    return [(Vh + (Vb * K) / Q + K * K) / a0, (2 * (K * K - Vh)) / a0, (Vh - (Vb * K) / Q + K * K) / a0, (2 * (K * K - 1)) / a0, (1 - K / Q + K * K) / a0];
  };
  const high = () => {
    const K = Math.tan((Math.PI * 38.13547) / rate), Q = 0.5003270, a0 = 1 + K / Q + K * K;
    return [1, -2, 1, (2 * (K * K - 1)) / a0, (1 - K / Q + K * K) / a0];
  };
  const y = biquad(biquad(x, shelf()), high());
  const n = Math.round(0.4 * rate);
  let sum = 0, most = 0;
  for (let i = 0; i < y.length; i++) {
    sum += y[i] ** 2 - (i >= n ? y[i - n] ** 2 : 0);
    most = Math.max(most, sum);
  }
  return -0.691 + 10 * Math.log10(most / n + 1e-12);
}

/** Cuts the quiet off both ends, brings the clip to a loudness (its peaks are rounded off, never past PACK.peak) and fades the edges so nothing clicks. */
export function tidy({ pcm, rate }, lufs = PACK.callout) {
  let peak = 0;
  for (const s of pcm) peak = Math.max(peak, Math.abs(s));
  if (peak < 200) throw new Error('The take is silent.');
  const floor = peak * 0.03;
  let a = 0;
  let z = pcm.length - 1;
  while (a < z && Math.abs(pcm[a]) < floor) a++;
  while (z > a && Math.abs(pcm[z]) < floor) z--;
  a = Math.max(0, a - Math.round((PACK.headMs / 1000) * rate));
  z = Math.min(pcm.length - 1, z + Math.round((PACK.tailMs / 1000) * rate));
  const out = new Int16Array(z - a + 1);
  const gain = 10 ** ((lufs - loudness({ pcm: pcm.subarray(a, z + 1), rate })) / 20);
  // Straight up to three quarters of the ceiling, and bent towards it from there.
  const top = PACK.peak;
  const knee = top * 0.75;
  const soft = (v) => (Math.abs(v) <= knee ? v : Math.sign(v) * (knee + (top - knee) * Math.tanh((Math.abs(v) - knee) / (top - knee))));
  const fade = Math.min(Math.round(0.006 * rate), out.length >> 1);
  for (let i = 0; i < out.length; i++) {
    const edge = Math.min(1, i / fade, (out.length - 1 - i) / fade);
    out[i] = Math.round(soft((pcm[a + i] / 32768) * gain) * 32767 * edge);
  }
  return { pcm: out, rate };
}

/** A cry is quick: silence inside it longer than PACK.pauseMs is cut down to that, which cannot be heard, since both sides of the cut are silent. */
export function hurry({ pcm, rate }) {
  const win = Math.round(0.01 * rate);
  let peak = 0;
  for (const s of pcm) peak = Math.max(peak, Math.abs(s));
  const quiet = (i) => {
    for (let k = i; k < Math.min(i + win, pcm.length); k++) if (Math.abs(pcm[k]) > peak * 0.03) return false;
    return true;
  };
  const most = Math.round((PACK.pauseMs / 1000 / 0.01));
  const keep = [];
  for (let i = 0; i < pcm.length; ) {
    let n = 0;
    while (i + n * win < pcm.length && quiet(i + n * win)) n++;
    // The quiet at either end is the clip's own edge, and tidy sees to it.
    const inside = i > 0 && i + n * win < pcm.length;
    const take = inside && n > most ? most : Math.max(n, 1);
    for (let k = i; k < Math.min(i + take * win, pcm.length); k++) keep.push(pcm[k]);
    i += Math.max(n, 1) * win;
  }
  return { pcm: Int16Array.from(keep), rate };
}

const seconds = (c) => c.pcm.length / c.rate;

async function write(file, clip) {
  await mkdir(path.dirname(file), { recursive: true });
  await writeFile(file, wav(clip));
}

async function packOne(who, slug) {
  const raw = toPcm({ data: await readFile(path.join(RAW, who, `${slug}.wav`)), mime: '' });
  const clip = tidy(/^re-broken\b/.test(slug) ? hurry(raw) : raw, slug.startsWith('re-') && who in REACTORS && REACTORS[who].has(slug.replace(/^re-|\.\d+$/g, '')) ? PACK.reaction : PACK.callout);
  await write(path.join(OUT, who, `${slug}.wav`), clip);
  const s = seconds(clip);
  console.log(`  ✓ ${rel(path.join(OUT, who, `${slug}.wav`))}  ${s.toFixed(2)}s${s > PACK.maxSeconds ? '  ⚠ long: the model may have added words. Listen, then redo it with --only ' + slug + ' --force' : ''}`);
}

// ------------------------------------------------------------------ commands

function needKey() {
  if (!process.env.GEMINI_API_KEY) throw new Error('GEMINI_API_KEY is not set. Put it in .env (see tools/art/README.md).');
}

async function cmdList() {
  const all = await lines();
  const by = {};
  for (const l of all) (by[l.who] ??= []).push(l);
  let have = 0;
  for (const [who, list] of Object.entries(by)) {
    console.log(`\n${who}  (${VOICES[who] ? `voice: ${VOICES[who].voice}` : 'NO VOICE CAST: add one to VOICES in tools/audio/config.mjs'})  ${list.length} lines`);
    for (const l of list) {
      const done = await exists(path.join(OUT, who, `${l.slug}.wav`));
      if (done) have++;
      console.log(`  ${done ? '✓' : '·'} ${l.slug.padEnd(28)} "${spoken(l.text)}"`);
    }
  }
  console.log(`\n${have} of ${all.length} clips made.`);
}

async function cmdTest() {
  needKey();
  const who = rest[0] && VOICES[rest[0]] ? rest[0] : 'ada';
  for (const [name, say] of [
    ['plain', 'Objection!'],
    ['tagged', '<shout> Objection!'],
  ]) {
    console.log(`Test (${name}): ${who}, "${say}"`);
    const clip = tidy(await speak(say, styleFor(who, 'OBJECTION!'), VOICES[who].voice));
    const f = path.join(RAW, `test-${name}.wav`);
    await write(f, clip);
    console.log(`  ✓ ${rel(f)}  ${seconds(clip).toFixed(2)}s`);
  }
  console.log('\nListen to both. If "tagged" sounds better, set USE_SHOUT_TAG to true in tools/audio/config.mjs (or pass --tag to make).');
}

async function cmdMake() {
  needKey();
  const all = await lines();
  const only = typeof flags.only === 'string' ? flags.only.split(',') : null;
  const tag = flags.tag ? true : flags['no-tag'] ? false : USE_SHOUT_TAG;
  const missing = [...new Set(all.map((l) => l.who))].filter((w) => !VOICES[w]);
  if (missing.length) throw new Error(`No voice cast for: ${missing.join(', ')}. Add them to VOICES in tools/audio/config.mjs.`);
  const todo = all.filter((l) => (!rest.length || rest.includes(l.who)) && (!only || only.includes(l.slug) || only.includes(l.line)));
  if (!todo.length) console.log('Nothing matches. Run "list" to see speakers and line names.');
  for (const l of todo) {
    const raw = path.join(RAW, l.who, `${l.slug}.wav`);
    if (flags.force || !(await exists(raw))) {
      const say = l.plain ? l.text : `${tag ? '<shout> ' : ''}${spoken(l.text)}`;
      console.log(`Voice: ${l.who} "${say}"${l.note ? ` (${l.slug})` : ''}`);
      await write(raw, await speak(say, styleFor(l.who, l.text, l.note, l.plain), VOICES[l.who].voice));
    } else if (await exists(path.join(OUT, l.who, `${l.slug}.wav`))) continue;
    await packOne(l.who, l.slug);
  }
}

async function cmdPack() {
  await lines();
  for (const who of (await exists(RAW)) ? await readdir(RAW) : []) {
    const dir = path.join(RAW, who);
    if (who.includes('.')) continue;
    for (const f of await readdir(dir)) if (f.endsWith('.wav')) await packOne(who, f.replace('.wav', ''));
  }
}

async function cmdReview() {
  const all = await lines();
  const rows = [];
  for (const l of all) {
    const f = path.join(OUT, l.who, `${l.slug}.wav`);
    rows.push(`<tr><td>${l.who}</td><td>${l.text.replace(/&/g, '&amp;').replace(/</g, '&lt;')}${l.note ? `<br><small>${l.note}</small>` : ''}</td><td>${(await exists(f)) ? `<audio controls preload="none" src="../${rel(f)}"></audio>` : '<i>not made</i>'}</td><td><code>npm run voice:make -- --only ${l.slug} --force</code></td></tr>`);
  }
  const html = `<!doctype html><meta charset="utf-8"><title>Voice review</title><style>body{font:15px system-ui;margin:24px;background:#12172e;color:#e3e8f5}td{padding:6px 12px;border-bottom:1px solid #2a3260;vertical-align:middle}code{color:#ffd43b;font-size:12px}audio{height:32px}</style><h1>Voiced callouts</h1><p>Play each one. To redo a take, run the command beside it.</p><table>${rows.join('')}</table>`;
  const f = path.join(ROOT, 'art-src/voice.html');
  await mkdir(path.dirname(f), { recursive: true });
  await writeFile(f, html);
  console.log(`✓ ${rel(f)}: open it in a browser.`);
}

const COMMANDS = { list: cmdList, test: cmdTest, make: cmdMake, pack: cmdPack, review: cmdReview };

// Run as a command (not when imported by a test).
if (process.argv[1] && realpathSync(process.argv[1]) === realpathSync(fileURLToPath(import.meta.url))) {
  await loadEnv();
  if (!COMMANDS[cmd]) {
    console.log('Usage: node tools/audio/gen.mjs <list|test|make|pack|review>   (see the top of this file)');
    process.exit(cmd ? 1 : 0);
  }
  try {
    await COMMANDS[cmd]();
    if (made) console.log(`\n${made} clip${made === 1 ? '' : 's'} generated.`);
  } catch (e) {
    console.error(`\n✗ ${e.message}`);
    process.exit(1);
  }
}
