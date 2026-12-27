/**
 * Playing without a connection, and installing the game like an app. The service worker (tools/offline/sw.js) keeps the
 * page and every file as it is used; "Save the game on this device" fetches the rest at once. Only the built game has
 * a worker and a list of files, so on the dev server all of this is switched off.
 */
const FILES = 'ada-query-files';
/** The release whose files were all saved, so a new release can fetch what it changed. Not part of the save. */
const SAVED = 'ada-query.offline.v1';

interface List {
  version: string;
  files: [path: string, size: number][];
}

/** Chromium's own "install this site" question, held back until the player asks for it. */
interface InstallEvent extends Event {
  prompt(): Promise<unknown>;
}
let install: InstallEvent | null = null;

const able = () => import.meta.env.PROD && 'serviceWorker' in navigator && 'caches' in window;
const here = (f: string) => new URL(f, document.baseURI.replace(/[?#].*$/, '').replace(/index\.html$/, '')).href;

const flag = (v?: string | null): string | null => {
  try {
    if (v === null) localStorage.removeItem(SAVED);
    else if (v !== undefined) localStorage.setItem(SAVED, v);
    return localStorage.getItem(SAVED);
  } catch {
    return null;
  }
};

const list = async (): Promise<List | null> => {
  try {
    const res = await fetch(here('offline.json'), { cache: 'no-cache' });
    return res.ok ? ((await res.json()) as List) : null;
  } catch {
    return null;
  }
};

/** Starts the worker once the title screen is up, and brings a game that was saved whole up to date with a new release. */
export function startOffline() {
  if (!able()) return;
  addEventListener('beforeinstallprompt', (e) => {
    e.preventDefault();
    install = e as InstallEvent;
  });
  addEventListener('appinstalled', () => (install = null));
  const go = () =>
    void navigator.serviceWorker
      .register(here('sw.js'))
      .then(async () => {
        const saveData = (navigator as { connection?: { saveData?: boolean } }).connection?.saveData;
        if (flag() && flag() !== __APP_VERSION__ && !saveData) await saveAll(() => undefined);
      })
      // No worker (a private window, storage switched off): the game plays as before, with a connection.
      .catch(() => undefined);
  if (document.readyState === 'complete') go();
  else addEventListener('load', go, { once: true });
}

export interface OfflineState {
  /** Every file is on this device. */
  whole: boolean;
  /** What is still to be fetched, in bytes. */
  left: number;
}

const missing = async (l: List) => {
  const kept = new Set((await (await caches.open(FILES)).keys()).map((r) => r.url));
  return l.files.filter(([f]) => f.startsWith('assets/') && !kept.has(here(f)));
};

/** What is on this device. Null when it cannot be known or done here: the dev server, an old browser, no connection and nothing saved. */
export async function offlineState(): Promise<OfflineState | null> {
  if (!able()) return null;
  try {
    const l = await list();
    if (!l) return flag() ? { whole: true, left: 0 } : null;
    const m = await missing(l);
    return { whole: !m.length && !!flag(), left: m.reduce((n, [, size]) => n + size, 0) };
  } catch {
    return null;
  }
}

/** Fetches every file that is not on this device yet. False when some would not come or there is no room; what did arrive is kept. */
export async function saveAll(onProgress: (share: number) => void): Promise<boolean> {
  const l = await list();
  if (!l) return false;
  try {
    // So the browser does not clear the files when space runs low. Firefox asks the player first, and the answer may
    // never come: nothing waits for it.
    void navigator.storage?.persist?.().catch(() => false);
    const cache = await caches.open(FILES);
    const queue = await missing(l);
    const total = queue.reduce((n, [, size]) => n + size, 0);
    let done = 0;
    let failed = 0;
    const worker = async () => {
      for (let next = queue.pop(); next; next = queue.pop()) {
        const [f, size] = next;
        try {
          const res = await fetch(here(f));
          if (res.status !== 200) throw new Error(String(res.status));
          await cache.put(here(f), res);
        } catch {
          // Several in a row means the connection or the space has gone, not one unlucky file.
          if (++failed > 5) queue.length = 0;
        }
        done += size;
        onProgress(done / total);
      }
    };
    await Promise.all(Array.from({ length: 6 }, worker));
    if (failed) return false;
    flag(l.version);
    return true;
  } catch {
    return false;
  }
}

/** Frees the space: the pictures and sounds go, and come back one by one as they are used. */
export async function forgetAll() {
  flag(null);
  const cache = await caches.open(FILES);
  await Promise.all((await cache.keys()).filter((r) => /\.(webp|wav|mp3)$/.test(r.url)).map((r) => cache.delete(r)));
}

/** How this browser installs the game: its own question, the steps on an iPhone or iPad, or nothing to offer. */
export function installBy(): 'ask' | 'share' | null {
  if (matchMedia('(display-mode: standalone)').matches) return null;
  if (install) return 'ask';
  const apple = /iPhone|iPad/.test(navigator.userAgent) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
  return apple && able() ? 'share' : null;
}

export async function askInstall() {
  const e = install;
  install = null;
  await e?.prompt();
}
