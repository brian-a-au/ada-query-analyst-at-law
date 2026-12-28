import type { Case, ChartView } from '../../engine/types';
import { aiCast as cast } from '../cast';
import { B_SPOTS } from './b1';

/**
 * Series B, Case 8 (finale): The Case of Series_B_FINAL_FINAL.xlsx.
 * The dollar is: the number in the deck.
 * Truth: ARR in the final workbook is $11.74M. The billing export already
 * converts euro contracts to dollars (column "amount", no unit). The workbook
 * multiplies those rows by the exchange rate again. $3.0M of European ARR is
 * shown as $3.24M. True ARR is $11.5M. Ada cannot prove the deck right. She
 * wins by proving exactly how wrong it is, and the round closes on the true
 * number. Fix: put the unit in the column name and convert exactly once.
 */

function trace(v: ChartView) {
  const once = v.fx === 'once';
  return {
    head: ['Step', 'Lindenhof GmbH', 'All euro contracts', 'Total ARR'],
    rows: [
      ['1. Contract (source)', '€100,000', '€2.78M', ''],
      ['2. Billing export, column "amount"', '$108,000', '$3.00M', ''],
      [once ? '3. Workbook: use as is' : '3. Workbook: =amount * 1.08', once ? '$108,000' : '$116,640', once ? '$3.00M' : '$3.24M', ''],
      ['US contracts', '', '$8.50M', ''],
      ['ARR in the deck', '', '', once ? '$11.50M' : '$11.74M'],
    ],
    hi: [[2, 1], [2, 2], [4, 3]] as [number, number][],
  };
}

export const b8: Case = {
  id: 'series-b-final-final',
  number: 20,
  label: '8',
  season: 'B',
  set: 'dataroom',
  mood: 'dusk',
  title: 'The Case of Series_B_FINAL_FINAL.xlsx',
  tagline: 'Every number has come down. One is left. The round closes on it, or does not close.',
  player: 'ada',
  sidekick: 'hunch',
  spots: { ...B_SPOTS, odalys: 'cocounsel', hunch: 'witness' },
  cast,
  evidence: {
    preread: {
      id: 'preread',
      name: "Pre-read: Final Session",
      icon: '📎',
      summary: 'Sent the night before. Nobody read it.',
      detail: "PRE-READ · Final session\nFrom: Bea Novak, Vance Capital\n\nTopic: ARR in Series_B_FINAL_FINAL.xlsx.\n\nThere is one question: is the number in the deck true?\nIf it is not, I need exactly how far off it is, and why.\n\nPlease read this. It is two minutes. It is the last one.\nP.S. I have enjoyed these. Do not tell anyone. It is not in a tab.",
    },
    workbook: {
      id: 'workbook',
      name: 'Series_B_FINAL_FINAL.xlsx',
      icon: '📗',
      summary: 'The workbook behind the ARR slide. 41 rows.',
      detail: 'TAB "ARR" · the investor workbook\n\nA: customer   B: region   C: amount   D: =C * FX (EU rows)\n\nD41: =SUM(D2:D40)  ->  $11.74M\n\nFile history: _v1, _v2, _FINAL, _FINAL_FINAL.\nColumn C has no unit in its name.',
    },
    trace: {
      id: 'trace',
      name: 'Invoice Trace',
      icon: '🧵',
      summary: 'One euro contract, followed from source to deck.',
      detail: 'One contract traced from the signed order to the ARR slide, with the totals for all euro contracts.\n\nYou can re-cut this table: choose what the workbook does with the exported amount.',
      chart: {
        controls: [{ id: 'fx', label: 'Workbook treats "amount" as', options: [{ id: 'twice', label: 'Euros (as built)' }, { id: 'once', label: 'Already dollars' }] }],
        table: trace,
        note: (v) => (v.fx === 'once' ? 'Converted once: €100,000 is $108,000. ARR is $11.50M.' : 'As built: €100,000 becomes $116,640. Converted twice. ARR is $11.74M.'),
      },
    },
    contract: {
      id: 'contract',
      name: 'Lindenhof GmbH Contract',
      icon: '📝',
      summary: 'A signed order from a German customer.',
      detail: 'ORDER FORM · Lindenhof GmbH\n\nAnnual value: €100,000\nCurrency: EUR\n\nSigned. With a pen. Sade has met the dog. (Brezel.)',
    },
    export: {
      id: 'export',
      name: 'Billing Export Spec',
      icon: '📤',
      pic: 'export_spec',
      summary: 'What the billing system sends to finance.',
      detail: 'BILLING EXPORT · column notes\n\ncustomer:          Lindenhof GmbH\ncurrency_original: EUR\namount:            108000\n\nNote: "amount is ALREADY converted to USD at the month-end rate (1.08). Do not convert again."\nNote location: page 6 of a PDF. Not in the column name.',
    },
    mug: {
      id: 'mug',
      name: 'The Shame Mug',
      icon: '☕',
      summary: 'Clipped to the term sheet. Signing is today.',
      detail: '"World\'s Okayest PM." Chipped.\nWhoever holds it at signing is in the closing photo.\nIt has been through a lot this year.',
    },
  },
  preread: { evidence: 'preread', minutes: 2 },
  startingEvidence: ['preread', 'workbook', 'trace', 'mug'],
  // Once, if Ada's Credibility runs out: Hunch gives her laptop its own battery.
  rescue: {
    steps: [
      { t: 'narrate', text: "(Ada's laptop screen dims. 0%. Then a cable slides across the table and clicks into the port.)" },
      { t: 'say', who: 'hunch', pose: 'normal', text: 'Plugging in.' },
      { t: 'narrate', text: "(Hunch's screen face fades to a thin line. The laptop battery climbs: 1%. 20%. More than it has ever had.)" },
      { t: 'say', who: 'hunch', pose: 'sorry', text: 'I could not answer the question. I can do this.' },
      { t: 'say', who: 'ada', pose: 'think', text: '(...Thank you.)' },
      { t: 'say', who: 'hunch', pose: 'sorry', text: 'Ada. Earn this.' },
    ],
  },
  steps: [
    { t: 'scene', spot: 'slack' },
    { t: 'slack', who: 'skyler', channel: 'exec-channel', text: 'whatever the number is. tell them the real one' },
    { t: 'slack', who: 'lena', channel: 'exec-channel', text: 'Understood. No "roughly" this time.' },
    { t: 'slack', who: 'elliot', channel: 'exec-channel', text: 'Then we show our work. All of it.' },
    { t: 'react', emoji: ['👀', '❤️', '👀', '🦆'], by: ['odalys', 'ada', 'tavi', 'hunch'] },
    { t: 'narrate', text: '(It is the first message Skyler has ever sent that was not "why is this number down".)' },

    { t: 'scene', spot: 'dataroom' },
    { t: 'narrate', text: 'The night before. 9:40 PM. The workbook is due at nine. One number in it is still unexplained.' },
    { t: 'say', who: 'ada', pose: 'think', text: '(Bea expected $11.5 million. The workbook says $11.74. Before I cross-examine a spreadsheet, I want to know where it has been.)' },
    {
      t: 'investigate',
      leave: 'Go home. The hearing is at nine',
      thorough: [
        { t: 'say', who: 'ada', pose: 'think', text: '(I have looked at everything on this floor. Three rooms, one number, and nobody here tonight is trying to hide it.)' },
        { t: 'say', who: 'ada', pose: 'smug', text: '(That is new. Usually somebody is.)' },
      ],
      leads: [
        { id: 'ask', label: 'What does Bea need by morning?' },
        { id: 'euro', label: 'Find a contract that is not in dollars' },
        { id: 'source', label: 'Where does column C come from?' },
        { id: 'rate', label: "What is this month's euro rate?" },
      ],
      places: [
        {
          id: 'room',
          name: 'The Data Room',
          spot: 'dataroom',
          hotspots: [
            {
              id: 'screen', label: 'Wall screen', x: 54, y: 36,
              steps: [
                { t: 'say', who: 'ada', text: '(The data room folder. Series_B_v1. _v2. _FINAL. _FINAL_FINAL. Four files. Each one was the last one.)' },
                { t: 'say', who: 'ada', pose: 'think', text: '(Nobody deleted the old ones. Nobody ever does.)' },
              ],
            },
            {
              id: 'boxes', label: "Banker's boxes", x: 27, y: 50, lead: 'euro', needs: 'ask',
              steps: [
                { t: 'say', who: 'ada', text: '(Signed orders, one box per region. The Europe box is the thin one.)' },
                { t: 'say', who: 'ada', pose: 'think', text: '(Lindenhof GmbH. Signed with a pen. Priced in euros.)' },
                { t: 'gain', evidence: 'contract', text: '📝 Lindenhof GmbH Contract added to your Evidence Drive.' },
                { t: 'say', who: 'ada', text: '(If one contract can be followed from this page to the slide, so can the rest.)' },
              ],
            },
            {
              id: 'table', label: 'The long table', x: 50, y: 57,
              steps: [
                { t: 'say', who: 'ada', text: "(Sterling's chair. Bea's request list. Request 99 is circled twice.)" },
                { t: 'say', who: 'ada', pose: 'think', text: '(And one glass of water. Nobody has touched it since Request 12a.)' },
              ],
            },
            {
              id: 'binders', label: 'The binders', x: 10, y: 45,
              steps: [
                { t: 'say', who: 'ada', text: '(Every binder has a label. Bookings. Revenue. ARR. Margin. Runway.)' },
                { t: 'say', who: 'ada', pose: 'think', text: '(Five numbers came down in this room. Each time, the smaller one was the true one.)' },
              ],
            },
            {
              id: 'door', label: 'The door', x: 66, y: 42,
              steps: [{ t: 'say', who: 'ada', text: '(The keypad code is on a sticky note. Tavi found the code in four seconds, wrote it down, and says the note is the real bug.)' }],
            },
          ],
          talks: [
            {
              id: 'bea-ask', label: 'Ask Bea what she needs', lead: 'ask',
              steps: [
                { t: 'say', who: 'bea', text: 'Ms. Query. You are here late. So am I. I do not have a number I believe yet.' },
                { t: 'say', who: 'bea', pose: 'think', text: 'I need one contract, followed from the signature to the slide. To the dollar. If one ties out, I will believe the rest.' },
                { t: 'say', who: 'ada', pose: 'think', text: '(One contract. I should start with one that is not in dollars. That is where numbers change shape.)' },
              ],
            },
            {
              id: 'bea-why', label: 'Ask Bea why she expected $11.5M', needs: 'ask',
              steps: [
                { t: 'say', who: 'bea', text: 'After Request 23a, ARR was $11.5 million. The final workbook says $11.74. Nothing was sold in between. I checked.' },
                { t: 'say', who: 'bea', pose: 'think', text: 'A number that grows while nobody sells anything is not growth, Ms. Query. It is arithmetic.' },
              ],
            },
          ],
        },
        {
          id: 'corner',
          name: "Hunch's Corner",
          spot: 'analyst',
          hotspots: [
            {
              id: 'screens', label: 'The monitors', x: 86, y: 38, lead: 'source',
              steps: [
                { t: 'say', who: 'ada', text: '(The workbook is open on every screen. Tab "ARR". Column C is pasted in from a file called billing_export.csv.)' },
                { t: 'say', who: 'ada', pose: 'think', text: '(So column C is whatever the billing system sends. And its header only says "amount".)' },
              ],
            },
            {
              id: 'rack', label: 'The rack', x: 58, y: 50,
              steps: [{ t: 'say', who: 'ada', text: '(Hunch runs in here. One label says DO NOT UNPLUG. A newer one, in different handwriting, says "ask first".)' }],
            },
            {
              id: 'poster', label: 'The poster', x: 52, y: 27,
              steps: [{ t: 'say', who: 'ada', pose: 'smug', text: '(CONFIDENCE > ACCURACY. Someone has turned the sign around in red pen, and initialled it. E.T-H.)' }],
            },
            {
              id: 'printouts', label: 'A stack of printouts', x: 45, y: 70,
              steps: [{ t: 'say', who: 'ada', text: '(Every version of the workbook, printed and stapled. The staples are the only version control it has.)' }],
            },
          ],
          talks: [
            {
              id: 'hunch-ask', label: 'Ask Hunch who built column D',
              steps: [
                { t: 'say', who: 'hunch', pose: 'happy', text: 'Column D arrived in _v2. No author. The cell comment says "fx!!". Source: the cell comment.' },
                { t: 'say', who: 'hunch', pose: 'think', text: 'I could guess who wrote it. I have stopped guessing. Source: this year.' },
                { t: 'say', who: 'ada', pose: 'think', text: '("fx". Somebody converted something. If I knew the rate, I could check their arithmetic.)' },
              ],
            },
          ],
        },
        {
          id: 'finance',
          name: 'Finance, After Hours',
          spot: 'finance',
          hotspots: [
            {
              id: 'rates', label: 'Rate sheet', x: 71, y: 20, lead: 'rate',
              steps: [
                { t: 'say', who: 'ada', text: '(Month-end exchange rates, pinned to the wall. Euro to dollar: 1.08. Initialled O.R.)' },
                { t: 'say', who: 'ada', pose: 'think', text: '(So €100,000 should come out as $108,000. Anything else has been through a second pair of hands.)' },
              ],
            },
            {
              id: 'tape', label: 'Adding machine', x: 41, y: 44,
              steps: [{ t: 'say', who: 'ada', text: "(Odalys's tape. Every contract, added by hand. The total is circled, then circled again in a different pen.)" }],
            },
            {
              id: 'cabinet', label: 'Filing cabinet', x: 90, y: 48,
              steps: [{ t: 'say', who: 'ada', text: '(A drawer labelled FINAL. A drawer labelled FINAL (REAL). A drawer labelled DO NOT FILE HERE, which is full.)' }],
            },
            {
              id: 'checklist', label: 'Closing checklist', x: 11, y: 36,
              steps: [{ t: 'say', who: 'ada', text: '(The closing checklist. Item one: the number is true. Item two: the mug is in the photo. The mug is laminated to the page.)' }],
            },
          ],
          talks: [
            {
              id: 'odalys-ask', label: 'Ask Odalys about the difference',
              steps: [
                { t: 'say', who: 'odalys', text: 'It is $240,000, Ms. Query. I have run the tape nine times. The difference is not on the tape.' },
                { t: 'say', who: 'odalys', pose: 'think', text: 'Which means it is not in the contracts. It is in something that was done to them afterwards.' },
                { t: 'say', who: 'ada', pose: 'think', text: '(Not in the contracts. In the workbook, then. Tomorrow the workbook can explain itself.)' },
              ],
            },
          ],
        },
      ],
    },

    { t: 'scene', spot: 'dataroom' },
    { t: 'narrate', text: 'The Data Room. Final day. January 15 is six weeks away. The last open request is the biggest number in the deck.' },
    { t: 'say', who: 'observer', text: 'Order. Final request. ARR. I have no AI question today. I only want to know if it is true.' },
    { t: 'say', who: 'bea', text: 'Request 99. The final workbook reports ARR of $11.74 million. After Request 23a, I expected $11.5. I cannot find the difference.' },
    { t: 'say', who: 'odalys', pose: 'point', text: 'Neither can I. So today I prosecute the spreadsheet. With Ms. Query. We are, for once, on the same side.' },
    { t: 'say', who: 'brad', pose: 'think', text: 'Co-counsel. For the record: I have no slide. I just want it to be right.' },
    { t: 'say', who: 'elliot', pose: 'happy', text: 'Brad. That is the correct thing to want. Gold star.' },
    { t: 'say', who: 'skyler', pose: 'think', text: 'Hunch. You have read every cell in that workbook. Is $11.74 million true?' },
    {
      t: 'say',
      who: 'hunch',
      pose: 'glitch',
      error: 'Failed · 22s',
      text: 'unexpected status 404 Not Found: The answer to "is it true" does not exist in this workbook. If the number changed within the last 5 minutes, please wait a moment and try again.',
    },
    { t: 'narrate', text: "(Nobody says anything. Hunch's screen face flickers, then comes back.)" },
    { t: 'say', who: 'ada', pose: 'think', text: '(That is the most honest thing it has said all year.)' },
    { t: 'say', who: 'hunch', pose: 'think', text: 'The workbook cannot speak. I will read its cells aloud, exactly as written. I will not improve them. I have learned.' },
    { t: 'say', who: 'ada', pose: 'think', text: "(I can't win this by proving the deck right. If it's wrong, the win is finding exactly how wrong.)" },

    {
      t: 'cross',
      title: 'The Workbook Testifies',
      witness: 'hunch',
      statements: [
        {
          text: 'Tab "ARR". Cell D41. =SUM(D2:D40). Value: $11.74M. File name: FINAL. Also FINAL_FINAL.',
          define: {
            word: "FINAL",
            steps: [
              { t: 'say', who: 'hunch', pose: 'think', text: "Final: the version before the next version." },
            ],
          },
          press: [
            { t: 'say', who: 'hunch', text: 'There is also a _v7. It asked me to tell you it is the real one. It is not.' },
            { t: 'say', who: 'skyler', pose: 'sweat', text: 'I did not type over anything this time. I have not opened a spreadsheet since cell Q47.' },
          ],
        },
        {
          text: 'Column C. Header: "amount". No unit. No currency. Just... amount.',
          define: {
            word: "amount",
            steps: [
              { t: 'say', who: 'hunch', pose: 'think', text: "Amount: how much. Of what: unknown. I have stopped guessing." },
            ],
          },
          pressShout: 'AMOUNT OF WHAT?!',
          press: [
            { t: 'say', who: 'elliot', pose: 'sweat', text: 'Amount. Of what? Dollars? Euros? Feelings? A number without a unit is a rumour.' },
            { t: 'say', who: 'hunch', pose: 'think', text: 'The billing system documents the column. On page 6 of a PDF. I read all six pages. Source attached.' },
            { t: 'gain', evidence: 'export', text: '📤 Billing Export Spec added to your Evidence Drive.' },
          ],
        },
        {
          text: 'Column D. =C * 1.08, on the European rows. Purpose: converts euros into dollars. Exactly once.',
          contradiction: { evidence: 'export' },
          also: [{ evidence: 'trace' }],
          objection: 'ALREADY CONVERTED!',
          press: [
            { t: 'say', who: 'hunch', text: 'Comment on the cell: "EU amounts are in EUR, convert to USD." Author: unknown. Confidence: high. I recognize the tone.' },
            { t: 'say', who: 'ada', pose: 'think', text: '(It assumes column C is in euros. What does the billing system say it puts in "amount"?)' },
          ],
          onCorrect: [
            { t: 'gain', evidence: 'export', text: '📤 Billing Export Spec added to your Evidence Drive.' },
            { t: 'say', who: 'ada', pose: 'point', text: 'The export spec: "amount is ALREADY converted to USD. Do not convert again." Lindenhof\'s €100,000 arrives as 108,000.' },
            { t: 'say', who: 'ada', text: 'Then column D multiplies it by 1.08 a second time. The same conversion, twice.' },
            { t: 'say', who: 'brad', pose: 'think', text: 'So the two conversions are... not orthogonal?' },
            { t: 'say', who: 'elliot', pose: 'shock', text: 'CORRECT. They are the same thing applied twice. That is the first time you have used that word properly. I am going to sit down.' },
            { t: 'react', emoji: ['🔥', '📤', '😱', '🦆'] },
          ],
        },
      ],
      hints: [
        'The workbook is honest about what it does. One cell is wrong about what it was given. Press the column with no unit.',
        'Column D says it converts euros to dollars exactly once. The Billing Export Spec says what "amount" already is.',
        'Present the Billing Export Spec against "converts euros into dollars. Exactly once."',
      ],
      wrong: [
        { t: 'say', who: 'hunch', pose: 'sorry', text: '#REF! That evidence does not refer to this cell. I am only the messenger.' },
        { t: 'say', who: 'observer', text: 'Credibility deducted. Today of all days.' },
      ],
      replies: [
        {
          to: 'workbook',
          steps: [
            { t: 'say', who: 'hunch', pose: 'think', text: 'That is what I am reading from. It says what I said. I did not improve it.' },
            { t: 'say', who: 'odalys', text: 'I followed along, Ms. Query. Word for word. It was unsettling.' },
          ],
        },
        {
          to: 'contract',
          steps: [
            { t: 'say', who: 'hunch', pose: 'think', text: 'Currency: EUR. That is on the paper. I have only been asked about the cells. Source: the cells.' },
            { t: 'say', who: 'elliot', pose: 'think', text: 'It tells us what the customer signed, Ada. It does not tell us what the workbook was given.' },
          ],
        },
        {
          to: ['trace', 'export'],
          steps: [
            { t: 'say', who: 'hunch', text: 'A good document. I respect it. It does not change what is typed in this cell.' },
            { t: 'say', who: 'odalys', pose: 'think', text: 'The cell says exactly that. I read it over its shoulder.' },
          ],
        },
        {
          to: 'preread',
          steps: [
            { t: 'say', who: 'hunch', pose: 'sorry', text: '"Is the number in the deck true?" I tried that one earlier. It did not go well.' },
            { t: 'say', who: 'observer', text: 'It is the right question, Ms. Query. It is not an answer to it.' },
          ],
        },
      ],
    },

    { t: 'say', who: 'bea', pose: 'think', text: 'Then I need it shown, not said. One contract. From the signature to the slide.' },
    { t: 'say', who: 'observer', text: 'This is the number I sign on. A wrong answer here costs double.' },

    {
      t: 'present',
      who: 'bea',
      prompt: 'Trace one euro contract from source to reported ARR, converted the correct number of times.',
      answer: { evidence: 'trace', view: { fx: 'once' } },
      stakes: 2,
      objection: 'CONVERT ONCE!',
      onCorrect: [
        { t: 'say', who: 'ada', pose: 'point', text: 'Lindenhof GmbH. Signed for €100,000. Exported as $108,000. That is the number. Not $116,640.' },
        { t: 'say', who: 'ada', text: 'Across every euro contract: $3.0 million, not $3.24. Total ARR is $11.5 million.' },
        { t: 'say', who: 'ada', pose: 'think', text: 'The deck is wrong by $240,000. The true number is lower. I am not going to argue for the higher one.' },
        {
          t: 'picture', caption: 'The sugar was already in. The workbook added it again.', focus: 40, to: 90,
          alt: 'In the office kitchen, a small robot and a smiling spreadsheet each hold up an empty sugar spoon, very pleased with themselves. Elliot has just tasted the coffee and clutches his throat. Odalys holds up two fingers.',
        },
        { t: 'say', who: 'odalys', pose: 'happy', text: 'Eleven point five. To the dollar. *prints the tape, hands it to Bea*' },
        { t: 'say', who: 'bea', pose: 'happy', text: 'Request 99: closed. Eight days, eight corrections. Almost all of them went against you, and you volunteered every one.' },
        { t: 'say', who: 'bea', text: 'I audit forty companies a year. The numbers are always wrong. What I am really checking is what happens when someone finds out.' },
        { t: 'say', who: 'elliot', pose: 'happy', text: 'Last lesson. A column called "amount" is a question. Put the unit in the name, convert once, and write the test.' },
        { t: 'react', emoji: ['🎉', '🧵', '🎉', '🦆'] },
      ],
      wrongCut: [{ t: 'say', who: 'odalys', text: 'That is the trace as the workbook built it. Converted twice. Fix the conversion, then present. (No Credibility lost.)' }],
      hints: [
        'One piece of evidence follows a single contract from signature to slide.',
        'Open the Invoice Trace and tell the workbook the amount is already in dollars.',
        'Present the Invoice Trace with "Already dollars" selected.',
      ],
      wrong: [{ t: 'say', who: 'bea', text: 'That is not a trace. I need source to slide.' }],
      replies: [
        {
          to: 'contract',
          steps: [
            { t: 'say', who: 'bea', pose: 'think', text: 'That is the signature. It is a lovely place to start. I need to see where it goes next.' },
          ],
        },
        {
          to: 'export',
          steps: [
            { t: 'say', who: 'odalys', text: 'That is one step, Ms. Query. A sound one. She asked for every step, in order.' },
            { t: 'say', who: 'observer', text: 'Credibility deducted. Twice, as agreed.' },
          ],
        },
        {
          to: 'workbook',
          steps: [
            { t: 'say', who: 'skyler', pose: 'sweat', text: 'That is the end of the story. I have made decisions from the end of the story. I do not recommend it.' },
          ],
        },
      ],
    },

    { t: 'say', who: 'elliot', pose: 'think', text: "Before Sterling decides. Five whys, Ada. For the class, and for the record." },
    { t: 'say', who: 'hunch', pose: 'think', text: "Five Whys. Each answer is one piece of evidence. The fifth one is never a number." },
    {
      t: 'locks',
      style: 'whys',
      who: 'elliot',
      blocks: [
        {
          label: "converted again",
          prompt: "Why was ARR in the deck too high? Show me the step where the number grew.",
          answer: { evidence: 'trace' },
          onCorrect: [
            { t: 'say', who: 'ada', pose: 'point', text: "Because step three multiplies by 1.08 a second time." },
          ],
          hints: ["One piece of evidence follows a contract step by step. Present the Invoice Trace."],
          replies: [
            {
              to: 'workbook',
              steps: [
                { t: 'say', who: 'elliot', pose: 'smug', text: 'That gives me a total. The question says "step". For the class: read the question twice.' },
              ],
            },
          ],
        },
        {
          label: "already dollars",
          prompt: "Why was that step wrong? Show me what the billing system really sends.",
          answer: { evidence: 'export' },
          onCorrect: [
            { t: 'say', who: 'ada', pose: 'point', text: "Because the export says the amount is already in dollars. Do not convert again." },
          ],
          hints: ["What documents the billing column? Present the Billing Export Spec."],
        },
        {
          label: "a fair guess",
          prompt: "Why would anyone convert it anyway? Show me why euros was a reasonable guess.",
          answer: { evidence: 'contract' },
          onCorrect: [
            { t: 'say', who: 'ada', pose: 'point', text: "Because the customer signed in euros. Whoever built column D made a sensible assumption." },
          ],
          hints: ["Where does it say what currency the customer signed in? Present the Lindenhof contract."],
          replies: [
            {
              to: 'export',
              steps: [
                { t: 'say', who: 'elliot', pose: 'think', text: 'That says not to convert it. Anyone who had read that would not have guessed euros. Why did somebody guess euros?' },
              ],
            },
          ],
        },
        {
          label: "no unit",
          prompt: "Why did they have to guess at all? Show me the file they had in front of them, and its header.",
          answer: { evidence: 'workbook' },
          onCorrect: [
            { t: 'say', who: 'ada', pose: 'point', text: "Because column C is called \"amount\". No unit. The truth was on page 6 of a PDF." },
          ],
          hints: ["One file shows the column headers. Present the workbook."],
        },
        {
          label: "we asked who",
          prompt: "Why did it take an investor to find it? Show me what this company reaches for first when a number looks wrong.",
          answer: { evidence: 'mug' },
          onCorrect: [
            { t: 'say', who: 'ada', pose: 'think', text: "Because for a year the first question was \"who\". This week, for the first time, it was \"why\"." },
            { t: 'say', who: 'bea', pose: 'happy', text: "That is the answer I came for. It is not in any of my tabs." },
            { t: 'say', who: 'elliot', pose: 'happy', text: "Root cause. Full marks. I am retiring the red pen." },
          ],
          hints: ["Not a number this time. Present the Shame Mug."],
          replies: [
            {
              to: 'preread',
              steps: [
                { t: 'say', who: 'elliot', pose: 'think', text: 'I wish we reached for that first. Bea, has anybody ever?' },
                { t: 'say', who: 'bea', text: 'It has happened. Once. I wrote down the date.' },
              ],
            },
          ],
        },
      ],
      wrong: [{ t: 'say', who: 'elliot', text: "Not that one. Each why leads to the next. Take your time." }],
    },
    { t: 'say', who: 'bea', pose: 'think', text: 'Before anyone signs: the closing checklist. Three action items came out of this data room. In my experience, none of them were done.' },
    { t: 'if', fix: 'pipeline-almost:remove', then: [
      { t: 'say', who: 'omar', pose: 'happy', text: 'Object: Bookings report. Closed stages: Closed Won. Only. Changed: this quarter. Not temporarily.' },
      { t: 'say', who: 'bea', pose: 'happy', text: 'Removed in the same year it was promised. Noted, with some surprise.' },
    ], else: [
      { t: 'if', fix: 'pipeline-almost:sign', then: [
        { t: 'say', who: 'val', pose: 'happy', text: 'Marlow SIGNED! With a pen! I rang nothing. I wanted to. I held the mallet for an hour.' },
        { t: 'say', who: 'bea', pose: 'happy', text: 'A signature. Then that one is a booking. Noted.' },
      ], else: [
        { t: 'if', fix: 'pipeline-almost:gong', then: [
          { t: 'say', who: 'val', pose: 'happy', text: 'I have not rung the gong for an emoji all week. It is under a cloth. I visit it.' },
          { t: 'say', who: 'bea', text: 'Verbal Commit is still listed as a closed stage. But the room is quieter. Noted.' },
        ], else: [
          { t: 'say', who: 'omar', pose: 'sweat', text: 'Object: Bookings report. Closed stages: Closed Won, Verbal Commit. Status: temporary. Since: last December.' },
          { t: 'say', who: 'bea', text: 'As expected. It goes in the side letter.' },
        ] },
      ] },
    ] },
    { t: 'if', fix: 'setup-fee-arr:filter', then: [
      { t: 'say', who: 'elliot', pose: 'smug', text: 'ARR filters on billing frequency now. I renamed a test product "Subscription Subscription" to check. ARR did not move.' },
    ], else: [
      { t: 'if', fix: 'setup-fee-arr:checklist', then: [
        { t: 'say', who: 'ingrid', pose: 'smug', text: 'Finance is on the launch checklist. Above Legal. Legal is upset. That is positioning.' },
      ], else: [
        { t: 'if', fix: 'setup-fee-arr:roughly', then: [
          { t: 'say', who: 'lena', pose: 'think', text: 'I am down to one "roughly" a day. I am saving today\'s for something that deserves it.' },
        ], else: [
          { t: 'say', who: 'lena', pose: 'sweat', text: 'The ARR filter still reads the product name. We meant to change it. Roughly meant to.' },
        ] },
      ] },
    ] },
    { t: 'if', fix: 'margin-glow-up:tag', then: [
      { t: 'say', who: 'sam', pose: 'happy', text: 'The tag is "prod-region" now, and the mapping has an owner. It is me. It works on my machine AND in the ledger.' },
    ], else: [
      { t: 'if', fix: 'margin-glow-up:queue', then: [
        { t: 'say', who: 'elliot', pose: 'happy', text: 'Untagged costs go to a review queue now. There are four things in it. One of them is a blimp.' },
      ], else: [
        { t: 'if', fix: 'margin-glow-up:escape', then: [
          { t: 'say', who: 'sam', pose: 'happy', text: 'People Ops escaped the escape room! It took a second offsite. That one was filed correctly.' },
        ], else: [
          { t: 'say', who: 'sam', pose: 'sweat', text: 'The tag is still called "offsite". I put a sticky note on the ledger. The note is tagged "offsite".' },
        ] },
      ] },
    ] },
    { t: 'say', who: 'bea', pose: 'think', text: 'Checklist read. I have closed rounds on less. I have also walked away from more.' },
    { t: 'say', who: 'observer', pose: 'think', text: 'So. Bookings, down. Revenue, down. ARR, down twice. Margin, down. Runway... considerably down.' },
    { t: 'say', who: 'skyler', pose: 'sweat', text: 'Sterling, I understand if...' },
    { t: 'say', who: 'observer', pose: 'happy', text: 'I am closing the round. At a lower valuation. On the real numbers. Before January 15.' },
    { t: 'say', who: 'observer', text: 'A smaller true number beats a bigger false one. I can build on 11.5. I could not have built on 12.4.' },
    { t: 'say', who: 'lena', pose: 'happy', text: 'Roughly the best news I have ever had. No. Exactly the best.' },
    { t: 'say', who: 'observer', pose: 'think', text: 'One last question. The analysis this week. The traces, the tests, the sources. Was that AI?' },
    { t: 'say', who: 'hunch', pose: 'happy', text: 'Some of it. I counted rows and cited them. Ada decided what the numbers meant. That is the right split. Source: this year.' },
    { t: 'say', who: 'observer', pose: 'smug', text: 'Which leaves the mug. Whoever holds it at signing is in the closing photo.' },
    { t: 'say', who: 'sam', pose: 'sweat', text: 'Can a column hold a mug? I nominate "amount". It never said what it was.' },
    { t: 'say', who: 'tavi', pose: 'happy', text: 'I renamed it. It is "amount_usd" now. It took four seconds. Why did nobody do that?' },
    { t: 'say', who: 'skyler', pose: 'happy', text: 'Granted. And put the mug in the photo. Front row. It has earned it.' },
    { t: 'say', who: 'priya', pose: 'happy', text: 'Situation: a round. Task: the truth. Action: Ada. Result: closed. I am not even putting it in my promo packet. It is just nice.' },
    { t: 'say', who: 'brad', pose: 'happy', text: "(opens a blank slide. Titles it 'What We Actually Know'. It has one number on it. It is the right one.)" },
    { t: 'say', who: 'ada', pose: 'smug', text: "(Charts don't lie. People read them wrong. And once in a while, people read them right, out loud, when it costs them something.)" },
    {
      t: 'end',
      title: 'Round closed!',
      text: 'Action items: Rename "amount" to "amount_usd" (Tavi, done). Retire FINAL_FINAL.xlsx (Odalys). Frame the closing photo, mug included (Skyler). Follow up (everyone, for once).',
    },
  ],
};
