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
import { CASES, PLUS_CASES, PLUS_INTRO } from '../src/data/cases';
import { Game } from '../src/engine/game';
import { Store } from '../src/engine/save';
import type { Answer, Case, CrossExam, Statement, Step } from '../src/engine/types';
import { pollCounts, walkSteps } from '../src/engine/walk';
import { Quit, type View } from '../src/ui/view';

const mem = new Map<string, string>();
beforeEach(() => {
  mem.clear();
  vi.stubGlobal('localStorage', { getItem: (k: string) => mem.get(k) ?? null, setItem: (k: string, v: string) => void mem.set(k, v), removeItem: (k: string) => void mem.delete(k) });
  vi.stubGlobal('window', Object.assign(new EventTarget(), { setTimeout, clearTimeout }));
  vi.stubGlobal('document', Object.assign(new EventTarget(), { visibilityState: 'visible' }));
});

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
function player(c: Case, mode: Mode, opts: { quitAt?: number; fix?: number } = {}) {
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
    setGoal: quiet, setIdle: quiet, setMood: quiet, setMusic: quiet, setLocks: quiet, setLooking: quiet, show: quiet, sfx: quiet,
    beginCase(s: string, sn: string[]) { spot = s; seen = sn; },
    setEvidence(list: { id: string }[]) { held = list.map((e) => e.id); seen = [...new Set([...seen, ...held])]; },
    setTried(t: string[]) { tried = t; },
    setSpot(s: string) { spot = s; },
    async say(_w: unknown, text: string) { tick('say', true); log.push(text); },
    async slack() { tick('slack'); },
    async seasonCard() { tick('seasonCard'); },
    async shout() { tick('shout'); },
    async react() { tick('react'); },
    async breakdown() { tick('breakdown'); },
    async slam() { tick('slam'); },
    async hurt() { tick('hurt'); },
    async watch() { tick('watch'); },
    async versus() { tick('versus'); },
    async slideReveal() { tick('slideReveal'); },
    async credits() { tick('credits'); },
    async preread() { tick('preread'); return 'read' as const; },
    async message(_k: string, _t: string, _b: string, _btn: string, tone?: string) { tick('message'); log.push(`[${tone ?? 'win'}]`); return 'ok'; },
    async caseClosed(_t: string, _x: string, _cr: number, _m: number, _d: unknown, more: { choices: { id: string }[] | null }) {
      tick('caseClosed');
      return more.choices?.length ? more.choices[(opts.fix ?? 0) % more.choices.length]!.id : null;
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
      const answers: Answer[] = steps.flatMap((s) => (s.t === 'present' && s.prompt === prompt ? [s.answer] : s.t === 'locks' ? s.blocks.filter((b) => b.prompt === prompt).map((b) => b.answer) : []));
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

async function play(c: Case, mode: Mode, opts: { fix?: number } = {}) {
  const store = new Store();
  const p = player(c, mode, opts);
  await new Game(p.view, c, store).play();
  return { store, log: p.log };
}

describe.each([...CASES, ...PLUS_CASES].map((c) => [c.id, c] as const))('%s', (_id, c) => {
  it('plays to the verdict with the right answers', async () => {
    const { store, log } = await play(c, 'clean');
    expect(store.isCompleted(c.id)).toBe(true);
    expect(log).not.toContain('[lose]');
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
});

it('plays the New Game+ opening scene', async () => {
  const { store } = await play(PLUS_INTRO, 'clean');
  expect(store.isCompleted(PLUS_INTRO.id)).toBe(true);
});
