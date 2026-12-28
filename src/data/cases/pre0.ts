import type { Case, Spot } from '../../engine/types';
import { cast } from '../cast';

/**
 * Pre-Seed, Case -3: The Case of the Butler Who Did It. Summer 2013, Skyler's first week.
 * Potluckr's team night is a murder mystery party at a rented house. After every act the guests vote on
 * Potluckr Polls, on the rented TV. Skyler, four days in, has the Butler's card.
 *
 * Nobody framed the butler. Polls was built for "who is bringing what": a person can bring two dishes,
 * so "change my answer" adds a new tap and the tally is count(*) over every tap. Three guests changed
 * their vote from the Butler to the Cook in Act Two, and the screen counted them for both. 14 votes from
 * 11 guests. Counting each guest's last vote, the Cook leads, which is what the sealed envelope says too.
 * Five beats, one per mechanic: a fair vote to let stand, a short search, a wrong vote to object to, Topher's
 * testimony broken by a role card, and a Clue-style accusation of the query.
 * Fix: count each guest's last vote. Marguerite's dishes rule starts here, and so does her hand count.
 * No gong, no neon sign and no mug yet: those arrive in 2014 (Case 0).
 */

const SPOTS: Record<string, Spot> = { marge_mm: 'judge', topher_mm: 'prosecution', skyler_mm: 'cocounsel' };

const SUSPECTS = ['The Butler', 'The Cook', 'The Heiress', 'The Gardener', 'The Colonel'];
/** Act One: everyone votes once. */
const ACT1: [string, string, string][] = [
  ['9:02', 'Topher', 'The Butler'],
  ['9:02', 'Devi', 'The Butler'],
  ['9:03', 'Marguerite', 'The Gardener'],
  ['9:03', 'Kenji', 'The Butler'],
  ['9:03', 'Imogen', 'The Cook'],
  ['9:04', 'Paz', 'The Butler'],
  ['9:04', 'Theo', 'The Heiress'],
  ['9:05', 'Hunter', 'The Cook'],
  ['9:05', 'Ollie', 'The Butler'],
  ['9:06', 'Bram', 'The Butler'],
  ['9:07', 'Skyler', 'The Colonel'],
];
/** Act Two: the same votes, then three guests change their minds after the apron turns up. */
const ACT2: [string, string, string][] = [
  ['9:41', 'Topher', 'The Butler'],
  ['9:41', 'Devi', 'The Butler'],
  ['9:42', 'Marguerite', 'The Gardener'],
  ['9:42', 'Kenji', 'The Butler'],
  ['9:42', 'Imogen', 'The Cook'],
  ['9:43', 'Paz', 'The Butler'],
  ['9:43', 'Theo', 'The Heiress'],
  ['9:44', 'Hunter', 'The Cook'],
  ['9:44', 'Ollie', 'The Butler'],
  ['9:45', 'Bram', 'The Butler'],
  ['9:45', 'Skyler', 'The Colonel'],
  ['9:49', 'Devi', 'The Cook'],
  ['9:50', 'Kenji', 'The Cook'],
  ['9:52', 'Paz', 'The Cook'],
];

export const pre0: Case = {
  id: 'butler-did-it',
  number: 21,
  label: '−3',
  season: 'X',
  set: 'manor',
  title: 'The Case of the Butler Who Did It',
  tagline: 'Summer, 2013. Skyler’s first week. A murder mystery party, a poll on the TV, and more votes than guests.',
  player: 'hunter_mm',
  sidekick: 'hunter_mm',
  spots: SPOTS,
  cast,
  evidence: {
    card_gardener: {
      id: 'card_gardener',
      name: 'Role Card: The Gardener',
      icon: '🃏',
      card: { role: 'The Gardener', player: 'Hunter' },
      summary: 'Your role for the night.',
      detail: 'Your secret: you were trimming the roses in the conservatory all evening. You saw nothing. You smelled everything.\n\nVote after every act. Change your mind as often as you like.\n\n(The gardener never did it. Gardeners are busy.)',
    },
    kit: {
      id: 'kit',
      name: 'Party Kit: Death at Ashgrove House',
      icon: '📜',
      pic: 'party_kit',
      summary: 'The rules, from Murder & Mingle Co.',
      detail: 'MURDER & MINGLE CO. · Death at Ashgrove House\n\nThe victim: Lord Ashgrove, played by your host.\nThe suspects: the Butler, the Cook, the Heiress, the Gardener, the Colonel.\nThe Inspector reads the clues aloud. The Inspector does not vote.\n\nAfter each act, every guest votes for one suspect. Change your mind as often as you like: only your last vote counts.\nThe solution is in a sealed envelope. Open it only after the final vote.\n\nGuests tonight: 11. (Booked by M. Okoro.)',
    },
    card_butler: {
      id: 'card_butler',
      name: 'Role Card: The Butler',
      icon: '🃏',
      card: { role: 'The Butler', player: 'Skyler' },
      summary: 'Skyler’s role. He handed it over in a hurry.',
      detail: 'Your alibi: from eight o’clock to half past, you were polishing the silver in the pantry, with the Cook. The Cook will confirm it if asked.\n\n(The butler never did it. It says so on the box.)',
    },
    card_inspector: {
      id: 'card_inspector',
      name: 'Role Card: The Inspector',
      icon: '🃏',
      card: { role: 'The Inspector', player: 'Topher' },
      summary: 'Topher’s role. He left it on the table, face up and unread.',
      detail: 'You read the clues aloud. You do not vote and you do not accuse.\nYou are not a suspect.\n\nYou are the only role with a hat.',
    },
    pollcode: {
      id: 'pollcode',
      name: 'Potluckr Polls: tally.sql',
      icon: '📜',
      summary: 'The query behind the bars on the TV.',
      detail: "-- potluckr/polls/tally.sql\n-- Imogen Patch, hackathon, March 2013\n-- Potluckr Polls: who is bringing what?\n-- one tap = one dish. people bring more than one dish!\n\nselect choice, count(*) as votes\nfrom poll_taps\nwhere poll_id = :poll\ngroup by choice\n\n-- 'change my answer' adds a new tap. (Dishes add up.)",
    },
    envelope_open: {
      id: 'envelope_open',
      name: 'The Envelope, Opened',
      icon: '✉️',
      pic: 'sealed_envelope',
      summary: 'The solution, read out by the corpse.',
      detail: 'On the front, under the wax seal: "SOLUTION. Open after the final vote."\n\nMURDER & MINGLE CO.\nThe solution to Death at Ashgrove House.\n\nThe Cook did it, in the kitchen, with the gravy boat.\nMotive: Lord Ashgrove called the gravy "fine".',
    },
    launch: {
      id: 'launch',
      name: "Topher's Draft Tweet",
      icon: '📱',
      summary: 'On his phone, on the side table. Scheduled.',
      detail: 'DRAFT · @Potluckr · Scheduled: Monday 9:00 AM\n\n"Team night at Ashgrove House! 11 Potluckrs cast [BIG NUMBER] votes on Potluckr Polls. That is [BIGGER NUMBER]% engagement. Polls is going to change dinner. 🚀"',
    },
  },
  startingEvidence: ['card_gardener', 'card_inspector', 'kit'],
  steps: [
    { t: 'scene', spot: 'overview', set: 'party' },
    { t: 'narrate', text: 'The Series B closing party. Brad has asked Skyler what his first week at a startup was like.' },
    { t: 'narrate', text: 'Skyler looks into his glass. "In my first week," he says, "I was accused of murder. By a poll." Hunter, beside him, starts laughing and cannot stop.' },

    { t: 'scene', spot: 'manor', set: 'manor' },
    { t: 'narrate', text: 'Ashgrove House. Friday, July 12, 2013. Potluckr team night: a murder mystery party in a rented house with a rented TV. Skyler started on Monday.' },
    { t: 'say', who: 'percival', pose: 'happy', text: 'Good evening! I am Percival Plot, of Murder & Mingle Company. Tonight I am also Lord Ashgrove. I will be murdered shortly. Please enjoy the canapés.' },
    { t: 'say', who: 'topher_mm', pose: 'happy', text: 'And I am the Inspector! I asked for the hat. Team night is about trust, and I trust myself completely.' },
    { t: 'say', who: 'marge_mm', pose: 'think', text: 'I am the Cook. I booked the house, the TV and the cheese. If anything goes wrong, it will be explained to me.' },
    { t: 'say', who: 'imogen', pose: 'happy', text: 'And we vote on Potluckr Polls! I built it at the hackathon. Normally it is for who brings what. Tonight it is for who did what.' },
    { t: 'say', who: 'skyler_mm', pose: 'sweat', text: 'I got the Butler. I think it was the last card in the box. Nobody else wanted it.' },
    { t: 'say', who: 'hunter_mm', pose: 'think', text: '(I am the Gardener. I have a straw hat and a trowel and I do data. Skyler has been here four days and he looks like he is still deciding.)' },
    {
      t: 'tutorial',
      steps: [
        { t: 'narrate', text: '(A mystery with a poll in it. The role cards and the party kit are in your Evidence Drive. The kit has the voting rules.)' },
      ],
    },

    { t: 'say', who: 'percival', pose: 'shock', text: 'ACT ONE! The lights flicker! Lord Ashgrove clutches his chest! He has been POISONED! *lies down on the chaise, carefully, so as not to crease the jacket*' },
    { t: 'say', who: 'percival', pose: 'think', text: '(from the chaise) Inspector, read the first clue. Everybody else: vote. The poll is on the television.' },
    { t: 'say', who: 'topher_mm', pose: 'smug', text: 'Clue one: the Butler poured the wine. The Butler is new. I am not saying anything. I am a detective.' },
    {
      t: 'vote',
      who: 'marge_mm',
      prompt: 'The first vote is in, dear. Topher has voted too, hat and all, and I am letting it go. Hunter, is that count right, or do I have to come over there?',
      title: 'Who killed Lord Ashgrove? (Act One)',
      suspects: SUSPECTS,
      ballots: ACT1,
      guests: 11,
      onCorrect: [
        { t: 'say', who: 'hunter_mm', pose: 'think', text: 'Eleven rows, eleven of us, nobody twice. The count is right. The Butler leads, six votes.' },
        { t: 'say', who: 'marge_mm', pose: 'happy', text: 'Then it stands. One act down. The Butler is having a very difficult evening.' },
        { t: 'say', who: 'skyler_mm', pose: 'sweat', text: 'I poured the wine because I was standing nearest to the wine.' },
      ],
      hints: ['Count the rows in the log, then count the people in the room.', 'Eleven rows, eleven guests, nobody twice. The count is right: let it stand.'],
      wrong: [{ t: 'say', who: 'marge_mm', pose: 'smug', text: 'I counted it as well, dear. On my fingers. It was right.' }],
    },

    { t: 'say', who: 'percival', pose: 'shock', text: 'ACT TWO! (still lying down) A cook’s apron has been found in the library. With GRAVY on it!' },
    { t: 'say', who: 'marge_mm', pose: 'smug', text: 'Everybody owns an apron, dear.' },
    { t: 'say', who: 'percival', pose: 'happy', text: 'Search the house! Examine everything, ask everyone. The second vote is in twenty minutes. I will be here. Being dead.' },
    { t: 'say', who: 'hunter_mm', pose: 'think', text: '(Two things before the vote: where the Butler really was, and how that poll counts.)' },

    {
      t: 'investigate',
      leave: 'Back to the drawing room for the vote',
      leads: [
        { id: 'butler', label: 'Where was the Butler at eight?' },
        { id: 'polls', label: 'How does Potluckr Polls count?' },
      ],
      places: [
        {
          id: 'drawing',
          name: 'The Drawing Room',
          spot: 'manor',
          hotspots: [
            {
              id: 'tv', label: 'The rented TV', x: 86, y: 52,
              steps: [
                { t: 'narrate', text: 'Potluckr Polls, full screen. Five orange bars and a small line underneath: "Tap again to change your answer!"' },
                { t: 'say', who: 'hunter_mm', pose: 'think', text: '("Change your answer." Change, or add?)' },
              ],
            },
            {
              id: 'portrait', label: 'Portrait over the fireplace', x: 50, y: 17,
              steps: [{ t: 'narrate', text: 'Lord Ashgrove, in oils. It is a photo of Percival with a filter on it. The frame is real.' }],
            },
            {
              id: 'chaise', label: 'The chaise', x: 25, y: 66,
              steps: [
                { t: 'say', who: 'percival', pose: 'think', text: 'I am dead. (whispers) Could you pass the crisps? Thank you. (louder) I AM DEAD.' },
              ],
            },
            {
              id: 'clock', label: 'Grandfather clock', x: 9, y: 24,
              steps: [{ t: 'narrate', text: 'It has stopped at a quarter past eight. A card on it reads: "Prop. Do not wind. It is always 8:15 in this house."' }],
            },
            {
              id: 'duck', label: 'The mantelpiece', x: 36, y: 36,
              steps: [
                { t: 'say', who: 'duck_mm', text: '(The duck, in a tiny top hat, sits on the mantelpiece. It has been cast as the Colonel’s parrot. It has no lines. It is word-perfect.)' },
              ],
            },
            {
              id: 'phone', label: 'Phone on the side table', x: 11, y: 72,
              steps: [
                { t: 'narrate', text: 'Topher’s phone, unlocked. A tweet is scheduled for Monday morning.' },
                { t: 'gain', evidence: 'launch', text: "📱 Topher's Draft Tweet added to your Evidence Drive." },
              ],
            },
          ],
          talks: [
            {
              id: 'skyler-ask', label: 'Ask Skyler where the Butler was', lead: 'butler',
              steps: [
                { t: 'say', who: 'skyler_mm', pose: 'sweat', text: 'My card says I was in the pantry from eight until half past. With the Cook. Polishing. Here, take it. I trust you. I have known you four days.' },
                { t: 'gain', evidence: 'card_butler', text: '🃏 Role Card: The Butler added to your Evidence Drive.' },
                { t: 'say', who: 'skyler_mm', pose: 'think', text: 'I polished forty forks. For the character. I wanted to make a good impression.' },
              ],
            },
            {
              id: 'topher-ask', label: 'Ask Topher about his role',
              steps: [
                { t: 'say', who: 'topher_mm', pose: 'smug', text: 'The Inspector sees all. I left my card on the table. I do not need a card. I have a hat.' },
                { t: 'say', who: 'hunter_mm', pose: 'think', text: '(I read his card. It has rules on it. He has not.)' },
              ],
            },
          ],
        },
        {
          id: 'library',
          name: 'The Library',
          spot: 'library',
          hotspots: [
            {
              id: 'laptop', label: "Imogen's laptop", x: 48, y: 50, lead: 'polls',
              steps: [
                { t: 'narrate', text: 'Open on the writing desk, running the poll. The query that draws the bars is in the other window.' },
                { t: 'gain', evidence: 'pollcode', text: '📜 Potluckr Polls: tally.sql added to your Evidence Drive.' },
                { t: 'say', who: 'hunter_mm', pose: 'think', text: '(count(*). Every tap is a row. "Change my answer" adds a tap. For dishes, that is the point.)' },
              ],
            },
            {
              id: 'lectern', label: 'Envelope on the lectern', x: 81, y: 50,
              steps: [{ t: 'narrate', text: 'A thick envelope, sealed with red wax. Across the front, in Percival’s hand: "The solution. Open after the final vote. I mean it. (The corpse.)"' }],
            },
            {
              id: 'globe', label: 'The globe', x: 8, y: 55,
              steps: [{ t: 'narrate', text: 'It opens. There is a decanter inside, and a Post-it from Marguerite: "Counted. 1 bottle. Do not."' }],
            },
            {
              id: 'shelf', label: 'Bookshelves', x: 38, y: 28,
              steps: [{ t: 'narrate', text: 'Leather spines. One of them is real: "A Short History of Counting". Somebody has dog-eared the chapter on counting things twice.' }],
            },
          ],
          talks: [
            {
              id: 'imogen-ask', label: 'Ask Imogen about Polls',
              steps: [
                { t: 'say', who: 'imogen', pose: 'happy', text: 'Polls is beautiful because it is simple. Tap a name, it counts. People love tapping. Look at that engagement.' },
                { t: 'say', who: 'imogen', pose: 'think', text: 'Tonight is our biggest poll ever. Topher wants to tweet about it.' },
              ],
            },
          ],
        },
        {
          id: 'kitchen',
          name: 'The Kitchen',
          spot: 'manorkitchen',
          hotspots: [
            {
              id: 'pantry', label: 'The pantry door', x: 21, y: 36,
              steps: [{ t: 'narrate', text: 'Inside, forty forks in a row, polished to a shine. A tea towel, folded. A note in Marguerite’s hand: "8:00 to 8:30. Silver. Me and the new one."' }],
            },
            {
              id: 'gravy', label: 'The gravy boat', x: 45, y: 45,
              steps: [{ t: 'narrate', text: 'A silver gravy boat, still warm. Beside it, a label from the kit: "PROP. Probably."' }],
            },
            {
              id: 'trolley', label: 'Dessert trolley', x: 79, y: 44,
              steps: [{ t: 'narrate', text: 'A trifle, untouched, with a card: "For after the verdict. Whoever is wrong serves."' }],
            },
          ],
          talks: [
            {
              id: 'marge-ask', label: 'Ask Marguerite for her card',
              steps: [
                { t: 'say', who: 'marge_mm', pose: 'smug', text: 'My card is private, dear. I will say this. I was in the pantry from eight to half past, and the new one polishes very nicely.' },
              ],
            },
          ],
        },
      ],
      thorough: [
        { t: 'say', who: 'hunter_mm', pose: 'happy', text: '(Every room, every prop, everyone asked. Even the duck. I am a very thorough gardener.)' },
      ],
    },

    { t: 'scene', spot: 'manor', set: 'manor' },
    { t: 'say', who: 'percival', pose: 'happy', text: 'Time! Back to the drawing room. Vote again. Change your mind if the apron has changed it!' },
    { t: 'narrate', text: 'Phones out. Devi, Kenji and Paz look at the apron, then at Marguerite, then at their phones. Tap, tap, tap.' },
    {
      t: 'vote',
      who: 'topher_mm',
      prompt: 'Look at that! The house has spoken! Skyler, you will be washing up for eleven. Hunter, tell them the numbers are right.',
      title: 'Who killed Lord Ashgrove? (Act Two)',
      suspects: SUSPECTS,
      ballots: ACT2,
      guests: 11,
      objection: 'RECOUNT!',
      onCorrect: [
        { t: 'say', who: 'hunter_mm', pose: 'point', text: 'Fourteen votes. There are eleven of us. Devi, Kenji and Paz voted for the Butler, then changed to the Cook. The screen counted them twice.' },
        { t: 'say', who: 'hunter_mm', text: 'Count each guest’s last vote, the way the kit says: the Cook has five. The Butler has three.' },
        { t: 'say', who: 'skyler_mm', pose: 'shock', text: 'So I am being convicted by people who have changed their minds?' },
        { t: 'say', who: 'topher_mm', pose: 'smug', text: 'A vote is a vote! And I have evidence. I am the Inspector. Let me lay it out.' },
      ],
      hints: [
        'Count the rows in the log. Count the people in the room.',
        'Devi, Kenji and Paz each appear twice: the Butler first, then the Cook. The screen counts both.',
        "Tap the Butler's 6 (or the total, 14) and object.",
      ],
      wrong: [{ t: 'say', who: 'topher_mm', pose: 'happy', text: 'See? The numbers are fine. Numbers are always fine. That is why I like them.' }],
    },

    {
      t: 'cross',
      title: 'The Butler Did It',
      witness: 'topher_mm',
      statements: [
        {
          text: 'As Inspector, I have weighed every clue. Motive: the Butler is new. New people are unpredictable.',
          press: [
            { t: 'say', who: 'skyler_mm', pose: 'sweat', text: 'I started on Monday.' },
            { t: 'say', who: 'topher_mm', pose: 'smug', text: 'Exactly. Monday. Nobody knows what happened before Monday.' },
          ],
        },
        {
          text: 'Opportunity: the Butler has no alibi. Nobody saw him between eight and half past. The clock stopped at a quarter past.',
          contradiction: { evidence: 'card_butler' },
          objection: 'CHECK HIS CARD!',
          press: [
            { t: 'say', who: 'topher_mm', pose: 'happy', text: 'The clock is a clue. I do not know what it means. That is what makes it a clue.' },
            { t: 'say', who: 'hunter_mm', pose: 'think', text: '(Every suspect has a card. And every suspect’s card has an alibi on it.)' },
          ],
          onCorrect: [
            { t: 'say', who: 'hunter_mm', pose: 'point', text: 'The Butler’s card: from eight to half past, polishing the silver in the pantry, with the Cook.' },
            { t: 'say', who: 'marge_mm', pose: 'happy', text: 'Forty forks, dear. I counted them. He did not stop once. He has a future here.' },
            { t: 'say', who: 'topher_mm', pose: 'sweat', text: 'Fine. Alibi. But the poll! A count cannot be wrong. Ask Imogen!' },
            { t: 'react', emoji: ['🔥', '🃏', '🍴', '🦆'] },
          ],
        },
        {
          text: 'And the screen agrees with me. Fourteen votes. That is more votes than people. That is engagement.',
          replies: [
            {
              to: 'kit', fair: true,
              steps: [
                { t: 'say', who: 'topher_mm', pose: 'smug', text: '"Only your last vote counts." That is what the box wants you to think.' },
                { t: 'say', who: 'marge_mm', pose: 'think', text: 'Eleven guests, dear, and fourteen votes. We have been through that already. It does not tell us where the Butler was.' },
              ],
            },
          ],
          press: [
            { t: 'say', who: 'topher_mm', pose: 'happy', text: 'I voted for the Butler myself. Twice, I think. Once with feeling.' },
          ],
          bonus: {
            answer: { evidence: 'card_inspector' },
            steps: [
              { t: 'say', who: 'hunter_mm', pose: 'point', text: 'Your own card, Inspector: "You do not vote and you do not accuse." You did both.' },
              { t: 'say', who: 'topher_mm', pose: 'sweat', text: 'The hat made me do it.' },
            ],
          },
        },
      ],
      hints: [
        'Topher says nobody saw the Butler between eight and half past. Every role has a card with an alibi on it.',
        'Skyler gave you the Butler’s role card. Present it against statement 2.',
      ],
      wrong: [
        { t: 'say', who: 'topher_mm', pose: 'smug', text: 'Interesting. Irrelevant. I am writing it down anyway. I have a notebook. It is a prop.' },
        { t: 'say', who: 'marge_mm', pose: 'think', text: 'That one is going on your tab, Hunter.' },
      ],
      replies: [
        {
          to: 'kit',
          steps: [
            { t: 'say', who: 'topher_mm', pose: 'smug', text: 'The kit! I skimmed it. It has a very good box.' },
            { t: 'say', who: 'marge_mm', pose: 'think', text: 'Those are the rules of the party, dear. He is telling you what he thinks happened at it.' },
          ],
        },
        {
          to: 'pollcode',
          steps: [
            { t: 'say', who: 'imogen', pose: 'happy', text: 'My query! It knows how to draw the bars. It does not know who did the murder. I did ask.' },
          ],
        },
        {
          to: 'card_inspector',
          steps: [
            { t: 'say', who: 'marge_mm', pose: 'smug', text: 'It says he is the only one with a hat, dear. We had noticed.' },
            { t: 'say', who: 'topher_mm', pose: 'happy', text: 'It is in WRITING?' },
          ],
        },
        {
          to: 'card_gardener',
          steps: [
            { t: 'say', who: 'marge_mm', pose: 'think', text: 'That is your own card, dear. Nobody has accused the roses.' },
            { t: 'say', who: 'hunter_mm', pose: 'think', text: '(Fair. I saw nothing. I smelled everything.)' },
          ],
        },
      ],
    },

    { t: 'say', who: 'imogen', pose: 'happy', text: 'But Polls is simple! If you change your mind, you just tap again. I built it in a weekend. For dishes.' },
    { t: 'say', who: 'hunter_mm', pose: 'think', text: '(For dishes. Where a second tap is a second casserole. I have her query.)' },

    { t: 'say', who: 'percival', pose: 'happy', text: '(sitting up) The final vote is in! At Ashgrove House, the corpse reads the solution. Somebody pass me the envelope.' },
    { t: 'gain', evidence: 'envelope_open', text: '✉️ The Envelope, Opened added to your Evidence Drive.' },
    { t: 'say', who: 'percival', pose: 'shock', text: 'The Cook did it! In the kitchen! With the gravy boat! Motive: Lord Ashgrove called her gravy "fine"!' },
    { t: 'say', who: 'marge_mm', pose: 'smug', text: 'Guilty, dear. Nobody calls my gravy fine.' },
    { t: 'say', who: 'hunter_mm', pose: 'think', text: '(The room got it right. The screen got it wrong. Five for the Cook, if you count people.)' },
    { t: 'say', who: 'imogen', pose: 'sweat', text: 'So the poll was right about dishes and wrong about murder. Which is the worse way round.' },
    { t: 'say', who: 'percival', pose: 'think', text: 'And now the house tradition: a final accusation, spoken aloud. Who, where, and with what. Not the fiction, Gardener. You look like you have a real one.' },
    {
      t: 'accuse',
      who: 'percival',
      prompt: 'Who framed the Butler? Name them, the place they did the counting, and the weapon.',
      slots: [
        { label: 'Who', icon: '🕵️', options: ['The Butler', 'Professor COUNT(*)', 'Colonel COUNT(DISTINCT)', 'Miss MAX(tapped_at)'] },
        { label: 'Where', icon: '🚪', options: ['the drawing room TV', 'the poll_taps table', 'the sealed envelope'] },
        { label: 'With', icon: '🧾', options: ['the gravy boat', 'the changed votes', 'the extra dishes'] },
      ],
      answer: ['Professor COUNT(*)', 'the poll_taps table', 'the changed votes'],
      people: ['The Butler'],
      person: [
        { t: 'say', who: 'skyler_mm', pose: 'shock', text: 'I was in the pantry! With forty forks!' },
        { t: 'say', who: 'marge_mm', pose: 'think', text: 'We do not accuse people in this house, dear. We accuse formulas.' },
      ],
      objection: 'I ACCUSE!',
      onCorrect: [
        { t: 'say', who: 'hunter_mm', pose: 'point', text: 'Professor COUNT(*), in the poll_taps table, with the changed votes. It counted every tap, and a changed mind is two taps.' },
        {
          t: 'picture', caption: 'Three guests changed their minds. The TV kept both.', focus: 0, to: 62,
          alt: "In a candlelit manor, a smug old television in a detective's hat points a gloved hand at the butler. Three small guests have walked across the room to vote again, but their glowing ghosts are still voting where they stood before. Hunter, in a straw hat, begins to understand.",
        },
        { t: 'say', who: 'percival', pose: 'happy', text: 'Bravo! In nine years of murders, nobody has ever accused a function. Usually they say the butler.' },
        { t: 'say', who: 'imogen', pose: 'happy', text: 'I will fix it tonight. For votes, each guest’s last tap. For dishes, every tap. Two definitions. Both written down.' },
        { t: 'react', emoji: ['🎉', '🃏', '🧾', '🦆'] },
      ],
      hints: [
        'Open Potluckr Polls: tally.sql. Which function counts, and which table does it count? And what made fourteen rows from eleven people?',
        'Who: Professor COUNT(*). Where: the poll_taps table. With: the changed votes.',
      ],
      wrong: [{ t: 'say', who: 'percival', pose: 'think', text: 'An interesting theory! The house is unconvinced. The house is also a rental.' }],
    },

    { t: 'say', who: 'marge_mm', pose: 'happy', text: 'Skyler is NOT GUILTY. He polished forty forks in his first week. He is staying.' },
    { t: 'say', who: 'skyler_mm', pose: 'happy', text: 'I would like that in writing. Somewhere I can find it again.' },
    { t: 'say', who: 'marge_mm', pose: 'think', text: 'Which leaves the washing up. New house rule, from tonight: whoever is wrong does the dishes. All of them.' },
    { t: 'say', who: 'topher_mm', pose: 'sweat', text: 'Can a tweet do dishes? I nominate mine. I had just filled in "127% engagement".' },
    { t: 'say', who: 'marge_mm', pose: 'smug', text: 'Delete it, dear. Then apron. And at the next party, I count the ballots. By hand.' },
    { t: 'narrate', text: '(Topher washed up for eleven in the Inspector’s flat cap. Skyler dried, and polished the forks again without being asked.)' },
    { t: 'say', who: 'hunter_mm', pose: 'think', text: '(Count people, not taps. I should write that somewhere. I will write it on a lot of things, it turns out.)' },

    { t: 'scene', spot: 'overview', set: 'party' },
    { t: 'narrate', text: 'The closing party, now. Brad is staring at Skyler. "Your first week," he says. "Convicted by a COUNT(*)."' },
    { t: 'narrate', text: '"Nearly," says Skyler. "Then it was Halloween." Hunter has stopped laughing. "Halloween," he says, "I can tell."' },
    {
      t: 'end',
      title: 'Not guilty!',
      text: "Action items: Count each guest's last vote (Imogen). Delete the 127% tweet (Topher). Count party ballots by hand (Marguerite). Polish the forks again (Skyler, already done). Read the kit before the party (nobody).",
    },
  ],
};
