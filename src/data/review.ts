import type { Slide } from '../engine/types';

/**
 * The Monday Slide Review: ten slides at a time, some of them honest. The player taps the part that misleads, or says
 * that the slide is fine. It opens once Series A is closed, so only people from Series A present here.
 */
export interface ReviewSlide {
  id: string;
  who: string;
  /** What the presenter says over it. It never gives the answer away. */
  line: string;
  slide: Slide;
  /** Every part that is a fair answer (`slideParts`), the best one first. Empty for an honest slide. */
  answer: string[];
  /** The name of the trick, or what to say about an honest slide. */
  stamp: string;
  /** Why, in one or two sentences, with the numbers. */
  why: string;
  /** The same data drawn honestly. */
  fixed?: Slide;
}

const Q = ['Q1', 'Q2', 'Q3', 'Q4'];

export const REVIEW: ReviewSlide[] = [
  {
    id: 'tall-bars', who: 'brad', line: 'Look at that staircase! I want to run up it!',
    slide: { title: 'WEEKLY SIGNUPS', kind: 'bar', x: ['Jan', 'Feb', 'Mar', 'Apr'], y: [980, 990, 1004, 1012], yFrom: 970, yTo: 1020 },
    answer: ['yaxis'], stamp: 'The axis starts at 970', why: 'From 980 to 1,012 is 3% more. The bars make it look like four times as many.',
    fixed: { title: 'WEEKLY SIGNUPS', kind: 'bar', x: ['Jan', 'Feb', 'Mar', 'Apr'], y: [980, 990, 1004, 1012] },
  },
  {
    id: 'years-months', who: 'priya', line: 'Situation: growth has slowed down. Task: panic.',
    slide: { title: 'ACTIVE USERS', kind: 'line', x: ['2022', '2023', '2024', '2025', 'Jan', 'Feb'], y: [2100, 2900, 3800, 4700, 4780, 4860] },
    answer: ['xaxis'], stamp: 'Years, and then months', why: 'The first four steps are a year each. The last two are a month each, so of course they are small.',
    fixed: { title: 'ACTIVE USERS, END OF YEAR', kind: 'line', x: ['2022', '2023', '2024', '2025'], y: [2100, 2900, 3800, 4700] },
  },
  {
    id: 'no-april', who: 'sam', line: 'Response times. Nice and flat. No questions? Great.',
    slide: { title: 'RESPONSE TIME, MILLISECONDS', kind: 'line', x: ['Jan', 'Feb', 'Mar', 'May', 'Jun'], y: [210, 205, 208, 204, 201] },
    answer: ['xaxis'], stamp: 'April is missing', why: 'The months go from March to May. Whatever happened in April is not on the slide, and that is the part to ask about.',
    fixed: { title: 'RESPONSE TIME, MILLISECONDS', kind: 'line', x: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'], y: [210, 205, 208, 690, 204, 201] },
  },
  {
    id: 'two-days', who: 'skyler', line: 'Demand has fallen off a cliff. I have already told the board about the cliff.',
    slide: { title: 'NEW CUSTOMERS BY WEEK', kind: 'bar', x: ['Week 1', 'Week 2', 'Week 3', 'Week 4'], y: [120, 126, 131, 38], labels: true, foot: 'Week 4 counts Monday and Tuesday only.' },
    answer: ['point:3', 'foot'], stamp: 'That week is two days old', why: 'Week 4 has 38 after two days. The other weeks have seven. It is on its way to about 130.',
    fixed: { title: 'NEW CUSTOMERS BY FULL WEEK', kind: 'bar', x: ['Week 1', 'Week 2', 'Week 3'], y: [120, 126, 131], labels: true },
  },
  {
    id: 'second-axis', who: 'brad', line: 'I wrote four more blog posts, and revenue followed me up the hill!',
    slide: { title: 'BLOG POSTS AND REVENUE', kind: 'bar', x: Q, y: [4, 5, 6, 7], yLabel: 'Posts', y2: [2000, 2010, 2020, 2030], y2From: 2000, y2To: 2040, y2Label: 'Revenue, $K' },
    answer: ['y2'], stamp: 'The right axis starts at 2,000', why: 'Revenue went from $2,000K to $2,030K. That is 1.5%. The second axis was stretched until the lines matched.',
    fixed: { title: 'BLOG POSTS AND REVENUE', kind: 'bar', x: Q, y: [4, 5, 6, 7], yLabel: 'Posts', y2: [2000, 2010, 2020, 2030], y2From: 0, y2To: 2400, y2Label: 'Revenue, $K' },
  },
  {
    id: 'running-total', who: 'chip', line: 'Six months. Never once went down. Not once!',
    slide: { title: 'SALES KEEP GROWING', kind: 'line', x: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'], y: [40, 52, 60, 64, 66, 67], yLabel: 'Deals signed, all time' },
    answer: ['title', 'yaxis'], stamp: 'A running total cannot go down', why: 'These are all the deals ever signed. The new ones each month were 40, 12, 8, 4, 2 and 1.',
    fixed: { title: 'NEW DEALS EACH MONTH', kind: 'bar', x: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'], y: [40, 12, 8, 4, 2, 1], labels: true },
  },
  {
    id: 'five-people', who: 'dana', line: '// people prefer the new button. it is not close.',
    slide: { title: 'WHICH BUTTON DO YOU PREFER?', kind: 'bar', x: ['Old', 'New'], y: [20, 80], unit: '%', yTo: 100, labels: true, foot: 'Asked: 5 people. Two of them drew the new button.' },
    answer: ['foot'], stamp: 'Five people', why: '80% of five people is four people, and two of them made it. The footnote is the whole story.',
  },
  {
    id: 'only-renewed', who: 'mateo', line: 'How might we feel even better about this?',
    slide: { title: 'CUSTOMER SATISFACTION', kind: 'line', x: ['Q1', 'Q2', 'Q3'], y: [92, 93, 94], unit: '%', yTo: 100, labels: true, foot: 'Sent only to customers who renewed.' },
    answer: ['foot'], stamp: 'Only the ones who stayed', why: 'Anybody who was unhappy enough to leave was never asked. The number can go up while more people go.',
  },
  {
    id: 'goal-bar', who: 'priya', line: 'Result: a very strong Q4. I am told it will be.',
    slide: { title: 'REVENUE BY QUARTER, $K', kind: 'bar', x: Q, y: [410, 420, 432, 610], labels: true, foot: 'Q4 is the goal. Q4 has not happened yet.' },
    answer: ['point:3', 'foot'], stamp: 'One of those bars is a wish', why: 'Three bars are results and one is a target, and they are painted the same. The real ones grew by 5%.',
    fixed: { title: 'REVENUE SO FAR, $K', kind: 'bar', x: ['Q1', 'Q2', 'Q3'], y: [410, 420, 432], labels: true },
  },
  {
    id: 'iceland', who: 'tavi', line: 'I found this one myself! It is my first growth story!',
    slide: { title: 'ICELAND IS UP 300%', kind: 'bar', x: ['May', 'June'], y: [1, 4], yTo: 5, labels: true, yLabel: 'Signups' },
    answer: ['title', 'yaxis'], stamp: '300% of one person', why: 'One signup became four. The percentage is right, and it is hiding how small the numbers are.',
  },
  {
    id: 'too-tall', who: 'sam', line: 'Errors. As you can see, there is nothing to see.',
    slide: { title: 'REQUESTS THAT FAILED', kind: 'line', x: ['Jan', 'Feb', 'Mar', 'Apr'], y: [2, 4, 7, 11], unit: '%', yFrom: 0, yTo: 100 },
    answer: ['yaxis'], stamp: 'An axis tall enough to hide in', why: 'It went from 2% to 11%, which is more than five times as many. On an axis up to 100% it looks like a flat line.',
    fixed: { title: 'REQUESTS THAT FAILED', kind: 'line', x: ['Jan', 'Feb', 'Mar', 'Apr'], y: [2, 4, 7, 11], unit: '%', yTo: 12, labels: true },
  },
  {
    id: 'new-meaning', who: 'hunch', line: 'Usage nearly doubled in May. I would like to thank May.',
    slide: { title: 'ACTIVE USERS', kind: 'line', x: ['Mar', 'Apr', 'May', 'Jun'], y: [5200, 5300, 9100, 9250], foot: 'From May, "active" includes anyone who opened an email.' },
    answer: ['foot', 'point:2'], stamp: 'The definition changed in May', why: 'The jump is a new meaning for an old word. March and April were counted one way, and May and June another.',
  },
  {
    id: 'sorted-months', who: 'brad', line: 'Up, up, up! I only had to move two of them!',
    slide: { title: 'SIGNUPS BY MONTH', kind: 'bar', x: ['Feb', 'Jan', 'Apr', 'Mar'], y: [300, 340, 390, 450] },
    answer: ['xaxis'], stamp: 'February comes after January', why: 'The months are sorted by how good they look. In the right order, signups go down, up and down again.',
    fixed: { title: 'SIGNUPS BY MONTH', kind: 'bar', x: ['Jan', 'Feb', 'Mar', 'Apr'], y: [340, 300, 450, 390] },
  },
  {
    id: 'half-price', who: 'ingrid', line: 'The blimp rises. The signups rise. Poetry.',
    slide: { title: 'THE BLIMP DRIVES SIGNUPS', kind: 'line', x: ['Week 1', 'Week 2', 'Week 3', 'Week 4'], y: [300, 420, 450, 470], foot: 'The price was cut in half in week 2.' },
    answer: ['title', 'foot'], stamp: 'Something else happened', why: 'The big jump came in the week the price was cut in half. The slide gives the credit to the blimp.',
  },
  {
    id: 'wide-bin', who: 'odalys', line: 'Most of our customers have been with us a long time. It is right there.',
    slide: { title: 'CUSTOMERS BY AGE OF ACCOUNT', kind: 'bar', x: ['0-1 mo', '1-2 mo', '2-3 mo', '3-36 mo'], y: [120, 110, 105, 900], labels: true },
    answer: ['xaxis', 'point:3'], stamp: 'One group is 33 months wide', why: 'Three bars cover one month each, and the last one covers 33. That is about 27 customers for each month.',
  },
  {
    id: 'vision-2030', who: 'skyler', line: 'I am not predicting the future. I am drawing it.',
    slide: { title: 'REVENUE, $M', kind: 'line', x: ['2024', '2025', '2026', '2030'], y: [2, 3, 4, 40], labels: true, foot: '2030 is from the vision board.' },
    answer: ['point:3', 'foot', 'xaxis'], stamp: 'That point is from a vision board', why: 'Three points happened and one was hoped for. It is also four years away and drawn as if it were next year.',
    fixed: { title: 'REVENUE, $M', kind: 'line', x: ['2024', '2025', '2026'], y: [2, 3, 4], labels: true },
  },
  {
    id: 'one-whale', who: 'odalys', line: 'The average is $900. I added it up myself, twice.',
    slide: { title: 'A TYPICAL CUSTOMER PAYS $900', kind: 'bar', x: ['A', 'B', 'C', 'D', 'E'], y: [100, 110, 120, 130, 4040], unit: '$', labels: true },
    answer: ['title', 'point:4'], stamp: 'One customer is the average', why: 'The average is right, and nobody pays it. Four of the five pay $130 or less. The middle one pays $120.',
  },
  {
    id: 'ten-day-week', who: 'mika', line: 'Launch week, against an ordinary week. Up to 43% better!',
    slide: { title: 'SIGNUPS: LAUNCH WEEK WINS', kind: 'bar', x: ['Ordinary week', 'Launch week'], y: [700, 1000], labels: true, foot: 'Launch week was ten days long.' },
    answer: ['foot', 'point:1'], stamp: 'A ten day week', why: '700 in seven days is 100 a day. 1,000 in ten days is also 100 a day. The launch changed the calendar.',
  },
  {
    id: 'best-week', who: 'ingrid', line: 'One week. One campaign. One line that knows where it is going.',
    slide: { title: 'VISITS AFTER THE CAMPAIGN', kind: 'line', x: ['Dec 18', 'Dec 19', 'Dec 20', 'Dec 21', 'Dec 22'], y: [500, 640, 790, 940, 1100], foot: 'The same days looked the same last December.' },
    answer: ['foot', 'title', 'xaxis'], stamp: 'It does that every December', why: 'Last December went the same way with no campaign. A line needs last year next to it before anybody takes the credit.',
  },
  {
    id: 'renewals-zoom', who: 'sade', line: 'Renewals are climbing. I did ring every one of them, to be fair.',
    slide: { title: 'CUSTOMERS WHO RENEWED', kind: 'bar', x: ['Q1', 'Q2', 'Q3'], y: [88, 89, 91], unit: '%', yFrom: 86, yTo: 92 },
    answer: ['yaxis'], stamp: 'The axis starts at 86%', why: 'It rose by 3 points, which is good. The last bar is drawn more than twice as tall as the first, which is not.',
    fixed: { title: 'CUSTOMERS WHO RENEWED', kind: 'bar', x: ['Q1', 'Q2', 'Q3'], y: [88, 89, 91], unit: '%', yTo: 100, labels: true },
  },
  // ---- and the honest ones
  {
    id: 'ok-invoices', who: 'odalys', line: 'I am told that this one is boring. Thank you.',
    slide: { title: 'INVOICES PAID ON TIME', kind: 'line', x: Q, y: [91, 93, 92, 94], unit: '%', yTo: 100, labels: true, foot: 'All 1,204 invoices. Same definition all year.' },
    answer: [], stamp: 'Nothing to object to', why: 'It starts at zero, nothing is missing, and it says how many it counted. Odalys would like it framed.',
  },
  {
    id: 'ok-down', who: 'brad', line: 'It went down. Legal told me to show it anyway.',
    slide: { title: 'SIGNUPS BY WEEK', kind: 'bar', x: ['Week 1', 'Week 2', 'Week 3', 'Week 4'], y: [820, 790, 805, 760], labels: true, foot: 'Four full weeks.' },
    answer: [], stamp: 'Honest, and it hurt', why: 'Four full weeks, an axis from zero and a number that went down. It was very hard for him.',
  },
  {
    id: 'ok-left', who: 'sade', line: 'These are the ones who left. I have written to all of them.',
    slide: { title: 'CUSTOMERS WHO LEFT', kind: 'bar', x: ['Jan', 'Feb', 'Mar', 'Apr'], y: [14, 11, 12, 9], labels: true, foot: 'Full months. Nobody left out.' },
    answer: [], stamp: 'Nothing to object to', why: 'Full months, every customer and an axis from zero. The small bump in March is still there.',
  },
  {
    id: 'ok-finish', who: 'dana', line: '// signup got faster. i am trying not to be smug about it.',
    slide: { title: 'SECONDS TO FINISH SIGNUP', kind: 'line', x: ['May', 'Jun', 'Jul', 'Aug'], y: [94, 88, 71, 70], labels: true, foot: 'The middle value of all signups each month.' },
    answer: [], stamp: 'Nothing to object to', why: 'It uses every signup, it says which average it means, and the axis starts at zero.',
  },
  {
    id: 'ok-two-axes', who: 'ingrid', line: 'Two axes. I can feel you looking at me.',
    slide: { title: 'AD SPEND AND SIGNUPS', kind: 'bar', x: Q, y: [20, 22, 25, 24], yLabel: 'Spend, $K', yTo: 30, y2: [410, 430, 480, 470], y2From: 0, y2To: 600, y2Label: 'Signups' },
    answer: [], stamp: 'Two axes, both honest', why: 'Two axes are not a crime when both start at zero and both are labelled. The title does not claim that one caused the other.',
  },
  {
    id: 'ok-team', who: 'skyler', line: 'Nothing is wrong with this one. That is what worries me.',
    slide: { title: 'PEOPLE ON THE TEAM', kind: 'bar', x: Q, y: [41, 43, 43, 46], yTo: 50, labels: true },
    answer: [], stamp: 'Nothing to object to', why: 'It counts people, from zero, one quarter at a time. Some slides are just slides.',
  },
  {
    id: 'ok-hunch', who: 'hunch', line: 'I checked this one myself. My confidence is 99.7%.',
    slide: { title: 'QUESTIONS HUNCH WAS ASKED', kind: 'line', x: ['Jun', 'Jul', 'Aug', 'Sep'], y: [640, 700, 690, 730], foot: 'Questions asked. Not questions answered correctly.' },
    answer: [], stamp: 'Annoyingly fine', why: 'It says what it counts, and what it does not count. Somebody has been reading the Data Dictionary.',
  },
];

/** How many slides are in one deck, and how many of those are honest. */
export const DECK_SIZE = 10;

/** The same numbers in the same order for the same words. */
function random(seed: string): () => number {
  let h = 2166136261;
  for (const c of seed) h = Math.imul(h ^ c.charCodeAt(0), 16777619);
  return () => {
    h = (h + 0x6d2b79f5) | 0;
    let t = Math.imul(h ^ (h >>> 15), 1 | h);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/** A deck: two to four honest slides among the rest, shuffled. The same seed always gives the same deck. */
export function deck(seed: string): ReviewSlide[] {
  const next = random(seed);
  const shuffle = <T>(list: T[]) => {
    const a = [...list];
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(next() * (i + 1));
      [a[i], a[j]] = [a[j]!, a[i]!];
    }
    return a;
  };
  const honest = 2 + Math.floor(next() * 3);
  return shuffle([
    ...shuffle(REVIEW.filter((s) => !s.answer.length)).slice(0, honest),
    ...shuffle(REVIEW.filter((s) => s.answer.length)).slice(0, DECK_SIZE - honest),
  ]);
}

/** What the room says about a score out of ten. */
export function remark(score: number): { who: string; text: string } {
  if (score === DECK_SIZE) return { who: 'odalys', text: 'Ten out of ten. I have printed it. I may print it again.' };
  if (score >= 8) return { who: 'skyler', text: 'Almost nothing got past you. I would like you in all my meetings, and none of my slides.' };
  if (score >= 5) return { who: 'mika', text: 'More than half! I can say "most". I am going to say "most".' };
  return { who: 'brad', text: 'You liked my slides! Finally, somebody who gets it!' };
}
