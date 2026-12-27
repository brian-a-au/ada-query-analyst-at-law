#!/usr/bin/env node
/**
 * Checks offline play on the built game (`npm run build` first): the worker starts, the title opens without a
 * connection, "Save the game on this device" fetches every file, a case then plays with no connection and no missing
 * picture or sound, "Free the space" gives it back, and the page still comes from the network when there is one.
 *
 *   npm run play:offline              in Chromium (needs `npx playwright install chromium` once)
 *   npm run play:offline -- --webkit  in Safari's engine (or --firefox)
 */
import { createReadStream, existsSync, readFileSync, statSync } from 'node:fs';
import { createServer } from 'node:http';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { chromium, firefox, webkit } from 'playwright';

const DIST = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../../dist');
if (!existsSync(path.join(DIST, 'sw.js'))) throw new Error('No dist/sw.js. Run npm run build first.');
const list = JSON.parse(readFileSync(path.join(DIST, 'offline.json'), 'utf8'));

// The game sits in a folder, as it does on GitHub Pages. `down` is the connection going away.
const TYPES = { html: 'text/html', js: 'text/javascript', css: 'text/css', json: 'application/json', webmanifest: 'application/manifest+json', png: 'image/png', webp: 'image/webp', wav: 'audio/wav', mp3: 'audio/mpeg', woff2: 'font/woff2' };
let down = false;
let title = null;
const server = createServer((req, res) => {
  if (down) return void req.socket.destroy();
  let f = decodeURIComponent(new URL(req.url, 'http://x').pathname).replace(/^\/game\//, '');
  if (f === '') f = 'index.html';
  const at = path.join(DIST, f);
  if (!at.startsWith(DIST) || !existsSync(at) || !statSync(at).isFile()) return void res.writeHead(404).end();
  res.writeHead(200, { 'content-type': TYPES[f.split('.').pop()] ?? 'application/octet-stream', 'cache-control': 'max-age=600' });
  if (f === 'index.html' && title) return void res.end(readFileSync(at, 'utf8').replace(/<title>.*?<\/title>/, `<title>${title}</title>`));
  createReadStream(at).pipe(res);
});
await new Promise((r) => server.listen(0, r));
const url = `http://localhost:${server.address().port}/game/`;

const problems = [];
const check = (ok, what) => {
  console.log(`${ok ? 'ok  ' : 'FAIL'} ${what}`);
  if (!ok) problems.push(what);
};
const browser = await (process.argv.includes('--webkit') ? webkit : process.argv.includes('--firefox') ? firefox : chromium).launch();
const page = await (await browser.newContext({ viewport: { width: 1280, height: 720 } })).newPage();
page.on('pageerror', (e) => problems.push(`page error: ${e.message}`) && console.log(`FAIL ${problems.at(-1)}`));
const open = async () => {
  await page.goto(url);
  await page.waitForSelector('[data-go=select]');
  // A full screen takes no press in its first moments.
  await page.waitForTimeout(700);
};
const kept = () => page.evaluate(async () => (await (await caches.open('ada-query-files')).keys()).map((r) => new URL(r.url).pathname.replace('/game/', '')));

try {
  await open();
  await page.evaluate(() => navigator.serviceWorker.ready);
  await page.waitForFunction(() => !!navigator.serviceWorker.controller);
  // A site next door on the same address keeps its own files.
  await page.evaluate(async () => (await caches.open('someone-else')).put('/other', new Response('theirs')));
  const core = await kept();
  check(core.includes('') && core.some((f) => f.endsWith('.js')) && core.some((f) => f.endsWith('.woff2')), `the worker keeps the page, the script and the fonts (${core.length} files)`);

  down = true;
  await open();
  check(true, 'the title opens without a connection');
  down = false;

  await page.click('[data-go=settings]');
  const save = page.getByRole('button', { name: /Save the game on this device/ });
  await save.waitFor();
  const label = await save.textContent();
  await save.click();
  await page.getByRole('button', { name: 'Saved on this device' }).waitFor({ timeout: 40_000 });
  const all = new Set(await kept());
  const lost = list.files.filter(([f]) => f.startsWith('assets/') && !all.has(f));
  check(!lost.length, `"${label}" fetches every file (${all.size})${lost.length ? `, but not ${lost.slice(0, 3).join(' ')}` : ''}`);

  down = true;
  const failed = [];
  page.on('requestfailed', (r) => failed.push(r.url().split('/').pop()));
  await open();
  await page.click('[data-go=select]');
  await page.waitForTimeout(600);
  await page.click('#screen [data-go="vanishing-signups"]');
  const said = new Set();
  for (let i = 0; i < 200 && said.size < 10; i++) {
    await page.waitForTimeout(150);
    const line = await page.evaluate(() => {
      const box = document.querySelector('#box');
      const waiting = box.classList.contains('waiting');
      if (waiting) document.querySelector('#advance').click();
      else document.querySelector('#screen:not([hidden]) button, .season-card, .film .skip')?.click();
      return waiting ? document.querySelector('#text').textContent : '';
    });
    if (line) said.add(line);
  }
  const broken = await page.evaluate(() => [...document.images].filter((i) => i.complete && !i.naturalWidth && i.src).map((i) => i.src));
  check(said.size >= 10 && !broken.length, `a case plays without a connection (${said.size} lines, ${broken.length} broken pictures)`);
  const missed = failed.filter((f) => /\.(js|css|webp|wav|mp3|woff2)$/.test(f));
  check(!missed.length, `nothing it asks for is missing${missed.length ? `: ${[...new Set(missed)].slice(0, 4).join(' ')}` : ''}`);
  down = false;

  title = 'A newer release';
  await open();
  check((await page.title()) === title, 'with a connection, the page comes from the network');

  await page.click('[data-go=settings]');
  await page.getByRole('button', { name: 'Free the space' }).click();
  await page.getByText('Removed. Your progress is still here.').waitFor();
  const after = await kept();
  check(!after.some((f) => /\.(wav|mp3)$/.test(f)) && after.some((f) => f.endsWith('.js')), `"Free the space" clears the pictures and sounds (${after.length} files left)`);
  check(await page.evaluate(async () => !!(await (await caches.open('someone-else')).match('/other'))), 'nothing of a neighbouring site is touched');
} catch (e) {
  check(false, `stopped: ${String(e).split('\n')[0]}`);
} finally {
  await browser.close();
  server.closeAllConnections();
  server.close();
}
console.log(problems.length ? `${problems.length} failed.` : 'All passed.');
process.exit(problems.length ? 1 : 0);
