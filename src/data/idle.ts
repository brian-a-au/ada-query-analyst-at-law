/**
 * What a witness says, once per testimony, when the player sits on a statement for a while (`View.setIdle`).
 * A testimony can name its own line (`CrossExam.idle`); otherwise one of the witness's lines here is picked
 * by the testimony's title, so the same testimony always says the same thing.
 */
export const IDLE: Record<string, string[]> = {
  brad: ['Take your time. I am using it to retitle a slide.', 'Silence is a strategy. I have it on a slide. The slide is also silent.'],
  hunch: ['While you think, I have generated eleven theories. Ten are about ducks.', 'Still thinking? I am still confident. One of us should check something.'],
  hunch_slack: ['Hunch is typing…', 'Hunch is typing… Hunch has stopped typing. Hunch is typing again.'],
  bea: ['I have opened a tab for this silence. It is filling up.', 'Take your time. I bill by the request.'],
  sam: ['Is this the part where you present something? I can wait. I have a ticket open.', 'Should I file this pause as a bug or a feature?'],
  topher: ['*taps the gong mallet against his palm* No pressure.', 'Disrupt the silence, Ada. Disrupt it.'],
  topher_mm: ['The Inspector is very patient. The Inspector is checking his phone.', 'Take your time. I have already solved it. It was the butler.'],
  imogen: ['While you think, I could add a feature. Polls for pauses.', 'Tap something. Anything. Engagement is engagement.'],
  topher13: ['I am the cloud. I scale. Waiting also scales.', 'Need a hint? The cloud has every answer. It is still uploading them.'],
  topher_lodge: ['Whenever you are ready. The fire is not going anywhere. It is a gas fire.', 'This is a safe space for pauses. I put it on the agenda.'],
  odalys: ['I printed the silence. Would you like a copy?', 'Every minute you think costs nothing. I checked.'],
  ingrid: ['We call this pause "anticipation". It tested 40% better than "waiting".', 'Take your time. Time is positioning too.'],
  desmond: ['Take your time. I am paid by the hour, and I am very thorough about it.', 'This pause is immaterial. I am still stamping it.'],
  yuki: ['I could have pressed something four times by now. Using shortcuts.', 'Ctrl + Z this silence, please.'],
  val: ['Is that a yes? It sounds like a yes. I am counting it.', 'You are basically done. I can feel it.'],
  tavi: ['Is it my turn to say something? I wrote three things down. In the margin.', 'Should I be sweating? I am sweating. Just in case.'],
  skyler13: ['Take your time. The quick brown fox can wait. It has jumped over worse.', 'Foxes are patient. I read that on a poster. In the break room.'],
  priya_pod: ['Situation: a long pause. Task: fill it. Action: this.', 'Welcome back to the pod. Today we are talking about silence. Ninety minutes.'],
  pat_web: ['I am still here. I cleared my cookies, but I am still here.', 'Is this a loading screen? I bounce from loading screens.'],
  omar: ['Status: waiting. Last modified: just now.', 'Field: patience. Value: high. Validation: none.'],
  mateo: ['How might we feel about this silence? I feel seen.', 'Let us sit with that. In a feelings way.'],
  lena: ['Roughly a minute has passed. Roughly meaning exactly, rounded up.', 'Annualized, this pause is twelve minutes.'],
  kofi: ['I have modelled this pause. In my model you already presented.', 'Tab 15 is for pauses. It is green.'],
  mei: ['On a scale of 1 to 5, how long will you look at that?', 'Take your time. I am timing it.'],
  wren: ['The pipeline ran twice while you were thinking. Both fine.', 'Take your time. The events do.'],
  rhoda: ['Take your time. I have brought enough pastries for a long review.', 'While you think: croissant?'],
  hunter_consult: ['Take your time. I bill in alpaca feed, and feed is cheap.', 'While you think: has anyone read the poster? Anyone?'],
  hunter: ['(frozen) …Sorry, signal. Did you present something? An alpaca is looking at me.', '(an alpaca chews slowly into the camera)'],
  duck: ['(The duck says nothing. It has said nothing for some time. It is very good at this.)'],
  chip: ['Can I put you down as a verbal commit on whatever you are about to say?', 'Take your time. Quarter ends Friday. No pressure. Some pressure.'],
};

const DEFAULT = ['Is this the part where you present something?', 'Take your time. I have nowhere else to be. I do. But take your time.'];

/** The line a witness says if the player stalls during this testimony. */
export function idleLine(witness: string, title: string): string {
  const lines = IDLE[witness] ?? DEFAULT;
  let h = 0;
  for (const ch of title) h = (h * 31 + ch.charCodeAt(0)) | 0;
  return lines[Math.abs(h) % lines.length]!;
}
