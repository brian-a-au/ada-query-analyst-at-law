/** Names written in a character's own colour have to be readable on the game's navy panels. */
import { expect, it } from 'vitest';
import { cast } from '../src/data/cast';
import { CASES } from '../src/data/cases';
import { contrast, onNavy } from '../src/ui/ink';

it('lightens every character colour until it can be read on navy', () => {
  for (const c of [...Object.values(cast), ...CASES.flatMap((x) => Object.values(x.cast))]) for (const ground of ['#0b1240', '#162154']) expect(contrast(onNavy(c.color), ground), `${c.id} ${c.color}`).toBeGreaterThanOrEqual(4.5);
});

it('leaves a colour that can be read already as it is', () => expect(onNavy('#ffd43b')).toBe('#ffd43b'));
