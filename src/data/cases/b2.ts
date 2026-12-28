import type { Case, ChartView } from '../../engine/types';
import { aiCast as cast } from '../cast';
import { B_SPOTS } from './b1';

/**
 * Series B, Case 2: The Case of the Revenue That Hadn't Started.
 * The dollar is: signed, not started.
 * Truth: Q3 revenue in the deck is $4.3M. $300K of it comes from three
 * contracts signed in Q3 whose service starts in Q4. The revenue model starts
 * the clock at coalesce(service_start_date, signed_date), and the onboarding
 * tool leaves the start date NULL until the kickoff call has been held.
 * Fix: recognize revenue from the service start date, and never coalesce a date.
 */

function recog(v: ChartView) {
  const fromStart = v.from === 'start';
  return {
    head: ['Contracts', 'Signed', 'Service starts', 'Q3 revenue'],
    rows: [
      ['Customers already live', 'Earlier', 'By end of Q3', '$4.0M'],
      ['Brightwell', 'Sep 12', 'Dec 15', fromStart ? '$0' : '$110K'],
      ['Kestrel', 'Sep 20', 'Dec 8', fromStart ? '$0' : '$100K'],
      ['Northgate', 'Sep 28', 'Dec 20', fromStart ? '$0' : '$90K'],
      ['Q3 recognized revenue', '', '', fromStart ? '$4.0M' : '$4.3M'],
    ],
    hi: (fromStart ? [[1, 3], [2, 3], [3, 3], [4, 3]] : [[4, 3]]) as [number, number][],
  };
}

export const b2: Case = {
  id: 'revenue-not-started',
  number: 14,
  label: '2',
  season: 'B',
  set: 'dataroom',
  title: "The Case of the Revenue That Hadn't Started",
  tagline: 'Three customers are paying for a product they have not been shown yet.',
  player: 'ada',
  sidekick: 'hunch',
  spots: B_SPOTS,
  cast,
  evidence: {
    preread: {
      id: 'preread',
      name: "Pre-read: Request 19c, Q3 Revenue",
      icon: '📎',
      summary: 'Sent the night before. Nobody read it.',
      detail: "DILIGENCE PRE-READ · Request 19c\nFrom: Bea Novak, Vance Capital\n\nTopic: Q3 recognized revenue, $4.3M (slide 11).\nThree customers in Q3 revenue (Brightwell, Kestrel, Northgate) cannot log in.\n\nWhat I will ask:\n1. When does revenue start? Signature or service?\n2. Who sets the start date, and when?\n3. Join the contracts to the kickoff calls. One row per contract, please.\n\nEstimated reading time: 4 min. Median actual: 0.\nP.S. If anyone says \"obvious\", I will ask them to define it.",
    },
    deck: {
      id: 'deck',
      name: 'Investor Deck, Slide 11',
      icon: '📊',
      summary: 'The revenue slide.',
      detail: 'SERIES B DATA ROOM · Slide 11\n\n"Q3 recognized revenue: $4.3M."\n\nSource: fct_revenue (auto-generated).',
    },
    recog: {
      id: 'recog',
      name: 'Revenue Schedule',
      icon: '🧾',
      summary: 'Q3 revenue by contract, and when each service starts.',
      detail: 'Q3 revenue by contract. Fees are quarterly, and a quarter counts in full from its start date.\n\nYou can re-cut this table: choose the date revenue starts counting from.',
      chart: {
        controls: [{ id: 'from', label: 'Start revenue on', options: [{ id: 'model', label: 'Model default' }, { id: 'start', label: 'Service start date' }] }],
        table: recog,
        note: (v) => (v.from === 'start' ? 'From service start: $4.0M. Three contracts have not started.' : 'Model default: $4.3M. Three contracts earn revenue before any service.'),
      },
    },
    calendar: {
      id: 'calendar',
      name: "Sade's Kickoff Calendar",
      icon: '📅',
      pic: 'kickoff_calendar',
      summary: 'Every onboarding kickoff call.',
      detail: 'KICKOFF CALLS\n\nBrightwell · Dec 15 · status: scheduled\nKestrel · Dec 8 · status: scheduled\nNorthgate · Dec 20 · status: scheduled\n\nHeld so far for these three: none.\nNote: "Northgate asked to move theirs. Twice. They have a hard stop."',
    },
    export: {
      id: 'export',
      name: 'Onboarding Tool Export',
      icon: '📤',
      summary: 'What the onboarding tool sends to the warehouse.',
      detail: 'customer, signed_date, service_start_date\n\nBrightwell, Sep 12, NULL\nKestrel, Sep 20, NULL\nNorthgate, Sep 28, NULL\n\nTool note: "service_start_date is filled in when the kickoff call is marked HELD."',
    },
    model: {
      id: 'model',
      name: 'fct_revenue.sql',
      icon: '📜',
      summary: 'The model that decides when revenue starts.',
      detail: '-- fct_revenue.sql\n\nselect\n  customer,\n  coalesce(service_start_date, signed_date) as revenue_start\n  -- start date is never null. (Hunter, 2022)\nfrom contracts\n\n-- tests: none',
    },
    profile: {
      id: 'profile',
      name: "Brad's Profile",
      icon: '🪪',
      summary: 'Printed and left in the data room. By Brad.',
      detail: 'BRAD UPWARD\nVP of Growth & AI · Synergyly\n\nAlso: "Building something new" (stealth) · 3 yrs\nSkills: Growth, AI, Chore coats\nEndorsed for "Orthogonal" by 2 people who have since left.',
    },
    mug: {
      id: 'mug',
      name: 'The Shame Mug',
      icon: '☕',
      summary: 'Clipped to the term sheet.',
      detail: '"World\'s Okayest PM." Chipped.\nVerbal Commit is holding it this week. Verbally.',
    },
  },
  preread: { evidence: 'preread', minutes: 4 },
  startingEvidence: ['preread', 'deck', 'recog', 'calendar', 'export', 'profile', 'mug'],
  steps: [
    { t: 'scene', spot: 'slack' },
    { t: 'slack', who: 'bea', channel: 'data-room', text: 'Request 19c: three customers appear in Q3 revenue. None of them can log in yet. Please explain by end of day.' },
    { t: 'slack', who: 'sade', channel: 'data-room', text: 'All three are lovely. One has a new puppy. None of them has a login.' },
    { t: 'slack', who: 'odalys', channel: 'data-room', text: 'The schedule says it started. I printed the schedule.' },
    { t: 'react', emoji: ['👀', '😬', '🧾', '🦆'], by: ['brad', 'sade', 'odalys', 'hunch'] },

    { t: 'scene', spot: 'dataroom' },
    { t: 'narrate', text: 'The Data Room. Day two of diligence. Somebody has labelled the coffee machine "Tab 0".' },
    { t: 'say', who: 'observer', text: 'Order. Revenue. Before we begin: is any of this revenue generated by AI?' },
    { t: 'say', who: 'bea', text: 'Request 19c. $300,000 of Q3 revenue comes from Brightwell, Kestrel and Northgate. Their service had not started.' },
    { t: 'say', who: 'bea', pose: 'point', text: 'Customer Success owns the start date. Ms. Okonkwo owns Customer Success.' },
    { t: 'say', who: 'sade', pose: 'sweat', text: 'Three times. I have been accused three times now. I am going to start charging for it.' },
    { t: 'say', who: 'sade', text: 'We had a lovely kickoff with Brightwell. ...We will have had. On the fifteenth.' },
    { t: 'say', who: 'brad', pose: 'smug', text: "As co-counsel, I'd like to say: revenue is revenue. I have a slide." },
    { t: 'say', who: 'ada', pose: 'think', text: '(Sade does not fake kickoffs. She sends the customer a card afterwards. So what told the model they had started?)' },

    {
      t: 'cross',
      title: 'Request 19c',
      witness: 'bea',
      statements: [
        {
          text: 'The deck reports Q3 recognized revenue of $4.3 million.',
          press: [{ t: 'say', who: 'bea', text: 'Slide 11. Tab 19. I re-tabbed last night. It was restful.' }],
        },
        {
          text: 'Revenue is earned when the service is delivered. Not when the contract is signed.',
          define: {
            word: "earned",
            steps: [
              { t: 'say', who: 'bea', text: "Earned: delivered. Not promised, not scheduled, not \"basically\". Delivered." },
            ],
          },
          pressShout: 'DEFINE EARNED!',
          press: [
            { t: 'say', who: 'odalys', pose: 'smug', text: 'Bookings are a promise. Revenue is the promise kept. I have that on a mug. A different mug.' },
            { t: 'say', who: 'brad', pose: 'think', text: 'Signed, delivered. Feels orthogonal to me.' },
            { t: 'say', who: 'elliot', pose: 'sweat', text: 'It is the opposite of orthogonal, Brad. One cannot happen without the other. That is called a dependency.' },
            { t: 'say', who: 'ada', pose: 'think', text: '(Signed in September. Delivered in December. Then September earned nothing.)' },
          ],
        },
        {
          text: 'So Ms. Okonkwo must have marked all three kickoff calls as held in Q3. That is what starts the clock.',
          contradiction: { evidence: 'calendar' },
          also: [{ evidence: 'export' }],
          objection: 'CHECK THE CALENDAR!',
          press: [
            { t: 'say', who: 'bea', text: 'The tool sets the start date when a kickoff is marked held. Revenue started. Therefore someone marked it.' },
            { t: 'say', who: 'ada', pose: 'think', text: '("Therefore" again. Sade keeps a calendar of every kickoff. What does it say?)' },
          ],
          onCorrect: [
            { t: 'say', who: 'ada', pose: 'point', text: 'All three kickoffs are still "scheduled". December 15, December 8, December 20. None have been held at all.' },
            { t: 'say', who: 'sade', pose: 'happy', text: 'I do not mark a kickoff held until I have met the dog. Every customer has a dog.' },
            { t: 'say', who: 'bea', pose: 'think', text: 'Then the start dates are empty. And yet revenue began. Something filled in the blank.' },
            { t: 'react', emoji: ['🔥', '📅', '👀', '🦆'] },
          ],
        },
      ],
      hints: [
        'Bea is right about the rule. Find where she assumes what Sade did.',
        "She says Sade marked three kickoffs as held. Sade's calendar lists every kickoff and its status.",
        "Present Sade's Kickoff Calendar against \"marked all three kickoff calls as held\". Source: three rows, all scheduled.",
      ],
      wrong: [
        { t: 'say', who: 'bea', text: 'That does not answer Request 19c. Request 19d is now open.' },
        { t: 'say', who: 'observer', text: 'Credibility, Ms. Query. It is the only thing I am actually buying.' },
      ],
      replies: [
        {
          to: 'recog',
          steps: [
            { t: 'say', who: 'bea', text: 'Signed in September. Service starts in December. That is my complaint, laid out in columns.' },
            { t: 'say', who: 'sade', pose: 'think', text: 'I can see my three in there. I cannot see who let them in early.' },
          ],
        },
        {
          to: 'deck',
          steps: [
            { t: 'say', who: 'bea', pose: 'think', text: 'Slide 11 is why I am here. I brought it with me. I was hoping you had brought something else.' },
          ],
        },
        {
          to: 'profile',
          steps: [
            { t: 'say', who: 'brad', pose: 'smug', text: 'Three years in stealth. That is all I can say, and I have said it on paper.' },
            { t: 'say', who: 'bea', text: 'It is one page about Mr. Upward. My request is about three customers.' },
          ],
        },
      ],
    },

    { t: 'say', who: 'bea', text: 'I pulled five Q3 contracts. I would like each one next to its own kickoff call. One contract, one call.' },
    { t: 'say', who: 'hunch', pose: 'happy', text: 'Join on customer. It is the obvious key.' },
    { t: 'say', who: 'ada', pose: 'think', text: '(The last time Hunch said "obvious", it meant vibes.)' },
    { t: 'say', who: 'hunch', pose: 'sweat', text: 'That is fair. I have updated my memory.' },
    {
      t: 'join',
      who: 'bea',
      prompt: 'Join the Q3 contracts to the kickoff calls, so each contract sits next to its own call.',
      expect: 'one row per contract',
      tables: [
        {
          title: 'Contracts',
          icon: '✍️',
          head: ['contract', 'customer', 'signed', 'quarterly fee'],
          rows: [
            ['C-302', 'Larkspur', 'Jul 3', '$40K'],
            ['C-308', 'Larkspur', 'Aug 14', '$25K'],
            ['C-311', 'Brightwell', 'Sep 12', '$110K'],
            ['C-312', 'Kestrel', 'Sep 20', '$100K'],
            ['C-313', 'Northgate', 'Sep 28', '$90K'],
          ],
        },
        {
          title: 'Kickoff calls',
          icon: '📅',
          head: ['call', 'customer', 'for contract', 'date', 'status'],
          rows: [
            ['K-17', 'Larkspur', 'C-302', 'Jul 10', 'held'],
            ['K-21', 'Larkspur', 'C-308', 'Aug 20', 'held'],
            ['K-25', 'Brightwell', 'C-311', 'Dec 15', 'scheduled'],
            ['K-26', 'Kestrel', 'C-312', 'Dec 8', 'scheduled'],
            ['K-27', 'Northgate', 'C-313', 'Dec 20', 'scheduled'],
          ],
        },
      ],
      answer: ['contract', 'for contract'],
      objection: 'ONE TO ONE!',
      onCorrect: [
        { t: 'say', who: 'ada', pose: 'point', text: 'On the contract number: five contracts, five calls. Larkspur has two contracts, so it gets two calls, not four.' },
        { t: 'say', who: 'ada', text: 'Both Larkspur kickoffs were held, in summer. The other three are still waiting for Sade to meet the dog.' },
        { t: 'say', who: 'bea', pose: 'happy', text: 'One row per contract. I have never been so moved by a row count.' },
        { t: 'say', who: 'hunch', pose: 'sorry', text: 'On customer, Larkspur would have had four kickoffs. Larkspur has had two. I have met the vibes. They were wrong.' },
      ],
      hints: [
        'A customer can have more than one contract. Look for a column that is different for every contract.',
        'Larkspur appears twice in each table. Join on customer and each Larkspur contract matches both Larkspur calls.',
        'Tap "contract" in Contracts and "for contract" in Kickoff calls, then present the join.',
      ],
      wrong: [
        { t: 'say', who: 'bea', text: 'That is not one row per contract. I asked for one row per contract. I have a tab for it.' },
        { t: 'say', who: 'observer', text: 'Credibility deducted. Joins are not vibes.' },
      ],
    },

    { t: 'say', who: 'observer', pose: 'think', text: 'We retained an auditor to sample the revenue model. Mr. Clarke. Is the model AI?' },
    { t: 'say', who: 'desmond', pose: 'happy', text: 'It is SQL, sir. It is older than that and it has seen worse.' },

    {
      t: 'cross',
      title: 'The Auditor Has Sampled',
      witness: 'desmond',
      statements: [
        {
          text: 'I sampled the revenue schedule. Anything under $50,000 I did not see. It is immaterial.',
          define: {
            word: "immaterial",
            steps: [
              { t: 'say', who: 'desmond', text: "Immaterial: under $50,000. Beneath my notice. Professionally." },
            ],
          },
          press: [
            { t: 'say', who: 'desmond', text: 'I once stepped over a $40,000 error on my way to lunch. Lovely lunch.' },
            { t: 'say', who: 'tavi', pose: 'think', text: 'So if I only make small mistakes, nobody ever finds them?' },
            { t: 'say', who: 'desmond', pose: 'smug', text: '*stamps Tavi* Quiet, you.' },
          ],
        },
        {
          text: 'I read the model itself. It is short. I like a short model. Fewer places to hide.',
          pressShout: 'SHOW THE SQL!',
          press: [
            { t: 'say', who: 'elliot', pose: 'think', text: 'Then let the room read it too. Show your work, Mr. Clarke. That is the whole class.' },
            { t: 'gain', evidence: 'model', text: '📜 fct_revenue.sql added to your Evidence Drive.' },
          ],
          adds: {
            text: 'The comment is clear: "start date is never null". So the tool sent a start date for every contract. Stamped.',
            contradiction: { evidence: 'export' },
            objection: 'NULL IS NOT NEVER!',
            press: [
              { t: 'say', who: 'desmond', text: 'A comment is a promise from one engineer to the next. I take engineers at their word.' },
              { t: 'say', who: 'elliot', pose: 'sweat', text: 'A comment is not a test. Hunter wrote that in 2022. Hunter is on an alpaca farm.' },
              { t: 'say', who: 'ada', pose: 'think', text: '("Never null." What does the onboarding tool actually send for these three?)' },
            ],
            onCorrect: [
              { t: 'say', who: 'ada', pose: 'point', text: 'The onboarding tool sends NULL for all three. It only fills in the start date after the kickoff is held.' },
              { t: 'say', who: 'ada', text: 'And the model says coalesce(service_start_date, signed_date). No start date? Use the day they signed.' },
              { t: 'say', who: 'elliot', pose: 'shock', text: 'A coalesce on a date. With no test. That is not a default. That is a guess wearing a function.' },
              { t: 'say', who: 'desmond', pose: 'shock', text: 'Three hundred thousand dollars. That is six of my thresholds. *un-stamps the model*' },
              { t: 'react', emoji: ['🔥', '📜', '😱', '🦆'] },
            ],
          },
        },
        {
          text: 'I am therefore ready to call the schedule fairly stated. In all material respects.',
          press: [{ t: 'say', who: 'desmond', text: 'That sentence is the only one I am licensed to say. I say it very well.' }],
        },
      ],
      hints: [
        'Mr. Clarke is holding something back. Press him about the model he read.',
        'He trusts a comment that says the start date is never null. One export shows the start dates for these three.',
        'Present the Onboarding Tool Export against "start date is never null". Source: three NULLs.',
      ],
      wrong: [
        { t: 'say', who: 'desmond', text: 'Immaterial, I am afraid. *stamps your evidence "NO"*' },
        { t: 'say', who: 'observer', text: 'Noted against your credibility.' },
      ],
      replies: [
        {
          to: 'model',
          steps: [
            { t: 'say', who: 'desmond', pose: 'happy', text: '"Start date is never null." In the author\'s own hand. I do like a confident file.' },
            { t: 'say', who: 'elliot', pose: 'think', text: 'That is the file he read, Ada. A file cannot tell us whether it is wrong.' },
          ],
        },
        {
          to: 'recog',
          steps: [
            { t: 'say', who: 'desmond', pose: 'smug', text: 'Handsome, is it not? The columns add up. I went down each one with a ruler.' },
            { t: 'say', who: 'observer', text: 'The adding is not in dispute, Ms. Query.' },
          ],
        },
        {
          to: 'calendar',
          steps: [
            { t: 'say', who: 'sade', pose: 'happy', text: 'Oh, you will like all three of them. Northgate is shy.' },
            { t: 'say', who: 'desmond', pose: 'think', text: 'Those are appointments, madam. I have testified about paperwork.' },
            { t: 'say', who: 'observer', text: 'Credibility deducted.' },
          ],
        },
      ],
    },

    {
      t: 'present',
      who: 'observer',
      prompt: 'Then show me Q3 revenue, starting each contract when its service actually starts.',
      answer: { evidence: 'recog', view: { from: 'start' } },
      objection: 'RE-CUT THE SCHEDULE!',
      onCorrect: [
        { t: 'say', who: 'ada', pose: 'point', text: 'From the service start date: $4.0 million. The other $300,000 is real. It just belongs to Q4.' },
        { t: 'say', who: 'ada', text: 'Sade left the dates blank, because blank was true. The model could not leave a blank alone.' },
        {
          t: 'picture', caption: 'The meter was running. Nobody had got in yet.', focus: 24, to: 97,
          alt: 'An empty yellow taxi waits outside a house at dusk. The smiling golden meter on its roof prints an endless bill, which Elliot reads in shock. The customer is still asleep in bed with a dog. Sade is only now ringing the doorbell.',
        },
        { t: 'say', who: 'bea', pose: 'happy', text: 'Request 19c: closed. A smaller number again. I am starting to look forward to these.' },
        { t: 'say', who: 'hunch', pose: 'happy', text: 'I have added a test: revenue_start is never before service_start. It fails three times. Correctly. Source attached.' },
        { t: 'react', emoji: ['🎉', '🧾', '🎉', '🦆'] },
      ],
      wrongCut: [{ t: 'say', who: 'bea', text: 'That view still earns revenue from customers who cannot log in. Change the start date, then present. (No Credibility lost.)' }],
      hints: [
        'Revenue starts when the service starts. One piece of evidence lets you pick the start date.',
        'Open the Revenue Schedule and switch "Start revenue on" to the service start date.',
        'Present the Revenue Schedule with "Service start date" selected.',
      ],
      wrong: [{ t: 'say', who: 'observer', text: 'That is not a revenue figure. Mr. Upward, put the slide down.' }],
      replies: [
        {
          to: 'deck',
          steps: [
            { t: 'say', who: 'brad', pose: 'happy', text: 'Slide 11! It is already printed! It has a font!' },
            { t: 'say', who: 'observer', pose: 'think', text: 'That figure has three customers in it who cannot log in, Mr. Upward. I would like the one without them.' },
          ],
        },
        {
          to: 'calendar',
          steps: [
            { t: 'say', who: 'sade', text: 'The dates are right. I would trust those dates with a puppy. But there is no money on my calendar.' },
          ],
        },
        {
          to: 'model',
          steps: [
            { t: 'say', who: 'elliot', pose: 'sweat', text: 'That is the rule that got us here. He would like to see the total without it.' },
          ],
        },
      ],
    },

    { t: 'say', who: 'observer', pose: 'happy', text: 'Ms. Okonkwo is NOT GUILTY. Three times now. I am told that is a record.' },
    { t: 'say', who: 'sade', pose: 'happy', text: 'I would like that in writing. And a card.' },
    { t: 'say', who: 'sam', pose: 'sweat', text: 'Can a NULL hold a mug? ...Asking whether it can hold anything, really.' },
    { t: 'say', who: 'observer', pose: 'smug', text: 'Granted. The mug goes to NULL. Nobody is to coalesce it.' },
    { t: 'say', who: 'brad', pose: 'happy', text: "(retitles his slide 'Key Wins'. Recognizes the win now. It will be delivered in Q4. Dramatically.)" },
    {
      t: 'end',
      title: 'Reconciled!',
      text: 'Action items: Remove the coalesce and add a test (Elliot). Hold the Brightwell kickoff, meet the dog (Sade). Raise the materiality threshold for stamps (Desmond). Follow up (nobody).',
    },
  ],
};
