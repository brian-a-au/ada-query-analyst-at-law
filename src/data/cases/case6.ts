import type { Case, ChartView } from '../../engine/types';
import { cast } from '../cast';

/**
 * Case 6: The Case of the Free Trial That Never Ended.
 * Truth: trial-to-paid conversion fell from 20% to about 6% the week Ingrid's
 * campaign launched, but her campaign converts fine. A 2021 podcast coupon,
 * HUSTLE100 (100% off, forever, never expires), was posted on a deals forum the
 * same week. Thousands signed up with it and never need to pay.
 * Re-cut the trials chart by coupon code to see it.
 */

const WEEKS = ['Wk 1', 'Wk 2', 'Wk 3', 'Wk 4', 'Wk 5', 'Wk 6'];
// New trials per week and trial-to-paid conversion %, by coupon code.
const SIGNUPS = { none: [400, 410, 400, 420, 410, 400], sigh: [40, 45, 300, 320, 310, 300], hustle: [5, 5, 900, 1400, 1700, 1900] };
const CONV = { none: [20, 21, 20, 20, 21, 20], sigh: [22, 22, 22, 23, 22, 23], hustle: [0, 0, 0, 0, 0, 0] };
const TOTAL_SIGNUPS = WEEKS.map((_, i) => SIGNUPS.none[i]! + SIGNUPS.sigh[i]! + SIGNUPS.hustle[i]!);
const TOTAL_CONV = WEEKS.map((_, i) => Math.round(((SIGNUPS.none[i]! * CONV.none[i]! + SIGNUPS.sigh[i]! * CONV.sigh[i]!) / TOTAL_SIGNUPS[i]!) * 10) / 10);

function series(v: ChartView) {
  const d = v.metric === 'signups' ? SIGNUPS : CONV;
  if (v.split === 'coupon') {
    return [
      { name: 'No code', values: d.none, color: '#74c0fc' },
      { name: 'TRYSIGH', values: d.sigh, color: '#69db7c' },
      { name: 'HUSTLE100', values: d.hustle, color: '#ff8787' },
    ];
  }
  return [{ name: v.metric === 'signups' ? 'New trials, all' : 'Trial-to-paid, all', values: v.metric === 'signups' ? TOTAL_SIGNUPS : TOTAL_CONV, color: '#ffd43b' }];
}

export const case6: Case = {
  id: 'endless-trial',
  number: 6,
  title: 'The Case of the Free Trial That Never Ended',
  tagline: 'Trials are up. Paying customers are up. Conversion is down. Pick two.',
  player: 'ada',
  sidekick: 'hunch',
  season: 'A',
  set: 'blimp', // a blimp drifts past the glass
  cast,
  evidence: {
    trials: {
      id: 'trials',
      name: 'Trials Dashboard',
      icon: '⏳',
      summary: 'Weekly free trials and how many turn into paying customers.',
      detail: 'Dashboard: "Trial Funnel"\nTrial-to-paid = trials that became paying ÷ trials started.\nA week is added once its trials have ended.\n\nYou can re-cut this chart: change the metric and how it splits.',
      chart: {
        labels: WEEKS,
        controls: [
          { id: 'metric', label: 'Metric', options: [{ id: 'conv', label: 'Trial-to-paid %' }, { id: 'signups', label: 'New trials' }] },
          { id: 'split', label: 'Split by', options: [{ id: 'none', label: 'Total' }, { id: 'coupon', label: 'Coupon code' }] },
        ],
        series,
        note: (v) => {
          if (v.split === 'coupon') {
            return v.metric === 'signups'
              ? 'HUSTLE100 trials went from 5 a week to 1,900. TRYSIGH jumped once, at launch, and then held. No code is steady.'
              : 'TRYSIGH converts at 22–23%. No code: 20%. HUSTLE100: 0%, every week.';
          }
          return v.metric === 'signups' ? 'Total new trials went from 445 a week to 2,600.' : 'Overall trial-to-paid fell from 20% to under 6% starting in week 3.';
        },
      },
    },
    ledger: {
      id: 'ledger',
      name: "Odalys's Ledger Tape",
      icon: '🧾',
      pic: 'ledger_tape',
      summary: 'New paying subscriptions per week, on calculator tape.',
      detail: 'NEW PAID SUBSCRIPTIONS\n\nWk 1    89\nWk 2    96\nWk 3   146\nWk 4   158\nWk 5   154\nWk 6   149\n\nReconciled by hand. Twice. — O.R.',
    },
    brief: {
      id: 'brief',
      name: 'Campaign Brief',
      icon: '📢',
      summary: 'Ingrid\'s campaign: "Try Before You Sigh."',
      detail: '"TRY BEFORE YOU SIGH."\n\nLaunched: week 3\nCode: TRYSIGH (live early, for friends of the blimp)\nOffer: 14-day free trial, then standard pricing\nChannels: billboards, bus shelters, one blimp',
    },
    forum: {
      id: 'forum',
      name: 'DealGoblins Forum Post',
      icon: '👺',
      summary: 'A post on a bargain-hunting forum, from week 3.',
      detail: 'DealGoblins › Software › Freebies\n\n"Synergyly FREE FOREVER code still works lol"\n4,812 upvotes\n\nTop comment: "my whole dorm is on it"\nReply: "is this legal" / "its a coupon, not a crime"',
    },
    coupon: {
      id: 'coupon',
      name: 'Coupon: HUSTLE100',
      icon: '🎟️',
      pic: 'coupon_hustle',
      summary: 'One row from the coupons table.',
      detail: 'Code: HUSTLE100\nCreated: March 2021, for an ad read on the "Disrupt Your Morning" podcast\n\nDiscount: 100%\nDuration: forever\nExpires: never\nMax uses: unlimited\n\nNote: "will switch off after the ad airs. (Hunter)"',
    },
    mug: {
      id: 'mug',
      name: 'The Shame Mug',
      icon: '☕',
      summary: 'Waiting for a pop-up to love it.',
      detail: '"World\'s Okayest PM." Chipped.\nLast awarded to: the NPS pop-up.',
    },
  },
  startingEvidence: ['trials', 'ledger', 'brief', 'forum', 'mug'],
  steps: [
    { t: 'narrate', text: 'Monday, 9:02 AM.' },
    { t: 'slack', who: 'skyler', channel: 'exec-channel', text: 'trial conversion is 6%. it was 20%. who broke marketing' },
    { t: 'slack', who: 'ingrid', channel: 'exec-channel', text: 'Nothing is broken. Trials are up. "Try Before You Sigh" is working.' },
    { t: 'slack', who: 'odalys', channel: 'exec-channel', text: 'Paying customers are also up. I have the tape. Per my last email.' },
    { t: 'react', emoji: ['👀', '⏳', '😬', '🦆'], by: ['brad', 'ingrid', 'odalys', '?'] },

    { t: 'scene', spot: 'overview' },
    { t: 'narrate', text: '12:00 PM. The QBR Tribunal. Outside, a blimp drifts past. It says "TRY BEFORE YOU SIGH."' },
    { t: 'say', who: 'skyler', text: "Order! Since Ingrid's campaign launched, trial-to-paid conversion has collapsed. Brad says her ads attract freeloaders." },
    { t: 'say', who: 'skyler', pose: 'smug', text: 'So the accused is Ingrid Halvorsen. If guilty: the mug. And we return the blimp.' },
    { t: 'say', who: 'ingrid', pose: 'smug', text: 'Innocent. Iconic. Airborne.' },
    { t: 'say', who: 'elliot', pose: 'smug', text: "Elliot Tanaka-Hughes, analytics engineering. I'm sitting with the defense today. I'd like to see somebody show their work." },
    { t: 'say', who: 'ada', pose: 'happy', text: '(Elliot taught high-school math for nine years before he built our data models. He still grades everything. In red pen.)' },
    { t: 'say', who: 'brad', pose: 'smug', text: 'Blimps attract tourists, Skyler. Not buyers. I made a slide. It is a blimp, crossed out.' },
    { t: 'say', who: 'ingrid', pose: 'smug', text: 'Trials are up, Brad. That is product-market fit. From the air.' },
    { t: 'say', who: 'elliot', pose: 'think', text: 'Free has product-market fit with everyone. Paying is the test.' },
    { t: 'say', who: 'hunch', pose: 'happy', text: "Conversion is down, so the newest thing did it. That's just logic. I'm very good at logic." },

    {
      t: 'cross',
      title: 'The Freeloaders',
      witness: 'brad',
      statements: [
        {
          text: 'Ingrid\'s campaign launched in week 3. "Try Before You Sigh."',
          press: [{ t: 'say', who: 'brad', text: "It launched over my parking spot. The blimp blocked it. From above. Somehow." }],
        },
        {
          text: 'Since that week, trial-to-paid conversion has fallen off a cliff. 20% down to 6%.',
          pressShout: "WHERE'S THE DENOMINATOR?!",
          press: [
            { t: 'say', who: 'brad', pose: 'sweat', text: 'You ALWAYS ask that! Fine. Paying customers divided by trials started. Happy?' },
            { t: 'say', who: 'elliot', pose: 'think', text: 'A fraction can shrink two ways, Brad. Smaller top, or bigger bottom. This was on the quiz.' },
          ],
        },
        {
          text: 'Somebody has to say it. Blimp to the blimp store.',
          press: [{ t: 'say', who: 'ingrid', pose: 'smug', text: 'The blimp is a lease. The blimp stays.' }],
        },
        {
          text: "Her ads bring in freeloaders. Directionally, fewer people are paying us than ever before. Mug to Ingrid.",
          tell: {
            word: 'Directionally',
            steps: [
              { t: 'narrate', text: "(In slow motion: on the word \"directionally\", Brad's hand drifts up and straightens his tie.)" },
              { t: 'say', who: 'ada', pose: 'think', text: '(There goes the tie. Whatever he said next, he has not checked it.)' },
              { t: 'say', who: 'elliot', pose: 'smug', text: '"Directionally" is what people say when they have the arrow but not the amount. Go find the amount.' },
            ],
          },
          contradiction: { evidence: 'ledger' },
          bonus: {
            answer: { evidence: 'trials', view: { split: 'coupon' } },
            steps: [
              { t: 'say', who: 'ada', pose: 'point', text: 'Split by coupon, the people using her code pay more often than the people with no code at all. Those are not freeloaders.' },
              { t: 'say', who: 'brad', pose: 'sweat', text: 'Then SOMEBODY is a freeloader! Directionally!' },
              { t: 'say', who: 'elliot', pose: 'think', text: 'Somebody is. Hold on to that chart. But he also said fewer people are paying. Who counts the payers?' },
            ],
          },
          press: [
            { t: 'say', who: 'brad', text: "It's obvious. Conversion down means money down. They're the same arrow." },
            { t: 'say', who: 'ada', pose: 'think', text: '(Are they? Someone in Finance counts the actual paying subscriptions. By hand.)' },
          ],
          onCorrect: [
            { t: 'say', who: 'ada', pose: 'point', text: "Fewer people paying? Finance's ledger says new paid subscriptions went UP. From about 90 a week to about 150." },
            { t: 'say', who: 'brad', pose: 'shock', text: 'Up?! Then why is the conversion arrow pointing DOWN?!' },
            { t: 'say', who: 'elliot', pose: 'smug', text: 'Because the bottom of the fraction exploded. More payers, and far more trials. C-minus, Brad. See me after.' },
            { t: 'react', emoji: ['🔥', '🧾', '👀', '🦆'] },
          ],
        },
      ],
      hints: [
        "Brad's logic is flawless. I checked it against my logic.",
        "Brad says fewer people are paying than ever. Who actually counts the paying subscriptions?",
        "He saved it for last. Go to statement 4 and present Odalys's Ledger Tape.",
      ],
      wrong: [
        { t: 'say', who: 'skyler', pose: 'think', text: "That doesn't contradict him, Ada. And the blimp is making it hard to concentrate." },
        { t: 'say', who: 'brad', pose: 'smug', text: 'Swing and a miss. Like a blimp.' },
      ],
      replies: [
        {
          to: 'trials',
          steps: [
            { t: 'say', who: 'brad', pose: 'happy', text: 'There is my cliff! 20% to 6%! I have it as my phone background!' },
            { t: 'say', who: 'elliot', pose: 'think', text: 'He copied those two numbers from that chart, Ada, and he copied them correctly. I am as surprised as you are.' },
          ],
        },
        {
          to: 'brief',
          steps: [
            { t: 'say', who: 'ingrid', pose: 'happy', text: 'Billboards. Bus shelters. One blimp. Read it again, slowly, with feeling.' },
            { t: 'say', who: 'skyler', pose: 'think', text: 'That says what she launched, Ada. It does not say how it went.' },
          ],
        },
        {
          to: 'forum',
          steps: [
            { t: 'say', who: 'brad', pose: 'shock', text: '"my whole dorm is on it." I did not write that! I have never owned a dorm!' },
            { t: 'say', who: 'elliot', pose: 'think', text: 'Nobody signed that paper, Ada. I cannot mark a paper with no name on it.' },
          ],
        },
      ],
    },

    { t: 'say', who: 'brad', pose: 'point', text: 'Up?! No. I have a slide for the ledger too. Paid subscriptions. FLAT.' },
    {
      t: 'chartcrime',
      who: 'brad',
      prompt: 'Eighty-nine, then ninety-six. That is a rounding error with a blimp on top. Paid subscriptions are flat. I rest.',
      slide: {
        title: 'NEW PAID SUBSCRIPTIONS: FLAT',
        kind: 'bar',
        x: ['Wk 1', 'Wk 2'],
        y: [89, 96],
        yTo: 200,
        labels: true,
        foot: 'Source: Finance ledger. Weeks shown: the relevant ones.',
      },
      answer: ['xaxis', 'foot'],
      crime: 'Cherry-picked window',
      fixed: { title: 'New paid subscriptions', kind: 'bar', x: ['Wk 1', 'Wk 2', 'Wk 3', 'Wk 4', 'Wk 5', 'Wk 6'], y: [89, 96, 146, 158, 154, 149], yTo: 200, labels: true, foot: 'Source: Finance ledger. All six weeks. Campaign launched in week 3.' },
      fixedNote: 'All six weeks of the ledger. The campaign launched in week 3.',
      onCorrect: [
        { t: 'say', who: 'ada', pose: 'point', text: 'The campaign launched in week 3, Brad. Your chart stops at week 2.' },
        { t: 'say', who: 'elliot', pose: 'smug', text: 'You marked the test before the students sat it. I have seen your old slides, Brad. Last time you cut the axis. This time you cut the calendar.' },
        { t: 'say', who: 'brad', pose: 'sweat', text: 'The other four weeks were... still loading.' },
        { t: 'say', who: 'ingrid', pose: 'smug', text: 'Six weeks, Brad. Even the blimp can count to six. It says so on the side. In lights.' },
      ],
      hints: [
        'Two bars. Very clean. I approve of minimalism.',
        "Odalys's ledger has six weeks on it. How many made it onto the slide?",
        'Tap the bottom axis. The slide stops at week 2, the week before the campaign launched.',
      ],
      wrong: [
        { t: 'say', who: 'skyler', pose: 'think', text: 'I have no notes on that part, Ada. I have no notes on any part. I have a hard stop.' },
        { t: 'say', who: 'brad', pose: 'smug', text: 'Flat chart, flat objection.' },
      ],
    },

    { t: 'say', who: 'elliot', pose: 'think', text: "I looked up the code from that forum post. It's real. One row in the coupons table. Nobody ever graded it." },
    { t: 'gain', evidence: 'coupon', text: '🎟️ Coupon: HUSTLE100 added to your Evidence Drive.' },
    { t: 'say', who: 'skyler', text: 'Then let us hear from Finance. Odalys?' },
    { t: 'say', who: 'odalys', text: 'Odalys Reyes, Controller. Everything I am about to say is in writing. Per my last email.' },

    {
      t: 'cross',
      title: 'Per My Last Email',
      witness: 'odalys',
      statements: [
        {
          text: 'New paid subscriptions are up more than 50% since week 2. I reconcile them weekly. By hand.',
          press: [
            { t: 'say', who: 'odalys', pose: 'smug', text: 'On tape. I do not trust a number until it has been printed, torn off and initialed.' },
            { t: 'say', who: 'ada', pose: 'think', text: "(Her numbers are right. They're always right. So what is she assuming?)" },
          ],
          adds: {
            text: 'Every free trial at this company lasts 14 days. Then you pay, or you leave. Those are the terms.',
            contradiction: { evidence: 'coupon' },
            objection: 'READ THE TERMS!',
            press: [
              { t: 'say', who: 'odalys', text: 'Fourteen days. It is in the pricing policy, the terms of service, and three of my emails.' },
              { t: 'say', who: 'elliot', pose: 'think', text: "That's the policy. The coupons table is what the system actually does. Always check the answer key." },
            ],
            onCorrect: [
              { t: 'say', who: 'ada', pose: 'point', text: 'Not every trial. The code HUSTLE100 is 100% off. Duration: forever. Expires: never. Max uses: unlimited.' },
              { t: 'say', who: 'ada', text: 'Made for a podcast ad in 2021. With a note: "will switch off after the ad airs."' },
              { t: 'say', who: 'odalys', pose: 'shock', text: 'Forever?! That is not a trial. That is a GIFT. Nobody emailed me about a gift!' },
              { t: 'narrate', text: "(Odalys's calculator prints a long, angry strip of tape.)" },
            ],
          },
        },
        {
          text: 'And I have initialed every coupon since the day I joined. I would know.',
          press: [{ t: 'say', who: 'odalys', pose: 'think', text: 'I joined in 2022. Nothing has gone out without my initials since. ...Why are you both looking at me like that?' }],
        },
      ],
      hints: [
        'Odalys has receipts. I would simply give up.',
        'Odalys says every trial ends after 14 days. Is there a coupon that says otherwise?',
        'Go to statement 2 and present Coupon: HUSTLE100.',
      ],
      wrong: [
        { t: 'say', who: 'odalys', pose: 'smug', text: 'Incorrect. I will be noting that. In an email.' },
        { t: 'say', who: 'skyler', text: "No. And Odalys is already typing. I'm docking your credibility." },
      ],
      replies: [
        {
          to: 'ledger',
          steps: [
            { t: 'say', who: 'odalys', pose: 'happy', text: 'My own tape. Your taste is excellent. Your point is missing.' },
          ],
        },
        {
          to: 'brief',
          steps: [
            { t: 'say', who: 'odalys', pose: 'smug', text: '"14-day free trial, then standard pricing." Correct. Even the comma is correct.' },
            { t: 'say', who: 'skyler', pose: 'think', text: 'She is nodding, Ada. I have learned that nodding is bad for you.' },
          ],
        },
        {
          to: 'forum',
          steps: [
            { t: 'say', who: 'odalys', pose: 'think', text: '"its a coupon, not a crime." There is an apostrophe missing. I do not accept this document.' },
            { t: 'say', who: 'elliot', pose: 'smug', text: 'I would have circled that too. And upvotes are not a source.' },
          ],
        },
        {
          to: 'trials',
          steps: [
            { t: 'say', who: 'odalys', pose: 'smug', text: 'A chart is a picture of a number. I prefer to visit the number in person.' },
            { t: 'say', who: 'skyler', text: 'I like the picture. I do not see an objection in it.' },
          ],
        },
      ],
    },

    { t: 'say', who: 'brad', pose: 'point', text: "One old coupon! That doesn't prove Ingrid's blimp people are paying!" },
    { t: 'say', who: 'hunch', pose: 'happy', text: 'Re-cut time! The Trials Dashboard can split by coupon code. See which group is doing what.' },

    {
      t: 'present',
      who: 'skyler',
      prompt: 'Show me who is really starting all these trials, and who is paying.',
      answer: { evidence: 'trials', view: { split: 'coupon' } },
      objection: 'SPLIT BY COUPON!',
      onCorrect: [
        { t: 'say', who: 'ada', pose: 'point', text: 'Split by coupon. HUSTLE100 went from 5 trials a week to 1,900. The climb starts the week the forum post went up.' },
        { t: 'say', who: 'ada', text: 'Its conversion is 0%. Of course it is. Those accounts are free forever, so they never need to pay.' },
        { t: 'say', who: 'ada', text: "Ingrid's code, TRYSIGH, converts at 22%. That's better than people with no code at all." },
        {
          t: 'picture', caption: 'One old coupon. Good for everything. Good forever.', focus: 16, to: 65,
          alt: 'Elliot points a red pen into a broom closet. A crowd of small people in pajamas lives inside, with bunk beds, washing lines and noodles, and each one waves the same golden ticket. Odalys stands at the door in shock, her calculator tape on the floor.',
        },
        { t: 'say', who: 'elliot', pose: 'happy', text: 'One group sank the whole average. Ada showed her work. A-plus.' },
        { t: 'say', who: 'brad', pose: 'shock', text: 'So the blimp... WORKS?!' },
        { t: 'say', who: 'ingrid', pose: 'happy', text: 'Vindicated. Elevated. Inflated.' },
        { t: 'say', who: 'hunch', pose: 'smug', text: 'As I said: the newest thing did it. The forum post was also new. I was technically correct.' },
        { t: 'react', emoji: ['🎉', '🎟️', '🔥', '🦆'] },
      ],
      wrongCut: [
        { t: 'say', who: 'hunch', pose: 'think', text: "Right dashboard! But that's everyone lumped together. Split it so each coupon gets its own line. (No Credibility lost.)" },
      ],
      hints: [
        'Have you tried asking the dorm?',
        "The total hides who's who. Can the Trials Dashboard show each coupon code separately?",
        'Open the Trials Dashboard, set "Split by" to "Coupon code", then present.',
      ],
      wrong: [{ t: 'say', who: 'skyler', text: "That doesn't show me the trials, Ada. Show me the trials." }],
      replies: [
        {
          to: 'ledger',
          steps: [
            { t: 'say', who: 'skyler', pose: 'think', text: 'That is how many paid, Ada. I asked who. The tape does not do names.' },
            { t: 'say', who: 'odalys', pose: 'smug', text: 'The tape does totals. The tape is very good at totals.' },
          ],
        },
        {
          to: 'forum',
          steps: [
            { t: 'say', who: 'skyler', pose: 'think', text: 'So one dorm is involved. I need the rest of the country as well, please.' },
          ],
        },
        {
          to: 'coupon',
          steps: [
            { t: 'say', who: 'skyler', text: 'It says free, forever, for anyone. It does not say how many people took us up on it.' },
            { t: 'say', who: 'odalys', pose: 'sweat', text: 'I would also like to know that. Sitting down.' },
          ],
        },
      ],
    },

    { t: 'say', who: 'skyler', pose: 'happy', text: 'This tribunal finds Ingrid Halvorsen... NOT GUILTY! The blimp stays!' },
    { t: 'react', emoji: ['🎉', '🎉', '🎈', '🦆'] },
    { t: 'say', who: 'odalys', pose: 'smug', text: 'I am expiring that code today. Per my NEXT email.' },
    { t: 'say', who: 'skyler', pose: 'think', text: 'Which leaves the Shame Mug.' },
    { t: 'say', who: 'sam', pose: 'sweat', text: 'Can a coupon hold a mug? Hunter did say he would switch it off.' },
    { t: 'say', who: 'skyler', pose: 'smug', text: 'Granted. HUSTLE100 gets 100% of the mug. Forever.' },
    { t: 'say', who: 'brad', pose: 'sweat', text: "(retitles his slide 'Key Learnings'. Marks it 'temporary'. It will outlive the company. Dramatically.)" },
    {
      t: 'end',
      title: 'Not guilty!',
      text: 'Action items: Expire HUSTLE100 (Odalys). Report conversion by source (Elliot). Break the news to the dorm (nobody).',
    },
  ],
};
