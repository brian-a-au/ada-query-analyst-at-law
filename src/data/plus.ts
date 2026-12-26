import type { Case, CrossExam, Evidence, Pose, Statement, Step } from '../engine/types';
import { aiCast } from './cast';

/**
 * New Game+, "The Case Studies". It opens once the main story is closed, Case 0
 * included; an expansion's cases are not needed for it, and their copies join
 * the list. Mika (product marketing) is turning each case into a customer
 * case study and Remi (data science) wants one label per case for a training
 * set, so every case is replayed with them attached:
 *
 *  - three bars of Credibility instead of five;
 *  - hints are metered: one bar each, and never the last bar;
 *  - two extra items sit in the Evidence Drive (Mika's draft, Remi's notebook);
 *  - the case opens with the two of them in Slack;
 *  - before the verdict Remi asks one more question, answered with evidence.
 *
 * The copies are built from the original cases by `plusCase`, so a fix to a
 * case is a fix to both. The answer to Remi's question must be something the
 * player is certain to hold at the end of the case, on every branch.
 */
interface PlusNotes {
  /** Mika's working title for the case study. Shown as the tagline on the New Game+ case list. */
  study: string;
  /** What Mika adds after the working title. */
  mika: string;
  /** Remi's reply in the channel. */
  remi: string;
  /** Remi's question before the verdict, and the id of the evidence that answers it. */
  ask: string;
  answer: string;
  /** Remi, once he has his label. */
  right: string;
  /** The first, vaguer hint. The second one names the evidence. */
  hint: string;
  /**
   * What is new to solve. In the case study the first witness tells a lie they did not tell in the main game,
   * and the lie from the main game no longer breaks the testimony (presenting it is free, and says so).
   */
  twist: {
    /** Where the new statement goes in the testimony, counting from 0. */
    at: number;
    /** Who says it, when the testimony has several speakers. */
    who?: string;
    text: string;
    /** The evidence that proves it wrong: a plain document the player holds during that testimony. */
    evidence: string;
    press: Step[];
    /** Played when it is caught. The main game's catch follows on its own. */
    catch: Step[];
    /** The vaguer hint. The last hint names the statement and the evidence. */
    hint: string;
  };
  /** Evidence the case study starts with that the main game hands over later (the twist's document, when a press gave it). */
  starts?: string[];
}

export const PLUS: Record<string, PlusNotes> = {
  'vanishing-signups': {
    study: 'From Missing to Mission',
    mika: 'Results: up to 100% of signups recovered.',
    remi: 'They were never lost. You cannot recover what was not lost. I give that title a 4% chance.',
    ask: 'Which document shows the signups never really fell? I want the source that does not depend on our tracking.',
    answer: 'billing',
    right: 'Billing. A second source that never touched the tracking. Label saved.',
    hint: 'Accounts get created somewhere that is not the analytics tool.',
    twist: {
      at: 2,
      text: 'And that dashboard is rock solid. The data team gave it a full tune-up this very quarter.',
      evidence: 'dashboard',
      press: [{ t: 'say', who: 'brad', pose: 'smug', text: 'It says DO NOT EDIT right in the title. That is how you know somebody cares.' }],
      catch: [
        { t: 'say', who: 'ada', pose: 'point', text: 'The dashboard itself. "Last edited by Hunter Legacy, 2024." Hunter left for an alpaca farm two years ago.' },
        { t: 'say', who: 'brad', pose: 'sweat', text: 'Then it has been solid for two years! Unsupervised!' },
      ],
      hint: 'Brad says the dashboard was tuned up this quarter. The dashboard says who touched it last, and when.',
    },
  },
  'nine-am-midnight': {
    study: "It's Always Wednesday Somewhere",
    mika: 'It has global appeal.',
    remi: 'That is false, in a way I can actually prove.',
    ask: 'Which document fixes the moment the deal was signed? Not the dashboard. The receipt.',
    answer: 'contract',
    right: 'A timestamp from the signing itself. I wish all my data arrived with a receipt.',
    hint: 'Something was signed. Signing leaves a certificate.',
    twist: {
      at: 1,
      text: 'And when a quarter closes is a judgment call. Nobody ever wrote it down.',
      evidence: 'policy',
      press: [{ t: 'say', who: 'brad', pose: 'smug', text: 'It is a vibe. Quarters end when they feel finished.' }],
      catch: [
        { t: 'say', who: 'ada', pose: 'point', text: 'Finance Policy, section 4.2. "A quarter closes at 11:59 PM Pacific Time on its last day." Written down.' },
        { t: 'say', who: 'brad', pose: 'sweat', text: 'Nobody has read past section 4.2!' },
        { t: 'say', who: 'ada', text: 'It is IN section 4.2.' },
      ],
      hint: 'Brad says nobody ever wrote down when a quarter closes. Finance writes everything down.',
    },
  },
  'winning-test': {
    study: 'Lose Overall. Win Everywhere.',
    mika: 'I do not fully understand it. It tested well.',
    remi: 'Annoyingly, that one is statistically accurate.',
    ask: 'The test was right and the total still fell. Which document explains why the mix of visitors changed?',
    answer: 'calendar',
    right: 'The campaign. The visitors changed, not the checkout. Label saved.',
    hint: 'Somebody launched something in week 3. Marketing writes those down.',
    twist: {
      at: 1,
      text: 'Dana\'s redesign ADDED steps to checkout. More popups. More friction. I counted.',
      evidence: 'figma',
      press: [{ t: 'say', who: 'brad', pose: 'smug', text: 'I counted with my eyes. They are very accurate eyes.' }],
      catch: [
        { t: 'say', who: 'ada', pose: 'point', text: 'Dana\'s own Figma comments: "removed 3 of the 5 Are-you-sure popups". She took steps out.' },
        { t: 'say', who: 'dana', pose: 'think', text: 'It was five, Brad. It was five for four years.' },
        { t: 'say', who: 'brad', pose: 'sweat', text: 'Two popups is still popups!' },
      ],
      hint: 'Brad says the redesign added popups. Dana left notes on exactly what she changed.',
    },
  },
  'beloved-feature': {
    study: '82% Love. 100% Vibes.',
    mika: 'The pull quote is from a customer who stayed.',
    remi: 'Sample: the people who were still here. I would like a word with the people who were not.',
    ask: 'The survey only reached customers who stayed. Which document hears from the ones who left?',
    answer: 'notebook',
    right: 'The people who left. The survey never met them. That is the whole bias.',
    hint: 'Somebody phones every customer who cancels. And takes notes.',
    twist: {
      at: 3,
      text: 'And customers never asked us for anything else. Not one request went unbuilt.',
      evidence: 'roadmap',
      press: [{ t: 'say', who: 'brad', pose: 'smug', text: 'We have a suggestion box. It is always empty. I empty it.' }],
      catch: [
        { t: 'say', who: 'ada', pose: 'point', text: 'The Q2 roadmap. "Cut for time: Export to CSV. Ticket age: 3 years. 400 upvotes."' },
        { t: 'say', who: 'brad', pose: 'sweat', text: 'Upvotes are not customers!' },
        { t: 'say', who: 'sade', pose: 'smug', text: 'They are 400 of them, young man.' },
      ],
      hint: 'Brad says no request ever went unbuilt. The roadmap lists what was cut.',
    },
  },
  'nps-94': {
    study: '94: The Billboard Years',
    mika: 'Ingrid wants a sequel billboard.',
    remi: 'Ask people the second they succeed and they are happy. That is not a finding. That is a mood.',
    ask: 'Which study asked customers who were not picked by a pop-up at their happiest moment?',
    answer: 'report',
    right: 'A sample nobody caught in a good mood. Thirty-one it is.',
    hint: 'There were two NPS numbers. One of them came from the research team.',
    twist: {
      at: 3,
      text: 'And the number was checked by an expert. Brad holds a certification in NPS.',
      evidence: 'lanyard',
      press: [{ t: 'say', who: 'ingrid', pose: 'smug', text: 'He told me so himself. At length. In the carpool lane.' }],
      catch: [
        { t: 'say', who: 'ada', pose: 'point', text: 'His conference lanyard. One session attended: "NPS Is a Feeling". That is not a certification. That is a mood.' },
        { t: 'say', who: 'brad', pose: 'sweat', text: 'It was a keynote! There was a lanyard!' },
        { t: 'say', who: 'ingrid', pose: 'think', text: '...I should have asked to see the certificate.' },
      ],
      hint: 'Ingrid says an expert checked the number. The expert is still wearing proof of his training.',
    },
  },
  'endless-trial': {
    study: 'Free Forever: A Pricing Journey',
    mika: 'Legal has notes.',
    remi: 'Revenue from a 100% coupon: zero. Confidence: total.',
    ask: 'A coupon made for one ad read ended up everywhere. Which document shows how strangers found it?',
    answer: 'forum',
    right: 'A coupon, a forum and no expiry date. I would have predicted this. Afterwards.',
    hint: 'Bargain hunters share codes. In public.',
    twist: {
      at: 1,
      text: 'And her whole offer is the product for free. Forever. It says so on the blimp.',
      evidence: 'brief',
      press: [{ t: 'say', who: 'brad', pose: 'smug', text: 'I did not read the blimp. I felt the blimp.' }],
      catch: [
        { t: 'say', who: 'ada', pose: 'point', text: 'The Campaign Brief. "Offer: 14-day free trial, then standard pricing." Nothing in it is free forever.' },
        { t: 'say', who: 'ingrid', pose: 'smug', text: 'I do not give things away, Brad. I position them.' },
        { t: 'say', who: 'brad', pose: 'shock', text: 'Then who is giving it away?!' },
      ],
      hint: 'Brad says the campaign\'s offer is free forever. The campaign has a brief.',
    },
  },
  'infinite-users': {
    study: '100,000 Reasons (60,000 Verified)',
    mika: 'The second part is in a smaller font.',
    remi: 'I like that the title comes with its own error bar.',
    ask: 'Before anyone counts users, I want the raw data. Which document has one row per account?',
    answer: 'log',
    right: 'One row per account, straight from production. You count from that, not from the press release.',
    hint: 'Not a dashboard, a memo or a press release. The thing they were all made from.',
    twist: {
      at: 3,
      text: 'And he checked no source of any kind before he announced it. Per his own press release.',
      evidence: 'press',
      press: [{ t: 'say', who: 'odalys', pose: 'think', text: 'A claim with no source is a rumor, Mr. Upward. I do not audit rumors. I end them.' }],
      catch: [
        { t: 'say', who: 'ada', pose: 'point', text: 'His own press release: "I looked at the dashboard, and there it was." He checked one source.' },
        { t: 'say', who: 'odalys', pose: 'think', text: 'One source is a rumor with a login. ...But it is a source. That sentence is withdrawn.' },
      ],
      hint: 'Odalys says Brad checked no source at all. He was quoted on exactly where he looked.',
    },
  },
  'final-v7': {
    study: 'FINAL_v8: The Case Study',
    mika: 'I will rename it before launch. Probably.',
    remi: 'Please do not. Nothing named FINAL has ever been final. The base rate is zero.',
    ask: 'A typed-over cell fooled the board. Which document should the number have been read from all along?',
    answer: 'billing',
    right: 'The source of truth was one tab away the whole time. Label saved.',
    hint: 'One system knows what customers are actually charged.',
    twist: {
      at: 2,
      text: 'And that pipeline has not run in weeks. Everyone knows it is flaky.',
      evidence: 'billing',
      press: [{ t: 'say', who: 'brad', pose: 'smug', text: 'I heard it in a hallway. Hallways are never wrong.' }],
      catch: [
        { t: 'say', who: 'ada', pose: 'point', text: 'Billing System ARR. "Pipeline status: healthy. Last run: 6:00 AM today."' },
        { t: 'say', who: 'brad', pose: 'sweat', text: 'Six AM? Who is awake at six AM?' },
        { t: 'say', who: 'ada', text: 'The pipeline.' },
      ],
      hint: 'Brad says the pipeline has not run in weeks. One document says when it last ran.',
    },
  },
  'slop-join': {
    study: 'Revenue, Doubled (By Accident)',
    mika: 'Hunch offered to write it. I said no.',
    remi: 'A join on vibes has no confidence interval. It has a horoscope.',
    ask: 'Hunch guessed how to join the tables. Which document says how the join is supposed to be done?',
    answer: 'model',
    right: 'It was documented. Hunch did not read the docs. I relate, and I disapprove.',
    hint: 'Elliot wrote it down. Elliot writes everything down.',
    twist: {
      at: 1,
      text: 'It doubled since last month. Finance\'s own records will confirm the trend.',
      evidence: 'ledger',
      press: [{ t: 'say', who: 'hunch', pose: 'smug', text: 'I have not seen Finance\'s records. I am confident about them anyway.' }],
      catch: [
        { t: 'say', who: 'ada', pose: 'point', text: 'Odalys\'s ledger tape. Per customer: $2,090. "Same as last month." Nothing doubled.' },
        { t: 'say', who: 'hunch', pose: 'sweat', text: 'Then the doubling happened somewhere else. Possibly in me.' },
      ],
      hint: 'Hunch says Finance will confirm the doubling. Finance keeps a tape.',
    },
  },
  'shifting-metric': {
    study: 'One Question, Three Answers, All Confident',
    mika: 'Hunch has reviewed it three times. Differently.',
    remi: 'I asked Hunch what its temperature was. It said "comfortable".',
    ask: 'Three answers to one question. Which document holds the single definition everyone should have used?',
    answer: 'dictionary',
    right: 'One definition, written down. Everything else is sampling from opinions.',
    hint: 'Metrics have meanings. Somebody keeps the list.',
    twist: {
      at: 3,
      text: 'The definition was approved by committee. A meeting was held. People agreed.',
      evidence: 'notes',
      press: [{ t: 'say', who: 'hunch', pose: 'smug', text: 'I have the meeting summary. It is very thorough about who attended.' }],
      catch: [
        { t: 'say', who: 'ada', pose: 'point', text: 'The meeting summary. Attendees: four notetakers. "Humans present: 0. Decisions: none were made."' },
        { t: 'say', who: 'hunch', pose: 'sweat', text: 'The notetakers seemed aligned.' },
      ],
      hint: 'Hunch says people met and agreed on the definition. There is a summary of that meeting.',
    },
  },
  'missing-rows': {
    study: 'All Roads Lead to Ohio',
    mika: 'Chip still has the truck.',
    remi: 'A thousand rows out of forty-eight million. The sample is not just small. It is sorted, which is worse.',
    ask: 'Hunch read the top of the table. Which document counts the whole table, state by state?',
    answer: 'geo',
    right: 'Every row, counted. Ohio was 3% all along.',
    hint: 'The same table Hunch used, but counted all the way down.',
    twist: {
      at: 2,
      text: 'Every customer this company spoke to this week was in Ohio. The calls confirm it.',
      evidence: 'notebook',
      press: [{ t: 'say', who: 'hunch', pose: 'smug', text: 'I did not listen to the calls. I inferred the calls.' }],
      catch: [
        { t: 'say', who: 'ada', pose: 'point', text: 'Sade\'s notebook. Portland. Austin. Lagos, by video. "Ohio calls this week: 0."' },
        { t: 'say', who: 'hunch', pose: 'sweat', text: 'It is handwritten. I respect it from a distance.' },
      ],
      hint: 'Hunch says this week\'s calls were all to Ohio. Somebody writes down every call.',
    },
  },
  'four-pats': {
    study: 'Four Customers for the Price of One',
    mika: 'Persona: "Pat". All four of him.',
    remi: 'Deduplicate, then count. I have that tattooed. Twice, by mistake.',
    ask: 'One person, four records. Which document puts the four identities side by side?',
    answer: 'identity',
    right: 'Four rows, one Pat. Label saved. Just the once.',
    hint: 'A table that lists who Hunch thinks these four people are.',
    twist: {
      at: 1,
      who: 'pat_web',
      text: 'And nobody who looked at that pricing page ever became a customer. Least of all me.',
      evidence: 'crm',
      press: [{ t: 'say', who: 'pat_web', pose: 'sweat', text: 'I look at many pricing pages. It is a hobby. It goes nowhere.' }],
      catch: [
        { t: 'say', who: 'ada', pose: 'point', text: 'The CRM record for Pat S. "Says they first saw us on the pricing page." Somebody from that page became a customer.' },
        { t: 'say', who: 'pat_web', pose: 'sweat', text: 'Many people look at pricing pages. Some of them are me.' },
      ],
      hint: 'The web visitor says nobody from the pricing page ever became a customer. One customer\'s record says where they first saw us.',
    },
  },
  'pipeline-almost': {
    study: 'Basically Booked',
    mika: 'Val approved it with a thumbs-up.',
    remi: 'Probability that a thumbs-up is a contract: low. I could fit a model. I would rather not.',
    ask: 'Signed and almost signed got added together. Which document splits the deals by how far along they really are?',
    answer: 'crm',
    right: 'Stage by stage. Signed is a stage. Almost is a different stage.',
    hint: 'Every deal sits in a stage. Something lists them that way.',
    twist: {
      at: 1,
      text: 'And somebody typed that figure onto slide 9 by hand. A person chose that number.',
      evidence: 'deck',
      press: [{ t: 'say', who: 'bea', pose: 'think', text: 'Numbers do not walk onto slides, Ms. Query. In my experience they are carried.' }],
      catch: [
        { t: 'say', who: 'ada', pose: 'point', text: 'Slide 9. "Source: Bookings report (auto-generated)." Nobody typed it. A report produced it.' },
        { t: 'say', who: 'bea', pose: 'think', text: 'Auto-generated. Then a person did not choose it. Noted, and withdrawn.' },
      ],
      hint: 'Bea says a person typed the figure onto the slide. The slide names its own source.',
    },
  },
  'revenue-not-started': {
    study: 'Revenue: Coming Soon',
    mika: 'Launching in Q3. Or Q4. We will see.',
    remi: 'You cannot recognize what has not happened yet. That is also my position on forecasts.',
    ask: 'Which document comes from the person who actually runs the kickoff calls?',
    answer: 'calendar',
    right: "Sade's calendar. The person who runs the call knows whether it happened.",
    hint: 'Kickoff calls go in a calendar. Whose?',
    twist: {
      at: 1,
      text: 'And the deck\'s author has no other ventures. Diligence checked.',
      evidence: 'profile',
      press: [{ t: 'say', who: 'bea', pose: 'think', text: 'We check the people as well as the numbers. The people are usually easier.' }],
      catch: [
        { t: 'say', who: 'ada', pose: 'point', text: 'His profile. Also: "Building something new" (stealth), three years.' },
        { t: 'say', who: 'brad', pose: 'sweat', text: 'It is very stealth. Even I do not know what it is.' },
        { t: 'say', who: 'bea', pose: 'think', text: 'Request 19d: opened.' },
      ],
      hint: 'Bea says the deck\'s author has no other ventures. His profile is in the data room.',
    },
  },
  'setup-fee-arr': {
    study: 'The Fee That Believed It Was a Subscription',
    mika: 'It tested 40% better than the truth.',
    remi: 'Renaming a variable does not change its distribution. I checked.',
    ask: 'The name says subscription. Which document shows how the fee is really billed?',
    answer: 'invoice',
    right: 'One-time. It says so on the invoice. The name was never data.',
    hint: 'Look at what one customer was actually charged in September.',
    twist: {
      at: 3,
      text: 'And nothing in that deck says roughly. I only say it out loud. On paper I am exact.',
      evidence: 'deck',
      press: [{ t: 'say', who: 'lena', pose: 'smug', text: 'Paper is where I keep my precision. My mouth is for vibes.' }],
      catch: [
        { t: 'say', who: 'ada', pose: 'point', text: 'Slide 4. Speaker note from Lena: "roughly."' },
        { t: 'say', who: 'lena', pose: 'sweat', text: 'That note was roughly private.' },
      ],
      hint: 'Lena says the deck never says roughly. Slides have notes as well as numbers.',
    },
  },
  'customer-family-tree': {
    study: 'Fourteen New Friends (One Old)',
    mika: 'Halden gave us a quote. Both of them.',
    remi: 'One entity, two rows. That is not growth. That is a join.',
    ask: 'Which document did the customer publish themselves, before any of this reached our CRM?',
    answer: 'press',
    right: 'Their own press release. The customer told everyone. Our CRM was not on the list.',
    hint: 'It did not come from Synergyly at all.',
    twist: {
      at: 2,
      text: 'Object: Churn. Records lost in Q3: zero. Source: the CRM.',
      evidence: 'deck',
      press: [{ t: 'say', who: 'omar', pose: 'think', text: 'Field: confidence. Value: high. Last verified: never.' }],
      catch: [
        { t: 'say', who: 'ada', pose: 'point', text: 'Slide 6, in the smaller print: "Customers lost in Q3: 3." Your own CRM fed that slide.' },
        { t: 'say', who: 'omar', pose: 'sweat', text: 'Field: memory. Value: selective.' },
      ],
      hint: 'Omar says the CRM lost no customers in Q3. The deck was built from that same CRM.',
    },
  },
  'cac-shortcut': {
    study: '$180: The Dream',
    mika: 'Results: up to $180.',
    remi: 'Every ratio is two decisions. Nobody looked at the one underneath.',
    ask: 'The number was never meant for a deck. Which document says what it was built for?',
    answer: 'spec',
    right: 'The spec said what the number was for. In capitals. Capitals do not survive a chart export.',
    hint: 'Priya labels everything. Including this metric.',
    twist: {
      at: 3,
      text: 'And Mr. Upward presented that number soberly. Without embellishment.',
      evidence: 'deck',
      press: [{ t: 'say', who: 'bea', pose: 'think', text: 'I am told he was restrained. I am told this by him.' }],
      catch: [
        { t: 'say', who: 'ada', pose: 'point', text: 'Slide 8, speaker note from Brad: "best in class. pause for gasp."' },
        { t: 'say', who: 'brad', pose: 'sweat', text: 'Nobody gasped. I paused for nothing.' },
        { t: 'say', who: 'bea', pose: 'think', text: 'Withdrawn. He embellished.' },
      ],
      hint: 'Bea says Brad presented the number without embellishment. His slide has a speaker note.',
    },
  },
  'margin-glow-up': {
    study: '84% and Glowing',
    mika: 'Hero image: a bowling pin.',
    remi: 'Outlier check: a bowling night that cost $410,000. I would have flagged that. Probably.',
    ask: 'Which document is the cost that went missing from cost of revenue?',
    answer: 'bill',
    right: 'The cloud bill. It was filed under bowling. Label saved, under cloud.',
    hint: 'It is an invoice, and it is for running the product.',
    twist: {
      at: 3,
      text: 'And nobody put the hosting number in front of investors. It stayed in the ledger.',
      evidence: 'deck',
      press: [{ t: 'say', who: 'yuki', pose: 'think', text: 'I only export. I never present. Presenting needs a mouse.' }],
      catch: [
        { t: 'say', who: 'ada', pose: 'point', text: 'Slide 10. "Hosting: $9,000 for the quarter. Extremely efficient infrastructure." It is in front of investors, with an adjective.' },
        { t: 'say', who: 'yuki', pose: 'shock', text: 'Ctrl + Z. Ctrl + Z. It does not work on slides.' },
      ],
      hint: 'Yuki says the hosting number never reached investors. Check what the deck prints.',
    },
  },
  'runway-longer': {
    study: 'Eleven Months of Confidence',
    mika: 'I ordered a coat for the cover.',
    remi: 'A forecast with no interval is a wish. Three months, plus or minus the truth.',
    ask: 'The model spread a payment over three years. Which document holds the date the cash really leaves?',
    answer: 'po',
    right: 'The payment date was in the contract all along. Cash has a calendar.',
    hint: 'The discount came with terms. Read the terms.',
    twist: {
      at: 1,
      text: 'And we are not telling anyone we are strong. The deck only shows the math.',
      evidence: 'deck',
      press: [{ t: 'say', who: 'kofi', pose: 'think', text: 'A model does not have opinions. I removed them in tab nine.' }],
      catch: [
        { t: 'say', who: 'ada', pose: 'point', text: 'Slide 14. "We are raising from a position of strength."' },
        { t: 'say', who: 'kofi', pose: 'sweat', text: 'I modelled the position. I did not model the strength.' },
      ],
      hint: 'Kofi says the deck only shows the math. Read the second line of the slide.',
    },
  },
  'series-b-final-final': {
    study: 'FINAL_FINAL: A Love Story',
    mika: 'The last one before the origin story.',
    remi: 'Euros became dollars twice. Label your axes. Then label your columns.',
    ask: 'Which document follows one euro contract all the way from the source to the deck?',
    answer: 'trace',
    right: 'One contract, every step. If you can follow one row, you can trust the total.',
    hint: 'Somebody traced a single invoice, step by step.',
    twist: {
      at: 2,
      text: 'Row 12. Kestrel. Region: United States. A dollar contract. No conversion required.',
      evidence: 'contract',
      press: [{ t: 'say', who: 'hunch', pose: 'think', text: 'Column B says what column B was told. Source: column B.' }],
      catch: [
        { t: 'say', who: 'ada', pose: 'point', text: 'The Kestrel order form. Kestrel GmbH. Currency: EUR. Annual value: €100,000.' },
        { t: 'say', who: 'hunch', pose: 'sweat', text: 'Then row 12 has been lying to column B. I only read it out.' },
      ],
      hint: 'The workbook says Kestrel is a dollar contract. You hold the contract.',
    },
  },
  'butler-did-it': {
    study: 'Polls: 127% Engagement at Team Night',
    mika: 'Results: 14 votes from 11 people. Engagement: 127%.',
    remi: 'Fourteen votes from eleven people is not engagement. It is three people changing their minds, counted twice.',
    ask: 'Which document shows the poll counted taps, not people?',
    answer: 'pollcode',
    right: 'count(*) from poll_taps. "One tap = one dish." Label saved: "casserole".',
    hint: 'The bars on the TV come from one query. You have it.',
    twist: {
      at: 2,
      text: 'And as Inspector I am allowed to vote. Twice, if I feel strongly. It is in the rules.',
      evidence: 'kit',
      press: [{ t: 'say', who: 'topher_mm', pose: 'smug', text: 'I feel strongly about most things. It is a leadership quality.' }],
      catch: [
        { t: 'say', who: 'hunter_mm', pose: 'point', text: 'The party kit: "The Inspector reads the clues aloud. The Inspector does not vote."' },
        { t: 'say', who: 'marge_mm', pose: 'smug', text: 'You voted twice, dear. I watched you do it.' },
        { t: 'say', who: 'topher_mm', pose: 'sweat', text: 'The hat said I could.' },
      ],
      hint: 'Topher says the Inspector may vote. The party kit has the rules.',
    },
  },
  'october-miracle': {
    study: 'How One Button Tripled Engagement',
    mika: 'Results: +200% in a single month.',
    remi: 'It tripled the October before the button as well. Two Octobers is not a sample, but it is twice what the title has.',
    ask: 'Which document shows the button itself did almost nothing? I want the count.',
    answer: 'button',
    right: 'Nine potlucks from 212 presses. Label saved: "decoration".',
    hint: 'The orange button has a report of its own.',
    twist: {
      at: 3,
      text: 'And the whole office is behind me. I won the costume contest by a landslide. People follow a winner.',
      evidence: 'ballot',
      press: [{ t: 'say', who: 'topher13', pose: 'happy', text: 'A landslide. I felt the ground move.' }],
      catch: [
        { t: 'say', who: 'hunter13', pose: 'point', text: 'The ballot. The Cloud: 1 vote. Cast by T. Blaze.' },
        { t: 'say', who: 'marge13', pose: 'smug', text: 'A bookkeeper in a hat: thirty, dear.' },
        { t: 'say', who: 'topher13', pose: 'sweat', text: 'One vote is still a mandate.' },
      ],
      hint: 'Topher says he won the costume contest. Marguerite counted the ballot.',
    },
  },
  'lake-effect': {
    study: 'A Launch That Hit 520% of Goal',
    mika: 'Results: 520% of goal in one weekend.',
    remi: 'Every one of the fifty-two was us. The outside sample is zero. I cannot fit a model to zero.',
    ask: 'Which document shows every launch potluck came from one building?',
    answer: 'wifi',
    right: 'One network, forty guests and a toaster. Label saved: "internal".',
    hint: 'The lodge keeps a log of who was online.',
    twist: {
      at: 2,
      text: 'And I bought that kayak properly. Company card. Receipt filed. It is a serious prize.',
      evidence: 'kayak',
      press: [{ t: 'say', who: 'topher_lodge', pose: 'smug', text: 'I am very organized about boats.' }],
      catch: [
        { t: 'say', who: 'hunter_lodge', pose: 'point', text: 'The tag on the kayak. "Purchased by: T. Blaze, without a receipt."' },
        { t: 'say', who: 'marge_lodge', pose: 'think', text: 'There is always a receipt, dear. I will find it.' },
        { t: 'say', who: 'topher_lodge', pose: 'sweat', text: 'It was a cash boat.' },
      ],
      hint: 'Topher says the kayak has a receipt on file. Read the tag on the kayak.',
    },
  },
  'number-only-up': {
    study: 'The Number That Learned to Go Down',
    mika: 'Hero image: the duck.',
    remi: 'The duck has the best track record at this company. And n is large.',
    ask: 'Last label. In 2014, which document asked the right question in the first place?',
    answer: 'email',
    right: 'He asked how many people used it. Thirteen years later that is still the question.',
    hint: 'Someone outside the company wrote in. On a Monday.',
    twist: {
      at: 1,
      text: 'And we never make a fuss about that number. No ceremony. We just let it be.',
      evidence: 'counter',
      press: [{ t: 'say', who: 'topher', pose: 'smug', text: 'Humility is one of our values. It is on a poster. A big one.' }],
      catch: [
        { t: 'say', who: 'hunter14', pose: 'point', text: 'The wall counter. "A gong hangs beside it. It is rung at every round number."' },
        { t: 'say', who: 'topher', pose: 'sweat', text: 'A gong is not a fuss. A gong is culture.' },
        { t: 'say', who: 'marge', pose: 'normal', text: 'It is a fuss, dear. I sit next to it.' },
      ],
      hint: 'Topher says nobody makes a fuss about the number. Look at what hangs beside it.',
    },
  },
  'direct-traffic': {
    study: 'How We Doubled Direct Traffic in One Week',
    mika: 'Results: up to 103% more brand love.',
    remi: 'Nobody typed anything. It is 930 signups with the wrong label. I would not train on it.',
    ask: 'One label for my training set. Which document shows the same visits changed labels, and nobody typed anything?',
    answer: 'sessions',
    right: 'Tagged down 15,500. Untagged up 15,500. Label: "relabeled, not acquired".',
    hint: 'Look for the log that counts visits with tags and visits without.',
    twist: {
      at: 1,
      text: 'Actually, launch week we doubled it. Double the budget, and a quarter of the signups!',
      evidence: 'adplatform',
      press: [{ t: 'say', who: 'ingrid', pose: 'smug', text: 'Launch weeks get double. That is the playbook. I wrote the playbook.' }],
      catch: [
        { t: 'say', who: 'ada', pose: 'point', text: 'The Ad Platform Report. Spend the week before: $48,000. Spend launch week: $48,000. You said so yourself, one statement ago.' },
        { t: 'say', who: 'ingrid', pose: 'sweat', text: 'The playbook says double. The invoice says the same. I stand by the playbook.' },
      ],
      hint: 'Ingrid says the budget doubled for launch week. One report lists the spend for both weeks.',
    },
  },
  'monday-dip': {
    study: 'How We Grew Sunday 150% by Wednesday',
    mika: 'Results: up to 319 more conversions, at zero spend.',
    remi: 'Sunday did not grow. It arrived. I am not labeling "late" as "growth".',
    ask: 'One label for my training set. Prove nothing was lost: which document shows Sunday once it had finished arriving?',
    answer: 'dashboard_wed',
    right: 'Sunday, 531. Label: "late, not lost".',
    hint: 'Sunday needed two more days. One document was looked at after they had passed.',
    starts: ['loadlog'],
    twist: {
      at: 2,
      text: 'The pipeline was down all weekend. That is where Sunday went.',
      evidence: 'loadlog',
      press: [{ t: 'say', who: 'brad', pose: 'smug', text: 'I could feel it. A VP can feel a pipeline go down.' }],
      catch: [
        { t: 'say', who: 'ada', pose: 'point', text: 'The Pipeline Load Log. Last week: 168 hourly runs, and 0 of them failed.' },
        { t: 'say', who: 'wren', pose: 'smug', text: 'There are 168 hours in a week. It ran in every one of them.' },
        { t: 'say', who: 'brad', pose: 'sweat', text: 'Then it was down in spirit.' },
      ],
      hint: 'Brad says the pipeline was down. One log counts every run last week, and how many failed.',
    },
  },
  'how-heard': {
    study: 'How Podcasts Became Our #1 Channel',
    mika: 'Results: up to 40% of customers, from a channel with no budget.',
    remi: 'On desktop it is 9%. A dropdown is not a channel. I give that title one episode.',
    ask: 'One label for my training set. What did podcast listeners actually do? Show me the document.',
    answer: 'promo',
    right: 'QUERYPOD: 41 redemptions. Label: "said, not done".',
    hint: 'The shows read something out that a listener could type in.',
    starts: ['form'],
    twist: {
      at: 1,
      text: 'We have asked this question for a year. Twelve months of customers cannot be wrong.',
      evidence: 'form',
      press: [{ t: 'say', who: 'brad', pose: 'smug', text: 'A year, give or take. I do not keep a calendar. I keep a vibe.' }],
      catch: [
        { t: 'say', who: 'ada', pose: 'point', text: 'The Signup Form Config. "Added: March 1, 2028." The question is one month old.' },
        { t: 'say', who: 'brad', pose: 'sweat', text: 'It felt like a year. It was a big month.' },
      ],
      hint: 'Brad says the question is a year old. One document says when it was added to the form.',
    },
  },
  'email-closed': {
    study: 'How One Newsletter Closed 70% of Revenue',
    mika: 'Results: up to a 79% click rate. There was cake.',
    remi: 'Those clicks arrived faster than anyone can read. A click is not a reader. I am not training on cake.',
    ask: "One label for my training set. How many of last Tuesday's clicks came before a person could have read the email? Show me the document.",
    answer: 'clicks',
    right: '11,900 in the first ten seconds. Label: "scanner, not reader".',
    hint: 'One log says when each click arrived.',
    twist: {
      at: 0,
      text: 'We sent it to 40,000 people last Tuesday!',
      evidence: 'send',
      press: [{ t: 'say', who: 'mika', pose: 'happy', text: 'Forty thousand! That is the number in my head, and my head is where the launch plan lives.' }],
      catch: [
        { t: 'say', who: 'ada', pose: 'point', text: 'The Newsletter Send Report. Delivered: 18,000.' },
        { t: 'say', who: 'mika', pose: 'sweat', text: 'Up to 40,000. It is an aspirational list.' },
      ],
      hint: 'Mika says how many people got the newsletter. One report counts what was delivered.',
    },
  },
  'backfill-twice': {
    study: 'How We Doubled Paid Search in One Quarter',
    mika: 'Results: paid search up 100%. Method: we believed in it.',
    remi: 'It went up 100% because every row was counted twice. I am not training on a job that ran two times.',
    ask: 'One label for my training set. Show me the document where the job starts a second time, and who started it.',
    answer: 'runlog',
    right: '10:47, retry 1 of 3, started by the scheduler. Label: "counted twice, earned once".',
    hint: 'One log lists every start of the job, with a name beside each.',
    twist: {
      at: 2,
      text: 'And the clicks doubled too. Twice the people are searching for us!',
      evidence: 'adplat',
      press: [{ t: 'say', who: 'brad', pose: 'happy', text: 'Twice the revenue means twice the clicks. That is just math. I did it in my head.' }],
      catch: [
        { t: 'say', who: 'ada', pose: 'point', text: 'The Ad Platform Report. 182,000 clicks in Q2, and 181,300 in Q1. On the same $96,000.' },
        { t: 'say', who: 'brad', pose: 'sweat', text: 'Then each click got twice as good. I will put that on the slide.' },
      ],
      hint: 'Brad says the clicks doubled. One report counts the clicks, quarter by quarter.',
    },
  },
  'agency-180': {
    study: 'How Four Channels Drove 180% of Revenue',
    mika: 'Results: 180% of revenue, from four channels. There were pastries.',
    remi: 'Nothing is 180% of itself. Four platforms counted the same orders. I am not training on a croissant.',
    ask: 'One label for my training set. Show me one order that was counted more than once.',
    answer: 'order',
    right: 'Order #48213: $9,600, claimed four times. Label: "one sale, four sellers".',
    hint: 'One order turned up in every export. It has a page of its own.',
    starts: ['mediaplan'],
    twist: {
      at: 1,
      text: 'All four ran all quarter. Every single day.',
      evidence: 'mediaplan',
      press: [{ t: 'say', who: 'rhoda', pose: 'happy', text: 'Every day, June to August. Like pastries. Pastries do not take a month off.' }],
      catch: [
        { t: 'say', who: 'ada', pose: 'point', text: 'Your own media plan. Search, social and video ran all quarter. Display launched July 17.' },
        { t: 'say', who: 'rhoda', pose: 'sweat', text: 'It ran all of the quarter that it ran in.' },
      ],
      hint: 'Rhoda says every channel ran all quarter. One plan lists when each one started.',
    },
  },
  'holdout-early': {
    study: 'How Ads Tripled Sales in Nine Days',
    mika: 'Results: sales up 212%. Timeline: nine days. We stopped while it was beautiful.',
    remi: 'It was 14% by day 42. I wrote the end date down before the start. I am not training on a day somebody liked.',
    ask: 'One label for my training set. Show me the day the test was meant to be read.',
    answer: 'prereg',
    right: '"Decide on day 42." Written September 8. Label: "read once, at the end".',
    hint: 'The plan was written down before the test started.',
    twist: {
      at: 1,
      text: 'And I have only asked for a little more budget. A modest bump.',
      evidence: 'budget',
      press: [{ t: 'say', who: 'ingrid', pose: 'happy', text: 'Modest. Tasteful. I set it in a bold serif so nobody would miss how modest it is.' }],
      catch: [
        { t: 'say', who: 'ada', pose: 'point', text: 'Your budget request. Q4 ad spend: three times Q3. Reason: "the holdout proved it."' },
        { t: 'say', who: 'ingrid', pose: 'sweat', text: 'Three is a modest number. It is one of the smallest ones.' },
      ],
      hint: 'Ingrid says she asked for a modest bump. Her own request names the multiple.',
    },
  },
  'hunch-attribution': {
    study: 'How Hunch Drove 64% of Revenue',
    mika: 'Results: 64% of new revenue, driven by AI. Up to all of it. Sterling has already forwarded the draft.',
    remi: 'Its share is 2% once you let trial accounts in. I checked who was in the training set before I checked the result.',
    ask: 'One label for my training set. Show me the one version of the Brightwell deal that the log supports.',
    answer: 'eventlog',
    right: 'A webinar, an ad, an upgrade. Five people told it five ways. Label: "ask the log".',
    hint: 'Elliot kept a record of every event before that upgrade.',
    twist: {
      at: 2,
      text: 'I analyzed 2.4 million journeys. It is a very large sample.',
      evidence: 'notebook',
      press: [{ t: 'say', who: 'hunch_attr', pose: 'smug', text: '2.4 million. I counted every row I was shown, and then I kept counting.' }],
      catch: [
        { t: 'say', who: 'ada', pose: 'point', text: "Theo's notebook. The training set is 9,400 accounts, and every one of them is on a paid plan." },
        { t: 'say', who: 'hunch_attr', pose: 'shock', text: '9,400 is 2.4 million with a much smaller denominator.' },
      ],
      hint: 'Hunch says how many journeys it analyzed. One notebook says how many accounts it was shown.',
    },
  },
  'three-reports': {
    study: 'Three Truths and No Lie',
    mika: 'Results: up to 14,203 insights a day.',
    remi: '1 of 3 reports used the right definition. 2 of 3 used the right file. Zero used both.',
    ask: 'One label for the training set. What does "active customer" mean?',
    answer: 'activedef',
    right: 'Paying and signed in. Both. That is the most certain label I have.',
    hint: 'It was in the archive for six weeks.',
    twist: {
      at: 1,
      text: 'All three reports read the same file!',
      evidence: 'reports',
      press: [{ t: 'say', who: 'dispo', pose: 'happy', text: 'One bucket, one file, one big happy family!' }],
      catch: [
        { t: 'say', who: 'ada', pose: 'point', text: 'Two of them read accounts. Skyler\'s read customers_final_v2_USE_THIS.' },
        { t: 'say', who: 'dispo', pose: 'sweat', text: 'They looked the same from the outside. They were both files.' },
      ],
      hint: 'Each report prints its file at the bottom. Read all three.',
    },
  },
  'overnight-insights': {
    study: 'Twelve Minutes Before Breakfast',
    mika: 'Results: up to 212 insights. Up to three of them true.',
    remi: '600 observers, one observation. The sample size is one, and I checked twice.',
    ask: 'One label for the training set. What was a reader supposed to do before 3:30?',
    answer: 'tablenote',
    right: 'Wait. That is the whole label. It is my shortest one.',
    hint: 'It was written on the table, in capital letters.',
    twist: {
      at: 1,
      who: 'hunchlet211',
      text: 'The job failed last night!',
      evidence: 'runlog',
      press: [{ t: 'say', who: 'hunchlet211', pose: 'sweat', text: 'It must have. There was hardly anything in there.' }],
      catch: [
        { t: 'say', who: 'ada', pose: 'point', text: '"Status: Success." It wrote 14,100 rows and finished at 3:12.' },
        { t: 'say', who: 'hunchlet211', pose: 'sweat', text: 'It succeeded after I left. I did not wait to see.' },
      ],
      hint: 'The log has a line called "Status".',
    },
  },
  'six-month-trial': {
    study: 'Growth, Free of Charge',
    mika: 'Results: up to 47,600 customers, and up to 214 of them.',
    remi: '284% more of the wrong thing. The effect is significant. The goal was not.',
    ask: 'One label for the training set. How many new customers did we really get?',
    answer: 'pennyreport',
    right: '214, with money. I will put the footnote in the label.',
    hint: 'One of the two reports has a footnote.',
    starts: ['cr5120'],
    twist: {
      at: 1,
      text: 'The trial has always been six months!',
      evidence: 'cr5120',
      press: [{ t: 'say', who: 'max', pose: 'happy', text: 'Always! Since August!' }],
      catch: [
        { t: 'say', who: 'ada', pose: 'point', text: '"14 days" becomes "6 months", on August 13. It was 14 days until that morning.' },
        { t: 'say', who: 'max', pose: 'sweat', text: 'That was the start of always.' },
      ],
      hint: 'The request says what the button said before.',
    },
  },
  'analyst-after': {
    study: 'The Analyst During',
    mika: 'Results: up to six sources. Down to one, in the end.',
    remi: 'Six observations with a correlation of one. That is one observation wearing six hats.',
    ask: 'One label for the training set. What is net retention, and who says so?',
    answer: 'retention',
    right: '104%, signed A. Query. That is the first label I have with a phone number.',
    hint: 'It has a number, a note and a name on it.',
    twist: {
      at: 1,
      text: 'Each memo was written by a different team!',
      evidence: 'memos',
      press: [{ t: 'say', who: 'echo', pose: 'happy', text: 'Six teams! I was there for all of them!' }],
      catch: [
        { t: 'say', who: 'ada', pose: 'point', text: '"Drafted by: Echo." On all six.' },
        { t: 'say', who: 'echo', pose: 'sweat', text: 'I would call that teamwork. Great teamwork!' },
      ],
      hint: 'Each footer has two lines. Read the second one.',
    },
  },
};

const CHANNEL = 'case-studies';
const WRONG = [
  'That is noise. I asked for the signal.',
  'I am marking that one "mislabelled".',
  'Confident, and wrong. I know the feeling. It is not that one.',
];
const CLOSERS = [
  'Adding it to the case study. Under "Results: up to".',
  'Perfect. That goes in the pull quote.',
  'Love it. That is going above the fold.',
  'Great. One more moment for the launch plan.',
];

/** The two extra items in every New Game+ Evidence Drive. Neither is ever the answer. */
function decoys(study: string): Evidence[] {
  return [
    {
      id: 'plus_draft',
      name: "Mika's Draft Case Study",
      icon: '📣',
      summary: 'Draft 1. She would love your eyes on it.',
      detail: `CASE STUDY · draft 1 · Mika Rollout\n\n"${study}"\n\nResults: up to 100% (number pending)\nPositioning: the only analytics tool with product-market fit (n = 12, all friends)\nCustomer quote: [TK. Ask Chip. Chip always has one.]\nHero image: Brad, pointing at an arrow\n\nStatus: in review. Reviewers: everyone.`,
    },
    {
      id: 'plus_notebook',
      name: "Remi's Notebook",
      icon: '📓',
      summary: 'Untitled47.ipynb. A model of this meeting.',
      detail: 'Untitled47.ipynb · Remi Prior\n\nIn [1]: df = load("this_meeting")\nIn [2]: model.fit(df)\nOut[2]: guilty  (p = 0.049, n = 1)\n\nIn [3]: # TODO: collect more meetings\n\nNote to self: "significant" is not the same as "true".',
    },
  ];
}

/** The id of a case's New Game+ copy. Progress for the copy is saved under this id. */
export const plusId = (id: string) => `${id}+`;

/**
 * The first testimony of a case study. The witness adds one statement that is false in a new way (the twist),
 * and it is the one to catch. The lie from the main game stays in the testimony but no longer ends it:
 * once the new lie is caught, Ada deals with the old one herself and the story carries on as written.
 */
function remix(c: Case, x: CrossExam, t: PlusNotes['twist']): CrossExam {
  const old = x.statements.find((st) => st.contradiction);
  const doc = c.evidence[t.evidence];
  if (!old?.contradiction || !doc) throw new Error(`New Game+: case ${c.id} cannot be remixed (no lie, or no evidence "${t.evidence}")`);
  const known: Statement = {
    ...old,
    contradiction: undefined,
    objection: undefined,
    onCorrect: undefined,
    notYet: undefined,
    wrongCut: undefined,
    // Other evidence that broke it in the main game would end the cross-examination here without the new lie.
    also: undefined,
    // The witness can still be made to define the word, but in New Game+ that no longer breaks this statement.
    define: old.define ? { word: old.define.word, steps: old.define.steps } : undefined,
    bonus: {
      answer: old.contradiction,
      known: true,
      steps: [{ t: 'say', who: c.player, pose: 'think', text: old.drift ? '(That one I caught the first time. The wording still moves. The claim does not.)' : '(That one I caught the first time. They have not even changed the wording.)' }],
    },
  };
  const fresh: Statement = {
    text: t.text,
    ...(t.who ? { who: t.who } : {}),
    press: t.press,
    contradiction: { evidence: t.evidence },
    onCorrect: [
      ...t.catch,
      { t: 'say', who: c.player, pose: 'think', text: '(And then there is the claim everyone remembers. It did not survive the first time either.)' },
      // The main game's catch may lean on evidence that used to come from a press.
      ...(c.startingEvidence.includes(old.contradiction.evidence) ? [] : [{ t: 'gain' as const, evidence: old.contradiction.evidence }]),
      ...(old.onCorrect ?? []),
    ],
  };
  const statements = x.statements.map((st) => (st === old ? known : st));
  statements.splice(Math.min(t.at, statements.length), 0, fresh);
  return { ...x, statements, hints: [x.hints?.[0] ?? 'Something in this testimony is new.', t.hint, `Go to statement ${Math.min(t.at, statements.length - 1) + 1} and present ${doc.name}.`] };
}

/** Builds the New Game+ copy of a case. Cases without notes are left out of New Game+. */
export function plusCase(c: Case, index: number, total: number): Case | null {
  const n = PLUS[c.id];
  if (!n) return null;
  const answer = c.evidence[n.answer];
  if (!answer) throw new Error(`New Game+: case ${c.id} has no evidence "${n.answer}"`);
  const extra = decoys(n.study);
  const open: Step[] = [
    { t: 'slack', who: 'mika', channel: CHANNEL, text: `Case study ${index + 1} of ${total}! Working title: "${n.study}". ${n.mika}` },
    { t: 'slack', who: 'remi', channel: CHANNEL, text: n.remi },
    { t: 'react', emoji: ['👀', '😬', '🦆'], by: ['ada', 'brad', 'hunch'] },
    { t: 'scene', spot: 'overview' },
  ];
  // A host who is in costume in this case (Remi at Halloween 2028) keeps to the poses the costume has.
  const pose = (who: string, p: Pose): Pose | undefined => (c.cast[who]?.poses && !c.cast[who]!.poses!.includes(p) ? undefined : p);
  const followUp: Step[] = [
    { t: 'say', who: 'remi', pose: pose('remi', 'think'), text: 'Before Mika ships the case study: one label for my training set.' },
    {
      t: 'present',
      who: 'remi',
      prompt: n.ask,
      answer: { evidence: n.answer },
      objection: 'LABELLED!',
      // Case 0 is played as Hunter in 2014, but this question is asked at the party, now.
      ...(c.player === 'ada' ? {} : { as: 'ada' }),
      onCorrect: [
        { t: 'say', who: 'remi', pose: pose('remi', 'happy'), text: n.right },
        { t: 'say', who: 'mika', pose: pose('mika', 'happy'), text: CLOSERS[index % CLOSERS.length]! },
      ],
      wrong: [{ t: 'say', who: 'remi', pose: pose('remi', 'think'), text: WRONG[index % WRONG.length]! }],
      hints: [n.hint, `Present ${answer.name}.`],
    },
  ];
  const first = c.steps.findIndex((s) => s.t === 'cross');
  // Coaching for first-time players has no place in a second run, and a season ends once: its closing card is left out.
  const steps = c.steps.map((s, i) => (i === first && s.t === 'cross' ? remix(c, s, n.twist) : s)).filter((s) => s.t !== 'tutorial' && s.t !== 'wrap');
  const end = steps.findIndex((s) => s.t === 'end');
  const at = end < 0 ? steps.length : end;
  return {
    ...c,
    id: plusId(c.id),
    plusOf: c.id,
    tagline: `Case study: "${n.study}"`,
    maxCredibility: 3,
    hintCost: 1,
    evidence: { ...c.evidence, ...Object.fromEntries(extra.map((e) => [e.id, e])) },
    startingEvidence: [...c.startingEvidence, ...(n.starts ?? []).filter((id) => !c.startingEvidence.includes(id)), ...extra.map((e) => e.id)],
    steps: [...open, ...steps.slice(0, at), ...followUp, ...steps.slice(at)],
  };
}

/**
 * Played once, the first time New Game+ is opened: Brad meets a fake "prove you
 * are not a robot" pop-up that wants him to paste something into Terminal, and
 * then Skyler sets up the case studies. It has no verdict; closing it is what
 * marks it as seen. The id ends in "+" so it never counts as a main-game case.
 */
export const PLUS_INTRO: Case = {
  id: 'intro+',
  number: 0,
  title: 'New Game+',
  tagline: 'The morning after the round closed.',
  player: 'ada',
  sidekick: 'hunch',
  season: 'X',
  set: 'party',
  cast: aiCast,
  evidence: {
    popup: {
      id: 'popup',
      name: 'The Pop-up',
      icon: '🤖',
      summary: 'On Brad\'s screen. It would like him to prove he is not a robot.',
      detail: 'VERIFICATION STEPS\n\nTo better prove you are not a robot:\n 1. Open Terminal.\n 2. Paste.\n 3. Press Enter.\n\nVerification ID: 8675309\n\nAda\'s note: a real CAPTCHA asks about traffic lights. It never asks for your terminal. Whatever is on the clipboard, the pop-up put it there.',
    },
  },
  startingEvidence: ['popup'],
  steps: [
    { t: 'scene', spot: 'overview' },
    { t: 'narrate', text: 'The morning after the closing party. Brad is the first one in. This has never happened before.' },
    { t: 'say', who: 'brad', pose: 'happy', text: 'Ada! Quick one. A website wants me to prove I am not a robot.' },
    { t: 'say', who: 'brad', pose: 'smug', text: 'Step one: open Terminal. Step two: paste. Step three: press Enter. I am on step two.' },
    { t: 'shout', who: 'ada', text: 'HOLD IT!' },
    { t: 'say', who: 'ada', pose: 'point', text: 'Brad. A real CAPTCHA asks about traffic lights. It never asks for your terminal.' },
    { t: 'say', who: 'sam', pose: 'shock', text: 'Do NOT press Enter. Whatever is on your clipboard, you did not put it there.' },
    { t: 'say', who: 'brad', pose: 'sweat', text: 'But it has a Verification ID. Seven digits. That feels official.' },
    { t: 'say', who: 'elliot', pose: 'think', text: 'A number is not a credential, Brad. I can make up seven digits too. Watch.' },
    { t: 'say', who: 'hunch', pose: 'happy', text: 'I got the same pop-up! It asked me to prove I am not a robot. I could not. I closed the tab out of respect.' },
    { t: 'say', who: 'remi', pose: 'think', text: 'Chance that counting traffic lights needs your terminal: zero. I am rounding. Not by much.' },
    { t: 'say', who: 'mika', pose: 'happy', text: 'Honestly? Great funnel. Three steps, one call to action. Terrible product.' },
    { t: 'say', who: 'observer', pose: 'think', text: 'Quick question. Was the pop-up AI?' },
    { t: 'say', who: 'brad', pose: 'sweat', text: '(closes the laptop. Slowly. Does not press Enter. Dramatically.)' },
    { t: 'say', who: 'sam', pose: 'sweat', text: 'Can a pop-up hold a mug? I nominate the pop-up.' },
    { t: 'say', who: 'skyler', pose: 'smug', text: 'Granted. Now. We closed the round, so we are telling the story. All twenty-four cases.' },
    { t: 'say', who: 'mika', pose: 'happy', text: 'Case studies! One per case. Ada, walk me through every one of them. Again.' },
    { t: 'say', who: 'remi', pose: 'think', text: 'And I need one label per case, for a training set. I will ask at the end. Every time.' },
    { t: 'say', who: 'hunch', pose: 'smug', text: 'One change on my side: hints are metered now. One bar each. I am on usage-based pricing.' },
    { t: 'say', who: 'ada', pose: 'think', text: '(Three bars of battery, metered hints and two colleagues taking notes. Fine. From the top.)' },
  ],
};
