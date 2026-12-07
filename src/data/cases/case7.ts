import type { Case, ChartView } from '../../engine/types';
import { cast } from '../cast';

/**
 * Case 7: The Case of the Infinite Users.
 * Truth: Brad announced 100,400 users. 40,000 of them are load-test accounts
 * (asdf+1@asdf.com … asdf+40000@asdf.com) that Tavi, the intern, created
 * exactly as ticket INTERN-1 asked. The ticket never named an environment, so
 * it ran on production, and the dashboard's "exclude test accounts" filter was
 * off. Real users: 60,400. Ada defends her rival; Odalys prosecutes.
 */

const MONTHS = ['Jul', 'Aug', 'Sep', 'Oct', 'Nov'];
const ALL = [54, 56, 58, 99.2, 100.4];
const REAL = [54, 56, 58, 59.2, 60.4];

function log(v: ChartView) {
  if (v.view === 'domains') {
    return {
      head: ['Email domain', 'Accounts'],
      rows: [
        ['asdf.com', '40,000'],
        ['gmail.com', '21,300'],
        ['outlook.com', '9,800'],
        ['acme.com', '412'],
        ['(4,100 other domains)', '28,888'],
      ],
      hi: [[0, 0], [0, 1]] as [number, number][],
    };
  }
  return {
    head: ['Signed up', 'Email'],
    rows: [
      ['Oct 14, 2:03:07 AM', 'asdf+39998@asdf.com'],
      ['Oct 14, 2:03:07 AM', 'asdf+39999@asdf.com'],
      ['Oct 14, 2:03:08 AM', 'asdf+40000@asdf.com'],
      ['Oct 14, 9:15:41 AM', 'gerald@acme.com'],
      ['Oct 14, 9:22:10 AM', 'biscuit.fan@gmail.com'],
    ],
    hi: [] as [number, number][],
  };
}

export const case7: Case = {
  id: 'infinite-users',
  number: 7,
  title: 'The Case of the Infinite Users',
  tagline: 'Brad announced 100,000 users. Finance can only find 60,000. Ada defends Brad.',
  player: 'ada',
  sidekick: 'hunch',
  season: 'A',
  cast,
  evidence: {
    users: {
      id: 'users',
      name: 'Users Dashboard',
      icon: '👥',
      summary: 'Total user accounts by month.',
      detail: 'Dashboard: "Up And To The Right" (owner: Brad)\nCounts every row in the accounts table.\n\nYou can re-cut this chart: change which accounts are counted.',
      chart: {
        labels: MONTHS,
        unit: 'K',
        controls: [{ id: 'accounts', label: 'Accounts', options: [{ id: 'all', label: 'All accounts' }, { id: 'real', label: 'Exclude test accounts' }] }],
        series: (v) => [{ name: 'Total users (thousands)', values: v.accounts === 'real' ? REAL : ALL, color: v.accounts === 'real' ? '#69db7c' : '#ffd43b' }],
        note: (v) => (v.accounts === 'real' ? 'Without test accounts: 60,400 users, growing steadily.' : 'All accounts: a jump of 40,000 in October, to 100,400.'),
      },
    },
    press: {
      id: 'press',
      name: 'Press Release',
      icon: '📰',
      summary: 'Sent to 300 journalists on Friday.',
      detail: 'SYNERGYLY SURPASSES 100,000 USERS\n\n"Up and to the right," said Brad Upward, VP of Growth. "I looked at the dashboard, and there it was."\n\nThere is also a cake.',
    },
    audit: {
      id: 'audit',
      name: "Odalys's Audit Memo",
      icon: '🧮',
      summary: "Finance's count of real accounts.",
      detail: 'To: Skyler. Re: "100,000 users". Per my last email.\n\nAccounts claimed:              100,400\nAccounts with a real login:     60,400\nUnexplained:                    40,000\n\nA number that cannot be reconciled is not a number.',
    },
    log: {
      id: 'log',
      name: 'Signup Log',
      icon: '📜',
      summary: 'Every account ever created, from the production database.',
      detail: 'Source: PRODUCTION accounts table.\n\nYou can re-cut this table: latest signups, or accounts by email domain.',
      chart: {
        controls: [{ id: 'view', label: 'Show', options: [{ id: 'recent', label: 'Signups on Oct 14' }, { id: 'domains', label: 'Top email domains' }] }],
        table: log,
        note: (v) => (v.view === 'domains' ? 'The biggest email domain, by far, is asdf.com: exactly 40,000 accounts.' : 'At 2 AM on October 14, thousands of asdf+N@asdf.com accounts signed up, several per second.'),
      },
    },
    ticket: {
      id: 'ticket',
      name: 'Ticket INTERN-1',
      icon: '🎫',
      pic: 'intern_ticket',
      summary: "Tavi's first ticket.",
      detail: 'INTERN-1: Load test the signup flow\n\n"Sign up 40,000 fake users and see if anything falls over."\nEnvironment: (not specified; the tool defaults to PRODUCTION)\nAssignee: Tavi   Status: Done ✅\n\nComment, Tavi, Oct 14: "done! used asdf+N@asdf.com. should I delete them after? 👀"\nReplies: 0',
    },
    robotaxi: {
      id: 'robotaxi',
      name: 'Robotaxi Receipt',
      icon: '🚕',
      pic: 'robotaxi_receipt',
      summary: "Brad's reason for being late to the audit.",
      detail: 'RIDE RECEIPT · driverless\n\nRider: Brad Upward\nDistance: 1.2 miles\nDuration: 47 minutes\nRoute: "scenic"\n\nRider note: "It circled the block until it felt ready. I respect that."',
    },
    mug: {
      id: 'mug',
      name: 'The Shame Mug',
      icon: '☕',
      summary: '100% assigned to a coupon. Forever.',
      detail: '"World\'s Okayest PM." Chipped.\nLast awarded to: the coupon HUSTLE100.',
    },
  },
  startingEvidence: ['users', 'press', 'audit', 'log', 'robotaxi', 'mug'],
  steps: [
    { t: 'narrate', text: 'Monday, 9:00 AM. There is leftover cake in the kitchen. It says "100K USERS!!!"' },
    { t: 'slack', who: 'skyler', channel: 'exec-channel', text: 'finance says 40,000 of our users do not exist. brad??' },
    { t: 'slack', who: 'brad', channel: 'exec-channel', text: 'They exist in spirit, Skyler. I announced them. There was cake.' },
    { t: 'slack', who: 'odalys', channel: 'exec-channel', text: 'I counted twice. Per my last email, and the one before it.' },
    { t: 'react', emoji: ['😱', '🎂', '👀', '🦆'], by: ['brad', 'tavi', 'odalys', '?'] },

    { t: 'scene', spot: 'overview' },
    { t: 'narrate', text: '12:00 PM. The QBR Tribunal. For the first time, Brad is not standing at the prosecution desk.' },
    { t: 'say', who: 'skyler', text: 'Order! On Friday, Brad told the press we have 100,000 users. Finance can find 60,000.' },
    { t: 'say', who: 'odalys', spot: 'prosecution', pose: 'smug', text: 'Odalys Reyes, for the prosecution. I have a memo. I have a tape. I have a second tape.' },
    { t: 'say', who: 'skyler', pose: 'think', text: 'The accused is Brad Upward. If guilty: the mug, and a very awkward correction to 300 journalists.' },
    { t: 'say', who: 'brad', spot: 'cocounsel', pose: 'sweat', text: 'Ada. I know we have had our... slides. But I did not make this number up. Please.' },
    { t: 'say', who: 'ada', pose: 'think', text: "(Brad has tried to hand someone the mug six times. But he's never lied about a chart. He just believes them too easily.)" },
    { t: 'say', who: 'ada', text: "I'll take the case." },
    { t: 'say', who: 'elliot', pose: 'smug', text: "I'll sit in. Pop quiz, everyone: what is a user?" },
    { t: 'say', who: 'hunch', pose: 'happy', text: 'Easy! Just count all the accounts. An account is an account. More is more!' },

    {
      t: 'cross',
      title: 'The Audit',
      witness: 'odalys',
      statements: [
        {
          text: 'The press release claims 100,400 users. Per the dashboard Mr. Upward owns.',
          press: [
            { t: 'say', who: 'odalys', text: 'The dashboard is named "Up And To The Right". I did not name it.' },
            { t: 'say', who: 'brad', spot: 'cocounsel', pose: 'sweat', text: 'It is an aspirational name!' },
          ],
        },
        {
          text: 'My audit finds 60,400 accounts with a real login behind them. Per billing and login records.',
          pressShout: 'DEFINE ACTIVE!',
          press: [
            { t: 'say', who: 'odalys', pose: 'smug', text: 'Gladly. At least one human login, ever. I am generous. It is still 60,400.' },
            { t: 'say', who: 'elliot', pose: 'happy', text: 'A definition, stated up front. Gold star, Ms. Reyes.' },
          ],
        },
        {
          text: 'That leaves 40,000 users that do not exist anywhere. Mr. Upward invented them.',
          contradiction: { evidence: 'log' },
          objection: 'CHECK THE LOG!',
          press: [
            { t: 'say', who: 'odalys', text: 'Forty thousand people, with no logins, no invoices, no trace. They are fiction.' },
            { t: 'say', who: 'ada', pose: 'think', text: '(No logins and no invoices. But "no trace"? Every account leaves one trace: the moment it was created.)' },
          ],
          onCorrect: [
            { t: 'say', who: 'ada', pose: 'point', text: "They exist. All 40,000 are in the production signup log. Brad didn't invent a single row." },
            { t: 'say', who: 'ada', text: 'And every one of them has an email address at asdf.com.' },
            { t: 'say', who: 'odalys', pose: 'think', text: '...That was not in my last email. Who is asdf?' },
            { t: 'say', who: 'brad', spot: 'cocounsel', pose: 'shock', text: 'I do not know an asdf! I would remember an asdf!' },
            { t: 'react', emoji: ['🔥', '📜', '👀', '🦆'] },
          ],
        },
        {
          text: 'Inflating a user count in a press release is fraud. Mug to Mr. Upward. Per policy.',
          press: [{ t: 'say', who: 'brad', spot: 'cocounsel', pose: 'sweat', text: 'So THIS is what it feels like. I have been doing this to people every week.' }],
        },
      ],
      hints: [
        'Count them all! I said this already. 100,400. Case closed.',
        'Odalys says the 40,000 exist nowhere. Is there a record of every account ever created?',
        'Go to statement 3 and present the Signup Log.',
      ],
      wrong: [
        { t: 'say', who: 'odalys', pose: 'smug', text: 'Irrelevant. I will be noting that. In an email. With you copied.' },
        { t: 'say', who: 'skyler', text: "Ada. I have a hard stop at 12:30. Credibility: docked." },
      ],
    },

    { t: 'say', who: 'sam', pose: 'sweat', text: 'Uh. asdf might be ours. We had the intern run a load test in October. Tavi?' },
    { t: 'gain', evidence: 'ticket', text: '🎫 Ticket INTERN-1 added to your Evidence Drive.' },
    { t: 'say', who: 'tavi', pose: 'happy', text: "Hi! Tavi Leota, intern! This is my first tribunal! Is there a mug? I heard there's a mug." },

    {
      t: 'cross',
      title: 'The Load Test',
      witness: 'tavi',
      statements: [
        {
          text: 'INTERN-1 was my very first ticket! Sign up 40,000 fake users, see if anything falls over. Nothing did!',
          press: [
            { t: 'say', who: 'tavi', pose: 'happy', text: 'I wrote a script. It took four minutes. Then I had six weeks left, so I read the whole codebase.' },
            { t: 'say', who: 'elliot', pose: 'think', text: '(The whole codebase. I have been here three years and I have not done that.)' },
          ],
        },
        {
          text: "I ran it in the test environment, obviously. Not on the real site. You'd never do that on the real site.",
          contradiction: { evidence: 'ticket' },
          objection: 'READ THE TICKET!',
          press: [
            { t: 'say', who: 'tavi', pose: 'think', text: 'I mean... the tool picked the environment. I assumed it picked a safe one. Tools do that. Right?' },
          ],
          onCorrect: [
            { t: 'say', who: 'ada', pose: 'point', text: 'The ticket never named an environment. And when nobody picks one, the tool defaults to production.' },
            { t: 'say', who: 'tavi', pose: 'shock', text: 'PRODUCTION?! I put 40,000 asdfs in PRODUCTION?!' },
            { t: 'say', who: 'ada', text: "You did exactly what the ticket said. You even asked, in writing, whether to delete them. Nobody replied." },
            { t: 'say', who: 'sam', pose: 'sweat', text: 'I get a lot of notifications.' },
            { t: 'say', who: 'skyler', pose: 'think', text: 'I thought we shifted left. Brad moved his chair and everything.' },
            { t: 'say', who: 'sam', pose: 'sweat', text: 'We did. Then the test ran in production. That is as far right as it goes.' },
          ],
        },
        {
          text: "And test accounts never count as users anyway. There's a filter for that. Right?",
          press: [
            { t: 'say', who: 'tavi', pose: 'think', text: "There is! I found it when I read the codebase. It's been switched off on Brad's dashboard since 2024." },
            { t: 'say', who: 'tavi', text: 'I filed a ticket about it. INTERN-2. Nobody has replied to that one either.' },
            { t: 'say', who: 'tavi', pose: 'happy', text: 'I counted the asdf accounts myself, in DuckDB, on my laptop. 40,000. It took less time than the dashboard takes to load.' },
            { t: 'say', who: 'brad', spot: 'cocounsel', pose: 'think', text: 'A duck database. ...Is THAT who keeps reacting in Slack?' },
            { t: 'say', who: 'elliot', pose: 'shock', text: 'The intern found it, wrote it up and cited the source. That is the best homework in this building.' },
          ],
        },
      ],
      hints: [
        'The intern seems nice. I say we count the intern as a user too.',
        "Tavi says the test ran in a test environment. What does the ticket say about the environment?",
        'Go to statement 2 and present Ticket INTERN-1.',
      ],
      wrong: [
        { t: 'say', who: 'tavi', pose: 'think', text: "Ooh, is that wrong? It felt wrong. I'm learning so much." },
        { t: 'say', who: 'skyler', text: "Focus, Ada. I'm docking your credibility." },
      ],
    },

    { t: 'say', who: 'odalys', spot: 'prosecution', pose: 'think', text: 'Then the 40,000 are test rows. The question stands. How many users does this company actually have?' },
    { t: 'say', who: 'hunch', pose: 'happy', text: 'Re-cut time! Although I still say 100,400 is the nicer number. Rounder. Friendlier.' },
    { t: 'say', who: 'ada', pose: 'think', text: '(...Hunch has been very sure of itself lately. Somebody should keep an eye on that.)' },

    {
      t: 'present',
      who: 'skyler',
      prompt: 'How many real users do we have? Show me.',
      answer: { evidence: 'users', view: { accounts: 'real' } },
      objection: 'EXCLUDE THE TESTS!',
      onCorrect: [
        { t: 'say', who: 'ada', pose: 'point', text: 'With test accounts excluded: 60,400 users. Exactly what Finance counted.' },
        { t: 'say', who: 'ada', text: "Brad didn't invent anyone. He read his dashboard, and his dashboard was counting 40,000 copies of asdf." },
        { t: 'say', who: 'elliot', pose: 'happy', text: 'And the answer to the pop quiz: a user is a person. Not a row.' },
        { t: 'say', who: 'brad', spot: 'cocounsel', pose: 'shock', text: "So I am... innocent? I have never been innocent before. It's incredible. Is this how Priya felt?!" },
        { t: 'react', emoji: ['🎉', '👥', '🔥', '🦆'] },
      ],
      wrongCut: [
        { t: 'say', who: 'hunch', pose: 'think', text: "Right dashboard! But it's still counting every account. I LIKE that view. Fine: exclude the test ones. (No Credibility lost.)" },
      ],
      hints: [
        '100,400. Final answer. Why does nobody listen to me?',
        'The Users Dashboard counts every account, including 40,000 asdfs. Can it leave those out?',
        'Open the Users Dashboard, set "Accounts" to "Exclude test accounts", then present.',
      ],
      wrong: [{ t: 'say', who: 'skyler', text: "That's not a user count, Ada. I need the user count." }],
    },

    { t: 'say', who: 'odalys', spot: 'prosecution', pose: 'think', text: 'One item remains open. The press release is still out there. I do not withdraw a charge while a wrong number is in print.' },
    {
      t: 'reconcile',
      who: 'odalys',
      prompt: 'The press release and the cleaned-up dashboard disagree. Tap the claim, and the count that should replace it.',
      docs: [
        { evidence: 'press' },
        { title: 'Users Dashboard, test accounts excluded', icon: '👥', text: 'USERS · end of October\n\nAll accounts ............ 100,400\nTest accounts ............ 40,000\nReal users ............... 60,400' },
      ],
      answer: ['100,000', '60,400'],
      objection: 'ISSUE A CORRECTION!',
      onCorrect: [
        { t: 'say', who: 'ada', pose: 'point', text: 'It says 100,000 users. It should say 60,400. Real people, with real logins.' },
        { t: 'say', who: 'odalys', spot: 'prosecution', pose: 'happy', text: 'The numbers reconcile. I withdraw the charge. Per my next email. And I am hiring the intern.' },
        { t: 'say', who: 'tavi', pose: 'happy', text: 'I got a job from a load test!' },
        { t: 'react', emoji: ['📰', '✏️', '🎉', '🦆'] },
      ],
      hints: [
        'The press release has a cake. Cakes are never wrong.',
        'The press release makes one claim about users. The dashboard, without test accounts, has the count that is true.',
        'Tap 100,000 on the left and 60,400 on the right.',
      ],
      wrong: [
        { t: 'say', who: 'odalys', spot: 'prosecution', text: 'Those two are not the correction. Find the claim in print, and the count of real users.' },
        { t: 'say', who: 'skyler', text: "Interesting. Wrong, but interesting. I'm docking your credibility." },
      ],
    },

    { t: 'say', who: 'skyler', pose: 'happy', text: 'This tribunal finds Brad Upward... NOT GUILTY! Somehow!' },
    { t: 'say', who: 'brad', spot: 'cocounsel', pose: 'happy', text: 'Ada. Thank you. I will never doubt a chart again.' },
    { t: 'say', who: 'ada', pose: 'smug', text: "You'll doubt one by Friday. And you'll be wrong about which one." },
    { t: 'react', emoji: ['🎉', '🎉', '🎂', '🦆'] },
    { t: 'say', who: 'skyler', pose: 'think', text: 'Which leaves the Shame Mug.' },
    { t: 'say', who: 'sam', pose: 'sweat', text: 'Can an email address hold a mug? I nominate asdf@asdf.com. All 40,000 of it.' },
    { t: 'say', who: 'skyler', pose: 'smug', text: 'Granted. Tavi will hold the mug in trust for asdf.' },
    { t: 'say', who: 'tavi', pose: 'happy', text: 'My first mug!' },
    { t: 'say', who: 'brad', spot: 'cocounsel', pose: 'shock', text: '(scrapes "100K" off the cake, pipes on "60.4K", eats it, dramatically)' },
    {
      t: 'end',
      title: 'Not guilty!',
      text: 'Action items: Switch the test-account filter back on (Elliot). Reply to INTERN-1 and INTERN-2 (Sam). Correct the press release (Brad). Follow up (nobody).',
    },
  ],
};
