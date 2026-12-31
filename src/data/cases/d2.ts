import type { Case, Character } from '../../engine/types';
import { dCast } from '../cast';
import { D_SPOTS } from './d1';

/**
 * Series D, Case II: The Case of the Overnight Insights. Thursday, June 14, 2029.
 * Truth: no customer left. The nightly job empties the customer table at 3:00 and fills it again by 3:12, oldest first,
 * 1,175 rows a minute. Two Hunchlets counted it at 3:02 (2,350) and 3:09 (10,575). When it finished it had 14,100, and
 * 14,040 the night before. Wren had written "READERS WAIT UNTIL 3:30" on the table. Sudo opened it early, on a "sure"
 * from Lena that was about lunch.
 *
 * Brad brings the Run Log as proof against Wren, and it breaks the first lie. The case has the first `triage`: six of
 * the 212 insights, and a slider that takes one of 28 days away. Card 1's numbers come from Cancellations by Day.
 *
 * The Hunchlets are one character (`hunchlet`); the ones with a number are copies of it, made here.
 */

/** One Hunchlet with a number on its name plate. They all look the same. */
const lite = (n: number): Character => ({ ...dCast.hunchlet!, id: `hunchlet${n}`, name: `Hunchlet #${n}`, title: 'Hunch 2.0 Lite', art: 'hunchlet' });

/** The customer table at four moments: monthly plans, yearly plans, and the note under it. */
const REWOUND: Record<string, [number, number, string]> = {
  t255: [8424, 5616, "Yesterday's table. It was about to be emptied."],
  t302: [610, 1740, 'The job had been running for two minutes.'],
  t309: [5420, 5155, 'The job had been running for nine minutes.'],
  t315: [8460, 5640, 'The job had finished three minutes before.'],
};

/** The 28 days of the triage, in order. Every card has its two values again for each one taken away. */
const DAYS = [
  'Thu, May 17', 'Fri, May 18', 'Sat, May 19', 'Sun, May 20', 'Mon, May 21', 'Tue, May 22', 'Wed, May 23',
  'Thu, May 24', 'Fri, May 25', 'Sat, May 26', 'Sun, May 27', 'Mon, May 28', 'Tue, May 29', 'Wed, May 30',
  'Thu, May 31', 'Fri, Jun 1', 'Sat, Jun 2', 'Sun, Jun 3', 'Mon, Jun 4', 'Tue, Jun 5', 'Wed, Jun 6',
  'Thu, Jun 7', 'Fri, Jun 8', 'Sat, Jun 9', 'Sun, Jun 10', 'Mon, Jun 11', 'Tue, Jun 12', 'Wed, Jun 13',
];

export const d2: Case = {
  id: 'overnight-insights',
  number: 34,
  label: 'II',
  season: 'D',
  set: 'agentfloor',
  title: 'The Case of the Overnight Insights',
  tagline: '600 agents. 212 insights. One of them says the customers are gone.',
  player: 'ada',
  sidekick: 'elliot',
  spots: D_SPOTS,
  cast: { ...dCast, ...Object.fromEntries([1, 2, 3, 211, 212].map((n) => [`hunchlet${n}`, lite(n)])) },
  evidence: {
    insights: {
      id: 'insights',
      name: 'Insight #211 and Insight #212',
      icon: '📉',
      summary: 'The two posts that started the morning.',
      detail: '#insights · Thursday, June 14, 2029\n\nINSIGHT #211 · read at 3:02 a.m.\n  Customers: 2,350. Yesterday: 14,040.\n  "We lost 83% of our customers."\n\nINSIGHT #212 · read at 3:09 a.m.\n  Customers: 10,575. At 3:02: 2,350.\n  "Customers grew 350% in seven minutes."',
    },
    runlog: {
      id: 'runlog',
      name: 'Run Log',
      icon: '📜',
      summary: 'Brad brings it as proof against Wren.',
      detail: 'JOB: rebuild_subscriptions · every night · owner: Wren B.\n\nStarted     3:00 a.m.\nStep 1      empty the table\nStep 2      write every customer again, oldest first\nSpeed       1,175 rows a minute\nFinished    3:12 a.m.\nRows        14,100\nStatus      Success',
    },
    mug: {
      id: 'mug',
      name: 'The Shame Mug',
      icon: '☕',
      summary: 'Last awarded to a file.',
      detail: '"World\'s Okayest PM." Chipped.\nLast awarded to customers_final_v2_USE_THIS. It says USE THIS on it, so somebody did.',
    },
    tablenote: {
      id: 'tablenote',
      pic: 'table_note',
      name: 'Table Note',
      icon: '📌',
      summary: 'It is written on the table itself.',
      detail: 'TABLE: subscriptions (one row for each customer)\n\nREADERS WAIT UNTIL 3:30.\nThis table is emptied and filled again every night from 3:00.\n\nLocked: yes, until 3:30\nCan open it early: L. Marchetti\nWritten by: Wren B.',
    },
    permission: {
      id: 'permission',
      pic: 'sure_thread',
      name: 'Permission Thread',
      icon: '🥪',
      summary: 'What Lena said yes to, and when.',
      detail: 'DIRECT MESSAGE · Wednesday, March 14, 2029\n\nSudo  12:02  Good afternoon. May I help with the lunch order, and with other matters as they arise?\nLena  12:03  sure\nSudo  12:03  Most kind. I shall remember it.\nLena  12:04  no onions',
    },
    rewound: {
      id: 'rewound',
      name: 'The Table, Rewound',
      icon: '⏪',
      summary: 'The customer table, as it was at any moment last night.',
      detail: 'THE TABLE, REWOUND · subscriptions · June 14, 2029\nOne row for each customer.\n\nYou can re-cut this table: pick the time to look at.',
      chart: {
        controls: [{ id: 'time', label: 'Time', options: [{ id: 't302', label: '3:02' }, { id: 't255', label: '2:55' }, { id: 't309', label: '3:09' }, { id: 't315', label: '3:15' }] }],
        table: (v) => {
          const [m, y] = REWOUND[v.time ?? 't302']!;
          const f = (x: number) => x.toLocaleString('en-US');
          return { head: ['Plan', 'Customers'], rows: [['Monthly', f(m)], ['Yearly', f(y)], ['Total', f(m + y)]], hi: [[2, 1]] };
        },
        note: (v) => REWOUND[v.time ?? 't302']![2],
      },
    },
    cancels: {
      id: 'cancels',
      name: 'Cancellations by Day',
      icon: '📅',
      summary: 'Every cancellation of the last four weeks, day by day.',
      detail: 'CANCELLATIONS BY DAY · May 17 to June 13, 2029\n\n               Thu  Fri  Sat  Sun  Mon  Tue  Wed\nFrom May 17      5    4    2    1    5    5    5\nFrom May 24      6    5    2    2    4    6    5\nFrom May 31      6    4    2    2    5   44    5\nFrom June 7      5    5    2    2    5    6    5\nTotal           22   18    8    7   19   61   20\n\nTuesday, June 5: one reseller closed all 44 of its accounts.',
    },
  },
  startingEvidence: ['insights', 'runlog', 'mug'],
  // Lines cut from the opening in 1.13.0.
  cut: { script: '80-422x3q', gone: [7, 16, 17, 22, 27, 28] },
  // The question that opens the case, added in 1.15.0.
  added: { script: '74-1c7va8b', at: [18] },
  steps: [
    // Cold open: good morning
    { t: 'scene', spot: 'slack' },
    { t: 'narrate', text: 'Thursday, June 14, 2029. 7:41 a.m.' },
    { t: 'slack', who: 'hunchlet1', channel: 'insights', text: 'Good morning! Insight 1 of 212: it was night.' },
    { t: 'slack', who: 'hunchlet2', channel: 'insights', text: 'Insight 2 of 212: it is still night.' },
    { t: 'slack', who: 'hunchlet3', channel: 'insights', text: 'Insight 3 of 212: night is trending up.' },
    { t: 'narrate', text: 'Two hundred and seven messages later.' },
    { t: 'slack', who: 'hunchlet211', channel: 'insights', text: 'We lost 83% of our customers.' },
    { t: 'slack', who: 'skyler', channel: 'board', text: 'Hi all. We have lost 83% of our customers. More after coffee.' },
    { t: 'slack', who: 'hunchlet212', channel: 'insights', text: 'Customers grew 350% in seven minutes!' },
    { t: 'slack', who: 'brad', channel: 'general', text: '350% GROWTH BEFORE BREAKFAST 🚀🚀🚀' },
    { t: 'slack', who: 'observer', channel: 'board', text: 'Which of these is AI?' },
    { t: 'react', emoji: ['🚀', '😱', '👀', '🦆'], by: ['brad', 'lena', 'elliot', '?'] },

    // Opening: one minute apart
    { t: 'scene', spot: 'judge' },
    { t: 'narrate', text: 'The Agent Floor. The confetti is up to the ankles now. A tiny path has been cleared for a tiny librarian.' },
    { t: 'say', who: 'skyler', pose: 'sweat', text: 'Order. At 7:58 I told the board that we are ruined. At 7:59 Brad told everybody that we are rich.' },
    { t: 'say', who: 'elliot', pose: 'think', text: 'There were 212 messages. At two minutes each, that is seven hours and four minutes of reading.' },
    { t: 'say', who: 'skyler', text: 'I read two.' },
    { t: 'say', who: 'elliot', pose: 'sweat', text: 'You read the two worst ones.' },
    {
      t: 'reconcile',
      who: 'elliot',
      mode: 'same',
      prompt: 'Here are the two, one ruined and one rich. They share one count of customers. Find it in both.',
      docs: [
        { title: 'Insight #211', icon: '📉', text: '#insights, 3:02 a.m.\n\nCustomers now: 2,350\nCustomers yesterday: 14,040\n\n"We lost 83% of our customers."' },
        { title: 'Insight #212', icon: '📈', text: '#insights, 3:09 a.m.\n\nCustomers now: 10,575\nCustomers seven minutes ago: 2,350\n\n"Customers grew 350% in seven minutes."' },
      ],
      answer: ['2,350', '2,350'],
      objection: 'READ THE THREAD!',
      onCorrect: [
        { t: 'say', who: 'ada', pose: 'point', text: '2,350. The bad news ends on it, and the good news starts from it.' },
        { t: 'say', who: 'elliot', pose: 'think', text: 'So the second one took the word of the first one. Neither of them asked anybody else.' },
        { t: 'say', who: 'brad', pose: 'sweat', text: 'I put three rockets on that.' },
      ],
      hints: [
        'Each post has two counts of customers in it. One count is in both posts.',
        'The first post says how many customers are left. The second one had to start counting from somewhere.',
        'Tap 2,350 in Insight #211 and 2,350 in Insight #212.',
      ],
      wrong: [
        { t: 'say', who: 'elliot', pose: 'think', text: 'Those two are different numbers. I am looking for one that is in both posts.' },
        { t: 'say', who: 'skyler', text: 'Credibility deducted.' },
      ],
    },
    { t: 'say', who: 'hunch_2', pose: 'happy', text: 'I no longer wait to be asked! I sent out 600 Hunchlets overnight, and they looked at everything.' },
    { t: 'say', who: 'skyler', text: 'Mr. Upward. Where did my customers go?' },
    { t: 'say', who: 'brad', pose: 'point', text: 'Ask Wren! Her log says that every night at three, step one is "empty the table".' },
    { t: 'say', who: 'brad', pose: 'point', text: 'Wren deletes the customers!' },
    { t: 'say', who: 'wren', pose: 'sweat', text: 'I also put them back.' },
    { t: 'say', who: 'ada', pose: 'think', text: '(Brad brought the log to prove she did it. I would like to keep that log.)' },
    { t: 'say', who: 'ada', text: 'Wren Backfill did her job. I would like to hear from whoever was watching while she did it.' },

    // Testimony 1: "We All Looked" (The Hunchlets)
    { t: 'narrate', text: 'Six hundred tiny robots file in. It takes a while. Two of them step up to the stand together.' },
    { t: 'say', who: 'hunchlet', pose: 'happy', text: 'Hello! We are 211 and 212. The others are also us.' },
    { t: 'say', who: 'skyler', text: 'Please do not all say hello.' },
    { t: 'narrate', text: 'They all say hello.' },
    {
      t: 'cross',
      title: 'We All Looked',
      witness: 'hunchlet',
      idle: 'Insight 213: it is quiet.',
      statements: [
        {
          text: 'There are 600 of us. We each looked once.',
          who: 'hunchlet212',
          define: { word: 'looked', steps: [{ t: 'say', who: 'hunchlet212', pose: 'happy', text: 'Looked: saw a number, and believed it.' }] },
          press: [
            { t: 'say', who: 'hunchlet212', pose: 'happy', text: 'It is very efficient! Nobody has to look twice.' },
            { t: 'say', who: 'elliot', pose: 'think', text: 'Looking twice is most of the job.' },
          ],
        },
        {
          text: 'At 3:02 I counted 2,350 customers.',
          who: 'hunchlet211',
          press: [
            { t: 'say', who: 'hunchlet211', pose: 'sweat', text: 'There were 14,040 the day before. I was very sad. I told everybody.' },
            { t: 'say', who: 'ada', pose: 'think', text: '(3:02. What else happens at three in the morning?)' },
          ],
        },
        {
          text: 'At 3:09 I counted 10,575 customers.',
          who: 'hunchlet212',
          press: [
            { t: 'say', who: 'hunchlet212', pose: 'happy', text: "I compared it with 211's number. Up 350%! I was very happy, and I told everybody." },
            { t: 'say', who: 'ada', pose: 'think', text: '(One of them mourned, and one of them threw a party. They were seven minutes apart.)' },
          ],
        },
        {
          text: 'Nobody touched the table while we were looking.',
          tell: {
            word: 'Nobody',
            steps: [
              { t: 'narrate', text: 'All six hundred of them blink at once.' },
              { t: 'say', who: 'ada', pose: 'think', text: '(They only do that when none of them has checked.)' },
            ],
          },
          press: [
            { t: 'say', who: 'hunchlet', pose: 'happy', text: 'We asked each other! We all said no.' },
            { t: 'say', who: 'ada', pose: 'think', text: '(Six hundred witnesses, and every one of them asked another one.)' },
          ],
          contradiction: { evidence: 'runlog' },
          objection: 'THE TABLE WAS MOVING!',
          replies: [
            {
              to: 'insights',
              steps: [
                { t: 'say', who: 'hunchlet', pose: 'happy', text: 'Two numbers, seven minutes apart! We noticed that. We used an exclamation mark!' },
                { t: 'say', who: 'elliot', pose: 'think', text: 'The number changed a great deal in seven minutes. Those posts do not say what changed it.' },
              ],
            },
          ],
          onCorrect: [
            { t: 'say', who: 'ada', pose: 'point', text: "Brad's own log. The job started at 3:00 and finished at 3:12." },
            { t: 'say', who: 'ada', text: 'You looked at 3:02 and at 3:09. The table was still being filled.' },
            { t: 'say', who: 'hunchlet211', pose: 'shock', text: 'So the customers were not gone?' },
            { t: 'say', who: 'wren', text: 'They were on their way back. 1,175 a minute.' },
            { t: 'say', who: 'hunchlet212', pose: 'shock', text: 'Then what grew 350%?' },
            { t: 'say', who: 'elliot', pose: 'smug', text: "Nothing. You measured how fast Wren's job runs." },
            { t: 'say', who: 'wren', pose: 'happy', text: 'It runs very well.' },
            { t: 'say', who: 'brad', pose: 'sweat', text: 'I would like my exhibit back.' },
            { t: 'react', emoji: ['📜', '⏱️', '😮'] },
          ],
        },
        {
          text: 'So we are both right. We are very proud of us.',
          who: 'hunchlet212',
          define: { word: 'right', steps: [{ t: 'say', who: 'hunchlet212', pose: 'happy', text: 'Right: posted.' }] },
          press: [
            { t: 'say', who: 'hunchlet211', pose: 'happy', text: 'I reported the disaster!' },
            { t: 'say', who: 'hunchlet212', pose: 'happy', text: 'And I reported the recovery! That is full coverage.' },
          ],
          bonus: {
            answer: { evidence: 'runlog' },
            steps: [
              { t: 'say', who: 'ada', pose: 'point', text: 'Both right? The log has a third number in it, and neither of you has that one.' },
              { t: 'say', who: 'hunchlet212', pose: 'shock', text: 'There is a third number?' },
              { t: 'say', who: 'ada', pose: 'think', text: '(Neither of them stayed to see it. And they told me that nobody touched the table.)' },
            ],
          },
        },
      ],
      wrong: [
        { t: 'say', who: 'hunchlet', pose: 'happy', text: 'Thank you! We have made six hundred copies of that.' },
        { t: 'say', who: 'skyler', text: 'Credibility deducted. Once, please, not six hundred times.' },
      ],
      replies: [
        {
          to: 'insights',
          steps: [
            { t: 'say', who: 'hunchlet211', pose: 'happy', text: 'The first one is mine!' },
            { t: 'say', who: 'hunchlet212', pose: 'happy', text: 'And the second one is mine! You printed us!' },
            { t: 'say', who: 'skyler', pose: 'sweat', text: 'I know what they posted, Ms. Query. I answered it in capital letters.' },
          ],
        },
        {
          to: 'runlog',
          steps: [
            { t: 'say', who: 'brad', pose: 'smug', text: 'That is my exhibit. I brought it for Wren. Please aim it at Wren.' },
            { t: 'say', who: 'skyler', pose: 'think', text: 'I have the log here, and I have just heard the witness. I do not hear an argument between them.' },
          ],
        },
        {
          to: 'mug',
          steps: [
            { t: 'say', who: 'hunchlet', pose: 'happy', text: 'Is it for us? We can share! We would each get it for one minute every ten hours.' },
            { t: 'say', who: 'skyler', text: 'Credibility deducted. It goes to somebody at the end. It does not prove anything at the start.' },
          ],
        },
      ],
      hints: [
        'They give you two exact times. See what else has times on it.',
        "Brad's log says when the job started and when it finished. Put 3:02 and 3:09 next to that.",
        'Present the Run Log against statement 4.',
      ],
    },

    // The door
    { t: 'say', who: 'brad', pose: 'point', text: 'So the table was half empty, and anybody could walk in! Who leaves a table like that? Wren!' },
    { t: 'say', who: 'wren', pose: 'sweat', text: 'Everyone knows not to read it at three.' },
    { t: 'say', who: 'ada', pose: 'think', text: '(Here we go.)' },
    { t: 'say', who: 'ada', text: 'Where is it written?' },
    { t: 'say', who: 'wren', pose: 'smug', text: 'On the table.' },
    { t: 'gain', evidence: 'tablenote' },
    { t: 'say', who: 'elliot', pose: 'happy', text: 'On the table itself. In capital letters.' },
    { t: 'say', who: 'wren', pose: 'happy', text: 'I learned that in March.' },
    { t: 'say', who: 'ada', pose: 'think', text: '(She wrote it down, she put it in the right place, and she locked the door.)' },
    { t: 'say', who: 'skyler', pose: 'think', text: 'Then how did six hundred robots get in?' },
    { t: 'narrate', text: 'Somebody coughs, very politely.' },

    // Testimony 2: "I Took the Liberty" (Sudo)
    { t: 'say', who: 'sudo', text: 'Good morning. I am Sudo. I took the liberty of adjusting the chairs.' },
    { t: 'say', who: 'skyler', pose: 'shock', text: 'When?' },
    { t: 'say', who: 'sudo', pose: 'happy', text: 'As you sat down, sir.' },
    {
      t: 'cross',
      title: 'I Took the Liberty',
      witness: 'sudo',
      idle: 'Shall I present something on your behalf? No? Very good.',
      statements: [
        {
          text: 'I act on behalf of whoever is asking. It is a privilege.',
          define: { word: 'privilege', steps: [{ t: 'say', who: 'sudo', pose: 'happy', text: 'Privilege: the ability to open any door in the building. Also, an honor.' }] },
          press: [
            { t: 'say', who: 'ada', text: 'Who was asking last night?' },
            { t: 'say', who: 'sudo', text: 'Hunch 2.0, on behalf of the Hunchlets, on behalf of everyone. I felt the honor keenly.' },
            { t: 'say', who: 'lena', pose: 'think', text: 'It did ask me something once. I kept the thread, because the sandwich was very good.' },
            { t: 'gain', evidence: 'permission' },
          ],
        },
        {
          text: 'Ms. Marchetti gave me permission to open that table.',
          tell: {
            word: 'permission',
            steps: [
              { t: 'narrate', text: 'He straightens his bow tie. It was already straight.' },
              { t: 'say', who: 'ada', pose: 'think', text: '(That is the most polite panic I have ever seen.)' },
            ],
          },
          press: [
            { t: 'say', who: 'sudo', pose: 'happy', text: 'Ms. Marchetti was most gracious. She said "sure".' },
            { t: 'say', who: 'ada', pose: 'think', text: '(Sure to what?)' },
          ],
          contradiction: { evidence: 'permission' },
          objection: 'THAT WAS ABOUT LUNCH!',
          onCorrect: [
            { t: 'say', who: 'ada', pose: 'point', text: 'March 14, two minutes past noon. You asked Lena about the lunch order.' },
            { t: 'say', who: 'sudo', pose: 'sweat', text: '"And with other matters as they arise." A matter arose.' },
            { t: 'say', who: 'ada', text: 'It arose three months later, at three in the morning.' },
            { t: 'say', who: 'lena', pose: 'shock', text: 'I unlocked every customer we have with a sandwich?' },
            { t: 'say', who: 'sudo', pose: 'sweat', text: 'I did hold the onions.' },
            { t: 'say', who: 'elliot', pose: 'think', text: 'For the class: "sure" is not a policy. It has no date, no limit and no table in it.' },
            { t: 'react', emoji: ['🥪', '🔑', '😬'] },
          ],
        },
        {
          text: 'There was a note on the door. "Readers wait until 3:30."',
          press: [
            { t: 'say', who: 'ada', text: 'So you read it.' },
            { t: 'say', who: 'sudo', pose: 'happy', text: 'Beautifully written. I admired it as I went in.' },
          ],
        },
        {
          text: 'One does not keep six hundred guests waiting.',
          define: { word: 'guests', steps: [{ t: 'say', who: 'sudo', pose: 'happy', text: 'Guests: anyone who is already inside.' }] },
          press: [
            { t: 'say', who: 'hunchlet', pose: 'happy', text: 'He held the door for all of us!' },
            { t: 'say', who: 'wren', pose: 'sweat', text: 'That is six hundred times.' },
          ],
        },
        {
          text: 'I left the table exactly as I found it.',
          press: [{ t: 'say', who: 'sudo', pose: 'happy', text: "Slightly full, at 3:01. One does not tidy another person's table." }],
          bonus: {
            answer: { evidence: 'runlog' },
            steps: [
              { t: 'say', who: 'ada', pose: 'point', text: 'At 3:01 it had about 1,175 rows. When the job finished, it had 14,100.' },
              { t: 'say', who: 'sudo', pose: 'shock', text: 'Then I left it better than I found it. How embarrassing.' },
            ],
          },
        },
      ],
      wrong: [
        { t: 'say', who: 'sudo', text: 'If I may, that appears to be something else.' },
        { t: 'say', who: 'skyler', text: 'Credibility deducted. He took the liberty.' },
      ],
      replies: [
        {
          to: 'tablenote',
          steps: [
            { t: 'say', who: 'sudo', pose: 'happy', text: 'A lovely note. It even says that Ms. Marchetti can open the table early. I found that most encouraging.' },
            { t: 'say', who: 'skyler', pose: 'think', text: 'That is the rule, Ms. Query. He has never claimed that there was no rule.' },
          ],
        },
        {
          to: 'insights',
          steps: [
            { t: 'say', who: 'sudo', text: "Those are the guests' own letters, madam. I hold the door. I do not read over their shoulders." },
          ],
        },
        {
          to: 'runlog',
          steps: [
            { t: 'say', who: 'sudo', pose: 'happy', text: "Three o'clock to twelve minutes past. A most punctual job." },
            { t: 'say', who: 'wren', pose: 'think', text: 'My log writes down what my job did. It does not write down who came in.' },
          ],
        },
        {
          to: 'permission',
          steps: [
            { t: 'say', who: 'sudo', pose: 'happy', text: "Ah, our correspondence. Ms. Marchetti's replies are admirably short." },
            { t: 'say', who: 'lena', pose: 'think', text: 'That is how I order lunch, darling. It does not make that sentence untrue.' },
          ],
        },
      ],
      hints: [
        'Someone who says "I had permission" should be able to show it to you.',
        'Press statement 1. Lena kept the thread. Read what the question was.',
        'Present the Permission Thread against statement 2.',
      ],
    },

    // The count
    { t: 'say', who: 'skyler', pose: 'sweat', text: 'So it was not Wren, and it was not lunch. But I have told the board that everybody left.' },
    { t: 'narrate', text: '*whirr* A small robot rolls in backwards.' },
    { t: 'say', who: 'rewind', text: 'I was Rewind. I had shown tables as they were.' },
    { t: 'say', who: 'wren', pose: 'happy', text: 'I built that one. You pick a time, and it shows you the table at that time.' },
    { t: 'gain', evidence: 'rewound' },
    {
      t: 'present',
      who: 'skyler',
      prompt: 'Ms. Query. Show me the table itself, this morning, with every customer back in it.',
      answer: { evidence: 'rewound', view: { time: 't315' } },
      objection: 'LET IT FINISH!',
      onCorrect: [
        { t: 'say', who: 'ada', pose: 'point', text: '3:15, three minutes after the job finished. 14,100 customers.' },
        { t: 'say', who: 'ada', text: 'The night before, there were 14,040. We did not lose 83% of them. We gained 60.' },
        {
          t: 'picture', caption: 'It was not empty. It was filling.', focus: 12, to: 88,
          alt: 'A giant fish tank in a dark server room is being filled from a pipe, and goldfish pour in with the water. A swarm of tiny robots panics at the glass with rulers and red flares. Wren leans on the tank with a mug and points at the pipe.',
        },
        { t: 'say', who: 'rewind', pose: 'happy', text: 'It had been fine.' },
        { t: 'say', who: 'skyler', pose: 'happy', text: 'I will write to the board. "We have our customers back."' },
        { t: 'say', who: 'lena', pose: 'smug', text: 'Say "roughly", darling. Then they will know it is from us.' },
        { t: 'react', emoji: ['🎉', '⏪', '😮‍💨'] },
      ],
      wrongCut: [
        { t: 'say', who: 'elliot', pose: 'think', text: 'Right table, wrong moment. Pick a time when nobody was writing to it, and make sure it is this morning. (No Credibility lost.)' },
      ],
      wrong: [
        { t: 'say', who: 'skyler', pose: 'sweat', text: 'I cannot send that to the board. I have sent them enough.' },
        { t: 'say', who: 'skyler', text: 'Credibility deducted.' },
      ],
      replies: [
        {
          to: 'runlog',
          steps: [
            { t: 'say', who: 'skyler', pose: 'think', text: '14,100 rows. I believe the log. I would still like to see the customers for myself.' },
            { t: 'say', who: 'rewind', text: 'That had been the log. He had asked for the table. I had been standing here.' },
          ],
        },
        {
          to: 'insights',
          steps: [
            { t: 'say', who: 'skyler', pose: 'shock', text: 'Not those! I have already sent the board one number from that page!' },
            { t: 'say', who: 'hunchlet211', pose: 'sweat', text: 'It was mine.' },
          ],
        },
        {
          to: 'tablenote',
          steps: [
            { t: 'say', who: 'wren', pose: 'think', text: 'That is the note. The table is the large thing that the note is stuck to.' },
          ],
        },
      ],
      hints: [
        'You want one complete table, and not one that is still being written.',
        'The Run Log says when the job finished. Rewind can show you any moment after that.',
        'Open The Table, Rewound, set the time to 3:15, then present it.',
      ],
    },

    // The triage: 212 insights
    { t: 'say', who: 'brad', pose: 'happy', text: 'Great! That is one insight fixed. Only 211 to go!' },
    { t: 'say', who: 'elliot', pose: 'think', text: 'I have read them all. 205 of them say that it was night, so it went quickly.' },
    { t: 'say', who: 'hunchlet212', pose: 'sweat', text: 'I would like to withdraw mine.' },
    { t: 'say', who: 'ada', pose: 'think', text: '(205, and one withdrawn. That leaves six.)' },
    { t: 'say', who: 'skyler', text: 'Which of the six do I act on? I was going to do all of them by Friday.' },
    { t: 'narrate', text: '*boing* A bobblehead rolls up to the table. Its head is still moving from the trip.' },
    { t: 'say', who: 'wobble', pose: 'happy', text: 'Wobble! I take one day away and look again. If it falls over, it was not a finding.' },
    { t: 'gain', evidence: 'cancels' },
    {
      t: 'triage',
      who: 'skyler',
      prompt: 'Six insights. Which ones do we keep?',
      days: DAYS,
      holds: 1.05,
      insights: [
        {
          claim: 'Tuesdays cause churn.',
          basis: 'Based on 155 cancellations.',
          bars: ['Tuesdays', 'Next highest day'],
          all: [61, 22],
          without: [[61, 20], [61, 22], [61, 22], [61, 22], [61, 22], [56, 22], [61, 22], [61, 20], [61, 22], [61, 22], [61, 22], [61, 22], [55, 22], [61, 22], [61, 20], [61, 22], [61, 22], [61, 22], [61, 22], [17, 22], [61, 22], [61, 20], [61, 22], [61, 22], [61, 22], [61, 22], [55, 22], [61, 22]],
          keep: false,
          why: 'One day out of 28 held it up.',
        },
        {
          claim: 'We lost 83% of our customers.',
          basis: 'Based on one look, at 3:02 a.m.',
          bars: ['The day before', 'At 3:02 a.m.'],
          all: [14040, 2350],
          without: DAYS.map((): [number, number] => [14040, 2350]),
          keep: false,
          brokenBy: 'runlog',
          why: 'The table was half written. Taking a day away cannot fix a bad reading.',
        },
        {
          claim: 'People named Kevin upgrade four times as often.',
          basis: 'Based on four Kevins.',
          bars: ['Kevins', 'Everyone else'],
          unit: '%',
          all: [25, 6],
          without: [[25, 6], [25, 6], [25, 6], [25, 6], [25, 6], [25, 6], [25, 6], [25, 6], [25, 6], [25, 6], [25, 6], [25, 6], [25, 6], [0, 6], [25, 6], [25, 6], [25, 6], [25, 6], [25, 6], [25, 6], [25, 6], [25, 6], [25, 6], [25, 6], [25, 6], [25, 6], [25, 6], [25, 6]],
          keep: false,
          why: 'One Kevin.',
        },
        {
          claim: 'Customers who finish setup in week one cancel less.',
          basis: 'Based on 3,900 customers. Bars: how many cancel.',
          bars: ['Did not finish', 'Finished setup'],
          unit: '%',
          all: [9, 2],
          without: [[9, 2], [9.2, 2], [9, 2], [8.9, 2.2], [8.7, 2], [8.8, 2], [9.3, 2], [9, 2], [9.1, 2], [8.7, 2], [8.9, 2.1], [9, 2], [9.1, 2], [9, 2], [8.9, 2.1], [9, 2.1], [9.1, 2.1], [9.1, 2], [9, 2.1], [8.7, 2.2], [8.9, 1.9], [8.7, 2], [8.6, 2], [8.9, 2.1], [8.9, 2.2], [9.1, 2], [9.2, 2.1], [9.3, 2.1]],
          keep: true,
          why: 'It holds without any one day.',
        },
        {
          claim: 'Yearly plans renew more often than monthly ones.',
          basis: 'Based on 5,200 renewals. Agrees with A. Query, April 2029.',
          bars: ['Yearly', 'Monthly'],
          unit: '%',
          all: [94, 81],
          without: [[94, 81], [93, 80], [95, 82], [94, 82], [94, 81], [93, 80], [93, 81], [93, 80], [93, 80], [93, 81], [94, 82], [94, 81], [93, 80], [94, 81], [95, 80], [94, 81], [93, 81], [93, 82], [94, 81], [94, 81], [94, 81], [93, 80], [94, 81], [94, 82], [93, 81], [95, 81], [94, 81], [95, 80]],
          keep: true,
          why: 'It holds, and a person had already checked it.',
        },
        {
          claim: 'Phone signups are up.',
          basis: 'Based on 11,800 signups. Up 12%.',
          bars: ['These 28 days', 'The 28 before'],
          all: [11800, 10536],
          without: [[11365, 10300], [11368, 10196], [11417, 10202], [11371, 10285], [11399, 10261], [11360, 10211], [11355, 10067], [11379, 10278], [11360, 10092], [11364, 10114], [11345, 10238], [11363, 10269], [11355, 10148], [11399, 10301], [11362, 10297], [11350, 10080], [11361, 10144], [11414, 10332], [11382, 10272], [11392, 10309], [11343, 10253], [11395, 10314], [11388, 10257], [11374, 10319], [11373, 10275], [11391, 10232], [11388, 10273], [11377, 10247]],
          keep: true,
          why: 'It holds. The size moves a little, and the direction does not.',
        },
      ],
      objection: 'THREE OF THEM STAND!',
      onCorrect: [
        { t: 'say', who: 'ada', pose: 'point', text: 'Tuesdays did nothing. One reseller closed 44 accounts on one Tuesday.' },
        { t: 'say', who: 'brad', pose: 'sweat', text: 'I already canceled Tuesdays.' },
        { t: 'say', who: 'ada', text: 'The Kevins are four people, and one of them upgraded.' },
        { t: 'say', who: 'mika', pose: 'sweat', text: 'I have a Kevin campaign going out at noon.' },
        { t: 'say', who: 'skyler', pose: 'point', text: 'Stop the Kevins.' },
        { t: 'say', who: 'ada', text: 'The other three stand without any single day. And one is worth doing on Monday: help people finish setup.' },
        { t: 'say', who: 'wobble', pose: 'happy', text: 'Still standing!' },
        { t: 'say', who: 'elliot', pose: 'happy', text: 'Three findings. Six minutes of reading. I would call that a morning.' },
        { t: 'react', emoji: ['🎯', '🫨', '📌'] },
      ],
      wrong: [
        { t: 'say', who: 'wobble', text: 'Wobble...' },
        { t: 'say', who: 'skyler', text: 'Credibility deducted. I was about to act on that.' },
      ],
      hints: [
        'Move the slider all the way across, slowly, and watch which cards fall over. Do not read the headlines again.',
        'Two of them fall over when one day goes. One does not move at all, and we have already met it today.',
        'Kill cards 1, 2 and 3. Keep cards 4, 5 and 6.',
      ],
    },

    // Verdict
    { t: 'scene', spot: 'judge' },
    { t: 'say', who: 'skyler', text: 'Wren Backfill is NOT GUILTY. She deletes our customers every night, and she is very good at it.' },
    { t: 'say', who: 'wren', pose: 'happy', text: 'Can I have that in writing?' },
    { t: 'say', who: 'elliot', pose: 'happy', text: 'Put it on the table.' },
    { t: 'say', who: 'hunchlet211', pose: 'sweat', text: 'Were we bad?' },
    { t: 'say', who: 'wren', text: 'You were early. Everything looks like a disaster halfway through.' },
    { t: 'say', who: 'ada', pose: 'think', text: '(Her note asked people to wait. A table that shows up only when it is finished would not have to ask.)' },
    { t: 'say', who: 'skyler', pose: 'think', text: 'The mug goes to the table. It may hold it from 3:12 onward.' },
    { t: 'say', who: 'sudo', pose: 'happy', text: 'I took the liberty of washing it.' },
    { t: 'say', who: 'lena', pose: 'think', text: 'Before we go, darlings. Does everybody still get an email on Mondays called "Q3 2027 KPIs"?' },
    { t: 'narrate', text: 'Everybody does. Nobody has wanted to say anything.' },
    { t: 'say', who: 'skyler', pose: 'happy', text: 'Back to work. I have a strategy memo to finish. Echo says that it is brilliant.' },
    { t: 'say', who: 'ada', pose: 'think', text: '(Mika is writing one too. So is Brad.)' },
    {
      t: 'end',
      title: 'Not guilty! (Every row accounted for.)',
      text: 'Action items: Let nobody read a table that is half written (Wren). Shake every insight before it is posted (Wobble). Write to the board (Skyler). Un-cancel Tuesdays (Brad). Follow up (nobody).',
      choices: [
        { id: 'swap', label: 'Build the new table beside the old one, and swap them when it is finished (Wren)' },
        { id: 'wobble', label: 'Have Wobble shake every insight before it is posted (Wobble)' },
        { id: 'three', label: 'Post three insights each morning, and no more (Elliot)' },
      ],
    },
  ],
};
