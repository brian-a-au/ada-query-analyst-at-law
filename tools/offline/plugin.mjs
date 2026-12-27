/**
 * Offline play. After a build this writes two files into dist/:
 *
 * - `offline.json`: every file of the game with its size, for the "Save the game on this device" button.
 * - `sw.js`: the service worker (tools/offline/sw.js) with the version and the list of files it keeps from the start.
 *
 * The dev server has neither, so nothing is ever cached while working on the game.
 */
import { readFileSync, readdirSync, statSync, writeFileSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const HERE = path.dirname(fileURLToPath(import.meta.url));

/** Not part of the game: the trailer and its page, the picture for link previews, the licences, older font files and the worker itself. */
const LEAVE_OUT = /^(trailer\.|og\.jpg|licenses\/|404\.html|sw\.js|offline\.json)|\.woff$|\.map$/;
/** What the title screen needs. The pictures and sounds of a case are kept as they are used. */
const CORE = /^(index\.html|manifest\.webmanifest|[\w-]+\.png)$|\.(js|css|woff2)$/;

const filesIn = (dir, at = '') => readdirSync(path.join(dir, at), { withFileTypes: true }).flatMap((e) => (e.isDirectory() ? filesIn(dir, `${at}${e.name}/`) : [`${at}${e.name}`]));

export function offline(version) {
  let out = 'dist';
  return {
    name: 'offline',
    apply: 'build',
    configResolved(c) {
      out = path.resolve(c.root, c.build.outDir);
    },
    closeBundle() {
      const files = filesIn(out).filter((f) => !LEAVE_OUT.test(f)).sort();
      writeFileSync(path.join(out, 'offline.json'), JSON.stringify({ version, files: files.map((f) => [f, statSync(path.join(out, f)).size]) }));
      const core = files.filter((f) => CORE.test(f)).map((f) => (f === 'index.html' ? './' : f));
      const worker = readFileSync(path.join(HERE, 'sw.js'), 'utf8').replace("'__VERSION__'", JSON.stringify(version)).replace("['__CORE__']", JSON.stringify(core));
      if (worker.includes('__CORE__') || worker.includes('__VERSION__')) throw new Error('tools/offline/sw.js has lost one of its placeholders.');
      writeFileSync(path.join(out, 'sw.js'), worker);
    },
  };
}
