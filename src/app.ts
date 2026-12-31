import { FILMS } from './data/films';
import { seniorCase } from './data/senior';
import { DECK_SIZE, deck, remark } from './data/review';
import { Game } from './engine/game';
import { definitionsOf, extrasOf, MAX_CREDIBILITY, peopleIn, walkSteps } from './engine/walk';
import { partCheckpoint, partsOf, type Part } from './engine/parts';
import { backToTitle, caseListed, caseOpen, endsAt, expansionsShown, nextCase, orgShown, recaps, seasonPlates, storyState, studyOpen, titleSigns, titleStage } from './engine/progress';
import { artIn, backgroundArt, exactPose, propArt, revealArt, spriteArt } from './ui/art';
import type { Case } from './engine/types';
import type { Store } from './engine/save';
import { Quit, type CaseCard, type View } from './ui/view';
import { plainCrash } from './ui/plaincrash';
import { CASES, EXPANSIONS, MAIN_CASES, PLUS_CASES, PLUS_INTRO, PLUS_TITLE, SEASONS, UPCOMING } from './data/cases';
import { aiCast, cast } from './data/cast';
import { TITLE_BACKDROP, TITLE_BACKDROP_NEXT, TITLE_CAST, TITLE_CAST_NEXT } from './data/titles';
import { DICTIONARY, SECRET_ENTRY } from './data/dictionary';
import { MEMORIES, MEMORY_EXTRAS } from './data/memory';
import { ENDORSEMENTS, type Progress } from './data/endorse';
import { CULPRITS } from './data/culprits';
import { ORG } from './data/org';
import { firstTitle } from './data/firsttitle';
import { ALL_HANDS, APPENDIX, DECK_PAGES } from './data/allhands';

/** The save and the screen, made by `main.ts` before the cases were here. */
let store: Store;
let view: View;

/** Every playable case: the main game, then the New Game+ copies. */
const ALL_CASES = [...CASES, ...PLUS_CASES, PLUS_INTRO];

/**
 * Test fixtures: short cases under `tests/fixtures/` that exist to exercise a step before (or beyond what) a
 * released case uses it. The dev server adds one to the case list with `?fixture=<name>`, open from the start,
 * which is how the browser player reaches it. The production build has none and never asks for one.
 */
const FIXTURES: Case[] = [];
async function loadFixture() {
  if (!import.meta.env.DEV) return;
  const name = new URLSearchParams(location.search).get('fixture');
  if (!name || !/^[\w-]+$/.test(name)) return;
  const mod = (await import(/* @vite-ignore */ `/tests/fixtures/${name}.ts`)) as { default: Case };
  FIXTURES.push(mod.default);
  ALL_CASES.push(mod.default);
}

/** The case the player chose to go on to at the last verdict. */
let onward: string | null = null;

/** The case study after this one that is open and not closed yet, in the order of the list. */
const nextStudy = (id: string): Case | null => {
  const at = PLUS_CASES.findIndex((c) => c.id === id);
  return PLUS_CASES.find((c, i) => i > at && !store.isCompleted(c.id) && studyOpen(store, c)) ?? null;
};

/** Plays a case to its verdict. Resolves true at the verdict, false if the player quit to the title. */
async function playCase(id: string, resume: boolean, part?: Part): Promise<boolean> {
  const found = ALL_CASES.find((x) => x.id === id);
  if (!found) return false;
  const saved = !part && resume ? store.gameOf(id) : undefined;
  // A saved game goes on as it was started, whatever Settings says now. New Game+ has rules of its own.
  const senior = saved ? !!saved.senior : store.settings.difficulty === 'senior' && !found.plusOf && found.id !== PLUS_INTRO.id;
  const c = senior ? seniorCase(found) : found;
  const cp = part ? partCheckpoint(c, part, store) : saved;
  const next = part ? null : c.plusOf ? nextStudy(id) : nextCase(store, id);
  const label = next && `${SEASONS[next.season].split(' · ')[0]} ${next.plusOf ? 'Case study' : 'Case'} ${next.label ?? next.number}`;
  const game = new Game(view, c, store, {
    next: next && { label: label!, title: next.title },
    back: c.plusOf || endsAt(store, id) ? 'Back to title' : 'Case list',
  });
  onward = null;
  try {
    await game.play(cp ?? undefined, part && `(${c.title}. ${part.kind}: ${part.text})`);
    if (game.onward) onward = next!.id;
    return true;
  } catch (e) {
    // Returning to the title is a normal exit; progress was saved along the way.
    if (!(e instanceof Quit)) throw e;
    return false;
  }
}

/** Goes on from one case to the next for as long as the player asks for it at the verdict. The answer is about the last one played. */
async function playOn(id: string, finished: boolean | null): Promise<{ id: string; finished: boolean | null }> {
  while (finished && onward) {
    id = onward;
    onward = null;
    finished = await openCase(id);
  }
  return { id, finished };
}

/** A closed case opens on its file: play it again, or go to one part. Null when the player goes back to the list. */
async function openFile(c: Case): Promise<boolean | null> {
  const parts = partsOf(c);
  const found = store.foundOf(c.plusOf ?? c.id);
  const go = await view.caseFile({
    id: c.id,
    label: c.label ?? String(c.number),
    title: c.title,
    tagline: c.tagline,
    best: store.bestOf(c.id),
    max: c.maxCredibility ?? MAX_CREDIBILITY,
    culprit: CULPRITS[c.plusOf ?? c.id],
    senior: store.isSenior(c.id),
    fix: fixLabel(c),
    extras: c.plusOf ? undefined : extrasCount(c),
    parts: parts.map((p) => ({ kind: p.kind, text: p.text, missing: c.plusOf ? 0 : p.extras.filter((id) => !found.includes(id)).length })),
    saved: !!store.gameOf(c.id),
  });
  if (go === 'back') return null;
  return playCase(c.id, false, go.startsWith('part:') ? parts[Number(go.slice(5))] : undefined);
}

/** Opens a case from a case list. One with a saved game asks first: carry on, or start it again (a closed case: its file). Null: back to the list. */
async function openCase(id: string): Promise<boolean | null> {
  const closed = store.isCompleted(id) && ALL_CASES.find((x) => x.id === id);
  if (!store.gameOf(id)) {
    if (closed) return openFile(closed);
    await seasonGag(id);
    return playCase(id, false);
  }
  const c = ALL_CASES.find((x) => x.id === id);
  const choice = await view.message('In progress', 'Saved game', `${c?.title ?? 'This case'} is in progress.\n\nContinue where you left off, or ${closed ? 'open the case file to start it again or go to one part' : 'start it again'}. ${closed ? 'That' : 'Starting again'} keeps your verdicts and extras, and replaces the saved game in this case only.`, 'Continue', 'win', closed ? 'Case file' : 'Start over');
  if (choice === 'alt' && closed) return openFile(closed);
  return playCase(id, choice !== 'alt');
}


/** Everyone the player has met: the people in every closed case, main game and New Game+. */
function metPeople(): Set<string> {
  const met = new Set<string>();
  for (const c of [...CASES, ...PLUS_CASES]) if (store.isCompleted(c.id)) peopleIn(c).forEach((id) => met.add(id));
  return met;
}

/** Each character id's person on the Org Chart: one key per person (their first look), and their "Reports to" line. */
const PERSON = new Map<string, { key: string; line: string }>();
/**
 * Looks that are a disguise, so they get no intro card: the person's Org Chart line ("Is four people. Is one
 * person.") would give their case away. The card waits until the person speaks as themselves.
 */
const DISGUISES = new Set(['pat_web', 'pat_app', 'pat_crm', 'caller']);
for (const team of ORG) for (const p of team.people) for (const [id] of p.looks) if (!DISGUISES.has(id)) PERSON.set(id, { key: p.looks[0]![0], line: p.reports });

/**
 * The Gallery: the sprites of everyone met (every outfit), the rooms of closed cases, the pictures of their
 * evidence, and the season cards of seasons begun. Each section says how many pictures are still locked.
 */
/** The season scenes to watch again: an opening once its season has a closed case, and a closing once its last case is closed. */
function scenes() {
  return (Object.keys(FILMS) as Case['season'][]).flatMap((s) => {
    const cases = CASES.filter((c) => c.season === s);
    const name = SEASONS[s].split(' · ')[0];
    return [
      ...(cases.some((c) => store.isCompleted(c.id)) ? [{ id: `${s}_open`, label: `${name}, opening` }] : []),
      ...(store.isCompleted(cases.at(-1)!.id) ? [{ id: `${s}_close`, label: `${name}, closing` }] : []),
    ];
  });
}

function gallery() {
  const closed = [...CASES, ...PLUS_CASES].filter((c) => store.isCompleted(c.id));
  const met = metPeople();
  // One entry per picture: copies that share one (the four Hunches, the investor on the phone and Pat's
  // caller) count once, and it is found as soon as anyone wearing it has been met.
  const pictures = new Map<string, { src: string; caption: string } | null>();
  for (const team of ORG)
    for (const p of team.people)
      for (const [id, label] of p.looks) {
        const art = spriteArt(aiCast[id]?.art ?? id, 'normal');
        if (!art) continue;
        if (pictures.get(art.still)) continue;
        pictures.set(art.still, met.has(id) ? { src: art.still, caption: `${aiCast[id]?.name ?? id} · ${label}` } : null);
      }
  const people = [...pictures.values()].filter((x): x is { src: string; caption: string } => !!x);
  const peopleLocked = pictures.size - people.length;
  // Rooms: every set and place a closed case visits.
  const used = new Set<string>(['defense', 'prosecution', 'witness', 'judge', 'overview', 'cocounsel']);
  for (const c of closed) {
    if (c.set) used.add(c.set);
    walkSteps(c.steps, (s) => {
      if (s.t === 'scene') {
        used.add(s.spot);
        if (s.set) used.add(s.set);
      }
      if (s.t === 'investigate') for (const pl of s.places) used.add(pl.spot);
    });
    // Some rooms are only where someone stands: Hunter's farm call, the board observer's Zoom.
    for (const id of peopleIn(c)) used.add(c.spots?.[id] ?? c.cast[id]!.spot);
  }
  if (store.gagSeen('allhands')) used.add('allhands');
  const nice = (k: string) => k.replace(/_/g, ' · ').replace(/^./, (x) => x.toUpperCase());
  const roomKeys = artIn('bg').filter((k) => !k.startsWith('card_'));
  const rooms = roomKeys.filter((k) => used.has(k) || used.has(k.split('_')[0]!)).map((k) => ({ src: backgroundArt(k)!, caption: nice(k) }));
  // Evidence pictures, once each.
  const pics = new Map<string, { src: string; caption: string }>();
  for (const c of closed)
    for (const ev of Object.values(c.evidence)) {
      const pic = ev.pic ?? ev.id;
      const src = propArt(pic);
      if (src && !pics.has(pic)) pics.set(pic, { src, caption: ev.name });
    }
  const seasons = [...new Set(closed.map((c) => c.season))];
  const cards = artIn('bg').filter((k) => k.startsWith('card_'));
  return [
    { title: 'People', items: people, locked: peopleLocked },
    { title: 'Rooms', items: rooms, locked: roomKeys.length - rooms.length },
    { title: 'Evidence', items: [...pics.values()], locked: artIn('prop').length - pics.size },
    { title: 'What really happened', items: closed.filter((c) => !c.plusOf && revealArt(c.id)).map((c) => ({ src: revealArt(c.id)!, caption: c.title })), locked: artIn('reveal').filter((id) => !closed.some((c) => c.id === id)).length },
    { title: 'Season cards', items: cards.filter((k) => seasons.includes(k.slice(5) as Case['season'])).map((k) => ({ src: backgroundArt(k)!, caption: SEASONS[k.slice(5) as Case['season']] ?? k })), locked: cards.filter((k) => !seasons.includes(k.slice(5) as Case['season'])).length },
  ].filter((s) => s.items.length || s.locked);
}

/** Where a person not met yet first turns up, as a hint on their silhouette. */
function firstSeen(ids: string[]): string {
  const c = CASES.filter(listed).find((x) => ids.some((id) => peopleIn(x).has(id)));
  return c ? `First seen in ${caseName(c)}` : 'Not in any case yet';
}

/** "Case 3" on the title screen's pages. An expansion numbers its cases from 1 again, so its cases name the season: "Series C Case 3". */
function caseName(c: Case): string {
  const season = EXPANSIONS.find((e) => e.cases.includes(c))?.name;
  return `${season ? `${season} ` : ''}Case ${c.label ?? c.number}`;
}

/** Every definition a witness has given, for the Overheard page: the ones heard, and how many there are. */
function overheard() {
  const heard: { label: string; word: string; who: string; text: string }[] = [];
  let total = 0;
  // An expansion's definitions join the count when its cases join the case list.
  for (const c of CASES.filter(listed)) {
    const found = store.foundOf(c.id);
    for (const d of definitionsOf(c)) {
      total++;
      if (found.includes(d.id)) heard.push({ label: caseName(c), word: d.word, who: d.who, text: d.text });
    }
  }
  return { heard, total };
}

/** "met/total" people on the Org Chart. */
function orgCount(): string {
  const met = metPeople();
  const people = org().flatMap((t) => t.people);
  return `${people.filter((p) => p.looks.some(([id]) => met.has(id))).length}/${people.length}`;
}

/** The Org Chart as the player sees it: an expansion's new people join it when its cases join the case list. */
const org = () =>
  orgShown(ORG, CASES.filter(listed), CASES, metPeople()).map((t) => ({ ...t, people: t.people.map((p) => (p.later && store.isCompleted(p.later.after) ? { ...p, reports: p.later.reports } : p)) }));

/**
 * The first time the first case of Series AI, Series B, Pre-Seed or Series C is opened, a joke pop-up plays
 * first (see `View.seasonGag`). Replays, New Game+ and a case already in progress skip it.
 */
async function seasonGag(id: string) {
  const c = CASES.find((x) => x.id === id);
  if (!c || c.season === 'A') return;
  if (CASES.find((x) => x.season === c.season) !== c || store.isCompleted(c.id) || store.gagSeen(c.season)) return;
  await view.seasonGag(c.season, aiCast);
  store.markGag(c.season);
}

/** Extras found in a case out of the extras it has, or nothing if it has none. */
function extrasCount(c: Case): [number, number] | undefined {
  const all = extrasOf(c).list.map((e) => e.id);
  return all.length ? [store.foundOf(c.id).filter((id) => all.includes(id)).length, all.length] : undefined;
}

/** The action item the player shipped when closing this case. */
function fixLabel(c: Case): string | undefined {
  const end = c.steps.find((s) => s.t === 'end');
  const pick = store.fixOf(c.id);
  return end?.t === 'end' ? end.choices?.find((ch) => ch.id === pick)?.label : undefined;
}

/**
 * The case list. After a verdict the player comes back here, with the next open case in focus, instead of
 * starting again from the title. Quitting a case still goes to the title, and so does closing the last case of
 * the main story: its ending (the duck on the logo) is on the title screen. An expansion ends the same way.
 */
async function caseSelect() {
  // Back from a case's file, the list opens where it was left.
  let at: string | undefined;
  for (;;) {
    const pick = await view.caseSelect(caseCards(), { title: 'Case select', rooms: ROOMS, at, difficulty: true, ...(reviewOpen() ? { review: reviewLine() } : {}) });
    at = undefined;
    if (pick === 'back') return;
    if (pick === 'review') {
      await slideReview();
      continue;
    }
    const { id, finished } = await playOn(pick, await openCase(pick));
    if (finished === null) {
      at = id;
      continue;
    }
    if (!finished || backToTitle(store, id)) return;
  }
}

/** The Monday Slide Review opens once Series A is closed, whose people present in it. */
const reviewOpen = () => MAIN_CASES.every((c) => c.season !== 'A' || store.isCompleted(c.id));
/** The player's own date: the deck of the day changes at their midnight. */
const today = () => {
  const d = new Date();
  return [d.getFullYear(), String(d.getMonth() + 1).padStart(2, '0'), String(d.getDate()).padStart(2, '0')].join('-');
};
function reviewLine(): string {
  const r = store.review;
  if (r.day === today()) return `Today's deck: ${r.dayScore} of ${DECK_SIZE}. Your best score is ${r.best}. Play another deck.`;
  return `Ten slides. Some of them are honest. ${r.decks ? `Your best score is ${r.best}. Today's deck is waiting.` : 'Find the part that misleads.'}`;
}

/** The deck of the day first (the same ten slides for everybody that day), and then as many others as they like. */
async function slideReview() {
  for (;;) {
    const day = today();
    const daily = store.review.day !== day;
    const name = daily ? "Today's deck" : 'Another deck';
    const marks = await view.slideReview(deck(daily ? day : `${day} ${store.review.decks}`), aiCast, name);
    if (!marks) return;
    const score = marks.filter(Boolean).length;
    store.setReview(score, daily ? day : null);
    const say = remark(score);
    const go = await view.reviewResult({
      name, marks, best: store.review.best, who: aiCast[say.who]!, text: say.text,
      note: daily ? 'Everybody gets the same deck today. There is a new one tomorrow.' : `Decks reviewed: ${store.review.decks}.`,
      copy: `Ada Query: Analyst at Law\nThe Monday Slide Review, ${daily ? day : 'extra deck'}: ${score}/${marks.length}\n${marks.map((m) => (m ? '🟩' : '🟥')).join('')}`,
    });
    if (go !== 'again') return;
  }
}

/** The room behind each season's board on the case list: the one behind its title line-up. */
const ROOMS = Object.fromEntries((Object.keys(SEASONS) as Case['season'][]).map((s) => [SEASONS[s], backgroundArt(TITLE_BACKDROP_NEXT[s] ?? '') ?? backgroundArt(TITLE_BACKDROP[s])]));

function caseCards(): CaseCard[] {
  return [
    // Cases unlock in order: each one needs the previous verdict. An expansion is listed once the main story is closed.
    ...CASES.filter(listed).map((c) => ({
      id: c.id,
      number: c.number,
      label: c.label ?? String(c.number),
      season: SEASONS[c.season],
      title: c.title,
      tagline: c.tagline,
      best: store.bestOf(c.id),
      extras: extrasCount(c),
      fix: fixLabel(c),
      culprit: CULPRITS[c.id],
      senior: store.isSenior(c.id),
      progress: !!store.gameOf(c.id),
      latest: store.checkpoint?.caseId === c.id,
      status: store.isCompleted(c.id) ? ('done' as const) : store.settings.unlockAll || caseOpen(store, c.id) ? ('new' as const) : ('locked' as const),
    })),
    ...FIXTURES.map((c) => ({ id: c.id, number: c.number, label: c.label ?? String(c.number), season: 'Test fixtures', title: c.title, tagline: c.tagline, status: 'new' as const, best: store.bestOf(c.id), progress: !!store.gameOf(c.id), latest: store.checkpoint?.caseId === c.id })),
    // A teaser sits with its season, after the cases that are out. An expansion's teasers are listed when its cases are.
    ...UPCOMING.filter((u) => !u.season || MAIN_CASES.some((c) => c.season === u.season) || listed(null)).map((u) => ({ id: `upcoming-${u.season ?? ''}${u.number}`, number: u.number, label: String(u.number), season: u.season ? SEASONS[u.season] : 'Coming soon', title: u.title, tagline: u.tagline, status: 'locked' as const, best: 0 })),
  ];
}

/** Whether a case (or, with null, an expansion's teaser) is on the case list: see `caseListed`. */
const listed = (c: Case | null): boolean => (c ? caseListed(store, c.id) : expansionsShown(store));

/** New Game+ opens only when the main story is closed, Case 0 included. The "unlock all" setting does not open it. */
const plusEarned = () => storyState(store).finished;
/** For testing: ten pokes of the title logo, or "?plus" in the address, open it early. */
const plusTest = () => !!store.settings.plusTest || new URLSearchParams(location.search).has('plus');
const plusOpen = () => plusEarned() || plusTest();

/**
 * The New Game+ case list: every case study of the main story is open, in any order. An expansion's waits
 * until its own case is closed. The first visit starts with a short scene.
 */
async function plusSelect(at?: string): Promise<void> {
  if (!store.isCompleted(PLUS_INTRO.id)) {
    // New Game+ is switched on by refusing a fake "prove you are not a robot" pop-up. Nothing is pasted anywhere: it is only a screen.
    for (;;) {
      const pick = await view.captchaGag(cast.hunch);
      if (pick === 'alt') break;
      await view.message(
        'HOLD IT!',
        'Never paste for a pop-up.',
        'A real CAPTCHA asks about traffic lights. It never asks for your terminal, and whatever is on the clipboard, the pop-up put it there.\n\n(Nothing was pasted. This one is only a joke. Try the other button.)',
        'Back to the pop-up',
        'lose',
      );
    }
    await playCase(PLUS_INTRO.id, false);
    // Left half-way: back to the title, and the scene plays again next time.
    if (!store.isCompleted(PLUS_INTRO.id)) return;
  }
  const cards: CaseCard[] = PLUS_CASES.map((c) => ({
    id: c.id,
    number: c.number,
    label: c.label ?? String(c.number),
    season: SEASONS[c.season],
    title: c.title,
    tagline: c.tagline,
    // Grades are named on a five-bar scale; New Game+ has three bars.
    best: Math.round((store.bestOf(c.id) / (c.maxCredibility ?? 5)) * 5),
    culprit: CULPRITS[c.plusOf ?? c.id],
    progress: !!store.gameOf(c.id),
    latest: store.checkpoint?.caseId === c.id,
    status: store.isCompleted(c.id) ? ('done' as const) : studyOpen(store, c) ? ('new' as const) : ('locked' as const),
  }));
  const pick = await view.caseSelect(cards, {
    title: PLUS_TITLE,
    rooms: ROOMS,
    at,
    note: 'Mika is turning every case into a case study, and Remi wants one label per case. Three bars of Credibility. Hints cost one bar. Two extra items in the drive. One more question before each verdict.',
  });
  if (pick !== 'back' && (await playOn(pick, await openCase(pick))).finished === null) return plusSelect(pick);
}

/** Hunch's memory of the player: one per closed case, newest first, then a few about how they play. Open once Series AI Case I is closed, or when a season's recap can be watched again from it. */
const memoryOpen = () => store.isCompleted('slop-join') || recaps(store).length > 0;
function memories() {
  const out: { text: string; when: string; true?: boolean }[] = [];
  for (const c of CASES) {
    const m = MEMORIES[c.id];
    if (!m || !store.isCompleted(c.id)) continue;
    out.unshift({ ...m, when: c.season === 'A' ? `Case ${c.label ?? c.number} · imported from before Hunch had memory` : `Saved after ${caseName(c)}` });
  }
  if (store.gagSeen('rescued')) out.unshift({ text: MEMORY_EXTRAS.rescued, when: 'Saved at 4% battery' });
  if (CASES.some((c) => store.foundOf(c.id).includes('preread'))) out.push({ text: MEMORY_EXTRAS.preread, when: 'Inferred' });
  if (CASES.some((c) => store.fixOf(c.id))) out.push({ text: MEMORY_EXTRAS.shipped, when: 'Inferred' });
  const perfect = store.perfectCount(5, false);
  if (perfect >= 2) out.push({ text: MEMORY_EXTRAS.perfect(perfect), when: 'Inferred, generously' });
  // The one that is true goes on top.
  out.sort((a, b) => Number(!!b.true) - Number(!!a.true));
  return out.length ? out : [{ text: MEMORY_EXTRAS.empty, when: 'Just now' }];
}

/** What the save says, for the Endorsements page. */
function progress(): Progress {
  const main = CASES.filter((c) => !c.plusOf);
  return {
    closed: (id) => store.isCompleted(id),
    perfect: (id) => store.isCompleted(id) && store.bestOf(id) >= 5,
    perfects: store.perfectCount(5, false),
    found: (id, extra) => store.foundOf(id).includes(extra),
    allExtras: main.filter((c) => {
      const n = extrasCount(c);
      return !!n && n[0] === n[1];
    }).length,
    shipped: main.filter((c) => store.fixOf(c.id)).length,
    gag: (id) => store.gagSeen(id),
    plusClosed: PLUS_CASES.filter((c) => store.isCompleted(c.id)).length,
  };
}
function endorsements() {
  const p = progress();
  // An expansion's endorsements join the page when its cases join the case list.
  const open = expansionsShown(store);
  return ENDORSEMENTS.filter((e) => !e.expansion || open).map((e) => ({ skill: e.skill, by: aiCast[e.by]!, note: e.note, hint: e.hint, earned: e.earned(p) }));
}

const allHands = () => view.allHands(ALL_HANDS, APPENDIX, DECK_PAGES, aiCast);

/**
 * Everything that needs the cases. `opening` is the title screen `main.ts` already drew for a new player: its answer is
 * waited for in place of drawing the same screen again.
 */
export async function run(theStore: Store, theView: View, opening: Promise<string> | null) {
  store = theStore;
  view = theView;
  await loadFixture();
  // Intro cards: the first time anyone speaks, their card says who they are (see `View.introduce`).
  view.setIntros((id) => PERSON.get(id) ?? null);
  // `?crash` in the address shows the crash screen once, for testing it.
  let crashTest = new URLSearchParams(location.search).has('crash');
  for (;;) {
    try {
      if (crashTest) {
        crashTest = false;
        throw new Error('Test crash: ?crash is in the address.');
      }
      const first = opening;
      opening = null;
      await titleLoop(first);
    } catch (e) {
      // A bug should cost the player a trip to the title screen, not the whole game. Progress was saved as they went.
      // Hunch files the incident report; the data team's correction on it says what really happened.
      console.error(e);
      // The version goes first, so a bug report says which build it came from.
      const detail = `Version ${__APP_VERSION__}. ${e instanceof Error ? e.message : String(e)}`;
      try {
        await view.crash(aiCast.hunch!, detail);
      } catch (e2) {
        // The crash screen broke too, so the view itself may be in a bad state: plain text, and a reload.
        console.error(e2);
        plainCrash(detail);
        return;
      }
    }
  }
}

/** The title screen, and everything opened from it. Returns only by throwing. */
async function titleLoop(opening: Promise<string> | null) {
  for (;;) {
    const story = storyState(store);
    // The last case study of the main story shipped, however the player got there: the All-Hands, once.
    // The "+" on the logo plays it again. An expansion's case studies never bring it back.
    if (story.allHandsDue) {
      store.markGag('allhands');
      await allHands();
    }
    // Continue opens the case played last. The New Game+ opening scene is never continued: left halfway, it plays again from New Game+.
    const cp = store.games.find((g) => [...CASES, ...PLUS_CASES, ...FIXTURES].some((c) => c.id === g.caseId));
    const canContinue = !!cp;
    // The title screen follows the player: the season of the first case that isn't closed yet has its own
    // line-up, and so does New Game+. Pre-Seed is listed from the start, and locked until the Series B finale is closed.
    const at = titleStage(store, plusOpen());
    // A stage's next line-up and backdrop take over once their own pictures are packed (a season written before its art).
    const next = TITLE_CAST_NEXT[at.key]?.map((m) => ({ who: aiCast[m.who]!, pose: m.pose }));
    const drawn = !!next?.every((m) => exactPose(m.who.art ?? m.who.id, m.pose));
    const room = TITLE_BACKDROP_NEXT[at.key];
    const stage = {
      key: at.key,
      cast: drawn ? next! : TITLE_CAST[at.key].map((m) => ({ who: aiCast[m.who]!, pose: m.pose })),
      backdrop: room && backgroundArt(room) ? room : TITLE_BACKDROP[at.key],
    };
    const args: Parameters<View['title']> = [
      stage,
      canContinue,
      at.label,
      story.dictionary,
      seasonPlates(store),
      story.duck,
      plusOpen() ? { ...story.studies, test: !plusEarned(), shipped: story.shipped } : null,
      orgCount(),
      memoryOpen(),
      store.mainCompleted ? `${endorsements().filter((e) => e.earned).length}/${endorsements().length}` : '',
      // The Gallery opens with the ending of the main story.
      story.finished ? String(gallery().reduce((n, s) => n + s.items.length, 0)) : '',
      // A closed expansion leaves its sign on the wall, counting real days.
      titleSigns(store),
    ];
    if (import.meta.env.DEV && opening && JSON.stringify(args) !== JSON.stringify(firstTitle())) console.error('src/data/firsttitle.ts is out of date: a new player should see', JSON.stringify(args.slice(1)));
    const choice = await (opening ?? view.title(...args));
    opening = null;
    view.setLoading(false);
    if (choice === 'continue' && cp) {
      // A verdict leads to the same places however the case was opened.
      const { id, finished } = await playOn(cp.caseId, await playCase(cp.caseId, true));
      if (finished && CASES.some((c) => c.id === id) && !backToTitle(store, id)) await caseSelect();
    }
    else if (choice === 'select') await caseSelect();
    else if (choice === 'plus') await plusSelect();
    else if (choice === 'plustest') store.setSettings({ plusTest: !store.settings.plusTest });
    else if (choice === 'allhands') await allHands();
    else if (choice === 'dictionary') {
      const entry = (c: Case) => ({ label: caseName(c), entry: store.isCompleted(c.id) ? (DICTIONARY[c.id] ?? null) : null });
      await view.dictionary([
        ...MAIN_CASES.map(entry),
        // The main story's last entry opens with the Series B finale.
        { label: 'Bonus', entry: story.bonus ? SECRET_ENTRY : null },
        ...story.expansion.map(entry),
      ], overheard());
    } else if (choice === 'org') await view.orgChart(org(), aiCast, metPeople(), firstSeen);
    else if (choice === 'memory') {
      // A season's recap can be watched again from here once the season is closed. It comes back to this page.
      for (;;) {
        const again = recaps(store);
        const go = await view.memory(memories(), again.map((r) => r.show.title));
        const r = go.startsWith('recap:') ? again[Number(go.slice(6))] : undefined;
        if (!r) break;
        await view.unwrapped(r.show, r.who, '← Back');
      }
    }
    else if (choice === 'endorse') await view.endorsements(endorsements());
    else if (choice === 'gallery') {
      // A season's scenes can be watched again from here. Each comes back to this page.
      for (;;) {
        const go = await view.showGallery(gallery(), scenes());
        if (!go.startsWith('film:')) break;
        const [season, which] = go.slice(5).split('_') as [Case['season'], 'open' | 'close'];
        await view.film(`${season}_${which}`, FILMS[season][which], `${SEASONS[season]}: ${which === 'open' ? 'opening' : 'closing'} scene`);
        view.endFilm();
      }
    }
    else if (choice === 'settings') await view.settingsScreen();
  }
}
