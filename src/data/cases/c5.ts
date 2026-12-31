import type { Case } from '../../engine/types';
import { cast as everyone, cCast } from '../cast';
import { C_SPOTS, principles } from './c1';

/**
 * Series C, Case 5: The Case of the Backfill That Ran Twice.
 * Thursday, July 6, 2028 in the Growth War Room, that night on the data platform floor, then Friday morning.
 * Truth: Hunter fixed the paid search mapping for the Q2 report (his first change to the rules since 2022), and
 * on Monday, July 3 Wren reran his old backfill for April to June to apply it. She started it once, at 10:02.
 * The job writes its rows (step 1) and then recalculates credit (step 2, slow). It timed out in step 2 at 10:42,
 * and at 10:47 the scheduler retried it from step 1. The job only ever inserts, and the touches table has no key
 * to refuse a duplicate, so every paid search click of the quarter is in the table twice: 364,000 rows for
 * 182,000 clicks, and $820,000 credited where $410,000 was earned. Finance closed Q2 at $1,640,000; the
 * attribution report says $2,050,000.
 * Fix: replace the date range instead of adding to it, a unique key on touch_id, and credit worked out when the
 * report is opened, so a rule change never needs a backfill again.
 *
 * Wren and Hunter meet in person for the first time, at 11 p.m. Astrid Schema speaks for the first time at the
 * whiteboard. Wren wears `wren_night` during the investigation only.
 */

export const c5: Case = {
  id: 'backfill-twice',
  number: 29,
  label: '5',
  season: 'C',
  set: 'warroom',
  title: 'The Case of the Backfill That Ran Twice',
  tagline: 'Paid search doubled overnight. So did every row it ever touched.',
  player: 'ada',
  sidekick: 'elliot',
  spots: { ...C_SPOTS, wren: 'witness', astrid: 'witness' },
  cast: { ...cCast, wren_night: everyone.wren_night! },
  evidence: {
    attrq2: {
      id: 'attrq2',
      name: 'Attribution Report, Q2',
      icon: '📈',
      summary: 'New revenue for April to June, as the model credited it.',
      detail: 'ATTRIBUTION REPORT · Q2 (April–June)\nModel: last touch\n\nNew revenue credited: $2,050,000\n  Paid search: $820,000 (Q1: $410,000)\n  Every other channel: $1,230,000, unchanged from Q1',
    },
    finance: {
      id: 'finance',
      name: 'Finance Q2 Close',
      icon: '🏦',
      summary: 'What the company booked from April to June. Signed.',
      detail: 'FINANCE · Q2 CLOSE (April–June)\n\nBooked new revenue: $1,640,000\n\nSigned: O. Reyes, Controller',
    },
    touches: {
      id: 'touches',
      name: 'Touches Table Summary',
      icon: '🗃️',
      summary: 'How many paid search rows the warehouse holds for the quarter.',
      detail: 'TOUCHES TABLE SUMMARY\nTable: touches · Channel: paid search · April–June\n\nRows: 364,000\nDistinct touch IDs: 182,000',
    },
    adplat: {
      id: 'adplat',
      name: 'Ad Platform Report, Q2',
      icon: '🔎',
      summary: 'What the search ads cost, and how many clicks they got.',
      detail: 'AD PLATFORM REPORT · Paid search · April–June\n\nSpend: $96,000 (Q1: $96,000)\nClicks: 182,000 (Q1: 181,300)',
    },
    runlog: {
      id: 'runlog',
      pic: 'run_log',
      name: 'Run Log: backfill_touches',
      icon: '🧾',
      summary: 'Every time the job started on Monday, July 3, and who started it.',
      detail: 'RUN LOG · backfill_touches (paid search, April 1 to June 30) · Monday, July 3\n\n10:02  started (W. Backfill)\n10:42  timed out in step 2 of 2 (step 1, insert: done, 182,000 rows)\n10:47  retry 1 of 3, from step 1 (scheduler)\n11:25  succeeded (step 1, insert: done, 182,000 rows)',
    },
    jobsettings: {
      id: 'jobsettings',
      name: 'Job Settings: backfill_touches',
      icon: '⚙️',
      summary: 'What the scheduler does with the job when something goes wrong.',
      detail: 'JOB SETTINGS · backfill_touches\n\nretries: 3 (scheduler default)\ntimeout: 40 min\non timeout: retry from step 1\nowner: H. (2022)\nmoved to the scheduler: 2025',
    },
    code: {
      id: 'code',
      name: 'backfill_touches.py',
      icon: '🐍',
      summary: "Hunter's backfill job, as he left it in 2022.",
      detail: 'backfill_touches.py\n\nLine 1:   # Safe to rerun? Probably. (H., 2022)\nLine 18:  INSERT INTO touches SELECT ...\nLine 31:  # step 2: recalculate credit (slow)\n\n(No DELETE anywhere in the file.)',
    },
    diagram: {
      id: 'diagram',
      name: 'Warehouse Diagram',
      icon: '🗺️',
      summary: "Astrid's whiteboard: every table as a box, with its key.",
      detail: 'WAREHOUSE DIAGRAM · A. Schema\n\nA key is a column that is never allowed to repeat.\n\n  customers: key customer_id\n  orders: key order_id\n  sessions: key session_id\n  touches: no key ("loads faster", 2022)\n\nThe touches box has a second box drawn around it, dated 2025. Nobody has colored it in.',
    },
    alert: {
      id: 'alert',
      name: '#data-alerts, July 3',
      icon: '🔔',
      summary: "Elliot's data test, the morning the job ran.",
      detail: '#data-alerts · Monday, July 3\n\n11:31  WARN  unique_touch_id: 182,000 duplicate values\nSeverity: warn (warnings do not page anyone)\n\nUnread messages in this channel: 4,012',
    },
    sticky: {
      id: 'sticky',
      name: 'Sticky Note, 2022',
      icon: '🗒️',
      summary: "Found under the plant pot on Hunter's old desk.",
      detail: 'A yellow sticky note, flattened by six years of plant pot.\n\n"make backfill delete first??   H."\n\nDated 2022.',
    },
    poster: principles('poster', [1, 3]),
    mug: {
      id: 'mug',
      name: 'The Shame Mug',
      icon: '☕',
      summary: 'Last awarded to a security scanner.',
      detail: '"World\'s Okayest PM." Chipped.\nLast awarded to LinkGuard. It clicked on it in four seconds.\n\nIt is on the War Room table, next to a cake shaped like a magnifying glass.',
    },
  },
  startingEvidence: ['attrq2', 'finance', 'touches', 'adplat', 'poster', 'mug'],
  // The question that opens the case, added in 1.15.0.
  added: { script: '52-1kbdbz2', at: [11, 12] },
  steps: [
    // The sign reads 57 until Brad reaches it, so the case opens away from the wall it hangs on.
    { t: 'scene', spot: 'prosecution' },
    { t: 'narrate', text: 'The Growth War Room, July 2028. Brad\'s slide says "SEARCH IS BACK, BABY" in letters a foot tall.' },
    { t: 'say', who: 'brad', pose: 'happy', text: 'Paid search doubled in Q2! Either the model finally sees it, or the model broke again.' },
    { t: 'narrate', text: 'Brad strolls to the wall. *clack* DAYS SINCE SOMEONE BLAMED ATTRIBUTION: 0.' },
    { t: 'say', who: 'brad', pose: 'smug', text: 'Either way: attribution!' },
    { t: 'say', who: 'elliot', pose: 'sweat', text: 'It was at 57. That was the record.' },
    { t: 'say', who: 'hunter_consult', pose: 'sweat', text: 'I fixed the paid search mapping for the Q2 report. My first change to the rules since 2022.' },
    { t: 'say', who: 'hunter_consult', text: 'Wren reran my old backfill to apply it to the quarter. That is all that changed.' },
    { t: 'say', who: 'elliot', text: 'Wren is messaging me from the platform floor. "I ran it once. Monday, 10:02. Line 1 of his file says it is safe to rerun."' },
    { t: 'say', who: 'hunter_consult', pose: 'happy', text: 'Then it is safe! I wrote that!' },
    { t: 'say', who: 'elliot', pose: 'smug', text: 'She is typing. "Line 1 says probably."' },
    { t: 'say', who: 'skyler', pose: 'think', text: 'Before anybody testifies. Brad says "doubled", and one of those bars is forty times as tall as the other.' },
    {
      t: 'chartcrime',
      who: 'skyler',
      prompt: 'Which part of this slide makes "doubled" look like that?',
      slide: {
        title: 'SEARCH IS BACK, BABY',
        kind: 'bar',
        x: ['Q1', 'Q2'],
        y: [410, 820],
        yFrom: 400,
        yTo: 880,
        unit: 'K',
        yLabel: 'Paid search ($K)',
        labels: true,
        arrow: 'up',
        foot: 'Source: Attribution Report, Q2.',
      },
      answer: 'yaxis',
      crime: 'Starts at $400K',
      fixed: {
        title: 'PAID SEARCH, AS THE MODEL CREDITED IT',
        kind: 'bar',
        x: ['Q1', 'Q2'],
        y: [410, 820],
        yTo: 1000,
        unit: 'K',
        yLabel: 'Paid search ($K)',
        labels: true,
        foot: 'Source: Attribution Report, Q2.',
      },
      fixedNote: 'From zero, Q2 is exactly twice Q1. That still needs explaining.',
      onCorrect: [
        { t: 'say', who: 'ada', pose: 'point', text: 'The axis. It starts at $400K, so almost all of Q1 is under the floor.' },
        { t: 'say', who: 'brad', pose: 'smug', text: 'That was the boring part. I cut it for time.' },
        { t: 'say', who: 'elliot', pose: 'think', text: 'From zero, it is double. Exactly double, to the dollar. I do not enjoy "exactly".' },
      ],
      hints: [
        'The numbers over the bars are right. Compare them with how tall the bars are.',
        'A bar is only honest if you can see all of it. Where does this chart start counting?',
        'Tap the left axis. It starts at $400K instead of zero.',
      ],
      wrong: [
        { t: 'say', who: 'brad', pose: 'happy', text: 'No, that part is just very good.' },
        { t: 'say', who: 'skyler', text: 'Credibility deducted.' },
      ],
    },
    { t: 'say', who: 'skyler', text: 'Order. Mr. Upward. Tell the court about this quarter.' },

    {
      t: 'cross',
      title: 'Search Is Our Best Channel Now',
      witness: 'brad',
      idle: 'The slide is getting bigger while you think. I am adding a font size.',
      statements: [
        {
          text: 'Q2 was our best quarter ever: $2.05 million in new revenue.',
          define: {
            word: 'best',
            steps: [{ t: 'say', who: 'brad', pose: 'smug', text: 'Best: the biggest number on any slide I have ever made. I checked.' }],
          },
          press: [
            { t: 'say', who: 'brad', pose: 'happy', text: '$2,050,000. It is on the attribution report, and reports do not lie.' },
            { t: 'say', who: 'ada', pose: 'think', text: '(The attribution report. Not the bank.)' },
          ],
          contradiction: { evidence: 'finance' },
          objection: 'FINANCE DISAGREES!',
          onCorrect: [
            { t: 'say', who: 'ada', pose: 'point', text: 'Finance closed Q2 at $1,640,000 in new revenue. The model credited $2,050,000.' },
            { t: 'say', who: 'ada', text: 'That is $410,000 that does not exist.' },
            { t: 'say', who: 'brad', pose: 'shock', text: 'The model invented money? Can it do that every quarter?' },
            { t: 'say', who: 'elliot', pose: 'think', text: "$410,000. That is exactly paid search's number for Q1." },
            { t: 'say', who: 'elliot', text: 'When the extra equals a whole channel, look for that channel twice.' },
            { t: 'react', emoji: ['💸', '🔁', '👀'] },
          ],
        },
        {
          text: 'Paid search alone made $820,000.',
          press: [{ t: 'say', who: 'brad', pose: 'happy', text: '$820,000! I have ordered a cake shaped like a magnifying glass.' }],
          bonus: {
            answer: { evidence: 'touches' },
            steps: [
              { t: 'say', who: 'ada', pose: 'point', text: 'There is something odd about the rows under that number. I am going to come back to them.' },
              { t: 'say', who: 'brad', pose: 'happy', text: 'More rows is good! More is the whole slide!' },
            ],
          },
        },
        {
          text: 'Last quarter it made $410,000, on the same budget.',
          define: {
            word: 'budget',
            steps: [{ t: 'say', who: 'brad', text: 'Budget: the number Finance gives me. I think of it as a suggestion with a signature.' }],
          },
          press: [{ t: 'say', who: 'brad', pose: 'smug', text: 'Same spend, double the return. That is efficiency. I have put it on a slide called "Efficiency".' }],
        },
        {
          text: 'The model changed this month, so now it finally sees search.',
          press: [
            { t: 'say', who: 'hunter_consult', text: 'One channel mapping changed: paid search. I found it while cleaning up after February.' },
            { t: 'say', who: 'hunter_consult', pose: 'sweat', text: 'A mapping moves credit from one channel to another. It does not double anything.' },
          ],
        },
        {
          text: 'Either the new model is a genius or it is broken. Either way, it is attribution.',
          define: {
            word: 'Either way',
            steps: [{ t: 'say', who: 'brad', pose: 'smug', text: 'Either way: I win.' }],
          },
          press: [{ t: 'say', who: 'brad', pose: 'happy', text: 'I have a slide for each. They are the same slide.' }],
        },
      ],
      hints: [
        "Brad's total comes from the attribution report. What does Finance say?",
        "Compare the Q2 total with Finance's Q2 Close.",
        "Present Finance's Q2 Close against statement 1, \"our best quarter ever\".",
      ],
      wrong: [
        { t: 'say', who: 'brad', pose: 'happy', text: 'I do not see a magnifying glass on that.' },
        { t: 'say', who: 'skyler', text: 'Credibility deducted.' },
      ],
      replies: [
        {
          to: 'attrq2',
          steps: [
            { t: 'say', who: 'brad', pose: 'happy', text: 'That is where I got it! Now we have both read it.' },
            { t: 'say', who: 'hunter_consult', pose: 'think', text: 'You are checking my model against my model. It passed. It always does.' },
          ],
        },
        {
          to: 'touches',
          steps: [
            { t: 'say', who: 'brad', pose: 'smug', text: "Rows are Elliot's department. Mine is columns. Tall ones." },
            { t: 'say', who: 'elliot', pose: 'think', text: 'That counts rows, Ada. He did not say anything about rows.' },
          ],
        },
        {
          to: 'adplat',
          steps: [
            { t: 'say', who: 'brad', pose: 'happy', text: '$96,000, both quarters. I stayed inside a budget! Somebody should frame that.' },
            { t: 'say', who: 'skyler', pose: 'think', text: 'That is what the ads cost, Ms. Query. It does not say what they earned.' },
          ],
        },
        {
          to: 'finance',
          steps: [
            { t: 'say', who: 'brad', pose: 'sweat', text: 'That has a signature on it. I do not open things with a signature on them.' },
            { t: 'say', who: 'elliot', pose: 'think', text: 'It is one total, Ada. It does not mention search, or budgets, or the model.' },
          ],
        },
      ],
    },

    { t: 'say', who: 'skyler', text: 'Four hundred and ten thousand dollars does not appear by itself. Ms. Query, where did it come from?' },
    {
      t: 'reconcile',
      who: 'skyler',
      prompt: 'Every paid search click becomes one row in our table. Find two numbers that should agree, and do not.',
      docs: [{ evidence: 'touches' }, { evidence: 'adplat' }],
      answer: ['364,000', '182,000'],
      objection: 'EVERY CLICK, TWICE!',
      onCorrect: [
        { t: 'say', who: 'ada', pose: 'point', text: 'The ad platform counted 182,000 paid search clicks. Our table holds 364,000 paid search rows.' },
        { t: 'say', who: 'ada', text: 'Every click is in the table twice.' },
        { t: 'say', who: 'elliot', pose: 'shock', text: 'Wren again. "Twice? I ran it ONCE." She never uses capitals.' },
        { t: 'say', who: 'skyler', text: 'Then we find out how once became twice. Tonight. Court resumes in the morning.' },
      ],
      hints: [
        'Two systems counted the same clicks. One of them counted more.',
        "Compare the table's rows with the platform's clicks for the same quarter.",
        'Tap 364,000 in the Touches Table Summary and 182,000 in the Ad Platform Report.',
      ],
      wrong: [
        { t: 'say', who: 'elliot', pose: 'think', text: 'Those two are not meant to agree. One row per click: find the rows, and find the clicks.' },
        { t: 'say', who: 'skyler', text: 'Credibility deducted.' },
      ],
    },

    { t: 'scene', spot: 'wrendesk' },
    { t: 'narrate', text: "11 p.m., the data platform floor. Wren's desk: a headlamp, a pager and a cold coffee." },
    { t: 'narrate', text: 'Hunter arrives with a rubber duck in his blazer pocket. Wren has looked after his code for four years. They have never been in the same room, until now.' },
    { t: 'say', who: 'wren_night', spot: 'wrendesk', text: 'Line 212.' },
    { t: 'say', who: 'hunter_consult', spot: 'wrendesk', pose: 'happy', text: 'You are the one resolving my TODOs!' },
    { t: 'say', who: 'wren_night', spot: 'wrendesk', pose: 'think', text: 'You are shorter in person.' },
    { t: 'say', who: 'hunter_consult', spot: 'wrendesk', pose: 'sweat', text: 'You have only ever seen me from the waist up.' },
    { t: 'say', who: 'wren_night', spot: 'wrendesk', pose: 'happy', text: 'I have been reading your comments for four years. Is it true you talk to the duck?' },
    { t: 'say', who: 'hunter_consult', spot: 'wrendesk', text: 'The duck talks to me. I just listen.' },
    { t: 'say', who: 'duck', spot: 'wrendesk', text: '(The duck says nothing.)' },
    { t: 'say', who: 'elliot_night', spot: 'wrendesk', pose: 'smug', text: 'It is cold where the servers live. I dressed for the data.' },
    { t: 'say', who: 'elliot_night', spot: 'wrendesk', pose: 'think', text: 'Three questions. Who ran it, how many times, and is it safe to run again?' },
    { t: 'say', who: 'elliot_night', spot: 'wrendesk', text: 'Nobody goes home until we know.' },

    {
      t: 'investigate',
      leave: 'Go home. Court resumes at nine',
      thorough: [
        { t: 'say', who: 'ada', pose: 'think', text: '(Four stops, one job, and a sticky note that had the answer in 2022.)' },
        { t: 'say', who: 'ada', pose: 'smug', text: '(Nobody on this floor did anything wrong tonight. The job did, twice.)' },
      ],
      leads: [
        { id: 'who', label: 'Who ran the job?' },
        { id: 'times', label: 'How many times did it run?' },
        { id: 'safe', label: 'Is it safe to run again?' },
      ],
      places: [
        {
          id: 'desk',
          name: "Wren's desk",
          spot: 'wrendesk',
          hotspots: [
            {
              id: 'pager', label: 'The pager', x: 27, y: 61,
              steps: [
                { t: 'say', who: 'ada', text: '(Pager log, Monday, July 3: no alerts.)' },
                { t: 'say', who: 'wren_night', text: 'It was quiet all day. I took that as good news.' },
                { t: 'say', who: 'ada', pose: 'think', text: '(Quiet is not the same as fine.)' },
              ],
            },
            {
              id: 'monitor', label: 'The left monitor', x: 42, y: 47,
              steps: [
                { t: 'say', who: 'ada', text: "(backfill_touches.py. Hunter's file, open at line 1.)" },
                { t: 'say', who: 'ada', pose: 'think', text: '("Safe to rerun? Probably." Line 18 inserts. I cannot find a line that deletes.)' },
                { t: 'gain', evidence: 'code', text: '🐍 backfill_touches.py added to your Evidence Drive.' },
              ],
            },
            {
              id: 'alerts', label: 'The right monitor', x: 58, y: 47, needs: 'times',
              steps: [
                { t: 'say', who: 'ada', text: '(#data-alerts. The scroll bar is the size of a crumb.)' },
                { t: 'say', who: 'elliot_night', pose: 'shock', text: 'Monday, 11:31. That is my test. It caught the duplicates six minutes after the retry finished.' },
                { t: 'say', who: 'elliot_night', pose: 'sweat', text: 'As a warning, in a channel with 4,012 unread messages. That one is on me too.' },
                { t: 'gain', evidence: 'alert', text: '🔔 #data-alerts, July 3 added to your Evidence Drive.' },
              ],
            },
          ],
          talks: [
            {
              id: 'wren-ran', label: 'Ask Wren who ran it', lead: 'who',
              steps: [
                { t: 'say', who: 'wren_night', pose: 'sweat', text: 'I started it at 10:02 and went to get lunch.' },
                { t: 'say', who: 'wren_night', pose: 'happy', text: 'When I came back it said "succeeded". I love that word.' },
                { t: 'say', who: 'ada', pose: 'think', text: '(Wren, once, at 10:02. So who ran it the second time?)' },
              ],
            },
            {
              id: 'hunter-2022', label: 'Ask Hunter about 2022',
              steps: [
                { t: 'say', who: 'hunter_consult', text: 'In 2022 I ran that backfill once. One time.' },
                { t: 'say', who: 'hunter_consult', pose: 'think', text: 'Nothing ever retried it, because there was no scheduler. There was me.' },
              ],
            },
            {
              id: 'hunter-safe', label: 'Tell Hunter it is not safe to rerun', lead: 'safe', holds: ['code', 'diagram'],
              steps: [
                { t: 'say', who: 'hunter_consult', pose: 'sweat', text: 'It is safe to rerun. It says so on line 1. Mostly.' },
                {
                  t: 'present',
                  who: 'hunter_consult',
                  prompt: 'Prove it is not safe to rerun. Show me.',
                  answer: { evidence: 'code' },
                  objection: 'NO DELETE!',
                  onCorrect: [
                    { t: 'say', who: 'ada', pose: 'point', text: 'Line 18 inserts, and nothing in the file deletes. It never looks at what is already there.' },
                    { t: 'say', who: 'ada', text: "And on Astrid's whiteboard, touches is the one table with no key. Nothing refuses a duplicate." },
                    { t: 'say', who: 'hunter_consult', pose: 'shock', text: 'So "probably" meant "no".' },
                    { t: 'say', who: 'wren_night', pose: 'think', text: 'It meant "once".' },
                  ],
                  hints: [
                    'A safe rerun replaces what was there. Does this job?',
                    "Read the job's code. What does it do, and what does it never do?",
                    'Present backfill_touches.py.',
                  ],
                  wrong: [{ t: 'say', who: 'hunter_consult', pose: 'sweat', text: 'That is not my code. I would recognize my code. It has comments like "probably".' }],
                  replies: [
                    {
                      to: 'diagram',
                      steps: [
                        { t: 'say', who: 'wren_night', pose: 'think', text: 'That says the table would let a copy in. It does not say his job would send one.' },
                        { t: 'say', who: 'hunter_consult', pose: 'happy', text: 'Thank you. I think.' },
                      ],
                    },
                    {
                      to: 'runlog',
                      steps: [
                        { t: 'say', who: 'hunter_consult', pose: 'sweat', text: 'It says it ran twice. It does not say what is wrong with twice. I like most things twice.' },
                      ],
                    },
                    {
                      to: 'sticky',
                      steps: [
                        { t: 'say', who: 'hunter_consult', pose: 'sweat', text: 'Two question marks. That is a man having a thought. It is not proof of what he did about it.' },
                        { t: 'say', who: 'wren_night', pose: 'happy', text: 'He put a plant on it.' },
                      ],
                    },
                  ],
                },
              ],
            },
          ],
        },
        {
          id: 'scheduler',
          name: 'The scheduler',
          spot: 'scheduler',
          hotspots: [
            {
              id: 'settings', label: 'Job settings', x: 56, y: 56,
              steps: [
                { t: 'say', who: 'ada', text: '(backfill_touches. Timeout: 40 minutes. Retries: 3. Owner: H., 2022.)' },
                { t: 'say', who: 'ada', pose: 'think', text: '(Moved to the scheduler in 2025, with the default settings. Nobody chose three. Three chose itself.)' },
                { t: 'gain', evidence: 'jobsettings', text: '⚙️ Job Settings: backfill_touches added to your Evidence Drive.' },
              ],
            },
            {
              id: 'runlog', label: 'The Run Log', x: 66, y: 41, lead: 'times',
              steps: [
                { t: 'say', who: 'ada', text: '(Monday. 10:02, started by W. Backfill. 10:42, timed out. So that run never finished.)' },
                { t: 'say', who: 'ada', pose: 'shock', text: '(10:47, retry 1 of 3. Started by: scheduler.)' },
                { t: 'gain', evidence: 'runlog', text: '🧾 Run Log: backfill_touches added to your Evidence Drive.' },
                { t: 'say', who: 'ada', pose: 'think', text: '(Twice. Once by a person, and once by a robot being helpful.)' },
              ],
            },
          ],
          talks: [
            {
              id: 'duck', label: 'Ask the duck',
              steps: [
                { t: 'narrate', text: 'Hunter has left the duck on the console, facing the screen.' },
                { t: 'say', who: 'duck', text: '(The duck says nothing. It is looking at the second line of the Run Log.)' },
              ],
            },
          ],
        },
        {
          id: 'whiteboard',
          name: 'The architecture whiteboard',
          spot: 'whiteboard',
          hotspots: [
            {
              id: 'diagram', label: 'The warehouse diagram', x: 70, y: 46,
              steps: [
                { t: 'say', who: 'astrid', text: 'Astrid Schema, data architect. I draw boxes.' },
                { t: 'say', who: 'astrid', pose: 'happy', text: 'Every table here has a key: a column that is never allowed to repeat. Except one.' },
                { t: 'say', who: 'ada', pose: 'think', text: '(touches. "No key, loads faster." 2022.)' },
                { t: 'gain', evidence: 'diagram', text: '🗺️ Warehouse Diagram added to your Evidence Drive.' },
              ],
            },
          ],
          talks: [
            {
              id: 'astrid-box', label: 'Ask Astrid about the dotted box',
              steps: [
                { t: 'say', who: 'astrid', text: 'I drew a box around the touches table in 2025. It means "fix this".' },
                { t: 'say', who: 'astrid', pose: 'think', text: 'Nobody colored it in. A box is only a suggestion until someone colors it in.' },
              ],
            },
          ],
        },
        {
          id: 'olddesk',
          name: "Hunter's old desk",
          spot: 'olddesk',
          hotspots: [
            {
              id: 'sticky', label: 'Under the plant pot', x: 37, y: 59,
              steps: [
                { t: 'say', who: 'ada', text: '(A sticky note, pressed flat under the pot. The handwriting leans the way the comments do.)' },
                { t: 'say', who: 'ada', pose: 'think', text: '("make backfill delete first??" Two question marks. 2022.)' },
                { t: 'gain', evidence: 'sticky', text: '🗒️ Sticky Note, 2022 added to your Evidence Drive.' },
                { t: 'say', who: 'hunter_consult', pose: 'sweat', text: 'I knew I had written that down somewhere.' },
              ],
            },
          ],
          talks: [
            {
              id: 'hunter-fern', label: 'Ask Hunter about the plant',
              steps: [
                { t: 'say', who: 'hunter_consult', text: 'That was my desk. The plant was a cactus.' },
                { t: 'say', who: 'hunter_consult', pose: 'happy', text: 'Someone has been watering it. It is a fern now.' },
              ],
            },
          ],
        },
      ],
    },

    { t: 'say', who: 'elliot_night', spot: 'wrendesk', text: 'Morning, then. Bring the Run Log.' },
    { t: 'say', who: 'hunter_consult', spot: 'wrendesk', pose: 'happy', text: 'I am taking the fern.' },

    { t: 'scene', spot: 'judge' },
    { t: 'narrate', text: 'Friday, 9:00. The War Room. Wren has not slept. Hunter does not consult on Fridays, so he is here as the guardian of a fern.' },
    { t: 'say', who: 'skyler', text: 'Ms. Backfill. Mr. Legacy. The court would like to hear how once became twice.' },

    {
      t: 'cross',
      title: 'I Ran It Once',
      witness: 'wren',
      idle: 'The scheduler has retried three other jobs while you were thinking.',
      statements: [
        {
          text: 'I ran the backfill once, on Monday at 10:02.',
          define: {
            word: 'once',
            steps: [{ t: 'say', who: 'wren', text: 'Once: one time, by me, with my own hands. I counted.' }],
          },
          press: [
            { t: 'say', who: 'wren', text: 'Once. I have the receipt. It is the Run Log.' },
            { t: 'say', who: 'wren', pose: 'think', text: '...It has more lines on it than I remember.' },
          ],
        },
        {
          who: 'hunter_consult',
          text: 'Line 1 of my job says it is safe to rerun. In writing.',
          define: {
            word: 'safe',
            steps: [{ t: 'say', who: 'hunter_consult', pose: 'happy', text: 'Safe: I ran it in 2022 and nothing caught fire.' }],
          },
          press: [{ t: 'say', who: 'hunter_consult', text: 'I wrote it myself, at my old desk, next to a cactus.' }],
          bonus: {
            answer: { evidence: 'code' },
            steps: [
              { t: 'say', who: 'ada', pose: 'point', text: 'The comment says "Safe to rerun? Probably." With a question mark.' },
              { t: 'say', who: 'hunter_consult', pose: 'sweat', text: 'The question mark was doing a lot of work.' },
            ],
          },
        },
        {
          text: 'If it had failed, I would have been paged.',
          press: [
            { t: 'say', who: 'wren', pose: 'think', text: 'The pager was silent. It only pages on errors, and a timeout that retries is not an error.' },
            { t: 'say', who: 'ada', pose: 'think', text: '(So it did time out, and nobody heard about it.)' },
          ],
          bonus: {
            answer: { evidence: 'runlog' },
            steps: [
              { t: 'say', who: 'ada', pose: 'point', text: 'It did fail, once. 10:42, "timed out". Your pager had nothing to say about it.' },
              { t: 'say', who: 'wren', pose: 'shock', text: 'A timeout is not an error? Who decided that? ...I decided that.' },
            ],
          },
        },
        {
          text: 'The log says "succeeded", and every row is there. That part is right.',
          define: {
            word: 'right',
            steps: [{ t: 'say', who: 'wren', pose: 'think', text: 'Right: every row that should be there is there. I did not say how many times.' }],
          },
          press: [{ t: 'say', who: 'wren', pose: 'sweat', text: 'They are all there. Twice. ...That is the problem, is it not.' }],
        },
        {
          who: 'hunter_consult',
          text: 'Besides, nothing reruns by itself.',
          tell: {
            word: 'nothing',
            steps: [
              { t: 'narrate', text: '(In slow motion: on "nothing", Hunter picks at the alpaca fluff on his lapel.)' },
              { t: 'say', who: 'ada', pose: 'think', text: '(A tell. He only touches the fluff when he is not sure.)' },
            ],
          },
          press: [{ t: 'say', who: 'hunter_consult', pose: 'sweat', text: 'A job runs when a person runs it. That is how it worked in 2022.' }],
          contradiction: { evidence: 'runlog' },
          also: [{ evidence: 'jobsettings' }],
          objection: 'THE SCHEDULER RAN IT!',
          onCorrect: [
            { t: 'say', who: 'ada', pose: 'point', text: 'The scheduler does. It allows three retries, and on Monday it used one.' },
            { t: 'say', who: 'ada', text: 'Wren started the job at 10:02. At 10:47 the scheduler started it again, and told nobody.' },
            { t: 'say', who: 'hunter_consult', pose: 'shock', text: 'In 2022 there was no scheduler. There was me. I never retried anything. I just went home.' },
            { t: 'say', who: 'wren', pose: 'sweat', text: 'But my run timed out. It never finished. One finished run should leave one of everything.' },
            
            { t: 'react', emoji: ['🔁', '🤖', '😵'] },
          ],
        },
      ],
      hints: [
        'Wren started it once. Did anything else start it?',
        "The Run Log has two starts on it, and only one has Wren's name.",
        'Present the Run Log (or the Job Settings) against statement 5, "nothing reruns by itself".',
      ],
      wrong: [
        { t: 'say', who: 'hunter_consult', pose: 'sweat', text: 'I am not worried. That job has my initial on it, and I stand by my initial.' },
        { t: 'say', who: 'skyler', text: 'Credibility deducted.' },
      ],
      replies: [
        {
          to: 'alert',
          steps: [
            { t: 'say', who: 'elliot', pose: 'sweat', text: 'That is my warning. It counts the duplicates. It cannot tell you where they came from, and I did ask it.' },
          ],
        },
        {
          to: 'code',
          steps: [
            { t: 'say', who: 'hunter_consult', pose: 'happy', text: 'My code! It inserts. It does not start itself, and it does not page anybody.' },
            { t: 'say', who: 'wren', pose: 'think', text: 'Some mornings it barely starts when I ask.' },
          ],
        },
        {
          to: 'sticky',
          steps: [
            { t: 'say', who: 'hunter_consult', pose: 'sweat', text: 'I wrote that to myself, and I never wrote back.' },
            { t: 'say', who: 'skyler', pose: 'think', text: 'Mr. Legacy asked himself a question in 2022. I cannot rule on a question.' },
          ],
        },
        {
          to: 'touches',
          steps: [
            { t: 'say', who: 'wren', pose: 'sweat', text: '364,000. I know. I have been looking at it all night. It does not say how it got that way.' },
            { t: 'say', who: 'skyler', text: 'Credibility deducted.' },
          ],
        },
      ],
    },

    { t: 'say', who: 'skyler', text: 'Every scheduler retries. A retry should be harmless.' },
    {
      t: 'accuse',
      who: 'skyler',
      prompt: 'The first run never finished, and we still have two of everything. Put Monday morning back together for me, in order.',
      slots: [
        { label: 'The first run stopped', icon: '⏱️', options: ['during step 1, the insert', 'during step 2, the credit', 'when Wren went to lunch'] },
        { label: 'The retry began', icon: '🔁', options: ['at step 1', 'at step 2', 'on an empty table'] },
        { label: 'Its insert', icon: '🧾', options: ['replaced the old rows', 'skipped the old rows', 'added every row again'] },
      ],
      answer: ['during step 2, the credit', 'at step 1', 'added every row again'],
      people: ['when Wren went to lunch'],
      person: [
        { t: 'say', who: 'wren', pose: 'sweat', text: 'I had soup. The soup was nowhere near the warehouse.' },
      ],
      objection: 'IT NEVER DELETES!',
      onCorrect: [
        { t: 'say', who: 'ada', pose: 'point', text: 'The first run put every row in, then ran out of time on the slow part. The retry did not know that. It began again from the top.' },
        {
          t: 'picture', caption: 'The table was set. Then it was set again, from the top.', focus: 18, to: 60,
          alt: 'A long banquet table is already laid. A cheerful brass clockwork butler with a key in its back sets the whole table a second time, one plate on top of another, and glasses begin to fall. Wren and Hunter rush to stop it.',
        },
        { t: 'say', who: 'wren', pose: 'shock', text: 'So nothing went wrong. Three sensible things happened in a row.' },
        { t: 'say', who: 'astrid', text: 'And touches has no key, so nobody at the door said "you are already in here". I drew a box around that door.' },
        { t: 'say', who: 'elliot', pose: 'think', text: 'For the class: a job you can run twice and get the same result is called idempotent.' },
        { t: 'say', who: 'elliot', pose: 'smug', text: 'This one is not. Yet.' },
      ],
      hints: [
        'Two of everything, from a job that never finished. So it must have finished something.',
        'The Run Log says which step the first run was in when it stopped, and where the retry began. For the insert, read line 18 of the job.',
        'The first run stopped during step 2, the credit. The retry began at step 1. Its insert added every row again.',
      ],
      wrong: [
        { t: 'say', who: 'skyler', pose: 'think', text: 'I followed that. At the end of it I still do not have two of everything.' },
        { t: 'say', who: 'skyler', text: 'Credibility deducted.' },
      ],
    },

    { t: 'say', who: 'hunter_consult', pose: 'sweat', text: 'There is more. In 2022 I baked the credit into the table, row by row.' },
    { t: 'say', who: 'astrid', pose: 'shock', text: 'You baked it? Into my table?' },
    { t: 'say', who: 'hunter_consult', text: 'So every rule change needed a backfill. That is why we were rerunning anything at all.' },
    { t: 'say', who: 'astrid', pose: 'happy', text: 'So crediting moves to report time. The model reads the touches when you open the report.' },
    { t: 'say', who: 'astrid', text: 'Change a rule, and history does not get rewritten.' },
    { t: 'say', who: 'skyler', pose: 'happy', text: 'The model is NOT GUILTY. So is Ms. Backfill. So is the scheduler, which did exactly what it was told.' },
    { t: 'say', who: 'ada', pose: 'happy', text: 'With the duplicates removed, paid search is $410,000 and Q2 is $1,640,000. It matches Finance.' },
    { t: 'say', who: 'hunter_consult', pose: 'happy', text: 'I will rewrite the job to replace the date range instead of adding to it.' },
    { t: 'say', who: 'wren', pose: 'smug', text: 'I will add a duplicate check. On line 1.' },
    { t: 'say', who: 'astrid', pose: 'happy', text: 'And I will color in the box: a unique key on touch_id. A third run would fail loudly instead of doubling quietly.' },
    { t: 'say', who: 'elliot', pose: 'sweat', text: 'My test did catch it on Monday, as a warning nobody read. Now it is an error, and it stops the pipeline.' },
    { t: 'say', who: 'brad', pose: 'sweat', text: 'So search did not double. Can I keep the cake?' },
    { t: 'say', who: 'wren', pose: 'happy', text: 'I nominate the retry for the mug. It tried so hard.' },
    { t: 'say', who: 'skyler', text: 'Granted. It may try to take it three times.' },
    {
      t: 'end',
      title: 'Not guilty! (Twice.)',
      text: 'Action items: Replace, do not append (Hunter). A unique key on touch_id (Astrid). Credit at report time (Astrid). Warnings that stop things (Elliot). Read #data-alerts (everyone).',
    },
  ],
};
