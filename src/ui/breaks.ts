/**
 * How a lie breaks, season by season: the light, the camera, the sound, and what happens to the sentence itself. The
 * statement the witness has just been caught on appears over the desk and comes apart. The case that closes a season does
 * the same thing bigger. The looks are in `style.css` ("a lie breaks"), under `.brk-<season>`.
 *
 * No look flashes more than three times in a second, and with reduced motion nothing moves: the sentence is struck out.
 */
import type { Case } from '../engine/types';
import type { Cue } from './audio';

export interface Break {
  /** What the camera does (`Camera`). */
  camera: 'hit' | 'stutter' | 'dolly' | 'sway' | 'whip' | 'drop';
  sound: Cue;
  /** A word stamped on the sentence, for the seasons whose sentence does not fall apart by itself. */
  stamp?: string;
  /** The room flashes white, as it always has. The other seasons change the light instead. */
  flash?: boolean;
}

export const BREAKS: Record<Case['season'], Break> = {
  // The courtroom: a blow, a white flash, and the sentence cracks in two.
  A: { camera: 'hit', sound: 'breakdown', flash: true },
  // The machine: the picture splits into its colours and the sentence loses its lines.
  AI: { camera: 'stutter', sound: 'breakAI' },
  // The audit: everything goes cold and quiet, and somebody restates the sentence.
  B: { camera: 'dolly', sound: 'breakB', stamp: 'Restated' },
  // An old film: the light goes amber, the camera sways, and the sentence burns up.
  X: { camera: 'sway', sound: 'breakX' },
  // The War Room: a whip of the camera, and the sentence flips over like the sign on the wall.
  C: { camera: 'whip', sound: 'breakC', stamp: '0' },
  // The agents' floor: the lights go out, and come back without the sentence.
  D: { camera: 'drop', sound: 'breakD' },
};
