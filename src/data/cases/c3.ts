import type { Case, ChartView } from '../../engine/types';
import { cast as everyone, cCast } from '../cast';
import { c1, C_SPOTS } from './c1';

/**
 * Series C, Case 3: The Case of "How Did You Hear About Us?"
 * A Tuesday in April 2028, the Growth War Room. Hunter is in the room. Brad wears the podcast look all case.
 * Truth: a required question, added to the signup form on March 1, says 39% of new customers heard about us on
 * a podcast, while the model credits podcasts with 3%. On a phone the answer is a picker whose first option,
 * "Podcast", is already selected, and most people tap Continue in under a second. On desktop, where the first
 * option is "Choose one…", 9% say podcast. The promo code read out on three shows was used 41 times.
 * Fix: "Choose one" on every device, options in a random order, and every survey checked against what people do.
 *
 * Mateo was accused once before (Series A Case 5, the NPS billboard). This is his second accusation.
 */

const ANSWERS = ['Podcast', 'Search', 'Friend or colleague', 'Social', 'Other'];
const ALL = ['1,958 (39%)', '1,050', '900', '640', '452'];
const DESKTOP = ['189 (9%)', '690', '620', '380', '221'];
const MOBILE = ['1,769 (61%)', '360', '280', '260', '231'];

function survey(v: ChartView) {
  if (v.show === 'device') {
    return { head: ['Answer', 'Desktop (2,100)', 'Mobile (2,900)'], rows: ANSWERS.map((a, i) => [a, DESKTOP[i]!, MOBILE[i]!]), hi: [[0, 1], [0, 2]] as [number, number][] };
  }
  return { head: ['Answer', 'All signups (5,000)'], rows: ANSWERS.map((a, i) => [a, ALL[i]!]) };
}

// Brad podcasts all case: studio headphones and a microphone on a boom arm.
const cast = { ...cCast, brad: everyone.brad_pod! };

export const c3: Case = {
  id: 'how-heard',
  number: 27,
  label: '3',
  season: 'C',
  set: 'warroom',
  title: 'The Case of "How Did You Hear About Us?"',
  tagline: 'Forty percent of customers heard about us on a podcast. Brad has already bought the microphone.',
  player: 'ada',
  sidekick: 'elliot',
  spots: { ...C_SPOTS, mateo: 'witness', mei: 'witness' },
  cast,
  evidence: {
    survey: {
      id: 'survey',
      name: 'Survey Results: "How did you hear about us?"',
      icon: '📋',
      summary: 'Every answer to the new question on the signup form.',
      detail: 'SURVEY RESULTS · "How did you hear about us?"\n\nRequired question on the signup form.\nResponses so far: 5,000.\n\nYou can re-cut this table: show all signups, or split the answers by device.',
      chart: {
        controls: [{ id: 'show', label: 'Show', options: [{ id: 'all', label: 'All signups' }, { id: 'device', label: 'By device' }] }],
        table: survey,
        note: (v) => (v.show === 'device' ? 'Same question. Two very different screens.' : '"Podcast" is the top answer: 1,958 of 5,000.'),
      },
    },
    attr: {
      id: 'attr',
      name: 'Attribution Report, March',
      icon: '📈',
      summary: 'New customers by channel, as the model credited them.',
      detail: 'ATTRIBUTION REPORT · March 2028 · last-touch model\n\nNew customers by channel\n  Podcasts: 3%\n  (counted from promo codes and tagged links)\n  Every other channel: 97%',
    },
    form: {
      id: 'form',
      pic: 'signup_picker',
      name: 'Signup Form Config',
      icon: '🧩',
      summary: 'How the question is built, on each kind of screen.',
      detail:
        'SIGNUP FORM CONFIG · last question\n\nQuestion: "How did you hear about us?"\nRequired: yes\nAdded: March 1, 2028\n\nDesktop: dropdown.\n  First option: "Choose one…" (cannot be submitted)\n\nMobile: phone picker.\n  Options, in this order: Podcast, Search, Friend or colleague, Social, Other\n  Pre-selected: the first option\n  Built from: a template',
    },
    timing: {
      id: 'timing',
      name: 'Time to Answer',
      icon: '⏱️',
      summary: 'How long people spent on the question. Mei times everything.',
      detail: 'TIME TO ANSWER · "How did you hear about us?"\n\nMedian seconds spent on the question\n  Desktop: 4.1\n  Mobile: 0.8',
    },
    usability: {
      id: 'usability',
      name: 'Usability Test Notes',
      icon: '📝',
      summary: "Mateo's notes from testing the question before it shipped.",
      detail: 'USABILITY TEST NOTES · Feb 20, 2028\nModerated by M. Quispe\n\nParticipants: 8, all on laptops.\n"The question is clear": 8 of 8.',
    },
    promo: {
      id: 'promo',
      name: 'Podcast Promo Code Report',
      icon: '🎙️',
      summary: 'What happened to the code that was read out on the shows.',
      detail: 'PODCAST PROMO CODE REPORT · March 2028\n\nCode: QUERYPOD\nRead out on: three shows in March\nRedemptions: 41',
    },
    chosen: {
      id: 'chosen',
      name: 'Definition: "chosen" (Mei Zhou)',
      icon: '📖',
      summary: 'What the survey means by a chosen answer, in the words of the person who counts them.',
      detail: 'CHOSEN (adj.), per Mei Zhou, under oath, April 2028:\n\n"The value in the field when the customer pressed Continue. A tap, or a default left alone."',
    },
    poster: c1.evidence.poster!,
    mug: {
      id: 'mug',
      name: 'The Shame Mug',
      icon: '☕',
      summary: 'Last awarded to a day of the week.',
      detail: '"World\'s Okayest PM." Chipped.\nLast awarded to Sunday. It collected it on a Wednesday.',
    },
  },
  startingEvidence: ['survey', 'attr', 'poster', 'mug'],
  // The question that opens the case, added in 1.15.0.
  added: { script: '39-1pyacbu', at: [13, 14] },
  steps: [
    // The sign has been counting since March, so the case opens away from the wall it hangs on.
    { t: 'scene', spot: 'prosecution' },
    { t: 'narrate', text: 'The Growth War Room, April 2028. Brad arrives in studio headphones, carrying a podcast microphone on a boom arm.' },
    { t: 'say', who: 'brad', pose: 'happy', text: 'Big news. Podcasts are our biggest channel, and I have already bought the gear.' },
    { t: 'narrate', text: 'On his way past the wall, Brad resets the sign. *clack* DAYS SINCE SOMEONE BLAMED ATTRIBUTION: 0.' },
    { t: 'say', who: 'hunter_consult', pose: 'sweat', text: 'We were doing so well.' },
    { t: 'say', who: 'skyler', text: 'Order. Mr. Upward, who are we blaming today?' },
    { t: 'say', who: 'brad', pose: 'smug', text: 'Attribution says podcasts are 3%, and our survey says 40%. One of them is broken, and it is not the survey.' },
    { t: 'say', who: 'brad', pose: 'smug', text: 'And if it is the survey, Mateo wrote it.' },
    { t: 'say', who: 'mateo', pose: 'shock', text: 'How might we... not?' },
    { t: 'narrate', text: '(Mateo Quispe was last accused in 2026, over a billboard. He has been careful with surveys ever since.)' },
    { t: 'say', who: 'mei', text: 'Mei Zhou, quant UX research. I helped write the question, and I would rate it a 5.' },
    { t: 'say', who: 'mateo', pose: 'sweat', text: 'Mei is my first hire. Please do not accuse her: accuse me. I have done this before.' },
    { t: 'say', who: 'elliot', pose: 'think', text: 'For the class: a survey tells you what people say, and a log tells you what they do. Both are evidence, and neither is the whole story.' },
    { t: 'say', who: 'brad', pose: 'happy', text: 'Then I will ask this room too, live on air. Phones out, everyone: where did you first hear about Synergyly?' },
    {
      t: 'vote',
      who: 'brad',
      prompt: 'Podcasts win, with four! One vote each, and the last one counts. Right, Ada?',
      title: 'How did you hear about us?',
      suspects: ['A podcast', 'A friend', 'A job ad'],
      ballots: [
        ['9:06', 'Brad', 'A podcast'],
        ['9:06', 'Skyler', 'A friend'],
        ['9:07', 'Ada', 'A job ad'],
        ['9:07', 'Brad', 'A podcast'],
        ['9:07', 'Hunter', 'A friend'],
        ['9:08', 'Elliot', 'A job ad'],
        ['9:08', 'Brad', 'A podcast'],
        ['9:08', 'Mateo', 'A friend'],
        ['9:09', 'Mei', 'A job ad'],
        ['9:09', 'Brad', 'A podcast'],
      ],
      guests: 7,
      objection: 'SAMPLE SIZE!',
      onCorrect: [
        { t: 'say', who: 'ada', pose: 'point', text: 'Ten votes from seven people. All four votes for a podcast are yours, Brad.' },
        { t: 'say', who: 'brad', pose: 'sweat', text: 'I heard about us on four podcasts. I was the guest on all of them.' },
        { t: 'say', who: 'mei', text: 'The real survey cannot do that. It takes one answer from each signup, and there are 5,000 of them.' },
        { t: 'say', who: 'brad', pose: 'smug', text: 'So my survey is even better than this room. Thank you, Mei.' },
      ],
      hints: [
        'Count the rows in the log, then count the people in the room.',
        'Somebody is in the log more than once.',
        'Brad has four rows, all for "A podcast". Tap the number next to "A podcast", or the total, and object.',
      ],
      wrong: [
        { t: 'say', who: 'brad', pose: 'happy', text: 'And we are still recording!' },
        { t: 'say', who: 'skyler', text: 'Credibility deducted. Read the names in the log, Ms. Query.' },
      ],
    },
    { t: 'say', who: 'ada', pose: 'think', text: '(40% say podcasts and the model says 3%. Somebody is counting something different.)' },

    {
      t: 'cross',
      title: 'Podcasts Are Our Biggest Channel',
      witness: 'brad',
      idle: '*taps the microphone* Is this on? It is always on. That is podcasting.',
      statements: [
        {
          text: 'We asked 5,000 new customers how they heard about us.',
          define: {
            word: 'asked',
            steps: [{ t: 'say', who: 'brad', pose: 'smug', text: 'Asked: we put a box in the way. Nobody signs up until the box has an answer in it.' }],
          },
          press: [
            { t: 'say', who: 'brad', pose: 'happy', text: 'It is a required question, so everyone answered. That is 100% engagement.' },
            { t: 'say', who: 'ada', pose: 'think', text: '(Everyone answered a question they could not skip.)' },
          ],
        },
        {
          text: '40% said a podcast. You cannot argue with customers.',
          define: {
            word: 'customers',
            steps: [{ t: 'say', who: 'brad', pose: 'smug', text: 'Customers: people who agree with my podcast strategy.' }],
          },
          press: [{ t: 'say', who: 'brad', pose: 'smug', text: '1,958 of them. I rounded up, for impact.' }],
        },
        {
          text: 'Every kind of customer says podcasts, on every device.',
          press: [
            { t: 'say', who: 'brad', pose: 'happy', text: 'Desktop, mobile, smart fridge. Podcasts everywhere.' },
            { t: 'say', who: 'ada', pose: 'think', text: '(Has anyone actually split it?)' },
          ],
          contradiction: { evidence: 'survey', view: { show: 'device' } },
          objection: 'SPLIT IT BY DEVICE!',
          wrongCut: [{ t: 'say', who: 'elliot', pose: 'think', text: 'That is everyone at once, and Brad said every device. Change the view, then present. (No Credibility lost.)' }],
          onCorrect: [
            { t: 'say', who: 'ada', pose: 'point', text: 'By device: on desktop, 9% said podcast. On mobile, 61%.' },
            { t: 'say', who: 'brad', pose: 'sweat', text: 'Mobile people love podcasts. They listen on their phones!' },
            { t: 'say', who: 'ada', text: 'Then desktop users would mention them too, and they barely do.' },
            { t: 'say', who: 'elliot', pose: 'think', text: 'When one question gets 9% on one screen and 61% on another, look at the screens.' },
            { t: 'react', emoji: ['📱', '💻', '🤔'] },
          ],
        },
        {
          text: 'The model gives podcasts 3%.',
          define: {
            word: 'model',
            steps: [{ t: 'say', who: 'hunter_consult', pose: 'happy', text: 'The model: my rules from 2022. Still undefeated, mostly.' }],
          },
          press: [
            { t: 'say', who: 'hunter_consult', text: 'The model counts promo codes and tagged links. Podcasts do not leave many links.' },
            { t: 'say', who: 'brad', pose: 'sweat', text: 'So the model has never listened to a podcast. I knew it.' },
          ],
        },
        {
          text: 'So the model is blind. Move $200,000 to podcasts.',
          press: [{ t: 'say', who: 'brad', pose: 'happy', text: 'I have already moved $400 to the microphone. It has a pop filter.' }],
        },
      ],
      hints: [
        "Brad's 40% is everyone at once. Can the survey be cut another way?",
        'Open the Survey Results and show the answers by device.',
        'Present the Survey Results, by device, against statement 3, "on every device".',
      ],
      wrong: [
        { t: 'say', who: 'brad', pose: 'sweat', text: 'That is not a podcast.' },
        { t: 'say', who: 'skyler', text: 'Credibility deducted.' },
      ],
      replies: [
        {
          to: 'attr',
          steps: [
            { t: 'say', who: 'brad', pose: 'smug', text: '3%! That is the broken one! You are reading the broken one back to me.' },
            { t: 'say', who: 'hunter_consult', pose: 'sweat', text: 'It is not broken. But it does not say anything about who he asked.' },
          ],
        },
        {
          to: 'survey',
          steps: [
            { t: 'say', who: 'brad', pose: 'happy', text: 'My survey! Turn it up. Is that a listener I hear?' },
            { t: 'say', who: 'skyler', pose: 'think', text: 'I do not see how that argues with what he just said, Ms. Query.' },
          ],
        },
        {
          to: 'poster',
          steps: [
            { t: 'say', who: 'hunter_consult', pose: 'happy', text: 'I am always glad to see the poster. It has no opinion about podcasts.' },
          ],
        },
      ],
    },

    { t: 'say', who: 'skyler', text: 'Mr. Quispe. You stand accused of a rigged survey.' },
    { t: 'say', who: 'mateo', pose: 'sweat', text: 'For the record, I would like to say one thing. How might we.' },
    { t: 'say', who: 'skyler', pose: 'think', text: 'That is not a sentence.' },
    { t: 'say', who: 'mateo', pose: 'sweat', text: 'It is a framework.' },

    {
      t: 'cross',
      title: 'The Question Was Tested',
      witness: 'mateo',
      idle: 'How might we... speed this up?',
      statements: [
        {
          text: 'How might we ask where people heard about us? We asked plainly.',
          define: {
            word: 'plainly',
            steps: [{ t: 'say', who: 'mateo', pose: 'happy', text: 'Plainly: no jargon, no leading words, one question. I checked it with a style guide and my mom.' }],
          },
          press: [
            { t: 'say', who: 'mateo', pose: 'sweat', text: 'We also read out a promo code on the podcasts, to check. I have not opened the report yet: I was scared.' },
            { t: 'gain', evidence: 'promo', text: '🎙️ Podcast Promo Code Report added to your Evidence Drive.' },
          ],
        },
        {
          text: 'We tested the question with eight people, and all eight understood it.',
          press: [
            { t: 'say', who: 'mateo', pose: 'happy', text: 'Eight out of eight. Here are my notes.' },
            { t: 'gain', evidence: 'usability', text: '📝 Usability Test Notes added to your Evidence Drive.' },
          ],
          bonus: {
            answer: { evidence: 'usability' },
            steps: [
              { t: 'say', who: 'ada', pose: 'point', text: 'All eight tested it on laptops. Nobody tried a phone.' },
              { t: 'say', who: 'mateo', pose: 'shock', text: '...How might we have thought of that.' },
            ],
          },
        },
        {
          who: 'mei',
          text: 'The answer was required, so 100% of customers answered. That is a 5.',
          define: {
            word: 'required',
            steps: [{ t: 'say', who: 'mei', text: 'Required: the Continue button stays grey until the field has a value in it.' }],
          },
          press: [
            { t: 'say', who: 'mei', pose: 'smug', text: 'I time everything. Here is how long people spent on the question.' },
            { t: 'gain', evidence: 'timing', text: '⏱️ Time to Answer added to your Evidence Drive.' },
            { t: 'say', who: 'ada', pose: 'think', text: '(0.8 seconds on a phone?)' },
            { t: 'say', who: 'mei', pose: 'think', text: 'That is fast. Some people are fast.' },
          ],
        },
        {
          who: 'mei',
          text: 'Every answer was chosen by the customer.',
          tell: {
            word: 'Every',
            steps: [
              { t: 'narrate', text: '(In slow motion: before anyone asks, Mei scores her own sentence under her breath. "A 4... a 3.")' },
              { t: 'say', who: 'ada', pose: 'think', text: '(A tell: she rated her own statement, then marked it down.)' },
            ],
          },
          define: {
            word: 'chosen',
            answers: 'chosen',
            steps: [
              { t: 'say', who: 'mei', text: 'Chosen: the value in the field when they pressed Continue. A tap, or a default left alone.' },
              { t: 'say', who: 'mei', pose: 'shock', text: '...Oh.' },
              { t: 'gain', evidence: 'chosen', text: '📖 Definition: "chosen" (Mei Zhou) added to your Evidence Drive.' },
            ],
            onCorrect: [
              { t: 'say', who: 'ada', pose: 'point', text: 'Your own definition: "a tap, or a default left alone." An answer nobody touched still counts as chosen.' },
              { t: 'say', who: 'mei', pose: 'sweat', text: 'The phone picker. "Podcast" is the first option, and it is already selected. Here is the config.' },
              { t: 'gain', evidence: 'form', text: '🧩 Signup Form Config added to your Evidence Drive.' },
              { t: 'say', who: 'mei', pose: 'shock', text: 'Mobile median: 0.8 seconds. That is not an answer, that is a thumb.' },
              {
                t: 'picture', caption: 'Nobody chose the microphone. It was in the way.', focus: 84, to: 34,
                alt: 'A huge golden microphone is bolted to the gate of a train station, right in the way. Commuters who look at their phones walk straight into it. Brad spreads his arms and weeps with joy at his fans. Mei leans on the rail with a stopwatch.',
              },
              { t: 'say', who: 'mateo', pose: 'sweat', text: 'We tested on laptops. The phone picker came from a template.' },
              { t: 'say', who: 'hunter_consult', pose: 'sweat', text: 'In 2022 we had a dropdown that defaulted to "Enterprise". We had a lot of enterprise customers that year.' },
              { t: 'say', who: 'elliot', pose: 'think', text: 'For the class: a default is an answer that nobody gave.' },
              { t: 'react', emoji: ['👍', '📱', '😬'] },
            ],
          },
          press: [
            { t: 'say', who: 'mei', text: 'The form is the same on every device. I would rate that a 4. Here is the config.' },
            { t: 'gain', evidence: 'form', text: '🧩 Signup Form Config added to your Evidence Drive.' },
          ],
          contradiction: { evidence: 'form' },
          bonus: {
            answer: { evidence: 'timing' },
            steps: [
              { t: 'say', who: 'ada', pose: 'point', text: 'On a phone, the median answer took 0.8 seconds. That is not long to choose anything.' },
              { t: 'say', who: 'mei', pose: 'think', text: 'Fast is suspicious. It is not proof. I would want to see what was on the screen.' },
            ],
          },
          objection: 'IT WAS ALREADY CHOSEN!',
          onCorrect: [
            { t: 'say', who: 'ada', pose: 'point', text: 'On desktop the first option is "Choose one", and it cannot be submitted. On a phone it is "Podcast", already selected.' },
            { t: 'say', who: 'ada', text: 'Tap Continue in under a second, and you have said "podcast".' },
            { t: 'say', who: 'mei', pose: 'shock', text: 'Mobile median: 0.8 seconds. That is not an answer, that is a thumb.' },
            {
              t: 'picture', caption: 'Nobody chose the microphone. It was in the way.', focus: 84, to: 34,
              alt: 'A huge golden microphone is bolted to the gate of a train station, right in the way. Commuters who look at their phones walk straight into it. Brad spreads his arms and weeps with joy at his fans. Mei leans on the rail with a stopwatch.',
            },
            { t: 'say', who: 'mateo', pose: 'sweat', text: 'We tested on laptops. The phone picker came from a template.' },
            { t: 'say', who: 'hunter_consult', pose: 'sweat', text: 'In 2022 we had a dropdown that defaulted to "Enterprise". We had a lot of enterprise customers that year.' },
            { t: 'say', who: 'elliot', pose: 'think', text: 'For the class: a default is an answer that nobody gave.' },
            { t: 'react', emoji: ['👍', '📱', '😬'] },
          ],
        },
        {
          text: 'Whatever the bug is, it is not me. I was acquitted once, and I would like to keep my record.',
          press: [
            { t: 'say', who: 'skyler', text: 'Your record is one accusation and one acquittal, Mr. Quispe. Today decides the second.' },
            { t: 'say', who: 'mateo', pose: 'sweat', text: 'Can I appeal in advance?' },
          ],
        },
      ],
      hints: [
        'Mei says every answer was chosen. Who chose the answer when nobody changed it?',
        'Compare the signup form on desktop and on a phone: pressing statement 4 hands over the config. Mei\'s definition of "chosen" helps too.',
        'Present the Signup Form Config, or Mei\'s definition of "chosen", against statement 4. Press it for the config, or tap "chosen" for the definition.',
      ],
      wrong: [
        { t: 'say', who: 'mei', pose: 'think', text: 'I would rate that a 1.' },
        { t: 'say', who: 'skyler', text: 'Credibility deducted.' },
      ],
      replies: [
        {
          to: 'survey',
          steps: [
            { t: 'say', who: 'mei', text: 'Those are the results. The witness is describing the question. I would rate that a 2.' },
            { t: 'say', who: 'skyler', text: 'Credibility deducted.' },
          ],
        },
        {
          to: 'promo',
          steps: [
            { t: 'say', who: 'mateo', pose: 'shock', text: 'You OPENED it? How might we close it again?' },
            { t: 'say', who: 'mei', pose: 'think', text: 'It says who used a code. It does not say anything about our form.' },
          ],
        },
        {
          to: 'usability',
          steps: [
            { t: 'say', who: 'mateo', pose: 'happy', text: 'Eight out of eight! That is what the notes say, and that is what I said.' },
          ],
        },
        {
          to: 'timing',
          steps: [
            { t: 'say', who: 'mei', pose: 'think', text: 'I like that you brought a stopwatch. It does not contradict that sentence. A 3.' },
          ],
        },
      ],
    },

    { t: 'say', who: 'brad', pose: 'sweat', text: 'Fine, the phone answers are wonky. But people still love podcasts: they told us!' },
    { t: 'say', who: 'brad', pose: 'happy', text: 'Actually, let us do this properly. Ada, you are my first guest. Say it into the microphone.' },
    { t: 'say', who: 'skyler', pose: 'think', text: 'Then it is testimony. Ms. Query, you are on the stand. And, apparently, on a podcast.' },
    {
      t: 'testify',
      who: 'brad',
      title: 'Episode One',
      record: [
        'On desktop, 9% said podcast. On mobile, 61%.',
        'On a phone, "Podcast" was already selected.',
        'The model counts promo codes and tagged links.',
      ],
      questions: [
        {
          ask: 'Welcome to the show! So, Ada. You are saying nobody listens to podcasts. Correct?',
          answers: [
            { text: 'Correct. The real number is zero.', steps: [{ t: 'say', who: 'brad', pose: 'smug', text: 'On desktop 9% PICKED it! From a list! You said so yourself, and I have it on tape!' }] },
            { text: 'Some people do. The phone answers just cannot tell us how many.', ok: true, steps: [{ t: 'say', who: 'brad', pose: 'sweat', text: 'That is balanced and fair. That is terrible audio.' }] },
            { text: 'No. 61% of phone users do.', steps: [{ t: 'say', who: 'brad', pose: 'happy', text: 'YES! Wait. "Podcast" was already selected. That was your whole point. Why are you helping me?' }] },
          ],
          hints: ['Brad is asking for a zero. Did every kind of screen say zero?', 'On desktop, people had to pick an answer. 9% of them picked podcast.', 'Answer "Some people do. The phone answers just cannot tell us how many."'],
        },
        {
          ask: 'Then the model is right! 3%, final answer, and we all go home?',
          answers: [
            { text: 'No. 3% is only the listeners who left a link or used a code.', ok: true, steps: [{ t: 'say', who: 'hunter_consult', pose: 'happy', text: 'She read the small print! That is my favorite thing anyone has said on a podcast.' }] },
            { text: 'Yes. The model sees everything.', steps: [{ t: 'say', who: 'brad', pose: 'smug', text: 'It counts codes and links, Ada! It has never heard a single episode! It has no EARS!' }] },
            { text: 'No. The model is broken.', steps: [{ t: 'say', who: 'brad', pose: 'sweat', text: 'That is my line. And it has not changed since 2022, so it would have to be broken on purpose.' }] },
          ],
          hints: ['The model is honest about what it counts. The report says what that is.', 'Read the Attribution Report: "counted from promo codes and tagged links".', 'Answer "No. 3% is only the listeners who left a link or used a code."'],
        },
        {
          ask: 'So nobody knows! Great episode. What would you even do, ask everybody AGAIN?',
          answers: [
            { text: 'Yes. The same form, and more people.', steps: [{ t: 'say', who: 'mei', pose: 'shock', text: 'The same form gives the same thumb! Five thousand more of them! I would rate that a 1!' }] },
            { text: 'Trust the biggest number.', steps: [{ t: 'say', who: 'brad', pose: 'happy', text: 'That is what I do! ...Hang on. If you agree with me, one of us is wrong.' }] },
            { text: 'No. I would look at what the listeners did.', ok: true, steps: [{ t: 'say', who: 'brad', pose: 'sweat', text: 'What they DID? Nobody told me they would do things.' }] },
          ],
          hints: ['More answers to the same question would have the same problem.', 'Elliot said it at the start: a survey tells you what people say. What is the other kind of evidence?', 'Answer "No. I would look at what the listeners did."'],
        },
      ],
      wrong: [{ t: 'say', who: 'skyler', text: 'Credibility deducted. On air.' }],
    },
    { t: 'say', who: 'mateo', pose: 'sweat', text: 'There is one way to check. The promo code report. I still have not opened it.' },
    { t: 'say', who: 'mei', pose: 'happy', text: 'I will open it. Opening things is a 5.' },
    { t: 'gain', evidence: 'promo', text: '🎙️ Podcast Promo Code Report added to your Evidence Drive.' },
    {
      t: 'present',
      who: 'skyler',
      prompt: 'Ms. Query. Show me what podcast listeners actually did, not what they said.',
      answer: { evidence: 'promo' },
      objection: "THEY DIDN'T USE THE CODE!",
      onCorrect: [
        { t: 'say', who: 'ada', pose: 'point', text: 'The code QUERYPOD was read out on three shows in March. 41 people used it, not 1,958.' },
        { t: 'say', who: 'brad', pose: 'sweat', text: '41 is a very loyal audience.' },
        { t: 'say', who: 'mei', pose: 'happy', text: 'What people say and what they do are two datasets. Only one of them can type in a promo code.' },
        { t: 'say', who: 'elliot', pose: 'think', text: 'Desktop says 9%, the model says 3%, and the code says 41 people.' },
        { t: 'say', who: 'elliot', text: 'Podcasts are real. They are just not 40%.' },
        { t: 'say', who: 'hunter_consult', text: 'And the model can only hear a podcast that leaves a link. Give it a tagged link and a code, and it will count them.' },
      ],
      hints: [
        'A survey records what people remember. What would a podcast listener actually do?',
        'The shows read out a promo code.',
        'Present the Podcast Promo Code Report.',
      ],
      wrong: [
        { t: 'say', who: 'brad', pose: 'sweat', text: 'That is not podcast-shaped.' },
        { t: 'say', who: 'skyler', text: 'Credibility deducted.' },
      ],
      replies: [
        {
          to: 'survey',
          steps: [
            { t: 'say', who: 'mei', pose: 'think', text: 'That is what they said. He asked what they did. Those are different files.' },
          ],
        },
        {
          to: 'attr',
          steps: [
            { t: 'say', who: 'hunter_consult', pose: 'think', text: 'That is my summary of it, for a whole month and every channel. He wants to see the listeners themselves.' },
          ],
        },
        {
          to: 'timing',
          steps: [
            { t: 'say', who: 'mei', pose: 'smug', text: 'That is what their thumbs did. It is close. It is not a podcast.' },
          ],
        },
        {
          to: 'form',
          steps: [
            { t: 'say', who: 'skyler', pose: 'think', text: 'That is the question, Ms. Query. I would like something that happened after the podcast ended.' },
          ],
        },
      ],
    },

    { t: 'say', who: 'skyler', pose: 'happy', text: 'Mateo Quispe is NOT GUILTY. Second accusation, second acquittal.' },
    { t: 'say', who: 'skyler', text: 'So is the model. It counted every podcast that left a link.' },
    { t: 'say', who: 'mateo', pose: 'happy', text: 'How might we celebrate?' },
    { t: 'say', who: 'skyler', text: 'Briefly.' },
    { t: 'say', who: 'mei', pose: 'happy', text: 'The fix: "Choose one" on every device, the options in a random order, and every survey checked against what people do.' },
    { t: 'say', who: 'brad', pose: 'smug', text: 'And the podcast budget?' },
    { t: 'say', who: 'hunter_consult', pose: 'happy', text: 'Run it with a tagged link and a code. Then we will all know.' },
    { t: 'say', who: 'brad', pose: 'happy', text: 'I am keeping the microphone. For the vibe.' },
    { t: 'say', who: 'mateo', pose: 'smug', text: 'I nominate the default for the mug. It answered for most of our phone users.' },
    { t: 'say', who: 'skyler', text: 'Granted. The default takes the mug. It would have picked it anyway.' },
    {
      t: 'end',
      title: 'Not guilty! (Two for two.)',
      text: 'Action items: "Choose one" on every device, options shuffled (Mei). Test on a phone (Mateo). A tagged link and a code for every podcast (Brad). Keep the microphone (Brad, already done).',
    },
  ],
};
