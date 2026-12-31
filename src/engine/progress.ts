import { ENDING_ID, EXPANSIONS, MAIN_CASES, PLUS_CASES, PLUS_TITLE, SEASONS, type Expansion } from '../data/cases';
import type { TitleStage } from '../data/titles';
import type { Case, Character, Recap } from './types';
import { peopleIn, recapNumbers, recapShow, type RecapShow, type Tally } from './walk';

/** The part of the save these questions need. A `Store` fits. */
export interface Saved {
  isCompleted(id: string): boolean;
  gagSeen(id: string): boolean;
  /** When a case was first closed, in milliseconds, if the save knows. */
  closedAt?(id: string): number | undefined;
  /** "Case order: All unlocked" in Settings puts every expansion on every menu, whatever is closed. */
  settings?: { unlockAll?: boolean };
}

/** The case lists the answers are worked out from. Tests pass their own, to try lists with expansions in them. */
export interface CaseLists {
  /** The main story: Series A, AI, B and Pre-Seed. Closed, it is "finished". */
  main: Case[];
  /** The seasons added after it, each with its own cases. */
  expansions: Pick<Expansion, 'name' | 'cases' | 'sign'>[];
  /** Every New Game+ copy. */
  plus: Case[];
}

const LISTS: CaseLists = { main: MAIN_CASES, expansions: EXPANSIONS, plus: PLUS_CASES };

/** Every case: the main story, then each expansion in the order listed. */
const everyCase = (lists: CaseLists): Case[] => [...lists.main, ...lists.expansions.flatMap((e) => e.cases)];

/** The group a case belongs to: the main story or one expansion. A verdict in the last open case of a group is that group's ending. */
const groupOf = (lists: CaseLists, caseId: string): Case[] | undefined => [lists.main, ...lists.expansions.map((e) => e.cases)].find((g) => g.some((c) => c.id === caseId));

/**
 * Whether the menus show the expansions at all: once the main story is closed, or with "All unlocked" in Settings.
 * The case list, the logo, the Data Dictionary, the Org Chart, the Endorsements, the signs and the recaps all ask this,
 * so a season is never on one of them and missing from another.
 */
export const expansionsShown = (save: Saved, lists: CaseLists = LISTS): boolean => !!save.settings?.unlockAll || lists.main.every((c) => save.isCompleted(c.id));

/**
 * Where the save stands in the story: everything the title screen and the case lists decide from it.
 *
 * "Finished" means the main story is closed, Case 0 included. Expansions are listed after it and are never
 * counted here, so adding one (now or years from now) cannot take New Game+, the Gallery, the duck or the
 * All-Hands away from a player who has them, or make the All-Hands play twice.
 */
export function storyState(save: Saved, lists: CaseLists = LISTS) {
  const closed = (c: Case) => save.isCompleted(c.id);
  const isMain = (id: string | undefined) => lists.main.some((c) => c.id === id);
  const all = everyCase(lists);
  const finished = lists.main.every(closed);
  /**
   * Expansions the player can see: the ones that have a case, once they are shown (`expansionsShown`). Until then the game
   * looks as it did before any expansion existed. One with no case yet is on its way, and is not shown or counted anywhere.
   */
  const expansions = expansionsShown(save, lists) ? lists.expansions.filter((e) => e.cases.length) : [];
  /** The case studies of the main story. The All-Hands is their ending, and theirs alone. */
  const studies = lists.plus.filter((c) => isMain(c.plusOf));
  const shipped = studies.every(closed);
  /** The first case not closed yet: the main story's, then each expansion's. The last case when everything is closed. */
  const next = all.find((c) => !closed(c)) ?? all[all.length - 1]!;
  /** The Data Dictionary's bonus entry opens with the Series B finale: every main case outside Pre-Seed. */
  const bonus = lists.main.filter((c) => c.season !== 'X').every(closed);
  const count = (list: Case[]) => list.filter(closed).length;
  return {
    /** The main story is closed: New Game+ is earned, the Gallery is on the title, and every expansion is open. */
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
     * The count on the Data Dictionary button: the main story's entries and its bonus entry, then each
     * expansion's on its own, so "25/25" stays "25/25" whatever is added after it.
     */
    dictionary: [`${count(lists.main) + (bonus ? 1 : 0)}/${lists.main.length + 1}`, ...expansions.map((e) => `${e.name} ${count(e.cases)}/${e.cases.length}`)].join(' · '),
    /** Every case registered after the main story, expansion by expansion. Empty until the main story is closed. */
    expansion: expansions.flatMap((e) => e.cases),
  };
}

/**
 * The title screen's line-up and the season named on it. The title follows the first open case; New Game+ takes
 * over once it is open. An expansion with a case still open comes before New Game+, so a player who finished
 * long ago sees a new season when it arrives.
 */
export function titleStage(save: Saved, plusOpen: boolean, lists: CaseLists = LISTS): { key: TitleStage; label: string } {
  const s = storyState(save, lists);
  const fresh = s.finished && s.expansion.some((c) => !save.isCompleted(c.id));
  if (plusOpen && !fresh) return { key: 'plus', label: PLUS_TITLE };
  return { key: s.next.season, label: SEASONS[s.next.season] };
}

/**
 * The signs on the title screen: one for each closed expansion that has one (Series C's "DAYS SINCE SOMEONE
 * BLAMED ATTRIBUTION"). The story ends on the day the sign turns to 1, so that is what it reads on the day the
 * last case is closed, and it goes up by one with each real day after. Nothing here names a season.
 */
export function titleSigns(save: Saved, now: number = Date.now(), lists: CaseLists = LISTS): { text: string; days: number }[] {
  if (!expansionsShown(save, lists)) return [];
  return lists.expansions.flatMap((e) => {
    const last = e.cases[e.cases.length - 1];
    if (!e.sign || !last || !e.cases.every((c) => save.isCompleted(c.id))) return [];
    const at = save.closedAt?.(last.id) ?? now;
    return [{ text: e.sign, days: 1 + Math.max(0, Math.floor((now - at) / 86_400_000)) }];
  });
}

/**
 * A season's recap with the player's numbers written in. The season is the group the case belongs to (the main
 * story, or one expansion), so the recap at the end of an expansion's last case counts that expansion and nothing else.
 */
export function seasonRecap(save: Tally, caseId: string, recap: Recap, lists: CaseLists = LISTS): RecapShow {
  return recapShow(recap, recapNumbers(save, groupOf(lists, caseId) ?? []));
}

/**
 * The recaps the title screen offers again (on the Hunch's Memory page): one for each expansion whose cases are all
 * closed and whose last case ends on one, with its presenter. None while the expansions are not shown.
 */
export function recaps(save: Saved & Tally, lists: CaseLists = LISTS): { name: string; who: Character; show: RecapShow }[] {
  if (!expansionsShown(save, lists)) return [];
  return lists.expansions.flatMap((e) => {
    const last = e.cases[e.cases.length - 1];
    if (!last || !e.cases.every((c) => save.isCompleted(c.id))) return [];
    const recap = last.steps.flatMap((s) => (s.t === 'wrap' && s.recap ? [s.recap] : []))[0];
    const who = recap && last.cast[recap.by];
    return recap && who ? [{ name: e.name, who, show: recapShow(recap, recapNumbers(save, e.cases)) }] : [];
  });
}

/**
 * After a verdict the player goes back to the case list, unless the verdict was an ending: then to the title,
 * where the ending is. The main story ends when its last case is closed, and each expansion ends the same way,
 * on its own.
 */
export function backToTitle(save: Saved, caseId: string, lists: CaseLists = LISTS): boolean {
  return !!groupOf(lists, caseId)?.every((c) => save.isCompleted(c.id));
}

/**
 * The case a verdict leads on to: the next one of its group that is not closed, if closing this one leaves it open.
 * None after an ending, which goes back to the title (`backToTitle`).
 */
export function nextCase(save: Saved, caseId: string, lists: CaseLists = LISTS): Case | null {
  const group = groupOf(lists, caseId) ?? [];
  const i = group.findIndex((c) => c.id === caseId);
  const j = group.findIndex((c, k) => k > i && !save.isCompleted(c.id));
  return j > 0 && (j === i + 1 || save.isCompleted(group[j - 1]!.id)) ? group[j]! : null;
}

/** Whether the verdict of this case, once it is closed, is an ending: every other case of its group is closed. */
export const endsAt = (save: Saved, caseId: string, lists: CaseLists = LISTS): boolean =>
  !!groupOf(lists, caseId)?.every((c) => c.id === caseId || save.isCompleted(c.id));

/**
 * Cases open in order inside their group: the first one, then each when the one before it is closed. The first
 * case of every expansion opens when the main story is closed, so no expansion waits for another.
 */
export function caseOpen(save: Saved, caseId: string, lists: CaseLists = LISTS): boolean {
  const group = groupOf(lists, caseId);
  if (!group) return false;
  const i = group.findIndex((c) => c.id === caseId);
  if (i > 0) return save.isCompleted(group[i - 1]!.id);
  return group === lists.main || lists.main.every((c) => save.isCompleted(c.id));
}

/** A case study opens with New Game+, except an expansion's: that one waits for its own case to be closed. */
export function studyOpen(save: Saved, study: Case, lists: CaseLists = LISTS): boolean {
  return lists.main.some((c) => c.id === study.plusOf) || save.isCompleted(study.plusOf ?? '');
}

/**
 * Whether a case is on the case list at all. The main story always is, locked or not. An expansion's cases join
 * the list when the main story is closed: before that a new player sees the game as it was without them. "All
 * unlocked" lists everything.
 */
export function caseListed(save: Saved, caseId: string, lists: CaseLists = LISTS): boolean {
  return lists.main.some((c) => c.id === caseId) || expansionsShown(save, lists);
}

/**
 * The Org Chart a player is shown. Someone who appears only in cases that are not on the case list yet (an
 * expansion's new people, before the main story is closed) is left off, and so is a team with nobody left in it:
 * until then the chart, and its count, are what they were before the expansion existed. `listed` is the cases on
 * the case list, `all` every case there is. Someone already met always shows, and so does someone in no case at all.
 */
export function orgShown<T extends { people: { looks: [id: string, label: string][] }[] }>(org: T[], listed: Case[], all: Case[], met: Set<string>): T[] {
  const inAny = (cases: Case[], p: T['people'][number]) => p.looks.some(([id]) => cases.some((c) => peopleIn(c).has(id)));
  return org
    .map((t) => ({ ...t, people: t.people.filter((p) => p.looks.some(([id]) => met.has(id)) || inAny(listed, p) || !inAny(all, p)) }))
    .filter((t) => t.people.length);
}

/**
 * The seasons named on the title logo: the main story's, then each expansion that has a case, once they are shown
 * (`expansionsShown`). A season with no case yet (an expansion on its way) is not announced.
 */
export function seasonPlates(save: Saved, lists: CaseLists = LISTS): string[] {
  const shown = [...lists.main, ...storyState(save, lists).expansion];
  return (Object.keys(SEASONS) as Case['season'][]).filter((k) => shown.some((c) => c.season === k)).map((k) => SEASONS[k]);
}
