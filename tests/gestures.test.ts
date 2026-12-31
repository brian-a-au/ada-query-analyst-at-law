import { existsSync } from 'node:fs';
import { join } from 'node:path';
import { describe, expect, it } from 'vitest';
import { CASES } from '../src/data/cases';
import { GESTURES, GESTURE_AGAIN, GESTURE_REST, GESTURE_SEATS, gestureFor, type GestureLog } from '../src/data/gestures';
import { walkSteps } from '../src/engine/walk';

// The art tool is plain JavaScript with no types of its own.
const prompts = ((await import('../tools/art/gestures.mjs' as string)) as { GESTURES: Record<string, Record<string, { into?: string; hit: number; frames: string[] }>> }).GESTURES;
const ART = join(__dirname, '..', 'src/assets/art');
const each = Object.entries(GESTURES).flatMap(([id, list]) => list.map((g) => ({ id, g })));

describe('gestures', () => {
  it('has the same gestures in the game and in the art tool', () => {
    const game = each.map(({ id, g }) => `${id}/${g.name} into ${g.into} hit ${g.hit} of ${g.ms.length}`).sort();
    const tool = Object.entries(prompts).flatMap(([id, list]) => Object.entries(list).map(([name, g]) => `${id}/${name} into ${g.into} hit ${g.hit} of ${g.frames.length}`)).sort();
    expect(game).toEqual(tool);
  });

  it('has a picture for every frame, and for the pose it ends in', () => {
    const bad = each.flatMap(({ id, g }) => [
      ...g.ms.map((_, i) => `gesture/${id}/${g.name}_${i + 1}.webp`),
      ...(g.into ? [`${id}/${g.into}.webp`] : []),
    ]).filter((f) => !existsSync(join(ART, f)));
    expect(bad).toEqual([]);
  });

  it('is over quickly, because the line is already being typed', () => {
    for (const { id, g } of each) expect(g.ms.reduce((a, b) => a + b, 0), `${id}/${g.name}`).toBeLessThanOrEqual(850);
  });

  it('gives one to everybody who argues or presides in a case', () => {
    const bad: string[] = [];
    for (const c of CASES) {
      const said = new Map<string, number>();
      walkSteps(c.steps, (s) => {
        if (s.t !== 'say') return;
        const ch = c.cast[s.who];
        if (ch && GESTURE_SEATS.includes(s.spot ?? c.spots?.[s.who] ?? c.spots?.[ch.id] ?? ch.spot)) said.set(ch.art ?? ch.id, (said.get(ch.art ?? ch.id) ?? 0) + 1);
      });
      // Someone with only a few lines from a seat is passing through.
      for (const [id, n] of said) if (n >= 8 && !GESTURES[id]) bad.push(`${id} has ${n} lines from a seat in ${c.id}`);
    }
    expect(bad).toEqual([]);
  });

  it('takes turns after a callout, and always knocks for a ruling', () => {
    const log: GestureLog = new Map();
    const names = [1, 2, 3, 4].map((line) => {
      const g = gestureFor('ada', 'shout', 'point', line, log)!;
      log.set(`ada/${g.name}`, line);
      return g.name;
    });
    expect(names).toEqual(['slam', 'sweep', 'slam', 'sweep']);
    log.set('skyler/gavel', 9);
    expect(gestureFor('skyler', 'ruling', 'normal', 10, log)?.name).toBe('gavel');
  });

  it('leaves room between two changes of mood', () => {
    const log: GestureLog = new Map([['brad/wide', 10]]);
    expect(gestureFor('brad', 'mood', 'smug', 10 + GESTURE_REST - 1, log)).toBeNull();
    expect(gestureFor('brad', 'mood', 'smug', 10 + GESTURE_REST, log)?.name).toBe('wave');
    expect(gestureFor('brad', 'mood', 'happy', 10 + GESTURE_AGAIN - 1, log)).toBeNull();
    expect(gestureFor('brad', 'mood', 'happy', 10 + GESTURE_AGAIN, log)?.name).toBe('wide');
    expect(gestureFor('brad', 'mood', 'shock', 99, log)).toBeNull();
    expect(gestureFor('sam', 'mood', 'normal', 99, log)).toBeNull();
  });
});
