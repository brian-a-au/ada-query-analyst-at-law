// Draws the release badge in the README (docs/release.svg) from the version in package.json.
//
// The badge is a file in the repository so that it always loads. A badge that asks a badge service for the latest
// release is drawn on request, and when the service answers slowly GitHub shows the alt text in its place.
//
// `npm version <x.y.z>` runs this by itself (the "version" script in package.json). To run it by hand: node tools/badge.mjs
// tests/release.test.ts fails when the badge and package.json disagree.
import { readFileSync, writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, resolve } from 'node:path';

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), '..');

// Verdana at 11px, near enough: the text is stretched to this width, so a small error only changes the spacing.
const widthOf = (s) => [...s].reduce((w, c) => w + (c === '.' ? 4 : c === 'v' ? 6.5 : /[0-9]/.test(c) ? 7 : 6.5), 0);

export function badge(version) {
  const label = 'release', value = `v${version}`;
  const lw = 49, tw = Math.round(widthOf(value)), vw = tw + 10, w = lw + vw;
  const lx = lw * 5 + 10, vx = (lw + vw / 2) * 10;
  const text = (x, s, len) =>
    `<g aria-hidden="true" fill="#010101"><text x="${x}" y="150" fill-opacity=".3" textLength="${len}">${s}</text></g><text x="${x}" y="140" textLength="${len}">${s}</text>`;
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="20" role="img" aria-label="${label}: ${value}"><title>${label}: ${value}</title><linearGradient id="s" x2="0" y2="100%"><stop offset="0" stop-color="#bbb" stop-opacity=".1"/><stop offset="1" stop-opacity=".1"/></linearGradient><clipPath id="r"><rect width="${w}" height="20" rx="3"/></clipPath><g clip-path="url(#r)"><rect width="${lw}" height="20" fill="#555"/><rect x="${lw}" width="${vw}" height="20" fill="#007ec6"/><rect width="${w}" height="20" fill="url(#s)"/></g><g fill="#fff" text-anchor="middle" font-family="Verdana,Geneva,DejaVu Sans,sans-serif" text-rendering="geometricPrecision" font-size="110" transform="scale(.1)">${text(lx, label, 390)}${text(vx, value, tw * 10)}</g></svg>\n`;
}

if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const { version } = JSON.parse(readFileSync(resolve(ROOT, 'package.json'), 'utf8'));
  writeFileSync(resolve(ROOT, 'docs/release.svg'), badge(version));
  console.log(`docs/release.svg: v${version}`);
}
