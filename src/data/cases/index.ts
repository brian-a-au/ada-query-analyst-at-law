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
import { plusCase } from '../plus';

export { PLUS_INTRO } from '../plus';

/** Series A, then Series AI, then Series B, then Pre-Seed (told at the closing party), in order. Each case unlocks when the previous one is closed. */
export const CASES: Case[] = [case1, case2, case3, case4, case5, case6, case7, case8, ai1, ai2, ai3, ai4, b1, b2, b3, b4, b5, b6, b7, b8, pre0, pre1, pre2, case0];

/** New Game+: a harder copy of every case, opened once all of them are closed. Built in `../plus.ts`. */
export const PLUS_CASES: Case[] = CASES.map((c, i) => plusCase(c, i, CASES.length)).filter((c): c is Case => !!c);
export const PLUS_TITLE = 'New Game+ · The Case Studies';

/** Shown on the case select screen as "Coming soon". */
export const UPCOMING: UpcomingCase[] = [];

export const SEASONS = {
  A: 'Series A · Guilty Until Proven Significant',
  AI: 'Series AI · Presumed Accurate',
  B: 'Series B · Generally Accepted Accusations',
  // The round before Series A: Potluckr, 2013 to 2014, four cases. The pun is on the wall counter, which counted everyone.
  X: 'Pre-Seed · Beyond a Reasonable Count',
} as const;
