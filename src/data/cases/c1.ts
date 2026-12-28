import type { Case, Evidence, Spot, Touch } from '../../engine/types';
import { cCast as cast } from '../cast';

/**
 * Series C, Case 1: The Case of the Direct Traffic Boom.
 * February 2028, the Growth War Room. Hunter is back in person, as a consultant hired to "fix attribution".
 * Truth: paid social signups fall from 1,240 to 310 the week a new landing page launches, and direct rises by
 * the same 930. The page's short link, /go, redirects to /signup without keeping the query string, so tagged ad
 * clicks arrive with no tags and the rules file them as direct. The model credited exactly what it was given.
 * Fix: keep the query string on every redirect, and test clicks against tagged sessions every week.
 *
 * Later Series C cases lean on this one: the change log, Hunter's poster (Principle 1 earns its star here) and
 * the action item shipped at the verdict, which the finale's closing checklist reads by its id.
 */

/** Where people stand in the War Room, all season. Whoever blames the model stands at the prosecution's desk. */
export const C_SPOTS: Record<string, Spot> = { skyler: 'judge', ingrid: 'prosecution', brad: 'prosecution', elliot: 'cocounsel', hunter_consult: 'witness' };

// One visitor, card by card. The same cards are in "One Visitor, Followed", so every field can be checked.
const email: Touch = { channel: 'Email', icon: '📧', what: 'Newsletter click', when: 'Feb 3, 08:02', fields: [['Lands on', '/blog?utm_source=email'], ['Source', 'email']] };
const adClick: Touch = { channel: 'Ad platform', icon: '📣', what: 'Paid social ad click', when: 'Feb 9, 14:31:07', fields: [['Sent to', '/go?utm_source=paid_social']], kind: 'step' };
const redirect: Touch = { channel: 'Redirect', icon: '↪️', what: '/go to /signup', when: 'Feb 9, 14:31:07', fields: [['Status', '301'], ['Query string', 'dropped']], kind: 'step' };
const landing: Touch = { channel: 'Direct', icon: '🚪', what: 'Lands on /signup', when: 'Feb 9, 14:31:08', fields: [['Source', 'none (direct)']] };
const landingTagged: Touch = { channel: 'Paid social', icon: '📣', what: 'Lands on /signup', when: 'Feb 9, 14:31:08', fields: [['Source', 'paid_social']] };
const signup: Touch = { channel: 'Signup', icon: '✅', what: 'New account', when: 'Feb 9, 14:36', fields: [['Visitor', '7f3a']], kind: 'sale' };

const PRINCIPLES =
  'ATTRIBUTION FIRST PRINCIPLES\n(H., 2022. In marker.)\n\n1. Know the whole journey before you credit any of it.\n2. Use a method you can explain to Skyler in one sentence.\n3. Fit the windows to how people really buy.\n4. Prove it with a holdout.\n5. Only then, advance to mix models and algorithms.';

/** What each gold star on the poster is for, by principle. A case adds its line here when it awards the star. */
const STARS: Record<number, string> = {
  1: 'Every touch was there, except the ones the redirect ate.',
  2: "Skyler explained the agency's slide in one sentence: four companies took credit for one sale.",
  3: 'A weekly newsletter and a 7-day window: email was always going to be the last thing that happened.',
  4: 'Ingrid ran a holdout. The answer was on day 42, where the plan said it would be.',
  5: 'Hunch skipped to the algorithm. Everyone else did the first four, and then fed it the right inputs.',
};

/**
 * Hunter's poster as an evidence item, with gold stars on the principles proved so far. Each Series C case starts
 * with the copy the last one left: Case 1 earns Principle 1, Case 4 Principle 3.
 */
export function principles(id: string, stars: number[]): Evidence {
  const count = ['No', 'One', 'Two', 'Three', 'Four', 'Five'][stars.length]!;
  return {
    id,
    name: "Hunter's First Principles",
    icon: '📌',
    pic: 'first_principles',
    summary: `Five lines in marker, taped to the War Room wall. ${stars.length ? `${count} gold star${stars.length > 1 ? 's' : ''}.` : 'Nobody has read it.'}`,
    detail: `${PRINCIPLES}\n\nGold stars: ${stars.length ? stars.map((n) => `★ Principle ${n}. ${STARS[n]}`).join('\n') : 'none yet.'}`,
  };
}

export const c1: Case = {
  id: 'direct-traffic',
  number: 25,
  label: '1',
  season: 'C',
  set: 'warroom',
  title: 'The Case of the Direct Traffic Boom',
  tagline: 'Paid social lost 930 signups. Direct found 930. Nobody has introduced them.',
  player: 'ada',
  sidekick: 'elliot',
  spots: C_SPOTS,
  cast,
  evidence: {
    signups: {
      id: 'signups',
      name: 'Weekly Signups Report',
      icon: '📊',
      summary: 'Signups by channel, two weeks, as the model credited them.',
      detail:
        'WEEKLY SIGNUPS · by channel · last-touch model\n\nWeek of Jan 31\n  Paid social 1,240 · Direct 900 · Other channels 1,420\n  Total 3,560\n\nWeek of Feb 7 (launch week)\n  Paid social 310 · Direct 1,830 · Other channels 1,420\n  Total 3,560',
    },
    adplatform: {
      id: 'adplatform',
      name: 'Ad Platform Report',
      icon: '📣',
      summary: 'What the ad platform says it sold us: spend and clicks.',
      detail:
        'AD PLATFORM REPORT · paid social campaigns\n\nWeek of Jan 31\n  Spend $48,000 · Clicks 21,150\n\nWeek of Feb 7\n  Spend $48,000 · Clicks 21,400\n\nAd destination until Feb 7: /signup-today?utm_source=paid_social\nAd destination from Feb 7: /go?utm_source=paid_social\n\nThe platform counts a click when the ad is clicked. What happens after that is on our side.',
    },
    launch: {
      id: 'launch',
      name: 'Landing Page Launch Note',
      icon: '🚀',
      summary: "Ingrid's launch post. Shorter URL, cleaner look.",
      detail:
        '#launches · Ingrid Halvorsen · Feb 7, 09:20\n\n"The new landing page is LIVE. Shorter URL, cleaner look! Every ad now points to /go. Two letters after the slash. You are welcome."\n\n14 reactions. One of them is a duck.',
    },
    sessions: {
      id: 'sessions',
      name: 'Session Log',
      icon: '🧾',
      summary: 'Visits to the site by source, same two weeks.',
      detail:
        'SESSION LOG · sessions by source\n\nWeek of Jan 31\n  Tagged paid social 20,800 · No tags (direct) 15,000 · Other tagged 23,500\n  Total 59,300\n\nWeek of Feb 7\n  Tagged paid social 5,300 · No tags (direct) 30,500 · Other tagged 23,500\n  Total 59,300\n\nAbout 6% of sessions end in a signup. Every source, both weeks.',
    },
    redirect: {
      id: 'redirect',
      pic: 'redirect_config',
      name: 'Redirect Config',
      icon: '↪️',
      summary: 'The settings behind the new short link.',
      detail: 'REDIRECT CONFIG · landing page v2\n\nFrom: /go\nTo: /signup\nStatus: 301 (moved permanently)\nKeep query string: off (default)\nLive: Feb 7, 09:14\nRequested by: Marketing. "Shorter URL."',
    },
    changelog: {
      id: 'changelog',
      name: 'Attribution Rules Change Log',
      icon: '📜',
      summary: 'Every edit ever made to the attribution rules. It is short.',
      detail: 'ATTRIBUTION RULES · change log\n\nMarch 2022 · H. · "Initial rules. Last touch wins. A tagged visit goes to its tag. No tags: direct."\n\nLast change: March 2022, by Hunter.\nChanges since: 0.',
    },
    directdef: {
      id: 'directdef',
      name: 'Hunter\'s Definition of "Direct"',
      icon: '📖',
      summary: 'What the rules mean by direct, in the words of the man who wrote them.',
      detail: 'DIRECT (n.), per Hunter, under oath, February 2028:\n\n"Any visit with no tags."\n\nNot in the definition: typing, names, hands, love.',
    },
    clickpath: {
      id: 'clickpath',
      name: 'One Visitor, Followed',
      icon: '👣',
      summary: 'Every record of visitor 7f3a, from three systems, in order.',
      detail:
        'ONE VISITOR, FOLLOWED · visitor 7f3a · pulled by Elliot\n\nFeb 3, 08:02 · Session log · lands on /blog?utm_source=email · source: email\n\nFeb 9, 14:31:07 · Ad platform · paid social ad click · sent to /go?utm_source=paid_social\n\nFeb 9, 14:31:07 · Web server · /go to /signup · status 301 · query string: dropped\n\nFeb 9, 14:31:08 · Session log · lands on /signup · source: none (direct)\n\nFeb 9, 14:36 · Signup · credited by last touch to: direct',
    },
    poster0: principles('poster0', []),
    poster: principles('poster', [1]),
    mug: {
      id: 'mug',
      name: 'The Shame Mug',
      icon: '☕',
      summary: 'It moved to the War Room with everything else.',
      detail: '"World\'s Okayest PM." Chipped.\nOn the shelf under the sign. Nobody is holding it. Everybody is looking at it.',
    },
  },
  startingEvidence: ['signups', 'adplatform', 'launch', 'mug'],
  steps: [
    // Cold open: the closing party, where Pre-Seed was told.
    { t: 'scene', spot: 'overview', set: 'party' },
    { t: 'narrate', text: 'The Series B closing party, January 2028. The stories are over. There is still cake.' },
    { t: 'say', who: 'skyler', pose: 'happy', text: 'Hunter. Everyone tells me attribution is broken, so come back and fix it.' },
    { t: 'say', who: 'hunter', pose: 'think', text: 'Attribution is not broken. I wrote it.' },
    { t: 'say', who: 'skyler', pose: 'smug', text: 'Then it will be quick. Consultant, Tuesday to Thursday.' },
    { t: 'say', who: 'hunter', pose: 'sweat', text: 'I bill in alpaca feed.' },
    { t: 'say', who: 'skyler', pose: 'happy', text: 'Done. Have some cake.' },
    { t: 'narrate', text: 'Three weeks later.' },

    { t: 'scene', spot: 'overview', set: 'warroom' },
    { t: 'narrate', text: 'The Growth War Room. February 2028. Glass walls, a wall of dashboards, and one new sign with a flip counter.' },
    { t: 'narrate', text: 'The sign reads: DAYS SINCE SOMEONE BLAMED ATTRIBUTION: 0. Across the room, a man in a navy blazer is taping up a poster.' },
    { t: 'say', who: 'skyler', pose: 'happy', text: 'I had the sign made for the consultant\'s first day. It starts counting tomorrow.' },
    { t: 'say', who: 'brad', pose: 'happy', text: 'You must be new! Brad Upward, VP of Growth and AI.' },
    { t: 'say', who: 'brad', pose: 'think', text: 'We had a data guy once, with a big beard. He lives with alpacas now.' },
    { t: 'say', who: 'hunter_consult', pose: 'sweat', text: 'Brad. It is me.' },
    { t: 'say', who: 'skyler', pose: 'think', text: 'Are you the consultant\'s assistant? We are expecting a man with a beard.' },
    { t: 'say', who: 'hunter_consult', pose: 'sweat', text: 'I shaved for the job. The alpacas do not recognize me either.' },
    { t: 'say', who: 'hunter_consult', pose: 'smug', text: 'And I brought something for the wall. My 2022 principles. Five of them, in marker.' },
    { t: 'narrate', text: 'The poster says ATTRIBUTION FIRST PRINCIPLES. Nobody reads it.' },
    { t: 'gain', evidence: 'poster0', text: "📌 Hunter's First Principles added to your Evidence Drive." },
    { t: 'say', who: 'ingrid', pose: 'shock', text: 'Paid social fell off a cliff, the week of my launch. The model is broken!' },
    { t: 'narrate', text: 'Ingrid crosses to the wall and resets the counter. *clack* It was already at 0. It is now at 0 on purpose.' },
    { t: 'say', who: 'hunter_consult', pose: 'shock', text: 'I have been here four minutes.' },
    { t: 'say', who: 'skyler', text: 'Order. Ms. Halvorsen: why is this number down, and who are you blaming?' },
    { t: 'say', who: 'ingrid', pose: 'smug', text: 'Attribution. Same spend, same ads, a quarter of the signups: the model lost my customers.' },
    { t: 'narrate', text: 'On the defense desk sits a monitor with a name badge: LAST TOUCH. The attribution model has no lawyer.' },
    { t: 'say', who: 'ada', pose: 'think', text: '(It has one now. A model cannot lose a customer. It can only be told the wrong thing about one.)' },
    { t: 'say', who: 'elliot', pose: 'think', text: 'For the class: when a model says something strange, do not ask what it did. Ask what it was told.' },

    {
      t: 'cross',
      title: 'Paid Social Collapsed',
      witness: 'ingrid',
      idle: 'While you think, I am redesigning that sign. The zero needs more air around it.',
      statements: [
        {
          text: 'We spent the same $48,000 on paid social both weeks.',
          define: {
            word: 'spent',
            steps: [{ t: 'say', who: 'ingrid', pose: 'smug', text: 'Spent: invested, in a font the CFO can read.' }],
          },
          press: [
            { t: 'say', who: 'ingrid', text: 'Same budget, same ads, same audience. The only new thing that week was my landing page, and it is gorgeous.' },
            { t: 'say', who: 'ada', pose: 'think', text: '(One new thing that week. Noted.)' },
          ],
        },
        {
          text: 'The ad platform says our clicks held steady. The brand did its job.',
          define: {
            word: 'steady',
            steps: [{ t: 'say', who: 'ingrid', pose: 'happy', text: 'Steady: 21,150 clicks, then 21,400. In the deck, a rise of 1% is called momentum.' }],
          },
          tell: {
            word: 'brand',
            steps: [
              { t: 'narrate', text: '(In slow motion: as Ingrid says "brand", two fingers pinch the air and nudge an invisible letter a hair to the left.)' },
              { t: 'say', who: 'ada', pose: 'think', text: '(A tell: she kerns the word as she says it. She is sure of the brand, and has not looked past the click.)' },
              { t: 'say', who: 'elliot', pose: 'smug', text: 'The spacing was fine before, for the record.' },
            ],
          },
          press: [
            { t: 'say', who: 'ingrid', text: 'People saw the ads and clicked the ads. Whatever happened next happened inside your model.' },
            { t: 'say', who: 'ada', pose: 'think', text: '(Something happened after the click. On that much we agree.)' },
          ],
        },
        {
          text: 'But the model gave paid social 310 signups, down from 1,240.',
          define: {
            word: 'gave',
            steps: [{ t: 'say', who: 'ingrid', pose: 'think', text: 'Gave: the model hands out credit like a waiter with one plate. Paid social did not get the plate.' }],
          },
          press: [
            { t: 'say', who: 'ingrid', pose: 'sweat', text: 'From 1,240 to 310. I have to say that number to the board, out loud.' },
            { t: 'say', who: 'ada', pose: 'think', text: '(Down 930. That is one channel. What did the others do?)' },
          ],
        },
        {
          text: 'So we lost 930 customers the week the model broke.',
          define: {
            word: 'broke',
            steps: [{ t: 'say', who: 'ingrid', pose: 'smug', text: 'Broke: it gave me a number I did not like. Same as the last time it broke.' }],
          },
          press: [
            { t: 'say', who: 'ingrid', pose: 'point', text: 'Nine hundred and thirty people, gone. They clicked, and then the model could not find them.' },
            { t: 'say', who: 'ada', pose: 'think', text: '(Gone from paid social is one claim. Gone from the company is another, and one report covers both.)' },
          ],
          contradiction: { evidence: 'signups' },
          onCorrect: [
            { t: 'say', who: 'ada', pose: 'point', text: 'The Weekly Signups Report. Total signups the week before: 3,560. Launch week: 3,560.' },
            { t: 'say', who: 'ada', text: 'Paid social fell by 930 and direct rose by 930. Nobody was lost: they were filed under another name.' },
            { t: 'say', who: 'ingrid', pose: 'shock', text: 'Then the model MOVED them to direct. Which is broken!' },
            { t: 'say', who: 'skyler', pose: 'think', text: 'So it is the model either way. Efficient.' },
            { t: 'react', emoji: ['🧮', '👀', '🦆'] },
          ],
        },
        {
          text: 'And direct is up! Direct is people who type our name. That is brand love!',
          define: {
            word: 'brand love',
            steps: [
              { t: 'say', who: 'ingrid', pose: 'happy', text: 'Brand love: when a customer types our name with their own hands. All nine letters.' },
              { t: 'say', who: 'brad', pose: 'think', text: 'There are nine?' },
            ],
          },
          press: [
            { t: 'say', who: 'ingrid', pose: 'happy', text: 'Direct more than doubled in a week. I am putting it on a billboard.' },
            { t: 'say', who: 'skyler', pose: 'sweat', text: 'No more billboards.' },
          ],
        },
      ],
      hints: [
        'She says customers were lost. Before you ask who lost them, count whether anyone is missing.',
        'One report adds up every channel, for both weeks. Compare the two totals.',
        'Present the Weekly Signups Report against statement 4, "we lost 930 customers".',
      ],
      wrong: [
        { t: 'say', who: 'ingrid', pose: 'smug', text: 'That does not bring back my customers. And the margins on it are uneven.' },
        { t: 'say', who: 'skyler', text: 'Credibility deducted.' },
      ],
      replies: [
        {
          to: 'adplatform',
          steps: [
            { t: 'say', who: 'ingrid', pose: 'happy', text: '21,400 clicks. My ads did their job. I would frame that page.' },
            { t: 'say', who: 'skyler', pose: 'think', text: 'That counts clicks, Ms. Query. It stops counting at our front door.' },
          ],
        },
        {
          to: 'launch',
          steps: [
            { t: 'say', who: 'ingrid', pose: 'smug', text: 'My launch post! Fourteen reactions. One was a duck, and I have chosen to take it as praise.' },
            { t: 'say', who: 'elliot', pose: 'think', text: 'It says a page went live, Ada. There is not a single customer in it.' },
          ],
        },
        {
          to: 'signups',
          steps: [
            { t: 'say', who: 'ingrid', pose: 'sweat', text: '310. I know. I have looked at it all morning, and it has not improved.' },
            { t: 'say', who: 'skyler', text: 'Nothing on that page argues with what she just said.' },
          ],
        },
        {
          to: 'poster0',
          steps: [
            { t: 'say', who: 'ingrid', pose: 'shock', text: 'Is that marker? On a wall I have to look at?' },
            { t: 'say', who: 'hunter_consult', pose: 'sweat', text: 'It is about giving credit. It is from 2022, so it has not heard about this week.' },
          ],
        },
      ],
    },

    { t: 'say', who: 'skyler', text: 'If the model moved them, somebody can explain the model. Who wrote it?' },
    { t: 'say', who: 'hunter_consult', pose: 'smug', text: 'I did. March 2022. It is my best work, and I brought the paperwork.' },
    { t: 'gain', evidence: 'changelog', text: '📜 Attribution Rules Change Log added to your Evidence Drive.' },
    { t: 'say', who: 'elliot', pose: 'think', text: 'While that was going on I pulled two things. The session log, and the settings behind the new page.' },
    { t: 'gain', evidence: 'sessions', text: '🧾 Session Log added to your Evidence Drive.' },
    { t: 'gain', evidence: 'redirect', text: '↪️ Redirect Config added to your Evidence Drive.' },
    { t: 'say', who: 'ada', pose: 'think', text: '(Hunter is here to defend the rules. So am I. But one of his answers is going to be wrong anyway.)' },

    {
      t: 'cross',
      title: 'The Rules Haven\'t Changed',
      witness: 'hunter_consult',
      idle: 'Take your time. I am on the clock. The clock is a bag of alpaca feed.',
      statements: [
        {
          text: 'I wrote the attribution rules in March 2022. They are my best work.',
          define: {
            word: 'best work',
            steps: [{ t: 'say', who: 'hunter_consult', pose: 'happy', text: 'Best work: it ran for six years and nobody asked me one question about it. Until this morning.' }],
          },
          press: [
            { t: 'say', who: 'hunter_consult', text: 'Four rules and a tiebreak. They would fit on a napkin, and I have fitted worse on one.' },
            { t: 'say', who: 'elliot', pose: 'smug', text: 'I have seen the napkin. This is better.' },
          ],
        },
        {
          text: 'Nobody has touched them since. Check the change log.',
          define: {
            word: 'touched',
            steps: [{ t: 'say', who: 'hunter_consult', pose: 'think', text: 'Touched: edited. Looking does not count, and nobody has looked either.' }],
          },
          press: [
            { t: 'say', who: 'ada', pose: 'think', text: 'The change log: "Last change: March 2022, by Hunter. Changes since: 0." That part is true.' },
            { t: 'say', who: 'ingrid', pose: 'point', text: 'Six years without an update? My phone updates more than that on the way to work.' },
            { t: 'say', who: 'hunter_consult', pose: 'smug', text: 'Your phone needed it.' },
          ],
        },
        {
          text: 'A visit tagged utm_source=paid_social goes to paid social.',
          define: {
            word: 'tagged',
            steps: [{ t: 'say', who: 'hunter_consult', text: 'Tagged: the link carries a note saying who sent the visitor. Lose the note, and a stranger walks in.' }],
          },
          press: [
            { t: 'say', who: 'hunter_consult', text: 'The tag rides in on the address, after the question mark. The model reads whatever arrives.' },
            { t: 'say', who: 'ada', pose: 'think', text: '(Whatever arrives. So the question is what arrived.)' },
          ],
        },
        {
          text: 'A visit with no tags goes to direct.',
          pressShout: 'DEFINE DIRECT!',
          define: {
            word: 'direct',
            steps: [
              { t: 'say', who: 'hunter_consult', text: 'Direct: any visit with no tags. That is the whole rule.' },
              { t: 'say', who: 'ada', pose: 'think', text: '(Any visit with no tags. It says nothing about typing a name. It only says the note is missing.)' },
              { t: 'gain', evidence: 'directdef', text: '📖 Hunter\'s Definition of "Direct" added to your Evidence Drive.' },
            ],
          },
          press: [
            { t: 'say', who: 'hunter_consult', text: 'No tags, no sender. The rules have to put the visit somewhere, so it goes in direct.' },
            { t: 'say', who: 'ada', pose: 'think', text: '(Direct is where a visit goes when nobody knows. I should get him to say exactly what the word means.)' },
          ],
        },
        {
          text: 'So 930 more people typed our name by hand this week. The rules only report it.',
          define: {
            word: 'by hand',
            steps: [{ t: 'say', who: 'hunter_consult', pose: 'think', text: 'By hand: no link, no ad, no bookmark. Fingers. It is how I order feed.' }],
          },
          press: [
            { t: 'say', who: 'hunter_consult', pose: 'sweat', text: 'It does sound like a lot of typing. But the rules have not changed, so the people must have.' },
            { t: 'say', who: 'ada', pose: 'think', text: '(Did the people change, or did something change on the way to the rules? The session log counts both kinds of visit.)' },
          ],
          contradiction: { evidence: 'sessions' },
          also: [{ evidence: 'directdef' }, { evidence: 'signups' }],
          bonus: {
            answer: { evidence: 'redirect' },
            steps: [
              { t: 'say', who: 'ada', pose: 'point', text: 'This went live on February 7. So did your 930 extra typists. I do not think they are typists.' },
              { t: 'say', who: 'hunter_consult', pose: 'think', text: 'A redirect is not a person typing, I grant you. Show me the visits moving, and then I will panic.' },
            ],
          },
          onCorrect: [
            { t: 'say', who: 'ada', pose: 'point', text: 'Direct does not mean typed. By your own rule it means no tags, and that is all the model knows.' },
            { t: 'say', who: 'ada', text: 'And the Session Log: sessions tagged paid social fell by 15,500, and sessions with no tags rose by 15,500. Same week.' },
            { t: 'say', who: 'hunter_consult', pose: 'shock', text: 'The same 15,500? Nobody types that consistently.' },
            { t: 'say', who: 'hunter_consult', pose: 'think', text: 'But my rules do not remove tags. A tag comes in, a channel goes out.' },
            { t: 'say', who: 'ingrid', pose: 'smug', text: 'Or the ads stopped working, and your model is covering for them.' },
            { t: 'react', emoji: ['🏷️', '😮', '🦆'] },
          ],
        },
      ],
      hints: [
        'Hunter is honest about his rules. Listen for the statement where he stops describing rules and starts guessing about people.',
        'He says 930 more people typed the name. One log counts visits with tags and visits without, for both weeks.',
        'Present the Session Log against statement 5, "930 more people typed our name by hand".',
      ],
      wrong: [
        { t: 'say', who: 'hunter_consult', pose: 'think', text: 'That is not in the rules. I would know. There are four of them.' },
        { t: 'say', who: 'skyler', text: 'Credibility deducted.' },
      ],
      replies: [
        {
          to: 'changelog',
          steps: [
            { t: 'say', who: 'hunter_consult', pose: 'happy', text: 'Read it out again. Slowly. Especially the zero.' },
            { t: 'say', who: 'elliot', pose: 'smug', text: 'It has one entry, Ada, and he agrees with all of it.' },
          ],
        },
        {
          to: 'adplatform',
          steps: [
            { t: 'say', who: 'hunter_consult', pose: 'think', text: 'Those are clicks on an ad. My rules wake up when somebody lands on the site, and not one second sooner.' },
          ],
        },
        {
          to: 'redirect',
          steps: [
            { t: 'say', who: 'hunter_consult', pose: 'think', text: 'Those are settings for a link. I wrote rules for visits. That link and I have never met.' },
            { t: 'say', who: 'skyler', text: 'Credibility deducted.' },
          ],
        },
        {
          to: 'launch',
          steps: [
            { t: 'say', who: 'ingrid', pose: 'happy', text: 'My launch post! It says nothing about his rules, but do read it out loud.' },
          ],
        },
      ],
    },

    { t: 'say', who: 'skyler', pose: 'think', text: 'Ms. Halvorsen has a point. Did the ads work or not? Somebody counted the clicks, and somebody counted the visits.' },
    {
      t: 'reconcile',
      who: 'skyler',
      prompt: 'Launch week. One number in each document should be close to the other, and is not.',
      docs: [{ evidence: 'adplatform' }, { evidence: 'sessions' }],
      answer: ['21,400', '5,300'],
      objection: 'THE CLICKS ARRIVED!',
      onCorrect: [
        { t: 'say', who: 'ada', pose: 'point', text: 'Launch week, the ad platform counted 21,400 clicks. We counted 5,300 sessions tagged paid social.' },
        { t: 'say', who: 'ada', text: 'The week before: 21,150 clicks and 20,800 tagged sessions. That is what normal looks like.' },
        { t: 'say', who: 'elliot', pose: 'smug', text: 'The ads worked. The clicks happened. About sixteen thousand of them reached us without their tags.' },
        { t: 'say', who: 'hunter_consult', pose: 'sweat', text: 'So they turned up at the door with no name tag, and my rules wrote "direct" on every one.' },
        { t: 'say', who: 'hunter_consult', pose: 'think', text: 'Principle one. Know the whole journey before you credit any of it. I should read my own poster.' },
      ],
      hints: [
        'A click and a visit are the same person, counted by two systems. Most weeks the two counts are close.',
        'Look at the week of Feb 7 in both documents: clicks in one, sessions tagged paid social in the other.',
        'Tap 21,400 in the Ad Platform Report and 5,300 in the Session Log.',
      ],
      wrong: [
        { t: 'say', who: 'elliot', pose: 'think', text: 'Two systems never match to the digit. A few hundred apart is normal. Find the week they are thousands apart.' },
        { t: 'say', who: 'skyler', text: 'Credibility deducted.' },
      ],
    },

    { t: 'say', who: 'skyler', text: 'Then show me a whole journey. One customer. Start to finish.' },
    { t: 'say', who: 'elliot', pose: 'happy', text: 'I followed one visitor through all three systems. Visitor 7f3a. It is in your drive.' },
    { t: 'gain', evidence: 'clickpath', text: '👣 One Visitor, Followed added to your Evidence Drive.' },
    {
      t: 'tutorial',
      steps: [
        { t: 'say', who: 'elliot', pose: 'think', text: 'For the class: a journey is every step one customer took, a card for each, in order. Read the fields on every card.' },
        { t: 'say', who: 'elliot', text: 'Under the cards is the model. Switch it and watch the credit move. Switching is free, and it is never the answer.' },
        { t: 'say', who: 'elliot', pose: 'smug', text: 'The answer is a card. Tap the one I ask for, then strike it.' },
      ],
    },
    {
      t: 'journey',
      who: 'elliot',
      prompt: 'Visitor 7f3a clicked a paid social ad and was credited to direct. Follow the tag from card to card. Where does it go missing?',
      title: 'Visitor 7f3a',
      touches: [email, adClick, redirect, landing, signup],
      answer: 2,
      expect: 'the card where the tag goes missing',
      caught: 'Tags dropped here',
      fixed: [email, adClick, landingTagged, signup],
      fixedNote: 'With the query string kept, the visit lands with its tag, and last touch credits paid social.',
      objection: 'THE REDIRECT ATE THEM!',
      onCorrect: [
        { t: 'say', who: 'ada', pose: 'point', text: 'The ad sent 7f3a to /go with the tag on the address. /go passed the visitor on to /signup, and dropped everything after the question mark.' },
        { t: 'say', who: 'elliot', pose: 'smug', text: 'One second later a stranger lands on /signup, and the model writes down "direct". It is right about what it saw.' },
        { t: 'say', who: 'ingrid', pose: 'sweat', text: '/go is mine. Shorter URL. Cleaner look.' },
        { t: 'say', who: 'skyler', pose: 'think', text: 'So is the model broken or not? One sentence.' },
        { t: 'say', who: 'elliot', text: 'The model credits what arrives, and the tags did not arrive.' },
        { t: 'say', who: 'skyler', pose: 'happy', text: 'I followed that. Write it down as a test: if I can follow it, it passes.' },
      ],
      hints: [
        'The tag is the part of the address after the question mark. Find the last card that still has it.',
        'One card says what happened to the query string.',
        'Tap card 3, the redirect, and strike it.',
      ],
      wrong: [
        { t: 'say', who: 'elliot', pose: 'think', text: 'That card only reports what reached it. Find the card that changed what was passed along.' },
        { t: 'say', who: 'skyler', text: 'Credibility deducted.' },
      ],
    },

    {
      t: 'present',
      who: 'skyler',
      prompt: 'A redirect does what it is told. Show me the setting that told it to drop the tags.',
      answer: { evidence: 'redirect' },
      objection: 'KEEP THE QUERY STRING!',
      onCorrect: [
        { t: 'say', who: 'ada', pose: 'point', text: 'The Redirect Config: /go to /signup, status 301, live February 7 at 09:14. "Keep query string: off."' },
        { t: 'say', who: 'ingrid', pose: 'shock', text: 'Off is the default! I turned nothing off: I just never turned anything on.' },
        { t: 'say', who: 'hunter_consult', text: 'The tags ride in the query string. Off means they stay behind.' },
        { t: 'say', who: 'ingrid', pose: 'sweat', text: 'I asked for a shorter URL. It is very short.' },
        { t: 'say', who: 'ada', pose: 'happy', text: 'The ads worked and the customers came. The model did nothing wrong.' },
        {
          t: 'picture', caption: 'The luggage arrived. The shortcut cut off every tag.', focus: 26, to: 80,
          alt: 'At an airport baggage belt, bright suitcases roll through a shiny tunnel with a huge pair of scissors at its mouth. A hill of cut luggage tags lies underneath. Ingrid winces beside it. Hunter holds a plain suitcase that could belong to anybody.',
        },
        { t: 'react', emoji: ['↪️', '🏷️', '🎉', '🦆'] },
      ],
      hints: [
        'The journey showed where the tags went missing. Skyler wants the reason, in writing.',
        'One document is the settings for /go. Read every line of it.',
        'Present the Redirect Config.',
      ],
      wrong: [
        { t: 'say', who: 'skyler', pose: 'think', text: 'That shows it happening. I asked what told it to.' },
        { t: 'say', who: 'skyler', text: 'Credibility deducted.' },
      ],
      replies: [
        {
          to: 'clickpath',
          steps: [
            { t: 'say', who: 'elliot', pose: 'think', text: 'I pulled that one myself. It says "dropped". It does not say why.' },
            { t: 'say', who: 'skyler', text: 'I would like the why, Ms. Query.' },
          ],
        },
        {
          to: 'launch',
          steps: [
            { t: 'say', who: 'ingrid', pose: 'sweat', text: 'I wrote "shorter URL". I did not write one word about tags.' },
            { t: 'say', who: 'skyler', pose: 'think', text: 'An announcement is not a setting. If it were, this company would have a great many more settings.' },
          ],
        },
        {
          to: 'changelog',
          steps: [
            { t: 'say', who: 'hunter_consult', pose: 'shock', text: 'My rules? They only read the tags. They have never told a link what to do.' },
          ],
        },
      ],
    },

    { t: 'say', who: 'skyler', pose: 'happy', text: 'The attribution model is NOT GUILTY. Can we convict a redirect?' },
    { t: 'say', who: 'elliot', pose: 'smug', text: 'We can fix one. And I can write a test that fails the next time clicks and tagged sessions drift apart.' },
    { t: 'say', who: 'hunter_consult', pose: 'happy', text: 'Principle one held. Every touch was there, except the ones the redirect ate.' },
    { t: 'narrate', text: 'Hunter takes a sheet of gold stars from his blazer and sticks one beside the first line of the poster. Still nobody reads it.' },
    { t: 'update', from: 'poster0', to: 'poster', text: "⭐ Hunter's First Principles updated: Principle 1 has a gold star." },
    { t: 'say', who: 'brad', pose: 'happy', text: 'I nominate /go for the mug.' },
    { t: 'say', who: 'skyler', text: 'Granted. The mug goes to /go. Somebody forward it.' },
    { t: 'say', who: 'ingrid', pose: 'think', text: 'And the sign? Technically I blamed a model that turned out to be fine.' },
    { t: 'say', who: 'skyler', pose: 'smug', text: 'You blamed attribution. The sign stays at zero. It starts counting tomorrow.' },
    {
      t: 'end',
      title: 'Not guilty! (It was the redirect.)',
      text: 'Action items: Keep the query string on every redirect (Ingrid). Test clicks against tagged sessions every week, and fail past 10% apart (Elliot). Rename "Direct" to "Unknown" (Hunter). Read the poster (nobody).',
      choices: [
        { id: 'querystring', label: 'Keep the query string on every redirect (Ingrid)' },
        { id: 'datatest', label: 'A weekly test: clicks against tagged sessions, failing past 10% apart (Elliot)' },
        { id: 'unknown', label: 'Rename "Direct" to "Unknown" (Hunter)' },
      ],
    },
  ],
};
