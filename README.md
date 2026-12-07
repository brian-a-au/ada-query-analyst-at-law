# Ada Query: Analyst at Law

[![Ada Query: Analyst at Law](public/og.jpg)](public/og.jpg)

<p align="center">
  <a href="https://brian-a-au.github.io/ada-query-analyst-at-law/"><img src="docs/play-here.svg" alt="Play here" width="300"></a>
</p>

<p align="center">
  <a href="https://github.com/brian-a-au/ada-query-analyst-at-law/actions/workflows/ci.yml"><img src="https://github.com/brian-a-au/ada-query-analyst-at-law/actions/workflows/ci.yml/badge.svg?branch=main" alt="CI status"></a>
  <a href="https://github.com/brian-a-au/ada-query-analyst-at-law/releases/latest"><img src="https://img.shields.io/github/v/release/brian-a-au/ada-query-analyst-at-law" alt="Latest release"></a>
  <a href="LICENSE"><img src="https://img.shields.io/badge/license-Apache--2.0-blue" alt="License: Apache 2.0"></a>
</p>

A courtroom comedy game about data, product management, and blame. Twenty-four cases, four seasons, one cursed mug.

You are Ada Query, the only data analyst at a SaaS startup. Every time a number moves, somebody gets blamed at the lunch-hour QBR Tribunal, and the loser drinks from the Shame Mug for a quarter. Your job is to prove that the culprit is never a person. It is a renamed event, a timezone, a coupon nobody switched off. It runs in the browser, on desktop or phone, with nothing to install.

## How it plays

Every case is a trial. A witness testifies, then you cross-examine them one statement at a time. One statement is contradicted by something in your Evidence Drive: find it, present it, and shout.

<table>
  <tr>
    <td width="50%"><img src="docs/img/cross-examine.jpg" alt="Brad testifies; one of his statements is highlighted, with the Press, Watch, Present and Ask Hunch buttons below"></td>
    <td width="50%"><img src="docs/img/recut.jpg" alt="The Evidence Drive, with a checkout dashboard re-cut to show visits instead of conversion"></td>
  </tr>
  <tr>
    <td><b>Cross-examine.</b> Press a statement for details, or present the evidence that breaks it.</td>
    <td><b>Re-cut the evidence.</b> Charts and tables have controls. Find the view that proves your point.</td>
  </tr>
  <tr>
    <td><img src="docs/img/chart-crime.jpg" alt="A Chart Crime: Brad's slide with a y-axis that starts at 2.9%, selected as the misleading part"></td>
    <td><img src="docs/img/objection.jpg" alt="A comic-book shout bubble reading PULL UP THE TRAFFIC!"></td>
  </tr>
  <tr>
    <td><b>Catch the chart crime.</b> Tap the part of a rival's slide that misleads.</td>
    <td><b>Object!</b> Every catch gets its own callout, and most of them are voiced.</td>
  </tr>
</table>

**New here?** Case 1 is the tutorial. It walks you through every move and opens with a practice round where wrong answers cost nothing. [Start playing](https://brian-a-au.github.io/ada-query-analyst-at-law/).

### In the witness box

- **Press** a statement to make the witness explain it. Pressing is free, and it sometimes turns up new evidence or new testimony.
- **Watch** a statement in slow motion. Some witnesses have a tell: a nervous habit on the one word they have not checked.
- **Present** the evidence that proves a statement wrong. A wrong pick costs Credibility, and you have five bars.
- **Define** a word. From Series AI on, some statements have a dotted underline under a load-bearing word: tap it and the witness has to say what they mean by it. Most answers are jokes, and the Data Dictionary keeps every one you hear on its Overheard page. Some go into your Evidence Drive, and are all the proof you need. Sometimes two witnesses define the same word differently, and one definition breaks the other.
- **Take the stand.** Once, the questions are for you. Answer under oath without contradicting what you have already said, or the evidence.

### Working the evidence

- **The Evidence Drive** holds every document, screenshot, chart and dashboard you have found, plus a People tab with a profile of everyone in the case.
- **Re-cut the chart.** Change what a chart counts or how it splits, then present that exact view. Trying views is free.
- **Watch for refreshes.** Live dashboards update mid-trial. Your old copy is replaced, and the new one usually says more than anyone intended.
- **Reconcile** two documents that should agree: tap the number in each that does not match.
- **Join** two tables: tap the column to match on in each, and the joined rows appear at once. Pick a key that is not unique and rows come out twice.
- **Read the pre-read.** Series B cases open with an optional pre-read. Nobody reads it. Reading it is an extra, and once in a while the answer is in it.
- **Count the vote.** At Potluckr's 2013 murder mystery party the guests vote on a TV after every act. Check the bars against the log of who voted: let a fair count stand, or object to the number that is wrong.
- **Make the accusation.** One card from each column, Who, Where and With, like the board game. A wrong guess tells you how many cards were right, not which ones. The culprit is never a person.
- **Look around.** Some cases send you investigating: walk between rooms, examine what is there and ask people questions until every lead is settled.

### When witnesses dig in

- **Decline the meetings.** A witness with something to hide gets very busy. Each "Busy" block on their calendar is an excuse, and the right evidence declines it.
- **Five Whys.** Each season's finale ends with a chain of five questions, each answered with one piece of evidence, down to the root cause.

### When you are stuck

- **Ask Hunch,** the office AI assistant, for a hint. Hunch gets more useful each time you ask. Slightly.
- **No wasted turns.** Evidence you have already tried at a statement is marked, and trying it there again costs nothing.
- **Skip** (⏩ or S) races through lines you have already read and stops at the first new one.

### The room

Every season opens with a title card and has its own music in the cross-examinations, and every room its own light and quiet sound. Everyone gets an introduction card the first time they speak, and every objection flashes the face of whoever shouted it. When a lie breaks, your evidence lands on the desk and the witness falls apart. Hunch is happy to make you some evidence of its own. Check the sources. Ask Hunch to summarize the meeting from the Log, if you would like a summary that is confident and wrong.

### Between cases

Close a case and you get a grade for the Credibility you kept, from "Vibes-based" to "Statistically significant", plus a new entry in the Data Dictionary. At some verdicts you choose which action item to actually ship, and later cases remember what you chose. Everyone you meet joins the Org Chart, along with every outfit they have worn. From Series AI on, Hunch keeps a memory of you, confidently and mostly wrongly, and your colleagues endorse you for skills on a profile page. A closed case's file names the real culprit on a sticky note. A verdict can be shared as a picture. Progress saves as you go.

### After the story

Close all 24 cases to unlock New Game+, "The Case Studies": a harder second run with three bars of Credibility, metered hints, decoys in the drive, a new lie in every first testimony and one extra question per case. Ship every case study and you are invited to the All-Hands. Finishing the story also opens the Gallery: everyone you met, every room and every piece of evidence.

There are a few easter eggs. The laptop battery is one. The browser console is another. The people on the title screen do not like being poked.

## The cases

Four seasons, twenty-four cases. Open a season to see its cases and what each one teaches. The answers are spoilers, so each stays behind its own Reveal arrow.

<details>
<summary><b>Series A: Guilty Until Proven Significant</b> · 8 cases<br>Colleagues blame colleagues. The numbers are innocent.</summary>

You are Ada Query, the analyst everyone calls when a metric moves. Eight cases of a startup looking for someone to blame, from a vanishing signup to a spreadsheet called FINAL_v7.

| Case | What actually happened | Teaches |
| --- | --- | --- |
| 1. The Vanishing Signups | <details><summary>Reveal</summary>A tracking event was renamed in a release</details> | Instrumentation |
| 2. The 9am Midnight | <details><summary>Reveal</summary>The warehouse stores UTC; the deal closed at 8:12 PM Pacific</details> | Timezones |
| 3. The Winning Test | <details><summary>Reveal</summary>A campaign flooded the site with mobile visitors</details> | Simpson's paradox |
| 4. The Beloved Feature | <details><summary>Reveal</summary>The survey only reached customers who stayed</details> | Survivorship bias |
| 5. The NPS of 94 | <details><summary>Reveal</summary>The pop-up only appears after "I love this product"</details> | Sampling bias |
| 6. The Free Trial That Never Ended | <details><summary>Reveal</summary>A 100%-off coupon that never expired</details> | Confounders |
| 7. The Infinite Users | <details><summary>Reveal</summary>40,000 load-test accounts at asdf.com</details> | Test data |
| 8. FINAL_v7_REAL_USE_THIS.xlsx | <details><summary>Reveal</summary>A cell typed over a formula at 11:58 PM</details> | Source of truth |

</details>

<details>
<summary><b>Series AI: Presumed Accurate</b> · 4 cases<br>Hunch is promoted to "AI Analyst". Then it takes the stand.</summary>

The office AI gets a title, a desk and a lot of confidence. Four cases of an assistant that sounds sure, and the habits that catch it.

| Case | What Hunch did | Teaches |
| --- | --- | --- |
| I. The Slop Join | <details><summary>Reveal</summary>Joined customers to invoices `ON vibes`</details> | Governed joins |
| II. The Shifting Metric | <details><summary>Reveal</summary>Redefined "conversion" on every request</details> | A semantic layer |
| III. The Missing 47,999,000 Rows | <details><summary>Reveal</summary>Read 1,000 rows and reported on 48 million</details> | Disclosing truncation |
| IV. The Four Pats | <details><summary>Reveal</summary>Counted one customer as four people</details> | Identity resolution |

</details>

<details>
<summary><b>Series B: Generally Accepted Accusations</b> · 8 cases<br>The investors audit every number. One dollar, from a promise to cash in the bank.</summary>

A week of diligence in the Data Room. Each case follows the same dollar one step further: booked, earned, recurring, from whom, at what cost, at what margin, and when it actually arrives.

| Case | What actually happened | Teaches |
| --- | --- | --- |
| 1. The Pipeline Almost | <details><summary>Reveal</summary>Unsigned "verbal commit" deals were counted as bookings</details> | Pipeline definitions |
| 2. The Revenue That Hadn't Started | <details><summary>Reveal</summary>A model coalesced a missing start date to the signing date</details> | Revenue recognition |
| 3. The Setup-Fee ARR | <details><summary>Reveal</summary>A one-time fee renamed "Success Subscription" was annualized</details> | ARR definitions |
| 4. The Customer Family Tree | <details><summary>Reveal</summary>A merged customer's new ID looked like one new logo and three losses</details> | Account hierarchies |
| 5. The CAC Payback Shortcut | <details><summary>Reveal</summary>Spend was divided by all signups, and the chart title was cut off</details> | Denominators |
| 6. The Gross Margin Glow-Up | <details><summary>Reveal</summary>The cloud bill was tagged "offsite" and filed under Team Offsites</details> | Cost classification |
| 7. The Runway That Looked Longer | <details><summary>Reveal</summary>A three-year cloud prepayment was forecast as monthly</details> | Cash vs. accrual |
| 8. Series_B_FINAL_FINAL.xlsx | <details><summary>Reveal</summary>Euro contracts were converted to dollars twice</details> | Units and currency |

</details>

<details>
<summary><b>Pre-Seed: Beyond a Reasonable Count</b> · 4 cases<br>Potluckr, 2013 to 2014. Unlocks when Series B is closed.</summary>

Four stories told at the Series B closing party. You play a young Hunter at Potluckr, "the social network for office potlucks", and the cases count down to the day the mug arrived.

| Case | What actually happened | Teaches |
| --- | --- | --- |
| −3. The Butler Who Did It | <details><summary>Reveal</summary>The party poll was built for "who brings what", so a changed vote counted twice and framed the new hire</details> | Distinct counts |
| −2. The October Miracle | <details><summary>Reveal</summary>Potlucks triple every October and fall the week after; nobody had drawn last year</details> | Seasonality |
| −1. The Lake Effect | <details><summary>Reveal</summary>Every launch-weekend user was staff at the offsite, and the feature was never switched on for customers</details> | Internal traffic |
| 0. The Number That Only Went Up | <details><summary>Reveal</summary>The wall counter counted everyone who ever signed up, so it could not go down</details> | Vanity metrics |

</details>

## Controls

| Action | Mouse or touch | Keyboard |
| --- | --- | --- |
| Advance dialogue | Click or tap the text box | Space or Enter |
| Next or previous statement | The arrows, or a statement dot | Right, Left |
| Press | Press | P |
| Watch in slow motion | Watch | W |
| Define a word | Tap the underlined word | D |
| Present | Present | E |
| Hint | Ask Hunch | H |
| Evidence Drive | Evidence Drive | E |
| Pick evidence | Tap an item | Up, Down, then Enter |
| Skip lines already read | Skip | S |
| Dialogue log | Log | L |
| Menu, or close a panel | Menu | Esc |

Text speed, text size, and screen shake (which also covers vibration on phones) are in the menu, along with Return to Title Screen. Cases unlock one at a time; Settings has an "All unlocked" switch for demos and replays.

[Accessibility](docs/ACCESSIBILITY.md) lists what the game does for keyboard and screen reader players. It also has a screen reader walk-through to run by hand, and the accessibility statement, which says what was tested, what is known not to work, and how to report a problem.

## Running it

You need Node.js 22 or newer.

```
npm install            # once
npm run dev            # play locally at the address it prints
npm run build          # type-check and build to dist/
npm test               # unit tests, the case validator and an auto-player for every case
npm run play:browser   # plays whole cases in a headless browser
```

`npm run play:browser` needs Chromium for Playwright. Install it once with `npx playwright install chromium`.

The live site updates when a release is made. Pushing a tag such as `v1.0.0` runs `.github/workflows/release.yml`. It builds the game, creates a GitHub Release with the notes from [CHANGELOG.md](CHANGELOG.md) and a zip of the build, and publishes the build to the `gh-pages` branch, which GitHub Pages serves.

## How it is built

TypeScript and Vite, with no game engine. A visual novel is mostly text, timing and state, so the DOM does the job. Cases are plain data: to write one, copy `src/data/cases/case1.ts`, change the script and add it to `src/data/cases/index.ts`.

```
src/
  main.ts               title, case select and the case loop
  engine/types.ts       the script format: steps, statements, evidence, charts, cases
  engine/game.ts        runs a case: camera, credibility, checkpoints
  engine/save.ts        autosave, settings, best grades (localStorage)
  ui/view.ts            everything on screen: dialogue, shouts, Evidence Drive, menus
  ui/chart.ts           the re-cuttable charts and tables
  ui/art.ts             loads generated art, falls back to drawings in code
  data/cast.ts          the recurring cast
  data/cases/           one file per case
  data/dictionary.ts    Data Dictionary entries and verdict grades
  data/org.ts           the Org Chart: everyone, by team, with their outfits
  assets/art/           generated sprites, backgrounds and desks
tests/                  unit tests, the case validator and the auto-player
tools/art/              the art pipeline
tools/audio/            the pipeline for the voiced callouts
tools/play/             the browser smoke test
taste/ada-query/        the look of the game on one page: colours, fonts and interface pieces
docs/design.md          game design, review notes and ideas
docs/ACCESSIBILITY.md   what the game does for keyboard and screen reader players
CHANGELOG.md            what changed in each release
```

### Tools

- **Art:** character sprites, backgrounds and desks are generated with Google's Gemini image API by `tools/art/gen.mjs`, which also cuts out the backgrounds and packs everything into `src/assets/art/`. Every pose is an edit of one approved reference, so faces stay consistent. See [`tools/art/README.md`](tools/art/README.md).
- **Sound:** every effect is synthesised in the browser with Web Audio (`src/ui/audio.ts`). The only audio files are the voiced callouts ("Objection!", "Hold it!" and the rest), one clip per line in `src/assets/audio/voice/`, made with `npm run voice:make`. See [`tools/audio/README.md`](tools/audio/README.md).
- **Fonts:** Bangers and Nunito, bundled through Fontsource.

## Security

The game is a static site. It has no server and no accounts, and your progress stays in your browser. To report a security problem, please use GitHub's private vulnerability reporting and do not open a public issue. [SECURITY.md](SECURITY.md) has the steps and says what to expect.

## Contributing

Bug reports and reports of mistakes in a case are welcome. Pull requests are not accepted. [CONTRIBUTING.md](CONTRIBUTING.md) says why and how to report.

## Credits

- An original game inspired by courtroom adventure games; not affiliated with any game publisher. Every character, drawing and logo here is original.
- The README layout and the idea of sharing a small game this way come from [The Last Lantern](https://github.com/kevintngo/last-lantern). Tooling ideas came from [awesome-gamedev-agent-skills](https://github.com/gamedev-skills/awesome-gamedev-agent-skills).
- All characters and the company "Synergyly" are fictional. Any resemblance to your last QBR is coincidental.

## License

[Apache License 2.0](LICENSE). Copyright 2026 Brian Au; see [NOTICE](NOTICE). The Bangers and Nunito fonts are under the SIL Open Font License, and its text is in [`public/licenses/`](public/licenses/).
