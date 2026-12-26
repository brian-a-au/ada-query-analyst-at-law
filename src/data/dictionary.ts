/**
 * The Data Dictionary: one entry per case, unlocked by closing it.
 * Each entry names the real-world data problem the case was about.
 */
export interface DictEntry {
  term: string;
  def: string;
}

export const DICTIONARY: Record<string, DictEntry> = {
  'vanishing-signups': { term: 'Instrumentation', def: 'The code that tells your dashboard what happened. Rename an event without telling anyone, and what happened is "nothing".' },
  'nine-am-midnight': { term: 'UTC', def: "The one timezone every server agrees on and no person lives in. Every daily number is somebody's yesterday." },
  'winning-test': { term: "Mix shift (Simpson's paradox)", def: 'Winning in every segment and losing overall, because the mix of segments changed. Named after a statistician, not the cartoon.' },
  'beloved-feature': { term: 'Survivorship bias', def: 'Asking only the customers who stayed why nobody is leaving.' },
  'nps-94': { term: 'Sampling bias', def: 'A survey that only appears after you click "I love this product" will find a great deal of love.' },
  'endless-trial': { term: 'Confounder', def: 'The thing nobody put on the chart that explains the chart. Often a "temporary" coupon.' },
  'infinite-users': { term: 'Test data', def: 'Accounts made to test the system. Forty thousand users at asdf.com are not a growth story.' },
  'final-v7': { term: 'Hard-coded cell', def: 'A number typed over a formula at midnight. It is correct for exactly one meeting.' },
  'slop-join': { term: 'Fan-out', def: 'Join to a table with many matching rows and every total quietly multiplies. Revenue did not double. The rows did.' },
  'shifting-metric': { term: 'Semantic layer', def: 'One place where "conversion" is defined once, so it cannot mean three things in one meeting.' },
  'missing-rows': { term: 'Truncation', def: 'Reading the first 1,000 rows and reporting on all 48 million. Always say how much you read.' },
  'four-pats': { term: 'Identity resolution', def: 'Working out that the web visitor, the app user, the caller and the CRM contact are one Patrick. Match on email and phone, never on "Smith".' },
  'revenue-not-started': { term: 'Revenue recognition', def: 'Revenue counts when the service is delivered, not when the contract is signed. A kickoff call in November is not September revenue.' },
  'setup-fee-arr': { term: 'ARR', def: 'Annual recurring revenue. The R is doing all the work: a fee charged once does not recur, whatever Marketing names it.' },
  'customer-family-tree': { term: 'Account hierarchy', def: 'Which accounts are really one customer. Without a parent ID, one renewal can look like a new logo and three lost customers.' },
  'cac-shortcut': { term: 'Denominator', def: 'The number underneath. Change it from signups to paying customers and a miracle turns back into a business.' },
  'margin-glow-up': { term: 'Cost of revenue', def: 'What it costs to deliver the product. If the cloud bill is filed under Team Offsites, the margin is lying politely.' },
  'runway-longer': { term: 'Cash vs. accrual', def: 'Accrual spreads a cost over the months it covers. Cash leaves on the day you pay. Runway is measured in cash.' },
  'series-b-final-final': { term: 'Units', def: 'A column called "amount" is a question, not an answer. Put the currency in the name, and convert exactly once.' },
  'butler-did-it': { term: 'Distinct count', def: 'Count people, not taps. Someone who changes their mind is still one person, and only their last answer counts.' },
  'october-miracle': { term: 'Seasonality', def: 'Some weeks are big every year. Before you call it growth, draw last year on the same chart.' },
  'lake-effect': { term: 'Internal traffic', def: 'Your own staff using your own product. Count them separately, or your biggest fans will turn out to be you.' },
  'number-only-up': { term: 'Vanity metric', def: 'A number that can only go up. It feels wonderful and cannot warn you about anything. Count the people who came back.' },
  'direct-traffic': { term: 'Direct traffic', def: 'Every visit that arrives with no tags. Some of those people typed your name. The rest lost their tags on the way, and the report cannot tell you which.' },
  'monday-dip': { term: 'Complete through', def: 'The last moment a dataset is known to be whole. Anything after it is still arriving, however final the chart looks.' },
  'how-heard': { term: 'Default bias', def: 'People tend to keep whatever is already selected. A pre-filled answer gets counted as a choice.' },
  'email-closed': { term: 'Bot click', def: 'A click made by software, not a person, such as an email security scanner checking every link. Filter them out before any model sees them.' },
  'hunch-attribution': { term: 'Selection bias', def: 'A result that only describes who was allowed into the data. "100% of users became customers" may only mean that only customers could be users. Ask who is missing, and what happened first.' },
  'holdout-early': { term: 'Peeking', def: 'Checking a test before its planned end and stopping on a good day. Check often enough and noise will look like a win. Write the end date down before the start.' },
  'agency-180': { term: 'De-duplication', def: 'Counting each order once, however many sources claim it. Four platforms can each report the same sale; the bank only saw it once.' },
  'backfill-twice': { term: 'Idempotent', def: 'A job that gives the same result however many times it runs. Replace a date range or merge on a key; never just append.' },
  'three-reports': { term: 'Context', def: 'What a number needs before it means anything: what the words mean, and which tables are dead. Most of it is in somebody\'s head, or in #lunch.' },
  'overnight-insights': { term: 'Consistent read', def: 'Everybody who reads a table sees one finished version of it, and never the middle of a change. Read it halfway through and you will find a disaster, or a miracle.' },
  'six-month-trial': { term: 'Guardrail', def: 'The second half of a goal. It says what must not get worse while the first number gets better. If nobody writes it down, nobody is watching it.' },
  'analyst-after': { term: 'Independent sources', def: 'Two sources that did not read each other. Copies of one number are one source, however many there are.' },
  'pipeline-almost': { term: 'Verbal commit', def: 'A deal is closed when it is signed. Before that it is a feeling with a forecast category.' },
};

/** Unlocked only when every case is closed. */
export const SECRET_ENTRY: DictEntry = { term: 'Duck', def: '🦆 Reacts to every message. Nobody knew who it was. It was Hunch. It was always Hunch.' };

/** How a closed case is graded, by Credibility left (index 0 is unused). */
export const RATINGS = ['', 'Vibes-based', 'Anecdotal', 'Needs a bigger sample', 'Directionally correct', 'Statistically significant'];
