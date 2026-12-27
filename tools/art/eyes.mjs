// Finds the eyes in every character picture, so the game can make people blink without a second picture of each pose.
//
//   npm run art:eyes                    every picture that is new since the last run (a cheap PAID vision call or two each)
//   npm run art:eyes -- ada brad28      only these characters, again
//
// Writes src/assets/art/eyes.json: for each "<character>/<pose>" the two eyes as [x, y, width, height, skin, line] in the
// pixels of the 768×1024 picture, from the top of the upper lashes to the lower lid, with the colour of the skin beside
// the eye and of its lashes (measured here, free, every time). An empty list means nothing to close: the
// eyes are shut, covered or not there. src/ui/blink.ts draws the lids.
import { existsSync, readFileSync, readdirSync, statSync, writeFileSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import sharp from 'sharp';

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), '../..');
const ART = resolve(ROOT, 'src/assets/art');
const FILE = resolve(ART, 'eyes.json');
const MODEL = process.env.GEMINI_VISION_MODEL || 'gemini-3.8-flash';
const NOT_PEOPLE = ['bg', 'cover', 'film', 'desk', 'prop', 'card', 'title'];

const only = process.argv.slice(2);
const eyes = existsSync(FILE) ? JSON.parse(readFileSync(FILE, 'utf8')) : {};
const keys = readdirSync(ART)
  .filter((d) => statSync(resolve(ART, d)).isDirectory() && !NOT_PEOPLE.includes(d) && !d.startsWith('duck'))
  .flatMap((d) => readdirSync(resolve(ART, d)).filter((f) => f.endsWith('.webp') && !f.includes('_talk')).map((f) => `${d}/${f.replace('.webp', '')}`));
const todo = keys.filter((k) => (only.length ? only.includes(k) || only.includes(k.split('/')[0]) : !(k in eyes)));

async function ask(png, text) {
  for (let a = 1; a <= 5; a++) {
    const res = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/${MODEL}:generateContent`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'x-goog-api-key': process.env.GEMINI_API_KEY },
      body: JSON.stringify({ contents: [{ parts: [{ inlineData: { mimeType: 'image/png', data: png.toString('base64') } }, { text }] }], generationConfig: { temperature: 0, responseMimeType: 'application/json' } }),
      signal: AbortSignal.timeout(90_000),
    }).catch(() => null);
    const j = await res?.json().catch(() => null);
    const t = j?.candidates?.[0]?.content?.parts?.map((p) => p.text ?? '').join('');
    try {
      if (res?.ok && t) return JSON.parse(t);
    } catch {
      /* not JSON: ask again */
    }
    await new Promise((r) => setTimeout(r, a * 4000));
  }
  throw new Error('no answer');
}

async function find(key) {
  const file = resolve(ART, `${key}.webp`);
  const flat = await sharp(file).flatten({ background: '#8a8fa3' }).png().toBuffer();
  const { width: W, height: H } = await sharp(flat).metadata();
  const head = await ask(flat, 'Box around the face of this character, from eyebrows to chin and ear to ear. JSON: {"face":[ymin,xmin,ymax,xmax]} scaled 0 to 1000.');
  const [y0, x0, y1, x1] = head.face;
  const cx = ((x0 + x1) / 2000) * W;
  const cy = ((y0 + y1) / 2000) * H;
  const side = Math.min(W, Math.round(Math.max(((x1 - x0) / 1000) * W, ((y1 - y0) / 1000) * H) * 1.15));
  const left = Math.round(Math.max(0, Math.min(W - side, cx - side / 2)));
  const top = Math.round(Math.max(0, Math.min(H - side, cy - side / 2)));
  const crop = await sharp(flat).extract({ left, top, width: side, height: side }).resize(1000, 1000, { kernel: 'lanczos3' }).png().toBuffer();
  const r = await ask(crop, 'The eyes of this cartoon character. For each eye that is open and visible: a tight box from the top edge of the upper lash line to the lower lid, and from the inner to the outer corner. Leave out eyebrows and glasses frames. An eye that is already shut (a curved line), hidden or covered is not listed. JSON: {"eyes":[[ymin,xmin,ymax,xmax]]} scaled 0 to 1000.');
  return (r.eyes ?? []).slice(0, 2).map(([a, b, c, d]) => [left + (b / 1000) * side, top + (a / 1000) * side, ((d - b) / 1000) * side, ((c - a) / 1000) * side].map((v) => Math.round(v * 10) / 10)).sort((p, q) => p[0] - q[0]);
}

// Robots have a screen for a face: their eyes are lit shapes, so the colours are the screen's and the light's.
const { createServer } = await import('vite');
const server = await createServer({ root: ROOT, server: { middlewareMode: true, hmr: false, ws: false }, appType: 'custom', logLevel: 'error', optimizeDeps: { noDiscovery: true, include: [] } });
const { cast } = await server.ssrLoadModule('/src/data/cast.ts');
await server.close();
const robots = new Set(Object.values(cast).filter((c) => c.look.kind === 'robot').map((c) => c.art ?? c.id));

const luma = (c) => c[0] * 0.3 + c[1] * 0.59 + c[2] * 0.11;
const hex = (c) => `#${c.map((v) => v.toString(16).padStart(2, '0')).join('')}`;
const median = (l) => [0, 1, 2].map((i) => l.map((c) => c[i]).sort((a, b) => a - b)[l.length >> 1]);

async function paint(key) {
  if (!eyes[key].length) return;
  const { data, info } = await sharp(resolve(ART, `${key}.webp`)).flatten({ background: '#8a8fa3' }).removeAlpha().raw().toBuffer({ resolveWithObject: true });
  const px = (x, y) => {
    const i = (Math.max(0, Math.min(info.height - 1, Math.round(y))) * info.width + Math.max(0, Math.min(info.width - 1, Math.round(x)))) * 3;
    return [data[i], data[i + 1], data[i + 2]];
  };
  eyes[key] = eyes[key].map(([x, y, w, h]) => {
    const near = [];
    const inside = [];
    if (robots.has(key.split('/')[0])) {
      for (let k = 0; k < 40; k++) near.push(px(x - w * 0.45, y + (h * k) / 40), px(x + w * 1.45, y + (h * k) / 40));
      for (let i = 0; i < 20; i++) for (let j = 0; j < 20; j++) inside.push(px(x + w * (0.3 + i / 50), y + h * (0.3 + j / 50)));
      return [x, y, w, h, hex(median(near)), hex(median(inside))];
    }
    // Just under the eye. The lighter samples are skin; the rest can be a lash, a wrinkle or the rim of a pair of glasses.
    for (let i = 0; i <= 30; i++) for (let d = 0; d < 6; d++) near.push(px(x + w * (0.1 + (0.8 * i) / 30), y + h * 1.12 + 3 + d));
    near.sort((a, b) => luma(b) - luma(a));
    for (let i = 0; i < 40; i++) for (let j = 0; j < 12; j++) inside.push(px(x + (w * i) / 39, y + (h * 0.35 * j) / 11));
    inside.sort((a, b) => luma(a) - luma(b));
    return [x, y, w, h, hex(median(near.slice(near.length * 0.08, near.length * 0.4))), hex(median(inside.slice(0, 40)))];
  });
}

let n = 0;
const save = () => writeFileSync(FILE, `{\n${Object.keys(eyes).filter((k) => keys.includes(k)).sort().map((k) => `  ${JSON.stringify(k)}: ${JSON.stringify(eyes[k])}`).join(',\n')}\n}\n`);
const queue = [...todo];
await Promise.all(Array.from({ length: 10 }, async () => {
  for (let k; (k = queue.shift()); ) {
    try {
      eyes[k] = await find(k);
      if (++n % 50 === 0) { save(); console.log(`${n} of ${todo.length}`); }
    } catch (e) {
      console.error(`${k}: ${e.message}`);
    }
  }
}));
for (const k of Object.keys(eyes)) if (keys.includes(k)) await paint(k);
// A colour far from the same person's usual one was taken from a glasses rim, a sleeve or a red light: use the usual one.
const rgb = (h) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16));
const person = (k) => k.split('/')[0].replace(/(_c|_holiday|_pod|_night|_navy|_coat|_consult|_attr|28|_2|_cake)$/, '');
for (const p of new Set(keys.map(person))) {
  const mine = Object.keys(eyes).filter((k) => person(k) === p).flatMap((k) => eyes[k]);
  if (mine.length < 5) continue;
  for (const i of [4, 5]) {
    const usual = median(mine.map((e) => rgb(e[i])));
    for (const e of mine) if (Math.hypot(...rgb(e[i]).map((v, c) => v - usual[c])) > (i === 4 ? 60 : 110)) e[i] = hex(usual);
  }
}
// Lids over a pair of sunglasses would be drawn on the glasses, and Max's shocked eyes are two colours at once.
for (const k of ['pat_web/shock', 'max/shock']) if (eyes[k]) eyes[k] = [];
save();
console.log(`${n} pictures read, ${Object.keys(eyes).length} of ${keys.length} in eyes.json`);
