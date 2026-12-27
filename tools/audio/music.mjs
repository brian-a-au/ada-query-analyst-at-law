// The game's music: asks Gemini's music model for a take of each track, then cuts a seamless loop out of it.
//
//   npm run music:make                 every track that has no take yet. PAID ($0.10 a take in December 2026): only when the owner asks
//   npm run music:make -- title puzzle only these
//   npm run music:pack                 cuts the loops again from the takes. Free
//   npm run music:drive                draws the drums over a courtroom track again (drive.mjs). Free: run it after either of the above
//
// Takes go to art-src/music/game/ (git-ignored, the only full-quality copies). Loops go to src/assets/audio/music/<track>.mp3.
//
// How a loop is made seamless: the model writes a piece with a start and an end, so the packer looks for two places a
// whole number of bars apart that sound most alike, and blends the end into the start. The file then holds the loop
// plus LAP seconds of its own beginning again at the end. The game loops from LAP/2 to LAP/2 + length, where both sides
// are the same sound, so the few milliseconds of padding every compressed format adds cannot be heard.
import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { execFileSync } from 'node:child_process';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { tempoOf } from './tempo.mjs';
import { TRACKS } from './tracks.mjs';

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), '../..');
const RAW = resolve(ROOT, 'art-src/music/game');
const OUT = resolve(ROOT, 'src/assets/audio/music');
const MODEL = 'lyria-4';
const LAP = 0.5;
const RATE = 44100;

const COMMON = `Original instrumental music for a witty comedy courtroom video game about data analysts. No vocals, no speech, no sound effects.
It is a background loop that plays under text for many minutes, so: no intro and no ending, the full groove from the first beat to the last, steady tempo and even loudness throughout, no big drops, no fade. Polished, live-sounding, warm, with a hummable motif that does not demand attention. About 1 minute 30 seconds, 4/4.`;

const cmd = process.argv[2];
const names = process.argv.slice(3).length ? process.argv.slice(3) : Object.keys(TRACKS);
for (const n of names) if (!TRACKS[n]) throw new Error(`No track "${n}". Tracks: ${Object.keys(TRACKS).join(', ')}`);

async function make(name) {
  const file = resolve(RAW, `${name}.wav`);
  if (existsSync(file)) return;
  const t = TRACKS[name];
  for (let attempt = 1; ; attempt++) {
    const res = await fetch('https://generativelanguage.googleapis.com/v1beta/interactions', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'Api-Revision': '2026-05-20', 'x-goog-api-key': process.env.GEMINI_API_KEY },
      body: JSON.stringify({ model: MODEL, input: `${COMMON}\nExactly ${t.bpm} BPM.\n${t.text}`, response_format: { type: 'audio', mime_type: 'audio/wav' } }),
      signal: AbortSignal.timeout(400_000),
    });
    const j = await res.json().catch(() => ({}));
    if ((res.status === 429 || res.status >= 500) && attempt < 5) {
      await new Promise((r) => setTimeout(r, attempt * 10_000));
      continue;
    }
    if (!res.ok) throw new Error(`HTTP ${res.status} ${JSON.stringify(j.error ?? j).slice(0, 300)}`);
    const audio = (j.steps ?? []).filter((s) => s.type === 'model_output').flatMap((s) => s.content ?? []).filter((p) => p.type === 'audio').at(-1);
    if (!audio) throw new Error('no audio came back');
    writeFileSync(file, Buffer.from(audio.data, 'base64'));
    console.log(`${name}: take made`);
    return;
  }
}

const decode = (file, channels, rate) => {
  const b = execFileSync('ffmpeg', ['-loglevel', 'error', '-i', file, '-ac', String(channels), '-ar', String(rate), '-f', 'f32le', '-'], { maxBuffer: 1e9 });
  return new Float32Array(b.buffer.slice(b.byteOffset, b.byteOffset + b.length));
};

/** Loudness in 24 bands, every 20 ms: enough to tell whether two moments sound alike. */
function features(a, rate) {
  const hop = Math.round(rate * 0.02);
  const n = Math.floor(a.length / hop) - 4;
  const freqs = Array.from({ length: 24 }, (_, i) => 60 * 2 ** (i / 3.2));
  const size = hop * 4;
  const win = Float32Array.from({ length: size }, (_, i) => 0.5 - 0.5 * Math.cos((2 * Math.PI * i) / size));
  const out = [];
  for (let f = 0; f < n; f++) {
    const v = new Float32Array(24);
    for (let b = 0; b < 24; b++) {
      const c = 2 * Math.cos((2 * Math.PI * freqs[b]) / rate);
      let s1 = 0;
      let s2 = 0;
      for (let i = 0; i < size; i++) [s1, s2] = [a[f * hop + i] * win[i] + c * s1 - s2, s1];
      v[b] = Math.log10(Math.sqrt(Math.max(0, s1 * s1 + s2 * s2 - c * s1 * s2)) + 0.05);
    }
    out.push(v);
  }
  return out;
}

function pack(name) {
  const file = resolve(RAW, `${name}.wav`);
  if (!existsSync(file)) return console.log(`${name}: no take`);
  // 11,000 samples a second and not 11,025, so that 20 ms is a whole number of them and the places found are exact.
  const low = decode(file, 1, 11000);
  const F = features(low, 11000);
  const total = low.length / 11000;
  const bpm = tempoOf(file, TRACKS[name].bpm);
  const bar = 240 / bpm;
  const near = (x, y) => {
    let d = 0;
    // A bar before and a bar after the join must both match, so the ear is already in the right place.
    const w = Math.round(bar / 0.02);
    for (let k = -w; k < w; k += 2) for (let b = 0; b < 24; b++) d += Math.abs((F[x + k]?.[b] ?? 9) - (F[y + k]?.[b] ?? 9));
    return d / (w * 24);
  };
  // The length is whole bars at the tempo really played, to within a hundredth of a second, or the beat would skip at the join.
  const search = (minBars) => {
    let best = [Infinity];
    for (let bars = 4 * Math.floor((total - 3 * bar) / bar / 4); bars >= minBars; bars -= 4)
      for (let a = bar + 0.5; a + bars * bar < total - bar - 1; a += 0.02) {
        const d = near(Math.round(a / 0.02), Math.round((a + bars * bar) / 0.02));
        if (d < best[0]) best = [d, a, bars, a + bars * bar];
      }
    return best;
  };
  // Long loops hide the repeat, so one of 55 seconds or more is taken unless its join is clearly worse than a shorter one's.
  const long = search(Math.ceil(55 / bar));
  const any = search(Math.ceil(36 / bar));
  const best = long[0] < any[0] * 1.15 ? long : any;
  const [score, a, bars, roughEnd] = best;
  // Line the two waves up to the sample.
  const st = decode(file, 2, RATE);
  const mono = (i) => st[i * 2] + st[i * 2 + 1];
  const A = Math.round(a * RATE);
  let fine = [-Infinity, 0];
  for (let s = -441; s <= 441; s++) {
    const B = Math.round(roughEnd * RATE) + s;
    let c = 0;
    for (let i = 0; i < 8000; i += 3) c += mono(A + i) * mono(B + i);
    if (c > fine[0]) fine = [c, B];
  }
  const len = fine[1] - A;
  const lap = Math.round(LAP * RATE);
  const mix = Math.round(0.06 * RATE);
  // out[i] is the loop at i: near the end, the end blends into what comes just before the start.
  const at = (i, ch) => {
    const p = i % len;
    const v = st[(A + p) * 2 + ch];
    if (p < len - mix) return v;
    const k = (p - (len - mix)) / mix;
    return v * Math.cos((k * Math.PI) / 2) + st[(A + p - len) * 2 + ch] * Math.sin((k * Math.PI) / 2);
  };
  const out = new Float32Array((len + lap) * 2);
  for (let i = 0; i < len + lap; i++) for (const ch of [0, 1]) out[i * 2 + ch] = at(i, ch);
  const tmp = resolve(RAW, `${name}.f32`);
  writeFileSync(tmp, Buffer.from(out.buffer));
  // One fixed gain for the whole loop: a compressor would make the two ends differ.
  const I = Number(/I:\s+(-?[\d.]+) LUFS\s*$/m.exec(execFileSync('sh', ['-c', `ffmpeg -hide_banner -f f32le -ar ${RATE} -ac 2 -i "${tmp}" -af ebur128 -f null - 2>&1 | tail -12 | grep "I:"`]).toString())?.[1] ?? -16);
  execFileSync('ffmpeg', ['-loglevel', 'error', '-y', '-f', 'f32le', '-ar', String(RATE), '-ac', '2', '-i', tmp, '-af', `volume=${(-20 - I).toFixed(2)}dB`, '-map_metadata', '-1', '-c:a', 'libmp3lame', '-b:a', '96k', resolve(OUT, `${name}.mp3`)]);
  execFileSync('rm', [tmp]);
  console.log(`${name}: ${bars} bars at ${bpm.toFixed(2)} BPM (asked for ${TRACKS[name].bpm}), ${(len / RATE).toFixed(3)}s, from ${a.toFixed(2)}s, difference at the join ${score.toFixed(3)}`);
  return Math.round((len / RATE) * 1e5) / 1e5;
}

mkdirSync(RAW, { recursive: true });
mkdirSync(OUT, { recursive: true });
if (cmd === 'make') {
  const queue = [...names];
  await Promise.all([1, 2, 3].map(async () => { for (let n; (n = queue.shift()); ) await make(n).catch((e) => console.error(`${n}: ${e.message}`)); }));
}
if (cmd === 'make' || cmd === 'pack') {
  // How long each loop is, for the game: a file's own length includes the lap and the padding.
  const table = resolve(OUT, 'loops.json');
  const loops = existsSync(table) ? JSON.parse(readFileSync(table, 'utf8')) : {};
  for (const n of names) {
    const s = pack(n);
    if (s) loops[n] = s;
  }
  writeFileSync(table, `${JSON.stringify(loops, null, 2)}\n`);
} else console.log(`${Object.keys(TRACKS).map((n) => `${existsSync(resolve(OUT, `${n}.mp3`)) ? '✓' : '·'} ${n}`).join('\n')}`);
