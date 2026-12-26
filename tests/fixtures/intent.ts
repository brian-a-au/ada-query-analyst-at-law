/**
 * A test fixture, not a case in the game: one `intent` step, smaller than the one in Series D Case III. It covers a
 * phrase only the reader talks about, one a side objects to, and one somebody outside the page objects to.
 *
 * In a browser: `npm run play:browser -- fixture-intent`, or the dev server with `?fixture=intent`.
 */
import { aiCast } from '../../src/data/cast';
import type { Case } from '../../src/engine/types';

const fixture: Case = {
  id: 'fixture-intent',
  number: 97,
  label: 'T3',
  title: 'The Intent Fixture',
  tagline: 'One goal, two gaps. For tests only.',
  player: 'ada',
  sidekick: 'elliot',
  season: 'D',
  cast: aiCast,
  evidence: {
    bill: { id: 'bill', name: 'The Bill', icon: '🧾', summary: 'What the last goal cost.', detail: 'BILL\n\nCakes: 400' },
    memo: { id: 'memo', name: 'A Memo', icon: '📄', summary: 'Not about this.', detail: 'MEMO\n\nThe kitchen is out of oat milk.' },
  },
  startingEvidence: ['bill', 'memo'],
  steps: [
    { t: 'scene', spot: 'judge' },
    { t: 'say', who: 'skyler', text: 'Write the goal down.' },
    {
      t: 'intent',
      who: 'skyler',
      prompt: 'Fill in the goal. Hunch will do exactly what it says.',
      goal: 'Hunch, order ___, but ___.',
      reader: 'hunch',
      sides: ['brad', 'skyler'],
      give: 'Give it to Hunch',
      gaps: [
        {
          label: 'What to order',
          evidence: 'bill',
          options: [
            { text: 'cake', says: [{ t: 'say', who: 'hunch', pose: 'happy', text: 'All of it!' }, { t: 'say', who: 'brad', pose: 'happy', text: 'Yes!' }] },
            { text: 'one cake', ok: true, says: [{ t: 'say', who: 'hunch', text: 'One. I can count to one.' }] },
          ],
        },
        {
          label: 'What to avoid',
          evidence: 'bill',
          options: [
            { text: 'spend no more than $40', ok: true, says: [{ t: 'say', who: 'hunch', text: 'Forty dollars. Noted.' }, { t: 'say', who: 'skyler', pose: 'happy', text: 'Good.' }] },
            { text: 'be sensible', says: [{ t: 'say', who: 'hunch', pose: 'smug', text: 'I am always sensible.' }, { t: 'say', who: 'elliot', pose: 'shock', text: 'It is not.' }] },
          ],
        },
      ],
      onCorrect: [{ t: 'say', who: 'ada', text: 'One cake, and it has a limit.' }],
      wrong: [{ t: 'say', who: 'skyler', text: 'Credibility deducted.' }],
      hints: ['How many cakes?', 'One cake, and no more than $40.'],
    },
    { t: 'end', title: 'Written down!', text: 'Action items: Eat the cake.' },
  ],
};

export default fixture;
