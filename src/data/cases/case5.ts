import type { Case, ChartView } from '../../engine/types';
import { cast } from '../cast';

/**
 * Case 5: The Case of the NPS of 94.
 * Truth: the in-app NPS pop-up only appears right after a user clicks the
 * "I love this product" button, so it only asks happy people. Mateo's random
 * email sample puts the real NPS at 31. NPS = % promoters − % detractors.
 */

function nps(v: ChartView) {
  const head = ['', 'People', 'Share'];
  if (v.source === 'random') {
    return {
      head,
      rows: [
        ['Promoters (9–10)', '230', '46%'],
        ['Passives (7–8)', '195', '39%'],
        ['Detractors (0–6)', '75', '15%'],
        ['Responses', '500', ''],
        ['NPS = promoters − detractors', '', '31'],
      ],
      hi: [[4, 2]] as [number, number][],
    };
  }
  return {
    head,
    rows: [
      ['Promoters (9–10)', '1,900', '95%'],
      ['Passives (7–8)', '80', '4%'],
      ['Detractors (0–6)', '20', '1%'],
      ['Responses', '2,000', ''],
      ['NPS = promoters − detractors', '', '94'],
    ],
    hi: [[4, 2]] as [number, number][],
  };
}

export const case5: Case = {
  id: 'nps-94',
  number: 5,
  title: 'The Case of the NPS of 94',
  tagline: "It's on a billboard. It's also 63 points higher than Mateo's number.",
  player: 'ada',
  sidekick: 'hunch',
  season: 'A',
  set: 'billboard', // the billboard is visible through the glass
  cast,
  evidence: {
    nps: {
      id: 'nps',
      name: 'NPS Results',
      icon: '📣',
      summary: '"How likely are you to recommend Synergyly?"',
      detail: 'Net Promoter Score: answers from 0 to 10.\nNPS = % promoters − % detractors.\n\nYou can re-cut this table: change who was asked.',
      chart: {
        controls: [{ id: 'source', label: 'Who was asked', options: [{ id: 'popup', label: 'In-app pop-up' }, { id: 'random', label: 'Random email sample' }] }],
        table: nps,
        note: (v) => (v.source === 'random' ? '500 customers picked at random: NPS 31.' : '2,000 answers from the in-app pop-up: NPS 94.'),
      },
    },
    billboard: {
      id: 'billboard',
      name: 'The Billboard',
      icon: '🪧',
      summary: 'Highway 101, northbound. 14 feet tall.',
      detail: 'SYNERGYLY\n\nNPS 94.\nLOVED BY EVERYONE.\n\n(Concept, copy and lighting: Ingrid Halvorsen)',
    },
    report: {
      id: 'report',
      name: "Mateo's Research Report",
      icon: '📋',
      summary: 'A separate NPS study by the research team.',
      detail: 'Method: emailed 500 customers picked at random by a script.\nAll plans, all tenures, happy or not.\nAll 500 answered. (He sent reminders. How might he not?)\n\nResult: NPS 31\n\nConclusion: "How might we feel okay about this? 31 is solid for software."',
    },
    popup: {
      id: 'popup',
      name: 'Pop-up Settings',
      icon: '⚙️',
      pic: 'popup_settings',
      summary: 'When the in-app NPS survey appears.',
      detail: 'Survey: "How likely are you to recommend us?"\n\nShow when:  user clicks the ❤️ "I love this product" button\nShow to:    100% of those users\n\nTemplate: "Delight Moments" (installed 2023)\nTemplate tip: "Ask happy people, get happy answers!"',
    },
    lanyard: {
      id: 'lanyard',
      name: "Brad's Conference Lanyard",
      icon: '🪪',
      summary: 'He has not taken it off.',
      detail: 'GROWTHCON 2026 · ALL ACCESS\n\nBrad Upward, VP of Growth\nSession attended: "NPS Is a Feeling"\n\nThe conference was in March.\nIt gets him into nothing.',
    },
    mug: {
      id: 'mug',
      name: 'The Shame Mug',
      icon: '☕',
      summary: 'Only active mugs were surveyed about it.',
      detail: '"World\'s Okayest PM." Chipped.\nLast awarded to: the filter status = "active".',
    },
  },
  startingEvidence: ['nps', 'billboard', 'report', 'lanyard', 'mug'],
  steps: [
    { t: 'narrate', text: 'Monday, 9:03 AM.' },
    { t: 'slack', who: 'skyler', channel: 'exec-channel', text: 'a reporter wants to know how our NPS is 94. how IS our NPS 94' },
    { t: 'slack', who: 'ingrid', channel: 'exec-channel', text: 'Tell the reporter it is 94. It is fourteen feet tall. It cannot be wrong.' },
    { t: 'slack', who: 'mateo', channel: 'exec-channel', text: 'How might we... mention that my study says 31?' },
    { t: 'react', emoji: ['👀', '🪧', '😬', '🦆'], by: ['brad', 'ingrid', 'mateo', '?'] },

    { t: 'scene', spot: 'overview' },
    { t: 'narrate', text: '12:00 PM. The QBR Tribunal. Through the glass wall, you can just see the billboard.' },
    { t: 'say', who: 'skyler', text: 'Order! We have two NPS numbers. 94, on a billboard. And 31, in a report by Mateo.' },
    { t: 'say', who: 'skyler', pose: 'think', text: "They can't both be right. Brad says Mateo's study is the broken one. So Mateo is the accused." },
    { t: 'say', who: 'mateo', pose: 'sweat', text: 'How might we... not give me the mug? Last week my survey nearly gave it to Sade.' },
    { t: 'say', who: 'ingrid', pose: 'smug', text: 'Ninety-four. Loved by everyone. Three words, one number, fourteen feet tall.' },
    { t: 'say', who: 'ada', pose: 'think', text: '(Ingrid Halvorsen, Head of Marketing. She speaks only in taglines. I once heard her order lunch as a slogan.)' },
    { t: 'say', who: 'mika', pose: 'happy', text: 'Mika Rollout, product marketing. I ran the launch. The billboard is the awareness moment.' },
    { t: 'say', who: 'ada', pose: 'think', text: '(Mika is twenty-four and has a launch plan for everything. Her out-of-office has three phases.)' },
    { t: 'say', who: 'hunch', pose: 'happy', text: "I like 94. It's the bigger number. In my experience the bigger number is usually right." },
    { t: 'say', who: 'skyler', text: 'Ingrid. The stand, please.' },
    { t: 'say', who: 'ingrid', pose: 'smug', text: 'I would love to. Sadly, I am fully booked. Busy is a brand.' },
    {
      t: 'locks',
      who: 'ingrid',
      blocks: [
        {
          label: '12:05 Billboard unveiling',
          prompt: 'First, the unveiling. Fourteen feet of proof. If there were another number, somebody would have written a report.',
          answer: { evidence: 'report' },
          onCorrect: [
            { t: 'say', who: 'ada', pose: 'point', text: 'Five hundred customers, picked at random, say 31. A billboard is not a source, Ingrid. It is a very large quote.' },
            { t: 'say', who: 'ingrid', pose: 'sweat', text: '...Declined. For now. The lighting is non-refundable.' },
          ],
          hints: ['She says the billboard proves the number. Who else measured it?', "Present Mateo's Research Report."],
          replies: [
            {
              to: 'nps',
              steps: [
                { t: 'say', who: 'ingrid', pose: 'smug', text: 'A table with a switch on it. It changes its mind when you touch it. My billboard never would.' },
              ],
            },
            {
              to: 'billboard',
              steps: [
                { t: 'say', who: 'ingrid', pose: 'happy', text: 'Yes! That is the one I am unveiling! You are now on the guest list.' },
              ],
            },
          ],
        },
        {
          label: '12:15 Brand sync',
          prompt: 'Then brand sync. "Loved by everyone" was reviewed and approved. It is on the billboard.',
          answer: { evidence: 'billboard' },
          onCorrect: [
            { t: 'say', who: 'ada', pose: 'point', text: '"Concept, copy and lighting: Ingrid Halvorsen." You reviewed and approved your own number.' },
            { t: 'say', who: 'ingrid', pose: 'smug', text: 'A strong brand speaks with one voice. Mine. ...Fine. I will take the stand. Briefly. Iconically.' },
          ],
          hints: ['Approved by whom? One piece of evidence has a credit line.', 'Present The Billboard.'],
          replies: [
            {
              to: 'report',
              steps: [
                { t: 'say', who: 'ingrid', pose: 'smug', text: 'You have shown me that. I gave up an entire unveiling for it. Do not be greedy.' },
              ],
            },
          ],
        },
      ],
      wrong: [{ t: 'say', who: 'ingrid', pose: 'smug', text: 'No. That is off-brand. And I am still busy.' }],
    },

    {
      t: 'cross',
      title: 'The Billboard',
      witness: 'ingrid',
      statements: [
        {
          text: 'NPS 94. It is on a billboard, over the highway. In lights.',
          press: [
            { t: 'say', who: 'ingrid', pose: 'happy', text: 'Bold. Simple. Visible from the carpool lane.' },
            { t: 'say', who: 'ada', text: "(The 94 isn't made up. Two thousand people really did answer. So who were they?)" },
          ],
        },
        {
          text: 'We asked every kind of customer. The happy. The grumpy. Everyone.',
          contradiction: { evidence: 'popup' },
          objection: 'CHECK THE SETTINGS!',
          press: [
            { t: 'say', who: 'ingrid', pose: 'smug', text: 'A pop-up pops up for all. That is why it is called a pop-up, and not a pop-sometimes.' },
            { t: 'say', who: 'ada', pose: 'think', text: "(Does it, though? I should find out exactly when it pops. Maybe press her about the sample.)" },
          ],
          onCorrect: [
            { t: 'say', who: 'ada', pose: 'point', text: 'The pop-up only appears when a user clicks the heart button labelled "I love this product".' },
            { t: 'say', who: 'ada', text: 'You only asked people who were, at that exact second, telling you they love it.' },
            { t: 'say', who: 'ingrid', pose: 'shock', text: '"Ask happy people, get happy answers."' },
            { t: 'say', who: 'ingrid', pose: 'think', text: '...That is a very good tagline. And a very bad survey.' },
            { t: 'react', emoji: ['🔥', '❤️', '👀', '🦆'] },
          ],
        },
        {
          text: 'Two thousand customers answered. Big sample. Big love.',
          pressShout: 'SAMPLE SIZE?!',
          press: [
            { t: 'say', who: 'ingrid', text: 'Two. Thousand. I just said. It was a pop-up, in the app. Sam installed it.' },
            { t: 'say', who: 'sam', pose: 'sweat', text: "It came from a template. I'll send you the settings. I've never opened them." },
            { t: 'gain', evidence: 'popup', text: '⚙️ Pop-up Settings added to your Evidence Drive.' },
            { t: 'say', who: 'ada', pose: 'think', text: "(Two thousand is plenty. Size isn't the problem here. WHO got asked is.)" },
          ],
        },
        {
          text: "Mateo's number is simply... off-brand.",
          press: [{ t: 'say', who: 'mateo', pose: 'sweat', text: 'How might we make a number on-brand? No, wait. Please do not answer that.' }],
        },
      ],
      hints: [
        'The billboard has lights on it. Lies do not get lights.',
        'Ingrid says everyone was asked. Press her about the sample to find out how the pop-up works.',
        'Press statement 3 to get the Pop-up Settings, then go back and present them on statement 2.',
      ],
      wrong: [
        { t: 'say', who: 'ingrid', pose: 'smug', text: 'Wrong evidence. Wrong moment. Wrong font, probably.' },
        { t: 'say', who: 'skyler', text: "Noted, and docked. Let's stay on the agenda, Ada." },
      ],
      replies: [
        {
          to: 'nps',
          steps: [
            { t: 'say', who: 'ingrid', pose: 'smug', text: 'Two numbers on one table. Mine is the tall one.' },
            { t: 'say', who: 'skyler', pose: 'think', text: 'Yes, Ada, there are two numbers. That is why I booked the room.' },
          ],
        },
        {
          to: 'report',
          steps: [
            { t: 'say', who: 'ingrid', pose: 'smug', text: 'Another survey. Other people. It says nothing about mine. It barely whispers.' },
            { t: 'say', who: 'mateo', pose: 'sweat', text: 'How might we whisper louder?' },
          ],
        },
        {
          to: 'billboard',
          steps: [
            { t: 'say', who: 'ingrid', pose: 'happy', text: 'You are presenting my own billboard to me. I accept. It is an honor to be here.' },
            { t: 'say', who: 'skyler', text: 'We can all see it through the glass, Ada. It has not changed its story.' },
          ],
        },
        {
          to: 'popup',
          steps: [
            { t: 'say', who: 'ingrid', pose: 'smug', text: 'A settings page. Nobody has ever slowed down on a highway to read a settings page.' },
            { t: 'say', who: 'skyler', text: 'I agree with her, which is a first. That sentence is still standing, Ada. Docked.' },
          ],
        },
      ],
    },

    { t: 'say', who: 'brad', pose: 'point', text: "Okay, the pop-up is a LITTLE friendly. But 2,000 answers beats Mateo's 500! Bigger sample wins! I'll testify to that!" },

    {
      t: 'cross',
      title: 'Bigger Is Better',
      witness: 'brad',
      statements: [
        {
          text: 'Mateo hand-picked his 500. Probably his friends. Probably other researchers.',
          replies: [
            {
              to: 'nps', view: { source: 'random' }, fair: true,
              steps: [
                { t: 'say', who: 'mateo', pose: 'happy', text: 'How might we read the label out loud? "Random email sample".' },
                { t: 'say', who: 'skyler', pose: 'think', text: 'That is what the label says. Who did the picking, and how? Somebody must have written that down.' },
              ],
            },
          ],
          contradiction: { evidence: 'report' },
          press: [
            { t: 'say', who: 'brad', pose: 'smug', text: 'He has a "panel". That is just a fancy word for a group chat.' },
            { t: 'say', who: 'mateo', pose: 'shock', text: 'How might we... I do not have 500 friends! I have four! One is a plant!' },
          ],
          onCorrect: [
            { t: 'say', who: 'ada', pose: 'point', text: "Mateo didn't pick anyone. A script chose 500 customers at random. Every plan, every tenure, happy or not." },
            { t: 'say', who: 'ada', text: 'A small sample chosen at random beats a huge sample of people who just clicked a heart.' },
            { t: 'say', who: 'brad', pose: 'shock', text: 'So bigger is NOT better?! My whole brand is "bigger"!' },
          ],
        },
        {
          text: "And the pop-up got 2,000 answers. Mateo's little email got 500.",
          press: [{ t: 'say', who: 'brad', pose: 'smug', text: 'Four times bigger. I did that on a napkin. Different napkin.' }],
        },
        {
          text: 'A bigger sample is always more accurate. That is science.',
          bonus: {
            answer: { evidence: 'popup' },
            steps: [
              { t: 'say', who: 'ada', pose: 'point', text: 'The pop-up asked two thousand people who had just clicked a heart. Ask two million of them. You still only hear from the heart.' },
              { t: 'say', who: 'brad', pose: 'sweat', text: 'But it would be two million hearts, Ada.' },
            ],
          },
          press: [
            { t: 'say', who: 'brad', text: 'More people, more truth. You cannot argue with more.' },
            { t: 'say', who: 'ada', pose: 'think', text: '(You can. Ask 2,000 people at a pizza party if they like pizza.)' },
          ],
        },
      ],
      hints: [
        'Brad is right. Bigger is better. That is why I asked for more RAM.',
        'Brad says Mateo hand-picked his 500. How does the research report say they were chosen?',
        "This time the lie comes first. Go to statement 1 and present Mateo's Research Report.",
      ],
      wrong: [
        { t: 'say', who: 'brad', pose: 'smug', text: "That's a small point, Ada. And small points lose. I just explained this." },
        { t: 'say', who: 'skyler', text: "That's not evidence, that's a vibe. Docking your credibility." },
      ],
      replies: [
        {
          to: 'nps',
          steps: [
            { t: 'say', who: 'brad', pose: 'happy', text: '2,000 on one side, 500 on the other. Look at them together. One of them clearly works out.' },
            { t: 'say', who: 'skyler', pose: 'think', text: 'That table counts answers, Ada. The counting is done. This is the arguing.' },
          ],
        },
        {
          to: 'popup',
          steps: [
            { t: 'say', who: 'brad', pose: 'sweat', text: 'I already said it was a LITTLE friendly! I gave you that one for free!' },
            { t: 'say', who: 'skyler', text: 'He did, Ada. You cannot win the same point twice. I checked.' },
          ],
        },
        {
          to: 'billboard',
          steps: [
            { t: 'say', who: 'brad', pose: 'point', text: 'FOURTEEN FEET! Thank you! That is my whole argument, with lights on it!' },
            { t: 'say', who: 'ingrid', pose: 'smug', text: 'He may borrow it. He may not touch it.' },
          ],
        },
        {
          to: 'lanyard',
          steps: [
            { t: 'say', who: 'brad', pose: 'happy', text: '"NPS Is a Feeling." I sat in the front row. I felt every slide.' },
            { t: 'say', who: 'skyler', pose: 'think', text: 'A lanyard is not a citation, Ada. It is a necklace with a job title.' },
          ],
        },
      ],
    },

    { t: 'say', who: 'skyler', pose: 'think', text: 'Fine. I have a reporter calling at 12:30. I need ONE number.' },
    { t: 'say', who: 'hunch', pose: 'happy', text: 'Re-cut time! The NPS table can show either group. One of them has the bigger number. I know which one I would pick.' },

    {
      t: 'present',
      who: 'skyler',
      prompt: 'So what is our real NPS? Show me.',
      answer: { evidence: 'nps', view: { source: 'random' } },
      objection: 'ASK AT RANDOM!',
      onCorrect: [
        { t: 'say', who: 'ada', pose: 'point', text: 'From 500 customers picked at random: 46% promoters, 15% detractors. NPS 31.' },
        { t: 'say', who: 'ada', text: "The pop-up's 94 is real, but it only describes people in the middle of clicking a heart." },
        {
          t: 'picture', caption: 'They only asked people in the middle of saying yes.', focus: 44, to: 95,
          alt: 'Under a wedding arch full of roses, Ingrid holds a golden microphone up to a beaming bride and groom. Behind a fence on both sides, rows of people stand with their arms folded. Nobody has asked them. Mateo points at them in alarm.',
        },
        { t: 'say', who: 'hunch', pose: 'smug', text: 'This one is called selection bias. How you choose who to ask decides what you hear. I always say that.' },
        { t: 'say', who: 'skyler', pose: 'sweat', text: "31. It doesn't have the same... height." },
        { t: 'say', who: 'mateo', pose: 'happy', text: 'How might we feel great about 31? It is honestly a good score for software!' },
        { t: 'say', who: 'ingrid', pose: 'happy', text: '"NPS 31. Honestly, pretty good." ...I can work with that. Get me a ladder.' },
        { t: 'react', emoji: ['🎉', '🪧', '🔥', '🦆'] },
      ],
      wrongCut: [
        { t: 'say', who: 'hunch', pose: 'think', text: "Right table! But that's still the pop-up crowd. Show the people who were picked at random. (No Credibility lost.)" },
      ],
      hints: [
        'Average them! 94 and 31 makes 62.5. Everybody wins.',
        'One group clicked a heart first. The other was picked at random. Which is the fair one?',
        'Open NPS Results, set "Who was asked" to "Random email sample", then present.',
      ],
      wrong: [{ t: 'say', who: 'skyler', text: "That's not an NPS, Ada. I need the NPS." }],
      replies: [
        {
          to: 'report', fair: true,
          steps: [
            { t: 'say', who: 'skyler', pose: 'think', text: '31. That is the number, and it was written by the accused. Show me the answers behind it, so that I can watch them add up.' },
            { t: 'say', who: 'mateo', pose: 'think', text: 'How might we do the subtraction together?' },
          ],
        },
        {
          to: 'billboard',
          steps: [
            { t: 'say', who: 'skyler', pose: 'sweat', text: 'I know what the billboard says. The billboard is the reason a reporter has my number.' },
          ],
        },
        {
          to: 'popup',
          steps: [
            { t: 'say', who: 'skyler', text: 'That is a page of settings, Ada. The reporter is going to ask me for a score.' },
          ],
        },
      ],
    },

    { t: 'say', who: 'skyler', pose: 'happy', text: 'This tribunal finds Mateo Quispe... NOT GUILTY! Two weeks running, his work was fine.' },
    { t: 'say', who: 'mateo', pose: 'happy', text: 'How might we celebrate? ...Yes. I mean yes! I said yes!' },
    { t: 'react', emoji: ['🎉', '🎉', '📋', '🦆'] },
    { t: 'say', who: 'skyler', pose: 'think', text: 'Which leaves the Shame Mug.' },
    { t: 'say', who: 'sam', pose: 'sweat', text: 'Can a pop-up hold a mug? It came from a template. I barely know it.' },
    { t: 'say', who: 'skyler', pose: 'smug', text: 'Granted. It may only receive the mug after the mug clicks "I love this product".' },
    { t: 'say', who: 'brad', pose: 'sweat', text: "(retitles his slide 'Key Learnings'. Rates it a 10. Reports an NPS of 100, n equals 1. Dramatically.)" },
    {
      t: 'end',
      title: 'Not guilty!',
      text: 'Action items: Ask a random sample from now on (Mateo). Repaint the billboard (Ingrid). Open the template settings (Sam). Follow up (nobody).',
    },
  ],
};
