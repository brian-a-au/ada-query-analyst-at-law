/**
 * Sound. Every cue is synthesised in the browser with Web Audio, and every sound is original. The music and the
 * voices are recorded files (tools/audio), fetched when they are needed. A cue can be replaced by a
 * recorded or generated file: drop `src/assets/audio/<cue>.ogg` (or .mp3/.wav)
 * and it plays instead of the synth. See tools/audio/README.md.
 *
 * Layout: Master (with a limiter as a safety net) <- SFX, UI, Voice.
 * The Voice bus (text blips) ducks while a shout or sting plays.
 * Repeated sounds get a small random pitch offset so they do not machine-gun.
 */

import type { Case } from '../engine/types';
import loopLengths from '../assets/audio/music/loops.json';

export type Cue =
  | 'select' | 'confirm' | 'cancel' | 'nav' | 'open' | 'tick'
  | 'press' | 'shout' | 'hurt' | 'gameover'
  | 'gain' | 'update' | 'testimony' | 'cross'
  | 'verdict' | 'gavel' | 'lead' | 'pin' | 'move' | 'stamp'
  | 'watch' | 'tell' | 'pop' | 'gong' | 'squeak' | 'static' | 'slack' | 'clack'
  | 'cannon' | 'boing' | 'rewind' | 'racks' | 'goodnight'
  | 'breakdown' | 'breakAI' | 'breakB' | 'breakX' | 'breakC' | 'breakD' | 'breakFinale' | 'slam' | 'bounce' | 'tension' | 'impact'
  | 'gasp' | 'uproar' | 'applause' | 'season' | 'ring' | 'join' | 'page' | 'perfect';

/** How a character's text sounds. */
export interface Voice {
  /** Base pitch in Hz. */
  pitch: number;
  wave: OscillatorType;
  /** 'duck' squeaks, 'phone' is band-limited, 'robot' has a ring to it. */
  kind?: 'duck' | 'phone' | 'robot';
}

const files = import.meta.glob('../assets/audio/*.{ogg,mp3,wav}', { eager: true, query: '?url', import: 'default' }) as Record<string, string>;
const fileFor = new Map<string, string>();
for (const [k, v] of Object.entries(files)) fileFor.set(k.replace('../assets/audio/', '').replace(/\.(ogg|mp3|wav)$/, ''), v);

/**
 * Voiced callouts: `src/assets/audio/voice/<who>/<line>.mp3`, made by `npm run voice:make` (tools/audio).
 * A callout with no clip keeps the synthesised sting. Clips are fetched a case at a time, not up front.
 */
const voiceFiles = import.meta.glob('../assets/audio/voice/*/*.{ogg,mp3,wav}', { eager: true, query: '?url', import: 'default' }) as Record<string, string>;
const voiceUrl = new Map<string, string>();
for (const [k, v] of Object.entries(voiceFiles)) voiceUrl.set(k.replace('../assets/audio/voice/', '').replace(/\.(ogg|mp3|wav)$/, ''), v);
/**
 * The takes of each callout: "ada/hold-it" is hold-it.mp3, then hold-it.2.mp3, hold-it.3.mp3 and so on. A callout
 * that comes up often has several, and they take turns, so the same recording is never heard twice in a row.
 */
const takesOf = new Map<string, string[]>();
for (const k of [...voiceUrl.keys()].sort((a, b) => a.localeCompare(b, 'en', { numeric: true }))) {
  const line = k.replace(/\.\d+$/, '');
  takesOf.set(line, [...(takesOf.get(line) ?? []), k]);
}
const turn = new Map<string, number>();
/** Every browser plays an MP3 clip with 22 milliseconds of nothing in front. A shout should not wait for it. */
const LEAD = 0.02;
const voiceBuf = new Map<string, AudioBuffer>();
const voiceLoading = new Map<string, Promise<AudioBuffer | null>>();

let ctx: AudioContext | null = null;
let master: GainNode;
let sfx: GainNode;
let ui: GainNode;
let voice: GainNode;
/** What people say out loud: callouts, cries and reactions. As loud as an effect, with the same echo. */
let speech: GainNode;
/** The heartbeat, which stands in for the music. */
let pulse: GainNode;
/** The player's own levels (Settings), each after everything that belongs to it and before the master volume. */
export type Level = 'music' | 'voices' | 'effects';
const levels: Record<Level, number> = { music: 1, voices: 1, effects: 1 };
let faders: Record<Level, GainNode>;
const sends: Partial<Record<Level, GainNode>> = {};
/** The season's loop during cross-examinations, and the room's tone. Both under the master volume. */
let music: GainNode;
let amb: GainNode;
/** Pulls the music down for a moment while somebody shouts. */
let musicDip: GainNode;
let noiseBuf: AudioBuffer;
/** Brings the effect being scheduled to its place in the mix (`TRIM`). */
let trim = 1;
let volume = 1;
const samples = new Map<string, AudioBuffer>();
let lastBlip = 0;

/** A 0..1 slider is not a gain: squaring it gives an even-feeling fade (about 40·log10 dB). */
const sliderGain = (v: number) => (v <= 0 ? 0 : v * v);
const vary = () => 0.94 + Math.random() * 0.12;

/** The echo of a panelled room, just under a second long: noise dying away, losing its brightness first. */
function walls(c: AudioContext): AudioBuffer {
  const n = Math.round(c.sampleRate * 0.85);
  const buf = c.createBuffer(2, n, c.sampleRate);
  for (let ch = 0; ch < 2; ch++) {
    const d = buf.getChannelData(ch);
    let low = 0;
    for (let i = 0; i < n; i++) {
      const t = i / n;
      low += (0.75 - 0.6 * t) * (Math.random() * 2 - 1 - low);
      // The first 12 milliseconds are empty: the way to the nearest wall and back.
      d[i] = i < c.sampleRate * 0.012 ? 0 : low * (1 - t) ** 3.2;
    }
  }
  return buf;
}

function ensure(): AudioContext | null {
  if (ctx) return ctx;
  const AC = window.AudioContext ?? (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
  if (!AC) return null;
  ctx = new AC();
  const limiter = ctx.createDynamicsCompressor();
  limiter.threshold.value = -6;
  limiter.knee.value = 6;
  limiter.ratio.value = 12;
  limiter.attack.value = 0.003;
  limiter.release.value = 0.25;
  master = ctx.createGain();
  master.gain.value = sliderGain(volume) * 0.8;
  master.connect(limiter).connect(ctx.destination);
  sfx = ctx.createGain();
  ui = ctx.createGain();
  voice = ctx.createGain();
  sfx.gain.value = 0.9;
  ui.gain.value = 0.5;
  voice.gain.value = 0.42;
  music = ctx.createGain();
  music.gain.value = 0;
  amb = ctx.createGain();
  amb.gain.value = 0;
  musicDip = ctx.createGain();
  speech = ctx.createGain();
  speech.gain.value = 0.9;
  pulse = ctx.createGain();
  pulse.gain.value = 0.9;
  faders = { music: ctx.createGain(), voices: ctx.createGain(), effects: ctx.createGain() };
  for (const k of ['music', 'voices', 'effects'] as const) {
    faders[k].gain.value = sliderGain(levels[k]);
    faders[k].connect(master);
  }
  music.connect(musicDip).connect(faders.music);
  for (const b of [amb, pulse]) b.connect(faders.music);
  for (const b of [speech, voice]) b.connect(faders.voices);
  for (const b of [sfx, ui]) b.connect(faders.effects);
  // The room: a little of every effect and voice comes back off its walls. Buttons and text stay dry, being on the glass.
  const room = ctx.createConvolver();
  room.buffer = walls(ctx);
  room.connect(master);
  // One way in for each, after the player's level, so an echo is never louder than the sound it belongs to.
  for (const [bus, level] of [[sfx, 'effects'], [speech, 'voices']] as const) {
    const send = ctx.createGain();
    send.gain.value = 0.2 * sliderGain(levels[level]);
    bus.connect(send).connect(room);
    sends[level] = send;
  }
  noiseBuf = ctx.createBuffer(1, ctx.sampleRate, ctx.sampleRate);
  const d = noiseBuf.getChannelData(0);
  for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
  for (const [name, url] of fileFor) {
    fetch(url)
      .then((r) => r.arrayBuffer())
      .then((a) => ctx!.decodeAudioData(a))
      .then((buf) => samples.set(name, buf))
      .catch(() => undefined);
  }
  return ctx;
}

/** Browsers only start audio after a click or a key press. Call this from one. */
let unlocked = false;
export function unlockAudio() {
  unlocked = true;
  const c = ensure();
  if (c && c.state === 'suspended') c.resume().catch(() => undefined);
  resumeTrack();
}

let heart = 0;

/**
 * A low double thump, a little under once a second, while the player is down to the last bar of Credibility.
 * It is the only music in the game, so it is quiet, and it stops the moment the bar comes back or the case ends.
 */
export function setHeartbeat(on: boolean) {
  ducked = on;
  if (ctx) musicLevel();
  if (!on) {
    clearInterval(heart);
    heart = 0;
    return;
  }
  if (heart || !ensure()) return;
  const beat = () => {
    // It stands in for the music, so the "Music & room tone" level silences it too.
    if (!ctx || ctx.state !== 'running' || document.hidden || !musicOn) return;
    tone(62, { type: 'sine', dur: 0.18, gain: 0.55, to: 44, attack: 0.01, bus: pulse });
    tone(55, { type: 'sine', at: 0.26, dur: 0.22, gain: 0.38, to: 40, attack: 0.01, bus: pulse });
  };
  beat();
  heart = window.setInterval(beat, 1100);
}

/** 0 is silent, 1 is full. */
export function setVolume(v: number) {
  volume = Math.min(Math.max(v, 0), 1);
  if (ctx) master.gain.setTargetAtTime(sliderGain(volume) * 0.8, ctx.currentTime, 0.02);
  resumeTrack();
}

/** The player's level for one kind of sound, 0 to 1, under the master volume. Music at 0 is off: nothing is fetched. */
export function setLevel(kind: Level, v: number) {
  levels[kind] = Math.min(Math.max(v, 0), 1);
  if (ctx) {
    faders[kind].gain.setTargetAtTime(sliderGain(levels[kind]), ctx.currentTime, 0.02);
    sends[kind]?.gain.setTargetAtTime(0.2 * sliderGain(levels[kind]), ctx.currentTime, 0.02);
  }
  if (kind !== 'music') return;
  const on = levels.music > 0;
  if (on === musicOn) return;
  musicOn = on;
  musicLevel();
  ambLevel();
  resumeTrack();
}

interface ToneOpts {
  type?: OscillatorType;
  /** Seconds from now. */
  at?: number;
  dur: number;
  gain?: number;
  /** Glide to this frequency over the note. */
  to?: number;
  attack?: number;
  bus?: GainNode;
}

function tone(freq: number, o: ToneOpts) {
  const c = ctx!;
  const t = c.currentTime + (o.at ?? 0);
  const osc = c.createOscillator();
  const g = c.createGain();
  osc.type = o.type ?? 'square';
  osc.frequency.setValueAtTime(freq, t);
  if (o.to) osc.frequency.exponentialRampToValueAtTime(Math.max(o.to, 1), t + o.dur);
  const peak = (o.gain ?? 0.3) * trim;
  g.gain.setValueAtTime(0.0001, t);
  g.gain.linearRampToValueAtTime(peak, t + (o.attack ?? 0.005));
  g.gain.exponentialRampToValueAtTime(0.0001, t + o.dur);
  osc.connect(g).connect(o.bus ?? sfx);
  osc.start(t);
  osc.stop(t + o.dur + 0.02);
}

interface NoiseOpts {
  at?: number;
  dur: number;
  gain?: number;
  filter?: BiquadFilterType;
  freq?: number;
  to?: number;
  q?: number;
  bus?: GainNode;
}

function noise(o: NoiseOpts) {
  const c = ctx!;
  const t = c.currentTime + (o.at ?? 0);
  const src = c.createBufferSource();
  src.buffer = noiseBuf;
  src.loop = true;
  const f = c.createBiquadFilter();
  f.type = o.filter ?? 'bandpass';
  f.frequency.setValueAtTime(o.freq ?? 1200, t);
  if (o.to) f.frequency.exponentialRampToValueAtTime(o.to, t + o.dur);
  f.Q.value = o.q ?? 1;
  const g = c.createGain();
  g.gain.setValueAtTime((o.gain ?? 0.3) * trim, t);
  g.gain.exponentialRampToValueAtTime(0.0001, t + o.dur);
  src.connect(f).connect(g).connect(o.bus ?? sfx);
  src.start(t, Math.random() * 0.5);
  src.stop(t + o.dur + 0.02);
}

/** Pull the text blips down while something big plays, then let them back up. */
function duck(seconds: number) {
  const t = ctx!.currentTime;
  voice.gain.cancelScheduledValues(t);
  voice.gain.setTargetAtTime(0.1, t, 0.05);
  voice.gain.setTargetAtTime(0.42, t + seconds, 0.15);
}

/** Notes by semitone above A3 (220 Hz). */
const note = (semi: number) => 220 * 2 ** (semi / 12);

const SYNTH: Record<Cue, () => void> = {
  select: () => tone(660 * vary(), { dur: 0.05, gain: 0.25, type: 'triangle', bus: ui }),
  confirm: () => {
    tone(660, { dur: 0.06, gain: 0.25, type: 'triangle', bus: ui });
    tone(990, { at: 0.06, dur: 0.1, gain: 0.25, type: 'triangle', bus: ui });
  },
  cancel: () => tone(440, { dur: 0.12, to: 300, gain: 0.25, type: 'triangle', bus: ui }),
  nav: () => tone(520 * vary(), { dur: 0.035, gain: 0.2, type: 'square', bus: ui }),
  tick: () => tone(880 * vary(), { dur: 0.03, gain: 0.2, type: 'square', bus: ui }),
  open: () => {
    noise({ dur: 0.12, freq: 600, to: 2400, gain: 0.12, bus: ui });
    tone(520, { at: 0.02, dur: 0.08, to: 780, gain: 0.15, type: 'triangle', bus: ui });
  },
  // "Hold it": a quick swipe and a knock.
  press: () => {
    noise({ dur: 0.16, freq: 500, to: 4000, gain: 0.25, q: 0.8 });
    tone(196, { at: 0.12, dur: 0.14, to: 120, gain: 0.35, type: 'square' });
  },
  // The big one: a slam, a rush of air and a three-note stab that climbs.
  shout: () => {
    duck(1.2);
    tone(110, { dur: 0.35, to: 45, gain: 0.6, type: 'sawtooth' });
    noise({ dur: 0.3, filter: 'lowpass', freq: 3000, to: 300, gain: 0.5 });
    noise({ at: 0.05, dur: 0.5, freq: 800, to: 5000, gain: 0.18, q: 0.6 });
    [0, 3, 7].forEach((s, i) => tone(note(12 + s), { at: 0.1 + i * 0.07, dur: 0.22, gain: 0.22, type: 'square' }));
    tone(note(24), { at: 0.31, dur: 0.5, gain: 0.2, type: 'square' });
  },
  hurt: () => {
    duck(0.6);
    tone(90, { dur: 0.3, to: 40, gain: 0.6, type: 'sawtooth' });
    noise({ dur: 0.25, filter: 'lowpass', freq: 1200, to: 150, gain: 0.5 });
    tone(330, { at: 0.04, dur: 0.3, to: 150, gain: 0.2, type: 'square' });
  },
  gameover: () => {
    duck(1.6);
    [7, 5, 3, 0].forEach((s, i) => tone(note(s), { at: i * 0.22, dur: 0.3, gain: 0.25, type: 'triangle' }));
    tone(note(-12), { at: 0.88, dur: 0.9, gain: 0.3, type: 'sawtooth' });
  },
  gain: () => {
    [0, 4, 7, 12].forEach((s, i) => tone(note(12 + s), { at: i * 0.06, dur: 0.16, gain: 0.2, type: 'triangle' }));
    tone(note(31), { at: 0.24, dur: 0.35, gain: 0.12, type: 'sine' });
  },
  update: () => {
    [12, 7, 14, 9].forEach((s, i) => tone(note(12 + s) * vary(), { at: i * 0.05, dur: 0.06, gain: 0.18, type: 'square' }));
    noise({ at: 0.05, dur: 0.2, filter: 'highpass', freq: 3000, gain: 0.08 });
  },
  // Testimony begins: air, then one firm knock. Cross-examination: two.
  testimony: () => {
    duck(1.2);
    noise({ dur: 0.5, freq: 300, to: 3000, gain: 0.22, q: 0.7 });
    tone(140, { at: 0.42, dur: 0.3, to: 70, gain: 0.5, type: 'square' });
    noise({ at: 0.42, dur: 0.12, filter: 'lowpass', freq: 2000, gain: 0.35 });
  },
  cross: () => {
    duck(1.4);
    noise({ dur: 0.4, freq: 400, to: 3600, gain: 0.22, q: 0.7 });
    [0.34, 0.56].forEach((at) => {
      tone(150, { at, dur: 0.22, to: 70, gain: 0.5, type: 'square' });
      noise({ at, dur: 0.1, filter: 'lowpass', freq: 2200, gain: 0.35 });
    });
    tone(note(19), { at: 0.6, dur: 0.5, gain: 0.16, type: 'square' });
  },
  // Hard wood on hard wood: a click, three short ringing notes that do not line up, and the bench under it.
  gavel: () => {
    [0, 0.21].forEach((at, i) => {
      const f = i ? 0.97 : 1;
      noise({ at, dur: 0.012, filter: 'highpass', freq: 2500, gain: 0.5 });
      ([[395, 0.13, 0.5], [935, 0.07, 0.34], [1710, 0.04, 0.2]] as const).forEach(([hz, dur, gain]) => tone(hz * f, { at, dur, to: hz * f * 0.985, gain, type: 'sine', attack: 0.001 }));
      tone(120, { at, dur: 0.16, to: 72, gain: 0.55, type: 'sine', attack: 0.002 });
    });
  },
  verdict: () => {
    duck(2);
    [0, 0.2].forEach((at) => noise({ at, dur: 0.07, freq: 900, q: 3, gain: 0.5 }));
    [0, 4, 7, 12, 16, 19, 24].forEach((s, i) => tone(note(s), { at: 0.45 + i * 0.07, dur: 0.3, gain: 0.2, type: 'triangle' }));
    [12, 16, 19].forEach((s) => tone(note(s), { at: 0.95, dur: 1.1, gain: 0.14, type: 'square' }));
    for (let i = 0; i < 8; i++) tone(note(36 + [0, 4, 7, 12][i % 4]!), { at: 1 + i * 0.09, dur: 0.12, gain: 0.07, type: 'sine' });
  },
  lead: () => {
    tone(note(19), { dur: 0.09, gain: 0.2, type: 'triangle' });
    tone(note(24), { at: 0.09, dur: 0.2, gain: 0.2, type: 'triangle' });
  },
  pin: () => tone(740 * vary(), { dur: 0.07, to: 1100, gain: 0.2, type: 'sine', bus: ui }),
  move: () => {
    noise({ dur: 0.25, filter: 'lowpass', freq: 700, to: 200, gain: 0.3 });
    tone(110, { at: 0.2, dur: 0.12, to: 80, gain: 0.3, type: 'triangle' });
  },
  // A lie breaks: a falling whistle, a crash and a low thud under it.
  breakdown: () => {
    duck(1.4);
    tone(1500, { dur: 0.62, to: 170, gain: 0.1, type: 'square' });
    tone(1507, { dur: 0.62, to: 164, gain: 0.12, type: 'triangle' });
    // The blow, and what it shakes loose.
    tone(88, { at: 0.03, dur: 0.75, to: 30, gain: 0.8, type: 'sine', attack: 0.003 });
    noise({ at: 0.03, dur: 0.1, filter: 'lowpass', freq: 7000, gain: 0.55 });
    noise({ at: 0.05, dur: 0.75, filter: 'lowpass', freq: 4200, to: 240, gain: 0.4 });
    for (let i = 0; i < 9; i++) tone(2100 + Math.random() * 2600, { at: 0.12 + i * 0.055 + Math.random() * 0.03, dur: 0.12, gain: 0.05 * (1 - i / 11), type: 'sine', attack: 0.001 });
    [-5, -6, -17].forEach((n) => tone(note(n), { at: 0.42, dur: 0.75, gain: 0.13, type: 'sawtooth', attack: 0.02 }));
  },
  // Series AI: a machine loses its place. The same bit of sound again and again, lower each time, and then a flat line.
  breakAI: () => {
    duck(1.4);
    for (let i = 0; i < 6; i++) {
      tone(880 / (1 + i * 0.22), { at: i * 0.085, dur: 0.06, gain: 0.2, type: 'square', attack: 0.001 });
      noise({ at: i * 0.085, dur: 0.045, filter: 'bandpass', freq: 3200 - i * 380, q: 3, gain: 0.3 });
    }
    tone(82, { at: 0.02, dur: 0.6, to: 34, gain: 0.7, type: 'sine', attack: 0.003 });
    tone(196, { at: 0.56, dur: 0.75, to: 92, gain: 0.16, type: 'sawtooth', attack: 0.01 });
    tone(199, { at: 0.56, dur: 0.75, to: 88, gain: 0.12, type: 'square', attack: 0.01 });
  },
  // Series B: an adding machine runs down its tape, stops, and a heavy stamp comes down.
  breakB: () => {
    duck(1.5);
    for (let i = 0; i < 9; i++) noise({ at: i * 0.05, dur: 0.028, filter: 'bandpass', freq: 2300 + (i % 3) * 420, q: 5, gain: 0.34 });
    tone(note(-22), { dur: 1.5, gain: 0.3, type: 'sine', attack: 0.5 });
    tone(70, { at: 0.62, dur: 0.6, to: 30, gain: 0.95, type: 'sine', attack: 0.002 });
    noise({ at: 0.62, dur: 0.14, filter: 'lowpass', freq: 1500, gain: 0.7 });
    [-14, -13].forEach((n) => tone(note(n), { at: 0.66, dur: 0.9, gain: 0.1, type: 'triangle', attack: 0.03 }));
  },
  // Pre-Seed: a needle dragged across a record, and an upright piano that somebody has sat on.
  breakX: () => {
    duck(1.4);
    noise({ dur: 0.2, filter: 'bandpass', freq: 700, to: 3600, q: 2.4, gain: 0.75 });
    noise({ at: 0.2, dur: 0.24, filter: 'bandpass', freq: 3000, to: 420, q: 2.4, gain: 0.7 });
    [-21, -20, -14, -9, -8].forEach((n, i) => tone(note(n), { at: 0.42 + i * 0.012, dur: 1, gain: 0.17, type: 'triangle', attack: 0.003 }));
    tone(76, { at: 0.42, dur: 0.6, to: 38, gain: 0.7, type: 'sine', attack: 0.003 });
    for (let i = 0; i < 7; i++) noise({ at: 0.5 + i * 0.13 + Math.random() * 0.05, dur: 0.012, filter: 'highpass', freq: 3000, gain: 0.16 });
  },
  // Series C: the camera goes past, and every flap on the sign falls over at once.
  breakC: () => {
    duck(1.4);
    noise({ dur: 0.3, filter: 'bandpass', freq: 380, to: 2600, q: 0.9, gain: 0.5 });
    for (let i = 0; i < 11; i++) noise({ at: 0.27 + i * 0.036, dur: 0.03, filter: 'bandpass', freq: 1500 + (i % 4) * 300, q: 4, gain: 0.42 });
    tone(92, { at: 0.28, dur: 0.7, to: 32, gain: 0.85, type: 'sine', attack: 0.003 });
    [-9, -8, -3].forEach((n) => tone(note(n), { at: 0.68, dur: 0.6, gain: 0.1, type: 'sawtooth', attack: 0.01 }));
  },
  // Series D: the power goes, there is a moment of nothing, and the warehouse lights come back one bank at a time.
  breakD: () => {
    duck(1.7);
    tone(210, { dur: 0.42, to: 28, gain: 0.4, type: 'sawtooth', attack: 0.002 });
    noise({ dur: 0.3, filter: 'lowpass', freq: 2400, to: 90, gain: 0.45 });
    [0.5, 0.86].forEach((at, i) => {
      tone(98 - i * 10, { at, dur: 0.42, to: 42, gain: 0.85, type: 'sine', attack: 0.002 });
      noise({ at, dur: 0.09, filter: 'bandpass', freq: 1000 + i * 300, q: 1.6, gain: 0.7 });
    });
    tone(120, { at: 0.52, dur: 1.1, gain: 0.06, type: 'sawtooth', attack: 0.05 });
  },
  // Under any of them, in the case that closes a season: the floor drops, and a low chord comes up out of the hole.
  breakFinale: () => {
    duck(2.6);
    tone(58, { dur: 1.9, to: 24, gain: 1, type: 'sine', attack: 0.004 });
    noise({ dur: 1.3, filter: 'lowpass', freq: 900, to: 70, gain: 0.7 });
    [-26, -19, -14, -11].forEach((n, i) => tone(note(n), { at: 0.75 + i * 0.05, dur: 1.9, gain: 0.13, type: 'sawtooth', attack: 0.35 }));
    for (let i = 0; i < 14; i++) tone(2400 + Math.random() * 3000, { at: 0.3 + i * 0.06, dur: 0.16, gain: 0.035, type: 'sine', attack: 0.001 });
  },
  // The held breath before a lie breaks: a low note swelling, a thin high one closing in on it, and then nothing.
  tension: () => {
    tone(55, { dur: 0.95, to: 58, gain: 0.5, type: 'sine', attack: 0.8 });
    tone(110, { dur: 0.95, to: 117, gain: 0.12, type: 'triangle', attack: 0.85 });
    tone(note(27), { at: 0.1, dur: 0.85, to: note(28), gain: 0.05, type: 'sine', attack: 0.75 });
    noise({ dur: 0.95, filter: 'bandpass', freq: 240, to: 1500, gain: 0.05, q: 0.8 });
  },
  // The gallery. These three are recordings (`npm run crowd:make`); what is here is only for when they cannot be fetched.
  gasp: () => noise({ dur: 0.5, filter: 'bandpass', freq: 900, to: 1500, q: 0.9, gain: 0.16 }),
  uproar: () => noise({ dur: 1.6, filter: 'bandpass', freq: 420, to: 300, q: 1.2, gain: 0.12 }),
  applause: () => {
    for (let i = 0; i < 60; i++) noise({ at: Math.random() * 2.4, dur: 0.02, filter: 'bandpass', freq: 900 + Math.random() * 1400, q: 2, gain: 0.12 });
  },
  // A season opens: a low swell, a chord that rises out of it, and a shimmer over the title.
  season: () => {
    duck(2.6);
    tone(note(-26), { dur: 2.8, gain: 0.5, type: 'sine', attack: 0.7 });
    noise({ dur: 1.1, filter: 'bandpass', freq: 260, to: 4200, q: 0.7, gain: 0.14 });
    tone(70, { at: 0.95, dur: 0.9, to: 34, gain: 0.7, type: 'sine', attack: 0.003 });
    [-7, 0, 5, 9, 12].forEach((s, i) => tone(note(s), { at: 0.95 + i * 0.045, dur: 2.4 - i * 0.1, gain: 0.12, type: 'triangle', attack: 0.02 }));
    [24, 29, 33, 36].forEach((s, i) => tone(note(s), { at: 1.25 + i * 0.13, dur: 1.1, gain: 0.035, type: 'sine', attack: 0.01 }));
  },
  // A video call rings twice, and somebody picks up.
  ring: () => {
    [0, 0.62].forEach((at) => [12, 16, 19, 16].forEach((s, i) => tone(note(s), { at: at + i * 0.105, dur: 0.22, gain: 0.17, type: 'sine', attack: 0.004 })));
    noise({ at: 1.24, dur: 0.05, filter: 'bandpass', freq: 1600, q: 1, gain: 0.14 });
  },
  // Somebody joins the meeting.
  join: () => {
    tone(note(14), { dur: 0.16, gain: 0.16, type: 'sine', attack: 0.004 });
    tone(note(21), { at: 0.12, dur: 0.34, gain: 0.16, type: 'sine', attack: 0.004 });
  },
  // A sheet of paper, picked up.
  page: () => {
    noise({ dur: 0.09, filter: 'highpass', freq: 2200 * vary(), to: 4600, gain: 0.16, bus: ui });
    noise({ at: 0.07, dur: 0.05, filter: 'bandpass', freq: 1500 * vary(), q: 0.8, gain: 0.12, bus: ui });
  },
  // Not guilty, and not one bar of Credibility lost: a run of small bells over the verdict.
  perfect: () => [24, 28, 31, 36, 40, 43, 48].forEach((s, i) => tone(note(s), { at: i * 0.075, dur: 0.7, gain: 0.07, type: 'sine', attack: 0.003 })),
  // Evidence lands on the desk.
  slam: () => {
    noise({ dur: 0.02, filter: 'lowpass', freq: 5000, gain: 0.6 });
    tone(92, { dur: 0.3, to: 40, gain: 0.75, type: 'sine', attack: 0.002 });
    tone(215, { dur: 0.1, to: 200, gain: 0.3, type: 'sine', attack: 0.001 });
    tone(505, { dur: 0.05, gain: 0.16, type: 'sine', attack: 0.001 });
    // The paper settles.
    noise({ at: 0.05, dur: 0.13, filter: 'highpass', freq: 3200, gain: 0.12 });
  },
  // Under a voiced callout, where the sting would be: the blow without the notes.
  impact: () => {
    tone(105, { dur: 0.42, to: 36, gain: 0.7, type: 'sine', attack: 0.002 });
    noise({ dur: 0.22, filter: 'lowpass', freq: 2600, to: 260, gain: 0.35 });
    noise({ at: 0.03, dur: 0.45, freq: 900, to: 4800, gain: 0.09, q: 0.6 });
  },
  // Evidence bounces off.
  bounce: () => {
    tone(300, { dur: 0.12, to: 600, gain: 0.2, type: 'triangle' });
    tone(600, { at: 0.12, dur: 0.18, to: 220, gain: 0.16, type: 'triangle' });
  },
  stamp: () => {
    tone(120, { dur: 0.2, to: 50, gain: 0.6, type: 'square' });
    noise({ dur: 0.1, filter: 'lowpass', freq: 2500, gain: 0.45 });
  },
  watch: () => {
    tone(110, { dur: 1.4, to: 104, gain: 0.14, type: 'sawtooth', attack: 0.4 });
    tone(165, { dur: 1.4, to: 156, gain: 0.08, type: 'sine', attack: 0.4 });
  },
  tell: () => {
    tone(note(31), { dur: 0.5, gain: 0.2, type: 'sine' });
    tone(note(38), { at: 0.05, dur: 0.6, gain: 0.12, type: 'sine' });
  },
  pop: () => tone(500 * vary(), { dur: 0.06, to: 900, gain: 0.16, type: 'sine', bus: ui }),
  slack: () => {
    tone(note(17), { dur: 0.08, gain: 0.16, type: 'sine', bus: ui });
    tone(note(22), { at: 0.07, dur: 0.14, gain: 0.16, type: 'sine', bus: ui });
  },
  // Partials that do not line up, a long tail. Every startup has one.
  gong: () => {
    duck(1.5);
    noise({ dur: 0.08, filter: 'lowpass', freq: 1800, gain: 0.4 });
    [1, 1.48, 2.09, 2.71, 3.93].forEach((m, i) => tone(98 * m, { dur: 2.6 - i * 0.35, gain: 0.26 / (i + 1), type: 'sine', attack: 0.004 }));
  },
  squeak: () => {
    tone(900, { dur: 0.09, to: 1700, gain: 0.25, type: 'sine' });
    tone(1700, { at: 0.09, dur: 0.14, to: 700, gain: 0.25, type: 'sine' });
  },
  static: () => {
    noise({ dur: 0.22, filter: 'bandpass', freq: 2200, q: 0.5, gain: 0.2 });
    for (let i = 0; i < 4; i++) noise({ at: Math.random() * 0.2, dur: 0.02, filter: 'highpass', freq: 4000, gain: 0.3 });
  },
  // A flip counter: the flap lets go, falls and lands. The War Room's sign, going back to 0.
  clack: () => {
    noise({ dur: 0.018, filter: 'highpass', freq: 3200, gain: 0.28 });
    noise({ at: 0.07, dur: 0.03, filter: 'bandpass', freq: 1400, q: 1.5, gain: 0.5 });
    tone(150, { at: 0.07, dur: 0.07, to: 90, gain: 0.3, type: 'square' });
    noise({ at: 0.13, dur: 0.015, filter: 'highpass', freq: 2600, gain: 0.14 });
  },
  // Series D. Dispo's confetti cannon: a thump, a burst, and then the paper comes down.
  cannon: () => {
    duck(0.9);
    tone(150, { dur: 0.22, to: 42, gain: 0.55, type: 'sine', attack: 0.002 });
    noise({ dur: 0.16, filter: 'lowpass', freq: 5200, to: 500, gain: 0.5 });
    [24, 28, 31, 36].forEach((n, i) => tone(note(n), { at: 0.08 + i * 0.045, dur: 0.22, gain: 0.09, type: 'triangle' }));
    for (let i = 0; i < 18; i++) {
      const at = 0.2 + (i / 18) * 1.1 + Math.random() * 0.06;
      noise({ at, dur: 0.03, filter: 'bandpass', freq: 3500 + Math.random() * 3500, q: 3, gain: 0.16 * (1 - i / 22) });
    }
  },
  // Wobble's spring: each swing is quicker and smaller than the last.
  boing: () => {
    let at = 0;
    for (let i = 0; i < 7; i++) {
      const dur = 0.13 * 0.86 ** i;
      const reach = 1 + 0.5 * 0.72 ** i;
      tone(i % 2 ? 250 * reach : 250 / reach, { at, dur: dur * 1.15, to: i % 2 ? 250 / reach : 250 * reach, gain: 0.26 * 0.8 ** i, type: 'triangle', attack: 0.004 });
      at += dur;
    }
  },
  // Rewind: a tape running backwards, faster and faster, and the button coming up.
  rewind: () => {
    noise({ dur: 0.02, filter: 'bandpass', freq: 1800, q: 1.5, gain: 0.35 });
    let at = 0.06;
    for (let i = 0; i < 14; i++) {
      const dur = 0.075 * 0.93 ** i;
      const f = 520 + i * 95 + (i % 3) * 70;
      tone(f, { at, dur, to: f * 0.72, gain: 0.09, type: 'sawtooth', attack: 0.004 });
      noise({ at, dur, filter: 'bandpass', freq: f * 3, q: 2, gain: 0.05 });
      at += dur;
    }
    noise({ at: at + 0.03, dur: 0.03, filter: 'bandpass', freq: 1200, q: 1.5, gain: 0.45 });
    tone(140, { at: at + 0.03, dur: 0.06, to: 90, gain: 0.25, type: 'square' });
  },
  // The warehouse coming back on, one rack at a time: a relay, then its hum, each a step higher.
  racks: () => {
    duck(1.8);
    [0, 4, 7, 12].forEach((n, i) => {
      const at = i * 0.34;
      noise({ at, dur: 0.025, filter: 'bandpass', freq: 1500, q: 1.2, gain: 0.45 });
      tone(110, { at, dur: 0.09, to: 62, gain: 0.32, type: 'sine', attack: 0.002 });
      tone(note(n - 12), { at: at + 0.04, dur: 2.3 - at, gain: 0.09, type: 'triangle', attack: 0.25 });
      tone(note(n), { at: at + 0.04, dur: 2.1 - at, gain: 0.035, type: 'sine', attack: 0.3 });
    });
  },
  // Old Cron's last job. Three soft notes on the way down, a pause, and the machine under the stairs clicks off.
  goodnight: () => {
    duck(2.2);
    [19, 15, 12].forEach((n, i) => {
      tone(note(n), { at: i * 0.32, dur: 0.9, gain: 0.2, type: 'sine', attack: 0.01 });
      tone(note(n - 12), { at: i * 0.32, dur: 0.9, gain: 0.07, type: 'triangle', attack: 0.02 });
    });
    noise({ at: 1.75, dur: 0.02, filter: 'bandpass', freq: 1300, q: 1.5, gain: 0.22 });
  },
};

/**
 * Each effect's place in the mix, in dB on top of what its recipe gives, set by measuring (`npm run sound:levels`). A
 * breakdown and a callout are the loudest things in the game, a verdict and a slam come next, then what a line of dialogue
 * asks for, and a button is the quietest.
 */
const TRIM: Partial<Record<Cue, number>> = {
  season: -4, applause: 1, breakdown: 2, breakAI: 2, breakB: 2, breakX: 2, breakC: 2, breakD: 2, breakFinale: 0, shout: 4, verdict: 2, slam: 1, testimony: 1, stamp: 1, cannon: 2, hurt: 3.5, gameover: 4, tension: -8,
  press: 5, gain: 3, update: 2.5, lead: 5, bounce: 7, move: 4, squeak: 1, boing: 2, clack: 3, static: 3, rewind: 3,
  confirm: 5, cancel: 6, slack: 5, select: 6, pin: 5, nav: 5, tick: 5, pop: 8, open: 9,
};

/** Everything there is to hear, for the tool that measures it (`npm run sound:levels`). */
export const CUES = Object.keys(SYNTH) as Cue[];
export const ROOMS = ['hum', 'clock', 'party', 'murmur', 'agents', 'fire', 'wind'];
/** How loud a voice is beside a callout, which is 1. */
export const LEVELS = { ruling: 1, reaction: 0.6, cry: 1.35, line: 1 };

/** Play a named cue. Safe to call before the first click: it just does nothing. */
export function play(cue: Cue) {
  if (volume <= 0) return;
  const c = ensure();
  if (!c || c.state !== 'running') return;
  const buf = samples.get(cue);
  if (buf) {
    const src = c.createBufferSource();
    src.buffer = buf;
    src.playbackRate.value = cue === 'select' || cue === 'nav' || cue === 'tick' || cue === 'pop' || cue === 'gasp' || cue === 'uproar' ? vary() : 1;
    const g = c.createGain();
    g.gain.value = 10 ** ((TRIM[cue] ?? 0) / 20);
    src.connect(g).connect(sfx);
    src.start();
    return;
  }
  trim = 10 ** ((TRIM[cue] ?? 0) / 20);
  SYNTH[cue]();
  trim = 1;
}

function loadVoice(key: string): Promise<AudioBuffer | null> {
  const url = voiceUrl.get(key);
  const c = ensure();
  if (!url || !c) return Promise.resolve(null);
  let p = voiceLoading.get(key);
  if (!p) {
    p = fetch(url)
      .then((r) => {
        if (!r.ok) throw new Error(`HTTP ${r.status}`);
        return r.arrayBuffer();
      })
      .then((a) => c.decodeAudioData(a))
      .then((buf) => {
        // Its case may have been left while it was on its way.
        if (voiceLoading.get(key) === p) voiceBuf.set(key, buf);
        return buf;
      })
      .catch(() => {
        // The sting plays this time. A flaky connection gets another try the next time the line comes up.
        if (voiceLoading.get(key) === p) voiceLoading.delete(key);
        return null;
      });
    voiceLoading.set(key, p);
  }
  return p;
}

/** The clips that are decoded and in memory, for the tests. */
export const voicesHeld = (): string[] => [...voiceBuf.keys()];

/**
 * A case is starting: fetches the clips it can use, and lets go of every other one. Decoded sound is large (about 7 MB of
 * spoken lines a case), and an evening of cases would add up to more than a phone gives a page.
 */
export function caseVoices(keys: string[]) {
  const wanted = new Set(keys.flatMap((line) => takesOf.get(line) ?? []));
  for (const k of [...voiceLoading.keys()])
    if (!wanted.has(k)) {
      voiceLoading.delete(k);
      voiceBuf.delete(k);
    }
  preloadVoices(keys);
}

/** Fetches the voiced callouts a case can use, so the first shout is not late. Keys are "<who>/<line>". */
export function preloadVoices(keys: string[]) {
  for (const line of keys) for (const k of takesOf.get(line) ?? []) if (!voiceBuf.has(k)) void loadVoice(k);
}

/**
 * Plays a voiced callout in place of the sting. Returns false when there is no clip for it (or sound cannot play yet),
 * so the caller plays the sting, and otherwise how long the clip runs in seconds (0 if it is still loading).
 * `pan` is where in the room it comes from: -1 is the far left, 1 the far right.
 */
export function playVoice(line: string, level = 1, dip = 0.65 * level, pan = 0): number | false {
  const takes = takesOf.get(line);
  // With the voices turned down to nothing, the caller plays the sting instead, which is an effect.
  if (volume <= 0 || levels.voices <= 0 || !takes) return false;
  const c = ensure();
  if (!c || c.state !== 'running') return false;
  const start = (buf: AudioBuffer) => {
    const src = c.createBufferSource();
    src.buffer = buf;
    const g = c.createGain();
    g.gain.value = level;
    src.connect(g).connect(side(pan, speech));
    src.start(0, LEAD);
    // A shout has the floor: the music steps back for it. A quiet reaction only nudges it.
    musicDip.gain.setTargetAtTime(1 - dip, c.currentTime, 0.04);
    musicDip.gain.setTargetAtTime(1, c.currentTime + buf.duration, 0.35);
    duck(buf.duration + 0.25);
  };
  const n = turn.get(line) ?? 0;
  turn.set(line, n + 1);
  const key = takes[n % takes.length]!;
  const buf = voiceBuf.get(key);
  if (buf) {
    start(buf);
    return buf.duration;
  }
  void loadVoice(key).then((b) => b && start(b));
  return 0;
}

/** A line said word for word (`src/data/spoken.ts`). `stop` cuts it off softly, for a player who has read ahead. */
export interface Speech {
  seconds: number;
  stop: () => void;
}

/** True when a line has a recording. */
export const canSpeak = (key: string): boolean => takesOf.has(key) && volume > 0 && levels.voices > 0;

/** How long a line takes to say, or 0 when it will not be said. Waits a moment for the clip to arrive. */
export async function lineSeconds(line: string): Promise<number> {
  if (!canSpeak(line)) return 0;
  const buf = await Promise.race([loadVoice(takesOf.get(line)![0]!), new Promise<null>((r) => window.setTimeout(() => r(null), 2500))]);
  return buf?.duration ?? 0;
}

/**
 * Says a whole line. A clip that has not arrived gets a third of a second, and then the line stays silent: a voice that
 * starts late talks over the next one. Resolves null when nothing is said.
 */
export async function speak(line: string, pan = 0): Promise<Speech | null> {
  const takes = takesOf.get(line);
  const c = canSpeak(line) ? ensure() : null;
  if (!takes || !c || c.state !== 'running') return null;
  const n = turn.get(line) ?? 0;
  turn.set(line, n + 1);
  const key = takes[n % takes.length]!;
  const buf = voiceBuf.get(key) ?? (await Promise.race([loadVoice(key), new Promise<null>((r) => window.setTimeout(() => r(null), 350))]));
  if (!buf) return null;
  const src = c.createBufferSource();
  src.buffer = buf;
  const g = c.createGain();
  g.gain.value = LEVELS.line;
  src.connect(g).connect(side(pan, speech));
  src.start(0, LEAD);
  musicDip.gain.cancelScheduledValues(c.currentTime);
  musicDip.gain.setTargetAtTime(0.45, c.currentTime, 0.08);
  musicDip.gain.setTargetAtTime(1, c.currentTime + buf.duration, 0.4);
  let over = false;
  src.onended = () => (over = true);
  return {
    seconds: buf.duration,
    stop: () => {
      if (over) return;
      over = true;
      const t = c.currentTime;
      g.gain.setTargetAtTime(0, t, 0.03);
      src.stop(t + 0.2);
      musicDip.gain.cancelScheduledValues(t);
      musicDip.gain.setTargetAtTime(1, t, 0.3);
    },
  };
}

/** A way into a bus from one side of the room. Straight in from the middle, or where the browser cannot place a sound. */
function side(pan: number, bus: GainNode): AudioNode {
  if (!pan || !ctx!.createStereoPanner) return bus;
  const p = ctx!.createStereoPanner();
  p.pan.value = pan;
  p.connect(bus);
  return p;
}

/** One letter of dialogue. Rate-limited, so fast text does not buzz. */
export function blip(v: Voice, loud = false) {
  if (volume <= 0 || levels.voices <= 0) return;
  const c = ensure();
  if (!c || c.state !== 'running') return;
  const now = c.currentTime;
  if (now - lastBlip < 0.055) return;
  lastBlip = now;
  if (v.kind === 'duck') return;
  // A shouted word is a little higher and a good deal louder.
  const f = v.pitch * vary() * (loud ? 1.12 : 1);
  tone(f, { dur: 0.045, gain: loud ? 0.5 : 0.3, type: v.wave, bus: voice });
  if (v.kind === 'robot') tone(f * 1.5, { dur: 0.03, gain: 0.12, type: 'square', bus: voice });
  if (v.kind === 'phone') noise({ dur: 0.03, filter: 'bandpass', freq: 1800, q: 4, gain: 0.08, bus: voice });
}

/** Sounds that a line of dialogue asks for by what it says. */
export function cuesInText(text: string): Cue[] {
  const out: Cue[] = [];
  if (/\*GONG\*|\*rings gong\*/i.test(text)) out.push('gong');
  if (/\(Squeak\.\)/.test(text)) out.push('squeak');
  if (/\*(speakerphone )?crackle\*|\(static\.?\)/i.test(text)) out.push('static');
  if (/\*clack\*/i.test(text)) out.push('clack');
  if (/\*fwoomp\*/i.test(text)) out.push('cannon');
  if (/\*boing\*/i.test(text)) out.push('boing');
  if (/\*whirr\*/i.test(text)) out.push('rewind');
  if (/\*clunk\*/i.test(text)) out.push('racks');
  if (/\*click\*/i.test(text)) out.push('goodnight');
  return out;
}

// ================================================================ music and room tone

/** MIDI note to Hz. */
const hz = (m: number) => 440 * 2 ** ((m - 69) / 12);

/**
 * One loop per season, played during cross-examinations: 16 steps a bar, a few bars, looped.
 * `step` schedules what sounds on one sixteenth note, `at` seconds from now. Original, and quiet on purpose.
 */
interface Loop {
  bpm: number;
  bars: number;
  /** Delay on the off-beat sixteenths, as a share of a step: a lazy swing. */
  swing?: number;
  step: (bar: number, s: number, at: number, beat: number) => void;
}

const M = (f: number, o: Omit<ToneOpts, 'bus'>) => tone(f, { ...o, bus: music });
const hat = (at: number, g = 0.03) => noise({ at, dur: 0.04, filter: 'highpass', freq: 7000, gain: g, bus: music });
const snare = (at: number, g = 0.06) => noise({ at, dur: 0.12, filter: 'bandpass', freq: 1800, q: 0.7, gain: g, bus: music });
const kick = (at: number, g = 0.25) => M(110, { at, dur: 0.16, to: 42, gain: g, type: 'sine', attack: 0.002 });

/** One per season (`Case.season`): a season without a loop does not compile. Series D's is ready before its cases are. */
const LOOPS: Record<Case['season'], Loop> = {
  // Series A: office lo-fi. Soft seventh chords, a lazy bassline, brushed hats.
  A: {
    bpm: 82,
    bars: 4,
    swing: 0.3,
    step(bar, s, at, beat) {
      const ch = [[53, 57, 60, 64], [52, 55, 59, 62], [50, 53, 57, 60], [48, 52, 55, 59]][bar]!;
      if (s === 0) ch.forEach((m) => M(hz(m), { at, dur: beat * 3.8, gain: 0.022, type: 'triangle', attack: 0.15 }));
      if (s === 0 || s === 6 || s === 10) M(hz(ch[0]! - 24 + (s === 10 ? 7 : 0)), { at, dur: beat * 0.9, gain: 0.09, type: 'sine' });
      if (s % 2 === 0) hat(at, s % 4 === 0 ? 0.02 : 0.012);
      if (s === 0 || s === 8) kick(at, 0.16);
      if (s === 4 || s === 12) snare(at, 0.035);
      const mel = [[72, 0, 0, 76], [71, 0, 74, 0], [0, 72, 0, 69], [67, 0, 71, 0]][bar]!;
      const n = s % 4 === 2 ? mel[s / 4 - 0.5] : 0;
      if (n) M(hz(n), { at, dur: beat * 0.7, gain: 0.03, type: 'sine', attack: 0.01 });
    },
  },
  // Series AI: a bright arpeggio that keeps catching on itself.
  AI: {
    bpm: 112,
    bars: 4,
    step(bar, s, at, beat) {
      const ch = [[57, 60, 64], [53, 57, 60], [48, 52, 55], [55, 59, 62]][bar]!;
      const up = [0, 1, 2, 1][s % 4]!;
      // The glitch: the last bar stutters on one note for a beat.
      const m = bar === 3 && s >= 12 ? ch[2]! + 12 : ch[up]! + (s >= 8 ? 12 : 0);
      M(hz(m), { at, dur: beat * 0.22, gain: 0.024, type: 'square' });
      if (s % 4 === 0) M(hz(ch[0]! - 24), { at, dur: beat * 0.4, gain: 0.05, type: 'square' });
      if (s % 4 === 2) hat(at, 0.015);
      if (s === 0 || s === 10) kick(at, 0.14);
    },
  },
  // Series B: the boardroom. A held chord, a pulsing low ostinato, one bell on the bar.
  B: {
    bpm: 72,
    bars: 4,
    step(bar, s, at, beat) {
      const ch = [[50, 53, 57], [46, 50, 53], [43, 46, 50], [45, 49, 52]][bar]!;
      if (s === 0) {
        ch.forEach((m) => {
          M(hz(m), { at, dur: beat * 3.9, gain: 0.016, type: 'sawtooth', attack: 0.5 });
          M(hz(m) * 1.004, { at, dur: beat * 3.9, gain: 0.012, type: 'sawtooth', attack: 0.6 });
        });
        M(hz(ch[2]! + 24), { at, dur: beat * 1.5, gain: 0.025, type: 'sine', attack: 0.003 });
        M(55, { at, dur: 0.5, to: 40, gain: 0.18, type: 'sine', attack: 0.003 });
      }
      if (s % 2 === 0) M(hz(ch[0]! - 12), { at, dur: beat * 0.35, gain: 0.05, type: 'triangle' });
    },
  },
  // Pre-Seed: 2013, so a chiptune. Square lead, triangle bass, a noise snare.
  X: {
    bpm: 126,
    bars: 4,
    step(bar, s, at, beat) {
      const root = [48, 43, 45, 41][bar]!;
      if (s % 4 === 0) M(hz(root - 12 + (s === 8 ? 7 : 0)), { at, dur: beat * 0.8, gain: 0.08, type: 'triangle' });
      const lead = [
        [72, 0, 76, 0, 79, 0, 76, 74],
        [74, 0, 71, 0, 67, 0, 71, 74],
        [76, 0, 72, 0, 69, 0, 72, 76],
        [77, 0, 76, 74, 72, 0, 0, 0],
      ][bar]!;
      if (s % 2 === 0 && lead[s / 2]) M(hz(lead[s / 2]!), { at, dur: beat * 0.4, gain: 0.03, type: 'square' });
      if (s === 4 || s === 12) snare(at, 0.05);
      if (s % 4 === 2) hat(at, 0.015);
    },
  },
  // Series C: the marketing floor. Bright synth pop over a metronome that never stops counting touches.
  C: {
    bpm: 118,
    bars: 4,
    step(bar, s, at, beat) {
      const ch = [[60, 64, 67], [55, 59, 62], [57, 60, 64], [53, 57, 60]][bar]!;
      // The metronome: a tick on every beat, a higher one on the bar.
      if (s % 4 === 0) M(s === 0 ? 2100 : 1500, { at, dur: 0.03, gain: s === 0 ? 0.03 : 0.018, type: 'sine', attack: 0.001 });
      // Off-beat chord stabs, the way a launch video sounds.
      if (s % 4 === 2) ch.forEach((m) => M(hz(m + 12), { at, dur: beat * 0.22, gain: 0.014, type: 'sawtooth', attack: 0.005 }));
      // An octave-bounce bass on the eighths.
      if (s % 2 === 0) M(hz(ch[0]! - 24 + (s % 4 === 2 ? 12 : 0)), { at, dur: beat * 0.4, gain: 0.06, type: 'triangle' });
      const lead = [
        [79, 0, 76, 0, 72, 0, 76, 79],
        [74, 0, 0, 71, 0, 74, 0, 0],
        [76, 0, 72, 0, 69, 0, 72, 76],
        [77, 0, 76, 0, 72, 0, 0, 0],
      ][bar]!;
      if (s % 2 === 0 && lead[s / 2]) M(hz(lead[s / 2]!), { at, dur: beat * 0.35, gain: 0.026, type: 'square', attack: 0.005 });
      if (s === 0 || s === 8) kick(at, 0.15);
      if (s === 4 || s === 12) snare(at, 0.04);
      if (s % 2 === 1) hat(at, 0.01);
    },
  },
  // Series D: the agents. A cheerful marimba that plays the same bar for ever, except for one note, and never the same one twice.
  D: {
    bpm: 108,
    bars: 8,
    step(bar, s, at, beat) {
      const mallet = (m: number, gain: number) => {
        M(hz(m), { at, dur: beat * 0.75, gain, type: 'sine', attack: 0.002 });
        M(hz(m) * 4, { at, dur: beat * 0.14, gain: gain * 0.3, type: 'sine', attack: 0.001 });
      };
      const same = [72, 0, 69, 72, 0, 77, 0, 74, 72, 0, 69, 0, 65, 67, 0, 69];
      // The one that is different: a new place in every bar.
      const odd: [number, number] = [[5, 79], [13, 70], [2, 74], [8, 76], [15, 65], [3, 67], [10, 77], [7, 81]][bar] as [number, number];
      const m = s === odd[0] ? odd[1] : same[s]!;
      if (m) mallet(m, s % 4 === 0 ? 0.045 : 0.034);
      // The floor moves under it, so the same bar keeps meaning something else.
      const root = [41, 41, 38, 38, 46, 46, 48, 48][bar]!;
      if (s === 0 || s === 6 || s === 10) M(hz(root + (s === 10 ? 7 : 0)), { at, dur: beat * 0.8, gain: 0.055, type: 'triangle', attack: 0.004 });
      if (s === 4 || s === 12) [12, 19, 24].forEach((n) => mallet(root + n, 0.012));
      if (s % 4 === 2) hat(at, 0.012);
      if (s === 0 || s === 8) kick(at, 0.14);
    },
  },
};

// ---- recorded music

/**
 * The recorded tracks: `src/assets/audio/music/<name>.mp3`, made and cut into seamless loops by `npm run music:make`
 * (tools/audio/music.mjs). `trial_<season>` plays in that season's testimonies. The file holds the loop and then its
 * first half second again, so looping from LAP to LAP + length is seamless whatever padding the decoder leaves.
 */
export type Track = 'title' | 'investigate' | 'puzzle' | 'reveal' | 'verdict' | 'finale' | 'gameover' | `trial_${Case['season']}`;
const trackFiles = import.meta.glob('../assets/audio/music/*.mp3', { eager: true, query: '?url', import: 'default' }) as Record<string, string>;
export const TRACKS = Object.keys(loopLengths) as Track[];
const trackUrl = (t: string) => trackFiles[`../assets/audio/music/${t}.mp3`];
const LAP = 0.25;
/** Decoded music is large (about 25 MB a track), so only the last few are kept. */
const KEEP = 4;
const trackBuf = new Map<string, AudioBuffer>();
/** Where each track had got to, so a testimony's music carries on after a break in it instead of starting again. */
const trackPos = new Map<string, number>();
let track: Track | null = null;
let playing: { name: string; src: AudioBufferSourceNode; gain: GainNode; at: number; from: number; drums?: AudioBufferSourceNode } | null = null;

function stopTrack() {
  if (!playing || !ctx) return;
  const { name, src, gain, at, from, drums } = playing;
  const len = (loopLengths as Record<string, number>)[name]!;
  // A track starts a moment after it is asked for (`at`). Stopped before that, it has not moved: a place before the
  // beginning would be refused the next time it starts, and there would be no music.
  trackPos.set(name, (from + Math.max(0, ctx.currentTime - at)) % len);
  gain.gain.cancelScheduledValues(ctx.currentTime);
  gain.gain.setTargetAtTime(0, ctx.currentTime, 0.25);
  src.stop(ctx.currentTime + 1.5);
  if (drums && drumFade) {
    drumFade.gain.cancelScheduledValues(ctx.currentTime);
    drumFade.gain.setTargetAtTime(0, ctx.currentTime, 0.25);
    drums.stop(ctx.currentTime + 1.5);
  }
  playing = null;
}

/** The drums over a courtroom track (`npm run music:drive`): same length, same beat. */
const drumsOf = (t: string) => `${t}.drive`;
const heats = (t: string) => !!trackUrl(drumsOf(t));

/**
 * How far a testimony has got, from 0 to 1 (`Game.cross`). A courtroom track starts behind a closed door, soft and dull,
 * opens up as it rises, and its drums come in over the second half. It follows how much the player has heard and pressed,
 * never which statement is the lie, or the music would give it away.
 */
let heat = 1;
let door: BiquadFilterNode | null = null;
let doorGain: GainNode;
let drumGain: GainNode;
let drumFade: GainNode | null = null;
const openness = () => ({ cut: 1500 * 12 ** Math.min(1, heat * 1.4), level: 0.8 + 0.2 * heat, drums: 0.6 * Math.max(0, (heat - 0.45) / 0.55) });

function buildDoor(c: AudioContext) {
  door = c.createBiquadFilter();
  door.type = 'lowpass';
  door.Q.value = 0.5;
  doorGain = c.createGain();
  drumGain = c.createGain();
  const o = openness();
  door.frequency.value = o.cut;
  doorGain.gain.value = o.level;
  drumGain.gain.value = o.drums;
  door.connect(doorGain).connect(music);
  drumGain.connect(music);
}

export function setHeat(to: number) {
  const next = Math.min(1, Math.max(0, to));
  if (next === heat) return;
  heat = next;
  if (!ctx || !door) return;
  const o = openness();
  // A new testimony starts closed at once. Rising is slow enough to feel and not to notice.
  const pace = heat === 0 ? 0.05 : 1.2;
  door.frequency.setTargetAtTime(o.cut, ctx.currentTime, pace);
  doorGain.gain.setTargetAtTime(o.level, ctx.currentTime, pace);
  drumGain.gain.setTargetAtTime(o.drums, ctx.currentTime, pace);
}

function startTrack(name: string, buf: AudioBuffer, drumBuf: AudioBuffer | null) {
  const c = ctx!;
  const len = (loopLengths as Record<string, number>)[name]!;
  const from = trackPos.get(name) ?? 0;
  const src = c.createBufferSource();
  const gain = c.createGain();
  src.buffer = buf;
  src.loop = true;
  src.loopStart = LAP;
  src.loopEnd = LAP + len;
  gain.gain.value = 0;
  gain.gain.setTargetAtTime(1, c.currentTime, name === 'reveal' ? 0.05 : 0.4);
  // Both start in the same instant from the same place, and loop at the same points, so they cannot drift apart.
  const at = c.currentTime + 0.02;
  let drums: AudioBufferSourceNode | undefined;
  if (heats(name)) {
    if (!door) buildDoor(c);
    src.connect(gain).connect(door!);
    if (drumBuf) {
      drums = c.createBufferSource();
      drums.buffer = drumBuf;
      drums.loop = true;
      drums.loopStart = LAP;
      drums.loopEnd = LAP + len;
      // Its own fade, so it leaves with the music it belongs to.
      const fade = c.createGain();
      fade.gain.value = 0;
      fade.gain.setTargetAtTime(1, c.currentTime, 0.4);
      drums.connect(fade).connect(drumGain);
      drumFade = fade;
      drums.start(at, from);
    }
  } else src.connect(gain).connect(music);
  src.start(at, from);
  playing = { name, src, gain, at, from, drums };
}

async function loadTrack(name: string): Promise<AudioBuffer | null> {
  const had = trackBuf.get(name);
  if (had) {
    trackBuf.delete(name);
    trackBuf.set(name, had);
    return had;
  }
  try {
    const r = await fetch(trackUrl(name)!);
    if (!r.ok) throw new Error(`HTTP ${r.status}`);
    const buf = await ctx!.decodeAudioData(await r.arrayBuffer());
    trackBuf.set(name, buf);
    for (const old of [...trackBuf.keys()].slice(0, -KEEP)) trackBuf.delete(old);
    return buf;
  } catch {
    return null;
  }
}

/** Fetches a case's music into the browser's cache, so a track starts at once when its moment comes. */
export function preloadMusic(names: Track[]) {
  if (!musicOn || volume <= 0) return;
  for (const n of names.flatMap((t) => (heats(t) ? [t, drumsOf(t)] : [t]))) if (trackUrl(n) && !trackBuf.has(n)) void fetch(trackUrl(n)!, { priority: 'low' } as RequestInit).then((r) => r.arrayBuffer()).catch(() => undefined);
}

/** What should be playing now, or null for silence. Tracks fade into one another. */
export function setMusic(name: Track | null) {
  if (name === track) return;
  track = name;
  stopTrack();
  setLoop(null);
  if (!name) return;
  if (!ensure()) return;
  musicLevel();
  // Music is a download: with the sound or the music switched off, nothing is fetched until it is switched on.
  // Nor before the first tap or key: a browser stays silent until then.
  if (musicOn && volume > 0 && unlocked) void startWhenReady(name);
}

async function startWhenReady(name: Track) {
  const [buf, drums] = await Promise.all([trackUrl(name) ? loadTrack(name) : null, heats(name) ? loadTrack(drumsOf(name)) : null]);
  if (track !== name || playing) return;
  if (buf) startTrack(name, buf, drums);
  else if (name.startsWith('trial_')) setLoop(name.slice(6));
}

/** The music of a season's opening or closing scene: a cue that plays once (`src/assets/audio/film/<name>.mp3`). */
const cueFiles = import.meta.glob('../assets/audio/film/*.mp3', { eager: true, query: '?url', import: 'default' }) as Record<string, string>;
export const FILM_CUES = Object.keys(cueFiles).map((k) => k.replace(/^.*\/|\.mp3$/g, ''));
let cuePlaying: { src: AudioBufferSourceNode; gain: GainNode } | null = null;

/** Gets a scene's music ready. The function it gives back starts it, or does nothing with the sound or the music off. */
export async function filmCue(name: string): Promise<() => void> {
  const url = cueFiles[`../assets/audio/film/${name}.mp3`];
  if (!url || !musicOn || volume <= 0 || !unlocked || !ensure()) return () => undefined;
  try {
    const buf = await ctx!.decodeAudioData(await (await fetch(url)).arrayBuffer());
    return () => {
      stopFilmCue(0.1);
      const src = ctx!.createBufferSource();
      const gain = ctx!.createGain();
      gain.gain.value = MUSIC_LEVEL * 1.15;
      src.buffer = buf;
      src.connect(gain).connect(faders.music);
      src.start();
      cuePlaying = { src, gain };
    };
  } catch {
    return () => undefined;
  }
}

/** Fades the scene's music out over some seconds. */
export function stopFilmCue(seconds = 1.6) {
  if (!cuePlaying || !ctx) return;
  cuePlaying.gain.gain.setTargetAtTime(0, ctx.currentTime, seconds / 4);
  cuePlaying.src.stop(ctx.currentTime + seconds);
  cuePlaying = null;
}

/** Music or sound was just switched on: whatever should be playing starts. */
function resumeTrack() {
  if (track && !playing && !loop && unlocked && ctx && musicOn && volume > 0) void startWhenReady(track);
}

// A hidden tab is silent: everything stops where it is and carries on when the player comes back.
if (typeof document !== 'undefined')
  document.addEventListener('visibilitychange', () => {
    if (!ctx) return;
    if (document.hidden) ctx.suspend().catch(() => undefined);
    else if (unlocked) ctx.resume().catch(() => undefined);
  });

let loop: Loop | null = null;
let loopTimer = 0;
let nextAt = 0;
let pos = 0;
let musicOn = true;
let ducked = false;

const MUSIC_LEVEL = 0.55;
function musicLevel() {
  if (!ctx) return;
  const want = track && musicOn && !ducked ? MUSIC_LEVEL : 0;
  music.gain.setTargetAtTime(want, ctx.currentTime, want ? 0.6 : 0.25);
}

/** A season's synthesised loop, or null: plays when its recorded track is missing or could not be fetched. */
function setLoop(season: string | null) {
  const next = season ? ((LOOPS as Record<string, Loop>)[season] ?? null) : null;
  if (next === loop) return;
  loop = next;
  clearInterval(loopTimer);
  loopTimer = 0;
  const c = ensure();
  if (!loop || !c) return;
  pos = 0;
  nextAt = c.currentTime + 0.1;
  loopTimer = window.setInterval(() => {
    if (!loop || !ctx || ctx.state !== 'running') return;
    const sixteenth = 60 / loop.bpm / 4;
    // A background tab runs this timer once a second or less. Notes it missed are skipped, not played all at
    // once when it catches up, and nothing is scheduled while the tab is hidden (like the heartbeat).
    if (document.hidden || nextAt < ctx.currentTime) {
      const behind = Math.max(0, Math.ceil((ctx.currentTime - nextAt) / sixteenth));
      pos += behind;
      nextAt += behind * sixteenth;
      if (document.hidden) return;
    }
    // Schedule a little ahead, so a busy frame never makes the music stumble.
    while (nextAt < ctx.currentTime + 0.2) {
      const s = pos % 16;
      const bar = Math.floor(pos / 16) % loop.bars;
      const at = Math.max(0, nextAt - ctx.currentTime) + (s % 2 && loop.swing ? sixteenth * loop.swing : 0);
      if (musicOn && volume > 0) loop.step(bar, s, at, sixteenth * 4);
      nextAt += sixteenth;
      pos++;
    }
  }, 50);
}

// ---- room tone

let ambNodes: AudioNode[] = [];
let ambTimer = 0;
let ambKind: string | null = null;

function ambLevel() {
  if (!ctx) return;
  amb.gain.setTargetAtTime(ambKind && musicOn ? 2 : 0, ctx.currentTime, 0.4);
}

function bed(filter: BiquadFilterType, freq: number, gain: number, q = 0.7) {
  const c = ctx!;
  const src = c.createBufferSource();
  src.buffer = noiseBuf;
  src.loop = true;
  const f = c.createBiquadFilter();
  f.type = filter;
  f.frequency.value = freq;
  f.Q.value = q;
  const g = c.createGain();
  g.gain.value = gain;
  src.connect(f).connect(g).connect(amb);
  src.start();
  ambNodes.push(src, f, g);
  return { f, g };
}

/**
 * Very quiet sound for the room: 'hum' (an office), 'clock' (the Data Room, the library), 'fire' (the lodge,
 * the manor), 'wind' (outdoors), 'party' (glasses now and then), 'murmur' (an open-plan floor behind
 * glass: the War Room) or 'agents' (small robots working, and a printer: the Agent Floor). Null for calls, Slack
 * and screens.
 */
export function setAmbience(kind: string | null) {
  if (kind === ambKind) return;
  const c = ensure();
  ambKind = kind;
  if (!c) return;
  for (const n of ambNodes) {
    try {
      (n as AudioScheduledSourceNode).stop?.();
    } catch {
      // Already stopped.
    }
    n.disconnect();
  }
  ambNodes = [];
  clearInterval(ambTimer);
  ambTimer = 0;
  ambLevel();
  if (!kind) return;
  const live = () => ctx && ctx.state === 'running' && musicOn && volume > 0 && !document.hidden;
  const A = (f: number, o: Omit<ToneOpts, 'bus'>) => tone(f, { ...o, bus: amb });
  if (kind === 'hum' || kind === 'clock' || kind === 'party' || kind === 'murmur' || kind === 'agents') bed('lowpass', 220, 0.035);
  if (kind === 'clock') {
    let tick = 0;
    ambTimer = window.setInterval(() => {
      if (!live()) return;
      noise({ dur: 0.02, filter: 'highpass', freq: tick++ % 2 ? 3500 : 2800, gain: 0.025, bus: amb });
    }, 1000);
  } else if (kind === 'party') {
    ambTimer = window.setInterval(() => {
      if (!live() || Math.random() > 0.25) return;
      const f = 2400 + Math.random() * 1400;
      A(f, { dur: 0.35, gain: 0.012, type: 'sine', attack: 0.002 });
      A(f * 1.5, { dur: 0.25, gain: 0.006, type: 'sine', attack: 0.002 });
    }, 1500);
  } else if (kind === 'murmur') {
    // Voices through glass, with no words in them, and a keyboard somewhere.
    const { f, g } = bed('bandpass', 520, 0.02, 1.4);
    ambTimer = window.setInterval(() => {
      if (!live()) return;
      const t = ctx!.currentTime;
      f.frequency.setTargetAtTime(380 + Math.random() * 420, t, 0.5);
      g.gain.setTargetAtTime(0.012 + Math.random() * 0.022, t, 0.6);
      if (Math.random() < 0.3) for (let i = 0; i < 3; i++) noise({ at: i * (0.07 + Math.random() * 0.05), dur: 0.012, filter: 'highpass', freq: 3000, gain: 0.012, bus: amb });
    }, 900);
  } else if (kind === 'agents') {
    // Small robots answering one another, two or three notes at a time, and now and then a report coming out.
    ambTimer = window.setInterval(() => {
      if (!live()) return;
      const r = Math.random();
      if (r < 0.4) {
        const f = 900 * 2 ** (Math.floor(Math.random() * 8) / 12);
        const n = 2 + Math.floor(Math.random() * 2);
        for (let i = 0; i < n; i++) A(f * (i % 2 ? 1.25 : 1), { at: i * 0.09, dur: 0.06, gain: 0.011, type: 'sine', attack: 0.004 });
      } else if (r < 0.52) {
        for (let i = 0; i < 6; i++) noise({ at: i * 0.075, dur: 0.05, filter: 'bandpass', freq: i % 2 ? 1500 : 1900, q: 2, gain: 0.014, bus: amb });
      }
    }, 1400);
  } else if (kind === 'fire') {
    bed('lowpass', 420, 0.05);
    ambTimer = window.setInterval(() => {
      if (!live() || Math.random() > 0.55) return;
      noise({ dur: 0.015 + Math.random() * 0.03, filter: 'bandpass', freq: 1500 + Math.random() * 2500, q: 2, gain: 0.04 + Math.random() * 0.05, bus: amb });
    }, 180);
  } else if (kind === 'wind') {
    const { f, g } = bed('bandpass', 420, 0.05, 0.9);
    ambTimer = window.setInterval(() => {
      if (!ctx) return;
      const t = ctx.currentTime;
      f.frequency.setTargetAtTime(280 + Math.random() * 400, t, 1.2);
      g.gain.setTargetAtTime(0.025 + Math.random() * 0.05, t, 1.5);
    }, 1800);
  }
}
