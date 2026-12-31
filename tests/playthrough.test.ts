/**
 * Plays every case, and every New Game+ copy, through the real engine (`Game`) with a scripted
 * stand-in for the View. It catches what the data validator cannot: crashes, soft-locks (a case
 * that never ends), retries after a game over that go wrong, and saved games that do not resume.
 *
 * - clean: the right answer every time.
 * - chaos: at every question, a hint first, then one wrong answer, then the right one; every
 *   statement pressed, defined and watched; bonus objections presented. Game overs happen and
 *   are retried.
 * - fix: the other action item at every verdict with choices, so later cases take the other branch.
 * - resume: quit partway, Continue from the saved checkpoint, and finish. Repeated through the case.
 */
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { CASES, EXPANSIONS, PLUS_CASES, PLUS_INTRO } from '../src/data/cases';
import { seniorCase } from '../src/data/senior';
import { Game } from '../src/engine/game';
import { partCheckpoint, partsOf } from '../src/engine/parts';
import { readCopy, Store } from '../src/engine/save';
import type { Answer, Case, CrossExam, Statement, Step } from '../src/engine/types';
import { extrasOf, pollCounts, walkSteps } from '../src/engine/walk';
import intentFixture from './fixtures/intent';
import journeyFixture from './fixtures/journey';
import triageFixture from './fixtures/triage';
import { Quit, readingTime, type View } from '../src/ui/view';

const mem = new Map<string, string>();
/** An empty browser: no storage, and nothing listening. */
const blank = () => {
  mem.clear();
  vi.stubGlobal('localStorage', { getItem: (k: string) => mem.get(k) ?? null, setItem: (k: string, v: string) => void mem.set(k, v), removeItem: (k: string) => void mem.delete(k) });
  vi.stubGlobal('window', Object.assign(new EventTarget(), { setTimeout, clearTimeout }));
  vi.stubGlobal('document', Object.assign(new EventTarget(), { visibilityState: 'visible' }));
};
beforeEach(blank);

type Mode = 'clean' | 'chaos';
type Of<T extends Step['t']> = Extract<Step, { t: T }>;

/** Every step in a case, nested ones and the rescue included. */
function stepsOf(c: Case): Step[] {
  const out: Step[] = [];
  walkSteps([...c.steps, ...(c.rescue?.steps ?? [])], (s) => out.push(s));
  return out;
}

/** A statement and everything it adds when pressed, in order. */
const withAdds = (list: Statement[]): Statement[] => list.flatMap((s) => [s, ...(s.adds ? withAdds([s.adds]) : [])]);

/** Stops a case that never ends. Each case needs a few thousand view calls at most. */
const LIMIT = 60_000;

/** A View that plays the case it is given. `quitAt` quits at that many view calls. */
function player(c: Case, mode: Mode, opts: { quitAt?: number; fix?: number; wrongCut?: boolean } = {}) {
  const steps = stepsOf(c);
  let calls = 0;
  let held: string[] = [];
  let tried: string[] = [];
  let spot = 'overview';
  let seen: string[] = [];
  const turns = new Map<string, number>();
  const log: string[] = [];

  const tick = (what: string, canQuit = false) => {
    if (++calls > LIMIT) throw new Error(`soft-lock: over ${LIMIT} view calls (last: ${what}; last lines: ${log.slice(-3).join(' | ')})`);
    if (canQuit && opts.quitAt !== undefined && calls >= opts.quitAt) throw new Quit();
  };
  /** Chaos at each question: 0 asks for a hint, 1 gives a wrong answer, then the right one. */
  const turn = (key: string) => {
    const n = turns.get(key) ?? 0;
    turns.set(key, n + 1);
    return mode === 'chaos' ? n : 2;
  };
  const wrongItem = (right: string) => held.find((id) => id !== right && !tried.includes(id));
  const find = <T extends Step['t']>(t: T, match: (s: Of<T>) => boolean): Of<T> => {
    const s = steps.find((x): x is Of<T> => x.t === t && match(x as Of<T>));
    if (!s) throw new Error(`no ${t} step matches what the view was shown`);
    return s;
  };

  let cross: CrossExam | null = null;
  let done = new Set<string>();
  let shown = new Map<Statement, number>();

  const quiet = () => tick('quiet');
  const view = {
    get seenIds() { return seen; },
    get currentSpot() { return spot; },
    preload: quiet, tip: quiet, setRescued: quiet, setRoom: quiet, setSeason: quiet, setSidekick: quiet, setCredibility: quiet,
    setGoal: quiet, setIdle: quiet, setMood: quiet, setMusic: quiet, setHeat: quiet, setLocks: quiet, setLooking: quiet, show: quiet, sfx: quiet,
    beginCase(s: string, sn: string[]) { spot = s; seen = sn; },
    setEvidence(list: { id: string }[]) { held = list.map((e) => e.id); seen = [...new Set([...seen, ...held])]; },
    setTried(t: string[]) { tried = t; },
    setSpot(s: string) { spot = s; },
    async say(_w: unknown, text: string) { tick('say', true); log.push(text); },
    async slack() { tick('slack'); },
    async seasonCard() { tick('seasonCard'); },
    async caseCard() { tick('caseCard'); },
    async verdict() { tick('verdict'); },
    async film() { tick('film'); return true; }, endFilm: quiet,
    async picture() { tick('picture'); log.push('[picture]'); },
    async shout() { tick('shout'); },
    async react() { tick('react'); },
    async tension() { tick('tension'); },
    async breakdown() { tick('breakdown'); },
    async slam() { tick('slam'); },
    async hurt() { tick('hurt'); },
    async watch() { tick('watch'); },
    async versus() { tick('versus'); },
    async slideReveal() { tick('slideReveal'); },
    async journeyReveal() { tick('journeyReveal'); },
    async triageReveal() { tick('triageReveal'); },
    async credits() { tick('credits'); },
    async unwrapped(show: { title: string }) { tick('unwrapped'); log.push(`[recap: ${show.title}]`); },
    async preread() { tick('preread'); return 'read' as const; },
    async message(_k: string, _t: string, _b: string, _btn: string, tone?: string) { tick('message'); log.push(`[${tone ?? 'win'}]`); return 'ok'; },
    async caseClosed(_t: string, _x: string, cr: number, m: number, _d: unknown, more: { choices: { id: string }[] | null }) {
      tick('caseClosed');
      log.push(`[credibility ${cr}/${m}]`);
      return { fix: more.choices?.length ? more.choices[(opts.fix ?? 0) % more.choices.length]!.id : null, next: false };
    },
    async banner(kind: string, title: string) {
      tick('banner');
      // A new run of a cross-examination (also after a game over) starts with nothing pressed.
      if (kind === 'Cross-Examination') {
        cross = find('cross', (x) => x.title === title);
        done = new Set();
        shown = new Map();
      }
    },

    async statement(_w: unknown, text: string, index: number, total: number) {
      tick('statement', true);
      if (!cross) throw new Error('a statement before any cross-examination');
      const all = withAdds(cross.statements);
      const st = all.find((s) => s.text === text || s.drift?.includes(text));
      if (!st) throw new Error(`statement not in "${cross.title}": ${text}`);
      shown.set(st, (shown.get(st) ?? 0) + 1);
      const once = (what: string) => (done.has(`${index}:${what}`) ? false : (done.add(`${index}:${what}`), true));
      const target = all.find((s) => s.contradiction) ?? all.find((s) => s.define?.answers);
      if (!target) throw new Error(`nothing breaks "${cross.title}"`);
      // Press to hear added testimony or pick up evidence; in chaos, try everything.
      if ((mode === 'chaos' || st.adds || st.press.some((s) => s.t === 'gain' || s.t === 'update')) && once('press')) return { kind: 'press' as const };
      if (st.define && (mode === 'chaos' || st.define.answers) && once('define')) return { kind: 'define' as const };
      if (mode === 'chaos' && once('watch')) return { kind: 'watch' as const };
      if (mode === 'chaos' && st.bonus && once('bonus')) return { kind: 'present' as const, ...st.bonus.answer };
      // The right chart with no cut chosen: a statement with `wrongCut` lets it go for free.
      if ((mode === 'chaos' || opts.wrongCut) && st.wrongCut && st.contradiction?.view && once('wrongCut')) return { kind: 'present' as const, evidence: st.contradiction.evidence };
      if (index < total - 1 && once('passed')) return { kind: 'next' as const };
      if (st !== target) return { kind: 'next' as const };
      const t = turn(`x:${cross.title}`);
      if (t === 0) return { kind: 'hint' as const };
      const wrong = t === 1 && wrongItem(target.contradiction?.evidence ?? target.define!.answers!);
      if (wrong) return { kind: 'present' as const, evidence: wrong };
      if (target.drift && (shown.get(st) ?? 0) < 2) return { kind: 'next' as const };
      return { kind: 'present' as const, ...(target.contradiction ?? { evidence: target.define!.answers! }) };
    },

    async choose(_a: unknown, prompt: string) {
      tick('choose', true);
      const answers: Answer[] = steps.flatMap((s) => (s.t === 'present' && s.prompt === prompt ? [s.answer, ...(s.also ?? [])] : s.t === 'locks' ? s.blocks.filter((b) => b.prompt === prompt).map((b) => b.answer) : []));
      const right = answers.find((a) => held.includes(a.evidence));
      if (!right) throw new Error(`asked "${prompt}", but holds none of ${answers.map((a) => a.evidence).join(', ') || 'no answer'} (holds ${held.join(', ')})`);
      const t = turn(`p:${prompt}`);
      if (t === 0) return { kind: 'hint' as const };
      const wrong = t === 1 && wrongItem(right.evidence);
      if (wrong) return { kind: 'present' as const, evidence: wrong };
      return { kind: 'present' as const, ...right };
    },

    async reconcile(s: { prompt: string }) {
      tick('reconcile', true);
      const r = find('reconcile', (x) => x.prompt === s.prompt);
      const t = turn(`r:${s.prompt}`);
      if (t === 0) return { kind: 'hint' as const };
      if (t === 1) return { kind: 'pair' as const, left: r.answer[0], right: `${r.answer[1]}-not` };
      return { kind: 'pair' as const, left: r.answer[0], right: r.answer[1] };
    },
    async chartCrime(s: { prompt: string }) {
      tick('chartCrime', true);
      const right = [find('chartcrime', (x) => x.prompt === s.prompt).answer].flat();
      const t = turn(`c:${s.prompt}`);
      if (t === 0) return { kind: 'hint' as const };
      if (t === 1) return { kind: 'part' as const, part: right.includes('foot') ? 'title' : 'foot' };
      return { kind: 'part' as const, part: right[0]! };
    },
    async join(s: { prompt: string }) {
      tick('join', true);
      const j = find('join', (x) => x.prompt === s.prompt);
      const t = turn(`j:${s.prompt}`);
      if (t === 0) return { kind: 'hint' as const };
      if (t === 1) return { kind: 'pair' as const, left: j.tables[0].head.find((h) => h !== j.answer[0]) ?? j.answer[0], right: j.answer[1] };
      return { kind: 'pair' as const, left: j.answer[0], right: j.answer[1] };
    },
    async testify(s: { prompt: string }) {
      tick('testify', true);
      const q = steps.flatMap((x) => (x.t === 'testify' ? x.questions : [])).find((x) => x.ask === s.prompt);
      if (!q) throw new Error(`no question "${s.prompt}"`);
      const ok = q.answers.findIndex((a) => a.ok);
      const t = turn(`t:${s.prompt}`);
      if (t === 0) return { kind: 'hint' as const };
      if (t === 1) return { kind: 'answer' as const, index: ok === 0 ? 1 : 0 };
      return { kind: 'answer' as const, index: ok };
    },
    async vote(s: { prompt: string; title: string }) {
      tick('vote', true);
      const n = pollCounts(find('vote', (x) => x.prompt === s.prompt && x.title === s.title));
      const t = turn(`v:${s.title}`);
      if (t === 0) return { kind: 'hint' as const };
      if (t === 1) return n.wrong.length ? { kind: 'stand' as const } : { kind: 'object' as const, target: 'total' };
      return n.wrong.length ? { kind: 'object' as const, target: n.wrong[0]! } : { kind: 'stand' as const };
    },
    async journey(s: { prompt: string; teller: { id: string } | null; touches: unknown[]; tried?: string[] }) {
      tick('journey', true);
      // A teller is named by cast key, and the character under it may be the season's wardrobe (`brad` is `brad_c`).
      const j = find('journey', (x) => x.prompt === s.prompt && (x.teller ? (c.cast[x.teller]?.id ?? x.teller) : null) === (s.teller?.id ?? null));
      const right = [j.answer].flat();
      const t = turn(`y:${s.teller?.id ?? ''}#${s.prompt}`);
      if (t === 0) return { kind: 'hint' as const };
      const wrong = s.touches.findIndex((_, i) => !right.includes(i) && !s.tried?.includes(String(i)));
      if (t === 1 && wrong >= 0) return { kind: 'card' as const, index: wrong };
      return { kind: 'card' as const, index: right[0]! };
    },
    async triage(s: { prompt: string }) {
      tick('triage', true);
      const right = find('triage', (x) => x.prompt === s.prompt).insights.map((x) => x.keep);
      const t = turn(`i:${s.prompt}`);
      if (t === 0) return { kind: 'hint' as const };
      return { kind: 'sorted' as const, keep: t === 1 ? right.map((k, i) => (i === 0 ? !k : k)) : right };
    },
    async intent(s: { prompt: string }) {
      tick('intent', true);
      const right = find('intent', (x) => x.prompt === s.prompt).gaps.map((g) => g.options.findIndex((o) => o.ok));
      const t = turn(`g:${s.prompt}`);
      if (t === 0) return { kind: 'hint' as const };
      return { kind: 'goal' as const, picks: t === 1 ? right.map((p, i) => (i === 0 ? (p === 0 ? 1 : 0) : p)) : right };
    },
    async accuse(s: { prompt: string; slots: { options: string[] }[] }) {
      tick('accuse', true);
      const a = find('accuse', (x) => x.prompt === s.prompt);
      const t = turn(`a:${s.prompt}`);
      if (t === 0) return { kind: 'hint' as const };
      if (t === 1) return { kind: 'accuse' as const, picks: s.slots.map((sl, i) => sl.options.find((o) => o !== a.answer[i]) ?? a.answer[i]!) };
      return { kind: 'accuse' as const, picks: a.answer };
    },

    // Look at everything everywhere, then leave. New actions open as leads settle, so places are revisited.
    rooms: new Set<string>(),
    looks: 0,
    async investigate(s: { place: string; pins: { id: string; done: boolean }[]; talks: { id: string; done: boolean }[]; moves: { id: string; name: string }[]; leave: string | null }) {
      tick('investigate', true);
      if (++this.looks > 1000) throw new Error(`soft-lock: an investigation that never ends (in ${s.place})`);
      const next = [...s.pins.map((p) => ({ kind: 'examine' as const, ...p })), ...s.talks.map((p) => ({ kind: 'talk' as const, ...p }))].find((x) => !x.done);
      if (next) {
        this.rooms.clear();
        return { kind: next.kind, id: next.id };
      }
      this.rooms.add(s.place);
      const move = s.moves.find((m) => !this.rooms.has(m.name));
      if (move) return { kind: 'move' as const, id: move.id };
      this.rooms.clear();
      if (s.leave) return { kind: 'leave' as const, id: '' };
      throw new Error(`soft-lock: everything examined in every place, and no way to leave (${s.place})`);
    },
  };
  return { view: view as unknown as View, log };
}

async function play(c: Case, mode: Mode, opts: { fix?: number; wrongCut?: boolean } = {}) {
  const store = new Store();
  const p = player(c, mode, opts);
  await new Game(p.view, c, store).play();
  return { store, log: p.log };
}

/** Test fixtures are played like any case (see `tests/fixtures/`). */
const FIXTURES: Case[] = [journeyFixture, triageFixture, intentFixture];

describe.each([...CASES, ...PLUS_CASES, ...FIXTURES].map((c) => [c.id, c] as const))('%s', (_id, c) => {
  it('plays to the verdict with the right answers', async () => {
    const { store, log } = await play(c, 'clean');
    expect(store.isCompleted(c.id)).toBe(true);
    expect(log).not.toContain('[lose]');
    // What really happened is shown once, whichever way the case was broken, and in New Game+ too.
    if (!FIXTURES.includes(c)) expect(log.filter((x) => x === '[picture]').length).toBe(1);
  });

  it('survives hints, wrong answers and game overs', async () => {
    const { store } = await play(c, 'chaos');
    expect(store.isCompleted(c.id)).toBe(true);
  });

  it('plays the other action item at every verdict', async () => {
    const { store } = await play(c, 'clean', { fix: 1 });
    expect(store.isCompleted(c.id)).toBe(true);
  });

  it('continues from a quit anywhere in the case', async () => {
    const problems: string[] = [];
    for (let at = 1; ; at += 5) {
      mem.clear();
      const store = new Store();
      try {
        await new Game(player(c, 'clean', { quitAt: at }).view, c, store).play();
        break; // finished before the quit point: every point has been tried
      } catch (e) {
        if (!(e instanceof Quit)) throw e;
      }
      const cp = store.checkpoint;
      if (!cp) {
        problems.push(`quit at view call ${at}: nothing saved`);
        continue;
      }
      try {
        await new Game(player(c, 'clean').view, c, store).play(cp);
        if (!store.isCompleted(c.id)) problems.push(`continue from step ${cp.step}: not closed`);
      } catch (e) {
        problems.push(`continue from step ${cp.step}: ${(e as Error).message}`);
      }
    }
    expect(problems).toEqual([]);
  });

  it('plays to the verdict from every part in its case file, and keeps the grade it had', async () => {
    const parts = partsOf(c);
    const problems: string[] = [];
    for (const [i, part] of parts.entries()) {
      for (const mode of ['clean', 'chaos'] as const) {
        blank();
        const store = new Store();
        store.complete(c.id);
        store.setBest(c.id, 1);
        try {
          await new Game(player(c, mode).view, c, store).play(partCheckpoint(c, part, store), 'From here.');
          if (store.bestOf(c.id) !== 1) problems.push(`part ${i + 1}: the grade changed`);
          if (store.checkpoint) problems.push(`part ${i + 1}: a saved game is left behind`);
        } catch (e) {
          problems.push(`part ${i + 1} (${part.kind}, step ${part.from}), ${mode}: ${(e as Error).message}`);
        }
      }
    }
    expect(problems).toEqual([]);
    // Every extra is found in exactly one part (the pre-read is offered at the start, before any of them).
    expect(parts.flatMap((p) => p.extras).sort()).toEqual(extrasOf(c).list.map((e) => e.id).filter((id) => id !== 'preread').sort());
    expect(parts.length).toBeGreaterThan(1);
  });

  it('remembers that a run began at a part, through a quit and a game over', async () => {
    const part = partsOf(c)[1]!;
    const store = new Store();
    store.complete(c.id);
    const cp = partCheckpoint(c, part, store);
    await new Game(player(c, 'clean', { quitAt: 3 }).view, c, store).play(cp).catch((e) => { if (!(e instanceof Quit)) throw e; });
    if (store.checkpoint) expect(store.checkpoint.part).toBe(true);
    const copy = readCopy(store.copy());
    expect(copy?.data.checkpoint?.part).toBe(store.checkpoint?.part);
  });
});

describe.each(CASES.map((c) => [c.id, seniorCase(c)] as const))('%s on Senior', (_id, c) => {
  it('is closed with the same answers, for the same grade, and is marked', async () => {
    const { store, log } = await play(c, 'clean');
    expect(store.isCompleted(c.id)).toBe(true);
    expect(store.bestOf(c.id)).toBe(5);
    expect(store.isSenior(c.id)).toBe(true);
    expect(log).not.toContain('[lose]');
  });

  it('survives hints that cost a bar, wrong answers and game overs', async () => {
    const { store } = await play(c, 'chaos');
    expect(store.isCompleted(c.id)).toBe(true);
    expect(store.bestOf(c.id)).toBeLessThanOrEqual(5);
  });

  it('stays on Senior through a quit, a saved copy and a part', async () => {
    const store = new Store();
    await new Game(player(c, 'clean', { quitAt: 6 }).view, c, store).play().catch((e) => { if (!(e instanceof Quit)) throw e; });
    expect(store.checkpoint?.senior).toBe(true);
    expect(readCopy(store.copy())?.data.checkpoint?.senior).toBe(true);
    const part = partCheckpoint(c, partsOf(c)[1]!, store);
    expect([part.senior, part.credibility]).toEqual([true, 3]);
    blank();
    const again = new Store();
    await new Game(player(c, 'clean').view, c, again).play(part);
    // A part is not the whole case.
    expect(again.isSenior(c.id)).toBe(false);
  });

  it('never asks for either of the two extra items', () => {
    const extra = Object.keys(c.evidence).filter((id) => id.startsWith('senior_'));
    expect(extra.length).toBe(2);
    expect(extra.every((id) => c.startingEvidence.includes(id))).toBe(true);
    const asked = JSON.stringify([c.steps, c.rescue ?? null]);
    for (const id of extra) expect(asked.includes(id)).toBe(false);
  });
});

it('lets the right chart with the wrong cut go for free on a statement with wrongCut', async () => {
  const c = CASES.find((x) => x.id === 'how-heard')!;
  const { log } = await play(c, 'clean', { wrongCut: true });
  expect(log).toContain('That is everyone at once, and Brad said every device. Change the view, then present. (No Credibility lost.)');
  expect(log).toContain('[credibility 5/5]');
});

it('plays the New Game+ opening scene', async () => {
  const { store } = await play(PLUS_INTRO, 'clean');
  expect(store.isCompleted(PLUS_INTRO.id)).toBe(true);
});

it('hands the pre-registration over early in Series C Case 7 when the holdout was shipped in Case 6', async () => {
  const c = CASES.find((x) => x.id === 'holdout-early')!;
  const early = 'You asked for a holdout in September. Here is the plan I wrote first.';
  for (const [fix, has] of [['holdout', true], ['dedupe', false]] as const) {
    mem.clear();
    const store = new Store();
    store.setFix('agency-180', fix);
    const p = player(c, 'clean');
    await new Game(p.view, c, store).play();
    expect(store.isCompleted(c.id)).toBe(true);
    expect(p.log.includes(early), `shipped ${fix}`).toBe(has);
  }
});

describe('the Series D finale', () => {
  const c = CASES.find((x) => x.id === 'analyst-after')!;

  it('reads the action items shipped in Cases I, II and III in its closing checklist', async () => {
    const lines: Record<string, Record<string, string>> = {
      'three-reports': { definitions: 'All 214 definitions are out of the archive', tombstone: 'Every dead file says that it is dead', evals: 'Twenty questions, every morning' },
      'overnight-insights': { swap: 'built beside the old one', wobble: 'Wobble! Still standing!', three: 'I get three insights each morning' },
      'six-month-trial': { limits: 'Every goal has a "but" now', review: 'A person has read every price change', onegoal: 'One page, one goal, one date' },
    };
    for (const [id, byChoice] of Object.entries(lines)) {
      const end = CASES.find((x) => x.id === id)!.steps.find((x) => x.t === 'end');
      expect(end?.t === 'end' ? end.choices?.map((ch) => ch.id) : [], id).toEqual(Object.keys(byChoice));
    }
    for (const n of [0, 1, 2]) {
      mem.clear();
      const store = new Store();
      for (const [id, byChoice] of Object.entries(lines)) store.setFix(id, Object.keys(byChoice)[n]!);
      const p = player(c, 'clean');
      await new Game(p.view, c, store).play();
      expect(store.isCompleted(c.id)).toBe(true);
      for (const byChoice of Object.values(lines))
        Object.values(byChoice).forEach((text, i) => expect(p.log.some((l) => l.includes(text)), `choice ${n}: "${text}"`).toBe(i === n));
      expect(p.log.some((l) => l.includes('is still on the list'))).toBe(false);
    }
    // Nothing shipped (a save that skipped a verdict's choice): every line says so, and the case still closes.
    mem.clear();
    const store = new Store();
    const p = player(c, 'clean');
    await new Game(p.view, c, store).play();
    expect(p.log.filter((l) => l.includes('is still on the list')).length).toBe(3);
  });
});

describe('the Series C finale', () => {
  const c = CASES.find((x) => x.id === 'hunch-attribution')!;

  it('reads the action items shipped in Cases 1, 4 and 6 in its closing checklist', async () => {
    const lines: Record<string, Record<string, string>> = {
      'direct-traffic': { querystring: 'Every redirect keeps its query string', datatest: 'tested against tagged sessions every week', unknown: 'is called "Unknown" now' },
      'email-closed': { tensec: 'first 10 seconds after delivery are ignored', honeypot: 'has caught 11,900 scanners', opens: 'reports opens now' },
      'agency-180': { dedupe: 'de-duplicated before it reaches this room', orderids: 'sends our order IDs', holdout: 'A holdout test, read once, at the end' },
    };
    // Every choice of every case is one the case really offers.
    for (const [id, byChoice] of Object.entries(lines)) {
      const end = CASES.find((x) => x.id === id)!.steps.find((x) => x.t === 'end');
      expect(end?.t === 'end' ? end.choices?.map((ch) => ch.id) : [], id).toEqual(Object.keys(byChoice));
    }
    for (const n of [0, 1, 2]) {
      mem.clear();
      const store = new Store();
      for (const [id, byChoice] of Object.entries(lines)) store.setFix(id, Object.keys(byChoice)[n]!);
      const p = player(c, 'clean');
      await new Game(p.view, c, store).play();
      expect(store.isCompleted(c.id)).toBe(true);
      for (const byChoice of Object.values(lines))
        Object.values(byChoice).forEach((text, i) => expect(p.log.some((l) => l.includes(text)), `choice ${n}: "${text}"`).toBe(i === n));
      expect(p.log.some((l) => l.includes('still on the list'))).toBe(false);
    }
    // Nothing shipped (a save that skipped a verdict's choice): every line says so, and the case still closes.
    mem.clear();
    const store = new Store();
    const p = player(c, 'clean');
    await new Game(p.view, c, store).play();
    expect(p.log.filter((l) => l.includes('still on the list')).length).toBe(3);
  });

  it("ends on the season's closing card, after the verdict, and its case study does not", async () => {
    const kinds = c.steps.map((x) => x.t);
    expect(kinds.indexOf('wrap')).toBe(kinds.indexOf('end') + 1);
    expect(kinds.indexOf('wrap')).toBe(kinds.length - 1);
    const study = PLUS_CASES.find((x) => x.plusOf === c.id)!;
    expect(study.steps.some((x) => x.t === 'wrap')).toBe(false);
    // Only the last case of an expansion wraps its season up.
    const last = new Set(EXPANSIONS.map((e) => e.cases[e.cases.length - 1]?.id));
    for (const x of [...CASES, ...PLUS_CASES]) if (x.steps.some((y) => y.t === 'wrap')) expect(last.has(x.id), x.id).toBe(true);
    mem.clear();
    const p = player(c, 'clean');
    await new Game(p.view, c, new Store()).play();
    // The recap comes last of all, after the closing card and its one last beat, and is shown once.
    expect(p.log.slice(-2)).toEqual(['The sign stays at 1.', '[recap: Your Series C, Unwrapped]']);
    expect(p.log.filter((l) => l.startsWith('[recap')).length).toBe(1);
    mem.clear();
    const s2 = player(study, 'clean');
    await new Game(s2.view, study, new Store()).play();
    expect(s2.log.some((l) => l.startsWith('[recap'))).toBe(false);
  });
});

it('gives auto-play enough time for a line', () => {
  const long = 'x'.repeat(120);
  for (const speed of ['slow', 'normal', 'fast'] as const) {
    expect(readingTime(long, speed)).toBeGreaterThan(readingTime('Yes.', speed));
    expect(readingTime('Yes.', speed)).toBeGreaterThan(400);
  }
  // About 24 characters a second at the middle speed: an easy pace for subtitles is 15 to 25.
  expect(readingTime(long, 'normal')).toBeGreaterThan((120 / 25) * 1000);
  expect(readingTime(long, 'slow')).toBeGreaterThan(readingTime(long, 'fast') * 2);
});
