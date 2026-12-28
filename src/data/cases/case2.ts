import type { Case } from '../../engine/types';
import { cast } from '../cast';

/**
 * Case 2: The Case of the 9am Midnight.
 * Truth: Chip's Acme deal was signed Wednesday Sep 30 at 8:12 PM Pacific, inside Q3.
 * The warehouse stores UTC, where that moment is already Thursday Oct 1, so the
 * dashboard filed it in Q4. Re-cut the deals chart to Pacific time to prove it.
 */

const DAYS = ['Mon 28', 'Tue 29', 'Wed 30', 'Thu 1', 'Fri 2'];
// New ARR closed per day, in $K. Same deals, two clocks.
const UTC = [95, 80, 10, 455, 60];
const PACIFIC = [110, 65, 410, 45, 70];

export const case2: Case = {
  id: 'nine-am-midnight',
  number: 2,
  title: 'The Case of the 9am Midnight',
  tagline: 'The deal closed Wednesday night. The dashboard says Thursday. Somebody is in UTC.',
  player: 'ada',
  sidekick: 'hunch',
  season: 'A',
  cast,
  evidence: {
    deals: {
      id: 'deals',
      name: 'Deals Dashboard',
      icon: '💰',
      summary: 'New ARR closed per day around the end of Q3.',
      detail: 'Dashboard: "Sales Leaderboard 🔥"\nQ3 ends after Wednesday, September 30.\n\nYou can re-cut this chart: change which clock it uses.',
      chart: {
        labels: DAYS,
        unit: 'K',
        controls: [{ id: 'tz', label: 'Timezone', options: [{ id: 'utc', label: 'UTC (warehouse default)' }, { id: 'pacific', label: 'Pacific (company time)' }] }],
        series: (v) => [{ name: 'New ARR closed ($K)', values: v.tz === 'pacific' ? PACIFIC : UTC, color: v.tz === 'pacific' ? '#69db7c' : '#ff8787' }],
        note: (v) =>
          v.tz === 'pacific'
            ? "On Pacific time, the $400K Acme deal lands on Wednesday the 30th. That's Q3."
            : 'On UTC, the $400K Acme deal lands on Thursday the 1st. That would make it Q4.',
      },
    },
    contract: {
      id: 'contract',
      name: 'Acme Contract Certificate',
      icon: '📄',
      summary: 'The e-signature receipt for the Acme deal.',
      detail: 'SignIt certificate of completion\n\nEnvelope: Acme Corp × Synergyly\nValue: $400K ARR\nStatus: Completed\nCompleted: 2026-10-01T03:12:44Z',
    },
    slackmsg: {
      id: 'slackmsg',
      name: "Chip's Slack Message",
      icon: '💬',
      summary: 'Posted in #sales-wins.',
      detail: '#sales-wins\n\nChip Closer, Wed Sep 30, 8:15 PM\nWE GOT ACME!!! 🎉🎉🎉 $400K, Q3 BABY\n\n(14 replies, 61 reactions, 1 🦆)',
    },
    policy: {
      id: 'policy',
      name: 'Finance Policy',
      icon: '📘',
      summary: 'How Synergyly counts quarters.',
      detail: 'Section 4.2: Quarter close\n\nA quarter closes at 11:59 PM Pacific Time on its last day.\nAll revenue reporting uses Pacific Time.\n\n(Nobody has read past section 4.2.)',
    },
    readme: {
      id: 'readme',
      name: 'Warehouse README',
      icon: '🗄️',
      pic: 'warehouse_readme',
      summary: 'How the data warehouse stores time.',
      detail: 'README.md  (last edited by Hunter Legacy, 2024)\n\n## Timestamps\nAll timestamps are stored in UTC.\nConvert to Pacific before reporting!!!\n\n## Known issues\nThe Sales Leaderboard does not convert. TODO: fix (Hunter)',
    },
    mug: {
      id: 'mug',
      name: 'The Shame Mug',
      icon: '☕',
      summary: 'Currently sitting on the signups dashboard. Symbolically.',
      detail: '"World\'s Okayest PM." Chipped.\nLast awarded to: the event signup_completed.',
    },
  },
  startingEvidence: ['deals', 'contract', 'slackmsg', 'policy', 'mug'],
  steps: [
    { t: 'narrate', text: 'Monday, October 5th. 9:00 AM.' },
    { t: 'slack', who: 'skyler', channel: 'exec-channel', text: 'why does Q3 have a deal from Q4 in it' },
    { t: 'slack', who: 'chip', channel: 'exec-channel', text: 'WEDNESDAY. I closed it Wednesday night. I had a customer who watched me do it.' },
    { t: 'slack', who: 'brad', channel: 'exec-channel', text: 'I am staying out of this one. I have made a slide about staying out of it.' },
    { t: 'react', emoji: ['👀', '😬', '🦆'], by: ['brad', 'chip', '?'] },

    { t: 'scene', spot: 'overview' },
    { t: 'narrate', text: '12:00 PM. The QBR Tribunal reconvenes. The Shame Mug has been moved to a place of honor beside the snack drawer.' },
    { t: 'say', who: 'skyler', text: 'Order! Today: Chip says he closed the $400K Acme deal in Q3. The dashboard says Q4.' },
    { t: 'say', who: 'skyler', pose: 'smug', text: 'If Chip padded his quarter, he gets the Shame Mug. And his commission check gets... a conversation.' },
    { t: 'say', who: 'chip', pose: 'sweat', text: 'Ada! My guy! My gal! I had a customer who said you were the best analyst in the building.' },
    { t: 'say', who: 'ada', pose: 'think', text: '(Chip has "a customer who said" something for every occasion. Nobody has ever met this customer.)' },
    { t: 'say', who: 'brad', pose: 'smug', text: "The numbers are simple, Skyler. Chip missed the deadline and fudged it. I made a slide. It's one arrow, pointing at Chip." },
    { t: 'if', fix: 'vanishing-signups:dashboard', then: [
      { t: 'say', who: 'brad', pose: 'smug', text: 'And do not tell me the dashboard is wrong. Ada fixed dashboards. I saw the ticket close.' },
      { t: 'say', who: 'ada', pose: 'think', text: '(I fixed ONE dashboard, Brad.)' },
    ] },
    { t: 'if', fix: 'vanishing-signups:owner', then: [
      { t: 'say', who: 'sam', pose: 'sweat', text: 'For the record, I own the tracking plan now. It was that or the mug.' },
    ] },
    { t: 'say', who: 'hunch', pose: 'happy', text: 'Press everything. Present when your evidence disagrees. I have been studying calendars. My analysis says there are several.' },

    {
      t: 'cross',
      title: 'The Late Deal',
      witness: 'brad',
      statements: [
        {
          text: 'Q3 ended at midnight on Wednesday, September 30th.',
          bonus: {
            answer: { evidence: 'policy' },
            steps: [
              { t: 'say', who: 'ada', pose: 'point', text: 'Finance Policy, section 4.2: the quarter closes at 11:59 PM Pacific. Not "the midnight on your watch".' },
              { t: 'say', who: 'brad', pose: 'sweat', text: 'That is the same midnight! ...Is that the same midnight?' },
            ],
          },
          pressShout: 'WHICH TIMEZONE?!',
          press: [
            { t: 'say', who: 'brad', pose: 'shock', text: 'Midnight! The regular one! The one on my watch!' },
            { t: 'say', who: 'skyler', pose: 'think', text: "Finance has a policy about this. I'm told it's very boring." },
            { t: 'say', who: 'ada', pose: 'think', text: '(The Finance Policy says quarters close at 11:59 PM Pacific. Keep that in mind.)' },
          ],
        },
        {
          text: "Chip's Acme deal shows up on Thursday, October 1st. Right there on the deals dashboard.",
          bonus: {
            answer: { evidence: 'deals', view: { tz: 'pacific' } },
            steps: [
              { t: 'say', who: 'ada', pose: 'point', text: 'Change the clock to Pacific, and the same deal on the same dashboard moves to Wednesday.' },
              { t: 'say', who: 'brad', pose: 'shock', text: 'You cannot just CHANGE the clock! ...Can you change the clock?' },
              { t: 'say', who: 'ada', pose: 'think', text: '(You can. Next I need somebody to tell me which clock the warehouse keeps.)' },
            ],
          },
          press: [
            { t: 'say', who: 'brad', pose: 'smug', text: 'The dashboard is called "Sales Leaderboard" and it has a fire emoji in the title. It does not lie.' },
            { t: 'say', who: 'ada', pose: 'think', text: "(A dashboard shows a day. But whose day? It doesn't say which clock it's reading.)" },
          ],
        },
        {
          text: 'The contract itself was completed October 1st. It says so right on it.',
          bonus: {
            answer: { evidence: 'contract' },
            steps: [
              { t: 'say', who: 'ada', pose: 'point', text: 'It says 03:12:44Z. The Z is a clock, Brad. It is just not our clock.' },
              { t: 'say', who: 'brad', pose: 'think', text: 'I assumed the Z stood for "zero doubt".' },
            ],
          },
          press: [
            { t: 'say', who: 'brad', text: '2026-10-01. Year, month, day. I can read a date, Ada.' },
            { t: 'say', who: 'ada', pose: 'think', text: '(There\'s a "Z" at the end of that timestamp. That letter is doing a lot of work.)' },
          ],
        },
        {
          text: "And Chip didn't celebrate until Thursday morning. Because he knew he was late.",
          contradiction: { evidence: 'slackmsg' },
          objection: 'OBJECTION!',
          press: [
            { t: 'say', who: 'brad', text: 'If you close a deal, you post in #sales-wins immediately. Everyone knows that. Chip waited. Suspicious.' },
            { t: 'say', who: 'chip', pose: 'sweat', text: "I didn't wait! I never wait! I had a customer who said I'm \"aggressively punctual.\"" },
          ],
          onCorrect: [
            { t: 'say', who: 'ada', pose: 'point', text: 'Chip posted "WE GOT ACME" in #sales-wins on Wednesday at 8:15 PM. Three minutes after signing.' },
            { t: 'say', who: 'brad', pose: 'shock', text: 'Wednesday?! But... Slack timestamps are just... vibes!' },
            { t: 'react', emoji: ['🔥', '🎉', '🦆'] },
            { t: 'say', who: 'skyler', pose: 'think', text: 'So the people in this room say Wednesday, and the computers say Thursday. Which is it?' },
            { t: 'say', who: 'ada', text: "Both. It depends whose clock you ask. Let's ask the person who owns the clock." },
          ],
        },
      ],
      hints: [
        "Fun fact: it's always midnight somewhere. Usually in a spreadsheet.",
        'Brad claims Chip waited until Thursday to celebrate. Do you have anything that shows when Chip actually posted?',
        "Go to statement 4 and present Chip's Slack Message.",
      ],
      wrong: [
        { t: 'say', who: 'skyler', pose: 'think', text: "Ada, I don't see how that proves anything. And I have a board call in 40 minutes." },
        { t: 'say', who: 'brad', pose: 'smug', text: "It's okay, Ada. Not everyone can read a leaderboard." },
      ],
      replies: [
        {
          to: 'deals',
          steps: [
            { t: 'say', who: 'brad', pose: 'happy', text: 'Look at the size of that bar. You can see it from the parking lot.' },
            { t: 'say', who: 'skyler', pose: 'think', text: 'It is one bar and two opinions, Ada. I had both of those before lunch.' },
          ],
        },
        {
          to: 'contract',
          steps: [
            { t: 'say', who: 'brad', pose: 'think', text: '"2026-10-01". I see a date. I agree with the date. We are getting along so well today.' },
            { t: 'say', who: 'chip', pose: 'sweat', text: 'It also says $400K! Could we spend a little more time on the $400K part?' },
          ],
        },
        {
          to: 'policy',
          steps: [
            { t: 'say', who: 'brad', pose: 'smug', text: 'Section 4.2. I know it well. It is the only section anyone has ever met.' },
            { t: 'say', who: 'skyler', text: 'That tells me when a quarter closes. It does not say one word about Acme, Ada.' },
          ],
        },
      ],
    },

    { t: 'say', who: 'brad', pose: 'point', text: 'Whose clock? MY clock. It is on my slide. Thursday. The bar could not be taller.' },
    { t: 'say', who: 'hunch', pose: 'happy', text: 'New trick! When someone shows a slide, you can object to one PART of it: the title, an axis, a bar, the footnote. Tap the part that misleads.' },
    {
      t: 'chartcrime',
      who: 'brad',
      prompt: 'New ARR by day. Wednesday: ten thousand dollars. Thursday: four hundred and fifty-five. Acme closed on THURSDAY. What could possibly be wrong with that?',
      slide: {
        title: 'THURSDAY WINS THE WEEK',
        kind: 'bar',
        x: ['Mon 28', 'Tue 29', 'Wed 30', 'Thu 1', 'Fri 2'],
        y: [95, 80, 10, 455, 60],
        yTo: 500,
        unit: 'K',
        labels: true,
        foot: 'Source: Sales Leaderboard. Times: as stored.',
      },
      answer: ['foot', 'xaxis'],
      crime: 'No clock on the chart',
      fixedNote: '"As stored" by whom, on which clock? The days along the bottom never say.',
      onCorrect: [
        { t: 'say', who: 'ada', pose: 'point', text: 'Your footnote says "times: as stored". Stored on which clock? A day is only a day once you say where.' },
        { t: 'say', who: 'brad', pose: 'sweat', text: 'It is a footnote, Ada. Nobody reads the footnote. That is what a footnote is FOR.' },
        { t: 'say', who: 'skyler', pose: 'think', text: 'Then let us ask whoever stores the times.' },
      ],
      hints: [
        'The bars look right to me. I counted them. Five.',
        'Every bar sits on a day. But a day depends on a clock. Does the slide say which clock?',
        'Tap the footnote: "Times: as stored".',
      ],
      wrong: [
        { t: 'say', who: 'skyler', pose: 'think', text: 'That part seems fine, Ada. It is the only part I looked at, but it seems fine.' },
        { t: 'say', who: 'brad', pose: 'smug', text: 'The slide is airtight. I used the template with the fire emoji.' },
      ],
    },

    { t: 'if', fix: 'vanishing-signups:checklist', then: [
      { t: 'say', who: 'sam', pose: 'happy', text: 'Hi. I own the warehouse. And since the rename checklist, I check the docs FIRST. Here is the README Hunter left.' },
      { t: 'gain', evidence: 'readme', text: '🗄️ Warehouse README added to your Evidence Drive. (Because you shipped the rename checklist.)' },
    ], else: [
      { t: 'say', who: 'sam', pose: 'sweat', text: "Hi. I own the warehouse. Well, I inherited it. From Hunter. Hunter left a lot of TODOs." },
    ] },

    {
      t: 'cross',
      title: 'The Warehouse',
      witness: 'sam',
      statements: [
        {
          text: "Every timestamp in the warehouse is stored in the company's timezone, Pacific. Obviously.",
          replies: [
            {
              to: 'deals', fair: true,
              steps: [
                { t: 'say', who: 'sam', pose: 'sweat', text: 'It does say "UTC (warehouse default)" on that switch. I thought that was the name of a font.' },
                { t: 'say', who: 'skyler', pose: 'think', text: 'That is a label on a button, Ada. I would like to hear it from whoever set up the warehouse.' },
              ],
            },
          ],
          contradiction: { evidence: 'readme' },
          objection: 'READ THE README!',
          press: [
            { t: 'say', who: 'sam', text: "Pacific. Pretty sure. That's where the office is. And the snack drawer." },
            { t: 'if', fix: 'vanishing-signups:checklist', then: [
              { t: 'say', who: 'ada', pose: 'think', text: "(He already handed me Hunter's README. It is in the drive.)" },
            ], else: [
              { t: 'say', who: 'hunch', pose: 'think', text: "Sam just forwarded me Hunter's old README. I put it in your Evidence Drive. You're welcome!" },
              { t: 'gain', evidence: 'readme', text: '🗄️ Warehouse README added to your Evidence Drive.' },
            ] },
          ],
          onCorrect: [
            { t: 'say', who: 'ada', pose: 'point', text: 'Hunter\'s README says it plainly: "All timestamps are stored in UTC. Convert to Pacific before reporting!!!"' },
            { t: 'say', who: 'ada', text: 'And under known issues: "The Sales Leaderboard does not convert."' },
            { t: 'say', who: 'sam', pose: 'shock', text: 'Three exclamation marks. Hunter really meant it.' },
          ],
        },
        {
          text: 'And each one is recorded the exact second the event happens.',
          press: [{ t: 'say', who: 'sam', pose: 'happy', text: 'To the millisecond. We are very precise. Precisely when, I mean. Not where.' }],
        },
        {
          text: 'And the dashboard just shows the day the warehouse gives it. Computers are good at days.',
          press: [{ t: 'say', who: 'sam', pose: 'think', text: "Days are just numbers. Numbers don't have timezones. Right? ...Right?" }],
        },
      ],
      hints: [
        'Have you tried asking Sam what time it is? He has a lot of clocks.',
        'Sam opens with a claim about which clock the warehouse uses. Press him on it. Someone wrote this down once.',
        "The lie is his very first statement. Present Hunter's Warehouse README on statement 1 (press it first if you do not have the README yet).",
      ],
      wrong: [
        { t: 'say', who: 'sam', pose: 'think', text: "I... don't think that's a warehouse thing. Is it a warehouse thing?" },
        { t: 'say', who: 'skyler', text: "That's a no. I'm docking your credibility, and I'm late for a board call." },
      ],
      replies: [
        {
          to: 'policy',
          steps: [
            { t: 'say', who: 'sam', pose: 'happy', text: '"All revenue reporting uses Pacific Time." Love that. That is Finance, though. Finance has never visited the warehouse.' },
            { t: 'say', who: 'skyler', pose: 'think', text: 'So that is how Finance wants it. I still do not know how Sam has it.' },
          ],
        },
        {
          to: 'contract',
          steps: [
            { t: 'say', who: 'sam', pose: 'think', text: 'That stamp is from SignIt. They have their own computers. I am not allowed near them.' },
            { t: 'say', who: 'skyler', text: 'He has a point, Ada. It is a receipt from another company. Docked.' },
          ],
        },
        {
          to: 'deals',
          steps: [
            { t: 'say', who: 'sam', pose: 'sweat', text: 'It has a switch with two clocks on it. I have never dared to touch it.' },
            { t: 'say', who: 'skyler', pose: 'think', text: 'It says Wednesday or Thursday, depending on who touched it last. I cannot rule on that.' },
          ],
        },
        {
          to: 'slackmsg',
          steps: [
            { t: 'say', who: 'sam', pose: 'happy', text: '61 reactions! I was one of those. I did the little trumpet.' },
            { t: 'say', who: 'skyler', text: 'It proves Chip was loud on a Wednesday, Ada. It does not prove anything about a warehouse.' },
          ],
        },
      ],
    },

    { t: 'say', who: 'skyler', pose: 'think', text: 'Fine. The warehouse speaks UTC. Finance speaks Pacific. I speak "where is my number".' },
    { t: 'say', who: 'brad', pose: 'point', text: 'The dashboard STILL says Thursday, Ada!' },
    { t: 'say', who: 'hunch', pose: 'happy', text: 'Re-cut time! The Deals Dashboard has a clock you can change. Show Skyler the deals on the clock that counts.' },

    {
      t: 'present',
      who: 'skyler',
      prompt: "Show me the deals on the company's clock. Which day did Acme really close?",
      answer: { evidence: 'deals', view: { tz: 'pacific' } },
      objection: 'CHANGE THE CLOCK!',
      onCorrect: [
        { t: 'say', who: 'ada', pose: 'point', text: 'On Pacific time, the company\'s official clock, the $400K Acme deal lands on Wednesday, September 30th.' },
        { t: 'say', who: 'ada', text: 'Signed at 8:12 PM Pacific. That\'s 3:12 AM the next day in UTC. The "Z" on the contract means UTC.' },
        { t: 'say', who: 'ada', text: 'The deal closed in Q3 with almost four hours to spare. The dashboard was just reading the wrong clock.' },
        {
          t: 'picture', caption: 'On Wednesday night, the server was already having breakfast.', focus: 22, to: 88,
          alt: 'A dark office at night with a moon in the window. Chip holds up a signed contract and stares at a server rack in a white bathrobe. It yawns at a breakfast table in its own private patch of morning sun, with a rooster on top.',
        },
        { t: 'say', who: 'brad', pose: 'shock', text: 'So midnight... is a SUGGESTION?!' },
        { t: 'say', who: 'chip', pose: 'happy', text: 'I had a customer who said I would be vindicated! Today, that customer is me!' },
        { t: 'say', who: 'hunch', pose: 'smug', text: "For the record, I've always been in UTC. I'm a robot. Time zones are a human problem." },
        { t: 'react', emoji: ['🎉', '🔥', '🎉', '🦆'] },
      ],
      wrongCut: [
        { t: 'say', who: 'hunch', pose: 'think', text: 'Right dashboard! Wrong clock. It\'s still showing UTC. Switch the timezone, then present. (No Credibility lost.)' },
      ],
      hints: [
        'Try turning the dashboard off and on again. In a different country.',
        "The Finance Policy says quarters close on Pacific time. What does the Deals Dashboard look like on Pacific time?",
        'Open the Deals Dashboard, set "Timezone" to "Pacific (company time)", then press "Present this cut".',
      ],
      wrong: [{ t: 'say', who: 'skyler', text: "That's not the deals, Ada. Show me the deals." }],
      replies: [
        {
          to: 'contract',
          steps: [
            { t: 'say', who: 'skyler', pose: 'think', text: '"03:12:44Z". That is a subtraction problem, Ada. I have people for that. You are the people.' },
          ],
        },
        {
          to: 'slackmsg',
          steps: [
            { t: 'say', who: 'chip', pose: 'happy', text: '8:15 PM! On a Wednesday! Read it again, but slower!' },
            { t: 'say', who: 'skyler', text: 'That is when Chip told everyone. I asked where the money was filed.' },
          ],
        },
        {
          to: 'policy',
          steps: [
            { t: 'say', who: 'skyler', pose: 'think', text: 'Pacific. Good, that is the rule. A rule is not a chart, and I was promised a chart.' },
            { t: 'say', who: 'brad', pose: 'smug', text: 'I have a chart. Nobody has asked for it again.' },
          ],
        },
      ],
    },

    { t: 'say', who: 'skyler', pose: 'happy', text: 'This tribunal finds Chip Closer... NOT GUILTY! The deal counts in Q3.' },
    { t: 'react', emoji: ['🎉', '🎉', '💰', '🦆'] },
    { t: 'say', who: 'skyler', pose: 'think', text: 'Which leaves the Shame Mug. Again.' },
    { t: 'say', who: 'sam', pose: 'sweat', text: "Can a timezone hold a mug? Because I'd like to nominate UTC." },
    { t: 'say', who: 'skyler', pose: 'smug', text: 'Granted. Somebody ship the mug to Greenwich.' },
    { t: 'say', who: 'brad', pose: 'sweat', text: "(retitles his slide 'Key Learnings'. Schedules the retro for 5 PM Pacific. In UTC, that is tomorrow's problem. Dramatically.)" },
    {
      t: 'end',
      title: 'Not guilty!',
      text: 'Action items: Convert the Sales Leaderboard to Pacific (Sam). Print the clock on every chart (Ada). Read past section 4.2 (everyone). Follow up (nobody).',
      choices: [
        { id: 'convert', label: 'Convert the Sales Leaderboard to Pacific (Sam)' },
        { id: 'label', label: 'Print the clock on every chart (Ada)' },
        { id: 'read', label: 'Read past section 4.2 (everyone)' },
      ],
    },
  ],
};
