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
        note: (v) => (v.accounts === 'real' ? 'Without test accounts: 60,400 users, growing steadily.' : 'All accounts: a jump of 40,000 in October, and 100,400 by November.'),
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
      detail: 'To: Skyler. Re: "100,000 users". Per my last email.\n\nAccounts on the dashboard:     100,400\nAccounts with a real login:     60,400\nUnexplained:                    40,000\n\nA number that cannot be reconciled is not a number.',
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
        note: (v) => (v.view === 'domains' ? 'The biggest email domain, by far, is asdf.com: exactly 40,000 accounts.' : 'At 2 AM on October 14, asdf+N@asdf.com accounts signed up faster than any person can type.'),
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
          text: 'The press release claims over 100,000 users. Per the dashboard Mr. Upward owns.',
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
        { t: 'say', who: 'skyler', text: "Ada, you are defending Brad. You cannot afford to guess. Docked." },
      ],
      replies: [
        {
          to: 'users',
          steps: [
            { t: 'say', who: 'odalys', pose: 'smug', text: '100,400 and 60,400. Both of those are already in my memo. I put them there.' },
            { t: 'say', who: 'skyler', pose: 'think', text: 'You will not surprise Finance with a total, Ada.' },
          ],
        },
        {
          to: 'audit',
          steps: [
            { t: 'say', who: 'odalys', pose: 'happy', text: 'You are reading my memo to me. Do the last line. I am fond of the last line.' },
          ],
        },
        {
          to: 'press',
          steps: [
            { t: 'say', who: 'brad', pose: 'sweat', text: 'Could we not pass that around? 300 journalists already have a copy.' },
            { t: 'say', who: 'odalys', pose: 'smug', text: 'It shows what he announced. Nobody has disputed what he announced. There was cake.' },
          ],
        },
        {
          to: 'robotaxi',
          steps: [
            { t: 'say', who: 'skyler', pose: 'think', text: '1.2 miles in 47 minutes. That proves Brad was late, Ada. It is the one thing nobody doubted.' },
            { t: 'say', who: 'brad', pose: 'happy', text: 'It was a very thoughtful car.' },
          ],
        },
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
            { t: 'say', who: 'elliot', pose: 'think', text: '(The whole codebase. I have been here since spring and I have not done that.)' },
          ],
        },
        {
          text: "I ran it in the test environment, obviously. Not on the real site. You'd never do that on the real site.",
          contradiction: { evidence: 'ticket' },
          // The log is the production table, and the asdf accounts are in it.
          also: [{ evidence: 'log' }],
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
          text: "And there's a filter that leaves test accounts out of the count. I read the code for it!",
          press: [
            { t: 'say', who: 'tavi', pose: 'think', text: "It works great! It's just been switched off on Brad's dashboard since 2024." },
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
        { t: 'say', who: 'skyler', text: "Ada, this is somebody's first tribunal. Set an example. Docked." },
      ],
      replies: [
        {
          to: 'users',
          steps: [
            { t: 'say', who: 'tavi', pose: 'happy', text: "That's Brad's dashboard! I've read all the code behind it! There are some great comments in there!" },
            { t: 'say', who: 'skyler', text: 'It counts accounts, Ada. It does not say who put them there, or how.' },
          ],
        },
        {
          to: 'audit',
          steps: [
            { t: 'say', who: 'odalys', pose: 'think', text: 'My memo says "Unexplained". I am willing to update it.' },
            { t: 'say', who: 'skyler', pose: 'think', text: 'The explaining is happening right now, Ada. Let the witness finish.' },
          ],
        },
        {
          to: 'log',
          steps: [
            { t: 'say', who: 'tavi', pose: 'happy', text: "asdf+40000! That's the last one! I waved at it!" },
            { t: 'say', who: 'elliot', pose: 'think', text: 'We have all met asdf by now, Ada. That does not contradict the last thing Tavi said.' },
          ],
        },
        {
          to: 'ticket',
          steps: [
            { t: 'say', who: 'tavi', pose: 'happy', text: 'My first ticket! I sent a picture of it to my grandmother. She asked what an INTERN-1 is.' },
            { t: 'say', who: 'skyler', text: 'It is a lovely ticket. It is not an objection to that. Docked, with regret.' },
          ],
        },
      ],
    },

    { t: 'say', who: 'elliot', pose: 'think', text: 'Before we go on. Nobody broke a rule here. The ticket did not have one. I would like to grade the ticket.' },
    { t: 'say', who: 'odalys', spot: 'prosecution', pose: 'smug', text: 'Seconded. I will hold it by the corner.' },
    { t: 'say', who: 'hunch', pose: 'happy', text: 'New trick! A ticket with gaps. Pick a phrase for each one. Trying is free: Tavi will tell you what would happen. Handing it in is what counts.' },
    {
      t: 'intent',
      who: 'elliot',
      prompt: 'Rewrite INTERN-1 so that it can only be done one way. Tavi will do exactly what it says.',
      goal: 'Sign up 40,000 fake users ___. Make sure they are ___. When it is done, ___.',
      reader: 'tavi',
      sides: ['sam', 'odalys'],
      give: 'Give it to Tavi',
      gaps: [
        {
          label: 'Where it runs',
          evidence: 'ticket',
          options: [
            {
              text: 'somewhere safe',
              says: [
                { t: 'say', who: 'tavi', pose: 'happy', text: 'I asked the tool which one is safest. It said production! It has backups!' },
                { t: 'say', who: 'sam', pose: 'shock', text: 'That is... not wrong. Please stop.' },
              ],
            },
            {
              text: 'when nobody is looking',
              says: [
                { t: 'say', who: 'tavi', pose: 'happy', text: 'Two in the morning! Got it! Same as last time!' },
                { t: 'say', who: 'odalys', pose: 'smug', text: 'I am always looking.' },
              ],
            },
            {
              text: 'in the test environment only',
              ok: true,
              says: [
                { t: 'say', who: 'tavi', pose: 'happy', text: 'It has a name! I can type a name!' },
                { t: 'say', who: 'sam', pose: 'think', text: 'And "only". I never think of "only".' },
              ],
            },
          ],
        },
        {
          label: 'How we tell them apart',
          evidence: 'users',
          options: [
            {
              text: 'easy to spot',
              says: [
                { t: 'say', who: 'tavi', pose: 'think', text: 'I thought asdf WAS easy to spot.' },
                { t: 'say', who: 'odalys', pose: 'think', text: 'It took me two counts and two emails.' },
              ],
            },
            {
              text: 'marked as test accounts',
              ok: true,
              says: [
                { t: 'say', who: 'tavi', pose: 'happy', text: 'One checkbox, 40,000 times! Then a filter can find every one!' },
                { t: 'say', who: 'odalys', pose: 'happy', text: 'A label. On the actual row. I may need a moment.' },
              ],
            },
            {
              text: 'realistic',
              says: [
                { t: 'say', who: 'tavi', pose: 'happy', text: 'I named them all Gerald!' },
                { t: 'say', who: 'odalys', pose: 'shock', text: 'One of those Geralds pays us.' },
              ],
            },
          ],
        },
        {
          label: 'How it ends',
          evidence: 'ticket',
          options: [
            {
              text: 'delete them the same day',
              ok: true,
              says: [
                { t: 'say', who: 'tavi', pose: 'happy', text: 'All of them? By tonight? I do not even have to ask!' },
                { t: 'say', who: 'odalys', pose: 'smug', text: 'An end date. In writing. Sign it twice.' },
              ],
            },
            {
              text: 'check with Sam',
              says: [
                { t: 'say', who: 'tavi', pose: 'think', text: 'I did that one! In October! With the eyes emoji!' },
                { t: 'say', who: 'sam', pose: 'sweat', text: 'I was going to reply. In a way, I still am.' },
              ],
            },
            {
              text: 'tidy up a little',
              says: [
                { t: 'say', who: 'tavi', pose: 'happy', text: 'I tidied up one! It felt great!' },
                { t: 'say', who: 'odalys', pose: 'think', text: 'Leaving 39,999. I have started a new tape.' },
              ],
            },
          ],
        },
      ],
      objection: 'READ IT BACK!',
      onCorrect: [
        { t: 'say', who: 'tavi', pose: 'happy', text: 'I read it three times, and it said the same thing every time! Is that allowed?' },
        { t: 'say', who: 'sam', pose: 'happy', text: 'I would reply to that ticket.' },
        { t: 'say', who: 'elliot', pose: 'smug', text: 'Full marks. For the ticket. The student was always fine.' },
        { t: 'react', emoji: ['✍️', '🎫', '🎉', '🦆'] },
      ],
      wrong: [
        { t: 'say', who: 'tavi', pose: 'happy', text: 'Done! Exactly what it said! ...Why is everyone making that face?' },
        { t: 'say', who: 'skyler', text: "That is the same ticket with more words. I'm docking your credibility." },
      ],
      hints: [
        'Add "please" and "carefully". In my experience that covers everything.',
        'For each gap, ask: could Tavi do exactly that, and still end up in this room? Then it is too vague.',
        'Pick "in the test environment only", "marked as test accounts" and "delete them the same day".',
      ],
    },

    { t: 'say', who: 'odalys', spot: 'prosecution', pose: 'think', text: 'That takes care of the next 40,000. This 40,000 I am striking by hand. And I still need a number for my binder.' },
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
        { t: 'say', who: 'ada', text: "Brad read his dashboard out loud. His dashboard was counting 40,000 copies of asdf." },
        {
          t: 'picture', caption: 'Forty thousand of his fans were the same cardboard fan.', focus: 0, to: 94,
          alt: 'Brad waves from a balcony at an enormous crowd. Every person in it is the same flat cardboard figure on a stand. In front, Tavi gives a thumbs up beside an office copier that prints more of them onto a pile.',
        },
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
      replies: [
        {
          to: 'audit', fair: true,
          steps: [
            { t: 'say', who: 'odalys', pose: 'smug', text: '60,400. It is correct, and it is stapled. I accept the compliment.' },
            { t: 'say', who: 'skyler', pose: 'think', text: "Then you two agree. But that is the prosecution's homework, Ada. I want to see our own dashboard say it." },
          ],
        },
        {
          to: 'log',
          steps: [
            { t: 'say', who: 'skyler', pose: 'think', text: 'So that is everyone who ever typed in an email address. And asdf, who got carried away.' },
            { t: 'say', who: 'skyler', text: 'I asked for the real ones.' },
          ],
        },
        {
          to: 'press',
          steps: [
            { t: 'say', who: 'skyler', pose: 'sweat', text: 'That is the number I am trying to get rid of.' },
            { t: 'say', who: 'brad', pose: 'sweat', text: 'It had such a nice comma.' },
          ],
        },
      ],
    },

    { t: 'say', who: 'odalys', spot: 'prosecution', pose: 'think', text: 'One item remains open. The press release is still out there. I do not withdraw a charge while a wrong number is in print.' },
    {
      t: 'reconcile',
      who: 'odalys',
      prompt: 'The press release and the cleaned-up dashboard disagree. Tap the claim, and the count that should replace it.',
      docs: [
        { evidence: 'press' },
        { title: 'Users Dashboard, test accounts excluded', icon: '👥', text: 'USERS · end of November\n\nAll accounts ............ 100,400\nTest accounts ............ 40,000\nReal users ............... 60,400' },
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
        { t: 'say', who: 'skyler', text: "A correction that needs correcting. I'm docking your credibility." },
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
