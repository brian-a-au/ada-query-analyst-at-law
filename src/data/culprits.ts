/**
 * The real culprit of each case, in a few words: written on a sticky note on the closed case's file on the
 * case select screen, in the analyst's hand. A spoiler, so it only shows once the case is closed.
 * Add one with every new case (the validator checks).
 */
export const CULPRITS: Record<string, string> = {
  'vanishing-signups': 'a renamed tracking event',
  'nine-am-midnight': 'UTC',
  'winning-test': 'a flood of mobile visitors',
  'beloved-feature': 'a survey of people who stayed',
  'nps-94': 'a pop-up after “I love it”',
  'endless-trial': 'a coupon that never expired',
  'infinite-users': '40,000 load-test accounts',
  'final-v7': 'a formula, typed over',
  'slop-join': 'a join ON vibes',
  'shifting-metric': 'six definitions of conversion',
  'missing-rows': 'a 1,000-row limit',
  'four-pats': 'one customer, four IDs',
  'pipeline-almost': 'a “temporary” report setting',
  'revenue-not-started': 'coalesce() on a date',
  'setup-fee-arr': 'a one-time fee, renamed',
  'customer-family-tree': 'my own report (A.Q.)',
  'cac-shortcut': 'signups as the denominator',
  'margin-glow-up': 'a tag called “offsite”',
  'runway-longer': 'a prepayment, read as monthly',
  'series-b-final-final': 'euros, converted twice',
  'butler-did-it': 'COUNT(*)',
  'october-miracle': 'October. Every October.',
  'lake-effect': 'the staff Wi-Fi',
  'number-only-up': 'a counter that only adds',
  'direct-traffic': 'a redirect that dropped the tags',
  'monday-dip': 'a Sunday still arriving',
  'how-heard': 'an answer already chosen',
  'email-closed': 'a scanner that clicks everything',
  'backfill-twice': 'a retry that appended',
  'agency-180': 'four platforms, one sale',
  'holdout-early': 'a dashboard checked every morning',
  'hunch-attribution': 'a button only buyers could see',
};
