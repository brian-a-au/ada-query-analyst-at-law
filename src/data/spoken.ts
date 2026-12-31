/**
 * The lines that are said aloud, word for word: the captions that open a season, the exchange in which a lie breaks, and
 * the verdict. Everything else is text, with a gasp or a "Hmm" (`reactions.ts`). Nothing is listed by hand: the lines are
 * read out of the scripts, a clip is named after its words (`spokenKey`), and the game says a line aloud when there is a
 * clip for it. So a line that is rewritten falls silent, and `npm test` asks for a new recording (`npm run voice:make`).
 */
import { ruling, spokenKey, trialTrack, utterance, voiceOf, walkSteps } from '../engine/walk';
import { heard } from './reactions';
import type { Case, Character, Pose, Statement, Step } from '../engine/types';
import { FILMS, SEASON_LINES } from './films';

export interface Spoken {
  key: string;
  /** The voice, as in `VOICES` of tools/audio/config.mjs. */
  who: string;
  text: string;
  /** What the line is, which decides how it is said. */
  part: 'opening' | 'proof' | 'answer' | 'verdict' | 'aside';
  pose?: Pose;
}

export const NARRATOR_VOICE = 'narrator';

/** What the narrator says as a season opens: a caption for each picture, and the line on its title card. */
export const openingLines = (season: Case['season']): Spoken[] =>
  [...FILMS[season].open.shots.map((s) => s.caption), SEASON_LINES[season]].map((text) => ({ key: spokenKey(NARRATOR_VOICE, text), who: NARRATOR_VOICE, text, part: 'opening' }));

/** Whoever sits in the judge's seat for most of a case gives its verdict. */
export function presiding(c: Case): Character | null {
  const said = new Map<string, number>();
  walkSteps(c.steps, (s) => {
    if (s.t !== 'say') return;
    const who = c.cast[s.who];
    if (who && (s.spot ?? c.spots?.[s.who] ?? c.spots?.[who.id] ?? who.spot) === 'judge') said.set(s.who, (said.get(s.who) ?? 0) + 1);
  });
  const [id] = [...said].sort((a, b) => b[1] - a[1])[0] ?? [];
  return id ? c.cast[id]! : null;
}

/** The longest exchange that is said aloud. */
const MOST = 4;

/**
 * What is said as a lie breaks: from the proof to the first thing the witness says to it, without a silent line in
 * between. When the witness takes longer than that, it ends with whoever answers first.
 */
export function exchange(c: Case, witness: string, steps: Step[]): Spoken[] {
  const said: { who: string; text: string; pose?: Pose }[] = [];
  for (const s of steps) {
    if (s.t === 'say' && !s.error) said.push(s);
    // A picture, a question or a new room is where the exchange is over.
    else if (!['gain', 'react', 'update'].includes(s.t)) break;
    if (said.length === MOST) break;
  }
  const upTo = (test: (who: string) => boolean) => said.findIndex((s, i) => i > 0 && test(s.who)) + 1;
  const n = upTo((w) => w === witness) || upTo((w) => w !== c.player) || Math.min(said.length, 2);
  return said.slice(0, n).flatMap((s, i) => {
    const ch = c.cast[s.who];
    // A line in brackets is the player's thought. Anybody else's says what they do, and is not speech.
    if (!ch || ch.look.kind === 'duck' || !utterance(s.text) || (/^\([^()]*\)$/.test(s.text) && s.who !== c.player)) return [];
    const who = heard(voiceOf(ch));
    return [{ key: spokenKey(who, s.text), who, text: s.text, part: i === 0 || s.who === c.player ? 'proof' : 'answer', ...(s.pose ? { pose: s.pose } : {}) } satisfies Spoken];
  });
}

/** Every line of a case that is said aloud, each once. */
export function spokenIn(c: Case): Spoken[] {
  const out = new Map<string, Spoken>();
  const add = (list: Spoken[]) => list.forEach((s) => out.has(s.key) || out.set(s.key, s));
  walkSteps(c.steps, (s) => {
    if (s.t !== 'cross') return;
    const lies = (st: Statement) => {
      const who = st.who ?? s.witness;
      if (st.contradiction) add(exchange(c, who, st.onCorrect ?? []));
      if (st.define?.answers) add(exchange(c, who, st.define.onCorrect ?? st.onCorrect ?? []));
      if (st.adds) lies(st.adds);
    };
    s.statements.forEach(lies);
  });
  const judge = presiding(c);
  const end = c.steps.find((s) => s.t === 'end');
  if (judge && end?.t === 'end') {
    const [main, bracketed] = ruling(end.title);
    const aside = bracketed.slice(1, -1);
    const who = heard(voiceOf(judge));
    add([{ key: spokenKey(who, main), who, text: main, part: 'verdict' }, ...(aside ? [{ key: spokenKey(who, aside), who, text: aside, part: 'aside' as const }] : [])]);
  }
  return [...out.values()];
}

/** The case that closes a season breaks its lies in the bigger way. */
export const isFinale = (c: Case): boolean => trialTrack(c) === 'finale';
