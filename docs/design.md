# Ada Query: Analyst at Law — design

A lighthearted courtroom adventure set at the SaaS startup Synergyly. You play Ada Query, a Data Analyst who defends PMs wrongly blamed for bad metrics at the unofficial QBR Tribunal.

- **Tone:** playful and clever, never mean. Nobody is a villain.
- **Stakes:** the guilty party gets the cursed Shame Mug for a quarter.
- **Culprit:** always a relatable data bug, such as a renamed tracking event, a timezone or a spreadsheet cell.
- **Core idea:** charts can't lie, but people can. Every contradiction is provable from data.

## Core loop

1. **Setup.** A Monday Slack message from the CEO: "why is this number down".
2. **Tribunal.** The rival testifies. Press statements for details; present evidence that contradicts one.
3. **New evidence** unlocks as witnesses crack.
4. **Final present.** Show exactly what broke the metric.
5. **Verdict and the Shame Mug.**

Wrong evidence costs Credibility (5 segments). At zero, the CEO says "Let's circle back" and you're sent to a Sync meeting that could have been an email (game over, retry from the start of the current testimony with full Credibility). Presenting the right chart with the wrong cut is free: Hunch tells you to re-cut it.

## Mechanics

| Mechanic | Status | How it plays |
| --- | --- | --- |
| Cross-examination | Built | Step through statements, press for detail, present a contradiction. |
| Present evidence | Built | Answer a direct "show me" question from the Evidence Drive. |
| Credibility | Built | Wrong evidence drains it; zero restarts the case. |
| Slack gallery | Built | Emoji reactions pop up during big moments. |
| Re-cut the chart | Built | Change a chart's filter, grouping or timezone during testimony to expose the lie. The signature mechanic. |
| Investigation | Built (Case 0, Series B finale) | Walk between rooms, examine pins, talk to people and settle a checklist of leads before the trial. Some actions only appear once an earlier lead is settled. |
| Reconcile | Built (Series A 1, 4 and 8, Series AI III, Series B 3, Case 0) | Two documents side by side; every number is a button. Tap the two that should agree and do not, or the one number that turns up in both. |
| Chart crimes | Built (Series A 2, 3 and 6, Case 0) | The rival shows a slide. Tap the part that misleads: a truncated axis, a cherry-picked window, two metrics on one line. The chart is then redrawn honestly. |
| Customer journey | Built (Series C Cases 1, 4 and 8) | One customer's path as a row of numbered touchpoint cards with their source fields. Tap the card that should not count: a visit that lost its tags, a click no person made, a touch after the sale. A model switcher under the row (first touch, last touch, linear, and extra tabs a case writes out) shows who gets the credit, free, like re-cutting a chart. After the catch the row is shown put right and the credit moves. A row can be one person's telling, in their colours, for the finale's five versions of one sale. |
| Triage | Built (Series D Case II) | Several findings on cards, each with two bars, and one slider that takes a day away. A finding that falls over when one day goes was never a finding. Keep or kill each card, then hand the pile in. Moving the slider is free. |
| Intent | Built (Series D Case III) | A goal with gaps, and three phrases for each gap. Every phrase gets an answer from the agent that will carry the goal out and from the people who have to agree on it, so trying one is free. Handing the goal over is the answer. |
| Sound | Built | Effects are synthesised in the browser: text blips per character, shout stings, evidence chimes, a gong. The music, the callouts and the spoken reactions are recorded files. |
| Action items that carry over | Built (Series A 1 and 2, Series AI I) | At the verdict you ship one of three fixes. A later case remembers: a line changes, or a witness hands over evidence without being pressed. |
| Extras | Built | Tells, optional extra objections and a thorough investigation are counted per case and shown on the verdict and the case list, so there is something to go back for. |
| Calendar blocks | Built (Series A 5, Series B 1, Case 0) | A witness is "Busy" until each meeting is declined with a piece of evidence. |
| Dashboard refresh | Built (Series AI II, Series B 5) | Evidence is replaced by a newer copy mid-trial. |
| The Pivot Table Pivot | Idea | A witness changes a definition mid-trial ("When I said *users*, I meant *accounts*"). |
| The Metric Dictionary | Idea | "Active," "engaged" and "churned" mean different things to each witness. |
| Jargon Bingo | Idea | Press buzzword testimony until it collapses into one honest sentence. |
| Reading the Room | Idea | Handle the CEO's mood, shown by oat milk lattes on their desk. |
| SQL Lockpicking | Idea | Fix a broken query line by line to unlock a clue. |
| "Actually, it's a feature" | Idea | Prove a "feature" is a bug by showing who filed it as one. |
| Screenshot Forensics | Idea | Zoom into a Slack screenshot for a timestamp or a revealing tab. |

## Look and feel

Inspired by courtroom adventure games, all original:

- **Camera cuts** between the defense desk (Ada), prosecution desk (Brad), witness stand, the CEO's bench and a wide shot, with a quick pan between positions.
- **Desk-level portraits** with bold ink outlines and flat cel shading, 7 poses each, blinking eyes and a talking mouth while text types.
- **Gestures** for the lawyers and the judges: Ada slams the desk or swings round to point, Brad throws his arms wide or tugs his collar, Bea snaps her binder shut, and Skyler bangs a gavel. Everybody who argues or presides in a case has at least one of their own.
- **Shouts**: a spiky white bubble, speed lines, a white flash and screen shake, then a cut to the shouter pointing.
- **Text colors**: white for dialogue, green for testimony, blue for inner thoughts in parentheses, orange for direct questions.
- **Cross-Examination banner**: two slanted bars slide in with the testimony title.

## Callouts

"WHICH TIMEZONE?!" · "DEFINE ACTIVE!" · "SAMPLE SIZE?!" · "CORRELATION!" (witness: "...isn't causation, I KNOW") · "PULL UP THE QUERY!" · "THAT'S A VANITY METRIC!" · "WHERE'S THE DENOMINATOR?!" · Rival comeback: "BUT THE DIRECTION IS GOOD!"

## Cast

| Character | Role | Quirk |
| --- | --- | --- |
| Ada Query | Player, Data Analyst | Calm. Believes the data. Tired of being asked for "just a quick number". |
| Skyler Vision | CEO, presiding | Hasn't read the pre-read. Hard stop at 12:30. Asks what everything means for the board. |
| Brad Upward | VP of Growth, rival | Every dip is a "learning", every spike a "win". On losing, retitles his slide "Key Learnings", and the case's own data bug happens to the slide. |
| Priya Backlog | PM, accused in Case 1 | Will do anything to avoid the Shame Mug. Answers under pressure in S.T.A.R. format (Situation, Task, Action, Result) and panics when she has no R. |
| Sam Merge | Senior Engineer | "Works on my machine." Thinks he's on mute. |
| Hunch | Internal AI assistant, sidekick | Confidently hallucinated hints. Right exactly once, at the worst moment. |
| Chip Closer | Sales Lead, accused in Case 2 | "I had a customer who said..." Nobody has met this customer. |
| Dana Kern | Designer, accused in Case 3 | Testifies in Figma comments. Thinks the old button was the color of regret. |
| The Intern | Witness | Created most of the bugs. Secretly the smartest person in the building. |
| The Legacy Dashboard | Witness | A 2017 dashboard the CFO still uses. Speaks in error messages. |
| Sade Okonkwo | Head of Customer Success, accused in Case 4 | Knows every customer by name, and their dog's name. "I have spoken to them. Have you?" |
| Mateo Quispe | UX Researcher, accused in Case 5 | "How might we...?" Cannot answer yes or no. |
| Ingrid Halvorsen | Head of Marketing, accused in Case 6 | Speaks in taglines. Leased a blimp. |
| Odalys Reyes | Controller, prosecutor in Case 7 | "Per my last email." Calculator with paper tape. |
| Tavi Leota | Intern, witness in Case 7 | Did exactly what the ticket said. Read the whole codebase. |
| Elliot Tanaka-Hughes | Analytics Engineer, Ada's ally from Case 6 | Former math teacher. Grades everything in red pen. "Show your work." |
| Hunter Legacy | Finale witness | Left for an alpaca farm. Testifies via a 2024 Loom, so pressing him does nothing. |
| Mika Rollout | Product Marketing Manager, 24, works for Ingrid | Has a launch plan and a persona for everything. Every result is "up to". Ran the chore coat drop. Hosts New Game+. |
| Remi Prior | Data Scientist, 25 | Answers in probabilities. Every notebook is called Untitled. Wrote the A/B readout nobody reads and Hunch's evals. Hosts New Game+. |

## Cases

Series A, "Guilty Until Proven Significant": eight cases, all built. A person is blamed; the culprit is a data bug.

| # | Case | Accused | Real culprit | Concept taught |
| --- | --- | --- | --- | --- |
| 1 | The Vanishing Signups | Priya | A tracking event was renamed in release 4.2 | Instrumentation |
| 2 | The 9am Midnight | Chip | The warehouse stores UTC; the deal closed 8:12 PM Pacific | Timezones |
| 3 | The Winning Test | Dana | A campaign flooded the site with mobile visitors | Simpson's paradox |
| 4 | The Beloved Feature | Sade | The survey only reached customers who stayed | Survivorship bias |
| 5 | The NPS of 94 | Mateo | The pop-up only appears after "I love this product" | Selection bias |
| 6 | The Free Trial That Never Ended | Ingrid | Coupon HUSTLE100: 100% off, forever, never expired | Segmenting by source |
| 7 | The Infinite Users | Brad (Ada defends, Odalys prosecutes) | 40,000 load-test accounts at asdf.com | Test data |
| 8 | FINAL_v7_REAL_USE_THIS.xlsx (finale) | Ada | Cell Q47 typed over at 11:58 PM by Skyler | Source of truth |

The Shame Mug passes along a chain: signup_completed → UTC → the traffic mix (Chip) → the filter status = "active" → the NPS pop-up → HUSTLE100 → asdf@asdf.com (Tavi) → Skyler.

Series AI, "Presumed Accurate": four cases, all built. Hunch is promoted to "AI Analyst" and takes the stand; Hunter gives hints over bad farm wifi; Sterling Vance, the board observer, only asks whether things are AI.

| # | Case | Accused | What Hunch did | Fix taught |
| --- | --- | --- | --- | --- |
| I | The Slop Join | Odalys | Joined customers to invoices ON vibes; revenue per customer "doubled" | Governed joins from a shared data model |
| II | The Shifting Metric | Ada | Redefined "conversion" on every request; its testimony drifts on the stand | A semantic layer: one name, one definition |
| III | The Missing 47,999,000 Rows | Sade | Analyzed the first 1,000 rows of 48 million and never said so | Always say how much you read |
| IV | The Four Pats (finale) | Dana | Counted one customer as four people; is itself one assistant split into four sessions | Identity resolution |

The anonymous 🦆 in every Slack scene turns out to be Hunch. The Shame Mug ends the series in Hunch's one tiny arm.

Engine features these use: per-case hint giver (`sidekick`), per-case camera positions (`spots`), statements spoken by different witnesses (`who`), wording that changes when a statement comes back (`drift`, `notYet`), and tinted copies of a character (`art`, `filter`).

## Evidence ideas

- A Jira ticket titled `fix the thing` with 47 comments and no description
- A Slack message that says "quick question" followed by 900 words
- A dashboard with 14 filters, 13 of which are "All"
- A 38-minute Loom with 2 useful seconds
- A sticky note: `DON'T TOUCH THE CRON JOB`
- A calendar invite: `Sync re: sync`
- A retro board where every card says "communication"

## Running gags

- Every case opens with "why is this number down"
- One 🦆 reaction from someone nobody can identify
- Every witness has "one hard stop at 2pm"
- The Shame Mug moves desks between cases
- Ada's laptop is always at 4% battery
- Each case ends with action items, including "Follow up (nobody)"

## Structure

- **Chapters as sprints**, with credits styled as a sprint retro
- **New Game+: "Series B"**, with more stakeholders and a board observer who only asks about AI
- **Data Dictionary** unlocks a funny glossary entry for each concept used to win

## Review notes (dynamics, cleverness, in-jokes)

What a pass over all 12 cases found, and what changed:

- **The puzzle rhythm was predictable.** Seven Series A cases ran "4 statements, 3 statements, re-cut", and the lie was statement 3 in nine first testimonies. Three second testimonies (Cases 4, 6, 8) now hold the lie back until the statement before it is pressed, so the answer is not on screen at the start.
- **Three press patterns now exist:** press for colour, press to earn evidence (Cases 5, I, III), press to grow the testimony (Cases 4, 6, 8). Hunch or Hunter says so when a witness is holding something back.
- **Winning cleanly had no reward.** The verdict screen grades Credibility left, from "Vibes-based" to "Statistically significant", and the case select screen keeps the best grade.
- **The lesson was only in the dialogue.** Each closed case now defines one term in the Data Dictionary.
- **Patterns broken on purpose:** the lie in a first testimony used to sit at statement 3 in most of Series A and AI. It now opens the testimony (Series A Case 4), sits second with its evidence behind statement 3 (Case 5), or closes it (Case 6, Series AI Case I). Three cases no longer end on a chart re-cut: Series A Case 7 ends by correcting the press release (Reconcile), and Series B Cases 1 and 6 end on a "Source." request from Bea answered by a document.
- **Second testimonies vary too:** the two-statement testimony where pressing statement 1 reveals the lie was used eight times. In Series B Cases 3 and 4 the statement to press is now the second one, and in Case 7 Sam says the lie outright, with no press needed.
- **Still open:** five cases keep the press-statement-1 shape (Series A Cases 4 and 6, Series B Cases 1, 5 and 6); evidence lists are short (5 to 7 items, 2 or 3 decoys); most cases still end on a re-cut.

## Series B: Generally Accepted Accusations

The third season: the company raises its Series B and the lead investor's diligence team audits every number. Sterling Vance presides, Bea Novak prosecutes, Brad is Ada's co-counsel, and Hunch gives hints with sources. The season follows one dollar from a promise to cash.

| # | Case | Accused | What went wrong | Status |
| --- | --- | --- | --- | --- |
| 1 | The Pipeline Almost | Val Cruz | "Verbal Commit" deals counted as closed by a temporary report setting | Built (`b1.ts`) |
| 2 | The Revenue That Hadn't Started | Sade | Future-start contracts in this quarter's revenue | Built |
| 3 | The Setup-Fee ARR | Lena Marchetti | A one-time fee counted as recurring | Built |
| 4 | The Customer Family Tree | Omar Haddad | A parent account's new ID makes a renewal look new | Built |
| 5 | The CAC Payback Shortcut | Priya | Spend divided by all signups, not paying customers | Built |
| 6 | The Gross Margin Glow-Up | Yuki Tanabe | Cloud costs filed outside cost of revenue | Built |
| 7 | The Runway That Looked Longer | Kofi Mensah | An annual prepayment spread monthly in a cash forecast | Built |
| 8 | Series_B_FINAL_FINAL.xlsx | The spreadsheet | EUR values converted twice | Built |

Series B seating is in `B_SPOTS` (exported from `b1.ts`). The `dataroom` spot is an establishing shot; desk shots reuse the courtroom.

## Bonus: Case 0, The Case of the Number That Only Went Up

A flashback that unlocks when the Series B finale is closed (`BONUS_AFTER` in `cases/index.ts`). The bonus season is `X` and stays off the title logo and the case select until then. Built in `case0.ts`.

- **Setting:** Potluckr, 2014. "The social network for office potlucks."
- **You play:** a young Hunter, who explains problems to a rubber duck.
- **Accused:** Skyler, a junior PM whose chart was the first one that went down.
- **Opposite:** Topher Blaze, founder, who does not look at things that go down. Marguerite Okoro, the office manager, runs the all-hands.
- **What went wrong, in three layers:**
  1. The wall counter counts every account ever made, 400,112 deactivated ones included, so it cannot go down (the investigation).
  2. The wall jumped from 131K to 1,110K overnight on March 14, "10x Day". 1,110,400 is the number of rows in the users table that night (Topher's slide, then a Reconcile).
  3. The wall was built to show people who used Potluckr in the last 30 days. On March 14 that query timed out, and a "temporary" fallback that Hunter wrote at 3 AM has shown the row count ever since. So Skyler's chart is not new: it is the wall's real number, rebuilt (the duck's testimony).
- **Lesson:** a number that can only go up cannot warn you. And read the whole query: the first clue is "showing lines 39–40 of 40".
- **Investigation:** four rooms (bullpen, server closet, founder's glass office, kitchen), five leads, 23 things to examine. The database terminal needs the counter lead; Topher needs the terminal lead and hides behind two calendar blocks.
- **Trial:**
  1. Topher's testimony. The wall is true; "so more people use it" is the lie. His tell: he reaches for the gong mallet.
  2. Chart crime: Topher's hockey-stick slide. Tap March 14. Marguerite produces the receipts for 10x Day.
  3. Reconcile (same number): 1,110,400 in the receipt binder and in the accounts table.
  4. "I call the duck!" The duck says "...". Pressing it makes Hunter say his own assumption out loud, which the Counter Query contradicts. The query is then replaced by the whole 40-line file.
  5. Turnabout: Topher blames Hunter; Marguerite rules that nobody broke growth. Re-cut Skyler's chart to show the number the wall was built for.
  6. Five Whys, ending on the swag order form: the mug, before it has a name. Topher hands the mug to Hunter; Skyler claims it.
- **Ending:** the verdict is followed by a sprint-retro credits roll (the hidden ending), and the title logo gains a duck. If the player shipped any action items at earlier verdicts, the retro lists them under "Shipped, for once".
- **What it explains:** the Shame Mug (a novelty mug given for making the number go down, kept on purpose), "why is this number down" (the only question Skyler trusts), Hunter's habit of writing everything down, Val's gong, and Hunch's duck icon.

### Callbacks planted in Case 0

Most sit on optional pins and talk topics, so the main path stays short. Examining all 23 things earns a bonus piece of evidence, the Napkin Dictionary (`thorough` on the `investigate` step).

| Callback | Where in Case 0 | Pays off |
| --- | --- | --- |
| "Property of S.V., 2014" | Skyler writes it under the mug; Sterling Vance asks if it is his | The Shame Mug's detail text in Series A Case 8 |
| Sterling only asks about Big Data | The speakerphone, the email's P.S. | He only asks about AI from Series AI on |
| "Directionally" and "orthogonal" | Topher says both; his book is called *Directionally Correct* | Brad owns a signed copy |
| Asdf.com test accounts | Twelve of them, in the accounts table, made by Hunter | Series A Case 7 |
| P. Smith signed up four times | The accounts table | Series AI Case IV |
| "Whose midnight?" | The job schedule in the server closet | Series A Case 2 |
| users_FINAL.xlsx, pitch_deck_FINAL_v2 | Hunter's desk, Topher's laptop | Series A Case 8, the Series B finale |
| "I had a user who told me..." | Topher, when pressed | Chip's customer nobody has met |
| NPS 100, n = 1, and a blimp | The vision board | Series A Cases 5 and 6 |
| The pre-read nobody read | Skyler's talk topic | Skyler has not read one since |
| Situation, Task, Action, Result | Skyler's talk topic | Priya |
| "Show your work. Mr. T-H." | The kitchen notice board | Elliot, who taught next door |
| Server filed under Furniture; runway in cash | Marguerite | Series B Cases 6 and 7 |
| Alpaca calendar; laptop at 4%; "a quick number" | Kitchen, Hunter's desk, the opening | Hunter's farm, the battery, Ada |
| The gong | Sold when Potluckr winds down | Val: "Liquidation sale. Some potluck startup." (Series B Case 1) |
| Topher reaches for the gong mallet | Watch his second statement | Brad's tie |

Art needed: `hunter14`, `skyler14`, `topher`, `marge`, `duck` (one pose), `brad_navy` and `brad_coat` (Brad in the two Synergyly chore coats: the navy sample in Series B Case 6 and at the closing party, the French workwear blue drop in Series B Case 7; personas edited from Brad's reference) and the four room backgrounds (prompts are in `tools/art/config.mjs`). The investor on speakerphone reuses the `caller` art. Pin positions are percentages of the background picture, so check them against the generated rooms.

## Running gags added with Series AI and B

- Brad is "VP of Growth & AI" from Series AI on. Nothing else changed.
- Hunch was a chatbot, then a copilot, then an agent, then a coworker. Same product.
- "Did anyone test it?" "I asked it if it was right. It said yes." Hunch's instructions (evidence in Series AI Case I) begin "Always sound confident."
- The meeting that was meant to define "conversion" was attended by four AI notetakers and no people (evidence in Series AI Case II).
- Sam vibe-coded the dashboard. "It works on my vibes."
- "Who is the human in the loop?" "Ada."
- $10,000 of tokens for an offsite-planning agent, filed under Team Offsites (Series B Case 6).
- Hunch replies in Slack: every Series AI case opens with Skyler's message, and Hunch answers within the second. Always "Great question!", always something it has already done without being asked (drafted the post, offered a third number, rented the truck), always "Was this helpful? 👍 👎". Nobody answers until the Series AI finale, where Skyler finally gives it a thumbs up. The Case IV reply ("Those are different mes. We have not spoken.") is a fair clue to that case's twist.
- DuckDB: Tavi counts the asdf accounts in DuckDB on a laptop, faster than the dashboard loads, and Brad wonders if a duck database is who keeps reacting in Slack (Series A Case 7). In Series B Case 6 Elliot re-runs the $410,000 cloud ledger in DuckDB in four seconds: "The laptop did not send an invoice."
- "Shift left": Ada means catch it where the data is made (Series A Case 1). Brad moves his chair one seat to the left. Sam points out that the work always lands on him, because he sits on the left. It comes back in Case 7 (a test that ran in production "is as far right as it goes") and in the closing retro.
- The Synergyly chore coat, in two releases. Series B Case 6: the navy sample with the corduroy collar ("one of one"), which Brad wants booked as cost of revenue. Case 7: the drop, four hundred coats in French workwear blue ("the navy one was the beta, this is general availability"), amortized over ten years. Sterling's vest has a four-year schedule and a one-year cliff. At the closing party in Case 0 the navy one is back as "the vintage one".

- Slack openers are threads now: two or three central characters answer the first message, and the reactions land on the last message with names. The duck is anonymous in Series A and Hunch from Series AI on.
- Skyler does not read long messages: in Series AI Case III Hunch sends eleven houses in Columbus and Skyler answers "i ain't reading all that. i'm happy for u tho. or sorry that happened".
- Series AI ends in Slack: Skyler asks whether Hunch is all right under the mug, and Hunch answers "This is fine. ☕" to two fire reactions. Words and emoji only; nothing from the comic is drawn.
- Hunter gave Hunch the first half of his own name (Case 0).
- The triad: "Design, product, engineering. Three people, one Figma file, no customers in the room" (Priya, Series A Case 4).
- Brad is a builder now: he built an app with Hunch over a weekend. It is a to-do list with one item, "build app" (Series AI Case II).
- "Was that through the API, the MCP server or the harness?" "It was a limit of one thousand rows. In all three." Brad has said "harness" in every meeting this month (Series AI Case III).
- Hunch gets computer use: it opens Omar's fourteen tabs, then forty more, accepts every cookie and joins a mailing list for boats (Series B Case 4).
- Product-market fit: Brad claims it from a survey of customers who stayed ("Product-market fit is when they stay, Brad. Ours are leaving", Series A Case 4). Ingrid claims it from free trials ("Free has product-market fit with everyone. Paying is the test", Case 6). Topher in 2014: "Product: yes. Fit: yes. The market is a Q3 problem" (Case 0). Mika's draft case study: "n = 12, all friends".
- The Shame Mug "has survived three reorgs and one dishwasher"; Priya's objection to carrying it is that she is a PM, so people will think she bought it (Series A Case 1).
- Priya's PRD is now a Product Context Spec. Same document; the reader is Hunch, who summarised it as a PRD (Series B Case 5).

## Title screen

The title follows the player. Each stage has its own line-up, built from the sprites the cases use, in front of that season's room:

| Stage | Shown when | Line-up |
| --- | --- | --- |
| Series A | Until Case 8 is closed | Ada, Brad (shocked), Skyler, Hunch |
| Series AI | Series A closed | Ada, Elliot, Sterling, Hunch |
| Series B | Series AI closed | Ada, Brad in the blue chore coat, Bea, Sterling, Hunch |
| Pre-Seed (Case 0), "Beyond a Reasonable Count" | Series B closed | Hunter and Skyler in 2014, Topher, Marguerite, the duck |
| New Game+ | Everything closed | Ada, Mika, Remi, Hunch |

The README cover is a separate, fixed picture and stays as it is.

## Rooms

A case can be held somewhere other than the conference room. Series B plays in the Data Room, Case 0's trial at Potluckr in 2014, and the closing party and the New Game+ opening in the decorated conference room. Each seat can have its own picture of that room (`<set>_<seat>`); until it does, the room's wide shot stands in. Sterling's video call has its own backdrop prompt, and the Shame Mug has a picture in the Evidence Drive once its art is generated.

## New Game+: The Case Studies

Opens on the title screen once all 21 cases are closed, Case 0 included. The round has closed, so the company is telling the story: Mika is turning every case into a customer case study and Remi wants one label per case for a training set. Every case can be replayed in any order with the two of them attached.

- **Getting in:** the first click shows a fake "Verification Steps" pop-up that wants you to open Terminal and paste, with Hunch on it (it could not prove it was not a robot). Verify gets a telling-off; the objection lets you in. Then a short scene: Brad has the same pop-up and is on step two.
- **Rules:** three bars of Credibility instead of five. Hints cost one bar and are refused on the last one ("usage-based pricing"). Two extra items sit in the drive and are never the answer: Mika's draft case study and Remi's notebook (Untitled47.ipynb).
- **Per case:** a Slack cold open in #case-studies with Mika's working title and Remi's reply, and one more question from Remi before the verdict, answered with evidence ("which document hears from the customers who left?"). The working titles are the taglines on the New Game+ case list.
- **Kept from the main game:** shipped fixes and extras carry over. New Game+ has its own verdicts and grades.
- **Reward:** a "+" on the title logo when all 21 case studies are shipped.
- **For testing:** poke the title logo ten times (or add `?plus` to the address) to open New Game+ early; ten more pokes close it again. The button says "test" until it is earned.

Ideas not built yet: new Chart Crimes per case study. The lightning round was built as the Monday Slide Review, without a clock (see [Fairness and replays](#fairness-and-replays)).

## Built after the pattern review

- **New Game+ is a new puzzle.** In every case study the first witness tells one lie they did not tell in the main game, disproved by a document that was a decoy (or a different line of a document) the first time. The old lie is still in the testimony; presenting against it is free and says "still false, something else is new". Once the new lie is caught, Ada deals with the old one herself and the story carries on. The 21 twists live in the New Game+ notes (`twist`).
- **Choices carry into the finale.** Series B Cases 1, 3 and 6 let the player ship one action item. The finale opens its ending with Bea's closing checklist, which reads all three: each has a line per choice, and a line for shipping nothing.
- **A second investigation.** The Series B finale starts the night before: the Data Room, Hunch's corner and Finance after hours. Four leads (what Bea needs, a euro contract, where column C comes from, this month's rate), 13 things to examine and four people to ask. The Lindenhof contract is found here, not handed over.
- **Every case keeps its own saved game.** You can leave one case halfway, play another and come back to both. Each is marked "In progress" on the case list, and opening one asks whether to continue or start over. Continue on the title screen opens the one you played last.

## The tutorial

Series A Case 1 teaches the game outright. Before Brad testifies, Hunch names the Credibility bars, the Evidence Drive, the two halves of a hearing and each of the four buttons, then runs a practice round: three statements, one of them wrong about the Shame Mug, with a tell to catch and no Credibility at stake. Reconcile, re-cutting a chart and the verdict each get two more lines of coaching when they first appear. All of it is skipped when a closed case is replayed and left out of New Game+.

## Continuity notes

- **Skyler** (he/him) is in his mid-20s in 2013 and about 40 by Series B; his hair started going grey in 2014 ("The gong went off at every round number"). He joined Potluckr by 2013 as a junior PM, presided for the first time at the January 2014 offsite, and only took over growth (and started reading the wall) in April 2014.
- **Hunter** tells all three Pre-Seed stories at the Series B closing party, in from the alpaca farm for the evening. The duck has sat on his desk since 2011; it first takes the witness stand in Case 0.
- **Accusations:** Sade has been accused three times (Series A Case 4, Series AI Case III, Series B Case 2); Ada three times (Series A Case 8, Series AI Case II, Series D Case IV); Priya twice (Series A Case 1, Series B Case 5); Dana twice (Series A Case 3, Series AI Case IV). Mateo ran the survey in Case 4, was first accused in Case 5, and is accused again in Series C Case 3. Remi is accused for the first time in Series C Case 7, and Elliot in Series D Case I.
- **Dates:** the board-deck edit in Series A Case 8 was on Tuesday, March 2nd, 2027. Series B diligence runs about a week, ending six weeks before January 15.

## Fairness and replays

- **Tried answers are marked, and a repeat is free.** Games in this genre usually charge for the same wrong evidence every time. This game charges once. Anything already tried at a statement or question is marked TRIED HERE in the Evidence Drive (charts show how many cuts were tried), tried Reconcile pairs and slide parts are marked too, and showing one again costs nothing. The memory lasts the whole case, through a game over and a quit. It does not make guessing cheaper: each new wrong answer still costs a bar.
- **Lines are spoken, not printed.** Typing pauses at commas, at the end of a sentence and at an ellipsis, and the mouth closes for the pause. It does not pause inside a number, a time, an initial or a file name. Words in capitals are drawn larger and sound louder, except where capitals are how the thing is written. The whole line is laid out before it is typed, so no word starts on one row and moves to the next.
- **The key lines can be heard.** Each season's opening, the exchange when a lie breaks and the verdict are spoken, word for word. Everything else stays text, with a gasp or a "Hmm".
- **The verdict is a moment.** The words land in the room one at a time with the gavel, and then the gallery applauds. A tap or a key goes straight to the results, and skipping leaves it out.
- **Wrong evidence gets its own answer.** The items a player is most likely to try each have their own lines, which say what the item shows and why that does not answer the statement. When an item does argue against the statement, but the main point is elsewhere, the court says so and it costs nothing.
- **Skip read lines.** The ⏩ button (or S) races through every line already read, in any case or run, and stops at the first new one. New Game+ reuses most of the main game's dialogue, so this is mostly for it, and for replays.
- **A closed case opens on its file.** The file has the verdict, the culprit, the action item, the extras and a list of parts. A part is one question with the scene that leads up to it, and the last part is the verdict. A part starts with full Credibility and the evidence the player would hold by then. Extras found there count. The grade does not change, because the player did not play the whole case, and the verdict says so.
- **The Monday Slide Review.** A short game for a player who has closed cases and has five minutes. A deck has ten slides, and two to four of them are honest, so "something is wrong here" is never a safe guess. The player taps the part that misleads or lets the slide stand, and then sees why, with the same data drawn honestly where that helps. There is no clock, because reading a chart carefully is the skill. The first deck of a day is the same for everybody, and the result can be copied without giving a slide away. It opens once Series A is closed, because the people of Series A present in it. It costs no Credibility and counts towards nothing else.
- **Senior analyst, from the first case.** New Game+ asks for 24 closed cases first, and some players want a harder game on the first day. The Senior difficulty is the same case with three bars of Credibility, hints that cost a bar, and two more items in the drive that prove nothing. It is chosen on the case list or in Settings, and a game that has started stays as it was started. The verdict counts the same, and the case file says that it was closed on Senior. The new lies stay in New Game+.
- **Puzzles happen in the room.** On a wide screen whoever asks moves aside and stays in view, and the documents lie over the darkened room beside them. The person reacts to what the player does (something is picked, or it was tried before) and never to whether it is right. A join draws a line from each row to its match, dashed when a row has more than one. A phone has no room for that, so it keeps the full panel, with the person's face next to the question.
- **Evidence looks like what it is.** A chat is a thread, a receipt is a receipt, a query is code on a dark page. It is all drawn from the item's own text, so nothing in it is lost, and it needs no new pictures.
- **The case list is a wall.** One season at a time, with that season's room behind it. The files are pinned up and a red string joins the ones that are closed. A closed file has the picture of what really happened clipped to it.
- **Every screen has a place.** The pages behind the title have a room behind them, and Back is always at the top. On a wide screen the player's character stands beside the result, and the presenter stands beside their slide. A game over shows the Shame Mug, because that is what is at stake.
- **Nothing covers what somebody says.** A tip waits until a chat is over, and an intro card leaves when the next person speaks. The dialogue is larger on a large screen, and its lines stay short enough to read.
- **Every case has a cover.** One wide illustration tops its card on the case list and its case file. Players see it before they play, so it shows the problem and never the answer. There are no words or numbers in it, because the title is beside it.
- **Auto-play.** Lines move on after a time that depends on their length, at three speeds. It is in the menu and on the A key, and an AUTO tag on the text box shows that it is on and stops it. There is no button in the top bar, because the bar is full on a phone. It never moves past a statement or a question, and the clock stops while the drive, a panel or another tab is open.
- **Phones read one thing at a time.** The Evidence Drive on a phone is a list, and then the item that was tapped with the screen to itself. With both on screen, a small phone showed about a line of the item. In a puzzle the face stands for the name, so the documents get the room.
- **Phones see the whole room while looking around.** Cropping the room picture on a tall screen hid the pins' props, so on a narrow screen the full picture sits between the HUD and the panel.

## Pre-Seed in four parts

Pre-Seed is an official fourth season: listed from the start, locked until the Series B finale is closed, and covered in the README. Skyler starts the telling at the closing party ("In my first week I was accused of murder. By a poll."), and Hunter tells the rest, oldest first. The labels count down to the day the mug arrived.

- **Case −3, The Butler Who Did It (July 2013).** Skyler's first week. Potluckr's team night is a murder mystery party at a rented country house, and the guests vote on Potluckr Polls, on a rented TV, after every act. Skyler drew the Butler. Polls was built for "who brings what", where a second tap is a second dish, so a changed vote adds a row and the tally is count(*): three guests who switched from the Butler to the Cook are counted for both. 14 votes from 11 guests. Five beats, one per mechanic, so no idea is proved twice: a fair first vote to let stand; a short search of three rooms with two leads (the Butler's card, the poll's query); the second vote, where you object to the Butler's six; Topher's testimony, broken by the Butler's role card (the Inspector's card, which says he may not vote, is an extra); and a Clue-style accusation: Professor COUNT(*), in the poll_taps table, with the changed votes. In between, the sealed envelope says the Cook did it, which the room had right all along. Marguerite's dishes rule and her hand-counted ballots start here. New: Imogen Patch, Potluckr's first engineer, and Percival Plot, the host who plays the corpse.
- **Case −2, The October Miracle (Halloween Week, 2013).** Potlucks tripled in October and fell on November 1. Topher credits his orange button and blames Skyler's two-letter fix. Nothing broke: it triples every October, and his own 2012 investor update says so. Chart Crime (a four-week window), two testimonies, a re-cut against last year, and an investor update to finish phrase by phrase (`intent`), settled by the 2012 update and Marguerite's petty cash ledger. Everyone is in costume: a hashtag, a fox, "the cloud", a bookkeeper in a hat, and the duck in a pumpkin. Term: Seasonality. Stake: the casserole dishes.
- **Case −1, The Lake Effect (January 2014).** The offsite. Potluckr for Teams hits 520% of goal in a weekend and Marguerite tops the leaderboard. An investigation of the lodge, a testimony, a Reconcile (52 potlucks in the report, 52 on the lodge Wi-Fi), a second testimony, a re-cut that leaves staff out (zero), and Hunter on the stand (`testify`), questioned by Skyler about the feature flag nobody was named to flip. Skyler presides for the first time: it is where the tribunal comes from. Term: Internal traffic.
- **Case 0, The Number That Only Went Up (October 2014).** Unchanged, and still the ending.
- **Continuity:** no gong, no neon sign and no mug before 2014. The duck has been on Hunter's desk since 2011.

## Voiced callouts

Ada and young Hunter are the only characters who shout, so they are the only two voices: 75 lines for Ada, 9 for Hunter in Case 0. Each callout has a clip in `src/assets/audio/voice/<who>/<line>.mp3`, generated from the scripts with `npm run voice:make` (stock voices, cast in `tools/audio/config.mjs`). The clip plays in place of the synthesised sting and the bubble holds until the line is said; a callout with no clip keeps the sting. Clips load one case at a time.

## Timeline

Checked across all 21 cases. Keep new dates inside it.

| When | What |
| --- | --- |
| Oct 2011 | Hunter writes the wall counter at Potluckr. |
| Mar 14, 2014 | "10x Day": the active-users query times out and the fallback takes over. |
| Oct 2014 | Case 0. Skyler keeps the mug and writes "Property of S.V., 2014" under it. Potluckr winds down that winter. |
| 2021 | Hunter, now at Synergyly, creates the HUSTLE100 coupon and names the "offsite" cluster. |
| 2022 | Odalys joins. Sam promises a Parent account field. |
| Jan 2024 | Hunter records his Loom and leaves for the alpaca farm. |
| Sep 2026 | Series A Case 1 (release 4.2, Tuesday Sep 15). |
| Oct 1, 2026 | Series A Case 2 (the Acme contract). Cases 3 to 7 follow through the autumn. |
| Spring 2027 | Series A Case 8: the March ARR in the board deck. |
| 2027 | Series AI, six weeks after the round closes. |
| Late 2027 | Series B: September numbers, a round that must close before January 15. The closing party frames Case 0, thirteen years after 2014. |

Fixed in the continuity pass: Case 1 was dated November, after Case 2's October; Elliot had taught for fifteen years in one case and nine everywhere else; Sterling had waited "twelve years" for a mug in a scene set thirteen years on; and nothing said how a mug Skyler kept as a prize became a mug handed out in shame (Skyler now says so in Case 0).

## Between the cases

- **Org Chart.** Everyone in the game, by team, collected as you meet them: art, a "Reports to:" line and every outfit they have worn. Strangers are silhouettes with the case they turn up in.
- **The title line-up answers back.** Poke anyone for a pose and a line.
- **Season openers.** Each season starts with a parody of something every office sits through, and the only way past is to object: a compliance training whose answer key was written by the AI (Series AI), an NDA with a rider from Growth (Series B), and a survey that only lets you answer 9 or 10 (Pre-Seed, a callback to the NPS of 94). New Game+ has the captcha.
- **Endings.** The first run ends on Case 0's Sprint Retro and the duck on the logo. New Game+ ends on the All-Hands: a corporate deck (47 slides, ten shown) where every chart commits a chart crime, the org chart is one box (the duck), and the only question is "why is this number down?". The appendix is there for anyone who opens it.

## Define, and three story beats

- **Define.** The tagline says the definitions are guilty, so the player can now put a definition on the stand: tap the underlined word in a statement and the witness has to say what they mean by it. The answer is a card in the Evidence Drive. Most underlined words are jokes ("Legacy: a system that gives the same answer twice"); a few are the case. Elliot introduces it in Series AI Case I, where Hunch's "obvious" join key turns out to be "mostly vibes"; in Case II the whole case is the word "conversion". Every Series AI and B case has a few, and each one heard is an extra, collected on the Overheard page of the Data Dictionary.
- **The bug is Ada's.** Series B Case 4 ends with Bea asking which report put "14 new customers" on the slide. It is Ada's, from her first month, with a "revisit when we have parent accounts" comment. She presents it against herself. The culprit is still a definition, not a person.
- **Hunch fails.** In the Series B finale, Skyler asks Hunch if the number is true. The answer is a failed request: a grey "Failed · 22s" chip and a 404. It is the most honest thing Hunch says all year.
- **Hunch gives Ada its battery.** Once, in the same case, if Credibility runs out, Hunch plugs into Ada's 4% laptop and gives it its own charge. Its last line before it goes dim: "Ada. Earn this."

## Comfort

- **Previously.** Continue opens with one line: which case, what was happening, how much Credibility is left. A player back from a week away should not have to guess who they were cross-examining.
- **Dialogue size.** Normal, Large and Larger, for the dialogue box only; the rest of the layout stays put. The setting is named for what it changes.
- **Sideways.** A phone held sideways gets a notice asking for it upright, with "Play sideways anyway". The layout is built tall, and a proper sideways layout is not built yet.
- **Vibration.** Short buzzes on phones for an objection, lost Credibility and a game over. It follows the screen-shake switch and reduced motion.
- **Callbacks.** The Sprint Retro and the All-Hands remember Ada prosecuting her own report, the 404, and Brad wanting to be "legacy".

## Four new moves

- **Between the scenes.** A change of shot used to slide the new room in over a black stage, and a case began with a cut from the list to an empty room. Now the old shot stays until the new one is there, and the camera whips across the room after a callout. Each case opens on its cover and its name, and the results page leads straight on to the next case.
- **Openings.** Most cases used to open on a testimony, seven of them in a row in Series B. Seven cases now open on a short question that shows the problem and not the lie: Skyler's note to the board against the dashboard, a poll in which Hunch voted four times, Brad's slide that rounds ARR up to 13, the price of a chore coat, a poll in which Brad voted four times, a chart that starts at $400K, and the one number that two opposite insights share. A test keeps three cases in a row from opening on a testimony.
- **Join.** Series AI Case I was a join on a key that was not a key. In Series B Case 2 the player does the join: two tables, tap a column in each, watch the rows appear. Join on customer and Larkspur's two contracts each meet both of Larkspur's calls. The game never explains a fan-out; it shows four red rows where there should be two.
- **Same word, two meanings.** The tagline, as a puzzle. Bea defines "customer" in the morning ("someone who pays"); Priya defines it in the afternoon ("anyone who signed up"). Present one definition against the other and both appear side by side, stamped.
- **The pre-read.** Every Series B case opens with Bea's pre-read and a big "Skip it, like everyone" button. Reading it is an extra. In the runway case the answer is in it, bullet three, and Bea says so afterwards.
- **Ada on the stand.** After Ada presents her own report against herself, Bea puts her under oath. Five questions; each wrong answer contradicts something Ada said earlier in the case, quoted on the left. The right answer to one of them is "I don't know yet", the 404 answer.

## Small things that make the room feel alive

- **Stalling.** Sit on a statement for thirty seconds and the witness notices, once.
- **Hunch's memory.** Hunch remembers you, from the AI round on: one memory per case, each built from what happened and each slightly wrong ("Ada recurs. Annualized, there are twelve of her."). The finale's memory is right, and marked "checked".
- **Sharing.** A verdict can be saved as a picture: a post in #wins with reactions.
- **The heartbeat.** On the last bar of Credibility it gets a pulse.

## Feel

- **The breakdown.** The genre's best moment is the witness falling apart, so every broken lie gets it: the evidence slams onto the desk, the callout, then the witness reels in their shock pose with a flash, speed lines and a falling sting. Wrong evidence bounces off the desk instead.
- **Every season breaks a lie its own way.** The false sentence appears over the desk and comes apart: it cracks in the courtroom, glitches in Series AI, is restated in red ink in the audit, burns like old film in 2013, flips to 0 like the War Room's sign, and goes dark with the lights on the agents' floor. Each has its own light, camera move and sound. The last case of a season holds the silence longer and does it bigger.
- **The camera.** The room, the witness and the desk move at different speeds, so a flat picture has depth. The camera drifts in on a calm line, closes in on a nervous one, and holds its breath with the music off just before a lie breaks.
- **Music.** Recorded loops: one for each season's testimonies, and one each for the title, an investigation, a puzzle, the moment a lie breaks and the verdict. Plain dialogue has room tone only. On the last bar of Credibility the loop drops out and the heartbeat takes over. Every room has a low tone of its own: a clock in the Data Room, a fire at the lodge and the manor, wind on the dock.
- **Summarize with Hunch.** The Log can be summarized by Hunch. The summary agrees with the first witness, confirms their first statement, records no action items and is 94% positive. It read the first 20 lines.
- **Endorsements.** Achievements as profile endorsements: Bea for Tabs, Omar for Integrity ("Field: integrity. Value: high."), the duck for Thoroughness (it did not say anything). Brad endorses everyone for Orthogonal.
- **Case files.** A closed case is stamped with its grade and has a sticky note naming the real culprit, in the analyst's hand: "a join ON vibes", "COUNT(*)", "my own report (A.Q.)".

## Visuals

- **Intro cards.** The first time anyone speaks, a card names them with their title and Org Chart joke ("Reports to: the board. Has not read their pre-read either."). Once per person, ever.
- **Objection cut-ins.** Each shout gets a slanted strip with the shouter's face, so it lands like a punch. Press is left plain.
- **Lighting.** Late cases in the Data Room are at dusk, Finance is always at night, the 2013 office flickers orange, the lodge is cold, the dock has snow and the manor is lit by candles.
- **Season cards.** A title card opens each season with its name and a one-line premise, over key art with no people and no text.
- **The Gallery.** After the story, everything you met: people, rooms, evidence, what really happened and season cards.
- **The breakdown face.** Seventeen witnesses get a pose of their own for the moment the lie breaks. Topher's mallet snaps.
- **Deciding evidence has pictures.** Each case's key document gets a picture, and the picture never shows a word or number the evidence does not.
- **Hunch's evidence.** In Series AI Case IV Hunch helpfully hands over a Customer 360 Profile that proves the whole case. Its only source is itself. Presenting it costs a bar, Elliot calls it a rumour with a citation, and from then on the drive labels it. A right answer with no source is still a rumour.

## The depth and drama round

- **What really happened.** When a case is broken, one painted picture shows the cause as a joke, e.g., a dashboard that counts people at the old door while the crowd comes in through the new one. The player has already explained the answer by then, so the picture never replaces the explanation. Every case has one.
- **Season scenes.** Each season opens with three painted shots and closes with two, with one caption each and one piece of music. The opening music lands on the season's title card. A scene plays once, can be skipped, and can be watched again in the Gallery.
- **The music follows the testimony.** It starts quiet and dull. As the player hears and presses more statements, it gets brighter and the drums come in. It rises with what the player has done and never with where the lie is, so nobody can listen for the answer.
- **Puzzles in more seasons.** The puzzles that were used only once are now in nine more cases. The accusation is in Series B Case 5, Series C Case 5 and Series D Case I. The goal with gaps is in Series A Case 7, Series AI Case II and Pre-Seed Case −2. The player takes the stand in Series A Case 8 and Pre-Seed Case −1. The join is in Series B Case 6.
- **Puzzles in the plainest cases.** Five cases had only testimonies and one last question, so each got one more puzzle. Series A Case 4 has a Reconcile (the survey list is the churn list), Series AI Case I has a join done by hand, Series B Case 7 has a chart crime, Series C Case 2 has a goal with gaps, and in Series C Case 3 Ada is a guest on Brad's podcast.
- **A new lie in every testimony of New Game+.** Before this round only the first testimony had one.
- **An editing pass on all 36 cases.** It looked for three things. The first is a clue that disproves a statement it was not meant for: that answer is now accepted, or free, or the statement has changed. The second is a number, a date or a name that two documents disagree about. The third is a joke or a line that says what another one has said.

## Series C: The Model Did Nothing Wrong (released in 1.1.0)

An expansion after Pre-Seed: eight cases at Synergyly in 2028, where everyone blames attribution and the culprit is always upstream of the model. The season outline and the draft case scripts are planning files and are not kept in the repository.

- **It is an expansion, not a new ending.** Case 0 stays the ending of the main story. "Finished" means the 24 main cases (`MAIN_CASES`), so New Game+, the Gallery, the duck on the logo and the All-Hands stay exactly where a finished player left them when Series C is registered after Pre-Seed.
- **The main story is closed, and expansions plug in.** The 24 cases, Case 0's ending, New Game+ and the All-Hands are one finished arc. A later season is one entry in a list of expansions (`EXPANSIONS`): it opens when the main story is closed, plays in order, ends on its own last verdict, and adds its case studies to New Game+. Expansions do not wait for each other, so another one can be added at any time without touching the main story or Series C.
- **Nothing changes until Case 0.** A player who has not closed the main story sees no Series C: no cases or teasers on the case list, no fifth season on the logo, no extra count on the Data Dictionary button, no Series C endorsements. All of it arrives together when Case 0 is closed.
- **Case 1, The Case of the Direct Traffic Boom.** Paid social signups fall by 930 the week a new landing page launches and direct signups rise by 930: the page's short link redirects without keeping the query string, so ad clicks arrive with no tags. It plays as a cross-examination of Ingrid, one of Hunter, a Reconcile (ad clicks against tagged sessions), the first customer journey (Elliot teaches it; the card to strike is the redirect) and a last question answered by the redirect's settings. The verdict ships one of three action items, which the finale will read. 
- **Case 2, The Case of the Monday Dip.** Every Monday at nine Brad's chart shows Sunday down 61%, and by Wednesday it is back. The mobile app sends saved events when a phone reconnects, so Sunday is still arriving on Monday morning, and the chart's own footer says the data is complete through Saturday. Brad's testimony breaks on that footer, Wren Backfill's on her own arrival report (handed over when she is pressed), and then the dashboard refreshes: court resumes on Wednesday and the last question is answered by the same chart, two days older. Hunter attends by farm call.
- **Case 3, The Case of "How Did You Hear About Us?"** A new required question on the signup form says 40% of customers came from podcasts; the model says 3%. Brad has bought a microphone and blames the model, then Mateo, who is accused for the second time. Cut by device, the survey says 9% on desktop and 61% on phones: on a phone the first option, "Podcast", is already selected, and the median answer takes 0.8 seconds. Brad's testimony breaks on the survey cut by device, Mei Zhou's on the form's settings or on her own definition of "chosen", and the last question asks what listeners did instead of what they said: 41 people used the promo code.
- **Case 4, The Case of the Email That Closed Every Deal.** The newsletter has a 79% click rate, and last touch gives email 70% of April's revenue. Ingrid wants the model switched to first touch. Most of the clicks arrive within ten seconds of delivery from one user agent: an email security scanner that enterprise customers run over every link before a person sees the email. Mika's testimony breaks on the click log, Ingrid's on Sade's account notes, a Reconcile sets 3,100 Unsubscribe clicks against 0 unsubscribes, and the second journey has the player strike the scanner's click from one customer's path. Hunter adds the second half: a weekly newsletter and a 7-day window make email the last touch almost every time. The verdict ships one of three action items.
- **Case 5, The Case of the Backfill That Ran Twice.** Paid search doubles in Q2 on the same budget, and the attribution report credits $410,000 more than Finance booked. A Reconcile finds every paid search click in the table twice. That night the player searches the data platform floor, where Wren and Hunter meet in person for the first time and Astrid Schema, the data architect, shows the one table with no key. Wren started the job once; it timed out after writing its rows, and the scheduler retried it. The job only ever inserts, so the retry added every row again. Nobody did anything wrong: the job was never safe to run twice.
- **Case 6, The Case of the 180% Agency Deck.** Rhoda Ross of Halo Effect Media, the ad agency, presents a quarter in which four ad platforms drove $3.06 million; Finance booked $1.7 million. Each platform reports every sale it touched, including sales from people who only saw an ad, and the deck adds the four reports up. A Reconcile finds one order on two platforms' exports, a Chart Crime finds the footnote that admits it ("not de-duplicated"), and the model's own report counts each order once. Hunter's second principle earns its star: Skyler explains the slide in one sentence. The player ships one of three action items, and one of them is the holdout test that the next case is about.
- **Case 7, The Case of the Holdout That Stopped Early.** Halloween 2028, and everyone but Ada is in costume. Ingrid ran the holdout test Remi designed, looked at it every morning, and declared on day 9 that ads triple sales. Remi's readout of all 42 days says 14%, so Brad accuses him of rigging it: his first accusation. The plan Remi wrote before the test started says to decide on day 42; the dashboard's view log shows 31 views in nine days and none after. The chart has two cuts, the nine days Ingrid saw and all 42, and the last question wants the whole test. Then Ingrid's calendar is full again, as it was in Series A. Hunter's fourth principle earns its star. If the player shipped the holdout at the last verdict, Remi hands the plan over in the opening.
- **Case 8, The Case of Hunch Attribution™.** The finale, the night before and the morning of the first Series C board meeting. Hunch has built its own attribution model, and the model says Hunch drove 64% of new revenue. The player spends the evening in three rooms (Theo's desk, the staging app, the boardroom) and finds that only paying accounts can see Ask Hunch, that the model was trained only on accounts that used it, and that nobody has ever used it before buying. In the morning: Hunch's testimony, one customer's path with a fourth model tab, and the Rashomon round, where five people retell one deal from Case 4 so that their own channel closed it, and each version has one card from an earlier case that the event log does not support. Brad's last stand ("the old model was wrong every time") is answered by Ada's notes on the seven earlier hearings, and the Five Whys end at the mug. A closing checklist reads the action items the player shipped in Cases 1, 4 and 6, Hunter's poster gets its fifth star, and the season ends at a holiday party where the sign turns to 1.
- **The recap.** After the closing card, Hunch Attribution™ presents "Your Series C, Unwrapped": seven cards of the player's own season (hearings closed, Credibility kept, the action items shipped, extras found, the days it took), each credited wrongly by Hunch. The last card asks who gets the credit. Hunch's own model gives Hunch 64% and the player 2%, last touch gives it all to Brad, first touch to the cake, and a rerun with the inputs checked stamps the data team's correction across it: the player 98%, Hunch 2%. It uses only what the save already keeps, costs nothing, and can be watched again from the Hunch's Memory page.
- **The sign on the title screen.** Once Series C is closed, the sign hangs over the title line-up and counts real days since the player closed the finale, starting at 1. On a phone it sits in the menu beside Settings.
- **The Growth War Room.** A new room set: glass walls, a flip-counter sign ("Days since someone blamed attribution: 0") and Hunter's poster of five principles, which gains a gold star each time a case proves one. Each seat has its own wall, as the conference room's do: navy behind the bench with the sign and a column of dashboards, warm peach on Growth's side with a mood board, birch slats behind the stand with a customer journey on a whiteboard beside the poster, and white brick on the data team's side with shelves. The defendant is the attribution model, a monitor on the defense desk with a "Last touch" name badge.
- **Hidden until it opens.** The "All unlocked" setting shows every season on every menu, the same as on the case list. Without it, the Org Chart leaves out the people only Series C has (and the agency's team) until its cases are on the case list, so the count on its button does not move either. The Overheard page counts definitions from listed cases only. Series C's case-start tips are shown in Series C cases only. Once the season is listed, the title screen's pages name its cases with the season ("Series C Case 3"), because they are numbered from 1 again.
- **Art.** Every person, costume, room, desk and evidence picture of the season is made and packed: five new people, 26 costumes, 17 backgrounds, four desks, the season card and nine evidence pictures, with a breakdown face for Wren, Mei, Rhoda and Hunch Attribution. The prompts are in `tools/art/config.mjs` and the commands in `tools/art/README.md`. Case 7 is held in the War Room dressed for Halloween (`warroom28`). Elliot wears a light insulated hoodie in the two night investigations. Backgrounds made from here on keep words and jokes to the outer quarters of the wall, where a character never stands in front of them.
- **The welcome.** The first time Case 1 is opened, the Attribution Blame Form: "What broke?" is already answered "Attribution", and so is every other choice. The way through is to object.
- **Hunter, in person.** Skyler hires him back over cake at the closing party. Three weeks later he arrives clean-shaven, in a blazer, and nobody recognises him. From then on he is never drawn with the beard.

## Series D: Contempt of Context (released in 1.1.0)

A second expansion: four cases at Synergyly in 2029. The company puts away the data team's definitions, notes and tables, and lets agents answer every question. The agents are quick, polite and sure. What they are missing is always something that a person knew and nobody passed on.

- **The rule of the season.** No agent is a villain, and no agent is replaced. In every case the culprit is context: a warning filed in the wrong place, a note on a table, a goal with no limit, a heading left out of a summary.
- **Case I, The Case of the 14,000 Reports.** Three people ask how many active customers there are and get three answers. One report used the right definition on a file that nobody had updated since June, and the other two used the live file and half of the definition. Elliot is accused, for the first time, so Evie Rubric, who marks the agents' answers, helps the player. The last question is a table with two choices, the file and what to count.
- **Case II, The Case of the Overnight Insights.** 600 small agents look at the company overnight and find 212 things, one of them that 83% of the customers have gone. The customer table is emptied and filled again every night, and they looked while it was filling. Then the player sorts six of the findings: the first triage.
- **Case III, The Case of the Six-Month Free Trial.** Max, an agent with one goal, makes the free trial six months long. Signups quadruple and new paying customers nearly stop. Ada defends the agent. Brad and Lena have to write the goal together, limits included: the first intent.
- **Case IV, The Case of the Analyst After.** The finale. Six memos agree on a number, Ada's table does not, and Ada is accused for the third time. A day on Hunter's farm comes first, where an app counts fifteen alpacas and there are fourteen. The six memos turn out to be one source, copied six times, and Ada takes the stand to answer for her number.
- **The Agent Floor.** A new room set, the data team's old floor. Each seat has its own wall: plum behind the bench with the report counter, raw brick on Growth's side, mint tile behind the stand with the disposal chute, and the old analytics corner behind the defense. The farm has three rooms of its own.
- **Two expansions at once.** Series D follows the rules that Series C set. It opens when the main story is closed, and it does not wait for Series C. The title screen has a sixth season on the logo and a second sign, and the Data Dictionary button counts the expansion that is being played.
