/**
 * A test fixture, not a case in the game: one `triage` step, smaller than the one in Series D Case II. It covers a
 * card that falls over without one day, one that no day moves but the evidence breaks, and two that stand.
 *
 * In a browser: `npm run play:browser -- fixture-triage`, or the dev server with `?fixture=triage`.
 */
import { aiCast } from '../../src/data/cast';
import type { Case } from '../../src/engine/types';

const fixture: Case = {
  id: 'fixture-triage',
  number: 98,
  label: 'T2',
  title: 'The Triage Fixture',
  tagline: 'Four findings, three days. For tests only.',
  player: 'ada',
  sidekick: 'hunch',
  season: 'D',
  cast: aiCast,
  evidence: {
    log: { id: 'log', name: 'A Log', icon: '📜', summary: 'What the third finding was looking at.', detail: 'LOG\n\nThe counter was unplugged.' },
    memo: { id: 'memo', name: 'A Memo', icon: '📄', summary: 'Not about this.', detail: 'MEMO\n\nThe kitchen is out of oat milk.' },
  },
  startingEvidence: ['log', 'memo'],
  steps: [
    { t: 'scene', spot: 'judge' },
    { t: 'say', who: 'skyler', text: 'Four findings. Sort them.' },
    {
      t: 'triage',
      who: 'skyler',
      prompt: 'Which findings do we keep?',
      days: ['Mon, May 7', 'Tue, May 8', 'Wed, May 9'],
      holds: 1.05,
      insights: [
        { claim: 'Tuesdays are bigger.', basis: 'Based on one Tuesday.', bars: ['Tuesday', 'Other days'], all: [40, 10], without: [[40, 9], [0, 10], [40, 9]], keep: false, why: 'One Tuesday held it up.' },
        { claim: 'Yearly plans renew more often.', basis: 'Based on 900 renewals.', bars: ['Yearly', 'Monthly'], unit: '%', all: [94, 81], without: [[94, 80], [93, 81], [95, 82]], keep: true, why: 'It holds without any one day.' },
        { claim: 'Nobody visits any more.', basis: 'Based on one counter.', bars: ['Last week', 'This week'], all: [500, 0], without: [[500, 0], [500, 0], [500, 0]], keep: false, brokenBy: 'log', why: 'The counter was unplugged.' },
        { claim: 'Signups are up.', basis: 'Based on 1,200 signups.', bars: ['This week', 'Last week'], all: [1200, 1000], without: [[800, 670], [790, 660], [810, 670]], keep: true, why: 'The size moves, and the direction does not.' },
      ],
      onCorrect: [{ t: 'say', who: 'ada', text: 'Two of them stand.' }],
      wrong: [{ t: 'say', who: 'skyler', text: 'Credibility deducted.' }],
      hints: ['Move the slider.', 'Keep cards 2 and 4.'],
    },
    { t: 'end', title: 'Sorted!', text: 'Action items: Plug the counter in.' },
  ],
};

export default fixture;
