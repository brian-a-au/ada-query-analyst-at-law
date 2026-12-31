# Art pipeline

Generates the character sprites, backgrounds and desks with Google's Gemini image API, removes the magenta backgrounds, and packs everything into `src/assets/art/`. The game uses any art it finds there and falls back to the built-in SVG drawings for anything missing, so you can go one character at a time.

## Setup (once)

1. Create an API key in [Google AI Studio](https://aistudio.google.com) on a project with billing turned on. Image generation is not available on the free tier.
2. Put it in a `.env` file in the project folder (already git-ignored):
   ```
   GEMINI_API_KEY=your-key-here
   ```
3. `npm install`

## Steps

| Step | Command | What it does | Images |
| --- | --- | --- | --- |
| 1. Check the key | `npm run art:test` | Makes one sample image in `art-src/test.png` | 1 |
| 2. Reference designs | `npm run art:refs` | 3 candidate designs per character in `art-src/candidates/` | 18 |
| 3. Review | `npm run art:review` | Builds `art-src/review.html`; open it in a browser | 0 |
| 4. Approve | `npm run art -- pick ada 2` | Makes candidate 2 Ada's reference and her "normal" pose | 0 |
| 5. Poses | `npm run art:poses` | Edits each reference into the 6 other poses | 36 |
| 6. Scenes | `npm run art:scenes` | 5 backgrounds and 4 desks | 9 |
| 7. Pack | `npm run art:pack` | Removes magenta, resizes, writes `src/assets/art/` | 0 |
| 8. Play | `npm run dev` | | |

About 65 images in total. Gemini image models are billed per image, so check the [pricing page](https://ai.google.dev/pricing) for the model you use.

## Adding characters later

New characters go in `tools/art/config.mjs` first. Cases 4–7 added Sade, Mateo, Ingrid, Odalys, Tavi and Elliot (about 54 images):

```bash
npm run art -- refs sade mateo ingrid odalys tavi elliot
npm run art:review                      # pick one per character
npm run art -- pick sade 1              # repeat for each character
npm run art -- poses sade mateo ingrid odalys tavi elliot && npm run art:pack
```

## The two newest characters

Mika Rollout and Remi Prior use the normal steps (about 34 images):

```bash
npm run art -- refs mika remi
npm run art:review                      # pick one of each
npm run art -- pick mika 1
npm run art -- pick remi 1
npm run art -- poses mika remi
npm run art -- talk mika remi
npm run art:pack
```

## Rooms and props added later

Sterling's video call, the closing party, the four seats of the Data Room, the four seats and the desk of Potluckr in 2014, and the Shame Mug (12 images):

```bash
npm run art -- scenes zoom party dataroom_judge dataroom_prosecution dataroom_witness dataroom_defense potluckr_judge potluckr_prosecution potluckr_witness potluckr_defense potluckr_desk
npm run art -- props
npm run art:pack
```

The party table (so nobody stands behind a courtroom desk at the party) and four more evidence pictures: the billboard, Brad's lanyard, the napkin dictionary and the wall counter (5 images). Both commands skip anything already made:

```bash
npm run art -- scenes party_desk
npm run art -- props
npm run art:pack
```

Check the words on each prop before keeping it. A picture must never show a number that differs from the evidence text.

Pre-Seed Cases -2 and -1: the Halloween Week costumes (edited from each wearer's reference, four or five poses each), the 2013 office dressed for Halloween, and the lake lodge (about 43 images):

```bash
npm run art -- personas hunter13 skyler13 topher13 marge13 duck13
npm run art -- poses hunter13 skyler13 topher13 marge13
npm run art -- talk hunter13 skyler13 topher13 marge13
npm run art -- scenes lodge lodgekitchen dock lodge_desk potluckr13_judge potluckr13_prosecution potluckr13_witness potluckr13_defense
npm run art:pack
```

Topher's offsite look for Case −1 (no gong mallet, which he buys in March 2014), 8 images:

```bash
npm run art -- personas topher_lodge && npm run art -- poses topher_lodge && npm run art -- talk topher_lodge && npm run art:pack
```

The rest of the offsite in winter clothes (Hunter, Skyler and Marguerite), Priya's podcast microphone for Series B Case 5, and eleven more evidence pictures (51 images):

```bash
npm run art -- personas hunter_lodge skyler_lodge marge_lodge priya_pod
npm run art -- poses hunter_lodge skyler_lodge marge_lodge priya_pod
npm run art -- talk hunter_lodge skyler_lodge marge_lodge priya_pod
npm run art -- props swag_order receipt_binder petty_cash costume_ballot prize_kayak ledger_tape coupon_hustle robotaxi_receipt moving_truck sleep_ring call_notebook
npm run art:pack
```

Evidence pictures are named after the object (`Evidence.pic`), so Odalys's ledger tape and Sade's notebook each serve two cases. Name the props on the command line: with no names, `props` redraws any whose raw file is gone.

Background variations: the conference room redressed for Series AI (`airoom_*`), moving day for Series AI Case III (`moving_*`), the witness view with the billboard (Series A Case 5) and the blimp (Case 6) outside the glass, and the room behind the All-Hands deck (13 images). Until a picture exists, the game shows the usual room.

```bash
npm run art -- scenes airoom_defense airoom_prosecution airoom_witness airoom_judge airoom_overview moving_defense moving_prosecution moving_witness moving_judge moving_overview billboard_witness blimp_witness allhands && npm run art:pack
```

The costumes are things, never characters from a film, show or game. The 2013 rooms have no gong and no neon sign: both were bought in March 2014 (Case 0's receipts). The lodge investigation's pins sit on the noticeboard (left wall), the router on the mantel and the moose head (centre), the kayak (far right); the sheet on the fridge (left), the casserole dishes (centre) and the coffee urn (right); the laptop on the bench (centre), the painted sign (right) and the lake (left). Check them against the pictures.

Pre-Seed Case −3, the July 2013 murder mystery party at Ashgrove House: two new people (Imogen and Percival, drawn in costume), five costumes, three rooms, the dinner-table desk and two props. Pick a reference for each new person before their poses:

```bash
npm run art -- refs imogen percival
npm run art:review                      # pick one of each
npm run art -- pick imogen 1
npm run art -- pick percival 1
npm run art -- personas hunter_mm skyler_mm topher_mm marge_mm duck_mm
npm run art -- poses imogen percival hunter_mm skyler_mm topher_mm marge_mm
npm run art -- talk imogen percival hunter_mm skyler_mm topher_mm marge_mm
npm run art -- scenes manor library manorkitchen manor_desk
npm run art -- props party_kit sealed_envelope
npm run art:pack
```

The pins sit on the TV (right), the portrait over the fireplace (centre), the duck on the left end of the mantelpiece, the phone on the side table and the chaise (left) and the clock (far left) in the drawing room; the laptop on the writing desk (centre), the envelope on the lectern (right), the globe (left) and the shelves in the library; the pantry door (left), the gravy boat on the range (centre) and the dessert trolley (right) in the kitchen. Topher's Inspector holds a magnifying glass, never the mallet.

The Finance room, for the night-before investigation in the Series B finale (1 image):

```bash
npm run art -- scenes finance && npm run art:pack
```

The pins in that investigation sit on the checklist (far left wall), the adding machine (left of centre), the rate sheet (right of centre wall) and the filing cabinet (far right). After redoing the picture, check the pins (`x`/`y` in `src/data/cases/b8.ts`) still sit on those four things.

A seat in another room is named `<set>_<seat>`. Until a seat has its own picture the game shows that room's wide shot, so nothing breaks half-way. Add `--force` to redo one that came out wrong.

## Visuals: breakdown faces, season cards and deciding evidence

The breakdown face for seventeen witnesses (one pose each; no talking frames needed), four season title cards (no people, no text), and one deciding document per case (23 props):

```bash
npm run art -- poses brad hunch bea sam odalys ingrid desmond yuki val tavi omar mateo lena kofi chip priya topher --pose broken
npm run art -- scenes card_A card_AI card_B card_X
npm run art -- props release_notes warehouse_readme ab_readout survey_sendlist popup_settings intern_ticket version_history slop_sql court_transcript tool_log call_recording hunch_360 slack_thumb kickoff_calendar brightwell_invoice halden_press metric_spec nimbus_invoice nimbus_commitment export_spec investor_update_2012 feature_flag counter_query
npm run art:pack
```

Fourteen costumes and guests have a breakdown face too: `hunter`, `hunter14`, `pat_web`, `priya_pod`, `topher_lodge`, `topher_mm`, `topher13`, `skyler13`, `hunter_consult`, `brad_pod`, `mika_cake`, `ingrid28`, `remi28` and `caller` (the same `poses <ids> --pose broken`). Run `npm run art:eyes` after new faces, so they can blink.

To make a case cover, write its scene in `COVERS` in `config.mjs`, then run `npm run art -- covers <case id>` and `npm run art -- pack <case id>`. Look at every cover: it must not give the case away, and it must have no words or numbers in it.

To make a shot of a season scene, write it in `FILM` in `films.mjs` and its caption in `src/data/films.ts`. Then run `npm run art -- films <shot>` and `npm run art -- pack <shot>`. A phone shows only a slice of the picture, so check the `focus` of each shot on a phone.

To make the picture of what really happened in a case, write it in `REVEALS` in `reveals.mjs`, and add a `picture` step with its caption and description to the case. Then run `npm run art -- reveals <case id>` and `npm run art -- pack <case id>` (this packs the cover again too, with the same result). It must have no words or numbers in it. Look at both ends of the phone's slice (`focus` and `to`). To correct one, use `fix reveal/<case id>`.

To change one thing in a finished background or cover, use `npm run art -- fix <spot or case id> "what to change"`. It edits the picture and keeps the old one in `art-src/bg-before/`. `npm run art -- pack <names>` packs only what you name.

Check each prop against its evidence text: a picture never shows a word or number the evidence does not. Topher's broken pose is Case 0 only, so a snapped mallet is fine there.

## Gestures

A gesture is two or three quick frames that lead into a pose a lawyer or a judge already has. The prompts are in `gestures.mjs`, and `src/data/gestures.ts` says when each one plays. The frame the gesture is about (`hit`) is drawn first, from the character's reference, and the others are drawn from it.

```bash
npm run art -- gestures ada --max 130        # every frame of Ada's that is missing
npm run art -- gestures ada/slam/2 --max 130 # one frame again
npm run art -- pack gesture                  # free
```

`--max` is the most pictures that may ever be made for gestures, tries included, and a run stops there. The count so far is in `art-src/gesture/tries.txt` (124 after the first round).

- Name a side by the edge of the picture ("the arm nearer the right edge of the image"). The model mixes up a person's own left and right.
- Name a height by a part of the body ("level with the chin"). It does not follow percentages.
- The last frame must use the same arm as the pose it leads into. If it does not, leave that frame out.
- A desk covers the bottom quarter of the picture, and a bench a third, so look at every gesture in its own room.

## Series AI art

Pat appears in three disguises that are edited from Pat's approved reference, so they are visibly the same person. The "caller" is a speakerphone prop. Neither needs a pick:

```bash
npm run art -- refs pat observer        # then pick one of each
npm run art -- personas                 # pat_web, pat_app, pat_crm, caller
npm run art -- poses pat observer pat_web pat_app pat_crm caller hunch
npm run art -- scenes farmcall analyst && npm run art:pack
```

`POSE_SETS` in `config.mjs` limits which poses a character gets.

Brad has two chore coats, both edited from his reference: `brad_navy` (the navy sample with the corduroy collar) and `brad_coat` (all French workwear blue). The navy coat's raw files no longer exist, only its packed art in `src/assets/art/brad_navy/`.

`personas` with no ids skips any persona that has packed art but no raw files, so committed art is never redrawn by accident. Name the persona to redraw it: `npm run art -- personas brad_navy`.

## Series C

Series C's art is made and packed: the Growth War Room, the seven investigation rooms, the five new people, Hunter's 2028 look and every costume. The steps below are how it was made, and how to redo any of it. Without a picture, a room is drawn in SVG, a new person is drawn from their `look` and a costume shows its wearer. Everything below has its prompt in `config.mjs`. `npm test` (`tests/art.test.ts`) fails if a person, costume, room or evidence picture that a case uses has neither packed art nor a prompt. About 320 images in all, a little under half of them talking frames. Run at most two `poses` or `talk` commands at once: more than that hits the API's per-minute limit, and the tool gives up on a picture after four tries (run the command again and it carries on, since finished files are skipped). Run the steps in this order: a costume is edited from its wearer's reference, so the wearer comes first.

1. The five new people (15 candidates). Pick one of each before going on:

```bash
npm run art -- refs wren mei theo astrid rhoda
npm run art:review
npm run art -- pick wren 1
npm run art -- pick mei 1
npm run art -- pick theo 1
npm run art -- pick astrid 1
npm run art -- pick rhoda 1
```

2. Hunter in 2028 and the season wardrobe (6 images). `hunter_consult` is edited from `hunter` with the beard, the beanie and the flannel gone. Look at it before going on: if any beard is left, redo it with `npm run art -- personas hunter_consult --force`, because the alpaca costume and his sweater are edited from it.

```bash
npm run art -- personas hunter_consult ada_c skyler_c elliot_c brad_c ingrid_c
```

3. Case costumes, Halloween 2028 and the holiday sweaters (20 images):

```bash
npm run art -- personas brad_pod mika_cake wren_night elliot_night hunch_attr
npm run art -- personas ingrid28 remi28 brad28 skyler28 mateo28 elliot28 hunter28
npm run art -- personas ada_holiday skyler_holiday elliot_holiday brad_holiday hunter_holiday wren_holiday theo_holiday mei_holiday
```

4. Poses (110 images) and talking frames (135 images; a breakdown face gets none). `POSE_SETS` holds each list: the new people get three to five poses, `hunter_consult` and the wardrobe get all of them (`brad_c` also his `tell` and `broken`, `ingrid_c` her `broken`), a case costume three or four, a Halloween costume three (Mateo's one-line cameo has one) and a sweater one. Wren, Mei, Rhoda and Hunch Attribution also get a breakdown face (`broken` in `EXTRA_POSES`), made by the last `poses` line because their short lists in `POSE_SETS` leave it out.

```bash
npm run art -- poses wren mei theo astrid rhoda hunter_consult ada_c skyler_c elliot_c brad_c ingrid_c
npm run art -- poses brad_pod mika_cake wren_night elliot_night hunch_attr ingrid28 remi28 brad28 skyler28 mateo28 elliot28 hunter28
npm run art -- poses ada_holiday skyler_holiday elliot_holiday brad_holiday hunter_holiday wren_holiday theo_holiday mei_holiday
npm run art -- poses wren mei rhoda hunch_attr --pose broken
npm run art -- talk wren mei theo astrid rhoda hunter_consult ada_c skyler_c elliot_c brad_c ingrid_c
npm run art -- talk brad_pod mika_cake wren_night elliot_night hunch_attr ingrid28 remi28 brad28 skyler28 mateo28 elliot28 hunter28
npm run art -- talk ada_holiday skyler_holiday elliot_holiday brad_holiday hunter_holiday wren_holiday theo_holiday mei_holiday
```

5. Rooms (22 images). The four seat names are in both `SCENES` and `DESKS`, so the first line makes the War Room's four walls, its four desks and its wide shot. The second is the same room on Halloween (Case 7, set `warroom28`), which shows the plain room for any seat it does not have. The third is the seven rooms of the two investigations and the season card.

```bash
npm run art -- scenes warroom_judge warroom_prosecution warroom_witness warroom_defense warroom_overview
npm run art -- scenes warroom28_judge warroom28_prosecution warroom28_witness warroom28_defense warroom28_overview
npm run art -- scenes wrendesk scheduler whiteboard olddesk mldesk stagingapp boardroom card_C
```

6. Evidence pictures, one deciding document per case and the sign (9 images), then pack:

```bash
npm run art -- props redirect_config dashboard_footer signup_picker click_log run_log agency_deck lift_chart hunch_flag blame_sign
npm run art:pack
```

Check before keeping anything:

- **Each seat has its own wall.** Navy behind the bench (the sign on the left, three dashboards on the right), warm peach on the prosecution's side (glass on the left, the mood board on the right), birch slats behind the stand (the journey whiteboard on the left, Hunter's poster on the right) and white brick on the defence's side (shelves on the left, glass on the right). The seven investigation rooms each have their own light: a lamp and a night window at Wren's desk, cold teal in the scheduler room, a pink vending machine by the whiteboard, moonlight through blinds at Hunter's old desk, purple and green at Theo's, a test ribbon on the staging app, and walnut, brass lamps and snow outside the boardroom.
- **Sight gags.** In each of the eight seat pictures, the sign, the poster, the boards, the shelves and the screens must sit in the outer quarters of the wall (the boxes in `GAGS` in `config.mjs`), and the middle half must be plain. Redo a seat with `--force` if something drifted toward the middle. `npm run play:browser -- direct-traffic holdout-early` leaves screenshots with a character in place in `play-report/desktop/`.
- **Words and numbers.** A picture never shows a word or number its evidence text does not. The words allowed are in each prompt: "/go", "/signup" and "Keep query string"; "Data complete through Saturday 23:59."; "Podcast", "Search", "Friend or colleague" and "Continue"; "LinkGuard/3.1"; "retry 1 of 3, from step 1"; "Halo Effect Media drove $3,060,000."; "day 9"; "show_ask_hunch" and "plan != 'free'"; the sign, reading 0. Mika's cake says 79%, Mei's paddle 4 (5 on her sweater's), Wren's sweater "line 212".
- **Pins.** The investigation pins must still sit on their props (`x`/`y` in `src/data/cases/c5.ts` and `c8.ts`): at Wren's desk the pager (left), the left monitor and the right monitor; in the scheduler room the settings panel (centre, below the middle) and the run log screen (upper right of centre); the boxed table on the whiteboard (right of centre); the fern's pot on Hunter's old desk (left of centre); at Theo's desk the laptop (centre), the framed chart (upper left) and the tower (right); in the staging app the two windows (left and right) and the flag panel (lower centre); in the boardroom the pre-reads (centre), the box (left) and the fern (right).
- **Costumes are things**, never a character from a film, show or game.

After packing, nothing in the game needs changing: every seat, person, costume and evidence picture is found by name. The Series C title line-up changes by itself from its stand-in to `TITLE_CAST_NEXT.C` in `src/data/titles.ts` (Ada in the fleece vest, Hunter clean-shaven, Wren, Skyler in the turtleneck, Hunch) once all four people have the pose it names, and its backdrop changes to `warroom_judge` once that picture exists. Run `npm test`, `npm run build` and `npm run play:browser` (then with `--phone`) afterwards.

## Series D

The prompts for Series D are in `config.mjs`: one new person (Evie), Hunch 2.0, thirteen agents, the Agent Floor (`agentfloor`), three farm rooms, the season card and ten evidence pictures. The regulars keep their 2028 looks, and they already have every pose the scripts use. About 140 images in all, with the candidates.

1. Candidates (36 images, and one for Hunch 2.0, which is edited from Hunch and needs no pick). Pick one of each before going on:

```bash
npm run art -- refs evie dispo aplus hunchlet sudo max echo novak7
npm run art -- refs dewey wobble rewind tracey clarity penny --n 2
npm run art -- personas hunch_2
npm run art:review
npm run art -- pick evie 1              # repeat for each character
```

2. Poses (30 images), breakdown faces (7) and talking frames (45). Run at most two of these at once:

```bash
npm run art -- poses evie hunch_2 dispo aplus hunchlet sudo max echo dewey wobble rewind tracey clarity penny
npm run art -- poses hunch_2 dispo aplus hunchlet sudo max echo --pose broken
npm run art -- talk evie hunch_2 dispo aplus hunchlet sudo max echo novak7 dewey wobble rewind tracey clarity penny
```

3. Rooms (13 images) and evidence pictures (10), then pack:

```bash
npm run art -- scenes agentfloor_judge agentfloor_prosecution agentfloor_witness agentfloor_defense agentfloor_overview paddock farmkitchen signalspot card_D
npm run art -- props report_sign bucket_listing dewey_card table_note sure_thread change_request six_memos brads_plan lunch_notebook post_collar
npm run art:pack
```

Check before keeping anything:

- **Nothing pink or bright violet on an agent.** Packing removes magenta, and it cuts a pink face out with it. The first Dispo had pink eyes, and they came out as holes.
- **Words and numbers.** The sign's counter is always spinning and shows no digits, because the number is different in every case. The words allowed are in each prompt.
- **Pins.** In the paddock the post with the collar is on the left, the herd in the centre and the ledger on the right. In the kitchen the notebook is on the left, the six memos in the centre and the kettle on the right. On the hill the duck and its phone are on the left and the laptop on the stump is in the centre.

## Smaller downloads

Sprites are most of the game's download. `npm run art:pack` writes them at WebP quality 78 with the slowest, best encoder effort (it looks the same as 86 even zoomed in, at about three quarters of the bytes), and writes each talking frame as the open mouth alone, on a transparent canvas the size of the sprite. The game lays it over the still. A character's whole set of sprites went from about 950 KB to about 390 KB this way. Packing takes a few minutes longer than it used to.

## Useful options

- One character only: `npm run art -- refs ada` or `npm run art -- poses brad`
- One pose only: `npm run art -- poses sam --pose shock`
- Redo something: add `--force`, e.g. `npm run art -- poses ada --pose point --force`
- More candidates: `npm run art -- refs ada --n 5 --force`
- Talking animation (optional, 42 more images): `npm run art -- talk`, then `npm run art:pack`
- Different model: the tool uses `gemini-nano-banana-3` and prints the model at the start of each run. To use another, add a line such as `GEMINI_IMAGE_MODEL=gemini-nano-banana-2.1` to `.env` (the default before Series C, if a new picture has to match an old one closely)

## Changing the look

All prompts live in `tools/art/config.mjs`: the shared style, each character's description, each pose, and each scene. Edit the words, then rerun the step with `--force`.

Prompts describe the genre's look (anime courtroom sprites, bold line art, cel shading) and never name an existing game or character, so the cast stays original and safe to publish.

## Files

- `art-src/`: raw generations (git-ignored, keep them locally to redo packing)
- `src/assets/art/<character>/<pose>.webp`: packed sprites (committed)
- `src/assets/art/bg/<spot>.webp` and `src/assets/art/desk/<spot>.webp`: scenes (committed)
