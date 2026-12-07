/**
 * Casting and delivery for the voiced callouts ("OBJECTION!", "HOLD IT!").
 *
 * The lines themselves are not listed here: the tool reads every callout out of
 * the case scripts, so a new case only needs `npm run voice:make`.
 */

/** Tried in order. The first one this key can use is kept for the whole run. Override with GEMINI_TTS_MODEL. */
export const MODELS = ['gemini-3.8-flash-tts', 'gemini-3.1-flash-tts-preview', 'gemini-2.5-flash-preview-tts'];

/**
 * One stock voice per speaker, keyed by who shouts (a costume shouts in its wearer's voice).
 * `voice` is one of the model's prebuilt voice names. `style` describes the delivery of every line.
 * These are new performances in stock voices. Never ask for an imitation of an actor or of another game.
 */
export const VOICES = {
  ada: {
    voice: 'Kore',
    style:
      'A sharp, confident woman in her late twenties shouting one line across a courtroom to stop the room. Loud, crisp and fast, then a hard stop. No pause before or after, no laughter, no extra words.',
  },
  bea: {
    voice: 'Erinome',
    style:
      'A precise, dry woman in her early thirties, an investment analyst, calling out one line across a quiet data room. Firm and clipped, more certain than loud, the way someone reads out a finding. No pause before or after, no laughter, no extra words.',
  },
  hunter14: {
    voice: 'Puck',
    style:
      'An earnest, slightly nervous man in his mid twenties shouting one line across a noisy open-plan office. Loud and quick, voice nearly cracking with nerve. No pause before or after, no extra words.',
  },
};

/** Added to the style for a callout that is a question ("SAMPLE SIZE?!"). */
export const QUESTION_STYLE = 'Incredulous, rising sharply at the end.';

/** Put the model's <shout> vocal tag in front of the line as well. Try `npm run voice:test` to hear both ways. */
export const USE_SHOUT_TAG = false;

/** Words that stay in capitals when a callout is turned into a spoken line, so they are read as letters. */
export const ACRONYMS = ['ARR', 'SQL', 'Q47'];

/** What is actually spoken, for a callout the model would misread. Keyed by the callout exactly as written in the script. */
export const SAY = {
  'READ THE README!': 'Read the read-me!',
};

/** Loudest sample after packing (1 is full scale), and how much quiet is kept around the shout. */
export const PACK = { peak: 0.9, headMs: 15, tailMs: 70, maxSeconds: 4 };
