import type { Pose, Slide } from '../engine/types';

/**
 * The All-Hands: the closing deck once every New Game+ case study is shipped. Mika and Remi present,
 * Brad takes over the chart slides, Hunch heckles. It plays once when the last case study closes;
 * the "+" on the title logo plays it again. Lines are said in order while a slide is up.
 */
export interface DeckSlide {
  kind: 'title' | 'bullets' | 'chart' | 'org' | 'end';
  title: string;
  sub?: string;
  bullets?: string[];
  /** A chart slide, drawn like a Chart Crime (and committing one, naturally). */
  chart?: Slide;
  lines: [who: string, pose: Pose, text: string][];
}

/** The deck claims this many slides. It has ten. */
export const DECK_PAGES = 47;

export const ALL_HANDS: DeckSlide[] = [
  {
    kind: 'title',
    title: 'FY27 All-Hands',
    sub: 'The Case Studies: A Retrospective · Presented by Mika Rollout and Remi Prior · Pre-read attached (unread)',
    lines: [
      ['mika', 'happy', 'Welcome, everyone! Twenty-four case studies. One deck.'],
      ['remi', 'think', 'Forty-seven slides. We will get through ten.'],
    ],
  },
  {
    kind: 'bullets',
    title: 'Agenda',
    bullets: ['Wins', 'Learnings', 'Learnings, reframed as wins', 'AI', 'Questions (time permitting)'],
    lines: [
      ['remi', 'smug', 'Item five has been cut for time. It is always cut for time.'],
      ['mika', 'happy', 'Item four was added by the board. So were items one to three.'],
    ],
  },
  {
    kind: 'chart',
    title: 'Credibility: up and to the right',
    chart: {
      title: 'CREDIBILITY: UP AND TO THE RIGHT',
      kind: 'line',
      x: ['Case 1', 'Case 8', 'Case I', 'Case IV', 'Case B1', 'Case B8', 'Case 0'],
      y: [3.4, 3.6, 3.5, 3.9, 3.8, 4.2, 4.6],
      yFrom: 3,
      yTo: 5,
      yLabel: 'Bars of Credibility',
      labels: true,
      arrow: 'up',
      foot: '*Excludes the cases where it went down.',
    },
    lines: [
      ['brad', 'smug', 'May I? I have waited all year for this slide.'],
      ['brad', 'happy', 'Credibility. Up and to the right. Directionally.'],
      ['remi', 'think', 'The axis starts at three, Brad.'],
      ['brad', 'sweat', 'It starts where the story starts.'],
    ],
  },
  {
    kind: 'chart',
    title: 'Numbers accused vs. numbers guilty',
    chart: {
      title: 'NUMBERS ACCUSED VS. NUMBERS GUILTY',
      kind: 'bar',
      x: ['Accused', 'Guilty'],
      y: [24, 0],
      yTo: 25,
      labels: true,
      foot: 'Guilty in every case: a definition.',
    },
    lines: [
      ['ada', 'smug', 'Twenty-four numbers accused. Not one of them did it.'],
      ['hunch', 'happy', 'I would like it noted that I was never accused. Source: me.'],
      ['elliot', 'think', 'Your answers were, Hunch. All four cases of Series AI.'],
    ],
  },
  {
    kind: 'bullets',
    title: 'Our values',
    bullets: [
      'Ship it. (Skyler)',
      'Directionally correct. (Brad. Framed. In the lobby.)',
      'Compared to when? (Everyone, eventually)',
      'Fix Monday. (Hunter, 2014. Still open.)',
      'Count the rows. (Hunch, since Series AI)',
    ],
    lines: [
      ['hunter', 'happy', 'Fix Monday is a value now? I meant it as a deadline.'],
      ['hunch', 'think', 'I have proposed a sixth value: cite your sources. Source: me.'],
      ['brad', 'smug', 'And a seventh. "Legacy: a system that gives the same answer twice." I want us to be legacy.'],
    ],
  },
  {
    kind: 'bullets',
    title: 'Wins',
    bullets: [
      '🏆 Series AI closed. Hunch was promoted. Nobody has corrected that yet.',
      '🏆 Series B closed. Every tab of the binder was read.',
      '🏆 The Shame Mug survived three reorgs, a diligence and a closing party.',
      '🏆 The chore coat: limited drop of four hundred. Sold out.',
      '🏆 Ada prosecuted her own report. The report lost.',
    ],
    lines: [
      ['brad', 'smug', 'Sold out. Do not ask who bought them.'],
      ['bea', 'think', 'I have checked this slide. It is accurate. That is a first for this deck.'],
    ],
  },
  {
    kind: 'bullets',
    title: 'Learnings',
    bullets: [
      'A timestamp ending in Z is in UTC.',
      'A survey sent to the people still at the party says the party is great.',
      'A dashboard only counts what it is told to count.',
      'The footnote is part of the number.',
      'Every metric needs a definition. Every definition needs a date.',
      'A 404 is an honest answer.',
    ],
    lines: [
      ['elliot', 'happy', 'I have graded this slide. Mostly As.'],
      ['elliot', 'smug', 'The footnote one gets extra credit.'],
    ],
  },
  {
    kind: 'chart',
    title: 'AI adoption',
    chart: {
      title: 'AI ADOPTION',
      kind: 'bar',
      x: ['Q1', 'Q2', 'Q3', 'Q4'],
      y: [120, 480, 1900, 7400],
      yLabel: 'Answers from Hunch',
      y2: [118, 112, 104, 96],
      y2From: 90,
      y2To: 120,
      y2Label: 'Answers checked',
      arrow: 'up',
      foot: 'Answers checked: on the right-hand axis, where nobody looks.',
    },
    lines: [
      ['observer', 'think', 'One question about this slide.'],
      ['observer', 'smug', 'Is the slide AI?'],
      ['hunch', 'happy', 'Not yet. Source: 2014.'],
    ],
  },
  {
    kind: 'org',
    title: 'Org chart (simplified)',
    sub: 'Reorgs this year: three. Ducks affected: none.',
    lines: [
      ['hunter', 'think', 'Honestly? Most accurate slide in the deck.'],
      ['skyler', 'smug', 'Who approved this reorg?'],
      ['mika', 'happy', 'The duck. It did not say anything. We took that as a yes.'],
    ],
  },
  {
    kind: 'end',
    title: 'Thank you! Questions?',
    sub: '(Time permitting.)',
    lines: [
      ['skyler', 'think', 'I have one question.'],
      ['skyler', 'smug', 'Why is this number down?'],
      ['remi', 'think', 'Which number, Skyler?'],
      ['skyler', 'happy', 'The minutes left in this meeting. Great all-hands, everyone.'],
    ],
  },
];

/** For anyone who opens the appendix. Nobody ever has. */
export const APPENDIX: DeckSlide = {
  kind: 'bullets',
  title: 'Appendix A-1',
  sub: 'This slide intentionally left blank. Like the pre-read.',
  lines: [
    ['hunch', 'think', 'You are the first person to open the appendix. I have no data on this.'],
    ['mika', 'happy', 'Slides A-2 to A-37 are this slide again. Odalys checked. By hand. Twice.'],
  ],
};
