/**
 * The release badge in the README is a file in the repository (docs/release.svg), drawn by tools/badge.mjs when
 * `npm version` sets the version. This fails when the two disagree, e.g. after a version typed into package.json by hand.
 */
import { describe, expect, it } from 'vitest';
import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';

const read = (p: string) => readFileSync(resolve(__dirname, '..', p), 'utf8');

describe('the release badge', () => {
  const { version } = JSON.parse(read('package.json')) as { version: string };

  it('shows the version in package.json (run `node tools/badge.mjs` if not)', () => {
    expect(read('docs/release.svg')).toContain(`<title>release: v${version}</title>`);
  });

  it('is the one the README shows, with no badge service asked for the release', () => {
    const readme = read('README.md');
    expect(readme).toContain('<img src="docs/release.svg" alt="Latest release">');
    expect(readme).not.toContain('img.shields.io/github/v/release');
  });
});
