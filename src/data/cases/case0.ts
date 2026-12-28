import type { Case, ChartView, Spot } from '../../engine/types';
import { cast } from '../cast';

/**
 * Bonus, Case 0: The Case of the Number That Only Went Up. The hidden ending.
 * A flashback to 2014 and the only case with an investigation. You play a
 * young Hunter at Potluckr, defending a junior PM called Skyler.
 *
 * Layer 1 (investigation): the wall counter counts every account ever made,
 * 400,112 deactivated ones included, so it cannot go down.
 * Layer 2 (Topher's slide): the wall jumped from 131K to 1,110K overnight on
 * March 14. Nothing grows like that. 1,110,400 is the row count of the table.
 * Layer 3 (the duck): the wall was built to show people who used Potluckr in
 * the last 30 days. On March 14 that query timed out and a "temporary"
 * fallback, written by Hunter at 3 AM, has shown the row count ever since.
 * So Skyler's chart is not new. It is the wall's real number, rebuilt.
 * It also explains the mug, the duck, the gong and "why is this number down".
 */

const SPOTS: Record<string, Spot> = { marge: 'judge', topher: 'prosecution', skyler14: 'cocounsel', investor: 'farmcall' };

function users(v: ChartView) {
  const months = ['March', 'April', 'May', 'June', 'July', 'August', 'September'];
  const data: Record<string, string[]> = {
    total: ['1.11M', '1.12M', '1.14M', '1.15M', '1.17M', '1.19M', '1.20M'],
    kept: ['0.79M', '0.80M', '0.80M', '0.80M', '0.80M', '0.80M', '0.80M'],
    active: ['131K', '118K', '104K', '92K', '81K', '70K', '61K'],
  };
  const key = v.count === 'active' ? 'active' : v.count === 'kept' ? 'kept' : 'total';
  return { head: ['2014', 'Users'], rows: months.map((m, i) => [m, data[key]![i]!]), hi: [[6, 1]] as [number, number][] };
}

export const case0: Case = {
  id: 'number-only-up',
  number: 24,
  label: '0',
  season: 'X',
  title: 'The Case of the Number That Only Went Up',
  tagline: '2014. A number on the wall has gone up for 1,096 days. A junior PM just made a chart that goes down.',
  player: 'hunter14',
  sidekick: 'hunter14',
  spots: SPOTS,
  cast,
  evidence: {
    counter: {
      id: 'counter',
      name: 'The Wall Counter',
      icon: '📺',
      summary: 'The TV everyone at Potluckr looks at first.',
      detail: 'POTLUCKR · USERS\n\n1,204,881  ▲\n\n"Up 1,096 days in a row."\nA gong hangs beside it. It is rung at every round number.',
    },
    query: {
      id: 'query',
      name: 'Counter Query',
      icon: '📜',
      pic: 'counter_query',
      summary: 'The last two lines of the job behind the wall counter.',
      detail: '-- wall_counter.sql (runs nightly)\n-- showing lines 39–40 of 40\n\n39  select coalesce(active,\n40    (select count(*) from users))\n\n-- no where clause on users.\n-- rows are never deleted from users.',
    },
    job: {
      id: 'job',
      name: 'wall_counter.sql (all 40 lines)',
      icon: '📜',
      summary: 'The whole job behind the wall counter. Read from the top this time.',
      detail: '-- wall_counter.sql (runs nightly)\n\n 1  -- THE WALL: people who used Potluckr\n 2  -- in the last 30 days. (Hunter, Oct 2011)\n 3  active = run(active_users_30d.sql)\n    ...\n36  -- Mar 14 2014, 3:12 AM. Active query\n37  -- times out. TEMPORARY fallback so the\n38  -- TV is never blank. Fix Monday. (Hunter)\n39  select coalesce(active,\n40    (select count(*) from users))\n\nLast successful run of the active query:\nMar 13, 2014 (131,204).',
    },
    receipts: {
      id: 'receipts',
      name: "Marguerite's Receipt Binder",
      icon: '🧾',
      pic: 'receipt_binder',
      summary: 'Every receipt Potluckr ever produced. Open at March.',
      detail: 'RECEIPTS · March 2014\n\nMar 14 · "10x Day" party: 9 pizzas, 1 banner\nMar 14 · 1 gong, brass, with mallet\nMar 15 · 1 hockey stick, wall-mounted\nMar 17 · 1 neon sign, "UP AND TO THE RIGHT"\n\nNote from Topher: "the wall went from 131,204\nto 1,110,400 OVERNIGHT. Best day ever."\n\nNote from M.O.: "Nothing else was bought\nthat week. No ads. No launch."',
    },
    accounts: {
      id: 'accounts',
      name: 'Accounts Table',
      icon: '🗄️',
      summary: 'What is actually in the users table.',
      detail: 'users: 1,204,881 rows today\n(rows on Mar 14, 2014: 1,110,400)\n\nstatus = active ........ 804,769\nstatus = deactivated ... 400,112\n\nOf the active ones:\n  flagged as spam ....... 96,300\n  signed up twice ....... 41,000\n\nThe wall counter shows all 1,204,881.\n\nNotes: 12 test accounts at asdf.com (owner: Hunter).\nOne customer, P. Smith, signed up 4 times.',
    },
    email: {
      id: 'email',
      name: "The Investor's Email",
      icon: '✉️',
      summary: 'Sent to Topher on Monday. Unanswered.',
      detail: 'From: Sterling Vance\nTo: Topher Blaze\n\n"Love the 1.2M. Quick one before Thursday:\nhow many people used Potluckr LAST MONTH?\n\nP.S. Is any of this Big Data?"\n\nStatus: read. Starred. Not replied to.',
    },
    chart: {
      id: 'chart',
      name: "Skyler's Users Chart",
      icon: '📉',
      summary: 'The chart that started the trouble.',
      detail: 'Potluckr users by month, three ways.\n\nYou can re-cut this table: choose who counts as a user.',
      chart: {
        controls: [{ id: 'count', label: 'Count', options: [{ id: 'total', label: 'Ever signed up' }, { id: 'kept', label: 'Still have an account' }, { id: 'active', label: 'Used it that month' }] }],
        table: users,
        note: (v) => (v.count === 'active' ? 'Used it that month: 61K in September, down six months running.' : v.count === 'kept' ? 'Still have an account: flat at 0.80M.' : 'Ever signed up: 1.20M. This line can only go up.'),
      },
    },
    mugform: {
      id: 'mugform',
      name: 'Swag Order Form',
      icon: '☕',
      pic: 'swag_order',
      summary: 'From the kitchen. Twelve mugs, bought as a joke.',
      detail: 'SWAG ORDER · Potluckr\n\n1 box "assorted OKAYEST mugs" (12)\n  World\'s Okayest Boss\n  World\'s Okayest Engineer\n  World\'s Okayest PM\n  ...\nReason for purchase: "morale (ironic)"',
    },
    napkin: {
      id: 'napkin',
      name: 'The Napkin Dictionary',
      icon: '📝',
      summary: "Hunter's first data dictionary. One entry. On a napkin.",
      detail: 'DATA DICTIONARY (v1, napkin)\n\nUser (n.)\n  1. anyone who ever signed up\n  2. anyone who used it this month\n  3. ask Hunter\n\n"Pick ONE. Write it down."\n\nThere is a coffee ring where definition 2 should be circled.',
    },
  },
  startingEvidence: ['counter'],
  steps: [
    { t: 'scene', spot: 'overview', set: 'party' },
    { t: 'narrate', text: 'The Series B closing party. Everyone knows the Shame Mug was once Skyler\'s. Nobody knows why.' },
    { t: 'narrate', text: 'Two stories in, Hunter has still not mentioned the mug. Brad points at it.' },
    { t: 'narrate', text: '"That mug?" says Hunter. "That mug is older than this company. Last one, then. It is October 2014."' },

    { t: 'scene', spot: 'bullpen', set: 'potluckr' },
    { t: 'narrate', text: 'Potluckr. "The social network for office potlucks." Forty people, one standing desk made of boxes, and a TV on the wall.' },
    { t: 'say', who: 'topher', pose: 'happy', text: 'One point two million, people! *GONG* Up and to the right! We are the future of shared casseroles!' },
    { t: 'say', who: 'skyler14', pose: 'sweat', text: 'Topher, the investor asked how many people used it last month. So I made a chart. It, um. It goes down.' },
    { t: 'say', who: 'topher', pose: 'shock', text: 'DOWN? Nothing here goes down. Why is this number down? All-hands at two. Somebody broke growth.' },
    { t: 'say', who: 'topher', pose: 'smug', text: 'Hunter. Before two, I just need a quick number. One that goes up.' },
    { t: 'say', who: 'hunter14', pose: 'sweat', text: '(There is no such thing as a quick number. I suspect I will spend a whole career finding that out.)' },
    { t: 'say', who: 'skyler14', pose: 'sweat', text: 'Hunter. You are the only data person. I think I am about to be the somebody.' },
    { t: 'say', who: 'hunter14', pose: 'think', text: "(Two numbers, same users, opposite directions. I have until two o'clock. Time to look around.)" },
    { t: 'say', who: 'hunter14', text: '(Tap the pins to examine things. Talk to people. Move between rooms. The checklist shows what I still need.)' },

    {
      t: 'investigate',
      leave: 'Go to the all-hands',
      thorough: [
        { t: 'say', who: 'hunter14', pose: 'think', text: '(I have looked at everything in this office. Even the foosball table. Three people mean three things by "user".)' },
        { t: 'say', who: 'hunter14', text: '(I am writing it down. On the only paper in the kitchen.)' },
        { t: 'gain', evidence: 'napkin', text: '📝 The Napkin Dictionary added to your Evidence Drive. (A reward for examining everything.)' },
        { t: 'say', who: 'hunter14', pose: 'happy', text: '(The duck approves. It has not said so. But it has not objected. 🦆)' },
      ],
      leads: [
        { id: 'count', label: 'What does the wall counter count?' },
        { id: 'gone', label: 'Who never gets subtracted?' },
        { id: 'ask', label: 'What did the investor actually ask?' },
        { id: 'chart', label: 'What did Skyler build?' },
        { id: 'mug', label: 'Where do the mugs come from?' },
      ],
      places: [
        {
          id: 'bullpen',
          name: 'The Bullpen',
          spot: 'bullpen',
          hotspots: [
            {
              id: 'tv', label: 'Wall counter', x: 64, y: 43, lead: 'count',
              steps: [
                { t: 'say', who: 'hunter14', text: '(The wall counter is a browser tab on a TV, logged in as me. If I ever leave, it becomes a login screen.)' },
                { t: 'say', who: 'hunter14', pose: 'think', text: '(It is fed by a nightly job. I wrote it three years ago. When it breaks, I check the last two lines.)' },
                { t: 'gain', evidence: 'query', text: '📜 Counter Query added to your Evidence Drive.' },
                { t: 'say', who: 'hunter14', pose: 'sweat', text: '(There it is. count(*) from users. No filter. And we never delete a row. So where do the people who leave go?)' },
              ],
            },
            {
              id: 'gong', label: 'The gong', x: 93, y: 64,
              steps: [
                { t: 'say', who: 'hunter14', text: '(Rung at every round number. It has been rung for 1.1 million and 1.2 million. Nobody has ever un-rung it.)' },
                { t: 'say', who: 'hunter14', pose: 'think', text: '(Topher bought it in March, on what he calls 10x Day. Before that he just clapped.)' },
              ],
            },
            {
              id: 'foos', label: 'Foosball table', x: 78, y: 53,
              steps: [{ t: 'say', who: 'hunter14', text: '(The scoreboard only counts goals for. By that measure everyone here is undefeated.)' }],
            },
            {
              id: 'desk', label: "Hunter's desk", x: 36, y: 56,
              steps: [
                { t: 'say', who: 'hunter14', text: '(My standing desk is four boxes. Taped to it: a clipping that says data scientist is the best job of the century.)' },
                { t: 'say', who: 'hunter14', pose: 'sweat', text: '(My laptop is at 4%. The charger is in the other room. I am sure that is temporary.)' },
                { t: 'say', who: 'hunter14', pose: 'think', text: '(One file on the desktop: users_FINAL.xlsx. I will never need a second version.)' },
                { t: 'say', who: 'hunter14', text: '(A faded sticky note on the monitor says "fix Monday". I do not remember which Monday. Or fix what.)' },
              ],
            },
          ],
          talks: [
            {
              id: 'sky-chart', label: 'Skyler: the chart', lead: 'chart',
              steps: [
                { t: 'say', who: 'skyler14', text: 'I counted the people who did something, month by month. Posted a dish. Signed up for a slot. Anything.' },
                { t: 'say', who: 'skyler14', pose: 'sweat', text: 'Last month it was 61,000. In March it was 131,000. I checked it four times because I wanted to be wrong.' },
                { t: 'say', who: 'skyler14', text: 'Topher only gave me growth in April. Before that I never looked at the wall. Since then it has said one point one something million.' },
                { t: 'gain', evidence: 'chart', text: "📉 Skyler's Users Chart added to your Evidence Drive." },
              ],
            },
            {
              id: 'sky-ok', label: 'Skyler: are you okay?',
              steps: [
                { t: 'say', who: 'skyler14', pose: 'sweat', text: 'Situation: I made a chart. Task: tell the truth. Action: I told it. Result: ...still pending.' },
                { t: 'say', who: 'skyler14', pose: 'think', text: 'If a number is never allowed to go down, I do not know what it is for. Is that a strange thing to say?' },
              ],
            },
            {
              id: 'sky-preread', label: 'Skyler: the pre-read',
              steps: [
                { t: 'say', who: 'skyler14', text: 'I wrote a pre-read for the all-hands. Six pages and an appendix. I sent it on Monday.' },
                { t: 'say', who: 'hunter14', pose: 'think', text: '(Opened by: one person. It was me. I skimmed.)' },
                { t: 'say', who: 'skyler14', pose: 'think', text: 'If nobody reads this one, I am never reading anybody else\'s. Fair is fair.' },
              ],
            },
          ],
        },
        {
          id: 'closet',
          name: 'The Server Closet',
          spot: 'closet',
          hotspots: [
            {
              id: 'server', label: 'Server under the desk', x: 70, y: 61,
              steps: [
                { t: 'say', who: 'hunter14', text: '(Labelled "prod (do not unplug)". A sticky note adds: "seriously". This is our entire cloud strategy.)' },
                { t: 'say', who: 'hunter14', pose: 'think', text: '(It works on this machine. It has to. It is the only machine.)' },
              ],
            },
            {
              id: 'duck', label: 'Rubber duck', x: 70, y: 14,
              steps: [
                { t: 'say', who: 'hunter14', text: '(My rubber duck. When I am stuck I explain the problem to it out loud.)' },
                { t: 'say', who: 'hunter14', pose: 'think', text: '(It has never once been wrong. Mostly because it has never said anything. 🦆)' },
                { t: 'say', who: 'hunter14', text: '(Lately I say where every number comes from, in case it asks. Source: the duck.)' },
              ],
            },
            {
              id: 'cron', label: 'Job schedule', x: 89, y: 27,
              steps: [
                { t: 'say', who: 'hunter14', text: '(Taped to the wall: "Counter job runs at midnight." Nobody wrote down whose midnight.)' },
                { t: 'say', who: 'hunter14', pose: 'think', text: '(That sounds like a problem for a different decade.)' },
              ],
            },
            {
              id: 'terminal', label: 'Database terminal', x: 75, y: 43, lead: 'gone', needs: 'count',
              steps: [
                { t: 'say', who: 'hunter14', pose: 'think', text: '(If the counter counts every row, what is in the rows? Group by status...)' },
                { t: 'gain', evidence: 'accounts', text: '🗄️ Accounts Table added to your Evidence Drive.' },
                { t: 'say', who: 'hunter14', pose: 'shock', text: '(Four hundred thousand deactivated accounts. Still in the table. Still on the wall. When someone leaves, we keep counting them.)' },
                { t: 'say', who: 'hunter14', pose: 'sweat', text: '(Twelve of the spam ones are mine. Test accounts at asdf.com. Everybody tests in production once.)' },
                { t: 'say', who: 'hunter14', pose: 'think', text: '(And one P. Smith signed up four times: web, app, phone, and by calling Marguerite. The table thinks that is four people.)' },
              ],
            },
          ],
        },
        {
          id: 'office',
          name: "Topher's Glass Office",
          spot: 'glassoffice',
          hotspots: [
            {
              id: 'neon', label: 'Neon arrow', x: 56, y: 30,
              steps: [{ t: 'say', who: 'hunter14', text: '(A neon arrow, up and to the right. He bought it in March. It has flickered ever since. Nobody has fixed it.)' }],
            },
            {
              id: 'stick', label: 'Hockey stick', x: 76, y: 11,
              steps: [{ t: 'say', who: 'hunter14', text: '(An actual hockey stick, mounted like a trophy. He points at it in board meetings instead of showing a chart.)' }],
            },
            {
              id: 'vision', label: 'Vision board', x: 75, y: 37,
              steps: [
                { t: 'say', who: 'hunter14', text: "(Topher's vision board. A magazine cover, a yacht, and a blimp with our logo on it.)" },
                { t: 'say', who: 'hunter14', pose: 'think', text: '(A sticky note says "NPS: 100. n = 1. Thanks, Mom." Another says "Product-market fit: ✔". Self-assessed.)' },
              ],
            },
            {
              id: 'deck', label: "Topher's laptop", x: 72, y: 56,
              steps: [
                { t: 'say', who: 'hunter14', text: '(Open on the desk: pitch_deck_FINAL.pptx. Beside it: pitch_deck_FINAL_v2.pptx.)' },
                { t: 'say', who: 'hunter14', pose: 'think', text: '(Slide one: "Uber for casseroles". Slide two is the growth chart. It is a photo of the hockey stick.)' },
              ],
            },
          ],
          talks: [
            {
              id: 'topher-vision', label: 'Topher: the vision',
              steps: [
                { t: 'say', who: 'topher', pose: 'happy', text: 'Total users is our North Star, Hunter. You steer by it!' },
                { t: 'say', who: 'hunter14', pose: 'think', text: '(You can steer by a north star. This one only goes north.)' },
                { t: 'say', who: 'topher', pose: 'smug', text: 'And usage is orthogonal to growth. I read that word in a blog post.' },
                { t: 'say', who: 'topher', pose: 'happy', text: 'And we have product-market fit. Product: yes. Fit: yes. The market is a Q3 problem.' },
                { t: 'say', who: 'hunter14', pose: 'sweat', text: '(Two out of three. The missing one is the customers.)' },
              ],
            },
            {
              id: 'topher-ask', label: 'Topher: the investor', lead: 'ask', needs: 'gone',
              steps: [
                { t: 'say', who: 'topher', pose: 'smug', text: "Hunter! Love to chat. Can't. I am BOOKED. Look at this calendar. Founders do not have time, Hunter. We have vision." },
                {
                  t: 'locks',
                  who: 'topher',
                  blocks: [
                    {
                      label: '1:00 Vision time',
                      prompt: 'Vision time! The number went up again today. When the number goes up, there is nothing to discuss.',
                      answer: { evidence: 'query' },
                      onCorrect: [
                        { t: 'say', who: 'hunter14', pose: 'point', text: 'It goes up every day because it counts every row, and we never remove a row. It cannot do anything else.' },
                        { t: 'say', who: 'topher', pose: 'sweat', text: '...That sounds like a strength. Declining vision time. Briefly.' },
                      ],
                      hints: ['He says the number going up settles it. Show him why it always goes up.', 'Present the Counter Query.'],
                    },
                    {
                      label: '1:30 Gong practice',
                      prompt: 'Then gong practice. Every one of those 1.2 million is a Potluckr user. Each one is a casserole waiting to happen!',
                      answer: { evidence: 'accounts' },
                      onCorrect: [
                        { t: 'say', who: 'hunter14', pose: 'point', text: 'Four hundred thousand of them deactivated their accounts. Another ninety-six thousand are spam. They are on the wall too.' },
                        { t: 'say', who: 'topher', pose: 'shock', text: 'They did not LEAVE, Hunter. We do not have churn. We have alumni!' },
                        { t: 'say', who: 'topher', pose: 'sweat', text: '...Fine. Sterling emailed. I have not answered. I did not like the question.' },
                      ],
                      hints: ['He says all 1.2 million are users. One table breaks them down.', 'Present the Accounts Table.'],
                    },
                  ],
                  wrong: [{ t: 'say', who: 'topher', pose: 'smug', text: "Can't look at that, Hunter. Visioning." }],
                },
                { t: 'gain', evidence: 'email', text: "✉️ The Investor's Email added to your Evidence Drive." },
                { t: 'say', who: 'hunter14', pose: 'think', text: '("How many people used Potluckr last month?" That is exactly the chart Skyler made.)' },
              ],
            },
          ],
        },
        {
          id: 'kitchen',
          name: 'The Kitchen',
          spot: 'kitchen',
          hotspots: [
            {
              id: 'shelf', label: 'Box of mugs', x: 48, y: 24, lead: 'mug',
              steps: [
                { t: 'say', who: 'hunter14', text: '(A box marked NEW MUGS. Novelty ones. World\'s Okayest Boss. World\'s Okayest Engineer. Twelve in the box. Nobody has wanted one.)' },
                { t: 'gain', evidence: 'mugform', text: '☕ Swag Order Form added to your Evidence Drive.' },
              ],
            },
            {
              id: 'fridge', label: 'The fridge', x: 17, y: 40,
              steps: [{ t: 'say', who: 'hunter14', text: '(Potluck leftovers. For a potluck company we are bad at this. Every container is labelled "Skyler".)' }],
            },
            {
              id: 'calendar', label: 'Wall calendar', x: 78, y: 45,
              steps: [
                { t: 'say', who: 'hunter14', text: '(Marguerite\'s 2014 calendar. Beside it she has pinned a brochure: "Alpacas of the Northwest".)' },
                { t: 'say', who: 'hunter14', pose: 'think', text: '(They look so calm. Nobody has ever asked an alpaca for a quick number.)' },
              ],
            },
            {
              id: 'board', label: 'Notice board', x: 88, y: 53,
              steps: [
                { t: 'say', who: 'hunter14', text: '(We share this notice board with the tutoring center next door. Topher pinned up "1.2M × 10 = 12M by Friday".)' },
                { t: 'say', who: 'hunter14', pose: 'think', text: '(Someone has circled it in red pen. "Show your work. Mr. T-H.")' },
              ],
            },
          ],
          talks: [
            {
              id: 'marge-mugs', label: 'Marguerite: the mugs',
              steps: [{ t: 'say', who: 'marge', pose: 'smug', text: 'Topher ordered those. "Ironic morale." I keep the receipts for everything, dear. Somebody here should know what things cost.' }],
            },
            {
              id: 'marge-books', label: 'Marguerite: the books',
              steps: [
                { t: 'say', who: 'marge', text: 'I count our money in cash, dear. Eleven months of it, if nobody buys another gong.' },
                { t: 'say', who: 'marge', pose: 'smug', text: 'And I file the server under Furniture. It lives under a desk. Somebody will thank me one day.' },
                { t: 'say', who: 'hunter14', pose: 'sweat', text: '(Somebody will not.)' },
              ],
            },
          ],
        },
      ],
    },

    { t: 'scene', spot: 'overview' },
    { t: 'narrate', text: "Two o'clock. The all-hands. Potluckr's only meeting room looks like every meeting room you will ever sit in." },
    { t: 'say', who: 'topher', pose: 'smug', text: 'Quickly, people. I have a hard stop at two.' },
    { t: 'say', who: 'marge', text: 'It is two, dear. This is the stop. And I will run it, since I am the only one here who has ever balanced anything.' },

    {
      t: 'cross',
      title: 'Up and to the Right',
      witness: 'topher',
      statements: [
        {
          text: 'The number on the wall has gone up every single day for three years. One thousand and ninety-six days.',
          press: [
            { t: 'say', who: 'topher', pose: 'happy', text: 'Through two outages and a pivot! The number does not care. The number believes in us.' },
            { t: 'say', who: 'hunter14', pose: 'think', text: '(That part is true. It is the most reliable thing we have ever built. That is the problem.)' },
          ],
        },
        {
          text: 'So more people use Potluckr every day. That is what "up" means. I did not go to business school for a semester to be told otherwise.',
          contradiction: { evidence: 'chart' },
          objection: 'COUNT THIS MONTH!',
          tell: {
            word: 'every day',
            steps: [
              { t: 'narrate', text: '(In slow motion: on "every day", Topher\'s hand drifts toward the gong mallet.)' },
              { t: 'say', who: 'hunter14', pose: 'think', text: '(He reaches for the mallet when he is not sure. He is not checking the number. He is checking the applause.)' },
            ],
          },
          press: [
            { t: 'say', who: 'topher', pose: 'happy', text: 'I had a user who told me she opens it every single day!' },
            { t: 'say', who: 'hunter14', pose: 'think', text: '(Nobody has ever met this user.)' },
            { t: 'say', who: 'topher', text: 'More users, more usage. It is the same word, Hunter.' },
            { t: 'say', who: 'hunter14', pose: 'think', text: '("Signed up once" and "used it this month" are not the same word. Skyler has both on one chart.)' },
          ],
          onCorrect: [
            { t: 'say', who: 'hunter14', pose: 'point', text: "Skyler's chart. Same users, counted three ways. People who used Potluckr last month: 61,000. In March: 131,000." },
            { t: 'say', who: 'hunter14', text: 'The wall goes up because signing up is forever. Using it is not. Both numbers are correct. Only one of them can tell you anything.' },
            { t: 'say', who: 'topher', pose: 'shock', text: 'Then what have I been ringing the gong FOR?!' },
          ],
        },
        {
          text: 'Then Skyler put up a new chart, and the new chart went DOWN. I call that broken. Everybody was happy until someone measured it.',
          bonus: {
            answer: { evidence: 'email' },
            steps: [
              { t: 'say', who: 'hunter14', pose: 'point', text: 'Somebody outside this building asked on Monday, Topher. Before Skyler drew a single line.' },
              { t: 'say', who: 'topher', pose: 'sweat', text: 'That email is STARRED, Hunter. Starred means handled.' },
            ],
          },
          press: [
            { t: 'say', who: 'skyler14', pose: 'sweat', text: 'I did not break it. I am just the first person who looked.' },
            { t: 'say', who: 'topher', pose: 'smug', text: 'Directionally, we were crushing it!' },
            { t: 'say', who: 'hunter14', pose: 'sweat', text: '(Directionally. I hope that word never catches on.)' },
          ],
        },
      ],
      hints: [
        '(You explain it to the duck. "The wall is true. So where does he go from true to wrong?")',
        '(The duck says nothing. But you hear it: he says more people USE it. Skyler measured that.)',
        "(Present Skyler's Users Chart against \"So more people use Potluckr every day\".)",
      ],
      wrong: [
        { t: 'say', who: 'topher', pose: 'smug', text: 'That is going down too, Hunter. I do not look at things that go down.' },
        { t: 'say', who: 'marge', text: 'That costs you, dear.' },
      ],
      replies: [
        {
          to: 'counter',
          steps: [
            { t: 'say', who: 'topher', pose: 'happy', text: '1,204,881, with a little arrow! Everybody look at the arrow!' },
            { t: 'say', who: 'marge', text: 'We have all seen the wall, dear. You will need something that disagrees with him.' },
          ],
        },
        {
          to: 'query',
          steps: [
            { t: 'say', who: 'topher', pose: 'smug', text: 'I do not read code, Hunter. I read rooms.' },
            { t: 'say', who: 'marge', pose: 'think', text: 'That is how the wall does its sums. He has not said a word about sums, dear.' },
          ],
        },
        {
          to: 'accounts',
          steps: [
            { t: 'say', who: 'topher', pose: 'smug', text: 'Alumni, Hunter! We settled this in my office!' },
            { t: 'say', who: 'marge', text: 'It says who is in the table, dear. It does not say when any of them last opened the thing.' },
          ],
        },
        {
          to: 'email',
          steps: [
            { t: 'say', who: 'topher', pose: 'sweat', text: 'I was GOING to answer that. I had chosen a font.' },
            { t: 'say', who: 'marge', pose: 'think', text: 'It is a good question, dear. But it is only a question. It does not prove him wrong.' },
          ],
        },
      ],
    },

    // ---- Twist one: the founder's own slide.
    { t: 'say', who: 'topher', pose: 'point', text: 'No. NO. One chart that goes down does not beat three years that went up. I have a chart too. Mine has been to a board meeting.' },
    { t: 'say', who: 'topher', pose: 'happy', text: 'The wall number, every day since launch. I photograph it each morning. Behold: the hockey stick!' },
    {
      t: 'chartcrime',
      who: 'topher',
      prompt: 'Three years of growth, Hunter. Then the blade of the stick. Go on. Tell me what is wrong with THAT.',
      slide: {
        title: 'USERS: THE HOCKEY STICK',
        kind: 'line',
        x: ['Oct 2011', '2012', '2013', 'Mar 13', 'Mar 14', 'June', 'Today'],
        y: [2, 48, 110, 131, 1110, 1150, 1205],
        yTo: 1600,
        unit: 'K',
        labels: true,
        arrow: 'up',
        foot: 'Source: the wall. Photographed daily by T. Blaze.',
      },
      answer: ['point:4', 'point:3'],
      crime: 'Two numbers, one line',
      fixedNote: 'March 13: 131K. March 14: 1,110K. Growth is a slope. This is a wall.',
      onCorrect: [
        { t: 'say', who: 'hunter14', pose: 'point', text: 'Nothing grows eightfold overnight, Topher. Not users. Not even casseroles.' },
        { t: 'say', who: 'topher', pose: 'happy', text: 'It DID! That was 10x Day! The best day in company history! I bought the gong that afternoon!' },
        { t: 'say', who: 'marge', pose: 'think', text: 'He did. I have the receipt. I have every receipt.' },
        { t: 'gain', evidence: 'receipts', text: "🧾 Marguerite's Receipt Binder added to your Evidence Drive." },
        { t: 'say', who: 'hunter14', pose: 'think', text: '(Eight and a half times, and he rounded up. No ads that week. No launch. Just pizza.)' },
      ],
      hints: [
        '(You ask the duck. "Where on this line would a real company never go?")',
        '(Growth is a slope. One part of this line is a wall.)',
        '(Tap the point for March 14, where the line jumps from 131K to 1,110K.)',
      ],
      wrong: [
        { t: 'say', who: 'topher', pose: 'smug', text: 'That part is beautiful, Hunter. Every part of it is beautiful.' },
        { t: 'say', who: 'marge', text: 'That costs you, dear.' },
      ],
    },

    // ---- Twist two: the million people are rows.
    {
      t: 'reconcile',
      who: 'marge',
      mode: 'same',
      prompt: 'A million people do not arrive in one night, dear. That number came from somewhere. Find it in two places.',
      docs: [{ evidence: 'receipts' }, { evidence: 'accounts' }],
      answer: ['1,110,400', '1,110,400'],
      onCorrect: [
        { t: 'say', who: 'hunter14', pose: 'point', text: '1,110,400. The wall on 10x Day. And the number of rows in the users table that same night.' },
        { t: 'say', who: 'hunter14', pose: 'think', text: 'Nobody arrived. That night the wall stopped showing one thing and started showing another.' },
        { t: 'say', who: 'topher', pose: 'shock', text: 'The wall CHANGED? It is a TV, Hunter. TVs do not change their minds!' },
        { t: 'say', who: 'skyler14', pose: 'think', text: 'I only started reading the wall in April. I have never seen it say anything else.' },
      ],
      hints: [
        '(Topher wrote the 10x Day number on a receipt. Where else does a number that size live?)',
        '(The Accounts Table says how many rows existed on March 14.)',
        "(Tap 1,110,400 in the Receipt Binder and 1,110,400 in the Accounts Table.)",
      ],
      wrong: [{ t: 'say', who: 'marge', text: 'Those are two different numbers, dear. I asked for one number, twice.' }],
    },

    // ---- Twist three: the only witness left.
    { t: 'say', who: 'topher', pose: 'point', text: 'Then somebody changed my wall. I want a name. Who touches the number?' },
    { t: 'say', who: 'hunter14', pose: 'sweat', text: '(One person touches the number. One.)' },
    { t: 'say', who: 'marge', text: 'Hunter, dear. You are the whole data team. Is there anybody you would like to call?' },
    { t: 'say', who: 'hunter14', pose: 'think', text: '(There is nobody to call. There never is. ...There is one witness. It has heard every word I ever said about that job.)' },
    { t: 'shout', who: 'hunter14', text: 'I CALL THE DUCK!' },
    { t: 'narrate', text: 'Marguerite sets the rubber duck on the witness stand. Nobody objects. It is that kind of company.' },
    { t: 'say', who: 'topher', pose: 'sweat', text: 'Is the duck under oath?' },
    { t: 'say', who: 'marge', pose: 'smug', text: 'The duck is the most reliable employee we have, dear. Proceed.' },
    {
      t: 'cross',
      title: 'The Duck Testifies',
      witness: 'duck',
      statements: [
        {
          text: '...',
          press: [
            { t: 'say', who: 'hunter14', pose: 'think', text: '(It says nothing. It never does. That is the method. I say the problem out loud until I hear what is wrong with it.)' },
            { t: 'say', who: 'hunter14', text: '(Fine. Out loud, then. For the record.)' },
          ],
          adds: {
            who: 'hunter14',
            text: 'The wall has always run one query. I wrote it. It counts the users. That is all it has ever done.',
            contradiction: { evidence: 'query' },
            objection: 'READ ALL OF IT!',
            bonus: {
              answer: { evidence: 'receipts' },
              steps: [{ t: 'say', who: 'hunter14', pose: 'think', text: '(The wall gained a million in one night, so something did change. But a receipt cannot tell me what. Only the code can.)' }],
            },
            press: [{ t: 'say', who: 'hunter14', pose: 'sweat', text: '(Two lines of SQL. I have read them a hundred times. Always the same two lines.)' }],
            onCorrect: [
              { t: 'say', who: 'hunter14', pose: 'shock', text: '("Showing lines 39 to 40 of 40." I have only ever read the last two lines. There are thirty-eight more above them.)' },
              { t: 'update', from: 'query', to: 'job', text: '🔄 You scroll up. The Counter Query is now the whole file: wall_counter.sql, all 40 lines.' },
              { t: 'say', who: 'hunter14', pose: 'think', text: '(Line 1. "The wall: people who used Potluckr in the last 30 days." I wrote that. In 2011.)' },
              { t: 'say', who: 'hunter14', pose: 'sweat', text: '(Line 36. March 14, 3:12 AM. The active query timed out. So I added a fallback: if there is no answer, show every row instead. So the TV is never blank.)' },
              { t: 'say', who: 'hunter14', pose: 'shock', text: '("Temporary. Fix Monday." That was thirty Mondays ago.)' },
              { t: 'say', who: 'hunter14', pose: 'point', text: 'The wall was built to count people who USED Potluckr. On March 14 that query died, and my fallback has shown every account ever made. It was me.' },
              { t: 'react', emoji: ['😱', '🦆', '😱', '🦆'] },
              { t: 'narrate', text: '(The duck says nothing. It did not need to.)' },
            ],
          },
        },
        {
          text: '...',
          press: [
            { t: 'narrate', text: '(Squeak.)' },
            { t: 'say', who: 'hunter14', pose: 'think', text: '(It squeaked. That is the most it has ever said. I think it means: read it again. All of it.)' },
          ],
        },
        {
          text: '🦆',
          press: [
            { t: 'say', who: 'topher', pose: 'smug', text: 'Objection! He is leading the duck.' },
            { t: 'say', who: 'marge', text: 'Overruled, dear. The duck may be led.' },
          ],
        },
      ],
      hints: [
        '(You are already asking the duck. There is nobody further down to ask.)',
        '(Press the duck. Then listen to what you say out loud. Have you really read the whole query?)',
        '(Press the first "...". Then present the Counter Query against "The wall has always run one query".)',
      ],
      wrong: [
        { t: 'say', who: 'marge', text: 'The duck is unmoved, dear. So am I.' },
        { t: 'say', who: 'topher', pose: 'smug', text: 'The witness has nothing to add. I like this witness.' },
      ],
      replies: [
        {
          to: 'chart',
          steps: [
            { t: 'say', who: 'hunter14', pose: 'think', text: '(That is what the people did. I am trying to work out what my wall did.)' },
            { t: 'say', who: 'topher', pose: 'sweat', text: 'Could we stop showing that one to the witness? It has been through enough.' },
          ],
        },
        {
          to: 'counter',
          steps: [
            { t: 'say', who: 'marge', pose: 'smug', text: 'The wall cannot vouch for the wall, dear. That is why we sent for a duck.' },
          ],
        },
        {
          to: 'accounts',
          steps: [
            { t: 'say', who: 'hunter14', pose: 'think', text: '(1,110,400 rows that night. So I know what the wall landed on. I do not know what pushed it.)' },
            { t: 'say', who: 'marge', text: 'Speak up, dear. The duck and I would both like to hear it.' },
          ],
        },
      ],
    },

    // ---- The turnabout: the defense wrote the bug, and the accused rebuilt the truth.
    { t: 'say', who: 'topher', pose: 'point', text: 'HA! So it was YOU, Hunter! YOU broke growth! Marguerite, fetch something shameful!' },
    { t: 'say', who: 'marge', text: 'Sit down, dear. Nobody broke growth. Growth stopped in March. The fallback is why nobody saw it stop.' },
    { t: 'say', who: 'skyler14', pose: 'think', text: 'Wait. Then my chart is not new. It is the wall. The real one. From before.' },
    {
      t: 'present',
      who: 'marge',
      prompt: 'Then show me the number the wall was built to show, dear. All the way to last month.',
      answer: { evidence: 'chart', view: { count: 'active' } },
      objection: 'RE-CUT THE USERS!',
      onCorrect: [
        { t: 'say', who: 'hunter14', pose: 'point', text: "People who used it, month by month. March: 131 thousand, the wall's last true reading. September: 61 thousand." },
        { t: 'say', who: 'hunter14', text: 'Skyler did not break the number. Skyler rebuilt it from nothing, without knowing it had ever existed.' },
        { t: 'say', who: 'topher', pose: 'shock', text: 'So the wall has been wrong since 10x Day. I rang a gong for a TIMEOUT?' },
        { t: 'say', who: 'hunter14', pose: 'think', text: 'A number that can never go down cannot warn you. We had a smoke alarm that only played applause.' },
        {
          t: 'picture', caption: 'The alarm was working. It only knew how to clap.', focus: 26, to: 74,
          alt: "A toaster is on fire in a messy startup office. On the ceiling, the smoke alarm has sprouted two white gloves, and it claps and throws confetti. Topher thinks it is wonderful. Hunter, on a stepladder with the alarm's cover in his hand, does not.",
        },
        { t: 'say', who: 'investor', text: '*crackle* Sorry. I was on mute. For twenty minutes.' },
        { t: 'say', who: 'investor', text: '61,000 honest users beats 1.2 million decorative ones. Promote that PM. One more question. Is any of this Big Data?' },
        { t: 'say', who: 'hunter14', pose: 'think', text: 'It is 1.2 million rows, Mr. Vance. It fits in a spreadsheet.' },
        { t: 'say', who: 'investor', text: 'Medium Data. Noted. I will ask again in a few years. About something else.' },
        { t: 'react', emoji: ['🎉', '📉', '🎉', '🦆'] },
      ],
      wrongCut: [{ t: 'say', who: 'marge', text: 'That is not what the wall was built to count, dear. Change who you are counting. (No Credibility lost.)' }],
      hints: [
        '(Line 1 of the job says what the wall was for. Skyler\'s chart can count users three ways.)',
        "(Open Skyler's Users Chart and count the people who used it each month.)",
        "(Present Skyler's Users Chart with \"Used it that month\" selected.)",
      ],
      wrong: [{ t: 'say', who: 'marge', text: 'That is not a count of anyone.' }],
      replies: [
        {
          to: 'job',
          steps: [
            { t: 'say', who: 'marge', pose: 'think', text: '131,204, on March 13. And there it stops, dear. You are six months short.' },
          ],
        },
        {
          to: 'counter',
          steps: [
            { t: 'say', who: 'marge', pose: 'smug', text: 'That is what it does show, dear. We have just spent an hour on the difference.' },
          ],
        },
        {
          to: 'accounts',
          steps: [
            { t: 'say', who: 'skyler14', pose: 'think', text: 'That is everyone who ever signed up, and what became of them. It does not say who came back to post a dish.' },
          ],
        },
      ],
    },

    { t: 'say', who: 'marge', text: 'Not so fast. I have balanced this office for three years. I want to know why this took six months. Five times, Hunter.' },
    { t: 'say', who: 'hunter14', pose: 'think', text: '(Five whys. One piece of evidence each. I have a feeling the last one is not a number.)' },
    {
      t: 'locks',
      style: 'whys',
      who: 'marge',
      blocks: [
        {
          label: 'it only said yes',
          prompt: 'Why did nobody notice for six months? Show me what everyone here looks at first.',
          answer: { evidence: 'counter' },
          onCorrect: [{ t: 'say', who: 'hunter14', pose: 'point', text: 'Because the only number on the wall has gone up for 1,096 days. It was never going to tell us.' }],
          hints: ['What does everyone at Potluckr look at first? Present the Wall Counter.'],
        },
        {
          label: 'a fallback',
          prompt: 'Why did it keep going up? Show me the job that puts the number there.',
          answer: { evidence: 'job' },
          onCorrect: [{ t: 'say', who: 'hunter14', pose: 'sweat', text: 'Because since March it shows the fallback: every row in the table. And we never delete a row.' }],
          hints: ['You have the whole file now. Present wall_counter.sql.'],
          replies: [
            {
              to: 'accounts',
              steps: [
                { t: 'say', who: 'marge', pose: 'think', text: 'That is where the rows live, dear. They did not climb onto the wall by themselves.' },
              ],
            },
          ],
        },
        {
          label: 'we threw a party',
          prompt: 'Why was a temporary fix still there in October? Show me what happened the morning after.',
          answer: { evidence: 'receipts' },
          onCorrect: [{ t: 'say', who: 'hunter14', pose: 'think', text: 'Because the next morning the number was eight times bigger, and we bought nine pizzas and a gong. Nobody debugs a number that just made everyone happy.' }],
          hints: ['What did the company do on March 14? Present the Receipt Binder.'],
          replies: [
            {
              to: 'job',
              steps: [
                { t: 'say', who: 'marge', pose: 'think', text: '3:12 in the morning. Nobody was up but you, dear. What did the rest of them do when they woke?' },
              ],
            },
          ],
        },
        {
          label: 'starred, not answered',
          prompt: 'Why did nobody ask a better question? Or did somebody?',
          answer: { evidence: 'email' },
          onCorrect: [{ t: 'say', who: 'hunter14', pose: 'point', text: 'Somebody did. On Monday. "How many people used it last month?" It was read, starred and not answered.' }],
          hints: ["Someone outside the company asked. Present the Investor's Email."],
          replies: [
            {
              to: 'chart',
              steps: [
                { t: 'say', who: 'marge', text: "That was Skyler's answer, dear. A very good one. It must have had a question." },
              ],
            },
          ],
        },
        {
          label: 'nothing for bad news',
          prompt: 'And why was it not answered? Show me what this office keeps for the day a number goes down.',
          answer: { evidence: 'mugform' },
          onCorrect: [
            { t: 'say', who: 'hunter14', pose: 'think', text: 'Because good news here gets a gong. For bad news we have nothing. Except a box of joke mugs, bought for "morale (ironic)".' },
            { t: 'say', who: 'marge', pose: 'happy', text: 'I filed that receipt myself. Root cause accepted, dear.' },
          ],
          hints: ['Not a number this time. Think of the kitchen. Present the Swag Order Form.'],
          replies: [
            {
              to: 'receipts',
              steps: [
                { t: 'say', who: 'marge', pose: 'smug', text: 'A gong and nine pizzas. That was for a number going up, dear. We were very well supplied.' },
              ],
            },
          ],
        },
      ],
      wrong: [{ t: 'say', who: 'marge', text: 'Not that one, dear. Each why leads to the next.' }],
    },

    { t: 'say', who: 'marge', pose: 'happy', text: 'Skyler broke nothing. Skyler is the only one who counted. Meeting adjourned. Somebody take down that gong.' },
    { t: 'say', who: 'topher', pose: 'think', text: 'Fine. Nobody broke growth. But SOMEBODY made my number go down in front of an investor, and that deserves... recognition. *rummages in the kitchen box*' },
    { t: 'say', who: 'topher', pose: 'smug', text: 'Here, Hunter. "World\'s Okayest..." It says PM. Close enough. Wear it with shame.' },
    { t: 'say', who: 'skyler14', pose: 'point', text: 'It says PM because it is mine. Hunter wrote a fallback at 3 AM. I am the one who made the number go down. On purpose.' },
    { t: 'narrate', text: '(Topher tosses it. Skyler catches it. Mostly. It is chipped now.)' },
    { t: 'say', who: 'skyler14', pose: 'happy', text: 'I am keeping this. Forever. So I never forget what a number that only goes up is worth.' },
    { t: 'narrate', text: '(Skyler borrows Marguerite\'s marker and writes on the bottom: "Property of S.V., 2014".)' },
    { t: 'say', who: 'investor', text: '*crackle* S.V.? Is that for me?' },
    { t: 'say', who: 'marge', text: 'No, dear.' },
    { t: 'say', who: 'skyler14', pose: 'think', text: 'And from now on, when a number goes down, I am going to ask about it. Out loud. Every single time.' },
    { t: 'say', who: 'hunter14', pose: 'think', text: '(And no more temporary fixes. From now on I write everything down. Every pipeline. With my name on it. What could go wrong.)' },
    { t: 'narrate', text: 'Potluckr wound down that winter. The gong went to a liquidation sale. A sales rep named Val bought it years later.' },
    { t: 'narrate', text: 'Topher wrote a book about it: "Directionally Correct". It found at least one devoted reader.' },
    { t: 'narrate', text: 'The duck moved with Hunter from desk to desk. One day he built an assistant, and it needed an icon.' },
    { t: 'narrate', text: 'It also needed a name. Hunter gave it the first half of his.' },

    { t: 'scene', spot: 'overview', set: 'party' },
    { t: 'narrate', text: 'The closing party, now. Nobody says anything for a moment. Three AI notetakers have joined. Nobody invited them.' },
    { t: 'narrate', text: 'Brad came in the navy sample coat. He calls it "the vintage one" now.' },
    { t: 'say', who: 'brad_navy', pose: 'happy', text: 'Hold on. THE Topher Blaze? I own "Directionally Correct". It is signed!' },
    { t: 'say', who: 'hunter', text: 'He wrote it the year after the company closed, Brad.' },
    { t: 'say', who: 'brad_navy', pose: 'sweat', text: '...That feels orthogonal.' },
    { t: 'say', who: 'val', pose: 'shock', text: 'My gong has a backstory? I have been ringing a dead startup for emoji?' },
    { t: 'say', who: 'elliot', pose: 'think', text: 'Potluckr. Beside the tutoring center? I graded that man\'s notice board for a year. In red.' },
    { t: 'say', who: 'ada', pose: 'smug', text: 'Hunter. "Temporary. Fix Monday." And the coupon that never expired: "will switch off after the ad airs."' },
    { t: 'say', who: 'hunter', pose: 'sweat', text: 'I said I would write everything down. I never said I would go back and read it.' },
    { t: 'say', who: 'ada', pose: 'think', text: '(So the Shame Mug started as a prize for telling the truth. And "why is this number down" was never an accusation.)' },
    { t: 'say', who: 'skyler', pose: 'happy', text: 'It is the only question I trust. A number that is allowed to go down is one you can believe.' },
    { t: 'say', who: 'skyler', pose: 'sweat', text: 'Somewhere along the way I started handing it to whoever made a number go down. I forgot it was meant as a compliment.' },
    { t: 'say', who: 'skyler', pose: 'think', text: 'And nobody read my pre-read that day. I have not read one since. Fair is fair.' },
    { t: 'say', who: 'hunter', text: 'He had brown hair when this started.' },
    { t: 'say', who: 'skyler', pose: 'smug', text: 'The gong went off at every round number, Hunter. There were a lot of round numbers.' },
    { t: 'say', who: 'hunch', pose: 'happy', text: 'Wait. I am the duck? Source: ...me. I have always been the duck. 🦆' },
    { t: 'say', who: 'observer', pose: 'think', text: 'One question about that story. Was the duck AI?' },
    { t: 'say', who: 'hunch', text: 'Not yet. Source: 2014.' },
    { t: 'say', who: 'observer', pose: 'shock', text: 'And the mug. "Property of S.V." For thirteen years I have been too polite to ask for it back.' },
    { t: 'say', who: 'skyler', pose: 'smug', text: 'Skyler Vision, Sterling. Not Sterling Vance. It was never yours.' },
    { t: 'say', who: 'observer', text: 'Noted. Disappointing.' },
    {
      t: 'end',
      title: 'Case zero, closed.',
      text: 'Action items: Count people who used it, not people who ever signed up (Skyler, 2014). Fix it Monday (Hunter, 2014, still open). Take down the gong (Marguerite). Keep the mug (everyone, since). Follow up (nobody). The tradition starts here.',
    },
    {
      t: 'credits',
      title: 'Sprint Retro',
      sections: [
        {
          heading: 'What went well',
          lines: [
            'Twenty-four numbers stood accused. Every one of them was innocent.',
            '{closed} cases closed. {perfect} of them without losing any Credibility.',
            'Nobody was put on a plan. Not even the spreadsheet.',
            'Ada prosecuted her own report. It lost. She fixed it the same night.',
            'Asked if the number was true, Hunch returned a 404. It was the right answer.',
            'The duck was right every time. It never said a word.',
          ],
        },
        {
          heading: 'What could have gone better',
          lines: ['Nobody read the pre-read.', 'The laptop is still at 4%. Except once.', '"Orthogonal" was said many times. Correctly: once, by accident.', 'Three temporary fixes are still in production. Fix Monday.'],
        },
        {
          heading: 'Action items',
          lines: [
            'Define the metric before you chart it (everyone).',
            'If a witness uses a word twice, make them define it (Elliot).',
            'Say how much you read (Hunch).',
            'Put the unit in the column name (Tavi, done in four seconds).',
            'Ask why before you ask who (Skyler).',
            'Shift left (Sam. He sits on the left).',
            'Follow up (nobody).',
          ],
        },
        {
          heading: 'Cast',
          lines: ['Ada Query as the analyst. Hunch as the duck. The duck as itself.', 'With thanks to everyone who ever asked for just a quick number.'],
        },
      ],
      sign: 'The numbers were innocent. The definitions were guilty. Thanks for playing. 🦆',
    },
  ],
};
