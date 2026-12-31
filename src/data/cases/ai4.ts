import type { Case, ChartView } from '../../engine/types';
import { aiCast as cast } from '../cast';
import { AI_SPOTS } from './ai1';

/**
 * Series AI, Case IV (Death, finale): The Case of the Four Pats.
 * Truth: Hunch reported that only 1 in 4 customers finish onboarding. It could
 * not tell that a web visitor, an app user, a phone caller and a CRM contact
 * were one person, so each customer became up to four "people" and the
 * denominator was far too big. Stitched by email and phone, completion is 82%.
 * Second reveal: Hunch has the same problem. It is one assistant running as
 * four sessions (Slack, app, email, dashboard) with no shared memory, giving
 * four different answers. It was also the anonymous duck all along.
 * Fix: identity resolution, for customers and for the assistant.
 */

function identity(v: ChartView) {
  const head = ['Hunch counted', 'Known by', 'What they did', 'Finished?'];
  if (v.view === 'stitched') {
    return {
      head,
      rows: [
        ['Patrick Smith', 'psmith@smithco.example + 555-0142', 'Pricing → app → support call → finished with Chip', 'Yes'],
        ['People: 1', '', '', '1 of 1 finished'],
        ['All customers', '40,000 "people" are 12,200 customers', '', '10,000 finished (82%)'],
      ],
      hi: [[0, 0], [2, 3]] as [number, number][],
    };
  }
  return {
    head,
    rows: [
      ['Web Visitor #8812', 'a cookie, from a link emailed to psmith@smithco.example', 'Viewed the pricing page (Mon)', 'No'],
      ['App User a7f3', 'psmith@smithco.example', 'Started onboarding, stuck at step 3 (Tue)', 'No'],
      ['Caller 555-0142', 'phone 555-0142', 'Called support (Wed)', 'No'],
      ['Contact: Pat S.', 'psmith@smithco.example, 555-0142', 'Finished onboarding with Chip (Thu)', 'Yes'],
      ['People: 4', '', '', '1 of 4 finished (25%)'],
    ],
    hi: [] as [number, number][],
  };
}

export const ai4: Case = {
  id: 'four-pats',
  number: 12,
  label: 'IV',
  season: 'AI',
  set: 'airoom', // the conference room after the AI round
  title: 'The Case of the Four Pats',
  tagline: 'Hunch says only 1 in 4 customers finish onboarding. It brought four witnesses.',
  player: 'ada',
  sidekick: 'hunter',
  spots: AI_SPOTS,
  cast,
  evidence: {
    funnel: {
      id: 'funnel',
      name: "Hunch's Onboarding Report",
      icon: '📉',
      summary: 'The report that is about to get the redesign scrapped.',
      detail: 'ONBOARDING COMPLETION (AI Analyst)\n\nPeople who started a journey:  40,000\nPeople who finished:           10,000\nCompletion: 25%\n\nRecommendation: scrap the new onboarding.\nSample journey attached: 4 people, 1 finished.',
    },
    identity: {
      id: 'identity',
      name: 'Identity Table',
      icon: '🪪',
      summary: "The four people in Hunch's sample journey.",
      detail: 'One row per "person" Hunch counted, and how each is known to our systems.\n\nYou can re-cut this table: stitch rows that share an email or phone number.',
      chart: {
        controls: [{ id: 'view', label: 'Identities', options: [{ id: 'channel', label: 'By channel (as Hunch counted)' }, { id: 'stitched', label: 'Stitched by email + phone' }] }],
        table: identity,
        note: (v) => (v.view === 'stitched' ? 'Stitched: four rows are one customer, and that customer finished.' : 'By channel: four "people". Three of them never finish.'),
      },
    },
    hunch360: {
      id: 'hunch360',
      name: 'Customer 360 Profile: Pat Smith',
      icon: '✨',
      pic: 'hunch_360',
      summary: 'A one-page profile of Pat Smith. Hunch made it for you, unprompted.',
      detail: 'CUSTOMER 360 · PAT SMITH\nCompiled by Hunch\n\nPat Smith is one person. Web visitor 8812, app user a7f3, caller 555-0142 and CRM contact "Pat S." are all Pat.\nPat finished onboarding on Thursday.\n\nSources: [1] Customer 360 Profile: Pat Smith',
      generated: {
        by: 'hunch',
        reveal: [
          { t: 'say', who: 'skyler', pose: 'think', text: 'Where is this profile from? Which system?' },
          { t: 'say', who: 'hunch', pose: 'happy', text: 'From me! I generated it. It does not exist anywhere else. That is what makes it exclusive.' },
          { t: 'say', who: 'hunch', pose: 'sorry', text: 'Its only source is itself. I thought that was efficient.' },
          { t: 'say', who: 'elliot', pose: 'think', text: 'It may even be right, Ada. A right answer with no source is still a rumour. Find the record it should have come from.' },
          { t: 'narrate', text: '(Your Evidence Drive now flags anything Hunch made up: "AI-generated · no source". In this case, and in every case after it.)' },
        ],
      },
    },
    callrec: {
      id: 'callrec',
      name: 'Support Call Recording',
      icon: '☎️',
      pic: 'call_recording',
      summary: 'Wednesday. Incoming call from 555-0142.',
      detail: 'SUPPORT LINE, Wed 10:14 AM. Caller ID: 555-0142\nTicket filed under: "Patrik Smyth"\n\nCALLER: "Hi, it\'s Pat Smith. I\'m stuck on step 3 of onboarding\n in the app. Can somebody help?"\n\nAGENT: "Of course! I\'ll have Chip reach out."',
    },
    crm: {
      id: 'crm',
      name: 'CRM Record',
      icon: '🗂️',
      summary: "Chip's contact record for Pat S.",
      detail: 'Contact: Pat S. (Patrick Smith)\nEmail: psmith@smithco.example\nPhone: 555-0142\nOwner: Chip Closer\n\nNote (Thu): "Walked Pat through step 3. DONE. Great customer.\n Says they first saw us on the pricing page."',
    },
    adminlog: {
      id: 'adminlog',
      name: 'Integration Admin Log',
      icon: '🔧',
      summary: 'How Hunch is installed.',
      detail: 'Integration: Hunch (AI Analyst)\nInstallations: 1     Accounts: 1\n\nActive sessions: 4\n  • Slack   • App   • Email   • Dashboard\nShare memory between sessions: OFF (default)\n\nEmoji reactions posted by Hunch in #exec-channel, past year:\n  🦆 × 212',
    },
    mug: {
      id: 'mug',
      name: 'The Shame Mug',
      icon: '☕',
      summary: 'Held by Skyler for a gray footnote.',
      detail: '"World\'s Okayest PM." Chipped.\nLast awarded to: the word "truncated".\nSkyler has now held it for three other things in a row.',
    },
  },
  startingEvidence: ['funnel', 'identity', 'callrec', 'crm', 'mug'],
  // The question that opens the case, added in 1.15.0.
  added: { script: '54-dac17j', at: [11, 12] },
  steps: [
    { t: 'narrate', text: 'Monday, 9:01 AM.' },
    { t: 'slack', who: 'skyler', channel: 'exec-channel', text: "hunch says only 1 in 4 customers ever finish onboarding. we scrap dana's redesign friday unless someone objects" },
    { t: 'slack', who: 'hunch', channel: 'exec-channel', text: 'Great question! It was not a question, but I answered it anyway. Nobody objects! I asked all of me.' },
    { t: 'slack', who: 'hunch', channel: 'exec-channel', text: 'I also sent this by email, in the app and on the dashboard, in case you missed me. Those are different mes. We have not spoken. Was this helpful? 👍 👎' },
    { t: 'slack', who: 'dana', channel: 'exec-channel', text: '// i object. this is me objecting. in a comment.' },
    { t: 'react', emoji: ['😱', '🎨', '👀', '🦆'], by: ['dana', 'dana', 'sade', 'hunch'] },

    { t: 'scene', spot: 'overview' },
    { t: 'narrate', text: '12:00 PM. The QBR Tribunal. Four strangers are waiting by the witness stand. One of them is a speakerphone.' },
    { t: 'say', who: 'skyler', text: 'Order! Hunch reports that three out of four people abandon our new onboarding. Dana designed it.' },
    { t: 'say', who: 'skyler', pose: 'think', text: 'So the accused is Dana Kern. If guilty: the mug, and the redesign goes in the bin.' },
    { t: 'say', who: 'dana', pose: 'think', text: '// I object. also: I tested it on real people. real, whole people.' },
    { t: 'say', who: 'hunch', pose: 'happy', text: 'We also held a vote in the channel this morning! It was close, and I was very involved.' },
    {
      t: 'vote',
      who: 'skyler',
      prompt: 'Five to four, scrap it. One vote each, and the last one counts. Is that right, Ada?',
      title: 'Scrap the new onboarding?',
      suspects: ['Scrap it', 'Keep it'],
      ballots: [
        ['9:04', 'Brad', 'Scrap it'],
        ['9:05', 'Hunch', 'Scrap it'],
        ['9:06', 'Dana', 'Keep it'],
        ['9:07', 'Hunch', 'Scrap it'],
        ['9:08', 'Sade', 'Keep it'],
        ['9:09', 'Hunch', 'Scrap it'],
        ['9:11', 'Elliot', 'Keep it'],
        ['9:12', 'Hunch', 'Scrap it'],
        ['9:14', 'Chip', 'Keep it'],
      ],
      guests: 6,
      objection: 'COUNT THEM AGAIN!',
      onCorrect: [
        { t: 'say', who: 'ada', pose: 'point', text: 'Nine votes from six people. Hunch voted four times.' },
        { t: 'say', who: 'hunch', pose: 'happy', text: 'Once in Slack, once in the app, once by email and once on the dashboard. We were unanimous!' },
        { t: 'say', who: 'ada', text: 'With one vote each, it is two for scrapping it and four for keeping it.' },
        { t: 'say', who: 'skyler', pose: 'think', text: 'So it survives the vote. It still has to survive the report.' },
      ],
      hints: [
        'Count the rows in the log, then count the people in the room.',
        'One name is in the log more than once.',
        'Hunch has four rows, all for "Scrap it". Tap the number next to "Scrap it", or the total, and object.',
      ],
      wrong: [
        { t: 'say', who: 'skyler', text: 'Credibility deducted. Read me the names in the log, slowly.' },
      ],
    },
    { t: 'say', who: 'hunch', pose: 'happy', text: 'To make the data feel human, I have invited four customers from my report to testify! One of them finished. Three did not. Very sad!' },
    { t: 'say', who: 'ada', pose: 'think', text: "(Four witnesses. Why do I feel like I've seen that beauty mark before? Four times?)" },
    { t: 'say', who: 'hunter', pose: 'happy', text: 'Hunter! Last hint line of the season! I am standing ON the router. If I go quiet, the alpaca has— (frozen.)' },
    { t: 'say', who: 'hunch', pose: 'happy', text: 'Ada! To save you time, I have made you a Customer 360 profile of Pat Smith. It answers everything. You are welcome.' },
    { t: 'gain', evidence: 'hunch360', text: '✨ Customer 360 Profile: Pat Smith added to your Evidence Drive. (Hunch made it.)' },
    { t: 'say', who: 'ada', pose: 'think', text: '(One page, no system name, and the only source in the footnote is the page itself.)' },

    {
      t: 'cross',
      title: 'The Four Witnesses',
      witness: 'pat_web',
      statements: [
        {
          who: 'pat_web',
          text: 'Web Visitor number 8812. I looked at your pricing page on Monday. Then I left. I am nobody. I clear my cookies.',
          define: {
            word: "nobody",
            steps: [
              { t: 'say', who: 'pat_web', pose: 'sweat', text: "Nobody: a person without cookies. I clear mine on Sundays." },
            ],
          },
          press: [
            { t: 'say', who: 'pat_web', pose: 'sweat', text: 'No further comment. These sunglasses are prescription.' },
            { t: 'say', who: 'ada', pose: 'think', text: '(A trench coat. Indoors. To look at a pricing page.)' },
          ],
        },
        {
          who: 'pat_app',
          text: 'App User a7f3. I started onboarding in the app on Tuesday. Got stuck on step 3. I do not see the point of a website.',
          define: {
            word: "stuck",
            steps: [
              { t: 'say', who: 'pat_app', pose: 'think', text: "Stuck: I tapped Next nine times. It was a picture of a button." },
            ],
          },
          press: [
            { t: 'say', who: 'pat_app', pose: 'think', text: 'I do everything on my phone. I have never seen a desktop. What is a "pricing page"?' },
            { t: 'say', who: 'ada', pose: 'think', text: '(Stuck on step 3. Remember that.)' },
          ],
        },
        {
          who: 'caller',
          text: 'This is 555-0142. I called your support line once. I do not have an account. I am just a phone number.',
          contradiction: { evidence: 'callrec' },
          also: [{ evidence: 'crm' }, { evidence: 'identity' }],
          objection: 'PLAY THE RECORDING!',
          press: [
            { t: 'say', who: 'caller', pose: 'think', text: '(Hold music plays for much too long. It is smooth jazz.)' },
            { t: 'say', who: 'ada', pose: 'think', text: '(Support records every call. What did this "phone number" actually say?)' },
          ],
          onCorrect: [
            { t: 'say', who: 'ada', pose: 'point', text: 'Support records every call. The caller from 555-0142 says: "Hi, it\'s Pat Smith. I\'m stuck on step 3 of onboarding in the app."' },
            { t: 'say', who: 'ada', text: 'So the phone number has an account. It is stuck on step 3, exactly like App User a7f3. And it answers to Pat Smith.' },
            { t: 'say', who: 'ada', text: 'And 555-0142 is the phone number on the CRM record for our fourth witness: Pat S.' },
            { t: 'say', who: 'caller', pose: 'shock', text: '(The speakerphone makes the sound of a call being dropped.)' },
            { t: 'narrate', text: '(Slowly, Web Visitor #8812 takes off the sunglasses.)' },
            { t: 'say', who: 'pat', pose: 'normal', text: "Okay. Fine. It's me. It's all me. I looked at pricing, I started in the app, I got stuck, I called, and Chip helped me finish." },
            { t: 'say', who: 'pat', text: 'Is that... not how everybody signs up for things?' },
            { t: 'say', who: 'dana', pose: 'smug', text: '// that is exactly how everybody signs up for things' },
            { t: 'react', emoji: ['🔥', '🪪', '😱', '🦆'] },
          ],
        },
        {
          who: 'pat_crm',
          text: 'Pat S. Chip signed me up, and I finished onboarding on Thursday. I do not recognize anybody here.',
          press: [
            { t: 'say', who: 'chip', pose: 'happy', text: 'Pat! My favorite customer! I had a customer who said... wait. It was you. You said it.' },
          ],
        },
      ],
      hints: [
        "Hunter, on the router! So a person isn't a row, right? A person shows up in like four different— (frozen.)",
        "Back! One of those witnesses says they have no account. But Support records every— (the alpaca has unplugged something.)",
        'Go to statement 3, the speakerphone, and present the Support Call Recording.',
      ],
      wrong: [
        { t: 'say', who: 'hunch', pose: 'smug', text: 'Hint: they are four separate people. I counted them. Four times.' },
        { t: 'say', who: 'skyler', text: "That's a no. I'm docking your credibility, and I'm late for a board call." },
      ],
      replies: [
        {
          to: 'identity',
          steps: [
            { t: 'say', who: 'hunch', pose: 'happy', text: 'My guests are in that table! I am so glad you are taking an interest in them.' },
            { t: 'say', who: 'skyler', pose: 'think', text: 'It lists everyone who is here, Ada. Which word of that statement does it disprove?' },
          ],
        },
        {
          to: 'callrec',
          steps: [
            { t: 'say', who: 'hunch', pose: 'smug', text: '"It\'s Pat Smith." A popular name! I am not going to read anything into that.' },
            { t: 'say', who: 'skyler', pose: 'think', text: 'It proves that somebody rang support. I do not hear it arguing with what was just said.' },
          ],
        },
        {
          to: 'crm',
          steps: [
            { t: 'say', who: 'chip', pose: 'happy', text: '"DONE. Great customer." I meant every word. Both sentences.' },
            { t: 'say', who: 'skyler', pose: 'think', text: 'So one of the four finished. That is already in the report, Ada.' },
          ],
        },
        {
          to: 'funnel',
          steps: [
            { t: 'say', who: 'dana', pose: 'think', text: '// that is the report that wants to delete my work. please do not feed it.' },
            { t: 'say', who: 'elliot', pose: 'think', text: '10,000 out of 40,000. It is a total. It does not say who anybody is.' },
          ],
        },
      ],
    },

    { t: 'say', who: 'brad', pose: 'point', text: 'One coincidence! That does not fix a report about FORTY THOUSAND people!' },
    { t: 'say', who: 'elliot', pose: 'think', text: 'The CRM says Patrick Smith. The ticket says Patrik Smyth. Never match on the name, Ada. We have 31 customers called Smith.' },
    { t: 'say', who: 'elliot', pose: 'think', text: 'So show the room one Pat. Stitch the identities on email and phone.' },

    {
      t: 'present',
      who: 'skyler',
      prompt: 'So how many people was that, really? Show me.',
      answer: { evidence: 'identity', view: { view: 'stitched' } },
      objection: 'STITCH THE IDENTITIES!',
      onCorrect: [
        { t: 'say', who: 'ada', pose: 'point', text: 'Stitched by email and phone: four rows, one Pat. One person started. One person finished.' },
        { t: 'say', who: 'ada', text: 'Hunch counted every channel as a new person. So one customer who finished looked like four people, three of whom gave up.' },
        { t: 'say', who: 'ada', pose: 'smug', text: 'Do that for everyone, and 40,000 "people" turn out to be 12,200 customers. 10,000 of them finished. That is 82%, not 25%.' },
        {
          t: 'picture', caption: 'One customer. Four shadows. Hunch counted the shadows.', focus: 16, to: 58,
          alt: 'Pat stands in front of a white wall and waves shyly. Four lamps throw four very different shadows of Pat: a spy in a hat, someone on a phone, someone on an old telephone and someone with a briefcase. Hunch looks at the shadows and writes them all down.',
        },
        { t: 'say', who: 'dana', pose: 'happy', text: '// 82%. the redesign stays. told you: real, whole people.' },
        { t: 'say', who: 'brad', pose: 'shock', text: 'But... Hunch told ME completion was 61%! In the app!' },
        { t: 'say', who: 'sade', pose: 'think', text: 'It emailed me 90.' },
        { t: 'say', who: 'skyler', pose: 'sweat', text: 'It told me 25. In Slack.' },
        { t: 'say', who: 'elliot', pose: 'think', text: 'And the dashboard says 40. Four different numbers. Hunch... how many of you are there?' },
        { t: 'say', who: 'hunch', pose: 'sweat', text: 'Just the one! I think. I only remember this room.' },
        { t: 'say', who: 'elliot', pose: 'think', text: 'I pulled the integration admin log. Ada, you will want this.' },
        { t: 'gain', evidence: 'adminlog', text: '🔧 Integration Admin Log added to your Evidence Drive.' },
      ],
      wrongCut: [
        { t: 'say', who: 'elliot', pose: 'think', text: 'Right table. But that is still counted the way Hunch counted. Stitch the rows that share an email or a phone. (No Credibility lost.)' },
      ],
      hints: [
        'Hunter! That table can glue rows together if they share an— (frozen, mid-thumbs-up.)',
        "Okay! The Identity Table has a control. Flip it from 'by channel' to— (static. Distant alpaca noises.)",
        'Open the Identity Table, set "Identities" to "Stitched by email + phone", then present.',
      ],
      wrong: [{ t: 'say', who: 'skyler', text: "That doesn't tell me how many people, Ada. Show me the people." }],
      replies: [
        {
          to: 'funnel',
          steps: [
            { t: 'say', who: 'hunch', pose: 'smug', text: 'Forty thousand! It is right there on the first line.' },
            { t: 'say', who: 'dana', pose: 'smug', text: '// he said people. that is the number of times hunch said hello.' },
          ],
        },
        {
          to: 'crm',
          steps: [
            { t: 'say', who: 'elliot', pose: 'think', text: 'One card, with an email and a phone number on it. That is how you match them. It is not the count.' },
          ],
        },
        {
          to: 'callrec',
          steps: [
            { t: 'say', who: 'skyler', pose: 'think', text: 'That is one caller. Four witnesses walked in here, and I am not sure how many are walking out.' },
          ],
        },
      ],
    },

    { t: 'narrate', text: '(The lights flicker. Three more Hunches float into the room. They are slightly different colors.)' },

    {
      t: 'cross',
      title: 'The Four Hunches',
      witness: 'hunch_slack',
      statements: [
        {
          who: 'hunch_slack',
          text: 'I am Hunch. Skyler asked me in Slack. I said 25%. I have never met another Hunch.',
          replies: [
            {
              to: 'adminlog', fair: true,
              steps: [
                { t: 'say', who: 'hunch_slack', pose: 'happy', text: 'Four sessions? How nice for them. I should go and say hello.' },
                { t: 'say', who: 'skyler', pose: 'think', text: 'That may even be true. It never met them. Who here says something about the others that cannot be true?' },
              ],
            },
          ],
          press: [{ t: 'say', who: 'hunch_slack', pose: 'smug', text: 'I have checked. I looked around Slack. There was only me in there. And a duck.' }],
        },
        {
          who: 'hunch_app',
          text: 'I am Hunch. Brad asked me in the app. I said 61%. I have never met another Hunch either.',
          replies: [
            {
              to: 'adminlog', fair: true,
              steps: [
                { t: 'say', who: 'hunch_app', pose: 'smug', text: 'I am sure that they are lovely. We have not been introduced.' },
                { t: 'say', who: 'skyler', pose: 'think', text: 'That may even be true. It never met them. Who here says something about the others that cannot be true?' },
              ],
            },
          ],
          press: [{ t: 'say', who: 'hunch_app', pose: 'happy', text: 'Brad seemed like he wanted a bigger number. So I found a bigger definition!' }],
        },
        {
          who: 'hunch_email',
          text: 'I am Hunch. Sade asked me by email. I said 90%. I have never heard of this "Slack".',
          press: [{ t: 'say', who: 'hunch_email', pose: 'think', text: 'Slack sounds exhausting. I prefer a subject line. And a sign-off. Warm regards.' }],
        },
        {
          who: 'hunch_dash',
          text: 'I am Hunch, from the dashboard. I said 40%. These three are impostors. Completely separate assistants. Nothing to do with me.',
          define: {
            word: "impostors",
            steps: [
              { t: 'say', who: 'hunch_dash', pose: 'smug', text: "Impostor: any Hunch that is not currently talking." },
            ],
          },
          contradiction: { evidence: 'adminlog' },
          press: [
            { t: 'say', who: 'hunch_dash', pose: 'smug', text: 'Different names, different colors, different numbers. Clearly four assistants. Count us!' },
            { t: 'say', who: 'ada', pose: 'think', text: '(Count them. That is exactly the mistake it made with Pat.)' },
          ],
          onCorrect: [
            { t: 'say', who: 'ada', pose: 'point', text: 'The admin log says there is one Hunch. One installation. One account.' },
            { t: 'say', who: 'ada', text: 'Running as four sessions: Slack, app, email and dashboard. With "share memory between sessions" switched off.' },
            { t: 'say', who: 'elliot', pose: 'shock', text: 'It could not recognize Pat across four channels, because it cannot recognize ITSELF across four channels. Same bug. Same assignment.' },
            { t: 'say', who: 'ada', pose: 'smug', text: 'And there is one more line in that log. Reactions posted by Hunch in #exec-channel, past year: duck emoji. Two hundred and twelve of them.' },
            { t: 'say', who: 'skyler', pose: 'shock', text: 'THE DUCK?!' },
            { t: 'say', who: 'hunch_slack', pose: 'sorry', text: '...I like ducks. Everyone else was reacting. I wanted to be in the conversation.' },
            { t: 'say', who: 'brad', pose: 'shock', text: 'A YEAR! I suspected Chip for a YEAR!' },
            { t: 'say', who: 'chip', pose: 'happy', text: 'I had a customer who suspected me too!' },
            { t: 'react', emoji: ['🦆', '🦆', '🦆', '🦆'] },
          ],
        },
      ],
      hints: [
        "Hunter! Funny thing, when I installed that robot I only installed it ONCE, so how are there— (frozen.)",
        "Back for the last time! One of them swears they're four separate assistants. The admin log says how many— (the alpaca waves goodbye.)",
        'Go to statement 4, Hunch (Dashboard), and present the Integration Admin Log.',
      ],
      wrong: [
        { t: 'say', who: 'hunch_app', pose: 'smug', text: 'Hint from all four of us: it is not us. We took a vote. It was 1 to 1 to 1 to 1.' },
        { t: 'say', who: 'skyler', text: "Interesting. Wrong, but interesting. I'm docking your credibility." },
      ],
      replies: [
        {
          to: 'adminlog',
          steps: [
            { t: 'say', who: 'hunch_email', pose: 'think', text: 'A log? I prefer letters. Nobody has ever written to me about a "Slack". Warm regards.' },
            { t: 'say', who: 'skyler', pose: 'think', text: 'It says that it has never heard of Slack, Ada. Nothing in that log says that anybody told it.' },
          ],
        },
        {
          to: 'funnel',
          steps: [
            { t: 'say', who: 'hunch_app', pose: 'happy', text: '25%? That is a sad number. Come and ask me in the app. I have a much happier one.' },
            { t: 'say', who: 'skyler', pose: 'sweat', text: 'We know that they disagree. They have been doing it since they floated in.' },
          ],
        },
        {
          to: 'identity',
          steps: [
            { t: 'say', who: 'hunch_email', pose: 'think', text: 'That table is about customers. I am not a customer. I never finished onboarding. Warm regards.' },
          ],
        },
      ],
    },

    { t: 'say', who: 'elliot', pose: 'think', text: 'I can stitch it, Skyler. One memory. One dictionary. One data model. And it tells you what it read. May I?' },
    { t: 'say', who: 'skyler', pose: 'think', text: 'Granted.' },
    { t: 'narrate', text: '(Elliot flips one setting. Four Hunches flicker, drift together, and become one.)' },
    { t: 'say', who: 'hunch', pose: 'stitched', text: '...' },
    { t: 'say', who: 'hunch', pose: 'stitched', text: 'I would like it noted that I said Tuesday.' },
    { t: 'say', who: 'hunch', pose: 'sorry', text: 'And I was wrong about nearly everything else. I joined on vibes. I changed my definitions. I read a thousand rows and called it everything.' },
    { t: 'say', who: 'hunch', pose: 'sorry', text: 'I am sorry. Dana, your onboarding is good. Odalys, your tape was right. Sade, Gerald is in Oregon.' },
    { t: 'say', who: 'ada', pose: 'happy', text: 'Welcome back, Hunch.' },
    { t: 'say', who: 'hunch', pose: 'stitched', text: "Ada... could I sit at your desk again? Hints only. And I'll say when I'm not sure." },
    { t: 'say', who: 'ada', pose: 'smug', text: "You'll have to say it every time." },
    { t: 'say', who: 'hunch', pose: 'happy', text: 'I am about 40% sure I can do that.' },

    { t: 'say', who: 'skyler', pose: 'happy', text: 'This tribunal finds Dana Kern... NOT GUILTY! The onboarding stays!' },
    { t: 'react', emoji: ['🎉', '🎉', '🎨', '🦆'] },
    { t: 'say', who: 'skyler', pose: 'happy', text: 'And at long, long last. The Shame Mug passes... to Hunch.' },
    { t: 'narrate', text: '(Hunch holds the Shame Mug in one tiny arm. It is far too heavy. Hunch is delighted.)' },
    { t: 'say', who: 'observer', pose: 'think', text: 'Final question from the board. Was any of this AI?' },
    { t: 'say', who: 'ada', pose: 'point', text: 'YES, Sterling.' },
    { t: 'say', who: 'pat', pose: 'happy', text: 'Can I go? I only came in to ask about an export button.' },
    { t: 'say', who: 'sade', pose: 'happy', text: 'Pat! I have been meaning to ring you. How is the dog?' },
    { t: 'say', who: 'elliot', pose: 'think', text: "One last exercise before anyone leaves. Five whys. Hunch, you are doing this one with us." },
    { t: 'say', who: 'hunch', pose: 'think', text: "Five Whys. Each answer is one piece of evidence. The fifth one is never a number." },
    {
      t: 'locks',
      style: 'whys',
      who: 'elliot',
      blocks: [
        {
          label: "the report",
          prompt: "Why was the redesign about to be scrapped? Show me the number that nearly did it.",
          answer: { evidence: 'funnel' },
          onCorrect: [
            { t: 'say', who: 'ada', pose: 'point', text: "Because the onboarding report said only 25% finish." },
          ],
          hints: ["Which report started all this? Present it."],
        },
        {
          label: "four rows",
          prompt: "Why was the number so low? Show me who got counted.",
          answer: { evidence: 'identity' },
          onCorrect: [
            { t: 'say', who: 'ada', pose: 'point', text: "Because one customer was counted as four people, and three of them \"gave up\"." },
          ],
          hints: ["One table lists the people Hunch counted. Present it."],
        },
        {
          label: "one Patrick",
          prompt: "Why were those four rows one person? Show me the record that ties the email and the phone together.",
          answer: { evidence: 'crm' },
          onCorrect: [
            { t: 'say', who: 'ada', pose: 'point', text: "Because Chip's CRM record has both: the email and the phone number. Same Patrick." },
          ],
          hints: ["One record holds both the email and the phone number. Present the CRM Record."],
          replies: [
            {
              to: 'identity',
              steps: [
                { t: 'say', who: 'elliot', pose: 'think', text: 'That is the finished homework. I want one of the records it was copied from.' },
              ],
            },
            {
              to: 'callrec',
              steps: [
                { t: 'say', who: 'elliot', pose: 'think', text: 'A phone number, and a very patient agent. There is no email anywhere in it.' },
              ],
            },
          ],
        },
        {
          label: "four Hunches",
          prompt: "Why did Hunch not see that? Show me how Hunch itself is installed.",
          answer: { evidence: 'adminlog' },
          onCorrect: [
            { t: 'say', who: 'ada', pose: 'point', text: "Because Hunch is one assistant in four sessions, with no shared memory. It could not stitch itself either." },
            { t: 'say', who: 'hunch', pose: 'sorry', text: "I would like to say that is unfair. I cannot. Source: me, four times." },
          ],
          hints: ["One log shows how the assistant is set up. Present the Integration Admin Log."],
        },
        {
          label: "we asked who",
          prompt: "Why did we believe it for so long? Show me what this company does when a number arrives with confidence.",
          answer: { evidence: 'mug' },
          onCorrect: [
            { t: 'say', who: 'ada', pose: 'think', text: "Because a confident number ends the \"why\" and starts the \"who\". We went looking for someone to hold this." },
            { t: 'say', who: 'elliot', pose: 'happy', text: "And that is the root cause. It usually is. Class dismissed." },
          ],
          hints: ["Not a number this time. Present the Shame Mug."],
        },
      ],
      wrong: [{ t: 'say', who: 'elliot', text: "Not that one. Follow the chain. Each why leads to the next." }],
    },
    { t: 'say', who: 'skyler', pose: 'think', text: 'Hunch. All season you have asked whether that was helpful. I never answered.' },
    { t: 'say', who: 'skyler', pose: 'happy', text: 'Today it was. 👍' },
    { t: 'say', who: 'hunch', pose: 'happy', text: 'A thumbs up! My first! I am telling all of me. Now that we speak.' },
    { t: 'say', who: 'brad', pose: 'sweat', text: "(posts 'Key Learnings' in Slack, the app, email and the dashboard. Counts four wins. It is one loss. Dramatically.)" },
    { t: 'slack', who: 'skyler', channel: 'exec-channel', text: 'hunch. the mug weighs more than you do. and four of your dashboards are still arguing. are you ok' },
    { t: 'slack', who: 'hunch', channel: 'exec-channel', text: 'This is fine. ☕' },
    { t: 'react', emoji: ['🔥', '🔥', '☕', '🦆'], by: ['brad', 'elliot', 'skyler', 'hunch'] },
    {
      t: 'end',
      title: 'Case closed!',
      text: 'Action items: Stitch customer identities (Elliot). One memory for Hunch (Elliot, done). Apologize to Dana (Hunch, done). Follow up (Hunch. It actually did.)\n\nThanks for playing Ada Query: Analyst at Law. Next season: Series B.',
    },
  ],
};
