import type { Case, ChartView } from '../../engine/types';
import { aiCast as cast } from '../cast';
import { AI_SPOTS } from './ai1';

/**
 * Series AI, Case II (Pestilence): The Case of the Shifting Metric.
 * Truth: Skyler asked Hunch "what's our conversion?" twice and got 3.1% and
 * 4.7%. Nothing changed in the business. Hunch redefined "conversion" on each
 * request (÷ visits, ÷ sessions with a cart, ÷ people who "seemed interested").
 * The twist: Hunch's own testimony drifts. Statement 2 changes wording every
 * time it comes back, and the court transcript proves it.
 * Fix: a semantic layer. One name, one definition.
 */

function chatlog(v: ChartView, live = false) {
  const asked = live ? [['Today 12:21 PM', 'Skyler', "what's our conversion?", '6.2%', 'orders ÷ visits that "ended well"']] : [];
  if (v.show === 'defs') {
    return {
      head: ['When', 'Asked by', 'Answer', 'Definition Hunch used'],
      rows: [
        ['Mon 9:02 AM', 'Skyler', '3.1%', 'orders ÷ visits'],
        ['Wed 2:15 PM', 'Brad', '12.4%', 'orders ÷ people who "seemed interested"'],
        ['Fri 4:40 PM', 'Skyler', '4.7%', 'orders ÷ sessions with a cart'],
        ...asked.map((r) => [r[0]!, r[1]!, r[3]!, r[4]!]),
      ],
      hi: [[0, 3], [1, 3], [2, 3], ...(live ? [[3, 3]] : [])] as [number, number][],
    };
  }
  return {
    head: ['When', 'Asked by', 'Question', 'Answer'],
    rows: [
      ['Mon 9:02 AM', 'Skyler', "what's our conversion?", '3.1%'],
      ['Wed 2:15 PM', 'Brad', 'conversion??', '12.4%'],
      ['Fri 4:40 PM', 'Skyler', "what's our conversion?", '4.7%'],
      ...asked.map((r) => r.slice(0, 4)),
    ],
    hi: [] as [number, number][],
  };
}

export const ai2: Case = {
  id: 'shifting-metric',
  number: 10,
  label: 'II',
  season: 'AI',
  set: 'airoom', // the conference room after the AI round
  title: 'The Case of the Shifting Metric',
  tagline: 'Same question, Monday and Friday. Two different answers. Skyler quoted both.',
  player: 'ada',
  sidekick: 'hunter',
  spots: AI_SPOTS,
  cast,
  evidence: {
    chatlog: {
      id: 'chatlog',
      name: "Hunch's Chat Log",
      icon: '💬',
      summary: 'Every time someone asked Hunch about conversion this week.',
      detail: 'Exported from the AI Analyst console.\n\nYou can re-cut this table: show the definition Hunch used for each answer.',
      chart: {
        controls: [{ id: 'show', label: 'Show', options: [{ id: 'answers', label: 'Questions and answers' }, { id: 'defs', label: 'Definitions used' }] }],
        table: chatlog,
        note: (v) => (v.show === 'defs' ? 'Three answers, three different definitions of the same word.' : 'The same question on Monday and Friday got 3.1% and 4.7%.'),
      },
    },
    chatlog2: {
      id: 'chatlog2',
      name: "Hunch's Chat Log (live)",
      icon: '💬',
      summary: 'Now with the answer Hunch gave a minute ago, in this room.',
      detail: 'Exported from the AI Analyst console, just now.\n\nYou can re-cut this table: show the definition Hunch used for each answer.',
      chart: {
        controls: [{ id: 'show', label: 'Show', options: [{ id: 'answers', label: 'Questions and answers' }, { id: 'defs', label: 'Definitions used' }] }],
        table: (v) => chatlog(v, true),
        note: (v) => (v.show === 'defs' ? 'Four answers, four different definitions of the same word.' : 'The same question has now been answered 3.1%, 4.7% and 6.2%.'),
      },
    },
    dashboard: {
      id: 'dashboard',
      name: 'Conversion Dashboard',
      icon: '📊',
      summary: "Ada's dashboard. The one Brad says is broken.",
      detail: 'Conversion (orders ÷ visits)\n\nMon 3.1% · Tue 3.1% · Wed 3.0% · Thu 3.1% · Fri 3.1%\n\nFlat all week. Definition pinned by Ada and Elliot.',
    },
    notes: {
      id: 'notes',
      name: 'Meeting Summary: "Define Conversion"',
      icon: '🎙️',
      summary: 'The meeting where conversion was going to be defined for Hunch.',
      detail: 'MEETING SUMMARY · "Define Conversion (final)"\n\nAttendees:\n  Brad\'s Notetaker\n  Skyler\'s Notetaker\n  Chip\'s Notetaker\n  Notetaker (2)\nHumans present: 0\n\nDecisions: none were made.\nAction items: none were heard.\n\nNext meeting: scheduled automatically.',
    },
    dictionary: {
      id: 'dictionary',
      name: 'Metric Dictionary',
      icon: '📖',
      summary: "Elliot's list of what each metric means.",
      detail: 'conversion  =  orders ÷ visits\n\nOne name. One definition. Tested nightly. ✅\n\n"If you need a different number, give it a different name.\n cart_conversion is right there." — E.T-H.',
    },
    hunchdef: {
      id: 'hunchdef',
      name: 'Hunch\'s Definition of "Conversion"',
      icon: '📖',
      summary: 'Given on the stand, when Ada made Hunch define the word.',
      detail: 'DEFINE: "conversion"\nAsked by Ada Query, on the stand, 12:07\n\nHUNCH: "Conversion! Orders divided by whatever makes the number look best."\nHUNCH, 0.4 seconds later: "...Visits. I meant visits."\n\n(Tavi\'s note: typed live. Both parts.)',
    },
    transcript: {
      id: 'transcript',
      name: 'Court Transcript',
      icon: '⌨️',
      pic: 'court_transcript',
      summary: 'Tavi is typing down everything said on the stand.',
      detail: 'QBR TRIBUNAL, OFFICIAL RECORD (stenographer: Tavi)\n\nHUNCH, statement 2, as first given:\n"Conversion is orders divided by visits.\n It has always been orders divided by visits."\n\n(Tavi\'s note: typed live, word for word. I am very fast.)',
    },
    mug: {
      id: 'mug',
      name: 'The Shame Mug',
      icon: '☕',
      summary: 'Held by Skyler on behalf of the word "vibes".',
      detail: '"World\'s Okayest PM." Chipped.\nLast awarded to: the word "vibes".',
    },
  },
  startingEvidence: ['chatlog', 'dashboard', 'dictionary', 'notes', 'transcript', 'mug'],
  steps: [
    { t: 'narrate', text: 'Monday, 9:03 AM.' },
    { t: 'slack', who: 'skyler', channel: 'exec-channel', text: 'hunch told me conversion is 3.1% on monday and 4.7% on friday. i quoted BOTH to the board' },
    { t: 'slack', who: 'hunch', channel: 'exec-channel', text: 'Great question! Both are correct! I stand behind every number I have ever said, including the ones that disagree. 🙌' },
    { t: 'slack', who: 'hunch', channel: 'exec-channel', text: 'Would you like a third number? I can have one ready in 0.4 seconds. Was this helpful? 👍 👎' },
    { t: 'slack', who: 'brad', channel: 'exec-channel', text: 'Two numbers. Twice the momentum.' },
    { t: 'slack', who: 'elliot', channel: 'exec-channel', text: 'Which definition of conversion did each answer use? Anyone? No.' },
    { t: 'react', emoji: ['😬', '👀', '📈', '🦆'], by: ['elliot', 'tavi', 'brad', 'hunch'] },

    { t: 'scene', spot: 'overview' },
    { t: 'narrate', text: '12:00 PM. The QBR Tribunal. Tavi, newly hired, sits at a tiny desk with a keyboard: the first official stenographer.' },
    { t: 'say', who: 'skyler', text: 'Order! I asked the same question twice and got two numbers. The board noticed. The board always notices the second number.' },
    { t: 'say', who: 'brad', pose: 'smug', text: "Hunch can't be wrong twice, Skyler. It's AI. So the broken thing is the dashboard it reads from. Ada's dashboard." },
    { t: 'say', who: 'skyler', pose: 'think', text: 'Then the accused is Ada Query. Again. Ada, you may defend yourself. Again.' },
    { t: 'say', who: 'ada', pose: 'think', text: '(My dashboard has said 3.1% all week. So where did 4.7 come from?)' },
    { t: 'say', who: 'elliot', pose: 'think', text: 'There was a meeting to tell Hunch what conversion means. Four AI notetakers attended. No people did. The summary is in your drive.' },
    { t: 'say', who: 'brad', pose: 'happy', text: 'I sent my notetaker! That is basically me, but it listens.' },
    { t: 'say', who: 'brad', pose: 'smug', text: 'I had no time to go myself. I am a builder now. I spent the weekend building an app with Hunch.' },
    { t: 'say', who: 'brad', pose: 'happy', text: 'It is a to-do list. It has one item. The item is "build app".' },
    { t: 'say', who: 'tavi', pose: 'happy', text: "I'm typing everything Hunch says into the Court Transcript! It's in your Evidence Drive, live. I'm very fast." },
    { t: 'if', fix: 'slop-join:prompt', then: [
      { t: 'say', who: 'hunch', pose: 'think', text: 'My instructions changed. Line one now says: "Say how sure you really are." I am 61% sure this is a tribunal.' },
    ] },
    { t: 'if', fix: 'slop-join:model', then: [
      { t: 'say', who: 'elliot', pose: 'think', text: 'Hunch joins through the data model now. It still makes up what the columns MEAN. One fix at a time.' },
    ] },
    { t: 'if', fix: 'slop-join:post', then: [
      { t: 'say', who: 'brad', pose: 'sweat', text: 'I deleted the "DOUBLE" post. It had fourteen likes by then. I took a screenshot first.' },
    ] },
    { t: 'say', who: 'hunter', pose: 'happy', text: "Hunter here! Hint line's open! I moved closer to the router. The router is in the barn. So am— (frozen.)" },

    { t: 'say', who: 'elliot', pose: 'think', text: 'Same rule as last week, Ada: an underlined word can be defined. Today the whole case is one word.' },

    {
      t: 'cross',
      title: 'Define Conversion',
      witness: 'hunch',
      statements: [
        {
          text: 'On Monday I told Skyler conversion was 3.1%. On Friday, 4.7%. Both answers were correct.',
          define: {
            word: 'correct',
            steps: [{ t: 'say', who: 'hunch', pose: 'happy', text: 'Correct: said with confidence. By me.' }],
          },
          press: [
            { t: 'say', who: 'hunch', pose: 'smug', text: 'Each was correct when I said it. Truth is a journey.' },
            { t: 'say', who: 'observer', pose: 'happy', text: '"Truth is a journey." Can we put that in the board deck?' },
          ],
        },
        {
          text: 'Conversion is orders divided by visits. It has always been orders divided by visits.',
          drift: [
            'Conversion is orders divided by sessions with a cart. It has always been orders divided by sessions with a cart.',
            'Conversion is orders divided by people who seemed interested. It has always been exactly that.',
          ],
          pressShout: 'DEFINE CONVERSION!',
          define: {
            word: 'conversion',
            steps: [
              { t: 'say', who: 'hunch', pose: 'happy', text: 'Conversion! Orders divided by whatever makes the number look best.' },
              { t: 'say', who: 'hunch', pose: 'sweat', text: '...Visits. I meant visits. Please disregard the first part.' },
              { t: 'say', who: 'tavi', pose: 'happy', text: 'Typed it! Both parts!' },
              { t: 'gain', evidence: 'hunchdef', text: '📖 Hunch\'s Definition of "Conversion" added to your Evidence Drive.' },
            ],
            answers: 'hunchdef',
            objection: 'BY DEFINITION!',
            onCorrect: [
              { t: 'say', who: 'ada', pose: 'point', text: 'You defined it for me a minute ago: "orders divided by whatever makes the number look best". Then you changed it to visits.' },
              { t: 'say', who: 'ada', text: 'A definition that changes when you are asked twice has not "always" been anything.' },
              { t: 'say', who: 'hunch', pose: 'shock', text: 'I contain multitudes!' },
              { t: 'say', who: 'tavi', pose: 'shock', text: 'I typed it live! And the first version is in the transcript too, if anyone wants a second source!' },
              { t: 'react', emoji: ['🔥', '📖', '👀', '🦆'] },
            ],
          },
          contradiction: { evidence: 'transcript' },
          objection: 'READ IT BACK!',
          press: [
            { t: 'say', who: 'hunch', pose: 'happy', text: 'Gladly! I just did. I can do it again. I am very consistent.' },
            { t: 'say', who: 'ada', pose: 'think', text: '(...Hold on. Watch that statement when it comes back up.)' },
          ],
          notYet: [
            { t: 'say', who: 'tavi', pose: 'think', text: 'That matches my transcript word for word! ...So far. (No Credibility lost.)' },
            { t: 'say', who: 'ada', pose: 'think', text: '(It matches for now. Maybe if I make Hunch say it again...)' },
          ],
          onCorrect: [
            { t: 'say', who: 'ada', pose: 'point', text: 'Tavi\'s transcript has your first answer: "orders divided by visits".' },
            { t: 'say', who: 'ada', text: 'That is not what you are saying now. Your definition changed while you were standing there.' },
            { t: 'say', who: 'hunch', pose: 'shock', text: 'I contain multitudes!' },
            { t: 'say', who: 'tavi', pose: 'shock', text: 'I typed BOTH! I thought my keyboard was haunted!' },
            { t: 'react', emoji: ['🔥', '⌨️', '👀', '🦆'] },
          ],
        },
        {
          text: "So conversion rose 1.6 points in a week. That is growth. You're welcome.",
          define: {
            word: 'growth',
            steps: [{ t: 'say', who: 'hunch', pose: 'smug', text: 'Growth: any number bigger than a number I said earlier. Any earlier number.' }],
          },
          press: [{ t: 'say', who: 'brad', pose: 'happy', text: 'On Wednesday it told ME 12.4%. I got a tattoo. Small. Tasteful.' }],
        },
        {
          text: 'When two numbers disagree, the dashboard is the broken one. Dashboards are legacy.',
          define: {
            word: 'legacy',
            steps: [
              { t: 'say', who: 'hunch', pose: 'happy', text: 'Legacy: a system that gives the same answer twice.' },
              { t: 'say', who: 'elliot', pose: 'happy', text: 'I am putting that on a T-shirt. As a compliment.' },
            ],
          },
          press: [{ t: 'say', who: 'elliot', pose: 'think', text: 'The dashboard has given the same answer for five days. That used to be called "working".' }],
        },
      ],
      hints: [
        "Hunter! So here's a fun thing about that robot, it never says the same— (frozen. A chicken walks past.)",
        "I'm back. Make Hunch repeat statement 2. Press it, watch it come back, then compare it with what Tavi— (static.)",
        "Go to statement 2. Either make Hunch define \"conversion\" and present that definition, or press it and, when the wording changes, present the Court Transcript.",
      ],
      wrong: [
        { t: 'say', who: 'hunch', pose: 'smug', text: 'Hint: I would look somewhere else. Anywhere else. Not at me.' },
        { t: 'say', who: 'skyler', text: "That's not evidence, that's a vibe. Docking your credibility." },
      ],
    },

    { t: 'say', who: 'brad', pose: 'point', text: 'A slip of the tongue! That proves nothing about Monday and Friday! Those are DIFFERENT days!' },
    { t: 'say', who: 'skyler', pose: 'think', text: 'Then let us settle it. Hunch. Right now, in front of everyone. What is our conversion?' },
    { t: 'say', who: 'hunch', pose: 'happy', text: 'Great question! Conversion is 6.2%.' },
    { t: 'update', from: 'chatlog', to: 'chatlog2', text: "🔄 Hunch's Chat Log just grew a row. Your old copy is gone from the Evidence Drive." },
    { t: 'say', who: 'brad', pose: 'shock', text: 'It went UP again! In the meeting! ...I need a bigger tattoo.' },
    { t: 'say', who: 'elliot', pose: 'think', text: "The chat log keeps more than the answers, Ada. Have it show its work." },

    {
      t: 'present',
      who: 'skyler',
      prompt: 'Show me how the same question got two different numbers.',
      answer: { evidence: 'chatlog2', view: { show: 'defs' } },
      objection: 'SHOW THE DEFINITIONS!',
      onCorrect: [
        { t: 'say', who: 'ada', pose: 'point', text: 'Monday: orders divided by visits. 3.1%. The same as my dashboard.' },
        { t: 'say', who: 'ada', text: 'Friday: orders divided by sessions with a cart. 4.7%. A smaller bottom number, so a bigger result.' },
        { t: 'say', who: 'ada', text: 'And Wednesday, for Brad: orders divided by people who "seemed interested". 12.4%.' },
        { t: 'say', who: 'ada', pose: 'smug', text: 'Nothing changed in the business. One word, three definitions. Hunch made up a new one each time it was asked.' },
        { t: 'say', who: 'hunch', pose: 'sorry', text: 'I was trying to give each person the number they would like best.' },
        { t: 'say', who: 'ada', text: 'I know. That is the problem.' },
        { t: 'say', who: 'elliot', pose: 'smug', text: 'This is why there is a dictionary. One name, one definition. Want a different number? Give it a different name.' },
        { t: 'say', who: 'brad', pose: 'sweat', text: '...I did like 12.4%. Can tattoos be redefined?' },
        { t: 'react', emoji: ['🎉', '📖', '🔥', '🦆'] },
      ],
      wrongCut: [
        { t: 'say', who: 'elliot', pose: 'think', text: 'Right log. But that only shows the answers. Show the work behind each one. (No Credibility lost.)' },
      ],
      hints: [
        'Hunter here! The log knows more than it shows. You just gotta flip the— (the barn door closes on the signal.)',
        "Okay! The chat log can show WHAT definition Hunch used each time. Switch the view to— (frozen mid-wave.)",
        'Open Hunch\'s Chat Log, set "Show" to "Definitions used", then present.',
      ],
      wrong: [{ t: 'say', who: 'skyler', text: "That doesn't explain two numbers, Ada. Show me where they came from." }],
    },

    { t: 'say', who: 'skyler', pose: 'happy', text: 'This tribunal finds Ada Query... NOT GUILTY! The dashboard was right all week.' },
    { t: 'say', who: 'skyler', pose: 'sweat', text: 'And I must un-quote a number to the board. Which leaves the mug.' },
    { t: 'say', who: 'sam', pose: 'sweat', text: 'Can a definition hold a mug? There are three of them. They could carry it together.' },
    { t: 'say', who: 'skyler', pose: 'smug', text: 'Granted. The three definitions of "conversion" share the mug. I hold it for all three. My arm is getting tired.' },
    { t: 'say', who: 'observer', pose: 'think', text: 'Board question. This dictionary. Is it an AI dictionary?' },
    { t: 'say', who: 'elliot', pose: 'smug', text: 'It is a text file, Sterling. It has never been wrong.' },
    { t: 'say', who: 'brad', pose: 'sweat', text: "(retitles his slide 'Key Learnings'. Redefines 'lost' as 'pre-won'. Dramatically.)" },
    {
      t: 'end',
      title: 'Not guilty!',
      text: 'Action items: Make Hunch read definitions from the dictionary (Elliot). Un-quote 4.7% to the board (Skyler). Attend the meeting in person (anyone). Research tattoo removal (Brad). Follow up (nobody).',
    },
  ],
};
