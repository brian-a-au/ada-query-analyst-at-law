/**
 * The service worker: the game opens and plays without a connection. Built into dist/sw.js by plugin.mjs.
 *
 * - The page itself always comes from the network when there is one, so a new release shows at once. The kept copy is
 *   only for when there is none (or it takes too long).
 * - A file in assets/ has its content in its name and never changes, so a kept copy is always right.
 * - Other sites on the same address share this storage: only names that start with PREFIX are ever touched.
 */
const VERSION = '__VERSION__';
const CORE = ['__CORE__'];
const PREFIX = 'ada-query-';
/** One store for every release: the files of an old one are cleared once the new one has taken over. */
const FILES = `${PREFIX}files`;
const SLOW = 4000;

const root = new URL('./', self.location.href).href;

self.addEventListener('install', (e) => {
  e.waitUntil(
    (async () => {
      const cache = await caches.open(FILES);
      await Promise.all(
        CORE.map(async (f) => {
          const url = new URL(f, root).href;
          // Built files keep their names only while their content is the same: no need to fetch one twice.
          if (f.startsWith('assets/') && (await cache.match(url))) return;
          const res = await fetch(url, { cache: f.startsWith('assets/') ? 'default' : 'no-cache' });
          if (!res.ok) throw new Error(`${res.status} for ${f}`);
          await cache.put(url, res);
        }),
      );
    })(),
  );
});

/** Takes over once no page of the older release is open, and clears the files only that release used. */
self.addEventListener('activate', (e) => {
  e.waitUntil(
    (async () => {
      const list = await fetch(new URL('offline.json', root), { cache: 'no-cache' }).then((r) => (r.ok ? r.json() : null), () => null);
      if (list?.version === VERSION) {
        const cache = await caches.open(FILES);
        const now = new Set([root, ...list.files.map(([f]) => new URL(f, root).href)]);
        await Promise.all((await cache.keys()).filter((r) => !now.has(r.url)).map((r) => cache.delete(r)));
      }
      await self.clients.claim();
    })(),
  );
});

const within = (ms, p) => Promise.race([p, new Promise((_, no) => setTimeout(() => no(new Error('slow')), ms))]);

async function page(request) {
  const cache = await caches.open(FILES);
  // GitHub Pages lets a browser reuse the page for ten minutes. Asking the server each time costs one short answer.
  const fresh = fetch(request, { cache: 'no-cache' }).then(async (res) => {
    if (res.ok) await cache.put(root, res.clone());
    return res;
  });
  try {
    return await within(SLOW, fresh);
  } catch {
    return (await cache.match(root)) ?? fresh;
  }
}

async function file(request) {
  const cache = await caches.open(FILES);
  const kept = await cache.match(request.url);
  if (kept) return kept;
  const res = await fetch(request);
  // Storage can be full: the file still plays, it is only not kept.
  if (res.status === 200) await cache.put(request.url, res.clone()).catch(() => undefined);
  return res;
}

self.addEventListener('fetch', (e) => {
  const { request } = e;
  if (request.method !== 'GET' || !request.url.startsWith(root)) return;
  const at = request.url.slice(root.length).split(/[?#]/)[0];
  if (request.mode === 'navigate') {
    // Only the game's own page. The trailer and the licences are pages of their own and need a connection.
    if (at === '' || at === 'index.html') e.respondWith(page(request));
    return;
  }
  if (at.startsWith('assets/')) e.respondWith(file(request));
  // The icons and the manifest: from the network, or the kept copy without one.
  else if (CORE.includes(at)) e.respondWith(fetch(request).catch(async () => (await (await caches.open(FILES)).match(request.url)) ?? Response.error()));
});
