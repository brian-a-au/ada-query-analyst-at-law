import type { Case, ChartView } from '../../engine/types';
import { cast } from '../cast';

/**
 * Case 4: The Case of the Beloved Feature.
 * Truth: the "what do you love?" survey went only to active customers, who
 * love Smart Folders. The customers who left wanted Export to CSV, and were
 * never asked. Churn doubled because the roadmap followed the survivors.
 * Re-cut the survey to the churned customers (Sade's exit calls) to prove it.
 */

function survey(v: ChartView) {
  const head = ['What matters most to you?', 'People', 'Share'];
  if (v.who === 'churned') {
    return {
      head,
      rows: [
        ['Export to CSV', '170', '85%'],
        ['Dashboards', '20', '10%'],
        ['Smart Folders', '10', '5%'],
        ['Total (exit calls)', '200', ''],
      ],
      hi: [[0, 0], [0, 2]] as [number, number][],
    };
  }
  if (v.who === 'both') {
    return {
      head,
      rows: [
        ['Smart Folders', '338', '56%'],
        ['Export to CSV', '194', '32%'],
        ['Dashboards', '68', '11%'],
        ['Total', '600', ''],
      ],
      hi: [] as [number, number][],
    };
  }
  return {
    head,
    rows: [
      ['Smart Folders', '328', '82%'],
      ['Dashboards', '48', '12%'],
      ['Export to CSV', '24', '6%'],
      ['Total (survey responses)', '400', ''],
    ],
    hi: [] as [number, number][],
  };
}

export const case4: Case = {
  id: 'beloved-feature',
  number: 4,
  title: 'The Case of the Beloved Feature',
  tagline: '82% of customers love Smart Folders. So why are customers leaving?',
  player: 'ada',
  sidekick: 'hunch',
  season: 'A',
  cast,
  evidence: {
    survey: {
      id: 'survey',
      name: 'Customer Love Survey',
      icon: '💌',
      summary: 'What customers say matters most to them.',
      detail: 'Annual "What do you love?" survey, run by Mateo.\nSade added her exit-call answers to the same sheet.\n\nYou can re-cut this table: change whose answers are counted.',
      chart: {
        controls: [{ id: 'who', label: 'Whose answers', options: [{ id: 'current', label: 'Current customers (survey)' }, { id: 'churned', label: 'Churned customers (exit calls)' }, { id: 'both', label: 'Both' }] }],
        table: survey,
        note: (v) =>
          v.who === 'churned'
            ? '85% of the customers who left wanted Export to CSV. These are the answers from the exit calls.'
            : v.who === 'both'
              ? 'Mixed together, the two groups blur. Look at each group on its own.'
              : '82% of current customers picked Smart Folders.',
      },
    },
    churn: {
      id: 'churn',
      name: 'Churn Report',
      icon: '🚪',
      summary: 'Customers lost per quarter.',
      detail: 'Customers lost\n\nQ2: 106  (3% of customers)\nQ3: 212  (6% of customers)\n\nChurn doubled in the quarter Smart Folders 2 shipped.',
    },
    roadmap: {
      id: 'roadmap',
      name: 'Q3 Roadmap',
      icon: '🗺️',
      summary: 'What the product team built last quarter.',
      detail: 'Q3 THEME: "Give the people what they love"\n\n✅ Smart Folders 2: Smarter Folders (the whole quarter)\n\nCut for time:\n❌ Export to CSV (ticket age: 3 years, 400 upvotes)',
    },
    notebook: {
      id: 'notebook',
      name: "Sade's Call Notebook",
      icon: '📓',
      pic: 'call_notebook',
      summary: 'Exit calls with customers who cancelled.',
      detail: 'Exit calls, Q3. I rang all 212. 200 picked up.\n\n170 of 200 said the same thing:\n"I just need to get my data OUT."\n\nGerald (Acme; dog: Biscuit): "I asked for an export button in 2023."\nNoor (Lumen; dog: Professor Waffles): "Folders are nice. I needed a spreadsheet."',
    },
    sendlist: {
      id: 'sendlist',
      name: 'Survey Send List',
      icon: '📮',
      pic: 'survey_sendlist',
      summary: 'Who the Customer Love Survey was sent to.',
      detail: 'Audience filter:  status = "active"\n\nSent to: 4,000 customers\nExcluded: 212 accounts (status = "churned")\nReason: "no longer customers"',
    },
    ring: {
      id: 'ring',
      name: "Brad's Sleep Ring Report",
      icon: '💍',
      pic: 'sleep_ring',
      summary: 'He forwarded it to the whole company. Again.',
      detail: 'READINESS REPORT\n\nRecovery: 94%\n"You are ready to crush today."\n\nMeasured on: 1 finger\nNights with no data: 3 (ring was charging)\nThose nights are not in the average.',
    },
    mug: {
      id: 'mug',
      name: 'The Shame Mug',
      icon: '☕',
      summary: 'Chip is holding it on behalf of a TikTok campaign.',
      detail: '"World\'s Okayest PM." Chipped.\nLast awarded to: the traffic mix.',
    },
  },
  startingEvidence: ['survey', 'churn', 'roadmap', 'notebook', 'ring', 'mug'],
  steps: [
    { t: 'narrate', text: 'Monday, 9:01 AM.' },
    { t: 'slack', who: 'skyler', channel: 'exec-channel', text: 'churn doubled. but customers LOVE us. explain' },
    { t: 'slack', who: 'sade', channel: 'exec-channel', text: 'I rang every customer who left. I keep a notebook. Nobody has asked for the notebook.' },
    { t: 'slack', who: 'priya', channel: 'exec-channel', text: 'Situation: 82% love Smart Folders. Task: enjoy it. Action: enjoying it. Result: suspicious.' },
    { t: 'react', emoji: ['👀', '🚪', '😬', '🦆'], by: ['brad', 'sade', 'mateo', '?'] },

    { t: 'scene', spot: 'overview' },
    { t: 'narrate', text: '12:00 PM. The QBR Tribunal. Someone has brought a tote bag for the Shame Mug.' },
    { t: 'say', who: 'skyler', text: 'Order! Churn doubled last quarter. Brad says Customer Success let our customers walk out the door.' },
    { t: 'say', who: 'skyler', pose: 'smug', text: "Which makes the accused Sade Okonkwo. If guilty: the mug. For a quarter." },
    { t: 'say', who: 'sade', pose: 'smug', text: 'I have been at this company nine years, Skyler. I have spoken to every customer we have. Have you?' },
    { t: 'say', who: 'ada', pose: 'think', text: "(Sade knows every customer's first name. And their dog's name. Nobody has ever beaten her in a meeting.)" },
    { t: 'say', who: 'brad', pose: 'smug', text: "The survey is clear: customers love the product. So if they're leaving, it's the service. I made a slide. It's a door." },
    { t: 'say', who: 'brad', pose: 'happy', text: 'Eighty-two percent love it. That is product-market fit. It is on the slide after the door.' },
    { t: 'say', who: 'sade', pose: 'think', text: 'Product-market fit is when they stay, Brad. Ours are leaving.' },
    { t: 'say', who: 'hunch', pose: 'happy', text: 'I love surveys! People telling you exactly what they think. What could go wrong?' },

    {
      t: 'cross',
      title: 'The Love Survey',
      witness: 'brad',
      statements: [
        {
          text: 'The product is exactly what customers asked for. Directionally, nobody is leaving because of the product.',
          tell: {
            word: 'Directionally',
            steps: [
              { t: 'narrate', text: '(In slow motion: the hand goes to the tie again, right on "directionally".)' },
              { t: 'say', who: 'ada', pose: 'think', text: '("Directionally, nobody." He means nobody he asked. So who did he ask?)' },
            ],
          },
          contradiction: { evidence: 'notebook' },
          // The exit-call answers are in the survey sheet too, and say the same thing.
          also: [{ evidence: 'survey', view: { who: 'churned' } }],
          bonus: {
            answer: { evidence: 'roadmap' },
            steps: [
              { t: 'say', who: 'ada', pose: 'point', text: 'Exactly what they asked for? The roadmap cut Export to CSV. 400 upvotes, three years old.' },
              { t: 'say', who: 'brad', pose: 'smug', text: 'Cut for TIME, Ada. Not for lack of love.' },
              { t: 'say', who: 'ada', pose: 'think', text: '(So they asked, and did not get it. Did anybody leave because of it? Somebody will have written that down.)' },
            ],
          },
          press: [
            { t: 'say', who: 'brad', text: 'You give people what they love, they stay. That is the entire field of business.' },
            { t: 'say', who: 'sade', pose: 'think', text: 'Mm. And did anyone ask the people who left?' },
          ],
          onCorrect: [
            { t: 'say', who: 'ada', pose: 'point', text: 'Sade called every customer who cancelled. 170 of the 200 who picked up left for the same reason.' },
            { t: 'say', who: 'ada', text: '"I just need to get my data OUT." They wanted an export button. That\'s the product.' },
            { t: 'say', who: 'brad', pose: 'shock', text: 'But the survey says 82%! The survey and the notebook cannot both be true!' },
            { t: 'react', emoji: ['🔥', '📓', '👀', '🦆'] },
            { t: 'say', who: 'ada', pose: 'think', text: '(They can, actually. If they asked different people.)' },
          ],
        },
        {
          text: 'We surveyed our customers. 82% said Smart Folders is what matters most to them.',
          pressShout: 'SAMPLE SIZE?!',
          press: [
            { t: 'say', who: 'brad', pose: 'smug', text: 'Four hundred responses! Mateo ran it. He used a clipboard and everything.' },
            { t: 'say', who: 'ada', pose: 'think', text: '(Four hundred is a decent sample. The question is: four hundred of WHOM?)' },
          ],
        },
        {
          text: 'So we spent all of Q3 building Smart Folders 2. Customer-driven development!',
          press: [
            { t: 'say', who: 'priya', pose: 'sweat', text: 'Situation: Brad wanted folders. Task: folders. Action: folders inside the folders. Result: people seem... fine about it.' },
            { t: 'say', who: 'priya', pose: 'think', text: 'The triad signed off. Design, product, engineering. Three people, one Figma file, no customers in the room.' },
          ],
        },
        {
          text: "And churn doubled on Customer Success's watch. Mug to Sade.",
          press: [{ t: 'say', who: 'sade', pose: 'smug', text: 'On my watch, young man, every one of them got a phone call. Ask Gerald. Ask Biscuit.' }],
        },
      ],
      hints: [
        "Surveys can't be wrong. That's why they have checkboxes.",
        'Brad says nobody is leaving over the product. Did anyone talk to the people who left?',
        "The lie comes first this time. Go to statement 1 and present Sade's Call Notebook.",
      ],
      wrong: [
        { t: 'say', who: 'skyler', pose: 'think', text: "I don't see the contradiction, Ada. And my 12:30 is with a customer. Possibly one we still have." },
        { t: 'say', who: 'brad', pose: 'smug', text: '82% of people would call that a miss.' },
      ],
      replies: [
        {
          to: 'survey',
          steps: [
            { t: 'say', who: 'brad', pose: 'happy', text: 'That is MY survey! 82%! You are holding up my slide for me.' },
            { t: 'say', who: 'skyler', pose: 'think', text: 'He is right, Ada. That is the number he just read out. It cannot also be the objection.' },
          ],
        },
        {
          to: 'churn',
          steps: [
            { t: 'say', who: 'brad', pose: 'smug', text: 'Twice as many people left. I know. That is why we are all here, and why there is a mug.' },
            { t: 'say', who: 'skyler', pose: 'think', text: 'It says how many left. It does not say one word about why.' },
          ],
        },
        {
          to: 'ring',
          steps: [
            { t: 'say', who: 'brad', pose: 'happy', text: 'You read my readiness report? 94% recovered!' },
            { t: 'say', who: 'skyler', text: 'I would like it noted that a ring is not a customer.' },
          ],
        },
        {
          to: 'roadmap',
          steps: [
            { t: 'say', who: 'brad', pose: 'smug', text: 'Folders, all quarter. That is exactly what I said we built. Next slide.' },
          ],
        },
      ],
    },

    { t: 'say', who: 'skyler', pose: 'think', text: 'Who ran this survey?' },
    { t: 'say', who: 'mateo', pose: 'sweat', text: 'How might we... say that it was me? I brought the send list, in case that helps.' },
    { t: 'gain', evidence: 'sendlist', text: '📮 Survey Send List added to your Evidence Drive.' },

    {
      t: 'cross',
      title: 'How Might We Survey',
      witness: 'mateo',
      statements: [
        {
          text: 'How might we describe the survey? Rigorous. Neutral wording. Four hundred responses.',
          press: [
            { t: 'say', who: 'mateo', pose: 'happy', text: 'I tested the wording on five people first. Then I tested the test.' },
            { t: 'say', who: 'ada', text: "(The questions are fine. It's a good survey. So who did he send it to?)" },
          ],
          adds: {
            text: "We sent it to every customer we've ever had. Everyone got a voice.",
            contradiction: { evidence: 'sendlist' },
            objection: 'CHECK THE SEND LIST!',
            press: [
              { t: 'say', who: 'mateo', text: 'How might we define "everyone"? ...Everyone in the customer list. The current one.' },
              { t: 'say', who: 'ada', pose: 'think', text: '("The current one." There it is.)' },
            ],
            onCorrect: [
              { t: 'say', who: 'ada', pose: 'point', text: 'The send list has a filter: status equals "active". It skipped all 212 customers who cancelled.' },
              { t: 'say', who: 'ada', text: 'Reason given: "no longer customers".' },
              { t: 'say', who: 'mateo', pose: 'shock', text: 'How might we... have only asked the people who stayed?!' },
              { t: 'say', who: 'sade', pose: 'smug', text: 'You asked the guests still at the party whether they like the party.' },
            ],
          },
        },
        {
          text: 'And the people who answered were delighted. How might they not be?',
          press: [{ t: 'say', who: 'mateo', pose: 'think', text: 'Is that a yes-or-no question? I only do open-ended.' }],
        },
      ],
      hints: [
        'How might we find a contradiction? Ha! I can do the voice too.',
        'Mateo says the survey went to every customer ever. Check who it was actually sent to.',
        'Go to statement 2 and present the Survey Send List.',
      ],
      wrong: [
        { t: 'say', who: 'mateo', pose: 'think', text: 'How might we connect that to the survey? I genuinely want to know.' },
        { t: 'say', who: 'skyler', text: "Interesting. Wrong, but interesting. I'm docking your credibility." },
      ],
      replies: [
        {
          to: 'survey',
          steps: [
            { t: 'say', who: 'mateo', pose: 'happy', text: 'Those are the answers. I am proud of the answers. How might we talk about who gave them?' },
            { t: 'say', who: 'skyler', text: 'The results do not tell me how the survey was run, Ada.' },
          ],
        },
        {
          to: 'notebook',
          steps: [
            { t: 'say', who: 'sade', pose: 'smug', text: 'My notebook is what people told ME, dear. This young man never saw it.' },
            { t: 'say', who: 'mateo', pose: 'sweat', text: 'There is a notebook?' },
          ],
        },
        {
          to: 'roadmap',
          steps: [
            { t: 'say', who: 'mateo', pose: 'think', text: 'I do not choose what gets built. I ask the question, and then I watch.' },
          ],
        },
      ],
    },

    { t: 'say', who: 'brad', pose: 'smug', text: 'A few names fell off a list. That happens. Who even were they?' },
    { t: 'say', who: 'hunch', pose: 'happy', text: 'A matching game! This time you want the SAME number in both documents. One tap in each.' },
    {
      t: 'reconcile',
      who: 'skyler',
      mode: 'same',
      prompt: 'Who was left off the list? Find the number that is in both documents.',
      docs: [{ evidence: 'churn' }, { evidence: 'sendlist' }],
      answer: ['212', '212'],
      objection: 'NOT TO EVERYONE!',
      onCorrect: [
        { t: 'say', who: 'ada', pose: 'point', text: '212 customers lost in Q3. 212 accounts left off the survey. They are the same people.' },
        { t: 'say', who: 'sade', pose: 'think', text: 'I could read you the names. I could also read you the dogs.' },
        { t: 'say', who: 'mateo', pose: 'sweat', text: 'How might we have asked everyone except the only people with a complaint?' },
      ],
      hints: [
        'I found a 2 in both of them! Does that count?',
        'One document counts the customers who left. The other counts the accounts that never got the survey.',
        'Tap 212 in the Churn Report (Q3), and 212 in the Survey Send List (Excluded).',
      ],
      wrong: [
        { t: 'say', who: 'skyler', pose: 'think', text: 'Those are two different numbers, Ada. Even I can see that, and I have not opened either document.' },
      ],
    },

    { t: 'say', who: 'brad', pose: 'point', text: "Fine! Some people didn't get the survey. That doesn't prove the product drove them away!" },
    { t: 'say', who: 'hunch', pose: 'happy', text: "Re-cut time! Sade put her exit-call answers in the same sheet. Change WHOSE answers the survey table counts." },

    {
      t: 'present',
      who: 'skyler',
      prompt: 'Then show me what the customers who left actually wanted.',
      answer: { evidence: 'survey', view: { who: 'churned' } },
      objection: 'ASK THE ONES WHO LEFT!',
      onCorrect: [
        { t: 'say', who: 'ada', pose: 'point', text: 'Among customers who left, 85% wanted one thing: Export to CSV. Only 5% cared about Smart Folders.' },
        { t: 'say', who: 'ada', text: 'The survey only reached people who stayed. Of course they love Smart Folders. It\'s part of why they stayed.' },
        { t: 'say', who: 'ada', text: 'Then the roadmap spent a whole quarter on folders, and cut the export button the leavers were asking for.' },
        {
          t: 'picture', caption: 'They asked the guests who were still at the party.', focus: 13, to: 90,
          alt: 'Sade pulls back a curtain at an office party. Outside in the rain, a large crowd with suitcases points at a door that is chained and padlocked. Inside, Mateo smiles with a microphone and interviews four small guests in party hats, who hug folders.',
        },
        { t: 'say', who: 'hunch', pose: 'smug', text: "It has a name: survivorship bias. You only heard from the survivors. I knew that the whole time." },
        { t: 'say', who: 'priya', pose: 'shock', text: 'The export ticket is three years old. It has 400 upvotes. I thought those were... decorative.' },
        { t: 'say', who: 'brad', pose: 'shock', text: 'So the 82% were real... and useless?!' },
        { t: 'react', emoji: ['🎉', '📓', '🔥', '🦆'] },
      ],
      wrongCut: [
        { t: 'say', who: 'hunch', pose: 'think', text: 'Right table! Wrong people. Skyler asked about the customers who LEFT. (No Credibility lost.)' },
      ],
      hints: [
        'Have you tried asking the folders? They seem smart.',
        'The survey table can count different groups. Which group did Skyler ask about?',
        'Open the Customer Love Survey, set "Whose answers" to "Churned customers (exit calls)", then present.',
      ],
      wrong: [{ t: 'say', who: 'skyler', text: "That's not what the leavers wanted, Ada. Show me their answers." }],
      replies: [
        {
          to: 'notebook',
          steps: [
            { t: 'say', who: 'sade', pose: 'happy', text: 'Thank you, dear. But that is 170 people and my handwriting.' },
            { t: 'say', who: 'skyler', pose: 'think', text: 'I want it in a table, next to everything else they could have asked for. Sade gave those answers to somebody.' },
          ],
        },
        {
          to: 'churn',
          steps: [
            { t: 'say', who: 'skyler', pose: 'think', text: 'That tells me 212 people left. I asked what they wanted before they did.' },
          ],
        },
        {
          to: 'sendlist',
          steps: [
            { t: 'say', who: 'skyler', pose: 'think', text: 'That is who we did not ask. Now show me what they would have said.' },
          ],
        },
      ],
    },

    { t: 'say', who: 'skyler', pose: 'happy', text: 'This tribunal finds Sade Okonkwo... NOT GUILTY!' },
    { t: 'say', who: 'sade', pose: 'happy', text: 'Naturally. I shall ring Gerald with the good news. And Biscuit.' },
    { t: 'react', emoji: ['🎉', '🎉', '🐶', '🦆'] },
    { t: 'say', who: 'skyler', pose: 'think', text: 'Which leaves the Shame Mug.' },
    { t: 'say', who: 'sam', pose: 'sweat', text: 'Can a filter hold a mug? I nominate: status equals "active".' },
    { t: 'say', who: 'skyler', pose: 'smug', text: 'Granted. Only active mugs will be surveyed about it.' },
    { t: 'say', who: 'brad', pose: 'sweat', text: "(retitles his slide 'Key Learnings'. Surveys everyone still in the room. 100% approve. Dramatically.)" },
    {
      t: 'end',
      title: 'Not guilty!',
      text: 'Action items: Build Export to CSV (Priya). Survey the customers who leave, too (Mateo). Call Gerald back (Sade). Follow up (nobody).',
    },
  ],
};
