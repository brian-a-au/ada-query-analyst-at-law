/**
 * Art that is still to be made. A case can be written before its pictures exist: people are drawn from their
 * `look`, costumes fall back to the wearer, rooms are drawn in SVG and evidence has no picture. These tests make
 * sure each of those has a prompt waiting in `tools/art/config.mjs`, under the name the game will look for, and
 * that a background's sight gags are where a character never covers them.
 */
import { existsSync, readdirSync } from 'node:fs';
import { join as joinPath } from 'node:path';
import sharp from 'sharp';
import { describe, expect, it } from 'vitest';
import { CASES, PLUS_CASES } from '../src/data/cases';
import { cast as CAST } from '../src/data/cast';
import { FILMS } from '../src/data/films';
import { TITLE_CAST_NEXT } from '../src/data/titles';
import type { Character, Spot, Statement } from '../src/engine/types';
import { peopleIn, walkSteps } from '../src/engine/walk';
import { ROOM_BASE, ROOM_SEATS, ROOM_SVG, ROOM_WHOLE } from '../src/ui/scenes';

interface Box { name: string; x: number; y: number; w: number; h: number }
interface ArtConfig {
  CHARACTERS: Record<string, string>;
  PERSONAS: Record<string, { from?: string }>;
  POSE_SETS: Record<string, string[]>;
  SCENES: Record<string, string>;
  DESKS: Record<string, string>;
  PROPS: Record<string, string>;
  GAGS: Record<string, Box[]>;
  COVERS: Record<string, { who: string[]; prompt: string }>;
  GAG_ZONE: { left: [number, number]; right: [number, number]; y: [number, number] };
}
// The art tool is plain JavaScript with no types of its own.
const art = (await import('../tools/art/config.mjs' as string)) as ArtConfig;

const { FILM } = (await import('../tools/art/films.mjs' as string)) as { FILM: Record<string, { who: string[]; prompt: string }> };

const { REVEALS } = (await import('../tools/art/reveals.mjs' as string)) as { REVEALS: Record<string, { who: string[]; prompt: string }> };

const ART = joinPath(__dirname, '..', 'src/assets/art');
const packed = (...parts: string[]) => existsSync(joinPath(ART, ...parts));
const hasPrompt = (id: string) => id in art.CHARACTERS || id in art.PERSONAS;

describe('art prompts', () => {
  it('has art or a prompt for everyone who appears in a case', () => {
    const bad = new Set<string>();
    for (const c of CASES)
      for (const ch of Object.values(c.cast)) {
        if (!peopleIn(c).has(ch.id)) continue;
        const id = ch.art ?? ch.id;
        if (!packed(id) && !hasPrompt(id)) bad.add(`${id} (${c.id})`);
      }
    expect([...bad]).toEqual([]);
  });

  it('edits each costume from someone who has a prompt or a reference', () => {
    const bad = Object.entries(art.PERSONAS).filter(([, p]) => p.from && !hasPrompt(p.from)).map(([id, p]) => `${id}: from "${p.from}"`);
    expect(bad).toEqual([]);
  });

  it('draws the poses cast.ts says a character has, no more and no fewer', () => {
    const bad: string[] = [];
    for (const ch of Object.values(CAST) as Character[]) {
      const id = ch.art ?? ch.id;
      const set = art.POSE_SETS[id];
      // A character whose art is still to be made is held to the poses it will get, so no line asks for another.
      if (set && !packed(id) && !ch.poses) bad.push(`${ch.id}: POSE_SETS limits its poses, so cast.ts must list them in \`poses\``);
      if (ch.poses && hasPrompt(id) && !packed(id)) {
        if (!set) bad.push(`${ch.id}: cast.ts limits its poses, so POSE_SETS must list them`);
        else if ([...set].sort().join() !== [...ch.poses].sort().join()) bad.push(`${ch.id}: cast.ts has ${ch.poses.join(', ')}; POSE_SETS has ${set.join(', ')}`);
      }
    }
    expect(bad, bad.join('\n')).toEqual([]);
  });

  it('asks for no pose that no line uses', () => {
    // Every pose is a picture and a talking frame to pay for, so a pose still to be made must be one a script shows.
    const used = new Set<string>();
    const visit = (c: (typeof CASES)[number], node: unknown): void => {
      if (Array.isArray(node)) return node.forEach((n) => visit(c, n));
      if (!node || typeof node !== 'object') return;
      const { who, pose } = node as { who?: unknown; pose?: unknown };
      if (typeof who === 'string' && typeof pose === 'string' && c.cast[who]) {
        used.add(`${c.cast[who]!.id}/${pose}`);
        // A copy of someone (Hunchlet #212) is drawn from their pictures.
        if (c.cast[who]!.art) used.add(`${c.cast[who]!.art}/${pose}`);
      }
      for (const v of Object.values(node)) if (v && typeof v === 'object') visit(c, v);
    };
    for (const c of CASES) visit(c, c.steps);
    for (const line of Object.values(TITLE_CAST_NEXT)) for (const m of line ?? []) used.add(`${m.who}/${m.pose}`);
    const bad: string[] = [];
    for (const ch of Object.values(CAST) as Character[]) if (ch.poses && !packed(ch.art ?? ch.id)) for (const pose of ch.poses) if (!used.has(`${ch.id}/${pose}`)) bad.push(`${ch.id}: no line uses "${pose}"`);
    expect(bad, bad.join('\n')).toEqual([]);
  });

  it('has a picture or a prompt for every room a case is held in or visits', () => {
    // Slack is drawn by the page, and the co-counsel sits in front of the defence's wall.
    const never: Spot[] = ['slack', 'cocounsel'];
    const bad = new Set<string>();
    const need = (name: string, where: string) => {
      if (!packed('bg', `${name}.webp`) && !(name in art.SCENES)) bad.add(`${name} (${where})`);
    };
    for (const c of CASES) {
      const sets = new Set<string>(c.set ? [c.set] : []);
      const spots = new Set<Spot>();
      walkSteps(c.steps, (s) => {
        if (s.t === 'scene') {
          if (s.set) sets.add(s.set);
          spots.add(s.spot);
        }
        if (s.t === 'investigate') for (const pl of s.places) spots.add(pl.spot);
      });
      for (const id of peopleIn(c)) if (c.cast[id]) spots.add(c.spots?.[id] ?? c.cast[id]!.spot);
      // A set with one picture of the whole room needs nothing more. A set that is drawn until it has pictures needs one per seat.
      for (const set of sets) if (!(set in ROOM_WHOLE) && (set in ROOM_SVG || ROOM_BASE[set])) for (const seat of ROOM_SEATS) need(`${set}_${seat}`, c.id);
      for (const spot of spots) if (!ROOM_SEATS.includes(spot) && !never.includes(spot)) need(spot, c.id);
    }
    expect([...bad]).toEqual([]);
  });

  it('has a picture or a prompt for every evidence picture a case names', () => {
    const bad = new Set<string>();
    for (const c of CASES) for (const ev of Object.values(c.evidence)) if (ev.pic && !packed('prop', `${ev.pic}.webp`) && !(ev.pic in art.PROPS)) bad.add(`${ev.pic} (${c.id})`);
    expect([...bad]).toEqual([]);
  });
});

describe('sight gags in a background', () => {
  const { left, right, y } = art.GAG_ZONE;
  const side = (b: Box) => (b.x >= left[0] && b.x + b.w <= left[1] ? 'left' : b.x >= right[0] && b.x + b.w <= right[1] ? 'right' : null);

  it('lists the gags of every seat in a room that is still to be painted', () => {
    const sets = [...new Set([...Object.keys(ROOM_SVG), ...Object.keys(ROOM_BASE)])];
    const missing = sets.flatMap((set) => ROOM_SEATS.filter((seat) => seat !== 'overview').map((seat) => `${set}_${seat}`)).filter((k) => !art.GAGS[k]);
    expect(missing).toEqual([]);
  });

  it('keeps every gag to the left or the right of the wall, above the desk', () => {
    const bad: string[] = [];
    for (const [key, boxes] of Object.entries(art.GAGS))
      for (const b of boxes) {
        if (!side(b)) bad.push(`${key}: "${b.name}" (${b.x} to ${b.x + b.w}) is not inside ${left.join('–')} or ${right.join('–')} of the width`);
        if (b.y < y[0] || b.y + b.h > y[1]) bad.push(`${key}: "${b.name}" (${b.y} to ${b.y + b.h}) is not inside ${y.join('–')} of the height`);
      }
    expect(bad, bad.join('\n')).toEqual([]);
  });

  it('says so in the prompt', () => {
    const bad: string[] = [];
    for (const [key, boxes] of Object.entries(art.GAGS)) {
      const prompt = art.SCENES[key];
      if (!prompt) {
        bad.push(`${key}: no prompt in SCENES`);
        continue;
      }
      for (const b of boxes) if (side(b) && !prompt.includes(`${side(b)} quarter of the wall`)) bad.push(`${key}: the prompt does not put "${b.name}" on the ${side(b)} quarter of the wall`);
      if (!prompt.includes('is plain empty wall')) bad.push(`${key}: the prompt does not keep the middle of the wall plain`);
    }
    expect(bad, bad.join('\n')).toEqual([]);
  });

  it('has a cover, or a prompt for one, for every case', () => {
    const packed = (path: string) => existsSync(joinPath(__dirname, '../src/assets/art', `${path}.webp`));
    const bad: string[] = [];
    for (const c of CASES) {
      const cover = art.COVERS[c.id];
      if (!packed(`cover/${c.id}`) && !cover) bad.push(`${c.id}: no picture and no prompt`);
      for (const who of cover?.who ?? []) if (!packed(who)) bad.push(`${c.id}: the cover asks for ${who}, which is not a picture`);
    }
    for (const id of Object.keys(art.COVERS)) if (!CASES.some((c) => c.id === id)) bad.push(`${id}: a cover for no case`);
    expect(bad, bad.join('\n')).toEqual([]);
  });

  it('has a picture, a prompt and music for every shot of every season scene', () => {
    const bad: string[] = [];
    const shots = new Set<string>();
    for (const [season, films] of Object.entries(FILMS))
      for (const [which, film] of Object.entries(films)) {
        if (!existsSync(joinPath(ART, '../audio/film', `${film.music}.mp3`))) bad.push(`${season} ${which}: no music "${film.music}"`);
        film.shots.forEach((shot, i) => {
          const id = `${season}_${which}${i + 1}`;
          shots.add(id);
          if (!packed('film', `${id}.webp`)) bad.push(`${id}: no picture`);
          if (!FILM[id]) bad.push(`${id}: no prompt`);
          for (const who of FILM[id]?.who ?? []) if (!packed(`${who}.webp`)) bad.push(`${id}: asks for ${who}, which is not a picture`);
          if (shot.caption.length > 70) bad.push(`${id}: the caption is too long to read in one shot`);
        });
      }
    for (const id of Object.keys(FILM)) if (!shots.has(id)) bad.push(`${id}: a shot in no scene`);
    expect(bad, bad.join('\n')).toEqual([]);
  });

  it('has a picture of what really happened in every case, shown only after a right answer', () => {
    const bad: string[] = [];
    const shown = new Map<string, string>();
    for (const c of CASES) {
      walkSteps(c.steps, (s) => {
        if (s.t !== 'picture') return;
        // A case that can be broken in two ways has it on both, the same (`tests/playthrough.test.ts` checks that only one plays).
        if (shown.has(c.id) && shown.get(c.id) !== JSON.stringify(s)) bad.push(`${c.id}: two different pictures`);
        shown.set(c.id, JSON.stringify(s));
        if (!packed('reveal', `${c.id}.webp`)) bad.push(`${c.id}: no picture`);
        if (!REVEALS[c.id]) bad.push(`${c.id}: no prompt`);
        for (const who of REVEALS[c.id]?.who ?? []) if (!packed(`${who}.webp`)) bad.push(`${c.id}: asks for ${who}, which is not a picture`);
        if (s.caption.length > 70) bad.push(`${c.id}: the caption is too long`);
        if (s.alt.length < 60) bad.push(`${c.id}: the description does not say what is in the picture`);
        for (const at of [s.focus, s.to ?? s.focus]) if (at < 0 || at > 100) bad.push(`${c.id}: the focus is outside the picture`);
      });
      // It gives the answer away, so it never stands on its own in the script.
      if (c.steps.some((s) => s.t === 'picture')) bad.push(`${c.id}: the picture belongs in the onCorrect that breaks the case`);
      if (!shown.has(c.id)) bad.push(`${c.id}: shows no picture of what really happened`);
    }
    for (const id of Object.keys(REVEALS)) if (!shown.has(id)) bad.push(`${id}: a reveal no case shows`);
    expect(bad, bad.join('\n')).toEqual([]);
  });

  // Without its own picture a breakdown falls back to the shock pose, which the witness has often worn already.
  it('gives every witness whose lie breaks a face for it', () => {
    const bad = new Set<string>();
    for (const c of [...CASES, ...PLUS_CASES]) {
      walkSteps(c.steps, (s) => {
        if (s.t !== 'cross' || s.practice) return;
        const check = (st: Statement) => {
          const who = c.cast[st.who ?? s.witness]!;
          const id = who.art ?? who.id;
          // The rubber duck has one picture, and one expression.
          if (st.contradiction && id !== 'duck' && !existsSync(joinPath(__dirname, '../src/assets/art', id, 'broken.webp'))) bad.add(`${c.id}: ${id}`);
          if (st.adds) check(st.adds);
        };
        s.statements.forEach(check);
      });
    }
    expect([...bad]).toEqual([]);
  });
});

describe('desks', () => {
  // A phone shows the whole height of the desk and about the middle half of its width.
  it('hides whoever sits behind it, down to the bottom of the picture', async () => {
    const dir = joinPath(import.meta.dirname, '../src/assets/art/desk');
    const gaps: string[] = [];
    for (const f of readdirSync(dir)) {
      const { data, info: { width: w, height: h } } = await sharp(joinPath(dir, f)).ensureAlpha().raw().toBuffer({ resolveWithObject: true });
      const closed = (y: number) => {
        let shut = 0, all = 0;
        for (let x = Math.round(w * 0.22); x < w * 0.78; x += 4, all++) if (data[(y * w + x) * 4 + 3]! > 200) shut++;
        return shut / all > 0.98;
      };
      let top = 0;
      while (top < h && !closed(top)) top++;
      let open = 0;
      // The last few rows are the soft edge of the cut-out.
      for (let y = top; y < h - 10; y++) if (!closed(y)) open++;
      if (top === h || open) gaps.push(`${f}: ${open} rows are see-through under the table top (see tools/art/fronts.mjs)`);
    }
    expect(gaps).toEqual([]);
  });
});
