import type { Case, ChartView } from '../../engine/types';
import { aiCast as cast } from '../cast';
import { B_SPOTS } from './b1';

/**
 * Series B, Case 3: The Case of the Setup-Fee ARR.
 * The dollar is: recurring, supposedly.
 * Truth: the deck says ARR is $12.4M. $900K of that is a one-time onboarding
 * fee. Marketing renamed "Setup Fee" to "Success Subscription", and the ARR
 * query picks recurring lines with product_name ilike '%subscription%'
 * instead of billing_frequency. $75K of one-time fees in September, times 12.
 * Fix: define ARR on the billing frequency, never on a display name.
 */

function arr(v: ChartView) {
  const recurringOnly = v.include === 'recurring';
  return {
    head: ['Line item', 'Billing frequency', 'September', 'Annualized (x12)'],
    rows: [
      ['Platform subscription', 'Monthly', '$958K', '$11.5M'],
      ['Success Subscription', 'One-time', '$75K', recurringOnly ? 'Not recurring' : '$0.9M'],
      ['ARR', '', '', recurringOnly ? '$11.5M' : '$12.4M'],
    ],
    hi: (recurringOnly ? [[1, 3], [2, 3]] : [[2, 3]]) as [number, number][],
  };
}

export const b3: Case = {
  id: 'setup-fee-arr',
  number: 15,
  label: '3',
  season: 'B',
  set: 'dataroom',
  title: 'The Case of the Setup-Fee ARR',
  tagline: 'ARR is $12.4M, roughly. The "roughly" is doing $900K of work.',
  player: 'ada',
  sidekick: 'hunch',
  spots: B_SPOTS,
  cast,
  evidence: {
    preread: {
      id: 'preread',
      name: "Pre-read: Request 23a, ARR",
      icon: '📎',
      summary: 'Sent the night before. Nobody read it.',
      detail: "DILIGENCE PRE-READ · Request 23a\nFrom: Bea Novak, Vance Capital\n\nTopic: ARR of $12.4M (slide 4).\n\nWhat I will ask:\n1. Which invoice lines recur, and how does the query know?\n2. Was any product renamed this year? (Marketing tends to say \"refreshed\".)\n3. What happens to a one-time fee if you multiply it by twelve?\n\nI have read the billing export. It is longer than this. Please read this.\nP.S. \"Roughly\" is not a unit.",
    },
    deck: {
      id: 'deck',
      name: 'Investor Deck, Slide 4',
      icon: '📊',
      summary: 'The ARR slide. The big one.',
      detail: 'SERIES B DATA ROOM · Slide 4\n\n"ARR: $12.4M"\n\nFootnote: "ARR = September recurring revenue x 12."\nSpeaker note from Lena: "roughly."',
    },
    arr: {
      id: 'arr',
      name: 'ARR Build',
      icon: '🧮',
      summary: 'How September revenue becomes ARR.',
      detail: 'September invoice lines, annualized.\n\nYou can re-cut this table: choose which line items count as recurring.',
      chart: {
        controls: [{ id: 'include', label: 'Annualize', options: [{ id: 'all', label: 'As in the deck' }, { id: 'recurring', label: 'Recurring billing only' }] }],
        table: arr,
        note: (v) => (v.include === 'recurring' ? 'Recurring only: $11.5M. A one-time fee is not multiplied by twelve.' : 'As in the deck: $12.4M. A one-time fee is charged twelve times, on paper.'),
      },
    },
    invoice: {
      id: 'invoice',
      name: 'Fernhill Invoice, September',
      icon: '🧾',
      pic: 'brightwell_invoice',
      summary: 'One customer, two line items.',
      detail: 'INVOICE · Fernhill · September\n\n1. Platform subscription ...... $8,000\n   Billing frequency: MONTHLY\n\n2. Success Subscription ....... $5,000\n   Billing frequency: ONE-TIME\n   SKU: SETUP-FEE-01',
    },
    brief: {
      id: 'brief',
      name: 'Launch Brief: "Success Subscription"',
      icon: '📣',
      summary: "Marketing's rename of the setup fee.",
      detail: 'LAUNCH BRIEF (Marketing)\n\nOld name: "Setup Fee". Tested badly. Sounds like a fee.\nNew name: "Success Subscription". Tested 40% better.\n\nBilling: unchanged. Charged once.\nWho needs to know: Sales, Web.\nFinance: "they go by the SKU, they will be fine."',
    },
    query: {
      id: 'query',
      name: 'arr_monthly.sql',
      icon: '📜',
      summary: 'The query behind the ARR slide.',
      detail: "-- arr_monthly.sql\n\nselect sum(amount) * 12 as arr\nfrom invoice_lines\nwhere month = 'September'\n  and product_name ilike '%subscription%'\n  -- recurring products all have subscription in the name",
    },
    mug: {
      id: 'mug',
      name: 'The Shame Mug',
      icon: '☕',
      summary: 'Clipped to the term sheet.',
      detail: '"World\'s Okayest PM." Chipped.\nCurrently held by NULL, who has not noticed.',
    },
  },
  preread: { evidence: 'preread', minutes: 3 },
  startingEvidence: ['preread', 'deck', 'arr', 'invoice', 'mug'],
  // The question that opens the case, added in 1.15.0.
  added: { script: '28-eh56hj', at: [12, 13] },
  steps: [
    { t: 'scene', spot: 'slack' },
    { t: 'slack', who: 'bea', channel: 'data-room', text: 'Request 23a: I rebuilt ARR from the invoices and got $11.5M. The deck says $12.4M. Please locate $900K by end of day.' },
    { t: 'slack', who: 'lena', channel: 'data-room', text: 'It is roughly $12.4M. Roughly.' },
    { t: 'slack', who: 'odalys', channel: 'data-room', text: 'Per my tape: define "roughly".' },
    { t: 'react', emoji: ['👀', '😬', '💸', '🦆'], by: ['brad', 'lena', 'odalys', 'hunch'] },

    { t: 'scene', spot: 'dataroom' },
    { t: 'narrate', text: 'The Data Room. Day three. Lena Marchetti, CFO, arrives with the term sheet in a baby carrier.' },
    { t: 'say', who: 'observer', text: 'Order. ARR. The R. Does it stand for "robot"?' },
    { t: 'say', who: 'lena', pose: 'smug', text: 'It stands for recurring, Sterling. And it is $12.4 million. Roughly.' },
    { t: 'say', who: 'bea', pose: 'point', text: 'Request 23a. $900,000 of that ARR does not recur. The CFO signed the slide.' },
    { t: 'say', who: 'odalys', pose: 'sweat', text: 'I report to her. I have reported to her for six weeks. I have aged six years.' },
    { t: 'say', who: 'brad', pose: 'happy', text: "Co-counsel here. Great news: I rounded it up to 13 in my slide. You're welcome." },
    { t: 'say', who: 'bea', text: 'On the screen, please, Mr. Upward. I would like to watch it happen.' },
    {
      t: 'chartcrime',
      who: 'bea',
      prompt: 'This slide does not agree with itself. Show me which part of it is making that up.',
      slide: {
        title: 'ARR: $13 MILLION',
        kind: 'bar',
        x: ['Platform', 'Success', 'ARR'],
        y: [11.5, 0.9, 12.4],
        yTo: 16,
        unit: 'M',
        yLabel: 'September x 12 ($M)',
        labels: true,
        arrow: 'up',
        foot: 'Source: ARR Build.',
      },
      answer: 'title',
      crime: 'Rounded up',
      fixed: {
        title: 'ARR IN THE DECK: $12.4M',
        kind: 'bar',
        x: ['Platform', 'Success', 'ARR'],
        y: [11.5, 0.9, 12.4],
        yTo: 16,
        unit: 'M',
        yLabel: 'September x 12 ($M)',
        labels: true,
        foot: 'Source: ARR Build.',
      },
      fixedNote: 'The bars add up to $12.4M. The heading added $600K of its own.',
      objection: 'READ THE HEADING!',
      onCorrect: [
        { t: 'say', who: 'ada', pose: 'point', text: 'The heading. It says $13 million, and the bars under it add up to $12.4 million.' },
        { t: 'say', who: 'brad', pose: 'smug', text: 'I rounded it to the nearest number I would like.' },
        { t: 'say', who: 'lena', pose: 'smug', text: '"Roughly" is mine, darling. Get your own word.' },
        { t: 'say', who: 'bea', text: 'Then we agree what the deck says: $12.4 million. I can find $11.5 million of it.' },
      ],
      hints: [
        'Add up the two parts, and compare them with everything the slide says about the total.',
        'The bars are the numbers from the ARR Build. Something above them is not.',
        'Tap the title: "$13 MILLION" over bars that add up to $12.4M.',
      ],
      wrong: [
        { t: 'say', who: 'bea', text: 'That part ties to the ARR Build. I checked it with a ruler. Look again.' },
        { t: 'say', who: 'observer', text: 'Credibility deducted.' },
      ],
    },
    { t: 'say', who: 'ada', pose: 'think', text: '(Lena rounds. She does not invent. So what told the ARR query that a one-time fee comes back every month?)' },

    {
      t: 'cross',
      title: 'Roughly Twelve Point Four',
      witness: 'lena',
      statements: [
        {
          text: 'The slide says roughly $12.4 million. Roughly meaning exactly, rounded up.',
          define: {
            word: "roughly",
            steps: [
              { t: 'say', who: 'lena', pose: 'smug', text: "Roughly: exactly, rounded up. I have said this. Roughly twice." },
            ],
          },
          press: [
            { t: 'say', who: 'lena', text: 'I round everything up, darling. Numbers, valuations, my age down. It is called confidence.' },
            { t: 'say', who: 'odalys', pose: 'shock', text: 'There is a tape. I can print the tape.' },
          ],
        },
        {
          text: 'And every line we annualized recurs. Platform subscription. Success Subscription. It is right there in the name.',
          define: {
            word: "recurs",
            steps: [
              { t: 'say', who: 'lena', text: "Recurs: happens again. Or sounds like something that would." },
            ],
          },
          contradiction: { evidence: 'invoice' },
          also: [{ evidence: 'arr' }],
          objection: 'CHECK THE FREQUENCY!',
          press: [
            { t: 'say', who: 'lena', pose: 'smug', text: 'Subscription. From the Latin for "they keep paying". I assume.' },
            { t: 'say', who: 'ada', pose: 'think', text: '(A name is not a billing term. What does an actual invoice say next to that line?)' },
          ],
          onCorrect: [
            { t: 'say', who: 'ada', pose: 'point', text: 'On the invoice, Success Subscription has a billing frequency: ONE-TIME. The SKU is still SETUP-FEE-01.' },
            { t: 'say', who: 'ada', text: 'Fernhill paid $5,000 once. The deck has them paying it every month. Forever.' },
            { t: 'say', who: 'lena', pose: 'shock', text: 'One-time? It is called a SUBSCRIPTION. Who names a one-time fee a subscription?!' },
            { t: 'say', who: 'ingrid', pose: 'smug', text: 'I do. It tested forty percent better.' },
            { t: 'react', emoji: ['🔥', '🧾', '👀', '🦆'] },
          ],
        },
        {
          text: 'ARR is September recurring revenue, times twelve. Every finance person on earth agrees on that.',
          pressShout: 'SHOW THE QUERY!',
          press: [
            { t: 'say', who: 'lena', text: 'I do not write queries. I approve them. Elliot has it somewhere.' },
            { t: 'say', who: 'elliot', pose: 'think', text: 'Found it. Read the last line twice, Ada. The comment is doing a lot of hoping.' },
            { t: 'gain', evidence: 'query', text: '📜 arr_monthly.sql added to your Evidence Drive.' },
          ],
        },
      ],
      hints: [
        "Lena's formula is right. Look for the statement about WHICH lines got multiplied by twelve.",
        'She says Success Subscription recurs because of its name. An invoice shows how it is really billed.',
        'Present the Fernhill Invoice against "every line we annualized recurs". Source: line 2, billing frequency.',
      ],
      wrong: [
        { t: 'say', who: 'lena', pose: 'smug', text: 'Roughly wrong, darling. Which is to say: wrong.' },
        { t: 'say', who: 'observer', text: 'That costs you credibility. Rounded up.' },
      ],
      replies: [
        {
          to: 'deck',
          steps: [
            { t: 'say', who: 'lena', pose: 'smug', text: 'I signed that slide, darling. I would sign it again. With a bigger pen.' },
            { t: 'say', who: 'odalys', text: 'It says what she says. I cannot enter that as a difference.' },
          ],
        },
        {
          to: 'query',
          steps: [
            { t: 'say', who: 'lena', pose: 'happy', text: 'It says times twelve. I say times twelve. I have never felt so close to a query.' },
            { t: 'say', who: 'elliot', pose: 'think', text: 'It tells us what to look for, Ada. It does not tell us what came back.' },
          ],
        },
        {
          to: 'invoice',
          steps: [
            { t: 'say', who: 'lena', pose: 'smug', text: 'Fernhill, to the dollar. How quaint. We do not do that here.' },
            { t: 'say', who: 'odalys', pose: 'shock', text: 'We do NOW.' },
            { t: 'say', who: 'observer', pose: 'think', text: 'A fine invoice. It does not disagree with that sentence.' },
          ],
        },
      ],
    },

    { t: 'say', who: 'observer', pose: 'think', text: 'Ms. Halvorsen. You renamed a fee. Was the new name written by AI?' },
    { t: 'say', who: 'ingrid', pose: 'smug', text: 'It was written by me, at 2 AM, in a font I designed. Next question.' },

    {
      t: 'cross',
      title: 'It Tested 40% Better',
      witness: 'ingrid',
      statements: [
        {
          text: 'A name is how the customer feels. The billing system is how the customer pays. I only touched the feeling.',
          press: [
            { t: 'say', who: 'ingrid', pose: 'think', text: 'The name and the billing are orthogonal. I would also like it noted that the pricing page has never looked better.' },
            { t: 'say', who: 'elliot', pose: 'think', text: 'They SHOULD be orthogonal. The query tied them together. That is the whole case, and she said it by accident.' },
          ],
        },
        {
          text: '"Setup Fee" sounds like a fee. "Success Subscription" sounds like success. That is positioning.',
          define: {
            word: "positioning",
            steps: [
              { t: 'say', who: 'ingrid', pose: 'smug', text: "Positioning: what a thing is called, as opposed to what it is. The second part is somebody else's department." },
            ],
          },
          pressShout: 'SHOW THE BRIEF!',
          press: [
            { t: 'say', who: 'ingrid', text: 'Gladly. It is a beautiful brief. There is a mood board.' },
            { t: 'gain', evidence: 'brief', text: '📣 Launch Brief added to your Evidence Drive.' },
            { t: 'say', who: 'priya', pose: 'think', text: 'Situation: a fee. Task: rename it. Action: a mood board. Result: nine hundred thousand dollars of ARR. I need to study this.' },
          ],
          adds: {
            text: 'The rename was never a secret. Everyone who needed to know was told. Finance included.',
            contradiction: { evidence: 'brief' },
            objection: 'READ THE BRIEF!',
            press: [
              { t: 'say', who: 'ingrid', text: 'I told Sales. I told Web. I told the building. I may have hummed it.' },
              { t: 'say', who: 'ada', pose: 'think', text: '(The brief has a "who needs to know" list. Is Finance on it?)' },
            ],
            onCorrect: [
              { t: 'say', who: 'ada', pose: 'point', text: 'The brief lists Sales and Web. For Finance it says: "they go by the SKU, they will be fine."' },
              { t: 'say', who: 'ada', text: 'But the ARR query does not go by the SKU. It keeps every line whose NAME contains the word "subscription".' },
              { t: 'say', who: 'elliot', pose: 'shock', text: 'A business rule living in a display name. Marketing can change ARR with a thesaurus.' },
              { t: 'say', who: 'ingrid', pose: 'shock', text: 'I moved the valuation with a WORD? ...That is the most powerful I have ever been.' },
              { t: 'react', emoji: ['🔥', '📣', '😱', '🦆'] },
            ],
          },
        },
      ],
      hints: [
        'Ingrid is holding something back. Press her about the rename.',
        'She says Finance was told. Her own brief lists who was told.',
        'Present the Launch Brief against "Everyone who needed to know was told. Finance included."',
      ],
      wrong: [
        { t: 'say', who: 'ingrid', pose: 'smug', text: 'No. And the kerning on that evidence is upsetting.' },
        { t: 'say', who: 'observer', text: 'Credibility deducted.' },
      ],
      replies: [
        {
          to: 'invoice',
          steps: [
            { t: 'say', who: 'ingrid', pose: 'smug', text: '"Success Subscription." It is the only line on that page with any ambition.' },
            { t: 'say', who: 'odalys', pose: 'think', text: 'Same fee, same SKU, new name. That is exactly what she told us she did.' },
          ],
        },
        {
          to: 'query',
          steps: [
            { t: 'say', who: 'ingrid', pose: 'think', text: 'I do not read code. I have seen the font it comes in, and I have concerns.' },
            { t: 'say', who: 'elliot', pose: 'sweat', text: 'It shows what we did with her product name. It says nothing against her.' },
          ],
        },
        {
          to: 'arr',
          steps: [
            { t: 'say', who: 'ingrid', text: 'My two words, in a finance table. They deserve more white space.' },
            { t: 'say', who: 'bea', text: 'Ms. Halvorsen did not build that table. She can only be asked about the words.' },
          ],
        },
        {
          to: 'brief',
          steps: [
            { t: 'say', who: 'ingrid', pose: 'happy', text: 'Read it aloud. "Tested 40% better." Again, but with feeling.' },
            { t: 'say', who: 'observer', pose: 'think', text: 'It says what the witness just said, Ms. Query. It only has better pictures.' },
          ],
        },
      ],
    },

    { t: 'if', fix: 'vanishing-signups:checklist', then: [
      { t: 'say', who: 'sam', pose: 'sweat', text: 'We DO have a rename checklist. Since the signups thing. It covers events. Nobody thought a product name was an event.' },
      { t: 'say', who: 'ada', pose: 'think', text: '(A checklist only knows the last mistake. This one is new.)' },
    ], else: [
      { t: 'say', who: 'sam', pose: 'sweat', text: 'We should have a checklist for renames. I said that once. After the signups thing. Then I said other things.' },
    ] },
    { t: 'say', who: 'bea', pose: 'point', text: 'Request 23b. I would like to introduce the ARR build to the September invoices. They have never met.' },
    {
      t: 'reconcile',
      who: 'bea',
      prompt: 'The same fee is in both documents, at two different sizes. Tap it in each.',
      docs: [
        { title: 'ARR Build (as in the deck)', icon: '🧮', text: 'ANNUALIZED, AS IN THE DECK\n\nPlatform subscription ...... $11.5M\nSuccess Subscription ....... $0.9M\n\nARR ........................ $12.4M' },
        { title: 'September subscription lines, all customers', icon: '🧾', text: 'BILLED IN SEPTEMBER\n\nPlatform subscription ...... $958K\n  Billing frequency: MONTHLY\n\nSuccess Subscription ....... $75K\n  Billing frequency: ONE-TIME\n\nBoth lines ................. $1,033K' },
      ],
      answer: ['$0.9M', '$75K'],
      onCorrect: [
        { t: 'say', who: 'ada', pose: 'point', text: 'Billed once: $75K. Carried in ARR: $0.9M. The same fee, counted twelve times.' },
        { t: 'say', who: 'ada', text: 'The platform line is fair. $958K a month really is $11.5M a year. The fee is not a month of anything.' },
        { t: 'say', who: 'lena', pose: 'sweat', text: 'Twelve times. For once I would have preferred to be rounding.' },
        { t: 'say', who: 'bea', pose: 'happy', text: 'Request 23b: closed. That is my $900K.' },
      ],
      hints: [
        'Both documents list the same two products. I like them both equally.',
        'One line is billed monthly, so twelve of it is fair. The other is billed once.',
        'Tap $0.9M on the left and $75K on the right.',
      ],
      wrong: [
        { t: 'say', who: 'bea', text: 'Those two tie out, Ms. Query. Find the pair that does not.' },
        { t: 'say', who: 'observer', text: 'Credibility deducted.' },
      ],
    },

    {
      t: 'present',
      who: 'observer',
      prompt: 'Show me ARR that only annualizes what actually recurs.',
      answer: { evidence: 'arr', view: { include: 'recurring' } },
      objection: 'RE-CUT THE ARR!',
      onCorrect: [
        { t: 'say', who: 'ada', pose: 'point', text: 'Recurring billing only: $11.5 million. Exactly what Bea rebuilt from the invoices.' },
        { t: 'say', who: 'ada', text: 'The $75,000 of setup fees is real money. It counts once, as services revenue.' },
        {
          t: 'picture', caption: 'They paid once. Lena kept the door open every month.', focus: 8, to: 50,
          alt: 'A long street runs through all the seasons, with a bowl on the step of every house. At the first door, in the snow, a small customer puts one gold coin in the bowl. Every other bowl is empty. Lena smiles beside the next door, and Ingrid ties a red ribbon.',
        },
        { t: 'say', who: 'elliot', pose: 'happy', text: 'The rule for the class: define a metric on a field the business cannot rename. Billing frequency. Never the label.' },
        { t: 'say', who: 'lena', pose: 'think', text: '$11.5 million. ...Roughly twelve.' },
        { t: 'say', who: 'odalys', pose: 'point', text: 'ELEVEN POINT FIVE. *prints the tape*' },
        { t: 'say', who: 'bea', pose: 'happy', text: 'Request 23a: closed. The two of you agree with me to the dollar. That almost never happens.' },
        { t: 'react', emoji: ['🎉', '🧮', '🎉', '🦆'] },
      ],
      wrongCut: [{ t: 'say', who: 'bea', text: 'That view still charges a one-time fee twelve times. Change what gets annualized, then present. (No Credibility lost.)' }],
      hints: [
        'The R in ARR is "recurring". One piece of evidence lets you choose what gets multiplied by twelve.',
        'Open the ARR Build and switch "Annualize" to recurring billing only.',
        'Present the ARR Build with "Recurring billing only" selected.',
      ],
      wrong: [{ t: 'say', who: 'observer', text: 'That is not ARR. That is barely an R.' }],
      replies: [
        {
          to: 'deck',
          steps: [
            { t: 'say', who: 'lena', pose: 'sweat', text: 'Not that one. I stopped defending that one a moment ago.' },
            { t: 'say', who: 'observer', text: 'I would like a figure that nobody has written "roughly" under.' },
          ],
        },
        {
          to: 'invoice',
          steps: [
            { t: 'say', who: 'odalys', pose: 'think', text: 'One customer, two lines. I would frame it. But he asked about the whole company.' },
          ],
        },
        {
          to: 'query',
          steps: [
            { t: 'say', who: 'elliot', pose: 'sweat', text: 'If we run that again, we get the same answer again. Faster, maybe.' },
          ],
        },
      ],
    },

    { t: 'say', who: 'observer', pose: 'happy', text: 'Ms. Marchetti is NOT GUILTY of anything but rounding.' },
    { t: 'say', who: 'lena', pose: 'happy', text: 'Roughly innocent. I will take it.' },
    { t: 'say', who: 'sam', pose: 'sweat', text: 'Can a product name hold a mug? I nominate "Success Subscription". It subscribes to things.' },
    { t: 'say', who: 'observer', pose: 'smug', text: 'Granted. One time only.' },
    { t: 'say', who: 'mika', pose: 'sweat', text: 'I typed up that launch brief. The template had no box for Finance. It has one now.' },
    { t: 'say', who: 'brad', pose: 'sweat', text: "(retitles his slide 'Key Wins'. Renames it 'Key Subscription'. Counts it twelve times. Dramatically.)" },
    {
      t: 'end',
      title: 'Reconciled!',
      text: 'Action items: Filter ARR on billing frequency, not the name (Elliot). Add Finance to the launch checklist (Ingrid). Stop saying roughly (Lena). Follow up (nobody).',
      choices: [
        { id: 'filter', label: 'Filter ARR on billing frequency, not the name (Elliot)' },
        { id: 'checklist', label: 'Add Finance to the launch checklist (Ingrid)' },
        { id: 'roughly', label: 'Stop saying roughly (Lena)' },
      ],
    },
  ],
};
