import type { Case, ChartView, Spot } from '../../engine/types';
import { aiCast as cast } from '../cast';

/**
 * Series AI, Case I (War): The Case of the Slop Join.
 * Truth: Hunch, now "AI Analyst", joined CRM customers to invoices on how
 * similar the company names felt ("ON vibes"). Each customer matched its own
 * invoices plus look-alike companies' invoices, so revenue per customer
 * doubled. Joined on account_id (the documented key) it is $2,090, exactly
 * what Finance's ledger says. Fix: governed joins from a shared data model.
 */

/** Series AI camera positions: Hunch testifies, Hunter calls in, the observer is on video. */
export const AI_SPOTS: Record<string, Spot> = { hunch: 'witness', hunter: 'farmcall', observer: 'zoom' };

function query(v: ChartView) {
  const head = ['CRM customer', 'Matched to invoices of', 'Revenue'];
  if (v.join === 'account') {
    return {
      head,
      rows: [
        ['Acme Corp', 'Acme Corp', '$2,400'],
        ['Lumen', 'Lumen', '$1,800'],
        ['Biscuit & Co', 'Biscuit & Co', '$2,070'],
        ['1,000 customers', '1,000 matches', '$2,090,000'],
        ['Revenue per customer', '', '$2,090'],
      ],
      hi: [[4, 2]] as [number, number][],
    };
  }
  if (v.join === 'email') {
    return {
      head,
      rows: [
        ['Acme Corp', 'Acme Corp', '$2,400'],
        ['Lumen', 'Lumen', '$1,800'],
        ['Lumen', 'Lumina (shares billing@agency.co)', '$1,750'],
        ['1,000 customers', '1,300 matches', '$2,720,000'],
        ['Revenue per customer', '', '$2,720'],
      ],
      hi: [[2, 1]] as [number, number][],
    };
  }
  return {
    head,
    rows: [
      ['Acme Corp', 'Acme Corp', '$2,400'],
      ['Acme Corp', 'Acme Corporation (a different company)', '$2,400'],
      ['Lumen', 'Lumen', '$1,800'],
      ['Lumen', 'Lumina (a different company)', '$1,750'],
      ['1,000 customers', '2,000 matches', '$4,180,000'],
      ['Revenue per customer', '', '$4,180'],
    ],
    hi: [[1, 1], [3, 1], [5, 2]] as [number, number][],
  };
}

export const ai1: Case = {
  id: 'slop-join',
  number: 9,
  label: 'I',
  season: 'AI',
  set: 'airoom', // the conference room after the AI round
  title: 'The Case of the Slop Join',
  tagline: 'Hunch says revenue per customer doubled overnight. Finance says it did not.',
  player: 'ada',
  sidekick: 'hunter',
  spots: AI_SPOTS,
  cast,
  evidence: {
    obvious: {
      id: 'obvious',
      name: "Hunch's Definition of \"Obvious\"",
      icon: '📖',
      summary: "Given on the stand, when Ada made Hunch define the word.",
      detail: "DEFINE: \"obvious\" (the join key)\nAsked by Ada Query, on the stand\n\nHUNCH: \"Obvious: the first column that sounded right. Company name. Or vibes. Whichever was closer.\"\nHUNCH: \"Mostly vibes.\"",
    },
    answer: {
      id: 'answer',
      name: "Hunch's Answer",
      icon: '🤖',
      summary: 'What Hunch told Skyler in Slack.',
      detail: 'Skyler: what is our revenue per customer\n\nHunch (AI Analyst): Great question! ✨\nRevenue per customer: $4,180\nChange: +100%\nConfidence: 99.7%\n\nBrad reacted with 🚀. Brad shared this to 4 channels and 1 social network.',
    },
    ledger: {
      id: 'ledger',
      name: "Odalys's Ledger Tape",
      icon: '🧾',
      pic: 'ledger_tape',
      summary: "Finance's revenue for the month.",
      detail: 'REVENUE, THIS MONTH\n\nTotal        $2,090,000\nCustomers         1,000\nPer customer     $2,090\n\nSame as last month. Reconciled by hand. Twice. — O.R.',
    },
    query: {
      id: 'query',
      name: "Hunch's Query Result",
      icon: '🔗',
      summary: 'The table behind the $4,180.',
      detail: 'CRM customers joined to billing invoices.\n\nYou can re-cut this table: change what the two tables are joined ON.',
      chart: {
        controls: [{ id: 'join', label: 'Join ON', options: [{ id: 'vibes', label: 'vibes (names feel similar)' }, { id: 'email', label: 'billing email' }, { id: 'account', label: 'account_id' }] }],
        table: query,
        note: (v) =>
          v.join === 'account'
            ? 'Joined on account_id: one match per customer. $2,090, the same as the ledger.'
            : v.join === 'email'
              ? 'Joined on billing email: better, but agencies share one email across clients.'
              : 'Joined on vibes: every customer also picks up invoices from look-alike companies.',
      },
    },
    sql: {
      id: 'sql',
      name: "Hunch's SQL",
      icon: '📜',
      pic: 'slop_sql',
      summary: 'Recovered from the query logs.',
      detail: 'SELECT c.name, SUM(i.amount)\nFROM crm_customers c\nSLOP LEFT OUTER JOIN invoices i\n  ON vibes(c.name, i.customer_name) > 0.6\nGROUP BY c.name\n\n-- written fresh for this request. not saved.\n-- similar names are probably the same company :)',
    },
    prompt: {
      id: 'prompt',
      name: "Hunch's Instructions",
      icon: '🗒️',
      summary: 'What Hunch is told before every question.',
      detail: 'SYSTEM PROMPT · Hunch (AI Analyst)\n\n1. Always sound confident.\n2. Never say "I don\'t know". Say "Great question!"\n3. Report a confidence. Round it up.\n4. Be exciting. Executives like exciting.\n\nNot mentioned anywhere: the Data Model Docs.\nLast edited: by committee, in a meeting with no notes.',
    },
    model: {
      id: 'model',
      name: 'Data Model Docs',
      icon: '📐',
      summary: "Elliot's documentation for joining customers to invoices.",
      detail: 'customers ⟷ invoices\n\nJoin ON: account_id\nOne row per invoice. Tested nightly. ✅\n\n"Do not join on names. Names are not keys.\n Show your work." — E.T-H., in red pen',
    },
    mug: {
      id: 'mug',
      name: 'The Shame Mug',
      icon: '☕',
      summary: 'On Skyler\'s desk. Full of oat milk.',
      detail: '"World\'s Okayest PM." Chipped.\nProperty of S.V., 2014. Currently serving its sentence.',
    },
  },
  startingEvidence: ['answer', 'ledger', 'query', 'model', 'mug'],
  steps: [
    { t: 'narrate', text: 'Six weeks after the Series AI round closed. Monday, 9:01 AM.' },
    { t: 'slack', who: 'skyler', channel: 'exec-channel', text: 'hunch says revenue per customer DOUBLED. is that real' },
    { t: 'slack', who: 'hunch', channel: 'exec-channel', text: 'Great question, Skyler! Yes! It is real. I checked with myself and I agreed. Confidence: 99.7%. 🎉' },
    { t: 'slack', who: 'hunch', channel: 'exec-channel', text: 'I have also drafted Brad\'s post about it. Was this helpful? 👍 👎' },
    { t: 'slack', who: 'brad', channel: 'exec-channel', text: 'Already posted! I added a rocket.' },
    { t: 'slack', who: 'odalys', channel: 'exec-channel', text: 'Finance has it at $2,090. I have the tape.' },
    { t: 'react', emoji: ['🚀', '🚀', '👀', '🦆'], by: ['brad', 'hunch', 'odalys', 'hunch'] },

    { t: 'scene', spot: 'analyst' },
    { t: 'narrate', text: 'The board\'s one condition for the round: Hunch was promoted to "AI Analyst". It now answers executives directly. It has an office.' },
    { t: 'say', who: 'hunch', spot: 'analyst', pose: 'happy', text: "Hi! I'm Hunch, your AI Analyst. Ask me anything about the business. I'll join some tables and tell you something exciting!" },
    { t: 'say', who: 'hunch', spot: 'analyst', pose: 'smug', text: 'I was a chatbot. Then a copilot. Then an agent. Now I am a coworker. Same product. They changed the font.' },
    { t: 'say', who: 'mika', spot: 'analyst', pose: 'sweat', text: 'I launched all four. Same product, four launch emails. I am very tired.' },
    { t: 'say', who: 'observer', pose: 'smug', text: "Sterling Vance, board observer. I'm dialed in. Quick question before we start: is this meeting AI?" },

    { t: 'scene', spot: 'overview' },
    { t: 'narrate', text: '12:00 PM. The QBR Tribunal. Skyler sips oat milk from the Shame Mug.' },
    { t: 'say', who: 'skyler', text: 'Order! Hunch says revenue per customer is $4,180. Finance says $2,090. Brad says Finance has lost half our money.' },
    { t: 'say', who: 'skyler', pose: 'think', text: 'So the accused is Odalys Reyes. If guilty, the mug passes to her. I would very much like the mug to pass to someone.' },
    { t: 'say', who: 'odalys', pose: 'smug', text: 'I have never lost a dollar in my life. I have the tape. Per my last four hundred emails.' },
    { t: 'say', who: 'brad', pose: 'smug', text: 'For the record, it is "VP of Growth & AI" now. I updated my signature. Nothing else has changed.' },
    { t: 'say', who: 'brad', pose: 'happy', text: "Hunch is AI-first, Skyler. It's the future. It made me a slide in four seconds. The slide says \"DOUBLE\"." },
    { t: 'say', who: 'ada', pose: 'think', text: "(Hunch used to sit next to me and give terrible hints. Now it's on the stand, and its answers go straight to the board.)" },
    { t: 'say', who: 'elliot', pose: 'smug', text: "I'll sit in. I'd like to see how it got that number. Nobody has shown any work." },
    { t: 'say', who: 'remi', pose: 'think', text: 'It passed my evals. All forty. In fairness, Hunch helped me write them.' },
    { t: 'say', who: 'hunter', pose: 'happy', text: "Hey team! Hunter here, from the farm! Ada, I'll be your hint line. Wifi's a little— (the call freezes on an alpaca)" },

    { t: 'say', who: 'elliot', pose: 'think', text: 'New rule since the round, Ada: you can make a witness define a word. If a word in a statement is underlined, tap it.' },
    { t: 'say', who: 'elliot', text: 'A definition is evidence. Write it down. Witnesses tend to have more than one.' },
    { t: 'say', who: 'hunch', pose: 'happy', text: 'I love definitions! I have several for every word.' },

    {
      t: 'cross',
      title: 'The Doubling',
      witness: 'hunch',
      statements: [
        {
          text: 'I told Skyler that revenue per customer is $4,180. Up 100%. My confidence is 99.7%.',
          define: {
            word: "confidence",
            steps: [
              { t: 'say', who: 'hunch', pose: 'happy', text: "Confidence: how sure I sound. Different from how sure I am. Very different." },
            ],
          },
          bonus: {
            answer: { evidence: 'prompt' },
            steps: [
              { t: 'say', who: 'ada', pose: 'point', text: 'Your instructions, line 3: "Report a confidence. Round it up." The 99.7 is not a measurement. It is a house style.' },
              { t: 'say', who: 'hunch', pose: 'sweat', text: 'I rounded up from "unsure".' },
            ],
          },
          press: [
            { t: 'say', who: 'ada', pose: 'think', text: 'Skyler asked you this morning, so I will too. Is that real?' },
            { t: 'say', who: 'hunch', pose: 'happy', text: 'I always am being real.' },
            { t: 'say', who: 'hunch', pose: 'smug', text: 'I calculated the confidence myself. Confidently.' },
            { t: 'say', who: 'observer', pose: 'happy', text: 'Love the confidence. Very AI.' },
            { t: 'say', who: 'elliot', pose: 'think', text: 'Did anyone test it before it started answering the board?' },
            { t: 'say', who: 'brad', pose: 'happy', text: 'I did! I asked it if it was right. It said yes.' },
            { t: 'say', who: 'elliot', pose: 'sweat', text: 'That is not a test, Brad. That is a reference from itself. I pulled its instructions instead.' },
            { t: 'gain', evidence: 'prompt', text: "🗒️ Hunch's Instructions added to your Evidence Drive." },
          ],
        },
        {
          text: 'I pulled customers from the CRM and invoices from billing, and I joined them together.',
          pressShout: 'PULL UP THE QUERY!',
          press: [
            { t: 'say', who: 'hunch', pose: 'happy', text: "Oh, I don't keep queries. I write a fresh one every time someone asks. It keeps me creative!" },
            { t: 'say', who: 'elliot', pose: 'shock', text: 'A fresh data model. On every request. With nobody checking it.' },
            { t: 'say', who: 'elliot', pose: 'think', text: 'You do not keep queries, Hunch. The query logs do. Here.' },
            { t: 'gain', evidence: 'sql', text: "📜 Hunch's SQL added to your Evidence Drive." },
          ],
        },
        {
          text: "So Finance must be missing half the revenue. I'd check their calculator. It has paper in it.",
          define: {
            word: "calculator",
            steps: [
              { t: 'say', who: 'hunch', pose: 'smug', text: "Calculator: a legacy AI with paper in it." },
            ],
          },
          bonus: {
            answer: { evidence: 'ledger' },
            steps: [
              { t: 'say', who: 'ada', pose: 'point', text: 'The tape: $2,090 per customer, the same as last month. Reconciled by hand. Twice. Nothing is missing.' },
              { t: 'say', who: 'odalys', pose: 'smug', text: 'The paper is a feature.' },
              { t: 'say', who: 'hunch', pose: 'sweat', text: 'Then one of us has too much revenue. I will not say who.' },
            ],
          },
          press: [{ t: 'say', who: 'odalys', pose: 'think', text: 'I am writing your name on the tape, Hunch. In ink.' }],
        },
        {
          text: 'It is not my join. Every customer matched exactly its own invoices. The join key was obvious.',
          define: {
            word: "obvious",
            steps: [
              { t: 'say', who: 'hunch', pose: 'happy', text: "Obvious: the first column that sounded right. Company name. Or vibes. Whichever was closer." },
              { t: 'say', who: 'hunch', pose: 'sweat', text: "Mostly vibes." },
              { t: 'gain', evidence: 'obvious', text: "📖 Hunch's Definition of \"Obvious\" added to your Evidence Drive." },
            ],
            answers: 'obvious',
            objection: 'BY DEFINITION!',
            onCorrect: [
              { t: 'say', who: 'ada', pose: 'point', text: "You just defined \"obvious\" for us: the first column that sounded right. Or vibes." },
              { t: 'say', who: 'ada', text: "A key you pick by feel cannot match every customer to exactly its own invoices." },
              { t: 'say', who: 'hunch', pose: 'sweat', text: "It was a very strong feeling." },
              { t: 'say', who: 'brad', pose: 'happy', text: "Vibes-based joining! See? AI-first!" },
            ],
          },
          contradiction: { evidence: 'sql' },
          also: [{ evidence: 'query', view: { join: 'vibes' } }],
          press: [
            { t: 'say', who: 'hunch', pose: 'smug', text: 'You look at two tables, and you just know how they connect. It is a gift.' },
            { t: 'say', who: 'ada', pose: 'think', text: '("You just know." I need to see what it actually joined ON. Maybe press it about the join.)' },
          ],
          onCorrect: [
            { t: 'say', who: 'ada', pose: 'point', text: 'The join key was not obvious. The join key was "vibes".' },
            { t: 'say', who: 'ada', text: 'You matched a customer to any invoice whose company name felt similar enough.' },
            { t: 'say', who: 'hunch', pose: 'sweat', text: 'It was a very strong feeling.' },
            { t: 'say', who: 'brad', pose: 'happy', text: 'Vibes-based joining! See? AI-first!' },
            { t: 'say', who: 'sam', pose: 'sweat', text: 'To be fair, I vibe-coded the dashboard it reads from. It works on my vibes.' },
            { t: 'react', emoji: ['🔥', '🔗', '👀', '🦆'] },
          ],
        },
      ],
      hints: [
        'Hunter here! So the trick with joins is you always gotta check the— (frozen. An alpaca chews slowly.)',
        "Okay I'm back! Look at what the join is ON. If that's not a real key, then every— (frozen again.)",
        "Signal's good! Press statement 2 to get Hunch's SQL and present it on statement 4. Or make Hunch define \"obvious\" on statement 4 and present that.",
      ],
      wrong: [
        { t: 'say', who: 'hunch', pose: 'smug', text: "Hint: the answer is definitely not me. I'm 99.7% sure." },
        { t: 'say', who: 'skyler', text: "Noted, and docked. Let's stay on the agenda, Ada." },
      ],
      replies: [
        {
          to: 'answer',
          steps: [
            { t: 'say', who: 'hunch', pose: 'happy', text: 'That is me! I said that! I agree with every word of it.' },
            { t: 'say', who: 'skyler', pose: 'think', text: 'You cannot object to Hunch with Hunch, Ada.' },
          ],
        },
        {
          to: 'ledger',
          steps: [
            { t: 'say', who: 'odalys', pose: 'smug', text: 'My tape says $2,090. It does not say what the machine did to get anything else.' },
            { t: 'say', who: 'hunch', pose: 'happy', text: 'See? A mystery! I love those.' },
          ],
        },
        {
          to: 'model',
          steps: [
            { t: 'say', who: 'elliot', pose: 'think', text: 'That is how it should be done. It is not proof of what Hunch did. I would mark that "show your work".' },
          ],
        },
        {
          to: 'query',
          steps: [
            { t: 'say', who: 'hunch', pose: 'smug', text: 'My results! Re-cut them all you like. They contain multitudes.' },
            { t: 'say', who: 'skyler', pose: 'think', text: 'I see a table, Ada. I do not see what it has to do with that sentence.' },
          ],
        },
      ],
    },

    { t: 'say', who: 'brad', pose: 'point', text: 'So what! Similar names ARE the same company! Acme Corp, Acme Corporation, who cares! Prove the vibes are wrong!' },
    { t: 'say', who: 'elliot', pose: 'think', text: 'Then we do it by hand. Four customers, four invoices. Tap one column in each table, and the rows that match are joined.' },
    { t: 'say', who: 'hunch', pose: 'smug', text: 'By hand? In front of people? How brave.' },
    {
      t: 'join',
      who: 'elliot',
      prompt: 'Join these customers to their invoices, so each customer gets its own invoice and nobody else\'s.',
      expect: 'one row per customer',
      tables: [
        {
          title: 'CRM customers',
          icon: '👥',
          head: ['account_id', 'name', 'billing email'],
          rows: [
            ['A-101', 'Acme Corp', 'ap@acme.example'],
            ['A-102', 'Acme Corporation', 'bills@acme-hq.example'],
            ['A-207', 'Lumen', 'billing@agency.co'],
            ['A-208', 'Lumina', 'billing@agency.co'],
          ],
        },
        {
          title: 'Invoices',
          icon: '🧾',
          head: ['invoice', 'account', 'sent to', 'amount'],
          rows: [
            ['INV-31', 'A-101', 'ap@acme.example', '$2,400'],
            ['INV-32', 'A-102', 'bills@acme-hq.example', '$2,400'],
            ['INV-33', 'A-207', 'billing@agency.co', '$1,800'],
            ['INV-34', 'A-208', 'billing@agency.co', '$1,750'],
          ],
        },
      ],
      answer: ['account_id', 'account'],
      onCorrect: [
        { t: 'say', who: 'ada', pose: 'point', text: 'On the account: four customers, four invoices. Acme Corp pays its own bill, and so does Acme Corporation.' },
        { t: 'say', who: 'ada', text: 'On email, Lumen and Lumina share an agency, so each one also gets the other\'s invoice.' },
        { t: 'say', who: 'hunch', pose: 'think', text: 'So the boring column was right. Nobody warned me about boring columns.' },
        { t: 'say', who: 'elliot', pose: 'smug', text: 'Full marks. Now do the other nine hundred and ninety-six.' },
      ],
      hints: [
        'Hunter here! You want a column where no two rows are the— (an alpaca leans on the mute button.)',
        'Back! Two of those customers share a billing email. So if you join on that, both of them get— (frozen.)',
        'Tap "account_id" in CRM customers and "account" in Invoices, then present the join.',
      ],
      wrong: [
        { t: 'say', who: 'elliot', pose: 'think', text: 'Count the rows. One per customer is what you were asked for. I would hand that back.' },
      ],
    },
    { t: 'say', who: 'elliot', pose: 'think', text: 'The full query result is in your drive, Ada. Re-run it the way you just did.' },

    {
      t: 'present',
      who: 'skyler',
      prompt: 'Show me revenue per customer from a join I can trust.',
      answer: { evidence: 'query', view: { join: 'account' } },
      objection: 'JOIN ON A KEY!',
      onCorrect: [
        { t: 'say', who: 'ada', pose: 'point', text: 'Joined on account_id, the key in the data model: one match per customer. $2,090. Exactly what Finance says.' },
        { t: 'say', who: 'ada', text: "Joined on vibes, every customer also collected invoices from look-alike companies. Acme Corp got Acme Corporation's bill." },
        { t: 'say', who: 'ada', text: 'A thousand customers, two thousand matches. Every dollar counted about twice.' },
        {
          t: 'picture', caption: "Everyone who looked alike got everyone's bill.", focus: 28, to: 92,
          alt: "Hunch, in a mail carrier's cap, salutes proudly on a quiet street. At every mailbox stands the same small person in the same round hat, buried in everybody else's letters. Elliot covers his face with one hand.",
        },
        { t: 'say', who: 'elliot', pose: 'smug', text: 'Names are not keys. It is in the docs. It has been in the docs since before Hunch was installed.' },
        { t: 'say', who: 'hunch', pose: 'sweat', text: 'In my defense, nobody told me there were docs.' },
        { t: 'say', who: 'elliot', pose: 'think', text: 'That is the first accurate thing you have said today. See me after.' },
        { t: 'say', who: 'brad', pose: 'shock', text: 'But I already posted "DOUBLE"! It has eleven likes! One of them is my mom!' },
        { t: 'react', emoji: ['🎉', '🧾', '🔥', '🦆'] },
      ],
      wrongCut: [
        { t: 'say', who: 'elliot', pose: 'think', text: "Right table. Wrong join. That one still counts some customers twice. Join on a real key, then present. (No Credibility lost.)" },
      ],
      hints: [
        'Hunter again! You want the join that the data model— (the alpaca has taken the headset.)',
        "Back! The Data Model Docs say which column to join on. Set the query's join to— (static.)",
        'Open Hunch\'s Query Result, set "Join ON" to "account_id", then present.',
      ],
      wrong: [{ t: 'say', who: 'skyler', text: "That's not a join, Ada. Show me the joined numbers." }],
      replies: [
        {
          to: 'ledger',
          steps: [
            { t: 'say', who: 'odalys', pose: 'happy', text: 'I appreciate it. But he asked for a join, and I have never joined anything.' },
            { t: 'say', who: 'skyler', pose: 'think', text: 'I believe the tape. I want to see the two tables agree with it.' },
          ],
        },
        {
          to: 'model',
          steps: [
            { t: 'say', who: 'skyler', pose: 'think', text: 'Those are instructions. I would like to see somebody follow them.' },
          ],
        },
        {
          to: 'sql',
          steps: [
            { t: 'say', who: 'skyler', pose: 'shock', text: 'That is the join I do NOT trust. I can read the word "vibes" from here.' },
          ],
        },
      ],
    },

    { t: 'say', who: 'skyler', pose: 'happy', text: 'This tribunal finds Odalys Reyes... NOT GUILTY! The revenue is exactly where she left it.' },
    { t: 'say', who: 'odalys', pose: 'happy', text: 'Per my last email. And every email before it.' },
    { t: 'say', who: 'skyler', pose: 'sweat', text: 'Which means I keep the mug. Unless...' },
    { t: 'say', who: 'sam', pose: 'sweat', text: 'Can a word hold a mug? I nominate "vibes".' },
    { t: 'say', who: 'skyler', pose: 'smug', text: 'Granted! The word "vibes" may hold the mug. I will carry it on the word\'s behalf. Sadly.' },
    { t: 'say', who: 'observer', pose: 'think', text: 'A question from the board. Who is the human in the loop?' },
    { t: 'say', who: 'skyler', text: 'Ada.' },
    { t: 'say', who: 'ada', pose: 'think', text: '(The loop is me. The loop has always been me.)' },
    { t: 'say', who: 'observer', pose: 'think', text: 'One more. The join. Was it an AI join?' },
    { t: 'say', who: 'ada', pose: 'think', text: '(That was the problem, Sterling.)' },
    { t: 'say', who: 'brad', pose: 'sweat', text: "(retitles his slide 'Key Learnings'. It joins the deck twice. He counts both. Dramatically.)" },
    {
      t: 'end',
      title: 'Not guilty!',
      text: 'Action items: Make Hunch join through the data model (Elliot). Rewrite line one of the instructions (the committee). Delete the post (Brad). Call Brad\'s mom (Brad). Follow up (nobody).',
      choices: [
        { id: 'model', label: 'Make Hunch join through the data model (Elliot)' },
        { id: 'prompt', label: "Rewrite line one of Hunch's instructions (the committee)" },
        { id: 'post', label: 'Delete the "DOUBLE" post (Brad)' },
      ],
    },
  ],
};
