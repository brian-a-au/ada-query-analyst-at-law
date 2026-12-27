import type { Slide } from '../engine/types';

/**
 * A presentation slide with one chart on it, for the Chart Crimes step.
 * The slide is drawn as SVG; `slideParts` gives the tappable regions laid over it,
 * in percent of the slide, so the view can put a button on each one.
 */

const W = 640;
const H = 400;
const TOP = 70;
const BOTTOM = 300;
const LEFT = 76;
// Under the chart, the bottom axis and the footnote each get half of what is left: on a 360px phone the slide is
// drawn at about half size, and 50 units is the least that is still 24px tall to tap.
const UNDER = (H - BOTTOM) / 2;
const INK = '#21162b';

const esc = (s: string) => s.replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);

function fmt(n: number, unit = ''): string {
  const r = Math.abs(n) >= 100 || Number.isInteger(n) ? Math.round(n) : Math.round(n * 10) / 10;
  if (r === 0) return '0';
  const s = r.toLocaleString('en-US');
  return unit === '$' ? `$${s}` : `${s}${unit}`;
}

/** A round number at or above the largest value, for an axis that starts at zero. */
function niceTop(max: number): number {
  const p = 10 ** Math.floor(Math.log10(Math.max(max, 1)));
  for (const m of [1, 2, 2.5, 5, 10]) if (m * p >= max) return m * p;
  return 10 * p;
}

function range(values: number[], from?: number, to?: number): [number, number] {
  return [from ?? 0, to ?? niceTop(Math.max(...values))];
}

export interface SlidePart {
  id: string;
  /** Said aloud and shown when the part is selected. */
  label: string;
  /** Percent of the slide: left, top, width, height. */
  box: [number, number, number, number];
}

const pct = (x: number, y: number, w: number, h: number): [number, number, number, number] => [(x / W) * 100, (y / H) * 100, (w / W) * 100, (h / H) * 100];

export function slideParts(s: Slide): SlidePart[] {
  const right = s.y2 ? W - 76 : W - 24;
  const slot = (right - LEFT) / s.x.length;
  const [y0, y1] = range(s.y, s.yFrom, s.yTo);
  const parts: SlidePart[] = [
    { id: 'title', label: `The title: "${s.title}"`, box: pct(0, 0, W, TOP - 14) },
    { id: 'yaxis', label: `The left axis: ${fmt(y0, s.unit)} to ${fmt(y1, s.unit)}`, box: pct(0, TOP - 10, LEFT - 2, BOTTOM - TOP + 20) },
    ...s.x.map((x, i) => ({ id: `point:${i}`, label: `${x}: ${fmt(s.y[i]!, s.unit)}`, box: pct(LEFT + i * slot, TOP - 10, slot, BOTTOM - TOP + 10) })),
    { id: 'xaxis', label: `The bottom axis: ${s.x[0]} to ${s.x[s.x.length - 1]}`, box: pct(LEFT, BOTTOM, right - LEFT, UNDER) },
  ];
  if (s.y2) {
    const [a, b] = range(s.y2, s.y2From, s.y2To);
    parts.push({ id: 'y2', label: `The right axis: ${fmt(a, s.unit2)} to ${fmt(b, s.unit2)}`, box: pct(right + 2, TOP - 10, W - right - 2, BOTTOM - TOP + 20) });
  }
  if (s.foot) parts.push({ id: 'foot', label: `The footnote: "${s.foot}"`, box: pct(0, BOTTOM + UNDER, W, H - BOTTOM - UNDER) });
  return parts;
}

export function slideSVG(s: Slide): string {
  const right = s.y2 ? W - 76 : W - 24;
  const slot = (right - LEFT) / s.x.length;
  const [y0, y1] = range(s.y, s.yFrom, s.yTo);
  const yAt = (v: number, a = y0, b = y1) => BOTTOM - ((Math.min(Math.max(v, a), b) - a) / (b - a || 1)) * (BOTTOM - TOP);
  const cx = (i: number) => LEFT + slot * (i + 0.5);

  // Four gaps between gridlines unless five gives rounder labels (0 to 5 reads better as 0, 1, 2, 3, 4, 5).
  const gaps = [4, 5, 2].find((n) => Math.abs((((y1 - y0) / n) * 10) % 1) < 1e-9) ?? 4;
  const ticks = Array.from({ length: gaps + 1 }, (_, i) => i).map((i) => {
    const v = y0 + ((y1 - y0) * i) / gaps;
    const y = yAt(v);
    return `<line x1="${LEFT}" x2="${right}" y1="${y}" y2="${y}" stroke="#d8d2c2" stroke-width="1"/><text x="${LEFT - 8}" y="${y + 5}" text-anchor="end" font-size="14" font-weight="700" fill="${INK}">${esc(fmt(v, s.unit))}</text>`;
  });
  // A zigzag on the axis is the honest way to say "this does not start at zero". Slides here never draw it.
  const main =
    s.kind === 'bar'
      ? s.y.map((v, i) => `<rect x="${cx(i) - slot * 0.3}" y="${yAt(v)}" width="${slot * 0.6}" height="${BOTTOM - yAt(v)}" fill="#f94144" stroke="${INK}" stroke-width="3"/>`).join('')
      : `<polyline points="${s.y.map((v, i) => `${cx(i)},${yAt(v)}`).join(' ')}" fill="none" stroke="#f94144" stroke-width="6" stroke-linejoin="round" stroke-linecap="round"/>${s.y.map((v, i) => `<circle cx="${cx(i)}" cy="${yAt(v)}" r="6" fill="#fff" stroke="${INK}" stroke-width="3"/>`).join('')}`;
  const values = s.labels ? s.y.map((v, i) => `<text x="${cx(i)}" y="${yAt(v) - 12}" text-anchor="middle" font-size="13" font-weight="800" fill="${INK}">${esc(fmt(v, s.unit))}</text>`).join('') : '';

  let second = '';
  if (s.y2) {
    const [a, b] = range(s.y2, s.y2From, s.y2To);
    second =
      `<polyline points="${s.y2.map((v, i) => `${cx(i)},${yAt(v, a, b)}`).join(' ')}" fill="none" stroke="#1c7ed6" stroke-width="5" stroke-dasharray="10 6" stroke-linejoin="round"/>` +
      [0, 1, 2, 3, 4].map((i) => `<text x="${right + 8}" y="${yAt(a + ((b - a) * i) / 4, a, b) + 5}" font-size="14" font-weight="700" fill="#1c7ed6">${esc(fmt(a + ((b - a) * i) / 4, s.unit2))}</text>`).join('') +
      (s.y2Label ? `<text x="${W - 10}" y="${TOP - 18}" text-anchor="end" font-size="12" font-weight="800" fill="#1c7ed6">${esc(s.y2Label)}</text>` : '');
  }
  const arrow = s.arrow
    ? `<path d="${s.arrow === 'down' ? `M${LEFT + 40},${TOP + 10} L${right - 60},${BOTTOM - 40}` : `M${LEFT + 40},${BOTTOM - 40} L${right - 60},${TOP + 10}`}" stroke="${INK}" stroke-width="10" opacity=".18" stroke-linecap="round" marker-end="url(#slide-arrow)"/>`
    : '';

  return `<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="${esc(s.title)}" font-family="Nunito, system-ui, sans-serif">
    <defs><marker id="slide-arrow" viewBox="0 0 10 10" refX="5" refY="5" markerWidth="4" markerHeight="4" orient="auto"><path d="M0,0 L10,5 L0,10 Z" fill="${INK}"/></marker></defs>
    <rect width="${W}" height="${H}" fill="#fffdf6"/>
    <text x="${W / 2}" y="40" text-anchor="middle" font-family="Bangers, Impact, sans-serif" font-size="30" letter-spacing="1" fill="${INK}">${esc(s.title)}</text>
    ${s.yLabel ? `<text x="10" y="${TOP - 18}" font-size="12" font-weight="800" fill="${INK}">${esc(s.yLabel)}</text>` : ''}
    ${ticks.join('')}
    <line x1="${LEFT}" x2="${LEFT}" y1="${TOP - 6}" y2="${BOTTOM}" stroke="${INK}" stroke-width="3"/><line x1="${LEFT}" x2="${right}" y1="${BOTTOM}" y2="${BOTTOM}" stroke="${INK}" stroke-width="3"/>
    ${arrow}${main}${second}${values}
    ${s.x.map((x, i) => `<text x="${cx(i)}" y="${BOTTOM + 26}" text-anchor="middle" font-size="14" font-weight="800" fill="${INK}">${esc(x)}</text>`).join('')}
    ${s.foot ? `<text x="${W / 2}" y="${H - 19}" text-anchor="middle" font-size="${Math.min(17, 1180 / s.foot.length).toFixed(1)}" font-weight="600" font-style="italic" fill="#5c5470">${esc(s.foot)}</text>` : ''}
  </svg>`;
}
