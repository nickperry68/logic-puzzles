/* Children's pack 7 (begun 13 Dec 2026): northern and western Europe - Scandinavia and Iceland, France and the Low Countries,
 * Germany and the Alps, Scotland, Wales and Ireland, on the move.
 * Same shape as engine/pack6.js. NOT YET LOADED BY THE SITE. Outlines (signed off): project doc claude/children-pack-7-outlines.md.
 * In each group five stories have children in them (visitors, with the usual names) and five are about the place: invented fjords,
 * islands, windmills and so on, or grown-ups at work. Nothing real is measured or put in order; no clue may ever depend on knowing a fact.
 * Nothing political (Nick, 13 Dec). No Indigenous cultures (no reindeer herding). No religious festivals. No brands.
 * A story about things brings its own invented names (ownNames). Those stories give every list and the ordering a subj so a clue
 * never says "the fjord who".
 * An item is 'Grid name = how it reads in a clue' (left out: the grid name in lower case).
 * Wording: in one story the ordering and every list start with a different verb; no list sentence has "the", "it" or "them" before
 * the item; in an ordering sentence the number comes straight after the verb or a preposition. No n-tilde (the test rejects it).
 */
// a named function, like the engine and themes, so index.html can hand the same code to its background worker
function LPPack7Factory(root) {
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
    const story = o => Object.assign({ k: 4, italics: true, pack: 'Children 7', entity: 'child', entities: 'children', copula: 'was' }, o, { cats: [people(o.personName || 'Child', o.names, o.ownNames)].concat(o.lists) });
    const S = [];

    // ---------- Scandinavia and Iceland (1-10) ----------
    const G1 = 'Scandinavia and Iceland';

    S.push(story({ id: 'fjordkayak', group: G1, title: 'The Fjord Kayak Trip',
      intro: n => `${Cap(WORDS[n])} children paddled kayaks along a calm, deep fjord in Norway, with mountains rising on both sides.`,
      anchor: count({ id: 'kayakkm', name: 'Paddled', noun: 'number of kilometres', start: 2, step: 1, fmt: v => v + ' km', who: 'paddled {} kilometres', neg: "didn't paddle {} kilometres",
        less: 'paddled fewer kilometres than', more: 'paddled more kilometres than', by: d => `paddled ${WORDS[d]} more kilometre${s_(d)} than` }),
      lists: [
        list('kayakcolour', 'Kayak', 'colour of kayak', 'sat in {} kayak', "didn't sit in {} kayak", ['Red = a red', 'Yellow = a yellow', 'Green = a green', 'Orange = an orange', 'Blue = a blue',
          'Purple = a purple', 'Pink = a pink', 'White = a white', 'Striped = a striped', 'Spotty = a spotty'], 'the child in {} kayak'),
        list('fkspotted', 'Spotted', 'creature', 'spotted {}', "didn't spot {}", ['Seal = a seal', 'Porpoise = a porpoise', 'Sea eagle = a sea eagle', 'Puffin = a puffin', 'Otter = an otter',
          'Jellyfish = a jellyfish', 'Oystercatcher = an oystercatcher', 'Eider duck = an eider duck', 'Heron = a heron', 'Salmon = a jumping salmon']),
        list('fklunch', 'Lunch', 'lunch', 'ate {} for lunch', "didn't eat {} for lunch", ['Cinnamon bun = a cinnamon bun', 'Fish cake = a fish cake', 'Open sandwich = an open sandwich', 'Waffle = a waffle', 'Cheese roll = a cheese roll',
          'Meatballs = meatballs', 'Cardamom bun = a cardamom bun', 'Apple = an apple', 'Crispbread = crispbread', 'Pancake = a pancake']),
      ] }));

    S.push(story({ id: 'icehotel', group: G1, title: 'The Ice Hotel',
      intro: n => `${Cap(WORDS[n])} children spent a night in a hotel made entirely of ice and snow, far in the north of Sweden.`,
      anchor: count({ id: 'snowangels', name: 'Snow angels', noun: 'number of snow angels', start: 2, step: 1, fmt: v => v + ' angels', who: 'made {} snow angels', neg: "didn't make {} snow angels",
        less: 'made fewer snow angels than', more: 'made more snow angels than', by: d => `made ${WORDS[d]} more snow angel${s_(d)} than` }),
      lists: [
        list('sleepingbag', 'Sleeping bag', 'colour of sleeping bag', 'snuggled into {} sleeping bag', "didn't snuggle into {} sleeping bag", ['Red = a red', 'Blue = a blue', 'Silver = a silver', 'Striped = a striped', 'Green = a green',
          'Purple = a purple', 'Orange = an orange', 'Black = a black', 'Pink = a pink', 'Yellow = a yellow'], 'the child with {} sleeping bag'),
        list('iceroom', 'Favourite room', 'favourite ice room', 'liked {} best', "didn't like {} best", ['Polar bear room = the polar bear room', 'Star room = the star room', 'Forest room = the forest room', 'Ice slide = the ice slide', 'Igloo room = the igloo room',
          'Moon room = the moon room', 'Whale room = the whale room', 'Ice maze = the ice maze', 'Castle room = the castle room', 'Owl room = the owl room']),
        list('icedrink', 'Warm drink', 'warm drink', 'sipped {}', "didn't sip {}", ['Hot chocolate = hot chocolate', 'Blueberry juice = warm blueberry juice', 'Warm milk = warm milk', 'Apple tea = apple tea', 'Lingonberry juice = lingonberry juice',
          'Ginger tea = ginger tea', 'Rosehip soup = rosehip soup', 'Blackcurrant = hot blackcurrant', 'Mint tea = mint tea', 'Honey and lemon = honey and lemon']),
      ] }));

    S.push(story({ id: 'vikingmuseum', group: G1, title: 'The Viking Ship Museum',
      intro: n => `${Cap(WORDS[n])} children visited a museum full of old Viking ships and did the quiz trail as they went round.`,
      anchor: count({ id: 'quizanswers', name: 'Quiz answers', noun: 'number of quiz answers', start: 4, step: 2, fmt: v => v + ' answers', who: 'answered {} quiz questions', neg: "didn't answer {} quiz questions",
        less: 'answered fewer quiz questions than', more: 'answered more quiz questions than', by: d => `answered ${d} more quiz questions than` }),
      lists: [
        list('vikingbest', 'Liked best', 'favourite thing', 'loved {} most', "didn't love {} most", ['Longship = the longship', 'Helmet = the iron helmet', 'Sledge = the carved sledge', 'Brooch = the silver brooch', 'Chess pieces = the chess pieces',
          'Dragon head = the dragon-head prow', 'Comb = the bone comb', 'Coins = the coins', 'Cart = the wooden cart', 'Anchor = the anchor']),
        list('vikingtried', 'Tried', 'thing they tried', 'had a go at {}', "didn't have a go at {}", ['Rowing = rowing on a bench', 'Runes = writing runes', 'Shield = lifting a shield', 'Weaving = weaving on a loom', 'Grinding = grinding flour',
          'Board game = playing a board game', 'Clay pot = making a clay pot', 'Rope = plaiting rope', 'Model ship = building a model ship', 'Sail = hoisting a sail']),
        list('vikingbought', 'Bought', 'thing they bought', 'bought {}', "didn't buy {}", ['Wooden boat = a wooden boat', 'Rune keyring = a rune keyring', 'Toy helmet = a toy helmet', 'Bookmark = a bookmark', 'Postcard = a postcard',
          'Pencil = a pencil', 'Magnet = a magnet', 'Woolly hat = a woolly hat', 'Puzzle = a puzzle', 'Notebook = a notebook']),
      ] }));

    S.push(story({ id: 'geysers', group: G1, title: 'The Geysers and Hot Springs',
      intro: n => `${Cap(WORDS[n])} children visited Iceland, watched a geyser shoot hot water into the sky, then bathed in a warm pool.`,
      anchor: count({ id: 'eruptions', name: 'Eruptions', noun: 'number of eruptions', start: 3, step: 1, fmt: v => v + ' eruptions', who: 'counted {} eruptions', neg: "didn't count {} eruptions",
        less: 'counted fewer eruptions than', more: 'counted more eruptions than', by: d => `counted ${WORDS[d]} more eruption${s_(d)} than` }),
      lists: [
        list('swimsuit', 'Swimsuit', 'swimsuit', 'wore {} swimsuit', "didn't wear {} swimsuit", ['Spotty = a spotty', 'Striped = a striped', 'Blue = a blue', 'Red = a red', 'Green = a green',
          'Yellow = a yellow', 'Purple = a purple', 'Flowery = a flowery', 'Black = a black', 'Orange = an orange'], 'the child in {} swimsuit'),
        list('icelandsaw', 'Also saw', 'other thing they saw', 'saw {}', "didn't see {}", ['Puffin = a puffin', 'Horse = an Icelandic horse', 'Waterfall = a waterfall', 'Glacier = a glacier', 'Rainbow = a rainbow',
          'Steaming river = a steaming river', 'Black beach = a black beach', 'Arctic fox = an arctic fox', 'Lava field = a lava field', 'Bubbling mud = bubbling mud']),
        list('icelandsnack', 'Snack', 'snack', 'nibbled {}', "didn't nibble {}", ['Skyr = a pot of skyr', 'Rye bread = rye bread', 'Hot dog = a hot dog', 'Liquorice = a liquorice sweet', 'Cinnamon roll = a cinnamon roll',
          'Dried fish = dried fish', 'Chocolate = a chocolate bar', 'Apple = an apple', 'Pancake = a pancake', 'Doughnut = a doughnut ring']),
      ] }));

    S.push(story({ id: 'brickpark', group: G1, title: 'The Toy Brick Park',
      intro: n => `${Cap(WORDS[n])} children spent a day at a theme park in Denmark where almost everything is built from little plastic bricks.`,
      anchor: count({ id: 'towers', name: 'Towers', noun: 'number of towers', start: 2, step: 1, fmt: v => v + ' towers', who: 'built {} towers', neg: "didn't build {} towers",
        less: 'built fewer towers than', more: 'built more towers than', by: d => `built ${WORDS[d]} more tower${s_(d)} than` }),
      lists: [
        list('brickmodel', 'Model', 'model they made', 'made a model of {}', "didn't make a model of {}", ['Dragon = a dragon', 'Rocket = a rocket', 'Castle = a castle', 'Giraffe = a giraffe', 'Robot = a robot',
          'Racing car = a racing car', 'Lighthouse = a lighthouse', 'Pirate ship = a pirate ship', 'Dinosaur = a dinosaur', 'Windmill = a windmill']),
        list('brickride', 'Rode', 'ride', 'rode {}', "didn't ride {}", ['Driving cars = the driving school cars', 'Little train = the little train', 'Pirate boats = the pirate boats', 'Big wheel = the big wheel', 'Roller coaster = the roller coaster',
          'Flying chairs = the flying chairs', 'Log flume = the log flume', 'Monorail = the monorail', 'Safari jeeps = the safari jeeps', 'Teacups = the teacups']),
        list('brickwore', 'Wore', 'thing they wore', 'wore {}', "didn't wear {}", ['Cap = a cap', 'Sun hat = a sun hat', 'Hoodie = a hoodie', 'Raincoat = a raincoat', 'T-shirt = a T-shirt',
          'Fleece = a fleece', 'Dungarees = dungarees', 'Bucket hat = a bucket hat', 'Headband = a headband', 'Poncho = a rain poncho']),
      ] }));

    S.push(story({ id: 'fjords', group: G1, title: 'The Fjords', personName: 'Fjord', entity: 'fjord', entities: 'fjords', copula: 'is', ownNames: true,
      names: ['Bear Fjord', 'Cloud Sound', 'Eagle Fjord', 'Frost Fjord', 'Gull Sound', 'Mirror Fjord', 'Otter Sound', 'Raven Fjord', 'Silver Sound', 'Whale Fjord'],
      intro: n => `${Cap(WORDS[n])} long, deep fjords cut into the mountains of the Norwegian coast, each with its own waterfall.`,
      anchor: count({ id: 'fjordlength', name: 'Length', noun: 'length', start: 20, step: 5, fmt: v => v + ' km', who: 'stretches {} kilometres inland', neg: "doesn't stretch {} kilometres inland",
        less: 'is shorter than', more: 'is longer than', by: d => `is ${d} kilometres longer than`, subj: 'the fjord that stretches {} kilometres inland' }),
      lists: [
        list('fjordfall', 'Waterfall', 'waterfall', 'has {} waterfall', "doesn't have {} waterfall", ['Tall = a tall thin', 'Wide = a wide', 'Double = a double', 'Misty = a misty', 'Rainbow = a rainbow',
          'Roaring = a roaring', 'Frozen = a frozen', 'Tiny = a tiny', 'Hidden = a hidden', 'Zigzag = a zigzag'], 'the fjord with {} waterfall'),
        list('fjordend', 'At its end', 'what is at its end', 'shelters {} at its end', "doesn't shelter {} at its end", ['Red houses = a village of red houses', 'White houses = a village of white houses', 'Yellow houses = a village of yellow houses', 'Farm = a lonely farm', 'Harbour = a little harbour',
          'Campsite = a campsite', 'Hotel = an old wooden hotel', 'Ferry pier = a ferry pier', 'Boathouses = a row of boathouses', 'Cabin = a single cabin'], 'the fjord with {} at its end'),
        list('fjordboats', 'Busy with', 'boats', 'is busy with {}', "isn't busy with {}", ['Ferries = ferries', 'Fishing boats = fishing boats', 'Kayaks = kayaks', 'Sailing ships = sailing ships', 'Cruise ships = cruise ships',
          'Rowing boats = rowing boats', 'Tour boats = tour boats', 'Mail boats = mail boats', 'Motor boats = motor boats', 'Paddleboards = paddleboards'], 'the fjord busy with {}'),
      ] }));

    S.push(story({ id: 'archipelago', group: G1, title: 'The Island Archipelago', personName: 'Island', entity: 'island', entities: 'islands', copula: 'is', ownNames: true,
      names: ['Bird Skerry', 'Cloudberry Isle', 'Driftwood Holm', 'Fern Island', 'Hare Island', 'Lantern Isle', 'Moss Holm', 'Pebble Holm', 'Seal Skerry', 'Tern Island'],
      intro: n => `${Cap(WORDS[n])} little islands sit among thousands of others in the sea between Sweden and Finland, each with its summer cabins.`,
      anchor: count({ id: 'summercabins', name: 'Cabins', noun: 'number of summer cabins', start: 5, step: 5, fmt: v => v + ' cabins', who: 'holds {} summer cabins', neg: "doesn't hold {} summer cabins",
        less: 'holds fewer summer cabins than', more: 'holds more summer cabins than', by: d => `holds ${d} more summer cabins than`, subj: 'the island with {} summer cabins' }),
      lists: [
        list('cabincolour', 'Cabins painted', 'colour of cabins', 'has {} cabins', "doesn't have {} cabins", ['Red = red', 'Yellow = yellow', 'Blue = blue', 'White = white', 'Green = green',
          'Pink = pink', 'Grey = grey', 'Orange = orange', 'Striped = striped', 'Wooden = plain wooden'], 'the island with {} cabins'),
        list('islandknown', 'Known for', 'what it is known for', 'is known for {}', "isn't known for {}", ['Strawberries = strawberries', 'Wild swimming = wild swimming', 'Seabirds = seabirds', 'Smoked fish = smoked fish', 'Blueberries = blueberries',
          'Sauna = its sauna', 'Windmill = its windmill', 'Seals = seals', 'Lighthouse = its lighthouse', 'Sheep = sheep'], 'the island known for {}'),
        list('islandpost', 'Post by', 'how the post arrives', 'gets its post by {}', "doesn't get its post by {}", ['Ferry = ferry', 'Rowing boat = rowing boat', 'Kayak = kayak', 'Seaplane = seaplane', 'Sailing boat = sailing boat',
          'Motor boat = motor boat', 'Hovercraft = hovercraft', 'Cable ferry = cable ferry', 'Mail boat = mail boat', 'Sledge = sledge across the ice'], 'the island that gets its post by {}'),
      ] }));

    S.push(story({ id: 'sandwichmakers', group: G1, title: 'The Open Sandwich Makers', personName: 'Cook', entity: 'cook', entities: 'cooks',
      intro: n => `${Cap(WORDS[n])} cooks spent a busy lunchtime making open sandwiches in their little cafés in Copenhagen.`,
      anchor: count({ id: 'sandwiches', name: 'Sandwiches', noun: 'number of sandwiches', start: 20, step: 10, fmt: v => v + ' sandwiches', who: 'made {} sandwiches', neg: "didn't make {} sandwiches",
        less: 'made fewer sandwiches than', more: 'made more sandwiches than', by: d => `made ${d} more sandwiches than` }),
      lists: [
        list('topping', 'Topping', 'favourite topping', 'liked to use {}', "didn't like to use {}", ['Egg and prawns = egg and prawns', 'Cheese and radish = cheese and radish', 'Potato = potato and chives', 'Smoked salmon = smoked salmon', 'Roast beef = roast beef',
          'Herring = pickled herring', 'Avocado = avocado', 'Ham = ham and cucumber', 'Tomato = tomato and cress', 'Chicken = chicken and apple']),
        list('breadkind', 'Bread', 'bread', 'baked {} bread', "didn't bake {} bread", ['Dark rye = dark rye', 'White = white', 'Seeded = seeded', 'Sourdough = sourdough', 'Oat = oat',
          'Spelt = spelt', 'Malted = malted', 'Brown = brown', 'Poppy seed = poppy seed', 'Caraway = caraway'], 'the cook who baked {} bread'),
        list('cafesign', 'Café sign', 'colour of café sign', 'worked under {} sign', "didn't work under {} sign", ['Blue = a blue', 'Red = a red', 'Green = a green', 'Yellow = a yellow', 'Navy = a navy',
          'Black = a black', 'Orange = an orange', 'Pink = a pink', 'Gold = a gold', 'Striped = a striped'], 'the cook with {} sign'),
      ] }));

    S.push(story({ id: 'wildlifephotos', group: G1, title: 'The Wildlife Photographers', personName: 'Photographer', entity: 'photographer', entities: 'photographers',
      intro: n => `${Cap(WORDS[n])} photographers spent a week in the forests of Sweden, hoping for pictures of moose.`,
      anchor: count({ id: 'moose', name: 'Moose', noun: 'number of moose', start: 2, step: 1, fmt: v => v + ' moose', who: 'photographed {} moose', neg: "didn't photograph {} moose",
        less: 'photographed fewer moose than', more: 'photographed more moose than', by: d => `photographed ${WORDS[d]} more moose than` }),
      lists: [
        list('alsosnapped', 'Also snapped', 'other animal', 'also snapped {}', "didn't also snap {}", ['Lynx = a lynx', 'Otter = an otter', 'Owl = an owl', 'Red squirrel = a red squirrel', 'Badger = a badger',
          'Woodpecker = a woodpecker', 'Fox = a fox', 'Hare = a hare', 'Beaver = a beaver', 'Crane = a crane']),
        list('hide', 'Hide', 'place they waited', 'waited in {}', "didn't wait in {}", ['Hut = a hut', 'Tree hide = a tree hide', 'Tent = a tent', 'Boat = a boat', 'Snow hole = a snow hole',
          'Log cabin = a log cabin', 'Car = a car', 'Tower = a tower', 'Shed = a shed', 'Treehouse = a treehouse']),
        list('wplunch', 'Lunch', 'lunch', 'ate {} for lunch', "didn't eat {} for lunch", ['Pea soup = pea soup', 'Meatballs = meatballs', 'Crispbread = crispbread and cheese', 'Cinnamon bun = a cinnamon bun', 'Sandwich = a sandwich',
          'Pasta = pasta', 'Pancakes = pancakes', 'Fish cakes = fish cakes', 'Bean stew = bean stew', 'Apple pie = apple pie']),
      ] }));

    S.push(story({ id: 'ponytrek', group: G1, title: 'The Pony Trek Guides', personName: 'Guide', entity: 'guide', entities: 'guides',
      intro: n => `${Cap(WORDS[n])} guides led groups of riders across Iceland on the island's sturdy little horses.`,
      anchor: count({ id: 'riders', name: 'Riders', noun: 'number of riders', start: 4, step: 2, fmt: v => v + ' riders', who: 'led {} riders', neg: "didn't lead {} riders",
        less: 'led fewer riders than', more: 'led more riders than', by: d => `led ${d} more riders than` }),
      lists: [
        list('ponycolour', 'Pony', 'colour of pony', 'had {} pony', "didn't have {} pony", ['Chestnut = a chestnut', 'Grey = a grey', 'Black = a black', 'Palomino = a palomino', 'Bay = a bay',
          'Dun = a dun', 'White = a white', 'Spotted = a spotted', 'Cream = a cream', 'Roan = a roan'], 'the guide with {} pony'),
        list('rodepast', 'Trail past', 'what the trail passed', 'rode past {}', "didn't ride past {}", ['Waterfall = a waterfall', 'Lava field = a lava field', 'Black beach = a black beach', 'Hot spring = a hot spring', 'Glacier = a glacier',
          'Geyser = a geyser', 'Crater lake = a crater lake', 'Puffin cliff = a puffin cliff', 'Moss field = a moss field', 'Sheep farm = a sheep farm']),
        list('guidewore', 'Wore', 'thing they wore', 'wore {}', "didn't wear {}", ['Woolly jumper = a woolly jumper', 'Rain jacket = a rain jacket', 'Fleece = a fleece', 'Padded coat = a padded coat', 'Bobble hat = a bobble hat',
          'Scarf = a scarf', 'Gilet = a gilet', 'Wax jacket = a wax jacket', 'Thick gloves = thick gloves', 'Poncho = a poncho']),
      ] }));

    // ---------- France and the Low Countries (11-20) ----------
    const G2 = 'France and the Low Countries';

    S.push(story({ id: 'croissantclass', group: G2, title: 'The Croissant Class',
      intro: n => `${Cap(WORDS[n])} children spent a morning in a little Paris bakery, learning to make croissants from the baker.`,
      anchor: count({ id: 'croissants', name: 'Croissants', noun: 'number of croissants', start: 3, step: 1, fmt: v => v + ' croissants', who: 'baked {} croissants', neg: "didn't bake {} croissants",
        less: 'baked fewer croissants than', more: 'baked more croissants than', by: d => `baked ${WORDS[d]} more croissant${s_(d)} than` }),
      lists: [
        list('alsomade', 'Also made', 'other thing they made', 'made {}', "didn't make {}", ['Pain au chocolat = a pain au chocolat', 'Baguette = a baguette', 'Brioche = a brioche', 'Apple tart = an apple tart', 'Cream puff = a cream puff',
          'Madeleine = a madeleine', 'Fruit tart = a fruit tart', 'Crepe = a crepe', 'Little loaf = a little loaf', 'Eclair = an eclair']),
        list('ccapron', 'Apron', 'apron', 'wore {} apron', "didn't wear {} apron", ['Striped = a striped', 'Red = a red', 'White = a white', 'Blue = a blue', 'Green = a green',
          'Yellow = a yellow', 'Spotty = a spotty', 'Checked = a checked', 'Pink = a pink', 'Purple = a purple'], 'the child in {} apron'),
        list('cctookhome', 'Took home', 'thing they took home', 'took home {}', "didn't take home {}", ['Paper bag = a paper bag', 'Rolling pin = a rolling pin', 'Recipe card = a recipe card', "Chef's hat = a chef's hat", 'Whisk = a whisk',
          'Cookie cutter = a cookie cutter', 'Tea towel = a tea towel', 'Postcard = a postcard', 'Jam = a jar of jam', 'Badge = a badge']),
      ] }));

    S.push(story({ id: 'tulipfields', group: G2, title: 'The Tulip Fields',
      intro: n => `${Cap(WORDS[n])} children cycled along the flat country lanes of the Netherlands, past fields striped with tulips.`,
      anchor: count({ id: 'windmillscounted', name: 'Windmills', noun: 'number of windmills', start: 2, step: 1, fmt: v => v + ' windmills', who: 'counted {} windmills', neg: "didn't count {} windmills",
        less: 'counted fewer windmills than', more: 'counted more windmills than', by: d => `counted ${WORDS[d]} more windmill${s_(d)} than` }),
      lists: [
        list('tfbike', 'Bike', 'colour of bike', 'cycled on {} bike', "didn't cycle on {} bike", ['Red = a red', 'Blue = a blue', 'Yellow = a yellow', 'Green = a green', 'Orange = an orange',
          'Black = a black', 'Silver = a silver', 'Pink = a pink', 'Purple = a purple', 'Tandem = a tandem'], 'the child on {} bike'),
        list('tftulips', 'Tulips', 'favourite tulips', 'liked {} tulips best', "didn't like {} tulips best", ['Red tulips = red', 'Yellow tulips = yellow', 'Pink tulips = pink', 'Striped tulips = striped', 'Purple tulips = purple',
          'Orange tulips = orange', 'White tulips = white', 'Frilly tulips = frilly', 'Black tulips = black', 'Peach tulips = peach'], 'the child who liked {} tulips best'),
        list('tfsnack', 'Snack', 'snack', 'snacked on {}', "didn't snack on {}", ['Stroopwafel = a stroopwafel', 'Cheese cubes = cheese cubes', 'Apple = an apple', 'Pancake = a pancake', 'Mini pancakes = mini pancakes',
          'Pear = a pear', 'Raisins = raisins', 'Ice cream = an ice cream', 'Cheese sandwich = a cheese sandwich', 'Cinnamon biscuit = a cinnamon biscuit']),
      ] }));

    S.push(story({ id: 'chocolateworkshop', group: G2, title: 'The Chocolate Workshop',
      intro: n => `${Cap(WORDS[n])} children joined a chocolate workshop in Belgium, making and packing their own chocolates.`,
      anchor: count({ id: 'chocolates', name: 'Chocolates', noun: 'number of chocolates', start: 6, step: 2, fmt: v => v + ' chocolates', who: 'made {} chocolates', neg: "didn't make {} chocolates",
        less: 'made fewer chocolates than', more: 'made more chocolates than', by: d => `made ${d} more chocolates than` }),
      lists: [
        list('chocshape', 'Shape', 'shape', 'shaped their chocolates like {}', "didn't shape their chocolates like {}", ['Heart = a heart', 'Shell = a shell', 'Star = a star', 'Seahorse = a seahorse', 'Teddy bear = a teddy bear',
          'Car = a car', 'Flower = a flower', 'Fish = a fish', 'Moon = a moon', 'Leaf = a leaf']),
        list('chocfilling', 'Filling', 'filling', 'chose {} for the filling', "didn't choose {} for the filling", ['Praline = praline', 'Caramel = caramel', 'Strawberry = strawberry', 'Mint = mint', 'Orange = orange',
          'Hazelnut = hazelnut', 'Raspberry = raspberry', 'Coconut = coconut', 'Banana = banana', 'Vanilla = vanilla cream']),
        list('chocbox', 'Gift box', 'colour of gift box', 'took away {} gift box', "didn't take away {} gift box", ['Gold = a gold', 'Red = a red', 'Blue = a blue', 'Silver = a silver', 'Green = a green',
          'Purple = a purple', 'Pink = a pink', 'Striped = a striped', 'Spotty = a spotty', 'White = a white'], 'the child with {} gift box'),
      ] }));

    S.push(story({ id: 'lavenderhills', group: G2, title: 'The Lavender Hills',
      intro: n => `${Cap(WORDS[n])} children walked through the purple lavender fields of Provence on a hot, buzzing summer day.`,
      anchor: count({ id: 'bunches', name: 'Bunches', noun: 'number of bunches', start: 2, step: 1, fmt: v => v + ' bunches', who: 'picked {} bunches of lavender', neg: "didn't pick {} bunches of lavender",
        less: 'picked fewer bunches than', more: 'picked more bunches than', by: d => `picked ${WORDS[d]} more bunch${d > 1 ? 'es' : ''} than` }),
      lists: [
        list('lhspotted', 'Spotted', 'thing they spotted', 'spotted {}', "didn't spot {}", ['Butterfly = a butterfly', 'Bee = a bee', 'Lizard = a lizard', 'Sunflowers = a sunflower field', 'Goat = a goat',
          'Olive tree = an olive tree', 'Cicada = a cicada', 'Swallow = a swallow', 'Hare = a hare', 'Beetle = a beetle']),
        list('lhhat', 'Sun hat', 'sun hat', 'wore {} sun hat', "didn't wear {} sun hat", ['Straw = a straw', 'Pink = a pink', 'Blue = a blue', 'Spotty = a spotty', 'White = a white',
          'Yellow = a yellow', 'Floppy = a floppy', 'Striped = a striped', 'Green = a green', 'Wide = a wide'], 'the child in {} sun hat'),
        list('lhmade', 'Made', 'thing they made', 'made {}', "didn't make {}", ['Lavender bag = a lavender bag', 'Crown = a crown', 'Bookmark = a bookmark', 'Painting = a painting', 'Card = a card',
          'Bracelet = a bracelet', 'Flower picture = a pressed flower picture', 'Wand = a wand', 'Necklace = a necklace', 'Posy = a posy']),
      ] }));

    S.push(story({ id: 'tidalisland', group: G2, title: 'The Tidal Island',
      intro: n => `${Cap(WORDS[n])} children walked across the wet sand to a little island off the French coast while the tide was out.`,
      anchor: count({ id: 'shellsfound', name: 'Shells', noun: 'number of shells', start: 4, step: 2, fmt: v => v + ' shells', who: 'found {} shells', neg: "didn't find {} shells",
        less: 'found fewer shells than', more: 'found more shells than', by: d => `found ${d} more shells than` }),
      lists: [
        list('walkedacross', 'Walked across', 'how they walked across', 'walked across {}', "didn't walk across {}", ['Barefoot = barefoot', 'Wellies = in wellies', 'Sandals = in sandals', 'Trainers = in trainers', 'Flip-flops = in flip-flops',
          'Jelly shoes = in jelly shoes', 'Boots = in walking boots', 'Water shoes = in water shoes', 'Tiptoe = on tiptoe', 'Socks = in old socks']),
        list('tisaw', 'Saw', 'thing they saw', 'saw {}', "didn't see {}", ['Lighthouse = a lighthouse', 'Heron = a heron', 'Crab = a crab', 'Sandcastle = a sandcastle', 'Seal = a seal',
          'Oystercatcher = an oystercatcher', 'Shrimp = a shrimp', 'Jellyfish = a jellyfish', 'Starfish = a starfish', 'Stranded boat = a boat sitting on the sand']),
        list('tiate', 'Ate', 'food', 'ate {}', "didn't eat {}", ['Crepe = a crepe', 'Galette = a galette', 'Ice cream = an ice cream', 'Sandwich = a sandwich', 'Apple tart = an apple tart',
          'Butter biscuit = a butter biscuit', 'Waffle = a waffle', 'Chips = chips', 'Baguette = a baguette', 'Cherries = cherries']),
      ] }));

    S.push(story({ id: 'windmills', group: G2, title: 'The Windmills', personName: 'Windmill', entity: 'windmill', entities: 'windmills', copula: 'is', ownNames: true,
      names: ['Busy Bee', 'Creaky Joe', 'Flour Queen', 'Golden Sails', 'Kite Mill', 'Little Breeze', 'Old Grinder', 'Puffing Polly', 'Sunny Sails', 'Tall Tom'],
      intro: n => `${Cap(WORDS[n])} old windmills turn in the breeze across the flat green fields of the Netherlands.`,
      anchor: count({ id: 'floors', name: 'Floors', noun: 'number of floors', start: 3, step: 1, fmt: v => v + ' floors', who: 'has {} floors', neg: "doesn't have {} floors",
        less: 'has fewer floors than', more: 'has more floors than', by: d => `has ${WORDS[d]} more floor${s_(d)} than`, subj: 'the windmill with {} floors' }),
      lists: [
        list('sails', 'Sails', 'colour of sails', 'turns {} sails', "doesn't turn {} sails", ['White = white', 'Red = red', 'Blue = blue', 'Patched = patched', 'Green = green',
          'Striped = striped', 'Yellow = yellow', 'Brown = brown', 'Grey = grey', 'Black = black'], 'the windmill with {} sails'),
        list('grinds', 'Grinds', 'what it grinds', 'grinds {}', "doesn't grind {}", ['Wheat = wheat', 'Oats = oats', 'Spices = spices', 'Mustard = mustard seeds', 'Rye = rye',
          'Corn = corn', 'Barley = barley', 'Peppercorns = peppercorns', 'Rice = rice', 'Buckwheat = buckwheat'], 'the windmill that grinds {}'),
        list('millby', 'Stands by', 'what it stands by', 'stands by {}', "doesn't stand by {}", ['Canal = a canal', 'Tulip field = a tulip field', 'Dyke = a dyke', 'Village = a village', 'River = a river',
          'Lake = a lake', 'Bridge = a bridge', 'Farm = a farm', 'Road = a road', 'Harbour = a harbour'], 'the windmill by {}'),
      ] }));

    S.push(story({ id: 'cheesemarket', group: G2, title: 'The Cheese Market', personName: 'Carrier', entity: 'carrier', entities: 'carriers',
      intro: n => `${Cap(WORDS[n])} cheese carriers worked at a busy summer cheese market in the Netherlands, carrying big round cheeses on wooden stretchers.`,
      anchor: count({ id: 'cheeses', name: 'Cheeses', noun: 'number of cheeses', start: 10, step: 5, fmt: v => v + ' cheeses', who: 'carried {} cheeses', neg: "didn't carry {} cheeses",
        less: 'carried fewer cheeses than', more: 'carried more cheeses than', by: d => `carried ${d} more cheeses than` }),
      lists: [
        list('hatribbon', 'Hat ribbon', 'colour of hat ribbon', 'wore a straw hat with {} ribbon', "didn't wear a straw hat with {} ribbon", ['Red = a red', 'Blue = a blue', 'Green = a green', 'Yellow = a yellow', 'Orange = an orange',
          'White = a white', 'Striped = a striped', 'Purple = a purple', 'Pink = a pink', 'Black = a black'], 'the carrier with {} ribbon'),
        list('favcheese', 'Favourite', 'favourite cheese', 'liked {} best', "didn't like {} best", ['Smoked = smoked cheese', 'Herb = herb cheese', 'Cumin = cumin cheese', 'Goat = goat cheese', 'Mild = mild cheese',
          'Old = old cheese', 'Pepper = pepper cheese', 'Nettle = nettle cheese', 'Mustard = mustard cheese', 'Baby = baby cheeses']),
        list('setup', 'Set up by', 'where they set up', 'set up beside {}', "didn't set up beside {}", ['Weigh house = the weigh house', 'Boat = a boat', 'Cart = a cart', 'Town hall = the town hall', 'Fountain = a fountain',
          'Canal bridge = a canal bridge', 'Flower seller = a flower seller', 'Bakery = a bakery', 'Bell tower = the bell tower', 'Organ = a street organ']),
      ] }));

    S.push(story({ id: 'riversidepainters', group: G2, title: 'The Riverside Painters', personName: 'Painter', entity: 'painter', entities: 'painters',
      intro: n => `${Cap(WORDS[n])} painters spent a sunny week painting beside a river in France.`,
      anchor: count({ id: 'paintings', name: 'Paintings', noun: 'number of paintings', start: 2, step: 1, fmt: v => v + ' paintings', who: 'finished {} paintings', neg: "didn't finish {} paintings",
        less: 'finished fewer paintings than', more: 'finished more paintings than', by: d => `finished ${WORDS[d]} more painting${s_(d)} than` }),
      lists: [
        list('painted', 'Painted', 'subject', 'painted {}', "didn't paint {}", ['Bridge = a bridge', 'Boat = a boat', 'Water lilies = water lilies', 'Cafe = a riverside cafe', 'Willow = a willow tree',
          'Swan = a swan', 'Sunset = a sunset', 'Bandstand = a bandstand', 'Poplars = a row of poplar trees', 'Picnic = a picnic']),
        list('easel', 'Easel', 'easel', 'set up {} easel', "didn't set up {} easel", ['Wooden = a wooden', 'Metal = a metal', 'Folding = a folding', 'Tall = a tall', 'Tiny = a tiny',
          'Green = a green', 'Red = a red', 'White = a white', 'Wobbly = a wobbly', 'Old = an old'], 'the painter with {} easel'),
        list('painterwore', 'Wore', 'thing they wore', 'wore {}', "didn't wear {}", ['Beret = a beret', 'Straw hat = a straw hat', 'Smock = a smock', 'Scarf = a scarf', 'Striped top = a striped top',
          'Apron = an apron', 'Cap = a cap', 'Bow tie = a bow tie', 'Dungarees = dungarees', 'Big coat = a big coat']),
      ] }));

    S.push(story({ id: 'bikerace', group: G2, title: 'The Big Bike Race', personName: 'Rider', entity: 'rider', entities: 'riders',
      intro: n => `${Cap(WORDS[n])} riders raced through the French countryside in a long, hilly bike race.`,
      anchor: placed({ id: 'raceplace', name: 'Finished', verb: 'finished', base: 'finish' }),
      lists: [
        list('raceJersey', 'Jersey', 'jersey', 'wore {} jersey', "didn't wear {} jersey", ['Yellow = a yellow', 'Green = a green', 'Polka dot = a polka dot', 'White = a white', 'Red = a red',
          'Blue = a blue', 'Black = a black', 'Orange = an orange', 'Purple = a purple', 'Striped = a striped'], 'the rider in {} jersey'),
        list('racebike', 'Bike', 'bike', 'rode {} bike', "didn't ride {} bike", ['Carbon = a carbon', 'Steel = a steel', 'Silver = a silver', 'Gold = a gold', 'Lime = a lime',
          'Turquoise = a turquoise', 'Chrome = a chrome', 'Bronze = a bronze', 'Copper = a copper', 'Titanium = a titanium'], 'the rider on {} bike'),
        list('racesnack', 'Snack', 'snack', 'ate {} on the way', "didn't eat {} on the way", ['Banana = a banana', 'Energy bar = an energy bar', 'Rice cake = a rice cake', 'Croissant = a croissant', 'Jam sandwich = a jam sandwich',
          'Flapjack = a flapjack', 'Raisins = raisins', 'Apple = an apple', 'Cereal bar = a cereal bar', 'Fig roll = a fig roll']),
      ] }));

    S.push(story({ id: 'paintedwalls', group: G2, title: 'The Painted Walls', personName: 'Mural', entity: 'mural', entities: 'murals', copula: 'is', ownNames: true,
      names: ['Ace Reporter', 'Bubble Bob', 'Detective Duck', 'Flying Tram', 'Giant Snail', 'Jolly Sailor', 'Moon Boy', 'Rocket Ride', 'Sleepy Dog', 'Twin Pilots'],
      intro: n => `${Cap(WORDS[n])} giant comic-strip murals brighten the walls of Brussels, each showing a different character.`,
      anchor: count({ id: 'muralheight', name: 'Height', noun: 'height', start: 6, step: 2, fmt: v => v + ' m', who: 'stands {} metres tall', neg: "doesn't stand {} metres tall",
        less: 'is shorter than', more: 'is taller than', by: d => `is ${d} metres taller than`, subj: 'the mural that stands {} metres tall' }),
      lists: [
        list('muralcolours', 'Colours', 'colours', 'is painted in {}', "isn't painted in {}", ['Blue and yellow = blue and yellow', 'Red and white = red and white', 'Green and orange = green and orange', 'Rainbow = all the colours of the rainbow', 'Pink and purple = pink and purple',
          'Black and white = black and white', 'Sky blue = sky blue', 'Red and gold = red and gold', 'Teal and orange = teal and orange', 'Brown and cream = brown and cream'], 'the mural painted in {}'),
        list('muralstreet', 'Where', 'where it is', 'decorates a wall {}', "doesn't decorate a wall {}", ['Cafe = by a cafe', 'Park = by a park', 'Station = by a station', 'School = by a school', 'Bakery = by a bakery',
          'Car park = by a car park', 'Library = by a library', 'Cinema = by a cinema', 'Playground = by a playground', 'Canal = by a canal'], 'the mural {}'),
        list('muralbeneath', 'Beneath it', 'what is beneath it', 'has {} beneath it', "doesn't have {} beneath it", ['Bench = a bench', 'Bike rack = a bike rack', 'Flower bed = a flower bed', 'Lamp post = a lamp post', 'Fountain = a fountain',
          'Bus stop = a bus stop', 'Waffle stall = a waffle stall', 'Post box = a post box', 'Tree = a tree', 'Busker = a busker'], 'the mural with {} beneath it'),
      ] }));

    // ---------- Germany and the Alps (21-30) ----------
    const G3 = 'Germany and the Alps';

    S.push(story({ id: 'goatfarm', group: G3, title: 'The Mountain Goat Farm',
      intro: n => `${Cap(WORDS[n])} children spent a day helping on a little farm high in the Swiss mountains, where cowbells clanked all day.`,
      anchor: count({ id: 'goatsfed', name: 'Goats', noun: 'number of goats', start: 2, step: 1, fmt: v => v + ' goats', who: 'fed {} goats', neg: "didn't feed {} goats",
        less: 'fed fewer goats than', more: 'fed more goats than', by: d => `fed ${WORDS[d]} more goat${s_(d)} than` }),
      lists: [
        list('goatname', 'Goat', 'goat', 'looked after a goat called {}', "didn't look after a goat called {}", ['Flocke = Flocke', 'Bella = Bella', 'Bruno = Bruno', 'Edelweiss = Edelweiss', 'Sepp = Sepp',
          'Gretel = Gretel', 'Nelli = Nelli', 'Bobo = Bobo', 'Lotte = Lotte', 'Fritzi = Fritzi']),
        list('goatjob', 'Helped by', 'job', 'helped by {}', "didn't help by {}", ['Cowbell = ringing the cowbell', 'Eggs = collecting eggs', 'Hay = stacking hay', 'Cheese = stirring the cheese', 'Barn = sweeping the barn',
          'Buckets = filling water buckets', 'Cows = brushing the cows', 'Berries = picking berries', 'Milk = carrying milk', 'Rabbits = feeding the rabbits']),
        list('goatsnack', 'Snack', 'snack', 'enjoyed {}', "didn't enjoy {}", ['Cheese on bread = cheese on bread', 'Pretzel = a pretzel', 'Apple = an apple', 'Hot milk = hot milk', 'Apple cake = a slice of apple cake',
          'Yoghurt = a yoghurt', 'Cherries = cherries', 'Muesli bar = a muesli bar', 'Ham roll = a ham roll', 'Carrot = a carrot']),
      ] }));

    S.push(story({ id: 'tobogganrun', group: G3, title: 'The Toboggan Run',
      intro: n => `${Cap(WORDS[n])} children spent a snowy afternoon on a long, twisting toboggan run in the Austrian mountains.`,
      anchor: count({ id: 'runs', name: 'Runs', noun: 'number of runs', start: 2, step: 1, fmt: v => v + ' runs', who: 'made {} runs', neg: "didn't make {} runs",
        less: 'made fewer runs than', more: 'made more runs than', by: d => `made ${WORDS[d]} more run${s_(d)} than` }),
      lists: [
        list('toboggan', 'Toboggan', 'toboggan', 'rode {} toboggan', "didn't ride {} toboggan", ['Wooden = a wooden', 'Red = a red', 'Blue = a blue', 'Green = a green', 'Yellow = a yellow',
          'Orange = an orange', 'Purple = a purple', 'Striped = a striped', 'Old = an old', 'Shiny = a shiny'], 'the child on {} toboggan'),
        list('tobhat', 'Hat', 'hat', 'wore {} hat', "didn't wear {} hat", ['Bobble = a bobble', 'Earflap = an earflap', 'Tasselled = a tasselled', 'Fluffy = a fluffy', 'Woolly = a woolly',
          'Pink = a pink', 'Rainbow = a rainbow', 'Knitted = a knitted', 'Ski = a ski', 'Fox = a fox'], 'the child in {} hat'),
        list('tobwarm', 'Warmed up with', 'thing they warmed up with', 'warmed up with {}', "didn't warm up with {}", ['Hot chocolate = hot chocolate', 'Apple strudel = apple strudel', 'Soup = soup', 'Sausage = a sausage', 'Pancakes = pancakes',
          'Apple juice = hot apple juice', 'Waffle = a waffle', 'Dumplings = dumplings', 'Gingerbread = gingerbread', 'Hot milk = hot milk']),
      ] }));

    S.push(story({ id: 'toymuseum', group: G3, title: 'The Toy Museum',
      intro: n => `${Cap(WORDS[n])} children visited a big old toy museum in Germany, full of toys from long ago.`,
      anchor: count({ id: 'teddies', name: 'Teddies', noun: 'number of teddy bears', start: 2, step: 1, fmt: v => v + ' teddies', who: 'found {} teddy bears', neg: "didn't find {} teddy bears",
        less: 'found fewer teddy bears than', more: 'found more teddy bears than', by: d => `found ${WORDS[d]} more teddy bear${s_(d)} than` }),
      lists: [
        list('toybest', 'Liked best', 'favourite toy', 'liked {} best', "didn't like {} best", ['Rocking horse = the rocking horse', "Dolls' house = the dolls' house", 'Tin robot = the tin robot', 'Train set = the train set', 'Puppet theatre = the puppet theatre',
          'Marble run = the marble run', 'Clockwork mouse = the clockwork mouse', 'Toy shop = the toy shop', 'Pram = the dolls\' pram', 'Jack-in-the-box = the jack-in-the-box']),
        list('toydrew', 'Drew', 'thing they drew', 'drew {}', "didn't draw {}", ['Teddy = a teddy', 'Kite = a kite', 'Spinning top = a spinning top', 'Toy soldier = a toy soldier', 'Tin drum = a tin drum',
          'Wooden duck = a wooden duck', 'Ball = a ball', 'Skittles = skittles', 'Hobby horse = a hobby horse', 'Sailing boat = a sailing boat']),
        list('toybought', 'Bought', 'thing they bought', 'bought {}', "didn't buy {}", ['Yo-yo = a yo-yo', 'Marbles = a bag of marbles', 'Wind-up frog = a wind-up frog', 'Puzzle = a puzzle', 'Whistle = a whistle',
          'Kaleidoscope = a kaleidoscope', 'Finger puppet = a finger puppet', 'Bouncy ball = a bouncy ball', 'Pencil = a pencil', 'Postcard = a postcard']),
      ] }));

    S.push(story({ id: 'rhinecruise', group: G3, title: 'The Rhine Cruise',
      intro: n => `${Cap(WORDS[n])} children sailed along the river Rhine in Germany on a big white riverboat, past castles on the hills.`,
      anchor: count({ id: 'boatswaved', name: 'Waved at', noun: 'number of boats', start: 3, step: 1, fmt: v => v + ' boats', who: 'waved at {} boats', neg: "didn't wave at {} boats",
        less: 'waved at fewer boats than', more: 'waved at more boats than', by: d => `waved at ${WORDS[d]} more boat${s_(d)} than` }),
      lists: [
        list('rcspotted', 'Spotted', 'thing they spotted', 'spotted {}', "didn't spot {}", ['Castle = a castle', 'Hilltop village = a hilltop village', 'Swan = a swan', 'Barge = a barge', 'Heron = a heron',
          'Cable car = a cable car', 'Ruined tower = a ruined tower', 'Train = a train', 'Ferry = a ferry', 'Cormorant = a cormorant']),
        list('rcsat', 'Sat', 'place they sat', 'sat {}', "didn't sit {}", ['Top deck = on the top deck', 'Front = at the front', 'Back = at the back', 'Window = inside by the window', 'Captain = by the captain',
          'Cafe = near the cafe', 'Umbrella = under an umbrella', 'Stairs = on the stairs', 'Railings = by the railings', 'Bench = on a long bench']),
        list('rcate', 'Ate', 'food', 'ate {}', "didn't eat {}", ['Pretzel = a pretzel', 'Apple cake = apple cake', 'Sausage roll = a sausage roll', 'Ice cream = an ice cream', 'Cheese sandwich = a cheese sandwich',
          'Plum cake = plum cake', 'Hot dog = a hot dog', 'Strawberries = strawberries', 'Waffle = a waffle', 'Chips = chips']),
      ] }));

    S.push(story({ id: 'skischool', group: G3, title: 'The Ski School',
      intro: n => `${Cap(WORDS[n])} children spent a week at ski school in the Alps, learning to ski on the gentle slopes.`,
      anchor: count({ id: 'slopes', name: 'Slopes', noun: 'number of slopes', start: 2, step: 1, fmt: v => v + ' slopes', who: 'tried {} slopes', neg: "didn't try {} slopes",
        less: 'tried fewer slopes than', more: 'tried more slopes than', by: d => `tried ${WORDS[d]} more slope${s_(d)} than` }),
      lists: [
        list('skisuit', 'Ski suit', 'ski suit', 'wore {} ski suit', "didn't wear {} ski suit", ['Red = a red', 'Blue = a blue', 'Purple = a purple', 'Green = a green', 'Orange = an orange',
          'Yellow = a yellow', 'Pink = a pink', 'Black = a black', 'Silver = a silver', 'Spotty = a spotty'], 'the child in {} ski suit'),
        list('skilearned', 'Learned', 'thing they learned', 'learned {}', "didn't learn {}", ['Snowplough = the snowplough', 'Turning = turning', 'Stopping = stopping', 'Button lift = the button lift', 'Getting up = getting up after a fall',
          'Side-stepping = side-stepping', 'Zigzag = the zigzag', 'Bumps = going over a bump', 'Gates = skiing through gates', 'Carrying skis = carrying skis']),
        list('skiprize', 'Prize', 'prize', 'won {}', "didn't win {}", ['Badge = a badge', 'Medal = a medal', 'Certificate = a certificate', 'Sticker = a sticker', 'Cup = a little cup',
          'Rosette = a rosette', 'Keyring = a keyring', 'Pencil = a pencil', 'Woolly hat = a woolly hat', 'Postcard = a postcard']),
      ] }));

    S.push(story({ id: 'mountainhuts', group: G3, title: 'The Mountain Huts', personName: 'Hut', entity: 'hut', entities: 'huts', copula: 'is', ownNames: true,
      names: ['Cowbell Hut', 'Edelweiss Hut', 'Gentian Lodge', 'Ibex Hut', 'Marmot Lodge', 'Nest Hut', 'Pine Lodge', 'Snowfinch Hut', 'Two Peaks', 'Wildflower Hut'],
      intro: n => `${Cap(WORDS[n])} cosy mountain huts welcome walkers high in the Alps, each with a warm kitchen.`,
      anchor: count({ id: 'hutheight', name: 'Height', noun: 'height', start: 2000, step: 100, say: comma, fmt: v => comma(v) + ' m', who: 'sits {} metres up', neg: "doesn't sit {} metres up",
        less: 'sits lower than', more: 'sits higher than', by: d => `sits ${d} metres higher than`, subj: 'the hut that sits {} metres up' }),
      lists: [
        list('hutserves', 'Serves', 'food', 'serves {}', "doesn't serve {}", ['Soup = soup', 'Strudel = apple strudel', 'Dumplings = dumplings', 'Cheese on toast = cheese on toast', 'Rosti = rosti',
          'Pancakes = pancakes', 'Sausages = sausages', 'Hot chocolate = hot chocolate', 'Plum cake = plum cake', 'Muesli = muesli'], 'the hut that serves {}'),
        list('hutshutters', 'Shutters', 'shutters', 'has {} shutters', "doesn't have {} shutters", ['Green = green', 'Red = red', 'Blue = blue', 'Brown = brown', 'Yellow = yellow',
          'White = white', 'Grey = grey', 'Striped = striped', 'Carved = carved', 'Black = black'], 'the hut with {} shutters'),
        list('hutway', 'Reached by', 'way there', 'is reached by {}', "isn't reached by {}", ['Cable car = a cable car', 'Long path = a long path', 'Chairlift = a chairlift', 'Railway = a mountain railway', 'Zigzag trail = a zigzag trail',
          'Ladder path = a ladder path', 'Snowshoe trail = a snowshoe trail', 'Jeep track = a jeep track', 'Gondola = a gondola', 'Ski run = a ski run'], 'the hut reached by {}'),
      ] }));

    S.push(story({ id: 'clockmakers', group: G3, title: 'The Clock Makers', personName: 'Maker', entity: 'maker', entities: 'makers',
      intro: n => `${Cap(WORDS[n])} clock makers spent a month making cuckoo clocks in their workshops in the Black Forest.`,
      anchor: count({ id: 'clocks', name: 'Clocks', noun: 'number of clocks', start: 2, step: 1, fmt: v => v + ' clocks', who: 'finished {} clocks', neg: "didn't finish {} clocks",
        less: 'finished fewer clocks than', more: 'finished more clocks than', by: d => `finished ${WORDS[d]} more clock${s_(d)} than` }),
      lists: [
        list('clockshape', 'Shape', 'shape of clock', 'built clocks shaped like {}', "didn't build clocks shaped like {}", ['House = a little house', 'Tree = a tree', 'Mill = a mill', 'Lighthouse = a lighthouse', 'Castle = a castle',
          'Beehive = a beehive', 'Train = a train', 'Barn = a barn', 'Owl = an owl', 'Boat = a boat']),
        list('cuckoo', 'Cuckoo pops out of', 'where the cuckoo pops out', 'had a cuckoo that popped out of {}', "didn't have a cuckoo that popped out of {}", ['Door = a door', 'Window = a window', 'Roof = a roof', 'Chimney = a chimney', 'Hatch = a hatch',
          'Tree hollow = a tree hollow', 'Flower = a flower', 'Barrel = a barrel', 'Balcony = a balcony', 'Shutter = a shutter'], 'the maker whose cuckoo popped out of {}'),
        list('clockpaint', 'Painted', 'colour', 'painted clocks {}', "didn't paint clocks {}", ['Green = green', 'Red = red', 'Blue = blue', 'Yellow = yellow', 'White = white',
          'Black = black', 'Gold = gold', 'Brown = brown', 'Pink = pink', 'Sky blue = sky blue']),
      ] }));

    S.push(story({ id: 'alphorn', group: G3, title: 'The Alphorn Players', personName: 'Player', entity: 'player', entities: 'players',
      intro: n => `${Cap(WORDS[n])} musicians played their long wooden alphorns at a summer music festival in the Swiss mountains.`,
      anchor: count({ id: 'alptunes', name: 'Tunes', noun: 'number of tunes', start: 3, step: 1, fmt: v => v + ' tunes', who: 'played {} tunes', neg: "didn't play {} tunes",
        less: 'played fewer tunes than', more: 'played more tunes than', by: d => `played ${WORDS[d]} more tune${s_(d)} than` }),
      lists: [
        list('horndeco', 'Horn decorated with', 'decoration', 'had a horn decorated with {}', "didn't have a horn decorated with {}", ['Flowers = flowers', 'Stripes = stripes', 'Stars = stars', 'Mountains = mountains', 'Cows = cows',
          'Hearts = hearts', 'Leaves = leaves', 'Zigzags = zigzags', 'Birds = birds', 'Snowflakes = snowflakes'], 'the player whose horn was decorated with {}'),
        list('performedon', 'Played on', 'place they performed', 'performed on {}', "didn't perform on {}", ['Hilltop = a hilltop', 'Pier = a pier', 'Jetty = a jetty', 'Stage = a festival stage', 'Bridge = a bridge',
          'Balcony = a balcony', 'Boat = a boat', 'Platform = a station platform', 'Glacier = a glacier', 'Rooftop = a rooftop']),
        list('alpwore', 'Wore', 'thing they wore', 'wore {}', "didn't wear {}", ['Red waistcoat = a red waistcoat', 'Felt hat = a felt hat', 'Checked shirt = a checked shirt', 'Braces = braces', 'Velvet jacket = a velvet jacket',
          'White shirt = a white shirt', 'Feathered hat = a feathered hat', 'Knee socks = knee socks', 'Neckerchief = a neckerchief', 'Leather shorts = leather shorts']),
      ] }));

    S.push(story({ id: 'rhinecastles', group: G3, title: 'The Castles on the Rhine', personName: 'Castle', entity: 'castle', entities: 'castles', copula: 'is', ownNames: true,
      names: ['Cat Castle', 'Dragon Rock', 'Eagle Rock', 'Falcon Keep', 'Lion Hall', 'Mouse Tower', 'Owl Tower', 'Raven Hill', 'Swan Keep', 'Wolf Crag'],
      intro: n => `${Cap(WORDS[n])} old castles stand on the steep banks of the river Rhine, each one now with a new job.`,
      anchor: count({ id: 'towers', name: 'Towers', noun: 'number of towers', start: 2, step: 1, fmt: v => v + ' towers', who: 'has {} towers', neg: "doesn't have {} towers",
        less: 'has fewer towers than', more: 'has more towers than', by: d => `has ${WORDS[d]} more tower${s_(d)} than`, subj: 'the castle with {} towers' }),
      lists: [
        list('castleroof', 'Roofs', 'colour of roofs', 'shines with {} roofs', "doesn't shine with {} roofs", ['Red = red', 'Grey = grey', 'Green = green', 'Black = black', 'Blue = blue',
          'Brown = brown', 'Copper = copper', 'Golden = golden', 'Slate = slate', 'Purple = purple'], 'the castle with {} roofs'),
        list('castlenow', 'Now a', 'what it is now', 'is now {}', "isn't now {}", ['Museum = a museum', 'Hotel = a hotel', 'Cafe = a cafe', 'Youth hostel = a youth hostel', 'School = a school',
          'Library = a library', 'Music hall = a music hall', 'Restaurant = a restaurant', 'Bird sanctuary = a bird sanctuary', 'Art studio = an art studio'], 'the castle that is now {}'),
        list('castleabove', 'Stands above', 'what it stands above', 'stands above {}', "doesn't stand above {}", ['Forest = a forest', 'Village = a village', 'Cliff = a cliff', 'River bend = a river bend', 'Railway = a railway',
          'Lake = a lake', 'Orchard = an orchard', 'Harbour = a harbour', 'Bridge = a bridge', 'Island = an island'], 'the castle above {}'),
      ] }));

    S.push(story({ id: 'pretzelbakers', group: G3, title: 'The Pretzel Bakers', personName: 'Baker', entity: 'baker', entities: 'bakers',
      intro: n => `${Cap(WORDS[n])} bakers in Bavaria got up before dawn to twist and bake fresh pretzels.`,
      anchor: count({ id: 'pretzels', name: 'Pretzels', noun: 'number of pretzels', start: 20, step: 10, fmt: v => v + ' pretzels', who: 'baked {} pretzels', neg: "didn't bake {} pretzels",
        less: 'baked fewer pretzels than', more: 'baked more pretzels than', by: d => `baked ${d} more pretzels than` }),
      lists: [
        list('pretzeltop', 'Topping', 'topping', 'sprinkled pretzels with {}', "didn't sprinkle pretzels with {}", ['Salt = salt', 'Sesame = sesame seeds', 'Cheese = cheese', 'Poppy seeds = poppy seeds', 'Sunflower seeds = sunflower seeds',
          'Pumpkin seeds = pumpkin seeds', 'Sugar = sugar', 'Cinnamon = cinnamon', 'Herbs = herbs', 'Chocolate = chocolate']),
        list('bakersign', 'Shop sign', 'shop sign', 'hung up {} sign', "didn't hang up {} sign", ['Gold = a gold', 'Green = a green', 'Red = a red', 'Blue = a blue', 'Black = a black',
          'White = a white', 'Wooden = a wooden', 'Iron = an iron', 'Painted = a painted', 'Striped = a striped'], 'the baker with {} sign'),
        list('pretzelsold', 'Sold at', 'where they sold pretzels', 'sold pretzels at {}', "didn't sell pretzels at {}", ['Market = the market', 'Station = a station', 'Football = a football ground', 'School fair = a school fair', 'Zoo = a zoo',
          'Museum = a museum', 'Bus stop = a bus stop', 'Funfair = a funfair', 'Park = a park', 'Swimming pool = a swimming pool']),
      ] }));

    // ---------- Scotland, Wales and Ireland (31-40) ----------
    const G4 = 'Scotland, Wales and Ireland';

    S.push(story({ id: 'lochmonster', group: G4, title: 'The Monster in the Loch',
      intro: n => `${Cap(WORDS[n])} children spent a day by a deep Scottish loch, hoping to catch sight of the friendly monster said to live there.`,
      anchor: count({ id: 'watchhours', name: 'Watched', noun: 'number of hours', start: 2, step: 1, fmt: v => v + ' hours', who: 'watched for {} hours', neg: "didn't watch for {} hours",
        less: 'watched for less time than', more: 'watched for longer than', by: d => `watched ${WORDS[d]} hour${s_(d)} longer than` }),
      lists: [
        list('thoughtsaw', 'Thought they saw', 'thing they thought they saw', 'thought they saw {}', "didn't think they saw {}", ['Ripple = a ripple', 'Hump = a hump', 'Splash = a splash', 'Long neck = a long neck', 'Bubbles = a trail of bubbles',
          'Dark shape = a dark shape', 'Flipper = a flipper', 'Big wave = a big wave', 'Swirl = a swirl', 'Tail = a tail']),
        list('lookedthrough', 'Looked through', 'thing they looked through', 'looked through {}', "didn't look through {}", ['Binoculars = binoculars', 'Telescope = a telescope', 'Camera = a camera', 'Periscope = a periscope', 'Magnifying glass = a magnifying glass',
          'Cardboard tube = a cardboard tube', 'Window = a window', 'Sunglasses = sunglasses', 'Spyglass = a spyglass', 'Goggles = goggles']),
        list('lmsnack', 'Snack', 'snack', 'munched {}', "didn't munch {}", ['Shortbread = shortbread', 'Flapjack = a flapjack', 'Apple = an apple', 'Crisps = crisps', 'Scone = a scone',
          'Oatcakes = oatcakes', 'Cheese sandwich = a cheese sandwich', 'Banana = a banana', 'Tablet = a piece of tablet', 'Jam tart = a jam tart']),
      ] }));

    S.push(story({ id: 'welshrailway', group: G4, title: 'The Welsh Mountain Railway',
      intro: n => `${Cap(WORDS[n])} children rode a little steam train that puffs up through the mountains of Wales.`,
      anchor: count({ id: 'sheep', name: 'Sheep', noun: 'number of sheep', start: 10, step: 5, fmt: v => v + ' sheep', who: 'counted {} sheep', neg: "didn't count {} sheep",
        less: 'counted fewer sheep than', more: 'counted more sheep than', by: d => `counted ${d} more sheep than` }),
      lists: [
        list('wrcarriage', 'Carriage', 'carriage', 'rode in {}', "didn't ride in {}", ['Front = the front carriage', 'Open = the open carriage', 'Back = the back carriage', 'Observation car = the observation car', 'First class = the first-class carriage',
          'Middle = the middle carriage', 'Blue = the blue carriage', 'Red = the red carriage', 'Buffet car = the buffet car', 'Little carriage = the little carriage']),
        list('wrspotted', 'Spotted', 'thing they spotted', 'spotted {}', "didn't spot {}", ['Waterfall = a waterfall', 'Castle = a castle', 'Red kite = a red kite', 'Lake = a lake', 'Quarry = a slate quarry',
          'Mountain = a mountain', 'Stone bridge = a stone bridge', 'Tunnel = a tunnel', 'Farm = a farm', 'Pony = a pony']),
        list('wrbought', 'Bought', 'thing they bought', 'bought {}', "didn't buy {}", ['Postcard = a postcard', 'Welsh cakes = Welsh cakes', 'Toy engine = a toy engine', 'Badge = a badge', 'Slate coaster = a slate coaster',
          'Toy dragon = a toy dragon', 'Tea towel = a tea towel', 'Pencil = a pencil', 'Fudge = a bar of fudge', 'Whistle = a whistle']),
      ] }));

    S.push(story({ id: 'puffinisland', group: G4, title: 'Puffin Island',
      intro: n => `${Cap(WORDS[n])} children took a little boat out to an island off the coast of Wales where hundreds of puffins nest.`,
      anchor: count({ id: 'puffins', name: 'Puffins', noun: 'number of puffins', start: 5, step: 5, fmt: v => v + ' puffins', who: 'counted {} puffins', neg: "didn't count {} puffins",
        less: 'counted fewer puffins than', more: 'counted more puffins than', by: d => `counted ${d} more puffins than` }),
      lists: [
        list('puffindoing', 'Puffin was', 'what the puffin was doing', 'watched a puffin {}', "didn't watch a puffin {}", ['Holding fish = holding fish', 'Flying = flying', 'Digging = digging a burrow', 'Standing = standing on a rock', 'Landing = landing',
          'Waddling = waddling', 'Swimming = swimming', 'Preening = preening', 'Calling = calling', 'Peeping = peeping out of a burrow']),
        list('boatseat', 'Sat', 'place on the boat', 'sat {}', "didn't sit {}", ['Front = at the front', 'Back = at the back', 'Rail = by the rail', 'Inside = inside', 'Up top = up top',
          'Skipper = next to the skipper', 'Life rings = by the life rings', 'Bench = on a bench', 'Engine = near the engine', 'Steps = on the steps']),
        list('pialso', 'Also saw', 'other creature', 'also saw {}', "didn't also see {}", ['Seal = a seal', 'Gannet = a gannet', 'Dolphin = a dolphin', 'Razorbill = a razorbill', 'Guillemot = a guillemot',
          'Kittiwake = a kittiwake', 'Basking shark = a basking shark', 'Jellyfish = a jellyfish', 'Otter = an otter', 'Porpoise = a porpoise']),
      ] }));

    S.push(story({ id: 'highlandgames', group: G4, title: 'The Highland Games',
      intro: n => `${Cap(WORDS[n])} children took part in the children's races at a Highland Games in Scotland, with pipers playing all afternoon.`,
      anchor: count({ id: 'hgpoints', name: 'Points', noun: 'number of points', start: 5, step: 5, fmt: v => v + ' points', who: 'won {} points', neg: "didn't win {} points",
        less: 'won fewer points than', more: 'won more points than', by: d => `won ${d} more points than` }),
      lists: [
        list('hgevent', 'Event', 'event', 'entered {}', "didn't enter {}", ['Sack race = the sack race', 'Welly throwing = welly throwing', 'Tug of war = tug of war', 'Hill race = the hill race', 'Egg and spoon = the egg and spoon race',
          'Three-legged = the three-legged race', 'Long jump = the long jump', 'Beanbag throw = the beanbag throw', 'Obstacle course = the obstacle course', 'Wheelbarrow = the wheelbarrow race']),
        list('hgtartan', 'Tartan', 'tartan', 'wore {} tartan', "didn't wear {} tartan", ['Red = red', 'Green = green', 'Blue = blue', 'Yellow = yellow', 'Purple = purple',
          'Black and white = black and white', 'Brown = brown', 'Pink = pink', 'Orange = orange', 'Grey = grey'], 'the child in {} tartan'),
        list('hgwatched', 'Watched', 'thing they watched', 'watched {}', "didn't watch {}", ['Pipe band = the pipe band', 'Caber toss = the caber toss', 'Highland dancing = the Highland dancing', 'Hammer throw = the hammer throw', 'Stone put = the stone put',
          'Sheepdogs = the sheepdog show', 'Drummers = the drummers', 'Fiddlers = the fiddlers', 'Pony display = the pony display', 'Strongmen = the strongman race']),
      ] }));

    S.push(story({ id: 'irishdancing', group: G4, title: 'The Irish Dancing Class',
      intro: n => `${Cap(WORDS[n])} children joined an Irish dancing class in a village hall in Ireland, with live music to dance to.`,
      anchor: count({ id: 'steps', name: 'Steps', noun: 'number of steps', start: 3, step: 1, fmt: v => v + ' steps', who: 'learned {} steps', neg: "didn't learn {} steps",
        less: 'learned fewer steps than', more: 'learned more steps than', by: d => `learned ${WORDS[d]} more step${s_(d)} than` }),
      lists: [
        list('danceshoes', 'Shoes', 'shoes', 'danced in {} shoes', "didn't dance in {} shoes", ['Soft = soft', 'Hard = hard', 'Borrowed = borrowed', 'Brand new = brand new', 'Black = black',
          'Shiny = shiny', 'Old = old', 'Tap = tap', 'Buckled = buckled', 'Laced = laced'], 'the child in {} shoes'),
        list('dancetop', 'Top', 'top', 'wore {} top', "didn't wear {} top", ['Green = a green', 'Blue = a blue', 'Sparkly = a sparkly', 'Plain = a plain', 'Red = a red',
          'White = a white', 'Purple = a purple', 'Gold = a gold', 'Embroidered = an embroidered', 'Velvet = a velvet'], 'the child in {} top'),
        list('keptime', 'Kept time with', 'instrument', 'kept time with {}', "didn't keep time with {}", ['Fiddle = a fiddle', 'Tin whistle = a tin whistle', 'Accordion = an accordion', 'Drum = a drum', 'Guitar = a guitar',
          'Flute = a flute', 'Harp = a harp', 'Piano = a piano', 'Banjo = a banjo', 'Handclaps = handclaps']),
      ] }));

    S.push(story({ id: 'lochs', group: G4, title: 'The Lochs', personName: 'Loch', entity: 'loch', entities: 'lochs', copula: 'is', ownNames: true,
      names: ['Bramble Water', 'Cuckoo Loch', 'Deer Loch', 'Eagle Water', 'Glen Mirror', 'Heron Loch', 'Otter Pool', 'Pine Loch', 'Silver Loch', 'Thistle Water'],
      intro: n => `${Cap(WORDS[n])} quiet lochs lie among the hills of the Scottish Highlands, each with something special on it.`,
      anchor: count({ id: 'lochdepth', name: 'Depth', noun: 'depth', start: 20, step: 10, fmt: v => v + ' m', who: 'is {} metres deep', neg: "isn't {} metres deep",
        less: 'is shallower than', more: 'is deeper than', by: d => `is ${d} metres deeper than`, subj: 'the loch that is {} metres deep' }),
      lists: [
        list('lochholds', 'On it', 'thing on it', 'holds {}', "doesn't hold {}", ['Ruined tower = a ruined tower', 'Pine island = a pine island', 'Tiny cottage = a tiny cottage', 'Boathouse = a boathouse', 'Bird island = a bird island',
          'Jetty = a jetty', 'Raft = a floating raft', 'Waterfall = a waterfall', 'Sandy bay = a sandy bay', 'Stepping stones = stepping stones'], 'the loch that holds {}'),
        list('lochshore', 'Shore', 'what is round it', 'lies among {}', "doesn't lie among {}", ['Heather = heather', 'Pine woods = pine woods', 'Rocks = rocks', 'Beaches = beaches', 'Meadows = meadows',
          'Mountains = mountains', 'Birch woods = birch woods', 'Sheep fields = sheep fields', 'Bracken = bracken', 'Reeds = reeds'], 'the loch among {}'),
        list('lochvisitors', 'Visitors', 'visitors', 'welcomes {}', "doesn't welcome {}", ['Swans = swans', 'Ferry = a little ferry', 'Rowing boats = rowing boats', 'Otters = otters', 'Kayaks = kayaks',
          'Ducks = ducks', 'Paddle steamer = a paddle steamer', 'Diving birds = diving birds', 'Anglers = anglers', 'Dinghies = sailing dinghies'], 'the loch that welcomes {}'),
      ] }));

    S.push(story({ id: 'pipebands', group: G4, title: 'The Pipe Bands', personName: 'Band', entity: 'band', entities: 'bands', copula: 'is', ownNames: true,
      names: ['Bonnie Band', 'Corrie Pipers', 'Glen Drummers', 'Heather Band', 'Loch Pipers', 'Mist Band', 'Pine Pipers', 'Rowan Band', 'Stag Pipers', 'Thistle Pipers'],
      intro: n => `${Cap(WORDS[n])} pipe bands are tuning up for a big gathering in Scotland, each in its own tartan.`,
      anchor: count({ id: 'pipers', name: 'Pipers', noun: 'number of pipers', start: 6, step: 2, fmt: v => v + ' pipers', who: 'has {} pipers', neg: "doesn't have {} pipers",
        less: 'has fewer pipers than', more: 'has more pipers than', by: d => `has ${d} more pipers than`, subj: 'the band with {} pipers' }),
      lists: [
        list('bandtartan', 'Tartan', 'tartan', 'wears {} tartan', "doesn't wear {} tartan", ['Red = red', 'Green = green', 'Blue = blue', 'Grey = grey', 'Purple = purple',
          'Yellow = yellow', 'Black and white = black and white', 'Brown = brown', 'Pink = pink', 'Gold = gold'], 'the band in {} tartan'),
        list('banddrums', 'Drums', 'drums', 'beats {} drums', "doesn't beat {} drums", ['Silver = silver', 'Brass = brass', 'Wooden = wooden', 'Painted = painted', 'Chrome = chrome',
          'Copper = copper', 'Shiny = shiny', 'Old = old', 'Polished = polished', 'Bronze = bronze'], 'the band with {} drums'),
        list('bandplays', 'Plays at', 'where it plays', 'plays at {}', "doesn't play at {}", ['Games = a Highland games', 'Wedding = a wedding', 'Castle = a castle', 'Parade = a parade', 'Ceilidh = a ceilidh',
          'Harbour = a harbour', 'Football = a football match', 'School = a school', 'Gala = a gala day', 'Birthday = a birthday party'], 'the band that plays at {}'),
      ] }));

    S.push(story({ id: 'sheepdogtrials', group: G4, title: 'The Sheepdog Trials', personName: 'Shepherd', entity: 'shepherd', entities: 'shepherds',
      intro: n => `${Cap(WORDS[n])} shepherds took their dogs to a sheepdog trial on a green hillside in Wales.`,
      anchor: count({ id: 'trialpoints', name: 'Points', noun: 'number of points', start: 60, step: 5, fmt: v => v + ' points', who: 'scored {} points', neg: "didn't score {} points",
        less: 'scored fewer points than', more: 'scored more points than', by: d => `scored ${d} more points than` }),
      lists: [
        list('sheepdog', 'Dog', 'dog', 'worked with {}', "didn't work with {}", ['Collie = a collie', 'Kelpie = a kelpie', 'Spotty dog = a spotty dog', 'Shaggy dog = a shaggy dog', 'Young dog = a young dog',
          'Old dog = an old dog', 'Lively dog = a lively dog', 'Brown dog = a brown dog', 'Sleek dog = a sleek dog', 'Fluffy dog = a fluffy dog']),
        list('whistle', 'Whistle', 'whistle', 'blew {} whistle', "didn't blow {} whistle", ['Silver = a silver', 'Brass = a brass', 'Plastic = a plastic', 'Horn = a horn', 'Steel = a steel',
          'Tin = a tin', 'Wooden = a wooden', 'Red = a red', 'Copper = a copper', 'Bone = a bone'], 'the shepherd with {} whistle'),
        list('herded', 'Herded', 'animals herded', 'herded {}', "didn't herd {}", ['Lambs = lambs', 'Ewes = ewes', 'Mixed flock = a mixed flock', 'Black sheep = black sheep', 'Spotty sheep = spotty sheep',
          'Rams = woolly rams', 'Ducks = ducks', 'Geese = geese', 'Goats = goats', 'Mountain sheep = mountain sheep']),
      ] }));

    S.push(story({ id: 'fiddleplayers', group: G4, title: 'The Fiddle Players', personName: 'Fiddler', entity: 'fiddler', entities: 'fiddlers',
      intro: n => `${Cap(WORDS[n])} fiddlers played at a folk music weekend in a small town on the west coast of Ireland.`,
      anchor: count({ id: 'fiddletunes', name: 'Tunes', noun: 'number of tunes', start: 4, step: 2, fmt: v => v + ' tunes', who: 'played {} tunes', neg: "didn't play {} tunes",
        less: 'played fewer tunes than', more: 'played more tunes than', by: d => `played ${d} more tunes than` }),
      lists: [
        list('fiddle', 'Fiddle', 'fiddle', 'tuned up {} fiddle', "didn't tune up {} fiddle", ['Dark wood = a dark wood', 'Light wood = a light wood', 'Painted = a painted', 'Very old = a very old', 'Red = a red',
          'Tiny = a tiny', 'Borrowed = a borrowed', 'Shiny = a shiny', 'Five-string = a five-string', 'Battered = a battered'], 'the fiddler with {} fiddle'),
        list('fiddlein', 'Played in', 'place they performed', 'performed in {}', "didn't perform in {}", ['Cafe = a cafe', 'Village hall = a village hall', 'Festival tent = a festival tent', 'Library = a library', 'School = a school',
          'Garden = a garden', 'Museum = a museum', 'Hotel = a hotel', 'Barn = a barn', 'Bookshop = a bookshop']),
        list('joinedby', 'Joined by', 'other musician', 'was joined by {}', "wasn't joined by {}", ['Tin whistle = a tin whistle', 'Guitar = a guitar', 'Drum = a drum', 'Harp = a harp', 'Accordion = an accordion',
          'Flute = a flute', 'Banjo = a banjo', 'Singer = a singer', 'Piano = a piano', 'Mandolin = a mandolin']),
      ] }));

    S.push(story({ id: 'stonecircles', group: G4, title: 'The Stone Circles', personName: 'Circle', entity: 'circle', entities: 'circles', copula: 'is', ownNames: true,
      names: ['Fox Ring', "Giant's Dance", 'Hare Stones', "King's Ring", 'Nine Sisters', 'Owl Stones', 'Raven Ring', 'Seven Sleepers', 'Thistle Ring', 'Whispering Stones'],
      intro: n => `${Cap(WORDS[n])} ancient stone circles stand in the wild places of Scotland, Wales and Ireland.`,
      anchor: count({ id: 'stones', name: 'Stones', noun: 'number of stones', start: 6, step: 2, fmt: v => v + ' stones', who: 'has {} stones', neg: "doesn't have {} stones",
        less: 'has fewer stones than', more: 'has more stones than', by: d => `has ${d} more stones than`, subj: 'the circle with {} stones' }),
      lists: [
        list('circleon', 'Stands on', 'where it stands', 'stands on {}', "doesn't stand on {}", ['Hilltop = a hilltop', 'Moor = a moor', 'Clifftop = a clifftop', 'Hillside = a hillside', 'Headland = a headland',
          'Island = an island', 'Ridge = a ridge', 'Riverbank = a riverbank', 'Meadow = a meadow', 'Sand dune = a sand dune'], 'the circle on {}'),
        list('circlecovered', 'Covered in', 'what covers it', 'is covered in {}', "isn't covered in {}", ['Lichen = lichen', 'Moss = moss', 'Ivy = ivy', 'Heather = heather', 'Thyme = wild thyme',
          'Grass = grass', 'Daisies = daisies', 'Clover = clover', 'Ferns = ferns', 'Bracken = bracken'], 'the circle covered in {}'),
        list('circlenear', 'Nearby', 'what is nearby', 'lies close to {}', "doesn't lie close to {}", ['Burn = a burn', 'Farm = a farm', 'Path = a path', 'Lighthouse = a lighthouse', 'Waterfall = a waterfall',
          'Car park = a car park', 'Village = a village', 'Forest = a forest', 'Lake = a lake', 'Beach = a beach'], 'the circle close to {}'),
      ] }));

    // ---------- On the move (41-50) ----------
    const G5 = 'On the move';

    S.push(story({ id: 'nighttrain', group: G5, title: 'The Night Train',
      intro: n => `${Cap(WORDS[n])} children travelled across Europe on a night train, falling asleep in one country and waking up in another.`,
      anchor: count({ id: 'stations', name: 'Stations', noun: 'number of stations', start: 3, step: 1, fmt: v => v + ' stations', who: 'counted {} stations', neg: "didn't count {} stations",
        less: 'counted fewer stations than', more: 'counted more stations than', by: d => `counted ${WORDS[d]} more station${s_(d)} than` }),
      lists: [
        list('ntbed', 'Slept in', 'bed', 'slept in {}', "didn't sleep in {}", ['Top bunk = the top bunk', 'Bottom bunk = the bottom bunk', 'Middle bunk = the middle bunk', 'Reclining seat = a reclining seat', 'Family cabin = the family cabin',
          'Couchette = a couchette', 'Pull-down bed = a pull-down bed', 'Fold-out bed = a fold-out bed', 'Window bunk = the window bunk', 'Little cabin = a little cabin']),
        list('ntpacked', 'Packed', 'thing they packed', 'packed {}', "didn't pack {}", ['Teddy = a teddy', 'Torch = a torch', 'Comic = a comic', 'Slippers = slippers', 'Pillow = a pillow',
          'Earplugs = earplugs', 'Puzzle book = a puzzle book', 'Toothbrush = a toothbrush', 'Pyjamas = pyjamas', 'Snack box = a snack box']),
        list('ntbreakfast', 'Breakfast', 'breakfast', 'ate {} for breakfast', "didn't eat {} for breakfast", ['Croissant = a croissant', 'Cereal = cereal', 'Boiled egg = a boiled egg', 'Roll and jam = a roll and jam', 'Yoghurt = yoghurt',
          'Toast = toast', 'Pancakes = pancakes', 'Muffin = a muffin', 'Fruit salad = fruit salad', 'Porridge = porridge']),
      ] }));

    S.push(story({ id: 'norwaycruise', group: G5, title: 'The Norwegian Coast Cruise',
      intro: n => `${Cap(WORDS[n])} children sailed up the long coast of Norway on a ship that calls at little towns and islands along the way.`,
      anchor: count({ id: 'ashore', name: 'Trips ashore', noun: 'number of trips ashore', start: 2, step: 1, fmt: v => v + ' trips', who: 'made {} trips ashore', neg: "didn't make {} trips ashore",
        less: 'made fewer trips ashore than', more: 'made more trips ashore than', by: d => `made ${WORDS[d]} more trip${s_(d)} ashore than` }),
      lists: [
        list('favstop', 'Favourite stop', 'favourite stop', 'liked {} best', "didn't like {} best", ['Fishing village = the fishing village', 'Glacier = the glacier', 'Bird cliff = the bird cliff', 'Harbour town = the harbour town', 'Wooden town = the wooden town',
          'Island = the island', 'Waterfall = the waterfall', 'Mountain village = the mountain village', 'Lighthouse = the lighthouse', 'Museum ship = the museum ship']),
        list('ncspotted', 'Spotted', 'thing they spotted', 'spotted {}', "didn't spot {}", ['Whale = a whale', 'Eagle = an eagle', 'Seals = seals', 'Northern lights = the northern lights', 'Porpoises = porpoises',
          'Puffins = puffins', 'Otter = an otter', 'Moose = a moose', 'Jellyfish = jellyfish', 'Gannet = a gannet']),
        list('nccabin', 'Cabin', 'cabin', 'stayed in {}', "didn't stay in {}", ['Porthole = a cabin with a porthole', 'Inside = an inside cabin', 'Top deck = a top deck cabin', 'Stairs = a cabin by the stairs', 'Balcony = a cabin with a balcony',
          'Front = a cabin at the front', 'Back = a cabin at the back', 'Family = a family cabin', 'Tiny = a tiny cabin', 'Cafe = a cabin near the cafe']),
      ] }));

    S.push(story({ id: 'alpscablecar', group: G5, title: 'The Cable Car over the Alps',
      intro: n => `${Cap(WORDS[n])} children crossed the Alps by cable car, swinging high above glaciers and valleys.`,
      anchor: count({ id: 'cablecars', name: 'Cable cars', noun: 'number of cable cars', start: 2, step: 1, fmt: v => v + ' cable cars', who: 'rode {} cable cars', neg: "didn't ride {} cable cars",
        less: 'rode fewer cable cars than', more: 'rode more cable cars than', by: d => `rode ${WORDS[d]} more cable car${s_(d)} than` }),
      lists: [
        list('cccar', 'Car', 'cable car', 'chose {} car', "didn't choose {} car", ['Red = a red', 'Yellow = a yellow', 'Glass floor = a glass-floored', 'Open top = an open-top', 'Blue = a blue',
          'Round = a round', 'Little = a little', 'Big = a big', 'Silver = a silver', 'Spinning = a spinning'], 'the child in {} car'),
        list('cclooked', 'Looked out at', 'view', 'looked out at {}', "didn't look out at {}", ['Glacier = a glacier', 'Lake = a lake', 'Cows = cows', 'Paragliders = paragliders', 'Waterfall = a waterfall',
          'Ski jump = a ski jump', 'Village = a village', 'Goat = a mountain goat', 'Forest = a forest', 'Train = a train']),
        list('ccsnack', 'Snack', 'snack', 'munched {}', "didn't munch {}", ['Chocolate = chocolate', 'Cheese roll = a cheese roll', 'Apple = an apple', 'Pretzel = a pretzel', 'Muesli bar = a muesli bar',
          'Sandwich = a sandwich', 'Nuts = nuts', 'Banana = a banana', 'Biscuits = biscuits', 'Peach = a peach']),
      ] }));

    S.push(story({ id: 'canalholiday', group: G5, title: 'The French Canal Holiday',
      intro: n => `${Cap(WORDS[n])} children spent a week on canal boats with their families, gliding slowly along a canal in France.`,
      anchor: count({ id: 'locks', name: 'Locks', noun: 'number of locks', start: 2, step: 1, fmt: v => v + ' locks', who: 'worked {} locks', neg: "didn't work {} locks",
        less: 'worked fewer locks than', more: 'worked more locks than', by: d => `worked ${WORDS[d]} more lock${s_(d)} than` }),
      lists: [
        list('chboat', 'Boat', 'colour of boat', 'stayed on {} boat', "didn't stay on {} boat", ['Green = a green', 'Blue = a blue', 'Red = a red', 'White = a white', 'Yellow = a yellow',
          'Purple = a purple', 'Striped = a striped', 'Flowery = a flowery', 'Orange = an orange', 'Black = a black'], 'the child on {} boat'),
        list('chjob', 'Job', 'job', 'helped by {}', "didn't help by {}", ['Steering = steering', 'Rope = holding the rope', 'Gates = opening gates', 'Tea = making tea', 'Mopping = mopping the deck',
          'Plants = watering plants', 'Ducks = feeding the ducks', 'Map = reading the map', 'Knots = tying knots', 'Bell = ringing the bell']),
        list('chspotted', 'Spotted', 'thing they spotted', 'spotted {}', "didn't spot {}", ['Heron = a heron', 'Kingfisher = a kingfisher', 'Swan = a swan', 'Fisherman = a fisherman', 'Castle = a castle',
          'Cow = a cow', 'Stone bridge = a stone bridge', 'Cyclist = a cyclist', 'Coypu = a coypu', 'Sunflowers = a field of sunflowers']),
      ] }));

    S.push(story({ id: 'cyclingholiday', group: G5, title: 'The Cycling Holiday',
      intro: n => `${Cap(WORDS[n])} children went on a cycling holiday along quiet riverside paths in Europe, stopping wherever they liked.`,
      anchor: count({ id: 'cyclekm', name: 'Cycled', noun: 'number of kilometres', start: 10, step: 5, fmt: v => v + ' km', who: 'cycled {} kilometres', neg: "didn't cycle {} kilometres",
        less: 'cycled fewer kilometres than', more: 'cycled more kilometres than', by: d => `cycled ${d} more kilometres than` }),
      lists: [
        list('cyclebike', 'Bike', 'bike', 'rode {}', "didn't ride {}", ['Red bike = a red bike', 'Blue bike = a blue bike', 'Tandem = a tandem', 'Trailer = a bike with a trailer', 'Tricycle = a tricycle',
          'Basket = a bike with a basket', 'Mountain bike = a mountain bike', 'Folding bike = a folding bike', 'Green bike = a green bike', 'Yellow bike = a yellow bike']),
        list('stoppedat', 'Stopped at', 'stop', 'stopped at {}', "didn't stop at {}", ['Castle = a castle', 'Lake = a lake', 'Bakery = a bakery', 'Playground = a playground', 'Farm shop = a farm shop',
          'Windmill = a windmill', 'Waterfall = a waterfall', 'Museum = a museum', 'Ice cream = an ice cream stand', 'Beach = a river beach']),
        list('cyclecarried', 'Carried', 'thing they carried', 'carried {}', "didn't carry {}", ['Picnic = a picnic', 'Map = a map', 'Kite = a kite', 'Camera = a camera', 'Water bottle = a water bottle',
          'Teddy = a teddy', 'Rain jacket = a rain jacket', 'Compass = a compass', 'Binoculars = binoculars', 'Football = a football']),
      ] }));

    S.push(story({ id: 'tallships', group: G5, title: 'The Tall Ships', personName: 'Ship', entity: 'ship', entities: 'ships', copula: 'is', ownNames: true,
      names: ['Amber Wave', 'Brave Heron', 'Cloud Dancer', 'Golden Gull', 'Northern Lark', 'Ocean Pearl', 'Polar Wind', 'Sea Swallow', 'Tern Wing', 'Wild Goose'],
      intro: n => `${Cap(WORDS[n])} old sailing ships have gathered for a tall ships festival in a harbour on the North Sea.`,
      anchor: count({ id: 'sails', name: 'Sails', noun: 'number of sails', start: 8, step: 2, fmt: v => v + ' sails', who: 'has {} sails', neg: "doesn't have {} sails",
        less: 'has fewer sails than', more: 'has more sails than', by: d => `has ${d} more sails than`, subj: 'the ship with {} sails' }),
      lists: [
        list('tshull', 'Hull', 'colour of hull', 'is painted {}', "isn't painted {}", ['Black = black', 'White = white', 'Blue = blue', 'Red = red', 'Green = green',
          'Black and white = black and white', 'Gold = gold', 'Grey = grey', 'Yellow = yellow', 'Brown = brown'], 'the ship painted {}'),
        list('figurehead', 'Figurehead', 'figurehead', 'carries {} figurehead', "doesn't carry {} figurehead", ['Mermaid = a mermaid', 'Swan = a swan', 'Lion = a lion', 'Sea horse = a sea horse', 'Eagle = an eagle',
          'Dolphin = a dolphin', 'Dragon = a dragon', 'Queen = a queen', 'Owl = an owl', 'Unicorn = a unicorn'], 'the ship with {} figurehead'),
        list('setsail', 'Sails from', 'where it sails from', 'sets sail from {}', "doesn't set sail from {}", ['Harbour = a harbour', 'River = a river', 'Festival = a festival', 'Fjord = a fjord', 'Island = an island',
          'City quay = a city quay', 'Dockyard = a dockyard', 'Pier = a lighthouse pier', 'Fishing town = a fishing town', 'Canal = a canal'], 'the ship sailing from {}'),
      ] }));

    S.push(story({ id: 'mountaintrains', group: G5, title: 'The Mountain Trains', personName: 'Train', entity: 'train', entities: 'trains', copula: 'is', ownNames: true,
      names: ['Alp Rocket', 'Cowbell Express', 'Edelweiss Express', 'Glacier Snail', 'Hilltop Hopper', 'Little Goat', 'Marmot Line', 'Pine Puffer', 'Snowball', 'Tunnel Mole'],
      intro: n => `${Cap(WORDS[n])} little mountain trains climb the steep slopes of Switzerland, each to its own special place.`,
      anchor: count({ id: 'climb', name: 'Climb', noun: 'height it climbs', start: 500, step: 100, say: comma, fmt: v => comma(v) + ' m', who: 'climbs {} metres', neg: "doesn't climb {} metres",
        less: 'climbs fewer metres than', more: 'climbs more metres than', by: d => `climbs ${comma(d)} metres more than`, subj: 'the train that climbs {} metres' }),
      lists: [
        list('mtcarriages', 'Carriages', 'carriages', 'has {} carriages', "doesn't have {} carriages", ['Red = red', 'Green = green', 'Blue = blue', 'Yellow = yellow', 'Cream = cream',
          'Wooden = wooden', 'Silver = silver', 'Brown = brown', 'Orange = orange', 'Striped = striped'], 'the train with {} carriages'),
        list('mtrunsto', 'Runs up to', 'where it goes', 'runs up to {}', "doesn't run up to {}", ['Glacier = a glacier', 'Lake = a lake', 'Summit cafe = a summit cafe', 'Ski village = a ski village', 'Viewpoint = a viewpoint',
          'Ice palace = an ice palace', 'Hotel = a mountain hotel', 'Waterfall = a waterfall', 'Dairy = a cheese dairy', 'Observatory = an observatory'], 'the train that runs up to {}'),
        list('mtpulled', 'Pulled by', 'engine', 'is pulled by {}', "isn't pulled by {}", ['Steam = a little steam engine', 'Cog = a cog engine', 'Cable = a cable', 'Electric = an electric engine', 'Diesel = a diesel engine',
          'Rattly engine = a rattly engine', 'Shiny engine = a shiny engine', 'Tiny engine = a tiny engine', 'Old engine = an old engine', 'Twin engines = twin engines'], 'the train pulled by {}'),
      ] }));

    S.push(story({ id: 'traindrivers', group: G5, title: 'The Train Drivers', personName: 'Driver', entity: 'driver', entities: 'drivers',
      intro: n => `${Cap(WORDS[n])} train drivers spent a long day driving their trains across Europe.`,
      anchor: count({ id: 'stationspassed', name: 'Stations', noun: 'number of stations', start: 10, step: 5, fmt: v => v + ' stations', who: 'passed {} stations', neg: "didn't pass {} stations",
        less: 'passed fewer stations than', more: 'passed more stations than', by: d => `passed ${d} more stations than` }),
      lists: [
        list('tdtrain', 'Train', 'train', 'drove {}', "didn't drive {}", ['Sleeper = a sleeper train', 'High-speed = a high-speed train', 'Branch train = a little branch train', 'Freight = a freight train', 'Double-decker = a double-decker train',
          'Mountain train = a mountain train', 'Steam train = a steam train', 'Commuter = a commuter train', 'Mail train = a mail train', 'Holiday train = a holiday train']),
        list('tdcab', 'Cab', 'colour of cab', 'sat in {} cab', "didn't sit in {} cab", ['Red = a red', 'White = a white', 'Blue = a blue', 'Silver = a silver', 'Green = a green',
          'Yellow = a yellow', 'Orange = an orange', 'Black = a black', 'Grey = a grey', 'Purple = a purple'], 'the driver in {} cab'),
        list('tdlunch', 'Lunch', 'lunch', 'ate {} for lunch', "didn't eat {} for lunch", ['Baguette = a baguette', 'Pretzel = a pretzel', 'Sandwich = a sandwich', 'Soup = soup', 'Pasta salad = a pasta salad',
          'Pie = a pie', 'Cheese roll = a cheese roll', 'Apple = an apple', 'Sushi = sushi', 'Quiche = a quiche']),
      ] }));

    S.push(story({ id: 'bargeskippers', group: G5, title: 'The Barge Skippers', personName: 'Skipper', entity: 'skipper', entities: 'skippers',
      intro: n => `${Cap(WORDS[n])} skippers spent a busy month carrying cargo up and down the river Rhine on their long barges.`,
      anchor: count({ id: 'bargetrips', name: 'Trips', noun: 'number of trips', start: 3, step: 1, fmt: v => v + ' trips', who: 'made {} trips', neg: "didn't make {} trips",
        less: 'made fewer trips than', more: 'made more trips than', by: d => `made ${WORDS[d]} more trip${s_(d)} than` }),
      lists: [
        list('bargecargo', 'Cargo', 'cargo', 'carried {}', "didn't carry {}", ['Coal = coal', 'Grain = grain', 'Cars = cars', 'Gravel = gravel', 'Sand = sand',
          'Timber = timber', 'Containers = containers', 'Steel = steel', 'Potatoes = potatoes', 'Scrap metal = scrap metal']),
        list('bargecolour', 'Barge', 'colour of barge', 'steered {} barge', "didn't steer {} barge", ['Black = a black', 'Red = a red', 'Blue = a blue', 'Green = a green', 'Yellow = a yellow',
          'White = a white', 'Orange = an orange', 'Brown = a brown', 'Grey = a grey', 'Striped = a striped'], 'the skipper with {} barge'),
        list('bargekept', 'Kept on board', 'thing kept on board', 'kept {} on board', "didn't keep {} on board", ['Dog = a dog', 'Cat = a cat', 'Bicycle = a bicycle', 'Flower pots = flower pots', 'Small car = a small car',
          'Parrot = a parrot', 'Herb garden = a herb garden', 'Rowing boat = a rowing boat', 'Hammock = a hammock', 'Barbecue = a barbecue']),
      ] }));

    S.push(story({ id: 'couriers', group: G5, title: 'The Cycle Couriers', personName: 'Courier', entity: 'courier', entities: 'couriers',
      intro: n => `${Cap(WORDS[n])} cycle couriers zipped around the bike lanes of Amsterdam and Copenhagen, delivering parcels all day.`,
      anchor: count({ id: 'parcels', name: 'Parcels', noun: 'number of parcels', start: 10, step: 5, fmt: v => v + ' parcels', who: 'delivered {} parcels', neg: "didn't deliver {} parcels",
        less: 'delivered fewer parcels than', more: 'delivered more parcels than', by: d => `delivered ${d} more parcels than` }),
      lists: [
        list('courierbike', 'Bike', 'bike', 'rode {}', "didn't ride {}", ['Cargo bike = a cargo bike', 'Racing bike = a racing bike', 'Tricycle = a tricycle', 'Electric bike = an electric bike', 'Folding bike = a folding bike',
          'Mountain bike = a mountain bike', 'Trailer = a bike with a trailer', 'Basket = a bike with a big basket', 'City bike = a city bike', 'Old bike = an old bike']),
        list('droppedoff', 'Dropped off', 'special delivery', 'dropped off {}', "didn't drop off {}", ['Flowers = flowers', 'Cake = a cake', 'Letters = letters', 'Present = a birthday present', 'Pizza = a pizza',
          'Houseplant = a houseplant', 'Lamp = a lamp', 'Books = books', 'Guitar = a guitar', 'Apples = a box of apples']),
        list('courierwore', 'Wore', 'thing they wore', 'wore {}', "didn't wear {}", ['Yellow jacket = a yellow jacket', 'Red helmet = a red helmet', 'Raincoat = a raincoat', 'Reflective vest = a reflective vest', 'Blue cap = a blue cap',
          'Green hoodie = a green hoodie', 'Cycling shorts = cycling shorts', 'Woolly hat = a woolly hat', 'Rain trousers = rain trousers', 'Gloves = gloves']),
      ] }));

    return S;
  }
  // Case-number codes for these stories. FIXED FOREVER once published, like the ones in themes.js and packs 2 to 6: never change or reuse one.
  const CODES = { fjordkayak: 'FK', icehotel: 'IO', vikingmuseum: 'VG', geysers: 'GQ', brickpark: 'TB', fjords: 'FD', archipelago: 'QA', sandwichmakers: 'OS', wildlifephotos: 'KY', ponytrek: 'YT',
    croissantclass: 'KR', tulipfields: 'TF', chocolateworkshop: 'ZC', lavenderhills: 'XL', tidalisland: 'TI', windmills: 'YW', cheesemarket: 'VT', riversidepainters: 'GV', bikerace: 'BR', paintedwalls: 'QW',
    goatfarm: 'GF', tobogganrun: 'QY', toymuseum: 'YM', rhinecruise: 'QR', skischool: 'XT', mountainhuts: 'ZH', clockmakers: 'KH', alphorn: 'AH', rhinecastles: 'VS', pretzelbakers: 'ZP',
    lochmonster: 'YL', welshrailway: 'XW', puffinisland: 'ZI', highlandgames: 'HG', irishdancing: 'ID', lochs: 'XO', pipebands: 'GX', sheepdogtrials: 'JD', fiddleplayers: 'TQ', stonecircles: 'ZB',
    nighttrain: 'ZN', norwaycruise: 'NC', alpscablecar: 'XN', canalholiday: 'YN', cyclingholiday: 'KJ', tallships: 'ZY', mountaintrains: 'QJ', traindrivers: 'TD', bargeskippers: 'VN', couriers: 'YK' };
  const api = { build, CODES };
  if (typeof module !== 'undefined' && module.exports) module.exports = api; else { root.LPPack7 = api; if (root.LPThemes && root.LPThemes.addPack) root.LPThemes.addPack(build(root.LPThemes.NAMES), CODES); }
}
LPPack7Factory(typeof self !== 'undefined' ? self : this);
