// The trailer, as a list of moments. It drives the game's own View (the same screens a player sees) and adds
// captions, title cards and a pointer. Loaded in place of src/main.ts by render.mjs, which also owns the clock.
import '@fontsource/bangers';
import '@fontsource/nunito/600.css';
import '@fontsource/nunito/800.css';
import '/src/style.css';
import './film.css';
import { View } from '/src/ui/view.ts';
import { Store } from '/src/engine/save.ts';
import { CASES, SEASONS } from '/src/data/cases/index.ts';
import { aiCast, cast, cCast, dCast } from '/src/data/cast.ts';
import { walkSteps, journeyTabs, spokenKey } from '/src/engine/walk.ts';
import { artIn, backgroundArt, coverArt, deskArt, gestureArt, propArt, spriteArt } from '/src/ui/art.ts';
import { GESTURES } from '/src/data/gestures.ts';
import { cryFor } from '/src/data/reactions.ts';
import { play, preloadVoices, setAmbience, unlockAudio } from '/src/ui/audio.ts';

export const LENGTH = 73.5;

const store = new Store();
store.setSettings({ textSpeed: 'fast', sound: 1, shake: true, music: false });
const view = new View(store);
view.setCredibility(5, 5);
view.inGame = true;
view.beginCase('slack');

const app = document.querySelector('#app');
const layer = Object.assign(document.createElement('div'), { id: 'film' });
layer.innerHTML = '<div id="cards"></div><div id="cap"></div><svg id="ptr" viewBox="0 0 40 48"><path d="M4 3 L4 38 L13 30 L19 44 L27 41 L21 27 L33 27 Z"/></svg>';
document.body.append(layer);
const cards = layer.querySelector('#cards'), cap = layer.querySelector('#cap'), ptr = layer.querySelector('#ptr');

const all = { ...cast, ...aiCast };
const caseOf = (id) => CASES.find((c) => c.id === id);
const stepOf = (id, t) => { let r; walkSteps(caseOf(id).steps, (s) => { if (s.t === t) r ??= s; }); return r; };
const quiet = (p) => { Promise.resolve(p).catch(() => {}); };
const list = [];
const at = (s, f) => list.push([s, f]);

const say = (who, text, pose, spot) => { view.advanceHandler?.(); quiet(view.say(who, text, pose, spot)); };
/** The caption: a slanted strip. Words between * are gold. */
const caption = (text, cls = '') => { cap.innerHTML = text ? `<div class="fstrip ${cls}"><span>${text.replace(/\*(.+?)\*/g, '<b>$1</b>')}</span></div>` : ''; };
const card = (html, cls = '') => { cards.innerHTML = html ? `<div class="fcard ${cls}">${html}</div>` : ''; };
const mode = (m) => { document.body.dataset.film = m; };
/** Nothing said, nobody's name: the text box as it is before a line. */
const hush = () => { view.text.textContent = ''; view.setName(null); };
/** Ends whatever the last shot left waiting, so it cannot step into the next one. */
const cut = () => { for (const stop of [...view.waits]) stop(); view.waits.clear(); view.shoutEl.classList.remove('show'); view.speedlines.classList.remove('show'); document.querySelector('#stage > .cutin')?.remove(); };
/** A hard cut: the game's change of shot is left out where the film comes from a card and not from the shot before it. */
const hard = () => { document.querySelectorAll('.old-shot').forEach((n) => n.remove()); document.querySelector('#scene').classList.remove('fade', 'pan-l', 'pan-r'); };
const clearPuzzle = () => { document.getElementById('puzzle')?.remove(); document.querySelector('#scene').classList.remove('puzzling'); document.querySelector('#box').hidden = false; };
const point = (sel, ms = 500, dx = 0.5, dy = 0.5) => {
  const e = typeof sel === 'string' ? document.querySelector(sel) : sel;
  if (!e) return console.error(`film: nothing to point at: ${sel}`);
  const r = e.getBoundingClientRect();
  ptr.style.transition = `transform ${ms}ms cubic-bezier(.3,.1,.2,1), opacity .15s`;
  ptr.style.opacity = 1;
  ptr.style.transform = `translate(${r.left + r.width * dx}px, ${r.top + r.height * dy}px)`;
};
const click = (sel) => {
  const e = typeof sel === 'string' ? document.querySelector(sel) : sel;
  if (!e) return console.error(`film: nothing to click: ${sel}`);
  ptr.classList.remove('tap'); void ptr.getBoundingClientRect(); ptr.classList.add('tap');
  e.click();
};
const hidePtr = () => { ptr.style.opacity = 0; };
const btn = (root, text) => [...document.querySelectorAll(`${root} button`)].find((b) => b.textContent.includes(text));
const face = (id, pose) => spriteArt(id, pose)?.still;

// ---- 0: Monday, 9:02 AM
at(0, () => mode('slack'));
at(0.4, () => quiet(view.slack(all.skyler, 'why is this number down', 'exec-channel')));
at(2.5, () => { view.advanceHandler?.(); quiet(view.slack(all.brad, 'Great question. I have a slide. The slide says it is Priya.', 'exec-channel')); });
at(5.0, () => quiet(view.react(['👀', '😬', '👀', '🦆'], ['brad', 'priya', 'sam', '?'])));

// ---- 7: the problem
const drop = '<svg class="fall" viewBox="0 0 1280 720"><path pathLength="1" d="M-20 250 L170 235 L330 262 L500 228 L640 250 L760 520 L900 560 L1060 548 L1300 640"/></svg>';
at(7, () => { view.advanceHandler?.(); card(`${drop}<p>Every time a <b>number</b> moves,</p>`, 'navy'); });
at(9, () => { mode('scene'); card(''); view.setRoom(null); view.show(all.brad, 'point', 'prosecution'); hard(); caption('somebody gets *blamed.*', 'big'); play('press'); });
at(11, () => { view.show(all.priya, 'shock', 'defense'); caption('The loser drinks from the *Shame Mug.*', 'big'); });
at(11.1, () => quiet(view.slam({ id: 'mug', name: 'The Shame Mug', icon: '☕' }, true)));
at(13, () => { view.show(all.ada, 'think', 'finance'); caption('Unless somebody checks the *data.*', 'big'); });
at(15.2, () => view.show(all.ada, 'smug', 'finance'));

// ---- 16: Ada
at(16, () => { caption(''); card(`<img class="hero" src="${face('ada', 'point')}"><p class="l1">You are <b>Ada Query,</b></p>`, 'red'); play('slam'); });
at(17.5, () => { cards.querySelector('.fcard').insertAdjacentHTML('beforeend', '<p class="l2">analyst at law.</p>'); play('gavel'); });

// ---- 20: a cross-examination, start to finish
const c1 = caseOf('vanishing-signups');
const cross1 = c1.steps.find((s) => s.t === 'cross');
at(19, () => { card(''); mode('cards'); view.show(all.brad, 'smug', 'witness'); hard(); quiet(view.caseCard({ id: c1.id, label: 'Series A · Case 1', title: c1.title, tagline: c1.tagline })); });
at(20.25, () => { mode('scene'); document.querySelector('#app > .case-card')?.click(); });
at(20.5, () => { quiet(view.banner('Cross-Examination', cross1.title)); });
at(22, () => {
  mode('framed'); caption('Cross-examine the *witness*');
  view.resetEvidence(c1.startingEvidence);
  view.setEvidence(c1.startingEvidence.map((id) => c1.evidence[id]));
  quiet(view.statement(all.brad, cross1.statements[2].text, 2, 4, new Set([0, 1])));
});
at(23.9, () => point('#cross-controls .present', 600));
at(24.7, () => click('#cross-controls .present'));
at(25, () => caption('Find the evidence that *breaks* it'));
at(25.1, () => point('#modal li[data-id=billing] button', 600));
at(25.7, () => click('#modal li[data-id=billing] button'));
at(26.1, () => point('#modal .present-btn', 600));
at(26.9, () => { click('#modal .present-btn'); hidePtr(); });
at(27, () => { mode('scene'); caption(''); quiet(view.slam(c1.evidence.billing, true)); quiet(view.tension(all.brad)); });
at(28, () => quiet(view.shout(all.ada, 'OBJECTION!', 'defense')));
at(29.7, () => quiet(view.breakdown(all.brad, cross1.statements[2].text)));
// His own recording of the line. It runs on over the next shot, which is the chart.
const FLAT = 'Flat?! But my chart... my beautiful chart goes DOWN!';
at(31, () => { mode('full'); store.setSettings({ textSpeed: 'normal' }); say(all.brad, FLAT, 'shock', 'witness'); });
at(31.5, () => store.setSettings({ textSpeed: 'fast' }));

// ---- 34: the puzzles
const c3 = caseOf('winning-test');
const dash3 = Object.values(c3.evidence).find((e) => e.chart?.controls.some((c) => c.id === 'metric'));
at(34, () => { mode('framed'); caption('Re-cut the *chart*'); view.resetEvidence(Object.keys(c3.evidence)); view.setEvidence([dash3, ...Object.values(c3.evidence).filter((e) => e !== dash3).slice(0, 3)]); view.openDrive(); });
at(34.3, () => point(btn('#modal .recut', 'Visits'), 500));
at(35, () => click(btn('#modal .recut', 'Visits')));
at(35.4, () => point(btn('#modal .recut', 'Device'), 500));
at(36.1, () => click(btn('#modal .recut', 'Device')));
at(37.5, () => { hidePtr(); view.advanceHandler?.(); hush(); });

const crime = stepOf('winning-test', 'chartcrime');
at(38, () => { view.closeDrive(); view.show(all.brad, 'smug', 'prosecution'); caption('Catch the *chart crime*'); quiet(view.chartCrime({ who: all.brad, prompt: crime.prompt, slide: crime.slide, spot: 'prosecution' })); });
at(38.4, () => point('#puzzle .part[data-part=yaxis]', 600));
at(39.2, () => click('#puzzle .part[data-part=yaxis]'));
at(39.6, () => point('#puzzle .go', 500));
at(40.3, () => { click('#puzzle .go'); hidePtr(); });
at(40.4, () => { mode('scene'); caption(''); quiet(view.shout(all.ada, 'CHART CRIME!', 'defense')); });
at(41.5, () => { cut(); mode('framed'); caption('Catch the *chart crime*'); quiet(view.slideReveal(crime.crime, crime.fixed, crime.fixedNote, true)); });

const jo = stepOf('direct-traffic', 'journey');
at(43, () => { clearPuzzle(); view.setRoom('warroom'); caption('Follow the *customer*'); quiet(view.journey({ asker: cCast.elliot, teller: null, prompt: jo.prompt, title: jo.title, touches: jo.touches, models: journeyTabs(jo), expect: jo.expect, spot: 'defense' })); });
at(43.4, () => point(btn('#puzzle', 'First touch'), 450));
at(44, () => click(btn('#puzzle', 'First touch')));
at(44.3, () => point(btn('#puzzle', 'Linear'), 350));
at(44.8, () => click(btn('#puzzle', 'Linear')));
at(45.1, () => point('#puzzle .tcard[data-i="2"]', 500));
at(45.8, () => click('#puzzle .tcard[data-i="2"]'));
at(46.5, hidePtr);

const tr = stepOf('overnight-insights', 'triage');
const slide = (n) => { const d = document.querySelector('#puzzle .day'); if (!d) return; d.value = n; d.dispatchEvent(new Event('input', { bubbles: true })); point(d, 80, 0.012 + 0.976 * (n / tr.days.length), 0.6); };
at(47, () => { clearPuzzle(); view.setRoom('agentfloor'); caption('Kill the *bad findings*'); quiet(view.triage({ asker: dCast.skyler, prompt: tr.prompt, days: tr.days, holds: tr.holds, insights: tr.insights, spot: 'judge', tried: [], last: null, marked: [] })); });
at(47.3, () => point('#puzzle .day', 350, 0.012, 0.6));
for (let n = 1; n <= 14; n++) at(47.7 + n * 0.055, () => slide(n)); // day 14: one Kevin
for (let n = 15; n <= 20; n++) at(48.9 + (n - 14) * 0.07, () => slide(n)); // day 20: one Tuesday
at(49.7, () => point('#puzzle .sort button[data-i="0"][data-keep="0"]', 350));
at(50.15, () => click('#puzzle .sort button[data-i="0"][data-keep="0"]'));
at(50.6, hidePtr);

// ---- 51: six seasons
const LINES = { A: 'Colleagues blame colleagues.', AI: 'The AI takes the stand.', B: 'The investors audit every number.', X: 'Potluckr, 2013 to 2014.', C: 'Everyone blames attribution.', D: 'The agents know everything. Nobody told them.' };
['A', 'AI', 'B', 'X', 'C', 'D'].forEach((s, i) => at(51 + i, () => {
  if (!i) { clearPuzzle(); mode('cards'); }
  document.querySelector('#app > .season-card:not(.out)')?.click();
  quiet(view.seasonCard(s, SEASONS[s], LINES[s]));
  if (i === 0) caption('*Six* seasons', 'low');
  if (i === 3) caption('*36* cases', 'low');
}));

// ---- 57: everybody shouts
const shoutIn = (t, room, who, spot, text) => at(t, () => { cut(); mode('scene'); caption(''); document.querySelectorAll('#app > .season-card').forEach((n) => n.remove()); view.setRoom(room); view.show(who, 'point', spot); if (t === 57) hard(); quiet(view.shout(who, text, spot)); });
shoutIn(57, 'warroom', cCast.ada, 'defense', 'SHOW THE QUERY!');
shoutIn(58.5, 'potluckr', all.hunter14 ?? caseOf('number-only-up').cast.hunter14 ?? caseOf('number-only-up').cast.hunter, 'defense', 'I CALL THE DUCK!');
shoutIn(59.5, 'dataroom', all.bea ?? caseOf('pipeline-almost').cast.bea, 'prosecution', 'CONTRADICTION!');

// ---- 61: the promise
const WALL = [['priya', 'sweat'], ['dana', 'sweat'], ['mateo', 'sweat'], ['sade', 'sweat'], ['remi', 'sweat'], ['wren', 'sweat'], ['elliot', 'sweat'], ['ada', 'smug']];
at(61, () => { cut(); card(`<div class="fwall">${WALL.map(([id, p]) => `<div class="mug"><img src="${face(id, p)}"><i>Not guilty</i></div>`).join('')}</div>`, 'navy'); caption('The culprit is never a *person*', 'mid'); });
WALL.forEach((_, i) => at(61.25 + i * 0.25, () => { cards.querySelectorAll('.mug')[i].classList.add('on'); play('stamp'); }));

// ---- 64: a word from Hunch
at(64, () => { card(''); caption(''); mode('full'); view.setRoom(null); view.setSpot('defense'); view.show(all.hunch, 'happy', 'defense'); hard(); setAmbience('hum'); view.setName(all.hunch); view.text.textContent = ''; });
at(64.5, () => say(all.hunch, 'My analysis suggests the answer is Tuesday.', 'happy', 'defense'));
at(66.2, () => { view.show(all.hunch, 'think', 'defense'); play('tick'); });
[...' Or possibly a duck.'].forEach((c, i) => at(66.3 + i * 0.03, () => { view.text.append(c); }));
at(67.2, () => { play('squeak'); card(`<img class="duck" src="${face('duck', 'normal')}">`, 'clear'); });

// ---- 68: the name of the thing
at(68, () => {
  setAmbience(null); card(''); mode('title'); play('slam');
  quiet(view.title({ key: 'B', cast: [{ who: all.ada, pose: 'point' }, { who: all.brad, pose: 'shock' }, { who: all.skyler, pose: 'smug' }, { who: all.hunch, pose: 'happy' }], backdrop: 'judge' }, false, SEASONS.A, '', [SEASONS.A]));
  document.querySelector('.title-screen .season').textContent = '36 cases · Six seasons · One cursed mug';
  document.querySelector('.title-screen .tagline').textContent = 'Play free in your browser';
  document.querySelector('.title-screen .menu').innerHTML = '<p class="url">brian-a-au.github.io/<wbr>ada-query-analyst-at-law</p>';
});
at(69, () => play('gavel'));

// ---------------------------------------------------------------- for render.mjs
const SHOUTED = [cryFor('brad'), spokenKey('brad', FLAT), 'ada/objection', 'ada/chart-crime', 'ada/show-the-query', 'hunter14/i-call-the-duck', 'bea/contradiction'];
/** Every picture decoded and every clip loaded, so no frame waits for one. */
async function ready() {
  unlockAudio();
  preloadVoices(SHOUTED);
  const urls = new Set();
  const add = (u) => u && urls.add(u);
  for (const id of ['ada', 'ada_c', 'brad', 'priya', 'skyler', 'skyler_c', 'hunch', 'elliot', 'elliot_c', 'dana', 'mateo', 'sade', 'remi', 'wren', 'hunter14', 'bea', 'duck'])
    for (const p of ['normal', 'sweat', 'shock', 'smug', 'happy', 'think', 'point', 'broken']) { const a = spriteArt(id, p); add(a?.still); add(a?.talk); }
  for (const n of [...artIn('bg')]) if (/^(card_|judge|defense|witness|prosecution|analyst|overview|warroom_|potluckr_|dataroom|agentfloor_)/.test(n)) add(backgroundArt(n));
  for (const n of artIn('desk')) add(deskArt(n));
  add(coverArt(c1.id));
  for (const id of ['ada', 'ada_c', 'bea', 'hunter14']) for (const g of GESTURES[id] ?? []) for (const u of gestureArt(id, g.name, g.ms.length)) { add(u); view.framesIn.add(u); }
  for (const c of [c1, c3]) for (const e of Object.values(c.evidence)) add(propArt(e.pic ?? e.id));
  const keep = (window.__keep = []);
  await Promise.all([...urls].filter((u) => /\//.test(u)).map(async (u) => { const i = new Image(); i.src = u; await i.decode().catch(() => {}); keep.push(i); }));
  await Promise.all(['400 40px Bangers', '600 20px Nunito', '800 20px Nunito'].map((f) => document.fonts.load(f)));
}
window.__film = { LENGTH, ready, start: () => { for (const [s, f] of list) setTimeout(f, Math.round(s * 1000)); } };
