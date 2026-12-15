/* Children's pack 4 (begun 13 Dec 2026): make-believe - pirates and the high seas, castles and dragons, wizard school, space cadets and robots,
 * superhero school. Same shape as engine/pack3.js. All 50 built (13 Dec 2026). NOT loaded by index.html yet. Outlines: project doc claude/children-pack-4-outlines.md.
 * The people are children (cabin crew, pages and squires, pupils, cadets, trainee heroes). No clue may ever depend on knowing a fact.
 * An item is 'Grid name = how it reads in a clue' (left out: the grid name in lower case).
 * Wording: in one story the ordering and every list start with a different verb, and no list sentence has "the", "it" or "them" before the item.
 * Improved 15 Dec 2026 (claude/childrens-stories-checkup.md): weak lists replaced, a few orderings changed. List ids, titles and codes are unchanged,
 * so an old case number opens the same answer pattern in new words.
 */
// a named function, like the engine and themes, so index.html can hand the same code to its background worker
function LPPack4Factory(root) {
  'use strict';
  const WORDS = ['zero', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight'];
  const Cap = s => s.charAt(0).toUpperCase() + s.slice(1);
  const s_ = d => d > 1 ? 's' : '';
  const ORD = v => v + (v % 100 >= 11 && v % 100 <= 13 ? 'th' : ['th', 'st', 'nd', 'rd'][v % 10] || 'th');
  const item = line => { const [name, say] = line.split(' = '); return { name: name.trim(), say: (say || name.toLowerCase()).trim(), tags: [] }; };
  // a list: who / neg are sentences with {} where the item goes; subj (optional) names the child by it
  const list = (id, name, noun, who, neg, items, subj) => {
    const c = { id, name, noun, who: i => who.replace('{}', i.say), neg: i => neg.replace('{}', i.say), items: items.map(item) };
    if (subj) c.subj = i => subj.replace('{}', i.say);
    return c;
  };
  // orderings: evenly spaced numbers, as the Hard and Fiendish decks need
  const count = (o) => ({ id: o.id, name: o.name, noun: o.noun, values: n => Array.from({ length: n }, (_, i) => o.start + o.step * i), fmt: o.fmt || (v => String(v)),
    who: v => o.who.replace('{}', v), neg: v => o.neg.replace('{}', v), less: o.less, more: o.more, by: o.by });
  const placed = o => ({ id: o.id, name: o.name, noun: 'place in the order', values: n => Array.from({ length: n }, (_, i) => i + 1), fmt: ORD,
    who: v => `${o.verb} ${ORD(v)}`, neg: v => `didn't ${o.base} ${ORD(v)}`, less: `${o.verb} before`, more: `${o.verb} after`,
    by: d => d === 1 ? `${o.verb} straight after` : `${o.verb} ${WORDS[d]} places after` });

  function build(names) {
    const people = (label, own) => ({ id: 'person', name: label, person: true, items: (own ? names.filter(n => own.includes(n)) : names).map(n => ({ name: n, tags: [] })) });
    const story = o => Object.assign({ k: 4, italics: true, pack: 'Children 4', entity: 'child', entities: 'children', copula: 'was' }, o, { cats: [people(o.personName || 'Child', o.names)].concat(o.lists) });
    const S = [];

    // ---------- Pirates and the high seas (1-10) ----------
    const G1 = 'Pirates and the high seas';

    S.push(story({ id: 'treasuremap', group: G1, title: 'The Treasure Map',
      intro: n => `${Cap(WORDS[n])} children from the pirate crew each followed a treasure map, counted their paces from the palm tree and started digging.`,
      anchor: count({ id: 'paces', name: 'Paces', noun: 'number of paces', start: 10, step: 5, fmt: v => v + ' paces', who: 'counted {} paces from the palm tree', neg: "didn't count {} paces from the palm tree",
        less: 'counted fewer paces than', more: 'counted more paces than', by: d => `counted ${d} more paces than` }),
      lists: [
        list('dugwith', 'Dug with', 'thing they dug with', 'used {} to dig', "didn't use {} to dig", ['Spade = a spade', 'Soup ladle = a soup ladle', 'Seashell = a seashell', 'Wooden spoon = a wooden spoon', 'Trowel = a trowel',
          'Oar = an oar', 'Frying pan = a frying pan', 'Bucket = a bucket', 'Teacup = a teacup', 'Coconut shell = a coconut shell']),
        list('dugup', 'Found', 'thing they found', 'found {}', "didn't find {}", ['Gold coins = a chest of gold coins', 'Silver cup = a silver cup', 'Pearl necklace = a pearl necklace', 'Rusty key = a rusty key', 'Crown = a crown',
          'Ruby ring = a ruby ring', 'Brass compass = a brass compass', 'Lost anchor = a lost anchor', 'Golden bell = a golden bell', 'Tin whistle = a tin whistle']),
        list('maphidden', 'Map hidden in', 'place the map was hidden', 'hid their map in {}', "didn't hide their map in {}", ['Bottle = a bottle', 'Boot = a boot', 'Barrel = a barrel', 'Hat = a hat', 'Sock = a sock',
          'Biscuit tin = a biscuit tin', 'Hammock = a hammock', 'Teapot = a teapot', 'Drum = a drum', 'Pillowcase = a pillowcase']),
      ] }));

    S.push(story({ id: 'swabbing', group: G1, title: 'Swabbing the Deck',
      intro: n => `${Cap(WORDS[n])} children from the pirate crew swabbed the ship before breakfast, singing as they went.`,
      anchor: count({ id: 'buckets', name: 'Buckets', noun: 'number of buckets', start: 3, step: 1, fmt: v => v + ' buckets', who: 'used {} buckets of water', neg: "didn't use {} buckets of water",
        less: 'used fewer buckets of water than', more: 'used more buckets of water than', by: d => `used ${WORDS[d]} more bucket${s_(d)} of water than` }),
      lists: [
        list('mopped', 'Mopped', 'part of the ship', 'mopped {}', "didn't mop {}", ['Poop deck = the poop deck', 'Galley = the galley', 'Gangplank = the gangplank', "Captain's cabin = the captain's cabin", 'Quarterdeck = the quarterdeck',
          'Hold = the hold', 'Bow = the bow', 'Stern = the stern', 'Cabin stairs = the cabin stairs', 'Main deck = the main deck']),
        list('scrubbedwith', 'Scrubbed with', 'thing they scrubbed with', 'scrubbed with {}', "didn't scrub with {}", ['Old wig = an old wig', 'Seaweed = a bunch of seaweed', 'Torn flag = a torn flag', 'Holey sock = a holey sock',
          'Stiff broom = a stiff broom', 'Sponge = a sponge', 'Scrubbing brush = a scrubbing brush', 'Rag = a rag', 'Coconut husk = a coconut husk', 'Old rope = a knot of old rope']),
        list('sangabout', 'Sang about', 'song', 'sang about {}', "didn't sing about {}", ['Whales = whales', 'Biscuits = biscuits', 'Moon = the Moon', 'Socks = socks', 'Treasure = treasure', 'Mermaids = mermaids', 'Seagulls = seagulls',
          'Home = home', 'Rain = rain', 'Custard = custard']),
      ] }));

    S.push(story({ id: 'parrotshow', group: G1, title: 'The Parrot Show',
      intro: n => `${Cap(WORDS[n])} children from the pirate crew entered their parrots in the ship's parrot show.`,
      anchor: count({ id: 'parrotwords', name: 'Words', noun: 'number of words', start: 4, step: 1, fmt: v => v + ' words', who: 'taught {} words to their parrot', neg: "didn't teach {} words to their parrot",
        less: 'taught fewer words to their parrot than', more: 'taught more words to their parrot than', by: d => `taught ${WORDS[d]} more word${s_(d)} to their parrot than` }),
      lists: [
        list('parrotcolour', 'Said sorry for', 'parrot\'s bad habit', 'said sorry for {}', 'didn\'t say sorry for {}', ['Burping = parrot burps', 'Eating maps = eaten maps', 'Snoring = parrot snores', 'Rude songs', 'Stolen socks',
          'Nibbled ears', 'Loud squawks', 'Pulled beards', 'Pecked hats', 'Spilt soup']),
        list('parrottrick', 'Trick', 'trick', 'showed {} trick', "didn't show {} trick", ['Whistling = a whistling', 'Dancing = a dancing', 'Counting = a counting', 'Upside-down = an upside-down', 'Somersault = a somersault',
          'Bowing = a bowing', 'Singing = a singing', 'Hat-stealing = a hat-stealing', 'Bell-ringing = a bell-ringing', 'Waving = a waving']),
        list('parrottreat', 'Treat', 'treat', 'gave their parrot {}', "didn't give their parrot {}", ['Cracker = a cracker', 'Grape = a grape', 'Sunflower seed = a sunflower seed', 'Mango = a slice of mango', "Ship's biscuit = a ship's biscuit",
          'Peanut = a peanut', 'Banana = a piece of banana', 'Raisin = a raisin', 'Walnut = a walnut', 'Cherry = a cherry']),
      ] }));

    S.push(story({ id: 'bottlemessage', group: G1, title: 'Message in a Bottle',
      intro: n => `${Cap(WORDS[n])} children from the pirate crew each threw a message in a bottle over the side and waited for a reply.`,
      anchor: count({ id: 'replydays', name: 'Waited', noun: 'number of days', start: 3, step: 1, fmt: v => v + ' days', who: 'waited {} days for a reply', neg: "didn't wait {} days for a reply",
        less: 'waited fewer days for a reply than', more: 'waited more days for a reply than', by: d => `waited ${WORDS[d]} day${s_(d)} longer for a reply than` }),
      lists: [
        list('bottle', 'Bottle', 'bottle', 'used {}', "didn't use {}", ['Green bottle = a green bottle', 'Ginger beer = a ginger beer bottle', 'Medicine bottle = a medicine bottle', 'Jam jar = a jam jar', 'Lemonade = a lemonade bottle',
          'Blue bottle = a blue bottle', 'Vinegar = a vinegar bottle', 'Tin flask = a tin flask', 'Sauce bottle = a sauce bottle', 'Honey jar = a honey jar']),
        list('wrote', 'Wrote', 'thing they wrote', 'wrote {}', "didn't write {}", ['Joke = a joke', 'Riddle = a riddle', 'Poem = a poem', 'Invitation = an invitation', 'Recipe = a recipe', 'Secret = a secret', 'Song = a song', 'Wish = a wish',
          'Thank-you = a thank-you', 'Shopping list = a shopping list']),
        list('replyfrom', 'Reply from', 'sender of the reply', 'heard back from {}', "didn't hear back from {}", ['Mermaid = a mermaid', 'Fisherman = a fisherman', 'Lighthouse keeper = a lighthouse keeper', 'Seal = a seal', 'Sea captain = a sea captain',
          'Whale = a whale', 'Penguin = a penguin', 'Pelican = a pelican', 'Diver = a diver', 'Ferryman = a ferryman']),
      ] }));

    S.push(story({ id: 'shipsbiscuits', group: G1, title: "The Ship's Biscuits",
      intro: n => `${Cap(WORDS[n])} children from the pirate crew baked ship's biscuits in the galley.`,
      anchor: count({ id: 'biscuits', name: 'Baked', noun: 'number of biscuits', start: 7, step: 1, fmt: v => v + ' biscuits', who: 'baked {} biscuits', neg: "didn't bake {} biscuits",
        less: 'baked fewer biscuits than', more: 'baked more biscuits than', by: d => `baked ${WORDS[d]} more biscuit${s_(d)} than` }),
      lists: [
        list('biscuitshape', 'Shape', 'shape', 'cut out {}', "didn't cut out {}", ['Anchors = anchors', 'Stars = stars', 'Fish = fish', "Ship's wheels = ship's wheels", 'Crabs = crabs', 'Shells = shells', 'Moons = moons', 'Boats = boats',
          'Whales = whales', 'Palm trees = palm trees']),
        list('biscuitadded', 'Added', 'thing they added', 'added {}', "didn't add {}", ['Raisins = raisins', 'Ginger = ginger', 'Coconut = coconut', 'Treacle = treacle', 'Honey = honey', 'Cinnamon = cinnamon', 'Lemon peel = lemon peel',
          'Oats = oats', 'Nutmeg = nutmeg', 'Currants = currants']),
        list('savedfor', 'Saved one for', 'one they saved a biscuit for', 'saved one for {}', "didn't save one for {}", ['Captain = the captain', "Ship's cat = the ship's cat", 'Seagull = a seagull', 'Cook = the cook', 'Bosun = the bosun',
          'Parrot = the parrot', 'First mate = the first mate', 'Lookout = the lookout', 'Mermaid = a mermaid', 'Helmsman = the helmsman']),
      ] }));

    S.push(story({ id: 'crowsnest', group: G1, title: "The Crow's Nest",
      intro: n => `${Cap(WORDS[n])} children from the pirate crew took turns as lookout in the crow's nest.`,
      anchor: count({ id: 'ships', name: 'Ships', noun: 'number of ships', start: 2, step: 1, fmt: v => v + ' ships', who: 'spotted {} ships', neg: "didn't spot {} ships",
        less: 'spotted fewer ships than', more: 'spotted more ships than', by: d => `spotted ${WORDS[d]} more ship${s_(d)} than` }),
      lists: [
        list('lookedthrough', 'Looked through', 'thing they looked through', 'looked through {}', "didn't look through {}", ['Telescope = a telescope', 'Rolled-up map = a rolled-up map', 'Empty bottle = an empty bottle',
          'Cupped hands = two cupped hands', 'Opera glasses = a pair of opera glasses', 'Napkin ring = a napkin ring', 'Rolled-up flag = a rolled-up flag', 'Magnifying glass = a magnifying glass', 'Monocle = a monocle', 'Jam jar = a jam jar']),
        list('pointedout', 'Pointed out', 'thing they pointed out', 'pointed out {}', "didn't point out {}", ['Whale = a whale', 'Desert island = a desert island', 'Mermaid = a mermaid', 'Rainbow = a rainbow', 'Dolphin = a dolphin',
          'Lighthouse = a lighthouse', 'Sea turtle = a sea turtle', 'Waterspout = a waterspout', 'Albatross = an albatross', 'Iceberg = an iceberg']),
        list('tookup', 'Took up', 'thing they took up', 'took {} up the mast', "didn't take {} up the mast", ['Apple = an apple', 'Blanket = a blanket', 'Biscuit = a biscuit', 'Whistle = a whistle', 'Cushion = a cushion',
          'Cocoa = a flask of cocoa', 'Sandwich = a sandwich', 'Lantern = a lantern', 'Book = a book', 'Spare hat = a spare hat']),
      ] }));

    S.push(story({ id: 'plankdiving', group: G1, title: 'The Plank Diving Contest',
      intro: n => `${Cap(WORDS[n])} children from the pirate crew took turns to dive off the plank into the lagoon, and the judges gave each dive a score.`,
      anchor: count({ id: 'divescore', name: 'Score', noun: 'score', start: 5, step: 1, fmt: v => v + ' points', who: 'scored {} points', neg: "didn't score {} points",
        less: 'scored fewer points than', more: 'scored more points than', by: d => `scored ${WORDS[d]} more point${s_(d)} than` }),
      lists: [
        list('dive', 'Dive', 'dive', 'did {} off the plank', "didn't do {} off the plank", ['Belly flop = a belly flop', 'Cannonball = a cannonball', 'Pencil dive = a pencil dive', 'Backflip = a backflip', 'Star jump = a star jump',
          'Somersault = a somersault', 'Swan dive = a swan dive', 'Twist = a twist', 'Tuck jump = a tuck jump', 'Handstand dive = a handstand dive']),
        list('divewore', 'Wore', 'thing they wore', 'wore {}', "didn't wear {}", ['Stripy trunks = stripy trunks', 'Rubber ring = a rubber ring', 'Snorkel = a snorkel', 'Armbands = armbands', 'Swimming hat = a swimming hat',
          'Goggles = goggles', 'Flippers = flippers', 'Nose clip = a nose clip', 'Spotty costume = a spotty costume', 'Bandana = a bandana']),
        list('wavedto', 'Waved to', 'one they waved to', 'waved to {}', "didn't wave to {}", ['Cook = the cook', 'Bosun = the bosun', 'Parrot = the parrot', 'Captain = the captain', 'First mate = the first mate',
          "Ship's cat = the ship's cat", 'Helmsman = the helmsman', 'Carpenter = the carpenter', 'Lookout = the lookout', 'Dolphin = a passing dolphin']),
      ] }));

    S.push(story({ id: 'desertisland', group: G1, title: 'The Desert Island',
      intro: n => `${Cap(WORDS[n])} children from the pirate crew spent a night on a desert island.`,
      anchor: count({ id: 'coconuts', name: 'Coconuts', noun: 'number of coconuts', start: 3, step: 1, fmt: v => v + ' coconuts', who: 'collected {} coconuts', neg: "didn't collect {} coconuts",
        less: 'collected fewer coconuts than', more: 'collected more coconuts than', by: d => `collected ${WORDS[d]} more coconut${s_(d)} than` }),
      lists: [
        list('islandbuilt', 'Built', 'thing they built', 'built {}', "didn't build {}", ['Hammock = a hammock', 'Hut = a hut', 'Raft = a raft', 'Lookout tower = a lookout tower', 'Sandcastle = a sandcastle', 'Tree house = a tree house',
          'Campfire = a campfire', 'Swing = a swing', 'Bridge = a bridge', 'Flagpole = a flagpole']),
        list('islandfriend', 'Made friends with', 'new friend', 'made friends with {}', "didn't make friends with {}", ['Crab = a crab', 'Monkey = a monkey', 'Turtle = a turtle', 'Pelican = a pelican', 'Parrot = a parrot',
          'Lizard = a lizard', 'Goat = a goat', 'Seal = a seal', 'Flamingo = a flamingo', 'Toucan = a toucan']),
        list('sleptunder', 'Slept under', 'thing they slept under', 'slept under {}', "didn't sleep under {}", ['Palm tree = a palm tree', 'Upturned boat = an upturned boat', 'Sail = a sail', 'Big leaf = a big leaf', 'Stars = the stars',
          'Fishing net = a fishing net', 'Umbrella = an umbrella', 'Rock ledge = a rock ledge', 'Driftwood = a driftwood shelter', 'Old flag = an old flag']),
      ] }));

    S.push(story({ id: 'pirateflag', group: G1, title: 'The Pirate Flag Contest',
      intro: n => `${Cap(WORDS[n])} children from the pirate crew each made a flag, and the whole crew voted for their favourite.`,
      anchor: count({ id: 'flagvotes', name: 'Votes', noun: 'number of votes', start: 2, step: 1, fmt: v => v + ' votes', who: 'got {} votes', neg: "didn't get {} votes",
        less: 'got fewer votes than', more: 'got more votes than', by: d => `got ${WORDS[d]} more vote${s_(d)} than` }),
      lists: [
        list('flagpicture', 'Picture', 'picture', 'painted {} on their flag', "didn't paint {} on their flag", ['Smiling skull = a smiling skull', 'Crossed spoons = crossed spoons', 'Octopus = an octopus', 'Parrot = a parrot',
          'Anchor = an anchor', 'Mermaid = a mermaid', 'Treasure chest = a treasure chest', 'Whale = a whale', "Ship's wheel = a ship's wheel", 'Crab = a crab']),
        list('flagcolour', 'Flag', 'colour of flag', 'had {} flag', "didn't have {} flag", ['Black = a black', 'Red = a red', 'Purple = a purple', 'Sea green = a sea-green', 'Yellow = a yellow', 'Pink = a pink', 'Orange = an orange',
          'Sky blue = a sky-blue', 'Striped = a striped', 'Spotty = a spotty'], 'the child with {} flag'),
        list('flagcloth', 'Sewn from', 'thing the flag was sewn from', 'stitched {} into a flag', "didn't stitch {} into a flag", ['Bedsheet = a bedsheet', 'Old sail = an old sail', 'Petticoat = a petticoat', 'Tablecloth = a tablecloth',
          'Curtain = a curtain', 'Nightshirt = a nightshirt', 'Pillowcase = a pillowcase', 'Hammock = a hammock', 'Breeches = a pair of breeches', 'Apron = an apron']),
      ] }));

    S.push(story({ id: 'seamonster', group: G1, title: 'Sea Monster Spotting',
      intro: n => `${Cap(WORDS[n])} children from the pirate crew each spotted a friendly sea monster and counted its humps.`,
      anchor: count({ id: 'humps', name: 'Humps', noun: 'number of humps', start: 3, step: 1, fmt: v => v + ' humps', who: 'counted {} humps', neg: "didn't count {} humps",
        less: 'counted fewer humps than', more: 'counted more humps than', by: d => `counted ${WORDS[d]} more hump${s_(d)} than` }),
      lists: [
        list('monstercolour', 'Monster', 'colour of monster', 'saw {} monster', "didn't see {} monster", ['Emerald = an emerald', 'Purple = a purple', 'Spotty = a spotty', 'Silver = a silver', 'Pink = a pink', 'Stripy = a stripy',
          'Golden = a golden', 'Turquoise = a turquoise', 'Tartan = a tartan', 'Rainbow = a rainbow']),
        list('monsterwas', 'Monster was', 'thing the monster was doing', 'caught their monster {}', "didn't catch their monster {}", ['Singing = singing', 'Juggling fish = juggling fish', 'Blowing bubbles = blowing bubbles',
          'Wearing a hat = wearing a hat', 'Knitting = knitting', 'Waving = waving', 'Snoring = snoring', 'Eating seaweed = eating seaweed', 'Reading a map = reading a map', 'Dancing = dancing']),
        list('watchedfrom', 'Watched from', 'place they watched from', 'watched from {}', "didn't watch from {}", ['Rowing boat = the rowing boat', 'Harbour wall = the harbour wall', 'Porthole = the porthole', 'Rigging = the rigging', 'Pier = the pier',
          'Lighthouse = the lighthouse', 'Beach = the beach', "Crow's nest = the crow's nest", 'Clifftop = the clifftop', 'Jetty = the jetty']),
      ] }));

    // ---------- Castles and dragons (11-20) ----------
    const G2 = 'Castles and dragons';

    S.push(story({ id: 'dragoneggs', group: G2, title: 'The Dragon Egg Hatchery',
      intro: n => `${Cap(WORDS[n])} children who worked at the castle each looked after a dragon egg until it hatched.`,
      anchor: count({ id: 'hatchdays', name: 'Hatched after', noun: 'number of days', start: 3, step: 1, fmt: v => v + ' days', who: 'waited {} days for their egg to hatch', neg: "didn't wait {} days for their egg to hatch",
        less: 'waited fewer days than', more: 'waited more days than', by: d => `waited ${WORDS[d]} day${s_(d)} longer than` }),
      lists: [
        list('egg', 'Egg', 'egg', 'minded {} egg', "didn't mind {} egg", ['Speckled = a speckled', 'Golden = a golden', 'Striped = a striped', 'Sky blue = a sky-blue', 'Silver = a silver', 'Spotty = a spotty', 'Purple = a purple',
          'Pearly = a pearly', 'Copper = a copper', 'Emerald = an emerald'], 'the child with {} egg'),
        list('eggwrap', 'Wrapped in', 'thing the egg was wrapped in', 'wrapped their egg in {}', "didn't wrap their egg in {}", ['Blanket = a blanket', 'Tea cosy = a tea cosy', 'Woolly sock = a woolly sock', 'Scarf = a scarf',
          'Sheepskin = a sheepskin', 'Tablecloth = a tablecloth', 'Nightcap = a nightcap', 'Cloak = a cloak', 'Straw = a bundle of straw', 'Feather quilt = a feather quilt']),
        list('babydragon', 'Baby dragon', 'first thing the baby dragon did', 'saw their baby dragon {}', "didn't see their baby dragon {}", ['Sneezed sparks = sneeze sparks', 'Hiccupped smoke = hiccup smoke', 'Yawned = yawn', 'Burped = burp',
          'Squeaked = squeak', 'Chased its tail = chase its tail', 'Blew a smoke ring = blow a smoke ring', 'Fell asleep = fall asleep', 'Flapped its wings = flap its wings', 'Ate its shell = eat its shell']),
      ] }));

    S.push(story({ id: 'jousting', group: G2, title: 'Jousting Practice',
      intro: n => `${Cap(WORDS[n])} children who worked at the castle practised jousting, trying to spear hoops hung from a post.`,
      anchor: count({ id: 'hoops', name: 'Hoops', noun: 'number of hoops', start: 2, step: 1, fmt: v => v + ' hoops', who: 'speared {} hoops', neg: "didn't spear {} hoops",
        less: 'speared fewer hoops than', more: 'speared more hoops than', by: d => `speared ${WORDS[d]} more hoop${s_(d)} than` }),
      lists: [
        list('joustrode', 'Rode', 'thing they rode', 'rode {}', "didn't ride {}", ['Pony = a pony', 'Donkey = a donkey', 'Hobby horse = a hobby horse', 'Wheelbarrow = a wheelbarrow', 'Goat = a goat', 'Rolling barrel = a barrel on wheels',
          'Wolfhound = a wolfhound', 'Carthorse = a carthorse', 'Rocking horse = a rocking horse', 'Pig = a pig']),
        list('lance', 'Lance', 'lance', 'carried {} for a lance', "didn't carry {} for a lance", ['Broom = a broom', 'Fishing rod = a fishing rod', 'Curtain pole = a curtain pole', 'Mop = a mop', 'Rake = a rake', 'Bean pole = a bean pole',
          'Rolled-up banner = a rolled-up banner', 'Long loaf = a long loaf', 'Clothes prop = a clothes prop', 'Oar = an oar']),
        list('shield', 'Shield', 'picture on their shield', 'painted {} on their shield', "didn't paint {} on their shield", ['Lion = a lion', 'Hedgehog = a hedgehog', 'Turnip = a turnip', 'Star = a star', 'Dragon = a dragon', 'Boot = a boot',
          'Snail = a snail', 'Crown = a crown', 'Oak tree = an oak tree', 'Goose = a goose']),
      ] }));

    S.push(story({ id: 'banquet', group: G2, title: 'The Royal Banquet',
      intro: n => `${Cap(WORDS[n])} children who worked at the castle carried dishes to the tables at the royal banquet.`,
      anchor: count({ id: 'dishes', name: 'Dishes', noun: 'number of dishes', start: 4, step: 1, fmt: v => v + ' dishes', who: 'carried {} dishes', neg: "didn't carry {} dishes",
        less: 'carried fewer dishes than', more: 'carried more dishes than', by: d => `carried ${WORDS[d]} more dish${d > 1 ? 'es' : ''} than` }),
      lists: [
        list('spilled', 'Spilled', 'thing they spilled', 'spilled {}', "didn't spill {}", ['Soup = the soup', 'Gravy = the gravy', 'Custard = the custard', 'Jelly = the jelly', 'Peas = the peas', 'Porridge = the porridge',
          'Apple juice = the apple juice', 'Stew = the stew', 'Cream = the cream', 'Honey = the honey']),
        list('served', 'Served', 'one they served', 'served {}', "didn't serve {}", ['King = the king', 'Queen = the queen', 'Jester = the jester', 'Wizard = the wizard', 'Princess = the princess', 'Prince = the prince', 'Duke = the duke',
          'Duchess = the duchess', 'Minstrels = the minstrels', 'Royal taster = the royal taster']),
        list('banquetjob', 'Job afterwards', 'job afterwards', 'stayed behind to {}', "didn't stay behind to {}", ['Goblets = polish the goblets', 'Crumbs = sweep up crumbs', 'Napkins = fold the napkins', 'Hounds = feed the hounds',
          'Candles = snuff the candles', 'Plates = stack the plates', 'Tables = wipe the tables', 'Benches = carry the benches', 'Spoons = wash the spoons', 'Pots = scrub the pots']),
      ] }));

    S.push(story({ id: 'drawbridge', group: G2, title: 'The Wobbly Drawbridge',
      intro: n => `${Cap(WORDS[n])} children who worked at the castle helped to mend the wobbly drawbridge.`,
      anchor: count({ id: 'planks', name: 'Planks', noun: 'number of planks', start: 3, step: 1, fmt: v => v + ' planks', who: 'mended {} planks', neg: "didn't mend {} planks",
        less: 'mended fewer planks than', more: 'mended more planks than', by: d => `mended ${WORDS[d]} more plank${s_(d)} than` }),
      lists: [
        list('fixedwith', 'Fixed with', 'thing they fixed planks with', 'fixed planks with {}', "didn't fix planks with {}", ['Nails = nails', 'Rope = rope', 'Porridge = porridge', 'Honey = honey', 'Wooden pegs = wooden pegs',
          'Treacle = treacle', 'String = string', 'Candle wax = candle wax', 'Toffee = sticky toffee', 'Clay = clay']),
        list('toolsfrom', 'Tools from', 'lender of the tools', 'borrowed tools from {}', "didn't borrow tools from {}", ['Blacksmith = the blacksmith', 'Carpenter = the carpenter', 'Cook = the cook', 'Gardener = the gardener',
          'Stable master = the stable master', 'Cooper = the cooper', 'Wheelwright = the wheelwright', 'Miller = the miller', 'Thatcher = the thatcher', 'Stonemason = the stonemason']),
        list('splashedby', 'Splashed by', 'thing that splashed them', 'got splashed by {}', "didn't get splashed by {}", ['Duck = a duck', 'Frog = a frog', 'Carp = a carp', 'Moat monster = the moat monster', 'Swan = a swan', 'Otter = an otter',
          'Goose = a goose', 'Heron = a heron', 'Trout = a trout', 'Newt = a newt']),
      ] }));

    S.push(story({ id: 'armour', group: G2, title: 'The Armour Fitting',
      intro: n => `${Cap(WORDS[n])} children who worked at the castle tried on a suit of armour for the first time.`,
      anchor: count({ id: 'dressmins', name: 'Took', noun: 'time', start: 10, step: 5, fmt: v => v + ' mins', who: 'took {} minutes to get dressed', neg: "didn't take {} minutes to get dressed",
        less: 'took less time to get dressed than', more: 'took longer to get dressed than', by: d => `took ${d} minutes longer to get dressed than` }),
      lists: [
        list('helmet', 'Helmet had', 'thing on their helmet', 'had {} on their helmet', "didn't have {} on their helmet", ['Feather = a feather', 'Dent = a dent', 'Squeaky hinge = a squeaky hinge', 'Sticky visor = a sticky visor',
          'Horns = a pair of horns', 'Plume = a plume', 'Dragon crest = a dragon crest', 'Rusty patch = a rusty patch', 'Ribbon = a ribbon', 'Bell = a bell']),
        list('polishedwith', 'Polished with', 'thing they polished with', 'polished their armour with {}', "didn't polish their armour with {}", ['Beeswax = beeswax', 'Sand = sand', 'Sock = a sock', 'Vinegar = vinegar', 'Rag = a rag',
          'Lemon juice = lemon juice', 'Goose fat = goose fat', 'Straw = a handful of straw', 'Soap = soap', 'Old shirt = an old shirt']),
        list('trippedover', 'Tripped over', 'thing they tripped over', 'tripped over {}', "didn't trip over {}", ['Cat = the cat', 'Bucket = a bucket', 'Stool = a stool', 'Own sword = their own sword', 'Hound = a hound', 'Rug = a rug',
          'Doorstep = the doorstep', 'Shield = a shield', 'Broom = a broom', 'Hen = a hen']),
      ] }));

    S.push(story({ id: 'dragonriding', group: G2, title: 'The Dragon Riding Lesson',
      intro: n => `${Cap(WORDS[n])} children who worked at the castle had their first dragon riding lesson.`,
      anchor: count({ id: 'loops', name: 'Loops', noun: 'number of loops', start: 2, step: 1, fmt: v => v + ' loops', who: 'flew {} loops', neg: "didn't fly {} loops",
        less: 'flew fewer loops than', more: 'flew more loops than', by: d => `flew ${WORDS[d]} more loop${s_(d)} than` }),
      lists: [
        list('dragon', 'Dragon breathed', 'dragon\'s breath', 'rode dragons that breathed {}', 'didn\'t ride dragons that breathed {}', ['Bubbles', 'Warm custard', 'Smoke rings', 'Glitter', 'Snowflakes',
          'Confetti', 'Steam', 'Popcorn', 'Rainbows', 'Feathers']),
        list('gripped', 'Held on to', 'thing they held on to', 'gripped {}', "didn't grip {}", ['Reins = the reins', 'Saddle = the saddle', 'Rope = a rope', "Dragon's ears = the dragon's ears", "Dragon's horns = the dragon's horns",
          'Scarf = a scarf', "Dragon's neck = the dragon's neck", 'Leather strap = a leather strap', 'Harness = the harness', "Dragon's tail = the dragon's tail"]),
        list('landedin', 'Landed in', 'place they landed', 'landed in {}', "didn't land in {}", ['Haystack = a haystack', 'Duck pond = the duck pond', 'Turnip field = the turnip field', 'Courtyard = the courtyard', 'Orchard = the orchard',
          'Hedge = a hedge', 'Moat = the moat', 'Cabbage patch = the cabbage patch', 'Snowdrift = a snowdrift', 'Pigsty = the pigsty']),
      ] }));

    S.push(story({ id: 'castlekitchen', group: G2, title: 'The Castle Kitchen',
      intro: n => `${Cap(WORDS[n])} children who worked in the castle kitchen baked pies for the feast.`,
      anchor: count({ id: 'pies', name: 'Pies', noun: 'number of pies', start: 3, step: 1, fmt: v => v + ' pies', who: 'baked {} pies', neg: "didn't bake {} pies",
        less: 'baked fewer pies than', more: 'baked more pies than', by: d => `baked ${WORDS[d]} more pie${s_(d)} than` }),
      lists: [
        list('piefilling', 'Filling', 'filling', 'filled their pies with {}', "didn't fill their pies with {}", ['Apples = apples', 'Blackberries = blackberries', 'Cheese and onion = cheese and onion', 'Plums = plums', 'Pears = pears',
          'Leeks = leeks', 'Mushrooms = mushrooms', 'Cherries = cherries', 'Turnips = turnips', 'Gooseberries = gooseberries']),
        list('pastryshape', 'Pastry shape', 'pastry shape', 'put a pastry {} on top', "didn't put a pastry {} on top", ['Crown', 'Dragon', 'Leaf', 'Star', 'Castle', 'Shield', 'Rose', 'Acorn', 'Swan', 'Horse']),
        list('cookedfor', 'Cooked for', 'ones they cooked for', 'cooked for {}', "didn't cook for {}", ['King = the king', 'Knights = the knights', 'Minstrels = the minstrels', 'Stable hands = the stable hands', 'Queen = the queen',
          'Guards = the guards', 'Gardeners = the gardeners', 'Jester = the jester', 'Falconer = the falconer', 'Royal guests = the royal guests']),
      ] }));

    S.push(story({ id: 'lostcrown', group: G2, title: 'The Lost Crown',
      intro: n => `The king had lost his crown again, and ${WORDS[n]} children who worked at the castle searched for it room by room.`,
      anchor: count({ id: 'rooms', name: 'Rooms', noun: 'number of rooms', start: 4, step: 1, fmt: v => v + ' rooms', who: 'searched {} rooms', neg: "didn't search {} rooms",
        less: 'searched fewer rooms than', more: 'searched more rooms than', by: d => `searched ${WORDS[d]} more room${s_(d)} than` }),
      lists: [
        list('crownlight', 'Carried', 'light they carried', 'carried {}', "didn't carry {}", ['Lantern = a lantern', 'Candle = a candle', 'Flaming torch = a flaming torch', 'Glow-worms = a jar of glow-worms', 'Rush light = a rush light',
          'Oil lamp = an oil lamp', 'Taper = a taper', 'Moonstone = a glowing moonstone', 'Tinderbox = a tinderbox', 'Hand mirror = a hand mirror']),
        list('foundinstead', 'Found instead', 'thing they found instead', 'found {} instead', "didn't find {} instead", ['Boot = a boot', 'Spoon = a spoon', "Mouse's nest = a mouse's nest", 'Chess piece = a chess piece', 'Lost glove = a lost glove',
          'Silver button = a silver button', "Jester's bell = a jester's bell", 'Toy knight = a toy knight', 'Comb = a comb', 'Old key = an old key']),
        list('lookedlast', 'Looked last', 'last place they looked', 'looked last {}', "didn't look last {}", ['Dungeon = in the dungeon', 'Tower = up the tower', 'Stables = in the stables', 'Throne = under the throne', 'Tapestry = behind the tapestry',
          'Pantry = in the pantry', 'Chimney = up the chimney', 'Well = down the well', 'Chapel = in the chapel', 'Drawbridge = under the drawbridge']),
      ] }));

    S.push(story({ id: 'jesters', group: G2, title: "The Jester's Apprentices",
      intro: n => `${Cap(WORDS[n])} children at the castle were learning to be jesters, and each took a turn to make the king laugh.`,
      anchor: count({ id: 'laughs', name: 'Laughs', noun: 'number of laughs', start: 3, step: 1, fmt: v => v + ' laughs', who: 'got {} laughs from the king', neg: "didn't get {} laughs from the king",
        less: 'got fewer laughs from the king than', more: 'got more laughs from the king than', by: d => `got ${WORDS[d]} more laugh${s_(d)} from the king than` }),
      lists: [
        list('jestertrick', 'Tried', 'thing they tried', 'tried {}', "didn't try {}", ['Juggling = juggling', 'Cartwheel = a cartwheel', 'Riddle = a riddle', 'Pulling faces = pulling faces', 'Handstand = a handstand', 'Silly walk = a silly walk',
          'Rhyme = a rhyme', 'Plate spinning = plate spinning', 'Tumble = a tumble', 'Silly song = a silly song']),
        list('jesterhat', 'Hat', 'colour of hat', 'wore {} hat', "didn't wear {} hat", ['Red and yellow = a red and yellow', 'Purple = a purple', 'Green = a green', 'Checked = a checked', 'Striped = a striped', 'Blue = a blue',
          'Orange = an orange', 'Spotty = a spotty', 'Pink = a pink', 'Patchwork = a patchwork']),
        list('practised', 'Practised', 'place they practised', 'practised {}', "didn't practise {}", ['Stables = in the stables', 'Orchard = in the orchard', 'Great hall = in the great hall', 'Tower = up the tower', 'Battlements = on the battlements',
          'Kitchen = in the kitchen', 'Moat = by the moat', 'Courtyard = in the courtyard', 'Cellar = in the cellar', 'Drawbridge = on the drawbridge']),
      ] }));

    S.push(story({ id: 'castleghost', group: G2, title: 'The Castle Ghost',
      intro: n => `${Cap(WORDS[n])} children who worked at the castle each met a friendly ghost one night.`,
      anchor: count({ id: 'bumps', name: 'Bumps', noun: 'number of bumps', start: 2, step: 1, fmt: v => v + ' bumps', who: 'heard {} bumps in the night', neg: "didn't hear {} bumps in the night",
        less: 'heard fewer bumps in the night than', more: 'heard more bumps in the night than', by: d => `heard ${WORDS[d]} more bump${s_(d)} in the night than` }),
      lists: [
        list('ghost', 'Ghost', 'kind of ghost', 'met {} ghost', "didn't meet {} ghost", ['Humming = a humming', 'Sneezing = a sneezing', 'Lute-playing = a lute-playing', 'Spoon-rattling = a spoon-rattling', 'Giggling = a giggling',
          'Yawning = a yawning', 'Whistling = a whistling', 'Dancing = a dancing', 'Snoring = a snoring', 'Juggling = a juggling']),
        list('creptinto', 'Crept into', 'room they crept into', 'crept into {}', "didn't creep into {}", ['Library = the library', 'Pantry = the pantry', 'Tower = the tower', 'Chapel = the chapel', 'Cellar = the cellar', 'Armoury = the armoury',
          'Great hall = the great hall', 'Attic = the attic', 'Gallery = the gallery', 'Laundry = the laundry']),
        list('leftout', 'Left out', 'thing they left for the ghost', 'left {} for the ghost', "didn't leave {} for the ghost", ['Biscuit = a biscuit', 'Candle = a candle', 'Blanket = a blanket', 'Note = a note', 'Cup of milk = a cup of milk',
          'Pillow = a pillow', 'Honey cake = a honey cake', 'Slippers = a pair of slippers', 'Flowers = a bunch of flowers', 'Apple = an apple']),
      ] }));

    // ---------- Wizard school (21-30) ----------
    const G3 = 'Wizard school';

    S.push(story({ id: 'potionlesson', group: G3, title: 'The Potion Lesson',
      intro: n => `${Cap(WORDS[n])} children at wizard school each brewed a potion and took a sip to see what it did.`,
      anchor: count({ id: 'stirs', name: 'Stirs', noun: 'number of stirs', start: 3, step: 1, fmt: v => v + ' stirs', who: 'stirred {} times', neg: "didn't stir {} times",
        less: 'stirred fewer times than', more: 'stirred more times than', by: d => `stirred ${WORDS[d]} more time${s_(d)} than` }),
      lists: [
        list('potion', 'Potion', 'colour of potion', 'brewed {} potion', "didn't brew {} potion", ['Purple = a purple', 'Bubbling green = a bubbling green', 'Gold = a gold', 'Pink = a pink', 'Silver = a silver', 'Sky blue = a sky-blue',
          'Fizzy orange = a fizzy orange', 'Glittery = a glittery', 'Stripy = a stripy', 'Inky black = an inky black']),
        list('potionadded', 'Added', 'thing they added', 'added {}', "didn't add {}", ['Stardust = a pinch of stardust', "Frog's hiccup = a frog's hiccup", 'Moonbeam = a moonbeam', 'Dandelion clock = a dandelion clock', 'Snowflake = a snowflake',
          'Dewdrop = a drop of dew', "Cat's whisker = a cat's whisker", 'Owl feather = an owl feather', 'Fog = a spoonful of fog', 'Giggle = a giggle']),
        list('potiondid', 'It made them', 'thing the potion did', 'ended up {}', "didn't end up {}", ['Hiccups = hiccupping bubbles', 'Floating = floating', 'Glowing = glowing', 'Backwards talk = speaking backwards',
          'Sneezing glitter = sneezing glitter', 'Humming = humming', 'Bouncing = bouncing', 'Squeaking = squeaking', 'Rhyming = speaking in rhyme', 'Sparkling = sparkling']),
      ] }));

    S.push(story({ id: 'broomsticks', group: G3, title: 'Broomstick Tests',
      intro: n => `${Cap(WORDS[n])} children at wizard school took their broomstick test, flying laps of the tower.`,
      anchor: count({ id: 'laps', name: 'Laps', noun: 'number of laps', start: 2, step: 1, fmt: v => v + ' laps', who: 'flew {} laps of the tower', neg: "didn't fly {} laps of the tower",
        less: 'flew fewer laps of the tower than', more: 'flew more laps of the tower than', by: d => `flew ${WORDS[d]} more lap${s_(d)} of the tower than` }),
      lists: [
        list('broom', 'Rode', 'thing they rode', 'rode {}', "didn't ride {}", ['Birch broom = a birch broom', 'Willow broom = a willow broom', 'Old mop = an old mop', 'Garden rake = a garden rake', 'Feather duster = a feather duster',
          'Yard brush = a yard brush', 'Bent broom = a bent broom', 'Borrowed broom = a borrowed broom', 'Carpet beater = a carpet beater', 'Hobby horse = a hobby horse']),
        list('broomwore', 'Wore', 'thing they wore', 'wore {}', "didn't wear {}", ['Goggles = goggles', 'Scarf = a scarf', 'Crash helmet = a crash helmet', 'Cloak = a cloak', 'Mittens = mittens', 'Ear muffs = ear muffs',
          'Woolly hat = a woolly hat', 'Wellies = wellies', 'Raincoat = a raincoat', 'Striped socks = striped socks']),
        list('raced', 'Raced', 'thing they raced', 'raced {}', "didn't race {}", ['Owl = an owl', 'Bat = a bat', 'Crow = a crow', 'Paper aeroplane = a paper aeroplane', 'Dragonfly = a dragonfly', 'Kite = a kite', 'Goose = a goose',
          'Cloud = a cloud', 'Swallow = a swallow', 'Bumblebee = a bumblebee']),
      ] }));

    S.push(story({ id: 'wandshop', group: G3, title: 'The Wand Shop',
      intro: n => `${Cap(WORDS[n])} children starting at wizard school went to the wand shop to choose their first wand.`,
      anchor: count({ id: 'wandstried', name: 'Tried', noun: 'number of wands tried', start: 3, step: 1, fmt: v => v + ' wands', who: 'tried {} wands', neg: "didn't try {} wands",
        less: 'tried fewer wands than', more: 'tried more wands than', by: d => `tried ${WORDS[d]} more wand${s_(d)} than` }),
      lists: [
        list('wandwood', 'Wand', 'wood of the wand', 'chose {} wand', "didn't choose {} wand", ['Oak = an oak', 'Holly = a holly', 'Hazel = a hazel', 'Cherry = a cherry', 'Willow = a willow', 'Birch = a birch', 'Ash = an ash',
          'Rowan = a rowan', 'Walnut = a walnut', 'Beech = a beech']),
        list('wandtip', 'Tip', 'thing on the tip', 'wanted {} on the tip', "didn't want {} on the tip", ['Star = a star', 'Crystal = a crystal', 'Silver ring = a silver ring', 'Knot = a knot', 'Pearl = a pearl', 'Tiny bell = a tiny bell',
          'Feather = a feather', 'Moon = a moon', 'Ribbon = a ribbon', 'Acorn = an acorn']),
        list('firstspell', 'First spell', 'thing their first spell made', 'made {} with their first spell', "didn't make {} with their first spell", ['Sparks = sparks', 'Bubbles = bubbles', 'Rainbow = a rainbow', 'Glitter = a puff of glitter',
          'Petals = a shower of petals', 'Snow = snow', 'Smoke ring = a smoke ring', 'Butterflies = butterflies', 'Small pop = a small pop', 'Fireflies = fireflies']),
      ] }));

    S.push(story({ id: 'familiars', group: G3, title: 'The Lost Familiars',
      intro: n => `${Cap(WORDS[n])} children at wizard school each lost their familiar and had to go and look for it.`,
      anchor: count({ id: 'searchhours', name: 'Searched for', noun: 'number of hours', start: 2, step: 1, fmt: v => v + ' hours', who: 'spent {} hours searching', neg: "didn't spend {} hours searching",
        less: 'spent less time searching than', more: 'spent longer searching than', by: d => `spent ${WORDS[d]} hour${s_(d)} longer searching than` }),
      lists: [
        list('familiar', 'Familiar', 'familiar', 'lost {}', "didn't lose {}", ['Toad = a toad', 'Black cat = a black cat', 'Owl = an owl', 'Bat = a bat', 'Raven = a raven', 'Hedgehog = a hedgehog', 'Mouse = a mouse', 'Newt = a newt',
          'Ferret = a ferret', 'Snail = a snail']),
        list('familiarfound', 'Found it', 'place they found it', 'found their familiar {}', "didn't find their familiar {}", ['Cauldron = in a cauldron', 'Hat = in a hat', 'Chimney = up the chimney', 'Library = in the library', 'Bed = under a bed',
          'Boot = in a boot', 'Roof = on the roof', 'Pantry = in the pantry', 'Bookcase = behind a bookcase', 'Teapot = in a teapot']),
        list('heldout', 'Tempted with', 'thing they tempted it with', 'held out {}', "didn't hold out {}", ['Jam sandwich = a jam sandwich', 'Sardine = a sardine', 'Raisin = a raisin', 'Milk = a saucer of milk', 'Biscuit = a biscuit',
          'Cheese = a piece of cheese', 'Strawberry = a strawberry', 'Sausage = a sausage', 'Crumpet = a crumpet', 'Honey = a spoonful of honey']),
      ] }));

    S.push(story({ id: 'spelltest', group: G3, title: 'The Spell Test',
      intro: n => `${Cap(WORDS[n])} children at wizard school sat the spell test: turn a teacup into something else beginning with T.`,
      anchor: count({ id: 'spellmarks', name: 'Marks', noun: 'number of marks', start: 4, step: 1, fmt: v => v + ' marks', who: 'got {} marks', neg: "didn't get {} marks",
        less: 'got fewer marks than', more: 'got more marks than', by: d => `got ${WORDS[d]} more mark${s_(d)} than` }),
      lists: [
        list('teacupinto', 'Teacup became', 'thing the teacup became', 'changed their teacup into {}', "didn't change their teacup into {}", ['Tortoise = a tortoise', 'Trumpet = a trumpet', 'Toadstool = a toadstool', 'Top hat = a top hat',
          'Teapot = a teapot', 'Turnip = a turnip', 'Tambourine = a tambourine', 'Toy train = a toy train', 'Tulip = a tulip', 'Tadpole = a tadpole']),
        list('slip', 'Slip', 'slip', 'slipped up with {}', "didn't slip up with {}", ['Sneeze = a sneeze', 'Hiccup = a hiccup', 'Giggle = a giggle', 'Yawn = a yawn', 'Dropped wand = a dropped wand', 'Wobbly wave = a wobbly wave',
          'Forgotten word = a forgotten word', 'Backwards spell = a backwards spell', 'Cough = a cough', 'Mumble = a mumble']),
        list('satby', 'Sat by', 'place they sat', 'sat by {}', "didn't sit by {}", ['Window = the window', 'Cauldron cupboard = the cauldron cupboard', 'Globe = the globe', 'Owl perch = the owl perch', 'Door = the door', 'Bookshelf = the bookshelf',
          'Fireplace = the fireplace', 'Blackboard = the blackboard', 'Potion rack = the potion rack', 'Coat pegs = the coat pegs']),
      ] }));

    S.push(story({ id: 'flyingcarpets', group: G3, title: 'The Flying Carpet Club',
      intro: n => `${Cap(WORDS[n])} children at wizard school joined the flying carpet club, each bringing a rug or mat from home.`,
      anchor: count({ id: 'airmins', name: 'In the air', noun: 'time in the air', start: 5, step: 5, fmt: v => v + ' mins', who: 'stayed up for {} minutes', neg: "didn't stay up for {} minutes",
        less: 'stayed up for less time than', more: 'stayed up longer than', by: d => `stayed up ${d} minutes longer than` }),
      lists: [
        list('carpet', 'Flew on', 'thing they flew on', 'flew on {}', "didn't fly on {}", ['Doormat = a doormat', 'Hearth rug = a hearth rug', 'Bath mat = a bath mat', 'Stair carpet = a stair carpet', 'Picnic rug = a picnic rug',
          'Bedside rug = a bedside rug', 'Tea towel = a tea towel', 'Beach towel = a beach towel', 'Patchwork quilt = a patchwork quilt', 'Sheepskin rug = a sheepskin rug']),
        list('carpetpattern', 'Pattern', 'pattern', 'had {} on their carpet', "didn't have {} on their carpet", ['Stripes = stripes', 'Stars = stars', 'Zigzags = zigzags', 'Flowers = flowers', 'Spots = spots', 'Checks = checks', 'Moons = moons',
          'Swirls = swirls', 'Diamonds = diamonds', 'Dragons = dragons']),
        list('crossed', 'Flew over', 'place they flew over', 'crossed {}', "didn't cross {}", ['Lake = the lake', 'Village = the village', 'Forest = the forest', 'Clock tower = the clock tower', 'School roof = the school roof', 'River = the river',
          'Hill = the hill', 'Market square = the market square', 'Orchard = the orchard', 'Windmill = the windmill']),
      ] }));

    S.push(story({ id: 'shrinkingspell', group: G3, title: 'The Shrinking Spell',
      intro: n => `${Cap(WORDS[n])} children at wizard school tried the shrinking spell and spent the afternoon very small indeed.`,
      anchor: count({ id: 'cmtall', name: 'Height', noun: 'height', start: 2, step: 1, fmt: v => v + ' cm', who: 'shrank to {} centimetres tall', neg: "didn't shrink to {} centimetres tall",
        less: 'ended up shorter than', more: 'ended up taller than', by: d => `ended up ${WORDS[d]} centimetre${s_(d)} taller than` }),
      lists: [
        list('rodeon', 'Rode on', 'thing they rode on', 'rode on {}', "didn't ride on {}", ['Snail = a snail', 'Beetle = a beetle', 'Paper boat = a paper boat', 'Leaf = a leaf', 'Ladybird = a ladybird', 'Toy train = a toy train',
          'Feather = a feather', 'Frog = a frog', 'Bumblebee = a bumblebee', 'Roller skate = a roller skate']),
        list('hidin', 'Hid in', 'place they hid', 'hid in {}', "didn't hide in {}", ['Teacup = a teacup', 'Slipper = a slipper', 'Matchbox = a matchbox', 'Thimble = a thimble', 'Pocket = a pocket', 'Eggcup = an eggcup',
          'Walnut shell = a walnut shell', 'Pencil case = a pencil case', 'Glove = a glove', 'Flowerpot = a flowerpot']),
        list('changedback', 'Changed back', 'way they changed back', 'changed back {}', "didn't change back {}", ['Sneeze = with a sneeze', 'Bell = at the bell', 'Hiccup = with a hiccup', 'Sunrise = at sunrise', 'Clap = with a clap',
          'Midnight = at midnight', 'Cough = with a cough', 'Teatime = at teatime', 'Giggle = with a giggle', 'Bedtime = at bedtime']),
      ] }));

    S.push(story({ id: 'magicgarden', group: G3, title: 'The Magic Garden',
      intro: n => `${Cap(WORDS[n])} children at wizard school each had a patch in the magic garden.`,
      anchor: count({ id: 'blooms', name: 'In bloom', noun: 'number of flowers in bloom', start: 4, step: 1, fmt: v => v + ' flowers', who: 'had {} flowers in bloom', neg: "didn't have {} flowers in bloom",
        less: 'had fewer flowers in bloom than', more: 'had more flowers in bloom than', by: d => `had ${WORDS[d]} more flower${s_(d)} in bloom than` }),
      lists: [
        list('magicgrew', 'Grew', 'thing they grew', 'grew {}', "didn't grow {}", ['Sunflowers = singing sunflowers', 'Pumpkins = snoring pumpkins', 'Tulips = giggling tulips', 'Daisies = dancing daisies', 'Roses = whistling roses',
          'Poppies = sneezing poppies', 'Bluebells = humming bluebells', 'Lilies = yawning lilies', 'Pansies = chattering pansies', 'Peas = hiccupping peas']),
        list('wateredwith', 'Watered with', 'thing they watered with', 'watered with {}', "didn't water with {}", ['Moon water = moon water', 'Lemonade = lemonade', 'Cold tea = cold tea', 'Hat rain = rain from a hat', 'Melted snow = melted snow',
          'Ginger beer = ginger beer', 'Dew = dew', 'Pond water = pond water', 'Bath water = bath water', 'Apple juice = apple juice']),
        list('plantedin', 'Planted in', 'thing they planted in', 'planted in {}', "didn't plant in {}", ['Cauldron = a cauldron', 'Boot = a boot', 'Top hat = a top hat', 'Teapot = a teapot', 'Bathtub = a bathtub', 'Drawer = a drawer',
          'Wheelbarrow = a wheelbarrow', 'Kettle = a kettle', 'Trunk = a trunk', 'Bucket = a bucket']),
      ] }));

    S.push(story({ id: 'enchantedlibrary', group: G3, title: 'The Enchanted Library',
      intro: n => `The books in the wizard school library had started flying again, and ${WORDS[n]} children were sent to catch them.`,
      anchor: count({ id: 'bookscaught', name: 'Caught', noun: 'number of books caught', start: 2, step: 1, fmt: v => v + ' books', who: 'caught {} flying books', neg: "didn't catch {} flying books",
        less: 'caught fewer flying books than', more: 'caught more flying books than', by: d => `caught ${WORDS[d]} more flying book${s_(d)} than` }),
      lists: [
        list('borrowed', 'Borrowed', 'book they borrowed', 'borrowed {}', "didn't borrow {}", ['Dragons = a book about dragons', 'Potions = a book of potions', 'Stars = a book about stars', 'Riddles = a book of riddles', 'Giants = a book about giants',
          'Maps = a book of maps', 'Owls = a book about owls', 'Spells = a book of spells', 'Mermaids = a book about mermaids', 'Jokes = a book of jokes']),
        list('caughtwith', 'Used', 'thing they used', 'used {}', "didn't use {}", ['Butterfly net = a butterfly net', 'Hat = a hat', 'Cloak = a cloak', 'Fishing rod = a fishing rod', 'Laundry basket = a laundry basket', 'Pillowcase = a pillowcase',
          'Lasso = a lasso', 'Umbrella = an umbrella', 'Blanket = a blanket', 'Bucket = a bucket']),
        list('cornered', 'Cornered one', 'place they cornered one', 'cornered one {}', "didn't corner one {}", ['Fireplace = by the fireplace', 'Stairs = on the stairs', 'Desk = under a desk', 'Chandelier = on the chandelier', 'Globe = behind the globe',
          'Reading nook = in the reading nook', 'Window = by the window', 'Top shelf = on the top shelf', 'Ladder = up the ladder', 'Map drawer = in the map drawer']),
      ] }));

    S.push(story({ id: 'hatfitting', group: G3, title: 'The Hat Fitting',
      intro: n => `${Cap(WORDS[n])} children at wizard school were fitted for their pointed hats, with a star sewn on for every spell they knew.`,
      anchor: count({ id: 'hatstars', name: 'Stars', noun: 'number of stars', start: 3, step: 1, fmt: v => v + ' stars', who: 'had {} stars on their hat', neg: "didn't have {} stars on their hat",
        less: 'had fewer stars on their hat than', more: 'had more stars on their hat than', by: d => `had ${WORDS[d]} more star${s_(d)} on their hat than` }),
      lists: [
        list('wizardhat', 'Hat', 'colour of hat', 'chose {} hat', "didn't choose {} hat", ['Midnight blue = a midnight-blue', 'Purple = a purple', 'Bottle green = a bottle-green', 'Silver = a silver', 'Scarlet = a scarlet', 'Plum = a plum',
          'Black = a black', 'Gold = a gold', 'Sky blue = a sky-blue', 'Grey = a grey']),
        list('underhat', 'Under their hat', 'thing they kept under their hat', 'kept {} under their hat', "didn't keep {} under their hat", ['Mouse = a mouse', 'Sandwich = a sandwich', 'Spare wand = a spare wand', 'Map = a map', 'Toad = a toad',
          'Apple = an apple', 'Comb = a comb', 'Spell book = a spell book', 'Biscuit = a biscuit', 'Hanky = a hanky']),
        list('hattrim', 'Trimmed with', 'trimming', 'trimmed their hat with {}', "didn't trim their hat with {}", ['Moons = moons', 'Feathers = feathers', 'Bells = bells', 'Ribbons = ribbons', 'Buttons = buttons', 'Tassels = tassels', 'Shells = shells',
          'Ivy = ivy', 'Lace = lace', 'Pompoms = pompoms']),
      ] }));

    // ---------- Space cadets and robots (31-40) ----------
    const G4 = 'Space cadets and robots';

    S.push(story({ id: 'robotworkshop', group: G4, title: 'The Robot Workshop',
      intro: n => `${Cap(WORDS[n])} children at space cadet school each built a robot in the workshop.`,
      anchor: count({ id: 'bolts', name: 'Bolts', noun: 'number of bolts', start: 10, step: 10, fmt: v => v + ' bolts', who: 'used {} bolts', neg: "didn't use {} bolts",
        less: 'used fewer bolts than', more: 'used more bolts than', by: d => `used ${d} more bolts than` }),
      lists: [
        list('robotcan', 'Robot can', 'thing the robot can do', 'taught their robot to {}', "didn't teach their robot to {}", ['Dancing = dance', 'Making toast = make toast', 'Telling jokes = tell jokes', 'Sweeping = sweep', 'Juggling = juggle',
          'Whistling = whistle', 'Pouring tea = pour tea', 'Watering plants = water plants', 'Singing = sing', 'Playing draughts = play draughts']),
        list('robothead', 'Head', 'thing they chose for the head', 'chose {} for the head', "didn't choose {} for the head", ['Bucket = a bucket', 'Saucepan = a saucepan', 'Biscuit tin = a biscuit tin', 'Colander = a colander', 'Flowerpot = a flowerpot',
          'Shoebox = a shoebox', 'Kettle = a kettle', 'Lampshade = a lampshade', 'Football = a football', 'Paint tin = a paint tin']),
        list('roboteyes', 'Eyes', 'things they fitted for eyes', 'fitted {} for eyes', "didn't fit {} for eyes", ['Torches = torches', 'Buttons = buttons', 'Bottle tops = bottle tops', 'Marbles = marbles', 'Bike lights = bike lights',
          'Jam jar lids = jam jar lids', 'Fairy lights = fairy lights', 'Ping-pong balls = ping-pong balls', 'Tin lids = tin lids', 'Reading glasses = reading glasses']),
      ] }));

    S.push(story({ id: 'moonbuggy', group: G4, title: 'The Moon Buggy Race',
      intro: n => `${Cap(WORDS[n])} children at space cadet school raced their home-made buggies across the Moon.`,
      anchor: placed({ id: 'buggyplace', name: 'Finished', verb: 'finished', base: 'finish' }),
      lists: [
        list('buggy', 'Horn goes', 'horn noise', 'tooted {}', 'didn\'t toot {}', ['Moo = "moo"', 'Honk = "honk"', 'Ting = "ting"', 'Parp = "parp"', 'Quack = "quack"',
          'Boing = "boing"', 'Yoo-hoo = "yoo-hoo"', 'Ahem = "ahem"', 'Ribbit = "ribbit"', 'Cock-a-doodle = "cock-a-doodle"']),
        list('wheelsfrom', 'Wheels from', 'thing the wheels came from', 'borrowed wheels from {}', "didn't borrow wheels from {}", ['Pram = a pram', 'Wheelbarrow = a wheelbarrow', 'Roller skates = a pair of roller skates',
          'Shopping trolley = a shopping trolley', 'Scooter = a scooter', 'Skateboard = a skateboard', 'Go-kart = a go-kart', 'Lawnmower = a lawnmower', 'Tea trolley = a tea trolley', 'Toy lorry = a toy lorry']),
        list('bumpedinto', 'Bumped into', 'thing they bumped into', 'bumped into {}', "didn't bump into {}", ['Flag = a flag', 'Crater rim = a crater rim', 'Moon rock = a moon rock', 'Satellite dish = a satellite dish', 'Parked rocket = a parked rocket',
          'Space probe = a space probe', 'Robot = a robot', 'Signpost = a signpost', 'Water tank = a water tank', 'Solar panel = a solar panel']),
      ] }));

    S.push(story({ id: 'alienpenpals', group: G4, title: 'Alien Pen Pals',
      intro: n => `${Cap(WORDS[n])} children at space cadet school each had an alien pen pal, who sent a photo and a present.`,
      anchor: count({ id: 'eyes', name: 'Eyes', noun: 'number of eyes', start: 3, step: 1, fmt: v => v + ' eyes', who: 'counted {} eyes on their pen pal', neg: "didn't count {} eyes on their pen pal",
        less: 'counted fewer eyes on their pen pal than', more: 'counted more eyes on their pen pal than', by: d => `counted ${WORDS[d]} more eye${s_(d)} on their pen pal than` }),
      lists: [
        list('penpal', 'Pen pal', 'kind of pen pal', 'had {} pen pal', "didn't have {} pen pal", ['Green = a green', 'Purple = a purple', 'Orange = an orange', 'Spotty blue = a spotty blue', 'Stripy = a stripy', 'Silver = a silver', 'Pink = a pink',
          'Yellow = a yellow', 'Fluffy = a fluffy', 'See-through = a see-through'], 'the child with {} pen pal'),
        list('wroteabout', 'Wrote about', 'thing they wrote about', 'wrote about {}', "didn't write about {}", ['Custard = custard', 'Trampolines = trampolines', 'Rain = rain', 'Socks = socks', 'Football = football', 'Snow = snow',
          'Cheese = cheese', 'Bicycles = bicycles', 'Cats = cats', 'Hiccups = hiccups']),
        list('inthepost', 'Present', 'present', 'got {} in the post', "didn't get {} in the post", ['Moon rock = a moon rock', 'Drawing = a drawing', 'Glowing pebble = a glowing pebble', 'Recipe = a recipe', 'Star map = a star map',
          'Space stamp = a space stamp', 'Purple feather = a purple feather', 'Stardust = a jar of stardust', 'Alien coin = an alien coin', 'Tin whistle = a tin whistle']),
      ] }));

    S.push(story({ id: 'spacecanteen', group: G4, title: 'The Space Station Canteen',
      intro: n => `${Cap(WORDS[n])} children at space cadet school had their dinner in the space station canteen.`,
      anchor: count({ id: 'helpings', name: 'Helpings', noun: 'number of helpings', start: 2, step: 1, fmt: v => v + ' helpings', who: 'ate {} helpings', neg: "didn't eat {} helpings",
        less: 'ate fewer helpings than', more: 'ate more helpings than', by: d => `ate ${WORDS[d]} more helping${s_(d)} than` }),
      lists: [
        list('spacemeal', 'Meal', 'meal', 'chose {}', "didn't choose {}", ['Spaghetti = floating spaghetti', 'Cheese on toast = moon cheese on toast', 'Rocket soup = rocket soup', 'Star pasta = star pasta', 'Comet curry = comet curry',
          'Asteroid stew = asteroid stew', 'Galaxy pie = galaxy pie', 'Meteor meatballs = meteor meatballs', 'Planet pizza = planet pizza', 'Space noodles = space noodles']),
        list('spacepudding', 'Pudding', 'pudding', 'had {} for pudding', "didn't have {} for pudding", ['Space jelly = space jelly', 'Comet crumble = comet crumble', 'Ice cream = freeze-dried ice cream', 'Banana = a banana', 'Moon mousse = moon mousse',
          'Star biscuits = star biscuits', 'Rocket lolly = a rocket lolly', 'Custard = custard', 'Satsuma = a satsuma', 'Rice pudding = rice pudding']),
        list('canteensat', 'Sat by', 'place they sat', 'sat by {}', "didn't sit by {}", ['Porthole = the porthole', 'Airlock = the airlock', 'Plant room = the plant room', 'Robot chef = the robot chef', 'Star map = the star map',
          'Water tank = the water tank', 'Control desk = the control desk', 'Ladder = the ladder', 'Fish tank = the fish tank', 'Big screen = the big screen']),
      ] }));

    S.push(story({ id: 'spacewalk', group: G4, title: 'The Space Walk',
      intro: n => `${Cap(WORDS[n])} children at space cadet school each went on a space walk to mend something on the outside of the station.`,
      anchor: count({ id: 'walkmins', name: 'Outside for', noun: 'time outside', start: 10, step: 5, fmt: v => v + ' mins', who: 'spent {} minutes outside', neg: "didn't spend {} minutes outside",
        less: 'spent less time outside than', more: 'spent longer outside than', by: d => `spent ${d} minutes longer outside than` }),
      lists: [
        list('spacemended', 'Mended', 'thing they mended', 'mended {}', "didn't mend {}", ['Aerial = the aerial', 'Solar panel = a solar panel', 'Porthole = the porthole', 'Hatch = the hatch', 'Loose cable = a loose cable',
          'Satellite dish = the satellite dish', 'Handrail = the handrail', 'Wobbly light = a wobbly light', 'Camera = the camera', 'Flagpole = the flagpole']),
        list('spacetool', 'Tool', 'tool', 'took {}', "didn't take {}", ['Spanner = a spanner', 'Sticky tape = sticky tape', 'Screwdriver = a screwdriver', 'Hammer = a hammer', 'Pliers = pliers', 'Torch = a torch', 'Glue = a tube of glue',
          'Paintbrush = a paintbrush', 'Cloth = a cloth', 'String = a ball of string']),
        list('wavedat', 'Waved at', 'thing they waved at', 'waved at {}', "didn't wave at {}", ['Satellite = a satellite', 'Moon = the Moon', 'Comet = a passing comet', 'Captain = the captain', 'Earth = the Earth', 'Space probe = a space probe',
          'Cook = the cook', 'Robot = a robot', 'Alien = a friendly alien', 'Rocket = a passing rocket']),
      ] }));

    S.push(story({ id: 'packingformars', group: G4, title: 'Packing for Mars',
      intro: n => `${Cap(WORDS[n])} children at space cadet school packed their bags for the school trip to Mars.`,
      anchor: count({ id: 'kilograms', name: 'Packed', noun: 'weight', start: 4, step: 1, fmt: v => v + ' kg', who: 'packed {} kilograms', neg: "didn't pack {} kilograms",
        less: 'packed less than', more: 'packed more than', by: d => `packed ${WORDS[d]} kilogram${s_(d)} more than` }),
      lists: [
        list('brought', 'Brought', 'thing they brought', 'brought {}', "didn't bring {}", ['Teddy = a teddy', 'Football = a football', 'Kite = a kite', 'Trumpet = a trumpet', 'Skateboard = a skateboard', 'Board game = a board game',
          'Paint set = a paint set', 'Yo-yo = a yo-yo', 'Skipping rope = a skipping rope', 'Cuckoo clock = a cuckoo clock']),
        list('marsbag', 'Bag', 'bag', 'carried {}', "didn't carry {}", ['Rucksack = a rucksack', 'Suitcase = a suitcase', 'Pillowcase = a pillowcase', 'Biscuit tin = a biscuit tin', 'Duffel bag = a duffel bag', 'Hat box = a hat box',
          'Toolbox = a toolbox', 'Picnic basket = a picnic basket', 'Satchel = a satchel', 'Trunk = a trunk']),
        list('forgot', 'Forgot', 'thing they forgot', 'forgot {}', "didn't forget {}", ['Toothbrush = a toothbrush', 'Socks = socks', 'Pillow = a pillow', 'Hat = a hat', 'Pyjamas = pyjamas', 'Towel = a towel', 'Comb = a comb',
          'Slippers = slippers', 'Flannel = a flannel', 'Water bottle = a water bottle']),
      ] }));

    S.push(story({ id: 'alienpets', group: G4, title: 'The Alien Pet Show',
      intro: n => `${Cap(WORDS[n])} children at space cadet school entered their alien pets in the pet show.`,
      anchor: count({ id: 'petlegs', name: 'Legs', noun: 'number of legs', start: 3, step: 1, fmt: v => v + ' legs', who: 'counted {} legs on their pet', neg: "didn't count {} legs on their pet",
        less: 'counted fewer legs on their pet than', more: 'counted more legs on their pet than', by: d => `counted ${WORDS[d]} more leg${s_(d)} on their pet than` }),
      lists: [
        list('alienpet', 'Pet', 'kind of pet', 'entered {} pet', "didn't enter {} pet", ['Fluffy = a fluffy', 'Slimy = a slimy', 'Stripy = a stripy', 'See-through = a see-through', 'Spiky = a spiky', 'Glittery = a glittery', 'Scaly = a scaly',
          'Feathery = a feathery', 'Spotty = a spotty', 'Glowing = a glowing'], 'the child with {} pet'),
        list('peteats', 'Pet eats', 'food', 'fed their pet {}', "didn't feed their pet {}", ['Bolts = bolts', 'Moonbeams = moonbeams', 'Custard = custard', 'Old socks = old socks', 'Stardust = stardust', 'Marbles = marbles', 'Rust = rust',
          'Jelly = jelly', 'Buttons = buttons', 'Porridge = porridge']),
        list('pettrick', 'Trick', 'trick', 'cheered their pet for {}', "didn't cheer their pet for {}", ['Humming = humming', 'Bouncing = bouncing', 'Rolling over = rolling over', 'Floating = floating', 'Changing colour = changing colour',
          'Juggling = juggling', 'Vanishing = vanishing', 'Blowing bubbles = blowing bubbles', 'Purring = purring', 'Spinning = spinning']),
      ] }));

    S.push(story({ id: 'zerogravity', group: G4, title: 'The Zero Gravity Games',
      intro: n => `${Cap(WORDS[n])} children at space cadet school played games in the floating room, where nothing stays on the floor.`,
      anchor: count({ id: 'somersaults', name: 'Somersaults', noun: 'number of somersaults', start: 3, step: 1, fmt: v => String(v), who: 'turned {} somersaults', neg: "didn't turn {} somersaults",
        less: 'turned fewer somersaults than', more: 'turned more somersaults than', by: d => `turned ${WORDS[d]} more somersault${s_(d)} than` }),
      lists: [
        list('zerogame', 'Game', 'game', 'played {}', "didn't play {}", ['Floating football = floating football', 'Bubble catching = bubble catching', 'Space tag = space tag', 'Skittles = upside-down skittles', 'Hopscotch = ceiling hopscotch',
          'Leapfrog = floating leapfrog', 'Marbles = drifting marbles', 'Hide and seek = hide and seek', 'Balloon tennis = balloon tennis', 'Tug of war = tug of war']),
        list('zerobumped', 'Bumped into', 'thing they bumped into', 'bumped into {}', "didn't bump into {}", ['Sandwich = a floating sandwich', 'Ceiling light = the ceiling light', 'Captain = the captain', 'Sleeping bag = a sleeping bag',
          'Boot = a drifting boot', 'Houseplant = a houseplant', 'Toothbrush = a floating toothbrush', 'Ladder = the ladder', 'Teapot = a floating teapot', 'Cook = the cook']),
        list('forluck', 'For luck', 'thing they wore for luck', 'wore {} for luck', "didn't wear {} for luck", ['Odd socks = odd socks', 'Badge = a badge', 'Wristband = a wristband', 'Headband = a headband', 'Scarf = a scarf', 'Cap = a cap',
          'Stripy laces = stripy laces', 'Ribbon = a ribbon', 'Bandana = a bandana', 'Mittens = mittens']),
      ] }));

    S.push(story({ id: 'newplanet', group: G4, title: 'The New Planet',
      intro: n => `${Cap(WORDS[n])} children at space cadet school each discovered a new planet and counted its moons.`,
      anchor: count({ id: 'moons', name: 'Moons', noun: 'number of moons', start: 2, step: 1, fmt: v => v + ' moons', who: 'spotted {} moons round their planet', neg: "didn't spot {} moons round their planet",
        less: 'spotted fewer moons than', more: 'spotted more moons than', by: d => `spotted ${WORDS[d]} more moon${s_(d)} than` }),
      lists: [
        list('planetkind', 'Planet', 'kind of planet', 'discovered {} planet', "didn't discover {} planet", ['Jelly = a jelly', 'Ocean = an ocean', 'Cheese = a cheese', 'Striped = a striped', 'Bouncy = a bouncy', 'Fluffy = a fluffy', 'Glass = a glass',
          'Snowy = a snowy', 'Spotty = a spotty', 'Jungle = a jungle']),
        list('namedafter', 'Named after', 'thing they named it after', 'named their planet after {}', "didn't name their planet after {}", ['Gran = their gran', 'Cat = their cat', 'Biscuit = a biscuit', 'Teacher = their teacher',
          'Goldfish = their goldfish', 'Sandwich = a sandwich', 'Street = their street', 'Best friend = their best friend', 'Song = a song', 'Grandad = their grandad']),
        list('planted', 'Planted', 'thing they planted', 'planted {}', "didn't plant {}", ['Flag = a flag', 'Tree = a tree', 'Signpost = a signpost', 'Windmill = a windmill', 'Scarecrow = a scarecrow', 'Sunflower = a sunflower', 'Postbox = a postbox',
          'Weather vane = a weather vane', 'Bird table = a bird table', 'Garden gnome = a garden gnome']),
      ] }));

    S.push(story({ id: 'robotsports', group: G4, title: 'The Robot Sports Day',
      intro: n => `${Cap(WORDS[n])} children at space cadet school entered their robots in the long jump at the robot sports day.`,
      anchor: count({ id: 'jumpmetres', name: 'Jumped', noun: 'length of jump', start: 2, step: 1, fmt: v => v + ' m', who: "measured {} metres for their robot's jump", neg: "didn't measure {} metres for their robot's jump",
        less: 'measured a shorter jump than', more: 'measured a longer jump than', by: d => `measured a jump ${WORDS[d]} metre${s_(d)} longer than` }),
      lists: [
        list('robotlegs', 'Robot has', 'thing the robot jumps on', 'gave their robot {}', "didn't give their robot {}", ['Wheels = wheels', 'Springs = springs', 'Stilts = stilts', 'Tracks = caterpillar tracks', 'Roller skates = roller skates',
          'Skis = skis', 'Flippers = flippers', 'Big boots = big boots', 'Tiny rockets = tiny rockets', 'Bendy legs = bendy legs']),
        list('robotpower', 'Powered by', 'power', 'powered their robot with {}', "didn't power their robot with {}", ['Clockwork = clockwork', 'Sunshine = sunshine', 'Steam = steam', 'Custard = custard', 'Elastic bands = elastic bands',
          'Lemonade = lemonade', 'Wind = wind', 'Pedals = pedals', 'Batteries = batteries', 'Hot air = hot air']),
        list('robotwore', 'Robot wore', 'thing the robot wore', 'dressed their robot in {}', "didn't dress their robot in {}", ['Number bib = a number bib', 'Cape = a cape', 'Bow tie = a bow tie', 'Sun hat = a sun hat', 'Sweatband = a sweatband',
          'Stripy shorts = stripy shorts', 'Scarf = a scarf', 'Goggles = goggles', 'Tracksuit = a tracksuit', 'Football socks = football socks']),
      ] }));

    // ---------- Superhero school (41-50) ----------
    const G5 = 'Superhero school';

    S.push(story({ id: 'capefitting', group: G5, title: 'The Cape Fitting',
      intro: n => `${Cap(WORDS[n])} children at superhero school each ordered the cloth for their first cape.`,
      anchor: count({ id: 'capecloth', name: 'Cape length', noun: 'length of cape', start: 60, step: 10, fmt: v => v + ' cm', who: 'ordered {} centimetres of cloth', neg: "didn't order {} centimetres of cloth",
        less: 'ordered less cloth than', more: 'ordered more cloth than', by: d => `ordered ${d} centimetres more cloth than` }),
      lists: [
        list('capecolour', 'Cape', 'colour of cape', 'wanted {} cape', "didn't want {} cape", ['Scarlet = a scarlet', 'Electric blue = an electric-blue', 'Emerald = an emerald', 'Gold = a gold', 'Purple = a purple', 'Silver = a silver',
          'Orange = an orange', 'Pink = a pink', 'Turquoise = a turquoise', 'Black = a black']),
        list('capeadded', 'Added', 'thing they added', 'added {}', "didn't add {}", ['Lightning bolt = a lightning bolt', 'Star = a star', 'Hood = a hood', 'Secret pocket = a secret pocket', 'Silver trim = a silver trim', 'High collar = a high collar',
          'Glowing lining = a glowing lining', 'Tassels = tassels', 'Name tag = a name tag', 'Initials = their initials']),
        list('capecaught', 'Caught in', 'thing the cape got caught in', 'caught their cape in {}', "didn't catch their cape in {}", ['Door = a door', 'Hedge = a hedge', 'Revolving door = a revolving door', 'Washing line = a washing line', 'Gate = a gate',
          'Drawer = a drawer', 'Deckchair = a deckchair', 'Bus door = a bus door', 'Rose bush = a rose bush', 'Umbrella = an umbrella']),
      ] }));

    S.push(story({ id: 'sidekickfair', group: G5, title: 'The Sidekick Fair',
      intro: n => `${Cap(WORDS[n])} children at superhero school went to the sidekick fair to choose a sidekick.`,
      anchor: count({ id: 'interviews', name: 'Interviewed', noun: 'number of sidekicks interviewed', start: 3, step: 1, fmt: v => String(v), who: 'interviewed {} sidekicks', neg: "didn't interview {} sidekicks",
        less: 'interviewed fewer sidekicks than', more: 'interviewed more sidekicks than', by: d => `interviewed ${WORDS[d]} more sidekick${s_(d)} than` }),
      lists: [
        list('sidekick', 'Chose', 'sidekick', 'chose {}', "didn't choose {}", ['Hamster = a hamster', 'Goose = a goose', 'Tortoise = a tortoise', 'Goldfish = a goldfish', 'Hedgehog = a hedgehog', 'Pigeon = a pigeon', 'Rabbit = a rabbit',
          'Snail = a snail', 'Duck = a duck', 'Guinea pig = a guinea pig']),
        list('sidekickjob', 'Help with', 'thing they needed help with', 'needed help with {}', "didn't need help with {}", ['Lookout = keeping lookout', 'Snacks = carrying snacks', 'Map reading = map reading', 'Cheering = cheering',
          'Cape holding = holding the cape', 'Plan = remembering the plan', 'Jars = opening jars', 'Keys = finding the keys', 'Jokes = telling jokes', 'Hideout = minding the hideout']),
        list('sidekickwears', 'Sidekick wears', 'thing the sidekick wears', 'gave their sidekick {}', "didn't give their sidekick {}", ['Tiny cape = a tiny cape', 'Goggles = goggles', 'Bow tie = a bow tie', 'Badge = a badge', 'Mask = a mask',
          'Helmet = a helmet', 'Scarf = a scarf', 'Whistle = a whistle', 'Tiny belt = a tiny belt', 'Tiny boots = tiny boots']),
      ] }));

    S.push(story({ id: 'hideouts', group: G5, title: 'The Secret Hideouts',
      intro: n => `${Cap(WORDS[n])} children at superhero school each built a secret hideout.`,
      anchor: count({ id: 'secretdoors', name: 'Secret doors', noun: 'number of secret doors', start: 2, step: 1, fmt: v => v + ' doors', who: 'fitted {} secret doors', neg: "didn't fit {} secret doors",
        less: 'fitted fewer secret doors than', more: 'fitted more secret doors than', by: d => `fitted ${WORDS[d]} more secret door${s_(d)} than` }),
      lists: [
        list('hideout', 'Hideout', 'place they built their hideout', 'built their hideout {}', "didn't build their hideout {}", ['Shed = under the shed', 'Bookcase = behind the bookcase', 'Treehouse = in the treehouse', 'Loft = in the loft',
          'Stairs = under the stairs', 'Cellar = in the cellar', 'Wardrobe = behind the wardrobe', 'Garage = in the garage', 'Hedge = under the hedge', 'Greenhouse = in the greenhouse']),
        list('wayin', 'Way in', 'way in', 'entered by {}', "didn't enter by {}", ['Slide = a slide', 'Rope ladder = a rope ladder', 'Trapdoor = a trapdoor', 'Tunnel = a tunnel', "Fireman's pole = a fireman's pole", 'Swing = a swing',
          'Revolving wall = a revolving wall', 'Laundry chute = a laundry chute', 'Cat flap = a cat flap', 'Secret lift = a secret lift']),
        list('snackstore', 'Snack store', 'snack', 'stocked up on {}', "didn't stock up on {}", ['Crumpets = crumpets', 'Apples = apples', 'Crackers = crackers', 'Flapjacks = flapjacks', 'Bananas = bananas', 'Cheese straws = cheese straws',
          'Raisins = raisins', 'Jam tarts = jam tarts', 'Popcorn = popcorn', 'Satsumas = satsumas']),
      ] }));

    S.push(story({ id: 'rescuedrill', group: G5, title: 'The Rescue Drill',
      intro: n => `${Cap(WORDS[n])} children at superhero school took the rescue drill, each with something stuck to bring back safely.`,
      anchor: count({ id: 'rescuesecs', name: 'Took', noun: 'time', start: 20, step: 10, fmt: v => v + ' secs', who: 'took {} seconds', neg: "didn't take {} seconds",
        less: 'took less time than', more: 'took longer than', by: d => `took ${d} seconds longer than` }),
      lists: [
        list('rescued', 'Rescued', 'thing they rescued', 'rescued {}', "didn't rescue {}", ['Kitten = a kitten', 'Kite = a kite', 'Football = a football', 'Balloon = a balloon', 'Teddy = a teddy', 'Hat = a hat', 'Frisbee = a frisbee',
          'Budgie = a budgie', 'Shuttlecock = a shuttlecock', 'Glove = a glove']),
        list('trouble', 'It was stuck', 'place it was stuck', 'spotted trouble {}', "didn't spot trouble {}", ['Tree = in a tree', 'Roof = on a roof', 'Bandstand = on a bandstand', 'Lamp post = up a lamp post', 'Bus shelter = on a bus shelter',
          'Hedge = in a hedge', 'Statue = on a statue', 'Garden wall = on a garden wall', 'Flagpole = up a flagpole', 'Shed = on a shed']),
        list('rescueused', 'Used', 'thing they used', 'used {}', "didn't use {}", ['Ladder = a ladder', 'Net = a net', 'Fishing rod = a fishing rod', 'Trampoline = a trampoline', 'Rope = a rope', 'Broom = a broom', 'Stilts = a pair of stilts',
          'Blanket = a blanket', 'Bucket = a bucket', 'Umbrella = an umbrella']),
      ] }));

    S.push(story({ id: 'powertest', group: G5, title: 'The Power Test',
      intro: n => `${Cap(WORDS[n])} children at superhero school showed their superpower to the examiners.`,
      anchor: count({ id: 'powermarks', name: 'Marks', noun: 'number of marks', start: 5, step: 1, fmt: v => v + ' marks', who: 'got {} marks', neg: "didn't get {} marks",
        less: 'got fewer marks than', more: 'got more marks than', by: d => `got ${WORDS[d]} more mark${s_(d)} than` }),
      lists: [
        list('power', 'Power', 'power', 'showed off {}', "didn't show off {}", ['Super hearing = super hearing', 'Stretching = stretching', 'Bouncing = bouncing', 'Invisibility = turning invisible', 'Super speed = super speed', 'Hovering = hovering',
          'Glowing = glowing', 'Shrinking = shrinking', 'Super memory = super memory', 'Making snow = making snow']),
        list('powerstart', 'Starts with', 'way their power starts', 'started with {}', "didn't start with {}", ['Hiccup = a hiccup', 'Hop = a hop', 'Hum = a hum', 'Sneeze = a sneeze', 'Two claps = two claps', 'Count of three = a count of three',
          'Whistle = a whistle', 'Spin = a spin', 'Wink = a wink', 'Deep breath = a deep breath']),
        list('powerfound', 'Discovered', 'place they discovered their power', 'discovered their power {}', "didn't discover their power {}", ['Bath = in the bath', 'Breakfast = at breakfast', 'Bus = on the bus', 'Assembly = in assembly',
          'Park = in the park', 'Swimming pool = at the swimming pool', 'Lunch queue = in the lunch queue', 'Stairs = on the stairs', 'Bedtime = at bedtime', 'Dentist = at the dentist']),
      ] }));

    S.push(story({ id: 'maskworkshop', group: G5, title: 'The Mask Workshop',
      intro: n => `${Cap(WORDS[n])} children at superhero school each made a mask to keep their identity secret.`,
      anchor: count({ id: 'sequins', name: 'Sequins', noun: 'number of sequins', start: 10, step: 10, fmt: v => v + ' sequins', who: 'used {} sequins', neg: "didn't use {} sequins",
        less: 'used fewer sequins than', more: 'used more sequins than', by: d => `used ${d} more sequins than` }),
      lists: [
        list('maskshape', 'Mask', 'kind of mask', 'made {} mask', "didn't make {} mask", ['Owl = an owl', 'Cat = a cat', 'Star = a star', 'Lightning = a lightning', 'Fox = a fox', 'Butterfly = a butterfly', 'Wolf = a wolf', 'Moon = a moon',
          'Bat = a bat', 'Dragon = a dragon']),
        list('maskcolour', 'Mask caused', 'trouble with the mask', 'blamed masks for {}', 'didn\'t blame masks for {}', ['Sneezes', 'Giggles', 'Hiccups', 'Itchy ears', 'Squeaky voices',
          'Bumped knees', 'Steamy glasses', 'Messy hair', 'Wobbly walking', 'Robot voices']),
        list('maskfastened', 'Fastened with', 'fastening', 'fastened their mask with {}', "didn't fasten their mask with {}", ['Elastic = elastic', 'Ribbon = ribbon', 'Headband = a headband', 'Sticky tape = sticky tape', 'Shoelace = a shoelace',
          'String = string', 'Wool = wool', 'Hair clips = hair clips', 'Scarf = a scarf', 'Rubber band = a rubber band']),
      ] }));

    S.push(story({ id: 'herovehicles', group: G5, title: 'The Hero Vehicles',
      intro: n => `${Cap(WORDS[n])} children at superhero school took their hero vehicles out for a test run.`,
      anchor: count({ id: 'miles', name: 'Travelled', noun: 'distance', start: 10, step: 10, fmt: v => v + ' miles', who: 'travelled {} miles', neg: "didn't travel {} miles",
        less: 'travelled less far than', more: 'travelled further than', by: d => `travelled ${d} miles further than` }),
      lists: [
        list('vehicle', 'Vehicle', 'vehicle', 'rode {}', "didn't ride {}", ['Rocket scooter = a rocket scooter', 'Flying go-kart = a flying go-kart', 'Jet sledge = a jet sledge', 'Hover board = a hover board', 'Turbo tricycle = a turbo tricycle',
          'Winged bicycle = a winged bicycle', 'Super skateboard = a super skateboard', 'Flying bathtub = a flying bathtub', 'Jet wheelbarrow = a jet wheelbarrow', 'Balloon bike = a balloon bike']),
        list('vehiclepaint', 'Painted', 'thing painted on the side', 'painted {} on the side', "didn't paint {} on the side", ['Flames = flames', 'Lightning = lightning', 'Stars = stars', 'Stripes = stripes', 'Spots = spots', 'Zigzags = zigzags',
          'Comet = a comet', 'Rainbow = a rainbow', 'Wings = wings', 'Initials = their initials']),
        list('horn', 'Horn', 'sound of the horn', 'honked like {}', "didn't honk like {}", ['Duck = a duck', 'Trumpet = a trumpet', 'Kazoo = a kazoo', 'Bicycle bell = a bicycle bell', 'Goose = a goose', 'Foghorn = a foghorn', 'Donkey = a donkey',
          'Squeaky toy = a squeaky toy', 'Whistle = a whistle', 'Cuckoo clock = a cuckoo clock']),
      ] }));

    S.push(story({ id: 'flyinglesson', group: G5, title: 'The Flying Lesson',
      intro: n => `${Cap(WORDS[n])} children at superhero school had their first flying lesson on the school field.`,
      anchor: count({ id: 'flewmetres', name: 'Flew', noun: 'distance', start: 5, step: 5, fmt: v => v + ' m', who: 'flew {} metres', neg: "didn't fly {} metres",
        less: 'flew less far than', more: 'flew further than', by: d => `flew ${d} metres further than` }),
      lists: [
        list('tookoff', 'Took off from', 'thing they took off from', 'took off from {}', "didn't take off from {}", ['Trampoline = a trampoline', 'Springboard = a springboard', 'Gym mat = a gym mat', 'Hay bale = a hay bale',
          'Climbing frame = a climbing frame', 'Park bench = a park bench', 'Garden wall = a garden wall', 'Tree stump = a tree stump', 'Picnic table = a picnic table', 'Wheelbarrow = a wheelbarrow']),
        list('pose', 'Pose', 'thing they copied', 'copied {}', "didn't copy {}", ['Starfish = a starfish', 'Swallow = a swallow', 'Rocket = a rocket', 'Paper plane = a paper plane', 'Frog = a frog', 'Swimmer = a swimmer', 'Arrow = an arrow',
          'Bat = a bat', 'Kite = a kite', 'Sycamore seed = a sycamore seed']),
        list('goggles', 'Goggles', 'kind of goggles', 'wore {} goggles', "didn't wear {} goggles", ['Round = round', 'Star-shaped = star-shaped', 'Mirrored = mirrored', 'Orange = orange', 'Stripy = stripy', 'Heart-shaped = heart-shaped',
          'Giant = giant', 'Green = green', 'Swimming = swimming', 'Sparkly = sparkly']),
      ] }));

    S.push(story({ id: 'gooddeeds', group: G5, title: 'The Good Deed Count',
      intro: n => `${Cap(WORDS[n])} children at superhero school spent Saturday doing good deeds around the town.`,
      anchor: count({ id: 'deeds', name: 'Good deeds', noun: 'number of good deeds', start: 3, step: 1, fmt: v => v + ' deeds', who: 'did {} good deeds', neg: "didn't do {} good deeds",
        less: 'did fewer good deeds than', more: 'did more good deeds than', by: d => `did ${WORDS[d]} more good deed${s_(d)} than` }),
      lists: [
        list('bestdeed', 'Proudest of', 'deed they were proudest of', 'felt proudest of {}', "didn't feel proudest of {}", ['Lost glove = finding a lost glove', 'Shopping = carrying the shopping', 'Fence = mending a fence', 'Kite = untangling a kite',
          'Plants = watering the plants', 'Leaves = sweeping leaves', 'Dog walk = walking a dog', 'Ball = returning a ball', 'Ladder = holding a ladder', 'Tyre = pumping up a tyre']),
        list('helped', 'Helped', 'one they helped', 'helped {}', "didn't help {}", ['Postman = a postman', 'Baker = a baker', 'Gardener = a gardener', 'Lollipop lady = a lollipop lady', 'Bus driver = a bus driver', 'Window cleaner = a window cleaner',
          'Librarian = a librarian', 'Milkman = a milkman', 'Vet = a vet', 'Farmer = a farmer']),
        list('thankyou', 'Thank-you', 'thank-you', 'got {} as a thank-you', "didn't get {} as a thank-you", ['Biscuit = a biscuit', 'Card = a card', 'Flower = a flower', 'Handshake = a handshake', 'Apple = an apple', 'Sticker = a sticker',
          'Badge = a badge', 'Balloon = a balloon', 'Bun = a bun', 'Pencil = a pencil']),
      ] }));

    S.push(story({ id: 'nightpatrol', group: G5, title: 'The Night Patrol',
      intro: n => `${Cap(WORDS[n])} children at superhero school went on their first night patrol, keeping an eye on the sleeping streets.`,
      anchor: count({ id: 'streets', name: 'Streets', noun: 'number of streets', start: 3, step: 1, fmt: v => v + ' streets', who: 'patrolled {} streets', neg: "didn't patrol {} streets",
        less: 'patrolled fewer streets than', more: 'patrolled more streets than', by: d => `patrolled ${WORDS[d]} more street${s_(d)} than` }),
      lists: [
        list('patrolcarried', 'Carried', 'thing they carried', 'carried {}', "didn't carry {}", ['Torch = a torch', 'Whistle = a whistle', 'Notebook = a notebook', 'Flask = a flask', 'Map = a map', 'Blanket = a blanket',
          'Walkie-talkie = a walkie-talkie', 'Lantern = a lantern', 'Binoculars = binoculars', 'Bicycle bell = a bicycle bell']),
        list('patrolspotted', 'Spotted', 'thing they spotted', 'spotted {}', "didn't spot {}", ['Hedgehog = a hedgehog', 'Fox = a fox', 'Owl = an owl', 'Milk float = a milk float', 'Bat = a bat', 'Moth = a moth', 'Cat = a cat',
          'Shooting star = a shooting star', 'Badger = a badger', 'Street sweeper = a street sweeper']),
        list('homefor', 'Home for', 'thing they got home for', 'got home for {}', "didn't get home for {}", ['Cocoa = cocoa', 'Bath = a bath', 'Story = a story', 'Toast = toast', 'Supper = supper', 'Bed = bed', 'Hot milk = hot milk',
          'Biscuit = a biscuit', 'Crumpets = crumpets', 'Lullaby = a lullaby']),
      ] }));

    return S;
  }
  // Case-number codes for these stories. FIXED FOREVER once published, like the ones in themes.js, pack2.js and pack3.js: never change or reuse one.
  const CODES = {"treasuremap": "TM", "swabbing": "DK", "parrotshow": "PY", "bottlemessage": "MB", "shipsbiscuits": "BK", "crowsnest": "NE", "plankdiving": "DV", "desertisland": "DI", "pirateflag": "PF", "seamonster": "MS", "dragoneggs": "DE", "jousting": "JP", "banquet": "RB", "drawbridge": "WD", "armour": "AF", "dragonriding": "DR", "castlekitchen": "KI", "lostcrown": "LO", "jesters": "JA", "castleghost": "GH", "potionlesson": "PB", "broomsticks": "BM", "wandshop": "WN", "familiars": "LF", "spelltest": "SF", "flyingcarpets": "FC", "shrinkingspell": "KS", "magicgarden": "ME", "enchantedlibrary": "EL", "hatfitting": "HF", "robotworkshop": "RK", "moonbuggy": "MY", "alienpenpals": "AP", "spacecanteen": "CZ", "spacewalk": "WK", "packingformars": "PK", "alienpets": "AL", "zerogravity": "ZG", "newplanet": "NP", "robotsports": "RO", "capefitting": "CJ", "sidekickfair": "FA", "hideouts": "HD", "rescuedrill": "RL", "powertest": "PG", "maskworkshop": "MW", "herovehicles": "HV", "flyinglesson": "FL", "gooddeeds": "GD", "nightpatrol": "NT"};
  const api = { build, CODES };
  if (typeof module !== 'undefined' && module.exports) module.exports = api; else { root.LPPack4 = api; if (root.LPThemes && root.LPThemes.addPack) root.LPThemes.addPack(build(root.LPThemes.NAMES), CODES); }
}
LPPack4Factory(typeof self !== 'undefined' ? self : this);
