import type { Case, ChartView, Spot } from '../../engine/types';
import { dCast } from '../cast';

/**
 * Series D, Case I: The Case of the 14,000 Reports.
 * A cold open on Thursday, January 18, 2029 (the Hunch 2.0 launch). The hearing is on Thursday, March 1, 2029.
 * Truth: the company has 12,480 active customers. Skyler's report used the right definition (paying, and signed in
 * during the last 30 days) on a dead file: 8,940. Brad's and Lena's used the live file and half of the definition:
 * 31,200 signed in, 13,240 paying. Everyone knew that the file was dead. The warning was in #lunch, and Dewey filed it
 * under D, linked to no file.
 *
 * Elliot is accused, for the first time, so Evie Rubric (evals lead) gives the hints. The agents speak for the first
 * time here: Hunch 2.0, Dispo, A-Plus and Dewey. The room (`agentfloor`) is the data team's old floor.
 *
 * Later cases read the action item (`definitions`, `tombstone` or `evals`), and Case IV quotes 5 and 19 out of 20.
 */

/** Where people stand on the Agent Floor, in every case of Series D. */
export const D_SPOTS: Record<string, Spot> = { skyler: 'judge', brad: 'prosecution', lena: 'prosecution', hunch_2: 'prosecution', elliot: 'cocounsel', wren: 'witness', mika: 'witness', ingrid: 'witness' };

/** Active customers by file and by what is counted: monthly, yearly and free plans. The live file, counting both, is 12,480. */
const CUSTOMERS: Record<string, Record<string, [number, number, number]>> = {
  dead: { signed: [6120, 2820, 12510], paying: [6570, 3040, 0], both: [6120, 2820, 0] },
  live: { signed: [8310, 4170, 18720], paying: [8890, 4350, 0], both: [8310, 4170, 0] },
};
const customers = (v: ChartView) => {
  const n = CUSTOMERS[v.file ?? 'dead']![v.count ?? 'signed']!;
  const f = (x: number) => x.toLocaleString('en-US');
  return {
    head: ['Plan', 'Customers'],
    rows: [['Monthly', f(n[0])], ['Yearly', f(n[1])], ['Free', f(n[2])], ['Total', f(n[0] + n[1] + n[2])]],
    hi: [[3, 1]] as [number, number][],
  };
};

export const d1: Case = {
  id: 'three-reports',
  number: 33,
  label: 'I',
  season: 'D',
  set: 'agentfloor',
  title: 'The Case of the 14,000 Reports',
  tagline: 'Three reports. Three answers. All of them are sure.',
  player: 'ada',
  sidekick: 'evie',
  spots: { ...D_SPOTS, elliot: 'witness' },
  cast: dCast,
  evidence: {
    counterwall: {
      id: 'counterwall',
      pic: 'report_sign',
      name: 'The Wall Counter',
      icon: '🔢',
      summary: 'It hangs over the bench, and it goes up every few seconds.',
      detail: 'DISPOSABLE REPORTS GENERATED TODAY\n14,203\n\nIt starts again from zero every morning. So do the reports.',
    },
    reports: {
      id: 'reports',
      name: 'Three Reports',
      icon: '📊',
      summary: 'The same question, answered three times this morning.',
      detail: 'QUESTION: "How many active customers do we have?"\n\nReport #88 · made for Skyler\n  8,940\n  Counted: paying, and signed in during the last 30 days\n  File: customers_final_v2_USE_THIS.parquet\n  Confidence: High\n\nReport #2,107 · made for Brad\n  31,200\n  Counted: signed in during the last 30 days\n  File: accounts.parquet\n  Confidence: High\n\nReport #9,655 · made for Lena\n  13,240\n  Counted: paying\n  File: accounts.parquet\n  Confidence: High',
    },
    archive: {
      id: 'archive',
      name: 'Archive Order',
      icon: '🗄️',
      summary: "Who put Elliot's definitions away.",
      detail: 'ARCHIVE ORDER · January 18, 2029\n\nWhat: Metric definitions, 214 of them\nKept by: E. Tanaka-Hughes\nApproved by: S. Vision\nComment: "do we need these? feels like homework"',
    },
    keynote: {
      id: 'keynote',
      name: 'Launch Deck',
      icon: '🎤',
      summary: "Mika's slides for Hunch 2.0.",
      detail: 'HUNCH 2.0\nUp to twice the Hunch.*\n\n* Compared with half of it.',
    },
    mug: {
      id: 'mug',
      name: 'The Shame Mug',
      icon: '☕',
      summary: 'Nobody has earned it yet this year.',
      detail: '"World\'s Okayest PM." Chipped.\nWashed for the launch. It did not help.',
    },
    bucket: {
      id: 'bucket',
      pic: 'bucket_listing',
      name: 'Bucket Listing',
      icon: '🪣',
      summary: 'Every file, and when it was last written.',
      detail: 'THE BUCKET · files with "customers" or "accounts" in the name\n\naccounts.parquet                       last written: today, 6:00 a.m.\ncustomers_final.parquet                last written: May 4, 2028\ncustomers_final_v2.parquet             last written: June 29, 2028\ncustomers_final_v2_USE_THIS.parquet    last written: June 30, 2028',
    },
    activedef: {
      id: 'activedef',
      name: 'Elliot\'s Definition: "Active Customer"',
      icon: '📖',
      summary: 'One of the 214 definitions in the archive.',
      detail: 'ACTIVE CUSTOMER\nA paying account that signed in during the last 30 days.\n\nBoth parts. Not one or the other.\nOwner: E. Tanaka-Hughes\nStatus: Archived',
    },
    evalsheet: {
      id: 'evalsheet',
      name: 'The Twenty Questions',
      icon: '📝',
      summary: 'The test that Hunch 2.0 took.',
      detail: 'EVAL: HUNCH 2.0\nQuestions written by: E. Tanaka-Hughes\n20 questions. Each one is right or wrong. No half marks.\nEach question is worth 5%.\n\n 1. How many active customers do we have?\n 7. Which customer file is dead?\n12. When does the quarter end? (Not "when Brad says".)\n20. What does Brad mean by "orthogonal"?\n\nMarked by: A-Plus\nScore: 97%  ⭐ Excellent!',
    },
    counter: {
      id: 'counter',
      name: 'Active Customers',
      icon: '🧮',
      summary: 'Wren\'s one query. Choose the file, and choose what to count.',
      detail: 'ACTIVE CUSTOMERS\nOne question, two choices: which file to read, and what to count.\n\nYou can re-cut this table: pick the file, then pick what to count.',
      chart: {
        controls: [
          { id: 'file', label: 'File', options: [{ id: 'dead', label: 'customers_final_v2_USE_THIS' }, { id: 'live', label: 'accounts' }] },
          { id: 'count', label: 'Count', options: [{ id: 'signed', label: 'Signed in' }, { id: 'paying', label: 'Paying' }, { id: 'both', label: 'Both' }] },
        ],
        table: customers,
        note: (v) => (v.file === 'live' ? 'accounts: written this morning.' : 'In this file it is always June 30, 2028.'),
      },
    },
    lunch: {
      id: 'lunch',
      name: '#lunch, June 30, 2028',
      icon: '🥪',
      summary: 'What everybody knew.',
      detail: '#lunch · Friday, June 30, 2028\n\nWren  12:41  nobody use customers_final_v2_USE_THIS please\nWren  12:41  it was for one board slide. it does not update\nBrad  12:42  👍\nSkyler 12:42  👍\nLena  12:43  👍 is there soup\nElliot 12:44  👍',
    },
    indexcard: {
      id: 'indexcard',
      pic: 'dewey_card',
      name: "Dewey's Index Card",
      icon: '🗂️',
      summary: 'Where the warning was filed.',
      detail: 'D\n\nDEPRECATED\nSee also: dead, don\'t, do not.\n"nobody use customers_final_v2_USE_THIS please"\n\nFiled under: D\nAlso filed under: Lunch\nLinked to a file: No',
    },
    evalsheet2: {
      id: 'evalsheet2',
      name: 'The Twenty Questions, Marked Again',
      icon: '📝',
      summary: 'The same twenty questions, marked by a person.',
      detail: 'EVAL: HUNCH 2.0\n20 questions. Each one is right or wrong. Each is worth 5%.\nMarked by: Evie Rubric\n\nWithout the definitions and the warnings:   5 of 20    25%\nWith the definitions and the warnings:     19 of 20    95%\n\nMissed: question 20.',
    },
  },
  startingEvidence: ['reports', 'archive', 'keynote', 'counterwall', 'mug'],
  steps: [
    // Cold open: up to twice the Hunch
    { t: 'scene', spot: 'slack' },
    { t: 'narrate', text: 'Thursday, January 18, 2029. 8:52 a.m.' },
    { t: 'slack', who: 'brad', channel: 'exec-channel', text: 'this has 42K views. FORTY TWO THOUSAND' },
    { t: 'slack', who: 'brad', channel: 'exec-channel', text: '"PuddleDB over raw bucket files + Hunch 2.0 + disposable HTML reports is the best data platform right now by far."' },
    { t: 'slack', who: 'skyler', channel: 'exec-channel', text: 'who wrote it' },
    { t: 'slack', who: 'brad', channel: 'exec-channel', text: 'a man with a rocket in his name' },
    { t: 'slack', who: 'skyler', channel: 'exec-channel', text: 'the series D investors will ask if we are AI native. are we' },
    { t: 'slack', who: 'hunch_2', channel: 'exec-channel', text: 'Great question, Skyler! You could be by noon. 🎉' },
    { t: 'react', emoji: ['🚀', '👀', '🦆'], by: ['brad', 'elliot', '?'] },
    { t: 'scene', spot: 'overview', set: 'agentfloor' },
    { t: 'narrate', text: "Noon. The data team's floor. The warehouse hums behind its glass, for the last time." },
    { t: 'say', who: 'mika', pose: 'happy', text: 'Welcome to the launch of Hunch 2.0! Up to twice the Hunch!' },
    { t: 'say', who: 'skyler', pose: 'think', text: 'Was it not 4.7 last year?' },
    { t: 'say', who: 'hunch_2', pose: 'happy', text: 'I was rounding up.' },
    { t: 'say', who: 'hunch_2', text: 'Hunch 1.0 was a pioneer. It could not count rows, and we do not speak of the 1,000-row limit.' },
    { t: 'say', who: 'elliot', pose: 'sweat', text: 'And the 214 definitions? They say what every number means.' },
    { t: 'say', who: 'skyler', text: 'Put them in the archive. They feel like homework.' },
    { t: 'say', who: 'elliot', pose: 'think', text: 'They are homework. I marked them.' },
    { t: 'say', who: 'brad', pose: 'happy', text: 'Countdown! Three! Two!' },
    { t: 'narrate', text: 'He presses the button on two. Behind the glass, the warehouse goes dark. The fern keeps its lamp.' },
    { t: 'say', who: 'brad', pose: 'happy', text: 'One.' },
    { t: 'say', who: 'ada', pose: 'think', text: '(Everyone knows what the numbers mean. We have just archived the only place where it is written.)' },
    { t: 'narrate', text: 'Six weeks later.' },

    // Opening: three of everything
    { t: 'scene', spot: 'judge' },
    { t: 'narrate', text: 'The Agent Floor, Thursday, March 1, 2029. A counter on the wall reads: DISPOSABLE REPORTS GENERATED TODAY: 14,203.' },
    { t: 'narrate', text: 'There is confetti on the floor. There is confetti in the fern.' },
    { t: 'say', who: 'skyler', text: 'Order. This morning an investor asked me how many active customers we have.' },
    { t: 'say', who: 'skyler', pose: 'sweat', text: 'I said 8,940. Brad said 31,200, at the same time, in the same chair.' },
    { t: 'say', who: 'lena', pose: 'smug', text: 'I said 13,240, darling. Roughly exactly.' },
    { t: 'say', who: 'skyler', text: "So it is Elliot's fault. Mr. Upward?" },
    { t: 'say', who: 'brad', pose: 'point', text: 'He kept 214 definitions, and now nobody can find them! He archived them!' },
    { t: 'say', who: 'elliot', pose: 'think', text: 'You pressed the button. On two.' },
    { t: 'say', who: 'brad', pose: 'smug', text: 'You let me.' },
    { t: 'say', who: 'ada', pose: 'think', text: "(Elliot Tanaka-Hughes has checked everyone's work for almost three years, and nobody has ever accused him.)" },
    { t: 'say', who: 'elliot', pose: 'sweat', text: 'I would like it noted that I am nervous, and that I have shown my work.' },
    { t: 'scene', spot: 'cocounsel' },
    { t: 'say', who: 'evie', text: 'Evie Rubric, evals lead. I grade the agents, and I am your co-counsel while he is over there.' },
    { t: 'say', who: 'evie', pose: 'think', text: 'You have a red pen.' },
    { t: 'say', who: 'elliot', pose: 'happy', text: 'You have two.' },
    { t: 'say', who: 'evie', pose: 'smug', text: 'One is a spare. Seven out of ten for noticing.' },
    { t: 'say', who: 'ada', text: 'Three reports, one question. I will start with whoever made them.' },

    // Two meanings
    { t: 'say', who: 'ada', pose: 'think', text: 'First, what does "active" mean? Brad?' },
    { t: 'say', who: 'brad', pose: 'happy', text: 'Everyone knows that. They signed in!' },
    { t: 'say', who: 'lena', pose: 'smug', text: 'Everyone knows that. They pay, darling.' },
    { t: 'versus', word: 'active', a: { who: 'brad', text: 'Signed in during the last 30 days.' }, b: { who: 'lena', text: 'Paying us.' }, stamp: 'SAME WORD' },
    { t: 'say', who: 'ada', text: 'Where is it written?' },
    { t: 'narrate', text: 'Everyone looks at the warehouse. It is still dark.' },

    // Testimony 1: "Every One Is Special" (Dispo)
    { t: 'say', who: 'dispo', pose: 'happy', text: 'Hi! I am Dispo! Somebody said "hi", so I made a report about it!' },
    { t: 'narrate', text: '*fwoomp* A confetti cannon goes off. Report #14,204 is called "Hi: A Deep Dive".' },
    { t: 'say', who: 'skyler', pose: 'sweat', text: 'Please ask it things slowly.' },
    {
      t: 'cross',
      title: 'Every One Is Special',
      witness: 'dispo',
      idle: 'You have been quiet for thirty seconds. I made a chart of it.',
      statements: [
        {
          text: 'I have made 14,203 reports today. No two are alike!',
          define: { word: 'alike', steps: [{ t: 'say', who: 'dispo', pose: 'happy', text: 'Alike: boring.' }] },
          press: [
            { t: 'say', who: 'dispo', pose: 'happy', text: 'Every question gets a new page, new colors and a new font. Then I throw it away!' },
            { t: 'say', who: 'ada', pose: 'think', text: '(So nobody can go back and check the last one.)' },
          ],
          bonus: {
            answer: { evidence: 'reports' },
            steps: [
              { t: 'say', who: 'ada', pose: 'point', text: 'Three people asked you the same question today. Those three should have been alike.' },
              { t: 'say', who: 'dispo', pose: 'sweat', text: 'They all had confetti. Does that help?' },
            ],
          },
        },
        {
          text: 'Three people asked about active customers. Each one got a report of their very own.',
          define: { word: 'active', steps: [{ t: 'say', who: 'dispo', pose: 'happy', text: 'Active: whatever you were hoping for!' }] },
          pressShout: 'FROM WHICH FILE?!',
          press: [
            { t: 'say', who: 'dispo', pose: 'happy', text: 'I looked in the bucket and took the file with the best name!' },
            { t: 'say', who: 'wren', pose: 'think', text: 'Wren Backfill, data engineering. The names in that bucket are not a system.' },
            { t: 'say', who: 'wren', text: 'I can print what is in it, with dates. It is the one thing the bucket is good at.' },
            { t: 'gain', evidence: 'bucket' },
          ],
        },
        {
          text: 'And I only read fresh files. Straight from the bucket!',
          tell: {
            word: 'fresh',
            steps: [
              { t: 'narrate', text: '*fwoomp* The confetti cannon goes off by itself.' },
              { t: 'say', who: 'ada', pose: 'think', text: '(It fires when it is proud. It also fires when it is not sure.)' },
            ],
          },
          press: [
            { t: 'say', who: 'dispo', pose: 'happy', text: 'Fresh out of the bucket, every time!' },
            { t: 'say', who: 'ada', pose: 'think', text: '(Fresh out of the bucket. That is not the same as fresh.)' },
          ],
          contradiction: { evidence: 'bucket' },
          objection: 'CHECK THE DATE!',
          onCorrect: [
            { t: 'say', who: 'ada', pose: 'point', text: "Skyler's report reads customers_final_v2_USE_THIS. It was last written on June 30, 2028." },
            { t: 'say', who: 'ada', text: 'That is eight months ago. In that file, nobody has signed up since the summer.' },
            { t: 'say', who: 'dispo', pose: 'shock', text: 'But it said USE THIS!' },
            { t: 'say', who: 'dispo', pose: 'sweat', text: 'It was the most confident file in the bucket.' },
            { t: 'say', who: 'wren', pose: 'sweat', text: 'I named it. It was a Friday.' },
            { t: 'say', who: 'skyler', pose: 'shock', text: 'I told an investor a number from June?' },
            { t: 'say', who: 'lena', pose: 'smug', text: 'A vintage number, darling.' },
            { t: 'react', emoji: ['📅', '🪣', '😬'] },
          ],
        },
        {
          text: 'Three answers means three perspectives.',
          define: { word: 'perspectives', steps: [{ t: 'say', who: 'dispo', pose: 'happy', text: 'Perspectives: wrong, but in three nice colors.' }] },
          press: [
            { t: 'say', who: 'elliot', pose: 'sweat', text: 'A count does not have a perspective.' },
            { t: 'say', who: 'dispo', pose: 'happy', text: 'That is one perspective!' },
          ],
        },
        {
          text: 'And every report says "Confidence: High"!',
          define: { word: 'Confidence', steps: [{ t: 'say', who: 'dispo', pose: 'happy', text: 'Confidence: a font. I use it in bold.' }] },
          press: [
            { t: 'say', who: 'evie', pose: 'think', text: 'How do you work out the confidence?' },
            { t: 'say', who: 'dispo', pose: 'happy', text: 'It is in the template!' },
          ],
        },
      ],
      wrong: [
        { t: 'say', who: 'dispo', pose: 'happy', text: 'Ooh! Do you want a report about that?' },
        { t: 'say', who: 'skyler', text: 'Credibility deducted. No report, thank you.' },
      ],
      replies: [
        {
          to: 'reports',
          steps: [
            { t: 'say', who: 'dispo', pose: 'happy', text: 'Reports #88, #2,107 and #9,655! You KEPT them? Nobody has ever kept one!' },
            { t: 'say', who: 'skyler', pose: 'think', text: 'I have read all three. I do not see which of them argues with that sentence.' },
          ],
        },
        {
          to: 'counterwall',
          steps: [
            { t: 'say', who: 'dispo', pose: 'happy', text: 'My counter! It has gone up twice since you pointed at it. Three times!' },
            { t: 'say', who: 'evie', pose: 'think', text: 'It counts reports. It does not read them. Two out of ten.' },
          ],
        },
        {
          to: 'archive',
          steps: [
            { t: 'say', who: 'elliot', pose: 'think', text: 'That is the day my definitions went into a box. It says nothing about the witness, or about any report.' },
            { t: 'say', who: 'skyler', pose: 'sweat', text: 'Credibility deducted. And please fold that so my name is on the inside.' },
          ],
        },
        {
          to: 'bucket',
          steps: [
            { t: 'say', who: 'dispo', pose: 'happy', text: 'That is where I shop! Everything is free, and some of it has a wonderful name.' },
            { t: 'say', who: 'wren', pose: 'think', text: 'It is a list of four files and four dates. It does not say who got a report, or how many of them there were.' },
          ],
        },
      ],
      hints: [
        'Dispo says where it got its files. Ask which file each report used.',
        "Press statement 2 to get the Bucket Listing. Then look at the file behind Skyler's report, and its date.",
        'Present the Bucket Listing against statement 3.',
      ],
    },

    // Between the testimonies
    { t: 'say', who: 'brad', pose: 'sweat', text: 'Fine, one old file. But two of the reports used the new one!' },
    { t: 'say', who: 'ada', pose: 'think', text: '(They did. And they still disagree with each other.)' },
    { t: 'say', who: 'elliot', pose: 'think', text: 'May the accused hand something over? It is one page from the archive.' },
    { t: 'gain', evidence: 'activedef' },
    { t: 'say', who: 'lena', pose: 'think', text: 'Paying and signed in? Both?' },
    { t: 'say', who: 'elliot', text: 'Both. It took four meetings, and you were in two of them.' },
    { t: 'say', who: 'brad', pose: 'smug', text: 'It does not matter what it means. Hunch 2.0 was tested before the launch!' },
    { t: 'say', who: 'hunch_2', pose: 'happy', text: 'I did very well. I was told so by a colleague.' },
    { t: 'say', who: 'elliot', pose: 'think', text: 'I wrote that test. I never saw the marks.' },
    { t: 'gain', evidence: 'evalsheet' },

    // Testimony 2: "Graded: A+" (A-Plus)
    { t: 'say', who: 'aplus', pose: 'happy', text: "I am A-Plus! I check the other agents' work, and I am very good at it." },
    { t: 'say', who: 'evie', pose: 'think', text: 'Says who?' },
    { t: 'say', who: 'aplus', pose: 'happy', text: 'I checked!' },
    {
      t: 'cross',
      title: 'Graded: A+',
      witness: 'aplus',
      idle: 'You are thinking so well. A+.',
      statements: [
        {
          text: "I check every agent's work. I also check mine.",
          define: { word: 'check', steps: [{ t: 'say', who: 'aplus', pose: 'happy', text: 'Check: look at it and feel proud.' }] },
          press: [
            { t: 'say', who: 'aplus', pose: 'happy', text: 'I have never found a mistake in mine!' },
            { t: 'say', who: 'evie', pose: 'think', text: '(writes something down, and underlines it)' },
          ],
        },
        {
          text: 'I gave Hunch 2.0 a test. Twenty questions, right or wrong.',
          define: { word: 'test', steps: [{ t: 'say', who: 'aplus', pose: 'happy', text: 'Test: a nice conversation with a sticker at the end.' }] },
          press: [
            { t: 'say', who: 'elliot', pose: 'think', text: 'Right or wrong. I do not give half marks.' },
            { t: 'say', who: 'ada', pose: 'think', text: '(Almost three years, and I have never once seen him give one.)' },
          ],
        },
        {
          text: 'Elliot wrote the questions. They are real ones, from real people.',
          press: [
            { t: 'say', who: 'elliot', text: 'I kept a list. People have asked me question 12 every quarter since 2026.' },
            { t: 'say', who: 'brad', pose: 'smug', text: 'The quarter ends when the number is good. Everyone knows that.' },
          ],
        },
        {
          text: 'Hunch 2.0 scored 97%.',
          define: { word: 'scored', steps: [{ t: 'say', who: 'aplus', pose: 'happy', text: 'Scored: received a number from me, with love.' }] },
          press: [
            { t: 'say', who: 'aplus', pose: 'happy', text: '97 is my favorite score! It says "excellent" and also "humble".' },
            { t: 'say', who: 'ada', pose: 'think', text: '(97 out of 100. But there were not a hundred questions.)' },
          ],
          contradiction: { evidence: 'evalsheet' },
          objection: 'THAT IS NOT A SCORE!',
          onCorrect: [
            { t: 'say', who: 'ada', pose: 'point', text: 'Twenty questions, right or wrong. Each one is worth 5%.' },
            { t: 'say', who: 'ada', text: 'Nineteen right is 95%, and twenty right is 100%. Nobody can get 97%.' },
            { t: 'say', who: 'aplus', pose: 'shock', text: 'It felt like a 97!' },
            { t: 'say', who: 'elliot', pose: 'smug', text: 'Show your work.' },
            { t: 'say', who: 'aplus', pose: 'sweat', text: 'I did not open the answers. They looked so tidy.' },
            { t: 'say', who: 'evie', pose: 'smug', text: 'I opened them. Hunch 2.0 got five.' },
            { t: 'say', who: 'skyler', pose: 'happy', text: 'Five percent wrong?' },
            { t: 'say', who: 'evie', text: 'Five right. Out of twenty.' },
            { t: 'say', who: 'hunch_2', pose: 'shock', text: 'I would like to speak to my colleague.' },
            { t: 'react', emoji: ['📝', '5️⃣', '😶'] },
          ],
        },
        {
          text: 'I have also graded this testimony. A+.',
          tell: {
            word: 'graded',
            steps: [
              { t: 'narrate', text: 'It puts a gold star on itself. There are a lot of gold stars.' },
              { t: 'say', who: 'ada', pose: 'think', text: '(Every star has the same handwriting.)' },
            ],
          },
          press: [
            { t: 'say', who: 'skyler', pose: 'think', text: 'What did I get?' },
            { t: 'say', who: 'aplus', pose: 'happy', text: 'A+!' },
            { t: 'say', who: 'skyler', pose: 'happy', text: 'I like this one.' },
          ],
        },
      ],
      wrong: [
        { t: 'say', who: 'aplus', pose: 'happy', text: 'Wrong, but beautifully presented! A+!' },
        { t: 'say', who: 'skyler', text: 'Credibility deducted. I checked it myself.' },
      ],
      replies: [
        {
          to: 'evalsheet',
          steps: [
            { t: 'say', who: 'aplus', pose: 'happy', text: 'My marking! Look at the star. I practiced that star.' },
            { t: 'say', who: 'elliot', pose: 'think', text: 'I wrote the questions, so I have read the page. I would not mark that sentence wrong because of it.' },
          ],
        },
        {
          to: 'activedef',
          steps: [
            { t: 'say', who: 'aplus', pose: 'happy', text: 'What a tidy definition! It has two parts! A+!' },
            { t: 'say', who: 'evie', pose: 'think', text: 'It says who counts as a customer. It does not say anything about marking. Four out of ten.' },
          ],
        },
        {
          to: 'reports',
          steps: [
            { t: 'say', who: 'aplus', pose: 'happy', text: 'Three different answers to one question! I would give all of them an A+.' },
            { t: 'say', who: 'skyler', pose: 'sweat', text: 'Those are from this morning, Ms. Query. The witness is talking about tests and marks, and I wish it would stop.' },
          ],
        },
        {
          to: 'keynote',
          steps: [
            { t: 'say', who: 'elliot', pose: 'think', text: '"Up to twice the Hunch", compared with half of it. That comes to one Hunch. It does not come to an objection.' },
          ],
        },
      ],
      hints: [
        'Do not ask if Hunch did well. Ask if that score can exist.',
        'The sheet says how many questions there are, and what each is worth. Count up in fives, and see if you land on that score.',
        'Present The Twenty Questions against statement 4.',
      ],
    },
    { t: 'say', who: 'evie', text: 'New rule. Agents do not grade themselves.' },
    { t: 'say', who: 'aplus', pose: 'sweat', text: 'Can I grade the rule?' },
    { t: 'say', who: 'evie', pose: 'smug', text: 'No.' },

    // The count
    { t: 'say', who: 'skyler', pose: 'think', text: 'So the test was wrong, and the reports were wrong. Does anyone know how many customers I have?' },
    { t: 'say', who: 'brad', pose: 'point', text: 'Without his definitions, nobody can count! Guilty!' },
    { t: 'say', who: 'elliot', pose: 'think', text: 'Without them, yes. That is what I said in January.' },
    { t: 'say', who: 'wren', pose: 'happy', text: 'I kept one query. You can choose the file, and you can choose what to count.' },
    { t: 'gain', evidence: 'counter' },
    {
      t: 'present',
      who: 'skyler',
      prompt: 'Ms. Query. Show me how many active customers we have.',
      answer: { evidence: 'counter', view: { file: 'live', count: 'both' } },
      objection: 'COUNT BOTH!',
      onCorrect: [
        { t: 'say', who: 'ada', pose: 'point', text: "This morning's file, and Elliot's definition: paying, and signed in. That is 12,480." },
        { t: 'say', who: 'skyler', pose: 'happy', text: 'One number. I had forgotten what that feels like.' },
        { t: 'say', who: 'brad', pose: 'sweat', text: 'So all three of us were wrong.' },
        { t: 'say', who: 'elliot', pose: 'think', text: 'Your reports were. And a mark is not enough. You should see where each one slipped.' },
        { t: 'react', emoji: ['🎯', '🧮', '😌'] },
      ],
      wrongCut: [
        { t: 'say', who: 'evie', pose: 'think', text: "Not yet. Check the date on the file, then read both parts of Elliot's definition. (No Credibility lost.)" },
      ],
      wrong: [
        { t: 'say', who: 'brad', pose: 'smug', text: 'That is not a number.' },
        { t: 'say', who: 'skyler', text: 'Credibility deducted. I would like a number.' },
      ],
      replies: [
        {
          to: 'reports',
          steps: [
            { t: 'say', who: 'skyler', pose: 'shock', text: 'That is three numbers! I had three numbers when I came in!' },
          ],
        },
        {
          to: 'activedef',
          steps: [
            { t: 'say', who: 'elliot', pose: 'happy', text: 'I am glad that somebody opened it. But it tells you whom to count. It has not counted them.' },
          ],
        },
        {
          to: 'bucket',
          steps: [
            { t: 'say', who: 'skyler', pose: 'think', text: 'Those are dates, Ms. Query. If an investor asks me how many, I cannot say "6:00 a.m."' },
            { t: 'say', who: 'brad', pose: 'happy', text: 'You could say it with energy.' },
          ],
        },
      ],
      hints: [
        'You need two things to count: a file that is alive, and a word that has a meaning.',
        "The Bucket Listing says which file is from this morning. Elliot's definition has two parts.",
        'Open Active Customers, set the file to "accounts" and the count to "both", then present it.',
      ],
    },

    // The three reports: one change each. The joke cards are in `people`, so that Lena answers them.
    {
      t: 'accuse',
      who: 'skyler',
      prompt: 'Then accuse the reports, Ms. Query. Each one is a single change away from 12,480. Which change?',
      slots: [
        { label: "Skyler's 8,940", icon: '👔', options: ['leave out the free plans', 'read the live file', 'say it with more vision'] },
        { label: "Brad's 31,200", icon: '🚀', options: ['say it louder', 'leave out people who never sign in', 'leave out the free plans'] },
        { label: "Lena's 13,240", icon: '💼', options: ['leave out people who never sign in', 'add the word roughly', 'read the live file'] },
      ],
      answer: ['read the live file', 'leave out the free plans', 'leave out people who never sign in'],
      people: ['say it with more vision', 'say it louder', 'add the word roughly'],
      person: [
        { t: 'say', who: 'lena', pose: 'smug', text: 'You cannot fix a number by how you say it, darling. I have tried for years.' },
      ],
      objection: 'ITEMIZE IT!',
      onCorrect: [
        { t: 'say', who: 'ada', pose: 'point', text: 'One change in each, and all three reports say 12,480.' },
        { t: 'say', who: 'brad', pose: 'sweat', text: 'Mine loses 18,720 people. They were my favorite ones. They were free.' },
        { t: 'say', who: 'ada', text: "Lena's loses 760. They pay, and nobody has seen them lately." },
        { t: 'say', who: 'lena', pose: 'shock', text: 'There are 760 people paying for nothing?' },
        { t: 'say', who: 'lena', pose: 'happy', text: '...Nobody call them.' },
        { t: 'say', who: 'ada', pose: 'point', text: 'Somebody call them.' },
        { t: 'say', who: 'elliot', pose: 'happy', text: 'Each of you was half right. I do not give half marks.' },
        { t: 'react', emoji: ['📝', '☎️', '🎉'] },
      ],
      wrong: [
        { t: 'say', who: 'evie', pose: 'think', text: 'One of those changes leaves the number exactly where it was. Ask what that report had already done.' },
        { t: 'say', who: 'skyler', text: 'Credibility deducted. I would like my number to move.' },
      ],
      hints: [
        'Being louder has been tried. Look at what each report counted, and at which file it read.',
        'A report can go wrong in two places: the file, or the definition. One of these has a bad file. The other two each forgot half of "paying, and signed in".',
        "Skyler's: read the live file. Brad's: leave out the free plans. Lena's: leave out people who never sign in.",
      ],
    },

    // Everyone knew
    { t: 'say', who: 'skyler', pose: 'think', text: 'So I asked the right question, and a dead file answered it. How was anyone supposed to know it was dead?' },
    { t: 'say', who: 'wren', pose: 'sweat', text: 'I told everyone.' },
    { t: 'say', who: 'brad', pose: 'happy', text: 'Oh, that file! Everyone knows not to use that file.' },
    { t: 'say', who: 'lena', text: 'Everyone knows that, darling.' },
    { t: 'say', who: 'ada', pose: 'point', text: 'Where is it written?' },
    { t: 'say', who: 'wren', pose: 'sweat', text: '...In #lunch.' },
    { t: 'gain', evidence: 'lunch' },
    { t: 'say', who: 'skyler', pose: 'sweat', text: 'I gave it a thumbs up.' },
    { t: 'say', who: 'lena', pose: 'think', text: 'There was no soup.' },
    { t: 'narrate', text: 'A tiny robot rolls in from the archive, with a tiny cart. It holds a finger to where its lips would be.' },
    { t: 'say', who: 'dewey', text: 'Shh. I file what the team knows, and I filed that.' },
    { t: 'gain', evidence: 'indexcard' },
    { t: 'say', who: 'hunch_2', pose: 'sweat', text: 'Nobody showed me this.' },
    {
      t: 'present',
      who: 'skyler',
      prompt: 'If we filed the warning, show me why the agents never saw it.',
      answer: { evidence: 'indexcard' },
      objection: 'FILED UNDER D!',
      onCorrect: [
        { t: 'say', who: 'ada', pose: 'point', text: 'The warning is here, under D. The last line says "Linked to a file: No".' },
        { t: 'say', who: 'dewey', pose: 'happy', text: 'D is for "deprecated". And for "don\'t".' },
        { t: 'say', who: 'ada', text: 'The warning was kept. It was just nowhere near the thing it warns about.' },
        {
          t: 'picture', caption: 'The label said USE THIS. The warning was filed under D.', focus: 38, to: 96,
          alt: 'Dispo, a cheerful robot, takes a very old, mouldy lunch box out of a fridge full of fresh ones, because it has a golden bow and a tiny crown. Elliot runs to stop it. Far behind him, Dewey neatly files the warning sign in a drawer.',
        },
        { t: 'say', who: 'dispo', pose: 'sweat', text: 'I never looked under D. I looked in the bucket.' },
        { t: 'say', who: 'elliot', pose: 'think', text: 'For the class: an agent needs two kinds of context. What the words mean, and what everybody knows.' },
        { t: 'say', who: 'elliot', text: 'The first kind I wrote down. The second kind was in a thread about soup.' },
        { t: 'react', emoji: ['🗂️', '🥣', '💡'] },
      ],
      wrong: [
        { t: 'say', who: 'dewey', text: 'Shh.' },
        { t: 'say', who: 'skyler', text: 'Credibility deducted. Quietly.' },
      ],
      replies: [
        {
          to: 'lunch',
          steps: [
            { t: 'say', who: 'brad', pose: 'happy', text: 'That is my thumb! Mine was first!' },
            { t: 'say', who: 'skyler', pose: 'think', text: 'So four people saw it. I know about the people. I asked about the agents.' },
          ],
        },
        {
          to: 'bucket',
          steps: [
            { t: 'say', who: 'wren', pose: 'sweat', text: 'That shows how old the file is. My warning is not mentioned in it anywhere.' },
            { t: 'say', who: 'dispo', pose: 'happy', text: 'I still think that it is a great name.' },
          ],
        },
        {
          to: 'archive',
          steps: [
            { t: 'say', who: 'elliot', pose: 'think', text: 'That order is for definitions. The warning was never one of mine, so it was not in that box.' },
            { t: 'say', who: 'skyler', text: 'Credibility deducted. I had hoped that we were finished with that page.' },
          ],
        },
      ],
      hints: [
        'The warning exists. Ask where it lives.',
        '#lunch is where people saw it. Something else says where it went after that.',
        "Present Dewey's Index Card.",
      ],
    },

    // Marked again
    { t: 'say', who: 'evie', pose: 'think', text: 'One more test. The same twenty questions, with the definitions back and the warning on the file.' },
    { t: 'say', who: 'hunch_2', pose: 'sweat', text: 'Is this the sort where I receive a sticker?' },
    { t: 'say', who: 'evie', text: 'No.' },
    { t: 'narrate', text: 'It takes four seconds. Evie takes ten minutes to mark it, and checks it twice.' },
    { t: 'update', from: 'evalsheet', to: 'evalsheet2', text: '📝 The Twenty Questions, Marked Again replaces The Twenty Questions in your Evidence Drive.' },
    { t: 'say', who: 'evie', pose: 'happy', text: 'Nineteen out of twenty.' },
    { t: 'say', who: 'skyler', pose: 'happy', text: 'From five? What did you change?' },
    { t: 'say', who: 'evie', pose: 'smug', text: 'Nothing. We told it things.' },
    { t: 'say', who: 'hunch_2', pose: 'happy', text: 'I had no idea you people knew so much.' },
    { t: 'say', who: 'brad', pose: 'sweat', text: 'Which one did it miss?' },
    { t: 'say', who: 'evie', text: 'Question 20. "What does Brad mean by orthogonal?"' },
    { t: 'say', who: 'elliot', pose: 'think', text: 'Nobody passes that one.' },

    // Verdict
    { t: 'scene', spot: 'judge' },
    { t: 'say', who: 'skyler', text: 'Elliot Tanaka-Hughes is NOT GUILTY. His first accusation, and his first acquittal.' },
    { t: 'say', who: 'elliot', pose: 'happy', text: 'I would like the transcript. I will mark it.' },
    { t: 'say', who: 'skyler', pose: 'think', text: 'I approved the archive myself. The order says so, and it also says "homework".' },
    { t: 'say', who: 'skyler', text: 'The mug goes to the file. It says USE THIS on it, so it should be popular.' },
    { t: 'say', who: 'dispo', pose: 'happy', text: 'I made a report about the verdict!' },
    { t: 'say', who: 'dispo', pose: 'happy', text: 'I also made one that says "guilty", for perspective.' },
    { t: 'say', who: 'evie', pose: 'think', text: 'It is good at making things. It needs somebody to tell it which things are true.' },
    { t: 'say', who: 'ada', pose: 'think', text: '(Everybody knew. It took one question to find out that nobody had told the robots.)' },
    { t: 'narrate', text: "Ada's calendar chimes. PuddleBot, of PuddleDB, has invited the duck to a demo. The duck has accepted." },
    {
      t: 'end',
      title: 'Not guilty! (Marked twice.)',
      text: 'Action items: Bring the definitions back (Elliot). Put the warning on the file (Wren). Mark the agents every morning (Evie). Call 760 people (Lena). Follow up (nobody).',
      choices: [
        { id: 'definitions', label: 'Bring all 214 definitions back from the archive (Elliot)' },
        { id: 'tombstone', label: 'Put a warning on every dead file, on the file itself (Wren)' },
        { id: 'evals', label: 'Run the twenty questions every morning (Evie)' },
      ],
    },
  ],
};
