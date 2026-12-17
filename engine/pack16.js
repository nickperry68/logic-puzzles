/* Children's pack 16 (begun 15 Dec 2026): Eastern Europe and the Baltics - the Baltics; Poland, Czechia and Slovakia; Hungary and
 * Romania; Bulgaria, Albania and North Macedonia; on the move.
 * Same shape as engine/pack15.js. Outlines: project doc claude/children-pack-16-outlines.md (signed off by Nick, 15 Dec).
 * In each group five stories have children in them (visitors, with the usual names) and five are about the place: invented
 * lakes, towers, towns and boats, or grown-ups at work. Nothing real is measured or put in order; no clue may ever depend on
 * knowing a fact.
 * Settings (news checked 15 Dec 2026): left out Russia, Ukraine and Belarus (the war), Georgia (protests since late 2024), Moldova
 * (next to the war), Serbia and Kosovo (as in pack 8). The Baltics are in the news for drones and border closures, not unrest:
 * nothing near the Russian or Belarusian border (no Narva, nothing near Kaliningrad, no Bialowieza). Bulgaria's budget protests
 * brought down the government in December 2025; ordinary politics since, so it is used for scenery, food and crafts.
 * No religious buildings or festivals (no painted monasteries, wooden churches or Easter eggs), no Indigenous or minority cultures
 * (no Roma music, no highlander costume or cheese), no castles or palaces (no Dracula, nothing about vampires), no bears, no
 * performing animals or animal rides, no brands, nothing frightening.
 * A story about things brings its own invented names (ownNames). Those stories give every list and the ordering a subj so a clue
 * never says "the lake who".
 * An item is 'Grid name = how it reads in a clue' (left out: the grid name in lower case).
 * Wording: in one story the ordering and every list start with a different verb; no list sentence has "the", "it" or "them" before
 * the item; in an ordering sentence the number comes straight after a one-word verb; counts never start at 1. No n-tilde, no accents.
 * Case codes mix a letter and a digit (digits 2 to 9; never I, L, O or U), carrying on from pack 15.
 * Improved 15 Dec 2026 (claude/childrens-stories-checkup.md): weak lists replaced, a few orderings changed. List ids, titles and codes are unchanged,
 * so an old case number opens the same answer pattern in new words.
 */
// a named function, like the engine and themes, so index.html can hand the same code to its background worker
function LPPack16Factory(root) {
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
  // a time on the clock, in minutes since midnight or noon
  const TIME = v => Math.floor(v / 60) + ':' + String(v % 60).padStart(2, '0');
  const placed = o => ({ id: o.id, name: o.name, noun: 'place in the order', values: n => Array.from({ length: n }, (_, i) => i + 1), fmt: ORD,
    who: v => `${o.verb} ${ORD(v)}`, neg: v => `didn't ${o.base} ${ORD(v)}`, less: `${o.verb} before`, more: `${o.verb} after`,
    by: d => d === 1 ? `${o.verb} straight after` : `${o.verb} ${WORDS[d]} places after` });

  function build(names) {
    // own: a story's own names. From the main list (period names) unless ownNames is set: then they are invented names of things
    const people = (label, own, ownNames) => ({ id: 'person', name: label, person: true, items: (own ? (ownNames ? own : names.filter(n => own.includes(n))) : names).map(n => ({ name: n, tags: [] })) });
    const story = o => Object.assign({ k: 4, italics: true, pack: 'Children 16', entity: 'child', entities: 'children', copula: 'was' }, o, { cats: [people(o.personName || 'Child', o.names, o.ownNames)].concat(o.lists) });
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

    // ---------- The Baltics (1-10) ----------
    const G1 = 'The Baltics';

    S.push(story({ id: 'bogboardwalk', group: G1, title: 'The Bog Boardwalk',
      intro: n => `${childN(n)} walked along a wooden boardwalk across a huge bog in Estonia, where little dark pools glinted among the moss.`,
      anchor: C('bogpools', 'Bog pools', 2, 1, 'counted', "didn't count", 'pools', 'pool'),
      lists: [
        list('bbwellies', 'Rescued', 'thing the bog nearly took', 'rescued {} from a bog', 'didn\'t rescue {} from a bog', ['Left boot = a left boot', 'Walking stick = a walking stick', 'Hat = a hat', 'Glove = a glove', 'Map = a map',
          'Sock = a sock', 'Umbrella = an umbrella', 'Sandwich = a sandwich', 'Teddy = a teddy', 'Lunch box = a lunch box']),
        list('bbspotted', 'Spotted', 'wildlife', 'spotted {}', "didn't spot {}", ['Dragonfly = a dragonfly', 'Crane = a crane', 'Lizard = a lizard', 'Frog = a frog', 'Sundew = a sundew plant',
          'Moth = a moth', 'Snipe = a snipe', 'Butterfly = a butterfly', 'Beetle = a beetle', 'Woodpecker = a woodpecker']),
        list('bbsnack', 'Snack', 'snack', 'munched {}', "didn't munch {}", ['Rye bread = rye bread', 'Cheese pastry = a cheese pastry', 'Blueberry muffin = a blueberry muffin', 'Apple = an apple', 'Cranberries = dried cranberries',
          'Pancake = a pancake', 'Carrot sticks = carrot sticks', 'Cinnamon bun = a cinnamon bun', 'Banana = a banana', 'Oat bar = an oat bar']),
      ] }));

    S.push(story({ id: 'amberbeach', group: G1, title: 'The Amber Beach',
      intro: n => `${childN(n)} searched the sandy beach at Palanga, Lithuania, after a storm, hunting for little golden pieces of amber washed up by the waves.`,
      anchor: C('amber', 'Amber', 2, 1, 'found', "didn't find", 'amber pebbles', 'amber pebble'),
      lists: [
        list('abalso', 'Also found', 'find', 'picked up {}', "didn't pick up {}", ['Feather = a feather', 'Crab shell = a crab shell', 'Driftwood = driftwood', 'Smooth stone = a smooth stone', 'Sea glass = sea glass',
          'Mussel shell = a mussel shell', 'Pine cone = a pine cone', 'Seaweed = seaweed', 'Rope = a bit of rope', 'Cockle = a cockle shell']),
        list('abcarried', 'Carried in', 'container', 'popped finds into {}', "didn't pop finds into {}", ['Jam jar = a jam jar', 'Pocket = a pocket', 'Sock = a sock', 'Lunchbox = a lunchbox', 'Bucket = a bucket',
          'Paper bag = a paper bag', 'Tin = a tin', 'Purse = a purse', 'Egg box = an egg box', 'Cup = a cup']),
        list('abwore', 'Not amber', 'thing that was not amber', 'mistook {} for amber', 'didn\'t mistake {} for amber', ['Cough sweet = a cough sweet', 'Bit of glass = a bit of glass', 'Toffee = a toffee', 'Dried apricot = a dried apricot', 'Button = a button',
          'Marble = a marble', 'Jelly bean = a jelly bean', 'Bottle top = a bottle top', 'Orange pip = an orange pip', 'Boiled sweet = a boiled sweet']),
      ] }));

    S.push(story({ id: 'greatdunes', group: G1, title: 'The Great Dunes',
      intro: n => `${childN(n)} explored the giant sand dunes of the Curonian Spit in Lithuania, a long thin strip of sand and pine forest between a lagoon and the sea.`,
      anchor: C('dunes', 'Dunes', 2, 1, 'climbed', "didn't climb", 'dunes', 'dune'),
      lists: [
        list('gdspotted', 'Spotted', 'bird or animal', 'spotted {}', "didn't spot {}", ['Cormorant = a cormorant', 'Heron = a heron', 'Pine marten = a pine marten', 'Hare = a hare', 'Gull = a gull',
          'Elk = an elk', 'Fox = a fox', 'Red squirrel = a red squirrel', 'Skylark = a skylark', 'Tern = a tern']),
        list('gdpicnic', 'Picnic', 'picnic', 'picnicked on {}', "didn't picnic on {}", ['Smoked fish = smoked fish', 'Potato pancake = a potato pancake', 'Cherries = cherries', 'Cheese roll = a cheese roll', 'Pickles = pickles',
          'Strawberries = strawberries', 'Rye crackers = rye crackers', 'Boiled egg = a boiled egg', 'Plums = plums', 'Honey cake = honey cake']),
        list('gdhat', 'Came down', 'way down', 'came down {}', 'didn\'t come down {}', ['Rolling', 'Sitting', 'Backwards', 'On a tray', 'Hopping',
          'Running', 'On tiptoe', 'Sideways', 'Crawling', 'Holding hands']),
      ] }));

    S.push(story({ id: 'cluetrail', group: G1, title: 'The Old Town Clue Trail',
      intro: n => `${childN(n)} followed a clue trail around the cobbled old town of Tallinn, Estonia, hunting for answers hidden on doors, signs and walls.`,
      anchor: C('clues', 'Clues', 2, 1, 'solved', "didn't solve", 'clues', 'clue'),
      lists: [
        list('ctfound', 'Clue found on', 'hiding place', 'found a clue on {}', "didn't find a clue on {}", ['Door knocker = a door knocker', 'Weather vane = a weather vane', 'Shop sign = a shop sign', 'Cobblestone = a cobblestone', 'Drainpipe = a drainpipe',
          'Well = an old well', 'Window box = a window box', 'Lamp post = a lamp post', 'Gate = a gate', 'Plaque = a plaque']),
        list('ctmap', 'Map in', 'map holder', 'carried a map in {}', "didn't carry a map in {}", ['Backpack = a backpack', 'Pocket = a pocket', 'Map case = a map case', 'Bum bag = a bum bag', 'Book = a book',
          'Envelope = an envelope', 'Folder = a folder', 'Tube = a cardboard tube', 'Satchel = a satchel', 'Wallet = a wallet']),
        list('cttreat', 'Treat', 'treat', 'enjoyed {}', "didn't enjoy {}", ['Marzipan = marzipan', 'Cinnamon bun = a cinnamon bun', 'Hot chocolate = hot chocolate', 'Pancake = a pancake', 'Almonds = roasted almonds',
          'Waffle = a waffle', 'Apple cake = apple cake', 'Ice cream = an ice cream', 'Pastry = a twisted pastry', 'Doughnut = a doughnut']),
      ] }));

    S.push(story({ id: 'storkcount', group: G1, title: 'The Stork Count',
      intro: n => `${childN(n)} cycled along the country lanes of Latvia in spring, counting the big untidy nests that storks build on top of things.`,
      anchor: C('nests', 'Nests', 2, 1, 'counted', "didn't count", 'nests', 'nest'),
      lists: [
        list('scperch', 'Stork on', 'perch', 'photographed a stork on {}', "didn't photograph a stork on {}", ['Chimney = a chimney', 'Telegraph pole = a telegraph pole', 'Barn roof = a barn roof', 'Water tower = a water tower', 'Haystack = a haystack',
          'Gatepost = a gatepost', 'Fence = a fence', 'Old tree = an old tree', 'Cart wheel = a cart wheel', 'Shed roof = a shed roof']),
        list('scbinoculars', 'Storks sound like', 'stork noise', 'said storks sound like {}', 'didn\'t say storks sound like {}', ['Castanets', 'Typewriters', 'Old gates', 'Wooden spoons', 'Clapping hands',
          'Rattles', 'Woodpeckers', 'Tap dancers', 'Knitting needles', 'Popcorn']),
        list('scdrank', 'Drank', 'drink', 'sipped {}', "didn't sip {}", ['Apple juice = apple juice', 'Birch juice = birch juice', 'Milk = milk', 'Lemonade = lemonade', 'Kefir = kefir',
          'Cocoa = cocoa', 'Blackcurrant = blackcurrant juice', 'Water = water', 'Rhubarb = rhubarb cordial', 'Mint tea = mint tea']),
      ] }));

    S.push(story({ id: 'boglakes', group: G1, title: 'The Bog Lakes', personName: 'Lake', entity: 'lake', entities: 'lakes', copula: 'is', ownNames: true,
      names: ['Alder Pool', 'Bilberry Mere', 'Cloudy Pool', 'Dewdrop Lake', 'Ember Pool', 'Fernmere', 'Glimmer Lake', 'Heather Pool', 'Inkwell Lake', 'Juniper Mere'],
      intro: n => `${Cap(WORDS[n])} little lakes lie hidden in the bogs of Estonia, dark and still among the moss and the stunted pines.`,
      anchor: H('islands', 'Islands', 2, 'islands', 'island', 'the lake with {} islands'),
      lists: [
        list('blwater', 'Water', 'water', 'looks {}', "doesn't look {}", ['Dark = dark as tea', 'Clear = crystal clear', 'Golden = golden', 'Still = mirror-still', 'Silvery = silvery',
          'Greenish = greenish', 'Coppery = coppery', 'Misty = misty', 'Rippled = rippled', 'Sparkly = sparkly'], 'the lake that looks {}'),
        list('bledged', 'Edged with', 'edge', 'is edged with {}', "isn't edged with {}", ['Cotton grass = cotton grass', 'Moss = moss', 'Cranberries = cranberries', 'Pines = pines', 'Birches = birches',
          'Reeds = reeds', 'Sundews = sundews', 'Bog myrtle = bog myrtle', 'Rushes = rushes', 'Lichen = lichen'], 'the lake edged with {}'),
        list('blvisited', 'Visited by', 'visitors', 'gets visits from {}', "doesn't get visits from {}", ['Cranes = cranes', 'Beavers = beavers', 'Dragonflies = dragonflies', 'Otters = otters', 'Swans = swans',
          'Frogs = frogs', 'Elk = elk', 'Ducks = ducks', 'Herons = herons', 'Owls = owls'], 'the lake visited by {}'),
      ] }));

    S.push(story({ id: 'pointytowers', group: G1, title: 'The Pointy Towers', personName: 'Tower', entity: 'tower', entities: 'towers', copula: 'is', ownNames: true,
      names: ['Acorn Tower', 'Brambly Tower', 'Candle Tower', 'Duckfoot Tower', 'Elderberry Tower', 'Fiddlestick Tower', 'Gooseberry Tower', 'Hourglass Tower', 'Inkpot Tower', 'Jackdaw Tower'],
      intro: n => `${Cap(WORDS[n])} round towers stand along the old town wall of Tallinn, Estonia, each with a tall pointed roof like a sharpened pencil.`,
      anchor: H('floors', 'Floors', 2, 'floors', 'floor', 'the tower with {} floors'),
      lists: [
        list('ptroof', 'On top', 'weathervane', 'wears {} on top', 'doesn\'t wear {} on top', ['Golden rooster = a golden rooster', 'Tin mouse = a tin mouse', 'Copper ship = a copper ship', 'Dragon = a dragon', 'Fish = a fish',
          'Witch = a witch', 'Arrow = an arrow', 'Owl = an owl', 'Galloping horse = a galloping horse', 'Flag = a flag'], 'the tower with {} on top'),
        list('pthouses', 'Now home to', 'use', 'now houses {}', "doesn't house {}", ['Cafe = a cafe', 'Museum = a little museum', 'Bookshop = a bookshop', 'Bakery = a bakery', 'Toy shop = a toy shop',
          'Pottery = a pottery studio', 'Library = a tiny library', 'Gallery = an art gallery', 'Tea room = a tea room', 'Map shop = a map shop'], 'the tower that houses {}'),
        list('ptoverlooks', 'Looks out over', 'view', 'overlooks {}', "doesn't overlook {}", ['Harbour = a harbour', 'Rooftops = rooftops', 'Park = a park', 'Bay = a bay', 'Market = a market',
          'Garden = a garden', 'Square = a square', 'Railway = a railway', 'Hill = a hill', 'Lane = a cobbled lane'], 'the tower that overlooks {}'),
      ] }));

    S.push(story({ id: 'fishsellers', group: G1, title: 'The Smoked Fish Sellers', personName: 'Seller', entity: 'seller', entities: 'sellers',
      intro: n => `${Cap(WORDS[n])} stallholders sold smoked fish at a busy seaside market in Latvia, piled high on trays and wrapped in paper.`,
      anchor: C('trays', 'Trays', 2, 1, 'sold', "didn't sell", 'trays', 'tray'),
      lists: [
        list('fsstall', 'Stall by', 'spot', 'set up by {}', "didn't set up by {}", ['Harbour wall = a harbour wall', 'Bus stop = a bus stop', 'Beach = a beach', 'Station = a station', 'Fountain = a fountain',
          'Pier = a pier', 'Car park = a car park', 'Ferry dock = a ferry dock', 'Bandstand = a bandstand', 'Cafe = a cafe'], 'the seller who set up by {}'),
        list('fsalso', 'Also sold', 'goods', 'also sold {}', "didn't also sell {}", ['Rye bread = rye bread', 'Pickles = pickles', 'Honey = honey', 'Berries = berries', 'Cheese = cheese',
          'Eggs = eggs', 'Potatoes = potatoes', 'Apples = apples', 'Jam = jam', 'Flowers = flowers'], 'the seller who also sold {}'),
        list('fswore', 'Shooed away', 'fish thief', 'shooed {} away', 'didn\'t shoo {} away', ['Gull = a gull', 'Cat = a cat', 'Hungry dog = a hungry dog', 'Nosy goose = a nosy goose', 'Crow = a crow',
          'Heron = a heron', 'Pelican = a pelican', 'Seal = a seal', 'Fox = a fox', 'Cheeky boy = a cheeky boy']),
      ] }));

    S.push(story({ id: 'amberpolishers', group: G1, title: 'The Amber Polishers', personName: 'Polisher', entity: 'polisher', entities: 'polishers',
      intro: n => `${Cap(WORDS[n])} craftworkers turned rough lumps of amber into jewellery in little workshops in Vilnius, Lithuania.`,
      anchor: C('beads', 'Beads', 4, 2, 'finished', "didn't finish", 'beads', 'bead'),
      lists: [
        list('apmade', 'Made', 'jewellery', 'made {}', "didn't make {}", ['Pendant = a pendant', 'Ring = a ring', 'Bracelet = a bracelet', 'Brooch = a brooch', 'Necklace = a necklace',
          'Earrings = earrings', 'Hair clip = a hair clip', 'Keyring = a keyring', 'Cufflinks = cufflinks', 'Buttons = buttons'], 'the polisher who made {}'),
        list('aptool', 'Tool', 'tool', 'used {}', "didn't use {}", ['File = a file', 'Sandpaper = sandpaper', 'Cloth = a soft cloth', 'Drill = a tiny drill', 'Brush = a brush',
          'Lamp = a magnifying lamp', 'Tweezers = tweezers', 'Wax = beeswax', 'Pliers = pliers', 'Saw = a fine saw'], 'the polisher who used {}'),
        list('apworked', 'Workshop', 'workshop', 'worked in {}', "didn't work in {}", ['Cellar = a cellar', 'Attic = an attic', 'Courtyard = a courtyard', 'Shopfront = a shopfront', 'Garden shed = a garden shed',
          'Boathouse = a boathouse', 'Old mill = an old mill', 'Barn = a barn', 'Tower room = a tower room', 'Kitchen = a kitchen'], 'the polisher who worked in {}'),
      ] }));

    S.push(story({ id: 'breadbakers', group: G1, title: 'The Black Bread Bakers', personName: 'Baker', entity: 'baker', entities: 'bakers',
      intro: n => `${Cap(WORDS[n])} bakers made dark, chewy rye bread in a little town in Latvia, getting up before dawn to light their ovens.`,
      anchor: C('loaves', 'Loaves', 10, 10, 'shaped', "didn't shape", 'loaves', 'loaf'),
      lists: [
        list('bkadded', 'Added', 'extra', 'added {}', "didn't add {}", ['Caraway = caraway seeds', 'Sunflower = sunflower seeds', 'Honey = honey', 'Raisins = raisins', 'Treacle = treacle',
          'Malt = malt', 'Dill = dill', 'Walnuts = walnuts', 'Linseed = linseed', 'Oats = oats'], 'the baker who added {}'),
        list('bkoven', 'Oven', 'oven', 'used {} oven', "didn't use {} oven", ['Brick = a brick', 'Stone = a stone', 'Clay = a clay', 'Iron = an iron', 'Tiled = a tiled',
          'Wood-fired = a wood-fired', 'Steam = a steam', 'Electric = an electric', 'Gas = a gas', 'Domed = a domed'], 'the baker who used {} oven'),
        list('bkdelivered', 'Delivered to', 'customer', 'delivered to {}', "didn't deliver to {}", ['Cafe = a cafe', 'School = a school', 'Market = a market', 'Hotel = a hotel', 'Hospital = a hospital',
          'Corner shop = a corner shop', 'Restaurant = a restaurant', 'Ferry = a ferry', 'Office = an office', 'Campsite = a campsite'], 'the baker who delivered to {}'),
      ] }));

    // ---------- Poland, Czechia and Slovakia (11-20) ----------
    const G2 = 'Poland, Czechia and Slovakia';

    S.push(story({ id: 'tatratrail', group: G2, title: 'The Tatra Trail',
      intro: n => `${childN(n)} hiked a mountain trail in the Tatra mountains of Poland, following painted stripes on the rocks.`,
      anchor: count({ id: 'signposts', name: 'Walked for', noun: 'time', start: 2, step: 1, fmt: v => v + ' hours', who: 'walked for {} hours', neg: "didn't walk for {} hours", less: 'walked for less time than', more: 'walked for longer than',
        by: d => `walked for ${WORDS[d]} hour${s_(d)} longer than` }),
      lists: [
        list('ttspotted', 'Spotted', 'sight', 'spotted {}', "didn't spot {}", ['Marmot = a marmot', 'Chamois = a chamois', 'Eagle = an eagle', 'Waterfall = a waterfall', 'Lizard = a lizard',
          'Butterfly = a butterfly', 'Crocuses = crocuses', 'Deer = a deer', 'Snowfield = a snowfield', 'Hawk = a hawk']),
        list('ttjacket', 'Yelled', 'yell', 'yelled {} from a ridge', 'didn\'t yell {} from a ridge', ['Hello = "hello"', 'Sandwiches = "sandwiches"', 'Good morning = "good morning"', 'Is it lunchtime = "is it lunchtime"', 'I made it = "I made it"',
          'Where are we = "where are we"', 'Boo = "boo"', 'Echo = "echo"', 'Wait for me = "wait for me"', 'Hooray = "hooray"']),
        list('ttdrink', 'Hot drink', 'hot drink', 'sipped {}', "didn't sip {}", ['Cocoa = cocoa', 'Mint tea = mint tea', 'Apple juice = warm apple juice', 'Hot milk = hot milk', 'Lemon tea = lemon tea',
          'Blackcurrant = hot blackcurrant', 'Fruit tea = fruit tea', 'Honey and lemon = honey and lemon', 'Malted milk = malted milk', 'Ginger tea = ginger tea']),
      ] }));

    S.push(story({ id: 'pierogiclass', group: G2, title: 'The Pierogi Class',
      intro: n => `${childN(n)} took a cookery class in Krakow, Poland, learning to fold little half-moon dumplings called pierogi.`,
      anchor: C('pierogi', 'Pierogi', 4, 2, 'folded', "didn't fold", 'pierogi', 'pierogi'),
      lists: [
        list('pcfilling', 'Filling', 'filling', 'chose {} filling', "didn't choose {} filling", ['Potato = a potato and cheese', 'Cabbage = a cabbage', 'Blueberry = a blueberry', 'Mushroom = a mushroom', 'Meat = a meat',
          'Spinach = a spinach', 'Strawberry = a strawberry', 'Cherry = a cherry', 'Lentil = a lentil', 'Sweet cheese = a sweet cheese']),
        list('pcapron', 'Looked like', 'what pierogi looked like', 'said pierogi looked like {}', 'didn\'t say pierogi looked like {}', ['Ears', 'Purses', 'Half moons', 'Sleeping mice', 'Squashed hats',
          'Smiles', 'Shells', 'Slippers', 'Boats', 'Pillows']),
        list('pctopping', 'Topping', 'topping', 'added {} on top', "didn't add {} on top", ['Soured cream = soured cream', 'Onions = fried onions', 'Butter = melted butter', 'Sugar = sugar', 'Bacon = crispy bacon',
          'Dill = dill', 'Breadcrumbs = toasted breadcrumbs', 'Yoghurt = yoghurt', 'Chives = chives', 'Jam = jam']),
      ] }));

    S.push(story({ id: 'bisonforest', group: G2, title: 'The Bison Forest',
      intro: n => `${childN(n)} visited a forest reserve in southern Poland, where huge shaggy bison roam among the old oaks.`,
      anchor: C('bison', 'Bison', 2, 1, 'counted', "didn't count", 'bison', 'bison'),
      lists: [
        list('bfwatched', 'Watched from', 'lookout', 'watched from {}', "didn't watch from {}", ['Wooden tower = a wooden tower', 'Hide = a hide', 'Boardwalk = a boardwalk', 'Meadow gate = a meadow gate', 'Bridge = a little bridge',
          'Bench = a bench', 'Hilltop = a hilltop', 'Platform = a viewing platform', 'Fallen log = a fallen log', 'Fence = a fence']),
        list('bfalso', 'Also saw', 'animal', 'also saw {}', "didn't also see {}", ['Woodpecker = a woodpecker', 'Red squirrel = a red squirrel', 'Deer = a deer', 'Owl = an owl', 'Fox = a fox',
          'Jay = a jay', 'Hedgehog = a hedgehog', 'Stag beetle = a stag beetle', 'Stork = a stork', 'Hare = a hare']),
        list('bfsnack', 'Looked like', 'what bison looked like', 'said bison looked like {}', 'didn\'t say bison looked like {}', ['Hairy sofas', 'Grumpy uncles', 'Walking rugs', 'Small hills', 'Old wizards',
          'Muddy carpets', 'Big teddies', 'Haystacks', 'Furry tanks', 'Cows in coats']),
      ] }));

    S.push(story({ id: 'sandstonearches', group: G2, title: 'The Sandstone Arches',
      intro: n => `${childN(n)} walked through a rocky national park in Czechia, where wind and rain have carved the sandstone into towers and arches.`,
      anchor: C('staircases', 'Staircases', 2, 1, 'climbed', "didn't climb", 'staircases', 'staircase'),
      lists: [
        list('sarucksack', 'Squeezed like', 'way of squeezing', 'squeezed past rocks like {}', 'didn\'t squeeze past rocks like {}', ['Crab = a crab', 'Letter = a letter', 'Cork = a cork', 'Sideways penguin = a sideways penguin', 'Sardine = a sardine',
          'Snail = a snail', 'Cat = a cat', 'Slice of toast = a slice of toast', 'Worm = a worm', 'Ballerina = a ballerina']),
        list('saview', 'Best view', 'view', 'gazed at {}', "didn't gaze at {}", ['Rock arch = a rock arch', 'Gorge = a deep gorge', 'Pine forest = a pine forest', 'River = a winding river', 'Rock towers = rock towers',
          'Waterfall = a waterfall', 'Valley = a green valley', 'Cliffs = cliffs', 'Village = a village below', 'Rainbow = a rainbow']),
        list('salunch', 'Lunch', 'lunch', 'ate {} for lunch', "didn't eat {} for lunch", ['Sausage = a sausage', 'Potato soup = potato soup', 'Ham roll = a ham roll', 'Pancake = a pancake', 'Goulash = goulash',
          'Fried cheese = fried cheese', 'Dumplings = dumplings', 'Salad = a salad', 'Pasta = pasta', 'Omelette = an omelette']),
      ] }));

    S.push(story({ id: 'icecave', group: G2, title: 'The Ice Cave',
      intro: n => `${childN(n)} went deep into an ice cave in Slovakia, where the floor, walls and ceiling glitter with ice all year round.`,
      anchor: C('pillars', 'Ice pillars', 2, 1, 'spotted', "didn't spot", 'ice pillars', 'ice pillar'),
      lists: [
        list('icloved', 'Liked best', 'sight', 'loved {}', "didn't love {}", ['Frozen waterfall = a frozen waterfall', 'Glittering wall = a glittering wall', 'Frosty tunnel = a frosty tunnel', 'Blue pool = a cold blue pool', 'Frozen lake = a frozen lake',
          'Crystal hall = a crystal hall', 'Frost flowers = frost flowers', 'Big chamber = a big chamber', 'Shiny floor = a shiny floor', 'Sparkly ceiling = a sparkly ceiling']),
        list('icwore', 'Wore', 'warm thing', 'wore {}', "didn't wear {}", ['Gloves = gloves', 'Scarf = a scarf', 'Woolly hat = a woolly hat', 'Earmuffs = earmuffs', 'Mittens = mittens',
          'Snood = a snood', 'Long socks = long socks', 'Puffer = a puffer jacket', 'Leggings = thermal leggings', 'Thick jumper = a thick jumper']),
        list('icwarmed', 'Warmed up with', 'warmer', 'warmed up with {}', "didn't warm up with {}", ['Hot chocolate = hot chocolate', 'Soup = soup', 'Blanket = a blanket', 'Brisk walk = a brisk walk', 'Tea = tea',
          'Jog = a jog', 'Star jumps = star jumps', 'Cocoa = a flask of cocoa', 'Hand warmer = a hand warmer', 'Hot bun = a hot bun']),
      ] }));

    S.push(story({ id: 'spatowns', group: G2, title: 'The Spa Towns', personName: 'Town', entity: 'town', entities: 'towns', copula: 'is', ownNames: true,
      names: ['Applewell', 'Brightwell', 'Cedarwick', 'Dovebrook', 'Elmspring', 'Fizzbrook', 'Goldbath', 'Hazelwell', 'Ivybrook', 'Jaspervale'],
      intro: n => `${Cap(WORDS[n])} little spa towns sit in the green hills of Czechia, where visitors sip mineral water from springs that bubble up in the streets.`,
      anchor: H('springs', 'Springs', 2, 'springs', 'spring', 'the town with {} springs'),
      lists: [
        list('stwater', 'Water tastes', 'taste', 'serves water that tastes {}', "doesn't serve water that tastes {}", ['Fizzy = fizzy', 'Salty = salty', 'Iron = of iron', 'Warm = warm', 'Lemony = lemony',
          'Sharp = sharp', 'Sweetish = sweetish', 'Eggy = a bit eggy', 'Chalky = chalky', 'Smooth = soft and smooth'], 'the town whose water tastes {}'),
        list('stfamous', 'Famous for', 'sight', 'is famous for {}', "isn't famous for {}", ['Wafers = big round wafers', 'Colonnade = a long colonnade', 'Singing fountain = a singing fountain', 'Bandstand = a bandstand', 'Funicular = a funicular railway',
          'Spouted cups = spouted drinking cups', 'Rose garden = a rose garden', 'Lookout tower = a lookout tower', 'Boating lake = a boating lake', 'Sweet shop = a sweet shop'], 'the town famous for {}'),
        list('stpaints', 'Houses painted', 'house colour', 'paints its houses {}', "doesn't paint its houses {}", ['Yellow', 'Pink', 'Mint green', 'White', 'Peach', 'Sky blue', 'Lilac', 'Cream', 'Apricot', 'Grey'], 'the town that paints its houses {}'),
      ] }));

    S.push(story({ id: 'hightarns', group: G2, title: 'The High Tarns', personName: 'Tarn', entity: 'tarn', entities: 'tarns', copula: 'is', ownNames: true,
      names: ['Arrow Tarn', 'Bluebell Tarn', 'Cloudy Tarn', 'Dipper Tarn', 'Eagle Tarn', 'Frosty Bowl', 'Glassy Eye', 'Hawkmoth Tarn', 'Icebox Tarn', 'Jewel Tarn'],
      intro: n => `${Cap(WORDS[n])} small mountain tarns sit high in the Tatra mountains of Slovakia, cupped in rocky hollows above the trees.`,
      anchor: count({ id: 'streams', name: 'Depth', noun: 'depth', start: 5, step: 5, fmt: v => v + ' m', who: 'measures {} metres deep', neg: "doesn't measure {} metres deep", less: 'is shallower than', more: 'is deeper than',
        by: d => `is ${d} metres deeper than`, subj: 'the tarn that measures {} metres deep' }),
      lists: [
        list('htshines', 'Colour', 'colour', 'shines {}', "doesn't shine {}", ['Emerald = emerald', 'Sky blue = sky blue', 'Slate grey = slate grey', 'Turquoise = turquoise', 'Navy = deep navy',
          'Jade = jade', 'Silver = silver', 'Teal = teal', 'Sapphire = sapphire', 'Pale green = pale green'], 'the tarn that shines {}'),
        list('htlies', 'Lies among', 'surroundings', 'lies among {}', "doesn't lie among {}", ['Boulders = boulders', 'Dwarf pines = dwarf pines', 'Snow patches = snow patches', 'Flowers = meadow flowers', 'Scree = scree',
          'Heather = heather', 'Moss = moss', 'Crocuses = crocuses', 'Cliffs = cliffs', 'Grass = soft grass'], 'the tarn that lies among {}'),
        list('htseen', 'Best seen from', 'viewpoint', 'is best seen from {}', "isn't best seen from {}", ['Ridge = a ridge', 'Footbridge = a footbridge', 'Cable car = a cable car', 'Hut terrace = a hut terrace', 'Peak = a peak',
          'Zigzag path = a zigzag path', 'Meadow = a meadow', 'Flat rock = a flat rock', 'Lookout = a lookout', 'Saddle = a mountain saddle'], 'the tarn best seen from {}'),
      ] }));

    S.push(story({ id: 'waferbakers', group: G2, title: 'The Wafer Bakers', personName: 'Baker', entity: 'baker', entities: 'bakers',
      intro: n => `${Cap(WORDS[n])} bakers made big, thin, round spa wafers in a spa town in Czechia, cooking each one between hot iron plates.`,
      anchor: C('wafers', 'Wafers', 10, 10, 'pressed', "didn't press", 'wafers', 'wafer'),
      lists: [
        list('wbflavour', 'Flavour', 'flavour', 'mixed in {}', "didn't mix in {}", ['Hazelnut = hazelnut', 'Chocolate = chocolate', 'Vanilla = vanilla', 'Lemon = lemon', 'Cinnamon = cinnamon',
          'Almond = almond', 'Coffee = coffee', 'Orange = orange', 'Caramel = caramel', 'Coconut = coconut'], 'the baker who mixed in {}'),
        list('wbpattern', 'Pattern', 'pattern', 'stamped on {}', "didn't stamp on {}", ['Flower = a flower', 'Star = a star', 'Fountain = a fountain', 'Leaf = a leaf', 'Heart = a heart',
          'Swan = a swan', 'Spiral = a spiral', 'Bird = a bird', 'Sun = a sun', 'Wave = a wave'], 'the baker who stamped on {}'),
        list('wbserved', 'Served from', 'stall', 'served customers from {}', "didn't serve customers from {}", ['Kiosk = a kiosk', 'Cart = a cart', 'Window hatch = a window hatch', 'Cafe = a cafe', 'Market stall = a market stall',
          'Van = a van', 'Tent = a stripy tent', 'Corner shop = a corner shop', 'Bandstand = a bandstand', 'Station = a station'], 'the baker who served customers from {}'),
      ] }));

    S.push(story({ id: 'cottagedecorators', group: G2, title: 'The Cottage Decorators', personName: 'Artist', entity: 'artist', entities: 'artists',
      intro: n => `${Cap(WORDS[n])} artists painted bright flowers on the cottages of a little village in Poland, where almost everything is decorated.`,
      anchor: C('cottages', 'Cottages', 2, 1, 'decorated', "didn't decorate", 'cottages', 'cottage'),
      lists: [
        list('cdpainted', 'Painted', 'flowers', 'painted {}', "didn't paint {}", ['Poppies = poppies', 'Daisies = daisies', 'Roses = roses', 'Cornflowers = cornflowers', 'Tulips = tulips',
          'Sunflowers = sunflowers', 'Pansies = pansies', 'Forget-me-nots = forget-me-nots', 'Bluebells = bluebells', 'Violets = violets'], 'the artist who painted {}'),
        list('cdalso', 'Also brightened', 'object', 'also brightened up {}', "didn't also brighten up {}", ['Stove = a stove', 'Door = a door', 'Well = a well', 'Dog kennel = a dog kennel', 'Bench = a bench',
          'Fence = a fence', 'Bucket = a bucket', 'Beehive = a beehive', 'Letterbox = a letterbox', 'Barn = a barn'], 'the artist who also brightened up {}'),
        list('cdbackground', 'Background', 'background', 'chose {} background', "didn't choose {} background", ['White = a white', 'Blue = a blue', 'Cream = a cream', 'Pale green = a pale green', 'Yellow = a yellow',
          'Pink = a pink', 'Grey = a grey', 'Lilac = a lilac', 'Peach = a peach', 'Turquoise = a turquoise'], 'the artist who chose {} background'),
      ] }));

    S.push(story({ id: 'sailingteachers', group: G2, title: 'The Lake Sailing Teachers', personName: 'Teacher', entity: 'teacher', entities: 'teachers',
      intro: n => `${Cap(WORDS[n])} teachers gave sailing lessons on the Masurian lakes of Poland, a maze of lakes joined by rivers and canals.`,
      anchor: C('pupils', 'Pupils', 2, 1, 'coached', "didn't coach", 'pupils', 'pupil'),
      lists: [
        list('slsail', 'Untangled', 'thing in the sail', 'untangled {} from a sail', 'didn\'t untangle {} from a sail', ['Seagull = a seagull', 'Scarf = a scarf', 'Kite = a kite', 'Fishing line = a fishing line', 'Small pupil = a small pupil',
          'Ponytail = a ponytail', 'Duck = a duck', 'Paper bag = a paper bag', 'Shoelace = a shoelace', 'Willow branch = a willow branch']),
        list('slacross', 'Sailed across', 'water', 'sailed across {}', "didn't sail across {}", ['Big lake = a big lake', 'Channel = a narrow channel', 'Calm bay = a calm bay', 'Reedy inlet = a reedy inlet', 'River = a slow river',
          'Canal = a canal', 'Backwater = a quiet backwater', 'Marina = a marina', 'Pine shore = a pine-fringed shore', 'Harbour = a little harbour'], 'the teacher who sailed across {}'),
        list('sllunch', 'Calmed with', 'way to calm pupils', 'calmed pupils with {}', 'didn\'t calm pupils with {}', ['Joke = a joke', 'Song = a song', 'Biscuit = a biscuit', 'Deep breath = a deep breath', 'Story = a story',
          'Big smile = a big smile', 'Cuddly toy = a cuddly toy', 'Riddle = a riddle', 'Flask of cocoa = a flask of cocoa', 'Round of applause = a round of applause']),
      ] }));

    // ---------- Hungary and Romania (21-30) ----------
    const G3 = 'Hungary and Romania';

    S.push(story({ id: 'thermalbaths', group: G3, title: 'The Thermal Baths',
      intro: n => `${childN(n)} spent a day at a grand old bath house in Budapest, Hungary, swimming in warm pools fed by hot springs.`,
      anchor: C('pools', 'Pools', 2, 1, 'tried', "didn't try", 'pools', 'pool'),
      lists: [
        list('tbswimsuit', 'As wrinkly as', 'wrinkly thing', 'went as wrinkly as {}', 'didn\'t go as wrinkly as {}', ['Prune = a prune', 'Walnut = a walnut', 'Elephant = an elephant', 'Raisin = a raisin', 'Old map = an old map',
          'Tortoise = a tortoise', 'Crumpled shirt = a crumpled shirt', 'Pug = a pug', 'Dried fig = a dried fig', 'Paper bag = a paper bag']),
        list('tbgo', 'Also did', 'activity', 'had a go at {}', "didn't have a go at {}", ['Water chess = chess in the water', 'Bubble bench = a bubble bench', 'Whirlpool = a whirlpool', 'Jet massage = a jet massage', 'Swirling current = a swirling current',
          'Little slide = a little slide', 'Sauna = a sauna', 'Fountain shower = a fountain shower', 'Ring diving = diving for rings', 'Noodle float = floating on a noodle']),
        list('tbsnack', 'Snack', 'snack', 'munched {}', "didn't munch {}", ['Fried bread = a fried dough flatbread', 'Pretzel stick = a pretzel stick', 'Ice lolly = an ice lolly', 'Peach = a peach', 'Pancake = a pancake',
          'Apple = an apple', 'Corn = corn on the cob', 'Grapes = grapes', 'Cheese stick = a cheese stick', 'Doughnut = a doughnut']),
      ] }));

    S.push(story({ id: 'balaton', group: G3, title: 'The Lake Balaton Day',
      intro: n => `${childN(n)} spent a sunny day at Lake Balaton in Hungary, a huge warm lake so shallow at the edge that children can paddle a long way out.`,
      anchor: C('sailboats', 'Sailing boats', 2, 1, 'counted', "didn't count", 'sailing boats', 'sailing boat'),
      lists: [
        list('lbfloated', 'Inflatable', 'inflatable', 'floated on {}', "didn't float on {}", ['Crocodile = an inflatable crocodile', 'Ring = a rubber ring', 'Lilo = a lilo', 'Flamingo = a flamingo', 'Unicorn = a unicorn',
          'Turtle = a turtle', 'Dolphin = a dolphin', 'Pizza slice = a pizza slice', 'Whale = a whale', 'Giant duck = a giant duck']),
        list('lbspotted', 'Also saw', 'sight', 'spotted {}', "didn't spot {}", ['Swan = a swan', 'Grebe = a grebe', 'Heron = a heron', 'Paddle board = a paddle board', 'Kite = a kite',
          'Moorhen = a moorhen', 'Gull = a gull', 'Pier = a pier', 'Ferry = a ferry', 'Kingfisher = a kingfisher']),
        list('lbate', 'Ate', 'food', 'ate {}', "didn't eat {}", ['Corn on the cob = corn on the cob', 'Fish sandwich = a fish sandwich', 'Watermelon = watermelon', 'Curd cheese bar = a curd cheese bar', 'Ice cream = an ice cream',
          'Fried bread = fried bread', 'Chips = chips', 'Grapes = grapes', 'Sausage = a sausage', 'Plums = plums']),
      ] }));

    S.push(story({ id: 'chimneycakes', group: G3, title: 'The Chimney Cake Stall',
      intro: n => `${childN(n)} queued at a market stall in Hungary to watch chimney cakes roasting over hot coals: spirals of sweet dough rolled in sugar.`,
      anchor: C('cakes', 'Cakes', 2, 1, 'bought', "didn't buy", 'chimney cakes', 'chimney cake'),
      lists: [
        list('cccoating', 'Coating', 'coating', 'chose {} coating', "didn't choose {} coating", ['Cinnamon = a cinnamon sugar', 'Walnut = a walnut', 'Coconut = a coconut', 'Cocoa = a cocoa', 'Almond = an almond',
          'Poppy seed = a poppy seed', 'Hazelnut = a hazelnut', 'Pistachio = a pistachio', 'Plain = a plain sugar', 'Orange zest = an orange zest']),
        list('ccinside', 'Filled with', 'filling', 'asked for {} inside', "didn't ask for {} inside", ['Ice cream = ice cream', 'Chocolate spread = chocolate spread', 'Vanilla cream = vanilla cream', 'Nothing = nothing at all', 'Strawberry jam = strawberry jam',
          'Whipped cream = whipped cream', 'Banana = banana slices', 'Lemon curd = lemon curd', 'Caramel = caramel sauce', 'Marshmallows = marshmallows']),
        list('ccsat', 'Ate it by', 'spot', 'sat by {}', "didn't sit by {}", ['Fountain = a fountain', 'Tram stop = a tram stop', 'River wall = a river wall', 'Statue = a statue', 'Flower bed = a flower bed',
          'Carousel = a carousel', 'Big clock = a big clock', 'Duck pond = a duck pond', 'Bandstand = a bandstand', 'Plane tree = a plane tree']),
      ] }));

    S.push(story({ id: 'pelicantrip', group: G3, title: 'The Pelican Boat Trip',
      intro: n => `${childN(n)} took a little boat through the reedy channels of the Danube Delta in Romania, where great flocks of pelicans fish in the lakes.`,
      anchor: C('pelicans', 'Pelicans', 10, 10, 'counted', "didn't count", 'pelicans', 'pelican'),
      lists: [
        list('ptalso', 'Also saw', 'wildlife', 'also saw {}', "didn't also see {}", ['Kingfisher = a kingfisher', 'Water lilies = water lilies', 'Heron = a heron', 'Cormorant = a cormorant', 'Egret = an egret',
          'Frog = a frog', 'Swan = a swan', 'Otter = an otter', 'Tern = a tern', 'Dragonfly = a dragonfly']),
        list('ptjacket', 'Beaks could hold', 'thing in a beak', 'said beaks could hold {}', 'didn\'t say beaks could hold {}', ['Football = a football', 'Week\'s shopping = a week\'s shopping', 'Baby brother = a baby brother', 'Sunday lunch = a sunday lunch', 'Bowling ball = a bowling ball',
          'Teapot = a teapot', 'Bucket of water = a bucket of water', 'Pair of wellies = a pair of wellies', 'Small dog = a small dog', 'Suitcase = a suitcase']),
        list('ptsnack', 'Pelicans', 'thing pelicans did', 'giggled when pelicans {}', 'didn\'t giggle when pelicans {}', ['Yawned', 'Belly-flopped', 'Burped', 'Bumped heads', 'Fell asleep',
          'Danced', 'Dropped a fish', 'Got stuck', 'Sneezed', 'Waddled']),
      ] }));

    S.push(story({ id: 'paprikafarm', group: G3, title: 'The Paprika Farm',
      intro: n => `${childN(n)} helped with the harvest on a pepper farm in southern Hungary, where red peppers are dried and ground into paprika.`,
      anchor: C('peppers', 'Peppers', 10, 10, 'picked', "didn't pick", 'peppers', 'pepper'),
      lists: [
        list('pfliked', 'Favourite', 'pepper', 'liked {} peppers best', "didn't like {} peppers best", ['Red', 'Yellow', 'Orange', 'Green', 'Purple', 'Cream', 'Long thin', 'Round', 'Pointy', 'Tiny']),
        list('pffilled', 'Filled', 'container', 'filled {}', "didn't fill {}", ['Wicker basket = a wicker basket', 'Plastic tub = a plastic tub', 'Crate = a crate', 'Bucket = a bucket', 'Sack = a sack',
          'Wheelbarrow = a wheelbarrow', 'Cardboard box = a cardboard box', 'Trug = a trug', 'Cloth bag = a cloth bag', 'Tray = a tray']),
        list('pftook', 'Took home', 'souvenir', 'took home {}', "didn't take home {}", ['Chilli garland = a dried chilli garland', 'Paprika = a tin of paprika', 'Relish = a jar of relish', 'Recipe card = a recipe card', 'Apron = an apron',
          'Seeds = a packet of seeds', 'Postcard = a postcard', 'Tea towel = a tea towel', 'Pot plant = a little pot plant', 'Badge = a badge']),
      ] }));

    S.push(story({ id: 'haymeadows', group: G3, title: 'The Hay Meadow Villages', personName: 'Village', entity: 'village', entities: 'villages', copula: 'is', ownNames: true,
      names: ['Applecross', 'Bramblecote', 'Cloverhill', 'Daisybank', 'Elderdene', 'Foxglove', 'Grasmead', 'Hollyrise', 'Ivythorn', 'Jaybrook'],
      intro: n => `${Cap(WORDS[n])} little villages sit among the flower-filled meadows of Transylvania, Romania, where hay is still gathered into tall stacks by hand.`,
      anchor: H('haystacks', 'Haystacks', 2, 'haystacks', 'haystack', 'the village with {} haystacks'),
      lists: [
        list('hmpaints', 'Houses painted', 'house colour', 'paints its houses {}', "doesn't paint its houses {}", ['Blue', 'White', 'Green', 'Yellow', 'Pink', 'Ochre', 'Lilac', 'Turquoise', 'Cream', 'Grey'], 'the village that paints its houses {}'),
        list('hmknown', 'Known for', 'speciality', 'is known for {}', "isn't known for {}", ['Plum jam = plum jam', 'Cheese = soft white cheese', 'Wooden gates = carved wooden gates', 'Orchards = apple orchards', 'Honey = honey',
          'Walnuts = walnuts', 'Bread = bread baked in clay ovens', 'Baskets = woven baskets', 'Butterflies = butterflies', 'Wells = old wells'], 'the village known for {}'),
        list('hmnestles', 'Sits by', 'setting', 'nestles by {}', "doesn't nestle by {}", ['Stream = a stream', 'Beech wood = a beech wood', 'Hill = a grassy hill', 'Lake = a lake', 'River = a river',
          'Waterfall = a waterfall', 'Pine forest = a pine forest', 'Gorge = a gorge', 'Pond = a pond', 'Spring = a spring'], 'the village that nestles by {}'),
      ] }));

    S.push(story({ id: 'danubeislands', group: G3, title: 'The Danube Islands', personName: 'Island', entity: 'island', entities: 'islands', copula: 'is', ownNames: true,
      names: ['Alderholm', 'Bittern Bank', 'Coot Island', 'Duckweed Isle', 'Eelgrass Isle', 'Frogbit Island', 'Gull Bank', 'Hazel Isle', 'Inchmeadow', 'Jay Island'],
      intro: n => `${Cap(WORDS[n])} little islands lie where the great river Danube spreads out into a maze of channels on its way to the sea in Romania.`,
      anchor: count({ id: 'sandbanks', name: 'Length', noun: 'length', start: 2, step: 1, fmt: v => v + ' km', who: 'stretches {} kilometres', neg: "doesn't stretch {} kilometres", less: 'is shorter than', more: 'is longer than',
        by: d => `stretches ${WORDS[d]} kilometre${s_(d)} further than`, subj: 'the island that stretches {} kilometres' }),
      lists: [
        list('dicovered', 'Covered in', 'plants', 'is covered in {}', "isn't covered in {}", ['Willows = willows', 'Reeds = reeds', 'Poplars = poplars', 'Wild flowers = wild flowers', 'Ash trees = ash trees',
          'Bulrushes = bulrushes', 'Grass = grass', 'Brambles = brambles', 'Water mint = water mint', 'Irises = yellow irises'], 'the island covered in {}'),
        list('diwelcomes', 'Visited by', 'visitors', 'welcomes {}', "doesn't welcome {}", ['Pelicans = pelicans', 'Egrets = egrets', 'Otters = otters', 'Kingfishers = kingfishers', 'Cormorants = cormorants',
          'Spoonbills = spoonbills', 'Herons = herons', 'Swans = swans', 'Turtles = pond turtles', 'Deer = deer'], 'the island that welcomes {}'),
        list('direached', 'Reached by', 'way there', 'can be reached by {}', "can't be reached by {}", ['Rowing boat = a rowing boat', 'Ferry = a ferry', 'Footbridge = a footbridge', 'Canoe = a canoe', 'Kayak = a kayak',
          'Raft = a raft', 'Fishing boat = a fishing boat', 'Wading = wading', 'Motorboat = a motorboat', 'Rope bridge = a rope bridge'], 'the island reached by {}'),
      ] }));

    S.push(story({ id: 'lacemakers', group: G3, title: 'The Lacemakers', personName: 'Lacemaker', entity: 'lacemaker', entities: 'lacemakers',
      intro: n => `${Cap(WORDS[n])} lacemakers worked at a little lace house in a town in Hungary, making fine lace with needle and thread.`,
      anchor: C('doilies', 'Doilies', 2, 1, 'finished', "didn't finish", 'doilies', 'doily'),
      lists: [
        list('lmstitched', 'Pattern', 'pattern', 'stitched {}', "didn't stitch {}", ['Snowflake = a snowflake', 'Butterfly = a butterfly', 'Rose = a rose', 'Star = a star', 'Bird = a bird',
          'Cobweb = a cobweb', 'Heart = a heart', 'Fish = a fish', 'Tulip = a tulip', 'Moon = a moon'], 'the lacemaker who stitched {}'),
        list('lmthread', 'Saved from a cat', 'thing the cat wanted', 'saved {} from a cat', 'didn\'t save {} from a cat', ['Bobbin = a bobbin', 'Half a doily = half a doily', 'Paper pattern = a paper pattern', 'Thimble = a thimble', 'Pincushion = a pincushion',
          'Tape measure = a tape measure', 'Ball of thread = a ball of thread', 'Lampshade = a lampshade', 'Slipper = a slipper', 'Sandwich = a sandwich']),
        list('lmsold', 'Sold at', 'shop', 'sold work at {}', "didn't sell work at {}", ['Craft fair = a craft fair', 'Museum shop = a museum shop', 'Market = a market', 'Gallery = a gallery', 'Gift shop = a gift shop',
          'Town square = a town square', 'Hotel shop = a hotel shop', 'Bookshop = a bookshop', 'Garden centre = a garden centre', 'Station kiosk = a station kiosk'], 'the lacemaker who sold work at {}'),
      ] }));

    S.push(story({ id: 'strudelbakers', group: G3, title: 'The Strudel Bakers', personName: 'Baker', entity: 'baker', entities: 'bakers',
      intro: n => `${Cap(WORDS[n])} bakers made strudel in Budapest, Hungary, stretching the pastry so thin you could read a newspaper through it.`,
      anchor: C('sheets', 'Sheets of pastry', 2, 1, 'stretched', "didn't stretch", 'sheets of pastry', 'sheet of pastry'),
      lists: [
        list('sbrolled', 'Filling', 'filling', 'rolled up {}', "didn't roll up {}", ['Apple = apple', 'Cherry = cherry', 'Poppy seed = poppy seed', 'Sweet cheese = sweet cheese', 'Walnut = walnut',
          'Plum = plum', 'Pumpkin = pumpkin', 'Cabbage = cabbage', 'Apricot = apricot', 'Pear = pear'], 'the baker who rolled up {}'),
        list('sbdusted', 'Dusted with', 'topping', 'dusted on {}', "didn't dust on {}", ['Icing sugar = icing sugar', 'Cinnamon = cinnamon', 'Breadcrumbs = buttery breadcrumbs', 'Chocolate = grated chocolate', 'Vanilla sugar = vanilla sugar',
          'Lemon zest = lemon zest', 'Cocoa = cocoa', 'Almonds = flaked almonds', 'Honey = honey', 'Brown sugar = brown sugar'], 'the baker who dusted on {}'),
        list('sbdelivered', 'Delivered to', 'customer', 'delivered to {}', "didn't deliver to {}", ['Cafe = a cafe', 'Wedding = a wedding party', 'School fete = a school fete', 'Hotel = a hotel', 'Market = a market',
          'Office = an office', 'Birthday party = a birthday party', 'Restaurant = a restaurant', 'River boat = a river boat', 'Garden party = a garden party'], 'the baker who delivered to {}'),
      ] }));

    S.push(story({ id: 'roosterplates', group: G3, title: 'The Rooster Plate Painters', personName: 'Potter', entity: 'potter', entities: 'potters',
      intro: n => `${Cap(WORDS[n])} potters made painted plates in a village of potters in Romania, decorating them with roosters, fish and swirls.`,
      anchor: C('plates', 'Plates', 4, 2, 'glazed', "didn't glaze", 'plates', 'plate'),
      lists: [
        list('rpdrew', 'Picture', 'picture', 'drew {}', "didn't draw {}", ['Rooster = a rooster', 'Fish = a fish', 'Tree = a tree', 'Spiral = a spiral', 'Star = a star',
          'Wheat = an ear of wheat', 'Sun = a sun', 'Leaf = a leaf', 'Wave = a wave', 'Heart = a heart'], 'the potter who drew {}'),
        list('rpchose', 'Colours', 'colours', 'chose {}', "didn't choose {}", ['Brown and cream = brown and cream', 'Green and gold = green and gold', 'Blue and white = blue and white', 'Red and yellow = red and yellow', 'Black and red = black and red',
          'Ochre and blue = ochre and blue', 'Brown and green = brown and green', 'Cream and gold = cream and gold', 'Yellow and blue = yellow and blue', 'Orange and green = orange and green'], 'the potter who chose {}'),
        list('rptook', 'Took work to', 'shop', 'took work to {}', "didn't take work to {}", ['Roadside stall = a roadside stall', 'Market = a market', 'Gift shop = a gift shop', 'Craft fair = a craft fair', 'Museum = a museum',
          'Cafe = a cafe', 'Garden centre = a garden centre', 'Hotel = a hotel', 'Town square = a town square', 'Station = a station'], 'the potter who took work to {}'),
      ] }));

    // ---------- Bulgaria, Albania and North Macedonia (31-40) ----------
    const G4 = 'Bulgaria, Albania and North Macedonia';

    S.push(story({ id: 'rosevalley', group: G4, title: 'The Rose Valley',
      intro: n => `${childN(n)} spent an early morning in the Rose Valley of Bulgaria, picking the scented roses that are made into perfume.`,
      anchor: count({ id: 'baskets', name: 'Started', noun: 'time', start: 240, step: 15, fmt: TIME, say: TIME, who: 'started at {}', neg: "didn't start at {}", less: 'started earlier than', more: 'started later than',
        by: d => `started ${d} minutes later than` }),
      lists: [
        list('rvroses', 'Rose colour', 'rose', 'picked {} roses', "didn't pick {} roses", ['Pink', 'Red', 'White', 'Peach', 'Yellow', 'Coral', 'Cream', 'Lilac', 'Crimson', 'Orange']),
        list('rvtook', 'Took home', 'souvenir', 'took home {}', "didn't take home {}", ['Jam = a jar of jam', 'Soap = a bar of soap', 'Candle = a candle', 'Scented water = a bottle of scented water', 'Lip balm = a lip balm',
          'Sweets = a box of sweets', 'Postcard = a postcard', 'Fridge magnet = a fridge magnet', 'Pressed flower = a pressed flower', 'Tea = a packet of tea']),
        list('rvhat', 'Sneezed like', 'loud thing', 'sneezed as loudly as {}', 'didn\'t sneeze as loudly as {}', ['Trumpet = a trumpet', 'Donkey = a donkey', 'Steam train = a steam train', 'Elephant = an elephant', 'Foghorn = a foghorn',
          'Tractor = a tractor', 'Big drum = a big drum', 'Rooster = a rooster', 'Sea lion = a sea lion', 'Thunderclap = a thunderclap']),
      ] }));

    S.push(story({ id: 'rilalakes', group: G4, title: 'The Rila Lakes Hike',
      intro: n => `${childN(n)} hiked in the Rila mountains of Bulgaria, past a string of lakes that step down the mountainside one below another.`,
      anchor: C('waterfalls', 'Waterfalls', 2, 1, 'spotted', "didn't spot", 'waterfalls', 'waterfall'),
      lists: [
        list('rlleaned', 'Looked like', 'what the lakes looked like', 'said lakes looked like {}', 'didn\'t say lakes looked like {}', ['Teardrops', 'Kidney beans', 'Eyes', 'Footprints', 'Mirrors',
          'Puddles', 'Blue buttons', 'Soup bowls', 'Flying saucers', 'Broken plates']),
        list('rlalso', 'Also saw', 'sight', 'also saw {}', "didn't also see {}", ['Chamois = a chamois', 'Marmot = a marmot', 'Hawk = a hawk', 'Blue butterfly = a blue butterfly', 'Lizard = a lizard',
          'Eagle = an eagle', 'Frog = a frog', 'Ladybird = a ladybird', 'Gentian = a gentian', 'Wild horse = a wild horse']),
        list('rlate', 'Picnic', 'picnic', 'ate {} at the top', "didn't eat {} at the top", ['Cheese pastry = a cheese pastry', 'Yoghurt = a pot of yoghurt', 'Tomatoes = tomatoes', 'Peach = a peach', 'Cucumber = cucumber',
          'Boiled egg = a boiled egg', 'Flatbread = flatbread', 'Apple = an apple', 'Biscuits = biscuits', 'Honey sandwich = a honey sandwich']),
      ] }));

    S.push(story({ id: 'blacksea', group: G4, title: 'The Black Sea Beach',
      intro: n => `${childN(n)} spent a day on a long sandy beach on the Black Sea coast of Bulgaria, splashing in the warm shallow water.`,
      anchor: C('waves', 'Waves', 5, 5, 'jumped', "didn't jump", 'waves', 'wave'),
      lists: [
        list('bstowel', 'Buried up to', 'how deep they were buried', 'was buried up to {}', 'wasn\'t buried up to {}', ['Knees = the knees', 'Tummy = the tummy', 'Elbows = the elbows', 'Ankles = the ankles', 'Waist = the waist',
          'Hips = the hips', 'Toes = the toes', 'Wrists = the wrists', 'Shins = the shins', 'Belly button = the belly button']),
        list('bsbuilt', 'Built', 'sand model', 'built {}', "didn't build {}", ['Sand turtle = a sand turtle', 'Moat = a moat', 'Sand car = a sand car', 'Tunnel = a tunnel', 'Mermaid = a sand mermaid',
          'Volcano = a sand volcano', 'Fort = a sand fort', 'Racetrack = a racetrack', 'Pyramid = a sand pyramid', 'Snail = a sand snail']),
        list('bslolly', 'Ice lolly', 'ice lolly', 'licked {} ice lolly', "didn't lick {} ice lolly", ['Strawberry = a strawberry', 'Lemon = a lemon', 'Cola = a cola', 'Orange = an orange', 'Mango = a mango',
          'Cherry = a cherry', 'Watermelon = a watermelon', 'Pineapple = a pineapple', 'Blueberry = a blueberry', 'Lime = a lime']),
      ] }));

    S.push(story({ id: 'rivieraboat', group: G4, title: 'The Riviera Boat Trip',
      intro: n => `${childN(n)} took a boat trip along the Albanian Riviera, stopping to swim in little coves of clear turquoise water.`,
      anchor: C('coves', 'Coves', 2, 1, 'explored', "didn't explore", 'coves', 'cove'),
      lists: [
        list('rbsnorkel', 'Fish tickled', 'ticklish place', 'had {} tickled by a fish', 'didn\'t have {} tickled by a fish', ['Toe = a toe', 'Knee = a knee', 'Ear = an ear', 'Elbow = an elbow', 'Nose = a nose',
          'Thumb = a thumb', 'Heel = a heel', 'Tummy = a tummy', 'Chin = a chin', 'Shoulder = a shoulder']),
        list('rbspotted', 'Spotted', 'sea creature', 'spotted {}', "didn't spot {}", ['Octopus = an octopus', 'Starfish = a starfish', 'Sea bream = a sea bream', 'Sea urchin = a sea urchin', 'Crab = a crab',
          'Turtle = a turtle', 'Shoal = a silver shoal', 'Seahorse = a seahorse', 'Dolphin = a dolphin', 'Sea cucumber = a sea cucumber']),
        list('rblunch', 'Lunch', 'lunch', 'tucked into {}', "didn't tuck into {}", ['Grilled fish = grilled fish', 'Cheese pie = a cheese pie', 'Figs = figs', 'Tomato salad = a tomato salad', 'Watermelon = watermelon',
          'Olives = olives', 'Fresh bread = fresh bread', 'Yoghurt = yoghurt', 'Peach = a peach', 'Chips = chips']),
      ] }));

    S.push(story({ id: 'pebblebeach', group: G4, title: 'The Pebble Beach Day',
      intro: n => `${childN(n)} spent a day on a pebbly beach by Lake Ohrid in North Macedonia, a huge, deep, clear lake ringed by mountains.`,
      anchor: C('pebbles', 'Pebbles', 2, 1, 'skimmed', "didn't skim", 'pebbles', 'pebble'),
      lists: [
        list('pbpaddled', 'Paddled in', 'footwear', 'paddled in {}', "didn't paddle in {}", ['Jelly shoes = jelly shoes', 'Bare feet = bare feet', 'Sandals = sandals', 'Old trainers = old trainers', 'Water shoes = water shoes',
          'Flip-flops = flip-flops', 'Wellies = wellies', 'Socks = socks', 'Rubber boots = rubber boots', 'Beach shoes = beach shoes']),
        list('pbwatched', 'Also saw', 'sight', 'watched {}', "didn't watch {}", ['Swan = a swan', 'Rowing boat = a rowing boat', 'Duck = a duck', 'Fishing boat = a fishing boat', 'Kayak = a kayak',
          'Grebe = a grebe', 'Dragonfly = a dragonfly', 'Pedalo = a pedalo', 'Trout = a trout', 'Gull = a gull']),
        list('pbtreat', 'Treat', 'treat', 'enjoyed {}', "didn't enjoy {}", ['Doughnut = a doughnut', 'Ice cream = an ice cream', 'Pancake = a pancake', 'Melon slice = a melon slice', 'Grilled corn = grilled corn',
          'Popcorn = popcorn', 'Waffle = a waffle', 'Candyfloss = candyfloss', 'Lemonade = lemonade', 'Cherries = cherries']),
      ] }));

    S.push(story({ id: 'stonetowns', group: G4, title: 'The Hillside Stone Towns', personName: 'Town', entity: 'town', entities: 'towns', copula: 'is', ownNames: true,
      names: ['Almond Hill', 'Briarwall', 'Cypress Rise', 'Dovecote', 'Elmcrag', 'Fernhollow', 'Goldcrest', 'Hazelrise', 'Ivyrock', 'Jasper Ridge'],
      intro: n => `${Cap(WORDS[n])} old towns climb the steep hillsides of southern Albania, their white stone houses stacked one above another.`,
      anchor: H('squares', 'Squares', 2, 'little squares', 'little square', 'the town with {} little squares'),
      lists: [
        list('swroofs', 'Wakes up to', 'wake-up noise', 'wakes up to {}', 'doesn\'t wake up to {}', ['Town bell = a town bell', 'Donkey = a donkey', 'Baker\'s horn = a baker\'s horn', 'Rooster = a rooster', 'Squeaky cart = a squeaky cart',
          'Barking dog = a barking dog', 'Loud radio = a loud radio', 'Street sweeper = a street sweeper', 'Singing postman = a singing postman', 'Bleating goat = a bleating goat'], 'the town that wakes up to {}'),
        list('swknown', 'Known for', 'speciality', 'is known for {}', "isn't known for {}", ['Honey = honey', 'Figs = figs', 'Olives = olives', 'Walnuts = walnuts', 'Cheese = cheese',
          'Socks = woollen socks', 'Filigree = silver filigree', 'Mulberries = mulberries', 'Herbs = mountain herbs', 'Pomegranates = pomegranates'], 'the town known for {}'),
        list('swlanes', 'Lanes', 'lanes', 'boasts {} lanes', "doesn't boast {} lanes", ['Cobbled', 'Steep', 'Zigzag', 'Stepped', 'Narrow', 'Shady', 'Winding', 'Grassy', 'Sunny', 'Arched'], 'the town with {} lanes'),
      ] }));

    S.push(story({ id: 'blackseabays', group: G4, title: 'The Black Sea Bays', personName: 'Bay', entity: 'bay', entities: 'bays', copula: 'is', ownNames: true,
      names: ['Amber Bay', 'Bright Bay', 'Coral Bay', 'Dolphin Bay', 'Echo Bay', 'Feather Bay', 'Gentle Bay', 'Hazel Bay', 'Indigo Bay', 'Jasmine Bay'],
      intro: n => `${Cap(WORDS[n])} curving bays line the Black Sea coast of Bulgaria, each with soft sand and gentle waves.`,
      anchor: count({ id: 'jetties', name: 'Length', noun: 'length of beach', start: 200, step: 100, fmt: v => v + ' m', who: 'stretches {} metres', neg: "doesn't stretch {} metres", less: 'is shorter than', more: 'is longer than',
        by: d => `stretches ${d} metres further than`, subj: 'the bay that stretches {} metres' }),
      lists: [
        list('bysand', 'Sand', 'sand', 'glows with {} sand', "doesn't glow with {} sand", ['Golden', 'Pale', 'Silky', 'White', 'Shelly', 'Coarse', 'Pinkish', 'Fine', 'Warm', 'Silver'], 'the bay with {} sand'),
        list('bybacked', 'Backed by', 'backdrop', 'is backed by {}', "isn't backed by {}", ['Pine woods = pine woods', 'Cliffs = cliffs', 'Dunes = dunes', 'Vineyards = vineyards', 'Meadows = meadows',
          'Fig trees = fig trees', 'Hills = hills', 'Reeds = reeds', 'Orchards = orchards', 'Lavender = lavender'], 'the bay backed by {}'),
        list('bybuzzes', 'Busy with', 'visitors', 'buzzes with {}', "doesn't buzz with {}", ['Paddle boarders = paddle boarders', 'Kite flyers = kite flyers', 'Swimmers = swimmers', 'Sandcastles = sandcastle builders', 'Snorkellers = snorkellers',
          'Kayakers = kayakers', 'Volleyball = volleyball players', 'Sunbathers = sunbathers', 'Windsurfers = windsurfers', 'Rock poolers = rock poolers'], 'the bay that buzzes with {}'),
      ] }));

    S.push(story({ id: 'yoghurtmakers', group: G4, title: 'The Yoghurt Makers', personName: 'Maker', entity: 'maker', entities: 'makers',
      intro: n => `${Cap(WORDS[n])} dairy workers made thick creamy yoghurt in a mountain village in Bulgaria, leaving it to set overnight.`,
      anchor: C('pots', 'Pots', 10, 10, 'filled', "didn't fill", 'pots', 'pot'),
      lists: [
        list('ymapron', 'Milked', 'cow', 'milked {}', 'didn\'t milk {}', ['Buttercup = Buttercup', 'Duchess = Duchess', 'Thunder = Thunder', 'Pudding = Pudding', 'Bluebell = Bluebell',
          'Moonlight = Moonlight', 'Treacle = Treacle', 'Bossy Boots = Bossy Boots', 'Princess = Princess', 'Biscuit = Biscuit']),
        list('ymrecommended', 'Topping', 'topping', 'recommended {}', "didn't recommend {}", ['Honey = honey', 'Walnuts = walnuts', 'Cucumber = cucumber', 'Cherry jam = cherry jam', 'Granola = granola',
          'Berries = fresh berries', 'Figs = figs', 'Dill = dill', 'Mint = mint', 'Peach slices = peach slices'], 'the maker who recommended {}'),
        list('ymdrove', 'Drove to', 'customer', 'drove to {}', "didn't drive to {}", ['Cafe = a cafe', 'School = a school', 'Market = a market', 'Hotel = a hotel', 'Village shop = a village shop',
          'Bakery = a bakery', 'Restaurant = a restaurant', 'Ski lodge = a ski lodge', 'Campsite = a campsite', 'Hospital = a hospital'], 'the maker who drove to {}'),
      ] }));

    S.push(story({ id: 'byrekbakers', group: G4, title: 'The Byrek Bakers', personName: 'Baker', entity: 'baker', entities: 'bakers',
      intro: n => `${Cap(WORDS[n])} bakers made byrek, a flaky pie of paper-thin pastry, in a seaside town in Albania.`,
      anchor: C('pastries', 'Pastries', 10, 10, 'rolled', "didn't roll", 'pastries', 'pastry'),
      lists: [
        list('bpfilled', 'Filling', 'filling', 'filled a batch with {}', "didn't fill a batch with {}", ['Spinach = spinach', 'Cheese = cheese', 'Leek = leek', 'Pumpkin = pumpkin', 'Onion = onion',
          'Tomato = tomato', 'Nettles = nettles', 'Potato = potato', 'Minced meat = minced meat', 'Peppers = peppers'], 'the baker who filled a batch with {}'),
        list('bpshaped', 'Shape', 'shape', 'shaped {}', "didn't shape {}", ['Spiral = a spiral', 'Square = a square', 'Triangle = a triangle', 'Coil = a coil', 'Round = a round',
          'Crescent = a crescent', 'Fan = a fan', 'Pinwheel = a pinwheel', 'Parcel = a parcel', 'Plait = a plait'], 'the baker who shaped {}'),
        list('bpserved', 'Served from', 'stall', 'served customers from {}', "didn't serve customers from {}", ['Corner shop = a corner shop', 'Market stall = a market stall', 'Van = a van', 'Hatch = a hatch', 'Beach kiosk = a beach kiosk',
          'Bakery counter = a bakery counter', 'Bike cart = a bike cart', 'Cafe = a cafe', 'Ferry port = a ferry port', 'Bus stop = a bus stop'], 'the baker who served customers from {}'),
      ] }));

    S.push(story({ id: 'rugweavers', group: G4, title: 'The Rug Weavers', personName: 'Weaver', entity: 'weaver', entities: 'weavers',
      intro: n => `${Cap(WORDS[n])} weavers made bright woollen rugs on big wooden looms in a small town in Bulgaria.`,
      anchor: C('rugs', 'Rugs', 2, 1, 'finished', "didn't finish", 'rugs', 'rug'),
      lists: [
        list('rwadded', 'Pattern', 'pattern', 'added {}', "didn't add {}", ['Diamonds = diamonds', 'Stripes = stripes', 'Flowers = flowers', 'Birds = birds', 'Trees = trees',
          'Zigzags = zigzags', 'Stars = stars', 'Squares = squares', 'Leaves = leaves', 'Waves = waves'], 'the weaver who added {}'),
        list('rwwool', 'Wool', 'wool', 'chose {} wool', "didn't choose {} wool", ['Red', 'Mustard', 'Teal', 'Cream', 'Navy', 'Rust', 'Olive', 'Plum', 'Charcoal', 'Pink'], 'the weaver who chose {} wool'),
        list('rwsold', 'Sold to', 'buyer', 'sold work to {}', "didn't sell work to {}", ['Family = a family', 'Gallery = a gallery', 'Hotel = a hotel', 'School = a school', 'Museum = a museum',
          'Cafe = a cafe', 'Library = a library', 'Shop = a shop', 'Collector = a collector', 'Doctor = a doctor'], 'the weaver who sold work to {}'),
      ] }));

    // ---------- On the move (41-50) ----------
    const G5 = 'On the move';

    S.push(story({ id: 'danubecruise', group: G5, title: 'The Danube River Cruise',
      intro: n => `${childN(n)} sailed down the river Danube on a long river cruise boat, gliding past old towns, hills and vineyards.`,
      anchor: C('herons', 'Herons', 2, 1, 'spotted', "didn't spot", 'herons', 'heron'),
      lists: [
        list('dcslept', 'Cabin', 'cabin', 'slept in {}', "didn't sleep in {}", ['Porthole cabin = a porthole cabin', 'Top bunk = a top bunk', 'Deck cabin = a deck cabin', 'Family cabin = a family cabin', 'Bottom bunk = a bottom bunk',
          'Window cabin = a window cabin', 'Corner cabin = a corner cabin', 'Little cabin = a little cabin', 'Bow cabin = a bow cabin', 'Sofa bed = a sofa bed']),
        list('dcplayed', 'Deck game', 'game', 'played {}', "didn't play {}", ['Quoits = quoits', 'Giant chess = giant chess', 'Shuffleboard = shuffleboard', 'Cards = cards', 'Dominoes = dominoes',
          'Draughts = draughts', 'Snap = snap', 'Bingo = bingo', 'Charades = charades', 'I spy = I spy']),
        list('dcnibbled', 'Snack', 'snack', 'nibbled {}', "didn't nibble {}", ['Pastry = a pastry', 'Fruit salad = a fruit salad', 'Cheese plate = a cheese plate', 'Muffin = a muffin', 'Pretzel = a pretzel',
          'Grapes = grapes', 'Crackers = crackers', 'Cupcake = a cupcake', 'Biscuits = biscuits', 'Popcorn = popcorn']),
      ] }));

    S.push(story({ id: 'gorgeraft', group: G5, title: 'The Gorge Raft Ride',
      intro: n => `${childN(n)} floated down a river through a deep limestone gorge between Poland and Slovakia on a wooden raft, steered by grown-ups with long poles.`,
      anchor: C('bends', 'Bends', 2, 1, 'rounded', "didn't round", 'bends', 'bend'),
      lists: [
        list('grhat', 'Screamed like', 'scream', 'screamed like {}', 'didn\'t scream like {}', ['Kettle = a kettle', 'Piglet = a piglet', 'Seagull = a seagull', 'Opera singer = an opera singer', 'Whistle = a whistle',
          'Parrot = a parrot', 'Goat = a goat', 'Siren = a siren', 'Rusty hinge = a rusty hinge', 'Toddler = a toddler']),
        list('grspotted', 'Spotted', 'sight', 'spotted {}', "didn't spot {}", ['Dipper = a dipper', 'Trout = a trout', 'Footbridge = a footbridge', 'Kingfisher = a kingfisher', 'Heron = a heron',
          'Cave = a cave', 'Waterfall = a waterfall', 'Wagtail = a wagtail', 'Otter = an otter', 'Deer = a deer']),
        list('grsnack', 'Blamed', 'excuse for wet socks', 'blamed {} for wet socks', 'didn\'t blame {} for wet socks', ['Big splash = a big splash', 'Big brother = a big brother', 'Leaky raft = a leaky raft', 'Clumsy guide = a clumsy guide', 'Jumping fish = a jumping fish',
          'Rain cloud = a rain cloud', 'Wobbly log = a wobbly log', 'Naughty wave = a naughty wave', 'Duck = a duck', 'Hole in a boot = a hole in a boot']),
      ] }));

    S.push(story({ id: 'forestrailway', group: G5, title: 'The Forest Railway',
      intro: n => `${childN(n)} rode a little steam train up a forest valley in Romania, on a narrow railway once used to carry logs.`,
      anchor: C('bridges', 'Bridges', 2, 1, 'crossed', "didn't cross", 'bridges', 'bridge'),
      lists: [
        list('frsat', 'Whistle like', 'whistle noise', 'said train whistles sound like {}', 'didn\'t say train whistles sound like {}', ['Recorders', 'Geese', 'Boiling kettles', 'Angry parrots', 'Flutes',
          'Sea lions', 'Wolves', 'Baby brothers', 'Trumpets', 'Bagpipes']),
        list('frspotted', 'Spotted', 'sight', 'spotted {}', "didn't spot {}", ['Deer = a deer', 'Woodpecker = a woodpecker', 'Stream = a stream', 'Log pile = a log pile', 'Squirrel = a squirrel',
          'Waterfall = a waterfall', 'Owl = an owl', 'Fox = a fox', 'Butterfly = a butterfly', 'Mushrooms = mushrooms']),
        list('frate', 'Ate', 'food', 'ate {}', "didn't eat {}", ['Sausage = a sausage', 'Corn bread = corn bread', 'Plum cake = plum cake', 'Pickle = a pickle', 'Cheese pie = a cheese pie',
          'Apple = an apple', 'Doughnut = a doughnut', 'Soup = soup', 'Sandwich = a sandwich', 'Cherries = cherries']),
      ] }));

    S.push(story({ id: 'ambercoastride', group: G5, title: 'The Amber Coast Bike Ride',
      intro: n => `${childN(n)} cycled along the flat sandy coast of Latvia and Lithuania, through pine woods and fishing villages.`,
      anchor: C('km', 'Kilometres', 4, 2, 'pedalled', "didn't pedal", 'kilometres', 'kilometre'),
      lists: [
        list('acrode', 'In the basket', 'thing in the basket', 'carried {} in a bike basket', 'didn\'t carry {} in a bike basket', ['Amber lump = an amber lump', 'Sleepy puppy = a sleepy puppy', 'Wet towel = a wet towel', 'Football = a football', 'Bucket of shells = a bucket of shells',
          'Teddy = a teddy', 'Umbrella = an umbrella', 'Fishing rod = a fishing rod', 'Bunch of flowers = a bunch of flowers', 'Toy boat = a toy boat']),
        list('acstopped', 'Stopped at', 'stop', 'stopped at {}', "didn't stop at {}", ['Beach = a beach', 'Pine wood = a pine wood', 'Fishing village = a fishing village', 'Viewpoint = a viewpoint', 'Lighthouse = a lighthouse',
          'Cafe = a cafe', 'Harbour = a harbour', 'Dune = a dune', 'Smokehouse = a fish smokehouse', 'Playground = a playground']),
        list('actucked', 'Snack', 'snack', 'tucked into {}', "didn't tuck into {}", ['Smoked cheese = a smoked cheese', 'Strawberries = strawberries', 'Bun = a bun', 'Kefir = a bottle of kefir', 'Rye crackers = rye crackers',
          'Apple = an apple', 'Banana = a banana', 'Pancake = a pancake', 'Sandwich = a sandwich', 'Cherries = cherries']),
      ] }));

    S.push(story({ id: 'citytrams', group: G5, title: 'The City Tram Day',
      intro: n => `${childN(n)} spent a day riding the trams around Prague, Czechia, hopping on and off to see the sights.`,
      anchor: C('trams', 'Trams', 2, 1, 'rode', "didn't ride", 'trams', 'tram'),
      lists: [
        list('ctseat', 'Drivers are', 'secret job', 'thought drivers were secretly {}', 'didn\'t think drivers were secretly {}', ['Spies', 'Opera singers', 'Racing drivers', 'Wizards', 'Pirates',
          'Robots', 'Film stars', 'Kings', 'Clowns', 'Astronauts']),
        list('ctspotted', 'Spotted', 'sight', 'spotted {}', "didn't spot {}", ['River = a river', 'Bridge = a bridge', 'Street musician = a street musician', 'Big clock = a big clock', 'Statue = a statue',
          'Market = a market', 'Hill = a hill', 'Pigeon = a pigeon', 'Boat = a boat', 'Garden = a garden']),
        list('ctkept', 'Ticket kept in', 'pocket', 'kept a ticket in {}', "didn't keep a ticket in {}", ['Pocket = a pocket', 'Purse = a purse', 'Passport holder = a passport holder', 'Glove = a glove', 'Notebook = a notebook',
          'Wallet = a wallet', 'Backpack = a backpack', 'Lunchbox = a lunchbox', 'Hat band = a hat band', 'Sock = a sock']),
      ] }));

    S.push(story({ id: 'cruiseboats', group: G5, title: 'The River Cruise Boats', personName: 'Boat', entity: 'boat', entities: 'boats', copula: 'is', ownNames: true,
      names: ['Amber Star', 'Blue Heron', 'Clover Queen', 'Danube Duchess', 'Evening Swan', 'Fair Willow', 'Gentle Breeze', 'Hazel Belle', 'Iris Bloom', 'Jolly Otter'],
      intro: n => `${Cap(WORDS[n])} long river cruise boats sail up and down the river Danube, carrying passengers between old riverside towns.`,
      anchor: count({ id: 'decks', name: 'Cruise', noun: 'length of cruise', start: 3, step: 1, fmt: v => v + ' nights', who: 'takes {} nights', neg: "doesn't take {} nights", less: 'has a shorter cruise than', more: 'has a longer cruise than',
        by: d => `takes ${WORDS[d]} more night${s_(d)} than`, subj: 'the boat that takes {} nights' }),
      lists: [
        list('rcgleams', 'Jokes about', 'captain\'s joke', 'offers jokes about {}', 'doesn\'t offer jokes about {}', ['Fish', 'Anchors', 'Soup', 'Parrots', 'Socks',
          'Cows', 'Umbrellas', 'Pirates', 'Cheese', 'Seagulls'], 'the boat that offers jokes about {}'),
        list('rcfamous', 'Famous for', 'feature', 'is famous for {}', "isn't famous for {}", ['Sun terrace = a sun terrace', 'Paddle wheel = a paddle wheel', 'Glass lounge = a glass lounge', 'Tiny pool = a tiny pool', 'Rooftop garden = a rooftop garden',
          'Grand piano = a grand piano', 'Library = a library', 'Telescope = a telescope', 'Cinema = a little cinema', 'Spiral stairs = a spiral staircase'], 'the boat famous for {}'),
        list('rcsails', 'Sails past', 'scenery', 'sails past {}', "doesn't sail past {}", ['Vineyards = vineyards', 'River islands = river islands', 'Old towns = old towns', 'Forests = forests', 'Gorges = gorges',
          'Orchards = orchards', 'Fishing villages = fishing villages', 'Meadows = meadows', 'Cliffs = cliffs', 'Marshes = marshes'], 'the boat that sails past {}'),
      ] }));

    S.push(story({ id: 'steamengines', group: G5, title: 'The Little Steam Engines', personName: 'Engine', entity: 'engine', entities: 'engines', copula: 'is', ownNames: true,
      names: ['Acorn', 'Bracken', 'Chuffy', 'Dandy', 'Ember', 'Fizzwick', 'Gruffle', 'Hoppity', 'Inky', 'Jolly'],
      intro: n => `${Cap(WORDS[n])} little steam engines chug along narrow forest railways in the mountains of Romania and Slovakia.`,
      anchor: H('carriages', 'Carriages', 2, 'carriages', 'carriage', 'the engine with {} carriages'),
      lists: [
        list('sepainted', 'Held up by', 'hold-up', 'is held up by {}', 'isn\'t held up by {}', ['Cows', 'Tea breaks', 'Fallen leaves', 'Chatty guards', 'Snowdrifts',
          'Sleepy sheep', 'Lost hats', 'Picnics', 'Wild boar', 'Thick fog'], 'the engine held up by {}'),
        list('seruns', 'Runs through', 'scenery', 'runs through {}', "doesn't run through {}", ['Beech forest = a beech forest', 'Gorge = a gorge', 'Valley = a valley', 'Meadow = a meadow', 'Pine wood = a pine wood',
          'Village = a village', 'Tunnel = a tunnel', 'Orchard = an orchard', 'Rocky cutting = a rocky cutting', 'Hayfield = a hayfield'], 'the engine that runs through {}'),
        list('sewhistles', 'Whistle', 'whistle', 'whistles like {}', "doesn't whistle like {}", ['Owl = an owl', 'Kettle = a kettle', 'Goose = a goose', 'Trumpet = a trumpet', 'Blackbird = a blackbird',
          'Duck = a duck', 'Recorder = a recorder', 'Flute = a flute', 'Cuckoo = a cuckoo', 'Squeaky door = a squeaky door'], 'the engine that whistles like {}'),
      ] }));

    S.push(story({ id: 'raftpolers', group: G5, title: 'The Raft Polers', personName: 'Poler', entity: 'poler', entities: 'polers',
      intro: n => `${Cap(WORDS[n])} raft crews steered wooden rafts through a river gorge between Poland and Slovakia, pushing off the rocks with long poles.`,
      anchor: C('rafts', 'Rafts', 2, 1, 'steered', "didn't steer", 'rafts', 'raft'),
      lists: [
        list('rppole', 'Scooped up', 'thing in the water', 'scooped up {} for a passenger', 'didn\'t scoop up {} for a passenger', ['Hat = a hat', 'Phrase book = a phrase book', 'Left shoe = a left shoe', 'Lump of cheese = a lump of cheese', 'Camera = a camera',
          'Umbrella = an umbrella', 'Teddy = a teddy', 'Balloon = a balloon', 'Scarf = a scarf', 'Wig = a wig']),
        list('rptold', 'Told stories about', 'story', 'told stories about {}', "didn't tell stories about {}", ['Rocks = rocks', 'Birds = birds', 'Old floods = old floods', 'Fish = fish', 'Mountains = mountains',
          'Weather = the weather', 'Caves = caves', 'Bridges = bridges', 'Stars = stars', 'Smugglers = smugglers'], 'the poler who told stories about {}'),
        list('rpate', 'Dodged', 'thing in the way', 'dodged {}', 'didn\'t dodge {}', ['Sunken log = a sunken log', 'Sleepy duck = a sleepy duck', 'Whirlpool = a whirlpool', 'Fisherman = a fisherman', 'Swimmer = a swimmer',
          'Lost canoe = a lost canoe', 'Fallen tree = a fallen tree', 'Low branch = a low branch', 'Beaver dam = a beaver dam', 'Paddling cow = a paddling cow']),
      ] }));

    S.push(story({ id: 'stationmasters', group: G5, title: 'The Country Station Masters', personName: 'Stationmaster', entity: 'stationmaster', entities: 'stationmasters',
      intro: n => `${Cap(WORDS[n])} stationmasters looked after little country stations in Czechia, keeping them tidy and seeing every train safely away.`,
      anchor: C('trains', 'Trains', 2, 1, 'signalled', "didn't signal", 'trains', 'train'),
      lists: [
        list('smworked', 'Station by', 'setting', 'worked by {}', "didn't work by {}", ['Lake = a lake', 'River = a river', 'Forest = a forest', 'Hill = a hill', 'Vineyard = a vineyard',
          'Farm = a farm', 'Village green = a village green', 'Orchard = an orchard', 'Quarry = a quarry', 'Meadow = a meadow'], 'the stationmaster who worked by {}'),
        list('smkept', 'Platform has', 'platform feature', 'kept {} on the platform', "didn't keep {} on the platform", ['Flower tubs = flower tubs', 'Bird box = a bird box', 'Big clock = a big clock', 'Bench = a bench', 'Old lamp = an old lamp',
          'Hanging baskets = hanging baskets', 'Brass bell = a brass bell', 'Cat bed = a cat bed', 'Noticeboard = a noticeboard', 'Rain gauge = a rain gauge'], 'the stationmaster who kept {} on the platform'),
        list('smcap', 'Announced in', 'announcing voice', 'announced trains in {}', 'didn\'t announce trains in {}', ['Rhyme', 'Opera voice = an opera voice', 'Whisper = a whisper', 'Pirate voice = a pirate voice', 'Squeaky voice = a squeaky voice',
          'Robot voice = a robot voice', 'Song', 'Three languages', 'Slow motion', 'Sleepy voice = a sleepy voice']),
      ] }));

    S.push(story({ id: 'bikehire', group: G5, title: 'The Bike Hire Shops', personName: 'Owner', entity: 'owner', entities: 'owners',
      intro: n => `${Cap(WORDS[n])} shop owners hired out bicycles along the Baltic coast of Latvia, so visitors could ride the seaside cycle paths.`,
      anchor: C('bikes', 'Bikes', 10, 10, 'rented', "didn't rent", 'bikes', 'bike'),
      lists: [
        list('bhopened', 'Shop by', 'spot', 'opened by {}', "didn't open by {}", ['Beach = a beach', 'Harbour = a harbour', 'Station = a station', 'Campsite = a campsite', 'Pier = a pier',
          'Market = a market', 'Car park = a car park', 'Pine wood = a pine wood', 'Lighthouse = a lighthouse', 'Hotel = a hotel'], 'the owner who opened by {}'),
        list('bhalso', 'Also lent out', 'extra', 'also lent out {}', "didn't also lend out {}", ['Helmets = helmets', 'Child seats = child seats', 'Trailers = trailers', 'Baskets = baskets', 'Pumps = pumps',
          'Locks = locks', 'Maps = maps', 'Rain capes = rain capes', 'Lamps = lamps', 'Water bottles = water bottles'], 'the owner who also lent out {}'),
        list('bhsign', 'Shop sign', 'sign', 'hung up a sign showing {}', "didn't hang up a sign showing {}", ['Wheel = a wheel', 'Gull = a gull', 'Anchor = an anchor', 'Sun = a sun', 'Fish = a fish',
          'Bell = a bell', 'Star = a star', 'Shell = a shell', 'Wave = a wave', 'Pine tree = a pine tree'], 'the owner who hung up a sign showing {}'),
      ] }));

    return S;
  }
  // Case-number codes for these stories. FIXED FOREVER once published, like the ones in themes.js and packs 2 to 15: never change or reuse one.
  // A code mixes a letter and a digit (digits 2 to 9; never I, L, O or U), so a typed 0, 1, O, I or L can't be mistaken.
  const CODES = { bogboardwalk: 'P6', amberbeach: 'P7', greatdunes: 'P8', cluetrail: 'P9', storkcount: 'Q2', boglakes: 'Q3', pointytowers: 'Q4', fishsellers: 'Q5', amberpolishers: 'Q6', breadbakers: 'Q7',
    tatratrail: 'Q8', pierogiclass: 'Q9', bisonforest: 'R2', sandstonearches: 'R3', icecave: 'R4', spatowns: 'R5', hightarns: 'R6', waferbakers: 'R7', cottagedecorators: 'R8', sailingteachers: 'R9',
    thermalbaths: 'S2', balaton: 'S3', chimneycakes: 'S4', pelicantrip: 'S5', paprikafarm: 'S6', haymeadows: 'S7', danubeislands: 'S8', lacemakers: 'S9', strudelbakers: 'T2', roosterplates: 'T3',
    rosevalley: 'T4', rilalakes: 'T5', blacksea: 'T6', rivieraboat: 'T7', pebblebeach: 'T8', stonetowns: 'T9', blackseabays: 'V2', yoghurtmakers: 'V3', byrekbakers: 'V4', rugweavers: 'V5',
    danubecruise: 'V6', gorgeraft: 'V7', forestrailway: 'V8', ambercoastride: 'V9', citytrams: 'W2', cruiseboats: 'W3', steamengines: 'W4', raftpolers: 'W5', stationmasters: 'W6', bikehire: 'W7' };
  const api = { build, CODES };
  if (typeof module !== 'undefined' && module.exports) module.exports = api; else { root.LPPack16 = api; if (root.LPThemes && root.LPThemes.addPack) root.LPThemes.addPack(build(root.LPThemes.NAMES), CODES); }
}
LPPack16Factory(typeof self !== 'undefined' ? self : this);
