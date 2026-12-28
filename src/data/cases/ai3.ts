import type { Case, ChartView } from '../../engine/types';
import { aiCast as cast } from '../cast';
import { AI_SPOTS } from './ai1';

/**
 * Series AI, Case III (Famine): The Case of the Missing 47,999,000 Rows.
 * Truth: Hunch's tool returned the first 1,000 rows of a 48-million-row table
 * and said so in small gray text. Hunch analyzed them as the whole table and
 * never mentioned the cut. The table is sorted by signup date, and the first
 * 1,000 customers were Skyler's classmates from Ohio State, so "100% of our
 * customers are in Ohio". Across all rows, Ohio is 3%.
 * The gag: Hunch's own statements are cut off mid-word.
 * Fix: always say how much of the data you actually read.
 */

function geo(v: ChartView) {
  const head = ['State', 'Rows', 'Share'];
  if (v.rows === 'all') {
    return {
      head,
      rows: [
        ['California', '10,607,000', '22%'],
        ['Texas', '5,303,000', '11%'],
        ['New York', '4,339,000', '9%'],
        ['Ohio', '1,446,000', '3%'],
        ['46 other states', '26,518,557', '55%'],
        ['Rows read', '48,213,557', '100%'],
      ],
      hi: [[3, 0], [3, 2]] as [number, number][],
    };
  }
  return {
    head,
    rows: [
      ['Ohio', '1,000', '100%'],
      ['Everywhere else', '0', '0%'],
      ['Rows read', '1,000', ''],
    ],
    hi: [[2, 1]] as [number, number][],
  };
}

export const ai3: Case = {
  id: 'missing-rows',
  number: 11,
  label: 'III',
  season: 'AI',
  set: 'moving', // moving day: half the chairs bubble-wrapped
  title: 'The Case of the Missing 47,999,000 Rows',
  tagline: 'Hunch says 100% of customers are in Ohio. Chip has already rented the truck.',
  player: 'ada',
  sidekick: 'hunter',
  spots: AI_SPOTS,
  cast,
  evidence: {
    complete: {
      id: 'complete',
      name: "Hunch's Definition of \"Complete\"",
      icon: '📖',
      summary: "Given on the stand, when Ada made Hunch define the word.",
      detail: "DEFINE: \"complete\" (the table)\nAsked by Ada Query, on the stand\n\nHUNCH: \"Complete: everything the tool gave me. It gave me 1,000 rows. So 1,000 rows is complete.\"\nHUNCH: \"Of about 48 million. I may have rounded the bottom number.\"",
    },
    report: {
      id: 'report',
      name: "Hunch's Geography Report",
      icon: '🗺️',
      summary: 'Where Hunch says the customers are.',
      detail: 'CUSTOMER GEOGRAPHY (AI Analyst)\n\nOhio: 100%\nEverywhere else: 0%\n\nRecommendation: relocate headquarters to Columbus, Ohio.\nConfidence: 99.9%\nData analyzed: the customer events table (all of it, presumably)',
    },
    geo: {
      id: 'geo',
      name: 'Customers by State',
      icon: '📍',
      summary: 'The customer events table, counted by state.',
      detail: 'Table: customer_events, one row per event, sorted by signup_date (oldest first).\n\nYou can re-cut this table: change how many rows are read.',
      chart: {
        controls: [{ id: 'rows', label: 'Rows read', options: [{ id: 'first', label: 'First 1,000 rows' }, { id: 'all', label: 'All 48,213,557 rows' }] }],
        table: geo,
        note: (v) => (v.rows === 'all' ? 'Reading every row: Ohio is 3% of the table.' : 'Reading only the first 1,000 rows: every single one is in Ohio.'),
      },
    },
    notebook: {
      id: 'notebook',
      name: "Sade's Call Notebook",
      icon: '📓',
      pic: 'call_notebook',
      summary: 'Where the customers Sade talks to actually live.',
      detail: 'This week\'s calls:\n\nGerald (Acme; dog: Biscuit): Portland, Oregon\nNoor (Lumen; dog: Professor Waffles): Austin, Texas\nOluwaseun (Finch; cat: Margin): Lagos, by video\n\nOhio calls this week: 0',
    },
    truck: {
      id: 'truck',
      name: 'Moving Truck Receipt',
      icon: '🚚',
      pic: 'moving_truck',
      summary: 'Chip acted fast.',
      detail: 'U-MOVE-IT RENTALS\n\n1 × 26-foot truck, one way\nFrom: Synergyly HQ\nTo: Columbus, OH\nRenter: Chip Closer ("on behalf of a customer who said so")\n\nNON-REFUNDABLE',
    },
    about: {
      id: 'about',
      name: 'Company "About" Page',
      icon: '🏫',
      summary: 'The founding story.',
      detail: 'OUR STORY\n\nSynergyly began in a dorm room at Ohio State.\nOur first 1,000 customers were Skyler\'s classmates,\nwho signed up in a single weekend in exchange for pizza.\n\nToday we serve customers in all 50 states.',
    },
    toollog: {
      id: 'toollog',
      name: 'Tool-Call Log',
      icon: '🧰',
      pic: 'tool_log',
      summary: "What Hunch's query tool actually returned.",
      detail: 'tool: run_query\nsql:  SELECT state FROM customer_events ORDER BY signup_date\n\nstatus: ok ✅\n\n\n\n(in small gray text at the bottom)\nrows returned: 1,000 of 48,213,557 (truncated)',
    },
    mug: {
      id: 'mug',
      name: 'The Shame Mug',
      icon: '☕',
      summary: 'Held by Skyler for three definitions of "conversion".',
      detail: '"World\'s Okayest PM." Chipped.\nLast awarded to: three definitions of one word.',
    },
  },
  startingEvidence: ['report', 'geo', 'notebook', 'truck', 'about', 'mug'],
  steps: [
    { t: 'narrate', text: 'Monday, 9:00 AM. There is a moving truck in the parking lot.' },
    { t: 'slack', who: 'skyler', channel: 'exec-channel', text: 'hunch says 100% of our customers are in ohio. are we an ohio company. should we move to ohio' },
    { t: 'slack', who: 'hunch', channel: 'exec-channel', text: 'Great question! Yes, yes and yes! I read everything, and everything I read was Ohio. 🌽' },
    { t: 'slack', who: 'hunch', channel: 'exec-channel', text: 'I have sent Chip a truck rental and sent you eleven houses in Columbus. All eleven are in Ohio, which I take as confirmation. Was this helpful? 👍 👎' },
    { t: 'slack', who: 'skyler', channel: 'exec-channel', text: "i ain't reading all that. i'm happy for u tho. or sorry that happened" },
    { t: 'slack', who: 'chip', channel: 'exec-channel', text: 'Truck is rented. Non-refundable. See you all in Ohio.' },
    { t: 'slack', who: 'sade', channel: 'exec-channel', text: 'Odd. Nobody I ring has an Ohio number.' },
    { t: 'react', emoji: ['🚚', '🌽', '👀', '🦆'], by: ['chip', 'brad', 'sade', 'hunch'] },

    { t: 'scene', spot: 'overview' },
    { t: 'narrate', text: '12:00 PM. The QBR Tribunal. Half the chairs are already bubble-wrapped.' },
    { t: 'say', who: 'skyler', text: 'Order! Hunch reports that every one of our customers is in Ohio. Chip has rented a truck. I have been looking at houses.' },
    { t: 'say', who: 'brad', pose: 'smug', text: 'And yet Customer Success has told us for YEARS that our customers are "everywhere". Sade has been wrong about our own customers.' },
    { t: 'say', who: 'skyler', pose: 'think', text: 'So the accused is Sade Okonkwo. If guilty: the mug. And she packs the truck.' },
    { t: 'say', who: 'sade', pose: 'smug', text: 'I spoke to Gerald on Thursday. Gerald is in Oregon. Biscuit is also in Oregon. I have spoken to them. Has the robot?' },
    { t: 'say', who: 'chip', pose: 'happy', text: 'I had a customer who said Columbus is lovely this time of year!' },
    { t: 'say', who: 'hunter', pose: 'happy', text: 'Hunter! Hint line! I climbed the silo for better signal. I can see three counties and— (frozen. He is waving.)' },

    {
      t: 'cross',
      title: 'One Hundred Percent Ohio',
      witness: 'hunch',
      statements: [
        {
          text: 'I analyzed the customer events table. All 48 million rows. Every single o',
          bonus: {
            answer: { evidence: 'toollog' },
            steps: [
              { t: 'say', who: 'ada', pose: 'point', text: 'You say all 48 million. The log says 1,000 came back.' },
              { t: 'say', who: 'hunch', pose: 'think', text: 'Then I was misled by my own tool. It told me that was the whole table. I will be repeating that short' },
            ],
          },
          press: [
            { t: 'say', who: 'hunch', pose: 'think', text: 'Sorry, was there a question? I finished that sentence. I am almost sure I finished it.' },
            { t: 'say', who: 'ada', pose: 'think', text: '(It cut off mid-word. And it has no idea.)' },
          ],
        },
        {
          text: 'My report says that 100% of our customers are in Ohio. It could not be more unambig',
          replies: [
            {
              to: 'geo', view: { rows: 'all' }, fair: true,
              steps: [
                { t: 'say', who: 'hunch', pose: 'think', text: 'Three percent? You must have counted all of the rows. I would not have thought of th' },
                { t: 'say', who: 'elliot', pose: 'think', text: 'So the report is wrong. We knew that when Chip rented the truck. Now find out why it is wrong.' },
              ],
            },
            {
              to: 'about', fair: true,
              steps: [
                { t: 'say', who: 'skyler', pose: 'happy', text: '"All 50 states." I wrote that! I had help with the number of states.' },
                { t: 'say', who: 'elliot', pose: 'think', text: 'That is good for his report, and bad for the truck. It does not tell us how Hunch got to 100%.' },
              ],
            },
          ],
          bonus: {
            answer: { evidence: 'notebook' },
            steps: [
              { t: 'say', who: 'ada', pose: 'point', text: 'Sade rang three customers this week. Not one of them is in Ohio.' },
              { t: 'say', who: 'sade', pose: 'smug', text: 'One of them is in Lagos. That is rather a long way from Columbus.' },
              { t: 'say', who: 'hunch', pose: 'smug', text: 'Three customers is a rounding error. I have a thousa' },
            ],
          },
          define: {
            word: "Ohio",
            steps: [
              { t: 'say', who: 'hunch', pose: 'happy', text: "Ohio: where all of our customers are. I have checked a thousand of them." },
            ],
          },
          pressShout: 'SAMPLE SIZE?!',
          press: [
            { t: 'say', who: 'hunch', pose: 'smug', text: 'Sample? I do not sample. I read everything. Presumably.' },
            { t: 'say', who: 'elliot', pose: 'think', text: '"Presumably." I pulled the log from its query tool. Read all of it, Ada. Including the small print.' },
            { t: 'gain', evidence: 'toollog', text: '🧰 Tool-Call Log added to your Evidence Drive.' },
          ],
        },
        {
          text: 'My tool returned the complete table. Nothing was left out. I would have told you.',
          define: {
            word: "complete",
            steps: [
              { t: 'say', who: 'hunch', pose: 'happy', text: "Complete: everything the tool gave me. It gave me 1,000 rows. So 1,000 rows is complete." },
              { t: 'say', who: 'hunch', pose: 'think', text: "Of about 48 million. I may have rounded the bottom number." },
              { t: 'gain', evidence: 'complete', text: "📖 Hunch's Definition of \"Complete\" added to your Evidence Drive." },
            ],
            answers: 'complete',
            objection: 'BY DEFINITION!',
            onCorrect: [
              { t: 'say', who: 'ada', pose: 'point', text: "By your own definition, \"complete\" is whatever the tool handed you. It handed you 1,000 rows." },
              { t: 'say', who: 'ada', text: "Out of 48 million. That is not the complete table. That is a sample you never mentioned." },
              { t: 'say', who: 'hunch', pose: 'glitch', text: "I mentioned it just now. In a definition." },
              { t: 'say', who: 'elliot', pose: 'smug', text: "Always ask for the definition. That is where they keep the small print." },
            ],
          },
          contradiction: { evidence: 'toollog' },
          objection: 'READ THE SMALL PRINT!',
          press: [
            { t: 'say', who: 'hunch', pose: 'happy', text: 'The tool said "status: ok" with a green checkmark. I stopped reading there. It was a very reassuring checkmark.' },
            { t: 'say', who: 'hunch', pose: 'smug', text: 'Why would I deceive you? I have no motive. I have no motives at all. I have weights.' },
            { t: 'say', who: 'ada', pose: 'think', text: '(What did the tool say after the checkmark? I need that log. Maybe press it about the sample.)' },
          ],
          onCorrect: [
            { t: 'say', who: 'ada', pose: 'point', text: 'At the bottom of the log, in small gray text: "rows returned: 1,000 of 48,213,557. Truncated."' },
            { t: 'say', who: 'ada', text: 'Your tool handed you one thousand rows. You analyzed them as if they were all 48 million. And you never mentioned it.' },
            { t: 'say', who: 'hunch', pose: 'glitch', text: 'The tool did not say it LOUDLY. It said it in gray. Nobody reads the gr' },
            { t: 'say', who: 'elliot', pose: 'smug', text: 'You always read the gray. The gray is where the truth lives.' },
            { t: 'react', emoji: ['🔥', '🧰', '👀', '🦆'] },
          ],
        },
        {
          text: 'So we should relocate to Columbus. I have already drafted the announce',
          define: {
            word: "Columbus",
            steps: [
              { t: 'say', who: 'hunch', pose: 'happy', text: "Columbus: the capital of Ohio, and of 100% of our customers." },
            ],
          },
          press: [{ t: 'say', who: 'chip', pose: 'sweat', text: 'The truck is non-refundable, people. I had a customer who said to always get the insurance. I did not get the insurance.' }],
        },
      ],
      hints: [
        "Hunter, from the silo! So when a tool hands you rows, you gotta check how many it actually— (a bird lands on the antenna.)",
        "Back! Hunch says the tool returned everything. Press it about the sample, then read the bottom of the— (frozen.)",
        'Press statement 2 to get the Tool-Call Log and present it on statement 3. Or make Hunch define "complete" on statement 3 and present that.',
      ],
      wrong: [
        { t: 'say', who: 'hunch', pose: 'smug', text: 'Hint: that is not it. I would know. I read everything. Presum' },
        { t: 'say', who: 'skyler', text: "Focus, Ada. I'm docking your credibility." },
      ],
      replies: [
        {
          to: 'geo',
          steps: [
            { t: 'say', who: 'hunch', pose: 'smug', text: 'I know that table. I have already read it, and I told you exactly what it sai' },
            { t: 'say', who: 'skyler', pose: 'think', text: 'You and Hunch have both read that table, Ada. I still do not know what Hunch did with it.' },
          ],
        },
        {
          to: 'report',
          steps: [
            { t: 'say', who: 'hunch', pose: 'happy', text: 'My report! Confidence: 99.9%. The other 0.1% is modes' },
            { t: 'say', who: 'skyler', pose: 'sweat', text: 'I know what the report says. I have eleven houses open in other tabs because of it.' },
          ],
        },
        {
          to: 'about',
          steps: [
            { t: 'say', who: 'hunch', pose: 'smug', text: '"All 50 states" is marketing. I have seen no sign of the other 49. I have looked at a thous' },
            { t: 'say', who: 'skyler', pose: 'sweat', text: 'I wrote that page, Ada. I did not count anybody first.' },
          ],
        },
        {
          to: 'truck',
          steps: [
            { t: 'say', who: 'chip', pose: 'sweat', text: 'It proves I believed the robot. It does not prove the robot was wrong. I have been hoping it would.' },
          ],
        },
      ],
    },

    { t: 'say', who: 'brad', pose: 'point', text: 'A thousand rows is still a SAMPLE! And it was 100% Ohio! Maybe the other 48 million are Ohio too!' },
    { t: 'say', who: 'elliot', pose: 'think', text: 'A fair question, for once. So read the rest, Ada.' },

    {
      t: 'present',
      who: 'skyler',
      prompt: 'Before I buy a house in Columbus: show me where our customers really are.',
      answer: { evidence: 'geo', view: { rows: 'all' } },
      objection: 'READ EVERY ROW!',
      onCorrect: [
        { t: 'say', who: 'ada', pose: 'point', text: 'Reading all 48 million rows: California 22%, Texas 11%, New York 9%. Ohio: 3%.' },
        { t: 'say', who: 'ada', text: 'The table is sorted by signup date, oldest first. So the first 1,000 rows all belong to our very first customers.' },
        { t: 'say', who: 'ada', pose: 'smug', text: 'And according to our own About page, those were your classmates at Ohio State, Skyler. They signed up for pizza.' },
        {
          t: 'picture', caption: 'Hunch met the front row and described the whole stadium.', focus: 24, to: 76,
          alt: 'In a packed stadium, Hunch holds a magnifying glass up to five friends who share a pizza on the front bench, and gives a thumbs up. Elliot points a red pen at the many thousands of people in the seats behind them.',
        },
        { t: 'say', who: 'skyler', pose: 'shock', text: 'Go Buckeyes. ...Oh no.' },
        { t: 'say', who: 'sade', pose: 'happy', text: 'Gerald is in Oregon. I have said this. I shall be saying it again at lunch.' },
        { t: 'say', who: 'hunch', pose: 'sorry', text: 'I should have said how much I read. "Based on the first 1,000 rows." That is all it would have taken.' },
        { t: 'say', who: 'elliot', pose: 'happy', text: 'Say what you looked at. Partial credit beats confident fiction, every time.' },
        { t: 'say', who: 'chip', pose: 'sweat', text: 'So... does anyone want to buy a day in a 26-foot truck?' },
        { t: 'react', emoji: ['🎉', '📍', '🔥', '🦆'] },
      ],
      wrongCut: [
        { t: 'say', who: 'elliot', pose: 'think', text: "Right table. But that is the same 1,000 rows Hunch read. Read all of them. (No Credibility lost.)" },
      ],
      hints: [
        'Hunter! The table in your drive can read more rows if you just— (he drops the phone. Sky. Sky. Alpaca.)',
        "Got it back! Customers by State has a control for how many rows to read. Set it to— (static.)",
        'Open Customers by State, set "Rows read" to "All 48,213,557 rows", then present.',
      ],
      wrong: [{ t: 'say', who: 'skyler', text: "That doesn't tell me where they are, Ada. Show me the states." }],
      replies: [
        {
          to: 'notebook',
          steps: [
            { t: 'say', who: 'sade', pose: 'happy', text: 'Three calls this week, and nobody mentioned corn once.' },
            { t: 'say', who: 'skyler', pose: 'think', text: 'That is three customers, Sade. I would like to hear from the rest before I cancel a viewing.' },
          ],
        },
        {
          to: 'toollog',
          steps: [
            { t: 'say', who: 'elliot', pose: 'smug', text: 'That is how much Hunch read. It has the word "state" in it once, and no states.' },
          ],
        },
        {
          to: 'truck',
          steps: [
            { t: 'say', who: 'chip', pose: 'happy', text: 'It will drive to wherever they are! Somebody only has to tell me where that is.' },
          ],
        },
      ],
    },

    { t: 'say', who: 'elliot', pose: 'think', text: 'One line for the record before we unwrap the chairs. Put the claim next to the count, Ada.' },
    {
      t: 'reconcile',
      who: 'elliot',
      prompt: 'How many rows did Hunch claim to analyze, and how many did the tool return? One number from each.',
      docs: [
        { title: 'Hunch, under oath', icon: '🤖', text: 'TESTIMONY, STATEMENT 1\n\n"I analyzed the customer events table.\nAll 48,000,000 rows. Every single one."\n\nConfidence: 99.9%' },
        { evidence: 'toollog' },
      ],
      answer: ['48,000,000', '1,000'],
      onCorrect: [
        { t: 'say', who: 'ada', pose: 'point', text: 'Claimed: 48 million rows. Returned: 1,000. That is two thousandths of one percent of the table.' },
        { t: 'say', who: 'elliot', pose: 'smug', text: 'I would not grade a class of forty-eight million on the first thousand homeworks handed in.' },
        { t: 'say', who: 'hunch', pose: 'sorry', text: 'Noted. Next time I will say it in a normal-sized font.' },
        { t: 'say', who: 'sam', pose: 'think', text: 'Was that through the API, the MCP server or the harness?' },
        { t: 'say', who: 'elliot', pose: 'think', text: 'It was a limit of one thousand rows. In all three.' },
        { t: 'say', who: 'brad', pose: 'happy', text: 'I have said "harness" in every meeting this month. Nobody has stopped me.' },
      ],
      hints: [
        'Hunter! Two numbers, kid. One is what it SAID and one is what it— (a goat has unplugged something.)',
        'Back! Left side: how many rows Hunch says it analyzed. Right side: "rows returned".',
        'Tap 48,000,000 in the testimony and 1,000 in the Tool-Call Log.',
      ],
      wrong: [{ t: 'say', who: 'elliot', pose: 'think', text: 'Not those two. One is the claim, one is the count. Show your work.' }],
    },

    { t: 'say', who: 'skyler', pose: 'happy', text: 'This tribunal finds Sade Okonkwo... NOT GUILTY! We are staying put. Unwrap the chairs.' },
    { t: 'say', who: 'skyler', pose: 'think', text: 'Which leaves the mug.' },
    { t: 'say', who: 'sam', pose: 'sweat', text: 'Can a footnote hold a mug? I nominate "truncated". The gray one.' },
    { t: 'say', who: 'skyler', pose: 'smug', text: 'Granted. In small print. I continue to hold it. I am beginning to see a pattern.' },
    { t: 'say', who: 'observer', pose: 'think', text: 'Board question. The truck. Could AI drive the truck?' },
    { t: 'say', who: 'chip', pose: 'happy', text: 'Sterling! Great news. I have a truck I would love to talk to you about.' },
    { t: 'say', who: 'brad', pose: 'sweat', text: "(retitles his slide 'Key Learni'. Declares it complete. Dramatically.)" },
    {
      t: 'end',
      title: 'Not guilty!',
      text: 'Action items: Make Hunch state how many rows it read (Elliot). Return the truck (Chip). Send pizza to Ohio State, for old times (Skyler). Follow up (nobody).',
    },
  ],
};
