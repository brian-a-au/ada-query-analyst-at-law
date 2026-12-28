import type { Case } from '../../engine/types';
import { cast as everyone, cCast } from '../cast';
import { C_SPOTS, principles } from './c1';

/**
 * Series C, Case 7: The Case of the Holdout That Stopped Early.
 * Halloween, Tuesday, October 31, 2028, the Growth War Room, with paper bats. Everyone is in costume except Ada.
 * Truth: after Case 6, Remi designed a regional holdout: ads off in 6 of 12 matched regions, 42 days, read once
 * at the end. He wrote the plan down on September 8 and the test started on September 11. Ingrid's team opened
 * the dashboard every morning, and on day 9 (September 19) the ad regions were up 212% with p = 0.04, so she
 * posted "Test over" and asked for three times the budget. Nobody switched the holdout off, so all 42 days
 * exist: the lift settles at +14% (95% interval +4% to +24%). The ads work. They do not triple anything.
 * Remi is accused of rigging the readout, for the first time, and acquitted: he is the only one who waited.
 * Fix: decide the end before the start, and read the test once, at the end. Principle 4 earns its star.
 *
 * If the player shipped the holdout at Case 6's verdict (`agency-180:holdout`), Remi hands the
 * pre-registration over in the opening; otherwise it comes from pressing Ingrid's statement 2.
 * Costumes keep to normal, happy, shock and sweat.
 */

// Everyone is in costume except Ada, who came as an analyst.
const cast = {
  ...cCast,
  ingrid: everyone.ingrid28!,
  remi: everyone.remi28!,
  brad: everyone.brad28!,
  skyler: everyone.skyler28!,
  elliot: everyone.elliot28!,
  hunter_consult: everyone.hunter28!,
  mateo: everyone.mateo28!,
};

// The lift chart: what Ingrid saw each morning, and the whole test.
const NINE = { labels: ['Day 1', '2', '3', '4', '5', '6', '7', '8', '9'], values: [35, 12, 48, 20, 61, 33, 70, 44, 212] };
const ALL = { labels: ['Day 1', '5', '9', '14', '21', '28', '35', '42'], values: [35, 61, 212, 88, 41, 22, 16, 14] };

export const c7: Case = {
  id: 'holdout-early',
  number: 31,
  label: '7',
  season: 'C',
  set: 'warroom28',
  mood: 'dusk',
  title: 'The Case of the Holdout That Stopped Early',
  tagline: 'Ads tripled sales on day 9. By day 42 they had calmed down. Nobody was still looking.',
  player: 'ada',
  sidekick: 'elliot',
  spots: { ...C_SPOTS, remi: 'witness', mateo: 'witness' },
  cast,
  evidence: {
    lift: {
      id: 'lift',
      pic: 'lift_chart',
      name: 'Holdout Lift by Day',
      icon: '📈',
      summary: 'How much more the ad regions sold than the regions with ads off. Change how many days it shows.',
      detail: 'HOLDOUT LIFT BY DAY\n12 matched regions: ads off in 6, on in 6. Started September 11.\nLift: how much more the ad regions sold than the holdout regions. Each point is one day on its own. The last one, day 42, is the whole test.\n\nDay 9: +212% (p = 0.04)\nDay 42, the whole test: +14% (95% interval: +4% to +24%; p < 0.01)\nBefore day 30, p was under 0.05 on one day only: day 9.',
      chart: {
        unit: '%',
        controls: [{ id: 'days', label: 'Days shown', options: [{ id: 'nine', label: 'Days 1–9 (as Ingrid saw it)' }, { id: 'all', label: 'All 42 days' }] }],
        labels: (v) => (v.days === 'all' ? ALL : NINE).labels,
        series: (v) => [{ name: 'Lift in ad regions', values: (v.days === 'all' ? ALL : NINE).values, color: '#f76707' }],
        note: (v) => (v.days === 'all' ? 'One good day, then the real answer. Day 42: +14%, somewhere between +4% and +24%.' : '"Ads triple sales!" Day 9: +212%, p = 0.04.'),
      },
    },
    budget: {
      id: 'budget',
      name: "Ingrid's Budget Request",
      icon: '💰',
      summary: 'What Marketing is asking for next quarter, and why.',
      detail: "BUDGET REQUEST · Marketing · I. Halvorsen\n\nQ4 ad spend: 3× Q3.\nReason: \"the holdout proved it.\"\n\nSet in a bold serif. Very persuasive.",
    },
    prereg: {
      id: 'prereg',
      name: "Remi's Pre-registration",
      icon: '📓',
      summary: 'The plan for the test, written down before it started. Untitled_7.ipynb.',
      detail: 'Untitled_7.ipynb · PRE-REGISTRATION · R. Prior\nWritten September 8, before launch.\n\n12 regions, 6 with ads off.\nLength: 42 days (minimum 28).\nDecide on day 42.\nDo not stop early.\nDo not check daily. (People will check daily.)',
    },
    viewlog: {
      id: 'viewlog',
      name: 'Holdout Dashboard View Log',
      icon: '👀',
      summary: 'Who opened the holdout dashboard, and when.',
      detail: 'HOLDOUT DASHBOARD · VIEW LOG\n\nDays 1–9: 31 views, every morning around 8:50, by I. Halvorsen and team.\nDays 10–42: 0 views.',
    },
    slack: {
      id: 'slack',
      name: '#growth, September 19 (day 9)',
      icon: '💬',
      summary: 'One post in a channel Remi had muted.',
      detail: '#growth · September 19 (day 9)\n\nIngrid Halvorsen, 8:52 AM:\n"WE DID IT, day 9!! Ads = 3×. Test over. 🎉"\n\n14 reactions. 0 replies.',
    },
    holdcfg: {
      id: 'holdcfg',
      name: 'Holdout Config',
      icon: '⚙️',
      summary: 'What the ad platform was told to do, and for how long.',
      detail: 'HOLDOUT CONFIG\n\nAds off in 6 regions.\nActive: September 11 to October 22 (42 days).\nStopped early: no.\nChanged since launch: nothing, by nobody.',
    },
    poster: principles('poster', [1, 2, 3]),
    poster2: principles('poster2', [1, 2, 3, 4]),
    mug: {
      id: 'mug',
      name: 'The Shame Mug',
      icon: '☕',
      summary: 'Last awarded to view-through. This week it has a hat.',
      detail: '"World\'s Okayest PM." Chipped.\nIt is wearing a tiny witch\'s hat. Nobody admits to the hat.',
    },
  },
  startingEvidence: ['lift', 'budget', 'poster', 'mug'],
  steps: [
    // The sign reads 55 until Ingrid reaches it, so the case opens away from the wall it hangs on.
    { t: 'scene', spot: 'prosecution' },
    { t: 'narrate', text: 'Halloween, October 2028. Paper bats hang over the War Room. Everyone is in costume except Ada, who came as an analyst.' },
    { t: 'say', who: 'skyler', pose: 'sweat', text: 'The fox onesie. From 2013. It still fits. Mostly.' },
    { t: 'say', who: 'ingrid', pose: 'happy', text: 'I came as a scientist, because I am one now. I ran an experiment. Very scientific.' },
    { t: 'say', who: 'ingrid', pose: 'happy', text: 'Ads off in six regions, ads on in six. On day 9 the ad regions were up 212%. Ads triple sales!' },
    { t: 'narrate', text: 'Ingrid sweeps to the wall in her lab coat. *clack* DAYS SINCE SOMEONE BLAMED ATTRIBUTION: 0. She draws a little skull on it.' },
    { t: 'say', who: 'ingrid', text: 'And our model gives ads a third of that credit. So the model undervalues ads three times over.' },
    { t: 'say', who: 'hunter_consult', pose: 'shock', text: 'It was at 55!' },
    { t: 'say', who: 'hunter_consult', pose: 'sweat', text: 'And I am an alpaca. I would like both noted before anyone blames my model.' },
    { t: 'say', who: 'brad', pose: 'happy', text: 'Triple the budget! It is literally the shape of my costume.' },
    { t: 'say', who: 'elliot', pose: 'shock', text: 'Triple it? On day 9 of how many?' },
    { t: 'say', who: 'remi', text: 'The test ran for 42 days. My readout says 14%.' },
    { t: 'say', who: 'brad', pose: 'shock', text: 'Fourteen? Ingrid said 212! Remi rigged it!' },
    { t: 'say', who: 'remi', pose: 'sweat', text: 'I am dressed as a bell curve. I cannot rig anything. I can barely sit down.' },
    { t: 'say', who: 'elliot', pose: 'sweat', text: 'I came as a red pen. I cannot sit down at all.' },
    { t: 'say', who: 'mateo', pose: 'happy', text: 'How might we... trick or treat?' },
    { t: 'narrate', text: 'Mateo is a giant sticky note. He leaves sideways, the only way he fits through the door.' },
    {
      t: 'if',
      fix: 'agency-180:holdout',
      then: [
        { t: 'say', who: 'remi', pose: 'happy', text: 'You asked for a holdout in September. Here is the plan I wrote first.' },
        { t: 'gain', evidence: 'prereg', text: "📓 Remi's Pre-registration added to your Evidence Drive." },
      ],
    },
    { t: 'say', who: 'elliot', text: "For the class: an experiment's answer is the one you planned to read. Not the one you liked best." },
    { t: 'say', who: 'ada', pose: 'think', text: '(212% on day 9. 14% on day 42. Same test.)' },
    { t: 'say', who: 'skyler', text: 'Order. Ms. Halvorsen. Tell the court what the test proved.' },

    {
      t: 'cross',
      title: 'The Test Proved It',
      witness: 'ingrid',
      idle: 'I have designed a Halloween font while you were thinking. It is called Bats Regular.',
      statements: [
        {
          text: 'We turned ads off in six regions and kept them on in six.',
          press: [{ t: 'say', who: 'ingrid', pose: 'happy', text: 'Matched regions. Same size, same weather. Remi picked them. I picked the colors on the map.' }],
        },
        {
          text: 'Remi designed it. Very scientific.',
          define: {
            word: 'scientific',
            steps: [{ t: 'say', who: 'ingrid', pose: 'happy', text: 'Scientific: there was a hypothesis, and it won.' }],
          },
          press: [
            { t: 'say', who: 'remi', text: 'I wrote the plan down before it started. It is in a notebook called Untitled_7.' },
            { t: 'gain', evidence: 'prereg', text: "📓 Remi's Pre-registration added to your Evidence Drive." },
          ],
        },
        {
          text: 'By day 9 the test was finished, so we called it.',
          tell: {
            word: 'finished',
            steps: [
              { t: 'narrate', text: '(In slow motion: on "finished", Ingrid pushes her lab goggles up her forehead.)' },
              { t: 'say', who: 'ada', pose: 'think', text: '(A tell. The goggles go up every time she says "finished".)' },
            ],
          },
          press: [
            { t: 'say', who: 'ingrid', pose: 'happy', text: 'A test is finished when it has an answer. Ours had a wonderful answer.' },
            { t: 'say', who: 'ada', pose: 'think', text: '(Who decides when a test is finished? Somebody wrote that down.)' },
          ],
          contradiction: { evidence: 'prereg' },
          bonus: {
            answer: { evidence: 'lift' },
            steps: [
              { t: 'say', who: 'ada', pose: 'point', text: 'The chart goes on to day 42. A finished test does not have thirty-three more days in it.' },
              { t: 'say', who: 'ingrid', pose: 'happy', text: 'Those are bonus days! Nobody ever told me when it was supposed to end.' },
            ],
          },
          objection: "IT WASN'T FINISHED!",
          onCorrect: [
            { t: 'say', who: 'ada', pose: 'point', text: "Remi's plan, written three days before launch: 42 days, decide on day 42, do not stop early." },
            { t: 'say', who: 'ada', text: 'You stopped reading on day 9.' },
            { t: 'say', who: 'ingrid', pose: 'shock', text: 'Day 9 was the good day!' },
            { t: 'say', who: 'remi', text: 'Every test has a good day, if you look every day. That is why you do not.' },
            { t: 'say', who: 'elliot', text: 'For the class: check a test thirty mornings in a row, and one of them will look like a miracle.' },
            { t: 'react', emoji: ['🦇', '📈', '💀'] },
          ],
        },
        {
          text: 'On day 9, the ad regions were up 212%, with p = 0.04.',
          define: {
            word: 'p = 0.04',
            steps: [{ t: 'say', who: 'ingrid', text: 'p: the number that has to be under 0.05. Ours was. Once.' }],
          },
          press: [
            { t: 'say', who: 'ingrid', pose: 'happy', text: "We checked every morning at 8:50, with coffee. Here is the dashboard's view log." },
            { t: 'gain', evidence: 'viewlog', text: '👀 Holdout Dashboard View Log added to your Evidence Drive.' },
          ],
        },
        {
          text: 'So ads triple sales, and the model undervalues them three times over.',
          replies: [
            {
              to: 'lift', view: { days: 'all' }, fair: true,
              steps: [
                { t: 'say', who: 'ingrid', pose: 'happy', text: 'It goes up, and then it goes down. I stopped at up. In my field we call that editing.' },
                { t: 'say', who: 'skyler', text: 'So one test gave 212%, and later 14%. Nobody has shown me yet which day was meant to count.' },
              ],
            },
          ],
          define: {
            word: 'undervalues',
            steps: [{ t: 'say', who: 'ingrid', text: 'Undervalues: values less than I would. I value things very highly. It is a gift.' }],
          },
          press: [{ t: 'say', who: 'ingrid', pose: 'happy', text: 'I have already rewritten the budget request. The 3 is four inches tall.' }],
        },
      ],
      hints: [
        'Ingrid says the test was finished. Who decided when it would finish?',
        'Remi wrote the plan before the test began. Press statement 2 if you do not hold it yet.',
        "Present Remi's Pre-registration against statement 3, \"by day 9 the test was finished\". Pressing statement 2 hands it over.",
      ],
      wrong: [
        { t: 'say', who: 'ingrid', pose: 'sweat', text: 'That is not science. I would know. I am wearing the coat.' },
        { t: 'say', who: 'skyler', text: 'Credibility deducted.' },
      ],
      replies: [
        {
          to: 'lift',
          steps: [
            { t: 'say', who: 'ingrid', pose: 'happy', text: 'My chart! Look at day 9. I have day 9 on a pillow.' },
            { t: 'say', who: 'skyler', text: 'It has a day 9, and day 9 says 212%. So far the scientist can read a chart.' },
          ],
        },
        {
          to: 'budget',
          steps: [
            { t: 'say', who: 'ingrid', pose: 'happy', text: 'Read the reason out loud! "The holdout proved it." It is in writing, because I wrote it.' },
            { t: 'say', who: 'skyler', text: 'That is what she wants, Ms. Query. It is not what the test said.' },
          ],
        },
        {
          to: 'viewlog',
          steps: [
            { t: 'say', who: 'ingrid', pose: 'happy', text: '31 views in nine days. That is what devotion looks like in a log.' },
            { t: 'say', who: 'skyler', text: 'I can see when Marketing drinks its coffee. I cannot see what that disproves.' },
          ],
        },
        {
          to: 'prereg',
          steps: [
            { t: 'say', who: 'remi', text: 'That is only the plan. It has regions in it, and no results. I did that on purpose.' },
            { t: 'say', who: 'skyler', text: 'Credibility deducted.' },
          ],
        },
      ],
    },

    { t: 'say', who: 'brad', pose: 'happy', text: "Remi's readout says 14%. Ingrid's dashboard said 212%. One of them is rigged, and it is the boring one." },
    { t: 'say', who: 'skyler', text: 'Mr. Prior. You are accused of rigging the readout.' },
    { t: 'say', who: 'remi', pose: 'sweat', text: 'For the record, I would put that at 3%.' },

    {
      t: 'cross',
      title: 'Probably Not Rigged',
      witness: 'remi',
      idle: 'The chance you will present something in the next ten seconds is about 60%.',
      statements: [
        {
          text: 'I wrote the plan down before the test started.',
          press: [{ t: 'say', who: 'remi', text: 'September 8. The test started September 11. I time-stamp everything. Even this sentence.' }],
        },
        {
          text: 'Nobody would stop a test on its first good day.',
          tell: {
            word: 'Nobody',
            steps: [
              { t: 'narrate', text: '(In slow motion: after "Nobody", Remi says "0% chance" under his breath.)' },
              { t: 'say', who: 'ada', pose: 'think', text: '(A tell. He has never said 0% about anything in his life.)' },
            ],
          },
          press: [
            { t: 'say', who: 'remi', text: 'The first good day is the worst day to stop. Everyone knows that. It is in chapter one.' },
            { t: 'say', who: 'ada', pose: 'think', text: '(Everyone who read chapter one.)' },
          ],
          contradiction: { evidence: 'viewlog' },
          also: [{ evidence: 'slack' }],
          objection: 'THEY STOPPED ON DAY 9!',
          onCorrect: [
            { t: 'say', who: 'ada', pose: 'point', text: 'Somebody did. The dashboard was opened 31 times in nine days, every morning at 8:50, and never again.' },
            { t: 'gain', evidence: 'viewlog', text: '👀 Holdout Dashboard View Log added to your Evidence Drive.' },
            { t: 'say', who: 'ada', text: 'And in #growth on day 9: "WE DID IT, day 9!!" and "Test over."' },
            { t: 'gain', evidence: 'slack', text: '💬 #growth, September 19 (day 9) added to your Evidence Drive.' },
            { t: 'say', who: 'remi', pose: 'shock', text: 'I muted that channel. I never saw it.' },
            { t: 'say', who: 'ingrid', pose: 'sweat', text: 'I posted it. In bold. With a party popper.' },
            { t: 'say', who: 'remi', pose: 'sweat', text: 'Then the only one who waited for day 42 was me. And the config.' },
            { t: 'react', emoji: ['🎉', '🔔', '🤦'] },
          ],
        },
        {
          text: 'This one ran for 42 days. Nobody switched it off.',
          press: [
            { t: 'say', who: 'remi', pose: 'happy', text: 'The holdout config kept running. Nobody told it the test was over. So it just... finished. Properly.' },
            { t: 'gain', evidence: 'holdcfg', text: '⚙️ Holdout Config added to your Evidence Drive.' },
          ],
        },
        {
          text: 'The ads helped: about 14%, give or take 10.',
          define: {
            word: 'give or take',
            steps: [{ t: 'say', who: 'remi', text: 'Give or take: a 95% interval, from plus 4% to plus 24%. Probably.' }],
          },
          press: [
            { t: 'say', who: 'remi', pose: 'sweat', text: 'Someone posted in #growth on day 9. I had muted it. I mute #growth in September.' },
            { t: 'gain', evidence: 'slack', text: '💬 #growth, September 19 (day 9) added to your Evidence Drive.' },
          ],
        },
        {
          text: 'So the readout stands. About 95% sure.',
          define: {
            word: 'sure',
            steps: [{ t: 'say', who: 'remi', text: 'Sure: a feeling I get up to 95% of. Never more.' }],
          },
          press: [{ t: 'say', who: 'remi', text: '95% is the most sure I get. At 100% I would have to change my personality.' }],
        },
      ],
      hints: [
        'Remi thinks nobody would stop a test early. Who was looking at it every morning?',
        'The dashboard kept a log of every view, and someone celebrated on day 9. Press statement 4 if you hold neither.',
        'Present the Holdout Dashboard View Log (or the #growth post) against statement 2, "nobody would stop a test".',
      ],
      wrong: [
        { t: 'say', who: 'remi', pose: 'sweat', text: 'The probability that helps is about 2%.' },
        { t: 'say', who: 'skyler', text: 'Credibility deducted.' },
      ],
      replies: [
        {
          to: 'prereg',
          steps: [
            { t: 'say', who: 'remi', pose: 'happy', text: 'Written three days before launch. Every time you read it out, I get slightly more innocent.' },
          ],
        },
        {
          to: 'lift',
          steps: [
            { t: 'say', who: 'brad', pose: 'happy', text: '212! It is right there! It is my left shoulder!' },
            { t: 'say', who: 'remi', text: 'Day 42 is on there too. It says 14%, and so do I.' },
          ],
        },
        {
          to: 'holdcfg',
          steps: [
            { t: 'say', who: 'remi', pose: 'happy', text: '"Stopped early: no." That file is more certain than I have ever been.' },
            { t: 'say', who: 'skyler', text: 'Credibility deducted.' },
          ],
        },
        {
          to: 'budget',
          steps: [
            { t: 'say', who: 'ingrid', pose: 'sweat', text: 'That is my request. He did not ask for any money at all. I found that suspicious too.' },
          ],
        },
      ],
    },

    {
      t: 'present',
      who: 'skyler',
      prompt: 'Then show me the whole test. All of it.',
      answer: { evidence: 'lift', view: { days: 'all' } },
      objection: 'READ IT TO THE END!',
      wrongCut: [{ t: 'say', who: 'elliot', text: 'Those are the nine days Ingrid saw. Show all 42, then present. (No Credibility lost.)' }],
      onCorrect: [
        { t: 'say', who: 'ada', pose: 'point', text: 'All 42 days. One spike on day 9, then a month that nobody looked at.' },
        { t: 'say', who: 'ada', text: 'Day 42: plus 14%, somewhere between plus 4% and plus 24%.' },
        { t: 'say', who: 'ada', pose: 'happy', text: 'The ads work. They just do not triple anything.' },
        {
          t: 'picture', caption: 'The race was 42 laps. She gave out the trophy on lap nine.', focus: 98, to: 44,
          alt: 'At a racetrack on Halloween, Ingrid, dressed as a mad scientist, runs along the track and hangs a golden victory wreath on a startled horse. The race is still going on all around them. Remi watches from an empty stand with binoculars and worries.',
        },
        { t: 'say', who: 'remi', pose: 'happy', text: '14%. I said it with a straight face. In a bell curve.' },
      ],
      hints: [
        'Ingrid only ever saw part of the test.',
        'Open the lift chart and change "Days shown" to all 42 days.',
        'Present the Holdout Lift by Day, showing all 42 days.',
      ],
      wrong: [
        { t: 'say', who: 'skyler', text: 'That is not the test.' },
        { t: 'say', who: 'skyler', text: 'Credibility deducted.' },
      ],
      replies: [
        {
          to: 'prereg',
          steps: [
            { t: 'say', who: 'remi', pose: 'sweat', text: 'That is what I expected to do. It was written before anything happened. That is the best thing about it.' },
          ],
        },
        {
          to: 'holdcfg',
          steps: [
            { t: 'say', who: 'elliot', text: 'That proves there were 42 days, Ada. It does not show how a single one of them went.' },
            { t: 'say', who: 'skyler', text: 'Credibility deducted.' },
          ],
        },
        {
          to: 'viewlog',
          steps: [
            { t: 'say', who: 'skyler', pose: 'happy', text: 'That is a list of people who looked at the test. I would like to join them.' },
          ],
        },
      ],
    },

    { t: 'say', who: 'hunter_consult', pose: 'happy', text: 'Principle 4: prove it with a holdout. Ingrid ran one! She only had to read the end.' },
    { t: 'narrate', text: 'Hunter sticks a gold star beside the fourth line of the poster. With a hoof.' },
    { t: 'update', from: 'poster', to: 'poster2', text: "⭐ Hunter's First Principles updated: Principle 4 has a gold star." },
    { t: 'say', who: 'ingrid', pose: 'shock', text: 'Wait! I cannot accept a verdict this week. My calendar is full.' },
    { t: 'say', who: 'skyler', pose: 'shock', text: 'Your calendar again, Ms. Halvorsen?' },
    { t: 'say', who: 'remi', text: 'For the record: the plan, and the config that ran it.' },
    { t: 'gain', evidence: 'prereg', text: "📓 Remi's Pre-registration added to your Evidence Drive." },
    { t: 'gain', evidence: 'holdcfg', text: '⚙️ Holdout Config added to your Evidence Drive.' },
    {
      t: 'locks',
      who: 'ingrid',
      blocks: [
        {
          label: 'Fri · Triple the ad budget',
          prompt: 'Friday: "Triple the ad budget." The test said three times. I am busy tripling.',
          answer: { evidence: 'lift' },
          onCorrect: [
            { t: 'say', who: 'ada', pose: 'point', text: 'The whole test said plus 14%. That is not a three. That is barely a one.' },
            { t: 'say', who: 'ingrid', pose: 'sweat', text: '...Declined. It was a beautiful three.' },
          ],
          hints: ['She wants to triple the budget because of the test. What did the whole test say?', 'Present the Holdout Lift by Day.'],
          replies: [
            {
              to: 'budget',
              steps: [
                { t: 'say', who: 'ingrid', pose: 'happy', text: 'That is the request itself! You have just asked me for more money, for me. I accept.' },
              ],
            },
          ],
        },
        {
          label: 'Mon · Board slide: ads 3×',
          prompt: 'Monday: "Board slide: ads 3×." The result was decided weeks ago. The slide only says so.',
          answer: { evidence: 'prereg' },
          onCorrect: [
            { t: 'say', who: 'ada', pose: 'point', text: 'The plan said decide on day 42. The slide decided on day 9.' },
            { t: 'say', who: 'ingrid', pose: 'sweat', text: 'Declined. I had put bats on that slide.' },
          ],
          hints: ['She says the result was already decided. When was it meant to be decided?', "Present Remi's Pre-registration."],
          replies: [
            {
              to: 'lift',
              steps: [
                { t: 'say', who: 'ingrid', pose: 'happy', text: 'There is a 212 on that, and the slide is about the 212. They are a matching set.' },
              ],
            },
          ],
        },
        {
          label: "Tue · Archive Remi's readout",
          prompt: 'Tuesday: "Archive Remi\'s readout." The test ended in September. His readout is about a test that was over.',
          answer: { evidence: 'holdcfg' },
          onCorrect: [
            { t: 'say', who: 'ada', pose: 'point', text: 'Your party was in September. The test ran to October 22.' },
            { t: 'say', who: 'ingrid', pose: 'sweat', text: '...Declined. I will read it. In bold.' },
          ],
          hints: ['She says the test ended in September. One document says how long it really ran.', 'Present the Holdout Config.'],
          replies: [
            {
              to: 'lift', view: { days: 'all' }, fair: true,
              steps: [
                { t: 'say', who: 'ingrid', pose: 'sweat', text: 'So it kept drawing dots after I stopped looking. A chart will do that. Was the test itself still running?' },
              ],
            },
            {
              to: 'prereg',
              steps: [
                { t: 'say', who: 'ingrid', text: 'That says how long he wanted it to run. I have wanted many things.' },
              ],
            },
          ],
        },
      ],
      wrong: [
        { t: 'say', who: 'ingrid', text: 'That does not clear my calendar.' },
        { t: 'say', who: 'skyler', text: 'Credibility deducted.' },
      ],
    },

    { t: 'say', who: 'skyler', pose: 'happy', text: 'The model is NOT GUILTY. So is Remi Prior. First accusation, first acquittal.' },
    { t: 'say', who: 'remi', pose: 'happy', text: 'I would put that at 100%. ...That is the first time I have ever said that.' },
    { t: 'say', who: 'ingrid', text: 'Then I will ask for 1.1 times the budget. And I will read the readout. At the end.' },
    { t: 'say', who: 'brad', pose: 'sweat', text: 'So my costume is the wrong shape?' },
    { t: 'say', who: 'elliot', pose: 'happy', text: 'Your costume is day 9, Brad.' },
    { t: 'say', who: 'remi', text: 'I nominate day 9 for the mug.' },
    { t: 'say', who: 'skyler', pose: 'happy', text: 'Granted. Day 9 takes the mug. It looked very significant.' },
    {
      t: 'end',
      title: 'Not guilty! (95% sure.)',
      text: 'Action items: Decide the end before the start (Remi). Read the test once, at the end (Ingrid). Unmute #growth (Remi, reluctantly). Return the fox onesie to 2013 (Skyler, declined).',
    },
  ],
};
