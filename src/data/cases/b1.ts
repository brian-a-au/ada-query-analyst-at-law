import type { Case, ChartView, Spot } from '../../engine/types';
import { aiCast as cast } from '../cast';

/**
 * Series B, Case 1: The Case of the Pipeline Almost.
 * The dollar is: a promise.
 * Truth: the investor deck says Q3 bookings were $4.2M across 31 deals. Only
 * 24 deals ($2.9M) are signed. The other 7 ($1.3M) sit in a pipeline stage
 * called "Verbal Commit", which Val used honestly. The bookings report counts
 * that stage as closed because of a "temporary" setting from a year-end push
 * that nobody removed. Fix: a booking is a signed contract, by definition.
 */

/** Series B seating: the investor judges, his associate prosecutes, Brad "helps". */
export const B_SPOTS: Record<string, Spot> = { observer: 'judge', bea: 'prosecution', brad: 'cocounsel', skyler: 'witness' };

function pipeline(v: ChartView) {
  const head = ['Stage', 'Deals', 'Value', 'Signed?', 'Counted as closed'];
  const signedOnly = v.closed === 'signed';
  return {
    head,
    rows: [
      ['Closed Won', '24', '$2.9M', 'Yes, all 24', 'Yes'],
      ['Verbal Commit', '7', '$1.3M', 'No, none', signedOnly ? 'No' : 'Yes'],
      ['Negotiation', '12', '$2.2M', 'No', 'No'],
      ['Q3 bookings', signedOnly ? '24' : '31', signedOnly ? '$2.9M' : '$4.2M', '', ''],
    ],
    hi: (signedOnly ? [[1, 4], [3, 2]] : [[3, 2]]) as [number, number][],
  };
}

export const b1: Case = {
  id: 'pipeline-almost',
  number: 13,
  label: '1',
  season: 'B',
  set: 'dataroom',
  title: 'The Case of the Pipeline Almost',
  tagline: 'The deck says $4.2M in bookings. The investors can only find $2.9M of signatures.',
  player: 'ada',
  sidekick: 'hunch',
  spots: B_SPOTS,
  cast,
  evidence: {
    preread: {
      id: 'preread',
      name: "Pre-read: Request 12a, Q3 Bookings",
      icon: '📎',
      summary: 'Sent the night before. Nobody read it.',
      detail: "DILIGENCE PRE-READ · Request 12a\nFrom: Bea Novak, Vance Capital\n\nTopic: Q3 bookings, as claimed on slide 9 ($4.2M, 31 deals).\n\nWhat I will ask:\n1. What is a booking? (Answer in one sentence. I have timed it.)\n2. Show me the signatures.\n3. What does \"Verbal Commit\" mean, and who decided it counts?\n\nPlease read before the session. Nobody does. I know. I can tell.\nP.S. I have tabbed this pre-read. Tab 0.",
    },
    deck: {
      id: 'deck',
      name: 'Investor Deck, Slide 9',
      icon: '📊',
      summary: 'The bookings slide in the data room.',
      detail: 'SERIES B DATA ROOM · Slide 9\n\n"Q3 bookings: $4.2M across 31 closed deals."\n\nSource: Bookings report (auto-generated).\nSpeaker note from Brad: "say it slowly."',
    },
    crm: {
      id: 'crm',
      name: 'Pipeline by Stage',
      icon: '🧮',
      summary: 'Every Q3 deal in the CRM, grouped by stage.',
      detail: 'Q3 deals by pipeline stage, straight from the CRM.\n\nYou can re-cut this table: choose which stages count as closed.',
      chart: {
        controls: [{ id: 'closed', label: 'Count as closed', options: [{ id: 'report', label: 'Report setting' }, { id: 'signed', label: 'Signed contracts only' }] }],
        table: pipeline,
        note: (v) => (v.closed === 'signed' ? 'Signed only: 24 deals, $2.9M. Every one has a signature.' : 'Report setting: 31 deals, $4.2M. Seven have no signature.'),
      },
    },
    contract: {
      id: 'contract',
      name: 'Marlow Order Form',
      icon: '📝',
      summary: 'The biggest of the seven. $400K.',
      detail: 'ORDER FORM · Marlow Freight · $400,000\n\nStatus: Sent 71 days ago\nViewed by customer: 9 times\n\nSignature: ______________\nDate: ______________',
    },
    thumb: {
      id: 'thumb',
      name: 'Slack Thread with Marlow',
      icon: '👍',
      pic: 'slack_thumb',
      summary: 'The moment Marlow "said yes".',
      detail: '#marlow-shared\n\nVal: so we are good for the 400K?? 🎉\nMarlow buyer: 👍\nVal: AMAZING. Ringing the gong!!\n\nMarlow buyer (2 min later): the thumbs up meant "got your message".\nMarlow buyer: still need legal and budget sign-off.\n(Val has left the channel to ring the gong.)',
    },
    reportdef: {
      id: 'reportdef',
      name: 'Bookings Report Settings',
      icon: '⚙️',
      summary: 'Which stages the bookings report counts as closed.',
      detail: 'BOOKINGS REPORT · settings\n\nClosed stages: Closed Won, Verbal Commit\n\nChange note (last December):\n"Adding Verbal Commit TEMPORARILY for the year-end push.\n Will remove in January."\n\nLast edited: last December.',
    },
    mug: {
      id: 'mug',
      name: 'The Shame Mug',
      icon: '☕',
      summary: 'Now clipped to the term sheet.',
      detail: '"World\'s Okayest PM." Chipped.\nWhoever holds it at signing is in the closing photo.\nLena has had it laminated into the closing checklist.',
    },
  },
  preread: { evidence: 'preread', minutes: 4 },
  startingEvidence: ['preread', 'deck', 'crm', 'contract', 'mug'],
  steps: [
    { t: 'scene', spot: 'slack' },
    { t: 'slack', who: 'bea', channel: 'data-room', text: 'Request 12a: reconcile Q3 bookings. Deck says $4.2M. I can find signatures for $2.9M. In the data room by end of day, please.' },
    { t: 'slack', who: 'val', channel: 'data-room', text: 'They are all basically signed. I rang the gong for every one.' },
    { t: 'slack', who: 'brad', channel: 'data-room', text: 'Co-counsel here. $4.2M is the number I like.' },
    { t: 'react', emoji: ['👀', '😬', '👀', '🦆'], by: ['odalys', 'val', 'chip', 'hunch'] },
    { t: 'narrate', text: '(The duck still reacts. These days everyone knows who it is. It has started citing sources.)' },

    { t: 'scene', spot: 'dataroom' },
    { t: 'narrate', text: 'Series B. The round is led by Sterling Vance, who loved the "AI Analyst". His firm now gets to check every number the company has ever shown anyone.' },
    { t: 'narrate', text: 'The QBR Tribunal has moved into the Data Room. There are more binders than chairs.' },
    { t: 'say', who: 'observer', text: 'Order. I am presiding, because it is my money. First question. The bookings. Are they AI?' },
    { t: 'say', who: 'skyler', pose: 'sweat', text: 'They are... bookings, Sterling. (I used to sit in that chair.)' },
    { t: 'say', who: 'bea', text: 'Bea Novak, diligence. Request 12a. The deck claims $4.2 million in Q3 bookings. $1.3 million of it has no signature.' },
    { t: 'say', who: 'bea', pose: 'point', text: 'All seven unsigned deals belong to one account executive. Ms. Valentina Cruz.' },
    { t: 'say', who: 'val', pose: 'happy', text: 'Val! Hi! Great to meet you, love the binder. Those seven are basically done.' },
    { t: 'say', who: 'observer', pose: 'think', text: 'If the number is wrong, Ms. Cruz carries the Shame Mug into the closing photo.' },
    { t: 'say', who: 'brad', pose: 'smug', text: "Relax, team. I'm co-counsel now. I made a slide. It's the same slide, but I'm on your side of it." },
    { t: 'say', who: 'hunch', pose: 'happy', text: 'I checked the bookings report. 31 rows. Then I checked again. Still 31. Source attached. I do that now.' },
    { t: 'say', who: 'ada', pose: 'think', text: "(Bea isn't wrong about the signatures. So the question is why the report counted them.)" },

    {
      t: 'cross',
      title: 'Request 12a',
      witness: 'bea',
      statements: [
        {
          text: 'The deck reports Q3 bookings of $4.2 million, across 31 closed deals.',
          define: {
            word: "closed",
            steps: [
              { t: 'say', who: 'bea', text: "Closed: nobody has to call anybody back. I did not think that word needed a tab. It has one now." },
            ],
          },
          press: [
            { t: 'say', who: 'bea', text: 'Slide 9. I have it under tab 12, sub-tab a. I have everything under a tab.' },
            { t: 'say', who: 'brad', pose: 'happy', text: 'Great slide. Whoever made it should feel great.' },
            { t: 'say', who: 'bea', text: 'Your feelings are orthogonal to Request 12a, Mr. Upward.' },
            { t: 'say', who: 'elliot', pose: 'happy', text: 'Orthogonal: independent of. Used correctly. In a meeting. I taught math for nine years and never once heard that.' },
          ],
        },
        {
          text: 'A booking is a signed contract. I found signatures on 24 deals, worth $2.9 million.',
          pressShout: 'DEFINE BOOKING!',
          press: [
            { t: 'say', who: 'bea', text: 'Signed by both parties, with a date. That is the definition in your own finance policy. Tab 3.' },
            { t: 'say', who: 'odalys', pose: 'smug', text: 'I wrote tab 3. She quoted it correctly. I like her.' },
            { t: 'say', who: 'ada', pose: 'think', text: "(A definition, stated up front. She's good. And she's right about the 24.)" },
          ],
        },
        {
          text: 'The other seven deals, $1.3 million, have no signature at all.',
          press: [
            { t: 'say', who: 'val', pose: 'happy', text: 'No signature YET. Yet! They all said yes.' },
            { t: 'say', who: 'bea', text: 'Noted. "Yet" is not a contract status.' },
          ],
        },
        {
          text: 'So Ms. Cruz marked seven unsigned deals as Closed Won. By hand. That is how they reached the deck.',
          contradiction: { evidence: 'crm' },
          objection: 'CHECK THE STAGE!',
          press: [
            { t: 'say', who: 'bea', text: 'It is the only explanation. The report counts closed deals. They were counted. Therefore someone closed them.' },
            { t: 'say', who: 'ada', pose: 'think', text: '("Therefore." What stage are those seven deals actually in? The CRM will say.)' },
          ],
          onCorrect: [
            { t: 'say', who: 'ada', pose: 'point', text: 'Val never marked them Closed Won. All seven sit in a different stage: Verbal Commit.' },
            { t: 'say', who: 'ada', text: 'Closed Won has exactly 24 deals. Every one of them is signed. She labelled the other seven as what they were.' },
            { t: 'say', who: 'bea', pose: 'think', text: '...Correct. I withdraw "by hand". The question stands. Why does your report count a stage that is not closed?' },
            { t: 'say', who: 'val', pose: 'smug', text: 'Because Verbal Commit IS closed. Spiritually.' },
            { t: 'react', emoji: ['🔥', '🧮', '👀', '🦆'] },
          ],
        },
      ],
      hints: [
        "Bea's numbers are right. Look for the statement where she guesses at HOW it happened.",
        'She says Val marked the seven deals Closed Won. Open Pipeline by Stage and find where they really are.',
        'Present Pipeline by Stage against "Ms. Cruz marked seven unsigned deals as Closed Won". Source: row 2.',
      ],
      wrong: [
        { t: 'say', who: 'bea', text: 'That does not answer Request 12a. I am adding a Request 12b.' },
        { t: 'say', who: 'observer', text: 'Credibility matters in a round, Ms. Query.' },
      ],
      replies: [
        {
          to: 'deck',
          steps: [
            { t: 'say', who: 'brad', pose: 'happy', text: 'Read it out again. Slowly. There is a speaker note about that.' },
            { t: 'say', who: 'bea', pose: 'think', text: 'Slide 9 is the claim, Mr. Upward. It cannot also be the objection.' },
          ],
        },
        {
          to: 'crm',
          steps: [
            { t: 'say', who: 'bea', text: 'I read those same rows. 24 signed, seven not. We are reading one table at each other, Ms. Query.' },
          ],
        },
        {
          to: 'contract',
          steps: [
            { t: 'say', who: 'val', pose: 'sweat', text: 'That line is not blank. It is open-minded.' },
            { t: 'say', who: 'bea', text: 'It is one of my seven, and it has no signature. I would call that agreement.' },
          ],
        },
        {
          to: 'preread',
          steps: [
            { t: 'say', who: 'bea', pose: 'happy', text: 'You opened it. I need a moment. Nobody has ever quoted my own tab back to me.' },
            { t: 'say', who: 'observer', text: 'Moving, Ms. Novak. It is also a list of questions, and I have those already.' },
          ],
        },
      ],
    },

    { t: 'say', who: 'observer', pose: 'think', text: 'Ms. Cruz. Explain "Verbal Commit". Is it a commitment made by an AI voice?' },
    { t: 'say', who: 'val', pose: 'happy', text: 'I would LOVE to explain. *rings gong*' },
    { t: 'say', who: 'val', text: 'Vintage, by the way. Liquidation sale. Some potluck startup. It came pre-rung.' },

    {
      t: 'cross',
      title: 'Basically Done',
      witness: 'val',
      statements: [
        {
          text: 'Verbal Commit means the customer said yes. Out loud. With their actual voice.',
          define: {
            word: "yes",
            steps: [
              { t: 'say', who: 'val', pose: 'happy', text: "Yes: any positive signal. A thumbs-up counts. A nod counts double." },
            ],
          },
          pressShout: 'OUT LOUD?!',
          replies: [
            {
              to: 'thumb', fair: true,
              steps: [
            { t: 'say', who: 'val', pose: 'happy', text: 'A thumb is loud! You should hear how hard they pressed it.' },
            { t: 'say', who: 'observer', pose: 'think', text: 'Not a voice, then. She has told us so herself. I would rather know whether it was a yes.' },
          ],
            },
          ],
          press: [
            { t: 'say', who: 'val', pose: 'sweat', text: 'Out loud, or typed. Or an emoji. A yes is a yes! Here, look how excited Marlow was.' },
            { t: 'gain', evidence: 'thumb', text: '👍 Slack Thread with Marlow added to your Evidence Drive.' },
            { t: 'say', who: 'chip', pose: 'happy', text: "That's my rep. I taught her that. I had a customer who said yes with a wink once." },
          ],
          adds: {
            text: 'Take Marlow. $400K. They said yes, clear as day, and I logged it. The signature is a formality.',
            contradiction: { evidence: 'thumb' },
            objection: 'READ THE THREAD!',
            press: [
              { t: 'say', who: 'val', pose: 'smug', text: 'They have opened the order form nine times. Nine! That is nine yeses.' },
              { t: 'say', who: 'ada', pose: 'think', text: '(Or nine people in Legal. What did Marlow actually say?)' },
            ],
            onCorrect: [
              { t: 'say', who: 'ada', pose: 'point', text: 'Marlow replied with a thumbs up. Two minutes later: "the thumbs up meant got your message. Still need legal and budget sign-off."' },
              { t: 'say', who: 'ada', text: 'You never saw it. You had already left the channel to ring the gong.' },
              { t: 'say', who: 'val', pose: 'shock', text: 'A thumbs up is not a YES?! Then what have I been ringing this for?!' },
              { t: 'say', who: 'chip', pose: 'sweat', text: 'I had a customer who sent a thumbs up. ...It was to a different message.' },
              { t: 'say', who: 'bea', text: 'For the record: Ms. Cruz logged the deal as Verbal Commit, which is an honest label for a thumbs up. The label is not the problem.' },
              { t: 'react', emoji: ['🔥', '👍', '😱', '🦆'] },
              { t: 'say', who: 'hunch', pose: 'think', text: 'I found the settings page for the bookings report. I have not read it aloud, in case it is bad. Source attached.' },
              { t: 'gain', evidence: 'reportdef', text: '⚙️ Bookings Report Settings added to your Evidence Drive.' },
            ],
          },
        },
        {
          text: "And once a deal is in Verbal Commit, the bookings report counts it. I don't make the report. I just make the deals!",
          press: [
            { t: 'say', who: 'hunch', pose: 'think', text: 'I am looking that up. The report has a settings page. Nobody has opened it this year. Source pending.' },
            { t: 'say', who: 'ada', pose: 'think', text: '(Hunch is going to cite something, and it might be real. I am not used to this.)' },
          ],
        },
      ],
      hints: [
        'Val is holding something back. Press her about what "said yes" means.',
        'She says Marlow said yes, clear as day. You now have the thread where it happened.',
        'Present the Slack Thread with Marlow against "They said yes, clear as day". Source: the message two minutes later.',
      ],
      wrong: [
        { t: 'say', who: 'val', pose: 'happy', text: "Love the energy! That's not it though. Want me to ring the gong anyway?" },
        { t: 'say', who: 'observer', text: 'Please do not ring the gong.' },
      ],
      replies: [
        {
          to: 'thumb',
          steps: [
            { t: 'say', who: 'val', pose: 'happy', text: 'That is Marlow. I love Marlow. I was talking about the report, which I love less.' },
          ],
        },
        {
          to: 'contract',
          steps: [
            { t: 'say', who: 'val', pose: 'happy', text: 'Four hundred thousand dollars! Look at all that white space at the bottom!' },
            { t: 'say', who: 'observer', pose: 'think', text: 'The line is blank. Nobody in this room is claiming otherwise.' },
          ],
        },
        {
          to: 'crm',
          steps: [
            { t: 'say', who: 'val', pose: 'smug', text: 'There they are. My seven. Look how nicely they line up.' },
            { t: 'say', who: 'bea', text: 'They are in that stage, and none of them is signed. The witness has not denied either one.' },
          ],
        },
      ],
    },

    { t: 'say', who: 'observer', pose: 'think', text: 'Ms. Cruz. One deal was a thumbs up. What about the other six? What does Verbal Commit actually mean?' },
    { t: 'say', who: 'val', pose: 'sweat', text: "Ooh, I would love to get into that. Truly. But I am SLAMMED today. Back to back. Look at my calendar." },
    { t: 'narrate', text: "(Three meetings appear over Val's head. All of them say Busy. One of them says it twice.)" },
    { t: 'say', who: 'hunch', pose: 'think', text: 'Each block is an excuse. Show her proof for each one and she will have to decline it. Source: every salesperson I have ever scheduled.' },
    {
      t: 'locks',
      who: 'val',
      blocks: [
        {
          label: '2:00 Pipeline review',
          prompt: "Can't talk, pipeline review! All seven deals are moving. Flying! You can't show me one that's stuck.",
          answer: { evidence: 'contract' },
          onCorrect: [
            { t: 'say', who: 'ada', pose: 'point', text: 'The Marlow order form. Sent 71 days ago. Opened nine times. Not signed. That is not flying. That is parked.' },
            { t: 'say', who: 'val', pose: 'sweat', text: "Okay. Marlow is taking a moment. I'll... decline the pipeline review." },
          ],
          hints: ['She says no deal is stuck. One document shows how long Marlow has been waiting.', 'Present the Marlow Order Form.'],
          replies: [
            {
              to: 'thumb',
              steps: [
                { t: 'say', who: 'val', pose: 'happy', text: 'A thumb going UP, Ada. Up is a direction. That deal is in motion.' },
                { t: 'say', who: 'observer', pose: 'think', text: 'That thread has no date on it. It cannot tell me how long anything has been waiting.' },
              ],
            },
          ],
        },
        {
          label: '2:30 Customer call',
          prompt: "Also I have a customer call. With a customer who said YES. Customers say yes to me constantly.",
          answer: { evidence: 'thumb' },
          onCorrect: [
            { t: 'say', who: 'ada', pose: 'point', text: 'Marlow again. "Still need legal and budget sign-off." Is Legal joining this call?' },
            { t: 'say', who: 'val', pose: 'sweat', text: 'That call is... more of a check-in. Declined. It was optional anyway.' },
          ],
          hints: ['She says customers say yes. You have the thread where one "said yes".', 'Present the Slack Thread with Marlow.'],
        },
        {
          label: '3:00 Hard stop',
          prompt: "And then I have a hard stop. The other six are different! The other six are basically signed.",
          answer: { evidence: 'crm' },
          onCorrect: [
            { t: 'say', who: 'ada', pose: 'point', text: 'Verbal Commit, seven deals. The "Signed?" column says: "No, none."' },
            { t: 'say', who: 'val', pose: 'shock', text: 'FINE. Nobody said yes out loud! Verbal Commit is the stage I pick when I can FEEL a yes coming.' },
            { t: 'say', who: 'val', pose: 'think', text: 'There is no stage called "good vibes". I asked. So I used the closest one. I never called them closed.' },
            { t: 'say', who: 'bea', text: 'Noted. A feeling, with a forecast category. Honest, in its way. It is the report that promoted it to a booking.' },
          ],
          hints: ['She says the other six are basically signed. One table shows how many of the seven are signed.', 'Present Pipeline by Stage.'],
          replies: [
            {
              to: ['contract', 'thumb'],
              steps: [
                { t: 'say', who: 'val', pose: 'smug', text: 'That is Marlow again! Marlow is one deal. I said the OTHER six.' },
              ],
            },
          ],
        },
      ],
      wrong: [
        { t: 'say', who: 'val', pose: 'happy', text: "Sorry, can't look at that right now, I'm in a meeting! (She is not in a meeting.)" },
        { t: 'say', who: 'observer', text: 'Credibility deducted.' },
      ],
    },

    { t: 'say', who: 'observer', pose: 'think', text: 'Then I have one question, and for once it is not about AI. What were Q3 bookings?' },

    {
      t: 'present',
      who: 'observer',
      prompt: 'Show me Q3 bookings, counted the way your own policy defines a booking.',
      answer: { evidence: 'crm', view: { closed: 'signed' } },
      objection: 'RE-CUT THE PIPELINE!',
      onCorrect: [
        { t: 'say', who: 'ada', pose: 'point', text: 'Signed contracts only: 24 deals. $2.9 million. That is the number.' },
        { t: 'say', who: 'ada', text: 'The other $1.3 million is real pipeline. It is just not bookings yet.' },
        {
          t: 'picture', caption: 'Seven deals said yes. None of them said it with a pen.', focus: 14, to: 50,
          alt: 'Seven chairs stand around a long meeting table. In each one floats a golden thumbs-up balloon, with an unsigned contract and an unused pen in front of it. Val sprays champagne. Bea searches an open book with a magnifying glass and finds nothing.',
        },
        { t: 'say', who: 'bea', pose: 'happy', text: 'Request 12a: closed. Corrected figure accepted. Nobody has ever handed me a smaller number on purpose before.' },
        { t: 'say', who: 'observer', pose: 'think', text: '2.9. Is that an AI number?' },
        { t: 'say', who: 'hunch', pose: 'happy', text: 'No. I counted. 24 rows, 24 signatures. Source attached.' },
        { t: 'react', emoji: ['🎉', '🧮', '🎉', '🦆'] },
      ],
      wrongCut: [
        { t: 'say', who: 'bea', text: 'That view still counts seven unsigned deals. Change what counts as closed, then present. (No Credibility lost.)' },
      ],
      hints: [
        'A booking is a signed contract. One piece of evidence lets you choose what counts as closed.',
        'Open Pipeline by Stage and switch "Count as closed" to signed contracts only.',
        'Present Pipeline by Stage with "Signed contracts only" selected. Source: tab 3, apparently.',
      ],
      wrong: [{ t: 'say', who: 'observer', text: 'That is not a bookings number, Ms. Query. Mr. Upward, stop nodding.' }],
      replies: [
        {
          to: 'deck',
          steps: [
            { t: 'say', who: 'brad', pose: 'happy', text: 'YES. That one. Co-counsel seconds that one.' },
            { t: 'say', who: 'observer', text: 'Seven of those deals have no signature. Mr. Upward, you may un-second it.' },
          ],
        },
        {
          to: 'contract',
          steps: [
            { t: 'say', who: 'bea', pose: 'think', text: '$400,000, and a blank line. That is one deal, and it is not a booking. He asked for all of the ones that are.' },
          ],
        },
        {
          to: 'reportdef',
          steps: [
            { t: 'say', who: 'bea', text: 'That is how the report defines a booking. He asked how the policy does. They have clearly never compared notes.' },
          ],
        },
      ],
    },

    { t: 'say', who: 'bea', pose: 'point', text: 'Request 12b. Ms. Cruz never called those deals closed. Something did. I would like to meet it.' },
    {
      t: 'present',
      who: 'bea',
      prompt: 'Show me what told the report to count Verbal Commit as a booking. Source.',
      answer: { evidence: 'reportdef' },
      objection: 'READ THE CHANGE NOTE!',
      onCorrect: [
        { t: 'say', who: 'ada', pose: 'point', text: 'The report\'s own settings. Closed stages: Closed Won, and Verbal Commit.' },
        { t: 'say', who: 'ada', text: 'Last December someone added Verbal Commit. The note says: temporarily, for the year-end push. Will remove in January.' },
        { t: 'say', who: 'odalys', pose: 'shock', text: 'It has been January for ten months.' },
        { t: 'say', who: 'bea', pose: 'happy', text: 'Request 12b: closed. A temporary setting, with tenure.' },
        { t: 'react', emoji: ['⚙️', '📅', '😱', '🦆'] },
      ],
      hints: [
        'Nobody counted those deals. A report did. Reports do what they are told.',
        'Something lists which stages the bookings report treats as closed. You were handed it after the thumbs up.',
        'Present the Bookings Report Settings. Source: the change note.',
      ],
      wrong: [
        { t: 'say', who: 'bea', text: 'That shows what was counted. I asked what did the counting.' },
        { t: 'say', who: 'observer', text: 'Credibility deducted.' },
      ],
      replies: [
        {
          to: 'crm',
          steps: [
            { t: 'say', who: 'hunch', pose: 'think', text: 'That says they were counted. I checked it 31 times. It does not say who asked for that.' },
            { t: 'say', who: 'observer', text: 'Credibility deducted.' },
          ],
        },
        {
          to: 'deck',
          steps: [
            { t: 'say', who: 'brad', pose: 'sweat', text: 'Slide 9 never told anybody anything! It only repeats what it hears!' },
            { t: 'say', who: 'bea', pose: 'think', text: 'I agree with Mr. Upward. I will need to sit with that.' },
          ],
        },
      ],
    },

    { t: 'say', who: 'observer', pose: 'happy', text: 'This... diligence session finds Ms. Cruz NOT GUILTY. She labelled a maybe as a maybe. The report did the rest.' },
    { t: 'say', who: 'val', pose: 'happy', text: 'NOT GUILTY! Can I ring it? I am going to ring it.' },
    { t: 'say', who: 'observer', pose: 'think', text: 'Which leaves the mug.' },
    { t: 'say', who: 'sam', pose: 'sweat', text: 'Can a pipeline stage hold a mug? I nominate Verbal Commit. It said it would.' },
    { t: 'say', who: 'observer', pose: 'smug', text: 'Granted. Verbally.' },
    { t: 'say', who: 'brad', pose: 'happy', text: "(retitles his slide from 'Key Learnings' to 'Key Wins'. It is the same slide. Dramatically.)" },
    {
      t: 'end',
      title: 'Reconciled!',
      text: 'Action items: Remove Verbal Commit from closed stages (Omar). Get Marlow signed, with a pen (Val). Stop ringing the gong for emoji (Val). Follow up (nobody).',
      choices: [
        { id: 'remove', label: 'Remove Verbal Commit from closed stages (Omar)' },
        { id: 'sign', label: 'Get Marlow signed, with a pen (Val)' },
        { id: 'gong', label: 'Stop ringing the gong for emoji (Val)' },
      ],
    },
  ],
};
