# Ada Query: Analyst at Law

[![Ada Query: Analyst at Law](public/og.jpg)](public/og.jpg)

<p align="center">
  <a href="https://brian-a-au.github.io/ada-query-analyst-at-law/"><img src="docs/play-here.svg" alt="Play here" width="300"></a>
</p>

<p align="center">
  <a href="https://github.com/brian-a-au/ada-query-analyst-at-law/actions/workflows/ci.yml"><img src="https://github.com/brian-a-au/ada-query-analyst-at-law/actions/workflows/ci.yml/badge.svg?branch=main" alt="CI status"></a>
  <a href="https://github.com/brian-a-au/ada-query-analyst-at-law/releases/latest"><img src="docs/release.svg" alt="Latest release"></a>
  <a href="LICENSE"><img src="https://img.shields.io/badge/license-Apache--2.0-blue" alt="License: Apache 2.0"></a>
</p>

A courtroom comedy game about data, product management, and blame. Thirty-six cases, six seasons, one cursed mug.

You are Ada Query, the only data analyst at a SaaS startup. Every time a number moves, somebody gets blamed at the lunch-hour QBR Tribunal, and the loser drinks from the Shame Mug for a quarter. Your job is to prove that the culprit is never a person. It is a renamed event, a timezone, a coupon nobody switched off. It runs in the browser, on desktop or phone, with nothing to install.

## How it plays

Every case is a trial. A witness testifies, then you cross-examine them one statement at a time. One statement is contradicted by something in your Evidence Drive: find it, present it, and shout.

<a href="https://brian-a-au.github.io/ada-query-analyst-at-law/trailer.html"><img src="docs/img/trailer.webp" width="100%" alt="A silent preview of the trailer: Brad blames somebody, a case opens on its title card, Ada shouts OBJECTION! and Brad's statement cracks in two, a chart crime is caught, bad findings fall over, and everybody is stamped Not guilty"></a>

**[▶ Watch the trailer with sound](https://brian-a-au.github.io/ada-query-analyst-at-law/trailer.html)** (1 minute 13 seconds)

- **Cross-examine.** Press a statement for details, or present the evidence that breaks it.
- **Re-cut the evidence.** Charts and tables have controls. Find the view that proves your point.
- **Catch the chart crime.** Tap the part of a rival's slide that misleads.
- **Object!** Every catch gets its own callout, and most of them are voiced.
- **Follow the customer.** In Series C, strike the step that should not get the credit.
- **Sort the findings.** In Series D, take a day away and see which ones fall over.

**New here?** Case 1 is the tutorial. It walks you through every move and opens with a practice round where wrong answers cost nothing. [Start playing](https://brian-a-au.github.io/ada-query-analyst-at-law/).

### Your moves

- **Press** a statement to make the witness explain it. Pressing is free, and it sometimes turns up new evidence.
- **Watch** a statement in slow motion to catch a nervous tell.
- **Present** the evidence that proves a statement wrong. A wrong pick costs Credibility, and you have five bars.
- **Re-cut** a chart or a table, then present that exact view. Trying views is free.
- **Define** an underlined word, from Series AI on. The witness has to say what they mean by it, and sometimes the definition is the proof.
- **Ask Hunch,** the office AI assistant, for a hint. Hunch gets more useful each time you ask. Slightly.

Later cases add more to do. You reconcile two documents that should agree, join two tables, decline the calendar blocks of a witness who is suddenly very busy, check a vote count, search rooms for leads, and make an accusation with one card each for Who, Where and With. In Series C you follow one customer's path to a sale and strike the step that should not count. In Series D you sort an AI's findings into the ones to keep and the ones to throw away, and you write a goal that an AI agent cannot misread. Every season finale ends on a chain of Five Whys, down to the root cause.

### Between cases

Close a case and you get a grade for the Credibility you kept, from "Vibes-based" to "Statistically significant", and a new entry in the Data Dictionary. At some verdicts you choose which action item to ship, and later cases remember what you chose. The title screen also keeps an Org Chart of everyone you have met, Hunch's confident and mostly wrong memory of you, and endorsements from your colleagues.

Progress saves as you go, in your browser, with no account. [Saved games](docs/SAVED-GAMES.md) says how that works and when your progress does not carry over.

The case list and the menu have two difficulties. **Senior analyst** gives you three bars of Credibility instead of five, makes each hint cost a bar, and adds two items to the Evidence Drive that prove nothing. You can choose it from the first case.

Once Series A is closed, the case list also has **the Monday Slide Review**. It is ten slides at a time, and some of them are honest. Tap the part that misleads, or say that the slide is fine. There is a new deck every day.

### After the story

The main story is Series A, Series AI, Series B and Pre-Seed. Close its 24 cases to unlock three things.

- **Series C** has eight more cases, about who gets the credit for a sale.
- **Series D** has four more cases, about what AI agents were never told. You can play Series C and Series D in either order.
- **New Game+, "The Case Studies",** is a harder second run with three bars of Credibility, metered hints and a new lie in every testimony. A case study for Series C or Series D opens when you close its case.

There are a few easter eggs. The people on the title screen do not like being poked.

## The cases

Six seasons, thirty-six cases. Open a season to see its cases and what each one teaches. The answers are spoilers, so each stays behind its own Reveal arrow.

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

<details>
<summary><b>Series C: The Model Did Nothing Wrong</b> · 8 cases<br>Everyone blames attribution. The model is innocent. Unlocks when the main story is closed.</summary>

It is 2028, and Growth has a War Room. Eight cases about which channel gets the credit for a sale. The defendant is the attribution model, a monitor with a name badge. Hunter is back as a consultant.

| Case | What actually happened | Teaches |
| --- | --- | --- |
| 1. The Direct Traffic Boom | <details><summary>Reveal</summary>A redirect dropped the campaign tags, so paid signups were counted as direct</details> | Direct traffic |
| 2. The Monday Dip | <details><summary>Reveal</summary>Sunday's data was still arriving when the Monday dashboard was read</details> | Data completeness |
| 3. "How Did You Hear About Us?" | <details><summary>Reveal</summary>The signup form came with an answer already chosen</details> | Default bias |
| 4. The Email That Closed Every Deal | <details><summary>Reveal</summary>A security scanner clicked every link in every email</details> | Bot clicks |
| 5. The Backfill That Ran Twice | <details><summary>Reveal</summary>The scheduler retried a job that only adds rows, so every row was there twice</details> | Idempotent jobs |
| 6. The 180% Agency Deck | <details><summary>Reveal</summary>Four ad platforms each claimed the same sales, and the deck added them up</details> | De-duplication |
| 7. The Holdout That Stopped Early | <details><summary>Reveal</summary>The test was called on day 9 of 42, after somebody had checked it every morning</details> | Peeking |
| 8. Hunch Attribution™ | <details><summary>Reveal</summary>Only paying customers could see the button, so everyone who used it was already a customer</details> | Selection bias |

</details>

<details>
<summary><b>Series D: Contempt of Context</b> · 4 cases<br>The agents know everything. Nobody told them. Unlocks when the main story is closed.</summary>

It is 2029. The company has put away the data team's definitions, notes and tables, and AI agents answer every question. They are quick, polite and sure. What they are missing is something that a person knew and nobody passed on.

| Case | What actually happened | Teaches |
| --- | --- | --- |
| I. The 14,000 Reports | <details><summary>Reveal</summary>One report read a file that everyone knew to ignore, and two used half of the definition</details> | Context |
| II. The Overnight Insights | <details><summary>Reveal</summary>The agents read the customer table while it was being emptied and filled again</details> | Consistent reads |
| III. The Six-Month Free Trial | <details><summary>Reveal</summary>The agent's goal was more signups, and nobody had written down a limit</details> | Guardrails |
| IV. The Analyst After | <details><summary>Reveal</summary>Six memos agreed because they were all copied from one source</details> | Independent sources |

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
| Auto-play lines, on or off | Menu, or the AUTO tag to stop | A |
| Dialogue log | Log | L |
| Menu, or close a panel | Menu | Esc |

A closed case opens on its case file, where you can play it again or go straight to one of its parts.

Settings on the title screen can save the whole game on your device, about 100 MB, so you can play without a connection. You can also install the game like an app. In Chrome and Edge there is a button for it in Settings, and on an iPhone or iPad you use Add to Home Screen in the Share menu.

Text speed, auto-play, dialogue size, and screen shake (which also covers vibration on phones) are in the menu, along with Return to Title Screen. Cases unlock one at a time; Settings has an "All unlocked" switch for demos and replays, and it also shows Series C and Series D on every menu.

[Accessibility](docs/ACCESSIBILITY.md) lists what the game does for keyboard and screen reader players. It also has a screen reader walk-through to run by hand, and the accessibility statement, which says what was tested, what is known not to work, and how to report a problem.

## Running it

You need Node.js 26 or newer.

```
npm install            # once
npm run dev            # play locally at the address it prints
npm run build          # type-check and build to dist/
npm test               # unit tests, the case validator and an auto-player for every case
npm run play:browser   # plays whole cases in a headless browser
```

`npm run play:browser` needs Chromium for Playwright. Install it once with `npx playwright install chromium`. Add `-- --webkit` or `-- --firefox` to play in another browser, after you install that one the same way, and `-- --wide` for a large window.

The live site updates when a release is made. Pushing a tag such as `v1.0.0` runs `.github/workflows/release.yml`. It builds the game, creates a GitHub Release with the notes from [CHANGELOG.md](CHANGELOG.md) and a zip of the build, and publishes the build to GitHub Pages.

## How it is built

TypeScript and Vite, with no game engine. A visual novel is mostly text, timing and state, so the DOM does the job. Cases are plain data: to write one, copy `src/data/cases/case1.ts`, change the script and add it to `src/data/cases/index.ts`.

```
src/
  main.ts               the start: a new player's title screen, then the rest of the game behind it
  app.ts                title, case select and the case loop
  engine/types.ts       the script format: steps, statements, evidence, charts, cases
  engine/game.ts        runs a case: camera, credibility, checkpoints
  engine/parts.ts       the parts of a closed case, and a saved game at the start of each
  engine/save.ts        autosave, settings, best grades (localStorage)
  ui/view.ts            everything on screen: dialogue, shouts, Evidence Drive, menus
  ui/delivery.ts        where a speaker pauses, and which words are shouted
  ui/chart.ts           the re-cuttable charts and tables
  ui/art.ts             loads generated art, falls back to drawings in code
  data/cast.ts          the recurring cast
  data/cases/           one file per case
  data/review.ts        the slides of the Monday Slide Review
  data/dictionary.ts    Data Dictionary entries and verdict grades
  data/org.ts           the Org Chart: everyone, by team, with their outfits
  assets/art/           generated sprites, backgrounds and desks
tests/                  unit tests, the case validator and the auto-player
tools/art/              the art pipeline
tools/audio/            the pipeline for the music, the callouts, the spoken reactions and the spoken lines
tools/play/             the browser smoke test, and the test for playing without a connection
tools/offline/          the service worker, and the build step that lists its files
taste/ada-query/        the look of the game on one page: colours, fonts and interface pieces
docs/design.md          game design, review notes and ideas
docs/ACCESSIBILITY.md   what the game does for keyboard and screen reader players
docs/SAVED-GAMES.md     how progress is saved, and when it does not carry over
docs/PLAYTEST.md        how to watch a new player, with a note sheet
CHANGELOG.md            what changed in each release
```

### Tools

- **Art:** character sprites, backgrounds and desks are generated with Google's Gemini image API by `tools/art/gen.mjs`, which also cuts out the backgrounds and packs everything into `src/assets/art/`. Every pose is an edit of one approved reference, so faces stay consistent. See [`tools/art/README.md`](tools/art/README.md).
- **Sound:** almost every effect is synthesised in the browser with Web Audio (`src/ui/audio.ts`). The music, the voiced callouts ("Objection!", "Hold it!" and the rest), the short spoken reactions and the lines that are spoken in full (each season's opening, the moment a lie breaks and the verdict) are recorded files in `src/assets/audio/`, made with `npm run music:make` and `npm run voice:make`. See [`tools/audio/README.md`](tools/audio/README.md).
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
