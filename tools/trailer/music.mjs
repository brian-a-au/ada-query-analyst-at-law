// Asks Gemini's music model for takes of the trailer's score. This is a PAID call ($0.10 a take in December 2026):
// run it only when the owner asks. Takes go to art-src/music/ (git-ignored); the chosen one is packed as
// tools/trailer/score.mp3, which render.mjs uses in place of the synthesised score.js.
//
//   node --env-file=.env tools/trailer/music.mjs <take> [<take>...]   band, noir, groove, funk, big (see TAKES)
import { mkdirSync, readFileSync, writeFileSync, existsSync } from 'node:fs';
import { execFileSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import { dirname, resolve } from 'node:path';

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), '../..');
const OUT = resolve(ROOT, 'art-src/music');
const MODEL = 'lyria-4';

// The cuts in film.js, said in words. 120 beats a minute, so every time below is on a beat.
const SHAPE = `Exactly 74 seconds long, exactly 120 BPM in 4/4, D minor. Instrumental only, no vocals, no speech.
[0:00 - 0:07] Intro: a quiet office on a Monday morning. Sparse, sly, almost nothing: a soft tick and a few low notes.
[0:07 - 0:16] Build: a big hit exactly at 0:07, then suspense tightens, with hits at 0:09, 0:11 and 0:13, and a riser into 0:16.
[0:16 - 0:28] Drop: the heroic main theme arrives in full at 0:16. Confident, punchy, fun, very catchy.
[0:28 - 0:34] Break: one huge hit exactly at 0:28, then the band falls away to almost nothing, comic and stunned, and builds back.
[0:34 - 0:51] Groove: the theme returns as a driving, playful groove. Busy rhythm section, room for sound effects on top.
[0:51 - 0:57] Climb: one big accented chord every second, six in all, each higher than the last.
[0:57 - 1:01] Three hard stabs with stops between them, at 0:57, 0:58.5 and 0:59.5.
[1:01 - 1:04] Fast rising run that cuts off dead at 1:04.
[1:04 - 1:08] Complete silence.
[1:08 - 1:14] Finale: the main theme's last phrase, huge and triumphant, with a final button chord at 1:11 that rings out.`;
const PRO = 'A professional trailer score for a comedy courtroom video game about data analysts. Witty, energetic, polished, live-sounding, with a memorable tune. Original music.';
const TAKES = {
  band: { ref: true, text: `${PRO} Rearrange the attached sketch for a real band and keep its timing, stops and structure exactly: brass section, electric guitar, slap bass, live drums, organ and strings.` },
  noir: { ref: true, text: `${PRO} Rearrange the attached sketch as a swaggering detective caper and keep its timing, stops and structure exactly: upright bass, muted trumpets, bongos, vibraphone, tremolo guitar, tight live drums, big band brass on the hits.` },
  groove: { ref: true, text: `${PRO} Rearrange the attached sketch as brassy courtroom funk and keep its timing, stops, silences and structure exactly: slap bass, wah guitar, clavinet, tight horn section playing the tune, crisp live drums, dramatic orchestral hits. Make the tune a real earworm.` },
  funk: { text: `${PRO} Style: brassy courtroom funk. Slap bass, wah guitar, clavinet, tight horn section, live drums, dramatic orchestral hits.` },
  big: { text: `${PRO} Style: dramatic and heroic like a courtroom showdown, played for laughs. Fast driving strings, bold brass melody, rock drums, electric bass, harpsichord and pipe organ flourishes.` },
};

mkdirSync(OUT, { recursive: true });
const names = process.argv.slice(2);
if (!names.length || names.some((n) => !TAKES[n])) { console.error(`Which takes? ${Object.keys(TAKES).join(', ')}`); process.exit(1); }

async function take(name) {
  const file = resolve(OUT, `${name}.wav`);
  if (existsSync(file)) return console.log(`${name}: already made (delete ${file} to pay for another)`);
  const t = TAKES[name];
  const input = [{ type: 'text', text: `${t.text}\n\n${SHAPE}` }];
  if (t.ref) {
    execFileSync('ffmpeg', ['-loglevel', 'error', '-y', '-i', resolve(ROOT, 'trailer-out/score.wav'), '-t', '74', '-af', 'loudnorm=I=-16:TP=-1.5', '-ar', '48000', '-b:a', '192k', resolve(OUT, `sketch-${name}.mp3`)]);
    input.push({ type: 'audio', mime_type: 'audio/mpeg', data: readFileSync(resolve(OUT, `sketch-${name}.mp3`)).toString('base64') });
  }
  const res = await fetch('https://generativelanguage.googleapis.com/v1beta/interactions', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', 'Api-Revision': '2026-05-20', 'x-goog-api-key': process.env.GEMINI_API_KEY },
    body: JSON.stringify({ model: MODEL, input: t.ref ? input : input[0].text, response_format: { type: 'audio', mime_type: 'audio/wav' } }),
    signal: AbortSignal.timeout(400000),
  });
  const j = await res.json();
  if (!res.ok) return console.error(`${name}: HTTP ${res.status} ${JSON.stringify(j.error ?? j).slice(0, 500)}`);
  const parts = (j.steps ?? []).filter((s) => s.type === 'model_output').flatMap((s) => s.content ?? []);
  const audio = parts.filter((p) => p.type === 'audio').at(-1);
  if (!audio) return console.error(`${name}: no audio came back. ${JSON.stringify(j).slice(0, 500)}`);
  writeFileSync(file, Buffer.from(audio.data, 'base64'));
  writeFileSync(resolve(OUT, `${name}.txt`), parts.filter((p) => p.type === 'text').map((p) => p.text).join('\n'));
  console.log(`${name}: ${audio.mime_type}, ${execFileSync('ffprobe', ['-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', file]).toString().trim()} seconds`);
}
await Promise.all(names.map((n) => take(n).catch((e) => console.error(`${n}: ${e.message}`))));
