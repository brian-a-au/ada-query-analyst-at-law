/**
 * What a save says about the story (`src/engine/progress.ts`), checked against saves as the released game wrote
 * them. An expansion (Series C) is registered after the main story, and nothing a finished player has earned may
 * move because of it: New Game+, the Gallery, the duck on the logo, the "+" and the All-Hands (which plays once).
 *
 * The 24 ids below are written out on purpose. They are what is in players' saves, so this file fails if the
 * main story is ever changed by accident, or if "finished" starts counting anything else.
 */
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { CASES, ENDING_ID, EXPANSIONS, MAIN_CASES, PLUS_CASES, PLUS_TITLE, SEASONS } from '../src/data/cases';
import { case0 } from '../src/data/cases/case0';
import { Game } from '../src/engine/game';
import { ORG } from '../src/data/org';
import { backToTitle, caseListed, caseOpen, endsAt, nextCase, orgShown, recaps, seasonPlates, seasonRecap, storyState, studyOpen, titleSigns, titleStage, type CaseLists } from '../src/engine/progress';
import { extrasOf, peopleIn, recapNumbers, recapProblems, recapShow } from '../src/engine/walk';
import { Store } from '../src/engine/save';
import type { Case, Recap } from '../src/engine/types';
import type { View } from '../src/ui/view';
import { SEASON_TIPS, TIPS, tipsFor } from '../src/data/tips';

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
  return { lists: { main: MAIN_CASES, expansions: [{ name: 'Series C', cases: [c] }], plus: [...PLUS_CASES.filter((p) => MAIN_IDS.includes(p.plusOf ?? '')), study] }, c, study };
}

/** Two expansions, two cases each, and one more with no case yet: what the lists look like some seasons from now. */
function withTwoExpansions() {
  const make = (id: string, n: number): Case => ({ ...MAIN_CASES[0]!, id, season: 'C', number: n, label: String(n) });
  const c = [make('c-one', 25), make('c-two', 26)];
  const d = [make('d-one', 27), make('d-two', 28)];
  const studies = [...c, ...d].map((x): Case => ({ ...x, id: `${x.id}+`, plusOf: x.id }));
  const lists: CaseLists = {
    main: MAIN_CASES,
    expansions: [{ name: 'Series C', cases: c }, { name: 'Series D', cases: d }, { name: 'Series E', cases: [] }],
    plus: [...PLUS_CASES.filter((p) => MAIN_IDS.includes(p.plusOf ?? '')), ...studies],
  };
  return { lists, c, d, studies };
}

describe('the main story', () => {
  it('is the 24 released cases, in order, ending on Case 0', () => {
    expect(MAIN_CASES.map((c) => c.id)).toEqual(MAIN_IDS);
    expect(ENDING_ID).toBe('number-only-up');
    expect(MAIN_CASES[MAIN_CASES.length - 1]!.id).toBe(ENDING_ID);
  });

  it('comes first in the list of every case, and every case after it belongs to one expansion', () => {
    expect(CASES.slice(0, MAIN_CASES.length)).toEqual(MAIN_CASES);
    expect(CASES.slice(MAIN_CASES.length)).toEqual(EXPANSIONS.flatMap((e) => e.cases));
    const mainSeasons = new Set(MAIN_CASES.map((c) => c.season));
    // An expansion is one season of its own: never a main season, never shared with another expansion.
    expect(new Set(EXPANSIONS.map((e) => e.season)).size).toBe(EXPANSIONS.length);
    for (const e of EXPANSIONS) {
      expect(mainSeasons.has(e.season), e.name).toBe(false);
      expect(SEASONS[e.season].startsWith(e.name), e.name).toBe(true);
      for (const c of e.cases) expect(c.season, c.id).toBe(e.season);
    }
    expect(new Set(CASES.map((c) => c.id)).size).toBe(CASES.length);
  });

  it('leads from each verdict to the next open case, and from an ending to the title', () => {
    const save = new Store();
    for (const [i, id] of MAIN_IDS.entries()) {
      // Asked before the verdict, while the case is still open.
      expect(nextCase(save, id)?.id ?? null, id).toBe(MAIN_IDS[i + 1] ?? null);
      expect(endsAt(save, id), id).toBe(i === MAIN_IDS.length - 1);
      save.complete(id);
      // And again when it is replayed.
      expect(nextCase(save, id)?.id ?? null, id).toBe(MAIN_IDS[i + 1] ?? null);
    }
    // A replay of an early case leads to the first one still open, and with everything closed to none.
    expect(nextCase(save, MAIN_IDS[0]!)).toBeNull();
  });

  it('never leads to a case that is still locked', () => {
    const save = new Store();
    for (const id of MAIN_IDS.slice(0, 5)) save.complete(id);
    expect(nextCase(save, MAIN_IDS[0]!)?.id).toBe(MAIN_IDS[5]);
    // Played out of order ("All unlocked"): the case after a gap is only offered once the one before it is closed.
    expect(nextCase(save, MAIN_IDS[9]!)?.id).toBe(MAIN_IDS[10]);
    save.complete(MAIN_IDS[10]!);
    save.complete(MAIN_IDS[11]!);
    expect(nextCase(save, MAIN_IDS[9]!)?.id).toBe(MAIN_IDS[12]);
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
    expect(seasonPlates(save, lists)).toContain(SEASONS.C);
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
      expect(seasonPlates(save)).toEqual([SEASONS.A, SEASONS.AI, SEASONS.B, SEASONS.X]);
      expect(storyState(save).dictionary).toBe('25/25');
      expect(storyState(save).studies).toEqual({ done: 24, total: 24 });
    }
    // Whatever is registered, the four main seasons stay on the logo, in order.
    expect(seasonPlates(save).slice(0, 4)).toEqual([SEASONS.A, SEASONS.AI, SEASONS.B, SEASONS.X]);
  });
});

describe('more than one expansion', () => {
  it('leaves a finished save as it was, and counts each expansion on its own', () => {
    const save = everything();
    const { lists } = withTwoExpansions();
    const s = storyState(save, lists);
    expect(s.finished).toBe(true);
    expect(s.duck).toBe(true);
    expect(s.shipped).toBe(true);
    expect(s.allHandsDue).toBe(false);
    // An expansion with no case yet is not counted or named.
    expect(s.dictionary).toBe('25/25 · Series C 0/2 · Series D 0/2');
    expect(s.studies).toEqual({ done: 24, total: 28 });
    expect(s.expansion.map((c) => c.id)).toEqual(['c-one', 'c-two', 'd-one', 'd-two']);
  });

  it('opens each with the main story, in order inside it, and never makes one wait for another', () => {
    const { lists, c, d } = withTwoExpansions();
    const before = load(MAIN_IDS.slice(0, -1));
    for (const x of [...c, ...d]) expect(caseOpen(before, x.id, lists), x.id).toBe(false);
    const save = load(MAIN_IDS);
    expect(caseOpen(save, 'c-one', lists)).toBe(true);
    expect(caseOpen(save, 'd-one', lists)).toBe(true);
    expect(caseOpen(save, 'c-two', lists)).toBe(false);
    expect(caseOpen(save, 'd-two', lists)).toBe(false);
    // The later season can be played, and finished, with the earlier one untouched.
    save.complete('d-one');
    expect(caseOpen(save, 'd-two', lists)).toBe(true);
    expect(caseOpen(save, 'c-two', lists)).toBe(false);
    expect(backToTitle(save, 'd-one', lists)).toBe(false);
    save.complete('d-two');
    expect(backToTitle(save, 'd-two', lists), 'its last verdict is its own ending').toBe(true);
    expect(backToTitle(save, 'c-one', lists)).toBe(false);
    expect(storyState(save, lists).dictionary).toBe('25/25 · Series C 0/2 · Series D 2/2');
    // The title still shows the season with a case left to play.
    expect(titleStage(save, true, lists).key).toBe('C');
    // A main case is never held back by an expansion, and an id nobody registered opens nothing.
    expect(caseOpen(save, MAIN_IDS[5]!, lists)).toBe(true);
    expect(caseOpen(save, 'no-such-case', lists)).toBe(false);
    expect(backToTitle(save, 'no-such-case', lists)).toBe(false);
  });

  it('opens a case study when its own case is closed, and the All-Hands stays the main story\'s', () => {
    const { lists, studies } = withTwoExpansions();
    const save = everything();
    for (const p of studies) expect(studyOpen(save, p, lists), p.id).toBe(false);
    save.complete('d-one');
    expect(studies.filter((p) => studyOpen(save, p, lists)).map((p) => p.id)).toEqual(['d-one+']);
    save.complete('d-one+');
    expect(storyState(save, lists).allHandsDue).toBe(false);
    expect(storyState(save, lists).shipped).toBe(true);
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

  it('shows nothing of an expansion until the main story is closed', () => {
    const { lists, c } = withExpansion();
    // A new player, and one with a single case left: the logo, the Data Dictionary count and the case list are as released.
    for (const save of [load([]), load(MAIN_IDS.slice(0, -1))]) {
      expect(seasonPlates(save, lists)).toEqual([SEASONS.A, SEASONS.AI, SEASONS.B, SEASONS.X]);
      expect(storyState(save, lists).dictionary).not.toContain('Series C');
      expect(storyState(save, lists).expansion).toEqual([]);
      expect(caseListed(save, c.id, lists)).toBe(false);
      expect(caseOpen(save, c.id, lists)).toBe(false);
      for (const id of MAIN_IDS) expect(caseListed(save, id, lists), id).toBe(true);
    }
    // Case 0 closed: the season is on the logo, counted, listed and open.
    const done = load(MAIN_IDS);
    expect(seasonPlates(done, lists)).toEqual([SEASONS.A, SEASONS.AI, SEASONS.B, SEASONS.X, SEASONS.C]);
    expect(storyState(done, lists).dictionary).toBe('25/25 · Series C 0/1');
    expect(caseListed(done, c.id, lists)).toBe(true);
    expect(caseOpen(done, c.id, lists)).toBe(true);
  });

  it('shows every expansion on every menu with "All unlocked", and still earns nothing early', () => {
    const { lists, c } = withExpansion();
    const save = load([]);
    save.setSettings({ unlockAll: true });
    const s = storyState(save, lists);
    expect(seasonPlates(save, lists)).toEqual([SEASONS.A, SEASONS.AI, SEASONS.B, SEASONS.X, SEASONS.C]);
    expect(s.dictionary).toBe('0/25 · Series C 0/1');
    expect(s.expansion).toEqual([c]);
    expect(caseListed(save, c.id, lists)).toBe(true);
    // The endings are still the story's: no New Game+, Gallery, duck or All-Hands, and the title starts at Series A.
    expect(s).toMatchObject({ finished: false, duck: false, shipped: false, allHandsDue: false });
    expect(titleStage(save, false, lists).key).toBe('A');
    // The sign and the recap are the expansion's own ending, so closing it is enough.
    expect(titleSigns(save)).toEqual([]);
    const played = load(EXPANSIONS[0]!.cases.map((x) => x.id));
    expect(titleSigns(played)).toEqual([]);
    played.setSettings({ unlockAll: true });
    expect(titleSigns(played).map((x) => x.text)).toEqual([EXPANSIONS[0]!.sign]);
    expect(recaps(played)).toHaveLength(1);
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

describe("an expansion's sign on the title screen", () => {
  const DAY = 86_400_000;
  const signed = () => {
    const { lists, c } = withExpansion();
    const last: Case = { ...c, id: 'expansion-last', number: 26, label: '2' };
    return { lists: { ...lists, expansions: [{ name: 'Series C', cases: [c, last], sign: 'DAYS SINCE' }] } as CaseLists, c, last };
  };

  it('hangs only once the main story and every case of the expansion are closed', () => {
    const { lists, c, last } = signed();
    expect(titleSigns(everything(), Date.now(), lists)).toEqual([]);
    expect(titleSigns(load([...MAIN_IDS, c.id]), Date.now(), lists)).toEqual([]);
    expect(titleSigns(load([c.id, last.id]), Date.now(), lists)).toEqual([]);
    expect(titleSigns(load([...MAIN_IDS, c.id, last.id]), Date.now(), lists)).toEqual([{ text: 'DAYS SINCE', days: 1 }]);
  });

  it('reads 1 on the day the last case is closed, and one more for each day after', () => {
    const { lists, c, last } = signed();
    const store = load([...MAIN_IDS, c.id]);
    store.close(last.id);
    const at = store.closedAt(last.id)!;
    expect(at).toBeGreaterThan(0);
    expect(titleSigns(store, at, lists)).toEqual([{ text: 'DAYS SINCE', days: 1 }]);
    expect(titleSigns(store, at + DAY - 1, lists)[0]!.days).toBe(1);
    expect(titleSigns(store, at + DAY, lists)[0]!.days).toBe(2);
    expect(titleSigns(store, at + 40 * DAY + 5, lists)[0]!.days).toBe(41);
    // The time is kept in the save, and closing the case again (a replay) does not move it.
    const again = new Store();
    again.close(last.id);
    again.complete(last.id);
    expect(again.closedAt(last.id)).toBe(at);
  });

  it('is not hung by an expansion that has none, and Series C and D have one', () => {
    const { lists, c } = withExpansion();
    expect(titleSigns(load([...MAIN_IDS, c.id]), Date.now(), lists)).toEqual([]);
    expect(EXPANSIONS.filter((e) => e.sign).map((e) => e.season)).toEqual(['C', 'D']);
  });
});

describe('the Org Chart', () => {
  const firsts = (org: typeof ORG) => org.flatMap((t) => t.people.map((p) => p.looks[0]![0]));
  const expansionCases = EXPANSIONS.flatMap((e) => e.cases);
  /** Everyone whose every appearance is in an expansion: the people a season added. */
  const newPeople = firsts(ORG).filter((key) => {
    const looks = ORG.flatMap((t) => t.people).find((p) => p.looks[0]![0] === key)!.looks.map(([id]) => id);
    const inAny = (cases: Case[]) => looks.some((id) => cases.some((c) => peopleIn(c).has(id)));
    return inAny(expansionCases) && !inAny(MAIN_CASES);
  });

  it('lists nobody an expansion added, and no team of theirs, until its cases are on the case list', () => {
    expect(newPeople).toEqual(expect.arrayContaining(['wren', 'mei', 'theo', 'astrid', 'rhoda']));
    const before = orgShown(ORG, MAIN_CASES, CASES, new Set());
    expect(firsts(before).filter((k) => newPeople.includes(k))).toEqual([]);
    expect(firsts(before).length).toBe(firsts(ORG).length - newPeople.length);
    expect(before.some((t) => t.team === 'Halo Effect Media')).toBe(false);
    // Everyone who was there before is still there, in the same order, with every outfit they have.
    expect(firsts(before)).toEqual(firsts(ORG).filter((k) => !newPeople.includes(k)));
    for (const t of before) for (const p of t.people) expect(ORG.flatMap((x) => x.people)).toContain(p);
  });

  it('lists everyone once the expansion is on the case list, and anyone already met before that', () => {
    expect(orgShown(ORG, CASES, CASES, new Set())).toEqual(ORG);
    // A line that changes later waits for a case that exists.
    for (const p of ORG.flatMap((t) => t.people)) if (p.later) expect(CASES.map((c) => c.id)).toContain(p.later.after);
    const early = orgShown(ORG, MAIN_CASES, CASES, new Set(['rhoda']));
    expect(firsts(early)).toContain('rhoda');
    expect(firsts(early)).not.toContain('wren');
  });
});

describe('case-start tips', () => {
  it("shows a later season's tips in that season's cases only", () => {
    for (const c of MAIN_CASES) expect(tipsFor(c.season), `${c.id} can show a tip that is not the main story's`).toEqual(TIPS);
    for (const e of EXPANSIONS) {
      const season = e.cases[0]!.season;
      expect(tipsFor(season)).toEqual([...TIPS, ...(SEASON_TIPS[season] ?? [])]);
      expect(MAIN_CASES.some((c) => c.season === season), `${e.name} shares a season with the main story`).toBe(false);
    }
  });
});

describe("a season's recap", () => {
  const season = EXPANSIONS[0]!.cases;
  const ids = season.map((c) => c.id);
  const DAY = 86_400_000;
  /** A save with the main story and `closed` closed, as the game writes it from the Series C update on. */
  const saved = (closed: string[], more: { noDates?: boolean } = {}) => {
    const extra = extrasOf(season[0]!).list[0]!.id;
    mem.set(SAVE, JSON.stringify({
      version: 1,
      completed: [...MAIN_IDS, ...closed],
      best: Object.fromEntries(closed.map((id) => [id, id === 'monday-dip' ? 3 : id === 'holdout-early' ? 4 : 5])),
      fixes: { 'direct-traffic': 'unknown', 'agency-180': 'holdout' },
      // "preread" is kept with the extras in the save, and is not one of Case 1's.
      found: { 'direct-traffic': [extra, 'preread'] },
      closedAt: more.noDates ? {} : Object.fromEntries(closed.map((id, i) => [id, 1_000_000 + (i * 11.5 * DAY) / 7])),
      checkpoint: null,
      settings: { textSpeed: 'normal', shake: true },
    }));
    return new Store();
  };
  const recap: Recap = {
    title: 'Unwrapped',
    by: 'hunch',
    fine: 'Small print.',
    cards: [
      { big: '{closed|hearing|hearings}. {kept} of {bars}.', sub: '{perfect} perfect, {found} of {extras} extras.', line: 'One.' },
      { big: 'Top action items', line: 'Two.', list: { kind: 'shipped', none: 'Nothing shipped.' } },
      { big: 'In {days|day|days}.', line: 'Three.', pose: 'smug', unknown: { big: 'No dates.', line: 'Four.' } },
    ],
    credit: {
      big: 'Who gets the credit?',
      models: [
        { id: 'hunch', label: 'Hunch', shares: [['Hunch', 64], ['You', 36]], line: 'Me.' },
        { id: 'last', label: 'Last touch', shares: [['Brad', 100]], line: 'Brad.' },
      ],
      rerun: { label: 'Rerun', stamp: 'Corrected', shares: [['You', 98], ['Hunch', 2]], line: 'Fine.' },
    },
  };

  it('counts what the save keeps for the season', () => {
    const n = recapNumbers(saved(ids), season);
    expect(n).toEqual({
      closed: 8,
      total: 8,
      kept: 37,
      bars: 40,
      perfect: 6,
      found: 1,
      extras: season.reduce((sum, c) => sum + extrasOf(c).list.length, 0),
      days: 12,
      shipped: ['Rename "Direct" to "Unknown" (Hunter)', 'Run a holdout test: turn the ads off somewhere and compare (Remi)'],
    });
  });

  it('counts closed cases only, and says so when it cannot tell the days', () => {
    const one = recapNumbers(saved(['direct-traffic']), season);
    expect(one).toMatchObject({ closed: 1, total: 8, kept: 5, bars: 5, perfect: 1, days: 1 });
    expect(recapNumbers(saved(ids, { noDates: true }), season).days).toBeNull();
    expect(recapNumbers(saved([]), season)).toMatchObject({ closed: 0, kept: 0, bars: 0, days: null, shipped: [] });
  });

  it('fills the cards from the numbers', () => {
    const show = recapShow(recap, recapNumbers(saved(ids), season));
    expect(show.cards.map((c) => c.big)).toEqual(['8 hearings. 37 of 40.', 'Top action items', 'In 12 days.']);
    expect(show.cards[0]!.sub).toBe('6 perfect, 1 of ' + season.reduce((sum, c) => sum + extrasOf(c).list.length, 0) + ' extras.');
    expect(show.cards[1]!.list).toEqual(['Rename "Direct" to "Unknown" (Hunter)', 'Run a holdout test: turn the ads off somewhere and compare (Remi)']);
    expect(show.cards[2]).toMatchObject({ line: 'Three.', pose: 'smug' });
    expect(show.credit).toBe(recap.credit);
    // One case, no dates and nothing shipped: singular words, the card's other wording and the list's "none" line.
    const bare = recapShow(recap, { ...recapNumbers(saved(['direct-traffic'], { noDates: true }), season), shipped: [] });
    expect(bare.cards[0]!.big).toBe('1 hearing. 5 of 5.');
    expect(bare.cards[1]).toMatchObject({ sub: 'Nothing shipped.' });
    expect(bare.cards[1]!.list).toBeUndefined();
    expect(bare.cards[2]).toMatchObject({ big: 'No dates.', line: 'Four.' });
    expect(recapShow(recap, { ...recapNumbers(saved(['direct-traffic']), season) }).cards[2]!.big).toBe('In 1 day.');
  });

  it('says what is wrong with a recap', () => {
    const cast = season[season.length - 1]!.cast;
    expect(recapProblems(recap, cast)).toEqual([]);
    const bad: Recap = {
      ...recap,
      by: 'nobody',
      cards: [{ big: '{closed} and {wins}', line: 'One.' }, { big: 'In {days|day|days}.', line: 'No other wording.' }],
      credit: { ...recap.credit, models: [{ id: 'a', label: 'A', shares: [['You', 60]], line: 'x' }], rerun: { ...recap.credit.rerun, shares: [['You', 60]] } },
    };
    const said = recapProblems(bad, cast).join('\n');
    expect(said).toContain('"nobody"');
    expect(said).toContain('{wins}');
    expect(said).toContain('unknown');
    expect(said).toContain('two models');
    expect(said).toContain('100%');
    // A costume has only the poses it lists.
    const costume = Object.entries(cast).find(([, ch]) => ch.poses && !ch.poses.includes('think'))!;
    expect(recapProblems({ ...recap, by: costume[0], cards: [{ big: 'Hi', line: 'One.', pose: 'think' }] }, cast).join()).toContain('"think"');
  });

  it('is played from the numbers of the case\'s own season', () => {
    const last = season[season.length - 1]!;
    expect(seasonRecap(saved(ids), last.id, recap).cards[0]!.big).toBe('8 hearings. 37 of 40.');
    // A main-story case would count the main story, never an expansion.
    expect(seasonRecap(saved(ids), MAIN_IDS[0]!, recap).cards[0]!.big).toContain('24 hearings');
  });

  it('is offered on the title once every case of the expansion is closed, and Series C has one', () => {
    expect(recaps(saved(ids.slice(0, -1)))).toEqual([]);
    const open = recaps(saved(ids));
    expect(open.length).toBe(1);
    expect(open[0]!.name).toBe('Series C');
    expect(open[0]!.who.id).toMatch(/^hunch/);
    expect(open[0]!.show.cards.length).toBeGreaterThanOrEqual(5);
    // Not before the main story is closed, whatever else the save says.
    mem.set(SAVE, JSON.stringify({ version: 1, completed: ids, checkpoint: null, settings: { textSpeed: 'normal', shake: true } }));
    expect(recaps(new Store())).toEqual([]);
  });
});
