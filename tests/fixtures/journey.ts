/**
 * A test fixture, not a case in the game: a short hearing made of `journey` steps, so the step can be played by
 * the validator, the auto-player and the browser player before a released case uses every part of it.
 * It covers a plain journey, an extra model tab with a `fixed` row, a card no model sees (`step`), and a
 * teller's version with two answers (the Rashomon round of the Series C finale).
 *
 * In a browser: `npm run play:browser -- fixture-journey`, or the dev server with `?fixture=journey`.
 */
import { aiCast } from '../../src/data/cast';
import type { Case, Touch } from '../../src/engine/types';

const webinar: Touch = { channel: 'Webinar', icon: '🎥', what: 'Signup', when: 'Mar 2, 11:15', fields: [['utm_source', 'webinar']] };
const search: Touch = { channel: 'Paid search', icon: '🔎', what: 'Ad click', when: 'Apr 10, 16:40', fields: [['utm_source', 'paid_search'], ['Touch ID', 't-981']] };
const redirect: Touch = { channel: 'Redirect', icon: '↪️', what: '/go to /pricing', when: 'Apr 10, 16:40:01', fields: [['Status', '301']], kind: 'step' };
const email: Touch = { channel: 'Email', icon: '📧', what: 'Click', when: 'Apr 18, 09:00:04', fields: [['utm_source', 'newsletter'], ['User agent', 'LinkGuard/3.1'], ['Links clicked', '9 of 9']] };
const sale: Touch = { channel: 'Sale', icon: '💳', what: 'Purchase', when: 'Apr 18, 14:30', fields: [['Order', '#48213'], ['Amount', '$14,400']], kind: 'sale' };
const askHunch: Touch = { channel: 'Ask Hunch', icon: '🤖', what: 'First question', when: 'Apr 18, 14:49', fields: [['Plan', 'paid']] };

const fixture: Case = {
  id: 'fixture-journey',
  number: 99,
  label: 'T1',
  title: 'The Journey Fixture',
  tagline: 'One sale, three ways to count it. For tests only.',
  player: 'ada',
  sidekick: 'hunch',
  season: 'C',
  cast: aiCast,
  evidence: {
    eventlog: {
      id: 'eventlog',
      name: 'Event Log: Order #48213',
      icon: '🧾',
      summary: 'Every recorded event for one account, in order.',
      detail:
        'EVENT LOG · account 2041 · order #48213\n\nMar 2, 11:15       webinar signup      utm_source: webinar\nApr 10, 16:40      paid search click   utm_source: paid_search   touch id: t-981\nApr 10, 16:40:01   /go to /pricing     status: 301\nApr 18, 09:00:04   email click         utm_source: newsletter   user agent: LinkGuard/3.1   links clicked: 9 of 9\nApr 18, 14:30      purchase            order #48213   $14,400\nApr 18, 14:49      Ask Hunch opened    plan: paid\n\nRows: 6. Each touch id appears once.',
    },
    memo: { id: 'memo', name: 'A Memo', icon: '📄', summary: 'Not about this order.', detail: 'MEMO\n\nThe kitchen is out of oat milk.' },
  },
  startingEvidence: ['eventlog', 'memo'],
  steps: [
    { t: 'scene', spot: 'overview' },
    { t: 'say', who: 'skyler', pose: 'think', text: 'One order. Who gets the credit for it?' },
    {
      t: 'journey',
      who: 'elliot',
      prompt: 'Four cards on the way to order #48213. Which touch did no person make?',
      title: 'Order #48213',
      touches: [webinar, search, email, sale],
      answer: 2,
      expect: 'the click no person made',
      caught: 'Not a person',
      onCorrect: [{ t: 'say', who: 'elliot', pose: 'happy', text: 'A scanner. Nine links in four seconds. Strike it, and last touch moves to the ad.' }],
      wrong: [{ t: 'say', who: 'elliot', pose: 'think', text: 'A person did that one. Read the fields again.' }],
      hints: ['Read every field on every card.', 'One card has a user agent. Tap the email click.'],
    },
    {
      t: 'journey',
      who: 'elliot',
      prompt: 'The same order, as the new model read it. Which touch cannot have caused the sale?',
      title: 'Order #48213, to month-end',
      touches: [webinar, search, redirect, sale, askHunch],
      answer: 4,
      expect: 'the touch that came after the sale',
      models: ['first', 'last', 'linear', { id: 'hunch', label: 'Hunch Attribution™', credit: [0.1, 0.19, 0, 0, 0.71], fixed: [0.4, 0.6, 0, 0], note: 'It credits by removal effect.' }],
      caught: 'After the sale',
      fixed: [webinar, search, redirect, sale],
      fixedNote: 'The journey ends at the sale. Nothing after it is on the path.',
      onCorrect: [{ t: 'say', who: 'elliot', pose: 'smug', text: 'A touch after the sale cannot cause the sale.' }],
      wrong: [{ t: 'say', who: 'hunch', pose: 'smug', text: 'I would not strike that one. I would credit it to me.' }],
      hints: ['Compare the times.', 'One card is nineteen minutes after the purchase. Tap Ask Hunch.'],
    },
    { t: 'say', who: 'brad', pose: 'smug', text: 'My version is shorter. Search closed it. Twice.' },
    {
      t: 'journey',
      who: 'skyler',
      teller: 'brad',
      prompt: 'What actually closed order #48213?',
      title: 'Order #48213',
      touches: [webinar, search, search, sale],
      answer: [1, 2],
      expect: 'the card the event log does not support',
      style: { stamp: 'As told by Growth' },
      caught: 'Counted twice',
      onCorrect: [{ t: 'say', who: 'brad', pose: 'sweat', text: 'It was a very good click. It deserved a second row.' }],
      wrong: [{ t: 'say', who: 'brad', pose: 'happy', text: 'See? Even Ada agrees with that one.' }],
      hints: ['The log says each touch id appears once.', 'Two cards share touch id t-981. Tap either.'],
    },
    { t: 'end', title: 'Fixture closed', text: 'Three journeys read. One order, counted once.' },
  ],
};

export default fixture;
