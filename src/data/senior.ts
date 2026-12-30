import type { Case, Evidence } from '../engine/types';

/**
 * The Senior difficulty: any main case, from the first one on, with three bars of Credibility, hints that cost a bar and
 * two more items in the drive that are never the answer. It is the case itself (the same id, steps and answers), so
 * verdicts, extras and saved games count as they always do. New Game+ is something else: a new lie in every testimony.
 *
 * The two items have to fit every season, 2013 to 2029, so they name nobody and no product.
 */
export const SENIOR = { credibility: 3, hintCost: 1 } as const;

const DECOYS: Evidence[] = [
  {
    id: 'senior_lunch',
    name: 'The Lunch Order',
    icon: '🌯',
    summary: 'Somebody left it in the folder.',
    paper: 'bill',
    detail: 'LUNCH ORDER · one table by the window\n\nBurritos ............ 6\nPeople .............. 5\nBurritos per person . 1.2\n\nNote: the average is right. One person had two.\nIt has nothing to do with this case.',
  },
  {
    id: 'senior_invite',
    name: 'A Recurring Invite',
    icon: '📅',
    summary: 'Every Thursday. Nobody knows since when.',
    paper: 'mail',
    detail: 'From: a shared calendar\nSubject: Sync (recurring)\n\nWhen: every Thursday, 30 minutes\nAgenda: none\nAccepted: 9. Attended last week: 1.\n\nNotes from last week: "Anybody here?"',
  },
];

export function seniorCase(c: Case): Case {
  return {
    ...c,
    senior: true,
    maxCredibility: SENIOR.credibility,
    hintCost: SENIOR.hintCost,
    evidence: { ...c.evidence, ...Object.fromEntries(DECOYS.map((d) => [d.id, d])) },
    startingEvidence: [...c.startingEvidence, ...DECOYS.map((d) => d.id)],
  };
}
