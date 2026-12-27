// The room's own voice: a gasp, a murmur and a round of applause, mixed from the cast's recorded reactions
// (src/assets/audio/voice) and from claps made out of noise. Free: it calls no service.
//
//   npm run crowd:make
//
// Writes src/assets/audio/{gasp,uproar,applause}.mp3, which src/ui/audio.ts plays for the cues of the same names.
// The mix is the same every time (the dice are seeded), so a change here is the only thing that changes a file.
import { existsSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { execFileSync } from 'node:child_process';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), '../..');
const VOICE = resolve(ROOT, 'src/assets/audio/voice');
const OUT = resolve(ROOT, 'src/assets/audio');
const RATE = 44100;

let seed = 7;
const rnd = () => ((seed = (seed * 16807) % 2147483647) - 1) / 2147483646;
const between = (a, b) => a + rnd() * (b - a);

/** A packed clip (16-bit mono, 24 kHz), as numbers from -1 to 1. */
function clip(key) {
  const f = resolve(VOICE, `${key}.wav`);
  if (!existsSync(f)) throw new Error(`${key}.wav is missing: run npm run voice:make first`);
  const b = readFileSync(f).subarray(44);
  return Float32Array.from({ length: b.length >> 1 }, (_, i) => b.readInt16LE(i * 2) / 32768);
}

const stage = (seconds) => [new Float32Array(Math.round(seconds * RATE)), new Float32Array(Math.round(seconds * RATE))];

/** Somebody at the back of the room: a clip at a place, a pitch and a distance (further is duller and quieter). */
function place(st, src, { at, pan, pitch, far }) {
  const step = (24000 / RATE) * pitch;
  const a = 1 - Math.exp((-2 * Math.PI * (5200 - 3700 * far)) / RATE);
  const g = 0.5 * (1 - 0.55 * far);
  const gl = g * Math.cos(((pan + 1) * Math.PI) / 4);
  const gr = g * Math.sin(((pan + 1) * Math.PI) / 4);
  let low = 0;
  let low2 = 0;
  const start = Math.round(at * RATE);
  for (let i = 0; i * step < src.length - 1 && start + i < st[0].length; i++) {
    const p = i * step;
    const k = p | 0;
    const v = src[k] + (src[k + 1] - src[k]) * (p - k);
    low += a * (v - low);
    low2 += a * (low - low2);
    st[0][start + i] += low2 * gl;
    st[1][start + i] += low2 * gr;
  }
}

/** One clap: a very short burst with a pitch of its own, the way cupped hands have one. */
function clap(st, at, pan, hz, gain) {
  const start = Math.round(at * RATE);
  const n = Math.round(0.045 * RATE);
  const w = (2 * Math.PI * hz) / RATE;
  const r = 0.93;
  let y1 = 0;
  let y2 = 0;
  for (let i = 0; i < n && start + i < st[0].length; i++) {
    const x = (rnd() * 2 - 1) * Math.exp(-i / (0.0042 * RATE));
    const y = x + 2 * r * Math.cos(w) * y1 - r * r * y2;
    y2 = y1;
    y1 = y;
    st[0][start + i] += y * gain * Math.cos(((pan + 1) * Math.PI) / 4);
    st[1][start + i] += y * gain * Math.sin(((pan + 1) * Math.PI) / 4);
  }
}

function save(name, st, lufs, fadeFrom) {
  const n = st[0].length;
  const inter = new Float32Array(n * 2);
  for (let i = 0; i < n; i++) {
    const t = i / RATE;
    const k = t < fadeFrom ? 1 : Math.max(0, 1 - (t - fadeFrom) / (n / RATE - fadeFrom)) ** 2;
    inter[i * 2] = st[0][i] * k;
    inter[i * 2 + 1] = st[1][i] * k;
  }
  const tmp = resolve(OUT, `${name}.f32`);
  writeFileSync(tmp, Buffer.from(inter.buffer));
  // A small bright room around them, then one fixed gain to the loudness asked for.
  const room = 'aecho=0.9:0.75:23|41|67:0.28|0.2|0.13,highpass=f=140';
  const raw = ['-f', 'f32le', '-ar', String(RATE), '-ac', '2', '-i', tmp];
  const measure = execFileSync('sh', ['-c', `ffmpeg -hide_banner -v verbose ${raw.map((x) => `"${x}"`).join(' ')} -af "${room},ebur128" -f null - 2>&1`], { maxBuffer: 1e8 }).toString();
  const loud = Math.max(...[...measure.matchAll(/ M:\s*(-?[\d.]+)/g)].map((m) => Number(m[1])));
  execFileSync('ffmpeg', ['-loglevel', 'error', '-y', ...raw, '-af', `${room},volume=${(lufs - loud).toFixed(2)}dB,alimiter=limit=0.9:level=false`, '-map_metadata', '-1', '-c:a', 'libmp3lame', '-b:a', '96k', resolve(OUT, `${name}.mp3`)]);
  rmSync(tmp);
  console.log(`${name}: ${(n / RATE).toFixed(1)}s, loudest moment ${loud.toFixed(1)} brought to ${lufs}`);
}

/** Whoever is in the gallery. No callouts and no words that say who is speaking. */
const SHOCK = ['skyler/re-shock', 'elliot/re-shock', 'elliot/re-shock.2', 'ingrid/re-shock', 'ingrid/re-shock.2', 'marge/re-happy', 'mateo/re-happy', 'mateo/re-happy.2', 'rhoda/re-sweat', 'kofi/re-sweat', 'hunter_consult/re-shock', 'brad/re-shock'];
const MUTTER = ['skyler/re-think', 'elliot/re-think', 'elliot/re-think.2', 'elliot/re-think.3', 'ingrid/re-think', 'marge/re-think', 'marge/re-think.2', 'observer/re-think', 'observer/re-smug', 'wren/re-think', 'odalys/re-think', 'lena/re-think', 'hunter_consult/re-think', 'remi/re-think', 'sade/re-think', 'tavi/re-think'];
const CHEER = ['mika/re-happy', 'mika/re-happy.2', 'topher/re-happy', 'topher/re-happy.2', 'priya/re-happy', 'val/re-happy', 'elliot/re-happy', 'skyler/re-happy', 'sade/re-happy', 'hunter_consult/re-happy', 'hunter_consult/re-happy.2'];

{
  const st = stage(1.7);
  SHOCK.map(clip).forEach((c, i) => [0, 1].forEach((k) => place(st, c, { at: 0.02 + rnd() * 0.17 + k * 0.05, pan: between(-0.9, 0.9), pitch: between(0.88, 1.16), far: between(0.35, 1) - (i % 3 ? 0 : 0.1) })));
  save('gasp', st, -17, 0.9);
}
{
  const st = stage(3.4);
  const src = [...MUTTER, ...SHOCK.slice(0, 5)].map(clip);
  for (let i = 0; i < 64; i++) place(st, src[i % src.length], { at: 2.6 * rnd() ** 1.25, pan: between(-1, 1), pitch: between(0.82, 1.15), far: between(0.55, 1) });
  save('uproar', st, -21, 1.6);
}
{
  const st = stage(4.2);
  for (let p = 0; p < 26; p++) {
    const pan = between(-1, 1);
    const hz = between(850, 2300);
    const gain = between(0.05, 0.16);
    const beat = between(0.17, 0.27);
    const end = between(2.6, 4.1);
    for (let t = 0.05 + rnd() * 0.35; t < end; t += beat * between(0.9, 1.1)) clap(st, t, pan, hz * between(0.95, 1.05), gain * between(0.7, 1) * (t > end - 0.7 ? 0.6 : 1));
  }
  CHEER.map(clip).forEach((c) => place(st, c, { at: between(0.1, 1.3), pan: between(-0.9, 0.9), pitch: between(0.92, 1.1), far: between(0.5, 0.95) }));
  save('applause', st, -18, 2.4);
}
