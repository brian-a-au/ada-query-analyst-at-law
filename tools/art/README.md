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

Check each prop against its evidence text: a picture never shows a word or number the evidence does not. Topher's broken pose is Case 0 only, so a snapped mallet is fine there.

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

## Smaller downloads

Sprites are most of the game's download. `npm run art:pack` writes them at WebP quality 78 with the slowest, best encoder effort (it looks the same as 86 even zoomed in, at about three quarters of the bytes), and writes each talking frame as the open mouth alone, on a transparent canvas the size of the sprite. The game lays it over the still. A character's whole set of sprites went from about 950 KB to about 390 KB this way. Packing takes a few minutes longer than it used to.

## Useful options

- One character only: `npm run art -- refs ada` or `npm run art -- poses brad`
- One pose only: `npm run art -- poses sam --pose shock`
- Redo something: add `--force`, e.g. `npm run art -- poses ada --pose point --force`
- More candidates: `npm run art -- refs ada --n 5 --force`
- Talking animation (optional, 42 more images): `npm run art -- talk`, then `npm run art:pack`
- Different model: add `GEMINI_IMAGE_MODEL=gemini-3-pro-image` to `.env` (slower and pricier, often better for reference designs)

## Changing the look

All prompts live in `tools/art/config.mjs`: the shared style, each character's description, each pose, and each scene. Edit the words, then rerun the step with `--force`.

Prompts describe the genre's look (anime courtroom sprites, bold line art, cel shading) and never name an existing game or character, so the cast stays original and safe to publish.

## Files

- `art-src/`: raw generations (git-ignored, keep them locally to redo packing)
- `src/assets/art/<character>/<pose>.webp`: packed sprites (committed)
- `src/assets/art/bg/<spot>.webp` and `src/assets/art/desk/<spot>.webp`: scenes (committed)
