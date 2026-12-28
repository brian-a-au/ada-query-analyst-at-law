import type { Case, ChartView, Spot } from '../../engine/types';
import { cast } from '../cast';

/**
 * Pre-Seed, Case -1: The Case of the Lake Effect. The company offsite, January 2014.
 * "Potluckr for Teams" launched on Friday: 52 team potlucks in a weekend, against
 * a goal of 10. Marguerite tops the leaderboard with 14 and Topher says she padded
 * it to win a kayak.
 *
 * Every one of the 52 was made by staff, from the lodge Wi-Fi: forty people planning
 * fourteen meals. Leaving staff out, the launch weekend is zero, because the feature
 * flag was never flipped from STAFF ONLY. Nobody was named to flip it.
 * Skyler presides for the first time. It is where the tribunal comes from.
 * No gong and no mug yet: those arrive later in 2014 (Case 0). Topher is `topher_lodge`, whose art has no mallet; Hunter, Skyler and Marguerite are `hunter_lodge`, `skyler_lodge` and `marge_lodge`, in winter clothes.
 */

const SPOTS: Record<string, Spot> = { skyler_lodge: 'judge', topher_lodge: 'prosecution', marge_lodge: 'cocounsel' };

function teams(v: ChartView) {
  const ext = v.who === 'ext';
  const rows = [
    ['Friday (from 4 PM)', ext ? '0' : '18'],
    ['Saturday', ext ? '0' : '21'],
    ['Sunday', ext ? '0' : '13'],
    ['Launch weekend', ext ? '0' : '52'],
  ];
  return { head: ['Day', 'Team potlucks created'], rows, hi: [[3, 1]] as [number, number][] };
}

export const pre2: Case = {
  id: 'lake-effect',
  number: 23,
  label: '−1',
  season: 'X',
  set: 'lodge',
  title: 'The Case of the Lake Effect',
  tagline: 'January 2014. The offsite. A launch hits 520% of goal in one weekend, and the top power user is the office manager.',
  player: 'hunter_lodge',
  sidekick: 'hunter_lodge',
  spots: SPOTS,
  cast,
  evidence: {
    report: {
      id: 'report',
      name: 'Launch Weekend Report',
      icon: '📣',
      summary: 'Potluckr for Teams, three days in.',
      detail: 'POTLUCKR FOR TEAMS · LAUNCH WEEKEND\n\nTeam potlucks created: 52\nGoal: 10\n"520% of goal. Product-market fit." (T. Blaze)\n\nLaunched: Friday afternoon, from the hot tub.',
    },
    teams: {
      id: 'teams',
      name: 'Teams Launch Table',
      icon: '📈',
      summary: 'Team potlucks created, day by day.',
      detail: 'Team potlucks created since "Potluckr for Teams" launched on Friday.\n\nYou can re-cut this table: every account, or leaving out @potluckr.com accounts.',
      chart: {
        controls: [{ id: 'who', label: 'Count', options: [{ id: 'all', label: 'Every account' }, { id: 'ext', label: 'Not @potluckr.com' }] }],
        table: teams,
        note: (v) => (v.who === 'ext' ? 'Leaving out staff: 0. Nobody outside the company has made one.' : 'Every account: 52 team potlucks in the launch weekend.'),
      },
    },
    kayak: {
      id: 'kayak',
      name: 'The Prize Kayak',
      icon: '🛶',
      pic: 'prize_kayak',
      summary: 'Red. For the number one power user.',
      detail: 'One kayak. Red.\nTag: "For our #1 power user!"\n\nPurchased by: T. Blaze, without a receipt.\nNote from M. Okoro: "There is always a receipt, dear. I will find it."',
    },
    leaderboard: {
      id: 'leaderboard',
      name: 'Power User Leaderboard',
      icon: '🏆',
      summary: 'Top hosts of the launch weekend. Pinned up in the great room.',
      detail: 'POTLUCKR FOR TEAMS · TOP HOSTS\n\n 1. m.okoro@potluckr.com ....... 14\n 2. topher@potluckr.com ........ 6\n 3. hunter@potluckr.com ........ 5\n 4. skyler@potluckr.com ........ 4\n ...\n10. intern2@potluckr.com ....... 2\n\nPrize for first place: one kayak.',
    },
    wifi: {
      id: 'wifi',
      name: 'Lodge Wi-Fi Log',
      icon: '📶',
      summary: 'Who was online at the lodge this weekend.',
      detail: 'LOON LAKE LODGE · network "LoonLake-Guest" · Friday to Sunday\n\nDevices connected: 41\n  (40 guests and a smart toaster)\nTeam potlucks created on potluckr.com: 52\n\nOther guests this weekend: none. It is January.',
    },
    mealplan: {
      id: 'mealplan',
      name: "Marguerite's Meal Plan",
      icon: '🍲',
      summary: 'Held on the lodge fridge by a magnet.',
      detail: 'OFFSITE MEAL PLAN · 40 people · Friday dinner to Sunday brunch\n\nMeals and snacks: 14\nOne potluck per meal, "so the vegetarians can find the food, dear."\n\nBudget: under. Receipts: attached. All of them.',
    },
    flag: {
      id: 'flag',
      name: 'Feature Flag',
      icon: '🚩',
      pic: 'feature_flag',
      summary: 'Who is allowed to see Potluckr for Teams.',
      detail: 'FLAGS · production\n\nteams_enabled: true\nteams_audience: STAFF ONLY\n  -- "flip to EVERYONE at launch"\n  -- to be flipped by: (nobody named)\n  -- flipped: never\n\nLaunch announced: Friday, from a hot tub.',
    },
  },
  startingEvidence: ['report', 'teams', 'kayak'],
  steps: [
    { t: 'scene', spot: 'overview', set: 'party' },
    { t: 'narrate', text: 'The Series B closing party. Hunter has been handed another drink, which was the condition.' },
    { t: 'narrate', text: '"The offsite," says Hunter. "January 2014. A lake lodge, in the off season, because Marguerite found it at 70% off. The lake was frozen. The launch was not."' },

    { t: 'scene', spot: 'lodge', set: 'lodge' },
    { t: 'narrate', text: 'Loon Lake Lodge. Sunday morning. Forty people, three days, one Wi-Fi network.' },
    { t: 'say', who: 'topher_lodge', pose: 'happy', text: 'Potluckr for Teams! Launched Friday! FIFTY-TWO team potlucks in one weekend! The goal was ten!' },
    { t: 'say', who: 'topher_lodge', pose: 'smug', text: 'And our number one power user wins the kayak. Except the number one power user is Marguerite. With fourteen. She padded it.' },
    { t: 'say', who: 'marge_lodge', pose: 'think', text: 'I fed forty people for three days, dear. I do not see where a boat comes into it.' },
    { t: 'say', who: 'hunter_lodge', pose: 'think', text: '(Marguerite usually settles these. She cannot settle her own. Before anybody decides anything, I want to look around.)' },

    {
      t: 'investigate',
      leave: 'Go in. The hearing is at brunch',
      thorough: [
        { t: 'say', who: 'hunter_lodge', pose: 'think', text: '(I have looked at everything in this lodge. Forty of us, one network, one toaster. If anybody else used Teams this weekend, they did it somewhere I cannot see.)' },
        { t: 'say', who: 'hunter_lodge', pose: 'happy', text: '(The duck is in my pocket. It has had a quiet weekend. It prefers it that way. 🦆)' },
      ],
      leads: [
        { id: 'board', label: 'Who is on the leaderboard?' },
        { id: 'meals', label: 'Why fourteen potlucks?' },
        { id: 'net', label: 'Who else is on the lodge Wi-Fi?' },
        { id: 'flag', label: 'Is Teams switched on for customers?' },
      ],
      places: [
        {
          id: 'great',
          name: 'The Great Room',
          spot: 'lodge',
          hotspots: [
            {
              id: 'cork', label: 'Noticeboard', x: 12, y: 42, lead: 'board',
              steps: [
                { t: 'say', who: 'hunter_lodge', text: '(Topher printed the leaderboard and pinned it up. Ten names. I know all ten. I had breakfast with them.)' },
                { t: 'gain', evidence: 'leaderboard', text: '🏆 Power User Leaderboard added to your Evidence Drive.' },
              ],
            },
            {
              id: 'router', label: 'Router on the mantel', x: 44, y: 36, lead: 'net',
              steps: [
                { t: 'say', who: 'hunter_lodge', text: '(The lodge has one network. The owner printed me the log. He seemed pleased that anybody asked.)' },
                { t: 'gain', evidence: 'wifi', text: '📶 Lodge Wi-Fi Log added to your Evidence Drive.' },
                { t: 'say', who: 'hunter_lodge', pose: 'think', text: '(Forty-one devices. Forty of us, and a toaster with opinions.)' },
              ],
            },
            {
              id: 'moose', label: 'Moose head', x: 50, y: 19,
              steps: [{ t: 'say', who: 'hunter_lodge', text: '(It is wooden. Topher has named it "Churn" and salutes it. It has not gone away.)' }],
            },
            {
              id: 'boat', label: 'The kayak', x: 86, y: 52,
              steps: [{ t: 'say', who: 'hunter_lodge', text: '(A red kayak, in January, beside a frozen lake. The tag says "For our #1 power user". Marguerite gets seasick on the ferry.)' }],
            },
          ],
          talks: [
            {
              id: 'topher-ask', label: 'Ask Topher about the launch',
              steps: [
                { t: 'say', who: 'topher_lodge', pose: 'happy', text: 'I launched it from the hot tub, Hunter. Friday. I said "we are live" and everybody clapped. That is a launch.' },
                { t: 'say', who: 'hunter_lodge', pose: 'think', text: '(He said it. I am less sure that anybody did it.)' },
              ],
            },
          ],
        },
        {
          id: 'kitchen',
          name: 'The Lodge Kitchen',
          spot: 'lodgekitchen',
          hotspots: [
            {
              id: 'fridge', label: 'Sheet on the fridge', x: 13, y: 32, lead: 'meals',
              steps: [
                { t: 'say', who: 'hunter_lodge', text: "(Marguerite's meal plan. Friday dinner to Sunday brunch, snacks included. One potluck for each, so people can sign up for a dish.)" },
                { t: 'gain', evidence: 'mealplan', text: "🍲 Marguerite's Meal Plan added to your Evidence Drive." },
              ],
            },
            {
              id: 'dishes', label: 'Drying rack', x: 47, y: 42,
              steps: [{ t: 'say', who: 'hunter_lodge', text: '(Forty plates in the drying rack. Under the counter, a row of pots. I count them twice. Fourteen.)' }],
            },
            {
              id: 'urn', label: 'Coffee urn', x: 93, y: 40,
              steps: [{ t: 'say', who: 'hunter_lodge', text: '(The coffee urn holds forty cups. Someone has taped "REFILL = YOU" to it. Nobody has been You since Friday.)' }],
            },
          ],
          talks: [
            {
              id: 'marge-ask', label: 'Ask Marguerite about the kayak',
              steps: [
                { t: 'say', who: 'marge_lodge', text: 'I do not want a kayak, dear. I get seasick on the ferry. I wanted forty people to eat.' },
                { t: 'say', who: 'marge_lodge', pose: 'think', text: 'If the app counted that as winning, the app is counting the wrong thing.' },
              ],
            },
          ],
        },
        {
          id: 'dock',
          name: 'The Dock',
          spot: 'dock',
          hotspots: [
            {
              id: 'laptop', label: 'My laptop', x: 55, y: 44, lead: 'flag',
              steps: [
                { t: 'say', who: 'hunter_lodge', text: '(The only place my laptop gets a second bar. I check the production flags. I do not like what I find.)' },
                { t: 'gain', evidence: 'flag', text: '🚩 Feature Flag added to your Evidence Drive.' },
                { t: 'say', who: 'hunter_lodge', pose: 'sweat', text: '("Flip to EVERYONE at launch." I wrote that note. I did not write who.)' },
              ],
            },
            {
              id: 'sign', label: 'Painted sign', x: 80, y: 70,
              steps: [{ t: 'say', who: 'hunter_lodge', text: '(DUCK RACE CANCELLED. Ice. My duck is in my pocket. It would not have raced. It would have debugged the current.)' }],
            },
            {
              id: 'ice', label: 'The lake', x: 24, y: 40,
              steps: [{ t: 'say', who: 'hunter_lodge', text: '(Frozen solid. That is why the lodge was 70% off, and why there is nobody here but us.)' }],
            },
          ],
          talks: [
            {
              id: 'skyler-ask', label: 'Ask Skyler why he is out here',
              steps: [
                { t: 'say', who: 'skyler_lodge', pose: 'sweat', text: 'Topher says I have to run the hearing. He cannot be the judge and the accuser, and Marguerite is the one accused.' },
                { t: 'say', who: 'skyler_lodge', pose: 'sweat', text: 'I have never run a meeting, Hunter. What do I even say?' },
                { t: 'say', who: 'hunter_lodge', text: '"Order," I think. Then you ask what the number is, and who says so.' },
                { t: 'say', who: 'skyler_lodge', pose: 'think', text: 'Order. ...I could get used to that.' },
              ],
            },
          ],
        },
      ],
    },

    { t: 'scene', spot: 'lodge', set: 'lodge' },
    { t: 'narrate', text: 'Sunday brunch. The picnic table has been turned to face the fire. It is the first hearing Skyler has ever run.' },
    { t: 'say', who: 'skyler_lodge', pose: 'sweat', text: 'Order? ...Order. Topher says Marguerite cheated. If guilty: the dishes, and no kayak.' },
    { t: 'say', who: 'topher_lodge', pose: 'smug', text: 'I will testify. I prepared in the hot tub.' },

    {
      t: 'cross',
      title: 'Product-Market Fit',
      witness: 'topher_lodge',
      statements: [
        {
          text: 'Leave Marguerite out, and the rest of that leaderboard is strangers. Nine fans I have never met.',
          replies: [
            {
              to: 'teams', view: { who: 'ext' }, fair: true,
              steps: [
                { t: 'say', who: 'topher_lodge', pose: 'sweat', text: 'Zero is a very exclusive number.' },
                { t: 'say', who: 'skyler_lodge', pose: 'think', text: 'So nobody from outside made a team potluck. Then who are the nine? I would like to see their names.' },
              ],
            },
            {
              to: 'flag', fair: true,
              steps: [
                { t: 'say', who: 'topher_lodge', pose: 'think', text: '"STAFF ONLY." That sounds like a kitchen door.' },
                { t: 'say', who: 'skyler_lodge', pose: 'think', text: 'So strangers could not get in. But he says he has nine of them. Is there a list of who they are?' },
              ],
            },
          ],
          contradiction: { evidence: 'leaderboard' },
          objection: 'READ THE ADDRESSES!',
          press: [
            { t: 'say', who: 'topher_lodge', pose: 'smug', text: 'I do not need to read the names. I can feel a fan from here.' },
            { t: 'say', who: 'hunter_lodge', pose: 'think', text: '(He has not read the names. I have. They were on the noticeboard.)' },
          ],
          onCorrect: [
            { t: 'say', who: 'hunter_lodge', pose: 'point', text: 'The leaderboard. All ten addresses end in @potluckr.com. Number two is you, Topher.' },
            { t: 'say', who: 'topher_lodge', pose: 'shock', text: 'I am my own second-biggest fan?' },
            { t: 'say', who: 'marge_lodge', pose: 'smug', text: 'And I am your first, dear. Apparently.' },
            { t: 'say', who: 'hunter_lodge', text: 'The ten biggest fans are not out there. They are in here. Eating.' },
          ],
        },
        {
          text: 'Fifty-two team potlucks in one weekend. The goal was ten. That is 520% of goal.',
          press: [
            { t: 'say', who: 'topher_lodge', pose: 'happy', text: 'Five hundred and twenty percent. I rounded down.' },
            { t: 'say', who: 'skyler_lodge', pose: 'think', text: 'It is exactly 520. ...Sorry. Order.' },
          ],
        },
        {
          text: 'I announced Teams on Friday afternoon. By Sunday I had written my acceptance speech.',
          press: [{ t: 'say', who: 'topher_lodge', pose: 'happy', text: 'From the hot tub. Some launches need a stage. This one needed jets.' }],
        },
        {
          text: 'And at the top of the board is Marguerite, with fourteen. There is a kayak in this. I will be coming back to it.',
          press: [{ t: 'say', who: 'marge_lodge', pose: 'think', text: 'I have never once wanted a boat, dear.' }],
        },
      ],
      hints: [
        '(You explain it to the duck. "He says he has never met them." The duck is in your pocket. It is warm in there.)',
        '(He says the rest of the top ten are strangers. You took the leaderboard off the noticeboard. Read who is on it.)',
        'Go to statement 1 and present the Power User Leaderboard.',
      ],
      wrong: [
        { t: 'say', who: 'topher_lodge', pose: 'smug', text: 'Not it! That is 0% of goal.' },
        { t: 'say', who: 'skyler_lodge', pose: 'sweat', text: 'I think that costs you Credibility. ...It does. Order.' },
      ],
      replies: [
        {
          to: 'report',
          steps: [
            { t: 'say', who: 'topher_lodge', pose: 'happy', text: 'My report! Thank you! Nobody ever reads it back to me.' },
            { t: 'say', who: 'skyler_lodge', pose: 'think', text: 'He wrote that one. I do not think you can surprise him with it.' },
          ],
        },
        {
          to: 'teams',
          steps: [
            { t: 'say', who: 'topher_lodge', pose: 'smug', text: 'Friday, Saturday, Sunday. I know what days are, Hunter.' },
            { t: 'say', who: 'skyler_lodge', pose: 'sweat', text: 'It counts potlucks. I cannot tell which of his words it is arguing with. Sorry. Order.' },
          ],
        },
        {
          to: 'wifi',
          steps: [
            { t: 'say', who: 'topher_lodge', pose: 'smug', text: 'That proves the lodge has Wi-Fi. I could have told you that. It reaches the hot tub.' },
          ],
        },
        {
          to: 'flag',
          steps: [
            { t: 'say', who: 'topher_lodge', pose: 'happy', text: '"Launch announced: Friday, from a hot tub." You see? It is in the SYSTEM!' },
            { t: 'say', who: 'marge_lodge', pose: 'think', text: 'You have made him happy, dear. I do not think that was the plan.' },
          ],
        },
      ],
    },

    { t: 'say', who: 'skyler_lodge', pose: 'think', text: 'So the top ten are us. But fifty-two is a lot of potlucks. Some of them must be real. ...Must they?' },
    {
      t: 'reconcile',
      who: 'skyler_lodge',
      prompt: 'Then where were they all made? One number is on both of these documents. Tap it in each.',
      mode: 'same',
      docs: [{ evidence: 'report' }, { evidence: 'wifi' }],
      answer: ['52', '52'],
      onCorrect: [
        { t: 'say', who: 'hunter_lodge', pose: 'point', text: 'Fifty-two team potlucks created, says the launch report. Fifty-two created from the lodge Wi-Fi, says the lodge.' },
        { t: 'say', who: 'hunter_lodge', text: 'Every one of them was made in this building. By forty of us and, possibly, a toaster.' },
        { t: 'say', who: 'topher_lodge', pose: 'sweat', text: 'The toaster could be a customer.' },
      ],
      hints: [
        '(You explain it to the duck. "How many were made here?" The duck cannot count. It can wait.)',
        '(The launch report counts team potlucks. So does the lodge.)',
        'Tap 52 on the left and 52 on the right.',
      ],
      wrong: [
        { t: 'say', who: 'skyler_lodge', pose: 'sweat', text: 'Those are not the same number. I checked twice. Order.' },
        { t: 'say', who: 'topher_lodge', pose: 'smug', text: 'Credibility! Down! I love this job.' },
      ],
    },

    { t: 'say', who: 'topher_lodge', pose: 'sweat', text: 'Fine. We used our own product. That is called dogfooding. But she STILL padded it. Let me finish.' },
    {
      t: 'cross',
      title: 'Fourteen Potlucks',
      witness: 'topher_lodge',
      statements: [
        {
          text: 'Using your own product is a best practice. I read it on a blog. Twice.',
          press: [{ t: 'say', who: 'marge_lodge', text: 'It was called dinner, dear.' }],
        },
        {
          text: 'But I made six, and I was TRYING. I made a potluck for a nap.',
          press: [{ t: 'say', who: 'skyler_lodge', pose: 'think', text: 'I RSVPed to the nap. Nobody brought anything.' }],
        },
        {
          text: 'She had no reason to make fourteen except the leaderboard. She padded it. For the boat.',
          contradiction: { evidence: 'mealplan' },
          objection: 'COUNT THE MEALS!',
          press: [
            { t: 'say', who: 'topher_lodge', pose: 'smug', text: 'Fourteen. In a weekend. Nobody eats fourteen times in a weekend.' },
            { t: 'say', who: 'hunter_lodge', pose: 'think', text: '(Fourteen what, though? What was she feeding?)' },
          ],
          onCorrect: [
            { t: 'say', who: 'hunter_lodge', pose: 'point', text: 'Her meal plan. Forty people, Friday dinner to Sunday brunch. Meals and snacks: 14.' },
            { t: 'say', who: 'hunter_lodge', text: 'One potluck per meal. So the vegetarians can find the food.' },
            { t: 'say', who: 'marge_lodge', pose: 'smug', text: 'I was not padding a leaderboard, dear. I was feeding you.' },
            { t: 'say', who: 'topher_lodge', pose: 'sweat', text: 'Then who was I competing with?!' },
            { t: 'say', who: 'skyler_lodge', pose: 'happy', text: 'Order! ...That one felt right.' },
          ],
        },
      ],
      hints: [
        '(You explain it to the duck. "He says she had no reason." The duck has eaten nothing all weekend and still knows better.)',
        '(He says there was no reason for fourteen. There was a reason on the fridge.)',
        "Go to statement 3 and present Marguerite's Meal Plan.",
      ],
      wrong: [
        { t: 'say', who: 'topher_lodge', pose: 'smug', text: 'No! That is the leaderboard talking.' },
        { t: 'say', who: 'skyler_lodge', pose: 'sweat', text: 'Credibility. Sorry, Hunter. Order.' },
      ],
      replies: [
        {
          to: 'leaderboard',
          steps: [
            { t: 'say', who: 'topher_lodge', pose: 'smug', text: 'Fourteen for her, six for me. You are doing my job for me, Hunter. Keep going.' },
            { t: 'say', who: 'skyler_lodge', pose: 'think', text: 'It says how many she made. We all agree on how many.' },
          ],
        },
        {
          to: 'kayak',
          steps: [
            { t: 'say', who: 'marge_lodge', pose: 'smug', text: 'I am still looking for the receipt for that, dear. It is the only part of it I want.' },
            { t: 'say', who: 'topher_lodge', pose: 'sweat', text: 'It was an impulse kayak!' },
          ],
        },
        {
          to: 'wifi',
          steps: [
            { t: 'say', who: 'skyler_lodge', pose: 'sweat', text: 'That says we were all here. She was here too. I do not think it helps her.' },
          ],
        },
      ],
    },

    {
      t: 'present',
      who: 'skyler_lodge',
      prompt: 'Then show me the launch weekend without any of us in it.',
      answer: { evidence: 'teams', view: { who: 'ext' } },
      objection: 'TAKE US OUT!',
      onCorrect: [
        { t: 'say', who: 'hunter_lodge', pose: 'point', text: 'Leaving out every @potluckr.com account: zero. Friday, Saturday, Sunday. Zero.' },
        { t: 'say', who: 'topher_lodge', pose: 'shock', text: 'Zero percent of goal?!' },
        { t: 'say', who: 'hunter_lodge', text: 'We launched a product and the only people who used it were the people who built it. In a lodge. In January.' },
        {
          t: 'picture', caption: 'The launch party was full. Everybody there worked there.', focus: 4, to: 94,
          alt: 'Topher opens the door of a snowy log cabin with a red carpet, balloons and a tray of drinks. The only one outside is a puzzled deer. The table behind him is full, but only with his own colleagues. Marge serves the casserole.',
        },
        { t: 'say', who: 'marge_lodge', pose: 'think', text: 'That is not a market, dear. That is a household.' },
      ],
      wrongCut: [{ t: 'say', who: 'skyler_lodge', text: 'That still has us in it. I think. Take us out, then present. (No Credibility lost.)' }],
      hints: [
        '(You explain it to the duck. "Who is the launch for?" Not for the people in this lodge.)',
        '(The Teams Launch Table can leave out @potluckr.com accounts.)',
        'Open the Teams Launch Table, set "Count" to "Not @potluckr.com", then present.',
      ],
      wrong: [{ t: 'say', who: 'skyler_lodge', text: 'That is not the launch table. Order.' }],
      replies: [
        {
          to: 'report',
          steps: [
            { t: 'say', who: 'skyler_lodge', pose: 'sweat', text: 'That is all fifty-two. I am in there four times. One of them was a snack.' },
          ],
        },
        {
          to: 'leaderboard',
          steps: [
            { t: 'say', who: 'marge_lodge', pose: 'smug', text: 'That is nothing but us, dear. He would like the opposite.' },
          ],
        },
        {
          to: 'flag',
          steps: [
            { t: 'say', who: 'skyler_lodge', pose: 'think', text: 'That says who was allowed in. I want to know who came. ...I think those are different. Order.' },
          ],
        },
      ],
    },

    { t: 'say', who: 'skyler_lodge', pose: 'think', text: 'Zero. But there are a lot of people out there. Hunter, you know how it works. Could you... take the stand? Please?' },
    {
      t: 'testify',
      who: 'skyler_lodge',
      title: 'Somebody Has to Ask',
      record: [
        'Every one of them was made in this building. By forty of us and, possibly, a toaster.',
        'Leaving out every @potluckr.com account: zero. Friday, Saturday, Sunday. Zero.',
      ],
      questions: [
        {
          ask: 'First question. I wrote it on my hand. Was Teams switched on this weekend?',
          answers: [
            {
              text: 'No. It was off.',
              steps: [
                { t: 'say', who: 'skyler_lodge', pose: 'think', text: 'But your flag says "teams_enabled: true". And I RSVPed to a nap.' },
              ],
            },
            {
              text: 'Yes. Anybody could use it.',
              steps: [
                { t: 'say', who: 'skyler_lodge', pose: 'think', text: 'Anybody? The flag has another line. It says STAFF ONLY. In capitals.' },
              ],
            },
            {
              text: 'On, but only for staff.',
              ok: true,
              steps: [
                { t: 'say', who: 'topher_lodge', pose: 'shock', text: 'ONLY for staff? I told a whole hot tub that we were live!' },
                { t: 'say', who: 'marge_lodge', pose: 'smug', text: 'You were, dear. To the hot tub.' },
              ],
            },
          ],
          hints: [
            '(You explain it to the duck. The duck has no switch. It has never had a launch go wrong.)',
            '(The flag you found on the dock has more than one line. Read them together.)',
            'The Feature Flag says "teams_enabled: true" and "STAFF ONLY". Answer: on, but only for staff.',
          ],
        },
        {
          ask: 'So somebody had to open it to everyone. Whose job was that?',
          answers: [
            {
              text: 'Nobody. I wrote the note, and left out the name.',
              ok: true,
              steps: [
                { t: 'say', who: 'skyler_lodge', pose: 'shock', text: 'You can do that? Leave out the name?' },
                { t: 'say', who: 'marge_lodge', pose: 'think', text: 'Everybody can, dear. That is how the coffee urn got empty.' },
              ],
            },
            {
              text: 'Topher. He launched it.',
              steps: [
                { t: 'say', who: 'topher_lodge', pose: 'sweat', text: 'I was in WATER, Hunter. I had no keyboard.' },
                { t: 'say', who: 'skyler_lodge', text: 'And the note does not say Topher.' },
              ],
            },
            {
              text: 'You, Skyler. You are the PM.',
              steps: [
                { t: 'say', who: 'skyler_lodge', pose: 'shock', text: 'Me?! (reads the flag twice) It does not say me. Please do not do that again.' },
              ],
            },
          ],
          hints: [
            '(You explain it to the duck. The duck says it was not the duck.)',
            '(There is a note on the flag: "to be flipped by". Read the rest of that line. You know who wrote it.)',
            'The flag says "to be flipped by: (nobody named)". Answer: nobody, and you wrote the note.',
          ],
        },
        {
          ask: 'Last one. I have to write something down. Did Teams fail?',
          answers: [
            {
              text: 'Yes. We asked the world, and it said no.',
              steps: [
                { t: 'say', who: 'skyler_lodge', pose: 'think', text: 'The world never saw it. You said "only for staff". We asked us.' },
              ],
            },
            {
              text: 'It has not failed. It has not started.',
              ok: true,
              steps: [
                { t: 'say', who: 'marge_lodge', pose: 'happy', text: 'There, dear. That is the first true thing anybody has said about it.' },
                { t: 'say', who: 'topher_lodge', pose: 'shock', text: 'Then how do we START it?!' },
                { t: 'shout', who: 'hunter_lodge', text: 'FLIP THE FLAG!' },
              ],
            },
            {
              text: 'No. It hit 520% of goal.',
              steps: [
                { t: 'say', who: 'topher_lodge', pose: 'happy', text: 'FINALLY. Put him on the banner.' },
                { t: 'say', who: 'skyler_lodge', pose: 'sweat', text: 'You took us out of that number, Hunter. It was zero. You said it twice.' },
              ],
            },
          ],
          hints: [
            '(You explain it to the duck. "Can you lose a race nobody told you about?" The duck race was cancelled. It has views.)',
            '(You said "only for staff" a minute ago. So how many customers have said no to Teams?)',
            'Nobody outside has seen it, so nobody has turned it down. Answer: it has not failed, it has not started.',
          ],
        },
      ],
      wrong: [{ t: 'say', who: 'skyler_lodge', pose: 'sweat', text: 'That costs you Credibility. Sorry, Hunter. You are under oath. I think we have an oath.' }],
    },

    { t: 'say', who: 'skyler_lodge', pose: 'happy', text: 'Marguerite is NOT GUILTY. She made fourteen potlucks because there were fourteen meals.' },
    { t: 'say', who: 'marge_lodge', pose: 'happy', text: 'Thank you, dear. You ran that well. You said "order" nine times.' },
    { t: 'say', who: 'skyler_lodge', pose: 'think', text: '...I liked it. Is that bad?' },
    { t: 'say', who: 'topher_lodge', pose: 'sweat', text: 'Which leaves the kayak. And the dishes.' },
    { t: 'say', who: 'hunter_lodge', text: 'Can a filter win a kayak? I nominate "where email is not ours". We never wrote it.' },
    { t: 'say', who: 'marge_lodge', pose: 'smug', text: 'Granted. And Topher does the dishes, dear. All fourteen meals of them.' },
    { t: 'narrate', text: '(Hunter flipped the flag on Monday. By Friday there were two real teams. One was a parish hall in Dayton, Ohio. It was still the best launch Potluckr ever had.)' },

    { t: 'scene', spot: 'overview', set: 'party' },
    { t: 'narrate', text: 'The closing party, now. Skyler has gone very quiet.' },
    { t: 'say', who: 'skyler', pose: 'think', text: 'I said "order" nine times.' },
    { t: 'narrate', text: '"Ten," says Hunter. "And every week since." Brad pulls his chair closer. "So what happened to Potluckr?"' },
    {
      t: 'end',
      title: 'Not guilty!',
      text: 'Action items: Leave staff out of every launch number (Hunter). Name who flips the flag (Skyler). Return the kayak, with a receipt (Topher). Feed forty people (Marguerite, done).',
    },
  ],
};
