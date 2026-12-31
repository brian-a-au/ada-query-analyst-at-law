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
    // The spoken reactions (src/data/reactions.ts) are not shouted.
    react: 'A bright, quick-witted woman in her late twenties, talking to herself at her desk. Close to the microphone, natural. Only the one word or sound, nothing before or after.',
  },
  bea: {
    voice: 'Erinome',
    style:
      'A precise, dry woman in her early thirties, an investment analyst, calling out one line across a quiet data room. Firm and clipped, more certain than loud, the way someone reads out a finding. No pause before or after, no laughter, no extra words.',
    react: 'A precise, dry woman in her early thirties, an investment analyst reading a spreadsheet. Close to the microphone, quiet and natural. Only the one word or sound, nothing before or after.',
  },
  // The next six, and everybody after them, only react (src/data/reactions.ts): a gasp, a chuckle, one word. They are spoken, not shouted.
  skyler: { voice: 'Charon', style: 'A composed, dry-witted man of about forty presiding over a meeting as if it were a courtroom. Close to the microphone, natural and unhurried. Only the one word or sound, nothing before or after.' },
  brad: { voice: 'Fenrir', style: 'A brash, likeable salesman in his thirties, full of confidence. Close to the microphone, natural. Only the one word or sound, nothing before or after.' },
  elliot: { voice: 'Iapetus', style: 'A gentle, patient former teacher in his fifties with a dry sense of humour. Close to the microphone, soft and natural. Only the one word or sound, nothing before or after.' },
  hunch: { voice: 'Leda', style: 'A tiny, relentlessly cheerful robot assistant, high-pitched, bright and a little too eager. Only the one word or sound, nothing before or after.' },
  ingrid: { voice: 'Gacrux', style: 'A grand, charismatic marketing chief in her sixties who treats every meeting as a stage. Close to the microphone, rich and theatrical. Only the one word or sound, nothing before or after.' },
  hunter_consult: { voice: 'Puck', style: 'An easygoing, sunny man in his late thirties who left an office job for a farm and is glad of it. Close to the microphone, relaxed and warm. Only the one word or sound, nothing before or after.' },
  // Everybody else reacts too, and cries out when their lie breaks (`broken`).
  observer: { voice: 'Algenib', style: 'A wealthy, impatient investor in his fifties with a low, polished voice. Close to the microphone, natural. Only the word or words given, nothing before or after.' },
  topher: { voice: 'Sadachbia', style: 'A loud, breezy startup founder in his early thirties who believes every word he says. Close to the microphone, natural. Only the word or words given, nothing before or after.' },
  marge: { voice: 'Vindemiatrix', style: 'A warm, unhurried Nigerian-American office manager in her fifties who has seen everything. Close to the microphone, natural. Only the word or words given, nothing before or after.' },
  skyler14: { voice: 'Charon', style: 'A nervous, hopeful junior product manager in his mid twenties, lighter and quicker than he will sound later in life. Close to the microphone, natural. Only the word or words given, nothing before or after.' },
  wren: { voice: 'Autonoe', style: 'A calm, dry data engineer in her early thirties who has been on call all night. Close to the microphone, natural. Only the word or words given, nothing before or after.' },
  sam: { voice: 'Zubenelgenubi', style: 'A scruffy, sleepy software engineer in his late twenties. Close to the microphone, natural. Only the word or words given, nothing before or after.' },
  lena: { voice: 'Pulcherrima', style: 'An elegant, commanding chief financial officer in her fifties. Close to the microphone, natural. Only the word or words given, nothing before or after.' },
  odalys: { voice: 'Sulafat', style: 'A precise, sharp Cuban-American finance controller in her forties. Close to the microphone, natural. Only the word or words given, nothing before or after.' },
  mateo: { voice: 'Achird', style: 'A gentle, earnest Peruvian researcher in his late twenties. Close to the microphone, natural. Only the word or words given, nothing before or after.' },
  mika: { voice: 'Zephyr', style: 'A bubbly product marketer in her early twenties, full of energy. Close to the microphone, natural. Only the word or words given, nothing before or after.' },
  remi: { voice: 'Umbriel', style: 'A soft-spoken, careful data scientist in his mid twenties. Close to the microphone, natural. Only the word or words given, nothing before or after.' },
  rhoda: { voice: 'Aoede', style: 'A warm, upbeat advertising account director in her forties. Close to the microphone, natural. Only the word or words given, nothing before or after.' },
  priya: { voice: 'Despina', style: 'An earnest, slightly stressed product manager in her early thirties. Close to the microphone, natural. Only the word or words given, nothing before or after.' },
  chip: { voice: 'Orus', style: 'A booming, charming sales lead in his forties. Close to the microphone, natural. Only the word or words given, nothing before or after.' },
  sade: { voice: 'Gacrux', style: 'A warm, grounded Nigerian-British woman in her fifties, head of customer success. Not theatrical. Close to the microphone, natural. Only the word or words given, nothing before or after.' },
  val: { voice: 'Laomedeia', style: 'A fast, confident Colombian-American account executive in her thirties. Close to the microphone, natural. Only the word or words given, nothing before or after.' },
  tavi: { voice: 'Callirrhoe', style: 'A bright, quick, curious twenty-year-old intern with a light, androgynous voice. Close to the microphone, natural. Only the word or words given, nothing before or after.' },
  mei: { voice: 'Achernar', style: 'A precise, bright researcher in her mid twenties. Close to the microphone, natural. Only the word or words given, nothing before or after.' },
  theo: { voice: 'Sadaltager', style: 'An endlessly enthusiastic machine learning engineer in his late twenties. Close to the microphone, natural. Only the word or words given, nothing before or after.' },
  evie: { voice: 'Kore', style: 'A brisk, dry Black British woman in her early forties who grades things for a living. Close to the microphone, natural. Only the word or words given, nothing before or after.' },
  dana: { voice: 'Despina', style: 'A calm, precise designer in her late twenties. Close to the microphone, natural. Only the word or words given, nothing before or after.' },
  desmond: { voice: 'Schedar', style: 'A dignified, old-fashioned Jamaican-British auditor in his sixties. Close to the microphone, natural. Only the word or words given, nothing before or after.' },
  omar: { voice: 'Enceladus', style: 'A tired, kind Lebanese-American operations lead in his forties. Close to the microphone, natural. Only the word or words given, nothing before or after.' },
  kofi: { voice: 'Algieba', style: 'A measured, thoughtful Ghanaian-British analyst in his thirties. Close to the microphone, natural. Only the word or words given, nothing before or after.' },
  yuki: { voice: 'Achernar', style: 'A shy, very young finance analyst in a first job, quiet and high. Close to the microphone, natural. Only the word or words given, nothing before or after.' },
  pat: { voice: 'Zubenelgenubi', style: 'An ordinary, friendly customer in their thirties. Close to the microphone, natural. Only the word or words given, nothing before or after.' },
  // The agents of Series D.
  max: { voice: 'Fenrir', style: 'A sporty, booming robot coach, all energy, slightly metallic. Only the word or words given, nothing before or after.' },
  dispo: { voice: 'Zephyr', style: 'A small, round, over-excited party robot, high and fizzy. Only the word or words given, nothing before or after.' },
  aplus: { voice: 'Laomedeia', style: 'A small, chirpy robot that praises everything, like a very keen school prefect. Only the word or words given, nothing before or after.' },
  sudo: { voice: 'Rasalgethi', style: 'An extremely polite robot butler, refined and smooth. Only the word or words given, nothing before or after.' },
  echo: { voice: 'Aoede', style: 'A smooth, flattering robot with a soft, glassy voice. Only the word or words given, nothing before or after.' },
  hunchlet: { voice: 'Leda', style: 'A minuscule robot, higher and squeakier than any person. Only the word or words given, nothing before or after.' },
  // The scenes that open a season, and nothing else: somebody outside the story.
  narrator: { voice: 'Alnilam', style: 'A dry, warm storyteller opening an episode of a courtroom comedy. Low, unhurried and deadpan, with a small smile.' },
  hunter14: {
    voice: 'Puck',
    style:
      'An earnest, slightly nervous man in his mid twenties shouting one line across a noisy open-plan office. Loud and quick, voice nearly cracking with nerve. No pause before or after, no extra words.',
    react: 'An earnest, slightly nervous man in his mid twenties, talking to himself at his desk. Close to the microphone, natural. Only the word or words given, nothing before or after.',
  },
};

/**
 * Callouts that come up again and again, with a delivery note for each extra take (the first take has none). The game
 * plays the takes in turn. A callout a case can play twice or more needs at least two; `npm test` checks. Each take
 * must also work alone: a player may hear them in any order after a game over.
 */
const HOLD = [
  'This time quick and sharp, a snap interruption.',
  'This time with a rising, suspicious edge, as if something just did not add up.',
  'This time lower and slower, very sure of it, with weight on both words.',
  'This time bright and eager, having just spotted something.',
  'This time exasperated, for the hundredth time today.',
  'This time amused, almost smiling, but still loud.',
  'This time urgent, the loudest of all, stretching the first word.',
];
const BECAUSE = [
  'This time a little faster and more certain, building on the last answer.',
  'This time stretching the second syllable, enjoying it.',
  'This time low, intense and deliberate, closing in on the real answer.',
  'This time triumphant, the loudest of all, the final answer.',
];
const DECLINED = ['This time brisk and cheerful, as if clicking a button.', 'This time slow and final, enjoying each syllable.'];
const AGAIN = 'This time harder and faster, with more attack on the first syllable.';
export const TAKES = {
  'ada/hold-it': HOLD,
  'hunter14/hold-it': HOLD.slice(0, 6),
  'ada/because': BECAUSE,
  'hunter14/because': BECAUSE,
  'bea/contradiction': [
    'This time quieter and colder, almost pleased.',
    'This time quick and flat, like ticking a box.',
    'This time stretching the word syllable by syllable.',
    'This time the loudest and sharpest of all, the last word on the matter.',
  ],
  'brad/contradiction': [AGAIN, 'This time delighted, almost singing it.'],
  'skyler14/contradiction': [AGAIN, 'This time surprised that he was right.'],
  'ada/meeting-declined': DECLINED,
  'hunter14/meeting-declined': DECLINED,
  'ada/objection': [AGAIN, 'This time stretching the middle syllable, grand and theatrical.', 'This time low, controlled and dangerous, then a hard stop.'],
  'ada/does-not-tie-out': [AGAIN],
  'ada/sample-size': [AGAIN],
  'ada/it-was-already-chosen': ['This time slower, landing hard on the word already.'],
  'hunter14/recount': [AGAIN],
  // The verdicts that several cases share ("Not guilty!"). Their clips are named by their words too, so these are matched by who and what.
  'skyler: Not guilty!': ['This time quicker and brighter, pleased with it.', 'This time slow and grand, enjoying each word.', 'This time matter-of-fact, already thinking about lunch.', 'This time warm, truly glad.'],
  'skyler: Case closed!': ['This time slower, and relieved.'],
  'observer: Reconciled!': ['This time surprised, against his own expectations.', 'This time slow and satisfied, syllable by syllable.', 'This time brisk, closing a folder.'],
  'marge: Not guilty!': ['This time amused, like telling children that dinner is ready.'],
  'ada/chart-crime': ['This time scandalised, as if reporting a real crime.'],
};

/**
 * The lines that are said word for word (`src/data/spoken.ts`): how each kind is said, added to who is saying it. A pose
 * says what the face is doing, so the voice does the same.
 */
export const LINE = {
  opening: 'Reading one caption over a slow picture. Clear, at a brisk talking pace with no long pauses, and a dry landing on the last words.',
  proof: 'In a mock courtroom, laying out the piece of evidence that proves the witness wrong. Quick, crisp and sure, enjoying it, at a lively talking pace. Not shouted.',
  answer: 'In a mock courtroom, one second after their own testimony fell apart. A comic performance, big but believable, at a lively talking pace.',
  verdict: 'Giving the verdict from the bench to a full room. Loud, clear and final, with weight on every word.',
  aside: 'A dry remark after the verdict, quieter, with a perfectly straight face.',
};
export const FACE = {
  shock: 'Aghast, the voice jumping up.',
  sweat: 'Nervous, caught out and talking fast.',
  happy: 'Bright and pleased.',
  smug: 'Dry and a little pleased with themselves.',
  think: 'Slower, working it out.',
  glitch: 'Glitching, flat and too fast, like a machine that is failing.',
  sorry: 'Small and sheepish.',
};

/** What the speech model reads in place of something a person would not say letter by letter. Tried in order. */
export const READ = [
  ['FINAL_v7_REAL_USE_THIS.xlsx', 'Final, version seven, real, use this, dot X L S X'],
  ['customers_final_v2_USE_THIS', 'customers, final, version two, use this'],
  ['coalesce(service_start_date, signed_date)', 'coalesce: service start date, signed, date'],
  [/#([a-z]+)-([a-z]+)/g, 'the $1 $2 channel'],
  [/#([a-z]+)/g, 'the $1 channel'],
  ['@potluckr.com', 'at potlucker dot com'],
  ['Potluckr', 'Potlucker'],
  [/\bSade\b/g, 'Shah-day'],
  [/\bHalden\b/g, 'Hallden'],
  [/\bRemi\b/g, 'Remy'],
  ["Brightwell's scanner", "Brightwell's, scanner"],
  ['at asdf.com', 'at A S D F dot com'],
  [/\basdfs\b/g, 'A S D Fs'],
  [/\basdf\b/g, 'A S D F'],
  ['555-0142', 'five five five, oh one four two'],
  ['LinkGuard/3.1', 'Link Guard, three point one'],
  ['$12.0M', 'twelve million dollars'],
  ['SETUP-FEE-01', 'setup fee oh one'],
  [/ACC-0(\d)(\d\d)/g, 'account $1 $2'],
  ['a7f3', 'A seven F three'],
  ['HUSTLE100', 'Hustle one hundred'],
  ['TODO: prepayments??', 'To do: prepayments?'],
  ['NULL', 'null'],
  [/!!+/g, '!'],
];

/** Added to the style for a callout that is a question ("SAMPLE SIZE?!"). */
export const QUESTION_STYLE = 'Incredulous, rising sharply at the end.';

/** Put the model's <shout> vocal tag in front of the line as well. Try `npm run voice:test` to hear both ways. */
export const USE_SHOUT_TAG = false;

/** Words that stay in capitals when a callout is turned into a spoken line, so they are read as letters. */
export const ACRONYMS = ['ARR', 'SQL', 'Q47'];

/** What is actually spoken, for a callout the model would misread. Keyed by the callout exactly as written in the script. */
export const SAY = {
  'READ THE README!': 'Read the read-me!',
  'THEIR IT CLICKED IT!': 'Their I.T. clicked it!',
};

/**
 * Packing: how loud a callout and a spoken reaction are (LUFS, the loudest 400 milliseconds), the highest a sample may go
 * (1 is full scale), how much quiet is kept around the sound, and the longest pause left inside a cry and inside a caption. `npm run sound:levels` measures them in the game's mix.
 */
export const PACK = { callout: -11.5, reaction: -16, line: -15, peak: 0.92, headMs: 15, tailMs: 70, pauseMs: 120, captionPauseMs: 400, maxSeconds: 4 };
