import type { Spot } from './types';

export type TextSpeed = 'slow' | 'normal' | 'fast' | 'instant';

export interface Settings {
  textSpeed: TextSpeed;
  shake: boolean;
  /** Play any case in any order, for demos and replays. Off by default. */
  unlockAll?: boolean;
  /** Sound volume, 0 to 1. Missing means on. */
  sound?: number;
  /** Music during cross-examinations, and the room tone. Missing means on. */
  music?: boolean;
  /** Size of the dialogue text. Missing means normal. */
  textSize?: 'normal' | 'large' | 'larger';
  /** Testers only: opens New Game+ before every case is closed. Toggled by poking the title logo ten times. */
  plusTest?: boolean;
}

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
  /** The joke pop-ups at the start of a season that have been seen (`View.seasonGag`). */
  gags?: string[];
  /** When each case was first closed, in milliseconds. Kept from the Series C update on, so older closings have none. */
  closedAt?: Record<string, number>;
  checkpoint: Checkpoint | null;
  settings: Settings;
}

const KEY = 'objection-handling.save.v1';
/** Lines already read, kept apart from the save so the save stays small. Short hashes, one per line. */
const READ_KEY = 'objection-handling.read.v1';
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
  setCheckpoint(c: Checkpoint | null) {
    this.data.checkpoint = c;
    this.write();
  }

  /** Erases progress (verdicts, shipped fixes, extras found, the New Game+ tester switch) but keeps the other settings. */
  reset() {
    this.data.completed = [];
    this.data.best = {};
    this.data.fixes = {};
    this.data.found = {};
    this.data.gags = [];
    this.data.checkpoint = null;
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
  /** Records a verdict's Credibility. Returns true when it beats the previous best. */
  setBest(caseId: string, credibility: number): boolean {
    if (credibility <= this.bestOf(caseId)) return false;
    this.data.best = { ...this.data.best, [caseId]: credibility };
    this.write();
    return true;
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
  }
  /** When a case was first closed, if the save knows. */
  closedAt(caseId: string): number | undefined {
    return this.data.closedAt?.[caseId];
  }
  /** The script has ended: the case is closed and there is no game in progress. */
  complete(caseId: string) {
    if (!this.isCompleted(caseId)) {
      this.data.completed.push(caseId);
      this.data.closedAt = { ...this.data.closedAt, [caseId]: Date.now() };
    }
    this.data.checkpoint = null;
    this.write();
  }
}
