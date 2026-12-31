/**
 * The camera. A shot has three layers (the room, the person and the desk in front of them), and moving in makes the near
 * ones grow more than the far one, which is what gives a flat picture its depth. The style sheet does the moving, from
 * `--cam` on the scene: 0 is the wide shot and 1 is close. With reduced motion it leaves every layer where it is.
 */
export class Camera {
  private at = 0;

  constructor(private scene: HTMLElement) {
    // A mouse also moves the layers a few pixels against each other. A finger does not hover, so a phone has none of this.
    if (!matchMedia('(hover: hover) and (pointer: fine)').matches) return;
    let due = false;
    addEventListener('pointermove', (e) => {
      if (due || e.pointerType !== 'mouse') return;
      due = true;
      requestAnimationFrame(() => {
        due = false;
        const r = scene.getBoundingClientRect();
        if (!r.width || !r.height) return;
        const side = (v: number) => Math.min(1, Math.max(-1, v)).toFixed(3);
        scene.style.setProperty('--px', side(((e.clientX - r.left) / r.width) * 2 - 1));
        scene.style.setProperty('--py', side(((e.clientY - r.top) / r.height) * 2 - 1));
      });
    }, { passive: true });
  }

  private set(to: number, seconds: number) {
    this.at = to;
    this.scene.style.setProperty('--cam-t', `${seconds}s`);
    this.scene.style.setProperty('--cam', String(to));
  }

  /** A new shot: wide at once, and then a drift inwards, too slow to notice. */
  cut() {
    this.set(0, 0);
    void this.scene.offsetWidth;
    this.set(0.35, 14);
  }

  /** Moves in (or out) to a distance over some seconds. */
  move(to: number, seconds: number) {
    if (to === this.at) return;
    this.set(to, seconds);
  }

  /** Follows a face: in on nerves and shock, and back out when it has passed. */
  follow(pose: string) {
    if (pose === 'shock') this.move(0.8, 0.45);
    else if (pose === 'sweat') this.move(0.65, 2.4);
    else if (pose === 'smug') this.move(0.55, 3.5);
    else if (this.at > 0.5) this.move(0.35, 2.5);
  }

  /** A lie breaks: a jump in, and a slow recoil. */
  hit() {
    this.set(1.35, 0.08);
    window.setTimeout(() => this.at === 1.35 && this.set(0.4, 1.1), 130);
  }

  /** A lie breaks in another season's way (`breaks.ts`): distances one after another, each `[how far in, seconds, from when]`. */
  private play(moves: [to: number, seconds: number, at: number][]) {
    const run = ++this.run;
    for (const [to, seconds, at] of moves) window.setTimeout(() => run === this.run && this.set(to, seconds), at);
  }
  private run = 0;

  /** In by jerks, like a picture that has lost frames. */
  stutter = () => this.play([[0.7, 0, 0], [0.45, 0, 170], [1.1, 0, 340], [0.95, 0, 560], [0.4, 1, 900]]);
  /** One long, even push that does not blink. */
  dolly = () => this.play([[1.25, 1.5, 0], [0.45, 1.6, 1700]]);
  /** In slowly, for a hand-held camera. The sway itself is on the scene (`.brk-X`). */
  sway = () => this.play([[0.9, 0.9, 0], [0.4, 1.6, 1300]]);
  /** Wide while the room whips past, and close as it stops. */
  whip = () => this.play([[0, 0, 0], [1.2, 0.18, 260], [0.4, 1.1, 620]]);
  /** Back in the dark, and close when the lights return. */
  drop = () => this.play([[0, 0, 0], [1.15, 0.12, 480], [0.4, 1.3, 900]]);
}
