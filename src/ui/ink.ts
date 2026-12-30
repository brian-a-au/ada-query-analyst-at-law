/** Colours that have to be readable. A character's own colour is picked for a name plate, and some are too dark for text on navy. */

const channel = (v: number) => (v / 255 <= 0.03928 ? v / 255 / 12.92 : ((v / 255 + 0.055) / 1.055) ** 2.4);
const parse = (hex: string): [number, number, number] => {
  const h = hex.replace('#', '');
  const six = h.length === 3 ? [...h].map((c) => c + c).join('') : h;
  return [0, 2, 4].map((i) => parseInt(six.slice(i, i + 2), 16)) as [number, number, number];
};
const luminance = ([r, g, b]: [number, number, number]) => 0.2126 * channel(r) + 0.7152 * channel(g) + 0.0722 * channel(b);

/** Contrast between two colours, 1 to 21, as WCAG counts it. */
export function contrast(a: string, b: string): number {
  const [x, y] = [luminance(parse(a)), luminance(parse(b))];
  return (Math.max(x, y) + 0.05) / (Math.min(x, y) + 0.05);
}

/** The colour, made lighter until text in it can be read on a dark panel. Anything that is not a hex colour is left alone. */
export function onNavy(color: string, ground = '#162154', least = 6): string {
  if (!/^#([\da-f]{3}|[\da-f]{6})$/i.test(color)) return color;
  let c = color;
  for (let mix = 0; mix <= 1 && contrast(c, ground) < least; mix += 0.05) c = `#${parse(color).map((v) => Math.round(v + (255 - v) * mix).toString(16).padStart(2, '0')).join('')}`;
  return c;
}
