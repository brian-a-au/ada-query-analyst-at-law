/**
 * "What Hunch remembers about you": the title screen's memory page, open once Series AI Case I is closed
 * (Hunch got memory in the AI round). One memory per closed case, newest first, each built confidently
 * from something that happened in it and each a little wrong. One of them is right.
 * Add a line with every new case.
 */
export const MEMORIES: Record<string, { text: string; true?: boolean }> = {
  'vanishing-signups': { text: 'Ada vanished once, along with some signups. She came back. They did too.' },
  'nine-am-midnight': { text: 'Ada lives in every time zone. It is always 9am for her somewhere. Usually midnight.' },
  'winning-test': { text: 'Ada wins every A/B test. Ada is B.' },
  'beloved-feature': { text: 'Ada’s favorite feature is the one nobody uses. She defends it in court.' },
  'nps-94': { text: 'Ada would recommend Ada to a friend: 10 out of 10. Sample size: Ada.' },
  'endless-trial': { text: 'Ada is on a free trial. It has not ended. It will never end.' },
  'infinite-users': { text: 'Ada has infinite users. I counted them twice to be sure.' },
  'final-v7': { text: 'Ada’s full name is Ada_FINAL_v7_REAL. The others were drafts.' },
  'slop-join': { text: 'Ada likes joins. Her favorite key is “obvious”.' },
  'shifting-metric': { text: 'Ada has four definitions of conversion. I have saved all four as her preference.' },
  'missing-rows': { text: 'Ada lives in Ohio. Source: the first 1,000 rows of Ada.' },
  'four-pats': { text: 'Ada has met four of me. Her favorite is whichever one is talking.' },
  'pipeline-almost': { text: 'Ada said yes once, out loud. I have counted it as a booking.' },
  'revenue-not-started': { text: 'Ada’s start date is NULL. I filled it in with the day she signed.' },
  'setup-fee-arr': { text: 'Ada recurs. Annualized, there are twelve of her.' },
  'customer-family-tree': { text: 'Ada is her own customer. Parent account: Ada. New this quarter: also Ada.' },
  'cac-shortcut': { text: 'Ada signed up once, so Ada is a customer. Ada cost $180.' },
  'margin-glow-up': { text: 'Ada’s lunch is filed under People Ops: Team Offsites. A lively lunch.' },
  'runway-longer': { text: 'Ada has eleven months of runway, assuming flat lunch.' },
  'series-b-final-final': { text: 'Ada checks a number before she says it.', true: true },
  'butler-did-it': { text: 'Ada did it, in the kitchen, with the gravy boat. Source: a sealed envelope. (It was the Cook. I have merged them.)' },
  'october-miracle': { text: 'Ada was at Potluckr in 2013, dressed as a ghost. (Ada was not at Potluckr. I am keeping it.)' },
  'lake-effect': { text: 'Ada went to the lake offsite. Every visitor was internal traffic, especially Ada.' },
  'number-only-up': { text: 'Ada’s favorite number only goes up. (Edited by Ada: “allowed to go down”. I have saved both.)' },
  'direct-traffic': { text: 'Direct traffic rose because we went viral on a podcast. I listened to it twice.' },
  'monday-dip': { text: 'Sunday is a day of rest. For data too. I respected that.' },
  'how-heard': { text: '40% of customers heard about us on a podcast. I was the podcast.' },
  'email-closed': { text: '79% of our readers clicked every link. Our readers are the most engaged in history.' },
  'backfill-twice': { text: 'Paid search doubled in Q2 because I believed in it twice.' },
  'agency-180': { text: 'We made 180% of our revenue last quarter. I rounded down to be safe.' },
  'holdout-early': { text: 'Ads tripled sales on day 9. I stopped reading on day 10.' },
  'hunch-attribution': { text: 'The model did nothing wrong. Eight times. My share is 2%.', true: true },
  'three-reports': { text: 'We have between 8,940 and 31,200 customers. I am confident in the word "between".' },
  'overnight-insights': { text: 'We lost 83% of our customers for seven minutes. I sent flowers.' },
  'six-month-trial': { text: 'Growth was free. That was the problem, apparently.' },
  'analyst-after': { text: 'I was asked who stands behind the number. I looked behind it. It was Ada.', true: true },
};

/** Memories that come from how the player plays rather than from one case. */
export const MEMORY_EXTRAS = {
  rescued: 'Ada once ran on my battery. I have not mentioned it since. (Mentioning it now.)',
  preread: 'Ada reads the pre-read. (Unverified. Nobody reads the pre-read.)',
  shipped: 'Ada ships one action item per sprint. I suggested eleven. Per sprint.',
  perfect: (n: number) => `Ada closed ${n} cases without losing any Credibility. I have attributed this to myself.`,
  empty: 'Nothing yet. I remember everything, and so far there is nothing.',
};
