/**
 * The `journey` step: who gets the credit under each model, the rules a journey must keep (the validator runs
 * `journeyProblems` on every case), and how it plays: a wrong tap costs Credibility once and is remembered, a
 * repeat is free, and a game over comes back to the journey with the tried cards still marked.
 */
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { Game } from '../src/engine/game';
import { Store } from '../src/engine/save';
import type { Case, Character, Journey, Step, Touch } from '../src/engine/types';
import { journeyCredit, journeyProblems, journeyTabs, scriptKey, shoutsOf, SHOUTS } from '../src/engine/walk';
import type { View } from '../src/ui/view';
import fixture from './fixtures/journey';

const mem = new Map<string, string>();
beforeEach(() => {
  mem.clear();
  vi.stubGlobal('localStorage', { getItem: (k: string) => mem.get(k) ?? null, setItem: (k: string, v: string) => void mem.set(k, v), removeItem: (k: string) => void mem.delete(k) });
  vi.stubGlobal('window', Object.assign(new EventTarget(), { setTimeout, clearTimeout }));
  vi.stubGlobal('document', Object.assign(new EventTarget(), { visibilityState: 'visible' }));
});

const t = (channel: string, when: string, more: Partial<Touch> = {}): Touch => ({ channel, icon: '•', what: 'Visit', when, fields: [['utm_source', channel.toLowerCase()]], ...more });
const organic = t('Organic', 'Feb 1');
const ad = t('Ad', 'Feb 3');
const hop = t('Redirect', 'Feb 3, 10:00:01', { kind: 'step', fields: [['Status', '301']] });
const email = t('Email', 'Feb 5');
const sale = t('Sale', 'Feb 6', { kind: 'sale', fields: [['Order', '#7']] });
const after = t('Chat', 'Feb 7');
const LOG = 'Feb 1 utm_source: organic\nFeb 3 utm_source: ad\nFeb 3, 10:00:01 status 301\nFeb 5 utm_source: email\nFeb 6 order #7\nFeb 7 utm_source: chat';

const journey = (more: Partial<Journey> = {}): Journey => ({
  t: 'journey', who: 'bea', prompt: 'Which one does not count?', title: 'Order #7', touches: [organic, ad, hop, email, sale, after], answer: 5,
  expect: 'the touch after the sale', caught: 'After the sale', onCorrect: [{ t: 'say', who: 'bea', text: 'Right.' }], wrong: [{ t: 'say', who: 'bea', text: 'Wrong card.' }], hints: ['Look at the dates.'],
  ...more,
});

describe('credit', () => {
  const row = [organic, ad, hop, email, sale, after];

  it('goes to the first touch, the last touch before the sale, or all of them equally', () => {
    expect(journeyCredit(row, 'first')).toEqual([1, 0, 0, 0, 0, 0]);
    expect(journeyCredit(row, 'last')).toEqual([0, 0, 0, 1, 0, 0]);
    expect(journeyCredit(row, 'linear')).toEqual([1 / 3, 1 / 3, 0, 1 / 3, 0, 0]);
  });

  it('never goes to a step no model sees, to the sale, or to anything after it', () => {
    for (const m of ['first', 'last', 'linear'] as const) {
      const c = journeyCredit(row, m);
      expect(c[2], m).toBe(0);
      expect(c[4], m).toBe(0);
      expect(c[5], m).toBe(0);
      expect(c.reduce((s, x) => s + x, 0), m).toBeCloseTo(1);
    }
  });

  it('moves when a card is struck', () => {
    expect(journeyCredit(row, 'last', [3])).toEqual([0, 1, 0, 0, 0, 0]);
    expect(journeyCredit(row, 'linear', [0])).toEqual([0, 0.5, 0, 0.5, 0, 0]);
  });

  it('is whatever a written-out model says', () => {
    expect(journeyCredit(row, { id: 'x', label: 'X', credit: [0, 0, 0, 0.2, 0, 0.8] })).toEqual([0, 0, 0, 0.2, 0, 0.8]);
  });

  it('with no sale on the row, credits every touch', () => {
    expect(journeyCredit([organic, ad], 'last')).toEqual([0, 1]);
  });
});

describe('the model switcher', () => {
  it('has first touch, last touch and linear unless the step says otherwise, each with a sentence naming the cards', () => {
    const tabs = journeyTabs(journey());
    expect(tabs.map((x) => x.label)).toEqual(['First touch', 'Last touch', 'Linear']);
    expect(tabs[0]!.note).toBe('First touch: 100% to card 1 (Organic).');
    expect(tabs[1]!.note).toBe('Last touch: 100% to card 4 (Email).');
    expect(tabs[2]!.note).toBe('Linear: 33% each to cards 1, 2 and 4.');
  });

  it('adds extra tabs in the order written, with their own note', () => {
    const tabs = journeyTabs(journey({ models: ['last', { id: 'h', label: 'House model', credit: [0.1, 0.2, 0, 0, 0, 0.7], note: 'It likes itself.' }] }));
    expect(tabs.map((x) => x.id)).toEqual(['last', 'h']);
    expect(tabs[1]!.note).toBe('House model: 10% to card 1, 20% to card 2 and 70% to card 6. It likes itself.');
  });

  it('after the catch, is worked out again without the struck card', () => {
    const tabs = journeyTabs(journey({ touches: [organic, ad, email, sale], answer: 2 }), { struck: 2 });
    expect(tabs.find((x) => x.id === 'last')!.credit).toEqual([0, 1, 0, 0]);
  });

  it('after the catch, is worked out over the fixed row when there is one, and keeps a written-out model only if it says what it credits then', () => {
    const house = { id: 'h', label: 'House model', credit: [0.1, 0.2, 0, 0, 0, 0.7] };
    const fixed = [organic, ad, hop, email, sale];
    const kept = journeyTabs(journey({ models: ['last', { ...house, fixed: [0.5, 0.2, 0, 0.3, 0] }], fixed }), { struck: 5 });
    expect(kept.map((x) => x.id)).toEqual(['last', 'h']);
    expect(kept[1]!.credit).toEqual([0.5, 0.2, 0, 0.3, 0]);
    expect(journeyTabs(journey({ models: ['last', house], fixed }), { struck: 5 }).map((x) => x.id)).toEqual(['last']);
  });
});

describe('the rules a journey must keep', () => {
  const problems = (more: Partial<Journey> = {}, held = [LOG]) => journeyProblems(journey(more), held, (id) => id === 'bea');

  it('pass for a journey built from the evidence', () => {
    expect(problems()).toEqual([]);
  });

  it('want the answer to be a card', () => {
    expect(problems({ answer: 6 }).join()).toContain('answer 6 is not a card');
    expect(problems({ answer: [] }).join()).toContain('no answer');
  });

  it('want every time and field value to be in evidence the player holds', () => {
    const bad = problems({ touches: [organic, t('Ad', 'Feb 3', { fields: [['utm_campaign', 'spring_push']] }), email, sale, after], answer: 4 });
    expect(bad).toHaveLength(1);
    expect(bad[0]).toContain('"spring_push" is in no evidence held by then');
    expect(problems({}, ['a memo about oat milk']).length).toBeGreaterThan(5);
  });

  it('read evidence loosely: case and spacing do not matter', () => {
    expect(problems({}, [LOG.toUpperCase().replace(/ /g, '   ')])).toEqual([]);
  });

  it('want two models to disagree', () => {
    // One touch before the sale: first, last and linear all credit it.
    expect(problems({ touches: [ad, sale, after], answer: 2 }).join()).toContain('every model gives the same credit');
    expect(problems({ models: ['last'] }).join()).toContain('fewer than two models');
  });

  it('want a written-out model to cover every card and add up to 100%', () => {
    expect(problems({ models: ['last', { id: 'h', label: 'H', credit: [0.5, 0.5] }] }).join()).toContain('has 2 shares for 6 cards');
    expect(problems({ models: ['last', { id: 'h', label: 'H', credit: [0.5, 0.2, 0, 0, 0, 0.7] }] }).join()).toContain('does not add up to 100%');
    expect(problems({ models: ['last', { id: 'h', label: 'H', credit: [0.1, 0.2, 0, 0, 0, 0.7], fixed: [1, 0] }], fixed: [organic, ad, hop, email, sale] }).join()).toContain('.fixed has 2 shares for 5 cards');
    expect(problems({ models: ['last', { id: 'last', label: 'Last again', credit: [1, 0, 0, 0, 0, 0] }] }).join()).toContain('two models share an id');
  });

  it('check the fixed row against the evidence too', () => {
    expect(problems({ fixed: [organic, t('Fax', 'Feb 2'), sale] }).join()).toContain('fixed[1]');
  });

  describe('for a teller’s version', () => {
    const told = (touches: Touch[], answer: number | number[], more: Partial<Journey> = {}) => journeyProblems(journey({ teller: 'bea', touches, answer, ...more }), [LOG], (id) => id === 'bea');

    it('pass when the teller’s card is not in the evidence', () => {
      expect(told([organic, ad, t('Podcast', 'Feb 4'), sale], 2)).toEqual([]);
    });

    it('pass when the teller lists a real card twice, or puts one after the sale', () => {
      expect(told([organic, ad, ad, sale], [1, 2])).toEqual([]);
      expect(told([organic, ad, sale, after], 3)).toEqual([]);
    });

    it('fail when the evidence supports the card the player is meant to strike', () => {
      expect(told([organic, ad, email, sale], 1).join()).toContain('the evidence supports all of it');
    });

    it('fail when another card of the teller’s is not in the evidence', () => {
      expect(told([organic, t('Podcast', 'Feb 4'), t('Billboard', 'Feb 4, noon'), sale], 1).join()).toContain('touches[2]');
    });

    it('want the teller to be in the cast', () => {
      expect(journeyProblems(journey({ teller: 'nobody' }), [LOG], () => false).join()).toContain('teller "nobody" is not in the cast');
    });
  });

  it('pass for every journey in the fixture, which is what the browser player plays', () => {
    const held = Object.values(fixture.evidence).map((e) => e.detail);
    const steps = fixture.steps.filter((s): s is Journey => s.t === 'journey');
    expect(steps).toHaveLength(3);
    for (const s of steps) expect(journeyProblems(s, held, (id) => !!fixture.cast[id]), s.prompt).toEqual([]);
  });
});

// ---------------------------------------------------------------- playing one

class Stop extends Error {}
const ada = { id: 'ada', name: 'Ada', spot: 'defense', color: '#fff' } as Character;
const bea = { id: 'bea', name: 'Bea', spot: 'witness', color: '#fff' } as Character;
const story = (steps: Step[], more: Partial<Case> = {}): Case => ({
  id: 'tiny', number: 1, title: 'Tiny', tagline: '', player: 'ada', sidekick: 'ada', season: 'C',
  cast: { ada, bea },
  evidence: { log: { id: 'log', name: 'Log', icon: '📄', summary: '', detail: LOG } },
  startingEvidence: ['log'],
  steps,
  ...more,
});

/** A View that answers each journey from a list and records what it was shown and every line said. */
function scripted(answers: ({ kind: 'hint' } | { kind: 'card'; index: number })[]) {
  const lines: string[] = [];
  const shown: { tried: string[]; teller: string | null; models: string[] }[] = [];
  const calls: string[] = [];
  let reveal: Record<string, unknown> | null = null;
  let cred = -1;
  const view = new Proxy({} as Record<string, unknown>, {
    get(_t, k: string) {
      if (k === 'seenIds') return [];
      if (k === 'currentSpot') return 'overview';
      if (k === 'setCredibility') return (n: number) => void (cred = n);
      if (k === 'say') return async (_w: unknown, text: string) => void lines.push(text);
      if (k === 'shout') return async (_w: unknown, text: string) => void calls.push(`shout:${text}`);
      if (k === 'journey') return async (s: { tried?: string[]; teller: Character | null; models: { id: string }[] }) => {
        shown.push({ tried: [...(s.tried ?? [])], teller: s.teller?.id ?? null, models: s.models.map((m) => m.id) });
        const a = answers.shift();
        if (!a) throw new Stop();
        return a;
      };
      if (k === 'journeyReveal') return async (s: Record<string, unknown>) => {
        calls.push('reveal');
        reveal = s;
      };
      if (k === 'message') return async (...a: unknown[]) => {
        calls.push(`message:${String(a[4] ?? '')}`);
        return 'ok';
      };
      if (k === 'caseClosed') return async () => ({ fix: null, next: false });
      return async () => {};
    },
  });
  return { view: view as unknown as View, lines, shown, calls, reveal: () => reveal, credibility: () => cred };
}

async function play(c: Case, answers: Parameters<typeof scripted>[0], store = new Store(), from?: Parameters<Game['play']>[0]) {
  const r = scripted(answers);
  await new Game(r.view, c, store).play(from).catch((e) => {
    if (!(e instanceof Stop)) throw e;
  });
  return { ...r, store };
}
const card = (index: number) => ({ kind: 'card' as const, index });

describe('playing a journey', () => {
  it('a right tap is shouted, shown put right, and moves on', async () => {
    const r = await play(story([journey()]), [card(5)]);
    expect(r.calls).toEqual([`shout:${SHOUTS.journey}`, 'reveal']);
    expect(r.lines).toContain('Right.');
    expect(r.credibility()).toBe(5);
    const shown = r.reveal() as { struck: number | null; models: { id: string; credit: number[] }[]; caught: string };
    expect(shown.struck).toBe(5);
    expect(shown.caught).toBe('After the sale');
    expect(shown.models.map((m) => m.id)).toEqual(['first', 'last', 'linear']);
  });

  it('uses the step’s own callout when it has one', async () => {
    const r = await play(story([journey({ objection: 'TOO LATE!' })]), [card(5)]);
    expect(r.calls[0]).toBe('shout:TOO LATE!');
    expect(shoutsOf(story([journey({ objection: 'TOO LATE!' }), journey({ prompt: 'Again?' })])).map((s) => s.text)).toEqual(['TOO LATE!', SHOUTS.journey]);
  });

  it('any of several answers is right', async () => {
    const two = journey({ touches: [organic, ad, ad, sale], answer: [1, 2], teller: 'bea' });
    expect((await play(story([two]), [card(2)])).lines).toContain('Right.');
    expect((await play(story([two]), [card(1)])).lines).toContain('Right.');
  });

  it('a wrong tap costs one bar, plays the step’s lines and marks the card as tried', async () => {
    const r = await play(story([journey()]), [card(1)]);
    expect(r.credibility()).toBe(4);
    expect(r.lines).toContain('Wrong card.');
    expect(r.shown[1]!.tried).toEqual(['1']);
    expect(r.store.checkpoint?.credibility).toBe(4);
    expect(r.store.checkpoint?.tried?.['y:#Which one does not count?']).toEqual(['1']);
  });

  it('costs what `stakes` says', async () => {
    expect((await play(story([journey({ stakes: 2 })]), [card(1)])).credibility()).toBe(3);
  });

  it('the same wrong tap again is free', async () => {
    const r = await play(story([journey()]), [card(1), card(1), card(1)]);
    expect(r.credibility()).toBe(4);
    expect(r.lines.filter((l) => l === 'Wrong card.')).toHaveLength(1);
    expect(r.lines.filter((l) => l.includes('Already tried that here'))).toHaveLength(2);
  });

  it('a hint is free in the main game and comes back to the journey', async () => {
    const r = await play(story([journey()]), [{ kind: 'hint' }, card(5)]);
    expect(r.lines).toContain('Look at the dates.');
    expect(r.credibility()).toBe(5);
    expect(r.lines).toContain('Right.');
  });

  it('is a retry point: a game over comes back to it, with full Credibility and the tried cards still marked', async () => {
    const c = story([{ t: 'say', who: 'ada', text: 'Before.' }, journey(), { t: 'say', who: 'ada', text: 'After.' }], { maxCredibility: 2 });
    const r = await play(c, [card(0), card(1), card(0), card(5)]);
    expect(r.calls.filter((x) => x === 'message:lose')).toHaveLength(1);
    // Asked three times before the right tap: fresh, after one miss, and again after the game over.
    expect(r.shown.map((s) => s.tried)).toEqual([[], ['0'], ['0', '1'], ['0', '1']]);
    expect(r.lines.filter((l) => l === 'Before.')).toHaveLength(1);
    expect(r.lines).toContain('After.');
    expect(r.credibility()).toBe(2);
  });

  it('remembers tried cards through quit and continue', async () => {
    const c = story([journey()]);
    const first = await play(c, [card(2)]);
    const again = await play(c, [card(2), card(5)], first.store, first.store.checkpoint!);
    expect(again.shown[0]!.tried).toEqual(['2']);
    expect(again.credibility()).toBe(4);
    expect(again.lines).toContain('Right.');
  });

  it('keeps each teller’s tries apart when they are asked the same question', async () => {
    const c = story([
      journey({ teller: 'bea', touches: [organic, t('Podcast', 'Feb 4'), sale], answer: 1 }),
      journey({ teller: 'ada', touches: [organic, t('Billboard', 'Feb 4'), sale], answer: 1 }),
    ]);
    const r = await play(c, [card(0), card(1), card(0), card(1)]);
    expect(r.shown.map((s) => `${s.teller}:${s.tried.join()}`)).toEqual(['bea:', 'bea:0', 'ada:', 'ada:0']);
    expect(r.credibility()).toBe(3);
  });

  it('shows a fixed row as nobody’s version, with only the models that say what they credit then', async () => {
    const fixed = [organic, ad, hop, email, sale];
    const r = await play(story([journey({ teller: 'bea', style: { stamp: 'As told by Bea' }, fixed, fixedNote: 'It ends at the sale.', models: ['first', 'last', { id: 'h', label: 'H', credit: [0.1, 0.2, 0, 0, 0, 0.7] }] })]), [card(5)]);
    const shown = r.reveal() as { teller: unknown; style: unknown; struck: number | null; touches: Touch[]; note: string; models: { id: string }[] };
    expect(shown.teller).toBeNull();
    expect(shown.style).toBeUndefined();
    expect(shown.struck).toBeNull();
    expect(shown.touches).toEqual(fixed);
    expect(shown.note).toBe('It ends at the sale.');
    expect(shown.models.map((m) => m.id)).toEqual(['first', 'last']);
  });

  it('is part of the script’s shape, so adding one to a released case restarts a game in progress there', () => {
    expect(scriptKey(story([journey()]))).not.toBe(scriptKey(story([{ t: 'say', who: 'ada', text: 'x' }])));
  });
});
