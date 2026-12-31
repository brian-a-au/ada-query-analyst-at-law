/**
 * The case validator: every rule in CLAUDE.md that a script can break, checked over every case,
 * every New Game+ copy and the data files keyed by case id. Run with `npm test`.
 *
 * A failure names the case and the step, e.g. `case3 › steps[12] cross "The Funnel" › statements[2]`.
 */
import { existsSync, readdirSync, readFileSync, statSync } from 'node:fs';
import { join as joinPath } from 'node:path';
import { describe, expect, it } from 'vitest';
import { CASES, PLUS_CASES, PLUS_INTRO } from '../src/data/cases';
import { pre0 } from '../src/data/cases/pre0';
import { pre1 } from '../src/data/cases/pre1';
import { pre2 } from '../src/data/cases/pre2';
import { cast as CAST } from '../src/data/cast';
import { CULPRITS } from '../src/data/culprits';
import { DICTIONARY } from '../src/data/dictionary';
import { MEMORIES } from '../src/data/memory';
import { ORG } from '../src/data/org';
import { PLUS, plusCase } from '../src/data/plus';
import { ALL_HANDS, APPENDIX } from '../src/data/allhands';
import { TITLE_CAST, TITLE_CAST_NEXT, TITLE_QUIPS } from '../src/data/titles';
import type { Answer, Case, Character, Pose, Reply, Statement, Step } from '../src/engine/types';
import { intentProblems, joinRows, journeyProblems, pollCounts, recapProblems, scriptKey, shoutsOf, trialTrack, triageProblems, utterance, voiceOf, walkSteps } from '../src/engine/walk';
import intentFixture from './fixtures/intent';
import journeyFixture from './fixtures/journey';
import triageFixture from './fixtures/triage';
import { REACTIONS, cryFor, reactionFor } from '../src/data/reactions';
import { CAPTION_IN, CAPTION_OUT, FILMS, shotTimes } from '../src/data/films';
import { isFinale, openingLines, presiding, spokenIn, type Spoken } from '../src/data/spoken';
import { BREAKS } from '../src/ui/breaks';
// @ts-expect-error a plain script
import { readable } from '../tools/audio/gen.mjs';
import { asks } from '../src/engine/parts';
// @ts-expect-error a plain script
import { VOICES } from '../tools/audio/config.mjs';
// @ts-expect-error a plain script
import { PACK } from '../tools/audio/config.mjs';
import loops from '../src/assets/audio/music/loops.json';
import eyes from '../src/assets/art/eyes.json';
import { slideParts } from '../src/ui/slide';
import { ROOM_BASE, ROOM_MOOD, ROOM_SVG, ROOM_WHOLE } from '../src/ui/scenes';

const ROOT = joinPath(__dirname, '..');
const ART = joinPath(ROOT, 'src/assets/art');

/** The pattern the Reconcile screen uses to turn numbers into buttons, read from view.ts so the two never drift apart. */
const NUM = (() => {
  const src = readFileSync(joinPath(ROOT, 'src/ui/view.ts'), 'utf8');
  const m = src.match(/const NUM = \/(.+)\/g;/);
  if (!m) throw new Error('Could not find the NUM pattern in src/ui/view.ts');
  return new RegExp(m[1]!, 'g');
})();
const numbersIn = (text: string) => [...text.matchAll(NUM)].map((m) => m[0]);

/** The pose files a sprite id has on disk (`normal`, `sweat`, ...). Empty if it has no art yet. */
const posesOf = (id: string): Set<string> => {
  const dir = joinPath(ART, id);
  if (!existsSync(dir)) return new Set();
  return new Set(readdirSync(dir).filter((f) => f.endsWith('.webp') && !f.endsWith('_talk.webp')).map((f) => f.replace(/\.webp$/, '')));
};
/** The sprite folder a character is drawn from, the way `artFor` in view.ts picks it. */
const artDirOf = (ch: Character): string | null => {
  for (const id of [ch.art ?? ch.id, ch.fallbackArt]) if (id && posesOf(id).size) return id;
  return null;
};

/** Test fixtures are held to every rule a case is, so a step they exist to exercise is validated before a released case uses it. */
const FIXTURES: Case[] = [journeyFixture, triageFixture, intentFixture];
const ALL: Case[] = [...CASES, ...PLUS_CASES, PLUS_INTRO, ...FIXTURES];
const MAIN = CASES;

type Visit = { path: string; step: Step };
type StVisit = { path: string; st: Statement };

/** Every step and statement in a case, each with a readable path. Mirrors `walkSteps`, and also walks `rescue`. */
function collect(c: Case) {
  const steps: Visit[] = [];
  const statements: StVisit[] = [];
  const statement = (st: Statement, path: string) => {
    statements.push({ path, st });
    const groups: [string, Step[] | undefined][] = [
      ['press', st.press], ['onCorrect', st.onCorrect], ['notYet', st.notYet], ['wrongCut', st.wrongCut], ['tell', st.tell?.steps],
      ['bonus', st.bonus?.steps], ['define', st.define?.steps], ['define.onCorrect', st.define?.onCorrect], ['replies', st.replies?.flatMap((r) => r.steps)],
    ];
    for (const [k, list] of groups) walk(list ?? [], `${path}.${k}`);
    if (st.adds) statement(st.adds, `${path}.adds`);
  };
  const walk = (list: Step[], path: string) => {
    list.forEach((s, i) => {
      const label = 'title' in s && typeof s.title === 'string' ? ` "${s.title}"` : '';
      const p = `${path}[${i}] ${s.t}${label}`;
      steps.push({ path: p, step: s });
      switch (s.t) {
        case 'cross':
          s.statements.forEach((st, j) => statement(st, `${p} › statements[${j}]`));
          walk(s.wrong, `${p}.wrong`);
          walk((s.replies ?? []).flatMap((r) => r.steps), `${p}.replies`);
          break;
        case 'present':
          walk([...s.onCorrect, ...s.wrong, ...(s.wrongCut ?? []), ...(s.replies ?? []).flatMap((r) => r.steps)], p);
          break;
        case 'reconcile':
        case 'chartcrime':
        case 'join':
        case 'vote':
        case 'journey':
        case 'triage':
          walk([...s.onCorrect, ...s.wrong], p);
          break;
        case 'intent':
          walk([...s.gaps.flatMap((g) => g.options.flatMap((o) => o.says)), ...s.onCorrect, ...s.wrong], p);
          break;
        case 'accuse':
          walk([...s.onCorrect, ...s.wrong, ...(s.person ?? [])], p);
          break;
        case 'testify':
          walk([...s.questions.flatMap((q) => q.answers.flatMap((a) => a.steps)), ...s.wrong], p);
          break;
        case 'locks':
          walk([...s.blocks.flatMap((b) => [...b.onCorrect, ...(b.replies ?? []).flatMap((r) => r.steps)]), ...s.wrong], p);
          break;
        case 'investigate':
          for (const pl of s.places) for (const a of [...pl.hotspots, ...(pl.talks ?? [])]) walk(a.steps, `${p} › ${pl.id}.${a.id}`);
          walk(s.thorough ?? [], `${p}.thorough`);
          break;
        case 'if':
          walk(s.then, `${p}.then`);
          walk(s.else ?? [], `${p}.else`);
          break;
        case 'tutorial':
          walk(s.steps, `${p}.steps`);
          break;
        case 'wrap':
          walk(s.steps ?? [], `${p}.steps`);
          break;
      }
    });
  };
  walk(c.steps, `${c.id} › steps`);
  if (c.rescue) walk(c.rescue.steps, `${c.id} › rescue`);
  // Hunch's made-up evidence plays its reveal when presented.
  for (const [id, ev] of Object.entries(c.evidence)) if (ev.generated) walk(ev.generated.reveal, `${c.id} › evidence.${id}.generated`);
  return { steps, statements };
}

/** Every evidence answer a case asks for, with where it is asked. */
function answersOf(c: Case) {
  const out: { path: string; answer: Answer }[] = [];
  const { steps, statements } = collect(c);
  for (const { path, step: s } of steps) {
    if (s.t === 'present') {
      out.push({ path, answer: s.answer });
      s.also?.forEach((a, i) => out.push({ path: `${path}.also[${i}]`, answer: a }));
    }
    if (s.t === 'locks') s.blocks.forEach((b, i) => out.push({ path: `${path}.blocks[${i}]`, answer: b.answer }));
  }
  for (const { path, st } of statements) {
    if (st.contradiction) out.push({ path: `${path}.contradiction`, answer: st.contradiction });
    st.also?.forEach((a, i) => out.push({ path: `${path}.also[${i}]`, answer: a }));
    if (st.bonus) for (const a of [st.bonus.answer, ...(st.bonus.also ?? [])]) out.push({ path: `${path}.bonus`, answer: a });
    if (st.define?.answers) out.push({ path: `${path}.define.answers`, answer: { evidence: st.define.answers } });
  }
  return out;
}

/** Evidence ids a list of steps can hand over (gains and updates), anywhere inside it. */
function gainsIn(c: Case, steps: Step[]): Set<string> {
  const out = new Set<string>();
  const { steps: all } = collect({ ...c, steps, rescue: undefined });
  for (const { step: s } of all) {
    if (s.t === 'gain') out.add(s.evidence);
    if (s.t === 'update') out.add(s.to);
  }
  return out;
}

describe.each(ALL.map((c) => [c.id, c] as const))('%s', (_id, c) => {
  const { steps, statements } = collect(c);

  it('keys its cast and evidence by their own ids', () => {
    // A season's wardrobe sits under the wearer's name (`cCast`): that character is the wearer's look, falling back to the wearer's art.
    for (const [k, ch] of Object.entries(c.cast)) expect(ch.id === k || ch.fallbackArt === k, `cast key ${k} holds "${ch.id}"`).toBe(true);
    for (const [k, ev] of Object.entries(c.evidence)) expect(ev.id, `evidence key ${k}`).toBe(k);
    expect(c.cast[c.player], `player ${c.player}`).toBeDefined();
    expect(c.cast[c.sidekick], `sidekick ${c.sidekick}`).toBeDefined();
  });

  it('only names characters in its cast', () => {
    const bad: string[] = [];
    const need = (id: string | undefined, where: string) => id !== undefined && !c.cast[id] && bad.push(`${where}: "${id}"`);
    for (const { path, step: s } of steps) {
      if ('who' in s && typeof s.who === 'string') need(s.who, path);
      if (s.t === 'cross') need(s.witness, path);
      if (s.t === 'present') need(s.as, path);
      if (s.t === 'journey') need(s.teller, path);
      if (s.t === 'versus') (need(s.a.who, path), need(s.b.who, path));
    }
    for (const { path, st } of statements) need(st.who, path);
    for (const [id, ev] of Object.entries(c.evidence)) if (ev.generated) need(ev.generated.by, `evidence.${id}.generated.by`);
    expect(bad, bad.join('\n')).toEqual([]);
  });

  it('never accepts made-up evidence as an answer', () => {
    // Evidence.generated is presented to be rejected: a right answer with no source is still a rumour.
    const bad = answersOf(c).filter(({ answer }) => c.evidence[answer.evidence]?.generated).map(({ path, answer }) => `${path}: "${answer.evidence}"`);
    expect(bad, bad.join('\n')).toEqual([]);
  });

  it('leaves the broken pose to the engine', () => {
    // The breakdown draws `broken` only where that exact picture exists, so a script never asks for it.
    const bad = steps.filter(({ step: s }) => 'pose' in s && s.pose === 'broken').map(({ path }) => path);
    expect(bad, bad.join('\n')).toEqual([]);
  });

  it('only names evidence it defines, with chart cuts that exist', () => {
    const bad: string[] = [];
    const need = (id: string, where: string) => !c.evidence[id] && bad.push(`${where}: "${id}"`);
    c.startingEvidence.forEach((id) => need(id, 'startingEvidence'));
    if (c.preread) need(c.preread.evidence, 'preread');
    for (const { path, step: s } of steps) {
      if (s.t === 'gain') need(s.evidence, path);
      if (s.t === 'update') (need(s.from, path), need(s.to, path));
      if (s.t === 'reconcile') s.docs.forEach((d) => d.evidence && need(d.evidence, path));
    }
    for (const { path, answer } of answersOf(c)) {
      need(answer.evidence, path);
      const chart = c.evidence[answer.evidence]?.chart;
      for (const [k, v] of Object.entries(answer.view ?? {})) {
        const control = chart?.controls.find((x) => x.id === k);
        if (!control) bad.push(`${path}: chart control "${k}" not on ${answer.evidence}`);
        else if (!control.options.some((o) => o.id === v)) bad.push(`${path}: option "${v}" not in control "${k}"`);
      }
    }
    expect(bad, bad.join('\n')).toEqual([]);
  });

  it('only asks for evidence the player can hold by then', () => {
    // Walk the top-level steps in order. An answer is fair if its evidence is held from the start, or handed
    // over by an earlier step, or somewhere inside the same step (a press, a definition, a room searched).
    // Coaching (`tutorial`) is skipped on replays, so nothing it hands over counts afterwards, and an `if`
    // only counts what both branches hand over: a fix may hand evidence over early, never be required.
    const held = new Set(c.startingEvidence);
    const bad: string[] = [];
    c.steps.forEach((s, i) => {
      const inside = gainsIn(c, [s]);
      const may = new Set([...held, ...inside]);
      for (const { path, answer } of answersOf({ ...c, steps: [s], rescue: undefined })) {
        if (!may.has(answer.evidence)) bad.push(`${path.replace('steps[0]', `steps[${i}]`)}: "${answer.evidence}" is not held yet`);
      }
      if (s.t === 'tutorial') return;
      if (s.t === 'if') {
        const a = gainsIn(c, s.then);
        const b = gainsIn(c, s.else ?? []);
        for (const id of a) if (b.has(id)) held.add(id);
        return;
      }
      for (const id of inside) held.add(id);
      if (s.t === 'update') held.delete(s.from);
    });
    expect(bad, bad.join('\n')).toEqual([]);
  });

  it('answers the most tempting wrong items in their own words, and only items that can be wrong there', () => {
    // New Game+ copies the main game's replies: what is right there differs, so the rules are checked on the script itself.
    if (c.plusOf || c === PLUS_INTRO) return;
    const bad: string[] = [];
    const held = new Set(c.startingEvidence);
    /** Evidence that is right here whatever the cut. A chart that is right in one cut can still be wrong in another. */
    const whole = (answers: (Answer | undefined)[]) => new Set(answers.filter((a): a is Answer => !!a && !a.view).map((a) => a.evidence));
    c.steps.forEach((top, i) => {
      const inside = gainsIn(c, [top]);
      const may = new Set([...held, ...inside]);
      const check = (path: string, list: Reply[] | undefined, right: (id: string) => boolean, names: string[], least: number) => {
        const to = (list ?? []).flatMap((r) => [r.to].flat());
        const at = path.replace('steps[0]', `steps[${i}]`);
        const keys = (list ?? []).flatMap((r) => [r.to].flat().map((id) => id + JSON.stringify(r.view ?? {})));
        if (new Set(keys).size !== keys.length) bad.push(`${at}: an item has two replies`);
        for (const id of to) {
          if (!c.evidence[id]) bad.push(`${at}: no evidence "${id}"`);
          else if (c.evidence[id]!.generated) bad.push(`${at}: "${id}" is made up, and has its own reveal`);
          else if (!may.has(id)) bad.push(`${at}: "${id}" is not held yet, so its reply never plays`);
          else if (right(id)) bad.push(`${at}: "${id}" is never wrong here, so its reply never plays`);
        }
        for (const r of list ?? []) {
          for (const [k, v] of Object.entries(r.view ?? {})) for (const id of [r.to].flat()) {
            if (!c.evidence[id]?.chart?.controls.some((x) => x.id === k && x.options.some((o) => o.id === v))) bad.push(`${at}: "${id}" has no ${k}=${v} to choose`);
          }
          if (!r.steps.length || r.steps.length > 3) bad.push(`${at}: the reply to ${r.to} has ${r.steps.length} lines (one to three)`);
          for (const s of r.steps) {
            if (s.text.length > 190) bad.push(`${at}: a line of the reply to ${r.to} is too long (${s.text.length})`);
            for (const n of names) if (s.text.toLowerCase().includes(n.toLowerCase())) bad.push(`${at}: the reply to ${r.to} names the answer, ${n}`);
          }
        }
        if (to.length < least) bad.push(`${at}: ${to.length} wrong items have a reply of their own (at least ${least})`);
      };
      const nameOf = (a: Answer | undefined) => (a && c.evidence[a.evidence] ? [c.evidence[a.evidence]!.name] : []);
      const has = (list: Reply[] | undefined, id: string) => !!list?.some((r) => [r.to].flat().includes(id));
      for (const { path, step: s } of collect({ ...c, steps: [top], rescue: undefined, evidence: {} }).steps) {
        if (s.t === 'cross') {
          const all: Statement[] = [];
          const add = (st: Statement): void => void (all.push(st), st.adds && add(st.adds));
          s.statements.forEach(add);
          const rightAt = (st: Statement) => whole([st.contradiction, ...(st.also ?? []), st.bonus?.answer, ...(st.bonus?.also ?? []), st.define?.answers ? { evidence: st.define.answers } : undefined]);
          const names = all.flatMap((st) => nameOf(st.contradiction));
          for (const st of all) check(`${path} › "${st.text.slice(0, 40)}"`, st.replies, (id) => rightAt(st).has(id), names, 0);
          check(path, s.replies, (id) => all.every((st) => rightAt(st).has(id) || has(st.replies, id)), names, s.practice ? 0 : Math.max(0, 2 - new Set(all.flatMap((st) => (st.replies ?? []).flatMap((r) => r.to))).size));
        }
        if (s.t === 'present') {
          const right = whole([s.answer, ...(s.also ?? [])]);
          check(path, s.replies, (id) => right.has(id) || (!!s.wrongCut && id === s.answer.evidence), nameOf(s.answer), 1);
        }
        if (s.t === 'locks') s.blocks.forEach((b, j) => check(`${path}.blocks[${j}]`, b.replies, (id) => whole([b.answer]).has(id), nameOf(b.answer), 0));
      }
      if (top.t === 'tutorial') return;
      if (top.t === 'if') {
        const a = gainsIn(c, top.then);
        const b = gainsIn(c, top.else ?? []);
        for (const id of a) if (b.has(id)) held.add(id);
        return;
      }
      for (const id of inside) held.add(id);
      if (top.t === 'update') held.delete(top.from);
    });
    expect(bad, bad.join('\n')).toEqual([]);
  });

  it('gives every testimony a statement that can be broken', () => {
    for (const { path, step: s } of steps) {
      if (s.t !== 'cross') continue;
      const all: Statement[] = [];
      const add = (st: Statement): void => {
        all.push(st);
        if (st.adds) add(st.adds);
      };
      s.statements.forEach(add);
      expect(all.some((st) => st.contradiction || st.define?.answers), path).toBe(true);
    }
  });

  it('keeps a costume to the poses it will have art for', () => {
    // A costume lists its poses (`Character.poses`), so a script written before the art exists cannot ask for more.
    const bad: string[] = [];
    for (const { path, step: s } of steps) {
      if (s.t !== 'say' || !s.pose || s.pose === 'normal') continue;
      const ch = c.cast[s.who];
      if (ch?.poses && !ch.poses.includes(s.pose)) bad.push(`${path}: ${ch.id} has no "${s.pose}" pose (it has ${ch.poses.join(', ')})`);
    }
    expect(bad, bad.join('\n')).toEqual([]);
  });

  it('puts every tell and defined word in its statement', () => {
    const bad: string[] = [];
    for (const { path, st } of statements) {
      const wordings = [st.text, ...(st.drift ?? [])].map((w) => w.toLowerCase());
      for (const [kind, word] of [['tell', st.tell?.word], ['define', st.define?.word]] as const) {
        if (word && !wordings.some((w) => w.includes(word.toLowerCase()))) bad.push(`${path}: ${kind} word "${word}" is not in the statement`);
      }
    }
    expect(bad, bad.join('\n')).toEqual([]);
  });

  it('holds its trial in a room set that exists', () => {
    const sets = [c.set, ...steps.map(({ step: s }) => (s.t === 'scene' ? s.set : undefined))].filter((x): x is string => typeof x === 'string');
    // A set is drawn from its whole-room picture (ROOM_WHOLE), its own seat pictures (bg/<set>_<seat>), or a drawing that stands in until it has pictures (ROOM_SVG).
    const seats = new Set(readdirSync(joinPath(ART, 'bg')).filter((f) => f.includes('_')).map((f) => f.slice(0, f.lastIndexOf('_'))));
    for (const set of sets) expect(set in ROOM_WHOLE || set in ROOM_SVG || (ROOM_BASE[set] ?? '') in ROOM_SVG || seats.has(set), `set "${set}" has no art, no ROOM_WHOLE entry and no drawing`).toBe(true);
  });

  it('keeps Reconcile answers on numbers the player can tap', () => {
    for (const { path, step: s } of steps) {
      if (s.t !== 'reconcile') continue;
      const docs = s.docs.map((d) => d.text ?? (d.evidence ? c.evidence[d.evidence]?.detail : '') ?? '');
      const nums = docs.map(numbersIn);
      for (const pair of [s.answer, ...(s.also ?? [])]) {
        expect(nums[0], `${path}: left number "${pair[0]}"`).toContain(pair[0]);
        expect(nums[1], `${path}: right number "${pair[1]}"`).toContain(pair[1]);
      }
    }
  });

  it('draws every chart and slide with enough points, and drifts only to new wordings', () => {
    const bad: string[] = [];
    for (const [id, ev] of Object.entries(c.evidence)) {
      const ch = ev.chart;
      if (!ch?.labels || !ch.series) continue;
      // Every cut the player can make.
      let views: Record<string, string>[] = [{}];
      for (const ctl of ch.controls) views = views.flatMap((v) => ctl.options.map((o) => ({ ...v, [ctl.id]: o.id })));
      for (const v of views) {
        const labels = typeof ch.labels === 'function' ? ch.labels(v) : ch.labels;
        if (labels.length < 2) bad.push(`${id} ${JSON.stringify(v)}: a line chart needs two labels or more`);
        for (const line of ch.series(v)) {
          if (line.values.length !== labels.length) bad.push(`${id} ${JSON.stringify(v)}: "${line.name}" has ${line.values.length} values for ${labels.length} labels`);
        }
      }
    }
    for (const { path, step: s } of steps) {
      if (s.t !== 'chartcrime') continue;
      const sl = s.slide;
      if (!sl.x.length) bad.push(`${path}: the slide has no points`);
      if (sl.y.length !== sl.x.length) bad.push(`${path}: ${sl.y.length} values for ${sl.x.length} points`);
      if (sl.y2 && sl.y2.length !== sl.x.length) bad.push(`${path}: ${sl.y2.length} second-axis values for ${sl.x.length} points`);
    }
    for (const { path, st } of statements) if (st.drift && !st.drift.length) bad.push(`${path}: an empty drift list (leave it out instead)`);
    expect(bad, bad.join('\n')).toEqual([]);
  });

  it('keeps Chart Crime answers on parts of the slide', () => {
    for (const { path, step: s } of steps) {
      if (s.t !== 'chartcrime') continue;
      const parts = slideParts(s.slide).map((p) => p.id);
      for (const a of [s.answer].flat()) expect(parts, `${path}: answer "${a}"`).toContain(a);
    }
  });

  it('makes the right Join key one to one, and some other key repeat rows', () => {
    for (const { path, step: s } of steps) {
      if (s.t !== 'join') continue;
      const [l, r] = s.tables;
      expect(l.head, `${path}: left answer`).toContain(s.answer[0]);
      expect(r.head, `${path}: right answer`).toContain(s.answer[1]);
      const right = joinRows(l, r, s.answer[0], s.answer[1]);
      expect(right.rows.some((x) => x.dup), `${path}: the right key repeats rows`).toBe(false);
      const others = l.head.flatMap((a) => r.head.map((b) => [a, b] as const)).filter(([a, b]) => a !== s.answer[0] || b !== s.answer[1]);
      expect(others.some(([a, b]) => joinRows(l, r, a, b).rows.some((x) => x.dup)), `${path}: no wrong key repeats rows`).toBe(true);
    }
  });

  it('counts every guest in a vote', () => {
    for (const { path, step: s } of steps) {
      if (s.t !== 'vote') continue;
      expect(new Set(s.ballots.map((b) => b[1])).size, `${path}: distinct voters`).toBe(s.guests);
      for (const b of s.ballots) expect(s.suspects, `${path}: ballot ${b.join(' ')}`).toContain(b[2]);
      expect(pollCounts(s).fairTotal, path).toBe(s.guests);
    }
  });

  it('makes accusations answerable, and never by a person', () => {
    for (const { path, step: s } of steps) {
      if (s.t !== 'accuse') continue;
      expect(s.answer.length, `${path}: one answer per slot`).toBe(s.slots.length);
      s.answer.forEach((a, i) => expect(s.slots[i]!.options, `${path}: slot ${i}`).toContain(a));
      for (const a of s.answer) expect(s.people ?? [], `${path}: the answer is a person`).not.toContain(a);
    }
  });

  it('builds every journey, triage and intent from evidence the player holds, by their own rules', () => {
    // Held evidence is worked out the way "only asks for evidence the player can hold by then" does it:
    // from the start, handed over by an earlier top-level step, or somewhere inside the same one.
    const held = new Set(c.startingEvidence);
    const bad: string[] = [];
    c.steps.forEach((top, i) => {
      const inside = gainsIn(c, [top]);
      const text = [...new Set([...held, ...inside])].map((id) => c.evidence[id]?.detail ?? '');
      const ids = [...new Set([...held, ...inside])];
      for (const { path, step: s } of collect({ ...c, steps: [top], rescue: undefined, evidence: {} }).steps) {
        const found = s.t === 'journey' ? journeyProblems(s, text, (id) => !!c.cast[id]) : s.t === 'triage' ? triageProblems(s, ids) : s.t === 'intent' ? intentProblems(s, ids, (id) => !!c.cast[id]) : [];
        for (const p of found) bad.push(`${path.replace('steps[0]', `steps[${i}]`)}: ${p}`);
      }
      if (top.t === 'tutorial') return;
      if (top.t === 'if') {
        const a = gainsIn(c, top.then);
        const b = gainsIn(c, top.else ?? []);
        for (const id of a) if (b.has(id)) held.add(id);
        return;
      }
      for (const id of inside) held.add(id);
      if (top.t === 'update') held.delete(top.from);
    });
    expect(bad, bad.join('\n')).toEqual([]);
  });

  it("keeps a season's recap to a presenter in the cast, numbers the save keeps, and credit that adds up", () => {
    const bad: string[] = [];
    for (const { path, step: s } of steps) if (s.t === 'wrap' && s.recap) for (const p of recapProblems(s.recap, c.cast)) bad.push(`${path}.recap: ${p}`);
    expect(bad, bad.join('\n')).toEqual([]);
  });

  it('gives every question on the stand exactly one right answer', () => {
    for (const { path, step: s } of steps) {
      if (s.t !== 'testify') continue;
      s.questions.forEach((q, i) => expect(q.answers.filter((a) => a.ok).length, `${path}.questions[${i}]`).toBe(1));
    }
  });

  it('lets every investigation settle each lead, with pins on the picture', () => {
    for (const { path, step: s } of steps) {
      if (s.t !== 'investigate') continue;
      const leads = new Set(s.leads.map((l) => l.id));
      const actions = s.places.flatMap((p) => [...p.hotspots, ...(p.talks ?? [])]);
      for (const a of actions) {
        if (a.lead) expect(leads, `${path} › ${a.id}: lead`).toContain(a.lead);
        if (a.needs) expect(leads, `${path} › ${a.id}: needs`).toContain(a.needs);
      }
      // Settle leads the way a player can: an action is open once what it needs is settled and what it
      // holds has been found, here or before (`holds`: a question that takes two finds to ask).
      const settled = new Set<string>();
      const found = new Set(Object.keys(c.evidence).filter((id) => !actions.some((x) => gainsIn(c, x.steps).has(id))));
      const taken = new Set<string>();
      for (let grew = true; grew; ) {
        grew = false;
        for (const a of actions) {
          if (taken.has(a.id) || (a.needs && !settled.has(a.needs)) || !(a.holds ?? []).every((id) => found.has(id))) continue;
          taken.add(a.id);
          for (const id of gainsIn(c, a.steps)) found.add(id);
          if (a.lead) settled.add(a.lead);
          grew = true;
        }
      }
      for (const a of actions) for (const id of a.holds ?? []) expect(c.evidence[id], `${path} › ${a.id}: holds "${id}"`).toBeDefined();
      expect(actions.filter((x) => !taken.has(x.id)).map((x) => x.id), `${path}: actions that can never open`).toEqual([]);
      expect([...leads].filter((l) => !settled.has(l)), `${path}: leads no action can settle`).toEqual([]);
      for (const p of s.places) for (const h of p.hotspots) {
        expect(h.x >= 0 && h.x <= 100 && h.y >= 0 && h.y <= 100, `${path} › ${p.id}.${h.id}: pin at ${h.x},${h.y}`).toBe(true);
      }
    }
  });

  it('reads fixes from earlier cases that offer them', () => {
    const index = MAIN.findIndex((x) => x.id === (c.plusOf ?? c.id));
    for (const { path, step: s } of steps) {
      if (s.t !== 'if') continue;
      const [caseId, choice] = s.fix.split(':');
      const at = MAIN.findIndex((x) => x.id === caseId);
      expect(at, `${path}: case "${caseId}"`).toBeGreaterThanOrEqual(0);
      if (index >= 0) expect(at, `${path}: "${caseId}" comes before this case`).toBeLessThan(index);
      const end = MAIN[at]?.steps.find((x) => x.t === 'end');
      const ids = end?.t === 'end' ? (end.choices ?? []).map((ch) => ch.id) : [];
      expect(ids, `${path}: choice "${choice}"`).toContain(choice);
    }
  });

  it('ends with a verdict', () => {
    if (c === PLUS_INTRO) return;
    expect(c.steps.some((s) => s.t === 'end')).toBe(true);
  });
});

describe('the case list', () => {
  it('has unique case ids', () => {
    const ids = ALL.map((c) => c.id);
    expect(ids.length).toBe(new Set(ids).size);
  });

  it.each([
    ['DICTIONARY', DICTIONARY],
    ['CULPRITS', CULPRITS],
    ['MEMORIES', MEMORIES],
    ['PLUS', PLUS],
  ] as const)('has a %s entry for every case', (_name, table) => {
    expect(MAIN.map((c) => c.id).filter((id) => !(id in table))).toEqual([]);
  });

  it('lights only room sets that exist', () => {
    const seats = new Set(readdirSync(joinPath(ART, 'bg')).filter((f) => f.includes('_')).map((f) => f.slice(0, f.lastIndexOf('_'))));
    for (const set of Object.keys(ROOM_MOOD)) expect(set in ROOM_WHOLE || seats.has(set), `ROOM_MOOD names "${set}", which has no art`).toBe(true);
  });

  it('can show every room and evidence picture in some case, so the Gallery can be finished', () => {
    const rooms = new Set(['defense', 'prosecution', 'witness', 'judge', 'overview', 'cocounsel', 'allhands']);
    const pics = new Set<string>();
    for (const c of ALL) {
      if (c.set) rooms.add(c.set);
      for (const { step: s } of collect(c).steps) {
        if (s.t === 'scene') {
          rooms.add(s.spot);
          if (s.set) rooms.add(s.set);
        }
        if (s.t === 'investigate') for (const pl of s.places) rooms.add(pl.spot);
      }
      // Some rooms are only where someone stands (the farm call, the Zoom call).
      for (const ch of Object.values(c.cast)) rooms.add(c.spots?.[ch.id] ?? ch.spot);
      for (const ev of Object.values(c.evidence)) pics.add(ev.pic ?? ev.id);
    }
    const webp = (dir: string) => readdirSync(joinPath(ART, dir)).filter((f) => f.endsWith('.webp')).map((f) => f.slice(0, -5));
    const bg = webp('bg').filter((k) => !k.startsWith('card_') && !k.endsWith('_desk'));
    expect(bg.filter((k) => !rooms.has(k) && !rooms.has(k.split('_')[0]!)), 'background art no case shows').toEqual([]);
    expect(webp('prop').filter((p) => !pics.has(p)), 'evidence pictures no evidence uses (set Evidence.pic)').toEqual([]);
  });

  it('has a new lie in every testimony of a New Game+ copy, and no old answer that ends one', () => {
    const bad: string[] = [];
    const crosses = (c: Case) => c.steps.flatMap((s) => (s.t === 'cross' && !s.practice ? [s] : []));
    const all = (s: { statements: Statement[] }) => s.statements.flatMap((st) => (st.adds ? [st, st.adds] : [st]));
    for (const p of PLUS_CASES) {
      const main = crosses(MAIN.find((c) => c.id === p.plusOf)!);
      crosses(p).forEach((x, i) => {
        const was = all(main[i]!).find((st) => st.contradiction)?.contradiction?.evidence;
        const lies = all(x).filter((st) => st.contradiction);
        if (lies.length !== 1) bad.push(`${p.id}: "${x.title}" has ${lies.length} lies`);
        else if (all(main[i]!).some((st) => st.text === lies[0]!.text)) bad.push(`${p.id}: "${x.title}" keeps the lie from the main game`);
        else if (lies[0]!.contradiction!.evidence === was) bad.push(`${p.id}: "${x.title}" is still answered by "${was}"`);
      });
    }
    expect(bad, bad.join('\n')).toEqual([]);
  });

  it('has a New Game+ copy of every case', () => {
    expect(MAIN.map((c) => c.id).filter((id) => !PLUS_CASES.some((p) => p.plusOf === id))).toEqual([]);
  });

  it('keeps Pre-Seed Cases −3, −2 and −1 free of the gong and the mallet (both arrive in 2014)', () => {
    for (const c of [pre0, pre1, pre2]) {
      const { steps } = collect(c);
      for (const { path, step: s } of steps) {
        if ('who' in s) expect(s.who, `${path}: Topher's own sprite holds the mallet`).not.toBe('topher');
        if ('text' in s && typeof s.text === 'string') expect(s.text, path).not.toContain('*GONG*');
      }
    }
  });
});

describe('people and poses', () => {
  const everyCharacter = (): Record<string, Character> => {
    const out: Record<string, Character> = { ...CAST };
    for (const c of ALL) Object.assign(out, c.cast);
    return out;
  };

  it('puts every character in cast.ts in exactly one place on the Org Chart', () => {
    const looks = ORG.flatMap((t) => t.people.flatMap((p) => p.looks.map(([id]) => id)));
    const counts = new Map<string, number>();
    for (const id of looks) counts.set(id, (counts.get(id) ?? 0) + 1);
    expect(Object.keys(CAST).filter((id) => counts.get(id) !== 1)).toEqual([]);
  });

  it('uses only poses the speaker has art for, in the All-Hands and the title quips', () => {
    const chars = everyCharacter();
    const bad: string[] = [];
    const check = (who: string, pose: Pose, where: string) => {
      const ch = chars[who];
      if (!ch) {
        bad.push(`${where}: unknown character "${who}"`);
        return;
      }
      const dir = artDirOf(ch);
      if (dir && !posesOf(dir).has(pose)) bad.push(`${where}: ${who} has no "${pose}" art`);
    };
    for (const [i, slide] of [...ALL_HANDS, APPENDIX].entries()) for (const [who, pose] of slide.lines) check(who, pose, `ALL_HANDS[${i}]`);
    for (const [who, quips] of Object.entries(TITLE_QUIPS)) for (const [pose] of quips) check(who, pose, `TITLE_QUIPS.${who}`);
    for (const [stage, list] of Object.entries(TITLE_CAST)) for (const m of list) check(m.who, m.pose, `TITLE_CAST.${stage}`);
    // A line-up that waits for its art: the poses must be ones its people will have, and it is as long as the one it replaces.
    for (const [stage, list] of Object.entries(TITLE_CAST_NEXT)) {
      for (const m of list) {
        check(m.who, m.pose, `TITLE_CAST_NEXT.${stage}`);
        const ch = chars[m.who];
        if (ch?.poses && m.pose !== 'normal' && !ch.poses.includes(m.pose)) bad.push(`TITLE_CAST_NEXT.${stage}: ${m.who} will have no "${m.pose}" art`);
      }
      if (list.length !== TITLE_CAST[stage as keyof typeof TITLE_CAST].length) bad.push(`TITLE_CAST_NEXT.${stage} is not as long as TITLE_CAST.${stage}`);
    }
    for (const [who, quips] of Object.entries(TITLE_QUIPS)) for (const [pose] of quips) if (chars[who]?.poses && pose !== 'normal' && !chars[who]!.poses!.includes(pose)) bad.push(`TITLE_QUIPS.${who}: ${who} will have no "${pose}" art`);
    expect(bad, bad.join('\n')).toEqual([]);
  });
});

describe('names', () => {
  it('calls Hunter "Hunter Legacy" on his cards ("Hunter" at Potluckr), and never "Data Hunter"', () => {
    for (const c of [...CASES, ...PLUS_CASES]) {
      for (const who of Object.values(c.cast)) if (/^hunter/.test(who.id)) expect(who.name, `${c.id}: ${who.id}`).toBe(/^hunter(14|13|_mm|_lodge)$/.test(who.id) ? 'Hunter' : 'Hunter Legacy');
      expect(JSON.stringify(c), c.id).not.toMatch(/data hunter/i);
    }
  });

  it('gives every outfit on the Org Chart a label that is not just the name again', () => {
    const chars: Record<string, Character> = CAST;
    for (const p of ORG.flatMap((t) => t.people)) for (const [id, label] of p.looks) expect(label, id).not.toBe(chars[id]?.name);
  });
});

describe('openings', () => {
  it('gets to the first question before the player has read too much', () => {
    // A season's first case sets up the season as well, and still may not take longer than this.
    const long = CASES.map((c) => [c.id, c.steps.slice(0, c.steps.findIndex((s) => asks(c, s))).filter((s) => s.t === 'say' || s.t === 'narrate' || s.t === 'slack').length] as const).filter(([, n]) => n > 31);
    expect(long).toEqual([]);
  });
  it('never opens three cases in a row on a testimony', () => {
    const first = CASES.map((c) => c.steps.find((s) => asks(c, s))!.t);
    const runs = CASES.filter((_, i) => i > 1 && [i - 2, i - 1, i].every((k) => first[k] === 'cross')).map((c) => c.id);
    expect(runs).toEqual([]);
  });
  it('knows the same of a New Game+ copy', () => {
    for (const c of CASES.filter((x) => x.added)) {
      const released = plusCase({ ...c, added: undefined, steps: c.steps.filter((_, i) => !c.added!.at.includes(i)) }, 0, 1)!;
      const now = plusCase(c, 0, 1)!;
      expect(now.added?.script, c.id).toBe(scriptKey(released));
      expect(now.added?.at.map((i) => now.steps[i]), c.id).toEqual(c.added!.at.map((i) => c.steps[i]));
    }
  });
  it('knows the scripts it was cut from and added to', () => {
    for (const c of CASES) {
      const before = c.steps.length - (c.added?.at.length ?? 0);
      if (c.added) {
        // Without the added steps, it is the script that was released.
        expect(scriptKey({ ...c, steps: c.steps.filter((_, i) => !c.added!.at.includes(i)) }), c.id).toBe(c.added.script);
        for (const i of c.added.at) expect(gainsIn(c, [c.steps[i]!]).size, `${c.id}: an added step hands over evidence`).toBe(0);
      }
      if (c.cut) expect(Number(c.cut.script.split('-')[0]), c.id).toBe(before + c.cut.gone.length);
    }
  });
});

describe('voiced callouts', () => {
  // Nothing here can decode an MP3, so the packer notes what each one measures. The size ties the note to the file.
  const measured: Record<string, [bytes: number, lufs: number]> = JSON.parse(readFileSync(joinPath(ROOT, 'tools/audio/clips.json'), 'utf8'));

  it('has a note of the size and loudness of every clip, and of no other', () => {
    const now = Object.fromEntries([...files].filter((f) => f.endsWith('.mp3')).map((f) => [f.slice(0, -4), statSync(joinPath(dir, f)).size]));
    expect(Object.fromEntries(Object.entries(measured).map(([k, [bytes]]) => [k, bytes])), 'run npm run voice:pack').toEqual(now);
    expect([...files].filter((f) => f.endsWith('.wav'))).toEqual([]);
  });
  it('has no clip that runs on (the speech model sometimes adds words of its own)', () => {
    // 64 kbit is 8,000 bytes a second.
    const long = Object.entries(measured).filter(([k]) => !k.includes('/say-')).map(([k, [bytes]]) => [k, bytes / 8000] as const).filter(([k, s]) => s > (/\/re-(?!broken)/.test(k) ? 2.3 : 2.7));
    expect(long).toEqual([]);
  });
  it('has every clip at its loudness, so no voice booms and none is lost', () => {
    const off = Object.entries(measured).filter(([k]) => !k.includes('/say-')).flatMap(([k, [, is]]) => {
      const [who, name] = k.replace(/\.\d+$/, '').split('/') as [string, string];
      const want = name.startsWith('re-') && REACTIONS[who]?.[name.slice(3)] ? PACK.reaction : PACK.callout;
      return Math.abs(is - want) > 1.2 ? [`${k}: ${is}, not ${want} (npm run voice:pack)`] : [];
    });
    expect(off).toEqual([]);
  });
  it('has every take of every spoken reaction', () => {
    const bad = Object.entries(REACTIONS).flatMap(([who, set]) => Object.entries(set).filter(([name, r]) => takes(`${who}/re-${name}`) !== r.takes).map(([name, r]) => `${who}/re-${name}: ${takes(`${who}/re-${name}`)} of ${r.takes} takes (npm run voice:make)`));
    expect(bad, bad.join('\n')).toEqual([]);
  });

  const dir = joinPath(ROOT, 'src/assets/audio/voice');
  const files = new Set(readdirSync(dir, { recursive: true }).map((f) => String(f).replaceAll('\\', '/')));
  /** The recordings of one callout: hold-it.mp3, hold-it.2.mp3, hold-it.3.mp3... */
  const takes = (key: string) => {
    let n = files.has(`${key}.mp3`) ? 1 : 0;
    while (n && files.has(`${key}.${n + 1}.mp3`)) n++;
    return n;
  };

  it('has a recording for every callout, and several for one that a case plays again and again', () => {
    const bad: string[] = [];
    for (const c of [...CASES, ...PLUS_CASES, PLUS_INTRO])
      for (const s of shoutsOf(c)) {
        // Five in a row (the Five Whys) is the longest run, so five different takes are always enough.
        const need = Math.min(s.times, 5);
        if (takes(s.key) < need) bad.push(`${c.id}: "${s.text}" can play ${s.times} times and has ${takes(s.key)} of the ${need} recordings it needs (TAKES in tools/audio/config.mjs, then npm run voice:make)`);
      }
    expect(bad, bad.join('\n')).toEqual([]);
  });
});

describe('lines that are said word for word', () => {
  const dir = joinPath(ROOT, 'src/assets/audio/voice');
  const clips = readdirSync(dir, { recursive: true }).map((f) => String(f).replaceAll('\\', '/')).filter((f) => /\/say-.*\.mp3$/.test(f));
  const seasons = Object.keys(FILMS) as Case['season'][];
  const all = new Map<string, Spoken>([...seasons.flatMap(openingLines), ...CASES.flatMap(spokenIn)].map((l) => [l.key, l]));

  it('finds an opening for every season, an exchange for every lie and a verdict for every case', () => {
    for (const s of seasons) expect(openingLines(s).length, s).toBe(FILMS[s].open.shots.length + 1);
    for (const c of CASES) {
      expect(presiding(c), `${c.id}: nobody sits in the judge's seat`).not.toBeNull();
      const parts = spokenIn(c).map((l) => l.part);
      expect(parts, c.id).toContain('verdict');
      expect(parts, c.id).toContain('proof');
      expect(parts, c.id).toContain('answer');
    }
  });
  it('has a voice for whoever says one, and words that can be read aloud', () => {
    const bad = [...all.values()].flatMap((l) => {
      const say: string = readable(utterance(l.text));
      return [...(VOICES[l.who] ? [] : [`${l.who} has no voice in tools/audio/config.mjs`]), ...(!say || /[*_#@]|[A-Z]{2,}\d|\d{3}-\d{4}/.test(say) ? [`${l.key}: "${say}" needs a line in READ (tools/audio/config.mjs)`] : [])];
    });
    expect(bad, bad.join('\n')).toEqual([]);
  });
  // All or nothing: a game where only some of these lines speak sounds broken. With none recorded they are all text.
  it.skipIf(!clips.length)('has a recording of every one of them, and none of a line that has gone', () => {
    const have = new Set(clips.map((f) => f.replace(/(\.\d+)?\.mp3$/, '')));
    expect([...all.keys()].filter((k) => !have.has(k)), 'npm run voice:make').toEqual([]);
    expect([...have].filter((k) => !all.has(k)), 'delete these').toEqual([]);
  });
  it('gives a caption that takes longer to say more of the scene, which still ends on its music', () => {
    expect(shotTimes(15, [0, 0, 0])).toEqual([5000, 5000, 5000]);
    const t = shotTimes(16, [6, 2, 4]);
    expect(t.reduce((a, b) => a + b, 0)).toBeCloseTo(16000);
    expect(t[0]).toBeGreaterThanOrEqual(6000 + CAPTION_IN + CAPTION_OUT);
  });
  it.skipIf(!clips.length)('has captions that can all be said before the music lands', () => {
    const late = seasons.flatMap((s) => {
      const said = openingLines(s).slice(0, -1).reduce((n, l) => n + statSync(joinPath(dir, `${l.key}.mp3`)).size / 8000 + (CAPTION_IN + CAPTION_OUT) / 1000, 0);
      return said > FILMS[s].open.hit ? [`${s}: ${said.toFixed(1)}s of captions before a hit at ${FILMS[s].open.hit}s`] : [];
    });
    expect(late).toEqual([]);
  });
  it.skipIf(!clips.length)('has no recording that runs on or stops short', () => {
    // 64 kbit a second is 8,000 bytes. A lively reader says 8 to 24 characters in that time.
    const off = clips.flatMap((f) => {
      const l = all.get(f.replace(/(\.\d+)?\.mp3$/, ''));
      const s = statSync(joinPath(dir, f)).size / 8000;
      const n = l ? readable(utterance(l.text)).length : 0;
      return l && (s > 1.6 + n / 8 || s < n / 24) ? [`${f}: ${s.toFixed(1)}s for ${n} characters`] : [];
    });
    expect(off, off.join('\n')).toEqual([]);
  });
  it('breaks a lie in a way of its own in every season, and in a bigger one in the case that closes it', () => {
    expect(new Set(seasons.map((s) => BREAKS[s].camera)).size).toBe(seasons.length);
    expect(new Set(seasons.map((s) => BREAKS[s].sound)).size).toBe(seasons.length);
    const css = readFileSync(joinPath(ROOT, 'src/style.css'), 'utf8');
    for (const s of seasons) {
      expect(css, s).toContain(`#scene.brk-${s}::before`);
      expect(css, s).toContain(`.lie-${s} `);
      expect(CASES.filter((c) => c.season === s && isFinale(c)).length, s).toBe(1);
    }
  });
});

describe('spoken reactions', () => {
  it('says Skyler\'s ruling only when the line opens with it', () => {
    expect(reactionFor('skyler', 'normal', 'Credibility deducted. Focus, Ada.')).toEqual({ key: 'skyler/re-credibility-deducted', ruling: true });
    expect(reactionFor('skyler', 'normal', 'Orders are up this week.')).toBeNull();
    expect(reactionFor('brad', 'smug', 'Easy.')).toEqual({ key: 'brad/re-smug', ruling: false });
    expect(reactionFor('astrid', 'happy', 'Hi!')).toBeNull();
  });
  it('gives a costume, a disguise and an earlier self the voice of the person in it', () => {
    expect(reactionFor('topher_lodge', 'happy', 'Welcome!')).toEqual({ key: 'topher/re-happy', ruling: false });
    expect(cryFor('caller')).toBe('pat/re-broken');
    expect(cryFor('duck')).toBeNull();
  });
});

describe('music', () => {
  it('has a recorded loop, with its length, for every season and every moment', () => {
    const want = ['title', 'investigate', 'puzzle', 'reveal', 'verdict', 'finale', 'gameover', ...new Set(CASES.map((c) => `trial_${c.season}`))];
    for (const t of want) {
      expect(existsSync(joinPath(ROOT, `src/assets/audio/music/${t}.mp3`)), t).toBe(true);
      expect((loops as Record<string, number>)[t], t).toBeGreaterThan(30);
    }
  });
});

describe('blinks', () => {
  it('has eyes for every character picture, inside the picture', () => {
    const table = eyes as unknown as Record<string, [number, number, number, number, string, string][]>;
    const bad: string[] = [];
    // Nobody can see a caller's or a duck's eyes, and the pictures of rooms and things have none.
    for (const dir of readdirSync(ART, { withFileTypes: true }).filter((d) => d.isDirectory() && !/^(bg|cover|film|reveal|desk|prop|card|title|caller|duck.*)$/.test(d.name)))
      for (const f of readdirSync(joinPath(ART, dir.name)).filter((n) => n.endsWith('.webp') && !n.includes('_talk'))) {
        const key = `${dir.name}/${f.replace('.webp', '')}`;
        const e = table[key];
        if (!e) bad.push(`${key}: not in eyes.json (npm run art:eyes)`);
        else for (const [x, y, w, h, skin, line] of e) if (x < 0 || y < 0 || x + w > 768 || y + h > 1024 || w < 8 || h < 5 || ![skin, line].every((c) => /^#[0-9a-f]{6}$/.test(c))) bad.push(`${key}: ${JSON.stringify([x, y, w, h, skin, line])}`);
      }
    expect(bad, bad.join('\n')).toEqual([]);
  });
});

describe('cries', () => {
  it('gives everyone whose lie breaks a cry of their own, except the duck', () => {
    const silent = new Set<string>();
    for (const c of [...CASES, ...PLUS_CASES])
      walkSteps(c.steps, (s) => {
        if (s.t !== 'cross' || s.practice) return;
        const look = (st: Statement) => {
          const who = c.cast[st.who ?? s.witness]!;
          if ((st.contradiction || st.define?.answers) && who.look.kind !== 'duck' && !cryFor(voiceOf(who))) silent.add(`${c.id}: ${who.id}`);
          if (st.adds) look(st.adds);
        };
        s.statements.forEach(look);
      });
    expect([...silent]).toEqual([]);
  });

  it('plays the finale music in the last hearing of each season, and nowhere else', () => {
    const finales = CASES.filter((c) => trialTrack(c) === 'finale').map((c) => c.id);
    expect(finales).toHaveLength(new Set(CASES.map((c) => c.season)).size);
    for (const season of new Set(CASES.map((c) => c.season))) expect(CASES.filter((c) => c.season === season && finales.includes(c.id)), season).toHaveLength(1);
  });

  it('has the gallery on file', () => {
    for (const f of ['gasp', 'uproar', 'applause']) expect(existsSync(joinPath(ROOT, `src/assets/audio/${f}.mp3`)), f).toBe(true);
  });
});
