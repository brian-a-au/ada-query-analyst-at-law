import { defineConfig } from 'vite';

// Relative base so the build works on GitHub Pages or any static host.
export default defineConfig({
  base: './',
  build: {
    // The bundle is mostly the case scripts (every line of dialogue and every piece of evidence), about
    // 720 kB, or 216 kB gzipped. That is fine for a game, so the size warning starts at 1 MB instead of 500 kB.
    chunkSizeWarningLimit: 1024,
  },
});
