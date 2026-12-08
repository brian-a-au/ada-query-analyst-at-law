import { CASES, ENDING_ID, MAIN_CASES, PLUS_CASES, PLUS_TITLE, SEASONS } from '../data/cases';
import type { TitleStage } from '../data/titles';
import type { Case } from './types';

/** The part of the save these questions need. A `Store` fits. */
export interface Saved {
  isCompleted(id: string): boolean;
  gagSeen(id: string): boolean;
}

/** The case lists the answers are worked out from. Tests pass their own, to try a list with an expansion in it. */
export interface CaseLists {
  /** The main story: Series A, AI, B and Pre-Seed. */
  main: Case[];
  /** Every case, the main story first. */
  all: Case[];
  /** Every New Game+ copy. */
  plus: Case[];
}

const LISTS: CaseLists = { main: MAIN_CASES, all: CASES, plus: PLUS_CASES };

/**
 * Where the save stands in the story: everything the title screen and the case lists decide from it.
 *
 * "Finished" means the main story is closed, Case 0 included. An expansion (Series C) is registered after it and
 * is never counted here, so adding one cannot take New Game+, the Gallery, the duck or the All-Hands away from
 * a player who has them, or make the All-Hands play twice.
 */
export function storyState(save: Saved, lists: CaseLists = LISTS) {
  const closed = (c: Case) => save.isCompleted(c.id);
  const isMain = (id: string | undefined) => lists.main.some((c) => c.id === id);
  const expansion = lists.all.filter((c) => !isMain(c.id));
  /** The case studies of the main story. The All-Hands is their ending, and theirs alone. */
  const studies = lists.plus.filter((c) => isMain(c.plusOf));
  const finished = lists.main.every(closed);
  const shipped = studies.every(closed);
  /** The first case not closed yet, in unlock order; the last one when everything is closed. */
  const next = lists.all.find((c) => !closed(c)) ?? lists.all[lists.all.length - 1]!;
  /** The Data Dictionary's bonus entry opens with the Series B finale: every main case outside Pre-Seed. */
  const bonus = lists.main.filter((c) => c.season !== 'X').every(closed);
  const count = (list: Case[]) => list.filter(closed).length;
  return {
    /** The main story is closed: New Game+ is earned, the Gallery is on the title, and a verdict in it returns to the title. */
    finished,
    /** Case 0 is closed: the duck sits on the title logo. */
    duck: save.isCompleted(ENDING_ID),
    /** Every main case study is closed: the "+" on the title logo, which replays the All-Hands. */
    shipped,
    /** The All-Hands has been earned and not shown yet. It plays once. */
    allHandsDue: shipped && !save.gagSeen('allhands'),
    /** New Game+ copies closed, of all there are (the count on the New Game+ button). */
    studies: { done: count(lists.plus), total: lists.plus.length },
    next,
    bonus,
    /**
     * The count on the Data Dictionary button: the main story's entries and its bonus entry, then an
     * expansion's on their own, so "25/25" stays "25/25" when an expansion is added.
     */
    dictionary: `${count(lists.main) + (bonus ? 1 : 0)}/${lists.main.length + 1}${expansion.length ? ` · Series C ${count(expansion)}/${expansion.length}` : ''}`,
    /** Cases registered after the main story (Series C). */
    expansion,
  };
}

/**
 * The title screen's line-up and the season named on it. The title follows the first open case; New Game+ takes
 * over once it is open. An expansion with a case still open comes before New Game+, so a player who finished
 * long ago sees the new season when it arrives.
 */
export function titleStage(save: Saved, plusOpen: boolean, lists: CaseLists = LISTS): { key: TitleStage; label: string } {
  const s = storyState(save, lists);
  const fresh = s.finished && s.expansion.some((c) => !save.isCompleted(c.id));
  if (plusOpen && !fresh) return { key: 'plus', label: PLUS_TITLE };
  return { key: s.next.season, label: SEASONS[s.next.season] };
}

/**
 * After a verdict the player goes back to the case list, unless the verdict was an ending: then to the title,
 * where the ending is. The main story ends when its last case is closed, and so does an expansion.
 */
export function backToTitle(save: Saved, caseId: string, lists: CaseLists = LISTS): boolean {
  const main = lists.main.some((c) => c.id === caseId);
  return lists.all.filter((c) => lists.main.includes(c) === main).every((c) => save.isCompleted(c.id));
}

/** Cases open in order: the first one, then each when the one before it is closed. So an expansion opens when the main story's last case is closed. */
export function caseOpen(save: Saved, caseId: string, lists: CaseLists = LISTS): boolean {
  const i = lists.all.findIndex((c) => c.id === caseId);
  return i === 0 || (i > 0 && save.isCompleted(lists.all[i - 1]!.id));
}

/** A case study opens with New Game+, except an expansion's: that one waits for its own case to be closed. */
export function studyOpen(save: Saved, study: Case, lists: CaseLists = LISTS): boolean {
  return lists.main.some((c) => c.id === study.plusOf) || save.isCompleted(study.plusOf ?? '');
}

/** The seasons named on the title logo: the ones that have a case. A season with none yet (an expansion on its way) is not announced. */
export function seasonPlates(lists: CaseLists = LISTS): string[] {
  return (Object.keys(SEASONS) as Case['season'][]).filter((k) => lists.all.some((c) => c.season === k)).map((k) => SEASONS[k]);
}
