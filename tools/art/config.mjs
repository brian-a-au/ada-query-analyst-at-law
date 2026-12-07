/**
 * Art direction for generated sprites and scenes. Edit the words here, then
 * re-run the matching command (see tools/art/README.md).
 *
 * Prompts describe the genre's look in plain terms and never name an existing
 * game or character, so the cast stays original.
 */

export const STYLE = [
  'Character sprite for a Japanese-style courtroom visual novel game.',
  'Crisp, clean black line art with varied line weight. Flat cel shading: one shadow tone and a small highlight. Saturated, bold colors.',
  'Expressive anime face with large eyes and a strong, exaggerated expression.',
  'Half-body view from the waist up, centered, facing the viewer, shoulders square to the camera.',
  'The head sits in the top third of the image; the body is cut off at the waist by the bottom edge.',
  'Plain flat solid pure magenta background (#FF00FF) filling the whole image. No shadow on the background, no gradient, no floor, no props behind the character, no text, no border.',
].join(' ');

/** Who each character is. Keep these stable: every pose is edited from the approved reference. */
export const CHARACTERS = {
  ada: 'Ada Query, a sharp woman in her late 20s who works as a data analyst. Chin-length dark navy-black bob with side-swept bangs, rectangular black glasses, blue eyes. Teal blazer over a crisp white collared shirt, a yellow lanyard with a white ID badge. Calm, clever, quietly confident.',
  brad: 'Brad Upward, a showy man in his mid 30s, VP of Growth at a startup. Tall, swooping blond pompadour, tanned skin, blue eyes, big confident grin. Navy blue suit, white shirt, bright red tie, a tiny rocket pin on his lapel.',
  priya: 'Priya Backlog, a South Asian woman in her early 30s, a product manager. Black hair in a neat top bun with a yellow pencil stuck through it, brown eyes, warm brown skin. Olive green cardigan over a cream blouse. Earnest and a little stressed.',
  sam: 'Sam Merge, a scruffy man in his late 20s, a senior software engineer. Messy spiky brown hair, light stubble, green eyes, slightly tired. Purple hoodie, black over-ear headphones resting around his neck with cyan accents.',
  skyler: 'Skyler Vision, a man of about 40, a startup CEO who presides over the meeting like a judge. His hair went silver early, over the years since his twenties: slicked-back silver hair with a side part, grey eyes, calm authority. Black turtleneck. Holds a yellow stress ball printed with the words "SHIP IT" like a gavel.',
  chip: 'Chip Closer, a loud, charming sales lead in his 40s. Slicked-back black hair, a huge bright white grin, brown eyes, tanned. A grey quarter-zip fleece vest over a light blue button-down shirt, a wireless headset microphone over one ear, a chunky gold watch. Always closing.',
  dana: 'Dana Kern, a product designer in her late 20s. Lavender hair in a sharp asymmetric bob, big gold hoop earrings, blue eyes. An oversized mustard-yellow knit sweater with the sleeves pushed up, a stylus tucked behind one ear. Calm, precise, a little dry.',
  hunter: 'Data Hunter, a cheerful former data engineer in his 30s. A brown knit beanie, a bushy brown beard, green eyes, a red and black flannel shirt over a faded t-shirt, holding a coffee mug that says "SELECT *". Relaxed, waving like he is recording a video message.',
  sade: 'Folasade "Sade" Okonkwo, a Nigerian-British woman in her 50s, head of customer success. Short natural curly black hair with flecks of grey, small gold earrings, dark brown skin, warm brown eyes, reading glasses hanging on a beaded chain around her neck, a tailored cobalt-blue dress with a gold brooch, holding a well-worn notebook stuffed with page markers. Warm, regal, takes no nonsense.',
  mateo: 'Mateo Quispe, a Peruvian man in his late 20s, a UX researcher. Round wire glasses, wavy black hair, light brown skin, a chunky forest-green cardigan with yellow and blue sticky notes stuck all over it, holding a whiteboard marker. Earnest, curious, a little anxious.',
  ingrid: 'Ingrid Halvorsen, a Norwegian woman in her 60s, head of marketing. A silver buzz cut, huge round bright-red glasses, pale skin, sharp cheekbones, a black jumpsuit with a dramatic white collar, one bold red geometric earring. Stylish, intense, theatrical.',
  odalys: 'Odalys Reyes, a Cuban-American woman in her 40s, the finance controller. Sleek dark hair in a low bun with one silver streak, light brown skin, sharp eyeliner, a burgundy blazer over a white blouse. She stands upright and holds a desk calculator with a long curl of printed paper tape. Precise and unflappable.',
  tavi: 'Tavita "Tavi" Leota, a 20-year-old Samoan non-binary intern with an androgynous look. Curly black hair in a high puff, brown skin, a big bright smile, an oversized lime-green windbreaker, the straps of an enormous backpack over both shoulders, a lanyard covered in enamel pins, holding a tall energy drink can. Eager and very sharp.',
  elliot: 'Elliot Tanaka-Hughes, a man in his mid 40s of mixed Japanese and white American heritage, an analytics engineer who used to be a high-school math teacher. Wavy salt-and-pepper dark hair, light tan skin, dark brown eyes, half-rim glasses, a brown corduroy blazer with elbow patches over a light blue shirt, a small round "MATHLETES COACH" pin on the lapel, a red grading pen tucked behind one ear, holding a clipboard. Patient, dry, the look of a teacher waiting for you to find your own mistake.',
  pat: 'Patrick "Pat" Smith, an ordinary, friendly, everyday-looking customer in their 30s. Short, neatly cut brown hair, brown eyes, light tan skin, a pleasant round face with a small beauty mark on the left cheek, a relaxed closed-mouth smile, a plain grey crew-neck t-shirt. Completely normal-looking: the kind of person you would pass in any office.',
  observer: 'The Board Observer, a venture investor in his 50s who only ever asks about AI. A Black man with a shaved head, a neat grey goatee, dark brown skin, an intense unblinking stare, a charcoal suit with an open-collar white shirt and no tie, white wireless earbuds, holding a phone in one hand. Polished, impatient, visibly thinking about AI.',
  hunch: 'Hunch, a small friendly floating AI assistant robot. A rounded white TV-shaped head with a dark glossy screen for a face showing simple glowing cyan LED eyes and mouth, a short antenna with a glowing cyan bulb, a small light-grey capsule body, two tiny stubby arms, no legs. Cute, a bit smug.',
  // ---- The two youngest hires (cameos in the main game, hosts of New Game+)
  mika: 'Mika Rollout, a Filipina-American woman aged 24, a product marketing manager, clearly a young adult in her first big job. Long wavy dark-brown hair with curtain bangs and coral-pink tips, warm light-brown skin, bright brown eyes, small gold hoop earrings. A cropped coral-pink blazer over a white t-shirt. She carries an enormous pastel-yellow insulated water tumbler with a straw, covered in stickers. Upbeat, quick, always mid-launch.',
  remi: 'Remi Prior, a Black man aged 25, a data scientist, clearly a young adult a few years out of university. Short black hair with a neat fade and small twists on top, dark-brown skin, round tortoiseshell glasses, a thoughtful half-smile. A cobalt-blue hoodie with a small white bell-curve graphic on the chest, one wireless earbud in. He holds a tablet showing a scatter plot. Careful, dry, never fully certain.',
  // ---- Case 0 (2014 flashback)
  hunter14: 'Hunter in 2014, a white man in his late 20s, the only data person at a small startup. Messy brown hair, clean-shaven, tired friendly eyes, a faded green zip hoodie over a grey t-shirt with a tiny yellow rubber duck printed on the chest. He holds a laptop covered in stickers. Earnest, overworked, quietly sharp.',
  skyler14: 'Skyler in 2014, a young man in his mid-20s, a junior product manager. Short dark-brown hair (not grey), fair skin, anxious hopeful eyes, a charcoal hoodie with a startup lanyard, a notebook hugged to the chest. No turtleneck. Young, nervous, principled.',
  topher: 'Topher Blaze, a white man in his early 30s, a 2014 startup founder. Sandy swept-back hair, a salesman grin, a bright orange blazer over a white t-shirt with an upward arrow logo, a wristband collection, one hand holding a small brass gong mallet. Loud, charming, allergic to bad news.',
  marge: 'Marguerite Okoro, a Nigerian-American woman in her 50s, an office manager. Short grey-streaked bob, deep brown skin, reading glasses on a beaded chain, a teal cardigan over a patterned blouse, a ring binder of receipts under one arm. Warm, unimpressed, completely in charge.',
  duck: 'A classic yellow rubber duck with an orange beak and small black dot eyes, bath-toy sized but drawn large in frame, sitting on a wooden surface. No clothes, no accessories, no expression. It is an ordinary rubber duck and it is completely serious.',
  // ---- Pre-Seed Case -3 (team night, July 2013). Both are only ever seen at the party, so they are drawn in costume.
  imogen: 'Imogen Patch, a white woman in her late 20s, a startup software engineer in 2013, dressed as "the Heiress" for an office murder mystery party. Copper-red hair in a messy top bun, freckles, light skin, round tortoiseshell glasses. A long string of fake pearls and a bright pink feather boa worn over a magenta zip hoodie with laptop stickers on the sleeve, and a small sparkly plastic tiara. Cheerful, proud of her code, a little defensive.',
  percival: 'Percival Plot, a theatrical white man in his 60s, a professional host of murder mystery parties who also plays the victim. Silver hair swept back, a large waxed grey handlebar moustache, a monocle on a thin chain, a deep purple velvet smoking jacket with a gold silk cravat, a white carnation in the lapel. Delighted with everything, a born ham.',
  // ---- Series B
  bea: 'Bea Novak, a Czech-American woman in her 30s, a diligence associate at an investment firm. A sharp jet-black bob with blunt bangs, pale skin, steady grey eyes that never seem to blink, a perfectly fitted charcoal-grey suit with a white shirt buttoned to the collar. She holds a thick black binder with dozens of numbered colored tabs. Composed, exact, formidable but fair.',
  val: 'Valentina "Val" Cruz, a Colombian-American woman in her 30s, an enterprise account executive. Long wavy dark-brown hair, light brown skin, a huge confident smile, a bright coral blazer over a white top, gold hoop earrings, a wireless phone headset worn on one ear. She holds a small brass desk gong and a mallet. Relentlessly optimistic, charming, loud.',
  lena: 'Lena Marchetti, an Italian-Nigerian woman in her 50s, the chief financial officer. Shoulder-length dark curls with elegant silver streaks, medium-brown skin, a camel wool coat draped over her shoulders like a cape, a cream silk blouse, a thin gold necklace. She cradles a document folder labelled "TERM SHEET" in one arm like a baby. Elegant, breezy, supremely confident.',
  omar: 'Omar Haddad, a Lebanese-American man in his 40s, a revenue operations lead. A neatly trimmed dark beard with a little grey, short dark hair, olive skin, tired kind eyes, a navy fleece vest over a light-blue button-down shirt, a lanyard around his neck crowded with nine different plastic ID badges. He holds a laptop open against his chest. Dry, weary, meticulous.',
  yuki: 'Yuki Tanabe, a Japanese finance analyst in their early 20s. A bleached pale-blonde chin-length bob with dark roots, fair skin, big expressive dark eyes, an oversized mustard-yellow cardigan over a striped shirt, colorful sticky index tabs stuck along the cardigan sleeve, a compact mechanical keyboard hugged to the chest. Nervous, earnest, every feeling visible on the face.',
  kofi: 'Kofi Mensah, a Ghanaian-British man in his 30s, a business operations analyst. Short neat black hair, dark brown skin, round tortoiseshell glasses, a white shirt with the sleeves rolled to the elbows, a slim forest-green knitted tie, a chunky steel pilot watch. He holds a tablet showing a spreadsheet. Calm, thoughtful, quietly proud of his models.',
  desmond: 'Desmond Clarke, a Jamaican-British man in his 60s, an external auditor. Close-cropped grey hair and a tidy grey moustache, dark brown skin, half-moon reading glasses low on the nose, a tweed three-piece suit with a burgundy bow tie, a wooden rubber stamp hanging from a chain on his waistcoat. He holds a clipboard. Dignified, unhurried, faintly amused.',
};

/** Extra instructions added to every pose of one character, to keep signature props. */
export const POSE_NOTES = {
  skyler: 'Keep holding the yellow "SHIP IT" stress ball in one hand in every pose.',
  hunter: 'Keep holding the "SELECT *" coffee mug in one hand.',
  mika: 'Keep the coral-pink blazer, the coral-pink hair tips and the big pastel-yellow tumbler in one hand.',
  remi: 'Keep the round glasses, the cobalt-blue hoodie with the bell curve and the tablet in one hand.',
  chip: 'Keep the headset microphone and gold watch.',
  pat: 'Keep the short brown hair and the small beauty mark on the left cheek.',
  observer: 'Keep the earbuds, the goatee and the phone in one hand.',
  pat_web: 'Keep the sunglasses, the cap and the trench coat. The beauty mark on the left cheek still shows.',
  pat_app: 'Keep the orange hoodie with the hood up, the earbuds and the phone held near the face.',
  pat_crm: 'Keep the grey blazer and the "PAT R." name badge.',
  sade: 'Keep the short curly hair, the glasses on their beaded chain, and the notebook.',
  mateo: 'Keep the sticky notes on the cardigan and the round glasses.',
  ingrid: 'Keep the huge red glasses and the buzz cut.',
  odalys: 'Keep the burgundy blazer, the silver streak in her hair and the calculator with paper tape in one hand.',
  elliot: 'Keep the half-rim glasses, the corduroy blazer, the red pen behind the ear and the clipboard.',
  tavi: 'Keep the backpack straps, the pin-covered lanyard and the energy drink can.',
  hunter_mm: 'Keep the wide straw hat ON his head in every pose (it does not fall off), plus the green gardening apron with the trowel in its pocket, and the laptop.',
  skyler_mm: 'Keep the slightly-too-big black tailcoat, the black bow tie, the white gloves and the napkin over one forearm. Short dark-brown hair, never grey.',
  topher_mm: 'Keep the tweed flat cap, the tan trench coat and the brass magnifying glass. No mallet, no hammer and no gong in any pose.',
  marge_mm: 'Keep the white apron, the small white cook’s cap and the wooden spoon, and the glasses on their beaded chain.',
  hunter_lodge: 'Keep the grey beanie ON his head in every pose, even when startled (it does not fall off, and no hair sticks up above it), plus the open green parka, the duck t-shirt and the laptop.',
  skyler_lodge: 'Keep the cream sweater, the red scarf, the lanyard and the notebook.',
  marge_lodge: 'Keep the plum parka, the cream scarf, the glasses on their beaded chain and the binder under one arm.',
  priya_pod: 'Keep holding the podcast microphone in one hand, and keep the headphones around her neck.',
};

/** How each pose changes the reference. `normal` is the reference itself. */
export const POSES = {
  normal: 'Calm, neutral expression with a slight smile. Arms relaxed.',
  sweat: 'Nervous and caught out: sweating heavily with big visible sweat drops, worried eyebrows, an awkward clenched-teeth grimace.',
  shock: 'Utterly shocked: eyes wide with tiny pupils, mouth open in a gasp, leaning back, hair blown back as if hit by a gust of wind.',
  smug: 'Smug: half-lidded eyes, a confident smirk, one eyebrow raised, arms crossed.',
  happy: 'Delighted: eyes closed in a huge smile, light blush on the cheeks.',
  think: 'Thinking hard: one hand on the chin, eyes looking up and to the side, a slight frown.',
  point: "Dramatic accusing point: right arm fully extended toward the right edge of the image, index finger pointing, intense determined face, mouth open mid-shout. The whole hand stays inside the image.",
};

/** Robot faces for Hunch's screen. */
export const ROBOT_POSES = {
  normal: 'Screen face shows two calm glowing cyan oval eyes and a small flat line mouth.',
  sweat: 'Screen face shows ">" and "<" squeezed eyes and a wavy mouth, with a cartoon sweat drop next to the head.',
  shock: 'Screen face shows two large glowing cyan circle eyes and a tiny "o" mouth, antenna bent backward.',
  smug: 'Screen face shows half-closed flat line eyes and a lopsided smirk, arms crossed.',
  happy: 'Screen face shows two upside-down "U" happy eyes and a big smile, floating higher.',
  think: 'Screen face shows three glowing cyan dots "..." and one tiny arm raised to its chin.',
  point: 'Screen face shows determined angled eyes, one tiny arm pointing toward the right edge of the image.',
  // Series AI extras
  glitch: 'The screen face is glitching: horizontal static lines, scrambled pixel blocks, only half of one eye visible, and a cut-off line of small text at the bottom of the screen reading "ROWS: 1,000 of". The antenna bulb flickers.',
  sorry: 'Screen face shows sad, downturned eyes and a small wobbly frown. The head tilts down and both tiny arms are held together apologetically.',
  stitched: 'Screen face shows calm, warm, slightly larger eyes and a gentle sincere smile. A small visible seam with neat stitches runs across one top corner of the head, like a carefully repaired plush toy. The antenna bulb glows steadily.',
};

/**
 * Personas are generated without a pick. With `from`, the persona is an outfit
 * change edited from that character's approved reference, so it is visibly the
 * same person in disguise. Without `from`, it is generated from the prompt alone.
 */
export const PERSONAS = {
  pat_web: { from: 'pat', prompt: 'A thin disguise as an anonymous web visitor: big dark sunglasses, a plain navy baseball cap pulled low, a beige trench coat with the collar turned up.' },
  pat_app: { from: 'pat', prompt: 'A thin disguise as an app user: a bright orange hoodie with the hood up, white earbuds, holding a smartphone up near the face.' },
  pat_crm: { from: 'pat', prompt: 'Business casual, as a sales contact: a light grey blazer over a white shirt, tidier hair, and a visitor name badge that reads "PAT R.".' },
  // The sample coat. Its packed art is committed and its raw files are gone, so `personas` leaves it alone unless it is named.
  brad_navy: { from: 'brad', prompt: 'Over his usual shirt and tie he now wears a dark navy blue canvas chore coat with a tan corduroy collar, brass buttons and patch pockets with buttoned flaps. On the chest is a small upward arrow logo above the word "SYNERGYLY" embroidered in cream thread. He is extremely proud of the coat.' },
  brad_coat: { from: 'brad', prompt: 'Over his usual shirt and tie he now wears a classic French chore coat (bleu de travail) that is entirely one colour: bright, slightly faded French workwear blue, a saturated cobalt blue cotton moleskin. The collar, the three patch pockets and the buttons are all the same blue as the body. No navy, tan, brown, corduroy or contrasting trim anywhere on the coat. On the chest is a small patch in the same blue with an upward arrow logo and the word "SYNERGYLY" embroidered in white thread. He holds one lapel so the patch is easy to see and is extremely proud of the coat.' },
  // Team night, July 2013 (Pre-Seed Case -3): a murder mystery party. Generic party-kit roles, nothing from a film, show, book or game.
  hunter_mm: { from: 'hunter14', prompt: 'Dressed as "the Gardener" for an office murder mystery party: a wide-brimmed straw sun hat, a green canvas gardening apron over the faded green zip hoodie and the grey t-shirt with the tiny yellow rubber duck (the duck still shows), a small trowel in the apron pocket. He still holds the laptop covered in stickers.' },
  skyler_mm: { from: 'skyler14', prompt: 'His first week at a startup, dressed as "the Butler" for an office murder mystery party: a black tailcoat that is slightly too big for him over a white shirt with a black bow tie, white cotton gloves, a folded white napkin over one forearm. No lanyard yet and no notebook. Same young face and short dark-brown hair, not grey. Anxious and very polite.' },
  topher_mm: { from: 'topher', prompt: 'Dressed as "the Inspector" for an office murder mystery party: a tweed flat cap and a long tan trench coat worn over the orange blazer, holding a large brass magnifying glass up near his face. His hands hold only the magnifying glass: no mallet, no hammer, no gong. He is very pleased with the hat.' },
  marge_mm: { from: 'marge', prompt: 'Dressed as "the Cook" for an office murder mystery party: a white chef\'s apron over the teal cardigan, a small white cook\'s cap, a wooden spoon held like a gavel, the reading glasses still on their beaded chain. No binder tonight. Completely in charge.' },
  duck_mm: { from: 'duck', prompt: 'The same rubber duck wearing a tiny black silk top hat.' },
  // Halloween Week 2013 (Pre-Seed Case -2). Things, not characters: nothing from a film, show or game.
  hunter13: { from: 'hunter14', prompt: 'A homemade Halloween costume: a large cardboard hashtag symbol (#), painted bright blue, worn over his hoodie on two shoulder straps like a sandwich board. He is not sure about it.' },
  skyler13: { from: 'skyler14', prompt: 'A Halloween costume: a fuzzy orange fox onesie with a white chest patch, hood up, with two pointed ears on the hood. Plain and generic, like a pyjama onesie.' },
  topher13: { from: 'topher', prompt: 'A Halloween costume: he is dressed as "the cloud". A big puffy white cloud made of pillow stuffing surrounds his torso over his orange blazer, with a few small blue lights tucked into it. His hands are empty: he holds nothing. He is very pleased with it.' },
  marge13: { from: 'marge', prompt: 'A plain black pointed witch hat. Nothing else about her has changed. She is not in costume, she is a bookkeeper in a hat.' },
  topher_lodge: { from: 'topher', prompt: 'The same orange blazer and white T-shirt, with a padded navy gilet zipped open over the blazer, dressed for a January lake offsite. His hands are empty in every pose: he holds no mallet, no hammer and nothing else.' },
  // The rest of the January 2014 offsite (Pre-Seed Case -1): a frozen lake, so everyone is in winter clothes.
  hunter_lodge: { from: 'hunter14', prompt: 'Dressed for a frozen lake in January: a chunky grey knit beanie, a puffy dark forest-green parka worn open over the same faded green zip hoodie and the grey t-shirt with the tiny yellow rubber duck (the duck still shows), and grey fingerless gloves. He still holds the laptop covered in stickers. Still clean-shaven.' },
  skyler_lodge: { from: 'skyler14', prompt: 'Dressed for a frozen lake in January: a chunky cream cable-knit sweater instead of the hoodie, a long red hand-knitted scarf wrapped twice around his neck with slightly uneven stitches, and the same startup lanyard over the sweater. He still hugs the notebook to his chest. Same young face and short dark-brown hair: he is a young man.' },
  marge_lodge: { from: 'marge', prompt: 'Dressed for a frozen lake in January: a long quilted plum-purple parka worn open over the teal cardigan, a cream knitted wool scarf, and the same reading glasses on their beaded chain. The ring binder of receipts is still under one arm. No hat.' },
  // Series B Case 5: Priya has brought a podcast microphone.
  priya_pod: { from: 'priya', prompt: 'She has brought a podcast microphone: a chunky black broadcast microphone with a round black pop filter, on a short desk stand, held up in front of her chest in one hand. Big black over-ear headphones rest around her neck. Same top bun with the yellow pencil, same olive green cardigan over the cream blouse.' },
  duck13: { from: 'duck', prompt: 'The same rubber duck wearing a tiny orange felt pumpkin hat with a green stalk.' },
  caller: {
    style:
      'Prop sprite for a Japanese-style courtroom visual novel game. Crisp, clean black line art, flat cel shading, saturated colors. The object is centered and fills the middle of the image. Plain flat solid pure magenta background (#FF00FF) filling the whole image. No shadow on the background, no people, no border.',
    prompt:
      'A black office conference speakerphone standing in for a witness, sitting on top of a small stack of phone books. It has a round speaker grille, a keypad, a curly cord, and a tiny display reading "555-0142". It is an object, not a person, but it has personality.',
  },
};

/** The duck has one expression. That is the joke, so every pose is the same picture. */
export const DUCK_POSES = {
  normal: 'The duck sits perfectly still on the witness stand, facing the viewer, staring straight ahead with no expression at all.',
};

/** Speakerphone "expressions". */
export const CALLER_POSES = {
  normal: 'The call light glows green and gentle curved sound waves come out of the speaker.',
  sweat: 'The call light flickers yellow, jagged nervous static squiggles come out of the speaker, and a cartoon sweat drop sits on its side.',
  shock: 'The call light is red, a huge spiky burst of sound waves and a "!!" explode out of the speaker, and the curly cord springs straight up.',
  think: 'The call light blinks slowly, and small musical notes of hold music and a "..." float above it.',
};

/** Characters that only need some poses (besides `normal`). Everyone else gets the full set. */
/** Extra poses that only one character has. Brad's tell: he straightens his tie when he says "directionally". */
export const EXTRA_POSES = {
  brad: {
    broken: "Falling apart as his claim collapses: his blond pompadour has collapsed flat over his eyes, his red tie is flung over one shoulder, and the slide clicker in his hand is sparking. Mouth open in a silent wail.",
    tell: 'Caught in a nervous habit: one hand at his collar, pinching and straightening the knot of his red tie, eyes glancing off to the side, a tight unconvincing smile, a single bead of sweat.',
  },
  // A lie breaking (`View.breakdown`). One picture each, for the witnesses whose lies break on screen.
  hunch: { broken: "A crash: the screen face shows a sad frown made of blocky pixels with two X eyes, the antenna bulb flickers and droops sideways, and a small puff of grey smoke rises from the top of the head." },
  bea: { broken: "Her composure breaks for the first time: the thick tabbed binder bursts open in her arms and dozens of coloured tabs fly into the air around her, eyes wide, mouth open." },
  sam: { broken: "Overwhelmed: both hands clutching his messy hair, headphones tangled around his neck, a stack of small red error notification boxes floating around his head." },
  odalys: { broken: "Unravelling: the calculator's paper tape spools out wildly and loops around her like streamers, her neat bun half undone, eyes wide." },
  ingrid: { broken: "Undone: one lens of her red glasses has a crack across it, her dramatic white collar has wilted, and she clutches her chest theatrically." },
  desmond: { broken: "Caught out: his rubber stamp has swung up on its chain and left a red mark on his own forehead, half-moon glasses slipped to the tip of his nose, moustache bristling in shock." },
  yuki: { broken: "Panicking: the keycaps of the mechanical keyboard are popping off and flying into the air around them, eyes huge and teary, mouth a wobbly line." },
  val: { broken: "Defeated: the brass desk gong in her hands has a crack right across it and the mallet head has snapped off, her big smile frozen and cracking." },
  tavi: { broken: "Busted: the energy drink can in their hand has been crushed and is spraying, one backpack strap snapped, eyes squeezed shut, wincing." },
  omar: { broken: "Tangled: all nine ID badges on his lanyard have knotted into a ball under his chin, the laptop slipping from his arms, tired eyes wide." },
  mateo: { broken: "Shaken: the yellow and blue sticky notes are peeling off his cardigan and fluttering away around him, marker dropped, glasses askew." },
  lena: { broken: "Losing her cool: the camel coat is sliding off her shoulders, and the \"TERM SHEET\" folder spills its pages into the air." },
  kofi: { broken: "Rattled: the spreadsheet on his tablet is filled with red cells, his green knitted tie has flipped over his shoulder, glasses steamed up." },
  chip: { broken: "Deflated: his headset microphone has snapped in half, the big white grin has cracked into a grimace, and the gold watch dangles open from his wrist." },
  priya: { broken: "Overwhelmed: the yellow pencil in her bun has snapped in two and the bun is unravelling, hands up by her face." },
  topher: { broken: "Blown back: his sandy hair blown straight back as if hit by a gust of wind, the small brass gong mallet in his hand snapped in half, mouth open in shock." },
};

export const POSE_SETS = {
  pat: ['happy'],
  observer: ['think', 'shock', 'happy', 'smug'],
  pat_web: ['sweat', 'shock', 'think'],
  pat_app: ['sweat', 'shock', 'think'],
  pat_crm: ['sweat', 'shock', 'think'],
  caller: ['sweat', 'shock', 'think'],
  brad_coat: ['happy', 'smug', 'sweat'],
  brad_navy: ['happy', 'smug', 'sweat'],
  hunter_mm: ['think', 'point', 'sweat', 'happy', 'shock'],
  skyler_mm: ['sweat', 'shock', 'happy', 'think'],
  topher_mm: ['smug', 'happy', 'sweat', 'shock'],
  marge_mm: ['think', 'smug', 'happy'],
  duck_mm: [],
  imogen: ['happy', 'think', 'shock', 'sweat'],
  percival: ['happy', 'shock', 'think', 'smug'],
  hunter13: ['think', 'point', 'sweat'],
  skyler13: ['sweat', 'shock', 'happy'],
  topher13: ['smug', 'happy', 'sweat', 'shock'],
  topher_lodge: ['smug', 'happy', 'sweat', 'shock'],
  hunter_lodge: ['think', 'point', 'sweat', 'happy', 'shock'],
  skyler_lodge: ['sweat', 'think', 'happy', 'shock'],
  marge_lodge: ['think', 'smug', 'happy'],
  priya_pod: ['sweat', 'think', 'happy', 'shock'],
  marge13: ['think', 'smug', 'happy'],
  duck13: [],
};

const BG_STYLE =
  'Background art for a Japanese-style courtroom visual novel game. Painted with clean lines, soft lighting and rich color, matching cel-shaded character sprites. Eye-level view. No people, no characters, no foreground furniture in the bottom third of the image, which is just floor or wall so a desk can be placed in front later. No UI, no border. Any text on signs or screens is in English only.';

/** Camera positions in conference room "Innovation", a startup meeting room run like a courtroom. */
export const SCENES = {
  defense: `${BG_STYLE} The wall behind the defense side of a startup conference room set up like a courtroom: warm wood paneling, a tall cream pillar on the left, a framed poster on the right that reads "DATA > OPINIONS", a potted plant. Warm light.`,
  prosecution: `${BG_STYLE} The wall behind the prosecution side of the same room: darker wood paneling, a motivational poster with a red rocket that reads "THINK BIGGER", a bookshelf with colorful binders, a pillar on the right.`,
  witness: `${BG_STYLE} Behind the witness stand: a frosted glass wall with the word "INNOVATION" in large spaced-out letters, a blurred open-plan startup office visible through the glass, cool daylight.`,
  judge: `${BG_STYLE} Behind the presiding chair: a large wall-mounted screen showing a slide titled "Q3 QBR" with a green line chart shooting upward, wood paneling and two cream pillars either side.`,
  farmcall: 'Background art for a Japanese-style courtroom visual novel game, painted with clean lines, soft lighting and rich color. The view from a laptop webcam set on a farmhouse porch: a sunny alpaca farm with a wooden fence, a red barn, green hills, and several fluffy alpacas, one of them peering curiously toward the camera from the left edge. The middle of the image is open sky and field so a person can be placed in front later. No people, no UI, no border.',
  analyst: `${BG_STYLE} A small glass-walled office that has been converted for an AI assistant: a tall server rack glowing with cyan lights, a wall of monitors showing confident-looking charts, a big sign reading "AI ANALYST", cables everywhere, and a tiny framed poster reading "CONFIDENCE > ACCURACY".`,
  overview: 'Background art for a Japanese-style courtroom visual novel game, painted with clean lines and rich color. A wide establishing shot of a modern startup glass conference room arranged like a courtroom: a raised presiding bench at the back under a big screen reading "QBR TRIBUNAL", a defense desk on the left, a prosecution desk on the right, a lectern in the middle, rows of office chairs for an audience. No people.',
  bullpen: `${BG_STYLE} A scrappy 2014 startup open office: mismatched desks, a standing desk made of stacked cardboard boxes, a foosball table, a brass gong on a stand, and a wall-mounted TV showing only the number "1,204,881" in large digits with a green up arrow and the small word "USERS". Exposed brick, string lights, a banner with a cartoon casserole dish.`,
  closet: `${BG_STYLE} A cramped server closet in a small 2014 startup: a single beige tower server under a folding desk with a sticky note on it, tangled network cables, a blinking router, a CRT-era monitor showing a terminal, a small yellow rubber duck on top of the monitor.`,
  glassoffice: `${BG_STYLE} A glass-walled founder's office in a 2014 startup: a neon sign shaped like an arrow pointing up and to the right, a hockey stick mounted on the wall like a trophy, a vision board, a messy desk with an open laptop, motivational posters with no text.`,
  kitchen: `${BG_STYLE} A small 2014 office kitchen: a fridge covered in labelled food containers, a counter with potluck dishes under foil, and a shelf with an open cardboard box of plain white novelty mugs.`,
  lodge: `${BG_STYLE} The great room of a rustic lake lodge in winter: log walls, a stone fireplace in the centre with a fire lit and a small router with a green light on the mantel, a cork noticeboard on the wall at the left with one sheet pinned to it, a mounted wooden moose head above the fireplace, a bright red kayak leaning upright against the wall at the far right, snow at the windows.`,
  lodgekitchen: `${BG_STYLE} The kitchen of a rustic lake lodge: a big old refrigerator at the left with one handwritten sheet held on by a magnet, a long steel counter in the centre with a row of clean casserole dishes drying on it, a large coffee urn at the far right, pine cupboards, a frosted window.`,
  dock: `${BG_STYLE} A wooden dock on a frozen lake in January, seen from the shore: snow on the planks, a bench in the centre of the dock with an open laptop on it, a hand-painted sign on a post at the right that reads "DUCK RACE CANCELLED", pine trees and a pale winter sky, the whole lake white with ice.`,
  // Season title cards (`bg/card_<season>`): key art shown when a season's first case starts. Objects, no people, no words.
  card_A: `${BG_STYLE} Key art. A startup glass conference room at night, empty, lit by one dramatic spotlight from above that falls on a single white coffee mug in the middle of a long table. Chairs pushed back as if everyone just left in a hurry. Dramatic, a little funny. No people, no text.`,
  card_AI: `${BG_STYLE} Key art. A small white charging dock on a desk, glowing cyan, surrounded by floating cyan sparkles and a halo of tiny glowing chat bubbles with no words in them. Behind it, a wall of monitors showing confident upward charts. Dramatic, a little funny. No people, no robot, no text.`,
  card_B: `${BG_STYLE} Key art. A dark boardroom table stacked with towers of black binders bristling with coloured tabs, a single crisp folder in the middle under a lamp, and a tall window behind showing a city at dusk. Dramatic and tense. No people, no text.`,
  card_X: `${BG_STYLE} Key art. A scrappy 2013 startup kitchen counter crowded with home-made casserole dishes under foil, a small yellow rubber duck sitting among them, and fairy lights strung overhead. Warm and nostalgic. No people, no text, no gong, no neon sign, no mugs.`,
  // Ashgrove House, a rented country house, July 2013 (Pre-Seed Case -3). The pins sit on the props named here.
  manor: `${BG_STYLE} The drawing room of a rented Victorian country house, set for a murder mystery party on a summer evening: deep red damask wallpaper, candles. In the centre, a carved stone fireplace with an unlit grate and, above it, an oil portrait of a stern gentleman with a grey moustache in a gilt frame. At the right, a 2013 flat-screen TV on a black stand showing five plain orange horizontal bars on a dark blue screen and no words. At the left, a burgundy velvet chaise longue, with a small side table beside it holding a smartphone. On the left end of the mantelpiece, a small yellow rubber duck in a tiny black top hat. At the far left, a tall wooden grandfather clock whose hands show a quarter past eight. No gong, no neon sign, no mugs.`,
  library: `${BG_STYLE} The library of the same Victorian country house: floor-to-ceiling dark wood bookshelves of leather books, a rolling ladder. In the centre, a writing desk with an open modern laptop on it, its screen glowing. At the right, a wooden lectern with a thick cream envelope on it sealed with a red wax seal. At the left, an antique globe on a stand. Warm lamplight.`,
  manorkitchen: `${BG_STYLE} The big old kitchen of the same Victorian country house: at the left, a pantry door standing ajar with rows of shining polished silver forks visible on a shelf inside. In the centre, a black cast-iron range with a silver gravy boat on top. At the right, a wooden dessert trolley with a large trifle in a glass bowl. Copper pans hanging, flagstone floor, a scrubbed pine table edge.`,
  finance: `${BG_STYLE} A finance team's corner of a startup office late at night, lit by one green banker's lamp. On the wall at the far left, a laminated sheet headed "CLOSING CHECKLIST" whose lines are plain ruled strokes with tick boxes, not letters or words, with a small white coffee mug sealed flat inside the laminate. Left of centre, a wooden desk with a large old-fashioned adding machine and a long curl of paper tape running off it. On the wall right of centre, one sheet of paper pinned up, headed "RATES", with a single large line that reads "EUR 1.08" and nothing else written on it. At the far right, a tall grey filing cabinet with three drawers. A dark window, neat stacks of paper.`,
  dataroom: `${BG_STYLE} A windowless investor "data room" used for due diligence: floor-to-ceiling shelves of identical labelled binders, a long dark table, banker's boxes stacked in the corners, a wall-mounted screen showing a folder tree, a small sign reading "DATA ROOM", cool overhead lighting. Orderly, serious, slightly intimidating.`,
  // ---- Added rooms. Seats in another room are named <set>_<seat> (see ROOM_WHOLE in src/ui/scenes.ts).
  zoom: `${BG_STYLE} The view from a venture capitalist's laptop webcam in an expensive home office: floating shelves of clear acrylic deal trophies, an unused exercise bike with a fleece vest draped over it, a framed term sheet, and a large window with a red suspension bridge half hidden in fog. The middle of the image is open wall so a person can sit in front of it. Late-afternoon light. Slightly too tidy.`,
  party: `${BG_STYLE} A startup conference room after hours, set up for a closing party: a paper banner reading "ROUND CLOSED", string lights, a sheet cake on a side table with one corner slice missing, paper cups, a brass gong on a stand, and a frosted glass wall behind with the word "INNOVATION" in large spaced-out letters. Warm evening light.`,
  // Series AI: the same conference room "Innovation", redressed after the AI round (set `airoom`, Series AI Cases I, II and IV).
  airoom_defense: `${BG_STYLE} The wall behind the defense side of a startup conference room set up like a courtroom: warm wood paneling, a tall cream pillar on the left, a framed poster on the right that reads "DATA > OPINIONS", a potted plant. Newly redecorated for the company's AI era: a thin cyan LED strip along the top of the paneling, and a small sleek white robot-shaped charging dock on a shelf.`,
  airoom_prosecution: `${BG_STYLE} The wall behind the prosecution side of the same startup conference room: darker wood paneling, a bookshelf with colorful binders, a pillar on the right. The old rocket poster has been replaced by a glossy new poster of a friendly round-headed white robot with a smiling screen face, reading "AI-FIRST", with big bright cyan blue four-pointed sparkle stars around the letters. A thin cyan LED strip along the top of the paneling.`,
  airoom_witness: `${BG_STYLE} Behind the witness stand: a frosted glass wall with the word "INNOVATION" in large spaced-out letters, a blurred open-plan startup office visible through the glass, cool daylight. A hand-written paper sign is taped to the glass just above the letters, reading "NOW WITH AI" and surrounded by hand-drawn sparkle stars, the four-pointed twinkle kind used as the AI icon, in bright cyan blue marker (#3bc9db, the same cyan as the robot's screen face). A few shiny cyan sparkle stickers are stuck around it too. A thin cyan LED strip runs along the top of the glass.`,
  airoom_judge: `${BG_STYLE} Behind the presiding chair: a large wall-mounted screen showing a friendly round robot face with a smiling cyan screen and the words "ASK HUNCH" between two bright cyan blue four-pointed sparkle stars, wood paneling and two cream pillars either side. A small white suggestion box on a stand to one side reads "HUNCH SUGGESTIONS". Thin cyan LED strips.`,
  airoom_overview: 'Background art for a Japanese-style courtroom visual novel game, painted with clean lines and rich color. A wide establishing shot of a modern startup glass conference room arranged like a courtroom, freshly redecorated for the AI era: a raised presiding bench at the back under a big screen showing a friendly smiling robot face and the words "QBR TRIBUNAL", thin cyan LED strips along the walls, a defense desk on the left, a prosecution desk on the right, a lectern in the middle, rows of office chairs for an audience. No people.',
  // Series AI Case III: moving day in the same room (set `moving`). "Half the chairs are already bubble-wrapped."
  moving_defense: `${BG_STYLE} The wall behind the defense side of a startup conference room set up like a courtroom, on moving day: warm wood paneling, a tall cream pillar on the left, the "DATA > OPINIONS" poster taken down and leaning against the wall, stacked brown moving boxes, a roll of bubble wrap and a tape gun. A thin cyan LED strip along the top of the paneling.`,
  moving_prosecution: `${BG_STYLE} The wall behind the prosecution side of the same startup conference room, on moving day: darker wood paneling, the bookshelf half empty with binders packed into an open moving box, an office chair wrapped entirely in bubble wrap, the robot "AI-FIRST" poster still on the wall. A pillar on the right.`,
  moving_witness: `${BG_STYLE} Behind the witness stand, on moving day: a frosted glass wall with the word "INNOVATION" in large spaced-out letters and a paper sign above them reading "NOW WITH AI" ringed with hand-drawn bright cyan blue sparkle stars (one corner of the sign has come untaped and curls over), a blurred open-plan office beyond with stacked moving boxes. In front of the glass, a moving box marked "FRAGILE: DATA" in marker and two office chairs wrapped in bubble wrap.`,
  moving_judge: `${BG_STYLE} Behind the presiding chair, on moving day: the big wall-mounted screen is switched off with a "MOVING DAY" sticky note on it, wood paneling and two cream pillars either side, a tall stack of moving boxes, a dolly, and a potted plant wrapped in bubble wrap.`,
  moving_overview: 'Background art for a Japanese-style courtroom visual novel game, painted with clean lines and rich color. A wide establishing shot of a modern startup glass conference room arranged like a courtroom, on moving day: the raised presiding bench at the back under a switched-off big screen, a defense desk on the left and a prosecution desk on the right, a lectern in the middle, and half of the audience chairs wrapped in bubble wrap among stacks of brown moving boxes. Through the glass wall, a big teal and white rental moving truck in the parking lot. No people.',
  // Series A Case 5 (set `billboard`) and Case 6 (set `blimp`): the witness view, with something outside the glass.
  billboard_witness: `${BG_STYLE} Behind the witness stand: a frosted glass wall with the word "INNOVATION" in large spaced-out letters, and through the clear upper part of the glass, across the street, a tall roadside billboard showing a giant green number "94" and a smiling cartoon thumbs-up. Cool daylight.`,
  blimp_witness: `${BG_STYLE} Behind the witness stand: a frosted glass wall with the word "INNOVATION" in large spaced-out letters, and through the clear upper part of the glass, a bright blue sky with a big white advertising blimp drifting past, close enough to fill most of the width of the clear glass. Its side carries a banner in large bold red capital letters, clearly readable: "TRY BEFORE YOU SIGH". Cool daylight.`,
  // Behind the All-Hands deck at the end of New Game+.
  allhands: `${BG_STYLE} A startup all-hands meeting room seen from the back row: rows of mismatched office chairs facing a large blank projector screen glowing white at the front, a small stage with a lectern, a sad bunch of company balloons tied to a chair, a pastry table with only one croissant left, and a banner reading "FY27 ALL-HANDS". Dim room light, the screen bright.`,
  dataroom_judge: `${BG_STYLE} The head of a windowless investor data room: a wall-mounted screen showing a folder tree titled "DILIGENCE", flanked by floor-to-ceiling shelves of identical labelled binders. A bright, evenly lit office with white walls, pale grey carpet and white ceiling light panels, the same room as a well-lit records office. No chair, no desk, no bench and no platform anywhere in the picture.`,
  dataroom_prosecution: `${BG_STYLE} The wall behind the investors' side of a windowless investor data room: banker's boxes stacked shoulder-high with numbered labels, a rolling cart of binders, and a whiteboard headed "REQUESTS" with a long numbered list, most of it ticked off. Floor-to-ceiling shelves of identical binders. Cool overhead lighting.`,
  dataroom_witness: `${BG_STYLE} Behind the witness seat in a windowless investor data room: a frosted glass door with "DATA ROOM" in reversed letters, a coffee machine on a side table with a label that reads "TAB 0", a wall clock, shelves of identical binders, and a dim corridor through the glass. Cool overhead lighting.`,
  dataroom_defense: `${BG_STYLE} The wall behind the company's side of a windowless investor data room: one shelf of mismatched, colorful company binders among shelves of identical grey ones, a framed poster reading "DATA > OPINIONS" leaning against the wall, not yet hung, and a potted plant. Slightly warmer light than the rest of the room.`,
  potluckr_judge: `${BG_STYLE} The front of a scrappy 2014 startup's all-hands area: exposed brick, string lights, and a brass gong on a stand on the right. On the left third of the wall, well away from the centre, a wall-mounted TV showing only the number "1,204,881" in large digits with a green up arrow and the small word "USERS". The centre of the wall is plain brick.`,
  potluckr_prosecution: `${BG_STYLE} The founder's side of a scrappy 2014 startup office with exposed brick: a glass-walled corner office with a neon sign of an upward arrow, a hockey stick mounted on the wall, a vision board, an orange beanbag chair. String lights.`,
  potluckr_witness: `${BG_STYLE} The social corner of a scrappy 2014 startup office with exposed brick: a banner with a cartoon casserole dish, a foosball table, a shelf of board games, a whiteboard that reads "ALL-HANDS 2PM". String lights.`,
  potluckr_defense: `${BG_STYLE} The data corner of a scrappy 2014 startup office with exposed brick: a standing desk made of stacked cardboard boxes pushed against the wall, a monitor with sticky notes around it, a wall calendar for 2014 with a photo of alpacas, a tangle of cables. String lights.`,
  potluckr13_judge: `${BG_STYLE} The front of a scrappy startup's all-hands area in October 2013: exposed brick, string lights, decorated for Halloween with paper bats, small pumpkins and orange streamers. There is no gong and no neon sign anywhere. On the left third of the wall, well away from the centre, a wall-mounted TV showing a large green up arrow and the word "USERS", with no digits. The centre of the wall is plain brick.`,
  potluckr13_prosecution: `${BG_STYLE} The founder's side of a scrappy startup office in October 2013 with exposed brick: a glass-walled corner office, a vision board, an orange beanbag chair, decorated for Halloween with paper bats, small pumpkins and orange streamers. There is no gong and no neon sign anywhere. String lights.`,
  potluckr13_witness: `${BG_STYLE} The social corner of a scrappy startup office in October 2013 with exposed brick: a banner with a cartoon casserole dish, a foosball table, a bowl of candy on a shelf of board games, decorated for Halloween with paper bats, small pumpkins and orange streamers. There is no gong and no neon sign anywhere. String lights.`,
  potluckr13_defense: `${BG_STYLE} The data corner of a scrappy startup office in October 2013 with exposed brick: a standing desk made of stacked cardboard boxes pushed against the wall, a monitor with sticky notes around it, a wall calendar for 2013, decorated for Halloween with paper bats, small pumpkins and orange streamers. There is no gong and no neon sign anywhere. String lights.`,
};

const DESK_STYLE =
  'Front view of a piece of furniture for a Japanese-style courtroom visual novel game, cel-shaded with clean black line art, matching the character sprites. It fills the full width of the image and sits at the bottom edge, taking up only the bottom 40% of the image height. Everything above and around it is flat solid pure magenta (#FF00FF). No shadow on the background, no people.';

/** Desks drawn in front of the sprites, keyed out like the sprites. */
export const DESKS = {
  defense: `${DESK_STYLE} A long wooden defense desk with paneled front. On top: an open laptop showing a bar chart on the right, a white mug labeled "DATA" on the left.`,
  prosecution: `${DESK_STYLE} A long dark wooden prosecution desk with paneled front. On top: a stack of papers on the right and a yellow mug labeled "#1 VP" on the left.`,
  witness: `${DESK_STYLE} A wooden witness lectern, narrower than the image and centered, with a round teal logo with the letter "S" on its front.`,
  analyst: `${DESK_STYLE} A sleek white standing desk with a nameplate that reads "HUNCH, AI ANALYST", a small glowing charging dock, and three full coffee mugs that have clearly never been touched.`,
  judge: `${DESK_STYLE} A tall raised wooden presiding bench spanning the full width with a cream nameplate in the middle that reads "CEO".`,
  dataroom: `${DESK_STYLE} A long dark boardroom table edge stacked with neat piles of binders with numbered tabs, a stamped folder labelled "REQUEST LIST", and a single untouched glass of water.`,
  // One desk for every seat at Potluckr in 2014.
  potluckr_desk: `${DESK_STYLE} A scrappy 2014 startup desk: an old wooden door laid flat across two filing cabinets, dotted with stickers. On top: a plain unbranded laptop with more stickers on the left and no maker's logo on its lid, a takeaway coffee cup, and a tangle of charging cables. Every sticker is a plain invented doodle (a star, a casserole dish, a smiley face, a lightning bolt, a paper plane) with no words, no letters, no logos and no real brand names anywhere.`,
  lodge_desk: `${DESK_STYLE} A long rustic pine picnic table seen from the front, with a red and white checked cloth. On top: a casserole dish with a serving spoon on the left, a stack of paper plates, and a mug of cocoa.`,
  manor_desk: `${DESK_STYLE} The edge of a long dark mahogany dining table under a white linen tablecloth, set for a dinner party. On top: a silver candelabra with three lit candles on the left, folded place cards, crystal glasses, and a silver gravy boat on the right. No mugs.`,
  party_desk: `${DESK_STYLE} A long folding table under a white paper tablecloth, set out for an office party. On top: a row of paper cups on the left, a bowl of crisps, a stack of paper plates, and a few stray pieces of confetti. A strip of string lights is taped along the front edge.`,
};

/** Pictures of evidence, shown in the Evidence Drive. The key is the evidence id. */
const PROP_STYLE =
  'Prop sprite for a Japanese-style courtroom visual novel game. Crisp, clean black line art, flat cel shading, saturated colors. The object is centered and fills the middle of the image. Plain flat solid pure magenta background (#FF00FF) filling the whole image. No shadow on the background, no people, no border.';
export const PROPS = {
  // Each case's deciding piece of evidence. A picture never shows a word or number its evidence text does not.
  release_notes: `${PROP_STYLE} A printed page of software release notes on a clipboard, three bullet points, one of them highlighted in yellow marker. The only legible words are "Release 4.2" at the top.`,
  warehouse_readme: `${PROP_STYLE} A laminated note taped to the side of a grey server rack, handwritten in marker: "ALL TIMESTAMPS IN UTC" with three exclamation marks, and a small sad doodle of a clock.`,
  ab_readout: `${PROP_STYLE} A printed experiment readout with two big bars side by side labelled only "A" and "B", B slightly taller, and a large rubber stamp across the page that reads "SHIP IT". No other numbers.`,
  survey_sendlist: `${PROP_STYLE} A stack of addressed paper envelopes tied with string, with a clipboard list on top where some lines are struck through in red. No legible names or numbers.`,
  popup_settings: `${PROP_STYLE} A laptop screen showing a settings panel with a big red heart button and a toggle switch turned on beside it. A tiny confetti graphic. No legible text except a small heart.`,
  intern_ticket: `${PROP_STYLE} A printed task ticket pinned to a corkboard with "INTERN-1" in bold at the top and a big green tick stamp reading "Done", next to a doodle of a server on fire.`,
  version_history: `${PROP_STYLE} A laptop showing a spreadsheet with a version history side panel open: a list of entries with clock icons, one entry highlighted, and a magnifying glass over one cell. No legible text or numbers.`,
  slop_sql: `${PROP_STYLE} A computer monitor showing glowing code where the only legible word is "vibes" in a large friendly font, surrounded by small sparkles. Everything else is unreadable squiggles.`,
  court_transcript: `${PROP_STYLE} A long curl of stenography paper unspooling from a small stenotype machine, covered in tiny unreadable lines, one line circled in red ink.`,
  tool_log: `${PROP_STYLE} A dark terminal window with a big green checkmark next to the word "ok", and at the very bottom a line of tiny grey text that is too small to read, circled with a magnifying glass.`,
  call_recording: `${PROP_STYLE} A vintage cassette tape and a desk phone with a small display reading "555-0142", a sound waveform floating between them.`,
  slack_thumb: `${PROP_STYLE} A smartphone showing a chat with one large thumbs-up emoji reaction and a bubble with a single question mark beside it. No other legible text.`,
  kickoff_calendar: `${PROP_STYLE} A paper wall calendar page: a plain grid of empty squares, with no month name and no day numbers in the squares. Exactly three small sticky notes on it, no more, in three different squares, each with one customer name handwritten on it: "Brightwell" on the first, "Kestrel" on the second, "Northgate" on the third. Every other square is empty. A puppy sticker in one corner. The only legible words are those three names: no other words, letters or numbers anywhere.`,
  brightwell_invoice: `${PROP_STYLE} A printed invoice on a clipboard with two line items, the second stamped in red with the word "ONE-TIME". No other legible text or numbers.`,
  halden_press: `${PROP_STYLE} A press release printed on letterhead with three small plain logo shapes (no writing on or under them) in a row, merging into one bigger logo, connected by arrows. The only legible words are "PRESS RELEASE". Every other line of writing is unreadable squiggles: no other legible words, letters, names, addresses, dates or numbers anywhere, in any language.`,
  metric_spec: `${PROP_STYLE} A one-page document with a big red rubber stamp across it reading "DO NOT USE", and a yellow pencil lying across the page. The only legible words are "DO NOT USE". Every other line of writing is unreadable squiggles: no other legible words, letters, names, addresses, dates or numbers anywhere, in any language.`,
  nimbus_invoice: `${PROP_STYLE} An invoice with a small cloud logo and no heading, and a luggage-style paper tag tied to the corner that reads "offsite". The only legible word is "offsite". Every other line of writing is unreadable squiggles: no other legible words, letters, names, addresses, dates or numbers anywhere, in any language.`,
  nimbus_commitment: `${PROP_STYLE} A signed order form on a clipboard with a big red stamp reading "100% UPFRONT" and a fountain pen beside it. The only legible words are "100% UPFRONT". Every other line of writing is unreadable squiggles: no other legible words, letters, names, addresses, dates or numbers anywhere, in any language.`,
  export_spec: `${PROP_STYLE} A printed column spec sheet where one column header reading "amount" is circled in red marker with a big question mark beside it. No other legible text or numbers.`,
  investor_update_2012: `${PROP_STYLE} A printed one-page company letter with a giant hand-drawn red upward arrow and the word "BREAKTHROUGH" in capitals across the top, and a coffee ring on the corner. The only legible word is "BREAKTHROUGH". Every other line of writing is unreadable squiggles: no other legible words, letters, names, addresses, dates or numbers anywhere, in any language.`,
  feature_flag: `${PROP_STYLE} A big chunky toggle switch on a control panel, labelled "STAFF ONLY", with a sticky note on it reading "flip at launch" and a cobweb across the switch.`,
  counter_query: `${PROP_STYLE} A CRT computer monitor showing one line of glowing green code in which only "count(*)" is legible, a tiny rubber duck sitting on top of the monitor.`,
  hunch_360: `${PROP_STYLE} A glossy one-page customer profile document glowing with cyan sparkles, a shiny gold seal with a small star on it and no writing on the seal, the photo area blank. No legible words, letters or numbers anywhere: every line of text is unreadable squiggles.`,

  party_kit: `${PROP_STYLE} A boxed murder mystery party game, the lid propped against the box. The lid shows a dark country house under a full moon and the title "DEATH AT ASHGROVE HOUSE" in ornate gold lettering, and a small line underneath reading "A MURDER & MINGLE CO. PARTY". Inside the box: a fan of role cards and a sealed envelope.`,
  sealed_envelope: `${PROP_STYLE} A thick cream envelope sealed with a large red wax seal, lying slightly askew. Handwritten across the front in black ink: "SOLUTION. Open after the final vote." No other writing.`,
  mug: `${PROP_STYLE} A white ceramic coffee mug printed with the words "World's Okayest PM" in plain bold lettering. A small chip on the rim, a faint coffee ring inside. Three-quarter view with the handle on the right. Ordinary, and slightly ominous.`,
  billboard: `${PROP_STYLE} A tall roadside billboard on two steel posts, seen from slightly below. A teal poster with huge white lettering that reads "NPS 94." on the first line and "LOVED BY EVERYONE." on the second, and nothing else written on it. A row of small spotlights along the top edge, switched on.`,
  lanyard: `${PROP_STYLE} A conference badge on a bright orange lanyard, laid flat with the strap in a loose loop. The plastic badge holder has a white card with a bold header that reads "ALL ACCESS" and a small rocket logo. The card is a little creased and the strap is frayed, as if worn for months.`,
  napkin: `${PROP_STYLE} A square white paper napkin, slightly crumpled, with the single word "USER" written large and underlined in blue ballpoint at the top. Below it, three numbered lines drawn as loose wavy scribbles that are not letters or words in any language. A brown coffee ring overlaps the second line.`,
  counter: `${PROP_STYLE} A chunky 2014 flat-screen television on a wall bracket. The screen is dark blue with the word "USERS" at the top, a very large glowing green upward arrow in the middle, and no digits or other numbers anywhere. A small brass gong hangs on a hook beside the television.`,
  // Named after the object (see `Evidence.pic`), so one picture serves it in every case. No numbers: the evidence text has those.
  swag_order: `${PROP_STYLE} A clipboard holding a pink carbon-copy order form with the header "SWAG ORDER" in bold, the lines filled in with loose handwritten scribbles that are not real words. Beside it, an open cardboard shipping box packed with crinkled paper straw and a row of plain white coffee mugs. One mug is half pulled out, and the visible part of it reads "World's Okayest" in bold black letters.`,
  receipt_binder: `${PROP_STYLE} A fat black three-ring binder bursting with paper receipts, held shut with a rubber band, with many colorful tabs sticking out of the side. Tucked under the band on the cover, one receipt has a small drawing of a brass gong on it. Organised, overstuffed, and slightly smug.`,
  petty_cash: `${PROP_STYLE} A green clothbound ledger book lying open, its pages ruled into neat columns of tidy handwritten scribbles that are not real words. Beside it, a small grey metal cash box with the key in the lock, and three bags of wrapped Halloween candy. A pair of reading glasses on a beaded chain rests across the open page.`,
  costume_ballot: `${PROP_STYLE} A shoebox ballot box with a slot cut in the lid and "BEST COSTUME" written on the side in thick black marker. A small heap of folded paper ballot slips lies beside it. One slip is unfolded and shows a tiny pencil drawing of a pointed witch hat. No numbers anywhere.`,
  prize_kayak: `${PROP_STYLE} A bright red plastic sit-on-top kayak lying on its side, with a double-bladed paddle across it, a giant gold gift bow on the bow of the boat, and a white paper gift tag on a string that reads "#1 POWER USER!". A light dusting of snow on the hull. Optimistic, and completely out of season.`,
  ledger_tape: `${PROP_STYLE} A beige desk calculator with a printer, and a long curl of white paper tape spilling out of it and looping across the desk. The tape is printed with rows of tiny marks too small to read, with a neat red tick beside each row. At the end of the tape, the initials "O.R." in red pen.`,
  coupon_hustle: `${PROP_STYLE} A long glossy promotional coupon, slightly crumpled and faded, with a perforated tear-off edge. Big bold lettering reads "HUSTLE100" and below it "100% OFF". A small cartoon microphone icon in one corner. Stamped across it in red ink: "NEVER EXPIRES".`,
  robotaxi_receipt: `${PROP_STYLE} A very long curling paper ride receipt, headed "RIDE RECEIPT", printed with a small map whose route line loops around the same square city block again and again, like a spiral. Beside it, a tiny toy-sized white driverless car with a spinning sensor dome on the roof and nobody inside.`,
  moving_truck: `${PROP_STYLE} A big 26-foot rental moving truck, side view, with a teal and white box body that reads "U-MOVE-IT" in bold letters, its roll-up rear door half open to show it is completely empty inside. A bright yellow "ONE WAY" sticker on the cab door.`,
  sleep_ring: `${PROP_STYLE} A slim matte-black smart ring sitting on its small round charging dock, a green charging light glowing. Leaning behind it, a smartphone whose screen shows a big glowing green circular gauge and the single word "READY", with no numbers anywhere.`,
  call_notebook: `${PROP_STYLE} A well-worn spiral notebook lying open, its pages covered in dense handwritten notes drawn as loose scribbles that are not real words, with small doodles of dog paw prints in the margins and several yellow sticky tabs. A chunky phone headset lies across the top of the page.`,
};
