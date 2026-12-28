import type { Case, Slide } from '../../engine/types';
import { cCast } from '../cast';
import { C_SPOTS, principles } from './c1';

/**
 * Series C, Case 6: The Case of the 180% Agency Deck.
 * Wednesday, September 6, 2028, the Growth War Room. Halo Effect Media, the ad agency Ingrid hired, presents
 * its quarter (June to August: the agency's contract quarter ends a month before Synergyly's). Hunter, Astrid,
 * Ingrid and Remi are in the room. Rhoda Ross speaks for the first time.
 * Truth: each of the four ad platforms reports every sale it touched, view-through included, and the deck adds
 * the four reports up: $3,060,000 in three months when Finance booked $1,700,000. Order #48213 (Northgate
 * Supply, $9,600) is claimed in full by all four. Counted once per order, the four channels earned $1,130,000
 * and unpaid channels $570,000. Nobody lied: each platform graded its own homework.
 * Fix: one row per order before any deck reaches the room. Principle 2 earns its star (the Skyler test).
 *
 * Case 7 opens two days later in story time: Remi's pre-registration is dated September 8. The action item
 * shipped here is read by Case 7 (`agency-180:holdout` hands the pre-registration over early) and by the
 * finale's closing checklist: `dedupe`, `orderids` or `holdout`.
 */

// Slide 7 of the deck, and the same quarter with each order counted once. Every number is in the evidence.
const slide7: Slide = {
  title: 'HALO EFFECT MEDIA DROVE $3.06M',
  kind: 'bar',
  x: ['Search', 'Social', 'Video', 'Display', 'Total'],
  y: [1120, 980, 640, 320, 3060],
  yTo: 3500,
  unit: 'K',
  yLabel: 'Revenue driven ($K)',
  labels: true,
  arrow: 'up',
  foot: 'Platform-reported; includes view-through; not de-duplicated.',
};
const honest: Slide = {
  title: 'NEW REVENUE, EACH ORDER COUNTED ONCE: $1.70M',
  kind: 'bar',
  x: ['Search', 'Social', 'Video', 'Display', 'Unpaid', 'Total'],
  y: [620, 380, 90, 40, 570, 1700],
  yTo: 3500,
  unit: 'K',
  yLabel: 'New revenue ($K)',
  labels: true,
  foot: 'Source: Attribution Report, June–August (de-duplicated). Total matches Finance.',
};

export const c6: Case = {
  id: 'agency-180',
  number: 30,
  label: '6',
  season: 'C',
  set: 'warroom',
  title: 'The Case of the 180% Agency Deck',
  tagline: 'Four ad platforms drove 180% of our revenue. Together. At once.',
  player: 'ada',
  sidekick: 'elliot',
  spots: { ...C_SPOTS, rhoda: 'witness', astrid: 'witness', remi: 'witness' },
  cast: cCast,
  evidence: {
    deck: {
      id: 'deck',
      pic: 'agency_deck',
      name: 'Halo Effect Media QBR Deck, Slide 7',
      icon: '📊',
      summary: "The agency's quarter, June to August, as its four ad platforms reported it.",
      detail: 'HALO EFFECT MEDIA · QUARTERLY BUSINESS REVIEW · Slide 7\nQuarter: June–August\n\n"Halo Effect Media drove $3,060,000."\n  Search: $1,120,000\n  Social: $980,000\n  Video: $640,000\n  Display: $320,000\n\nSource: platform reporting.\n(Footnote, in very small type: Platform-reported; includes view-through; not de-duplicated.)',
    },
    finance: {
      id: 'finance',
      name: 'Finance Monthly Closes, June–August',
      icon: '🏦',
      summary: 'What the company booked in the same three months. Signed.',
      detail: 'FINANCE · MONTHLY CLOSES\n\nBooked new revenue\n  June: $540,000\n  July: $570,000\n  August: $590,000\n  June–August: $1,700,000\n\nSigned: O. Reyes, Controller',
    },
    attr: {
      id: 'attr',
      name: 'Attribution Report, June–August (de-duplicated)',
      icon: '📈',
      summary: 'The same three months on our own model: each order credited once.',
      detail: 'ATTRIBUTION REPORT · June–August (de-duplicated)\nRules: last touch (H., 2022) · One row per order (E. Tanaka-Hughes)\n\nNew revenue, each order credited once\n  Search: $620,000\n  Social: $380,000\n  Video: $90,000\n  Display: $40,000\n  Unpaid channels: $570,000\n\nTotal: $1,700,000',
    },
    mediaplan: {
      id: 'mediaplan',
      name: 'Media Plan, June–August',
      icon: '🗓️',
      summary: 'Which channels the agency ran, and from when.',
      detail: 'HALO EFFECT MEDIA · MEDIA PLAN · June–August\n\nSearch: all quarter\nSocial: all quarter\nVideo: all quarter\nDisplay: launched July 17\n\nPastries: not a line item. (R. Ross has asked.)',
    },
    search_exp: {
      id: 'search_exp',
      name: 'Search Platform Export',
      icon: '🔎',
      summary: 'Orders the search platform says it drove, with our order IDs.',
      detail: 'SEARCH PLATFORM EXPORT · June–August\n\nOrders claimed (sample of six)\n  #48117   #48164   #48213\n  #48240   #48302   #48355\n\nCounts: a click in the last 30 days\nTotal claimed: $1,120,000',
    },
    social_exp: {
      id: 'social_exp',
      name: 'Social Platform Export',
      icon: '💬',
      summary: 'Orders the social platform says it drove, with our order IDs.',
      detail: 'SOCIAL PLATFORM EXPORT · June–August\n\nOrders claimed (sample of six)\n  #48090   #48151   #48213\n  #48277   #48318   #48390\n\nCounts: a click, or a 1-day view-through\nTotal claimed: $980,000',
    },
    vd_exp: {
      id: 'vd_exp',
      name: 'Video and Display Exports',
      icon: '📺',
      summary: 'What the video and display platforms say they drove.',
      detail: 'VIDEO AND DISPLAY EXPORTS · June–August\n\nVideo: $640,000 claimed. Includes 7-day view-through.\nDisplay: $320,000 claimed. Includes 7-day view-through.\n\nBoth exports include order #48213.',
    },
    order: {
      id: 'order',
      name: 'Order #48213',
      icon: '🧾',
      summary: 'One sale, as our own order system recorded it.',
      detail: 'ORDER #48213\n\nCustomer: Northgate Supply\nDate: August 3\nAmount: $9,600\n\nOur order ID is sent to every ad platform with the conversion.',
    },
    viewthrough: {
      id: 'viewthrough',
      name: 'Definition: "view-through" (Rhoda Ross)',
      icon: '📖',
      summary: 'What the platforms mean by a view-through sale, in the words of the person who adds them up.',
      detail: 'VIEW-THROUGH (n.), per Rhoda Ross, September 2028:\n\n"A sale credited to an ad the buyer saw, clicked or not, within the platform\'s window."\n\nHer example: someone sees our video on Monday and buys on Sunday.',
    },
    poster: principles('poster', [1, 3]),
    poster2: principles('poster2', [1, 2, 3]),
    mug: {
      id: 'mug',
      name: 'The Shame Mug',
      icon: '☕',
      summary: 'Last awarded to a retry.',
      detail: '"World\'s Okayest PM." Chipped.\nLast awarded to a scheduler retry. It tried to collect it three times.',
    },
  },
  startingEvidence: ['deck', 'finance', 'attr', 'poster', 'mug'],
  steps: [
    // The sign reads 62 until Rhoda reaches it, so the case opens away from the wall it hangs on.
    { t: 'scene', spot: 'prosecution' },
    { t: 'narrate', text: 'The Growth War Room, September 2028. Halo Effect Media, the ad agency, is here to present its quarter.' },
    { t: 'narrate', text: 'A woman in a bright blue blazer sets down four boxes of pastries before she says a word.' },
    { t: 'say', who: 'rhoda', pose: 'happy', text: 'Rhoda Ross, Halo Effect Media. Big quarter, everyone. Huge. Croissant?' },
    { t: 'say', who: 'rhoda', text: 'June to August. Our quarter ends a month before yours. We like to finish early.' },
    { t: 'say', who: 'rhoda', pose: 'smug', text: 'Our four channels drove $3.06 million. Your model says little more than a third of that. Your model is shy.' },
    { t: 'narrate', text: 'Rhoda crosses to the wall. *clack* DAYS SINCE SOMEONE BLAMED ATTRIBUTION: 0. She offers the sign a pastry.' },
    { t: 'say', who: 'elliot', pose: 'sweat', text: 'It was at 62. It had just beaten the record.' },
    { t: 'say', who: 'hunter_consult', pose: 'sweat', text: 'My model is not shy. It is arithmetic.' },
    { t: 'say', who: 'skyler', text: 'Order. Ms. Ross, you have the floor. Ms. Halvorsen, you hired her?' },
    { t: 'say', who: 'ingrid', pose: 'smug', text: 'I did. I approved the font on her deck. It is very confident.' },
    { t: 'say', who: 'elliot', pose: 'think', text: 'For the class: before you believe a total, check what it is a total of.' },
    { t: 'say', who: 'ada', pose: 'think', text: '($3.06 million from four channels. In three months when we sold... how much?)' },

    {
      t: 'cross',
      title: 'Every Channel Is Winning',
      witness: 'rhoda',
      idle: 'Take your time. I have brought enough pastries for a long review.',
      statements: [
        {
          text: 'Halo Effect Media runs four channels for you: search, social, video and display.',
          press: [
            { t: 'say', who: 'rhoda', pose: 'happy', text: 'Five, if you count pastries. I always count pastries.' },
            { t: 'say', who: 'rhoda', text: 'Here is the media plan. Pastries are not on it. I have asked.' },
            { t: 'gain', evidence: 'mediaplan', text: '🗓️ Media Plan, June–August added to your Evidence Drive.' },
          ],
        },
        {
          text: 'Each platform reports the revenue it drove. We simply add them up.',
          define: {
            word: 'drove',
            steps: [{ t: 'say', who: 'rhoda', pose: 'smug', text: 'Drove: was nearby, in a supportive way.' }],
          },
          press: [
            { t: 'say', who: 'rhoda', text: 'The platforms send us their orders. We trust them. They are our partners.' },
            { t: 'say', who: 'rhoda', pose: 'happy', text: 'Here are two of their exports. Take one. Take a croissant with it.' },
            { t: 'gain', evidence: 'search_exp', text: '🔎 Search Platform Export added to your Evidence Drive.' },
            { t: 'gain', evidence: 'social_exp', text: '💬 Social Platform Export added to your Evidence Drive.' },
          ],
          bonus: {
            answer: { evidence: 'viewthrough' },
            steps: [
              { t: 'say', who: 'ada', pose: 'point', text: 'By your own definition, a platform "drove" a sale if the buyer saw its ad. Clicked or not.' },
              { t: 'say', who: 'rhoda', pose: 'sweat', text: 'Saw it in a supportive way.' },
            ],
          },
        },
        {
          text: 'Each sale is counted once.',
          tell: {
            word: 'once',
            steps: [
              { t: 'narrate', text: '(In slow motion: Rhoda holds out a pastry before she has finished the word "once".)' },
              { t: 'say', who: 'ada', pose: 'think', text: '(A tell. A croissant comes out every time a number might get questioned.)' },
            ],
          },
          press: [
            { t: 'say', who: 'rhoda', pose: 'happy', text: 'Once per platform! ...That is once, is it not?' },
            { t: 'say', who: 'ada', pose: 'think', text: '(Four platforms. Once each.)' },
          ],
          contradiction: { evidence: 'finance' },
          also: [{ evidence: 'attr' }, { evidence: 'search_exp' }, { evidence: 'social_exp' }, { evidence: 'vd_exp' }],
          bonus: {
            answer: { evidence: 'deck' },
            steps: [
              { t: 'say', who: 'ada', pose: 'point', text: 'Slide 7 does not quite agree with you. In very small type.' },
              { t: 'say', who: 'rhoda', pose: 'sweat', text: 'Legal writes the small type. I write the big type.' },
              { t: 'say', who: 'skyler', pose: 'think', text: 'I do not read small type. Show me in dollars.' },
            ],
          },
          objection: 'YOU SOLD IT FOUR TIMES!',
          onCorrect: [
            { t: 'say', who: 'ada', pose: 'point', text: 'We booked $1,700,000 in new revenue from June to August. Finance signed it, and our model adds up to the same.' },
            { t: 'say', who: 'ada', text: 'Your platforms claim $3,060,000. If each sale were counted once, the claims could not be bigger than the sales.' },
            { t: 'say', who: 'rhoda', pose: 'shock', text: '180%? We drove more than everything?' },
            { t: 'say', who: 'hunter_consult', text: 'My model adds up to 100%. It is the only thing in this room that does.' },
            { t: 'react', emoji: ['🥐', '📊', '🤯'] },
          ],
        },
        {
          text: 'View-through windows are industry standard.',
          define: {
            word: 'View-through',
            steps: [
              { t: 'say', who: 'rhoda', pose: 'think', text: 'View-through: someone sees our video on Monday and buys on Sunday. That is us.' },
              { t: 'say', who: 'rhoda', pose: 'happy', text: 'A sale credited to an ad the buyer saw, clicked or not, within the window.' },
              { t: 'gain', evidence: 'viewthrough', text: '📖 Definition: "view-through" (Rhoda Ross) added to your Evidence Drive.' },
            ],
          },
          press: [
            { t: 'say', who: 'rhoda', pose: 'happy', text: 'Seven days for video and display. Here are those exports too.' },
            { t: 'gain', evidence: 'vd_exp', text: '📺 Video and Display Exports added to your Evidence Drive.' },
          ],
        },
        {
          text: 'So congratulations, everyone! Big quarter. Huge.',
          define: {
            word: 'Huge',
            steps: [{ t: 'say', who: 'rhoda', pose: 'smug', text: 'Huge: bigger than big. It is a technical term. We bill by it.' }],
          },
          press: [{ t: 'say', who: 'rhoda', pose: 'happy', text: 'I brought four boxes of pastries, one from each platform. Each platform says it brought all four.' }],
        },
      ],
      hints: [
        'If each sale were counted once, how big could the claims possibly be?',
        "Compare Rhoda's total with what Finance booked in the same three months.",
        'Present the Finance Monthly Closes against statement 3, "each sale is counted once".',
      ],
      wrong: [
        { t: 'say', who: 'rhoda', pose: 'happy', text: 'Ooh, interesting. Croissant?' },
        { t: 'say', who: 'skyler', text: 'Credibility deducted.' },
      ],
      replies: [
        {
          to: 'mediaplan',
          steps: [
            { t: 'say', who: 'rhoda', pose: 'happy', text: 'The media plan! What we ran, and when. The lunches are not on it either.' },
            { t: 'say', who: 'elliot', pose: 'think', text: 'Channels and dates, Ada. There is not one sale on that page.' },
          ],
        },
        {
          to: 'deck',
          steps: [
            { t: 'say', who: 'rhoda', pose: 'smug', text: 'Slide 7! Handsome, is it not? It looks even better on a bigger screen.' },
            { t: 'say', who: 'skyler', pose: 'think', text: 'That is her own slide, Ms. Query. I am not surprised to find it on her side.' },
          ],
        },
        {
          to: 'viewthrough',
          steps: [
            { t: 'say', who: 'rhoda', pose: 'happy', text: 'My definition! I stand by it. From up to seven days away.' },
            { t: 'say', who: 'skyler', pose: 'think', text: 'It tells me what a word means. It does not tell me what happened to a single sale.' },
          ],
        },
        {
          to: 'finance',
          steps: [
            { t: 'say', who: 'rhoda', pose: 'happy', text: 'Signed by a Controller! Nobody ever signs ours. We get a thumbs-up.' },
            { t: 'say', who: 'skyler', text: '$1,700,000 is a very good number. It does not argue with what she just said.' },
          ],
        },
      ],
    },

    { t: 'say', who: 'skyler', text: 'Ms. Ross. The exports from all four platforms, please. On the table.' },
    { t: 'say', who: 'rhoda', pose: 'happy', text: 'Of course! They are under the almond ones.' },
    { t: 'gain', evidence: 'search_exp', text: '🔎 Search Platform Export added to your Evidence Drive.' },
    { t: 'gain', evidence: 'social_exp', text: '💬 Social Platform Export added to your Evidence Drive.' },
    { t: 'gain', evidence: 'vd_exp', text: '📺 Video and Display Exports added to your Evidence Drive.' },
    {
      t: 'reconcile',
      who: 'skyler',
      mode: 'same',
      prompt: 'Find me one sale that two platforms both claim. Tap it on each list.',
      docs: [{ evidence: 'search_exp' }, { evidence: 'social_exp' }],
      answer: ['48213', '48213'],
      objection: 'SAME ORDER!',
      onCorrect: [
        { t: 'say', who: 'ada', pose: 'point', text: 'Order #48213. Search claims it. Social claims it. So do video and display.' },
        { t: 'say', who: 'astrid', text: 'It is only findable because we send our own order ID with every conversion. One key, four platforms.' },
        { t: 'gain', evidence: 'order', text: '🧾 Order #48213 added to your Evidence Drive.' },
        { t: 'say', who: 'ada', text: 'Northgate Supply, $9,600, claimed in full four times. That is $38,400 of credit for one sale.' },
        
        { t: 'say', who: 'rhoda', pose: 'shock', text: 'Four of us sold the same order? We should split the commission.' },
        { t: 'say', who: 'rhoda', pose: 'sweat', text: '...Please do not tell anyone I said that.' },
      ],
      hints: [
        'Look for one order number that is on both lists.',
        'Only one order number appears in both exports. It is third on each.',
        'Tap #48213 in the Search Platform Export and #48213 in the Social Platform Export.',
      ],
      wrong: [
        { t: 'say', who: 'elliot', pose: 'think', text: 'Those are not the same sale. Find one order number that is on both lists.' },
        { t: 'say', who: 'skyler', text: 'Credibility deducted.' },
      ],
    },

    { t: 'say', who: 'skyler', text: 'Slide 7, Ms. Ross. On the big screen, please.' },
    {
      t: 'chartcrime',
      who: 'skyler',
      prompt: 'This slide adds up to more than we sold, and somewhere on it, it says why. Find where.',
      slide: slide7,
      answer: 'foot',
      crime: 'Counted four times',
      fixed: honest,
      fixedNote: 'Each order once: the four channels earned $1.13M, and $570K came from people who found us on their own.',
      objection: 'READ THE FOOTNOTE!',
      onCorrect: [
        { t: 'say', who: 'ada', pose: 'point', text: 'The footnote. "Platform-reported; includes view-through; not de-duplicated."' },
        { t: 'say', who: 'ada', text: 'The whole slide is in that one line.' },
        { t: 'say', who: 'rhoda', pose: 'sweat', text: 'Legal makes us put that there. I asked for the smallest type we had.' },
      ],
      hints: [
        'The bars and the title agree with each other. Something small does not.',
        'Read the smallest text on the slide.',
        'Tap the footnote under the chart.',
      ],
      wrong: [
        { t: 'say', who: 'rhoda', pose: 'happy', text: 'That part is fine! I chose it myself.' },
        { t: 'say', who: 'skyler', text: 'Credibility deducted.' },
      ],
    },

    { t: 'say', who: 'hunter_consult', pose: 'happy', text: 'The Skyler test! Skyler, explain that slide in one sentence.' },
    { t: 'say', who: 'skyler', pose: 'think', text: 'Four companies took credit for one sale.' },
    { t: 'say', who: 'hunter_consult', pose: 'happy', text: 'He passed! The slide failed. Principle 2: use a method you can explain to Skyler in one sentence.' },
    { t: 'narrate', text: 'Hunter sticks a gold star beside the second line of the poster. Rhoda asks what a star costs, and whether it comes in a bundle.' },
    { t: 'update', from: 'poster', to: 'poster2', text: "⭐ Hunter's First Principles updated: Principle 2 has a gold star." },
    {
      t: 'present',
      who: 'skyler',
      prompt: "Then what did Ms. Ross's four channels really earn in those three months? Show me.",
      answer: { evidence: 'attr' },
      objection: 'EACH ORDER ONCE!',
      onCorrect: [
        { t: 'say', who: 'ada', pose: 'point', text: 'Each order counted once, the four channels earned $1,130,000. Another $570,000 came in on its own. Total: $1,700,000.' },
        {
          t: 'picture', caption: 'One fish. Four fishermen. Four photos for the wall.', focus: 5, to: 68,
          alt: 'Four beaming fishermen in red, green, yellow and orange stand on a dock and hold up the same small fish. All four of their buckets are empty. Rhoda happily takes their picture. Ada points at the fish and frowns.',
        },
        
        { t: 'say', who: 'elliot', pose: 'smug', text: 'One row per order, whichever platforms claim it. It is the most boring thing I have ever built. It is my favorite.' },
        { t: 'say', who: 'rhoda', pose: 'happy', text: '$1.13 million is still a very good quarter! Can I have the template? For the next deck?' },
      ],
      hints: [
        'Which report credits each order once?',
        "Our own model's report for June to August is de-duplicated.",
        'Present the Attribution Report, June–August (de-duplicated).',
      ],
      wrong: [
        { t: 'say', who: 'skyler', text: 'That is not what four channels earned.' },
        { t: 'say', who: 'skyler', text: 'Credibility deducted.' },
      ],
      replies: [
        {
          to: 'deck',
          steps: [
            { t: 'say', who: 'rhoda', pose: 'happy', text: '$3,060,000! I have a laminated copy, if that helps.' },
            { t: 'say', who: 'skyler', pose: 'think', text: 'That is what they claimed. We have just read the footnote together.' },
          ],
        },
        {
          to: 'finance',
          steps: [
            { t: 'say', who: 'skyler', pose: 'think', text: 'That is everything we sold, to everybody. Some of those people have never met Ms. Ross.' },
            { t: 'say', who: 'skyler', text: 'Credibility deducted.' },
          ],
        },
        {
          to: 'order',
          steps: [
            { t: 'say', who: 'elliot', pose: 'think', text: 'That is one order, Ada, and it is a lovely one. He asked for three months of them.' },
          ],
        },
      ],
    },

    { t: 'say', who: 'ingrid', text: 'Fine. But I have a bigger question. Do the ads work at all?' },
    { t: 'say', who: 'ingrid', pose: 'think', text: 'Would these people have bought anyway?' },
    { t: 'say', who: 'remi', pose: 'think', text: 'That is a holdout test. Turn the ads off somewhere and compare.' },
    { t: 'say', who: 'remi', text: 'I would put it at 70% that you will want one.' },
    { t: 'say', who: 'skyler', pose: 'happy', text: 'The model is NOT GUILTY. So is Halo Effect Media. Its platforms graded their own homework.' },
    { t: 'say', who: 'rhoda', pose: 'happy', text: 'I nominate view-through for the mug.' },
    { t: 'say', who: 'skyler', text: 'Granted. It has already seen it.' },
    {
      t: 'end',
      title: 'Not guilty! (Counted once.)',
      text: 'Action items: One row per order (Elliot). Read the footnote (everyone). Fewer pastries (nobody).',
      choices: [
        { id: 'dedupe', label: 'De-duplicate at the order level before any deck reaches this room (Elliot)' },
        { id: 'orderids', label: 'Ask every platform for order IDs, and check them against ours monthly (Astrid)' },
        { id: 'holdout', label: 'Run a holdout test: turn the ads off somewhere and compare (Remi)' },
      ],
    },
  ],
};
