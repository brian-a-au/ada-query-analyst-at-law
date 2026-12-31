/** What a mistake costs, and that quitting partway through the lines that follow it does not take it back. */
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { Game } from '../src/engine/game';
import { Store } from '../src/engine/save';
import type { Case, Character, Step } from '../src/engine/types';
import type { View } from '../src/ui/view';

const mem = new Map<string, string>();
beforeEach(() => {
  mem.clear();
  vi.stubGlobal('localStorage', { getItem: (k: string) => mem.get(k) ?? null, setItem: (k: string, v: string) => void mem.set(k, v), removeItem: (k: string) => void mem.delete(k) });
  vi.stubGlobal('window', Object.assign(new EventTarget(), { setTimeout, clearTimeout }));
  vi.stubGlobal('document', Object.assign(new EventTarget(), { visibilityState: 'visible' }));
});

/** Stands in for the player quitting to the title screen. */
class Stop extends Error {}

const ada = { id: 'ada', name: 'Ada', spot: 'defense' } as Character;
const bea = { id: 'bea', name: 'Bea', spot: 'witness' } as Character;
const story = (steps: Step[], more: Partial<Case> = {}): Case => ({
  id: 'tiny', number: 1, title: 'Tiny', tagline: '', player: 'ada', sidekick: 'ada', season: 'A',
  cast: { ada, bea },
  evidence: {
    memo: { id: 'memo', name: 'Memo', icon: '📄', summary: '', detail: '' },
    note: { id: 'note', name: 'Note', icon: '📄', summary: '', detail: '' },
    card: { id: 'card', name: 'Card', icon: '📄', summary: '', detail: '' },
  },
  startingEvidence: ['memo', 'note', 'card'],
  steps,
  ...more,
});
const ask: Step = { t: 'present', who: 'bea', prompt: 'Show me.', answer: { evidence: 'memo' }, onCorrect: [], wrong: [{ t: 'say', who: 'bea', text: 'Wrong one.' }], hints: ['Try the memo.'] };

/**
 * A View that answers from a script and records every line. `stopAt` quits (throws) when that line is said
 * for the `nth` time.
 * Each answer is a `choose`, `reconcile` or `statement` result, given in order.
 */
function scripted(answers: unknown[], stopAt?: string, nth = 1) {
  const lines: string[] = [];
  const next = async () => {
    const a = answers.shift();
    if (!a) throw new Stop();
    return a;
  };
  const view = new Proxy({} as Record<string, unknown>, {
    get(_t, k) {
      if (k === 'seenIds') return [];
      if (k === 'currentSpot') return 'overview';
      if (k === 'say') return async (_w: unknown, text: string) => {
        lines.push(text);
        if (stopAt && lines.filter((l) => l.includes(stopAt)).length === nth) throw new Stop();
      };
      if (k === 'choose' || k === 'reconcile' || k === 'statement' || k === 'accuse' || k === 'investigate') return next;
      if (k === 'caseClosed') return async () => ({ fix: null, next: false });
      if (k === 'message') return async () => 'ok';
      return async () => {};
    },
  });
  return { view: view as unknown as View, lines };
}

const play = async (c: Case, answers: unknown[], stopAt?: string, nth = 1) => {
  const store = new Store();
  const r = scripted(answers, stopAt, nth);
  await new Game(r.view, c, store).play().catch((e) => {
    if (!(e instanceof Stop)) throw e;
  });
  return { store, lines: r.lines };
};

describe('a wrong answer', () => {
  it('is saved before its lines play, so quitting during them does not refund it', async () => {
    const { store } = await play(story([ask]), [{ kind: 'present', evidence: 'note' }], 'Wrong one.');
    expect(store.checkpoint?.credibility).toBe(4);
    expect(store.checkpoint?.tried).toBeTruthy();
  });

  it('that ends the case saves the retry point before its lines play', async () => {
    // Two bars: the first mistake leaves one, and quitting during the second one's lines must not keep it.
    const c = story([{ t: 'say', who: 'ada', text: 'Before.' }, ask], { maxCredibility: 2 } as Partial<Case>);
    const { store } = await play(c, [{ kind: 'present', evidence: 'note' }, { kind: 'present', evidence: 'card' }], 'Wrong one.', 2);
    expect(store.checkpoint?.step).toBe(1);
    expect(store.checkpoint?.credibility).toBe(2);
    expect(store.checkpoint?.tried?.['p:bea#Show me.']).toHaveLength(2);
  });

  it('that would end the finale saves the rescue before its lines play, once', async () => {
    const rescue = { steps: [{ t: 'say', who: 'bea', text: 'Take my battery.' }] as Step[], credibility: 2 };
    const c = story([ask], { maxCredibility: 1, rescue } as Partial<Case>);
    const { store } = await play(c, [{ kind: 'present', evidence: 'note' }], 'Wrong one.');
    expect(store.checkpoint?.rescued).toBe(true);
    expect(store.checkpoint?.credibility).toBeGreaterThan(0);
  });
});

describe('a wrong item with a reply of its own', () => {
  const says = (text: string) => [{ t: 'say' as const, who: 'bea', text }];

  it('gets that reply in place of the usual lines, at the same cost', async () => {
    const c = story([{ ...ask, replies: [{ to: 'note', steps: says('That is a note.') }] } as Step]);
    const note = await play(c, [{ kind: 'present', evidence: 'note' }, { kind: 'present', evidence: 'card' }], 'Wrong one.');
    expect(note.lines).toContain('That is a note.');
    expect(note.lines.indexOf('That is a note.')).toBeLessThan(note.lines.indexOf('Wrong one.'));
    expect(note.lines.filter((l) => l === 'Wrong one.')).toHaveLength(1);
    expect(note.store.checkpoint?.credibility).toBe(3);
  });

  it('is answered by the statement first, then by the testimony, then by the usual lines', async () => {
    const cross: Step = {
      t: 'cross', title: 'Testimony', witness: 'bea', wrong: says('Wrong one.'),
      replies: [{ to: ['note', 'card'], steps: says('Not in this testimony.') }],
      statements: [
        { text: 'One.', press: [], replies: [{ to: 'note', steps: says('Not on this statement.') }] },
        { text: 'Two.', press: [], contradiction: { evidence: 'memo' }, onCorrect: [] },
      ],
    };
    const { lines, store } = await play(story([cross]), [
      { kind: 'present', evidence: 'note' }, { kind: 'present', evidence: 'card' }, { kind: 'present', evidence: 'memo' }, { kind: 'next' }, { kind: 'present', evidence: 'note' },
    ]);
    expect(lines.filter((l) => /^(Not|Wrong)/.test(l))).toEqual(['Not on this statement.', 'Not in this testimony.', 'Wrong one.', 'Not in this testimony.']);
    expect(store.checkpoint?.credibility).toBe(1);
  });

  it('is free, however often, when it is a fair point', async () => {
    const c = story([{ ...ask, replies: [{ to: 'note', fair: true, steps: says('True, as far as it goes.') }] } as Step]);
    const { lines, store } = await play(c, [{ kind: 'present', evidence: 'note' }, { kind: 'present', evidence: 'note' }, { kind: 'present', evidence: 'card' }], 'Wrong one.');
    expect(lines.filter((l) => l === 'True, as far as it goes.')).toHaveLength(2);
    expect(lines.filter((l) => l.includes('No Credibility lost'))).toHaveLength(2);
    expect(store.checkpoint?.credibility).toBe(4);
    expect(Object.values(store.checkpoint?.tried ?? {}).flat()).toHaveLength(1);
  });
});

describe('a metered hint', () => {
  it('is paid for before it is read', async () => {
    const { store } = await play(story([ask], { hintCost: 1 } as Partial<Case>), [{ kind: 'hint' }], 'Try the memo.');
    expect(store.checkpoint?.credibility).toBe(4);
  });

  it('includes the reminder that the witness is holding something back', async () => {
    const cross: Step = {
      t: 'cross', title: 'Testimony', witness: 'bea', wrong: [],
      statements: [{ text: 'One.', press: [], adds: { text: 'Two.', press: [], contradiction: { evidence: 'memo' }, onCorrect: [] } }],
    } as unknown as Step;
    const { store, lines } = await play(story([cross], { hintCost: 1 } as Partial<Case>), [{ kind: 'hint' }, { kind: 'hint' }]);
    expect(lines.some((l) => l.includes('holding something back'))).toBe(true);
    expect(store.checkpoint?.credibility).toBe(3);
  });
});

describe('a metered hint that is declined on the last bar', () => {
  it('does not count as asked, so the next hint is still the first one', async () => {
    // Two mistakes leave one bar, and two hints are declined. A third mistake brings the rescue and two bars: the hint paid for then is the first one.
    const rescue = { steps: [] as Step[], credibility: 2 };
    const two: Step = { ...ask, hints: ['First hint.', 'Second hint.', 'The answer.'] } as Step;
    const c = story([two], { maxCredibility: 3, hintCost: 1, rescue } as Partial<Case>);
    c.evidence.slip = { id: 'slip', name: 'Slip', icon: '📄', summary: '', detail: '' };
    c.startingEvidence.push('slip');
    const wrong = (evidence: string) => ({ kind: 'present', evidence });
    const { lines } = await play(c, [wrong('note'), wrong('card'), { kind: 'hint' }, { kind: 'hint' }, wrong('slip'), { kind: 'hint' }]);
    expect(lines.filter((l) => l.includes('declined'))).toHaveLength(2);
    expect(lines).toContain('First hint.');
    expect(lines).not.toContain('The answer.');
  });
});

describe('a lead settled while looking around', () => {
  it('is saved before the line about it, so quitting on that line keeps it', async () => {
    const look: Step = {
      t: 'investigate', leave: 'Leave', leads: [{ id: 'l', label: 'Find it' }],
      places: [{ id: 'room', name: 'Room', spot: 'lodge', hotspots: [{ id: 'desk', label: 'Desk', x: 50, y: 50, lead: 'l', steps: [{ t: 'gain', evidence: 'card' }] }] }],
    } as unknown as Step;
    const { store } = await play(story([look], { startingEvidence: ['memo'] } as Partial<Case>), [{ kind: 'examine', id: 'desk' }], 'Lead settled');
    expect(store.checkpoint?.inv?.leads).toEqual(['l']);
    expect(store.checkpoint?.inv?.done).toEqual(['desk']);
    expect(store.checkpoint?.owned).toContain('card');
  });
});

describe('a verdict with more script after it', () => {
  it('closes the case at once and keeps the saved game until the script ends', async () => {
    const end: Step = { t: 'end', title: 'Closed', text: 'Action items: none.' } as unknown as Step;
    const after: Step = { t: 'say', who: 'ada', text: 'One more thing.' };
    // The player leaves during the line after the verdict, as they would during Case 0's credits.
    const left = await play(story([end, after]), [], 'One more thing.');
    expect(left.store.isCompleted('tiny')).toBe(true);
    expect(left.store.checkpoint?.step).toBe(1);
    // Played to the end, nothing is left in progress.
    const done = await play(story([end, after]), []);
    expect(done.store.isCompleted('tiny')).toBe(true);
    expect(done.store.checkpoint).toBeNull();
  });
});

describe('Reconcile', () => {
  it('says one number is right when it belongs to any accepted pair', async () => {
    const rec: Step = {
      t: 'reconcile', who: 'bea', prompt: 'Which two disagree?',
      docs: [{ title: 'A', text: '246 and 239' }, { title: 'B', text: '409 and 418 and 412' }],
      answer: ['246', '409'], also: [['239', '418']], onCorrect: [], wrong: [{ t: 'say', who: 'bea', text: 'No.' }],
    } as unknown as Step;
    const { lines } = await play(story([rec]), [{ kind: 'pair', left: '239', right: '412' }]);
    expect(lines).toContain('(One of those two numbers is the right one.)');
  });
});

describe('wrong answers in a testimony', () => {
  it('are remembered per statement, even for two statements with the same words', async () => {
    const cross: Step = {
      t: 'cross', title: 'The Duck Testifies', witness: 'bea', wrong: [{ t: 'say', who: 'bea', text: 'Squeak.' }],
      statements: [{ text: '...', press: [] }, { text: '...', press: [] }, { text: 'Fine.', press: [], contradiction: { evidence: 'memo' }, onCorrect: [] }],
    } as unknown as Step;
    const { store, lines } = await play(story([cross]), [{ kind: 'present', evidence: 'note' }, { kind: 'next' }, { kind: 'present', evidence: 'note' }]);
    expect(lines.filter((l) => l.includes('Already tried'))).toEqual([]);
    expect(store.checkpoint?.credibility).toBe(3);
  });
});

describe('a wrong accusation', () => {
  const accuse: Step = {
    t: 'accuse', who: 'bea', prompt: 'Who did it?',
    slots: [{ label: 'Who', icon: '🧑', options: ['Cook', 'Butler'] }, { label: 'Where', icon: '🚪', options: ['Kitchen', 'Library'] }],
    answer: ['Cook', 'Kitchen'], onCorrect: [], wrong: [{ t: 'say', who: 'bea', text: 'No.' }],
  } as unknown as Step;

  it('is saved before the score is read out, so quitting then does not refund it', async () => {
    const { store, lines } = await play(story([accuse]), [{ kind: 'accuse', picks: ['Butler', 'Kitchen'] }], 'cards right');
    expect(lines.some((l) => l.includes('1 of 2 cards right'))).toBe(true);
    expect(store.checkpoint?.credibility).toBe(4);
  });

  it('reads the score once, and a repeat is free', async () => {
    const pick = { kind: 'accuse', picks: ['Butler', 'Kitchen'] };
    const { store, lines } = await play(story([accuse]), [pick, pick]);
    expect(lines.filter((l) => l.includes('cards right'))).toHaveLength(1);
    expect(lines.some((l) => l.includes('Already tried'))).toBe(true);
    expect(store.checkpoint?.credibility).toBe(4);
  });
});

describe('a metered hint while looking around', () => {
  it('is free', async () => {
    const look: Step = {
      t: 'investigate', leave: 'Leave', leads: [{ id: 'l', label: 'Find it' }],
      places: [{ id: 'room', name: 'Room', spot: 'lodge', hotspots: [{ id: 'desk', label: 'Desk', x: 50, y: 50, lead: 'l', steps: [ask] }] }],
    } as unknown as Step;
    const { store, lines } = await play(story([look], { hintCost: 1 } as Partial<Case>), [{ kind: 'examine', id: 'desk' }, { kind: 'hint' }], 'Try the memo.');
    expect(lines).toContain('Try the memo.');
    expect(store.checkpoint?.credibility).toBe(5);
  });
});
