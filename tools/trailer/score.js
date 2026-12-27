// The trailer's music, written for it and synthesised like the rest of the game's sound. 120 beats a minute, D minor.
// Times are seconds from the start of the film and match the cuts in film.js.
export function score(ctx) {
  const hz = (m) => 440 * 2 ** ((m - 69) / 12);
  const out = ctx.createGain(); out.gain.value = 0.8; out.connect(ctx.destination);
  const wet = ctx.createConvolver();
  const ir = ctx.createBuffer(2, ctx.sampleRate * 1.8, ctx.sampleRate);
  let seed = 7; const rnd = () => ((seed = (seed * 16807) % 2147483647) / 2147483647) * 2 - 1;
  for (let c = 0; c < 2; c++) { const d = ir.getChannelData(c); for (let i = 0; i < d.length; i++) d[i] = rnd() * (1 - i / d.length) ** 3; }
  wet.buffer = ir; const send = ctx.createGain(); send.gain.value = 0.22; send.connect(wet).connect(out);
  const nb = ctx.createBuffer(1, ctx.sampleRate * 2, ctx.sampleRate); { const d = nb.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = rnd(); }

  function osc(m, t, dur, g, { type = 'sawtooth', cut = 0, cutTo = 0, att = 0.005, det = 0, pan = 0, rev = 0.5, to = 0, q = 1 } = {}) {
    const o = ctx.createOscillator(), a = ctx.createGain(), p = ctx.createStereoPanner();
    o.type = type; o.frequency.setValueAtTime(hz(m), t); if (to) o.frequency.exponentialRampToValueAtTime(to, t + dur); o.detune.value = det; p.pan.value = pan;
    a.gain.setValueAtTime(0.0001, t); a.gain.linearRampToValueAtTime(g, t + att); a.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    let n = o; if (cut) { const f = ctx.createBiquadFilter(); f.type = 'lowpass'; f.Q.value = q; f.frequency.setValueAtTime(cut, t); f.frequency.exponentialRampToValueAtTime(cutTo || cut, t + dur); n = o.connect(f); }
    n.connect(a).connect(p); p.connect(out); if (rev) { const r = ctx.createGain(); r.gain.value = rev; p.connect(r).connect(send); }
    o.start(t); o.stop(t + dur + 0.03);
  }
  function hiss(t, dur, g, { type = 'highpass', f = 7000, to = 0, q = 0.7, up = false, rev = 0.2 } = {}) {
    const s = ctx.createBufferSource(), b = ctx.createBiquadFilter(), a = ctx.createGain(); s.buffer = nb; s.loop = true; b.type = type; b.Q.value = q;
    b.frequency.setValueAtTime(f, t); if (to) b.frequency.exponentialRampToValueAtTime(to, t + dur);
    if (up) { a.gain.setValueAtTime(0.0001, t); a.gain.exponentialRampToValueAtTime(g, t + dur); a.gain.setValueAtTime(0.0001, t + dur + 0.005); }
    else { a.gain.setValueAtTime(g, t); a.gain.exponentialRampToValueAtTime(0.0001, t + dur); }
    s.connect(b).connect(a).connect(out); if (rev) { const r = ctx.createGain(); r.gain.value = rev; a.connect(r).connect(send); }
    s.start(t, t % 1); s.stop(t + dur + 0.03);
  }
  const kick = (t, g = 0.8) => { osc(45, t, 0.28, g, { type: 'sine', to: 42, rev: 0 }); hiss(t, 0.02, g * 0.25, { f: 3000, rev: 0 }); };
  const clap = (t, g = 0.3) => { for (const d of [0, 0.012, 0.024]) hiss(t + d, 0.16, g * 0.6, { type: 'bandpass', f: 1700, q: 0.9, rev: 0.7 }); };
  const hat = (t, g = 0.07) => hiss(t, 0.045, g, { f: 8500, rev: 0 });
  const boom = (t, g = 0.9) => { osc(40, t, 1.6, g, { type: 'sine', to: 28, rev: 0.8 }); hiss(t, 0.9, g * 0.28, { type: 'lowpass', f: 1400, to: 90, rev: 1 }); };
  const riser = (t, dur, g = 0.22) => { hiss(t, dur, g, { type: 'bandpass', f: 400, to: 7000, q: 1.4, up: true, rev: 0.6 }); };
  const CH = [[62, 65, 69], [58, 62, 65], [65, 69, 72], [60, 64, 67]]; // Dm, Bb, F, C
  const stab = (ch, t, dur = 0.2, g = 0.055) => ch.forEach((m, i) => [-9, 9].forEach((d, k) => osc(m, t, dur, g, { det: d, cut: 3200, cutTo: 700, pan: (k ? 0.45 : -0.45) * (i ? 1 : 0.3), rev: 0.6 })));
  const lead = (m, t, dur, g = 0.085) => [-7, 6].forEach((d) => osc(m, t, dur, g, { type: d < 0 ? 'sawtooth' : 'square', det: d, cut: 4200, cutTo: 1500, att: 0.012, rev: 0.7, pan: d / 40 }));
  const pluck = (m, t, g = 0.09, pan = 0) => { osc(m, t, 0.24, g, { type: 'triangle', rev: 0.6, pan }); osc(m + 12, t, 0.1, g * 0.35, { type: 'square', cut: 3000, rev: 0.4, pan }); };
  const S = 0.125; // a sixteenth
  // The tune: eighths, two bars of question and two of answer.
  const TUNE = [[74, 0, 77, 0, 81, 0, 0, 79], [77, 0, 74, 0, 70, 0, 74, 77], [72, 0, 77, 0, 81, 0, 84, 0], [82, 0, 81, 0, 79, 0, 76, 0]];

  // 0 to 7: a quiet office. Soft chords and a clock.
  for (let b = 0; b < 3; b++) { const t = 0.2 + b * 2.2; [[62, 65, 69, 72], [58, 62, 65, 69], [55, 58, 62, 65]][b].forEach((m, i) => osc(m, t + i * 0.03, 2.6, 0.075, { type: 'triangle', att: 0.08, rev: 1 })); osc(CH[b][0] - 24, t, 1.8, 0.14, { type: 'sine', rev: 0.2 }); }
  for (let t = 0; t < 7; t += 0.5) hiss(t, 0.025, t % 1 ? 0.12 : 0.18, { type: 'bandpass', f: t % 1 ? 2600 : 3400, q: 6, rev: 0.3 });
  // 7 to 16: it tightens.
  boom(7); boom(9); boom(11); boom(13, 0.6);
  for (let t = 7; t < 15; t += 0.25) { const b = Math.floor((t - 7) / 2) % 4, i = Math.round((t - 7) / 0.25); osc([38, 34, 36, 33][b] + (i % 4 === 3 ? 12 : 0), t, 0.22, 0.17 + (t - 7) * 0.008, { cut: 420 + (t - 7) * 130, cutTo: 160, rev: 0.1 }); if (t >= 9) hat(t, 0.04); }
  for (let t = 13; t < 15.5; t += t < 14.5 ? 0.25 : 0.125) clap(t, 0.06 + (t - 13) * 0.06);
  riser(13, 2.75, 0.3);

  /** The band. `o` says what plays. */
  function bar(t, n, o = {}) {
    const ch = CH[n % 4], root = ch[0] - 24, len = o.beats ?? 4;
    for (let s = 0; s < len * 4; s++) {
      const at = t + s * S;
      if (s % 4 === 0 && o.kick !== false) kick(at);
      if (s % 8 === 4) clap(at);
      if (s % 4 === 2) hat(at, 0.1); else if (s % 2 === 1) hat(at, 0.035);
      if (s % 4 !== 0 || o.kick === false) { if (s % 2 === 0 || s % 8 === 7) osc(root + (s % 8 === 6 ? 12 : 0), at, 0.13, 0.24, { cut: 1100, cutTo: 220, q: 4, rev: 0 }); }
      if (o.stabs !== false && [3, 6, 11, 14].includes(s)) stab(ch.map((m) => m), at);
      if (o.arp && s % 2 === 0) pluck(ch[(s / 2) % 3] + 12 + (s >= 8 ? 12 : 0), at, 0.07, s % 4 ? 0.4 : -0.4);
      if (o.tune && s % 2 === 0) { const m = TUNE[n % 4][s / 2]; if (m) lead(m, at, TUNE[n % 4][s / 2 + 1] ? 0.24 : 0.42); }
    }
  }
  // 16 to 27: Ada. The tune in full, then room for the case.
  boom(16);
  for (let n = 0; n < 5; n++) bar(16 + n * 2, n, { tune: n < 2, arp: n >= 2, stabs: n < 2 });
  bar(26, 5, { beats: 2, arp: true, stabs: false }); riser(26, 1.9, 0.25);
  // 28: the objection gets the floor to itself, then the band comes back under it.
  boom(28, 1); stab([50, 57, 62, 65], 28, 1.2, 0.07); boom(29.7, 0.9); riser(31.5, 2.4, 0.22);
  for (let t = 30.5; t < 34; t += 0.5) { osc(38, t, 0.4, 0.2, { cut: 500, cutTo: 150, rev: 0.2 }); if (t >= 32) kick(t, 0.6); }
  // 34 to 51: the puzzles.
  boom(34, 0.8);
  for (let n = 0; n < 8; n++) bar(34 + n * 2, n, { tune: n >= 4, arp: n < 4, stabs: n % 2 === 1 || n >= 4 });
  for (let t = 50; t < 51; t += t < 50.5 ? 0.25 : 0.125) { clap(t, 0.22); if (t % 0.5 === 0) kick(t); } riser(49.5, 1.45, 0.26);
  // 51 to 57: one chord per season, climbing.
  [[62, 65, 69], [58, 62, 65], [65, 69, 72], [60, 64, 67], [67, 70, 74], [69, 73, 76]].forEach((ch, i) => {
    const t = 51 + i; boom(t, 0.7); stab(ch, t, 0.85, 0.075); lead(ch[2] + 12, t, 0.7, 0.06);
    for (let s = 0; s < 8; s++) { if (s % 4 === 0) kick(t + s * S); osc(ch[0] - 24, t + s * S, 0.11, 0.2, { cut: 700 + i * 220, cutTo: 200, q: 3, rev: 0 }); if (s % 2) hat(t + s * S, 0.07); }
  });
  // 57 to 61: three shouts, three stops (three beats, two beats, three beats).
  [62, 58, 57].forEach((m, i) => { const t = [57, 58.5, 59.5][i]; boom(t, 0.8); stab([m, m + 7, m + 12], t, 0.4, 0.07); kick(t + 0.5, 0.6); clap(t + 0.75, 0.2); });
  // 61 to 64: up to the promise, then it stops dead.
  for (let i = 0; i < 24; i++) { const t = 61 + i * S; pluck([62, 65, 69, 74][i % 4] + (i >= 12 ? 12 : 0), t, 0.1, i % 2 ? 0.4 : -0.4); if (i % 4 === 0) kick(t); if (i >= 16) clap(t, 0.1 + (i - 16) * 0.02); osc(33, t, 0.11, 0.2, { cut: 500 + i * 60, cutTo: 200, q: 3, rev: 0 }); }
  riser(61.5, 2.4, 0.28);
  // 68: the name.
  boom(68, 1); stab([62, 65, 69, 74], 68, 1.6, 0.07);
  bar(68, 0, { tune: true }); bar(70, 3, { tune: true, beats: 2, stabs: false });
  boom(71, 0.9); [50, 57, 62, 66, 69, 74, 78].forEach((m, i) => osc(m, 71, 2.4, 0.055, { det: i % 2 ? 6 : -6, cut: 3600, cutTo: 500, att: 0.01, pan: (i - 3) / 6, rev: 1 })); osc(26, 71, 2.3, 0.35, { type: 'sine', rev: 0.3 });
}
