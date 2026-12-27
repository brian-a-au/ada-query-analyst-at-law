// The drums that come in as a testimony heats up: one quiet layer per courtroom track, cut to the same length and locked
// to its beat. Free: it finds the beat in the finished loop and draws the drums itself.
//
//   npm run music:drive            every courtroom track
//   npm run music:drive -- finale  only these
//
// Run it again after `music:make` or `music:pack` changes a courtroom track. The layer is a file, not notes played by the
// game, because both files then carry the same padding at the start and cannot slip against each other in any browser.
import { execFileSync } from 'node:child_process';
import { readFileSync, rmSync, writeFileSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { beatOf, tempoOf } from './tempo.mjs';
import { TRACKS } from './tracks.mjs';

const DIR = resolve(dirname(fileURLToPath(import.meta.url)), '../../src/assets/audio/music');
const loops = JSON.parse(readFileSync(resolve(DIR, 'loops.json'), 'utf8'));
const LAP = 0.5;
const RATE = 44100;
const all = Object.keys(TRACKS).filter((n) => n.startsWith('trial_') || n === 'finale');
const names = process.argv.slice(2).length ? process.argv.slice(2) : all;

for (const name of names) {
  const song = resolve(DIR, `${name}.mp3`);
  const len = loops[name];
  const bars = Math.round(len / (240 / tempoOf(song, TRACKS[name].bpm)));
  const beat = len / (bars * 4);
  const first = beatOf(song, 60 / beat);
  const n = Math.round(len * RATE);
  const out = new Float32Array(n);
  let seed = 7;
  const noise = () => ((seed = (seed * 16807) % 2147483647) / 2147483647) * 2 - 1;
  // A hit near the end of the loop rings on into its beginning, so the join cannot be heard.
  const hit = (t, dur, f) => { const from = Math.round(t * RATE); for (let i = 0; i < dur * RATE; i++) out[(from + i) % n] += f(i / RATE); };
  const tom = (t, hz, gain) => hit(t, 0.42, (s) => gain * Math.min(1, s / 0.003) * Math.sin(2 * Math.PI * (hz * s + (hz * 0.5 * (1 - Math.exp(-s * 28))) / 28)) * Math.exp(-s * 9));
  const tick = (t, gain) => { let last = 0; hit(t, 0.05, (s) => { const w = noise(); const v = w - last; last = w; return gain * v * Math.exp(-s * 95); }); };
  for (let k = 0; k < bars * 4; k++) {
    const t = first + k * beat;
    tom(t, k % 2 ? 62 : 74, k % 4 === 0 ? 0.5 : 0.36);
    tick(t, 0.05);
    tick(t + beat / 2, 0.11);
    // Two quick knocks lead into every fourth bar.
    if (k % 16 === 15) { tom(t + beat / 2, 92, 0.3); tom(t + beat * 0.75, 104, 0.34); }
  }
  const lap = Math.round(LAP * RATE);
  const file = new Float32Array(n + lap);
  for (let i = 0; i < n + lap; i++) file[i] = out[i % n];
  const tmp = resolve(DIR, `${name}.drive.f32`);
  writeFileSync(tmp, Buffer.from(file.buffer));
  execFileSync('ffmpeg', ['-loglevel', 'error', '-y', '-f', 'f32le', '-ar', String(RATE), '-ac', '1', '-i', tmp, '-map_metadata', '-1', '-c:a', 'libmp3lame', '-b:a', '40k', resolve(DIR, `${name}.drive.mp3`)]);
  rmSync(tmp);
  // The two are measured again against each other, in four stretches: more than 25 ms apart anywhere and the drums would sound late.
  const off = [0, 1, 2, 3].map((q) => {
    const d = beatOf(resolve(DIR, `${name}.drive.mp3`), 60 / beat, (q * len) / 4, len / 4) - beatOf(song, 60 / beat, (q * len) / 4, len / 4);
    return Math.round((((d + beat * 1.5) % beat) - beat / 2) * 1000);
  });
  console.log(`${name}: ${bars} bars at ${(60 / beat).toFixed(2)} BPM, first beat at ${first.toFixed(3)}s, drums against the music in four stretches: ${off.join(', ')} ms`);
}
