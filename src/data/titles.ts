import type { Case, Pose, Spot } from '../engine/types';

/** How far the player has got: the season of the next open case, or New Game+ once the main story is closed. */
export type TitleStage = Case['season'] | 'plus';

/**
 * Who stands on the title screen at each stage, drawn from the sprites the cases already use,
 * so the clothes match the season (Brad wears the chore coat in Series B). The first entry is
 * in front and points at the logo. The duck and Hunch are placed as props, not in the line-up.
 * A single piece of key art at `src/assets/art/title/<stage>.webp` replaces the line-up if it exists.
 */
export const TITLE_CAST: Record<TitleStage, { who: string; pose: Pose }[]> = {
  A: [{ who: 'ada', pose: 'point' }, { who: 'brad', pose: 'shock' }, { who: 'skyler', pose: 'smug' }, { who: 'hunch', pose: 'happy' }],
  AI: [{ who: 'ada', pose: 'point' }, { who: 'elliot', pose: 'smug' }, { who: 'observer', pose: 'think' }, { who: 'hunch', pose: 'smug' }],
  B: [{ who: 'ada', pose: 'point' }, { who: 'brad_coat', pose: 'happy' }, { who: 'bea', pose: 'think' }, { who: 'observer', pose: 'smug' }, { who: 'hunch', pose: 'think' }],
  X: [{ who: 'hunter14', pose: 'point' }, { who: 'skyler14', pose: 'sweat' }, { who: 'topher', pose: 'smug' }, { who: 'marge', pose: 'normal' }, { who: 'duck', pose: 'normal' }],
  plus: [{ who: 'ada', pose: 'point' }, { who: 'mika', pose: 'happy' }, { who: 'remi', pose: 'think' }, { who: 'hunch', pose: 'happy' }],
  // Series C. A stand-in until the season's own people have art: Hunter (clean-shaven, in the blazer) and Wren
  // take places here when they do. Hunter's old sprites are never used for 2028: they would bring the beard back.
  C: [{ who: 'ada', pose: 'point' }, { who: 'ingrid', pose: 'smug' }, { who: 'elliot', pose: 'think' }, { who: 'skyler', pose: 'happy' }, { who: 'hunch', pose: 'smug' }],
};

/** The room behind them, blurred. */
/** Series C borrows the conference room until the Growth War Room is drawn. */
export const TITLE_BACKDROP: Record<TitleStage, Spot> = { A: 'judge', AI: 'analyst', B: 'dataroom', X: 'bullpen', plus: 'witness', C: 'judge' };

/**
 * Poke someone in the title line-up and they react: a pose (one they have art for) and a line.
 * Each poke moves on to the next line. Keep them to one short sentence.
 */
export const TITLE_QUIPS: Record<string, [Pose, string][]> = {
  ada: [['smug', 'Objection to the poke. Sustained.'], ['think', 'You clicked twice. Is that a duplicate row?'], ['happy', 'The numbers are innocent. Mostly.']],
  brad: [['shock', 'Directionally, I felt that.'], ['smug', 'That poke was up and to the right.'], ['sweat', 'Is this about the slide?']],
  brad_coat: [['happy', 'You noticed the coat. Limited drop of four hundred.'], ['smug', 'French workwear blue. Ask me about it.'], ['sweat', 'Please do not poke the coat.']],
  skyler: [['smug', 'Why is this number down?'], ['think', 'Remind me what the pre-read said.'], ['happy', 'Ship it.']],
  hunch: [['happy', 'Source: me. I am the source.'], ['think', 'Analysing the poke... It was a Tuesday.'], ['smug', 'Why would I deceive you? I am on your side. I am on every side.'], ['sweat', 'I only read the first thousand rows of that poke.']],
  elliot: [['smug', 'Show your working.'], ['think', 'One poke is not a sample size.'], ['happy', 'Gold star. In red pen.']],
  observer: [['think', 'One question. Was the poke AI?'], ['smug', 'Noted. Disappointing.'], ['shock', 'You can click things? Is that AI?']],
  bea: [['think', 'Please do not poke the binder.'], ['smug', 'I will need that poke in writing.'], ['happy', 'Reconciled.']],
  hunter14: [['think', 'Hold on. Let me ask the duck.'], ['happy', 'I will write that down. Eventually.'], ['sweat', 'Temporary fix. Fix Monday.']],
  skyler14: [['sweat', 'I checked the chart four times.'], ['think', 'Is this going in the investor update?'], ['happy', 'No mug yet. Life is good.']],
  topher: [['smug', 'Up and to the right!'], ['happy', '*GONG*'], ['shock', 'Do not show me anything that goes down.']],
  marge: [['smug', 'There is always a receipt, dear.'], ['think', 'Poking is not in the budget.'], ['happy', 'Sit down. Have some casserole.']],
  duck: [['normal', '...'], ['normal', '(The duck has heard worse.)'], ['normal', '(Squeak.)']],
  mika: [['happy', 'Case studies! One per poke.'], ['smug', 'That poke is going in the launch deck.'], ['think', 'What is the label for this?']],
  ingrid: [['smug', 'We call that a touchpoint.'], ['think', 'Which channel gets the credit for that poke?'], ['happy', 'Brand love. Measured in pokes.']],
  remi: [['think', 'One poke is not significant.'], ['smug', 'Poke again. I need a bigger sample.'], ['happy', 'Label: Poke.']],
};
