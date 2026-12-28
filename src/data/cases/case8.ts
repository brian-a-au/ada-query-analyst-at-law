import type { Case, ChartView } from '../../engine/types';
import { cast } from '../cast';

/**
 * Case 8 (finale): The Case of FINAL_v7_REAL_USE_THIS.xlsx.
 * Truth: the board deck's ARR came from cell Q47 of a spreadsheet, not the
 * data pipeline. Every cell in that row is a formula except Q47, which someone
 * typed over with a forecast at 11:58 PM on March 2nd, after unlocking the sheet.
 * That someone is Skyler, the CEO presiding over the tribunal. Skyler also
 * started the Shame Mug tradition.
 */

// Row 47 is "Ending ARR ($K)". Columns N..Q = Dec..Mar.
function sheet(v: ChartView) {
  const formulas = v.mode === 'formulas';
  const head = ['', 'M', 'N  (Dec)', 'O  (Jan)', 'P  (Feb)', 'Q  (Mar)'];
  const rows = formulas
    ? [
        ['45', 'New ARR ($K)', '580', '610', '640', '655'],
        ['46', 'Churned ARR ($K)', '-110', '-120', '-130', '-125'],
        ['47', 'Ending ARR ($K)', '=OPENING+N45+N46', '=N47+O45+O46', '=O47+P45+P46', '12000'],
      ]
    : [
        ['45', 'New ARR ($K)', '580', '610', '640', '655'],
        ['46', 'Churned ARR ($K)', '-110', '-120', '-130', '-125'],
        ['47', 'Ending ARR ($K)', '8,700', '9,190', '9,700', '12,000'],
      ];
  return { head, rows, hi: formulas ? ([[2, 5]] as [number, number][]) : [] };
}

function history(v: ChartView) {
  const head = ['When', 'Who', 'What'];
  if (v.filter === 'q47') {
    return {
      head,
      rows: [
        ['Mar 2, 11:58 PM', 'Skyler Vision', 'Q47: =P47+Q45+Q46  →  12000'],
        ['', '', 'Comment: "make it pop"'],
        ['Jan 9, 2024', 'Hunter Legacy', 'Q47: created as =P47+Q45+Q46'],
      ],
      hi: [[0, 1], [0, 2], [1, 2]] as [number, number][],
    };
  }
  return {
    head,
    rows: [
      ['Mar 2, 11:58 PM', 'Skyler Vision', 'Edited 1 cell'],
      ['Mar 2, 11:57 PM', 'Skyler Vision', 'Unlocked sheet "Board"'],
      ['Feb 28, 9:10 AM', 'Priya Backlog', 'Renamed tab "Board" → "Board (FINAL)"'],
      ['Feb 27, 4:02 PM', 'Brad Upward', 'Changed font to Comic Sans (reverted)'],
      ['Jan 9, 2024', 'Hunter Legacy', 'Locked sheet "Board". Comment: "do NOT type over these"'],
      ['Jan 9, 2024', 'Hunter Legacy', 'Created file'],
    ],
    hi: [] as [number, number][],
  };
}

export const case8: Case = {
  id: 'final-v7',
  number: 8,
  title: 'The Case of FINAL_v7_REAL_USE_THIS.xlsx',
  tagline: 'The board deck number lives in cell Q47. Who typed it?',
  player: 'ada',
  sidekick: 'hunch',
  season: 'A',
  cast,
  evidence: {
    deck: {
      id: 'deck',
      name: 'Board Deck, Slide 4',
      icon: '📊',
      summary: 'The slide the board saw.',
      detail: 'Q1 HIGHLIGHTS 🚀\n\nARR: $12.0M\n(font size 96)\n\nFootnote, font size 6:\nSource: FINAL_v7_REAL_USE_THIS.xlsx, tab "Board", cell Q47',
    },
    billing: {
      id: 'billing',
      name: 'Billing System ARR',
      icon: '💳',
      summary: 'ARR straight from billing, the source of truth.',
      detail: 'Ending ARR, March: $10.23M\n\nPipeline status: ✅ healthy\nLast run: 6:00 AM today\nOwner: data team (Ada)',
    },
    sheet: {
      id: 'sheet',
      name: 'FINAL_v7_REAL_USE_THIS.xlsx',
      icon: '📗',
      summary: 'Tab "Board". The spreadsheet behind the deck.',
      detail: 'Last saved by: Skyler Vision\nAlso in this folder: FINAL_v6.xlsx, FINAL_v7.xlsx, FINAL_v7_REAL.xlsx\n\nYou can switch between cell values and the formulas behind them.',
      chart: {
        controls: [{ id: 'mode', label: 'Show', options: [{ id: 'values', label: 'Values' }, { id: 'formulas', label: 'Formulas' }] }],
        table: sheet,
        note: (v) =>
          v.mode === 'formulas'
            ? 'Every Ending ARR cell is a formula except Q47, which is a typed-in number.'
            : 'March jumps from 9,700 to 12,000. New ARR that month was only 655.',
      },
    },
    history: {
      id: 'history',
      name: 'Version History',
      icon: '🕓',
      pic: 'version_history',
      summary: 'Every change ever made to the spreadsheet.',
      detail: 'From the spreadsheet\'s File → Version history.\n\nYou can filter it to show a single cell.',
      chart: {
        controls: [{ id: 'filter', label: 'Filter', options: [{ id: 'all', label: 'All edits' }, { id: 'q47', label: 'Cell Q47 only' }] }],
        table: history,
        note: (v) => (v.filter === 'q47' ? 'Cell Q47 was overwritten once, at 11:58 PM on March 2nd.' : 'The sheet was unlocked one minute before a single cell changed.'),
      },
    },
    mug: {
      id: 'mug',
      name: 'The Shame Mug',
      icon: '☕',
      summary: 'Tavi is holding it in trust for asdf@asdf.com.',
      detail: '"World\'s Okayest PM." Chipped.\nThere\'s faded writing on the bottom you\'ve never noticed: "Property of S.V., 2014".',
    },
  },
  startingEvidence: ['deck', 'billing', 'mug'],
  steps: [
    { t: 'narrate', text: 'Tuesday, 9:00 AM. The morning after the board meeting.' },
    { t: 'slack', who: 'skyler', channel: 'exec-channel', text: 'the board says our ARR was off by $1.8M. WHO DID THIS' },
    { t: 'slack', who: 'brad', channel: 'exec-channel', text: 'Not me. I only presented it. Presenting is not doing.' },
    { t: 'slack', who: 'sam', channel: 'exec-channel', text: 'The file is called FINAL_v7_REAL_USE_THIS. I would start there.' },
    { t: 'react', emoji: ['😱', '😱', '😬', '🦆'], by: ['priya', 'chip', 'sam', '?'] },

    { t: 'scene', spot: 'overview' },
    { t: 'narrate', text: '12:00 PM. An emergency session of the QBR Tribunal. A board observer is dialed in on Zoom. So far they have only asked about AI.' },
    { t: 'say', who: 'skyler', pose: 'sweat', text: 'Order. ORDER. We told the board ARR was $12.0 million. Billing says $10.2 million. I need a culprit by 12:30.' },
    { t: 'say', who: 'brad', pose: 'point', text: 'The culprit is obvious, Skyler. Numbers come from the data team. The data team is... Ada.' },
    { t: 'say', who: 'ada', pose: 'shock', text: '(Me?!)' },
    { t: 'say', who: 'skyler', pose: 'think', text: 'Then Ada is the accused. Ada, you may defend yourself. If guilty, the Shame Mug is yours.' },
    { t: 'say', who: 'priya', pose: 'happy', text: 'You got this, Ada! You defended me. Now defend you!' },
    { t: 'say', who: 'hunch', pose: 'happy', text: "Don't worry. I've reviewed your entire career. My analysis says you're innocent. Or possibly a duck." },
    { t: 'say', who: 'skyler', pose: 'think', text: 'First, for the record. I read both of those numbers off a sticky note. Show me the documents.' },
    { t: 'say', who: 'hunch', pose: 'happy', text: 'I can put them side by side! Reconcile time. Tap the two numbers that should be one number.' },
    {
      t: 'reconcile',
      who: 'skyler',
      prompt: 'What did we tell the board, and what does billing say? Show me both numbers.',
      docs: [{ evidence: 'deck' }, { evidence: 'billing' }],
      answer: ['$12.0M', '$10.23M'],
      onCorrect: [
        { t: 'say', who: 'ada', pose: 'point', text: 'The slide says $12.0M. Billing says $10.23M. It is one company. It should be one number.' },
        { t: 'say', who: 'skyler', pose: 'sweat', text: 'The board said we were off by 1.8.' },
        { t: 'say', who: 'ada', pose: 'think', text: '(1.77. They rounded. Everybody rounds. Somebody here rounded a great deal.)' },
      ],
      hints: [
        'One of those numbers is in font size 96. That feels important.',
        'Find the ARR on the slide. Then find the ARR in billing.',
        'Tap $12.0M on the Board Deck and $10.23M in Billing System ARR.',
      ],
      wrong: [{ t: 'say', who: 'skyler', pose: 'think', text: 'Those are not the two numbers, Ada. Even I can tell, and I am reading it upside down.' }],
    },

    {
      t: 'cross',
      title: 'The Board Deck',
      witness: 'brad',
      statements: [
        {
          text: 'Slide 4 of the board deck said $12.0 million ARR. Big number. Beautiful number.',
          press: [{ t: 'say', who: 'brad', pose: 'happy', text: 'Font size 96. I made it. The board gasped. In a good way, at first.' }],
        },
        {
          text: "That number came straight from the data team's pipeline. So the pipeline is broken.",
          contradiction: { evidence: 'deck' },
          bonus: {
            answer: { evidence: 'billing' },
            steps: [
              { t: 'say', who: 'ada', pose: 'point', text: 'The pipeline ran at 6:00 this morning. Healthy. It says $10.23M. It has never said $12.0M.' },
              { t: 'say', who: 'brad', pose: 'sweat', text: 'Then who said $12.0M?!' },
              { t: 'say', who: 'ada', pose: 'think', text: '(Good question. A slide usually says where its number came from. Usually in very small letters.)' },
            ],
          },
          objection: 'READ THE FOOTNOTE!',
          press: [
            { t: 'say', who: 'brad', text: 'Where else would a number come from? The number tree?' },
            { t: 'say', who: 'ada', pose: 'think', text: '(The billing pipeline says $10.23M and ran fine this morning. So where did $12.0M come from?)' },
          ],
          onCorrect: [
            { t: 'say', who: 'ada', pose: 'point', text: 'The slide has a footnote. Font size 6. The $12.0M came from a spreadsheet, not the pipeline.' },
            { t: 'say', who: 'ada', text: 'FINAL_v7_REAL_USE_THIS.xlsx. Tab "Board". Cell Q47.' },
            { t: 'say', who: 'brad', pose: 'sweat', text: 'Okay. FINE. Then the SPREADSHEET is broken. And who built the spreadsheet? A data person!' },
            { t: 'gain', evidence: 'sheet', text: '📗 FINAL_v7_REAL_USE_THIS.xlsx added to your Evidence Drive.' },
          ],
        },
        {
          text: "The data team owns every number at this company. That's literally the job.",
          press: [{ t: 'say', who: 'brad', pose: 'smug', text: "I own vibes. Chip owns customers who said things. You own numbers. That's the org chart." }],
        },
      ],
      hints: [
        'Have you tried zooming in? I hear the board did, eventually.',
        "Brad says the number came from the pipeline. Does the slide itself say where the number came from?",
        'Go to statement 2 and present the Board Deck, Slide 4. Check the footnote.',
      ],
      wrong: [
        { t: 'say', who: 'skyler', pose: 'sweat', text: "Ada, the board observer just asked if that's AI. Please focus." },
        { t: 'say', who: 'brad', pose: 'smug', text: "That is evidence, Ada. I respect that. It is just not evidence of anything." },
      ],
      replies: [
        {
          to: 'deck',
          steps: [
            { t: 'say', who: 'brad', pose: 'happy', text: 'My slide! Can everyone see it? Should I make it bigger?' },
            { t: 'say', who: 'skyler', pose: 'sweat', text: 'We all know what it says. Nobody make it bigger.' },
          ],
        },
        {
          to: 'billing',
          steps: [
            { t: 'say', who: 'brad', pose: 'smug', text: '$10.23M. That is also a number. It just does not have any stage presence.' },
            { t: 'say', who: 'skyler', pose: 'sweat', text: 'I saw that one a minute ago, Ada, right next to the other one. It did not relax me then either.' },
          ],
        },
        {
          to: 'mug',
          steps: [
            { t: 'say', who: 'brad', pose: 'happy', text: 'Straight to the mug! No objection, no argument, just the mug! I respect the pace.' },
            { t: 'say', who: 'skyler', pose: 'sweat', text: 'We are not at the mug yet, Ada. Put it down. Gently. It is older than it looks.' },
          ],
        },
      ],
    },

    { t: 'say', who: 'brad', pose: 'point', text: 'You know what? I call the accused! Ada Query, to the stand! With the spreadsheet!' },
    { t: 'say', who: 'skyler', pose: 'think', text: 'Can he do that?' },
    { t: 'say', who: 'priya', pose: 'sweat', text: 'Situation: he just did.' },
    { t: 'say', who: 'hunch', pose: 'happy', text: 'New trick! You are the witness now. Open the spreadsheet in your drive. Then pick the answer that fits it, and everything you have said today.' },
    {
      t: 'testify',
      who: 'brad',
      title: 'The Accused',
      record: [
        'The slide says $12.0M. Billing says $10.23M. It is one company. It should be one number.',
        'The $12.0M came from a spreadsheet, not the pipeline.',
        'FINAL_v7_REAL_USE_THIS.xlsx. Tab "Board". Cell Q47.',
      ],
      questions: [
        {
          ask: 'March was a monster month. Admit it! How much new ARR did we add?',
          answers: [
            { text: '$2.3M. The total jumped by that much.', steps: [{ t: 'say', who: 'brad', pose: 'shock', text: 'Row 45 says 655! I can read a row, Ada! ...Wait. Then what jumped?' }] },
            { text: '$655K. February was $640K.', ok: true, steps: [{ t: 'say', who: 'brad', pose: 'sweat', text: 'That is... a medium month. Strike "monster".' }] },
            { text: '$12.0M. All of it.', steps: [{ t: 'say', who: 'brad', pose: 'point', text: 'We had customers BEFORE March! I have met some! They were lovely!' }] },
          ],
          hints: ['Bigger months have bigger fonts. Check the font.', 'The spreadsheet has a row called New ARR. The numbers are in thousands. Read across to March.', 'Row 45, column Q: 655. Answer "$655K. February was $640K."'],
        },
        {
          ask: 'Then do the math. Out loud. February ended at $9.7M. Where should March end?',
          answers: [
            { text: '$12.0M, if you round up.', steps: [{ t: 'say', who: 'brad', pose: 'point', text: 'Nobody rounds up that hard! I round up for a LIVING!' }] },
            { text: '$10.36M. February, plus everything new.', steps: [{ t: 'say', who: 'brad', pose: 'point', text: 'You forgot the people who left! There is a whole row of them! It is the sad row!' }] },
            { text: '$10.23M. Add what is new, take away what churned.', ok: true, steps: [{ t: 'say', who: 'brad', pose: 'shock', text: 'But that is what BILLING says! Why does my evidence agree with you?!' }, { t: 'say', who: 'hunch', pose: 'smug', text: 'Two ways to the same number. I would have used three, and got four.' }] },
          ],
          hints: ['Round it to a duck.', 'Start with 9,700. Add the New ARR for March. Then look at the row under it, the one with minus signs.', '9,700 + 655 - 125 = 10,230. Answer "$10.23M. Add what is new, take away what churned."'],
        },
        {
          ask: 'FINE. The rows are fine. But it is YOUR spreadsheet. The data team made it wrong. Admit it!',
          answers: [
            { text: 'Yes. Every number here is mine.', steps: [{ t: 'say', who: 'brad', pose: 'sweat', text: 'You just said this one is not from your pipeline! You cannot confess to things that are not true! It ruins my slide!' }] },
            { text: 'Nobody touched it. Files just change.', steps: [{ t: 'say', who: 'brad', pose: 'point', text: 'It has a "Last saved by" line! Ghosts do not SAVE, Ada!' }] },
            { text: 'No. The file says who saved it last. It was not me.', ok: true, steps: [{ t: 'say', who: 'skyler', pose: 'sweat', text: 'We do not need to read file properties out loud. The witness may step down. Quickly.' }] },
          ],
          hints: ['Say it was the duck. The duck has no lawyer.', 'Look at the text above the table. A file remembers who saved it.', 'The spreadsheet has a "Last saved by" line, and the name on it is not Ada. Say so.'],
        },
      ],
      wrong: [{ t: 'say', who: 'skyler', pose: 'think', text: "On the stand, too. I'm docking your credibility." }],
    },

    { t: 'say', who: 'skyler', pose: 'think', text: "So the rows are right and the total is wrong. How? I don't have time to read a spreadsheet. Nobody does. I suspect that is how we got here." },
    { t: 'say', who: 'hunch', pose: 'happy', text: 'Spreadsheets can be re-cut too! Every cell has a value, and sometimes a formula behind it.' },

    {
      t: 'present',
      who: 'skyler',
      prompt: "Show me exactly what's wrong with that spreadsheet.",
      answer: { evidence: 'sheet', view: { mode: 'formulas' } },
      objection: 'SHOW FORMULAS!',
      onCorrect: [
        { t: 'say', who: 'ada', pose: 'point', text: 'Every Ending ARR cell is a formula: last month, plus new ARR, minus churn. Every cell except one.' },
        { t: 'say', who: 'ada', text: 'Q47 is just the number 12000, typed in by hand. It never looked at the rows above it.' },
        { t: 'say', who: 'brad', pose: 'shock', text: 'Someone typed over a FORMULA?! Who does that?!' },
        { t: 'say', who: 'brad', pose: 'point', text: 'Wait. I know who built this sheet. Hunter Legacy! And he left us a Loom!' },
        { t: 'say', who: 'sam', pose: 'sweat', text: "I'll queue it up. I also pulled the file's version history, in case it helps. It's very long. Mostly Brad changing fonts." },
        { t: 'gain', evidence: 'history', text: '🕓 Version History added to your Evidence Drive.' },
      ],
      wrongCut: [
        { t: 'say', who: 'hunch', pose: 'think', text: "Right spreadsheet! But you're showing values. Show what's BEHIND the cells. (No Credibility lost.)" },
      ],
      hints: [
        'Spreadsheets are just databases that went to art school.',
        'A cell can show a number while hiding how it got there. Can you see the formulas?',
        'Open FINAL_v7_REAL_USE_THIS.xlsx, set "Show" to "Formulas", then present.',
      ],
      wrong: [{ t: 'say', who: 'skyler', text: "That's not the spreadsheet, Ada. I'm begging you." }],
      replies: [
        {
          to: 'deck',
          steps: [
            { t: 'say', who: 'skyler', pose: 'sweat', text: 'The slide only repeated what it was told, Ada. So did I, in front of the whole board.' },
          ],
        },
        {
          to: 'billing',
          steps: [
            { t: 'say', who: 'skyler', pose: 'think', text: 'That is what the total should have been. I asked what happened to the total we have.' },
            { t: 'say', who: 'brad', pose: 'point', text: 'And show me WHERE! I need somewhere to point!' },
          ],
        },
      ],
    },

    { t: 'narrate', text: 'Sam wheels a laptop onto the witness stand. A Loom recording, dated January 2024, begins to play.' },

    {
      t: 'cross',
      title: 'A Message from Hunter',
      witness: 'hunter',
      statements: [
        {
          text: "Hey team! Hunter here. If you're watching this, I've moved on. Alpaca farm. Very happy. Hi!",
          press: [
            { t: 'say', who: 'hunter', pose: 'happy', text: '(The Loom keeps playing. Hunter waves at an alpaca off-screen.)' },
            { t: 'say', who: 'ada', pose: 'think', text: "(You can't press a recording. But you can listen very carefully.)" },
          ],
        },
        {
          text: 'I built every Ending ARR cell in the Board tab as a formula. Last month, plus new, minus churn.',
          press: [{ t: 'say', who: 'hunter', pose: 'smug', text: '(The Loom keeps playing. Hunter points proudly at a cell. The cell is Q47.)' }],
          adds: {
            text: 'And I locked the sheet. So nobody can ever type over a formula. Totally safe forever.',
            contradiction: { evidence: 'history', view: { filter: 'all' } },
            // The one-cell history and the formula view both show a formula that was typed over.
            also: [{ evidence: 'history', view: { filter: 'q47' } }, { evidence: 'sheet', view: { mode: 'formulas' } }],
            objection: 'OBJECTION!',
            press: [
              { t: 'say', who: 'hunter', pose: 'happy', text: '(The Loom keeps playing. Hunter knocks on his desk for luck. It is a folding table.)' },
              { t: 'say', who: 'ada', pose: 'think', text: '("Totally safe forever." Famous last words. Does the version history agree?)' },
            ],
            onCorrect: [
              { t: 'say', who: 'ada', pose: 'point', text: "The sheet didn't stay locked. On March 2nd at 11:57 PM, someone unlocked it." },
              { t: 'say', who: 'ada', text: 'One minute later, at 11:58 PM, exactly one cell was edited.' },
              { t: 'say', who: 'brad', pose: 'shock', text: 'Who is editing board decks at MIDNIGHT?! Who even has the password?!' },
              { t: 'narrate', text: '(Slowly, the entire room turns to look at the bench.)' },
              { t: 'say', who: 'skyler', pose: 'sweat', text: "...Let's not get distracted by who. Who is a very small detail." },
            ],
          },
        },
        {
          text: "So if a number's ever wrong, blame the formulas! Okay. Bye. Feed the alpacas.",
          bonus: {
            answer: { evidence: 'sheet', view: { mode: 'formulas' } },
            steps: [
              { t: 'say', who: 'ada', pose: 'point', text: 'The only wrong number in this sheet is the one with no formula left.' },
              { t: 'say', who: 'hunter', pose: 'happy', text: '(The Loom keeps playing. Hunter nods. He is nodding at an alpaca.)' },
            ],
          },
          press: [{ t: 'say', who: 'hunter', pose: 'happy', text: '(The Loom ends. It suggests you watch "Hunter explains LEFT JOINs (38 min)" next.)' }],
        },
      ],
      hints: [
        "I've watched this Loom 400 times. Hunter's alpaca is named Primary Key.",
        'Hunter says the sheet is locked forever. Does the Version History agree? Look at all the edits.',
        'Open the Version History with "All edits", and present it on statement 3.',
      ],
      wrong: [
        { t: 'say', who: 'skyler', pose: 'sweat', text: "Ada, that's a recording. You can't argue with a recording. Please present something relevant." },
        { t: 'say', who: 'hunter', pose: 'happy', text: '(The Loom keeps playing. Hunter gives a thumbs up to nobody in particular.)' },
      ],
      replies: [
        {
          to: 'sheet',
          steps: [
            { t: 'say', who: 'hunter', pose: 'happy', text: '(The Loom keeps playing. Hunter scrolls through that very tab and whispers "beautiful".)' },
            { t: 'say', who: 'skyler', pose: 'sweat', text: 'He recorded this in 2024, Ada. He can only tell you how he left it.' },
          ],
        },
        {
          to: 'billing',
          steps: [
            { t: 'say', who: 'hunter', pose: 'smug', text: '(The Loom keeps playing. Hunter does not mention billing. He is showing his keyboard to an alpaca.)' },
            { t: 'say', who: 'skyler', pose: 'think', text: 'Billing is right. We all agree that billing is right. He has not said one word about billing.' },
          ],
        },
        {
          to: 'deck',
          steps: [
            { t: 'say', who: 'skyler', pose: 'sweat', text: 'That slide did not exist when he recorded this, Ada. Look at him. He has no idea.' },
          ],
        },
        {
          to: 'history',
          steps: [
            { t: 'say', who: 'hunter', pose: 'happy', text: '(The Loom keeps playing. Hunter is not worried about any of this.)' },
            { t: 'say', who: 'skyler', pose: 'think', text: 'His name is in it, Ada. Nobody is disputing that he worked here. Docked.' },
          ],
        },
      ],
    },

    { t: 'say', who: 'brad', pose: 'point', text: 'Somebody made me present that number, Ada! In font size 96! I want to know WHO!' },
    { t: 'say', who: 'hunch', pose: 'think', text: 'Last re-cut. The version history can show the edits to a single cell.' },

    {
      t: 'present',
      who: 'brad',
      prompt: 'Show me exactly who typed the number into cell Q47!',
      answer: { evidence: 'history', view: { filter: 'q47' } },
      stakes: 2,
      objection: 'CELL Q47!',
      onCorrect: [
        { t: 'say', who: 'ada', pose: 'point', text: 'March 2nd, 11:58 PM. Cell Q47: formula replaced with 12000. Edited by... Skyler Vision.' },
        { t: 'say', who: 'ada', text: 'With a comment: "make it pop".' },
        { t: 'say', who: 'skyler', pose: 'shock', text: 'NNNNGH!' },
        { t: 'react', emoji: ['😱', '😱', '🔥', '😱', '🦆'] },
        {
          t: 'picture', caption: 'The judge did it, in the boardroom, with the keyboard.', focus: 10, to: 70,
          alt: 'A dark boardroom at night. Ada shines a flashlight on Skyler, who stands on a chair in his socks, caught with a bicycle pump. Its hose blows up one golden cell of the giant spreadsheet on the wall until it bulges like a balloon.',
        },
        { t: 'say', who: 'skyler', pose: 'sweat', text: 'It was midnight. The number in that cell looked small on the big screen. I typed in the forecast. I was going to change it back!' },
        { t: 'say', who: 'skyler', pose: 'sweat', text: 'I just... forgot. Because I never read the pre-read. Even my own.' },
        { t: 'say', who: 'hunch', pose: 'smug', text: "I'd like it noted that March 2nd was a Tuesday. I SAID TUESDAY." },
        { t: 'say', who: 'ada', pose: 'happy', text: '...You did say Tuesday.' },
      ],
      wrongCut: [
        { t: 'say', who: 'hunch', pose: 'think', text: "Right history! But that view only says \"Edited 1 cell\". Filter it to cell Q47 to see the change. (No Credibility lost.)" },
      ],
      hints: [
        "It was the butler. We don't have a butler. Keep looking.",
        'The full history only says "Edited 1 cell". Can you filter the history to just cell Q47?',
        'Open the Version History, set "Filter" to "Cell Q47 only", then present.',
      ],
      wrong: [{ t: 'say', who: 'brad', pose: 'smug', text: "That's not a name, Ada! I want a NAME!" }],
      replies: [
        {
          to: 'sheet',
          steps: [
            { t: 'say', who: 'brad', pose: 'point', text: '"Last saved by" is only whoever closed the window! I want whoever did the TYPING!' },
            { t: 'say', who: 'skyler', pose: 'sweat', text: 'Exactly. People save things all the time. It is a very normal thing to do.' },
          ],
        },
        {
          to: 'deck',
          steps: [
            { t: 'say', who: 'brad', pose: 'shock', text: 'That is MINE! I typed the SLIDE! I did not type the CELL! Do not turn this around!' },
          ],
        },
        {
          to: 'billing',
          steps: [
            { t: 'say', who: 'brad', pose: 'sweat', text: 'Billing did not do it! Billing is the only one of us who got it right!' },
          ],
        },
      ],
    },

    { t: 'say', who: 'skyler', pose: 'think', text: 'This tribunal finds Ada Query... NOT GUILTY. And finds the presiding CEO... extremely guilty.' },
    { t: 'say', who: 'priya', pose: 'happy', text: 'ADA! Situation: doomed. Task: impossible. Action: charts. Result: NOT GUILTY! This is going straight into my promo packet.' },
    { t: 'say', who: 'skyler', pose: 'sweat', text: 'And since we are confessing things. The Shame Mug. "World\'s Okayest PM." It was mine. I was a PM in 2014.' },
    { t: 'say', who: 'brad', pose: 'shock', text: 'YOU STARTED THE MUG?!' },
    { t: 'say', who: 'skyler', pose: 'happy', text: 'Tavi, hand it over. One quarter. I will drink my oat milk from it with dignity.' },
    { t: 'say', who: 'tavi', pose: 'happy', text: 'Finally. It was really heavy for a mug.' },
    { t: 'say', who: 'chip', pose: 'happy', text: 'I had a customer who said this would happen.' },
    { t: 'say', who: 'elliot', pose: 'think', text: "Before anyone goes home. One exercise. Five whys, Ada. We do not stop at the first cause. We stop at the last one." },
    { t: 'say', who: 'hunch', pose: 'think', text: "Five Whys. Each answer is one piece of evidence. The fifth one is never a number." },
    {
      t: 'locks',
      style: 'whys',
      who: 'elliot',
      blocks: [
        {
          label: "the slide",
          prompt: "Why did the board see the wrong number? Show me what they were shown.",
          answer: { evidence: 'deck' },
          onCorrect: [
            { t: 'say', who: 'ada', pose: 'point', text: "Because the deck said so. The slide is where the wrong number met the board." },
          ],
          hints: ["What did the board actually look at? Present the deck."],
          replies: [
            {
              to: 'billing',
              steps: [
                { t: 'say', who: 'elliot', pose: 'think', text: 'The board never saw that one, Ada. That is rather the trouble.' },
              ],
            },
          ],
        },
        {
          label: "the spreadsheet",
          prompt: "Why was the slide wrong? Open the file its number came from.",
          answer: { evidence: 'sheet' },
          onCorrect: [
            { t: 'say', who: 'ada', pose: 'point', text: "Because the slide copies the spreadsheet. FINAL_v7_REAL_USE_THIS." },
          ],
          hints: ["The slide gets its number from a file. Present the spreadsheet."],
        },
        {
          label: "a typed-over cell",
          prompt: "Why was the spreadsheet wrong? Show me what changed it.",
          answer: { evidence: 'history' },
          onCorrect: [
            { t: 'say', who: 'ada', pose: 'point', text: "Because cell Q47 was typed over at 11:58 PM. A formula became a number." },
          ],
          hints: ["Something records every change to the spreadsheet. Present the Version History."],
          replies: [
            {
              to: 'sheet',
              steps: [
                { t: 'say', who: 'elliot', pose: 'think', text: 'That is how the cell looks now. It does not remember what it used to be. I asked what happened to it.' },
              ],
            },
          ],
        },
        {
          label: "nobody compared",
          prompt: "Why did nobody notice? Show me the number it should have matched.",
          answer: { evidence: 'billing' },
          onCorrect: [
            { t: 'say', who: 'ada', pose: 'point', text: "Because nobody compared it with billing. The source of truth was one tab away." },
          ],
          hints: ["One piece of evidence is the source of truth for ARR. Present it."],
        },
        {
          label: "we asked who",
          prompt: "Why did it take a tribunal to find out? Show me the first thing this company reaches for when a number looks wrong.",
          answer: { evidence: 'mug' },
          onCorrect: [
            { t: 'say', who: 'ada', pose: 'think', text: "Because the first question here is always \"who\". The mug is what we ask instead of \"why\"." },
            { t: 'say', who: 'skyler', pose: 'sweat', text: "...That one is mine. In several senses." },
            { t: 'say', who: 'elliot', pose: 'happy', text: "That is the root cause. Full marks. Class dismissed." },
          ],
          hints: ["Not a number this time. What does this company reach for first? Present the Shame Mug."],
          replies: [
            {
              to: 'history',
              steps: [
                { t: 'say', who: 'elliot', pose: 'smug', text: 'That is how we found out. I asked why finding out took a gavel, a Loom and most of lunch.' },
              ],
            },
          ],
        },
      ],
      wrong: [{ t: 'say', who: 'elliot', text: "Not that one. Think about the chain, Ada. Each why leads to the next." }],
    },
    { t: 'say', who: 'brad', pose: 'sweat', text: "(saves his slide as Key_Learnings_FINAL_v8_actual_USE_THIS_ONE. Dramatically.)" },
    { t: 'say', who: 'ada', pose: 'smug', text: "(Charts don't lie. People read them wrong. And sometimes, people type over them at midnight.)" },
    {
      t: 'end',
      title: 'Case closed!',
      text: 'Action items: Lock the sheet again (Ada). Never edit at midnight (Skyler). Use the pipeline, not FINAL_v7 (everyone). Follow up (nobody).\n\nThanks for playing Ada Query: Analyst at Law. Next season: Series AI.',
    },
  ],
};
