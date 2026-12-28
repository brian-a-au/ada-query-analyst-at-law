import type { Case, Touch } from '../../engine/types';
import { cast as everyone, cCast } from '../cast';
import { C_SPOTS, principles } from './c1';

/**
 * Series C, Case 4: The Case of the Email That Closed Every Deal.
 * A Wednesday in May 2028, the Growth War Room. Hunter, Sade and Theo are in the room. Mika carries a cake.
 * Truth: The Weekly Query goes to 18,000 subscribers every Tuesday at 09:00:00 and 14,200 of those issues get a
 * click, a 79% click rate. 11,900 of them are clicked within ten seconds of delivery by LinkGuard/3.1, an email
 * security scanner that enterprise customers' IT runs over every link before a person sees the email; 2,300 are
 * people. Under last touch with a 7-day window, a scanner's click is the last thing before most enterprise
 * sales, so email is credited with 70% of April's revenue. The scanners also clicked Unsubscribe 3,100 times,
 * and nobody was unsubscribed: that page needs a confirm button.
 * Fix: filter scanner clicks before any model sees them. The second half is Hunter's: a weekly newsletter and a
 * 7-day window make email the last touch almost every time (Principle 3 earns its star).
 *
 * The finale's closing checklist reads the action item shipped here: `tensec`, `honeypot` or `opens`.
 */

// Brightwell Freight's April upgrade, card by card. The same cards are in "Brightwell Freight's Journey".
const webinar: Touch = { channel: 'Webinar', icon: '🎥', what: '"Data Quality Live"', when: 'Mar 2', fields: [['Watched', '47 minutes']] };
const search: Touch = { channel: 'Paid search', icon: '🔎', what: 'Ad click', when: 'Apr 12', fields: [['Source', 'utm_source=search'], ['Device', 'laptop']] };
const scanner: Touch = { channel: 'Email', icon: '📧', what: 'The Weekly Query', when: 'Apr 18, 09:00:04', fields: [['Links opened', 'all 9 in 6 seconds'], ['User agent', 'LinkGuard/3.1']] };
const upgrade: Touch = { channel: 'Upgrade', icon: '✅', what: 'Enterprise plan', when: 'Apr 18, 14:30', fields: [['Amount', '$14,400']], kind: 'sale' };

// Mika has the cake all case.
const cast = { ...cCast, mika: everyone.mika_cake! };

export const c4: Case = {
  id: 'email-closed',
  number: 28,
  label: '4',
  season: 'C',
  set: 'warroom',
  title: 'The Case of the Email That Closed Every Deal',
  tagline: 'Seventy percent of revenue came from one newsletter. So did 3,100 unsubscribe clicks. Nobody left.',
  player: 'ada',
  sidekick: 'elliot',
  spots: { ...C_SPOTS, mika: 'witness', sade: 'witness', theo: 'witness' },
  cast,
  evidence: {
    attr: {
      id: 'attr',
      name: 'Attribution Report, April',
      icon: '📈',
      summary: 'New revenue by channel, as the model credited it.',
      detail: 'ATTRIBUTION REPORT · April 2028\nModel: last touch · Lookback window: 7 days\n\nNew revenue by channel\n  Email: 70% ($385,000 of $550,000)\n  Every other channel: 30%',
    },
    send: {
      id: 'send',
      name: 'Newsletter Send Report',
      icon: '📨',
      summary: 'What goes out every Tuesday, and to how many people.',
      detail: 'NEWSLETTER SEND REPORT · The Weekly Query\n\nSent: every Tuesday at 09:00:00\nDelivered: 18,000\nLinks in each issue: 9 (8 articles and Unsubscribe)',
    },
    clicks: {
      id: 'clicks',
      pic: 'click_log',
      name: 'Click Log, last Tuesday',
      icon: '🖱️',
      summary: 'Every click on the last issue, with the time it arrived. Printed for the cake.',
      detail:
        'CLICK LOG · The Weekly Query · last Tuesday\n\nIssues clicked: 14,200 of 18,000 delivered\n\nFirst click within 10 seconds of delivery: 11,900\n  User agent on every one: LinkGuard/3.1\n  Links opened: most of them, often all 9\nFirst click after that: 2,300\n\nUnsubscribe-link clicks: 3,100\n  Every one within 10 seconds of delivery.',
    },
    subs: {
      id: 'subs',
      name: 'Subscriber List, last week',
      icon: '📇',
      summary: "Mika's list, and how it changed last week.",
      detail: 'SUBSCRIBER LIST · The Weekly Query · last week\n\nSubscribed: 18,000\nUnsubscribes: 0\nNew subscribers: 212',
    },
    notes: {
      id: 'notes',
      name: 'Account Notes: Brightwell Freight',
      icon: '🗒️',
      summary: "Sade's notes on her account. She always has notes.",
      detail:
        'ACCOUNT NOTES · Brightwell Freight · kept by Sade\n\nCustomer since: 2027.\nIT: very careful. Every link in every email is checked by their security scanner before a person can see it.\nChampion: reads email after lunch.\nDog: Parcel.',
    },
    journey_bw: {
      id: 'journey_bw',
      name: "Brightwell Freight's Journey",
      icon: '👣',
      summary: "Every touch on record before Brightwell's April upgrade.",
      detail:
        'BRIGHTWELL FREIGHT · April upgrade · every touch on record\n\nMar 2 · Webinar · "Data Quality Live" · watched: 47 minutes\n\nApr 12 · Paid search ad click · utm_source=search · device: laptop\n\nApr 18, 09:00:04 · Email click · The Weekly Query · links opened: all 9 in 6 seconds · user agent: LinkGuard/3.1\n\nApr 18, 14:30 · Upgrade to Enterprise · $14,400',
    },
    poster: principles('poster', [1]),
    poster2: principles('poster2', [1, 3]),
    mug: {
      id: 'mug',
      name: 'The Shame Mug',
      icon: '☕',
      summary: 'Last awarded to a default answer.',
      detail: '"World\'s Okayest PM." Chipped.\nLast awarded to the default on a phone picker. It would have picked itself.',
    },
  },
  startingEvidence: ['attr', 'send', 'poster', 'mug'],
  steps: [
    // The sign reads 22 until Ingrid reaches it, so the case opens away from the wall it hangs on.
    { t: 'scene', spot: 'prosecution' },
    { t: 'narrate', text: 'The Growth War Room, May 2028. Mika Rollout carries in a sheet cake. The icing says 79%.' },
    { t: 'say', who: 'mika', pose: 'happy', text: 'Our newsletter got a 79% click rate, so I had it printed on a cake. Up to 79%!' },
    { t: 'say', who: 'ingrid', pose: 'smug', text: "And under last touch, email closed 70% of April's revenue. Either email is magic, or attribution is broken." },
    { t: 'say', who: 'ingrid', text: 'I do not believe in magic. I believe in fonts.' },
    { t: 'narrate', text: 'Ingrid crosses to the wall. *clack* DAYS SINCE SOMEONE BLAMED ATTRIBUTION: 0.' },
    { t: 'say', who: 'hunter_consult', pose: 'sweat', text: 'It was at 22. It was doing so well.' },
    { t: 'say', who: 'skyler', text: 'Order. Ms. Halvorsen, your proposal?' },
    { t: 'say', who: 'ingrid', pose: 'smug', text: 'Switch the model to first touch. Credit where things begin, not where they end.' },
    { t: 'say', who: 'theo', pose: 'think', text: 'Or I could train a model to decide which touch matters. Technically, it would be learning.' },
    { t: 'say', who: 'elliot', pose: 'think', text: 'Or we could look at the clicks first.' },
    { t: 'say', who: 'ada', pose: 'think', text: '(A 79% click rate. Most newsletters are happy with 3%.)' },

    {
      t: 'cross',
      title: 'Our Readers Love Us',
      witness: 'mika',
      idle: 'The cake is up to three layers.',
      statements: [
        {
          text: 'The Weekly Query goes to 18,000 subscribers every Tuesday.',
          define: {
            word: 'subscribers',
            steps: [{ t: 'say', who: 'mika', pose: 'happy', text: 'Subscribers: fans with an inbox.' }],
          },
          press: [{ t: 'say', who: 'mika', pose: 'happy', text: 'Nine links an issue! Eight articles, and one for unsubscribing, which nobody uses, because they love us.' }],
        },
        {
          text: 'Last week it got 14,200 clicks. That is up to a 79% click rate!',
          tell: {
            word: 'up to',
            steps: [
              { t: 'narrate', text: '(In slow motion: Mika says "up to" a beat before the number, the way she does before every number.)' },
              { t: 'say', who: 'ada', pose: 'think', text: '(A tell: "up to". She is hedging, because she does not know who the clicks are.)' },
            ],
          },
          define: {
            word: 'click rate',
            steps: [{ t: 'say', who: 'mika', pose: 'happy', text: 'Click rate: clicks over subscribers. It is always good news. I have never seen it be bad news.' }],
          },
          press: [
            { t: 'say', who: 'mika', pose: 'happy', text: 'I have the click log! I printed it for the cake.' },
            { t: 'gain', evidence: 'clicks', text: '🖱️ Click Log, last Tuesday added to your Evidence Drive.' },
          ],
        },
        {
          text: "Email closed 70% of April's revenue.",
          press: [{ t: 'say', who: 'ingrid', pose: 'smug', text: '$385,000 of $550,000. I have designed a typeface for the number.' }],
        },
        {
          text: 'And every click is a person reading it.',
          define: {
            word: 'click',
            steps: [{ t: 'say', who: 'mika', text: 'Click: a reader, reading. ...Mostly a reader.' }],
          },
          press: [
            { t: 'say', who: 'mika', pose: 'happy', text: 'They click everything, every link, super fast. They are so engaged!' },
            { t: 'say', who: 'ada', pose: 'think', text: '(Super fast. How fast?)' },
          ],
          contradiction: { evidence: 'clicks' },
          objection: "THOSE AREN'T READERS!",
          onCorrect: [
            { t: 'say', who: 'ada', pose: 'point', text: '11,900 of the 14,200 came within 10 seconds of delivery. Every one has the same user agent: LinkGuard/3.1.' },
            { t: 'say', who: 'ada', text: 'Most of them opened nearly every link, and often all nine, before a person could have opened the email.' },
            { t: 'say', who: 'mika', pose: 'shock', text: 'Nine links in ten seconds? Nobody reads that fast. Not even me.' },
            { t: 'say', who: 'sade', text: 'That is a security scanner. Some companies have one open every link before a person sees the email.' },
            { t: 'say', who: 'theo', pose: 'happy', text: 'I could build a model to detect scanners!' },
            { t: 'say', who: 'elliot', pose: 'think', text: 'Or a rule: ignore clicks in the first ten seconds. It fits on a sticky note.' },
            { t: 'react', emoji: ['🤖', '📧', '🎂'] },
          ],
        },
        {
          text: 'I would like that in my review. In bold.',
          press: [{ t: 'say', who: 'mika', pose: 'sweat', text: 'Up to bold.' }],
        },
      ],
      hints: [
        '79% is a lot of readers. How fast were they reading?',
        'Look at when the clicks arrived, and what clicked them. Press statement 2 if you do not hold the click log yet.',
        'Present the Click Log against statement 4, "every click is a person". Pressing statement 2 hands it over.',
      ],
      wrong: [
        { t: 'say', who: 'mika', pose: 'sweat', text: 'That is not a click. Is it?' },
        { t: 'say', who: 'skyler', text: 'Credibility deducted.' },
      ],
      replies: [
        {
          to: 'send',
          steps: [
            { t: 'say', who: 'mika', pose: 'happy', text: "That is my send report! 18,000 delivered, nine o'clock sharp. I have never been late with an email." },
            { t: 'say', who: 'elliot', pose: 'think', text: 'That is what went out, Ada. It does not say anything about what came back.' },
          ],
        },
        {
          to: 'attr',
          steps: [
            { t: 'say', who: 'theo', pose: 'happy', text: '70%! If I had trained that model, I would be so proud of it.' },
            { t: 'say', who: 'hunter_consult', pose: 'sweat', text: 'It is a very large number. It still does not contradict her.' },
          ],
        },
        {
          to: 'clicks',
          steps: [
            { t: 'say', who: 'mika', pose: 'happy', text: 'My click log! 14,200! Mind the frosting on page two.' },
            { t: 'say', who: 'skyler', pose: 'think', text: 'I see a great many clicks, Ms. Query. I do not see a problem with that sentence.' },
          ],
        },
        {
          to: 'mug',
          steps: [
            { t: 'say', who: 'mika', pose: 'shock', text: 'Is that for me? I already have a cake!' },
            { t: 'say', who: 'skyler', text: 'Nobody gets the mug until somebody proves something.' },
          ],
        },
      ],
    },

    { t: 'say', who: 'ingrid', pose: 'smug', text: 'Fine, some clicks are robots. Our big customers are not. So either email closed them, or the model is broken.' },

    {
      t: 'cross',
      title: 'Then Attribution Is Broken',
      witness: 'ingrid',
      idle: 'I have redesigned the logo twice while you were thinking.',
      statements: [
        {
          text: 'If email did not close those deals, the model is wrong.',
          define: {
            word: 'wrong',
            steps: [{ t: 'say', who: 'ingrid', pose: 'smug', text: 'Wrong: off-brand. With numbers in it.' }],
          },
          press: [{ t: 'say', who: 'hunter_consult', pose: 'sweat', text: 'The model is the rules I wrote in 2022. They are very simple, and that is their whole charm.' }],
        },
        {
          text: 'The last thing before most of those sales is the newsletter. Take Brightwell Freight.',
          press: [
            { t: 'say', who: 'ingrid', pose: 'smug', text: 'They upgraded in April, the same day as the newsletter. Sade?' },
            { t: 'say', who: 'sade', text: 'Brightwell is my account, and I have notes. I always have notes. Their dog is called Parcel.' },
            { t: 'gain', evidence: 'notes', text: '🗒️ Account Notes: Brightwell Freight added to your Evidence Drive.' },
          ],
        },
        {
          text: 'Our biggest customers clicked that email themselves, the morning they bought.',
          define: {
            word: 'themselves',
            steps: [{ t: 'say', who: 'ingrid', pose: 'smug', text: 'Themselves: a human hand, a nice mouse, and a moment of brand love.' }],
          },
          press: [
            { t: 'say', who: 'ingrid', text: 'A click is a decision. Nobody clicks by accident at nine in the morning.' },
            { t: 'say', who: 'ada', pose: 'think', text: '(Nine in the morning, the second the email lands. Who is that quick?)' },
          ],
          contradiction: { evidence: 'notes' },
          bonus: {
            answer: { evidence: 'clicks' },
            steps: [
              { t: 'say', who: 'ada', pose: 'point', text: 'Most clicks on that newsletter come from LinkGuard. LinkGuard does not have hands.' },
              { t: 'say', who: 'ingrid', pose: 'smug', text: 'Most clicks, last Tuesday. I said our biggest customers, the morning they bought. Show me one who did not.' },
            ],
          },
          objection: 'THEIR IT CLICKED IT!',
          onCorrect: [
            { t: 'say', who: 'ada', pose: 'point', text: "Sade's notes: Brightwell's scanner checks every link before a person can see the email. Their champion reads email after lunch." },
            { t: 'say', who: 'sade', pose: 'happy', text: 'It is true. She reads it with a sandwich.' },
            { t: 'say', who: 'ingrid', text: 'Then we switch to first touch, and the problem goes away.' },
            { t: 'say', who: 'elliot', pose: 'think', text: "The scanner's clicks would still be in every report. Fix the input, not the model." },
            { t: 'react', emoji: ['🥪', '🛡️', '👀'] },
          ],
        },
        {
          text: 'Last touch gives the sale to the last thing that happened. Those are your rules, not mine.',
          define: {
            word: 'Last touch',
            steps: [{ t: 'say', who: 'hunter_consult', pose: 'happy', text: 'Last touch: the last thing that happened inside the window. Seven days.' }],
          },
          press: [{ t: 'say', who: 'ingrid', text: 'And the last thing is nearly always the newsletter. I find that suspicious: it is always there.' }],
        },
        {
          text: 'The scanners cannot have unsubscribed anyone, can they?',
          press: [
            { t: 'say', who: 'ingrid', text: "Because if they did, Mika's list would be shrinking." },
            { t: 'say', who: 'mika', pose: 'happy', text: 'It is growing! I will fetch the list.' },
          ],
          replies: [
            {
              to: 'clicks',
              steps: [
                { t: 'say', who: 'ingrid', pose: 'think', text: '3,100 clicks on Unsubscribe. Alarming. But I asked whether anybody was really unsubscribed.' },
                { t: 'say', who: 'elliot', pose: 'think', text: 'A click on the link is one thing, Ada. What the link did is another, and that log only has the clicks.' },
              ],
            },
          ],
        },
      ],
      hints: [
        "Ingrid says the customers clicked themselves. Someone in the room knows Brightwell's IT.",
        "Press statement 2 for Sade's account notes.",
        "Present Sade's account notes against statement 3, \"clicked that email themselves\". Pressing statement 2 hands them over.",
      ],
      wrong: [
        { t: 'say', who: 'ingrid', pose: 'smug', text: 'That is not even kerned.' },
        { t: 'say', who: 'skyler', text: 'Credibility deducted.' },
      ],
      replies: [
        {
          to: 'attr',
          steps: [
            { t: 'say', who: 'ingrid', pose: 'smug', text: '70% for email. That page is my whole complaint, with a date on it.' },
            { t: 'say', who: 'skyler', text: 'Credibility deducted.' },
          ],
        },
        {
          to: 'clicks',
          steps: [
            { t: 'say', who: 'ingrid', pose: 'smug', text: 'That is one Tuesday, and everybody at once. I am talking about April, and who paid us.' },
          ],
        },
        {
          to: 'send',
          steps: [
            { t: 'say', who: 'ingrid', pose: 'happy', text: 'Every Tuesday at nine. We are punctual. It is part of the brand.' },
            { t: 'say', who: 'hunter_consult', pose: 'think', text: 'That is a schedule. I like a schedule. It does not argue with her.' },
          ],
        },
        {
          to: 'notes',
          steps: [
            { t: 'say', who: 'sade', text: 'Those are my notes, and every word is true. I do not see one that argues with her there.' },
            { t: 'say', who: 'ingrid', pose: 'smug', text: 'I accept the dog. I do not accept the objection.' },
          ],
        },
      ],
    },

    { t: 'say', who: 'skyler', pose: 'think', text: 'Ms. Halvorsen asked a fair question. Did the scanners unsubscribe anyone?' },
    { t: 'say', who: 'mika', pose: 'happy', text: 'Nobody has! The list is growing. Here it is.' },
    { t: 'gain', evidence: 'subs', text: '📇 Subscriber List, last week added to your Evidence Drive.' },
    {
      t: 'reconcile',
      who: 'skyler',
      prompt: 'If a click were a person, a click on Unsubscribe would be an unsubscribe. Find the two numbers that should agree, and do not.',
      docs: [{ evidence: 'clicks' }, { evidence: 'subs' }],
      answer: ['3,100', '0'],
      objection: 'NOBODY LEFT!',
      onCorrect: [
        { t: 'say', who: 'ada', pose: 'point', text: 'The Unsubscribe link was clicked 3,100 times. Unsubscribes: zero.' },
        { t: 'say', who: 'mika', pose: 'shock', text: 'They tried to leave 3,100 times and could not?' },
        { t: 'say', who: 'sade', text: 'Our unsubscribe page asks for a confirm button. Scanners do not press buttons, and people do.' },
        { t: 'say', who: 'mika', pose: 'happy', text: 'So nobody left! I love that for us.' },
      ],
      hints: [
        'One link in every issue does something you can count. Did it do it?',
        'Compare the clicks on the Unsubscribe link with the unsubscribes.',
        'Tap 3,100 in the Click Log and 0 in the Subscriber List.',
      ],
      wrong: [
        { t: 'say', who: 'elliot', pose: 'think', text: 'Those two are not meant to agree. Find the clicks on one link, and the count of what that link does.' },
        { t: 'say', who: 'skyler', text: 'Credibility deducted.' },
      ],
    },

    { t: 'say', who: 'skyler', text: "Ms. Query. Show the court one real customer's path. Where does the model go wrong?" },
    { t: 'say', who: 'elliot', text: "Brightwell's April upgrade, every touch on record. It is in your drive." },
    { t: 'gain', evidence: 'journey_bw', text: "👣 Brightwell Freight's Journey added to your Evidence Drive." },
    {
      t: 'journey',
      who: 'elliot',
      prompt: "Brightwell Freight upgraded on April 18, and last touch gave the sale to email. Tap the touch that should not count.",
      title: 'Brightwell Freight',
      touches: [webinar, search, scanner, upgrade],
      answer: 2,
      expect: 'a touch no person made',
      caught: 'Not a person',
      fixed: [webinar, search, upgrade],
      fixedNote: 'With the scanner filtered out, three models give three answers: the webinar, the ad, or half each.',
      objection: 'NOT A PERSON!',
      onCorrect: [
        { t: 'say', who: 'ada', pose: 'point', text: '09:00:04. Four seconds after delivery, all nine links in six seconds. That is LinkGuard, not a person.' },
        { t: 'say', who: 'ada', text: "Brightwell's champion read the newsletter after lunch. By then the deal was already moving." },
        {
          t: 'picture', caption: 'Our most loyal reader. It has never read a word.', focus: 8, to: 70,
          alt: "A big steel robot in a guard's cap works through a mountain of mail with six arms and presses a finger on every letter. It reads none of them. The customer eats a sandwich in the corner. Mika has brought it a cake. Sade points a thumb at the robot.",
        },
        
        { t: 'say', who: 'elliot', pose: 'smug', text: 'Three honest models, three answers. None of them could have fixed a click that no person made.' },
      ],
      hints: [
        'One of these touches happened faster than any person could manage.',
        'Look at the times and the user agents.',
        'Tap card 3, the email click at 09:00:04, and strike it.',
      ],
      wrong: [
        { t: 'say', who: 'ingrid', pose: 'smug', text: 'That one is a real customer. I sent them a tote bag.' },
        { t: 'say', who: 'skyler', text: 'Credibility deducted.' },
      ],
    },

    { t: 'say', who: 'hunter_consult', text: "There is a second half. The newsletter goes out every 7 days, and the model's window is 7 days." },
    { t: 'say', who: 'hunter_consult', pose: 'sweat', text: 'So for anyone who really reads it every week, email is always the last thing that happened.' },
    { t: 'say', who: 'hunter_consult', pose: 'happy', text: 'Principle 3 on my poster: fit the windows to how people really buy.' },
    { t: 'narrate', text: 'Hunter peels a gold star off the sheet and sticks it beside the third line of the poster. Nobody looks up from the cake.' },
    { t: 'update', from: 'poster', to: 'poster2', text: "⭐ Hunter's First Principles updated: Principle 3 has a gold star." },
    { t: 'say', who: 'skyler', pose: 'happy', text: 'The model is NOT GUILTY. So is the newsletter: it is very popular with robots.' },
    { t: 'say', who: 'mika', pose: 'happy', text: 'With the scanners filtered it is still a 12.8% click rate. That is up to great!' },
    { t: 'say', who: 'ada', pose: 'happy', text: "And email's share of April drops from 70% to 18%. Still real, just not magic." },
    { t: 'say', who: 'ingrid', text: 'Fine, I will keep last touch. I am changing its font.' },
    { t: 'say', who: 'sade', pose: 'happy', text: 'I nominate LinkGuard for the mug. It has read every newsletter we have ever sent.' },
    { t: 'say', who: 'skyler', text: 'Granted. It will click on it within ten seconds.' },
    { t: 'say', who: 'elliot', pose: 'think', text: 'One note before the action items: opens are worse than clicks. Phones open emails on their own now.' },
    {
      t: 'end',
      title: 'Not guilty! (Clicked by a robot.)',
      text: 'Action items: Filter scanner clicks (Elliot). Check the window against the buying cycle (Hunter). Eat the cake (everyone).',
      choices: [
        { id: 'tensec', label: 'Ignore clicks in the first 10 seconds after delivery (Elliot)' },
        { id: 'honeypot', label: 'Add a hidden link only scanners click, and drop any session that touches it (Theo)' },
        { id: 'opens', label: 'Report opens instead of clicks (Mika)' },
      ],
    },
  ],
};
