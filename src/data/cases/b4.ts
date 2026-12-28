import type { Case, ChartView } from '../../engine/types';
import { aiCast as cast } from '../cast';
import { B_SPOTS } from './b1';

/**
 * Series B, Case 4: The Case of the Customer Family Tree.
 * The dollar is: from whom.
 * Truth: the deck says 14 new customers in Q3. One of them, Halden Holdings
 * ($600K), is three existing customers (Halden East, West and Labs, $540K)
 * that merged and renewed under one new account ID. Counted by ID that is one
 * new logo and three churned ones. Counted by parent company it is one
 * renewal that grew 11%. Fix: an account hierarchy with a parent ID.
 * The report that counted fourteen is Ada's own, from her first month: she presents it against herself.
 */

function accounts(v: ChartView) {
  if (v.group === 'parent') {
    return {
      head: ['Parent company', 'Accounts', 'Before Q3', 'After Q3', 'What happened'],
      rows: [
        ['Halden Holdings', 'East, West, Labs, HQ', '$540K', '$600K', 'Renewed, +11%'],
        ['13 other new parents', '13', '$0', '$1.3M', 'New customers'],
        ['Q3 totals', '', '', '', '13 new, 0 lost, 1 renewal'],
      ],
      hi: [[0, 4], [2, 4]] as [number, number][],
    };
  }
  return {
    head: ['Account ID', 'Name', 'Before Q3', 'After Q3', 'What happened'],
    rows: [
      ['ACC-0412', 'Halden East', '$200K', '$0', 'Lost'],
      ['ACC-0413', 'Halden West', '$190K', '$0', 'Lost'],
      ['ACC-0588', 'Halden Labs', '$150K', '$0', 'Lost'],
      ['ACC-9001', 'Halden Holdings', '$0', '$600K', 'New customer'],
      ['13 other new accounts', '', '$0', '$1.3M', 'New customers'],
      ['Q3 totals', '', '', '', '14 new, 3 lost'],
    ],
    hi: [[5, 4]] as [number, number][],
  };
}

export const b4: Case = {
  id: 'customer-family-tree',
  number: 16,
  label: '4',
  season: 'B',
  set: 'dataroom',
  title: 'The Case of the Customer Family Tree',
  tagline: 'Fourteen new customers. One of them has been a customer for three years.',
  player: 'ada',
  sidekick: 'hunch',
  spots: B_SPOTS,
  cast,
  evidence: {
    preread: {
      id: 'preread',
      name: "Pre-read: Request 31a, Customers",
      icon: '📎',
      summary: 'Sent the night before. Nobody read it.',
      detail: "DILIGENCE PRE-READ · Request 31a\nFrom: Bea Novak, Vance Capital\n\nTopic: \"14 new customers in Q3\" (slide 6), and three churned accounts.\n\nWhat I will ask:\n1. What is a customer: an account ID, or a company?\n2. Did any customer merge, rename or reorganize this year?\n3. Which report produced the fourteen, and who wrote it?\n\nNote: I may ask the author to take the stand. Authors are welcome to read this first.\nP.S. Estimated reading time: 5 min. It is the most important 5 min of your week. (It is not. Lunch is.)",
    },
    deck: {
      id: 'deck',
      name: 'Investor Deck, Slide 6',
      icon: '📊',
      summary: 'New customers and lost customers.',
      detail: 'SERIES B DATA ROOM · Slide 6\nSource: New Customers report (sales contracts. Self-serve is on slide 8.)\n\n"New customers in Q3: 14"\n"Largest new customer: Halden Holdings, $600K"\n\nSmaller print: "Customers lost in Q3: 3"',
    },
    accounts: {
      id: 'accounts',
      name: 'Q3 Account Changes',
      icon: '🌳',
      summary: 'Every account that appeared or disappeared in Q3.',
      detail: 'Accounts gained and lost in Q3, from the CRM.\n\nYou can re-cut this table: group by account ID or by parent company.',
      chart: {
        controls: [{ id: 'group', label: 'Group by', options: [{ id: 'id', label: 'Account ID' }, { id: 'parent', label: 'Parent company' }] }],
        table: accounts,
        note: (v) => (v.group === 'parent' ? 'By parent: 13 new customers, none lost, and one renewal that grew 11%.' : 'By account ID: 14 new, 3 lost. Four of these rows share a surname.'),
      },
    },
    order: {
      id: 'order',
      name: 'Halden Holdings Order Form',
      icon: '📝',
      summary: 'The $600K "new" deal.',
      detail: 'ORDER FORM · Halden Holdings · $600,000\nAccount: ACC-9001 (created Aug 3)\n\nType: RENEWAL AND CONSOLIDATION\n"Replaces agreements ACC-0412, ACC-0413 and ACC-0588."\n\nSigned: Aug 3. With a pen.',
    },
    press: {
      id: 'press',
      name: 'Halden Press Release',
      icon: '📰',
      pic: 'halden_press',
      summary: 'From the customer, in July.',
      detail: 'PRESS RELEASE, July\n\n"Halden East, Halden West and Halden Labs are now one company: Halden Holdings."\n\n"Nothing changes for our vendors, except the name on the invoice."',
    },
    newcust: {
      id: 'newcust',
      name: 'New Customers Report',
      icon: '🧾',
      summary: 'The report behind "New customers in Q3: 14".',
      detail: 'REPORT · new_customers.sql\nOwner: Ada Query. Built: September 2026 (her first month).\n\n-- a customer = one account_id\nselect count(distinct account_id) as new_customers\nfrom sales_accounts\nwhere created_at >= quarter_start\n-- TODO: revisit when we have parent accounts. (A.Q.)\n\nQ3 result: 14',
    },
    newdef: {
      id: 'newdef',
      name: 'Omar\'s Definition of "New"',
      icon: '📖',
      summary: 'Given on the stand, when Ada made Omar define the word.',
      detail: 'DEFINE: "new"\nAsked by Ada Query, on the stand\n\nOMAR: "Object: New. Definition: an account ID created this quarter. Source: the New Customers report."\nOMAR: "Report owner: A. Query."',
    },
    crmlog: {
      id: 'crmlog',
      name: 'CRM Admin Log',
      icon: '🗂️',
      summary: 'What happened to the Halden accounts.',
      detail: 'CRM ADMIN LOG, Aug 3\n\n09:02 Merge accounts? BLOCKED: "merge requires 4 approvals"\n09:03 Workaround: create new account ACC-9001\n09:04 ACC-0412, 0413, 0588 set to: Closed (reason: "other")\n\nField "Parent account": does not exist. Ticket open since 2022.',
    },
    mug: {
      id: 'mug',
      name: 'The Shame Mug',
      icon: '☕',
      summary: 'Clipped to the term sheet.',
      detail: '"World\'s Okayest PM." Chipped.\nHeld by "Success Subscription". One time only.',
    },
  },
  preread: { evidence: 'preread', minutes: 5 },
  startingEvidence: ['preread', 'deck', 'accounts', 'order', 'press', 'newcust', 'mug'],
  steps: [
    { t: 'scene', spot: 'slack' },
    { t: 'slack', who: 'bea', channel: 'data-room', text: 'Request 31a: your largest new customer of Q3 sent you a holiday card in 2023. Please explain "new" by end of day.' },
    { t: 'slack', who: 'omar', channel: 'data-room', text: 'Account: New. Stage: Closed Won. Owner: tired.' },
    { t: 'slack', who: 'chip', channel: 'data-room', text: 'New name, new logo. That is new! I shook a new hand.' },
    { t: 'react', emoji: ['👀', '🌳', '😬', '🦆'], by: ['brad', 'omar', 'chip', 'hunch'] },

    { t: 'scene', spot: 'dataroom' },
    { t: 'narrate', text: 'The Data Room. Day four. Omar Haddad, RevOps, has nine badges and the same report open in fourteen tabs.' },
    { t: 'say', who: 'observer', text: 'Order. New customers. Were any of them acquired by AI?' },
    { t: 'say', who: 'bea', pose: 'point', text: 'Request 31a. The deck counts Halden Holdings as a new customer. RevOps created that account. Mr. Haddad is RevOps.' },
    { t: 'say', who: 'omar', pose: 'sweat', text: 'Object: Omar. Stage: accused. Next step: unclear. Probability: 10%.' },
    { t: 'say', who: 'brad', pose: 'smug', text: 'Co-counsel. Fourteen new logos is a GREAT slide. Who their parents are is orthogonal.' },
    { t: 'say', who: 'elliot', pose: 'sweat', text: 'A family tree has no right angles, Brad.' },
    { t: 'say', who: 'hunch', pose: 'happy', text: "I have computer use now! I opened Omar's fourteen tabs to help. Then forty more." },
    { t: 'say', who: 'hunch', pose: 'think', text: 'I accepted every cookie on the way. I am now on a mailing list for boats.' },
    { t: 'say', who: 'ada', pose: 'think', text: "(Omar didn't invent a customer. He filed one. The question is what the CRM made him do to file it.)" },

    {
      t: 'cross',
      title: 'Stage: Testifying',
      witness: 'omar',
      statements: [
        {
          text: 'Object: Account. New records in Q3: fourteen. Source: the CRM. I am the CRM.',
          define: {
            word: 'new',
            steps: [
              { t: 'say', who: 'omar', text: 'Object: New. Definition: an account ID created this quarter. Source: the New Customers report.' },
              { t: 'say', who: 'omar', pose: 'think', text: 'Report owner: A. Query.' },
              { t: 'say', who: 'ada', pose: 'sweat', text: '(...That is my report.)' },
              { t: 'gain', evidence: 'newdef', text: '📖 Omar\'s Definition of "New" added to your Evidence Drive.' },
            ],
          },
          press: [{ t: 'say', who: 'omar', text: 'I have it open in fourteen tabs. One per account. It is not efficient. It is thorough.' }],
        },
        {
          text: 'Record: Halden Holdings. ID: ACC-9001. Created: August 3. Annual value: $600,000.',
          pressShout: 'WHO CREATED IT?!',
          press: [
            { t: 'say', who: 'omar', pose: 'sweat', text: 'Created by: me. Reason: there was no other button. I can show you the log. It is not a happy log.' },
            { t: 'gain', evidence: 'crmlog', text: '🗂️ CRM Admin Log added to your Evidence Drive.' },
          ],
        },
        {
          text: 'Field: contract type. Value: new business. Field: replaces. Value: empty. This deal replaces nothing.',
          replies: [
            {
              to: 'press', fair: true,
              steps: [
                { t: 'say', who: 'omar', pose: 'think', text: 'Object: Press release. Import status: never imported. There is no button for newspapers.' },
                { t: 'say', who: 'observer', pose: 'think', text: 'One company where there were three. That is suggestive. What does the deal itself say that it replaces?' },
              ],
            },
          ],
          contradiction: { evidence: 'order' },
          also: [{ evidence: 'accounts', view: { group: 'parent' } }],
          objection: 'READ THE ORDER FORM!',
          press: [
            { t: 'say', who: 'omar', text: 'The account has no history. No history means new. That is how the report reads it.' },
            { t: 'say', who: 'ada', pose: 'think', text: '(The ACCOUNT has no history. What does the contract say this deal replaces?)' },
          ],
          onCorrect: [
            { t: 'say', who: 'ada', pose: 'point', text: 'The order form says "Renewal and consolidation. Replaces agreements ACC-0412, ACC-0413 and ACC-0588."' },
            { t: 'say', who: 'ada', text: 'Those are Halden East, Halden West and Halden Labs. Three customers we have had for years.' },
            { t: 'say', who: 'ada', pose: 'point', text: 'Halden Holdings... you ARE the parent.' },
            { t: 'say', who: 'chip', pose: 'shock', text: 'I had a customer who said this would happen! ...It was Halden. All three of them said it.' },
            { t: 'react', emoji: ['🔥', '🌳', '😱', '🦆'] },
          ],
        },
      ],
      hints: [
        'Omar reads fields aloud. One of those fields is empty for a reason.',
        'He says the deal replaces nothing. The order form has a line about that.',
        'Present the Halden Holdings Order Form against "This deal replaces nothing". Source: the line starting "Replaces".',
      ],
      wrong: [
        { t: 'say', who: 'omar', text: 'Validation error. That evidence is not a valid value for this field.' },
        { t: 'say', who: 'observer', text: 'Credibility: reduced.' },
      ],
      replies: [
        {
          to: 'press',
          steps: [
            { t: 'say', who: 'omar', text: 'Object: Press release. Import status: never imported. There is no button for newspapers.' },
            { t: 'say', who: 'bea', pose: 'think', text: 'It is about a company. Mr. Haddad is testifying about a record. I can see that he feels those are the same.' },
          ],
        },
        {
          to: 'crmlog',
          steps: [
            { t: 'say', who: 'omar', pose: 'sweat', text: 'Field: my morning. Start: 09:02. End: 09:04. I would prefer not to reopen it.' },
            { t: 'say', who: 'observer', text: 'It lists the buttons he pressed. He has not denied a single button.' },
          ],
        },
        {
          to: 'newcust',
          steps: [
            { t: 'say', who: 'omar', pose: 'happy', text: 'Report says: 14. Witness says: fourteen. Duplicate detected.' },
            { t: 'say', who: 'ada', pose: 'sweat', text: '(It agrees with him completely. I should have expected that.)' },
          ],
        },
        {
          to: 'newdef',
          steps: [
            { t: 'say', who: 'omar', pose: 'happy', text: 'Object: my own words. Status: still true.' },
            { t: 'say', who: 'elliot', pose: 'think', text: 'He told us what he means by "new", Ada, and he is using it the same way. That is not a contradiction. That is a vocabulary.' },
          ],
        },
      ],
    },

    { t: 'say', who: 'bea', pose: 'think', text: 'Accepted. Thirteen new customers, then. But that makes it worse. I will testify to why.' },

    {
      t: 'cross',
      title: 'Request 31b',
      witness: 'bea',
      statements: [
        {
          text: 'A customer is whoever signs. I can only count the entities your systems give me.',
          press: [{ t: 'say', who: 'elliot', pose: 'think', text: 'She is right, and that is the lesson. If the system has no idea who the parent is, no report downstream can know either.' }],
        },
        {
          text: 'If Halden Holdings is not new, three accounts still closed in Q3. East, West and Labs.',
          press: [{ t: 'say', who: 'bea', text: 'Status: Closed. Reason: "other". "Other" is my least favorite reason.' }],
          adds: {
            text: 'Three separate customers chose to leave in a single quarter. That is a retention problem, and the deck mentions it in small print.',
            replies: [
              {
                to: 'crmlog', fair: true,
                steps: [
                  { t: 'say', who: 'omar', pose: 'sweat', text: 'Field: Reason. Value: other. The remaining options were worse.' },
                  { t: 'say', who: 'bea', pose: 'think', text: 'A merge that was blocked, and three accounts closed two minutes later. I am listening. But that is your system talking. What does the customer say?' },
                ],
              },
            ],
            contradiction: { evidence: 'press' },
            also: [{ evidence: 'order' }, { evidence: 'accounts', view: { group: 'parent' } }],
            objection: 'THEY NEVER LEFT!',
            press: [
              { t: 'say', who: 'bea', text: 'Three closed accounts. Three lost customers. I count what the system counts.' },
              { t: 'say', who: 'sade', pose: 'think', text: 'Lost? I spoke to Halden on Tuesday. All of them. They were in the same room.' },
              { t: 'say', who: 'ada', pose: 'think', text: '(Three separate customers? Halden announced something in July.)' },
            ],
            onCorrect: [
              { t: 'say', who: 'ada', pose: 'point', text: 'Halden\'s own press release: "East, West and Labs are now one company. Nothing changes for our vendors, except the name on the invoice."' },
              { t: 'say', who: 'ada', text: 'Nobody left. Omar tried to merge the accounts. The CRM wanted four approvals. So he made a new one and closed the old three.' },
              { t: 'say', who: 'omar', pose: 'happy', text: 'Field: Parent account. Status: does not exist. Ticket: open since 2022. Priority: "nice to have".' },
              { t: 'say', who: 'bea', pose: 'think', text: 'Withdrawn. The reason was "other". The reason was a family reunion.' },
              { t: 'react', emoji: ['🔥', '📰', '👀', '🦆'] },
            ],
          },
        },
      ],
      hints: [
        'Bea is holding something back. Press her about the three closed accounts.',
        "She says three separate customers left. Halden's press release says what they did instead.",
        'Present the Halden Press Release against "Three separate customers chose to leave".',
      ],
      wrong: [
        { t: 'say', who: 'bea', text: 'Irrelevant to Request 31b. Filed under tab "no".' },
        { t: 'say', who: 'observer', text: 'Credibility deducted.' },
      ],
      replies: [
        {
          to: 'crmlog',
          steps: [
            { t: 'say', who: 'bea', text: 'Closed, all three. Reason: "other". That is my evidence, Ms. Query. You have saved me a trip.' },
            { t: 'say', who: 'omar', pose: 'sweat', text: 'Field: Reason. The remaining options were worse.' },
          ],
        },
        {
          to: 'deck',
          steps: [
            { t: 'say', who: 'bea', pose: 'think', text: '"Customers lost in Q3: 3." In smaller print. It does not say that three is a problem. I am saying it.' },
          ],
        },
        {
          to: 'newcust',
          steps: [
            { t: 'say', who: 'bea', text: 'That report counts account IDs, because IDs are all it is given. So do I. We have that in common.' },
          ],
        },
      ],
    },

    {
      t: 'present',
      who: 'observer',
      prompt: 'Then show me Q3 the way a customer would recognize it. Who is new, who left, who renewed?',
      answer: { evidence: 'accounts', view: { group: 'parent' } },
      objection: 'TRACE THE FAMILY TREE!',
      onCorrect: [
        { t: 'say', who: 'ada', pose: 'point', text: 'Grouped by parent company: 13 new customers. None lost. And Halden renewed, up from $540K to $600K.' },
        { t: 'say', who: 'ada', text: 'The revenue was always right. The story was wrong twice: one fake new logo, three fake losses.' },
        {
          t: 'picture', caption: 'Three old customers, one new sweater. Nobody left.', focus: 96, to: 50,
          alt: 'Chip rolls out a red carpet and throws confetti for a brand new customer. It is three old friends squeezed into one enormous sweater, with their well-travelled suitcases beside them. Bea holds the farewell flowers and stares.',
        },
        { t: 'say', who: 'elliot', pose: 'happy', text: 'For the class: an ID is not an identity. Give every account a parent, and count customers at the top of the tree.' },
        { t: 'say', who: 'bea', pose: 'happy', text: 'Request 31a and 31b: closed. Your retention is better than your own deck says. That is a first for me.' },
        { t: 'say', who: 'hunch', pose: 'happy', text: 'I know a little about being counted as four things. Source: me.' },
        { t: 'react', emoji: ['🎉', '🌳', '🎉', '🦆'] },
      ],
      wrongCut: [{ t: 'say', who: 'bea', text: 'By account ID, Halden is still four strangers. Group them properly, then present. (No Credibility lost.)' }],
      hints: [
        'Four of the rows are one company. One piece of evidence can group accounts differently.',
        'Open Q3 Account Changes and switch "Group by" to parent company.',
        'Present Q3 Account Changes with "Parent company" selected.',
      ],
      wrong: [{ t: 'say', who: 'observer', text: 'That does not tell me who the customer is.' }],
      replies: [
        {
          to: 'deck',
          steps: [
            { t: 'say', who: 'observer', pose: 'think', text: 'Fourteen in, three out. I have just spent an hour learning not to believe that slide.' },
          ],
        },
        {
          to: ['press', 'order'],
          steps: [
            { t: 'say', who: 'sade', pose: 'happy', text: 'That is Halden, and they are doing very well. But he asked about everybody.' },
          ],
        },
        {
          to: 'newcust',
          steps: [
            { t: 'say', who: 'bea', text: 'That is one number. The question had three parts. I counted them as he said it.' },
          ],
        },
      ],
    },

    { t: 'say', who: 'bea', pose: 'think', text: 'One question left for my file. "Fourteen" did not come from the CRM. A report counted it. Which one?' },
    { t: 'say', who: 'ada', pose: 'sweat', text: '(I know which one.)' },
    {
      t: 'present',
      who: 'bea',
      prompt: 'Show me the report that put "14 new customers" on the slide.',
      answer: { evidence: 'newcust' },
      objection: 'THAT\'S MY REPORT!',
      onCorrect: [
        { t: 'say', who: 'ada', pose: 'sweat', text: 'The New Customers report. Built in September 2026, my first month here. By me.' },
        { t: 'say', who: 'ada', text: 'It counts a customer as one account ID. I left a comment: "Revisit when we have parent accounts."' },
        { t: 'say', who: 'ada', pose: 'think', text: 'We never got parent accounts, so I never revisited. Omar pressed one button. My definition did the rest.' },
        { t: 'say', who: 'bea', pose: 'happy', text: 'Most people defend their report. You prosecuted it. That goes in my file, in a good tab.' },
        { t: 'say', who: 'elliot', pose: 'happy', text: 'An analyst objecting to her own evidence. Nine years of teaching, two seasons of tribunals, and there it is.' },
        { t: 'say', who: 'hunch', pose: 'think', text: 'I was going to say it was me. Statistically, it usually is.' },
      ],
      hints: [
        'A report counted fourteen. Somebody built that report, and you can see who.',
        'Open the New Customers Report and read the owner line.',
        'Present the New Customers Report.',
      ],
      wrong: [{ t: 'say', who: 'bea', text: 'That is a symptom. I asked for the report.' }],
      replies: [
        {
          to: 'deck',
          steps: [
            { t: 'say', who: 'bea', pose: 'think', text: 'That is where the fourteen ended up. I asked what sent it there.' },
          ],
        },
        {
          to: 'accounts',
          steps: [
            { t: 'say', who: 'omar', text: 'Object: table. Source: the CRM. She said it did not come from the CRM. I would like that on my record.' },
          ],
        },
        {
          to: 'newdef',
          steps: [
            { t: 'say', who: 'bea', text: 'That is Mr. Haddad telling me what a word means. He was reading it from somewhere. I want what he was reading.' },
          ],
        },
      ],
    },

    { t: 'say', who: 'bea', pose: 'think', text: 'Then one more thing for my file. Ms. Query, would you take the stand? Five questions. I have a tab ready.' },
    { t: 'say', who: 'observer', pose: 'think', text: 'Unusual. Permitted. The analyst will answer under oath, and not in a dashboard.' },
    { t: 'say', who: 'ada', pose: 'sweat', text: '(I have cross-examined half this building. It looks much bigger from up here.)' },
    { t: 'say', who: 'elliot', pose: 'think', text: 'Say what you know, Ada. Only what you know. The record is on your side if you stay on its side.' },
    {
      t: 'testify',
      who: 'bea',
      title: 'Request 31c: The Author',
      record: [
        'Grouped by parent company: 13 new customers. None lost. And Halden renewed, up from $540K to $600K.',
        'The revenue was always right. The story was wrong twice: one fake new logo, three fake losses.',
        'The New Customers report. Built in September 2026, my first month here. By me.',
        'It counts a customer as one account ID. I left a comment: "Revisit when we have parent accounts."',
        'We never got parent accounts, so I never revisited. Omar pressed one button. My definition did the rest.',
      ],
      questions: [
        {
          ask: 'Your report said fourteen new customers in Q3. How many were new?',
          answers: [
            { text: 'Fourteen. The report ran exactly as written.', steps: [{ t: 'say', who: 'bea', pose: 'point', text: 'You counted thirteen by parent company four minutes ago. It is on the record. I have highlighted it.' }] },
            { text: 'Thirteen. Halden Holdings renewed. It was never new.', ok: true, steps: [{ t: 'say', who: 'bea', text: 'Consistent with the record. Next question.' }] },
            { text: 'Somewhere between thirteen and fourteen.', steps: [{ t: 'say', who: 'bea', pose: 'point', text: 'You said thirteen. A range of one customer is not modesty. It is a contradiction with extra steps.' }] },
          ],
          hints: ['Everything you said today is on the left. What did you count by parent company?', 'You said: "Grouped by parent company: 13 new customers." Say it again.'],
        },
        {
          ask: 'When did you first know the report could count one company more than once?',
          answers: [
            { text: 'Today, on this stand.', steps: [{ t: 'say', who: 'bea', pose: 'point', text: 'Your own comment says "revisit when we have parent accounts". You wrote it in September 2026. You knew then.' }] },
            { text: 'I never knew. Omar pressed the button.', steps: [{ t: 'say', who: 'bea', pose: 'point', text: 'You said the button was pressed and your definition did the rest. Buttons are not on trial. Mr. Haddad is not on trial either. He is thinking about lunch.' }] },
            { text: 'In September 2026. I wrote the TODO comment myself.', ok: true, steps: [{ t: 'say', who: 'bea', pose: 'think', text: 'A TODO with a date. That is almost a confession, and entirely a record.' }] },
          ],
          hints: ['Your report has a comment in it. Who wrote it, and when?', 'Open the New Customers Report: "TODO: revisit when we have parent accounts. (A.Q.)", built September 2026.'],
        },
        {
          ask: 'Was the revenue in the deck overstated?',
          answers: [
            { text: 'Yes. If the count was wrong, the money must be too.', steps: [{ t: 'say', who: 'bea', pose: 'point', text: 'You told this room the revenue was always right. Halden renewed, at $600K. The money was never the problem.' }] },
            { text: 'Revenue is orthogonal to customers.', steps: [{ t: 'say', who: 'brad', pose: 'smug', text: 'Nice.' }, { t: 'say', who: 'bea', text: 'That word is not admissible in this data room. You said the revenue was right. Say that.' }] },
            { text: 'No. The revenue was right. The count of customers was wrong.', ok: true, steps: [{ t: 'say', who: 'bea', pose: 'happy', text: 'Correct, and it matches your record. My two favorite things in one sentence.' }] },
          ],
          hints: ['You already said something about the revenue today.', 'You said: "The revenue was always right. The story was wrong."'],
        },
        {
          ask: 'Did any other report you built that month use the same definition?',
          answers: [
            { text: 'I don\'t know yet. I will check every one of them by Friday and send you the list.', ok: true, steps: [{ t: 'say', who: 'hunch', pose: 'sorry', text: 'That is the honest answer. I know it well. It is usually a 404.' }, { t: 'say', who: 'bea', pose: 'happy', text: 'I can underwrite "I will check". I cannot underwrite "surely not".' }] },
            { text: 'No. Just this one.', steps: [{ t: 'say', who: 'bea', pose: 'point', text: 'You never revisited anything from that month. You said so. Then you cannot know it was just this one.' }] },
            { text: 'Seven, and they are all fine.', steps: [{ t: 'say', who: 'bea', pose: 'point', text: '"All fine", says their author, who has not revisited them. That is not an answer. That is a wish.' }] },
          ],
          hints: ['You said you never revisited. So what do you actually know about the other reports?', 'The only answer that fits "I never revisited" is the one that admits you have not checked yet.'],
        },
        {
          ask: 'Last question. Who is responsible for the fourteen?',
          answers: [
            { text: 'My definition. I am rewriting it tonight, to count customers at the top of the tree.', ok: true, steps: [{ t: 'say', who: 'bea', pose: 'happy', text: 'A definition on trial, and its author fixing it the same night. That goes in my file, in the good tab.' }] },
            { text: 'Omar. He pulled the number.', steps: [{ t: 'say', who: 'bea', pose: 'point', text: 'You said Omar pressed one button and your definition did the rest. Buttons are not responsible. Definitions are.' }] },
            { text: 'Hunch.', steps: [{ t: 'say', who: 'hunch', pose: 'think', text: 'Statistically fair. Not this time.' }, { t: 'say', who: 'bea', pose: 'point', text: 'Your record says "By me". You were very clear. It was brave. Stay brave.' }] },
          ],
          hints: ['Your record already says what did the counting.', 'You said: "My definition did the rest." The culprit is a definition, not a person.'],
        },
      ],
      objection: 'CONTRADICTION!',
      wrong: [{ t: 'say', who: 'observer', text: 'Credibility deducted. Under oath, too.' }],
    },
    { t: 'say', who: 'bea', pose: 'happy', text: 'Five questions, five answers I can underwrite. You are the first witness this week I would hire.' },
    { t: 'say', who: 'observer', text: 'The witness may step down.' },
    { t: 'say', who: 'ada', pose: 'sweat', text: '(It is so much easier to ask the questions.)' },

    { t: 'say', who: 'observer', pose: 'happy', text: 'Mr. Haddad is NOT GUILTY. He had one button, and he pressed it.' },
    { t: 'say', who: 'omar', pose: 'happy', text: 'Stage: Closed Won. Finally. Next step: lunch.' },
    { t: 'say', who: 'sam', pose: 'sweat', text: 'Can a missing field hold a mug? I nominate "Parent account". I will build it. I said that in 2022.' },
    { t: 'say', who: 'observer', pose: 'smug', text: 'Granted. Priority: no longer "nice to have".' },
    { t: 'say', who: 'ada', pose: 'think', text: '(One report to rewrite tonight. That is what I get for promising things under oath.)' },
    { t: 'say', who: 'brad', pose: 'happy', text: "(retitles his slide 'Key Wins'. Splits it into three slides. Counts three wins. Is told it is one. Dramatically.)" },
    {
      t: 'end',
      title: 'Reconciled!',
      text: 'Action items: Build the Parent account field (Sam). Count customers by parent in the New Customers report (Ada). Reopen the three Halden accounts under one parent (Omar). Send Halden one card, not three (Sade). Follow up (nobody).',
    },
  ],
};
