import type { View } from '../ui/view';
import { aiCast } from './cast';
import { TITLE_BACKDROP, TITLE_CAST } from './titles';

/**
 * The title screen of a player with no save, written out so that it can be drawn before the cases have arrived
 * (`main.ts`). `app.ts` works the same screen out from the cases: the development server reports an error if the two
 * ever differ, and `npm run play:browser` fails on it.
 */
export const firstTitle = (): Parameters<View['title']> => [
  { key: 'A', cast: TITLE_CAST.A.map((m) => ({ who: aiCast[m.who]!, pose: m.pose })), backdrop: TITLE_BACKDROP.A },
  false,
  'Series A · Guilty Until Proven Significant',
  '0/25',
  ['Series A · Guilty Until Proven Significant', 'Series AI · Presumed Accurate', 'Series B · Generally Accepted Accusations', 'Pre-Seed · Beyond a Reasonable Count'],
  false,
  null,
  '0/31',
  false,
  '',
  '',
  [],
];
