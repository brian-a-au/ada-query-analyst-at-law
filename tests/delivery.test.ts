/** How a line is spoken: pauses at the ends of sentences, and shouted words (`src/ui/delivery.ts`). */
import { describe, expect, it } from 'vitest';
import { CASES } from '../src/data/cases';
import { walkSteps } from '../src/engine/walk';
import { breath, pieces } from '../src/ui/delivery';

const after = (text: string, part: string) => breath(text, text.indexOf(part) + part.length);
const loud = (text: string) => pieces(text).filter((p) => p.loud).map((p) => p.text);

describe('how a line is spoken', () => {
  it('breathes at the end of a sentence, less at a comma, and long at an ellipsis', () => {
    expect(after('It moved. Twice.', 'moved.')).toBe(12);
    expect(after('Well, no.', 'Well,')).toBe(5);
    expect(after('So... no.', 'So.')).toBe(8);
    expect(after('So... no.', 'So...')).toBe(8);
    expect(after('He said "no." Then he left.', 'no."')).toBe(12);
    expect(after('He said "no." Then he left.', 'no.')).toBe(1);
  });

  it('does not stop inside a number, a name, a time or a file', () => {
    for (const [text, part] of [['It is 3.1%.', '3.'], ['Ms. Query, please.', 'Ms.'], ['At 9:05 a.m. on Monday.', 'a.m.'], ['A. Query signed it.', 'A.'], ['Open pipeline.py now.', 'pipeline.'], ['At 3:02 it ran.', '3:']] as const)
      expect(after(text, part), text).toBe(1);
  });

  it('never waits after the last character', () => {
    expect(breath('Done.', 5)).toBe(1);
  });

  it('finds the words that are shouted, and leaves names, quotes and code alone', () => {
    expect(loud('Then who took the REVENUE?!')).toEqual(['REVENUE']);
    expect(loud('This tribunal finds Ada Query... NOT GUILTY!')).toEqual(['NOT', 'GUILTY']);
    expect(loud('New ARR is up, says the CEO.')).toEqual([]);
    expect(loud('The sign says "READERS WAIT UNTIL 3:30."')).toEqual([]);
    expect(loud('Open FINAL_v7_REAL_USE_THIS.xlsx and the README.')).toEqual([]);
    expect(loud('They used HUSTLE100.')).toEqual([]);
    expect(loud('It is marked TRIED HERE in the drive.')).toEqual([]);
    expect(loud('(DUCK RACE CANCELLED. Ice.)')).toEqual([]);
    expect(loud('(whispers) Could you? (louder) I AM DEAD.')).toEqual(['I', 'AM', 'DEAD']);
  });

  it('puts every line of the game back together exactly', () => {
    const bad: string[] = [];
    for (const c of CASES)
      walkSteps(c.steps, (s) => {
        if (s.t === 'say' && pieces(s.text).map((p) => p.text).join('') !== s.text) bad.push(s.text);
      });
    expect(bad).toEqual([]);
  });
});
