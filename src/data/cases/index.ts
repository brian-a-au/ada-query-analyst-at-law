import type { Case, UpcomingCase } from '../../engine/types';
import { case1 } from './case1';
import { case2 } from './case2';
import { case3 } from './case3';
import { case4 } from './case4';
import { case5 } from './case5';
import { case6 } from './case6';
import { case7 } from './case7';
import { case8 } from './case8';
import { ai1 } from './ai1';
import { ai2 } from './ai2';
import { ai3 } from './ai3';
import { ai4 } from './ai4';
import { b1 } from './b1';
import { b2 } from './b2';
import { b3 } from './b3';
import { b4 } from './b4';
import { b5 } from './b5';
import { b6 } from './b6';
import { b7 } from './b7';
import { b8 } from './b8';
import { pre0 } from './pre0';
import { pre1 } from './pre1';
import { pre2 } from './pre2';
import { case0 } from './case0';
import { c1 } from './c1';
import { c2 } from './c2';
import { c3 } from './c3';
import { c4 } from './c4';
import { c5 } from './c5';
import { c6 } from './c6';
import { c7 } from './c7';
import { c8 } from './c8';
import { d1 } from './d1';
import { d2 } from './d2';
import { d3 } from './d3';
import { d4 } from './d4';
import { plusCase } from '../plus';

export { PLUS_INTRO } from '../plus';

/**
 * The main story: Series A, then Series AI, then Series B, then Pre-Seed (told at the closing party), in order.
 * Closing all of these is what "the game is finished" means: New Game+, the Gallery, the ending on the title screen
 * and Case 0's retro count these and nothing else, so an expansion never takes back what a player has earned.
 */
export const MAIN_CASES: Case[] = [case1, case2, case3, case4, case5, case6, case7, case8, ai1, ai2, ai3, ai4, b1, b2, b3, b4, b5, b6, b7, b8, pre0, pre1, pre2, case0];

/** Case 0, the main story's ending. Closing it puts the duck on the title logo, whatever is registered after it. */
export const ENDING_ID = 'number-only-up';

/**
 * An expansion: a season added after the main story. It opens when the main story is closed, its cases open in
 * order, and its last verdict is its own ending. It never changes what "finished" means, and one expansion never
 * waits for another. `name` is the short name used in counts ("Series C 3/8").
 */
export interface Expansion {
  season: Case['season'];
  name: string;
  cases: Case[];
  /**
   * A sign that hangs on the title screen once the expansion's last case is closed, and counts the days since:
   * its words, before the number.
   */
  sign?: string;
}

/**
 * Every expansion, in the order they are listed. To add one: give it a season in `Case['season']` (the build
 * then asks for its line in each per-season table), write its cases, and add an entry here. Nothing else decides
 * what an expansion is: `src/engine/progress.ts` works everything out from this list.
 *
 * Series C is set in 2028: eight cases, and a sign that hangs on the title screen once the last one is closed.
 * Series D is set in 2029: four cases, a sign of its own, and no need to have played Series C.
 */
export const EXPANSIONS: Expansion[] = [
  { season: 'C', name: 'Series C', cases: [c1, c2, c3, c4, c5, c6, c7, c8], sign: 'DAYS SINCE SOMEONE BLAMED ATTRIBUTION' },
  { season: 'D', name: 'Series D', cases: [d1, d2, d3, d4], sign: 'DAYS SINCE SOMEONE REPLACED THE DATA TEAM' },
];

/** Every case: the main story, then each expansion. */
export const CASES: Case[] = [...MAIN_CASES, ...EXPANSIONS.flatMap((e) => e.cases)];

/**
 * New Game+: a harder copy of every case, opened once the main story is finished. Built in `../plus.ts`.
 * The copies of the main story count themselves ("case study 3 of 24"); an expansion's copies count their own season.
 */
export const PLUS_CASES: Case[] = [MAIN_CASES, ...EXPANSIONS.map((e) => e.cases)].flatMap((list) => list.map((c, i) => plusCase(c, i, list.length))).filter((c): c is Case => !!c);
export const PLUS_TITLE = 'New Game+ · The Case Studies';

/** Shown on the case select screen as "Coming soon", with their season. Take a case out of here when it is registered. */
export const UPCOMING: UpcomingCase[] = [];

export const SEASONS = {
  A: 'Series A · Guilty Until Proven Significant',
  AI: 'Series AI · Presumed Accurate',
  B: 'Series B · Generally Accepted Accusations',
  // The round before Series A: Potluckr, 2013 to 2014, four cases. The pun is on the wall counter, which counted everyone.
  X: 'Pre-Seed · Beyond a Reasonable Count',
  // The expansion: Synergyly, 2028. Everyone blames attribution; it is never the model.
  C: 'Series C · The Model Did Nothing Wrong',
  // The second expansion: Synergyly, 2029. The agents do the work, and nobody told them what the words mean.
  D: 'Series D · Contempt of Context',
} as const;
