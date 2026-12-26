import type { Case } from '../engine/types';

/** One line shown at the start of a case, under the HUD, for a few seconds. A different one each time. */
export const TIPS = [
  'Correlation is not causation. (Hunch has asked us to note that this is disputed.)',
  'Press every statement. Witnesses love being asked twice.',
  'If a number only goes up, ask what it counts.',
  'A chart with no y-axis is an opinion.',
  '"Roughly" is not a unit.',
  'When two people use one word, ask both of them what it means.',
  'A TODO comment is a confession with a date on it.',
  'Check the denominator. Then check who chose it.',
  'Every dashboard is a definition somebody forgot to write down.',
  'If a witness says "obviously", the next thing they say is not.',
  'Re-cutting a chart is free. Unlike meetings.',
  'Averages hide things. Medians hide fewer.',
  'If the answer took four seconds, check what it read.',
  'A test that has never failed has probably never run.',
  'The pre-read is optional. So, technically, is being right.',
  'Count people, not taps.',
  'Last year belongs on the chart. It is usually the punchline.',
  'Evidence you have tried at a statement is marked. Trying it again costs nothing.',
  'The duck is listening.',
  'Every culprit in this game is a data bug. Everyone else is just having a week.',
];

/**
 * Tips a later season adds, one per case. They are shown in that season's cases only, beside the ones above, so
 * the main story's cases show the tips they always did.
 */
export const SEASON_TIPS: Partial<Record<Case['season'], string[]>> = {
  C: [
    'Direct traffic means "no tags". It does not mean anyone typed anything.',
    "A chart's last day is often still arriving. Look for where it says the data is complete through.",
    'A survey answer depends on how the question was asked. Check the form, not only the results.',
    'A click is a request for a link, from anyone or anything. Check how fast it came.',
    'When an extra amount equals a whole channel exactly, look for that channel counted twice.',
    'Platforms grade their own homework. If the claims add up to more than you sold, someone is counting twice.',
    "A test's answer is on the day you planned to read it. Every other day is a preview.",
    'Before you credit a touch, check that it happened before the sale.',
  ],
  D: [
    'Two reports can disagree and both be sure. Read which file each one used, and what it counted.',
    'Before you believe a pattern, take one day away and look again.',
    'If two reports use the same word for different numbers, ask each one what it counted.',
    'Count the sources, then check if they read each other.',
  ],
};

/** The tips a case can show: the main list, and its own season's. */
export const tipsFor = (season: Case['season']): string[] => [...TIPS, ...(SEASON_TIPS[season] ?? [])];
