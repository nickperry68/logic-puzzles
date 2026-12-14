/* Children's pack 13 (begun 14 Dec 2026): Southeast Asia - Thailand, Vietnam and Laos, Malaysia and Singapore, Borneo and the
 * Philippines, on the move.
 * Same shape as engine/pack12.js. Outlines: project doc claude/children-pack-13-outlines.md.
 * In each group five stories have children in them (visitors, with the usual names) and five are about the place: invented
 * islands, canals and so on, or grown-ups at work. Nothing real is measured or put in order; no clue may ever depend on knowing a fact.
 * Nothing political: settings from a news check on 14 Dec 2026 are Thailand (west coast islands, Bangkok, Chiang Mai only: not the
 * Cambodian border or the deep south), Vietnam, Laos (Luang Prabang waterfalls and the Mekong only), Malaysia (peninsula, Sabah and
 * Sarawak; not the islands off east Sabah), Singapore and the Philippines (Bohol, Palawan and Cebu only: not Manila or Mindanao).
 * Left out: Myanmar, Cambodia, Indonesia, Timor-Leste, Brunei, the South China Sea islands and every border or disputed area.
 * No Indigenous, tribal or minority life (no hill tribes, no longhouses, no Ifugao terraces); no temples, shrines, mosques, churches,
 * palaces or festivals. Nothing frightening: no tigers, snakes, crocodiles, sharks, bears or Komodo dragons. No performing animals or
 * animal rides. No brands, theme parks or characters.
 * A story about things brings its own invented names (ownNames). Those stories give every list and the ordering a subj so a clue
 * never says "the island who".
 * An item is 'Grid name = how it reads in a clue' (left out: the grid name in lower case).
 * Wording: in one story the ordering and every list start with a different verb; no list sentence has "the", "it" or "them" before
 * the item; in an ordering sentence the number comes straight after a one-word verb; counts never start at 1. No n-tilde, no accents.
 */
// a named function, like the engine and themes, so index.html can hand the same code to its background worker
function LPPack13Factory(root) {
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
    const story = o => Object.assign({ k: 4, italics: true, pack: 'Children 13', entity: 'child', entities: 'children', copula: 'was' }, o, { cats: [people(o.personName || 'Child', o.names, o.ownNames)].concat(o.lists) });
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
    // ---------- Thailand (1-10) ----------
    const G1 = 'Thailand';

    S.push(story({ id: 'floatingmarket', group: G1, title: 'The Floating Market',
      intro: n => `${childN(n)} drifted along the canals of a floating market near Bangkok, Thailand, where sellers paddle little boats piled high with food.`,
      anchor: C('boats', 'Boats', 2, 1, 'visited', "didn't visit", 'boats', 'boat'),
      lists: [
        list('fmfruit', 'Fruit', 'fruit', 'bought {}', "didn't buy {}", ['Mango = a mango', 'Pineapple = a pineapple', 'Papaya = a papaya', 'Dragon fruit = a dragon fruit', 'Rambutans = rambutans',
          'Lychees = lychees', 'Banana = a banana', 'Coconut = a coconut', 'Watermelon = a slice of watermelon', 'Guava = a guava']),
        list('fmsnack', 'Snack', 'snack', 'tasted {}', "didn't taste {}", ['Spring roll = a spring roll', 'Sticky rice = sticky rice', 'Pancake = a sweet pancake', 'Fish cake = a fish cake', 'Dumpling = a dumpling',
          'Ice cream = ice cream', 'Cracker = a prawn cracker', 'Satay = chicken satay', 'Omelette = an omelette', 'Corn = grilled corn']),
        list('fmhat', 'Sun hat', 'sun hat', 'wore {} sun hat', "didn't wear {} sun hat", ['Straw = a straw', 'Red = a red', 'Blue = a blue', 'Green = a green', 'Yellow = a yellow',
          'Pink = a pink', 'White = a white', 'Floppy = a floppy', 'Spotty = a spotty', 'Striped = a striped']),
      ] }));

    S.push(story({ id: 'thaicooking', group: G1, title: 'The Thai Cooking Class',
      intro: n => `${childN(n)} took a cooking class in Chiang Mai, Thailand, chopping herbs, stirring woks and tasting everything as they went.`,
      anchor: C('dishes', 'Dishes', 2, 1, 'cooked', "didn't cook", 'dishes', 'dish'),
      lists: [
        list('tccurry', 'Curry', 'curry', 'stirred {} curry', "didn't stir {} curry", ['Green = a green', 'Red = a red', 'Yellow = a yellow', 'Peanut = a peanut', 'Pumpkin = a pumpkin',
          'Chicken = a chicken', 'Vegetable = a vegetable', 'Tofu = a tofu', 'Mild = a mild', 'Coconut = a coconut']),
        list('tcherb', 'Herb', 'herb', 'chopped {}', "didn't chop {}", ['Basil', 'Mint', 'Coriander', 'Lemongrass', 'Ginger',
          'Garlic', 'Chives', 'Lime leaves', 'Spring onion', 'Parsley']),
        list('tcpud', 'Pudding', 'pudding', 'ate {} for pudding', "didn't eat {} for pudding", ['Mango', 'Lychees', 'Pineapple', 'Jelly', 'Ice cream',
          'Pancake = a pancake', 'Melon', 'Custard', 'Sticky rice = sweet sticky rice', 'Papaya']),
      ] }));

    S.push(story({ id: 'snorkeltrip', group: G1, title: 'The Island Snorkel Trip',
      intro: n => `${childN(n)} took a boat out to a little island in the Gulf of Thailand and went snorkelling over the coral.`,
      anchor: C('fish', 'Fish', 3, 1, 'spotted', "didn't spot", 'fish', 'fish'),
      lists: [
        list('stsaw', 'Also saw', 'sea creature', 'saw {}', "didn't see {}", ['Turtle = a turtle', 'Starfish = a starfish', 'Sea urchin = a sea urchin', 'Clownfish = a clownfish', 'Crab = a crab',
          'Seahorse = a seahorse', 'Octopus = an octopus', 'Sea slug = a sea slug', 'Giant clam = a giant clam', 'Shrimp = a shrimp']),
        list('stmask', 'Mask', 'mask', 'wore {} mask', "didn't wear {} mask", ['Blue = a blue', 'Pink = a pink', 'Yellow = a yellow', 'Green = a green', 'Purple = a purple',
          'Orange = an orange', 'Clear = a clear', 'Black = a black', 'Red = a red', 'White = a white']),
        list('stlunch', 'Lunch', 'lunch', 'had {} for lunch', "didn't have {} for lunch", ['Fried rice = fried rice', 'Noodles = noodles', 'Sandwich = a sandwich', 'Chicken = grilled chicken', 'Pineapple = pineapple',
          'Omelette = an omelette', 'Soup = soup', 'Wrap = a wrap', 'Pasta = pasta', 'Salad = a salad']),
      ] }));

    S.push(story({ id: 'mangrovekayak', group: G1, title: 'The Mangrove Kayak Trip',
      intro: n => `${childN(n)} paddled kayaks through the mangrove forests near Krabi, Thailand, gliding between twisty roots and tall limestone cliffs.`,
      anchor: C('creeks', 'Creeks', 2, 1, 'explored', "didn't explore", 'creeks', 'creek'),
      lists: [
        list('mksaw', 'Spotted', 'animal', 'spotted {}', "didn't spot {}", ['Monkey = a monkey', 'Kingfisher = a kingfisher', 'Mudskipper = a mudskipper', 'Crab = a fiddler crab', 'Heron = a heron',
          'Eagle = a sea eagle', 'Lizard = a lizard', 'Otter = an otter', 'Hornbill = a hornbill', 'Butterfly = a butterfly']),
        list('mkkayak', 'Kayak', 'kayak', 'paddled {} kayak', "didn't paddle {} kayak", ['Red = a red', 'Orange = an orange', 'Yellow = a yellow', 'Green = a green', 'Blue = a blue',
          'Purple = a purple', 'Pink = a pink', 'White = a white', 'Striped = a striped', 'Spotty = a spotty']),
        list('mksnack', 'Snack', 'snack', 'nibbled {}', "didn't nibble {}", ['Pineapple = pineapple', 'Crackers = crackers', 'Banana chips = banana chips', 'Peanuts = peanuts', 'Dried mango = dried mango',
          'Cookie = a cookie', 'Watermelon = watermelon', 'Cashews = cashews', 'Rice cake = a rice cake', 'Apple = an apple']),
      ] }));

    S.push(story({ id: 'butterflygarden', group: G1, title: 'The Butterfly Garden',
      intro: n => `${childN(n)} wandered through a big butterfly garden near Chiang Mai, Thailand, where butterflies of every colour flutter among the flowers.`,
      anchor: C('butterflies', 'Butterflies', 3, 1, 'counted', "didn't count", 'butterflies', 'butterfly'),
      lists: [
        list('bgflower', 'Flower', 'flower', 'sniffed {}', "didn't sniff {}", ['Orchid = an orchid', 'Hibiscus = a hibiscus', 'Lotus = a lotus', 'Jasmine = jasmine', 'Frangipani = a frangipani',
          'Marigold = a marigold', 'Sunflower = a sunflower', 'Rose = a rose', 'Lily = a lily', 'Bougainvillea = a bougainvillea']),
        list('bgshirt', 'Shirt', 'shirt', 'wore {} shirt', "didn't wear {} shirt", COLA),
        list('bgdrew', 'Sketched', 'drawing', 'sketched {}', "didn't sketch {}", ['Caterpillar = a caterpillar', 'Cocoon = a cocoon', 'Leaf = a leaf', 'Pond = a pond', 'Bee = a bee',
          'Snail = a snail', 'Ladybird = a ladybird', 'Dragonfly = a dragonfly', 'Moth = a moth', 'Bird = a bird']),
      ] }));

    S.push(story({ id: 'thaiislands', group: G1, title: 'The Thai Islands', personName: 'Island', entity: 'island', entities: 'islands', copula: 'is', ownNames: true,
      names: ['Amber Isle', 'Breeze Island', 'Calm Isle', 'Driftwood Isle', 'Emerald Island', 'Fern Isle', 'Glade Island', 'Honey Isle', 'Indigo Island', 'Jasmine Isle'],
      intro: n => `${Cap(WORDS[n])} little islands sit in the warm blue sea off the west coast of Thailand, each with soft sand and swaying palm trees.`,
      anchor: H('beaches', 'Beaches', 2, 'beaches', 'beach', 'the island with {} beaches'),
      lists: [
        list('tihome', 'Home to', 'wildlife', 'is home to {}', "isn't home to {}", ['Hornbills = hornbills', 'Turtles = turtles', 'Monkeys = monkeys', 'Hermit crabs = hermit crabs', 'Geckos = geckos',
          'Fruit bats = fruit bats', 'Squirrels = squirrels', 'Kingfishers = kingfishers', 'Butterflies = butterflies', 'Starfish = starfish'], 'the island that is home to {}'),
        list('tigrows', 'Grows', 'crop', 'grows {}', "doesn't grow {}", ['Coconuts = coconuts', 'Cashews = cashews', 'Pineapples = pineapples', 'Bananas = bananas', 'Mangoes = mangoes',
          'Rubber trees = rubber trees', 'Papayas = papayas', 'Limes = limes', 'Durians = durians', 'Rambutans = rambutans'], 'the island that grows {}'),
        list('tiboasts', 'Has', 'feature', 'boasts {}', "doesn't boast {}", ['Lighthouse = a lighthouse', 'Sea cave = a sea cave', 'Viewpoint = a viewpoint', 'Lagoon = a lagoon', 'Waterfall = a waterfall',
          'Jetty = a wooden jetty', 'Sandbar = a sandbar', 'Hot spring = a hot spring', 'Treehouse = a treehouse cafe', 'Rock arch = a rock arch'], 'the island that boasts {}'),
      ] }));

    S.push(story({ id: 'bangkokcanals', group: G1, title: 'The Bangkok Canals', personName: 'Canal', entity: 'canal', entities: 'canals', copula: 'is', ownNames: true,
      names: ['Arrow Canal', 'Bell Canal', 'Clover Canal', 'Dove Canal', 'Echo Canal', 'Fig Canal', 'Glow Canal', 'Hazel Canal', 'Iris Canal', 'Juniper Canal'],
      intro: n => `${Cap(WORDS[n])} old canals wind through the city of Bangkok, Thailand, lined with wooden houses on stilts and little boat docks.`,
      anchor: H('bridges', 'Bridges', 2, 'bridges', 'bridge', 'the canal with {} bridges'),
      lists: [
        list('bcpasses', 'Passes', 'landmark', 'passes {}', "doesn't pass {}", ['Market = a market', 'School = a school', 'Park = a park', 'Bakery = a bakery', 'Library = a library',
          'Noodle shop = a noodle shop', 'Flower shop = a flower shop', 'Toy shop = a toy shop', 'Cafe = a cafe', 'Bookshop = a bookshop'], 'the canal that passes {}'),
        list('bcbusy', 'Busy with', 'boats', 'is busy with {}', "isn't busy with {}", ['Rowing boats = rowing boats', 'Water taxis = water taxis', 'Longtail boats = longtail boats', 'Kayaks = kayaks', 'Canoes = canoes',
          'Ferries = ferries', 'Barges = barges', 'Paddle boats = paddle boats', 'Houseboats = houseboats', 'Sampans = sampans'], 'the canal busy with {}'),
        list('bcsmells', 'Smells of', 'smell', 'smells of {}', "doesn't smell of {}", ['Jasmine = jasmine', 'Lemongrass = lemongrass', 'Coffee = coffee', 'Lime = lime', 'Pancakes = pancakes',
          'Coconut = coconut', 'Ginger = ginger', 'Garlic = garlic', 'Popcorn = popcorn', 'Toast = toast'], 'the canal that smells of {}'),
      ] }));

    S.push(story({ id: 'longtailbuilders', group: G1, title: 'The Longtail Boat Builders', personName: 'Builder', entity: 'builder', entities: 'builders',
      intro: n => `${Cap(WORDS[n])} boat builders worked in a boatyard on the coast of Thailand, making long wooden boats with an engine on a long pole at the back.`,
      anchor: C('boats', 'Boats', 2, 1, 'launched', "didn't launch", 'boats', 'boat'),
      lists: [
        list('lbstripes', 'Stripes', 'stripe colour', 'painted {} stripes', "didn't paint {} stripes", COLN),
        list('lbwood', 'Wood', 'wood', 'shaped a hull from {}', "didn't shape a hull from {}", ['Teak = teak', 'Pine = pine', 'Mahogany = mahogany', 'Rosewood = rosewood', 'Cedar = cedar',
          'Rubberwood = rubberwood', 'Ironwood = ironwood', 'Mango wood = mango wood', 'Coconut wood = coconut wood', 'Acacia = acacia'], 'the builder who shaped a hull from {}'),
        list('lblunch', 'Lunch', 'lunch', 'had {} at lunchtime', "didn't have {} at lunchtime", ['Fried rice = fried rice', 'Noodle soup = noodle soup', 'Pad thai = pad thai', 'Omelette = an omelette', 'Satay = satay',
          'Spring rolls = spring rolls', 'Papaya salad = papaya salad', 'Grilled fish = grilled fish', 'Prawn curry = prawn curry', 'Dumplings = dumplings']),
      ] }));

    S.push(story({ id: 'fruitcarvers', group: G1, title: 'The Fruit Carvers', personName: 'Carver', entity: 'carver', entities: 'carvers',
      intro: n => `${Cap(WORDS[n])} fruit carvers worked in a hotel kitchen in Bangkok, Thailand, turning melons and papayas into flowers and birds.`,
      anchor: C('melons', 'Melons', 2, 1, 'shaped', "didn't shape", 'melons', 'melon'),
      lists: [
        list('fcshape', 'Sculpted', 'shape', 'sculpted {}', "didn't sculpt {}", ['Rose = a rose', 'Swan = a swan', 'Lotus = a lotus', 'Bird = a bird', 'Fish = a fish',
          'Leaf = a leaf', 'Butterfly = a butterfly', 'Star = a star', 'Heart = a heart', 'Tulip = a tulip']),
        list('fcknife', 'Knife', 'knife', 'held {} knife', "didn't hold {} knife", ['Tiny = a tiny', 'Curved = a curved', 'Pointed = a pointed', 'Thin = a thin', 'Short = a short',
          'Silver = a silver', 'Wooden-handled = a wooden-handled', 'Red-handled = a red-handled', 'Folding = a folding', 'Sharp = a sharp'], 'the carver who held {} knife'),
        list('fcfor', 'Made for', 'occasion', 'made a display for {}', "didn't make a display for {}", ['Wedding = a wedding', 'Birthday = a birthday', 'Party = a party', 'Banquet = a banquet', 'Picnic = a picnic',
          'Concert = a concert', 'Prize day = a prize day', 'Anniversary = an anniversary', 'Dinner = a dinner', 'Reunion = a reunion'], 'the carver who made a display for {}'),
      ] }));

    S.push(story({ id: 'streetcooks', group: G1, title: 'The Street Food Cooks', personName: 'Cook', entity: 'cook', entities: 'cooks',
      intro: n => `${Cap(WORDS[n])} cooks ran little food carts on a busy street in Bangkok, Thailand, frying and grilling until late in the evening.`,
      anchor: C('plates', 'Plates', 20, 10, 'served', "didn't serve", 'plates', 'plate'),
      lists: [
        list('scfried', 'Fried', 'food', 'fried {}', "didn't fry {}", ['Noodles = noodles', 'Rice = rice', 'Eggs = eggs', 'Bananas = bananas', 'Spring rolls = spring rolls',
          'Chicken = chicken', 'Tofu = tofu', 'Prawns = prawns', 'Fish cakes = fish cakes', 'Dumplings = dumplings']),
        list('sccart', 'Cart', 'cart', 'pushed {} cart', "didn't push {} cart", COLA, 'the cook who pushed {} cart'),
        list('scparked', 'Parked', 'spot', 'parked {}', "didn't park {}", ['Corner = on a corner', 'Bus stop = by a bus stop', 'School = outside a school', 'Park = by a park', 'Station = near a station',
          'Market = by a market', 'Bridge = under a bridge', 'Cinema = outside a cinema', 'Library = by a library', 'Office = outside an office'], 'the cook who parked {}'),
      ] }));

    // ---------- Vietnam and Laos (11-20) ----------
    const G2 = 'Vietnam and Laos';

    S.push(story({ id: 'halongbay', group: G2, title: 'The Ha Long Bay Cruise',
      intro: n => `${childN(n)} sailed through Ha Long Bay, Vietnam, where green limestone islands rise straight out of the sea.`,
      anchor: C('islands', 'Islands', 3, 1, 'counted', "didn't count", 'islands', 'island'),
      lists: [
        list('hbtried', 'Tried', 'activity', 'tried {}', "didn't try {}", ['Kayaking = kayaking', 'Swimming = swimming', 'Fishing = fishing', 'Cooking = a cooking class', 'Painting = painting',
          'Rowing = rowing', 'Snorkelling = snorkelling', 'Paddleboarding = paddleboarding', 'Stargazing = stargazing', 'Cave walk = a cave walk']),
        list('hbspotted', 'Spotted', 'sight', 'spotted {}', "didn't spot {}", ['Eagle = an eagle', 'Monkey = a monkey', 'Junk = a red-sailed junk', 'Floating house = a floating house', 'Lighthouse = a lighthouse',
          'Kingfisher = a kingfisher', 'Rainbow = a rainbow', 'Pearl farm = a pearl farm', 'Hidden beach = a hidden beach', 'Rock arch = a rock arch']),
        list('hbate', 'Munched', 'food', 'munched {}', "didn't munch {}", ['Spring rolls = spring rolls', 'Prawns = prawns', 'Squid = squid', 'Clams = clams', 'Noodles = noodles',
          'Mango = mango', 'Dragon fruit = dragon fruit', 'Pancake = a pancake', 'Crab = crab', 'Omelette = an omelette']),
      ] }));

    S.push(story({ id: 'lanternworkshop', group: G2, title: 'The Lantern Workshop',
      intro: n => `${childN(n)} made silk lanterns at a workshop in Hoi An, Vietnam, stretching bright silk over bamboo frames.`,
      anchor: C('lanterns', 'Lanterns', 2, 1, 'made', "didn't make", 'lanterns', 'lantern'),
      lists: [
        list('lwsilk', 'Silk', 'silk colour', 'chose {} silk', "didn't choose {} silk", ['Red', 'Yellow', 'Blue', 'Green', 'Purple',
          'Pink', 'Orange', 'Gold', 'Turquoise', 'White']),
        list('lwframe', 'Frame', 'frame', 'picked {} frame', "didn't pick {} frame", ['Round = a round', 'Diamond = a diamond-shaped', 'Star = a star-shaped', 'Heart = a heart-shaped', 'Tall = a tall',
          'Square = a square', 'Oval = an oval', 'Pumpkin = a pumpkin-shaped', 'Ball = a ball-shaped', 'Fish = a fish-shaped']),
        list('lwtassel', 'Tassel', 'tassel', 'added {} tassel', "didn't add {} tassel", ['Long = a long', 'Short = a short', 'Fluffy = a fluffy', 'Beaded = a beaded', 'Twisted = a twisted',
          'Double = a double', 'Tiny = a tiny', 'Plaited = a plaited', 'Thick = a thick', 'Swishy = a swishy']),
      ] }));

    S.push(story({ id: 'hanoifood', group: G2, title: 'The Hanoi Food Walk',
      intro: n => `${childN(n)} went on a food walk through the old streets of Hanoi, Vietnam, perching on tiny stools to taste dishes from the street stalls.`,
      anchor: C('stalls', 'Stalls', 3, 1, 'tried', "didn't try", 'stalls', 'stall'),
      lists: [
        list('hfbowl', 'Bowl', 'bowl', 'slurped {}', "didn't slurp {}", ['Pho = pho', 'Bun cha = bun cha', 'Crab soup = crab soup', 'Chicken soup = chicken soup', 'Glass noodles = glass noodles',
          'Egg noodles = egg noodles', 'Duck soup = duck soup', 'Tofu soup = tofu soup', 'Beef soup = beef soup', 'Fish soup = fish soup']),
        list('hfsnack', 'Snack', 'snack', 'nibbled {}', "didn't nibble {}", ['Banh mi = a banh mi', 'Spring roll = a spring roll', 'Sticky rice = sticky rice', 'Pancake = a crispy pancake', 'Doughnut = a doughnut',
          'Corn = grilled corn', 'Mango = mango slices', 'Bun = a pork bun', 'Bean cake = a green bean cake', 'Waffle = a waffle']),
        list('hfdrink', 'Drink', 'drink', 'sipped {}', "didn't sip {}", ['Lime juice = lime juice', 'Sugarcane = sugarcane juice', 'Coconut water = coconut water', 'Soy milk = soy milk', 'Jasmine tea = jasmine tea',
          'Passion fruit = passion fruit juice', 'Lemonade = lemonade', 'Milk tea = milk tea', 'Hot chocolate = hot chocolate', 'Water = water']),
      ] }));

    S.push(story({ id: 'caveboat', group: G2, title: 'The Cave Boat Trip',
      intro: n => `${childN(n)} floated by rowing boat into a huge river cave in Phong Nha, Vietnam, where lamps lit up strange rock shapes.`,
      anchor: C('rockshapes', 'Rock shapes', 3, 1, 'named', "didn't name", 'rock shapes', 'rock shape'),
      lists: [
        list('cblike', 'Spotted', 'rock they spotted', 'spotted a rock like {}', "didn't spot a rock like {}", ['Dragon = a dragon', 'Elephant = an elephant', 'Castle = a castle', 'Owl = an owl', 'Teapot = a teapot',
          'Whale = a whale', 'Face = a face', 'Mushroom = a mushroom', 'Tower = a tower', 'Rabbit = a rabbit'], 'the child who spotted a rock like {}'),
        list('cbjacket', 'Life jacket', 'life jacket', 'wore {} life jacket', "didn't wear {} life jacket", COLA),
        list('cbshout', 'Shouted', 'word they shouted', 'shouted {} to hear the echo', "didn't shout {} to hear the echo", ['Hello = hello', 'Yoo-hoo = yoo-hoo', 'Cooee = cooee', 'Peekaboo = peekaboo', 'Hooray = hooray',
          'Wow = wow', 'Ahoy = ahoy', 'Hi = hi', 'Boo = boo', 'Yippee = yippee'], 'the child who shouted {}'),
      ] }));

    S.push(story({ id: 'turquoisepools', group: G2, title: 'The Turquoise Waterfall',
      intro: n => `${childN(n)} swam in the milky blue pools below a big waterfall near Luang Prabang, Laos, where the water tumbles down step after step.`,
      anchor: C('pools', 'Pools', 2, 1, 'tried', "didn't try", 'pools', 'pool'),
      lists: [
        list('tpsuit', 'Swimsuit', 'swimsuit', 'wore {} swimsuit', "didn't wear {} swimsuit", ['Red = a red', 'Blue = a blue', 'Green = a green', 'Yellow = a yellow', 'Pink = a pink',
          'Purple = a purple', 'Spotty = a spotty', 'Striped = a striped', 'Flowery = a flowery', 'Orange = an orange']),
        list('tpwatched', 'Watched', 'creature', 'watched {}', "didn't watch {}", ['Butterflies = butterflies', 'Dragonflies = dragonflies', 'Little fish = little fish', 'Frogs = frogs', 'Kingfishers = kingfishers',
          'Squirrels = squirrels', 'Beetles = beetles', 'Swallows = swallows', 'Snails = snails', 'Ducks = ducks']),
        list('tppicnic', 'Picnic', 'picnic food', 'shared {}', "didn't share {}", ['Sticky rice = sticky rice', 'Mango = mango', 'Baguette = a baguette', 'Bananas = bananas', 'Grilled chicken = grilled chicken',
          'Pineapple = pineapple', 'Crackers = crackers', 'Pancakes = pancakes', 'Watermelon = watermelon', 'Sandwiches = sandwiches']),
      ] }));

    S.push(story({ id: 'mekongislands', group: G2, title: 'The Mekong River Islands', personName: 'Island', entity: 'island', entities: 'islands', copula: 'is', ownNames: true,
      names: ['Acorn Island', 'Bluebird Island', 'Cinnamon Island', 'Dawn Island', 'Elder Island', 'Feather Island', 'Garnet Island', 'Hollow Island', 'Ivy Island', 'Jasper Island'],
      intro: n => `${Cap(WORDS[n])} green islands lie in the wide Mekong River in southern Vietnam, covered in fruit orchards and linked by little boats.`,
      anchor: H('jetties', 'Jetties', 2, 'jetties', 'jetty', 'the island with {} jetties'),
      lists: [
        list('migrows', 'Grows', 'fruit', 'grows {}', "doesn't grow {}", ['Longans = longans', 'Pomelos = pomelos', 'Rambutans = rambutans', 'Mangoes = mangoes', 'Durians = durians',
          'Coconuts = coconuts', 'Jackfruit = jackfruit', 'Star fruit = star fruit', 'Papayas = papayas', 'Bananas = bananas'], 'the island that grows {}'),
        list('mimakes', 'Makes', 'craft', 'makes {}', "doesn't make {}", ['Honey = honey', 'Rice paper = rice paper', 'Baskets = baskets', 'Mats = woven mats', 'Toffee = toffee',
          'Jam = jam', 'Bricks = bricks', 'Pottery = pottery', 'Hats = straw hats', 'Brooms = brooms'], 'the island that makes {}'),
        list('mihome', 'Home to', 'animals', 'is home to {}', "isn't home to {}", ['Ducks = ducks', 'Herons = herons', 'Water buffalo = water buffalo', 'Geese = geese', 'Kingfishers = kingfishers',
          'Frogs = frogs', 'Fireflies = fireflies', 'Storks = storks', 'Egrets = egrets', 'Chickens = chickens'], 'the island that is home to {}'),
      ] }));

    S.push(story({ id: 'oldtownlanes', group: G2, title: 'The Old Town Lanes', personName: 'Lane', entity: 'lane', entities: 'lanes', copula: 'is', ownNames: true,
      names: ['Almond Lane', 'Birch Lane', 'Cricket Lane', 'Daisy Lane', 'Elm Lane', 'Fable Lane', 'Glade Lane', 'Holly Lane', 'Inkwell Lane', 'Jolly Lane'],
      intro: n => `${Cap(WORDS[n])} narrow lanes wind through the old town of Hoi An, Vietnam, lined with yellow houses and little shops.`,
      anchor: H('cafes', 'Cafes', 2, 'cafes', 'cafe', 'the lane with {} cafes'),
      lists: [
        list('olsells', 'Sells', 'goods', 'sells {}', "doesn't sell {}", ['Silk = silk', 'Lanterns = lanterns', 'Shoes = shoes', 'Paintings = paintings', 'Spices = spices',
          'Teapots = teapots', 'Kites = kites', 'Puppets = puppets', 'Hats = hats', 'Postcards = postcards'], 'the lane that sells {}'),
        list('olleads', 'Leads to', 'place', 'leads to {}', "doesn't lead to {}", ['River = a river', 'Market = a market', 'Bridge = a bridge', 'Park = a park', 'Beach road = a beach road',
          'Harbour = a harbour', 'Square = a square', 'Garden = a garden', 'Ferry stop = a ferry stop', 'Bakery = a bakery'], 'the lane that leads to {}'),
        list('olshutters', 'Shutters', 'shutter colour', 'shows off {} shutters', "doesn't show off {} shutters", ['Green', 'Blue', 'Red', 'Brown', 'Turquoise',
          'Purple', 'Pink', 'Orange', 'White', 'Grey'], 'the lane with {} shutters'),
      ] }));

    S.push(story({ id: 'conicalhats', group: G2, title: 'The Conical Hat Makers', personName: 'Maker', entity: 'maker', entities: 'makers',
      intro: n => `${Cap(WORDS[n])} hat makers worked in a village near Hue, Vietnam, stitching palm leaves over bamboo rings to make pointed hats.`,
      anchor: C('hats', 'Hats', 3, 1, 'finished', "didn't finish", 'hats', 'hat'),
      lists: [
        list('htpaint', 'Painted', 'picture', 'painted on {}', "didn't paint on {}", ['Bamboo = bamboo', 'Boat = a boat', 'Crane = a crane', 'Lotus = a lotus', 'Rice field = a rice field',
          'Bridge = a bridge', 'Moon = a moon', 'Fish = a fish', 'Butterfly = a butterfly', 'Mountain = a mountain']),
        list('htribbon', 'Ribbon', 'ribbon', 'stitched on {} ribbon', "didn't stitch on {} ribbon", COLA, 'the maker who stitched on {} ribbon'),
        list('htsold', 'Sold to', 'customer', 'sold some to {}', "didn't sell any to {}", ['Market = a market', 'Shop = a shop', 'Farmer = a farmer', 'Visitor = a visitor', 'Hotel = a hotel',
          'School = a school', 'Museum = a museum', 'Cafe = a cafe', 'Neighbour = a neighbour', 'Teacher = a teacher'], 'the maker who sold some to {}'),
      ] }));

    S.push(story({ id: 'ricepapermakers', group: G2, title: 'The Rice Paper Makers', personName: 'Maker', entity: 'maker', entities: 'makers',
      intro: n => `${Cap(WORDS[n])} rice paper makers worked in a village in Vietnam, spreading thin rice batter over steam and drying the sheets on bamboo racks in the sun.`,
      anchor: C('sheets', 'Sheets', 20, 10, 'dried', "didn't dry", 'sheets', 'sheet'),
      lists: [
        list('rpmixed', 'Mixed in', 'flavour', 'mixed in {}', "didn't mix in {}", ['Sesame = sesame seeds', 'Coconut = coconut', 'Chilli = chilli', 'Garlic = garlic', 'Shrimp = dried shrimp',
          'Onion = onion', 'Pepper = black pepper', 'Ginger = ginger', 'Lemongrass = lemongrass', 'Sea salt = sea salt']),
        list('rpracks', 'Racks', 'drying place', 'set racks out {}', "didn't set racks out {}", ['Yard = in a yard', 'Roof = on a roof', 'Riverbank = by a riverbank', 'Field = in a field', 'Road = by a road',
          'Garden = in a garden', 'Porch = on a porch', 'Hillside = on a hillside', 'Beach = on a beach', 'Wall = by a wall'], 'the maker who set racks out {}'),
        list('rpsent', 'Sent to', 'customer', 'sent a batch to {}', "didn't send a batch to {}", ['Restaurant = a restaurant', 'Market = a market', 'Shop = a shop', 'Hotel = a hotel', 'Cafe = a cafe',
          'School = a school', 'Food stall = a food stall', 'Chef = a chef', 'Supermarket = a supermarket', 'Canteen = a canteen'], 'the maker who sent a batch to {}'),
      ] }));

    S.push(story({ id: 'eggcoffee', group: G2, title: 'The Egg Coffee Makers', personName: 'Owner', entity: 'owner', entities: 'owners',
      intro: n => `${Cap(WORDS[n])} cafe owners in Hanoi, Vietnam, beat egg yolks with sugar into a sweet foam to float on top of coffee.`,
      anchor: C('cups', 'Cups', 20, 10, 'poured', "didn't pour", 'cups', 'cup'),
      lists: [
        list('ecwhisk', 'Whisk', 'whisk', 'whisked with {} whisk', "didn't whisk with {} whisk", ['Wooden = a wooden', 'Metal = a metal', 'Tiny = a tiny', 'Big = a big', 'Electric = an electric',
          'Balloon = a balloon', 'Spiral = a spiral', 'Old = an old', 'Bamboo = a bamboo', 'Silver = a silver'], 'the owner who whisked with {} whisk'),
        list('ectop', 'Topped with', 'topping', 'topped each with {}', "didn't top any with {}", ['Cocoa = cocoa', 'Cinnamon = cinnamon', 'Coconut flakes = coconut flakes', 'Chocolate = chocolate shavings', 'Nutmeg = nutmeg',
          'Caramel = caramel', 'Honey = honey', 'Vanilla = vanilla', 'Orange zest = orange zest', 'Mint = a mint leaf'], 'the owner who topped each with {}'),
        list('eccafe', 'Cafe', 'cafe spot', 'ran a cafe {}', "didn't run a cafe {}", ['Lakeside = by a lake', 'Upstairs = upstairs', 'Alley = down an alley', 'Corner = on a corner', 'Rooftop = on a rooftop',
          'Market = by a market', 'Park = by a park', 'Station = near a station', 'Railway = by a railway', 'River = by a river'], 'the owner who ran a cafe {}'),
      ] }));

    // ---------- Malaysia and Singapore (21-30) ----------
    const G3 = 'Malaysia and Singapore';

    S.push(story({ id: 'hawkercentre', group: G3, title: 'The Hawker Centre',
      intro: n => `${childN(n)} shared a big table at a busy hawker centre in Singapore, choosing food from lots of little stalls.`,
      anchor: C('dishes', 'Dishes', 2, 1, 'shared', "didn't share", 'dishes', 'dish'),
      lists: [
        list('hcmain', 'Ordered', 'main dish', 'ordered {}', "didn't order {}", ['Chicken rice = chicken rice', 'Laksa = laksa', 'Satay = satay', 'Fried noodles = fried noodles', 'Dumplings = dumplings',
          'Carrot cake = carrot cake', 'Roti = roti', 'Prawn noodles = prawn noodles', 'Oyster omelette = an oyster omelette', 'Duck rice = duck rice']),
        list('hcdrink', 'Drink', 'drink', 'drank {}', "didn't drink {}", ['Lime juice = lime juice', 'Soy milk = soy milk', 'Sugarcane juice = sugarcane juice', 'Barley water = barley water', 'Jasmine tea = jasmine tea',
          'Coconut water = coconut water', 'Lychee juice = lychee juice', 'Watermelon juice = watermelon juice', 'Rose milk = rose milk', 'Lemon tea = lemon tea']),
        list('hcpud', 'Pudding', 'pudding', 'finished with {}', "didn't finish with {}", ['Shaved ice = shaved ice', 'Mango pudding = mango pudding', 'Peanut pancake = a peanut pancake', 'Ice cream = ice cream', 'Egg tart = an egg tart',
          'Grass jelly = grass jelly', 'Bean soup = red bean soup', 'Kaya toast = kaya toast', 'Banana fritters = banana fritters', 'Sago = sago pudding']),
      ] }));

    S.push(story({ id: 'supertrees', group: G3, title: 'The Supertree Gardens',
      intro: n => `${childN(n)} explored a garden in Singapore full of giant metal trees covered in plants, with a walkway high up between them.`,
      anchor: C('trees', 'Trees', 3, 1, 'counted', "didn't count", 'trees', 'tree'),
      lists: [
        list('stwander', 'Wandered through', 'garden', 'wandered through {}', "didn't wander through {}", ['Cloud forest = a misty cloud forest', 'Flower dome = a flower dome', 'Orchid house = an orchid house', 'Cactus garden = a cactus garden', 'Fern house = a fern house',
          'Rose garden = a rose garden', 'Spice garden = a spice garden', 'Lily garden = a water lily garden', 'Bamboo grove = a bamboo grove', 'Maze = a hedge maze']),
        list('stlights', 'Lights', 'light colour', 'liked {} lights best', "didn't like {} lights best", ['Red', 'Blue', 'Green', 'Yellow', 'Pink', 'Purple', 'Orange', 'White', 'Gold', 'Turquoise'], 'the child who liked {} lights best'),
        list('stsouv', 'Souvenir', 'souvenir', 'bought {}', "didn't buy {}", ['Postcard = a postcard', 'Keyring = a keyring', 'Magnet = a fridge magnet', 'Pencil = a pencil', 'Badge = a badge',
          'Seeds = a packet of seeds', 'Notebook = a notebook', 'Bookmark = a bookmark', 'Cuddly toy = a cuddly toy', 'Stickers = a sticker sheet']),
      ] }));

    S.push(story({ id: 'highlandstrawberry', group: G3, title: 'The Highland Strawberry Farm',
      intro: n => `${childN(n)} picked strawberries at a farm in the cool green Cameron Highlands, Malaysia, where the fields climb up the hillsides.`,
      anchor: C('punnets', 'Punnets', 2, 1, 'filled', "didn't fill", 'punnets', 'punnet'),
      lists: [
        list('sftreat', 'Treat', 'strawberry treat', 'tasted {}', "didn't taste {}", ['Milkshake = a milkshake', 'Jam tart = a jam tart', 'Ice cream = ice cream', 'Smoothie = a smoothie', 'Pancake = a pancake',
          'Scone = a scone', 'Yogurt = a yogurt', 'Sponge cake = a sponge cake', 'Waffle = a waffle', 'Ice lolly = an ice lolly']),
        list('sfsaw', 'Spotted', 'thing seen', 'spotted {}', "didn't spot {}", ['Bee = a bee', 'Butterfly = a butterfly', 'Ladybird = a ladybird', 'Snail = a snail', 'Beetle = a beetle',
          'Bird = a little bird', 'Caterpillar = a caterpillar', 'Rainbow = a rainbow', 'Scarecrow = a scarecrow', 'Tractor = a tractor']),
        list('sfboots', 'Wellies', 'wellies', 'pulled on {} wellies', "didn't pull on {} wellies", ['Red', 'Blue', 'Green', 'Yellow', 'Pink',
          'Purple', 'Spotty', 'Striped', 'Black', 'Flowery'], 'the child who pulled on {} wellies'),
      ] }));

    S.push(story({ id: 'turtlehatchery', group: G3, title: 'The Turtle Hatchery',
      intro: n => `${childN(n)} visited a turtle hatchery on an island off the east coast of Malaysia, where helpers keep turtle eggs safe until they hatch.`,
      anchor: C('hatchlings', 'Hatchlings', 3, 1, 'watched', "didn't watch", 'hatchlings', 'hatchling'),
      lists: [
        list('thlearn', 'Learned about', 'topic', 'learned about {}', "didn't learn about {}", ['Nests = nests', 'Eggs = eggs', 'Flippers = flippers', 'Shells = shells', 'Jellyfish = jellyfish',
          'Seagrass = seagrass', 'Tides = tides', 'Moonlight = moonlight', 'Beaches = beaches', 'Coral = coral']),
        list('thmade', 'Made', 'craft', 'made {}', "didn't make {}", ['Sandcastle = a sandcastle', 'Poster = a poster', 'Badge = a badge', 'Bracelet = a bracelet', 'Clay model = a clay model',
          'Painting = a painting', 'Paper boat = a paper boat', 'Kite = a kite', 'Mobile = a mobile', 'Card = a card']),
        list('thtowel', 'Towel', 'towel', 'carried {} towel', "didn't carry {} towel", ['Red = a red', 'Blue = a blue', 'Green = a green', 'Yellow = a yellow', 'Pink = a pink',
          'Purple = a purple', 'Striped = a striped', 'Spotty = a spotty', 'Orange = an orange', 'White = a white']),
      ] }));

    S.push(story({ id: 'streetart', group: G3, title: 'The Street Art Trail',
      intro: n => `${childN(n)} followed a street art trail around George Town, Malaysia, hunting for painted walls and little iron pictures.`,
      anchor: C('pictures', 'Pictures', 3, 1, 'found', "didn't find", 'pictures', 'picture'),
      lists: [
        list('saposed', 'Posed beside', 'painting', 'posed beside {}', "didn't pose beside {}", ['Cat = a cat', 'Bicycle = a bicycle', 'Motorbike = a motorbike', 'Boat = a boat', 'Swing = a swing',
          'Kite = a kite', 'Giant = a friendly giant', 'Dragon = a dragon', 'Rabbit = a rabbit', 'Lion = a lion']),
        list('sabottle', 'Water bottle', 'water bottle', 'carried {} water bottle', "didn't carry {} water bottle", COLA),
        list('sacool', 'Cooled off with', 'treat', 'cooled off with {}', "didn't cool off with {}", ['Shaved ice = shaved ice', 'Coconut = a coconut', 'Ice cream = ice cream', 'Lime juice = lime juice', 'Smoothie = a smoothie',
          'Iced tea = iced tea', 'Ice lolly = an ice lolly', 'Slushie = a slushie', 'Sorbet = sorbet', 'Milkshake = a milkshake']),
      ] }));

    S.push(story({ id: 'teaestates', group: G3, title: 'The Highland Tea Estates', personName: 'Estate', entity: 'estate', entities: 'estates', copula: 'is', ownNames: true,
      names: ['Alder Estate', 'Breeze Estate', 'Cloudview Estate', 'Dell Estate', 'Ember Estate', 'Foxglove Estate', 'Gully Estate', 'Hillcrest Estate', 'Iris Estate', 'Juniper Estate'],
      intro: n => `${Cap(WORDS[n])} tea estates cover the misty hills of the Cameron Highlands, Malaysia, with neat rows of tea bushes running down the slopes.`,
      anchor: H('sheds', 'Drying sheds', 2, 'drying sheds', 'drying shed', 'the estate with {} drying sheds'),
      lists: [
        list('teview', 'Looks over', 'view', 'looks over {}', "doesn't look over {}", ['Valley = a valley', 'Lake = a lake', 'Waterfall = a waterfall', 'River = a river', 'Village = a village',
          'Forest = a forest', 'Town = a town', 'Strawberry farm = a strawberry farm', 'Market garden = a market garden', 'Rose garden = a rose garden'], 'the estate that looks over {}'),
        list('teserves', 'Serves', 'tea treat', 'serves {}', "doesn't serve {}", ['Scones = scones', 'Chocolate cake = chocolate cake', 'Pancakes = pancakes', 'Shortbread = shortbread', 'Muffins = muffins',
          'Jam tarts = jam tarts', 'Toast = toast', 'Biscuits = biscuits', 'Flapjacks = flapjacks', 'Sandwiches = sandwiches'], 'the estate that serves {}'),
        list('tehome', 'Home to', 'wildlife', 'is home to {}', "isn't home to {}", ['Butterflies = butterflies', 'Squirrels = squirrels', 'Owls = owls', 'Beetles = beetles', 'Frogs = frogs',
          'Bees = bees', 'Swifts = swifts', 'Lizards = lizards', 'Porcupines = porcupines', 'Dragonflies = dragonflies'], 'the estate that is home to {}'),
      ] }));

    S.push(story({ id: 'orchidgardens', group: G3, title: 'The Orchid Gardens', personName: 'Garden', entity: 'garden', entities: 'gardens', copula: 'is', ownNames: true,
      names: ['Azure Garden', 'Bloom Garden', 'Cascade Garden', 'Dove Garden', 'Elfin Garden', 'Fable Garden', 'Gleam Garden', 'Haven Garden', 'Isle Garden', 'Jewel Garden'],
      intro: n => `${Cap(WORDS[n])} orchid gardens are tucked away in Singapore, each full of flowers in every shape and colour.`,
      anchor: H('greenhouses', 'Greenhouses', 2, 'greenhouses', 'greenhouse', 'the garden with {} greenhouses'),
      lists: [
        list('ogfamous', 'Famous for', 'orchid colour', 'is famous for {} orchids', "isn't famous for {} orchids", ['Purple', 'White', 'Yellow', 'Pink', 'Orange',
          'Red', 'Spotty', 'Striped', 'Cream', 'Peach'], 'the garden famous for {} orchids'),
        list('ogboasts', 'Has', 'feature', 'boasts {}', "doesn't boast {}", ['Fountain = a fountain', 'Bridge = a bridge', 'Lily pond = a lily pond', 'Flower tunnel = a flower tunnel', 'Waterfall = a waterfall',
          'Gazebo = a gazebo', 'Archway = an archway', 'Maze = a maze', 'Sundial = a sundial', 'Treehouse = a treehouse'], 'the garden that boasts {}'),
        list('ogwelcomes', 'Welcomes', 'visiting wildlife', 'welcomes {}', "doesn't welcome {}", ['Butterflies = butterflies', 'Bees = bees', 'Sunbirds = sunbirds', 'Moths = moths', 'Dragonflies = dragonflies',
          'Squirrels = squirrels', 'Geckos = geckos', 'Beetles = beetles', 'Kingfishers = kingfishers', 'Herons = herons'], 'the garden that welcomes {}'),
      ] }));

    S.push(story({ id: 'sataycooks', group: G3, title: 'The Satay Cooks', personName: 'Cook', entity: 'cook', entities: 'cooks',
      intro: n => `${Cap(WORDS[n])} satay cooks grilled skewers over glowing charcoal at an evening market in Kuala Lumpur, Malaysia.`,
      anchor: C('skewers', 'Skewers', 20, 10, 'grilled', "didn't grill", 'skewers', 'skewer'),
      lists: [
        list('symeat', 'Threaded', 'filling', 'threaded {} onto sticks', "didn't thread {} onto sticks", ['Chicken = chicken', 'Beef = beef', 'Lamb = lamb', 'Prawns = prawns', 'Tofu = tofu',
          'Mushrooms = mushrooms', 'Fish = fish', 'Squid = squid', 'Peppers = peppers', 'Pineapple = pineapple'], 'the cook who threaded {} onto sticks'),
        list('sysauce', 'Sauce', 'sauce', 'stirred a pot of {}', "didn't stir a pot of {}", ['Peanut sauce = peanut sauce', 'Chilli sauce = chilli sauce', 'Soy sauce = sweet soy sauce', 'Honey glaze = honey glaze', 'Garlic dip = garlic dip',
          'Tamarind = tamarind sauce', 'Curry sauce = curry sauce', 'Mango dip = mango dip', 'Ginger dip = ginger dip', 'Sesame dip = sesame dip']),
        list('syfan', 'Fan', 'fan', 'waved {} fan', "didn't wave {} fan", ['Bamboo = a bamboo', 'Paper = a paper', 'Woven = a woven', 'Red = a red', 'Round = a round',
          'Big = a big', 'Tiny = a tiny', 'Feathered = a feathered', 'Folding = a folding', 'Palm-leaf = a palm-leaf'], 'the cook who waved {} fan'),
      ] }));

    S.push(story({ id: 'duriansellers', group: G3, title: 'The Durian Sellers', personName: 'Seller', entity: 'seller', entities: 'sellers',
      intro: n => `${Cap(WORDS[n])} fruit sellers ran stalls at a roadside market in Malaysia, piling up spiky durians, a fruit famous for its very strong smell.`,
      anchor: C('durians', 'Durians', 20, 10, 'sold', "didn't sell", 'durians', 'durian'),
      lists: [
        list('dsalso', 'Also sold', 'other fruit', 'stacked up {}', "didn't stack up {}", ['Mangosteens = mangosteens', 'Rambutans = rambutans', 'Jackfruit = jackfruit', 'Pineapples = pineapples', 'Papayas = papayas',
          'Bananas = bananas', 'Mangoes = mangoes', 'Star fruit = star fruit', 'Dragon fruit = dragon fruit', 'Longans = longans']),
        list('dsgloves', 'Gloves', 'gloves', 'wore {} gloves', "didn't wear {} gloves", COLN, 'the seller who wore {} gloves'),
        list('dsumb', 'Umbrella', 'umbrella', 'put up {} umbrella', "didn't put up {} umbrella", ['Striped = a striped', 'Spotty = a spotty', 'Checked = a checked', 'Flowery = a flowery', 'Giant = a giant',
          'Square = a square', 'Fringed = a fringed', 'Tartan = a tartan', 'Faded = a faded', 'Patched = a patched'], 'the seller who put up {} umbrella'),
      ] }));

    S.push(story({ id: 'pulledtea', group: G3, title: 'The Pulled Tea Makers', personName: 'Maker', entity: 'maker', entities: 'makers',
      intro: n => `${Cap(WORDS[n])} tea makers worked at stalls in Malaysia, pouring milky tea from one jug to another high in the air to make it frothy.`,
      anchor: C('glasses', 'Glasses', 20, 10, 'poured', "didn't pour", 'glasses', 'glass'),
      lists: [
        list('ptjug', 'Jug', 'jug', 'held {} jug', "didn't hold {} jug", ['Tin = a tin', 'Steel = a steel', 'Copper = a copper', 'Dented = a dented', 'Shiny = a shiny',
          'Tall = a tall', 'Short = a short', 'Big = a big', 'Little = a little', 'Old = an old'], 'the maker who held {} jug'),
        list('ptsnack', 'Offered', 'snack', 'offered {}', "didn't offer {}", ['Roti = roti', 'Toast = toast', 'Curry puffs = curry puffs', 'Doughnuts = doughnuts', 'Pancakes = pancakes',
          'Fried bananas = fried bananas', 'Rice cakes = rice cakes', 'Biscuits = biscuits', 'Buns = buns', 'Spring rolls = spring rolls']),
        list('ptstall', 'Set up', 'pitch', 'set up {}', "didn't set up {}", ['Corner = on a corner', 'Bus stop = by a bus stop', 'Market = by a market', 'Park = by a park', 'School = by a school',
          'Office = outside an office', 'Bridge = under a bridge', 'Beach = by a beach', 'Library = by a library', 'Cinema = outside a cinema'], 'the maker who set up {}'),
      ] }));

    // ---------- Borneo and the Philippines (31-40) ----------
    const G4 = 'Borneo and the Philippines';

    S.push(story({ id: 'orangutanwalk', group: G4, title: 'The Orangutan Walkway',
      intro: n => `${childN(n)} walked along a raised wooden walkway in the rainforest of Sabah, Malaysia, watching orangutans swing in for breakfast.`,
      anchor: C('orangutans', 'Orangutans', 2, 1, 'spotted', "didn't spot", 'orangutans', 'orangutan'),
      lists: [
        list('owdoing', 'Orangutan was', 'what an orangutan was doing', 'watched an orangutan {}', "didn't watch an orangutan {}", ['Swinging = swinging', 'Eating = eating fruit', 'Hanging = hanging upside down', 'Napping = napping', 'Climbing = climbing',
          'Hugging = hugging a baby', 'Yawning = yawning', 'Scratching = scratching', 'Sitting = sitting on a rope', 'Waving = waving an arm']),
        list('owalso', 'Also saw', 'other animal', 'noticed {}', "didn't notice {}", ['Hornbill = a hornbill', 'Squirrel = a squirrel', 'Macaque = a macaque', 'Butterfly = a butterfly', 'Gecko = a gecko',
          'Gibbon = a gibbon', 'Kingfisher = a kingfisher', 'Frog = a frog', 'Beetle = a beetle', 'Moth = a moth']),
        list('owhat', 'Hat', 'hat', 'wore {} hat', "didn't wear {} hat", COLA),
      ] }));

    S.push(story({ id: 'monkeycruise', group: G4, title: 'The River Monkey Cruise',
      intro: n => `${childN(n)} took an evening boat trip along a river in Sabah, Malaysia, to spot proboscis monkeys with their long noses sitting in the trees.`,
      anchor: C('monkeys', 'Monkeys', 3, 1, 'counted', "didn't count", 'monkeys', 'monkey'),
      lists: [
        list('pmbird', 'Bird', 'bird', 'pointed out {}', "didn't point out {}", ['Hornbill = a hornbill', 'Kingfisher = a kingfisher', 'Egret = an egret', 'Heron = a heron', 'Eagle = a fish eagle',
          'Stork = a stork', 'Owl = an owl', 'Parrot = a parrot', 'Woodpecker = a woodpecker', 'Pigeon = a pigeon']),
        list('pmseat', 'Sat', 'seat', 'sat {}', "didn't sit {}", ['Front = at the front', 'Back = at the back', 'Middle = in the middle', 'Left side = on the left', 'Right side = on the right',
          'Guide = beside the guide', 'Bench = on a bench', 'Cushion = on a cushion', 'Step = on a step', 'Corner = in a corner'], 'the child who sat {}'),
        list('pmbinoc', 'Binoculars', 'binoculars', 'peered through {} binoculars', "didn't peer through {} binoculars", COLN, 'the child who peered through {} binoculars'),
      ] }));

    S.push(story({ id: 'tarsiers', group: G4, title: 'The Tarsier Forest',
      intro: n => `${childN(n)} tiptoed through a quiet forest on Bohol, the Philippines, to see tarsiers, tiny animals with enormous round eyes.`,
      anchor: C('tarsiers', 'Tarsiers', 2, 1, 'found', "didn't find", 'tarsiers', 'tarsier'),
      lists: [
        list('tswhere', 'Spied one', 'where a tarsier was', 'spied a tarsier {}', "didn't spy a tarsier {}", ['Branch = on a branch', 'Trunk = on a tree trunk', 'Leaf = under a leaf', 'Vine = on a vine', 'Fern = in a fern',
          'Twig = on a twig', 'Hollow = in a hollow', 'Fence = on a fence post', 'Bamboo = in some bamboo', 'Log = on a log'], 'the child who spied a tarsier {}'),
        list('tsshoes', 'Trainers', 'trainers', 'laced up {} trainers', "didn't lace up {} trainers", COLN, 'the child who laced up {} trainers'),
        list('tsafter', 'Visited', 'other visit', 'visited {}', "didn't visit {}", ['Butterfly farm = a butterfly farm', 'Beach = a beach', 'Bridge = a hanging bridge', 'Market = a market', 'Waterfall = a waterfall',
          'Cave pool = a cave pool', 'Ice cream shop = an ice cream shop', 'Flower garden = a flower garden', 'Mangrove walk = a mangrove walk', 'Bee farm = a bee farm']),
      ] }));

    S.push(story({ id: 'chocolatehills', group: G4, title: 'The Chocolate Hills Lookout',
      intro: n => `${childN(n)} climbed up to a lookout on Bohol, the Philippines, to see a sea of round green hills that turn brown like chocolate in the dry season.`,
      anchor: C('hills', 'Hills', 3, 1, 'counted', "didn't count", 'hills', 'hill'),
      lists: [
        list('chphoto', 'Photo', 'photo', 'took a photo of {}', "didn't take a photo of {}", ['Rainbow = a rainbow', 'Cloud = a funny cloud', 'Kite = a kite', 'Butterfly = a butterfly', 'Bird = a soaring bird',
          'Tree = a lone tree', 'Farm = a farm', 'Road = a winding road', 'Cow = a cow', 'Goat = a goat']),
        list('chsnack', 'Snack', 'snack', 'munched {}', "didn't munch {}", ['Dried mango = dried mango', 'Banana chips = banana chips', 'Peanuts = peanuts', 'Rice cake = a rice cake', 'Cookies = cookies',
          'Crackers = crackers', 'Pineapple = pineapple', 'Apple = an apple', 'Grapes = grapes', 'Popcorn = popcorn']),
        list('chcap', 'Cap', 'cap', 'wore {} cap', "didn't wear {} cap", COLA),
      ] }));

    S.push(story({ id: 'fireflyboat', group: G4, title: 'The Firefly Boat Trip',
      intro: n => `${childN(n)} drifted down a dark river in the Philippines one night in a little rowing boat, watching fireflies twinkle in the mangrove trees.`,
      anchor: C('trees', 'Glowing trees', 2, 1, 'passed', "didn't pass", 'glowing trees', 'glowing tree'),
      lists: [
        list('fbwish', 'Wished for', 'wish', 'wished for {}', "didn't wish for {}", ['Puppy = a puppy', 'Kitten = a kitten', 'Bike = a new bike', 'Snow = snow', 'Pony = a pony',
          'Holiday = a holiday', 'Treehouse = a treehouse', 'Rocket = a rocket', 'Trampoline = a trampoline', 'Telescope = a telescope']),
        list('fbheard', 'Heard', 'sound', 'heard {}', "didn't hear {}", ['Frogs = frogs croaking', 'Crickets = crickets chirping', 'Owl = an owl hooting', 'Splash = a splash', 'Gecko = a gecko calling',
          'Wind = wind in the leaves', 'Paddles = paddles dipping', 'Bats = bats squeaking', 'Cicadas = cicadas', 'Bell = a distant bell']),
        list('fbjumper', 'Jumper', 'jumper', 'wore {} jumper', "didn't wear {} jumper", COLA),
      ] }));

    S.push(story({ id: 'borneorivers', group: G4, title: 'The Borneo Rivers', personName: 'River', entity: 'river', entities: 'rivers', copula: 'is', ownNames: true,
      names: ['Alder River', 'Bubble River', 'Clearwater River', 'Dapple River', 'Eddy River', 'Ferny River', 'Glint River', 'Hush River', 'Inky River', 'Jumble River'],
      intro: n => `${Cap(WORDS[n])} rivers wind through the rainforest of Malaysian Borneo, brown and slow, with trees leaning right over the water.`,
      anchor: H('waterfalls', 'Waterfalls', 2, 'waterfalls', 'waterfall', 'the river with {} waterfalls'),
      lists: [
        list('brhome', 'Home to', 'wildlife', 'is home to {}', "isn't home to {}", ['Otters = otters', 'Kingfishers = kingfishers', 'Hornbills = hornbills', 'Gibbons = gibbons', 'Turtles = turtles',
          'Frogs = frogs', 'Herons = herons', 'Fireflies = fireflies', 'Dragonflies = dragonflies', 'Butterflies = butterflies'], 'the river that is home to {}'),
        list('brpasses', 'Flows past', 'sight', 'flows past {}', "doesn't flow past {}", ['Cave = a cave', 'Cliff = a cliff', 'Sandbank = a sandbank', 'Village = a village', 'Fruit farm = a fruit farm',
          'Jungle lodge = a jungle lodge', 'Hot spring = a hot spring', 'Giant tree = a giant tree', 'Rope bridge = a rope bridge', 'Pebble beach = a pebble beach'], 'the river that flows past {}'),
        list('brcarries', 'Carries', 'boats', 'carries {}', "doesn't carry {}", ['Canoes = canoes', 'Longboats = longboats', 'Rafts = rafts', 'Kayaks = kayaks', 'Ferries = ferries',
          'Rowing boats = rowing boats', 'Fishing boats = fishing boats', 'Houseboats = houseboats', 'Water taxis = water taxis', 'Speedboats = speedboats'], 'the river that carries {}'),
      ] }));

    S.push(story({ id: 'palawanlagoons', group: G4, title: 'The Palawan Lagoons', personName: 'Lagoon', entity: 'lagoon', entities: 'lagoons', copula: 'is', ownNames: true,
      names: ['Aurora Lagoon', 'Breaker Lagoon', 'Crystal Lagoon', 'Dream Lagoon', 'Echo Lagoon', 'Fair Lagoon', 'Glass Lagoon', 'Halo Lagoon', 'Ivory Lagoon', 'Jade Lagoon'],
      intro: n => `${Cap(WORDS[n])} hidden lagoons lie among the tall limestone cliffs of Palawan, the Philippines, with water so clear you can see the fish.`,
      anchor: H('caves', 'Caves', 2, 'caves', 'cave', 'the lagoon with {} caves'),
      lists: [
        list('plreach', 'Reached by', 'way in', 'is reached by {}', "isn't reached by {}", ['Kayak = kayak', 'Swimming = swimming', 'Boat = boat', 'Paddleboard = paddleboard', 'Wooden steps = wooden steps',
          'Rocky path = a rocky path', 'Tunnel = a tunnel', 'Gap = a gap in the rocks', 'Ladder = a ladder', 'Raft = raft'], 'the lagoon reached by {}'),
        list('plshelters', 'Shelters', 'sea life', 'shelters {}', "doesn't shelter {}", ['Turtles = turtles', 'Clownfish = clownfish', 'Starfish = starfish', 'Seahorses = seahorses', 'Parrotfish = parrotfish',
          'Crabs = crabs', 'Shrimps = shrimps', 'Sea urchins = sea urchins', 'Angelfish = angelfish', 'Sea cucumbers = sea cucumbers'], 'the lagoon that shelters {}'),
        list('plfaces', 'Faces', 'view', 'faces {}', "doesn't face {}", ['White beach = a white beach', 'Cliff = a cliff', 'Island = an island', 'Coral reef = a coral reef', 'Rock arch = a rock arch',
          'Mangroves = some mangroves', 'Sandbar = a sandbar', 'Lighthouse = a lighthouse', 'Fishing village = a fishing village', 'Palm grove = a palm grove'], 'the lagoon facing {}'),
      ] }));

    S.push(story({ id: 'rainforestrangers', group: G4, title: 'The Rainforest Rangers', personName: 'Ranger', entity: 'ranger', entities: 'rangers',
      intro: n => `${Cap(WORDS[n])} rangers looked after a rainforest reserve in Sabah, Malaysia, counting hornbills and checking the trails each morning.`,
      anchor: C('hornbills', 'Hornbills', 3, 1, 'counted', "didn't count", 'hornbills', 'hornbill'),
      lists: [
        list('rrchecked', 'Checked', 'thing checked', 'checked {}', "didn't check {}", ['Rope bridge = a rope bridge', 'Trail signs = trail signs', 'Bird hide = a bird hide', 'Nest box = a nest box', 'Camera = a wildlife camera',
          'Stream = a stream', 'Walkway = a walkway', 'Tree tower = a tree tower', 'Fence = a fence', 'Rain gauge = a rain gauge']),
        list('rrtravel', 'Got about by', 'transport', 'got about by {}', "didn't get about by {}", ['Jeep = jeep', 'Bike = bike', 'Boat = boat', 'Canoe = canoe', 'Tractor = tractor',
          'Buggy = buggy', 'Van = van', 'Raft = raft', 'Truck = truck', 'Scooter = scooter'], 'the ranger who got about by {}'),
        list('rrspotted', 'Spotted', 'animal', 'spotted {}', "didn't spot {}", ['Orangutan = an orangutan', 'Gibbon = a gibbon', 'Pangolin = a pangolin', 'Flying squirrel = a flying squirrel', 'Tree frog = a tree frog',
          'Mouse deer = a mouse deer', 'Civet = a civet', 'Porcupine = a porcupine', 'Birdwing = a birdwing butterfly', 'Otter = an otter']),
      ] }));

    S.push(story({ id: 'mangodryers', group: G4, title: 'The Mango Dryers', personName: 'Worker', entity: 'worker', entities: 'workers',
      intro: n => `${Cap(WORDS[n])} workers sliced and dried sweet mangoes at a little factory in Cebu, the Philippines, packing the chewy strips to send away.`,
      anchor: C('trays', 'Trays', 20, 10, 'filled', "didn't fill", 'trays', 'tray'),
      lists: [
        list('mdapron', 'Apron', 'apron', 'tied on {} apron', "didn't tie on {} apron", COLA, 'the worker who tied on {} apron'),
        list('mdbox', 'Box', 'box', 'packed strips into {} box', "didn't pack strips into {} box", ['Small = a small', 'Big = a big', 'Square = a square', 'Round = a round', 'Long = a long',
          'Gift = a gift', 'Tin = a tin', 'Cardboard = a cardboard', 'Wooden = a wooden', 'Flat = a flat'], 'the worker who packed strips into {} box'),
        list('mdsent', 'Shipped to', 'customer', 'shipped some to {}', "didn't ship any to {}", ['Shop = a shop', 'Market = a market', 'Hotel = a hotel', 'Cafe = a cafe', 'Bakery = a bakery',
          'Supermarket = a supermarket', 'School = a school', 'Airline = an airline', 'Cinema = a cinema', 'Sweet shop = a sweet shop'], 'the worker who shipped some to {}'),
      ] }));

    S.push(story({ id: 'pearlfarmers', group: G4, title: 'The Pearl Farmers', personName: 'Farmer', entity: 'farmer', entities: 'farmers',
      intro: n => `${Cap(WORDS[n])} pearl farmers worked in a calm bay in Palawan, the Philippines, looking after oysters that grow shiny pearls inside.`,
      anchor: C('pearls', 'Pearls', 3, 1, 'found', "didn't find", 'pearls', 'pearl'),
      lists: [
        list('pfboat', 'Boat', 'boat', 'rowed {} boat', "didn't row {} boat", COLA, 'the farmer who rowed {} boat'),
        list('pfwore', 'Wore', 'thing they wore', 'pulled on {}', "didn't pull on {}", ['Wetsuit = a wetsuit', 'Sun hat = a sun hat', 'Gloves = gloves', 'Rash vest = a rash vest', 'Flip-flops = flip-flops',
          'Goggles = goggles', 'Cap = a cap', 'Sunglasses = sunglasses', 'Shorts = shorts', 'Waterproof = a waterproof']),
        list('pfsold', 'Sold to', 'customer', 'sold some to {}', "didn't sell any to {}", ['Jeweller = a jeweller', 'Shop = a shop', 'Museum = a museum', 'Hotel = a hotel', 'Market = a market',
          'Designer = a designer', 'Gift shop = a gift shop', 'Visitor = a visitor', 'Bride = a bride', 'Collector = a collector'], 'the farmer who sold some to {}'),
      ] }));

    // ---------- On the move (41-50) ----------
    const G5 = 'On the move';

    S.push(story({ id: 'longtailride', group: G5, title: 'The Longtail Boat Ride',
      intro: n => `${childN(n)} zoomed between islands off the west coast of Thailand in a longtail boat, its long engine pole stirring up the sea behind.`,
      anchor: C('islands', 'Islands', 2, 1, 'visited', "didn't visit", 'islands', 'island'),
      lists: [
        list('ltseat', 'Sat', 'seat', 'sat {}', "didn't sit {}", ['Front = at the front', 'Back = at the back', 'Middle = in the middle', 'Engine = near the engine', 'Bench = on a bench',
          'Cushion = on a cushion', 'Bags = by the bags', 'Cool box = beside a cool box', 'Left side = on the left', 'Right side = on the right'], 'the child who sat {}'),
        list('ltwaved', 'Waved at', 'person waved at', 'waved at {}', "didn't wave at {}", ['Fisher = a fisher', 'Diver = a diver', 'Kayaker = a kayaker', 'Swimmer = a swimmer', 'Lifeguard = a lifeguard',
          'Sailor = a sailor', 'Snorkeller = a snorkeller', 'Ferry captain = a ferry captain', 'Paddleboarder = a paddleboarder', 'Surfer = a surfer']),
        list('ltdrink', 'Drink', 'drink', 'sipped {}', "didn't sip {}", ['Coconut water = coconut water', 'Lime juice = lime juice', 'Water = water', 'Lemonade = lemonade', 'Pineapple juice = pineapple juice',
          'Iced tea = iced tea', 'Orange juice = orange juice', 'Watermelon juice = watermelon juice', 'Apple juice = apple juice', 'Milk = milk']),
      ] }));

    S.push(story({ id: 'tuktukride', group: G5, title: 'The Bangkok Tuk-tuk Ride',
      intro: n => `${childN(n)} squeezed into a bright tuk-tuk for a buzzing evening ride around Bangkok, Thailand, with the city lights flashing past.`,
      anchor: C('stops', 'Stops', 2, 1, 'made', "didn't make", 'stops', 'stop'),
      lists: [
        list('tksaw', 'Spotted', 'sight', 'spotted {}', "didn't spot {}", ['Neon sign = a neon sign', 'Night market = a night market', 'River boat = a river boat', 'Skyscraper = a skyscraper', 'Bridge = a lit-up bridge',
          'Street cat = a street cat', 'Fountain = a fountain', 'Big wheel = a big wheel', 'Clock tower = a clock tower', 'Food cart = a food cart']),
        list('tkbought', 'Bought', 'snack', 'bought {}', "didn't buy {}", ['Ice cream = coconut ice cream', 'Roti = a banana roti', 'Corn = grilled corn', 'Satay = satay', 'Spring rolls = spring rolls',
          'Fruit cup = a fruit cup', 'Toast = sweet toast', 'Dumplings = dumplings', 'Noodles = noodles', 'Fish cakes = fish cakes']),
        list('tkheld', 'Held onto', 'thing held', 'held onto {}', "didn't hold onto {}", ['Rail = a rail', 'Hat = a hat', 'Bag = a bag', 'Balloon = a balloon', 'Map = a map',
          'Torch = a torch', 'Teddy = a teddy', 'Camera = a camera', 'Fan = a paper fan', 'Bottle = a water bottle']),
      ] }));

    S.push(story({ id: 'vietnamtrain', group: G5, title: 'The Vietnam Night Train',
      intro: n => `${childN(n)} rode an overnight train down the coast of Vietnam, sleeping in bunks and waking up to sea views.`,
      anchor: C('stations', 'Stations', 3, 1, 'passed', "didn't pass", 'stations', 'station'),
      lists: [
        list('vtpyj', 'Pyjamas', 'pyjamas', 'wore {} pyjamas', "didn't wear {} pyjamas", ['Spotty = spotty', 'Striped = striped', 'Starry = starry', 'Checked = checked', 'Dinosaur = dinosaur',
          'Rocket = rocket', 'Flowery = flowery', 'Moon = moon', 'Cloud = cloud', 'Penguin = penguin'], 'the child who wore {} pyjamas'),
        list('vtwoke', 'Woke up to', 'sight', 'woke up to {}', "didn't wake up to {}", ['Sea view = a sea view', 'Rice fields = rice fields', 'Fishing boats = fishing boats', 'Mountains = mountains', 'Sunrise = a sunrise',
          'Beach = a beach', 'Buffalo = a water buffalo', 'Lagoon = a lagoon', 'River = a river', 'Rain = rain']),
        list('vtbreak', 'Breakfast', 'breakfast', 'had {} for breakfast', "didn't have {} for breakfast", ['Pho = pho', 'Banh mi = a banh mi', 'Omelette = an omelette', 'Fruit = fruit', 'Pancake = a pancake',
          'Yogurt = a yogurt', 'Toast = toast', 'Noodles = noodles', 'Porridge = porridge', 'Bun = a steamed bun']),
      ] }));

    S.push(story({ id: 'skycablecar', group: G5, title: 'The Sky Cable Car',
      intro: n => `${childN(n)} rode a cable car high over the rainforest on Langkawi island, Malaysia, up to a curving bridge in the sky.`,
      anchor: C('eagles', 'Eagles', 2, 1, 'spotted', "didn't spot", 'eagles', 'eagle'),
      lists: [
        list('skfelt', 'Felt', 'feeling', 'felt {}', "didn't feel {}", ['Excited = excited', 'Brave = brave', 'Giddy = giddy', 'Calm = calm', 'Happy = happy',
          'Wobbly = wobbly', 'Amazed = amazed', 'Sleepy = sleepy', 'Proud = proud', 'Curious = curious']),
        list('skcar', 'Car', 'cable car', 'rode in {} car', "didn't ride in {} car", COLA, 'the child who rode in {} car'),
        list('skview', 'Looked down on', 'view', 'looked down on {}', "didn't look down on {}", ['Waterfall = a waterfall', 'Beach = a beach', 'Island = an island', 'Forest = a forest', 'Sailing boat = a sailing boat',
          'Cliff = a cliff', 'River = a river', 'Bay = a bay', 'Treetops = treetops', 'Clouds = clouds']),
      ] }));

    S.push(story({ id: 'ricefieldbike', group: G5, title: 'The Rice Field Bike Ride',
      intro: n => `${childN(n)} cycled along quiet paths through the green rice fields outside Hoi An, Vietnam, past ponds, buffalo and little farms.`,
      anchor: C('bridges', 'Bridges', 2, 1, 'crossed', "didn't cross", 'bridges', 'bridge'),
      lists: [
        list('rbbike', 'Bike', 'bike', 'rode {} bike', "didn't ride {} bike", COLA, 'the child who rode {} bike'),
        list('rbwaved', 'Waved to', 'person waved to', 'waved to {}', "didn't wave to {}", ['Farmer = a farmer', 'Fisher = a fisher', 'Cyclist = a cyclist', 'Shopkeeper = a shopkeeper', 'Scarecrow = a scarecrow',
          'Gardener = a gardener', 'Builder = a builder', 'Basket weaver = a basket weaver', 'Bus driver = a bus driver', 'Ice cream seller = an ice cream seller']),
        list('rbspotted', 'Spotted', 'animal', 'spotted {}', "didn't spot {}", ['Water buffalo = a water buffalo', 'Duck = a duck', 'Heron = a heron', 'Frog = a frog', 'Goat = a goat',
          'Dragonfly = a dragonfly', 'Egret = an egret', 'Snail = a snail', 'Kingfisher = a kingfisher', 'Puppy = a puppy']),
      ] }));

    S.push(story({ id: 'jeepneys', group: G5, title: 'The Painted Jeepneys', personName: 'Jeepney', entity: 'jeepney', entities: 'jeepneys', copula: 'is', ownNames: true,
      names: ['Arrow Express', 'Bonny Belle', 'Cosmic Queen', 'Dazzler', 'Easy Glider', 'Fancy Fern', 'Galaxy Rider', 'Hummingbird', 'Island Hopper', 'Jolly Jet'],
      intro: n => `${Cap(WORDS[n])} jeepneys, long open-backed buses painted from bumper to bumper, rattle through the streets of the Philippines.`,
      anchor: H('mirrors', 'Mirrors', 2, 'mirrors', 'mirror', 'the jeepney with {} mirrors'),
      lists: [
        list('jppaint', 'Painted with', 'picture', 'is painted with {}', "isn't painted with {}", ['Flowers = flowers', 'Stars = stars', 'Waves = waves', 'Mountains = mountains', 'Palm trees = palm trees',
          'Rainbows = rainbows', 'Lightning = lightning bolts', 'Dolphins = dolphins', 'Butterflies = butterflies', 'Chequers = chequers'], 'the jeepney painted with {}'),
        list('jpbonnet', 'On the bonnet', 'bonnet decoration', 'shows off {} on the bonnet', "doesn't show off {} on the bonnet", ['Silver horse = a silver horse', 'Flags = little flags', 'Horns = shiny horns', 'Lights = tiny lights', 'Toy plane = a toy plane',
          'Rooster = a metal rooster', 'Model boat = a model boat', 'Aerials = tall aerials', 'Big bow = a big bow', 'Windmill = a spinning windmill'], 'the jeepney with {} on the bonnet'),
        list('jpstops', 'Stops at', 'stop', 'stops at {}', "doesn't stop at {}", ['Market = a market', 'Beach = a beach', 'School = a school', 'Park = a park', 'Harbour = a harbour',
          'Station = a station', 'Zoo = a zoo', 'Library = a library', 'Stadium = a stadium', 'Airport = an airport'], 'the jeepney that stops at {}'),
      ] }));

    S.push(story({ id: 'slowboats', group: G5, title: 'The Mekong Slow Boats', personName: 'Boat', entity: 'boat', entities: 'boats', copula: 'is', ownNames: true,
      names: ['Amble Along', 'Bramble Bay', 'Calm Current', 'Daydreamer', 'Easy Breeze', 'Floaty Fern', 'Gentle Giant', 'Hush Hush', 'Idle Wanderer', 'Jolly Ripple'],
      intro: n => `${Cap(WORDS[n])} long wooden slow boats chug along the Mekong River in Laos, carrying passengers past green hills and sandy riverbanks.`,
      anchor: H('windows', 'Windows', 2, 'windows', 'window', 'the boat with {} windows'),
      lists: [
        list('sbseats', 'Fitted with', 'seats', 'is fitted with {}', "isn't fitted with {}", ['Car seats = old car seats', 'Benches = wooden benches', 'Beanbags = beanbags', 'Hammocks = hammocks', 'Cushions = cushions',
          'Deckchairs = deckchairs', 'Sofas = little sofas', 'Stools = stools', 'Mats = mats', 'Armchairs = armchairs'], 'the boat fitted with {}'),
        list('sbsells', 'Sells', 'snack', 'sells {}', "doesn't sell {}", ['Noodles = noodles', 'Coffee = coffee', 'Bananas = bananas', 'Crisps = crisps', 'Baguettes = baguettes',
          'Sticky rice = sticky rice', 'Pancakes = pancakes', 'Tea = tea', 'Peanuts = peanuts', 'Biscuits = biscuits'], 'the boat that sells {}'),
        list('sbstops', 'Stops at', 'stop', 'stops at {}', "doesn't stop at {}", ['Village = a village', 'Sandbank = a sandbank', 'Waterfall = a waterfall', 'Market = a market', 'Farm = a farm',
          'Jetty = a jetty', 'Island = an island', 'Fishing camp = a fishing camp', 'Weaving village = a weaving village', 'Riverside cafe = a riverside cafe'], 'the boat that stops at {}'),
      ] }));

    S.push(story({ id: 'cycloriders', group: G5, title: 'The Cyclo Riders', personName: 'Rider', entity: 'rider', entities: 'riders',
      intro: n => `${Cap(WORDS[n])} cyclo riders pedalled three-wheeled bike taxis around the old quarter of Hanoi, Vietnam, with their passengers sitting up front.`,
      anchor: C('trips', 'Trips', 3, 1, 'made', "didn't make", 'trips', 'trip'),
      lists: [
        list('crhood', 'Hood', 'hood', 'raised {} hood', "didn't raise {} hood", COLA, 'the rider who raised {} hood'),
        list('crcarried', 'Carried', 'passenger', 'carried {}', "didn't carry {}", ['Tourist = a tourist', 'Grandma = a grandma', 'Family = a family', 'Couple = a couple', 'Bride = a bride',
          'Student = a student', 'Shopper = a shopper', 'Chef = a chef', 'Musician = a musician', 'Photographer = a photographer']),
        list('crpaused', 'Paused', 'stop', 'paused {}', "didn't pause {}", ['Lake = by a lake', 'Market = at a market', 'Puppet theatre = at a puppet theatre', 'Cafe = outside a cafe', 'Bridge = by a bridge',
          'Park = by a park', 'Silk shop = by a silk shop', 'Opera house = by an opera house', 'Station = at a station', 'Bakery = by a bakery'], 'the rider who paused {}'),
      ] }));

    S.push(story({ id: 'outriggers', group: G5, title: 'The Outrigger Boat Skippers', personName: 'Skipper', entity: 'skipper', entities: 'skippers',
      intro: n => `${Cap(WORDS[n])} skippers ran little outrigger boats between the islands of the Philippines, with bamboo floats on each side to keep them steady.`,
      anchor: C('crossings', 'Crossings', 2, 1, 'made', "didn't make", 'crossings', 'crossing'),
      lists: [
        list('obboat', 'Boat', 'boat', 'steered {} boat', "didn't steer {} boat", COLA, 'the skipper who steered {} boat'),
        list('obcargo', 'Loaded up', 'cargo', 'loaded up {}', "didn't load up {}", ['Bananas = bananas', 'Rice = sacks of rice', 'Coconuts = coconuts', 'Bicycles = bicycles', 'Fresh fish = fresh fish',
          'Parcels = parcels', 'Ice blocks = ice blocks', 'Water bottles = water bottles', 'Mangoes = crates of mangoes', 'School books = school books']),
        list('obhat', 'Hat', 'hat', 'wore {} hat', "didn't wear {} hat", ['Straw = a straw', 'Floppy = a floppy', 'Bucket = a bucket', 'Cowboy = a cowboy', 'Panama = a panama',
          'Wide-brimmed = a wide-brimmed', 'Sailor = a sailor', 'Peaked = a peaked', 'Fishing = a fishing', 'Sun-faded = a sun-faded'], 'the skipper who wore {} hat'),
      ] }));

    S.push(story({ id: 'riverbusskippers', group: G5, title: 'The River Bus Skippers', personName: 'Skipper', entity: 'skipper', entities: 'skippers',
      intro: n => `${Cap(WORDS[n])} skippers steered long river buses up and down the river in Bangkok, Thailand, stopping at piers all along the banks.`,
      anchor: C('piers', 'Piers', 3, 1, 'visited', "didn't visit", 'piers', 'pier'),
      lists: [
        list('rvflag', 'Flag', 'flag', 'flew {} flag', "didn't fly {} flag", COLA, 'the skipper who flew {} flag'),
        list('rvwhistle', 'Whistle', 'whistle', 'blew {} whistle', "didn't blow {} whistle", ['Loud = a loud', 'Shrill = a shrill', 'Tin = a tin', 'Brass = a brass', 'Plastic = a plastic',
          'Wooden = a wooden', 'Tiny = a tiny', 'Old = an old', 'Long = a long', 'Two-tone = a two-tone'], 'the skipper who blew {} whistle'),
        list('rvlunch', 'Lunch', 'lunch', 'ate {} at lunchtime', "didn't eat {} at lunchtime", ['Fried rice = fried rice', 'Noodle soup = noodle soup', 'Omelette = an omelette', 'Satay = satay', 'Spring rolls = spring rolls',
          'Papaya salad = papaya salad', 'Grilled fish = grilled fish', 'Dumplings = dumplings', 'Pork buns = pork buns', 'Prawn cakes = prawn cakes']),
      ] }));

    return S;
  }
  // Case-number codes for these stories. FIXED FOREVER once published, like the ones in themes.js and packs 2 to 12: never change or reuse one.
  const CODES = { floatingmarket: 'JX', thaicooking: 'JY', snorkeltrip: 'KB', mangrovekayak: 'KP', butterflygarden: 'LA', thaiislands: 'ND', bangkokcanals: 'NF', longtailbuilders: 'NH', fruitcarvers: 'NJ', streetcooks: 'NK',
    halongbay: 'NN', lanternworkshop: 'NQ', hanoifood: 'NR', caveboat: 'NX', turquoisepools: 'NY', mekongislands: 'OD', oldtownlanes: 'OJ', conicalhats: 'OL', ricepapermakers: 'OQ', eggcoffee: 'OU',
    hawkercentre: 'OX', supertrees: 'OY', highlandstrawberry: 'QE', turtlehatchery: 'QO', streetart: 'QU', teaestates: 'QX', orchidgardens: 'RQ', sataycooks: 'RY', duriansellers: 'UA', pulledtea: 'UD',
    orangutanwalk: 'UF', monkeycruise: 'UI', tarsiers: 'UJ', chocolatehills: 'UN', fireflyboat: 'UT', borneorivers: 'UW', palawanlagoons: 'UY', rainforestrangers: 'UZ', mangodryers: 'VJ', pearlfarmers: 'VQ',
    longtailride: 'VR', tuktukride: 'VU', vietnamtrain: 'VX', skycablecar: 'VY', ricefieldbike: 'VZ', jeepneys: 'XA', slowboats: 'XE', cycloriders: 'XH', outriggers: 'XJ', riverbusskippers: 'XQ' };
  const api = { build, CODES };
  if (typeof module !== 'undefined' && module.exports) module.exports = api; else { root.LPPack13 = api; if (root.LPThemes && root.LPThemes.addPack) root.LPThemes.addPack(build(root.LPThemes.NAMES), CODES); }
}
LPPack13Factory(typeof self !== 'undefined' ? self : this);
