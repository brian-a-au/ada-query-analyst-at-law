/**
 * What a save says about the story (`src/engine/progress.ts`), checked against saves as the released game wrote
 * them. An expansion (Series C) is registered after the main story, and nothing a finished player has earned may
 * move because of it: New Game+, the Gallery, the duck on the logo, the "+" and the All-Hands (which plays once).
 *
 * The 24 ids below are written out on purpose. They are what is in players' saves, so this file fails if the
 * main story is ever changed by accident, or if "finished" starts counting anything else.
 */
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { CASES, ENDING_ID, MAIN_CASES, PLUS_CASES, PLUS_TITLE, SEASONS } from '../src/data/cases';
import { case0 } from '../src/data/cases/case0';
import { Game } from '../src/engine/game';
import { backToTitle, caseOpen, seasonPlates, storyState, studyOpen, titleStage, type CaseLists } from '../src/engine/progress';
import { Store } from '../src/engine/save';
import type { Case } from '../src/engine/types';
import type { View } from '../src/ui/view';

const SAVE = 'objection-handling.save.v1';

/** The main story as released in 1.0.4: Series A, Series AI, Series B, Pre-Seed. */
const MAIN_IDS = [
  'vanishing-signups', 'nine-am-midnight', 'winning-test', 'beloved-feature', 'nps-94', 'endless-trial', 'infinite-users', 'final-v7',
  'slop-join', 'shifting-metric', 'missing-rows', 'four-pats',
  'pipeline-almost', 'revenue-not-started', 'setup-fee-arr', 'customer-family-tree', 'cac-shortcut', 'margin-glow-up', 'runway-longer', 'series-b-final-final',
  'butler-did-it', 'october-miracle', 'lake-effect', 'number-only-up',
];
const STUDY_IDS = MAIN_IDS.map((id) => `${id}+`);

const mem = new Map<string, string>();
beforeEach(() => {
  mem.clear();
  vi.stubGlobal('localStorage', { getItem: (k: string) => mem.get(k) ?? null, setItem: (k: string, v: string) => void mem.set(k, v), removeItem: (k: string) => void mem.delete(k) });
  vi.stubGlobal('window', Object.assign(new EventTarget(), { setTimeout, clearTimeout }));
  vi.stubGlobal('document', Object.assign(new EventTarget(), { visibilityState: 'visible' }));
});

/** Loads a save the way the game does: from storage, written in the released format. */
function load(completed: string[], more: { gags?: string[]; best?: Record<string, number>; checkpoint?: unknown } = {}): Store {
  mem.set(SAVE, JSON.stringify({
    version: 1,
    completed,
    best: more.best ?? Object.fromEntries(completed.filter((id) => id !== 'intro+').map((id) => [id, id.endsWith('+') ? 3 : 4])),
    fixes: {},
    found: { 'vanishing-signups': ['tell:0'] },
    gags: more.gags ?? [],
    checkpoint: more.checkpoint ?? null,
    settings: { textSpeed: 'normal', shake: true },
  }));
  return new Store();
}

/** Everything closed: the 24 cases, the New Game+ opening, the 24 case studies, and the All-Hands watched. */
const everything = () => load([...MAIN_IDS, 'intro+', ...STUDY_IDS], { gags: ['AI', 'B', 'X', 'generated', 'allhands'] });

/** The case lists with one Series C case and its case study added, the way an expansion is registered. */
function withExpansion(): { lists: CaseLists; c: Case; study: Case } {
  const c: Case = { ...MAIN_CASES[0]!, id: 'expansion-test', season: 'C', number: 25, label: '1' };
  const study: Case = { ...c, id: 'expansion-test+', plusOf: c.id };
  return { lists: { main: MAIN_CASES, all: [...MAIN_CASES, c], plus: [...PLUS_CASES.filter((p) => MAIN_IDS.includes(p.plusOf ?? '')), study] }, c, study };
}

describe('the main story', () => {
  it('is the 24 released cases, in order, ending on Case 0', () => {
    expect(MAIN_CASES.map((c) => c.id)).toEqual(MAIN_IDS);
    expect(ENDING_ID).toBe('number-only-up');
    expect(MAIN_CASES[MAIN_CASES.length - 1]!.id).toBe(ENDING_ID);
  });

  it('comes first in the list of every case, so an expansion unlocks after it', () => {
    expect(CASES.slice(0, MAIN_CASES.length)).toEqual(MAIN_CASES);
    for (const c of CASES.slice(MAIN_CASES.length)) expect(c.season, c.id).toBe('C');
  });

  it('has a case study for each of its cases', () => {
    expect(PLUS_CASES.filter((p) => MAIN_IDS.includes(p.plusOf ?? '')).map((p) => p.id)).toEqual(STUDY_IDS);
  });
});

describe('a save with all 24 main cases and their case studies closed', () => {
  it('loads with New Game+, the Gallery, the duck and the All-Hands as before', () => {
    const save = everything();
    const s = storyState(save);
    expect(s.finished, 'New Game+ earned, Gallery shown').toBe(true);
    expect(s.duck, 'the duck on the logo').toBe(true);
    expect(s.shipped, 'the "+" on the logo').toBe(true);
    expect(s.allHandsDue, 'the All-Hands does not play again').toBe(false);
    expect(s.bonus).toBe(true);
    // The released game showed "25/25" on the Data Dictionary button and 24 of 24 case studies on New Game+.
    expect(s.dictionary.startsWith('25/25')).toBe(true);
    for (const id of STUDY_IDS) expect(save.isCompleted(id), id).toBe(true);
    for (const p of PLUS_CASES.filter((x) => MAIN_IDS.includes(x.plusOf ?? ''))) expect(studyOpen(save, p), p.id).toBe(true);
    // A verdict in a replayed main case still returns to the title, where the ending is.
    for (const id of MAIN_IDS) expect(backToTitle(save, id), id).toBe(true);
  });

  it('is told the same with an expansion registered after it', () => {
    const save = everything();
    const { lists, c, study } = withExpansion();
    const s = storyState(save, lists);
    expect(s.finished).toBe(true);
    expect(s.duck).toBe(true);
    expect(s.shipped).toBe(true);
    expect(s.allHandsDue).toBe(false);
    expect(s.dictionary).toBe('25/25 · Series C 0/1');
    expect(s.studies).toEqual({ done: 24, total: 25 });
    // The new season is what the title shows on arrival, and its first case is open.
    expect(titleStage(save, true, lists)).toEqual({ key: 'C', label: SEASONS.C });
    expect(caseOpen(save, c.id, lists)).toBe(true);
    expect(seasonPlates(lists)).toContain(SEASONS.C);
    // Its case study waits for its own case; a verdict in it comes back to the case list until the season is closed.
    expect(studyOpen(save, study, lists)).toBe(false);
    expect(backToTitle(save, c.id, lists)).toBe(false);
    expect(backToTitle(save, MAIN_IDS[3]!, lists)).toBe(true);

    save.complete(c.id);
    expect(titleStage(save, true, lists)).toEqual({ key: 'plus', label: PLUS_TITLE });
    expect(studyOpen(save, study, lists)).toBe(true);
    expect(backToTitle(save, c.id, lists)).toBe(true);
    const after = storyState(save, lists);
    expect(after.dictionary).toBe('25/25 · Series C 1/1');
    // The expansion's open case study neither hides the "+" nor asks for the All-Hands again.
    expect(after.shipped).toBe(true);
    expect(after.allHandsDue).toBe(false);
    save.complete(study.id);
    expect(storyState(save, lists).allHandsDue).toBe(false);
  });

  it('shows the title as before while no expansion case is registered: New Game+, four seasons on the logo', () => {
    const save = everything();
    if (CASES.length === MAIN_CASES.length) {
      expect(titleStage(save, true)).toEqual({ key: 'plus', label: PLUS_TITLE });
      expect(seasonPlates()).toEqual([SEASONS.A, SEASONS.AI, SEASONS.B, SEASONS.X]);
      expect(storyState(save).dictionary).toBe('25/25');
      expect(storyState(save).studies).toEqual({ done: 24, total: 24 });
    }
    // Whatever is registered, the four main seasons stay on the logo, in order.
    expect(seasonPlates().slice(0, 4)).toEqual([SEASONS.A, SEASONS.AI, SEASONS.B, SEASONS.X]);
  });
});

describe('saves partway through', () => {
  it('plays the All-Hands once, when the last main case study is closed', () => {
    const save = load([...MAIN_IDS, 'intro+', ...STUDY_IDS.slice(1)], { gags: ['AI', 'B', 'X'] });
    expect(storyState(save).shipped).toBe(false);
    expect(storyState(save).allHandsDue).toBe(false);
    save.complete(STUDY_IDS[0]!);
    expect(storyState(save).allHandsDue).toBe(true);
    // With an expansion's case study still open, it is due all the same.
    expect(storyState(save, withExpansion().lists).allHandsDue).toBe(true);
    save.markGag('allhands');
    expect(storyState(save).allHandsDue).toBe(false);
    expect(storyState(save).shipped).toBe(true);
  });

  it('keeps New Game+, the Gallery and the duck for Case 0, not for whatever is registered last', () => {
    const { lists, c } = withExpansion();
    const before = load(MAIN_IDS.slice(0, -1));
    for (const l of [undefined, lists]) {
      const s = storyState(before, l);
      expect(s.finished).toBe(false);
      expect(s.duck).toBe(false);
      expect(s.next.id).toBe(ENDING_ID);
      // The bonus dictionary entry opened with the Series B finale.
      expect(s.dictionary.startsWith('24/25')).toBe(true);
      expect(titleStage(before, false, l).key).toBe('X');
      expect(backToTitle(before, 'lake-effect', l)).toBe(false);
    }
    // A new save reaches the expansion only after Case 0.
    expect(caseOpen(before, c.id, lists)).toBe(false);
    expect(caseOpen(before, ENDING_ID, lists)).toBe(true);
    before.complete(ENDING_ID);
    expect(caseOpen(before, c.id, lists)).toBe(true);
    for (const l of [undefined, lists]) {
      const s = storyState(before, l);
      expect(s.finished).toBe(true);
      expect(s.duck).toBe(true);
      expect(backToTitle(before, ENDING_ID, l)).toBe(true);
    }
    // The duck does not move to the expansion's finale.
    const only = load([c.id]);
    expect(storyState(only, lists).duck).toBe(false);
  });

  it('opens cases in order from an empty save', () => {
    const save = load([]);
    expect(caseOpen(save, MAIN_IDS[0]!)).toBe(true);
    expect(caseOpen(save, MAIN_IDS[1]!)).toBe(false);
    expect(caseOpen(save, 'no-such-case')).toBe(false);
    expect(storyState(save).dictionary.startsWith('0/25')).toBe(true);
    expect(titleStage(save, false)).toEqual({ key: 'A', label: SEASONS.A });
  });
});

describe("Case 0's retro", () => {
  it('counts the main story only, whatever else is closed', async () => {
    // A finished save that has also closed a later case, perfectly. Continue lands on the retro.
    const at = case0.steps.findIndex((s) => s.t === 'credits');
    expect(at).toBeGreaterThan(0);
    const best = { ...Object.fromEntries(MAIN_IDS.map((id, i) => [id, i < 3 ? 5 : 4])), 'expansion-test': 5 };
    const cp = { caseId: ENDING_ID, step: at, credibility: 4, owned: [], seen: [], spot: 'overview', retry: { step: 0, owned: [], spot: 'overview' } };
    const save = load([...MAIN_IDS, 'expansion-test'], { best, checkpoint: cp });
    let lines: string[] = [];
    const view = new Proxy({ seenIds: [], currentSpot: 'overview' } as Record<string, unknown>, {
      get: (t, k: string) =>
        k in t ? t[k]
        : k === 'credits' ? async (_title: string, sections: { lines: string[] }[]) => void (lines = sections.flatMap((x) => x.lines))
        : async () => undefined,
    }) as unknown as View;
    await new Game(view, case0, save).play(save.checkpoint!);
    expect(lines).toContain('24 cases closed. 3 of them without losing any Credibility.');
  });
});
