import type { Case, ChartView } from '../../engine/types';
import { aiCast as cast } from '../cast';
import { B_SPOTS } from './b1';

/**
 * Series B, Case 7: The Case of the Runway That Looked Longer.
 * The dollar is: cash, and how long it lasts.
 * Truth: the forecast says 11 months of runway: $6.6M in the bank, $600K of
 * expenses a month. $150K of that monthly expense is a three-year cloud
 * commitment, $5.4M, which is paid 100% upfront on January 15. The model
 * assumes every expense leaves the bank in the month it is expensed. In cash
 * terms the company runs out in March. Fix: forecast runway on cash, with
 * payment dates. This is the low point of the season: the round has to close.
 */

function runway(v: ChartView) {
  const cash = v.basis === 'cash';
  const rows = cash
    ? [['December', '$6.60M'], ['January (cloud commitment paid Jan 15)', '$0.75M'], ['February', '$0.30M'], ['March', 'OUT OF CASH'], ['Runway', '3 months']]
    : [['December', '$6.60M'], ['January', '$6.00M'], ['February', '$5.40M'], ['March', '$4.80M'], ['...and so on, $0.60M a month', ''], ['Runway', '11 months']];
  return { head: ['Month', 'Cash in the bank'], rows, hi: (cash ? [[1, 1], [3, 1], [4, 1]] : [[5, 1]]) as [number, number][] };
}

export const b7: Case = {
  id: 'runway-longer',
  number: 19,
  label: '7',
  season: 'B',
  set: 'dataroom',
  mood: 'dusk',
  title: 'The Case of the Runway That Looked Longer',
  tagline: 'Eleven months of runway. The model has a tab called "assumptions". Nobody has opened it.',
  player: 'ada',
  sidekick: 'hunch',
  spots: { ...B_SPOTS, brad_coat: 'cocounsel' },
  cast,
  evidence: {
    preread: {
      id: 'preread',
      name: "Pre-read: Request 60a, Runway",
      icon: '📎',
      summary: 'Sent the night before. Nobody read it.',
      detail: "DILIGENCE PRE-READ · Request 60a\nFrom: Bea Novak, Vance Capital\n\nTopic: \"eleven months of runway\" (slide 14).\n\nNew in the data room this week:\n· Bank statement: $6.6M\n· Forecast model, fourteen tabs (all green)\n· Nimbus Cloud order form: three years, $5.4M. Payment terms: 100% upfront, due January 15.\n\nWhat I will ask:\n1. Is the runway in cash or in expenses?\n2. When does the cloud commitment leave the bank?\n\nEstimated reading time: 6 min. The order form is one line. It is the line.",
    },
    deck: {
      id: 'deck',
      name: 'Investor Deck, Slide 14',
      icon: '📊',
      summary: 'Cash and runway.',
      detail: 'SERIES B DATA ROOM · Slide 14\n\n"Cash: $6.6M. Monthly burn: $0.6M. Runway: 11 months."\n\n"We are raising from a position of strength."',
    },
    runway: {
      id: 'runway',
      name: 'Runway Forecast',
      icon: '🛫',
      summary: "Kofi's model: cash in the bank, month by month.",
      detail: 'Cash forecast from the operating model.\n\nYou can re-cut this table: count each cost when it is expensed, or when the cash actually leaves.',
      chart: {
        controls: [{ id: 'basis', label: 'Count costs when', options: [{ id: 'accrual', label: 'Expensed (model default)' }, { id: 'cash', label: 'Cash is paid' }] }],
        table: runway,
        note: (v) => (v.basis === 'cash' ? 'On cash: the plane runs out of tarmac in March.' : 'As expensed: a long, smooth runway. Eleven months.'),
      },
    },
    po: {
      id: 'po',
      name: 'Nimbus Cloud Commitment',
      icon: '☁️',
      pic: 'nimbus_commitment',
      summary: 'The three-year cloud deal. 45% off.',
      detail: 'NIMBUS CLOUD · 3-YEAR COMMITMENT\n\nTotal: $5,400,000 (45% discount!)\nExpensed: $150,000 a month for 36 months\n\nPAYMENT TERMS: 100% upfront. Due January 15.\n\nSigned: S. Merge. Note: "FinOps win!! huge savings"',
    },
    assumptions: {
      id: 'assumptions',
      name: 'Model Tab: "assumptions"',
      icon: '📑',
      summary: 'Tab 14 of 14 in the operating model.',
      detail: 'TAB: assumptions (last opened: never)\n\nA1. Revenue grows 4% a month.\nA2. Every expense leaves the bank in the month it is expensed.\nA3. TODO: prepayments?? ask Finance\nA4. Lunch: $14.\n\nViews of this tab: 1 (Kofi).',
    },
    mug: {
      id: 'mug',
      name: 'The Shame Mug',
      icon: '☕',
      summary: 'Clipped to the term sheet.',
      detail: '"World\'s Okayest PM." Chipped.\nShipped off-site. Billed to People Ops.',
    },
  },
  preread: { evidence: 'preread', minutes: 6 },
  startingEvidence: ['preread', 'deck', 'runway', 'po', 'mug'],
  steps: [
    { t: 'scene', spot: 'slack' },
    { t: 'slack', who: 'bea', channel: 'data-room', text: 'Request 60a: please confirm 11 months of runway on a cash basis. Not as expensed. As paid. By end of day. This one matters.' },
    { t: 'slack', who: 'kofi', channel: 'data-room', text: 'Eleven months. Fourteen tabs, all green. I modelled this message arriving.' },
    { t: 'slack', who: 'lena', channel: 'data-room', text: 'Roughly eleven.' },
    { t: 'react', emoji: ['👀', '🛫', '😬', '🦆'], by: ['brad_coat', 'kofi', 'lena', 'hunch'] },

    { t: 'scene', spot: 'dataroom' },
    { t: 'narrate', text: 'The Data Room. Day seven. Kofi Mensah, BizOps, has modelled this meeting. In his model it goes well.' },
    { t: 'say', who: 'observer', text: 'Order. Runway. I will skip AI corner today. Ms. Novak says this one is serious.' },
    { t: 'say', who: 'bea', text: 'Request 60a. The forecast shows eleven months of cash. Mr. Mensah built the forecast. I could not make it tie to the bank.' },
    { t: 'say', who: 'kofi', pose: 'smug', text: 'It ties to itself. I even pre-mortemed it. Nothing died.' },
    { t: 'say', who: 'brad_coat', pose: 'happy', text: 'Co-counsel. Eleven months! We are raising from a position of strength. That phrase is mine.' },
    { t: 'say', who: 'observer', pose: 'think', text: 'Mr. Upward. That is a different coat. Is this one AI?' },
    { t: 'say', who: 'brad_coat', pose: 'smug', text: 'The navy one was the beta, Sterling. This is general availability. French workwear blue, collar and all.' },
    { t: 'say', who: 'brad_coat', pose: 'happy', text: 'The Synergyly chore coat. Logo on the chest. Limited drop. I have never done a chore in my life.' },
    { t: 'say', who: 'kofi', text: 'Four hundred coats, $38,000, paid upfront in October. I modelled it over ten years. It is a durable coat.' },
    { t: 'say', who: 'mika', pose: 'happy', text: 'I ran the drop. It sold out in a day. We were the only buyer.' },
    { t: 'say', who: 'brad_coat', pose: 'happy', text: 'So it costs $317 a month. Basically free! That is the beauty of workwear.' },
    { t: 'say', who: 'observer', text: 'I respect it. My vest has a four-year schedule and a one-year cliff.' },
    { t: 'say', who: 'bea', text: 'Request 60b. One coat for the data room. Medium. For audit purposes.' },
    { t: 'say', who: 'ada', pose: 'think', text: '(The bank did not see $317 a month. It saw $38,000 leave in October. ...Hold that thought.)' },
    { t: 'say', who: 'ada', pose: 'think', text: "(Kofi's math is always right. It's what the math assumes. And he said fourteen tabs.)" },

    {
      t: 'cross',
      title: 'Fourteen Tabs, All Green',
      witness: 'kofi',
      statements: [
        {
          text: 'Runway, per the model: eleven months. $6.6 million in the bank, $600,000 a month going out. The model includes lunch.',
          define: {
            word: "Runway",
            steps: [
              { t: 'say', who: 'kofi', text: "Runway: cash divided by burn. Assuming the burn is honest. In the model, it always is." },
            ],
          },
          press: [
            { t: 'say', who: 'kofi', text: 'I modelled lunch. Lunch is $14. It is on the assumptions tab.' },
            { t: 'say', who: 'ada', pose: 'think', text: '(There is an assumptions tab.)' },
          ],
        },
        {
          text: 'Burn is flat. Every cost lands in the month it belongs to. That is what makes the model clean.',
          define: {
            word: "flat",
            steps: [
              { t: 'say', who: 'kofi', pose: 'happy', text: "Flat: the same every month. In my model every month is the same month. It is very calm in there." },
            ],
          },
          pressShout: 'SHOW THE ASSUMPTIONS!',
          press: [
            { t: 'say', who: 'kofi', pose: 'sweat', text: 'The assumptions tab? Nobody asks for the assumptions tab. It is tab fourteen. It is... honest.' },
            { t: 'gain', evidence: 'assumptions', text: '📑 Model Tab: "assumptions" added to your Evidence Drive.' },
          ],
        },
        {
          text: 'And the model handles prepayments. It handles everything. I would not ship a model with a known gap.',
          contradiction: { evidence: 'assumptions' },
          objection: 'READ TAB FOURTEEN!',
          press: [
            { t: 'say', who: 'kofi', text: 'If something were missing, there would be a note. I always leave a note.' },
            { t: 'say', who: 'ada', pose: 'think', text: '(He always leaves a note. So where would the note be?)' },
          ],
          onCorrect: [
            { t: 'say', who: 'ada', pose: 'point', text: 'Assumption A2: "Every expense leaves the bank in the month it is expensed." And A3: "TODO: prepayments?? ask Finance."' },
            { t: 'say', who: 'kofi', pose: 'shock', text: 'I did leave a note. I left it for myself. In a tab only I have ever opened.' },
            { t: 'say', who: 'elliot', pose: 'think', text: 'A TODO is a known gap with a nicer font. So. Is there a prepayment?' },
            { t: 'react', emoji: ['🔥', '📑', '👀', '🦆'] },
          ],
        },
      ],
      hints: [
        "Kofi's arithmetic is fine. Press him until he shows what the model assumes.",
        'He says the model handles prepayments. His own assumptions tab has a note about that.',
        'Present Model Tab: "assumptions" against "the model handles prepayments". Source: A3.',
      ],
      wrong: [
        { t: 'say', who: 'kofi', text: 'That is not in the model. If it is not in the model, respectfully, it did not happen.' },
        { t: 'say', who: 'observer', text: 'Credibility deducted.' },
      ],
      replies: [
        {
          to: 'runway',
          steps: [
            { t: 'say', who: 'kofi', pose: 'smug', text: 'That is the output. The output is beautiful. You would have to argue with something that goes in.' },
            { t: 'say', who: 'observer', text: 'Credibility deducted.' },
          ],
        },
        {
          to: 'po',
          steps: [
            { t: 'say', who: 'kofi', pose: 'think', text: 'A cloud contract. It is in there, at $150,000 a month. I would show you which tab, but nobody has ever asked.' },
            { t: 'say', who: 'observer', text: 'That is a contract, Ms. Query. The witness is testifying about a model.' },
          ],
        },
        {
          to: 'deck',
          steps: [
            { t: 'say', who: 'kofi', text: 'Slide 14 is my number with a nicer font. We agree. We are the same number.' },
          ],
        },
        {
          to: 'preread',
          steps: [
            { t: 'say', who: 'bea', pose: 'think', text: 'I asked those questions in the pre-read. They are questions. They do not prove anything until somebody answers them.' },
          ],
        },
      ],
    },

    { t: 'say', who: 'brad_coat', pose: 'smug', text: 'Hold on. I had Lena adjust the forecast for the deck. It is even smoother now.' },
    { t: 'say', who: 'lena', pose: 'sweat', text: 'I adjusted it. I also wrote down what I adjusted. Small.' },
    {
      t: 'chartcrime',
      who: 'bea',
      prompt: 'This slide is new since last night. It is missing something, and it admits it. Show me where.',
      slide: {
        title: 'CASH: A SMOOTH GLIDE',
        kind: 'line',
        x: ['Dec', 'Jan', 'Feb', 'Mar', 'Apr'],
        y: [6.6, 6.0, 5.4, 4.8, 4.2],
        yFrom: 0,
        yTo: 7,
        unit: 'M',
        yLabel: 'Cash in the bank ($M)',
        labels: true,
        foot: 'Adjusted. Excludes one-time payments (1).',
      },
      answer: 'foot',
      crime: 'Left out, in small print',
      fixedNote: 'The line is drawn correctly. One payment is not on it.',
      onCorrect: [
        { t: 'say', who: 'ada', pose: 'point', text: '"Excludes one-time payments." Then a one, in brackets. One payment was too large for the slide, so it is not on the slide.' },
        { t: 'say', who: 'bea', text: 'I have read a great many footnotes. The number in brackets is never lunch.' },
        { t: 'say', who: 'lena', pose: 'sweat', text: 'It is not lunch.' },
        { t: 'say', who: 'brad_coat', pose: 'sweat', text: 'It is one-time! It only happens the one time!' },
      ],
      hints: [
        'It is a very relaxing line. I would fund that line.',
        'The axis starts at zero and the months are all there. What is left on the slide to read?',
        'Tap the footnote: "Excludes one-time payments (1)".',
      ],
      wrong: [
        { t: 'say', who: 'bea', pose: 'think', text: 'I checked that part. It ties. Something else on this slide told me the truth quietly.' },
        { t: 'say', who: 'observer', text: 'Credibility deducted.' },
      ],
    },

    { t: 'say', who: 'observer', pose: 'think', text: 'Mr. Merge. You signed something large with a cloud vendor. Tell me about it.' },
    { t: 'say', who: 'sam', pose: 'happy', text: 'Oh! The commitment! Best thing I have ever done. Forty-five percent off.' },

    {
      t: 'cross',
      title: 'FinOps Win',
      witness: 'sam',
      statements: [
        {
          text: 'We committed to three years of cloud for 45% off. FinOps said commit. I committed. $150,000 a month instead of $270,000.',
          define: {
            word: "FinOps",
            steps: [
              { t: 'say', who: 'sam', pose: 'sweat', text: "FinOps: the people who say \"commit\". I have never seen them. They are a Slack channel." },
            ],
          },
          press: [
            { t: 'say', who: 'sam', text: 'I got a plaque. It says "Cloud Cost Hero". It works on my desk.' },
            { t: 'say', who: 'odalys', pose: 'think', text: 'A discount that size always wants something back, Mr. Merge. It usually says what, in writing.' },
          ],
        },
        {
          text: 'And we pay for it monthly, obviously. Pay as you go. That is the entire point of the cloud.',
          define: {
            word: "monthly",
            steps: [
              { t: 'say', who: 'sam', text: "Monthly: we use it every month, so we pay every month. That is how months work. Right?" },
            ],
          },
          contradiction: { evidence: 'po' },
          also: [{ evidence: 'preread' }, { evidence: 'runway', view: { basis: 'cash' } }],
          objection: 'READ THE TERMS!',
          press: [
            { t: 'say', who: 'sam', pose: 'sweat', text: 'I read the discount. I read the discount several times. There was other text.' },
            { t: 'say', who: 'ada', pose: 'think', text: '(The commitment has a payment terms line.)' },
          ],
          onCorrect: [
            { t: 'say', who: 'ada', pose: 'point', text: 'Payment terms: 100% upfront. $5.4 million. Due January 15.' },
            { t: 'say', who: 'ada', text: "The model expenses it at $150,000 a month for 36 months. That is correct accounting. It is not when the cash leaves." },
            { t: 'say', who: 'sam', pose: 'shock', text: 'Upfront?! All three years? In January?! ...It does not work on my machine.' },
            { t: 'say', who: 'lena', pose: 'shock', text: 'Five point four million. In six weeks. I am not rounding that. Nobody round that.' },
            { t: 'say', who: 'bea', pose: 'think', text: 'For the record: it was also in the pre-read. Bullet three. I bolded nothing, because I believe in people.' },
            { t: 'react', emoji: ['🔥', '☁️', '😱', '🦆'] },
          ],
        },
        {
          text: 'Either way, it saves money. Over three years it is strictly cheaper. Nobody can argue with cheaper.',
          press: [{ t: 'say', who: 'odalys', text: 'It is cheaper. It is also all at once. Profit is an opinion, Mr. Merge. Cash is a fact.' }],
        },
      ],
      hints: [
        'Sam has a plaque. I have never seen a plaque be wrong.',
        'He says it is paid monthly. The commitment itself states the payment terms.',
        'Go to statement 2 and present the Nimbus Cloud Commitment against "Pay as you go."',
      ],
      wrong: [
        { t: 'say', who: 'sam', pose: 'sweat', text: 'I do not think that is it. But I also thought it was monthly.' },
        { t: 'say', who: 'observer', text: 'Credibility deducted.' },
      ],
      replies: [
        {
          to: 'assumptions',
          steps: [
            { t: 'say', who: 'sam', pose: 'happy', text: 'That is Kofi\'s tab. I have never been in there. I hear it is quiet.' },
            { t: 'say', who: 'kofi', pose: 'think', text: 'It says what my model believes. It does not say what Mr. Merge signed.' },
          ],
        },
        {
          to: 'deck',
          steps: [
            { t: 'say', who: 'sam', text: 'I do not make the slides. I make the things the slides are wrong about.' },
            { t: 'say', who: 'observer', text: 'Credibility deducted.' },
          ],
        },
        {
          to: 'runway',
          steps: [
            { t: 'say', who: 'sam', pose: 'sweat', text: 'That is every month at $600,000. It looks monthly to me! Am I helping?' },
          ],
        },
      ],
    },

    {
      t: 'present',
      who: 'observer',
      prompt: 'Then show me the runway in cash. When does the money actually run out?',
      answer: { evidence: 'runway', view: { basis: 'cash' } },
      objection: 'COUNT THE CASH!',
      onCorrect: [
        { t: 'say', who: 'ada', pose: 'point', text: 'On a cash basis: $6.6 million in December. $750,000 after January 15. Out of cash in March.' },
        { t: 'say', who: 'ada', pose: 'sweat', text: 'Three months. Not eleven.' },
        {
          t: 'picture', caption: 'The plan expected 36 small bills. They all came on one day.', focus: 4, to: 50,
          alt: 'The doors of an old bank burst open in the snow, and a crowd of smiling banknotes marches in all at once. They were expected one at a time, so there is a single tiny chair and one small cookie on a plate. Kofi is horrified. Lena hugs a piggy bank.',
        },
        { t: 'narrate', text: '(Nobody reacts in Slack. Even the duck is typing, then not typing.)' },
        { t: 'say', who: 'elliot', pose: 'think', text: 'For the class. Accrual tells you whether the business works. Cash tells you whether it survives. Runway is always the second one.' },
        { t: 'say', who: 'kofi', pose: 'sweat', text: 'I have added a tab. It is called "payment dates". It is tab one now.' },
        { t: 'say', who: 'bea', pose: 'think', text: 'Request 60a: closed. I am sorry. I would rather have been wrong about this one.' },
        { t: 'say', who: 'observer', pose: 'think', text: 'Then the round is no longer a nice-to-have. It closes before January 15, or there is no company to invest in.' },
        { t: 'say', who: 'observer', text: 'One request remains. The ARR in the deck. Every number so far has come down. Bring me the final workbook tomorrow.' },
      ],
      wrongCut: [{ t: 'say', who: 'bea', text: 'That is the runway as expensed. I asked for cash. Change the basis, then present. (No Credibility lost.)' }],
      hints: [
        'Runway is about cash. One piece of evidence lets you choose when a cost is counted.',
        'Open the Runway Forecast and switch "Count costs when" to cash is paid.',
        'Present the Runway Forecast with "Cash is paid" selected.',
      ],
      wrong: [{ t: 'say', who: 'observer', text: 'That is not a runway.' }],
      replies: [
        {
          to: 'po',
          steps: [
            { t: 'say', who: 'bea', pose: 'think', text: 'That is one payment, and a large one. I asked what is left in the bank after it, month by month.' },
          ],
        },
        {
          to: 'deck',
          steps: [
            { t: 'say', who: 'observer', pose: 'think', text: 'Eleven months. That is the number I am trying to replace, Ms. Query.' },
          ],
        },
        {
          to: 'assumptions',
          steps: [
            { t: 'say', who: 'kofi', pose: 'sweat', text: 'That is why the answer was wrong. It is not the right answer. I have looked.' },
          ],
        },
      ],
    },

    { t: 'say', who: 'observer', text: 'Mr. Mensah is NOT GUILTY. His model did exactly what tab fourteen said it would.' },
    { t: 'say', who: 'skyler', pose: 'sweat', text: 'Not guilty. Great. ...Three months.' },
    { t: 'say', who: 'sam', pose: 'sweat', text: 'Can a discount hold a mug? I nominate 45% off. I will hold it too. We can share.' },
    { t: 'say', who: 'observer', text: 'Granted. Paid upfront.' },
    { t: 'say', who: 'brad_coat', pose: 'sweat', text: "(opens his slide. Deletes 'position of strength'. Leaves the cursor blinking. Not dramatically.)" },
    { t: 'say', who: 'brad_coat', pose: 'sweat', text: '(buttons the chore coat. All the way up. It is, at least, paid for.)' },
    {
      t: 'end',
      title: 'Not guilty. (Gulp.)',
      text: 'Action items: Forecast runway on cash, with payment dates (Kofi). Ask Nimbus about quarterly payments (Lena). Read past the discount (Sam). Close the round before January 15 (everyone). Stop amortizing the coat (Brad).',
    },
  ],
};
