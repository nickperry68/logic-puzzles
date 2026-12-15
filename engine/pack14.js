/* Children's pack 14 (begun 14 Dec 2026): Australia, New Zealand and the Pacific - Australia: cities and coast, Australia:
 * outback and wildlife, New Zealand, Pacific islands, on the move.
 * Same shape as engine/pack13.js. Outlines: project doc claude/children-pack-14-outlines.md.
 * In each group five stories have children in them (visitors, with the usual names) and five are about the place: invented
 * bays, lakes and so on, or grown-ups at work. Nothing real is measured or put in order; no clue may ever depend on knowing a fact.
 * Nothing political: settings from a news check on 14 Dec 2026 are Australia (not Bondi Beach, a year on from the shooting there),
 * New Zealand, and in the Pacific the Cook Islands, Fiji, French Polynesia (Moorea and Bora Bora), Samoa and Tonga. No
 * kangaroos, wallabies or koalas (Nick, 14 Dec), apart from the koala sanctuary.
 * Left out: Papua New Guinea, Bougainville,
 * West Papua, New Caledonia, Vanuatu, the Solomon Islands and every disputed area.
 * No Aboriginal, Torres Strait Islander, Maori or Pacific Islander culture (no Uluru, no hangi, haka, marae, dreamtime stories,
 * tattoo or carving traditions); no churches, religious buildings or festivals. Nothing frightening: no crocodiles, sharks,
 * snakes, spiders, box jellyfish, stingrays or cassowaries. No performing animals or animal rides. No brands, theme parks,
 * characters or film sets.
 * A story about things brings its own invented names (ownNames). Those stories give every list and the ordering a subj so a clue
 * never says "the bay who".
 * An item is 'Grid name = how it reads in a clue' (left out: the grid name in lower case).
 * Wording: in one story the ordering and every list start with a different verb; no list sentence has "the", "it" or "them" before
 * the item; in an ordering sentence the number comes straight after a one-word verb; counts never start at 1. No n-tilde, no accents.
 * Improved 15 Dec 2026 (claude/childrens-stories-checkup.md): plain colours and everyday snacks replaced, 19 orderings changed. List ids, titles
 * and codes are unchanged, so an old case number opens the same answer pattern in new words.
 * Case codes from this pack mix a letter and a digit (digits 2 to 9; never I, L, O or U).
 */
// a named function, like the engine and themes, so index.html can hand the same code to its background worker
function LPPack14Factory(root) {
  'use strict';
  const WORDS = ['zero', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight'];
  const Cap = s => s.charAt(0).toUpperCase() + s.slice(1);
  const s_ = d => d > 1 ? 's' : '';
  const ORD = v => v + (v % 100 >= 11 && v % 100 <= 13 ? 'th' : ['th', 'st', 'nd', 'rd'][v % 10] || 'th');
  const comma = v => String(v).replace(/\B(?=(\d{3})+(?!\d))/g, ',');
  const item = line => { const [name, say] = line.split(' = '); return { name: name.trim(), say: (say || name.toLowerCase()).trim(), tags: [] }; };
  // a list: who / neg are sentences with {} where the item goes; subj (optional) names the one it belongs to by it
  const list = (id, name, noun, who, neg, items, subj) => {
    const c = { id, name, noun, who: i => who.replace('{}', i.say), neg: i => neg.replace('{}', i.say), items: items.map(item) };
    if (subj) c.subj = i => subj.replace('{}', i.say);
    return c;
  };
  // orderings: evenly spaced numbers, as the Hard and Fiendish decks need. say: how the number reads in a sentence; subj: optional
  const count = (o) => { const say = o.say || (v => String(v)); const a = { id: o.id, name: o.name, noun: o.noun, values: n => Array.from({ length: n }, (_, i) => o.start + o.step * i), fmt: o.fmt || (v => String(v)),
    who: v => o.who.replace('{}', say(v)), neg: v => o.neg.replace('{}', say(v)), less: o.less, more: o.more, by: o.by };
    if (o.subj) a.subj = v => o.subj.replace('{}', say(v));
    return a; };
  // a time on the clock, in minutes since midnight or noon, as in packs 2 and 3
  const TIME = v => Math.floor(v / 60) + ':' + String(v % 60).padStart(2, '0');
  const clock = o => count({ id: o.id, name: o.name, noun: 'time', start: o.start, step: o.step, fmt: TIME, say: TIME, who: `${o.verb} at {}`, neg: `didn't ${o.base} at {}`,
    less: `${o.verb} earlier than`, more: `${o.verb} later than`, by: d => `${o.verb} ${d} minutes later than` });
  const placed = o => ({ id: o.id, name: o.name, noun: 'place in the order', values: n => Array.from({ length: n }, (_, i) => i + 1), fmt: ORD,
    who: v => `${o.verb} ${ORD(v)}`, neg: v => `didn't ${o.base} ${ORD(v)}`, less: `${o.verb} before`, more: `${o.verb} after`,
    by: d => d === 1 ? `${o.verb} straight after` : `${o.verb} ${WORDS[d]} places after` });

  function build(names) {
    // own: a story's own names. From the main list (period names) unless ownNames is set: then they are invented names of things
    const people = (label, own, ownNames) => ({ id: 'person', name: label, person: true, items: (own ? (ownNames ? own : names.filter(n => own.includes(n))) : names).map(n => ({ name: n, tags: [] })) });
    const story = o => Object.assign({ k: 4, italics: true, pack: 'Children 14', entity: 'child', entities: 'children', copula: 'was' }, o, { cats: [people(o.personName || 'Child', o.names, o.ownNames)].concat(o.lists) });
    // C: an ordering by count. past: how the sentence reads ("rolled"); neg: the whole negative verb ("didn't roll"); unit and its singular
    const C = (id, name, start, step, past, neg, unit, one, subj) => count({ id, name, noun: 'number of ' + unit, start, step, fmt: v => v + ' ' + unit,
      who: `${past} {} ${unit}`, neg: `${neg} {} ${unit}`, less: `${past} fewer ${unit} than`, more: `${past} more ${unit} than`,
      by: d => step === 1 ? `${past} ${WORDS[d]} more ${d > 1 ? unit : one} than` : `${past} ${d} more ${unit} than`, subj });
    // H: the same for a place story in the present tense ("has {} bridges")
    const H = (id, name, start, unit, one, subj) => count({ id, name, noun: 'number of ' + unit, start, step: 1, fmt: v => v + ' ' + unit,
      who: `has {} ${unit}`, neg: `doesn't have {} ${unit}`, less: `has fewer ${unit} than`, more: `has more ${unit} than`,
      by: d => `has ${WORDS[d]} more ${d > 1 ? unit : one} than`, subj });
    const childN = n => `${Cap(WORDS[n])} children`;
    const S = [];
    // colours for "{} hat" style templates (article in the item) and for plain "{} stripes" templates
    const COLA = ['Red = a red', 'Blue = a blue', 'Green = a green', 'Yellow = a yellow', 'Pink = a pink', 'Purple = a purple', 'Orange = an orange', 'White = a white', 'Black = a black', 'Silver = a silver'];
    const COLN = ['Red', 'Blue', 'Green', 'Yellow', 'Pink', 'Purple', 'Orange', 'White', 'Black', 'Silver'];
    // ---------- Australia: cities and coast (1-10) ----------
    const G1 = 'Australia: cities and coast';

    S.push(story({ id: 'reeftrip', group: G1, title: 'The Great Barrier Reef Trip',
      intro: n => `${childN(n)} sailed out from Cairns, Australia, to the Great Barrier Reef and peered down at the coral through snorkel masks.`,
      anchor: count({ id: 'fish', name: 'Swam', noun: 'distance', start: 20, step: 10, fmt: v => v + ' m', who: 'swam {} metres', neg: "didn't swim {} metres", less: 'swam a shorter distance than', more: 'swam further than', by: d => `swam ${d} metres further than` }),
      lists: [
        list('rtsaw', 'Also saw', 'sea creature', 'saw {}', "didn't see {}", ['Turtle = a turtle', 'Giant clam = a giant clam', 'Starfish = a starfish', 'Sea cucumber = a sea cucumber', 'Parrotfish = a parrotfish',
          'Clownfish = a clownfish', 'Sea urchin = a sea urchin', 'Crab = a crab', 'Dolphin = a dolphin', 'Octopus = an octopus']),
        list('rtfins', 'Gurgled', 'message', 'gurgled {} through a snorkel', "didn't gurgle {} through a snorkel", ['Hello = "hello"', 'Big fish = "big fish"', "Where's lunch = \"where's lunch\"", 'My foot itches = "my foot itches"', 'Wow = "wow"',
          'Look left = "look left"', "I'm a whale = \"I'm a whale\"", 'Bubbles = "bubbles"', 'Follow me = "follow me"', 'Nice hat = "nice hat"']),
        list('rtlunch', 'Lunch', 'lunch', 'ate {} for lunch', "didn't eat {} for lunch", ['Sandwich = a sandwich', 'Wrap = a wrap', 'Sausage roll = a sausage roll', 'Pasta salad = pasta salad', 'Mango = a mango',
          'Meat pie = a meat pie', 'Rice salad = rice salad', 'Chicken = cold chicken', 'Pineapple = pineapple', 'Noodles = noodles']),
      ] }));

    S.push(story({ id: 'penguinparade', group: G1, title: 'The Little Penguin Parade',
      intro: n => `${childN(n)} sat on a beach on Phillip Island, Australia, at sunset and watched little penguins waddle out of the waves to their burrows.`,
      anchor: clock({ id: 'penguins', name: 'First penguin', start: 435, step: 5, verb: 'spotted their first penguin', base: 'spot their first penguin' }),
      lists: [
        list('ppcoat', 'Walked like', 'waddle', 'thought penguins walked like {}', "didn't think penguins walked like {}", ['Tired waiter = a tired waiter', 'Toddler = a toddler', 'Wind-up toy = a wind-up toy', 'Old grandad = a grandad in slippers', 'Wobbly skittle = a wobbly skittle',
          'Tiny butler = a tiny butler', 'Snowman = a snowman', 'Sleepy sailor = a sleepy sailor', 'Clown = a clown', 'Astronaut = an astronaut']),
        list('ppdrink', 'Drink', 'drink', 'sipped {}', "didn't sip {}", ['Hot chocolate = hot chocolate', 'Tea = tea', 'Tomato soup = tomato soup', 'Apple juice = apple juice', 'Lemonade = lemonade',
          'Malted milk = malted milk', 'Ginger beer = ginger beer', 'Water = water', 'Smoothie = a smoothie', 'Lime soda = lime soda']),
        list('ppglimpsed', 'Also glimpsed', 'animal', 'glimpsed {}', "didn't glimpse {}", ['Seal = a seal', 'Heron = a heron', 'Gull = a gull', 'Rabbit = a rabbit', 'Owl = an owl',
          'Possum = a possum', 'Pelican = a pelican', 'Crab = a crab', 'Cormorant = a cormorant', 'Goose = a goose']),
      ] }));

    S.push(story({ id: 'quokkaisland', group: G1, title: 'The Quokka Island Day',
      intro: n => `${childN(n)} cycled around Rottnest Island, off Perth, Australia, where small smiley quokkas hop about between the bushes.`,
      anchor: C('quokkas', 'Quokkas', 2, 1, 'met', "didn't meet", 'quokkas', 'quokka'),
      lists: [
        list('qibike', 'Sniffed', 'thing sniffed', 'had {} sniffed by a quokka', "didn't have {} sniffed by a quokka", ['Shoelace = a shoelace', 'Map = a map', 'Bicycle bell = a bicycle bell', 'Sun hat = a sun hat', 'Water bottle = a water bottle',
          'Rucksack = a rucksack', 'Sandal = a sandal', 'Camera = a camera', 'Towel = a towel', 'Big toe = a big toe']),
        list('qiswam', 'Swam in', 'swimming spot', 'swam in {}', "didn't swim in {}", ['Sandy bay = a sandy bay', 'Cove = a little cove', 'Lagoon = a lagoon', 'Rock pool = a rock pool', 'Inlet = an inlet',
          'Beach pool = a beach pool', 'Channel = a calm channel', 'Harbour = a harbour', 'Reef pool = a reef pool', 'Shallow bay = a shallow bay']),
        list('qisnack', 'Photo', 'quokka photo', 'photographed {} quokka', "didn't photograph {} quokka", ['Yawning = a yawning', 'Sneezing = a sneezing', 'Scratching = a scratching', 'Hopping = a hopping', 'Grinning = a grinning',
          'Napping = a napping', 'Munching = a munching', 'Stretching = a stretching', 'Blinking = a blinking', 'Startled = a startled']),
      ] }));

    S.push(story({ id: 'nippers', group: G1, title: 'The Junior Lifesaving Day',
      intro: n => `${childN(n)} spent a morning at a junior lifesaving club on a beach in Queensland, Australia, sprinting along the sand and learning to stay safe in the sea.`,
      anchor: placed({ id: 'races', name: 'Beach sprint', verb: 'finished', base: 'finish' }),
      lists: [
        list('nlcap', 'Rescued', 'thing rescued', 'rescued {} for practice', "didn't rescue {} for practice", ['Bouncy ball = a bouncy ball', 'Plastic dummy = a plastic dummy', 'Rubber ring = a rubber ring', 'Teddy = a teddy', 'Toy boat = a toy boat',
          'Empty bucket = an empty bucket', 'Surfboard = a surfboard', 'Foam noodle = a foam noodle', 'Watermelon = a watermelon', 'Cushion = a cushion']),
        list('nllearned', 'Learned', 'skill', 'learned {}', "didn't learn {}", ['Flag signals = flag signals', 'Paddling = board paddling', 'Floating = how to float', 'Wading = wading', 'Waving = how to wave for help',
          'Diving = dolphin diving', 'Sprinting = beach sprinting', 'Rescue tube = rescue tube skills', 'Bodysurfing = bodysurfing', 'Rip spotting = rip spotting']),
        list('nlprize', 'Prize', 'prize', 'won {}', "didn't win {}", ['Medal = a medal', 'Ribbon = a ribbon', 'Badge = a badge', 'Certificate = a certificate', 'Sticker = a sticker',
          'Trophy = a little trophy', 'Pencil = a pencil', 'Sun hat = a sun hat', 'Water bottle = a water bottle', 'Towel = a beach towel']),
      ] }));

    S.push(story({ id: 'cherryorchard', group: G1, title: 'The Tasmanian Cherry Orchard',
      intro: n => `${childN(n)} picked cherries at an orchard in Tasmania, Australia, on a sunny summer day, then held a contest to see who could spit a cherry stone the furthest.`,
      anchor: count({ id: 'buckets', name: 'Stone spitting', noun: 'distance', start: 3, step: 1, fmt: v => v + ' m', who: 'reached {} metres', neg: "didn't reach {} metres", less: 'spat a shorter distance than', more: 'spat further than', by: d => `spat ${WORDS[d]} metre${s_(d)} further than` }),
      lists: [
        list('cogathered', 'Also picked', 'fruit', 'gathered {}', "didn't gather {}", ['Apricots = apricots', 'Raspberries = raspberries', 'Plums = plums', 'Strawberries = strawberries', 'Blueberries = blueberries',
          'Apples = apples', 'Pears = pears', 'Peaches = peaches', 'Nectarines = nectarines', 'Gooseberries = gooseberries']),
        list('cohat', 'Hid from', 'thing to hide from', 'hid from {}', "didn't hide from {}", ['Goose = a goose', 'Sprinkler = a sprinkler', 'Tractor = a tractor', 'Scarecrow = a scarecrow', 'Wasp = a wasp',
          'Cross magpie = a cross magpie', 'Sheepdog = a sheepdog', 'Bossy hen = a bossy hen', 'Big sister = a big sister', 'Rain cloud = a rain cloud']),
        list('cotreat', 'Treat', 'treat', 'enjoyed {}', "didn't enjoy {}", ['Cherry pie = cherry pie', 'Ice cream = ice cream', 'Scone = a scone', 'Muffin = a muffin', 'Lemonade = lemonade',
          'Jelly = jelly', 'Smoothie = a smoothie', 'Crumble = crumble', 'Yoghurt = yoghurt', 'Pancake = a pancake']),
      ] }));

    S.push(story({ id: 'sandybays', group: G1, title: 'The Sandy Bays', personName: 'Bay', entity: 'bay', entities: 'bays', copula: 'is', ownNames: true,
      names: ['Azure Bay', 'Bluegum Bay', 'Cockle Bay', 'Driftwood Bay', 'Echo Bay', 'Fairy Bay', 'Golden Bay', 'Honeysuckle Bay', 'Ironbark Bay', 'Jade Bay'],
      intro: n => `${Cap(WORDS[n])} sandy bays curve along the east coast of Australia, each with gentle waves and a grassy headland.`,
      anchor: count({ id: 'rockpools', name: 'Length', noun: 'length', start: 200, step: 100, fmt: v => v + ' m', who: 'stretches {} metres', neg: "doesn't stretch {} metres", less: 'is shorter than', more: 'is longer than', by: d => `stretches ${d} metres further than`, subj: 'the bay that stretches {} metres' }),
      lists: [
        list('sbkiosk', 'Kiosk sells', 'kiosk food', 'sells {} at its kiosk', "doesn't sell {} at its kiosk", ['Ice lollies = ice lollies', 'Chips = chips', 'Pies = pies', 'Sandwiches = sandwiches', 'Smoothies = smoothies',
          'Doughnuts = doughnuts', 'Toasties = toasties', 'Milkshakes = milkshakes', 'Burgers = burgers', 'Fruit cups = fruit cups'], 'the bay that sells {} at its kiosk'),
        list('sbvisited', 'Visited by', 'visitor', 'is visited by {}', "isn't visited by {}", ['Dolphins = dolphins', 'Pelicans = pelicans', 'Seals = seals', 'Turtles = turtles', 'Whales = whales',
          'Gulls = gulls', 'Crabs = crabs', 'Oystercatchers = oystercatchers', 'Ospreys = ospreys', 'Sea lions = sea lions'], 'the bay visited by {}'),
        list('sbboasts', 'Boasts', 'feature', 'boasts {}', "doesn't boast {}", ['Lighthouse = a lighthouse', 'Jetty = a long jetty', 'Surf club = a surf club', 'Lookout = a lookout', 'Caravan park = a caravan park',
          'Boat ramp = a boat ramp', 'Picnic area = a picnic area', 'Sand dunes = sand dunes', 'Playground = a playground', 'Rock arch = a rock arch'], 'the bay that boasts {}'),
      ] }));

    S.push(story({ id: 'laneways', group: G1, title: 'The Melbourne Laneways', personName: 'Lane', entity: 'lane', entities: 'lanes', copula: 'is', ownNames: true,
      names: ['Acorn Lane', 'Bramble Lane', 'Cobble Lane', 'Dandelion Lane', 'Ember Lane', 'Feather Lane', 'Gumnut Lane', 'Hopscotch Lane', 'Inkwell Lane', 'Jigsaw Lane'],
      intro: n => `${Cap(WORDS[n])} narrow laneways wind between the tall buildings of Melbourne, Australia, packed with little shops and colourful street art.`,
      anchor: H('cafes', 'Cafes', 2, 'cafes', 'cafe', 'the lane with {} cafes'),
      lists: [
        list('lwmural', 'Mural of', 'mural', 'shows a mural of {}', "doesn't show a mural of {}", ['Giraffe = a giraffe', 'Whale = a whale', 'Robot = a robot', 'Astronaut = an astronaut', 'Octopus = an octopus',
          'Parrot = a parrot', 'Rocket = a rocket', 'Penguin = a penguin', 'Flamingo = a flamingo', 'Bicycle = a bicycle'], 'the lane with a mural of {}'),
        list('lwshop', 'Shop', 'shop', 'is home to {}', "isn't home to {}", ['Bookshop = a bookshop', 'Toy shop = a toy shop', 'Record shop = a record shop', 'Hat shop = a hat shop', 'Sweet shop = a sweet shop',
          'Bakery = a bakery', 'Florist = a florist', 'Bike shop = a bike shop', 'Kite shop = a kite shop', 'Comic shop = a comic shop'], 'the lane that is home to {}'),
        list('lwsmell', 'Smells of', 'smell', 'smells of {}', "doesn't smell of {}", ['Toast = toast', 'Cinnamon = cinnamon', 'Chocolate = chocolate', 'Pizza = pizza', 'Doughnuts = doughnuts',
          'Lemon = lemon', 'Popcorn = popcorn', 'Waffles = waffles', 'Curry = curry', 'Vanilla = vanilla'], 'the lane that smells of {}'),
      ] }));

    S.push(story({ id: 'surflifesavers', group: G1, title: 'The Surf Lifesavers', personName: 'Lifesaver', entity: 'lifesaver', entities: 'lifesavers',
      intro: n => `${Cap(WORDS[n])} surf lifesavers kept watch over a busy beach in New South Wales, Australia, ready to help anyone in trouble in the waves.`,
      anchor: C('swimmers', 'Swimmers', 3, 1, 'helped', "didn't help", 'swimmers', 'swimmer'),
      lists: [
        list('slflags', 'Chased', 'runaway thing', 'chased {}', "didn't chase {}", ['Bouncy ball = a bouncy ball', 'Straw hat = a straw hat', 'Lilo = a lilo', 'Naughty dog = a naughty dog', 'Kite = a kite',
          'Umbrella = an umbrella', 'Inflatable duck = an inflatable duck', 'Newspaper = a newspaper', 'Frisbee = a frisbee', 'Crisp packet = a crisp packet'], 'the lifesaver who chased {}'),
        list('slwatched', 'Watched from', 'lookout', 'watched from {}', "didn't watch from {}", ['Tower = a tower', 'Buggy = a beach buggy', 'Paddle board = a paddle board', 'Jet ski = a jet ski', 'Rock = a rock',
          'Dune = a dune', 'Tall chair = a tall chair', 'Rescue boat = a rescue boat', 'Clubhouse = a clubhouse', 'Headland = a headland'], 'the lifesaver who watched from {}'),
        list('slsnack', 'Chalked', 'message', 'chalked {} on a sign', "didn't chalk {} on a sign", ['Big waves = "big waves"', 'Calm sea = "calm sea"', 'Mind the crabs = "mind the crabs"', 'Swim here = "swim here"', 'Lost sock = "lost sock"',
          'Happy birthday = "happy birthday"', 'Free high fives = "free high fives"', 'Sun cream time = "sun cream time"', 'Windy later = "windy later"', 'Smile please = "smile please"'], 'the lifesaver who chalked {} on a sign'),
      ] }));

    S.push(story({ id: 'lamingtonbakers', group: G1, title: 'The Lamington Bakers', personName: 'Baker', entity: 'baker', entities: 'bakers',
      intro: n => `${Cap(WORDS[n])} bakers worked in a little bakery in Brisbane, Australia, dipping squares of sponge cake in chocolate and rolling them in coconut.`,
      anchor: C('trays', 'Trays', 2, 1, 'finished', "didn't finish", 'trays', 'tray'),
      lists: [
        list('lbfilling', 'Filling', 'filling', 'added {} filling', "didn't add {} filling", ['Jam = a jam', 'Cream = a cream', 'Lemon = a lemon', 'Strawberry = a strawberry', 'Raspberry = a raspberry',
          'Passionfruit = a passionfruit', 'Custard = a custard', 'Mango = a mango', 'Caramel = a caramel', 'Cherry = a cherry'], 'the baker who added {} filling'),
        list('lbapron', 'Coconutted', 'mistake', 'rolled {} in coconut by mistake', "didn't roll {} in coconut by mistake", ['Thumb = a thumb', 'Teaspoon = a teaspoon', 'Tie = a tie', 'Phone = a phone', 'Elbow = an elbow',
          'Sock = a sock', 'Pencil = a pencil', 'Oven glove = an oven glove', 'Hairbrush = a hairbrush', 'Shopping list = a shopping list'], 'the baker who rolled {} in coconut by mistake'),
        list('lbserved', 'Served', 'customer', 'served {}', "didn't serve {}", ['Teacher = a teacher', 'Nurse = a nurse', 'Postie = a postie', 'Farmer = a farmer', 'Plumber = a plumber',
          'Firefighter = a firefighter', 'Grandad = a grandad', 'Student = a student', 'Cyclist = a cyclist', 'Bus driver = a bus driver'], 'the baker who served {}'),
      ] }));

    S.push(story({ id: 'fishchipcooks', group: G1, title: 'The Fish and Chip Cooks', personName: 'Cook', entity: 'cook', entities: 'cooks',
      intro: n => `${Cap(WORDS[n])} cooks ran fish and chip shops along the seafront in Adelaide, Australia, busy all evening with hungry beachgoers.`,
      anchor: C('parcels', 'Parcels', 20, 10, 'wrapped', "didn't wrap", 'parcels', 'parcel'),
      lists: [
        list('fcfried', 'Fried', 'seafood', 'fried {}', "didn't fry {}", ['Flathead = flathead', 'Snapper = snapper', 'Whiting = whiting', 'Barramundi = barramundi', 'Cod = cod',
          'Hake = hake', 'Bream = bream', 'Salmon = salmon', 'Prawns = prawns', 'Squid rings = squid rings'], 'the cook who fried {}'),
        list('fcoffered', 'Offered', 'sauce', 'offered {}', "didn't offer {}", ['Tomato sauce = tomato sauce', 'Tartare = tartare sauce', 'Vinegar = vinegar', 'Lemon = lemon wedges', 'Gravy = gravy',
          'Mayo = mayonnaise', 'Aioli = aioli', 'Chilli sauce = chilli sauce', 'Curry sauce = curry sauce', 'Chicken salt = chicken salt'], 'the cook who offered {}'),
        list('fcsign', 'Lost to a gull', 'thing the gull took', 'lost {} to a gull', "didn't lose {} to a gull", ['Big chip = a big chip', 'Paper hat = a paper hat', 'Wooden fork = a wooden fork', 'Receipt = a receipt', 'Apron = an apron',
          'Pickled egg = a pickled egg', 'Bread roll = a bread roll', 'Tea towel = a tea towel', 'Order pad = an order pad', 'Fishcake = a fishcake'], 'the cook who lost {} to a gull'),
      ] }));

    // ---------- Australia: outback and wildlife (11-20) ----------
    const G2 = 'Australia: outback and wildlife';

    S.push(story({ id: 'koalasanctuary', group: G2, title: 'The Koala Sanctuary',
      intro: n => `${childN(n)} visited a koala sanctuary near Brisbane, Australia, where sleepy koalas cling to the branches of gum trees.`,
      anchor: C('koalas', 'Koalas', 3, 1, 'counted', "didn't count", 'koalas', 'koala'),
      lists: [
        list('ksfed', 'Fed', 'animal fed', 'fed {}', "didn't feed {}", ['Rabbit = a rabbit', 'Chicken = a chicken', 'Emu = an emu', 'Duck = a duck', 'Lorikeet = a lorikeet',
          'Goat = a goat', 'Sheep = a sheep', 'Alpaca = an alpaca', 'Possum = a possum', 'Cockatoo = a cockatoo']),
        list('ksphoto', 'Photographed', 'animal photographed', 'photographed {}', "didn't photograph {}", ['Wombat = a wombat', 'Platypus = a platypus', 'Echidna = an echidna', 'Kookaburra = a kookaburra', 'Owl = an owl',
          'Turtle = a turtle', 'Frog = a frog', 'Lizard = a lizard', 'Bilby = a bilby', 'Pelican = a pelican']),
        list('ksbadge', 'Badge', 'badge', 'bought {} badge', "didn't buy {} badge", ['Gum leaf = a gum leaf', 'Star = a star', 'Heart = a heart', 'Rainbow = a rainbow', 'Sun = a sun',
          'Flower = a flower', 'Moon = a moon', 'Paw print = a paw print', 'Tree = a tree', 'Wave = a wave']),
      ] }));

    S.push(story({ id: 'wombatcentre', group: G2, title: 'The Wombat Rescue Centre',
      intro: n => `${childN(n)} spent a day helping at a wildlife rescue centre in Victoria, Australia, where orphaned wombats and other baby animals are looked after.`,
      anchor: C('bottles', 'Bottles', 2, 1, 'mixed', "didn't mix", 'bottles', 'bottle'),
      lists: [
        list('wcjob', 'Job', 'job', 'helped with {}', "didn't help with {}", ['Sweeping = sweeping', 'Weighing = weighing', 'Washing bowls = washing bowls', 'Cutting grass = cutting grass', 'Raking = raking leaves',
          'Water dishes = filling water dishes', 'Bedding = fresh bedding', 'Laundry = laundry', 'Painting signs = painting signs', 'Feeding time = feeding time']),
        list('wcnamed', 'Named', 'animal named', 'named {}', "didn't name {}", ['Wombat = a baby wombat', 'Bandicoot = a bandicoot', 'Possum = a possum', 'Duckling = a duckling', 'Fruit bat = a fruit bat',
          'Echidna = an echidna', 'Magpie = a magpie', 'Owl = an owl chick', 'Lorikeet = a lorikeet', 'Sugar glider = a sugar glider']),
        list('wcboots', 'Rescued', 'thing rescued', 'rescued {} from a hungry wombat', "didn't rescue {} from a hungry wombat", ['Mop = a mop', 'Bootlace = a bootlace', 'Clipboard = a clipboard', 'Welly = a welly', 'Broom = a broom',
          'Sock = a sock', 'Tea towel = a tea towel', 'Straw hat = a straw hat', 'Newspaper = a newspaper', 'Carrot cake = a carrot cake']),
      ] }));

    S.push(story({ id: 'sheepstation', group: G2, title: 'The Sheep Station Stay',
      intro: n => `${childN(n)} stayed on a sheep station in the outback of New South Wales, Australia, where the paddocks stretch as far as you can see.`,
      anchor: C('sheep', 'Sheep', 20, 10, 'counted', "didn't count", 'sheep', 'sheep'),
      lists: [
        list('sscollected', 'Collected', 'thing collected', 'collected {}', "didn't collect {}", ['Eggs = eggs', 'Firewood = firewood', 'Wool = wool', 'Letters = letters', 'Feathers = feathers',
          'Pine cones = pine cones', 'Rainwater = rainwater', 'Apples = apples', 'Tomatoes = tomatoes', 'Shiny rocks = shiny rocks']),
        list('sspatted', 'Patted', 'dog', 'patted {}', "didn't pat {}", ['Kelpie = a kelpie', 'Collie = a collie', 'Heeler = a heeler', 'Puppy = a puppy', 'Spotty dog = a spotty dog',
          'Sleepy dog = a sleepy dog', 'Brown dog = a brown dog', 'Fluffy dog = a fluffy dog', 'Muddy dog = a muddy dog', 'Tiny dog = a tiny dog']),
        list('ssdinner', 'Woke up to', 'wake-up noise', 'woke up to {}', "didn't wake up to {}", ['Cockerel = a crowing cockerel', 'Squeaky gate = a squeaky gate', 'Rumbling truck = a rumbling truck', 'Windy roof = a rattling roof', 'Radio = a loud radio',
          'Kettle = a whistling kettle', 'Quad bike = a quad bike', 'Magpies = singing magpies', 'Bucket = a clanking bucket', 'Snoring cousin = a snoring cousin']),
      ] }));

    S.push(story({ id: 'outbackcamp', group: G2, title: 'The Outback Campfire Night',
      intro: n => `${childN(n)} camped out under the huge night sky of the Australian outback, sitting round a campfire and gazing up at the stars.`,
      anchor: C('shootingstars', 'Shooting stars', 2, 1, 'saw', "didn't see", 'shooting stars', 'shooting star'),
      lists: [
        list('octoasted', 'Toasted', 'food', 'toasted {}', "didn't toast {}", ['Marshmallows = marshmallows', 'Bread = bread', 'Crumpets = crumpets', 'Cheese = cheese', 'Sausages = sausages',
          'Corn = corn', 'Bananas = bananas', 'Pineapple = pineapple', 'Muffins = muffins', 'Bagels = bagels']),
        list('ocbag', 'Sleeping bag', 'surprise', 'discovered {} in a sleeping bag', "didn't discover {} in a sleeping bag", ['Cold spoon = a cold spoon', 'Gum nut = a gum nut', 'Odd sock = an odd sock', 'Toffee = a toffee', 'Pencil = a pencil',
          'Torch = a torch', 'Comic = a comic', 'Toothbrush = a toothbrush', 'Feather = a feather', 'Squashed teddy = a squashed teddy']),
        list('octold', 'Told a story', 'story', 'told a story about {}', "didn't tell a story about {}", ['Lost hat = a lost hat', 'Talking emu = a talking emu', 'Flying sheep = a flying sheep', 'Giant teapot = a giant teapot', 'Dancing cow = a dancing cow',
          'Sleepy wombat = a sleepy wombat', 'Singing frog = a singing frog', 'Magic boot = a magic boot', 'Clumsy robot = a clumsy robot', 'Grumpy cloud = a grumpy cloud']),
      ] }));

    S.push(story({ id: 'undergroundtown', group: G2, title: 'The Underground Town',
      intro: n => `${childN(n)} visited a little outback town in South Australia where many people live in homes dug into the hillside to keep cool.`,
      anchor: count({ id: 'rooms', name: 'Depth', noun: 'depth', start: 4, step: 2, fmt: v => v + ' m', who: 'reached {} metres underground', neg: "didn't reach {} metres underground", less: 'stopped higher up than', more: 'went deeper than', by: d => `went ${d} metres deeper than` }),
      lists: [
        list('utfound', 'Found', 'find', 'found {}', "didn't find {}", ['Opal chip = a tiny opal chip', 'Fossil = a fossil', 'Crystal = a crystal', 'Gemstone = a gemstone', 'Quartz = some quartz',
          'Old coin = an old coin', 'Key = a rusty key', 'Marble = a marble', 'Bottle top = a bottle top', 'Pebble = a pebble']),
        list('uthat', 'Dreamed up', 'dream room', 'dreamed up {}', "didn't dream up {}", ['Secret library = a secret library', 'Ice rink = an ice rink', 'Cinema = a cinema', 'Giant slide = a giant slide', 'Ballroom = a ballroom',
          'Swimming pool = a swimming pool', 'Bowling alley = a bowling alley', 'Drum studio = a drum studio', 'Sweet factory = a sweet factory', 'Trampoline den = a trampoline den']),
        list('utdrank', 'Toured', 'underground place', 'toured {}', "didn't tour {}", ['Bookshop = a bookshop', 'Hotel = a hotel', 'Cafe = a cafe', 'Museum = a museum', 'Pottery = a pottery',
          'Kitchen = a kitchen', 'Gallery = a gallery', 'Post office = a post office', 'Bakery = a bakery', 'Old mine = an old mine']),
      ] }));

    S.push(story({ id: 'gorges', group: G2, title: 'The Red Rock Gorges', personName: 'Gorge', entity: 'gorge', entities: 'gorges', copula: 'is', ownNames: true,
      names: ['Acacia Gorge', 'Breezy Gorge', 'Cinder Gorge', 'Dusty Gorge', 'Echo Gorge', 'Fernleaf Gorge', 'Granite Gorge', 'Hollow Gorge', 'Iron Gorge', 'Jasper Gorge'],
      intro: n => `${Cap(WORDS[n])} deep gorges cut through the red rocks of the Australian outback, with cool green pools at the bottom.`,
      anchor: count({ id: 'pools', name: 'Depth', noun: 'depth', start: 30, step: 10, fmt: v => v + ' m', who: 'drops {} metres', neg: "doesn't drop {} metres", less: 'is shallower than', more: 'is deeper than', by: d => `is ${d} metres deeper than`, subj: 'the gorge that drops {} metres' }),
      lists: [
        list('grhome', 'Home to', 'wildlife', 'is home to {}', "isn't home to {}", ['Swallows = swallows', 'Fruit bats = fruit bats', 'Lizards = lizards', 'Frogs = frogs', 'Parrots = parrots',
          'Kingfishers = kingfishers', 'Dragonflies = dragonflies', 'Finches = finches', 'Butterflies = butterflies', 'Echidnas = echidnas'], 'the gorge that is home to {}'),
        list('grboasts', 'Boasts', 'feature', 'boasts {}', "doesn't boast {}", ['Waterfall = a waterfall', 'Rock arch = a rock arch', 'Cave = a cave', 'Lookout = a lookout', 'Ladder = a steel ladder',
          'Footbridge = a footbridge', 'Ledge = a high ledge', 'Spring = a spring', 'Stepping stones = stepping stones', 'Rock slide = a rock slide'], 'the gorge that boasts {}'),
        list('grglows', 'Glows at sunset', 'colour', 'glows {} at sunset', "doesn't glow {} at sunset", ['Red', 'Orange', 'Pink', 'Purple', 'Gold',
          'Copper', 'Rust', 'Amber', 'Crimson', 'Peach'], 'the gorge that glows {} at sunset'),
      ] }));

    S.push(story({ id: 'gumvalleys', group: G2, title: 'The Gum Tree Valleys', personName: 'Valley', entity: 'valley', entities: 'valleys', copula: 'is', ownNames: true,
      names: ['Aspen Valley', 'Bluebell Valley', 'Clearwater Valley', 'Dewdrop Valley', 'Everdale Valley', 'Foxglove Valley', 'Greenleaf Valley', 'Hillside Valley', 'Ivydale Valley', 'Juniper Valley'],
      intro: n => `${Cap(WORDS[n])} quiet valleys lie among the hills of Victoria, Australia, full of tall gum trees and winding creeks.`,
      anchor: count({ id: 'creeks', name: 'Length', noun: 'length', start: 2, step: 1, fmt: v => v + ' km', who: 'winds {} kilometres', neg: "doesn't wind {} kilometres", less: 'is shorter than', more: 'is longer than', by: d => `winds ${WORDS[d]} kilometre${s_(d)} further than`, subj: 'the valley that winds {} kilometres' }),
      lists: [
        list('gvechoes', 'Echoes with', 'bird', 'echoes with {}', "doesn't echo with {}", ['Kookaburras = kookaburras', 'Cockatoos = cockatoos', 'Lorikeets = lorikeets', 'Magpies = magpies', 'Galahs = galahs',
          'Wrens = wrens', 'Rosellas = rosellas', 'Lyrebirds = lyrebirds', 'Owls = owls', 'Parrots = parrots'], 'the valley that echoes with {}'),
        list('gvshelters', 'Shelters', 'animal', 'shelters {}', "doesn't shelter {}", ['Frogs = frogs', 'Wombats = wombats', 'Fruit bats = fruit bats', 'Lizards = lizards', 'Possums = possums',
          'Echidnas = echidnas', 'Platypuses = platypuses', 'Sugar gliders = sugar gliders', 'Bandicoots = bandicoots', 'Quolls = quolls'], 'the valley that shelters {}'),
        list('gvoffers', 'Offers', 'place to stay', 'offers {}', "doesn't offer {}", ['Campsite = a campsite', 'Log cabin = a log cabin', 'Farm stay = a farm stay', 'Treehouse = a treehouse', 'Glamping = glamping tents',
          'Caravan park = a caravan park', 'Cottage = a cottage', 'Lodge = a lodge', 'Mountain hut = a mountain hut', 'Bunkhouse = a bunkhouse'], 'the valley that offers {}'),
      ] }));

    S.push(story({ id: 'wildlifecarers', group: G2, title: 'The Wildlife Carers', personName: 'Carer', entity: 'carer', entities: 'carers',
      intro: n => `${Cap(WORDS[n])} wildlife carers looked after injured and orphaned animals at their homes in Queensland, Australia, until they were ready to go back to the bush.`,
      anchor: C('animals', 'Animals', 2, 1, 'released', "didn't release", 'animals', 'animal'),
      lists: [
        list('wcnursed', 'Nursed', 'patient', 'nursed {}', "didn't nurse {}", ['Bandicoot = a bandicoot', 'Lorikeet = a lorikeet', 'Possum = a possum', 'Wombat = a wombat', 'Flying fox = a flying fox',
          'Echidna = an echidna', 'Magpie = a magpie', 'Owl = an owl', 'Turtle = a turtle', 'Sugar glider = a sugar glider'], 'the carer who nursed {}'),
        list('wcpouch', 'Pouch from', 'pouch material', 'cut up {} for a pouch', "didn't cut up {} for a pouch", ['Old jumper = an old jumper', 'Pillowcase = a pillowcase', 'Pyjama leg = a pyjama leg', 'Tea cosy = a tea cosy', 'Blanket = a blanket',
          'Dressing gown = a dressing gown', 'Woolly hat = a woolly hat', 'Bath towel = a bath towel', 'Curtain = a curtain', 'Cushion cover = a cushion cover'], 'the carer who cut up {} for a pouch'),
        list('wcdrove', 'Drove', 'vehicle', 'drove {}', "didn't drive {}", ['Van = a van', 'Jeep = a jeep', 'Hatchback = a hatchback', 'Little truck = a little truck',
          'Camper = a camper', 'Estate car = an estate car', 'Pickup = a pickup', 'Minibus = a minibus', 'Farm buggy = a farm buggy', 'Station wagon = a station wagon'], 'the carer who drove {}'),
      ] }));

    S.push(story({ id: 'opalminers', group: G2, title: 'The Opal Miners', personName: 'Miner', entity: 'miner', entities: 'miners',
      intro: n => `${Cap(WORDS[n])} opal miners worked in the dusty outback of South Australia, digging deep underground in search of shiny opals.`,
      anchor: count({ id: 'opals', name: 'Depth', noun: 'depth', start: 10, step: 5, fmt: v => v + ' m', who: 'worked {} metres underground', neg: "didn't work {} metres underground", less: 'worked nearer the surface than', more: 'worked deeper than', by: d => `worked ${d} metres deeper than` }),
      lists: [
        list('omtool', 'Tool', 'tool', 'dug with {}', "didn't dig with {}", ['Pick = a pick', 'Shovel = a shovel', 'Spade = a spade', 'Trowel = a trowel', 'Chisel = a chisel',
          'Hammer = a hammer', 'Drill = a drill', 'Crowbar = a crowbar', 'Scoop = a scoop', 'Hand fork = a hand fork'], 'the miner who dug with {}'),
        list('omhelmet', 'Kept opals in', 'hiding place', 'kept opals in {}', "didn't keep opals in {}", ['Matchbox = a matchbox', 'Sock = a sock', 'Teapot = a teapot', 'Old tin = an old tin', 'Egg cup = an egg cup',
          'Boot = a boot', 'Jam jar = a jam jar', 'Pencil case = a pencil case', 'Hat box = a hat box', 'Purse = a purse'], 'the miner who kept opals in {}'),
        list('omflask', 'Wished for', 'wish', 'wished for {}', "didn't wish for {}", ['Hot-air balloon = a hot-air balloon', 'Pony = a pony', 'Castle = a castle', 'Racing car = a racing car', 'Gold bath = a gold bath',
          'Speedboat = a speedboat', 'Tree house = a tree house', 'Grand piano = a grand piano', 'Desert island = a desert island', 'Robot butler = a robot butler'], 'the miner who wished for {}'),
      ] }));

    S.push(story({ id: 'stationhands', group: G2, title: 'The Station Hands', personName: 'Worker', entity: 'worker', entities: 'workers',
      intro: n => `${Cap(WORDS[n])} workers looked after a huge cattle station in the Northern Territory, Australia, checking fences and water tanks across the dry red land.`,
      anchor: C('fences', 'Fences', 2, 1, 'mended', "didn't mend", 'fences', 'fence'),
      lists: [
        list('shrode', 'Rode', 'vehicle', 'rode {}', "didn't ride {}", ['Quad bike = a quad bike', 'Motorbike = a motorbike', 'Dirt bike = a dirt bike', 'Bicycle = a bicycle', 'Tractor = a tractor',
          'Farm buggy = a farm buggy', 'Scooter = a scooter', 'Trike = a trike', 'Mower = a ride-on mower', 'Golf cart = a golf cart'], 'the worker who rode {}'),
        list('shtank', 'Found in tank', 'find', 'pulled {} out of a water tank', "didn't pull {} out of a water tank", ['Frog = a frog', 'Lost hat = a lost hat', 'Cricket ball = a cricket ball', 'Rubber duck = a rubber duck', 'Old boot = an old boot',
          'Teacup = a teacup', 'Umbrella = an umbrella', 'Toy boat = a toy boat', 'Sandal = a sandal', 'Frying pan = a frying pan'], 'the worker who pulled {} out of a water tank'),
        list('shpacked', 'Packed lunch', 'lunch', 'packed {} for lunch', "didn't pack {} for lunch", ['Sandwiches = sandwiches', 'Meat pie = a meat pie', 'Sausage roll = a sausage roll', 'Apples = apples', 'Cold chicken = cold chicken',
          'Pasty = a pasty', 'Wrap = a wrap', 'Boiled eggs = boiled eggs', 'Crackers = crackers', 'Fruit cake = fruit cake'], 'the worker who packed {} for lunch'),
      ] }));

    // ---------- New Zealand (21-30) ----------
    const G3 = 'New Zealand';

    S.push(story({ id: 'kiwihouse', group: G3, title: 'The Kiwi Night House',
      intro: n => `${childN(n)} tiptoed into a dark night house at a wildlife sanctuary in New Zealand to watch kiwi snuffling about for worms.`,
      anchor: C('kiwi', 'Kiwi', 2, 1, 'spotted', "didn't spot", 'kiwi', 'kiwi'),
      lists: [
        list('khsaw', 'Also saw', 'bird', 'saw {}', "didn't see {}", ['Tui = a tui', 'Fantail = a fantail', 'Kaka = a kaka', 'Weka = a weka', 'Pukeko = a pukeko',
          'Takahe = a takahe', 'Wood pigeon = a wood pigeon', 'Morepork = a morepork', 'Robin = a robin', 'Blue duck = a blue duck']),
        list('khtorch', 'Kept quiet by', 'way to keep quiet', 'kept quiet by {}', "didn't keep quiet by {}", ['Tiptoeing = tiptoeing', 'Whispering = whispering', 'Biting a scarf = biting a scarf', 'Counting toes = counting toes', 'Crossing fingers = crossing fingers',
          'Hugging a teddy = hugging a teddy', 'Being a statue = being a statue', 'Thinking of cake = thinking of cake', 'Breathing slowly = breathing slowly', 'Holding hands = holding hands']),
        list('khdrew', 'Drew', 'drawing', 'drew {}', "didn't draw {}", ['Egg = an egg', 'Feather = a feather', 'Worm = a worm', 'Fern = a fern', 'Beak = a beak',
          'Footprint = a footprint', 'Moon = a moon', 'Burrow = a burrow', 'Tree = a tree', 'Nest = a nest']),
      ] }));

    S.push(story({ id: 'glowworms', group: G3, title: 'The Glowworm Caves',
      intro: n => `${childN(n)} floated in a little boat through dark caves in New Zealand, where thousands of glowworms twinkle on the roof like stars.`,
      anchor: C('caverns', 'Caverns', 2, 1, 'visited', "didn't visit", 'caverns', 'cavern'),
      lists: [
        list('gwjacket', 'Looked like', 'glowworm idea', 'thought glowworms looked like {}', "didn't think glowworms looked like {}", ['Fairy lights = fairy lights', 'City at night = a city at night', 'Spilt sugar = spilt sugar', "Cats' eyes = cats' eyes", 'Sparks = sparks',
          'Snowflakes = snowflakes', 'Dewdrops = dewdrops', 'Tiny lanterns = tiny lanterns', 'Sequins = sequins', 'Birthday candles = birthday candles']),
        list('gwnoticed', 'Noticed', 'cave sight', 'noticed {}', "didn't notice {}", ['Stalactite = a stalactite', 'Stalagmite = a stalagmite', 'Waterfall = an underground waterfall', 'Crystal = a crystal', 'Rock pool = a rock pool',
          'Fossil = a fossil', 'Echo = an echo', 'Stream = a stream', 'Arch = a rock arch', 'Column = a rock column']),
        list('gwshared', 'Whispered', 'whisper', 'whispered {}', "didn't whisper {}", ['Wow = "wow"', 'Boo = "boo"', "Who's there = \"who's there\"", 'Mind your head = "mind your head"', 'So pretty = "so pretty"',
          'Are we lost = "are we lost"', 'Goodnight stars = "goodnight stars"', 'I see you = "I see you"', 'Hello worms = "hello worms"', 'More please = "more please"']),
      ] }));

    S.push(story({ id: 'hotwaterbeach', group: G3, title: 'The Hot Water Beach',
      intro: n => `${childN(n)} dug holes in the sand at a beach in New Zealand where warm water bubbles up from underground, then took the temperature of their own little pool.`,
      anchor: count({ id: 'pools', name: 'Pool', noun: 'temperature', start: 34, step: 1, fmt: v => v + '°C', who: 'measured {} degrees', neg: "didn't measure {} degrees", less: 'had a cooler pool than', more: 'had a warmer pool than', by: d => `had a pool ${WORDS[d]} degree${s_(d)} warmer than` }),
      lists: [
        list('hwspade', 'Pretended', 'game', 'imagined being in {}', "didn't imagine being in {}", ['Bubble bath = a bubble bath', 'Giant teacup = a giant teacup', "Witch's cauldron = a witch's cauldron", 'Dinosaur print = a dinosaur footprint', 'Pirate lagoon = a pirate lagoon',
          'Soup bowl = a soup bowl', 'Moon crater = a moon crater', 'Hippo wallow = a hippo wallow', 'Royal spa = a royal spa', 'Magic fountain = a magic fountain']),
        list('hwfound', 'Picked up', 'find', 'picked up {}', "didn't pick up {}", ['Shell = a shell', 'Pebble = a pebble', 'Sand dollar = a sand dollar', 'Driftwood = driftwood', 'Seaweed = seaweed',
          'Feather = a feather', 'Cockle = a cockle', 'Sea glass = sea glass', 'Pumice = a lump of pumice', 'Starfish = a starfish']),
        list('hwtowel', 'Cooled off with', 'way to cool off', 'cooled off with {}', "didn't cool off with {}", ['Quick paddle = a quick paddle', 'Paper fan = a paper fan', 'Wet flannel = a wet flannel', 'Ice lolly = an ice lolly', 'Cold drink = a cold drink',
          'Water pistol = a water pistol', 'Bucket of water = a bucket of water', 'Shady hat = a shady hat', 'Melon slice = a melon slice', 'Cool breeze = a cool breeze']),
      ] }));

    S.push(story({ id: 'kaikourawhales', group: G3, title: 'The Kaikoura Whale Boat',
      intro: n => `${childN(n)} went out on a boat from Kaikoura, New Zealand, to watch whales in the deep blue sea below the snowy mountains.`,
      anchor: C('whales', 'Whales', 2, 1, 'watched', "didn't watch", 'whales', 'whale'),
      lists: [
        list('kwsaw', 'Also saw', 'sea animal', 'saw {}', "didn't see {}", ['Dolphin = a dolphin', 'Seal = a seal', 'Albatross = an albatross', 'Penguin = a penguin', 'Gull = a gull',
          'Shearwater = a shearwater', 'Sea lion = a sea lion', 'Petrel = a petrel', 'Gannet = a gannet', 'Tern = a tern']),
        list('kwbeanie', 'Whale name', 'whale name', 'picked {} for a whale name', "didn't pick {} for a whale name", ['Splash = Splash', 'Captain Blubber = Captain Blubber', 'Sir Spouts = Sir Spouts', 'Duchess = Duchess', 'Bubbles = Bubbles',
          'Puddle = Puddle', 'Thunder = Thunder', 'Jellybean = Jellybean', 'Professor Fin = Professor Fin', 'Wobble = Wobble']),
        list('kwsnack', 'Grabbed', 'thing to hold on to', 'grabbed {} when a wave hit', "didn't grab {} when a wave hit", ['Rail = a rail', 'Rope = a rope', 'Big brother = a big brother', 'Ladder = a ladder', 'Lifebelt = a lifebelt',
          'Bench = a bench', 'Flagpole = a flagpole', 'Tall uncle = a tall uncle', 'Door handle = a door handle', 'Coat sleeve = a coat sleeve']),
      ] }));

    S.push(story({ id: 'abeltasman', group: G3, title: 'The Abel Tasman Kayak Trip',
      intro: n => `${childN(n)} paddled sea kayaks along the golden beaches of the Abel Tasman coast in New Zealand, stopping in quiet bays.`,
      anchor: count({ id: 'bays', name: 'Paddled', noun: 'distance', start: 3, step: 1, fmt: v => v + ' km', who: 'paddled {} kilometres', neg: "didn't paddle {} kilometres", less: 'paddled a shorter distance than', more: 'paddled further than', by: d => `paddled ${WORDS[d]} kilometre${s_(d)} further than` }),
      lists: [
        list('atkayak', 'Kayak', 'kayak', 'travelled in {}', "didn't travel in {}", ['Banana Split = Banana Split', 'Soggy Socks = Soggy Socks', 'Wobbler = Wobbler', 'Sea Biscuit = Sea Biscuit', 'Puddle Duck = Puddle Duck',
          'Drip Drop = Drip Drop', 'Salty Dog = Salty Dog', 'Jellybean = Jellybean', 'Splashdown = Splashdown', 'Little Dipper = Little Dipper']),
        list('atspotted', 'Spotted', 'animal', 'spotted {}', "didn't spot {}", ['Seal pup = a seal pup', 'Little penguin = a little penguin', 'Oystercatcher = an oystercatcher', 'Dolphin = a dolphin', 'Gannet = a gannet',
          'Crab = a crab', 'Tui = a tui', 'Fantail = a fantail', 'Weka = a weka', 'Heron = a heron']),
        list('atpicnic', 'Picnic', 'picnic food', 'unpacked {}', "didn't unpack {}", ['Sandwiches = sandwiches', 'Sausage rolls = sausage rolls', 'Fruit salad = fruit salad', 'Cheese scones = cheese scones', 'Muffins = muffins',
          'Boiled eggs = boiled eggs', 'Pasta salad = pasta salad', 'Wraps = wraps', 'Apples = apples', 'Flapjacks = flapjacks']),
      ] }));

    S.push(story({ id: 'southernlakes', group: G3, title: 'The Southern Lakes', personName: 'Lake', entity: 'lake', entities: 'lakes', copula: 'is', ownNames: true,
      names: ['Alder Lake', 'Breeze Lake', 'Crystal Lake', 'Daisy Lake', 'Echo Lake', 'Fable Lake', 'Glimmer Lake', 'Heather Lake', 'Ivory Lake', 'Jewel Lake'],
      intro: n => `${Cap(WORDS[n])} clear lakes sit among the snowy mountains of the South Island of New Zealand, each a different shade of blue.`,
      anchor: count({ id: 'jetties', name: 'Depth', noun: 'depth', start: 40, step: 20, fmt: v => v + ' m', who: 'plunges {} metres', neg: "doesn't plunge {} metres", less: 'is shallower than', more: 'is deeper than', by: d => `is ${d} metres deeper than`, subj: 'the lake that plunges {} metres' }),
      lists: [
        list('slwelcomes', 'Welcomes', 'boat', 'welcomes {}', "doesn't welcome {}", ['Kayaks = kayaks', 'Rowing boats = rowing boats', 'Sailing boats = sailing boats', 'Canoes = canoes', 'Paddleboards = paddleboards',
          'Pedal boats = pedal boats', 'Yachts = yachts', 'Fishing boats = fishing boats', 'Steamboats = steamboats', 'Dinghies = dinghies'], 'the lake that welcomes {}'),
        list('sledged', 'Edged with', 'shore', 'is edged with {}', "isn't edged with {}", ['Lupins = lupins', 'Willows = willows', 'Pebbles = pebbles', 'Beech trees = beech trees', 'Tussock = tussock',
          'Sand = sand', 'Ferns = ferns', 'Pine trees = pine trees', 'Flax = flax', 'Rocks = rocks'], 'the lake edged with {}'),
        list('slview', 'Looks out at', 'view', 'looks out at {}', "doesn't look out at {}", ['Glacier = a glacier', 'Volcano = a volcano', 'Waterfall = a waterfall', 'Snowy peak = a snowy peak', 'Island = an island',
          'Forest = a forest', 'Vineyard = a vineyard', 'Ski field = a ski field', 'Rock tower = a rock tower', 'Sheep farm = a sheep farm'], 'the lake that looks out at {}'),
      ] }));

    S.push(story({ id: 'steamyvalleys', group: G3, title: 'The Steaming Valleys', personName: 'Valley', entity: 'valley', entities: 'valleys', copula: 'is', ownNames: true,
      names: ['Ashby Valley', 'Bramble Valley', 'Cloudy Valley', 'Drizzle Valley', 'Ember Valley', 'Fizz Valley', 'Glow Valley', 'Hush Valley', 'Inkpot Valley', 'Jolly Valley'],
      intro: n => `${Cap(WORDS[n])} steaming valleys lie in the middle of the North Island of New Zealand, where hot water bubbles and puffs out of the ground.`,
      anchor: count({ id: 'mudpools', name: 'Hottest pool', noun: 'temperature', start: 40, step: 10, fmt: v => v + '°C', who: 'bubbles at {} degrees', neg: "doesn't bubble at {} degrees", less: 'is cooler than', more: 'is hotter than', by: d => `is ${d} degrees hotter than`, subj: 'the valley that bubbles at {} degrees' }),
      lists: [
        list('svboasts', 'Boasts', 'feature', 'boasts {}', "doesn't boast {}", ['Geyser = a geyser', 'Hot spring = a hot spring', 'Silica terrace = a silica terrace', 'Crater lake = a crater lake', 'Steam vent = a steam vent',
          'Warm stream = a warm stream', 'Mirror lake = a mirror lake', 'Boardwalk = a boardwalk', 'Lookout = a lookout', 'Steamy cave = a steamy cave'], 'the valley that boasts {}'),
        list('svsmells', 'Smells of', 'smell', 'smells of {}', "doesn't smell of {}", ['Rotten eggs = rotten eggs', 'Pine needles = pine needles', 'Wet moss = wet moss', 'Woodsmoke = woodsmoke', 'Rain = rain',
          'Mint = mint', 'Fresh bread = fresh bread', 'Hot chips = hot chips', 'Honey = honey', 'Lemon = lemon'], 'the valley that smells of {}'),
        list('svtinted', 'Tinted', 'colour', 'is tinted {}', "isn't tinted {}", ['Orange', 'Yellow', 'Green', 'Turquoise', 'Pink',
          'Purple', 'Silver', 'White', 'Rust', 'Gold'], 'the valley tinted {}'),
      ] }));

    S.push(story({ id: 'kiwifruitpickers', group: G3, title: 'The Kiwifruit Pickers', personName: 'Picker', entity: 'picker', entities: 'pickers',
      intro: n => `${Cap(WORDS[n])} pickers worked in the kiwifruit orchards of the Bay of Plenty, New Zealand, gathering the fuzzy brown fruit.`,
      anchor: C('bins', 'Bins', 2, 1, 'filled', "didn't fill", 'bins', 'bin'),
      lists: [
        list('kpbag', 'In the bag', 'surprise', 'discovered {} in a picking bag', "didn't discover {} in a picking bag", ['Lost glove = a lost glove', 'Sleepy kitten = a sleepy kitten', 'Teaspoon = a teaspoon', 'Snail = a snail', 'Love letter = a love letter',
          'Toy car = a toy car', 'Bus ticket = a bus ticket', 'Odd sock = an odd sock', 'Harmonica = a harmonica', 'Alarm clock = an alarm clock'], 'the picker who discovered {} in a picking bag'),
        list('kpworked', 'Worked', 'orchard spot', 'worked {}', "didn't work {}", ['Shed = near a shed', 'Pond = beside a pond', 'Hill = on a hill', 'Road = by a road', 'Windbreak = by a windbreak',
          'Stream = near a stream', 'Barn = behind a barn', 'Hedge = along a hedge', 'Fence = along a fence', 'Gully = in a gully'], 'the picker who worked {}'),
        list('kpmunched', 'Felt like', 'what the fruit felt like', 'said kiwifruit felt like {}', "didn't say kiwifruit felt like {}", ['Sleeping mouse = a sleeping mouse', "Bear's nose = a bear's nose", 'Tennis ball = a tennis ball', "Grandad's chin = a grandad's chin", 'Old carpet = an old carpet',
          "Teddy's ear = a teddy's ear", 'Fuzzy slipper = a fuzzy slipper', 'Caterpillar = a caterpillar', 'Doormat = a doormat', 'Velvet cushion = a velvet cushion'], 'the picker who said kiwifruit felt like {}'),
      ] }));

    S.push(story({ id: 'musselfarmers', group: G3, title: 'The Mussel Farmers', personName: 'Farmer', entity: 'farmer', entities: 'farmers',
      intro: n => `${Cap(WORDS[n])} mussel farmers worked in the sheltered sounds at the top of the South Island of New Zealand, growing mussels on long ropes in the sea.`,
      anchor: clock({ id: 'ropes', name: 'Set off', start: 300, step: 15, verb: 'set off', base: 'set off' }),
      lists: [
        list('mfboat', 'Boat', 'boat', 'skippered {}', "didn't skipper {}", ['Mussel Bound = Mussel Bound', 'Wet Socks = Wet Socks', 'Old Grumbler = Old Grumbler', 'Pearl Diver = Pearl Diver', 'Soggy Crumpet = Soggy Crumpet',
          'Lucky Barnacle = Lucky Barnacle', 'Tide and Seek = Tide and Seek', 'Knot Yet = Knot Yet', 'Full of Beans = Full of Beans', 'Chips Ahead = Chips Ahead'], 'the farmer who skippered {}'),
        list('mfspotted', 'Spotted', 'sea animal', 'spotted {}', "didn't spot {}", ['Dolphin = a dolphin', 'Seal = a seal', 'Little penguin = a little penguin', 'Gannet = a gannet', 'Albatross = an albatross',
          'Gull = a gull', 'Tern = a tern', 'Oystercatcher = an oystercatcher', 'Sea lion = a sea lion', 'Heron = a heron'], 'the farmer who spotted {}'),
        list('mfgloves', 'Found', 'find', 'found {} on a rope', "didn't find {} on a rope", ['Old boot = an old boot', 'Starfish = a starfish', 'Brass bell = a brass bell', 'Lost hat = a lost hat', 'Tiny crab = a tiny crab',
          'Bucket = a bucket', 'Flipper = a flipper', 'Kettle = a kettle', 'Umbrella = an umbrella', 'Deckchair = a deckchair'], 'the farmer who found {} on a rope'),
      ] }));

    S.push(story({ id: 'manukabees', group: G3, title: 'The Manuka Beekeepers', personName: 'Beekeeper', entity: 'beekeeper', entities: 'beekeepers',
      intro: n => `${Cap(WORDS[n])} beekeepers looked after hives on the hills of New Zealand, where bees buzz among the white flowers of the manuka bushes.`,
      anchor: C('jars', 'Jars', 20, 10, 'filled', "didn't fill", 'jars', 'jar'),
      lists: [
        list('mbhives', 'Hives', 'hive colour', 'painted {} hives', "didn't paint {} hives", COLN, 'the beekeeper who painted {} hives'),
        list('mbhat', 'Calmed bees by', 'way to calm bees', 'calmed bees by {}', "didn't calm bees by {}", ['Humming softly = humming softly', 'Reading aloud = reading aloud', 'Walking slowly = walking slowly', 'Telling jokes = telling jokes', 'Whispering = whispering',
          'Playing a harp = playing a harp', 'Standing still = standing still', 'Reciting poems = reciting poems', 'Counting sheep = counting sheep', 'Saying please = saying please'], 'the beekeeper who calmed bees by {}'),
        list('mbsold', 'Sold honey to', 'shop', 'sold honey to {}', "didn't sell honey to {}", ['Bakery = a bakery', 'Cafe = a cafe', 'Market = a market', 'Corner shop = a corner shop', 'Farm shop = a farm shop',
          'Deli = a deli', 'Hotel = a hotel', 'School = a school', 'Chemist = a chemist', 'Garden centre = a garden centre'], 'the beekeeper who sold honey to {}'),
      ] }));

    // ---------- Pacific islands (31-40) ----------
    const G4 = 'Pacific islands';

    S.push(story({ id: 'aitutaki', group: G4, title: 'The Aitutaki Lagoon Trip',
      intro: n => `${childN(n)} cruised across the turquoise lagoon of Aitutaki in the Cook Islands, hopping between tiny islands of white sand.`,
      anchor: C('islets', 'Islets', 2, 1, 'visited', "didn't visit", 'islets', 'islet'),
      lists: [
        list('alsaw', 'Saw', 'sea creature', 'saw {}', "didn't see {}", ['Turtle = a turtle', 'Parrotfish = a parrotfish', 'Giant clam = a giant clam', 'Starfish = a starfish', 'Clownfish = a clownfish',
          'Sea cucumber = a sea cucumber', 'Angelfish = an angelfish', 'Crab = a crab', 'Butterflyfish = a butterflyfish', 'Sea urchin = a sea urchin']),
        list('alhat', 'Drew', 'sand drawing', 'drew {} in the sand', "didn't draw {} in the sand", ['Treasure map = a treasure map', 'Huge foot = a huge foot', 'Smiley face = a smiley face', 'Maze = a maze', 'Spiral = a spiral',
          'Sleeping cat = a sleeping cat', 'Wonky heart = a wonky heart', 'Rocket = a rocket', 'Castle = a castle', 'Dragon = a dragon']),
        list('allunch', 'Lunch', 'lunch', 'ate {} for lunch', "didn't eat {} for lunch", ['Grilled fish = grilled fish', 'Coconut rice = coconut rice', 'Taro chips = taro chips', 'Pineapple = pineapple', 'Papaya = papaya',
          'Skewers = chicken skewers', 'Salad = a salad', 'Breadfruit = breadfruit chips', 'Mango = mango', 'Pancakes = banana pancakes']),
      ] }));

    S.push(story({ id: 'clearkayak', group: G4, title: 'The Clear Kayak Day',
      intro: n => `${childN(n)} paddled see-through kayaks on a lagoon in Moorea, French Polynesia, watching the coral glide by beneath them.`,
      anchor: C('turtles', 'Turtles', 2, 1, 'counted', "didn't count", 'turtles', 'turtle'),
      lists: [
        list('ckspotted', 'Spotted', 'fish', 'spotted {} fish', "didn't spot {} fish", ['Grumpy = a grumpy', 'Shy = a shy', 'Stripy = a stripy', 'Bossy = a bossy', 'Sleepy = a sleepy',
          'Tiny = a tiny', 'Nosy = a nosy', 'Flat = a flat', 'Spiky = a spiky', 'Shiny = a shiny']),
        list('ckpaddle', 'Dodged', 'obstacle', 'dodged {}', "didn't dodge {}", ['Big rock = a big rock', 'Buoy = a buoy', 'Sandbank = a sandbank', 'Swimmer = a swimmer', 'Floating log = a floating log',
          'Mooring rope = a mooring rope', 'Wooden post = a wooden post', 'Paddleboarder = a paddleboarder', 'Palm leaf = a palm leaf', 'Beach ball = a beach ball']),
        list('cktasted', 'Tasted', 'treat', 'tasted {}', "didn't taste {}", ['Coconut ice = coconut ice cream', 'Custard = vanilla custard', 'Pineapple juice = pineapple juice', 'Mango sorbet = mango sorbet', 'Banana bread = banana bread',
          'Coconut cake = coconut cake', 'Lime pie = lime pie', 'Papaya = papaya', 'Crepe = a crepe', 'Waffle = a waffle']),
      ] }));

    S.push(story({ id: 'samoafalls', group: G4, title: 'The Samoan Waterfall Pools',
      intro: n => `${childN(n)} explored the green hills of Samoa, splashing in cool pools at the foot of tall waterfalls.`,
      anchor: C('pools', 'Pools', 2, 1, 'tried', "didn't try", 'pools', 'pool'),
      lists: [
        list('sfspotted', 'Spotted', 'animal', 'spotted {}', "didn't spot {}", ['Flying fox = a flying fox', 'Gecko = a gecko', 'Butterfly = a butterfly', 'Dragonfly = a dragonfly', 'Kingfisher = a kingfisher',
          'Pigeon = a pigeon', 'Hermit crab = a hermit crab', 'Shrimp = a shrimp', 'Lizard = a lizard', 'Snail = a snail']),
        list('sfgoggles', 'Splashed like', 'splash', 'splashed like {}', "didn't splash like {}", ['Frog = a frog', 'Puppy = a puppy', 'Duck = a duck', 'Baby elephant = a baby elephant', 'Washing machine = a washing machine',
          'Dolphin = a dolphin', 'Hippo = a hippo', 'Electric whisk = an electric whisk', 'Walrus = a walrus', 'Paddle steamer = a paddle steamer']),
        list('sfshared', 'Shared', 'snack', 'shared {}', "didn't share {}", ['Coconut = a coconut', 'Banana = a banana', 'Pineapple = a pineapple', 'Papaya = a papaya', 'Crackers = crackers',
          'Passionfruit = a passionfruit', 'Mango = a mango', 'Taro chips = taro chips', 'Starfruit = a starfruit', 'Guava = a guava']),
      ] }));

    S.push(story({ id: 'rarotongacooking', group: G4, title: 'The Rarotonga Cooking Class',
      intro: n => `${childN(n)} joined a cooking class on Rarotonga in the Cook Islands, grating coconuts and wrapping food in banana leaves.`,
      anchor: C('dishes', 'Dishes', 2, 1, 'cooked', "didn't cook", 'dishes', 'dish'),
      lists: [
        list('rcchopped', 'Chopped', 'ingredient', 'chopped {}', "didn't chop {}", ['Papaya = papaya', 'Taro = taro', 'Spinach = spinach', 'Onion = onion', 'Garlic = garlic',
          'Tomato = tomato', 'Pumpkin = pumpkin', 'Sweet potato = sweet potato', 'Cucumber = cucumber', 'Spring onion = spring onion']),
        list('rcapron', 'Coconut on', 'mess', 'got coconut on {}', "didn't get coconut on {}", ['Ceiling = a ceiling', 'Cat = a cat', 'Radio = a radio', 'Clock = a clock', 'Window = a window',
          'Teacher = a teacher', 'Lampshade = a lampshade', 'Shoe = a shoe', 'Cookbook = a cookbook', 'Curtain = a curtain']),
        list('rcsipped', 'Called dinner', 'word for dinner', 'called dinner {}', "didn't call dinner {}", ['Yummy = yummy', 'Slimy = slimy', 'Crunchy = crunchy', 'Too green = too green', 'Wobbly = wobbly',
          'Spicy = spicy', 'Perfect = perfect', 'Smoky = smoky', 'Sticky = sticky', 'Rather odd = rather odd']),
      ] }));

    S.push(story({ id: 'blowholes', group: G4, title: 'The Blowhole Coast',
      intro: n => `${childN(n)} walked along the rocky coast of Tonga and guessed how high the water would shoot out of the holes in the rock.`,
      anchor: count({ id: 'sprays', name: 'Highest spray', noun: 'guess', start: 10, step: 5, fmt: v => v + ' m', who: 'guessed {} metres', neg: "didn't guess {} metres", less: 'guessed lower than', more: 'guessed higher than', by: d => `guessed ${d} metres higher than` }),
      lists: [
        list('bhsandals', 'Soaked', 'thing soaked', 'had {} soaked by a spray', "didn't have {} soaked by a spray", ['Hat = a hat', 'Sandwich = a sandwich', 'Map = a map', 'Clean shirt = a clean shirt', 'Rucksack = a rucksack',
          'Comic = a comic', 'Left sock = a left sock', 'Picnic rug = a picnic rug', 'Teddy = a teddy', 'Notebook = a notebook']),
        list('bhfound', 'Found', 'find', 'found {}', "didn't find {}", ['Shell = a shell', 'Coral = a piece of coral', 'Pebble = a pebble', 'Sea glass = sea glass', 'Driftwood = driftwood',
          'Feather = a feather', 'Cowrie = a cowrie shell', 'Seaweed = seaweed', 'Pumice = pumice', 'Sand dollar = a sand dollar']),
        list('bhspotted', 'Spotted', 'sight', 'spotted {}', "didn't spot {}", ['Whale = a whale out at sea', 'Dolphin = a dolphin', 'Fishing boat = a fishing boat', 'Rainbow = a rainbow', 'Seabird = a seabird',
          'Turtle = a turtle', 'Lighthouse = a lighthouse', 'Island = an island', 'Yacht = a yacht', 'Kite = a kite']),
      ] }));

    S.push(story({ id: 'lagoonislets', group: G4, title: 'The Lagoon Islets', personName: 'Islet', entity: 'islet', entities: 'islets', copula: 'is', ownNames: true,
      names: ['Azure Islet', 'Blossom Islet', 'Cloud Islet', 'Dreamy Islet', 'Eggshell Islet', 'Frangipani Islet', 'Gentle Islet', 'Halo Islet', 'Indigo Islet', 'Jolly Islet'],
      intro: n => `${Cap(WORDS[n])} tiny islets ring a calm lagoon in French Polynesia, each a circle of white sand around a clump of palm trees.`,
      anchor: H('palms', 'Palm trees', 2, 'palm trees', 'palm tree', 'the islet with {} palm trees'),
      lists: [
        list('lishelters', 'Shelters', 'wildlife', 'shelters {}', "doesn't shelter {}", ['Terns = terns', 'Noddies = noddies', 'Frigatebirds = frigatebirds', 'Herons = herons', 'Turtles = turtles',
          'Gulls = gulls', 'Petrels = petrels', 'Tropicbirds = tropicbirds', 'Sandpipers = sandpipers', 'Plovers = plovers'], 'the islet that shelters {}'),
        list('liboasts', 'Boasts', 'feature', 'boasts {}', "doesn't boast {}", ['Sandbar = a sandbar', 'Hammock = a hammock', 'Picnic hut = a picnic hut', 'Jetty = a jetty', 'Coral garden = a coral garden',
          'Rope swing = a rope swing', 'Rock pool = a rock pool', 'Lookout = a lookout', 'Old anchor = an old anchor', 'Shell beach = a shell beach'], 'the islet that boasts {}'),
        list('livisited', 'Visited by', 'visitor', 'is visited by {}', "isn't visited by {}", ['Kayakers = kayakers', 'Snorkellers = snorkellers', 'Picnickers = picnickers', 'Painters = painters', 'Fishers = fishers',
          'Paddleboarders = paddleboarders', 'Birdwatchers = birdwatchers', 'Photographers = photographers', 'Swimmers = swimmers', 'Sailors = sailors'], 'the islet visited by {}'),
      ] }));

    S.push(story({ id: 'islandmarkets', group: G4, title: 'The Island Markets', personName: 'Market', entity: 'market', entities: 'markets', copula: 'is', ownNames: true,
      names: ['Anchor Market', 'Breeze Market', 'Cove Market', 'Dolphin Market', 'Evening Star Market', 'Firefly Market', 'Gecko Market', 'Harbour Market', 'Ivory Market', 'Jade Market'],
      intro: n => `${Cap(WORDS[n])} lively markets set up by the harbours of Fiji, piled high with fruit, flowers and fresh fish.`,
      anchor: count({ id: 'stalls', name: 'Opens', noun: 'opening time', start: 300, step: 30, fmt: TIME, say: TIME, who: 'opens at {}', neg: "doesn't open at {}", less: 'opens earlier than', more: 'opens later than', by: d => `opens ${d} minutes later than`, subj: 'the market that opens at {}' }),
      lists: [
        list('imsells', 'Sells', 'fruit', 'sells {}', "doesn't sell {}", ['Papayas = papayas', 'Mangoes = mangoes', 'Bananas = bananas', 'Pineapples = pineapples', 'Coconuts = coconuts',
          'Breadfruit = breadfruit', 'Watermelons = watermelons', 'Limes = limes', 'Passionfruit = passionfruit', 'Avocados = avocados'], 'the market that sells {}'),
        list('imsits', 'Sits beneath', 'shade', 'sits beneath {}', "doesn't sit beneath {}", ['Mango trees = mango trees', 'Palm trees = palm trees', 'Umbrellas = umbrellas', 'Awnings = awnings', 'Big sails = big sails',
          'Tarpaulins = tarpaulins', 'Fig trees = fig trees', 'Parasols = parasols', 'Canvas roof = a canvas roof', 'Tin roof = a tin roof'], 'the market beneath {}'),
        list('imrings', 'Rings with', 'sound', 'rings with {}', "doesn't ring with {}", ['Guitar music = guitar music', 'Laughter = laughter', 'Bells = bells', 'Radios = radios', 'Whistles = whistles',
          'Drums = drums', 'Singing = singing', 'Gull cries = gull cries', 'Clapping = clapping', 'Chatter = chatter'], 'the market that rings with {}'),
      ] }));

    S.push(story({ id: 'lagoonguides', group: G4, title: 'The Lagoon Guides', personName: 'Guide', entity: 'guide', entities: 'guides',
      intro: n => `${Cap(WORDS[n])} guides took visitors out on the lagoon at Bora Bora, French Polynesia, showing them coral gardens and shoals of bright fish.`,
      anchor: C('trips', 'Trips', 2, 1, 'led', "didn't lead", 'trips', 'trip'),
      lists: [
        list('lgboat', 'Jokes about', 'joke', 'told jokes about {}', "didn't tell jokes about {}", ['Crabs = crabs', 'Seasick sailors = seasick sailors', 'Lost flip-flops = lost flip-flops', 'Sleepy snails = sleepy snails', 'Pirates = pirates',
          'Coconuts = coconuts', 'Wobbly boats = wobbly boats', 'Pink noses = pink noses', 'Socks = socks', 'Grumpy gulls = grumpy gulls'], 'the guide who told jokes about {}'),
        list('lgpointed', 'Pointed out', 'sight', 'pointed out {}', "didn't point out {}", ['Turtle = a turtle', 'Coral garden = a coral garden', 'Giant clam = a giant clam', 'Parrotfish = a parrotfish', 'Starfish = a starfish',
          'Sandbar = a sandbar', 'Clownfish = a clownfish', 'Sea cucumber = a sea cucumber', 'Octopus = an octopus', 'Angelfish = an angelfish'], 'the guide who pointed out {}'),
        list('lggrilled', 'Grilled', 'lunch', 'grilled {} for lunch', "didn't grill {} for lunch", ['Fish = fish', 'Chicken = chicken', 'Prawns = prawns', 'Sausages = sausages', 'Corn = corn',
          'Pineapple = pineapple', 'Tuna = tuna', 'Vegetables = vegetables', 'Sweet potato = sweet potato', 'Squid = squid'], 'the guide who grilled {} for lunch'),
      ] }));

    S.push(story({ id: 'pineapplegrowers', group: G4, title: 'The Pineapple Growers', personName: 'Grower', entity: 'grower', entities: 'growers',
      intro: n => `${Cap(WORDS[n])} growers looked after pineapple fields on the green slopes of Moorea, French Polynesia, below tall jagged mountains.`,
      anchor: C('crates', 'Crates', 2, 1, 'packed', "didn't pack", 'crates', 'crate'),
      lists: [
        list('pghat', 'Scared birds with', 'bird scarer', 'scared birds with {}', "didn't scare birds with {}", ['Tin lids = tin lids', 'Bad singing = bad singing', 'Old kite = an old kite', 'Toy owl = a toy owl', 'Scarecrow = a scarecrow',
          'Loud drum = a loud drum', 'Shiny ribbon = a shiny ribbon', 'Wobbly dance = a wobbly dance', 'Wind chimes = wind chimes', 'Football rattle = a football rattle'], 'the grower who scared birds with {}'),
        list('pgsold', 'Sold to', 'buyer', 'sold pineapples to {}', "didn't sell pineapples to {}", ['Juice factory = a juice factory', 'Market = a market', 'Hotel = a hotel', 'Cafe = a cafe', 'Bakery = a bakery',
          'School = a school', 'Cargo ship = a cargo ship', 'Shop = a shop', 'Restaurant = a restaurant', 'Ice cream shop = an ice cream shop'], 'the grower who sold pineapples to {}'),
        list('pgcarried', 'Best one like', 'pineapple look', 'said one pineapple looked like {}', "didn't say one pineapple looked like {}", ['Grumpy king = a grumpy king', 'Punk rocker = a punk rocker', 'Hedgehog = a hedgehog', 'Table lamp = a table lamp', 'Spiky teacher = a spiky teacher',
          'Tiny palm tree = a tiny palm tree', 'Rocket = a rocket', 'Frog prince = a frog prince', 'Startled parrot = a startled parrot', 'Fancy vase = a fancy vase'], 'the grower who said one pineapple looked like {}'),
      ] }));

    S.push(story({ id: 'islandicecream', group: G4, title: 'The Island Ice Cream Makers', personName: 'Maker', entity: 'maker', entities: 'makers',
      intro: n => `${Cap(WORDS[n])} ice cream makers ran little shops on Rarotonga in the Cook Islands, churning ice cream from island fruit.`,
      anchor: C('tubs', 'Tubs', 2, 1, 'churned', "didn't churn", 'tubs', 'tub'),
      lists: [
        list('icinvented', 'Flavour', 'flavour', 'invented {} flavour', "didn't invent {} flavour", ['Mango = a mango', 'Coconut = a coconut', 'Passionfruit = a passionfruit', 'Pineapple = a pineapple', 'Banana = a banana',
          'Vanilla = a vanilla', 'Lime = a lime', 'Papaya = a papaya', 'Guava = a guava', 'Starfruit = a starfruit'], 'the maker who invented {} flavour'),
        list('iccones', 'Cones', 'cone', 'served {} cones', "didn't serve {} cones", ['Waffle = waffle', 'Sugar = sugar', 'Chocolate = chocolate', 'Rainbow = rainbow', 'Wafer = wafer',
          'Mini = mini', 'Giant = giant', 'Dipped = dipped', 'Sprinkled = sprinkled', 'Nutty = nutty'], 'the maker who served {} cones'),
        list('icshop', 'Regretted', 'flavour that went wrong', 'regretted {} flavour', "didn't regret {} flavour", ['Onion = an onion', 'Toothpaste = a toothpaste', 'Seaweed = a seaweed', 'Cheese = a cheese', 'Mustard = a mustard',
          'Sardine = a sardine', 'Cabbage = a cabbage', 'Gravy = a gravy', 'Beetroot = a beetroot', 'Pickle = a pickle'], 'the maker who regretted {} flavour'),
      ] }));

    // ---------- On the move (41-50) ----------
    const G5 = 'On the move';

    S.push(story({ id: 'milfordcruise', group: G5, title: 'The Milford Sound Cruise',
      intro: n => `${childN(n)} cruised along Milford Sound in New Zealand, between steep green cliffs where waterfalls tumble straight into the sea.`,
      anchor: C('waterfalls', 'Waterfalls', 3, 1, 'counted', "didn't count", 'waterfalls', 'waterfall'),
      lists: [
        list('mcspotted', 'Spotted', 'animal', 'spotted {}', "didn't spot {}", ['Seal = a seal', 'Dolphin = a dolphin', 'Penguin = a penguin', 'Albatross = an albatross', 'Kea = a kea',
          'Gull = a gull', 'Tern = a tern', 'Heron = a heron', 'Cormorant = a cormorant', 'Gannet = a gannet']),
        list('mcraincoat', 'Caught spray in', 'thing for catching spray', 'caught spray in {}', "didn't catch spray in {}", ['Mug = a mug', 'Sun hat = a sun hat', 'Lunch box = a lunch box', 'Welly = a welly', 'Umbrella = an upside-down umbrella',
          'Bucket = a bucket', 'Cupped hands = cupped hands', 'Teapot = a teapot', 'Paper cup = a paper cup', 'Hood = a hood']),
        list('mcstood', 'Stood', 'spot on deck', 'stood {}', "didn't stand {}", ['Railing = by a railing', 'Bench = on a bench', 'Ladder = by a ladder', 'Window = at a window', 'Flagpole = by a flagpole',
          'Lifebelt = by a lifebelt', 'Steps = on some steps', 'Wheelhouse = near a wheelhouse', 'Lifeboat = beside a lifeboat', 'Map board = by a map board']),
      ] }));

    S.push(story({ id: 'alpinetrain', group: G5, title: 'The Alpine Train',
      intro: n => `${childN(n)} rode a scenic train across the Southern Alps of New Zealand, rattling over bridges and through mountain passes.`,
      anchor: C('tunnels', 'Tunnels', 3, 1, 'counted', "didn't count", 'tunnels', 'tunnel'),
      lists: [
        list('atgazed', 'Gazed at', 'view', 'gazed at {}', "didn't gaze at {}", ['Snowy peak = a snowy peak', 'River = a braided river', 'Waterfall = a waterfall', 'Sheep farm = a sheep farm', 'Lake = a lake',
          'Glacier = a glacier', 'Gorge = a gorge', 'Beech forest = a beech forest', 'Rainbow = a rainbow', 'Viaduct = a viaduct']),
        list('atsat', 'Sat', 'seat', 'sat {}', "didn't sit {}", ['Window = by a window', 'Aisle = by an aisle', 'Table = at a table', 'Open carriage = in an open carriage', 'Door = near a door',
          'Cafe car = in a cafe car', 'Facing back = facing backwards', 'Sofa = on a sofa seat', 'Bench = on a bench', 'Armchair = in an armchair']),
        list('atplayed', 'Played', 'game', 'played {}', "didn't play {}", ['I spy = I spy', 'Cards = cards', 'Chess = chess', 'Snap = snap', 'Draughts = draughts',
          'Dominoes = dominoes', 'Noughts = noughts and crosses', 'Twenty questions = twenty questions', 'Hangman = hangman', 'Charades = charades']),
      ] }));

    S.push(story({ id: 'harbourferry', group: G5, title: 'The Harbour Ferry Ride',
      intro: n => `${childN(n)} rode a green and yellow ferry across Sydney Harbour, Australia, passing sailing boats and the big bridge.`,
      anchor: C('wharves', 'Wharves', 2, 1, 'passed', "didn't pass", 'wharves', 'wharf'),
      lists: [
        list('hfspotted', 'Spotted', 'sight', 'spotted {}', "didn't spot {}", ['Yacht = a yacht', 'Seaplane = a seaplane', 'Kayak = a kayak', 'Tugboat = a tugboat', 'Cruise ship = a cruise ship',
          'Pelican = a pelican', 'Dolphin = a dolphin', 'Lighthouse = a lighthouse', 'Island = an island', 'Rowing boat = a rowing boat']),
        list('hflicked', 'Ice cream', 'ice cream', 'licked {} ice cream', "didn't lick {} ice cream", ['Mango = a mango', 'Vanilla = a vanilla', 'Chocolate = a chocolate', 'Strawberry = a strawberry', 'Mint = a mint',
          'Caramel = a caramel', 'Lemon = a lemon', 'Passionfruit = a passionfruit', 'Banana = a banana', 'Cookie = a cookie']),
        list('hfsat', 'Waved to', 'person', 'waved to {}', "didn't wave to {}", ['Ferry captain = a ferry captain', 'Swimming team = a swimming team', 'Window cleaner = a window cleaner', 'Bridge climber = a bridge climber', 'Fisherman = a fisherman',
          'Bride = a bride', 'Cyclist = a cyclist', 'Lifeguard = a lifeguard', 'Diver = a diver', 'Street painter = a street painter']),
      ] }));

    S.push(story({ id: 'outbacktrain', group: G5, title: 'The Train across the Outback',
      intro: n => `${childN(n)} travelled on a long train across the outback of Australia, watching the red desert roll past the windows for days.`,
      anchor: C('stations', 'Stations', 2, 1, 'visited', "didn't visit", 'stations', 'station'),
      lists: [
        list('otspotted', 'Spotted', 'animal', 'spotted {}', "didn't spot {}", ['Falcon = a falcon', 'Emu = an emu', 'Camel = a wild camel', 'Eagle = an eagle', 'Galah = a galah',
          'Lizard = a lizard', 'Cockatoo = a cockatoo', 'Brumby = a brumby', 'Crow = a crow', 'Hawk = a hawk']),
        list('otpyjamas', 'Pyjamas', 'pyjamas', 'wore {} pyjamas', "didn't wear {} pyjamas", ['Striped', 'Spotty', 'Starry', 'Moon', 'Rocket',
          'Penguin', 'Checked', 'Cloud', 'Flowery', 'Rainbow']),
        list('otread', 'Read about', 'book', 'read a book about {}', "didn't read a book about {}", ['Pirates = pirates', 'Dragons = dragons', 'Space = space', 'Robots = robots', 'Dinosaurs = dinosaurs',
          'Mermaids = mermaids', 'Knights = knights', 'Ponies = ponies', 'Volcanoes = volcanoes', 'Detectives = detectives']),
      ] }));

    S.push(story({ id: 'hilltopgondola', group: G5, title: 'The Hilltop Gondola',
      intro: n => `${childN(n)} rode a gondola up a steep hill above Queenstown, New Zealand, then timed each other racing little carts down a winding track at the top.`,
      anchor: count({ id: 'runs', name: 'Cart run', noun: 'time', start: 50, step: 5, fmt: v => v + ' secs', who: 'finished in {} seconds', neg: "didn't finish in {} seconds", less: 'was faster than', more: 'was slower than', by: d => `was ${d} seconds slower than` }),
      lists: [
        list('hgcabin', 'Shouted', 'shout', 'shouted {} on the way down', "didn't shout {} on the way down", ['Wheee = "wheee"', 'Mind out = "mind out"', "I'm winning = \"I'm winning\"", 'Faster = "faster"', 'Too fast = "too fast"',
          'Look at me = "look at me"', 'Beep beep = "beep beep"', "Where's the brake = \"where's the brake\"", 'Best day ever = "best day ever"', 'Yippee = "yippee"']),
        list('hgspotted', 'Spotted', 'sight', 'spotted {}', "didn't spot {}", ['Paraglider = a paraglider', 'Steamboat = a steamboat', 'Jet boat = a jet boat', 'Mountain biker = a mountain biker', 'Sheep = a sheep',
          'Kea = a kea', 'Plane = a plane', 'Rainbow = a rainbow', 'Yacht = a yacht', 'Balloon = a hot-air balloon']),
        list('hgtreat', 'Treat', 'treat', 'tried {} at the top', "didn't try {} at the top", ['Hot chocolate = hot chocolate', 'Ice cream = ice cream', 'Muffin = a muffin', 'Pie = a pie', 'Scone = a scone',
          'Milkshake = a milkshake', 'Fudge = fudge', 'Cookie = a cookie', 'Toastie = a toastie', 'Lolly cake = lolly cake']),
      ] }));

    S.push(story({ id: 'supplyboats', group: G5, title: 'The Island Supply Boats', personName: 'Boat', entity: 'boat', entities: 'boats', copula: 'is', ownNames: true,
      names: ['Albatross', 'Blue Lagoon', 'Coral Queen', 'Drifting Star', 'Evening Tide', 'Flying Fish', 'Golden Gull', 'Happy Wave', 'Island Spirit', 'Jolly Pelican'],
      intro: n => `${Cap(WORDS[n])} little supply boats sail between the islands of Fiji, carrying whatever the islands need.`,
      anchor: count({ id: 'lifeboats', name: 'Trip', noun: 'length of trip', start: 2, step: 1, fmt: v => v + ' days', who: 'sails for {} days', neg: "doesn't sail for {} days", less: 'sails for fewer days than', more: 'sails for more days than', by: d => `sails for ${WORDS[d]} more day${s_(d)} than`, subj: 'the boat that sails for {} days' }),
      lists: [
        list('sbcarries', 'Carries', 'cargo', 'carries {}', "doesn't carry {}", ['Rice = rice', 'Flour = flour', 'Mail = mail', 'Fuel = fuel', 'Tinned food = tinned food',
          'School books = school books', 'Bicycles = bicycles', 'Timber = timber', 'Water tanks = water tanks', 'Chickens = chickens'], 'the boat that carries {}'),
        list('sbpainted', "Ship's pet", "ship's pet", 'keeps {} on board', "doesn't keep {} on board", ['One-eyed cat = a one-eyed cat', 'Talking parrot = a talking parrot', 'Sleepy dog = a sleepy dog', 'Goat = a goat', 'Tortoise = a tortoise',
          'Duck = a duck', 'Hermit crab = a hermit crab', 'Singing canary = a singing canary', 'Hamster = a hamster', 'Piglet = a piglet'], 'the boat that keeps {} on board'),
        list('sbcalls', 'Calls at', 'stop', 'calls at {}', "doesn't call at {}", ['Atoll = an atoll', 'Volcanic isle = a volcanic island', 'Reef island = a reef island', 'Harbour town = a harbour town', 'Fishing village = a fishing village',
          'Coconut island = a coconut island', 'Pearl farm = a pearl farm', 'Weather station = a weather station', 'School = an island school', 'Airstrip = an airstrip'], 'the boat that calls at {}'),
      ] }));

    S.push(story({ id: 'roadtrains', group: G5, title: 'The Outback Road Trains', personName: 'Road train', entity: 'road train', entities: 'road trains', copula: 'is', ownNames: true,
      names: ['Atlas', 'Bandicoot', 'Comet', 'Drover', 'Emu Express', 'Firebird', 'Goanna', 'Highway Star', 'Iron Horse', 'Juniper'],
      intro: n => `${Cap(WORDS[n])} road trains, giant lorries pulling a long line of trailers, rumble along the empty outback roads of Australia.`,
      anchor: H('trailers', 'Trailers', 2, 'trailers', 'trailer', 'the road train with {} trailers'),
      lists: [
        list('rthauls', 'Hauls', 'load', 'hauls {}', "doesn't haul {}", ['Cattle = cattle', 'Hay = hay', 'Fuel = fuel', 'Water = water', 'Melons = melons',
          'Grain = grain', 'Mail = mail', 'Cars = cars', 'Timber = timber', 'Sheep = sheep'], 'the road train that hauls {}'),
        list('rtcab', 'On the bonnet', 'mascot', 'wears {} on its bonnet', "doesn't wear {} on its bonnet", ['Singing fish = a singing fish', 'Plastic emu = a plastic emu', 'Garden gnome = a garden gnome', 'Toy rocket = a toy rocket', 'Teddy = a teddy',
          'Golden boot = a golden boot', 'Lucky horseshoe = a lucky horseshoe', 'Wooden spoon = a wooden spoon', 'Giant pencil = a giant pencil', 'Stuffed parrot = a stuffed parrot'], 'the road train with {} on its bonnet'),
        list('rtstops', 'Stops at', 'stop', 'stops at {}', "doesn't stop at {}", ['Roadhouse = a roadhouse', 'Farm = a farm', 'Mine = a mine', 'Little town = a little town', 'Petrol station = a petrol station',
          'Truck stop = a truck stop', 'Rest area = a rest area', 'Port = a port', 'Depot = a depot', 'Railhead = a railhead'], 'the road train that stops at {}'),
      ] }));

    S.push(story({ id: 'mailpilots', group: G5, title: 'The Mail Plane Pilots', personName: 'Pilot', entity: 'pilot', entities: 'pilots',
      intro: n => `${Cap(WORDS[n])} pilots flew little mail planes across the outback of Queensland, Australia, landing on dirt strips to drop off letters and parcels.`,
      anchor: clock({ id: 'stations', name: 'Took off', start: 360, step: 15, verb: 'took off', base: 'take off' }),
      lists: [
        list('mpplane', 'Waited for', 'runway blocker', 'waited while {} left a runway', "didn't wait while {} left a runway", ['Emu = an emu', 'Sleeping dog = a sleeping dog', 'Flock of sheep = a flock of sheep', 'Cow = a cow', 'Family picnic = a family picnic',
          'Cricket match = a cricket match', 'Lizard = a lizard', 'Cyclist = a cyclist', 'Tumbleweed = a tumbleweed', 'Brass band = a brass band'], 'the pilot who waited while {} left a runway'),
        list('mpdelivered', 'Delivered', 'delivery', 'delivered {}', "didn't deliver {}", ['Birthday cake = a birthday cake', 'Spare tyre = a spare tyre', 'School books = school books', 'Newspapers = newspapers', 'Seeds = seeds',
          'Fan belt = a fan belt', 'Library books = library books', 'Fresh bread = fresh bread', 'Postcards = postcards', 'Football boots = football boots'], 'the pilot who delivered {}'),
        list('mpdrank', 'Thank-you', 'thank-you present', 'accepted {} as a thank-you', "didn't accept {} as a thank-you", ['Jar of jam = a jar of jam', 'Pumpkin = a pumpkin', 'Dozen eggs = a dozen eggs', 'Pot plant = a pot plant', 'Woolly scarf = a woolly scarf',
          'Lump of cheese = a lump of cheese', 'Big hug = a big hug', 'Flowers = a bunch of flowers', 'Lemon tart = a lemon tart', 'Song = a song'], 'the pilot who accepted {} as a thank-you'),
      ] }));

    S.push(story({ id: 'tramdrivers', group: G5, title: 'The Tram Drivers', personName: 'Driver', entity: 'driver', entities: 'drivers',
      intro: n => `${Cap(WORDS[n])} drivers took trams up and down the streets of Melbourne, Australia, ringing their bells at every corner.`,
      anchor: C('trips', 'Trips', 3, 1, 'made', "didn't make", 'trips', 'trip'),
      lists: [
        list('tdbell', 'Found on a seat', 'find', 'found {} on a seat', "didn't find {} on a seat", ['Roller skate = a roller skate', 'Tuba = a tuba', 'Wedding hat = a wedding hat', 'Pot plant = a pot plant', 'Single glove = a single glove',
          'Birthday card = a birthday card', 'Goldfish bowl = a goldfish bowl', 'False moustache = a false moustache', 'Wooden spoon = a wooden spoon', 'Jigsaw piece = a jigsaw piece'], 'the driver who found {} on a seat'),
        list('tdrolled', 'Rolled past', 'landmark', 'rolled past {}', "didn't roll past {}", ['Park = a park', 'Museum = a museum', 'Market = a market', 'Library = a library', 'Beach = a beach',
          'Stadium = a stadium', 'Zoo = a zoo', 'Gardens = botanic gardens', 'Pier = a pier', 'Art gallery = an art gallery'], 'the driver who rolled past {}'),
        list('tdhelped', 'Helped', 'passenger', 'helped {}', "didn't help {}", ['Shopper = a shopper', 'Student = a student', 'Grandma = a grandma', 'Tourist = a tourist', 'Musician = a musician',
          'Family = a family', 'Toddler = a toddler', 'Chef = a chef', 'Nurse = a nurse', 'Cyclist = a cyclist'], 'the driver who helped {}'),
      ] }));

    S.push(story({ id: 'jetboatdrivers', group: G5, title: 'The Jet Boat Drivers', personName: 'Driver', entity: 'driver', entities: 'drivers',
      intro: n => `${Cap(WORDS[n])} drivers whizzed jet boats along a shallow rocky river near Queenstown, New Zealand, spinning round to make their passengers squeal.`,
      anchor: C('spins', 'Spins', 3, 1, 'did', "didn't do", 'spins', 'spin'),
      lists: [
        list('jbboat', 'Warned about', 'warning', 'warned passengers about {}', "didn't warn passengers about {}", ['Wet hair = wet hair', 'Wobbly legs = wobbly legs', 'Lost hats = lost hats', 'Cold water = cold water', 'Loud squeals = loud squeals',
          'Bumpy bits = bumpy bits', 'Flying biscuits = flying biscuits', 'Sudden turns = sudden turns', 'Soggy socks = soggy socks', 'Dizzy heads = dizzy heads'], 'the driver who warned passengers about {}'),
        list('jbsunglasses', 'Splashed', 'accident', 'splashed {} by mistake', "didn't splash {} by mistake", ['Picnic = a picnic', 'Wedding party = a wedding party', 'Sleeping dog = a sleeping dog', 'Rowing team = a rowing team', 'Photographer = a photographer',
          'Painter = a painter', 'Swan = a swan', 'Choir = a choir', 'Sunbather = a sunbather', 'Newspaper reader = a newspaper reader'], 'the driver who splashed {} by mistake'),
        list('jbzoomed', 'Zoomed past', 'sight', 'zoomed past {}', "didn't zoom past {}", ['Cliff = a cliff', 'Sheep = a sheep', 'Cyclist = a cyclist', 'Bridge = a bridge', 'Kayaker = a kayaker',
          'Big rock = a big rock', 'Willow = a willow tree', 'Waterfall = a waterfall', 'Fisher = a fisher', 'Gold panner = a gold panner'], 'the driver who zoomed past {}'),
      ] }));

    return S;
  }
  // Case-number codes for these stories. FIXED FOREVER once published, like the ones in themes.js and packs 2 to 13: never change or reuse one.
  // From this pack a code mixes a letter and a digit (digits 2 to 9; never I, L, O or U), so a typed 0, 1, O, I or L can't be mistaken.
  const CODES = { reeftrip: 'A2', penguinparade: 'A3', quokkaisland: 'A4', nippers: 'A5', cherryorchard: 'A6', sandybays: 'A7', laneways: 'A8', surflifesavers: 'A9', lamingtonbakers: 'B2', fishchipcooks: 'B3',
    koalasanctuary: 'B4', wombatcentre: 'B5', sheepstation: 'B6', outbackcamp: 'B7', undergroundtown: 'B8', gorges: 'B9', gumvalleys: 'C2', wildlifecarers: 'C3', opalminers: 'C4', stationhands: 'C5',
    kiwihouse: 'C6', glowworms: 'C7', hotwaterbeach: 'C8', kaikourawhales: 'C9', abeltasman: 'D2', southernlakes: 'D3', steamyvalleys: 'D4', kiwifruitpickers: 'D5', musselfarmers: 'D6', manukabees: 'D7',
    aitutaki: 'D8', clearkayak: 'D9', samoafalls: 'E2', rarotongacooking: 'E3', blowholes: 'E4', lagoonislets: 'E5', islandmarkets: 'E6', lagoonguides: 'E7', pineapplegrowers: 'E8', islandicecream: 'E9',
    milfordcruise: 'F2', alpinetrain: 'F3', harbourferry: 'F4', outbacktrain: 'F5', hilltopgondola: 'F6', supplyboats: 'F7', roadtrains: 'F8', mailpilots: 'F9', tramdrivers: 'G2', jetboatdrivers: 'G3' };
  const api = { build, CODES };
  if (typeof module !== 'undefined' && module.exports) module.exports = api; else { root.LPPack14 = api; if (root.LPThemes && root.LPThemes.addPack) root.LPThemes.addPack(build(root.LPThemes.NAMES), CODES); }
}
LPPack14Factory(typeof self !== 'undefined' ? self : this);
