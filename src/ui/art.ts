import type { Pose, Spot } from '../engine/types';

/**
 * Generated art (see tools/art). Vite bundles every file under src/assets/art
 * and gives each a URL. Anything missing falls back to the SVG drawings, so
 * the game works at every stage of the art pipeline.
 *
 *   src/assets/art/<character>/<pose>.webp        sprite
 *   src/assets/art/<character>/<pose>_talk.webp   optional mouth-open frame
 *   src/assets/art/gesture/<character>/<name>_<n>.webp   the frames of a gesture (src/data/gestures.ts)
 *   src/assets/art/bg/<spot>.webp                 background
 *   src/assets/art/desk/<spot>.webp               desk in front of the sprite
 */
const files = import.meta.glob('../assets/art/**/*.webp', { eager: true, query: '?url', import: 'default' }) as Record<string, string>;

const urls = new Map<string, string>();
for (const [k, v] of Object.entries(files)) urls.set(k.replace('../assets/art/', '').replace(/\.webp$/, ''), v);

export interface SpriteArt {
  still: string;
  talk?: string;
}

/** The sprite for a pose, falling back to the character's normal pose. Null if the character has no art yet. */
export function spriteArt(id: string, pose: Pose): SpriteArt | null {
  const p = urls.has(`${id}/${pose}`) ? pose : urls.has(`${id}/normal`) ? 'normal' : null;
  if (!p) return null;
  return { still: urls.get(`${id}/${p}`)!, talk: urls.get(`${id}/${p}_talk`) };
}

/** A pose only if this exact character has a picture for it: no falling back to its normal pose or a wearer's art. */
export function exactPose(id: string, pose: Pose): SpriteArt | null {
  const still = urls.get(`${id}/${pose}`);
  return still ? { still, talk: urls.get(`${id}/${pose}_talk`) } : null;
}

/** "<character>/<pose>" for a sprite's URL, to look up what is known about that picture (`eyes.json`). */
const keyOf = new Map([...urls].map(([k, u]) => [u, k]));
export const artKey = (url: string) => keyOf.get(url) ?? null;

/** The names of every packed picture in one folder ("bg", "prop", or a character id), for the Gallery. */
export function artIn(dir: string): string[] {
  return [...urls.keys()].filter((k) => k.startsWith(`${dir}/`) && !k.endsWith('_talk')).map((k) => k.slice(dir.length + 1));
}

/** The frames of one gesture, in order. Empty unless every one of them is there. */
export function gestureArt(id: string, name: string, frames: number): string[] {
  const list = Array.from({ length: frames }, (_, i) => urls.get(`gesture/${id}/${name}_${i + 1}`));
  return list.every(Boolean) ? (list as string[]) : [];
}

export const backgroundArt = (spot: Spot | string) => urls.get(`bg/${spot}`) ?? null;
/** Optional key art for the title screen at one stage of the game (see `src/data/titles.ts`). */
export const titleArt = (stage: string) => urls.get(`title/${stage}`) ?? null;
export const deskArt = (spot: Spot | string) => urls.get(`desk/${spot}`) ?? null;
/** A case's cover, on its card and its case file: `src/assets/art/cover/<case id>.webp`. A New Game+ copy has the same one. */
export const coverArt = (id: string) => urls.get(`cover/${id.replace(/\+$/, '')}`) ?? null;
/** One shot of a season's opening or closing scene: `src/assets/art/film/<season>_<open|close><n>.webp`. */
export const filmArt = (shot: string) => urls.get(`film/${shot}`) ?? null;
/** What really happened in a case, shown once it is broken: `src/assets/art/reveal/<case id>.webp`. */
export const revealArt = (id: string) => urls.get(`reveal/${id.replace(/\+$/, '')}`) ?? null;
/** A picture of one piece of evidence, shown in the Evidence Drive: `src/assets/art/prop/<pic>.webp` (see `Evidence.pic`). */
export const propArt = (pic: string) => urls.get(`prop/${pic}`) ?? null;
