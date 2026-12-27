import type { Case } from '../../engine/types';
import { cCast } from '../cast';
import { c1, C_SPOTS } from './c1';

/**
 * Series C, Case 2: The Case of the Monday Dip.
 * A Monday in March 2028, the Growth War Room, then the same Wednesday. Hunter consults Tuesday to Thursday,
 * so on Monday he is on a farm call, in the blazer from the waist up. Wren Backfill, who inherited his
 * pipelines in 2024, speaks to him for the first time; they do not meet in person until Case 5.
 * Truth: every Monday at 9:00 the dashboard shows Sunday at about 40% of a normal day. Nothing is lost. The
 * mobile app saves events and sends them when a phone reconnects, so Sunday is still arriving on Monday
 * morning. The chart's own footer says the data is complete through Saturday. By Wednesday Sunday is 531.
 * Fix: grey out any day that is not complete yet, and read the footer.
 */
// On Monday he is a face on a laptop, so his nameplate says so.
const cast = { ...cCast, hunter_consult: { ...cCast.hunter_consult!, title: 'Attribution consultant (on a farm call)', spot: 'farmcall' as const } };

export const c2: Case = {
  id: 'monday-dip',
  number: 26,
  label: '2',
  season: 'C',
  set: 'warroom',
  title: 'The Case of the Monday Dip',
  tagline: 'Every Monday, Sunday disappears. Every Wednesday, it is back. Nobody looks on Wednesdays.',
  player: 'ada',
  sidekick: 'elliot',
  spots: { ...C_SPOTS, hunter_consult: 'farmcall', wren: 'witness' },
  cast,
  evidence: {
    dashboard: {
      id: 'dashboard',
      pic: 'dashboard_footer',
      name: 'Monday Dashboard (Mon 9:00)',
      icon: '📊',
      summary: "Brad's growth chart, as it looked at the Monday review.",
      detail:
        'GROWTH DASHBOARD · Conversions by day, last week\nViewed Monday, 9:00\n\nMon 540 · Tue 552 · Wed 548 · Thu 531 · Fri 526 · Sat 538 · Sun 212\n\nA normal day: about 540.\nSunday: −61% vs. a normal day.\n\n(Footer, in 9-point type)\nData complete through Saturday 23:59.',
    },
    dashboard_wed: {
      id: 'dashboard_wed',
      name: 'Monday Dashboard (Wed 9:00)',
      icon: '📊',
      summary: 'The same chart of the same week, two days later.',
      detail:
        'GROWTH DASHBOARD · Conversions by day, last week\nViewed Wednesday, 9:00\n\nMon 540 · Tue 552 · Wed 548 · Thu 531 · Fri 526 · Sat 538 · Sun 531\n\nA normal day: about 540.\nSunday: −2% vs. a normal day.\n\n(Footer, in 9-point type)\nData complete through Monday 23:59.',
    },
    loadlog: {
      id: 'loadlog',
      name: 'Pipeline Load Log',
      icon: '🧾',
      summary: 'Every run of the events pipeline last week.',
      detail:
        'PIPELINE LOAD LOG · events pipeline · last week\n\nHourly runs: 168\nFailed: 0\nRejected events: 0\nEvents loaded after the day they happened: 14,212\n\nOn call: W. Backfill. Pages last week: 0.',
    },
    arrival: {
      id: 'arrival',
      name: 'Event Arrival Report',
      icon: '⏱️',
      summary: "Wren's report on how long events take to reach the warehouse.",
      detail:
        "EVENT ARRIVAL REPORT · time from event to warehouse\n\nShare of each Sunday's conversions loaded by Monday 9:00, last four Sundays:\n  38% · 41% · 40% · 39%\n\nAll events loaded within 48 hours: 99.6%\n\nSlowest source: the mobile app, which saves events and sends them when a phone reconnects.\n\nRequests for this report, all time: 0.",
    },
    pipeline: {
      id: 'pipeline',
      name: 'pipeline.py, lines 211–213',
      icon: '🐍',
      summary: "Three lines of Hunter's 2022 pipeline. Wren knows them by heart.",
      detail: 'pipeline.py · lines 211 to 213\n\n211: def load_events(batch):\n212:     # TODO: handle late events (H., 2022)\n213:     insert(batch)  # late or not, in it goes',
    },
    changelog: c1.evidence.changelog!,
    poster: c1.evidence.poster!,
    mug: {
      id: 'mug',
      name: 'The Shame Mug',
      icon: '☕',
      summary: 'Last awarded to a redirect.',
      detail: '"World\'s Okayest PM." Chipped.\nLast awarded to /go, a redirect. Somebody forwarded it.',
    },
  },
  startingEvidence: ['dashboard', 'changelog', 'poster', 'mug'],
  steps: [
    // The sign reads 29 until Brad reaches it, so the case opens away from the wall it hangs on.
    { t: 'scene', spot: 'prosecution' },
    { t: 'narrate', text: "The Growth War Room. Monday, 9:00. Brad's weekly growth review has never once been about growth going down." },
    { t: 'say', who: 'brad', pose: 'shock', text: 'Everyone. Look at Sunday. Sunday is gone.' },
    { t: 'narrate', text: 'Brad crosses to the wall. *clack* The sign flips from 29 to: DAYS SINCE SOMEONE BLAMED ATTRIBUTION: 0.' },
    { t: 'say', who: 'hunter_consult', pose: 'sweat', text: 'Twenty-nine days. We almost had a month.' },
    { t: 'say', who: 'skyler', text: 'Order. Mr. Upward, who are you blaming?' },
    { t: 'say', who: 'brad', pose: 'smug', text: 'Attribution. And the pipeline. Whichever one is cheaper to fix.' },
    { t: 'say', who: 'wren', text: 'Wren Backfill, data engineer. The pipeline has been mine since 2024.' },
    { t: 'say', who: 'wren', pose: 'think', text: 'It was his before that.' },
    { t: 'say', who: 'hunter_consult', pose: 'happy', text: 'Hi! Hunter. I wrote it. I dressed for the call, from the waist up.' },
    { t: 'say', who: 'wren', text: 'I know your code. Line 212 is my favorite.' },
    { t: 'say', who: 'hunter_consult', pose: 'sweat', text: 'Nobody has a favorite line. What is on line 212?' },
    { t: 'say', who: 'wren', pose: 'smug', text: 'You will see.' },
    { t: 'say', who: 'elliot', pose: 'think', text: 'For the class: a number that falls on the same day every week is usually a calendar, not a catastrophe.' },
    { t: 'say', who: 'ada', pose: 'think', text: '(Sunday ended nine hours ago. Brad is already holding the funeral.)' },

    {
      t: 'cross',
      title: 'The Weekend Vanishes',
      witness: 'brad',
      idle: 'I could look at Tuesday instead. Tuesday is fine. Tuesday is always fine.',
      statements: [
        {
          text: 'Every Monday at nine, I review the last seven days. Rain or shine.',
          define: {
            word: 'review',
            steps: [{ t: 'say', who: 'brad', pose: 'smug', text: 'Review: I look at the chart until it agrees with me. Usually by 9:05.' }],
          },
          press: [
            { t: 'say', who: 'brad', text: 'I have run 88 of these reviews, and Sunday has dipped in all 88.' },
            { t: 'say', who: 'ada', pose: 'think', text: '(All 88? Every one?)' },
          ],
        },
        {
          text: 'This chart is final. These are the real numbers, straight from the warehouse.',
          define: {
            word: 'final',
            steps: [{ t: 'say', who: 'brad', pose: 'happy', text: 'Final: it is on the dashboard, and dashboards are final. It is in the name. Dash. Board.' }],
          },
          press: [
            { t: 'say', who: 'brad', text: 'The warehouse does not lie. It is a warehouse: it just holds things.' },
            { t: 'say', who: 'ada', pose: 'think', text: '(Holds them... once they arrive?)' },
          ],
          contradiction: { evidence: 'dashboard' },
          objection: 'READ THE FOOTER!',
          onCorrect: [
            { t: 'say', who: 'ada', pose: 'point', text: 'The footer: "Data complete through Saturday 23:59." Sunday is on your chart, but it has not finished arriving.' },
            { t: 'say', who: 'brad', pose: 'shock', text: 'There is a footer?!' },
            { t: 'say', who: 'elliot', pose: 'sweat', text: 'I added it in 2027, in 9-point type. That one is on me.' },
            { t: 'say', who: 'brad', pose: 'sweat', text: 'Then why is Sunday on the chart at all?' },
            { t: 'say', who: 'elliot', pose: 'think', text: 'Because the chart always draws seven days. It draws the unfinished one exactly like the rest.' },
            { t: 'react', emoji: ['🔍', '📅', '😬', '🦆'] },
          ],
        },
        {
          text: 'Sunday conversions fell 61%, from 540 to 212. That is not a dip, that is a cliff.',
          define: {
            word: 'cliff',
            steps: [{ t: 'say', who: 'brad', pose: 'smug', text: 'Cliff: a dip with better branding.' }],
          },
          press: [{ t: 'say', who: 'brad', pose: 'happy', text: 'I have named it the Sunday Cliff. It has its own slide, and the slide has a cliff on it.' }],
          bonus: {
            answer: { evidence: 'dashboard' },
            steps: [
              { t: 'say', who: 'ada', pose: 'point', text: 'You are comparing six whole days with one that is nine hours old. I would not name it yet.' },
              { t: 'say', who: 'brad', pose: 'smug', text: 'It is on the chart, and the chart is final. I have said so under oath.' },
            ],
          },
        },
        {
          text: 'It happens every single Monday.',
          define: {
            word: 'every single',
            steps: [{ t: 'say', who: 'brad', pose: 'sweat', text: 'Every single: most Mondays. The ones I remember.' }],
          },
          press: [
            { t: 'say', who: 'ada', text: 'And on Wednesdays?' },
            { t: 'say', who: 'brad', text: 'I do not look on Wednesdays. Wednesdays are for strategy.' },
            { t: 'say', who: 'ada', pose: 'think', text: '(So nobody has ever looked at a Sunday on a Wednesday.)' },
          ],
        },
        {
          text: "Wren's pipeline drops the weekend. Or the model does. One of them!",
          press: [{ t: 'say', who: 'wren', pose: 'think', text: 'Line 1 of my job description: "Do not drop things."' }],
          bonus: {
            answer: { evidence: 'changelog' },
            steps: [
              { t: 'say', who: 'ada', pose: 'point', text: 'The rules have not changed since March 2022. If the model dropped Sundays, it has been dropping them for six years.' },
              { t: 'say', who: 'brad', pose: 'smug', text: '...Then it is consistent!' },
            ],
          },
        },
      ],
      hints: [
        'Brad is sure the chart is final. Charts usually say how final they are, somewhere small.',
        'Look at the very bottom of the Monday Dashboard.',
        'Present the Monday Dashboard against statement 2, "this chart is final".',
      ],
      wrong: [
        { t: 'say', who: 'brad', pose: 'smug', text: 'And yet Sunday is still gone.' },
        { t: 'say', who: 'skyler', text: 'Credibility deducted.' },
      ],
    },

    { t: 'say', who: 'skyler', text: 'Ms. Backfill. Mr. Upward says your pipeline drops Sundays.' },
    { t: 'say', who: 'wren', text: 'It does not drop anything. I will testify to that, line by line.' },

    {
      t: 'cross',
      title: 'Every Event Lands',
      witness: 'wren',
      idle: 'The pipeline ran twice while you were thinking. Both fine.',
      statements: [
        {
          text: 'The pipeline loads new events every hour. 168 runs last week.',
          define: {
            word: 'every hour',
            steps: [{ t: 'say', who: 'wren', text: 'Every hour: 24 a day, seven days a week. I have been awake for some of them.' }],
          },
          press: [
            { t: 'say', who: 'wren', text: 'I also keep a report on how long events take to arrive. Nobody has ever asked for it.' },
            { t: 'say', who: 'ada', pose: 'happy', text: 'I am asking.' },
            { t: 'gain', evidence: 'arrival', text: '⏱️ Event Arrival Report added to your Evidence Drive.' },
          ],
        },
        {
          text: 'It has never rejected an event. Not one.',
          define: {
            word: 'rejected',
            steps: [{ t: 'say', who: 'wren', text: 'Rejected: refused at the door. Nothing gets refused, and everything gets in eventually.' }],
          },
          press: [
            { t: 'say', who: 'wren', pose: 'smug', text: 'Rejected events: zero. My pager would tell me, loudly, at 3 a.m.' },
            { t: 'gain', evidence: 'loadlog', text: '🧾 Pipeline Load Log added to your Evidence Drive.' },
          ],
        },
        {
          text: "Hunter's code handles late events. Line 212.",
          tell: {
            word: 'Line',
            steps: [
              { t: 'narrate', text: '(In slow motion: Wren says "Line 212", and her lips go on to add the column. Column five.)' },
              { t: 'say', who: 'ada', pose: 'think', text: '(A tell: she knows his code by line and column. That is not nerves. That is devotion.)' },
            ],
          },
          define: {
            word: 'handles',
            steps: [{ t: 'say', who: 'wren', text: 'Handles: loads them whenever they show up. Late or not, in they go.' }],
          },
          press: [
            { t: 'say', who: 'hunter_consult', pose: 'sweat', text: 'I wrote line 212? ...I did write line 212.' },
            { t: 'say', who: 'wren', pose: 'smug', text: 'Would you like to hear it?' },
            { t: 'gain', evidence: 'pipeline', text: '🐍 pipeline.py, lines 211–213 added to your Evidence Drive.' },
          ],
        },
        {
          text: 'So every Sunday event is in the dashboard by Monday at nine.',
          press: [
            { t: 'say', who: 'wren', text: 'Events come in, and I load them. When they come in is up to the phones.' },
            { t: 'say', who: 'ada', pose: 'think', text: '(Up to the phones...)' },
          ],
          bonus: {
            answer: { evidence: 'dashboard' },
            steps: [
              { t: 'say', who: 'ada', pose: 'point', text: 'The dashboard says it was complete through Saturday. On Monday at nine, that is not Sunday.' },
              { t: 'say', who: 'wren', pose: 'think', text: 'That is what the dashboard says. I would rather hear it from my own pipeline. I do keep a report.' },
            ],
          },
          contradiction: { evidence: 'arrival' },
          objection: "THEY'RE STILL ARRIVING!",
          onCorrect: [
            { t: 'say', who: 'ada', pose: 'point', text: "Your own report. By Monday at nine, only about 40% of a Sunday's conversions have reached the warehouse." },
            { t: 'say', who: 'ada', text: 'The rest are on their way: 99.6% of events are loaded within 48 hours.' },
            { t: 'say', who: 'wren', pose: 'shock', text: '...The mobile app. It saves events until the phone reconnects.' },
            { t: 'say', who: 'wren', pose: 'think', text: 'People do not open laptops on Sunday. Sunday is still on the bus home.' },
            { t: 'say', who: 'hunter_consult', pose: 'happy', text: 'See? It is handled. A TODO is a kind of handling.' },
            { t: 'say', who: 'elliot', pose: 'smug', text: 'A TODO is a kind of homework, Hunter.' },
            { t: 'react', emoji: ['📱', '🚌', '📈'] },
          ],
        },
        {
          text: 'If the numbers are low, the numbers are low.',
          define: {
            word: 'low',
            steps: [{ t: 'say', who: 'wren', pose: 'think', text: 'Low: fewer than I expected. I report it. I do not explain it.' }],
          },
          press: [{ t: 'say', who: 'wren', text: 'I do not round and I do not guess. I load.' }],
        },
      ],
      hints: [
        'Wren is right about her pipeline. Ask her about when the events arrive.',
        'She says everything is in by Monday at nine. Her own report says how much is. Press statement 1 if you do not hold it yet.',
        'Present the Event Arrival Report against statement 4, "in the dashboard by Monday at nine". Pressing statement 1 hands it over.',
      ],
      wrong: [
        { t: 'say', who: 'wren', pose: 'think', text: 'Line 1: that is not evidence. Line 2: it still is not.' },
        { t: 'say', who: 'skyler', text: 'Credibility deducted.' },
      ],
    },

    { t: 'say', who: 'skyler', text: 'Then we wait for Sunday to finish arriving. Court resumes Wednesday at nine.' },
    { t: 'narrate', text: '(Wednesday, 9:00. The dashboard refreshes.)' },
    { t: 'update', from: 'dashboard', to: 'dashboard_wed', text: "📊 The Monday Dashboard refreshed. It now shows Wednesday's view." },
    { t: 'say', who: 'hunter_consult', pose: 'happy', text: 'It is Wednesday! I am billable!' },
    {
      t: 'present',
      who: 'skyler',
      prompt: 'Mr. Upward says Sunday fell 61%. Ms. Query, show me what Sunday really was.',
      answer: { evidence: 'dashboard_wed' },
      objection: 'SUNDAY CAME BACK!',
      onCorrect: [
        { t: 'say', who: 'ada', pose: 'point', text: "Wednesday's refresh: Sunday, 531. A normal day is about 540, so Sunday was down 2%, not 61%." },
        { t: 'say', who: 'brad', pose: 'shock', text: 'Sunday was... fine?' },
        { t: 'say', who: 'ada', pose: 'happy', text: 'Sunday was fine. It was just late.' },
        { t: 'say', who: 'brad', pose: 'sweat', text: 'I have been mourning Sunday every Monday for two years.' },
        { t: 'say', who: 'elliot', pose: 'think', text: 'For the class: never read the last day of a chart as final. Check where it says "complete through".' },
        { t: 'say', who: 'hunter_consult', pose: 'happy', text: 'So the sign can go back to 29?' },
        { t: 'say', who: 'skyler', text: 'No. Mr. Upward did blame attribution, so the sign stays at zero.' },
      ],
      hints: [
        'Sunday needed time to arrive. Has anything changed since Monday?',
        'The dashboard refreshed on Wednesday.',
        'Present the Monday Dashboard (Wed 9:00).',
      ],
      wrong: [
        { t: 'say', who: 'skyler', pose: 'think', text: 'That is not Sunday.' },
        { t: 'say', who: 'skyler', text: 'Credibility deducted.' },
      ],
    },

    { t: 'say', who: 'skyler', pose: 'happy', text: "Ms. Backfill's pipeline is NOT GUILTY, and so is the model. It counted every event it was given. Eventually." },
    { t: 'say', who: 'elliot', pose: 'sweat', text: 'I will grey out any day that is not complete yet. In 14-point type.' },
    { t: 'say', who: 'hunter_consult', pose: 'happy', text: 'And I will resolve the TODO on line 212. This quarter.' },
    { t: 'say', who: 'wren', pose: 'smug', text: 'Line 212 has heard "this quarter" since 2022.' },
    { t: 'say', who: 'hunter_consult', pose: 'sweat', text: '...Which quarter was not specified.' },
    { t: 'say', who: 'brad', pose: 'happy', text: 'I nominate Sunday for the mug.' },
    { t: 'say', who: 'skyler', text: 'Granted. Sunday gets the mug. It can collect it on Wednesday.' },
    {
      t: 'end',
      title: 'Not guilty! (Eventually.)',
      text: 'Action items: Grey out unfinished days, in 14-point type (Elliot). Read the footer (Brad). Resolve line 212, this quarter, any quarter (Hunter). Move the growth review to Wednesday (Brad, rejected by Brad).',
    },
  ],
};
