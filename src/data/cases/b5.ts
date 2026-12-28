import type { Case, ChartView } from '../../engine/types';
import { aiCast as cast } from '../cast';
import { B_SPOTS } from './b1';

/**
 * Series B, Case 5: The Case of the CAC Payback Shortcut.
 * The dollar is: what it cost to win.
 * Truth: the deck says customer acquisition cost is $180 with a one-month
 * payback. Priya built "Cost per signup" for the growth team: $1.8M of spend
 * over 10,000 signups, free ones included. Only 600 of them pay. The chart
 * title was cut off at 20 characters, so "Cost per Acquisition (all signups)"
 * reached the deck as "Cost per Acquisition". Real CAC is $3,000, payback 15
 * months. Fix: name the denominator, and divide by paying customers.
 */

function cac(v: ChartView) {
  const paying = v.by === 'paying';
  return {
    head: ['', 'Q3'],
    rows: [
      ['Sales and marketing spend', '$1.8M'],
      [paying ? 'Divided by: new paying customers' : 'Divided by: all signups', paying ? '600' : '10,000'],
      ['Cost per acquisition', paying ? '$3,000' : '$180'],
      ['Monthly margin per paying customer', '$200'],
      ['Payback', paying ? '15 months' : '1 month'],
    ],
    hi: [[1, 1], [2, 1], [4, 1]] as [number, number][],
  };
}

export const b5: Case = {
  id: 'cac-shortcut',
  number: 17,
  label: '5',
  season: 'B',
  set: 'dataroom',
  title: 'The Case of the CAC Payback Shortcut',
  tagline: 'It costs $180 to win a customer. If true, stop raising money and start printing it.',
  player: 'ada',
  sidekick: 'hunch',
  spots: B_SPOTS,
  cast,
  evidence: {
    preread: {
      id: 'preread',
      name: "Pre-read: Request 40a, CAC",
      icon: '📎',
      summary: 'Sent the night before. Nobody read it.',
      detail: "DILIGENCE PRE-READ · Request 40a\nFrom: Bea Novak, Vance Capital\n\nTopic: CAC of $180, payback one month (slide 8).\n\nWhat I will ask:\n1. Spend divided by what, exactly?\n2. How many of those people pay?\n3. Where did the chart title go? It looks shorter than its author.\n\nDefinitions I will be using: a customer is someone who pays.\nOthers may define it differently. They may say so on the stand. Bring both.\nP.S. If CAC were $180, you would not need our money.",
    },
    beadef: {
      id: 'beadef',
      name: 'Bea\'s Definition of "Customer"',
      icon: '📖',
      summary: 'Given on the stand, when Ada made Bea define CAC.',
      detail: 'DEFINE: "CAC" (and "customer")\nAsked by Ada Query, on the stand\n\nBEA: "Customer acquisition cost. Spend, divided by customers acquired. Customers. Not visitors, not signups."\nBEA: "A customer is someone who pays."',
    },
    deck: {
      id: 'deck',
      name: 'Investor Deck, Slide 8',
      icon: '📊',
      summary: 'Unit economics.',
      detail: 'SERIES B DATA ROOM · Slide 8\n\n"CAC: $180. Payback: 1 month."\n\nChart title: "Cost per Acquisition"\nSpeaker note from Brad: "best in class. pause for gasp."',
    },
    cac: {
      id: 'cac',
      name: 'CAC Calculation',
      icon: '➗',
      summary: 'Spend on top. Something underneath.',
      detail: 'How the acquisition cost on slide 8 is calculated, as of quarter end.\n\nYou can re-cut this table: choose what the spend is divided by.',
      chart: {
        controls: [{ id: 'by', label: 'Divide spend by', options: [{ id: 'signups', label: 'All signups' }, { id: 'paying', label: 'New paying customers' }] }],
        table: cac,
        note: (v) => (v.by === 'paying' ? 'Per paying customer: $3,000, paid back in 15 months. A normal, healthy business.' : 'Per signup: $180. Most of these people have never paid anything.'),
      },
    },
    deck2: {
      id: 'deck2',
      name: 'Investor Deck, Slide 8 (refreshed)',
      icon: '🔄',
      summary: 'The live chart updated itself, mid-meeting.',
      detail: 'SERIES B DATA ROOM · Slide 8 · auto-refreshed 2:14 PM\n\n"CAC: $176. Payback: 1 month."\nChart title: "Cost per Acquisition"\n\nAn hour ago this slide said $180.\nNothing was bought, launched or sold in that hour.',
    },
    funnel2: {
      id: 'funnel2',
      name: 'Q3 Signup Funnel (refreshed)',
      icon: '🔻',
      summary: 'From signup to first payment. Updated 2:14 PM.',
      detail: 'FUNNEL · refreshed 2:14 PM\n\nSignups (free plan): 10,200   (+200 this hour)\n  Source of the 200: "conference booth badge scanner"\nActivated: 3,100\nStarted a trial of the paid plan: 1,400\nBecame paying customers: 600   (+0 this hour)\n\n94% of signups have never paid.',
    },
    spec: {
      id: 'spec',
      name: "Priya's Metric Spec",
      icon: '📄',
      pic: 'metric_spec',
      summary: 'The one-pager for the growth dashboard.',
      detail: 'METRIC SPEC · Growth dashboard · owner: Priya\n\nName: "Cost per Acquisition (all signups, incl. free)"\nFormula: sales and marketing spend / ALL signups\nUse: comparing ad channels week to week.\n\nDO NOT USE as CAC. Not for board or investor decks.',
    },
    funnel: {
      id: 'funnel',
      name: 'Q3 Signup Funnel',
      icon: '🔻',
      summary: 'From signup to first payment.',
      detail: 'Q3 FUNNEL\n\nSignups (free plan): 10,000\nActivated: 3,100\nStarted a trial of the paid plan: 1,400\nBecame paying customers: 600\n\n94% of signups have never paid.',
    },
    titlebug: {
      id: 'titlebug',
      name: 'Chart Export Settings',
      icon: '✂️',
      summary: 'How charts leave the dashboard tool.',
      detail: 'EXPORT TO SLIDES · settings\n\nChart title max length: 20 characters\n\nFull title:     "Cost per Acquisition (all signups, incl. free)"\nExported title: "Cost per Acquisition"\n\nSubtitle and footnotes: not exported.',
    },
    mug: {
      id: 'mug',
      name: 'The Shame Mug',
      icon: '☕',
      summary: 'Clipped to the term sheet.',
      detail: '"World\'s Okayest PM." Chipped.\nHeld by the field "Parent account", which now exists.',
    },
  },
  preread: { evidence: 'preread', minutes: 4 },
  startingEvidence: ['preread', 'deck', 'cac', 'spec', 'funnel', 'mug'],
  steps: [
    { t: 'scene', spot: 'slack' },
    { t: 'slack', who: 'bea', channel: 'data-room', text: 'Request 40a: CAC of $180 with a 1-month payback. Either this is the best company I have ever audited, or the denominator is wrong. By end of day.' },
    { t: 'slack', who: 'brad', channel: 'data-room', text: 'Option one, Bea. Best company you have ever audited.' },
    { t: 'slack', who: 'priya_pod', channel: 'data-room', text: 'Situation: she said "denominator". Task: find my spec. Action: finding it. Result: it had a label.' },
    { t: 'react', emoji: ['👀', '➗', '😬', '🦆'], by: ['kofi', 'elliot', 'priya_pod', 'hunch'] },

    { t: 'scene', spot: 'dataroom' },
    { t: 'narrate', text: 'The Data Room. Day five. Priya Backlog has brought a podcast microphone. Nobody asked her to.' },
    { t: 'say', who: 'observer', text: 'Order. Acquisition cost. Before we start: AI corner. Is the customer acquisition done by AI?' },
    { t: 'say', who: 'bea', pose: 'point', text: 'Request 40a. The chart on slide 8 came from the growth dashboard. Ms. Backlog owns the growth dashboard.' },
    { t: 'say', who: 'priya_pod', pose: 'sweat', text: 'Situation: I am accused again. Task: not the mug. Action: I RICE-scored my own guilt. Result: low confidence, zero effort.' },
    { t: 'say', who: 'brad', pose: 'smug', text: "Co-counsel. Honestly, the denominator feels orthogonal. It's a great number." },
    { t: 'say', who: 'elliot', pose: 'sweat', text: 'Orthogonal means independent, Brad. A fraction is not independent of its denominator. It is half denominator.' },
    { t: 'say', who: 'remi', pose: 'think', text: 'For the record: I am 90% sure this one ends at the denominator. Plus or minus Brad.' },
    { t: 'say', who: 'ada', pose: 'think', text: "(Priya labels everything. She labels her lunch. So how did her number lose its label on the way to slide 8?)" },

    {
      t: 'cross',
      title: 'Request 40a',
      witness: 'bea',
      statements: [
        {
          text: "The chart on slide 8 is Ms. Backlog's. In her own words, it is spend divided by customers acquired. That is what CAC means.",
          define: {
            word: "CAC",
            steps: [
              { t: 'say', who: 'bea', text: "Customer acquisition cost. Spend, divided by customers acquired. Customers. Not visitors, not signups." },
              { t: 'say', who: 'bea', pose: 'think', text: 'A customer is someone who pays. I check that before I underwrite anyone.' },
              { t: 'gain', evidence: 'beadef', text: '📖 Bea\'s Definition of "Customer" added to your Evidence Drive.' },
            ],
          },
          contradiction: { evidence: 'spec' },
          also: [{ evidence: 'cac', view: { by: 'signups' } }],
          objection: 'READ THE SPEC!',
          press: [
            { t: 'say', who: 'bea', text: 'The slide says "Cost per Acquisition". I take a title at its word.' },
            { t: 'say', who: 'ada', pose: 'think', text: '(The slide says that. What did Priya actually define? She wrote a spec. She always writes a spec.)' },
          ],
          onCorrect: [
            { t: 'say', who: 'ada', pose: 'point', text: 'Priya\'s spec: "Cost per Acquisition, all signups, including free." Spend divided by ALL signups.' },
            { t: 'say', who: 'ada', text: 'And underneath, in capitals: "DO NOT USE as CAC. Not for board or investor decks."' },
            { t: 'say', who: 'priya_pod', pose: 'happy', text: 'I wrote that! In capitals! Nobody has ever read one of my specs to the end before!' },
            { t: 'say', who: 'priya_pod', pose: 'think', text: 'It used to be a PRD. Now it is a Product Context Spec. Same document. The reader is Hunch.' },
            { t: 'say', who: 'hunch', pose: 'happy', text: 'I read it! I summarized it for you. As a PRD.' },
            { t: 'say', who: 'bea', pose: 'think', text: 'Then the definition is honest and the slide is not. Something removed the warning between here and there.' },
            { t: 'react', emoji: ['🔥', '📄', '👀', '🦆'] },
          ],
        },
        {
          text: 'By that definition, the deck claims it costs $180 to acquire a customer, paid back in one month.',
          press: [
            { t: 'say', who: 'bea', text: 'For comparison, the companies I audit average fourteen months. One claimed eleven. They were lying.' },
            { t: 'say', who: 'brad', pose: 'happy', text: 'So we are fourteen times better than everyone! Contrarian corner: maybe we are just great?' },
          ],
        },
        {
          text: 'If it were true, you would not need our money. You would spend $180 and collect a customer, forever.',
          press: [{ t: 'say', who: 'kofi', pose: 'think', text: 'I modelled that last night. By March we would own the moon. The assumptions tab is... brief.' }],
        },
      ],
      hints: [
        'Bea trusts the slide title. The problem is in how she starts.',
        'She says the chart divides by customers acquired. The Metric Spec states the real formula.',
        "Present Priya's Metric Spec against \"In her own words, it is spend divided by customers acquired\".",
      ],
      wrong: [
        { t: 'say', who: 'brad', pose: 'think', text: "I'd call that evidence orthogonal." },
        { t: 'say', who: 'elliot', pose: 'sweat', text: 'It is not orthogonal. It is just wrong. Orthogonal would be an improvement.' },
      ],
      replies: [
        {
          to: 'funnel',
          steps: [
            { t: 'say', who: 'brad', pose: 'happy', text: '10,000! Nobody told me we had 10,000. Can I have that one?' },
            { t: 'say', who: 'bea', pose: 'think', text: 'It counts people. It does not say what anybody divided by them.' },
          ],
        },
        {
          to: 'deck',
          steps: [
            { t: 'say', who: 'bea', text: 'I know slide 8 by heart, including "pause for gasp".' },
            { t: 'say', who: 'brad', pose: 'smug', text: 'Did you gasp?' },
            { t: 'say', who: 'bea', text: 'I opened Request 40a. That was the gasp. The slide only tells me what I already doubt.' },
          ],
        },
        {
          to: 'beadef',
          steps: [
            { t: 'say', who: 'bea', text: 'I gave you that myself, and I have not changed my mind since. I rarely do.' },
            { t: 'say', who: 'elliot', pose: 'think', text: 'A definition says what she means by the word. It does not say she is mistaken about anything.' },
          ],
        },
        {
          to: 'cac',
          steps: [
            { t: 'say', who: 'bea', pose: 'think', text: 'That is a division, and it is done correctly. I have no quarrel with division.' },
            { t: 'say', who: 'observer', text: 'Nor I. Credibility deducted.' },
          ],
        },
      ],
    },

    { t: 'narrate', text: '(Every screen in the Data Room flickers at once. The live dashboard has refreshed itself.)' },
    { t: 'update', from: 'deck', to: 'deck2', text: '🔄 The Investor Deck changed while you were talking. Slide 8 now says CAC is $176.' },
    { t: 'update', from: 'funnel', to: 'funnel2', text: '🔄 The Signup Funnel refreshed too. Your old copies are gone from the Evidence Drive.' },
    { t: 'say', who: 'brad', pose: 'happy', text: 'We got four dollars more efficient DURING THE MEETING. That is momentum. Put that in the deck. It is in the deck!' },
    { t: 'say', who: 'bea', pose: 'think', text: 'A number that moves while I am auditing it. I have a tab for that. It is not a good tab.' },
    {
      t: 'present',
      who: 'bea',
      prompt: 'The cost of a customer fell four dollars in an hour. Show me what changed in that hour.',
      answer: { evidence: 'funnel2' },
      objection: 'CHECK THE REFRESH!',
      onCorrect: [
        { t: 'say', who: 'ada', pose: 'point', text: 'Two hundred new signups in the last hour. Source: a badge scanner at a conference booth. New paying customers: zero.' },
        { t: 'say', who: 'ada', text: 'The spend did not change. Nobody bought anything. The number got better because a badge scanner went beep.' },
        { t: 'say', who: 'chip', pose: 'happy', text: 'That is my booth! Scan a badge, get a tote. I had two hundred customers who said yes!' },
        { t: 'say', who: 'elliot', pose: 'think', text: 'A metric that improves when nothing good happened is measuring something else. Usually foot traffic.' },
      ],
      hints: ['Your evidence was replaced. Open the refreshed copies and compare them with what you remember.', 'Present the refreshed Signup Funnel. Source: the line with "+200 this hour".'],
      wrong: [{ t: 'say', who: 'bea', text: 'That did not change in the last hour. Request 40b is now open.' }],
      replies: [
        {
          to: 'deck2',
          steps: [
            { t: 'say', who: 'brad', pose: 'smug', text: 'Momentum changed it.' },
            { t: 'say', who: 'bea', text: 'That is the number that moved. I asked what moved it. "Momentum" is not a source.' },
          ],
        },
        {
          to: 'cac',
          steps: [
            { t: 'say', who: 'elliot', pose: 'think', text: 'That one is dated the end of the quarter. The quarter did not end again in the last hour.' },
          ],
        },
        {
          to: 'spec',
          steps: [
            { t: 'say', who: 'priya_pod', pose: 'happy', text: 'Situation: my spec. Task: stay the same. Action: stayed the same. Result: I am very proud of it.' },
          ],
        },
      ],
    },

    { t: 'say', who: 'observer', pose: 'think', text: 'Ms. Backlog. Lightning round. What is a customer?' },
    { t: 'say', who: 'priya_pod', pose: 'think', text: 'Oh, I love a lightning round. Can I do failure corner after?' },

    {
      t: 'cross',
      title: 'Lightning Round',
      witness: 'priya_pod',
      statements: [
        {
          text: 'Situation: Growth wanted one number for ad channels. Task: make the number. Action: I divided spend by signups.',
          pressShout: 'AND THE RESULT?!',
          press: [
            { t: 'say', who: 'priya_pod', pose: 'sweat', text: 'The R. Right. I have one this time. I quantified it and everything.' },
            { t: 'say', who: 'mateo', pose: 'think', text: 'How might we feel about a number nobody interviewed?' },
          ],
          adds: {
            text: 'Result: $180 per customer. Every signup is a customer. They signed up! That is the job the product was hired to do.',
            replies: [
              {
                to: 'spec', fair: true,
                steps: [
                  { t: 'say', who: 'priya_pod', pose: 'sweat', text: '"DO NOT USE as CAC." I did write that. In capitals. I have been trying to be more assertive.' },
                  { t: 'say', who: 'observer', pose: 'think', text: 'So she warned them about the number. I would still like to know how far a signup is from a customer.' },
                ],
              },
            ],
            define: {
              word: "customer",
              steps: [
                { t: 'say', who: 'priya_pod', pose: 'happy', text: "Customer: anyone who signed up. Situation: they signed up. Result: customer." },
              ],
              // Bea defined the same word this morning, differently. Her definition breaks this statement too.
              answers: 'beadef',
              objection: 'TWO DEFINITIONS!',
              onCorrect: [
                { t: 'versus', word: 'customer', a: { who: 'bea', text: 'A customer is someone who pays. Not visitors, not signups.' }, b: { who: 'priya_pod', text: 'Customer: anyone who signed up.' } },
                { t: 'say', who: 'ada', pose: 'point', text: 'One word, two witnesses. Bea counts people who pay. Priya counts people who signed up.' },
                { t: 'say', who: 'ada', text: 'The deck divides by Priya\'s customers and calls it Bea\'s metric. The funnel says how far apart they are: 600 paying, of over ten thousand.' },
                { t: 'say', who: 'priya_pod', pose: 'shock', text: 'Failure corner. Same word. Completely different job to be done.' },
                { t: 'say', who: 'elliot', pose: 'happy', text: 'For the class: when two people use one word, ask both of them what it means. Then write the answer down once.' },
                { t: 'react', emoji: ['🔥', '📖', '😱', '🦆'] },
              ],
            },
            contradiction: { evidence: 'funnel2' },
            also: [{ evidence: 'preread' }, { evidence: 'cac', view: { by: 'paying' } }],
            objection: 'CHECK THE FUNNEL!',
            press: [
              { t: 'say', who: 'priya_pod', text: 'Signups are our North Star. You do not question the North Star. You put it on a poster.' },
              { t: 'say', who: 'ada', pose: 'think', text: '(A signup is free. How many of the ten thousand ever paid?)' },
            ],
            onCorrect: [
              { t: 'say', who: 'ada', pose: 'point', text: 'The funnel: over ten thousand signups. 600 became paying customers. 94% have never paid a cent.' },
              { t: 'say', who: 'ada', text: 'Cost per signup is a fine number for comparing ad channels. It is just not what a customer costs.' },
              { t: 'say', who: 'priya_pod', pose: 'shock', text: 'Failure corner. I quantified the R... with the wrong denominator. I finally had an R!' },
              { t: 'say', who: 'elliot', pose: 'happy', text: 'You had a numerator and a label, Priya. That is more than most. The label fell off later.' },
              { t: 'react', emoji: ['🔥', '🔻', '😱', '🦆'] },
            ],
          },
        },
        {
          text: 'And I labelled it. Fully. On my dashboard the title still says "all signups". Something else took that off.',
          press: [
            { t: 'say', who: 'hunch', pose: 'think', text: 'I found out how charts leave the dashboard. There is a settings page. I have not summarized it. I am growing. Source attached.' },
            { t: 'gain', evidence: 'titlebug', text: '✂️ Chart Export Settings added to your Evidence Drive.' },
            { t: 'say', who: 'hunch', pose: 'sorry', text: 'I know something about being cut off mid-sent' },
          ],
        },
      ],
      hints: [
        'Priya is holding something back. She has not given her Result yet. Press her.',
        'She says every signup is a customer. The funnel says how many signups ever paid.',
        'Present the refreshed Signup Funnel against "Every signup is a customer". Or, if you made Bea define CAC earlier, her definition of a customer.',
      ],
      wrong: [
        { t: 'say', who: 'priya_pod', pose: 'sweat', text: "That's a great question, and I don't think that's it." },
        { t: 'say', who: 'observer', text: 'Credibility deducted. Lightning fast.' },
      ],
      replies: [
        {
          to: 'spec',
          steps: [
            { t: 'say', who: 'priya_pod', pose: 'happy', text: 'Spend over ALL signups. That is what I wrote, and it is what I did. I am consistent! Write that down!' },
            { t: 'say', who: 'elliot', pose: 'think', text: 'She is not hiding the formula, Ada. She is practically singing it.' },
          ],
        },
        {
          to: 'titlebug',
          steps: [
            { t: 'say', who: 'priya_pod', pose: 'happy', text: 'That page takes MY side. I have never had evidence before. Can I keep it?' },
            { t: 'say', who: 'observer', pose: 'think', text: 'Then it is not an objection, Ms. Query. It is a character reference.' },
          ],
        },
        {
          to: 'deck2',
          steps: [
            { t: 'say', who: 'priya_pod', pose: 'sweat', text: 'I do not do slides. I do corners. That slide happened somewhere else.' },
            { t: 'say', who: 'bea', text: 'It repeats a number. It does not explain one.' },
          ],
        },
      ],
    },

    {
      t: 'present',
      who: 'observer',
      prompt: 'Show me what it really costs to win one paying customer, and how long until it pays back.',
      answer: { evidence: 'cac', view: { by: 'paying' } },
      objection: 'FIX THE DENOMINATOR!',
      onCorrect: [
        { t: 'say', who: 'ada', pose: 'point', text: 'Divided by paying customers: $3,000 each. At $200 a month of margin, that pays back in 15 months.' },
        {
          t: 'picture', caption: 'The bill was split with everyone, pigeons included.', focus: 26, to: 70,
          alt: 'At a café table, three paper customers hold their wallets. Brad has cheerfully split the bill with every pigeon in the square as well. Dozens of them wear napkins, and he hands each one a receipt. Priya holds her head in both hands.',
        },
        { t: 'say', who: 'elliot', pose: 'happy', text: 'A ratio is two decisions: what goes on top, and what goes underneath. This one had only ever been introduced by its top half.' },
        { t: 'say', who: 'bea', pose: 'happy', text: 'Request 40a: closed. Fifteen months is ordinary. I can underwrite ordinary. I cannot underwrite the moon.' },
        { t: 'say', who: 'priya_pod', pose: 'happy', text: 'Result: 15 months, correctly divided. THAT is going in the promo packet.' },
        { t: 'react', emoji: ['🎉', '➗', '🎉', '🦆'] },
      ],
      wrongCut: [{ t: 'say', who: 'bea', text: 'That is still divided by people who have never paid. Change the denominator, then present. (No Credibility lost.)' }],
      hints: [
        'The spend is fine. It is what the spend is divided by.',
        'Open the CAC Calculation and switch "Divide spend by" to new paying customers.',
        'Present the CAC Calculation with "New paying customers" selected.',
      ],
      wrong: [{ t: 'say', who: 'observer', text: 'That is not a cost per customer.' }],
      replies: [
        {
          to: 'deck2',
          steps: [
            { t: 'say', who: 'observer', pose: 'think', text: '$176. An hour ago it was $180. I would like a cost that can sit still.' },
          ],
        },
        {
          to: 'funnel2',
          steps: [
            { t: 'say', who: 'kofi', pose: 'think', text: '600 paying customers. That is how many. He asked how much. I can feel a model coming on.' },
          ],
        },
        {
          to: 'spec',
          steps: [
            { t: 'say', who: 'priya_pod', pose: 'sweat', text: 'It says not to use it for this. In capitals. I would be breaking my own spec.' },
          ],
        },
      ],
    },

    { t: 'say', who: 'bea', pose: 'think', text: 'One thing is still open. The spec carried a warning. The slide did not. I would like to know who relieved it of one.' },
    { t: 'say', who: 'priya_pod', pose: 'happy', text: 'A missing label? This is TRUE CRIME CORNER. I have had the microphone on all day for this.' },
    { t: 'gain', evidence: 'titlebug', text: '✂️ Hunch slides a page across the table. Chart Export Settings added to your Evidence Drive.' },
    {
      t: 'accuse',
      who: 'priya_pod',
      prompt: 'Who took my label? Name the culprit, the place, and what was taken.',
      slots: [
        { label: 'Who', icon: '🕵️', options: ['Priya', 'Brad', 'The length limit', 'The badge scanner'] },
        { label: 'Where', icon: '🚪', options: ['on the spec', 'in the export to slides', 'in the 2:14 refresh'] },
        { label: 'What', icon: '🏷️', options: ['four dollars', '"(all signups, incl. free)"', 'the pause for gasp'] },
      ],
      answer: ['The length limit', 'in the export to slides', '"(all signups, incl. free)"'],
      people: ['Priya', 'Brad'],
      person: [
        { t: 'say', who: 'priya_pod', pose: 'shock', text: 'A person? This show does not name people! It names settings, and occasionally sponsors.' },
        { t: 'say', who: 'brad', pose: 'sweat', text: 'I have never made a title shorter in my life. Ask anyone who has seen my title.' },
      ],
      objection: 'CHECK THE SETTINGS!',
      onCorrect: [
        { t: 'say', who: 'ada', pose: 'point', text: 'The length limit, in the export to slides. Priya\'s title is 46 characters long. The export keeps 20.' },
        { t: 'say', who: 'ada', text: '"Cost per Acquisition" is exactly 20. The cut landed on the end of a word, so it did not even look like a cut.' },
        { t: 'say', who: 'priya_pod', pose: 'shock', text: 'No dots. No ragged edge. Twenty characters, and gone. It was the perfect crop.' },
        { t: 'say', who: 'elliot', pose: 'happy', text: 'For the class: put the denominator where nobody can cut it off. "Cost per signup" is fifteen characters. It would have lived.' },
        { t: 'react', emoji: ['🔥', '✂️', '😱', '🦆'] },
      ],
      hints: [
        'In every true crime podcast it is someone the victim trusted. The victim is a label. Labels trust everybody.',
        'Put the name on Priya\'s Metric Spec next to the chart title on slide 8. What is missing? Then read the first line of the Chart Export Settings.',
        'Who: The length limit. Where: in the export to slides. What: "(all signups, incl. free)".',
      ],
      wrong: [
        { t: 'say', who: 'priya_pod', pose: 'think', text: 'Ooh. Bold theory. The listeners do not buy it. Both of them.' },
        { t: 'say', who: 'observer', text: 'Credibility deducted. I am one of the listeners.' },
      ],
    },

    { t: 'say', who: 'observer', pose: 'happy', text: 'Ms. Backlog is NOT GUILTY. She wrote "do not use" in capitals. That is all a person can do.' },
    { t: 'say', who: 'sam', pose: 'sweat', text: 'Can a character limit hold a mug? I nominate "max length: 20". I set it. For... layout reasons.' },
    { t: 'say', who: 'observer', pose: 'smug', text: 'Granted. The mug goes to the character lim' },
    { t: 'say', who: 'brad', pose: 'sweat', text: "(retitles his slide 'Key Wins (all slides, incl. losses)'. It exports as 'Key Wins'. Dramatically.)" },
    {
      t: 'end',
      title: 'Reconciled!',
      text: 'Action items: Export full chart titles and footnotes (Sam). Rename the metric "Cost per signup" (Priya). Stop saying orthogonal (Brad). Follow up (nobody).',
    },
  ],
};
