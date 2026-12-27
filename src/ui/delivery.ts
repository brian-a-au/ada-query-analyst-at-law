/**
 * How a line is spoken as it is typed: where the speaker takes a breath, and which words they shout.
 * Plain text in, numbers and pieces out, so `tests/delivery.test.ts` can check it without a page.
 */

/** A full stop after one of these does not end a sentence. */
const SHORT = /(?:^|[\s("“])(?:Ms|Mr|Mrs|Dr|St|No|vs|etc|e\.g|i\.e|incl|approx|a\.m|p\.m|[A-Z]|(?:[A-Z]\.)+[A-Z])\.$/;

/**
 * How long to wait before the next character, counted in characters: 1 is no pause at all.
 * `i` is how much of the text is on screen.
 */
export function breath(text: string, i: number): number {
  if (i <= 0 || i >= text.length) return 1;
  const last = text[i - 1]!;
  const next = text[i]!;
  if (last === '…' || (last === '.' && (next === '.' || text[i - 2] === '.') && /\.\.\.?/.test(text.slice(Math.max(0, i - 3), i + 2)))) return 8;
  if (last === '\n') return 8;
  // The pause comes after the closing quote or bracket, not before it.
  const closed = /["”')]/.test(last) ? text.slice(0, i).replace(/["”')]+$/, '') : text.slice(0, i);
  if (!/\s/.test(next)) return 1;
  if (/[.!?]$/.test(closed)) return SHORT.test(closed) ? 1 : 12;
  return /[,;:]$/.test(closed) ? 5 : 1;
}

/** Capitals that are how a thing is written, not how loudly it is said. */
const WRITTEN = new Set(['README', 'TODO', 'NULL', 'NULLS', 'RSVP', 'RVSP', 'INTERN', 'JSON', 'HTTP', 'HTML', 'KPIS', 'UTMS', 'SELECT', 'JOIN', 'WHERE', 'FROM', 'COUNT', 'STAFF', 'CEOS', 'STAR', 'TRIED', 'HERE', 'QUERYPOD', 'TRYSIGH']);

export interface Piece {
  text: string;
  loud: boolean;
}

/** The line in pieces, with every shouted word on its own. A quoted heading, a file name or a thought is not a shout. */
export function pieces(text: string): Piece[] {
  // A whole line in brackets is thought or read, not said.
  if (/^\([^)]*\)$/.test(text)) return [{ text, loud: false }];
  const out: Piece[] = [];
  let at = 0;
  // A run of capitals with one word of four letters or more in it: "NOT GUILTY", "I LOVE THIS".
  for (const run of text.matchAll(/(?<![\w#@.*/-])[A-Z][A-Z']*(?: [A-Z][A-Z']*)*(?![\w@/-]|\.\w)/g)) {
    const words = run[0].split(' ');
    if (!words.some((w) => w.replace(/'/g, '').length >= 4 && !WRITTEN.has(w))) continue;
    // Inside quotation marks somebody is reading aloud.
    const before = text.slice(0, run.index);
    if ((before.match(/["“”]/g)?.length ?? 0) % 2) continue;
    let w = run.index!;
    for (const word of words) {
      if (w > at) out.push({ text: text.slice(at, w), loud: false });
      out.push({ text: word, loud: true });
      at = w + word.length;
      w = at + 1;
    }
  }
  if (at < text.length) out.push({ text: text.slice(at), loud: false });
  return out;
}
