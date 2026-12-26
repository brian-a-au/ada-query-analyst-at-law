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
  // Series C. A stand-in until the season's own people have art (see TITLE_CAST_NEXT). Hunter's old sprites are
  // never used for 2028: they would bring the beard back.
  C: [{ who: 'ada', pose: 'point' }, { who: 'ingrid', pose: 'smug' }, { who: 'elliot', pose: 'think' }, { who: 'skyler', pose: 'happy' }, { who: 'hunch', pose: 'smug' }],
  // Series D. A stand-in until Evie and the agents have art (see TITLE_CAST_NEXT).
  D: [{ who: 'ada', pose: 'point' }, { who: 'elliot', pose: 'think' }, { who: 'brad', pose: 'smug' }, { who: 'skyler', pose: 'sweat' }, { who: 'hunch', pose: 'happy' }],
};

/**
 * The line-up that takes a stage's place once every one in it has a picture of their own for that pose, and not
 * before: a season written ahead of its art keeps its stand-in until the art is packed. Series C's is the 2028
 * wardrobe, Hunter clean-shaven in the blazer, and Wren.
 */
export const TITLE_CAST_NEXT: Partial<Record<TitleStage, { who: string; pose: Pose }[]>> = {
  C: [{ who: 'ada_c', pose: 'point' }, { who: 'hunter_consult', pose: 'happy' }, { who: 'wren', pose: 'think' }, { who: 'skyler_c', pose: 'happy' }, { who: 'hunch', pose: 'smug' }],
  D: [{ who: 'ada_c', pose: 'point' }, { who: 'evie', pose: 'smug' }, { who: 'elliot_c', pose: 'think' }, { who: 'max', pose: 'happy' }, { who: 'hunch_2', pose: 'happy' }],
};

/** The room behind them, blurred. Series C borrows the conference room until the Growth War Room is painted. */
export const TITLE_BACKDROP: Record<TitleStage, Spot> = { A: 'judge', AI: 'analyst', B: 'dataroom', X: 'bullpen', plus: 'witness', C: 'judge', D: 'judge' };
/** A background picture (`bg/<name>`) that takes the backdrop's place once it exists. */
export const TITLE_BACKDROP_NEXT: Partial<Record<TitleStage, string>> = { C: 'warroom_judge', D: 'agentfloor_judge' };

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
  theo: [['happy', 'I could train a model for that.'], ['normal', 'Technically, it is learning.'], ['think', 'Have we tried more data?']],
  mei: [['normal', 'That is a 4.'], ['happy', 'Strongly agree!'], ['think', 'What did they do, though?']],
  rhoda: [['happy', 'Croissant?'], ['smug', 'Big quarter. Huge.'], ['normal', 'Platform-reported, of course.']],
  astrid: [['normal', 'Every table needs a key.'], ['happy', 'I drew a box around it.'], ['think', 'Is that a primary key, or a hopeful one?']],
  wren: [['normal', 'Line 212.'], ['smug', 'I am not on call. I am always on call.'], ['think', 'Late or not, in it goes.']],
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
  // Series D.
  evie: [['normal', 'Six out of ten.'], ['smug', 'I saw that. Seven.'], ['think', 'Is there a rubric for poking? There is now.']],
  hunch_2: [['happy', 'Up to twice the poke!'], ['sweat', 'Hunch 1.0 would have felt that.'], ['shock', 'I was very confident that you would not.']],
  max: [['happy', 'Poke me MORE!'], ['normal', 'Once a week. Each.'], ['happy', 'No rule said you could not!']],
  // Series C, for the line-up in TITLE_CAST_NEXT.
  hunter_consult: [['happy', 'I shaved for the job. The alpacas do not recognize me either.'], ['think', 'That poke is billable. One scoop of feed.'], ['smug', 'March 2022. My best work.']],
};
// The 2028 wardrobe answers a poke as its wearer does.
for (const [look, wearer] of [['ada_c', 'ada'], ['skyler_c', 'skyler'], ['elliot_c', 'elliot']] as const) if (TITLE_QUIPS[wearer]) TITLE_QUIPS[look] = TITLE_QUIPS[wearer]!;
