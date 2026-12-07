import { readFileSync } from 'node:fs';
import { defineConfig } from 'vite';

// The version shown in Settings and on the crash screen is the one in package.json.
const { version } = JSON.parse(readFileSync(new URL('./package.json', import.meta.url), 'utf8')) as { version: string };

// Relative base so the build works on GitHub Pages or any static host.
export default defineConfig({
  base: './',
  define: { __APP_VERSION__: JSON.stringify(version) },
  build: {
    // The script file is about 1,670 kB, or 580 kB gzipped. About 890 kB of that is the 215 open-mouth
    // talking frames: each is under 4 kB, so Vite puts them inside the script file, and a mouth never
    // has to wait for a download. The rest is the case scripts (every line of dialogue and every piece
    // of evidence) and the code. That is fine for a game, so the size warning starts at 2 MB.
    chunkSizeWarningLimit: 2048,
  },
});
