import { describe, expect, it } from 'vitest';
import { case1 } from '../src/data/cases/case1';
import type { Case, Character } from '../src/engine/types';
import { answerKey, extrasOf, joinRows, pollCounts, shoutKey, shoutSlug, shoutsOf, SHOUTS, walkSteps } from '../src/engine/walk';

describe('pollCounts', () => {
  const suspects = ['Butler', 'Cook'];

  it('agrees with the screen when everyone votes once', () => {
    const r = pollCounts({ suspects, ballots: [['9:00', 'ann', 'Butler'], ['9:01', 'bo', 'Cook'], ['9:02', 'cy', 'Butler']] });
    expect(r.shown).toEqual({ Butler: 2, Cook: 1 });
    expect(r.fair).toEqual(r.shown);
    expect(r.wrong).toEqual([]);
    expect(r.fairTotal).toBe(3);
  });

  it('keeps only the last row of a voter who changed their mind', () => {
    const r = pollCounts({ suspects, ballots: [['9:00', 'ann', 'Butler'], ['9:01', 'bo', 'Cook'], ['9:05', 'ann', 'Cook']] });
    expect(r.shown).toEqual({ Butler: 1, Cook: 2 });
    expect(r.fair).toEqual({ Butler: 0, Cook: 2 });
    expect(r.shownTotal).toBe(3);
    expect(r.fairTotal).toBe(2);
    expect(r.wrong).toEqual(['Butler', 'total']);
  });

  it('flags only the total when a voter repeats the same choice', () => {
    const r = pollCounts({ suspects, ballots: [['9:00', 'ann', 'Cook'], ['9:01', 'ann', 'Cook']] });
    expect(r.wrong).toEqual(['Cook', 'total']);
  });
});

describe('joinRows', () => {
  const contracts = { head: ['contract', 'customer'], rows: [['C1', 'Larkspur'], ['C2', 'Larkspur'], ['C3', 'Halden']] };
  const invoices = { head: ['for contract', 'customer', 'amount'], rows: [['C1', 'Larkspur', '100'], ['C2', 'Larkspur', '50'], ['C3', 'Halden', '70']] };

  it('gives one row per left row on a one-to-one key', () => {
    const r = joinRows(contracts, invoices, 'contract', 'for contract');
    expect(r.rows).toHaveLength(3);
    expect(r.rows.some((x) => x.dup)).toBe(false);
    expect(r.unmatched).toBe(0);
    expect(r.head).toEqual(['contract', 'customer', 'customer', 'amount']);
  });

  it('repeats rows on a key that is not unique', () => {
    const r = joinRows(contracts, invoices, 'customer', 'customer');
    expect(r.rows).toHaveLength(5);
    expect(r.rows.filter((x) => x.dup)).toHaveLength(4);
  });

  it('counts left rows with no match', () => {
    const r = joinRows(contracts, { head: ['for contract'], rows: [['C1']] }, 'contract', 'for contract');
    expect(r.unmatched).toBe(2);
  });

  it('matches nothing on a column that does not exist', () => {
    const r = joinRows(contracts, invoices, 'nope', 'for contract');
    expect(r.rows).toEqual([]);
    expect(r.unmatched).toBe(3);
  });
});

describe('answerKey', () => {
  it('is the evidence id alone without a cut', () => {
    expect(answerKey({ evidence: 'dash' })).toBe('dash');
    expect(answerKey({ evidence: 'dash', view: {} })).toBe('dash');
  });

  it('sorts the cut, so the same view always gives the same key', () => {
    expect(answerKey({ evidence: 'dash', view: { tz: 'utc', metric: 'all' } })).toBe('dash?metric=all&tz=utc');
    expect(answerKey({ evidence: 'dash', view: { metric: 'all', tz: 'utc' } })).toBe('dash?metric=all&tz=utc');
  });
});

describe('shout keys', () => {
  const brad = { id: 'brad' } as Character;
  const coat = { id: 'brad_coat', fallbackArt: 'brad' } as Character;

  it('slugs a callout into a file name', () => {
    expect(shoutSlug("WHERE'S THE DENOMINATOR?!")).toBe('where-s-the-denominator');
    expect(shoutSlug('  OBJECTION!  ')).toBe('objection');
    expect(shoutSlug('?!')).toBe('');
  });

  it('files a costume under the voice of the person wearing it', () => {
    expect(shoutKey(brad, 'HOLD IT!')).toBe('brad/hold-it');
    expect(shoutKey(coat, 'HOLD IT!')).toBe('brad/hold-it');
  });
});

describe('walking a script', () => {
  const tiny: Case = {
    id: 'tiny', number: 1, title: 'Tiny', tagline: '', player: 'ada', sidekick: 'hunch', season: 'A',
    cast: { ada: { id: 'ada' } as Character, hunch: { id: 'hunch' } as Character, w: { id: 'w' } as Character },
    evidence: {}, startingEvidence: [],
    steps: [
      { t: 'tutorial', steps: [{ t: 'cross', title: 'Practice', witness: 'w', wrong: [], statements: [{ text: 'a', press: [], tell: { word: 'a', steps: [] } }] }] },
      {
        t: 'cross', title: 'Real', witness: 'w', wrong: [],
        statements: [
          { text: 'one', press: [{ t: 'shout', who: 'w', text: 'NO!' }], tell: { word: 'one', steps: [] }, define: { word: 'one', steps: [] } },
          { text: 'two', press: [], contradiction: { evidence: 'x' }, bonus: { answer: { evidence: 'y' }, steps: [] }, adds: { text: 'three', press: [], bonus: { answer: { evidence: 'z' }, steps: [], known: true } } },
        ],
      },
      { t: 'investigate', places: [], leads: [], leave: 'Go', thorough: [{ t: 'narrate', text: 'All done.' }] },
      { t: 'if', fix: 'other:fix', then: [{ t: 'narrate', text: 'then' }], else: [{ t: 'narrate', text: 'else' }] },
    ],
  };

  it('reaches nested steps and statements, including added testimony and both branches', () => {
    const kinds: string[] = [];
    const texts: string[] = [];
    walkSteps(tiny.steps, (s) => kinds.push(s.t), (st) => texts.push(st.text));
    expect(kinds).toEqual(['tutorial', 'cross', 'cross', 'shout', 'investigate', 'narrate', 'if', 'narrate', 'narrate']);
    expect(texts).toEqual(['a', 'one', 'two', 'three']);
  });

  it('counts extras outside the tutorial, and skips a known bonus', () => {
    expect(extrasOf(tiny).list.map((e) => e.id)).toEqual(['tell:0', 'define:0', 'bonus:0', 'search:0']);
  });

  it('puts the pre-read first, except in New Game+', () => {
    const pre = { ...tiny, preread: { evidence: 'x', minutes: 2 } };
    expect(extrasOf(pre).list[0]!.id).toBe('preread');
    expect(extrasOf({ ...pre, plusOf: 'tiny' }).list.map((e) => e.id)).not.toContain('preread');
  });

  it('lists each callout once, with the defaults filled in', () => {
    const shouts = shoutsOf(case1).map((s) => s.text);
    expect(shouts).toContain(SHOUTS.press);
    expect(new Set(shoutsOf(case1).map((s) => s.key)).size).toBe(shouts.length);
  });
});
