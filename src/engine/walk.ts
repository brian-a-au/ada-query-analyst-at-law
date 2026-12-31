import type { Answer, Case, Character, Insight, Intent, Investigate, Journey, JourneyModel, Pose, Presented, Recap, RecapCard, RecapModel, Reply, Statement, Step, Touch, Triage } from './types';

/** The callout used when a script does not name its own. */
export const SHOUTS = {
  press: 'HOLD IT!',
  objection: 'OBJECTION!',
  present: 'TAKE A LOOK!',
  same: 'SAME NUMBER!',
  differ: 'DOES NOT TIE OUT!',
  crime: 'CHART CRIME!',
  whys: 'BECAUSE!',
  locks: 'MEETING DECLINED!',
  join: 'ONE TO ONE!',
  contradiction: 'CONTRADICTION!',
  recount: 'RECOUNT!',
  accuse: 'I ACCUSE!',
  journey: 'DOES NOT COUNT!',
  triage: 'STILL STANDING!',
  intent: 'PUT IT IN WRITING!',
} as const;

/**
 * A poll's two counts: what the screen shows (every row), and a fair count (each voter's last row).
 * `wrong` lists the numbers on screen that are off: suspects, and "total" for the vote total.
 */
export function pollCounts(v: { suspects: string[]; ballots: [string, string, string][] }) {
  const zero = () => Object.fromEntries(v.suspects.map((s) => [s, 0])) as Record<string, number>;
  const shown = zero();
  for (const [, , choice] of v.ballots) shown[choice] = (shown[choice] ?? 0) + 1;
  const last = new Map<string, string>();
  for (const [, voter, choice] of v.ballots) last.set(voter, choice);
  const fair = zero();
  for (const choice of last.values()) fair[choice] = (fair[choice] ?? 0) + 1;
  const wrong = [...v.suspects.filter((s) => shown[s] !== fair[s]), ...(v.ballots.length !== last.size ? ['total'] : [])];
  return { shown, fair, shownTotal: v.ballots.length, fairTotal: last.size, wrong };
}

/**
 * Joins two tables on one column each, the way a database would: every left row is paired with every
 * right row whose key is equal. `dup` marks result rows whose left row came out more than once.
 */
export function joinRows(left: { head: string[]; rows: string[][] }, right: { head: string[]; rows: string[][] }, lk: string, rk: string) {
  const li = left.head.indexOf(lk);
  const ri = right.head.indexOf(rk);
  const out: { left: number; cells: string[] }[] = [];
  left.rows.forEach((l, i) => right.rows.forEach((r) => {
    if (li >= 0 && ri >= 0 && l[li] === r[ri]) out.push({ left: i, cells: [...l, ...r.filter((_, j) => j !== ri)] });
  }));
  const times = new Map<number, number>();
  for (const o of out) times.set(o.left, (times.get(o.left) ?? 0) + 1);
  return {
    head: [...left.head, ...right.head.filter((_, j) => j !== ri)],
    rows: out.map((o) => ({ cells: o.cells, dup: (times.get(o.left) ?? 0) > 1 })),
    /** Left rows with no match at all. */
    unmatched: left.rows.length - times.size,
  };
}

const STANDARD = { first: 'First touch', last: 'Last touch', linear: 'Linear' } as const;

/**
 * Each card's share of the credit under one model, 0 to 1. The standard models credit touches before the sale:
 * first touch the earliest, last touch the latest, linear all of them equally. Steps, the sale itself and anything
 * after it get nothing. `without` leaves cards out, as if they had never been recorded.
 */
export function journeyCredit(touches: Touch[], model: 'first' | 'last' | 'linear' | JourneyModel, without: number[] = []): number[] {
  if (typeof model !== 'string') return touches.map((_, i) => (without.includes(i) ? 0 : (model.credit[i] ?? 0)));
  const sale = touches.findIndex((t) => t.kind === 'sale');
  const able = touches.map((_, i) => i).filter((i) => (sale < 0 || i < sale) && (touches[i]!.kind ?? 'touch') === 'touch' && !without.includes(i));
  const credited = model === 'first' ? able.slice(0, 1) : model === 'last' ? able.slice(-1) : able;
  return touches.map((_, i) => (credited.includes(i) ? 1 / credited.length : 0));
}

/** A model's tab on the switcher: its name, each card's share, and a sentence saying where the credit goes. */
export interface ModelTab {
  id: string;
  label: string;
  credit: number[];
  note: string;
}

/** A share of the credit as it is printed: "100%", "33%". */
export const creditText = (share: number): string => `${Math.round(share * 100)}%`;

/**
 * "Last touch: 100% to card 3 (Email)." One short sentence per model, so where the credit goes is never told
 * by a colour on a card alone. Cards are named by their number in the row, which each card shows.
 */
function creditNote(label: string, touches: Touch[], credit: number[], more?: string): string {
  const got = touches.map((t, i) => ({ t, n: i + 1, share: credit[i] ?? 0 })).filter((x) => x.share > 0);
  const list = (l: string[]) => (l.length < 2 ? l.join('') : `${l.slice(0, -1).join(', ')} and ${l[l.length - 1]}`);
  const even = got.every((x) => Math.abs(x.share - got[0]!.share) < 0.001);
  const where =
    !got.length ? 'nothing here can be given credit'
    : got.length === 1 ? `${creditText(got[0]!.share)} to card ${got[0]!.n} (${got[0]!.t.channel})`
    : even ? `${creditText(got[0]!.share)} each to cards ${list(got.map((x) => String(x.n)))}`
    : list(got.map((x) => `${creditText(x.share)} to card ${x.n}`));
  return `${label}: ${where}.${more ? ` ${more}` : ''}`;
}

/**
 * The tabs of a journey's model switcher, worked out. Before the catch: the row as given. After it (`after`):
 * the `fixed` row if the step has one, else the same row with the caught card struck; a written-out model is
 * kept only if it says what it credits then.
 */
export function journeyTabs(j: Pick<Journey, 'touches' | 'models' | 'fixed'>, after?: { struck: number }): ModelTab[] {
  const row = after && j.fixed ? j.fixed : j.touches;
  const without = after && !j.fixed ? [after.struck] : [];
  const out: ModelTab[] = [];
  for (const m of j.models ?? (['first', 'last', 'linear'] as const)) {
    if (typeof m === 'string') {
      const credit = journeyCredit(row, m, without);
      out.push({ id: m, label: STANDARD[m], credit, note: creditNote(STANDARD[m], row, credit) });
    } else if (!after) out.push({ id: m.id, label: m.label, credit: journeyCredit(row, m), note: creditNote(m.label, row, m.credit, m.note) });
    else if (m.fixed) out.push({ id: m.id, label: m.label, credit: row.map((_, i) => (without.includes(i) ? 0 : (m.fixed![i] ?? 0))), note: creditNote(m.label, row, m.fixed, m.note) });
  }
  return out;
}

/**
 * The rules a journey must keep, as a list of what is wrong with it (the validator runs this). `held` is the
 * text of every evidence item the player can hold by then: each card's time and field values must be found in it,
 * so the row can be checked against the drive. In a teller's version the answer is the exception: it is the card
 * the evidence does not support (a value that is nowhere in it, the same card listed twice, or a touch after the sale).
 */
export function journeyProblems(j: Journey, held: string[], known: (id: string) => boolean = () => true): string[] {
  const bad: string[] = [];
  const norm = (s: string) => s.toLowerCase().replace(/\s+/g, ' ').trim();
  const text = held.map(norm);
  const inEvidence = (v: string) => text.some((d) => d.includes(norm(v)));
  const answers = [j.answer].flat();
  if (!answers.length) bad.push('no answer');
  for (const a of answers) if (!Number.isInteger(a) || a < 0 || a >= j.touches.length) bad.push(`answer ${a} is not a card (there are ${j.touches.length})`);
  if (j.touches.length < 2) bad.push('a journey needs two cards or more');
  if (j.teller && !known(j.teller)) bad.push(`teller "${j.teller}" is not in the cast`);
  const values = (t: Touch) => [t.when, ...t.fields.map((f) => f[1])];
  const same = (a: Touch, b: Touch) => norm(values(a).join('|')) === norm(values(b).join('|'));
  const sale = j.touches.findIndex((t) => t.kind === 'sale');
  const check = (row: Touch[], name: string, skip: number[]) =>
    row.forEach((t, i) => {
      if (skip.includes(i)) return;
      for (const v of values(t)) if (!inEvidence(v)) bad.push(`${name}[${i}] (${t.channel}, ${t.what}): "${v}" is in no evidence held by then`);
    });
  check(j.touches, 'touches', j.teller ? answers : []);
  if (j.fixed) check(j.fixed, 'fixed', []);
  if (j.teller)
    for (const a of answers) {
      const t = j.touches[a];
      if (!t) continue;
      const unsupported = values(t).some((v) => !inEvidence(v));
      const twice = j.touches.some((o, i) => i !== a && same(o, t));
      const late = sale >= 0 && a > sale;
      if (!unsupported && !twice && !late) bad.push(`touches[${a}] is the teller's own card, but the evidence supports all of it: give it a value the evidence does not have, list it twice, or put it after the sale`);
    }
  // The switcher has to teach something: two models that disagree about this journey.
  const tabs = journeyTabs(j);
  if (tabs.length < 2) bad.push('fewer than two models on the switcher');
  if (new Set(tabs.map((t) => t.credit.map((x) => x.toFixed(3)).join(','))).size < 2) bad.push('every model gives the same credit: change the journey or the models so at least two differ');
  const written = (j.models ?? []).filter((m): m is JourneyModel => typeof m !== 'string');
  for (const m of written) {
    const sums = [['credit', m.credit, j.touches.length], ...(m.fixed ? [['fixed', m.fixed, (j.fixed ?? j.touches).length]] : [])] as [string, number[], number][];
    for (const [k, list, n] of sums) {
      if (list.length !== n) bad.push(`model "${m.id}".${k} has ${list.length} shares for ${n} cards`);
      if (list.some((x) => x < 0) || Math.abs(list.reduce((s, x) => s + x, 0) - 1) > 0.011) bad.push(`model "${m.id}".${k} does not add up to 100%`);
    }
  }
  if (new Set(tabs.map((t) => t.id)).size !== tabs.length) bad.push('two models share an id');
  return bad;
}

/** Whether an insight's claim holds: over all the days (no `day`), or with one day taken away. */
export function insightHolds(x: Insight, holds: number, day?: number): boolean {
  const [a, b] = day === undefined ? x.all : (x.without[day] ?? x.all);
  return a >= b * holds && a > 0;
}

/** A sorted pile as one string, K for keep and X for kill: how a triage's tried answers are remembered. */
export const pileKey = (keep: boolean[]): string => keep.map((k) => (k ? 'K' : 'X')).join('');

/** The rules a triage must keep, as a list of what is wrong with it (the validator runs this). `held` is the ids of the evidence the player can hold by then. */
export function triageProblems(t: Triage, held: string[]): string[] {
  const bad: string[] = [];
  if (t.days.length < 2) bad.push('needs two days or more to take away');
  if (t.insights.filter((x) => x.keep).length < 2) bad.push('fewer than two cards to keep');
  if (t.insights.filter((x) => !x.keep).length < 2) bad.push('fewer than two cards to kill');
  t.insights.forEach((x, i) => {
    const at = `insights[${i}]`;
    if (x.without.length !== t.days.length) bad.push(`${at}: ${x.without.length} values for ${t.days.length} days`);
    if (!insightHolds(x, t.holds)) bad.push(`${at}: the claim does not hold even with every day in`);
    const falls = t.days.map((_, d) => d).filter((d) => !insightHolds(x, t.holds, d));
    if (x.keep && falls.length) bad.push(`${at}: kept, but it falls over without ${falls.map((d) => t.days[d]).join(', ')}`);
    if (x.keep && x.brokenBy) bad.push(`${at}: kept, but "${x.brokenBy}" breaks it`);
    if (!x.keep && !falls.length && !x.brokenBy) bad.push(`${at}: killed, but it holds without any one day and names no evidence that breaks it`);
    if (x.brokenBy && !held.includes(x.brokenBy)) bad.push(`${at}: "${x.brokenBy}" is not held yet`);
  });
  return bad;
}

/** The rules an intent must keep, as a list of what is wrong with it (the validator runs this). */
export function intentProblems(t: Intent, held: string[], known: (id: string) => boolean = () => true): string[] {
  const bad: string[] = [];
  const gaps = t.goal.split('___').length - 1;
  if (gaps !== t.gaps.length) bad.push(`the goal has ${gaps} gaps, and ${t.gaps.length} are filled in`);
  for (const id of [t.reader, ...t.sides]) if (!known(id)) bad.push(`"${id}" is not in the cast`);
  t.gaps.forEach((g, i) => {
    if (g.options.filter((o) => o.ok).length !== 1) bad.push(`gaps[${i}]: needs exactly one right phrase`);
    if (g.options.length < 2) bad.push(`gaps[${i}]: needs two phrases or more`);
    if (new Set(g.options.map((o) => o.text)).size !== g.options.length) bad.push(`gaps[${i}]: a phrase is listed twice`);
    if (g.options.some((o) => !o.says.some((s) => s.who === t.reader))) bad.push(`gaps[${i}]: ${t.reader} has nothing to say about a phrase`);
    if (!held.includes(g.evidence)) bad.push(`gaps[${i}]: "${g.evidence}" is not held yet`);
  });
  return bad;
}

/** One answer as a string: the evidence, and the chart cut when there is one ("dashboard?metric=all"). */
export const answerKey = (p: { evidence: string; view?: Record<string, string> }): string =>
  p.evidence +
  (p.view && Object.keys(p.view).length
    ? '?' +
      Object.entries(p.view)
        .sort(([a], [b]) => a.localeCompare(b))
        .map(([k, v]) => `${k}=${v}`)
        .join('&')
    : '');

/** Whose voice a character shouts in. A costume (Brad's coats) shouts in its wearer's voice. */
export const voiceOf = (ch: Character): string => ch.fallbackArt ?? ch.id;

/** The music of a case's testimonies: its season's, or the finale's in the case that closes one (the one with the Five Whys). */
export const trialTrack = (c: Case): `trial_${Case['season']}` | 'finale' => {
  let last = false;
  walkSteps(c.steps, (s) => (last ||= s.t === 'locks' && s.style === 'whys'));
  return last ? 'finale' : `trial_${c.season}`;
};

/** True when the presented evidence (and chart cut, if any) matches the answer. */
export function matches(p: Presented, a: Answer | undefined): boolean {
  if (!a || p.evidence !== a.evidence) return false;
  return Object.entries(a.view ?? {}).every(([k, v]) => p.view?.[k] === v);
}

/** The reply to one wrong item, from the first list that has one, or null: the question's own `wrong` lines play. */
export function replyTo(p: Presented, ...lists: (Reply[] | undefined)[]): Reply | null {
  for (const list of lists) for (const r of list ?? []) if ([r.to].flat().some((evidence) => matches(p, { evidence, view: r.view }))) return r;
  return null;
}
const repliesIn = (list?: Reply[]): Step[] => (list ?? []).flatMap((r) => r.steps);

/** The file name a callout's voice clip goes by: "WHERE'S THE DENOMINATOR?!" is "where-s-the-denominator". */
export const shoutSlug = (text: string): string =>
  text
    .toLowerCase()
    .normalize('NFKD')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');

/** Where a voice clip lives under `src/assets/audio/voice/`, without its extension. */
export const shoutKey = (ch: Character, text: string): string => `${voiceOf(ch)}/${shoutSlug(text)}`;

/** The words of a line that are said aloud: no stage directions and no sound cues. A line that is all in brackets is a thought, and is said whole. */
export const utterance = (text: string): string =>
  (/^\([^()]*\)$/.test(text.trim()) ? text.trim().slice(1, -1) : text.replace(/(^|\s)\([^()]*\)/g, ' '))
    .replace(/\*[^*]+\*/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();

/** The clip of a line that is said word for word: its first words, to know it by, and a hash of all of them, so a rewritten line never plays its old recording. */
export const spokenKey = (voice: string, text: string): string => {
  let h = 2166136261;
  for (const ch of text) h = Math.imul(h ^ ch.codePointAt(0)!, 16777619) >>> 0;
  return `${voice}/say-${shoutSlug(text).split('-').slice(0, 5).join('-').slice(0, 32)}-${h.toString(36)}`;
};

/** A verdict's title in two: the ruling, and the remark in brackets after it. */
export const ruling = (title: string): [main: string, aside: string] => {
  const m = /^([^(]*?)\s*(\(.*\))?$/.exec(title);
  return [m?.[1] || title, m?.[2] ?? ''];
};

/**
 * The shape of a case script: how many top-level steps it has and what kind each is. A saved game points at a
 * step by its position, so a save only fits a script with the same shape. Changing the words of a line keeps it.
 */
export function scriptKey(c: Case): string {
  const s = c.steps.map((x) => x.t).join(',');
  let h = 5381;
  for (let i = 0; i < s.length; i++) h = ((h * 33) ^ s.charCodeAt(i)) >>> 0;
  return `${c.steps.length}-${h.toString(36)}`;
}

/** Where a step of the script before a cut (`Case.cut`) is now. A line that was cut gives way to the one after it. */
export const afterCut = (gone: number[], step: number): number => step - gone.filter((g) => g < step).length;

/** Where a step of the script before it grew (`Case.added`) is now: `at` lists the added steps by where they are now. */
export const afterAdded = (at: number[], step: number): number => [...at].sort((a, b) => a - b).reduce((s, a) => (a <= s ? s + 1 : s), step);

/** A saved game moved to where its lines are in the case as it is now, if it was saved in a script the case knows. */
export function moved<T extends { script?: string; step: number; retry: { step: number } }>(c: Case, saved: T): T {
  let cp = saved;
  const go = (script: string, to: (step: number) => number) => (cp = { ...cp, script, step: to(cp.step), retry: { ...cp.retry, step: to(cp.retry.step) } });
  const { cut, added } = c;
  if (cut && cp.script === cut.script) go(added?.script ?? scriptKey(c), (s) => afterCut(cut.gone, s));
  if (added && cp.script === added.script) go(scriptKey(c), (s) => afterAdded(added.at, s));
  return cp;
}

/** Visits every step of a script, including the ones nested inside testimony, puzzles and branches. */
export function walkSteps(steps: Step[], onStep: (s: Step) => void, onStatement?: (st: Statement) => void) {
  const statement = (st: Statement) => {
    onStatement?.(st);
    walkSteps([...(st.press ?? []), ...(st.onCorrect ?? []), ...(st.notYet ?? []), ...(st.wrongCut ?? []), ...(st.tell?.steps ?? []), ...(st.bonus?.steps ?? []), ...(st.define?.steps ?? []), ...(st.define?.onCorrect ?? []), ...repliesIn(st.replies)], onStep, onStatement);
    if (st.adds) statement(st.adds);
  };
  for (const s of steps) {
    onStep(s);
    switch (s.t) {
      case 'cross':
        s.statements.forEach(statement);
        walkSteps([...s.wrong, ...repliesIn(s.replies)], onStep, onStatement);
        break;
      case 'present':
        walkSteps([...s.onCorrect, ...s.wrong, ...(s.wrongCut ?? []), ...repliesIn(s.replies)], onStep, onStatement);
        break;
      case 'reconcile':
      case 'chartcrime':
      case 'join':
      case 'vote':
      case 'journey':
      case 'triage':
        walkSteps([...s.onCorrect, ...s.wrong], onStep, onStatement);
        break;
      case 'intent':
        walkSteps([...s.gaps.flatMap((g) => g.options.flatMap((o) => o.says)), ...s.onCorrect, ...s.wrong], onStep, onStatement);
        break;
      case 'accuse':
        walkSteps([...s.onCorrect, ...s.wrong, ...(s.person ?? [])], onStep, onStatement);
        break;
      case 'testify':
        walkSteps([...s.questions.flatMap((q) => q.answers.flatMap((a) => a.steps)), ...s.wrong], onStep, onStatement);
        break;
      case 'locks':
        walkSteps([...s.blocks.flatMap((b) => [...b.onCorrect, ...repliesIn(b.replies)]), ...s.wrong], onStep, onStatement);
        break;
      case 'investigate':
        walkSteps([...s.places.flatMap((p) => [...p.hotspots, ...(p.talks ?? [])].flatMap((a) => a.steps)), ...(s.thorough ?? [])], onStep, onStatement);
        break;
      case 'if':
        walkSteps([...s.then, ...(s.else ?? [])], onStep, onStatement);
        break;
      case 'tutorial':
        walkSteps(s.steps, onStep, onStatement);
        break;
      case 'wrap':
        walkSteps(s.steps ?? [], onStep, onStatement);
        break;
    }
  }
}

/** Something a case hides beyond its verdict: a tell, an extra objection, a room searched top to bottom. */
export interface Extra {
  id: string;
  /** How it reads in "you missed ...". */
  label: string;
}

/** The extras in a case, each tied to the statement or investigation that holds it. */
export function extrasOf(c: Case): { list: Extra[]; idOf: Map<Statement | Investigate, string[]> } {
  const list: Extra[] = [];
  const idOf = new Map<Statement | Investigate, string[]>();
  const add = (key: Statement | Investigate, kind: string, label: string) => {
    const id = `${kind}:${list.filter((e) => e.id.startsWith(kind)).length}`;
    list.push({ id, label });
    idOf.set(key, [...(idOf.get(key) ?? []), id]);
  };
  walkSteps(
    // A practice round's tell is a lesson, not an extra.
    c.steps.filter((x) => x.t !== 'tutorial'),
    (s) => {
      if (s.t === 'investigate' && s.thorough) add(s, 'search', 'everything examined');
    },
    (st) => {
      if (st.tell) add(st, 'tell', 'a tell');
      if (st.bonus && !st.bonus.known) add(st, 'bonus', 'an extra objection');
      if (st.define) add(st, 'define', 'a definition');
    },
  );
  // Reading the pre-read is its own extra, first in the list. New Game+ skips the pre-read, so not there.
  if (c.preread && !c.plusOf) list.unshift({ id: 'preread', label: 'the pre-read' });
  return { list, idOf };
}

/** Bars of Credibility a case starts with, unless it says otherwise (`Case.maxCredibility`). */
export const MAX_CREDIBILITY = 5;

/** The part of the save a recap is counted from. A `Store` fits. */
export interface Tally {
  isCompleted(id: string): boolean;
  bestOf(id: string): number;
  foundOf(id: string): string[];
  fixOf(id: string): string | null;
  closedAt(id: string): number | undefined;
}

/** A season in numbers, as the save keeps them. Only closed cases are counted, except `total` and `extras`. */
export interface RecapNumbers {
  closed: number;
  total: number;
  /** Bars of Credibility kept, best run of each closed case, of all the bars those cases have. */
  kept: number;
  bars: number;
  /** Closed cases that kept every bar. */
  perfect: number;
  found: number;
  extras: number;
  /** From the first closing to the last, counting both days. Null when a closed case has no date, or none is closed. */
  days: number | null;
  /** The action items shipped at verdicts, in case order. */
  shipped: string[];
}

/** Counts a season (the `cases` of the main story or of one expansion) from the save. Nothing new is tracked for it. */
export function recapNumbers(save: Tally, cases: Case[]): RecapNumbers {
  const closed = cases.filter((c) => save.isCompleted(c.id));
  const max = (c: Case) => c.maxCredibility ?? MAX_CREDIBILITY;
  const dates = closed.map((c) => save.closedAt(c.id));
  const known = dates.filter((d): d is number => d !== undefined);
  return {
    closed: closed.length,
    total: cases.length,
    kept: closed.reduce((n, c) => n + Math.min(save.bestOf(c.id), max(c)), 0),
    bars: closed.reduce((n, c) => n + max(c), 0),
    perfect: closed.filter((c) => save.bestOf(c.id) >= max(c)).length,
    found: cases.reduce((n, c) => n + extrasOf(c).list.filter((e) => save.foundOf(c.id).includes(e.id)).length, 0),
    extras: cases.reduce((n, c) => n + extrasOf(c).list.length, 0),
    days: known.length && known.length === dates.length ? 1 + Math.floor((Math.max(...known) - Math.min(...known)) / 86_400_000) : null,
    shipped: closed.flatMap((c) => {
      const end = c.steps.find((s) => s.t === 'end');
      const pick = end?.t === 'end' ? end.choices?.find((ch) => ch.id === save.fixOf(c.id)) : undefined;
      return pick ? [pick.label] : [];
    }),
  };
}

/** The numbers a recap card may name in braces. */
const RECAP_KEYS = ['closed', 'total', 'kept', 'bars', 'perfect', 'found', 'extras', 'days'] as const;
const RECAP_BRACES = /\{(\w+)(?:\|([^|{}]*)\|([^|{}]*))?\}/g;

/** A recap ready to show: every card with its numbers written in. */
export interface RecapShow {
  title: string;
  fine: string;
  cards: { big: string; sub?: string; line: string; pose: Pose; list?: string[] }[];
  credit: Recap['credit'];
}

/** Writes the numbers into a recap's cards. A card that needs the days, for a save that cannot tell them, shows its other wording. */
export function recapShow(recap: Recap, n: RecapNumbers): RecapShow {
  const fill = (text: string) =>
    text.replace(RECAP_BRACES, (all, key: string, one?: string, many?: string) => {
      const v = (n as unknown as Record<string, number | null | string[]>)[key];
      if (typeof v !== 'number') return all;
      return one === undefined ? String(v) : `${v} ${v === 1 ? one : many}`;
    });
  const needsDays = (c: RecapCard) => [c.big, c.sub ?? '', c.line].some((t) => t.includes('{days'));
  return {
    title: recap.title,
    fine: recap.fine,
    cards: recap.cards.map((c) => {
      const lost = n.days === null && needsDays(c) && c.unknown;
      // Nothing to list: the list's one line is said plainly, not numbered.
      const none = c.list && !n.shipped.length ? c.list.none : undefined;
      return {
        big: fill(lost ? lost.big : c.big),
        ...(none ? { sub: none } : c.sub && !lost ? { sub: fill(c.sub) } : {}),
        line: fill(lost ? lost.line : c.line),
        pose: c.pose ?? 'normal',
        ...(c.list && !none ? { list: n.shipped } : {}),
      };
    }),
    credit: recap.credit,
  };
}

/** The rules a recap must keep, as a list of what is wrong with it (the validator runs this). */
export function recapProblems(recap: Recap, cast: Record<string, Character>): string[] {
  const bad: string[] = [];
  const who = cast[recap.by];
  if (!who) bad.push(`the presenter "${recap.by}" is not in the cast`);
  const pose = (p: Pose | undefined, where: string) => {
    if (p && p !== 'normal' && who?.poses && !who.poses.includes(p)) bad.push(`${where}: ${who.id} has no "${p}" pose (it has ${who.poses.join(', ')})`);
  };
  const words = (text: string, where: string) => {
    for (const m of text.matchAll(RECAP_BRACES)) if (!(RECAP_KEYS as readonly string[]).includes(m[1]!)) bad.push(`${where}: the save keeps no {${m[1]}}`);
    if (text.length > 150) bad.push(`${where}: over 150 characters`);
  };
  if (!recap.cards.length) bad.push('no cards');
  recap.cards.forEach((c, i) => {
    const at = `cards[${i}]`;
    for (const [k, t] of [['big', c.big], ['sub', c.sub], ['line', c.line], ['unknown.big', c.unknown?.big], ['unknown.line', c.unknown?.line]] as const) if (t !== undefined) words(t, `${at}.${k}`);
    pose(c.pose, at);
    if ([c.big, c.sub ?? '', c.line].some((t) => t.includes('{days')) && !c.unknown) bad.push(`${at}: needs the days, and has no "unknown" wording for a save without dates`);
    if (c.unknown && [c.unknown.big, c.unknown.line].some((t) => t.includes('{days'))) bad.push(`${at}.unknown: names the days it is there to do without`);
  });
  const sums = (shares: [string, number][], where: string) => {
    const total = shares.reduce((x, [, p]) => x + p, 0);
    if (total !== 100) bad.push(`${where}: the shares add up to ${total}%, not 100%`);
    if (shares.some(([, p]) => p <= 0 || !Number.isInteger(p))) bad.push(`${where}: every share is a whole number above 0`);
    if (new Set(shares.map(([w]) => w)).size !== shares.length) bad.push(`${where}: a name is listed twice`);
  };
  const key = (shares: [string, number][]) => shares.map(([w, p]) => `${w}:${p}`).sort().join();
  const models: RecapModel[] = recap.credit.models;
  if (models.length < 2) bad.push('credit: needs at least two models to switch between');
  if (new Set(models.map((m) => m.id)).size !== models.length) bad.push('credit: two models share an id');
  models.forEach((m, i) => {
    sums(m.shares, `credit.models[${i}]`);
    words(m.line, `credit.models[${i}].line`);
    pose(m.pose, `credit.models[${i}]`);
  });
  if (new Set(models.map((m) => key(m.shares))).size !== models.length) bad.push('credit: two models give the same credit');
  sums(recap.credit.rerun.shares, 'credit.rerun');
  words(recap.credit.rerun.line, 'credit.rerun.line');
  pose(recap.credit.rerun.pose, 'credit.rerun');
  if (models.some((m) => key(m.shares) === key(recap.credit.rerun.shares))) bad.push('credit.rerun: the rerun changes nothing a model did not already say');
  return bad;
}

/**
 * The definitions a witness can be made to give in a case, each with its extra id: the first line of the
 * definition said by someone other than the player, and who said it. The Data Dictionary's Overheard page.
 */
export function definitionsOf(c: Case): { id: string; word: string; who: string; text: string }[] {
  const { idOf } = extrasOf(c);
  const out: { id: string; word: string; who: string; text: string }[] = [];
  for (const [key, ids] of idOf) {
    if (!('define' in key) || !key.define) continue;
    const id = ids.find((i) => i.startsWith('define'));
    const line = key.define.steps.find((s): s is Extract<Step, { t: 'say' }> => s.t === 'say' && s.who !== c.player);
    if (id && line) out.push({ id, word: key.define.word, who: c.cast[line.who]?.name ?? line.who, text: line.text });
  }
  return out;
}

/** Every callout a case can shout and who shouts it, once each. The voice tool makes one clip per line. */
export function shoutsOf(c: Case): { who: string; text: string; key: string; times: number }[] {
  const out = new Map<string, { who: string; text: string; key: string; times: number }>();
  const add = (id: string, text: string, times = 1) => {
    const ch = c.cast[id];
    if (!ch || !shoutSlug(text)) return;
    const key = shoutKey(ch, text);
    const had = out.get(key);
    if (had) had.times += times;
    else out.set(key, { who: voiceOf(ch), text, key, times });
  };
  walkSteps(
    c.steps,
    (s) => {
      if (s.t === 'shout') add(s.who, s.text);
      else if (s.t === 'present') add(s.as ?? c.player, s.objection ?? SHOUTS.present);
      else if (s.t === 'reconcile') add(c.player, s.objection ?? (s.mode === 'same' ? SHOUTS.same : SHOUTS.differ));
      else if (s.t === 'chartcrime') add(c.player, s.objection ?? SHOUTS.crime);
      else if (s.t === 'join') add(c.player, s.objection ?? SHOUTS.join);
      else if (s.t === 'testify') add(s.who, s.objection ?? SHOUTS.contradiction, s.questions.length);
      else if (s.t === 'vote') add(c.player, s.objection ?? SHOUTS.recount);
      else if (s.t === 'accuse') add(c.player, s.objection ?? SHOUTS.accuse);
      else if (s.t === 'journey') add(c.player, s.objection ?? SHOUTS.journey);
      else if (s.t === 'triage') add(c.player, s.objection ?? SHOUTS.triage);
      else if (s.t === 'intent') add(c.player, s.objection ?? SHOUTS.intent);
      else if (s.t === 'locks') add(c.player, s.objection ?? (s.style === 'whys' ? SHOUTS.whys : SHOUTS.locks), s.blocks.length);
    },
    (st) => {
      add(c.player, st.pressShout ?? SHOUTS.press);
      if (st.contradiction) add(c.player, st.objection ?? SHOUTS.objection);
      if (st.define?.answers) add(c.player, st.define.objection ?? st.objection ?? SHOUTS.objection);
    },
  );
  return [...out.values()];
}

/** Every character id that speaks, shouts, posts or plays in a case. */
const people = new Map<Case, Set<string>>();
export function peopleIn(c: Case): Set<string> {
  // A script never changes while the game runs, so each case is read once. The title screen and the
  // Org Chart ask for every case, every time they open.
  const known = people.get(c);
  if (known) return known;
  const out = new Set<string>([c.player, ...(c.sidekick ? [c.sidekick] : [])].flatMap((id) => [id, c.cast[id]?.id ?? id]));
  people.set(c, out);
  JSON.stringify(c.steps, (k, v) => {
    // A season's wardrobe sits under the wearer's name (`cCast`): the look that was really seen is the character's own id.
    if ((k === 'who' || k === 'as' || k === 'witness' || k === 'teller' || k === 'reader') && typeof v === 'string' && c.cast[v]) out.add(v).add(c.cast[v]!.id);
    return v;
  });
  return out;
}
