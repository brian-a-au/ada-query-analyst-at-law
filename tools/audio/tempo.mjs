// Finds a recording's true tempo and where its beats fall. The music model plays in strict time, but not always at the
// tempo it was asked for (112 came back as 110), and a loop cut to the wrong tempo skips each time it comes round.
import { execFileSync } from 'node:child_process';

const STEP = 0.005;

/** How suddenly the sound grows, every 5 ms, in the lows, the middle and the highs: a peak is something being struck. */
function strikes(file, from, seconds) {
  const cut = seconds ? ['-ss', String(from), '-t', String(seconds)] : [];
  return ['lowpass=f=140', 'highpass=f=200,lowpass=f=2000', 'highpass=f=5000'].map((band) => {
    const b = execFileSync('ffmpeg', ['-loglevel', 'error', ...cut, '-i', file, '-af', band, '-ac', '1', '-ar', '8000', '-f', 'f32le', '-'], { maxBuffer: 1e9 });
    const a = new Float32Array(b.buffer.slice(b.byteOffset, b.byteOffset + b.length));
    const hop = 8000 * STEP;
    const loud = [];
    for (let i = 0; i + hop <= a.length; i += hop) { let s = 0; for (let k = 0; k < hop; k++) s += a[i + k] ** 2; loud.push(Math.log10(s / hop + 1e-6)); }
    const rise = loud.map((v, i) => (i > 1 ? Math.max(0, v - loud[i - 2]) : 0));
    const mean = rise.reduce((s, v) => s + v, 0) / rise.length;
    const total = rise.reduce((s, v) => s + Math.abs(v - mean), 0) || 1;
    return rise.map((v) => (v - mean) / total);
  });
}

/** How strongly a band pulses at a rate (in hertz), and the time of the first pulse. */
function pulse(band, rate) {
  let x = 0;
  let y = 0;
  for (let i = 0; i < band.length; i++) { const t = 2 * Math.PI * rate * i * STEP; x += band[i] * Math.cos(t); y += band[i] * Math.sin(t); }
  return { strength: Math.hypot(x, y), x, y };
}

/** The true tempo, within 4% of the one asked for: where beats and half beats line up best over the whole recording. */
export function tempoOf(file, asked) {
  const bands = strikes(file);
  const score = (bpm) => bands.reduce((s, b) => s + pulse(b, bpm / 60).strength + pulse(b, bpm / 30).strength, 0);
  let best = [0, asked];
  for (let bpm = asked * 0.96; bpm <= asked * 1.04; bpm += 0.05) { const s = score(bpm); if (s > best[0]) best = [s, bpm]; }
  for (let bpm = best[1] - 0.05, end = best[1] + 0.05; bpm <= end; bpm += 0.005) { const s = score(bpm); if (s > best[0]) best = [s, bpm]; }
  return best[1];
}

/** Where the first beat falls, in seconds, for a recording in strict time. The half beats must agree with the beats. */
export function beatOf(file, bpm, from = 0, seconds = 0) {
  const bands = strikes(file, from, seconds);
  const beat = 60 / bpm;
  const one = bands.map((b) => pulse(b, 1 / beat));
  const two = bands.map((b) => pulse(b, 2 / beat));
  let best = [-Infinity, 0];
  for (let t = 0; t < beat; t += 0.002) {
    const at = (p, rate) => p.x * Math.cos(2 * Math.PI * rate * t) + p.y * Math.sin(2 * Math.PI * rate * t);
    const s = one.reduce((v, p) => v + at(p, 1 / beat), 0) + two.reduce((v, p) => v + at(p, 2 / beat), 0);
    if (s > best[0]) best = [s, t];
  }
  return best[1];
}
