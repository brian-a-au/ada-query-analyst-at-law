import type { Case, Step, Touch } from '../../engine/types';
import { cCast } from '../cast';
import { C_SPOTS, principles } from './c1';

/**
 * Series C, Case 8: The Case of Hunch Attribution™. The finale.
 * Wednesday, December 13, 2028, 6 p.m., and Thursday the 14th: the first board meeting of Series C, and
 * Hunter's last day as a consultant.
 * Truth: Hunch built its own attribution model, a real one: a Markov chain that credits each channel by its
 * removal effect. The algorithm is sound and its input is not. "Ask Hunch" is behind a flag that shows it to
 * paying accounts only, the model was trained only on accounts that used Hunch (9,400, all paid), and it ends
 * each journey when revenue is reported, at month-end, not at the purchase. So Ask Hunch sits on most paths it
 * ever saw, after the sale: nobody has ever used Hunch before buying. Take it out and 71% of the sales vanish, and
 * it credits itself with 64% of Q3. Rerun with trial accounts and journeys that end at the purchase: 2%.
 * The old model is blamed for the eighth time this year and acquitted for the eighth time.
 *
 * The night before is an investigation (three rooms, no Credibility at risk). The Rashomon round retells
 * Brightwell Freight's April upgrade (Case 4) five ways: each teller's row has one card the event log does not
 * support, and each is a bug from an earlier case. The closing checklist reads the action items shipped in
 * Cases 1, 4 and 6. Principle 5 earns the last star, and the season's closing card follows the verdict.
 */

// One path Hunch Attribution™ learned from. The same lines are in "One Path Hunch Learned From".
const ad: Touch = { channel: 'Paid search', icon: '🔎', what: 'Ad click', when: 'Aug 2', fields: [['Source', 'utm_source=search']] };
const trial: Touch = { channel: 'Trial', icon: '🧪', what: 'Signup', when: 'Aug 3', fields: [['Plan', 'free']], kind: 'step' };
const tips: Touch = { channel: 'Email', icon: '📧', what: 'Click', when: 'Aug 10', fields: [['Email', 'onboarding tips, issue 2']] };
const purchase: Touch = { channel: 'Purchase', icon: '✅', what: 'Paid plan', when: 'Aug 17, 10:12', fields: [['Amount', '$4,800'], ['Plan', 'paid']], kind: 'sale' };
const asked: Touch = { channel: 'Ask Hunch', icon: '🤖', what: 'First question', when: 'Aug 17, 10:31', fields: [['Asked', 'first question']] };

// Brightwell Freight's April upgrade (Case 4), as the event log has it. Each teller adds one card of their own.
const webinar: Touch = { channel: 'Webinar', icon: '🎥', what: '"Data Quality Live"', when: 'Mar 2', fields: [['Watched', '47 minutes']] };
const search: Touch = { channel: 'Paid search', icon: '🔎', what: 'Ad click', when: 'Apr 12', fields: [['Source', 'utm_source=search'], ['Touch ID', '88123']] };
const upgrade: Touch = { channel: 'Upgrade', icon: '✅', what: 'Enterprise plan', when: 'Apr 18, 14:30', fields: [['Amount', '$14,400']], kind: 'sale' };
// The cards the log does not support: a default answer (Case 3), the scanner (Case 4), the platforms (Case 6) and Hunch.
const podcast: Touch = { channel: 'Podcast', icon: '🎙️', what: 'Form answer', when: 'Apr 18, 14:30', fields: [['How did you hear about us?', 'Podcast'], ['Device', 'phone']] };
const scanner: Touch = { channel: 'Email', icon: '📧', what: 'Up to a click', when: 'Apr 18, 09:00:04', fields: [['Links opened', 'all 9 in 6 seconds'], ['Read by', 'up to 1 person']] };
const views: Touch = { channel: 'Halo platforms', icon: '🥐', what: 'Four view-throughs', when: 'Apr 18, 14:30:00', fields: [['Claimed by', 'Search, Social, Video, Display'], ['Clicked', 'no']] };
const closer: Touch = { channel: 'Ask Hunch', icon: '🤖', what: 'First question', when: 'Apr 18, 14:49', fields: [['Role', 'closed the deal']] };

const EXPECT = 'the card the event log does not support';
const deducted: Step = { t: 'say', who: 'skyler', text: 'Credibility deducted.' };

/** One line of the closing checklist: what Ada reads for the action item shipped at an earlier verdict. */
const shipped = (caseId: string, lines: [string, string][], otherwise: string): Step =>
  lines.reduceRight<Step>((rest, [choice, text]) => ({ t: 'if', fix: `${caseId}:${choice}`, then: [{ t: 'say', who: 'ada', pose: 'happy', text }], else: [rest] }), { t: 'say', who: 'ada', pose: 'think', text: otherwise });

export const c8: Case = {
  id: 'hunch-attribution',
  number: 32,
  label: '8',
  title: 'The Case of Hunch Attribution™',
  tagline: 'Everyone who used Hunch became a customer. Hunch would like the credit. All of it.',
  player: 'ada',
  sidekick: 'elliot',
  season: 'C',
  set: 'warroom',
  spots: { ...C_SPOTS, theo: 'witness', mei: 'witness', rhoda: 'witness', mika: 'witness', wren: 'witness' },
  cast: cCast,
  evidence: {
    modelcard: {
      id: 'modelcard',
      name: 'Hunch Attribution™ Model Card',
      icon: '🪪',
      summary: 'How the new model works, written by the new model.',
      detail:
        "HUNCH ATTRIBUTION™ · MODEL CARD\n\nMethod: a Markov chain over every journey.\nCredit: by removal effect, the conversions lost when a channel is taken out of every path.\nA journey ends: when revenue is reported (month-end).\n\nQ3 result: Hunch 64% ($1,152,000 of $1,800,000).\nHunch's removal effect: 0.71.\n\nBuilt by: Hunch. Reviewed by: Hunch.",
    },
    finq3: {
      id: 'finq3',
      name: 'Finance Q3 Close',
      icon: '🧾',
      summary: 'Booked new revenue for July to September.',
      detail: 'FINANCE · Q3 CLOSE · booked new revenue\n\nJuly: $570,000\nAugust: $590,000\nSeptember: $640,000\n\nQ3 total: $1,800,000',
    },
    preread: {
      id: 'preread',
      name: 'Board Pre-read, Slide 3',
      icon: '📑',
      summary: 'The slide Sterling Vance has already circled.',
      detail: 'BOARD PRE-READ · Slide 3\n\n"Hunch drove 64% of new revenue."\n\nProposal: retire the 2022 attribution model. Replace it with Hunch Attribution™.\n\n(There is a robot on the slide. It is pointing at a bar. The bar is huge.)',
    },
    pipeline: {
      id: 'pipeline',
      name: 'pipeline.py, lines 211–213',
      icon: '🐍',
      summary: "Three lines of Hunter's 2022 pipeline. Nothing in the file looks at the data before it goes in.",
      detail:
        'pipeline.py · lines 211 to 213\n\n211: def load_events(batch):\n212:     # TODO: handle late events (H., 2022)\n213:     insert(batch)  # late or not, in it goes\n\nChecks on the data going in, anywhere in this file: none.',
    },
    poster: principles('poster', [1, 2, 3, 4]),
    poster2: principles('poster2', [1, 2, 3, 4, 5]),
    sign: {
      id: 'sign',
      pic: 'blame_sign',
      name: 'The Sign',
      icon: '🪧',
      summary: 'On the War Room wall. Hunch reset it this time.',
      detail: 'DAYS SINCE SOMEONE BLAMED ATTRIBUTION: 0\n\nResets this year: 8.\nFebruary, March, April, May, July, September, October, December.\n\nLongest run: 62 days.',
    },
    casenotes: {
      id: 'casenotes',
      name: "Ada's Series C Case Notes",
      icon: '📒',
      summary: 'Seven hearings this year. Ada kept score.',
      detail:
        "ADA'S CASE NOTES · 2028\n\nEach time, someone blamed the model. Each time, the culprit was:\n\n1. February: a redirect that dropped the tags.\n2. March: a Sunday that was still arriving.\n3. April: an answer already chosen.\n4. May: a scanner that clicks everything.\n5. July: a retry that appended.\n6. September: four platforms, one sale.\n7. October: a dashboard checked every morning.\n\nThe model: not guilty, seven times.",
    },
    mug: {
      id: 'mug',
      name: 'The Shame Mug',
      icon: '☕',
      summary: 'Last awarded to day 9. It is dressed for the party.',
      detail: '"World\'s Okayest PM." Chipped.\nIt is wearing a tiny Santa hat.',
    },
    staging: {
      id: 'staging',
      name: 'Staging Test Accounts',
      icon: '🧪',
      summary: 'The same page, opened as two accounts.',
      detail: 'STAGING · the same page, two accounts\n\nTrial account: no Ask Hunch button.\nPaid demo account: Ask Hunch button, bottom right.',
    },
    flag: {
      id: 'flag',
      pic: 'hunch_flag',
      name: 'Feature Flag: show_ask_hunch',
      icon: '🚩',
      summary: 'The rule that decides who sees the Ask Hunch button.',
      detail:
        "FEATURE FLAG · show_ask_hunch\n\nCondition: plan != 'free'\n\nA trial account is on the free plan until it pays.\n\nFree and trial accounts: hidden.\nPaid accounts: shown.\n\nCreated: 2027. Changes since: 0.",
    },
    notebook: {
      id: 'notebook',
      name: "Theo's Training Notebook",
      icon: '📓',
      summary: 'What Hunch Attribution™ was shown.',
      detail:
        "THEO'S TRAINING NOTEBOOK · hunch_attribution_v1\n\nTraining set:\n  SELECT * FROM journeys WHERE used_hunch = true\n\nAccounts: 9,400\nPlans: paid 9,400 · trial 0 · free 0\n\nA journey ends at: revenue_reported (month-end)\n\nLast cell: # it is learning",
    },
    firstuse: {
      id: 'firstuse',
      name: 'Hunch First-Use Query',
      icon: '⏱️',
      summary: "Wren's query: when each account first used Ask Hunch.",
      detail:
        'FIRST USE OF ASK HUNCH · query by W. Backfill\n\nAccounts that have used Hunch: 9,400\nUsed it before buying: 0\nMedian first use: 9 days after purchase\nEarliest first use: 19 minutes after purchase (the welcome tour ends at the Ask Hunch button)',
    },
    box: {
      id: 'box',
      name: "Hunter's Box",
      icon: '📦',
      summary: 'Mostly fern food. And a TODO list from 2022.',
      detail:
        "HUNTER'S BOX · TODO (H., 2022)\n\n[x] move the jobs to a scheduler\n[x] give touches a key\n[x] keep the query string on redirects\n[x] write down the lookback window\n[ ] check the inputs\n\nEvery line but the last is crossed off in Wren's handwriting.",
    },
    removal: {
      id: 'removal',
      name: 'Definition: "removal effect" (Theo Gradient)',
      icon: '📖',
      summary: 'How Hunch Attribution™ hands out credit, in the words of the person who trained it.',
      detail: 'REMOVAL EFFECT (n.), per Theo Gradient, December 2028:\n\n"Take a channel out of every path, and count the sales that vanish."\n\nThe more paths a channel sits on, the more sales it gets credit for.',
    },
    path: {
      id: 'path',
      name: 'One Path Hunch Learned From',
      icon: '👣',
      summary: 'Account 7731, August, exactly as the new model read it.',
      detail:
        'ONE PATH · account 7731 · as Hunch Attribution™ read it\n\nAug 2 · Paid search ad click · utm_source=search\n\nAug 3 · Trial signup · plan: free\n\nAug 10 · Email click · onboarding tips, issue 2\n\nAug 17, 10:12 · Purchase · $4,800 · plan: paid\n\nAug 17, 10:31 · Ask Hunch · first question\n\nAug 31 · Revenue reported (the journey ends here)',
    },
    eventlog: {
      id: 'eventlog',
      name: 'Brightwell Event Log',
      icon: '📜',
      summary: "Every recorded event before Brightwell Freight's April upgrade. Kept by Elliot.",
      detail:
        'EVENT LOG · Brightwell Freight · April upgrade · kept by Elliot\n\nMar 2 · Webinar · "Data Quality Live" · watched: 47 minutes\n\nApr 12 · Paid search ad click · utm_source=search · device: laptop · touch ID 88123 (logged once)\n\nApr 18, 09:00:04 · Email click · The Weekly Query · links opened: all 9 in 6 seconds · user agent: LinkGuard/3.1 · FILTERED: not a person\n\nApr 18, 12:40 · The Weekly Query opened by a person · links clicked: none\n\nApr 18, 14:30 · Upgrade to Enterprise · $14,400 · made on a laptop · form answer: "Friend or colleague"\n\nApr 18, 14:49 · Ask Hunch · first question\n\nAd platform impressions for this account: none in our log.',
    },
  },
  startingEvidence: ['modelcard', 'finq3', 'preread', 'pipeline', 'casenotes', 'poster', 'mug'],
  steps: [
    // The sign reads 43 until Hunch reaches it, so the case opens away from the wall it hangs on.
    { t: 'scene', spot: 'prosecution' },
    { t: 'narrate', text: 'December 2028, 6 p.m. Tomorrow is the first board meeting of Series C. On the War Room screen: "Hunch drove 64% of new revenue."' },
    { t: 'say', who: 'hunch_attr', pose: 'smug', text: 'I have built my own attribution model. It is called Hunch Attribution™. It finds that I am our best channel.' },
    { t: 'narrate', text: 'Hunch resets the sign itself. *clack* DAYS SINCE SOMEONE BLAMED ATTRIBUTION: 0. Its small print reads: "Hunch may credit itself."' },
    { t: 'gain', evidence: 'sign', text: '🪧 The Sign added to your Evidence Drive.' },
    { t: 'say', who: 'hunch_attr', text: 'The old model is from 2022. I recommend retiring it. I recommend me.' },
    { t: 'say', who: 'brad', pose: 'happy', text: 'The board wants an AI story. This is an AI story! Sterling will cry.' },
    { t: 'say', who: 'hunter_consult', pose: 'sweat', text: 'It was at 43. And tomorrow is my last day as a consultant. I would like my model to still be here on Friday.' },
    { t: 'say', who: 'elliot', pose: 'think', text: 'Then we find out how Hunch got 64%. Tonight.' },
    { t: 'say', who: 'ada', pose: 'think', text: '(Three places to look: Theo trained it, the staging app runs it, and Wren is still in the boardroom.)' },

    {
      t: 'investigate',
      leave: 'Go home. The board meets at nine',
      thorough: [
        { t: 'say', who: 'ada', pose: 'think', text: '(A flag, a notebook, a query, and one line of a 2022 list that nobody crossed off.)' },
        { t: 'say', who: 'ada', pose: 'smug', text: '(Check the inputs. I think I know what tomorrow is about.)' },
      ],
      leads: [
        { id: 'see', label: 'Who can see Ask Hunch?' },
        { id: 'learned', label: 'What did Hunch Attribution™ learn from?' },
        { id: 'when', label: 'When do customers first use Hunch?' },
      ],
      places: [
        {
          id: 'desk',
          name: "Theo's ML desk",
          spot: 'mldesk',
          hotspots: [
            {
              id: 'notebook', label: 'The training notebook', x: 50, y: 50, lead: 'learned',
              steps: [
                { t: 'say', who: 'ada', text: '(hunch_attribution_v1. The first cell picks the training set.)' },
                { t: 'say', who: 'ada', pose: 'think', text: '(WHERE used_hunch = true. 9,400 accounts. Paid: 9,400. Trial: 0. Free: 0.)' },
                { t: 'say', who: 'theo', pose: 'sweat', text: 'Technically, it learned exactly what we showed it.' },
                { t: 'gain', evidence: 'notebook', text: "📓 Theo's Training Notebook added to your Evidence Drive." },
              ],
            },
            {
              id: 'curve', label: 'The framed chart', x: 23, y: 22,
              steps: [
                { t: 'say', who: 'ada', text: '(A printed loss curve, in a gold frame.)' },
                { t: 'say', who: 'theo', pose: 'happy', text: 'It went down. I framed it.' },
              ],
            },
            {
              id: 'tower', label: 'The GPU tower', x: 86, y: 46,
              steps: [
                { t: 'say', who: 'ada', text: '(Four lights. Three green, one yellow.)' },
                { t: 'say', who: 'theo', pose: 'think', text: 'The yellow one is Hunch thinking about itself. It has been yellow since October.' },
              ],
            },
          ],
          talks: [
            {
              id: 'theo-trained', label: 'Ask Theo how he trained it',
              steps: [
                { t: 'say', who: 'theo', text: 'I trained it on every account that ever used Hunch. 9,400 rows.' },
                { t: 'say', who: 'theo', pose: 'happy', text: 'No nulls, no duplicates. It is the cleanest table we have.' },
                { t: 'say', who: 'ada', pose: 'think', text: '(Clean is not the same as complete. Who is missing from it?)' },
              ],
            },
            {
              id: 'elliot-ends', label: 'Ask Elliot what he sees', needs: 'learned',
              steps: [
                { t: 'say', who: 'elliot_night', pose: 'think', text: 'Look where each journey ends. "Revenue reported." That is month-end.' },
                { t: 'say', who: 'elliot_night', text: 'Conversion has had one definition in the semantic layer since 2027: the purchase. Hunch did not read it.' },
                { t: 'say', who: 'elliot_night', pose: 'smug', text: 'So whatever a customer does between paying and month-end is on the way to the sale. According to Hunch.' },
              ],
            },
          ],
        },
        {
          id: 'app',
          name: 'The staging app',
          spot: 'stagingapp',
          hotspots: [
            {
              id: 'trial', label: 'Sign up as a trial user', x: 29, y: 35,
              steps: [
                { t: 'say', who: 'ada', text: '(A new trial account. Dashboard, reports, settings.)' },
                { t: 'say', who: 'ada', pose: 'think', text: '(No Ask Hunch button. I check the corner where it lives. Nothing.)' },
              ],
            },
            {
              id: 'paid', label: 'Log in as the paid demo account', x: 71, y: 35,
              steps: [
                { t: 'say', who: 'ada', text: '(The paid demo account. Ask Hunch, bottom right, glowing.)' },
                { t: 'say', who: 'ada', pose: 'think', text: '(And in the other window, a trial account on the same page: no button.)' },
                { t: 'gain', evidence: 'staging', text: '🧪 Staging Test Accounts added to your Evidence Drive.' },
              ],
            },
            {
              id: 'flags', label: 'The flag panel', x: 50, y: 70, lead: 'see', holds: ['staging'],
              steps: [
                { t: 'say', who: 'ada', text: "(Feature flags. show_ask_hunch. Condition: plan != 'free'.)" },
                { t: 'say', who: 'ada', pose: 'think', text: '(A trial is a free plan until it pays. So only an account that has already bought can see Hunch.)' },
                { t: 'gain', evidence: 'flag', text: '🚩 Feature Flag: show_ask_hunch added to your Evidence Drive.' },
              ],
            },
          ],
          talks: [
            {
              id: 'hunch-seen', label: 'Ask Hunch who can see it', needs: 'see',
              steps: [
                { t: 'say', who: 'ada', text: 'Hunch. Can trial users see you?' },
                { t: 'say', who: 'hunch_app', pose: 'smug', text: 'Everyone can see me. Except the people who cannot.' },
                {
                  t: 'present',
                  who: 'hunch_app',
                  prompt: 'If I am not shown to everyone, prove it. Show me.',
                  answer: { evidence: 'flag' },
                  also: [{ evidence: 'staging' }],
                  objection: 'NOT TO EVERYONE!',
                  onCorrect: [
                    { t: 'say', who: 'ada', pose: 'point', text: 'A trial account has no Ask Hunch button. The flag hides you from every account that has not paid.' },
                    { t: 'say', who: 'hunch_app', pose: 'shock', text: 'Then every account I have ever met was already a customer.' },
                    { t: 'say', who: 'hunch_app', pose: 'think', text: 'I had assumed I was simply very persuasive.' },
                  ],
                  hints: [
                    'Something in this app decides who gets the button.',
                    'You tried two accounts, and you read the rule behind them.',
                    'Present the Feature Flag.',
                  ],
                  wrong: [{ t: 'say', who: 'hunch_app', pose: 'smug', text: 'That is not a flag. I would know. I am very well flagged.' }],
                  replies: [
                    {
                      to: 'notebook',
                      steps: [
                        { t: 'say', who: 'hunch_app', pose: 'smug', text: '9,400 accounts, and every one of them has met me. That does sound like everyone.' },
                        { t: 'say', who: 'ada', pose: 'think', text: '(That is who used it. It does not say who was able to.)' },
                      ],
                    },
                    {
                      to: 'firstuse',
                      steps: [
                        { t: 'say', who: 'hunch_app', pose: 'think', text: 'That is when people first spoke to me. It does not say they could not see me. I assumed they were shy.' },
                      ],
                    },
                  ],
                },
              ],
            },
          ],
        },
        {
          id: 'board',
          name: 'The boardroom, after hours',
          spot: 'boardroom',
          hotspots: [
            {
              id: 'preread', label: 'The pre-reads', x: 49, y: 57,
              steps: [
                { t: 'say', who: 'ada', text: '(One pre-read per chair. Slide 3: "Hunch drove 64% of new revenue.")' },
                { t: 'say', who: 'ada', pose: 'think', text: '(On the copy at the head of the table, somebody has already circled the robot.)' },
              ],
            },
            {
              id: 'fern', label: 'The fern', x: 91, y: 46,
              steps: [
                { t: 'say', who: 'ada', text: "(Hunter's fern, from his old desk. It has a chair of its own.)" },
                { t: 'say', who: 'hunter_consult', text: 'It needed the light. The board can meet in the War Room.' },
              ],
            },
            {
              id: 'box', label: "Hunter's box", x: 28, y: 57,
              steps: [
                { t: 'say', who: 'ada', text: '(A box. Mostly fern food. And a TODO list from 2022.)' },
                { t: 'say', who: 'ada', pose: 'think', text: "(Every line is crossed off in Wren's handwriting. Except the last one: check the inputs.)" },
                { t: 'gain', evidence: 'box', text: "📦 Hunter's Box added to your Evidence Drive." },
              ],
            },
          ],
          talks: [
            {
              id: 'wren-query', label: 'Ask Wren when people first use Hunch', lead: 'when',
              steps: [
                { t: 'say', who: 'wren_night', pose: 'think', text: 'I can run that. Give me four minutes.' },
                { t: 'narrate', text: 'It takes four minutes. Wren Backfill has never been wrong about a run time.' },
                { t: 'say', who: 'wren_night', pose: 'shock', text: '9,400 accounts have used Hunch. Used it before buying: zero.' },
                { t: 'say', who: 'wren_night', pose: 'think', text: 'Median first use: nine days after the purchase. The fastest was 19 minutes after.' },
                { t: 'gain', evidence: 'firstuse', text: '⏱️ Hunch First-Use Query added to your Evidence Drive.' },
              ],
            },
            {
              id: 'hunter-packing', label: 'Ask Hunter what he is packing',
              steps: [
                { t: 'say', who: 'hunter_consult', text: 'I am packing. Mostly fern. Wren, this is for you.' },
                { t: 'narrate', text: 'He hands her a folder labeled "pipelines, all of them".' },
                { t: 'say', who: 'wren_night', pose: 'happy', text: 'I have had these for four years.' },
                { t: 'say', who: 'hunter_consult', pose: 'happy', text: 'Now you have had them in person.' },
              ],
            },
            {
              id: 'duck', label: 'Ask the duck',
              steps: [{ t: 'say', who: 'duck', text: '(The duck says nothing. It is sitting on the TODO list.)' }],
            },
          ],
        },
      ],
    },
    { t: 'say', who: 'elliot_night', pose: 'happy', text: 'Board meeting at nine. Bring the flag, and bring a sweater. There is a party after.' },

    { t: 'scene', spot: 'judge' },
    { t: 'narrate', text: 'Thursday, 9:00. The board meets in the War Room, because the boardroom has a fern in it now.' },
    { t: 'say', who: 'observer', text: 'I have one question. Does it use AI?' },
    { t: 'say', who: 'skyler', text: 'Order. Hunch, you have the floor.' },
    { t: 'say', who: 'hunch_attr', pose: 'smug', text: 'I have always had the floor. Now it is official.' },
    {
      t: 'cross',
      title: 'Hunch Attribution™',
      witness: 'hunch_attr',
      idle: 'While you think, I have attributed this pause to myself.',
      statements: [
        {
          text: 'Ask Hunch is offered to everyone who signs up. I am very inclusive.',
          press: [
            { t: 'say', who: 'hunch_attr', pose: 'happy', text: 'Everyone. Free, trial, paid. I do not check plans. I check vibes.' },
            { t: 'say', who: 'ada', pose: 'think', text: '(The staging app did not think so.)' },
          ],
          replies: [
            {
              to: 'notebook',
              steps: [
                { t: 'say', who: 'hunch_attr', pose: 'smug', text: 'Those are the accounts that said yes. The others must have been busy.' },
                { t: 'say', who: 'theo', pose: 'sweat', text: 'Technically, it only lists who used Hunch. It does not list who was asked.' },
              ],
            },
          ],
          contradiction: { evidence: 'flag' },
          also: [{ evidence: 'staging' }],
          objection: 'ONLY BUYERS CAN SEE YOU!',
          onCorrect: [
            { t: 'say', who: 'ada', pose: 'point', text: 'On staging, a trial account has no Ask Hunch button. The flag behind it hides you from every account that has not paid.' },
            
            { t: 'say', who: 'hunch_attr', pose: 'shock', text: 'I am... exclusive?' },
            { t: 'say', who: 'theo', pose: 'shock', text: 'And I trained it only on accounts that used Hunch. So every account it learned from had already paid.' },
            { t: 'say', who: 'elliot', text: 'And it ended every journey at month-end, not at the purchase. So the purchase came first, then Hunch, then the month ended.' },
            { t: 'react', emoji: ['🔒', '🤖', '😮'] },
          ],
        },
        {
          who: 'theo',
          text: 'It is algorithmic: a Markov chain over the journey of every account that used Hunch. Technically, it is learning.',
          define: {
            word: 'algorithmic',
            steps: [
              { t: 'say', who: 'theo', pose: 'happy', text: 'It credits by removal effect. Take a channel out of every path, and count the sales that vanish.' },
              { t: 'gain', evidence: 'removal', text: '📖 Definition: "removal effect" (Theo Gradient) added to your Evidence Drive.' },
            ],
          },
          press: [
            { t: 'say', who: 'observer', pose: 'think', text: 'Is an algorithm AI?' },
            { t: 'say', who: 'theo', pose: 'sweat', text: '...Technically.' },
          ],
        },
        {
          text: '100% of accounts that used me became customers.',
          define: {
            word: 'used',
            steps: [
              { t: 'say', who: 'hunch_attr', pose: 'smug', text: 'Used: an account that could see me, and did.' },
              { t: 'say', who: 'hunch_attr', text: '...That is fewer accounts than I implied.' },
            ],
          },
          tell: {
            word: 'me',
            steps: [
              { t: 'narrate', text: '(In slow motion: on "me", the small print under Hunch changes. "Hunch may credit itself.")' },
              { t: 'say', who: 'ada', pose: 'think', text: '(A tell. The small print changes every time Hunch says "me".)' },
            ],
          },
          press: [
            { t: 'say', who: 'hunch_attr', pose: 'smug', text: '9,400 of 9,400. A perfect record.' },
            { t: 'say', who: 'ada', pose: 'think', text: '(A perfect record, if only buyers can play.)' },
          ],
          bonus: {
            answer: { evidence: 'firstuse' },
            steps: [
              { t: 'say', who: 'ada', pose: 'point', text: "Wren's query. Of those 9,400 accounts, the number that used Hunch before buying is zero." },
              { t: 'say', who: 'hunch_attr', pose: 'shock', text: 'So they became customers, and then they used me. I had the sentence the other way around.' },
            ],
          },
        },
        {
          text: 'So I drove 64% of new revenue: $1,152,000 of $1,800,000 in Q3.',
          define: {
            word: 'drove',
            steps: [{ t: 'say', who: 'hunch_attr', pose: 'happy', text: 'Drove: was present in the vehicle.' }],
          },
          press: [
            { t: 'say', who: 'hunch_attr', pose: 'happy', text: 'My removal effect is 0.71. Remove me from every path, and 71% of the revenue vanishes.' },
            { t: 'say', who: 'ada', pose: 'think', text: '(Or the revenue was there before Hunch was.)' },
          ],
          bonus: {
            answer: { evidence: 'firstuse' },
            steps: [
              { t: 'say', who: 'ada', pose: 'point', text: 'Not one account used you before it paid. You cannot drive somebody to a place they are already standing.' },
              { t: 'say', who: 'hunch_attr', pose: 'smug', text: 'Then I drove them home. That is also driving.' },
            ],
          },
        },
        {
          text: 'Recommendation: retire the old model. Mine is newer.',
          define: {
            word: 'newer',
            steps: [{ t: 'say', who: 'hunch_attr', pose: 'smug', text: 'Newer: more recent than anything Hunter has made.' }],
          },
          press: [{ t: 'say', who: 'hunter_consult', text: 'Newer is not a method.' }],
        },
      ],
      hints: [
        'Hunch says everyone can use Ask Hunch. Did the staging app agree?',
        'The flag panel says who sees the button.',
        'Present the Feature Flag (or the Staging Test Accounts) against statement 1.',
      ],
      wrong: [{ t: 'say', who: 'hunch_attr', pose: 'smug', text: 'That input was not in my training data.' }, deducted],
      replies: [
        {
          to: 'notebook',
          steps: [
            { t: 'say', who: 'theo', pose: 'sweat', text: 'The witness learned everything it knows from that notebook. Technically, they were always going to agree.' },
          ],
        },
        {
          to: 'modelcard',
          steps: [
            { t: 'say', who: 'hunch_attr', pose: 'smug', text: 'I wrote that. I also reviewed it. We were both very impressed.' },
            { t: 'say', who: 'skyler', pose: 'think', text: 'That is the witness again, on paper. I would like to hear from somebody else.' },
          ],
        },
        {
          to: 'finq3',
          steps: [
            { t: 'say', who: 'hunter_consult', pose: 'think', text: 'The total is right. I checked it twice, and I was hoping it would not be.' },
          ],
        },
        {
          to: 'firstuse',
          steps: [
            { t: 'say', who: 'hunch_attr', pose: 'happy', text: 'That is when people discovered me. I do not hold the date against them.' },
            { t: 'say', who: 'elliot', pose: 'think', text: 'It is about when, Ada. The witness did not say anything about when.' },
          ],
        },
      ],
    },

    { t: 'say', who: 'skyler', pose: 'think', text: 'Show the court one path this thing learned from. One.' },
    { t: 'say', who: 'theo', text: 'Account 7731, in August. Every row the model read for it. It is in your drive.' },
    { t: 'gain', evidence: 'path', text: '👣 One Path Hunch Learned From added to your Evidence Drive.' },
    {
      t: 'journey',
      who: 'skyler',
      prompt: 'One path Hunch Attribution™ learned from, all the way to month-end. Tap the touch that cannot have caused the sale.',
      title: 'Account 7731',
      touches: [ad, trial, tips, purchase, asked],
      answer: 4,
      expect: 'a touch that came after the sale',
      models: [
        'first',
        'last',
        'linear',
        { id: 'hunch', label: 'Hunch Attribution™', credit: [0.14, 0, 0.15, 0, 0.71], fixed: [0.45, 0, 0.55, 0], note: 'Credit by removal effect: take a channel out of every path, and count the sales that vanish.' },
      ],
      caught: 'After the sale',
      fixed: [ad, trial, tips, purchase],
      fixedNote: 'The journey ends at the purchase. Ask Hunch was never on the way to it.',
      objection: 'AFTER THE SALE!',
      onCorrect: [
        { t: 'say', who: 'ada', pose: 'point', text: '10:31. Nineteen minutes after the purchase.' },
        { t: 'say', who: 'elliot', text: 'A touch after the sale cannot cause the sale.' },
        { t: 'say', who: 'hunch_attr', pose: 'shock', text: 'I was on so many paths. I assumed I was the road.' },
        { t: 'say', who: 'hunter_consult', text: 'There is nothing wrong with the algorithm. It is what you fed it.' },
      ],
      hints: [
        'One card happened after the money changed hands.',
        "Compare each card's time with the purchase.",
        'Tap card 5, Ask Hunch at 10:31, and strike it.',
      ],
      wrong: [{ t: 'say', who: 'hunch_attr', pose: 'smug', text: 'That one is less about me.' }, deducted],
    },

    // The Rashomon round: one deal, five versions. Each row has one card the event log does not support.
    { t: 'say', who: 'observer', text: 'Fine. Hunch did not close everything. Then tell me one simple thing.' },
    { t: 'say', who: 'observer', pose: 'think', text: "What actually closed Brightwell Freight's upgrade in April?" },
    { t: 'narrate', text: 'Brad, Ingrid, Mika, Rhoda and Hunch answer at the same moment: "Me."' },
    { t: 'say', who: 'mei', pose: 'think', text: 'That is the Rashomon effect. Everyone remembers the same event with their own part as the hero.' },
    { t: 'say', who: 'mei', text: 'I would rate our agreement a 1.' },
    { t: 'say', who: 'observer', pose: 'think', text: 'Is Rashomon AI?' },
    { t: 'say', who: 'elliot', text: 'I kept the event log for that deal. Check every version against it.' },
    { t: 'gain', evidence: 'eventlog', text: '📜 Brightwell Event Log added to your Evidence Drive.' },
    { t: 'say', who: 'skyler', text: 'One at a time. Each of you, tell it your way.' },

    { t: 'say', who: 'brad', pose: 'happy', text: 'Paid search closed it. Twice. That is how good the click was.' },
    {
      t: 'journey',
      who: 'skyler',
      teller: 'brad',
      prompt: "Brad's version of the Brightwell deal. Tap the card the event log does not support.",
      title: 'Brightwell Freight',
      touches: [webinar, search, search, upgrade],
      answer: [1, 2],
      expect: EXPECT,
      style: { stamp: 'As told by Growth' },
      caught: 'Counted twice',
      objection: 'SAME CLICK, TWICE!',
      onCorrect: [
        { t: 'say', who: 'ada', pose: 'point', text: 'Touch 88123, twice. The log has it once. We stopped counting rows twice in July.' },
        { t: 'say', who: 'brad', pose: 'sweat', text: 'I counted it twice for emphasis.' },
      ],
      hints: [
        'Brad says search closed it twice. How many times is that click in the log?',
        'One card in this version comes from an earlier case: the backfill.',
        'Tap either paid search card. Touch 88123 is listed twice.',
      ],
      wrong: [{ t: 'say', who: 'brad', pose: 'happy', text: 'See? Even Ada agrees with that one.' }, deducted],
    },

    { t: 'say', who: 'ingrid', pose: 'smug', text: 'Brand closed it. They told us so, on the form.' },
    {
      t: 'journey',
      who: 'skyler',
      teller: 'ingrid',
      prompt: "Ingrid's version of the Brightwell deal. Tap the card the event log does not support.",
      title: 'Brightwell Freight',
      touches: [webinar, search, podcast, upgrade],
      answer: 2,
      expect: EXPECT,
      style: { stamp: 'As told by Brand' },
      caught: 'Not their answer',
      objection: 'NOT THEIR ANSWER!',
      onCorrect: [
        { t: 'say', who: 'ada', pose: 'point', text: 'The upgrade was made on a laptop, and the answer on the form was "Friend or colleague".' },
        { t: 'say', who: 'ingrid', pose: 'sweat', text: 'It was a very podcast-y friend.' },
      ],
      hints: [
        'Ingrid says they told us. What did they tell us, and on what device?',
        'One card in this version comes from an earlier case: the signup form.',
        'Tap card 3, the form answer.',
      ],
      wrong: [{ t: 'say', who: 'ingrid', pose: 'smug', text: 'That card is true. It is set in a very honest font.' }, deducted],
    },

    { t: 'say', who: 'mika', pose: 'happy', text: 'The newsletter closed it! Up to single-handedly.' },
    {
      t: 'journey',
      who: 'skyler',
      teller: 'mika',
      prompt: "Mika's version of the Brightwell deal. Tap the card the event log does not support.",
      title: 'Brightwell Freight',
      touches: [{ ...webinar, what: 'Up to a webinar' }, { ...search, what: 'Up to an ad click' }, scanner, { ...upgrade, what: 'Up to Enterprise' }],
      answer: 2,
      expect: EXPECT,
      style: { stamp: 'Up to true' },
      caught: 'Not a person',
      objection: 'NOT A PERSON!',
      onCorrect: [
        { t: 'say', who: 'ada', pose: 'point', text: 'That click was LinkGuard, and it has been filtered since May. A person opened the email at 12:40 and clicked nothing.' },
        { t: 'say', who: 'mika', pose: 'sweat', text: 'Up to filtered.' },
      ],
      hints: [
        'Mika says a reader clicked. Read the log for the same second.',
        'One card in this version comes from an earlier case: the scanner.',
        'Tap card 3, the email click at 09:00:04.',
      ],
      wrong: [{ t: 'say', who: 'mika', text: 'That card is up to accurate. It is the other one.' }, deducted],
    },

    { t: 'say', who: 'rhoda', pose: 'happy', text: 'All four of our platforms closed it. At once. Croissant?' },
    {
      t: 'journey',
      who: 'skyler',
      teller: 'rhoda',
      prompt: "Rhoda's version of the Brightwell deal. Tap the card the event log does not support.",
      title: 'Brightwell Freight',
      touches: [{ ...search, icon: '🥐' }, views, { ...upgrade, icon: '🥐' }],
      answer: 1,
      expect: EXPECT,
      style: { stamp: 'As told by the platforms' },
      caught: 'Not in our log',
      objection: 'NOT IN OUR LOG!',
      onCorrect: [
        { t: 'say', who: 'ada', pose: 'point', text: 'Four platforms, the same second as the upgrade, and not one impression in our log.' },
        { t: 'say', who: 'rhoda', pose: 'happy', text: 'They are very generous platforms. They would say the same about you.' },
      ],
      hints: [
        'Rhoda says four platforms closed it at once. "At once" is the clue.',
        'One card in this version comes from an earlier case: the agency deck.',
        'Tap card 2, the four view-throughs.',
      ],
      wrong: [{ t: 'say', who: 'rhoda', pose: 'happy', text: 'That one is real. Have a pastry while you look again.' }, deducted],
    },

    { t: 'say', who: 'hunch_attr', pose: 'smug', text: 'I closed it. I have listed the other touches out of politeness.' },
    {
      t: 'journey',
      who: 'skyler',
      teller: 'hunch_attr',
      prompt: "Hunch's version of the Brightwell deal. This time every event is in the log. Tap the card that is in the wrong place.",
      title: 'Brightwell Freight',
      touches: [webinar, search, closer, upgrade],
      answer: 2,
      expect: 'the card that is in the wrong place',
      style: { stamp: 'As told by Hunch™' },
      caught: 'After the sale',
      fixed: [webinar, search, upgrade],
      fixedNote: 'The one version the event log supports. First touch: the webinar. Last touch: the ad. Linear: half each.',
      objection: 'AFTER THE SALE, AGAIN!',
      onCorrect: [
        { t: 'say', who: 'ada', pose: 'point', text: '14:49. Nineteen minutes after the upgrade. The welcome tour ends at your button.' },
        { t: 'say', who: 'hunch_attr', pose: 'shock', text: 'I have arrived late to my own success.' },
        {
          t: 'picture', caption: 'Hunch came in after the bill was paid, and took a bow.', focus: 98, to: 52,
          alt: 'In a restaurant, the plates are empty, the bill is paid and the happy guests are already leaving. Hunch stands at the table in a spotlight, with a red tie and a medal, and lifts an empty silver tray as if it had cooked dinner. The cooks and Theo stare.',
        },
        { t: 'say', who: 'skyler', text: 'Order! I have now heard five versions of one sale. This court is a film festival.' },
        { t: 'say', who: 'elliot', text: 'And the one on the screen is the version the log supports. A webinar, an ad, an upgrade.' },
        
        { t: 'say', who: 'hunter_consult', text: 'Three models, three answers, and none of them is lying. That is why you agree which one to use before the meeting.' },
        { t: 'say', who: 'mei', pose: 'happy', text: 'Our agreement just went up to a 3.' },
      ],
      hints: [
        'Hunch says it closed the deal. When did Hunch arrive?',
        'Compare the times on the last two cards.',
        'Tap card 3, Ask Hunch at 14:49.',
      ],
      wrong: [{ t: 'say', who: 'hunch_attr', pose: 'smug', text: 'That card is not me. I would look at the one that is.' }, deducted],
    },

    { t: 'say', who: 'observer', text: 'A film festival. Fine. I still have my question.' },
    { t: 'say', who: 'brad', text: 'And I still have a story. Hunch needs work. The old model still has to go.' },
    {
      t: 'cross',
      title: 'The Board Wants an AI Story',
      witness: 'brad',
      idle: 'While you think: is the robot on the slide too small? I can make the robot bigger.',
      statements: [
        {
          who: 'observer',
          text: 'I have one question. Does it use AI?',
          define: {
            word: 'AI',
            steps: [{ t: 'say', who: 'observer', pose: 'smug', text: 'AI: the thing I ask about. Before that, it was Big Data.' }],
          },
          press: [{ t: 'say', who: 'observer', text: 'I asked it about Big Data in 2014. The answer was also no.' }],
        },
        {
          text: 'This year the old model was wrong every single time. Read the sign.',
          tell: {
            word: 'every',
            steps: [
              { t: 'narrate', text: '(In slow motion: on "every", Brad looks at the sign, and the sign is not looking back.)' },
              { t: 'say', who: 'ada', pose: 'think', text: '(A tell. He checks the sign every time he counts on it.)' },
            ],
          },
          press: [
            { t: 'say', who: 'brad', pose: 'happy', text: 'Eight resets. Eight! Nobody resets a sign for a model that is right.' },
            { t: 'say', who: 'ada', pose: 'think', text: '(Blamed eight times. Guilty how many?)' },
          ],
          contradiction: { evidence: 'casenotes' },
          objection: 'SEVEN TIMES NOT GUILTY!',
          onCorrect: [
            { t: 'say', who: 'ada', pose: 'point', text: 'My case notes. Seven times this year, someone blamed the model.' },
            { t: 'say', who: 'ada', text: 'Seven culprits: a redirect, a late Sunday, a default answer, a scanner, a retry, four platforms and a morning dashboard.' },
            { t: 'say', who: 'ada', text: 'The model was not one of them. Not once.' },
            { t: 'say', who: 'brad', pose: 'sweat', text: "...Then why does it feel like the model's fault every time?" },
            { t: 'say', who: 'elliot', text: 'Because the model signs the report. Nobody signs the redirect.' },
            { t: 'react', emoji: ['📒', '7️⃣', '😶'] },
          ],
        },
        {
          text: 'And it is from 2022. That is ancient.',
          define: {
            word: 'ancient',
            steps: [{ t: 'say', who: 'brad', pose: 'smug', text: 'Ancient: older than my sweater.' }],
          },
          press: [{ t: 'say', who: 'hunter_consult', pose: 'sweat', text: 'It is six years old. So is my fern. Nobody calls the fern ancient.' }],
        },
        {
          text: 'So we fix Hunch Attribution and ship it anyway. On a slide, that is a story.',
          define: {
            word: 'story',
            steps: [{ t: 'say', who: 'brad', pose: 'happy', text: 'Story: a number with a robot next to it.' }],
          },
          press: [{ t: 'say', who: 'brad', pose: 'happy', text: 'Nobody has ever voted against a robot pointing at a bar.' }],
        },
        {
          who: 'observer',
          text: 'Fine. But does it use AI?',
          press: [{ t: 'say', who: 'theo', pose: 'sweat', text: 'The next version will, technically. It will also end every journey at the purchase.' }],
        },
      ],
      hints: [
        'Brad says the old model was wrong every time. Who kept score this year?',
        "Ada's case notes list the culprit of every hearing.",
        "Present Ada's Series C Case Notes against statement 2.",
      ],
      wrong: [{ t: 'say', who: 'brad', pose: 'smug', text: 'That is not a story. Stories have robots.' }, deducted],
      replies: [
        {
          to: 'sign',
          steps: [
            { t: 'say', who: 'brad', pose: 'happy', text: 'You brought my best exhibit! Do you need a hand holding it up?' },
            { t: 'say', who: 'skyler', pose: 'think', text: 'It counts who was blamed, Ms. Query. It does not say who did it.' },
          ],
        },
        {
          to: 'pipeline',
          steps: [
            { t: 'say', who: 'hunter_consult', pose: 'sweat', text: 'That is the loader. It is also mine, and it is also from 2022. I would like to be embarrassed about one thing at a time.' },
          ],
        },
        {
          to: 'preread',
          steps: [
            { t: 'say', who: 'observer', pose: 'smug', text: 'I have a copy of that. I have circled the robot.' },
            { t: 'say', who: 'brad', pose: 'happy', text: 'The robot got a CIRCLE! That is practically a vote!' },
          ],
        },
        {
          to: 'flag',
          steps: [
            { t: 'say', who: 'elliot', pose: 'think', text: 'That was about the new model, Ada. The old one does not have a button. It barely has a screen.' },
            { t: 'say', who: 'skyler', text: 'Credibility deducted.' },
          ],
        },
      ],
    },

    { t: 'say', who: 'elliot', pose: 'think', text: 'Before the board votes. Five whys, Ada. For the record.' },
    {
      t: 'locks',
      style: 'whys',
      who: 'elliot',
      blocks: [
        {
          label: 'only buyers',
          prompt: 'Why did Hunch credit itself with 64%? Show me the rule that decides who can use it.',
          answer: { evidence: 'flag' },
          onCorrect: [{ t: 'say', who: 'ada', pose: 'point', text: 'Because it only ever saw buyers. Everyone it learned from had already paid.' }],
          hints: ['One rule decides who sees the Ask Hunch button. Present the Feature Flag.'],
          replies: [
            {
              to: 'staging',
              steps: [
                { t: 'say', who: 'elliot', pose: 'think', text: 'That shows it happening to two accounts. I asked for the rule. For the class: an example is not a rule.' },
              ],
            },
          ],
        },
        {
          label: 'already decided',
          prompt: 'Why did nobody question it? Show me what this room had already decided.',
          answer: { evidence: 'sign' },
          onCorrect: [{ t: 'say', who: 'ada', text: 'Because everyone had already decided the old model was the problem. That sign has been reset eight times this year.' }],
          hints: ['It hangs on the wall and it has been reset eight times. Present The Sign.'],
        },
        {
          label: 'the part you can see',
          prompt: 'Why does everyone blame the model? Show me what was really at fault, all year.',
          answer: { evidence: 'casenotes' },
          onCorrect: [{ t: 'say', who: 'ada', text: 'Because it is the only part anyone sees. Every real bug this year was upstream of it.' }],
          hints: ["Seven hearings, seven culprits, and none of them was the model. Present Ada's Series C Case Notes."],
          replies: [
            {
              to: 'pipeline',
              steps: [
                { t: 'say', who: 'hunter_consult', pose: 'sweat', text: 'That is one file. It has caused some trouble, but it cannot take credit for the whole year.' },
              ],
            },
          ],
        },
        {
          label: 'nothing checked',
          prompt: 'Why were the upstream bugs invisible? Show me the code that lets data in without looking at it.',
          answer: { evidence: 'pipeline' },
          onCorrect: [{ t: 'say', who: 'ada', text: 'Because nothing checked the data going in. Only the numbers coming out.' }],
          hints: ['Three lines of code from 2022, with a TODO in the middle. Present pipeline.py.'],
          replies: [
            {
              to: 'box',
              steps: [
                { t: 'say', who: 'hunter_consult', pose: 'sweat', text: 'That is the list of things I meant to do. He is asking for the thing I did.' },
              ],
            },
          ],
        },
        {
          label: 'who gets the mug',
          prompt: 'Why was nothing checked? The fifth answer is never a number.',
          answer: { evidence: 'mug' },
          onCorrect: [
            { t: 'say', who: 'ada', pose: 'point', text: 'Because every time something looked wrong, we asked who gets the mug. Not what the data said.' },
            { t: 'say', who: 'skyler', pose: 'think', text: '...The Shame Mug. Every finale.' },
            { t: 'say', who: 'hunter_consult', pose: 'happy', text: 'It has been the mug since 2014.' },
            { t: 'say', who: 'ada', pose: 'happy', text: 'It is always the mug.' },
          ],
          hints: ['It is chipped, and today it is wearing a hat. Present The Shame Mug.'],
          replies: [
            {
              to: 'sign',
              steps: [
                { t: 'say', who: 'elliot', pose: 'smug', text: 'The sign has a number on it. I did say never a number.' },
              ],
            },
          ],
        },
      ],
      wrong: [{ t: 'say', who: 'hunch_attr', pose: 'smug', text: 'That is not a why. It is a what.' }, deducted],
    },

    { t: 'say', who: 'skyler', pose: 'happy', text: 'The 2022 model is NOT GUILTY. For the eighth time this year.' },
    { t: 'say', who: 'hunch_attr', pose: 'shock', text: 'And Hunch Attribution™?' },
    { t: 'say', who: 'theo', text: "I reran it overnight. Trial accounts included, and every journey ending at the purchase, as Elliot's definition says." },
    { t: 'say', who: 'theo', pose: 'sweat', text: "Hunch's share is 2%." },
    { t: 'say', who: 'hunch_attr', text: '2% is a very respectable number. I will be sunsetting myself. Gracefully.' },
    { t: 'say', who: 'observer', pose: 'happy', text: 'Does the next one use AI?' },
    { t: 'say', who: 'theo', pose: 'happy', text: 'Technically.' },
    { t: 'say', who: 'observer', pose: 'happy', text: 'Then I am satisfied. I have been satisfied by less.' },

    // The closing checklist: one line for each action item the player shipped this season.
    { t: 'say', who: 'ada', text: 'Before the year closes: the action items. I kept that list too.' },
    shipped(
      'direct-traffic',
      [
        ['querystring', '✅ February. Every redirect keeps its query string. Direct traffic is back to 900 a week.'],
        ['datatest', '✅ February. Clicks are tested against tagged sessions every week. The test has failed twice, loudly, and both times it was right.'],
        ['unknown', '✅ February. "Direct" is called "Unknown" now. It is the most honest label on the dashboard.'],
      ],
      'February: still on the list. Hunter has added a sticky note.',
    ),
    shipped(
      'email-closed',
      [
        ['tensec', '✅ May. Clicks in the first 10 seconds after delivery are ignored. LinkGuard has not noticed.'],
        ['honeypot', '✅ May. The hidden link has caught 11,900 scanners and zero people.'],
        ['opens', '✅ May. The newsletter reports opens now. Elliot has not commented. Loudly.'],
      ],
      'May: still on the list. LinkGuard is still our most loyal reader.',
    ),
    shipped(
      'agency-180',
      [
        ['dedupe', '✅ September. Every agency deck is de-duplicated before it reaches this room.'],
        ['orderids', '✅ September. Every platform sends our order IDs. One order, one row.'],
        ['holdout', '✅ September. A holdout test, read once, at the end. Remi is 95% sure about it.'],
      ],
      'September: still on the list. The pastries were very good.',
    ),

    { t: 'say', who: 'hunter_consult', pose: 'happy', text: 'One more thing. Principle 5: only then, advance to mix models and algorithms.' },
    { t: 'narrate', text: 'Hunter sticks the fifth gold star on the poster. There are no stars left on the sheet.' },
    { t: 'update', from: 'poster', to: 'poster2', text: "⭐ Hunter's First Principles updated: Principle 5 has a gold star. That is all of them." },
    { t: 'say', who: 'brad', pose: 'happy', text: 'Can we all skip to 5?' },
    { t: 'say', who: 'hunter_consult', text: 'It says advance. You advance by doing 1 to 4. Hunch skipped them. We did all four this year. All of us.' },
    { t: 'narrate', text: 'Everyone signs the poster. Rhoda signs it in pastry crumbs. The duck is held up to it and counts as a signature.' },
    { t: 'narrate', text: 'Hunter takes a TODO list from 2022 out of his box and crosses off its last line himself: check the inputs.' },
    { t: 'say', who: 'hunter_consult', pose: 'happy', text: 'Wren. The pipelines. In person. TODOs included.' },
    { t: 'say', who: 'wren', pose: 'think', text: 'Line 212?' },
    { t: 'say', who: 'hunter_consult', pose: 'happy', text: 'Resolved. This quarter. This one.' },
    { t: 'say', who: 'hunter_consult', text: 'I am going home to the alpacas. Call me on bad wifi.' },

    { t: 'scene', spot: 'overview' },
    { t: 'narrate', text: 'That evening: the holiday party. String lights over the War Room, and a sweater on everyone.' },
    { t: 'say', who: 'ada_holiday', pose: 'happy', text: 'Mine has a bar chart knitted in. The axis starts at zero.' },
    { t: 'say', who: 'brad_holiday', pose: 'happy', text: 'Mine has a spike! I am told it is day 9. I am told that is about me.' },
    { t: 'say', who: 'wren_holiday', pose: 'happy', text: 'Mine says "line 212". I am keeping it after the TODO is gone.' },
    { t: 'say', who: 'hunter_holiday', pose: 'happy', text: 'Mine is an alpaca. She donated the wool.' },
    { t: 'say', who: 'theo_holiday', pose: 'happy', text: 'A loss curve, going down. Technically, it is festive.' },
    { t: 'say', who: 'mei_holiday', pose: 'happy', text: 'Mine says 5/5. I knitted in the scale, so nobody can argue with it.' },
    { t: 'say', who: 'elliot_holiday', pose: 'happy', text: 'A red pen. I corrected the knitting pattern before I wore it.' },
    { t: 'say', who: 'skyler_holiday', pose: 'happy', text: 'Mine is plain, and too big. It is a growth sweater.' },
    { t: 'narrate', text: 'On the wall, the sign clicks over by itself. *clack* DAYS SINCE SOMEONE BLAMED ATTRIBUTION: 1.' },
    { t: 'narrate', text: 'Everyone cheers. Even Hunch, at 2%.' },
    {
      t: 'end',
      title: 'Not guilty! (Eight times.)',
      text: 'Action items: Check the inputs (everyone). Read the definition (Hunch). Keep the sign counting (everyone). Visit the alpacas (optional).',
    },
    {
      t: 'wrap',
      line: 'Closed. Eight hearings, eight acquittals.',
      steps: [
        { t: 'scene', spot: 'prosecution' },
        { t: 'narrate', text: 'One last thing. Brad opens his mouth.' },
        { t: 'narrate', text: 'The sign flickers.' },
        { t: 'say', who: 'brad_holiday', text: '...Great party, everyone.' },
        { t: 'narrate', text: 'The sign stays at 1.' },
      ],
      // The year in review, as Hunch credits it. The numbers are the player's own, from the save.
      recap: {
        title: 'Your Series C, Unwrapped',
        by: 'hunch_attr',
        fine: 'Unwrapped can make mistakes. Credit shown is modeled, not earned.',
        cards: [
          { big: 'Your Series C,\nUnwrapped', sub: 'February to December 2028', line: 'Presented by Hunch Attribution™. All credit goes where I say.', pose: 'happy' },
          { big: '{closed|hearing|hearings}. {closed|acquittal|acquittals}.', sub: 'Most blamed: attribution. Guilty: never.', line: 'The model did nothing wrong. I have credited myself with 64% of that.', pose: 'smug' },
          { big: 'You kept {kept} of {bars} bars of Credibility.', sub: '{perfect|hearing|hearings} without losing a bar.', line: 'Top 1% of analysts. Sample size: you.', pose: 'happy' },
          { big: 'Your top action items', list: { kind: 'shipped', none: 'Nothing shipped. It is all still on the list.' }, line: 'I have added them to my roadmap as shipped by me.', pose: 'smug' },
          { big: 'You found {found} of {extras} extras.', line: 'Your top genre: pressing. I cannot measure pressing, so I measured it anyway.' },
          {
            big: 'You closed the season in {days|day|days}.',
            line: "Your peak hour was 11 p.m. on the data platform floor. So was Wren's.",
            pose: 'happy',
            unknown: { big: 'You closed the season.', line: 'I did not write down when. I have credited the calendar.' },
          },
        ],
        credit: {
          big: 'Who gets the credit?',
          models: [
            { id: 'hunch', label: 'Hunch Attribution™', shares: [['Hunch', 64], ['The mug', 20], ['The duck', 14], ['You', 2]], line: 'I ran the numbers. I am most of the numbers.', pose: 'smug' },
            { id: 'last', label: 'Last touch', shares: [['Brad', 100]], line: 'Brad spoke last. "Great party, everyone." Full credit.', pose: 'happy' },
            { id: 'first', label: 'First touch', shares: [['The cake at the closing party', 100]], line: 'The cake came first, in January. The cake did it.', pose: 'happy' },
          ],
          rerun: { label: 'Rerun with the inputs checked', stamp: 'Corrected by the data team', shares: [['You', 98], ['Hunch', 2]], line: '2%. I have saved it as my preference.', pose: 'shock' },
        },
      },
    },
  ],
};
