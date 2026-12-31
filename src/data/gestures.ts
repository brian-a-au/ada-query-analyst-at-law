import type { Pose, Spot } from '../engine/types';

/**
 * Gestures of the lawyers and the judges: two or three quick frames that end in a pose the person already has. The
 * frames are pictures (`src/assets/art/gesture/<id>/<name>_<n>.webp`), and their prompts are in `tools/art/gestures.mjs`
 * under the same names (a test keeps the two in step). `View.gesture` plays them.
 */
export interface Gesture {
  name: string;
  /**
   * What sets it off: a big callout (`shout`), a ruling from the bench (`ruling`), or the person changing to the pose
   * `into` at the start of a line (`mood`). One that leads into pointing can follow a callout too.
   */
  on: 'shout' | 'ruling' | 'mood';
  /** The pose it leads into. A ruling has none: it ends in whatever pose the line asks for. */
  into?: Pose;
  /** How long each frame is held, in milliseconds. */
  ms: number[];
  /** The frame the gesture is about, from 1: the sound plays with it. */
  hit: number;
  sound?: 'slam' | 'gavel' | 'page';
  /** How far the body dips on that frame, in percent of its height, so that hands meet the desk. Below zero it rises. */
  dip?: number;
}

const BLOW = [110, 260, 130];
const HABIT = [130, 520, 130];
const ONE = [170, 620];

const ADA: Gesture[] = [
  { name: 'slam', on: 'shout', into: 'point', ms: [130, 330, 120], hit: 2, sound: 'slam', dip: 4 },
  { name: 'sweep', on: 'mood', into: 'point', ms: [130, 90, 90], hit: 2 },
  { name: 'papers', on: 'mood', into: 'think', ms: HABIT, hit: 2, sound: 'page' },
];
const BRAD: Gesture[] = [
  { name: 'wide', on: 'mood', into: 'happy', ms: HABIT, hit: 2 },
  { name: 'wave', on: 'mood', into: 'smug', ms: [130, 360, 130], hit: 2 },
  { name: 'collar', on: 'mood', into: 'sweat', ms: HABIT, hit: 2 },
];
const SKYLER: Gesture[] = [
  { name: 'gavel', on: 'ruling', ms: BLOW, hit: 2, sound: 'gavel', dip: 9 },
  { name: 'lean', on: 'mood', into: 'think', ms: HABIT, hit: 2 },
  { name: 'forehead', on: 'mood', into: 'sweat', ms: HABIT, hit: 2 },
];
const one = (name: string, into: Pose, sound?: Gesture['sound'], dip?: number): Gesture[] => [{ name, on: 'mood', into, ms: ONE, hit: 2, sound, dip }];

/** By character id. A costume has its own, or none: the wearer's would change their clothes for half a second. */
export const GESTURES: Record<string, Gesture[]> = {
  ada: ADA,
  ada_c: [{ ...ADA[0]!, ms: [130, 380], dip: 11 }, ...ADA.slice(1)],
  brad: BRAD,
  brad_c: BRAD,
  skyler: SKYLER,
  // The bench of the War Room and the Agent Floor is higher.
  skyler_c: [{ ...SKYLER[0]!, dip: 0 }, ...SKYLER.slice(1)],
  bea: [
    { name: 'finger', on: 'mood', into: 'point', ms: [130, 460], hit: 2 },
    { name: 'page', on: 'mood', into: 'think', ms: HABIT, hit: 2, sound: 'page' },
    { name: 'shut', on: 'mood', into: 'happy', ms: BLOW, hit: 2, sound: 'slam' },
  ],
  observer: [
    { name: 'gavel', on: 'ruling', ms: BLOW, hit: 2, sound: 'gavel', dip: 9 },
    { name: 'scroll', on: 'mood', into: 'think', ms: HABIT, hit: 2 },
    { name: 'earbud', on: 'mood', into: 'smug', ms: HABIT, hit: 2 },
  ],
  hunter14: one('laptop', 'think'),
  hunter_lodge: one('breath', 'normal'),
  hunter13: one('hash', 'think'),
  hunter_mm: one('hat', 'think'),
  marge: one('binder', 'normal', 'slam'),
  marge13: one('brim', 'think'),
  marge_mm: one('spoon', 'think', 'gavel'),
  skyler_lodge: [{ name: 'knock', on: 'ruling', ms: [170, 420], hit: 2, sound: 'gavel' }],
  skyler28: one('paw', 'normal', 'gavel'),
  topher: one('mallet', 'smug'),
  topher13: one('fluff', 'happy'),
  topher_lodge: one('guns', 'smug'),
  topher_mm: one('lens', 'smug'),
  ingrid_c: one('frame', 'smug'),
  ingrid28: one('goggles', 'happy'),
  brad_pod: one('mic', 'smug'),
  lena: one('rustle', 'think', 'page'),
  odalys: one('tape', 'smug', 'page'),
  penny: one('lens', 'normal'),
  hunch_attr: one('badge', 'smug', undefined, -8),
  hunch_2: one('boot', 'happy'),
};

/** The seats a lawyer or a judge speaks from. On the stand, on a call or in a chat nobody gestures. */
export const GESTURE_SEATS: Spot[] = ['defense', 'prosecution', 'judge'];

/** Lines that must pass before the same person gestures again, and before they make the same gesture again. */
export const GESTURE_REST = 5;
export const GESTURE_AGAIN = 22;

/** When each gesture last played in this case, by `<id>/<name>`: the number of the line. */
export type GestureLog = Map<string, number>;

/**
 * The gesture for this moment, or null. A callout and a ruling always get theirs, in turn when there are several; a
 * change of mood gets one only now and then, so that it stays a surprise.
 */
export function gestureFor(id: string, moment: Gesture['on'], pose: Pose, line: number, log: GestureLog): Gesture | null {
  const all = GESTURES[id] ?? [];
  const last = (g: Gesture) => log.get(`${id}/${g.name}`) ?? -Infinity;
  const fits = all.filter((g) => (moment === 'shout' ? g.on === 'shout' || (g.on === 'mood' && g.into === 'point') : g.on === moment && (moment === 'ruling' || g.into === pose)));
  const g = fits.sort((a, b) => last(a) - last(b))[0];
  if (!g) return null;
  if (moment === 'mood' && (line - last(g) < GESTURE_AGAIN || all.some((o) => line - last(o) < GESTURE_REST))) return null;
  return g;
}
