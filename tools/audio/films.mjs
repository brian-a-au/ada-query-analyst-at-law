// The music of the scenes that open and close a season: short cues that play once. PAID (`make`, about $0.10 each).
//
//   npm run film:music                every cue that has no take yet
//   npm run film:music -- A close     only these
//   npm run film:music -- --pack      cuts them again from the takes. Free
//
// Takes go to art-src/music/film/ (git-ignored). Cues go to src/assets/audio/film/<name>.mp3, all as long as a scene.
import { execFileSync } from 'node:child_process';
import { existsSync, mkdirSync, writeFileSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), '../..');
const RAW = resolve(ROOT, 'art-src/music/film');
const OUT = resolve(ROOT, 'src/assets/audio/film');
const COMMON = 'Original instrumental music for the animated opening of a witty comedy courtroom video game about data analysts. No vocals, no speech, no sound effects. It tells a tiny story: it starts at once with a clear motif, builds steadily, and arrives at a big, proud hit about 16 seconds in, which rings out. Polished, live-sounding, cinematic with a wink. About 24 seconds in all.';
export const CUES = {
  A: 'A Monday morning at a small startup: ticking clock, pizzicato strings and a sly clarinet, then drums and brass as someone is accused, then a heroic D minor turn as the analyst walks in.',
  AI: 'A new machine is promoted: a shiny, over-proud electronic fanfare, bouncy arpeggios that multiply, and then low strings underneath that know better.',
  B: 'The auditors arrive: a slow stern march of low strings and timpani, a harpsichord, and a determined swell of brass.',
  X: 'A memory of a scrappy startup in 2013: a warm acoustic guitar and a felt piano, then cheerful chiptune joins in with hand claps, tender at the end.',
  C: 'A glossy marketing floor in 2028: a bright synth pop launch that stumbles, a metronome, and then a warm heroic brass answer.',
  D: 'An office run by small robots: marimba and toy percussion that multiply into happy chaos, and then one lone human violin over it.',
  close: 'The case is closed and everyone goes home: warm horns, soft piano and brushed drums, tender and satisfied, one last smile and a gentle final chord. It never gets loud: the arrival at 16 seconds is a warm one.',
};
/** Where each cue starts in its take: some takes open with silence. The scene's `hit` in src/data/films.ts counts from here. */
const FROM = { A: 0.95, B: 4.7, C: 1 };
const LENGTH = 23;
const args = process.argv.slice(2);
const names = args.filter((a) => !a.startsWith('--')).length ? args.filter((a) => !a.startsWith('--')) : Object.keys(CUES);
mkdirSync(RAW, { recursive: true });
mkdirSync(OUT, { recursive: true });

async function make(name) {
  const file = resolve(RAW, `${name}.wav`);
  if (existsSync(file)) return;
  for (let attempt = 1; ; attempt++) {
    const res = await fetch('https://generativelanguage.googleapis.com/v1beta/interactions', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'Api-Revision': '2026-05-20', 'x-goog-api-key': process.env.GEMINI_API_KEY },
      body: JSON.stringify({ model: 'lyria-4', input: `${COMMON}\n${CUES[name]}`, response_format: { type: 'audio', mime_type: 'audio/wav' } }),
      signal: AbortSignal.timeout(400_000),
    });
    const j = await res.json().catch(() => ({}));
    if ((res.status === 429 || res.status >= 500) && attempt < 5) { await new Promise((r) => setTimeout(r, attempt * 10_000)); continue; }
    if (!res.ok) throw new Error(`HTTP ${res.status} ${JSON.stringify(j.error ?? j).slice(0, 300)}`);
    const audio = (j.steps ?? []).filter((s) => s.type === 'model_output').flatMap((s) => s.content ?? []).filter((p) => p.type === 'audio').at(-1);
    if (!audio) throw new Error('no audio came back');
    writeFileSync(file, Buffer.from(audio.data, 'base64'));
    console.log(`${name}: take made`);
    return;
  }
}
if (!args.includes('--pack')) await Promise.all(names.map((n) => make(n).catch((e) => console.error(`${n}: ${e.message}`))));
for (const n of names) {
  const file = resolve(RAW, `${n}.wav`);
  if (!existsSync(file)) { console.log(`${n}: no take`); continue; }
  const from = FROM[n] ?? 0;
  const len = Math.min(LENGTH, Number(execFileSync('ffprobe', ['-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', file]).toString()) - from);
  const cut = ['-ss', String(from), '-t', String(len), '-i', file];
  const loud = Number(/I:\s+(-?[\d.]+) LUFS\s*$/m.exec(execFileSync('sh', ['-c', `ffmpeg -hide_banner -ss ${from} -t ${len} -i "${file}" -af ebur128 -f null - 2>&1 | tail -12 | grep "I:"`]).toString())?.[1] ?? -16);
  execFileSync('ffmpeg', ['-loglevel', 'error', '-y', ...cut, '-af', `volume=${(-18 - loud).toFixed(2)}dB,alimiter=limit=0.9:level=false,afade=t=in:d=0.05,afade=t=out:st=${(len - 2.5).toFixed(2)}:d=2.5`, '-map_metadata', '-1', '-c:a', 'libmp3lame', '-b:a', '112k', resolve(OUT, `${n}.mp3`)]);
  console.log(`${n}: ${len.toFixed(1)}s, ${loud} LUFS in the take`);
}
