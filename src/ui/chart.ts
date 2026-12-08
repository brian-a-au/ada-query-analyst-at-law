import type { ChartSpec, ChartView } from '../engine/types';

const esc = (s: string) => s.replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);

export function defaultView(spec: ChartSpec): ChartView {
  const v: ChartView = {};
  for (const c of spec.controls) v[c.id] = c.options[0]!.id;
  return v;
}

/** Line chart for an evidence item at its current cut. Values are labelled on every point. */
export function chartSVG(spec: ChartSpec, view: ChartView, W = 560): string {
  const H = 250, L = 44, R = 16, T = 34, B = 30;
  const series = spec.series?.(view) ?? [];
  const labels = (typeof spec.labels === 'function' ? spec.labels(view) : spec.labels) ?? [];
  const n = labels.length;
  const unit = spec.unit ?? '';
  const max = Math.max(0.1, ...series.flatMap((s) => s.values));
  const step = 10 ** Math.floor(Math.log10(max * 1.15));
  const top = Math.ceil((max * 1.15) / step) * step;
  const fmt = (v: number) => (Math.abs(v) < 10 && v % 1 ? v.toFixed(1) : String(Math.round(v * 10) / 10));
  const PAD = 18;
  const LEG = W < 500 ? 130 : 170;
  const x = (i: number) => L + PAD + (i * (W - L - R - 2 * PAD)) / (n - 1);
  const y = (v: number) => T + (1 - v / top) * (H - T - B);
  // Never colour alone: each series also has its own dash and marker shape, and the values are read out.
  const DASH = ['', '9 6', '2 6', '12 5 3 5'];
  const marker = (si: number, cx: number, cy: number, color: string) => {
    const k = si % 4;
    if (k === 1) return `<rect x="${cx - 4.5}" y="${cy - 4.5}" width="9" height="9" fill="${color}"/>`;
    if (k === 2) return `<polygon points="${cx},${cy - 6} ${cx + 5.5},${cy + 4} ${cx - 5.5},${cy + 4}" fill="${color}"/>`;
    if (k === 3) return `<polygon points="${cx},${cy - 6} ${cx + 6},${cy} ${cx},${cy + 6} ${cx - 6},${cy}" fill="${color}"/>`;
    return `<circle cx="${cx}" cy="${cy}" r="4" fill="${color}"/>`;
  };
  const read = series.map((ser) => `${ser.name}: ${ser.values.map((v, i) => `${labels[i] ?? i + 1} ${fmt(v)}${unit}`).join(', ')}`).join('. ');
  let s = `<svg viewBox="0 0 ${W} ${H}" class="chart" role="img" aria-label="${esc(`Line chart. ${read}.`)}">`;
  for (let g = 0; g <= 4; g++) {
    const v = (top * g) / 4;
    s += `<line x1="${L}" x2="${W - R}" y1="${y(v)}" y2="${y(v)}" class="grid"/><text x="${L - 8}" y="${y(v) + 4}" class="tick" text-anchor="end">${fmt(v)}${esc(unit)}</text>`;
  }
  labels.forEach((lab, i) => (s += `<text x="${x(i)}" y="${H - 8}" class="tick" text-anchor="middle">${esc(lab)}</text>`));
  series.forEach((ser, si) => {
    const pts = ser.values.map((v, i) => `${x(i)},${y(v)}`).join(' ');
    const dash = DASH[si % DASH.length] ? ` stroke-dasharray="${DASH[si % DASH.length]}"` : '';
    s += `<polyline points="${pts}" fill="none" stroke="${ser.color}" stroke-width="3.5" stroke-linejoin="round" stroke-linecap="round"${dash}/>`;
    ser.values.forEach((v, i) => {
      s += marker(si, x(i), y(v), ser.color);
      const above = si % 2 === 0;
      s += `<text x="${x(i)}" y="${y(v) + (above ? -9 : 17)}" class="val" text-anchor="middle">${fmt(v)}${esc(unit)}</text>`;
    });
    // The legend shows the line as drawn: its dash and its marker.
    const lx = L + si * LEG;
    s += `<line x1="${lx}" x2="${lx + 22}" y1="13" y2="13" stroke="${ser.color}" stroke-width="3.5"${dash}/>${marker(si, lx + 11, 13, ser.color)}<text x="${lx + 28}" y="18" class="legend">${esc(ser.name)}</text>`;
  });
  return s + '</svg>';
}

/** Table evidence (spreadsheets, histories) at its current cut. Cell text is escaped. */
export function tableHTML(spec: ChartSpec, view: ChartView): string {
  const t = spec.table!(view);
  const hi = new Set((t.hi ?? []).map(([r, c]) => `${r},${c}`));
  return `<table class="sheet"><thead><tr>${t.head.map((h) => `<th>${esc(h)}</th>`).join('')}</tr></thead><tbody>${t.rows
    .map((row, r) => `<tr>${row.map((cell, c) => `<td class="${hi.has(`${r},${c}`) ? 'hi' : ''}">${esc(cell)}</td>`).join('')}</tr>`)
    .join('')}</tbody></table>`;
}
