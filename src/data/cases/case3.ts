import type { Case, ChartView } from '../../engine/types';
import { cast } from '../cast';

/**
 * Case 3: The Case of the Winning Test.
 * Truth: Dana's checkout redesign won its A/B test and really is better.
 * Overall conversion fell after launch only because a TikTok campaign flooded
 * the site with mobile visitors, who convert less. Split by device, conversion
 * went UP on both desktop and mobile (Simpson's paradox).
 */

const WEEKS = ['Wk 1', 'Wk 2', 'Wk 3 (ship)', 'Wk 4', 'Wk 5'];
// Visits in thousands and conversion in %, by device. Mobile share jumps from 30% to 70% in week 3.
const VISITS = { desktop: [35, 36, 42, 45, 44], mobile: [15, 16, 98, 105, 104] };
const CONV = { desktop: [5.0, 5.1, 5.6, 5.7, 5.7], mobile: [1.5, 1.4, 1.9, 2.0, 2.0] };
const TOTAL_VISITS = VISITS.desktop.map((d, i) => d + VISITS.mobile[i]!);
const TOTAL_CONV = TOTAL_VISITS.map((t, i) => Math.round(((VISITS.desktop[i]! * CONV.desktop[i]! + VISITS.mobile[i]! * CONV.mobile[i]!) / t) * 10) / 10);

function series(v: ChartView) {
  const conv = v.metric !== 'visits';
  const unit = conv ? CONV : VISITS;
  if (v.split === 'device') {
    return [
      { name: 'Desktop', values: unit.desktop, color: '#74c0fc' },
      { name: 'Mobile', values: unit.mobile, color: '#ffa94d' },
    ];
  }
  return [{ name: conv ? 'Conversion, all visitors' : 'Visits, all', values: conv ? TOTAL_CONV : TOTAL_VISITS, color: '#ff8787' }];
}

export const case3: Case = {
  id: 'winning-test',
  number: 3,
  title: 'The Case of the Winning Test',
  tagline: "The A/B test said Dana's checkout wins. So why did conversion drop?",
  player: 'ada',
  sidekick: 'hunch',
  season: 'A',
  cast,
  evidence: {
    checkout: {
      id: 'checkout',
      name: 'Checkout Dashboard',
      icon: '🛒',
      summary: 'Weekly checkout metrics. The new design shipped in week 3.',
      detail: 'Dashboard: "Checkout Health"\nConversion = orders ÷ visits.\n\nYou can re-cut this chart: change the metric and how it splits.',
      chart: {
        labels: WEEKS,
        controls: [
          { id: 'metric', label: 'Metric', options: [{ id: 'conversion', label: 'Conversion %' }, { id: 'visits', label: 'Visits (K)' }] },
          { id: 'split', label: 'Split by', options: [{ id: 'none', label: 'Total' }, { id: 'device', label: 'Device' }] },
        ],
        series,
        note: (v) => {
          if (v.metric === 'visits') {
            return v.split === 'device'
              ? 'Mobile visits jumped from 16K to 98K in week 3. Desktop barely moved.'
              : 'Total visits nearly tripled in week 3.';
          }
          return v.split === 'device'
            ? 'Split by device, conversion went UP after the redesign on both desktop and mobile.'
            : 'Overall conversion fell from 4.0% to 3.1% after week 3.';
        },
      },
    },
    abtest: {
      id: 'abtest',
      name: 'A/B Test Readout',
      icon: '🧪',
      pic: 'ab_readout',
      summary: "The experiment that tested Dana's checkout.",
      detail: 'Experiment: checkout-redesign\nRan: 14 days, 50/50 split, every device\n\nOverall:  A 4.0%  →  B 4.5%   (+12%)\nDesktop:  A 5.1%  →  B 5.6%   (+10%)\nMobile:   A 1.4%  →  B 1.9%   (+36%)\n\nVerdict: B wins on every device. Ship it.\n\nAnalyst: R. Prior. Intervals on page two.',
    },
    calendar: {
      id: 'calendar',
      name: 'Marketing Calendar',
      icon: '📅',
      summary: 'What marketing launched and when.',
      detail: 'Week 3: "Checkout Chaos" campaign launches on TikTok (owner: Chip)\nAudience: mobile, 18-24, "vibes-based shoppers"\nGoal: ALL the traffic\n\nWeek 4: Swag order (200 tote bags, 1 Shame Mug replacement handle)',
    },
    figma: {
      id: 'figma',
      name: "Dana's Figma Comments",
      icon: '🎨',
      summary: 'Printed out by Brad as "evidence".',
      detail: '// moved the Pay button above the fold\n// removed 3 of the 5 "Are you sure?" popups\n// respectfully, the old button was the color of regret',
    },
    mug: {
      id: 'mug',
      name: 'The Shame Mug',
      icon: '☕',
      summary: 'Recently returned from Greenwich.',
      detail: '"World\'s Okayest PM." Chipped. Now with a customs sticker.\nLast awarded to: UTC.',
    },
  },
  startingEvidence: ['checkout', 'abtest', 'calendar', 'figma', 'mug'],
  steps: [
    { t: 'narrate', text: 'Monday, 9:04 AM.' },
    { t: 'slack', who: 'skyler', channel: 'exec-channel', text: 'conversion is down 25%. who touched checkout' },
    { t: 'slack', who: 'dana', channel: 'exec-channel', text: '// i touched checkout. on purpose. there was a test.' },
    { t: 'slack', who: 'chip', channel: 'exec-channel', text: 'Unrelated: has anyone seen our traffic lately? Enormous. You are welcome.' },
    { t: 'react', emoji: ['👀', '🛒', '😬', '🦆'], by: ['brad', 'dana', 'sam', '?'] },

    { t: 'scene', spot: 'overview' },
    { t: 'narrate', text: '12:00 PM. The QBR Tribunal. The Shame Mug is back from Greenwich, with a customs sticker.' },
    { t: 'say', who: 'skyler', text: "Order! Two weeks ago we shipped Dana's new checkout. Since then, conversion is down. Brad says it's her design." },
    { t: 'say', who: 'dana', pose: 'think', text: '// for the record, the old checkout had five "Are you sure?" popups. I was sure.' },
    { t: 'say', who: 'ada', pose: 'think', text: '(Dana speaks entirely in Figma comments. You get used to it.)' },
    { t: 'say', who: 'brad', pose: 'smug', text: 'Design is subjective, Skyler. Conversion is not. I made a slide. The arrow is pointing down. At Dana.' },
    { t: 'say', who: 'hunch', pose: 'happy', text: 'My analysis blames the button. I have no data on the button. I have a feeling about the button.' },
    { t: 'say', who: 'brad', pose: 'happy', text: 'First, the slide. Conversion, before Dana and after Dana. I added an arrow so nobody gets lost.' },
    { t: 'say', who: 'hunch', pose: 'happy', text: 'Another Brad slide. You know the drill: object to the PART that misleads.' },
    { t: 'if', fix: 'nine-am-midnight:label', then: [
      { t: 'say', who: 'brad', pose: 'sweat', text: 'And before you ask: Pacific time. It says so in the corner. You made us print the clock on everything.' },
    ] },
    { t: 'if', fix: 'nine-am-midnight:convert', then: [
      { t: 'say', who: 'sam', pose: 'happy', text: 'The Sales Leaderboard is on Pacific now, by the way. It took one line. Hunter left a TODO for it.' },
    ] },
    { t: 'if', fix: 'nine-am-midnight:read', then: [
      { t: 'say', who: 'skyler', pose: 'smug', text: 'I read past section 4.2, as promised. Section 4.3 is about parking. I have thoughts.' },
    ] },
    {
      t: 'chartcrime',
      who: 'brad',
      prompt: 'Conversion fell off the page, Skyler. Look how far that line drops. All the way to the floor!',
      slide: {
        title: 'CHECKOUT CONVERSION: IN FREEFALL',
        kind: 'line',
        x: ['Wk 1', 'Wk 2', 'Wk 3', 'Wk 4', 'Wk 5'],
        y: [4.0, 4.0, 3.0, 3.1, 3.1],
        yFrom: 2.9,
        yTo: 4.1,
        unit: '%',
        arrow: 'down',
        foot: 'Source: Checkout Dashboard. Slide by Brad. Arrow by Brad.',
      },
      answer: 'yaxis',
      crime: 'Truncated axis',
      fixed: { title: 'Checkout conversion', kind: 'line', x: ['Wk 1', 'Wk 2', 'Wk 3', 'Wk 4', 'Wk 5'], y: [4.0, 4.0, 3.0, 3.1, 3.1], yFrom: 0, yTo: 5, unit: '%', labels: true, foot: 'Source: Checkout Dashboard. Axis starts at zero.' },
      fixedNote: 'From zero, conversion drops by a quarter: 4.0% to 3.0%. A real drop. Not a freefall.',
      onCorrect: [
        { t: 'say', who: 'ada', pose: 'point', text: 'Your axis starts at 2.9%, Brad. The line does not fall to the floor. You raised the floor.' },
        { t: 'say', who: 'dana', pose: 'smug', text: '// the y-axis is doing a lot of work here. suggestion: start at zero.' },
        { t: 'say', who: 'brad', pose: 'sweat', text: 'It is still DOWN. The arrow stays.' },
        { t: 'say', who: 'ada', pose: 'think', text: '(It is. Four percent to three is real, and I still have to explain it. But now we are arguing about the right size of problem.)' },
      ],
      hints: [
        'That is a very steep line. I love a steep line. Steep means important.',
        'How far did conversion really fall? Read the numbers down the left side of the slide.',
        'Tap the left axis. It starts at 2.9%, not at zero.',
      ],
      wrong: [
        { t: 'say', who: 'skyler', pose: 'think', text: 'That part looks fine to me, Ada. To be fair, I am looking at the arrow.' },
        { t: 'say', who: 'brad', pose: 'smug', text: 'I checked that part personally. With the arrow.' },
      ],
    },

    { t: 'say', who: 'hunch', pose: 'happy', text: 'Two tips. WATCH a statement in slow motion: Brad has a tell. And charts can be re-cut during testimony. Present the exact view.' },
    {
      t: 'cross',
      title: 'The Checkout Crash',
      witness: 'brad',
      statements: [
        {
          text: "Dana's new checkout shipped at the start of week 3.",
          press: [{ t: 'say', who: 'brad', text: "Week 3. I remember because I'd just bought a standing desk. Big week for everyone." }],
        },
        {
          text: 'Since then, overall conversion fell from 4.0% to 3.1%.',
          pressShout: 'DEFINE CONVERSION!',
          press: [
            { t: 'say', who: 'brad', pose: 'smug', text: 'Orders divided by visits. Even I know that one.' },
            { t: 'say', who: 'ada', pose: 'think', text: '(Orders divided by visits. So if the visits changed, the ratio changes too...)' },
          ],
        },
        {
          text: 'Directionally, nothing else changed that week. Same traffic, same customers.',
          tell: {
            word: 'Directionally',
            steps: [
              { t: 'narrate', text: "(In slow motion: as Brad says \"directionally\", one hand drifts up and straightens his tie.)" },
              { t: 'say', who: 'ada', pose: 'think', text: '(A tell. He fixes his tie on that word. He has not actually looked at the traffic.)' },
              { t: 'say', who: 'hunch', pose: 'happy', text: 'My analysis agrees! Either he has not checked, or his tie is crooked. Possibly both.' },
            ],
          },
          contradiction: { evidence: 'checkout', view: { metric: 'visits' } },
          // The calendar says what else changed that week, so it breaks "nothing else changed" just as well.
          also: [{ evidence: 'calendar' }],
          wrongCut: [
            { t: 'say', who: 'hunch', pose: 'think', text: 'Right chart! Wrong cut. Brad said "same traffic", so show him the traffic. (No Credibility lost.)' },
          ],
          objection: 'PULL UP THE TRAFFIC!',
          press: [
            { t: 'say', who: 'brad', text: "Same people, same site, same everything. Except Dana's button, which is now a different color." },
            { t: 'say', who: 'dana', pose: 'smug', text: '// it was the color of regret' },
          ],
          onCorrect: [
            { t: 'say', who: 'ada', pose: 'point', text: 'Same traffic? Visits nearly tripled in week 3. From 52 thousand to 140 thousand.' },
            { t: 'say', who: 'ada', text: 'And almost all of the new visitors came from phones.' },
            { t: 'say', who: 'brad', pose: 'shock', text: "Where did all those people come from?! Nobody tells me anything! I'm the VP of Growth!" },
            { t: 'say', who: 'chip', pose: 'happy', text: 'That was me! "Checkout Chaos" on TikTok. I had a customer who said it slapped.' },
            { t: 'react', emoji: ['🔥', '📱', '👀', '🦆'] },
          ],
        },
        {
          text: 'Her design confuses people. Mug to Dana.',
          replies: [
            {
              to: 'checkout', view: { metric: 'conversion', split: 'device' }, fair: true,
              steps: [
                { t: 'say', who: 'dana', pose: 'happy', text: '// up on desktop. up on mobile. thank you.' },
                { t: 'say', who: 'skyler', pose: 'think', text: 'So nobody looks confused. Then why did the total fall? Something other than the design must have changed.' },
              ],
            },
            {
              to: 'abtest', fair: true,
              steps: [
                { t: 'say', who: 'dana', pose: 'smug', text: '// b won on every device. i have it framed.' },
                { t: 'say', who: 'skyler', pose: 'think', text: 'That says it was fine during the test. Brad is talking about the weeks after it, so I still need those.' },
              ],
            },
          ],
          press: [{ t: 'say', who: 'skyler', text: 'Brad, every one of your testimonies ends with "mug to someone".' }],
        },
      ],
      hints: [
        "Have you considered that conversion is just a feeling? I'm told it's mostly a feeling.",
        'Brad says traffic was the same. The Checkout Dashboard can show visits, not just conversion.',
        'Open the Checkout Dashboard, set "Metric" to "Visits (K)", and present it on statement 3.',
      ],
      wrong: [
        { t: 'say', who: 'skyler', pose: 'think', text: "That doesn't contradict anything, Ada. And it's 12:14." },
        { t: 'say', who: 'brad', pose: 'smug', text: 'Bold choice. Like a button color.' },
      ],
      replies: [
        {
          to: 'checkout',
          steps: [
            { t: 'say', who: 'brad', pose: 'happy', text: 'I love that chart. I drew an arrow on it. I would marry that arrow.' },
            { t: 'say', who: 'skyler', pose: 'think', text: 'You have flipped every switch on it, Ada, and he is still smiling. That is not a good sign.' },
          ],
        },
        {
          to: 'abtest',
          steps: [
            { t: 'say', who: 'brad', pose: 'smug', text: 'B won. Good for B. I am talking about what happened AFTER B won.' },
            { t: 'say', who: 'skyler', text: 'The test was over before we shipped, Ada. It cannot tell me about the weeks after that.' },
          ],
        },
        {
          to: 'figma',
          steps: [
            { t: 'say', who: 'brad', pose: 'shock', text: 'I printed those out! In color! They were supposed to help ME!' },
            { t: 'say', who: 'dana', pose: 'smug', text: '// they are comments about buttons. they are very good comments. they are not proof.' },
          ],
        },
        {
          to: 'calendar',
          steps: [
            { t: 'say', who: 'brad', pose: 'think', text: '200 tote bags in week 4. I have mine. I keep my other tote bags in it.' },
            { t: 'say', who: 'skyler', text: 'I can see marketing was busy, Ada. I cannot see what was wrong with that last sentence.' },
          ],
        },
      ],
    },

    { t: 'say', who: 'brad', pose: 'point', text: "Fine, more traffic. But the TOTAL conversion still dropped! The total is the truth! Chip, tell them what mobile people are like!" },

    {
      t: 'cross',
      title: 'The Campaign',
      witness: 'chip',
      statements: [
        {
          text: 'My campaign brought in a flood of mobile shoppers. Huge win. My idea.',
          press: [{ t: 'say', who: 'chip', pose: 'happy', text: "Top of funnel, baby! I had a customer who said I'm \"the funnel guy.\"" }],
        },
        {
          text: "Mobile shoppers buy less than desktop shoppers. Always have. I had a customer who said so.",
          pressShout: 'SAMPLE SIZE?!',
          press: [
            { t: 'say', who: 'chip', text: 'One customer. But a very confident one.' },
            { t: 'say', who: 'ada', pose: 'think', text: "(Annoyingly, he's right about this part. Phones convert lower. That's normal.)" },
          ],
        },
        {
          text: "But Dana's design made it worse for phones. Mobile people hate it. You can see it in the total.",
          contradiction: { evidence: 'abtest' },
          bonus: {
            answer: { evidence: 'checkout', view: { metric: 'conversion', split: 'device' } },
            steps: [
              { t: 'say', who: 'ada', pose: 'point', text: 'Since the redesign, phones convert better, not worse. 1.4% in week 2. 2.0% by week 5.' },
              { t: 'say', who: 'chip', pose: 'sweat', text: 'That is just MY shoppers! They came from TikTok! They are better shoppers!' },
              { t: 'say', who: 'ada', pose: 'think', text: '(Fair. The crowd and the design changed in the same week. I need both designs shown to the same crowd.)' },
            ],
          },
          objection: 'OBJECTION!',
          press: [
            { t: 'say', who: 'chip', pose: 'sweat', text: "Look, I'm a sales guy. If the number goes down, somebody's design did it. That's just sales." },
            { t: 'say', who: 'dana', pose: 'think', text: '// we tested it on phones. there is a readout. nobody reads the readout.' },
          ],
          onCorrect: [
            { t: 'say', who: 'ada', pose: 'point', text: 'The A/B test ran on every device. On phones, the new design beat the old one: 1.9% versus 1.4%.' },
            { t: 'say', who: 'ada', text: 'It won on desktop too. "B wins on every device."' },
            { t: 'say', who: 'chip', pose: 'shock', text: 'Nobody reads the readout! Why does the readout have FACTS in it?!' },
            { t: 'say', who: 'remi', pose: 'sweat', text: 'Remi Prior, data science. I wrote the readout.' },
            { t: 'say', who: 'remi', pose: 'think', text: 'There is a confidence interval on page two. Nobody has ever reached page two.' },
          ],
        },
      ],
      hints: [
        'Did you know 73% of statistics are made up? Including that one.',
        'Chip says the design is worse on phones. Was the design ever tested on phones?',
        'Go to statement 3 and present the A/B Test Readout.',
      ],
      wrong: [
        { t: 'say', who: 'chip', pose: 'think', text: "I don't see how that's relevant, and I've seen a LOT of slides." },
        { t: 'say', who: 'skyler', text: "Ada. I have a hard stop at 12:30. Credibility: docked." },
      ],
      replies: [
        {
          to: 'calendar',
          steps: [
            { t: 'say', who: 'chip', pose: 'happy', text: '"Goal: ALL the traffic." And who delivered? This guy! Thank you for reading it out loud!' },
            { t: 'say', who: 'skyler', pose: 'think', text: 'We know he had a campaign, Ada. He opened with it. He would close with it if I let him.' },
          ],
        },
        {
          to: 'checkout',
          steps: [
            { t: 'say', who: 'chip', pose: 'think', text: 'I see a line going somewhere. In sales we call that a journey.' },
            { t: 'say', who: 'skyler', text: 'It shows me that a number moved, Ada. It does not show me who pushed it.' },
          ],
        },
        {
          to: 'figma',
          steps: [
            { t: 'say', who: 'chip', pose: 'sweat', text: 'I had a customer who liked those popups. He was never sure.' },
            { t: 'say', who: 'dana', pose: 'smug', text: '// noted. he has been moved to the backlog.' },
          ],
        },
      ],
    },

    { t: 'say', who: 'skyler', pose: 'think', text: "I'm confused. The design wins on desktop. It wins on mobile. But the total goes DOWN? That's not how winning works." },
    { t: 'say', who: 'brad', pose: 'smug', text: 'Exactly. Math is on my side for once.' },
    { t: 'say', who: 'hunch', pose: 'happy', text: 'This one has a name! Statisticians call it Simpson\'s paradox. Re-cut the conversion chart so Skyler can see it.' },

    {
      t: 'present',
      who: 'skyler',
      prompt: 'Then show me what really happened to conversion since the redesign.',
      answer: { evidence: 'checkout', view: { metric: 'conversion', split: 'device' } },
      objection: 'SPLIT IT UP!',
      onCorrect: [
        { t: 'say', who: 'ada', pose: 'point', text: 'Split by device, conversion went UP after the redesign. Desktop: 5.1% to 5.7%. Mobile: 1.4% to 2.0%.' },
        { t: 'say', who: 'ada', text: "The total went down because the mix changed. Before the campaign, 3 in 10 visitors were on phones. After, 7 in 10." },
        { t: 'say', who: 'ada', text: 'Phones convert lower, so flooding the site with phones drags the average down, even while every group is improving.' },
        { t: 'say', who: 'brad', pose: 'shock', text: 'So the total... was LYING?!' },
        { t: 'say', who: 'ada', pose: 'smug', text: "The total wasn't lying. It mixed two crowds together and called them one customer." },
        {
          t: 'picture', caption: 'The average customer was two crowds in one coat.', focus: 50,
          alt: 'Ada holds open the enormous trench coat of a very tall customer. Inside are two crowds of small paper people: a few with laptops at the top, and a great many with phones below. Dana smiles with her arms folded. Brad drops his papers.',
        },
        { t: 'say', who: 'dana', pose: 'happy', text: '// told you. color of regret.' },
        { t: 'react', emoji: ['🎉', '📈', '🎨', '🦆'] },
      ],
      wrongCut: [
        { t: 'say', who: 'hunch', pose: 'think', text: "Right chart! Wrong cut. Show conversion, and split it so each group gets its own line. (No Credibility lost.)" },
      ],
      hints: [
        "Have you tried a pie chart? I keep suggesting this. Nobody ever tries the pie chart.",
        'The total mixes desktop and mobile together. What does conversion look like for each device separately?',
        'Open the Checkout Dashboard, set "Metric" to "Conversion %" and "Split by" to "Device", then present.',
      ],
      wrong: [{ t: 'say', who: 'skyler', text: "That's not conversion, Ada. Show me conversion." }],
      replies: [
        {
          to: 'abtest',
          steps: [
            { t: 'say', who: 'skyler', pose: 'think', text: 'That is how it did in the test. I asked how it has done since.' },
            { t: 'say', who: 'remi', pose: 'sweat', text: 'While it is out, could somebody please turn to page two?' },
          ],
        },
        {
          to: 'calendar',
          steps: [
            { t: 'say', who: 'skyler', pose: 'think', text: 'That explains why they came, Ada. I asked whether they bought anything.' },
            { t: 'say', who: 'chip', pose: 'happy', text: 'So we all agree that I am the reason they came. I will wait in the glory.' },
          ],
        },
        {
          to: 'figma',
          steps: [
            { t: 'say', who: 'dana', pose: 'think', text: '// flattered. but there is no "after" in this file. it is all buttons.' },
          ],
        },
      ],
    },

    { t: 'say', who: 'skyler', pose: 'happy', text: 'This tribunal finds Dana Kern... NOT GUILTY! The checkout stays.' },
    { t: 'react', emoji: ['🎉', '🎉', '🛒', '🦆'] },
    { t: 'say', who: 'skyler', pose: 'think', text: 'Which leaves the Shame Mug.' },
    { t: 'say', who: 'chip', pose: 'sweat', text: 'Can a traffic mix hold a mug? Asking for a campaign.' },
    { t: 'say', who: 'skyler', pose: 'smug', text: "Granted. Chip will hold the mug on the campaign's behalf. The tote bags can keep it company." },
    { t: 'say', who: 'brad', pose: 'sweat', text: "(retitles his slide 'Key Learnings'. Insists it still wins in every segment. Dramatically.)" },
    {
      t: 'end',
      title: 'Not guilty!',
      text: 'Action items: Report conversion by device (Ada). Tell Brad about campaigns (Chip). Read the readout (everyone). Follow up (nobody).',
    },
  ],
};
