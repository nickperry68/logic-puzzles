/* Children's pack 15 (begun 14 Dec 2026): England - London, the seaside, the countryside, the North, on the move.
 * Same shape as engine/pack14.js. Outlines: project doc claude/children-pack-15-outlines.md.
 * In each group five stories have children in them (visitors, with the usual names) and five are about the place: invented
 * squares, coves, villages and so on, or grown-ups at work. Nothing real is measured or put in order; no clue may ever depend on
 * knowing a fact.
 * Nothing political: a news check on 14 Dec 2026 found protests in some towns over asylum hotels and a planned march in London,
 * nothing in the places used here. No town named that has been in the news for unrest. No royal palaces or royal family, no
 * churches, cathedrals or religious festivals, no football clubs or other teams. Only the odd cliche (one red double-decker bus,
 * one Yorkshire pudding).
 * Nothing frightening, no performing animals or animal rides (no donkey rides), no brands, named shops, theme parks, characters
 * or film and book settings.
 * A story about things brings its own invented names (ownNames). Those stories give every list and the ordering a subj so a clue
 * never says "the cove who".
 * An item is 'Grid name = how it reads in a clue' (left out: the grid name in lower case).
 * Wording: in one story the ordering and every list start with a different verb; no list sentence has "the", "it" or "them" before
 * the item; in an ordering sentence the number comes straight after a one-word verb; counts never start at 1. No n-tilde, no accents.
 * Case codes mix a letter and a digit (digits 2 to 9; never I, L, O or U), carrying on from pack 14.
 * Improved 15 Dec 2026 (claude/childrens-stories-checkup.md): plain colours, clothes and everyday snacks replaced, some orderings changed. List ids,
 * titles and codes are unchanged, so an old case number opens the same answer pattern in new words.
 */
// a named function, like the engine and themes, so index.html can hand the same code to its background worker
function LPPack15Factory(root) {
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
  // a time on the clock, in minutes since midnight or noon, as in packs 2, 3, 12 and 14
  const TIME = v => Math.floor(v / 60) + ':' + String(v % 60).padStart(2, '0');
  const clock = o => count({ id: o.id, name: o.name, noun: 'time', start: o.start, step: o.step, fmt: TIME, say: TIME, who: `${o.verb} at {}`, neg: `didn't ${o.base} at {}`,
    less: `${o.verb} earlier than`, more: `${o.verb} later than`, by: d => `${o.verb} ${d} minutes later than` });
  const placed = o => ({ id: o.id, name: o.name, noun: 'place in the order', values: n => Array.from({ length: n }, (_, i) => i + 1), fmt: ORD,
    who: v => `${o.verb} ${ORD(v)}`, neg: v => `didn't ${o.base} ${ORD(v)}`, less: `${o.verb} before`, more: `${o.verb} after`,
    by: d => d === 1 ? `${o.verb} straight after` : `${o.verb} ${WORDS[d]} places after` });

  function build(names) {
    // own: a story's own names. From the main list (period names) unless ownNames is set: then they are invented names of things
    const people = (label, own, ownNames) => ({ id: 'person', name: label, person: true, items: (own ? (ownNames ? own : names.filter(n => own.includes(n))) : names).map(n => ({ name: n, tags: [] })) });
    const story = o => Object.assign({ k: 4, italics: true, pack: 'Children 15', entity: 'child', entities: 'children', copula: 'was' }, o, { cats: [people(o.personName || 'Child', o.names, o.ownNames)].concat(o.lists) });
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
    // ---------- London (1-10) ----------
    const G1 = 'London';

    S.push(story({ id: 'museumsleepover', group: G1, title: 'The Museum Sleepover',
      intro: n => `${childN(n)} spent a night at a big museum in London, England, sleeping in sleeping bags under a huge model of a blue whale.`,
      anchor: C('galleries', 'Galleries', 2, 1, 'explored', "didn't explore", 'galleries', 'gallery'),
      lists: [
        list('mspyjamas', 'Pyjamas', 'pyjamas', 'wore {} pyjamas', "didn't wear {} pyjamas", ['Striped', 'Spotty', 'Starry', 'Dinosaur', 'Rocket',
          'Cloud', 'Checked', 'Flowery', 'Penguin', 'Rainbow']),
        list('mstorch', 'Goodnight to', 'one they said goodnight to', 'said goodnight to {}', 'didn\'t say goodnight to {}', ['Stuffed walrus = a stuffed walrus', 'Blue whale = a blue whale', 'Night guard = a night guard', 'Stone lion = a stone lion', 'Stuffed owl = a stuffed owl',
          'Suit of armour = a suit of armour', 'Teddy = a teddy', 'Marble statue = a marble statue', 'Friendly skeleton = a friendly skeleton', 'Toy robot = a toy robot']),
        list('msspotted', 'Spotted', 'exhibit', 'spotted {}', "didn't spot {}", ['Mammoth tusk = a mammoth tusk', 'Meteorite = a meteorite', 'Giant crystal = a giant crystal', 'Butterflies = a case of butterflies', 'Dodo = a model dodo',
          'Fossil fern = a fossil fern', 'Gold nugget = a gold nugget', 'Beetles = a box of beetles', 'Volcano = a model volcano', 'Giant egg = a giant egg']),
      ] }));

    S.push(story({ id: 'sciencemuseum', group: G1, title: 'The Science Museum Day',
      intro: n => `${childN(n)} spent a day at a science museum in London, England, pressing buttons, pulling levers and trying experiments.`,
      anchor: C('experiments', 'Experiments', 2, 1, 'tried', "didn't try", 'experiments', 'experiment'),
      lists: [
        list('smbuilt', 'Built', 'model', 'built {}', "didn't build {}", ['Paper bridge = a paper bridge', 'Straw rocket = a straw rocket', 'Circuit = a circuit', 'Robot = a cardboard robot', 'Cup tower = a tower of cups',
          'Foil boat = a foil boat', 'Kite = a kite', 'Catapult = a mini catapult', 'Pinhole camera = a pinhole camera', 'Marble run = a marble run']),
        list('smbadge', 'Badge', 'badge', 'pinned on {} badge', "didn't pin on {} badge", ['Atom = an atom', 'Planet = a planet', 'Magnet = a magnet', 'Lightning = a lightning', 'Star = a star',
          'Bulb = a light bulb', 'Gear = a gear', 'Wave = a wave', 'Moon = a moon', 'Microscope = a microscope']),
        list('smlunch', 'Lunch', 'lunch', 'ate {} for lunch', "didn't eat {} for lunch", ['Sandwich = a sandwich', 'Jacket potato = a jacket potato', 'Pasta = pasta', 'Soup = soup', 'Sausage roll = a sausage roll',
          'Wrap = a wrap', 'Pizza = a slice of pizza', 'Salad = a salad', 'Hot dog = a hot dog', 'Quiche = quiche']),
      ] }));

    S.push(story({ id: 'foodtrail', group: G1, title: 'The Street Market Food Trail',
      intro: n => `${childN(n)} wandered through a busy food market by the river in London, England, nibbling something from every stall.`,
      anchor: count({ id: 'stalls', name: 'Spent', noun: 'price', start: 4, step: 1, fmt: v => '£' + v, who: 'spent {} pounds', neg: "didn't spend {} pounds", less: 'spent less than', more: 'spent more than', by: d => `spent ${WORDS[d]} pound${s_(d)} more than` }),
      lists: [
        list('ftsampled', 'Sampled', 'food', 'sampled {}', "didn't sample {}", ['Cheese = cheese', 'Olives = olives', 'Sourdough = sourdough bread', 'Doughnut = a doughnut', 'Brownie = a brownie',
          'Scotch egg = a Scotch egg', 'Paella = paella', 'Dumpling = a dumpling', 'Honey = honey', 'Fudge = fudge']),
        list('ftdrank', 'Free taste for', 'way to win a free taste', 'won free tastes with {}', 'didn\'t win free tastes with {}', ['Joke = a joke', 'Handstand = a handstand', 'Magic trick = a magic trick', 'Big smile = a big smile', 'Riddle = a riddle',
          'Silly dance = a silly dance', 'Polite bow = a polite bow', 'Robot voice = a robot voice', 'Short song = a short song', 'Tongue twister = a tongue twister']),
        list('fttook', 'Took home', 'buy', 'took home {}', "didn't take home {}", ['Jam = a jar of jam', 'Loaf = a loaf', 'Pie = a pie', 'Cake = a cake', 'Cheddar = a wedge of cheddar',
          'Apples = a bag of apples', 'Flowers = some flowers', 'Muffins = muffins', 'Chutney = a jar of chutney', 'Biscuits = biscuits']),
      ] }));

    S.push(story({ id: 'cityfarm', group: G1, title: 'The City Farm',
      intro: n => `${childN(n)} visited a little farm right in the middle of London, England, with goats, pigs and ducks among the tall buildings.`,
      anchor: C('animals', 'Animals', 2, 1, 'fed', "didn't feed", 'animals', 'animal'),
      lists: [
        list('cfpatted', 'Patted', 'animal patted', 'patted {}', "didn't pat {}", ['Goat = a goat', 'Pig = a pig', 'Donkey = a donkey', 'Sheep = a sheep', 'Pony = a pony',
          'Rabbit = a rabbit', 'Guinea pig = a guinea pig', 'Calf = a calf', 'Alpaca = an alpaca', 'Lamb = a lamb']),
        list('cfwellies', 'Sat in', 'muddy accident', 'sat in {}', 'didn\'t sit in {}', ['Puddle = a puddle', 'Water trough = a water trough', 'Muddy patch = a muddy patch', 'Wheelbarrow = a wheelbarrow', 'Flower pot = a flower pot',
          'Feed bucket = a feed bucket', 'Duck pond = a duck pond', 'Cabbage patch = a cabbage patch', 'Cowpat = a cowpat', 'Compost heap = a compost heap']),
        list('cfcollected', 'Collected', 'thing collected', 'collected {}', "didn't collect {}", ['Eggs = eggs', 'Hay = hay', 'Feathers = feathers', 'Apples = apples', 'Leaves = leaves',
          'Carrots = carrots', 'Straw = straw', 'Pine cones = pine cones', 'Acorns = acorns', 'Conkers = conkers']),
      ] }));

    S.push(story({ id: 'botanicgardens', group: G1, title: 'The Botanic Gardens Day',
      intro: n => `${childN(n)} explored the huge botanic gardens at Kew, in London, England, wandering through glasshouses full of jungle plants.`,
      anchor: C('glasshouses', 'Glasshouses', 2, 1, 'visited', "didn't visit", 'glasshouses', 'glasshouse'),
      lists: [
        list('bgfound', 'Found', 'plant', 'found {}', "didn't find {}", ['Giant lily pad = a giant lily pad', 'Cactus = a cactus', 'Banana plant = a banana plant', 'Orchid = an orchid', 'Fern = a fern',
          'Pitcher plant = a pitcher plant', 'Palm = a palm', 'Bonsai = a bonsai tree', 'Cocoa tree = a cocoa tree', 'Bamboo = bamboo']),
        list('bgnotebook', 'Invented', 'made-up plant', 'invented {}', 'didn\'t invent {}', ['Sock tree = a sock tree', 'Toffee bush = a toffee bush', 'Singing cabbage = a singing cabbage', 'Pizza plant = a pizza plant', 'Sneezing daisy = a sneezing daisy',
          'Pencil tree = a pencil tree', 'Custard lily = a custard lily', 'Tickling ivy = a tickling ivy', 'Jelly bean vine = a jelly bean vine', 'Shouting turnip = a shouting turnip']),
        list('bgsnack', 'Jumped at', 'surprise', 'jumped at {}', 'didn\'t jump at {}', ['Sprinkler = a sudden sprinkler', 'Falling leaf = a falling leaf', 'Frog = a frog', 'Hissing pipe = a hissing pipe', 'Peacock = a peacock',
          'Loud sneeze = a loud sneeze', 'Slamming door = a slamming door', 'Rolling coconut = a rolling coconut', 'Robin = a robin', 'Squeaky trolley = a squeaky trolley']),
      ] }));

    S.push(story({ id: 'londonsquares', group: G1, title: 'The London Squares', personName: 'Square', entity: 'square', entities: 'squares', copula: 'is', ownNames: true,
      names: ['Ashgrove Square', 'Bellwood Square', 'Chestnut Square', 'Dorrington Square', 'Elmhurst Square', 'Fairfield Square', 'Greenway Square', 'Hollybush Square', 'Ivyleaf Square', 'Juniper Square'],
      intro: n => `${Cap(WORDS[n])} leafy garden squares hide among the tall terraced houses of London, England, each with railings round a little park.`,
      anchor: H('benches', 'Benches', 2, 'benches', 'bench', 'the square with {} benches'),
      lists: [
        list('lqboasts', 'Boasts', 'feature', 'boasts {}', "doesn't boast {}", ['Fountain = a fountain', 'Bandstand = a bandstand', 'Sundial = a sundial', 'Pond = a pond', 'Rose garden = a rose garden',
          'Playground = a playground', 'Tennis court = a tennis court', 'Tea kiosk = a tea kiosk', 'Hedge maze = a hedge maze', 'Bird bath = a bird bath'], 'the square that boasts {}'),
        list('lqshaded', 'Shaded by', 'trees', 'is shaded by {}', "isn't shaded by {}", ['Plane trees = plane trees', 'Oaks = oaks', 'Lime trees = lime trees', 'Beeches = beeches', 'Cherry trees = cherry trees',
          'Magnolias = magnolias', 'Sycamores = sycamores', 'Willows = willows', 'Birches = birches', 'Maples = maples'], 'the square shaded by {}'),
        list('lqwelcomes', 'Welcomes', 'visitors', 'welcomes {}', "doesn't welcome {}", ['Dog walkers = dog walkers', 'Joggers = joggers', 'Painters = painters', 'Picnickers = picnickers', 'Readers = readers',
          'Office workers = office workers', 'Chess players = chess players', 'Students = students', 'Birdwatchers = birdwatchers', 'Musicians = musicians'], 'the square that welcomes {}'),
      ] }));

    S.push(story({ id: 'coveredmarkets', group: G1, title: 'The Covered Markets', personName: 'Market', entity: 'market', entities: 'markets', copula: 'is', ownNames: true,
      names: ['Archway Market', 'Brass Market', 'Clocktower Market', 'Dome Market', 'Ember Market', 'Fanlight Market', 'Gaslight Market', 'Hammer Market', 'Iron Market', 'Jasmine Market'],
      intro: n => `${Cap(WORDS[n])} old covered markets stand in the streets of London, England, under tall glass roofs held up by painted iron. They all open very early in the morning.`,
      anchor: count({ id: 'entrances', name: 'Opens', noun: 'opening time', start: 240, step: 30, fmt: TIME, say: TIME, who: 'opens at {}', neg: "doesn't open at {}", less: 'opens earlier than', more: 'opens later than', by: d => `opens ${d} minutes later than`, subj: 'the market that opens at {}' }),
      lists: [
        list('cmsells', 'Sells', 'goods', 'sells {}', "doesn't sell {}", ['Flowers = flowers', 'Cheese = cheese', 'Fish = fish', 'Bread = bread', 'Antiques = antiques',
          'Old books = old books', 'Spices = spices', 'Hats = hats', 'Toys = toys', 'Sweets = sweets'], 'the market that sells {}'),
        list('cmpainted', 'Cats sleep on', 'place cats sleep', 'lets cats sleep on {}', 'doesn\'t let cats sleep on {}', ['Weighing scales', 'Old piano = an old piano', 'Till = a till', 'Velvet cushion = a velvet cushion', 'Barrel = a barrel',
          'Doormat = a doormat', 'Flour sacks', 'Newspapers', 'Wobbly stool = a wobbly stool', 'Shelf = a shelf'], 'the market that lets cats sleep on {}'),
        list('cmbusker', 'Busker plays', 'instrument', 'hosts a busker with {}', "doesn't host a busker with {}", ['Guitar = a guitar', 'Violin = a violin', 'Accordion = an accordion', 'Trumpet = a trumpet', 'Flute = a flute',
          'Harp = a harp', 'Banjo = a banjo', 'Saxophone = a saxophone', 'Drum = a drum', 'Cello = a cello'], 'the market with a busker playing {}'),
      ] }));

    S.push(story({ id: 'parkkeepers', group: G1, title: 'The Park Keepers', personName: 'Keeper', entity: 'keeper', entities: 'keepers',
      intro: n => `${Cap(WORDS[n])} park keepers looked after the big green parks of London, England, sweeping paths and tending the flower beds.`,
      anchor: C('beds', 'Flower beds', 2, 1, 'planted', "didn't plant", 'flower beds', 'flower bed'),
      lists: [
        list('pkgrew', 'Grew', 'flower', 'grew {}', "didn't grow {}", ['Tulips = tulips', 'Daffodils = daffodils', 'Roses = roses', 'Pansies = pansies', 'Marigolds = marigolds',
          'Geraniums = geraniums', 'Lavender = lavender', 'Sunflowers = sunflowers', 'Dahlias = dahlias', 'Snapdragons = snapdragons'], 'the keeper who grew {}'),
        list('pkcart', 'Fished out', 'thing in the pond', 'fished {} out of a pond', 'didn\'t fish {} out of a pond', ['Welly = a welly', 'Toy yacht = a toy yacht', 'Shopping trolley = a shopping trolley', 'Straw hat = a straw hat', 'Kite = a kite',
          'Football = a football', 'Umbrella = an umbrella', 'Deckchair = a deckchair', 'Rubber duck = a rubber duck', 'Skateboard = a skateboard']),
        list('pkhelped', 'Helped', 'visitor', 'helped {}', "didn't help {}", ['Tourist = a tourist', 'Jogger = a jogger', 'Dog walker = a dog walker', 'Cyclist = a cyclist', 'Grandad = a grandad',
          'Painter = a painter', 'Family = a family', 'Student = a student', 'Photographer = a photographer', 'Picnicker = a picnicker'], 'the keeper who helped {}'),
      ] }));

    S.push(story({ id: 'pieandmash', group: G1, title: 'The Pie and Mash Cooks', personName: 'Cook', entity: 'cook', entities: 'cooks',
      intro: n => `${Cap(WORDS[n])} cooks ran old pie and mash shops in the East End of London, England, serving steaming plates at marble counters.`,
      anchor: C('pies', 'Pies', 20, 10, 'sold', "didn't sell", 'pies', 'pie'),
      lists: [
        list('pmside', 'On the side', 'side', 'added {} on the side', "didn't add {} on the side", ['Mushy peas = mushy peas', 'Parsley sauce = parsley sauce', 'Gravy = gravy', 'Beans = beans', 'Carrots = carrots',
          'Cabbage = cabbage', 'Chips = chips', 'Pickled onions = pickled onions', 'Crusty bread = crusty bread', 'Salad = salad'], 'the cook who added {} on the side'),
        list('pmtiles', 'Called customers', 'name for customers', 'called customers {}', 'didn\'t call customers {}', ['Guv = "guv"', 'Duck = "duck"', 'Poppet = "poppet"', 'Sunshine = "sunshine"', 'Petal = "petal"',
          'Captain = "captain"', 'Champ = "champ"', 'Pumpkin = "pumpkin"', 'Flower = "flower"', 'Your Highness = "Your Highness"']),
        list('pmpudding', 'Pudding', 'pudding', 'served {} for pudding', "didn't serve {} for pudding", ['Apple crumble = apple crumble', 'Roly-poly = jam roly-poly', 'Rice pudding = rice pudding', 'Treacle tart = treacle tart', 'Custard tart = custard tart',
          'Bread pudding = bread pudding', 'Jam sponge = jam sponge', 'Trifle = trifle', 'Ice cream = ice cream', 'Eton mess = Eton mess'], 'the cook who served {} for pudding'),
      ] }));

    S.push(story({ id: 'propmakers', group: G1, title: 'The Theatre Prop Makers', personName: 'Maker', entity: 'maker', entities: 'makers',
      intro: n => `${Cap(WORDS[n])} prop makers worked behind the scenes at a theatre in London, England, building everything the actors carry on stage.`,
      anchor: C('props', 'Props', 2, 1, 'finished', "didn't finish", 'props', 'prop'),
      lists: [
        list('ptcreated', 'Created', 'prop', 'created {}', "didn't create {}", ['Teapot = a giant teapot', 'Lantern = a lantern', 'Clock = a clock', 'Treasure chest = a treasure chest', 'Umbrella = an umbrella',
          'Magic lamp = a magic lamp', 'Crown = a crown', 'Telescope = a telescope', 'Birdcage = a birdcage', 'Suitcase = a suitcase'], 'the maker who created {}'),
        list('ptpaint', 'Recycled', 'thing recycled', 'recycled {}', 'didn\'t recycle {}', ['Egg boxes', 'Yoghurt pots', 'Old curtain = an old curtain', 'Bicycle wheel = a bicycle wheel', 'Tin cans',
          'Broom handle = a broom handle', 'Cardboard tubes', 'Bottle tops', 'Tennis ball = a tennis ball', 'Washing-up bowl = a washing-up bowl']),
        list('ptshow', 'Show', 'show', 'worked on {}', "didn't work on {}", ['Musical = a musical', 'Pantomime = a pantomime', 'Comedy = a comedy', 'Ballet = a ballet', 'Opera = an opera',
          'Puppet show = a puppet show', 'Magic show = a magic show', 'Mystery = a mystery play', 'Fairy tale = a fairy tale play', 'Circus = a circus show'], 'the maker who worked on {}'),
      ] }));

    // ---------- The seaside (11-20) ----------
    const G2 = 'The seaside';

    S.push(story({ id: 'lifeboatvisit', group: G2, title: 'The Lifeboat Station Visit',
      intro: n => `${childN(n)} visited a lifeboat station on the coast of Cornwall, England, where volunteer crews launch big orange boats to help people at sea.`,
      anchor: C('boats', 'Boats', 2, 1, 'boarded', "didn't board", 'boats', 'boat'),
      lists: [
        list('lvtried', 'Tried on', 'kit', 'tried on {}', "didn't try on {}", ['Helmet = a helmet', 'Life jacket = a life jacket', 'Boots = boots', 'Gloves = gloves', 'Goggles = goggles',
          'Waterproofs = waterproofs', 'Headset = a headset', 'Harness = a harness', 'Wellies = wellies', 'Beanie = a beanie']),
        list('lvlearned', 'Learned', 'skill', 'learned {}', "didn't learn {}", ['Knots = knot tying', 'Flag signals = flag signals', 'Morse code = Morse code', 'Radio talk = radio talk', 'First aid = first aid',
          'Map reading = map reading', 'Rope throwing = rope throwing', 'Weather watching = weather watching', 'Tide tables = tide tables', 'Boat parts = boat parts']),
        list('lvbought', 'Asked', 'question', 'asked {}', 'didn\'t ask {}', ['Who steers = "who steers"', 'Is it cold = "is it cold"', 'Are you wet = "are you wet"', 'What\'s for tea = "what\'s for tea"', 'Is it bumpy = "is it bumpy"',
          'Do fish wave = "do fish wave"', 'Where do you nap = "where do you nap"', 'Can boats sneeze = "can boats sneeze"', 'Do you like fish = "do you like fish"', 'Is that a whale = "is that a whale"']),
      ] }));

    S.push(story({ id: 'crabbing', group: G2, title: 'The Crabbing Contest',
      intro: n => `${childN(n)} dangled crab lines off a harbour wall in Norfolk, England, then counted their catch before letting every crab go.`,
      anchor: C('crabs', 'Crabs', 3, 1, 'caught', "didn't catch", 'crabs', 'crab'),
      lists: [
        list('crbait', 'Bait', 'bait', 'baited a line with {}', "didn't bait a line with {}", ['Bacon = bacon', 'Sardines = sardines', 'Ham = ham', 'Chicken = chicken', 'Squid = squid',
          'Sausage = sausage', 'Mussels = mussels', 'Prawns = prawns', 'Fish heads = fish heads', 'Cheese = cheese']),
        list('crbucket', 'Chased crabs past', 'thing crabs ran past', 'chased crabs past {}', 'didn\'t chase crabs past {}', ['Lobster pot = a lobster pot', 'Fish stall = a fish stall', 'Sleeping dog = a sleeping dog', 'Bench = a bench', 'Grandad = a grandad',
          'Postbox = a postbox', 'Lifebelt = a lifebelt', 'Pushchair = a pushchair', 'Phone box = a phone box', 'Coil of rope = a coil of rope']),
        list('crlicked', 'Ice cream', 'ice cream', 'licked {} ice cream', "didn't lick {} ice cream", ['Vanilla = a vanilla', 'Strawberry = a strawberry', 'Mint = a mint', 'Chocolate = a chocolate', 'Toffee = a toffee',
          'Lemon = a lemon', 'Honeycomb = a honeycomb', 'Cookie = a cookie', 'Raspberry = a raspberry', 'Bubblegum = a bubblegum']),
      ] }));

    S.push(story({ id: 'pastyclass', group: G2, title: 'The Pasty Making Class',
      intro: n => `${childN(n)} rolled out pastry and crimped the edges at a pasty making class in a Cornish fishing village, England.`,
      anchor: C('pasties', 'Pasties', 2, 1, 'baked', "didn't bake", 'pasties', 'pasty'),
      lists: [
        list('pcfilling', 'Filling', 'filling', 'chose {} filling', "didn't choose {} filling", ['Beef = a beef', 'Cheese and onion = a cheese and onion', 'Chicken = a chicken', 'Vegetable = a vegetable', 'Lamb = a lamb',
          'Apple = an apple', 'Bean = a bean', 'Mushroom = a mushroom', 'Pumpkin = a pumpkin', 'Leek = a leek']),
        list('pcapron', 'Marked with', 'mark on the pastry', 'marked pasties with {}', 'didn\'t mark pasties with {}', ['Star = a star', 'Smiley face = a smiley face', 'Fish = a fish', 'Wonky heart = a wonky heart', 'Anchor = an anchor',
          'Moon = a moon', 'Thumbprint = a thumbprint', 'Crab = a crab', 'Snail = a snail', 'Tiny boat = a tiny boat']),
        list('pcafter', 'Went off to', 'place', 'went off to {}', "didn't go off to {}", ['Harbour = a harbour', 'Rock pool = a rock pool', 'Lighthouse = a lighthouse', 'Ice cream shop = an ice cream shop', 'Playground = a playground',
          'Gift shop = a gift shop', 'Clifftop = a clifftop', 'Cove = a cove', 'Fudge shop = a fudge shop', 'Bookshop = a bookshop']),
      ] }));

    S.push(story({ id: 'beachhut', group: G2, title: 'The Beach Hut Holiday',
      intro: n => `${childN(n)} spent a summer week at a row of brightly painted beach huts by the sea in Dorset, England.`,
      anchor: C('days', 'Days on the beach', 2, 1, 'spent', "didn't spend", 'days', 'day'),
      lists: [
        list('bhhut', 'Hut', 'hut', 'stayed in {} hut', "didn't stay in {} hut", COLA),
        list('bhbuilt', 'Built', 'sand model', 'built {}', "didn't build {}", ['Sandcastle = a sandcastle', 'Moat = a moat', 'Sand dragon = a sand dragon', 'Sand car = a sand car', 'Dam = a dam',
          'Mermaid = a sand mermaid', 'Turtle = a sand turtle', 'Fort = a fort', 'Volcano = a sand volcano', 'Boat = a sand boat']),
        list('bhplayed', 'Played', 'game', 'played {}', "didn't play {}", ['Frisbee = frisbee', 'Cricket = cricket', 'Volleyball = volleyball', 'Rounders = rounders', 'Catch = catch',
          'Swingball = swingball', 'Boules = boules', 'Football = football', 'Tag = tag', 'Badminton = badminton']),
      ] }));

    S.push(story({ id: 'bodyboarding', group: G2, title: 'The Bodyboard Day',
      intro: n => `${childN(n)} spent a breezy day bodyboarding on a big sandy beach in Cornwall, England, riding the waves back to the shore.`,
      anchor: C('waves', 'Waves', 3, 1, 'caught', "didn't catch", 'waves', 'wave'),
      lists: [
        list('bbboard', 'Sand in', 'place with sand in', 'found sand in {}', 'didn\'t find sand in {}', ['Ear = an ear', 'Sandwich = a sandwich', 'Sock = a sock', 'Swim bag = a swim bag', 'Towel = a towel',
          'Purse = a purse', 'Sun hat = a sun hat', 'Lunch box = a lunch box', 'Comic = a comic', 'Ponytail = a ponytail']),
        list('bbvest', 'Washed up by', 'place they washed up', 'washed up beside {}', 'didn\'t wash up beside {}', ['Sandcastle = a sandcastle', 'Sleepy seagull = a sleepy seagull', 'Crab = a crab', 'Deckchair = a deckchair', 'Lifeguard = a lifeguard',
          'Big wet dog = a big wet dog', 'Picnic rug = a picnic rug', 'Surprised swimmer = a surprised swimmer', 'Rock pool = a rock pool', 'Lost flip-flop = a lost flip-flop']),
        list('bbwarmed', 'Warmed up with', 'warm food', 'warmed up with {}', "didn't warm up with {}", ['Hot chocolate = hot chocolate', 'Tomato soup = tomato soup', 'Tea = tea', 'Pasty = a pasty', 'Hot dog = a hot dog',
          'Chips = chips', 'Toast = toast', 'Porridge = porridge', 'Doughnut = a doughnut', 'Noodles = noodles']),
      ] }));

    S.push(story({ id: 'seasidepiers', group: G2, title: 'The Seaside Piers', personName: 'Pier', entity: 'pier', entities: 'piers', copula: 'is', ownNames: true,
      names: ['Anchor Pier', 'Breakwater Pier', 'Coral Pier', 'Dolphin Pier', 'Esplanade Pier', 'Flagstaff Pier', 'Gull Pier', 'Harbourlight Pier', 'Ironwork Pier', 'Jetstream Pier'],
      intro: n => `${Cap(WORDS[n])} long old piers stretch out over the sea from the beaches of England, each lined with lamps and little kiosks.`,
      anchor: count({ id: 'kiosks', name: 'Length', noun: 'length', start: 200, step: 50, fmt: v => v + ' m', who: 'reaches {} metres out to sea', neg: "doesn't reach {} metres out to sea", less: 'is shorter than', more: 'is longer than',
        by: d => `is ${d} metres longer than`, subj: 'the pier that reaches {} metres out to sea' }),
      lists: [
        list('spends', 'Ends in', 'end', 'ends in {}', "doesn't end in {}", ['Theatre = a theatre', 'Cafe = a cafe', 'Bandstand = a bandstand', 'Fishing deck = a fishing deck', 'Lookout = a lookout',
          'Tea room = a tea room', 'Carousel = a carousel', 'Helter-skelter = a helter-skelter', 'Telescope = a telescope', 'Sun terrace = a sun terrace'], 'the pier that ends in {}'),
        list('spsells', 'Sells', 'treat', 'sells {}', "doesn't sell {}", ['Candyfloss = candyfloss', 'Doughnuts = doughnuts', 'Rock = sticks of rock', 'Ice cream = ice cream', 'Chips = chips',
          'Popcorn = popcorn', 'Fudge = fudge', 'Crepes = crepes', 'Toffee apples = toffee apples', 'Whelks = whelks'], 'the pier that sells {}'),
        list('split', 'Prize', 'prize', 'gives {} as a prize', 'doesn\'t give {} as a prize', ['Plastic ring = a plastic ring', 'Rubber spider = a rubber spider', 'Tiny teddy = a tiny teddy', 'Tin whistle = a tin whistle', 'Bouncy ball = a bouncy ball',
          'Paper crown = a paper crown', 'Toy trumpet = a toy trumpet', 'Joke nose = a joke nose', 'Pink comb = a pink comb', 'Squeaky mouse = a squeaky mouse'], 'the pier that gives {} as a prize'),
      ] }));

    S.push(story({ id: 'cornishcoves', group: G2, title: 'The Cornish Coves', personName: 'Cove', entity: 'cove', entities: 'coves', copula: 'is', ownNames: true,
      names: ['Amberley Cove', 'Brightsand Cove', 'Cobble Cove', 'Driftstone Cove', 'Eddy Cove', 'Fernhill Cove', 'Gorse Cove', 'Hidden Cove', 'Inkcap Cove', 'Jackdaw Cove'],
      intro: n => `${Cap(WORDS[n])} little coves hide between the cliffs of Cornwall, England, each with a curve of golden sand and clear green water.`,
      anchor: H('caves', 'Caves', 2, 'caves', 'cave', 'the cove with {} caves'),
      lists: [
        list('ccvisited', 'Visited by', 'wildlife', 'is visited by {}', "isn't visited by {}", ['Seals = seals', 'Dolphins = dolphins', 'Puffins = puffins', 'Choughs = choughs', 'Gannets = gannets',
          'Crabs = crabs', 'Otters = otters', 'Oystercatchers = oystercatchers', 'Kittiwakes = kittiwakes', 'Cormorants = cormorants'], 'the cove visited by {}'),
        list('ccreached', 'Reached by', 'way down', 'can be reached by {}', "can't be reached by {}", ['Steps = steep steps', 'Cliff path = a cliff path', 'Boat = boat', 'Ladder = a ladder', 'Tunnel = a tunnel',
          'Slipway = a slipway', 'Lane = a winding lane', 'Footbridge = a footbridge', 'Stepping stones = stepping stones', 'Rope rail = a rope rail'], 'the cove reached by {}'),
        list('ccboasts', 'Boasts', 'feature', 'boasts {}', "doesn't boast {}", ['Waterfall = a waterfall', 'Rock arch = a rock arch', 'Shipwreck = an old shipwreck', 'Rock pools = rock pools', 'Beach cafe = a beach cafe',
          'Surf shack = a surf shack', 'Lifeguard hut = a lifeguard hut', 'Sea stack = a sea stack', 'Fishing hut = a fishing hut', 'Blowhole = a blowhole'], 'the cove that boasts {}'),
      ] }));

    S.push(story({ id: 'rockmakers', group: G2, title: 'The Seaside Rock Makers', personName: 'Maker', entity: 'maker', entities: 'makers',
      intro: n => `${Cap(WORDS[n])} rock makers worked in a sweet shop on the seafront in Blackpool, England, rolling long sticks of rock with letters running all the way through.`,
      anchor: C('sticks', 'Sticks', 20, 10, 'rolled', "didn't roll", 'sticks', 'stick'),
      lists: [
        list('rmflavour', 'Flavour', 'flavour', 'mixed {} flavour', "didn't mix {} flavour", ['Mint = a mint', 'Strawberry = a strawberry', 'Lemon = a lemon', 'Aniseed = an aniseed', 'Cherry = a cherry',
          'Banana = a banana', 'Raspberry = a raspberry', 'Bubblegum = a bubblegum', 'Toffee = a toffee', 'Apple = an apple'], 'the maker who mixed {} flavour'),
        list('rmstripes', 'Stripes', 'stripe colour', 'added {} stripes', "didn't add {} stripes", COLN, 'the maker who added {} stripes'),
        list('rmletters', 'Letters', 'word', 'spelled out {}', "didn't spell out {}", ['Hello = HELLO', 'Seaside = SEASIDE', 'Sunshine = SUNSHINE', 'Holiday = HOLIDAY', 'Happy days = HAPPY DAYS',
          'Love = LOVE', 'Ahoy = AHOY', 'Splash = SPLASH', 'Smile = SMILE', 'Paddle = PADDLE'], 'the maker who spelled out {}'),
      ] }));

    S.push(story({ id: 'deckchairs', group: G2, title: 'The Deckchair Attendants', personName: 'Attendant', entity: 'attendant', entities: 'attendants',
      intro: n => `${Cap(WORDS[n])} attendants looked after rows of striped deckchairs on a long sandy beach in Devon, England, from early morning until sunset.`,
      anchor: C('chairs', 'Deckchairs', 20, 10, 'unfolded', "didn't unfold", 'deckchairs', 'deckchair'),
      lists: [
        list('dacap', 'Trapped', 'thing trapped', 'trapped {} in a deckchair', 'didn\'t trap {} in a deckchair', ['Tie = a tie', 'Newspaper = a newspaper', 'Sandwich = a sandwich', 'Sleeve = a sleeve', 'Beach ball = a beach ball',
          'Towel = a towel', 'Ice lolly = an ice lolly', 'Balloon = a balloon', 'Scarf = a scarf', 'Kite = a kite']),
        list('dahelped', 'Helped', 'beachgoer', 'helped {}', "didn't help {}", ['Grandma = a grandma', 'Family = a family', 'Surfer = a surfer', 'Toddler = a toddler', 'Tourist = a tourist',
          'Couple = a couple', 'Painter = a painter', 'Dog walker = a dog walker', 'Teacher = a teacher', 'Student = a student'], 'the attendant who helped {}'),
        list('dafound', 'Found in the sand', 'lost thing', 'found {} in the sand', "didn't find {} in the sand", ['Sunglasses = sunglasses', 'Spade = a spade', 'Book = a book', 'Sun hat = a sun hat', 'Sandal = a sandal',
          'Frisbee = a frisbee', 'Key = a key', 'Bucket = a bucket', 'Watch = a watch', 'Teddy = a teddy'], 'the attendant who found {} in the sand'),
      ] }));

    S.push(story({ id: 'lobsterfishers', group: G2, title: 'The Lobster Fishers', personName: 'Fisher', entity: 'fisher', entities: 'fishers',
      intro: n => `${Cap(WORDS[n])} fishers worked from a little harbour in Devon, England, setting pots for lobsters and crabs along the rocks.`,
      anchor: clock({ id: 'pots', name: 'Set off', start: 270, step: 15, verb: 'set off', base: 'set off' }),
      lists: [
        list('lfboat', 'In a lobster pot', 'surprise in a pot', 'found {} in a lobster pot', 'didn\'t find {} in a lobster pot', ['Old boot = an old boot', 'Teapot = a teapot', 'Starfish = a starfish', 'Rusty key = a rusty key', 'Bottle message = a message in a bottle',
          'Brass bell = a brass bell', 'Odd glove = an odd glove', 'Alarm clock = an alarm clock', 'Wooden spoon = a wooden spoon', 'Pair of glasses = a pair of glasses']),
        list('lfspotted', 'Spotted', 'sea animal', 'spotted {}', "didn't spot {}", ['Seal = a seal', 'Dolphin = a dolphin', 'Gannet = a gannet', 'Puffin = a puffin', 'Porpoise = a porpoise',
          'Gull = a gull', 'Cormorant = a cormorant', 'Heron = a heron', 'Tern = a tern', 'Kittiwake = a kittiwake'], 'the fisher who spotted {}'),
        list('lfflask', 'Grumbled about', 'grumble', 'grumbled about {}', 'didn\'t grumble about {}', ['Cold toes', 'Wet socks', 'Fog', 'Early mornings', 'Soggy toast',
          'Tangled rope', 'Rain', 'Smelly bait', 'Noisy engines', 'Big waves']),
      ] }));

    // ---------- The countryside (21-30) ----------
    const G3 = 'The countryside';

    S.push(story({ id: 'lambing', group: G3, title: 'The Lambing Day',
      intro: n => `${childN(n)} helped out at lambing time on a farm in the Cotswolds, England, where the fields are full of wobbly new lambs.`,
      anchor: C('lambs', 'Lambs', 2, 1, 'fed', "didn't feed", 'lambs', 'lamb'),
      lists: [
        list('lbnamed', 'Named a lamb', 'lamb name', 'named a lamb {}', "didn't name a lamb {}", ['Snowy = Snowy', 'Biscuit = Biscuit', 'Pickle = Pickle', 'Muffin = Muffin', 'Puddle = Puddle',
          'Clover = Clover', 'Button = Button', 'Toffee = Toffee', 'Sprout = Sprout', 'Bramble = Bramble']),
        list('lbwellies', 'Lambs asleep in', 'sleeping place', 'found lambs asleep in {}', 'didn\'t find lambs asleep in {}', ['Wheelbarrow = a wheelbarrow', 'Cardboard box = a cardboard box', 'Laundry basket = a laundry basket', 'Farmer\'s hat = a farmer\'s hat', 'Tractor cab = a tractor cab',
          'Dog\'s bed = a dog\'s bed', 'Armchair = an armchair', 'Wooden crate = a wooden crate', 'Doll\'s pram = a doll\'s pram', 'Sunny corner = a sunny corner']),
        list('lbjob', 'Job', 'job', 'helped with {}', "didn't help with {}", ['Mucking out = mucking out', 'Fresh straw = fresh straw', 'Weighing = weighing', 'Troughs = filling troughs', 'Gate = mending a gate',
          'Eggs = collecting eggs', 'Sweeping = sweeping', 'Hay bales = stacking hay bales', 'Buckets = washing buckets', 'Ewes = checking ewes']),
      ] }));

    S.push(story({ id: 'newforest', group: G3, title: 'The New Forest Picnic',
      intro: n => `${childN(n)} had a picnic in the New Forest, England, where ponies wander freely across the heath and along the lanes.`,
      anchor: C('ponies', 'Ponies', 3, 1, 'counted', "didn't count", 'ponies', 'pony'),
      lists: [
        list('nfspotted', 'Also spotted', 'animal', 'spotted {}', "didn't spot {}", ['Deer = a deer', 'Donkey = a donkey', 'Pig = a pig', 'Cow = a cow', 'Squirrel = a squirrel',
          'Woodpecker = a woodpecker', 'Buzzard = a buzzard', 'Rabbit = a rabbit', 'Butterfly = a butterfly', 'Heron = a heron']),
        list('nfrug', 'Shooed from', 'thing the ponies wanted', 'shooed ponies away from {}', 'didn\'t shoo ponies away from {}', ['Picnic rug = a picnic rug', 'Pushchair = a pushchair', 'Map = a map', 'Rucksack = a rucksack', 'Straw hat = a straw hat',
          'Napkin = a napkin', 'Paper plate = a paper plate', 'Cool box = a cool box', 'Kite = a kite', 'Folding chair = a folding chair']),
        list('nfate', 'Ate', 'picnic food', 'ate {}', "didn't eat {}", ['Sausage rolls = sausage rolls', 'Sandwiches = sandwiches', 'Scotch eggs = Scotch eggs', 'Pork pie = a pork pie', 'Strawberries = strawberries',
          'Crisps = crisps', 'Cheese = cheese and crackers', 'Quiche = quiche', 'Cupcake = a cupcake', 'Apple = an apple']),
      ] }));

    S.push(story({ id: 'pickyourown', group: G3, title: 'The Pick Your Own Farm',
      intro: n => `${childN(n)} spent a sunny morning at a pick-your-own farm in Kent, England, filling punnets along the rows.`,
      anchor: C('punnets', 'Punnets', 2, 1, 'filled', "didn't fill", 'punnets', 'punnet'),
      lists: [
        list('pypicked', 'Picked', 'fruit', 'picked {}', "didn't pick {}", ['Strawberries = strawberries', 'Raspberries = raspberries', 'Blackberries = blackberries', 'Gooseberries = gooseberries', 'Cherries = cherries',
          'Plums = plums', 'Redcurrants = redcurrants', 'Blueberries = blueberries', 'Tayberries = tayberries', 'Rhubarb = rhubarb']),
        list('pyhat', 'Dripped juice on', 'juicy accident', 'dripped juice on {}', 'didn\'t drip juice on {}', ['Clean shirt = a clean shirt', 'Farm dog = a farm dog', 'Car seat = a car seat', 'Farmer = a farmer', 'Tractor = a tractor',
          'Teddy = a teddy', 'White sock = a white sock', 'Elbow = an elbow', 'Phone = a phone', 'Baby brother = a baby brother']),
        list('pytreat', 'Farm shop treat', 'treat', 'had {} at the farm shop', "didn't have {} at the farm shop", ['Ice cream = ice cream', 'Scone = a scone', 'Lemonade = lemonade', 'Jam tart = a jam tart', 'Smoothie = a smoothie',
          'Flapjack = a flapjack', 'Milkshake = a milkshake', 'Shortbread = shortbread', 'Crumble = crumble', 'Brownie = a brownie']),
      ] }));

    S.push(story({ id: 'bluebellwood', group: G3, title: 'The Bluebell Wood Walk',
      intro: n => `${childN(n)} walked through a bluebell wood in Hertfordshire, England, where a carpet of blue flowers spreads under the trees every spring.`,
      anchor: C('squirrels', 'Squirrels', 2, 1, 'spotted', "didn't spot", 'squirrels', 'squirrel'),
      lists: [
        list('bwheard', 'Heard', 'bird', 'heard {}', "didn't hear {}", ['Cuckoo = a cuckoo', 'Woodpecker = a woodpecker', 'Owl = an owl', 'Robin = a robin', 'Blackbird = a blackbird',
          'Wren = a wren', 'Thrush = a thrush', 'Pigeon = a pigeon', 'Chiffchaff = a chiffchaff', 'Jay = a jay']),
        list('bwfound', 'Found', 'find', 'found {}', "didn't find {}", ['Feather = a feather', 'Pine cone = a pine cone', 'Acorn = an acorn', 'Fern = a fern', 'Toadstool = a toadstool',
          'Snail shell = a snail shell', 'Forked stick = a forked stick', 'Moss = moss', 'Beetle = a beetle', 'Old nest = an old nest']),
        list('bwboots', 'Made for fairies', 'thing made for fairies', 'made fairies {}', 'didn\'t make fairies {}', ['Bark house = a bark house', 'Soft bed = a soft bed', 'Twig ladder = a twig ladder', 'Leaf boat = a leaf boat', 'Stone table = a stone table',
          'Tiny swing = a tiny swing', 'Petal carpet = a petal carpet', 'Mud oven = a mud oven', 'Stick bridge = a stick bridge', 'Grass hammock = a grass hammock']),
      ] }));

    S.push(story({ id: 'villagecricket', group: G3, title: 'The Village Cricket Match',
      intro: n => `${childN(n)} joined in a friendly cricket match on a village green in Sussex, England, with a big picnic tea halfway through.`,
      anchor: C('runs', 'Runs', 3, 1, 'scored', "didn't score", 'runs', 'run'),
      lists: [
        list('vcfielded', 'Fielded', 'fielding spot', 'fielded {}', "didn't field {}", ['Oak tree = under an oak tree', 'Pavilion = near a pavilion', 'Pond = by a pond', 'Hedge = by a hedge', 'Bench = near a bench',
          'Gate = by a gate', 'Sight screen = by a sight screen', 'Scoreboard = by a scoreboard', 'Ice cream van = near an ice cream van', 'Roller = by a roller']),
        list('vccap', 'Hit balls into', 'unlucky landing place', 'hit balls into {}', 'didn\'t hit balls into {}', ['Teapot = a teapot', 'Flower bed = a flower bed', 'Umpire\'s hat = an umpire\'s hat', 'Picnic basket = a picnic basket', 'Cow field = a cow field',
          'Tuba = a tuba', 'Wheelbarrow = a wheelbarrow', 'Bucket = a bucket', 'Trifle = a trifle', 'Rose bush = a rose bush']),
        list('vctea', 'Teatime', 'tea', 'ate {} at teatime', "didn't eat {} at teatime", ['Cucumber = cucumber sandwiches', 'Sponge cake = sponge cake', 'Scones = scones', 'Sausage rolls = sausage rolls', 'Egg = egg sandwiches',
          'Jam tarts = jam tarts', 'Flapjack = flapjack', 'Fruit cake = fruit cake', 'Lemon drizzle = lemon drizzle cake', 'Shortbread = shortbread']),
      ] }));

    S.push(story({ id: 'thatchedvillages', group: G3, title: 'The Thatched Villages', personName: 'Village', entity: 'village', entities: 'villages', copula: 'is', ownNames: true,
      names: ['Applecombe', 'Bramblewick', 'Cherrybrook', 'Dimbleford', 'Elderfield', 'Foxley', 'Goosemoor', 'Hazelbury', 'Ivingdon', 'Juniper Hill'],
      intro: n => `${Cap(WORDS[n])} sleepy villages sit among the fields of the Cotswolds, England, full of honey-coloured stone cottages with thatched roofs. They all entered a contest to find the prettiest village.`,
      anchor: Object.assign(placed({ id: 'ponds', name: 'Contest', verb: 'came', base: 'come' }), { noun: 'contest place', subj: v => `the village that came ${ORD(v)}` }),
      lists: [
        list('tvboasts', 'Boasts', 'feature', 'boasts {}', "doesn't boast {}", ['Tea room = a tea room', 'Post office = a post office', 'Village shop = a village shop', 'Bakery = a bakery', 'Blacksmith = a blacksmith',
          'Water mill = a water mill', 'Stone bridge = a stone bridge', 'Cricket green = a cricket green', 'Ford = a ford', 'Toy shop = a toy shop'], 'the village that boasts {}'),
        list('tvknown', 'Known for', 'speciality', 'is known for {}', "isn't known for {}", ['Honey = honey', 'Roses = roses', 'Cheese = cheese', 'Wool = wool', 'Plums = plums',
          'Lavender = lavender', 'Pies = pies', 'Scarecrows = scarecrows', 'Tall hedges = tall hedges', 'Sunflowers = sunflowers'], 'the village known for {}'),
        list('tvdoors', 'Doors', 'door colour', 'paints its doors {}', "doesn't paint its doors {}", COLN, 'the village that paints its doors {}'),
      ] }));

    S.push(story({ id: 'chalkhills', group: G3, title: 'The Chalk Hills', personName: 'Hill', entity: 'hill', entities: 'hills', copula: 'is', ownNames: true,
      names: ['Acre Hill', 'Barrow Hill', 'Cowslip Hill', 'Dancer Hill', 'Eyebright Hill', 'Fairmile Hill', 'Gallop Hill', 'Harebell Hill', 'Inkberry Hill', 'Jessop Hill'],
      intro: n => `${Cap(WORDS[n])} rolling chalk hills rise above the farmland of southern England, covered in short grass and wild flowers.`,
      anchor: H('footpaths', 'Footpaths', 2, 'footpaths', 'footpath', 'the hill with {} footpaths'),
      lists: [
        list('chtopped', 'Topped by', 'top', 'is topped by {}', "isn't topped by {}", ['Windmill = a windmill', 'Beech clump = a beech clump', 'Trig point = a trig point', 'Bench = a wooden bench', 'Hill fort = an old hill fort',
          'Flagpole = a flagpole', 'Barn = a barn', 'Sheepfold = a sheepfold', 'Water tower = a water tower', 'Dew pond = a dew pond'], 'the hill topped by {}'),
        list('chechoes', 'Echoes with', 'bird', 'echoes with {}', "doesn't echo with {}", ['Skylarks = skylarks', 'Buzzards = buzzards', 'Red kites = red kites', 'Kestrels = kestrels', 'Yellowhammers = yellowhammers',
          'Linnets = linnets', 'Jackdaws = jackdaws', 'Rooks = rooks', 'Pheasants = pheasants', 'Partridges = partridges'], 'the hill that echoes with {}'),
        list('chshelters', 'Shelters', 'animal', 'shelters {}', "doesn't shelter {}", ['Sheep = sheep', 'Hares = hares', 'Rabbits = rabbits', 'Deer = deer', 'Badgers = badgers',
          'Foxes = foxes', 'Butterflies = butterflies', 'Cows = cows', 'Ponies = ponies', 'Stoats = stoats'], 'the hill that shelters {}'),
      ] }));

    S.push(story({ id: 'applepressers', group: G3, title: 'The Apple Juice Pressers', personName: 'Presser', entity: 'presser', entities: 'pressers',
      intro: n => `${Cap(WORDS[n])} pressers worked in an orchard barn in Somerset, England, squeezing baskets of apples into fresh juice.`,
      anchor: C('bottles', 'Bottles', 20, 10, 'filled', "didn't fill", 'bottles', 'bottle'),
      lists: [
        list('apapples', 'Apples', 'apple', 'pressed {} apples', "didn't press {} apples", ['Russet = russet', 'Bramley = Bramley', 'Pippin = pippin', 'Crab = crab', 'Cooking = cooking',
          'Eating = eating', 'Sweet = sweet', 'Sharp = sharp', 'Windfall = windfall', 'Golden = golden'], 'the presser who pressed {} apples'),
        list('apbasket', 'Strained through', 'strainer', 'strained juice through {}', 'didn\'t strain juice through {}', ['Clean tights', 'Pillowcase = a pillowcase', 'Sieve = a sieve', 'Old curtain = an old curtain', 'Tea towel = a tea towel',
          'Straw hat = a straw hat', 'Tennis racket = a tennis racket', 'Fishing net = a fishing net', 'Clean sock = a clean sock', 'Colander = a colander']),
        list('apsold', 'Sold juice to', 'buyer', 'sold juice to {}', "didn't sell juice to {}", ['Farm shop = a farm shop', 'Cafe = a cafe', 'School = a school', 'Market = a market', 'Bakery = a bakery',
          'Deli = a deli', 'Hotel = a hotel', 'Village shop = a village shop', 'Garden centre = a garden centre', 'Tea room = a tea room'], 'the presser who sold juice to {}'),
      ] }));

    S.push(story({ id: 'hedgelayers', group: G3, title: 'The Hedge Layers', personName: 'Hedger', entity: 'hedger', entities: 'hedgers',
      intro: n => `${Cap(WORDS[n])} hedgers worked along the country lanes of Warwickshire, England, weaving old hedges into thick living fences for birds to nest in.`,
      anchor: C('gaps', 'Gaps', 2, 1, 'patched', "didn't patch", 'gaps', 'gap'),
      lists: [
        list('hltool', 'Tool', 'tool', 'worked with {}', "didn't work with {}", ['Billhook = a billhook', 'Axe = an axe', 'Saw = a saw', 'Mallet = a mallet', 'Shears = shears',
          'Loppers = loppers', 'Spade = a spade', 'Sledgehammer = a sledgehammer', 'Wheelbarrow = a wheelbarrow', 'Rake = a rake'], 'the hedger who worked with {}'),
        list('hlwove', 'Wove', 'hedge plant', 'wove {}', "didn't weave {}", ['Hawthorn = hawthorn', 'Hazel = hazel', 'Blackthorn = blackthorn', 'Holly = holly', 'Beech = beech',
          'Elder = elder', 'Dogwood = dogwood', 'Willow = willow', 'Field maple = field maple', 'Hornbeam = hornbeam'], 'the hedger who wove {}'),
        list('hlspotted', 'Spotted', 'wildlife', 'spotted {}', "didn't spot {}", ['Robin = a robin', 'Wren = a wren', 'Hedgehog = a hedgehog', 'Dormouse = a dormouse', 'Blackbird = a blackbird',
          'Rabbit = a rabbit', 'Pheasant = a pheasant', 'Field mouse = a field mouse', 'Yellowhammer = a yellowhammer', 'Fox = a fox'], 'the hedger who spotted {}'),
      ] }));

    S.push(story({ id: 'cheesemakers', group: G3, title: 'The Cheddar Cheesemakers', personName: 'Cheesemaker', entity: 'cheesemaker', entities: 'cheesemakers',
      intro: n => `${Cap(WORDS[n])} cheesemakers worked on dairy farms near Cheddar, England, stirring big vats of milk and wrapping cheeses in cloth. Then they waited months for the cheese to be ready.`,
      anchor: count({ id: 'wheels', name: 'Waited', noun: 'time', start: 6, step: 3, fmt: v => v + ' months', who: 'waited {} months', neg: "didn't wait {} months", less: 'waited less time than', more: 'waited longer than', by: d => `waited ${d} months longer than` }),
      lists: [
        list('cmcloth', 'Smelled of', 'smell', 'said cheddar smelled of {}', 'didn\'t say cheddar smelled of {}', ['Old wellies', 'Wet dog = wet dog', 'Football boots', 'Grandad\'s socks = Grandad\'s socks', 'Damp hay',
          'Old books', 'Toasted nuts', 'Buttery popcorn', 'Cowshed = a cowshed', 'Muddy trainers']),
        list('cmstored', 'Stored in', 'store', 'stored cheese in {}', "didn't store cheese in {}", ['Cave = a cave', 'Cellar = a cellar', 'Barn = a barn', 'Larder = a larder', 'Shed = a shed',
          'Dairy = a dairy', 'Store room = a store room', 'Pantry = a pantry', 'Cool room = a cool room', 'Stone hut = a stone hut'], 'the cheesemaker who stored cheese in {}'),
        list('cmtasted', 'Tasted with', 'accompaniment', 'tasted cheese with {}', "didn't taste cheese with {}", ['Grapes = grapes', 'Apple slices = apple slices', 'Crackers = crackers', 'Chutney = chutney', 'Bread = bread',
          'Celery = celery', 'Pickles = pickles', 'Oatcakes = oatcakes', 'Honey = honey', 'Walnuts = walnuts'], 'the cheesemaker who tasted cheese with {}'),
      ] }));

    // ---------- The North (31-40) ----------
    const G4 = 'The North';

    S.push(story({ id: 'fellwalk', group: G4, title: 'The Fell Walk',
      intro: n => `${childN(n)} climbed a grassy fell in the Lake District, England, stopping to look down on the shining lakes below.`,
      anchor: C('stiles', 'Stiles', 2, 1, 'crossed', "didn't cross", 'stiles', 'stile'),
      lists: [
        list('fwspotted', 'Spotted', 'animal', 'spotted {}', "didn't spot {}", ['Red squirrel = a red squirrel', 'Fell sheep = a fell sheep', 'Buzzard = a buzzard', 'Raven = a raven', 'Hare = a hare',
          'Deer = a deer', 'Peregrine = a peregrine', 'Fell pony = a fell pony', 'Kestrel = a kestrel', 'Lizard = a lizard']),
        list('fwrucksack', 'Chased downhill', 'runaway thing', 'chased {} downhill', 'didn\'t chase {} downhill', ['Runaway hat = a runaway hat', 'Map = a map', 'Glove = a glove', 'Scarf = a scarf', 'Umbrella = an umbrella',
          'Frisbee = a frisbee', 'Hanky = a hanky', 'Paper bag = a paper bag', 'Football = a football', 'Cushion = a cushion']),
        list('fwshared', 'Shared at the top', 'snack', 'shared {} at the top', "didn't share {} at the top", ['Mint cake = mint cake', 'Sandwiches = sandwiches', 'Flapjack = flapjack', 'Apples = apples', 'Chocolate = chocolate',
          'Crisps = crisps', 'Tea = tea from a flask', 'Gingerbread = gingerbread', 'Cheese rolls = cheese rolls', 'Banana = a banana']),
      ] }));

    S.push(story({ id: 'barnstay', group: G4, title: 'The Dales Barn Stay',
      intro: n => `${childN(n)} stayed in an old stone barn in the Yorkshire Dales, England, surrounded by green fields and dry stone walls.`,
      anchor: C('nights', 'Nights', 2, 1, 'spent', "didn't spend", 'nights', 'night'),
      lists: [
        list('bsslept', 'Slept', 'bed', 'slept {}', "didn't sleep {}", ['Top bunk = in a top bunk', 'Bottom bunk = in a bottom bunk', 'Hayloft = in a hayloft', 'Camp bed = on a camp bed', 'Sofa bed = on a sofa bed',
          'Window = by a window', 'Hammock = in a hammock', 'Attic = in an attic', 'Fireside = by a fireside', 'Den = in a den of cushions']),
        list('bswalked', 'Walked to', 'place', 'walked to {}', "didn't walk to {}", ['Waterfall = a waterfall', 'Village shop = a village shop', 'Stone bridge = a stone bridge', 'Tea room = a tea room', 'Castle ruin = a castle ruin',
          'Viaduct = a viaduct', 'Cave = a cave', 'Tarn = a tarn', 'Farm = a farm', 'Hilltop = a hilltop']),
        list('bsplayed', 'Played', 'game', 'played {}', "didn't play {}", ['Snap = snap', 'Dominoes = dominoes', 'Charades = charades', 'Chess = chess', 'Draughts = draughts',
          'Cards = cards', 'I spy = I spy', 'Ludo = ludo', 'Hide and seek = hide and seek', 'Marbles = marbles']),
      ] }));

    S.push(story({ id: 'romanwall', group: G4, title: 'The Roman Wall Walk',
      intro: n => `${childN(n)} walked along the old Roman wall that crosses the hills of Northumberland, England, stopping at the ruins of forts and turrets.`,
      anchor: C('turrets', 'Turrets', 2, 1, 'explored', "didn't explore", 'turrets', 'turret'),
      lists: [
        list('rwspotted', 'Spotted', 'animal', 'spotted {}', "didn't spot {}", ['Sheep = a sheep', 'Cow = a cow', 'Curlew = a curlew', 'Lapwing = a lapwing', 'Hare = a hare',
          'Kestrel = a kestrel', 'Rabbit = a rabbit', 'Skylark = a skylark', 'Pheasant = a pheasant', 'Crow = a crow']),
        list('rwpretended', 'Pretended to be', 'job', 'pretended to be {}', "didn't pretend to be {}", ['Cook = a Roman cook', 'Baker = a Roman baker', 'Builder = a Roman builder', 'Merchant = a Roman merchant', 'Doctor = a Roman doctor',
          'Scribe = a Roman scribe', 'Messenger = a Roman messenger', 'Farmer = a Roman farmer', 'Engineer = a Roman engineer', 'Potter = a Roman potter']),
        list('rwboots', 'Dug up', 'thing dug up', 'dug up {} in a sandpit', 'didn\'t dig up {} in a sandpit', ['Pot handle = a pot handle', 'Pretend coin = a pretend coin', 'Comb = a comb', 'Brooch = a brooch', 'Spoon = a spoon',
          'Oil lamp = an oil lamp', 'Broken tile = a broken tile', 'Button = a button', 'Bracelet = a bracelet', 'Toy chariot = a toy chariot']),
      ] }));

    S.push(story({ id: 'showcave', group: G4, title: 'The Show Cave Trip',
      intro: n => `${childN(n)} went underground at a show cave in the Peak District, England, where coloured lights glow on rocks that sparkle with crystals.`,
      anchor: C('chambers', 'Chambers', 2, 1, 'explored', "didn't explore", 'chambers', 'chamber'),
      lists: [
        list('scnoticed', 'Noticed', 'cave sight', 'noticed {}', "didn't notice {}", ['Stalactite = a stalactite', 'Stalagmite = a stalagmite', 'Stream = an underground stream', 'Fossil = a fossil', 'Rock pillar = a rock pillar',
          'Echo = an echo', 'Blue stone = a seam of blue stone', 'Still pool = a still pool', 'Rock curtain = a rock curtain', 'Glittering wall = a glittering wall']),
        list('schat', 'Rocks like', 'rock shape', 'compared rocks to {}', 'didn\'t compare rocks to {}', ['Fried egg = a fried egg', 'Witch = a witch', 'Melting elephant = a melting elephant', 'Giant tooth = a giant tooth', 'Wedding cake = a wedding cake',
          'Jellyfish = a jellyfish', 'Wizard\'s beard = a wizard\'s beard', 'Carrot = an upside-down carrot', 'Sleeping pig = a sleeping pig', 'Big nose = a big nose']),
        list('scbought', 'Bought', 'souvenir', 'bought {} in the shop', "didn't buy {} in the shop", ['Geode = a geode', 'Keyring = a keyring', 'Postcard = a postcard', 'Pencil = a pencil', 'Torch = a torch',
          'Rubber = a rubber', 'Bookmark = a bookmark', 'Pebble = a polished pebble', 'Magnifier = a magnifying glass', 'Badge = a badge']),
      ] }));

    S.push(story({ id: 'puddingclass', group: G4, title: 'The Yorkshire Pudding Class',
      intro: n => `${childN(n)} learned to make puffed-up Yorkshire puddings at a cookery class in York, England, then measured whose had puffed up the tallest.`,
      anchor: count({ id: 'puddings', name: 'Pudding height', noun: 'height', start: 5, step: 1, fmt: v => v + ' cm', who: 'reached {} centimetres', neg: "didn't reach {} centimetres", less: 'baked a flatter pudding than', more: 'baked a taller pudding than',
        by: d => `baked a pudding ${WORDS[d]} centimetre${s_(d)} taller than` }),
      lists: [
        list('ypfilled', 'Filled with', 'topping', 'filled puddings with {}', "didn't fill puddings with {}", ['Gravy = gravy', 'Sausages = sausages', 'Roast beef = roast beef', 'Peas = peas', 'Mash = mash',
          'Jam = jam', 'Ice cream = ice cream', 'Chicken = chicken', 'Cheese = cheese', 'Golden syrup = golden syrup']),
        list('ypapron', 'Used puddings as', 'silly use', 'used puddings as {}', 'didn\'t use puddings as {}', ['Hats', 'Toy boats', 'Birds\' nests', 'Drums', 'Dolls\' baths',
          'Steering wheels', 'Telephones', 'Flower pots', 'Pillows', 'Microphones']),
        list('ypwhisked', 'Whisked with', 'utensil', 'whisked batter with {}', "didn't whisk batter with {}", ['Fork = a fork', 'Balloon whisk = a balloon whisk', 'Electric mixer = an electric mixer', 'Wooden spoon = a wooden spoon', 'Spatula = a spatula',
          'Egg beater = an egg beater', 'Metal spoon = a metal spoon', 'Hand mixer = a hand mixer', 'Little whisk = a little whisk', 'Ladle = a ladle']),
      ] }));

    S.push(story({ id: 'lakelandfells', group: G4, title: 'The Lakeland Fells', personName: 'Fell', entity: 'fell', entities: 'fells', copula: 'is', ownNames: true,
      names: ['Ashcrag', 'Brantrigg', 'Coldbeck Pike', 'Dunfell Crag', 'Eskdale Knott', 'Fairburn Pike', 'Greyrigg', 'Hollin Crag', 'Ingle Knott', 'Jenny Pike'],
      intro: n => `${Cap(WORDS[n])} grassy fells rise above the lakes of the Lake District, England, each with a pile of stones on top and sheep on its slopes.`,
      anchor: count({ id: 'tarns', name: 'Height', noun: 'height', start: 400, step: 50, fmt: v => v + ' m', who: 'rises {} metres', neg: "doesn't rise {} metres", less: 'is lower than', more: 'is higher than',
        by: d => `is ${d} metres higher than`, subj: 'the fell that rises {} metres' }),
      lists: [
        list('fllooks', 'Looks over', 'view', 'looks over {}', "doesn't look over {}", ['Lake = a lake', 'Village = a village', 'Waterfall = a waterfall', 'Forest = a forest', 'Valley = a valley',
          'Bay = a sandy bay', 'Reservoir = a reservoir', 'Castle = a castle', 'Island = an island', 'Viaduct = a viaduct'], 'the fell that looks over {}'),
        list('flcovered', 'Covered in', 'slope', 'is covered in {}', "isn't covered in {}", ['Heather = heather', 'Bracken = bracken', 'Gorse = gorse', 'Bilberries = bilberries', 'Grass = grass',
          'Boulders = boulders', 'Scree = scree', 'Ferns = ferns', 'Moss = moss', 'Pine trees = pine trees'], 'the fell covered in {}'),
        list('flattracts', 'Attracts', 'visitors', 'attracts {}', "doesn't attract {}", ['Walkers = walkers', 'Runners = runners', 'Climbers = climbers', 'Painters = painters', 'Photographers = photographers',
          'Families = families', 'Birdwatchers = birdwatchers', 'Campers = campers', 'Mountain bikers = mountain bikers', 'Paragliders = paragliders'], 'the fell that attracts {}'),
      ] }));

    S.push(story({ id: 'dalesvillages', group: G4, title: 'The Dales Villages', personName: 'Village', entity: 'village', entities: 'villages', copula: 'is', ownNames: true,
      names: ['Arkleby', 'Burnside', 'Cragholme', 'Dykesend', 'Eskby', 'Fellgate', 'Gillthwaite', 'Hawbeck', 'Inkwick', 'Jarbeck'],
      intro: n => `${Cap(WORDS[n])} little villages sit in the valleys of the Yorkshire Dales, England, with grey stone houses gathered round a village green.`,
      anchor: H('tearooms', 'Tea rooms', 2, 'tea rooms', 'tea room', 'the village with {} tea rooms'),
      lists: [
        list('dvsells', 'Sells', 'local food', 'sells {}', "doesn't sell {}", ['Cheese = cheese', 'Fudge = fudge', 'Ice cream = ice cream', 'Pork pies = pork pies', 'Parkin = parkin',
          'Curd tarts = curd tarts', 'Honey = honey', 'Jam = jam', 'Wool = wool', 'Scones = scones'], 'the village that sells {}'),
        list('dvsits', 'Sits beside', 'landmark', 'sits beside {}', "doesn't sit beside {}", ['River = a river', 'Waterfall = a waterfall', 'Ford = a ford', 'Stream = a stream', 'Viaduct = a viaduct',
          'Limestone cliff = a limestone cliff', 'Castle ruin = a castle ruin', 'Old mill = an old mill', 'Packhorse bridge = a packhorse bridge', 'Moor = a heather moor'], 'the village beside {}'),
        list('dvholds', 'Holds every summer', 'event', 'holds {} every summer', "doesn't hold {} every summer", ['Sheep show = a sheep show', 'Duck race = a duck race', 'Scarecrow trail = a scarecrow trail', 'Fun run = a fun run', 'Flower show = a flower show',
          'Band concert = a band concert', 'Dog show = a dog show', 'Tug of war = a tug of war', 'Bike race = a bike race', 'Pet show = a pet show'], 'the village that holds {} every summer'),
      ] }));

    S.push(story({ id: 'stonewallers', group: G4, title: 'The Dry Stone Wallers', personName: 'Waller', entity: 'waller', entities: 'wallers',
      intro: n => `${Cap(WORDS[n])} wallers mended the dry stone walls that criss-cross the fields of the Yorkshire Dales, England, fitting each stone by hand.`,
      anchor: count({ id: 'gaps', name: 'Wall', noun: 'length of wall', start: 3, step: 1, fmt: v => v + ' m', who: 'built {} metres of wall', neg: "didn't build {} metres of wall", less: 'built a shorter wall than', more: 'built a longer wall than',
        by: d => `built a wall ${WORDS[d]} metre${s_(d)} longer than` }),
      lists: [
        list('swfield', 'Field of', 'field', 'worked in a field of {}', "didn't work in a field of {}", ['Sheep = sheep', 'Cows = cows', 'Hay = hay', 'Barley = barley', 'Wild flowers = wild flowers',
          'Ponies = ponies', 'Goats = goats', 'Clover = clover', 'Oats = oats', 'Potatoes = potatoes'], 'the waller who worked in a field of {}'),
        list('swhammer', 'Found in the wall', 'find', 'found {} in a stone wall', 'didn\'t find {} in a stone wall', ['Clay pipe = a clay pipe', 'Toad = a toad', 'Marble = a marble', 'Love letter = a love letter', 'Old coin = an old coin',
          'Horseshoe = a horseshoe', 'Rusty spoon = a rusty spoon', 'Snail = a snail', 'Sleepy hedgehog = a sleepy hedgehog', 'Glass bottle = a glass bottle']),
        list('swlunch', 'Lunch', 'lunch', 'ate {} for lunch', "didn't eat {} for lunch", ['Pork pie = a pork pie', 'Cheese sandwich = a cheese sandwich', 'Pasty = a pasty', 'Soup = soup', 'Scotch egg = a Scotch egg',
          'Ham roll = a ham roll', 'Apple = an apple', 'Fruit cake = fruit cake', 'Sausage roll = a sausage roll', 'Flapjack = a flapjack'], 'the waller who ate {} for lunch'),
      ] }));

    S.push(story({ id: 'fellshepherds', group: G4, title: 'The Fell Shepherds', personName: 'Shepherd', entity: 'shepherd', entities: 'shepherds',
      intro: n => `${Cap(WORDS[n])} shepherds looked after hardy sheep on the high fells of the Lake District, England, with their dogs at their heels.`,
      anchor: C('flocks', 'Sheep', 20, 10, 'gathered', "didn't gather", 'sheep', 'sheep'),
      lists: [
        list('fsdog', 'Bribed dogs with', 'dog bribe', 'bribed dogs with {}', 'didn\'t bribe dogs with {}', ['Sausage = a sausage', 'Squeaky toy = a squeaky toy', 'Biscuit = a biscuit', 'Old slipper = an old slipper', 'Tummy rub = a tummy rub',
          'Bone = a bone', 'Tennis ball = a tennis ball', 'Cuddle = a cuddle', 'Pork pie = a pork pie', 'Stick = a stick']),
        list('fscoat', 'Lost sheep in', 'place the sheep was', 'found lost sheep in {}', 'didn\'t find lost sheep in {}', ['Bus shelter = a bus shelter', 'Garden shed = a garden shed', 'Stream = a stream', 'Hay barn = a hay barn', 'Phone box = a phone box',
          'Car park = a car park', 'Vegetable patch = a vegetable patch', 'Village hall = a village hall', 'Tea room = a tea room', 'Tent = a tent']),
        list('fscrook', 'Hooked', 'thing hooked', 'hooked {} with a crook', 'didn\'t hook {} with a crook', ['Runaway hat = a runaway hat', 'Apple = an apple', 'Dropped glove = a dropped glove', 'Kite = a kite', 'High branch = a high branch',
          'Floating football = a floating football', 'Odd sock = an odd sock', 'Lost scarf = a lost scarf', 'Umbrella = an umbrella', 'Balloon = a balloon']),
      ] }));

    S.push(story({ id: 'moorrangers', group: G4, title: 'The Moorland Rangers', personName: 'Ranger', entity: 'ranger', entities: 'rangers',
      intro: n => `${Cap(WORDS[n])} rangers looked after the wide heather moors of North Yorkshire, England, mending paths and keeping an eye on the wildlife.`,
      anchor: C('paths', 'Paths', 2, 1, 'mended', "didn't mend", 'paths', 'path'),
      lists: [
        list('mrspotted', 'Spotted', 'wildlife', 'spotted {}', "didn't spot {}", ['Grouse = a grouse', 'Curlew = a curlew', 'Merlin = a merlin', 'Golden plover = a golden plover', 'Lapwing = a lapwing',
          'Hare = a hare', 'Deer = a deer', 'Stonechat = a stonechat', 'Owl = an owl', 'Red kite = a red kite'], 'the ranger who spotted {}'),
        list('mrdrove', 'Drove', 'vehicle', 'drove {}', "didn't drive {}", ['Quad bike = a quad bike', 'Jeep = a jeep', 'Truck = a truck', 'Pickup = a pickup', 'Tractor = a tractor',
          'Buggy = a buggy', 'Van = a van', 'Minibus = a minibus', 'Estate car = an estate car', 'Snow plough = a snow plough'], 'the ranger who drove {}'),
        list('mrrepaired', 'Repaired', 'repair', 'repaired {}', "didn't repair {}", ['Stile = a stile', 'Gate = a gate', 'Signpost = a signpost', 'Bench = a bench', 'Footbridge = a footbridge',
          'Fence = a fence', 'Boardwalk = a boardwalk', 'Drain = a drain', 'Steps = some steps', 'Bird box = a bird box'], 'the ranger who repaired {}'),
      ] }));

    // ---------- On the move (41-50) ----------
    const G5 = 'On the move';

    S.push(story({ id: 'thamesboat', group: G5, title: 'The Thames River Boat',
      intro: n => `${childN(n)} rode a river boat along the Thames through London, England, gliding under bridges past tall towers and old warehouses.`,
      anchor: C('bridges', 'Bridges', 3, 1, 'passed', "didn't pass", 'bridges', 'bridge'),
      lists: [
        list('tbspotted', 'Spotted', 'sight', 'spotted {}', "didn't spot {}", ['Rowing crew = a rowing crew', 'Barge = a barge', 'Seagull = a seagull', 'Cormorant = a cormorant', 'Heron = a heron',
          'Fire boat = a fire boat', 'Kayaker = a kayaker', 'Tall ship = a tall ship', 'Seal = a seal', 'Swan = a swan']),
        list('tbsat', 'Captain told', 'thing the captain told', 'heard {} from a captain', 'didn\'t hear {} from a captain', ['Terrible joke = a terrible joke', 'Ghost story = a ghost story', 'Old song = an old song', 'Weather report = a weather report', 'Riddle = a riddle',
          'River fact = a river fact', 'Loud sneeze = a loud sneeze', 'Pirate rhyme = a pirate rhyme', 'Fishy tale = a fishy tale', 'Big secret = a big secret']),
        list('tbsnack', 'Shouted', 'sailor shout', 'shouted {}', 'didn\'t shout {}', ['Ahoy = "ahoy"', 'Land ho = "land ho"', 'All aboard = "all aboard"', 'Heave ho = "heave ho"', 'Anchors away = "anchors away"',
          'Mind the mud = "mind the mud"', 'Hoist the sails = "hoist the sails"', 'Faster = "faster"', 'Full steam ahead = "full steam ahead"', 'Where\'s my hat = "where\'s my hat"']),
      ] }));

    S.push(story({ id: 'topdeckbus', group: G5, title: 'The Top Deck Bus Ride',
      intro: n => `${childN(n)} grabbed the front seats on the top deck of a red double-decker bus and rode right across London, England.`,
      anchor: C('stops', 'Stops', 3, 1, 'counted', "didn't count", 'stops', 'stop'),
      lists: [
        list('tdspotted', 'Spotted', 'sight', 'spotted {}', "didn't spot {}", ['Clock tower = a clock tower', 'Giant wheel = a giant wheel', 'Bridge = a bridge', 'Statue = a statue', 'Fountain = a fountain',
          'Market = a market', 'Museum = a museum', 'Theatre = a theatre', 'Park = a park', 'Skyscraper = a skyscraper']),
        list('tdwaved', 'Waved to', 'person', 'waved to {}', "didn't wave to {}", ['Cyclist = a cyclist', 'Busker = a busker', 'Window cleaner = a window cleaner', 'Postie = a postie', 'Police officer = a police officer',
          'Builder = a builder', 'Shopkeeper = a shopkeeper', 'Dog walker = a dog walker', 'Taxi driver = a taxi driver', 'Tourist = a tourist']),
        list('tdscarf', 'Ducked under', 'thing that whizzed over', 'ducked under {}', 'didn\'t duck under {}', ['Leafy branch = a leafy branch', 'Traffic light = a traffic light', 'Flag = a flag', 'Hanging basket = a hanging basket', 'Shop sign = a shop sign',
          'Street lamp = a street lamp', 'Pigeon = a pigeon', 'Balloon = a balloon', 'String of bunting = a string of bunting', 'Washing line = a washing line']),
      ] }));

    S.push(story({ id: 'cliffrailway', group: G5, title: 'The Cliff Railway Ride',
      intro: n => `${childN(n)} rode a little cliff railway in Devon, England, where two cars climb up and down a steep track between the harbour and the clifftop.`,
      anchor: C('trips', 'Trips', 2, 1, 'made', "didn't make", 'trips', 'trip'),
      lists: [
        list('crsaw', 'Saw', 'sight', 'saw {}', "didn't see {}", ['Fishing boat = a fishing boat', 'Lighthouse = a lighthouse', 'Seagull = a seagull', 'Yacht = a yacht', 'Harbour wall = a harbour wall',
          'Lifeboat = a lifeboat', 'Rainbow = a rainbow', 'Beach = a sandy beach', 'Dinghy = a sailing dinghy', 'Steam train = a steam train']),
        list('crcar', 'Clutched', 'thing clutched', 'clutched {}', 'didn\'t clutch {}', ['Brass rail = a brass rail', 'Big sister = a big sister', 'Straw hat = a straw hat', 'Teddy = a teddy', 'Bag of shells = a bag of shells',
          'Cuddly crab = a cuddly crab', 'Lunch box = a lunch box', 'Balloon = a balloon', 'Bucket = a bucket', 'Wet towel = a wet towel']),
        list('crtreat', 'Treat at the top', 'treat', 'had {} at the top', "didn't have {} at the top", ['Cream tea = a cream tea', 'Ice cream = ice cream', 'Fudge = fudge', 'Pasty = a pasty', 'Doughnut = a doughnut',
          'Hot chocolate = hot chocolate', 'Milkshake = a milkshake', 'Crepe = a crepe', 'Toffee apple = a toffee apple', 'Shortbread = shortbread']),
      ] }));

    S.push(story({ id: 'cyclepath', group: G5, title: 'The Old Railway Cycle Path',
      intro: n => `${childN(n)} followed an old railway line in Derbyshire, England, now a smooth path through tunnels and over high viaducts.`,
      anchor: count({ id: 'viaducts', name: 'Distance', noun: 'distance', start: 6, step: 2, fmt: v => v + ' km', who: 'cycled {} kilometres', neg: "didn't cycle {} kilometres", less: 'cycled a shorter distance than', more: 'cycled further than', by: d => `cycled ${d} kilometres further than` }),
      lists: [
        list('cpbike', 'In the basket', 'thing in the basket', 'carried {} in a bike basket', 'didn\'t carry {} in a bike basket', ['Teddy = a teddy', 'Pork pie = a pork pie', 'Wet towel = a wet towel', 'Toy dinosaur = a toy dinosaur', 'Melon = a melon',
          'Puppy = a puppy', 'Trumpet = a trumpet', 'Jigsaw = a jigsaw', 'Birthday cake = a birthday cake', 'Pot plant = a pot plant']),
        list('cphelmet', 'Yelled', 'shout in a tunnel', 'yelled {} in a tunnel', 'didn\'t yell {} in a tunnel', ['Hello = "hello"', 'Choo choo = "choo choo"', 'Boo = "boo"', 'Sausages = "sausages"', 'Is anyone there = "is anyone there"',
          'Echo = "echo"', 'Mind the puddle = "mind the puddle"', 'Tickets please = "tickets please"', 'Spooky = "spooky"', 'Moo = "moo"']),
        list('cpstopped', 'Stopped at', 'stop', 'stopped at {}', "didn't stop at {}", ['Old station = an old station', 'Tea room = a tea room', 'Bike hut = a bike hire hut', 'Picnic bench = a picnic bench', 'Ice cream van = an ice cream van',
          'Lookout = a lookout', 'Duck pond = a duck pond', 'Farm shop = a farm shop', 'Playground = a playground', 'Signal box = a signal box']),
      ] }));

    S.push(story({ id: 'hovercraft', group: G5, title: 'The Hovercraft Crossing',
      intro: n => `${childN(n)} zoomed across the sea to the Isle of Wight, England, on a hovercraft that skims over the waves on a cushion of air.`,
      anchor: C('ships', 'Ships', 2, 1, 'spotted', "didn't spot", 'ships', 'ship'),
      lists: [
        list('hcsat', 'Sat', 'seat', 'sat {}', "didn't sit {}", ['Window = by a window', 'Aisle = by an aisle', 'Back row = in a back row', 'Middle seat = in a middle seat', 'Door = near a door',
          'Grown-up = beside a grown-up', 'Luggage rack = by a luggage rack', 'Friend = beside a friend', 'Route map = by a route map', 'Exit = by an exit']),
        list('hcfelt', 'Felt', 'feeling', 'felt {}', "didn't feel {}", ['Excited = excited', 'Giggly = giggly', 'Brave = brave', 'Wobbly = wobbly', 'Sleepy = sleepy',
          'Happy = happy', 'Chilly = chilly', 'Hungry = hungry', 'Curious = curious', 'Thrilled = thrilled']),
        list('hcvisited', 'Visited', 'island sight', 'visited {} on the island', "didn't visit {} on the island", ['Dinosaur museum = a dinosaur museum', 'Castle = a castle', 'Sand cliffs = coloured sand cliffs', 'Zoo = a zoo', 'Steam railway = a steam railway',
          'Garlic farm = a garlic farm', 'Pier = a pier', 'Sandy beach = a sandy beach', 'Lighthouse = a lighthouse', 'Model village = a model village']),
      ] }));

    S.push(story({ id: 'narrowboats', group: G5, title: 'The Narrowboats', personName: 'Boat', entity: 'boat', entities: 'boats', copula: 'is', ownNames: true,
      names: ['Amber Rose', 'Bluebell Belle', 'Coppernob', 'Daydream', 'Evening Glow', 'Foxglove', 'Gentle Annie', 'Humble Bee', 'Idle Hour', 'Jolly Kingfisher'],
      intro: n => `${Cap(WORDS[n])} long narrowboats chug slowly along the canals of the Midlands, England, painted with flowers and castles.`,
      anchor: H('portholes', 'Portholes', 2, 'portholes', 'porthole', 'the boat with {} portholes'),
      lists: [
        list('nbcarries', 'On the roof', 'roof load', 'carries {} on its roof', "doesn't carry {} on its roof", ['Flower pots = flower pots', 'Bicycle = a bicycle', 'Logs = logs', 'Watering can = a watering can', 'Coiled rope = a coiled rope',
          'Lifebelt = a lifebelt', 'Herb garden = a herb garden', 'Solar panel = a solar panel', 'Deckchair = a deckchair', 'Painted bucket = a painted bucket'], 'the boat with {} on its roof'),
        list('nbpainted', 'Bumps into', 'thing it bumps into', 'bumps into {}', 'doesn\'t bump into {}', ['Low bridges', 'Lock gates', 'Muddy banks', 'Other boats', 'Reeds',
          'Jetties', 'Willow branches', 'Floating logs', 'Lily pads', 'Sleepy swans'], 'the boat that bumps into {}'),
        list('nbbelongs', 'Belongs to', 'owner', 'belongs to {}', "doesn't belong to {}", ['Family = a family', 'Couple = a couple', 'Painter = a painter', 'Grandparents = two grandparents', 'Musician = a musician',
          'Baker = a baker', 'Writer = a writer', 'Potter = a potter', 'Gardener = a gardener', 'Fiddler = a fiddler'], 'the boat that belongs to {}'),
      ] }));

    S.push(story({ id: 'miniaturerailways', group: G5, title: 'The Miniature Railways', personName: 'Railway', entity: 'railway', entities: 'railways', copula: 'is', ownNames: true,
      names: ['Acorn Line', 'Bumblebee Line', 'Cuckoo Line', 'Dandelion Line', 'Elf Line', 'Fernbank Line', 'Glowworm Line', 'Hedgehog Line', 'Inchworm Line', 'Jellybean Line'],
      intro: n => `${Cap(WORDS[n])} tiny railways run little trains around parks and gardens in England, small enough for children to sit astride the carriages.`,
      anchor: count({ id: 'engines', name: 'Ride', noun: 'time', start: 5, step: 5, fmt: v => v + ' mins', who: 'takes {} minutes to go round', neg: "doesn't take {} minutes to go round", less: 'has a shorter ride than', more: 'has a longer ride than',
        by: d => `takes ${d} minutes longer than`, subj: 'the railway that takes {} minutes to go round' }),
      lists: [
        list('mrruns', 'Runs through', 'scenery', 'runs through {}', "doesn't run through {}", ['Woodland = woodland', 'Rose garden = a rose garden', 'Tunnel = a tunnel', 'Orchard = an orchard', 'Meadow = a meadow',
          'Lakeside park = a lakeside park', 'Sunflower field = a sunflower field', 'Bamboo grove = a bamboo grove', 'Cornfield = a cornfield', 'Pine forest = a pine forest'], 'the railway that runs through {}'),
        list('mrstops', 'Stops at', 'stop', 'stops at {}', "doesn't stop at {}", ['Pond = a pond', 'Cafe = a cafe', 'Playground = a playground', 'Picnic area = a picnic area', 'Bandstand = a bandstand',
          'Maze = a maze', 'Model village = a model village', 'Ice cream hut = an ice cream hut', 'Farm = a farm', 'Lighthouse = a little lighthouse'], 'the railway that stops at {}'),
        list('mrpulls', 'Toots at', 'thing it toots at', 'toots at {}', 'doesn\'t toot at {}', ['Pigeons', 'Squirrels', 'Gardeners', 'Joggers', 'Sleepy cats',
          'Grandads', 'Dogs', 'Butterflies', 'Snails', 'Ducklings'], 'the railway that toots at {}'),
      ] }));

    S.push(story({ id: 'lockkeepers', group: G5, title: 'The Lock Keepers', personName: 'Keeper', entity: 'keeper', entities: 'keepers',
      intro: n => `${Cap(WORDS[n])} lock keepers looked after locks on the River Thames in Oxfordshire, England, opening and closing the gates to let boats through.`,
      anchor: C('boats', 'Boats', 10, 10, 'helped', "didn't help", 'boats', 'boat'),
      lists: [
        list('lkgrew', 'Grew by the lock', 'plant', 'grew {} by the lock', "didn't grow {} by the lock", ['Roses = roses', 'Tomatoes = tomatoes', 'Sweet peas = sweet peas', 'Runner beans = runner beans', 'Dahlias = dahlias',
          'Lettuces = lettuces', 'Sunflowers = sunflowers', 'Strawberries = strawberries', 'Marigolds = marigolds', 'Herbs = herbs'], 'the keeper who grew {} by the lock'),
        list('lkcap', 'Relaxed by', 'hobby', 'relaxed by {}', 'didn\'t relax by {}', ['Juggling', 'Doing jigsaws', 'Knitting socks', 'Playing a tuba', 'Yodelling',
          'Reading comics', 'Baking buns', 'Flying a kite', 'Polishing bells', 'Feeding ducks']),
        list('lkwaved', 'Waved to', 'river user', 'waved to {}', "didn't wave to {}", ['Rowers = rowers', 'Kayakers = kayakers', 'Fisher = a fisher', 'Dog walker = a dog walker', 'Cyclist = a cyclist',
          'Swimmers = swimmers', 'Picnickers = picnickers', 'Painter = a painter', 'Ferry crew = a ferry crew', 'Campers = campers'], 'the keeper who waved to {}'),
      ] }));

    S.push(story({ id: 'postvans', group: G5, title: 'The Post Van Drivers', personName: 'Driver', entity: 'driver', entities: 'drivers',
      intro: n => `${Cap(WORDS[n])} drivers took little red post vans along the country lanes of Cumbria, England, delivering letters to farms and villages.`,
      anchor: C('farms', 'Farms', 3, 1, 'visited', "didn't visit", 'farms', 'farm'),
      lists: [
        list('pvdelivered', 'Delivered', 'post', 'delivered {}', "didn't deliver {}", ['Birthday card = a birthday card', 'Parcel = a parcel', 'Seed packets = seed packets', 'Postcard = a postcard', 'Library book = a library book',
          'Newspaper = a newspaper', 'Bike part = a bike part', 'Knitting wool = knitting wool', 'Jigsaw = a jigsaw', 'Letter = a letter'], 'the driver who delivered {}'),
        list('pvwag', 'Wag from', 'dog', 'got a friendly wag from {}', "didn't get a friendly wag from {}", ['Collie = a collie', 'Spaniel = a spaniel', 'Terrier = a terrier', 'Labrador = a labrador', 'Dachshund = a dachshund',
          'Poodle = a poodle', 'Beagle = a beagle', 'Pug = a pug', 'Boxer = a boxer', 'Greyhound = a greyhound'], 'the driver who got a friendly wag from {}'),
        list('pvstopped', 'Stopped for', 'hold-up', 'stopped for {}', "didn't stop for {}", ['Sheep = sheep', 'Ducks = ducks', 'Tractor = a tractor', 'Cows = cows', 'Pheasant = a pheasant',
          'Geese = geese', 'Horse rider = a horse rider', 'Cyclist = a cyclist', 'Pony = a pony', 'Deer = a deer'], 'the driver who stopped for {}'),
      ] }));

    S.push(story({ id: 'deckhands', group: G5, title: 'The Ferry Deckhands', personName: 'Deckhand', entity: 'deckhand', entities: 'deckhands',
      intro: n => `${Cap(WORDS[n])} deckhands worked on the little ferries that cross the river at Dartmouth, England, tying ropes and helping passengers aboard.`,
      anchor: C('crossings', 'Crossings', 3, 1, 'made', "didn't make", 'crossings', 'crossing'),
      lists: [
        list('dhtied', 'Knot', 'knot', 'tied {}', "didn't tie {}", ['Bowline = a bowline', 'Reef knot = a reef knot', 'Clove hitch = a clove hitch', 'Figure of eight = a figure of eight', 'Sheet bend = a sheet bend',
          'Half hitch = a half hitch', 'Round turn = a round turn', 'Slip knot = a slip knot', 'Cleat hitch = a cleat hitch', 'Granny knot = a granny knot'], 'the deckhand who tied {}'),
        list('dhjumper', 'Cheered up with', 'way to cheer people up', 'cheered up passengers with {}', 'didn\'t cheer up passengers with {}', ['Ginger biscuits', 'Joke = a joke', 'Sing-song = a sing-song', 'Peppermints', 'Funny face = a funny face',
          'Card trick = a card trick', 'Cuddly penguin = a cuddly penguin', 'Tap dance = a tap dance', 'Toy trumpet = a toy trumpet', 'Riddle = a riddle']),
        list('dhhelped', 'Helped aboard', 'passenger', 'helped {} aboard', "didn't help {} aboard", ['Cyclist = a cyclist', 'Grandma = a grandma', 'Family = a family', 'Dog walker = a dog walker', 'Parent = a parent with a pushchair',
          'Wheelchair user = a wheelchair user', 'Tourist = a tourist', 'Farmer = a farmer', 'Scout group = a scout group', 'Baker = a baker'], 'the deckhand who helped {} aboard'),
      ] }));

    return S;
  }
  // Case-number codes for these stories. FIXED FOREVER once published, like the ones in themes.js and packs 2 to 14: never change or reuse one.
  // A code mixes a letter and a digit (digits 2 to 9; never I, L, O or U), so a typed 0, 1, O, I or L can't be mistaken.
  const CODES = { museumsleepover: 'G4', sciencemuseum: 'G5', foodtrail: 'G6', cityfarm: 'G7', botanicgardens: 'G8', londonsquares: 'G9', coveredmarkets: 'H2', parkkeepers: 'H3', pieandmash: 'H4', propmakers: 'H5',
    lifeboatvisit: 'H6', crabbing: 'H7', pastyclass: 'H8', beachhut: 'H9', bodyboarding: 'J2', seasidepiers: 'J3', cornishcoves: 'J4', rockmakers: 'J5', deckchairs: 'J6', lobsterfishers: 'J7',
    lambing: 'J8', newforest: 'J9', pickyourown: 'K2', bluebellwood: 'K3', villagecricket: 'K4', thatchedvillages: 'K5', chalkhills: 'K6', applepressers: 'K7', hedgelayers: 'K8', cheesemakers: 'K9',
    fellwalk: 'M2', barnstay: 'M3', romanwall: 'M4', showcave: 'M5', puddingclass: 'M6', lakelandfells: 'M7', dalesvillages: 'M8', stonewallers: 'M9', fellshepherds: 'N2', moorrangers: 'N3',
    thamesboat: 'N4', topdeckbus: 'N5', cliffrailway: 'N6', cyclepath: 'N7', hovercraft: 'N8', narrowboats: 'N9', miniaturerailways: 'P2', lockkeepers: 'P3', postvans: 'P4', deckhands: 'P5' };
  const api = { build, CODES };
  if (typeof module !== 'undefined' && module.exports) module.exports = api; else { root.LPPack15 = api; if (root.LPThemes && root.LPThemes.addPack) root.LPThemes.addPack(build(root.LPThemes.NAMES), CODES); }
}
LPPack15Factory(typeof self !== 'undefined' ? self : this);
