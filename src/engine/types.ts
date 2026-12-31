/** Expressions a character can show. `point` is the big accusing finger. */
/** `broken` is only ever drawn by the engine, when a witness's lie breaks (see `View.breakdown`); scripts do not use it. */
export type Pose = 'normal' | 'sweat' | 'shock' | 'smug' | 'happy' | 'think' | 'point' | 'glitch' | 'sorry' | 'stitched' | 'broken';

/** Camera positions in the tribunal room. Each has its own background and desk. */
export type Spot = 'defense' | 'prosecution' | 'witness' | 'judge' | 'cocounsel' | 'overview' | 'slack' | 'farmcall' | 'analyst' | 'zoom' | 'dataroom' | 'bullpen' | 'closet' | 'glassoffice' | 'kitchen' | 'finance' | 'lodge' | 'lodgekitchen' | 'dock' | 'manor' | 'library' | 'manorkitchen' | 'wrendesk' | 'scheduler' | 'whiteboard' | 'olddesk' | 'mldesk' | 'stagingapp' | 'boardroom' | 'paddock' | 'farmkitchen' | 'signalspot';

/** How a character is drawn. Portraits are generated SVG (see src/ui/portraits.ts). */
export interface Look {
  kind?: 'human' | 'robot' | 'duck';
  skin: string;
  hair: string;
  eyes: string;
  outfit: string;
  accent: string;
  hairStyle: 'bob' | 'quiff' | 'bun' | 'messy' | 'slick';
  outfitStyle: 'blazer' | 'suit' | 'cardigan' | 'hoodie' | 'turtleneck';
  glasses?: boolean;
  prop?: 'stressball' | 'headphones' | 'badge';
}

export interface Character {
  id: string;
  name: string;
  title: string;
  color: string;
  /** Where the camera finds this character by default. */
  spot: Spot;
  look: Look;
  /** Use another character's generated art (e.g. copies of Hunch). */
  art?: string;
  /** Art to use until this character's own is generated (a costume falls back to the person wearing it). */
  fallbackArt?: string;
  /**
   * The only poses this costume has, or will have, art for, besides normal. Scripts keep its lines to these
   * (the validator checks), so a costume written before its art exists does not ask for a picture nobody plans to draw.
   */
  poses?: Pose[];
  /** Wears words, or an arrow that has to point up and to the right: never drawn mirrored, whatever the seat. */
  oneWay?: boolean;
  /** CSS filter applied to the sprite, e.g. a hue shift to tell copies apart. */
  filter?: string;
}

/**
 * Evidence the player can re-cut by changing its controls: a line chart
 * (labels + series) or a table (spreadsheets, version histories).
 */
export interface ChartSpec {
  controls: { id: string; label: string; options: { id: string; label: string }[] }[];
  /** The points along the bottom. A function when the cut changes them (nine days, or all 42). */
  labels?: string[] | ((view: ChartView) => string[]);
  series?: (view: ChartView) => { name: string; values: number[]; color: string }[];
  /** Appended to every value label, e.g. "%" or "K". */
  unit?: string;
  /** Renders a table instead of a chart. `hi` marks cells to highlight as [row, column]. */
  table?: (view: ChartView) => { head: string[]; rows: string[][]; hi?: [number, number][] };
  /** A caption that reacts to the current view. */
  note?: (view: ChartView) => string;
}
export type ChartView = Record<string, string>;

/** What a document is drawn as in the Evidence Drive and on the table (`src/ui/paper.ts`). */
export type Paper = 'report' | 'chat' | 'mail' | 'code' | 'log' | 'bill' | 'form' | 'slide' | 'card' | 'note' | 'settings' | 'news';

export interface Evidence {
  id: string;
  name: string;
  icon: string;
  /** One line shown in the list. */
  summary: string;
  /** Full text shown when the item is selected. Newlines are kept. */
  detail: string;
  /** Makes the item an interactive chart. */
  chart?: ChartSpec;
  /** Its picture in the Evidence Drive: `src/assets/art/prop/<pic>.webp`. Defaults to the id. Name the object, so one picture serves it in every case. */
  pic?: string;
  /** What the document looks like, when its name and text do not say it (`paperOf` in `src/ui/paper.ts`). */
  paper?: Paper;
  /** A role card from a party game (Case −3): drawn in the drive as a playing card with the role and who plays it. */
  card?: { role: string; player: string };
  /**
   * A document an AI made up (Series AI Case IV). It looks like evidence and may even be right, but it has no
   * source: presenting it anywhere plays `reveal` and costs Credibility the first time. From then on, the drive
   * flags every generated item in every case.
   */
  generated?: { by: string; reveal: Step[] };
}

/** One instruction in a case script. Scripts are plain data so writers never touch engine code. */
export type Step =
  /** Moves the camera. `set` also moves the trial to another room (see `ROOM_WHOLE` in `src/ui/scenes.ts`); null goes back to the conference room. */
  | { t: 'scene'; spot: Spot; set?: string | null }
  | { t: 'narrate'; text: string }
  /** With `error`, the line is shown as a failed AI request: a grey chip reading `error` (e.g. "Failed · 22s"), then the text in red. */
  | { t: 'say'; who: string; text: string; pose?: Pose; spot?: Spot; error?: string }
  | { t: 'slack'; who: string; text: string; channel: string }
  | { t: 'shout'; who: string; text: string }
  /** Emoji reactions. In Slack they land on the newest message, each with the name of who added it: `by[i]` is a character id (or any label, such as "?") for `emoji[i]`. Anywhere else they float up the screen. */
  | { t: 'react'; emoji: string[]; by?: string[] }
  /**
   * What really happened, painted full screen: `src/assets/art/reveal/<case id>.webp`, one per case, prompt in
   * `tools/art/reveals.mjs`. It goes in the `onCorrect` that breaks the case, after the player's explanation, and waits
   * for a tap. `alt` says what is in the picture. `focus` and `to` are where a phone's slice of it starts and ends, in
   * percent of the width.
   */
  | { t: 'picture'; caption: string; alt: string; focus: number; to?: number }
  | { t: 'gain'; evidence: string; text?: string }
  /** Evidence changes under the player: `from` leaves the Evidence Drive and `to` replaces it, marked new. */
  | { t: 'update'; from: string; to: string; text?: string }
  | CrossExam
  | Present
  | Locks
  | Investigate
  | Reconcile
  | ChartCrime
  | Join
  | Testify
  | Vote
  | Accuse
  | Journey
  | Triage
  | Intent
  /** Two definitions of one word, side by side (after a definition is presented against another witness's). */
  | { t: 'versus'; word: string; a: { who: string; text: string }; b: { who: string; text: string }; stamp?: string }
  /** A closing roll, styled as a sprint retro. `{closed}`, `{perfect}` and `{total}` in a line are filled from the save. */
  /** Plays `then` if the player chose that fix when closing an earlier case (`fix` is "caseId:choiceId"), otherwise `else`. */
  | { t: 'if'; fix: string; then: Step[]; else?: Step[] }
  /** Coaching for a first-time player: shown the first time the case is played in the main game, skipped on a replay and left out of New Game+. */
  | { t: 'tutorial'; steps: Step[] }
  | { t: 'credits'; title: string; sections: { heading: string; lines: string[] }[]; sign: string }
  /**
   * A season's closing card, for the last case of an expansion: the season's title card again with `line` under
   * it, then `steps` (one last beat), then the season's `recap` if it has one. It goes after the verdict, as
   * Case 0's credits do. Never in New Game+.
   */
  | { t: 'wrap'; line: string; steps?: Step[]; recap?: Recap }
  /** The verdict. With `choices`, the player picks one action item to really ship; later cases can read it with an `if` step. */
  | { t: 'end'; title: string; text: string; choices?: { id: string; label: string }[] };

/**
 * One card of a season's recap. `big`, `sub` and `line` may hold numbers from the save, written in braces:
 * {closed} and {total} (cases of the season), {kept} and {bars} (Credibility kept, of all there was in the closed
 * cases), {perfect} (cases closed with every bar), {found} and {extras}, and {days} (from the first closing to the
 * last, counting both days). `{closed|hearing|hearings}` writes the number with its word: "1 hearing", "8 hearings".
 */
export interface RecapCard {
  /** The big words on the card. */
  big: string;
  /** One smaller line under them. */
  sub?: string;
  /** What the presenter says about it. */
  line: string;
  pose?: Pose;
  /** A numbered list under the big words: the action items the player shipped this season. With none shipped, `none` is the line under the big words. */
  list?: { kind: 'shipped'; none: string };
  /** The card to show instead when the save cannot say how many days (it kept no closing dates). A card with {days} needs one. */
  unknown?: { big: string; line: string };
}

/** Who gets the credit, by one model: names and whole percentages that add up to 100, and the presenter's line about it. */
export interface RecapModel {
  id: string;
  label: string;
  shares: [who: string, percent: number][];
  line: string;
  pose?: Pose;
}

/**
 * A season's year in review, presented in cards after the closing card (`wrap.recap`): the player's own numbers
 * for the season, each credited wrongly by the presenter. The last card, `credit`, asks who gets the credit: a
 * model switcher over written-out shares (switching is free and changes nothing), and a rerun that stamps the
 * honest split across it. Nothing here is a question, and nothing costs Credibility.
 */
export interface Recap {
  title: string;
  /** The presenter, by cast key. */
  by: string;
  /** Small print under every card. */
  fine: string;
  cards: RecapCard[];
  credit: {
    big: string;
    models: RecapModel[];
    /** The button that reruns it with the inputs checked, the words stamped across the card, and the honest split. */
    rerun: { label: string; stamp: string; shares: [who: string, percent: number][]; line: string; pose?: Pose };
  };
}

/** What the player presents: an evidence id, plus the chart view if it is a chart. */
export interface Presented {
  evidence: string;
  view?: ChartView;
}

/** The right answer: evidence id, and for charts the control values that must be set. */
export interface Answer {
  evidence: string;
  view?: ChartView;
}

export interface Statement {
  text: string;
  /** Who says this statement, if not the cross-examination's witness. */
  who?: string;
  /**
   * Later wordings of this statement. Each time it comes back on screen (after a
   * press, or when the player returns to it) the next wording is used.
   */
  drift?: string[];
  /** With `drift`: the contradiction only counts once the wording has changed. Played (free) if presented too early. */
  notYet?: Step[];
  /** Lines played when the player presses this statement. */
  press: Step[];
  /** Testimony the witness only gives once this statement is pressed. It is added right after this one. */
  adds?: Statement;
  /**
   * A nervous habit. If the player Watches this statement in slow motion, the
   * witness gives themselves away on `word`, and `steps` play.
   */
  tell?: { word: string; steps: Step[] };
  /** Callout used for the press, e.g. "WHICH TIMEZONE?!". Defaults to "HOLD IT!". */
  pressShout?: string;
  /**
   * A load-bearing word the player can make the witness define: it is underlined in the statement, and
   * tapping it (or D) plays `steps`, free like Press. The steps usually end in a `gain` of the definition.
   * With `answers` (an evidence id), presenting that evidence here also breaks the statement, with
   * `onCorrect` if given (else the statement's own), and without waiting for any `drift`.
   */
  define?: { word: string; steps: Step[]; answers?: string; onCorrect?: Step[]; objection?: string };
  /** Evidence (and chart view) that contradicts this statement. */
  contradiction?: Answer;
  /** Other evidence that disproves it just as well (the pre-read, say). Same callout and `onCorrect`. */
  also?: Answer[];
  /** Callout used when the contradiction is presented. Defaults to "OBJECTION!". */
  objection?: string;
  /** Played (free, and never marked as tried) when the right chart is presented here with the wrong cut. */
  wrongCut?: Step[];
  /** Lines for particular wrong items presented here, before the testimony's own `replies` and `wrong`. */
  replies?: Reply[];
  /** Lines played after a correct contradiction. The cross-examination ends after them. */
  onCorrect?: Step[];
  /**
   * An optional extra catch. Presenting this evidence here is not the answer, but it is a fair
   * point: it costs nothing, plays `steps` and counts as an extra found.
   */
  bonus?: { answer: Answer; /** Other evidence that makes the same point. */ also?: Answer[]; steps: Step[]; /** A point the player already made in the main game (New Game+): still free, but not counted as an extra. */ known?: boolean };
}

/**
 * What is said when one particular wrong item is presented: why it does not prove what the player says it does.
 * It plays in place of the question's own `wrong` lines, and costs the same, unless it is `fair`. It never says where the item would be right.
 */
export interface Reply {
  /** The evidence it answers. Several, when the same words fit each. */
  to: string | string[];
  /** For a chart: only when it is cut this way. Put it before a reply to the same chart in any cut. */
  view?: ChartView;
  /** The item does argue against what was said, and only the main point is elsewhere: it costs nothing and is not marked as tried. */
  fair?: boolean;
  steps: Extract<Step, { t: 'say' }>[];
}

export interface CrossExam {
  t: 'cross';
  title: string;
  witness: string;
  statements: Statement[];
  /** Lines played when the wrong evidence is presented. Costs credibility. */
  wrong: Step[];
  /** Lines for particular wrong items, whichever statement they are presented against. A statement's own `replies` come first. */
  replies?: Reply[];
  /** Hunch's hints, from silly to obvious. Each "Ask Hunch" gives the next one. */
  hints?: string[];
  /** A practice round: wrong evidence plays its lines but costs no Credibility. */
  practice?: boolean;
  /** What the witness says, once, if the player sits on a statement for a while. Defaults to a line from `src/data/idle.ts`. */
  idle?: string;
}

/**
 * A witness hiding something behind "Busy" calendar blocks. Each block is a
 * refusal that one piece of evidence answers. Decline them all, in order, and
 * the witness finally has time to talk.
 */
export interface Locks {
  t: 'locks';
  who: string;
  blocks: { label: string; prompt: string; answer: Answer; onCorrect: Step[]; hints?: string[]; replies?: Reply[] }[];
  /** 'whys' draws the blocks as a Five Whys ladder instead of a calendar. */
  style?: 'calendar' | 'whys';
  /** Callout when a block is declined. Defaults to "MEETING DECLINED!". */
  objection?: string;
  wrong: Step[];
}

/** Something to examine in a place, or a topic to raise with someone there. */
export interface InvAction {
  id: string;
  label: string;
  steps: Step[];
  /** The lead this settles, if any. */
  lead?: string;
  /** Only offered once this lead has been found. */
  needs?: string;
  /** Only offered once the player holds every one of these: a question that takes two finds to ask. */
  holds?: string[];
}

/**
 * An investigation: the player moves between places, examines things and talks
 * to people until every lead on the checklist is settled.
 */
export interface Investigate {
  t: 'investigate';
  places: { id: string; name: string; spot: Spot; hotspots: (InvAction & { x: number; y: number })[]; talks?: InvAction[] }[];
  leads: { id: string; label: string }[];
  /** Label of the button that ends the investigation once every lead is found. */
  leave: string;
  /** Played once, on the way out, if the player examined and asked everything. */
  thorough?: Step[];
}

export interface Present {
  t: 'present';
  /** Who asks, and what they ask for. */
  who: string;
  prompt: string;
  answer: Answer;
  /** Other evidence that answers it just as well. Same callout and `onCorrect`, so write those lines to fit either. */
  also?: Answer[];
  objection?: string;
  onCorrect: Step[];
  wrong: Step[];
  /** Lines for particular wrong items, in place of `wrong`. */
  replies?: Reply[];
  /** Played (free) when the right chart is presented with the wrong cut. */
  wrongCut?: Step[];
  /** Hunch's hints, from silly to obvious. */
  hints?: string[];
  /** Credibility lost for a wrong answer here. Defaults to 1. The judge can raise the stakes. */
  stakes?: number;
  /** Who shouts the answer, when it is not the case's player (the follow-up at Case 0's party). */
  as?: string;
}

/** One side of a Reconcile: an evidence item's text, or a document written into the step. */
export interface ReconcileDoc {
  evidence?: string;
  title?: string;
  icon?: string;
  text?: string;
}

/**
 * Two documents side by side. Every number in them can be tapped; the player picks one in each.
 * `differ` (the default) asks for two numbers that should agree and do not.
 * `same` asks for one number that turns up in both places.
 */
export interface Reconcile {
  t: 'reconcile';
  who: string;
  prompt: string;
  docs: [ReconcileDoc, ReconcileDoc];
  /** The number to tap in each document, exactly as it is written there. */
  answer: [string, string];
  /** Other pairs that are just as right. */
  also?: [string, string][];
  mode?: 'differ' | 'same';
  objection?: string;
  onCorrect: Step[];
  wrong: Step[];
  hints?: string[];
  stakes?: number;
}

/** A slide with one chart on it. */
export interface Slide {
  title: string;
  kind: 'bar' | 'line';
  x: string[];
  y: number[];
  /** Left axis range. Defaults to zero up to a round number above the largest value. */
  yFrom?: number;
  yTo?: number;
  /** Appended to axis and value labels: "%", "K". "$" goes in front. */
  unit?: string;
  yLabel?: string;
  /** A second line, on its own right-hand axis. */
  y2?: number[];
  y2From?: number;
  y2To?: number;
  unit2?: string;
  y2Label?: string;
  foot?: string;
  /** Print each value over its point. */
  labels?: boolean;
  /** A big arrow across the chart, because the presenter wanted one. */
  arrow?: 'up' | 'down';
}

/**
 * The rival shows a slide and the player taps the part that misleads:
 * 'title', 'yaxis', 'xaxis', 'y2', 'foot', or 'point:<index>' for one bar or point.
 * On a catch the chart is redrawn honestly (`fixed`).
 */
export interface ChartCrime {
  t: 'chartcrime';
  who: string;
  prompt: string;
  slide: Slide;
  answer: string | string[];
  /** The name of the trick, stamped on the slide when it is caught. */
  crime: string;
  fixed?: Slide;
  /** One line under the honest redraw. */
  fixedNote?: string;
  objection?: string;
  onCorrect: Step[];
  wrong: Step[];
  hints?: string[];
}

/** A table for a Join: headers and rows, as text. */
export interface JoinTable {
  title: string;
  icon?: string;
  head: string[];
  rows: string[][];
}

/**
 * Join two tables. The player taps a column header in each and sees the joined rows at once; a key that
 * is not unique on both sides repeats rows. `answer` is the right column in each table, by header.
 */
export interface Join {
  t: 'join';
  who: string;
  prompt: string;
  tables: [JoinTable, JoinTable];
  answer: [string, string];
  /** What a right result looks like, e.g. "one row per contract". */
  expect: string;
  objection?: string;
  onCorrect: Step[];
  wrong: Step[];
  hints?: string[];
  stakes?: number;
}

/**
 * The player on the witness stand. `who` asks; for each question the player picks an answer.
 * A wrong answer contradicts something on the record or in the Evidence Drive: `who` shouts, and it costs Credibility.
 * Right answers join the record for the questions after them.
 */
export interface Testify {
  t: 'testify';
  who: string;
  title: string;
  /** What the player has already said in this case, quoted. */
  record: string[];
  questions: { ask: string; answers: { text: string; ok?: boolean; steps: Step[] }[]; hints?: string[] }[];
  /** Shouted by `who` on a wrong answer. Defaults to "CONTRADICTION!". */
  objection?: string;
  /** Played after a wrong answer's own lines. */
  wrong: Step[];
}

/**
 * A poll on a screen: who each guest voted for, and the count the screen shows. The screen counts every row
 * (`ballots`); a fair count keeps each voter's last row. If they agree the player should let the count stand;
 * if not, the player objects to a number that is wrong (a suspect's count or the total).
 */
export interface Vote {
  t: 'vote';
  who: string;
  prompt: string;
  /** The poll's title on the screen. */
  title: string;
  suspects: string[];
  /** Every row the poll recorded, in order: [time, voter, choice]. */
  ballots: [string, string, string][];
  /** How many people are in the room. */
  guests: number;
  objection?: string;
  /** Played when the player gets it right: lets a fair count stand, or objects to a wrong one. */
  onCorrect: Step[];
  wrong: Step[];
  hints?: string[];
}

/**
 * A Clue-style accusation: one card from each slot ("Who", "Where", "With"). A wrong guess says how many of the
 * cards were right. Options in `people` are the joke cards (a person, or a thing nobody should blame): picking one
 * plays `person` too, and it is never the answer, because the culprit is never a person.
 */
export interface Accuse {
  t: 'accuse';
  who: string;
  prompt: string;
  slots: { label: string; icon: string; options: string[] }[];
  answer: string[];
  people?: string[];
  person?: Step[];
  objection?: string;
  onCorrect: Step[];
  wrong: Step[];
  hints?: string[];
}

/** One card on a customer's journey: something that happened on the way to a sale, with the fields it was recorded with. */
export interface Touch {
  /** The channel a model files it under: "Paid social", "Direct", "Email". */
  channel: string;
  icon: string;
  /** What happened, in a word or two: "Ad click", "Visit", "Purchase". */
  what: string;
  /** When, written as the evidence writes it: "Apr 18, 09:00:04". */
  when: string;
  /** Its source fields, as name and value: the URL, the UTM tags, the user agent. */
  fields: [string, string][];
  /**
   * What the card is to an attribution model. A `touch` (the default) can be given credit. A `step` happened but
   * no model sees it (a redirect, a click only the ad platform recorded). A `sale` is the conversion: the three
   * standard models credit the touches before the first one.
   */
  kind?: 'touch' | 'step' | 'sale';
}

/**
 * An extra tab on a journey's model switcher, for a model the standard three cannot work out (a data-driven one):
 * each card's share of the credit, written out, 0 to 1. `fixed` is its credit once the journey is put right
 * (over the `fixed` row, or the same row with the caught card struck); without it the tab is left off after the catch.
 */
export interface JourneyModel {
  id: string;
  label: string;
  credit: number[];
  fixed?: number[];
  /** One line about how it works, shown while its tab is on. */
  note?: string;
}

/**
 * A customer's journey: a row of touchpoint cards in order, and under it a switcher that shows which card each
 * attribution model credits (free, like re-cutting a chart). The player taps the one card that should not count:
 * a visit that lost its tags, a click no person made, a touch after the sale.
 *
 * With `teller` the row is one person's version of events (the Rashomon round): every card but the answer is in
 * the evidence, and the answer is the one the evidence does not support.
 */
export interface Journey {
  t: 'journey';
  who: string;
  prompt: string;
  /** Whose journey it is: "Brightwell Freight". The row's heading. */
  title: string;
  touches: Touch[];
  /** The card that should not count, by position from 0. Several, when each is as right as the other (the same click listed twice). */
  answer: number | number[];
  /** What a right answer looks like, to finish "tap ...": "the click no person made". */
  expect: string;
  /** The tabs of the model switcher, in order. Defaults to first touch, last touch and linear. */
  models?: ('first' | 'last' | 'linear' | JourneyModel)[];
  /** Whose telling this is. Their name and face head the row. */
  teller?: string;
  /** How a teller's row is dressed: its colour (the teller's own by default), the cards' paper, and a stamp across the heading ("AS TOLD BY GROWTH"). */
  style?: { color?: string; paper?: string; stamp?: string };
  /** Stamped on the card when it is caught: "NOT A PERSON". */
  caught: string;
  /** The journey as it should have been recorded, shown after the catch. Without it the same row is shown with the card struck out. */
  fixed?: Touch[];
  /** One line over the row after the catch. */
  fixedNote?: string;
  objection?: string;
  onCorrect: Step[];
  wrong: Step[];
  hints?: string[];
  stakes?: number;
}

/**
 * One card of a triage: a claim that one number is higher than another, with both numbers worked out over all the
 * days and again with each single day taken away.
 */
export interface Insight {
  claim: string;
  /** The small print: what it is based on. */
  basis: string;
  /** What the two bars are, the one the claim says is higher first. */
  bars: [string, string];
  /** Appended to both values: "%". */
  unit?: string;
  /** Both values over all the days. */
  all: [number, number];
  /** Both values with one day taken away, day by day, in the order of `days`. */
  without: [number, number][];
  keep: boolean;
  /** For a killed card that no single day knocks over: the evidence that breaks it. */
  brokenBy?: string;
  /** The reason, shown on the card once the pile is right. */
  why: string;
}

/**
 * Sort a pile of findings into Keep and Kill. A slider takes one day away at a time (free), and a card whose claim
 * no longer holds falls over. The player hands in the whole pile at once: a wrong pile costs Credibility once and
 * marks the cards that were sorted wrong.
 */
export interface Triage {
  t: 'triage';
  who: string;
  prompt: string;
  /** The days the slider can take away: "Thu, May 17". */
  days: string[];
  /** The first bar must be at least this many times the second for a claim to stand: 1.05 is "5% higher". */
  holds: number;
  insights: Insight[];
  objection?: string;
  onCorrect: Step[];
  wrong: Step[];
  hints?: string[];
  stakes?: number;
}

/** A phrase for one gap of a goal. `says` is what the reader and the others say about it, shown on the screen the moment it is picked. */
export interface Phrase {
  text: string;
  ok?: boolean;
  says: Extract<Step, { t: 'say' }>[];
}

/**
 * Write a goal with gaps in it. Every phrase the player tries is free: the reader says what it would do with it,
 * and the two people beside the page react. Handing in a goal with a wrong phrase costs Credibility once.
 */
export interface Intent {
  t: 'intent';
  who: string;
  prompt: string;
  /** The goal, with one `___` for each gap. */
  goal: string;
  /** Who the goal is for, by cast key: it reads each phrase and takes it literally. */
  reader: string;
  /** The two people who have to agree, by cast key. Their faces follow the phrases. */
  sides: [string, string];
  /** `evidence` is the item that shows why the gap is needed. Each gap has exactly one right phrase. */
  gaps: { label: string; evidence: string; options: Phrase[] }[];
  /** The button that hands the goal in: "Give it to Max". */
  give: string;
  objection?: string;
  onCorrect: Step[];
  wrong: Step[];
  hints?: string[];
  stakes?: number;
}

export interface Case {
  id: string;
  number: number;
  title: string;
  tagline: string;
  /** Character id of the player (used for callouts). */
  player: string;
  /** Character id of the hint giver. */
  sidekick: string;
  /** Which season the case belongs to, and its label on the case select screen (defaults to the number). */
  season: 'A' | 'AI' | 'B' | 'X' | 'C' | 'D';
  label?: string;
  /** The light in the room for this case: a late-night blue, or dusk. Room sets have their own (see `ROOM_MOOD`). */
  mood?: 'night' | 'dusk';
  /** Per-case camera positions that replace a character's default spot. */
  spots?: Record<string, Spot>;
  cast: Record<string, Character>;
  evidence: Record<string, Evidence>;
  startingEvidence: string[];
  /**
   * Once per case, the first time Credibility would reach zero, `steps` play instead of a game over and
   * Credibility comes back to `credibility` bars (default 2, never more than one below full). Remembered in
   * the checkpoint. The Series B finale uses it: Hunch gives Ada's laptop its own battery.
   */
  rescue?: { steps: Step[]; credibility?: number };
  /**
   * An optional pre-read, offered before the case starts on a first play: an evidence id the player also holds
   * all case. Reading it counts as an extra. Nobody reads the pre-read.
   */
  preread?: { evidence: string; minutes: number };
  steps: Step[];
  /**
   * Top-level lines cut from this case since a release: the shape of the script before (`scriptKey`) and the positions
   * they had in it. A game saved before the cut goes on from the same line (`afterCut` in `walk.ts`).
   */
  cut?: { script: string; gone: number[] };
  /**
   * Top-level steps added to this case since a release: the shape of the script before, and the positions they have in
   * it now. A game saved before goes on from the same line (`afterAdded`). It must never have missed anything it needs,
   * so an added step hands over no evidence. With a `cut` as well, the cut was made first.
   */
  added?: { script: string; at: number[] };
  /** The room the case is held in, if not the conference room: "dataroom", "potluckr" or "party". A `scene` step can change it. */
  set?: string;
  /** New Game+ only (see `src/data/plus.ts`): the id of the case this is a harder copy of. */
  plusOf?: string;
  /** Credibility the case starts with. Defaults to 5. */
  maxCredibility?: number;
  /** Played on the Senior difficulty (`src/data/senior.ts`). Set on a copy when a run starts, never in a script. */
  senior?: boolean;
  /** Credibility each hint costs. Defaults to 0. A hint is refused rather than spend the last bar. */
  hintCost?: number;
}

/** A case listed on the case select screen that isn't playable yet. */
export interface UpcomingCase {
  number: number;
  title: string;
  tagline: string;
  /** The season it will join. It is then listed with that season's cases, and an expansion's teaser waits for the main story like its cases do. */
  season?: Case['season'];
}
