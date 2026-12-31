# Sound

Almost every sound effect in the game is synthesised in the browser by `src/ui/audio.ts`, using Web Audio, and every sound is original. The audio files are the voices, the music and the three crowd sounds (all below).

## Cues

| Cue | When it plays |
| --- | --- |
| text blips | One per letter of dialogue. Each character has a pitch and a wave (`VOICES` in `src/ui/view.ts`); robots ring, the speakerphone is band-limited, the duck is silent. |
| `shout` | A shout bubble ("OBJECTION!", "CHART CRIME!"). |
| `press`, `watch`, `tell` | Press a statement; replay it slowly; a tell is caught. |
| `testimony`, `cross` | The Witness Testimony and Cross-Examination banners. |
| `gain`, `update` | Evidence is added, or replaced mid-trial. |
| `hurt`, `gameover` | Credibility is lost; Credibility hits zero. |
| `verdict` | The verdict screen. |
| `gasp`, `uproar` | A lie breaks: the gallery gasps, the witness cries out, and the room murmurs. |
| `applause`, `perfect` | The verdict, and a verdict with full Credibility. |
| `season` | A season's title card. |
| `ring`, `join` | A video call: it rings the first time in a case, and after that somebody only joins. |
| `page` | Picking up an item in the Evidence Drive, or a case file. |
| `gavel` | A ruling from the bench: a line said from the judge's seat that starts with Order, Overruled or Sustained. |
| `lead`, `pin`, `move` | Investigation: a lead is settled, a pin is examined, a door. |
| `tick`, `stamp` | Reconcile and Chart Crimes: a number or part is picked; the crime is stamped. |
| `select`, `confirm`, `cancel`, `nav`, `open`, `pop`, `slack` | Buttons, statement arrows, the Evidence Drive, emoji reactions, Slack messages. |
| `gong`, `squeak`, `static`, `clack` | Triggered by the script itself: a line containing `*GONG*` or `*rings gong*`, `(Squeak.)`, `*crackle*`, or `*clack*` (the War Room's sign flipping back to 0). |
| `cannon`, `boing`, `rewind`, `racks`, `goodnight` | The same, for Series D: a line containing `*fwoomp*` (Dispo's confetti cannon), `*boing*` (Wobble), `*whirr*` (Rewind), `*clunk*` (the warehouse coming back on) or `*click*` (Old Cron's last job). |

## Mixing

Master (with a limiter as a safety net) takes three buses: SFX, UI and Voice (the text blips). The Voice bus ducks while a shout or sting plays. Repeated sounds get a random pitch offset of about ±6% so they do not machine-gun. The Sound setting (Off, Quiet, On) is squared before it becomes a gain, so "Quiet" sounds like half, not like three quarters.

## Replacing a cue with a file

Drop a file named after the cue into `src/assets/audio/`, for example `src/assets/audio/gong.ogg` (`.mp3` and `.wav` also work). It is bundled and played instead of the synth. Anything missing keeps its synthesised sound, the same way missing art falls back to the SVG drawings.

Only use sounds you made or are licensed to ship. Do not use rips from any existing game.

## Voiced callouts

A callout ("OBJECTION!", "HOLD IT!", "WHERE'S THE DENOMINATOR?!") can be shouted in the character's own voice. The clips are generated with Google's Gemini speech models, using the same `GEMINI_API_KEY` in `.env` as the art pipeline.

| Step | Command | What it does | Clips |
| --- | --- | --- | --- |
| 1. See the lines | `npm run voice:list` | Every callout in every case, by speaker, and which clips exist. No key needed | 0 |
| 2. Check the key | `npm run voice:test` | Two takes of "Objection!" in `art-src/voice/`: plain, and with the model's shout tag | 2 |
| 3. Make them | `npm run voice:make` | Generates every missing clip, trims and levels it | 418 in all |
| 4. Listen | `npm run voice:review` | Builds `art-src/voice.html` with a player and a redo command beside each line | 0 |
| 5. Play | `npm run dev` | | |

Redo one line: `npm run voice:make -- --only objection --force`. One speaker: `npm run voice:make -- ada`. After changing the trim or level in `config.mjs`: `npm run voice:pack`.

How it fits together:

- **Lines** are read from the case scripts (`shoutsOf` in `src/engine/walk.ts`), so a new case needs no list: run `voice:make` again and only the new lines are generated.
- **Casting** is in `tools/audio/config.mjs`: one stock voice and one delivery note per speaker. A costume shouts in its wearer's voice. A new speaker must be added to `VOICES` before `voice:make` will run.
- **Files** are `src/assets/audio/voice/<who>/<line>.mp3` (committed). Raw takes stay in `art-src/voice/` (git-ignored).
- **Extra takes.** A callout that a case can play twice or more needs several recordings, so that nobody hears the same one twice in a row (the Five Whys says "BECAUSE!" five times). `TAKES` in `config.mjs` has a delivery note for each extra take. They are packed as `<line>.2.mp3`, `<line>.3.mp3` and so on, and the game plays them in turn. `npm test` fails when a callout has too few, up to five. `--only hold-it` picks every take of a line, and `--only hold-it.3` picks one.
- **In the game**, a callout with a clip plays the clip and holds the bubble until it is said. A callout with no clip keeps the synthesised sting. Clips are fetched one case at a time.

These are new performances in stock voices. Never ask the model to imitate an actor or the delivery of another game, and never use clips ripped from one.

## Loudness

Every clip is packed as a 64 kbit MP3 to a set loudness (`PACK` in `config.mjs`), and its size and loudness are noted in `clips.json`, which `npm test` reads. So a hum and a short laugh seem equally loud. `npm run voice:pack` packs every clip again from the raw takes, free. `npm run sound:levels` plays the effects, voices, music and room tones through the game's own mixer and prints how loud each one is. Run it after you add or change a sound. An effect's own place in the mix is in `TRIM` in `src/ui/audio.ts`.

## Spoken reactions

Most of the cast also gasp, chuckle and hum, and Skyler gives rulings. The lines are in `src/data/reactions.ts`, with a delivery note and a number of takes for each. The one called `broken` is the cry of a witness whose lie has just broken. Everyone whose lie can break has one, and `npm test` checks. `more` lists takes that say something else, and `SOUNDS_LIKE` says which people share a voice. Keep a cry under two seconds. The packer cuts long pauses out of it (`PACK.pauseMs`). `npm run voice:make` records them with the callouts, as `voice/<who>/re-<name>.mp3`. The speech model allows 100 requests a day on the first paid tier. When that runs out, set `GEMINI_TTS_MODEL` to the next model in `MODELS`, and record the whole of one speaker with the same model so that the voice stays the same.

## Lines said word for word

Some lines are read out in full: the captions and the title card that open a season, the exchange when a lie breaks, and the verdict. `src/data/spoken.ts` finds them in the scripts, so there is no list to keep. There are 253 lines and 261 clips, because a verdict that several cases share has several takes. All of them are recorded.

- `npm run voice:make` records them with everything else. Add a speaker to record only theirs, e.g., `npm run voice:make -- narrator`. A run that stops halfway goes on from there the next time. Requests go out one every 6.4 seconds, which suits the first paid tier (10 a minute). On a higher tier set `GEMINI_TTS_EVERY_MS=250`.
- `npm run voice:check` sends each clip to a model that writes down what it hears, and lists the ones that differ from the script. It makes one small paid request for each clip. `--only <names>` checks a few, and `--all` lists every difference, however small. A swear word is always listed, because a clip can say one by accident.
- How each kind of line is said, how a pose changes it, and how to read a file name or a code are in `LINE`, `FACE` and `READ` in `config.mjs`.
- The packer cuts long pauses out of the captions (`PACK.captionPauseMs`), because each one has to fit its picture. `npm test` checks that a season's captions can all be said before the music's hit.
- The files are `voice/<who>/say-<words>-<hash>.mp3`. The hash comes from the words, so a line that changes needs a new recording. `npm test` fails when some of the lines have a recording and others do not.

## The crowd

`npm run crowd:make` mixes the gasp, the murmur and the applause (`src/assets/audio/gasp.mp3`, `uproar.mp3` and `applause.mp3`). It is free. The people in it are the cast's own reactions, and the claps are made from noise. Run it again after you change one of the reactions it uses.

## Music

| Step | Command | What it does |
| --- | --- | --- |
| 1. Make | `npm run music:make` | Asks for one take of every track that has none (paid, about $0.10 each), then cuts the loops |
| 2. Cut again | `npm run music:pack` | Cuts every loop again from the takes. Free |
| 3. Drums | `npm run music:drive` | Writes the drum part of each testimony track (`<track>.drive.mp3`), on the beat of its loop. Free |
| 4. Scenes | `npm run film:music` | Asks for the music of the season scenes (paid, about $0.10 each). With `-- --pack` it only cuts them again, free |

The tracks and what each should sound like are in `TRACKS` in `tracks.mjs`. Takes stay in `art-src/music/game/` (git-ignored). To replace a track, delete its take there and run `npm run music:make -- <track>`. The loops are in `src/assets/audio/music/`, all at the same loudness, and `loops.json` has the length of each. The game needs that length to loop without a gap. A take is never at exactly the tempo that was asked for, so `tempo.mjs` measures it and each loop is cut to whole bars of the measured tempo. After you cut a testimony track again, run step 3 as well.

Describe the instruments and the mood. Never name an artist, a song or another game.
