import type { Case, Character, Investigate, Statement, Step } from './types';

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

/** The file name a callout's voice clip goes by: "WHERE'S THE DENOMINATOR?!" is "where-s-the-denominator". */
export const shoutSlug = (text: string): string =>
  text
    .toLowerCase()
    .normalize('NFKD')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');

/** Where a voice clip lives under `src/assets/audio/voice/`, without its extension. */
export const shoutKey = (ch: Character, text: string): string => `${voiceOf(ch)}/${shoutSlug(text)}`;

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

/** Visits every step of a script, including the ones nested inside testimony, puzzles and branches. */
export function walkSteps(steps: Step[], onStep: (s: Step) => void, onStatement?: (st: Statement) => void) {
  const statement = (st: Statement) => {
    onStatement?.(st);
    walkSteps([...(st.press ?? []), ...(st.onCorrect ?? []), ...(st.notYet ?? []), ...(st.tell?.steps ?? []), ...(st.bonus?.steps ?? []), ...(st.define?.steps ?? []), ...(st.define?.onCorrect ?? [])], onStep, onStatement);
    if (st.adds) statement(st.adds);
  };
  for (const s of steps) {
    onStep(s);
    switch (s.t) {
      case 'cross':
        s.statements.forEach(statement);
        walkSteps(s.wrong, onStep, onStatement);
        break;
      case 'present':
        walkSteps([...s.onCorrect, ...s.wrong, ...(s.wrongCut ?? [])], onStep, onStatement);
        break;
      case 'reconcile':
      case 'chartcrime':
      case 'join':
      case 'vote':
        walkSteps([...s.onCorrect, ...s.wrong], onStep, onStatement);
        break;
      case 'accuse':
        walkSteps([...s.onCorrect, ...s.wrong, ...(s.person ?? [])], onStep, onStatement);
        break;
      case 'testify':
        walkSteps([...s.questions.flatMap((q) => q.answers.flatMap((a) => a.steps)), ...s.wrong], onStep, onStatement);
        break;
      case 'locks':
        walkSteps([...s.blocks.flatMap((b) => b.onCorrect), ...s.wrong], onStep, onStatement);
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
export function shoutsOf(c: Case): { who: string; text: string; key: string }[] {
  const out = new Map<string, { who: string; text: string; key: string }>();
  const add = (id: string, text: string) => {
    const ch = c.cast[id];
    if (!ch || !shoutSlug(text)) return;
    const key = shoutKey(ch, text);
    if (!out.has(key)) out.set(key, { who: voiceOf(ch), text, key });
  };
  walkSteps(
    c.steps,
    (s) => {
      if (s.t === 'shout') add(s.who, s.text);
      else if (s.t === 'present') add(s.as ?? c.player, s.objection ?? SHOUTS.present);
      else if (s.t === 'reconcile') add(c.player, s.objection ?? (s.mode === 'same' ? SHOUTS.same : SHOUTS.differ));
      else if (s.t === 'chartcrime') add(c.player, s.objection ?? SHOUTS.crime);
      else if (s.t === 'join') add(c.player, s.objection ?? SHOUTS.join);
      else if (s.t === 'testify') add(s.who, s.objection ?? SHOUTS.contradiction);
      else if (s.t === 'vote') add(c.player, s.objection ?? SHOUTS.recount);
      else if (s.t === 'accuse') add(c.player, s.objection ?? SHOUTS.accuse);
      else if (s.t === 'locks') add(c.player, s.objection ?? (s.style === 'whys' ? SHOUTS.whys : SHOUTS.locks));
    },
    (st) => {
      add(c.player, st.pressShout ?? SHOUTS.press);
      if (st.contradiction) add(c.player, st.objection ?? SHOUTS.objection);
      if (st.define?.answers) add(c.player, st.define.objection ?? st.objection ?? SHOUTS.objection);
    },
  );
  return [...out.values()];
}
