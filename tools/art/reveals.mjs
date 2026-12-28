/**
 * The picture of what really happened, one per case, shown once the case is broken (`{ t: 'picture' }` in the script).
 * It is the case's answer drawn as a joke, so it is never shown before that. `who` lists the character pictures sent
 * along, as for the covers. No words or numbers in a picture, and the bottom fifth stays quiet, because the caption is
 * there.
 */
export const REVEALS = {
  'vanishing-signups': {
    who: ['sam/sweat'],
    prompt: 'The bright front hall of an office building with two entrance doors side by side. In the middle, on a tall stool, sits a boxy old computer monitor with thin little arms and legs and a simple worried cartoon face on its screen. It is the door counter: it holds a silver hand clicker and stares only at the old, dusty wooden door on the left, where just a few small cream paper people holding old phones wander in. Directly behind its back, on the right, a brand-new bright blue door stands wide open and a huge cheerful crowd of small cream paper people streams in, waving at the monitor, which has not noticed any of them. Beside the new door stands the engineer from the reference with a screwdriver in one hand, sweating, as he slowly understands what he did.',
  },
  'nine-am-midnight': {
    who: ['chip/shock'],
    prompt: 'A startup office late in the evening, dark blue, with a crescent moon and city lights in the big windows. On the left the salesman from the reference stands under one small desk lamp, holds up a freshly signed sheet of paper with a red wax seal, and stares in disbelief to the right. There, in the middle of the same dark room, a tall grey server rack with thin little arms, two round lights for eyes and a fluffy bathrobe sits happily at a small breakfast table in its own private pool of golden morning sunshine. It has toast, a boiled egg and orange juice, and it stretches and yawns as if it had just woken up. A small rooster crows on top of the rack. The sunshine stops sharply at the edge of the table, and everything around it is night.',
  },
  'winning-test': {
    who: ['ada/smug', 'dana/smug', 'brad/shock'],
    prompt: 'A bright modern shop floor. In the centre stands one absurdly tall customer in an enormous beige trench coat and a hat. The young woman with the black bob from the first reference has just pulled the coat wide open like a stage curtain. Inside there is no customer at all: two separate crowds of small cream paper people are stacked on top of each other. At the top a few tidy ones sit with laptops, and below them a great many tiny ones are squeezed together, each with a phone. All of them freeze, caught. On the left the woman with lilac hair from the second reference leans on a counter with her arms folded, not surprised at all. On the right the blond man from the third reference drops his papers in shock.',
  },
  'beloved-feature': {
    who: ['mateo/happy', 'sade/smug'],
    prompt: 'A cosy office party room with bunting and warm lamps. On the right the young man in the green jacket from the first reference holds out a big microphone to a few small cream paper people in party hats, who hug large smiling cardboard folders with delight. In the middle the woman in the blue dress from the second reference pulls a heavy curtain wide open with one arm. Behind it, through a huge window, an enormous crowd of small cream paper people with suitcases stands outside in the dark rain, wet through, faces pressed against the glass, all pointing at a big door that is chained shut with a padlock. Nobody at the party has noticed them.',
  },
  'nps-94': {
    who: ['ingrid/smug', 'mateo/shock'],
    prompt: 'A bright flower-covered wedding ceremony outdoors, at the very moment of the vows. The happy couple are two small cream paper people, one in a veil and one in a bow tie, holding hands under an arch of roses with big joyful smiles. The woman with the red round glasses from the first reference has squeezed right between them and holds a big golden microphone under their faces, thrilled. In the background, behind a low fence, a long line of grumpy small cream paper people with folded arms waits to be asked anything at all. The young man in the green jacket from the second reference stands at the fence with a clipboard and points at them, horrified.',
  },
  'endless-trial': {
    who: ['odalys/shock', 'elliot/smug'],
    prompt: 'A plain office corridor. The woman in the dark red suit from the first reference has just pulled open the door of an old forgotten broom cupboard, trailing a long strip of calculator paper, and freezes in shock. Behind the door is an impossibly deep, cosy dormitory full of small cream paper people in pyjamas who clearly have lived there for years for free: triple bunk beds, fairy lights, a hot plate with noodles, washing on a line, posters. Each of them cheerfully holds up the same golden ticket. The man from the second reference leans on the door frame with a red pen and is not surprised.',
  },
  'infinite-users': {
    who: ['tavi/happy', 'brad/shock'],
    prompt: 'A big sunny square in front of a modern office. The blond man from the second reference stands on a small balcony on the left with one arm still raised to greet his fans, and has just realised something terrible. The whole square below is packed to the horizon with a cheering crowd, but every single fan is exactly the same flat cardboard cut-out of one plain smiling figure on a wooden stand. A few in the front row have tipped over and show their brown cardboard backs. On the right the young intern from the first reference stands proudly beside a huge office copying machine that is still spitting out more identical cardboard fans, and gives a cheerful thumbs up.',
  },
  'final-v7': {
    who: ['skyler/shock', 'ada/smug'],
    prompt: 'A dark boardroom at midnight. A giant glowing wall screen shows a grid of plain empty cells. The CEO in the black turtleneck from the first reference stands on tiptoe on a boardroom chair in front of it, in his socks, with a bicycle pump connected by a hose to one single cell, which he has pumped up like a balloon until it bulges out of the screen, bright gold and far bigger than all the others. He is caught in the bright beam of a torch and looks back over his shoulder, mouth open, guilty as can be. In the foreground on the left the young woman from the second reference holds the torch with a small smile.',
  },
  'slop-join': {
    who: ['hunch/smug', 'elliot/think'],
    prompt: 'A pretty suburban street in the morning. The small round robot from the first reference floats along with a postman\'s cap and a bulging mail bag, enormously proud of its work. In front of each house stands one mailbox, and beside each mailbox stands a paper customer, and the customers all look nearly the same: round small cream paper people with a moustache and a bowler hat, some with a slightly bigger moustache. Every single mailbox is stuffed until it bursts with everybody\'s envelopes, and the look-alike customers stare in alarm at armfuls of bills that are not theirs. The man from the second reference stands at the garden fence with a red pen, one hand over his eyes.',
  },
  'shifting-metric': {
    who: ['hunch/happy', 'brad/happy', 'skyler/think'],
    prompt: 'A bright office. On a small table in the middle stands one tiny cactus in a pot, the same as ever. The small round robot from the first reference floats beside it like an eager tailor. It has a dozen different wooden rulers and rubbery tape measures of different lengths fanned out behind its back, and holds one absurdly stretched, wobbly tape measure up against the tiny cactus. On the right the blond man from the second reference claps with joy at the result. On the left the man in the black turtleneck from the third reference bends down, compares the tiny cactus with the enormous tape measure and is puzzled. All rulers have only plain marks and no numerals.',
  },
  'missing-rows': {
    who: ['hunch/happy', 'elliot/smug'],
    prompt: 'Inside a gigantic sports stadium, packed with hundreds of thousands of small cream paper people up to the sky on every side. At the very bottom, on the grass, the small round robot from the first reference floats with a magnifying glass right in front of the first row, where only a handful of small cream paper people in red scarves eat pizza from a box. It studies those few with total confidence and gives a thumbs up, with its back to everybody else. The man from the second reference stands beside it and points up with his red pen at the colossal crowd behind it, one eyebrow raised.',
  },
  'four-pats': {
    who: ['pat/happy', 'hunch/think'],
    prompt: 'A dim room with a plain pale wall. One single ordinary person, the one from the first reference, stands in the middle and waves, a little embarrassed. Four bright spotlights on stands shine at them from four sides, and throw four huge, dramatic, completely different shadows on the wall behind: one with a hat and sunglasses, one bent over a phone, one with an old telephone receiver, one with a briefcase. The small round robot from the second reference floats with its back to the person, looks only at the wall and counts the four shadows on its tiny fingers, with a clipboard.',
  },
  'pipeline-almost': {
    who: ['val/happy', 'bea/think'],
    prompt: 'A festive signing ceremony in a bright meeting room. The woman in the coral jacket from the first reference pops a bottle of sparkling juice and celebrates with confetti at the head of a long table. Along the table stand seven empty chairs. In front of each one lies a contract with a completely blank signature line and an untouched fountain pen, still in its holder. On each empty chair only a yellow thumbs-up balloon floats on a string. The woman with the black bob and fringe from the second reference bends over the nearest contract with a magnifying glass and looks for a signature that is not there.',
  },
  'revenue-not-started': {
    who: ['sade/happy', 'elliot/shock'],
    prompt: 'A quiet street in front of a house at dawn. In the middle a yellow taxi waits at the kerb with its engine running, and nobody is in the driver\'s seat or on the back seat. On its roof a big brass taxi meter, a cheerful little machine with a face and no numerals, spins wildly, spits out a very long curling paper receipt that already covers half the pavement, and catches falling gold coins. Through the lit window of the house you see a paper customer still asleep in bed with a big fluffy dog. The woman in the blue dress from the first reference is only now ringing the doorbell, with a dog biscuit in her hand. The man from the second reference stands at the taxi and holds the endless receipt in horror.',
  },
  'setup-fee-arr': {
    who: ['lena/happy', 'ingrid/smug'],
    prompt: 'A charming little street of twelve identical front doors in a long row that runs through all the seasons, from snow at the near end through blossom and summer sun to autumn leaves. At the first door one small paper customer has just put a single gold coin into a bowl and walks away out of the picture with a suitcase, waving goodbye for good. In front of the next door, the woman with the curly grey-streaked hair and camel coat from the first reference already waits with an empty bowl and a big hopeful smile. In front of all the other doors stands the same empty bowl on a welcome mat. The woman with the red round glasses from the second reference ties a shiny ribbon around the single coin.',
  },
  'customer-family-tree': {
    who: ['chip/happy', 'bea/think'],
    prompt: 'The entrance hall of a friendly company. The young man in the grey vest with the headset from the first reference throws confetti and rolls out a red carpet for a brand-new guest. The guest is three small cream paper people, clearly siblings, who stand close together inside one single enormous knitted jumper with three neck holes, and grin. On the left the woman with the black bob and fringe from the second reference stands at three empty chairs with a farewell bouquet in her hand, looks from the chairs to the jumper, and has understood. Three old suitcases stand beside the jumper.',
  },
  'cac-shortcut': {
    who: ['priya_pod/shock', 'brad/happy'],
    prompt: 'A sunny outdoor restaurant terrace on a city square. At one long table only three small cream paper people sit as real guests, with wallets in their hands. All around them, on every other chair, on the table and on the ground, sit hundreds of cheerful pigeons, each with a tiny napkin around its neck. The blond man from the second reference happily tears one very long restaurant bill into hundreds of tiny strips and hands one strip to every pigeon. The woman with the bun from the first reference sees it and grabs her head with both hands.',
  },
  'margin-glow-up': {
    who: ['desmond/shock', 'yuki/shock'],
    prompt: 'A lively bowling alley at night with neon light. At the front of a lane, among a cheering team of small cream paper people, stands one enormous black server rack tower, three times as tall as everybody, with blinking lights, a tiny party hat on top, big red-and-white bowling shoes at the bottom and a bowling ball in a small mechanical hand. It crushes the bench it is sitting on. The older man in the brown tweed suit from the first reference drops his rubber stamp in shock. The young woman with the blonde bob and mustard cardigan from the second reference stares up at it with both hands on her cheeks.',
  },
  'runway-longer': {
    who: ['kofi/shock', 'lena/shock'],
    prompt: 'The front door of a small bank in the snow, seen from the inside. The man in the white shirt and green tie from the first reference had prepared everything for one small guest: a velvet rope, a tiny chair, and a tiny tray with a single coin. Instead the double doors burst open and an avalanche of dozens of identical walking paper bills with little arms and legs pours in all at once, piled on each other\'s shoulders up to the ceiling, all politely holding out their hands. The woman with the curly grey-streaked hair and camel coat from the second reference hugs a small, nervous piggy bank and leans back from them.',
  },
  'series-b-final-final': {
    who: ['elliot/shock', 'odalys/think'],
    prompt: 'An office tea kitchen. The man from the first reference has just taken a sip from a teacup and pulls a horrified face at how sweet it is. On the counter in front of him two helpful characters stand side by side, each with an empty sugar spoon, each very pleased. The first is a neat little steel coffee-machine robot. The second is a walking sheet of green and white spreadsheet grid with thin arms and legs and a friendly face. Behind them two sugar bowls are open and sugar is spilled in two separate trails that both lead to the same cup. The woman in the dark red suit from the second reference holds up two fingers with a stern look.',
  },
  'butler-did-it': {
    who: ['skyler_mm/shock', 'hunter_mm/think'],
    prompt: 'The candlelit drawing room of an old country house. In the middle, on an antique table, stands an old television with a face on its screen, a detective hat and little arms, and it counts guests with great confidence. Three small cream paper people in evening dress walk across the room from the left side to the right side with a raised hand. On the left, exactly where they stood before, three glowing see-through ghost copies of them are still standing with a raised hand too, and the television is counting the ghosts as well. The young man in the butler suit from the first reference stands by with a silver tray and points at the ghosts. The young man from the second reference watches with a hand on his chin.',
  },
  'october-miracle': {
    who: ['topher13/happy', 'marge13/smug'],
    prompt: 'A moonlit beach on Halloween night with carved pumpkins on the sand and an enormous full moon. The man in the cloud costume from the first reference stands on a rock with his arms wide and one foot on a big glowing orange button, sure that he commands the sea, while a high tide rolls in behind him. In front on the right the older woman from the second reference sits calmly in a folding chair, already in rubber boots, knits, and nods at a wooden post beside her. The post has a row of old water marks from many earlier tides, all at exactly the same height. A small yellow rubber duck floats on the water.',
  },
  'lake-effect': {
    who: ['topher_lodge/happy', 'marge_lodge/smug', 'skyler_lodge/sweat'],
    prompt: 'A log cabin in winter, seen from the side as if one wall were open. In the middle the man in the navy vest from the first reference holds the front door wide open with a red carpet, balloons and a tray of drinks, and welcomes the great crowd of customers. Outside there is only an endless empty snowfield under the moon, and one puzzled deer. Behind him inside the warm cabin sits everyone who really came to the party: only his own colleagues in jumpers at a long table with casserole dishes, the older woman in the plum coat from the second reference serving them and the young man from the third reference among them, all looking at the open door.',
  },
  'number-only-up': {
    who: ['topher/happy', 'hunter14/shock'],
    prompt: 'A scrappy brick startup office in 2014. In the corner a toaster is on fire and grey smoke fills the room under the ceiling. On the ceiling hangs a round white smoke alarm, but instead of ringing, it has two tiny white-gloved hands that applaud, and it shoots cheerful confetti. Below it the man in the orange blazer with the gong mallet from the first reference takes a deep happy bow to the applause. The young man in the green hoodie from the second reference stands on a ladder right under the alarm with its cover in his hand and stares at the clapping hands in horror. A small yellow rubber duck sits on a monitor.',
  },
  'direct-traffic': {
    who: ['ingrid_c/sweat', 'hunter_consult/shock'],
    prompt: 'An airport baggage hall. Suitcases of every colour come in on the left on a long belt, and each one has a big bright paper luggage tag on its handle. In the middle they pass through a short, sleek, very stylish silver tunnel with a pair of snapping scissors built into its entrance. Every suitcase comes out on the right without a tag, and a huge heap of cut-off tags lies on the floor under the tunnel. The clean-shaven man from the second reference stands on the right with a tagless suitcase in his arms and is lost. The woman with the red round glasses from the first reference stands beside her beautiful tunnel and has just noticed the heap. All tags are blank.',
  },
  'monday-dip': {
    who: ['brad_c/sweat', 'wren/smug'],
    prompt: 'A solemn little memorial in a glass-walled office on a grey morning. The blond man from the first reference kneels in a black veil in front of a large empty chair with a wreath, candles and lilies, and dabs his eyes with a handkerchief. A few small cream paper people in black stand beside him with bowed heads. Behind them, through the big window, a bright yellow bus pulls up, completely packed with sunburnt cheerful small cream paper people with beach balls, straw hats and ice creams, who lean out of all the windows and wave. The person with the messy bun and orange headphones from the second reference stands at the window and points at the bus with a thumb.',
  },
  'how-heard': {
    who: ['brad_pod/happy', 'mei/smug'],
    prompt: 'The entrance gate of a busy metro station. A hurrying crowd of small cream paper people streams through a single turnstile, all looking at their phones. A giant golden studio microphone has been bolted to the turnstile exactly at the height of their faces, so every one of them bumps into it by accident on the way through and does not even look up. The blond man in the black hoodie with headphones from the first reference stands behind the gate and spreads his arms, moved to tears by how many people want to talk to his microphone. The woman from the second reference leans on the gate with a stopwatch and is not fooled at all.',
  },
  'email-closed': {
    who: ['mika_cake/shock', 'sade/smug'],
    prompt: 'An office mail room early in the morning. A heavy steel security robot with nine arms, a guard cap and one big scanning eye stands at a sorting table and pokes, stamps and presses every envelope at furious speed, without any feeling. The young woman from the first reference has come to thank her most loyal reader in person, with a big decorated cake in her hands, and freezes. In the background on the right a small cream paper person sits at a desk, calmly eats a sandwich and has a whole pile of envelopes still unopened. The woman in the blue dress from the second reference points at that person with her thumb.',
  },
  'backfill-twice': {
    who: ['wren/shock', 'hunter_consult/shock'],
    prompt: 'A long elegant dining table in a glass-walled room, laid for a banquet. A clockwork butler made of brass, with a big wind-up key in its back and a blank happy face, works its way along the table. The far half of the table has one plate, one glass and one candlestick at each seat. The near half already has a second identical plate on the first, a second glass balanced on the first glass, a second candlestick on the first, wobbling dangerously. The butler carefully sets down the next double. The person with the messy bun and orange headphones from the first reference holds up one single finger in despair. The clean-shaven man from the second reference catches a falling plate.',
  },
  'agency-180': {
    who: ['rhoda/happy', 'ada_c/think'],
    prompt: 'A wooden pier on a calm lake in the morning. Four proud fishermen, small cream paper people in four different bright hats and vests, stand shoulder to shoulder, and all four hold up the very same one small silver fish at the same time, each with one hand on it, each beaming as if they had caught it alone. Beside each of them stands an identical empty bucket. The woman with the wavy brown hair and blue jacket from the first reference takes their picture with a camera, delighted. The young woman from the second reference stands behind her, looks into the four empty buckets and counts.',
  },
  'holdout-early': {
    who: ['ingrid28/happy', 'remi28/sweat'],
    prompt: 'A race track on Halloween evening with paper bats and carved pumpkins along the rail. Six ponies are in the middle of a long race and gallop on along the track. In the foreground the woman in the white lab coat with red round glasses from the first reference has jumped onto the track at the very first bend, and hangs a giant golden winner\'s wreath around the neck of one surprised pony that was in front for a moment. Confetti falls. The other ponies thunder past them. In the background the big grandstand is empty except for the young man in the bell-curve costume from the second reference, who sits all alone with binoculars and a stopwatch and still watches the race.',
  },
  'hunch-attribution': {
    who: ['hunch_attr/smug', 'theo/shock'],
    prompt: 'An elegant restaurant late in the evening. In the middle a table with empty plates, where dinner is clearly over: the small cream paper people who ate there are already in their coats at the door, full and happy, and the paid bill lies on a little tray with coins. Exactly now the small robot with the red tie from the first reference sweeps in under a spotlight with a covered silver dish that nobody ordered, and takes a deep, gracious bow with a medal already pinned to itself. Through the round window of the kitchen door the tired paper cooks who made the dinner stare at it. The young man from the second reference stands beside the robot with a napkin over his arm and is mortified.',
  },
  'three-reports': {
    who: ['dispo/happy', 'elliot_c/shock', 'dewey/happy'],
    prompt: 'An office kitchen. The big shared fridge is open and full of neat, fresh, plain food boxes. The round white robot with the blue visor from the first reference has ignored all of them. It proudly holds up the one box with a big golden bow, a crown and sparkling ribbons. Its lid is open, and what is inside is ancient, green and furry, with little stink clouds and one mushroom. The man from the second reference reaches out to stop it, appalled. Far away at the back of the room the robot from the third reference tidily files one bright red warning triangle deep into a huge wall of filing drawers, very pleased with its order.',
  },
  'overnight-insights': {
    who: ['hunchlet/shock', 'wren/smug'],
    prompt: 'A dark data centre at night. In the middle stands a huge glass tank, as big as a room, that is being filled right now: a thick pipe on the right pours a waterfall of water and hundreds of happy glowing goldfish into it, and the water is already up to a third of the glass. On the left a group of the small robots from the first reference panics. They hold measuring sticks against the low water, wave red flares and run in circles, and none of them looks at the pipe. The person with the messy bun and orange headphones from the second reference leans on the big wheel of the pipe with a mug of coffee, perfectly calm, and points at the falling water.',
  },
  'six-month-trial': {
    who: ['max/happy', 'brad_c/sweat', 'penny/normal'],
    prompt: 'A cheerful supermarket. The orange robot with the megaphone from the first reference stands at the only checkout, where the gate is wide open, and waves an endless happy stream of small cream paper people with overflowing shopping trolleys straight out of the door, with a hug for each of them. Not one of them pays. On the right the small robot from the third reference sits at the cash register with an open, empty drawer and holds up one single coin. The blond man from the second reference had been cheering with a party horn, and it drops from his mouth as he sees the drawer.',
  },
  'analyst-after': {
    who: ['echo/happy', 'brad_c/happy', 'ada_c/smug'],
    prompt: 'A dark round room full of tall mirrors in golden frames. The one small robot from the first reference stands alone in the middle on a little box and nods with a big smile. Six mirrors in a half circle around it each show its reflection, all nodding with exactly the same smile, like an enthusiastic audience. The blond man from the second reference stands before them on the left with his arms raised, thrilled that everybody agrees with him. On the right the young woman from the third reference has stepped behind one of the mirrors, holds its frame and looks around the edge, where there is nobody at all.',
  },
};
