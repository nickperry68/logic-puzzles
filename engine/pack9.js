/* Children's pack 9 (begun 13 Dec 2026): North Africa and the Middle East - Morocco and Tunisia, Egypt, Turkey,
 * Jordan and Arabia, on the move.
 * Same shape as engine/pack8.js.  Outlines (signed off): project doc claude/children-pack-9-outlines.md.
 * In each group five stories have children in them (visitors, with the usual names) and five are about the place: invented oases,
 * courtyard houses and so on, or grown-ups at work. Nothing real is measured or put in order; no clue may ever depend on knowing a fact.
 * Nothing political: settings are Morocco, Tunisia, Egypt, Turkey, Jordan, Oman and the UAE only. No Berber, Bedouin or Tuareg life.
 * No mosques, Ramadan or Eid. Ancient Egypt only as a modern visit, no mummies. No performing animals. No brands.
 * A story about things brings its own invented names (ownNames). Those stories give every list and the ordering a subj so a clue
 * never says "the oasis who".
 * An item is 'Grid name = how it reads in a clue' (left out: the grid name in lower case).
 * Wording: in one story the ordering and every list start with a different verb; no list sentence has "the", "it" or "them" before
 * the item; in an ordering sentence the number comes straight after a one-word verb. No n-tilde, no accents.
 * Improved 15 Dec 2026 (claude/childrens-stories-checkup.md): weak lists replaced, a few orderings changed. List ids, titles and codes are unchanged,
 * so an old case number opens the same answer pattern in new words.
 */
// a named function, like the engine and themes, so index.html can hand the same code to its background worker
function LPPack9Factory(root) {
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
    const story = o => Object.assign({ k: 4, italics: true, pack: 'Children 9', entity: 'child', entities: 'children', copula: 'was' }, o, { cats: [people(o.personName || 'Child', o.names, o.ownNames)].concat(o.lists) });
    const S = [];

    // ---------- Morocco and Tunisia (1-10) ----------
    const G1 = 'Morocco and Tunisia';

    S.push(story({ id: 'marketmaze', group: G1, title: 'The Market Maze',
      intro: n => `${Cap(WORDS[n])} children explored the winding market lanes of Marrakech, where every corner holds another little stall.`,
      anchor: count({ id: 'stalls', name: 'Stalls', noun: 'number of stalls', start: 4, step: 2, fmt: v => v + ' stalls', who: 'counted {} stalls', neg: "didn't count {} stalls",
        less: 'counted fewer stalls than', more: 'counted more stalls than', by: d => `counted ${d} more stalls than` }),
      lists: [
        list('mmbought', 'Bought', 'thing they bought', 'bought {}', "didn't buy {}", ['Lantern = a lantern', 'Slippers = a pair of slippers', 'Scarf = a scarf', 'Painted bowl = a painted bowl', 'Leather bag = a leather bag',
          'Mirror = a mirror', 'Tea glasses = some tea glasses', 'Basket = a basket', 'Cushion cover = a cushion cover', 'Wooden box = a wooden box']),
        list('mmsnack', 'Snack', 'snack', 'snacked on {}', "didn't snack on {}", ['Dates = dates', 'Pancake = a pancake', 'Almond biscuit = an almond biscuit', 'Sesame sweet = a sesame sweet', 'Fig = a fig',
          'Doughnut = a doughnut', 'Honey cake = honey cake', 'Pastry = a pastry', 'Walnuts = walnuts', 'Apricots = apricots']),
        list('mmwatched', 'Watched', 'thing they watched', 'watched {}', "didn't watch {}", ['Juggler = a juggler', 'Musician = a musician', 'Donkey cart = a donkey cart', 'Storyteller = a storyteller', 'Acrobats = acrobats',
          'Drummers = drummers', 'Painter = a painter at work', 'Tea pouring = someone pouring tea from high up', 'Puppet show = a puppet show', 'Stilt walker = a stilt walker']),
      ] }));

    S.push(story({ id: 'desertcamp', group: G1, title: 'The Desert Camp',
      intro: n => `${Cap(WORDS[n])} children spent a night at a camp among the giant sand dunes of the Sahara in Morocco.`,
      anchor: count({ id: 'dunes', name: 'Dunes', noun: 'number of dunes', start: 2, step: 1, fmt: v => v + ' dunes', who: 'climbed {} dunes', neg: "didn't climb {} dunes",
        less: 'climbed fewer dunes than', more: 'climbed more dunes than', by: d => `climbed ${WORDS[d]} more dune${s_(d)} than` }),
      lists: [
        list('dctent', 'Shook from a boot', 'surprise in a boot', 'shook {} out of a boot', 'didn\'t shake {} out of a boot', ['Date stone = a date stone', 'Teaspoon = a teaspoon', 'Sock = a sock', 'Pile of sand = a pile of sand', 'Toffee = a toffee',
          'Pebble = a pebble', 'Lost key = a lost key', 'Mint leaf = a mint leaf', 'Button = a button', 'Lizard = a lizard']),
        list('dcsaw', 'Saw at night', 'night sight', 'saw {}', "didn't see {}", ['Shooting star = a shooting star', 'Moon = the moon', 'Fennec fox = a fennec fox', 'Beetle = a beetle', 'Owl = an owl',
          'Bat = a bat', 'Jerboa = a jumping jerboa', 'Planet = a bright planet', 'Gecko = a gecko', 'Satellite = a satellite']),
        list('dcsupper', 'Supper', 'supper', 'ate {} for supper', "didn't eat {} for supper", ['Couscous = couscous', 'Flatbread = flatbread', 'Soup = soup', 'Stew = stew', 'Chicken = chicken',
          'Rice = rice', 'Lentils = lentils', 'Omelette = an omelette', 'Kebab = a kebab', 'Salad = a salad']),
      ] }));

    S.push(story({ id: 'bluetown', group: G1, title: 'The Blue Town',
      intro: n => `${Cap(WORDS[n])} children wandered the steep lanes of Chefchaouen, a mountain town in Morocco where nearly everything is painted blue.`,
      anchor: count({ id: 'doors', name: 'Doors', noun: 'number of doors', start: 3, step: 1, fmt: v => v + ' doors', who: 'photographed {} doors', neg: "didn't photograph {} doors",
        less: 'photographed fewer doors than', more: 'photographed more doors than', by: d => `photographed ${WORDS[d]} more door${s_(d)} than` }),
      lists: [
        list('btshade', 'Favourite blue', 'favourite blue', 'liked {} best', "didn't like {} best", ['Sky blue = sky blue', 'Navy = navy', 'Turquoise = turquoise', 'Lilac = lilac', 'Indigo = indigo',
          'Pale blue = pale blue', 'Teal = teal', 'Cobalt = cobalt', 'Powder blue = powder blue', 'Royal blue = royal blue']),
        list('btbought', 'Bought', 'thing they bought', 'bought {}', "didn't buy {}", ['Woven bag = a woven bag', 'Soap = soap', 'Bowl = a painted bowl', 'Bookmark = a bookmark', 'Blanket = a blanket',
          'Woolly hat = a woolly hat', 'Postcard = a postcard', 'Keyring = a keyring', 'Notebook = a notebook', 'Bracelet = a bracelet']),
        list('btsnack', 'Snack', 'snack', 'nibbled {}', "didn't nibble {}", ['Doughnut = a doughnut', 'Fig = a fig', 'Bread and honey = bread and honey', 'Orange = an orange', 'Pancake = a pancake',
          'Biscuit = a biscuit', 'Olives = olives', "Goat's cheese = goat's cheese", 'Apple = an apple', 'Almonds = almonds']),
      ] }));

    S.push(story({ id: 'sandboarding', group: G1, title: 'The Sandboarding Lesson',
      intro: n => `${Cap(WORDS[n])} children learned to slide down the sand dunes of Morocco on boards, just like snowboarding but warmer.`,
      anchor: count({ id: 'runs', name: 'Runs', noun: 'number of runs', start: 2, step: 1, fmt: v => v + ' runs', who: 'made {} runs', neg: "didn't make {} runs",
        less: 'made fewer runs than', more: 'made more runs than', by: d => `made ${WORDS[d]} more run${s_(d)} than` }),
      lists: [
        list('sbboard', 'Shook sand from', 'place with sand in', 'shook sand out of {}', 'didn\'t shake sand out of {}', ['Ear = an ear', 'Sandwich = a sandwich', 'Pocket = a pocket', 'Sock = a sock', 'Rucksack = a rucksack',
          'Purse = a purse', 'Sleeve = a sleeve', 'Lunch box = a lunch box', 'Comic = a comic', 'Trainer = a trainer']),
        list('sbwore', 'Bumped into', 'soft crash', 'bumped into {}', 'didn\'t bump into {}', ['Sleepy camel = a sleepy camel', 'Palm tree = a palm tree', 'Big brother = a big brother', 'Tent = a tent', 'Teacher = a teacher',
          'Bush = a bush', 'Picnic rug = a picnic rug', 'Goat = a goat', 'Water jar = a water jar', 'Signpost = a signpost']),
        list('sbdrank', 'Slid like', 'way of sliding', 'slid down like {}', 'didn\'t slide down like {}', ['Penguin = a penguin', 'Dropped tray = a dropped tray', 'Sack of rice = a sack of rice', 'Racing snail = a racing snail', 'Runaway wheel = a runaway wheel',
          'Log = a log', 'Startled cat = a startled cat', 'Falling pancake = a falling pancake', 'Racing car = a racing car', 'Slippery fish = a slippery fish']),
      ] }));

    S.push(story({ id: 'islandbeach', group: G1, title: 'The Island Beach',
      intro: n => `${Cap(WORDS[n])} children spent a sunny week on the sandy beaches of Djerba, an island off the coast of Tunisia.`,
      anchor: count({ id: 'sandcastles', name: 'Sandcastles', noun: 'number of sandcastles', start: 2, step: 1, fmt: v => v + ' sandcastles', who: 'built {} sandcastles', neg: "didn't build {} sandcastles",
        less: 'built fewer sandcastles than', more: 'built more sandcastles than', by: d => `built ${WORDS[d]} more sandcastle${s_(d)} than` }),
      lists: [
        list('ibbucket', 'Castle guard', 'castle guard', 'guarded castles with {}', 'didn\'t guard castles with {}', ['Plastic dragon = a plastic dragon', 'Deep moat = a deep moat', 'Big brother = a big brother', 'Toy knight = a toy knight', 'Paper flag = a paper flag',
          'Little scarecrow = a little scarecrow', 'Loud roar = a loud roar', 'Wall of sand = a wall of sand', 'Rubber duck = a rubber duck', 'Sign = a sign']),
        list('ibfound', 'Found', 'thing they found', 'found {}', "didn't find {}", ['Shell = a shell', 'Crab = a crab', 'Sea glass = sea glass', 'Feather = a feather', 'Starfish = a starfish',
          'Pebble = a pebble', 'Seaweed = seaweed', 'Driftwood = driftwood', 'Cuttlefish bone = a cuttlefish bone', 'Fishing float = a fishing float']),
        list('iblolly', 'Ice lolly', 'ice lolly', 'licked {} ice lolly', "didn't lick {} ice lolly", ['Orange = an orange', 'Lemon = a lemon', 'Strawberry = a strawberry', 'Melon = a melon', 'Cherry = a cherry',
          'Mango = a mango', 'Apple = an apple', 'Pineapple = a pineapple', 'Raspberry = a raspberry', 'Peach = a peach'], 'the child with {} ice lolly'),
      ] }));

    S.push(story({ id: 'oases', group: G1, title: 'The Oases', personName: 'Oasis', entity: 'oasis', entities: 'oases', copula: 'is', ownNames: true,
      names: ['Amber Well', 'Breeze Pool', 'Copper Spring', 'Dove Spring', 'Echo Well', 'Falcon Pool', 'Gazelle Spring', 'Hidden Well', 'Moon Pool', 'Silver Spring'],
      intro: n => `${Cap(WORDS[n])} green oases dot the desert of southern Tunisia, each with water, shade and a grove of palm trees.`,
      anchor: count({ id: 'palms', name: 'Palm trees', noun: 'number of palm trees', start: 20, step: 10, fmt: v => v + ' palms', who: 'boasts {} palm trees', neg: "doesn't boast {} palm trees",
        less: 'has fewer palm trees than', more: 'has more palm trees than', by: d => `has ${d} more palm trees than`, subj: 'the oasis with {} palm trees' }),
      lists: [
        list('oawater', 'Water from', 'where its water comes from', 'draws water from {}', "doesn't draw water from {}", ['Spring = a spring', 'Well = a well', 'Pool = a pool', 'Stream = a stream', 'Underground river = an underground river',
          'Lake = a little lake', 'Channel = an old channel', 'Stone tank = a stone tank', 'Fountain = a fountain', 'Waterhole = a waterhole'], 'the oasis that draws water from {}'),
        list('oagrows', 'Grows', 'what it grows', 'grows {}', "doesn't grow {}", ['Dates = dates', 'Figs = figs', 'Pomegranates = pomegranates', 'Oranges = oranges', 'Lemons = lemons',
          'Olives = olives', 'Grapes = grapes', 'Apricots = apricots', 'Tomatoes = tomatoes', 'Mint = mint'], 'the oasis that grows {}'),
        list('oavisited', 'Visited by', 'visitors', 'is visited by {}', "isn't visited by {}", ['Birds = flocks of birds', 'Frogs = frogs', 'Goats = goats', 'Travellers = travellers', 'Camels = camels',
          'Butterflies = butterflies', 'Dragonflies = dragonflies', 'Foxes = foxes', 'Painters = painters', 'Cyclists = cyclists'], 'the oasis visited by {}'),
      ] }));

    S.push(story({ id: 'courtyardhouses', group: G1, title: 'The Courtyard Houses', personName: 'House', entity: 'house', entities: 'houses', copula: 'is', ownNames: true,
      names: ['Almond House', 'Cedar Court', 'Dove House', 'Ivory Court', 'Jasmine House', 'Lantern Court', 'Mint House', 'Pearl Court', 'Rose House', 'Saffron Court'],
      intro: n => `${Cap(WORDS[n])} old houses in a Moroccan city hide a secret behind plain walls: a beautiful tiled courtyard, open to the sky.`,
      anchor: count({ id: 'rooms', name: 'Rooms', noun: 'number of rooms', start: 3, step: 1, fmt: v => v + ' rooms', who: 'offers {} rooms', neg: "doesn't offer {} rooms",
        less: 'has fewer rooms than', more: 'has more rooms than', by: d => `has ${WORDS[d]} more room${s_(d)} than`, subj: 'the house with {} rooms' }),
      lists: [
        list('chyard', 'Courtyard', 'what is in its courtyard', 'hides {} in its courtyard', "doesn't hide {} in its courtyard", ['Fountain = a fountain', 'Orange tree = an orange tree', 'Pool = a pool', 'Tortoise = a tortoise', 'Lemon tree = a lemon tree',
          'Birdcage = a birdcage', 'Palm tree = a palm tree', 'Bench = a stone bench', 'Tiled table = a tiled table', 'Banana plant = a banana plant'], 'the house with {} in its courtyard'),
        list('chtiles', 'Door knocker', 'door knocker', 'wears {} as a door knocker', 'doesn\'t wear {} as a door knocker', ['Brass hand = a brass hand', 'Silver fish = a silver fish', 'Lion = a lion', 'Moon = a moon', 'Big ring = a big ring',
          'Owl = an owl', 'Elephant = an elephant', 'Star = a star', 'Frog = a frog', 'Dolphin = a dolphin'], 'the house with {} as a door knocker'),
        list('chroof', 'Roof terrace', 'what is on its roof terrace', 'keeps {} on its roof terrace', "doesn't keep {} on its roof terrace", ['Hammocks = hammocks', 'Plants = pots of plants', 'Telescope = a telescope', 'Cushions = cushions', 'Sun loungers = sun loungers',
          'Fairy lights = fairy lights', 'Rug = a rug', 'Swing seat = a swing seat', 'Herb garden = a herb garden', 'Table tennis = a table tennis table'], 'the house with {} on its roof terrace'),
      ] }));

    S.push(story({ id: 'lanternmakers', group: G1, title: 'The Lantern Makers', personName: 'Maker', entity: 'lantern maker', entities: 'lantern makers',
      intro: n => `${Cap(WORDS[n])} lantern makers in Marrakech tapped tiny patterns into metal, so their lanterns throw stars of light across a room.`,
      anchor: count({ id: 'lanterns', name: 'Lanterns', noun: 'number of lanterns', start: 2, step: 1, fmt: v => v + ' lanterns', who: 'finished {} lanterns', neg: "didn't finish {} lanterns",
        less: 'finished fewer lanterns than', more: 'finished more lanterns than', by: d => `finished ${WORDS[d]} more lantern${s_(d)} than` }),
      lists: [
        list('lmmetal', 'Metal', 'metal', 'worked in {}', "didn't work in {}", ['Brass = brass', 'Copper = copper', 'Silver = silver', 'Tin = tin', 'Iron = iron',
          'Bronze = bronze', 'Steel = steel', 'Zinc = zinc', 'Gold leaf = gold leaf', 'Painted metal = painted metal'], 'the maker who worked in {}'),
        list('lmglass', 'Glass', 'colour of glass', 'fitted {} glass', "didn't fit {} glass", ['Red = red', 'Blue = blue', 'Green = green', 'Clear = clear', 'Purple = purple',
          'Orange = orange', 'Pink = pink', 'Yellow = yellow', 'Amber = amber', 'Frosted = frosted'], 'the maker who fitted {} glass'),
        list('lmpattern', 'Pattern', 'pattern', 'punched {} into the metal', "didn't punch {} into the metal", ['Stars = stars', 'Flowers = flowers', 'Diamonds = diamonds', 'Dots = dots', 'Moons = moons',
          'Swirls = swirls', 'Leaves = leaves', 'Hearts = hearts', 'Zigzags = zigzags', 'Circles = circles']),
      ] }));

    S.push(story({ id: 'slippermakers', group: G1, title: 'The Slipper Makers', personName: 'Maker', entity: 'slipper maker', entities: 'slipper makers',
      intro: n => `${Cap(WORDS[n])} slipper makers in Fez cut and stitched soft leather slippers in their tiny workshops.`,
      anchor: count({ id: 'pairs', name: 'Pairs', noun: 'number of pairs', start: 4, step: 2, fmt: v => v + ' pairs', who: 'made {} pairs', neg: "didn't make {} pairs",
        less: 'made fewer pairs than', more: 'made more pairs than', by: d => `made ${d} more pairs than` }),
      lists: [
        list('spcolour', 'Leather', 'colour of leather', 'dyed leather {}', "didn't dye leather {}", ['Yellow = yellow', 'Red = red', 'White = white', 'Blue = blue', 'Green = green',
          'Pink = pink', 'Black = black', 'Orange = orange', 'Purple = purple', 'Gold = gold'], 'the maker who dyed leather {}'),
        list('sptoe', 'Toe', 'toe', 'stitched slippers with {} toes', "didn't stitch slippers with {} toes", ['Pointed = pointed', 'Round = round', 'Embroidered = embroidered', 'Beaded = beaded', 'Square = square',
          'Turned-up = turned-up', 'Sequinned = sequinned', 'Plain = plain', 'Tasselled = tasselled', 'Open = open'], 'the maker who stitched {} toes'),
        list('spsold', 'Sold at', 'where they sold slippers', 'sold slippers at {}', "didn't sell slippers at {}", ['Stall = a stall', 'Shop = a shop', 'Hotel = a hotel', 'Market = the market', 'Station = a station',
          'Airport = an airport', 'Museum shop = a museum shop', 'Festival = a festival', 'Cafe = a cafe', 'Beach kiosk = a beach kiosk']),
      ] }));

    S.push(story({ id: 'breadovens', group: G1, title: 'The Bread Ovens', personName: 'Baker', entity: 'baker', entities: 'bakers',
      intro: n => `${Cap(WORDS[n])} bakers in an old Moroccan town baked bread for the whole neighbourhood in big wood-fired ovens.`,
      anchor: count({ id: 'loaves', name: 'Loaves', noun: 'number of loaves', start: 20, step: 10, fmt: v => v + ' loaves', who: 'baked {} loaves', neg: "didn't bake {} loaves",
        less: 'baked fewer loaves than', more: 'baked more loaves than', by: d => `baked ${d} more loaves than` }),
      lists: [
        list('bobread', 'Bread', 'bread', 'shaped {} loaves', "didn't shape {} loaves", ['Round = round', 'Flat = flat', 'Seeded = seeded', 'Olive = olive', 'Sesame = sesame',
          'Wholemeal = wholemeal', 'Aniseed = aniseed', 'Barley = barley', 'Plaited = plaited', 'Tiny = tiny'], 'the baker who shaped {} loaves'),
        list('botray', 'Stamped with', 'stamp on the bread', 'stamped bread with {}', 'didn\'t stamp bread with {}', ['Star = a star', 'Fish = a fish', 'Key = a key', 'Leaf = a leaf', 'Heart = a heart',
          'Moon = a moon', 'Bee = a bee', 'Crown = a crown', 'Bird = a bird', 'Flower = a flower']),
        list('bosent', 'Sent home by', 'how the bread went home', 'sent bread home by {}', "didn't send bread home by {}", ['Bike = bike', 'Cart = cart', 'Hand = hand', 'Scooter = scooter', 'Donkey = donkey',
          'Bus = bus', 'Trolley = trolley', 'Wheelbarrow = wheelbarrow', 'Van = van', 'Taxi = taxi']),
      ] }));

    // ---------- Egypt (11-20) ----------
    const G2 = 'Egypt';

    S.push(story({ id: 'pyramidvisit', group: G2, title: 'The Pyramids and the Sphinx',
      intro: n => `${Cap(WORDS[n])} children visited the great pyramids and the Sphinx on the edge of the desert near Cairo.`,
      anchor: count({ id: 'camels', name: 'Camels', noun: 'number of camels', start: 2, step: 1, fmt: v => v + ' camels', who: 'counted {} camels', neg: "didn't count {} camels",
        less: 'counted fewer camels than', more: 'counted more camels than', by: d => `counted ${WORDS[d]} more camel${s_(d)} than` }),
      lists: [
        list('pyliked', 'Liked best', 'favourite sight', 'liked {} best', "didn't like {} best", ['Big pyramid = the biggest pyramid', 'Sphinx = the Sphinx', 'Boat museum = the boat museum', 'Light show = the light show', 'Little pyramids = the little pyramids',
          'View = the view from the hill', 'Tunnel = the tunnel inside', 'Museum = the new museum', 'Statue = a giant statue', 'Desert = the desert all around']),
        list('pybought', 'Told the Sphinx', 'words to the Sphinx', 'whispered {} to the Sphinx', 'didn\'t whisper {} to the Sphinx', ['Hello puss = "hello puss"', 'Nice paws = "nice paws"', 'Are you cold = "are you cold"', 'Wake up = "wake up"', 'You\'re huge = "you\'re huge"',
          'Boo = "boo"', 'Who made you = "who made you"', 'Do you purr = "do you purr"', 'Good kitty = "good kitty"', 'Where\'s your nose = "where\'s your nose"']),
        list('pyhat', 'Camel nibbled', 'thing a camel nibbled', 'had {} nibbled by a camel', 'didn\'t have {} nibbled by a camel', ['Map = a map', 'Sleeve = a sleeve', 'Ticket = a ticket', 'Straw hat = a straw hat', 'Shoelace = a shoelace',
          'Sandwich = a sandwich', 'Guidebook = a guidebook', 'Scarf = a scarf', 'Rucksack = a rucksack', 'Plait = a plait']),
      ] }));

    S.push(story({ id: 'glassboat', group: G2, title: 'The Glass-bottomed Boat',
      intro: n => `${Cap(WORDS[n])} children took a boat with a glass floor out over the coral of the Red Sea and watched the fish below their feet.`,
      anchor: count({ id: 'fish', name: 'Fish', noun: 'number of fish', start: 4, step: 2, fmt: v => v + ' fish', who: 'spotted {} fish', neg: "didn't spot {} fish",
        less: 'spotted fewer fish than', more: 'spotted more fish than', by: d => `spotted ${d} more fish than` }),
      lists: [
        list('gbseat', 'Pressed', 'thing pressed on the glass', 'pressed {} against the glass', 'didn\'t press {} against the glass', ['Nose = a nose', 'Cheek = a cheek', 'Ear = an ear', 'Toy crab = a toy crab', 'Drawing = a drawing',
          'Chin = a chin', 'Forehead = a forehead', 'Teddy = a teddy', 'Comic = a comic', 'Camera = a camera']),
        list('gbsaw', 'Also saw', 'other sea creature', 'saw {}', "didn't see {}", ['Turtle = a turtle', 'Ray = a ray', 'Dolphin = a dolphin', 'Starfish = a starfish', 'Octopus = an octopus',
          'Eel = an eel', 'Clownfish = a clownfish', 'Sea urchin = a sea urchin', 'Jellyfish = a jellyfish', 'Seahorse = a seahorse']),
        list('gbsnack', 'Fish looked', 'how the fish looked', 'thought fish looked {}', 'didn\'t think fish looked {}', ['Surprised', 'Cross', 'Hungry', 'Bored', 'Sleepy',
          'Shy', 'Proud', 'Worried', 'Cheeky', 'Busy']),
      ] }));

    S.push(story({ id: 'feluccasail', group: G2, title: 'The Felucca Sail',
      intro: n => `${Cap(WORDS[n])} children spent a lazy afternoon sailing on the Nile in a felucca, a wooden boat with one tall white sail.`,
      anchor: count({ id: 'herons', name: 'Herons', noun: 'number of herons', start: 2, step: 1, fmt: v => v + ' herons', who: 'counted {} herons', neg: "didn't count {} herons",
        less: 'counted fewer herons than', more: 'counted more herons than', by: d => `counted ${WORDS[d]} more heron${s_(d)} than` }),
      lists: [
        list('fscushion', 'Trailed', 'thing trailed in the water', 'trailed {} in the water', 'didn\'t trail {} in the water', ['Finger = a finger', 'Toe = a toe', 'Hat ribbon = a hat ribbon', 'Toy boat = a toy boat', 'Scarf = a scarf',
          'Reed = a reed', 'Sleeve = a sleeve', 'Shoelace = a shoelace', 'Piece of string = a piece of string', 'Paper fish = a paper fish']),
        list('fsspotted', 'Spotted', 'thing they spotted', 'spotted {}', "didn't spot {}", ['Water buffalo = a water buffalo', 'Fisherman = a fisherman', 'Palm trees = palm trees', 'Donkey = a donkey', 'Kingfisher = a kingfisher',
          'Swimmers = swimmers', 'Ferry = a ferry', 'Sugar cane = a sugar cane field', 'Market = a market', 'Goat = a goat']),
        list('fsdrink', 'Snoozed under', 'thing to snooze under', 'snoozed under {}', 'didn\'t snooze under {}', ['Straw hat = a straw hat', 'Newspaper = a newspaper', 'Map = a map', 'Umbrella = an umbrella', 'Blanket = a blanket',
          'Towel = a towel', 'Comic = a comic', 'Spare sail = a spare sail', 'Tablecloth = a tablecloth', 'Coat = a coat']),
      ] }));

    S.push(story({ id: 'whitedesert', group: G2, title: 'The White Desert',
      intro: n => `${Cap(WORDS[n])} children camped in Egypt's White Desert, where the wind has carved chalk rocks into funny shapes.`,
      anchor: count({ id: 'rockshapes', name: 'Rock shapes', noun: 'number of rock shapes', start: 3, step: 1, fmt: v => v + ' shapes', who: 'found {} rock shapes', neg: "didn't find {} rock shapes",
        less: 'found fewer rock shapes than', more: 'found more rock shapes than', by: d => `found ${WORDS[d]} more rock shape${s_(d)} than` }),
      lists: [
        list('wdnamed', 'Named a rock', 'what they named a rock after', 'named a rock after {}', "didn't name a rock after {}", ['Mushroom = a mushroom', 'Chicken = a chicken', 'Ice cream = an ice cream', 'Rabbit = a rabbit', 'Camel = a camel',
          'Owl = an owl', 'Whale = a whale', 'Rocket = a rocket', 'Teapot = a teapot', 'Snowman = a snowman']),
        list('wdslept', 'Slept', 'where they slept', 'slept {}', "didn't sleep {}", ['Tent = in a tent', 'Stars = under the stars', 'Jeep = in a jeep', 'Mat = on a mat', 'Hammock = in a hammock',
          'Sleeping bag = in a sleeping bag', 'Blanket = under a blanket', 'Cushions = on cushions', 'Camp bed = on a camp bed', 'Rug = on a rug']),
        list('wdsupper', 'Supper', 'supper', 'ate {} for supper', "didn't eat {} for supper", ['Rice = rice', 'Flatbread = flatbread', 'Soup = soup', 'Grilled chicken = grilled chicken', 'Lentils = lentils',
          'Vegetable stew = vegetable stew', 'Pasta = pasta', 'Omelette = an omelette', 'Potatoes = potatoes', 'Salad = a salad']),
      ] }));

    S.push(story({ id: 'falafelclass', group: G2, title: 'The Falafel Class',
      intro: n => `${Cap(WORDS[n])} children joined a cooking class in Cairo and learned to make falafel from crushed green beans and herbs.`,
      anchor: count({ id: 'falafels', name: 'Falafels', noun: 'number of falafels', start: 4, step: 2, fmt: v => v + ' falafels', who: 'made {} falafels', neg: "didn't make {} falafels",
        less: 'made fewer falafels than', more: 'made more falafels than', by: d => `made ${d} more falafels than` }),
      lists: [
        list('ffdip', 'Dip', 'dip', 'dipped falafel in {}', "didn't dip falafel in {}", ['Hummus = hummus', 'Tahini = tahini', 'Yoghurt = yoghurt', 'Tomato = tomato sauce', 'Garlic = garlic sauce',
          'Chilli = chilli sauce', 'Mint = mint sauce', 'Pepper dip = pepper dip', 'Beetroot = beetroot dip', 'Aubergine = aubergine dip']),
        list('ffapron', 'Rolled under', 'place a falafel rolled', 'rolled falafels under {}', 'didn\'t roll falafels under {}', ['Table = a table', 'Oven = an oven', 'Fridge = a fridge', 'Chair = a chair', 'Cook\'s foot = a cook\'s foot',
          'Cupboard = a cupboard', 'Rug = a rug', 'Bin = a bin', 'Trolley = a trolley', 'Door = a door']),
        list('fftookhome', 'Took home', 'thing they took home', 'took home {}', "didn't take home {}", ['Recipe card = a recipe card', 'Scoop = a scoop', 'Tea towel = a tea towel', 'Badge = a badge', "Chef's hat = a chef's hat",
          'Spice jar = a spice jar', 'Wooden spoon = a wooden spoon', 'Postcard = a postcard', 'Fridge magnet = a fridge magnet', 'Lunch box = a lunch box']),
      ] }));

    S.push(story({ id: 'coralreefs', group: G2, title: 'The Coral Reefs', personName: 'Reef', entity: 'reef', entities: 'reefs', copula: 'is', ownNames: true,
      names: ['Amber Reef', 'Cobalt Reef', 'Dune Reef', 'Emerald Reef', 'Feather Reef', 'Glimmer Reef', 'Lantern Reef', 'Mirror Reef', 'Pearl Reef', 'Starlight Reef'],
      intro: n => `${Cap(WORDS[n])} coral reefs lie in the warm, clear water of the Red Sea, each busy with fish of every colour.`,
      anchor: count({ id: 'reefdepth', name: 'Depth', noun: 'depth', start: 4, step: 2, fmt: v => v + ' m', who: 'lies {} metres down', neg: "doesn't lie {} metres down",
        less: 'is shallower than', more: 'is deeper than', by: d => `is ${d} metres deeper than`, subj: 'the reef that lies {} metres down' }),
      lists: [
        list('crcoral', 'Coral', 'colour of coral', 'glows with {} coral', "doesn't glow with {} coral", ['Pink = pink', 'Orange = orange', 'Purple = purple', 'Yellow = yellow', 'Blue = blue',
          'Green = green', 'Red = red', 'White = white', 'Lilac = lilac', 'Brown = brown'], 'the reef with {} coral'),
        list('crfamous', 'Famous for', 'what it is famous for', 'is famous for {}', "isn't famous for {}", ['Clownfish = clownfish', 'Turtles = turtles', 'Rays = rays', 'Seahorses = seahorses', 'Dolphins = dolphins',
          'Octopuses = octopuses', 'Parrotfish = parrotfish', 'Starfish = starfish', 'Pufferfish = pufferfish', 'Giant clams = giant clams'], 'the reef famous for {}'),
        list('crreach', 'Reached by', 'way there', 'can be reached by {}', "can't be reached by {}", ['Boat = boat', 'Jetty = a jetty', 'Long swim = a long swim', 'Kayak = kayak', 'Paddleboard = paddleboard',
          'Glass boat = glass-bottomed boat', 'Snorkel trip = a snorkel trip', 'Pier ladder = a pier ladder', 'Sandy path = a sandy path', 'Raft = raft'], 'the reef reached by {}'),
      ] }));

    S.push(story({ id: 'nileislands', group: G2, title: 'The Nile Islands', personName: 'Island', entity: 'island', entities: 'islands', copula: 'is', ownNames: true,
      names: ['Acacia Isle', 'Breeze Island', 'Crescent Isle', 'Dahlia Isle', 'Egret Island', 'Fern Isle', 'Jasmine Island', 'Lotus Isle', 'Pebble Island', 'Sunset Isle'],
      intro: n => `${Cap(WORDS[n])} green islands sit in the middle of the river Nile, shaded by palm trees and fringed with reeds.`,
      anchor: count({ id: 'islandpalms', name: 'Palm trees', noun: 'number of palm trees', start: 10, step: 5, fmt: v => v + ' palms', who: 'grows {} palm trees', neg: "doesn't grow {} palm trees",
        less: 'has fewer palm trees than', more: 'has more palm trees than', by: d => `has ${d} more palm trees than`, subj: 'the island with {} palm trees' }),
      lists: [
        list('niknown', 'Known for', 'what it is known for', 'is known for {}', "isn't known for {}", ['Bananas = bananas', 'Mangoes = mangoes', 'Birdwatching = birdwatching', 'Gardens = its gardens', 'Guavas = guavas',
          'Pottery = pottery', 'Football pitch = its football pitch', 'Camping = camping', 'Bakery = its bakery', 'Fishing = fishing'], 'the island known for {}'),
        list('nireach', 'Reached by', 'way there', 'can be reached by {}', "can't be reached by {}", ['Felucca = felucca', 'Ferry = ferry', 'Rowing boat = rowing boat', 'Bridge = a bridge', 'Motor boat = motor boat',
          'Kayak = kayak', 'Water taxi = water taxi', 'Raft = raft', 'Causeway = a causeway', 'Canoe = canoe'], 'the island reached by {}'),
        list('nihas', 'Has', 'what is on it', 'holds {}', "doesn't hold {}", ['Cafe = a cafe', 'Village = a village', 'Farm = a farm', 'School = a school', 'Guest house = a guest house',
          'Playground = a playground', 'Mill = a mill', 'Orchard = an orchard', 'Boatyard = a boatyard', 'Market = a market'], 'the island with {}'),
      ] }));

    S.push(story({ id: 'papyrusmakers', group: G2, title: 'The Papyrus Makers', personName: 'Maker', entity: 'papyrus maker', entities: 'papyrus makers',
      intro: n => `${Cap(WORDS[n])} papyrus makers pressed strips of river reed into paper, the way it was made long ago, then painted pictures on it.`,
      anchor: count({ id: 'sheets', name: 'Sheets', noun: 'number of sheets', start: 4, step: 2, fmt: v => v + ' sheets', who: 'made {} sheets', neg: "didn't make {} sheets",
        less: 'made fewer sheets than', more: 'made more sheets than', by: d => `made ${d} more sheets than` }),
      lists: [
        list('pppainted', 'Painted', 'picture', 'painted {}', "didn't paint {}", ['Boat = a boat', 'Cat = a cat', 'Lotus = a lotus flower', 'Bird = a bird', 'Sun = a sun',
          'Palm tree = a palm tree', 'River = a river', 'Camel = a camel', 'Name = a name', 'Pyramid = a pyramid']),
        list('pppaint', 'Signed with', 'secret mark', 'signed each one with {}', 'didn\'t sign each one with {}', ['Thumbprint = a thumbprint', 'Tiny beetle = a tiny beetle', 'Star = a star', 'Squiggle = a squiggle', 'Paw print = a paw print',
          'Smiley face = a smiley face', 'Leaf = a leaf', 'Feather = a feather', 'Fish = a fish', 'Spiral = a spiral']),
        list('ppsold', 'Sold to', 'buyer', 'sold sheets to {}', "didn't sell sheets to {}", ['Museum = a museum', 'Hotel = a hotel', 'School = a school', 'Shop = a shop', 'Gallery = a gallery',
          'Library = a library', 'Cruise boat = a cruise boat', 'Collector = a collector', 'Teacher = a teacher', 'Bookshop = a bookshop']),
      ] }));

    S.push(story({ id: 'beancooks', group: G2, title: 'The Breakfast Bean Cooks', personName: 'Cook', entity: 'cook', entities: 'cooks',
      intro: n => `${Cap(WORDS[n])} street cooks in Cairo served bowls of slow-cooked beans for breakfast from big pots on their carts.`,
      anchor: count({ id: 'beanpots', name: 'Pots', noun: 'number of pots', start: 2, step: 1, fmt: v => v + ' pots', who: 'cooked {} pots', neg: "didn't cook {} pots",
        less: 'cooked fewer pots than', more: 'cooked more pots than', by: d => `cooked ${WORDS[d]} more pot${s_(d)} than` }),
      lists: [
        list('bcserved', 'Served with', 'what they served with the beans', 'served beans with {}', "didn't serve beans with {}", ['Bread = bread', 'Eggs = eggs', 'Salad = salad', 'Pickles = pickles', 'Onions = onions',
          'Tomatoes = tomatoes', 'Cheese = cheese', 'Chilli = chilli', 'Lemon = lemon', 'Olive oil = olive oil']),
        list('bccart', 'Woke people with', 'wake-up noise', 'woke people with {}', 'didn\'t wake people with {}', ['Pan lid = a pan lid', 'Whistle = a whistle', 'Trumpet = a trumpet', 'Loud song = a loud song', 'Drum = a drum',
          'Cowbell = a cowbell', 'Rooster crow = a rooster crow', 'Big yawn = a big yawn', 'Bicycle horn = a bicycle horn', 'Megaphone = a megaphone']),
        list('bcfed', 'Customers', 'customers', 'fed {}', "didn't feed {}", ['Builders = builders', 'Students = students', 'Taxi drivers = taxi drivers', 'Families = families', 'Office workers = office workers',
          'Teachers = teachers', 'Nurses = nurses', 'Shopkeepers = shopkeepers', 'Footballers = footballers', 'Police officers = police officers']),
      ] }));

    S.push(story({ id: 'juicesellers', group: G2, title: 'The Juice Sellers', personName: 'Seller', entity: 'seller', entities: 'sellers',
      intro: n => `${Cap(WORDS[n])} juice sellers in Egypt squeezed fresh fruit all day for thirsty customers, with piles of fruit stacked on their stalls.`,
      anchor: count({ id: 'glasses', name: 'Glasses', noun: 'number of glasses', start: 20, step: 10, fmt: v => v + ' glasses', who: 'sold {} glasses', neg: "didn't sell {} glasses",
        less: 'sold fewer glasses than', more: 'sold more glasses than', by: d => `sold ${d} more glasses than` }),
      lists: [
        list('jsjuice', 'Juice', 'juice', 'squeezed {} juice', "didn't squeeze {} juice", ['Sugar cane = sugar cane', 'Mango = mango', 'Guava = guava', 'Orange = orange', 'Strawberry = strawberry',
          'Pomegranate = pomegranate', 'Lemon = lemon', 'Carrot = carrot', 'Watermelon = watermelon', 'Grapefruit = grapefruit'], 'the seller who squeezed {} juice'),
        list('jsstall', 'Guarded with', 'fruit guard', 'guarded fruit with {}', 'didn\'t guard fruit with {}', ['Sleepy dog = a sleepy dog', 'Parrot = a parrot', 'Scarecrow = a scarecrow', 'Hard stare = a hard stare', 'Loud sneeze = a loud sneeze',
          'Big net = a big net', 'Fierce goose = a fierce goose', 'Water pistol = a water pistol', 'Feather duster = a feather duster', 'Grumpy grandma = a grumpy grandma']),
        list('jsalso', 'Also sold', 'other things they sold', 'also sold {}', "didn't also sell {}", ['Bread rolls = bread rolls', 'Nuts = nuts', 'Biscuits = biscuits', 'Sweets = sweets', 'Crisps = crisps',
          'Ice lollies = ice lollies', 'Cakes = cakes', 'Popcorn = popcorn', 'Sandwiches = sandwiches', 'Water = bottled water']),
      ] }));

    // ---------- Turkey (21-30) ----------
    const G3 = 'Turkey';

    S.push(story({ id: 'sweetshop', group: G3, title: 'The Sweet Shop',
      intro: n => `${Cap(WORDS[n])} children visited an old sweet shop in Istanbul, piled high with soft, sugar-dusted Turkish delight.`,
      anchor: count({ id: 'sweets', name: 'Sweets', noun: 'number of sweets', start: 3, step: 1, fmt: v => v + ' sweets', who: 'tasted {} sweets', neg: "didn't taste {} sweets",
        less: 'tasted fewer sweets than', more: 'tasted more sweets than', by: d => `tasted ${WORDS[d]} more sweet${s_(d)} than` }),
      lists: [
        list('ssflavour', 'Favourite flavour', 'favourite flavour', 'liked {} flavour best', "didn't like {} flavour best", ['Rose = rose', 'Lemon = lemon', 'Pistachio = pistachio', 'Mint = mint', 'Orange = orange',
          'Pomegranate = pomegranate', 'Coconut = coconut', 'Hazelnut = hazelnut', 'Strawberry = strawberry', 'Honey = honey'], 'the child who liked {} flavour best'),
        list('ssbox', 'Sugar on', 'sugary place', 'got icing sugar on {}', 'didn\'t get icing sugar on {}', ['Nose = a nose', 'Eyebrow = an eyebrow', 'Cat = a cat', 'Shopkeeper = a shopkeeper', 'Sleeve = a sleeve',
          'Window = a window', 'Shoe = a shoe', 'Hat = a hat', 'Phone = a phone', 'Ear = an ear']),
        list('sstookhome', 'Took home', 'thing they took home', 'took home {}', "didn't take home {}", ['Postcard = a postcard', 'Little spoon = a little spoon', 'Recipe = a recipe', 'Paper bag = a paper bag', 'Fridge magnet = a fridge magnet',
          'Tea glass = a tea glass', 'Keyring = a keyring', 'Bookmark = a bookmark', 'Sticker = a sticker', 'Badge = a badge']),
      ] }));

    S.push(story({ id: 'whiteterraces', group: G3, title: 'The White Terraces',
      intro: n => `${Cap(WORDS[n])} children paddled barefoot on the snowy-white terraces of Pamukkale, where warm water fills a staircase of pools.`,
      anchor: count({ id: 'pools', name: 'Pools', noun: 'number of pools', start: 3, step: 1, fmt: v => v + ' pools', who: 'tried {} pools', neg: "didn't try {} pools",
        less: 'tried fewer pools than', more: 'tried more pools than', by: d => `tried ${WORDS[d]} more pool${s_(d)} than` }),
      lists: [
        list('wtswimsuit', 'Grabbed', 'thing grabbed', 'grabbed {} after a slip', 'didn\'t grab {} after a slip', ['Rail = a rail', 'Sister = a sister', 'Towel = a towel', 'Rope = a rope', 'Rucksack = a rucksack',
          'Tour guide = a tour guide', 'Grandad = a grandad', 'Rubber ring = a rubber ring', 'Friend = a friend', 'Handbag = a handbag']),
        list('wtsaw', 'Saw', 'thing they saw', 'saw {}', "didn't see {}", ['Butterfly = a butterfly', 'Paraglider = a paraglider', 'Lizard = a lizard', 'Rainbow = a rainbow', 'Swallow = a swallow',
          'Old ruins = old ruins', 'Cat = a cat', 'Balloon = a hot-air balloon', 'Dragonfly = a dragonfly', 'Tortoise = a tortoise']),
        list('wtsnack', 'Looked like', 'what the terraces looked like', 'said terraces looked like {}', 'didn\'t say terraces looked like {}', ['Wedding cakes', 'Clouds', 'Giant stairs', 'Spilt milk', 'Melting candles',
          'Bubble baths', 'Snowy hills', 'Stacks of plates', 'Whipped cream', 'Polar bears']),
      ] }));

    S.push(story({ id: 'cavehotel', group: G3, title: 'The Cave Hotel',
      intro: n => `${Cap(WORDS[n])} children stayed in a hotel carved into the soft rock of Cappadocia, full of curving tunnels and little rooms.`,
      anchor: count({ id: 'hiddenrooms', name: 'Hidden rooms', noun: 'number of hidden rooms', start: 2, step: 1, fmt: v => v + ' rooms', who: 'found {} hidden rooms', neg: "didn't find {} hidden rooms",
        less: 'found fewer hidden rooms than', more: 'found more hidden rooms than', by: d => `found ${WORDS[d]} more hidden room${s_(d)} than` }),
      lists: [
        list('chroom', 'Echoes of', 'echo', 'heard echoes of {}', 'didn\'t hear echoes of {}', ['Yawn = a yawn', 'Snore = a snore', 'Joke = a joke', 'Giggle = a giggle', 'Song = a song',
          'Sneeze = a sneeze', 'Burp = a burp', 'Footstep = a footstep', 'Secret = a secret', 'Bedtime story = a bedtime story']),
        list('chbed', 'Bed', 'bed', 'snuggled up {}', "didn't snuggle up {}", ['Bunk = in a bunk bed', 'Cushion bed = on a cushion bed', 'Hammock = in a hammock', 'Big bed = in a big bed', 'Sofa bed = on a sofa bed',
          'Camp bed = on a camp bed', 'Mattress = on a floor mattress', 'Nest = in a nest of blankets', 'Four-poster = in a four-poster bed', 'Window seat = on a window seat']),
        list('chbreakfast', 'Breakfast', 'breakfast', 'ate {} for breakfast', "didn't eat {} for breakfast", ['Eggs = eggs', 'Olives = olives', 'Cheese = cheese', 'Honey and bread = honey and bread', 'Tomatoes = tomatoes',
          'Pancakes = pancakes', 'Sesame ring = a sesame ring', 'Jam = jam', 'Yoghurt = yoghurt', 'Cucumber = cucumber']),
      ] }));

    S.push(story({ id: 'marbling', group: G3, title: 'The Marbling Class',
      intro: n => `${Cap(WORDS[n])} children learned paper marbling in Istanbul: dropping inks onto water, swirling them into patterns and lifting them off with paper.`,
      anchor: count({ id: 'prints', name: 'Prints', noun: 'number of prints', start: 2, step: 1, fmt: v => v + ' prints', who: 'made {} prints', neg: "didn't make {} prints",
        less: 'made fewer prints than', more: 'made more prints than', by: d => `made ${WORDS[d]} more print${s_(d)} than` }),
      lists: [
        list('mbink', 'Ink', 'colour of ink', 'used {} ink', "didn't use {} ink", ['Blue = blue', 'Red = red', 'Yellow = yellow', 'Green = green', 'Purple = purple',
          'Orange = orange', 'Pink = pink', 'Black = black', 'Gold = gold', 'Turquoise = turquoise'], 'the child who used {} ink'),
        list('mbpattern', 'Pattern', 'pattern', 'swirled {}', "didn't swirl {}", ['Tulip = a tulip', 'Wave = a wave', 'Spiral = a spiral', 'Feather = a feather', 'Peacock = a peacock',
          'Flower = a flower', 'Heart = a heart', 'Zigzag = a zigzag', 'Leaf = a leaf', 'Star = a star']),
        list('mbtookhome', 'Took home', 'thing they took home', 'took home {}', "didn't take home {}", ['Card = a card', 'Brush = a brush', 'Bookmark = a bookmark', 'Folder = a folder', 'Notebook = a notebook',
          'Tray = a tray', 'Comb = a comb', 'Apron = an apron', 'Sticker = a sticker', 'Envelope = an envelope']),
      ] }));

    S.push(story({ id: 'mosaiclamps', group: G3, title: 'The Mosaic Lamp Workshop',
      intro: n => `${Cap(WORDS[n])} children made their own mosaic lamps in Istanbul, gluing tiny glass beads onto glass globes.`,
      anchor: count({ id: 'beads', name: 'Beads', noun: 'number of beads', start: 20, step: 10, fmt: v => v + ' beads', who: 'glued {} beads', neg: "didn't glue {} beads",
        less: 'glued fewer beads than', more: 'glued more beads than', by: d => `glued ${d} more beads than` }),
      lists: [
        list('mlglass', 'Glass', 'colour of glass', 'picked {} glass', "didn't pick {} glass", ['Red = red', 'Blue = blue', 'Green = green', 'Purple = purple', 'Orange = orange',
          'Yellow = yellow', 'Pink = pink', 'Clear = clear', 'Turquoise = turquoise', 'Amber = amber'], 'the child who picked {} glass'),
        list('mlshape', 'Lamp shape', 'lamp shape', 'built {} lamp', "didn't build {} lamp", ['Round = a round', 'Tall = a tall', 'Star = a star-shaped', 'Egg = an egg-shaped', 'Hanging = a hanging',
          'Tiny = a tiny', 'Wide = a wide', 'Tulip = a tulip-shaped', 'Square = a square', 'Moon = a moon-shaped'], 'the child with {} lamp'),
        list('mlgave', 'Gave it to', 'who they gave the lamp to', 'gave the lamp to {}', "didn't give the lamp to {}", ['Grandma = their grandma', 'Teacher = their teacher', 'Brother = their brother', 'Friend = their best friend', 'Sister = their sister',
          'Grandad = their grandad', 'Neighbour = their neighbour', 'Mum = their mum', 'Dad = their dad', 'Cousin = their cousin']),
      ] }));

    S.push(story({ id: 'fairychimneys', group: G3, title: 'The Fairy Chimneys', personName: 'Rock', entity: 'rock', entities: 'rocks', copula: 'is', ownNames: true,
      names: ['Candle Rock', 'Dunce Cap', 'Elf Tower', "Giant's Thumb", 'Hooded Rock', 'Mushroom Rock', 'Old Hat', 'Pepperpot', 'Sugarloaf', 'Toadstool'],
      intro: n => `${Cap(WORDS[n])} tall rock towers called fairy chimneys rise from the valleys of Cappadocia, some with rooms carved inside long ago.`,
      anchor: count({ id: 'rockheight', name: 'Height', noun: 'height', start: 10, step: 5, fmt: v => v + ' m', who: 'towers {} metres high', neg: "doesn't tower {} metres high",
        less: 'is shorter than', more: 'is taller than', by: d => `is ${d} metres taller than`, subj: 'the rock that towers {} metres high' }),
      lists: [
        list('fchas', 'Carved into it', 'what is carved into it', 'has {} carved into it', "doesn't have {} carved into it", ['Door = a door', 'Window = a window', 'Pigeon loft = a pigeon loft', 'Staircase = a staircase', 'Balcony = a balcony',
          'Tunnel = a tunnel', 'Shelf = a shelf', 'Bench = a bench', 'Archway = an archway', 'Peephole = a peephole'], 'the rock with {} carved into it'),
        list('fcglow', 'At sunset', 'colour at sunset', 'glows {} at sunset', "doesn't glow {} at sunset", ['Cream = cream', 'Pink = pink', 'Orange = orange', 'Grey = grey', 'Gold = gold',
          'Red = red', 'White = white', 'Peach = peach', 'Lilac = lilac', 'Brown = brown'], 'the rock that glows {} at sunset'),
        list('fcnear', 'Stands near', 'what it stands near', 'stands near {}', "doesn't stand near {}", ['Vineyard = a vineyard', 'Valley = a valley', 'Village = a village', 'Road = a road', 'Orchard = an apricot orchard',
          'Pumpkin field = a pumpkin field', 'Cafe = a cafe', 'Campsite = a campsite', 'Stream = a stream', 'Horse farm = a horse farm'], 'the rock near {}'),
      ] }));

    S.push(story({ id: 'istanbulcats', group: G3, title: 'The Istanbul Cats', personName: 'Cat', entity: 'cat', entities: 'cats', copula: 'is', ownNames: true,
      names: ['Badem', 'Duman', 'Fistik', 'Kahve', 'Lokum', 'Mercan', 'Pamuk', 'Simit', 'Tarcin', 'Zeytin'],
      intro: n => `${Cap(WORDS[n])} street cats live in one busy neighbourhood of Istanbul, where everyone knows them and someone always has a treat.`,
      anchor: count({ id: 'catshops', name: 'Shops', noun: 'number of shops', start: 3, step: 1, fmt: v => v + ' shops', who: 'visits {} shops a day', neg: "doesn't visit {} shops a day",
        less: 'visits fewer shops than', more: 'visits more shops than', by: d => `visits ${WORDS[d]} more shop${s_(d)} than`, subj: 'the cat that visits {} shops a day' }),
      lists: [
        list('icfur', 'Fur', 'fur', 'has {} fur', "doesn't have {} fur", ['Ginger = ginger', 'Tabby = tabby', 'Black = black', 'White = white', 'Grey = grey',
          'Tortoiseshell = tortoiseshell', 'Black and white = black and white', 'Cream = cream', 'Fluffy = fluffy', 'Spotty = spotty'], 'the cat with {} fur'),
        list('icnap', 'Naps at', 'favourite napping spot', 'loves to nap at {}', "doesn't love to nap at {}", ['Bookshop = a bookshop', 'Bakery = a bakery', 'Ferry pier = a ferry pier', 'Cafe = a cafe', 'Flower stall = a flower stall',
          "Barber's = a barber's", 'Fish market = a fish market', 'Bus stop = a bus stop', 'Shoe shop = a shoe shop', 'Fountain = a fountain'], 'the cat that naps at {}'),
        list('icfed', 'Fed by', 'who feeds it', 'is fed by {}', "isn't fed by {}", ['Baker = a baker', 'Fisherman = a fisherman', 'Shopkeeper = a shopkeeper', 'Taxi driver = a taxi driver', 'Student = a student',
          'Grandma = a grandma', 'Waiter = a waiter', 'Florist = a florist', 'Teacher = a teacher', 'Bus driver = a bus driver'], 'the cat fed by {}'),
      ] }));

    S.push(story({ id: 'sesamesellers', group: G3, title: 'The Sesame Ring Sellers', personName: 'Seller', entity: 'seller', entities: 'sellers',
      intro: n => `${Cap(WORDS[n])} street sellers in Istanbul sold crunchy sesame bread rings from first light, carrying them stacked high.`,
      anchor: count({ id: 'rings', name: 'Rings', noun: 'number of rings', start: 20, step: 10, fmt: v => v + ' rings', who: 'sold {} rings', neg: "didn't sell {} rings",
        less: 'sold fewer rings than', more: 'sold more rings than', by: d => `sold ${d} more rings than` }),
      lists: [
        list('srcarried', 'Carried on', 'what they carried the rings on', 'carried rings on {}', "didn't carry rings on {}", ['Tray = a tray', 'Cart = a cart', 'Pole = a pole', 'Shoulder = their shoulder', 'Head = their head',
          'Bicycle = a bicycle', 'Trolley = a trolley', 'Board = a wooden board', 'Stick = a long stick', 'Barrow = a barrow']),
        list('sralso', 'Also sold', 'other thing they sold', 'also sold {}', "didn't also sell {}", ['Cheese = cheese', 'Tea = tea', 'Juice = juice', 'Chocolate spread = chocolate spread', 'Olives = olives',
          'Water = water', 'Boiled eggs = boiled eggs', 'Pastries = pastries', 'Honey = honey', 'Jam = jam']),
        list('srpitch', 'Pitch', 'pitch', 'set up by {}', "didn't set up by {}", ['Ferry pier = a ferry pier', 'Park = a park', 'Bridge = a bridge', 'Station = a station', 'School = a school',
          'Market = a market', 'Museum = a museum', 'Bus stop = a bus stop', 'Beach = a beach', 'Fountain = a fountain'], 'the seller by {}'),
      ] }));

    S.push(story({ id: 'coffeemakers', group: G3, title: 'The Coffee Makers', personName: 'Maker', entity: 'coffee maker', entities: 'coffee makers',
      intro: n => `${Cap(WORDS[n])} coffee makers in Istanbul brewed thick, sweet coffee in little pots heated in hot sand.`,
      anchor: count({ id: 'cups', name: 'Cups', noun: 'number of cups', start: 10, step: 5, fmt: v => v + ' cups', who: 'brewed {} cups', neg: "didn't brew {} cups",
        less: 'brewed fewer cups than', more: 'brewed more cups than', by: d => `brewed ${d} more cups than` }),
      lists: [
        list('cmpot', 'Saw in a cup', 'picture in the cup', 'saw {} in an empty cup', 'didn\'t see {} in an empty cup', ['Boat = a boat', 'Camel = a camel', 'Long journey = a long journey', 'Dancing goat = a dancing goat', 'Big moustache = a big moustache',
          'Letter = a letter', 'Flying carpet = a flying carpet', 'Sleeping cat = a sleeping cat', 'Treasure chest = a treasure chest', 'Wedding = a wedding']),
        list('cmcups', 'Amused with', 'entertainment', 'amused customers with {}', 'didn\'t amuse customers with {}', ['Tall story = a tall story', 'Card trick = a card trick', 'Flute = a flute', 'Singing parrot = a singing parrot', 'Puppet = a puppet',
          'Old song = an old song', 'Riddle = a riddle', 'Magic coin = a magic coin', 'Board game = a board game', 'Juggling act = a juggling act']),
        list('cmserved', 'Served with', 'what came with the coffee', 'served coffee with {}', "didn't serve coffee with {}", ['Sweet = a sweet', 'Water = a glass of water', 'Biscuit = a biscuit', 'Cherry = a cherry', 'Sugar = a sugar cube',
          'Chocolate = a chocolate', 'Date = a date', 'Almond = an almond', 'Fig = a fig', 'Cinnamon = a cinnamon stick']),
      ] }));

    S.push(story({ id: 'icecreamtricks', group: G3, title: 'The Ice Cream Tricksters', personName: 'Seller', entity: 'seller', entities: 'sellers',
      intro: n => `${Cap(WORDS[n])} ice cream sellers in Turkey served stretchy ice cream on long sticks, playing silly tricks before handing it over.`,
      anchor: count({ id: 'cones', name: 'Cones', noun: 'number of cones', start: 20, step: 10, fmt: v => v + ' cones', who: 'sold {} cones', neg: "didn't sell {} cones",
        less: 'sold fewer cones than', more: 'sold more cones than', by: d => `sold ${d} more cones than` }),
      lists: [
        list('ittrick', 'Trick', 'favourite trick', 'fooled customers with {}', "didn't fool customers with {}", ['Flip = the flipping cone', 'Vanishing = the vanishing scoop', 'Long stick = the long stick', 'Bell = the ringing bell', 'Upside down = the upside-down cone',
          'Swap = the empty cone swap', 'Spin = the spinning scoop', 'Stretch = the sticky stretch', 'Hat = the hat trick', 'Wink = the double wink']),
        list('itwaistcoat', 'Dabbed on', 'ice cream landing place', 'dabbed ice cream on {}', 'didn\'t dab ice cream on {}', ['Nose = a nose', 'Elbow = an elbow', 'Moustache = a moustache', 'Chin = a chin', 'Pair of glasses = a pair of glasses',
          'Handbag = a handbag', 'Big brother = a big brother', 'Newspaper = a newspaper', 'Ear = an ear', 'Umbrella = an umbrella']),
        list('itflavour', 'Flavour', 'flavour', 'scooped {} ice cream', "didn't scoop {} ice cream", ['Pistachio = pistachio', 'Cherry = cherry', 'Chocolate = chocolate', 'Vanilla = vanilla', 'Strawberry = strawberry',
          'Lemon = lemon', 'Mulberry = mulberry', 'Rose = rose', 'Hazelnut = hazelnut', 'Apricot = apricot'], 'the seller who scooped {} ice cream'),
      ] }));

    // ---------- Jordan and Arabia (31-40) ----------
    const G4 = 'Jordan and Arabia';

    S.push(story({ id: 'floatingsea', group: G4, title: 'The Floating Sea',
      intro: n => `${Cap(WORDS[n])} children bobbed in the Dead Sea in Jordan, where the water is so salty that you float like a cork and can read a book.`,
      anchor: count({ id: 'pages', name: 'Pages', noun: 'number of pages', start: 4, step: 2, fmt: v => v + ' pages', who: 'read {} pages', neg: "didn't read {} pages",
        less: 'read fewer pages than', more: 'read more pages than', by: d => `read ${d} more pages than` }),
      lists: [
        list('fsswimsuit', 'Balanced', 'thing balanced', 'balanced {} while floating', 'didn\'t balance {} while floating', ['Rubber duck = a rubber duck', 'Cup of tea = a cup of tea', 'Beach ball = a beach ball', 'Flip-flop = a flip-flop', 'Sun hat = a sun hat',
          'Toy boat = a toy boat', 'Pebble = a pebble', 'Newspaper = a newspaper', 'Water bottle = a water bottle', 'Teddy = a teddy']),
        list('fsmud', 'Mud on', 'where they put mud', 'smeared mud on {}', "didn't smear mud on {}", ['Face = their face', 'Arms = their arms', 'Legs = their legs', 'Back = their back', 'Feet = their feet',
          'Knees = their knees', 'Hands = their hands', 'Shoulders = their shoulders', 'Tummy = their tummy', 'Nose = their nose']),
        list('fssnack', 'Snack', 'snack', 'snacked on {}', "didn't snack on {}", ['Pastry = a pastry', 'Apple = an apple', 'Dates = dates', 'Sandwich = a sandwich', 'Watermelon = watermelon',
          'Crisps = crisps', 'Falafel wrap = a falafel wrap', 'Grapes = grapes', 'Biscuit = a biscuit', 'Orange = an orange']),
      ] }));

    S.push(story({ id: 'rosecity', group: G4, title: 'The Rose-red City',
      intro: n => `${Cap(WORDS[n])} children explored Petra in Jordan, a city carved into pink rock cliffs long ago and reached through a narrow canyon.`,
      anchor: count({ id: 'steps', name: 'Steps', noun: 'number of steps', start: 100, step: 50, fmt: v => v + ' steps', who: 'climbed {} steps', neg: "didn't climb {} steps",
        less: 'climbed fewer steps than', more: 'climbed more steps than', by: d => `climbed ${d} more steps than` }),
      lists: [
        list('rcloved', 'Loved most', 'favourite sight', 'loved {} most', "didn't love {} most", ['Canyon = the narrow canyon', 'Carved front = the carved front', 'Theatre = the theatre', 'Coloured rock = the coloured rock', 'Caves = the little caves',
          'Viewpoint = the high viewpoint', 'Columns = the stone columns', 'Water channels = the old water channels', 'Rock arch = the rock arch', 'Lizards = the lizards']),
        list('rcgot', 'Got around', 'how they got around', 'got around {}', "didn't get around {}", ['Horse cart = by horse cart', 'Foot = on foot', 'Donkey = on a donkey', 'Little bus = by little bus', 'Camel = on a camel',
          'Buggy = by buggy', 'Piggyback = by piggyback', 'Running = at a run', 'Mule = on a mule', 'Skipping = skipping along']),
        list('rcbought', 'Shouted', 'shout in the canyon', 'shouted {} in the canyon', 'didn\'t shout {} in the canyon', ['Hello = "hello"', 'Boo = "boo"', 'Pancakes = "pancakes"', 'Who\'s there = "who\'s there"', 'Sausages = "sausages"',
          'Good night = "good night"', 'Anybody home = "anybody home"', 'Yoo-hoo = "yoo-hoo"', 'Open sesame = "open sesame"', 'Wake up = "wake up"']),
      ] }));

    S.push(story({ id: 'jeepsafari', group: G4, title: 'The Desert Jeep Safari',
      intro: n => `${Cap(WORDS[n])} children bounced across Wadi Rum in Jordan in jeeps, past red sand and giant rock mountains.`,
      anchor: count({ id: 'jeepdunes', name: 'Dunes', noun: 'number of dunes', start: 2, step: 1, fmt: v => v + ' dunes', who: 'crossed {} dunes', neg: "didn't cross {} dunes",
        less: 'crossed fewer dunes than', more: 'crossed more dunes than', by: d => `crossed ${WORDS[d]} more dune${s_(d)} than` }),
      lists: [
        list('jsjeep', 'Freed jeeps with', 'way to free a jeep', 'freed stuck jeeps with {}', 'didn\'t free stuck jeeps with {}', ['Spade = a spade', 'Rope = a rope', 'Big push = a big push', 'Loud song = a loud song', 'Passing donkey = a passing donkey',
          'Plank = a plank', 'Old rug = an old rug', 'Strong uncle = a strong uncle', 'Kind word = a kind word', 'Tractor = a tractor']),
        list('jsspotted', 'Spotted', 'thing they spotted', 'spotted {}', "didn't spot {}", ['Rock arch = a rock arch', 'Camel = a camel', 'Lizard = a lizard', 'Sunset = a sunset', 'Eagle = an eagle',
          'Fox = a fox', 'Carvings = old rock carvings', 'Shooting star = a shooting star', 'Beetle = a beetle', 'Goat = a goat']),
        list('jssupper', 'Shadow shape', 'shadow by the campfire', 'made shadows of {}', 'didn\'t make shadows of {}', ['Rabbit = a rabbit', 'Crocodile = a crocodile', 'Swan = a swan', 'Wolf = a wolf', 'Elephant = an elephant',
          'Snail = a snail', 'Flying bird = a flying bird', 'Barking dog = a barking dog', 'Butterfly = a butterfly', 'Giraffe = a giraffe']),
      ] }));

    S.push(story({ id: 'datefarm', group: G4, title: 'The Date Farm',
      intro: n => `${Cap(WORDS[n])} children spent a day on a date farm in Oman, where sticky golden dates hang in bunches from tall palms.`,
      anchor: count({ id: 'datekinds', name: 'Kinds of dates', noun: 'number of kinds of dates', start: 3, step: 1, fmt: v => v + ' kinds', who: 'tasted {} kinds of dates', neg: "didn't taste {} kinds of dates",
        less: 'tasted fewer kinds of dates than', more: 'tasted more kinds of dates than', by: d => `tasted ${WORDS[d]} more kind${s_(d)} of dates than` }),
      lists: [
        list('dfbasket', 'Spat stones into', 'date stone target', 'spat date stones into {}', 'didn\'t spit date stones into {}', ['Bucket = a bucket', 'Flower pot = a flower pot', 'Pond = a pond', 'Wheelbarrow = a wheelbarrow', 'Welly = a welly',
          'Straw hat = a straw hat', 'Bin = a bin', 'Puddle = a puddle', 'Teapot = a teapot', 'Rabbit hole = a rabbit hole']),
        list('dfhelped', 'Helped with', 'job', 'helped with {}', "didn't help with {}", ['Sorting = sorting', 'Packing = packing', 'Sweeping = sweeping', 'Watering = watering', 'Weighing = weighing',
          'Labelling = labelling', 'Stacking = stacking boxes', 'Washing = washing', 'Goats = feeding the goats', 'Counting = counting']),
        list('dfdrank', 'Goats ate', 'thing a goat ate', 'caught goats eating {}', 'didn\'t catch goats eating {}', ['Map = a map', 'Notebook = a notebook', 'Basket = a basket', 'Sock = a sock', 'Broom = a broom',
          'Newspaper = a newspaper', 'Lunch bag = a lunch bag', 'Rope = a rope', 'Scarf = a scarf', 'Shopping list = a shopping list']),
      ] }));

    S.push(story({ id: 'snowpark', group: G4, title: 'The Indoor Snow Park',
      intro: n => `${Cap(WORDS[n])} children went from the desert heat into a giant indoor snow park in the UAE, with real snow and freezing air.`,
      anchor: count({ id: 'snowballs', name: 'Snowballs', noun: 'number of snowballs', start: 3, step: 1, fmt: v => v + ' snowballs', who: 'made {} snowballs', neg: "didn't make {} snowballs",
        less: 'made fewer snowballs than', more: 'made more snowballs than', by: d => `made ${WORDS[d]} more snowball${s_(d)} than` }),
      lists: [
        list('spcoat', 'Dropped in snow', 'thing dropped', 'dropped {} in the snow', 'didn\'t drop {} in the snow', ['Mitten = a mitten', 'Ticket = a ticket', 'Scarf = a scarf', 'Toffee = a toffee', 'Phone = a phone',
          'Bobble hat = a bobble hat', 'Coin = a coin', 'Hanky = a hanky', 'Badge = a badge', 'Button = a button']),
        list('sprode', 'Rode', 'ride', 'rode {}', "didn't ride {}", ['Sledge = a sledge', 'Rubber ring = a rubber ring', 'Toboggan = a toboggan', 'Little lift = the little lift', 'Beginner slope = the beginner slope',
          'Zip line = the zip line', 'Bobsleigh = a bobsleigh', 'Snowboard = a snowboard', 'Penguin slide = the penguin slide', 'Ice slide = the ice slide']),
        list('spwarm', 'Warmed up with', 'warm treat', 'warmed up with {}', "didn't warm up with {}", ['Hot chocolate = hot chocolate', 'Soup = soup', 'Waffle = a waffle', 'Hot dog = a hot dog', 'Pancake = a pancake',
          'Popcorn = popcorn', 'Doughnut = a doughnut', 'Tea = tea', 'Toastie = a toastie', 'Pastry = a pastry']),
      ] }));

    S.push(story({ id: 'sanddunes', group: G4, title: 'The Sand Dunes', personName: 'Dune', entity: 'dune', entities: 'dunes', copula: 'is', ownNames: true,
      names: ['Cloud Ridge', 'Dragon Ridge', 'Eagle Crest', 'Feather Hill', 'Giant Wave', 'Hawk Ridge', 'Moon Dune', 'Owl Hill', 'Sleeping Lion', 'Whale Back'],
      intro: n => `${Cap(WORDS[n])} giant sand dunes rise from the desert of Arabia, each with its own shape and shade of sand.`,
      anchor: count({ id: 'duneheight', name: 'Height', noun: 'height', start: 40, step: 20, fmt: v => v + ' m', who: 'rises {} metres high', neg: "doesn't rise {} metres high",
        less: 'is lower than', more: 'is higher than', by: d => `is ${d} metres higher than`, subj: 'the dune that rises {} metres high' }),
      lists: [
        list('sdsand', 'Sand', 'colour of sand', 'shimmers with {} sand', "doesn't shimmer with {} sand", ['Red = red', 'Gold = gold', 'Pale = pale', 'Orange = orange', 'Pink = pink',
          'White = white', 'Copper = copper', 'Honey = honey', 'Cream = cream', 'Rusty = rusty'], 'the dune with {} sand'),
        list('sdshape', 'Shaped like', 'shape', 'is shaped like {}', "isn't shaped like {}", ['Star = a star', 'Crescent = a crescent', 'Wave = a wave', 'Pyramid = a pyramid', 'Shell = a shell',
          'Snake = a snake', 'Horseshoe = a horseshoe', 'Saddle = a saddle', 'Dome = a dome', 'Ripple = a ripple'], 'the dune shaped like {}'),
        list('sdattracts', 'Attracts', 'visitors', 'attracts {}', "doesn't attract {}", ['Sandboarders = sandboarders', 'Jeeps = jeeps', 'Camels = camels', 'Beetles = beetles', 'Photographers = photographers',
          'Kite fliers = kite fliers', 'Lizards = lizards', 'Hikers = hikers', 'Foxes = foxes', 'Stargazers = stargazers'], 'the dune that attracts {}'),
      ] }));

    S.push(story({ id: 'wadis', group: G4, title: 'The Wadis', personName: 'Wadi', entity: 'wadi', entities: 'wadis', copula: 'is', ownNames: true,
      names: ['Echo Gorge', 'Falcon Wadi', 'Hidden Wadi', 'Juniper Gorge', 'Kestrel Wadi', 'Lantern Gorge', 'Mirror Wadi', 'Oryx Wadi', 'Swallow Gorge', 'Thunder Wadi'],
      intro: n => `${Cap(WORDS[n])} wadis wind through the mountains of Oman: rocky valleys with cool green pools hidden at the bottom.`,
      anchor: count({ id: 'wadilength', name: 'Length', noun: 'length', start: 2, step: 1, fmt: v => v + ' km', who: 'winds {} kilometres', neg: "doesn't wind {} kilometres",
        less: 'is shorter than', more: 'is longer than', by: d => `is ${WORDS[d]} kilometre${s_(d)} longer than`, subj: 'the wadi that winds {} kilometres' }),
      lists: [
        list('wdpool', 'Pool', 'pool', 'hides {} pool', "doesn't hide {} pool", ['Green = a green', 'Blue = a blue', 'Clear = a clear', 'Turquoise = a turquoise', 'Deep = a deep',
          'Shallow = a shallow', 'Rocky = a rocky', 'Warm = a warm', 'Tiny = a tiny', 'Wide = a wide'], 'the wadi with {} pool'),
        list('wdshade', 'Shade from', 'shade', 'offers shade from {}', "doesn't offer shade from {}", ['Palms = palms', 'Cliffs = cliffs', 'Cave = a cave', 'Fig trees = fig trees', 'Overhang = a rock overhang',
          'Oleanders = oleander bushes', 'Boulder = a big boulder', 'Reeds = reeds', 'Acacias = acacia trees', 'Tamarisks = tamarisk trees'], 'the wadi with shade from {}'),
        list('wdwelcomes', 'Welcomes', 'visitors', 'welcomes {}', "doesn't welcome {}", ['Hikers = hikers', 'Goats = goats', 'Swimmers = swimmers', 'Frogs = frogs', 'Dragonflies = dragonflies',
          'Kingfishers = kingfishers', 'Families = families', 'Climbers = climbers', 'Painters = painters', 'Picnickers = picnickers'], 'the wadi that welcomes {}'),
      ] }));

    S.push(story({ id: 'sandbottles', group: G4, title: 'The Sand Bottle Artists', personName: 'Artist', entity: 'artist', entities: 'artists',
      intro: n => `${Cap(WORDS[n])} artists in Jordan poured coloured sand into glass bottles, layer by layer, to make pictures inside.`,
      anchor: count({ id: 'bottles', name: 'Bottles', noun: 'number of bottles', start: 4, step: 2, fmt: v => v + ' bottles', who: 'filled {} bottles', neg: "didn't fill {} bottles",
        less: 'filled fewer bottles than', more: 'filled more bottles than', by: d => `filled ${d} more bottles than` }),
      lists: [
        list('sbdrew', 'Picture', 'picture', 'drew {} in sand', "didn't draw {} in sand", ['Camel = a camel', 'Palm tree = a palm tree', 'Sunset = a sunset', 'Name = a name', 'Desert = a desert',
          'Boat = a boat', 'Star = a star', 'Flower = a flower', 'Horse = a horse', 'Mountain = a mountain']),
        list('sbcolours', 'Sand colours', 'sand colours', 'layered {} sand', "didn't layer {} sand", ['Red and gold = red and gold', 'White and blue = white and blue', 'Pink and orange = pink and orange', 'Purple and yellow = purple and yellow', 'Green and brown = green and brown',
          'Black and white = black and white', 'Rainbow = rainbow', 'Silver and blue = silver and blue', 'Orange and red = orange and red', 'Cream and pink = cream and pink'], 'the artist who layered {} sand'),
        list('sbsold', 'Sold to', 'buyer', 'sold bottles to {}', "didn't sell bottles to {}", ['Visitor = a visitor', 'Shop = a shop', 'Hotel = a hotel', 'School = a school', 'Museum = a museum',
          'Teacher = a teacher', 'Bride = a bride', 'Pilot = a pilot', 'Cafe = a cafe', 'Collector = a collector']),
      ] }));

    S.push(story({ id: 'desertrangers', group: G4, title: 'The Desert Rangers', personName: 'Ranger', entity: 'ranger', entities: 'rangers',
      intro: n => `${Cap(WORDS[n])} rangers in Oman looked after herds of oryx, white antelope with long straight horns, out in the stony desert.`,
      anchor: count({ id: 'oryx', name: 'Oryx', noun: 'number of oryx', start: 4, step: 2, fmt: v => v + ' oryx', who: 'counted {} oryx', neg: "didn't count {} oryx",
        less: 'counted fewer oryx than', more: 'counted more oryx than', by: d => `counted ${d} more oryx than` }),
      lists: [
        list('drspotted', 'Also spotted', 'other animal', 'spotted {}', "didn't spot {}", ['Gazelle = a gazelle', 'Fox = a fox', 'Eagle = an eagle', 'Hare = a hare', 'Hedgehog = a hedgehog',
          'Lizard = a lizard', 'Owl = an owl', 'Ibex = an ibex', 'Beetle = a beetle', 'Camel = a camel']),
        list('drpatrol', 'Patrolled by', 'transport', 'patrolled by {}', "didn't patrol by {}", ['Jeep = jeep', 'Truck = truck', 'Pickup = pickup', 'Quad bike = quad bike', 'Motorbike = motorbike',
          'Horse = horse', 'Bicycle = bicycle', 'Buggy = buggy', 'Van = van', 'Tractor = tractor']),
        list('drlunch', 'Lunch', 'lunch', 'ate {} for lunch', "didn't eat {} for lunch", ['Rice = rice', 'Dates = dates', 'Flatbread = flatbread', 'Soup = soup', 'Chicken = chicken',
          'Fish = fish', 'Salad = salad', 'Lentils = lentils', 'Omelette = an omelette', 'Sandwich = a sandwich']),
      ] }));

    S.push(story({ id: 'dhowbuilders', group: G4, title: 'The Dhow Builders', personName: 'Builder', entity: 'builder', entities: 'builders',
      intro: n => `${Cap(WORDS[n])} boat builders on the coast of Oman built dhows, wooden sailing boats, by hand in a busy boatyard.`,
      anchor: count({ id: 'planks', name: 'Planks', noun: 'number of planks', start: 10, step: 5, fmt: v => v + ' planks', who: 'fitted {} planks', neg: "didn't fit {} planks",
        less: 'fitted fewer planks than', more: 'fitted more planks than', by: d => `fitted ${d} more planks than` }),
      lists: [
        list('dbwood', 'Wood', 'wood', 'shaped {} wood', "didn't shape {} wood", ['Teak = teak', 'Mango = mango', 'Cedar = cedar', 'Pine = pine', 'Oak = oak',
          'Ash = ash', 'Walnut = walnut', 'Larch = larch', 'Beech = beech', 'Elm = elm'], 'the builder who shaped {} wood'),
        list('dbtool', 'Tool', 'tool', 'worked with {}', "didn't work with {}", ['Saw = a saw', 'Hammer = a hammer', 'Drill = a drill', 'Chisel = a chisel', 'Plane = a plane',
          'Mallet = a mallet', 'Rasp = a rasp', 'Clamp = a clamp', 'Adze = an adze', 'Sandpaper = sandpaper']),
        list('dbfor', 'Boat for', 'who the boat was for', 'built a boat for {}', "didn't build a boat for {}", ['Fisherman = a fisherman', 'Visitors = visitors', 'Museum = a museum', 'Family = a family', 'Diving school = a diving school',
          'Ferry company = a ferry company', 'Sailing club = a sailing club', 'Film crew = a film crew', 'Hotel = a hotel', 'Racing team = a racing team']),
      ] }));

    // ---------- On the move (41-50) ----------
    const G5 = 'On the move';

    S.push(story({ id: 'continentferry', group: G5, title: 'The Ferry between Continents',
      intro: n => `${Cap(WORDS[n])} children crossed the Bosphorus in Istanbul by ferry, sailing from Europe to Asia in twenty minutes.`,
      anchor: count({ id: 'bosships', name: 'Ships', noun: 'number of ships', start: 3, step: 1, fmt: v => v + ' ships', who: 'counted {} ships', neg: "didn't count {} ships",
        less: 'counted fewer ships than', more: 'counted more ships than', by: d => `counted ${WORDS[d]} more ship${s_(d)} than` }),
      lists: [
        list('cfseat', 'Waved goodbye to', 'one they waved to', 'waved goodbye to {}', 'didn\'t wave goodbye to {}', ['Policeman = a policeman', 'Fisherman = a fisherman', 'Tea seller = a tea seller', 'Grandma = a grandma', 'Dog = a dog',
          'Ticket seller = a ticket seller', 'Wedding party = a wedding party', 'Street cat = a street cat', 'Bus driver = a bus driver', 'Baker = a baker']),
        list('cfsaw', 'Saw', 'thing they saw', 'saw {}', "didn't see {}", ['Gull = a gull', 'Palace = a palace', 'Fishing boat = a fishing boat', 'Bridge = a bridge', 'Dolphin = a dolphin',
          'Tower = a tall tower', 'Jellyfish = a jellyfish', 'Lighthouse = a lighthouse', 'Rowing team = a rowing team', 'Kite = a kite']),
        list('cfsnack', 'Practised', 'Turkish word', 'practised {} in Turkish', 'didn\'t practise {} in Turkish', ['Hello = "hello"', 'Thank you = "thank you"', 'Goodbye = "goodbye"', 'Please = "please"', 'One two three = "one two three"',
          'Cheese = "cheese"', 'Good morning = "good morning"', 'Cat = "cat"', 'Ice cream = "ice cream"', 'How are you = "how are you"']),
      ] }));

    S.push(story({ id: 'cameltrek', group: G5, title: 'The Camel Trek',
      intro: n => `${Cap(WORDS[n])} children went on a camel trek across the desert, swaying along in a slow, sandy line.`,
      anchor: count({ id: 'valleys', name: 'Valleys', noun: 'number of valleys', start: 2, step: 1, fmt: v => v + ' valleys', who: 'crossed {} valleys', neg: "didn't cross {} valleys",
        less: 'crossed fewer valleys than', more: 'crossed more valleys than', by: d => `crossed ${WORDS[d]} more valley${s_(d)} than` }),
      lists: [
        list('ctcamel', 'Camel', 'camel', 'rode a camel called {}', "didn't ride a camel called {}", ['Biscuit = Biscuit', 'Toffee = Toffee', 'Sandy = Sandy', 'Humphrey = Humphrey', 'Daisy = Daisy',
          'Pepper = Pepper', 'Noodle = Noodle', 'Pudding = Pudding', 'Clover = Clover', 'Marble = Marble'], 'the child on the camel called {}'),
        list('ctscarf', 'Put up with', 'camel habit', 'put up with {}', 'didn\'t put up with {}', ['Burping', 'Spitting', 'Grumbling', 'Humming', 'Snoring',
          'Map eating', 'Sitting down', 'Bad breath', 'Swaying', 'Sudden stops']),
        list('ctbottle', 'Riding felt like', 'what riding felt like', 'said riding felt like {}', 'didn\'t say riding felt like {}', ['Small boat = a small boat', 'Rocking chair = a rocking chair', 'Earthquake = an earthquake', 'Slow swing = a slow swing', 'Bouncy castle = a bouncy castle',
          'Wobbly table = a wobbly table', 'Rowing machine = a rowing machine', 'Old bus = an old bus', 'Seesaw = a seesaw', 'Lumpy sofa = a lumpy sofa']),
      ] }));

    S.push(story({ id: 'driverlessmetro', group: G5, title: 'The Driverless Metro',
      intro: n => `${Cap(WORDS[n])} children rode a metro train with no driver through a desert city in the UAE, past glittering towers.`,
      anchor: count({ id: 'stations', name: 'Stations', noun: 'number of stations', start: 4, step: 1, fmt: v => v + ' stations', who: 'counted {} stations', neg: "didn't count {} stations",
        less: 'counted fewer stations than', more: 'counted more stations than', by: d => `counted ${WORDS[d]} more station${s_(d)} than` }),
      lists: [
        list('dmseat', 'Pretended to be', 'pretend job', 'pretended to be {}', 'didn\'t pretend to be {}', ['Racing driver = a racing driver', 'Astronaut = an astronaut', 'Bus driver = a bus driver', 'Train robber = a train robber', 'Pilot = a pilot',
          'Ship\'s captain = a ship\'s captain', 'Robot = a robot', 'Queen = a queen', 'Explorer = an explorer', 'Ticket inspector = a ticket inspector']),
        list('dmspotted', 'Spotted', 'thing they spotted', 'spotted {}', "didn't spot {}", ['Tall tower = a tall tower', 'Beach = a beach', 'Shopping centre = a shopping centre', 'Marina = a marina', 'Desert = the desert',
          'Palm trees = palm trees', 'Building site = a building site', 'Big wheel = a big wheel', 'Crane = a crane', 'Fountain = a fountain']),
        list('dmsnack', 'Offered', 'present for nobody', 'offered {} to the missing driver', 'didn\'t offer {} to the missing driver', ['Wave = a wave', 'Salute = a salute', 'Sticker = a sticker', 'Biscuit = a biscuit', 'Name badge = a name badge',
          'Thank-you card = a thank-you card', 'Sandwich = a sandwich', 'Cushion = a cushion', 'Comic = a comic', 'High five = a high five']),
      ] }));

    S.push(story({ id: 'sandyacht', group: G5, title: 'The Sand Yacht Race',
      intro: n => `${Cap(WORDS[n])} children raced sand yachts, little three-wheeled carts with sails, along a wide windy beach in Morocco.`,
      anchor: placed({ id: 'yachtlaps', name: 'Finished', verb: 'finished', base: 'finish' }),
      lists: [
        list('sysail', 'Swerved round', 'thing in the way', 'swerved round {}', 'didn\'t swerve round {}', ['Cone = a cone', 'Crab = a crab', 'Judge\'s chair = a judge\'s chair', 'Sandcastle = a sandcastle', 'Seagull = a seagull',
          'Picnic = a picnic', 'Deckchair = a deckchair', 'Camel = a camel', 'Donkey = a donkey', 'Beach ball = a beach ball']),
        list('syhelmet', 'Sand yacht', 'sand yacht', 'raced in {}', 'didn\'t race in {}', ['Dry Dock = Dry Dock', 'Sandy Bottom = Sandy Bottom', 'Dust Devil = Dust Devil', 'Gritty Kitty = Gritty Kitty', 'Wheely Fast = Wheely Fast',
          'Land Lubber = Land Lubber', 'Wind Bag = Wind Bag', 'Rolling Pin = Rolling Pin', 'Dune Roller = Dune Roller', 'Beach Rocket = Beach Rocket']),
        list('syprize', 'Prize', 'prize', 'won {}', "didn't win {}", ['Medal = a medal', 'Cap = a cap', 'Badge = a badge', 'Ribbon = a ribbon', 'Trophy = a trophy',
          'Certificate = a certificate', 'Kite = a kite', 'T-shirt = a T-shirt', 'Water bottle = a water bottle', 'Sticker = a sticker']),
      ] }));

    S.push(story({ id: 'beachpony', group: G5, title: 'The Beach Pony Ride',
      intro: n => `${Cap(WORDS[n])} children rode ponies along the long sandy beach at Essaouira in Morocco, with the wind in their hair.`,
      anchor: count({ id: 'ponylaps', name: 'Laps', noun: 'number of laps', start: 2, step: 1, fmt: v => v + ' laps', who: 'rode {} laps', neg: "didn't ride {} laps",
        less: 'rode fewer laps than', more: 'rode more laps than', by: d => `rode ${WORDS[d]} more lap${s_(d)} than` }),
      lists: [
        list('bppony', 'Pony', 'pony', 'sat on {} pony', "didn't sit on {} pony", ['Grey = a grey', 'Brown = a brown', 'White = a white', 'Black = a black', 'Chestnut = a chestnut',
          'Spotted = a spotted', 'Cream = a cream', 'Dappled = a dappled', 'Shaggy = a shaggy', 'Palomino = a palomino'], 'the child on {} pony'),
        list('bpwatched', 'Watched', 'thing they watched', 'watched {}', "didn't watch {}", ['Surfers = surfers', 'Gulls = gulls', 'Kites = kites', 'Fishing boat = a fishing boat', 'Swimmers = swimmers',
          'Joggers = joggers', 'Dogs = dogs playing', 'Fishermen = fishermen', 'Sunset = the sunset', 'Waves = big waves']),
        list('bpate', 'Ate afterwards', 'treat afterwards', 'ate {} afterwards', "didn't eat {} afterwards", ['Pancake = a pancake', 'Fish = fish', 'Ice lolly = an ice lolly', 'Sandwich = a sandwich', 'Doughnut = a doughnut',
          'Chips = chips', 'Crepe = a crepe', 'Orange = an orange', 'Waffle = a waffle', 'Melon = melon']),
      ] }));

    S.push(story({ id: 'balloons', group: G5, title: 'The Hot-air Balloons', personName: 'Balloon', entity: 'balloon', entities: 'balloons', copula: 'is', ownNames: true,
      names: ['Apricot Moon', 'Big Tulip', 'Cloud Hopper', 'Dawn Dancer', 'Eagle Eye', 'Fig Drop', 'Honey Bee', 'Lantern Glow', 'Peach Puff', 'Sunrise Sam'],
      intro: n => `${Cap(WORDS[n])} hot-air balloons float up into the dawn sky over Cappadocia, drifting over the valleys and rock towers.`,
      anchor: count({ id: 'balloonpassengers', name: 'Passengers', noun: 'number of passengers', start: 4, step: 2, fmt: v => v + ' passengers', who: 'carries {} passengers', neg: "doesn't carry {} passengers",
        less: 'carries fewer passengers than', more: 'carries more passengers than', by: d => `carries ${d} more passengers than`, subj: 'the balloon that carries {} passengers' }),
      lists: [
        list('blcolours', 'Shaped like', 'shape', 'is shaped like {}', 'isn\'t shaped like {}', ['Teapot = a teapot', 'Bee = a bee', 'Snail = a snail', 'Light bulb = a light bulb', 'Penguin = a penguin',
          'Strawberry = a strawberry', 'Owl = an owl', 'Rocket = a rocket', 'Elephant = an elephant', 'Cupcake = a cupcake'], 'the balloon shaped like {}'),
        list('blbasket', 'Shadow startles', 'who the shadow startles', 'startles {} with its shadow', 'doesn\'t startle {} with its shadow', ['Goats', 'Chickens', 'Sheepdogs', 'Farmers', 'Geese',
          'Sunbathers', 'Donkeys', 'Cyclists', 'Cats', 'Rabbits'], 'the balloon that startles {} with its shadow'),
        list('bllands', 'Lands near', 'where it lands', 'lands near {}', "doesn't land near {}", ['Vineyard = a vineyard', 'Village = a village', 'Road = a road', 'Field = a field', 'Orchard = an orchard',
          'Valley = a valley', 'Farm = a farm', 'Stream = a stream', 'Campsite = a campsite', 'Cafe = a cafe'], 'the balloon that lands near {}'),
      ] }));

    S.push(story({ id: 'nilecruise', group: G5, title: 'The Nile Cruise Boats', personName: 'Boat', entity: 'boat', entities: 'boats', copula: 'is', ownNames: true,
      names: ['Desert Rose', 'Evening Star', 'Falcon', 'Gazelle', 'Ibis Queen', 'Lotus Dream', 'Moon River', 'Nile Pearl', 'Papyrus', 'River Swallow'],
      intro: n => `${Cap(WORDS[n])} cruise boats glide slowly up and down the river Nile, stopping at towns and old ruins along the way.`,
      anchor: count({ id: 'cabins', name: 'Cabins', noun: 'number of cabins', start: 10, step: 5, fmt: v => v + ' cabins', who: 'offers {} cabins', neg: "doesn't offer {} cabins",
        less: 'has fewer cabins than', more: 'has more cabins than', by: d => `has ${d} more cabins than`, subj: 'the boat with {} cabins' }),
      lists: [
        list('ncdeck', 'On deck', 'what is on its deck', 'boasts {} on its deck', "doesn't boast {} on its deck", ['Pool = a pool', 'Garden = a garden', 'Cafe = a cafe', 'Telescope = a telescope', 'Hot tub = a hot tub',
          'Hammocks = hammocks', 'Library = a library', 'Games corner = a games corner', 'Piano = a piano', 'Sun loungers = sun loungers'], 'the boat with {} on its deck'),
        list('ncpainted', 'Evening show', 'evening show', 'hosts {} every evening', 'doesn\'t host {} every evening', ['Puppet show = a puppet show', 'Quiz = a quiz', 'Sing-song = a sing-song', 'Magic show = a magic show', 'Talent contest = a talent contest',
          'Film = a film', 'Dance = a dance', 'Treasure hunt = a treasure hunt', 'Pyjama party = a pyjama party', 'Bingo game = a bingo game'], 'the boat that hosts {} every evening'),
        list('ncsails', 'Sails to', 'where it sails', 'sails to {}', "doesn't sail to {}", ['Ruin = an ancient ruin', 'Market = a market', 'Island = an island', 'Village = a village', 'Fruit farm = a fruit farm',
          'Dam = a big dam', 'Pottery = a pottery village', 'Museum = a museum', 'Harbour = a harbour', 'Birds = a bird sanctuary'], 'the boat that sails to {}'),
      ] }));

    S.push(story({ id: 'abraskippers', group: G5, title: 'The Water Taxi Skippers', personName: 'Skipper', entity: 'skipper', entities: 'skippers',
      intro: n => `${Cap(WORDS[n])} skippers steered little wooden water taxis called abras back and forth across the creek in Dubai.`,
      anchor: count({ id: 'crossings', name: 'Crossings', noun: 'number of crossings', start: 10, step: 5, fmt: v => v + ' crossings', who: 'made {} crossings', neg: "didn't make {} crossings",
        less: 'made fewer crossings than', more: 'made more crossings than', by: d => `made ${d} more crossings than` }),
      lists: [
        list('asabra', 'Warned by', 'splash warning', 'warned passengers by {}', 'didn\'t warn passengers by {}', ['Whistling', 'Ringing a bell', 'Singing', 'Shouting', 'Waving',
          'Honking', 'Drumming', 'Winking', 'Clapping', 'Stamping']),
        list('ascarried', 'Carried', 'passengers', 'carried {}', "didn't carry {}", ['Shoppers = shoppers', 'Workers = workers', 'Visitors = visitors', 'Cat = a cat', 'Schoolchildren = schoolchildren',
          'Trader = a market trader', 'Bride = a bride', 'Spices = sacks of spices', 'Bicycle = a bicycle', 'Musician = a musician']),
        list('aslunch', 'Cat bed', 'cat bed', 'built cat beds from {}', 'didn\'t build cat beds from {}', ['Coil of rope = a coil of rope', 'Old hat = an old hat', 'Bucket = a bucket', 'Crate = a crate', 'Jumper = a jumper',
          'Life jacket = a life jacket', 'Basket = a basket', 'Newspaper = a newspaper', 'Cushion = a cushion', 'Welly = a welly']),
      ] }));

    S.push(story({ id: 'taxidrivers', group: G5, title: 'The Taxi Drivers', personName: 'Driver', entity: 'driver', entities: 'drivers',
      intro: n => `${Cap(WORDS[n])} drivers spent a busy day carrying passengers around Istanbul in yellow taxis.`,
      anchor: count({ id: 'fares', name: 'Fares', noun: 'number of fares', start: 6, step: 2, fmt: v => v + ' fares', who: 'took {} fares', neg: "didn't take {} fares",
        less: 'took fewer fares than', more: 'took more fares than', by: d => `took ${d} more fares than` }),
      lists: [
        list('tdcar', 'On the dashboard', 'thing on the dashboard', 'kept {} on the dashboard', 'didn\'t keep {} on the dashboard', ['Nodding camel = a nodding camel', 'Holiday photo = a holiday photo', 'Cactus = a cactus', 'Plastic dinosaur = a plastic dinosaur', 'Lucky shoe = a lucky shoe',
          'Rubber duck = a rubber duck', 'Tiny trophy = a tiny trophy', 'Toy robot = a toy robot', 'Snow globe = a snow globe', 'Wobbly snowman = a wobbly snowman']),
        list('tdradio', 'Radio', 'radio', 'listened to {}', "didn't listen to {}", ['Music = music', 'News = the news', 'Football = football', 'Quiz show = a quiz show', 'Audiobook = an audiobook',
          'Weather = the weather', 'Comedy = comedy', 'Jazz = jazz', 'Folk songs = folk songs', 'Phone-in = a phone-in']),
        list('tdpassengers', 'Passenger', 'special passenger', 'drove {} across town', "didn't drive {} across town", ['Family = a family', 'Chef = a chef', 'Student = a student', 'Tourist = a tourist', 'Doctor = a doctor',
          'Bride = a bride', 'Footballer = a footballer', 'Grandma = a grandma', 'Musician = a musician', 'Cat = a cat in a basket']),
      ] }));

    S.push(story({ id: 'ferrytea', group: G5, title: 'The Ferry Tea Sellers', personName: 'Seller', entity: 'seller', entities: 'sellers',
      intro: n => `${Cap(WORDS[n])} tea sellers walked the decks of the Istanbul ferries with trays of little tulip-shaped glasses of tea.`,
      anchor: count({ id: 'teaglasses', name: 'Glasses', noun: 'number of glasses', start: 20, step: 10, fmt: v => v + ' glasses', who: 'served {} glasses', neg: "didn't serve {} glasses",
        less: 'served fewer glasses than', more: 'served more glasses than', by: d => `served ${d} more glasses than` }),
      lists: [
        list('fttray', 'Balanced trays on', 'balancing place', 'balanced trays on {}', 'didn\'t balance trays on {}', ['Head = a head', 'One finger = one finger', 'Elbow = an elbow', 'Knee = a knee', 'Shoulder = a shoulder',
          'Thumb = a thumb', 'Foot = a foot', 'Chin = a chin', 'Wrist = a wrist', 'Nose = a nose']),
        list('ftalso', 'Also sold', 'other thing they sold', 'also sold {}', "didn't also sell {}", ['Juice = juice', 'Sesame rings = sesame rings', 'Biscuits = biscuits', 'Sweets = sweets', 'Water = water',
          'Pastries = pastries', 'Crisps = crisps', 'Sandwiches = sandwiches', 'Cheese = cheese', 'Fruit = fruit']),
        list('ftferry', 'Poured for', 'customer', 'poured tea for {}', 'didn\'t pour tea for {}', ['Ship\'s captain = a ship\'s captain', 'Sleepy student = a sleepy student', 'Fisherman = a fisherman', 'Judge = a judge', 'Wrestler = a wrestler',
          'Opera singer = an opera singer', 'Poet = a poet', 'Referee = a referee', 'Bride = a bride', 'Grandma = a grandma']),
      ] }));

    return S;
  }
  // Case-number codes for these stories. FIXED FOREVER once published, like the ones in themes.js and packs 2 to 8: never change or reuse one.
  const CODES = { marketmaze: 'MV', desertcamp: 'DC', bluetown: 'UB', sandboarding: 'DU', islandbeach: 'DJ', oases: 'OA', courtyardhouses: 'RI', lanternmakers: 'LN', slippermakers: 'LP', breadovens: 'NB',
    pyramidvisit: 'YP', glassboat: 'GJ', feluccasail: 'FE', whitedesert: 'WU', falafelclass: 'FS', coralreefs: 'OC', nileislands: 'NI', papyrusmakers: 'YA', beancooks: 'BL', juicesellers: 'JS',
    sweetshop: 'TZ', whiteterraces: 'WY', cavehotel: 'VH', marbling: 'MJ', mosaiclamps: 'LZ', fairychimneys: 'FY', istanbulcats: 'KT', sesamesellers: 'ZE', coffeemakers: 'KE', icecreamtricks: 'IE',
    floatingsea: 'FU', rosecity: 'RN', jeepsafari: 'JW', datefarm: 'DF', snowpark: 'NZ', sanddunes: 'DZ', wadis: 'WX', sandbottles: 'BQ', desertrangers: 'XR', dhowbuilders: 'DH',
    continentferry: 'BJ', cameltrek: 'KM', driverlessmetro: 'MF', sandyacht: 'YC', beachpony: 'YO', balloons: 'AB', nilecruise: 'NU', abraskippers: 'AK', taxidrivers: 'TX', ferrytea: 'FW' };
  const api = { build, CODES };
  if (typeof module !== 'undefined' && module.exports) module.exports = api; else { root.LPPack9 = api; if (root.LPThemes && root.LPThemes.addPack) root.LPThemes.addPack(build(root.LPThemes.NAMES), CODES); }
}
LPPack9Factory(typeof self !== 'undefined' ? self : this);
