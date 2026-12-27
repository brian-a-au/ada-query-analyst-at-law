import { readFileSync } from 'node:fs';
import { defineConfig } from 'vite';
import { offline } from './tools/offline/plugin.mjs';

// The version shown in Settings and on the crash screen is the one in package.json.
const { version } = JSON.parse(readFileSync(new URL('./package.json', import.meta.url), 'utf8')) as { version: string };

// Relative base so the build works on GitHub Pages or any static host.
export default defineConfig({
  base: './',
  plugins: [offline(version)],
  define: { __APP_VERSION__: JSON.stringify(version) },
  build: {
    // Pictures are always files of their own. The talking frames are under 4 kB each, and Vite would otherwise pack all
    // 370 of them into the script (1.5 MB), so that nothing could start until every mouth in the game had arrived.
    // A case fetches its own ahead of time (`View.preload`).
    assetsInlineLimit: (file) => (file.endsWith('.webp') ? false : undefined),
    // What is left is the code and the case scripts: every line of dialogue and every piece of evidence.
    chunkSizeWarningLimit: 2048,
  },
});
