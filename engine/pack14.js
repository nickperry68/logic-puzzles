/* Children's pack 14 (begun 14 Dec 2026): Australia, New Zealand and the Pacific - Australia: cities and coast, Australia:
 * outback and wildlife, New Zealand, Pacific islands, on the move.
 * Same shape as engine/pack13.js. Outlines: project doc claude/children-pack-14-outlines.md.
 * In each group five stories have children in them (visitors, with the usual names) and five are about the place: invented
 * bays, lakes and so on, or grown-ups at work. Nothing real is measured or put in order; no clue may ever depend on knowing a fact.
 * Nothing political: settings from a news check on 14 Dec 2026 are Australia (not Bondi Beach, a year on from the shooting there),
 * New Zealand, and in the Pacific only the Cook Islands, French Polynesia (Moorea and Bora Bora), Samoa and Tonga.
 * Left out: Fiji (constitutional referendum and a general election due by February 2027), Papua New Guinea, Bougainville,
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
      anchor: C('fish', 'Fish', 3, 1, 'spotted', "didn't spot", 'fish', 'fish'),
      lists: [
        list('rtsaw', 'Also saw', 'sea creature', 'saw {}', "didn't see {}", ['Turtle = a turtle', 'Giant clam = a giant clam', 'Starfish = a starfish', 'Sea cucumber = a sea cucumber', 'Parrotfish = a parrotfish',
          'Clownfish = a clownfish', 'Sea urchin = a sea urchin', 'Crab = a crab', 'Dolphin = a dolphin', 'Octopus = an octopus']),
        list('rtfins', 'Flippers', 'flippers', 'wore {} flippers', "didn't wear {} flippers", COLN),
        list('rtlunch', 'Lunch', 'lunch', 'ate {} for lunch', "didn't eat {} for lunch", ['Sandwich = a sandwich', 'Wrap = a wrap', 'Sausage roll = a sausage roll', 'Pasta salad = pasta salad', 'Mango = a mango',
          'Meat pie = a meat pie', 'Rice salad = rice salad', 'Chicken = cold chicken', 'Pineapple = pineapple', 'Noodles = noodles']),
      ] }));

    S.push(story({ id: 'penguinparade', group: G1, title: 'The Little Penguin Parade',
      intro: n => `${childN(n)} sat on a beach on Phillip Island, Australia, at sunset and watched little penguins waddle out of the waves to their burrows.`,
      anchor: C('penguins', 'Penguins', 3, 1, 'counted', "didn't count", 'penguins', 'penguin'),
      lists: [
        list('ppcoat', 'Coat', 'coat', 'zipped up {} coat', "didn't zip up {} coat", COLA),
        list('ppdrink', 'Drink', 'drink', 'sipped {}', "didn't sip {}", ['Hot chocolate = hot chocolate', 'Tea = tea', 'Tomato soup = tomato soup', 'Apple juice = apple juice', 'Lemonade = lemonade',
          'Malted milk = malted milk', 'Ginger beer = ginger beer', 'Water = water', 'Smoothie = a smoothie', 'Lime soda = lime soda']),
        list('ppglimpsed', 'Also glimpsed', 'animal', 'glimpsed {}', "didn't glimpse {}", ['Seal = a seal', 'Wallaby = a wallaby', 'Gull = a gull', 'Rabbit = a rabbit', 'Owl = an owl',
          'Possum = a possum', 'Pelican = a pelican', 'Crab = a crab', 'Cormorant = a cormorant', 'Goose = a goose']),
      ] }));

    S.push(story({ id: 'quokkaisland', group: G1, title: 'The Quokka Island Day',
      intro: n => `${childN(n)} cycled around Rottnest Island, off Perth, Australia, where small smiley quokkas hop about between the bushes.`,
      anchor: C('quokkas', 'Quokkas', 2, 1, 'met', "didn't meet", 'quokkas', 'quokka'),
      lists: [
        list('qibike', 'Bike', 'bike', 'rode {} bike', "didn't ride {} bike", COLA),
        list('qiswam', 'Swam in', 'swimming spot', 'swam in {}', "didn't swim in {}", ['Sandy bay = a sandy bay', 'Cove = a little cove', 'Lagoon = a lagoon', 'Rock pool = a rock pool', 'Inlet = an inlet',
          'Beach pool = a beach pool', 'Channel = a calm channel', 'Harbour = a harbour', 'Reef pool = a reef pool', 'Shallow bay = a shallow bay']),
        list('qisnack', 'Snack', 'snack', 'munched {}', "didn't munch {}", ['Apple = an apple', 'Muesli bar = a muesli bar', 'Cheese = cheese', 'Grapes = grapes', 'Crackers = crackers',
          'Plum = a plum', 'Pretzels = pretzels', 'Banana = a banana', 'Popcorn = popcorn', 'Carrot sticks = carrot sticks']),
      ] }));

    S.push(story({ id: 'nippers', group: G1, title: 'The Junior Lifesaving Day',
      intro: n => `${childN(n)} spent a morning at a junior lifesaving club on a beach in Queensland, Australia, racing on the sand and learning to stay safe in the sea.`,
      anchor: C('races', 'Races', 2, 1, 'ran', "didn't run", 'races', 'race'),
      lists: [
        list('nlcap', 'Cap', 'swim cap', 'wore {} cap', "didn't wear {} cap", COLA),
        list('nllearned', 'Learned', 'skill', 'learned {}', "didn't learn {}", ['Flag signals = flag signals', 'Paddling = board paddling', 'Floating = how to float', 'Wading = wading', 'Waving = how to wave for help',
          'Diving = dolphin diving', 'Sprinting = beach sprinting', 'Rescue tube = rescue tube skills', 'Bodysurfing = bodysurfing', 'Rip spotting = rip spotting']),
        list('nlprize', 'Prize', 'prize', 'won {}', "didn't win {}", ['Medal = a medal', 'Ribbon = a ribbon', 'Badge = a badge', 'Certificate = a certificate', 'Sticker = a sticker',
          'Trophy = a little trophy', 'Pencil = a pencil', 'Sun hat = a sun hat', 'Water bottle = a water bottle', 'Towel = a beach towel']),
      ] }));

    S.push(story({ id: 'cherryorchard', group: G1, title: 'The Tasmanian Cherry Orchard',
      intro: n => `${childN(n)} picked cherries at an orchard in Tasmania, Australia, on a sunny summer day, reaching up into the low branches.`,
      anchor: C('buckets', 'Buckets', 2, 1, 'filled', "didn't fill", 'buckets', 'bucket'),
      lists: [
        list('cogathered', 'Also picked', 'fruit', 'gathered {}', "didn't gather {}", ['Apricots = apricots', 'Raspberries = raspberries', 'Plums = plums', 'Strawberries = strawberries', 'Blueberries = blueberries',
          'Apples = apples', 'Pears = pears', 'Peaches = peaches', 'Nectarines = nectarines', 'Gooseberries = gooseberries']),
        list('cohat', 'Hat', 'hat', 'put on {} hat', "didn't put on {} hat", COLA),
        list('cotreat', 'Treat', 'treat', 'enjoyed {}', "didn't enjoy {}", ['Cherry pie = cherry pie', 'Ice cream = ice cream', 'Scone = a scone', 'Muffin = a muffin', 'Lemonade = lemonade',
          'Jelly = jelly', 'Smoothie = a smoothie', 'Crumble = crumble', 'Yoghurt = yoghurt', 'Pancake = a pancake']),
      ] }));

    S.push(story({ id: 'sandybays', group: G1, title: 'The Sandy Bays', personName: 'Bay', entity: 'bay', entities: 'bays', copula: 'is', ownNames: true,
      names: ['Azure Bay', 'Bluegum Bay', 'Cockle Bay', 'Driftwood Bay', 'Echo Bay', 'Fairy Bay', 'Golden Bay', 'Honeysuckle Bay', 'Ironbark Bay', 'Jade Bay'],
      intro: n => `${Cap(WORDS[n])} sandy bays curve along the east coast of Australia, each with gentle waves and a grassy headland.`,
      anchor: H('rockpools', 'Rock pools', 2, 'rock pools', 'rock pool', 'the bay with {} rock pools'),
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
        list('lwmural', 'Mural of', 'mural', 'shows a mural of {}', "doesn't show a mural of {}", ['Koala = a koala', 'Whale = a whale', 'Robot = a robot', 'Astronaut = an astronaut', 'Octopus = an octopus',
          'Parrot = a parrot', 'Rocket = a rocket', 'Kangaroo = a kangaroo', 'Flamingo = a flamingo', 'Bicycle = a bicycle'], 'the lane with a mural of {}'),
        list('lwshop', 'Shop', 'shop', 'is home to {}', "isn't home to {}", ['Bookshop = a bookshop', 'Toy shop = a toy shop', 'Record shop = a record shop', 'Hat shop = a hat shop', 'Sweet shop = a sweet shop',
          'Bakery = a bakery', 'Florist = a florist', 'Bike shop = a bike shop', 'Kite shop = a kite shop', 'Comic shop = a comic shop'], 'the lane that is home to {}'),
        list('lwsmell', 'Smells of', 'smell', 'smells of {}', "doesn't smell of {}", ['Toast = toast', 'Cinnamon = cinnamon', 'Chocolate = chocolate', 'Pizza = pizza', 'Doughnuts = doughnuts',
          'Lemon = lemon', 'Popcorn = popcorn', 'Waffles = waffles', 'Curry = curry', 'Vanilla = vanilla'], 'the lane that smells of {}'),
      ] }));

    S.push(story({ id: 'surflifesavers', group: G1, title: 'The Surf Lifesavers', personName: 'Lifesaver', entity: 'lifesaver', entities: 'lifesavers',
      intro: n => `${Cap(WORDS[n])} surf lifesavers kept watch over a busy beach in New South Wales, Australia, ready to help anyone in trouble in the waves.`,
      anchor: C('swimmers', 'Swimmers', 3, 1, 'helped', "didn't help", 'swimmers', 'swimmer'),
      lists: [
        list('slflags', 'Flags', 'flag colour', 'put up {} flags', "didn't put up {} flags", COLN, 'the lifesaver who put up {} flags'),
        list('slwatched', 'Watched from', 'lookout', 'watched from {}', "didn't watch from {}", ['Tower = a tower', 'Buggy = a beach buggy', 'Paddle board = a paddle board', 'Jet ski = a jet ski', 'Rock = a rock',
          'Dune = a dune', 'Tall chair = a tall chair', 'Rescue boat = a rescue boat', 'Clubhouse = a clubhouse', 'Headland = a headland'], 'the lifesaver who watched from {}'),
        list('slsnack', 'Snack', 'snack', 'snacked on {}', "didn't snack on {}", ['Banana = a banana', 'Muesli bar = a muesli bar', 'Apple = an apple', 'Sandwich = a sandwich', 'Pear = a pear',
          'Watermelon = watermelon', 'Rice cake = a rice cake', 'Nuts = nuts', 'Yoghurt = yoghurt', 'Grapes = grapes'], 'the lifesaver who snacked on {}'),
      ] }));

    S.push(story({ id: 'lamingtonbakers', group: G1, title: 'The Lamington Bakers', personName: 'Baker', entity: 'baker', entities: 'bakers',
      intro: n => `${Cap(WORDS[n])} bakers worked in a little bakery in Brisbane, Australia, dipping squares of sponge cake in chocolate and rolling them in coconut.`,
      anchor: C('trays', 'Trays', 2, 1, 'finished', "didn't finish", 'trays', 'tray'),
      lists: [
        list('lbfilling', 'Filling', 'filling', 'added {} filling', "didn't add {} filling", ['Jam = a jam', 'Cream = a cream', 'Lemon = a lemon', 'Strawberry = a strawberry', 'Raspberry = a raspberry',
          'Passionfruit = a passionfruit', 'Custard = a custard', 'Mango = a mango', 'Caramel = a caramel', 'Cherry = a cherry'], 'the baker who added {} filling'),
        list('lbapron', 'Apron', 'apron', 'wore {} apron', "didn't wear {} apron", COLA, 'the baker who wore {} apron'),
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
        list('fcsign', 'Sign', 'sign', 'hung up {} sign', "didn't hang up {} sign", COLA, 'the cook who hung up {} sign'),
      ] }));

    // ---------- Australia: outback and wildlife (11-20) ----------
    const G2 = 'Australia: outback and wildlife';

    S.push(story({ id: 'koalasanctuary', group: G2, title: 'The Koala Sanctuary',
      intro: n => `${childN(n)} visited a koala sanctuary near Brisbane, Australia, where sleepy koalas cling to the branches of gum trees.`,
      anchor: C('koalas', 'Koalas', 3, 1, 'counted', "didn't count", 'koalas', 'koala'),
      lists: [
        list('ksfed', 'Fed', 'animal fed', 'fed {}', "didn't feed {}", ['Kangaroo = a kangaroo', 'Wallaby = a wallaby', 'Emu = an emu', 'Duck = a duck', 'Lorikeet = a lorikeet',
          'Goat = a goat', 'Sheep = a sheep', 'Pademelon = a pademelon', 'Possum = a possum', 'Cockatoo = a cockatoo']),
        list('ksphoto', 'Photographed', 'animal photographed', 'photographed {}', "didn't photograph {}", ['Wombat = a wombat', 'Platypus = a platypus', 'Echidna = an echidna', 'Kookaburra = a kookaburra', 'Owl = an owl',
          'Turtle = a turtle', 'Frog = a frog', 'Lizard = a lizard', 'Bilby = a bilby', 'Pelican = a pelican']),
        list('ksbadge', 'Badge', 'badge', 'bought {} badge', "didn't buy {} badge", ['Gum leaf = a gum leaf', 'Star = a star', 'Heart = a heart', 'Rainbow = a rainbow', 'Sun = a sun',
          'Flower = a flower', 'Moon = a moon', 'Paw print = a paw print', 'Tree = a tree', 'Wave = a wave']),
      ] }));

    S.push(story({ id: 'wombatcentre', group: G2, title: 'The Wombat Rescue Centre',
      intro: n => `${childN(n)} spent a day helping at a wildlife rescue centre in Victoria, Australia, where orphaned wombats and joeys are looked after.`,
      anchor: C('bottles', 'Bottles', 2, 1, 'mixed', "didn't mix", 'bottles', 'bottle'),
      lists: [
        list('wcjob', 'Job', 'job', 'helped with {}', "didn't help with {}", ['Sweeping = sweeping', 'Weighing = weighing', 'Washing bowls = washing bowls', 'Cutting grass = cutting grass', 'Raking = raking leaves',
          'Water dishes = filling water dishes', 'Bedding = fresh bedding', 'Laundry = laundry', 'Painting signs = painting signs', 'Feeding time = feeding time']),
        list('wcnamed', 'Named', 'animal named', 'named {}', "didn't name {}", ['Wombat = a baby wombat', 'Kangaroo = a kangaroo joey', 'Possum = a possum', 'Wallaby = a wallaby', 'Fruit bat = a fruit bat',
          'Echidna = an echidna', 'Magpie = a magpie', 'Owl = an owl chick', 'Koala = a koala', 'Sugar glider = a sugar glider']),
        list('wcboots', 'Boots', 'boots', 'wore {} boots', "didn't wear {} boots", COLN),
      ] }));

    S.push(story({ id: 'sheepstation', group: G2, title: 'The Sheep Station Stay',
      intro: n => `${childN(n)} stayed on a sheep station in the outback of New South Wales, Australia, where the paddocks stretch as far as you can see.`,
      anchor: C('sheep', 'Sheep', 20, 10, 'counted', "didn't count", 'sheep', 'sheep'),
      lists: [
        list('sscollected', 'Collected', 'thing collected', 'collected {}', "didn't collect {}", ['Eggs = eggs', 'Firewood = firewood', 'Wool = wool', 'Letters = letters', 'Feathers = feathers',
          'Pine cones = pine cones', 'Rainwater = rainwater', 'Apples = apples', 'Tomatoes = tomatoes', 'Shiny rocks = shiny rocks']),
        list('sspatted', 'Patted', 'dog', 'patted {}', "didn't pat {}", ['Kelpie = a kelpie', 'Collie = a collie', 'Heeler = a heeler', 'Puppy = a puppy', 'Spotty dog = a spotty dog',
          'Sleepy dog = a sleepy dog', 'Brown dog = a brown dog', 'Fluffy dog = a fluffy dog', 'Muddy dog = a muddy dog', 'Tiny dog = a tiny dog']),
        list('ssdinner', 'Dinner', 'dinner', 'ate {} for dinner', "didn't eat {} for dinner", ['Lamb stew = lamb stew', 'Roast chicken = roast chicken', 'Sausages = sausages', 'Cottage pie = cottage pie', 'Steak = steak',
          'Soup = soup', 'Pasta = pasta', 'Fish = fish', 'Baked potato = a baked potato', 'Lasagne = lasagne']),
      ] }));

    S.push(story({ id: 'outbackcamp', group: G2, title: 'The Outback Campfire Night',
      intro: n => `${childN(n)} camped out under the huge night sky of the Australian outback, sitting round a campfire and gazing up at the stars.`,
      anchor: C('shootingstars', 'Shooting stars', 2, 1, 'saw', "didn't see", 'shooting stars', 'shooting star'),
      lists: [
        list('octoasted', 'Toasted', 'food', 'toasted {}', "didn't toast {}", ['Marshmallows = marshmallows', 'Bread = bread', 'Crumpets = crumpets', 'Cheese = cheese', 'Sausages = sausages',
          'Corn = corn', 'Bananas = bananas', 'Pineapple = pineapple', 'Muffins = muffins', 'Bagels = bagels']),
        list('ocbag', 'Sleeping bag', 'sleeping bag', 'unrolled {} sleeping bag', "didn't unroll {} sleeping bag", COLA),
        list('octold', 'Told a story', 'story', 'told a story about {}', "didn't tell a story about {}", ['Lost hat = a lost hat', 'Talking emu = a talking emu', 'Flying sheep = a flying sheep', 'Giant teapot = a giant teapot', 'Dancing roo = a dancing kangaroo',
          'Sleepy wombat = a sleepy wombat', 'Singing frog = a singing frog', 'Magic boot = a magic boot', 'Clumsy robot = a clumsy robot', 'Grumpy cloud = a grumpy cloud']),
      ] }));

    S.push(story({ id: 'undergroundtown', group: G2, title: 'The Underground Town',
      intro: n => `${childN(n)} visited a little outback town in South Australia where many people live in homes dug into the hillside to keep cool.`,
      anchor: C('rooms', 'Rooms', 2, 1, 'explored', "didn't explore", 'rooms', 'room'),
      lists: [
        list('utfound', 'Found', 'find', 'found {}', "didn't find {}", ['Opal chip = a tiny opal chip', 'Fossil = a fossil', 'Crystal = a crystal', 'Gemstone = a gemstone', 'Quartz = some quartz',
          'Old coin = an old coin', 'Key = a rusty key', 'Marble = a marble', 'Bottle top = a bottle top', 'Pebble = a pebble']),
        list('uthat', 'Hat', 'hat', 'wore {} hat', "didn't wear {} hat", COLA),
        list('utdrank', 'Drink', 'drink', 'drank {}', "didn't drink {}", ['Lemonade = lemonade', 'Apple juice = apple juice', 'Water = water', 'Milk = milk', 'Iced tea = iced tea',
          'Lime cordial = lime cordial', 'Ginger beer = ginger beer', 'Smoothie = a smoothie', 'Milkshake = a milkshake', 'Pineapple juice = pineapple juice']),
      ] }));

    S.push(story({ id: 'gorges', group: G2, title: 'The Red Rock Gorges', personName: 'Gorge', entity: 'gorge', entities: 'gorges', copula: 'is', ownNames: true,
      names: ['Acacia Gorge', 'Breezy Gorge', 'Cinder Gorge', 'Dusty Gorge', 'Echo Gorge', 'Fernleaf Gorge', 'Granite Gorge', 'Hollow Gorge', 'Iron Gorge', 'Jasper Gorge'],
      intro: n => `${Cap(WORDS[n])} deep gorges cut through the red rocks of the Australian outback, with cool green pools at the bottom.`,
      anchor: H('pools', 'Pools', 2, 'pools', 'pool', 'the gorge with {} pools'),
      lists: [
        list('grhome', 'Home to', 'wildlife', 'is home to {}', "isn't home to {}", ['Rock wallabies = rock wallabies', 'Fruit bats = fruit bats', 'Lizards = lizards', 'Frogs = frogs', 'Parrots = parrots',
          'Kingfishers = kingfishers', 'Dragonflies = dragonflies', 'Finches = finches', 'Butterflies = butterflies', 'Echidnas = echidnas'], 'the gorge that is home to {}'),
        list('grboasts', 'Boasts', 'feature', 'boasts {}', "doesn't boast {}", ['Waterfall = a waterfall', 'Rock arch = a rock arch', 'Cave = a cave', 'Lookout = a lookout', 'Ladder = a steel ladder',
          'Footbridge = a footbridge', 'Ledge = a high ledge', 'Spring = a spring', 'Stepping stones = stepping stones', 'Rock slide = a rock slide'], 'the gorge that boasts {}'),
        list('grglows', 'Glows at sunset', 'colour', 'glows {} at sunset', "doesn't glow {} at sunset", ['Red', 'Orange', 'Pink', 'Purple', 'Gold',
          'Copper', 'Rust', 'Amber', 'Crimson', 'Peach'], 'the gorge that glows {} at sunset'),
      ] }));

    S.push(story({ id: 'gumvalleys', group: G2, title: 'The Gum Tree Valleys', personName: 'Valley', entity: 'valley', entities: 'valleys', copula: 'is', ownNames: true,
      names: ['Aspen Valley', 'Bluebell Valley', 'Clearwater Valley', 'Dewdrop Valley', 'Everdale Valley', 'Foxglove Valley', 'Greenleaf Valley', 'Hillside Valley', 'Ivydale Valley', 'Juniper Valley'],
      intro: n => `${Cap(WORDS[n])} quiet valleys lie among the hills of Victoria, Australia, full of tall gum trees and winding creeks.`,
      anchor: H('creeks', 'Creeks', 2, 'creeks', 'creek', 'the valley with {} creeks'),
      lists: [
        list('gvechoes', 'Echoes with', 'bird', 'echoes with {}', "doesn't echo with {}", ['Kookaburras = kookaburras', 'Cockatoos = cockatoos', 'Lorikeets = lorikeets', 'Magpies = magpies', 'Galahs = galahs',
          'Wrens = wrens', 'Rosellas = rosellas', 'Lyrebirds = lyrebirds', 'Owls = owls', 'Parrots = parrots'], 'the valley that echoes with {}'),
        list('gvshelters', 'Shelters', 'animal', 'shelters {}', "doesn't shelter {}", ['Koalas = koalas', 'Wombats = wombats', 'Kangaroos = kangaroos', 'Wallabies = wallabies', 'Possums = possums',
          'Echidnas = echidnas', 'Platypuses = platypuses', 'Sugar gliders = sugar gliders', 'Bandicoots = bandicoots', 'Quolls = quolls'], 'the valley that shelters {}'),
        list('gvoffers', 'Offers', 'place to stay', 'offers {}', "doesn't offer {}", ['Campsite = a campsite', 'Log cabin = a log cabin', 'Farm stay = a farm stay', 'Treehouse = a treehouse', 'Glamping = glamping tents',
          'Caravan park = a caravan park', 'Cottage = a cottage', 'Lodge = a lodge', 'Mountain hut = a mountain hut', 'Bunkhouse = a bunkhouse'], 'the valley that offers {}'),
      ] }));

    S.push(story({ id: 'wildlifecarers', group: G2, title: 'The Wildlife Carers', personName: 'Carer', entity: 'carer', entities: 'carers',
      intro: n => `${Cap(WORDS[n])} wildlife carers looked after injured and orphaned animals at their homes in Queensland, Australia, until they were ready to go back to the bush.`,
      anchor: C('animals', 'Animals', 2, 1, 'released', "didn't release", 'animals', 'animal'),
      lists: [
        list('wcnursed', 'Nursed', 'patient', 'nursed {}', "didn't nurse {}", ['Joey = a kangaroo joey', 'Koala = a koala', 'Possum = a possum', 'Wombat = a wombat', 'Flying fox = a flying fox',
          'Echidna = an echidna', 'Magpie = a magpie', 'Owl = an owl', 'Turtle = a turtle', 'Sugar glider = a sugar glider'], 'the carer who nursed {}'),
        list('wcpouch', 'Pouch', 'pouch', 'sewed {} pouch', "didn't sew {} pouch", COLA, 'the carer who sewed {} pouch'),
        list('wcdrove', 'Drove', 'vehicle', 'drove {}', "didn't drive {}", ['Van = a van', 'Jeep = a jeep', 'Hatchback = a hatchback', 'Little truck = a little truck',
          'Camper = a camper', 'Estate car = an estate car', 'Pickup = a pickup', 'Minibus = a minibus', 'Farm buggy = a farm buggy', 'Station wagon = a station wagon'], 'the carer who drove {}'),
      ] }));

    S.push(story({ id: 'opalminers', group: G2, title: 'The Opal Miners', personName: 'Miner', entity: 'miner', entities: 'miners',
      intro: n => `${Cap(WORDS[n])} opal miners worked in the dusty outback of South Australia, digging deep underground in search of shiny opals.`,
      anchor: C('opals', 'Opals', 2, 1, 'found', "didn't find", 'opals', 'opal'),
      lists: [
        list('omtool', 'Tool', 'tool', 'dug with {}', "didn't dig with {}", ['Pick = a pick', 'Shovel = a shovel', 'Spade = a spade', 'Trowel = a trowel', 'Chisel = a chisel',
          'Hammer = a hammer', 'Drill = a drill', 'Crowbar = a crowbar', 'Scoop = a scoop', 'Hand fork = a hand fork'], 'the miner who dug with {}'),
        list('omhelmet', 'Helmet', 'helmet', 'wore {} helmet', "didn't wear {} helmet", COLA, 'the miner who wore {} helmet'),
        list('omflask', 'Flask', 'flask', 'filled a flask with {}', "didn't fill a flask with {}", ['Tea = tea', 'Coffee = coffee', 'Water = water', 'Lemonade = lemonade', 'Soup = soup',
          'Cocoa = cocoa', 'Cordial = cordial', 'Iced tea = iced tea', 'Ginger beer = ginger beer', 'Milk = milk'], 'the miner who filled a flask with {}'),
      ] }));

    S.push(story({ id: 'stationhands', group: G2, title: 'The Station Hands', personName: 'Worker', entity: 'worker', entities: 'workers',
      intro: n => `${Cap(WORDS[n])} workers looked after a huge cattle station in the Northern Territory, Australia, checking fences and water tanks across the dry red land.`,
      anchor: C('fences', 'Fences', 2, 1, 'mended', "didn't mend", 'fences', 'fence'),
      lists: [
        list('shrode', 'Rode', 'vehicle', 'rode {}', "didn't ride {}", ['Quad bike = a quad bike', 'Motorbike = a motorbike', 'Dirt bike = a dirt bike', 'Bicycle = a bicycle', 'Tractor = a tractor',
          'Farm buggy = a farm buggy', 'Scooter = a scooter', 'Trike = a trike', 'Mower = a ride-on mower', 'Golf cart = a golf cart'], 'the worker who rode {}'),
        list('shtank', 'Tank', 'water tank', 'checked {} tank', "didn't check {} tank", ['Round = a round', 'Square = a square', 'Tall = a tall', 'Rusty = a rusty', 'Concrete = a concrete',
          'Plastic = a plastic', 'Steel = a steel', 'Green = a green', 'Old = an old', 'New = a new'], 'the worker who checked {} tank'),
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
        list('khtorch', 'Torch', 'torch', 'carried {} torch', "didn't carry {} torch", COLA),
        list('khdrew', 'Drew', 'drawing', 'drew {}', "didn't draw {}", ['Egg = an egg', 'Feather = a feather', 'Worm = a worm', 'Fern = a fern', 'Beak = a beak',
          'Footprint = a footprint', 'Moon = a moon', 'Burrow = a burrow', 'Tree = a tree', 'Nest = a nest']),
      ] }));

    S.push(story({ id: 'glowworms', group: G3, title: 'The Glowworm Caves',
      intro: n => `${childN(n)} floated in a little boat through dark caves in New Zealand, where thousands of glowworms twinkle on the roof like stars.`,
      anchor: C('caverns', 'Caverns', 2, 1, 'visited', "didn't visit", 'caverns', 'cavern'),
      lists: [
        list('gwjacket', 'Jacket', 'jacket', 'zipped up {} jacket', "didn't zip up {} jacket", COLA),
        list('gwnoticed', 'Noticed', 'cave sight', 'noticed {}', "didn't notice {}", ['Stalactite = a stalactite', 'Stalagmite = a stalagmite', 'Waterfall = an underground waterfall', 'Crystal = a crystal', 'Rock pool = a rock pool',
          'Fossil = a fossil', 'Echo = an echo', 'Stream = a stream', 'Arch = a rock arch', 'Column = a rock column']),
        list('gwshared', 'Shared after', 'treat', 'shared {}', "didn't share {}", ['Pizza = pizza', 'Ice cream = ice cream', 'Pie = a pie', 'Scones = scones', 'Hot chips = hot chips',
          'Muffins = muffins', 'Toasties = toasties', 'Soup = soup', 'Pancakes = pancakes', 'Fudge = fudge']),
      ] }));

    S.push(story({ id: 'hotwaterbeach', group: G3, title: 'The Hot Water Beach',
      intro: n => `${childN(n)} dug holes in the sand at a beach in New Zealand where warm water bubbles up from underground, making little hot pools.`,
      anchor: C('pools', 'Pools', 2, 1, 'dug', "didn't dig", 'pools', 'pool'),
      lists: [
        list('hwspade', 'Spade', 'spade', 'used {} spade', "didn't use {} spade", COLA),
        list('hwfound', 'Picked up', 'find', 'picked up {}', "didn't pick up {}", ['Shell = a shell', 'Pebble = a pebble', 'Sand dollar = a sand dollar', 'Driftwood = driftwood', 'Seaweed = seaweed',
          'Feather = a feather', 'Cockle = a cockle', 'Sea glass = sea glass', 'Pumice = a lump of pumice', 'Starfish = a starfish']),
        list('hwtowel', 'Towel', 'towel', 'dried off with {} towel', "didn't dry off with {} towel", ['Striped = a striped', 'Spotty = a spotty', 'Fluffy = a fluffy', 'Flowery = a flowery', 'Rainbow = a rainbow',
          'Checked = a checked', 'Hooded = a hooded', 'Giant = a giant', 'Tiny = a tiny', 'Beach = a beach']),
      ] }));

    S.push(story({ id: 'kaikourawhales', group: G3, title: 'The Kaikoura Whale Boat',
      intro: n => `${childN(n)} went out on a boat from Kaikoura, New Zealand, to watch whales in the deep blue sea below the snowy mountains.`,
      anchor: C('whales', 'Whales', 2, 1, 'watched', "didn't watch", 'whales', 'whale'),
      lists: [
        list('kwsaw', 'Also saw', 'sea animal', 'saw {}', "didn't see {}", ['Dolphin = a dolphin', 'Seal = a seal', 'Albatross = an albatross', 'Penguin = a penguin', 'Gull = a gull',
          'Shearwater = a shearwater', 'Sea lion = a sea lion', 'Petrel = a petrel', 'Gannet = a gannet', 'Tern = a tern']),
        list('kwbeanie', 'Beanie', 'beanie', 'wore {} beanie', "didn't wear {} beanie", COLA),
        list('kwsnack', 'Snack', 'snack', 'nibbled {}', "didn't nibble {}", ['Crackers = crackers', 'Ginger biscuits = ginger biscuits', 'Apple = an apple', 'Raisins = raisins', 'Cheese = cheese',
          'Pretzels = pretzels', 'Muesli bar = a muesli bar', 'Grapes = grapes', 'Toast = toast', 'Banana = a banana']),
      ] }));

    S.push(story({ id: 'abeltasman', group: G3, title: 'The Abel Tasman Kayak Trip',
      intro: n => `${childN(n)} paddled sea kayaks along the golden beaches of the Abel Tasman coast in New Zealand, stopping in quiet bays.`,
      anchor: C('bays', 'Bays', 2, 1, 'explored', "didn't explore", 'bays', 'bay'),
      lists: [
        list('atkayak', 'Kayak', 'kayak', 'paddled {} kayak', "didn't paddle {} kayak", COLA),
        list('atspotted', 'Spotted', 'animal', 'spotted {}', "didn't spot {}", ['Seal pup = a seal pup', 'Little penguin = a little penguin', 'Oystercatcher = an oystercatcher', 'Dolphin = a dolphin', 'Gannet = a gannet',
          'Crab = a crab', 'Tui = a tui', 'Fantail = a fantail', 'Weka = a weka', 'Heron = a heron']),
        list('atpicnic', 'Picnic', 'picnic food', 'unpacked {}', "didn't unpack {}", ['Sandwiches = sandwiches', 'Sausage rolls = sausage rolls', 'Fruit salad = fruit salad', 'Cheese scones = cheese scones', 'Muffins = muffins',
          'Boiled eggs = boiled eggs', 'Pasta salad = pasta salad', 'Wraps = wraps', 'Apples = apples', 'Flapjacks = flapjacks']),
      ] }));

    S.push(story({ id: 'southernlakes', group: G3, title: 'The Southern Lakes', personName: 'Lake', entity: 'lake', entities: 'lakes', copula: 'is', ownNames: true,
      names: ['Alder Lake', 'Breeze Lake', 'Crystal Lake', 'Daisy Lake', 'Echo Lake', 'Fable Lake', 'Glimmer Lake', 'Heather Lake', 'Ivory Lake', 'Jewel Lake'],
      intro: n => `${Cap(WORDS[n])} clear lakes sit among the snowy mountains of the South Island of New Zealand, each a different shade of blue.`,
      anchor: H('jetties', 'Jetties', 2, 'jetties', 'jetty', 'the lake with {} jetties'),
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
      anchor: H('mudpools', 'Mud pools', 2, 'mud pools', 'mud pool', 'the valley with {} mud pools'),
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
        list('kpbag', 'Picking bag', 'picking bag', 'wore {} picking bag', "didn't wear {} picking bag", COLA, 'the picker who wore {} picking bag'),
        list('kpworked', 'Worked', 'orchard spot', 'worked {}', "didn't work {}", ['Shed = near a shed', 'Pond = beside a pond', 'Hill = on a hill', 'Road = by a road', 'Windbreak = by a windbreak',
          'Stream = near a stream', 'Barn = behind a barn', 'Hedge = along a hedge', 'Fence = along a fence', 'Gully = in a gully'], 'the picker who worked {}'),
        list('kpmunched', 'Munched', 'snack', 'munched {}', "didn't munch {}", ['Sausage roll = a sausage roll', 'Apple = an apple', 'Scone = a scone', 'Muffin = a muffin', 'Cheese roll = a cheese roll',
          'Cookie = a cookie', 'Banana = a banana', 'Flapjack = a flapjack', 'Sandwich = a sandwich', 'Mince pie = a mince pie'], 'the picker who munched {}'),
      ] }));

    S.push(story({ id: 'musselfarmers', group: G3, title: 'The Mussel Farmers', personName: 'Farmer', entity: 'farmer', entities: 'farmers',
      intro: n => `${Cap(WORDS[n])} mussel farmers worked in the sheltered sounds at the top of the South Island of New Zealand, growing mussels on long ropes in the sea.`,
      anchor: C('ropes', 'Ropes', 2, 1, 'hauled', "didn't haul", 'ropes', 'rope'),
      lists: [
        list('mfboat', 'Boat', 'boat', 'steered {} boat', "didn't steer {} boat", COLA, 'the farmer who steered {} boat'),
        list('mfspotted', 'Spotted', 'sea animal', 'spotted {}', "didn't spot {}", ['Dolphin = a dolphin', 'Seal = a seal', 'Little penguin = a little penguin', 'Gannet = a gannet', 'Albatross = an albatross',
          'Gull = a gull', 'Tern = a tern', 'Oystercatcher = an oystercatcher', 'Sea lion = a sea lion', 'Heron = a heron'], 'the farmer who spotted {}'),
        list('mfgloves', 'Gloves', 'gloves', 'wore {} gloves', "didn't wear {} gloves", ['Rubber = rubber', 'Woolly = woolly', 'Thick = thick', 'Thin = thin', 'Waterproof = waterproof',
          'Fingerless = fingerless', 'Long = long', 'Grippy = grippy', 'Lined = lined', 'Old = old'], 'the farmer who wore {} gloves'),
      ] }));

    S.push(story({ id: 'manukabees', group: G3, title: 'The Manuka Beekeepers', personName: 'Beekeeper', entity: 'beekeeper', entities: 'beekeepers',
      intro: n => `${Cap(WORDS[n])} beekeepers looked after hives on the hills of New Zealand, where bees buzz among the white flowers of the manuka bushes.`,
      anchor: C('jars', 'Jars', 20, 10, 'filled', "didn't fill", 'jars', 'jar'),
      lists: [
        list('mbhives', 'Hives', 'hive colour', 'painted {} hives', "didn't paint {} hives", COLN, 'the beekeeper who painted {} hives'),
        list('mbhat', 'Hat', 'hat', 'wore {} hat', "didn't wear {} hat", ['Straw = a straw', 'Wide-brimmed = a wide-brimmed', 'Floppy = a floppy', 'Bucket = a bucket', 'Sun-faded = a sun-faded',
          'Peaked = a peaked', 'Round = a round', 'Tall = a tall', 'Old = an old', 'Woolly = a woolly'], 'the beekeeper who wore {} hat'),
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
        list('alhat', 'Sun hat', 'sun hat', 'wore {} sun hat', "didn't wear {} sun hat", COLA),
        list('allunch', 'Lunch', 'lunch', 'ate {} for lunch', "didn't eat {} for lunch", ['Grilled fish = grilled fish', 'Coconut rice = coconut rice', 'Taro chips = taro chips', 'Pineapple = pineapple', 'Papaya = papaya',
          'Skewers = chicken skewers', 'Salad = a salad', 'Breadfruit = breadfruit chips', 'Mango = mango', 'Pancakes = banana pancakes']),
      ] }));

    S.push(story({ id: 'clearkayak', group: G4, title: 'The Clear Kayak Day',
      intro: n => `${childN(n)} paddled see-through kayaks on a lagoon in Moorea, French Polynesia, watching the coral glide by beneath them.`,
      anchor: C('turtles', 'Turtles', 2, 1, 'counted', "didn't count", 'turtles', 'turtle'),
      lists: [
        list('ckspotted', 'Spotted', 'fish', 'spotted {}', "didn't spot {}", ['Parrotfish = a parrotfish', 'Clownfish = a clownfish', 'Angelfish = an angelfish', 'Butterflyfish = a butterflyfish', 'Pufferfish = a pufferfish',
          'Trumpetfish = a trumpetfish', 'Boxfish = a boxfish', 'Goatfish = a goatfish', 'Damselfish = a damselfish', 'Triggerfish = a triggerfish']),
        list('ckpaddle', 'Paddle', 'paddle', 'held {} paddle', "didn't hold {} paddle", COLA),
        list('cktasted', 'Tasted', 'treat', 'tasted {}', "didn't taste {}", ['Coconut ice = coconut ice cream', 'Custard = vanilla custard', 'Pineapple juice = pineapple juice', 'Mango sorbet = mango sorbet', 'Banana bread = banana bread',
          'Coconut cake = coconut cake', 'Lime pie = lime pie', 'Papaya = papaya', 'Crepe = a crepe', 'Waffle = a waffle']),
      ] }));

    S.push(story({ id: 'samoafalls', group: G4, title: 'The Samoan Waterfall Pools',
      intro: n => `${childN(n)} explored the green hills of Samoa, splashing in cool pools at the foot of tall waterfalls.`,
      anchor: C('pools', 'Pools', 2, 1, 'tried', "didn't try", 'pools', 'pool'),
      lists: [
        list('sfspotted', 'Spotted', 'animal', 'spotted {}', "didn't spot {}", ['Flying fox = a flying fox', 'Gecko = a gecko', 'Butterfly = a butterfly', 'Dragonfly = a dragonfly', 'Kingfisher = a kingfisher',
          'Pigeon = a pigeon', 'Hermit crab = a hermit crab', 'Shrimp = a shrimp', 'Lizard = a lizard', 'Snail = a snail']),
        list('sfgoggles', 'Goggles', 'goggles', 'wore {} goggles', "didn't wear {} goggles", COLN),
        list('sfshared', 'Shared', 'snack', 'shared {}', "didn't share {}", ['Coconut = a coconut', 'Banana = a banana', 'Pineapple = a pineapple', 'Papaya = a papaya', 'Crackers = crackers',
          'Passionfruit = a passionfruit', 'Mango = a mango', 'Taro chips = taro chips', 'Starfruit = a starfruit', 'Guava = a guava']),
      ] }));

    S.push(story({ id: 'rarotongacooking', group: G4, title: 'The Rarotonga Cooking Class',
      intro: n => `${childN(n)} joined a cooking class on Rarotonga in the Cook Islands, grating coconuts and wrapping food in banana leaves.`,
      anchor: C('dishes', 'Dishes', 2, 1, 'cooked', "didn't cook", 'dishes', 'dish'),
      lists: [
        list('rcchopped', 'Chopped', 'ingredient', 'chopped {}', "didn't chop {}", ['Papaya = papaya', 'Taro = taro', 'Spinach = spinach', 'Onion = onion', 'Garlic = garlic',
          'Tomato = tomato', 'Pumpkin = pumpkin', 'Sweet potato = sweet potato', 'Cucumber = cucumber', 'Spring onion = spring onion']),
        list('rcapron', 'Apron', 'apron', 'wore {} apron', "didn't wear {} apron", COLA),
        list('rcsipped', 'Sipped', 'drink', 'sipped {}', "didn't sip {}", ['Coconut water = coconut water', 'Lemonade = lemonade', 'Pineapple juice = pineapple juice', 'Mango smoothie = a mango smoothie', 'Passionfruit = passionfruit juice',
          'Iced tea = iced tea', 'Watermelon = watermelon juice', 'Milkshake = a milkshake', 'Water = water', 'Ginger beer = ginger beer']),
      ] }));

    S.push(story({ id: 'blowholes', group: G4, title: 'The Blowhole Coast',
      intro: n => `${childN(n)} walked along the rocky coast of Tonga, where waves rush into holes in the rock and shoot sprays of water high into the air.`,
      anchor: C('sprays', 'Sprays', 3, 1, 'counted', "didn't count", 'sprays', 'spray'),
      lists: [
        list('bhsandals', 'Sandals', 'sandals', 'wore {} sandals', "didn't wear {} sandals", COLN),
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
      intro: n => `${Cap(WORDS[n])} lively markets set up by the harbours of Samoa and Tonga, piled high with fruit, flowers and fresh fish.`,
      anchor: H('stalls', 'Stalls', 3, 'stalls', 'stall', 'the market with {} stalls'),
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
        list('lgboat', 'Boat', 'boat', 'drove {} boat', "didn't drive {} boat", COLA, 'the guide who drove {} boat'),
        list('lgpointed', 'Pointed out', 'sight', 'pointed out {}', "didn't point out {}", ['Turtle = a turtle', 'Coral garden = a coral garden', 'Giant clam = a giant clam', 'Parrotfish = a parrotfish', 'Starfish = a starfish',
          'Sandbar = a sandbar', 'Clownfish = a clownfish', 'Sea cucumber = a sea cucumber', 'Octopus = an octopus', 'Angelfish = an angelfish'], 'the guide who pointed out {}'),
        list('lggrilled', 'Grilled', 'lunch', 'grilled {} for lunch', "didn't grill {} for lunch", ['Fish = fish', 'Chicken = chicken', 'Prawns = prawns', 'Sausages = sausages', 'Corn = corn',
          'Pineapple = pineapple', 'Tuna = tuna', 'Vegetables = vegetables', 'Sweet potato = sweet potato', 'Squid = squid'], 'the guide who grilled {} for lunch'),
      ] }));

    S.push(story({ id: 'pineapplegrowers', group: G4, title: 'The Pineapple Growers', personName: 'Grower', entity: 'grower', entities: 'growers',
      intro: n => `${Cap(WORDS[n])} growers looked after pineapple fields on the green slopes of Moorea, French Polynesia, below tall jagged mountains.`,
      anchor: C('crates', 'Crates', 2, 1, 'packed', "didn't pack", 'crates', 'crate'),
      lists: [
        list('pghat', 'Hat', 'hat', 'wore {} hat', "didn't wear {} hat", COLA, 'the grower who wore {} hat'),
        list('pgsold', 'Sold to', 'buyer', 'sold pineapples to {}', "didn't sell pineapples to {}", ['Juice factory = a juice factory', 'Market = a market', 'Hotel = a hotel', 'Cafe = a cafe', 'Bakery = a bakery',
          'School = a school', 'Cargo ship = a cargo ship', 'Shop = a shop', 'Restaurant = a restaurant', 'Ice cream shop = an ice cream shop'], 'the grower who sold pineapples to {}'),
        list('pgcarried', 'Carried', 'tool', 'carried {}', "didn't carry {}", ['Basket = a basket', 'Gloves = thick gloves', 'Hoe = a hoe', 'Rake = a rake', 'Watering can = a watering can',
          'Clipboard = a clipboard', 'Bucket = a bucket', 'Sack = a sack', 'Trowel = a trowel', 'Spade = a spade'], 'the grower who carried {}'),
      ] }));

    S.push(story({ id: 'islandicecream', group: G4, title: 'The Island Ice Cream Makers', personName: 'Maker', entity: 'maker', entities: 'makers',
      intro: n => `${Cap(WORDS[n])} ice cream makers ran little shops on Rarotonga in the Cook Islands, churning ice cream from island fruit.`,
      anchor: C('tubs', 'Tubs', 2, 1, 'churned', "didn't churn", 'tubs', 'tub'),
      lists: [
        list('icinvented', 'Flavour', 'flavour', 'invented {} flavour', "didn't invent {} flavour", ['Mango = a mango', 'Coconut = a coconut', 'Passionfruit = a passionfruit', 'Pineapple = a pineapple', 'Banana = a banana',
          'Vanilla = a vanilla', 'Lime = a lime', 'Papaya = a papaya', 'Guava = a guava', 'Starfruit = a starfruit'], 'the maker who invented {} flavour'),
        list('iccones', 'Cones', 'cone', 'served {} cones', "didn't serve {} cones", ['Waffle = waffle', 'Sugar = sugar', 'Chocolate = chocolate', 'Rainbow = rainbow', 'Wafer = wafer',
          'Mini = mini', 'Giant = giant', 'Dipped = dipped', 'Sprinkled = sprinkled', 'Nutty = nutty'], 'the maker who served {} cones'),
        list('icshop', 'Shop', 'shop', 'painted {} shop', "didn't paint {} shop", COLA, 'the maker who painted {} shop'),
      ] }));

    // ---------- On the move (41-50) ----------
    const G5 = 'On the move';

    S.push(story({ id: 'milfordcruise', group: G5, title: 'The Milford Sound Cruise',
      intro: n => `${childN(n)} cruised along Milford Sound in New Zealand, between steep green cliffs where waterfalls tumble straight into the sea.`,
      anchor: C('waterfalls', 'Waterfalls', 3, 1, 'counted', "didn't count", 'waterfalls', 'waterfall'),
      lists: [
        list('mcspotted', 'Spotted', 'animal', 'spotted {}', "didn't spot {}", ['Seal = a seal', 'Dolphin = a dolphin', 'Penguin = a penguin', 'Albatross = an albatross', 'Kea = a kea',
          'Gull = a gull', 'Tern = a tern', 'Heron = a heron', 'Cormorant = a cormorant', 'Gannet = a gannet']),
        list('mcraincoat', 'Raincoat', 'raincoat', 'wore {} raincoat', "didn't wear {} raincoat", COLA),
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
        list('hfsat', 'Sat', 'seat', 'sat {}', "didn't sit {}", ['On deck = out on deck', 'Inside = inside', 'Window = by a window', 'Railing = by a railing', 'Bench = on a bench',
          'Upstairs = upstairs', 'Steps = on some steps', 'Lifebelt = by a lifebelt', 'Rope = by a coil of rope', 'Flag = under a flag']),
      ] }));

    S.push(story({ id: 'outbacktrain', group: G5, title: 'The Train across the Outback',
      intro: n => `${childN(n)} travelled on a long train across the outback of Australia, watching the red desert roll past the windows for days.`,
      anchor: C('stations', 'Stations', 2, 1, 'visited', "didn't visit", 'stations', 'station'),
      lists: [
        list('otspotted', 'Spotted', 'animal', 'spotted {}', "didn't spot {}", ['Kangaroo = a kangaroo', 'Emu = an emu', 'Camel = a wild camel', 'Eagle = an eagle', 'Galah = a galah',
          'Lizard = a lizard', 'Cockatoo = a cockatoo', 'Brumby = a brumby', 'Wallaby = a wallaby', 'Hawk = a hawk']),
        list('otpyjamas', 'Pyjamas', 'pyjamas', 'wore {} pyjamas', "didn't wear {} pyjamas", ['Striped', 'Spotty', 'Starry', 'Moon', 'Rocket',
          'Penguin', 'Checked', 'Cloud', 'Flowery', 'Rainbow']),
        list('otread', 'Read about', 'book', 'read a book about {}', "didn't read a book about {}", ['Pirates = pirates', 'Dragons = dragons', 'Space = space', 'Robots = robots', 'Dinosaurs = dinosaurs',
          'Mermaids = mermaids', 'Knights = knights', 'Ponies = ponies', 'Volcanoes = volcanoes', 'Detectives = detectives']),
      ] }));

    S.push(story({ id: 'hilltopgondola', group: G5, title: 'The Hilltop Gondola',
      intro: n => `${childN(n)} rode a gondola up a steep hill above Queenstown, New Zealand, then raced little carts down a winding track at the top.`,
      anchor: C('runs', 'Cart runs', 2, 1, 'raced', "didn't race", 'cart runs', 'cart run'),
      lists: [
        list('hgcabin', 'Cabin', 'cabin', 'rode in {} cabin', "didn't ride in {} cabin", COLA),
        list('hgspotted', 'Spotted', 'sight', 'spotted {}', "didn't spot {}", ['Paraglider = a paraglider', 'Steamboat = a steamboat', 'Jet boat = a jet boat', 'Mountain biker = a mountain biker', 'Sheep = a sheep',
          'Kea = a kea', 'Plane = a plane', 'Rainbow = a rainbow', 'Yacht = a yacht', 'Balloon = a hot-air balloon']),
        list('hgtreat', 'Treat', 'treat', 'tried {} at the top', "didn't try {} at the top", ['Hot chocolate = hot chocolate', 'Ice cream = ice cream', 'Muffin = a muffin', 'Pie = a pie', 'Scone = a scone',
          'Milkshake = a milkshake', 'Fudge = fudge', 'Cookie = a cookie', 'Toastie = a toastie', 'Lolly cake = lolly cake']),
      ] }));

    S.push(story({ id: 'supplyboats', group: G5, title: 'The Island Supply Boats', personName: 'Boat', entity: 'boat', entities: 'boats', copula: 'is', ownNames: true,
      names: ['Albatross', 'Blue Lagoon', 'Coral Queen', 'Drifting Star', 'Evening Tide', 'Flying Fish', 'Golden Gull', 'Happy Wave', 'Island Spirit', 'Jolly Pelican'],
      intro: n => `${Cap(WORDS[n])} little supply boats sail between the islands of the Pacific, carrying whatever the islands need.`,
      anchor: H('lifeboats', 'Lifeboats', 2, 'lifeboats', 'lifeboat', 'the boat with {} lifeboats'),
      lists: [
        list('sbcarries', 'Carries', 'cargo', 'carries {}', "doesn't carry {}", ['Rice = rice', 'Flour = flour', 'Mail = mail', 'Fuel = fuel', 'Tinned food = tinned food',
          'School books = school books', 'Bicycles = bicycles', 'Timber = timber', 'Water tanks = water tanks', 'Chickens = chickens'], 'the boat that carries {}'),
        list('sbpainted', 'Painted', 'hull colour', 'is painted {}', "isn't painted {}", COLN, 'the boat painted {}'),
        list('sbcalls', 'Calls at', 'stop', 'calls at {}', "doesn't call at {}", ['Atoll = an atoll', 'Volcanic isle = a volcanic island', 'Reef island = a reef island', 'Harbour town = a harbour town', 'Fishing village = a fishing village',
          'Coconut island = a coconut island', 'Pearl farm = a pearl farm', 'Weather station = a weather station', 'School = an island school', 'Airstrip = an airstrip'], 'the boat that calls at {}'),
      ] }));

    S.push(story({ id: 'roadtrains', group: G5, title: 'The Outback Road Trains', personName: 'Road train', entity: 'road train', entities: 'road trains', copula: 'is', ownNames: true,
      names: ['Atlas', 'Bandicoot', 'Comet', 'Drover', 'Emu Express', 'Firebird', 'Goanna', 'Highway Star', 'Iron Horse', 'Jackaroo'],
      intro: n => `${Cap(WORDS[n])} road trains, giant lorries pulling a long line of trailers, rumble along the empty outback roads of Australia.`,
      anchor: H('trailers', 'Trailers', 2, 'trailers', 'trailer', 'the road train with {} trailers'),
      lists: [
        list('rthauls', 'Hauls', 'load', 'hauls {}', "doesn't haul {}", ['Cattle = cattle', 'Hay = hay', 'Fuel = fuel', 'Water = water', 'Melons = melons',
          'Grain = grain', 'Mail = mail', 'Cars = cars', 'Timber = timber', 'Sheep = sheep'], 'the road train that hauls {}'),
        list('rtcab', 'Cab', 'cab colour', 'sports {} cab', "doesn't sport {} cab", COLA, 'the road train with {} cab'),
        list('rtstops', 'Stops at', 'stop', 'stops at {}', "doesn't stop at {}", ['Roadhouse = a roadhouse', 'Farm = a farm', 'Mine = a mine', 'Little town = a little town', 'Petrol station = a petrol station',
          'Truck stop = a truck stop', 'Rest area = a rest area', 'Port = a port', 'Depot = a depot', 'Railhead = a railhead'], 'the road train that stops at {}'),
      ] }));

    S.push(story({ id: 'mailpilots', group: G5, title: 'The Mail Plane Pilots', personName: 'Pilot', entity: 'pilot', entities: 'pilots',
      intro: n => `${Cap(WORDS[n])} pilots flew little mail planes across the outback of Queensland, Australia, landing on dirt strips to drop off letters and parcels.`,
      anchor: C('stations', 'Stations', 2, 1, 'reached', "didn't reach", 'stations', 'station'),
      lists: [
        list('mpplane', 'Plane', 'plane', 'flew {} plane', "didn't fly {} plane", COLA, 'the pilot who flew {} plane'),
        list('mpdelivered', 'Delivered', 'delivery', 'delivered {}', "didn't deliver {}", ['Birthday cake = a birthday cake', 'Spare tyre = a spare tyre', 'School books = school books', 'Newspapers = newspapers', 'Seeds = seeds',
          'Fan belt = a fan belt', 'Library books = library books', 'Fresh bread = fresh bread', 'Postcards = postcards', 'Football boots = football boots'], 'the pilot who delivered {}'),
        list('mpdrank', 'Drank', 'drink', 'drank {} at each stop', "didn't drink {} at each stop", ['Tea = tea', 'Coffee = coffee', 'Lemonade = lemonade', 'Water = water', 'Cordial = cordial',
          'Iced coffee = iced coffee', 'Hot chocolate = hot chocolate', 'Juice = juice', 'Milk = milk', 'Ginger beer = ginger beer'], 'the pilot who drank {} at each stop'),
      ] }));

    S.push(story({ id: 'tramdrivers', group: G5, title: 'The Tram Drivers', personName: 'Driver', entity: 'driver', entities: 'drivers',
      intro: n => `${Cap(WORDS[n])} drivers took trams up and down the streets of Melbourne, Australia, ringing their bells at every corner.`,
      anchor: C('trips', 'Trips', 3, 1, 'made', "didn't make", 'trips', 'trip'),
      lists: [
        list('tdbell', 'Bell', 'bell', 'rang {} bell', "didn't ring {} bell", ['Loud = a loud', 'Tinkly = a tinkly', 'Brass = a brass', 'Old = an old', 'Shiny = a shiny',
          'Deep = a deep', 'Silver = a silver', 'Little = a little', 'Clanging = a clanging', 'Cheerful = a cheerful'], 'the driver who rang {} bell'),
        list('tdrolled', 'Rolled past', 'landmark', 'rolled past {}', "didn't roll past {}", ['Park = a park', 'Museum = a museum', 'Market = a market', 'Library = a library', 'Beach = a beach',
          'Stadium = a stadium', 'Zoo = a zoo', 'Gardens = botanic gardens', 'Pier = a pier', 'Art gallery = an art gallery'], 'the driver who rolled past {}'),
        list('tdhelped', 'Helped', 'passenger', 'helped {}', "didn't help {}", ['Shopper = a shopper', 'Student = a student', 'Grandma = a grandma', 'Tourist = a tourist', 'Musician = a musician',
          'Family = a family', 'Toddler = a toddler', 'Chef = a chef', 'Nurse = a nurse', 'Cyclist = a cyclist'], 'the driver who helped {}'),
      ] }));

    S.push(story({ id: 'jetboatdrivers', group: G5, title: 'The Jet Boat Drivers', personName: 'Driver', entity: 'driver', entities: 'drivers',
      intro: n => `${Cap(WORDS[n])} drivers whizzed jet boats along a shallow rocky river near Queenstown, New Zealand, spinning round to make their passengers squeal.`,
      anchor: C('spins', 'Spins', 3, 1, 'did', "didn't do", 'spins', 'spin'),
      lists: [
        list('jbboat', 'Boat', 'boat', 'raced {} boat', "didn't race {} boat", COLA, 'the driver who raced {} boat'),
        list('jbsunglasses', 'Sunglasses', 'sunglasses', 'wore {} sunglasses', "didn't wear {} sunglasses", ['Mirrored = mirrored', 'Round = round', 'Square = square', 'Sporty = sporty', 'Wraparound = wraparound',
          'Tinted = tinted', 'Polarised = polarised', 'Big = big', 'Tiny = tiny', 'Wonky = wonky'], 'the driver who wore {} sunglasses'),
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
