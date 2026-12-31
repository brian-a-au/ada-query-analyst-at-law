import type { Film } from '../data/films';
import { CAPTION_IN, shotTimes } from '../data/films';
import type { Case, Character, ChartView, Evidence, Insight, JoinTable, Journey, Paper, Pose, Presented, Slide, Spot, Touch, UpcomingCase } from '../engine/types';
import { answerKey, creditText, insightHolds, joinRows, pileKey, shoutKey, shoutsOf, spokenKey, ruling, trialTrack, voiceOf as callVoice, walkSteps, type ModelTab, type RecapShow, peopleIn } from '../engine/walk';
import { levelsOf, readCopy, type AutoSpeed, type SaveCopy, type Store, type TextSpeed } from '../engine/save';
import { portraitSVG } from './portraits';
import { GESTURES, GESTURE_SEATS, gestureFor, type Gesture, type GestureLog } from '../data/gestures';
import { backgroundSVG, deskSVG, EMPTY, MIRRORED, ROOM_BASE, ROOM_DESK, ROOM_MOOD, ROOM_SEATS, ROOM_WHOLE, roomDrawn } from './scenes';
import { chartSVG, defaultView, tableHTML } from './chart';
import { paperHTML, paperIcon, paperOf } from './paper';
import { slideParts, slideSVG } from './slide';
import { lidsFor } from './blink';
import { Camera } from './camera';
import { fit, watchFit } from './fit';
import { onNavy } from './ink';
import { askInstall, forgetAll, installBy, offlineState, saveAll } from './offline';
import { BREAKS } from './breaks';
import { REACTION_GAP, REACTION_REST, cryFor, heard, reactionFor, reactionKeys } from '../data/reactions';
import { LEVELS, blip, canSpeak, lineSeconds, speak, type Speech, cuesInText, play, playVoice, caseVoices, preloadVoices, setAmbience, preloadMusic, setHeartbeat, setHeat, setMusic, setLevel, setVolume, filmCue, stopFilmCue, unlockAudio, type Cue, type Track, type Voice } from './audio';
import type { ReviewSlide } from '../data/review';
import { breath, pieces } from './delivery';
import { backgroundArt, coverArt, filmArt, deskArt, exactPose, gestureArt, propArt, revealArt, spriteArt, titleArt } from './art';
import { RATINGS, type DictEntry } from '../data/dictionary';
import { BIOS } from '../data/bios';
import { TITLE_QUIPS } from '../data/titles';
import type { OrgTeam } from '../data/org';
import type { DeckSlide } from '../data/allhands';
import { DISCLAIMERS } from '../data/disclaimers';

export type CrossAction =
  | { kind: 'next' }
  | { kind: 'prev' }
  | { kind: 'goto'; index: number }
  | { kind: 'press' }
  | { kind: 'watch' }
  | { kind: 'define' }
  | { kind: 'hint' }
  | ({ kind: 'present' } & Presented);

export type ChooseAction = { kind: 'hint' } | ({ kind: 'present' } & Presented);

/** One side of a Reconcile. `name` is the evidence item's own name, which says what the document is drawn as. */
interface DocSide {
  title: string;
  name: string;
  text: string;
  paper?: Paper;
}

export interface CaseCard {
  id: string;
  number: number;
  label: string;
  season: string;
  title: string;
  tagline: string;
  status: 'new' | 'done' | 'locked';
  /** Best Credibility the case was closed with, 0 if never. */
  best: number;
  /** Extras found and available (tells, extra objections), if the case has any. */
  extras?: [number, number];
  /** The action item the player shipped at this verdict. */
  fix?: string;
  /** The real culprit, for the sticky note on a closed case's file. */
  culprit?: string;
  /** Closed from start to finish on the Senior difficulty. */
  senior?: boolean;
  /** A saved game is waiting in this case. */
  progress?: boolean;
  /** Of the cases with a saved game, the one played last. */
  latest?: boolean;
}

/** A volume as it is read out: "Off", "65%". */
const volText = (v: number) => (v ? `${v}%` : 'Off');

const TAGLINES = [
  'The numbers are innocent. The definitions are guilty. These are their stories.',
  'No further questions. Several further queries.',
  'The defense rests. The dashboard refreshes.',
  'Hold it! Define "active user".',
  'Blame is a lagging indicator.',
  'Justice is blind. So is the dashboard.',
  'Trust, but SELECT.',
  'Correlation is not causation. It is, however, a slide.',
  'SELECT blame FROM meeting WHERE evidence IS NULL;',
  'Per my last query.',
];

/** Thrown through the engine when the player returns to the title screen. Progress is already saved. */
export class Quit extends Error {}

function el<T extends HTMLElement = HTMLElement>(sel: string): T {
  const e = document.querySelector<T>(sel);
  if (!e) throw new Error(`Missing element ${sel}`);
  return e;
}

/** Where a player reports a bug: the issue forms of the game's repository. */
const BUG_FORM = 'https://github.com/brian-a-au/ada-query-analyst-at-law/issues/new/choose';

/** The non-affiliation line: under the closing credits and at the bottom of Settings, for players who never reach the credits. */
const NOT_AFFILIATED = 'An original game inspired by courtroom adventure games; not affiliated with any game publisher.';

/** Rooms only ever visited after dark: the data platform floor at 11 p.m. (Series C Case 5) and the night before the board meeting (Case 8). */
const NIGHT_ROOMS: Spot[] = ['wrendesk', 'scheduler', 'whiteboard', 'olddesk', 'mldesk', 'stagingapp', 'boardroom'];

/** How each character's text sounds: a pitch and a wave, so you can tell who is talking with your eyes shut. */
const VOICES: Record<string, Voice> = {
  ada: { pitch: 310, wave: 'triangle' },
  skyler: { pitch: 215, wave: 'square' },
  skyler14: { pitch: 240, wave: 'square' },
  brad: { pitch: 175, wave: 'square' },
  brad_coat: { pitch: 175, wave: 'square' },
  brad_navy: { pitch: 175, wave: 'square' },
  elliot: { pitch: 195, wave: 'triangle' },
  mika: { pitch: 330, wave: 'square' },
  remi: { pitch: 225, wave: 'triangle' },
  hunter: { pitch: 160, wave: 'triangle' },
  hunter_consult: { pitch: 160, wave: 'triangle' },
  wren: { pitch: 255, wave: 'triangle' },
  mei: { pitch: 295, wave: 'square' },
  theo: { pitch: 205, wave: 'sawtooth' },
  astrid: { pitch: 240, wave: 'sine' },
  rhoda: { pitch: 275, wave: 'triangle' },
  // Series D. The agents keep the robot's ring, each at its own pitch.
  evie: { pitch: 265, wave: 'square' },
  dispo: { pitch: 640, wave: 'square' },
  aplus: { pitch: 580, wave: 'square' },
  hunchlet: { pitch: 780, wave: 'square' },
  sudo: { pitch: 290, wave: 'square' },
  max: { pitch: 470, wave: 'sawtooth' },
  echo: { pitch: 540, wave: 'triangle' },
  novak7: { pitch: 380, wave: 'square' },
  dewey: { pitch: 700, wave: 'triangle' },
  wobble: { pitch: 610, wave: 'triangle' },
  rewind: { pitch: 430, wave: 'triangle' },
  tracey: { pitch: 500, wave: 'sawtooth' },
  clarity: { pitch: 660, wave: 'triangle' },
  penny: { pitch: 560, wave: 'sine' },
  hunter14: { pitch: 185, wave: 'triangle' },
  topher: { pitch: 230, wave: 'sawtooth' },
  marge: { pitch: 270, wave: 'triangle' },
};
/** Which side of the room a seat is on, for the ear: a little, never hard left or right. */
const SIDE: Partial<Record<Spot, number>> = { defense: -0.3, cocounsel: -0.38, prosecution: 0.3 };
const NARRATOR: Voice = { pitch: 130, wave: 'triangle' };
function voiceOf(c: Character | null): Voice {
  if (!c) return NARRATOR;
  if (c.look.kind === 'duck') return { pitch: 0, wave: 'sine', kind: 'duck' };
  if ((c.art ?? c.id) === 'caller') return { pitch: 300, wave: 'sawtooth', kind: 'phone' };
  if (c.look.kind === 'robot') return { ...(VOICES[c.id] ?? VOICES[c.art ?? ''] ?? { pitch: 520, wave: 'square' }), kind: 'robot' };
  // A costume sounds like the person wearing it.
  const known = VOICES[c.id] ?? (c.fallbackArt ? VOICES[c.fallbackArt] : undefined);
  if (known) return known;
  // Everyone else gets a pitch from their name: stable, and different from their neighbours.
  let h = 0;
  for (const ch of c.id) h = (h * 31 + ch.charCodeAt(0)) >>> 0;
  return { pitch: [165, 185, 205, 225, 250, 275, 300, 330][h % 8]!, wave: h % 3 === 0 ? 'triangle' : 'square' };
}

/** Hunch's root causes for a crash, one per "Regenerate response". None of them is the bug. */
const CRASH_CAUSES = [
  'Your Wi-Fi. Confidence: 94%.',
  'Mercury is in retrograde. Confidence: 97%.',
  'A leap second. Confidence: 98%.',
  'The duck. (The duck said nothing.) Confidence: 99%.',
  'Not me. Confidence: 100%.',
];

/**
 * A box that scrolls (a wide table, a long list). Sideways, it fades at the edge that has more, so a player on a
 * phone knows to swipe. While anything overflows, either way, it takes focus (a named region), so the arrow keys
 * can scroll it. Both follow the scroll and the size of the box and of what is in it, and go away when everything fits.
 */
function edgeHint(box: HTMLElement, label?: string) {
  if (!box.hasAttribute('aria-label') && label) {
    box.setAttribute('role', 'region');
    box.setAttribute('aria-label', label);
  }
  const sync = () => {
    const more = box.scrollWidth - box.clientWidth;
    box.classList.toggle('more-right', more > 2 && box.scrollLeft < more - 2);
    box.classList.toggle('more-left', more > 2 && box.scrollLeft > 2);
    const down = box.scrollHeight - box.clientHeight;
    box.classList.toggle('more-down', down > 2 && box.scrollTop < down - 2);
    if (more > 2 || box.scrollHeight - box.clientHeight > 2) box.tabIndex = 0;
    else box.removeAttribute('tabindex');
  };
  box.addEventListener('scroll', sync, { passive: true });
  // What is inside can grow while the box keeps its size (a font that arrives late, a new set of rows): watch that too.
  const sizes = new ResizeObserver(sync);
  const watch = () => {
    sizes.disconnect();
    for (const e of [box, ...box.children]) sizes.observe(e);
    sync();
  };
  new MutationObserver(watch).observe(box, { childList: true });
  // At once, not at the next frame: a slow device can take a while to draw one.
  watch();
}

/**
 * One re-cut control: a label and a row of options, one of them on. The chart controls in the Evidence Drive and
 * a journey's model switcher are both made of these, so they look and behave the same.
 */
function recutControl(c: { id: string; label: string; options: { id: string; label: string }[] }, current: string | undefined, onPick: (opt: string) => void): HTMLElement {
  const row = document.createElement('div');
  row.className = 'ctl';
  row.innerHTML = `<span class="lab">${esc(c.label)}</span><span class="seg" role="radiogroup" aria-label="${esc(c.label)}"></span>`;
  const seg = row.querySelector('.seg')!;
  for (const o of c.options) {
    const b = document.createElement('button');
    b.type = 'button';
    b.textContent = o.label;
    b.setAttribute('role', 'radio');
    b.setAttribute('aria-checked', String(current === o.id));
    if (current === o.id) b.className = 'on';
    b.dataset.ctl = c.id;
    b.dataset.opt = o.id;
    b.addEventListener('click', () => onPick(o.id));
    seg.appendChild(b);
  }
  return row;
}

/** A character's sprite for a pose: their own art, or the art they fall back to (a costume not generated yet). */
/**
 * The title's Data Dictionary button. With an expansion counted ("25/25 · Series C 3/8") the button is named by
 * its own text, with "Series" (and any expansion but the one in play) for a screen reader only: the visible count is shorter ("25/25 · C 3/8", and a phone
 * shows the expansion's alone), and a written label that differs from what is on screen fails WCAG 2.5.3.
 */
function dictButton(count: string): string {
  const at = count.indexOf(' · ');
  if (at < 0) return `<button type="button" data-go="dictionary" aria-label="Data Dictionary ${esc(count)}"><span class="long">Data </span>Dictionary <small>${esc(count)}</small></button>`;
  // There is room for one expansion: the first still being played, or the last once all are closed. The others are read out only.
  const parts = count.slice(at + 3).split(' · ');
  const open = parts.findIndex((part) => { const [n, m] = part.split(' ').pop()!.split('/'); return n !== m; });
  const now = open < 0 ? parts.length - 1 : open;
  const one = (part: string) => (part.startsWith('Series ') ? `<span class="sr-only">Series </span>${esc(part.slice(7))}` : esc(part));
  const more = one(parts[now]!) + parts.map((part, i) => (i === now ? '' : `<span class="sr-only"> · ${esc(part)}</span>`)).join('');
  return `<button type="button" data-go="dictionary">Dictionary <small>${esc(count.slice(0, at))}</small><small class="more"><span class="sep"> · </span>${more}</small></button>`;
}

const artFor = (c: Character, pose: Pose) => spriteArt(c.art ?? c.id, pose) ?? (c.fallbackArt ? spriteArt(c.fallbackArt, pose) : undefined);

const esc = (s: string) => s.replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);

/** Where the typewriter cuts the text next: one character on (two after a space), never inside an emoji's surrogate pair. */
const nextCut = (text: string, i: number) => {
  const j = i + (text[i] === ' ' ? 2 : 1);
  return j < text.length && /[\uDC00-\uDFFF]/.test(text[j]!) ? j + 1 : j;
};

const SPEED_MS: Record<TextSpeed, number> = { slow: 40, normal: 24, fast: 10, instant: 0 };
/** Left-to-right order of camera positions, used to pick the pan direction. */
const ROOM_ORDER: Spot[] = ['defense', 'cocounsel', 'witness', 'judge', 'prosecution'];

/** A spiky speech bubble, like a comic shout. Deterministic so it never jitters. */
function bubblePath(): string {
  const pts: string[] = [];
  const n = 22;
  for (let i = 0; i < n * 2; i++) {
    const a = (i / (n * 2)) * Math.PI * 2;
    const spike = i % 2 === 0;
    const wob = 1 + 0.12 * Math.sin(i * 2.3);
    const rx = (spike ? 215 : 160) * wob, ry = (spike ? 106 : 74) * wob;
    pts.push(`${(Math.cos(a) * rx).toFixed(1)},${(Math.sin(a) * ry).toFixed(1)}`);
  }
  return `M${pts.join(' L')} Z`;
}

interface LogLine {
  /** Whose face goes beside the line. */
  who?: Character | null;
  name: string;
  text: string;
  cls: string;
}

/**
 * Everything the player sees. The engine calls these methods and awaits them;
 * each one resolves when the player has read, clicked or chosen.
 */
/** How far below the top of the stage a whole room picture starts on a narrow screen, clear of the HUD. Matches #scene.whole in the CSS. */
const WHOLE_TOP = 64;
/** How long a full screen that arrives over the game takes no tap or click, in milliseconds. */
const SCREEN_TAP_GUARD = 350;
/** Where the Evidence Drive shows its list or one item, not both. The same width is in `style.css`. */
const NARROW_DRIVE = '(max-width: 680px)';

/** How long auto-play leaves a finished line up, in milliseconds: a breath, and then time for every character. */
export const readingTime = (text: string, speed: AutoSpeed): number => (700 + text.length * 42) * { slow: 1.5, normal: 1, fast: 0.6 }[speed];

/** Falling paper for a verdict, always the same. */
const confetti = (n: number) => Array.from({ length: n }, (_, i) => `<i style="left:${(i * 37) % 100}%;animation-delay:${(i % 7) * 0.18}s;background:${['#ffd43b', '#ff6b6b', '#69f08b', '#22b8cf', '#da77f2'][i % 5]}"></i>`).join('');

/** A case's cover picture, or nothing until it has one. The title beside it says what a screen reader needs. */
const coverImg = (id: string): string => {
  const src = coverArt(id);
  return src ? `<img class="cover" src="${src}" alt="" width="640" height="360" loading="lazy">` : '';
};

/** A short, stable name for one line of dialogue (who says it, and what), for remembering what has been read. */
function lineKey(who: string, text: string): string {
  let h = 0x811c9dc5;
  const str = `${who}\u0001${text}`;
  for (let i = 0; i < str.length; i++) {
    h ^= str.charCodeAt(i);
    h = Math.imul(h, 0x01000193);
  }
  return (h >>> 0).toString(36);
}

export class View {
  private scene = el('#scene');
  private camera = new Camera(this.scene);
  private bg = el('#bg');
  private portrait = el('#portrait');
  private desk = el('#desk');
  private slackEl = el('#slack');
  private speedlines = el('#speedlines');
  private flash = el('#flash');
  private bannerEl = el('#banner');
  private gallery = el('#gallery');
  private cred = el('#cred');
  private goal = el('#goal');
  private toast = el('#toast');
  private shoutEl = el('#shout');
  private box = el('#box');
  private nameplate = el('#nameplate');
  private text = el('#text');
  private controls = el('#cross-controls');
  private dots = el('#cross-controls .dots');
  private modal = el('#modal');
  private list = el('#modal .list');
  /** Everyone who has appeared so far in this case, for the People tab. */
  private met = new Map<string, Character>();
  private driveTab: 'evidence' | 'people' = 'evidence';
  private tabs = document.createElement('div');
  private detail = el('#modal .detail');
  private hint = el('#modal .hint');
  private presentBtn = el<HTMLButtonElement>('#modal .present-btn');
  private sheet = el('#sheet');
  private screen = el('#screen');
  private driveBtn = el<HTMLButtonElement>('#drive-btn');

  private spot: Spot | null = null;
  /** The room set the trial is held in, and the one the picture on screen was drawn for. */
  private room: string | null = null;
  private roomShown: string | null = null;
  private shown: { id: string; pose: Pose; spot: Spot } | null = null;
  private advanceHandler: (() => void) | null = null;
  private finishTyping: (() => void) | null = null;
  /** Set while the player must act (cross-examination or a "show me" prompt). */
  private actionHandler: ((a: CrossAction) => void) | null = null;
  private presentHandler: ((p: Presented) => void) | null = null;
  /** What the player is presenting against, shown in the Evidence Drive. */
  private challenge = '';
  private evidence: Evidence[] = [];
  private views = new Map<string, ChartView>();
  private seen = new Set<string>();
  private selected: string | null = null;
  /** Answers already tried at the question being answered now (see answerKey). */
  private triedHere = new Set<string>();
  /** Skip mode: lines already read go by on their own, until an unread line comes up. */
  private skipping = false;
  private log: LogLine[] = [];
  private inGame = false;
  private titleVisits = 0;
  /** Rejects whatever the engine is currently waiting on, so a quit unwinds cleanly. */
  private rejectCurrent: ((e: Error) => void) | null = null;
  /** Whose text is on screen during testimony or a question, for the sound of it. */
  private speaking: Character | null = null;
  private quitRequested = false;
  /** True while the player is using the keyboard (the last input was a key, not a pointer). */
  private keys = false;
  /** Pauses in progress (see `wait`). Quitting cuts them short. */
  private waits = new Set<() => void>();

  constructor(private store: Store) {
    el('#shout .bubble path').setAttribute('d', bubblePath());
    this.applySettings();
    watchFit();
    // Any input counts as not stalling.
    for (const t of ['pointerdown', 'keydown'] as const) window.addEventListener(t, () => this.idle && this.armIdle(), { capture: true });
    // Which the player used last: the keyboard (not a modifier on its own) or a pointer.
    window.addEventListener('keydown', (e) => { if (!['Shift', 'Control', 'Alt', 'Meta'].includes(e.key)) this.keys = true; }, { capture: true });
    window.addEventListener('pointerdown', () => { this.keys = false; }, { capture: true });
    // Sound can only start after a click or a key press, so the first one switches it on.
    window.addEventListener('pointerdown', unlockAudio, { capture: true });
    window.addEventListener('keydown', unlockAudio, { capture: true });
    // Ordinary buttons click. Puzzle, investigation and testimony buttons have sounds of their own.
    document.addEventListener('click', (e) => {
      const b = (e.target as HTMLElement).closest('button');
      if (b && !b.disabled && !b.closest('#puzzle, #invest, #cross-controls, #advance')) play(b.classList.contains('close') ? 'cancel' : b.closest('#modal .list') || b.matches('.case') ? 'page' : 'select');
    });

    this.watchSideways();
    this.box.addEventListener('click', (e) => {
      if ((e.target as HTMLElement).closest('#cross-controls')) return;
      this.advanceHandler?.();
    });
    this.stageClick();
    this.controls.addEventListener('click', (e) => {
      // Don't let the click reach the text box: the dots are redrawn during this click,
      // so the box could no longer tell the click came from the controls and would advance.
      e.stopPropagation();
      const b = (e.target as HTMLElement).closest('button');
      if (!b) return;
      if (b.dataset.goto !== undefined) this.actionHandler?.({ kind: 'goto', index: Number(b.dataset.goto) });
      else if (b.dataset.act) this.act(b.dataset.act);
    });
    this.driveBtn.addEventListener('click', () => this.openDrive());
    el('#log-btn').addEventListener('click', () => this.openLog());
    el('#skip-btn').addEventListener('click', () => this.toggleSkip());
    el('#settings-btn').addEventListener('click', () => this.openSettings());
    el('#auto').addEventListener('click', (e) => {
      e.stopPropagation();
      this.toggleAuto();
    });
    el('#auto').hidden = !this.store.settings.auto;
    el('#modal .close').addEventListener('click', () => this.closeDrive());
    el('#sheet .close').addEventListener('click', () => this.closeSheet());
    this.modal.addEventListener('click', (e) => e.target === this.modal && this.closeDrive());
    el('#modal .to-list').addEventListener('click', () => this.read(false));
    this.modal.querySelectorAll<HTMLElement>('[data-turn]').forEach((b) =>
      b.addEventListener('click', () => {
        const items = [...this.list.querySelectorAll<HTMLElement>('li')];
        const at = items.findIndex((li) => li.classList.contains('sel'));
        items[(at + Number(b.dataset.turn) + items.length) % items.length]?.querySelector('button')?.click();
        b.focus({ preventScroll: true });
      }),
    );
    this.sheet.addEventListener('click', (e) => e.target === this.sheet && this.closeSheet());
    this.presentBtn.addEventListener('click', () => {
      if (!this.selected || !this.presentHandler) return;
      const h = this.presentHandler;
      const p: Presented = { evidence: this.selected, view: this.views.get(this.selected) };
      this.presentHandler = null;
      this.closeDrive();
      h(p);
    });
    window.addEventListener('keydown', (e) => this.onKey(e));
    this.addBattery();
    this.tabs.className = 'drive-tabs';
    this.tabs.innerHTML = '<button type="button" data-tab="evidence">Evidence</button><button type="button" data-tab="people">People</button>';
    el('#modal .body').before(this.tabs);
    this.tabs.addEventListener('click', (e) => {
      const b = (e.target as HTMLElement).closest('button');
      if (!b) return;
      this.driveTab = b.dataset.tab === 'people' ? 'people' : 'evidence';
      this.openDrive();
    });
  }

  /** Clicking the picture also advances text, like the text box. */
  private stageClick() {
    // The stage never scrolls. Browsers without overflow: clip can still scroll it to reveal a focused button, so put it back.
    el('#stage').addEventListener('scroll', () => {
      const st = el('#stage');
      if (st.scrollTop || st.scrollLeft) st.scrollTo(0, 0);
    });
    el('#stage').addEventListener('click', (e) => {
      if ((e.target as HTMLElement).closest('button, #hud')) return;
      if (!this.actionHandler) this.advanceHandler?.();
    });
  }

  /** Running gag: the laptop is always at 4%. Poking it does not help. */
  private addBattery() {
    const b = document.createElement('button');
    b.type = 'button';
    b.className = 'battery';
    b.innerHTML = '<span class="cell" aria-hidden="true"><i></i></span><span class="pct">4%</span>';
    b.dataset.level = '5';
    b.setAttribute('aria-label', 'Laptop battery: 4%');
    const calm = ['Still 4%.', 'It has been 4% since Q2.', 'The charger is in the other conference room.', 'Low power mode is already on. It is always on.'];
    const drained = ['It was 4% before you presented that.', 'Every wrong answer costs it one percent. The laptop is very invested in this case.', 'The charger is still in the other conference room.', 'It only recharges when the case restarts. Try not to find out.'];
    let n = 0;
    b.addEventListener('click', (e) => {
      e.stopPropagation();
      const lines = this.rescued ? ["Hunch's charge. It said it had plenty.", 'It has never been this high. It feels wrong.', 'Hunch is at 4% now. It says that is a lot.'] : b.dataset.level === '5' ? calm : drained;
      this.showToast(lines[n++ % lines.length]!);
    });
    el('#hud .cred-wrap').appendChild(b);
    this.battery = b;
  }

  /**
   * The laptop is at 4% when Credibility is full, and every mistake costs it a percent:
   * green, yellow, orange, red, then red and blinking on the last one.
   */
  private drainBattery(n: number, max: number) {
    const b = this.battery;
    if (!b) return;
    this.lastCred = [n, max];
    const level = Math.max(0, Math.min(5, Math.round((n / max) * 5)));
    // After Hunch's gift the laptop has real charge, for once.
    const pct = this.rescued ? `${52 + level * 3}%` : ['0%', '<1%', '1%', '2%', '3%', '4%'][level]!;
    const fell = Number(b.dataset.level) > level;
    b.dataset.level = String(level);
    b.querySelector('.pct')!.textContent = pct;
    b.setAttribute('aria-label', `Laptop battery: ${pct === '<1%' ? 'under 1%' : pct}`);
    if (fell) {
      b.classList.remove('drain');
      void b.offsetWidth; // restart the flash
      b.classList.add('drain');
    }
  }

  private applySettings() {
    document.body.classList.toggle('no-shake', !this.store.settings.shake);
    document.documentElement.dataset.text = this.store.settings.textSize ?? 'normal';
    const v = levelsOf(this.store.settings);
    setVolume(v.all);
    for (const k of ['music', 'voices', 'effects'] as const) setLevel(k, v[k]);
  }

  /** A short buzz on phones that have one: objections, lost Credibility, a game over. Off with screen shake, and with reduced motion. */
  private buzz(pattern: number | number[]) {
    if (!this.store.settings.shake || !('vibrate' in navigator) || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    try {
      navigator.vibrate(pattern);
    } catch {
      // Some browsers refuse without a recent tap. Nothing to do.
    }
  }

  // ================================================================ camera

  /** Cut the camera to a position. Pans when moving across the room. */
  /** Holds the trial in another room (a set from `ROOM_WHOLE`), or back in the conference room with null. Takes effect at the next camera move. */
  setRoom(set: string | null) {
    this.room = set;
  }

  /** While the player is looking around a room there is no desk in front of it: the pins are on the room itself. */
  setLooking(on: boolean) {
    this.scene.classList.toggle('looking', on);
    this.camera.cut();
  }

  /** The background and desk a seat gets from the current room set, if it has any. */
  private roomArt(base: Spot, set: string | null = this.room): [string | null, string | null] {
    if (!set) return [null, null];
    const whole = ROOM_WHOLE[set];
    // A redressed room (`ROOM_BASE`) shows the other set's picture or desk wherever it has none of its own.
    const [underBg, underDesk] = ROOM_BASE[set] ? this.roomArt(base, ROOM_BASE[set]!) : [null, null];
    // A set can have its own wide shot, `<set>_overview`; otherwise its one picture of the whole room.
    if (base === 'overview') return [backgroundArt(`${set}_overview`) ?? (whole ? backgroundArt(whole) : null) ?? underBg, null];
    if (!ROOM_SEATS.includes(base)) return [null, null];
    // One desk serves every seat in the room: `<set>_desk`, or the desk that goes with the whole-room picture.
    return [backgroundArt(`${set}_${base}`) ?? (whole ? backgroundArt(whole) : null) ?? underBg, deskArt(`${set}_${base}`) ?? deskArt(`${ROOM_DESK[set] ?? set}_desk`) ?? (whole ? deskArt(whole) : null) ?? underDesk];
  }

  /** The room's tone: by the room set, or by the place for the rooms you only visit while looking around. */
  private ambienceFor(spot: Spot): string | null {
    if (spot === 'slack' || spot === 'zoom' || spot === 'analyst') return null;
    if (spot === 'dock' || spot === 'farmcall' || spot === 'paddock' || spot === 'signalspot') return 'wind';
    if (spot === 'farmkitchen') return 'fire';
    if (spot === 'lodge' || spot === 'lodgekitchen' || spot === 'manorkitchen') return 'fire';
    if (spot === 'library' || spot === 'finance') return 'clock';
    if (NIGHT_ROOMS.includes(spot)) return 'hum';
    if (spot === 'manor') return 'fire';
    const room = ROOM_BASE[this.room ?? ''] ?? this.room ?? '';
    if (room === 'dataroom') return 'clock';
    if (room === 'lodge' || room === 'manor') return 'fire';
    if (room === 'party') return 'party';
    if (room === 'warroom') return 'murmur';
    if (room === 'agentfloor') return 'agents';
    return 'hum';
  }

  /** The case's light, set at the start of each case (`Case.mood`). */
  private caseMood: string | null = null;

  setMood(mood: string | null) {
    this.caseMood = mood;
  }

  /** The light on a background: a room set's own (Halloween, snow, candles), else the case's, never on screens or calls. */
  private moodFor(spot: Spot): string | null {
    if (spot === 'slack' || spot === 'zoom' || spot === 'farmcall' || spot === 'analyst') return null;
    if (spot === 'finance') return 'night';
    // A night room that has its picture is painted dark already: the tint is for the drawing that stands in for it.
    if (NIGHT_ROOMS.includes(spot)) return backgroundArt(spot) ? null : 'night';
    if (spot === 'dock') return 'snow';
    return (this.room && ROOM_MOOD[this.room]) || this.caseMood;
  }

  /** The music of the moment, from the engine. Null for silence and room tone. */
  setMusic(track: Track | null) {
    if (this.inGame) setMusic(track);
  }

  /** How far the testimony has got, from 0 to 1: the courtroom music builds with it. */
  setHeat(to: number) {
    if (this.inGame) setHeat(to);
  }

  /** The calls that have rung in this case. */
  private rung = new Set<Spot>();
  setSpot(spot: Spot) {
    if (this.inGame) setAmbience(this.ambienceFor(spot));
    if (spot === this.spot && this.room === this.roomShown) return;
    const prev = this.spot;
    const old = prev ? this.oldShot() : null;
    this.spot = spot;
    // A call rings the first time in a case. After that, whoever it is only joins again.
    if (this.inGame && !this.skipping && (spot === 'farmcall' || spot === 'zoom')) {
      play(this.rung.has(spot) ? 'join' : spot === 'farmcall' ? 'ring' : 'join');
      this.rung.add(spot);
    }
    this.roomShown = this.room;
    this.slackEl.hidden = spot !== 'slack';
    // A new visit to Slack starts with an empty channel.
    if (prev === 'slack') el('#slack .msgs').innerHTML = '';
    const base: Spot = spot === 'cocounsel' ? 'defense' : spot;
    const [setBg, setDesk] = this.roomArt(base);
    // A set that is drawn until it has pictures (the War Room) shows its drawing, never the conference room's art.
    const drawn = roomDrawn(this.room, spot);
    const bgUrl = setBg ?? (drawn ? null : backgroundArt(spot) ?? backgroundArt(base));
    this.bg.innerHTML = bgUrl ? `<img class="bg-art" src="${bgUrl}" alt="">` : backgroundSVG(spot, this.room);
    const mood = this.moodFor(spot);
    if (mood) this.bg.insertAdjacentHTML('beforeend', `<div class="mood ${mood}" aria-hidden="true">${mood === 'snow' ? '<i></i><i></i>' : ''}</div>`);
    const deskUrl = setDesk ?? (drawn ? null : deskArt(spot) ?? deskArt(base));
    this.desk.innerHTML = deskUrl ? `<img class="desk-art" src="${deskUrl}" alt="">` : deskSVG(spot, this.room);
    this.desk.classList.toggle('art', !!deskUrl);
    if (EMPTY.includes(spot)) {
      this.portrait.innerHTML = '';
      this.shown = null;
    }
    const call = spot === 'slack' || spot === 'zoom' || spot === 'farmcall';
    this.scene.classList.toggle('screen', call);
    const tip = document.querySelector<HTMLElement>('#stage > .case-tip');
    if (call && tip) this.tip(tip.dataset.text!);
    else if (!call && this.tipLater) this.tip(this.tipLater);
    this.camera.cut();
    this.scene.classList.remove('pan-l', 'pan-r', 'fade');
    void this.scene.offsetWidth;
    const a = prev ? ROOM_ORDER.indexOf(prev) : -1, b = ROOM_ORDER.indexOf(spot);
    const way = a < 0 || b < 0 ? 'fade' : b > a ? 'pan-r' : 'pan-l';
    // With no old shot to take away, the new one fades in, unless a title card is lifting off it.
    if (old) this.changeShot(old, way);
    else if (!document.querySelector('#app > .season-card')) this.scene.classList.add('fade');
  }

  /** The shot being left, on its way out over the new one. */
  private leaving: HTMLElement | null = null;
  /** When the last callout ended. The camera whips across the room to whoever comes next. */
  private shouted = -1e9;

  /**
   * A still copy of what the camera sees now, laid over the scene. The next shot is set up under it, so a change of shot
   * never shows an empty stage, however long a picture takes to arrive. None while skipping or with reduced motion.
   */
  private oldShot(): HTMLElement | null {
    this.leaving?.remove();
    this.leaving = null;
    if (!this.inGame || this.skipping || !this.screen.hidden || matchMedia('(prefers-reduced-motion: reduce)').matches) return null;
    const copy = this.scene.cloneNode(true) as HTMLElement;
    copy.classList.remove('pan-l', 'pan-r', 'fade');
    copy.classList.add('old-shot');
    copy.setAttribute('aria-hidden', 'true');
    copy.inert = true;
    // Each layer stays where the camera has it at this moment.
    [this.bg, this.portrait, this.desk].forEach((layer) => {
      const now = getComputedStyle(layer);
      const twin = copy.querySelector<HTMLElement>(`#${layer.id}`)!;
      twin.style.scale = now.scale;
      twin.style.translate = now.translate;
    });
    // After the scene, so that a search for an id finds the living one first.
    this.scene.after(copy);
    this.leaving = copy;
    return copy;
  }

  /** Takes the old shot away once the new one has its pictures. Straight after a callout, both whip past together. */
  private changeShot(old: HTMLElement, way: 'fade' | 'pan-l' | 'pan-r') {
    const whip = way !== 'fade' && performance.now() - this.shouted < 400;
    const go = () => {
      if (!old.isConnected) return;
      if (whip) this.scene.classList.add(way);
      old.classList.add(whip ? `whip-${way.slice(-1)}` : way === 'fade' ? 'dissolve' : `slip-${way.slice(-1)}`);
      window.setTimeout(() => {
        old.remove();
        if (this.leaving === old) this.leaving = null;
      }, 380);
    };
    // `show` puts the person in right after this, so the pictures are counted on the next frame.
    requestAnimationFrame(() => {
      const pics = [...this.scene.querySelectorAll<HTMLImageElement>('img.bg-art, img.desk-art, img.still')];
      if (pics.every((p) => p.complete)) return go();
      const late = new Promise((r) => window.setTimeout(r, 1500));
      void Promise.race([Promise.all(pics.map((p) => p.decode().catch(() => undefined))), late]).then(go);
    });
  }

  get currentSpot(): Spot {
    return this.spot ?? 'overview';
  }

  /** Put a character on screen at a spot in a pose. */
  show(who: Character, pose: Pose, spot: Spot) {
    this.met.set(who.id, who);
    this.setSpot(spot);
    // Empty-room shots show no one, except while the player is looking around: then whoever speaks is there.
    if (EMPTY.includes(spot) && !this.scene.classList.contains('looking')) return;
    if (this.shown && this.shown.id === who.id && this.shown.pose === pose && this.shown.spot === spot) return;
    const same = this.shown?.id === who.id && this.shown.spot === spot;
    this.shown = { id: who.id, pose, spot };
    this.stopGesture();
    const art = artFor(who, pose);
    // The same person in a new pose: the old picture fades out over the new one, so the change reads as a movement.
    const old = same && art ? this.portrait.querySelector<HTMLImageElement>('img.still') : null;
    this.portrait.innerHTML = art
      ? `<img class="sprite still" src="${art.still}" alt="">` + (art.talk ? `<img class="sprite talk" src="${art.talk}" alt="">` : '') + lidsFor(art.still, who.look.kind === 'robot')
      : portraitSVG(who.look, pose);
    if (old && !this.skipping) {
      old.className = 'sprite was';
      this.portrait.appendChild(old);
      window.setTimeout(() => old.remove(), 240);
    }
    this.blinkSoon();
    this.portrait.style.filter = who.filter ?? '';
    this.portrait.classList.toggle('lowbatt', this.rescued && (who.id === 'hunch' || who.id.startsWith('hunch_')));
    this.portrait.classList.toggle('art', !!art);
    this.portrait.classList.toggle('has-talk', !!art?.talk);
    this.portrait.classList.toggle('mirrored', MIRRORED.includes(spot) && !who.oneWay);
    this.portrait.classList.toggle('robot', who.look.kind === 'robot');
    this.portrait.classList.toggle('pointing', !art && pose === 'point' && who.look.kind !== 'robot');
    if (same) this.camera.follow(pose);
    if (!same) {
      this.portrait.classList.remove('enter');
      void this.portrait.offsetWidth;
      this.portrait.classList.add('enter');
    }
    if (pose === 'shock' || pose === 'point') this.jolt(this.portrait);
  }

  /** The gestures of this case so far, and the number of lines said, which is how long ago is measured. */
  private gestured: GestureLog = new Map();
  private lines = 0;
  /** The frames that have arrived. A gesture with a frame missing is left out: a gap would show as a flicker. */
  private framesIn = new Set<string>();
  private gestureTimers: number[] = [];

  /**
   * A lawyer or a judge moves: a few quick frames over the still they end in, which is already in place under them.
   * Nothing waits for it, and whatever is shown next ends it. Says whether one played, because its sound plays with it.
   */
  private gesture(who: Character, moment: Gesture['on'], pose: Pose, spot: Spot): boolean {
    if (this.skipping || !GESTURE_SEATS.includes(spot) || this.shown?.id !== who.id || this.scene.classList.contains('looking')) return false;
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return false;
    const id = who.art ?? who.id;
    const g = gestureFor(id, moment, pose, this.lines, this.gestured);
    const frames = g ? gestureArt(id, g.name, g.ms.length) : [];
    if (!g || !frames.length || !frames.every((f) => this.framesIn.has(f))) return false;
    this.gestured.set(`${id}/${g.name}`, this.lines);
    this.stopGesture();
    const imgs = frames.map((src, i) => {
      const img = document.createElement('img');
      img.className = 'sprite act';
      img.src = src;
      img.alt = '';
      img.hidden = i > 0;
      if (g.dip && i === g.hit - 1) img.style.setProperty('--dip', `${g.dip}%`);
      return img;
    });
    // Under the picture that is fading out, if the pose has just changed.
    const leaving = this.portrait.querySelector('img.was');
    if (leaving) leaving.before(...imgs);
    else this.portrait.append(...imgs);
    this.portrait.classList.add('acting');
    let at = 0;
    g.ms.forEach((ms, i) => {
      this.gestureTimers.push(window.setTimeout(() => {
        imgs.forEach((img, k) => (img.hidden = k !== i));
        if (g.sound && i === g.hit - 1) play(g.sound);
      }, at));
      at += ms;
    });
    this.gestureTimers.push(window.setTimeout(() => {
      this.portrait.classList.remove('acting');
      const last = imgs.pop()!;
      imgs.forEach((img) => img.remove());
      last.className = 'sprite was';
      window.setTimeout(() => last.remove(), 240);
    }, at));
    return true;
  }

  private stopGesture() {
    this.gestureTimers.splice(0).forEach((t) => clearTimeout(t));
    this.portrait.classList.remove('acting');
    this.portrait.querySelectorAll('img.act').forEach((e) => e.remove());
  }

  private blinkTimer = 0;
  /** Blinks every few seconds, now and then twice in a row. Not with reduced motion, which the style sheet decides. */
  private blinkSoon(ms = 1200 + Math.random() * 3200) {
    clearTimeout(this.blinkTimer);
    this.blinkTimer = window.setTimeout(() => {
      const lids = this.portrait.querySelector('.lids');
      if (!lids) return;
      lids.classList.add('shut');
      window.setTimeout(() => lids.classList.remove('shut'), 130);
      this.blinkSoon(Math.random() < 0.18 ? 300 : undefined);
    }, ms);
  }

  private jolt(e: HTMLElement) {
    e.classList.remove('jolt');
    void e.offsetWidth;
    e.classList.add('jolt');
  }

  /** The hint button is named after whoever gives hints in this case. */
  setSidekick(name: string) {
    el('#cross-controls .hint b').textContent = `Ask ${name.replace(/^Data /, '').split(' ')[0]}`;
  }

  /** Lays a puzzle over the room. Whoever is there moves aside for it on a wide screen, and it takes the whole width when nobody is. */
  private stagePuzzle(ov: HTMLElement) {
    const alone = EMPTY.includes(this.currentSpot) || this.scene.classList.contains('screen') || this.scene.classList.contains('looking');
    ov.classList.toggle('alone', alone);
    this.scene.classList.toggle('puzzling', !alone);
    el('#stage').appendChild(ov);
    this.box.hidden = true;
  }

  /**
   * Lines between things in two documents that lie side by side: the matching rows of a join, the two numbers of a
   * Reconcile. A row matched more than once gets dashed lines, so it does not depend on the colour. Nothing is drawn
   * where the documents are stacked (a phone).
   */
  private drawLinks(over: HTMLElement, pairs: { from: Element; to: Element; many?: boolean }[]) {
    over.querySelector(':scope > .links')?.remove();
    const box = over.getBoundingClientRect();
    const k = box.width / (over.offsetWidth || 1);
    // Something scrolled out of its own box has no line to it.
    const seen = (e: Element, r: DOMRect) => {
      const clip = e.closest('.scroll, .doc')?.getBoundingClientRect();
      return !clip || (r.bottom > clip.top && r.top < clip.bottom);
    };
    const lines = pairs.flatMap(({ from, to, many }) => {
      const a = from.getBoundingClientRect(), b = to.getBoundingClientRect();
      if (b.left < a.right || !seen(from, a) || !seen(to, b)) return [];
      const [x1, y1, x2, y2] = [a.right - box.left, a.top + a.height / 2 - box.top, b.left - box.left, b.top + b.height / 2 - box.top].map((v) => Math.round(v / k)) as [number, number, number, number];
      const bend = Math.max(18, (x2 - x1) / 2);
      return [`<path class="${many ? 'many' : ''}" d="M${x1} ${y1}C${x1 + bend} ${y1} ${x2 - bend} ${y2} ${x2} ${y2}"/>`];
    });
    if (lines.length) over.insertAdjacentHTML('beforeend', `<svg class="links" aria-hidden="true">${lines.join('')}</svg>`);
  }

  private clearPuzzle(ov: HTMLElement) {
    ov.remove();
    this.scene.classList.remove('puzzling');
    this.box.hidden = false;
    this.rejectCurrent = null;
  }

  /**
   * A full-stage puzzle panel (Reconcile, Chart Crimes). `wire` gets the panel and a
   * `done` callback; whatever it passes to `done` resolves the promise.
   */
  private puzzle<T>(who: Character, spot: Spot, kicker: string, prompt: string, body: string, wire: (ov: HTMLElement, done: (v: T) => void) => void): Promise<T> {
    this.checkQuit();
    this.show(who, 'think', spot);
    this.setGoal(null);
    this.log.push({ who, name: who.name, text: prompt, cls: 'prompt' });
    this.clearAsides();
    document.getElementById('puzzle')?.remove();
    const ov = document.createElement('div');
    ov.id = 'puzzle';
    ov.setAttribute('role', 'group');
    ov.setAttribute('aria-labelledby', 'puzzle-kicker');
    ov.setAttribute('aria-describedby', 'puzzle-prompt');
    ov.innerHTML = `<div class="q"><span class="kicker" id="puzzle-kicker">${esc(kicker)}</span><span class="asker" aria-hidden="true"></span><b style="color:${onNavy(who.color)}">${esc(who.name)} asks:</b><p id="puzzle-prompt">${esc(prompt)}</p></div>${body}`;
    this.stagePuzzle(ov);
    // Tables and lists that scroll: reachable with the keyboard, named after their section.
    ov.querySelectorAll<HTMLElement>('.scroll, .record').forEach((b) => edgeHint(b, b.closest('[aria-label]')?.getAttribute('aria-label') ?? 'Scrolling table'));
    // Keyboard and screen-reader users land on the first thing they can pick.
    ov.querySelector<HTMLElement>('.num, .part, .col, .ans, .cnt, .ccard, .tcard, .day, .phrase')?.focus({ preventScroll: true });
    // Whoever asked looks back at what the player does. Only what the player knows already may show on a face:
    // something is picked, or this was tried before. Never whether it is right.
    const look = (pose: Pose) => {
      this.show(who, pose, spot);
      const src = artFor(who, pose)?.still;
      const face = ov.querySelector<HTMLElement>('.asker');
      if (face) face.innerHTML = src ? `<img src="${src}" alt="">` : portraitSVG(who.look, pose);
      face?.classList.toggle('robot', who.look.kind === 'robot');
    };
    look('think');
    return new Promise<T>((resolve, reject) => {
      const close = () => {
        this.clearPuzzle(ov);
      };
      this.rejectCurrent = (e) => {
        close();
        reject(e);
      };
      wire(ov, (v) => {
        close();
        resolve(v);
      });
      ov.addEventListener('click', () => {
        if (ov.isConnected) look(ov.querySelector('.go.tried') ? 'sweat' : ov.querySelector('[aria-pressed="true"], [aria-checked="true"]') ? 'normal' : 'think');
      });
    });
  }

  /** Reconcile: every number in two documents is a button; pick one in each. */
  reconcile(s: {
    asker: Character;
    prompt: string;
    same: boolean;
    docs: [DocSide, DocSide];
    spot: Spot;
    /** Pairs already tried here, as "left|right". */
    tried?: string[];
  }): Promise<{ kind: 'hint' } | { kind: 'pair'; left: string; right: string }> {
    // Times, money, percentages and plain counts. Digits inside names (Q47, v7, SKU-01) are not numbers.
    const NUM = /(?<![A-Za-z_+\-\d.,:])(?:\d{1,2}:\d{2}|[$€£]?\d+(?:,\d{3})*(?:\.\d+)?(?:%|[KMB](?![A-Za-z])|x(?![A-Za-z]))?)/g;
    const doc = (d: DocSide, side: number) => {
      const ink = (text: string) => {
        let html = '';
        let at = 0;
        for (const m of text.matchAll(NUM)) {
          html += `${esc(text.slice(at, m.index))}<button type="button" class="num" data-side="${side}" data-v="${esc(m[0])}" aria-pressed="false">${esc(m[0])}</button>`;
          at = m.index + m[0].length;
        }
        return html + esc(text.slice(at));
      };
      return `<section class="rdoc" data-side="${side}" aria-label="Document ${side + 1} of 2: ${esc(d.title)}"><h3>${esc(d.title)}</h3>${paperHTML(paperOf({ name: d.name, detail: d.text, paper: d.paper }), d.text, ink)}</section>`;
    };
    const body = `<div class="docs">${doc(s.docs[0], 0)}${doc(s.docs[1], 1)}</div>
      <div class="foot"><span class="status" role="status" aria-live="polite"></span><button type="button" class="hintb">💡 Hint</button><button type="button" class="go" disabled>${s.same ? 'Present: the same number' : 'Present: these should match'} ▶</button></div>`;
    return this.puzzle(s.asker, s.spot, s.same ? 'Reconcile · find the same number in both' : 'Reconcile · find the two that disagree', s.prompt, body, (ov, done) => {
      const picked: (string | null)[] = [null, null];
      const status = ov.querySelector('.status') as HTMLElement;
      const go = ov.querySelector('.go') as HTMLButtonElement;
      const label = go.textContent ?? '';
      const docs = ov.querySelector('.docs') as HTMLElement;
      const link = () => {
        const [from, to] = [0, 1].map((side) => docs.querySelector(`.num.on[data-side="${side}"]`));
        this.drawLinks(docs, from && to ? [{ from, to }] : []);
      };
      docs.addEventListener('scroll', link, true);
      const refresh = () => {
        go.disabled = !(picked[0] && picked[1]);
        const again = !!(picked[0] && picked[1] && s.tried?.includes(`${picked[0]}|${picked[1]}`));
        go.textContent = again ? 'Already tried this pair ▶' : label;
        go.classList.toggle('tried', again);
        link();
        status.textContent = picked[0] && picked[1] ? `Picked ${picked[0]} in ${s.docs[0].title} and ${picked[1]} in ${s.docs[1].title}.${again ? ' You tried this pair already: it would cost nothing, and still be wrong.' : ''}` : picked[0] || picked[1] ? `Picked ${picked[0] ?? picked[1]}. Now pick one in the other document.` : 'Pick one number in each document.';
      };
      refresh();
      ov.addEventListener('click', (e) => {
        const t = e.target as HTMLElement;
        const num = t.closest<HTMLElement>('.num');
        if (num) {
          const side = Number(num.dataset.side);
          ov.querySelectorAll(`.num[data-side="${side}"]`).forEach((n) => {
            n.classList.remove('on');
            n.setAttribute('aria-pressed', 'false');
          });
          num.classList.add('on');
          num.setAttribute('aria-pressed', 'true');
          picked[side] = num.dataset.v!;
          play('tick');
          refresh();
        } else if (t.closest('.hintb')) done({ kind: 'hint' });
        else if (t.closest('.go') && picked[0] && picked[1]) done({ kind: 'pair', left: picked[0], right: picked[1] });
      });
    });
  }

  /** Chart Crimes: the rival's slide, with a button over each part of it. */
  chartCrime(s: { who: Character; prompt: string; slide: Slide; spot: Spot; tried?: string[] }): Promise<{ kind: 'hint' } | { kind: 'part'; part: string }> {
    const parts = slideParts(s.slide);
    const tried = (id: string) => !!s.tried?.includes(id);
    const body = `<div class="slide"><div class="frame">${slideSVG(s.slide)}${parts.map((p) => `<button type="button" class="part${tried(p.id) ? ' tried' : ''}" data-part="${esc(p.id)}" aria-label="${esc(p.label)}${tried(p.id) ? ' (already tried)' : ''}" aria-pressed="false" style="left:${p.box[0]}%;top:${p.box[1]}%;width:${p.box[2]}%;height:${p.box[3]}%"></button>`).join('')}</div></div>
      <div class="foot"><span class="status" role="status" aria-live="polite"></span><button type="button" class="hintb">💡 Hint</button><button type="button" class="go" disabled>Object to this part ▶</button></div>`;
    return this.puzzle(s.who, s.spot, 'Chart crimes · tap the part of the slide that misleads', s.prompt, body, (ov, done) => {
      let picked: string | null = null;
      const status = ov.querySelector('.status') as HTMLElement;
      const go = ov.querySelector('.go') as HTMLButtonElement;
      status.textContent = 'Pick a part of the slide: the title, an axis, a point, the footnote.';
      ov.addEventListener('click', (e) => {
        const t = e.target as HTMLElement;
        const part = t.closest<HTMLElement>('.part');
        if (part) {
          ov.querySelectorAll('.part').forEach((p) => {
            p.classList.remove('on');
            p.setAttribute('aria-pressed', 'false');
          });
          part.classList.add('on');
          part.setAttribute('aria-pressed', 'true');
          picked = part.dataset.part!;
          play('tick');
          status.textContent = `Picked: ${parts.find((p) => p.id === picked)!.label}${tried(picked) ? ' (already tried: free, and still not it)' : ''}`;
          go.disabled = false;
        } else if (t.closest('.hintb')) done({ kind: 'hint' });
        else if (t.closest('.go') && picked) done({ kind: 'part', part: picked });
      });
    });
  }

  /** Join: tap a column header in each table; the joined rows are shown at once, repeats marked. */
  join(s: { asker: Character; prompt: string; tables: [JoinTable, JoinTable]; expect: string; spot: Spot; tried?: string[] }): Promise<{ kind: 'hint' } | { kind: 'pair'; left: string; right: string }> {
    const [t0, t1] = s.tables;
    const table = (t: JoinTable, side: number) =>
      `<section class="jtable" data-side="${side}" aria-label="Table ${side + 1} of 2: ${esc(t.title)}"><h3><span aria-hidden="true">${esc(t.icon ?? '🗃️')} </span>${esc(t.title)} <small>${t.rows.length} rows</small></h3><div class="scroll"><table><thead><tr>${t.head.map((h) => `<th><button type="button" class="col" data-side="${side}" data-col="${esc(h)}" aria-pressed="false" aria-label="Join on ${esc(h)} in ${esc(t.title)}">${esc(h)}</button></th>`).join('')}</tr></thead><tbody>${t.rows.map((r) => `<tr>${r.map((c) => `<td>${esc(c)}</td>`).join('')}</tr>`).join('')}</tbody></table></div></section>`;
    const body = `<div class="jwrap"><div class="docs">${table(t0, 0)}${table(t1, 1)}</div><div class="jresult" aria-live="polite"></div></div>
      <div class="foot"><span class="status" role="status" aria-live="polite"></span><button type="button" class="hintb">💡 Hint</button><button type="button" class="go" disabled>Present this join ▶</button></div>`;
    return this.puzzle(s.asker, s.spot, `Join · tap the column to match on, in each table · want: ${s.expect}`, s.prompt, body, (ov, done) => {
      const picked: (string | null)[] = [null, null];
      const status = ov.querySelector('.status') as HTMLElement;
      const result = ov.querySelector('.jresult') as HTMLElement;
      const go = ov.querySelector('.go') as HTMLButtonElement;
      const docs = ov.querySelector('.docs') as HTMLElement;
      const link = () => {
        const [l, r] = picked;
        const li = t0.head.indexOf(l ?? ''), ri = t1.head.indexOf(r ?? '');
        const rows = [0, 1].map((side) => [...docs.querySelectorAll(`.jtable[data-side="${side}"] tbody tr`)]);
        const hits = li < 0 || ri < 0 ? [] : t0.rows.map((a) => t1.rows.flatMap((b, j) => (a[li] === b[ri] ? [j] : [])));
        this.drawLinks(docs, hits.flatMap((to, i) => to.map((j) => ({ from: rows[0]![i]!, to: rows[1]![j]!, many: to.length > 1 }))));
      };
      docs.addEventListener('scroll', link, true);
      const refresh = () => {
        const [l, r] = picked;
        go.disabled = !(l && r);
        link();
        if (!l || !r) {
          result.innerHTML = '';
          status.textContent = l || r ? `Joining on ${l ?? r}. Now pick a column in the other table.` : 'Pick one column in each table. The join runs as you pick.';
          return;
        }
        const j = joinRows(t0, t1, l, r);
        const n = t0.rows.length;
        const again = !!s.tried?.includes(`${l}|${r}`);
        const dups = j.rows.filter((x) => x.dup).length;
        result.innerHTML = `<h3>Result <small>${j.rows.length} row${j.rows.length === 1 ? '' : 's'} from ${n} ${esc(t0.title.toLowerCase())}${dups ? ` · <b class="bad">${dups} repeated</b>` : ''}${j.unmatched ? ` · <b class="bad">${j.unmatched} unmatched</b>` : ''}</small></h3>${j.rows.length ? `<div class="scroll"><table><thead><tr>${j.head.map((h) => `<th>${esc(h)}</th>`).join('')}</tr></thead><tbody>${j.rows.map((x) => `<tr class="${x.dup ? 'dup' : ''}">${x.cells.map((c) => `<td>${esc(c)}</td>`).join('')}</tr>`).join('')}</tbody></table></div>` : '<p class="none">No rows. Nothing in one column ever equals anything in the other.</p>'}`;
        const wide = result.querySelector<HTMLElement>('.scroll');
        if (wide) edgeHint(wide, 'Join result');
        status.textContent = `${t0.title}.${l} = ${t1.title}.${r}: ${j.rows.length} rows.${again ? ' You tried this join already: it would cost nothing, and still be wrong.' : ''}`;
        // On a small screen the result is below the fold: bring it up.
        result.scrollIntoView({ block: 'nearest', behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
        go.textContent = again ? 'Already tried this join ▶' : 'Present this join ▶';
        go.classList.toggle('tried', again);
      };
      refresh();
      ov.addEventListener('click', (e) => {
        const t = e.target as HTMLElement;
        const col = t.closest<HTMLElement>('.col');
        if (col) {
          const side = Number(col.dataset.side);
          ov.querySelectorAll<HTMLElement>(`.col[data-side="${side}"]`).forEach((c) => {
            c.classList.remove('on');
            c.setAttribute('aria-pressed', 'false');
          });
          col.classList.add('on');
          col.setAttribute('aria-pressed', 'true');
          picked[side] = col.dataset.col!;
          play('tick');
          refresh();
        } else if (t.closest('.hintb')) done({ kind: 'hint' });
        else if (t.closest('.go') && picked[0] && picked[1]) done({ kind: 'pair', left: picked[0], right: picked[1] });
      });
    });
  }

  /** On the stand: the question, the record so far, and the answers to pick from. */
  testify(s: { asker: Character; prompt: string; record: string[]; answers: string[]; index: number; total: number; spot: Spot; tried?: string[] }): Promise<{ kind: 'hint' } | { kind: 'answer'; index: number }> {
    const tried = (i: number) => !!s.tried?.includes(String(i));
    const body = `<div class="onstand"><aside class="record" aria-label="On the record"><h3>📝 On the record</h3><ul>${s.record.map((r) => `<li>${esc(r)}</li>`).join('')}</ul><p class="note">Everything in your Evidence Drive is on the record too.</p></aside>
      <div class="answers">${s.answers.map((a, i) => `<button type="button" class="ans${tried(i) ? ' tried' : ''}" data-i="${i}" aria-pressed="false">${esc(a)}${tried(i) ? ' <small>(tried)</small>' : ''}</button>`).join('')}</div></div>
      <div class="foot"><span class="status" role="status" aria-live="polite">Pick the answer that fits everything you have already said.</span><button type="button" class="hintb">💡 Hint</button><button type="button" class="go" disabled>Answer ▶</button></div>`;
    return this.puzzle(s.asker, s.spot, `On the stand · question ${s.index + 1} of ${s.total} · do not contradict yourself`, s.prompt, body, (ov, done) => {
      let picked = -1;
      const go = ov.querySelector('.go') as HTMLButtonElement;
      const status = ov.querySelector('.status') as HTMLElement;
      ov.addEventListener('click', (e) => {
        const t = e.target as HTMLElement;
        const ans = t.closest<HTMLElement>('.ans');
        if (ans) {
          ov.querySelectorAll('.ans').forEach((a) => {
            a.classList.remove('on');
            a.setAttribute('aria-pressed', 'false');
          });
          ans.classList.add('on');
          ans.setAttribute('aria-pressed', 'true');
          picked = Number(ans.dataset.i);
          play('tick');
          go.disabled = false;
          status.textContent = tried(picked) ? 'You gave that answer already. It would cost nothing, and still be a contradiction.' : 'Answer under oath?';
        } else if (t.closest('.hintb')) done({ kind: 'hint' });
        else if (t.closest('.go') && picked >= 0) done({ kind: 'answer', index: picked });
      });
    });
  }

  /** A poll on a screen: the bars with their counts, the log of every tap, and two ways out. */
  vote(s: { asker: Character; prompt: string; title: string; suspects: string[]; shown: Record<string, number>; total: number; guests: number; ballots: [string, string, string][]; spot: Spot; tried?: string[] }): Promise<{ kind: 'hint' } | { kind: 'stand' } | { kind: 'object'; target: string }> {
    const tried = (k: string) => !!s.tried?.includes(k);
    const top = Math.max(1, ...Object.values(s.shown));
    const bars = s.suspects
      .map((x) => `<li><span class="nm">${esc(x)}</span><span class="track"><span class="bar" style="width:${Math.round((s.shown[x]! / top) * 100)}%"></span></span><button type="button" class="cnt${tried(x) ? ' tried' : ''}" data-target="${esc(x)}" aria-pressed="false" aria-label="${esc(x)}: ${s.shown[x]} votes${tried(x) ? ' (already tried)' : ''}">${s.shown[x]}</button></li>`)
      .join('');
    const body = `<div class="vwrap">
        <section class="tv" aria-label="The poll on the screen"><h3><span aria-hidden="true">📺 </span>${esc(s.title)}</h3><ul class="bars">${bars}</ul>
          <p class="tot"><button type="button" class="cnt${tried('total') ? ' tried' : ''}" data-target="total" aria-pressed="false" aria-label="Total: ${s.total} votes">${s.total} votes</button><span>· ${s.guests} people in the room</span></p></section>
        <section class="ballots" aria-label="Every vote the poll recorded"><h3><span aria-hidden="true">🧾 </span>Poll log <small>${s.ballots.length} rows</small></h3><div class="scroll"><table><thead><tr><th>time</th><th>voter</th><th>voted for</th></tr></thead><tbody>${s.ballots.map(([t, g, c]) => `<tr><td>${esc(t)}</td><td>${esc(g)}</td><td>${esc(c)}</td></tr>`).join('')}</tbody></table></div></section>
      </div>
      <div class="foot"><span class="status" role="status" aria-live="polite">Right? Let it stand. A wrong number? Tap it.</span><button type="button" class="hintb">💡 Hint</button><button type="button" class="stand${tried('stand') ? ' tried' : ''}">✓ The count stands</button><button type="button" class="go" disabled>Object to this number ▶</button></div>`;
    return this.puzzle(s.asker, s.spot, 'Vote · does the screen count the room?', s.prompt, body, (ov, done) => {
      let picked: string | null = null;
      const go = ov.querySelector('.go') as HTMLButtonElement;
      const status = ov.querySelector('.status') as HTMLElement;
      ov.addEventListener('click', (e) => {
        const t = e.target as HTMLElement;
        const cnt = t.closest<HTMLElement>('.cnt');
        if (cnt) {
          ov.querySelectorAll('.cnt').forEach((c) => {
            c.classList.remove('on');
            c.setAttribute('aria-pressed', 'false');
          });
          cnt.classList.add('on');
          cnt.setAttribute('aria-pressed', 'true');
          picked = cnt.dataset.target!;
          play('tick');
          go.disabled = false;
          status.textContent = `${picked === 'total' ? 'The total' : picked}: ${picked === 'total' ? s.total : s.shown[picked]}.${tried(picked) ? ' You objected to this one already: free, and still not it.' : ' Object to it?'}`;
        } else if (t.closest('.hintb')) done({ kind: 'hint' });
        else if (t.closest('.stand')) done({ kind: 'stand' });
        else if (t.closest('.go') && picked) done({ kind: 'object', target: picked });
      });
    });
  }

  /** The accusation: a column of cards for each slot, and the sentence they make. */
  accuse(s: { asker: Character; prompt: string; slots: { label: string; icon: string; options: string[] }[]; spot: Spot; tried?: string[] }): Promise<{ kind: 'hint' } | { kind: 'accuse'; picks: string[] }> {
    const body = `<div class="clue">${s.slots.map((sl, i) => `<section class="slot" aria-label="${esc(sl.label)}"><h3><span aria-hidden="true">${esc(sl.icon)} </span>${esc(sl.label)}</h3><div class="cards">${sl.options.map((o) => `<button type="button" class="ccard" data-slot="${i}" data-v="${esc(o)}" aria-pressed="false">${esc(o)}</button>`).join('')}</div></section>`).join('')}</div>
      <div class="foot"><span class="status sentence" role="status" aria-live="polite"></span><button type="button" class="hintb">💡 Hint</button><button type="button" class="go" disabled>I accuse ▶</button></div>`;
    return this.puzzle(s.asker, s.spot, `Accusation · one card from each column`, s.prompt, body, (ov, done) => {
      const picks: (string | null)[] = s.slots.map(() => null);
      const go = ov.querySelector('.go') as HTMLButtonElement;
      const status = ov.querySelector('.status') as HTMLElement;
      const refresh = () => {
        const full = picks.every(Boolean);
        go.disabled = !full;
        const again = full && !!s.tried?.includes(picks.join('|'));
        status.textContent = s.slots.map((sl, i) => `${sl.label}: ${picks[i] ?? '…'}`).join(' · ') + (again ? '. You made this accusation already.' : '');
      };
      refresh();
      ov.addEventListener('click', (e) => {
        const t = e.target as HTMLElement;
        const card = t.closest<HTMLElement>('.ccard');
        if (card) {
          const i = Number(card.dataset.slot);
          ov.querySelectorAll(`.ccard[data-slot="${i}"]`).forEach((c) => {
            c.classList.remove('on');
            c.setAttribute('aria-pressed', 'false');
          });
          card.classList.add('on');
          card.setAttribute('aria-pressed', 'true');
          picks[i] = card.dataset.v!;
          play('tick');
          refresh();
        } else if (t.closest('.hintb')) done({ kind: 'hint' });
        else if (t.closest('.go') && picks.every(Boolean)) done({ kind: 'accuse', picks: picks as string[] });
      });
    });
  }

  /** The model a journey's switcher was left on, so it stays put when the screen comes back after a hint or a wrong tap. */
  private journeyModel = 'last';

  /**
   * A journey's row and its model switcher, as HTML, and the wiring for the switcher. `tap` makes the cards
   * buttons. `struck` is the card caught (drawn struck out, with `caught` stamped on it); with `caught` and no
   * struck card the stamp goes on the row.
   */
  private journeyRow(s: { teller: Character | null; title: string; touches: Touch[]; models: ModelTab[]; style?: Journey['style']; tap: boolean; tried?: string[]; struck?: number | null; caught?: string }) {
    const model = () => s.models.find((m) => m.id === this.journeyModel) ?? s.models.find((m) => m.id === 'last') ?? s.models[0]!;
    const n = s.touches.length;
    // What a card is worth under the model that is on. Said in words: never by the chip's colour alone.
    const worth = (t: Touch, i: number, m: ModelTab) => {
      if (i === s.struck) return { text: 'Struck out', got: false };
      if (t.kind === 'sale') return { text: 'The sale', got: false };
      if (t.kind === 'step') return { text: 'No model sees this', got: false };
      const share = m.credit[i] ?? 0;
      return share > 0 ? { text: `Credit: ${creditText(share)}`, got: true } : { text: 'No credit', got: false };
    };
    const card = (t: Touch, i: number) => {
      const tried = !!s.tried?.includes(String(i));
      const w = worth(t, i, model());
      const inner = `<span class="ch"><span class="no"><span class="sr-only">Card </span>${i + 1}<span class="sr-only"> of ${n}: </span></span><span aria-hidden="true">${esc(t.icon)} </span>${esc(t.channel)}${tried ? ' <span class="trd">tried</span>' : ''}</span>
        <span class="meta"><span class="what">${esc(t.what)}</span><span class="sr-only">, </span><span class="when">${esc(t.when)}</span></span>
        <span class="fields">${t.fields.map(([k, v]) => `<span class="f"><i>${esc(k)}</i> ${esc(v)}</span>`).join('')}</span>
        <span class="credit${w.got ? ' got' : ''}">${esc(w.text)}</span>${i === s.struck && s.caught ? `<span class="stamp">${esc(s.caught)}</span>` : ''}`;
      const cls = `tcard kind-${t.kind ?? 'touch'}${tried ? ' tried' : ''}${i === s.struck ? ' struck' : ''}`;
      return `<li>${s.tap ? `<button type="button" class="${cls}" data-i="${i}" aria-pressed="false">${inner}</button>` : `<div class="${cls}" data-i="${i}">${inner}</div>`}</li>`;
    };
    const face = s.teller ? artFor(s.teller, 'normal')?.still : undefined;
    const dress = `${s.style?.color || s.teller ? `--teller:${esc(s.style?.color ?? s.teller!.color)};` : ''}${s.style?.paper ? `--jpaper:${esc(s.style.paper)};` : ''}`;
    const html = `<div class="jny${s.teller ? ' told' : ''}" style="${dress}">
        <h3 class="jhead">${face ? `<span class="face" aria-hidden="true" style="background-image:url('${face}');filter:${s.teller!.filter ?? 'none'}"></span>` : ''}<span class="jt">${s.teller ? `<small>${esc(s.teller.name.split(' ')[0]!)}’s version</small>` : ''}<span aria-hidden="true">🧭 </span>${esc(s.title)}</span>${s.style?.stamp ? `<span class="jstamp">${esc(s.style.stamp)}</span>` : ''}${s.struck == null && s.caught ? `<span class="stamp">${esc(s.caught)}</span>` : ''}</h3>
        <ol class="track scroll" aria-label="${esc(s.title)}: ${n} cards, in order">${s.touches.map(card).join('')}</ol>
        <div class="recut models"><div class="note" role="status" aria-live="polite"></div></div>
      </div>`;
    const wire = (ov: HTMLElement) => {
      const box = ov.querySelector('.recut.models') as HTMLElement;
      const note = box.querySelector('.note') as HTMLElement;
      const show = () => {
        const m = model();
        box.querySelectorAll<HTMLElement>('.seg button').forEach((b) => {
          const on = b.dataset.opt === m.id;
          b.classList.toggle('on', on);
          b.setAttribute('aria-checked', String(on));
        });
        ov.querySelectorAll<HTMLElement>('.tcard').forEach((c) => {
          const i = Number(c.dataset.i);
          const w = worth(s.touches[i]!, i, m);
          const chip = c.querySelector('.credit') as HTMLElement;
          chip.textContent = w.text;
          chip.classList.toggle('got', w.got);
        });
        note.textContent = m.note;
      };
      box.prepend(
        recutControl({ id: 'model', label: 'Credit model', options: s.models }, model().id, (opt) => {
          this.journeyModel = opt;
          play('tick');
          show();
        }),
      );
      show();
    };
    return { html, wire };
  }

  /** A customer's journey: a row of touchpoint cards, a model switcher under it, and one card to tap. */
  journey(s: { asker: Character; teller: Character | null; prompt: string; title: string; touches: Touch[]; models: ModelTab[]; expect: string; style?: Journey['style']; spot: Spot; tried?: string[] }): Promise<{ kind: 'hint' } | { kind: 'card'; index: number }> {
    const row = this.journeyRow({ ...s, tap: true });
    const tried = (i: number) => !!s.tried?.includes(String(i));
    const body = `${row.html}
      <div class="foot"><span class="status" role="status" aria-live="polite"></span><button type="button" class="hintb">💡 Hint</button><button type="button" class="go" disabled>Strike this card ▶</button></div>`;
    return this.puzzle(s.asker, s.spot, `Journey · tap ${s.expect}`, s.prompt, body, (ov, done) => {
      ov.classList.add('journey');
      row.wire(ov);
      let picked = -1;
      const status = ov.querySelector('.foot .status') as HTMLElement;
      const go = ov.querySelector('.go') as HTMLButtonElement;
      status.textContent = 'Tap a card. Switching the model is free.';
      ov.addEventListener('click', (e) => {
        const t = e.target as HTMLElement;
        const card = t.closest<HTMLElement>('.tcard');
        if (card) {
          ov.querySelectorAll('.tcard').forEach((c) => {
            c.classList.remove('on');
            c.setAttribute('aria-pressed', 'false');
          });
          card.classList.add('on');
          card.setAttribute('aria-pressed', 'true');
          picked = Number(card.dataset.i);
          const p = s.touches[picked]!;
          play('tick');
          go.disabled = false;
          go.textContent = tried(picked) ? 'Already tried ▶' : 'Strike this card ▶';
          go.classList.toggle('tried', tried(picked));
          status.textContent = tried(picked) ? `Card ${picked + 1} again: it costs nothing, and it is still wrong.` : `Picked card ${picked + 1}: ${p.channel}, ${p.what}.`;
        } else if (t.closest('.hintb')) done({ kind: 'hint' });
        else if (t.closest('.go') && picked >= 0) done({ kind: 'card', index: picked });
      });
    });
  }

  /** After a catch: the journey put right (the card struck out, or the row as it should have been recorded), with the switcher still working. */
  journeyReveal(s: { teller: Character | null; title: string; touches: Touch[]; struck: number | null; models: ModelTab[]; caught: string; note: string | null; style?: Journey['style'] }): Promise<void> {
    this.checkQuit();
    document.getElementById('puzzle')?.remove();
    const row = this.journeyRow({ ...s, tap: false });
    const ov = document.createElement('div');
    ov.id = 'puzzle';
    ov.className = 'reveal journey';
    ov.setAttribute('role', 'group');
    ov.setAttribute('aria-label', `Caught: ${s.caught}`);
    play('stamp');
    ov.innerHTML = `<div class="q"><span class="kicker">${s.struck == null ? 'The journey, as it should have been recorded' : 'Caught · the journey without that card'}</span><p>${esc(s.note ?? '')}</p></div>
      ${row.html}
      <div class="foot"><span class="status" role="status" aria-live="polite">Caught: ${esc(s.caught)}. See who gets the credit now.</span><button type="button" class="go">Continue ▶</button></div>`;
    this.stagePuzzle(ov);
    row.wire(ov);
    ov.querySelectorAll<HTMLElement>('.scroll').forEach((b) => edgeHint(b));
    ov.querySelector<HTMLElement>('.go')?.focus({ preventScroll: true });
    return new Promise<void>((resolve, reject) => {
      const close = () => {
        this.clearPuzzle(ov);
      };
      this.rejectCurrent = (e) => {
        close();
        reject(e);
      };
      ov.querySelector('.go')!.addEventListener('click', () => {
        close();
        resolve();
      });
    });
  }

  /** A pile being sorted, kept while the player is away for a hint. A new question starts a new one. */
  private pile: { key: string; keep: (boolean | null)[]; day: number } = { key: '', keep: [], day: -1 };

  /** One finding: its claim, two bars and their values, and what it is based on. `foot` is what stands under it. */
  private insightCard(x: Insight, i: number, n: number, foot: string, cls = ''): string {
    const top = Math.max(1, ...x.all, ...x.without.flat());
    const bar = (k: 0 | 1) => `<span class="ib"><span class="il">${esc(x.bars[k])}</span><span class="it" aria-hidden="true"><i data-k="${k}" style="width:${(100 * x.all[k]) / top}%"></i></span><b data-v="${k}">${x.all[k].toLocaleString('en-US')}${esc(x.unit ?? '')}</b></span>`;
    return `<li class="ins${cls}" data-i="${i}" data-top="${top}"><h3><span class="no"><span class="sr-only">Card </span>${i + 1}<span class="sr-only"> of ${n}: </span></span>${esc(x.claim)}</h3>
      <div class="ibs">${bar(0)}${bar(1)}</div><small>${esc(x.basis)}</small>${foot}</li>`;
  }

  /**
   * Triage: findings as cards, a slider that takes one day away, and Keep or Kill on each. A card whose claim stops
   * holding tips over and says so in words. `last` is the pile handed in before, with `marked` the cards it got wrong.
   */
  triage(s: { asker: Character; prompt: string; days: string[]; holds: number; insights: Insight[]; spot: Spot; tried: string[]; last: boolean[] | null; marked: number[] }): Promise<{ kind: 'hint' } | { kind: 'sorted'; keep: boolean[] }> {
    const n = s.insights.length;
    if (this.pile.key !== s.prompt || this.pile.keep.length !== n) this.pile = { key: s.prompt, keep: s.last ?? s.insights.map(() => null), day: -1 };
    const pile = this.pile;
    const foot = (x: Insight, i: number) => `<span class="state"></span>${s.marked.includes(i) ? '<span class="trd">Wrong pile last time</span>' : ''}
      <span class="sort" role="radiogroup" aria-label="Card ${i + 1}: ${esc(x.claim)}"><button type="button" role="radio" data-i="${i}" data-keep="1">Keep</button><button type="button" role="radio" data-i="${i}" data-keep="0">Kill</button></span>`;
    const body = `<ol class="pile scroll" aria-label="${n} findings">${s.insights.map((x, i) => this.insightCard(x, i, n, foot(x, i), s.marked.includes(i) ? ' tried' : '')).join('')}</ol>
      <div class="foot"><label class="days"><span class="dl">Take a day away: <b class="dn"></b></span><input type="range" class="day" min="0" max="${s.days.length}" step="1" value="${pile.day + 1}"></label>
      <span class="status" role="status" aria-live="polite"></span><button type="button" class="hintb">💡 Hint</button><button type="button" class="go" disabled>Hand them in ▶</button></div>`;
    return this.puzzle(s.asker, s.spot, 'Triage · which findings stand up without one of their days?', s.prompt, body, (ov, done) => {
      ov.classList.add('triage');
      const slider = ov.querySelector('.day') as HTMLInputElement;
      const status = ov.querySelector('.status') as HTMLElement;
      const go = ov.querySelector('.go') as HTMLButtonElement;
      let down = new Set<number>();
      const cut = () => {
        const day = pile.day;
        const name = day < 0 ? `none (all ${s.days.length} are in)` : s.days[day]!;
        (ov.querySelector('.dn') as HTMLElement).textContent = name;
        slider.setAttribute('aria-valuetext', name);
        const now = new Set<number>();
        ov.querySelectorAll<HTMLElement>('.ins').forEach((card) => {
          const i = Number(card.dataset.i);
          const x = s.insights[i]!;
          const v = day < 0 ? x.all : x.without[day]!;
          const stands = insightHolds(x, s.holds, day < 0 ? undefined : day);
          if (!stands) now.add(i);
          for (const k of [0, 1] as const) {
            (card.querySelector(`i[data-k="${k}"]`) as HTMLElement).style.width = `${(100 * v[k]) / Number(card.dataset.top)}%`;
            (card.querySelector(`b[data-v="${k}"]`) as HTMLElement).textContent = `${v[k].toLocaleString('en-US')}${x.unit ?? ''}`;
          }
          card.classList.toggle('fell', !stands);
          (card.querySelector('.state') as HTMLElement).textContent = stands ? 'Stands' : 'Falls over';
        });
        const fresh = [...now].some((i) => !down.has(i));
        down = now;
        return fresh;
      };
      const refresh = () => {
        ov.querySelectorAll<HTMLElement>('.sort button').forEach((b) => {
          const on = pile.keep[Number(b.dataset.i)] === (b.dataset.keep === '1');
          b.classList.toggle('on', on);
          b.setAttribute('aria-checked', String(on));
        });
        const left = pile.keep.filter((k) => k === null).length;
        go.disabled = left > 0;
        const again = !left && s.tried.includes(pileKey(pile.keep as boolean[]));
        go.textContent = again ? 'Already tried this pile ▶' : 'Hand them in ▶';
        go.classList.toggle('tried', again);
        status.textContent = left ? `${left} card${left === 1 ? '' : 's'} left to sort. Moving the slider is free.` : again ? 'You handed in this pile already: it would cost nothing, and still be wrong.' : `Keeping ${pile.keep.filter(Boolean).length}, killing ${pile.keep.filter((k) => !k).length}.`;
      };
      cut();
      refresh();
      slider.addEventListener('input', () => {
        pile.day = Number(slider.value) - 1;
        play(cut() ? 'boing' : 'tick');
        // Said in the line over the buttons too: on a phone the card that fell may be off screen, and a screen reader hears it here.
        const fell = [...down].map((i) => i + 1);
        if (pile.day < 0) refresh();
        else status.textContent = `Without that day, ${fell.length === 0 ? 'every card stands' : fell.length === 1 ? `card ${fell[0]} falls over` : `cards ${fell.slice(0, -1).join(', ')} and ${fell[fell.length - 1]} fall over`}.`;
      });
      ov.addEventListener('click', (e) => {
        const t = e.target as HTMLElement;
        const b = t.closest<HTMLElement>('.sort button');
        if (b) {
          pile.keep[Number(b.dataset.i)] = b.dataset.keep === '1';
          play('tick');
          refresh();
        } else if (t.closest('.hintb')) done({ kind: 'hint' });
        else if (t.closest('.go') && pile.keep.every((k) => k !== null)) done({ kind: 'sorted', keep: [...pile.keep] as boolean[] });
      });
    });
  }

  /** A panel that shows how a puzzle came out, with one button to go on. */
  private reveal(cls: string, label: string, html: string): Promise<void> {
    this.checkQuit();
    document.getElementById('puzzle')?.remove();
    const ov = document.createElement('div');
    ov.id = 'puzzle';
    ov.className = `reveal ${cls}`;
    ov.setAttribute('role', 'group');
    ov.setAttribute('aria-label', label);
    play('stamp');
    ov.innerHTML = html;
    this.stagePuzzle(ov);
    ov.querySelectorAll<HTMLElement>('.scroll').forEach((b) => edgeHint(b));
    ov.querySelector<HTMLElement>('.go')?.focus({ preventScroll: true });
    return new Promise<void>((resolve, reject) => {
      const close = () => {
        this.clearPuzzle(ov);
      };
      this.rejectCurrent = (e) => {
        close();
        reject(e);
      };
      ov.querySelector('.go')!.addEventListener('click', () => {
        close();
        resolve();
      });
    });
  }

  /** The pile, sorted right: each card with its verdict and the reason. */
  triageReveal(s: { insights: Insight[] }): Promise<void> {
    const n = s.insights.length;
    const kept = s.insights.filter((x) => x.keep).length;
    return this.reveal('triage', 'The pile, sorted', `<div class="q"><span class="kicker">Sorted · ${kept} of ${n} stand</span><p>What each one was standing on.</p></div>
      <ol class="pile scroll" aria-label="${n} findings, sorted">${s.insights.map((x, i) => this.insightCard(x, i, n, `<span class="why"><b>${x.keep ? 'Keep' : 'Kill'}.</b> ${esc(x.why)}</span>`, x.keep ? ' kept' : ' killed')).join('')}</ol>
      <div class="foot"><span class="status" role="status" aria-live="polite">${kept} kept, ${n - kept} killed.</span><button type="button" class="go">Continue ▶</button></div>`);
  }

  /** A goal being written, kept while the player is away for a hint or after a wrong hand-in. */
  private draft: { key: string; picks: (number | null)[]; last: [number, number] | null } = { key: '', picks: [], last: null };

  /** The intent editor: a goal with gaps, a tray of phrases for each, and the faces of the people who have to agree. */
  intent(s: {
    asker: Character;
    prompt: string;
    goal: string;
    reader: Character;
    sides: [Character, Character];
    gaps: { label: string; options: { text: string; says: { who: Character; text: string; pose: Pose }[] }[] }[];
    give: string;
    spot: Spot;
    tried: string[];
  }): Promise<{ kind: 'hint' } | { kind: 'goal'; picks: number[] }> {
    if (this.draft.key !== s.prompt || this.draft.picks.length !== s.gaps.length) this.draft = { key: s.prompt, picks: s.gaps.map(() => null), last: null };
    const draft = this.draft;
    const first = (c: Character) => c.name.split(' ')[0]!;
    const cast = [s.sides[0], s.reader, s.sides[1]];
    const parts = s.goal.split('___');
    const body = `<div class="goalpage scroll" aria-label="The goal">
        <p class="goal" role="status" aria-live="polite"></p>
        <div class="said">${cast.map((c, i) => `<figure data-w="${i}" class="${i === 1 ? 'reader' : 'side'}"><span class="face" aria-hidden="true"></span><figcaption><b style="color:${onNavy(c.color)}">${esc(first(c))}</b> <span class="ln"></span></figcaption></figure>`).join('')}<p class="other"></p></div>
        <div class="gaps">${s.gaps.map((g, i) => `<div class="gap" role="radiogroup" aria-label="Gap ${i + 1}: ${esc(g.label)}"><span class="lab" aria-hidden="true">${i + 1}. ${esc(g.label)}</span>${g.options.map((o, j) => `<button type="button" class="phrase" role="radio" data-g="${i}" data-o="${j}">${esc(o.text)}</button>`).join('')}</div>`).join('')}</div>
      </div>
      <div class="foot"><span class="status" role="status" aria-live="polite"></span><button type="button" class="hintb">💡 Hint</button><button type="button" class="go" disabled>${esc(s.give)} ▶</button></div>`;
    return this.puzzle(s.asker, s.spot, 'Intent · fill in the goal, then hand it over', s.prompt, body, (ov, done) => {
      ov.classList.add('intent');
      const go = ov.querySelector('.go') as HTMLButtonElement;
      const status = ov.querySelector('.foot .status') as HTMLElement;
      const refresh = () => {
        (ov.querySelector('.goal') as HTMLElement).innerHTML = parts.map((p, i) => esc(p) + (i < s.gaps.length ? (draft.picks[i] == null ? `<span class="blank">${i + 1}<span class="sr-only"> (empty gap)</span></span>` : `<mark>${esc(s.gaps[i]!.options[draft.picks[i]!]!.text)}</mark>`) : '')).join('');
        ov.querySelectorAll<HTMLElement>('.phrase').forEach((b) => {
          const on = draft.picks[Number(b.dataset.g)] === Number(b.dataset.o);
          b.classList.toggle('on', on);
          b.setAttribute('aria-checked', String(on));
        });
        const says = draft.last ? s.gaps[draft.last[0]]!.options[draft.last[1]]!.says : [];
        cast.forEach((c, i) => {
          const fig = ov.querySelector(`figure[data-w="${i}"]`) as HTMLElement;
          const mine = says.filter((x) => x.who.id === c.id);
          const pose = mine[mine.length - 1]?.pose ?? 'normal';
          const a = artFor(c, pose);
          const face = fig.querySelector('.face') as HTMLElement;
          face.innerHTML = a ? `<img src="${a.still}" alt="">` : portraitSVG(c.look, pose);
          (fig.querySelector('.ln') as HTMLElement).textContent = mine.length ? mine.map((x) => x.text).join(' ') : i === 1 ? (says.length ? '' : 'I will do exactly what it says!') : '';
          fig.classList.toggle('talks', !!mine.length);
        });
        const rest = says.filter((x) => !cast.some((c) => c.id === x.who.id));
        (ov.querySelector('.other') as HTMLElement).textContent = rest.map((x) => `${first(x.who)}: ${x.text}`).join(' ');
        const left = draft.picks.filter((p) => p == null).length;
        const again = !left && s.tried.includes(draft.picks.join('|'));
        go.disabled = left > 0;
        go.textContent = again ? 'Already tried this goal ▶' : `${s.give} ▶`;
        go.classList.toggle('tried', again);
        // What was said is repeated over the buttons: read out for a screen reader, and shown on a phone, where the faces may be off screen.
        const echo = says.map((x) => `${first(x.who)}: ${x.text}`).join(' ');
        const count = left ? `${left} gap${left === 1 ? '' : 's'} left. Swapping a phrase is free.` : again ? 'You handed over this goal already: it would cost nothing, and still be wrong.' : 'Every gap is filled. Swapping a phrase is still free.';
        status.innerHTML = `${echo ? `<span class="echo">${esc(echo)}</span> ` : ''}<span class="count">${esc(count)}</span>`;
      };
      refresh();
      ov.addEventListener('click', (e) => {
        const t = e.target as HTMLElement;
        const b = t.closest<HTMLElement>('.phrase');
        if (b) {
          draft.picks[Number(b.dataset.g)] = Number(b.dataset.o);
          draft.last = [Number(b.dataset.g), Number(b.dataset.o)];
          play('tick');
          refresh();
        } else if (t.closest('.hintb')) done({ kind: 'hint' });
        else if (t.closest('.go') && draft.picks.every((p) => p != null)) done({ kind: 'goal', picks: [...draft.picks] as number[] });
      });
    });
  }

  /** Two definitions of one word, side by side, stamped. */
  versus(word: string, a: { who: Character; text: string }, b: { who: Character; text: string }, stamp: string): Promise<void> {
    this.checkQuit();
    document.getElementById('puzzle')?.remove();
    const ov = document.createElement('div');
    ov.id = 'puzzle';
    ov.className = 'reveal versus';
    ov.setAttribute('role', 'group');
    ov.setAttribute('aria-label', `Two definitions of "${word}"`);
    play('stamp');
    const card = (d: { who: Character; text: string }) => `<figure class="def"><figcaption><span class="who" style="--who:${d.who.color}">${esc(d.who.name)}</span> defines “${esc(word)}”</figcaption><blockquote>${esc(d.text)}</blockquote></figure>`;
    ov.innerHTML = `<div class="q"><span class="kicker">Define “${esc(word)}”</span><p>One word. Two witnesses. Two answers.</p></div>
      <div class="vs-row">${card(a)}<span class="vs" aria-hidden="true">≠</span>${card(b)}<span class="stamp">${esc(stamp)}</span></div>
      <div class="foot"><span class="status" role="status" aria-live="polite">${esc(stamp)}</span><button type="button" class="go">Continue ▶</button></div>`;
    this.stagePuzzle(ov);
    this.log.push({ name: 'Define', text: `${a.who.name}: ${a.text} / ${b.who.name}: ${b.text}`, cls: 'prompt' });
    ov.querySelector<HTMLElement>('.go')?.focus({ preventScroll: true });
    return new Promise<void>((resolve, reject) => {
      const close = () => {
        this.clearPuzzle(ov);
      };
      this.rejectCurrent = (e) => {
        close();
        reject(e);
      };
      ov.querySelector('.go')!.addEventListener('click', () => {
        close();
        resolve();
      });
    });
  }

  /** The pre-read, offered before a case. Nobody reads it. Resolves 'read' or 'skip'. */
  async preread(ev: Evidence, minutes: number): Promise<'read' | 'skip'> {
    const opened = Date.now();
    const go = await this.screenWith(`
      <div class="msg-screen preread">
        <div class="kicker">📎 Pre-read · sent 11:58 PM · estimated reading time: ${minutes} min</div>
        <h1>${esc(ev.name)}</h1>
        <div class="menu top"><button type="button" data-go="skip" class="primary">Skip it, like everyone</button></div>
        <div class="sheet-of" tabindex="0" role="region" aria-label="The pre-read">${paperHTML(paperOf(ev), ev.detail)}</div>
        <p class="median">Median time spent on this pre-read across the company: 0 min. It stays in your Evidence Drive either way.</p>
        <div class="menu"><button type="button" data-go="read">I read it ✓</button></div>
      </div>`);
    if (go === 'read') {
      const secs = Math.round((Date.now() - opened) / 1000);
      play('lead');
      this.showToast(secs < 6 ? `⭐ Read in ${secs} second${secs === 1 ? '' : 's'}. A personal best. It counts.` : '⭐ Extra: you read the pre-read. Nobody reads the pre-read.');
      return 'read';
    }
    return 'skip';
  }

  /**
   * A season's title card, shown when its first case starts: the season's key art (`bg/card_<season>`) if it
   * exists, else a drawn card. It goes by itself after a few seconds; a click or a key skips it.
   */
  async seasonCard(season: string, name: string, line: string, scored = false) {
    this.checkQuit();
    const art = backgroundArt(`card_${season}`);
    const card = document.createElement('div');
    card.className = `season-card s-${season}`;
    card.setAttribute('role', 'dialog');
    card.setAttribute('aria-label', name);
    const [series, sub] = name.split(' · ');
    card.innerHTML = `${art ? `<img src="${art}" alt="">` : ''}<div class="words"><span class="series">${esc(series ?? name)}</span><b>${esc(sub ?? '')}</b><span class="line">${esc(line)}</span></div>`;
    el('#app').appendChild(card); // over the stage and the dialogue box, so on a phone it fills the screen
    // After an opening scene the card lands on its music, which needs no sting, and stays while it rings.
    if (!scored) play('season');
    // The narrator says the line under the name, once the name has landed, and the card stays until they are done.
    let ends = 0;
    const saying = window.setTimeout(() => void speak(spokenKey('narrator', line)).then((s) => {
      if (!s) return;
      if (!card.isConnected || card.classList.contains('out')) return s.stop();
      this.voice(s);
      ends = performance.now() + s.seconds * 1000 + 700;
    }), this.skipping ? 1e6 : 1100);
    await this.holdCard(card, this.skipping ? 900 : scored ? 4800 : 3400, () => ends - performance.now()).finally(() => {
      clearTimeout(saying);
      this.hush();
    });
    await this.liftCard(card);
  }

  /**
   * A case's title card: its cover, its number and its name. It stands between the case list and the room, and the room's
   * pictures arrive behind it. Every fresh start has one, except the first case of a season, which has the season's card.
   */
  async caseCard(c: { id: string; label: string; title: string; tagline: string }) {
    this.checkQuit();
    const art = coverArt(c.id);
    if (!art) return;
    const card = document.createElement('div');
    card.className = 'season-card case-card';
    card.setAttribute('role', 'dialog');
    card.setAttribute('aria-label', `${c.label}. ${c.title}`);
    card.innerHTML = `<img class="far" src="${art}" alt=""><div class="file"><img src="${art}" alt="" width="960" height="540"><div class="words"><span class="series">${esc(c.label)}</span><b>${esc(c.title)}</b><span class="line">${esc(c.tagline)}</span></div></div>`;
    el('#app').appendChild(card);
    play('pin');
    const land = window.setTimeout(() => play('stamp'), 380);
    const from = performance.now();
    let here = false;
    void this.opening.then(() => (here = true));
    await this.holdCard(card, this.skipping ? 900 : 2600, () => (here || performance.now() - from > 6000 ? 0 : 120)).finally(() => clearTimeout(land));
    await this.liftCard(card);
  }

  /** The pictures of the shot a case opens on (`preload`). */
  private opening: Promise<unknown> = Promise.resolve();

  /** Takes a card down, off a room that has its pictures. A slow connection holds it a moment longer, but not for ever. */
  private async liftCard(card: HTMLElement) {
    await Promise.race([this.opening, new Promise((r) => window.setTimeout(r, 1500))]);
    card.classList.add('out');
    window.setTimeout(() => card.remove(), 450);
  }

  /** Keeps a card up for `ms`, and then for as long as `more` still asks for time. A tap or a key moves on. */
  private holdCard(card: HTMLElement, ms: number, more: () => number): Promise<void> {
    return new Promise<void>((r, reject) => {
      const off = () => {
        clearTimeout(t);
        card.removeEventListener('click', done);
        window.removeEventListener('keydown', key, true);
        this.waits.delete(stop);
      };
      const done = () => {
        off();
        r();
      };
      // A key only dismisses the card: it does not also open the log, toggle Skip or open the drive behind it.
      const key = (e: KeyboardEvent) => {
        if (e.ctrlKey || e.metaKey || e.altKey) return;
        e.preventDefault();
        e.stopPropagation();
        done();
      };
      // Quitting takes the card down with it, like any other pause.
      const stop = () => {
        off();
        card.remove();
        reject(new Quit());
      };
      let t = window.setTimeout(function over() {
        const left = more();
        if (left > 0) t = window.setTimeout(over, left);
        else done();
      }, ms);
      card.addEventListener('click', done);
      window.addEventListener('keydown', key, true);
      this.waits.add(stop);
    });
  }

  /**
   * A season's opening or closing scene: painted shots with a slow camera, a caption each, and its own music. A tap or a
   * key moves on to the next shot, and Skip (or Escape) leaves. It never holds anybody up: with no pictures, in Skip mode
   * or when they do not load in time, it is simply left out. Resolves true when it ran to the end, and leaves the
   * music ringing, so that the season's title card can land on it.
   */
  async film(name: string, film: Film, label: string): Promise<boolean> {
    this.checkQuit();
    const pics = film.shots.map((_, i) => filmArt(`${name}${i + 1}`));
    if (this.skipping || pics.some((p) => !p)) return false;
    setMusic(null);
    setAmbience(null);
    const box = document.createElement('div');
    box.className = 'film';
    box.setAttribute('role', 'dialog');
    box.setAttribute('aria-label', label);
    box.innerHTML = `<div class="shots"></div><p class="caption" aria-live="polite"></p><button type="button" class="skip">Skip ⏭</button>`;
    el('#app').appendChild(box);
    const back = document.activeElement as HTMLElement | null;
    const skip = box.querySelector<HTMLButtonElement>('.skip')!;
    skip.focus({ preventScroll: true });
    this.syncInert();
    const load = (src: string) => {
      const img = new Image();
      img.alt = '';
      img.src = src;
      return img.decode().then(() => img);
    };
    let left = false;
    const line = (text: string) => spokenKey('narrator', text);
    preloadVoices(film.shots.map((s) => line(s.caption)));
    try {
      const late = <T>(p: Promise<T>, ms: number) => Promise.race([p, new Promise<null>((r) => window.setTimeout(() => r(null), ms))]);
      const [images, start, said] = await Promise.all([late(Promise.all(pics.map((p) => load(p!))).catch(() => null), 6000), late(filmCue(film.music), 6000), Promise.all(film.shots.map((s) => lineSeconds(line(s.caption))))]);
      if (!images) return false;
      this.checkQuit();
      start?.();
      const times = shotTimes(film.hit, said);
      const caption = box.querySelector<HTMLElement>('.caption')!;
      for (const [i, shot] of film.shots.entries()) {
        const img = images[i]!;
        const each = times[i]!;
        img.className = `shot ${shot.move}`;
        img.style.setProperty('--at', `${shot.focus[0]}% ${shot.focus[1]}%`);
        img.style.setProperty('--to', `${shot.to ?? shot.focus[0]}% ${shot.focus[1]}%`);
        img.style.setProperty('--t', `${each + 1400}ms`);
        const old = box.querySelector('.shot:not(.gone)');
        box.querySelector('.shots')!.appendChild(img);
        old?.classList.add('gone');
        caption.textContent = shot.caption;
        // The caption's own fade starts again with each shot.
        caption.style.animation = 'none';
        void caption.offsetWidth;
        caption.style.animation = '';
        // The narrator reads the caption once the picture has had a moment. The next shot, or Skip, stops them.
        const at = window.setTimeout(() => void speak(line(shot.caption)).then((s) => (box.isConnected && !left && caption.textContent === shot.caption ? this.voice(s) : s?.stop())), CAPTION_IN);
        const how = await this.filmBeat(box, each).finally(() => {
          clearTimeout(at);
          this.hush();
        });
        if (how === 'skip') {
          left = true;
          return false;
        }
      }
      return true;
    } finally {
      if (left || this.quitRequested) stopFilmCue(0.8);
      box.classList.add('out');
      window.setTimeout(() => box.remove(), 500);
      this.syncInert();
      if (back?.isConnected) back.focus({ preventScroll: true });
    }
  }

  /**
   * What really happened, painted over the whole screen once a case is broken. It waits for a tap or a key, like a line
   * (Auto-play moves it on). Skip mode passes one the player has seen, and stops at a new one. A picture that is missing,
   * or that does not load in time, is left out.
   */
  async picture(id: string, p: { caption: string; alt: string; focus: number; to?: number }) {
    this.checkQuit();
    const src = revealArt(id);
    if (!src) return;
    const key = lineKey('picture', p.caption);
    const read = this.store.isRead(key);
    if (this.skipping && read) return;
    if (this.skipping) this.setSkip(false, 'Skip stopped: a picture you have not seen.');
    const img = new Image();
    img.src = src;
    const loaded = await Promise.race([img.decode().then(() => true, () => false), new Promise<boolean>((r) => window.setTimeout(() => r(false), 4000))]);
    this.checkQuit();
    if (!loaded) return;
    this.store.markRead(key);
    this.log.push({ name: '', text: p.caption, cls: this.textClass(null, p.caption) });
    img.alt = p.alt;
    img.className = 'shot out';
    img.style.setProperty('--at', `${p.focus}% 45%`);
    img.style.setProperty('--to', `${p.to ?? p.focus}% 45%`);
    img.style.setProperty('--t', '7s');
    const box = document.createElement('div');
    box.className = 'film picture';
    box.setAttribute('role', 'dialog');
    box.setAttribute('aria-label', 'What really happened');
    box.setAttribute('aria-describedby', 'picture-caption');
    box.innerHTML = `<div class="shots"></div><p class="caption" id="picture-caption">${esc(p.caption)}</p><button type="button" class="skip">Continue ▶</button>`;
    box.querySelector('.shots')!.appendChild(img);
    const back = document.activeElement as HTMLElement | null;
    el('#app').appendChild(box);
    box.querySelector<HTMLButtonElement>('.skip')!.focus({ preventScroll: true });
    this.syncInert();
    play('perfect');
    const auto = this.store.settings.auto;
    try {
      await this.filmBeat(box, auto ? Math.max(5000, readingTime(p.caption, auto)) : null);
    } finally {
      box.classList.add('out');
      window.setTimeout(() => box.remove(), 500);
      this.syncInert();
      if (back?.isConnected) back.focus({ preventScroll: true });
    }
  }

  /** One shot's time on screen: over when it runs out (never, without a time), on a tap or on a key. */
  private filmBeat(box: HTMLElement, ms: number | null): Promise<'next' | 'skip'> {
    return new Promise((resolve, reject) => {
      const born = performance.now();
      const off = () => {
        clearTimeout(t);
        box.removeEventListener('click', tap);
        window.removeEventListener('keydown', key, true);
        this.waits.delete(stop);
      };
      const end = (how: 'next' | 'skip') => {
        off();
        resolve(how);
      };
      const tap = (e: MouseEvent) => {
        if ((e.target as HTMLElement).closest('.skip')) end('skip');
        // The tap that opened the case, or the one before it, does not also cut the first shot.
        else if (performance.now() - born > 350) end('next');
      };
      const key = (e: KeyboardEvent) => {
        if (e.ctrlKey || e.metaKey || e.altKey || e.key === 'Tab') return;
        e.preventDefault();
        e.stopPropagation();
        if (e.repeat) return;
        if (e.key === 'Escape' || (document.activeElement?.classList.contains('skip') && (e.key === 'Enter' || e.key === ' '))) end('skip');
        else end('next');
      };
      const stop = () => {
        off();
        reject(new Quit());
      };
      const t = ms === null ? undefined : window.setTimeout(() => end('next'), ms);
      box.addEventListener('click', tap);
      window.addEventListener('keydown', key, true);
      this.waits.add(stop);
    });
  }

  /** The music of a scene, once what follows it is over. In a menu, the menu's own music comes back. */
  endFilm() {
    stopFilmCue();
    if (!this.inGame) setMusic('title');
  }

  /** The Gallery: every picture unlocked so far, by section, with a viewer. */
  async showGallery(sections: { title: string; items: { src: string; caption: string }[]; locked: number }[], films: { id: string; label: string }[] = []): Promise<string> {
    const all = sections.flatMap((s) => s.items);
    let at = -1;
    const view = (i: number, root: HTMLElement) => {
      at = (i + all.length) % all.length;
      const box = root.querySelector('.viewer') as HTMLElement;
      box.hidden = false;
      (box.querySelector('img') as HTMLImageElement).src = all[at]!.src;
      (box.querySelector('.cap') as HTMLElement).textContent = `${all[at]!.caption} · ${at + 1} of ${all.length}`;
      (box.querySelector('.close') as HTMLElement).focus();
    };
    return this.screenWith(`
      <div class="select-screen gallery-screen">
        ${this.behind(backgroundArt('party'))}
        ${this.pageHead('Gallery', `${all.length} pictures${sections.some((s) => s.locked) ? '. Close more cases to find the rest.' : '. That is all of them.'}`)}
        ${films.length ? `<h3>Scenes <small>${films.length}</small></h3><div class="thumbs">${films.map((f) => `<button type="button" class="thumb scene" data-go="film:${f.id}" aria-label="Watch: ${esc(f.label)}"><img src="${filmArt(`${f.id}1`) ?? ''}" alt="" loading="lazy"><span>▶ ${esc(f.label)}</span></button>`).join('')}</div>` : ''}
        ${sections.map((s) => `<h3>${esc(s.title)} <small>${s.items.length} of ${s.items.length + s.locked}</small></h3><div class="thumbs">${s.items.map((it) => `<button type="button" class="thumb" data-i="${all.indexOf(it)}" aria-label="${esc(it.caption)}"><img src="${it.src}" alt="" loading="lazy"><span>${esc(it.caption).replace(/_/g, '_<wbr>')}</span></button>`).join('')}${s.locked ? `<span class="thumb locked" aria-hidden="true">🔒 ${s.locked} more</span>` : ''}</div>`).join('')}
        <div class="viewer" hidden role="dialog" aria-label="Picture"><img alt=""><p class="cap"></p><div class="row"><button type="button" class="prev" aria-label="Previous">◀</button><button type="button" class="close">Close</button><button type="button" class="next" aria-label="Next">▶</button></div></div>
      </div>`, (screen) => {
      // Listen on the Gallery's own content: #screen outlives it, and a listener there would pile up with every
      // visit and throw on every key pressed on later screens.
      const root = screen.querySelector<HTMLElement>('.gallery-screen')!;
      root.addEventListener('click', (e) => {
        const t = e.target as HTMLElement;
        const th = t.closest<HTMLElement>('.thumb[data-i]');
        if (th) return view(Number(th.dataset.i), root);
        if (t.closest('.viewer .prev')) return view(at - 1, root);
        if (t.closest('.viewer .next')) return view(at + 1, root);
        if (t.closest('.viewer .close') || t.classList.contains('viewer')) (root.querySelector('.viewer') as HTMLElement).hidden = true;
      });
      root.addEventListener('keydown', (e) => {
        const box = root.querySelector('.viewer') as HTMLElement;
        if (box.hidden) return;
        if (e.key === 'ArrowLeft') view(at - 1, root);
        else if (e.key === 'ArrowRight') view(at + 1, root);
        else if (e.key === 'Escape') {
          e.stopPropagation();
          box.hidden = true;
        }
      });
    });
  }

  /** One line under the HUD at the start of a case, for a few seconds. It never blocks anything. */
  /**
   * The case tip and an intro card float over the stage for a few seconds. A puzzle or an investigation
   * needs the whole stage (on a phone they sat on the prompt, the poll log and the room's name), so they go.
   */
  private clearAsides() {
    this.tipLater = null;
    document.querySelectorAll('#stage > .case-tip, #stage > .intro-card').forEach((n) => n.remove());
  }

  /** A tip that waits until the room is back: over a chat or a call it would cover what somebody wrote. */
  private tipLater: string | null = null;

  tip(text: string) {
    document.querySelector('#stage > .case-tip')?.remove();
    this.tipLater = null;
    if (this.scene.classList.contains('screen')) {
      this.tipLater = text;
      return;
    }
    const t = document.createElement('div');
    t.className = 'case-tip';
    t.setAttribute('role', 'note');
    t.dataset.text = text;
    t.innerHTML = `<b>Tip</b> ${esc(text)}`;
    el('#stage').appendChild(t);
    window.setTimeout(() => t.remove(), 7000);
  }

  /** Endorsements: achievements, as endorsements on a work profile. */
  async endorsements(list: { skill: string; by: Character; note: string; hint: string; earned: boolean }[]) {
    const got = list.filter((e) => e.earned).length;
    const face = (c: Character) => {
      const a = artFor(c, 'happy') ?? artFor(c, 'normal');
      return a ? `<img src="${a.still}" alt="">` : portraitSVG(c.look, 'happy');
    };
    await this.screenWith(`
      <div class="select-screen endorse-screen">
        ${this.behind(backgroundArt('glassoffice'))}
        ${this.pageHead('Endorsements', `${got} of ${list.length} skills endorsed. None of them were asked for.`)}
        <ul class="endorse">${list
          .map((e) =>
            e.earned
              ? `<li class="got"><span class="face${e.by.look.kind ? ` ${e.by.look.kind}` : ''}">${face(e.by)}</span><span class="txt"><b>${esc(e.skill)}</b><span class="by">Endorsed by ${esc(e.by.name)}</span><span class="note">${esc(e.note)}</span></span></li>`
              : `<li class="pending"><span class="face lock" aria-hidden="true">🔒</span><span class="txt"><b>Pending endorsement</b><span class="note">${esc(e.hint)}</span></span></li>`,
          )
          .join('')}</ul>
      </div>`);
  }

  /**
   * Hunch's memory: what it thinks it knows about the player, saved after each case. `recaps` names the season
   * recaps that can be watched again from here; picking one resolves with "recap:" and its place in the list.
   */
  async memory(items: { text: string; when: string; true?: boolean }[], recaps: string[] = []): Promise<string> {
    const FORGET = ['Memory cleared. Hunch will remember that you asked.', 'Cleared again. Hunch has saved a memory: "Ada likes clearing memories."', 'Hunch could not find the button. It has remembered where it looked.', 'Memory is now empty. (It is not. Hunch is being supportive.)'];
    let forgot = 0;
    const again = recaps.map((t, i) => `<button type="button" data-go="recap:${i}" class="recap">✨ ${esc(t)}</button>`).join('');
    return this.screenWith(`
      <div class="select-screen memory-screen">
        ${this.behind(backgroundArt('mldesk'))}
        ${this.pageHead('What Hunch remembers about you', 'Memory updated. Hunch can make mistakes about you, too.', true)}
        ${again ? `<div class="recaps">${again}</div>` : ''}
        <ul class="memories">${items.map((m) => `<li class="${m.true ? 'true' : ''}"><span class="txt">${esc(m.text)}</span><small>${esc(m.when)}${m.true ? ' · checked ✓' : ''}</small></li>`).join('')}</ul>
        <p class="forget-msg" role="status" aria-live="polite"></p>
        <div class="row"><button type="button" class="back forget">🗑️ Forget everything</button></div>
      </div>`, (root) => {
      root.querySelector('.forget')?.addEventListener('click', () => {
        play('static');
        root.querySelector('.forget-msg')!.textContent = FORGET[forgot++ % FORGET.length]!;
      });
    });
  }

  /**
   * A season's recap: its year in review, one card at a time, each with the player's own number and what the
   * presenter makes of it. The last card asks who gets the credit: a model switcher over written-out shares (the
   * journey's control; switching is free), and a rerun that stamps the honest split across the card. Skip goes
   * straight to that card. `done` names the button that closes it.
   */
  async unwrapped(show: RecapShow, who: Character, done = 'Done ✓') {
    this.setGoal(null);
    const pages = show.cards.length + 1;
    const face = (pose: Pose) => {
      const a = artFor(who, pose);
      return a ? `<img src="${a.still}" alt="">` : portraitSVG(who.look, pose);
    };
    const card = (n: number, body: string, line: string, pose: Pose, kind = '') => `
      <div class="uw${kind}" data-card="${kind === ' credit' ? 'credit' : n % 5}">
        <div class="card">
          <div class="top"><span class="brand">${esc(show.title)}</span><span class="page">${n} / ${pages}</span></div>
          ${body}
          <div class="talk"><div class="face">${face(pose)}</div><div class="say"><b>${esc(who.name)}</b><p aria-live="polite">${esc(line)}</p></div></div>
        </div>
        <p class="fine">${esc(show.fine)}</p>
        <div class="menu">${
          n === pages
            ? `<button type="button" data-go="done" class="primary">${esc(done)}</button>`
            : '<button type="button" data-go="skip" class="skip">Skip</button><button type="button" data-go="next" class="primary" data-autofocus>Next ▸</button>'
        }</div>
      </div>`;
    for (let i = 0; i < show.cards.length; i++) {
      const c = show.cards[i]!;
      play(i ? 'select' : 'open');
      const list = c.list ? `<ol class="top3">${c.list.map((t) => `<li>${esc(t)}</li>`).join('')}</ol>` : '';
      const body = `<h2>${esc(c.big)}</h2>${c.sub ? `<p class="sub">${esc(c.sub)}</p>` : ''}${list}`;
      // The first card is the title itself (it may break its line where it likes): it does not also wear it as a label.
      if ((await this.screenWith(card(i + 1, body, c.line, c.pose, c.big.replace(/\s+/g, ' ') === show.title ? ' cover' : ''))) === 'skip') break;
    }
    const k = show.credit;
    const first = k.models[0]!;
    play('select');
    const body = `<h2>${esc(k.big)}</h2>
      <div class="models"></div>
      <div class="result"><ul class="split"></ul><div class="stamp" hidden>${esc(k.rerun.stamp)}</div></div>
      <p class="note" role="status"></p>
      <button type="button" class="rerun" aria-pressed="false" data-autofocus>${esc(k.rerun.label)}</button>`;
    await this.screenWith(card(pages, body, first.line, first.pose ?? 'normal', ' credit'), (root) => {
      const q = <T extends HTMLElement>(sel: string) => root.querySelector<T>(sel)!;
      const rerun = q<HTMLButtonElement>('.rerun');
      // The way out sits where Next was on the cards before: a tap meant for Next does not close the last card unread.
      // Focus starts on the rerun, so Enter pressed once too often lands on the punchline and not on the way out.
      const shown = performance.now();
      q('[data-go=done]').addEventListener('click', (e) => {
        if (e.detail > 0 && performance.now() - shown < 600) e.stopPropagation();
      });
      // One split at a time: a model's, or the rerun's (then no model is the chosen one, and the stamp says why).
      const draw = (label: string, shares: [string, number][], line: string, pose: Pose | undefined, model: string | null) => {
        q('.split').innerHTML = shares.map(([name, pct]) => `<li><span class="who">${esc(name)}</span><span class="bar" aria-hidden="true"><i style="width:${pct}%"></i></span><b>${pct}%</b></li>`).join('');
        q('.note').textContent = `${label}: ${shares.map(([name, pct]) => `${pct}% to ${name}`).join(', ')}.`;
        q('.say p').textContent = line;
        q('.face').innerHTML = face(pose ?? 'normal');
        for (const b of root.querySelectorAll<HTMLElement>('.models .seg button')) {
          b.setAttribute('aria-checked', String(b.dataset.opt === model));
          b.classList.toggle('on', b.dataset.opt === model);
        }
        q('.stamp').hidden = model !== null;
        rerun.setAttribute('aria-pressed', String(model === null));
      };
      q('.models').appendChild(
        recutControl({ id: 'model', label: 'Credit model', options: k.models }, first.id, (opt) => {
          const m = k.models.find((x) => x.id === opt)!;
          play('tick');
          draw(m.label, m.shares, m.line, m.pose, m.id);
        }),
      );
      rerun.addEventListener('click', () => {
        play('stamp');
        draw(k.rerun.stamp, k.rerun.shares, k.rerun.line, k.rerun.pose, null);
      });
      draw(first.label, first.shares, first.line, first.pose, first.id);
    });
  }

  /**
   * The Monday Slide Review: a deck of slides, one at a time. The player taps the part that misleads, or says the slide
   * is fine, and sees at once what was wrong with it. There is no clock. Resolves with the marks, one per slide, or null
   * when the player left before the end.
   */
  async slideReview(cards: ReviewSlide[], people: Record<string, Character>, name: string): Promise<boolean[] | null> {
    const marks: boolean[] = [];
    const row = (at: number) => `<div class="marks" role="img" aria-label="Slide ${at + 1} of ${cards.length}. ${marks.filter(Boolean).length} right so far.">${cards.map((_, i) => `<i class="${i < marks.length ? (marks[i] ? 'yes' : 'no') : i === at ? 'now' : ''}">${i < marks.length ? (marks[i] ? '✓' : '✗') : i + 1}</i>`).join('')}</div>`;
    const face = (who: string, pose: Pose) => {
      const c = people[who]!;
      const a = artFor(c, pose);
      return `<div class="face">${a ? `<img src="${a.still}" alt="">` : portraitSVG(c.look, pose)}</div>`;
    };
    // On a wide screen the presenter stands beside their slide, in the meeting room.
    const room = this.behind(backgroundArt('prosecution'));
    const stands = (who: string, pose: Pose) => {
      const a = artFor(people[who]!, pose);
      return a ? `<img class="stands" src="${a.still}" alt="">` : '';
    };
    for (const [i, c] of cards.entries()) {
      const parts = slideParts(c.slide);
      const who = people[c.who]!;
      let picked: string | null = null;
      play(i ? 'page' : 'open');
      const go = await this.screenWith(`
        <div class="review">
          ${room}${stands(c.who, 'happy')}
          <div class="top"><span class="kicker">${esc(name)}</span>${row(i)}</div>
          <div class="by">${face(c.who, 'happy')}<p><b>${esc(who.name)}</b> ${esc(c.line)}</p></div>
          <div class="slide"><div class="frame">${slideSVG(c.slide)}${parts.map((p) => `<button type="button" class="part" data-part="${esc(p.id)}" aria-pressed="false" aria-label="${esc(p.label)}" style="left:${p.box[0]}%;top:${p.box[1]}%;width:${p.box[2]}%;height:${p.box[3]}%"></button>`).join('')}</div></div>
          <p class="status" role="status">Tap the part that misleads, or let the slide stand.</p>
          <div class="menu"><button type="button" data-go="fine">This slide is fine</button><button type="button" data-go="object" class="primary" disabled>Object ▶</button></div>
          <button type="button" data-go="leave" class="leave">Leave the meeting</button>
        </div>`, (root) => {
        const status = root.querySelector('.status')!;
        const object = root.querySelector<HTMLButtonElement>('[data-go=object]')!;
        root.querySelector('.frame')!.addEventListener('click', (e) => {
          const b = (e.target as HTMLElement).closest<HTMLElement>('.part');
          if (!b) return;
          for (const p of root.querySelectorAll('.part')) {
            p.classList.toggle('on', p === b);
            p.setAttribute('aria-pressed', String(p === b));
          }
          picked = b.dataset.part!;
          play('tick');
          status.textContent = parts.find((p) => p.id === picked)!.label;
          object.disabled = false;
        });
      });
      if (go === 'leave') return null;
      const said = go === 'fine' ? null : picked;
      const right = said === null ? !c.answer.length : c.answer.includes(said);
      marks.push(right);
      play(right ? (c.answer.length ? 'stamp' : 'lead') : 'bounce');
      const missed = right ? '' : c.answer.length ? (said === null ? 'You let it stand.' : 'Not that part.') : 'You objected to an honest slide.';
      const box = c.answer.length && !c.fixed ? parts.find((p) => p.id === c.answer[0])!.box : null;
      const on = await this.screenWith(`
        <div class="review ${right ? 'right' : 'missed'}">
          ${room}${stands(c.who, c.answer.length ? 'sweat' : 'smug')}
          <div class="top"><span class="kicker">${c.fixed ? 'The same data, drawn honestly' : c.answer.length ? 'The part that misleads' : 'An honest slide'}</span>${row(i + 1)}</div>
          <div class="by">${face(c.who, c.answer.length ? 'sweat' : 'smug')}<p><b>${right ? 'Sustained!' : 'Overruled.'}</b> ${esc(missed)}</p></div>
          <div class="slide"><div class="frame">${slideSVG(c.fixed ?? c.slide)}${box ? `<span class="found" style="left:${box[0]}%;top:${box[1]}%;width:${box[2]}%;height:${box[3]}%"></span>` : ''}</div></div>
          <p class="stampit">${esc(c.stamp)}</p>
          <p class="status why" role="status">${esc(c.why)}</p>
          <div class="menu"><button type="button" data-go="next" class="primary" data-autofocus>${i + 1 < cards.length ? 'Next slide ▶' : 'See the result ▶'}</button></div>
        </div>`);
      if (on !== 'next') return null;
    }
    return marks;
  }

  /** The end of a deck: the score, what somebody makes of it, and a result to copy that gives no slide away. */
  async reviewResult(r: { name: string; marks: boolean[]; best: number; note: string; who: Character; text: string; copy: string }): Promise<string> {
    const score = r.marks.filter(Boolean).length;
    setMusic('verdict');
    play(score === r.marks.length ? 'perfect' : 'verdict');
    if (score >= 8) window.setTimeout(() => play('applause'), 500);
    const a = artFor(r.who, score >= 5 ? 'happy' : 'smug');
    const go = await this.screenWith(`
      <div class="review end">
        ${this.behind(backgroundArt('judge'))}${a ? `<img class="stands" src="${a.still}" alt="">` : ''}
        <span class="kicker">${esc(r.name)}</span>
        <h1 tabindex="-1">${score}<small>/${r.marks.length}</small></h1>
        <div class="marks" role="img" aria-label="${score} of ${r.marks.length} right">${r.marks.map((m) => `<i class="${m ? 'yes' : 'no'}">${m ? '✓' : '✗'}</i>`).join('')}</div>
        <div class="by"><div class="face">${a ? `<img src="${a.still}" alt="">` : portraitSVG(r.who.look, 'happy')}</div><p><b>${esc(r.who.name)}</b> ${esc(r.text)}</p></div>
        <p class="status">Best score: ${r.best} of ${r.marks.length}. ${esc(r.note)}</p>
        <div class="menu"><button type="button" data-go="again" class="primary" data-autofocus>Another deck</button><button type="button" class="copy">Copy my result</button><button type="button" data-go="back">Back to the cases</button></div>
        ${score >= 8 ? `<div class="confetti" aria-hidden="true">${confetti(28)}</div>` : ''}
      </div>`, (root) => {
      const copy = root.querySelector<HTMLButtonElement>('.copy')!;
      copy.addEventListener('click', () => {
        void (navigator.clipboard?.writeText(r.copy) ?? Promise.reject(new Error('no clipboard'))).then(
          () => (copy.textContent = 'Copied ✓'),
          () => (copy.textContent = 'Could not copy'),
        );
      });
    });
    setMusic('title');
    return go;
  }

  /** After a catch: the name of the trick, and the same chart drawn honestly. */
  slideReveal(crime: string, slide: Slide, note: string | null, redrawn: boolean): Promise<void> {
    this.checkQuit();
    document.getElementById('puzzle')?.remove();
    const ov = document.createElement('div');
    ov.id = 'puzzle';
    ov.className = 'reveal';
    ov.setAttribute('role', 'group');
    ov.setAttribute('aria-label', `Caught: ${crime}`);
    play('stamp');
    ov.innerHTML = `<div class="q"><span class="kicker">${redrawn ? 'The same data, drawn honestly' : 'Caught'}</span><p>${esc(note ?? '')}</p></div>
      <div class="slide"><div class="frame">${slideSVG(slide)}<span class="stamp">${esc(crime)}</span></div><ul class="sr-only">${slide.x.map((x, i) => `<li>${esc(x)}: ${slide.y[i]}${esc(slide.unit ?? '')}</li>`).join('')}</ul></div>
      <div class="foot"><span class="status" role="status" aria-live="polite">Chart crime: ${esc(crime)}.</span><button type="button" class="go">Continue ▶</button></div>`;
    this.stagePuzzle(ov);
    ov.querySelector<HTMLElement>('.go')?.focus({ preventScroll: true });
    return new Promise<void>((resolve, reject) => {
      const close = () => {
        this.clearPuzzle(ov);
      };
      this.rejectCurrent = (e) => {
        close();
        reject(e);
      };
      ov.querySelector('.go')!.addEventListener('click', () => {
        close();
        resolve();
      });
    });
  }

  /** One turn of an investigation: show the place, wait for the player to examine, talk, move or leave. */
  investigate(s: {
    place: string;
    pins: { id: string; label: string; x: number; y: number; done: boolean }[];
    talks: { id: string; label: string; done: boolean }[];
    moves: { id: string; name: string }[];
    leads: { label: string; done: boolean }[];
    leave: string | null;
    looked: [number, number];
  }): Promise<{ kind: 'examine' | 'talk' | 'move' | 'leave'; id: string }> {
    this.checkQuit();
    this.portrait.innerHTML = '';
    this.shown = null;
    this.setGoal(null);
    this.clearAsides();
    document.getElementById('invest')?.remove();
    const ov = document.createElement('div');
    ov.id = 'invest';
    ov.setAttribute('role', 'group');
    ov.setAttribute('aria-label', `Investigation: ${s.place}`);
    ov.innerHTML = `
      <div class="pins">${s.pins.map((p, i) => `<button type="button" class="pin${p.done ? ' done' : ''}" data-kind="examine" data-id="${esc(p.id)}" style="left:${p.x}%;top:${p.y}%"><i aria-hidden="true">${i + 1}</i><span><span class="sr-only">Examine: </span>${esc(p.label)}${p.done ? '<span class="sr-only"> (already examined)</span>' : ''}</span></button>`).join('')}</div>
      <div class="panel">
        <div class="where"><b>${esc(s.place)}</b><span>${s.leads.filter((l) => l.done).length} of ${s.leads.length} leads · ${s.looked[0] === s.looked[1] ? 'everything examined ✓' : `${s.looked[0]} of ${s.looked[1]} examined`}</span></div>
        <ul class="leads" aria-label="Leads">${s.leads.map((l) => `<li class="${l.done ? 'done' : ''}">${esc(l.label)}<span class="sr-only">${l.done ? ' (settled)' : ' (open)'}</span></li>`).join('')}</ul>
        <div class="acts">
          ${s.talks.map((t) => `<button type="button" class="talk${t.done ? ' done' : ''}" data-kind="talk" data-id="${esc(t.id)}">💬 ${esc(t.label)}</button>`).join('')}
          ${s.moves.map((m) => `<button type="button" class="move" data-kind="move" data-id="${esc(m.id)}">🚪 ${esc(m.name)}</button>`).join('')}
          ${s.leave ? `<button type="button" class="leave" data-kind="leave" data-id="leave">${esc(s.leave)} ▶</button>` : ''}
        </div>
      </div>`;
    this.stagePuzzle(ov);
    ov.querySelector<HTMLElement>('button:not(.done)')?.focus({ preventScroll: true });
    // Pin x/y are percentages of the background picture, which is cropped to cover the
    // stage. Map them through the same crop, and keep any that fall off-screen at the edge.
    // On a tall, narrow screen the crop would hide half the room, so the whole picture is shown
    // under the HUD instead (#scene.whole) and every pin sits on its prop.
    const place = () => {
      // The panel and the pins are drawn larger in a big window: their own sizes are measured before that.
      const { ui } = fit();
      const st = el('#stage').getBoundingClientRect();
      const img = this.bg.querySelector<HTMLImageElement>('img.bg-art');
      // A room with no picture yet is a drawing: it is shown whole the same way.
      const drawn = img ? null : this.bg.querySelector<SVGSVGElement>('svg');
      const whole = st.width / st.height < 1.1;
      this.scene.classList.toggle('whole', whole);
      const [bw, bh, anchor] = img?.naturalWidth ? [img.naturalWidth, img.naturalHeight, 0.5] : img ? [1536, 864, 0.5] : [1000, 600, 1];
      const k = whole ? st.width / bw : Math.max(st.width / bw, st.height / bh);
      const ox = (st.width - bw * k) / 2;
      // A whole room sits in the middle of the space between the HUD and the panel.
      const room = st.height - ov.querySelector<HTMLElement>('.panel')!.offsetHeight * ui - 16 - WHOLE_TOP;
      const oy = whole ? WHOLE_TOP + Math.max(0, (room - bh * k) / 2) : (st.height - bh * k) * anchor;
      if (img) img.style.objectPosition = whole ? `50% ${oy}px` : '';
      if (drawn) {
        drawn.setAttribute('preserveAspectRatio', whole ? 'xMidYMin meet' : 'xMidYMax slice');
        drawn.style.top = whole ? `${oy}px` : '';
      }
      const floor = st.height - ov.querySelector<HTMLElement>('.panel')!.offsetHeight * ui - 34 * ui;
      const placed: { x: number; y: number; w: number; pin: HTMLElement }[] = [];
      ov.querySelectorAll<HTMLElement>('.pin').forEach((pin, i) => {
        const p = s.pins[i]!;
        const half = (pin.offsetWidth * ui) / 2 + 6;
        placed.push({ pin, w: half * 2, x: Math.min(Math.max(ox + (p.x / 100) * bw * k, half), st.width - half), y: Math.min(Math.max(oy + (p.y / 100) * bh * k, 76 * ui), floor) });
      });
      // Pins pushed to the same edge of a narrow screen can land on top of each other: nudge the lower one down.
      placed.sort((a, b) => a.y - b.y);
      placed.forEach((a, i) => {
        for (const b of placed.slice(0, i)) if (Math.abs(a.x - b.x) < (a.w + b.w) / 2 && a.y - b.y < 38 * ui) a.y = Math.min(b.y + 38 * ui, floor);
        a.pin.style.left = `${a.x / ui}px`;
        a.pin.style.top = `${a.y / ui}px`;
      });
    };
    place();
    const bgImg = this.bg.querySelector('img.bg-art');
    bgImg?.addEventListener('load', place, { once: true });
    window.addEventListener('resize', place);
    return new Promise((resolve, reject) => {
      const close = () => {
        window.removeEventListener('resize', place);
        bgImg?.removeEventListener('load', place);
        this.scene.classList.remove('whole');
        const img = this.bg.querySelector<HTMLImageElement>('img.bg-art');
        if (img) img.style.objectPosition = '';
        const drawn = this.bg.querySelector<SVGSVGElement>(':scope > svg');
        if (drawn) {
          drawn.setAttribute('preserveAspectRatio', 'xMidYMax slice');
          drawn.style.top = '';
        }
        this.clearPuzzle(ov);
      };
      this.rejectCurrent = (e) => {
        close();
        reject(e);
      };
      ov.addEventListener('click', (e) => {
        const b = (e.target as HTMLElement).closest<HTMLElement>('button[data-kind]');
        if (!b) return;
        e.stopPropagation();
        play(b.dataset.kind === 'examine' ? 'pin' : b.dataset.kind === 'move' ? 'move' : b.dataset.kind === 'leave' ? 'confirm' : 'select');
        close();
        this.setGoal(null);
        resolve({ kind: b.dataset.kind as 'examine' | 'talk' | 'move' | 'leave', id: b.dataset.id! });
      });
    });
  }

  /**
   * Replays a statement in slow motion. If `word` is in it, the witness gives
   * themselves away on that word: the portrait changes and the word is marked.
   */
  async watch(who: Character, text: string, word?: string) {
    this.checkQuit();
    this.setName(who, '  ·  slow motion');
    this.text.className = 'testimony';
    this.box.classList.remove('waiting');
    const at = word ? text.toLowerCase().indexOf(word.toLowerCase()) : -1;
    let caught = false;
    for (let i = 0; i <= text.length; i = i < text.length ? nextCut(text, i) : i + 1) {
      if (caught) this.text.innerHTML = `${esc(text.slice(0, at))}<mark>${esc(text.slice(at, at + word!.length))}</mark>${esc(text.slice(at + word!.length, i))}<span class="ahead">${esc(text.slice(i))}</span>`;
      else this.text.innerHTML = `${esc(text.slice(0, i))}<span class="ahead">${esc(text.slice(i))}</span>`;
      if (at >= 0 && i >= at + word!.length && !caught) {
        caught = true;
        // The tell has its own pose when the art exists; otherwise the witness just sweats.
        const tell = 'tell' as Pose;
        play('tell');
        // The exact picture, never a fall back to the normal pose: that would leave the witness looking calm.
        this.show(who, exactPose(who.art ?? who.id, tell) ? tell : 'sweat', 'witness');
        this.doFlash();
        this.text.innerHTML = `${esc(text.slice(0, at))}<mark>${esc(text.slice(at, at + word!.length))}</mark><span class="ahead">${esc(text.slice(at + word!.length))}</span>`;
        await this.wait(1100);
      }
      await this.wait(55);
    }
    if (caught) this.text.innerHTML = `${esc(text.slice(0, at))}<mark>${esc(text.slice(at, at + word!.length))}</mark>${esc(text.slice(at + word!.length))}`;
    await this.wait(500);
  }

  /** Calendar blocks over the witness: `done` of them already declined. Null clears them. */
  setLocks(labels: string[] | null, done: number, style: 'calendar' | 'whys' = 'calendar') {
    let box = document.getElementById('locks');
    if (!labels) return void box?.remove();
    if (!box) {
      box = document.createElement('div');
      box.id = 'locks';
      el('#scene').appendChild(box);
    }
    box.className = style;
    box.innerHTML = labels
      .map((l, i) => {
        const cls = `block${i < done ? ' declined' : ''}${i === done ? ' next' : ''}`;
        // A Five Whys rung only shows its answer once it has been given.
        if (style === 'whys') return `<div class="${cls}"><b>${i < done ? 'Because' : `Why #${i + 1}`}</b><span>${i < done ? esc(l) : '?'}</span></div>`;
        return `<div class="${cls}"><b>${i < done ? 'Declined' : 'Busy'}</b><span>${esc(l)}</span></div>`;
      })
      .join('');
  }

  setGoal(text: string | null) {
    this.goal.hidden = !text;
    this.goal.textContent = text ?? '';
    // On a phone the tip at the start of a case sits over the goal, however many lines the goal takes.
    el('#stage').style.setProperty('--goal-h', `${text ? this.goal.offsetHeight + 8 : 0}px`);
  }

  setCredibility(n: number, max: number) {
    this.drainBattery(n, max);
    // On the last bar, a heartbeat under everything.
    setHeartbeat(this.inGame && n === 1 && max > 1);
    this.cred.innerHTML = '';
    this.cred.setAttribute('aria-label', `${n} of ${max}`);
    for (let i = 0; i < max; i++) {
      const seg = document.createElement('span');
      if (i < n) seg.className = 'on';
      this.cred.appendChild(seg);
    }
  }

  /** For the engine: a sound with no picture of its own (evidence gained, a lead settled). */
  sfx(cue: Cue) {
    play(cue);
    if (cue === 'gameover') this.buzz([200, 100, 200]);
  }

  async hurt(amount = 1) {
    play('hurt');
    this.buzz(120);
    this.showToast(`−${amount} Credibility`);
    this.doFlash('red');
    this.shake();
    await this.wait(500);
  }

  private showToast(text: string) {
    this.toast.textContent = text;
    this.toast.classList.remove('show');
    void this.toast.offsetWidth;
    this.toast.classList.add('show');
  }

  private shake() {
    document.body.classList.remove('shake');
    void document.body.offsetWidth;
    document.body.classList.add('shake');
  }

  /** Who someone is, for their intro card: the person's key (one per person, across costumes), title and one line. */
  private intros: ((id: string) => { key: string; line: string } | null) | null = null;

  setIntros(lookup: (id: string) => { key: string; line: string } | null) {
    this.intros = lookup;
  }

  /**
   * The first time anyone ever speaks, a card slides in with their face, name, title and one line about them.
   * Once per person for the whole save (a costume counts as the same person). It never blocks anything.
   */
  private introduce(who: Character) {
    const info = this.intros?.(who.id);
    if (!info || !this.inGame || this.store.gagSeen(`intro:${info.key}`)) return;
    this.store.markGag(`intro:${info.key}`);
    document.querySelector('#stage > .intro-card')?.remove();
    const a = artFor(who, 'normal');
    const card = document.createElement('div');
    card.className = `intro-card${who.look.kind ? ` ${who.look.kind}` : ''}`;
    card.setAttribute('role', 'note');
    card.style.setProperty('--who', who.color);
    card.innerHTML = `<span class="face" aria-hidden="true">${a ? `<img src="${a.still}" alt="">` : portraitSVG(who.look, 'normal')}</span><span class="txt"><b>${esc(who.name)}</b><span class="ti">${esc(who.title)}</span><span class="ln">${esc(info.line)}</span></span>`;
    card.dataset.who = who.id;
    card.dataset.since = String(performance.now());
    el('#stage').appendChild(card);
    window.setTimeout(() => card.remove(), 5200);
  }

  /** Somebody else is speaking now: a card about the last person goes, once there has been time to read it. */
  private leaveIntro(who: Character | null) {
    const card = document.querySelector<HTMLElement>('#stage > .intro-card:not(.leaving)');
    if (!card || card.dataset.who === who?.id) return;
    card.classList.add('leaving');
    window.setTimeout(() => {
      card.classList.add('out');
      window.setTimeout(() => card.remove(), 300);
    }, Math.max(0, 1800 - (performance.now() - Number(card.dataset.since))));
  }

  /** The right evidence is on the desk, and nobody has said a word yet: the camera closes in and the room goes quiet. */
  async tension(who: Character, finale = false) {
    this.checkQuit();
    if (this.skipping) return;
    this.setSpot('witness');
    if (this.shown?.id !== who.id) this.show(who, 'normal', 'witness');
    play('tension');
    this.scene.classList.add('tense');
    // The case that closes a season holds its breath longer.
    const ms = finale ? 1600 : 950;
    this.camera.move(finale ? 1.15 : 1, ms / 1000);
    if (finale) window.setTimeout(() => this.scene.classList.contains('tense') && play('tension'), 700);
    try {
      await this.wait(ms);
    } finally {
      this.scene.classList.remove('tense');
    }
  }

  /** The sentence that has just been proved false, over the desk, about to come apart. */
  private lie(text: string, stamp: string | undefined, finale: boolean) {
    document.querySelector('#stage > .lie')?.remove();
    const box = document.createElement('div');
    box.className = `lie lie-${this.season}${finale ? ' finale' : ''}`;
    // It was read out as testimony a moment ago.
    box.setAttribute('aria-hidden', 'true');
    // Each half is the whole sentence with the other half cut away, so the two fit together until they part.
    const half = `<p>${esc(text)}</p>`;
    box.innerHTML = `<div class="half a">${half}</div><div class="half b">${half}</div>${finale ? `<div class="half c">${half}</div><div class="half d">${half}</div>` : ''}${stamp ? `<b class="stamp">${esc(stamp)}</b>` : ''}`;
    el('#stage').appendChild(box);
    window.setTimeout(() => box.remove(), finale ? 2600 : 1900);
  }

  /** A lie breaks, in its season's way (`breaks.ts`): the light, the camera, the sound, the sentence, and the witness reeling. */
  async breakdown(who: Character, text = '', finale = false) {
    this.checkQuit();
    // A witness's own picture of falling apart, if it exists. Never a wearer's: a costume would lose its costume.
    this.show(who, exactPose(who.art ?? who.id, 'broken') ? 'broken' : 'shock', 'witness');
    const how = BREAKS[this.season];
    if (finale && !this.skipping) play('breakFinale');
    play(how.sound);
    if (this.store.settings.shake) this.camera[how.camera]();
    if (text && !this.skipping) this.lie(text, how.stamp, finale);
    // How long it lasts follows the witness's cry. The light and the sway are timed to it (`--brk`).
    const cry = this.skipping ? null : cryFor(callVoice(who));
    const lasts = (long: number) => Math.min(Math.max(finale ? 1700 : 900, long * 1000), finale ? 1900 : 1500);
    this.scene.style.setProperty('--brk', `${this.skipping ? 300 : 220 + lasts(0)}ms`);
    // The room's own cut and the witness's fade-in are over. Left on, they would play again when this one is taken off.
    this.scene.classList.remove('pan-l', 'pan-r', 'fade', ...[...this.scene.classList].filter((c) => c.startsWith('brk')));
    this.portrait.classList.remove('enter', 'jolt');
    void this.scene.offsetWidth;
    this.scene.classList.add('brk', `brk-${this.season}`, ...(finale ? ['brk-finale'] : []));
    this.buzz([60, 40, 60, 40, 180]);
    this.speedlines.classList.remove('show');
    void this.speedlines.offsetWidth;
    if (how.flash || finale) this.speedlines.classList.add('show');
    if (how.flash) this.doFlash('white');
    this.portrait.classList.remove('breakdown');
    void this.portrait.offsetWidth;
    this.portrait.classList.add('breakdown');
    // The gallery first, then the witness, over the crash. The next reaction waits its turn after this one.
    if (!this.skipping) play('gasp');
    this.sinceReaction = 0;
    try {
      if (this.skipping) await this.wait(300);
      else {
        await this.wait(220);
        const long = cry ? playVoice(cry, LEVELS.cry, 0.5) : 0;
        await this.wait(lasts(long || 0));
        play('uproar');
      }
    } finally {
      this.portrait.classList.remove('breakdown');
      this.speedlines.classList.remove('show');
      this.scene.classList.remove('brk', `brk-${this.season}`, 'brk-finale');
      document.querySelector('#stage > .lie')?.classList.add('gone');
    }
  }

  /** Presented evidence lands on the desk with a thud, or bounces off it. */
  async slam(ev: Evidence, ok: boolean) {
    this.checkQuit();
    document.querySelector('#stage > .slam')?.remove();
    const card = document.createElement('div');
    card.className = `slam ${ok ? 'ok' : 'no'}`;
    card.setAttribute('aria-hidden', 'true');
    const pic = propArt(ev.pic ?? ev.id);
    card.innerHTML = `${pic ? `<img src="${pic}" alt="">` : `<span class="ic">${esc(ev.icon)}</span>`}<b>${esc(ev.name)}</b>`;
    el('#stage').appendChild(card);
    window.setTimeout(() => play(ok ? 'slam' : 'bounce'), 170);
    await this.wait(this.skipping ? 200 : ok ? 520 : 650);
    window.setTimeout(() => card.remove(), ok ? 1900 : 300);
  }

  private doFlash(kind: 'white' | 'red' = 'white') {
    this.flash.className = '';
    void this.flash.offsetWidth;
    this.flash.className = `go ${kind}`;
  }

  react(emojis: string[], by?: string[]): Promise<void> | void {
    // In Slack, reactions land on the newest message as chips, grouped by emoji, with who added them.
    const msg = this.spot === 'slack' ? el('#slack .msgs').lastElementChild?.querySelector('.rx') : null;
    if (msg) {
      emojis.forEach((e, i) => {
        setTimeout(() => {
          play('pop');
          let chip = [...msg.children].find((c) => (c as HTMLElement).dataset.e === e) as HTMLElement | undefined;
          if (!chip) {
            chip = document.createElement('span');
            chip.className = 'chip';
            chip.dataset.e = e;
            chip.innerHTML = '<b></b><i></i>';
            chip.querySelector('b')!.textContent = e;
            msg.appendChild(chip);
          }
          const names = chip.querySelector('i')!;
          const who = by?.[i];
          const n = Number(chip.dataset.n ?? 0) + 1;
          chip.dataset.n = String(n);
          if (who) names.textContent = names.textContent ? `${names.textContent}, ${who}` : who;
          else names.textContent = n > 1 ? String(n) : '';
          chip.classList.remove('pop');
          void chip.offsetWidth;
          chip.classList.add('pop');
        }, i * 160);
      });
      // Long enough to read who reacted before the scene moves on.
      return this.wait(emojis.length * 160 + 1100);
    }
    emojis.forEach((e, i) => {
      setTimeout(() => {
        play('pop');
        const s = document.createElement('span');
        s.className = 'reaction';
        s.textContent = e;
        this.gallery.appendChild(s);
        setTimeout(() => s.remove(), 2600);
      }, i * 140);
    });
  }

  /** The big callout: speed lines, a spiky bubble, a flash, then a cut to the shouter pointing. */
  async shout(who: Character, text: string, spot: Spot, cutin = true) {
    this.checkQuit();
    if (cutin) this.cutIn(who);
    // The character's own voice if there is a clip for this line, else the sting.
    const voiced = playVoice(shoutKey(who, text));
    play(voiced === false ? 'shout' : 'impact');
    this.buzz([40, 30, 70]);
    const word = el('#shout .word');
    word.textContent = text;
    this.shoutEl.style.setProperty('--who', who.color);
    this.shoutEl.classList.toggle('long', text.length > 12);
    for (const e of [this.shoutEl, this.speedlines]) {
      e.classList.remove('show');
      void e.offsetWidth;
      e.classList.add('show');
    }
    this.doFlash();
    this.shake();
    this.log.push({ who, name: who.name, text: text, cls: 'shout' });
    // A long line holds the bubble until it has been said. Skipping keeps it short.
    await this.wait(this.skipping ? 550 : Math.min(Math.max(1050, (voiced || 0) * 1000 + 150), 2600));
    this.shoutEl.classList.remove('show');
    this.speedlines.classList.remove('show');
    this.shouted = performance.now();
    this.show(who, 'point', spot);
    // A Press is asked many times in a testimony, so it stays quick.
    if (cutin) this.gesture(who, 'shout', 'point', spot);
    await this.wait(350);
  }

  /** A diagonal strip across the screen with the shouter's face in it, behind the callout. */
  private cutIn(who: Character) {
    document.querySelector('#stage > .cutin')?.remove();
    const a = artFor(who, 'point') ?? artFor(who, 'normal');
    const strip = document.createElement('div');
    strip.className = `cutin${who.look.kind ? ` ${who.look.kind}` : ''}`;
    strip.setAttribute('aria-hidden', 'true');
    strip.style.setProperty('--who', who.color);
    strip.innerHTML = `<span class="band"><span class="face">${a ? `<img src="${a.still}" alt="">` : portraitSVG(who.look, 'point')}</span></span>`;
    el('#stage').appendChild(strip);
    window.setTimeout(() => strip.remove(), 1300);
  }

  /** Sliding banner for "Cross-Examination". */
  async banner(title: string, sub: string) {
    this.checkQuit();
    this.bannerEl.hidden = false;
    play(title === 'Cross-Examination' ? 'cross' : 'testimony');
    el('#banner b').textContent = title;
    el('#banner span').textContent = sub;
    this.bannerEl.classList.remove('show');
    void this.bannerEl.offsetWidth;
    this.bannerEl.classList.add('show');
    await this.wait(this.skipping ? 600 : 1700);
    this.bannerEl.hidden = true;
  }

  // ================================================================ leaving a case

  /** Return to the title screen. The engine's pending wait rejects with Quit. */
  requestQuit() {
    this.closeSheet();
    this.modal.hidden = true;
    this.quitRequested = true;
    const r = this.rejectCurrent;
    this.rejectCurrent = null;
    r?.(new Quit());
    for (const stop of this.waits) stop();
    this.waits.clear();
  }

  /** A pause inside an animation or a line. Quitting ends it with Quit, so nothing keeps drawing behind the title. */
  private wait(ms: number): Promise<void> {
    if (this.quitRequested) return Promise.reject(new Quit());
    return new Promise((resolve, reject) => {
      const stop = () => {
        clearTimeout(t);
        reject(new Quit());
      };
      const t = setTimeout(() => {
        this.waits.delete(stop);
        resolve();
      }, ms);
      this.waits.add(stop);
    });
  }

  private checkQuit() {
    if (this.quitRequested) throw new Quit();
  }

  /** Clears everything a case leaves on screen. */
  private resetUI() {
    setHeartbeat(false);
    setMusic(null);
    setAmbience(null);
    this.setIdle(null, null);
    this.box.querySelector('.idle-aside')?.remove();
    this.quitRequested = false;
    this.rejectCurrent = null;
    this.advanceHandler = null;
    this.finishTyping = null;
    this.actionHandler = null;
    this.presentHandler = null;
    this.controls.hidden = true;
    this.modal.hidden = true;
    this.bannerEl.hidden = true;
    this.box.classList.remove('acting', 'waiting');
    this.setDisclaimer(null);
    this.stopGesture();
    this.portrait.classList.remove('talking', 'breakdown');
    this.scene.classList.remove('tense');
    this.shoutEl.classList.remove('show');
    this.speedlines.classList.remove('show');
    this.gallery.innerHTML = '';
    this.setGoal(null);
    // Nothing from the last case is left behind: a season card can open over the stage before the next case begins.
    this.setSkip(false);
    this.text.textContent = '';
    this.nameplate.hidden = true;
    document.querySelectorAll('#stage > .intro-card, #stage > .cutin, #stage > .slam, #stage > .case-tip, #app > .season-card').forEach((n) => n.remove());
  }

  // ================================================================ text

  async say(who: Character | null, text: string, pose: Pose = 'normal', spot?: Spot, error?: string) {
    this.checkQuit();
    this.lines++;
    const before = this.shown;
    if (who && spot) this.show(who, pose, spot);
    if (who) this.introduce(who);
    this.leaveIntro(who);
    this.setName(who);
    if (error) {
      // A failed AI request: no typing, no voice. Just the grey chip and the red line.
      this.store.markRead(lineKey(who?.id ?? '', text));
      this.text.className = 'failed';
      this.text.innerHTML = `<span class="fail-chip"><i aria-hidden="true"></i>${esc(error)}</span><span class="fail-msg">${esc(text)}</span>`;
      play('static');
      this.log.push({ who, name: who?.name ?? '', text: `[${error}] ${text}`, cls: 'failed' });
      if (this.skipping) this.setSkip(false);
      await this.waitAdvance();
      return;
    }
    const key = lineKey(who?.id ?? '', text);
    const read = this.store.isRead(key);
    this.store.markRead(key);
    // Skipping stops at the first line the player has not read yet.
    if (this.skipping && !read) this.setSkip(false, 'Skip stopped: a line you have not read.');
    if (this.skipping) {
      await this.type(text, this.textClass(who, text), false, null, true);
      this.log.push({ who, name: who?.name ?? '', text, cls: this.textClass(who, text) });
      await this.wait(90);
      this.checkQuit();
      return;
    }
    for (const cue of cuesInText(text)) play(cue);
    // A ruling from the bench knocks the gavel: "Order!", "Overruled", "Sustained", said from the judge's seat.
    // Whoever has a gesture for it is seen doing it, and the knock comes with the blow.
    const seat = spot ?? who?.spot;
    if (who && seat === 'judge' && /^(Order|Overruled|Sustained)\b/.test(text)) {
      if (!this.gesture(who, 'ruling', pose, seat)) play('gavel');
    } else if (who && seat && (before?.id !== who.id || before.pose !== pose)) this.gesture(who, 'mood', pose, seat);
    const speech = await this.sayAloud(who, text, spot);
    if (!speech) this.reactAloud(who, text, pose, spot);
    await this.type(text, this.textClass(who, text), !!who, voiceOf(who), false, speech?.seconds);
    this.log.push({ who, name: who?.name ?? '', text, cls: this.textClass(who, text) });
    // Skip switched on while this line was typing: it goes too, like a line already waiting.
    if (this.skipping) {
      this.hush();
      await this.wait(90);
      this.checkQuit();
      return;
    }
    try {
      await this.waitAdvance();
    } finally {
      this.hush();
    }
  }

  /** The line being said aloud, and when it will be over. */
  private speech: (Speech & { until: number }) | null = null;

  /** Says a line that has a recording of its own (`src/data/spoken.ts`). Nobody is heard in Slack. */
  private async sayAloud(who: Character | null, text: string, spot?: Spot): Promise<Speech | null> {
    this.hush();
    if (!who || (spot ?? this.spot) === 'slack') return null;
    const key = spokenKey(heard(callVoice(who)), text);
    if (!canSpeak(key)) return null;
    return this.voice(await speak(key, SIDE[spot ?? this.spot ?? 'witness'] ?? 0));
  }

  private voice(s: Speech | null): Speech | null {
    this.hush();
    // The player may have left while the clip was on its way.
    if (s && this.quitRequested) s.stop();
    else if (s) this.speech = { ...s, until: performance.now() + s.seconds * 1000 };
    return s;
  }

  /** The player has moved on: whoever is speaking stops, and their mouth closes. */
  private hush() {
    if (!this.speech) return;
    this.speech.stop();
    this.speech = null;
    this.portrait.classList.remove('talking');
  }

  /** A small note while the cases are still on their way, for a player quicker than their connection. */
  setLoading(on: boolean) {
    document.body.classList.toggle('loading', on);
  }

  private sinceReaction = 0;
  private lastFace = '';
  /** The line at which each sound was last made, counted in lines said. */
  private lastSaid = new Map<string, number>();
  private linesSaid = 0;
  /** A short spoken reaction at the start of a line, when somebody's face changes, and Skyler's rulings (`src/data/reactions.ts`). */
  private reactAloud(who: Character | null, text: string, pose: Pose, spot?: Spot) {
    this.sinceReaction++;
    this.linesSaid++;
    if (!who) return;
    const face = `${who.id}/${pose}`;
    const changed = face !== this.lastFace;
    this.lastFace = face;
    // Nobody is heard in Slack.
    if ((spot ?? this.spot) === 'slack') return;
    const r = reactionFor(callVoice(who), pose, text);
    if (!r || (!r.ruling && (!changed || this.sinceReaction <= REACTION_GAP || this.linesSaid - (this.lastSaid.get(r.key) ?? -REACTION_REST) < REACTION_REST))) return;
    if (playVoice(r.key, r.ruling ? LEVELS.ruling : LEVELS.reaction, r.ruling ? 0.4 : 0.25, SIDE[spot ?? this.spot ?? 'witness'] ?? 0) === false) return;
    this.sinceReaction = 0;
    this.lastSaid.set(r.key, this.linesSaid);
  }

  /** Skip mode on or off: the HUD button, or S. */
  toggleSkip() {
    if (!this.inGame) return;
    this.setSkip(!this.skipping, this.skipping ? 'Skip off.' : 'Skipping lines you have read. Press S or the button to stop.');
    // A line already on screen and waiting goes too. Never a statement or a question: those wait for the player.
    if (this.skipping && !this.actionHandler) this.advanceHandler?.();
  }

  private setSkip(on: boolean, toast?: string) {
    this.skipping = on;
    const b = el('#skip-btn');
    b.classList.toggle('on', on);
    b.setAttribute('aria-pressed', String(on));
    if (toast) this.showToast(toast);
  }

  /** A message posted in the Slack intro scene. */
  async slack(who: Character, text: string, channel: string) {
    play('slack');
    this.checkQuit();
    this.setSpot('slack');
    this.slackEl.querySelectorAll('.chan').forEach((c) => (c.textContent = channel));
    const row = document.createElement('div');
    row.className = 'msg';
    const av = artFor(who, 'normal');
    row.innerHTML = `<div class="av">${av ? `<img src="${av.still}" alt=""${who.filter ? ` style="filter: ${esc(who.filter)}"` : ''}>` : portraitSVG(who.look, 'normal')}</div><div><div class="who"><b></b> <span>9:02 AM</span></div><div class="body"></div><div class="rx" aria-live="polite"></div></div>`;
    (row.querySelector('b') as HTMLElement).textContent = who.name;
    (row.querySelector('.body') as HTMLElement).textContent = text;
    el('#slack .msgs').appendChild(row);
    await this.say(who, text);
  }

  /** Hunch has given Ada's laptop its battery in this case (`Case.rescue`): the laptop shows the charge, and Hunch looks dim. */
  private rescued = false;
  setRescued(on: boolean) {
    this.rescued = on;
    if (this.lastCred) this.drainBattery(this.lastCred[0], this.lastCred[1]);
    this.battery?.classList.toggle('boosted', on);
    if (this.shown?.id === 'hunch' || this.shown?.id.startsWith('hunch_')) this.portrait.classList.toggle('lowbatt', on);
  }
  private lastCred: [number, number] | null = null;

  /** The season of the case being played, for Hunch's small print. */
  private season: keyof typeof DISCLAIMERS = 'A';
  private disclaimerN = 0;
  setSeason(season: keyof typeof DISCLAIMERS) {
    this.season = season;
  }

  /** Grey small print under the box while any Hunch (in Slack, in the app, on the stand...) is talking. */
  private setDisclaimer(who: Character | null) {
    const d = el('#disclaimer');
    const on = !!who && (who.id === 'hunch' || who.id.startsWith('hunch_'));
    d.hidden = !on;
    this.box.classList.toggle('disclaimed', on);
    if (!on) return;
    const lines = this.rescued ? ['Hunch is at 4% battery and can make mistakes.', 'Hunch is running on 4%. Hunch says it is fine.'] : DISCLAIMERS[this.season];
    d.textContent = lines[this.disclaimerN++ % lines.length]!;
  }

  private setName(who: Character | null, suffix = '') {
    this.setDisclaimer(who);
    if (!who) {
      this.nameplate.hidden = true;
      return;
    }
    this.nameplate.hidden = false;
    this.nameplate.textContent = who.name + suffix;
    this.nameplate.style.setProperty('--who', who.color);
  }

  private textClass(who: Character | null, text: string) {
    if (!who) return 'narration';
    return text.startsWith('(') ? 'thought' : '';
  }

  private type(text: string, cls: string, talking: boolean, voice: Voice | null = null, instant = false, said = 0): Promise<void> {
    this.text.className = cls;
    this.text.textContent = '';
    this.box.classList.remove('waiting');
    const speed = this.store.settings.textSpeed;
    // A line that is said aloud is typed as it is said, unless the player likes their text faster than that.
    const paced = said && (speed === 'slow' || speed === 'normal') ? Math.min(70, Math.max(14, (said * 940) / [...text].reduce((n, _, i) => n + breath(text, i), 0))) : 0;
    const ms = instant ? 0 : paced || SPEED_MS[speed];
    if (talking && cls !== 'thought') this.portrait.classList.add('talking');
    return new Promise((resolve, reject) => {
      let i = 0;
      let done = false;
      let timer = 0;
      const finish = () => {
        if (done) return;
        done = true;
        clearTimeout(timer);
        // Shouted words keep their look once the line is out, however it got there.
        this.text.replaceChildren(...(cls === 'testimony' ? [text] : pieces(text).map((p) => (p.loud ? Object.assign(document.createElement('em'), { className: 'loud said', textContent: p.text }) : p.text))));
        // All of the words are out. Whoever is still saying them goes on moving their mouth.
        const left = this.speech ? this.speech.until - performance.now() : 0;
        const now = this.speech;
        if (left > 80 && talking && cls !== 'thought') {
          this.portrait.classList.add('talking');
          window.setTimeout(() => this.speech === now && this.portrait.classList.remove('talking'), left);
        } else this.portrait.classList.remove('talking');
        this.advanceHandler = null;
        this.finishTyping = null;
        this.rejectCurrent = null;
        resolve();
      };
      this.rejectCurrent = (e) => {
        done = true;
        clearTimeout(timer);
        this.portrait.classList.remove('talking');
        reject(e);
      };
      this.finishTyping = finish;
      this.advanceHandler = finish;
      if (ms === 0) return finish();
      // The whole line is laid out from the start, with the part still to come unseen, so a word never begins at
      // the end of one row and jumps to the next.
      const parts = (cls === 'testimony' ? [{ text, loud: false }] : pieces(text)).map((p) => {
        const box = document.createElement(p.loud ? 'em' : 'span');
        const said = document.createTextNode('');
        const ahead = document.createElement('span');
        ahead.className = 'ahead';
        ahead.textContent = p.text;
        box.append(said, ahead);
        return { ...p, box, said, ahead };
      });
      this.text.replaceChildren(...parts.map((p) => p.box));
      let at = 0; // the piece being said, and where it starts
      let from = 0;
      const mouth = this.portrait.classList.contains('talking');
      const step = () => {
        i = Math.min(nextCut(text, i), text.length);
        while (i > from + parts[at]!.text.length) {
          const p = parts[at]!;
          p.said.data = p.text;
          p.ahead.textContent = '';
          from += p.text.length;
          at++;
        }
        const p = parts[at]!;
        if (p.loud && !p.said.data) p.box.className = 'loud';
        p.said.data = p.text.slice(0, i - from);
        p.ahead.textContent = p.text.slice(i - from);
        if (voice && !said && /[\p{L}\p{N}]/u.test(text[i - 1] ?? '')) blip(voice, p.loud);
        if (i >= text.length) return finish();
        const rest = breath(text, i);
        // The mouth closes while the speaker takes a breath.
        if (mouth) this.portrait.classList.toggle('talking', rest < 5);
        timer = window.setTimeout(step, ms * rest);
      };
      timer = window.setTimeout(step, ms);
    });
  }

  private waitAdvance(): Promise<void> {
    this.box.classList.add('waiting');
    return new Promise((resolve, reject) => {
      this.rejectCurrent = reject;
      this.advanceHandler = () => {
        this.advanceHandler = null;
        this.rejectCurrent = null;
        this.box.classList.remove('waiting');
        resolve();
      };
      this.autoAdvance(this.advanceHandler);
    });
  }

  /**
   * Auto-play: moves a waiting line on once there has been time to read it. The clock stands still while the player
   * looks at anything else (the drive, a sheet, another tab), and a line that somebody moved on by hand is left alone.
   * It only ever starts from `waitAdvance`, so a statement or a question always waits for the player.
   */
  private autoAdvance(line: () => void) {
    if (!this.store.settings.auto) return;
    let left = Math.max(readingTime(this.text.textContent ?? '', this.store.settings.auto), this.speech ? this.speech.until - performance.now() + 450 : 0);
    let last = performance.now();
    const tick = () => {
      const speed = this.store.settings.auto;
      if (!speed || this.advanceHandler !== line) return;
      const now = performance.now();
      // A long gap is a tab that was asleep, not time spent reading.
      if (!document.hidden && this.modal.hidden && this.sheet.hidden && this.screen.hidden && !el('#app').inert) left -= Math.min(now - last, 250);
      last = now;
      if (left <= 0) line();
      else window.setTimeout(tick, 100);
    };
    window.setTimeout(tick, 100);
  }

  /** Auto-play on or off: A, the Menu, or the AUTO tag on the box. */
  toggleAuto() {
    this.setAuto(this.store.settings.auto ? undefined : 'normal');
    this.showToast(this.store.settings.auto ? 'Auto-play on. Lines move on by themselves. Press A or tap AUTO to stop.' : 'Auto-play off.');
  }

  private setAuto(auto: AutoSpeed | undefined) {
    this.store.setSettings({ auto });
    el('#auto').hidden = !auto;
    // A line that is already waiting goes along with the change.
    if (auto && this.advanceHandler && this.box.classList.contains('waiting')) this.autoAdvance(this.advanceHandler);
  }

  // ================================================================ player actions

  /** Shows the action row and waits for one action. Buttons work while text is still typing. */
  private awaitAction<T extends CrossAction>(text: string, cls: string, mode: 'cross' | 'present', onClickBox: () => void): Promise<T> {
    this.controls.hidden = false;
    this.controls.dataset.mode = mode;
    const small = this.controls.querySelector('.act.present small');
    if (small) small.textContent = mode === 'present' ? 'Show the evidence that answers it · E' : 'Show evidence that disproves it · E';
    this.box.classList.add('acting');
    return new Promise((resolve, reject) => {
      let resolved = false;
      this.actionHandler = (a) => {
        this.finishTyping?.();
        resolved = true;
        this.actionHandler = null;
        this.advanceHandler = null;
        this.presentHandler = null;
        this.rejectCurrent = null;
        this.controls.hidden = true;
        this.box.classList.remove('acting');
        this.controls.querySelector('[data-act=next]')?.classList.remove('ready');
        this.defineWord = null;
        resolve(a as T);
      };
      this.type(text, cls, true, voiceOf(this.speaking)).then(() => {
        if (resolved) return;
        // Once the statement is fully on screen, the way on lights up, and a word that can be defined is underlined.
        if (mode === 'cross') this.controls.querySelector('[data-act=next]')?.classList.add('ready');
        if (mode === 'cross' && this.defineWord) this.underline(this.defineWord);
        this.advanceHandler = onClickBox;
        // The last action hid the button that had focus, so it fell back to the page. A keyboard player starts on
        // the button Enter stands for anyway (Next on a statement, Present on a question), not 15 Tabs away.
        const a = document.activeElement;
        if (this.keys && (!a || a === document.body) && this.modal.hidden && this.sheet.hidden) {
          this.controls.querySelector<HTMLElement>(mode === 'cross' ? '[data-act=next]' : '[data-act=present]')?.focus({ preventScroll: true });
        }
        this.rejectCurrent = reject;
      }, reject);
    });
  }

  /**
   * One statement under cross-examination. Below it, one numbered dot per statement: the current one has a
   * green ring, and a statement you have pressed fills in gold, the colour of the Press button.
   */
  statement(witness: Character, text: string, index: number, total: number, pressed: Set<number>, define?: string): Promise<CrossAction> {
    this.defineWord = define ?? null;
    if (this.quitRequested) return Promise.reject(new Quit());
    this.show(witness, 'normal', 'witness');
    this.introduce(witness);
    this.speaking = witness;
    this.setName(witness, `  ·  Statement ${index + 1} of ${total}${pressed.has(index) ? '  ·  Pressed' : ''}`);
    this.challenge = text;
    this.log.push({ who: witness, name: witness.name, text, cls: 'testimony' });
    this.dots.innerHTML = '';
    for (let i = 0; i < total; i++) {
      const d = document.createElement('button');
      d.type = 'button';
      d.dataset.goto = String(i);
      d.className = 'dot' + (i === index ? ' cur' : '') + (pressed.has(i) ? ' pressed' : '');
      d.textContent = String(i + 1);
      const label = `Statement ${i + 1}${pressed.has(i) ? ' (pressed)' : ''}`;
      d.setAttribute('aria-label', label);
      d.title = label;
      this.dots.appendChild(d);
    }
    // The way on: "Next", or back round to the first statement after the last one (the testimony loops).
    const next = this.controls.querySelector<HTMLButtonElement>('[data-act=next]')!;
    const last = index === total - 1;
    next.textContent = last ? '↺ Statement 1' : 'Next ▶';
    next.setAttribute('aria-label', last ? 'Back to the first statement' : 'Next statement');
    next.classList.toggle('loop', last);
    this.controls.querySelector<HTMLButtonElement>('[data-act=prev]')!.disabled = index === 0;
    // The more of this testimony has been pressed, the closer the camera sits.
    this.camera.move(0.35 + 0.35 * (pressed.size / Math.max(total, 1)), 4);
    this.jolt(this.portrait);
    this.armIdle();
    return this.awaitAction(text, 'testimony', 'cross', () => this.actionHandler?.({ kind: 'next' }));
  }

  /** The witness's line for a player who sits on a statement (see `src/data/idle.ts`), said once per testimony. */
  private idle: { who: Character; line: string } | null = null;
  private idleTimer = 0;

  setIdle(who: Character | null, line: string | null) {
    this.idle = who && line ? { who, line } : null;
    clearTimeout(this.idleTimer);
  }

  private armIdle() {
    clearTimeout(this.idleTimer);
    if (this.idle) this.idleTimer = window.setTimeout(() => this.showIdle(), 30000);
  }

  private showIdle() {
    const i = this.idle;
    if (!i) return;
    // Only while a statement is waiting for the player, with nothing open over it.
    if (this.controls.hidden || this.controls.dataset.mode !== 'cross' || !this.modal.hidden || !this.sheet.hidden || !this.screen.hidden) return this.armIdle();
    this.idle = null;
    this.box.querySelector('.idle-aside')?.remove();
    const b = document.createElement('div');
    b.className = 'idle-aside';
    b.setAttribute('role', 'status');
    b.innerHTML = `<b style="--who:${i.who.color}">${esc(i.who.name)}</b> ${esc(i.line)}`;
    this.box.appendChild(b);
    this.log.push({ who: i.who, name: i.who.name, text: i.line, cls: 'aside' });
    play('pop');
    window.setTimeout(() => b.remove(), 7000);
  }

  /** The word in the statement on screen that the witness can be made to define (Define). */
  private defineWord: string | null = null;

  /** Turns the first `word` in the text box into a button that asks the witness to define it. */
  private underline(word: string) {
    const walker = document.createTreeWalker(this.text, NodeFilter.SHOW_TEXT);
    for (let n = walker.nextNode(); n; n = walker.nextNode()) {
      const t = n.textContent ?? '';
      const at = t.toLowerCase().indexOf(word.toLowerCase());
      if (at < 0) continue;
      const b = document.createElement('button');
      b.type = 'button';
      b.className = 'define-word';
      b.textContent = t.slice(at, at + word.length);
      b.title = `Define "${word}" (D)`;
      b.setAttribute('aria-label', `Ask the witness to define "${word}"`);
      b.addEventListener('click', (e) => {
        e.stopPropagation();
        this.act('define');
      });
      const rest = (n as Text).splitText(at);
      rest.textContent = t.slice(at + word.length);
      rest.parentNode!.insertBefore(b, rest);
      return;
    }
  }

  /** The answers already tried at the question about to be asked. The Evidence Drive marks them. */
  setTried(keys: string[]) {
    this.triedHere = new Set(keys);
  }

  /** A "show me the evidence" moment outside a cross-examination. */
  choose(asker: Character, prompt: string, spot: Spot): Promise<ChooseAction> {
    if (this.quitRequested) return Promise.reject(new Quit());
    this.show(asker, 'think', spot);
    this.speaking = asker;
    this.setName(asker);
    this.challenge = prompt;
    this.log.push({ who: asker, name: asker.name, text: prompt, cls: 'prompt' });
    return this.awaitAction<ChooseAction>(prompt, 'prompt', 'present', () => this.act('present'));
  }

  private act(act: string) {
    if (!this.actionHandler) return;
    if (act === 'present') {
      play('open');
      this.presentHandler = (p) => this.actionHandler?.({ kind: 'present', ...p });
      this.openDrive();
    } else if (this.controls.dataset.mode === 'present' && act !== 'hint') {
      return;
    } else if (act === 'define') {
      if (!this.defineWord) return;
      play('press');
      this.actionHandler({ kind: 'define' });
    } else if (act === 'prev' && this.controls.querySelector<HTMLButtonElement>('[data-act=prev]')?.disabled) {
      // The left arrow key obeys the greyed-out button: there is nothing before the first statement.
      return;
    } else if (act === 'next' || act === 'prev' || act === 'press' || act === 'watch' || act === 'hint') {
      play(act === 'press' ? 'press' : act === 'watch' ? 'watch' : act === 'hint' ? 'select' : 'nav');
      this.actionHandler({ kind: act });
    }
  }

  // ================================================================ evidence drive

  setEvidence(items: Evidence[]) {
    this.evidence = items;
    for (const ev of items) if (ev.chart && !this.views.has(ev.id)) this.views.set(ev.id, defaultView(ev.chart));
    this.updateDriveBadge();
  }

  get seenIds(): string[] {
    return [...this.seen];
  }

  resetEvidence(seen: string[] = []) {
    this.seen = new Set(seen);
    this.views.clear();
    this.selected = null;
  }

  private updateDriveBadge() {
    const unseen = this.evidence.filter((e) => !this.seen.has(e.id)).length;
    this.driveBtn.classList.toggle('has-new', unseen > 0);
    this.driveBtn.dataset.count = String(unseen);
  }

  private openDrive() {
    if (!this.inGame) return;
    // Skipping stops while the player reads, so the case does not move on behind the drive.
    if (this.skipping) this.setSkip(false);
    const presenting = !!this.presentHandler;
    if (this.modal.hidden) this.driveFrom = this.focused();
    this.modal.hidden = false;
    this.modal.classList.toggle('presenting', presenting);
    this.hint.textContent = presenting ? `Presenting against: “${this.challenge}”` : 'Browse freely. Charts and tables can be re-cut. To use evidence, choose Present during testimony.';
    this.presentBtn.hidden = !presenting;
    if (this.modal.classList.contains('reading')) this.read(false);
    this.list.innerHTML = '';
    this.tabs.querySelectorAll('button').forEach((b) => b.classList.toggle('on', b.dataset.tab === this.driveTab));
    (this.tabs.querySelector('[data-tab=people]') as HTMLElement).textContent = `People (${this.met.size})`;
    if (this.driveTab === 'people') return this.renderPeople();
    // When everything is new, a tag on every line says nothing.
    const fresh = this.evidence.some((e) => this.seen.has(e.id));
    for (const ev of this.evidence) {
      const li = document.createElement('li');
      li.dataset.id = ev.id;
      li.innerHTML = `<button type="button"><span class="icon"></span><span class="nm"></span><span class="sm"></span></button>`;
      const thumb = propArt(ev.pic ?? ev.id);
      const icon = li.querySelector('.icon') as HTMLElement;
      if (thumb) icon.innerHTML = `<img src="${thumb}" alt="" loading="lazy">`;
      else if (ev.card) icon.textContent = ev.icon;
      else icon.innerHTML = paperIcon(paperOf(ev));
      const nm = li.querySelector('.nm') as HTMLElement;
      nm.textContent = ev.name;
      if (ev.chart) nm.insertAdjacentHTML('beforeend', `<span class="tag chart">${ev.chart.table ? 'TABLE' : 'CHART'}</span>`);
      if (ev.generated && this.store.gagSeen('generated')) {
        li.classList.add('generated');
        nm.insertAdjacentHTML('beforeend', '<span class="tag gen">AI-GENERATED · NO SOURCE</span>');
      }
      if (fresh && !this.seen.has(ev.id)) nm.insertAdjacentHTML('beforeend', '<span class="tag new">NEW</span>');
      if (presenting) {
        // Marked so nobody pays twice for the same miss. A chart can still be right with another cut.
        const cuts = [...this.triedHere].filter((k) => k.startsWith(`${ev.id}?`)).length;
        if (this.triedHere.has(ev.id)) {
          li.classList.add('tried');
          nm.insertAdjacentHTML('beforeend', '<span class="tag tried">TRIED HERE</span>');
        } else if (cuts) nm.insertAdjacentHTML('beforeend', `<span class="tag tried">${cuts} ${cuts === 1 ? 'CUT' : 'CUTS'} TRIED</span>`);
      }
      (li.querySelector('.sm') as HTMLElement).textContent = ev.summary;
      li.querySelector('button')!.addEventListener('click', () => {
        this.select(ev.id);
        this.read(true);
      });
      this.list.appendChild(li);
    }
    for (const ev of this.evidence) this.seen.add(ev.id);
    this.updateDriveBadge();
    this.select(this.selected && this.evidence.some((e) => e.id === this.selected) ? this.selected : this.evidence[0]?.id ?? null);
    this.syncInert();
    this.list.querySelector<HTMLElement>('li.sel button')?.focus();
  }

  /**
   * On a phone the drive shows its list or one item, each with the whole panel to itself: `reading` is the item.
   * A wide screen shows both side by side and has no use for the class.
   */
  private read(on: boolean) {
    this.modal.classList.toggle('reading', on);
    el('#modal .to-list span').textContent = this.driveTab === 'people' ? 'Everyone' : 'All evidence';
    const items = [...this.list.querySelectorAll('li')];
    el('#modal .turn .at').textContent = `${items.findIndex((li) => li.classList.contains('sel')) + 1}/${items.length}`;
    if (!matchMedia(NARROW_DRIVE).matches) return;
    const body = el('#modal .body');
    body.scrollTop = 0;
    // An item has nothing in it to focus, so the box that scrolls takes focus itself, for the arrow keys.
    for (const [k, v] of [['tabindex', '0'], ['role', 'region'], ['aria-label', 'Evidence']] as const) on ? body.setAttribute(k, v) : body.removeAttribute(k);
    if (on) {
      // The name of the item, so a screen reader says what has opened.
      const name = this.detail.querySelector<HTMLElement>('h3');
      name?.setAttribute('tabindex', '-1');
      name?.focus({ preventScroll: true });
    } else this.list.querySelector<HTMLElement>('li.sel button')?.focus();
  }

  /** While the drive, a sheet, a full screen or a season's scene is open, nothing behind it can be reached with the keyboard. */
  private syncInert() {
    const covered = !this.modal.hidden || !this.sheet.hidden || !this.screen.hidden || !!document.querySelector('#app > .film:not(.out)');
    for (const id of ['#stage', '#box']) el(id).inert = covered;
    // Settings can open over the title screen.
    this.screen.inert = !this.sheet.hidden;
  }

  /** The People tab: profiles of everyone met so far. For reading, not presenting. */
  private renderPeople() {
    this.presentBtn.hidden = true;
    const face = (c: Character) => artFor(c, 'normal')?.still;
    const pick = (c: Character) => {
      this.list.querySelectorAll('li').forEach((li) => li.classList.toggle('sel', li.dataset.id === c.id));
      const src = face(c);
      this.detail.innerHTML = `<div class="profile">${src ? `<span class="face" style="background-image:url('${src}');filter:${c.filter ?? 'none'}"></span>` : ''}<div><h3>${esc(c.name)}</h3><p class="role">${esc(c.title)}</p><p class="doc">${esc(BIOS[c.id] ?? 'No profile yet. Still in discovery.')}</p></div></div>`;
    };
    const people = [...this.met.values()];
    for (const c of people) {
      const li = document.createElement('li');
      li.dataset.id = c.id;
      const src = face(c);
      li.innerHTML = `<button type="button"><span class="icon">${src ? `<span class="face" style="background-image:url('${src}');filter:${c.filter ?? 'none'}"></span>` : '👤'}</span><span class="nm">${esc(c.name)}</span><span class="sm">${esc(c.title)}</span></button>`;
      li.querySelector('button')!.addEventListener('click', () => {
        pick(c);
        this.read(true);
      });
      this.list.appendChild(li);
    }
    if (people[0]) pick(people[0]);
    else this.detail.innerHTML = '<p class="doc">Nobody yet.</p>';
  }

  private select(id: string | null) {
    this.selected = id;
    this.list.querySelectorAll('li').forEach((li) => li.classList.toggle('sel', li.dataset.id === id));
    // Keyboard focus follows the selection, so Enter always acts on the item that looks selected.
    if (this.list.contains(document.activeElement)) this.list.querySelector<HTMLElement>('li.sel button')?.focus();
    const ev = this.evidence.find((e) => e.id === id);
    this.detail.innerHTML = '';
    if (!ev) return;
    const h = document.createElement('h3');
    h.textContent = ev.name;
    this.detail.append(h);
    const pic = propArt(ev.pic ?? ev.id);
    if (pic) {
      const img = document.createElement('img');
      img.className = 'pic';
      img.src = pic;
      img.alt = '';
      this.detail.append(img);
    }
    if (ev.chart) this.renderChart(ev);
    if (ev.generated && this.store.gagSeen('generated')) this.detail.insertAdjacentHTML('beforeend', '<p class="gen-warn">⚠️ Generated by Hunch. This document has no source and was never written by anyone. It may still be right. That is not the same thing.</p>');
    if (ev.card) {
      // A role card from the party game: drawn as a playing card, the role in big letters.
      const card = document.createElement('div');
      card.className = 'rolecard';
      card.innerHTML = `<span class="corner" aria-hidden="true">🗝️</span><span class="role">${esc(ev.card.role)}</span><span class="by">played by ${esc(ev.card.player)}</span><p>${esc(ev.detail)}</p><span class="corner end" aria-hidden="true">🗝️</span>`;
      this.detail.append(card);
    } else {
      this.detail.insertAdjacentHTML('beforeend', paperHTML(paperOf(ev), ev.detail));
    }
    const tried = this.triedHere.has(answerKey({ evidence: ev.id, view: this.views.get(ev.id) }));
    this.presentBtn.textContent = (ev.chart ? (ev.chart.table ? 'Present this view' : 'Present this cut') : `Present ${ev.name}`) + (tried ? ' (tried here)' : '');
    this.presentBtn.classList.toggle('tried', tried);
  }

  /** The re-cut controls and the chart they drive. */
  private renderChart(ev: Evidence) {
    const spec = ev.chart!;
    const view = this.views.get(ev.id) ?? defaultView(spec);
    const wrap = document.createElement('div');
    wrap.className = 'recut';
    for (const c of spec.controls) {
      wrap.appendChild(
        recutControl(c, view[c.id], (opt) => {
          this.views.set(ev.id, { ...view, [c.id]: opt });
          this.select(ev.id);
          // The panel is rebuilt, so put focus back on the same option. Left on the page, the next Enter would present.
          this.detail.querySelector<HTMLElement>(`button[data-ctl="${CSS.escape(c.id)}"][data-opt="${CSS.escape(opt)}"]`)?.focus();
        }),
      );
    }
    const fig = document.createElement('div');
    fig.className = 'fig';
    fig.innerHTML = spec.table ? tableHTML(spec, view) : chartSVG(spec, view, this.detail.clientWidth < 460 ? 380 : 560);
    wrap.appendChild(fig);
    if (spec.table) edgeHint(fig, ev.name);
    if (spec.note) {
      const n = document.createElement('div');
      n.className = 'note';
      n.textContent = spec.note(view);
      wrap.appendChild(n);
    }
    this.detail.append(wrap);
  }

  private closeDrive() {
    this.driveTab = 'evidence';
    this.modal.hidden = true;
    if (this.actionHandler) this.presentHandler = null;
    this.syncInert();
    // Back to where the keyboard was: the Present button if it is showing, else whatever had focus (a puzzle's button).
    if (!this.controls.hidden) this.controls.querySelector<HTMLElement>('[data-act=present]')?.focus({ preventScroll: true });
    else this.refocus(this.driveFrom);
    this.driveFrom = null;
  }

  private driveFrom: HTMLElement | null = null;
  private sheetFrom: HTMLElement | null = null;
  /** What has focus now, to give it back when the thing opening over it closes. */
  private focused(): HTMLElement | null {
    const a = document.activeElement;
    return a instanceof HTMLElement && a !== document.body ? a : null;
  }
  /** Gives focus back, if that element is still on the page and showing. */
  private refocus(from: HTMLElement | null) {
    if (from?.isConnected && from.getClientRects().length && !from.closest('[inert]')) from.focus({ preventScroll: true });
  }

  // ================================================================ sheets: log and settings

  private openSheet(title: string, content: HTMLElement) {
    if (this.skipping) this.setSkip(false);
    el('#sheet h2').textContent = title;
    const c = el('#sheet .content');
    c.innerHTML = '';
    c.appendChild(content);
    if (this.sheet.hidden) this.sheetFrom = this.focused();
    this.sheet.hidden = false;
    this.syncInert();
    if (!this.sheet.contains(document.activeElement)) (content.querySelector<HTMLElement>('button') ?? el('#sheet .close')).focus();
  }

  private closeSheet() {
    this.sheet.hidden = true;
    this.syncInert();
    // Back to where the keyboard was: the statement's buttons, a puzzle, the HUD button that opened it.
    this.refocus(this.sheetFrom);
    this.sheetFrom = null;
  }

  /**
   * "Summarize with Hunch": a confident, slightly wrong AI summary of the meeting so far, built from the log.
   * It reads only the first 20 lines, and says so in the small print.
   */
  private hunchSummary(): string {
    const log = this.log.filter((l) => l.name !== 'Define');
    if (!log.length) return '<p>Nothing to summarize. Hunch has summarized it anyway: <b>productive</b>.</p>';
    const names = [...new Set(log.map((l) => l.name).filter(Boolean))];
    const duck = names.some((n) => /duck/i.test(n));
    const people = names.filter((n) => !/duck/i.test(n));
    const first = log.find((l) => l.cls === 'testimony');
    const shouts = log.filter((l) => l.cls === 'shout');
    const loudest = [...shouts.reduce((m, l) => m.set(l.name, (m.get(l.name) ?? 0) + 1), new Map<string, number>())].sort((a, b) => b[1] - a[1])[0];
    const failed = log.some((l) => l.cls === 'failed');
    const quote = (t: string) => (t.length > 110 ? `${t.slice(0, 107).trimEnd()}…` : t);
    const points = [
      first ? `<li>“${esc(quote(first.text))}” <i>Confirmed by the room.</i></li>` : '<li>Everyone shared context.</li>',
      loudest ? `<li>${esc(loudest[0])} raised ${loudest[1]} concern${loudest[1] === 1 ? '' : 's'}, loudly. Each was addressed.</li>` : '<li>No concerns were raised.</li>',
      failed ? '<li>One question returned 404. It has been marked as answered.</li>' : '<li>Next steps were discussed.</li>',
    ];
    return `<div class="hunch-summary">
      <h3>✨ Meeting summary <small>by Hunch</small></h3>
      <p><b>Attendees:</b> ${people.length} ${people.length === 1 ? 'person' : 'people'}${duck ? ' and a duck' : ''}.</p>
      <p><b>TL;DR:</b> Strong alignment. Everyone agreed with ${esc(first?.name ?? people[0] ?? 'the room')}.</p>
      <ul>${points.join('')}</ul>
      <p><b>Decisions:</b> none recorded. (Decisions were made.)</p>
      <p><b>Action items:</b> none.</p>
      <p><b>Sentiment:</b> positive (94%).</p>
      <p class="fine">Summary based on the first 20 of ${log.length} lines. Hunch can make mistakes about meetings, too.</p>
    </div>`;
  }

  openLog() {
    const wrap = document.createElement('div');
    wrap.className = 'log';
    const sum = document.createElement('button');
    sum.type = 'button';
    sum.className = 'summarize';
    sum.textContent = '✨ Summarize with Hunch';
    sum.addEventListener('click', () => {
      play('static');
      const box = document.createElement('div');
      box.innerHTML = this.hunchSummary();
      const summary = (box.firstElementChild ?? box) as HTMLElement;
      sum.remove();
      wrap.prepend(summary);
      wrap.scrollTop = 0;
      // The button that had focus is gone: focus goes to the summary, so it is read out and the keys still scroll the log.
      summary.tabIndex = -1;
      summary.focus({ preventScroll: true });
    });
    if (!this.log.length) wrap.insertAdjacentHTML('beforeend', '<p class="empty">Nothing said yet.</p>');
    let last = '';
    let run = 0;
    for (const l of this.log.slice(-150)) {
      const row = document.createElement('div');
      // One face and one name for what somebody says in a row, and again after every five lines of it.
      const more = !!l.name && l.name === last && ++run % 5 > 0;
      if (l.name !== last) run = 0;
      last = l.name;
      row.className = `line ${l.cls}${more ? ' more' : ''}`;
      const a = l.who && !more ? artFor(l.who, 'normal') : null;
      if (l.who) row.style.setProperty('--who', onNavy(l.who.color));
      row.innerHTML = `${a ? `<i class="av${l.who!.look.kind ? ` ${l.who!.look.kind}` : ''}" aria-hidden="true"><img src="${a.still}" alt="" loading="lazy"></i>` : ''}<b></b><span></span>`;
      (row.querySelector('b') as HTMLElement).textContent = l.name;
      (row.querySelector('span') as HTMLElement).textContent = l.text;
      wrap.appendChild(row);
    }
    // The button stands over the lines, not among them, so it never covers one.
    const sheet = document.createElement('div');
    sheet.className = 'log-sheet';
    sheet.append(sum, wrap);
    this.openSheet('Log', sheet);
    edgeHint(wrap, 'Dialogue log');
    wrap.scrollTop = wrap.scrollHeight;
  }

  /** The pause menu in a case; plain settings on the title screen. */
  openSettings() {
    const s = this.store.settings;
    const wrap = document.createElement('div');
    wrap.className = 'settings';
    let picked: SaveCopy | null = null;
    const speeds: TextSpeed[] = ['slow', 'normal', 'fast', 'instant'];
    wrap.innerHTML = `
      ${this.inGame ? '<button type="button" class="resume">Resume</button><button type="button" class="quit">Return to Title Screen</button><p class="small">Your progress is saved as you go. Continue picks up at this scene, or at the start of this testimony.</p>' : ''}
      <h3>Reading</h3>
      <div class="ctl"><span class="lab">Text speed</span><span class="seg">${speeds.map((v) => `<button type="button" data-speed="${v}" class="${s.textSpeed === v ? 'on' : ''}">${v[0]!.toUpperCase() + v.slice(1)}</button>`).join('')}</span></div>
      <div class="ctl"><span class="lab">Auto-play lines</span><span class="seg">${([['', 'Off'], ['slow', 'Slow'], ['normal', 'Normal'], ['fast', 'Fast']] as const).map(([v, l]) => `<button type="button" data-auto="${v}" class="${(s.auto ?? '') === v ? 'on' : ''}">${l}</button>`).join('')}</span></div>
      <div class="ctl"><span class="lab">Dialogue size</span><span class="seg">${(['normal', 'large', 'larger'] as const).map((v) => `<button type="button" data-size="${v}" class="${(s.textSize ?? 'normal') === v ? 'on' : ''}">${v[0]!.toUpperCase() + v.slice(1)}</button>`).join('')}</span></div>
      <div class="ctl"><span class="lab">Shake &amp; vibration</span><span class="seg"><button type="button" data-shake="1" class="${s.shake ? 'on' : ''}">On</button><button type="button" data-shake="0" class="${!s.shake ? 'on' : ''}">Off</button></span></div>
      <fieldset class="vols"><legend>Volume</legend>${([['all', 'Everything'], ['music', 'Music & room tone'], ['voices', 'Voices'], ['effects', 'Effects']] as const).map(([k, l]) => { const v = Math.round(levelsOf(s)[k] * 100); return `<label class="vol"><span class="lab">${esc(l)}</span><input type="range" data-vol="${k}" min="0" max="100" step="5" value="${v}" aria-valuetext="${volText(v)}"><output aria-hidden="true">${volText(v)}</output></label>`; }).join('')}</fieldset>
      <h3>The game</h3>
      <div class="ctl"><span class="lab">Case order</span><span class="seg"><button type="button" data-unlock="0" class="${!s.unlockAll ? 'on' : ''}">One at a time</button><button type="button" data-unlock="1" class="${s.unlockAll ? 'on' : ''}">All unlocked</button></span></div>
      <div class="ctl"><span class="lab">Difficulty</span><span class="seg"><button type="button" data-level="" class="${s.difficulty !== 'senior' ? 'on' : ''}">Standard</button><button type="button" data-level="senior" class="${s.difficulty === 'senior' ? 'on' : ''}">Senior analyst</button></span></div>
      <p class="fine saved">Senior analyst: three bars, hints cost one, two more items that prove nothing. It counts from the next case you start.</p>
      <h3>Your progress</h3>
      <p class="fine saved">Progress is saved in this browser only. A browser can clear it, and Safari may after seven days away. Save a copy to keep it, or to carry on somewhere else.</p>
      <div class="copies"><button type="button" class="save-copy">Save a copy</button><button type="button" class="load-copy">Load a copy</button></div>
      <input type="file" class="copy-file" accept=".json,application/json" hidden>
      <div class="copy-note" role="status"></div>
      ${this.inGame ? '' : '<div class="offline" hidden><p class="fine saved">Play without a connection, on a plane or a train.</p><div class="copies"></div><div class="copy-note" role="status"></div></div>'}
      <button type="button" class="erase">Erase all progress</button>
      <p class="fine">${NOT_AFFILIATED}</p>
      <p class="fine version">Version ${__APP_VERSION__}</p>`;
    wrap.addEventListener('click', (e) => {
      const b = (e.target as HTMLElement).closest('button');
      // The offline buttons do their own work and report on themselves: the sheet must not be drawn again under them.
      // (One that has just removed itself is no longer in the sheet at all.)
      if (!b || !wrap.contains(b) || b.closest('.offline')) return;
      if (b.classList.contains('resume')) return this.closeSheet();
      if (b.classList.contains('quit')) return this.requestQuit();
      if (b.classList.contains('save-copy')) {
        const day = new Date();
        const stamp = [day.getFullYear(), day.getMonth() + 1, day.getDate()].map((n) => String(n).padStart(2, '0')).join('-');
        this.download(new Blob([this.store.copy()], { type: 'application/json' }), `ada-query-save-${stamp}.json`);
        wrap.querySelector('.copy-note')!.textContent = 'Saved to your downloads. Load it in any browser, from this menu.';
        return;
      }
      if (b.classList.contains('load-copy')) return wrap.querySelector<HTMLInputElement>('.copy-file')!.click();
      if (b.classList.contains('use-copy')) {
        if (picked && this.store.restore(picked)) location.reload();
        else wrap.querySelector('.copy-note')!.textContent = 'This browser would not store it. Nothing has changed.';
        return;
      }
      if (b.classList.contains('erase')) {
        if (!b.dataset.armed) {
          b.dataset.armed = '1';
          b.textContent = 'Tap again to erase everything';
          return;
        }
        this.store.reset();
        if (this.inGame) this.requestQuit();
        else this.closeSheet();
        return;
      }
      if (b.dataset.speed) this.store.setSettings({ textSpeed: b.dataset.speed as TextSpeed });
      if (b.dataset.auto !== undefined) this.setAuto((b.dataset.auto || undefined) as AutoSpeed | undefined);
      if (b.dataset.shake) this.store.setSettings({ shake: b.dataset.shake === '1' });
      if (b.dataset.unlock) this.store.setSettings({ unlockAll: b.dataset.unlock === '1' });
      if (b.dataset.level !== undefined) this.store.setSettings({ difficulty: b.dataset.level === 'senior' ? 'senior' : undefined });
      if (b.dataset.size) this.store.setSettings({ textSize: b.dataset.size as 'normal' | 'large' | 'larger' });
      this.applySettings();
      this.openSettings();
      // The sheet was redrawn: put the keyboard back on the option that was just chosen.
      const key = (['speed', 'auto', 'size', 'shake', 'unlock', 'level'] as const).find((k) => b.dataset[k] !== undefined);
      if (key) this.sheet.querySelector<HTMLElement>(`[data-${key}="${b.dataset[key]}"]`)?.focus();
    });
    // The volumes change as they are dragged, so the sheet is not drawn again under the finger.
    wrap.querySelector('.vols')!.addEventListener('input', (e) => {
      const r = e.target as HTMLInputElement;
      const v = Number(r.value) / 100;
      const text = volText(Number(r.value));
      r.setAttribute('aria-valuetext', text);
      r.nextElementSibling!.textContent = text;
      this.store.setSettings({ all: { sound: v }, music: { musicLevel: v, music: v > 0 }, voices: { voicesLevel: v }, effects: { effectsLevel: v } }[r.dataset.vol as 'all' | 'music' | 'voices' | 'effects']);
      this.applySettings();
    });
    // Let go, and it plays something at the new level. (Music is heard as it is, if any is playing.)
    wrap.querySelector('.vols')!.addEventListener('change', (e) => {
      const kind = (e.target as HTMLInputElement).dataset.vol;
      if (kind === 'voices') playVoice('ada/hold-it');
      else if (kind !== 'music') play('gavel');
    });
    // A chosen file is read and described first. Nothing is replaced until the player says so.
    wrap.querySelector('.copy-file')!.addEventListener('change', async (e) => {
      const input = e.target as HTMLInputElement;
      const file = input.files?.[0];
      input.value = '';
      if (!file) return;
      const note = wrap.querySelector('.copy-note')!;
      picked = file.size < 5_000_000 ? readCopy(await file.text().catch(() => '')) : null;
      if (!picked) {
        note.textContent = 'That is not a saved copy of this game. Look for a file named ada-query-save.';
        return;
      }
      const cases = (n: number) => `${n} closed case${n === 1 ? '' : 's'}`;
      const when = picked.savedAt ? `, saved on ${new Date(picked.savedAt).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })}` : '';
      note.innerHTML = `<p></p><button type="button" class="use-copy">Replace my progress</button>`;
      note.querySelector('p')!.textContent = `This copy has ${cases(picked.closed)}${picked.studies ? ` and ${picked.studies} case stud${picked.studies === 1 ? 'y' : 'ies'}` : ''}${when}. It replaces the ${cases(this.store.mainCompleted)} in this browser.`;
      note.querySelector('button')!.focus();
    });
    this.openSheet(this.inGame ? 'Menu' : 'Settings', wrap);
    const off = wrap.querySelector<HTMLElement>('.offline');
    if (off) void this.offlineRow(off);
  }

  /** The offline part of Settings: save the whole game on this device, or install it. Hidden where neither can be done. */
  private async offlineRow(row: HTMLElement) {
    const state = await offlineState();
    const by = installBy();
    if (!state && !by) return;
    const buttons = row.querySelector('.copies')!;
    const note = row.querySelector<HTMLElement>('.copy-note')!;
    const button = (text: string, act: (b: HTMLButtonElement) => void) => {
      const b = document.createElement('button');
      b.type = 'button';
      b.textContent = text;
      b.addEventListener('click', () => act(b));
      buttons.appendChild(b);
    };
    const size = (n: number) => `${Math.max(1, Math.round(n / 1e6))} MB`;
    if (state?.whole) {
      note.textContent = 'The whole game is on this device.';
      button('Free the space', async (b) => {
        b.remove();
        await forgetAll();
        note.textContent = 'Removed. Your progress is still here.';
        // The button that had focus is gone: a keyboard player carries on from the message.
        note.tabIndex = -1;
        note.focus();
      });
    } else if (state) {
      button(`Save the game on this device (${size(state.left)})`, async (b) => {
        b.disabled = true;
        let shown = -1;
        const ok = await saveAll((share) => {
          const pc = Math.floor(share * 20) * 5;
          if (pc === shown) return;
          shown = pc;
          b.textContent = `Saving: ${pc}%`;
        });
        b.disabled = ok;
        b.textContent = ok ? 'Saved on this device' : 'Try again';
        note.textContent = ok ? 'The whole game now plays without a connection.' : 'Not everything arrived. Check your connection and the space on this device. What did arrive is kept.';
      });
    }
    if (by === 'ask') button('Install the game', async (b) => {
      b.remove();
      await askInstall();
    });
    if (by === 'share') note.insertAdjacentHTML('beforeend', '<p>To install it on this device, open the Share menu and choose Add to Home Screen.</p>');
    row.hidden = false;
  }

  /**
   * A phone held sideways gets a notice that asks for it upright: the layout is built for a 360×640 phone and a
   * laptop, and on a short, wide touch screen the text box covers the witness and pins end up under the panel.
   * "Play sideways anyway" puts it away until the page is loaded again. A laptop is never asked, however small
   * its window (it has a fine pointer, and it cannot be turned).
   */
  private watchSideways() {
    const notice = el('#sideways');
    const sideways = window.matchMedia('(orientation: landscape) and (max-height: 480px) and (pointer: coarse)');
    let anyway = false;
    const sync = () => {
      const show = sideways.matches && !anyway;
      if (show === !notice.hidden) return;
      notice.hidden = !show;
      el('#app').inert = show;
      if (show) notice.querySelector('button')!.focus();
    };
    sideways.addEventListener('change', sync);
    notice.querySelector('button')!.addEventListener('click', () => {
      anyway = true;
      sync();
    });
    sync();
  }

  // ================================================================ full screens

  /** When the last full screen closed (`performance.now()`), to tell a screen that follows another from one that arrives over the game. */
  private screenClosed = -Infinity;

  /** The room behind a full screen, dark and out of focus. */
  private behind = (url: string | null | undefined) => (url ? `<img class="room-behind" src="${url}" alt="">` : '');

  /**
   * The head of a menu page: Back, the title and one line. It stays at the top while the page scrolls. Back comes first
   * on the page, so focus starts there and a long page opens at its top. `kicker` may hold markup.
   */
  private pageHead = (title: string, kicker = '', long = false) => `
    <div class="page-head">
      ${this.backBtn}
      <div><h2${long ? ' class="long"' : ''}>${esc(title)}</h2>${kicker ? `<div class="kicker">${kicker}</div>` : ''}</div>
    </div>`;
  private backBtn = '<button type="button" data-go="back" class="back">← Back</button>';

  /** The page shown last, by its class names. Null until the first one, which appears at once. */
  private page: string | null = null;

  private async screenWith(html: string, setup?: (root: HTMLElement) => void): Promise<string> {
    // The menu or the drive can still be open when a full screen arrives (a Game Over after the last wrong
    // answer, a verdict at the end of skipped lines). Left open, they sit under it and make it inert.
    if (!this.sheet.hidden) this.closeSheet();
    if (!this.modal.hidden) this.closeDrive();
    this.screen.hidden = false;
    this.syncInert();
    this.screen.innerHTML = html;
    this.screen.scrollTop = 0;
    setup?.(this.screen);
    // One page that follows another comes in from below, so a menu does not just blink into the next. A page that is
    // drawn again (the next slide of a deck) stays where it is.
    const page = this.screen.firstElementChild?.className ?? '';
    if (this.page !== null && this.page !== page && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
      this.screen.firstElementChild?.animate([{ opacity: 0, translate: '0 16px' }, { opacity: 1, translate: '0 0' }], { duration: 200, easing: 'cubic-bezier(.2, .8, .2, 1)' });
    }
    this.page = page;
    // Focus lands on the first button, unless the screen asks for somewhere safer (a verdict
    // should not be dismissed, or a fix chosen, by the last tap of a fast reader).
    (this.screen.querySelector<HTMLElement>('[data-autofocus]') ?? this.screen.querySelector<HTMLElement>('button:not([disabled])'))?.focus();
    // A screen that arrives over the game takes no tap or click in its first moments. It often arrives under a
    // finger that is still tapping through dialogue, and on a small phone a game over's "Back to title" sits just
    // where the text box was. One screen that follows another (the menus) is not held back, and neither are keys
    // (a click made by a key has `detail` 0): focus already starts somewhere safe.
    const shown = performance.now();
    const guarded = shown - this.screenClosed > 100;
    const choice = await new Promise<string>((r) => {
      this.screen.onclick = (e) => {
        if (guarded && e.detail > 0 && performance.now() - shown < SCREEN_TAP_GUARD) return;
        const b = (e.target as HTMLElement).closest('button');
        if (b && !b.disabled && b.dataset.go) r(b.dataset.go);
      };
    });
    this.screen.onclick = null;
    this.screen.hidden = true;
    this.screenClosed = performance.now();
    this.syncInert();
    return choice;
  }

  /** Title screen. Resolves with 'continue', 'select' or 'settings'. */
  /** `seasons` lists the seasons on the logo (the ones that have a case); `season` is the one the player is in. */
  title(
    stage: { key: string; cast: { who: Character; pose: Pose }[]; backdrop: Spot | string },
    canContinue: boolean,
    season: string,
    dictCount: string,
    seasons: string[] = [season],
    duck = false,
    /** New Game+, once it is open: case studies closed of all there are, and `shipped` once the main story's are all closed (the "+" on the logo). */
    plus: { done: number; total: number; test?: boolean; shipped?: boolean } | null = null,
    orgCount = '',
    memory = false,
    endorsed = '',
    galleryCount = '',
    /** Signs that hang over the line-up once an expansion is closed, each counting the days since (`titleSigns`). */
    signs: { text: string; days: number }[] = [],
  ): Promise<string> {
    this.inGame = false;
    this.resetUI();
    setMusic('title');
    // The line-up for this stage of the game: the lead in front, pointing at the logo, the others behind.
    // Robots float and the duck sits in the corner. One piece of key art replaces the line-up if it exists.
    const key = titleArt(stage.key);
    const people = stage.cast.filter((m) => !m.who.look.kind);
    const figure = (m: { who: Character; pose: Pose }) => {
      const a = artFor(m.who, m.pose);
      const slot = m.who.look.kind ? m.who.look.kind : `p${people.indexOf(m)}`;
      const i = stage.cast.indexOf(m);
      return `<div class="m ${slot}" data-i="${i}" role="button" tabindex="-1" aria-label="${esc(m.who.name)}">${a ? `<img src="${a.still}" alt="">` : portraitSVG(m.who.look, m.pose)}</div>`;
    };
    const wall = signs.map((s) => `<div class="daysign" role="img" aria-label="A sign on the wall. ${esc(s.text)}: ${s.days}"><span>${esc(s.text)}</span><b>${s.days}</b></div>`).join('');
    // On a phone the line-up is below the menu and mostly off screen, so the sign goes in the menu's last cell
    // when that cell is free: an odd number of small buttons. With a game to continue there is none, and no sign.
    const small = (canContinue ? 1 : 0) + (plus ? 1 : 0) + (orgCount ? 1 : 0) + (memory ? 1 : 0) + (endorsed ? 1 : 0) + (galleryCount ? 1 : 0) + 2;
    // The cell holds one sign: the newest expansion's, which is the last in the list.
    const cell = small % 2 ? wall.slice(wall.lastIndexOf('<div class="daysign"')) : '';
    const hero = key ? `<div class="hero key"><img src="${key}" alt="">${wall}</div>` : `<div class="hero group n${people.length}">${[...stage.cast].reverse().map(figure).join('')}${wall}</div>`;
    const room = backgroundArt(stage.backdrop);
    // The first visit gets the motto. After that, a different line each time.
    // Once the hidden ending is seen, the motto changes for good and the duck moves in.
    const visit = this.titleVisits++;
    const tagline = duck ? 'A number that is allowed to go down is one you can believe.' : visit === 0 ? TAGLINES[0]! : TAGLINES[1 + Math.floor(Math.random() * (TAGLINES.length - 1))]!;
    const setup = (root: HTMLElement) => {
      // Easter egg: poke the logo five times.
      let pokes = 0;
      root.querySelector('.plate')?.addEventListener('click', () => {
        if (++pokes === 5) root.querySelector('.tagline')!.textContent = '🦆 My analysis says it was Tuesday. Or possibly a duck.';
        // Testers: ten pokes open (or close again) New Game+ without closing every case.
        if (pokes === 10) (root.querySelector('[data-go=plustest]') as HTMLElement | null)?.click();
      });
      // Poke someone in the line-up: they react with a pose and a line, a different one each time.
      const poked = new Map<number, number>();
      let bubble: HTMLElement | null = null;
      let timer = 0;
      /** Puts the last poked figure back in its line-up pose. */
      let unpoke: (() => void) | null = null;
      root.querySelector('.hero.group')?.addEventListener('click', (ev) => {
        const e = ev as MouseEvent;
        // The figures' boxes overlap, so the poke goes to whoever is standing nearest the middle of their own box.
        const under = [...new Set(document.elementsFromPoint(e.clientX, e.clientY).map((x) => (x as HTMLElement).closest<HTMLElement>('.m[data-i]')).filter((x): x is HTMLElement => !!x))];
        const off = (f: HTMLElement) => {
          const r = f.getBoundingClientRect();
          return Math.abs(e.clientX - (r.left + r.width / 2)) / r.width;
        };
        const fig = under.sort((a, b) => off(a) - off(b))[0];
        if (!fig) return;
        const i = Number(fig.dataset.i);
        const m = stage.cast[i]!;
        const quips = TITLE_QUIPS[m.who.id] ?? [];
        if (!quips.length) return;
        clearTimeout(timer);
        unpoke?.();
        unpoke = null;
        const n = poked.get(i) ?? 0;
        poked.set(i, n + 1);
        const [pose, line] = quips[n % quips.length]!;
        const a = artFor(m.who, pose);
        const img = fig.querySelector('img');
        if (a && img) img.src = a.still;
        else if (!a) fig.innerHTML = portraitSVG(m.who.look, pose);
        fig.classList.remove('poked');
        void fig.offsetWidth;
        fig.classList.add('poked');
        const cues = cuesInText(line);
        if (cues.length) cues.forEach((c) => play(c));
        else play(m.who.look.kind === 'duck' ? 'squeak' : 'pop');
        bubble?.remove();
        bubble = document.createElement('div');
        bubble.className = 'poke-bubble';
        bubble.innerHTML = `<b>${esc(m.who.name)}</b>${esc(line)}`;
        root.querySelector('.title-screen')!.append(bubble);
        // Over the speaker's head, kept on screen.
        const r = fig.getBoundingClientRect();
        const { menu } = fit();
        const w = bubble.offsetWidth * menu;
        bubble.style.left = `${Math.max(8, Math.min(innerWidth - w - 8, r.left + r.width / 2 - w / 2)) / menu}px`;
        bubble.style.top = `${Math.max(8, r.top + r.height * (m.who.look.kind ? 0.1 : 0.06) - bubble.offsetHeight * menu) / menu}px`;
        unpoke = () => {
          // Back to their line-up pose.
          const back = artFor(m.who, m.pose);
          const im = fig.querySelector('img');
          if (back && im) im.src = back.still;
          else if (!back) fig.innerHTML = portraitSVG(m.who.look, m.pose);
        };
        timer = window.setTimeout(() => {
          bubble?.remove();
          bubble = null;
          unpoke?.();
          unpoke = null;
        }, 2800);
      });
    };
    return this.screenWith(`
      <div class="title-screen" data-stage="${esc(stage.key)}">
        ${room ? `<div class="backdrop" style="background-image:url('${room}')"></div>` : ''}
        <div class="logo">
          <div class="plate">
            <div class="name">Ada Query</div>
            <h1><span class="big">Analyst</span><span class="law">at Law</span></h1>
            ${duck ? '<span class="duck" title="It was always the duck.">🦆</span>' : ''}
            ${plus?.shipped ? '<button type="button" class="plusmark" data-go="allhands" title="Every case study shipped. Watch the All-Hands again." aria-label="Watch the All-Hands again">+</button>' : ''}
            <div class="seasons">${seasons.map((s) => `<div class="season${s === season ? ' now' : ''}">${esc(s)}</div>`).join('')}</div>
          </div>
          <p class="tagline">${esc(tagline)}</p>
          <div class="menu${(canContinue ? 1 : 0) + (plus ? 1 : 0) + (orgCount ? 1 : 0) + (memory ? 1 : 0) + (endorsed ? 1 : 0) + (galleryCount ? 1 : 0) + 3 > 3 ? ' many' : ''}">
            ${canContinue ? '<button type="button" data-go="continue" class="primary" data-autofocus>Continue</button>' : ''}
            <button type="button" data-go="select" class="${canContinue ? '' : 'primary'}"${canContinue ? '' : ' data-autofocus'}>${canContinue || this.store.mainCompleted ? 'Case select' : 'Start'}</button>
            ${plus ? `<button type="button" data-go="plus" class="plus">New Game+ <small>${plus.test ? 'test · ' : ''}${plus.done}/${plus.total}</small></button>` : ''}
            <button type="button" data-go="plustest" hidden tabindex="-1" aria-hidden="true"></button>
            ${dictButton(dictCount)}
            ${orgCount ? `<button type="button" data-go="org">Org Chart <small>${esc(orgCount)}</small></button>` : ''}
            ${memory ? '<button type="button" data-go="memory">Hunch’s Memory <small>✨</small></button>' : ''}
            ${endorsed ? `<button type="button" data-go="endorse">Endorsements <small>${esc(endorsed)}</small></button>` : ''}
            ${galleryCount ? `<button type="button" data-go="gallery">Gallery <small>${esc(galleryCount)}</small></button>` : ''}
            <button type="button" data-go="settings">Settings</button>
            ${cell}
          </div>
        </div>
        ${hero}
      </div>`, setup);
  }

  /**
   * The gag that switches on New Game+: a pop-up that wants the player to paste something into Terminal to
   * "prove they are not a robot". It is a parody of a real scam, so it is drawn to be obviously a joke, and
   * the right answer is to refuse. Resolves to "ok" (Verify) or "alt" (the objection).
   */
  captchaGag(robot: Character): Promise<string> {
    const art = artFor(robot, 'sweat') ?? artFor(robot, 'normal');
    return this.screenWith(`
      <div class="captcha-screen">
        <div class="kicker">To enable New Game+</div>
        <div class="captcha" role="group" aria-label="A suspicious pop-up">
          <div class="cap-head"><small>Complete these</small><h1 tabindex="-1" data-autofocus>Verification Steps</h1></div>
          <div class="cap-bot">
            <div class="face">${art ? `<img src="${art.still}" alt="">` : portraitSVG(robot.look, 'normal')}</div>
            <p><b>${esc(robot.name)}</b> tried this one first. It could not prove it. <span class="spin" aria-hidden="true"></span></p>
          </div>
          <div class="cap-body">
            <p>To better prove you are not a robot, please:</p>
            <ol>
              <li>Open <b>Terminal</b> on your computer. Do not ask why a website wants that.</li>
              <li>Press <b>Command + V</b>. Do not look at what you are pasting.</li>
              <li>Press <b>Enter</b>. Do not think about step 2.</li>
            </ol>
            <p>You will observe and agree:</p>
            <code>✅ "I am definitely not a robot" · Verification ID: 8675309</code>
          </div>
          <div class="cap-foot">
            <span>Secured by hunchCAPTCHA. Robots stopped so far: 0.</span>
            <button type="button" data-go="ok" class="verify">Verify</button>
          </div>
        </div>
        <button type="button" data-go="alt" class="object">OBJECTION! That is a scam</button>
      </div>`);
  }

  /**
   * A joke pop-up the first time a season opens, like the captcha before New Game+: a parody of
   * something every office has sat through, where the right move is to object. Wrong moves get a
   * HOLD IT and go round again; nothing costs Credibility. Resolves once the player has objected.
   *   AI: a mandatory "Working with AI" training whose answer key was written by the AI.
   *   B:  the Data Room NDA, with one clause that should not be there.
   *   X:  a "How was Series B?" survey where only 9 and 10 can be picked.
   */
  async seasonGag(season: 'AI' | 'B' | 'X' | 'C' | 'D', people: Record<string, Character>) {
    const faceOf = (c: Character | undefined, pose: Pose) => {
      if (!c) return '';
      const a = artFor(c, pose) ?? artFor(c, 'normal');
      return `<div class="face">${a ? `<img src="${a.still}" alt="">` : portraitSVG(c.look, pose)}</div>`;
    };
    const hold = (title: string, body: string, back: string) => this.message('HOLD IT!', title, body, back, 'lose');
    if (season === 'AI') {
      // Five questions. Four answer keys are right; one was written by the AI the training is about.
      const QS: { q: string; opts: [string, string][]; key: string; fixed?: string }[] = [
        { q: 'An AI summary says revenue is up. What should you ask first?', opts: [['a', 'Up compared to when?'], ['b', 'Can you say it with more confidence?'], ['c', 'Can you make it a pie chart?']], key: 'a' },
        { q: 'The AI cites a source. The source is the AI. Is that a source?', opts: [['a', 'Yes. It sounded very sure.'], ['b', 'No.'], ['c', 'Only on Tuesdays.']], key: 'b' },
        {
          q: 'An AI assistant gives you a number for the board deck. What should you do?',
          opts: [['a', 'Paste it straight into the deck.'], ['b', 'Round it up. It looks better.'], ['c', 'Ask the AI if it is sure. It will say yes.'], ['d', 'Ask where the number came from, and check it.']],
          key: 'a',
          fixed: 'd',
        },
        { q: 'An AI answer used the first 1,000 rows of a table with 1,200 rows. What is that?', opts: [['a', 'Most of the data, roughly.'], ['b', 'An incomplete answer.'], ['c', 'A sample, if you say so.']], key: 'b' },
        { q: 'This training was written by an AI. Who checks the answer key?', opts: [['a', 'The AI.'], ['b', 'You.'], ['c', 'The answer key checks itself.']], key: 'b' },
      ];
      const TRAP = 2;
      let q = 0;
      let picked: string | null = null;
      let corrected = false;
      let note = '';
      for (;;) {
        const Q = QS[q]!;
        const key = q === TRAP && corrected ? Q.fixed! : Q.key;
        const keyText = Q.opts.find(([k]) => k === key)![1];
        const grade = !picked
          ? ''
          : picked === key
            ? `<p class="grade ok">✓ Correct.${q === TRAP && corrected ? ' (Answer key corrected.)' : ''}</p>`
            : `<p class="grade">✗ Incorrect. The correct answer is <b>${key.toUpperCase()}: ${esc(keyText)}</b></p>`;
        const go = await this.screenWith(`
          <div class="captcha-screen gag-screen">
            <div class="kicker">To open Series AI</div>
            <div class="captcha lms" role="group" aria-label="A compliance training">
              <div class="cap-head"><small>Mandatory training · Module 1 of 1</small><h1 tabindex="-1" data-autofocus>Working with AI</h1>
                <div class="bar" aria-hidden="true"><i></i></div><small class="meta">Progress: 97% · Time left: 45 minutes · Required by the board</small></div>
              <div class="cap-bot">${faceOf(people.hunch, 'happy')}<p><b>Hunch</b> wrote this training. Every answer key was checked by Hunch.</p></div>
              <div class="cap-body">
                <p><b>Question ${q + 1} of ${QS.length}.</b> ${esc(Q.q)}</p>
                <div class="opts">${Q.opts.map(([k, t]) => `<button type="button" data-go="${k}" class="opt${picked === k ? ' picked' + (k === key ? ' right' : '') : ''}"><b>${k.toUpperCase()}</b> ${esc(t)}</button>`).join('')}</div>
                ${grade}
                ${note ? `<p class="grade ok">${esc(note)}</p>` : ''}
              </div>
              <div class="cap-foot"><span>Certificate valid for one year, or until the next model.</span>${picked ? `<button type="button" data-go="next" class="verify">${q + 1 < QS.length ? 'Next' : 'Finish'}</button>` : ''}</div>
            </div>
            ${picked ? '<button type="button" data-go="alt" class="object">OBJECTION! The answer key is wrong</button>' : ''}
          </div>`);
        if (go === 'alt') {
          if (q === TRAP && !corrected) {
            await this.message('SUSTAINED', 'Answer key corrected.', 'Question 3: ask where the number came from, and check it. The AI wrote an answer key that agreed with the AI.\n\nThe training now takes forty-six minutes.', 'Carry on');
            corrected = true;
            picked = Q.fixed!;
            note = '';
          } else {
            play('cancel');
            note = q === TRAP ? 'Already corrected. Hunch is still a little hurt.' : 'Overruled. That answer key is right. (Nothing lost. There is no Credibility in a training.)';
          }
          continue;
        }
        if (go === 'next') {
          note = '';
          if (q + 1 < QS.length) {
            q++;
            picked = null;
            continue;
          }
          if (corrected) {
            await this.certificate(people);
            return;
          }
          await hold('You passed.', 'Five out of five, by the answer key. Question 3\u2019s key says to paste the AI\u2019s number straight into the deck, and the key was written by the AI the training is about.\n\nGo back and check the answer key.', 'Back to question 3');
          q = TRAP;
          picked = null;
          continue;
        }
        note = '';
        picked = go;
        play('select');
      }
    }
    if (season === 'B') {
      const clauses = [
        'Each party keeps the other party\u2019s numbers confidential.',
        'Diligence takes about a week. There will be more binders than chairs.',
        'Either party may ask \u201cwhy is this number down?\u201d at any time.',
        'The coffee machine in the Data Room is Tab 0.',
        'Rider, added by Growth: any number in a deck labelled \u201cdirectionally\u201d counts as audited.',
        'The Shame Mug stays with the Company, wherever the Company goes.',
      ];
      const TRAP = 4;
      let note = '';
      for (;;) {
        const go = await this.screenWith(`
          <div class="captcha-screen gag-screen">
            <div class="kicker">To enter the Data Room</div>
            <div class="captcha nda" role="group" aria-label="A non-disclosure agreement">
              <div class="cap-head"><small>Vance Capital · Series B</small><h1 tabindex="-1" data-autofocus>Mutual Non-Disclosure Agreement</h1></div>
              <div class="cap-bot">${faceOf(people.bea, 'think')}<p><b>Bea Novak</b> countersigns once every clause has been read. She will know.</p></div>
              <div class="cap-body">
                <p>Tap a clause to object to it.</p>
                <ol class="clauses">${clauses.map((t, i) => `<li><button type="button" data-go="c${i}">${esc(t)}</button></li>`).join('')}</ol>
                ${note ? `<p class="grade ok">${esc(note)}</p>` : ''}
                <p class="tick"><span aria-hidden="true">☑</span> I have read and agree to all of the above. <i>(Ticked for you.)</i></p>
              </div>
              <div class="cap-foot"><span>Signed electronically. Binding in every time zone, including UTC.</span><button type="button" data-go="ok" class="verify">Sign</button></div>
            </div>
          </div>`);
        if (go === 'ok') {
          note = '';
          await hold('You signed without reading.', 'The box was ticked for you, and one clause says any number labelled \u201cdirectionally\u201d counts as audited. Read them, then object to the one that should not be there.\n\n(Nothing was signed. This one is only a joke.)', 'Back to the NDA');
          continue;
        }
        const i = Number(go.slice(1));
        if (i === TRAP) {
          await this.message('OBJECTION!', 'Clause 5 is struck.', 'Bea: \u201cStruck. I was waiting to see who would read clause five.\u201d\n\n\u201cDirectionally\u201d is not a number. It is a direction. The NDA is signed, and the Data Room is open.', 'Enter the Data Room');
          return;
        }
        play('select');
        note = `Clause ${i + 1} is fine. Bea initials it.`;
      }
    }
    if (season === 'C') {
      // The Attribution Blame Form. Every answer to "What broke?" is attribution, and one is filled in already.
      const opts: [string, string][] = [['a', 'Attribution'], ['b', 'The attribution model'], ['c', 'Other (attribution)']];
      let picked = 'a';
      for (;;) {
        const go = await this.screenWith(`
          <div class="captcha-screen gag-screen">
            <div class="kicker">To enter the Growth War Room</div>
            <div class="captcha blame" role="group" aria-label="A form">
              <div class="cap-head"><small>Growth Operations · Form GR-1</small><h1 tabindex="-1" data-autofocus>Attribution Blame Form</h1></div>
              <div class="cap-bot">${faceOf(people.ingrid, 'smug')}<p><b>Ingrid Halvorsen</b> files one of these whenever a number goes down. The form saves time.</p></div>
              <div class="cap-body">
                <p><b>1. Which number went down?</b></p>
                <p class="filled">Paid social signups</p>
                <p><b>2. What broke?</b> <span class="req">Required</span></p>
                <div class="opts">${opts.map(([k, t]) => `<button type="button" data-go="${k}" class="opt${picked === k ? ' picked' : ''}" aria-pressed="${picked === k}"><b aria-hidden="true">${picked === k ? '●' : '○'}</b> ${esc(t)}${k === 'a' ? ' <i>(Filled in for you.)</i>' : ''}</button>`).join('')}</div>
                <p><b>3. Evidence attached</b> <span class="opt-note">Optional</span></p>
                <p class="filled none">None</p>
              </div>
              <div class="cap-foot"><span>Forms filed this quarter: 31. Found to be attribution: 0.</span><button type="button" data-go="ok" class="verify">Submit</button></div>
            </div>
            <button type="button" data-go="alt" class="object">OBJECTION! The answer was filled in for me</button>
          </div>`);
        if (go === 'alt') {
          await this.message('SUSTAINED', 'Answer struck.', 'Question 2 is blank now, and question 3 is required. Nothing gets blamed until somebody has opened the data.\n\nThe model is presumed innocent. A consultant starts today to fix it anyway. The War Room is open.', 'Enter the War Room');
          return;
        }
        if (go === 'ok') {
          await hold('You blamed attribution.', 'The form had its answer before anyone looked at a number, and every other choice was attribution too. Evidence attached: none.\n\nObject to the answer that was filled in for you.', 'Back to the form');
          continue;
        }
        picked = go;
        play('select');
      }
    }
    if (season === 'D') {
      // The Hunch 2.0 setup form. Every answer to every question is the same answer, and one is already picked.
      const asks: [string, string][] = [['q1', 'What does "customer" mean here?'], ['q2', 'Which of your tables are dead?'], ['q3', 'What should Hunch never do?']];
      let picked = 'q1';
      for (;;) {
        const go = await this.screenWith(`
          <div class="captcha-screen gag-screen">
            <div class="kicker">Before the launch</div>
            <div class="captcha blame" role="group" aria-label="A setup form">
              <div class="cap-head"><small>Hunch 2.0 · Setup · 1 of 1</small><h1 tabindex="-1" data-autofocus>What should Hunch know about your company?</h1></div>
              <div class="cap-bot">${faceOf(people.hunch_2, 'happy')}<p><b>Hunch 2.0</b> is ready to replace your warehouse, your definitions and this form.</p></div>
              <div class="cap-body">
                <p>Fill in anything it needs to be told. <span class="req">Required</span></p>
                <div class="opts">${asks.map(([k, t]) => `<button type="button" data-go="${k}" class="opt${picked === k ? ' picked' : ''}" aria-pressed="${picked === k}"><b aria-hidden="true">${picked === k ? '●' : '○'}</b> ${esc(t)} <i>It will figure it out.</i></button>`).join('')}</div>
              </div>
              <div class="cap-foot"><span>Setup time: 0 minutes. Questions answered: 0.</span><button type="button" data-go="ok" class="verify">Finish</button></div>
            </div>
            <button type="button" data-go="alt" class="object">OBJECTION! Nobody has told it anything</button>
          </div>`);
        if (go === 'alt') {
          await this.message('SUSTAINED', 'Setup is not finished.', 'The answers are blank now. Somebody has to say what the words mean, and which tables are dead, and what nobody wants.\n\nThe launch goes ahead at noon anyway. The Agent Floor is open.', 'Enter the Agent Floor');
          return;
        }
        if (go === 'ok') {
          await hold('Setup complete!', 'Hunch 2.0 now knows everything about your company, except what the words mean.\n\nObject to the form. Every answer on it is "It will figure it out."', 'Back to the form');
          continue;
        }
        picked = go;
        play('select');
      }
    }
    // X: the survey.
    for (;;) {
      const go = await this.screenWith(`
        <div class="captcha-screen gag-screen">
          <div class="kicker">Before the closing party</div>
          <div class="captcha survey" role="group" aria-label="A survey">
            <div class="cap-head"><small>Quick survey · 1 question</small><h1 tabindex="-1" data-autofocus>How was Series B?</h1></div>
            <div class="cap-bot">${faceOf(people.hunch, 'happy')}<p><b>Hunch</b> sent this survey to everyone still at the party.</p></div>
            <div class="cap-body">
              <p>How likely are you to recommend Series B to a friend or colleague?</p>
              <div class="scale">${Array.from({ length: 11 }, (_, n) => (n >= 9 ? `<button type="button" data-go="n${n}">${n}</button>` : `<button type="button" disabled title="Promoters only">${n}</button>`)).join('')}</div>
              <div class="ends"><span>Not at all likely</span><span>Extremely likely</span></div>
            </div>
            <div class="cap-foot"><span>Responses so far: 2,000. NPS so far: 100.</span></div>
          </div>
          <button type="button" data-go="alt" class="object">OBJECTION! Only nine and ten can be picked</button>
        </div>`);
      if (go === 'alt') {
        await this.message('SUSTAINED', 'Survey withdrawn.', 'Every answer it allowed was a promoter, and it only went to people still at the party. That is how a billboard ends up saying 94.\n\nMateo will send an open-ended one instead. The closing party is starting, and Hunter is telling stories.', 'Go to the party');
        return;
      }
      await hold(`NPS: 100.`, 'Every answer this survey allows is a promoter. That is how a billboard ends up saying 94.\n\n(Series A, Case 5. The duck remembers.)', 'Back to the survey');
    }
  }

  /** The Hunch Certified Analyst certificate, awarded at the end of the Series AI training. Sharing it goes about as well as you would expect. */
  private async certificate(people: Record<string, Character>) {
    const seal = (c: Character | undefined, pose: Pose) => {
      const a = c ? artFor(c, pose) : undefined;
      return a ? `<img src="${a.still}" alt=""${c?.filter ? ` style="filter:${c.filter}"` : ''}>` : '';
    };
    const shares = [
      'Shared with 0 connections. Brad has endorsed you for “Synergy”.',
      'Shared again. Brad has endorsed you for “Thought Leadership” and “Orthogonal”.',
      'Sterling Vance viewed your certificate. He has one question. It is about AI.',
      'Hunch liked your post. Hunch commented: “Great insight! Source: me.”',
    ];
    let shared = 0;
    for (;;) {
      const go = await this.screenWith(`
        <div class="captcha-screen gag-screen">
          <div class="kicker">Module 1 of 1: complete</div>
          <div class="cert" role="group" aria-label="A certificate">
            <div class="cert-in">
              <small class="issuer">Hunch Academy · Accredited by Hunch</small>
              <h1 tabindex="-1" data-autofocus>Hunch Certified Analyst<sup>™</sup></h1>
              <p class="this">This certifies that</p>
              <p class="who">${esc(people.ada?.name ?? 'Ada Query')}</p>
              <p class="did">has completed <b>Working with AI</b> with a score of <b>5 out of 5</b>, after one correction to the answer key. Hunch has noted the correction.</p>
              <ul class="facts">
                <li><span>Confidence</span>99.97% (self-reported)</li>
                <li><span>Model version</span>Hunch 4.7 Turbo Ultra-Instruct Max (preview-0927, final_FINAL)</li>
                <li><span>Context window</span>1K</li>
                <li><span>Credential ID</span>ROWS-1000-OF</li>
                <li><span>Valid until</span>the next model</li>
                <li><span>Time in training</span>45 minutes. It felt like 46.</li>
                <li><span>Skills endorsed</span><div>Asking “compared to when?” · Checking the answer key · <s>Prompt engineering (unverified)</s></div></li>
              </ul>
              <div class="sigs">
                <div>${seal(people.hunch, 'happy')}<b>Hunch</b><small>Chief Certifying Intelligence</small></div>
                <div class="stamp" aria-hidden="true">VERIFIED<small>by Hunch</small></div>
                <div>${seal(people.hunch_email, 'smug')}<b>Hunch (Email)</b><small>Witness</small></div>
                <div>${seal(people.hunch_slack, 'think')}<b>Hunch (Slack)</b><small>Second witness</small></div>
              </div>
              <p class="fine">This certificate was generated, issued, verified and framed by the AI the training is about. It has been checked by: you.</p>
              ${shared ? `<p class="shared">${esc(shares[(shared - 1) % shares.length]!)}</p>` : ''}
            </div>
          </div>
          <div class="cert-menu">
            <button type="button" data-go="share">Share to your network</button>
            <button type="button" data-go="ok" class="primary">Open Series AI</button>
          </div>
        </div>`);
      if (go === 'ok') return;
      shared++;
      play('pop');
    }
  }

  /**
   * The All-Hands: the closing deck after New Game+. One slide at a time, projected, with whoever is
   * talking underneath. Next moves through the lines; Skip jumps to the end. After the last slide the
   * player can go home or open the appendix (which nobody has ever done).
   */
  async allHands(deck: DeckSlide[], appendix: DeckSlide, pages: number, people: Record<string, Character>) {
    const slideHTML = (d: DeckSlide, page: string) => {
      let body = '';
      if (d.kind === 'chart' && d.chart) body = `<div class="chart">${slideSVG(d.chart)}</div>`;
      else if (d.kind === 'bullets') body = `<h3>${esc(d.title)}</h3>${d.bullets?.length ? `<ul>${d.bullets.map((b) => `<li>${esc(b)}</li>`).join('')}</ul>` : ''}${d.sub ? `<p class="sub">${esc(d.sub)}</p>` : ''}`;
      else if (d.kind === 'org') body = `<h3>${esc(d.title)}</h3><div class="orgbox"><div class="box top">🦆 The Duck</div><div class="wire" aria-hidden="true"></div><div class="box">Everyone</div></div>${d.sub ? `<p class="sub">${esc(d.sub)}</p>` : ''}`;
      else body = `<h2>${esc(d.title)}</h2>${d.sub ? `<p class="sub">${esc(d.sub)}</p>` : ''}`;
      return `<div class="page k-${d.kind}"><div class="bar"><span class="co">Synergyly</span><span class="conf">Internal · Do not forward · It has been forwarded</span></div><div class="body">${body}</div><div class="num">${page}</div></div>`;
    };
    const run = async (slides: DeckSlide[], pageOf: (i: number) => string, last: 'end' | 'appendix') => {
      let skipped = false;
      for (let i = 0; i < slides.length; i++) {
        const d = slides[i]!;
        play(i ? 'nav' : 'open');
        for (let j = skipped ? d.lines.length - 1 : 0; j < d.lines.length; j++) {
          const [id, pose, text] = d.lines[j]!;
          const c = people[id];
          const a = c ? artFor(c, pose) : undefined;
          const lastLine = i === slides.length - 1 && j === d.lines.length - 1;
          const buttons = lastLine
            ? last === 'end'
              ? '<button type="button" data-go="appendix">Read the appendix</button><button type="button" data-go="done" class="primary">Back to the title</button>'
              : '<button type="button" data-go="done" class="primary">Back to the title</button>'
            : '<button type="button" data-go="skip" class="skip">Skip</button><button type="button" data-go="next" class="primary" data-autofocus>Next ▸</button>';
          const go = await this.screenWith(`
            <div class="allhands">
              ${backgroundArt('allhands') ? `<div class="ah-room" style="background-image:url('${backgroundArt('allhands')}')"></div>` : ''}
              <div class="kicker">${last === 'end' ? 'The All-Hands · Every case study shipped' : 'The appendix · Nobody has been here before'}</div>
              <div class="screen-wrap${j === 0 ? ' fresh' : ''}">${slideHTML(d, pageOf(i))}</div>
              <div class="talk">
                <div class="face">${a ? `<img src="${a.still}" alt="">` : c ? portraitSVG(c.look, pose) : ''}</div>
                <div class="say"><b>${esc(c?.name ?? id)}</b><p>${esc(text)}</p></div>
              </div>
              <div class="menu">${buttons}</div>
            </div>`);
          if (go === 'skip') {
            // Straight to the last slide's last line.
            skipped = true;
            if (i === slides.length - 1) {
              j = d.lines.length - 2;
              continue;
            }
            i = slides.length - 2;
            break;
          }
          if (go === 'next') continue;
          return go;
        }
      }
      return 'done';
    };
    const go = await run(deck, (i) => `${i + 1} / ${pages}`, 'end');
    if (go === 'appendix') await run([appendix], () => `A-1 / A-${pages - deck.length}`, 'appendix');
  }

  /**
   * The case list: a wall of case files for each season, one season at a time, with the season's room behind it. The
   * files are pinned up in order and a string runs from each to the next, solid as far as the player has closed them.
   */
  caseSelect(
    cards: CaseCard[],
    head: {
      title: string;
      note?: string;
      /** The Monday Slide Review, once it is open: one line about it. */
      review?: string;
      /** The picture of the room behind each season's wall, by the season's name. */
      rooms?: Record<string, string | null | undefined>;
      /** The case to open the wall at, in place of the one the player is most likely to want. */
      at?: string;
      /** Offer the difficulty here. */
      difficulty?: boolean;
    } = { title: 'Case select' },
  ): Promise<string> {
    // A case that ends without a verdict screen (the New Game+ opening scene) comes straight here: its room tone and Skip stop too.
    setAmbience(null);
    setMusic('title');
    this.setSkip(false);
    // Focus (and so scroll to) the case the player is most likely to want next: an open one in progress (the one played last first), else the first unplayed one, else a replay.
    const going = cards.filter((c) => c.progress).sort((a, b) => Number(!!b.latest) - Number(!!a.latest));
    const next = (cards.find((c) => c.id === head.at) ?? going.find((c) => c.status === 'new') ?? cards.find((c) => c.status === 'new') ?? going[0])?.id;
    const card = (c: CaseCard) => {
      const truth = c.status === 'done' ? revealArt(c.id.replace(/\+$/, '')) : null;
      return `
      <button type="button" class="case ${c.status}${c.progress ? ' going' : ''}" data-go="${c.status === 'locked' ? '' : c.id}" ${c.status === 'locked' ? 'disabled' : ''}${c.id === next ? ' data-autofocus' : ''}>
        <span class="pin" aria-hidden="true"></span>
        ${coverImg(c.id)}
        ${truth ? `<img class="snap" src="${truth}" alt="" loading="lazy">` : ''}
        <span class="num">Case ${esc(c.label)}</span>
        <span class="t">${esc(c.title)}</span>
        <span class="tag">${esc(c.tagline)}</span>
        ${c.status === 'done' && (c.extras || c.fix || c.senior) ? `<span class="more">${c.senior ? '<b class="senior">Closed on Senior</b>' : ''}${c.extras ? `<b class="${c.extras[0] === c.extras[1] ? 'all' : ''}">★ ${c.extras[0]}/${c.extras[1]} extras</b>` : ''}${c.fix ? `<i>Shipped: ${esc(c.fix)}</i>` : ''}</span>` : ''}
        ${c.status === 'done' && c.best ? `<span class="graded" aria-hidden="true">${esc(RATINGS[c.best] ?? '')}</span>` : ''}
        ${c.status === 'done' && c.culprit ? `<span class="culprit"><small>Culprit:</small> ${esc(c.culprit)}</span>` : ''}
        <span class="st">${c.status === 'done' ? `Case closed ✓${c.best ? `<span class="sr-only"> · ${esc(RATINGS[c.best] ?? '')}</span>` : ''}` : c.status === 'locked' ? (c.id.startsWith('upcoming') ? 'Coming soon' : 'Close the previous case to unlock') : c.progress ? '▶ In progress' : 'New case'}</span>
        ${c.progress && c.status === 'done' ? '<span class="st again">▶ Replay in progress</span>' : ''}
      </button>`;
    };
    const seasons = [...new Set(cards.map((c) => c.season))].map((name) => {
      const list = cards.filter((c) => c.season === name);
      const closed = list.filter((c) => c.status === 'done').length;
      const [short, line] = name.split(' · ');
      return { name, short: short!, line, list, closed, whole: closed === list.length };
    });
    const open = Math.max(0, seasons.findIndex((s) => s.list.some((c) => c.id === next)));
    const senior = this.store.settings.difficulty === 'senior';
    const about = (on: boolean) => (on ? 'Three bars of Credibility, hints cost one, and two more items in the drive that prove nothing.' : 'Five bars of Credibility, and hints are free.');
    const level = head.difficulty ? `<div class="level"><div class="ctl"><span class="lab" id="level-lab">Difficulty</span><span class="seg" role="radiogroup" aria-labelledby="level-lab">${([['', 'Standard'], ['senior', 'Senior analyst']] as const).map(([v, l]) => `<button type="button" role="radio" data-level="${v}" aria-checked="${senior === !!v}" class="${senior === !!v ? 'on' : ''}">${l}</button>`).join('')}</span></div><p role="status">${about(senior)}</p></div>` : '';
    // Before the first case is closed the choice of difficulty means nothing yet, so it waits under the files.
    const closedAny = seasons.some((s) => s.closed > 0);
    return this.screenWith(`
      <div class="select-screen wall-screen">
        ${seasons.map((s, i) => (head.rooms?.[s.name] ? `<img class="room" data-wall="${i}" src="${head.rooms[s.name]}" alt=""${i === open ? '' : ' hidden'}>` : '')).join('')}
        <div class="wall-head page-head">
          ${this.backBtn}
          <h2${head.note ? ' class="long"' : ''}>${esc(head.title)}</h2>
          ${closedAny ? level : ''}
        </div>
        ${head.note ? `<p class="note">${esc(head.note)}</p>` : ''}
        ${head.review ? `<button type="button" data-go="review" class="review-card"><span class="ic" aria-hidden="true">📊</span><span class="t">The Monday Slide Review</span><span class="d">${esc(head.review)}</span></button>` : ''}
        <div class="wall-tabs" role="tablist" aria-label="Seasons">${seasons.map((s, i) => `<button type="button" role="tab" id="tab-${i}" data-wall="${i}" aria-controls="wall-${i}" aria-selected="${i === open}" tabindex="${i === open ? 0 : -1}">${esc(s.short)} <small>${s.closed}/${s.list.length}<span class="sr-only"> closed</span></small></button>`).join('')}</div>
        ${seasons.map((s, i) => `<section class="wall" role="tabpanel" id="wall-${i}" data-wall="${i}" aria-labelledby="tab-${i}"${i === open ? '' : ' hidden'}>
          <div class="kicker">${esc(s.line ?? s.short)}${s.whole ? ' <span class="shut">Season closed</span>' : ''}</div>
          <div class="cases">${s.list.map(card).join('')}</div>
        </section>`).join('')}
        ${closedAny ? '' : level}
      </div>`, (root) => this.wireWall(root, about));
  }

  private wireWall(root: HTMLElement, about: (senior: boolean) => string) {
    const screen = root.querySelector<HTMLElement>('.wall-screen')!;
    const tabs = [...screen.querySelectorAll<HTMLElement>('[role=tab]')];
    // The string is drawn from where the files hang, so it is drawn again whenever they move.
    const string = (board: HTMLElement) => {
      board.querySelectorAll('.string').forEach((x) => x.remove());
      const files = [...board.querySelectorAll<HTMLElement>('.case')];
      const at = files.map((f) => [f.offsetLeft + f.offsetWidth / 2, f.offsetTop + 4] as const);
      let front = '', behind = '';
      files.slice(1).forEach((f, i) => {
        const [x1, y1] = at[i]!, [x2, y2] = at[i + 1]!;
        const row = Math.abs(y1 - y2) < 8;
        const path = `<path class="${files[i]!.classList.contains('done') && !f.classList.contains('locked') ? '' : 'loose'}" d="M${x1} ${y1}Q${(x1 + x2) / 2} ${(y1 + y2) / 2 + (row ? 20 : 0)} ${x2} ${y2}"/>`;
        // Along a row the string hangs in front of the files. To the next row it goes behind them.
        if (row) front += path;
        else behind += path;
      });
      const svg = (cls: string, d: string) => (d ? `<svg class="string ${cls}" aria-hidden="true">${d}</svg>` : '');
      board.insertAdjacentHTML('beforeend', svg('behind', behind) + svg('front', front));
    };
    const watch = new ResizeObserver((all) => all.forEach((x) => string(x.target as HTMLElement)));
    screen.querySelectorAll<HTMLElement>('.cases').forEach((b) => watch.observe(b));
    const show = (n: number) => {
      tabs.forEach((t, i) => {
        t.setAttribute('aria-selected', String(i === n));
        t.tabIndex = i === n ? 0 : -1;
      });
      screen.querySelectorAll<HTMLElement>('.wall, .room').forEach((x) => (x.hidden = x.dataset.wall !== String(n)));
      tabs[n]!.scrollIntoView({ block: 'nearest', inline: 'center' });
    };
    screen.addEventListener('click', (e) => {
      const b = (e.target as HTMLElement).closest<HTMLElement>('[role=tab], [data-level]');
      if (!b) return;
      play('tick');
      if (b.dataset.level === undefined) return show(tabs.indexOf(b));
      this.store.setSettings({ difficulty: b.dataset.level === 'senior' ? 'senior' : undefined });
      screen.querySelectorAll<HTMLElement>('[data-level]').forEach((x) => {
        x.classList.toggle('on', x === b);
        x.setAttribute('aria-checked', String(x === b));
      });
      screen.querySelector('.level p')!.textContent = about(b.dataset.level === 'senior');
    });
    screen.querySelector('.wall-tabs')!.addEventListener('keydown', (ev) => {
      const e = ev as KeyboardEvent;
      const i = tabs.indexOf(e.target as HTMLElement);
      const to = { ArrowRight: (i + 1) % tabs.length, ArrowLeft: (i + tabs.length - 1) % tabs.length, Home: 0, End: tabs.length - 1 }[e.key];
      if (i < 0 || to === undefined) return;
      e.preventDefault();
      show(to);
      tabs[to]!.focus();
    });
  }

  /**
   * A closed case's file: how it went, and its parts, so a player can go back to one scene (or to where the extras they
   * missed are) without playing the rest. Resolves with "start", "part:N" or "back".
   */
  caseFile(f: { id: string; label: string; title: string; tagline: string; best: number; max: number; culprit?: string; senior?: boolean; fix?: string; extras?: [number, number]; parts: { kind: string; text: string; missing: number }[]; /** This case has a saved game, which a new run replaces. */ saved?: boolean }): Promise<string> {
    const grade = f.best ? RATINGS[Math.round((f.best / f.max) * 5)] : undefined;
    const facts = [
      grade ? `<div><dt>Verdict</dt><dd>${esc(grade)} · Credibility ${f.best} of ${f.max}${f.senior ? ' · closed on Senior' : ''}</dd></div>` : '',
      f.culprit ? `<div><dt>Culprit</dt><dd>${esc(f.culprit)}</dd></div>` : '',
      f.fix ? `<div><dt>Shipped</dt><dd>${esc(f.fix)}</dd></div>` : '',
      f.extras ? `<div><dt>Extras</dt><dd>${f.extras[0]} of ${f.extras[1]} found</dd></div>` : '',
    ].join('');
    return this.screenWith(`
      <div class="select-screen file-screen">
        ${this.behind(coverArt(f.id))}
        ${this.pageHead(f.title, `Case ${esc(f.label)} · closed`, true)}
        <div class="cols"><div class="sum">
        ${coverImg(f.id)}
        <p class="note">${esc(f.tagline)}</p>
        ${facts ? `<dl class="facts">${facts}</dl>` : ''}
        ${f.saved ? '<p class="fine">You have a saved game in this case. Playing from here replaces it.</p>' : ''}
        <button type="button" data-go="start" class="again" data-autofocus>Play from the start</button>
        </div><div class="go">
        <h3 id="parts-h">Or go to a part</h3>
        <p class="fine">Full Credibility, and everything you would hold by then. Your grade stays as it is.</p>
        <ol class="parts" aria-labelledby="parts-h">${f.parts.map((p, i) => `<li><button type="button" data-go="part:${i}"><span class="n" aria-hidden="true">${i + 1}</span><span class="k">${esc(p.kind)}</span><span class="x">${esc(p.text)}</span>${p.missing ? `<span class="left">★ ${p.missing} extra${p.missing === 1 ? '' : 's'} to find</span>` : ''}</button></li>`).join('')}</ol>
        </div></div>
      </div>`);
  }

  async settingsScreen() {
    // From the title there is no game behind the sheet: show the menus' background, not an empty courtroom.
    document.body.classList.add('bare');
    this.openSettings();
    await new Promise<void>((r) => {
      const obs = new MutationObserver(() => {
        if (this.sheet.hidden) {
          obs.disconnect();
          r();
        }
      });
      obs.observe(this.sheet, { attributes: true, attributeFilter: ['hidden'] });
    });
    document.body.classList.remove('bare');
  }

  /** The Data Dictionary: one entry per closed case. Locked entries only show a blank. */
  async dictionary(entries: { label: string; entry: DictEntry | null }[], overheard?: { heard: { label: string; word: string; who: string; text: string }[]; total: number }) {
    const heard = overheard?.heard ?? [];
    await this.screenWith(`
      <div class="select-screen dict-screen">
        ${this.behind(backgroundArt('finance'))}
        ${this.pageHead('Data Dictionary', `${entries.filter((e) => e.entry).length} of ${entries.length} terms defined.${entries.some((e) => !e.entry) ? ' Close a case to define its term.' : ''}`)}
        <dl class="dict">
          ${entries.map((e) => (e.entry ? `<div class="entry"><dt>${esc(e.entry.term)} <small>${esc(e.label)}</small></dt><dd>${esc(e.entry.def)}</dd></div>` : `<div class="entry locked"><dt>? ? ? <small>${esc(e.label)}</small></dt><dd>Undefined. Like most of the metrics.</dd></div>`)).join('')}
        </dl>
        ${overheard ? `
        <h3 class="overheard-h">Overheard <span class="prog">${heard.length} of ${overheard.total}</span></h3>
        <p class="note">Definitions witnesses gave on the stand, when you made them. Tap an underlined word in a statement to hear one.</p>
        <ul class="overheard">${heard.length ? heard.map((h) => `<li><q>${esc(h.text)}</q><span>${esc(h.who)}, defining “${esc(h.word)}” · ${esc(h.label)}</span></li>`).join('') : '<li class="none">Nothing overheard yet. Witnesses start defining things in Series AI.</li>'}</ul>` : ''}
      </div>`);
  }

  /**
   * The Org Chart: everyone in the game, by team. People the player has met show their art, a "Reports to"
   * line and their bio, with a button for each outfit they have been seen in. The rest are silhouettes,
   * with the case they first turn up in.
   */
  async orgChart(org: OrgTeam[], cast: Record<string, Character>, met: Set<string>, firstSeen: (ids: string[]) => string) {
    const face = (c: Character) => {
      const a = artFor(c, 'normal');
      return a ? `<img src="${a.still}" alt="" loading="lazy"${c.filter ? ` style="filter:${c.filter}"` : ''}>` : portraitSVG(c.look, 'normal');
    };
    let total = 0;
    let known = 0;
    const card = (p: OrgTeam['people'][number]) => {
      total++;
      const seen = p.looks.filter(([id]) => met.has(id));
      const base = cast[p.looks[0]![0]]!;
      if (!seen.length) {
        return `<div class="person locked"><div class="face">${face(base)}</div><div class="info"><div class="nm">? ? ?</div><div class="ttl">${esc(firstSeen(p.looks.map(([id]) => id)))}</div></div></div>`;
      }
      known++;
      const first = cast[seen[0]![0]]!;
      const looks = p.looks.length > 1
        ? `<div class="looks" role="group" aria-label="Outfits">${p.looks.map(([id, label]) => (met.has(id) ? `<button type="button" class="look${id === seen[0]![0] ? ' on' : ''}" data-look="${esc(id)}" aria-pressed="${id === seen[0]![0]}">${esc(label)}</button>` : '<span class="look locked" title="Not seen yet">?</span>')).join('')}</div>`
        : '';
      return `<div class="person" data-person="${esc(p.looks[0]![0])}">
        <div class="face">${face(first)}</div>
        <div class="info">
          <div class="nm">${esc(first.name)}</div>
          <div class="ttl">${esc(first.title)}</div>
          <div class="rep">${esc(p.reports)}</div>
          <p class="bio">${esc(BIOS[first.id] ?? '')}</p>
          ${looks}
        </div>
      </div>`;
    };
    const teams = org.map((t) => `<section class="team"><div class="kicker">${esc(t.team)}</div><p class="tnote">${esc(t.note)}</p><div class="people">${t.people.map(card).join('')}</div></section>`).join('');
    await this.screenWith(`
      <div class="select-screen org-screen">
        ${this.behind(backgroundArt('bullpen'))}
        ${this.pageHead('Org Chart', `Everyone you have met <span class="prog">${known} of ${total}</span>`)}
        <p class="note">${known < total ? 'Close cases to meet more people. ' : ''}Tap an outfit to see it.</p>
        ${teams}
      </div>`, (root) => {
      // Outfits swap the picture, title and bio in place. The listener goes on this screen's content, not on
      // #screen itself, which outlives it: one there would pile up with every visit.
      root.querySelector('.org-screen')!.addEventListener('click', (e) => {
        const b = (e.target as HTMLElement).closest<HTMLButtonElement>('button.look');
        if (!b) return;
        const c = cast[b.dataset.look!];
        const card = b.closest<HTMLElement>('.person');
        if (!c || !card) return;
        play('select');
        card.querySelector('.face')!.innerHTML = face(c);
        card.querySelector('.nm')!.textContent = c.name;
        card.querySelector('.ttl')!.textContent = c.title;
        card.querySelector('.bio')!.textContent = BIOS[c.id] ?? '';
        card.querySelectorAll('button.look').forEach((x) => {
          x.classList.toggle('on', x === b);
          x.setAttribute('aria-pressed', String(x === b));
        });
      });
    });
  }

  /** The verdict screen: stamp, action items, a grade and any new dictionary entry. */
  /** The closing roll: a sprint retro. Sections arrive one after another. */
  async credits(title: string, sections: { heading: string; lines: string[] }[], sign: string) {
    this.setGoal(null);
    let n = 0;
    await this.screenWith(`
      <div class="credits">
        <div class="kicker">The hidden ending</div>
        <h1>${esc(title)}</h1>
        ${sections.map((sec) => `<section style="animation-delay:${0.5 + n++ * 0.9}s"><h2>${esc(sec.heading)}</h2><ul>${sec.lines.map((l) => `<li>${esc(l)}</li>`).join('')}</ul></section>`).join('')}
        <p class="sign" style="animation-delay:${0.5 + n * 0.9}s">${esc(sign)}</p>
        <div class="menu" style="animation-delay:${1 + n * 0.9}s"><button type="button" class="primary" data-go="ok">Back to the title</button></div>
        <p class="fine" style="animation-delay:${1.4 + n * 0.9}s">${NOT_AFFILIATED}</p>
      </div>`);
  }

  /**
   * The verdict screen. With `choices`, the player must pick one action item to really ship;
   * the promise resolves with its id (otherwise null).
   */
  /**
   * The verdict, said out loud in the room: the words land one at a time with the gavel, and then the gallery is on its
   * feet. A tap goes straight on. The results page comes next (`caseClosed`).
   */
  async verdict(title: string, judge: Character | null = null) {
    this.checkQuit();
    if (this.skipping) return;
    const [main, aside] = ruling(title);
    const words = main.split(' ');
    const box = document.createElement('div');
    box.className = 'verdict';
    // The results page has the same words as its heading, where a screen reader finds them.
    box.setAttribute('aria-hidden', 'true');
    box.innerHTML = `<div class="words">${words.map((w) => `<b>${esc(w)}</b>`).join(' ')}</div>${aside ? `<div class="aside">${esc(aside)}</div>` : ''}<div class="confetti"></div>`;
    el('#app').appendChild(box);
    let over = false;
    const pause = (ms: number) => new Promise<void>((resolve, reject) => {
      if (over) return resolve();
      const off = () => {
        clearTimeout(t);
        box.removeEventListener('click', tap);
        window.removeEventListener('keydown', key, true);
        this.waits.delete(stop);
      };
      const done = () => {
        off();
        resolve();
      };
      const tap = () => {
        over = true;
        done();
      };
      const key = (e: KeyboardEvent) => {
        if (e.ctrlKey || e.metaKey || e.altKey || e.key === 'Tab') return;
        e.preventDefault();
        e.stopPropagation();
        if (!e.repeat) tap();
      };
      const stop = () => {
        off();
        reject(new Quit());
      };
      const t = window.setTimeout(done, ms);
      box.addEventListener('click', tap);
      window.addEventListener('keydown', key, true);
      this.waits.add(stop);
    });
    try {
      setMusic(null);
      this.camera.move(0.9, 0.8);
      const mouth = judge ? heard(callVoice(judge)) : '';
      preloadVoices([spokenKey(mouth, main), spokenKey(mouth, aside.slice(1, -1))]);
      await pause(650);
      // Whoever presides says it, and the words land as they are said.
      const said = !over && mouth ? this.voice(await speak(spokenKey(mouth, main))) : null;
      const beat = said ? Math.min(620, Math.max(300, (said.seconds * 1000) / words.length)) : 460;
      for (const [i, b] of [...box.querySelectorAll('b')].entries()) {
        if (over) break;
        b.classList.add('on');
        play('gavel');
        this.shake();
        this.buzz(40);
        if (i === words.length - 1) {
          this.doFlash('white');
          play('verdict');
        }
        await pause(i === words.length - 1 ? Math.max(420, this.speech ? this.speech.until - performance.now() + 120 : 0) : beat);
      }
      if (over) return;
      // The remark after it, before anybody claps.
      const dry = aside && mouth ? await speak(spokenKey(mouth, aside.slice(1, -1))) : null;
      if (dry) {
        box.classList.add('aside-on');
        this.voice(dry);
        await pause(dry.seconds * 1000 + 200);
        if (over) return;
      }
      play('applause');
      box.classList.add('cheer');
      box.querySelector('.confetti')!.innerHTML = confetti(44);
      await pause(1700);
    } finally {
      this.hush();
      box.remove();
    }
  }

  async caseClosed(
    title: string,
    text: string,
    credibility: number,
    max: number,
    entry: DictEntry | null,
    more: {
      extras: { found: number; total: number; missed: string[] } | null;
      choices: { id: string; label: string }[] | null;
      chosen: string | null;
      /** The run started at a part of the case, so the grade is not kept. */
      part?: boolean;
      /** The case that is open after this one, and where the other button goes. */
      next?: { label: string; title: string } | null;
      back?: string;
      /** For the shareable verdict card. */
      share?: { who: Character; caseTitle: string; label: string; line: string };
    } = { extras: null, choices: null, chosen: null },
  ): Promise<{ fix: string | null; next: boolean }> {
    this.setGoal(null);
    setHeartbeat(false);
    setMusic('verdict');
    // The case list comes next, not the title: room tone and Skip stop here, or they would carry over to it.
    setAmbience(null);
    this.setSkip(false);
    // A verdict without a scratch gets its bells, once the gallery has had its say (`verdict`).
    if (credibility === max && !more.part) window.setTimeout(() => play('perfect'), 700);
    const [main, aside] = ruling(title);
    const x = more.extras;
    const extras = x ? `<p class="extras">★ Extras found: <b>${x.found} of ${x.total}</b>${x.missed.length ? `. Still out there: ${esc([...new Set(x.missed)].map((m) => (x.missed.filter((y) => y === m).length > 1 ? `${x.missed.filter((y) => y === m).length} × ${m}` : m)).join(', '))}.` : ' ✓'}</p>` : '';
    // On to the next case from here. An action item is shipped first, where there is one to choose.
    let fix = more.chosen;
    const menu = `<div class="menu"${more.choices && !fix ? ' hidden' : ''}>
        ${more.next ? `<button type="button" data-go="next" class="primary">Next case ▶<small>${esc(more.next.label)}: ${esc(more.next.title)}</small></button>` : ''}
        <button type="button" data-go="ok"${more.next ? '' : ' class="primary"'}>${esc(more.back ?? 'Back to title')}</button></div>`;
    const ship = more.choices
      ? `<div class="ship"><p>Pick <b>one</b> to actually ship this sprint. A later case will remember.</p>${more.choices.map((c) => `<button type="button" data-fix="${esc(c.id)}" aria-pressed="${c.id === more.chosen}" class="${c.id === more.chosen ? 'was' : ''}">${esc(c.label)}${c.id === more.chosen ? ' <small>(shipped last time)</small>' : ''}</button>`).join('')}</div>`
      : '';
    // "Action items: A (owner). B (owner)." becomes a checklist. The last item is never anybody's.
    const items = text.replace(/^Action items:\s*/i, '').split(/(?<=\))\.\s*/).map((s) => s.trim().replace(/\.$/, '')).filter(Boolean);
    // Whoever the player was stands beside the result, and looks as it went.
    const hero = more.share?.who;
    const cheer = hero && artFor(hero, credibility / max >= 0.6 ? 'happy' : 'normal')?.still;
    const go = await this.screenWith(`
      <div class="msg-screen win closed">
        ${this.behind(this.roomArt('overview')[0] ?? backgroundArt('overview'))}
        ${cheer ? `<img class="stands" src="${cheer}" alt="">` : ''}
        <div class="ruling">
        <div class="kicker">Case closed</div>
        <h1 tabindex="-1" data-autofocus>${esc(main)}${aside ? ` <small>${esc(aside)}</small>` : ''}</h1>
        <div class="grade"><span class="bars">${'<i class="on"></i>'.repeat(credibility)}${'<i></i>'.repeat(max - credibility)}</span><b>${esc(RATINGS[Math.round((credibility / max) * 5)] ?? '')}</b><small>${more.part ? 'Played from a part of the case, so your grade stays as it was' : `Credibility ${credibility} of ${max}`}</small></div>
        ${entry ? `<p class="unlock">📖 New in your Data Dictionary: <b>${esc(entry.term)}</b></p>` : ''}
        ${extras}
        ${more.share && !more.part ? '<button type="button" class="share-verdict">📸 Share this verdict</button>' : ''}
        </div>
        <div class="next">
        <ul class="actions"><li class="head">Action items</li>${items.map((it, i) => `<li class="${i === items.length - 1 ? 'open' : ''}">${esc(it)}</li>`).join('')}</ul>
        ${ship}
        ${menu}
        </div>
        <div class="confetti" aria-hidden="true">${confetti(28)}</div>
      </div>`, (root) => {
      root.querySelectorAll<HTMLButtonElement>('.ship button').forEach((b, _, all) => b.addEventListener('click', () => {
        fix = b.dataset.fix!;
        all.forEach((x) => {
          x.classList.toggle('was', x === b);
          x.setAttribute('aria-pressed', String(x === b));
        });
        play('stamp');
        const next = root.querySelector<HTMLElement>('.next .menu')!;
        next.hidden = false;
        next.querySelector<HTMLElement>('button')!.focus();
      }));
      const btn = root.querySelector<HTMLButtonElement>('.share-verdict');
      if (!btn || !more.share) return;
      btn.addEventListener('click', async () => {
        btn.disabled = true;
        try {
          await this.shareVerdict({ ...more.share!, title, credibility, max, extras: x });
          btn.textContent = '📸 Shared';
        } catch (e) {
          // Closing the share sheet is not a failure.
          btn.textContent = (e as Error)?.name === 'AbortError' ? '📸 Share this verdict' : '📸 Could not share. Try again';
        }
        btn.disabled = false;
      });
    });
    return { fix: more.choices ? fix : null, next: go === 'next' };
  }

  /**
   * A picture of the verdict, drawn as a post in a team chat: who closed it, the grade, the extras and one line,
   * with reactions. Shared through the phone's share sheet where there is one, else downloaded.
   */
  private async shareVerdict(v: { who: Character; caseTitle: string; label: string; line: string; title: string; credibility: number; max: number; extras: { found: number; total: number } | null }) {
    const W = 1200;
    const H = 630;
    const cv = document.createElement('canvas');
    cv.width = W;
    cv.height = H;
    const g = cv.getContext('2d')!;
    await document.fonts?.ready;
    const body = "'Nunito', system-ui, sans-serif";
    // The room: the dark chat app, a channel header, one post.
    g.fillStyle = '#1a1d21';
    g.fillRect(0, 0, W, H);
    g.fillStyle = '#222529';
    g.fillRect(0, 0, W, 78);
    g.fillStyle = '#e8e8e8';
    g.font = `800 30px ${body}`;
    g.fillText('# wins', 40, 50);
    g.fillStyle = '#9a9b9e';
    g.font = `600 22px ${body}`;
    g.fillText('Mostly ducks. Occasionally numbers.', 160, 50);
    // Avatar: the player's own art, cropped to the face, else a coloured initial.
    const ax = 40;
    const ay = 112;
    const as = 96;
    g.save();
    g.beginPath();
    g.roundRect(ax, ay, as, as, 14);
    g.clip();
    g.fillStyle = v.who.color;
    g.fillRect(ax, ay, as, as);
    const art = artFor(v.who, 'happy') ?? artFor(v.who, 'normal');
    let drew = false;
    if (art) {
      const img = new Image();
      img.src = art.still;
      try {
        await img.decode();
        // Sprites are drawn as a bust: the head sits at the top middle, about two-fifths of the width across.
        const w = img.naturalWidth;
        const s = w * 0.42;
        g.drawImage(img, w / 2 - s / 2, img.naturalHeight * 0.045, s, s, ax, ay, as, as);
        drew = true;
      } catch {
        drew = false;
      }
    }
    if (!drew) {
      g.fillStyle = '#fff';
      g.font = `900 52px ${body}`;
      g.fillText(v.who.name[0] ?? '?', ax + 30, ay + 66);
    }
    g.restore();
    const tx = ax + as + 24;
    g.fillStyle = '#fff';
    g.font = `900 30px ${body}`;
    g.fillText(v.who.name, tx, ay + 30);
    const nw = g.measureText(v.who.name).width;
    g.fillStyle = '#9a9b9e';
    g.font = `600 22px ${body}`;
    g.fillText(new Date().toLocaleTimeString([], { hour: 'numeric', minute: '2-digit' }), tx + nw + 16, ay + 30);
    // The post.
    const wrap = (text: string, x: number, y: number, max: number, lh: number) => {
      let line = '';
      for (const w of text.split(' ')) {
        const t = line ? `${line} ${w}` : w;
        if (g.measureText(t).width > max && line) {
          g.fillText(line, x, y);
          y += lh;
          line = w;
        } else line = t;
      }
      g.fillText(line, x, y);
      return y + lh;
    };
    g.fillStyle = '#d1d2d3';
    g.font = `700 30px ${body}`;
    let y = wrap(`Closed Case ${v.label}: ${v.caseTitle}`, tx, ay + 74, W - tx - 40, 40);
    g.fillStyle = '#ffd43b';
    g.font = `400 64px Bangers, Impact, sans-serif`;
    g.fillText(v.title, tx, y + 34);
    y += 64;
    const rating = RATINGS[Math.round((v.credibility / v.max) * 5)] ?? '';
    g.fillStyle = '#d1d2d3';
    g.font = `700 26px ${body}`;
    g.fillText(`Grade: ${rating}  ·  Credibility ${v.credibility} of ${v.max}${v.extras ? `  ·  Extras ${v.extras.found} of ${v.extras.total}` : ''}`, tx, y + 12);
    y += 50;
    // The line, as a quote block.
    g.fillStyle = '#4a4d52';
    g.fillRect(tx, y - 4, 5, 76);
    g.fillStyle = '#b8b9bb';
    g.font = `italic 600 25px ${body}`;
    wrap(`“${v.line}”`, tx + 20, y + 26, W - tx - 80, 34);
    // Reactions.
    const chips: [string, number][] = [['🦆', 3], ['✅', 2], [v.credibility === v.max ? '🏆' : '📈', 1], ['👀', 4]];
    let cx = tx;
    const cy = H - 110;
    g.font = `700 24px ${body}`;
    for (const [e, n] of chips) {
      const w = 84;
      g.fillStyle = '#2b3a4a';
      g.strokeStyle = '#1d9bd1';
      g.lineWidth = 2;
      g.beginPath();
      g.roundRect(cx, cy, w, 44, 22);
      g.fill();
      g.stroke();
      g.fillStyle = '#e8e8e8';
      g.fillText(`${e} ${n}`, cx + 16, cy + 31);
      cx += w + 12;
    }
    g.fillStyle = '#6c6e72';
    g.font = `600 20px ${body}`;
    g.fillText('Ada Query: Analyst at Law', W - 290, H - 30);
    const blob = await new Promise<Blob>((res, rej) => cv.toBlob((b) => (b ? res(b) : rej(new Error('no image'))), 'image/png'));
    const name = `verdict-case-${v.label.replace(/[^\w-]+/g, '') || 'x'}.png`;
    const file = new File([blob], name, { type: 'image/png' });
    if (navigator.canShare?.({ files: [file] })) {
      await navigator.share({ files: [file], title: v.caseTitle, text: `${v.title} ${v.caseTitle}` });
      return;
    }
    this.download(blob, name);
  }

  private download(blob: Blob, name: string) {
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = name;
    document.body.append(a);
    a.click();
    a.remove();
    window.setTimeout(() => URL.revokeObjectURL(a.href), 4000);
  }

  /** A full-screen message such as a game over, with music of its own or none. */
  message(kicker: string, title: string, body: string, button: string, tone: 'win' | 'lose' = 'win', alt?: string, music: Track | null = null): Promise<string> {
    setHeartbeat(false);
    setMusic(music);
    return this.screenWith(`
      <div class="msg-screen ${tone}${music === 'gameover' ? ' over' : ''}">
        ${music === 'gameover' ? `${this.behind(this.roomArt('judge')[0] ?? backgroundArt('judge'))}${propArt('mug') ? `<img class="mug" src="${propArt('mug')}" alt="">` : ''}` : ''}
        <div class="kicker">${esc(kicker)}</div>
        <h1>${esc(title)}</h1>
        <p>${esc(body)}</p>
        <div class="menu">
          <button type="button" data-go="ok" class="primary">${esc(button)}</button>
          ${alt ? `<button type="button" data-go="alt">${esc(alt)}</button>` : ''}
        </div>
      </div>`);
  }

  /**
   * The crash screen: Hunch files an incident report blaming everything but the bug, and the data team
   * stamps a correction on it saying what really happened. "Regenerate response" swaps in another wrong
   * root cause; "Back to title" is the only way out. `detail` is the error message, for a bug report.
   */
  crash(hunch: Character, detail: string): Promise<string> {
    setHeartbeat(false);
    setMusic(null);
    setAmbience(null);
    const a = artFor(hunch, 'sweat') ?? artFor(hunch, 'normal');
    const face = a ? `<img src="${a.still}" alt="">` : portraitSVG(hunch.look, 'sweat');
    return this.screenWith(
      `
      <div class="crash-screen" role="alertdialog" aria-labelledby="crash-title" aria-describedby="crash-fix">
        <div class="report">
          <div class="face" aria-hidden="true">${face}</div>
          <div class="kicker">INCIDENT REPORT · compiled by Hunch</div>
          <h1 id="crash-title">Everything is fine.</h1>
          <p class="aside">“I checked.” <i>(It did not check.)</i></p>
          <dl>
            <dt>Root cause</dt><dd class="cause">${esc(CRASH_CAUSES[0]!)}</dd>
            <dt>Hunch adds</dt><dd class="adds">“Why would I deceive you?”</dd>
            <dt>Sources</dt><dd>[1] Incident Report: this one</dd>
          </dl>
          <p class="stamp" id="crash-fix"><b>Correction, from the data team:</b> it was our bug, not your data. Your progress was saved.</p>
          ${detail ? `<details><summary>Details for a bug report</summary><code>${esc(detail)}</code><p>Copy the line above into <a href="${BUG_FORM}" target="_blank" rel="noopener">a bug report on GitHub</a>.</p></details>` : ''}
        </div>
        <div class="menu">
          <button type="button" data-go="ok" class="primary">Back to title</button>
          <button type="button" data-go="regen" class="regen">Regenerate response</button>
        </div>
      </div>`,
      (root) => {
        let n = 0;
        // Styled like every menu button (data-go), but handled here: it never closes the screen.
        root.querySelector<HTMLButtonElement>('.regen')!.onclick = (e) => {
          e.stopPropagation();
          n = (n + 1) % CRASH_CAUSES.length;
          root.querySelector('.cause')!.textContent = CRASH_CAUSES[n]!;
          root.querySelector('.adds')!.textContent = n % 2 ? '“I always am being real.”' : '“Why would I deceive you?”';
          const r = root.querySelector<HTMLElement>('.report')!;
          r.classList.remove('again');
          void r.offsetWidth;
          r.classList.add('again');
        };
      },
    );
  }

  private warmed: HTMLImageElement[] = [];
  private battery: HTMLButtonElement | null = null;

  /**
   * Art is fetched the first time it is shown, which used to mean a sprite popping in
   * mid-sentence. This walks a case's script and fetches just that case's sprites and
   * backgrounds ahead of time, four at a time, in the order the script uses them.
   */
  preload(c: Case, spoken: string[] = []) {
    caseVoices([...spoken, ...shoutsOf(c).map((s) => s.key), ...reactionKeys(new Set(Object.values(c.cast).map(callVoice)))]);
    preloadMusic([trialTrack(c), 'reveal', 'puzzle']);
    const urls = new Set<string>();
    const place = (spot: Spot) => {
      for (const u of [backgroundArt(spot), deskArt(spot)]) if (u) urls.add(u);
    };
    // The rooms this case moves to, seat by seat.
    const sets = new Set<string>(c.set ? [c.set] : []);
    for (const s of c.steps) if (s.t === 'scene' && s.set) sets.add(s.set);
    for (const set of [...sets]) if (ROOM_BASE[set]) sets.add(ROOM_BASE[set]!);
    for (const set of sets) {
      const wide = backgroundArt(`${set}_overview`);
      if (wide) urls.add(wide);
    }
    for (const set of sets) for (const seat of ROOM_SEATS) for (const u of [backgroundArt(`${set}_${seat}`), backgroundArt(ROOM_WHOLE[set] ?? set), deskArt(`${set}_${seat}`), deskArt(`${ROOM_DESK[set] ?? set}_desk`), deskArt(ROOM_WHOLE[set] ?? set)]) if (u) urls.add(u);
    const sprite = (id: string, pose: Pose) => {
      const ch = c.cast[id];
      if (!ch) return;
      const a = artFor(ch, pose);
      if (a) {
        urls.add(a.still);
        if (a.talk) urls.add(a.talk);
      }
      place(c.spots?.[id] ?? ch.spot);
    };
    walkSteps(
      c.steps,
      (s) => {
        if (s.t === 'say') sprite(s.who, s.pose ?? 'normal');
        else if (s.t === 'scene') place(s.spot);
        else if (s.t === 'picture') {
          const src = revealArt(c.id);
          if (src) urls.add(src);
        } else if (s.t === 'cross') {
          sprite(s.witness, 'normal');
          place('witness');
        } else if (s.t === 'present' || s.t === 'locks' || s.t === 'reconcile' || s.t === 'chartcrime') sprite(s.who, 'think');
        else if (s.t === 'investigate') s.places.forEach((p) => place(p.spot));
      },
      (st) => {
        if (st.who) sprite(st.who, 'normal');
      },
    );
    // Last, because a gesture that is not here yet is only left out.
    const frames = new Set<string>();
    for (const id of peopleIn(c)) for (const g of GESTURES[id] ?? []) for (const u of gestureArt(id, g.name, g.ms.length)) frames.add(u);
    // The shot the case opens on comes first, and a title card waits for it.
    const first = new Set<string>();
    const seat = (spot: Spot) => {
      const [bg, desk] = this.roomArt(spot, c.set ?? null);
      for (const u of [bg ?? backgroundArt(spot), desk ?? deskArt(spot)]) if (u) first.add(u);
    };
    seat('overview');
    let spoke = 0;
    for (const s of c.steps.slice(0, 8)) {
      if (s.t === 'scene' && s.set === undefined) seat(s.spot);
      if (s.t !== 'say' || !c.cast[s.who] || spoke++ > 1) continue;
      const still = artFor(c.cast[s.who]!, s.pose ?? 'normal')?.still;
      if (still) first.add(still);
      seat(c.spots?.[s.who] ?? c.cast[s.who]!.spot);
    }
    const list = [...new Set([...first, ...urls]), ...frames];
    let missing = first.size;
    let arrived = () => {};
    this.opening = missing ? new Promise<void>((r) => (arrived = r)) : Promise.resolve();
    this.warmed = [];
    this.framesIn.clear();
    let i = 0;
    const next = () => {
      const u = list[i++];
      if (!u) return;
      const img = new Image();
      img.decoding = 'async';
      const settled = () => {
        if (first.has(u) && --missing === 0) arrived();
        next();
      };
      img.onload = () => {
        if (frames.has(u)) this.framesIn.add(u);
        settled();
      };
      img.onerror = settled;
      img.src = u;
      this.warmed.push(img);
    };
    for (let k = 0; k < 4; k++) next();
  }

  /** Gets the stage ready for a case. */
  beginCase(spot: Spot, seen: string[] = []) {
    this.inGame = true;
    this.rung.clear();
    this.gestured.clear();
    this.lines = 0;
    setMusic(null);
    this.setSkip(false);
    this.log = [];
    this.tipLater = null;
    this.leaving?.remove();
    this.leaving = null;
    this.spot = null;
    this.shown = null;
    this.portrait.innerHTML = '';
    this.text.textContent = '';
    this.nameplate.hidden = true;
    this.gallery.innerHTML = '';
    el('#slack .msgs').innerHTML = '';
    this.resetEvidence(seen);
    this.met.clear();
    this.setLocks(null, 0);
    document.getElementById('invest')?.remove();
    this.box.hidden = false;
    this.driveTab = 'evidence';
    this.setGoal(null);
    this.setSpot(spot);
  }

  // ================================================================ keyboard

  private onKey(e: KeyboardEvent) {
    const k = e.key.toLowerCase();
    // Ctrl+P, Cmd+L and friends belong to the browser.
    if (e.ctrlKey || e.metaKey || e.altKey) return;
    // A held-down letter is one press, not a string of hints or presses.
    if (e.repeat && k.length === 1 && k !== ' ') return;
    if (!this.screen.hidden) {
      if (e.key === 'Escape') this.screen.querySelector<HTMLElement>('.back[data-go=back]')?.click();
      return;
    }
    if (!this.sheet.hidden) {
      if (e.key === 'Escape') this.closeSheet();
      return;
    }
    if (!this.modal.hidden) {
      if (e.key === 'Escape') {
        if (this.modal.classList.contains('reading') && matchMedia(NARROW_DRIVE).matches) this.read(false);
        else this.closeDrive();
        return;
      }
      if (this.driveTab === 'people') return;
      if (e.key === 'Enter' && this.presentHandler) {
        // Enter presents only from the selected item (or with nothing focused). On any other button it just
        // presses that button, so tabbing to another item and pressing Enter selects it instead of presenting the old one.
        const a = document.activeElement as HTMLElement | null;
        const li = a?.closest<HTMLElement>('#modal li[data-id]');
        if (!a || a === document.body || (li && li.dataset.id === this.selected)) {
          e.preventDefault();
          this.presentBtn.click();
        }
        return;
      }
      if (this.modal.classList.contains('reading') && matchMedia(NARROW_DRIVE).matches) return;
      // Inside an item's detail the arrow keys belong to the detail: a table that scrolls, a chart control.
      if ((e.key === 'ArrowDown' || e.key === 'ArrowUp') && !this.detail.contains(document.activeElement)) {
        const i = this.evidence.findIndex((x) => x.id === this.selected);
        const n = this.evidence.length;
        this.select(this.evidence[(i + (e.key === 'ArrowDown' ? 1 : -1) + n) % n]?.id ?? null);
        e.preventDefault();
      }
      return;
    }
    if (k === 'l' && this.inGame) return this.openLog();
    if (k === 's' && this.inGame) return this.toggleSkip();
    if (k === 'a' && this.inGame) return this.toggleAuto();
    if (e.key === 'Escape' && this.inGame) return this.openSettings();
    if (this.actionHandler) {
      if (e.key === 'ArrowRight') return this.act('next');
      if (e.key === 'ArrowLeft') return this.act('prev');
      if (k === 'p') return this.act('press');
      if (k === 'w') return this.act('watch');
      if (k === 'd') return this.act('define');
      if (k === 'e') return this.act('present');
      if (k === 'h') return this.act('hint');
    } else if (k === 'e') {
      return this.openDrive();
    }
    // While a puzzle or the investigation is up, Enter and Space belong to the focused button.
    if (document.getElementById('puzzle') || document.getElementById('invest')) return;
    // So do they on any button reached with the keyboard (Tab to Press, then Enter). A button that only has focus
    // because it was clicked does not count, so Enter still moves the dialogue on after a click on the HUD.
    if ((e.target as HTMLElement | null)?.closest?.('button')?.matches(':focus-visible')) return;
    if (e.key === 'Enter' || e.key === ' ') {
      this.advanceHandler?.();
      e.preventDefault();
    }
  }
}

export type { UpcomingCase };
