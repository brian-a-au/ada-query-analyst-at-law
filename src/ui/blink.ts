import { artKey } from './art';

/**
 * Blinks. Each character picture has its eyes open (or shut) for good, so a blink is drawn over it: an eyelid in the
 * skin colour measured beside each eye, and a lash line along the lower lid. `tools/art/eyes.mjs` finds the eyes and
 * the colours and writes `eyes.json`: [x, y, width, height, skin, line] per eye, in the picture's 768×1024 pixels.
 */
export type Eye = [x: number, y: number, w: number, h: number, skin: string, line: string];

const f = (n: number) => n.toFixed(1);

/** The closed lids for one picture, as an SVG the size of the picture. Empty when there is nothing to close. */
export function lidsSVG(eyes: Eye[] | undefined, robot = false): string {
  if (!eyes?.length) return '';
  const lids = eyes.map(([x, y, w, h, skin, line]) => {
    if (robot) {
      // A screen face: the lit eye goes out and leaves a thin bar.
      const p = Math.min(w, h) * 0.12;
      return `<rect x="${f(x - p)}" y="${f(y - p)}" width="${f(w + 2 * p)}" height="${f(h + 2 * p)}" rx="${f(w / 2)}" fill="${skin}"/><rect x="${f(x)}" y="${f(y + h * 0.46)}" width="${f(w)}" height="${f(Math.max(5, h * 0.1))}" rx="3" fill="${line}"/>`;
    }
    const pad = Math.max(2.5, h * 0.14);
    const l = x - pad;
    const r = x + w + pad;
    const mid = y + h * 0.6;
    const cx = x + w / 2;
    const low = y + h * 0.78;
    const lid = `M${f(l)} ${f(mid)}C${f(x + w * 0.12)} ${f(y - pad * 1.7)} ${f(x + w * 0.88)} ${f(y - pad * 1.7)} ${f(r)} ${f(mid)}C${f(x + w * 0.88)} ${f(y + h + pad * 1.7)} ${f(x + w * 0.12)} ${f(y + h + pad * 1.7)} ${f(l)} ${f(mid)}Z`;
    const thick = Math.max(3, h * 0.16);
    const lash = `M${f(x)} ${f(mid)}Q${f(cx)} ${f(low + h * 0.3)} ${f(x + w)} ${f(mid)}Q${f(cx)} ${f(low + h * 0.3 - thick * 2)} ${f(x)} ${f(mid)}Z`;
    return `<path d="${lid}" fill="${skin}"/><path d="${lash}" fill="${line}" stroke="${line}" stroke-width="1.6" stroke-linejoin="round"/>`;
  });
  return `<svg class="lids" viewBox="0 0 768 1024" aria-hidden="true">${lids.join('')}</svg>`;
}

/** Fetched by itself once the game is up, so it never holds up the title screen. Nobody blinks until it is here. */
let eyes: Record<string, Eye[]> = {};
void import('../assets/art/eyes.json').then((m) => (eyes = m.default as unknown as Record<string, Eye[]>)).catch(() => undefined);

/** The closed lids for a sprite, by its picture's address. */
export const lidsFor = (still: string, robot: boolean): string => lidsSVG(eyes[artKey(still) ?? ''], robot);
