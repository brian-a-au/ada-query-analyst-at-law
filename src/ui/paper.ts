import type { Evidence, Paper } from '../engine/types';

/**
 * How a document looks. Evidence is plain text (`Evidence.detail`), and this file draws it as the thing it is: a chat, an
 * email, a query, a receipt. `paperOf` works out which from the item's name and text, so a new case needs nothing; an
 * item it gets wrong says so itself (`Evidence.paper`). Every word and number of the text is kept, in its order: only
 * the dots of a dotted line and the spaces that line up a column are drawn instead of written.
 */

const esc = (s: string) => s.replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);

/** Draws one run of text. The Reconcile puzzle passes its own, which makes every number a button. */
type Ink = (text: string) => string;

const RULES: [Paper, RegExp][] = [
  ['code', /\.(sql|py|ipynb)\b|\bSQL\b|pipeline\.py|README|Notebook, |Counter Query/],
  ['card', /^(Definition:|.*\bDefinition\b)|Dictionary|Index Card/],
  ['slide', /\bSlide \d|\bDeck\b/],
  ['mail', /\bEmail$|Investor Update|Pre-read/],
  ['chat', /^#|Slack|Thread|Hunch's Answer|Draft Tweet|Forum|Comments|Launch Note|Recording/],
  ['bill', /Receipt|Invoice|Ledger|Order #|Swag Order|Ballot/],
  ['form', /Contract|Order Form|Certificate|Commitment|Archive Order|Change Request/],
  ['log', /\bLog\b|Trace|Bucket|\bExport\b(?! (Settings|Spec))/],
  ['settings', /Settings|Config|Flag|Mapping|Export Spec|Instructions|Send List/],
  ['note', /Notebook|Notes?\b|Sticky|Napkin|Hunter's Box|Calendar|Meal Plan|Questions/],
  ['news', /Press Release|About|Billboard/],
];

/** What an item is drawn as. */
export function paperOf(ev: Pick<Evidence, 'name' | 'detail' | 'paper'>): Paper {
  if (ev.paper) return ev.paper;
  if (/^From: .*\n(To|Subject): /.test(ev.detail)) return 'mail';
  if (/^#[a-z-]+\b/.test(ev.detail)) return 'chat';
  return RULES.find(([, re]) => re.test(ev.name))?.[0] ?? 'report';
}

/** A line in columns, split where two or more spaces (or a dotted line) line it up. */
const cells = (line: string) => line.trim().split(/\s*\.{3,}\s*|\s{2,}/).filter((c) => c !== '');
const COLS = /\S(\s{2,}|\s*\.{4,}\s*)\S/;
const KEY = /^\s*([A-Z#Q][^:"“”.?!]{0,40}):\s+(\S.*)$/;
const SAID = /^((?:Mon|Tue|Wed|Thu|Fri|Sat|Sun) [A-Z][a-z]+ \d+\s{2,})?([A-Z][A-Za-z.]*(?: [A-Z(][A-Za-z.()]*| \([^)]*\)){0,3})(?:: |\s{2,}(\d{1,2}:\d{2})\s+|\s{2,})(\S.*)$/;
/** Words that head a line with a colon and are not somebody speaking. */
const LABELS = /^(Reply|Change|Confidence|Severity|Status|Revenue|Goal|Subject|Top comment|Ticket|Note|Total|Date)\b/;
const NUMERIC = /^[-+−(]?[$€£]?\d[\d,.]*(?:%|[KMBx])?\)?(?: ¹)?$/;

/** Lines that line up, as a table. A first line that starts further in has no cell over the first column. */
function table(rows: string[], ink: Ink): string {
  const split = rows.map(cells);
  const wide = Math.max(...split.map((r) => r.length));
  const body = split.map((r, i) => (r.length < wide && /^\s{4,}/.test(rows[i]!) ? [...Array<string>(wide - r.length).fill(''), ...r] : [...r, ...Array<string>(wide - r.length).fill('')]));
  const dotted = rows.some((r) => /\.{4,}/.test(r));
  return `<table class="cols${dotted ? ' dotted' : ''}"><tbody>${body.map((r) => `<tr>${r.map((c, j) => `<td class="${j && NUMERIC.test(c) ? 'n' : ''}">${ink(c)}</td>`).join('')}</tr>`).join('')}</tbody></table>`;
}

/** The lines of a printed document: tables where the text lines up, label and value, lists, and plain lines. */
function printed(lines: string[], ink: Ink): string {
  let out = '';
  for (let i = 0; i < lines.length; i++) {
    const l = lines[i]!;
    if (!l.trim()) {
      out += '<div class="sp"></div>';
      continue;
    }
    // Two or more lines in a row that line up are a table. One on its own is a table with one row.
    let n = i;
    while (n < lines.length && COLS.test(lines[n]!.trim())) n++;
    const group = lines.slice(i, n);
    const widths = new Set(group.map((r) => cells(r).length));
    if (group.length && (widths.size === 1 || (widths.size === 2 && cells(group[0]!).length === Math.max(...widths) - 1))) {
      out += table(group, ink);
      i = n - 1;
      continue;
    }
    // "Mon 412 · Tue 409 · Wed 418": a strip of small readings.
    const strip = l.trim().split(' · ');
    if (strip.length >= 3 && strip.every((s) => s.length <= 24 && /\d[\d,.]*[%KM]?$/.test(s))) {
      out += `<div class="strip">${strip.map((s) => `<span>${ink(s)}</span>`).join('<i> · </i>')}</div>`;
      continue;
    }
    const kv = KEY.exec(l);
    if (kv && !COLS.test(l.trim())) {
      out += `<div class="kv"><span class="k">${ink(`${kv[1]!}:`)}</span> <span class="v">${ink(kv[2]!)}</span></div>`;
      continue;
    }
    const item = /^\s*(•|✅|❌|☐|☑|\[[x ]\]|\d{1,2}\.)\s+(.*)$/.exec(l);
    if (item) {
      out += `<div class="li"><span class="b">${esc(item[1]!)}</span> <span>${ink(item[2]!)}</span></div>`;
      continue;
    }
    out += `<div class="ln">${ink(l)}</div>`;
  }
  return out;
}

/** A script or a log: every space kept, comments in grey, and the words of SQL and Python picked out. */
function typed(lines: string[], ink: Ink): string {
  const WORDS = /\b(select|from|where|join|left|outer|on|as|and|or|insert|into|group by|order by|limit|coalesce|count|sum|def|for|in|if|return|import|not|null|true|false)\b/gi;
  return lines
    .map((l) => {
      const at = l.search(/--|#(?!\d)|\/\//);
      const code = at < 0 ? l : l.slice(0, at);
      let html = '';
      let from = 0;
      for (const m of code.matchAll(WORDS)) {
        html += ink(code.slice(from, m.index)) + `<b>${esc(m[0])}</b>`;
        from = m.index + m[0].length;
      }
      html += ink(code.slice(from));
      return `<div class="row">${html}${at < 0 ? '' : `<i>${ink(l.slice(at))}</i>`}${l ? '' : ' '}</div>`;
    })
    .join('');
}

const TINTS = ['#7950f2', '#1971c2', '#c2255c', '#2b8a3e', '#b35c00', '#0b7285'];
const tint = (name: string) => TINTS[[...name].reduce((h, c) => (h * 31 + c.charCodeAt(0)) >>> 0, 7) % TINTS.length]!;

/** A thread: a message for each line somebody said, the lines after it under the same name, and the rest as notices. */
function thread(lines: string[], ink: Ink): string {
  let out = '';
  let open = false;
  const close = () => {
    if (open) out += '</div></div>';
    open = false;
  };
  for (const l of lines) {
    if (!l.trim()) {
      close();
      continue;
    }
    const said = SAID.exec(l);
    const m = said && !LABELS.test(said[2]!) ? said : null;
    // A name and a time on a line of their own head the message under them: "Chip Closer, Wed Sep 30, 8:15 PM".
    const head = m ? null : /^([A-Z][a-z]+ [A-Z][a-z]+), (.*\d.*)$/.exec(l);
    if (m || head) {
      close();
      const who = m ? m[2]! : head![1]!;
      const when = m ? [m[1]?.trim(), m[3]].filter(Boolean).join(' ') : head![2]!.replace(/:$/, '');
      out += `<div class="say"><span class="av" style="background:${tint(who)}" aria-hidden="true">${esc(who[0]!)}</span><div><div class="who"><b>${esc(who)}</b>${when ? ` <span>${ink(when)}</span>` : ''}</div>${m ? `<div>${ink(m[4]!)}</div>` : ''}`;
      open = true;
    } else if (open && !/^\(/.test(l)) out += `<div>${ink(l)}</div>`;
    else {
      close();
      out += `<div class="sys">${ink(l)}</div>`;
    }
  }
  close();
  // Nobody in it by name: a post, not a conversation.
  return out.includes('class="say"') ? out : printed(lines, ink);
}

/** A document as HTML, in the look of its kind. `ink` draws the text; by default it is only escaped. */
export function paperHTML(kind: Paper, text: string, ink: Ink = esc): string {
  const lines = text.replace(/\n+$/, '').split('\n');
  // The first line is the title when nothing follows straight after it.
  const titled = lines.length > 2 && !lines[1]!.trim() && lines[0]!.length < 110 && !(kind === 'chat' && SAID.test(lines[0]!));
  const head = titled ? lines[0]! : '';
  const rest = titled ? lines.slice(2) : lines;
  const title = head ? `<div class="hd">${ink(head)}</div>` : '';
  if (kind === 'code' || kind === 'log') return `<div class="doc paper p-${kind}">${title}<div class="bd">${typed(rest, ink)}</div></div>`;
  if (kind === 'chat') return `<div class="doc paper p-chat">${title}<div class="bd">${thread(rest, ink)}</div></div>`;
  if (kind === 'mail' && !titled) {
    // The lines before the first gap are the address of the letter.
    const cut = lines.findIndex((l) => !l.trim());
    return `<div class="doc paper p-mail"><div class="hd">${printed(lines.slice(0, cut), ink)}</div><div class="bd">${printed(lines.slice(cut + 1), ink)}</div></div>`;
  }
  return `<div class="doc paper p-${kind}">${title}<div class="bd">${printed(rest, ink)}</div></div>`;
}

/** A small drawing of each kind, for the tile in the list. */
const ICONS: Record<Paper, string> = {
  report: '<path d="M8 4h24v32H8z" fill="#fffdf6"/><path d="M8 4h24v7H8z" fill="#1971c2"/><path d="M13 31v-6M20 31V19M27 31V15" stroke-width="4" stroke="#d6262f"/>',
  chat: '<path d="M5 7h30v20H18l-8 7v-7H5z" fill="#5f3dc4"/><path d="M11 14h18M11 20h12" stroke="#fff"/>',
  mail: '<path d="M4 9h32v23H4z" fill="#fffdf6"/><path d="m4 9 16 13L36 9" fill="#ffd43b"/>',
  code: '<path d="M5 6h30v28H5z" fill="#16213a"/><path d="m15 14-5 6 5 6M25 14l5 6-5 6" stroke="#69f08b" fill="none"/>',
  log: '<path d="M5 6h30v28H5z" fill="#1d2430"/><path d="M10 13h4M10 20h4M10 27h4" stroke="#ffd43b"/><path d="M18 13h12M18 20h8M18 27h11" stroke="#a5b1cc"/>',
  bill: '<path d="M9 4h22v32l-4-3-3 3-4-3-4 3-3-3-4 3z" fill="#fffdf6"/><path d="M14 12h12M14 18h12" /><path d="M20 26h6" stroke="#d6262f" stroke-width="4"/>',
  form: '<path d="M8 4h24v32H8z" fill="#fffdf6"/><path d="M13 12h14M13 18h14"/><circle cx="25" cy="28" r="5" fill="#d6262f"/>',
  slide: '<path d="M4 7h32v21H4z" fill="#fffdf6"/><path d="m9 23 7-7 5 4 9-9" stroke="#d6262f" fill="none"/><path d="M20 28v8M13 36h14"/>',
  card: '<path d="M4 9h32v23H4z" fill="#fffdf6"/><path d="M4 16h32" stroke="#e03131"/><path d="M9 21h22M9 26h14" stroke="#74a7e0"/>',
  note: '<path d="M7 5h26v22l-8 8H7z" fill="#ffe066"/><path d="M33 27h-8v8" fill="#fff3bf"/><path d="M13 13h14M13 19h11"/>',
  settings: '<path d="M6 6h28v28H6z" fill="#dbe4ff"/><path d="M11 14h18M11 26h18"/><circle cx="24" cy="14" r="4" fill="#ffd43b"/><circle cx="16" cy="26" r="4" fill="#ffd43b"/>',
  news: '<path d="M5 6h30v28H5z" fill="#fffdf6"/><path d="M10 12h20" stroke-width="4"/><path d="M10 20h8v8h-8z" fill="#adb5bd"/><path d="M23 21h7M23 27h7"/>',
};

export const paperIcon = (kind: Paper): string => `<svg class="pi" viewBox="0 0 40 40" aria-hidden="true" fill="none" stroke="#21162b" stroke-width="2.6" stroke-linejoin="round" stroke-linecap="round">${ICONS[kind]}</svg>`;
