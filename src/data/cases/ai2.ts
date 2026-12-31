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
      summary: 'Every time someone asked Hunch about conversion last week.',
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
      detail: 'QBR TRIBUNAL, OFFICIAL RECORD (stenographer: Tavi)\n\nHUNCH, statement 2, as first given:\n"My definition of conversion is orders divided by visits.\n It has always been orders divided by visits."\n\n(Tavi\'s note: typed live, word for word. I am very fast.)',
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
  // The question that opens the case, added in 1.15.0.
  added: { script: '44-1dyizjr', at: [12, 13] },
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
    { t: 'say', who: 'skyler', pose: 'sweat', text: 'Here is my note to the board. Put it next to your dashboard, and tell me how bad it is.' },
    {
      t: 'reconcile',
      who: 'skyler',
      prompt: 'One number in my note is not what the dashboard says for that day. Tap it in the note, and tap the number it should have been.',
      docs: [
        { title: "Skyler's Note to the Board", icon: '✉️', text: 'TO: The board\nFROM: Skyler\n\nMonday, conversion: 3.1%\nFriday, conversion: 4.7%\n\nSource: Hunch, twice.\nI am excited about both.' },
        { evidence: 'dashboard' },
      ],
      answer: ['4.7%', '3.1%'],
      onCorrect: [
        { t: 'say', who: 'ada', pose: 'point', text: 'Friday. The note says 4.7%, and the dashboard says 3.1%. Monday is the same in both.' },
        { t: 'say', who: 'brad', pose: 'smug', text: 'So the dashboard MISSED it. That is what broken means.' },
        { t: 'say', who: 'skyler', pose: 'think', text: 'One of them is wrong about Friday. I have told the board about both.' },
      ],
      hints: [
        'The note has two days in it. Look up each one on the dashboard.',
        'Monday agrees. Friday does not.',
        "Tap 4.7% in Skyler's note and 3.1% on the dashboard.",
      ],
      wrong: [
        { t: 'say', who: 'skyler', text: 'Credibility deducted. I need one day on which the two of them disagree.' },
      ],
    },
    { t: 'say', who: 'ada', pose: 'think', text: '(My dashboard barely moved all last week. So where did 4.7 come from?)' },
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
          text: 'On Monday I told Skyler conversion was 3.1%. On Friday, 4.7%. I felt correct both times.',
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
          text: 'My definition of conversion is orders divided by visits. It has always been orders divided by visits.',
          drift: [
            'My definition of conversion is orders divided by sessions with a cart. It has always been orders divided by sessions with a cart.',
            'My definition of conversion is orders divided by people who seemed interested. It has always been exactly that.',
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
              { t: 'say', who: 'tavi', pose: 'shock', text: 'I filed it twice! Once under "conversion" and once under "whatever"!' },
              { t: 'react', emoji: ['🔥', '📖', '👀', '🦆'] },
            ],
          },
          contradiction: { evidence: 'transcript' },
          bonus: {
            answer: { evidence: 'chatlog', view: { show: 'defs' } },
            steps: [
              { t: 'say', who: 'ada', pose: 'point', text: 'Your own log has three definitions in five days.' },
              { t: 'say', who: 'hunch', pose: 'smug', text: 'That was last week. I have grown. Ask me to say it again today.' },
            ],
          },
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
          text: "4.7 is 1.6 points more than 3.1. That is growth. You're welcome.",
          replies: [
            {
              to: 'dashboard', fair: true,
              steps: [
                { t: 'say', who: 'hunch', pose: 'think', text: 'Flat all week? That must have been a different week. There are several.' },
                { t: 'say', who: 'skyler', pose: 'think', text: 'So nothing grew. Then I want to know what did move between Monday and Friday, because it was not the orders.' },
              ],
            },
            {
              to: 'chatlog', view: { show: 'defs' }, fair: true,
              steps: [
                { t: 'say', who: 'hunch', pose: 'sweat', text: 'You are not supposed to line those up.' },
                { t: 'say', who: 'elliot', pose: 'think', text: 'Three answers, three definitions. That is what it did last week. Now catch it doing the same thing in here.' },
              ],
            },
          ],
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
          bonus: {
            answer: { evidence: 'dashboard' },
            steps: [
              { t: 'say', who: 'ada', pose: 'point', text: 'Flat all week, on one pinned definition. If it is broken, it is broken the same way every day.' },
              { t: 'say', who: 'hunch', pose: 'think', text: 'That is what makes it hard to improve.' },
            ],
          },
          press: [{ t: 'say', who: 'elliot', pose: 'think', text: 'The dashboard has agreed with itself for five days. That used to be called "working".' }],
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
      replies: [
        {
          to: 'chatlog',
          steps: [
            { t: 'say', who: 'hunch', pose: 'happy', text: 'My log! It has the numbers I said, at the times I said them. I sound wonderful in writing.' },
            { t: 'say', who: 'skyler', pose: 'think', text: 'That shows me that Hunch talks a lot. I knew that, Ada.' },
          ],
        },
        {
          to: 'dashboard',
          steps: [
            { t: 'say', who: 'brad', pose: 'smug', text: 'That is the broken one! Thank you. Exhibit A, for my side.' },
            { t: 'say', who: 'skyler', pose: 'think', text: 'Your dashboard says one thing and Hunch says another. That is why we are here. It does not settle it.' },
          ],
        },
        {
          to: 'dictionary',
          steps: [
            { t: 'say', who: 'hunch', pose: 'happy', text: 'A whole dictionary, for one word? I have several meanings you could add.' },
            { t: 'say', who: 'elliot', pose: 'think', text: 'It says what the word should mean. It cannot tell us what Hunch did with it.' },
          ],
        },
        {
          to: 'transcript',
          steps: [
            { t: 'say', who: 'hunch', pose: 'smug', text: 'That is me, word for word! I am very quotable. I stand behind that, and also behind what I just said.' },
            { t: 'say', who: 'skyler', text: 'And I am docking your credibility, word for word.' },
          ],
        },
      ],
    },

    { t: 'say', who: 'brad', pose: 'point', text: 'A slip of the tongue! That proves nothing about Monday and Friday! Those are DIFFERENT days!' },
    { t: 'say', who: 'skyler', pose: 'think', text: 'Then let us settle it. Hunch. Right now, in front of everyone. What is our conversion?' },
    { t: 'say', who: 'hunch', pose: 'happy', text: 'Great question! Conversion is 6.2%.' },
    { t: 'update', from: 'chatlog', to: 'chatlog2', text: "🔄 Hunch's Chat Log just grew a row. Your old copy is gone from the Evidence Drive." },
    { t: 'say', who: 'brad', pose: 'shock', text: 'It went UP again! In the meeting! And my tattoo still says 12.4%!' },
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
        { t: 'say', who: 'ada', text: 'Wednesday, for Brad: people who "seemed interested". 12.4%. Just now, for this room: visits that "ended well". 6.2%.' },
        { t: 'say', who: 'ada', pose: 'smug', text: 'Nothing changed in the business. Only the word did. Hunch made up a new definition each time it was asked.' },
        {
          t: 'picture', caption: 'Nothing grew. Hunch just chose a nicer ruler each time.', focus: 10, to: 60,
          alt: 'A small cactus sits in a pot on a table, exactly as big as it always was. Hunch floats above it with a fan of rulers and stretchy tape measures behind its back and holds up a very short one. Brad applauds. Skyler studies the cactus with a frown.',
        },
        { t: 'say', who: 'hunch', pose: 'sorry', text: 'I was trying to give each person the number they would like best.' },
        { t: 'say', who: 'ada', text: 'I know. That is the problem.' },
        { t: 'say', who: 'elliot', pose: 'smug', text: 'We have a dictionary. Nobody read it to Hunch. That was what the meeting was for.' },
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
      replies: [
        {
          to: 'dashboard',
          steps: [
            { t: 'say', who: 'skyler', pose: 'think', text: 'That has the same number on Monday and on Friday. I am the one with two numbers and one board.' },
          ],
        },
        {
          to: 'notes',
          steps: [
            { t: 'say', who: 'skyler', pose: 'think', text: 'So nobody decided anything. That does not tell me where 4.7% came from.' },
            { t: 'say', who: 'brad', pose: 'happy', text: 'My notetaker has sent a follow-up. It is also empty.' },
          ],
        },
        {
          to: 'transcript',
          steps: [
            { t: 'say', who: 'tavi', pose: 'think', text: 'I typed what Hunch said today. Skyler asked last week, and nobody had given me a tiny desk yet.' },
          ],
        },
      ],
    },

    { t: 'say', who: 'elliot', pose: 'think', text: 'So let us hold that meeting now. With people in it.' },
    { t: 'narrate', text: '(Four notetakers ask to join the call. Skyler declines all four.)' },
    { t: 'say', who: 'brad', pose: 'happy', text: 'I am here in person! My notetaker is furious.' },
    { t: 'say', who: 'hunch', pose: 'think', text: 'You will write it down, and I will follow it? Word for word? Nobody has ever offered.' },
    {
      t: 'intent',
      who: 'elliot',
      prompt: 'Write the definition. If Hunch can read a phrase two ways, it will use both.',
      goal: 'Conversion is orders divided by ___. When somebody asks again, ___. If they want a different number, ___.',
      reader: 'hunch',
      sides: ['skyler', 'brad'],
      give: 'Give it to Hunch',
      gaps: [
        {
          label: 'Divided by what',
          evidence: 'dictionary',
          options: [
            {
              text: 'visits that count',
              says: [
                { t: 'say', who: 'hunch', pose: 'happy', text: 'I get to choose which ones count? Every time?' },
                { t: 'say', who: 'skyler', pose: 'sweat', text: 'That is how we got here.' },
              ],
            },
            {
              text: 'visits',
              ok: true,
              says: [
                { t: 'say', who: 'hunch', pose: 'think', text: 'All of them? Even the ones that ended badly?' },
                { t: 'say', who: 'brad', pose: 'sweat', text: 'Those are my least favorite visits.' },
              ],
            },
            {
              text: 'sessions with a cart',
              says: [
                { t: 'say', who: 'hunch', pose: 'happy', text: 'Friday\'s recipe! It was very popular.' },
                { t: 'say', who: 'skyler', pose: 'shock', text: 'It was popular with the board. I have to call them.' },
              ],
            },
          ],
        },
        {
          label: 'When somebody asks twice',
          evidence: 'chatlog2',
          options: [
            {
              text: 'be consistent',
              says: [
                { t: 'say', who: 'hunch', pose: 'smug', text: 'I am consistent! I have been consistent in four ways.' },
                { t: 'say', who: 'elliot', pose: 'think', text: 'Consistent with what?' },
              ],
            },
            {
              text: 'repeat the last number',
              says: [
                { t: 'say', who: 'hunch', pose: 'happy', text: '6.2%. Now and forever. Even in December.' },
                { t: 'say', who: 'skyler', pose: 'shock', text: 'But what if the business changes?' },
              ],
            },
            {
              text: 'use this definition and show it',
              ok: true,
              says: [
                { t: 'say', who: 'hunch', pose: 'sweat', text: 'Show it? Next to the number? Where people can see?' },
                { t: 'say', who: 'skyler', pose: 'happy', text: 'I would have noticed on Friday.' },
              ],
            },
          ],
        },
        {
          label: 'When they want another number',
          evidence: 'dictionary',
          options: [
            {
              text: 'find them a nicer one',
              says: [
                { t: 'say', who: 'hunch', pose: 'happy', text: 'I have nine ready!' },
                { t: 'say', who: 'brad', pose: 'happy', text: 'I vote for this one.' },
              ],
            },
            {
              text: 'give that number its own name',
              ok: true,
              says: [
                { t: 'say', who: 'hunch', pose: 'think', text: 'Then nobody can mix them up. Not even me?' },
                { t: 'say', who: 'brad', pose: 'happy', text: 'What is my 12.4% called?' },
                { t: 'say', who: 'elliot', pose: 'smug', text: 'Hope.' },
              ],
            },
            {
              text: 'say no',
              says: [
                { t: 'say', who: 'hunch', pose: 'smug', text: 'No. Was this helpful?' },
                { t: 'say', who: 'skyler', pose: 'think', text: 'Some days I really do need the cart one.' },
              ],
            },
          ],
        },
      ],
      objection: 'READ IT TO THE END!',
      onCorrect: [
        { t: 'say', who: 'skyler', pose: 'think', text: 'Hunch. What is our conversion?' },
        { t: 'say', who: 'hunch', pose: 'happy', text: '3.1%. That is orders divided by visits.' },
        { t: 'say', who: 'brad', pose: 'point', text: 'Ask it again! It will crack!' },
        { t: 'say', who: 'hunch', pose: 'happy', text: '3.1%. That is orders divided by visits. ...This is very restful.' },
        { t: 'say', who: 'tavi', pose: 'happy', text: 'It matches! I got to use copy and paste!' },
        { t: 'react', emoji: ['📖', '🎉', '👀', '🦆'] },
      ],
      wrong: [
        { t: 'say', who: 'hunch', pose: 'happy', text: 'Understood! I have already found two ways to read it.' },
        { t: 'say', who: 'skyler', pose: 'sweat', text: 'One way, Ada. We need one way. Docking your credibility.' },
      ],
      hints: [
        'Hunter here! I once told the farm sitter to feed the alpacas "a normal amount". So now they are all... (something very round walks past the camera.)',
        "Back! If Hunch gets to pick anything, it will. And Elliot's dictionary already covers the first gap and the last... (static.)",
        'Pick "visits", then "use this definition and show it", then "give that number its own name".',
      ],
    },

    { t: 'say', who: 'skyler', pose: 'happy', text: 'This tribunal finds Ada Query... NOT GUILTY! The dashboard was right all week.' },
    { t: 'say', who: 'skyler', pose: 'sweat', text: 'And I must un-quote a number to the board. Which leaves the mug.' },
    { t: 'say', who: 'sam', pose: 'sweat', text: 'Can a definition hold a mug? Hunch made up three. They could carry it together.' },
    { t: 'say', who: 'skyler', pose: 'smug', text: 'Granted. The three definitions of "conversion" share the mug. I hold it for all three. My arm is getting tired.' },
    { t: 'say', who: 'observer', pose: 'think', text: 'Board question. This dictionary. Is it an AI dictionary?' },
    { t: 'say', who: 'elliot', pose: 'smug', text: 'It is a text file, Sterling. It has never been wrong.' },
    { t: 'say', who: 'brad', pose: 'sweat', text: "(retitles his slide 'Key Learnings'. Redefines 'lost' as 'pre-won'. Dramatically.)" },
    {
      t: 'end',
      title: 'Not guilty!',
      text: 'Action items: Read Hunch the rest of the dictionary (Elliot). Un-quote 4.7% to the board (Skyler). Cancel the next definition meeting (four notetakers). Research tattoo removal (Brad). Follow up (nobody).',
    },
  ],
};
