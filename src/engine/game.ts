import { FILMS, SEASON_LINES } from '../data/films';
import type { Accuse, Case, Character, ChartCrime, CrossExam, Investigate, Intent, Join, Journey, Locks, Present, Presented, Reconcile, Reply, Spot, Statement, Step, Testify, Triage, Vote } from './types';
import { DICTIONARY } from '../data/dictionary';
import type { Checkpoint, Store } from './save';
import { answerKey, extrasOf, joinRows, journeyTabs, matches, MAX_CREDIBILITY, moved, pileKey, pollCounts, replyTo, scriptKey, SHOUTS, trialTrack } from './walk';
import { asks } from './parts';
import { seasonRecap } from './progress';
import { idleLine } from '../data/idle';
import { tipsFor } from '../data/tips';
import { isFinale, openingLines, presiding, spokenIn } from '../data/spoken';
import { CASES, MAIN_CASES, SEASONS } from '../data/cases';
import { Quit, type View } from '../ui/view';
import type { Track } from '../ui/audio';

/** Thrown when credibility hits zero. Play resumes from the last checkpoint. */
class GameOver extends Error {}

export { MAX_CREDIBILITY };

/** Runs a case script step by step. All pacing comes from awaiting the view. */
export class Game {
  private credibility = MAX_CREDIBILITY;
  private owned = new Set<string>();
  /** The character currently on the witness stand, if a cross-examination is running. */
  private witness: string | null = null;
  private retry: Checkpoint['retry'] = { step: 0, owned: [], spot: 'overview' };
  /** Testimonies already heard in full, so a retry does not replay them. */
  private heard = new Set<CrossExam>();
  /** Set while investigating: the place the player is in. */
  private here: Spot | null = null;
  /** Progress to pick an investigation back up from, when Continue lands inside one. */
  private resumeInv: Checkpoint['inv'];
  /** Wrong answers given so far in this case, by question. Kept through a game over and in the saved game. */
  private tried = new Map<string, Set<string>>();
  /** The case's one-time rescue has been used (see `Case.rescue`). */
  private rescued = false;
  /** This run began at a part of the case, not at its start (see `parts.ts`): the verdict keeps no grade. */
  private part = false;

  /** Tells, extra objections and thorough searches in this case, keyed by where they live. */
  private extras: ReturnType<typeof extrasOf>;
  /** Credibility this case starts with: 5, or fewer in New Game+. */
  private max: number;
  /** Extras, shipped fixes and dictionary entries belong to the original case, also when its New Game+ copy is played. */
  private baseId: string;
  /** The shape of this case's script, saved with every checkpoint (see `scriptKey`). */
  private script: string;

  /** The player chose "Next case" at the verdict. */
  onward = false;

  constructor(
    private view: View,
    private c: Case,
    private store: Store,
    /** Where the results page leads: the case after this one, and the name of the other button. */
    private after: { next: { label: string; title: string } | null; back: string } = { next: null, back: 'Back to title' },
  ) {
    this.extras = extrasOf(c);
    this.max = c.maxCredibility ?? MAX_CREDIBILITY;
    this.baseId = c.plusOf ?? c.id;
    this.script = scriptKey(c);
    this.credibility = this.max;
  }

  /**
   * A saved game made with this version of the case, with anything it no longer has dropped. Null when the
   * script has changed shape since (a game update added or removed a step), the save points past its end,
   * or the save is malformed.
   */
  private usable(saved: Checkpoint): Checkpoint | null {
    const n = this.c.steps.length;
    // A save mangled in storage is treated like one from an older version.
    if (!Array.isArray(saved.owned) || !saved.retry || !Array.isArray(saved.retry.owned)) return null;
    const cp = moved(this.c, saved);
    if (cp.script !== undefined && cp.script !== this.script) return null;
    if (!(cp.step >= 0 && cp.step < n && cp.retry.step >= 0 && cp.retry.step < n)) return null;
    const has = (id: string) => id in this.c.evidence;
    return { ...cp, owned: cp.owned.filter(has), retry: { ...cp.retry, owned: cp.retry.owned.filter(has) } };
  }

  /** Records an extra as found. Returns true the first time. */
  private find(key: Statement | Investigate, kind: string): boolean {
    const id = this.extras.idOf.get(key)?.find((i) => i.startsWith(kind));
    if (!id || this.store.foundOf(this.baseId).includes(id)) return false;
    this.store.addFound(this.baseId, id);
    return true;
  }

  /** One line on Continue, so a player back from a break knows where they are. */
  private async previously(cp: Checkpoint) {
    const s = this.c.steps[cp.step];
    const where =
      s?.t === 'cross' ? `you were cross-examining ${this.who(s.witness).name} ("${s.title}").`
      : s?.t === 'present' ? `${this.who(s.who).name} had asked you: "${s.prompt}"`
      : s?.t === 'locks' ? (s.style === 'whys' ? 'you were partway through the Five Whys.' : `${this.who(s.who).name} was declining your meetings.`)
      : s?.t === 'investigate' ? 'you were looking around for leads.'
      : s?.t === 'reconcile' ? 'you were reconciling two documents.'
      : s?.t === 'chartcrime' ? 'you were hunting the chart crime on a slide.'
      : s?.t === 'join' ? 'you were joining two tables.'
      : s?.t === 'testify' ? `you were on the witness stand, and ${this.who(s.who).name} was asking the questions.`
      : s?.t === 'vote' ? `the room was voting: "${s.title}".`
      : s?.t === 'accuse' ? 'you were about to make your accusation.'
      : s?.t === 'journey' ? `you were reading a customer's journey, card by card (${s.title}).`
      : s?.t === 'triage' ? 'you were sorting findings into Keep and Kill.'
      : s?.t === 'intent' ? `you were writing a goal for ${this.who(s.reader).name}, one phrase at a time.`
      : s?.t === 'credits' ? 'the verdict was in, and the retro was up next.'
      : s?.t === 'wrap' ? 'the verdict was in, and the season was closing.'
      : 'you were partway through.';
    await this.view.say(null, `(Previously, in ${this.c.title}: ${where} Credibility: ${cp.credibility} of ${this.max}.)`);
  }

  /** Plays the case to the verdict, from the start or from a saved checkpoint. `opening` is the first line of a run from a part, in place of "Previously". */
  async play(saved?: Checkpoint, opening?: string): Promise<void> {
    const from = saved && (this.usable(saved) ?? undefined);
    /** The saved game no longer fits this case: it starts over, and says why. */
    let restarted = !!saved && !from;
    let start = from;
    const opens = !from && !this.c.plusOf && CASES.find((c) => c.season === this.c.season)?.id === this.c.id;
    this.view.preload(this.c, [...spokenIn(this.c), ...(opens ? openingLines(this.c.season) : [])].map((l) => l.key));
    let resuming = !!from && from.step > 0;
    // The first case of a season opens on the season's title card.
    // The first time, a short scene leads into it.
    if (opens) {
      const scored = await this.film('open');
      await this.view.seasonCard(this.c.season, SEASONS[this.c.season], SEASON_LINES[this.c.season], scored);
      this.view.endFilm();
    }
    // A fresh start offers the pre-read. Replays offer it too: it is an extra like any other.
    if (!from && this.c.preread && !this.c.plusOf) {
      const ev = this.c.evidence[this.c.preread.evidence];
      if (ev && (await this.view.preread(ev, this.c.preread.minutes)) === 'read') this.store.addFound(this.baseId, 'preread');
    }
    // Every other fresh start opens on the case's own title card, over the room while its pictures arrive.
    if (!saved && !opens) {
      const label = `${SEASONS[this.c.season].split(' · ')[0]} · ${this.c.plusOf ? 'Case study' : 'Case'} ${this.c.label ?? this.c.number}`;
      await this.view.caseCard({ id: this.c.id, label, title: this.c.title, tagline: this.c.tagline });
    }
    // A fresh start of a main-game case gets a tip under the HUD while it opens.
    if (!from && !this.c.plusOf) this.view.tip(tipsFor(this.c.season)[Math.floor(Math.random() * tipsFor(this.c.season).length)]!);
    for (;;) {
      this.begin(start);
      try {
        if (resuming && opening) await this.view.say(null, opening);
        else if (resuming) await this.previously(from!);
        if (restarted) await this.view.say(null, `(${this.c.title} has changed since your game was saved, so it starts again from the top. Closed cases and extras are kept.)`);
        resuming = restarted = false;
        await this.runTop(start?.step ?? 0);
        this.store.complete(this.c.id);
        return;
      } catch (e) {
        if (!(e instanceof GameOver)) throw e;
        this.view.setGoal(null);
        start = this.retryCheckpoint();
        // Saved first, so "Back to title" and Continue also resume from the retry point.
        this.store.setCheckpoint(start);
        this.view.sfx('gameover');
        const choice = await this.view.message(
          'Credibility: 0',
          "Let's circle back.",
          `Skyler has moved this to a 30-minute "Sync". It could have been an email.\n\nYou'll restart at the beginning of this testimony with full Credibility. Tip: "Ask ${this.who(this.c.sidekick).name.replace(/^Data /, '').split(' ')[0]}" gets more useful each time${this.c.hintCost ? ', though each hint costs a bar here' : ''}.`,
          'Try again',
          'lose',
          'Back to title',
          'gameover',
        );
        if (choice === 'alt') throw new Quit();
      }
    }
  }

  /** Where a game over sends the player: the start of the current question, with full Credibility. */
  private retryCheckpoint(): Checkpoint {
    return {
      caseId: this.c.id,
      step: this.retry.step,
      credibility: this.max,
      owned: this.retry.owned,
      seen: this.view.seenIds,
      spot: this.retry.spot,
      retry: this.retry,
      tried: this.triedRecord(),
      rescued: this.rescued,
      ...(this.part ? { part: true } : {}),
      script: this.script,
    };
  }

  private begin(from?: Checkpoint) {
    this.track = null;
    this.credibility = from?.credibility ?? this.max;
    this.owned = new Set(from?.owned ?? this.c.startingEvidence);
    this.retry = from?.retry ?? { step: 0, owned: [...this.owned], spot: 'overview' };
    this.resumeInv = from?.inv;
    this.tried = new Map(Object.entries(from?.tried ?? {}).map(([k, v]) => [k, new Set(v)]));
    this.rescued = !!from?.rescued;
    this.part = !!from?.part;
    this.view.setRescued(this.rescued);
    this.witness = null;
    // The room is whatever the last scene before the resume point set it to.
    let room: string | null = this.c.set ?? null;
    for (const s of this.c.steps.slice(0, from?.step ?? 0)) if (s.t === 'scene' && s.set !== undefined) room = s.set;
    this.view.setRoom(room);
    // Season and lighting first: beginCase draws the opening room, and that picture needs both.
    this.view.setSeason(this.c.season);
    this.view.setMood(this.c.mood ?? null);
    this.view.beginCase(from?.spot ?? 'overview', from?.seen ?? []);
    this.view.setSidekick(this.who(this.c.sidekick).name);
    this.view.setCredibility(this.credibility, this.max);
    this.syncEvidence();
  }

  /** Top-level steps are save points. */
  private async runTop(from: number) {
    for (let i = from; i < this.c.steps.length; i++) {
      const s = this.c.steps[i]!;
      if (asks(this.c, s)) this.retry = { step: i, owned: [...this.owned], spot: this.view.currentSpot };
      this.store.setCheckpoint({
        caseId: this.c.id,
        step: i,
        credibility: this.credibility,
        owned: [...this.owned],
        seen: this.view.seenIds,
        spot: this.view.currentSpot,
        retry: this.retry,
        tried: this.triedRecord(),
        rescued: this.rescued,
        ...(this.part ? { part: true } : {}),
        ...(this.c.senior ? { senior: true } : {}),
        script: this.script,
        // Only the step being resumed keeps its investigation progress.
        ...(i === from && this.resumeInv ? { inv: this.resumeInv } : {}),
      });
      await this.step(s);
    }
  }

  private who(id: string): Character {
    const ch = this.c.cast[id];
    if (!ch) throw new Error(`Unknown character "${id}" in case ${this.c.id}`);
    return ch;
  }

  /** Where the camera finds a character: the witness stand while testifying, else their seat. */
  private spotOf(id: string, override?: Spot): Spot {
    if (override) return override;
    // During an investigation everyone is wherever the player is standing.
    if (this.here) return this.here;
    if (id === this.witness) return 'witness';
    if (this.c.spots?.[id]) return this.c.spots[id]!;
    return this.who(id).spot;
  }

  private syncEvidence() {
    this.view.setEvidence([...this.owned].map((id) => {
      const ev = this.c.evidence[id];
      if (!ev) throw new Error(`Unknown evidence "${id}" in case ${this.c.id}`);
      return ev;
    }));
  }

  private async run(steps: Step[]) {
    for (const s of steps) await this.step(s);
  }

  /** A season's opening or closing scene, the first time only: replays go straight on, and the Gallery has it. */
  private async film(which: 'open' | 'close'): Promise<boolean> {
    const name = `${this.c.season}_${which}`;
    if (this.store.gagSeen(`film:${name}`)) return false;
    const whole = await this.view.film(name, FILMS[this.c.season][which], `${SEASONS[this.c.season]}: ${which === 'open' ? 'opening' : 'closing'} scene`);
    this.store.markGag(`film:${name}`);
    return whole;
  }

  /** The music playing now, so a puzzle in the middle of something hands it back afterwards. */
  private track: Track | null = null;
  private setTrack(track: Track | null) {
    this.track = track;
    this.view.setMusic(track);
  }
  /** The beat before the shout that breaks a testimony: the music stops. */
  private async quiet(witness: Character) {
    this.setTrack(null);
    await this.view.tension(witness, isFinale(this.c));
  }
  private async scored(track: Track, play: () => Promise<void>): Promise<void> {
    const before = this.track;
    this.setTrack(track);
    try {
      await play();
    } finally {
      this.setTrack(before);
    }
  }

  private async step(s: Step): Promise<void> {
    switch (s.t) {
      case 'scene':
        if (s.set !== undefined) this.view.setRoom(s.set);
        this.view.setSpot(s.spot);
        return;
      case 'narrate':
        return this.view.say(null, s.text);
      case 'say':
        return this.view.say(this.who(s.who), s.text, s.pose ?? 'normal', this.spotOf(s.who, s.spot), s.error);
      case 'slack':
        return this.view.slack(this.who(s.who), s.text, s.channel);
      case 'shout':
        return this.view.shout(this.who(s.who), s.text, this.spotOf(s.who));
      case 'react':
        // First names only, like a reaction tooltip. An id that is not in the cast is shown as written ("?").
        return this.view.react(s.emoji, s.by?.map((id) => (this.c.cast[id]?.name ?? id).replace(/^Data /, '').split(' ')[0]!));
      case 'picture':
        return this.view.picture(this.baseId, s);
      case 'gain': {
        // Handing over something the player already holds is not news.
        if (this.owned.has(s.evidence)) return;
        this.owned.add(s.evidence);
        this.syncEvidence();
        const ev = this.c.evidence[s.evidence];
        this.view.sfx('gain');
        return this.view.say(null, s.text ?? `${ev?.icon ?? '📎'} ${ev?.name ?? s.evidence} added to your Evidence Drive.`);
      }
      case 'update': {
        this.owned.delete(s.from);
        this.owned.add(s.to);
        this.syncEvidence();
        const ev = this.c.evidence[s.to];
        this.view.sfx('update');
        return this.view.say(null, s.text ?? `🔄 ${ev?.name ?? s.to} was updated in your Evidence Drive.`);
      }
      case 'cross':
        return this.cross(s);
      case 'present':
        // A question in the middle of something keeps the music it came in on.
        return this.track ? this.present(s) : this.scored('puzzle', () => this.present(s));
      case 'locks':
        return this.scored(s.style === 'whys' ? 'reveal' : trialTrack(this.c), () => this.locks(s));
      case 'investigate':
        return this.scored('investigate', () => this.investigate(s));
      case 'reconcile':
        return this.scored('puzzle', () => this.reconcile(s));
      case 'chartcrime':
        return this.scored('puzzle', () => this.chartCrime(s));
      case 'join':
        return this.scored('puzzle', () => this.join(s));
      case 'testify':
        return this.scored(trialTrack(this.c), () => this.testify(s));
      case 'vote':
        return this.scored('puzzle', () => this.vote(s));
      case 'accuse':
        return this.scored('puzzle', () => this.accuse(s));
      case 'journey':
        return this.scored('puzzle', () => this.journey(s));
      case 'triage':
        return this.scored('puzzle', () => this.triage(s));
      case 'intent':
        return this.scored('puzzle', () => this.intent(s));
      case 'versus':
        return this.view.versus(s.word, { who: this.who(s.a.who), text: s.a.text }, { who: this.who(s.b.who), text: s.b.text }, s.stamp ?? 'Same word. Two meanings.');
      case 'tutorial':
        // Coaching is for the first time through. A replay of a closed case goes straight to the hearing.
        return this.store.isCompleted(this.baseId) || this.c.plusOf ? undefined : this.run(s.steps);
      case 'wrap':
        // A season's ending is told once per playthrough of its last case, and never in a case study.
        if (this.c.plusOf) return;
        await this.view.seasonCard(this.c.season, SEASONS[this.c.season], s.line);
        await this.run(s.steps ?? []);
        // The season in the player's own numbers, as its presenter sees them: last of all, on a first run and on a replay.
        if (s.recap) await this.view.unwrapped(seasonRecap(this.store, this.baseId, s.recap), this.who(s.recap.by));
        return;
      case 'if': {
        const [caseId, choice] = s.fix.split(':');
        return this.run(this.store.fixOf(caseId ?? '') === choice ? s.then : (s.else ?? []));
      }
      case 'credits': {
        // The retro counts the main story only: also when it is read again in New Game+, and whatever an
        // expansion (Series C) adds after it. It is the main story's ending, and it keeps saying 24.
        const closed = MAIN_CASES.filter((c) => this.store.isCompleted(c.id)).length + (this.store.isCompleted(this.baseId) ? 0 : 1);
        const perfect = MAIN_CASES.filter((c) => this.store.bestOf(c.id) >= MAX_CREDIBILITY).length;
        const fill = (l: string) => l.replace('{closed}', String(closed)).replace('{perfect}', String(perfect)).replace('{total}', String(MAIN_CASES.length));
        const sections = s.sections.map((x) => ({ heading: x.heading, lines: x.lines.map(fill) }));
        // The action items the player really shipped at earlier verdicts get their own list, after the jokes.
        const shipped = MAIN_CASES.flatMap((c) => {
          const end = c.steps.find((x) => x.t === 'end');
          const pick = end?.t === 'end' ? end.choices?.find((ch) => ch.id === this.store.fixOf(c.id)) : undefined;
          return pick ? [pick.label] : [];
        });
        if (shipped.length) {
          const at = sections.findIndex((x) => x.heading === 'Action items');
          sections.splice(at < 0 ? sections.length : at + 1, 0, { heading: 'Shipped, for once', lines: shipped });
        }
        return this.view.credits(s.title, sections, s.sign);
      }
      case 'end': {
        this.view.setGoal(null);
        const found = this.store.foundOf(this.baseId);
        const missed = this.extras.list.filter((e) => !found.includes(e.id)).map((e) => e.label);
        await this.view.verdict(s.title, presiding(this.c));
        // Already-closed cases have their dictionary entry, so only a first verdict announces one.
        const { fix: pick, next } = await this.view.caseClosed(s.title, s.text, this.credibility, this.max, this.c.plusOf || this.store.isCompleted(this.baseId) ? null : (DICTIONARY[this.baseId] ?? null), {
          extras: this.extras.list.length ? { found: this.extras.list.length - missed.length, total: this.extras.list.length, missed } : null,
          choices: s.choices ?? null,
          chosen: this.store.fixOf(this.baseId),
          part: this.part,
          next: this.after.next,
          back: this.after.back,
          share: { who: this.who(this.c.player), caseTitle: this.c.title, label: this.c.label ?? String(this.c.number), line: this.c.tagline },
        });
        this.onward = next;
        if (pick) this.store.setFix(this.baseId, pick);
        // Grades of the main game are kept on its five-bar scale, whatever the case was played with.
        if (!this.part) this.store.setBest(this.c.id, this.c.senior ? Math.round((this.credibility / this.max) * MAX_CREDIBILITY) : this.credibility);
        if (!this.part && this.c.senior) this.store.addSenior(this.c.id);
        // The verdict closes the case. The saved game is kept until the script ends, so closing the tab during
        // what follows a verdict (Case 0's credits) leaves a closed case and a Continue that picks the credits up.
        this.store.close(this.c.id);
        // The season's last verdict is followed by its closing scene.
        if (!this.part && !this.c.plusOf && CASES.filter((c) => c.season === this.c.season).at(-1)?.id === this.c.id) {
          await this.film('close');
          this.view.endFilm();
        }
        return;
      }
    }
  }

  /** Hunch's hints get more useful each time you ask. Resolves false when a metered hint was declined: that one does not count as asked. */
  private async hint(hints: string[] | undefined, asked: number): Promise<boolean> {
    const list = hints?.length ? hints : ['I have no idea. Try pressing every statement, then compare each one with your evidence.'];
    const text = list[Math.min(asked, list.length - 1)]!;
    // Looking around is free: no Credibility is at risk during an investigation, hints included.
    const cost = this.here ? 0 : (this.c.hintCost ?? 0);
    // Metered hints (New Game+) never take the last bar: a hint cannot end the case.
    if (cost && this.credibility <= cost) {
      await this.view.say(null, '(Hints are metered here: one bar of Credibility each. You are on your last bar, so this one was declined.)');
      return false;
    }
    // Paid for before it is read, so quitting halfway through the hint does not refund it.
    if (cost) {
      this.credibility -= cost;
      this.saveCredibility();
    }
    await this.view.say(this.who(this.c.sidekick), text, 'think', this.spotOf(this.c.sidekick));
    if (cost) {
      this.view.setCredibility(this.credibility, this.max);
      await this.view.say(null, '(That hint was metered: one bar of Credibility.)');
    }
    return true;
  }

  private async cross(x: CrossExam) {
    const witness = this.who(x.witness);
    const player = this.who(this.c.player);
    /** Statements currently in the testimony. Pressing can add more. */
    const list = [...x.statements];
    const pressed = new Set<Statement>();
    /** How many times each statement has been shown, for statements whose wording drifts. */
    const shown = new Map<Statement, number>();
    // Nothing here can be broken yet, because the lie only comes out once a statement is pressed.
    const holdingBack = () => !list.some((s) => s.contradiction) && list.some((s) => s.adds && !list.includes(s.adds));
    let hintsAsked = 0;
    this.witness = x.witness;
    this.view.show(witness, 'normal', 'witness');
    // First the witness says it all, uninterrupted. Then the player gets to pick it apart.
    // A retry after a game over skips straight to the cross-examination.
    if (!this.heard.has(x)) {
      this.heard.add(x);
      await this.view.banner('Witness Testimony', x.title);
      for (const st of x.statements) await this.view.say(st.who ? this.who(st.who) : witness, st.text, 'normal', 'witness');
    }
    await this.view.banner('Cross-Examination', x.title);
    this.view.setGoal('Goal: find the statement your evidence disproves.');
    // Sit on a statement long enough and the witness says something about it. Once per testimony.
    this.view.setIdle(witness, x.idle ?? idleLine(x.witness, x.title));
    this.view.setHeat(0);
    this.setTrack(trialTrack(this.c));
    let heat = 0;
    let i = 0;
    try {
      for (;;) {
        const st = list[i]!;
        const visit = shown.get(st) ?? 0;
        shown.set(st, visit + 1);
        // The music builds with what has been heard and, more, with what has been pressed. It never knows where the lie is.
        heat = Math.max(heat, (0.3 * (shown.size - 1) + 0.7 * pressed.size) / list.length);
        this.view.setHeat(heat);
        const wordings = [st.text, ...(st.drift ?? [])];
        const text = wordings[Math.min(visit, wordings.length - 1)]!;
        const drifted = !st.drift?.length || visit > 0;
        const speaker = st.who ? this.who(st.who) : witness;
        // Wrong answers are remembered per statement. Two statements with the same words (the Duck's "...")
        // are told apart by how many came before, so the first one keeps the key it always had.
        const twin = list.slice(0, i).filter((o) => o.text === st.text).length;
        const point = `x:${x.title}#${st.text}${twin ? `#${twin}` : ''}`;
        this.view.setTried(this.triedAt(point));
        const a = await this.view.statement(speaker, text, i, list.length, new Set([...pressed].map((p) => list.indexOf(p))), st.define?.word);
        switch (a.kind) {
          case 'prev':
            i = Math.max(0, i - 1);
            break;
          case 'goto':
            i = Math.min(Math.max(0, a.index), list.length - 1);
            break;
          case 'next':
            if (i === list.length - 1) {
              await this.view.say(null, 'That was the last statement. Back to the first. Press any that seem fishy, and Present when your evidence proves one wrong.');
              i = 0;
            } else i++;
            break;
          case 'press':
            pressed.add(st);
            await this.view.shout(player, st.pressShout ?? SHOUTS.press, this.spotOf(player.id), false);
            await this.run(st.press);
            if (st.adds && !list.includes(st.adds)) {
              list.splice(i + 1, 0, st.adds);
              await this.view.say(null, '(New testimony added. The witness has more to say.)');
              i++;
            }
            break;
          case 'define':
            if (st.define) {
              await this.view.say(player, `Define "${st.define.word}".`, 'point', this.spotOf(player.id));
              // The first time a definition is heard, it counts as an extra (and goes on the Overheard page).
              if (this.find(st, 'define')) this.view.sfx('lead');
              await this.run(st.define.steps);
            }
            break;
          case 'watch':
            await this.view.watch(speaker, text, st.tell?.word);
            if (st.tell) {
              this.find(st, 'tell');
              await this.run(st.tell.steps);
            }
            else await this.view.say(player, '(Slow motion shows nothing. No tell on that one.)', 'think', this.spotOf(player.id));
            break;
          case 'hint':
            // While the witness is holding something back, no evidence will work yet.
            if (holdingBack() && hintsAsked > 0) await this.hint(['This witness is holding something back. Press every statement until they say more.'], 0);
            else {
              // Testimony added by a press moves the statements after it along, so the number is worked out when it is asked for.
              const lie = String(list.findIndex((s) => s.contradiction) + 1);
              if (await this.hint(x.hints?.map((h) => h.replace('{lie}', lie)), hintsAsked)) hintsAsked++;
            }
            break;
          case 'present':
            if (this.c.evidence[a.evidence]?.generated) {
              await this.presentGenerated(a.evidence, point);
              break;
            }
            // The witness's own definition breaks the statement, whatever its wording.
            if (st.define?.answers && a.evidence === st.define.answers) {
              this.view.setGoal(null);
              await this.slam(a.evidence, true);
              await this.quiet(speaker);
              await this.view.shout(player, st.define.objection ?? st.objection ?? SHOUTS.objection, this.spotOf(player.id));
              await this.view.breakdown(speaker, text, isFinale(this.c));
              this.setTrack('reveal');
              await this.run(st.define.onCorrect ?? st.onCorrect ?? []);
              return;
            }
            if (matches(a, st.contradiction) && !drifted) {
              // Right evidence, but the wording hasn't changed yet: nothing to contradict so far.
              shown.set(st, visit);
              await this.run(st.notYet ?? []);
              break;
            }
            if (matches(a, st.bonus?.answer) || st.bonus?.also?.some((x) => matches(a, x))) {
              await this.slam(a.evidence, true);
              // A fair point that is not the answer: free, and remembered.
              if (st.bonus!.known) {
                // New Game+: the lie from the main game is still false, but it is not the new one.
                await this.run(st.bonus!.steps);
                await this.view.say(null, '(Still false, and everyone here knows it. Something else in this testimony is new. No Credibility lost.)');
                break;
              }
              if (this.find(st, 'bonus')) this.view.sfx('lead');
              await this.run(st.bonus!.steps);
              await this.view.say(null, '⭐ Extra objection noted. It is not what breaks this testimony, though. (No Credibility lost.)');
              break;
            }
            if (matches(a, st.contradiction) || st.also?.some((x) => matches(a, x))) {
              this.view.setGoal(null);
              await this.slam(a.evidence, true);
              await this.quiet(speaker);
              await this.view.shout(player, st.objection ?? SHOUTS.objection, this.spotOf(player.id));
              await this.view.breakdown(speaker, text, isFinale(this.c));
              this.setTrack('reveal');
              await this.run(st.onCorrect ?? []);
              return;
            }
            // The right chart, cut the wrong way: a nudge, not a mistake.
            const cut = st.contradiction ?? (st.bonus?.known ? st.bonus.answer : undefined);
            if (st.wrongCut && cut?.view && a.evidence === cut.evidence) {
              await this.run(st.wrongCut);
              break;
            }
            await this.notThat(point, a, replyTo(a, st.replies, x.replies), x.wrong, 1, x.practice);
            break;
        }
      }
    } finally {
      this.witness = null;
      this.view.setIdle(null, null);
      this.setTrack(null);
    }
  }

  private async present(p: Present) {
    const asker = this.who(p.who);
    let hintsAsked = 0;
    this.view.setGoal(`Goal: show ${asker.name} one piece of proof.${(p.stakes ?? 1) > 1 ? ` A wrong answer costs ${p.stakes} Credibility.` : ''}`);
    const point = `p:${p.who}#${p.prompt}`;
    for (;;) {
      this.view.setTried(this.triedAt(point));
      const a = await this.view.choose(asker, p.prompt, this.spotOf(p.who));
      if (a.kind === 'hint') {
        if (await this.hint(p.hints, hintsAsked)) hintsAsked++;
        continue;
      }
      if (this.c.evidence[a.evidence]?.generated) {
        await this.presentGenerated(a.evidence, point);
        continue;
      }
      if (matches(a, p.answer) || p.also?.some((x) => matches(a, x))) {
        this.view.setGoal(null);
        await this.slam(a.evidence, true);
        await this.view.shout(this.who(p.as ?? this.c.player), p.objection ?? SHOUTS.present, this.spotOf(p.as ?? this.c.player));
        await this.run(p.onCorrect);
        return;
      }
      if (a.evidence === p.answer.evidence && p.wrongCut) {
        await this.run(p.wrongCut);
        continue;
      }
      await this.notThat(point, a, replyTo(a, p.replies), p.wrong, p.stakes ?? 1);
    }
  }

  /**
   * A document an AI made up: it bounces, its maker confesses, and the first time at this question it costs
   * Credibility like any wrong answer. From then on the drive flags it, in this case and every later one.
   */
  private async presentGenerated(id: string, point: string) {
    const ev = this.c.evidence[id]!;
    await this.slam(id, false);
    const first = !this.store.gagSeen('generated');
    this.store.markGag('generated');
    this.syncEvidence();
    await this.wrongAnswer(point, id, first ? ev.generated!.reveal : [{ t: 'say', who: ev.generated!.by, pose: 'sorry', text: 'Still made up. I did label it this time.' }]);
  }

  /** The presented item lands on the desk, or bounces off it. */
  private async slam(id: string, ok: boolean) {
    const ev = this.c.evidence[id];
    if (ev) await this.view.slam(ev, ok);
  }

  /** Two documents, one number tapped in each. */
  private async reconcile(r: Reconcile) {
    const asker = this.who(r.who);
    const [left, right] = r.docs.map((d) => {
      const ev = d.evidence ? this.c.evidence[d.evidence] : undefined;
      const title = d.title ?? ev?.name ?? 'Document';
      return { title, name: ev?.name ?? title, text: d.text ?? ev?.detail ?? '', paper: ev?.paper };
    });
    let hintsAsked = 0;
    const point = `r:${r.prompt}`;
    for (;;) {
      const a = await this.view.reconcile({ asker, prompt: r.prompt, same: r.mode === 'same', docs: [left!, right!], spot: this.spotOf(r.who), tried: this.triedAt(point) });
      if (a.kind === 'hint') {
        if (await this.hint(r.hints, hintsAsked)) hintsAsked++;
        continue;
      }
      if ([r.answer, ...(r.also ?? [])].some(([l, rt]) => a.left === l && a.right === rt)) {
        await this.view.shout(this.who(this.c.player), r.objection ?? (r.mode === 'same' ? SHOUTS.same : SHOUTS.differ), this.spotOf(this.c.player));
        await this.run(r.onCorrect);
        return;
      }
      const again = this.tried.get(point)?.has(`${a.left}|${a.right}`);
      await this.wrongAnswer(point, `${a.left}|${a.right}`, r.wrong, r.stakes ?? 1);
      if (!again && [r.answer, ...(r.also ?? [])].some(([l, rt]) => a.left === l || a.right === rt)) await this.view.say(null, '(One of those two numbers is the right one.)');
    }
  }

  /** The rival's slide: tap the part that misleads. */
  private async chartCrime(c: ChartCrime) {
    const rival = this.who(c.who);
    const right = Array.isArray(c.answer) ? c.answer : [c.answer];
    let hintsAsked = 0;
    const point = `c:${c.prompt}`;
    for (;;) {
      const a = await this.view.chartCrime({ who: rival, prompt: c.prompt, slide: c.slide, spot: this.spotOf(c.who), tried: this.triedAt(point) });
      if (a.kind === 'hint') {
        if (await this.hint(c.hints, hintsAsked)) hintsAsked++;
        continue;
      }
      if (right.includes(a.part)) {
        await this.view.shout(this.who(this.c.player), c.objection ?? SHOUTS.crime, this.spotOf(this.c.player));
        await this.view.slideReveal(c.crime, c.fixed ?? c.slide, c.fixedNote ?? null, !!c.fixed);
        await this.run(c.onCorrect);
        return;
      }
      await this.wrongAnswer(point, a.part, c.wrong);
    }
  }

  /** Two tables: tap a column in each, see the rows it makes, present the join. */
  private async join(j: Join) {
    const asker = this.who(j.who);
    let hintsAsked = 0;
    const point = `j:${j.prompt}`;
    this.view.setGoal(`Goal: join the two tables so the result has ${j.expect}.`);
    try {
      for (;;) {
        const a = await this.view.join({ asker, prompt: j.prompt, tables: j.tables, expect: j.expect, spot: this.spotOf(j.who), tried: this.triedAt(point) });
        if (a.kind === 'hint') {
          if (await this.hint(j.hints, hintsAsked)) hintsAsked++;
          continue;
        }
        if (a.left === j.answer[0] && a.right === j.answer[1]) {
          this.view.setGoal(null);
          await this.view.shout(this.who(this.c.player), j.objection ?? SHOUTS.join, this.spotOf(this.c.player));
          await this.run(j.onCorrect);
          return;
        }
        // Played only the first time (a repeat costs nothing and says so instead), after the cost is saved.
        const joined = async () => {
          const r = joinRows(j.tables[0], j.tables[1], a.left, a.right);
          const n = j.tables[0].rows.length;
          await this.view.say(null, `(${a.left} to ${a.right}: ${r.rows.length} row${r.rows.length === 1 ? '' : 's'} from ${n} ${j.tables[0].title.toLowerCase()}. ${r.rows.length > n ? 'Some came out twice.' : r.unmatched ? `${r.unmatched} found no match.` : 'The count fits, the pairs do not.'})`);
        };
        await this.wrongAnswer(point, `${a.left}|${a.right}`, j.wrong, j.stakes ?? 1, false, joined);
      }
    } finally {
      this.view.setGoal(null);
    }
  }

  /** The player on the stand: answer every question without contradicting the record. */
  private async testify(x: Testify) {
    const asker = this.who(x.who);
    const player = this.who(this.c.player);
    const record = [...x.record];
    this.witness = this.c.player;
    this.view.show(player, 'sweat', 'witness');
    await this.view.banner('Taking the Stand', x.title);
    this.view.setGoal('Goal: answer every question without contradicting what you already said, or the evidence.');
    try {
      for (let qi = 0; qi < x.questions.length; qi++) {
        const q = x.questions[qi]!;
        this.view.setHeat((qi + 1) / x.questions.length);
        const point = `t:${x.title}#${q.ask}`;
        let hintsAsked = 0;
        await this.view.say(asker, q.ask, 'normal', this.spotOf(x.who));
        for (;;) {
          const a = await this.view.testify({ asker, prompt: q.ask, record, answers: q.answers.map((o) => o.text), index: qi, total: x.questions.length, spot: this.spotOf(x.who), tried: this.triedAt(point) });
          if (a.kind === 'hint') {
            if (await this.hint(q.hints, hintsAsked)) hintsAsked++;
            continue;
          }
          const ans = q.answers[a.index]!;
          if (ans.ok) {
            await this.view.say(player, ans.text, 'normal', 'witness');
            await this.run(ans.steps);
            record.push(ans.text);
            break;
          }
          const caught = async () => {
            await this.view.say(player, ans.text, 'sweat', 'witness');
            await this.view.shout(asker, x.objection ?? SHOUTS.contradiction, this.spotOf(x.who));
          };
          await this.wrongAnswer(point, String(a.index), [...ans.steps, ...x.wrong], 1, false, caught);
        }
      }
    } finally {
      this.witness = null;
      this.view.setGoal(null);
    }
  }

  /** A poll on the screen: let a fair count stand, or object to the number that is wrong. */
  private async vote(v: Vote) {
    const asker = this.who(v.who);
    const player = this.who(this.c.player);
    const n = pollCounts(v);
    const fair = n.wrong.length === 0;
    let hintsAsked = 0;
    const point = `v:${v.title}#${v.prompt}`;
    for (;;) {
      this.view.setGoal('Goal: check the count against the ballots. Let it stand if it is right; object to the number that is wrong.');
      const a = await this.view.vote({ asker, prompt: v.prompt, title: v.title, suspects: v.suspects, shown: n.shown, total: n.shownTotal, guests: v.guests, ballots: v.ballots, spot: this.spotOf(v.who), tried: this.triedAt(point) });
      this.view.setGoal(null);
      if (a.kind === 'hint') {
        if (await this.hint(v.hints, hintsAsked)) hintsAsked++;
        continue;
      }
      const key = a.kind === 'stand' ? 'stand' : a.target;
      if (fair ? a.kind === 'stand' : a.kind === 'object' && n.wrong.includes(a.target)) {
        if (a.kind === 'object') await this.view.shout(player, v.objection ?? SHOUTS.recount, this.spotOf(player.id));
        await this.run(v.onCorrect);
        return;
      }
      // Say what the count actually was, so a wrong call teaches something.
      const counted = async () => {
        const why =
          a.kind === 'stand' ? `The screen says ${n.shownTotal} votes. There are ${v.guests} people in the room.`
          : a.target === 'total' ? `${n.shownTotal} votes from ${v.guests} people. That one adds up.`
          : `${a.target}: ${n.shown[a.target]} on the screen, and ${n.fair[a.target]} counting each person's last vote. That one adds up.`;
        await this.view.say(null, `(${why})`);
      };
      await this.wrongAnswer(point, key, v.wrong, 1, false, counted);
    }
  }

  /** Clue, but for data: one card from each slot. A wrong guess says how many cards were right. */
  private async accuse(x: Accuse) {
    const asker = this.who(x.who);
    const player = this.who(this.c.player);
    let hintsAsked = 0;
    const point = `a:${x.prompt}`;
    for (;;) {
      this.view.setGoal(`Goal: one card from each column. ${x.slots.map((s) => s.label).join(', ')}.`);
      const a = await this.view.accuse({ asker, prompt: x.prompt, slots: x.slots, spot: this.spotOf(x.who), tried: this.triedAt(point) });
      this.view.setGoal(null);
      if (a.kind === 'hint') {
        if (await this.hint(x.hints, hintsAsked)) hintsAsked++;
        continue;
      }
      const sentence = x.slots.map((s, i) => `${s.label}: ${a.picks[i]}`).join('. ');
      if (a.picks.every((p, i) => p === x.answer[i])) {
        await this.view.shout(player, x.objection ?? SHOUTS.accuse, this.spotOf(player.id));
        await this.run(x.onCorrect);
        return;
      }
      const key = a.picks.join('|');
      const scored = async () => {
        await this.view.say(player, `(${sentence}.)`, 'point', this.spotOf(player.id));
        if (x.person && x.people?.some((p) => a.picks.includes(p))) await this.run(x.person);
        const right = a.picks.filter((p, i) => p === x.answer[i]).length;
        await this.view.say(null, `(${right} of ${x.slots.length} cards right. Not which ones.)`);
      };
      await this.wrongAnswer(point, key, x.wrong, 1, false, scored);
    }
  }

  /**
   * A customer's journey: tap the card that should not count. Switching the model is free and never leaves the
   * screen; only the tap is an answer. After the catch the row is shown again, put right.
   */
  private async journey(j: Journey) {
    const asker = this.who(j.who);
    const teller = j.teller ? this.who(j.teller) : null;
    const right = [j.answer].flat();
    let hintsAsked = 0;
    // A teller's row is its own question: five people can be asked the same thing (the Rashomon round).
    const point = `y:${j.teller ?? ''}#${j.prompt}`;
    for (;;) {
      const a = await this.view.journey({ asker, teller, prompt: j.prompt, title: j.title, touches: j.touches, models: journeyTabs(j), expect: j.expect, style: j.style, spot: this.spotOf(j.who), tried: this.triedAt(point) });
      if (a.kind === 'hint') {
        if (await this.hint(j.hints, hintsAsked)) hintsAsked++;
        continue;
      }
      if (right.includes(a.index)) {
        await this.view.shout(this.who(this.c.player), j.objection ?? SHOUTS.journey, this.spotOf(this.c.player));
        // A `fixed` row is the record put right, so it is nobody's version: it is shown without the teller's name and colours.
        await this.view.journeyReveal({ teller: j.fixed ? null : teller, title: j.title, touches: j.fixed ?? j.touches, struck: j.fixed ? null : a.index, models: journeyTabs(j, { struck: a.index }), caught: j.caught, note: j.fixedNote ?? null, style: j.fixed ? undefined : j.style });
        await this.run(j.onCorrect);
        return;
      }
      await this.wrongAnswer(point, String(a.index), j.wrong, j.stakes ?? 1);
    }
  }

  /** A pile of findings: Keep or Kill, handed in all at once. The slider is free. A wrong pile marks the cards that were wrong. */
  private async triage(t: Triage) {
    const asker = this.who(t.who);
    const right = pileKey(t.insights.map((x) => x.keep));
    let hintsAsked = 0;
    const point = `i:${t.prompt}`;
    for (;;) {
      const tried = this.triedAt(point);
      const last = tried[tried.length - 1];
      // The last pile handed in comes back with its wrong cards marked, also after a game over and on Continue.
      const marked = last?.length === right.length ? [...last].flatMap((k, i) => (k === right[i] ? [] : [i])) : [];
      const a = await this.view.triage({ asker, prompt: t.prompt, days: t.days, holds: t.holds, insights: t.insights, spot: this.spotOf(t.who), tried, last: marked.length ? [...last!].map((k) => k === 'K') : null, marked });
      if (a.kind === 'hint') {
        if (await this.hint(t.hints, hintsAsked)) hintsAsked++;
        continue;
      }
      const key = pileKey(a.keep);
      if (key === right) {
        await this.view.shout(this.who(this.c.player), t.objection ?? SHOUTS.triage, this.spotOf(this.c.player));
        await this.view.triageReveal({ insights: t.insights });
        await this.run(t.onCorrect);
        return;
      }
      const off = [...key].filter((k, i) => k !== right[i]).length;
      await this.wrongAnswer(point, key, t.wrong, t.stakes ?? 1, false, () => this.view.say(null, `(${off} of ${t.insights.length} cards ${off === 1 ? 'is' : 'are'} in the wrong pile. ${off === 1 ? 'It is' : 'They are'} marked.)`));
    }
  }

  /** A goal with gaps: try phrases for free, then hand it over. */
  private async intent(t: Intent) {
    const asker = this.who(t.who);
    const sides = t.sides.map((id) => this.who(id)) as [Character, Character];
    const gaps = t.gaps.map((g) => ({ label: g.label, options: g.options.map((o) => ({ text: o.text, says: o.says.map((s) => ({ who: this.who(s.who), text: s.text, pose: s.pose ?? ('normal' as const) })) })) }));
    let hintsAsked = 0;
    const point = `g:${t.prompt}`;
    for (;;) {
      const a = await this.view.intent({ asker, prompt: t.prompt, goal: t.goal, reader: this.who(t.reader), sides, gaps, give: t.give, spot: this.spotOf(t.who), tried: this.triedAt(point) });
      if (a.kind === 'hint') {
        if (await this.hint(t.hints, hintsAsked)) hintsAsked++;
        continue;
      }
      const ok = a.picks.filter((p, i) => t.gaps[i]!.options[p]?.ok).length;
      if (ok === t.gaps.length) {
        await this.view.shout(this.who(this.c.player), t.objection ?? SHOUTS.intent, this.spotOf(this.c.player));
        await this.run(t.onCorrect);
        return;
      }
      await this.wrongAnswer(point, a.picks.join('|'), t.wrong, t.stakes ?? 1, false, () => this.view.say(null, `(${ok} of ${t.gaps.length} phrases would hold. Not which ones.)`));
    }
  }

  /** Walk around, examine, talk. Ends when every lead is settled and the player chooses to leave. */
  private async investigate(inv: Investigate) {
    // Continue lands back where the player was, with everything they had found.
    const saved = this.resumeInv;
    this.resumeInv = undefined;
    // Anything the investigation no longer has (after a game update) would throw off the counts below.
    const actions = new Set(inv.places.flatMap((p) => [...p.hotspots, ...(p.talks ?? [])].map((a) => a.id)));
    const done = new Set<string>(saved?.done.filter((id) => actions.has(id)));
    const leads = new Set<string>(saved?.leads.filter((id) => inv.leads.some((l) => l.id === id)));
    let place = inv.places.find((p) => p.id === saved?.place) ?? inv.places[0]!;
    const total = inv.places.reduce((n, p) => n + p.hotspots.length + (p.talks?.length ?? 0), 0);
    /** Evidence found while looking around is saved with the progress, so neither is lost on Quit. */
    const keep = () => {
      const cp = this.store.checkpoint;
      if (cp && cp.caseId === this.c.id) this.store.setCheckpoint({ ...cp, owned: [...this.owned], seen: this.view.seenIds, inv: { place: place.id, done: [...done], leads: [...leads] } });
    };
    try {
      this.view.setLooking(true);
      for (;;) {
        this.here = place.spot;
        this.view.setSpot(place.spot);
        keep();
        const open = (a: { needs?: string; holds?: string[] }) => (!a.needs || leads.has(a.needs)) && (a.holds ?? []).every((id) => this.owned.has(id));
        const choice = await this.view.investigate({
          place: place.name,
          pins: place.hotspots.filter(open).map((h) => ({ id: h.id, label: h.label, x: h.x, y: h.y, done: done.has(h.id) })),
          talks: (place.talks ?? []).filter(open).map((t) => ({ id: t.id, label: t.label, done: done.has(t.id) })),
          moves: inv.places.filter((p) => p !== place).map((p) => ({ id: p.id, name: p.name })),
          leads: inv.leads.map((l) => ({ label: l.label, done: leads.has(l.id) })),
          leave: leads.size === inv.leads.length ? inv.leave : null,
          looked: [done.size, total],
        });
        if (choice.kind === 'leave') {
          if (done.size === total && inv.thorough) {
            this.find(inv, 'search');
            await this.run(inv.thorough);
          }
          return;
        }
        if (choice.kind === 'move') {
          place = inv.places.find((p) => p.id === choice.id)!;
          continue;
        }
        const act = (choice.kind === 'examine' ? place.hotspots : (place.talks ?? [])).find((a) => a.id === choice.id)!;
        await this.run(act.steps);
        done.add(act.id);
        const settled = !!act.lead && !leads.has(act.lead);
        if (act.lead) leads.add(act.lead);
        // Saved before the line about it, so quitting on "Lead settled" keeps the lead and what was found.
        keep();
        if (settled) {
          this.view.sfx('lead');
          await this.view.say(null, `📌 Lead settled: ${inv.leads.find((l) => l.id === act.lead)?.label ?? act.lead}`);
        }
      }
    } finally {
      this.here = null;
      this.view.setLooking(false);
    }
  }

  /** Calendar blocks: one "show me" per block, declined in order. */
  private async locks(l: Locks) {
    const labels = l.blocks.map((b) => b.label);
    const whys = l.style === 'whys';
    try {
      for (let i = 0; i < l.blocks.length; i++) {
        const b = l.blocks[i]!;
        this.view.setHeat((i + 1) / l.blocks.length);
        this.view.setLocks(labels, i, l.style);
        await this.present({ t: 'present', who: l.who, prompt: b.prompt, answer: b.answer, objection: l.objection ?? (whys ? SHOUTS.whys : SHOUTS.locks), onCorrect: b.onCorrect, wrong: l.wrong, replies: b.replies, hints: b.hints });
        this.view.setLocks(labels, i + 1, l.style);
      }
      await this.view.say(null, whys ? '(Five whys. One root cause.)' : `(${this.who(l.who).name}'s calendar is suddenly wide open.)`);
    } finally {
      this.view.setLocks(null, 0);
    }
  }

  private triedRecord(): Record<string, string[]> {
    return Object.fromEntries([...this.tried].map(([k, v]) => [k, [...v]]));
  }

  private triedAt(point: string): string[] {
    return [...(this.tried.get(point) ?? [])];
  }

  /** An item that does not settle the question. A fair point is free and never marked as tried; anything else is a wrong answer. */
  private async notThat(point: string, a: Presented, reply: Reply | null, wrong: Step[], amount: number, practice = false) {
    await this.slam(a.evidence, !!reply?.fair);
    if (!reply?.fair) return this.wrongAnswer(point, answerKey(a), reply?.steps ?? wrong, amount, practice);
    await this.run(reply.steps);
    await this.view.say(null, '(A fair point, but it does not settle this one. No Credibility lost.)');
  }

  /**
   * A wrong answer. The first time at this question it costs Credibility (or plays the practice note);
   * a repeat of an answer already tried here costs nothing, so forgetting is never punished twice.
   */
  private async wrongAnswer(point: string, answer: string, lines: Step[], amount = 1, practice = false, feedback?: () => Promise<void>) {
    const seen = this.tried.get(point);
    if (seen?.has(answer)) {
      await this.view.say(this.who(this.c.player), '(Already tried that here. It did not work then either. No Credibility lost.)', 'think', this.spotOf(this.c.player));
      return;
    }
    if (seen) seen.add(answer);
    else this.tried.set(point, new Set([answer]));
    const cp = this.store.checkpoint;
    if (cp && cp.caseId === this.c.id) this.store.setCheckpoint({ ...cp, tried: this.triedRecord() });
    if (practice) {
      await feedback?.();
      await this.run(lines);
      await this.view.say(null, '(Practice round: that would have cost one bar of Credibility. Here it is free.)');
    } else await this.penalize(lines, amount, feedback);
  }

  /** Keeps the saved game in step with Credibility lost since its last checkpoint, so quitting and continuing does not hand it back. */
  private saveCredibility(credibility = this.credibility, more: Partial<Checkpoint> = {}) {
    const cp = this.store.checkpoint;
    if (cp && cp.caseId === this.c.id && (cp.credibility > credibility || Object.keys(more).length)) this.store.setCheckpoint({ ...cp, credibility, ...more });
  }

  /**
   * The cost of a wrong answer. `feedback` (what the answer got wrong: a vote count, "2 of 3 cards right")
   * plays first, after the cost is saved, then `lines`.
   */
  private async penalize(lines: Step[], amount = 1, feedback?: () => Promise<void>) {
    // Looking around is free: a wrong answer during an investigation never costs Credibility,
    // so a game over can never send the player back to the start of one.
    if (this.here) {
      await feedback?.();
      await this.run(lines);
      await this.view.say(null, '(Not that one. No Credibility is lost while you are looking around.)');
      return;
    }
    const left = Math.max(0, this.credibility - amount);
    const rescue = left <= 0 && !!this.c.rescue && !this.rescued;
    const revived = Math.max(1, Math.min(this.c.rescue?.credibility ?? 2, this.max - 1));
    // The cost is saved before the lines play, so quitting partway through does not take the mistake back:
    // the lower Credibility, the rescue (once per case), or the retry point a game over would have saved.
    if (left > 0) this.saveCredibility(left);
    else if (rescue) {
      this.rescued = true;
      // Hunch's memory page remembers this, forever.
      this.store.markGag('rescued');
      this.saveCredibility(revived, { rescued: true });
    } else this.store.setCheckpoint(this.retryCheckpoint());
    await feedback?.();
    await this.run(lines);
    this.credibility = left;
    this.view.setCredibility(this.credibility, this.max);
    await this.view.hurt(amount);
    if (rescue) {
      // Once per case: someone gives you their battery.
      await this.run(this.c.rescue!.steps);
      this.credibility = revived;
      this.view.setRescued(true);
      this.view.setCredibility(this.credibility, this.max);
      return;
    }
    if (this.credibility <= 0) throw new GameOver();
  }
}
