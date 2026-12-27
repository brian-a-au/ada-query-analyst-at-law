/**
 * Sizes for big windows. The screens are designed at 1280×720 (a case) and 1280×1000 (the menus, whose longest is the title of a finished game). In a larger window the
 * rooms and the characters grow by themselves, and these two factors make the text, the buttons and the panels grow with
 * them: `--ui` in a case and `--menu` on the full screens. The style sheet uses them as `zoom`. Never below 1, so a
 * laptop and a phone keep the sizes written there, and always 1 in a browser that has no `zoom`.
 */
export interface Fit {
  ui: number;
  menu: number;
}

const MOST = 2.4;
const factor = (w: number, h: number, dw: number, dh: number) => Math.round(Math.min(Math.max(1, Math.min(w / dw, h / dh)), MOST) * 100) / 100;

export const fitFor = (w: number, h: number): Fit => ({ ui: factor(w, h, 1280, 740), menu: factor(w, h, 1280, 1000) });

let now: Fit = { ui: 1, menu: 1 };
export const fit = (): Fit => now;

/** Keeps the two factors on the page, from now on. */
export function watchFit() {
  const set = () => {
    now = CSS.supports('zoom', '1') ? fitFor(innerWidth, innerHeight) : { ui: 1, menu: 1 };
    document.documentElement.style.setProperty('--ui', String(now.ui));
    document.documentElement.style.setProperty('--menu', String(now.menu));
  };
  set();
  // Before anything that measures the page after a resize (the investigation's pins).
  addEventListener('resize', set, { capture: true });
}
