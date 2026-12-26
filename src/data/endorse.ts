/**
 * Endorsements: the game's achievements, as endorsements on a work profile. Each is given by a character,
 * for a skill, once something in the save says so. Locked ones show a hint, not the skill's joke.
 * Brad endorses everyone for "Orthogonal" from the start.
 */

/** What an endorsement can ask the save. Built in `main.ts`. */
export interface Progress {
  closed: (id: string) => boolean;
  perfect: (id: string) => boolean;
  /** Cases closed with every bar of Credibility left, main game only. */
  perfects: number;
  found: (id: string, extra: string) => boolean;
  /** Cases where every extra has been found. */
  allExtras: number;
  shipped: number;
  gag: (id: string) => boolean;
  plusClosed: number;
}

export interface Endorsement {
  skill: string;
  by: string;
  note: string;
  hint: string;
  earned: (r: Progress) => boolean;
  /** From an expansion: listed (and counted) only once the main story is closed, like the expansion's cases. */
  expansion?: boolean;
}

const SERIES_B = ['pipeline-almost', 'revenue-not-started', 'setup-fee-arr', 'customer-family-tree', 'cac-shortcut', 'margin-glow-up', 'runway-longer', 'series-b-final-final'];

export const ENDORSEMENTS: Endorsement[] = [
  { skill: 'Orthogonal', by: 'brad', note: 'Brad endorses everyone for Orthogonal. He is not sure what it means either.', hint: '', earned: () => true },
  { skill: 'Stakeholder management', by: 'brad', note: 'You proved him wrong in a meeting and he endorsed you for it. That is the skill.', hint: 'Close Series A Case 1.', earned: (r) => r.closed('vanishing-signups') },
  { skill: 'Time zones', by: 'chip', note: 'Endorsed at 8:12 PM Pacific. Recorded as tomorrow.', hint: 'Close Series A Case 2.', earned: (r) => r.closed('nine-am-midnight') },
  { skill: 'Listening to customers who left', by: 'sade', note: 'Sade endorses you, on behalf of everyone the survey never reached.', hint: 'Close Series A Case 4.', earned: (r) => r.closed('beloved-feature') },
  { skill: 'Spreadsheets', by: 'odalys', note: 'Odalys printed your endorsement. It is in a binder now.', hint: 'Close Series A Case 8.', earned: (r) => r.closed('final-v7') },
  { skill: 'Reading the small print', by: 'elliot', note: 'Elliot endorsed you in red pen. Full marks. Show your work next time anyway.', hint: 'Close Series AI Case III.', earned: (r) => r.closed('missing-rows') },
  { skill: 'AI', by: 'observer', note: 'Sterling Vance endorsed you for AI. He has not asked what you did.', hint: 'Finish Series AI.', earned: (r) => r.closed('four-pats') },
  { skill: 'Verbal commitments', by: 'val', note: 'Val endorsed you out loud. She is counting it.', hint: 'Close Series B Case 1.', earned: (r) => r.closed('pipeline-almost') },
  { skill: 'Integrity', by: 'omar', note: 'Field: integrity. Value: high. Validation: you prosecuted your own report.', hint: 'Close Series B Case 4.', earned: (r) => r.closed('customer-family-tree') },
  { skill: 'Reading', by: 'desmond', note: 'Desmond endorsed you for Reading. He sampled your pre-reads. All material.', hint: 'Read a pre-read. Anyone. Ever.', earned: (r) => SERIES_B.some((id) => r.found(id, 'preread')) },
  { skill: 'Tabs', by: 'bea', note: 'Bea endorses you for Tabs. It is the highest honour she gives.', hint: 'Close a Series B case without losing any Credibility.', earned: (r) => SERIES_B.some((id) => r.perfect(id)) },
  { skill: 'Resilience', by: 'hunch', note: 'Hunch endorsed you for Resilience. Source: its own battery.', hint: 'Something only happens in the Series B finale, once, at 4%.', earned: (r) => r.gag('rescued') },
  { skill: 'Shipping', by: 'sam', note: 'Sam endorsed you for Shipping. He has a ticket open about it.', hint: 'Ship an action item at a verdict.', earned: (r) => r.shipped > 0 },
  { skill: 'Distinct counts', by: 'imogen', note: 'Imogen endorsed you once. Then changed it. It still counts once.', hint: 'Close Pre-Seed Case −3.', earned: (r) => r.closed('butler-did-it') },
  { skill: 'Dishes', by: 'marge', note: 'Marguerite endorsed you for Dishes. You never did any. That is the skill.', hint: 'Finish Pre-Seed.', earned: (r) => r.closed('number-only-up') },
  { skill: 'Thoroughness', by: 'duck', note: 'The duck endorsed you. It did not say anything. It never does.', hint: 'Find every extra in five cases.', earned: (r) => r.allExtras >= 5 },
  { skill: 'Statistical significance', by: 'remi', note: 'Remi endorsed you, with a confidence interval. It is narrow.', hint: 'Close ten cases without losing any Credibility.', earned: (r) => r.perfects >= 10 },
  { skill: 'Storytelling', by: 'mika', note: 'Mika endorsed you for Storytelling. Remi asked for a label.', hint: 'Close a case study in New Game+.', earned: (r) => r.plusClosed > 0 },
  { skill: 'Query strings', by: 'hunter_consult', note: 'Hunter endorsed you for Query Strings. Everything after the question mark counts. He wrote it on a napkin.', hint: 'Close Series C Case 1.', earned: (r) => r.closed('direct-traffic'), expansion: true },
  { skill: 'Reading the footer', by: 'elliot', note: 'Elliot endorsed you for Reading the Footer. You read 9-point type out loud, in court, to a VP.', hint: 'Close Series C Case 2.', earned: (r) => r.closed('monday-dip'), expansion: true },
  { skill: 'User interviews', by: 'mateo', note: 'Mateo endorsed you for User Interviews. Accused twice, acquitted twice. He is asking how we might stop there.', hint: 'Close Series C Case 3.', earned: (r) => r.closed('how-heard'), expansion: true },
  { skill: 'Customer knowledge', by: 'sade', note: "Sade endorsed you for Customer Knowledge. You knew it was the scanner. She knew the dog's name.", hint: 'Close Series C Case 4.', earned: (r) => r.closed('email-closed'), expansion: true },
  { skill: 'On-call', by: 'wren', note: 'Wren endorsed you for On-Call. You stayed up past eleven for a fern and a duck.', hint: 'Close Series C Case 5.', earned: (r) => r.closed('backfill-twice'), expansion: true },
  { skill: 'Data modeling', by: 'astrid', note: 'Astrid endorsed you for Data Modeling. You looked under the plant pot. She colored in the box.', hint: 'Leave no stone, or plant pot, unturned in Series C Case 5.', earned: (r) => r.found('backfill-twice', 'search'), expansion: true },
  { skill: 'Media buying', by: 'rhoda', note: 'Rhoda endorsed you for Media Buying. You ate zero pastries and found the footnote.', hint: 'Close Series C Case 6.', earned: (r) => r.closed('agency-180'), expansion: true },
  { skill: 'Experiment design', by: 'remi', note: 'Remi endorsed you for Experiment Design. Pre-registered, read once, at the end. He is 95% sure you would do it again.', hint: 'Close Series C Case 7.', earned: (r) => r.closed('holdout-early'), expansion: true },
  { skill: 'Attribution', by: 'hunter_consult', note: 'Hunter endorsed you for Attribution. You did 1 to 4 before 5. He gave you the last gold star and kept the sheet.', hint: 'Close Series C.', earned: (r) => r.closed('hunch-attribution'), expansion: true },
  { skill: 'Stakeholder alignment', by: 'mei', note: 'Mei endorsed you for Stakeholder Alignment. Five versions of one sale, and you raised the room from a 1 to a 3.', hint: 'Close Series C Case 8 without losing any Credibility.', earned: (r) => r.perfect('hunch-attribution'), expansion: true },
  { skill: 'Showing your work', by: 'evie', note: 'Evie endorsed you for Showing Your Work. Nine out of ten. She does not give tens.', hint: 'Close Series D Case I.', earned: (r) => r.closed('three-reports'), expansion: true },
  { skill: 'Still standing', by: 'wobble', note: 'Wobble endorsed you for Still Standing. The full text of the endorsement is "Wobble!"', hint: 'Close Series D Case II without losing any Credibility.', earned: (r) => r.perfect('overnight-insights'), expansion: true },
  { skill: 'Reading the footnotes', by: 'penny', note: 'Penny endorsed you for Reading the Footnotes. "Excellent.\u00b9 \u00b9 Sincerely."', hint: 'Close Series D Case III.', earned: (r) => r.closed('six-month-trial'), expansion: true },
  { skill: 'Going to look', by: 'hunter_consult', note: 'Hunter endorsed you for Going to Look. He counted twice. Fourteen both times.', hint: 'Look at everything on the farm in Series D Case IV.', earned: (r) => r.found('analyst-after', 'search'), expansion: true },
  { skill: 'Answering the phone', by: 'bea', note: 'Bea endorsed you for Answering the Phone. "I called. She picked up."', hint: 'Close Series D.', earned: (r) => r.closed('analyst-after'), expansion: true },
];
