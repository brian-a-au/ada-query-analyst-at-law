/** The Monday Slide Review (`src/data/review.ts`): every slide has a fair answer, and an honest one is honest. */
import { describe, expect, it } from 'vitest';
import { aiCast } from '../src/data/cast';
import { deck, DECK_SIZE, remark, REVIEW } from '../src/data/review';
import { slideParts, slideSVG } from '../src/ui/slide';

const honest = REVIEW.filter((s) => !s.answer.length);

describe('the Monday Slide Review', () => {
  it('has slides that can be drawn and answered', () => {
    expect(new Set(REVIEW.map((s) => s.id)).size).toBe(REVIEW.length);
    for (const s of REVIEW) {
      const parts = slideParts(s.slide).map((p) => p.id);
      for (const a of s.answer) expect(parts, `${s.id}: ${a} is not a part of the slide`).toContain(a);
      expect(aiCast[s.who], `${s.id}: nobody called ${s.who}`).toBeDefined();
      expect(s.slide.x.length, s.id).toBe(s.slide.y.length);
      if (s.slide.y2) expect(s.slide.y2.length, s.id).toBe(s.slide.y.length);
      for (const slide of [s.slide, ...(s.fixed ? [s.fixed] : [])]) expect(slideSVG(slide), s.id).not.toMatch(/NaN|undefined|Infinity/);
    }
  });

  it('never cuts an axis or leaves out a label on an honest slide, or on a slide drawn again', () => {
    for (const s of [...honest.map((h) => ({ id: h.id, slide: h.slide })), ...REVIEW.flatMap((r) => (r.fixed ? [{ id: `${r.id} (fixed)`, slide: r.fixed }] : []))]) {
      expect(s.slide.yFrom ?? 0, s.id).toBe(0);
      expect(s.slide.y2From ?? 0, s.id).toBe(0);
      expect(s.slide.arrow, s.id).toBeUndefined();
      if (s.slide.y2) expect(s.slide.yLabel && s.slide.y2Label, s.id).toBeTruthy();
    }
  });

  it('gives the same ten slides for the same day, with a few honest ones', () => {
    expect(deck('2026-12-27').map((s) => s.id)).toEqual(deck('2026-12-27').map((s) => s.id));
    const seen = new Set<string>();
    for (let d = 0; d < 200; d++) {
      const cards = deck(`day ${d}`);
      expect(new Set(cards.map((c) => c.id)).size).toBe(DECK_SIZE);
      const fine = cards.filter((c) => !c.answer.length).length;
      expect(fine).toBeGreaterThanOrEqual(2);
      expect(fine).toBeLessThanOrEqual(4);
      for (const c of cards) seen.add(c.id);
    }
    expect(seen.size).toBe(REVIEW.length);
  });

  it('has somebody to say something about every score', () => {
    for (let n = 0; n <= DECK_SIZE; n++) expect(aiCast[remark(n).who]).toBeDefined();
  });
});
