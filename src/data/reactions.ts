/**
 * Short spoken reactions for the people heard most: a gasp, a "Hmm", a chuckle. They play at the start of a line and
 * are never a second version of its words. Skyler's stock rulings are the exception: the clip says just what the line
 * opens with. Clips are `src/assets/audio/voice/<who>/re-<name>.wav` (`npm run voice:make`), with takes like a callout's.
 */
import type { Pose } from '../engine/types';

export interface Reaction {
  /** What is said, and how: read by the voice tool. */
  text: string;
  note: string;
  takes: number;
  /** Plays on a line in this pose... */
  pose?: Pose;
  /** ...or on every line that opens with these words. */
  opens?: RegExp;
}

export const REACTIONS: Record<string, Record<string, Reaction>> = {
  skyler: {
    'credibility-deducted': { text: 'Credibility deducted.', note: 'A dry, calm ruling. A little sorry about it, not very.', takes: 4, opens: /^Credibility deducted\b/ },
    granted: { text: 'Granted.', note: 'Brisk and relaxed, a ruling he has already moved on from.', takes: 2, opens: /^Granted\b/ },
    order: { text: 'Order!', note: 'Raising his voice over a noisy room, one firm word.', takes: 3, opens: /^Order\b/ },
    overruled: { text: 'Overruled.', note: 'Firm, quick and final.', takes: 2, opens: /^Overruled\b/ },
    sustained: { text: 'Sustained.', note: 'Firm, quick and final.', takes: 2, opens: /^Sustained\b/ },
    shock: { text: 'What?', note: 'Caught completely off guard, quiet.', takes: 2, pose: 'shock' },
    think: { text: 'Hmm.', note: 'Weighing it up, unconvinced, mouth closed.', takes: 2, pose: 'think' },
    sweat: { text: 'Ahem.', note: 'An uneasy clearing of the throat.', takes: 2, pose: 'sweat' },
    happy: { text: 'Ha.', note: 'One short, warm, surprised laugh.', takes: 2, pose: 'happy' },
  },
  brad: {
    shock: { text: 'What?!', note: 'A shocked yelp, voice jumping up.', takes: 3, pose: 'shock' },
    smug: { text: 'Heh heh.', note: 'A short, self-satisfied chuckle.', takes: 3, pose: 'smug' },
    sweat: { text: 'Uhh...', note: 'Stalling nervously, caught out.', takes: 3, pose: 'sweat' },
    happy: { text: 'Ha!', note: 'One loud, delighted laugh.', takes: 2, pose: 'happy' },
  },
  elliot: {
    think: { text: 'Hmm...', note: 'Thoughtful and kind, a teacher letting the student get there, mouth closed.', takes: 3, pose: 'think' },
    shock: { text: 'Oh!', note: 'A soft gasp of surprise.', takes: 2, pose: 'shock' },
    smug: { text: 'Heh.', note: 'A quiet, dry chuckle.', takes: 2, pose: 'smug' },
    sweat: { text: 'Oof.', note: 'A small wince.', takes: 2, pose: 'sweat' },
    happy: { text: 'Ha!', note: 'A short, warm, pleased laugh.', takes: 2, pose: 'happy' },
  },
  hunch: {
    happy: { text: 'Yay!', note: 'Tiny and thrilled.', takes: 3, pose: 'happy' },
    think: { text: 'Hmm...', note: 'Pretending to think very hard, sing-song.', takes: 2, pose: 'think' },
    smug: { text: 'Ta-da!', note: 'Presenting a wrong answer with enormous pride.', takes: 3, pose: 'smug' },
    shock: { text: 'Oh no!', note: 'Small and alarmed.', takes: 2, pose: 'shock' },
    sorry: { text: 'Oops.', note: 'Small and sheepish.', takes: 2, pose: 'sorry' },
  },
  ada: {
    think: { text: 'Hmm.', note: 'Turning something over, curious, mouth closed.', takes: 4, pose: 'think' },
    happy: { text: 'Ha!', note: 'A short, bright, pleased laugh.', takes: 2, pose: 'happy' },
    smug: { text: 'Heh.', note: 'A dry little laugh, one step ahead.', takes: 2, pose: 'smug' },
    sweat: { text: 'Uh...', note: 'Briefly caught out and playing for time.', takes: 2, pose: 'sweat' },
    shock: { text: 'What?', note: 'Surprised, quick and quiet.', takes: 2, pose: 'shock' },
  },
  bea: {
    think: { text: 'Hm.', note: 'Checking a number that does not look right, mouth closed.', takes: 3, pose: 'think' },
    happy: { text: 'Ha.', note: 'One dry, quiet laugh, almost approving.', takes: 3, pose: 'happy' },
  },
  ingrid: {
    smug: { text: 'Mm-hm.', note: 'Entirely sure of herself, savouring it.', takes: 3, pose: 'smug' },
    happy: { text: 'Ha!', note: 'A grand, delighted laugh.', takes: 2, pose: 'happy' },
    sweat: { text: 'Ahem.', note: 'A small, dignified clearing of the throat.', takes: 2, pose: 'sweat' },
    shock: { text: 'Oh!', note: 'A theatrical gasp.', takes: 2, pose: 'shock' },
    think: { text: 'Hmm.', note: 'Considering it from a great height, mouth closed.', takes: 2, pose: 'think' },
  },
  hunter_consult: {
    happy: { text: 'Ha!', note: 'An easy, warm laugh.', takes: 3, pose: 'happy' },
    sweat: { text: 'Oh, boy.', note: 'Quietly recognising his own old mistake.', takes: 3, pose: 'sweat' },
    think: { text: 'Hmm.', note: 'Slow and unhurried, mouth closed.', takes: 2, pose: 'think' },
    shock: { text: 'Whoa.', note: 'Low and startled.', takes: 2, pose: 'shock' },
    smug: { text: 'Heh.', note: 'A quiet, content chuckle.', takes: 2, pose: 'smug' },
  },
};

/** At least this many lines between two reactions, so they stay a surprise. Rulings always play. */
export const REACTION_GAP = 4;

/** At least this many lines before the same person makes the same sound again: Ada thinks a great deal. */
export const REACTION_REST = 14;

/** The reaction a line opens with, or null. `ruling` is one that says the line's own first words. */
export function reactionFor(voice: string, pose: Pose, text: string): { key: string; ruling: boolean } | null {
  const mine = REACTIONS[voice];
  if (!mine) return null;
  for (const [name, r] of Object.entries(mine)) if (r.opens?.test(text)) return { key: `${voice}/re-${name}`, ruling: true };
  for (const [name, r] of Object.entries(mine)) if (r.pose === pose) return { key: `${voice}/re-${name}`, ruling: false };
  return null;
}

/** Every reaction clip these voices can play, for fetching ahead. */
export const reactionKeys = (voices: Iterable<string>): string[] => [...voices].flatMap((v) => Object.keys(REACTIONS[v] ?? {}).map((n) => `${v}/re-${n}`));
