/**
 * Gestures: a few quick frames that lead into a pose a lawyer or a judge already has (`npm run art -- gestures <ids>`,
 * paid). When each one plays is in `src/data/gestures.ts`, under the same names; a test keeps the two in step.
 *
 * `hit` is the frame the gesture is about. It is drawn first, from the character's reference, and the others are drawn
 * from it, so the sleeves and the props match. A desk covers the bottom quarter of the picture, so hands meet it at
 * the height of the lower ribs, never at the waist. Sides are named by the edge of the picture, not by the person's own left and right.
 */
// A judge's bench is higher than a lawyer's desk, so a blow from the bench lands higher too.
const CHEST = 'at the height of the middle of the chest, level with the armpits, in the upper half of the torso';
const RIBS = 'at the height of the lower ribs, far above the bottom edge of the image';

const ADA = {
  slam: {
    into: 'point', hit: 2,
    frames: [
      'Winding up to slam the desk: both arms raised in front of her with open palms at shoulder height, shoulders up, eyes narrowed, mouth closed and determined.',
      `Slamming both open palms down flat onto an invisible high counter in front of her chest: elbows bent and pointing out to the sides, forearms level, both hands side by side ${RIBS}, just above her ID badge, fingers spread, shoulders hunched forward, leaning toward the viewer, hair swinging forward, fierce determined eyes, mouth open in a shout. Two or three small impact lines beside each hand.`,
      `One palm, the one nearer the left edge of the image, stays pressed down flat ${RIBS}. The other arm, the one nearer the right edge of the image, swings up and out toward the right edge with the index finger uncurling. Fierce eyes, mouth open.`,
    ],
  },
  sweep: {
    into: 'point', hit: 2,
    frames: [
      'Winding up to point: the arm nearer the right edge of the image is folded back across her chest, its hand in a loose fist near the opposite shoulder, body twisted a little away, eyes locked on the viewer, a small confident smile.',
      'The arm nearer the right edge of the image sweeping out in front of her toward that edge, half extended with the elbow bent, index finger out, sleeve and hair trailing behind the movement, intense eyes, mouth opening.',
      'The arm nearer the right edge of the image almost fully extended toward that edge, a little lower than her shoulder, index finger pointing, leaning into it, mouth open mid-shout.',
    ],
  },
  papers: {
    into: 'think', hit: 2,
    frames: [
      'Lifting a thin stack of white printed sheets with both hands in front of her chest, looking down at it, calm and focused.',
      'Flipping quickly through the stack of white sheets she holds in front of her chest: one hand holds it, the other turns the top pages, two sheets curl up in mid-turn, eyes down and reading fast. The pages show only plain grey lines.',
      'Lowering the stack of white sheets with one hand while the other hand rises toward her chin, eyes moving up and to the side, an idea forming.',
    ],
  },
};
const BRAD = {
  wide: {
    into: 'happy', hit: 2,
    frames: [
      'Both hands brought together in front of his chest, fingertips touching, about to reveal something, a big excited grin.',
      'Throwing both arms open wide like a showman, elbows bent, palms up beside his shoulders, chest out, head tilted back a little, a huge open-mouthed grin.',
      'Arms coming back in, both hands closing into excited fists at chest height, a huge smile, eyes nearly closed.',
    ],
  },
  wave: {
    into: 'smug', hit: 2,
    frames: [
      'One hand raised beside his face with a loose wrist, palm out, about to wave something away, one eyebrow up.',
      'Waving a point away with a lazy flick of the raised hand, fingers trailing, head turned a little aside, eyes closed, a dismissive smirk.',
      'Lowering that hand and starting to fold his arms across his chest, half-lidded eyes, a smirk.',
    ],
  },
  collar: {
    into: 'sweat', hit: 2,
    frames: [
      'One hand rising to his neck, the smile freezing on his face, eyes sliding to the side.',
      'Tugging his collar away from his neck with one hooked finger, chin up, gulping, eyes darting to the side, sweat drops on his forehead, a strained smile.',
      'Letting go of the collar, the hand still near his neck, shoulders up, worried eyebrows, a clenched-teeth grimace, sweat drops.',
    ],
  },
};
const SKYLER = {
  gavel: {
    hit: 2,
    frames: [
      'His free hand, the one without the stress ball, raises a small wooden gavel up beside his head, elbow bent, stern eyes, mouth closed.',
      `Banging the small wooden gavel down in front of him with the free hand, the gavel head ${CHEST}, leaning into it, stern eyes, mouth open in a sharp command. Two or three small impact lines beside the gavel.`,
      'The small wooden gavel lifted a little after the blow, held at chest height, looking firmly at the viewer, mouth closed.',
    ],
  },
  lean: {
    into: 'think', hit: 2,
    frames: [
      'Tilting his head and raising one eyebrow, starting to lean forward, the free hand coming up.',
      'Leaning far forward toward the viewer so that his head and shoulders are a little larger and lower in the frame, eyes narrowed to a squint, inspecting something closely, the free hand cupped behind his ear.',
      'Leaning back again, the free hand on its way to his chin, eyes looking up and to the side, a slight frown.',
    ],
  },
  forehead: {
    into: 'sweat', hit: 2,
    frames: [
      'Closing his eyes with a long sigh, shoulders dropping, the free hand rising toward his face.',
      'Pinching the bridge of his nose with the free hand, eyes shut tight, head bowed, the other hand squeezing the yellow stress ball flat so that it bulges between his fingers.',
      'One eye opening between the fingers of the free hand as it slides down his face, worried, a sweat drop on his temple.',
    ],
  },
};

export const GESTURES = {
  ada: ADA,
  // Her pointing pose in this outfit reaches across with the other arm, so the swing does too, and the slam ends on the blow.
  ada_c: {
    slam: { ...ADA.slam, frames: ADA.slam.frames.slice(0, 2) },
    sweep: {
      into: 'point', hit: 2,
      frames: [
        'Winding up to point: the arm nearer the left edge of the image is drawn back with its elbow out toward the left edge and a loose fist beside her shoulder. The other arm hangs down at her side. Eyes locked on the viewer, a small confident smile.',
        'The arm nearer the left edge of the image swinging across in front of her chest toward the right edge, elbow bent, index finger uncurling at the height of her collarbone. The other arm hangs down at her side. Hair trailing behind the movement, intense eyes, mouth opening.',
        'The arm nearer the left edge of the image reaching across her chest toward the right edge, index finger pointing at the right edge at shoulder height. The other arm hangs down at her side. Leaning into it, mouth open mid-shout.',
      ],
    },
    papers: ADA.papers,
  },
  brad: BRAD,
  brad_c: {
    ...BRAD,
    wide: {
      ...BRAD.wide,
      frames: [
        BRAD.wide.frames[0],
        'Throwing both arms open wide like a showman: elbows bent sharply, both open hands raised high, level with his chin, palms up, one on each side of his face. Nothing in front of his chest. Head tilted back a little, a huge open-mouthed grin.',
        BRAD.wide.frames[2],
      ],
    },
  },
  skyler: SKYLER,
  skyler_c: SKYLER,
  bea: {
    finger: {
      into: 'point', hit: 2,
      frames: [
        'Holding the thick tabbed binder in one arm, the other hand lifting from it with the fingers still closed, eyes on the viewer, calm.',
        'Raising one straight index finger beside her face, as if to say "one moment", the thick tabbed binder in the other arm, a sharp level look, mouth just opening.',
      ],
    },
    page: {
      into: 'think', hit: 2,
      frames: [
        'Opening the thick tabbed binder on her forearm with one hand, looking down at it.',
        'The thick tabbed binder lies open on her forearm and she taps one page firmly with an index finger, eyes down on the page, one eyebrow raised. The pages show only plain grey lines.',
        'One hand holding the open binder against her, the other rising toward her chin, eyes moving up from the page and to the side.',
      ],
    },
    shut: {
      into: 'happy', hit: 2,
      frames: [
        'Holding the thick tabbed binder open between both hands in front of her chest, eyes on the viewer, no expression.',
        'Snapping the thick binder shut between both hands in front of her chest, coloured tabs fluttering, eyes closed, a small satisfied smile. Two or three small impact lines around the binder.',
        'Tucking the closed binder back under one arm, a warm smile spreading, eyes nearly closed.',
      ],
    },
  },
  observer: {
    gavel: {
      hit: 2,
      frames: [
        'His free hand, the one without the phone, raised in a fist beside his shoulder, elbow bent, calm heavy-lidded eyes.',
        `Knocking once in front of him with the knuckles of the free hand, the fist ${CHEST}, a stern look, mouth open on one short word. Two or three small impact lines beside the fist.`,
        'The free hand opening flat, palm down, as if to quiet a room, a level look at the viewer, mouth closed.',
      ],
    },
    scroll: {
      into: 'think', hit: 2,
      frames: [
        'Raising the phone in front of his chest and glancing down at it.',
        'Looking down at the phone held up in front of his chest and flicking its screen with one finger of the free hand, one eyebrow climbing, lips pressed together.',
        'Lowering the phone, the free hand on its way to his goatee, eyes sliding up from the phone to the side, a frown.',
      ],
    },
    earbud: {
      into: 'smug', hit: 2,
      frames: [
        'The free hand reaching up to one ear, eyes on the viewer, interested.',
        'Holding one small white earbud between finger and thumb beside his head, just taken out of his ear, one eyebrow raised high, a slow smile: now he is listening.',
        'Closing the earbud in his palm and starting to fold his arms, half-lidded eyes, a smirk.',
      ],
    },
  },

  // One gesture each for those who hold a seat in only a case or a few.
  hunter14: { laptop: { into: 'think', hit: 2, frames: ['Opening the sticker-covered laptop on his forearm with one hand, looking down at it.', 'Typing fast with one hand on the open sticker-covered laptop he balances on his forearm, leaning in close to the screen, blue screen light on his face, eyes wide with interest.'] } },
  hunter_lodge: { breath: { into: 'normal', hit: 2, frames: ['Lifting both gloved hands toward his mouth, the laptop tucked under one arm, shoulders up against the cold.', 'Blowing warm air into both cupped gloved hands in front of his mouth, a small white cloud of breath, eyes squeezed half shut, shoulders up around his ears, the laptop tucked under one arm.'] } },
  hunter13: { hash: { into: 'think', hit: 2, frames: ['Looking down at the big blue cardboard hashtag on his chest, which hangs crooked, both hands reaching for it.', 'Straightening the big blue cardboard hashtag on his chest with both hands, looking down at it, tongue between his teeth in concentration.'] } },
  hunter_mm: { hat: { into: 'think', hit: 2, frames: ['One hand rising to the brim of his straw hat, a half smile.', 'Pushing the straw hat back on his head with one finger under the brim, looking up from beneath it, puzzled, as if a clue has just gone past.'] } },
  marge: { binder: { into: 'normal', hit: 2, frames: ['Lifting the black binder full of receipts up in both hands to chin height, calm and unhurried.', `Dropping the heavy black binder of receipts down in front of her with both hands, the binder ${CHEST}, a few paper receipts jumping out of it, a perfectly calm look over her glasses. Two or three small impact lines beside the binder.`] } },
  marge13: { brim: { into: 'think', hit: 2, frames: ['One hand rising to the wide brim of her black witch hat, the binder in the other arm, a patient look.', 'Tipping the wide brim of her black witch hat up with one finger to look over her glasses at the viewer, one eyebrow raised, the binder in the other arm.'] } },
  marge_mm: { spoon: { into: 'think', hit: 2, frames: ['Raising the wooden spoon high beside her chef hat like a gavel, a sly smile.', 'Rapping the bowl of the wooden spoon smartly into the open palm of her other hand, both hands just below her chin, mouth open to call for order, eyes bright. Two or three small impact lines beside the spoon.'] } },
  skyler_lodge: { knock: { hit: 2, frames: ['Raising the dark notebook in one hand beside his shoulder, unsure whether he is allowed to, the other hand near his scarf.', `Tapping the dark notebook down in front of him as if it were a gavel, the notebook ${CHEST}, one eye shut, wincing at how loud it was. Two or three small impact lines beside the notebook.`] } },
  skyler28: { paw: { into: 'normal', hit: 2, frames: ['Raising one hand, half covered by the orange sleeve of his fox onesie, in a fist beside the hood, completely serious.', 'Bringing the fist, half covered by the orange sleeve of his fox onesie, down in front of his collarbone, just below his chin, the forearm level, completely serious, the fox ears of the hood bouncing. Two or three small impact lines beside the fist.'] } },
  topher: { mallet: { into: 'smug', hit: 2, frames: ['Swinging the small gong mallet back over his shoulder, an eager grin.', 'Swinging the small gong mallet across in front of his chest with a flourish, wristbands sliding up his arm, eyes shining, an open-mouthed grin.'] } },
  topher13: { fluff: { into: 'happy', hit: 2, frames: ['Digging both hands into the white cloud around his chest, a mischievous grin.', 'Tossing two handfuls of white cloud stuffing up into the air on both sides of his face, small tufts floating down, laughing with delight.'] } },
  topher_lodge: { guns: { into: 'smug', hit: 2, frames: ['Both hands on the zip of his padded vest, about to say something he is proud of, one eyebrow up.', 'Pointing two relaxed finger guns at the viewer at chest height, thumbs up, one eye winking, a broad smirk.'] } },
  topher_mm: { lens: { into: 'smug', hit: 2, frames: ['Raising the magnifying glass from beside his shoulder toward his face, eyes narrowed like a great detective.', 'Peering at the viewer through the magnifying glass held up in front of one eye, that eye enormous in the lens, the other squinting, deerstalker hat tilted.'] } },
  ingrid_c: { frame: { into: 'smug', hit: 2, frames: ['Both hands rising in front of her with thumbs and index fingers out, a gleam in her eye.', 'Framing an imaginary billboard in the air with both hands, thumbs and index fingers making a rectangle in front of her chin, looking through it with one eye closed, a visionary smile.'] } },
  ingrid28: { goggles: { into: 'happy', hit: 2, frames: ['One black-gloved hand reaching up to the round goggles on her forehead, the clipboard in the other, a gleeful smile.', 'Holding the clipboard up high in triumph beside her head with one black-gloved hand, the other hand curled into a claw, a mad scientist laugh, eyes wild behind her red glasses.'] } },
  brad_pod: { mic: { into: 'smug', hit: 2, frames: ['Pulling the arm of the podcast microphone toward his face with one hand, clearing his throat.', 'Leaning in very close to the podcast microphone, lips almost touching it, one hand pressed to his headphones, eyes half closed, a deep-voiced radio host face.'] } },
  lena: { rustle: { into: 'think', hit: 2, frames: ['Sliding one sheet halfway out of the folder she holds, eyes on the viewer, a knowing smile.', 'Holding a single sheet of paper up beside her face between two fingers, the folder in the other arm, tilting her head, one eyebrow raised, an unimpressed smile. The sheet shows only plain grey lines.'] } },
  odalys: { tape: { into: 'smug', hit: 2, frames: ['Pressing one key of the calculator in her hand very firmly with one finger, the paper tape curling out of it, eyes on the viewer.', 'Tearing the paper tape off the calculator with one quick pull and holding the strip up beside her face, a cool satisfied look. The tape shows only plain grey marks.'] } },
  penny: { lens: { into: 'normal', hit: 2, frames: ['Lowering the magnifying glass toward the straight stack of coins in its other hand, eyes looking down at the coins.', 'Bending over the straight stack of coins and inspecting it through the magnifying glass held right in front of its screen face, one glowing eye hugely magnified in the lens.'] } },
  hunch_attr: { badge: { into: 'smug', hit: 2, frames: ['Looking down at the small gold badge on its chest, one little arm lifting toward it, two happy curved cyan eyes on the screen.', 'Polishing the small gold badge on its chest with one little arm, the badge gleaming with a white sparkle, very pleased cyan eyes and a smirk on the screen, the red tie swinging.'] } },
  hunch_2: { boot: { into: 'happy', hit: 2, frames: ['The antenna bulb glowing brighter, a thin cyan loading ring on the screen where the face was, both little arms at its sides.', 'Both little arms thrown up, the antenna bulb shining brightly, two star-shaped cyan eyes and a wide open smile on the screen.'] } },
};
