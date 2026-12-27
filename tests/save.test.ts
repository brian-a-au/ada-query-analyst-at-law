import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';

const SAVE = 'objection-handling.save.v1';
const READ = 'objection-handling.read.v1';

/** Stand-ins for the browser: a localStorage backed by a Map, and window/document as plain event targets. */
function browser(initial: Record<string, string> = {}, opts: { failWrites?: boolean } = {}) {
  const data = new Map(Object.entries(initial));
  const localStorage = {
    getItem: (k: string) => data.get(k) ?? null,
    setItem: (k: string, v: string) => {
      if (opts.failWrites) throw new DOMException('full', 'QuotaExceededError');
      data.set(k, v);
    },
    removeItem: (k: string) => void data.delete(k),
  };
  const win = Object.assign(new EventTarget(), {
    setTimeout: (fn: () => void, ms: number) => setTimeout(fn, ms),
    clearTimeout: (id: number) => clearTimeout(id),
  });
  const doc = Object.assign(new EventTarget(), { visibilityState: 'visible' as DocumentVisibilityState });
  vi.stubGlobal('localStorage', localStorage);
  vi.stubGlobal('window', win);
  vi.stubGlobal('document', doc);
  return { data, win, doc };
}

async function freshStore() {
  vi.resetModules();
  const { Store } = await import('../src/engine/save');
  return new Store();
}

beforeEach(() => vi.useFakeTimers());
afterEach(() => {
  vi.useRealTimers();
  vi.unstubAllGlobals();
});

describe('Store', () => {
  it('starts empty and saves what it is given', async () => {
    const { data } = browser();
    const store = await freshStore();
    expect(store.isCompleted('case1')).toBe(false);
    store.complete('case1');
    expect(JSON.parse(data.get(SAVE)!).completed).toEqual(['case1']);
    expect((await freshStore()).isCompleted('case1')).toBe(true);
  });

  it('ignores a save it cannot read', async () => {
    browser({ [SAVE]: '{not json' });
    const store = await freshStore();
    expect(store.isCompleted('case1')).toBe(false);
  });

  it('keeps playing when storage is full', async () => {
    browser({}, { failWrites: true });
    const store = await freshStore();
    expect(() => store.complete('case1')).not.toThrow();
    expect(store.isCompleted('case1')).toBe(true);
  });

  it('writes read lines in a batch', async () => {
    const { data } = browser();
    const store = await freshStore();
    store.markRead('a');
    store.markRead('b');
    expect(data.has(READ)).toBe(false);
    vi.advanceTimersByTime(800);
    expect(data.get(READ)).toBe('a b');
    expect((await freshStore()).isRead('b')).toBe(true);
  });

  it('writes the waiting batch when the page is hidden or closed', async () => {
    const { data, win, doc } = browser();
    const store = await freshStore();
    store.markRead('a');
    win.dispatchEvent(new Event('pagehide'));
    expect(data.get(READ)).toBe('a');
    store.markRead('b');
    doc.visibilityState = 'hidden';
    doc.dispatchEvent(new Event('visibilitychange'));
    expect(data.get(READ)).toBe('a b');
  });

  it('does not bring read lines back after "Erase all progress"', async () => {
    const { data } = browser();
    const store = await freshStore();
    store.markRead('a');
    store.reset();
    vi.advanceTimersByTime(800);
    expect(data.has(READ)).toBe(false);
    expect(store.isRead('a')).toBe(false);
  });

  it('copies progress to a file and back, and keeps this device\'s own settings', async () => {
    browser();
    const a = await freshStore();
    a.close('vanishing-signups');
    a.setBest('vanishing-signups', 4);
    a.addFound('vanishing-signups', 'define:0');
    a.markGag('intro:skyler');
    a.setSettings({ textSpeed: 'slow', unlockAll: true });
    a.setCheckpoint({ caseId: 'nine-am-midnight', step: 3, credibility: 4, owned: ['deck'], seen: [], spot: 'judge', retry: { step: 2, owned: ['deck'], spot: 'judge' }, tried: { 'p:brad#Show me "the" chart.': ['deck?a=b'] } });
    a.setReview(9, '2026-12-27');
    a.setReview(4, '2026-12-27');
    a.markRead('abc123');
    const text = a.copy();
    browser();
    const b = await freshStore();
    b.setSettings({ textSpeed: 'fast' });
    const { readCopy } = await import('../src/engine/save');
    const copy = readCopy(text)!;
    expect(copy.closed).toBe(1);
    expect(b.restore(copy)).toBe(true);
    const again = await freshStore();
    expect(again.isCompleted('vanishing-signups')).toBe(true);
    expect(again.bestOf('vanishing-signups')).toBe(4);
    expect(again.foundOf('vanishing-signups')).toEqual(['define:0']);
    expect(again.gagSeen('intro:skyler')).toBe(true);
    expect(again.checkpoint).toEqual(a.checkpoint);
    expect(again.isRead('abc123')).toBe(true);
    // The best score, and the first one of the day.
    expect(again.review).toEqual({ best: 9, decks: 2, day: '2026-12-27', dayScore: 9 });
    expect(again.settings.textSpeed).toBe('fast');
    expect(again.settings.unlockAll).toBe(true);
    expect(again.fresh).toBe(false);
  });

  it('refuses a file that is not a copy, and drops anything in one that is not a plain name', async () => {
    browser();
    const { readCopy } = await import('../src/engine/save');
    for (const bad of ['', 'hello', '[]', '{}', '{"kind":"ada-query-save"}', '{"kind":"ada-query-save","save":{"version":2}}']) expect(readCopy(bad), bad).toBeNull();
    const c = readCopy(JSON.stringify({ kind: 'ada-query-save', save: { version: 1, completed: ['ok-case', '<img src=x onerror=1>', 7], best: { 'ok-case': 'lots' }, checkpoint: { caseId: 'ok-case', step: -1 } }, read: ['fine', '<b>'] }))!;
    expect(c.data.completed).toEqual(['ok-case']);
    expect(c.data.best).toEqual({});
    expect(c.data.checkpoint).toBeNull();
    expect(c.read).toEqual(['fine']);
  });

  it('changes nothing when the browser cannot store a copy', async () => {
    browser();
    const a = await freshStore();
    a.close('vanishing-signups');
    const { readCopy } = await import('../src/engine/save');
    const copy = readCopy(a.copy())!;
    browser({}, { failWrites: true });
    const b = await freshStore();
    expect(b.restore(copy)).toBe(false);
    expect(b.isCompleted('vanishing-signups')).toBe(false);
  });
});
