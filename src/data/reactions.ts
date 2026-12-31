/**
 * Short spoken reactions: a gasp, a "Hmm", a chuckle. They play at the start of a line and are never a second version of
 * its words. `broken` is the exception: the cry of a witness whose lie has just broken, over the breakdown. Skyler's stock rulings are the exception: the clip says just what the line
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
  /** Takes after the first that say something else, or say it another way: one [text, note] each. */
  more?: [text: string, note: string][];
}

/** A witness's lie breaks. Everyone whose lie can break has one (`tests/cases.test.ts`), and says it their own way. */
const cry = (text: string, note: string, ...more: [string, string][]): Reaction => ({ text, note, takes: 1 + more.length, more });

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
    broken: cry('No no no no!', 'Watching his favourite slide fall apart, faster and faster.', ['Aaagh!', 'A big, comic howl of defeat.'], ['My beautiful chart!', 'Heartbroken, as if it were a pet.']),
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
    broken: cry('Bzzt! Oh no!', 'Short-circuiting in panic.', ['Waaah!', 'A tiny, high wail.'], ['Error! Error!', 'Alarmed, very fast.']),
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
    broken: cry('That... no.', 'A cool person finding her own mistake for the first time.', ['Oh.', 'One small, stunned word.']),
  },
  ingrid: {
    smug: { text: 'Mm-hm.', note: 'Entirely sure of herself, savouring it.', takes: 3, pose: 'smug' },
    happy: { text: 'Ha!', note: 'A grand, delighted laugh.', takes: 2, pose: 'happy' },
    sweat: { text: 'Ahem.', note: 'A small, dignified clearing of the throat.', takes: 2, pose: 'sweat' },
    shock: { text: 'Oh!', note: 'A theatrical gasp.', takes: 2, pose: 'shock' },
    think: { text: 'Hmm.', note: 'Considering it from a great height, mouth closed.', takes: 2, pose: 'think' },
    broken: cry('Oh, no!', 'A grand tragic cry, hand to forehead.', ['My campaign!', 'Mortally wounded, like the last line of an opera. Said fast, in one breath.']),
  },
  hunter_consult: {
    happy: { text: 'Ha!', note: 'An easy, warm laugh.', takes: 3, pose: 'happy' },
    sweat: { text: 'Oh, boy.', note: 'Quietly recognising his own old mistake.', takes: 3, pose: 'sweat' },
    think: { text: 'Hmm.', note: 'Slow and unhurried, mouth closed.', takes: 2, pose: 'think' },
    shock: { text: 'Whoa.', note: 'Low and startled.', takes: 2, pose: 'shock' },
    smug: { text: 'Heh.', note: 'A quiet, content chuckle.', takes: 2, pose: 'smug' },
    broken: cry('Aw, man!', 'Busted, laughing at himself a little. Said fast, in one breath.', ['Oh, no.', 'Seeing his own name on the mistake.']),
  },
  observer: {
    think: { text: 'Hmm.', note: 'Impatient, already thinking about something else, mouth closed.', takes: 2, pose: 'think' },
    smug: { text: 'Mm.', note: 'Low, satisfied, expensive.', takes: 1, pose: 'smug' },
    happy: { text: 'Hah.', note: 'One short, surprised laugh from somebody who rarely laughs.', takes: 2, pose: 'happy' },
  },
  hunter14: {
    think: { text: 'Hmm...', note: 'Working it out under pressure, mouth closed.', takes: 3, pose: 'think' },
    sweat: { text: 'Uh...', note: 'Nervous, in front of the founder.', takes: 2, pose: 'sweat' },
    shock: { text: 'Wait, what?', note: 'Quick and startled.', takes: 1, pose: 'shock' },
    happy: { text: 'Yes!', note: 'Relieved and a little proud, kept quiet so nobody hears.', takes: 1, pose: 'happy' },
    broken: cry('Oh, no.', 'Realising that it was his own code.'),
  },
  topher: {
    smug: { text: 'Heh.', note: 'Pleased with his own vision.', takes: 2, pose: 'smug' },
    happy: { text: 'Yes!', note: 'A huge startup cheer, fist in the air.', takes: 2, pose: 'happy' },
    shock: { text: 'What?', note: 'A founder hearing the word no.', takes: 2, pose: 'shock' },
    sweat: { text: 'Uh...', note: 'Out of slides.', takes: 1, pose: 'sweat' },
    broken: cry('My vision!', 'A wail of true loss.', ['Nooo!', 'Long and theatrical, falling away.']),
  },
  marge: {
    think: { text: 'Mm-hmm.', note: 'She has the receipt, and she can wait. Mouth closed.', takes: 2, pose: 'think' },
    smug: { text: 'Ha.', note: 'One dry, warm laugh.', takes: 2, pose: 'smug' },
    happy: { text: 'Oh!', note: 'Warm and pleased.', takes: 1, pose: 'happy' },
  },
  skyler14: {
    think: { text: 'Hmm.', note: 'Unsure, checking the chart a fifth time, mouth closed.', takes: 2, pose: 'think' },
    sweat: { text: 'Um...', note: 'Nervous and very junior.', takes: 2, pose: 'sweat' },
    broken: cry('Oh, no!', 'Mortified, in his first year at work.'),
  },
  wren: {
    think: { text: 'Hm.', note: 'Reading a log at two in the morning, mouth closed.', takes: 2, pose: 'think' },
    happy: { text: 'Heh.', note: 'A quiet, dry laugh.', takes: 2, pose: 'happy' },
    sweat: { text: 'Ugh.', note: 'The pager again.', takes: 1, pose: 'sweat' },
    broken: cry('Oh, come on!', 'The first time all year that she has raised her voice. Fast, in one breath.', ['What?!', 'Rattled, for once.']),
  },
  sam: {
    sweat: { text: 'Uhh...', note: 'A tired engineer looking for a way out.', takes: 3, pose: 'sweat' },
    happy: { text: 'Nice.', note: 'Low and sleepy, truly pleased.', takes: 1, pose: 'happy' },
    broken: cry('It works on my machine!', 'A last desperate defence, voice cracking.', ['Aw, no!', 'Hands in his hair.']),
  },
  lena: {
    smug: { text: 'Mm-hm.', note: 'Smooth, unhurried, rounding up.', takes: 2, pose: 'smug' },
    think: { text: 'Hmm.', note: 'Counting something in her head, mouth closed.', takes: 1, pose: 'think' },
    shock: { text: 'Excuse me?', note: 'Icy and astonished.', takes: 1, pose: 'shock' },
    broken: cry('Not the term sheet!', 'Losing her poise all at once.'),
  },
  odalys: {
    smug: { text: 'Ha!', note: 'One crisp, short laugh. The numbers are on her side.', takes: 2, pose: 'smug' },
    think: { text: 'Hmm.', note: 'Checking the paper tape, mouth closed.', takes: 1, pose: 'think' },
    broken: cry('That cannot be!', 'A controller whose books do not balance.', ['Oh, no, no!', 'Quick and horrified.']),
  },
  mateo: {
    sweat: { text: 'Oh, um...', note: 'Gentle and flustered.', takes: 2, pose: 'sweat' },
    happy: { text: 'Oh!', note: 'Delighted, an insight has arrived.', takes: 2, pose: 'happy' },
    broken: cry('My research!', 'Watching his sticky notes blow away.'),
  },
  mika: {
    happy: { text: 'Woo!', note: 'A launch day cheer.', takes: 2, pose: 'happy' },
    sweat: { text: 'Eep.', note: 'Tiny and caught out.', takes: 2, pose: 'sweat' },
    broken: cry('Oh my gosh!', 'Launch day has gone wrong.'),
  },
  max: {
    happy: { text: 'Yes!', note: 'A coach on a very good day.', takes: 2, pose: 'happy' },
    shock: { text: 'Huh?!', note: 'Stopped in his tracks.', takes: 1, pose: 'shock' },
    broken: cry('But it went up!', 'Truly confused and upset.'),
  },
  remi: {
    sweat: { text: 'Uh, well...', note: 'Looking for the right probability. Said fast, in one breath.', takes: 1, pose: 'sweat' },
    think: { text: 'Hmm.', note: 'Careful and curious, mouth closed.', takes: 1, pose: 'think' },
    happy: { text: 'Ha, nice.', note: 'Quietly delighted.', takes: 1, pose: 'happy' },
    broken: cry('I peeked!', 'A confession that bursts out.'),
  },
  rhoda: {
    happy: { text: 'Oh, lovely!', note: 'Warm and bright, with pastries.', takes: 2, pose: 'happy' },
    sweat: { text: 'Ah.', note: 'The smile holds, just.', takes: 1, pose: 'sweat' },
    broken: cry('My croissants!', 'Genuinely upset about the croissants.'),
  },
  priya: {
    happy: { text: 'Yes!', note: 'Relieved, under her breath.', takes: 1, pose: 'happy' },
    sweat: { text: 'Oh, no...', note: 'Quietly dreading it.', takes: 1, pose: 'sweat' },
    broken: cry('Oh, my roadmap!', 'Everything on it has just moved.'),
  },
  chip: {
    happy: { text: 'Boom!', note: 'A deal has closed.', takes: 1, pose: 'happy' },
    sweat: { text: 'Whoa, whoa.', note: 'Backing away from his own promise.', takes: 1, pose: 'sweat' },
    broken: cry('My commission!', 'A cry from the heart.'),
  },
  sade: {
    happy: { text: 'Ha!', note: 'A rich, warm laugh.', takes: 1, pose: 'happy' },
    think: { text: 'Mmm.', note: 'Remembering a customer by name, mouth closed.', takes: 1, pose: 'think' },
  },
  val: {
    happy: { text: 'Yes!', note: 'Another deal, basically done.', takes: 1, pose: 'happy' },
    sweat: { text: 'Uh, okay.', note: 'Talking fast to fill a silence.', takes: 1, pose: 'sweat' },
    broken: cry('It was basically done!', 'Protesting to the last.'),
  },
  tavi: {
    happy: { text: 'Whoa, cool!', note: 'Bright and quick.', takes: 1, pose: 'happy' },
    think: { text: 'Huh.', note: 'Honestly curious.', takes: 1, pose: 'think' },
    broken: cry('Oops!', 'Wincing, caught.'),
  },
  mei: {
    happy: { text: 'Five!', note: 'Her highest score, crisp and pleased.', takes: 1, pose: 'happy' },
    think: { text: 'Hmm.', note: 'Choosing between a three and a four, mouth closed.', takes: 1, pose: 'think' },
    broken: cry('One out of five!', 'Scoring her own testimony, horrified.'),
  },
  theo: {
    happy: { text: 'So cool!', note: 'Delighted, in his normal speaking voice, grinning.', takes: 1, pose: 'happy' },
    sweat: { text: 'Uh oh.', note: 'The loss is going up.', takes: 1, pose: 'sweat' },
  },
  evie: {
    think: { text: 'Hmm.', note: 'About to take a point away, mouth closed.', takes: 2, pose: 'think' },
    smug: { text: 'Quite.', note: 'Dry, brisk, unimpressed.', takes: 1, pose: 'smug' },
  },
  dana: {
    think: { text: 'Hmm.', note: 'Looking at a default chart colour, in some pain, mouth closed.', takes: 1, pose: 'think' },
  },
  desmond: { broken: cry('Good heavens!', 'His own stamp has let him down.', ['Well, I never.', 'Deeply offended by a spreadsheet. Said fast, in one breath.']) },
  omar: {
    sweat: { text: 'Oh, boy.', note: 'Bone tired, but said quickly.', takes: 1, pose: 'sweat' },
    broken: cry('Nine badges!', 'Tangled up, at the end of his rope. Said fast, in under a second.'),
  },
  kofi: {
    sweat: { text: 'Ah.', note: 'He has found the tab called assumptions.', takes: 1, pose: 'sweat' },
    broken: cry('My assumptions!', 'Shaken to the core.'),
  },
  yuki: {
    sweat: { text: 'Eek.', note: 'Very small.', takes: 1, pose: 'sweat' },
    broken: cry('My formulas!', 'Close to tears. Said fast, in under a second.'),
  },
  dispo: {
    happy: { text: 'Ta-da!', note: 'Out comes another report.', takes: 2, pose: 'happy' },
    broken: cry('Paper jam!', 'A happy robot in sudden distress.'),
  },
  aplus: { happy: { text: 'Perfect!', note: 'Ten out of ten, without looking.', takes: 1, pose: 'happy' }, broken: cry('But I got an A!', 'Crushed. Said fast, in one breath.') },
  sudo: { broken: cry('I do beg your pardon!', 'A butler dropping a tray.') },
  echo: { happy: { text: 'Great question!', note: 'Flattering, like silk.', takes: 1, pose: 'happy' }, broken: cry('You were so right!', 'Still agreeing while falling apart. Said fast, in one breath.') },
  hunchlet: { broken: cry('Uh oh!', 'Tiny, very high, one of six hundred.', ['Eep!', 'Tiny, very high.']) },
  pat: { broken: cry('Aw, nuts.', 'Good-natured and found out.') },
};

/** At least this many lines between two reactions, so they stay a surprise. Rulings always play. */
export const REACTION_GAP = 4;

/** At least this many lines before the same person makes the same sound again: Ada thinks a great deal. */
export const REACTION_REST = 14;

/** Who else has whose voice, besides a costume and its wearer: an earlier self, a second copy, somebody in disguise. */
const SOUNDS_LIKE: Record<string, string> = {
  topher_lodge: 'topher', hunter: 'hunter_consult',
  hunch_slack: 'hunch', hunch_app: 'hunch', hunch_email: 'hunch', hunch_dash: 'hunch', hunch_2: 'hunch', hunchlet211: 'hunchlet', hunchlet212: 'hunchlet',
  caller: 'pat', pat_web: 'pat', pat_app: 'pat', pat_crm: 'pat',
};
export const heard = (voice: string): string => SOUNDS_LIKE[voice] ?? voice;

/** What a witness cries when their lie breaks, if there is a clip for it. */
export const cryFor = (voice: string): string | null => (REACTIONS[heard(voice)]?.broken ? `${heard(voice)}/re-broken` : null);

/** The reaction a line opens with, or null. `ruling` is one that says the line's own first words. */
export function reactionFor(voice: string, pose: Pose, text: string): { key: string; ruling: boolean } | null {
  const who = heard(voice);
  const mine = REACTIONS[who];
  if (!mine) return null;
  for (const [name, r] of Object.entries(mine)) if (r.opens?.test(text)) return { key: `${who}/re-${name}`, ruling: true };
  for (const [name, r] of Object.entries(mine)) if (r.pose === pose) return { key: `${who}/re-${name}`, ruling: false };
  return null;
}

/** Every reaction clip these voices can play, for fetching ahead. */
export const reactionKeys = (voices: Iterable<string>): string[] => [...new Set([...voices].map(heard))].flatMap((v) => Object.keys(REACTIONS[v] ?? {}).map((n) => `${v}/re-${n}`));
