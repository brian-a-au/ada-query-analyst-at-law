import type { Case, ChartView } from '../../engine/types';
import { cast } from '../cast';

/**
 * Case 1: The Case of the Vanishing Signups (tutorial).
 * Truth: release 4.2 renamed the tracking event the dashboard counts, so
 * signups never dropped. The dashboard just stopped seeing them.
 * The finale teaches "re-cut the chart": count both event names and the line is flat.
 */

const DAYS = ['Mon 14', 'Tue 15', 'Wed 16', 'Thu 17', 'Fri 18'];
// Signups per day by event name and platform. Old + new always equals billing.
const OLD = { web: [164, 0, 0, 0, 0], mobile: [248, 246, 239, 251, 242] };
const NEW = { web: [0, 163, 170, 168, 160], mobile: [0, 0, 9, 2, 8] };
const add = (a: number[], b: number[]) => a.map((v, i) => v + b[i]!);

function pick(v: ChartView) {
  if (v.event === 'user_signed_up') return NEW;
  if (v.event === 'both') return { web: add(OLD.web, NEW.web), mobile: add(OLD.mobile, NEW.mobile) };
  return OLD;
}

export const case1: Case = {
  id: 'vanishing-signups',
  number: 1,
  title: 'The Case of the Vanishing Signups',
  tagline: 'Signups fell 40% overnight. Someone has to take the Shame Mug.',
  player: 'ada',
  sidekick: 'hunch',
  season: 'A',
  cast,
  evidence: {
    dashboard: {
      id: 'dashboard',
      name: 'Signups Dashboard',
      icon: '📉',
      summary: 'Daily signups. Brad says they fell 40% on Tuesday.',
      detail: 'Dashboard: "Growth KPIs (DO NOT EDIT)"\nLast edited by Hunter Legacy, 2024.\n\nYou can re-cut this chart: change what it counts and how it splits.',
      chart: {
        labels: DAYS,
        controls: [
          { id: 'event', label: 'Count event', options: [{ id: 'signup_completed', label: 'signup_completed' }, { id: 'user_signed_up', label: 'user_signed_up' }, { id: 'both', label: 'Both' }] },
          { id: 'split', label: 'Split by', options: [{ id: 'none', label: 'Total' }, { id: 'platform', label: 'Platform' }] },
        ],
        series: (v) => {
          const d = pick(v);
          return v.split === 'platform'
            ? [{ name: 'Web', values: d.web, color: '#ffa94d' }, { name: 'Mobile app', values: d.mobile, color: '#b197fc' }]
            : [{ name: 'All signups', values: add(d.web, d.mobile), color: '#4dabf7' }];
        },
        note: (v) =>
          (v.event === 'both'
            ? 'Counting both event names: flat all week.'
            : v.event === 'user_signed_up'
              ? "Counting only user_signed_up: it doesn't exist before Tuesday."
              : 'Counting only signup_completed: a 40% cliff on Tuesday.') +
          (v.split === 'platform' ? ' Web changed completely on Tuesday; the mobile app barely changed.' : ''),
      },
    },
    billing: {
      id: 'billing',
      name: 'Billing Report',
      icon: '💳',
      summary: 'New accounts created per day, from the billing system.',
      detail: 'New accounts created\n\nMon 412 · Tue 409 · Wed 418 · Thu 421 · Fri 410\n\nFlat as a pancake. A healthy pancake.',
    },
    release: {
      id: 'release',
      name: 'Release Notes v4.2',
      icon: '📝',
      pic: 'release_notes',
      summary: 'Shipped Tue, Sep 15, 9:14 AM.',
      detail: 'Release 4.2\n\n• New onboarding flow (Priya)\n• Renamed analytics events for consistency (Sam)\n• Fixed typo in footer: "Synergyly" → "Synergyly"',
    },
    tracking: {
      id: 'tracking',
      name: 'Tracking Plan',
      icon: '🗺️',
      summary: 'Every analytics event and what it is called.',
      detail: 'Event: user_signed_up\nFires when: account creation succeeds\nFormerly: signup_completed (renamed in v4.2)\n\nNote: older mobile app versions still send the old name.\nOwner: "the data team?"',
    },
    mug: {
      id: 'mug',
      name: 'The Shame Mug',
      icon: '☕',
      summary: '"World\'s Okayest PM." Chipped.',
      detail: '"World\'s Okayest PM." Chipped.\nAwarded to the guilty party for one full quarter.\nHas survived three reorgs and one dishwasher. Nobody knows who started the tradition.',
    },
  },
  startingEvidence: ['dashboard', 'billing', 'release', 'mug'],
  steps: [
    { t: 'narrate', text: 'Monday, 9:02 AM.' },
    { t: 'slack', who: 'skyler', channel: 'exec-channel', text: 'why is this number down' },
    { t: 'slack', who: 'brad', channel: 'exec-channel', text: 'Great question. I have a slide. The slide says it is Priya.' },
    { t: 'slack', who: 'priya', channel: 'exec-channel', text: 'Situation: I am reading this on my phone. Task: panic. Action: panicking. Result: pending.' },
    { t: 'react', emoji: ['👀', '😬', '👀', '🦆'], by: ['brad', 'priya', 'sam', '?'] },
    { t: 'narrate', text: '(Nobody knows who keeps reacting with the duck.)' },

    { t: 'scene', spot: 'overview' },
    { t: 'narrate', text: '12:00 PM. Conference room "Innovation". The QBR Tribunal is in session. It started as a lunch-hour joke. It is no longer a joke.' },
    { t: 'say', who: 'skyler', text: 'Order! Order. I have a hard stop at 12:30.' },
    { t: 'say', who: 'skyler', text: "Today's matter: signups fell 40% on Tuesday. Brad says Priya's new onboarding did it." },
    { t: 'say', who: 'skyler', pose: 'smug', text: 'If found guilty, Priya gets the Shame Mug. For a whole quarter.' },
    { t: 'say', who: 'priya', pose: 'sweat', text: 'Ada, please. It says "World\'s Okayest PM". I AM a PM. People will think I bought it.' },
    { t: 'say', who: 'skyler', pose: 'think', text: 'Priya. How do you plead?' },
    { t: 'say', who: 'priya', pose: 'think', text: 'Situation: signups fell 40%. Task: I was told it was my fault. Action: I re-prioritized the roadmap. Twice.' },
    { t: 'say', who: 'skyler', text: 'And the Result?' },
    { t: 'say', who: 'priya', pose: 'sweat', text: 'The R is pending. You always quantify the R. And the thing I quantify it with is the thing that broke.' },
    { t: 'say', who: 'ada', pose: 'think', text: '(S.T.A.R. format. Priya has sat through so many interview loops that she can no longer panic without it.)' },
    { t: 'say', who: 'ada', text: "Relax. Charts don't lie. People just read them wrong." },
    { t: 'say', who: 'hunch', pose: 'happy', text: "Hi! I'm Hunch, your AI assistant. My analysis suggests the answer is Tuesday. Or possibly a duck." },
    { t: 'say', who: 'ada', pose: 'think', text: '(...Thanks, Hunch.)' },
    { t: 'say', who: 'brad', pose: 'smug', text: "The data is crystal clear, Skyler. Let me walk the room through it. I made a slide. It's mostly arrows." },
    {
      t: 'tutorial',
      steps: [
        { t: 'say', who: 'hunch', pose: 'happy', text: 'Before Brad starts: a one-minute tutorial, with a practice round. After this I will mostly be wrong, so listen now.' },
        { t: 'say', who: 'hunch', text: 'Top left: your Credibility. Five bars. Show the wrong evidence and you lose one. Lose all five and you start that testimony again.' },
        { t: 'say', who: 'hunch', text: 'Top right: the Evidence Drive. Everything you hold is in there. Open it any time. Looking is always free.' },
        { t: 'say', who: 'hunch', text: 'A witness says everything once, in green. Then you get it back one statement at a time to pick apart. Step through with Next, or tap a number.' },
        { t: 'say', who: 'hunch', text: 'ONE statement is proven wrong by something in your Evidence Drive. Your whole job is to find which statement, and which evidence.' },
        { t: 'say', who: 'hunch', text: 'PRESS makes a witness explain a statement. It is free, so press everything. PRESENT shows evidence against one. That is the one that can cost you.' },
        { t: 'say', who: 'hunch', pose: 'happy', text: 'Now a practice round. I will testify. One thing I say is wrong, and nothing here costs Credibility. Try every button.' },
        {
          t: 'cross',
          title: 'Practice Round',
          witness: 'hunch',
          practice: true,
          statements: [
            {
              text: 'This is a statement. Press me. Go on. It costs nothing.',
              press: [
                { t: 'say', who: 'hunch', pose: 'happy', text: 'See? Free. A real witness would have said something useful just then. Press everybody, every time.' },
                { t: 'say', who: 'hunch', text: 'A statement you have pressed turns gold, the color of the Press button, so you can see what you have already asked about.' },
              ],
            },
            {
              text: 'I have read the Shame Mug. It says "World\'s Best PM". Definitely.',
              tell: {
                word: 'Definitely',
                steps: [
                  { t: 'narrate', text: '(In slow motion: Hunch\'s screen flickers, right on "definitely".)' },
                  { t: 'say', who: 'ada', pose: 'think', text: '(That is a tell. It shows on the word a witness has not checked. Now: what does the mug really say? It is in my Evidence Drive.)' },
                ],
              },
              contradiction: { evidence: 'mug' },
              press: [
                { t: 'say', who: 'hunch', pose: 'smug', text: 'I am sure about the mug. Try WATCH on this one. Then open your Evidence Drive and read the mug yourself.' },
              ],
              onCorrect: [
                { t: 'say', who: 'ada', pose: 'point', text: 'The mug says "World\'s Okayest PM". Not "Best". It is right here in the drive.' },
                { t: 'say', who: 'hunch', pose: 'happy', text: 'Correct! That is the whole game. Find the statement. Find the evidence. Present one on the other.' },
              ],
            },
            {
              text: 'And this last statement is true. Most statements are. Do not present evidence on a true one.',
              press: [{ t: 'say', who: 'hunch', text: 'Still true. In the real thing, presenting evidence here would cost you a bar.' }],
            },
          ],
          hints: [
            'This is my useless hint. Something I said is wrong. You are welcome.',
            'This is my honest hint. I said something about the Shame Mug. You are holding the Shame Mug.',
            'This is the one that just tells you. Go to statement 2, hit PRESENT, and pick The Shame Mug.',
          ],
          wrong: [{ t: 'say', who: 'hunch', pose: 'think', text: 'Not that one. That evidence does not prove that statement wrong.' }],
        },
        { t: 'say', who: 'hunch', pose: 'happy', text: 'That is it. One more thing: the yellow Goal line above the text always says what you are looking for. If you are lost, read it, then ask me.' },
        { t: 'say', who: 'hunch', pose: 'smug', text: 'Asking me is the fourth button. Three hints per question: the first is useless, the second is honest, the third just tells you.' },
        { t: 'say', who: 'hunch', text: 'Anything you have already shown at a statement is marked TRIED HERE in the drive. Showing it there again costs nothing. Forgetting is not a crime.' },
        
        
      ],
    },
    { t: 'say', who: 'hunch', text: 'Brad will testify. Find the ONE statement your evidence proves wrong. Press everything first: it is free.' },

    {
      t: 'cross',
      title: "Brad's Big Chart",
      witness: 'brad',
      statements: [
        {
          text: 'On Tuesday morning, Priya shipped her new onboarding flow.',
          press: [
            { t: 'say', who: 'brad', pose: 'smug', text: 'Tuesday! Launch day. I put it in my calendar with three rocket emoji.' },
            { t: 'say', who: 'ada', text: 'That part checks out, at least. The release notes say Tuesday too.' },
          ],
        },
        {
          text: 'That very same day, my signups line dropped 40%. Look at the dashboard!',
          replies: [
            {
              to: 'dashboard', view: { event: 'both' }, fair: true,
              steps: [
                { t: 'say', who: 'brad', pose: 'sweat', text: 'You counted two names! I only count the one that goes down.' },
                { t: 'say', who: 'skyler', pose: 'think', text: 'So there is a way to cut it where nothing drops. I do not know yet which cut to believe. Has anything outside this chart been counting?' },
              ],
            },
          ],
          pressShout: "WHERE'S THE DENOMINATOR?!",
          press: [
            { t: 'say', who: 'brad', pose: 'smug', text: 'Denominators are a mindset, Ada. The point is the line goes DOWN.' },
            { t: 'say', who: 'ada', pose: 'think', text: "(The dashboard does show a drop. But a dashboard only counts what it's told to count...)" },
          ],
        },
        {
          text: "Fewer signups means fewer new customers. That's just math.",
          contradiction: { evidence: 'billing' },
          press: [
            { t: 'say', who: 'brad', text: 'Simple math. I did it on a napkin. The napkin is laminated now.' },
            { t: 'say', who: 'hunch', pose: 'think', text: 'Tip: if signups really fell, some other system would notice. Probably. I am 40% sure.' },
          ],
          onCorrect: [
            { t: 'say', who: 'ada', pose: 'point', text: 'If signups fell 40%, new accounts would fall too. But billing shows new accounts were flat all week.' },
            { t: 'say', who: 'ada', text: '412, 409, 418, 421. Same people. Same signups.' },
            { t: 'say', who: 'brad', pose: 'shock', text: 'Flat?! But my chart... my beautiful chart goes DOWN!' },
            { t: 'react', emoji: ['🔥', '👀', '🔥', '🦆'] },
            { t: 'say', who: 'skyler', pose: 'think', text: "So people are still signing up. The dashboard just isn't seeing them?" },
            { t: 'say', who: 'ada', text: 'Exactly. The question is why.' },
          ],
        },
        {
          text: 'So it was the onboarding. Mug to Priya. I rest my case.',
          press: [
            { t: 'say', who: 'skyler', text: "Brad, you can't rest your case. We haven't even had lunch." },
            { t: 'say', who: 'brad', pose: 'sweat', text: "Fine. I'll rest it after lunch." },
          ],
        },
      ],
      hints: [
        'My analysis says: Tuesday. Also possibly a duck.',
        'If signups really fell 40%, another system would see fewer new customers too. Which statement claims that?',
        'Go to statement 3, "Fewer signups means fewer new customers", and present the Billing Report.',
      ],
      wrong: [
        { t: 'say', who: 'skyler', pose: 'think', text: "Ada, I don't see what that has to do with anything. And I've read zero of the pre-read." },
        { t: 'say', who: 'brad', pose: 'smug', text: 'Love the energy, though. Bold. Wrong, but bold.' },
      ],
      replies: [
        {
          to: 'dashboard',
          steps: [
            { t: 'say', who: 'brad', pose: 'happy', text: 'My dashboard! It says "DO NOT EDIT" in the title. I was hoping that covered you.' },
            { t: 'say', who: 'skyler', pose: 'think', text: 'Brad already brought that one, Ada. Holding it up a second time does not make it an objection.' },
          ],
        },
        {
          to: 'release',
          steps: [
            { t: 'say', who: 'brad', pose: 'smug', text: 'Tuesday, 9:14 AM. New onboarding flow, by Priya. I could not have typed it better myself.' },
            { t: 'say', who: 'skyler', text: 'It says what we shipped, Ada. It does not say what our customers did about it.' },
          ],
        },
        {
          to: 'mug',
          steps: [
            { t: 'say', who: 'priya', pose: 'shock', text: 'Please put that down. It has not been awarded yet. I have been avoiding eye contact with it.' },
            { t: 'say', who: 'skyler', pose: 'smug', text: 'The mug comes after the verdict, Ada. It is dessert.' },
          ],
        },
      ],
    },

    { t: 'say', who: 'skyler', pose: 'think', text: 'Two systems, one company. How far apart are they? I have not read either one.' },
    { t: 'say', who: 'hunch', pose: 'happy', text: 'New trick! RECONCILE. Two documents, side by side. Every number is a button. Tap two numbers that should agree and do not.' },
    {
      t: 'tutorial',
      steps: [
        { t: 'say', who: 'hunch', text: 'Tap one number on the left and one on the right, then confirm. A pair that really does agree is a wrong answer, and costs a bar.' },
        { t: 'say', who: 'hunch', pose: 'think', text: 'Read the question at the top first. It says which kind of pair it wants. I can hint here too.' },
      ],
    },
    {
      t: 'reconcile',
      who: 'skyler',
      prompt: 'Show me one day where the dashboard and billing disagree. One number from each.',
      docs: [
        { title: 'Signups Dashboard (as Brad showed it)', icon: '📉', text: 'Signups per day, counting signup_completed\n\nMon 412 · Tue 246 · Wed 239 · Thu 251 · Fri 242' },
        { evidence: 'billing' },
      ],
      answer: ['246', '409'],
      also: [['239', '418'], ['251', '421'], ['242', '410']],
      onCorrect: [
        { t: 'say', who: 'ada', pose: 'point', text: 'On Monday they agree: 412 and 412. From Tuesday on, the dashboard is short by about 170 signups a day.' },
        
        { t: 'say', who: 'skyler', pose: 'think', text: 'About the same number, every day? That is not a slump. That is a blind spot.' },
      ],
      hints: [
        'I like Monday. Monday matches. Matching is restful.',
        'Monday agrees in both documents. Pick any later day, and tap that day in each one.',
        'Tap 246 (Tuesday) on the dashboard and 409 (Tuesday) in the Billing Report.',
      ],
      wrong: [{ t: 'say', who: 'skyler', pose: 'think', text: 'Those two agree, Ada. Or they are different days. I cannot tell. I have not read either one.' }],
    },

    { t: 'say', who: 'skyler', text: 'Then who shipped on Tuesday? Besides Priya.' },
    { t: 'say', who: 'sam', pose: 'sweat', text: "That'd be me. Sorry, I'm on mute. ...Wait. No, I'm not." },

    {
      t: 'cross',
      title: 'The Release',
      witness: 'sam',
      statements: [
        {
          text: 'Release 4.2 went out Tuesday at 9:14 AM. Smooth deploy. Zero errors.',
          press: [{ t: 'say', who: 'sam', pose: 'happy', text: 'Works on my machine. Works on staging. Works in my heart.' }],
        },
        {
          text: 'The release only touched the onboarding screens. Nothing else.',
          contradiction: { evidence: 'release' },
          objection: 'PULL UP THE CHANGELOG!',
          press: [
            { t: 'say', who: 'sam', text: "Onboarding. That's it. Okay, and one tiny cleanup. It's not worth mentioning." },
            { t: 'say', who: 'ada', pose: 'think', text: '(Engineers say "tiny cleanup" the way pilots say "a little turbulence".)' },
          ],
          onCorrect: [
            { t: 'say', who: 'ada', pose: 'point', text: 'Your own release notes say you also "renamed analytics events for consistency."' },
            { t: 'say', who: 'sam', pose: 'sweat', text: 'Oh. That. That was barely a rename. More of a vibe.' },
            { t: 'react', emoji: ['😬', '🔥', '👀'] },
            { t: 'gain', evidence: 'tracking', text: 'Sam quietly forwards the Tracking Plan. 🗺️ Tracking Plan added to your Evidence Drive.' },
          ],
        },
        {
          text: 'Nobody touched the tracking. Trust me.',
          // The release notes disprove this too ("renamed analytics events"), so a player who catches it here is
          // right, not wrong: a free extra that points them on to statement 2, where Sam says what shipped.
          bonus: {
            answer: { evidence: 'release' },
            steps: [
              { t: 'say', who: 'ada', pose: 'point', text: 'Your own release notes say you "renamed analytics events." Renaming the events IS touching the tracking.' },
              { t: 'say', who: 'sam', pose: 'sweat', text: 'Touching is a strong word. I brushed past it.' },
              { t: 'say', who: 'ada', pose: 'think', text: '(Caught. But the real story is in what he says shipped. That is statement 2.)' },
            ],
          },
          press: [{ t: 'say', who: 'sam', pose: 'think', text: 'I would remember. I remember everything. Sorry, what were we talking about?' }],
        },
      ],
      hints: [
        'Have you tried turning the release off and on again?',
        'Sam says the release only touched onboarding. Is there a document that lists everything that shipped?',
        'Go to statement 2, "The release only touched the onboarding screens", and present the Release Notes.',
      ],
      wrong: [
        { t: 'say', who: 'sam', pose: 'think', text: "I... don't follow. Is that a Jira ticket? Should I be in this meeting?" },
        { t: 'say', who: 'skyler', text: "Focus, Ada. I'm docking your credibility." },
      ],
      replies: [
        {
          to: 'dashboard',
          steps: [
            { t: 'say', who: 'sam', pose: 'happy', text: '"Last edited by Hunter Legacy, 2024." See? Not me. That is the best alibi I have ever had.' },
            { t: 'say', who: 'skyler', text: 'I asked Sam about Sam, Ada. Hunter can have his own day.' },
          ],
        },
        {
          to: 'billing',
          steps: [
            { t: 'say', who: 'sam', pose: 'happy', text: '412, 409, 418, 421, 410. Those are people getting accounts. So signing up works! I am having a great day.' },
            { t: 'say', who: 'skyler', pose: 'think', text: 'Good news, Ada, and I will take it. But it only says how the customers are. It does not mention the release.' },
          ],
        },
        {
          to: 'mug',
          steps: [
            { t: 'say', who: 'sam', pose: 'shock', text: 'Why are you pointing that at me? I thought it was for Priya.' },
            { t: 'say', who: 'skyler', pose: 'smug', text: 'It is for whoever is guilty, Sam. Carry on being relaxed.' },
          ],
        },
      ],
    },

    { t: 'say', who: 'skyler', pose: 'think', text: "Fine, some events got renamed. So what? Brad's dashboard still shows the drop." },
    { t: 'say', who: 'brad', pose: 'point', text: "Ha! The chart doesn't lie, Ada!" },
    { t: 'say', who: 'ada', pose: 'smug', text: "(He's right. The chart doesn't lie. It just answers the question you ask it.)" },
    { t: 'say', who: 'hunch', pose: 'happy', text: 'New trick! Charts in your Evidence Drive can be RE-CUT. Change what the chart counts, then present that exact view.' },
    {
      t: 'tutorial',
      steps: [
        { t: 'say', who: 'hunch', text: 'Open the Evidence Drive and pick the chart. It has switches above it. Flip them and the chart redraws. Trying views is free.' },
        { t: 'say', who: 'hunch', text: 'When the chart shows what you were asked for, hit Present with that view on screen. The right chart with the wrong view costs nothing. I will just tell you.' },
      ],
    },

    {
      t: 'present',
      who: 'skyler',
      prompt: 'Re-cut the dashboard and show me signups never really dropped.',
      answer: { evidence: 'dashboard', view: { event: 'both' } },
      objection: 'RE-CUT THE CHART!',
      onCorrect: [
        { t: 'say', who: 'ada', pose: 'point', text: 'The dashboard only counts signup_completed. On Tuesday, Sam renamed it to user_signed_up.' },
        { t: 'say', who: 'ada', text: 'Count both names and the line goes flat. It matches billing, day for day.' },
        { t: 'say', who: 'ada', text: "And the 240 or so a day the old chart still saw? That's people on old versions of the mobile app, still sending the old name." },
        {
          t: 'picture', caption: 'The signups never stopped. They came in under a new name.', focus: 36, to: 90,
          alt: "An old computer monitor sits on a stool and counts people at a dusty old door, where only a few with old phones come in. Behind its back a cheerful crowd streams in through a new blue door. Sam stands beside the new door with a screwdriver, sweating.",
        },
        { t: 'say', who: 'brad', pose: 'shock', text: "So the line went down because... the line couldn't SEE?!" },
        { t: 'say', who: 'priya', pose: 'happy', text: "Result: my onboarding didn't break anything! Ada, I HAVE AN R!" },
        { t: 'say', who: 'hunch', pose: 'smug', text: "I'd like it noted that I said Tuesday." },
        { t: 'say', who: 'ada', text: 'You also said a duck.' },
        { t: 'react', emoji: ['🎉', '🔥', '🎉', '🦆'] },
      ],
      wrongCut: [
        { t: 'say', who: 'hunch', pose: 'think', text: "Right chart! Wrong cut. It's still only counting one event name. Re-cut it, then present. (No Credibility lost.)" },
      ],
      hints: [
        'Have you tried a pie chart? Everyone loves a pie chart.',
        'The Tracking Plan says the event was renamed. What if the dashboard counted BOTH names?',
        'Open the Signups Dashboard, set "Count event" to "Both", then press "Present this cut".',
      ],
      wrong: [
        { t: 'say', who: 'skyler', text: "That's not a chart, Ada. I asked you to re-cut the dashboard." },
      ],
      replies: [
        {
          to: 'billing',
          steps: [
            { t: 'say', who: 'skyler', pose: 'think', text: 'I believe billing. Billing has never once used an arrow.' },
            { t: 'say', who: 'brad', pose: 'point', text: 'That is not MY line! I want to see MY line do that!' },
          ],
        },
        {
          to: 'tracking',
          steps: [
            { t: 'say', who: 'skyler', pose: 'think', text: 'One event, two names. That is a fine excuse for the line, Ada. I asked to see the line without the excuse.' },
          ],
        },
        {
          to: 'release',
          steps: [
            { t: 'say', who: 'sam', pose: 'sweat', text: 'You have read that out once already. I am still recovering.' },
            { t: 'say', who: 'skyler', text: 'I know what got renamed, Ada. Now I want to see it on a chart. Docked.' },
          ],
        },
      ],
    },

    { t: 'say', who: 'skyler', pose: 'happy', text: 'This tribunal finds Priya Backlog... NOT GUILTY!' },
    { t: 'react', emoji: ['🎉', '🎉', '🎉', '🦆'] },
    { t: 'say', who: 'skyler', pose: 'think', text: 'One phrase, Ada. How do we stop this happening again? I have a hard stop.' },
    { t: 'say', who: 'ada', pose: 'point', text: 'Shift left. Catch a rename where the event is made, not six days later on a dashboard.' },
    { t: 'say', who: 'brad', pose: 'happy', text: 'LOVE it. Shift left. *moves his chair one seat to the left* Done. Shifted.' },
    { t: 'say', who: 'sam', pose: 'sweat', text: 'Every time someone says "shift left", the work lands on me. I sit on the left.' },
    { t: 'say', who: 'skyler', pose: 'think', text: 'Which leaves the matter of the Shame Mug.' },
    { t: 'say', who: 'sam', pose: 'sweat', text: "Can an event hold a mug? Because I'd like to nominate signup_completed." },
    { t: 'say', who: 'skyler', pose: 'smug', text: 'Granted. The mug will sit on the dashboard. Symbolically.' },
    { t: 'say', who: 'brad', pose: 'sweat', text: "(quietly renames his slide from 'Root Cause: Priya' to 'Key Learnings'. Tells no one. Dramatically.)" },
    {
      t: 'tutorial',
      steps: [
        { t: 'say', who: 'hunch', pose: 'happy', text: 'Last lesson. Closing a case gets you a grade for the Credibility you kept, and a new entry in the Data Dictionary.' },
        { t: 'say', who: 'hunch', text: 'Some verdicts also let you ship ONE action item for real. Pick carefully. A later case will remember which one you chose.' },
      ],
    },
    {
      t: 'end',
      title: 'Not guilty!',
      text: 'Action items: Fix the dashboard (Ada). Add an event-rename checklist (Sam). Give the tracking plan an owner (someone). Follow up (nobody).',
      choices: [
        { id: 'dashboard', label: 'Fix the dashboard to count both event names (Ada)' },
        { id: 'checklist', label: 'Add an event-rename checklist (Sam)' },
        { id: 'owner', label: 'Give the tracking plan an owner (someone)' },
      ],
    },
  ],
};
