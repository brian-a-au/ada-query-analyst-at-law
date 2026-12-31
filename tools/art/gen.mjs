#!/usr/bin/env node
/**
 * Art pipeline: Gemini image generation → magenta key-out → game-ready WebP.
 *
 *   node tools/art/gen.mjs test                 one image to check your key
 *   node tools/art/gen.mjs refs [ids…] [--n 3]  reference candidates per character
 *   node tools/art/gen.mjs pick <id> <n>        approve candidate n as the reference
 *   node tools/art/gen.mjs personas [ids…]      disguises and props made without a pick (see PERSONAS)
 *   node tools/art/gen.mjs poses [ids…] [--pose shock] [--force]
 *   node tools/art/gen.mjs gestures [ids…] --max <n>  the quick frames of a gesture; n pictures in total, tries included
 *   node tools/art/gen.mjs talk [ids…]          optional mouth-open frames for talking
 *   node tools/art/gen.mjs scenes [spots…]      backgrounds and desks
 *   node tools/art/gen.mjs props [ids…]         pictures of evidence (the Shame Mug)
 *   node tools/art/gen.mjs reveals [case ids…]  the picture of what really happened, one per case
 *   node tools/art/gen.mjs fix <spot> "…"       correct one background, keeping the old one in art-src/bg-before
 *   node tools/art/gen.mjs pack [names…]        key out + resize into src/assets/art
 *   node tools/art/gen.mjs review               build art-src/review.html to look at everything
 *
 * Raw generations live in art-src/ (git-ignored). Packed art lives in
 * src/assets/art/ and is committed. Existing files are skipped unless --force.
 * Reads GEMINI_API_KEY from .env. Model: GEMINI_IMAGE_MODEL (default below).
 */
import { readFile, writeFile, mkdir, readdir, copyFile, access } from 'node:fs/promises';
import { existsSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { FILM } from './films.mjs';
import { GESTURES } from './gestures.mjs';
import { REVEALS } from './reveals.mjs';
import { closeFront } from './fronts.mjs';
import { COVERS, STYLE, CHARACTERS, POSES, ROBOT_POSES, SCENES, DESKS, POSE_NOTES, PERSONAS, CALLER_POSES, DUCK_POSES, POSE_SETS, EXTRA_POSES, PROPS, AGENTS, AGENT_POSES } from './config.mjs';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..');
const RAW = path.join(ROOT, 'art-src');
const OUT = path.join(ROOT, 'src/assets/art');
const API = 'https://generativelanguage.googleapis.com/v1beta';

// ------------------------------------------------------------------ setup

async function loadEnv() {
  try {
    const text = await readFile(path.join(ROOT, '.env'), 'utf8');
    for (const line of text.split(/\r?\n/)) {
      const m = line.match(/^\s*([A-Z0-9_]+)\s*=\s*(.*)\s*$/);
      if (m && !process.env[m[1]]) process.env[m[1]] = m[2].replace(/^['"]|['"]$/g, '');
    }
  } catch {
    /* no .env: rely on the environment */
  }
}

const args = process.argv.slice(2);
const cmd = args[0];
const flags = {};
const rest = [];
for (let i = 1; i < args.length; i++) {
  if (args[i].startsWith('--')) {
    const k = args[i].slice(2);
    const v = args[i + 1] && !args[i + 1].startsWith('--') ? args[++i] : true;
    flags[k] = v;
  } else rest.push(args[i]);
}

const MODEL = () => process.env.GEMINI_IMAGE_MODEL || 'gemini-nano-banana-3';
let made = 0;

const exists = async (p) => access(p).then(() => true, () => false);
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const ids = (all) => (rest.length ? rest.filter((r) => r in all) : Object.keys(all));

// ------------------------------------------------------------------ Gemini

function findImage(json) {
  // Interactions API
  if (json?.output_image?.data) return json.output_image.data;
  for (const step of json?.steps ?? []) {
    if (step.type !== 'model_output') continue;
    for (const c of step.content ?? []) if (c.type === 'image' && c.data) return c.data;
  }
  // generateContent API
  for (const cand of json?.candidates ?? []) {
    for (const p of cand.content?.parts ?? []) {
      const d = p.inlineData?.data ?? p.inline_data?.data;
      if (d) return d;
    }
  }
  return null;
}

async function post(url, body) {
  const res = await fetch(url, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', 'x-goog-api-key': process.env.GEMINI_API_KEY },
    body: JSON.stringify(body),
  });
  const text = await res.text();
  let json = null;
  try {
    json = JSON.parse(text);
  } catch {
    /* not JSON */
  }
  return { status: res.status, json, text };
}

/** Generate one image. refs: array of PNG/JPEG buffers used as character references. */
async function generate(prompt, { refs = [], aspect = '3:4' } = {}) {
  const images = refs.map((b) => ({ data: b.toString('base64'), mime: sniff(b) }));
  for (let attempt = 1; attempt <= 4; attempt++) {
    // 1) Interactions API (current docs)
    let r = await post(`${API}/interactions`, {
      model: MODEL(),
      input: [{ type: 'text', text: prompt }, ...images.map((i) => ({ type: 'image', mime_type: i.mime, data: i.data }))],
      response_format: { type: 'image', mime_type: 'image/png', aspect_ratio: aspect, image_size: '1K' },
    });
    // 2) Fall back to generateContent if the interactions endpoint isn't available for this key/model
    if (r.status === 404 || (r.status === 400 && !findImage(r.json))) {
      r = await post(`${API}/models/${MODEL()}:generateContent`, {
        contents: [{ parts: [{ text: prompt }, ...images.map((i) => ({ inline_data: { mime_type: i.mime, data: i.data } }))] }],
        generationConfig: { responseModalities: ['IMAGE'], imageConfig: { aspectRatio: aspect } },
      });
    }
    const img = findImage(r.json);
    if (r.status === 200 && img) {
      made++;
      return Buffer.from(img, 'base64');
    }
    const msg = r.json?.error?.message ?? r.text.slice(0, 300);
    if (r.status === 429 || r.status >= 500) {
      // Say which limit was hit: a per-minute limit clears by itself, a per-day one does not.
      console.log(`  …busy (${r.status}), retrying in ${attempt * 10}s${attempt === 1 ? `: ${String(msg).replace(/\s+/g, ' ').slice(0, 240)}` : ''}`);
      await sleep(attempt * 10_000);
      continue;
    }
    if (r.status === 200) {
      console.log('  …no image came back (possibly a safety block). Retrying.');
      continue;
    }
    throw new Error(`Gemini error ${r.status}: ${msg}`);
  }
  throw new Error('Gave up after 4 attempts.');
}

function sniff(b) {
  if (b[0] === 0x89 && b[1] === 0x50) return 'image/png';
  if (b[0] === 0xff && b[1] === 0xd8) return 'image/jpeg';
  if (b.slice(8, 12).toString() === 'WEBP') return 'image/webp';
  return 'image/png';
}

async function save(file, buf) {
  await mkdir(path.dirname(file), { recursive: true });
  const sharp = (await import('sharp')).default;
  await sharp(buf).png().toFile(file);
  console.log(`  ✓ ${path.relative(ROOT, file)}`);
}

// ------------------------------------------------------------------ commands

// Hunch, and any Hunch in costume (`hunch_attr`): their faces are screens, so they take the robot poses.
const isRobot = (id) => id === 'hunch' || PERSONAS[id]?.from === 'hunch';
/** Everything that can have poses: picked characters plus personas. */
const ALL = { ...CHARACTERS, ...PERSONAS };
// The Series D agents: screen faces too, each in its own glow colour.
const isAgent = (id) => AGENTS.includes(id);
const tableFor = (id) => ({ ...(isRobot(id) ? ROBOT_POSES : isAgent(id) ? AGENT_POSES : id === 'caller' ? CALLER_POSES : id === 'duck' || id === 'duck13' ? DUCK_POSES : POSES), ...(EXTRA_POSES[id] ?? {}) });
const posesFor = (id) => POSE_SETS[id] ?? Object.keys(tableFor(id)).filter((p) => p !== 'normal');
const styleFor = (id) => PERSONAS[id]?.style ?? STYLE;
const refFile = (id) => path.join(RAW, 'ref', `${id}.png`);

async function cmdTest() {
  console.log(`Model: ${MODEL()}`);
  const buf = await generate(`${STYLE} A friendly office worker giving a thumbs up.`);
  await save(path.join(RAW, 'test.png'), buf);
  console.log('Key works. Open art-src/test.png to see the style.');
}

async function cmdRefs() {
  const n = Number(flags.n ?? 3);
  for (const id of ids(CHARACTERS)) {
    console.log(`Reference candidates: ${id}`);
    for (let i = 1; i <= n; i++) {
      const file = path.join(RAW, 'candidates', id, `${i}.png`);
      if (!flags.force && (await exists(file))) continue;
      const face = isRobot(id) ? ROBOT_POSES.normal : isAgent(id) ? AGENT_POSES.normal : POSES.normal;
      await save(file, await generate(`${STYLE} ${CHARACTERS[id]} ${face} This is the official reference design for this character.`));
    }
  }
  console.log('\nNext: node tools/art/gen.mjs review, then pick one per character, e.g. node tools/art/gen.mjs pick ada 2');
}

async function cmdPick() {
  const [id, n] = rest;
  const src = path.join(RAW, 'candidates', id ?? '', `${n}.png`);
  if (!id || !n || !(await exists(src))) throw new Error('Usage: pick <character> <number>, e.g. pick ada 2');
  await mkdir(path.join(RAW, 'ref'), { recursive: true });
  await copyFile(src, refFile(id));
  await copyFile(src, path.join(RAW, 'poses', id, 'normal.png')).catch(async () => {
    await mkdir(path.join(RAW, 'poses', id), { recursive: true });
    await copyFile(src, path.join(RAW, 'poses', id, 'normal.png'));
  });
  console.log(`✓ ${id}: candidate ${n} is now the reference and the "normal" pose.`);
}

async function cmdPoses() {
  for (const id of ids(ALL)) {
    if (!(await exists(refFile(id)))) {
      console.log(`Skipping ${id}: no reference yet (${id in PERSONAS ? 'run personas' : 'run refs, then pick'}).`);
      continue;
    }
    const ref = await readFile(refFile(id));
    const table = tableFor(id);
    const poses = flags.pose ? [flags.pose] : posesFor(id);
    console.log(`Poses: ${id}`);
    for (const pose of poses) {
      const file = path.join(RAW, 'poses', id, `${pose}.png`);
      if (!flags.force && (await exists(file))) continue;
      const prompt =
        `Edit the reference image of this character. Keep the exact same character design, face, hair, outfit, colors, art style, line weight, framing, size and position in the frame. ` +
        `Change only the expression and gesture: ${table[pose]} ${POSE_NOTES[id] ?? ''} ` +
        (id === 'caller' ? '' : 'Keep both hands and arms fully inside the image; nothing may be cut off at the left or right edge. ') +
        `Keep the plain flat solid pure magenta (#FF00FF) background. ${styleFor(id)}`;
      await save(file, await generate(prompt, { refs: [ref] }));
    }
  }
}

/** Every try is a picture that was paid for, kept or not, so the count lives in a file and `--max` stops a run in time. */
const TRIES = path.join(RAW, 'gesture', 'tries.txt');

/**
 * The frames of a gesture (gestures.mjs): `gestures ada brad`, `gestures ada/slam` or `gestures ada/slam/2`. The frame the
 * gesture is about comes first, from the reference. The others are drawn from the reference and that frame.
 */
async function cmdGestures() {
  const max = Number(flags.max ?? 0);
  if (!max) throw new Error('Say how many pictures may be made in total, tries included: gestures ada --max 100');
  let tries = (await exists(TRIES)) ? Number(await readFile(TRIES, 'utf8')) : 0;
  const names = rest.length ? rest : Object.keys(GESTURES);
  for (const name of names) if (!GESTURES[name.split('/')[0]]) throw new Error(`No gesture is written for "${name}" in gestures.mjs.`);
  const jobs = names.flatMap((name) => {
    const [id, only, frame] = name.split('/');
    return Object.entries(GESTURES[id]).filter(([g]) => !only || g === only).map(([g, spec]) => ({ id, g, spec, frame: Number(frame ?? 0) }));
  });
  const one = async ({ id, g, spec, frame }) => {
    const ref = await readFile(refFile(id));
    const file = (n) => path.join(RAW, 'gesture', id, `${g}_${n}.png`);
    const draw = async (n) => {
      if (frame ? n !== frame : !flags.force && (await exists(file(n)))) return;
      if (tries >= max) return console.log(`  Stopped before ${id}/${g}_${n}: ${tries} pictures made, and ${max} is the limit.`);
      tries++;
      await mkdir(path.dirname(file(n)), { recursive: true });
      await writeFile(TRIES, String(tries));
      const refs = n === spec.hit ? [ref] : [ref, await readFile(file(spec.hit))];
      const prompt =
        `One frame of a short hand-drawn animation. ${n === spec.hit ? 'Edit the reference image of this character.' : `The first image is the reference of this character. The second image is ${n < spec.hit ? 'a later' : 'an earlier'} frame of the same movement: match its sleeves, hands and props. Draw the frame described here, not a copy of either image.`} ` +
        'Keep the exact same character design, face, hair, outfit, colors, art style, line weight, framing, and the size and position of the head and body in the frame. ' +
        `Change only the expression and gesture: ${spec.frames[n - 1]} ${POSE_NOTES[id] ?? ''} ` +
        'Exactly two arms and two hands with five fingers each (little robot arms have none). Keep both hands and arms fully inside the image; nothing may be cut off at the left or right edge. No desk, table or surface is drawn: it is added later. No motion blur. ' +
        `Keep the plain flat solid pure magenta (#FF00FF) background. ${styleFor(id)}`;
      await save(file(n), await generate(prompt, { refs }));
    };
    await draw(spec.hit);
    if (!(await exists(file(spec.hit)))) return;
    await Promise.all(spec.frames.map((_, i) => i + 1).filter((n) => n !== spec.hit).map(draw));
  };
  // Twelve gestures at a time: only the frames around a main frame wait for it.
  await Promise.all(Array.from({ length: 12 }, async () => {
    for (let j = jobs.shift(); j; j = jobs.shift()) await one(j);
  }));
  console.log(`Pictures made for gestures so far, tries included: ${tries}.`);
}

/** Disguises and props: generated straight to a reference and a "normal" pose, no pick needed. */
async function cmdPersonas() {
  for (const id of ids(PERSONAS)) {
    const p = PERSONAS[id];
    if (!flags.force && (await exists(refFile(id)))) continue;
    // Packed art with no raw files behind it (a fresh clone, or a costume whose raw files were replaced) is kept unless it is asked for by name.
    if (!rest.includes(id) && existsSync(path.join(OUT, id)) && !existsSync(path.join(RAW, 'poses', id))) {
      console.log(`Keeping ${id}: its packed art is already in src/assets/art. Name it to redraw it.`);
      continue;
    }
    let buf;
    if (p.from) {
      if (!(await exists(refFile(p.from)))) {
        console.log(`Skipping ${id}: pick a reference for ${p.from} first.`);
        continue;
      }
      const ref = await readFile(refFile(p.from));
      buf = await generate(
        'Edit the reference image. Keep the exact same person: same face, skin, hair color, beauty mark, build, art style, line weight, framing and plain flat magenta (#FF00FF) background. ' +
          `Change only the outfit and accessories: ${p.prompt} ${tableFor(id).normal} ${STYLE}`,
        { refs: [ref] },
      );
    } else {
      buf = await generate(`${p.style} ${p.prompt} ${tableFor(id).normal}`);
    }
    console.log(`Persona: ${id}`);
    await save(refFile(id), buf);
    await save(path.join(RAW, 'poses', id, 'normal.png'), buf);
  }
}

async function cmdTalk() {
  for (const id of ids(ALL).filter((i) => i !== 'caller' && i !== 'duck' && i !== 'duck13')) {
    const dir = path.join(RAW, 'poses', id);
    if (!(await exists(dir))) continue;
    console.log(`Talking frames: ${id}`);
    for (const f of await readdir(dir)) {
      // The breakdown face is one held picture: nobody speaks in it, so it gets no talking frame.
      if (!f.endsWith('.png') || f.includes('_talk') || f === 'broken.png') continue;
      const file = path.join(dir, f.replace('.png', '_talk.png'));
      if (!flags.force && (await exists(file))) continue;
      const src = await readFile(path.join(dir, f));
      const prompt =
        'Edit this image. Change ONLY the mouth so it is open mid-word as if speaking (for a robot, the screen mouth is an open rounded shape). ' +
        'Everything else must stay pixel-identical: same face, eyes, pose, outfit, framing and magenta background.';
      await save(file, await generate(prompt, { refs: [src] }));
    }
  }
}

/** Pictures of evidence, one per key in PROPS. */
async function cmdProps() {
  for (const id of ids(PROPS)) {
    const f = path.join(RAW, 'prop', `${id}.png`);
    if (!flags.force && (await exists(f))) continue;
    console.log(`Prop: ${id}`);
    await save(f, await generate(PROPS[id]));
  }
}

async function cmdScenes() {
  // With no names: every background, and every desk (some desks, like potluckr_desk, have no background of the same name).
  const wanted = rest.length ? rest : [...new Set([...Object.keys(SCENES), ...Object.keys(DESKS)])];
  for (const spot of wanted) {
    if (SCENES[spot]) {
      const f = path.join(RAW, 'bg', `${spot}.png`);
      if (flags.force || !(await exists(f))) {
        console.log(`Background: ${spot}`);
        await save(f, await generate(SCENES[spot], { aspect: '16:9' }));
      }
    }
    if (DESKS[spot]) {
      const f = path.join(RAW, 'desk', `${spot}.png`);
      if (flags.force || !(await exists(f))) {
        console.log(`Desk: ${spot}`);
        await save(f, await generate(DESKS[spot], { aspect: '21:9' }));
      }
    }
  }
}

/** The scenes that open and close a season, by shot (every one that is still missing without a name). */
async function cmdFilms() {
  for (const id of rest.length ? rest : Object.keys(FILM)) {
    const c = FILM[id];
    if (!c) throw new Error(`No shot is written for "${id}" in films.mjs.`);
    const f = path.join(RAW, 'film', `${id}.png`);
    if (!flags.force && (await exists(f))) continue;
    console.log(`Shot: ${id}`);
    const refs = await Promise.all(c.who.map((w) => readFile(path.join(RAW, 'poses', `${w}.png`))));
    const prompt = `One shot from the animated opening of a comedy courtroom visual novel game. Wide cinematic frame, in the exact drawing style of the reference pictures: the same clean ink outlines, cel shading and colours. The references show who is in the picture${refs.length > 1 ? ', in this order' : ''}. Keep each face, hair, skin tone, body shape and outfit exactly as in its reference, but draw them in a new pose inside the scene. Leave out the flat magenta background. ${c.prompt} Film lighting, depth from front to back, a little funny. The main action is in the middle third of the width, so that it survives being cropped to a phone, and the bottom fifth of the picture is plain and dark enough for a caption. Full scene to every edge, no border. No words, letters, numbers, logos or signatures anywhere.`;
    await save(f, await generate(prompt, { refs, aspect: '16:9' }));
  }
}

/** Case covers, by case id (every one that is still missing without a name). */
async function cmdCovers() {
  for (const id of rest.length ? rest : Object.keys(COVERS)) {
    const c = COVERS[id];
    if (!c) throw new Error(`No cover is written for "${id}" in COVERS.`);
    const f = path.join(RAW, 'cover', `${id}.png`);
    if (!flags.force && (await exists(f))) continue;
    console.log(`Cover: ${id}`);
    const refs = await Promise.all(c.who.map((w) => readFile(path.join(RAW, 'poses', `${w}.png`))));
    const prompt = `Cover illustration for one episode of a comedy courtroom visual novel game. Wide cinematic scene, in the exact drawing style of the reference pictures: the same clean ink outlines, cel shading and colours. The references show who is in the picture${refs.length > 1 ? ', in this order' : ''}. Keep each face, hair, skin tone, body shape and outfit exactly as in its reference, but draw them in a new pose inside the scene. Leave out the flat magenta background. ${c.prompt} One clear focal point that still reads when the picture is only 300 pixels wide. Dramatic light, a little funny. Full scene to every edge, no border. No words, letters, numbers, logos or signatures anywhere.`;
    await save(f, await generate(prompt, { refs, aspect: '16:9' }));
  }
}

/** What really happened, by case id: the picture shown once a case is broken. */
async function cmdReveals() {
  for (const id of rest.length ? rest : Object.keys(REVEALS)) {
    const c = REVEALS[id];
    if (!c) throw new Error(`No reveal is written for "${id}" in reveals.mjs.`);
    const f = path.join(RAW, 'reveal', `${id}.png`);
    if (!flags.force && (await exists(f))) continue;
    console.log(`Reveal: ${id}`);
    const refs = await Promise.all(c.who.map((w) => readFile(path.join(RAW, 'poses', `${w}.png`))));
    const prompt = `One full-screen comic illustration from a comedy courtroom visual novel game, shown at the moment the mystery is solved. Wide cinematic frame, in the exact drawing style of the reference pictures: the same clean ink outlines, cel shading and colours. The references show who is in the picture${refs.length > 1 ? ', in this order' : ''}. Keep each face, hair, skin tone, body shape and outfit exactly as in its reference, but draw them in a new pose inside the scene. Leave out the flat magenta background. ${c.prompt} The joke reads at a glance. Dramatic light, depth from front to back. The main action is in the middle half of the width, so that it survives being cropped to a phone, and the bottom fifth of the picture is plain floor, dark enough for a caption. Full scene to every edge, no border. No words, letters, numbers, logos or signatures anywhere.`;
    await save(f, await generate(prompt, { refs, aspect: '16:9' }));
  }
}

/** Corrects one background, case cover, shot of a season scene or reveal (`reveal/<case id>`): `fix witness "what to change"`. The picture it was made from is kept beside it, numbered. */
async function cmdFix() {
  const [name, what] = rest;
  const reveal = !!name?.startsWith('reveal/');
  const spot = name?.replace('reveal/', '');
  const f = path.join(RAW, reveal ? 'reveal' : COVERS[spot] ? 'cover' : FILM[spot] ? 'film' : 'bg', `${spot}.png`);
  if (!spot || !what || !(await exists(f))) throw new Error('Usage: fix <background or case id> "what to change", e.g. fix witness "Remove the shadow across the floor."');
  let n = 1;
  const kept = reveal ? `reveal-${spot}` : spot;
  while (await exists(path.join(RAW, 'bg-before', `${kept}-${n}.png`))) n++;
  await mkdir(path.join(RAW, 'bg-before'), { recursive: true });
  await copyFile(f, path.join(RAW, 'bg-before', `${kept}-${n}.png`));
  const prompt = `Edit this ${COVERS[spot] || FILM[spot] ? 'illustration' : 'background painting'}. ${what} Everything else must stay exactly the same: every person, every object, every word and its spelling, the camera angle, the light, the colors, the line work and the framing.`;
  await save(f, await generate(prompt, { refs: [await readFile(f)], aspect: '16:9' }));
}

// ------------------------------------------------------------------ packing

/**
 * Removes the magenta background. The key color is sampled from the corners,
 * then pixels close to it become transparent with a soft edge, and magenta
 * spill on the remaining edge pixels is neutralized.
 */
export async function keyOut(buf) {
  const sharp = (await import('sharp')).default;
  const { data, info } = await sharp(buf).ensureAlpha().raw().toBuffer({ resolveWithObject: true });
  const { width: w, height: h } = info;
  const px = (x, y) => (y * w + x) * 4;
  // Sample along the top edge (desks fill the bottom), keep only magenta-looking samples.
  const samples = [];
  for (let k = 0; k <= 10; k++) {
    const i = px(Math.round(2 + (k * (w - 5)) / 10), 2);
    if (data[i] > 150 && data[i + 2] > 150 && data[i + 1] < 110) samples.push(i);
  }
  const key = samples.length
    ? [0, 1, 2].map((c) => Math.round(samples.reduce((s, i) => s + data[i + c], 0) / samples.length))
    : [255, 0, 255];
  const dist = (i) => Math.hypot(data[i] - key[0], data[i + 1] - key[1], data[i + 2] - key[2]);
  const INNER = 70, OUTER = 150;
  for (let i = 0; i < data.length; i += 4) {
    const d = dist(i);
    // "Magenta-ness": red and blue both well above green.
    const mag = Math.min(data[i], data[i + 2]) - data[i + 1];
    if (d < INNER || (mag > 120 && d < OUTER)) {
      data[i + 3] = 0;
    } else if (d < OUTER && mag > 40) {
      const a = (d - INNER) / (OUTER - INNER);
      data[i + 3] = Math.round(255 * Math.min(1, a));
      // despill: pull red/blue down toward green
      const g = data[i + 1];
      data[i] = Math.round(g + (data[i] - g) * a * 0.6);
      data[i + 2] = Math.round(g + (data[i + 2] - g) * a * 0.6);
    }
  }
  return sharp(data, { raw: { width: w, height: h, channels: 4 } }).png().toBuffer();
}

/**
 * Sprites keep the generator's full 3:4 frame (no trimming), so every pose of a
 * character lines up at the same size and position, as the edit prompts ask.
 */
const SPRITE_W = 768, SPRITE_H = 1024;

/** A raw RGBA sprite at SPRITE_W × SPRITE_H with the magenta removed. */
async function spriteRaw(src) {
  const sharp = (await import('sharp')).default;
  const keyed = await keyOut(await readFile(src));
  return sharp(keyed)
    .resize(SPRITE_W, SPRITE_H, { fit: 'contain', position: 'bottom', background: { r: 0, g: 0, b: 0, alpha: 0 } })
    .ensureAlpha()
    .raw()
    .toBuffer();
}

/**
 * Sprites are most of the game's download, and they are drawn at about their own size on a sharp
 * screen, so they keep their pixels and save on encoding instead: quality 78 at the slowest, best
 * effort looks the same as 86 even zoomed in, at about three quarters of the bytes.
 */
const SPRITE_WEBP = { quality: 78, alphaQuality: 80, effort: 6 };

async function writeSprite(raw, dest) {
  const sharp = (await import('sharp')).default;
  await mkdir(path.dirname(dest), { recursive: true });
  await sharp(raw, { raw: { width: SPRITE_W, height: SPRITE_H, channels: 4 } }).webp(SPRITE_WEBP).toFile(dest);
  console.log(`  ✓ ${path.relative(ROOT, dest)}`);
}

/**
 * Builds a talking frame that differs from the still ONLY at the mouth.
 * The model redraws the whole image when asked to open the mouth, which makes
 * outlines shimmer when the two frames alternate. So: find the densest patch of
 * change (the mouth), and blend just that patch of the talk frame onto the still.
 */
export function mouthOnly(still, talk, W = SPRITE_W, H = SPRITE_H) {
  const out = Buffer.from(still);
  const box = mouthBox(still, talk, W, H);
  if (!box) return out;
  eachMouthPixel(box, W, (i, w) => {
    for (let c = 0; c < 4; c++) out[i + c] = Math.round(still[i + c] * (1 - w) + talk[i + c] * w);
  });
  return out;
}

/**
 * The talking frame as the game draws it: the same canvas as the still, transparent everywhere but
 * the mouth, laid over the still (which stays visible). Over the still it gives exactly the picture
 * `mouthOnly` makes, at a few kilobytes instead of a whole second sprite.
 */
export function mouthPatch(still, talk, W = SPRITE_W, H = SPRITE_H) {
  const out = Buffer.alloc(W * H * 4);
  const box = mouthBox(still, talk, W, H);
  if (!box) return out;
  eachMouthPixel(box, W, (i, w) => {
    out[i] = talk[i];
    out[i + 1] = talk[i + 1];
    out[i + 2] = talk[i + 2];
    out[i + 3] = Math.round(talk[i + 3] * w);
  });
  return out;
}

/** Calls `fn(index, weight)` for each pixel of the feathered mouth box: weight 1 inside, fading to 0 at its edge. */
function eachMouthPixel({ x0, y0, x1, y1 }, W, fn) {
  const FEATHER = 10;
  for (let y = y0; y <= y1; y++) {
    for (let x = x0; x <= x1; x++) {
      const edge = Math.min(x - x0, x1 - x, y - y0, y1 - y);
      fn((y * W + x) * 4, Math.min(1, edge / FEATHER));
    }
  }
}

/** The densest patch of change between the two frames (the mouth), padded, or null if nothing changed. */
function mouthBox(still, talk, W, H) {
  const C = 8, gw = Math.ceil(W / C), gh = Math.ceil(H / C);
  const grid = new Uint16Array(gw * gh);
  for (let y = 0; y < H; y++) {
    for (let x = 0; x < W; x++) {
      const i = (y * W + x) * 4;
      const d = Math.abs(still[i] - talk[i]) + Math.abs(still[i + 1] - talk[i + 1]) + Math.abs(still[i + 2] - talk[i + 2]) + Math.abs(still[i + 3] - talk[i + 3]);
      if (d > 90) grid[Math.floor(y / C) * gw + Math.floor(x / C)]++;
    }
  }
  // Connected groups of "busy" cells; the group with the most changed pixels is the mouth.
  const busy = (k) => grid[k] >= 14;
  const seen = new Uint8Array(gw * gh);
  let best = null;
  for (let k = 0; k < grid.length; k++) {
    if (seen[k] || !busy(k)) continue;
    const stack = [k];
    seen[k] = 1;
    const box = { x0: gw, y0: gh, x1: 0, y1: 0, sum: 0 };
    while (stack.length) {
      const c = stack.pop(), cx = c % gw, cy = Math.floor(c / gw);
      box.sum += grid[c];
      box.x0 = Math.min(box.x0, cx); box.x1 = Math.max(box.x1, cx);
      box.y0 = Math.min(box.y0, cy); box.y1 = Math.max(box.y1, cy);
      for (const [dx, dy] of [[1, 0], [-1, 0], [0, 1], [0, -1], [1, 1], [-1, -1], [1, -1], [-1, 1]]) {
        const nx = cx + dx, ny = cy + dy, n = ny * gw + nx;
        if (nx < 0 || ny < 0 || nx >= gw || ny >= gh || seen[n] || !busy(n)) continue;
        seen[n] = 1;
        stack.push(n);
      }
    }
    if (!best || box.sum > best.sum) best = box;
  }
  if (!best) return null;
  const PAD = 14;
  return {
    x0: Math.max(0, best.x0 * C - PAD), y0: Math.max(0, best.y0 * C - PAD),
    x1: Math.min(W - 1, (best.x1 + 1) * C + PAD), y1: Math.min(H - 1, (best.y1 + 1) * C + PAD),
  };
}

async function cmdPack() {
  const sharp = (await import('sharp')).default;
  // With names (a person, a room, a desk or a piece of evidence): only those.
  const found = new Set();
  const wanted = (name) => {
    const n = name.replace('.png', '');
    if (rest.length && !rest.includes(n)) return false;
    found.add(n);
    return true;
  };
  const posesDir = path.join(RAW, 'poses');
  if (existsSync(posesDir)) {
    for (const id of await readdir(posesDir)) {
      if (!wanted(id)) continue;
      for (const f of await readdir(path.join(posesDir, id))) {
        if (!f.endsWith('.png') || f.endsWith('_talk.png')) continue;
        const src = path.join(posesDir, id, f);
        const still = await spriteRaw(src);
        await writeSprite(still, path.join(OUT, id, f.replace('.png', '.webp')));
        const talkSrc = src.replace('.png', '_talk.png');
        if (await exists(talkSrc)) {
          await writeSprite(mouthPatch(still, await spriteRaw(talkSrc)), path.join(OUT, id, f.replace('.png', '_talk.webp')));
        }
      }
    }
  }
  const gestureDir = path.join(RAW, 'gesture');
  if (existsSync(gestureDir)) {
    // `pack gesture` packs every gesture and nothing else.
    const all = rest.includes('gesture') && wanted('gesture');
    for (const id of Object.keys(GESTURES)) {
      if (!existsSync(path.join(gestureDir, id)) || !(all || wanted(id))) continue;
      for (const f of await readdir(path.join(gestureDir, id))) {
        if (f.endsWith('.png')) await writeSprite(await spriteRaw(path.join(gestureDir, id, f)), path.join(OUT, 'gesture', id, f.replace('.png', '.webp')));
      }
    }
  }
  const bgDir = path.join(RAW, 'bg');
  if (existsSync(bgDir)) {
    for (const f of await readdir(bgDir)) {
      if (!f.endsWith('.png') || !wanted(f)) continue;
      const dest = path.join(OUT, 'bg', f.replace('.png', '.webp'));
      await mkdir(path.dirname(dest), { recursive: true });
      await sharp(path.join(bgDir, f)).resize(1600, 900, { fit: 'cover' }).webp({ quality: 80 }).toFile(dest);
      console.log(`  ✓ ${path.relative(ROOT, dest)}`);
    }
  }
  const deskDir = path.join(RAW, 'desk');
  if (existsSync(deskDir)) {
    for (const f of await readdir(deskDir)) {
      if (!f.endsWith('.png') || !wanted(f)) continue;
      // Trim the empty space above the desk; the game pins the desk's top edge at a fixed height.
      const keyed = await keyOut(await readFile(path.join(deskDir, f)));
      const trimmed = await sharp(keyed).trim({ threshold: 1 }).toBuffer();
      const dest = path.join(OUT, 'desk', f.replace('.png', '.webp'));
      await mkdir(path.dirname(dest), { recursive: true });
      const { data, info } = await sharp(trimmed).resize({ width: 1680 }).ensureAlpha().raw().toBuffer({ resolveWithObject: true });
      closeFront(f.replace('.png', ''), data, info.width, info.height);
      await sharp(data, { raw: { width: info.width, height: info.height, channels: 4 } }).webp({ quality: 84, alphaQuality: 90 }).toFile(dest);
      console.log(`  ✓ ${path.relative(ROOT, dest)}`);
    }
  }
  const coverDir = path.join(RAW, 'cover');
  if (existsSync(coverDir)) {
    for (const f of await readdir(coverDir)) {
      if (!f.endsWith('.png') || !wanted(f)) continue;
      const dest = path.join(OUT, 'cover', f.replace('.png', '.webp'));
      await mkdir(path.dirname(dest), { recursive: true });
      await sharp(path.join(coverDir, f)).resize(960, 540, { fit: 'cover' }).webp({ quality: 80, effort: 6 }).toFile(dest);
      console.log(`  ✓ ${path.relative(ROOT, dest)}`);
    }
  }
  // Full-screen pictures: the shots of the season scenes, and the reveals.
  for (const kind of ['film', 'reveal']) {
    const dir = path.join(RAW, kind);
    if (!existsSync(dir)) continue;
    for (const f of await readdir(dir)) {
      if (!f.endsWith('.png') || !wanted(f)) continue;
      const dest = path.join(OUT, kind, f.replace('.png', '.webp'));
      await mkdir(path.dirname(dest), { recursive: true });
      await sharp(path.join(dir, f)).resize(1600, 900, { fit: 'cover' }).webp({ quality: 78, effort: 6 }).toFile(dest);
      console.log(`  ✓ ${path.relative(ROOT, dest)}`);
    }
  }
  const propDir = path.join(RAW, 'prop');
  if (existsSync(propDir)) {
    for (const f of await readdir(propDir)) {
      if (!f.endsWith('.png') || !wanted(f)) continue;
      const keyed = await keyOut(await readFile(path.join(propDir, f)));
      const trimmed = await sharp(keyed).trim({ threshold: 1 }).toBuffer();
      const dest = path.join(OUT, 'prop', f.replace('.png', '.webp'));
      await mkdir(path.dirname(dest), { recursive: true });
      await sharp(trimmed).resize({ width: 640, height: 640, fit: 'inside' }).webp({ quality: 86, alphaQuality: 90 }).toFile(dest);
      console.log(`  ✓ ${path.relative(ROOT, dest)}`);
    }
  }
  const unknown = rest.filter((n) => !found.has(n));
  if (unknown.length) throw new Error(`Nothing is called ${unknown.join(', ')}. Name a person (every pose is packed), a case (its cover and its reveal), a background, a desk or a piece of evidence.`);
  console.log('\nPacked. Run npm run dev to see the art in the game.');
}

async function cmdReview() {
  const sections = [];
  const grid = async (title, dir, filter = () => true) => {
    if (!existsSync(dir)) return;
    const rows = [];
    for (const sub of (await readdir(dir, { withFileTypes: true })).sort((a, b) => a.name.localeCompare(b.name))) {
      if (sub.isDirectory()) {
        const files = (await readdir(path.join(dir, sub.name))).filter((f) => /\.(png|webp)$/.test(f) && filter(f)).sort();
        rows.push(`<h3>${sub.name}</h3><div class="row">${files.map((f) => `<figure><img src="${path.relative(RAW, path.join(dir, sub.name, f))}"><figcaption>${f}</figcaption></figure>`).join('')}</div>`);
      } else if (/\.(png|webp)$/.test(sub.name)) {
        rows.push(`<figure><img src="${path.relative(RAW, path.join(dir, sub.name))}"><figcaption>${sub.name}</figcaption></figure>`);
      }
    }
    sections.push(`<h2>${title}</h2>${rows.join('')}`);
  };
  await grid('Reference candidates (pick one per character)', path.join(RAW, 'candidates'));
  await grid('Poses', path.join(RAW, 'poses'));
  await grid('Backgrounds', path.join(RAW, 'bg'));
  await grid('Desks', path.join(RAW, 'desk'));
  await grid('Packed for the game (checkerboard = transparent)', OUT);
  const html = `<!doctype html><meta charset="utf-8"><title>Art review</title><style>
    body{font-family:system-ui;background:#111;color:#eee;margin:24px}h2{margin-top:40px}h3{margin:18px 0 6px;color:#ffd43b}
    .row{display:flex;flex-wrap:wrap;gap:12px}figure{margin:0;display:inline-block;vertical-align:top}
    img{height:240px;background:repeating-conic-gradient(#444 0 25%,#666 0 50%) 0 0/20px 20px;border:1px solid #333}
    figcaption{font-size:12px;color:#aaa;text-align:center}</style><h1>Art review</h1>${sections.join('')}`;
  await mkdir(RAW, { recursive: true });
  await writeFile(path.join(RAW, 'review.html'), html);
  console.log(`Open ${path.relative(process.cwd(), path.join(RAW, 'review.html'))} in your browser.`);
}

// ------------------------------------------------------------------ main

const COMMANDS = { test: cmdTest, refs: cmdRefs, pick: cmdPick, personas: cmdPersonas, poses: cmdPoses, gestures: cmdGestures, talk: cmdTalk, scenes: cmdScenes, covers: cmdCovers, films: cmdFilms, reveals: cmdReveals, props: cmdProps, fix: cmdFix, pack: cmdPack, review: cmdReview };

async function main() {
  await loadEnv();
  const run = COMMANDS[cmd];
  if (!run) {
    console.log('Commands: test, refs, pick, personas, poses, gestures, talk, scenes, covers, films, reveals, props, fix, pack, review. See tools/art/README.md.');
    process.exit(cmd ? 1 : 0);
  }
  const needsKey = ['test', 'refs', 'personas', 'poses', 'gestures', 'talk', 'scenes', 'covers', 'films', 'props', 'fix'].includes(cmd);
  if (needsKey && !process.env.GEMINI_API_KEY) {
    console.error('No GEMINI_API_KEY. Add a line GEMINI_API_KEY=... to the .env file in the project folder.');
    process.exit(1);
  }
  try {
    await run();
  } catch (e) {
    console.error(`\n✗ ${e.message}`);
    process.exitCode = 1;
  } finally {
    if (made) console.log(`\nImages generated this run: ${made}.`);
  }
}

if (process.argv[1] && fileURLToPath(import.meta.url) === path.resolve(process.argv[1])) main();
