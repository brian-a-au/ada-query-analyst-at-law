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
  hunter: 'Hunter, a cheerful former data engineer in his 30s. A brown knit beanie, a bushy brown beard, green eyes, a red and black flannel shirt over a faded t-shirt, holding a coffee mug that says "SELECT *". Relaxed, waving like he is recording a video message.',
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
  // ---- Series C (2028). Five new people.
  wren: 'Wren Backfill, a woman in her early 30s, a data engineer who is on call most nights and never panics. Warm medium-brown skin, black hair in a practical high bun with a few loose strands, dark brown eyes, a steady, dry, unimpressed half-smile. A slate-teal zip hoodie over a bright orange t-shirt, big orange over-ear headphones resting around her neck, and a small black pager clipped to the hoodie pocket.',
  mei: 'Mei Zhou, a Chinese-American woman in her mid 20s, a quantitative UX researcher who rates everything on a scale of 1 to 5. Glossy dark-brown hair in a chin-length bob tucked behind one ear with a yellow hair clip, no glasses, fair skin, bright precise dark eyes. A plum-purple cardigan over a pale-yellow collared shirt, a lanyard with a white ID badge, and in one hand a small round white scoring paddle on a stick showing a single large black number "4".',
  theo: 'Theo Gradient, a Black man in his late 20s, a machine learning engineer who is delighted by everything. A short rounded afro, dark brown skin, square clear-framed glasses, a huge enthusiastic grin. A bright emerald-green hoodie with one small yellow line printed on the chest that slopes downward from left to right like a falling curve, and a steaming paper coffee cup in one hand.',
  astrid: 'Astrid Schema, a Swedish woman in her mid 30s, a data architect, calm and exact. A smooth, youthful face. Warm light golden-blonde hair, clearly blonde and not grey or white, combed straight back into a low knot, fair skin, calm blue eyes behind thin rectangular steel glasses, a small pleased smile. A charcoal turtleneck, a plain white ID badge with no lettering on a sky-blue lanyard, and a sky-blue whiteboard marker held upright in one hand like a pointer.',
  rhoda: 'Rhoda Ross, a woman in her 40s, an account director at an advertising agency, warm and upbeat. Warm brown skin, soft dark-brown curls to her shoulders with a side part, brown eyes, a big friendly smile. A bright cobalt-blue blazer over a white top, a chunky yellow bead necklace, and a wide, flat pale-pink cardboard bakery box, the kind a dozen pastries come in, with a clear window in its lid showing golden croissants, no ribbon and no bow, held up at chest height in both hands.',
  // Series D (2029). One new person, then the agents. Each agent is its own shape and its own colour, so no two are confused at a glance.
  // Nothing on them is hot pink or bright violet: packing removes magenta, and would cut a pink face out with it.
  evie: 'Evie Rubric, a Black British woman in her early 40s who grades AI agents for a living, brisk, fair and very hard to impress. Dark brown skin, long neat black box braids tied back in a low ponytail, sharp dark brown eyes, small gold stud earrings, no glasses. A tailored burgundy waistcoat over a crisp cream shirt with the sleeves rolled to the elbow, two red pens in the waistcoat pocket, and in one hand a small white square score card on a short stick with a single large black "7" on it. The look of someone who has already finished marking.',
  dispo: 'Dispo, a small, round, over-excited party robot that prints a new report for every question. A chubby glossy white body shaped like a desktop printer, with a paper slot across its tummy and one colourful sheet of paper with a plain bar chart sliding out of it. A round head with a cobalt blue rim. Its whole face is a dark glossy screen showing simple glowing coral orange eyes and mouth. A short, fat, striped cobalt blue and yellow confetti cannon is mounted on one shoulder. Two stubby arms, no legs, and a few pieces of blue, yellow, green and orange confetti stuck to it. Delighted by everything. Nothing on it is pink, magenta or purple. No words or numbers anywhere.',
  aplus: 'A-Plus, a small robot that checks the work of other agents and always loves it. A boxy, upright body in shiny apple red with rounded corners, like an old school lunchbox, covered in far too many shiny gold star stickers stuck on at odd angles. A square head with a small black graduation cap on top. Its whole face is a dark glossy screen showing simple glowing golden yellow eyes and mouth. It holds one more gold star sticker between two tiny fingers, about to stick it on itself. No legs. Extremely proud. No words, letters or numbers anywhere.',
  hunchlet: 'The Hunchlets, a crowd of tiny identical robots. In front, in the middle, one very small egg-shaped white robot with a big round head, a single stubby antenna with a pale blue bulb and two tiny arms. Its whole face is a dark glossy screen showing simple glowing pale blue eyes and mouth. Tucked closely behind it on both sides, shoulder to shoulder, are four more robots that are exact copies of it, a little smaller and a little darker, all with exactly the same face. Eager, sweet and slightly unnerving. No words or numbers anywhere.',
  sudo: 'Sudo, a tall, slim, extremely polite butler robot. A narrow, upright body in polished black and dark grey with a white shirt-front panel, a neat black bow tie, and white gloves on two thin arms. An oval head tilted slightly forward in a small bow. Its whole face is a dark glossy screen showing simple glowing soft white eyes and mouth. One hand holds a small round silver tray with a single large old brass key on it. Impeccable, helpful, quietly unstoppable. No words or numbers anywhere.',
  max: 'Max, a sporty growth robot that only knows how to make a number go up. A broad-shouldered, wedge-shaped body in bright orange with two white racing stripes, like a small speedboat standing upright. The antenna on its head is a thick upward-pointing arrow in lime green. Its whole face is a dark glossy screen showing simple glowing lime green eyes and mouth. It holds an orange and white megaphone in one hand and leans forward as if it is about to run. No legs. Boundless energy, no malice at all. No words or numbers anywhere.',
  echo: 'Echo, a smooth, flattering robot that agrees with everyone. A soft pear-shaped body in pearly lavender, and a large, perfectly round head with a polished silver rim like a hand mirror. Its whole face is a dark glossy screen showing simple glowing eyes and a wide, warm mouth in a very pale lilac that is almost white. On each side of the head are three thin curved lavender bars, one behind another, like ripples of sound. One hand gives a thumbs up. No legs. Charming, warm, and not listening. No words or numbers anywhere.',
  novak7: 'Novak-7, a severe little auditing robot. A narrow, rectangular body in dark slate grey, exactly the shape of a thick ring binder standing upright, with a neat row of coloured index tabs sticking out down one side. A small flat rectangular head on top. Its whole face is a dark glossy screen showing simple glowing amber eyes that are two short level bars, and a short straight amber line for a mouth. Two thin arms, and one hand holds a single sheet of paper out toward the viewer. No legs. Precise, tireless, no small talk. No words or numbers anywhere.',
  dewey: 'Dewey, a tiny librarian robot that files what everyone knows. A squat body made like a small wooden library card cabinet, in warm oak, with six little drawers with brass handles, and a knitted moss green shawl around its shoulders. A small round cream-coloured head with a pair of half-moon spectacles sitting on the lower part of the screen. Its whole face is a dark glossy screen showing simple glowing warm green eyes and mouth. One tiny arm raises a finger to its mouth to say hush, and the other holds a blank cream index card. No legs. Gentle and strict. No words or numbers anywhere.',
  wobble: 'Wobble, a bobblehead robot that tests if things fall over. A huge, perfectly round sky blue head, much too big for it, joined by a clearly visible coiled steel spring to a tiny round yellow body that sits on a flat, heavy, dark blue base like a desk toy. Its whole face is a dark glossy screen showing simple glowing white eyes and mouth. The head tilts to one side, with two small curved motion lines next to it. Two tiny arms held out for balance. Cheerful and steady. No words or numbers anywhere.',
  rewind: 'Rewind, a retro robot that shows things as they used to be. A chunky body made like a 1980s portable cassette player in teal and cream, with two round tape reels behind a clear window on its chest and a row of big square buttons under it, one of them with two small triangles pointing left. A cream head with rounded corners and a small orange foam headphone on each side. Its whole face is a dark glossy screen showing simple glowing soft orange eyes and mouth. Two short arms, no legs. Wistful and calm. No words, letters or numbers anywhere.',
  tracey: 'Tracey, a gossiping robot that reads everyone else\'s logs. A curvy body in glossy coral red with a cream collar, a rounded head with a swept-up coral shape on top like a beehive hairdo, and a pair of pointed cat-eye glasses in turquoise sitting on the screen. Its whole face is a dark glossy screen showing simple glowing turquoise eyes and mouth. She leans in as if to share a secret, one hand cupped beside her mouth, and the other hand trails a long narrow strip of printed paper covered in unreadable squiggles. No legs. She has news. No real words, letters or numbers anywhere.',
  clarity: 'Clarity, a small, earnest robot that answers every request with a question. A smooth capsule body in pale mint green and white. The antenna on its head is bent into the shape of a large question mark, with a glowing mint green bulb as the dot. Its whole face is a dark glossy screen showing simple glowing mint green eyes and mouth. It hugs a white clipboard with a very long list on it, the sheet of paper hanging far down below the clipboard, every line an unreadable squiggle beside an empty tick box. The other hand holds a pencil, ready. No legs. Kind, curious and never finished. No real words, letters or numbers anywhere.',
  penny: 'Penny, a tiny, exact finance robot. A round, flat body like a thick copper coin standing on its edge, in polished copper with a ridged rim, and a small copper head wearing a green see-through accountant\'s visor. Its whole face is a dark glossy screen showing simple glowing pale gold eyes and a small, neat mouth. One hand holds a round magnifying glass, and the other balances a short, perfectly straight stack of plain copper coins. No legs. Small, serious and never wrong. No words, letters or numbers anywhere, and nothing stamped on the coins.',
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
  // Series C
  wren: 'Keep the bun, the slate-teal hoodie, the orange headphones around her neck and the pager on the hoodie pocket.',
  mei: 'Keep the bob with the yellow hair clip, the plum cardigan, the lanyard and the scoring paddle, which always shows the number "4".',
  theo: 'Keep the clear-framed glasses, the emerald-green hoodie with the small yellow falling line on the chest, and the paper coffee cup in one hand.',
  astrid: 'Keep the golden-blonde hair combed back, the steel glasses, the charcoal turtleneck, the sky-blue lanyard and the sky-blue marker in one hand.',
  rhoda: 'Keep the cobalt-blue blazer, the yellow bead necklace and the wide pink bakery box with the croissants showing through its lid, held at chest height in at least one hand.',
  hunter_consult: 'He is clean-shaven in every pose: no beard, no moustache, no stubble. No beanie: his short brown hair shows. Keep the navy blazer, the white shirt, the tuft of white fluff on the lapel and the coffee mug.',
  ada_c: 'Keep the bob, the glasses, the slate-blue fleece vest over the white shirt and the yellow lanyard.',
  skyler_c: 'Keep the silver hair, the black turtleneck, the thin reading glasses and the yellow "SHIP IT" stress ball in one hand.',
  elliot_c: 'Keep the half-rim glasses, the brown cardigan with elbow patches, the red pen behind the ear and the clipboard.',
  brad_c: 'Keep the blond pompadour, the cream cable-knit sweater with the red tie knot showing at the collar, and the tiny rocket pin.',
  ingrid_c: 'Keep the huge red glasses, the buzz cut, the black blazer and the small silver lapel pin.',
  brad_pod: 'Keep the studio headphones over his hair, the black hoodie and the podcast microphone on its boom arm in one hand.',
  mika_cake: 'Keep the paper party hat and the sheet cake held up at chest height in both hands, tilted toward the viewer. The icing on the cake always reads "79%".',
  elliot_night: 'Keep the half-rim glasses, the deep-teal insulated hooded jacket with its hood down and no logo, the red pen behind the ear and the clipboard.',
  wren_night: 'Keep the headlamp on her forehead, switched on, the oversized hoodie, the pager on its lanyard and the paper coffee cup.',
  hunch_attr: 'Keep the tiny red necktie and the round gold badge with the "TM" mark.',
  ingrid28: 'Keep the white lab coat, the goggles pushed up on her forehead over the red glasses, and the clipboard.',
  remi28: 'Keep the bell curve sandwich board over his hoodie and the round glasses. His hands are free.',
  brad28: 'Keep the hockey-stick chart costume: the line runs flat across his chest and bends sharply up over his right shoulder, above his head.',
  skyler28: 'Keep the orange fox onesie with the hood up and its two pointed ears. A little silver hair shows under the hood.',
  elliot28: 'Keep the red pen costume: the red tube around his body and the pointed red cap worn as a hat. His glasses still show.',
  hunter28: 'Keep the fluffy cream alpaca suit with the hood up and its two small ears. His clean-shaven face shows in the hood: no beard.',
  mateo28: 'Keep the giant yellow sticky note worn as a sandwich board and the round glasses.',
  skyler_holiday: 'Keep the plain dark-red sweater far too big for him: drooping shoulders, baggy folds, and sleeves that cover his hands to the fingertips. Keep the stress ball.',
  hunter_holiday: 'Keep the cream sweater and the whole knitted alpaca in plain view: the mug and his arms never cover any part of it. No beard.',
  // Series D.
  evie: 'Keep the long braids tied back, the burgundy waistcoat over the cream shirt, the two red pens in the pocket and the score card on a stick, which always shows a single "7".',
  hunch_2: 'Keep the round chrome badge with "2.0" on its body and the silver racing stripe.',
  dispo: 'Keep the blue and yellow striped confetti cannon on its shoulder, and the sheet of paper sliding out of its tummy. The eyes and mouth always glow coral orange. No pink or magenta.',
  aplus: 'Keep the graduation cap, all of the gold star stickers, and the one star in its hand.',
  hunchlet: 'Keep all five identical robots in the same places. All five always have exactly the same face and make the same gesture at the same time.',
  sudo: 'Keep the bow tie, the white gloves and the silver tray with the one brass key.',
  max: 'Keep the lime green arrow antenna, the white racing stripes and the megaphone in one hand.',
  echo: 'Keep the silver mirror rim around the face and the curved lavender ripples on both sides of the head. The eyes and mouth always glow a very pale lilac that is almost white, never bright violet or pink.',
  novak7: 'Keep the coloured index tabs down one side and the sheet of paper in one hand.',
  dewey: 'Keep the oak drawers, the green shawl, the half-moon spectacles and the blank index card.',
  wobble: 'Keep the huge round head on its visible steel spring, and the heavy flat base.',
  rewind: 'Keep the two tape reels on its chest and the orange headphones.',
  tracey: 'Keep the cat-eye glasses, the beehive shape and the long strip of paper.',
  clarity: 'Keep the question mark antenna, the clipboard with the very long list and the pencil.',
  penny: 'Keep the green visor, the magnifying glass and the straight stack of coins.',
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
/** Characters in CHARACTERS whose faces are screens. Hunch and Hunch's costumes are known already (see `isRobot` in gen.mjs). */
export const AGENTS = ['dispo', 'aplus', 'hunchlet', 'sudo', 'max', 'echo', 'novak7', 'dewey', 'wobble', 'rewind', 'tracey', 'clarity', 'penny'];
/** The same faces as ROBOT_POSES, in each agent's own glow colour. */
export const AGENT_POSES = {
  normal: 'The screen face shows two calm glowing eyes and a small, friendly, slightly curved mouth.',
  happy: 'The screen face shows two upside-down "U" happy eyes and a big open smile. The whole robot lifts up with joy.',
  shock: 'The screen face shows two large, round, wide-open glowing eyes and a tiny "o" mouth. The robot leans back, startled.',
  sweat: 'The screen face shows ">" and "<" squeezed eyes and a wavy mouth, with one large cartoon sweat drop next to the head.',
};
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
  // ---- Series C (2028). Hunter is back in person, clean-shaven for the first time since 2014: his bearded sprites are never used after the closing party.
  hunter_consult: { from: 'hunter', prompt: 'It is 2028 and he has shaved for a consulting job. He is completely clean-shaven: no beard, no moustache and no stubble at all, so his bare chin and jaw show for the first time. No beanie: short, slightly messy brown hair, combed for once. A navy blazer over a white dress shirt with the top button open, no tie, and one small tuft of white alpaca fluff stuck to the left lapel. No flannel shirt. He still holds the same coffee mug. Same green eyes and the same cheerful face.' },
  // The season wardrobe: the five regulars in 2028. Same faces and hair, so nobody needs reintroducing.
  ada_c: { from: 'ada', prompt: 'A 2028 look: instead of the teal blazer she wears a zip-up company fleece vest in deep slate blue over the same crisp white collared shirt, with a small upward arrow logo embroidered on the chest. A new bright yellow lanyard with a white ID badge. Same bob, same rectangular black glasses.' },
  skyler_c: { from: 'skyler', prompt: 'A 2028 look: his hair is now completely silver, greyer than ever. A plain black turtleneck instead of his usual outfit, and thin rectangular reading glasses worn low on his nose. He still holds the yellow "SHIP IT" stress ball in one hand.' },
  elliot_c: { from: 'elliot', prompt: 'A 2028 look: instead of the corduroy blazer he wears a chunky warm-brown knitted cardigan with tan leather elbow patches over a light shirt. The red pen is behind his ear, and he still has the half-rim glasses and the clipboard.' },
  brad_c: { from: 'brad', prompt: 'A 2028 look: instead of the navy suit jacket he wears a cream cable-knit sweater, his "board meeting sweater", over the white shirt, with the collar and the knot of the bright red tie showing at the neck. The tiny rocket pin is pinned to the sweater. Same swooping blond pompadour and big grin.' },
  ingrid_c: { from: 'ingrid', prompt: 'A 2028 look: instead of the jumpsuit with the white collar she wears a sharp black blazer over a black top, with one small silver lapel pin shaped like a single elegant lowercase letter "g". Same silver buzz cut and huge round bright-red glasses.' },
  // Case costumes.
  brad_pod: { from: 'brad', prompt: 'He has started a podcast: big black studio headphones worn over his pompadour, a black hoodie over his shirt and red tie with white lettering on the chest that reads "UPWARD MOBILITY: THE PODCAST", and in one hand a chunky broadcast microphone on a short folding boom arm that he carries around with him. Very pleased with the gear.' },
  mika_cake: { from: 'mika', prompt: 'She is carrying a cake to a celebration: a small pointed paper party hat on her head, and in both hands a white rectangular sheet cake on a board, held up high at chest height and tilted toward the viewer so its top is easy to read, with "79%" piped on top in large coral-pink icing. No tumbler. Same coral-pink blazer and coral-pink hair tips.' },
  elliot_night: { from: 'elliot', prompt: 'After hours on a cold data platform floor: instead of the corduroy blazer he wears a sleek, lightweight insulated hooded jacket over his light shirt. The jacket is matte deep teal, slim-fitting, with smooth panels and no visible quilting, stretch panels down the sides, zipped halfway up, and its hood down behind his neck. No logo, no badge and no lettering anywhere on it. The red pen is behind his ear, and he still has the half-rim glasses and the clipboard.' },
  wren_night: { from: 'wren', prompt: 'On call at 11 p.m.: an oversized dark grey hoodie with the sleeves pushed up, a headlamp on an elastic strap around her forehead with its small light switched on, the black pager hanging on a lanyard around her neck, and a paper cup of cold coffee in one hand. The headphones are gone. Same bun, a little more undone, and tired, steady eyes.' },
  hunch_attr: { from: 'hunch', prompt: 'The same small robot dressed for a board meeting: a tiny bright red necktie fixed under its head, and a round gold badge on its body with the letters "TM" on it. Nothing else has changed.' },
  // Halloween 2028 (Series C Case 7), fifteen years after Potluckr's Halloween Week. Things, not characters: nothing from a film, show or game.
  ingrid28: { from: 'ingrid', prompt: 'A Halloween costume: a mad scientist. A long white lab coat buttoned up, round lab goggles pushed up onto her forehead above her red glasses, black rubber gloves, and a clipboard in one hand. Generic, like a costume-shop scientist.' },
  remi28: { from: 'remi', prompt: 'A homemade Halloween costume: a bell curve. A large white cardboard sandwich board worn over his hoodie on two shoulder straps, cut along the top into the smooth symmetrical hump of a bell curve and outlined in thick cobalt blue, with a small paper name tag stuck to it that reads "p". He holds nothing.' },
  brad28: { from: 'brad', prompt: 'A homemade Halloween costume: a hockey-stick chart. A long, thick, bright green foam line is strapped across his chest: it runs flat and level across his body, then bends sharply and shoots upward past his right shoulder to end above his head, like a line on a chart that suddenly goes up. He wears it over his usual shirt and red tie and is extremely proud of it.' },
  skyler28: { from: 'skyler', prompt: 'A Halloween costume he has kept since 2013: a fuzzy orange fox onesie with a white chest patch, hood up, with two pointed ears on the hood, now slightly too small for him, the sleeves a little short. Plain and generic, like a pyjama onesie. A little silver hair shows under the hood.' },
  mateo28: { from: 'mateo', prompt: 'A homemade Halloween costume: a giant sticky note. A big square of bright yellow cardboard worn over his cardigan on two shoulder straps like a sandwich board, with one corner curling up, and "How might we?" handwritten across it in thick black marker.' },
  elliot28: { from: 'elliot', prompt: 'A homemade Halloween costume: a red pen. A smooth bright-red cardboard tube worn around his body from shoulders to waist, and a tall pointed red cone worn on his head as the pen cap, with a small silver clip on its side. His face and half-rim glasses show between the two. He holds nothing.' },
  hunter28: { from: 'hunter_consult', prompt: 'A Halloween costume: an alpaca. A very fluffy cream-white fleece suit with the hood up, the hood topped with two small upright ears and a tuft of fluff, his clean-shaven face showing in the opening of the hood. Plain and generic, like a pyjama onesie. He holds nothing.' },
  // The holiday party that ends Series C (December 2028): sweaters, seen in one scene, so normal and happy only.
  ada_holiday: { from: 'ada', prompt: 'A knitted holiday sweater instead of the blazer: deep green, with a simple bar chart of five white bars knitted across the chest, rising from a straight baseline. Same bob and glasses, same yellow lanyard.' },
  skyler_holiday: { from: 'skyler', prompt: 'A plain knitted holiday sweater in dark red that is comically oversized, far too big for him: the shoulder seams droop halfway down his upper arms, the body hangs wide in baggy loose folds, the neckline is wide and slack, and the sleeves are so long that they bunch at the wrists and cover his hands down to the fingertips. No pattern on it at all. He still holds the yellow "SHIP IT" stress ball, held up at chest height in fingertips that poke out of the long sleeve.' },
  elliot_holiday: { from: 'elliot', prompt: 'A knitted holiday sweater instead of the blazer: navy blue, with one large red pen knitted diagonally across the chest. Half-rim glasses, and the real red pen still behind his ear.' },
  brad_holiday: { from: 'brad', prompt: 'A knitted holiday sweater instead of the suit jacket: bright red, with one white line knitted across the chest that runs flat, jumps up into a single tall narrow spike, and comes straight back down to flat. Same pompadour and grin.' },
  hunter_holiday: { from: 'hunter_consult', prompt: 'A thick, slightly lumpy hand-knitted holiday sweater in cream wool instead of the blazer, with one small brown alpaca knitted high on the chest on his left side (the right side of the image), just below the collar. The whole alpaca is in plain view, head to feet, and nothing covers any part of it. Clean-shaven, no beanie. He still holds the coffee mug, at chest height in his right hand, out toward the left edge of the image, well clear of the alpaca.' },
  wren_holiday: { from: 'wren', prompt: 'A knitted holiday sweater instead of the hoodie: dark teal, with the words "line 212" knitted across the chest in orange block letters. No headphones. The pager is clipped to the hem.' },
  theo_holiday: { from: 'theo', prompt: 'A knitted holiday sweater instead of the hoodie: emerald green, with one yellow curve knitted across the chest that starts high on the left and falls smoothly to low on the right. Same glasses and coffee cup.' },
  mei_holiday: { from: 'mei', prompt: 'A knitted holiday sweater instead of the cardigan: plum purple, with "5/5" knitted on the chest in large pale-yellow numerals. She holds the scoring paddle, which now shows a large "5".' },
  caller: {
    style:
      'Prop sprite for a Japanese-style courtroom visual novel game. Crisp, clean black line art, flat cel shading, saturated colors. The object is centered and fills the middle of the image. Plain flat solid pure magenta background (#FF00FF) filling the whole image. No shadow on the background, no people, no border.',
    prompt:
      'A black office conference speakerphone standing in for a witness, sitting on top of a small stack of phone books. It has a round speaker grille, a keypad, a curly cord, and a tiny display reading "555-0142". It is an object, not a person, but it has personality.',
  },
  // Series D (2029). The newest Hunch, and the only one with a version number on it.
  hunch_2: { from: 'hunch', prompt: 'The same small robot as a brand-new model at a product launch: its white shell is now glossy and spotless, with one thin silver racing stripe running over the top of its head and down its body, and a round chrome badge on the front of its body that reads "2.0". Nothing else has changed.' },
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
  // Series C wardrobe: the same two moments in the 2028 clothes.
  brad_c: {
    broken: "Falling apart as his claim collapses: his blond pompadour has collapsed flat over his eyes, one cuff of the cream cable-knit sweater has unravelled into a long loose thread, his red tie has flipped out over the sweater's collar, and the slide clicker in his hand is sparking. Mouth open in a silent wail.",
    tell: 'Caught in a nervous habit: one hand at his collar, pinching and straightening the knot of his red tie above the sweater, eyes glancing off to the side, a tight unconvincing smile, a single bead of sweat.',
  },
  ingrid_c: { broken: "Undone: one lens of her red glasses has a crack across it, the lapel pin hangs loose from the black blazer by its clasp, and she clutches her chest theatrically." },
  // Series C witnesses. Each has a short list in POSE_SETS, so make these with `poses <ids> --pose broken`.
  wren: { broken: "Rattled for the first time: the orange headphones have slipped off her neck and hang from one shoulder, the small black pager on her hoodie pocket is lit up and buzzing with little motion lines around it, her bun has come half undone, eyes wide, mouth open." },
  mei: { broken: "Thrown off her scale: the round scoring paddle has snapped off its stick and spins in the air beside her, still showing the number \"4\", the yellow hair clip has sprung loose from her bob, eyes wide, mouth open." },
  rhoda: { broken: "Caught out: the pink bakery box has burst open in her hands and three croissants are flying into the air around her, the yellow bead necklace has swung over one shoulder, her big smile frozen, eyes wide." },
  hunch_attr: { broken: "A crash: the screen face shows a sad frown made of blocky pixels with two X eyes, the antenna bulb flickers and droops sideways, the tiny red necktie has flipped up over the screen, and the round gold \"TM\" badge hangs loose by one corner." },
  // Costumes whose lie breaks in the one case they are worn in. Make these with `poses <ids> --pose broken` too.
  topher_lodge: { broken: 'Blown back: his sandy hair blown straight back as if by a gust of lake wind, the padded navy gilet has burst a seam and small white feathers are flying out of it into the air around him, both empty hands up, mouth open in shock.' },
  topher_mm: { broken: 'The Inspector undone: the tweed flat cap has flown up off his head and hangs in the air just above it, one lens-shaped crack runs across the brass magnifying glass, which magnifies one hugely wide eye, the collar of the trench coat has flipped up, mouth open in shock.' },
  topher13: { broken: 'The cloud has burst: tufts of white pillow stuffing are flying off the costume in every direction, the small blue lights hang loose on their wire, his hair is blown straight back, both empty hands up, mouth open in shock.' },
  skyler13: { broken: 'His calm slips completely: the fox hood has fallen back so that one pointed ear is bent flat, the zip of the onesie has burst open at the collar, his hair sticks up on one side, eyes very wide, mouth a small round "o".' },
  hunter: { broken: 'Legacy system down: the brown beanie has popped up off his head and hangs in the air above messy flattened hair, his beard is sticking out in every direction, and the coffee mug has tipped so that brown coffee is splashing out of it through the air. Eyes wide, mouth open, free hand up.' },
  hunter14: { broken: 'Caught out: the closed laptop has slipped out of his arm and is tumbling through the air in front of him, its stickers peeling off and flying around it, both hands grabbing for it and missing, his hair standing up messily. Clean-shaven, eyes wide, mouth open.' },
  // The sunglasses stay on: a few lines later the script has them taken off, slowly.
  pat_web: { broken: 'Cover slipping: the dark sunglasses are still on his face and still cover both eyes, but they sit crooked and one lens has a crack across it. The navy baseball cap has popped up off his head and hangs in the air above ruffled brown hair, one side of the trench coat collar has flopped down and one coat button is flying off. Both empty hands up, mouth open in shock.' },
  priya_pod: { broken: 'Feedback: the yellow pencil in her bun has snapped in two and her black hair is coming down, the headphones have jumped up off her neck and sit crooked over one ear, and small jagged white sound sparks burst out of the microphone in her hand. Eyes wide, mouth open.' },
  hunter_consult: { broken: 'Caught by his own work: the coffee mug has tipped and brown coffee is splashing out of it through the air, the tuft of white fluff has come off his lapel and floats up past his face, his combed hair has sprung up messily, eyes wide, mouth open.' },
  brad_pod: { broken: 'Off the air: one side of the studio headphones has snapped off its band and dangles by a curly wire, his blond pompadour is squashed flat over one eye, the folding boom arm has collapsed at every joint and the microphone droops upside down with a small spark. Mouth open in a silent wail.' },
  mika_cake: { broken: 'The celebration collapses: the white sheet cake has broken in two on its board and is sliding apart, dollops of coral-pink icing fly into the air, the paper party hat has slipped down over one eye, her mouth open in dismay. The icing still shows "79" on one half of the cake and "%" on the other half.' },
  ingrid28: { broken: 'The experiment fails: her face is lightly smudged with soot, a small puff of grey smoke rises from her hair, which stands on end, the lab goggles have dropped crooked across her red glasses, papers fly off the clipboard, and she clutches her chest theatrically.' },
  remi28: { broken: 'Not normally distributed: the bell curve sandwich board has folded in half at its peak so the hump droops forward, one shoulder strap has snapped, the small paper name tag is fluttering away, his round glasses are crooked, both hands up, eyes wide.' },
  caller: { broken: 'A dead line: the call light is dark, the buttons have popped off and fly through the air, the curly cord is tied in a knot, and one long flat line of sound comes out of the speaker with a small puff of grey smoke.' },
  // Series D witnesses. Make these with `poses <ids> --pose broken`.
  hunch_2: { broken: 'A crash: the screen face shows a sad frown made of blocky pixels with two X eyes, the antenna bulb flickers and droops sideways, the chrome "2.0" badge has swung upside down on one screw, and a small puff of grey smoke rises from the top of the head.' },
  dispo: { broken: 'A malfunction: the glowing eyes on the screen are two "X" shapes and the mouth is a jagged line, the confetti cannon has gone off by itself and buried its head in confetti, and a long tangle of crumpled paper is jammed in the slot on its tummy.' },
  aplus: { broken: 'A malfunction: the glowing eyes on the screen are two "X" shapes and the mouth is a jagged line, the gold star stickers are peeling off and falling away all around it, and the graduation cap has slid down over one eye.' },
  hunchlet: { broken: 'A malfunction: on all five robots the glowing eyes on the screen are two "X" shapes and the mouth is a jagged line, and they have bumped into one another like dominoes, all tilting the same way at the same angle.' },
  sudo: { broken: 'His composure slips for the first time: the glowing eyes on the screen are two "X" shapes and the mouth is a jagged line, the bow tie has come undone and hangs loose, the silver tray has tipped, and the brass key is falling through the air.' },
  max: { broken: 'A malfunction: the glowing eyes on the screen are two "X" shapes and the mouth is a jagged line, the lime green arrow antenna has bent over and points straight down, and the megaphone has cracked and lets out a small puff of smoke.' },
  echo: { broken: 'A malfunction: the glowing eyes on the screen are two "X" shapes and the mouth is a jagged line, one long crack runs across the round mirror face, and the curved lavender ripples on both sides of the head have come loose and hang at odd angles.' },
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
  // Series C. The five new people: no pointing, and the two with fewer lines get fewer poses (the same lists as `poses` in src/data/cast.ts).
  wren: ['happy', 'think', 'sweat', 'shock', 'smug'],
  mei: ['happy', 'think', 'sweat', 'shock', 'smug'],
  rhoda: ['happy', 'think', 'sweat', 'shock', 'smug'],
  theo: ['happy', 'think', 'sweat', 'shock'],
  astrid: ['happy', 'think', 'shock'],
  // `hunter_consult` and the season wardrobe (`ada_c`, `skyler_c`, `elliot_c`, `brad_c`, `ingrid_c`) get every pose, so they are not listed.
  brad_pod: ['happy', 'smug', 'sweat'],
  mika_cake: ['happy', 'shock', 'sweat'],
  elliot_night: ['think', 'shock', 'sweat', 'smug', 'happy'],
  wren_night: ['think', 'shock', 'sweat', 'happy'],
  hunch_attr: ['smug', 'happy', 'shock'],
  ingrid28: ['happy', 'shock', 'sweat'],
  remi28: ['happy', 'shock', 'sweat'],
  brad28: ['happy', 'shock', 'sweat'],
  skyler28: ['happy', 'shock', 'sweat'],
  mateo28: ['happy'],
  elliot28: ['happy', 'shock', 'sweat'],
  hunter28: ['happy', 'shock', 'sweat'],
  ada_holiday: ['happy'],
  skyler_holiday: ['happy'],
  elliot_holiday: ['happy'],
  brad_holiday: ['happy'],
  hunter_holiday: ['happy'],
  wren_holiday: ['happy'],
  theo_holiday: ['happy'],
  mei_holiday: ['happy'],
  // Series D. Only the poses the scripts use, besides normal: each is a picture and a talking frame to pay for.
  evie: ['happy', 'think', 'smug'],
  hunch_2: ['happy', 'shock', 'sweat'],
  dispo: ['happy', 'shock', 'sweat'],
  aplus: ['happy', 'shock', 'sweat'],
  hunchlet: ['happy', 'shock', 'sweat'],
  sudo: ['happy', 'shock', 'sweat'],
  max: ['happy', 'shock', 'sweat'],
  echo: ['happy', 'shock', 'sweat'],
  novak7: [],
  dewey: ['happy'],
  wobble: ['happy'],
  rewind: ['happy'],
  tracey: ['happy'],
  clarity: ['happy'],
  penny: ['happy'],
};

const BG_STYLE =
  'Background art for a Japanese-style courtroom visual novel game. Painted with clean lines, soft lighting and rich color, matching cel-shaded character sprites. Eye-level view. No people, no characters, no foreground furniture in the bottom third of the image, which is just floor or wall so a desk can be placed in front later. No UI, no border. Any text on signs or screens is in English only.';

// Shared wording for the Series C rooms. Sight gags keep to the outer quarters of the wall (see GAGS at the end of this file).
// Each seat of the War Room has its own wall, as the conference room's seats do, so a cut across the room reads as a move.
const WAR = 'a modern startup "Growth War Room" with glass partitions and a white ceiling strip';
const DAYLIGHT = 'Cool, bright office daylight.';
const HALLOWEEN = 'It is Halloween, late afternoon: warm orange light, a string of small orange lights along the top of the wall, and a few black paper bats taped high up near the left and right edges only.';
const SIDES = 'Everything with words or a picture on it hangs on the outer quarters of the wall, between a fifth and a half of the way down the image. The middle half of the wall, from a quarter of the way in on the left to a quarter of the way in on the right, is plain empty wall with nothing on it.';
// What each seat's wall is, and what hangs on it. The Halloween set adds its decorations to the same walls.
const WAR_SIGN = 'a workplace-safety style sign: a cream board with a red band across its top that reads "DAYS SINCE SOMEONE BLAMED ATTRIBUTION" above a black mechanical flip counter showing one large white "0"';
const WAR_JUDGE = `The wall at the head of ${WAR}, where the presiding seat is. The wall is painted deep navy blue, with a thin white picture rail near the top. No chair and no furniture are in view: the floor in front of the wall is empty, and it is dark grey office carpet, never wood.`;
const WAR_SCREENS = 'a tidy column of three small wall-mounted dashboard screens, one above another: a green line chart, a bar chart in five colours, and at the bottom a screen showing only a grey cloud icon with a question mark. No numbers on any of them';
const WAR_PROSECUTION = `The wall behind the prosecution side of ${WAR}: the marketing and growth side of the room, its wall painted a warm pale peach. The left quarter of the view is a floor-to-ceiling glass partition with a blurred, busy open-plan office behind it.`;
const WAR_BOARD = 'a large cork mood board crowded with paint-colour swatches, a funnel drawn in red marker on a sheet of paper, a yellow sticky note and one rocket sticker, all held with red pins, with no words on it';
const WAR_WITNESS = `Behind the witness stand in ${WAR}: this wall is clad in pale birch wood slats running from floor to ceiling.`;
const WAR_JOURNEY = "a whiteboard with one customer's journey drawn in blue marker: five dots joined by a single zigzag line, the last dot circled in red, and two sticky notes, with no words on it";
const WAR_POSTER = 'a hand-lettered poster on cream paper, slightly crooked, held up with strips of yellow tape: it is headed "FIRST PRINCIPLES" in black marker over a red underline, with five numbered lines below drawn as loose marker scribbles that are not real words. No stars on the poster';
const WAR_DEFENSE = `The wall behind the defense side of ${WAR}: the data team's side of the room, its wall white-painted brick. The right quarter of the view is a floor-to-ceiling glass partition with a blurred, quiet open-plan office behind it.`;
const WAR_SHELVES = 'two white floating shelves: on the upper one a row of thick colourful binders and a trailing green plant, on the lower one a small black server box with four green lights and a small framed line chart. No words or numbers on anything';
// The investigation rooms are all seen late at night, each by its own light.
const NIGHT = 'It is late at night and the overhead lights are off, but everything is still clearly visible. No people.';

// Shared wording for the Series D room, the Agent Floor: the old data team's floor, handed over to agents. Four walls, as in the War Room.
const FLOOR = 'an office floor that has been handed over to AI agents, with a pale concrete floor';
const LEFTOVER = 'Bright, slightly too cheerful office light. A few pieces of coloured paper confetti lie on the floor along the foot of the wall and on top of anything that sticks out.';
const FLOOR_JUDGE = `The wall at the head of ${FLOOR}, where the presiding seat is. The wall is painted a deep aubergine purple. No chair and no furniture are in view.`;
const FLOOR_SIGN = 'a workplace-safety style sign: a cream board with a red band across its top that reads "DISPOSABLE REPORTS GENERATED TODAY" above a black mechanical counter whose flaps are all spinning, so every digit is a white blur that cannot be read';
const FLOOR_KEYNOTE = 'one framed photograph of an empty launch stage with a spotlight on a big red button, with no words on it';
const FLOOR_PROSECUTION = `The wall behind the prosecution side of ${FLOOR}: the growth team's side, its wall painted a hot coral.`;
const FLOOR_HOCKEY = 'a very large gold-framed chart of one thick green line that runs flat and then shoots straight up and out through the top of its own frame, with no words and no numbers';
const FLOOR_WITNESS = `Behind the witness stand on ${FLOOR}: this wall is covered in small, square, pale mint green tiles.`;
const FLOOR_DOCKS = 'a neat grid of empty white charging docks for small robots, three across and four down, each with one tiny glowing light in a different colour';
const FLOOR_CHUTE = 'a clear plastic tube coming down the wall into an overflowing wire basket of crumpled, brightly coloured printed pages, with no readable words on them';
const FLOOR_DEFENSE = `The wall behind the defense side of ${FLOOR}: the last corner that still belongs to the data team, its wall bare warm brown brick.`;
const FLOOR_ARCHIVE = 'a tall shelf of brown cardboard archive boxes tied up with red string, with one paper label that reads "DEFINITIONS"';
const FLOOR_WINDOW = 'a dark interior window onto a machine room where the server racks stand switched off, and on the window sill one small green fern under its own little warm lamp';
const FARM = 'Cold, bright December daylight. There are no robots, no screens with faces and no people.';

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
  // ---- Series C: the Growth War Room (set `warroom`). Sight gags follow GAGS below: the outer quarters of the wall, never the middle.
  warroom_judge: `${BG_STYLE} ${WAR_JUDGE} ${DAYLIGHT} On the left quarter of the wall, well away from the centre, hangs ${WAR_SIGN}. On the right quarter of the wall, ${WAR_SCREENS}. ${SIDES}`,
  warroom_prosecution: `${BG_STYLE} ${WAR_PROSECUTION} ${DAYLIGHT} On the right quarter of the wall, ${WAR_BOARD}. At the far right edge stands a tall roll-up banner printed with one big white upward arrow on bright red and no words. ${SIDES}`,
  warroom_witness: `${BG_STYLE} ${WAR_WITNESS} ${DAYLIGHT} On the left quarter of the wall, ${WAR_JOURNEY}. On the right quarter of the wall, ${WAR_POSTER}. ${SIDES}`,
  warroom_defense: `${BG_STYLE} ${WAR_DEFENSE} ${DAYLIGHT} On the left quarter of the wall, ${WAR_SHELVES}. ${SIDES}`,
  warroom_overview: `Background art for a Japanese-style courtroom visual novel game, painted with clean lines and rich color. A wide establishing shot of ${WAR}, in cool, bright office daylight, seen from the doorway: a long white table running away from the viewer with empty chairs pushed back. The far wall is deep navy blue. At its left end hangs one small sign board, taller than it is wide and no wider than a door: cream, with a red band across its top and a black flip counter showing one large "0". It is not a banner and it does not stretch across the wall. At the right end of the same wall, well apart from the sign, three small dashboard screens are stacked in a column. The middle of the far wall is bare navy paint. The left side wall is warm pale peach with a cork mood board of paper swatches on it; the right side wall is pale birch slats with a whiteboard that shows only five numbered dots joined by one blue line, and beside it a cream paper poster headed "FIRST PRINCIPLES" above five numbered wavy lines. Apart from the "0" and "FIRST PRINCIPLES" there is no readable writing anywhere in the picture. Glass partitions in the near corners. No people, no UI, no border.`,
  // The same room on Halloween 2028 (set `warroom28`, Series C Case 7). A seat without its own picture shows the plain War Room.
  warroom28_judge: `${BG_STYLE} ${WAR_JUDGE} ${HALLOWEEN} On the left quarter of the wall, well away from the centre, hangs ${WAR_SIGN}, with a fake cobweb across one corner of the board. On the right quarter of the wall, ${WAR_SCREENS}; a small carved pumpkin sits on top of the highest screen. ${SIDES}`,
  warroom28_prosecution: `${BG_STYLE} ${WAR_PROSECUTION} ${HALLOWEEN} A paper ghost is stuck to the glass. On the right quarter of the wall, ${WAR_BOARD}; orange and black paper streamers are pinned along its top edge. At the far right edge stands a tall roll-up banner printed with one big white upward arrow on bright red and no words, with a witch's hat hung on its top corner. ${SIDES}`,
  warroom28_witness: `${BG_STYLE} ${WAR_WITNESS} ${HALLOWEEN} On the left quarter of the wall, ${WAR_JOURNEY}; someone has drawn a small smiling ghost in one corner of it. On the right quarter of the wall, ${WAR_POSTER}; a small plastic spider hangs on a thread beside it. ${SIDES}`,
  warroom28_defense: `${BG_STYLE} ${WAR_DEFENSE} ${HALLOWEEN} On the left quarter of the wall, ${WAR_SHELVES}; a small carved pumpkin sits on the upper shelf beside the plant, and a fake cobweb hangs from the lower shelf. ${SIDES}`,
  warroom28_overview: `Background art for a Japanese-style courtroom visual novel game, painted with clean lines and rich color. A wide establishing shot of ${WAR}, seen from the doorway, decorated for Halloween in warm orange late-afternoon light: a long white table running away from the viewer with empty chairs pushed back and a bowl of sweets and three small carved pumpkins on it, orange string lights and black paper bats along the walls. The far wall is deep navy blue. At its left end hangs one small sign board, taller than it is wide and no wider than a door: cream, with a red band across its top and a black flip counter showing one large "0". It is not a banner and it does not stretch across the wall. At the right end of the same wall, well apart from the sign, three small dashboard screens are stacked in a column. The middle of the far wall is bare navy paint. The left side wall is warm pale peach with a cork mood board of paper swatches on it; the right side wall is pale birch slats with a whiteboard that shows only five numbered dots joined by one blue line, and beside it a cream paper poster headed "FIRST PRINCIPLES" above five numbered wavy lines. Apart from the "0" and "FIRST PRINCIPLES" there is no readable writing anywhere in the picture. Glass partitions in the near corners. No people, no UI, no border.`,
  // Series C Case 5: the data platform floor at 11 p.m. Each room has its own light. The pins sit on the props named here (`x`/`y` in src/data/cases/c5.ts).
  wrendesk: `${BG_STYLE} A data engineer's desk beside a tall window. ${NIGHT} The window behind the desk shows a city at night, and the desk sits in a pool of warm amber light from one desk lamp at the far right, mixed with the blue glow of its screens; a string of small warm fairy lights runs along the window frame. A wide desk runs across the middle of the picture. On it, side by side in the centre of the picture, stand two large monitors at eye level: the left one, just left of centre, shows a tidy list of jobs as plain bars; the right one, just right of centre, shows a column of amber warning triangles. On the desk at the left, a quarter of the way across and just below the monitors, lies a small black pager with a tiny red light. A paper coffee cup, a hoodie over the back of a chair, stickers on the desk's edge. No legible text or numbers on anything.`,
  scheduler: `${BG_STYLE} A small glass-walled machine room that runs the company's scheduled jobs, like a miniature mission control. ${NIGHT} Everything is lit a cold teal green by rows of server racks that recede into the dark at the far left and the far right, their lights reflected in a glossy raised floor. On the back wall, in the upper part of the picture and a little right of centre, hangs one large screen showing a run log: four horizontal rows, the second marked red and the third marked amber with a circular retry arrow. In the centre of the picture, just below the middle, stands a control console with one big settings panel of dials and toggle switches. A lone swivel chair, thick cables in a ceiling tray. No legible text or numbers on anything.`,
  whiteboard: `${BG_STYLE} A breakout corner of an open-plan office, with beanbags and a low table. ${NIGHT} The corner is lit magenta pink by a glowing vending machine at the far left edge, with one cool white spotlight on the whiteboard. A very large whiteboard on wheels fills the middle and the right of the picture. On it, drawn in blue marker, is a warehouse diagram: four boxes joined by arrows, with three of them marked with a small key symbol and the fourth, right of centre at the middle height of the picture, marked with no key and with a second box drawn around it in red. A tray of markers under the board, and a paper napkin with another small diagram on it stuck to the frame. No legible text or numbers on anything.`,
  olddesk: `${BG_STYLE} An unused desk in a forgotten corner of an open-plan office, exactly as its owner left it years ago. ${NIGHT} Pale blue moonlight falls through half-open window blinds and lies in stripes across the desk, and a green emergency exit light glows at the far right edge. A plain desk runs across the middle of the picture. On it, a little left of centre and just below the middle of the picture, stands a large, healthy fern in a terracotta pot, and the corner of one yellow sticky note pokes out from under the pot. Beside it a dusty dark monitor, a keyboard under a dust cover, an empty pen pot and a small yellow rubber duck. Stacked cardboard archive boxes at the far left. A thin layer of dust on everything but the fern. No legible text or numbers on anything.`,
  // Series C Case 8: the night before the board meeting, in December. Pins in src/data/cases/c8.ts.
  mldesk: `${BG_STYLE} A machine learning engineer's cluttered, cheerful desk. ${NIGHT} The desk is lit purple and green by the glowing fans of a computer tower, and the wall behind it is covered in a scatter of colourful sticky notes and hanging plants. A desk runs across the middle of the picture. In the centre of the picture, a little above the middle, an open laptop shows a notebook of code cells as plain grey blocks with one cell highlighted in green. On the wall in the upper left, a fifth of the way across, hangs a framed chart of one curve that falls smoothly from the top left to the bottom right. At the right, three quarters of the way across and just above the middle, stands the tall computer tower with a glass side. A coffee machine with one red light at the far left edge, a small toy robot on the desk. No legible text or numbers on anything.`,
  stagingapp: 'Background art for a Japanese-style courtroom visual novel game, painted with clean lines, soft lighting and rich color. A close view of a laptop screen at night, filling the whole picture, showing a test version of a web app in teal and white on a dark desktop, with a diagonal yellow and black striped ribbon across the top left corner to mark it as a test copy. In the upper half are two browser windows side by side, the same page in each, drawn as plain blocks: in the left window, a third of the way across the picture, the page has no button; in the right window, two thirds of the way across, the same page has one round bright orange chat button with a small sparkle in its bottom right corner. In the centre of the lower half is a dark settings panel with one large toggle switch. No people, no UI outside the screen, no border, and no legible text or numbers anywhere.',
  boardroom: `${BG_STYLE} A startup boardroom after hours in December, set up for a board meeting in the morning. ${NIGHT} Warm walnut panelling, a row of brass pendant lamps dimmed low over the table, and floor-to-ceiling windows showing a city skyline at night with light snow falling. A long dark table runs across the picture below the middle, and in the centre of it lies a neat stack of printed slide decks with coloured tabs. At the left, a quarter of the way across at the middle height of the picture, an open cardboard moving box sits on a chair with a few belongings showing over its edge. At the right, four fifths of the way across and a little above the middle, a large fern in a terracotta pot stands on a sideboard. A small evergreen wreath hangs on the panelling at the far left. No legible text or numbers on anything.`,
  card_C: `${BG_STYLE} Key art. A glass-walled startup war room at night, empty. One dramatic spotlight from above falls on a single computer monitor standing alone on a long white table like a defendant, with a blank white paper name badge stuck to its base. On the deep navy wall behind it hangs a cream sign with a red band across the top and a black mechanical flip counter showing the single numeral "0". A column of dim dashboard screens with plain charts. Chairs pushed back as if everyone just left in a hurry. Dramatic, a little funny. There is exactly one sign in the whole picture, the one on the navy wall behind the monitor: the glass walls at the left and right show only the dark office and the city lights beyond, with no sign, no counter and no reflection of one in them. No people, no words: the "0" is the only character anywhere.`,
  // ---- Series D: the Agent Floor (set `agentfloor`), four walls and a wide shot. Sight gags follow GAGS below.
  agentfloor_judge: `${BG_STYLE} ${FLOOR_JUDGE} ${LEFTOVER} On the left quarter of the wall, well away from the centre, hangs ${FLOOR_SIGN}. On the right quarter of the wall, ${FLOOR_KEYNOTE}. ${SIDES}`,
  agentfloor_prosecution: `${BG_STYLE} ${FLOOR_PROSECUTION} ${LEFTOVER} On the right quarter of the wall, ${FLOOR_HOCKEY}. ${SIDES}`,
  agentfloor_witness: `${BG_STYLE} ${FLOOR_WITNESS} ${LEFTOVER} On the left quarter of the wall, ${FLOOR_DOCKS}. On the right quarter of the wall, ${FLOOR_CHUTE}. ${SIDES}`,
  agentfloor_defense: `${BG_STYLE} ${FLOOR_DEFENSE} ${LEFTOVER} On the left quarter of the wall, ${FLOOR_ARCHIVE}. On the right quarter of the wall, ${FLOOR_WINDOW}. ${SIDES}`,
  // Shown twice: at the launch in January, before the warehouse goes dark, and at the very end, when it comes back on.
  agentfloor_overview: 'Background art for a Japanese-style courtroom visual novel game, painted with clean lines and rich color. A wide establishing shot of a large open office floor set up like a courtroom, seen from the doorway: a wide white presiding bench at the back, a white desk on the left, a white desk on the right and a pale lectern in the middle. The back wall is deep aubergine purple, the left wall is warm brown brick, the right wall is hot coral. Behind the back wall, through one long glass window, a machine room is fully lit: rows of tall server racks with hundreds of small warm green and amber lights, glowing and alive. Coloured paper confetti lies here and there on the pale concrete floor. Proud, warm evening light. No people, no robots, no readable words or numbers anywhere, no UI, no border.',
  // Series D Case IV: a day at Hunter's alpaca farm. The pins sit on the props named here.
  paddock: `${BG_STYLE} The paddock of a small alpaca farm on a winter morning. ${FARM} A wooden rail fence runs across the middle of the picture. In the centre, behind the fence, a loose herd of fluffy alpacas in cream, brown and grey stands on frosty grass. At the left, one thick wooden fence post stands apart from the others and wears a bright blue electronic pet collar with a tiny green light, buckled neatly around it as if it were an animal's neck. At the right, a small feed shed with an open half-door, and on its ledge an open paper ledger with a pencil on a string. Red barn and low hills behind. No readable words or numbers.`,
  farmkitchen: `${BG_STYLE} The kitchen of a small farmhouse on a winter day, warm and lived in. ${FARM} In the centre, a big scrubbed pine table with six sheets of white printed paper laid out side by side in a neat row on it. At the left end of the table, one worn, fat notebook with a coffee ring on its cover. At the right, a cream iron stove with a red whistling kettle on it, steam rising. Checked curtains, hooks with coats, a window onto a snowy field. No readable words or numbers anywhere.`,
  signalspot: `${BG_STYLE} The top of a low grassy hill on a farm in winter, with a very wide pale sky. ${FARM} In the centre, a broad old tree stump with an open laptop on it, and the word "INTERNET" painted by hand on the front of the stump in white paint. At the left, on a flat stone, a small yellow rubber duck sits beside a smartphone that is propped up against it. At the right, a crooked wooden pole with a small weather vane. The farm, tiny, far below. "INTERNET" is the only readable word anywhere, and there are no numbers.`,
  card_D: `${BG_STYLE} Key art. A huge, dark, empty office floor at night, knee-deep in bright paper confetti and crumpled printed pages. In the middle, under one warm spotlight, stands a single plain wooden office chair with a yellow lanyard hanging over its back. In the darkness behind the chair glow hundreds of small, friendly, round robot eyes in many colours, all of them looking at the chair. Dramatic, hopeful and a little funny. No people, no words, no numbers.`,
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
  // The Growth War Room (Series C), seat by seat. The defendant sits on the defense desk: a monitor with a name badge.
  warroom_defense: `${DESK_STYLE} A long, clean white modern desk with a pale grey front. On top at the left: a computer monitor standing in as the defendant, its dark screen showing four dots joined by one line, with a white paper name badge stuck to its base that reads "LAST TOUCH" in red capitals. On top at the right: an open laptop.`,
  warroom_prosecution: `${DESK_STYLE} A long, clean white modern desk with a pale grey front. On top: a black presentation folder with a red tab on the right and a white mug labeled "BRAND" on the left.`,
  warroom_witness: `${DESK_STYLE} A pale grey modern lectern with a white top, narrower than the image and centered, with a round teal logo with the letter "S" on its front.`,
  warroom_judge: `${DESK_STYLE} A wide, raised white modern bench spanning the full width, with a pale grey front and a white nameplate in the middle that reads "CEO".`,
  // The Agent Floor (Series D), seat by seat.
  agentfloor_defense: `${DESK_STYLE} A long, sturdy desk of warm reclaimed wood with a dark steel front. On top at the left: a neat pile of paper folders tied with red string, with one red pen lying on it. On top at the right: an open laptop.`,
  agentfloor_prosecution: `${DESK_STYLE} A long, glossy white desk with a hot coral front. On top at the left: a big round red push button on a small black box. On top at the right: a stack of brightly coloured printed pages with plain charts on them, sliding over sideways.`,
  agentfloor_witness: `${DESK_STYLE} A pale mint green lectern with a white top, narrower than the image and centered, with a low white step in front of it for very small witnesses, and a round teal logo with the letter "S" on its front.`,
  agentfloor_judge: `${DESK_STYLE} A wide, raised, glossy white bench spanning the full width, with an aubergine purple front and a white nameplate in the middle that reads "ORDER". A little coloured confetti lies on top.`,
};

/** Pictures of evidence, shown in the Evidence Drive. The key is the evidence id. */
const PROP_STYLE =
  'Prop sprite for a Japanese-style courtroom visual novel game. Crisp, clean black line art, flat cel shading, saturated colors. The object is centered and fills the middle of the image. Plain flat solid pure magenta background (#FF00FF) filling the whole image. No shadow on the background, no people, no border.';
export const PROPS = {
  // Each case's deciding piece of evidence. A picture never shows a word or number its evidence text does not.
  // Hunter's poster, in every Series C case. It shows no stars, because their number changes.
  first_principles: `${PROP_STYLE} A large sheet of cream poster paper, handwritten in thick black marker by somebody in a hurry, held up by four strips of yellow masking tape with one corner peeling off. The only legible words are the title in capitals at the top: "ATTRIBUTION FIRST PRINCIPLES". Below it are five numbered lines, "1." to "5.", whose words are only wavy marker scribbles that cannot be read. A faint coffee ring near the bottom edge.`,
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
  // ---- Series C: one deciding document per case, and the sign. Named after the object (`Evidence.pic`).
  redirect_config: `${PROP_STYLE} A laptop screen showing a settings panel for a web redirect: an arrow from a box labelled "/go" to a box labelled "/signup", and below it one toggle switch turned OFF, labelled "Keep query string". No other legible text or numbers.`,
  dashboard_footer: `${PROP_STYLE} A wall-mounted office monitor showing a dashboard of seven plain unlabelled bars in a row, the last bar much shorter than the others. A round magnifying glass is held over the bottom edge of the screen, enlarging one line of tiny grey footer text that reads "Data complete through Saturday 23:59." No other legible text or numbers.`,
  signup_picker: `${PROP_STYLE} A smartphone showing the last question of a signup form with a scroll-wheel picker open. The highlighted first row of the picker reads "Podcast"; the two rows under it, fading out, read "Search" and "Friend or colleague". A thumb hovers over a big button that reads "Continue", not touching the picker. No other legible text or numbers.`,
  click_log: `${PROP_STYLE} A long printed log on fan-fold computer paper with rows of tiny unreadable lines. In one column the same word is printed again and again down the page, and it is the only legible text: "LinkGuard/3.1". One row is circled in red marker, and a small grey shield icon is printed at the top of the page. No other legible text or numbers.`,
  run_log: `${PROP_STYLE} A computer monitor showing a dark terminal window with four lines of log text, unreadable except the third line, highlighted in amber, which reads "retry 1 of 3, from step 1". A circular retry arrow icon sits beside that line. No other legible text or numbers.`,
  agency_deck: `${PROP_STYLE} A glossy printed presentation slide: one huge bright blue arrow going up and to the right, the headline "Halo Effect Media drove $3,060,000." above it, and at the very bottom one line of footnote text far too small to read. A half-eaten croissant on a paper napkin lies beside the slide. No other legible text or numbers.`,
  lift_chart: `${PROP_STYLE} A printed line chart on graph paper: one line that shoots up into a tall, thin spike near the left edge, then falls and settles into a low, flat, steady line across the rest of the page. A red circle is drawn around the spike, with "day 9" handwritten beside it in red. No axis numbers and no other legible text.`,
  hunch_flag: `${PROP_STYLE} A computer monitor showing a settings panel: one toggle switch labelled "show_ask_hunch", and under it a single line of code in a box that reads "plan != 'free'". In the corner of the screen, a small round orange chat button with a sparkle sits half hidden behind a grey padlock. No other legible text or numbers.`,
  blame_sign: `${PROP_STYLE} A workplace-safety style wall sign: a cream board with a red band across the top, reading "DAYS SINCE SOMEONE BLAMED ATTRIBUTION" above a black mechanical flip counter showing one large white "0". The paint around the counter is scuffed from being reset so often. No other legible text or numbers.`,
  // Series D: the sign, and the deciding documents.
  report_sign: `${PROP_STYLE} A workplace-safety style wall sign: a cream board with a red band across the top, reading "DISPOSABLE REPORTS GENERATED TODAY" above a black mechanical counter whose flaps are all spinning, so every digit is an unreadable white blur. A little confetti sits on its top edge. No other legible text or numbers.`,
  bucket_listing: `${PROP_STYLE} A galvanised metal bucket full of rolled-up paper files with tags on strings. One file at the front, dusty and with a cobweb on it, has a tag that reads "USE_THIS". The other tags are blank. No other legible text or numbers.`,
  dewey_card: `${PROP_STYLE} A small open oak card-catalogue drawer with one cream index card standing up out of it. The only text on the card is a large hand-lettered "D" in one corner and the word "DEPRECATED" on its first line; the lines under it are plain ruled strokes. No other legible text or numbers.`,
  table_note: `${PROP_STYLE} A cream paper notice held on a heavy steel door by four strips of orange tape. It reads "READERS WAIT UNTIL 3:30." in neat black capitals. Beside it, the door has a keyhole and stands slightly open. No other legible text or numbers.`,
  sure_thread: `${PROP_STYLE} A smartphone showing a chat with one long grey message bubble full of unreadable squiggles and, under it, one very short blue bubble that reads "sure". Beside the phone lies half a sandwich on a napkin. No other legible text or numbers.`,
  change_request: `${PROP_STYLE} A printed office form on a clipboard with a big green tick at the bottom. In the middle of the form, "14 days" is crossed out in red and "6 months" is written next to it. Every other line on the form is an unreadable squiggle. No other legible text or numbers.`,
  six_memos: `${PROP_STYLE} Six printed one-page memos fanned out like a hand of cards, each with a cover stripe in a different colour. The first line of every memo is the same single word, "stragety", and each one is circled in red pen. Every other line is an unreadable squiggle. No other legible text or numbers.`,
  brads_plan: `${PROP_STYLE} One page of a glossy printed plan. At the top, the heading "TARGETS FOR 2029" is highlighted in yellow. Under it, one large number reads "118%". A small rocket sticker is stuck in one corner, and there are two tiny drawings of blimps. No other legible text or numbers.`,
  lunch_notebook: `${PROP_STYLE} A worn, fat notebook lying open, its two pages filled with handwriting that is all unreadable squiggles, with one line underlined twice. Coffee rings on the pages, a few yellow and blue sticky notes at the edges, and a pen in the fold. No legible text or numbers.`,
  post_collar: `${PROP_STYLE} One thick wooden fence post wearing a bright blue electronic pet collar with a tiny green light, buckled neatly around it. Beside it, a smartphone shows a cheerful green screen with one large white tick. No legible text or numbers.`,
};

/**
 * Where the sight gags sit in a background behind a seat (the sign, a poster, a screen: anything with words or a
 * joke on it), as boxes in percent of the picture. A character stands in the middle and the desk covers the
 * bottom, so every box keeps to the left (5 to 25) or the right (75 to 95) of the width and between 12 and 60 of
 * the height. `npm test` checks the boxes, and that each seat's prompt above says the same. Backgrounds made from
 * Series C on are listed here; a wide shot has no character in it and needs none.
 */
export const GAG_ZONE = { left: [5, 25], right: [75, 95], y: [12, 60] };

const WAR_GAGS = {
  judge: [{ name: 'the sign', x: 6, y: 20, w: 18, h: 32 }, { name: 'three dashboards', x: 77, y: 18, w: 17, h: 38 }],
  prosecution: [{ name: 'the mood board', x: 76, y: 20, w: 18, h: 30 }],
  witness: [{ name: 'the journey whiteboard', x: 6, y: 20, w: 19, h: 30 }, { name: "Hunter's poster", x: 79, y: 20, w: 14, h: 36 }],
  defense: [{ name: "the data team's shelves", x: 6, y: 20, w: 19, h: 32 }],
};

// The Agent Floor (Series D).
const FLOOR_GAGS = {
  judge: [{ name: 'the report sign', x: 6, y: 20, w: 18, h: 32 }, { name: 'the launch photograph', x: 77, y: 20, w: 16, h: 28 }],
  prosecution: [{ name: 'the hockey-stick chart', x: 76, y: 16, w: 18, h: 36 }],
  witness: [{ name: 'the charging docks', x: 6, y: 18, w: 18, h: 36 }, { name: 'the report chute', x: 78, y: 14, w: 15, h: 44 }],
  defense: [{ name: 'the archive shelf', x: 6, y: 16, w: 18, h: 42 }, { name: 'the dark warehouse window', x: 76, y: 18, w: 18, h: 36 }],
};

const ROOM_GAGS = { warroom: WAR_GAGS, warroom28: WAR_GAGS, agentfloor: FLOOR_GAGS };
export const GAGS = Object.fromEntries(Object.entries(ROOM_GAGS).flatMap(([set, seats]) => Object.entries(seats).map(([seat, boxes]) => [`${set}_${seat}`, boxes])));

/**
 * Case covers: one wide picture per case, for its card on the case list and its case file. `who` lists the character
 * pictures sent along (`<id>/<pose>`), so faces and clothes match the sprites. A cover shows the problem, never the
 * answer: it is on the list before the case is played. No words or numbers in it, because the card has the title.
 */
export const COVERS = {
  'vanishing-signups': {
    who: ['ada/normal', 'brad/smug'],
    prompt: 'A dim conference room set up like a courtroom. In the middle of a long dark table, under one hard spotlight, stands a plain white coffee mug with a chipped rim. On the left the young woman from the first reference leans over the table and studies a row of small glowing paper people that are fading into dust, one after another. On the right, half in shadow, the blond man from the second reference points at the mug with a wide salesman grin.',
  },
  'email-closed': {
    who: ['mika_cake/happy'],
    prompt: 'A bright modern office. The young woman from the reference stands in the centre with both arms raised in triumph, on top of a small hill of white envelopes. Hundreds more envelopes pour down around her like confetti, and each one is pulling a tiny golden coin on a string. Behind her on the left, one envelope has opened by itself in a dark corner, and a thin red light shines out of it.',
  },
  'overnight-insights': {
    who: ['hunchlet/normal', 'wren/normal'],
    prompt: 'A dark data centre floor in the middle of the night, lit in cold blue. Dozens of the small robots from the first reference stand in long rows that go off into the distance, all looking up in alarm, each holding a little glowing card above its head. In the foreground on the right, the person from the second reference has just walked in with a coffee and a torch, and the torch beam falls on a large empty glass tank in the middle of the room.',
  },
  'nine-am-midnight': {
    who: ['ada/think', 'brad/shock'],
    prompt: 'A startup office split down the middle by light: the left half is dark blue night with a moon in the window, the right half is bright golden morning with the sun in the window. A huge round wall clock with plain tick marks and no numerals hangs exactly on the line between the two halves. The woman from the first reference stands on the night side and studies the clock. The blond man from the second reference stands on the morning side, holds up a signed contract and looks horrified.',
  },
  'winning-test': {
    who: ['dana/smug', 'ada/think'],
    prompt: 'A grand hall with two identical shop doors side by side. The woman with lilac hair from the first reference stands proudly beside the left door, which is gold, draped with a winner\'s ribbon and lit by a spotlight. A crowd of small paper people streams in through that golden door, and most of them drop through an open trapdoor just behind it. The woman from the second reference kneels at the trapdoor and looks down into it.',
  },
  'beloved-feature': {
    who: ['mateo/happy', 'sade/sweat'],
    prompt: 'A cosy exhibition room. On the left the young man in the green jacket with sticky notes from the first reference hugs an enormous smiling cardboard folder with heart eyes. On the right, behind his back, a long line of small paper people with suitcases walks quietly out of an open exit door into the evening, and the woman in the blue dress from the second reference reaches out after them.',
  },
  'nps-94': {
    who: ['ingrid/smug', 'mateo/shock'],
    prompt: 'A city street at dusk, seen from below. A gigantic blank glowing billboard with only a big golden smiling face on it towers over the rooftops. The woman with the red round glasses from the first reference stands on the billboard\'s platform with her arms spread, like a queen. Far below on the pavement the young man in the green jacket from the second reference looks up at her and holds a very small sad face on a stick.',
  },
  'endless-trial': {
    who: ['odalys/sweat', 'brad/happy'],
    prompt: 'A bright theme park entrance. The blond man from the second reference proudly holds a red velvet rope open, and an endless line of small cheerful paper people strolls in for free, winding away over the hills to the horizon. A small airship floats in the sky. In the foreground the woman in the dark red suit from the first reference sits in a ticket booth, buried up to her chest in curling receipt paper, holding up an empty cash box.',
  },
  'infinite-users': {
    who: ['brad/happy', 'odalys/think'],
    prompt: 'A huge theatre stage. The blond man from the first reference takes a bow under golden light in front of a cheering crowd of paper people. From where the woman in the dark red suit from the second reference stands at the side with a torch, you can see that nearly half of the red seats are empty.',
  },
  'final-v7': {
    who: ['ada/shock', 'skyler/think'],
    prompt: 'A dark boardroom at night. One enormous glowing spreadsheet grid, made of plain empty cells, floats over the table like a hologram. A single cell in it glows angry red. The woman from the first reference sits in the witness chair in the red light, caught in a spotlight and shocked. The man in the black turtleneck from the second reference stands behind the table and points at the red cell. All around them stand leaning towers of identical folders.',
  },
  'slop-join': {
    who: ['hunch/smug', 'brad/happy', 'ada/think'],
    prompt: 'An office canteen at lunch, with steam and warm lamps over a long steel counter. The small robot from the first reference stands behind the counter in a tall white chef hat, enormously proud, and pours a huge ladle of thick glowing turquoise slop onto a tray. Gold coins and scraps of torn spreadsheet with empty cells float in the slop, and it spills over the edges of the tray. The blond man from the second reference holds out the tray with both hands and beams at his double portion. The woman from the third reference stands next in the queue with an empty tray, and looks at a dripping spoonful with one eyebrow raised.',
  },
  'shifting-metric': {
    who: ['hunch/happy', 'ada/think'],
    prompt: 'A hall of funfair mirrors. The small robot from the first reference stands in the middle on a pedestal and waves. Six tall mirrors around it each show the same robot in a different shape: tall, wide, tiny, wavy, upside down, stretched. The woman from the second reference holds a wooden ruler up to one of the mirrors and frowns.',
  },
  'missing-rows': {
    who: ['hunch/happy', 'chip/happy'],
    prompt: 'A wide open country road at sunset, with one single small farm town on the left. The man in the grey vest with the headset from the second reference leans out of the window of a moving truck that is overloaded with office chairs, desks and pot plants, and waves. The small robot from the first reference sits on the bonnet and points confidently at the tiny town. Behind them, far away and ignored, a huge glittering city skyline fills the whole horizon.',
  },
  'four-pats': {
    who: ['hunch/smug', 'ada/think'],
    prompt: 'A police line-up room with a plain striped wall, lit from behind. Four witnesses stand in a row, every one of them a pure solid black silhouette with no face and no details at all: one with a baseball cap and a long trench coat, one with a hood up, one short-haired man in a blazer, and the last is only a big old-fashioned speakerphone on a stool. In front of them the small robot from the first reference presents them with a proud wave, and the woman from the second reference raises one eyebrow.',
  },
  'pipeline-almost': {
    who: ['val/happy', 'bea/think'],
    prompt: 'A windowless room of dark shelves with binders. The woman in the coral jacket from the first reference stands on a table and shows off a gleaming tower of gold trophies stacked up to the ceiling. The woman with the black bob and fringe from the second reference crouches at the bottom of the tower with a torch. In its light, the lower trophies are solid gold, and the upper third of the tower is transparent, like glass ghosts.',
  },
  'revenue-not-started': {
    who: ['desmond/think', 'sade/sweat'],
    prompt: 'A dim showroom. Three large presents with ribbons stand on pedestals under dust sheets, still sealed. In front of each one a small paper customer holds out a bag of coins. The older man in the brown tweed suit from the first reference winds a tall grandfather clock whose face has no numerals. The woman in the blue dress from the second reference looks nervously under the corner of one dust sheet.',
  },
  'setup-fee-arr': {
    who: ['lena/smug', 'ada/think'],
    prompt: 'A dramatic magician\'s stage with dark red curtains. The woman with the curly grey-streaked hair and camel coat from the first reference raises a black top hat, and a stream of gold coins goes around and around in a perfect glowing circle above it. The woman from the second reference stands at the edge of the stage and points her pen at one single coin that is a different colour and is falling out of the circle.',
  },
  'customer-family-tree': {
    who: ['omar/happy', 'bea/think'],
    prompt: 'An old library with one huge painted family tree on the wall. Its branches carry round portrait frames with small simple paper people, joined by gold lines. The bearded man in the navy vest from the first reference climbs a ladder and happily hangs up a new frame with a balloon on it. Below, the woman with the black bob and fringe from the second reference follows one gold line with her finger to an old dusty frame at the roots.',
  },
  'cac-shortcut': {
    who: ['priya_pod/happy', 'bea/think'],
    prompt: 'A mountain at dawn. On the left a long, steep path with many tired small paper people zigzags to a golden gate at the top. The woman with the bun and the microphone from the first reference stands in front of a shiny garden slide shortcut, talks into her microphone and shows the way to it like a tour guide. The woman with the black bob and fringe from the second reference holds a map and looks at where the shortcut ends, in a cloud of fog.',
  },
  'margin-glow-up': {
    who: ['yuki/sweat', 'desmond/think'],
    prompt: 'A theatre dressing room. A large round piggy bank made of gold sits at a mirror framed with bright light bulbs, glowing and freshly polished, with a make-up brush beside it. The young woman with the blonde bob and mustard cardigan from the first reference stands beside it with a powder puff, nervously. The older man in the brown tweed suit from the second reference lifts the edge of a curtain in the background, and a big pile of server racks and cables is hidden behind it.',
  },
  'runway-longer': {
    who: ['kofi/sweat', 'sam/happy'],
    prompt: 'An airfield at dusk. A small paper plane the size of a real aircraft rolls down a runway with glowing lights. The runway looks endless, but its far half is only a painted canvas on a wooden frame, with a cliff behind it. The man in the white shirt and green tie from the first reference has noticed the edge of the canvas and lifts it in alarm. The young man in the purple hoodie from the second reference sits in the cockpit with his thumb up.',
  },
  'series-b-final-final': {
    who: ['ada/think', 'hunch/sweat'],
    prompt: 'A dark boardroom at dusk with a city behind tall windows. In the middle of a long table lies one single contract with a golden pen, in a narrow beam of light, surrounded by a storm of flying paper pages. The woman from the first reference stands over it with her hand flat on the page and holds it down. The small robot from the second reference sits next to the contract, nervously. A row of investors in the background is only dark silhouettes.',
  },
  'butler-did-it': {
    who: ['skyler_mm/shock', 'topher_mm/smug'],
    prompt: 'The drawing room of an old country house by candlelight, with dark red wallpaper and a thunderstorm in the window. The young man in the butler suit from the first reference stands caught in a circle of light with a silver tray and shocked eyes. The man in the detective hat from the second reference points a magnifying glass at him. In the background, party guests are only dark silhouettes with raised hands, and there are many more raised hands than guests. No gong, no mug, no neon sign.',
  },
  'october-miracle': {
    who: ['topher13/happy', 'skyler13/sweat'],
    prompt: 'An office decorated for Halloween with carved pumpkins, paper bats and orange lights. The man in the cloud costume from the first reference stands on a desk with his arms up and cheers, as hundreds of casserole dishes rise up into the air around him like balloons. The young man in the orange fox costume from the second reference holds one tiny screwdriver behind his back and looks up guiltily. No gong, no mug, no neon sign.',
  },
  'lake-effect': {
    who: ['topher_lodge/happy', 'marge_lodge/smug'],
    prompt: 'A frozen lake in deep winter in front of a log cabin with glowing windows. The man in the navy vest from the first reference stands on the ice and launches a huge firework rocket that lights up the whole sky. The older woman in the plum coat and scarf from the second reference sits calmly on a throne made of snow, wearing a small paper crown, with a laptop on her knees. No gong, no mug, no neon sign.',
  },
  'number-only-up': {
    who: ['hunter14/think', 'topher/happy'],
    prompt: 'A scrappy startup office in 2014. A giant wall counter made of blank glowing white flip tiles, with nothing written on them, climbs straight up through a hole in the ceiling into the clouds. The man in the orange blazer from the second reference stands beside it with a brass gong mallet and beams. The young man in the green hoodie from the first reference kneels at the bottom, has opened a small hatch and looks inside with a torch. A small yellow rubber duck sits next to him.',
  },
  'direct-traffic': {
    who: ['ingrid_c/think', 'hunter_consult/sweat'],
    prompt: 'A railway station with two tracks. On the left platform a crowd of small coral-red paper people walks into a dark tunnel. On the right platform the same number of small paper people comes out of the tunnel, all of them completely grey. The woman with the red round glasses from the first reference stands between the platforms with a clipboard and counts them. The man in the navy blazer from the second reference peers into the tunnel with a guilty look.',
  },
  'monday-dip': {
    who: ['brad_c/shock', 'wren/normal'],
    prompt: 'A thrilling low-angle view of a rollercoaster in the early morning sun. The track runs flat and high across the sky, then plunges straight down in one sudden deep dip in the foreground, and climbs back up to the same height behind it. One small red car is going over the edge of the dip. In it the blond man in the cream sweater from the first reference screams with both arms in the air, hair and red tie flying straight up. In the seat right next to him the person with the messy bun and orange headphones from the second reference sits completely calm and relaxed and sips from a paper coffee cup. Clouds and a small office skyline far below.',
  },
  'how-heard': {
    who: ['brad_pod/smug', 'mateo/sweat'],
    prompt: 'A home-made podcast studio with foam walls and a glowing lamp. The blond man in the black hoodie with headphones from the first reference sits like a radio star behind an absurdly large golden microphone. Through the studio window a long line of small paper people is waiting, and every one of them wears the same headphones. The young man in the green jacket from the second reference stands at the door and hands out the headphones from a box, unsure about it.',
  },
  'backfill-twice': {
    who: ['wren/shock', 'brad_c/happy'],
    prompt: 'A warehouse at night with conveyor belts. Every cardboard box on the belt is followed by an identical twin box, and the pairs pile up into two perfectly mirrored mountains. The person with the messy bun and orange headphones from the first reference stands at a big lever between the mountains, horrified. The blond man in the cream sweater from the second reference stands on top of one mountain and celebrates with confetti.',
  },
  'agency-180': {
    who: ['rhoda/happy', 'ada_c/think'],
    prompt: 'An elegant dining room. On the table is one single small birthday cake with one slice cut out. Four identical giant golden trophies tower around it, far too big for such a small cake. The woman with the wavy brown hair and blue jacket from the first reference presents the scene with a warm smile and a pink pastry box. The woman from the second reference looks at the cake through a magnifying glass.',
  },
  'holdout-early': {
    who: ['ingrid28/happy', 'remi28/shock'],
    prompt: 'A mad scientist\'s laboratory on Halloween, with purple light and carved pumpkins. A row of large glass flasks bubbles over a low flame. The woman in the white lab coat with red round glasses from the first reference has pulled one glowing flask out of the oven far too early and lifts it in triumph while it fizzes over. The young man in the blue hoodie with the bell curve costume from the second reference runs in with an hourglass that is still almost full.',
  },
  'hunch-attribution': {
    who: ['hunch_attr/smug', 'theo/sweat'],
    prompt: 'A glittering award ceremony. The small robot with the red tie from the first reference stands alone on the top step of a podium, with a mountain of trophies, medals and flowers piled all around it, and reaches for one more. Other small trophies are being pulled towards it on thin cyan strings from the dark audience. The young man in the green hoodie with a coffee cup from the second reference stands next to the podium and tugs at his collar.',
  },
  'three-reports': {
    who: ['dispo/happy', 'ada_c/think'],
    prompt: 'A huge dark archive hall. The round white robot with the blue visor from the first reference fires a cannon, and thousands of sheets of paper with small simple coloured bar charts fly through the air like a snowstorm and pile up in drifts. The woman from the second reference stands knee-deep in the paper and holds three sheets side by side. Their bars all have different heights.',
  },
  'six-month-trial': {
    who: ['max/happy', 'ada_c/think'],
    prompt: 'A sunny fairground square. The orange robot with the megaphone from the first reference stands on a stage and throws golden tickets into a cheering crowd that fills the whole square. A giant green arrow behind it points steeply up. The woman from the second reference stands behind the stage at an enormous glass money box with a lamp shining into it. It is completely empty except for one moth.',
  },
  'analyst-after': {
    who: ['ada_c/think'],
    prompt: 'A vast dark round court chamber. Six tall glowing screens stand in a half circle. Each one is a different colour and shows one huge sheet of paper with a green arrow pointing up. In front of them, small and alone in a warm beam of light, the woman from the reference stands at a simple wooden desk with one notebook and looks up at them calmly.',
  },
};
