// Browser smoke test: plays whole cases through the real game in headless Chromium and clicks the real buttons.
//
// It starts its own Vite dev server, hooks the engine and the View in the page to work out each right answer
// (the same logic as tests/playthrough.test.ts), and then clicks the button a player would. On the way it gives
// one wrong answer per case (and plays a New Game+ copy down to a game over and back), checks before each click
// that the button is on screen, on top and at least 24px, and on each new kind of screen takes a screenshot, runs
// axe (WCAG 2.1 A and AA), and checks that the boxes fit the window and that every part of a slide is big enough to tap.
//
//   npm run play:browser                          one case per season and one New Game+ copy, desktop
//   npm run play:browser -- --phone               the same at 360×640 with touch (the smallest phone the layout is built for)
//   npm run play:browser -- --wide                the same at 1920×1080, where the text and the panels are drawn larger (src/ui/fit.ts)
//   npm run play:browser -- four-pats butler-did-it+   just these cases (a "+" id is the New Game+ copy)
//   npm run play:browser -- --all                 every main-game case
//   npm run play:browser -- --webkit              in WebKit (Safari's engine) instead of Chromium; --firefox for Firefox
//   npm run play:browser -- --cases=none --extras=gallery,caseWall   some of the checks that are not cases, and no case
//   npm run play:browser -- four-pats --part=two   its own report folder, so several runs can go at the same time
//   npm run play:browser -- pipeline-almost+ --trace   also print every question, answer and line as it plays
//
// Writes play-report/<desktop|phone>/report.json and the screenshots next to it. Exits with 1 if any case
// does not close, or has a page error, a layout problem or an axe violation.
// With --phone it first holds the phone sideways and checks the notice that asks for it upright.
// Needs Chromium for Playwright once: npx playwright install chromium (and webkit or firefox for those flags)
import { chromium, firefox, webkit } from 'playwright';
import AxeBuilder from '@axe-core/playwright';
import { createServer } from 'vite';
import { existsSync, writeFileSync, mkdirSync, rmSync, readdirSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, resolve } from 'node:path';

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), '../..');
const args = process.argv.slice(2);
const phone = args.includes('--phone');
const wide = args.includes('--wide');
const all = args.includes('--all');
const trace = args.includes('--trace');
const engine = args.includes('--webkit') ? webkit : args.includes('--firefox') ? firefox : chromium;
const mode = (phone ? 'phone' : wide ? 'wide' : 'desktop') + (engine === chromium ? '' : `-${engine.name()}`);
// --part=<name> gives a run its own report folder, so that several can go at the same time with different cases.
const part = args.find((a) => a.startsWith('--part='))?.slice(7).replace(/\W/g, '');
// --extras=<names|none> plays only those of the checks that are not cases, and --cases=none plays no case, so a long run can be split into jobs that go side by side.
const extras = args.find((a) => a.startsWith('--extras='))?.slice(9).split(',');
const out = resolve(ROOT, 'play-report', mode + (part ? `-${part}` : ''));
// Firefox has no phone mode of its own: it gets the size and touch only.
const PHONE = { hasTouch: true, deviceScaleFactor: 2, ...(engine === firefox ? {} : { isMobile: true }) };
const DESK = wide ? { width: 1920, height: 1080 } : { width: 1280, height: 800 };
// A backstop only: a case that stops moving is caught sooner, after four 45-second stalls.
const MAX_MINUTES = 20;

const server = await createServer({ root: ROOT, logLevel: 'error', server: { port: 4870 } });
await server.listen();
const url = server.resolvedUrls.local[0];
const { CASES } = await server.ssrLoadModule('/src/data/cases/index.ts');
const MAIN = CASES.map((c) => c.id);
const FIRST = Object.values(Object.groupBy(CASES, (c) => c.season)).map((l) => l[0].id);

// Test fixtures (tests/fixtures/<name>.ts): short cases that exercise a step beyond what the released cases do.
// The dev server adds one to the case list with ?fixture=<name>. Each is played like a case, by its id.
const FIXTURES = {};
for (const f of readdirSync(resolve(ROOT, 'tests/fixtures')).filter((n) => n.endsWith('.ts'))) {
  const name = f.replace(/\.ts$/, '');
  FIXTURES[(await server.ssrLoadModule(`/tests/fixtures/${f}`)).default.id] = name;
}

let cases = args.filter((a) => !a.startsWith('--'));
if (args.includes('--cases=none')) cases = [];
else if (!cases.length) cases = all ? [...MAIN, ...Object.keys(FIXTURES)] : [...FIRST, `${CASES.find((c) => c.season === 'B').id}+`, ...Object.keys(FIXTURES)];
const unknown = cases.filter((c) => !MAIN.includes(c.replace(/\+$/, '')) && !FIXTURES[c]);
if (unknown.length) {
  console.error(`Unknown case id: ${unknown.join(', ')}. Ids: ${[...MAIN, ...Object.keys(FIXTURES)].join(' ')}`);
  await server.close();
  process.exit(2);
}

rmSync(out, { recursive: true, force: true });
mkdirSync(out, { recursive: true });
// The game's sound still plays through Web Audio, but to a fake output: a stuck sound device on the machine
// stops Web Audio's clock, and every line of dialogue (which blips per character) then crawls.
const browser = await engine.launch(engine === chromium ? { args: ['--autoplay-policy=no-user-gesture-required', '--disable-audio-output'] } : {});

// ---------------------------------------------------------------- in-page hooks and answers
async function hook(page) {
  await page.evaluate(async (trace) => {
    const { View } = await import('/src/ui/view.ts');
    const { Game } = await import('/src/engine/game.ts');
    const W = await import('/src/engine/walk.ts');
    const w = window;
    w.__seq = 0; w.__ask = null; w.__log = { cards: 0, shots: 0, intros: [], cred: [], asks: {}, gameOvers: 0, lines: 0, gestures: 0, stuck: [] };
    // Gestures: how many played, and any that did not clear away and leave the person as they were.
    const figure = document.querySelector('#portrait');
    let since = 0;
    new MutationObserver(() => { const on = figure.classList.contains('acting'); if (on && !since) { since = performance.now(); w.__log.gestures++; } if (!on) since = 0; }).observe(figure, { attributes: true, attributeFilter: ['class'] });
    setInterval(() => { if (since && performance.now() - since > 5000) { w.__log.stuck.push(figure.querySelector('img.act')?.src ?? 'no picture'); since = 0; } }, 1000);
    const play = Game.prototype.play;
    Game.prototype.play = function (...a) { w.__game = this; w.__steps = null; w.__cross = null; return play.apply(this, a); };
    const steps = () => {
      if (w.__steps) return w.__steps;
      const c = w.__game.c, out = [];
      W.walkSteps([...c.steps, ...(c.rescue?.steps ?? [])], (s) => out.push(s));
      return (w.__steps = out);
    };
    const withAdds = (l) => l.flatMap((s) => [s, ...(s.adds ? withAdds([s.adds]) : [])]);
    const owned = () => [...w.__game.owned];
    // A press that hands something over, also from inside an `if` (Case 2's README, unless Case 1's fix gave it early).
    const gains = (l) => { let n = 0; W.walkSteps(l, (s) => { if (s.t === 'gain' || s.t === 'update') n++; }); return n > 0; };
    // Every View method that waits for the player: remember which one is open now.
    const M = ['statement', 'choose', 'reconcile', 'chartCrime', 'join', 'testify', 'vote', 'accuse', 'journey', 'journeyReveal', 'triage', 'triageReveal', 'intent', 'investigate', 'caseClosed', 'preread', 'message', 'versus', 'credits', 'unwrapped', 'seasonGag', 'captchaGag'];
    for (const m of M) {
      const o = View.prototype[m];
      View.prototype[m] = function (...args) {
        const id = ++w.__seq;
        w.__ask = { m, id, args, at: performance.now() };
        w.__log.asks[m] = (w.__log.asks[m] ?? 0) + 1;
        if (m === 'message' && args[4] === 'lose') w.__log.gameOvers++;
        const p = o.apply(this, args);
        Promise.resolve(p).finally(() => { if (w.__ask?.id === id) w.__ask = null; }).catch(() => {});
        return p;
      };
    }
    const banner = View.prototype.banner;
    View.prototype.banner = function (kind, title, ...r) {
      if (kind === 'Cross-Examination') { w.__cross = steps().find((x) => x.t === 'cross' && x.title === title) ?? null; w.__done = new Set(); w.__shown = new Map(); }
      return banner.call(this, kind, title, ...r);
    };
    // The case's title card, and how many changes of shot took the old one away.
    const caseCard = View.prototype.caseCard;
    View.prototype.caseCard = function (...a) { w.__log.cards++; return caseCard.apply(this, a); };
    const changeShot = View.prototype.changeShot;
    View.prototype.changeShot = function (...a) { w.__log.shots++; return changeShot.apply(this, a); };
    const say = View.prototype.say;
    View.prototype.say = function (...a) {
      w.__log.lines++;
      if (trace) console.debug(`[line] ${a.find((x) => typeof x === 'string')?.slice(0, 90)}`);
      return say.apply(this, a);
    };
    const intro = View.prototype.introduce;
    if (intro) View.prototype.introduce = function (who, ...r) {
      const before = document.querySelector('#stage > .intro-card');
      const res = intro.call(this, who, ...r);
      const after = document.querySelector('#stage > .intro-card');
      if (after && after !== before) w.__log.intros.push(who.id);
      return res;
    };
    const setCred = View.prototype.setCredibility;
    View.prototype.setCredibility = function (n, ...r) { if (w.__log.cred.at(-1) !== n) w.__log.cred.push(n); return setCred.call(this, n, ...r); };

    // The right answer for what is asked now. `wrong` gives a wrong one instead (for the Credibility checks).
    w.__answer = (wrong) => {
      const a = w.__ask; if (!a) return null;
      w.__wrongUsed ??= new Set();
      const wrongItem = (right) => { const e = owned().find((id) => id !== right && !w.__wrongUsed.has(id)); if (e) w.__wrongUsed.add(e); return e; };
      switch (a.m) {
        case 'statement': {
          const [, text, index, total] = a.args;
          const x = w.__cross, all = withAdds(x.statements);
          const st = all.find((s) => s.text === text || s.drift?.includes(text));
          if (!st) return { do: 'next', why: 'unknown statement' };
          w.__shown.set(st, (w.__shown.get(st) ?? 0) + 1);
          const once = (k) => (w.__done.has(`${index}:${k}`) ? false : (w.__done.add(`${index}:${k}`), true));
          const target = all.find((s) => s.contradiction) ?? all.find((s) => s.define?.answers);
          if ((st.adds || gains(st.press)) && once('press')) return { do: 'press' };
          if (st.define && st.define.answers && once('define')) return { do: 'define' };
          if (index < total - 1 && once('passed')) return { do: 'next' };
          if (st !== target) return { do: 'next' };
          if (target.drift && (w.__shown.get(st) ?? 0) < 2) return { do: 'next' };
          const right = target.contradiction ?? { evidence: target.define.answers };
          if (wrong && !x.practice) { const e = wrongItem(right.evidence); if (e) return { do: 'present', answer: { evidence: e }, wrong: true }; }
          return { do: 'present', answer: right };
        }
        case 'choose': {
          const prompt = a.args[1];
          const answers = steps().flatMap((s) => (s.t === 'present' && s.prompt === prompt ? [s.answer] : s.t === 'locks' ? s.blocks.filter((b) => b.prompt === prompt).map((b) => b.answer) : []));
          const right = answers.find((x) => owned().includes(x.evidence));
          if (!right) return { do: 'stuck', why: `no held answer for "${prompt}"` };
          if (wrong) { const e = wrongItem(right.evidence); if (e) return { do: 'present', answer: { evidence: e }, wrong: true }; }
          return { do: 'present', answer: right };
        }
        case 'reconcile': { const r = steps().find((x) => x.t === 'reconcile' && x.prompt === a.args[0].prompt); return { do: 'reconcile', pair: r.answer }; }
        case 'chartCrime': { const c = steps().find((x) => x.t === 'chartcrime' && x.prompt === a.args[0].prompt); return { do: 'part', part: [c.answer].flat()[0] }; }
        case 'join': { const j = steps().find((x) => x.t === 'join' && x.prompt === a.args[0].prompt); return wrong ? { do: 'join', pair: [j.tables[0].head.find((h) => h !== j.answer[0]), j.answer[1]], wrong: true } : { do: 'join', pair: j.answer }; }
        case 'testify': { const q = steps().flatMap((x) => (x.t === 'testify' ? x.questions : [])).find((x) => x.ask === a.args[0].prompt); return { do: 'answer', index: q.answers.findIndex((x) => x.ok) }; }
        case 'vote': { const v = steps().find((x) => x.t === 'vote' && x.prompt === a.args[0].prompt && x.title === a.args[0].title); const n = W.pollCounts(v); return n.wrong.length ? { do: 'object', target: n.wrong[0] } : { do: 'stand' }; }
        case 'accuse': { const x = steps().find((s) => s.t === 'accuse' && s.prompt === a.args[0].prompt); return { do: 'accuse', picks: x.answer }; }
        case 'journey': {
          const s = a.args[0];
          // A teller is named by cast key; the character under it may be a costume (`brad` is `brad_c` in Series C).
          const j = steps().find((x) => x.t === 'journey' && x.prompt === s.prompt && (x.teller ? (w.__game.c.cast[x.teller]?.id ?? x.teller) : null) === (s.teller?.id ?? null));
          const right = [j.answer].flat(), tried = s.tried ?? [];
          const miss = s.touches.findIndex((_, i) => !right.includes(i) && !tried.includes(String(i)));
          const n = steps().filter((x) => x.t === 'journey').indexOf(j) + 1;
          return wrong && miss >= 0 ? { do: 'journey', n, index: miss, wrong: true } : { do: 'journey', n, index: right[0], tried: tried.length };
        }
        case 'journeyReveal': case 'triageReveal': return { do: 'click', sel: '#puzzle .go' };
        case 'triage': {
          const t = steps().find((x) => x.t === 'triage' && x.prompt === a.args[0].prompt);
          const keep = t.insights.map((x) => x.keep);
          // For each day taken away, the cards (from 0) that must fall over: the slider is checked against the case's own numbers.
          const falls = [null, ...t.days.map((_, d) => d)].map((d) => t.insights.flatMap((x, i) => (W.insightHolds(x, t.holds, d ?? undefined) ? [] : [i])).join());
          return wrong ? { do: 'triage', keep: keep.map((k, i) => (i === 0 ? !k : k)), falls, wrong: true } : { do: 'triage', keep, falls, tried: a.args[0].tried.length };
        }
        case 'intent': {
          const t = steps().find((x) => x.t === 'intent' && x.prompt === a.args[0].prompt);
          const right = t.gaps.map((g) => g.options.findIndex((o) => o.ok));
          return { do: 'intent', picks: wrong ? right.map((p, i) => (i === 0 ? (p ? 0 : 1) : p)) : right, options: t.gaps.map((g) => g.options.length), wrong: !!wrong, tried: a.args[0].tried.length };
        }
        case 'investigate': {
          const s = a.args[0];
          const pin = s.pins.find((p) => !p.done); if (pin) return { do: 'click', sel: `#invest .pin[data-id="${CSS.escape(pin.id)}"]` };
          const talk = s.talks.find((t) => !t.done); if (talk) return { do: 'click', sel: `#invest .talk[data-id="${CSS.escape(talk.id)}"]` };
          if (s.leave) return { do: 'click', sel: '#invest .leave' };
          // Go to the room visited least, so the walk never bounces between two rooms.
          w.__visits ??= {};
          const mv = [...s.moves].sort((a, b) => (w.__visits[a.name] ?? 0) - (w.__visits[b.name] ?? 0))[0];
          w.__visits[mv.name] = (w.__visits[mv.name] ?? 0) + 1;
          return { do: 'click', sel: `#invest .move[data-id="${CSS.escape(mv.id)}"]` };
        }
        case 'caseClosed': return { do: 'click', sel: document.querySelector('#screen .ship button') && !document.querySelector('#screen .ship .was') ? '#screen .ship button' : '#screen [data-go=ok]', then: '#screen [data-go=ok]' };
        case 'preread': return { do: 'click', sel: '#screen [data-go=skip]' };
        case 'message': return { do: 'click', sel: '#screen [data-go=ok], #screen button.primary' };
        case 'versus': return { do: 'click', sel: '#puzzle .go' };
        case 'unwrapped': return { do: 'unwrapped' };
        default: return { do: 'generic' };
      }
    };
  }, trace);
}

// ---------------------------------------------------------------- the player
/** How many pictures of what really happened a case shows: one, when it has a packed one. */
const PICTURES = (id) => (existsSync(new URL(`../../src/assets/art/reveal/${id.replace('+', '')}.webp`, import.meta.url)) ? 1 : 0);

async function playCase(id) {
  const plus = id.endsWith('+');
  const file = id.replace('+', 'plus');
  const errors = [], layout = [], axe = {}, timeline = [], recent = [];
  const ctx = await browser.newContext(phone
    ? { viewport: { width: 360, height: 640 }, ...PHONE }
    : { viewport: DESK });
  const page = await ctx.newPage();
  page.setDefaultTimeout(15_000); // no single step may hang a run
  page.on('pageerror', (e) => errors.push(`pageerror: ${e.message.slice(0, 160)}`));
  page.on('console', (m) => { if (trace && m.type() === 'debug') console.log(`  ${m.text()}`); if (m.type() === 'error' && !/favicon|Failed to load resource/.test(m.text())) errors.push(`console: ${m.text().slice(0, 160)}`); });

  // A save where this case is open: Case 1 from scratch (with its tutorial), any other case with the rest closed,
  // and a New Game+ copy with the whole main game and the New Game+ opening done. The season pop-ups are skipped.
  // A fixture is open whatever the save says: it is played from a finished main story, which is when Series C opens.
  const fixture = FIXTURES[id];
  const completed = plus ? [...MAIN, 'intro+'] : id === MAIN[0] ? [] : MAIN.filter((i) => i !== id);
  const save = { version: 1, completed, checkpoint: null, settings: { textSpeed: 'instant', sound: 0 }, gags: ['AI', 'B', 'X', 'C', 'D', 'allhands'] };
  await page.addInitScript((s) => {
    if (sessionStorage.getItem('seeded')) return;
    localStorage.clear();
    localStorage.setItem('objection-handling.save.v1', JSON.stringify(s));
    sessionStorage.setItem('seeded', '1');
  }, save);
  await page.goto(fixture ? `${url}?fixture=${fixture}` : url);
  await page.waitForSelector('#screen [data-go]');
  await hook(page);
  await page.waitForTimeout(400); // a screen that has just arrived takes no click yet

  // The first screen of each kind: a screenshot, the fit checks and an axe scan.
  const seenKinds = new Set();
  const snap = async (kind) => {
    if (seenKinds.has(kind)) return;
    seenKinds.add(kind);
    await page.waitForTimeout(250);
    // The answer to a puzzle comes after a shout and fades in. Words that are still half there have too little contrast.
    if (kind.endsWith('Reveal')) await page.waitForSelector('#puzzle', { timeout: 5000 }).catch(() => {});
    await page.waitForFunction(() => !document.querySelector('#puzzle')?.getAnimations({ subtree: true }).some((a) => a.playState === 'running' && a.effect.getComputedTiming().endTime !== Infinity), null, { timeout: 5000 }).catch(() => {});
    await page.screenshot({ path: `${out}/${file}-${kind}.png` });
    // Boxes that must fit the window, side to side, and every part of a slide, which must be big enough to tap
    // whether or not it is the answer.
    for (const x of await page.evaluate(() => {
      const vw = innerWidth, bad = [];
      for (const sel of ['#box', '#puzzle', '#invest .panel', '#modal .panel', '#sheet .panel']) for (const e of document.querySelectorAll(sel)) {
        const r = e.getBoundingClientRect();
        if (!r.width || !e.checkVisibility()) continue;
        if (r.left < -0.5 || r.right > vw + 0.5) bad.push(`${sel} → runs off the side (${Math.round(r.left)} to ${Math.round(r.right)} of ${vw})`);
      }
      for (const e of document.querySelectorAll('#puzzle .part')) {
        const r = e.getBoundingClientRect();
        if (r.width < 24 || r.height < 24) bad.push(`#puzzle .part[data-part="${e.dataset.part}"] → small tap target ${Math.round(r.width)}x${Math.round(r.height)}`);
      }
      // A triage or a goal: every button big enough to tap, and the question and the buttons under it on screen.
      if (document.querySelector('#puzzle.triage, #puzzle.intent')) {
        for (const e of document.querySelectorAll('#puzzle button, #puzzle input')) {
          const r = e.getBoundingClientRect();
          if (r.width < 24 || r.height < 24) bad.push(`#puzzle "${e.textContent.trim().slice(0, 24)}" → small tap target ${Math.round(r.width)}x${Math.round(r.height)}`);
        }
        for (const sel of ['#puzzle .q', '#puzzle .foot']) {
          const r = document.querySelector(sel).getBoundingClientRect();
          if (r.top < -0.5 || r.bottom > innerHeight + 0.5) bad.push(`${sel} → not all on screen (${Math.round(r.top)} to ${Math.round(r.bottom)} of ${innerHeight})`);
        }
        const body = document.querySelector('#puzzle .pile, #puzzle .goalpage').getBoundingClientRect();
        if (body.height < 150) bad.push(`#puzzle → only ${Math.round(body.height)}px of it shows`);
      }
      // On a phone, the documents of a Reconcile get room to be read, and no button's words run to a second line.
      if (vw <= 640) {
        for (const e of document.querySelectorAll('#puzzle .rdoc')) if (e.clientHeight < 140) bad.push(`#puzzle .rdoc → only ${e.clientHeight}px of a document shows`);
        for (const e of document.querySelectorAll('#puzzle .foot button')) if (e.checkVisibility() && e.clientHeight > 52) bad.push(`#puzzle "${e.textContent.trim()}" → its words take more than one line`);
        const tip = document.querySelector('#stage > .case-tip'), goal = document.querySelector('#goal:not([hidden])');
        if (tip && goal && tip.getBoundingClientRect().bottom > goal.getBoundingClientRect().top && tip.getBoundingClientRect().top < goal.getBoundingClientRect().bottom) bad.push('the tip covers the goal');
      }
      // A journey: every card big enough to tap, and the switcher and the buttons under the row inside the window,
      // however many cards there are (the row scrolls; they must not).
      if (document.querySelector('#puzzle .jny')) {
        for (const e of document.querySelectorAll('#puzzle button.tcard, #puzzle .recut.models .seg button')) {
          const r = e.getBoundingClientRect();
          if (r.width < 24 || r.height < 24) bad.push(`journey ${e.className.split(' ')[0] || 'model'} "${e.textContent.trim().slice(0, 24)}" → small tap target ${Math.round(r.width)}x${Math.round(r.height)}`);
        }
        for (const sel of ['#puzzle .q', '#puzzle .jhead', '#puzzle .recut.models', '#puzzle .foot']) {
          const r = document.querySelector(sel)?.getBoundingClientRect();
          if (r && (r.top < -0.5 || r.bottom > innerHeight + 0.5 || r.left < -0.5 || r.right > vw + 0.5)) bad.push(`${sel} → not all on screen (${Math.round(r.top)} to ${Math.round(r.bottom)} of ${innerHeight})`);
        }
        const track = document.querySelector('#puzzle .track').getBoundingClientRect();
        if (track.height < 90) bad.push(`#puzzle .track → only ${Math.round(track.height)}px of the row shows`);
      }
      return bad;
    })) layout.push(`${kind}: ${x}`);
    const r = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa']).analyze()
      .catch((e) => ({ violations: [{ id: 'axe-error', impact: 'n/a', help: String(e).slice(0, 100), nodes: [] }] }));
    for (const v of r.violations) {
      const k = `${v.id} (${v.impact})`;
      axe[k] ??= { help: v.help, where: new Set(), targets: new Set() };
      axe[k].where.add(kind);
      for (const n of v.nodes.slice(0, 3)) axe[k].targets.add(n.target.join(' '));
    }
  };
  // Click one element, after checking it is on screen, on top and big enough to tap.
  // The click itself is forced, since some buttons pulse and never count as "stable".
  const click = async (sel, why) => {
    const loc = page.locator(sel).first();
    await loc.waitFor({ state: 'attached', timeout: 5000 });
    // Scrolling waits for the element to hold still, and some buttons pulse forever: never wait long for it.
    await loc.scrollIntoViewIfNeeded({ timeout: 1000 }).catch(() => {});
    const bad = await loc.evaluate((e) => {
      const r = e.getBoundingClientRect();
      if (!r.width || !r.height) return 'zero size';
      const vw = innerWidth, vh = innerHeight;
      if (r.right < 1 || r.bottom < 1 || r.left > vw - 1 || r.top > vh - 1) return `off screen (${Math.round(r.left)},${Math.round(r.top)} ${Math.round(r.width)}x${Math.round(r.height)})`;
      const cx = Math.min(Math.max(r.left + r.width / 2, 0), vw - 1), cy = Math.min(Math.max(r.top + r.height / 2, 0), vh - 1);
      const top = document.elementFromPoint(cx, cy);
      if (top && top !== e && !e.contains(top)) return `covered by ${top.tagName.toLowerCase()}${top.id ? '#' + top.id : ''}.${[...top.classList].join('.')}`;
      if (r.width < 24 || r.height < 24) return `small tap target ${Math.round(r.width)}x${Math.round(r.height)}`;
      return null;
    });
    if (bad) layout.push(`${why}: ${sel} → ${bad}`);
    try { await loc.click({ force: true, timeout: 5000 }); }
    catch (e) {
      await page.screenshot({ path: `${out}/${file}-crash.png` });
      const ask = await page.evaluate(() => window.__ask?.m);
      throw new Error(`click ${sel} (${why}; ask ${ask}; check: ${bad}): ${String(e).split('\n')[0].slice(0, 120)}`);
    }
  };
  const present = async (answer, why) => {
    await click('#cross-controls [data-act=present]', why);
    const from = Date.now();
    await page.waitForSelector('#modal.presenting:not([hidden])', { timeout: 5000 }).catch(async (e) => {
      await page.screenshot({ path: `${out}/${file}-crash.png` }).catch(() => {});
      const now = await page.evaluate(() => JSON.stringify({ ask: window.__ask?.m, modal: document.querySelector('#modal').className, hidden: document.querySelector('#modal').hidden, controls: document.querySelector('#cross-controls').className, shout: document.querySelector('#shout')?.className, focus: document.activeElement?.outerHTML.slice(0, 120) }));
      throw new Error(`the drive did not open after Present (${why}, ${Date.now() - from}ms): ${now}. ${String(e).split('\n')[0]}`);
    });
    await snap('drive');
    await click(`#modal li[data-id="${answer.evidence}"] button`, why);
    // On a phone the item takes the list's place. The first time, there and back again.
    if (phone && !seenKinds.has('drive-item')) {
      await snap('drive-item');
      for (const x of await page.evaluate(() => {
        const bad = [], shown = (s) => !!document.querySelector(s)?.getClientRects().length;
        if (shown('#modal .list')) bad.push('the list still shows beside an item');
        const h = document.querySelector('#modal .body').clientHeight;
        if (h < innerHeight * 0.6) bad.push(`an item of evidence gets only ${h}px of ${innerHeight}`);
        for (const e of document.querySelectorAll('#modal header button, #modal .present-btn')) {
          const r = e.getBoundingClientRect();
          if (r.width < 40 || r.height < 40 || r.left < 0 || r.right > innerWidth || r.bottom > innerHeight) bad.push(`"${e.getAttribute('aria-label') ?? e.textContent}" is ${Math.round(r.width)}x${Math.round(r.height)} at ${Math.round(r.left)},${Math.round(r.top)}`);
        }
        return bad;
      })) layout.push(`drive-item: ${x}`);
      await page.keyboard.press('Escape');
      if (!(await page.locator('#modal .list').isVisible())) layout.push('drive-item: Escape does not go back to the list');
      if (await page.locator('#modal .present-btn').isVisible()) layout.push('drive-item: Present shows on the list, where nothing is open');
      await click(`#modal li[data-id="${answer.evidence}"] button`, why);
    }
    for (const [ctl, opt] of Object.entries(answer.view ?? {})) {
      const b = `#modal .recut button[data-ctl="${ctl}"][data-opt="${opt}"]`;
      if ((await page.getAttribute(b, 'aria-checked')) !== 'true') await click(b, `${why} (cut)`);
    }
    await click('#modal .present-btn', why);
  };

  // Open the case.
  await click(plus ? '#screen [data-go=plus]' : '#screen [data-go=select]', 'title');
  await page.waitForTimeout(300);
  await snap(plus ? 'plus-select' : 'case-select');
  await turnTo(page, id);
  await click(`#screen [data-go="${id}"]`, 'case select');

  // One wrong answer in a main-game case; in a New Game+ copy, wrong answers until the first game over.
  let wrongLeft = plus ? 0 : 1, overLeft = plus ? 1 : 0, lastAsk = 0, idle = 0;
  const t0 = Date.now();
  let result = 'timeout';
  let lastLines = -1, lastMove = Date.now(), lastBlind = 0, journeyNo = 0;
  const stalls = [];
  let pictures = 0;
  while (Date.now() - t0 < MAX_MINUTES * 60_000) {
    const st = await page.evaluate(() => ({
      ask: window.__ask ? { m: window.__ask.m, id: window.__ask.id } : null,
      done: JSON.parse(localStorage.getItem('objection-handling.save.v1') || '{}').completed ?? [],
      // After a verdict the game returns to the case list, or to the title after the last main case.
      title: !!document.querySelector('#screen:not([hidden]) :is(.title-screen, .select-screen)'),
      drive: !document.querySelector('#modal').hidden,
      card: !!document.querySelector('#app > .season-card'),
      film: !!document.querySelector('#app > .film:not(.out)'),
      picture: !!document.querySelector('#app > .film.picture:not(.out)'),
      cred: window.__game?.credibility,
    }));
    if (st.title && st.done.includes(id)) { result = 'closed'; break; }
    // Nothing new for 45 seconds: note it with a screenshot; give up after four.
    const lines = await page.evaluate(() => window.__log.lines + window.__seq);
    if (lines !== lastLines) { lastLines = lines; lastMove = Date.now(); }
    else if (Date.now() - lastMove > 45_000) {
      stalls.push(await page.evaluate(() => document.querySelector('#text')?.textContent?.slice(0, 80)));
      await page.screenshot({ path: `${out}/${file}-stall${stalls.length}.png` });
      lastMove = Date.now();
      if (stalls.length > 3) { result = 'stalled'; break; }
    }
    if (st.ask && st.ask.id !== lastAsk) {
      lastAsk = st.ask.id; idle = 0;
      const m = st.ask.m;
      await page.waitForTimeout(120);
      // Journeys are looked at one by one (a teller's colours, a row with more cards), so each gets its own name below.
      if (!m.startsWith('journey') && !['triage', 'intent'].includes(m)) await snap(m === 'statement' ? 'cross' : m);
      if (overLeft && (await page.evaluate(() => window.__log.gameOvers)) > 0) overLeft = 0;
      const wantWrong = (overLeft > 0 || wrongLeft > 0) && ['statement', 'choose', 'join', 'journey', 'triage', 'intent'].includes(m);
      const ans = await page.evaluate((w) => window.__answer(w), wantWrong);
      const said = `[ask ${st.ask.id}] ${m} → ${JSON.stringify(ans)}`;
      recent.push(said); if (recent.length > 30) recent.shift();
      if (trace) console.log(`  ${said}`);
      if (ans.wrong) {
        timeline.push(`wrong ${m} at Credibility ${st.cred}`);
        if (!overLeft) wrongLeft--;
      }
      switch (ans.do) {
        case 'press': await click('#cross-controls [data-act=press]', m); break;
        case 'define': await click('#text .define-word, .define-word', m); break;
        case 'next': await click('#cross-controls [data-act=next]', m); break;
        case 'present': await present(ans.answer, m); break;
        case 'reconcile':
          await click(`#puzzle .num[data-side="0"][data-v="${ans.pair[0]}"]`, m);
          await click(`#puzzle .num[data-side="1"][data-v="${ans.pair[1]}"]`, m);
          await click('#puzzle .go', m); break;
        case 'part': await click(`#puzzle .part[data-part="${ans.part}"]`, m); await click('#puzzle .go', m); break;
        case 'join':
          await click(`#puzzle .col[data-side="0"][data-col="${ans.pair[0]}"]`, m);
          await click(`#puzzle .col[data-side="1"][data-col="${ans.pair[1]}"]`, m);
          await page.waitForTimeout(150); await snap('join-result');
          await click('#puzzle .go', m); break;
        case 'answer': await click(`#puzzle .ans[data-i="${ans.index}"]`, m); await click('#puzzle .go', m); break;
        case 'stand': await click('#puzzle .stand', m); break;
        case 'object': await click(`#puzzle .cnt[data-target="${ans.target}"]`, m); await click('#puzzle .go', m); break;
        case 'journey': {
          journeyNo = ans.n;
          // After a wrong tap the "-1" over the Credibility bar is still fading: wait, or axe reads it half gone.
          await page.waitForFunction(() => getComputedStyle(document.querySelector('#toast')).opacity === '0', null, { timeout: 4000 }).catch(() => {});
          await snap(`journey-${ans.n}${ans.tried ? '-tried' : ''}`);
          // Every model on the switcher, then back to the first: switching is free and must change what is credited.
          const tabs = await page.locator('#puzzle .recut.models .seg button').evaluateAll((l) => l.map((b) => b.dataset.opt));
          const seen = new Set();
          for (const t of [...tabs, tabs[0]]) {
            await click(`#puzzle .recut.models button[data-opt="${t}"]`, `${m} (model)`);
            const now = await page.evaluate(() => ({
              on: [...document.querySelectorAll('#puzzle .recut.models button[aria-checked=true]')].map((b) => b.dataset.opt).join(),
              got: [...document.querySelectorAll('#puzzle .tcard')].map((c) => c.querySelector('.credit').textContent).join('|'),
              note: document.querySelector('#puzzle .recut.models .note').textContent,
            }));
            if (now.on !== t) layout.push(`${m}: the ${t} tab did not switch on (on: ${now.on})`);
            if (!now.note) layout.push(`${m}: the ${t} model says nothing about where the credit goes`);
            seen.add(now.got);
          }
          if (seen.size < 2) layout.push(`${m}: switching the model changes no card`);
          if ((await page.evaluate(() => window.__game?.credibility)) !== st.cred) layout.push(`${m}: switching the model cost Credibility`);
          await click(`#puzzle .tcard[data-i="${ans.index}"]`, m);
          await click('#puzzle .go', m); break;
        }
        case 'triage': {
          await page.waitForFunction(() => getComputedStyle(document.querySelector('#toast')).opacity === '0', null, { timeout: 4000 }).catch(() => {});
          await snap(`triage${ans.tried ? '-tried' : ''}`);
          // Every day on the slider, by keyboard: the cards that fall over must be the ones the numbers say, and it is free.
          const slider = page.locator('#puzzle .day');
          await slider.focus();
          for (const [n, want] of ans.falls.entries()) {
            if (n) await page.keyboard.press('ArrowRight');
            else await page.keyboard.press('Home');
            const now = await page.evaluate(() => ({ fell: [...document.querySelectorAll('#puzzle .ins.fell')].map((e) => e.dataset.i).join(), said: [...document.querySelectorAll('#puzzle .ins .state')].flatMap((e, i) => (e.textContent === 'Falls over' ? [i] : [])).join() }));
            if (now.fell !== want || now.said !== want) layout.push(`${m}: with day ${n} away, cards ${now.fell || 'none'} fall over; the numbers say ${want || 'none'}`);
            if (want && n) await snap('triage-fell');
          }
          if ((await page.evaluate(() => window.__game?.credibility)) !== st.cred) layout.push(`${m}: moving the slider cost Credibility`);
          for (const [i, k] of ans.keep.entries()) await click(`#puzzle .sort button[data-i="${i}"][data-keep="${k ? 1 : 0}"]`, m);
          await click('#puzzle .go', m); break;
        }
        case 'intent': {
          await page.waitForFunction(() => getComputedStyle(document.querySelector('#toast')).opacity === '0', null, { timeout: 4000 }).catch(() => {});
          await snap(`intent${ans.tried ? '-tried' : ''}`);
          // Every phrase once: each puts itself in the goal and gets an answer from the reader, and it is free.
          if (!ans.tried) for (const [g, n] of ans.options.entries()) for (let o = 0; o < n; o++) {
            await click(`#puzzle .phrase[data-g="${g}"][data-o="${o}"]`, `${m} (phrase)`);
            const now = await page.evaluate(([g, o]) => ({ want: document.querySelector(`#puzzle .phrase[data-g="${g}"][data-o="${o}"]`).textContent, marks: [...document.querySelectorAll('#puzzle .goal mark')].map((x) => x.textContent), reader: document.querySelector('#puzzle .reader .ln').textContent }), [g, o]);
            if (!now.marks.includes(now.want)) layout.push(`${m}: "${now.want}" is not in the goal`);
            if (!now.reader) layout.push(`${m}: the reader says nothing about "${now.want}"`);
          }
          if ((await page.evaluate(() => window.__game?.credibility)) !== st.cred) layout.push(`${m}: swapping a phrase cost Credibility`);
          for (const [g, o] of ans.picks.entries()) await click(`#puzzle .phrase[data-g="${g}"][data-o="${o}"]`, m);
          await snap(`intent-full${ans.tried ? '-tried' : ''}`);
          await click('#puzzle .go', m); break;
        }
        case 'unwrapped': {
          // A season's recap. Every card gets a picture, axe and the fit checks, then Next. On the last card each
          // model is tried, then the rerun: it must change who is credited and stamp the correction in words.
          await page.waitForFunction(() => !window.__ask || performance.now() - window.__ask.at > 450);
          for (let n = 1; n < 20; n++) {
            await snap(`unwrapped-${n}`);
            for (const x of await page.evaluate(() => {
              const bad = [], vw = innerWidth, vh = innerHeight;
              for (const sel of ['#screen .uw .card', '#screen .uw .menu']) {
                const r = document.querySelector(sel)?.getBoundingClientRect();
                if (!r) bad.push(`${sel} → missing`);
                else if (r.left < -0.5 || r.right > vw + 0.5 || r.top < -0.5 || r.bottom > vh + 0.5) bad.push(`${sel} → not all on screen (${Math.round(r.left)},${Math.round(r.top)} to ${Math.round(r.right)},${Math.round(r.bottom)} of ${vw}x${vh})`);
              }
              for (const e of document.querySelectorAll('#screen .uw button')) {
                const r = e.getBoundingClientRect();
                if (r.width < 24 || r.height < 24) bad.push(`button "${e.textContent.trim().slice(0, 24)}" → small tap target ${Math.round(r.width)}x${Math.round(r.height)}`);
              }
              return bad;
            })) layout.push(`unwrapped card ${n}: ${x}`);
            if (await page.locator('#screen [data-go=done]').count()) break;
            const before = await page.locator('#screen .uw .page').textContent();
            await click('#screen [data-go=next]', m);
            await page.waitForFunction((b) => document.querySelector('#screen .uw .page')?.textContent !== b, before, { timeout: 4000 }).catch(() => layout.push(`unwrapped card ${n}: Next did not move on`));
          }
          const look = () => page.evaluate(() => ({
            on: [...document.querySelectorAll('#screen .uw .seg button[aria-checked=true]')].map((b) => b.dataset.opt).join(),
            split: document.querySelector('#screen .uw .split')?.textContent ?? '',
            note: document.querySelector('#screen .uw .note')?.textContent ?? '',
            stamp: document.querySelector('#screen .uw .stamp:not([hidden])')?.textContent ?? '',
          }));
          const tabs = await page.locator('#screen .uw .seg button').evaluateAll((l) => l.map((b) => b.dataset.opt));
          const splits = new Set();
          for (const t of [...tabs, tabs[0]]) {
            await click(`#screen .uw .seg button[data-opt="${t}"]`, `${m} (model)`);
            const now = await look();
            if (now.on !== t) layout.push(`${m}: the ${t} tab did not switch on (on: ${now.on})`);
            if (!now.note) layout.push(`${m}: the ${t} model says nothing about where the credit goes`);
            if (now.stamp) layout.push(`${m}: the ${t} model is stamped as corrected`);
            splits.add(now.split);
          }
          if (splits.size < 2) layout.push(`${m}: switching the model changes no share`);
          await click('#screen .uw .rerun', `${m} (rerun)`);
          await page.waitForTimeout(500);
          const after = await look();
          if (!after.stamp) layout.push(`${m}: the rerun stamps nothing`);
          if (!after.split || splits.has(after.split)) layout.push(`${m}: the rerun changes no share`);
          if (after.on) layout.push(`${m}: a model is still marked as chosen after the rerun`);
          await snap('unwrapped-rerun');
          await click('#screen [data-go=done]', m);
          break;
        }
        case 'accuse':
          for (const [i, v] of ans.picks.entries()) await click(`#puzzle .ccard[data-slot="${i}"][data-v=${JSON.stringify(v)}]`, m);
          await click('#puzzle .go', m); break;
        case 'click':
          if (m === 'journeyReveal') await snap(`journey-${journeyNo}-caught`);
          // A full screen ignores taps for its first moments (the game's guard against a tap meant for the line before).
          if (ans.sel.includes('#screen')) await page.waitForFunction(() => !window.__ask || performance.now() - window.__ask.at > 450);
          await click(ans.sel, m);
          // An action item is shipped first, and then the page leads on.
          if (ans.then && ans.sel !== ans.then) await click(ans.then, m);
          break;
        case 'stuck': result = `stuck: ${ans.why}`; break;
        default: await page.keyboard.press('Enter');
      }
      if (result.startsWith('stuck')) break;
      if (ans.wrong) {
        await page.waitForTimeout(400);
        const after = await page.evaluate(() => window.__game?.credibility);
        timeline.push(`  → Credibility now ${after}`);
        if (overLeft && after !== undefined && after <= 0) overLeft = 0;
      }
      continue;
    }
    if (st.ask) {
      // An ask already answered is still open (animations): try it again after a while.
      if (++idle > 40) { idle = 0; lastAsk = 0; }
      await page.waitForTimeout(50);
      continue;
    }
    // What really happened: the picture is there, it waits for the player, and its button is on screen.
    if (st.picture) {
      await page.waitForTimeout(1400); // the picture and its caption fade in
      await snap('picture');
      const seen = await page.evaluate(() => {
        const box = document.querySelector('#app > .film.picture:not(.out)'), img = box?.querySelector('img'), words = box?.querySelector('.caption').getBoundingClientRect();
        return { there: !!box, drawn: !!img?.naturalWidth, alt: !!img?.alt, words: !!words && words.left >= 0 && words.right <= innerWidth && words.bottom <= innerHeight };
      });
      if (!seen.there || !seen.drawn || !seen.alt || !seen.words) errors.push(`picture: ${JSON.stringify(seen)}`);
      if (seen.there) await click('#app > .film.picture .skip', 'picture');
      await page.waitForSelector('#app > .film.picture:not(.out)', { state: 'detached', timeout: 3000 }).catch(() => errors.push('picture: Continue did not close it'));
      pictures++;
      continue;
    }
    // A season's scene: on to its next shot (`scenes` below looks at one properly).
    if (st.film) { await page.locator('#app > .film').click({ force: true, position: { x: 30, y: 200 } }).catch(() => {}); await page.waitForTimeout(120); continue; }
    if (st.card) { await page.locator('#app > .season-card').click({ force: true }).catch(() => {}); await page.waitForTimeout(100); continue; }
    if (st.drive) { await page.keyboard.press('Escape'); continue; }
    // A line of dialogue is waiting (the ▶ shows): tap the text box. Otherwise a screen's button. The box is never
    // tapped blind while things move: a screen or the testimony buttons can arrive under the same spot between the
    // look and the tap, and the tap would press them ("Back to title" on a game over sits where the box is on a
    // small phone). Only when nothing has moved for a while is the box tapped anyway, slowly.
    const ui = await page.evaluate(() => {
      const b = document.querySelector('#box'), s = document.querySelector('#screen');
      return { box: !b.hidden, waiting: b.classList.contains('waiting'), screen: !s.hidden };
    });
    if (ui.box && ui.waiting && !ui.screen) {
      await page.locator('#box').click({ force: true, timeout: 2000 }).catch(() => {});
    } else if (ui.screen || !ui.box) {
      const b = page.locator('#screen:not([hidden]) button.primary, #puzzle .go, #screen:not([hidden]) [data-go=ok]');
      if (await b.count()) await b.first().click({ timeout: 2000 }).catch(() => {});
      else await page.waitForTimeout(80);
    } else if (Date.now() - lastMove > 1500 && Date.now() - lastBlind > 500) {
      lastBlind = Date.now();
      await page.locator('#box').click({ force: true, timeout: 2000 }).catch(() => {});
    } else await page.waitForTimeout(40);
  }
  if (result === 'closed' && pictures !== PICTURES(id)) errors.push(`picture: shown ${pictures} times, not ${PICTURES(id)}`);
  if (result === 'closed') await snap('after-verdict');
  const log = await page.evaluate(() => window.__log);
  if (result === 'closed' && !fixture && !log.gestures) errors.push('gestures: nobody moved in the whole case');
  if (result === 'closed' && !fixture) {
    const opener = FIRST.includes(id);
    if (log.cards !== (opener ? 0 : 1)) errors.push(`title card: shown ${log.cards} times`);
    if (!log.shots) errors.push('shots: the old shot never left over a new one');
    const left = await page.waitForFunction(() => !document.querySelector('.old-shot'), null, { timeout: 3000 }).then(() => 0, () => 1);
    if (left) errors.push('shots: an old shot was left on the stage');
  }
  for (const g of log.stuck) errors.push(`gestures: never cleared away: ${g}`);
  await page.screenshot({ path: `${out}/${file}-end.png` });
  await ctx.close();
  return {
    result, seconds: Math.round((Date.now() - t0) / 1000),
    errors: [...new Set(errors)], layout: [...new Set(layout)],
    axe: Object.fromEntries(Object.entries(axe).map(([k, v]) => [k, { help: v.help, where: [...v.where], targets: [...v.targets].slice(0, 4) }])),
    timeline, stalls, recent: result === 'closed' ? undefined : recent, credibility: log.cred, gameOvers: log.gameOvers, intros: log.intros, lines: log.lines, asks: log.asks,
  };
}

// ---------------------------------------------------------------- the phone held sideways
// The notice shows on a short, wide touch screen, goes when the phone is upright, comes back sideways, and
// "Play sideways anyway" puts it away and hands the game back.
async function sideways() {
  const bad = [];
  const ctx = await browser.newContext({ viewport: { width: 640, height: 360 }, ...PHONE });
  const page = await ctx.newPage();
  await page.goto(url);
  await page.waitForSelector('#screen [data-go]');
  const state = () => page.evaluate(() => ({ shown: !document.querySelector('#sideways').hidden, inert: document.querySelector('#app').inert }));
  // The browser tells the page about a turn in its own time, and on a busy machine that can take longer than a moment.
  const turn = async (width, height) => {
    await page.setViewportSize({ width, height });
    const until = Date.now() + 5000;
    let now = await state();
    while (now.shown !== width > height && Date.now() < until) {
      await page.waitForTimeout(50);
      now = await state();
    }
    return now;
  };
  let s = await state();
  if (!s.shown || !s.inert) bad.push(`held sideways, the notice does not show over the game (shown ${s.shown}, game inert ${s.inert})`);
  else {
    await page.screenshot({ path: `${out}/sideways.png` });
    const r = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa']).analyze().catch((e) => ({ violations: [{ id: 'axe-error', help: String(e).slice(0, 100) }] }));
    for (const v of r.violations) bad.push(`axe ${v.id}: ${v.help}`);
    const fit = await page.locator('#sideways button').evaluate((b) => { const q = b.getBoundingClientRect(); return q.top >= 0 && q.bottom <= innerHeight && q.left >= 0 && q.right <= innerWidth && q.height >= 24; });
    if (!fit) bad.push('the "Play sideways anyway" button does not fit the screen');
    s = await turn(360, 640);
    if (s.shown || s.inert) bad.push('upright again, the notice stays for five seconds');
    s = await turn(640, 360);
    if (!s.shown) bad.push('sideways a second time, the notice does not come back in five seconds');
    await page.locator('#sideways button').click();
    s = await state();
    if (s.shown || s.inert) bad.push('"Play sideways anyway" does not hand the game back');
  }
  await ctx.close();
  return bad;
}

// ---------------------------------------------------------------- a new player, and a saved copy
// A new player's title is drawn before the cases arrive (src/main.ts), and the development build reports an error if it is
// not the title the cases give. Then a save goes out to a file from Settings, and back into an empty browser.
async function newPlayer() {
  const bad = [];
  const ctx = await browser.newContext({ viewport: phone ? { width: 360, height: 640 } : DESK, acceptDownloads: true, ...(phone ? PHONE : {}) });
  const page = await ctx.newPage();
  page.on('console', (m) => m.type() === 'error' && bad.push(m.text().slice(0, 300)));
  page.on('pageerror', (e) => bad.push(e.message));
  const settings = async () => {
    await page.waitForSelector('#screen [data-go=settings]');
    await page.waitForTimeout(600); // a screen takes no tap in its first moments
    await page.click('#screen [data-go=settings]');
    await page.waitForSelector('.save-copy');
  };
  await page.goto(url);
  await page.waitForSelector('#screen [data-go=select]');
  await page.waitForTimeout(1500);
  await page.evaluate((id) => localStorage.setItem('objection-handling.save.v1', JSON.stringify({ version: 1, completed: [id], best: { [id]: 5 }, checkpoint: null, settings: { textSpeed: 'instant', shake: true } })), MAIN[0]);
  await page.reload();
  await settings();
  const [file] = await Promise.all([page.waitForEvent('download'), page.click('.save-copy')]);
  const path = `${out}/copy.json`;
  await file.saveAs(path);
  await page.evaluate(() => localStorage.clear());
  await page.reload();
  await settings();
  await page.setInputFiles('.copy-file', path);
  await page.waitForSelector('.use-copy');
  await page.locator('.use-copy').scrollIntoViewIfNeeded();
  await page.screenshot({ path: `${out}/copy.png` });
  const r = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa']).analyze();
  for (const v of r.violations) bad.push(`axe ${v.id}: ${v.help}`);
  await Promise.all([page.waitForEvent('load'), page.click('.use-copy')]);
  await page.waitForSelector('#screen [data-go=select]');
  const back = await page.evaluate(() => JSON.parse(localStorage.getItem('objection-handling.save.v1') ?? '{}').completed);
  if (back?.join() !== MAIN[0]) bad.push(`the copy brought back ${JSON.stringify(back)}`);
  await ctx.close();
  return bad;
}

// ---------------------------------------------------------------- a closed case's file, and auto-play
// A closed case opens on its file. A part starts the case there with full Credibility, auto-play reads its lines by itself
// and stops at the question, and the grade the player had is still there.
async function caseFile() {
  const bad = [];
  const ctx = await browser.newContext({ viewport: phone ? { width: 360, height: 640 } : DESK, ...(phone ? PHONE : {}) });
  const page = await ctx.newPage();
  page.on('console', (m) => m.type() === 'error' && bad.push(m.text().slice(0, 300)));
  page.on('pageerror', (e) => bad.push(e.message));
  const axe = async (where) => {
    const r = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa']).analyze();
    for (const v of r.violations) bad.push(`${where}: axe ${v.id}: ${v.help} (${v.nodes.slice(0, 2).map((n) => n.target.join(' ')).join(', ')})`);
  };
  const id = MAIN[0];
  await page.goto(url);
  await page.waitForSelector('#screen [data-go=select]');
  await page.evaluate((c) => localStorage.setItem('objection-handling.save.v1', JSON.stringify({ version: 1, completed: [c], best: { [c]: 2 }, checkpoint: null, settings: { textSpeed: 'instant', shake: true } })), id);
  await page.reload();
  await page.waitForSelector('#screen [data-go=select]');
  await page.waitForTimeout(700); // a screen takes no tap in its first moments
  await page.click('#screen [data-go=select]');
  await turnTo(page, id);
  await page.click(`#screen [data-go="${id}"]`);
  await page.waitForSelector('.file-screen .parts');
  await page.waitForTimeout(400);
  await page.screenshot({ path: `${out}/casefile.png` });
  await axe('case file');
  const wide = await page.evaluate(() => document.querySelector('#screen').scrollWidth - document.querySelector('#screen').clientWidth);
  if (wide > 0) bad.push(`the case file is ${wide}px too wide`);
  const small = await page.locator('.file-screen button').evaluateAll((list) => list.filter((b) => b.getBoundingClientRect().height < 40).length);
  if (small) bad.push(`${small} buttons on the case file are under 40px tall`);
  await page.click('.file-screen [data-go="part:1"]');
  await page.waitForSelector('#box.waiting');
  // Auto-play is turned on the way a player does it: A on a keyboard, the Menu on a phone.
  if (phone) {
    await page.click('#settings-btn');
    await page.click('#sheet [data-auto=fast]');
    await page.screenshot({ path: `${out}/menu.png` });
    await axe('Menu');
    await page.click('#sheet .resume');
  } else await page.keyboard.press('a');
  if (await page.locator('#auto').isHidden()) bad.push('auto-play is on, and the AUTO tag does not show');
  const first = await page.textContent('#text');
  // Nobody touches anything from here on. The lines have to move, and stop at the first question.
  await page.waitForFunction((was) => document.querySelector('#text').textContent !== was, first, { timeout: 15_000 }).catch(() => bad.push('auto-play does not move the first line on'));
  await axe('auto-play');
  await page.screenshot({ path: `${out}/auto.png` });
  // The drive holds the clock.
  await page.waitForSelector('#box.waiting');
  await page.click('#drive-btn');
  const held = await page.textContent('#text');
  await page.waitForTimeout(6000);
  if ((await page.textContent('#text')) !== held) bad.push('auto-play moves a line on behind the Evidence Drive');
  await page.click('#modal .close');
  if (!phone) await page.keyboard.press('a');
  else await page.click('#auto');
  if (await page.locator('#auto').isVisible()) bad.push('auto-play does not turn off');
  const save = await page.evaluate(() => JSON.parse(localStorage.getItem('objection-handling.save.v1')));
  if (save.best[id] !== 2) bad.push(`the grade changed to ${save.best[id]}`);
  if (save.checkpoint?.part !== true || save.checkpoint.credibility !== 5) bad.push(`the saved game is not a part of the case with full Credibility: ${JSON.stringify(save.checkpoint)?.slice(0, 160)}`);
  await ctx.close();
  return bad;
}

// ---------------------------------------------------------------- from one verdict to the next case
// The results page leads straight on: the next case opens on its own title card, and quitting it keeps the case before it closed.
async function goOn() {
  const bad = [];
  const ctx = await browser.newContext({ viewport: phone ? { width: 360, height: 640 } : DESK, ...(phone ? PHONE : {}) });
  const page = await ctx.newPage();
  page.on('pageerror', (e) => bad.push(e.message));
  await page.goto(url);
  await page.waitForSelector('#screen [data-go=select]');
  // Case 2, saved at its verdict.
  await page.evaluate(async ([one, two]) => {
    const { CASES } = await import('/src/data/cases/index.ts');
    const { scriptKey } = await import('/src/engine/walk.ts');
    const c = CASES.find((x) => x.id === two);
    const step = c.steps.findIndex((s) => s.t === 'end');
    const owned = Object.keys(c.evidence);
    localStorage.setItem('objection-handling.save.v1', JSON.stringify({ version: 1, completed: [one], best: {}, gags: ['film:A_open'], settings: { textSpeed: 'instant', shake: true, sound: 0 }, checkpoint: { caseId: two, step, credibility: 5, owned, seen: owned, spot: 'judge', retry: { step: 0, owned, spot: 'judge' }, script: scriptKey(c) } }));
  }, MAIN);
  await page.reload();
  await page.waitForSelector('#screen [data-go=continue]');
  await page.waitForTimeout(700);
  await page.click('#screen [data-go=continue]');
  for (let i = 0; i < 80 && !(await page.locator('.msg-screen.closed').count()); i++) {
    if (await page.locator('#box.waiting').count()) await page.locator('#box').click({ force: true }).catch(() => {});
    else await page.keyboard.press('Space');
    await page.waitForTimeout(100);
  }
  await page.waitForTimeout(600);
  if (await page.locator('.msg-screen .ship button').count()) await page.click('.msg-screen .ship button');
  await page.click('.msg-screen [data-go=next]', { timeout: 5000 });
  await page.waitForSelector('#app > .case-card', { timeout: 5000 });
  await page.waitForTimeout(1300);
  await page.screenshot({ path: `${out}/case-card.png` });
  const card = await page.evaluate(() => {
    const box = document.querySelector('#app').getBoundingClientRect();
    const inside = ['.file > img', '.series', 'b', '.line'].every((q) => {
      const r = document.querySelector(`.case-card ${q}`).getBoundingClientRect();
      return r.left >= box.left && r.right <= box.right && r.top >= box.top && r.bottom <= box.bottom;
    });
    return { inside, words: document.querySelector('.case-card .words').innerText };
  });
  if (!card.inside) bad.push('the title card does not fit the window');
  if (!/Case 3/i.test(card.words)) bad.push(`the title card is for another case: ${card.words}`);
  await page.click('#app > .case-card');
  await page.waitForSelector('#app > .case-card', { state: 'detached', timeout: 5000 });
  const done = await page.evaluate(() => JSON.parse(localStorage.getItem('objection-handling.save.v1')));
  if (!done.completed.includes(MAIN[1])) bad.push('the case before it is not closed');
  if (done.checkpoint?.caseId !== MAIN[2]) bad.push(`the saved game is ${done.checkpoint?.caseId}`);
  await ctx.close();
  return bad;
}

// ---------------------------------------------------------------- two games at once, and the volumes
// A case left halfway stays saved while another one is played. Each is marked on the list and opens where it was left.
// The volumes are sliders that a finger and the arrow keys both move, and the sheet stays as it is under them.
async function savedGames() {
  const bad = [];
  const ctx = await browser.newContext({ viewport: phone ? { width: 360, height: 640 } : DESK, ...(phone ? PHONE : {}) });
  const page = await ctx.newPage();
  page.on('console', (m) => m.type() === 'error' && bad.push(m.text().slice(0, 300)));
  page.on('pageerror', (e) => bad.push(e.message));
  const saved = () => page.evaluate(() => JSON.parse(localStorage.getItem('objection-handling.save.v1')));
  const list = async () => {
    await page.waitForSelector('#screen [data-go=select]');
    await page.waitForTimeout(700); // a screen takes no tap in its first moments
    await page.click('#screen [data-go=select]');
    await page.waitForSelector('#screen .case');
    await page.waitForTimeout(400);
  };
  const leave = async () => {
    await page.waitForSelector('#box.waiting');
    await page.click('#settings-btn');
    await page.click('#sheet .quit');
  };
  await page.goto(url);
  await page.waitForSelector('#screen [data-go=select]');
  await page.evaluate((ids) => localStorage.setItem('objection-handling.save.v1', JSON.stringify({ version: 1, completed: ids, best: {}, checkpoint: null, settings: { textSpeed: 'instant', shake: true } })), MAIN.slice(0, 2));
  await page.reload();
  // A new case left halfway, then a part of a closed one, left halfway too.
  await list();
  await turnTo(page, MAIN[2]);
  await page.click(`#screen [data-go="${MAIN[2]}"]`);
  await leave();
  await list();
  await turnTo(page, MAIN[0]);
  await page.click(`#screen [data-go="${MAIN[0]}"]`);
  await page.waitForSelector('.file-screen .parts');
  await page.waitForTimeout(400);
  if ((await page.textContent('.file-screen')).includes('You have a saved game')) bad.push('the case file warns about a saved game that is in another case');
  await page.click('.file-screen [data-go="part:1"]');
  // A part is saved once its opening line has been read.
  await page.waitForSelector('#box.waiting');
  await page.click('#box');
  await page.waitForFunction((id) => JSON.parse(localStorage.getItem('objection-handling.save.v1')).checkpoint?.caseId === id, MAIN[0]);
  await leave();
  const s = await saved();
  if (s.checkpoint?.caseId !== MAIN[0] || s.games?.map((g) => g.caseId).join() !== MAIN[2]) bad.push(`saved: ${s.checkpoint?.caseId}, and ${JSON.stringify(s.games?.map((g) => g.caseId))}`);
  await list();
  if ((await page.locator('#screen .case.going').count()) !== 2) bad.push('the case list does not mark both saved games');
  await page.screenshot({ path: `${out}/saved-games.png` });
  await turnTo(page, MAIN[0]);
  await page.click(`#screen [data-go="${MAIN[0]}"]`);
  await page.waitForSelector('#screen [data-go=alt]');
  await page.waitForTimeout(400);
  await page.click('#screen [data-go=alt]');
  await page.waitForSelector('.file-screen .parts');
  if (!(await page.textContent('.file-screen')).includes('You have a saved game in this case')) bad.push('the case file does not say that a new run replaces the saved game');
  await page.waitForTimeout(400);
  await page.click('.file-screen [data-go=back]');
  await page.waitForSelector(`#screen [data-go="${MAIN[2]}"]`);
  await page.waitForTimeout(400);
  await turnTo(page, MAIN[2]);
  await page.click(`#screen [data-go="${MAIN[2]}"]`);
  await page.waitForSelector('#screen [data-go=ok]');
  await page.waitForTimeout(400);
  await page.click('#screen [data-go=ok]');
  await page.waitForSelector('#box.waiting');

  await page.click('#settings-btn');
  await page.waitForSelector('#sheet .vols');
  const drag = async (kind, v) => {
    await page.locator(`#sheet [data-vol=${kind}]`).evaluate((r, x) => {
      r.value = x;
      r.dispatchEvent(new Event('input', { bubbles: true }));
      r.dispatchEvent(new Event('change', { bubbles: true }));
    }, v);
  };
  await page.locator('#sheet [data-vol=voices]').focus();
  await page.keyboard.press('ArrowLeft');
  await drag('music', 40);
  await drag('effects', 0);
  const set = (await saved()).settings;
  if (set.voicesLevel !== 0.95 || set.musicLevel !== 0.4 || set.effectsLevel !== 0) bad.push(`the volumes were saved as ${JSON.stringify(set)}`);
  const said = await page.locator('#sheet .vol output').allTextContents();
  if (said.join() !== '100%,40%,95%,Off') bad.push(`the volumes read ${said.join()}`);
  if ((await page.evaluate(() => document.activeElement?.dataset.vol)) !== 'voices') bad.push('the slider loses focus when it moves');
  await page.locator('#sheet .vols').scrollIntoViewIfNeeded();
  for (const x of await page.evaluate(() => {
    const sheet = document.querySelector('#sheet').getBoundingClientRect();
    return [...document.querySelectorAll('#sheet .vol')].flatMap((v) => {
      const r = v.getBoundingClientRect();
      const bar = v.querySelector('input').getBoundingClientRect();
      return [...(r.right > sheet.right ? [`${v.innerText} runs off the sheet`] : []), ...(bar.width < 100 || bar.height < 24 ? [`${v.innerText}: the slider is ${Math.round(bar.width)}x${Math.round(bar.height)}`] : [])];
    });
  })) bad.push(x);
  await page.screenshot({ path: `${out}/volumes.png` });
  const r = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa']).analyze();
  for (const v of r.violations) bad.push(`Menu: axe ${v.id}: ${v.help} (${v.nodes.slice(0, 2).map((n) => n.target.join(' ')).join(', ')})`);
  await ctx.close();
  return bad;
}

// The case list shows one season's wall at a time: turns to the wall that has this case.
async function turnTo(page, id) {
  // When a slow machine takes over 100ms between two menus, the list takes no tap for its first 350ms (SCREEN_TAP_GUARD).
  await page.waitForTimeout(400);
  const tab = await page.evaluate((x) => {
    const wall = document.querySelector(`#screen [data-go="${x}"]`)?.closest('.wall');
    return wall?.hidden ? wall.getAttribute('aria-labelledby') : null;
  }, id);
  if (tab) await page.click(`#${tab}`);
}

// ---------------------------------------------------------------- the case wall
// Every season's wall fits, turns with a click and with the arrow keys, and passes axe. The string follows the files on a
// wide screen. A case started on Senior has three bars and keeps them after a quit, whatever the list says by then.
/** Buttons whose words run out of them. Text only a screen reader gets does not count. */
const spills = (page) => page.evaluate(() => [...document.querySelectorAll('button')].filter((b) => b.checkVisibility() && !b.closest('[inert]')).flatMap((b) => {
  const box = b.getBoundingClientRect();
  const w = document.createTreeWalker(b, NodeFilter.SHOW_TEXT);
  for (let n = w.nextNode(); n; n = w.nextNode()) {
    if (!n.textContent.trim() || !n.parentElement.checkVisibility() || n.parentElement.closest('.sr-only')) continue;
    const r = document.createRange();
    r.selectNodeContents(n);
    for (const t of r.getClientRects()) if (t.left < box.left - 1.5 || t.right > box.right + 1.5) return [`"${b.textContent.trim().slice(0, 30)}"`];
  }
  return [];
}));

/** The pages behind the title: each opens at its top with Back on screen, Escape leaves it, and no words run out of a button. Then the top bar, the log, a result and a game over. */
async function menuPages() {
  const bad = [];
  // A laptop's window, shorter than the one the cases are played in: the title and the results must fit it.
  const ctx = await browser.newContext({ viewport: phone ? { width: 360, height: 640 } : wide ? DESK : { width: 1280, height: 720 }, ...(phone ? PHONE : {}) });
  const page = await ctx.newPage();
  page.on('console', (m) => m.type() === 'error' && bad.push(m.text().slice(0, 300)));
  page.on('pageerror', (e) => bad.push(e.message));
  const axe = async (what) => {
    const r = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa']).analyze();
    for (const v of r.violations) bad.push(`${what}: axe ${v.id}: ${v.help} (${v.nodes.slice(0, 2).map((x) => x.target.join(' ')).join(', ')})`);
  };
  const look = async (what, sels = []) => {
    await page.screenshot({ path: `${out}/page-${what}.png` });
    for (const x of await spills(page)) bad.push(`${what}: the words run out of the button ${x}`);
    const off = await page.evaluate((sels) => sels.filter((q) => { const e = document.querySelector(q); if (!e) return true; const b = e.getBoundingClientRect(); return b.top < -1 || b.left < -1 || b.bottom > innerHeight + 1 || b.right > innerWidth + 1; }), sels);
    for (const q of off) bad.push(`${what}: ${q} is not all on screen`);
    if (await page.evaluate(() => { const e = document.querySelector('#screen'); return !e.hidden && e.scrollWidth > e.clientWidth + 1; })) bad.push(`${what}: the page scrolls sideways`);
    await axe(what);
  };
  await page.goto(url);
  await page.waitForSelector('#screen [data-go=select]');
  await page.evaluate((ids) => localStorage.setItem('objection-handling.save.v1', JSON.stringify({ version: 1, completed: ids, best: Object.fromEntries(ids.map((id) => [id, 4])), closedAt: Object.fromEntries(ids.map((id) => [id, Date.now() - 9e8])), checkpoint: null, gags: ['AI', 'B', 'X', 'C', 'D', 'allhands'], settings: { textSpeed: 'instant', shake: true } })), MAIN);
  await page.reload();
  await page.waitForSelector('#screen [data-go=gallery]');
  await page.waitForTimeout(900);
  await look('title', ['.title-screen .plate', '.title-screen [data-go=settings]', '.title-screen .plate .duck']);
  for (const go of ['dictionary', 'org', 'memory', 'endorse', 'gallery', 'select']) {
    await page.click(`#screen [data-go=${go}]`);
    await page.waitForSelector('#screen .page-head');
    await page.waitForTimeout(500);
    if (await page.evaluate(() => document.querySelector('#screen').scrollTop)) bad.push(`${go}: the page does not open at its top`);
    await look(go, ['#screen .page-head .back']);
    await page.keyboard.press('Escape');
    await page.waitForSelector('#screen .title-screen', { timeout: 3000 }).catch(() => bad.push(`${go}: Escape does not go back`));
    await page.waitForTimeout(250);
  }
  // In a case: a tip never lies over a chat, and the log's button covers no line.
  await page.evaluate(() => localStorage.setItem('objection-handling.save.v1', JSON.stringify({ version: 1, completed: [], checkpoint: null, gags: ['film:A_open'], settings: { textSpeed: 'instant', shake: true } })));
  await page.reload();
  await page.waitForSelector('#screen [data-go=select]');
  await page.evaluate(async () => {
    const { View } = await import('/src/ui/view.ts');
    const o = View.prototype.beginCase;
    View.prototype.beginCase = function (...a) { window.__view = this; return o.apply(this, a); };
  });
  await page.waitForTimeout(700);
  await page.click('#screen [data-go=select]');
  await page.waitForSelector('.wall-tabs');
  await page.waitForTimeout(500);
  await page.click(`#screen [data-go="${MAIN[0]}"]`);
  await page.waitForFunction(() => window.__view);
  for (let i = 0; i < 60 && (await page.evaluate(() => document.querySelectorAll('#stage > .intro-card').length < 1 || !document.querySelector('#slack').hidden)); i++) {
    await page.waitForTimeout(250);
    if (await page.evaluate(() => !document.querySelector('#slack').hidden && !!document.querySelector('#stage > .case-tip'))) { bad.push('a tip lies over the chat'); break; }
    await page.keyboard.press('Space');
  }
  await page.waitForTimeout(400);
  await look('bar', ['#cred', '#skip-btn', '#log-btn', '#settings-btn', '#drive-btn']);
  await page.keyboard.press('l');
  await page.waitForSelector('.log .line');
  await page.waitForTimeout(300);
  if (await page.evaluate(() => document.querySelector('.log-sheet .summarize').getBoundingClientRect().bottom > document.querySelector('.log').getBoundingClientRect().top)) bad.push('log: the button covers a line');
  await look('log', ['.log-sheet .summarize']);
  await page.keyboard.press('Escape');
  // A result with everything on it, and a game over: the way on is on screen.
  await page.evaluate(async (id) => {
    const { CASES } = await import('/src/data/cases/index.ts');
    const c = CASES.find((x) => x.id === id);
    const end = c.steps.findLast((s) => s.t === 'end');
    window.__view.caseClosed(end.title, end.text, 4, 5, { term: 'Instrumentation', def: '' }, { extras: { found: 1, total: 5, missed: ['an extra objection', 'a definition'] }, choices: end.choices, chosen: null, next: { label: 'Series A Case 2', title: CASES[1].title }, back: 'Case list', share: { who: c.cast[c.player], caseTitle: c.title, label: '1', line: c.tagline } });
  }, MAIN[0]);
  await page.waitForTimeout(1500);
  await look('result', phone ? ['.msg-screen h1'] : ['.msg-screen h1', '.msg-screen .ship button:last-child', '.msg-screen .share-verdict']);
  await page.click('.msg-screen .ship button');
  await page.waitForTimeout(300);
  if (phone) await page.evaluate(() => document.querySelector('.msg-screen .menu').scrollIntoView({ block: 'end' }));
  await look('result-shipped', ['.msg-screen .ship button:last-of-type', '.msg-screen [data-go=next]', '.msg-screen [data-go=ok]']);
  await page.evaluate(() => { window.__view.message('Credibility: 0', "Let's circle back.", 'Skyler has moved this to a 30-minute "Sync". It could have been an email.\n\nYou\'ll restart at the beginning of this testimony with full Credibility. Tip: "Ask Hunch" gets more useful each time.', 'Try again', 'lose', 'Back to title', 'gameover'); });
  await page.waitForTimeout(1200);
  await look('gameover', ['.msg-screen .mug', '.msg-screen [data-go=ok]', '.msg-screen [data-go=alt]']);
  await ctx.close();
  return bad;
}

async function caseWall() {
  const bad = [];
  const ctx = await browser.newContext({ viewport: phone ? { width: 360, height: 640 } : DESK, ...(phone ? PHONE : {}) });
  const page = await ctx.newPage();
  page.on('console', (m) => m.type() === 'error' && bad.push(m.text().slice(0, 300)));
  page.on('pageerror', (e) => bad.push(e.message));
  await page.goto(url);
  await page.waitForSelector('#screen [data-go=select]');
  // Half of the files have no grade: axe cannot judge the words beside a stamp, so those say whether they can be read. A few have every extra.
  const extrasOf = (await server.ssrLoadModule('/src/engine/walk.ts')).extrasOf;
  const found = Object.fromEntries(CASES.slice(0, 27).filter((_, i) => i % 4 === 0).map((c) => [c.id, extrasOf(c).list.map((e) => e.id)]));
  await page.evaluate(([ids, extras]) => localStorage.setItem('objection-handling.save.v1', JSON.stringify({ version: 1, completed: ids, found: extras, senior: ids.slice(0, 2), best: Object.fromEntries(ids.filter((_, i) => i % 2).map((id, i) => [id, 5 - (i % 3)])), checkpoint: null, gags: ['AI', 'B', 'X', 'C', 'D', 'allhands'], settings: { textSpeed: 'instant', shake: true } })), [MAIN.slice(0, 27), found]);
  await page.reload();
  const list = async () => {
    await page.waitForSelector('#screen [data-go=select]');
    await page.waitForTimeout(700); // a screen takes no tap in its first moments
    await page.click('#screen [data-go=select]');
    await page.waitForSelector('.wall-tabs');
    await page.waitForTimeout(400);
  };
  await list();
  if (!(await page.evaluate((id) => document.activeElement?.dataset.go === id && !document.activeElement.closest('.wall').hidden, MAIN[27]))) bad.push('the list does not open at the next case');
  const tabs = page.locator('.wall-tabs [role=tab]');
  const n = await tabs.count();
  for (let i = 0; i < n; i++) {
    await tabs.nth(i).click();
    await page.waitForTimeout(250);
    for (const x of await page.evaluate((wideEnough) => {
      const out = [];
      const wall = document.querySelector('.wall:not([hidden])');
      if (document.querySelectorAll('.wall:not([hidden])').length !== 1) out.push('more than one wall shows');
      const name = document.querySelector('.wall-tabs [aria-selected=true]').textContent;
      if (document.querySelector('#screen').scrollWidth > innerWidth + 1) out.push(`${name}: the page scrolls sideways`);
      const files = wall.querySelectorAll('.case').length;
      const lines = [...wall.querySelectorAll('.string path')].filter((p) => p.getClientRects().length).length;
      if (wideEnough && lines !== files - 1) out.push(`${name}: ${lines} strings for ${files} files`);
      return out;
    }, !phone)) bad.push(x);
    await page.screenshot({ path: `${out}/wall-${i}.png` });
    const r = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa']).analyze();
    for (const v of r.violations) bad.push(`wall ${i}: axe ${v.id}: ${v.help} (${v.nodes.slice(0, 2).map((x) => x.target.join(' ')).join(', ')})`);
  }
  await tabs.nth(n - 1).press('ArrowRight');
  if ((await tabs.nth(0).getAttribute('aria-selected')) !== 'true' || !(await tabs.nth(0).evaluate((e) => e === document.activeElement))) bad.push('the arrow keys do not turn the wall');

  const bars = () => page.locator('#cred span').count();
  await page.click('[data-level=senior]');
  await turnTo(page, MAIN[27]);
  await page.click(`#screen [data-go="${MAIN[27]}"]`);
  await page.waitForSelector('#box.waiting');
  if ((await bars()) !== 3) bad.push(`Senior starts with ${await bars()} bars`);
  await page.click('#settings-btn');
  await page.click('#sheet [data-level=""]');
  await page.click('#sheet .quit');
  await page.waitForSelector('#screen [data-go=continue]');
  await page.waitForTimeout(700);
  await page.click('#screen [data-go=continue]');
  await page.waitForSelector('#box.waiting');
  if ((await bars()) !== 3) bad.push(`a game started on Senior goes on with ${await bars()} bars`);
  await ctx.close();
  return bad;
}

// ---------------------------------------------------------------- the Monday Slide Review
// The deck of the day, from the case list to the result: every slide has to fit, every part has to be big enough to tap,
// one answer is wrong on purpose, and the score, the save and the line on the case list have to agree.
async function slideReview() {
  const bad = [];
  const size = phone ? { width: 360, height: 640 } : DESK;
  const ctx = await browser.newContext({ viewport: size, ...(phone ? PHONE : {}) });
  const page = await ctx.newPage();
  page.on('console', (m) => m.type() === 'error' && bad.push(m.text().slice(0, 300)));
  page.on('pageerror', (e) => bad.push(e.message));
  const axe = async (where) => {
    const r = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa']).analyze();
    for (const v of r.violations) bad.push(`${where}: axe ${v.id}: ${v.help} (${v.nodes.slice(0, 2).map((n) => n.target.join(' ')).join(', ')})`);
  };
  await page.goto(url);
  await page.waitForSelector('#screen [data-go=select]');
  await page.evaluate((ids) => localStorage.setItem('objection-handling.save.v1', JSON.stringify({ version: 1, completed: ids, best: {}, checkpoint: null, settings: { textSpeed: 'instant', shake: true } })), MAIN.slice(0, 8));
  await page.reload();
  await page.waitForSelector('#screen [data-go=select]');
  await page.waitForTimeout(700); // a screen takes no tap in its first moments
  await page.click('#screen [data-go=select]');
  const cards = await page.evaluate(async () => {
    const d = new Date();
    const day = [d.getFullYear(), String(d.getMonth() + 1).padStart(2, '0'), String(d.getDate()).padStart(2, '0')].join('-');
    return (await import('/src/data/review.ts')).deck(day).map((c) => ({ id: c.id, answer: c.answer }));
  });
  await page.click('.review-card');
  for (const [i, c] of cards.entries()) {
    await page.waitForSelector('.review [data-go=fine]');
    for (const x of await page.evaluate(() => {
      const out = [];
      for (const el of document.querySelectorAll('.review .part')) {
        const r = el.getBoundingClientRect();
        if (r.width < 23.5 || r.height < 23.5) out.push(`${el.dataset.part} is ${Math.round(r.width)}x${Math.round(r.height)}`);
      }
      const last = document.querySelector('.review .leave').getBoundingClientRect();
      if (last.bottom > innerHeight) out.push(`the buttons end at ${Math.round(last.bottom)} of ${innerHeight}`);
      return out;
    })) bad.push(`slide ${c.id}: ${x}`);
    if (!i) {
      await page.screenshot({ path: `${out}/review.png` });
      await axe('slide review');
    }
    // The second slide is answered wrongly, whichever kind it is.
    const tap = i === 1 ? (c.answer.length ? null : 'title') : c.answer[0];
    if (tap) await page.click(`.review .part[data-part="${tap}"]`);
    await page.click(`.review [data-go=${tap ? 'object' : 'fine'}]`);
    await page.waitForSelector('.review [data-go=next]');
    const low = await page.evaluate(() => Math.round(document.querySelector('.review [data-go=next]').getBoundingClientRect().bottom - innerHeight));
    if (low > 0) bad.push(`slide ${c.id}: Next is ${low}px under the edge`);
    if (!i) {
      await page.waitForTimeout(400);
      await page.screenshot({ path: `${out}/review-answer.png` });
      await axe('slide review, answered');
    }
    await page.click('.review [data-go=next]');
  }
  await page.waitForSelector('.review.end');
  await page.waitForTimeout(700);
  await page.screenshot({ path: `${out}/review-end.png` });
  await axe('slide review, result');
  const score = await page.textContent('.review.end h1');
  if (score !== '9/10') bad.push(`nine right answers and a wrong one scored ${score}`);
  await page.click('.review [data-go=back]');
  const line = await page.textContent('.review-card .d');
  if (!line.includes('9 of 10')) bad.push(`the case list says "${line}"`);
  await ctx.close();
  return bad;
}

// ---------------------------------------------------------------- the Gallery
// With every case closed: what really happened in each case is there, no caption runs out of its card (two cases are named
// after a file, one long word), and a picture opens large and closes again.
async function gallery() {
  const bad = [];
  const ctx = await browser.newContext({ viewport: phone ? { width: 360, height: 640 } : DESK, ...(phone ? PHONE : {}) });
  const page = await ctx.newPage();
  page.on('console', (m) => m.type() === 'error' && bad.push(m.text().slice(0, 300)));
  page.on('pageerror', (e) => bad.push(e.message));
  await page.goto(url);
  await page.waitForSelector('#screen [data-go=select]');
  await page.evaluate((ids) => localStorage.setItem('objection-handling.save.v1', JSON.stringify({ version: 1, completed: ids, best: {}, checkpoint: null, settings: { textSpeed: 'instant', shake: true } })), MAIN);
  await page.reload();
  await page.waitForSelector('#screen [data-go=gallery]');
  await page.waitForTimeout(700); // a screen takes no tap in its first moments
  await page.click('#screen [data-go=gallery]');
  await page.waitForSelector('.gallery-screen .thumb');
  const over = await page.locator('.gallery-screen .thumb').evaluateAll((list) => list.filter((t) => t.scrollWidth > t.clientWidth + 1).map((t) => t.textContent.trim()));
  if (over.length) bad.push(`a caption runs out of its card: ${over.join(', ')}`);
  const head = page.locator('.gallery-screen h3', { hasText: 'What really happened' });
  const count = await head.locator('small').textContent();
  if (count !== `${MAIN.length} of ${MAIN.length}`) bad.push(`what really happened: ${count}, not all ${MAIN.length}`);
  const long = page.locator('.gallery-screen .thumb', { hasText: 'FINAL_v7' }).last();
  await long.scrollIntoViewIfNeeded();
  await page.waitForTimeout(700);
  await page.screenshot({ path: `${out}/gallery.png` });
  const r = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa']).analyze();
  for (const v of r.violations) bad.push(`axe ${v.id}: ${v.help}`);
  await long.click();
  await page.waitForFunction(() => { const i = document.querySelector('.gallery-screen .viewer:not([hidden]) img'); return i?.complete && i.naturalWidth > 0; });
  await page.click('.gallery-screen .viewer .close');
  if (await page.locator('.gallery-screen .viewer').isVisible()) bad.push('the large picture does not close');
  await ctx.close();
  return bad;
}

// ---------------------------------------------------------------- music stopped as it starts
// A track stopped in the instant it starts has to play the next time. It once kept a place before its own beginning,
// which every browser refuses, and stayed silent until the page was loaded again.
async function musicRestart() {
  const bad = [];
  const page = await browser.newPage();
  page.on('pageerror', (e) => bad.push(e.message));
  await page.goto(url);
  await page.waitForSelector('#screen [data-go=select]');
  await page.mouse.click(5, 5); // sound needs a tap first
  const starts = await page.evaluate(async () => {
    const { setMusic } = await import('/src/ui/audio.ts');
    const wait = (ms) => new Promise((r) => setTimeout(r, ms));
    const log = [];
    const start = AudioBufferSourceNode.prototype.start;
    AudioBufferSourceNode.prototype.start = function (at, from) {
      if (this.loop && from !== undefined && log.push(from) === 1) queueMicrotask(() => setMusic(null));
      return start.apply(this, arguments);
    };
    setMusic('verdict');
    for (let i = 0; i < 200 && !log.length; i++) await wait(50);
    await wait(200);
    setMusic('verdict');
    for (let i = 0; i < 40 && log.length < 2; i++) await wait(50);
    AudioBufferSourceNode.prototype.start = start;
    return log;
  });
  if (starts.length !== 2 || starts.some((x) => !(x >= 0))) bad.push(`the track started at ${JSON.stringify(starts)}`);
  await page.close();
  return bad;
}

// ---------------------------------------------------------------- run
const report = {};
let failed = 0;
console.log(`${mode}, ${cases.length} case${cases.length === 1 ? '' : 's'}: ${cases.join(' ')}`);
// What is checked besides the cases, by name for --extras. Firefox cannot be told its pointer is a finger, which is what the sideways notice goes by.
const EXTRAS = [
  ...(phone && engine !== firefox ? [['sideways', sideways, 'the phone held sideways']] : []),
  ['newPlayer', newPlayer, "a new player's title, and a save copied out and back"],
  ['caseFile', caseFile, "a closed case's file, one of its parts, and auto-play"],
  ['goOn', goOn, 'from a verdict straight on to the next case'],
  ['savedGames', savedGames, 'two saved games at once, and the volumes'],
  ['menuPages', menuPages, 'the pages behind the title, the top bar, the log, a result and a game over'],
  ['caseWall', caseWall, 'the case wall: its tabs, its string and the difficulty'],
  ['slideReview', slideReview, 'the Monday Slide Review, one deck'],
  ['gallery', gallery, 'the Gallery, with every case closed'],
  ['musicRestart', musicRestart, 'music that is stopped as it starts, and played again'],
];
for (const [name, run, what] of EXTRAS) {
  if (extras && !extras.includes(name)) continue;
  const bad = await run().catch((e) => [`crash: ${String(e).split('\n')[0].slice(0, 200)}`]);
  report[name] = { result: bad.length ? 'failed' : 'ok', layout: bad };
  if (bad.length) failed++;
  console.log(`${bad.length ? 'FAIL' : 'ok  '} ${what}`);
  for (const x of bad) console.log(`       ${x}`);
}
for (const c of cases) {
  const r = await playCase(c).catch((e) => ({ result: `crash: ${String(e).split('\n')[0].slice(0, 200)}`, errors: [], layout: [], axe: {} }));
  report[c] = r;
  const axeN = Object.keys(r.axe).length;
  const ok = r.result === 'closed' && !r.errors.length && !r.layout.length && !axeN;
  if (!ok) failed++;
  console.log(`${ok ? 'ok  ' : 'FAIL'} ${c}: ${r.result}${r.seconds !== undefined ? ` in ${r.seconds}s` : ''}, ${r.errors.length} errors, ${r.layout.length} layout, ${axeN} axe${r.gameOvers ? `, ${r.gameOvers} game over` : ''}`);
  for (const x of [...r.errors, ...r.layout, ...Object.entries(r.axe).map(([k, v]) => `${k}: ${v.help} (${v.targets.join(', ')})`)]) console.log(`       ${x}`);
  writeFileSync(`${out}/report.json`, JSON.stringify(report, null, 1));
}
await browser.close();
await server.close();
console.log(`${failed ? `${failed} failed` : 'All passed'}. Report and screenshots: ${out}`);
process.exit(failed ? 1 : 0);
