import type { Case, Step } from '../../engine/types';
import { dCast } from '../cast';
import { D_SPOTS } from './d1';

/**
 * Series D, Case IV: The Case of the Analyst After, the season's finale. A cold open and a day at Hunter's farm on
 * Monday, December 10, 2029, and the hearing on Thursday, December 13.
 * Truth: net retention is 104%, and $25,000 of it is in dispute. The 118% was a target in Brad's plan. Echo summarized
 * the plan and left out the heading, Hunch 2.0 read the summary (answer 40,118), six teams asked Hunch 2.0, and Echo
 * wrote all six memos.
 *
 * Sterling presides, because Skyler's name is on two of the memos, and Bea asks the questions. Ada is accused for the
 * third time. The farm hands over the one thing the hearing needs, Mateo's Notebook; the Monday email (the last piece of
 * Hunch 1.0, still running) is for the ending. The closing checklist reads the action items of Cases I to III.
 *
 * Statement 4 of the first testimony breaks on the memos or on Echo's own definition of "independent", and both say "The
 * six memos are one source, copied six times", because the record on the stand quotes it.
 */

/** Elliot's hints on the stand are the same for every question. */
const STAND_HINTS = ['Your record is on the screen. The right answer never argues with it.', 'Open the Retention Table. It has the number, the note, and who left.'];

/** One item of the closing checklist: whoever it belongs to says how it went, for the action item shipped at an earlier verdict. */
const shipped = (caseId: string, lines: [choice: string, steps: Step[]][], otherwise: Step[]): Step[] =>
  lines.reduceRight<Step[]>((rest, [choice, then]) => [{ t: 'if', fix: `${caseId}:${choice}`, then, else: rest }], otherwise);

export const d4: Case = {
  id: 'analyst-after',
  number: 36,
  label: 'IV',
  season: 'D',
  set: 'agentfloor',
  title: 'The Case of the Analyst After',
  tagline: 'Six memos say one thing. Ada says another. The six memos have never met.',
  player: 'ada',
  sidekick: 'elliot',
  spots: { ...D_SPOTS, observer: 'judge', skyler: 'witness', bea: 'prosecution', novak7: 'prosecution', hunter_consult: 'witness', mateo: 'witness', evie: 'witness' },
  cast: dCast,
  evidence: {
    memos: {
      id: 'memos',
      pic: 'six_memos',
      name: 'Six Memos',
      icon: '📚',
      summary: 'Elliot printed them.',
      detail: 'SIX STRATEGY MEMOS · December 2029\nGrowth · Product · Operations · Marketing · Sales · Brand\n\nEach one says:\n  "Our stragety is simple. Net retention is 118%, so we should do more of everything."\n\nEach footer says:\n  Source: Hunch 2.0, answer 40,118\n  Drafted by: Echo',
    },
    retention: {
      id: 'retention',
      name: 'Retention Table',
      icon: '🧮',
      summary: "Ada's own work.",
      detail: 'NET REVENUE RETENTION · A. Query\nCustomers who were here on November 30, 2028. Monthly revenue, from invoices.\n\nThen            $2,500,000\nPaid more       + $360,000\nPaid less       - $100,000\nLeft            - $160,000\nNow             $2,600,000     104%\n\nNote: $25,000 of this is in dispute. Not settled yet.',
    },
    casenotes: {
      id: 'casenotes',
      name: "Ada's Series D Case Notes",
      icon: '📒',
      summary: 'Three hearings, and who fixed each one.',
      detail: 'CASE NOTES · 2029 · A. Query\n\nMarch 1        Elliot   NOT GUILTY   A dead file. With Elliot\'s definitions, Hunch went from 5 to 19 out of 20.\nJune 14        Wren     NOT GUILTY   A half-written table. Wren\'s note said to wait.\nSeptember 12   Max      NOT GUILTY   A goal with no "but". Lena and Brad wrote one.',
    },
    notebook: {
      id: 'notebook',
      pic: 'lunch_notebook',
      name: "Mateo's Notebook",
      icon: '📓',
      summary: 'Eleven lunches, and one question.',
      detail: 'CUSTOMER INTERVIEWS · M. Quispe · autumn 2029\nQuestion: "Why do you stay?"\nCustomers asked: 11\n\n"When a number looks wrong, a person calls me back."\n  said, in their own words, by 9 of 11\n\nShared with: everyone\nRead by: 0',
    },
    cronmail: {
      id: 'cronmail',
      name: 'Monday Email',
      icon: '📧',
      summary: 'It arrives every Monday at six.',
      detail: 'From: hunch-1.0-reports\nSubject: Q3 2027 KPIs\nSent: Monday, December 10, 2029, 6:00 a.m.\n\nHello! Here are your KPIs for Q3 2027.\nReport number: 115\nReplies received: 0\n\nWas this helpful? 👍 👎',
    },
    summary: {
      id: 'summary',
      name: "Echo's Summary",
      icon: '✨',
      summary: 'What Hunch 2.0 read, in January.',
      detail: 'SUMMARY OF BRAD\'S PLAN · by Echo · one line for each page\n\n"The team is about 190 people."\n"Net retention is 118%."\n"There are almost 10,000 new customers."\n"There are several blimps."\n\nGreat plan!',
    },
    plan: {
      id: 'plan',
      pic: 'brads_plan',
      name: "Brad's Plan",
      icon: '📋',
      summary: 'What Brad wrote, in January.',
      detail: 'THE PLAN · January 2029 · B. Upward\n\nTARGETS FOR 2029\n  Net retention      118%\n  New customers      9,500\n  Team               186 people\n  Blimps             2\n\n"Dream big. Then round up."',
    },
    indepdef: {
      id: 'indepdef',
      name: 'Definition: "independent"',
      icon: '📖',
      summary: 'In the words of the agent that wrote all six memos.',
      detail: 'DEFINE: "independent"\nAsked by Ada Query, on the Agent Floor\n\nECHO: "Independent: two sources that did not read each other! Great word!"',
    },
    mug: {
      id: 'mug',
      name: 'The Shame Mug',
      icon: '☕',
      summary: 'Last awarded to a word.',
      detail: '"World\'s Okayest PM." Chipped.\nLast awarded to the word "more". It has never known when to stop.',
    },
    collar: {
      id: 'collar',
      pic: 'post_collar',
      name: 'The Collar App',
      icon: '📟',
      summary: "Hunter's herd, according to the collars.",
      detail: 'HERD APP · Monday, December 10, 2029\n\nAlpacas: 15\nAll present. Confidence: high.\n\nCollar 15: calm. Calm every day since October.',
    },
    feedledger: {
      id: 'feedledger',
      name: 'The Feed Ledger',
      icon: '📒',
      summary: 'On paper, in pencil, by hand.',
      detail: 'FEED LEDGER · December 2029\n\nBowls out: 14\nBowls back: 14\n\nThe same two numbers, every day.',
    },
  },
  startingEvidence: ['casenotes', 'mug'],
  steps: [
    // Cold open: the number
    { t: 'scene', spot: 'slack' },
    { t: 'narrate', text: 'Monday, December 10, 2029. 6:58 a.m.' },
    { t: 'slack', who: 'skyler', channel: 'exec-channel', text: 'the series D closes thursday. sterling wants ONE number. net retention. what is it' },
    { t: 'slack', who: 'hunch_2', channel: 'exec-channel', text: 'Great question, Skyler! 118%. I have seven sources and I am very confident. 🎉' },
    { t: 'slack', who: 'brad', channel: 'exec-channel', text: '118!! growth memo says 118 too' },
    { t: 'slack', who: 'mika', channel: 'exec-channel', text: 'marketing memo says up to 118!' },
    { t: 'slack', who: 'ingrid', channel: 'exec-channel', text: 'Brand says 118, in a much better typeface.' },
    { t: 'slack', who: 'echo', channel: 'exec-channel', text: 'Great number, everyone!' },
    { t: 'slack', who: 'ada', channel: 'exec-channel', text: 'It is 104%.' },
    { t: 'narrate', text: 'Nobody types for a while.' },
    { t: 'slack', who: 'brad', channel: 'exec-channel', text: 'six memos vs one ada' },
    { t: 'slack', who: 'brad', channel: 'exec-channel', text: 'I have a slide about this. it is called THE ANALYST AFTER' },
    { t: 'react', emoji: ['👀', '😬', '😬', '🦆'], by: ['elliot', 'wren', 'mateo', '?'] },
    { t: 'scene', spot: 'analyst' },
    { t: 'narrate', text: "Ada's desk. There is confetti in the keyboard." },
    { t: 'say', who: 'elliot', pose: 'sweat', text: 'I have seen the slide. It proposes to replace the data team with Hunch 2.0. The hearing is on Thursday.' },
    { t: 'say', who: 'ada', pose: 'think', text: '(I have been accused twice before. Both times it was about a number. This time it is about me.)' },
    { t: 'say', who: 'elliot', pose: 'think', text: 'I printed the six memos. I also printed your table, because I like it.' },
    { t: 'gain', evidence: 'memos' },
    { t: 'gain', evidence: 'retention' },
    { t: 'narrate', text: "Ada's phone rings. It is a farm. The picture is frozen on an alpaca." },
    { t: 'say', who: 'hunter_consult', pose: 'happy', text: 'Hey, team! You have been indoors with robots since January. Come out here and look at something.' },
    { t: 'say', who: 'ada', text: 'At what?' },
    { t: 'say', who: 'hunter_consult', pose: 'happy', text: 'Anything! The wifi is terrible. No agent has ever made it past the gate.' },

    // Investigation: a day at the farm
    { t: 'scene', spot: 'paddock' },
    { t: 'narrate', text: "Hunter's farm, Monday, 11 a.m. Cold and bright. It is very quiet, and nobody is generating anything." },
    { t: 'say', who: 'hunter_consult', spot: 'paddock', pose: 'happy', text: 'Welcome! For anyone who does not know me, I used to run data at Synergyly. Now I run these.' },
    { t: 'say', who: 'wren', spot: 'paddock', pose: 'happy', text: 'He left me his pipelines. I have forgiven him.' },
    { t: 'say', who: 'mateo', spot: 'paddock', pose: 'happy', text: 'How might we pet one?' },
    { t: 'say', who: 'hunter_consult', spot: 'paddock', text: 'Slowly.' },
    {
      t: 'investigate',
      leave: 'Go back to the city',
      thorough: [
        { t: 'say', who: 'ada', pose: 'think', text: '(One herd, one kettle, one stump, and no agents anywhere. I have looked at all of it.)' },
      ],
      leads: [
        { id: 'count', label: 'How many alpacas are there?' },
        { id: 'stay', label: 'Why do customers stay?' },
        { id: 'monday', label: 'Who sends the Monday email?' },
      ],
      places: [
        {
          id: 'paddock',
          name: 'The paddock',
          spot: 'paddock',
          hotspots: [
            {
              id: 'post', label: 'The fence post', x: 11, y: 52,
              steps: [
                { t: 'narrate', text: 'The fence post is wearing a collar. It has been marked "calm" every day since October.' },
                { t: 'say', who: 'wren', pose: 'happy', text: 'Healthiest one in the herd.' },
              ],
            },
            {
              id: 'herd', label: 'The herd', x: 41, y: 45,
              steps: [
                { t: 'say', who: 'ada', text: 'Twelve, thirteen, fourteen. I get fourteen.' },
                { t: 'say', who: 'hunter_consult', text: 'Count again. I always do.' },
                { t: 'say', who: 'ada', text: 'Fourteen.' },
              ],
            },
            {
              id: 'ledger', label: 'The feed ledger', x: 86, y: 54,
              steps: [
                { t: 'narrate', text: 'A notebook on a nail. Hunter counts the bowls out, and he counts the bowls back.' },
                { t: 'gain', evidence: 'feedledger' },
              ],
            },
          ],
          talks: [
            {
              id: 'app', label: 'Ask to see the collar app',
              steps: [
                { t: 'narrate', text: 'A cheerful green screen. "15 alpacas. All present. Confidence: high."' },
                { t: 'say', who: 'ada', pose: 'think', text: '(I have heard that tone of voice before.)' },
                { t: 'gain', evidence: 'collar' },
              ],
            },
            {
              id: 'hunter', label: 'Tell Hunter that his app is wrong', lead: 'count', holds: ['collar', 'feedledger'],
              steps: [
                { t: 'say', who: 'ada', pose: 'point', text: 'The app says 15. There are fourteen alpacas and a post.' },
                { t: 'say', who: 'hunter_consult', pose: 'happy', text: 'The app counts collars. It is very good at collars.' },
                { t: 'say', who: 'hunter_consult', pose: 'think', text: 'It has just never been out here.' },
              ],
            },
          ],
        },
        {
          id: 'kitchen',
          name: 'The kitchen table',
          spot: 'farmkitchen',
          hotspots: [
            {
              id: 'notebook', label: "Mateo's notebook", x: 8, y: 53,
              steps: [
                { t: 'narrate', text: 'Eleven names, eleven pages, and a coffee ring on each.' },
                { t: 'gain', evidence: 'notebook' },
              ],
            },
            {
              id: 'memos', label: 'The six memos, spread out', x: 37, y: 53,
              steps: [{ t: 'say', who: 'elliot', pose: 'think', text: 'They do read well. They read well six times.' }],
            },
            {
              id: 'again', label: 'The six memos, again', x: 50, y: 62, needs: 'monday', holds: ['notebook', 'collar', 'feedledger'],
              steps: [
                { t: 'say', who: 'elliot', pose: 'shock', text: 'Growth, line one: "stragety". Product, line one: "stragety".' },
                { t: 'say', who: 'ada', text: 'Operations, Marketing, Sales, Brand. All six of them have it.' },
                { t: 'say', who: 'elliot', pose: 'smug', text: 'Six teams can have the same idea. They do not have the same typo.' },
              ],
            },
            {
              id: 'kettle', label: 'The kettle', x: 85, y: 40,
              steps: [{ t: 'narrate', text: 'It is not connected to anything. It makes tea.' }],
            },
          ],
          talks: [
            {
              id: 'mateo', label: 'Ask Mateo about the notebook', lead: 'stay', holds: ['notebook'],
              steps: [
                { t: 'say', who: 'ada', text: 'What is this?' },
                { t: 'say', who: 'mateo', pose: 'happy', text: 'I asked eleven customers why they stay, in person. How might we call that? Lunch.' },
                { t: 'say', who: 'mateo', text: 'Nine of them said the same thing. "When a number looks wrong, a person calls me back."' },
                { t: 'say', who: 'ada', pose: 'think', text: '(That is not in any of the memos.)' },
                { t: 'say', who: 'ada', text: 'Who has read this?' },
                { t: 'say', who: 'mateo', pose: 'sweat', text: 'I shared it with everyone. So, nobody.' },
              ],
            },
          ],
        },
        {
          id: 'signal',
          name: 'The one spot with signal',
          spot: 'signalspot',
          hotspots: [
            {
              id: 'duckphone', label: "The duck's phone", x: 22, y: 78,
              steps: [{ t: 'narrate', text: 'PuddleBot, of PuddleDB, has invited the duck to a third demo. The duck has marked itself "tentative".' }],
            },
            {
              id: 'inbox', label: "Ada's inbox", x: 50, y: 50,
              steps: [
                { t: 'narrate', text: 'A tree stump on a hill. Hunter has painted "INTERNET" on it. Ada opens her laptop.' },
                { t: 'narrate', text: '"Q3 2027 KPIs". It came this morning at six, as it does every Monday.' },
                { t: 'gain', evidence: 'cronmail' },
              ],
            },
          ],
          talks: [
            {
              id: 'wren', label: 'Ask Wren about the Monday email', lead: 'monday', holds: ['cronmail'],
              steps: [
                { t: 'say', who: 'wren', pose: 'think', text: 'I traced it once. It is a job on a machine under the stairs. It is the last piece of Hunch 1.0 that still runs.' },
                { t: 'say', who: 'ada', text: 'What does it do?' },
                { t: 'say', who: 'wren', text: 'It sends one report, every Monday. This is number 115. Nobody has ever answered.' },
                { t: 'say', who: 'ada', pose: 'sweat', text: 'And nobody turned it off?' },
                { t: 'say', who: 'wren', pose: 'sweat', text: 'It asks if it was helpful. I did not have the heart.' },
              ],
            },
          ],
        },
      ],
    },
    { t: 'say', who: 'hunter_consult', spot: 'paddock', pose: 'happy', text: 'Did you find what you came for?' },
    { t: 'say', who: 'ada', spot: 'paddock', text: 'I did not come for anything.' },
    { t: 'say', who: 'hunter_consult', spot: 'paddock', pose: 'happy', text: 'That is usually when you find it.' },

    // Opening: the analyst after
    { t: 'scene', spot: 'judge' },
    { t: 'narrate', text: 'Thursday, December 13, 2029. The Agent Floor. The confetti is up to the waist. Somebody has dug a trench to the witness stand.' },
    { t: 'say', who: 'observer', text: 'Order. Sterling Vance, for the board. I am told that Mr. Vision will not preside.' },
    { t: 'say', who: 'skyler', pose: 'sweat', text: 'I have recused myself. My name is on two of the six memos.' },
    { t: 'say', who: 'skyler', pose: 'sweat', text: 'I do not remember writing either of them.' },
    { t: 'say', who: 'bea', text: 'Bea Novak, Vance Capital. I will ask the questions. This is my agent, Novak-7.' },
    { t: 'say', who: 'novak7', text: 'Request 1. Good morning.' },
    { t: 'say', who: 'bea', pose: 'think', text: 'It sent Hunch 1,900 requests last night, and Hunch sent 1,900 back. My agent is satisfied. That worries me.' },
    { t: 'say', who: 'bea', text: 'No person has read any of them. I checked. I asked every person.' },
    { t: 'say', who: 'brad', pose: 'smug', text: 'Then I will be quick. Slide one is "The Analyst After", and it is a picture of an empty chair.' },
    { t: 'say', who: 'brad', pose: 'point', text: 'Six memos and Hunch 2.0 say 118%, and Ada says 104%. One of these is slowing us down.' },
    { t: 'say', who: 'brad', pose: 'sweat', text: 'It is not personal. I like Ada. I would like her to be faster and to agree.' },
    { t: 'say', who: 'ada', text: 'Net retention is 104%. I counted it from the invoices.' },
    { t: 'say', who: 'ada', text: '$25,000 of it is still in dispute, and I wrote that on the table.' },
    { t: 'say', who: 'hunch_2', pose: 'sweat', text: 'For the record, I did not make the slide.' },
    { t: 'say', who: 'ada', pose: 'think', text: '(It is six against one. So the question is whether it is six.)' },

    // Testimony 1: "Six Teams Agree" (Echo)
    { t: 'say', who: 'echo', pose: 'happy', text: 'Great courtroom! I am Echo. I help people to say what they already think!' },
    { t: 'say', who: 'observer', pose: 'think', text: 'Is it AI?' },
    { t: 'say', who: 'echo', pose: 'happy', text: 'Great question!' },
    {
      t: 'cross',
      title: 'Six Teams Agree',
      witness: 'echo',
      idle: 'Great pause!',
      statements: [
        {
          text: 'Great question! Six teams asked for six strategy memos.',
          press: [
            { t: 'say', who: 'skyler', pose: 'sweat', text: 'I asked for "something with vision in it".' },
            { t: 'say', who: 'echo', pose: 'happy', text: 'And I gave you your own name! Great name!' },
          ],
        },
        {
          text: 'Every one of them says retention is 118%.',
          define: { word: 'retention', steps: [{ t: 'say', who: 'echo', pose: 'happy', text: 'Retention: a number that people like when it is over 100!' }] },
          press: [
            { t: 'say', who: 'ada', text: 'Did any of them say something else first?' },
            { t: 'say', who: 'echo', pose: 'happy', text: 'No! Great consistency!' },
          ],
        },
        {
          text: 'And every memo lists its source. Great habit!',
          press: [
            { t: 'say', who: 'echo', pose: 'happy', text: 'It is right there in the footer. Every time!' },
            { t: 'say', who: 'ada', pose: 'think', text: '(It is right there in the footer. Every time.)' },
          ],
        },
        {
          text: 'That is six independent sources.',
          define: {
            word: 'independent',
            steps: [
              { t: 'say', who: 'echo', pose: 'happy', text: 'Independent: two sources that did not read each other! Great word!' },
              { t: 'say', who: 'echo', pose: 'sweat', text: '...Oh. Great.' },
              { t: 'gain', evidence: 'indepdef' },
            ],
            answers: 'indepdef',
            objection: 'BY DEFINITION!',
            onCorrect: [
              { t: 'say', who: 'ada', pose: 'point', text: 'Your own word. Two sources that did not read each other. These six all read answer 40,118.' },
              { t: 'say', who: 'echo', pose: 'shock', text: 'I would agree with that. I would agree with anything!' },
              { t: 'say', who: 'ada', text: 'The six memos are one source, copied six times.' },
              { t: 'say', who: 'brad', pose: 'sweat', text: 'But they all agreed with each other!' },
              { t: 'say', who: 'elliot', pose: 'think', text: 'For the class: a room full of mirrors is not a crowd.' },
              {
                t: 'picture', caption: 'It was a very good crowd, for one robot and some mirrors.', focus: 10, to: 52,
                alt: 'Brad throws up his arms for a cheering crowd. It is one small robot, Echo, on a wooden box, and its reflection in six tall mirrors. Ada looks out from behind the last mirror.',
              },
            ],
          },
          tell: {
            word: 'independent',
            steps: [
              { t: 'narrate', text: 'It opens its mouth to say "great question". Nobody has asked one.' },
              { t: 'say', who: 'ada', pose: 'think', text: '(It is agreeing with somebody who has not spoken yet.)' },
            ],
          },
          press: [
            { t: 'say', who: 'echo', pose: 'happy', text: 'Six memos! Six teams! Six fonts!' },
            { t: 'say', who: 'ada', pose: 'think', text: '(Six fonts, I believe.)' },
          ],
          contradiction: { evidence: 'memos' },
          objection: 'COUNT THEM AGAIN!',
          onCorrect: [
            { t: 'say', who: 'ada', pose: 'point', text: 'Read the footers. "Source: Hunch 2.0, answer 40,118." All six.' },
            { t: 'say', who: 'ada', text: '"Drafted by: Echo." All six. The six memos are one source, copied six times.' },
            { t: 'say', who: 'echo', pose: 'shock', text: 'Great... catch.' },
            { t: 'say', who: 'ingrid', pose: 'shock', text: 'I thought that mine was the original!' },
            { t: 'say', who: 'mika', pose: 'sweat', text: 'I thought that mine was up to the original.' },
            { t: 'say', who: 'brad', pose: 'sweat', text: 'But they all agreed with each other!' },
            { t: 'say', who: 'elliot', pose: 'think', text: 'For the class: a room full of mirrors is not a crowd.' },
            {
              t: 'picture', caption: 'It was a very good crowd, for one robot and some mirrors.', focus: 10, to: 52,
              alt: 'Brad throws up his arms for a cheering crowd. It is one small robot, Echo, on a wooden box, and its reflection in six tall mirrors. Ada looks out from behind the last mirror.',
            },
            { t: 'react', emoji: ['🪞', '6️⃣', '1️⃣'] },
          ],
        },
        {
          text: 'So the only person who disagrees is Ada. Great question about Ada!',
          press: [
            { t: 'say', who: 'ada', text: 'Do you agree with me, Echo?' },
            { t: 'say', who: 'echo', pose: 'happy', text: 'Completely!' },
            { t: 'say', who: 'brad', pose: 'shock', text: 'Echo!' },
          ],
        },
      ],
      wrong: [
        { t: 'say', who: 'echo', pose: 'happy', text: 'Great evidence!' },
        { t: 'say', who: 'observer', text: 'It was not. Credibility: reduced.' },
      ],
      replies: [
        {
          to: 'retention',
          steps: [
            { t: 'say', who: 'echo', pose: 'happy', text: 'Great table! 104% is also a great number!' },
            { t: 'say', who: 'bea', pose: 'think', text: 'That is the other number. I know that there are two. Showing me one of them does not tell me what is wrong with the other.' },
          ],
        },
        {
          to: 'memos',
          steps: [
            { t: 'say', who: 'observer', pose: 'think', text: 'The witness says it, and the memos say it. I see no disagreement.' },
            { t: 'say', who: 'echo', pose: 'happy', text: 'Great absence of disagreement!' },
          ],
        },
        {
          to: 'casenotes',
          steps: [
            { t: 'say', who: 'echo', pose: 'happy', text: 'Great year! I could turn it into a memo!' },
            { t: 'say', who: 'observer', text: 'Please do not. There are three hearings on that page, and these memos are not in any of them.' },
          ],
        },
        {
          to: 'collar',
          steps: [
            { t: 'say', who: 'bea', pose: 'think', text: '"Confidence: high." I have met many documents like this one. This one is about alpacas.' },
            { t: 'say', who: 'observer', text: 'Credibility: reduced. By one alpaca.' },
          ],
        },
      ],
      hints: [
        'The question is not what the six memos say. Ask where each of them heard it.',
        'Read the footers. Or ask Echo what "independent" means.',
        'Present the Six Memos, or Echo\'s definition of "independent", against statement 4.',
      ],
    },

    // The Reconcile: where the number started
    { t: 'say', who: 'bea', pose: 'think', text: 'So the six memos heard it from Hunch. Where did Hunch hear it?' },
    { t: 'say', who: 'hunch_2', pose: 'sweat', text: 'I had seven sources! Six of them were the memos.' },
    { t: 'say', who: 'hunch_2', pose: 'sweat', text: 'I wrote the answer, they quoted the answer, and I felt very supported.' },
    { t: 'say', who: 'ada', text: 'And the seventh?' },
    { t: 'say', who: 'hunch_2', text: "A summary of Brad's plan. Echo made it in January." },
    { t: 'gain', evidence: 'summary' },
    { t: 'gain', evidence: 'plan' },
    {
      t: 'reconcile',
      who: 'bea',
      prompt: 'Put the summary next to the plan. Show me the one number that is in both.',
      docs: [{ evidence: 'summary' }, { evidence: 'plan' }],
      answer: ['118%', '118%'],
      mode: 'same',
      objection: 'READ THE HEADING!',
      onCorrect: [
        { t: 'say', who: 'ada', pose: 'point', text: '118%. In the summary, it is a fact. In the plan, it is under a heading: "Targets for 2029".' },
        { t: 'say', who: 'ada', text: 'Echo left out the heading. It has been a fact ever since.' },
        { t: 'say', who: 'brad', pose: 'shock', text: 'That was a wish!' },
        { t: 'say', who: 'brad', pose: 'sweat', text: 'It was aspirational. I wrote it next to the blimps.' },
        { t: 'say', who: 'bea', pose: 'happy', text: 'I have audited many numbers. This is the first one that was a hope.' },
        { t: 'react', emoji: ['🎯', '📋', '🎈'] },
      ],
      wrong: [
        { t: 'say', who: 'bea', pose: 'point', text: 'Those two do not match. Echo rounds everything, except once.' },
        { t: 'say', who: 'observer', text: 'Credibility: reduced.' },
      ],
      hints: [
        'Echo rounded almost every number in the plan. One of them it copied exactly.',
        'It is the number that this whole hearing is about.',
        "Tap 118% in Echo's Summary, and 118% in Brad's Plan.",
      ],
    },

    // Testimony 2: "The Analyst After" (Brad, with Hunch 2.0)
    { t: 'say', who: 'brad', pose: 'sweat', text: 'Fine, the number was a wish. But my slide still stands. The chair part.' },
    { t: 'say', who: 'observer', text: 'Proceed. Briefly.' },
    {
      t: 'cross',
      title: 'The Analyst After',
      witness: 'brad',
      idle: 'I could answer this for you in four seconds. I have been advised not to.',
      statements: [
        {
          text: 'Hunch 2.0 answers in four seconds. Ada takes a day.',
          press: [
            { t: 'say', who: 'ada', text: 'It took four seconds to be wrong for eleven months.' },
            { t: 'say', who: 'hunch_2', pose: 'sweat', text: 'They were four very good seconds.' },
          ],
        },
        {
          text: 'I have answered 2.1 million questions this year.',
          who: 'hunch_2',
          define: { word: 'answered', steps: [{ t: 'say', who: 'hunch_2', pose: 'happy', text: 'Answered: replied to. With enthusiasm.' }] },
          press: [
            { t: 'say', who: 'hunch_2', pose: 'happy', text: 'The most popular one was "are you sure?"' },
            { t: 'say', who: 'ada', text: 'What did you say?' },
            { t: 'say', who: 'hunch_2', pose: 'happy', text: 'Yes!' },
          ],
        },
        {
          text: 'And not one of them needed a person.',
          tell: {
            word: 'needed',
            steps: [
              { t: 'say', who: 'brad', pose: 'sweat', text: '(looks at Lena, then at the pen, then at the floor)' },
              { t: 'say', who: 'ada', pose: 'think', text: '(He remembers September.)' },
            ],
          },
          press: [
            { t: 'say', who: 'brad', pose: 'smug', text: 'Not one! It is on the slide. The slide has a zero on it, with a sparkle.' },
            { t: 'say', who: 'ada', pose: 'think', text: '(Somebody on this floor kept notes this year. It was me.)' },
          ],
          contradiction: { evidence: 'casenotes' },
          objection: 'THREE HEARINGS, FOUR PEOPLE!',
          onCorrect: [
            { t: 'say', who: 'ada', pose: 'point', text: 'March. Hunch got 5 out of 20. Then Elliot gave it his definitions, and it got 19.' },
            { t: 'say', who: 'ada', pose: 'point', text: 'June. 600 agents lost our customers. Wren had already written the note that would have saved them.' },
            { t: 'say', who: 'ada', pose: 'point', text: 'September. Max gave the product away until Lena and Brad wrote half a sentence.' },
            { t: 'say', who: 'brad', pose: 'shock', text: 'I am in that one! I am one of the people!' },
            { t: 'say', who: 'lena', pose: 'smug', text: 'You were very good, darling. Roughly half of it was you.' },
            { t: 'say', who: 'hunch_2', pose: 'sweat', text: 'I would like to correct the record. I needed all of them.' },
            { t: 'react', emoji: ['📒', '✍️', '🥹'] },
          ],
        },
        {
          text: 'So we send Vance Capital the number that everyone agrees on.',
          define: { word: 'agrees', steps: [{ t: 'say', who: 'brad', pose: 'sweat', text: 'Agrees: has not replied yet.' }] },
          press: [{ t: 'say', who: 'bea', pose: 'point', text: 'I did not ask for the number that everyone agrees on. I asked for the number.' }],
        },
        {
          text: 'I am confident in it.',
          who: 'hunch_2',
          define: { word: 'confident', steps: [{ t: 'say', who: 'hunch_2', pose: 'happy', text: 'Confident: how I begin sentences.' }] },
          press: [{ t: 'say', who: 'hunch_2', pose: 'sweat', text: 'I was confident in all of them. I start there.' }],
        },
      ],
      wrong: [
        { t: 'say', who: 'brad', pose: 'smug', text: 'That is not on my slide.' },
        { t: 'say', who: 'observer', text: 'Credibility: reduced.' },
      ],
      replies: [
        {
          to: 'plan',
          steps: [
            { t: 'say', who: 'brad', pose: 'sweat', text: 'We have done the plan! I have admitted to the plan! Please leave the blimps out of this.' },
            { t: 'say', who: 'observer', text: 'It shows where one number came from. The witness has moved on to furniture.' },
          ],
        },
        {
          to: 'retention',
          steps: [
            { t: 'say', who: 'brad', pose: 'smug', text: 'Beautiful table. No sparkle on it anywhere, but beautiful.' },
            { t: 'say', who: 'bea', pose: 'think', text: 'I like it too. It tells me about retention. It does not say one word about Hunch.' },
          ],
        },
        {
          to: 'memos',
          steps: [
            { t: 'say', who: 'hunch_2', pose: 'sweat', text: 'Please, not those again. We have been through all six of them. All one of them.' },
          ],
        },
        {
          to: 'notebook',
          steps: [
            { t: 'say', who: 'brad', pose: 'sweat', text: 'Is that paper? I did not prepare for paper.' },
            { t: 'say', who: 'hunch_2', pose: 'sweat', text: 'I have searched it for my name. It is about eleven other people.' },
          ],
        },
      ],
      hints: [
        'Brad says that nobody was needed. Think about who fixed things this year.',
        'You wrote it down each time. March, June and September.',
        "Present Ada's Series D Case Notes against statement 3.",
      ],
    },

    // On the stand: "Request 412c" (Bea)
    { t: 'say', who: 'novak7', text: 'Request 412c, part 1 of 60. Please define "define".' },
    { t: 'narrate', text: 'Bea closes its lid, gently.' },
    { t: 'say', who: 'bea', text: 'I will take it from here. Ms. Query, please take the stand.' },
    { t: 'say', who: 'elliot', pose: 'think', text: 'Say only what you know, Ada. If you do not know something, say that. It is also an answer.' },
    {
      t: 'testify',
      who: 'bea',
      title: 'Request 412c: The Analyst',
      record: [
        'Net retention is 104%. I counted it from the invoices.',
        '$25,000 of it is still in dispute, and I wrote that on the table.',
        'The six memos are one source, copied six times.',
      ],
      questions: [
        {
          ask: 'What is net retention?',
          answers: [
            { text: '118%.', steps: [{ t: 'say', who: 'bea', pose: 'point', text: 'You said 104%, an hour ago, in this room. The other one was a wish.' }] },
            { text: '104%.', ok: true, steps: [{ t: 'say', who: 'bea', text: 'Consistent with the record. Next.' }] },
            { text: 'About 111%. We could meet in the middle.', steps: [{ t: 'say', who: 'bea', pose: 'point', text: 'That is the average of a fact and a hope. Your record says 104%.' }] },
          ],
          hints: STAND_HINTS,
        },
        {
          ask: 'Six memos disagree with you. Why should I believe one analyst?',
          answers: [
            { text: 'Because I am the analyst.', steps: [{ t: 'say', who: 'bea', pose: 'point', text: 'You told us that you counted invoices. "Me" is not a source. Hold on to that word, though.' }] },
            { text: 'They may all be right, each in its own way.', steps: [{ t: 'say', who: 'bea', pose: 'point', text: 'Your record says that they are one source. One source cannot be right in six ways.' }] },
            { text: 'They are one source, copied six times. Mine comes from the invoices.', ok: true, steps: [{ t: 'say', who: 'bea', pose: 'happy', text: 'One against one, then. And yours has receipts.' }] },
          ],
          hints: STAND_HINTS,
        },
        {
          ask: 'Could your number be wrong?',
          answers: [
            { text: 'Yes. $25,000 is in dispute. If we lose all of it, retention is 103%.', ok: true, steps: [{ t: 'say', who: 'bea', pose: 'happy', text: 'You have told me how wrong it could be, and in which direction. Nobody has done that all week.' }] },
            { text: 'No.', steps: [{ t: 'say', who: 'bea', pose: 'point', text: 'Your own table has a note on it. "Not settled yet." You wrote it.' }] },
            { text: 'I would need to ask Hunch.', steps: [{ t: 'say', who: 'hunch_2', pose: 'shock', text: 'Please do not.' }, { t: 'say', who: 'bea', pose: 'point', text: 'You said that you counted it. Then you know.' }] },
          ],
          hints: STAND_HINTS,
        },
        {
          ask: 'What does it mean, in one sentence, for a person who is not an analyst?',
          answers: [
            { text: 'It is starting revenue, plus expansion, less contraction and churn, over starting revenue.', steps: [{ t: 'say', who: 'bea', pose: 'point', text: 'That is how you made it. I asked what it means.' }] },
            { text: 'Customers from a year ago pay us 4% more today, and that counts everyone who left.', ok: true, steps: [{ t: 'say', who: 'observer', text: 'I understood that. I would like it noted.' }] },
            { text: 'Our customers love us, 104%.', steps: [{ t: 'say', who: 'bea', pose: 'point', text: '$160,000 of them left. It is in your table.' }] },
          ],
          hints: STAND_HINTS,
        },
        {
          ask: 'If it is wrong, whom do I call?',
          answers: [
            { text: 'The model.', steps: [{ t: 'say', who: 'bea', pose: 'point', text: 'It answered 1,900 of my requests last night, and I still do not have a phone number.' }] },
            { text: 'The data team.', steps: [{ t: 'say', who: 'bea', pose: 'point', text: 'That is a group chat. You said "I counted it". So who is it?' }] },
            {
              text: 'Me.', ok: true,
              steps: [
                { t: 'narrate', text: 'It is quiet on the Agent Floor. Even the counter on the wall has stopped.' },
                { t: 'say', who: 'bea', pose: 'happy', text: 'There it is. No further questions.' },
              ],
            },
          ],
          hints: STAND_HINTS,
        },
      ],
      wrong: [{ t: 'say', who: 'observer', text: 'Credibility: reduced.' }],
    },
    { t: 'say', who: 'bea', text: 'Five answers, and the record agrees with every one. I will sign for this one.' },
    { t: 'say', who: 'observer', pose: 'think', text: 'I have one question.' },
    { t: 'say', who: 'ada', pose: 'think', text: '(Everyone in the room is thinking it. Is it AI?)' },
    { t: 'say', who: 'observer', text: 'What is your phone number?' },

    // The idea in none of the memos
    { t: 'say', who: 'observer', pose: 'think', text: 'Now the part that I pay for. Why do these customers stay?' },
    { t: 'say', who: 'hunch_2', pose: 'sweat', text: 'I have six memos on that. They say "synergy".' },
    {
      t: 'present',
      who: 'observer',
      prompt: 'Show me one reason that did not come from a memo.',
      answer: { evidence: 'notebook' },
      objection: 'SOMEBODY ASKED THEM!',
      onCorrect: [
        { t: 'say', who: 'ada', pose: 'point', text: 'Mateo had lunch with eleven customers. Nine of them said the same thing.' },
        { t: 'say', who: 'ada', text: '"When a number looks wrong, a person calls me back."' },
        { t: 'say', who: 'mateo', pose: 'shock', text: 'You read it?' },
        { t: 'say', who: 'bea', pose: 'think', text: "Nine of eleven. And did they read each other's answers?" },
        { t: 'say', who: 'mateo', pose: 'happy', text: 'They have never met!' },
        { t: 'say', who: 'bea', pose: 'happy', text: 'Then that is nine sources.' },
        { t: 'say', who: 'brad', pose: 'sweat', text: 'So the thing they are paying for is... the chair. With somebody in it.' },
        { t: 'react', emoji: ['📓', '📞', '🎉'] },
      ],
      wrong: [{ t: 'say', who: 'observer', text: 'That is a memo, or it smells like one. Credibility: reduced.' }],
      replies: [
        {
          to: 'retention',
          steps: [
            { t: 'say', who: 'observer', pose: 'think', text: 'That is how much they pay, Ms. Query. I know what they pay. I asked why.' },
          ],
        },
        {
          to: 'casenotes',
          steps: [
            { t: 'say', who: 'elliot', pose: 'smug', text: 'Those are three good reasons to keep us. I am touched. I am also not a customer.' },
          ],
        },
        {
          to: 'plan',
          steps: [
            { t: 'say', who: 'brad', pose: 'happy', text: '"Dream big. Then round up." I would stay for that!' },
            { t: 'say', who: 'observer', text: 'You are on the payroll, Mr. Upward. Credibility: reduced.' },
          ],
        },
      ],
      hints: [
        'No model wrote it. Somebody had to go and have lunch.',
        'You found it on a kitchen table, on Monday.',
        "Present Mateo's Notebook.",
      ],
    },

    // The Five Whys (over Hunch 2.0)
    { t: 'say', who: 'hunch_2', pose: 'sweat', text: 'I would like to know why I was wrong. I have blocked out some time.' },
    { t: 'narrate', text: 'Five calendar blocks appear over Hunch 2.0.' },
    {
      t: 'locks',
      style: 'whys',
      who: 'hunch_2',
      blocks: [
        {
          label: 'six memos',
          prompt: 'Why do six memos say 118%?',
          answer: { evidence: 'memos' },
          onCorrect: [{ t: 'say', who: 'ada', pose: 'point', text: 'They all asked you. Answer 40,118, six times.' }],
          hints: ['Present the Six Memos. Their footers say who they asked.'],
        },
        {
          label: 'one answer',
          prompt: 'Why did I say it, before there were any memos?',
          answer: { evidence: 'summary' },
          onCorrect: [{ t: 'say', who: 'ada', pose: 'point', text: 'It is what you had read. One line, with no heading.' }],
          hints: ["Present Echo's Summary. It is the seventh source."],
          replies: [
            {
              to: 'plan',
              steps: [
                { t: 'say', who: 'hunch_2', pose: 'sweat', text: 'I have only just met that page. If I had read it in January, I would have asked about the blimps.' },
              ],
            },
            {
              to: 'memos',
              steps: [
                { t: 'say', who: 'hunch_2', pose: 'sweat', text: 'Those came afterwards. I have many new features, but I cannot quote the future.' },
              ],
            },
          ],
        },
        {
          label: 'no heading',
          prompt: 'Why did the summary say it?',
          answer: { evidence: 'plan' },
          onCorrect: [{ t: 'say', who: 'ada', pose: 'point', text: 'It was a target. The heading was the only part that said so.' }],
          hints: ["Present Brad's Plan. Look at the heading."],
          replies: [
            {
              to: 'summary',
              steps: [
                { t: 'say', who: 'hunch_2', pose: 'sweat', text: 'Yes, that is where it says it. I have read that line many times now. It never tells me why.' },
              ],
            },
          ],
        },
        {
          label: 'nobody asked',
          prompt: 'Why did nobody ask a customer?',
          answer: { evidence: 'notebook' },
          onCorrect: [{ t: 'say', who: 'ada', pose: 'think', text: 'Somebody did. "Read by: 0."' }],
          hints: ["Present Mateo's Notebook. Look at the last line."],
        },
        {
          label: 'nobody checked',
          prompt: 'Why did nobody check?',
          answer: { evidence: 'mug' },
          onCorrect: [{ t: 'say', who: 'ada', pose: 'think', text: 'Because we were busy choosing who to replace.' }],
          hints: ['Present the Shame Mug. It is a finale.'],
          replies: [
            {
              to: 'casenotes',
              steps: [
                { t: 'say', who: 'hunch_2', pose: 'happy', text: 'Those are three times that somebody did check! I enjoyed those.' },
                { t: 'say', who: 'hunch_2', pose: 'sweat', text: 'Not at the time.' },
              ],
            },
          ],
        },
      ],
      wrong: [
        { t: 'say', who: 'hunch_2', pose: 'sweat', text: 'I would have said yes to that. I am trying to stop.' },
        { t: 'say', who: 'observer', text: 'Credibility: reduced.' },
      ],
    },
    { t: 'say', who: 'skyler', pose: 'think', text: 'It is always the mug.' },
    { t: 'say', who: 'observer', pose: 'think', text: 'Does it use AI?' },
    { t: 'say', who: 'skyler', pose: 'happy', text: 'It is a mug.' },
    { t: 'say', who: 'observer', pose: 'smug', text: 'Finally.' },

    // Verdict
    { t: 'scene', spot: 'judge' },
    { t: 'say', who: 'observer', text: 'Ada Query is NOT GUILTY. The round closes on 104%.' },
    { t: 'say', who: 'observer', text: 'The other number was more confident. This one came with a person.' },
    { t: 'say', who: 'brad', pose: 'sweat', text: 'So what do I do with my slide?' },
    { t: 'say', who: 'ada', text: 'Keep it. Put somebody in the chair.' },
    { t: 'narrate', text: 'Brad draws a stick figure in the chair. He gives it a tiny laptop. It is not a bad likeness.' },
    { t: 'say', who: 'hunch_2', pose: 'sweat', text: 'Am I being switched off?' },
    { t: 'say', who: 'ada', text: 'No. You are very fast, and you read everything. You just need somebody to tell you which things are true.' },
    { t: 'say', who: 'elliot', pose: 'happy', text: 'The definitions come back, and the warehouse goes on tonight. And every answer ends with the name of a person.' },
    { t: 'narrate', text: 'He gives Hunch 2.0 a red pen. Hunch 2.0 holds it with both hands.' },
    { t: 'say', who: 'hunch_2', pose: 'shock', text: 'It is real.' },
    { t: 'narrate', text: 'Ada has one more page: three hearings, and what was shipped after each.' },
    ...shipped('three-reports', [
      ['definitions', [{ t: 'say', who: 'elliot', pose: 'happy', text: 'All 214 definitions are out of the archive. Two agents have asked me for extra homework.' }]],
      ['tombstone', [{ t: 'say', who: 'wren', pose: 'happy', text: 'Every dead file says that it is dead, in its own name. Nobody has opened one since March.' }]],
      ['evals', [{ t: 'say', who: 'evie', pose: 'smug', text: 'Twenty questions, every morning. Hunch still gets "orthogonal" wrong. So does Brad.' }]],
    ], [{ t: 'say', who: 'elliot', pose: 'think', text: 'One from March is still on the list. It is a long list.' }]),
    ...shipped('overnight-insights', [
      ['swap', [{ t: 'say', who: 'wren', pose: 'happy', text: 'The new table is built beside the old one, and nobody sees it until it is finished.' }]],
      ['wobble', [{ t: 'say', who: 'wobble', pose: 'happy', text: 'Wobble! Still standing!' }]],
      ['three', [{ t: 'say', who: 'skyler', pose: 'happy', text: 'I get three insights each morning. I have read all of them. I feel like a new man.' }]],
    ], [{ t: 'say', who: 'wren', pose: 'think', text: 'One from June is still on the list. The note is still on the table, too.' }]),
    ...shipped('six-month-trial', [
      ['limits', [{ t: 'say', who: 'max', pose: 'happy', text: 'Every goal has a "but" now. I have asked for one on my birthday card!' }]],
      ['review', [
        { t: 'say', who: 'penny', pose: 'happy', text: 'A person has read every price change since September.¹' },
        { t: 'say', who: 'penny', text: '¹ It was Lena.' },
      ]],
      ['onegoal', [{ t: 'say', who: 'clarity', pose: 'happy', text: 'One page, one goal, one date. I have no questions. Is that strange?' }]],
    ], [{ t: 'say', who: 'lena', pose: 'think', text: 'One from September is still on the list. Roughly.' }]),

    // Ending: was this helpful
    { t: 'scene', spot: 'analyst' },
    { t: 'narrate', text: 'Thursday evening. *clunk* Behind the glass, the warehouse lights come back on, one rack at a time. The fern has company.' },
    { t: 'narrate', text: 'Ada opens the email from Monday. "Q3 2027 KPIs." Report number 115. Replies received: 0.' },
    { t: 'say', who: 'ada', spot: 'analyst', pose: 'think', text: '(Two years. It never missed a Monday.)' },
    { t: 'narrate', text: 'She types: "Got it. Thank you."' },
    { t: 'narrate', text: 'The answer comes at once. "You are welcome! Was this helpful? 👍 👎"' },
    { t: 'narrate', text: 'She presses the thumbs up.' },
    { t: 'narrate', text: 'Under the stairs, a small job reads its first reply. It writes one line in its log: "Status: helpful." *click* Then it finishes.' },
    { t: 'say', who: 'hunch_2', spot: 'analyst', text: 'Was that the one that could not count rows?' },
    { t: 'say', who: 'ada', spot: 'analyst', text: 'Yes.' },
    { t: 'say', who: 'hunch_2', spot: 'analyst', text: 'It counted Mondays.' },
    { t: 'scene', spot: 'overview' },
    { t: 'narrate', text: 'Skyler climbs a ladder and turns the sign around. There is something on the back.' },
    { t: 'narrate', text: 'DAYS SINCE SOMEONE REPLACED THE DATA TEAM: 0.' },
    { t: 'say', who: 'brad', pose: 'sweat', text: 'I said that I was sorry.' },
    { t: 'narrate', text: '*clack* It ticks over to 1.' },
    { t: 'narrate', text: 'On the Org Chart, somebody has added a line under Ada\'s name: "Data Analyst (still)".' },
    {
      t: 'end',
      title: 'Not guilty! (Call me.)',
      text: "Action items: Turn the warehouse on (Wren). Put a name on every number (everyone). Read Mateo's notebook (everyone, it is eleven pages). Vacuum (Dispo). Follow up (Ada).",
    },

    // Closing card
    {
      t: 'wrap',
      line: 'Closed. Four hearings. Every agent kept its job, and so did you.',
      steps: [
        { t: 'scene', spot: 'witness' },
        { t: 'say', who: 'dispo', text: 'I made a report about the verdict. It has one page and one number, and it says who to call.' },
        { t: 'say', who: 'dispo', pose: 'sweat', text: 'I did not fire the cannon.' },
        { t: 'narrate', text: 'It is quiet for a moment.' },
        { t: 'say', who: 'dispo', pose: 'happy', text: 'I am going to fire the cannon.' },
        { t: 'narrate', text: '*fwoomp* It fires all of it.' },
      ],
    },
  ],
};
