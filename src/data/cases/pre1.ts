import type { Case, ChartView, Spot } from '../../engine/types';
import { cast } from '../cast';

/**
 * Pre-Seed, Case -2: The Case of the October Miracle. Halloween Week, 2013.
 * Potlucks tripled in October and fell the week after. Topher credits his orange
 * button for the rise and blames Skyler's two-letter fix for the fall.
 *
 * Nothing broke. Potlucks triple every October and come back down the first week
 * of November: Topher wrote the same "breakthrough" to investors a year earlier.
 * The drop began on Friday morning, hours before the fix shipped.
 * No gong, no neon sign and no mug yet: those arrive in 2014 (Case 0).
 */

const SPOTS: Record<string, Spot> = { marge13: 'judge', topher13: 'prosecution', skyler13: 'cocounsel' };

const WEEKS = ['Sep wk 1', 'Sep wk 3', 'Oct wk 1', 'Oct wk 3', 'Halloween wk', 'Nov (pace)'];
const NOW = [2000, 2100, 3100, 4600, 6000, 2000];
const INDEX_13 = [100, 105, 155, 230, 300, 100];
const INDEX_12 = [100, 104, 152, 228, 300, 108];

const potlucks = (v: ChartView) =>
  v.show === 'yoy'
    ? [
        { name: '2013 (its September = 100)', values: INDEX_13, color: '#ff922b' },
        { name: '2012 (its September = 100)', values: INDEX_12, color: '#74c0fc' },
      ]
    : [{ name: 'Potlucks hosted per week, 2013', values: NOW, color: '#ff922b' }];

export const pre1: Case = {
  id: 'october-miracle',
  number: 22,
  label: '−2',
  season: 'X',
  set: 'potluckr13',
  title: 'The Case of the October Miracle',
  tagline: 'Halloween Week, 2013. Potlucks tripled in a month and fell in a day. Somebody changed two letters.',
  player: 'hunter13',
  sidekick: 'hunter13',
  spots: SPOTS,
  cast,
  evidence: {
    potlucks: {
      id: 'potlucks',
      name: 'Potlucks Hosted',
      icon: '📈',
      summary: 'Potlucks hosted each week, from the events table.',
      detail: 'Potlucks hosted each week, September to now. This November is three days of counting, written as a weekly pace.\n\nYou can re-cut this chart: this year alone, or this year against last year.',
      chart: {
        controls: [{ id: 'show', label: 'Show', options: [{ id: 'now', label: '2013 only' }, { id: 'yoy', label: '2013 and 2012' }] }],
        labels: WEEKS,
        series: potlucks,
        note: (v) => (v.show === 'yoy' ? 'Both years triple by Halloween and are back down in the first week of November.' : '2013: 2,000 a week in September, 6,000 in Halloween week. November is on pace for 2,000.'),
      },
    },
    update12: {
      id: 'update12',
      name: 'Investor Update, November 2012',
      icon: '✉️',
      pic: 'investor_update_2012',
      summary: "Last year's good news. Filed by Marguerite.",
      detail: 'POTLUCKR · INVESTOR UPDATE · November 2012\n\n"October was a BREAKTHROUGH. Potlucks hosted tripled: 600 a week to 1,800."\n"We have cracked it. This is the inflection."\n\nPS: "November is looking soft. Probably a blip."\n\nSigned: T. Blaze, Chief Vision Officer.',
    },
    release: {
      id: 'release',
      name: 'Release Notes, November 1',
      icon: '🚀',
      summary: "Skyler's fix.",
      detail: 'RELEASE · Friday, November 1 · 5:40 PM\n\n• Fixed typo on the RSVP button: "RVSP" → "RSVP" (Skyler)\n\nFiles changed: 1. Letters changed: 2.\nReviewed by: Hunter ("fine. it is Friday though.")',
    },
    daily: {
      id: 'daily',
      name: 'Daily Log',
      icon: '🗒️',
      summary: 'Potlucks hosted, counted every evening by Marguerite.',
      detail: 'POTLUCKS HOSTED, BY DAY\n\nWed Oct 30 ........ 1,105\nThu Oct 31 ........ 1,412   (Halloween)\nFri Nov 1 ......... 388\n   of which before 5:00 PM: 371\nSat Nov 2 ......... 240\nSun Nov 3 ......... 214',
    },
    ledger: {
      id: 'ledger',
      name: "Marguerite's Petty Cash Ledger",
      icon: '📒',
      pic: 'petty_cash',
      summary: 'What the office buys, and when.',
      detail: 'PETTY CASH · recurring\n\nLast week of October: candy, 3 bags (2011, 2012, 2013)\nFourth week of November: turkey fryer rental (2011, 2012)\nThird week of December: nothing. Office closed. (2011, 2012)\n\n"It is the same every year, dear. I buy the candy in September. It is cheaper."',
    },
    button: {
      id: 'button',
      name: 'Orange Button Report',
      icon: '🟠',
      summary: 'How the new Share button did in its first month.',
      detail: 'SHARE BUTTON (orange) · October\n\nShipped: October 1\nTimes pressed: 212\nPotlucks created from a share: 9\n\nColor chosen by: T. Blaze ("orange converts").',
    },
    ballot: {
      id: 'ballot',
      name: 'Costume Contest Ballot',
      icon: '🗳️',
      pic: 'costume_ballot',
      summary: 'Halloween Week. Counted by Marguerite.',
      detail: 'HALLOWEEN WEEK · BEST COSTUME\n\nThe Cloud ................ 1 vote (T. Blaze)\nHashtag .................. 3\nFox ...................... 5\nA bookkeeper in a hat .... 30\n\nCounted by: M. Okoro. "I did not vote for myself, dear. I did not need to."',
    },
  },
  startingEvidence: ['potlucks', 'release', 'button', 'ledger', 'ballot'],
  steps: [
    { t: 'scene', spot: 'overview', set: 'party' },
    { t: 'narrate', text: 'The Series B closing party, a little later. Hunter is in from the alpaca farm for the evening, and Brad has asked him whether it was always like this.' },
    { t: 'narrate', text: '"Like this?" says Hunter. "Worse. The loser did the dishes. Sit down. It is Halloween, 2013. Well. The Monday after."' },

    // The 2013 office's own picture: the plain bullpen picture is 2014, with the gong and the wall counter.
    { t: 'scene', spot: 'witness', set: 'potluckr13' },
    { t: 'narrate', text: 'Potluckr. Monday, November 4, 2013. Topher has declared Halloween Week, so everyone is still in costume. Nobody knows when the week ends.' },
    { t: 'say', who: 'topher13', pose: 'happy', text: 'October! Potlucks TRIPLED! Six thousand a week! I shipped one orange button and the world changed!' },
    { t: 'say', who: 'topher13', pose: 'shock', text: 'Then on Friday Skyler shipped a "fix". And this morning the number is back where it started. He broke the miracle.' },
    { t: 'say', who: 'skyler13', pose: 'sweat', text: 'It was a typo. The button said RVSP. I changed two letters. ...Maybe they were important letters.' },
    { t: 'say', who: 'marge13', pose: 'think', text: "It is two o'clock, dear, and I have a ledger to close. We settle it now. Loser washes the casserole dishes. All of them." },
    { t: 'say', who: 'hunter13', pose: 'think', text: '(I am dressed as a hashtag. Nobody here knows what it is for yet. Skyler is dressed as a fox and looks like he would rather be one.)' },
    { t: 'say', who: 'hunter13', text: '(Two letters did not cost four thousand potlucks. Something else happened. Or nothing did.)' },

    {
      t: 'chartcrime',
      who: 'topher13',
      prompt: 'Exhibit A. The Orange Button Effect. Look at that slope, Hunter. It has everything. Go on, tell me what is missing.',
      slide: {
        title: 'THE ORANGE BUTTON EFFECT',
        kind: 'line',
        x: ['Oct wk 1', 'Oct wk 2', 'Oct wk 3', 'Halloween wk'],
        y: [3100, 3900, 4600, 6000],
        yTo: 7000,
        labels: true,
        arrow: 'up',
        foot: 'Source: the events table. Weeks chosen by T. Blaze.',
      },
      answer: ['xaxis', 'foot'],
      crime: 'Cherry-picked window',
      fixed: {
        title: 'THE SAME CHART, WITH THE WEEKS AROUND IT',
        kind: 'line',
        x: WEEKS,
        y: NOW,
        yTo: 7000,
        labels: true,
        foot: 'Source: the events table. Every week since September.',
      },
      fixedNote: 'Four weeks of climbing. The weeks before and the week after were left off.',
      onCorrect: [
        { t: 'say', who: 'hunter13', pose: 'point', text: 'Your chart starts on October 1st and stops on Halloween. Four weeks. The week after is not on it.' },
        { t: 'say', who: 'topher13', pose: 'smug', text: 'I showed the good part. That is called storytelling.' },
        { t: 'say', who: 'marge13', pose: 'think', text: 'It is called a window, dear. I have one in my office. It does not show the car park either.' },
      ],
      hints: [
        '(You explain the slide to the duck. "It only goes up." The duck is wearing a small pumpkin. It says nothing.)',
        '(Four points. Where does this chart start, and where does it stop?)',
        'Tap the bottom axis: the weeks he chose to show.',
      ],
      wrong: [
        { t: 'say', who: 'topher13', pose: 'smug', text: 'Wrong! That part is beautiful. I chose the font myself.' },
        { t: 'say', who: 'marge13', text: 'That one costs you, dear.' },
      ],
    },

    {
      t: 'cross',
      title: 'The October Miracle',
      witness: 'topher13',
      statements: [
        {
          text: 'In October, potlucks hosted tripled. Two thousand a week to six thousand.',
          pressShout: 'SINCE WHEN?!',
          press: [
            { t: 'say', who: 'topher13', pose: 'happy', text: 'Since my button! Before the button: two thousand. After the button: six. Before, after. Science.' },
            { t: 'say', who: 'marge13', pose: 'think', text: 'You wrote those same words a year ago, dear. To the investors. I file everything.' },
            { t: 'gain', evidence: 'update12', text: '✉️ Investor Update, November 2012 added to your Evidence Drive.' },
          ],
        },
        {
          text: 'Nothing like this has ever happened to this company before. It is a first. It is a breakthrough.',
          contradiction: { evidence: 'update12' },
          objection: 'READ YOUR OWN UPDATE!',
          bonus: {
            answer: { evidence: 'potlucks', view: { show: 'yoy' } },
            steps: [
              { t: 'say', who: 'hunter13', pose: 'point', text: 'The chart, with last year on it. The same hill, twelve months earlier.' },
              { t: 'say', who: 'topher13', pose: 'smug', text: 'That is a line, Hunter. Anybody can draw a line. Show me something I wrote.' },
            ],
          },
          press: [
            { t: 'say', who: 'topher13', pose: 'smug', text: 'I would remember a breakthrough. I remember all of mine. There has been one.' },
            { t: 'say', who: 'hunter13', pose: 'think', text: '(Would he? Maybe I should ask him exactly when the tripling started.)' },
          ],
          onCorrect: [
            { t: 'say', who: 'hunter13', pose: 'point', text: 'November 2012. "October was a BREAKTHROUGH. Potlucks hosted tripled: 600 a week to 1,800." Signed, T. Blaze.' },
            { t: 'say', who: 'hunter13', text: 'It tripled last October too. Before the button. Before orange.' },
            { t: 'say', who: 'topher13', pose: 'shock', text: 'That was a DIFFERENT breakthrough!' },
            { t: 'say', who: 'marge13', pose: 'smug', text: 'Read him the postscript, dear.' },
            { t: 'say', who: 'hunter13', text: '"PS: November is looking soft. Probably a blip."' },
          ],
        },
        {
          text: 'I shipped the orange Share button on October 1st. Same month. That is causation. I looked it up.',
          bonus: {
            answer: { evidence: 'button' },
            steps: [
              { t: 'say', who: 'hunter13', pose: 'point', text: 'The button was pressed 212 times all month. Nine potlucks came from a share. October added four thousand a week.' },
              { t: 'say', who: 'topher13', pose: 'sweat', text: 'Nine is a start.' },
            ],
          },
          press: [
            { t: 'say', who: 'topher13', pose: 'happy', text: 'Orange converts. Everybody knows orange converts.' },
            { t: 'say', who: 'skyler13', pose: 'sweat', text: 'I picked teal. He changed it at midnight.' },
          ],
        },
        {
          text: 'Then Skyler shipped his "fix" on November 1st, and it all fell down. Dishes to Skyler.',
          replies: [
            {
              to: 'potlucks', view: { show: 'yoy' }, fair: true,
              steps: [
                { t: 'say', who: 'topher13', pose: 'sweat', text: 'It fell last year too? Then he must have broken it last year.' },
                { t: 'say', who: 'skyler13', pose: 'sweat', text: 'I was not here last year.' },
                { t: 'say', who: 'marge13', pose: 'think', text: 'Hold on to that, dear. He says something earlier that it troubles even more.' },
              ],
            },
          ],
          press: [
            { t: 'say', who: 'skyler13', pose: 'sweat', text: 'I could change the letters back?' },
            { t: 'say', who: 'marge13', text: 'Nobody is changing any letters, dear.' },
          ],
        },
      ],
      hints: [
        '(You explain it to the duck. "He says it has never happened before." The duck has been here since 2011. It says nothing.)',
        '(He is sure this is a first. Press him about when the tripling started. Marguerite keeps everything.)',
        'Press statement 1 to get the 2012 investor update, then present it on statement 2.',
      ],
      wrong: [
        { t: 'say', who: 'topher13', pose: 'smug', text: 'That proves nothing! Next you will tell me October happens every year.' },
        { t: 'say', who: 'marge13', text: 'That one costs you, dear.' },
      ],
      replies: [
        {
          to: 'potlucks',
          steps: [
            { t: 'say', who: 'topher13', pose: 'happy', text: 'Look at that hill! I would like it framed. I would like it on a cushion.' },
            { t: 'say', who: 'marge13', pose: 'think', text: 'It shows how many, dear, and when. It does not show why.' },
          ],
        },
        {
          to: 'release',
          steps: [
            { t: 'say', who: 'skyler13', pose: 'sweat', text: '5:40 PM. Two letters. It is all in there. I was hoping nobody would read it aloud.' },
            { t: 'say', who: 'marge13', text: 'It says what he changed, dear. It does not say what came of it.' },
          ],
        },
        {
          to: 'button',
          steps: [
            { t: 'say', who: 'topher13', pose: 'happy', text: '"Color chosen by: T. Blaze." Read that part again. Slowly.' },
            { t: 'say', who: 'hunter13', pose: 'think', text: '(It tells me how the button did. It does not trip him up on what he just said.)' },
          ],
        },
        {
          to: 'ledger',
          steps: [
            { t: 'say', who: 'marge13', pose: 'smug', text: 'You may borrow my ledger any time, dear. But it counts candy, not potlucks.' },
            { t: 'say', who: 'topher13', pose: 'smug', text: 'Three bags is not a trend.' },
          ],
        },
      ],
    },

    { t: 'say', who: 'topher13', pose: 'sweat', text: 'Fine! October went up twice. But the DROP is new. The drop is his. Skyler, tell them.' },
    { t: 'say', who: 'skyler13', pose: 'sweat', text: 'I... think it was me. I have been over it four times.' },
    { t: 'say', who: 'marge13', pose: 'think', text: 'Then say it properly, dear. From the stand. And Hunter: take this. I count the potlucks every evening. Somebody should.' },
    { t: 'gain', evidence: 'daily', text: '🗒️ Daily Log added to your Evidence Drive.' },

    {
      t: 'cross',
      title: 'I Think It Was Me',
      witness: 'skyler13',
      statements: [
        {
          text: 'I shipped the fix on Friday at 5:40 PM. It was one typo. RVSP.',
          press: [
            { t: 'say', who: 'skyler13', pose: 'sweat', text: 'It had said RVSP since 2011. I thought somebody would be pleased.' },
            { t: 'say', who: 'topher13', pose: 'smug', text: 'RVSP was part of the brand.' },
          ],
        },
        {
          text: 'I should not have shipped on a Friday. Hunter says so. Hunter says it every Friday.',
          press: [
            { t: 'say', who: 'hunter13', pose: 'sweat', text: '(I do say that.)' },
            { t: 'say', who: 'hunter13', pose: 'think', text: '(But a bad day to ship is not the same thing as a broken ship.)' },
          ],
        },
        {
          text: 'Potlucks were fine all day, right up until my fix went out. Then they fell. So it was me.',
          contradiction: { evidence: 'daily' },
          objection: 'CHECK THE CLOCK!',
          press: [
            { t: 'say', who: 'skyler13', pose: 'sweat', text: 'I looked at the number at lunch. I think it looked fine. I was eating a casserole.' },
            { t: 'say', who: 'hunter13', pose: 'think', text: '(He thinks. Marguerite counted. What did Friday look like BEFORE 5:40?)' },
          ],
          onCorrect: [
            { t: 'say', who: 'hunter13', pose: 'point', text: 'Thursday, Halloween: 1,412 potlucks. Friday, before 5:00 PM: 371. Your fix shipped at 5:40.' },
            { t: 'say', who: 'hunter13', text: 'It had already fallen. All day. Before you touched anything.' },
            { t: 'say', who: 'skyler13', pose: 'shock', text: 'So it was not the letters?' },
            { t: 'say', who: 'marge13', pose: 'happy', text: 'It was not the letters, dear.' },
            { t: 'say', who: 'topher13', pose: 'shock', text: 'Then WHO broke it?!' },
            { t: 'say', who: 'hunter13', pose: 'think', text: '(Nobody. That is the part he is not going to like.)' },
          ],
        },
      ],
      hints: [
        '(You explain it to the duck. "He says it fell after the fix." The duck looks at the clock. Probably.)',
        '(His fix has a time on it. So does Friday. Compare them.)',
        'Go to statement 3 and present the Daily Log.',
      ],
      wrong: [
        { t: 'say', who: 'skyler13', pose: 'sweat', text: 'No, I am fairly sure I am guilty.' },
        { t: 'say', who: 'marge13', text: 'That one costs you, dear.' },
      ],
      replies: [
        {
          to: 'release',
          steps: [
            { t: 'say', who: 'skyler13', pose: 'sweat', text: 'Yes. That is my name, next to the letters.' },
            { t: 'say', who: 'marge13', pose: 'think', text: 'He has told you the same thing himself, dear. It only proves that he is honest.' },
          ],
        },
        {
          to: 'potlucks',
          steps: [
            { t: 'say', who: 'skyler13', pose: 'sweat', text: 'I have been looking at that all morning. It has not cheered up.' },
            { t: 'say', who: 'marge13', text: 'That one goes week by week, dear. He has only got as far as Friday.' },
          ],
        },
        {
          to: 'update12',
          steps: [
            { t: 'say', who: 'skyler13', pose: 'sweat', text: 'I started in July. I would like to be blamed only for things since July.' },
            { t: 'say', who: 'topher13', pose: 'smug', text: 'And that leaves November wide open!' },
          ],
        },
      ],
    },

    {
      t: 'present',
      who: 'marge13',
      prompt: 'Then show me, dear. Was October a miracle, or was it a month?',
      answer: { evidence: 'potlucks', view: { show: 'yoy' } },
      objection: 'COMPARE THE YEARS!',
      onCorrect: [
        { t: 'say', who: 'hunter13', pose: 'point', text: 'Both years, each starting from its own September. They triple by Halloween. They are back by the first week of November.' },
        { t: 'say', who: 'hunter13', text: 'Same hill. Same week. One of them had an orange button and one did not.' },
        {
          t: 'picture', caption: 'He pressed the button, and the tide came in. As it does.', focus: 26, to: 90,
          alt: "A moonlit beach at Halloween. Topher, in a cloud costume, stands on a rock with his foot on a glowing red button and takes the credit for the waves behind him. Marge, in a witch's hat, sits beside a post that shows how high the tide always comes.",
        },
        { t: 'say', who: 'duck13', spot: 'defense', text: '(On Hunter\'s desk, the duck, in a small pumpkin hat, says nothing. It has seen three Octobers.)' },
        { t: 'say', who: 'topher13', pose: 'shock', text: 'So the button did nothing?' },
        { t: 'say', who: 'marge13', pose: 'think', text: 'People cook for each other when it gets dark, dear. They did it before you had a button. They did it before you had a company.' },
      ],
      wrongCut: [{ t: 'say', who: 'marge13', text: 'That is only this year, dear. I asked whether it has happened before. (No Credibility lost.)' }],
      hints: [
        '(You explain it to the duck. "One year cannot tell you what is normal." The duck has seen three.)',
        '(The Potlucks Hosted chart can show last year next to this one.)',
        'Open Potlucks Hosted, set "Show" to "2013 and 2012", then present.',
      ],
      wrong: [{ t: 'say', who: 'marge13', text: 'That is not a comparison, dear.' }],
      replies: [
        {
          to: 'update12',
          steps: [
            { t: 'say', who: 'marge13', pose: 'think', text: 'That is last year, in his words. I have filed a great many of his words, dear. I want to see the two years together.' },
          ],
        },
        {
          to: 'daily',
          steps: [
            { t: 'say', who: 'marge13', pose: 'happy', text: 'My own handwriting! But it covers five days, dear. A miracle needs a longer run-up.' },
          ],
        },
        {
          to: 'button',
          steps: [
            { t: 'say', who: 'topher13', pose: 'sweat', text: 'We do not need to get that one out again. Everybody has seen it. It is orange.' },
            { t: 'say', who: 'marge13', text: 'A button cannot tell you what is normal for October, dear.' },
          ],
        },
      ],
    },

    { t: 'say', who: 'marge13', pose: 'think', text: 'One more, and then I have a ledger to close. Topher has promised the investors a hockey stick all the way to Christmas.' },
    {
      t: 'intent',
      who: 'marge13',
      prompt: 'Write them a true one, dear. Skyler plans by every word of it, so mind the words.',
      goal: 'Potlucks tripled in October, ___. The next peak is ___. After that, expect ___.',
      reader: 'skyler13',
      sides: ['topher13', 'marge13'],
      give: 'Send it to the investors',
      gaps: [
        {
          label: 'Why October was big',
          evidence: 'update12',
          options: [
            {
              text: 'thanks to the orange button',
              says: [
                { t: 'say', who: 'topher13', pose: 'happy', text: 'Orange converts!' },
                { t: 'say', who: 'skyler13', pose: 'sweat', text: 'So for next month I need... a bigger button?' },
                { t: 'say', who: 'marge13', pose: 'think', text: 'Nine potlucks, dear. In a month.' },
              ],
            },
            {
              text: 'as they did last October',
              ok: true,
              says: [
                { t: 'say', who: 'skyler13', pose: 'happy', text: 'So I can put it in the calendar? I am good at calendars!' },
                { t: 'say', who: 'topher13', pose: 'shock', text: 'You cannot put a MIRACLE in a calendar!' },
              ],
            },
            {
              text: 'against all the odds',
              says: [
                { t: 'say', who: 'skyler13', pose: 'sweat', text: 'What were the odds? Do I need to know the odds?' },
                { t: 'say', who: 'marge13', pose: 'smug', text: 'Two Octobers out of two, dear.' },
              ],
            },
          ],
        },
        {
          label: 'When it peaks again',
          evidence: 'ledger',
          options: [
            {
              text: 'Christmas',
              says: [
                { t: 'say', who: 'topher13', pose: 'happy', text: 'With a bow on it!' },
                { t: 'say', who: 'skyler13', pose: 'happy', text: 'I will bring everybody into the office for it!' },
                { t: 'say', who: 'marge13', pose: 'think', text: 'And who will let them in, dear?' },
              ],
            },
            {
              text: 'next week, and every week after',
              says: [
                { t: 'say', who: 'topher13', pose: 'happy', text: 'That is my sentence! Word for word!' },
                { t: 'say', who: 'skyler13', pose: 'sweat', text: 'Every week? By June we would need more people than there are.' },
              ],
            },
            {
              text: 'the fourth week of November',
              ok: true,
              says: [
                { t: 'say', who: 'skyler13', pose: 'happy', text: 'Turkey week! I will read the instructions for the fryer. All of them.' },
                { t: 'say', who: 'marge13', pose: 'happy', text: 'Outdoors, dear.' },
              ],
            },
          ],
        },
        {
          label: 'What comes after the peak',
          evidence: 'ledger',
          options: [
            {
              text: 'almost nothing by mid-December',
              ok: true,
              says: [
                { t: 'say', who: 'skyler13', pose: 'happy', text: 'I can plan for nothing! I did it all summer!' },
                { t: 'say', who: 'topher13', pose: 'shock', text: 'You cannot tell investors about NOTHING!' },
              ],
            },
            {
              text: 'a small blip, probably',
              says: [
                { t: 'say', who: 'skyler13', pose: 'sweat', text: 'How small? And how probably?' },
                { t: 'say', who: 'marge13', pose: 'think', text: 'He wrote that last year, dear. It was not small.' },
              ],
            },
            {
              text: 'a second hockey stick',
              says: [
                { t: 'say', who: 'topher13', pose: 'happy', text: 'One for each hand!' },
                { t: 'say', who: 'skyler13', pose: 'happy', text: 'Ordered! Two sticks. Do we need a puck?' },
              ],
            },
          ],
        },
      ],
      objection: 'IT IS IN THE LEDGER!',
      onCorrect: [
        { t: 'say', who: 'marge13', pose: 'happy', text: 'An update with bad news in it, in advance. I may frame that, dear.' },
        { t: 'say', who: 'hunter13', pose: 'think', text: 'When December falls off a cliff, it will not be anybody\'s fault. We will have said so in November.' },
        { t: 'say', who: 'topher13', pose: 'happy', text: 'But first, a SECOND miracle! In three weeks! I will take the credit now, to save time.' },
        { t: 'say', who: 'marge13', pose: 'smug', text: 'You may take the credit, dear. You will also take the cliff.' },
      ],
      hints: [
        '(You explain it to the duck. "What will December look like?" The duck has sat through two of them. It is not excited.)',
        '(Somebody here buys the same things in the same weeks, every year. And October has happened before.)',
        'Pick "as they did last October", "the fourth week of November" and "almost nothing by mid-December".',
      ],
      wrong: [{ t: 'say', who: 'marge13', text: 'That is a wish with a stamp on it, dear. And it costs you.' }],
    },

    { t: 'say', who: 'marge13', pose: 'happy', text: 'Skyler is NOT GUILTY. Two letters were changed. They were the right letters.' },
    { t: 'say', who: 'skyler13', pose: 'happy', text: 'I am keeping RSVP.' },
    { t: 'say', who: 'marge13', pose: 'think', text: 'Which leaves the dishes.' },
    { t: 'say', who: 'topher13', pose: 'sweat', text: 'Can a month do dishes? I nominate October.' },
    { t: 'say', who: 'marge13', pose: 'smug', text: 'October is over, dear. You are not. Apron.' },
    { t: 'narrate', text: '(Topher washed forty casserole dishes dressed as a cloud. By the end he was mostly rain.)' },
    { t: 'say', who: 'hunter13', pose: 'think', text: '(Next year I am going to draw last year on the chart before anybody asks. And I still do not know what the hashtag is for.)' },

    { t: 'scene', spot: 'overview', set: 'party' },
    { t: 'narrate', text: 'The closing party, now. Brad has written "seasonality" on a napkin and underlined it twice.' },
    { t: 'narrate', text: '"So it was never the button," says Brad. "Was there another one?" Hunter looks at his glass. "There was an offsite."' },
    {
      t: 'end',
      title: 'Not guilty!',
      text: 'Action items: Draw last year on every chart (Hunter). Stop naming months after buttons (Topher). Keep "RSVP" (Skyler). Buy the candy in September (Marguerite, already done).',
    },
  ],
};
