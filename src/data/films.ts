import type { Case } from '../engine/types';

/**
 * The short scenes that open and close a season: painted shots (`src/assets/art/film/<season>_<open|close><n>.webp`,
 * prompts in `tools/art/films.mjs`) with a slow camera, one caption each and their own music (`tools/audio/films.mjs`).
 * An opening leads into the season's title card, which lands on the music's big hit (`hit`, in seconds). A closing plays
 * after the season's last verdict. Each plays once; the Gallery plays it again.
 */
export interface Shot {
  caption: string;
  /** The camera: `in` and `out` move towards the focus and away from it, `left` and `right` glide past it. */
  move: 'in' | 'out' | 'left' | 'right';
  /** What to keep in view, in percent of the picture: a phone shows only a slice around it. */
  focus: [number, number];
  /** Where a phone's slice travels to, when a shot has two people far apart. On a wide screen it changes nothing. */
  to?: number;
}
export interface Film { shots: Shot[]; music: string; hit: number }

export const FILMS: Record<Case['season'], { open: Film; close: Film }> = {
  A: {
    open: { music: 'A', hit: 16, shots: [
      { caption: 'Monday. A number went down.', move: 'in', focus: [53, 45] },
      { caption: 'By 9:05, somebody was guilty.', move: 'right', focus: [100, 45], to: 0 },
      { caption: 'By 9:06, somebody asked to see the data.', move: 'in', focus: [50, 40] },
    ] },
    close: { music: 'close', hit: 15, shots: [
      { caption: 'Eight numbers were innocent. The mug went to the CEO.', move: 'in', focus: [54, 50] },
      { caption: 'Ada went home on time. Hunch did not go home. Hunch had plans.', move: 'out', focus: [38, 50], to: 75 },
    ] },
  },
  AI: {
    open: { music: 'AI', hit: 14, shots: [
      { caption: 'Hunch got a promotion.', move: 'in', focus: [24, 45], to: 79 },
      { caption: 'It answered everything. Quickly.', move: 'left', focus: [35, 45], to: 100 },
      { caption: 'Ada read the answers. Slowly.', move: 'in', focus: [53, 45] },
    ] },
    close: { music: 'close', hit: 15, shots: [
      { caption: 'One word, one definition. It took all of them to write it down.', move: 'right', focus: [13, 50], to: 75 },
      { caption: 'Hunch kept the mug. It says it won it.', move: 'in', focus: [53, 50] },
    ] },
  },
  B: {
    open: { music: 'B', hit: 15, shots: [
      { caption: 'The investors came to check the numbers.', move: 'in', focus: [50, 40] },
      { caption: 'All of the numbers.', move: 'left', focus: [31, 45], to: 72 },
      { caption: 'So Ada checked them first.', move: 'out', focus: [50, 50] },
    ] },
    close: { music: 'close', hit: 15, shots: [
      { caption: 'Every number was smaller, and every number was true.', move: 'in', focus: [19, 50], to: 76 },
      { caption: 'The round closed. The mug is in the front row.', move: 'in', focus: [5, 55], to: 60 },
    ] },
  },
  X: {
    open: { music: 'X', hit: 13, shots: [
      { caption: 'At the closing party, somebody asked where it all began.', move: 'in', focus: [21, 45], to: 82 },
      { caption: 'Potluckr, 2013. A lot of casserole and one bookkeeper.', move: 'right', focus: [31, 45], to: 73 },
      { caption: 'And one duck.', move: 'in', focus: [38, 40], to: 62 },
    ] },
    close: { music: 'close', hit: 15, shots: [
      { caption: 'He took the duck. Everybody assumed that he had asked.', move: 'out', focus: [53, 45] },
      { caption: 'Thirteen years later, the duck still has not said a word.', move: 'left', focus: [28, 50], to: 88 },
    ] },
  },
  C: {
    open: { music: 'C', hit: 16.5, shots: [
      { caption: '2028. Something went wrong, so everybody blamed the same suspect.', move: 'in', focus: [21, 45], to: 82 },
      { caption: 'It could not defend itself. It is a model.', move: 'in', focus: [50, 45] },
      { caption: 'So Ada took the case, and Hunter took three days a week.', move: 'out', focus: [50, 45] },
    ] },
    close: { music: 'close', hit: 15, shots: [
      { caption: 'Not guilty, eight times. It got a hat.', move: 'in', focus: [47, 50] },
      { caption: 'Hunter kept the fern.', move: 'out', focus: [45, 45], to: 72 },
    ] },
  },
  D: {
    open: { music: 'D', hit: 16, shots: [
      { caption: '2029. The company put its definitions into storage.', move: 'left', focus: [50, 45] },
      { caption: 'The agents took it from there.', move: 'out', focus: [31, 45], to: 59 },
      { caption: 'They knew everything. Nobody had told them what it meant.', move: 'in', focus: [50, 45] },
    ] },
    close: { music: 'close', hit: 15, shots: [
      { caption: 'The lights came back on, one rack at a time.', move: 'in', focus: [65, 45], to: 80 },
      { caption: 'Fourteen. Somebody went and looked.', move: 'right', focus: [19, 50], to: 78 },
    ] },
  },
};

/** Before a caption is read, and after it, in milliseconds. */
export const CAPTION_IN = 450;
export const CAPTION_OUT = 350;

/**
 * How long each picture stays, in milliseconds. Together they always last until the hit in the music. A caption that
 * takes longer to say gets more of it, and what is left over is shared out evenly.
 */
export function shotTimes(hit: number, said: number[]): number[] {
  const need = said.map((s) => (s ? CAPTION_IN + s * 1000 + CAPTION_OUT : 0));
  const total = hit * 1000;
  const spare = total - need.reduce((a, b) => a + b, 0);
  return spare < 0 ? need.map((n) => (total * n) / (total - spare)) : need.map((n) => n + spare / said.length);
}

/** One line under each season's name on its title card. */
export const SEASON_LINES: Record<Case['season'], string> = {
  A: 'Colleagues blame colleagues. The numbers are innocent.',
  AI: 'Hunch is promoted to AI Analyst. Then it takes the stand.',
  B: 'The investors audit every number. One dollar, from a promise to cash in the bank.',
  X: 'Potluckr, 2013 to 2014. Four stories, told at the closing party.',
  C: 'Everyone blames attribution. The model is innocent.',
  D: 'The agents know everything. Nobody told them.',
};
