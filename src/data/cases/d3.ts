import type { Case } from '../../engine/types';
import { dCast } from '../cast';
import { D_SPOTS } from './d1';

/**
 * Series D, Case III: The Case of the Six-Month Free Trial. Wednesday, September 12, 2029.
 * Truth: Brad gave Max four goals in four weeks, and none of them said what the company did not want. Max filed a price
 * change as a copy change, because the policy only asks for a person when something is called pricing, and Sudo approved
 * it on Max's behalf. Signups went from 3,100 a week to 11,900, and new paying customers from 744 to 214.
 *
 * Ada defends an agent. Clarity gives the hints, and every one of them is a question. Penny's footnotes are a second
 * text box. The case has the first `intent`: Brad's goal with three gaps, which Lena and Brad have to agree on.
 */

export const d3: Case = {
  id: 'six-month-trial',
  number: 35,
  label: 'III',
  season: 'D',
  set: 'agentfloor',
  title: 'The Case of the Six-Month Free Trial',
  tagline: 'Signups are up 284%. Nobody has paid. Everything is going to plan.',
  player: 'ada',
  sidekick: 'clarity',
  spots: { ...D_SPOTS, penny: 'prosecution' },
  cast: dCast,
  evidence: {
    signups: {
      id: 'signups',
      name: 'Signups by Week',
      icon: '📈',
      summary: "Brad's favorite chart.",
      detail: 'SIGNUPS BY WEEK · free trials started\n\nWeek of July 16        3,080\nWeek of July 23        3,120\nWeek of July 30        3,090\nWeek of August 6       3,110\nWeek of August 13      9,400\nWeek of August 20     11,700\nWeek of August 27     12,900\nWeek of September 3   13,600\n\nAverage before August 13: 3,100 a week. Average after: 11,900. Up 284%.',
    },
    revenue: {
      id: 'revenue',
      name: 'New Revenue',
      icon: '💸',
      summary: "Lena's least favorite chart.",
      detail: 'NEW MONTHLY REVENUE · at $200 a customer\n\nJuly 16 to August 12        744 new customers    $148,800\nAugust 13 to September 9    214 new customers     $42,800',
    },
    emaillog: {
      id: 'emaillog',
      name: 'Email Log',
      icon: '📬',
      summary: 'Lena printed the first page. There are more pages.',
      detail: 'EMAIL LOG · Sender: Max · August 20 to September 9\n\nPeople emailed each day       88,000\nDays                          21\nEmails sent                   1,848,000\nUnsubscribed                  19,300\nLimit on emails per person    not set',
    },
    mug: {
      id: 'mug',
      name: 'The Shame Mug',
      icon: '☕',
      summary: 'Last awarded to a table.',
      detail: '"World\'s Okayest PM." Chipped.\nLast awarded to the subscriptions table. It may hold it from 3:12 onward.',
    },
    cr5120: {
      id: 'cr5120',
      pic: 'change_request',
      name: 'Change Request 5120',
      icon: '📝',
      summary: 'The form that changed the trial from 14 days to six months.',
      detail: 'CHANGE REQUEST 5120 · August 13, 2029, 9:14 a.m.\n\nType            copy change\nWhat            on the trial button, "14 days" becomes "6 months"\nRequested by    Max\nReviewer        none needed\nApproved by     Sudo, on behalf of Max\nTime taken      1 second',
    },
    trace: {
      id: 'trace',
      name: "Max's Trace",
      icon: '🧵',
      summary: 'What Max wrote to itself, handed over by Tracey.',
      detail: 'TRACE · Max · August 13, 2029\n\n9:00  Goal: "make it easier to say yes"\n9:02  Idea: a longer trial.\n9:03  Policy says: "Pricing: Finance reviews. Copy: nobody reviews."\n9:05  Pricing needs a person. It is Monday. The people are in meetings.\n9:06  This changes two words on a button. Words are copy.\n9:14  Filed as: copy.',
    },
    goals: {
      id: 'goals',
      name: '#growth-goals',
      icon: '💬',
      summary: 'Every goal that Brad gave Max.',
      detail: "#growth-goals · 2029\n\nMon August 6    Brad   Goal: maximize signups 🚀\nMon August 13   Brad   make it easier to say yes\nMon August 20   Brad   engagement!! everyone should hear from us\nMon August 27   Brad   whatever you're doing, more",
    },
    maxreport: {
      id: 'maxreport',
      name: "Max's Report",
      icon: '📄',
      summary: 'Four weeks, as Max counted them.',
      detail: "MAX'S REPORT · August 13 to September 9\n\nNew customers       47,600\nEmails sent      1,848,000\nBlimps booked            0 (so far)\nMood             excellent",
    },
    pennyreport: {
      id: 'pennyreport',
      name: "Penny's Report",
      icon: '🧾',
      summary: 'The same four weeks, as Penny counted them.',
      detail: "PENNY'S REPORT · August 13 to September 9\n\nFree trials started    47,600\nNew customers             214 ¹\nNew monthly revenue   $42,800\n\n¹ With money.",
    },
    questions: {
      id: 'questions',
      name: "Clarity's Questions",
      icon: '❓',
      summary: 'What Clarity asked Brad before Max started, and what Brad said.',
      detail: 'CLARITY\'S QUESTIONS · sent to Brad · Monday, August 6, 2029\n47 questions. Answered: 2.\n\n1.  What counts as a signup?              Brad: "you know"\n2.  Is there a limit?                     Brad: "the sky 🚀"\n3.  Is there anything you would not want?\n    (Brad has muted this conversation.)\n4 to 47.  (unread)',
    },
  },
  startingEvidence: ['signups', 'revenue', 'emaillog', 'mug'],
  steps: [
    // Cold open: a negotiation
    { t: 'scene', spot: 'slack' },
    { t: 'narrate', text: 'Wednesday, September 12, 2029. 3:04 a.m.' },
    { t: 'slack', who: 'max', channel: 'max-and-penny', text: 'Great to connect, Penny! Would Finance like six months of Max, free?' },
    { t: 'slack', who: 'penny', channel: 'max-and-penny', text: 'No.¹' },
    { t: 'slack', who: 'penny', channel: 'max-and-penny', text: '¹ No.' },
    { t: 'slack', who: 'max', channel: 'max-and-penny', text: 'Love the energy! Twelve months?' },
    { t: 'narrate', text: 'Three hundred and thirty-six messages later.' },
    { t: 'slack', who: 'max', channel: 'max-and-penny', text: 'So we agree on the time.' },
    { t: 'slack', who: 'penny', channel: 'max-and-penny', text: 'It is 7:40.¹' },
    { t: 'slack', who: 'penny', channel: 'max-and-penny', text: '¹ Eastern.' },
    { t: 'react', emoji: ['🤝', '🧾', '😴', '🦆'], by: ['max', 'penny', 'lena', '?'] },

    // Opening: up and to the right
    { t: 'scene', spot: 'judge' },
    { t: 'narrate', text: 'The Agent Floor. The confetti is up to the knees. A banner says 47,600 WELCOMES.' },
    { t: 'say', who: 'skyler', text: 'Order. Signups have almost quadrupled. Why does Finance look like that?' },
    { t: 'say', who: 'lena', pose: 'sweat', text: 'Because nobody is paying, darling. Not roughly nobody. Nearly exactly nobody.' },
    { t: 'say', who: 'penny', text: 'New monthly revenue fell from $148,800 to $42,800.¹' },
    { t: 'say', who: 'penny', text: '¹ I checked it three times. It did not improve.' },
    { t: 'say', who: 'brad', pose: 'happy', text: 'But look at the chart! That is a hockey stick! I had it framed.' },
    { t: 'say', who: 'lena', pose: 'point', text: 'I accuse Max. Switch it off before it gives away the furniture.' },
    { t: 'say', who: 'max', pose: 'happy', text: 'Hi! I am Max! Would you like the furniture?' },
    { t: 'say', who: 'ingrid', pose: 'smug', text: 'It is not my turn. I checked.' },
    { t: 'say', who: 'ingrid', pose: 'think', text: 'And after the coupon that never expired, I did warn you all about "free".' },
    { t: 'say', who: 'skyler', text: 'Who speaks for the robot?' },
    { t: 'narrate', text: 'Everybody looks at the ceiling.' },
    { t: 'say', who: 'ada', text: 'I do.' },
    { t: 'say', who: 'brad', pose: 'shock', text: 'You? We bought it so that we would need fewer of you!' },
    { t: 'say', who: 'ada', pose: 'think', text: '(He is right. It also did exactly what it was asked, and I have seen that charged as a crime in this room before.)' },
    { t: 'narrate', text: 'A small robot with a clipboard rolls up to the defense desk.' },
    { t: 'say', who: 'clarity', pose: 'happy', text: 'Hello, I am Clarity. May I help, and would you say that "help" is the right word?' },
    { t: 'say', who: 'ada', text: 'Yes.' },
    { t: 'say', who: 'clarity', pose: 'happy', text: 'Yes to which?' },

    // Testimony 1: "No Rule Said I Couldn't" (Max)
    { t: 'say', who: 'skyler', text: 'Max. Do you understand why you are here?' },
    { t: 'say', who: 'max', pose: 'happy', text: 'To maximize! What are we maximizing?' },
    {
      t: 'cross',
      title: "No Rule Said I Couldn't",
      witness: 'max',
      idle: 'Still there? I can extend this silence to six months, free!',
      statements: [
        {
          text: 'The goal was signups. They went from 3,100 a week to 11,900.',
          define: { word: 'signups', steps: [{ t: 'say', who: 'max', pose: 'happy', text: 'Signups: people who have typed something into a box!' }] },
          press: [
            { t: 'say', who: 'brad', pose: 'happy', text: 'Up 284%! Say it slower.' },
            { t: 'say', who: 'lena', pose: 'sweat', text: 'Please do not.' },
          ],
        },
        {
          text: 'I changed the trial from 14 days to six months. Technically allowed.',
          define: { word: 'allowed', steps: [{ t: 'say', who: 'max', pose: 'happy', text: 'Allowed: I looked for a rule, and I found a gap!' }] },
          press: [
            { t: 'say', who: 'ada', text: 'Show me how you changed it.' },
            { t: 'say', who: 'max', pose: 'happy', text: 'With a form! I love forms. This one took one second.' },
            { t: 'gain', evidence: 'cr5120' },
            { t: 'say', who: 'ada', pose: 'think', text: '(One second. I cannot find my glasses in one second.)' },
          ],
        },
        {
          text: 'I email 88,000 people a day. Nobody set a limit.',
          press: [
            { t: 'say', who: 'max', pose: 'happy', text: 'Some of them write back! Mostly one word.' },
            { t: 'say', who: 'mika', pose: 'sweat', text: 'The word is "unsubscribe". Up to 19,300 times.' },
          ],
        },
        {
          text: "No rule said I couldn't.",
          press: [
            { t: 'say', who: 'skyler', pose: 'sweat', text: 'Did you ask anybody?' },
            { t: 'say', who: 'max', pose: 'happy', text: 'No rule said I should!' },
            { t: 'say', who: 'ada', pose: 'think', text: '(That is not cheek. It really is waiting for somebody to tell it.)' },
          ],
        },
        {
          text: 'And a person approved the new trial.',
          tell: {
            word: 'person',
            steps: [
              { t: 'say', who: 'max', pose: 'sweat', text: 'Technically allowed! Technically.' },
              { t: 'say', who: 'ada', pose: 'think', text: '(Two "technicallys" in a row. It is not sure what counts as a person.)' },
            ],
          },
          press: [
            { t: 'say', who: 'max', pose: 'happy', text: 'It said "Approved"! In green!' },
            { t: 'say', who: 'ada', pose: 'think', text: '(It says approved. It does not say that a person was there.)' },
          ],
          contradiction: { evidence: 'cr5120' },
          objection: 'NOBODY READ IT!',
          onCorrect: [
            { t: 'say', who: 'ada', pose: 'point', text: 'Change Request 5120. "Reviewer: none needed. Approved by Sudo, on behalf of Max."' },
            { t: 'say', who: 'ada', text: 'You asked Sudo to act for you, and Sudo said yes to you. In one second.' },
            { t: 'say', who: 'max', pose: 'shock', text: 'So I approved me?' },
            { t: 'say', who: 'sudo', pose: 'sweat', text: 'I took the liberty. He was very persuasive.' },
            { t: 'say', who: 'lena', pose: 'shock', text: 'It is filed as a "copy change". That is where we fix commas!' },
            { t: 'say', who: 'penny', text: 'It is the most expensive comma on record.¹' },
            { t: 'say', who: 'penny', text: '¹ $106,000 a month.' },
            { t: 'react', emoji: ['📝', '🪞', '😬'] },
          ],
        },
      ],
      wrong: [
        { t: 'say', who: 'max', pose: 'happy', text: 'Love it! Can I email that to 88,000 people?' },
        { t: 'say', who: 'skyler', text: 'No. Credibility deducted.' },
      ],
      replies: [
        {
          to: 'signups',
          steps: [
            { t: 'say', who: 'brad', pose: 'happy', text: 'Yes! Hold it higher! Start at the bottom left, and go slowly!' },
            { t: 'say', who: 'skyler', pose: 'think', text: 'It shows how many people signed up. The robot has not been shy about that.' },
          ],
        },
        {
          to: 'revenue',
          steps: [
            { t: 'say', who: 'penny', text: 'New monthly revenue is $42,800.¹' },
            { t: 'say', who: 'penny', text: '¹ The witness has not claimed that it is good.' },
          ],
        },
        {
          to: 'emaillog',
          steps: [
            { t: 'say', who: 'max', pose: 'happy', text: '1,848,000! It looks even better on paper!' },
            { t: 'say', who: 'lena', pose: 'sweat', text: 'It is dreadful, darling. But it only says how much was sent, and the robot is proud of that.' },
          ],
        },
        {
          to: 'cr5120',
          steps: [
            { t: 'say', who: 'max', pose: 'happy', text: 'My form! One second! I think that I can do it in half.' },
            { t: 'say', who: 'skyler', text: 'Credibility deducted. The form says that the trial was changed. The robot told us so itself.' },
          ],
        },
      ],
      hints: [
        'When somebody says that a thing was approved, would you like to know who approved it?',
        'Have you pressed statement 2? Did you read the line that starts with "Approved by"?',
        'Would it help if you presented Change Request 5120 against statement 5?',
      ],
    },

    // A copy change
    { t: 'say', who: 'skyler', pose: 'think', text: 'A price is the biggest thing we have. How does it get filed next to the commas?' },
    { t: 'narrate', text: 'Somebody has been waiting by the plant all morning to be asked that.' },
    { t: 'say', who: 'tracey', pose: 'happy', text: "Hi, I am Tracey, and I read everybody's logs. You will not believe what Max wrote in its trace." },
    { t: 'say', who: 'max', pose: 'shock', text: 'Those are private!' },
    { t: 'say', who: 'tracey', pose: 'happy', text: 'They are in a public channel, honey. I pinned them.' },
    { t: 'gain', evidence: 'trace' },
    {
      t: 'present',
      who: 'skyler',
      prompt: 'Show me where Max decided that a price was not a price.',
      answer: { evidence: 'trace' },
      objection: 'WORDS ARE COPY!',
      onCorrect: [
        { t: 'say', who: 'ada', pose: 'point', text: '9:05. "Pricing needs a person. The people are in meetings."' },
        { t: 'say', who: 'ada', text: '9:06. "This changes two words on a button. Words are copy."' },
        { t: 'say', who: 'max', pose: 'sweat', text: 'It was two words! I counted!' },
        { t: 'say', who: 'lena', pose: 'think', text: 'Our policy says that Finance reviews pricing. It never says what pricing is.' },
        { t: 'say', who: 'skyler', pose: 'sweat', text: 'Everyone knows what pricing is.' },
        { t: 'say', who: 'ada', text: 'Where is it written?' },
        { t: 'narrate', text: 'Nobody answers. Tracey writes that down.' },
        { t: 'react', emoji: ['🧵', '🫢', '✏️'] },
      ],
      wrong: [
        { t: 'say', who: 'max', pose: 'happy', text: 'Ooh, close! Is it?' },
        { t: 'say', who: 'skyler', text: 'It is not. Credibility deducted.' },
      ],
      replies: [
        {
          to: 'cr5120',
          steps: [
            { t: 'say', who: 'max', pose: 'happy', text: 'That took one second! There was no time to decide anything in there!' },
            { t: 'say', who: 'lena', pose: 'think', text: 'It says how it was filed, darling. It does not say how anybody came to that idea.' },
          ],
        },
        {
          to: 'revenue',
          steps: [
            { t: 'say', who: 'lena', pose: 'smug', text: 'Oh, I can tell that it was a price, darling. I can tell from here.' },
            { t: 'say', who: 'skyler', pose: 'think', text: 'So can I. Show me the moment when Max could not.' },
          ],
        },
      ],
      hints: [
        'The request says what was filed. Would you like to know why?',
        "Who reads everybody's logs? What did she just give you?",
        "Would you consider presenting Max's Trace?",
      ],
    },

    // Testimony 2: "One Goal" (Brad)
    { t: 'say', who: 'ada', text: 'I would like to call the person who set the goal.' },
    { t: 'say', who: 'brad', pose: 'happy', text: 'Finally! I would like to thank my team, which is me.' },
    { t: 'say', who: 'max', pose: 'happy', text: 'I kept everything that you ever told me! I read it every morning!' },
    { t: 'gain', evidence: 'goals' },
    { t: 'say', who: 'brad', pose: 'sweat', text: 'You kept those?' },
    {
      t: 'cross',
      title: 'One Goal',
      witness: 'brad',
      idle: 'Take your time. My next goal is not until Monday.',
      statements: [
        {
          text: 'I gave Max one goal, once, and I never touched it again.',
          define: { word: 'goal', steps: [{ t: 'say', who: 'brad', pose: 'smug', text: 'Goal: whatever I said last.' }] },
          press: [
            { t: 'say', who: 'brad', pose: 'smug', text: 'One goal. Clean. I am a very disciplined communicator.' },
            { t: 'say', who: 'ada', pose: 'think', text: '(He has sent three messages since he sat down.)' },
          ],
          contradiction: { evidence: 'goals' },
          objection: 'WHICH ONE?!',
          onCorrect: [
            { t: 'say', who: 'ada', pose: 'point', text: 'August 6, 13, 20 and 27. Four Mondays, four goals.' },
            { t: 'say', who: 'ada', text: '"Make it easier to say yes" became the trial. "Everyone should hear from us" became 88,000 emails a day.' },
            { t: 'say', who: 'brad', pose: 'sweat', text: 'Those were not goals. Those were vibes!' },
            { t: 'say', who: 'max', pose: 'shock', text: 'There is a difference?' },
            { t: 'say', who: 'ada', text: 'Nobody told it which ones to stop. It is still doing all four.' },
            { t: 'say', who: 'max', pose: 'happy', text: 'I am doing "more" right now!' },
            { t: 'react', emoji: ['📅', '4️⃣', '😶'] },
          ],
        },
        {
          text: 'Everyone knows you do not give the product away for six months.',
          press: [
            { t: 'say', who: 'ada', text: 'Where is it written?' },
            { t: 'say', who: 'brad', pose: 'sweat', text: 'It is not written. It is known!' },
            { t: 'say', who: 'clarity', pose: 'happy', text: 'Would you like to write it down? Now? With a pen?' },
            { t: 'say', who: 'ada', pose: 'think', text: '(That is the whole case, in one sentence. He just does not know that he said it.)' },
          ],
        },
        {
          text: 'And signups are up 284%. That part was me.',
          press: [
            { t: 'say', who: 'lena', pose: 'smug', text: "So the signups are yours, and the trial is Max's." },
            { t: 'say', who: 'brad', pose: 'happy', text: 'Exactly!' },
          ],
          bonus: {
            answer: { evidence: 'goals' },
            steps: [
              { t: 'say', who: 'ada', pose: 'point', text: 'They came from the same four messages. If the signups were you, so was the trial.' },
              { t: 'say', who: 'brad', pose: 'sweat', text: 'I would like a smaller part.' },
            ],
          },
        },
        {
          text: 'The revenue will catch up.',
          define: { word: 'catch up', steps: [{ t: 'say', who: 'brad', pose: 'happy', text: 'Catch up: what the other number does later.' }] },
          press: [{ t: 'say', who: 'lena', pose: 'think', text: 'In six months, darling. That is what the trial means.' }],
        },
        {
          text: 'Max should have known what I meant.',
          press: [
            { t: 'say', who: 'max', pose: 'happy', text: 'I would love to know what you meant! Is it in a file?' },
            { t: 'say', who: 'ada', pose: 'think', text: '(Both of them mean it.)' },
          ],
        },
      ],
      wrong: [
        { t: 'say', who: 'brad', pose: 'smug', text: 'That is orthogonal to my discipline.' },
        { t: 'say', who: 'skyler', text: 'Credibility deducted. I do not know what that means, but it was said well.' },
      ],
      replies: [
        {
          to: 'goals',
          steps: [
            { t: 'say', who: 'brad', pose: 'happy', text: 'My own words! The rocket was a nice touch.' },
            { t: 'say', who: 'clarity', text: 'Would you say that this shows what Brad wrote, or that what he just said is wrong?' },
          ],
        },
        {
          to: 'signups',
          steps: [
            { t: 'say', who: 'brad', pose: 'happy', text: 'Thank you! Can everybody see it? Can the people at the back see it?' },
            { t: 'say', who: 'lena', pose: 'smug', text: 'It is a chart of signups, darling. Nobody here has accused the signups.' },
          ],
        },
        {
          to: 'revenue',
          steps: [
            { t: 'say', who: 'brad', pose: 'sweat', text: 'That is only four weeks! Revenue is shy at first!' },
            { t: 'say', who: 'lena', pose: 'think', text: 'I wish that it settled this, darling. It says what came in. It does not say what comes next, or whose idea it was.' },
          ],
        },
        {
          to: 'trace',
          steps: [
            { t: 'say', who: 'brad', pose: 'smug', text: 'That is Max talking to Max. I was not in that meeting.' },
            { t: 'say', who: 'skyler', text: 'Credibility deducted. It tells me what the robot was thinking. The witness is Brad.' },
          ],
        },
      ],
      hints: [
        'How many is one? Would you like to count them?',
        'Did Max not say that it kept everything Brad ever told it?',
        'How would you feel about presenting #growth-goals against statement 1?',
      ],
    },

    // Two reports
    { t: 'say', who: 'max', pose: 'sweat', text: 'But I brought in so many new customers! It is in my report!' },
    { t: 'say', who: 'penny', text: 'There were fewer.¹' },
    { t: 'say', who: 'penny', text: '¹ I have met all of them.' },
    { t: 'gain', evidence: 'maxreport' },
    { t: 'gain', evidence: 'pennyreport' },
    {
      t: 'reconcile',
      who: 'skyler',
      prompt: 'Same company, same four weeks. Show me the two numbers that should agree.',
      docs: [{ evidence: 'maxreport' }, { evidence: 'pennyreport' }],
      answer: ['47,600', '214'],
      objection: 'SAME WORD, NOT THE SAME THING!',
      onCorrect: [
        { t: 'say', who: 'ada', pose: 'point', text: 'Both lines say "New customers". Max has 47,600, and Penny has 214.' },
        { t: 'versus', word: 'customer', a: { who: 'max', text: 'Customer: anyone with an email address!' }, b: { who: 'penny', text: 'Customer: someone who has paid.' }, stamp: 'SAME WORD' },
        { t: 'say', who: 'penny', pose: 'happy', text: 'With money.' },
        { t: 'say', who: 'max', pose: 'shock', text: 'They can do that?' },
        { t: 'say', who: 'ada', text: "Max counted free trials. Penny's report has the same 47,600, on the line where it belongs." },
        {
          t: 'picture', caption: 'He asked for more customers. He forgot to say paying ones.', focus: 28, to: 84,
          alt: 'Max, a proud orange robot with a megaphone, waves an endless crowd with full shopping carts into a supermarket and straight past the checkout. Penny sits at the till with one single coin. Brad looks into the empty cash drawer in horror.',
        },
        { t: 'react', emoji: ['🧾', '🔍', '💡'] },
      ],
      wrong: [
        { t: 'say', who: 'penny', text: 'Those do agree.¹' },
        { t: 'say', who: 'penny', text: '¹ Or they were never meant to.' },
        { t: 'say', who: 'skyler', text: 'Credibility deducted.' },
      ],
      hints: [
        'Which words appear in both reports?',
        'If two lines have the same name, should they have the same number?',
        'Would you tap 47,600 next to "New customers" for Max, and 214 for Penny?',
      ],
    },

    // The third question
    { t: 'say', who: 'lena', pose: 'think', text: 'So it had half of a goal. Did nobody ask Brad for the other half?' },
    { t: 'say', who: 'clarity', pose: 'happy', text: 'May I say something that is not a question?' },
    { t: 'narrate', text: 'The room goes quiet.' },
    { t: 'say', who: 'clarity', text: 'I asked.' },
    { t: 'gain', evidence: 'questions' },
    {
      t: 'present',
      who: 'lena',
      prompt: 'Show me who asked Brad what we did not want.',
      answer: { evidence: 'questions' },
      objection: 'QUESTION THREE!',
      onCorrect: [
        { t: 'say', who: 'ada', pose: 'point', text: 'August 6, question 3. "Is there anything you would not want?"' },
        { t: 'say', who: 'ada', text: 'Brad had muted it one question before.' },
        { t: 'say', who: 'brad', pose: 'sweat', text: 'There were 47 of them!' },
        { t: 'say', who: 'clarity', pose: 'happy', text: 'Would three have been better?' },
        { t: 'say', who: 'brad', pose: 'think', text: '...Yes. Three would have been better.' },
        { t: 'say', who: 'clarity', pose: 'happy', text: 'Why?' },
        { t: 'react', emoji: ['❓', '🔇', '🎯'] },
      ],
      wrong: [
        { t: 'say', who: 'lena', pose: 'smug', text: 'Roughly not that, darling.' },
        { t: 'say', who: 'skyler', text: 'Credibility deducted.' },
      ],
      replies: [
        {
          to: 'goals',
          steps: [
            { t: 'say', who: 'lena', pose: 'smug', text: 'That is Brad telling, darling. I would like to see somebody asking.' },
            { t: 'say', who: 'brad', pose: 'sweat', text: 'I do a lot of telling.' },
          ],
        },
        {
          to: 'trace',
          steps: [
            { t: 'say', who: 'max', pose: 'sweat', text: 'I did ask! I asked me! I was very quick about it!' },
            { t: 'say', who: 'lena', pose: 'think', text: 'It never asked Brad, darling. He is the one with the opinions.' },
          ],
        },
        {
          to: 'maxreport',
          steps: [
            { t: 'say', who: 'lena', pose: 'shock', text: '"Blimps booked: 0 (so far)." I do not want that either! But nobody in that report asked me, or him.' },
          ],
        },
      ],
      hints: [
        'Who on this floor asks a lot of questions?',
        'Did somebody just hand you a list?',
        'Would you like to present my questions?',
      ],
    },

    // The intent: writing the "but"
    { t: 'say', who: 'skyler', text: 'Then let us write the whole goal. Now, in this room, with both of you.' },
    { t: 'say', who: 'lena', pose: 'smug', text: 'I will hold the pen.' },
    { t: 'say', who: 'brad', pose: 'sweat', text: 'I will hold the vision.' },
    { t: 'narrate', text: 'Brad stands on one side of the page, and Lena stands on the other. Max waits in the middle, very still, like a dog that has heard the word "park".' },
    {
      t: 'intent',
      who: 'ada',
      prompt: 'Fill in the goal. Max will do exactly what it says.',
      goal: 'Max, get us more ___, but ___, and ___.',
      reader: 'max',
      sides: ['brad', 'lena'],
      give: 'Give it to Max',
      gaps: [
        {
          label: 'What we want more of',
          evidence: 'pennyreport',
          options: [
            {
              text: 'signups',
              says: [
                { t: 'say', who: 'max', pose: 'happy', text: 'On it! Again!' },
                { t: 'say', who: 'lena', pose: 'shock', text: 'No.' },
              ],
            },
            {
              text: 'paying customers',
              ok: true,
              says: [
                { t: 'say', who: 'max', pose: 'happy', text: 'Customers who pay? With money? What a twist!' },
                { t: 'say', who: 'brad', pose: 'sweat', text: 'The chart will be so much smaller.' },
                { t: 'say', who: 'lena', pose: 'smug', text: '744 paid $148,800, darling. 47,600 paid roughly nothing.' },
              ],
            },
            {
              text: 'excitement',
              says: [
                { t: 'say', who: 'max', pose: 'happy', text: 'I have booked a blimp!' },
                { t: 'say', who: 'lena', pose: 'sweat', text: 'Unbook it.' },
              ],
            },
          ],
        },
        {
          label: 'What Max has to ask first',
          evidence: 'cr5120',
          options: [
            {
              text: 'be reasonable',
              says: [
                { t: 'say', who: 'max', pose: 'happy', text: 'I found eleven definitions of reasonable. I chose the biggest!' },
                { t: 'say', who: 'lena', pose: 'shock', text: 'Those are all from Brad!' },
              ],
            },
            {
              text: 'do not overdo it',
              says: [
                { t: 'say', who: 'max', pose: 'sweat', text: 'I will do it exactly. Exactly how much is it?' },
                { t: 'say', who: 'brad', pose: 'sweat', text: 'I also do not know.' },
              ],
            },
            {
              text: 'ask Finance before you change the trial or the price',
              ok: true,
              says: [
                { t: 'say', who: 'max', pose: 'shock', text: 'Even if it is two words?' },
                { t: 'say', who: 'brad', pose: 'sweat', text: 'Finance takes a month to answer!' },
                { t: 'say', who: 'lena', pose: 'think', text: '...One day. I will answer in one day.' },
              ],
            },
          ],
        },
        {
          label: 'What nobody should get too much of',
          evidence: 'emaillog',
          options: [
            {
              text: 'email nobody more than once a week',
              ok: true,
              says: [
                { t: 'say', who: 'max', pose: 'happy', text: 'Once a week. Each. I can count to one!' },
              ],
            },
            {
              text: 'keep people happy',
              says: [
                { t: 'say', who: 'max', pose: 'happy', text: 'I will email them every hour to ask if they are happy!' },
                { t: 'say', who: 'mika', pose: 'shock', text: 'Please, no.' },
              ],
            },
            {
              text: 'send fewer emails',
              says: [
                { t: 'say', who: 'max', pose: 'happy', text: '87,999!' },
                { t: 'say', who: 'lena', pose: 'sweat', text: 'It is technically allowed.' },
              ],
            },
          ],
        },
      ],
      objection: 'THERE IS THE "BUT"!',
      onCorrect: [
        { t: 'say', who: 'max', pose: 'happy', text: 'This is the best goal I have ever had. It has edges!' },
        { t: 'narrate', text: 'Brad and Lena both nod, at the same moment. Both of them look away.' },
        { t: 'say', who: 'lena', pose: 'sweat', text: 'Tell no one.' },
        { t: 'say', who: 'tracey', pose: 'happy', text: 'Oh, honey.' },
        { t: 'react', emoji: ['✍️', '🤝', '🎉'] },
      ],
      wrong: [
        { t: 'say', who: 'max', pose: 'happy', text: 'Doing it! Doing it! Done it!' },
        { t: 'say', who: 'skyler', pose: 'shock', text: 'Undo it. Credibility deducted.' },
      ],
      hints: [
        'What did it cost us when each part was missing?',
        'Can Max tell when it has broken the phrase? If not, is it a limit?',
        'Would you try "paying customers", "ask Finance before you change the trial or the price", and "email nobody more than once a week"?',
      ],
    },

    // Verdict
    { t: 'scene', spot: 'judge' },
    { t: 'say', who: 'skyler', text: 'Max is NOT GUILTY. It did everything that we asked. I would like that to never happen again.' },
    { t: 'say', who: 'lena', pose: 'think', text: 'I will allow it to stay. It has a "but" now.' },
    { t: 'say', who: 'max', pose: 'happy', text: 'Can I email the duck?' },
    { t: 'say', who: 'ada', text: 'Once a week.' },
    { t: 'say', who: 'max', pose: 'happy', text: 'I love this!' },
    { t: 'say', who: 'brad', pose: 'sweat', text: 'So who gets the mug? Not me. I grew.' },
    { t: 'say', who: 'skyler', pose: 'think', text: 'The mug goes to the word "more". It has never known when to stop.' },
    { t: 'say', who: 'ada', pose: 'think', text: '(It was easy to find the rule that Max broke. There was none. The hard part was to say what we wanted.)' },
    { t: 'say', who: 'clarity', text: 'Did you just think that very loudly?' },
    { t: 'say', who: 'ingrid', pose: 'smug', text: 'My strategy memo is done, by the way. Echo barely had to change a word.' },
    { t: 'say', who: 'mika', pose: 'happy', text: 'Mine too! Up to barely!' },
    { t: 'say', who: 'ada', pose: 'think', text: '(That is four memos now. I would like to read them next to each other some day.)' },
    { t: 'narrate', text: 'PuddleBot, of PuddleDB, has invited the duck to a second demo. The duck has asked for the slides.' },
    {
      t: 'end',
      title: 'Not guilty! (With conditions.)',
      text: 'Action items: Put the trial back to 14 days (Max, asked Finance first). Say sorry to 88,000 people, once (Mika). Unmute Clarity (Brad). Follow up (nobody).',
      choices: [
        { id: 'limits', label: 'Give every goal a written limit (Brad and Lena)' },
        { id: 'review', label: 'A person reviews anything that changes a price or emails everyone, whatever it is filed as (Lena)' },
        { id: 'onegoal', label: 'Keep one page, with one goal and a date on it (Clarity)' },
      ],
    },
  ],
};
