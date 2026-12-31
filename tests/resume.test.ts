/** Continue with a saved game made before a game update changed the case. */
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { Game } from '../src/engine/game';
import { Store, type Checkpoint } from '../src/engine/save';
import type { Case, Character, Step } from '../src/engine/types';
import { scriptKey } from '../src/engine/walk';
import type { View } from '../src/ui/view';

const mem = new Map<string, string>();
beforeEach(() => {
  mem.clear();
  vi.stubGlobal('localStorage', { getItem: (k: string) => mem.get(k) ?? null, setItem: (k: string, v: string) => void mem.set(k, v), removeItem: (k: string) => void mem.delete(k) });
  vi.stubGlobal('window', Object.assign(new EventTarget(), { setTimeout, clearTimeout }));
  vi.stubGlobal('document', Object.assign(new EventTarget(), { visibilityState: 'visible' }));
});

const ada = { id: 'ada', name: 'Ada', spot: 'defense' } as Character;
const story = (steps: Step[]): Case => ({
  id: 'tiny', number: 1, title: 'Tiny', tagline: '', player: 'ada', sidekick: 'ada', season: 'A',
  cast: { ada }, evidence: { memo: { id: 'memo', name: 'Memo', icon: '📄', summary: '', detail: '' } }, startingEvidence: [], steps,
});
const v1 = story([
  { t: 'say', who: 'ada', text: 'One.' },
  { t: 'gain', evidence: 'memo' },
  { t: 'say', who: 'ada', text: 'Two.' },
  { t: 'say', who: 'ada', text: 'Three.' },
  { t: 'end', title: 'Closed', text: '' },
]);

/** A View that records every line and holds whatever evidence it is given. */
function recorder() {
  const lines: string[] = [];
  let held: string[] = [];
  const view = new Proxy({} as Record<string, unknown>, {
    get(_t, k) {
      if (k === 'seenIds') return [];
      if (k === 'currentSpot') return 'overview';
      if (k === 'say') return async (_w: unknown, text: string) => void lines.push(text);
      if (k === 'setEvidence') return (list: { id: string }[]) => void (held = list.map((e) => e.id));
      if (k === 'caseClosed') return async () => ({ fix: null, next: false });
      return async () => {};
    },
  });
  return { view: view as unknown as View, lines, held: () => held };
}

const saved = (c: Case, step: number, more: Partial<Checkpoint> = {}): Checkpoint => ({
  caseId: c.id, step, credibility: 5, owned: ['memo'], seen: [], spot: 'overview', retry: { step: 0, owned: [], spot: 'overview' }, script: scriptKey(c), ...more,
});

describe('scriptKey', () => {
  it('ignores changes to the words', () => {
    const edited = story(v1.steps.map((s) => (s.t === 'say' ? { ...s, text: `${s.text}!` } : s)));
    expect(scriptKey(edited)).toBe(scriptKey(v1));
  });

  it('changes when a step is added or swapped', () => {
    expect(scriptKey(story([{ t: 'narrate', text: 'Intro card.' }, ...v1.steps]))).not.toBe(scriptKey(v1));
    expect(scriptKey(story([...v1.steps.slice(0, 2), { t: 'narrate', text: 'Two.' }, ...v1.steps.slice(3)]))).not.toBe(scriptKey(v1));
  });
});

describe('Continue', () => {
  it('resumes a save that fits, at its step', async () => {
    const store = new Store();
    const r = recorder();
    await new Game(r.view, v1, store).play(saved(v1, 3));
    expect(r.lines).toEqual([expect.stringContaining('Previously'), 'Three.']);
    expect(store.isCompleted('tiny')).toBe(true);
  });

  it('starts over, and says so, when the case changed shape since the save', async () => {
    const v2 = story([{ t: 'narrate', text: 'An intro card.' }, ...v1.steps]);
    const store = new Store();
    const r = recorder();
    await new Game(r.view, v2, store).play(saved(v1, 3));
    expect(r.lines[0]).toContain('has changed since your game was saved');
    expect(r.lines.slice(1)).toEqual(['An intro card.', 'One.', expect.stringContaining('Memo'), 'Two.', 'Three.']);
  });

  it('starts over instead of closing the case when the save points past its end', async () => {
    const store = new Store();
    const r = recorder();
    await new Game(r.view, v1, store).play(saved(v1, 40, { script: undefined }));
    expect(r.lines).toContain('One.');
    expect(r.lines).toContain('Three.');
  });

  it('drops evidence the case no longer has instead of crashing', async () => {
    const store = new Store();
    const r = recorder();
    await new Game(r.view, v1, store).play(saved(v1, 2, { owned: ['memo', 'renamed_item'], script: undefined }));
    expect(r.held()).toEqual(['memo']);
    expect(store.isCompleted('tiny')).toBe(true);
  });

  it('starts over on a malformed save', async () => {
    const store = new Store();
    const r = recorder();
    await new Game(r.view, v1, store).play({ ...saved(v1, 2), retry: null } as unknown as Checkpoint);
    expect(r.lines[0]).toContain('has changed since your game was saved');
    expect(store.isCompleted('tiny')).toBe(true);
  });

  it('goes on from the same line after lines were cut from the script', async () => {
    const long = story([{ t: 'narrate', text: 'Gone.' }, ...v1.steps.slice(0, 2), { t: 'say', who: 'ada', text: 'Gone too.' }, ...v1.steps.slice(2)]);
    const now: Case = { ...v1, cut: { script: scriptKey(long), gone: [0, 3] } };
    // Saved at "Three.", at a line that was cut, and in a script that is neither of the two.
    for (const [step, lines] of [[5, ['Three.']], [3, ['Two.', 'Three.']]] as const) {
      const r = recorder();
      await new Game(r.view, now, new Store()).play(saved(long, step));
      expect(r.lines.filter((l) => !l.startsWith('('))).toEqual(lines);
      expect(r.held()).toEqual(['memo']);
    }
    const r = recorder();
    await new Game(r.view, now, new Store()).play(saved(story([{ t: 'narrate', text: 'Other.' }, ...v1.steps]), 2));
    expect(r.lines[0]).toContain('has changed since your game was saved');
  });

  it('goes on from the same line after steps were added to the script, also after a cut', async () => {
    const old = scriptKey(v1);
    // Two new lines after the first one, and v1 itself was cut from a script with one line more at the start.
    const longer = story([{ t: 'narrate', text: 'Gone.' }, ...v1.steps]);
    const now: Case = { ...v1, steps: [v1.steps[0]!, { t: 'say', who: 'ada', text: 'New.' }, { t: 'say', who: 'ada', text: 'New too.' }, ...v1.steps.slice(1)], added: { script: old, at: [1, 2] }, cut: { script: scriptKey(longer), gone: [0] } };
    const rest = async (cp: Checkpoint) => {
      const r = recorder();
      await new Game(r.view, now, new Store()).play(cp);
      return r.lines.filter((l) => !l.startsWith('('));
    };
    for (const step of [1, 2, v1.steps.length - 1]) {
      const r = recorder();
      await new Game(r.view, v1, new Store()).play(saved(v1, step));
      const same = r.lines.filter((l) => !l.startsWith('('));
      expect(await rest(saved(v1, step))).toEqual(same);
      expect(await rest(saved(longer, step + 1))).toEqual(same);
    }
  });

  it('saves the script shape with every checkpoint', async () => {
    const store = new Store();
    const r = recorder();
    let shape: string | undefined;
    const spy = vi.spyOn(store, 'setCheckpoint').mockImplementation((cp) => void (shape = cp?.script));
    await new Game(r.view, v1, store).play();
    spy.mockRestore();
    expect(shape).toBe(scriptKey(v1));
  });
});
