import type { Case, ChartView } from '../../engine/types';
import { aiCast as cast } from '../cast';
import { B_SPOTS } from './b1';

/**
 * Series B, Case 6: The Case of the Gross Margin Glow-Up.
 * The dollar is: what it costs to serve.
 * Truth: the deck says gross margin is 84%. The $410K cloud bill is not in
 * cost of revenue. The production cluster is tagged team=offsite (as in
 * off-site region), and the cost-center map sends the tag "offsite" to
 * People Ops: Team Offsites. With the cloud bill where it belongs, margin is
 * 74%. Fix: map costs by what they are for, and review anything unmapped.
 */

function margin(v: ChartView) {
  const fixed = v.cloud === 'cogs';
  return {
    head: ['Q3', 'Amount'],
    rows: [
      ['Revenue, usage fees included', '$4.00M'],
      ['Cost of revenue: support and payment fees', '$0.63M'],
      ['Cost of revenue: hosting', fixed ? '$0.42M' : '$0.01M'],
      ['Gross margin', fixed ? '74%' : '84%'],
      ['People Ops: Team Offsites', fixed ? '$0.02M' : '$0.43M'],
    ],
    hi: [[2, 1], [3, 1], [4, 1]] as [number, number][],
  };
}

export const b6: Case = {
  id: 'margin-glow-up',
  number: 18,
  label: '6',
  season: 'B',
  set: 'dataroom',
  title: 'The Case of the Gross Margin Glow-Up',
  tagline: 'Gross margin is a radiant 84%. Hosting the entire product costs $9,000.',
  player: 'ada',
  sidekick: 'hunch',
  spots: B_SPOTS,
  cast,
  evidence: {
    preread: {
      id: 'preread',
      name: "Pre-read: Request 52a, Gross Margin",
      icon: '📎',
      summary: 'Sent the night before. Nobody read it.',
      detail: "DILIGENCE PRE-READ · Request 52a\nFrom: Bea Novak, Vance Capital\n\nTopic: gross margin of 84% (slide 10). Hosting appears to cost $9,000 a quarter.\n\nWhat I will ask:\n1. Where is the cloud bill in the ledger?\n2. What decides which cost center a bill lands in?\n3. Why does People Ops spend $430,000 on team offsites?\n\nPlease bring the Nimbus Cloud bill. All of it.\nP.S. A lively team is not a cost of revenue. Usually.",
    },
    deck: {
      id: 'deck',
      name: 'Investor Deck, Slide 10',
      icon: '📊',
      summary: 'Gross margin.',
      detail: 'SERIES B DATA ROOM · Slide 10\n\n"Gross margin: 84%"\n"Hosting: $9,000 for the quarter. Extremely efficient infrastructure."',
    },
    margin: {
      id: 'margin',
      name: 'Gross Margin Build',
      icon: '💅',
      summary: 'Revenue, what it costs to deliver it, and what is left.',
      detail: 'Q3 gross margin from the general ledger.\n\nYou can re-cut this table: choose where the cloud bill is filed.',
      chart: {
        controls: [{ id: 'cloud', label: 'Cloud bill filed under', options: [{ id: 'ledger', label: 'Ledger mapping' }, { id: 'cogs', label: 'Cost of revenue' }] }],
        table: margin,
        note: (v) => (v.cloud === 'cogs' ? 'Cloud in cost of revenue: margin is 74%. Team Offsites spent $20K, on offsites.' : 'Ledger mapping: margin is 84%. Team Offsites spent $430K.'),
      },
    },
    bill: {
      id: 'bill',
      name: 'Nimbus Cloud Invoice, Q3',
      icon: '☁️',
      pic: 'nimbus_invoice',
      summary: 'The bill for running the product.',
      detail: 'NIMBUS CLOUD · Q3 invoice\n\nCluster: prod-offsite-us-east ...... $410,000\n  tag team = "offsite"\n  ("offsite" = our off-site region. Named by Hunter, 2021.)\nCluster: staging .................. $9,000\n  tag team = "platform"\n\nTotal: $419,000',
    },
    ledger: {
      id: 'ledger',
      name: 'Ledger: Team Offsites',
      icon: '🎳',
      summary: 'People Ops, cost center 7200.',
      detail: 'COST CENTER 7200 · People Ops: Team Offsites · Q3\n\nBowling night ............... $1,200\nEscape room (did not escape) ... $8,800\nNimbus Cloud .............. $410,000\nOffsite-planning agent, tokens . $10,000\n\nTotal: $430,000',
    },
    mapping: {
      id: 'mapping',
      name: 'Cost-Center Mapping',
      icon: '🗺️',
      summary: 'How cloud tags become ledger lines.',
      detail: 'TAG -> COST CENTER (maintained by: nobody, since 2021)\n\nplatform -> 5100 Cost of revenue: hosting\ndata     -> 5100 Cost of revenue: hosting\noffsite  -> 7200 People Ops: Team Offsites\n(untagged) -> 7200 People Ops: Team Offsites',
    },
    mug: {
      id: 'mug',
      name: 'The Shame Mug',
      icon: '☕',
      summary: 'Clipped to the term sheet.',
      detail: '"World\'s Okayest PM." Chipped.\nHeld by a 20-character limit. It reads "World\'s Okayest PM." Just.',
    },
  },
  preread: { evidence: 'preread', minutes: 4 },
  startingEvidence: ['preread', 'deck', 'margin', 'bill', 'mug'],
  // The question that opens the case, added in 1.15.0.
  added: { script: '32-g0zvvr', at: [15, 16] },
  steps: [
    { t: 'scene', spot: 'slack' },
    { t: 'slack', who: 'bea', channel: 'data-room', text: 'Request 52a: you host a product for 12,200 customers for $9,000 a quarter. My phone plan costs more. By end of day.' },
    { t: 'slack', who: 'yuki', channel: 'data-room', text: 'Oh no.' },
    { t: 'slack', who: 'brad_navy', channel: 'data-room', text: 'We are very efficient, Bea. Also: new coat today. Ask me about it.' },
    { t: 'react', emoji: ['👀', '☁️', '😬', '🦆'], by: ['desmond', 'sam', 'yuki', 'hunch'] },

    { t: 'scene', spot: 'dataroom' },
    { t: 'narrate', text: 'The Data Room. Day six. Yuki Tanabe, finance analyst, eight months into a first job, is visibly having a feeling.' },
    { t: 'say', who: 'observer', text: 'Order. Gross margin. Is the margin gross because of AI?' },
    { t: 'say', who: 'bea', pose: 'point', text: 'Request 52a. Gross margin of 84% depends on hosting costing almost nothing. Mx. Tanabe prepared the margin schedule.' },
    { t: 'say', who: 'yuki', pose: 'shock', text: '(Yuki\'s face says "oh no" a full second before Yuki does.) ...Oh no.' },
    { t: 'say', who: 'brad_navy', pose: 'smug', text: "Co-counsel. Cloud costs are orthogonal to margin. They're in the cloud. Margin is down here." },
    { t: 'say', who: 'elliot', pose: 'sweat', text: 'That is not what orthogonal means. That is not what cloud means. I am no longer sure about "down here".' },
    { t: 'say', who: 'bea', text: 'Request 52b. Mr. Upward is wearing the company logo. Is the jacket on the ledger?' },
    { t: 'say', who: 'brad_navy', pose: 'happy', text: 'It is the Synergyly chore coat. Navy. Corduroy collar. This is the sample: one of one.' },
    { t: 'say', who: 'brad_navy', pose: 'smug', text: 'The real drop lands tomorrow. Book mine as cost of revenue. I wear it near customers.' },
    { t: 'say', who: 'bea', text: 'Ms. Query. The expense claim and the receipt, please. Next to each other.' },
    {
      t: 'reconcile',
      who: 'bea',
      prompt: 'It is one coat, so it should be one price. Find the two amounts that should agree, and do not.',
      docs: [
        { title: 'Expense Claim', icon: '🧥', text: 'From: Brad Upward\n\nItem: chore coat, navy, sample\nHow many: one\nAmount: $100\n\nBook to: cost of revenue\nReason: "I wear it near customers."' },
        { title: 'Receipt', icon: '🧾', text: 'Sold to: Synergyly\n\nChore coat, navy, sample\nHow many: one\nAmount: $95\n\nThank you. Do your chores.' },
      ],
      answer: ['$100', '$95'],
      onCorrect: [
        { t: 'say', who: 'ada', pose: 'point', text: 'The receipt says $95. The claim says $100.' },
        { t: 'say', who: 'brad_navy', pose: 'smug', text: 'I rounded up. For momentum.' },
        { t: 'say', who: 'bea', text: 'I will open a request for the five dollars. That leaves where you filed the other ninety-five.' },
      ],
      hints: [
        'Both pages are about the same coat. Compare what it cost.',
        'One page has the amount that was paid, and the other has the amount Brad asked for.',
        'Tap $100 on the Expense Claim and $95 on the Receipt.',
      ],
      wrong: [
        { t: 'say', who: 'bea', text: 'Those two have no quarrel with each other. I would know. I introduce documents for a living.' },
        { t: 'say', who: 'observer', text: 'Credibility deducted.' },
      ],
    },
    { t: 'say', who: 'yuki', pose: 'think', text: 'Cost of revenue is what it costs to run the product. The coat does not run the product.' },
    { t: 'say', who: 'brad_navy', pose: 'sweat', text: 'It runs a little warm.' },
    { t: 'say', who: 'ada', pose: 'think', text: '(Yuki copies the ledger exactly. Alt, E, S, V. So the ledger is where the cloud bill went missing.)' },

    {
      t: 'cross',
      title: 'Ctrl + Shift + Testimony',
      witness: 'yuki',
      statements: [
        {
          text: 'Hosting for the whole quarter was $9,000. That is everything Nimbus Cloud charged us. We are very efficient.',
          define: {
            word: "efficient",
            steps: [
              { t: 'say', who: 'yuki', pose: 'sweat', text: "Efficient: a small number next to a big word." },
            ],
          },
          contradiction: { evidence: 'bill' },
          objection: 'CHECK THE CLOUD BILL!',
          press: [
            { t: 'say', who: 'yuki', pose: 'sweat', text: 'It did seem low. But Brad said "extremely efficient infrastructure" and put it on a slide, so.' },
            { t: 'say', who: 'ada', pose: 'think', text: '(What did Nimbus actually invoice? All of it, not just the part that landed in 5100.)' },
          ],
          onCorrect: [
            { t: 'say', who: 'ada', pose: 'point', text: 'Nimbus invoiced $419,000. $9,000 is the staging cluster. The production cluster is the other $410,000.' },
            { t: 'say', who: 'yuki', pose: 'shock', text: '(Yuki\'s face has already apologized.) Four hundred and ten thousand?! Then where did it GO?' },
            { t: 'say', who: 'sam', pose: 'sweat', text: 'It works on my machine. My machine costs $410,000 a quarter. I see that now.' },
            { t: 'react', emoji: ['🔥', '☁️', '😱', '🦆'] },
          ],
        },
        {
          text: 'So the ledger gives a gross margin of 84%. I pulled it straight out. I never touch the mouse, so nothing got dragged.',
          press: [
            { t: 'say', who: 'yuki', pose: 'think', text: 'Alt, E, S, V. Paste values only. Lena says formulas are where feelings get in.' },
            { t: 'say', who: 'odalys', pose: 'happy', text: 'Finally. Someone raised correctly.' },
          ],
        },
        {
          text: 'Cost of revenue is hosting, support and payment fees. All three are in there. I checked the cost centers.',
          press: [
            { t: 'say', who: 'yuki', text: 'Cost center 5100 is hosting. I summed 5100. I did not look in the others. Why would hosting be in the others?' },
            { t: 'say', who: 'ada', pose: 'think', text: '(Why indeed.)' },
          ],
        },
      ],
      hints: [
        "Yuki's arithmetic is right. One of the inputs is too small to be true.",
        'Yuki says Nimbus charged $9,000 in total. You have the Nimbus invoice.',
        'It comes first. Present the Nimbus Cloud Invoice against statement 1, "That is everything Nimbus Cloud charged us".',
      ],
      wrong: [
        { t: 'say', who: 'yuki', pose: 'sweat', text: '(Yuki\'s face says no.) ...No. Sorry. I think no?' },
        { t: 'say', who: 'observer', text: 'Credibility deducted.' },
      ],
      replies: [
        {
          to: 'margin',
          steps: [
            { t: 'say', who: 'yuki', pose: 'sweat', text: 'That is my schedule. If it is wrong, then I am wrong, and my face went there first.' },
            { t: 'say', who: 'odalys', pose: 'think', text: 'It came out of the same ledger as the testimony. Of course the two of them get along.' },
          ],
        },
        {
          to: 'deck',
          steps: [
            { t: 'say', who: 'brad_navy', pose: 'happy', text: '"Extremely efficient infrastructure." I wrote that BEFORE the coat. Imagine me now.' },
            { t: 'say', who: 'observer', pose: 'think', text: 'That slide has a number and an adjective, and I came here with doubts about both.' },
          ],
        },
        {
          to: 'preread',
          steps: [
            { t: 'say', who: 'yuki', pose: 'shock', text: 'There was a PRE-READ?' },
            { t: 'say', who: 'bea', text: 'There was. It asks where the cloud bill is. It does not know. That is why it is asking.' },
          ],
        },
        {
          to: 'bill',
          steps: [
            { t: 'say', who: 'yuki', pose: 'sweat', text: 'That is what Nimbus sent us. I was talking about what I did in the ledger. I only did the ledger. Sorry.' },
          ],
        },
      ],
    },

    { t: 'say', who: 'observer', pose: 'think', text: 'Mr. Clarke audited the other cost centers. Did you find $410,000 lying about?' },

    {
      t: 'cross',
      title: 'A Lively Team',
      witness: 'desmond',
      statements: [
        {
          text: 'I reviewed People Ops: Team Offsites. $430,000 for the quarter. A lively team.',
          pressShout: 'ITEMIZE IT!',
          press: [
            { t: 'say', who: 'desmond', text: 'With pleasure. I do enjoy a ledger. Here is cost center 7200, line by line.' },
            { t: 'gain', evidence: 'ledger', text: '🎳 Ledger: Team Offsites added to your Evidence Drive.' },
            { t: 'say', who: 'hunch', pose: 'think', text: 'I also found how cloud tags become cost centers. Nobody has maintained it since 2021. Source attached.' },
            { t: 'gain', evidence: 'mapping', text: '🗺️ Cost-Center Mapping added to your Evidence Drive.' },
          ],
          adds: {
            text: 'Every line in it was a team offsite. Bowling. An escape room. Morale is not my department. Stamped.',
            define: {
              word: "offsite",
              steps: [
                { t: 'say', who: 'desmond', text: "Offsite: anything tagged \"offsite\". I read tags. Reading the lines is a separate engagement." },
              ],
            },
            contradiction: { evidence: 'ledger' },
            objection: 'READ LINE THREE!',
            press: [
              { t: 'say', who: 'desmond', text: 'I sampled two lines. Both were festive. I extrapolated.' },
              { t: 'say', who: 'ada', pose: 'think', text: '(He sampled the two small ones. What is the third line?)' },
            ],
            onCorrect: [
              { t: 'gain', evidence: 'mapping', text: '🗺️ Cost-Center Mapping added to your Evidence Drive.' },
              { t: 'say', who: 'ada', pose: 'point', text: 'Line three of Team Offsites: Nimbus Cloud, $410,000. The bowling was $1,200.' },
              { t: 'say', who: 'ada', text: 'That is not an event. That is the entire product, filed between an escape room and an agent.' },
              { t: 'say', who: 'desmond', pose: 'shock', text: 'I stamped a data center as a bowling night. In forty years I have never un-stamped twice in one engagement.' },
              { t: 'say', who: 'elliot', pose: 'think', text: 'For the record, I re-ran this whole ledger in DuckDB on my laptop. Four seconds. The laptop did not send an invoice.' },
              { t: 'say', who: 'brad_navy', pose: 'normal', text: 'DuckDB. So the duck is a database now. Hunch, is this one of yours?' },
              { t: 'say', who: 'hunch', pose: 'happy', text: 'No relation! I asked. It did not answer. It just returned the rows, which I respect.' },
              { t: 'react', emoji: ['🔥', '🎳', '😱', '🦆'] },
            ],
          },
        },
        {
          text: 'I signed my opinion letter: fairly stated, in all material respects. I own one letter. I change the date.',
          press: [
            { t: 'say', who: 'desmond', text: 'The escape room, I am told, was not escaped. That is immaterial.' },
            { t: 'say', who: 'desmond', pose: 'think', text: 'There is also $10,000 of tokens. An AI agent planned the offsite. It booked the escape room. It is filed under Team Offsites, naturally.' },
          ],
        },
      ],
      hints: [
        'Mr. Clarke is holding something back. Press him to itemize the cost center.',
        'He says every line was an offsite. You now have the ledger for that cost center.',
        'Present Ledger: Team Offsites against "Every line in it was a team offsite". Source: line three.',
      ],
      wrong: [
        { t: 'say', who: 'desmond', text: 'Immaterial. *stamps your evidence "FESTIVE"*' },
        { t: 'say', who: 'observer', text: 'Credibility deducted.' },
      ],
      replies: [
        {
          to: 'bill',
          steps: [
            { t: 'say', who: 'desmond', pose: 'smug', text: 'A bill from a cloud. I do not audit weather, madam.' },
            { t: 'say', who: 'odalys', pose: 'think', text: 'It says what we were charged. It does not say where in my ledger anybody put it.' },
          ],
        },
        {
          to: 'mapping',
          steps: [
            { t: 'say', who: 'desmond', pose: 'happy', text: '"Maintained by: nobody." I have tried to interview that chap for years. Never at his desk.' },
            { t: 'say', who: 'hunch', pose: 'think', text: 'It says where a tag would go. It does not say what went. Source: its two columns.' },
          ],
        },
        {
          to: 'margin',
          steps: [
            { t: 'say', who: 'desmond', text: 'A summary. I am very fond of summaries. They ask so little of one.' },
            { t: 'say', who: 'observer', text: 'It has one line for Team Offsites. A total does not tell me whether it was a party.' },
          ],
        },
        {
          to: 'ledger',
          steps: [
            { t: 'say', who: 'desmond', pose: 'smug', text: 'Total: $430,000. The very figure I gave you. I stand by a total. It is the lines that tire me.' },
          ],
        },
      ],
    },

    { t: 'say', who: 'odalys', pose: 'think', text: 'Four hundred and ten thousand dollars took a wrong turn in my ledger. I would like the street where it turned.' },
    {
      t: 'join',
      who: 'odalys',
      prompt: 'Join the cloud bill to the cost-center mapping, so each cluster shows why it landed where it did.',
      expect: 'one row per cluster',
      tables: [
        {
          title: 'Nimbus Cloud bill',
          icon: '☁️',
          head: ['cluster', 'tag', 'amount', 'landed in'],
          rows: [
            ['prod-offsite-us-east', 'offsite', '$410,000', '7200'],
            ['staging', 'platform', '$9,000', '5100'],
          ],
        },
        {
          title: 'Mapping (tags in use)',
          icon: '🗺️',
          head: ['tag', 'cost center', 'name'],
          rows: [
            ['platform', '5100', 'Hosting'],
            ['data', '5100', 'Hosting'],
            ['offsite', '7200', 'Team Offsites'],
          ],
        },
      ],
      answer: ['tag', 'tag'],
      onCorrect: [
        { t: 'say', who: 'ada', pose: 'point', text: 'On the tag: two clusters, two rows. "platform" goes to Hosting. "offsite" goes to Team Offsites.' },
        { t: 'say', who: 'ada', text: 'Production runs in our off-site region, so Hunter tagged it "offsite". The mapping heard "party".' },
        { t: 'say', who: 'elliot', pose: 'shock', text: 'One word, two meanings, zero owners.' },
        { t: 'say', who: 'odalys', pose: 'smug', text: 'So the ledger did exactly as it was told. It gets that from me.' },
      ],
      hints: [
        'I tried joining them on the amount. Nothing matched. It was very peaceful.',
        'The cost center is where a bill ends up, and two tags share one. Look for what the mapping reads before it decides.',
        'Tap "tag" in the Nimbus Cloud bill and "tag" in the Mapping, then present the join.',
      ],
      wrong: [
        { t: 'say', who: 'odalys', text: 'That is not one row per cluster. You have lost one or you have bought another. My tape will not print either.' },
        { t: 'say', who: 'observer', text: 'Credibility deducted. Joined, but not in a good way.' },
      ],
    },

    {
      t: 'present',
      who: 'observer',
      prompt: 'Show me gross margin with the cloud bill where it belongs.',
      answer: { evidence: 'margin', view: { cloud: 'cogs' } },
      objection: 'REMAP THE LEDGER!',
      onCorrect: [
        { t: 'say', who: 'ada', pose: 'point', text: 'With the cloud bill in cost of revenue: gross margin is 74%. Still good. Just not glowing.' },
        { t: 'say', who: 'ada', text: 'And Team Offsites spent $20,000. Half on bowling and a room they may still be in, half on the agent that booked it.' },
        {
          t: 'picture', caption: 'Somebody invited the data center to bowling night.', focus: 14, to: 78,
          alt: 'In a neon bowling alley, an enormous server rack in bowling shoes and a party hat has flattened its bench and lifts a ball. Small paper teammates cheer around its feet. Desmond and Yuki stare up at it in shock.',
        },
        { t: 'say', who: 'elliot', pose: 'happy', text: 'For the class: classify a cost by what it is FOR, not by what its tag happens to be called.' },
        { t: 'say', who: 'bea', pose: 'happy', text: 'Request 52a: closed. 74% I believe. 84% I would have had to visit the data center myself.' },
        { t: 'react', emoji: ['🎉', '💅', '🎉', '🦆'] },
      ],
      wrongCut: [{ t: 'say', who: 'bea', text: 'That view still files a data center under bowling. Move the cloud bill, then present. (No Credibility lost.)' }],
      hints: [
        'The cloud bill is real. It is filed in the wrong place. One piece of evidence lets you move it.',
        'Open the Gross Margin Build and switch "Cloud bill filed under" to cost of revenue.',
        'Present the Gross Margin Build with "Cost of revenue" selected.',
      ],
      wrong: [{ t: 'say', who: 'observer', text: 'That is not a margin.' }],
      replies: [
        {
          to: 'bill',
          steps: [
            { t: 'say', who: 'observer', text: '$419,000. That is a cost. I asked for a margin, and I would like it as a percentage.' },
            { t: 'say', who: 'yuki', pose: 'think', text: "It is one of the ingredients. (Yuki's face has already started the subtraction.)" },
          ],
        },
        {
          to: 'ledger',
          steps: [
            { t: 'say', who: 'desmond', pose: 'sweat', text: 'Must we look at that one again?' },
            { t: 'say', who: 'observer', pose: 'think', text: 'It tells me where the bill was. I asked what happens to the margin when it is moved.' },
          ],
        },
        {
          to: 'mapping',
          steps: [
            { t: 'say', who: 'elliot', pose: 'think', text: 'That is how the bill got lost. He would like to see the quarter with the bill found.' },
          ],
        },
      ],
    },

    { t: 'say', who: 'bea', pose: 'point', text: 'Request 52c. The last one. I am not worried about this cloud bill any more. I am worried about the next one.' },
    {
      t: 'present',
      who: 'bea',
      prompt: 'A new cluster goes up tomorrow and nobody tags it. Show me where its bill gets filed. Source.',
      answer: { evidence: 'mapping' },
      objection: 'READ THE LAST ROW!',
      onCorrect: [
        { t: 'say', who: 'ada', pose: 'point', text: 'The last row of the mapping. Anything untagged goes to 7200. People Ops: Team Offsites.' },
        { t: 'say', who: 'ada', text: 'The next surprise is already filed. Under bowling.' },
        { t: 'say', who: 'elliot', pose: 'think', text: 'Never give "unknown" a default home. Give it a queue, and a person who has to look at it.' },
        { t: 'say', who: 'bea', pose: 'happy', text: 'Request 52c: closed. I will be reading that row to my partners. They enjoy horror.' },
        { t: 'say', who: 'yuki', pose: 'happy', text: '(Yuki\'s face is relieved before Yuki is.) I am going to check all the cost centers now. With the keyboard.' },
        { t: 'react', emoji: ['🗺️', '🎳', '😱', '🦆'] },
      ],
      hints: [
        'I looked up where untagged costs go. I did not enjoy it. Source: something you already hold.',
        'One document turns cloud tags into cost centers. It has a row for costs with no tag at all.',
        'Present the Cost-Center Mapping. Source: its last row.',
      ],
      wrong: [
        { t: 'say', who: 'bea', text: 'That does not say where an untagged cost goes. Source, Ms. Query.' },
        { t: 'say', who: 'observer', text: 'Credibility deducted.' },
      ],
      replies: [
        {
          to: 'ledger',
          steps: [
            { t: 'say', who: 'bea', text: 'That is where the last bill went. I asked about a cluster that does not exist yet.' },
          ],
        },
        {
          to: 'bill',
          steps: [
            { t: 'say', who: 'sam', pose: 'sweat', text: 'Both of those have a tag. I checked. One of them is a terrible tag, but it HAS one.' },
          ],
        },
        {
          to: 'margin',
          steps: [
            { t: 'say', who: 'yuki', pose: 'sweat', text: "That is last quarter. She is asking about tomorrow. (Yuki's face would like tomorrow to wait.)" },
          ],
        },
      ],
    },

    { t: 'say', who: 'observer', pose: 'happy', text: 'Mx. Tanabe is NOT GUILTY. They summed the ledger. The ledger was at a bowling alley.' },
    { t: 'say', who: 'sam', pose: 'sweat', text: 'Can a tag hold a mug? I nominate "offsite". Hunter named it. I only kept it alive.' },
    { t: 'say', who: 'observer', pose: 'smug', text: 'Granted. Ship the mug off-site. The region, not the bowling.' },
    { t: 'say', who: 'brad_navy', pose: 'sweat', text: "(retitles his slide 'Key Wins'. Tags it 'offsite'. It is billed to People Ops. Dramatically.)" },
    { t: 'say', who: 'brad_navy', pose: 'sweat', text: "(checks the collar of the sample for a tag. There is one. It says 'do not wear near customers'.)" },
    {
      t: 'end',
      title: 'Reconciled!',
      text: 'Action items: Rename the tag and own the mapping (Sam). Give untagged costs a review queue, not a home (Elliot). Escape the escape room (People Ops). Follow up (nobody).',
      choices: [
        { id: 'tag', label: 'Rename the tag and own the mapping (Sam)' },
        { id: 'queue', label: 'Give untagged costs a review queue, not a home (Elliot)' },
        { id: 'escape', label: 'Escape the escape room (People Ops)' },
      ],
    },
  ],
};
