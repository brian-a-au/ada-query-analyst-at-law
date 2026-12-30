/** Documents drawn as what they are (`src/ui/paper.ts`): nothing in the text may get lost on the way. */
import { describe, expect, it } from 'vitest';
import { CASES, PLUS_CASES } from '../src/data/cases';
import type { Evidence } from '../src/engine/types';
import { paperHTML, paperOf } from '../src/ui/paper';

const all = [...CASES, ...PLUS_CASES].flatMap((c) => Object.values(c.evidence).map((ev) => [c.id, ev] as [string, Evidence]));
const NUMBER = /\d[\d,.:]*/g;
/** What a reader sees: no tags, no avatar letters, and no difference in how things are spaced. */
const words = (html: string) =>
  html
    .replace(/<span class="av"[^>]*>.*?<\/span>/g, '')
    .replace(/<\/?[bi]>/g, '')
    .replace(/<[^>]*>/g, ' ')
    .replace(/&#(\d+);/g, (_, n: string) => String.fromCharCode(Number(n)));
// A thread writes the name before the time, and a colon after a name goes. Dotted lines are drawn.
const bag = (s: string) => s.replace(/\.{3,}/g, ' ').split(/[\s:,]+/).filter(Boolean).sort().join(' ');

describe('documents', () => {
  it('keep every word of the evidence', () => {
    const lost = all.filter(([, ev]) => bag(words(paperHTML(paperOf(ev), ev.detail))) !== bag(ev.detail)).map(([c, ev]) => `${c} ${ev.id} (${paperOf(ev)})\n${bag(words(paperHTML(paperOf(ev), ev.detail)))}\n${bag(ev.detail)}`);
    expect(lost).toEqual([]);
  });

  it('keep every number of a Reconcile in one piece', () => {
    const bad: string[] = [];
    for (const [c, ev] of all) {
      const seen: string[] = [];
      paperHTML(paperOf(ev), ev.detail, (t) => (seen.push(...(t.match(NUMBER) ?? [])), t));
      const listed = [...ev.detail.matchAll(/^\s*(\d{1,2})\.\s/gm)].map((m) => `${m[1]}.`);
      const want = (ev.detail.match(NUMBER) ?? []).filter((n) => !listed.includes(n));
      const got = new Set(seen);
      for (const n of want) if (!got.has(n)) bad.push(`${c} ${ev.id}: ${n}`);
    }
    expect(bad).toEqual([]);
  });

  it('are drawn as something more than a report when the name says so', () => {
    expect(paperOf({ name: "Chip's Slack Message", detail: '#sales-wins\n' })).toBe('chat');
    expect(paperOf({ name: 'Monday Email', detail: 'From: a\nSubject: b\n' })).toBe('mail');
    expect(paperOf({ name: 'Billing Report', detail: 'x', paper: 'bill' })).toBe('bill');
  });
});
