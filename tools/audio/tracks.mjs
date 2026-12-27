// What each of the game's tracks should sound like. Read by music.mjs, which makes them, and drive.mjs, which adds the drums.

/** Each track: its tempo (the packer needs it) and what it should sound like. `trial_<season>` plays in that season's testimonies. */
export const TRACKS = {
  title: { bpm: 126, text: 'Title screen of a courtroom drama with a sense of humour. Baroque meets drama in D minor: harpsichord and fast staccato strings in counterpoint like two lawyers arguing, pipe organ chords, timpani hits, full orchestra swelling into a proud heroic theme, with a modern drum kit driving it.' },
  trial_A: { bpm: 88, text: 'Cross-examination at a small startup. Laid-back office lo-fi with a detective streak: Rhodes electric piano, upright bass, brushed drums, muted guitar, a sly clarinet motif.' },
  trial_AI: { bpm: 112, text: 'Cross-examination in a company that has just put AI in everything. Bright, slightly too eager electronic arpeggios, bouncy synth bass, crisp drum machine, and a little glitch that repeats one note now and then.' },
  trial_B: { bpm: 76, text: 'Cross-examination in a boardroom during an audit. Poised and serious with a raised eyebrow: pulsing low strings, pizzicato, harp, soft timpani, one bell.' },
  trial_X: { bpm: 126, text: 'Cross-examination in a scrappy startup in 2013. Cheerful chiptune with a real bass guitar and real drums under square-wave leads.' },
  trial_C: { bpm: 118, text: 'Cross-examination on a marketing floor in 2028. Glossy synth pop: off-beat chord stabs, octave bass, claps, a ticking metronome that never stops, a bright cheeky lead.' },
  trial_D: { bpm: 108, text: 'Cross-examination on an office floor run by small robots. Marimba and kalimba playing nearly the same bar again and again with one note changed, soft mallets, friendly mechanical percussion, warm synth bass.' },
  investigate: { bpm: 84, text: 'Looking for clues in an empty office at night. Curious and hushed: vibraphone, double bass, soft shaker, muted trumpet far away. Very sparse, lots of space.' },
  puzzle: { bpm: 100, text: 'Working out a puzzle on paper. Light, focused, curious: pizzicato strings, woodblock, plucked bass, celesta. Very light drums. Neutral mood, never tense.' },
  reveal: { bpm: 138, text: 'The lie has just been exposed and the truth comes out. Fast, triumphant, driving: brass section playing the main motif, slap bass, wah guitar, energetic live drums, strings running underneath.' },
  finale: { bpm: 132, text: 'Cross-examination in the last case of a season, with everything at stake. Bold, urgent, still playful: low brass and strings trading a determined motif in D minor, driving slap bass, tight fast live drums, wah guitar, timpani under the turns. Proud, never grim.' },
  gameover: { bpm: 72, text: 'The hero has lost the argument, for now. Rueful and funny, not sad: a slow walking upright bass, a muted trumpet that sighs, soft brushes, a few shrugging piano chords. Very sparse. It should make the player smile and try again.' },
  verdict: { bpm: 104, text: 'Not guilty. Warm, happy, relieved, a small party in an office: horns, hand claps, organ, bright guitar, relaxed live drums.' },
};
