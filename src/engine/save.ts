import type { Spot } from './types';

export type TextSpeed = 'slow' | 'normal' | 'fast' | 'instant';

/** How long auto-play leaves a line up. */
export type AutoSpeed = 'slow' | 'normal' | 'fast';

export interface Settings {
  textSpeed: TextSpeed;
  shake: boolean;
  /** Play any case in any order, for demos and replays. Off by default. */
  unlockAll?: boolean;
  /** The volume of everything, 0 to 1. Missing means full. */
  sound?: number;
  /** Levels under it, 0 to 1. Missing means full: read them with `levelsOf`. */
  musicLevel?: number;
  voicesLevel?: number;
  effectsLevel?: number;
  /** The music switch from before there were levels. Kept in step with `musicLevel`, so an older release still reads it. */
  music?: boolean;
  /** Size of the dialogue text. Missing means normal. */
  textSize?: 'normal' | 'large' | 'larger';
  /** Testers only: opens New Game+ before every case is closed. Toggled by poking the title logo ten times. */
  plusTest?: boolean;
  /** What a case is started with (`src/data/senior.ts`). Missing means Standard. A saved game keeps the one it was started with. */
  difficulty?: 'senior';
  /** Lines move on by themselves, at reading speed. Missing means off. */
  auto?: AutoSpeed;
}

/** The four volumes, from settings of any age. */
export const levelsOf = (s: Settings) => ({ all: s.sound ?? 1, music: s.musicLevel ?? (s.music === false ? 0 : 1), voices: s.voicesLevel ?? 1, effects: s.effectsLevel ?? 1 });

/** Where to pick a case back up. Saved at every top-level step. */
export interface Checkpoint {
  caseId: string;
  step: number;
  credibility: number;
  owned: string[];
  seen: string[];
  spot: Spot;
  /** Where a game over sends you: the start of the current cross-examination or "show me" moment. */
  retry: { step: number; owned: string[]; spot: Spot };
  /** Progress inside an investigation at `step`: where the player is, what they have examined and which leads are settled. */
  inv?: { place: string; done: string[]; leads: string[] };
  /** Wrong answers already given in this case, by the question they were given to, so a repeat costs nothing. */
  tried?: Record<string, string[]>;
  /** The case's one-time rescue (`Case.rescue`) has been used. */
  rescued?: boolean;
  /** Started from a part in the case file (`parts.ts`), so its verdict is not a grade for the whole case. */
  part?: boolean;
  /** Started on the Senior difficulty, and it stays on it. */
  senior?: boolean;
  /**
   * The shape of the case script when this was saved (`scriptKey`). Steps are saved by position, so a game
   * update that adds or removes a step would resume at the wrong one: a different shape starts the case over.
   * Missing in saves made before it existed.
   */
  script?: string;
}

interface SaveData {
  version: 1;
  completed: string[];
  /** Best Credibility each case was closed with. */
  best?: Record<string, number>;
  /** The action item chosen at each verdict. */
  fixes?: Record<string, string>;
  /** Extras found in each case (tells, extra objections). */
  found?: Record<string, string[]>;
  /** Cases closed on the Senior difficulty, start to finish. */
  senior?: string[];
  /** The joke pop-ups at the start of a season that have been seen (`View.seasonGag`). */
  gags?: string[];
  /** When each case was first closed, in milliseconds. Kept from the Series C update on, so older closings have none. */
  closedAt?: Record<string, number>;
  /** The Monday Slide Review: best score, decks finished, and the score on the deck of a day (`YYYY-MM-DD`). */
  review?: Review;
  /** The game played last: the one Continue opens. */
  checkpoint: Checkpoint | null;
  /** The saved games of other cases, the one played last first. Never two of the same case, and never the case of `checkpoint`. */
  games?: Checkpoint[];
  settings: Settings;
}

export interface Review {
  best: number;
  decks: number;
  day?: string;
  dayScore?: number;
}

const KEY = 'objection-handling.save.v1';
/** Lines already read, kept apart from the save so the save stays small. Short hashes, one per line. */
const READ_KEY = 'objection-handling.read.v1';
/** How a saved copy says what it is. */
const COPY = 'ada-query-save';

/** What a saved copy holds, for the player to look at before it replaces anything. */
export interface SaveCopy {
  data: SaveData;
  read: string[];
  /** Main-game cases closed, case studies closed, and when the copy was made (0 if the file does not say). */
  closed: number;
  studies: number;
  savedAt: number;
}

const isObject = (v: unknown): v is Record<string, unknown> => !!v && typeof v === 'object' && !Array.isArray(v);
/** Case ids, evidence ids, extras and the like: never text to show, so anything that is not a plain name is dropped. */
const isId = (v: unknown): v is string => typeof v === 'string' && /^[\w.:+-]{1,80}$/.test(v);
const ids = (v: unknown): string[] => (Array.isArray(v) ? [...new Set(v.filter(isId))] : []);
const table = <T>(v: unknown, ok: (x: unknown) => x is T): Record<string, T> => Object.fromEntries(Object.entries(isObject(v) ? v : {}).filter((e): e is [string, T] => isId(e[0]) && ok(e[1])));
const isNumber = (v: unknown): v is number => typeof v === 'number' && Number.isFinite(v) && v >= 0;

/** A checkpoint out of a file: whole and well formed, or none. The case itself then checks that it still fits its script. */
function readCheckpoint(v: unknown): Checkpoint | null {
  if (!isObject(v) || !isId(v.caseId) || !isNumber(v.step) || !isNumber(v.credibility) || !isId(v.spot)) return null;
  const r = v.retry;
  if (!isObject(r) || !isNumber(r.step) || !isId(r.spot)) return null;
  const inv = isObject(v.inv) && isId(v.inv.place) ? { place: v.inv.place, done: ids(v.inv.done), leads: ids(v.inv.leads) } : undefined;
  // The questions here are the game's own words, used only to compare.
  const tried = isObject(v.tried) ? Object.fromEntries(Object.entries(v.tried).map(([k, l]) => [k, Array.isArray(l) ? l.filter((x): x is string => typeof x === 'string') : []])) : undefined;
  return {
    caseId: v.caseId, step: Math.floor(v.step), credibility: v.credibility, owned: ids(v.owned), seen: ids(v.seen), spot: v.spot as Spot,
    retry: { step: Math.floor(r.step), owned: ids(r.owned), spot: r.spot as Spot },
    ...(inv ? { inv } : {}), ...(tried ? { tried } : {}), ...(v.rescued === true ? { rescued: true } : {}), ...(v.part === true ? { part: true } : {}), ...(v.senior === true ? { senior: true } : {}), ...(isId(v.script) ? { script: v.script } : {}),
  };
}

/** The other saved games out of a file: one for each case, and none for the case `last` is in. */
function readGames(v: unknown, last: Checkpoint | null): Checkpoint[] {
  const out: Checkpoint[] = [];
  for (const g of Array.isArray(v) ? v.slice(0, 200) : []) {
    const cp = readCheckpoint(g);
    if (cp && cp.caseId !== last?.caseId && !out.some((o) => o.caseId === cp.caseId)) out.push(cp);
  }
  return out;
}

function readReview(v: unknown): Review | undefined {
  if (!isObject(v) || !isNumber(v.best) || !isNumber(v.decks)) return undefined;
  const day = typeof v.day === 'string' && /^\d{4}-\d\d-\d\d$/.test(v.day) && isNumber(v.dayScore) ? { day: v.day, dayScore: v.dayScore } : {};
  return { best: v.best, decks: v.decks, ...day };
}

/** Reads a saved copy. Null when the file is not one. */
export function readCopy(text: string): SaveCopy | null {
  let file: unknown;
  try {
    file = JSON.parse(text);
  } catch {
    return null;
  }
  if (!isObject(file) || file.kind !== COPY || !isObject(file.save) || file.save.version !== 1) return null;
  const s = file.save;
  const completed = ids(s.completed);
  const settings = isObject(s.settings) ? s.settings : {};
  const checkpoint = readCheckpoint(s.checkpoint);
  const games = readGames(s.games, checkpoint);
  return {
    data: {
      version: 1,
      completed,
      best: table(s.best, isNumber),
      fixes: table(s.fixes, isId),
      found: Object.fromEntries(Object.entries(isObject(s.found) ? s.found : {}).filter(([k]) => isId(k)).map(([k, v]) => [k, ids(v)])),
      senior: ids(s.senior),
      gags: ids(s.gags),
      closedAt: table(s.closedAt, isNumber),
      ...(readReview(s.review) ? { review: readReview(s.review)! } : {}),
      checkpoint,
      ...(games.length ? { games } : {}),
      settings: { ...DEFAULTS.settings, ...(settings.unlockAll === true ? { unlockAll: true } : {}), ...(settings.plusTest === true ? { plusTest: true } : {}) },
    },
    read: Array.isArray(file.read) ? file.read.filter((x): x is string => typeof x === 'string' && /^[\w-]{1,24}$/.test(x)) : [],
    closed: completed.filter((id) => !id.endsWith('+')).length,
    studies: completed.filter((id) => id.endsWith('+')).length,
    savedAt: isNumber(file.savedAt) ? file.savedAt : 0,
  };
}

const DEFAULTS: SaveData = { version: 1, completed: [], checkpoint: null, settings: { textSpeed: 'normal', shake: true } };

/**
 * Progress lives in localStorage. Storage can be missing or full (private
 * windows, sandboxed frames), so every access is guarded and the game still
 * works without it, just without saving.
 */
export class Store {
  private data: SaveData;

  constructor() {
    this.data = structuredClone(DEFAULTS);
    try {
      const raw = localStorage.getItem(KEY);
      if (raw) {
        const parsed = JSON.parse(raw) as Partial<SaveData>;
        if (parsed.version === 1) this.data = { ...this.data, ...parsed, settings: { ...DEFAULTS.settings, ...parsed.settings } };
      }
    } catch {
      /* no storage: play without saving */
    }
    // Lines read in the last moment before the tab closes would otherwise be lost with the pending batch.
    if (typeof window !== 'undefined') {
      window.addEventListener('pagehide', () => this.flushRead());
      document.addEventListener('visibilitychange', () => document.visibilityState === 'hidden' && this.flushRead());
    }
  }

  private read: Set<string> | null = null;
  private readTimer = 0;

  private readSet(): Set<string> {
    if (!this.read) {
      try {
        this.read = new Set((localStorage.getItem(READ_KEY) ?? '').split(' ').filter(Boolean));
      } catch {
        this.read = new Set();
      }
    }
    return this.read;
  }

  /** True once this line has been shown before, in any case or run. */
  isRead(key: string): boolean {
    return this.readSet().has(key);
  }

  markRead(key: string) {
    const set = this.readSet();
    if (set.has(key)) return;
    set.add(key);
    // Written in batches: a line is shown every second or two.
    clearTimeout(this.readTimer);
    this.readTimer = window.setTimeout(() => this.flushRead(), 800);
  }

  /** Writes the batch of read lines now, if one is waiting. */
  flushRead() {
    if (!this.readTimer) return;
    clearTimeout(this.readTimer);
    this.readTimer = 0;
    if (!this.read) return;
    try {
      localStorage.setItem(READ_KEY, [...this.read].join(' '));
    } catch {
      /* ignore */
    }
  }

  private write() {
    try {
      localStorage.setItem(KEY, JSON.stringify(this.data));
    } catch {
      /* ignore */
    }
  }

  /** Nothing played, seen or unlocked yet: the title screen is the one every new player gets. */
  get fresh(): boolean {
    const d = this.data;
    return !d.completed.length && !d.checkpoint && !d.gags?.length && !d.settings.unlockAll && !d.settings.plusTest;
  }

  get settings(): Settings {
    return this.data.settings;
  }
  setSettings(s: Partial<Settings>) {
    this.data.settings = { ...this.data.settings, ...s };
    this.write();
  }

  get checkpoint(): Checkpoint | null {
    return this.data.checkpoint;
  }
  /** Saves the game in progress. A saved game in another case is kept beside it (`games`). */
  setCheckpoint(c: Checkpoint | null) {
    const last = this.data.checkpoint;
    if (c && last?.caseId !== c.caseId) this.data.games = [...(last ? [last] : []), ...(this.data.games ?? [])].filter((g) => g.caseId !== c.caseId);
    this.data.checkpoint = c;
    this.write();
  }
  /** Every saved game, one for each case, the one played last first. */
  get games(): Checkpoint[] {
    return [...(this.data.checkpoint ? [this.data.checkpoint] : []), ...(this.data.games ?? [])];
  }
  /** The saved game in one case, if there is one. */
  gameOf(caseId: string): Checkpoint | undefined {
    return this.games.find((g) => g.caseId === caseId);
  }

  /** Everything the player has done, as the text of a file they can keep or carry to another browser. */
  copy(): string {
    return JSON.stringify({ kind: COPY, savedAt: Date.now(), save: this.data, read: [...this.readSet()] });
  }

  /**
   * Puts a saved copy in place of this browser's progress. Text speed, sound and the other settings stay as they are
   * on this device; "All unlocked" comes with the copy, because it decides which cases are open. False if the browser
   * could not store it, and then nothing has changed.
   */
  restore(c: SaveCopy): boolean {
    const data: SaveData = { ...c.data, settings: { ...this.data.settings, unlockAll: c.data.settings.unlockAll, plusTest: c.data.settings.plusTest } };
    const before = [KEY, READ_KEY].map((k) => { try { return localStorage.getItem(k); } catch { return null; } });
    try {
      localStorage.setItem(KEY, JSON.stringify(data));
      localStorage.setItem(READ_KEY, c.read.join(' '));
    } catch {
      try {
        [KEY, READ_KEY].forEach((k, i) => (before[i] === null ? localStorage.removeItem(k) : localStorage.setItem(k, before[i]!)));
      } catch {
        /* nothing was stored before either */
      }
      return false;
    }
    this.data = data;
    clearTimeout(this.readTimer);
    this.readTimer = 0;
    this.read = new Set(c.read);
    return true;
  }

  /** Erases progress (verdicts, shipped fixes, extras found, the New Game+ tester switch) but keeps the other settings. */
  reset() {
    this.data.completed = [];
    this.data.best = {};
    this.data.fixes = {};
    this.data.found = {};
    this.data.senior = [];
    this.data.gags = [];
    this.data.checkpoint = null;
    delete this.data.games;
    delete this.data.settings.plusTest;
    this.write();
    // A batch of read lines still waiting to be written would put the erased list back.
    clearTimeout(this.readTimer);
    this.readTimer = 0;
    this.read = new Set();
    try {
      localStorage.removeItem(READ_KEY);
    } catch {
      /* ignore */
    }
  }

  isCompleted(caseId: string) {
    return this.data.completed.includes(caseId);
  }
  bestOf(caseId: string): number {
    return this.data.best?.[caseId] ?? 0;
  }
  /**
   * Asks the browser not to clear this site's storage on its own when space runs low. Chromium and Safari decide
   * without asking the player; Firefox would open a permission box over the verdict, so it is left alone.
   */
  private keep() {
    if (typeof navigator === 'undefined' || typeof window === 'undefined' || 'mozInnerScreenX' in window) return;
    void navigator.storage?.persist?.().catch(() => undefined);
  }
  /** Records a verdict's Credibility. Returns true when it beats the previous best. */
  setBest(caseId: string, credibility: number): boolean {
    if (credibility <= this.bestOf(caseId)) return false;
    this.data.best = { ...this.data.best, [caseId]: credibility };
    this.write();
    return true;
  }
  /** Closed from start to finish on the Senior difficulty. */
  isSenior(caseId: string): boolean {
    return !!this.data.senior?.includes(caseId);
  }
  addSenior(caseId: string) {
    if (this.isSenior(caseId)) return;
    this.data.senior = [...(this.data.senior ?? []), caseId];
    this.write();
  }
  get review(): Review {
    return this.data.review ?? { best: 0, decks: 0 };
  }
  /** A finished deck. Only the first score on a day's deck is kept for that day. */
  setReview(score: number, day: string | null) {
    const r = this.review;
    this.data.review = { ...r, best: Math.max(r.best, score), decks: r.decks + 1, ...(day && r.day !== day ? { day, dayScore: score } : {}) };
    this.write();
  }
  gagSeen(id: string): boolean {
    return !!this.data.gags?.includes(id);
  }
  markGag(id: string) {
    if (this.gagSeen(id)) return;
    this.data.gags = [...(this.data.gags ?? []), id];
    this.write();
  }
  fixOf(caseId: string): string | null {
    return this.data.fixes?.[caseId] ?? null;
  }
  setFix(caseId: string, choice: string) {
    this.data.fixes = { ...this.data.fixes, [caseId]: choice };
    this.write();
  }
  foundOf(caseId: string): string[] {
    return this.data.found?.[caseId] ?? [];
  }
  addFound(caseId: string, extra: string) {
    if (this.foundOf(caseId).includes(extra)) return;
    this.data.found = { ...this.data.found, [caseId]: [...this.foundOf(caseId), extra] };
    this.write();
  }
  /** How many cases were closed without losing any Credibility, in the main game or in New Game+ (ids ending in "+"). */
  perfectCount(max: number, plus: boolean) {
    return Object.entries(this.data.best ?? {}).filter(([id, v]) => id.endsWith('+') === plus && v >= max).length;
  }
  /** How many main-game cases are closed. New Game+ ids end in "+" and are left out. */
  get mainCompleted() {
    return this.data.completed.filter((id) => !id.endsWith('+')).length;
  }
  /** Marks a case closed at its verdict and keeps the saved game, for a script that goes on after the verdict. */
  close(caseId: string) {
    if (this.isCompleted(caseId)) return;
    this.data.completed.push(caseId);
    this.data.closedAt = { ...this.data.closedAt, [caseId]: Date.now() };
    this.write();
    this.keep();
  }
  /** When a case was first closed, if the save knows. */
  closedAt(caseId: string): number | undefined {
    return this.data.closedAt?.[caseId];
  }
  /** The script has ended: the case is closed and has no saved game. Continue then opens the case played before it, if one is waiting. */
  complete(caseId: string) {
    if (!this.isCompleted(caseId)) {
      this.data.completed.push(caseId);
      this.data.closedAt = { ...this.data.closedAt, [caseId]: Date.now() };
    }
    const [last, ...rest] = this.games.filter((g) => g.caseId !== caseId);
    this.data.checkpoint = last ?? null;
    this.data.games = rest;
    this.write();
  }
}
