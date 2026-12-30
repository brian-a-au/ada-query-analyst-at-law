import type { Checkpoint, Store } from './save';
import type { Case, Spot, Statement, Step } from './types';
import { extrasOf, MAX_CREDIBILITY, scriptKey, walkSteps } from './walk';

/**
 * The parts of a case: what a player who has closed it can jump to from its case file. A part is one question (a
 * testimony, a puzzle, a search) together with the scene that leads up to it, and the last part is the verdict.
 */
export interface Part {
  /** The top-level step it starts at: the first one after the question before. */
  from: number;
  /** What kind of question it is, as the list names it. */
  kind: string;
  /** The testimony's title, or the question as it is asked. */
  text: string;
  /** The extras that are found here (`extrasOf`). */
  extras: string[];
}

/** How a question is named in the list, or null for a step that asks nothing. */
function question(c: Case, s: Step): { kind: string; text: string } | null {
  const name = (id: string) => c.cast[id]?.name ?? id;
  switch (s.t) {
    case 'cross': return { kind: 'Testimony', text: s.title };
    case 'present': return { kind: 'Show the evidence', text: s.prompt };
    case 'locks': return s.style === 'whys' ? { kind: 'The Five Whys', text: 'Down to the root cause' } : { kind: 'Calendar', text: `${name(s.who)} is busy` };
    case 'investigate': return { kind: 'Investigation', text: s.leads.map((l) => l.label).join(' ') };
    case 'reconcile': return { kind: 'Reconcile', text: s.prompt };
    case 'chartcrime': return { kind: 'Chart Crime', text: s.prompt };
    case 'join': return { kind: 'Join', text: s.prompt };
    case 'testify': return { kind: 'On the stand', text: `${name(s.who)} asks the questions` };
    case 'vote': return { kind: 'The vote', text: s.title };
    case 'accuse': return { kind: 'The accusation', text: s.prompt };
    case 'journey': return { kind: 'Journey', text: s.title };
    case 'triage': return { kind: 'Triage', text: s.prompt };
    case 'intent': return { kind: 'Intent', text: s.prompt };
    default: return null;
  }
}

/** Every step that asks the player something, and so is a place a game over goes back to. */
export const asks = (c: Case, s: Step): boolean => !!question(c, s);

export function partsOf(c: Case): Part[] {
  const { idOf } = extrasOf(c);
  const parts: Part[] = [];
  let from = 0;
  let extras: string[] = [];
  c.steps.forEach((s, i) => {
    if (s.t !== 'tutorial') walkSteps([s], (x) => x.t === 'investigate' && extras.push(...(idOf.get(x) ?? [])), (st: Statement) => extras.push(...(idOf.get(st) ?? [])));
    const q = question(c, s);
    if (!q) return;
    parts.push({ from, ...q, extras });
    from = i + 1;
    extras = [];
  });
  if (from < c.steps.length) parts.push({ from, kind: 'The verdict', text: 'How it ends', extras });
  return parts;
}

/** The evidence a player can hold when a step starts: everything handed over before it, on the branches their own choices take. */
function heldAt(c: Case, step: number, fixOf: (caseId: string) => string | null): string[] {
  const held = new Set(c.startingEvidence);
  const hand = (steps: Step[]) =>
    steps.forEach((s) => {
      if (s.t === 'if') {
        const [id, choice] = s.fix.split(':');
        hand(fixOf(id ?? '') === choice ? s.then : (s.else ?? []));
      } else if (s.t === 'tutorial') return;
      else if (s.t === 'update') {
        held.delete(s.from);
        held.add(s.to);
      } else if (s.t === 'gain') held.add(s.evidence);
      else {
        // What is inside a question: `walkSteps` visits it all, this step first.
        const inside: Step[] = [];
        walkSteps([s], (x) => x !== s && (x.t === 'gain' || x.t === 'update') && inside.push(x));
        hand(inside);
      }
    });
  hand(c.steps.slice(0, step));
  return [...held];
}

/** A saved game at the start of a part, with full Credibility. `part` keeps its verdict from counting as a whole run. */
export function partCheckpoint(c: Case, part: Part, store: Pick<Store, 'fixOf'>): Checkpoint {
  const owned = heldAt(c, part.from, (id) => store.fixOf(id));
  const spot = c.steps.slice(0, part.from).reduce<Spot>((at, s) => (s.t === 'scene' ? s.spot : at), 'overview');
  return { caseId: c.id, step: part.from, credibility: c.maxCredibility ?? MAX_CREDIBILITY, owned, seen: owned, spot, retry: { step: part.from, owned, spot }, script: scriptKey(c), part: true, ...(c.senior ? { senior: true } : {}) };
}
