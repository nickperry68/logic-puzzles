/* Children's pack 10 (begun 14 Dec 2026): Sub-Saharan Africa - Kenya and Tanzania, Southern Africa, West Africa,
 * Indian Ocean islands, on the move.
 * Same shape as engine/pack9.js. NOT YET LOADED BY THE SITE. Outlines (signed off): project doc claude/children-pack-10-outlines.md.
 * In each group five stories have children in them (visitors, with the usual names) and five are about the place: invented
 * waterholes, lodges and so on, or grown-ups at work. Nothing real is measured or put in order; no clue may ever depend on knowing a fact.
 * Nothing political: settings are Kenya, Tanzania, South Africa, Namibia, Botswana, Zambia, Ghana, Senegal, The Gambia, Cape Verde,
 * Madagascar, Mauritius and the Seychelles only. No Maasai, San, Himba, Zulu, Ndebele or other Indigenous or minority life; no kente,
 * adinkra or drumming. No religious buildings or festivals. No slave-trade forts. Nothing frightening: lions only asleep, no hunting,
 * no crocodiles, no snakes. No animal rides. No brands.
 * A story about things brings its own invented names (ownNames). Those stories give every list and the ordering a subj so a clue
 * never says "the lodge who".
 * An item is 'Grid name = how it reads in a clue' (left out: the grid name in lower case).
 * Wording: in one story the ordering and every list start with a different verb; no list sentence has "the", "it" or "them" before
 * the item; in an ordering sentence the number comes straight after a one-word verb. No n-tilde, no accents.
 */
// a named function, like the engine and themes, so index.html can hand the same code to its background worker
function LPPack10Factory(root) {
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
    const story = o => Object.assign({ k: 4, italics: true, pack: 'Children 10', entity: 'child', entities: 'children', copula: 'was' }, o, { cats: [people(o.personName || 'Child', o.names, o.ownNames)].concat(o.lists) });
    const S = [];
    // ---------- Kenya and Tanzania (1-10) ----------
    const G1 = 'Kenya and Tanzania';

    S.push(story({ id: 'safarijeep', group: G1, title: 'The Safari Jeep',
      intro: n => `${Cap(WORDS[n])} children bumped across the wide grassy plains of the Serengeti in Tanzania on a safari.`,
      anchor: count({ id: 'elephants', name: 'Elephants', noun: 'number of elephants', start: 3, step: 1, fmt: v => v + ' elephants', who: 'spotted {} elephants', neg: "didn't spot {} elephants",
        less: 'spotted fewer elephants than', more: 'spotted more elephants than', by: d => `spotted ${WORDS[d]} more elephant${s_(d)} than` }),
      lists: [
        list('sjjeep', 'Jeep', 'jeep', 'rode in {} jeep', "didn't ride in {} jeep", ['Green = a green', 'Striped = a striped', 'White = a white', 'Open-top = an open-top', 'Sand = a sand-coloured',
          'Grey = a grey', 'Orange = an orange', 'Muddy = a muddy', 'Long = a long', 'Little = a little'], 'the child in {} jeep'),
        list('sjalso', 'Also saw', 'other animal', 'watched {}', "didn't watch {}", ['Giraffe = a giraffe', 'Zebra = a zebra', 'Sleeping lion = a sleeping lion', 'Hippo = a hippo', 'Warthog = a warthog',
          'Ostrich = an ostrich', 'Wildebeest = a wildebeest', 'Cheetah cubs = cheetah cubs', 'Baboon = a baboon', 'Hornbill = a hornbill']),
        list('sjsnack', 'Snack', 'snack', 'munched {}', "didn't munch {}", ['Samosa = a samosa', 'Banana = a banana', 'Biscuit = a biscuit', 'Mango = a mango', 'Peanuts = peanuts',
          'Sandwich = a sandwich', 'Muffin = a muffin', 'Pineapple = pineapple', 'Crisps = crisps', 'Doughnut = a doughnut']),
      ] }));

    S.push(story({ id: 'giraffecentre', group: G1, title: 'The Giraffe Centre',
      intro: n => `${Cap(WORDS[n])} children climbed up to a high platform at a giraffe centre in Nairobi, Kenya, to meet the giraffes face to face.`,
      anchor: count({ id: 'giraffes', name: 'Giraffes', noun: 'number of giraffes', start: 2, step: 1, fmt: v => v + ' giraffes', who: 'fed {} giraffes', neg: "didn't feed {} giraffes",
        less: 'fed fewer giraffes than', more: 'fed more giraffes than', by: d => `fed ${WORDS[d]} more giraffe${s_(d)} than` }),
      lists: [
        list('gcfav', 'Favourite', 'favourite giraffe', 'liked a giraffe called {} best', "didn't like a giraffe called {} best", ['Daisy = Daisy', 'Toffee = Toffee', 'Stretch = Stretch', 'Pip = Pip', 'Noodle = Noodle',
          'Patch = Patch', 'Hazel = Hazel', 'Pickle = Pickle', 'Maple = Maple', 'Clover = Clover']),
        list('gcgot', 'Got', 'thing a giraffe gave them', 'got {}', "didn't get {}", ['Kiss = a giraffe kiss', 'Lick = a lick on the hand', 'Nudge = a nudge', 'Sniff = a sniff', 'Head bump = a gentle head bump',
          'Wink = a wink', 'Snort = a snort', 'Slow blink = a slow blink', 'Tongue = a look at a long purple tongue', 'Selfie = a selfie with a giraffe']),
        list('gcbought', 'Bought', 'thing they bought', 'bought {}', "didn't buy {}", ['Toy giraffe = a toy giraffe', 'Postcard = a postcard', 'Pencil = a pencil', 'Badge = a badge', 'Keyring = a keyring',
          'Poster = a poster', 'Mug = a mug', 'Jigsaw = a jigsaw', 'Bookmark = a bookmark', 'Cap = a cap']),
      ] }));

    S.push(story({ id: 'elephantorphans', group: G1, title: 'The Elephant Orphanage',
      intro: n => `${Cap(WORDS[n])} children visited an elephant orphanage near Nairobi, Kenya, where keepers look after baby elephants until they are big enough to go back to the wild.`,
      anchor: count({ id: 'babyelephants', name: 'Baby elephants', noun: 'number of baby elephants', start: 4, step: 2, fmt: v => v + ' elephants', who: 'counted {} baby elephants', neg: "didn't count {} baby elephants",
        less: 'counted fewer baby elephants than', more: 'counted more baby elephants than', by: d => `counted ${d} more baby elephants than` }),
      lists: [
        list('eolaughed', 'Laughed at', 'thing that made them laugh', 'laughed at an elephant {}', "didn't laugh at an elephant {}", ['Bottle = drinking milk from a bottle', 'Mud = rolling in mud', 'Ball = kicking a ball', 'Shower = having a shower', 'Dust = throwing dust',
          'Chasing = chasing a bird', 'Blanket = sleeping under a blanket', 'Splashing = splashing in a pool', 'Trunk = waving its trunk', 'Branches = munching branches']),
        list('eoadopted', 'Adopted', 'elephant they adopted', 'adopted an elephant called {}', "didn't adopt an elephant called {}", ['Kito = Kito', 'Juma = Juma', 'Nuru = Nuru', 'Zuri = Zuri', 'Baraka = Baraka',
          'Imani = Imani', 'Pili = Pili', 'Tumaini = Tumaini', 'Lulu = Lulu', 'Jabari = Jabari']),
        list('eohome', 'Took home', 'thing they took home', 'carried home {}', "didn't carry home {}", ['Certificate = a certificate', 'Photo = a photo', 'Cuddly elephant = a cuddly elephant', 'Keyring = a keyring', 'Poster = a poster',
          'Badge = a badge', 'Pencil case = a pencil case', 'Sticker = a sticker', 'Bookmark = a bookmark', 'Postcard = a postcard']),
      ] }));

    S.push(story({ id: 'spicefarm', group: G1, title: 'The Spice Farm',
      intro: n => `${Cap(WORDS[n])} children toured a spice farm on the island of Zanzibar, sniffing and tasting as they went.`,
      anchor: count({ id: 'spices', name: 'Spices', noun: 'number of spices', start: 4, step: 1, fmt: v => v + ' spices', who: 'smelled {} spices', neg: "didn't smell {} spices",
        less: 'smelled fewer spices than', more: 'smelled more spices than', by: d => `smelled ${WORDS[d]} more spice${s_(d)} than` }),
      lists: [
        list('sfspice', 'Favourite spice', 'favourite spice', 'loved {} best', "didn't love {} best", ['Cinnamon = cinnamon', 'Vanilla = vanilla', 'Nutmeg = nutmeg', 'Cloves = cloves', 'Ginger = ginger',
          'Black pepper = black pepper', 'Cardamom = cardamom', 'Turmeric = turmeric', 'Lemongrass = lemongrass', 'Chilli = chilli']),
        list('sfwore', 'Wore', 'leafy thing they wore', 'wore {}', "didn't wear {}", ['Leaf crown = a leaf crown', 'Leaf ring = a leaf ring', 'Leaf tie = a leaf tie', 'Leaf necklace = a leaf necklace', 'Leaf hat = a leaf hat',
          'Leaf bracelet = a leaf bracelet', 'Leaf glasses = leaf glasses', 'Leaf belt = a leaf belt', 'Leaf watch = a leaf watch', 'Leaf badge = a leaf badge']),
        list('sftasted', 'Tasted', 'fruit they tasted', 'tasted {}', "didn't taste {}", ['Coconut = fresh coconut', 'Jackfruit = jackfruit', 'Starfruit = starfruit', 'Lychee = a lychee', 'Papaya = papaya',
          'Passion fruit = passion fruit', 'Breadfruit = breadfruit', 'Pineapple = pineapple', 'Mango = mango', 'Sugar cane = sugar cane']),
      ] }));

    S.push(story({ id: 'foothillswalk', group: G1, title: 'The Mountain Foothills Walk',
      intro: n => `${Cap(WORDS[n])} children went walking through the green farms and forests at the foot of Mount Kilimanjaro in Tanzania.`,
      anchor: count({ id: 'streams', name: 'Streams', noun: 'number of streams', start: 2, step: 1, fmt: v => v + ' streams', who: 'crossed {} streams', neg: "didn't cross {} streams",
        less: 'crossed fewer streams than', more: 'crossed more streams than', by: d => `crossed ${WORDS[d]} more stream${s_(d)} than` }),
      lists: [
        list('fwsaw', 'Saw', 'thing they saw', 'saw {}', "didn't see {}", ['Waterfall = a waterfall', 'Chameleon = a chameleon', 'Colobus = colobus monkeys', 'Snowy top = the snowy top of the mountain', 'Coffee bush = a coffee bush',
          'Rainbow = a rainbow', 'Sunbird = a sunbird', 'Butterfly = a butterfly', 'Cow = a cow', 'Giant tree = a giant tree']),
        list('fwstick', 'Walking stick', 'walking stick', 'leaned on {} walking stick', "didn't lean on {} walking stick", ['Wooden = a wooden', 'Metal = a metal', 'Painted = a painted', 'Carved = a carved', 'Bamboo = a bamboo',
          'Red = a red', 'Long = a long', 'Short = a short', 'Twisty = a twisty', 'Knobbly = a knobbly'], 'the child with {} walking stick'),
        list('fwlunch', 'Lunch', 'lunch', 'ate {} for lunch', "didn't eat {} for lunch", ['Chapati = a chapati', 'Boiled egg = a boiled egg', 'Banana = a banana', 'Sandwich = a sandwich', 'Rice = rice',
          'Beans = beans', 'Samosa = a samosa', 'Avocado = an avocado', 'Roast corn = roast corn', 'Pasta = pasta']),
      ] }));

    S.push(story({ id: 'wateringholes', group: G1, title: 'The Watering Holes', personName: 'Waterhole', entity: 'waterhole', entities: 'waterholes', copula: 'is', ownNames: true,
      names: ['Amber Pan', 'Breeze Pool', 'Crescent Pool', 'Dusk Spring', 'Ember Pan', 'Golden Pool', 'Honey Spring', 'Kopje Pool', 'Lily Pan', 'Sundown Spring'],
      intro: n => `${Cap(WORDS[n])} watering holes lie scattered across the dry plains of Kenya, and at dawn the animals come to drink.`,
      anchor: count({ id: 'dawnanimals', name: 'Animals at dawn', noun: 'number of animals at dawn', start: 10, step: 5, fmt: v => v + ' animals', who: 'welcomes {} animals at dawn', neg: "doesn't welcome {} animals at dawn",
        less: 'welcomes fewer animals than', more: 'welcomes more animals than', by: d => `welcomes ${d} more animals than`, subj: 'the waterhole that welcomes {} animals' }),
      lists: [
        list('whvisit', 'Visitors', 'main visitors', 'is mostly visited by {}', "isn't mostly visited by {}", ['Elephants = elephants', 'Warthogs = warthogs', 'Buffalo = buffalo', 'Wildebeest = wildebeest', 'Zebras = zebras',
          'Giraffes = giraffes', 'Impala = impala', 'Baboons = baboons', 'Kudu = kudu', 'Waterbuck = waterbuck'], 'the waterhole mostly visited by {}'),
        list('whshade', 'Shade', 'what shades it', 'shelters under {}', "doesn't shelter under {}", ['Acacia = an acacia', 'Fig tree = a fig tree', 'Rock = a big rock', 'Baobab = a baobab', 'Palm = a palm',
          'Thorn bush = a thorn bush', 'Sausage tree = a sausage tree', 'Marula = a marula tree', 'Cliff = a cliff', 'Sycamore = a sycamore'], 'the waterhole under {}'),
        list('whwater', 'Water', 'water', 'holds {} water', "doesn't hold {} water", ['Muddy = muddy', 'Clear = clear', 'Green = green', 'Brown = brown', 'Still = still',
          'Rippling = rippling', 'Cool = cool', 'Deep = deep', 'Shallow = shallow', 'Sparkling = sparkling'], 'the waterhole with {} water'),
      ] }));

    S.push(story({ id: 'safarilodges', group: G1, title: 'The Safari Lodges', personName: 'Lodge', entity: 'lodge', entities: 'lodges', copula: 'is', ownNames: true,
      names: ['Acacia Camp', 'Baobab Lodge', 'Crane Camp', 'Duma Lodge', 'Eland Camp', 'Flamingo Lodge', 'Kopje Camp', 'Sunbird Lodge', 'Tembo Camp', 'Weaver Lodge'],
      intro: n => `${Cap(WORDS[n])} safari lodges sit out in the wild in Tanzania, where visitors sleep close to the animals.`,
      anchor: count({ id: 'tents', name: 'Tents', noun: 'number of tents', start: 6, step: 2, fmt: v => v + ' tents', who: 'offers {} tents', neg: "doesn't offer {} tents",
        less: 'has fewer tents than', more: 'has more tents than', by: d => `has ${d} more tents than`, subj: 'the lodge with {} tents' }),
      lists: [
        list('slbest', 'Best feature', 'best feature', 'boasts {}', "doesn't boast {}", ['Pool = a pool', 'Treehouse = a treehouse', 'Viewing deck = a viewing deck', 'Campfire = a campfire', 'Hammocks = a row of hammocks',
          'Library = a library', 'Hot tub = a hot tub', 'Rope bridge = a rope bridge', 'Star bed = a star bed on the roof', 'Hide = a hide'], 'the lodge with {}'),
        list('slroof', 'Roof', 'roof', 'has a roof of {}', "doesn't have a roof of {}", ['Thatch = thatch', 'Canvas = canvas', 'Tin = tin', 'Wood = wood', 'Palm leaves = palm leaves',
          'Bamboo = bamboo', 'Grass = grass', 'Glass = glass', 'Stone = stone', 'Copper = copper'], 'the lodge with a roof of {}'),
        list('slnight', 'Night visitor', 'night visitor', 'gets visits from {} at night', "doesn't get visits from {} at night", ['Bush baby = a bush baby', 'Hyrax = a hyrax', 'Genet = a genet', 'Porcupine = a porcupine', 'Bushbuck = a bushbuck',
          'Mongoose = a mongoose', 'Aardvark = an aardvark', 'Hedgehog = a hedgehog', 'Nightjar = a nightjar', 'Owl = an owl'], 'the lodge visited by {} at night'),
      ] }));

    S.push(story({ id: 'safariguides', group: G1, title: 'The Safari Guides', personName: 'Guide', entity: 'guide', entities: 'guides',
      intro: n => `${Cap(WORDS[n])} safari guides drove visitors across the plains of Kenya, pointing out animals as they went.`,
      anchor: count({ id: 'drives', name: 'Drives', noun: 'number of drives', start: 2, step: 1, fmt: v => v + ' drives', who: 'made {} drives', neg: "didn't make {} drives",
        less: 'made fewer drives than', more: 'made more drives than', by: d => `made ${WORDS[d]} more drive${s_(d)} than` }),
      lists: [
        list('sgbest', 'Best sighting', 'best sighting', 'showed visitors {}', "didn't show visitors {}", ['Leopard = a leopard in a tree', 'Cheetah = a cheetah resting', 'Rhino = a rhino', 'Buffalo = a herd of buffalo', 'Giraffes = a giraffe family',
          'Baby zebra = a baby zebra', 'Lion cubs = lion cubs playing', 'Hippo = a hippo yawning', 'Flamingos = a flock of flamingos', 'Elephants = an elephant herd'], 'the guide who showed visitors {}'),
        list('sgjeep', 'Jeep', 'jeep', 'drove {} jeep', "didn't drive {} jeep", ['Green = a green', 'White = a white', 'Sand = a sand-coloured', 'Grey = a grey', 'Khaki = a khaki',
          'Brown = a brown', 'Black = a black', 'Blue = a blue', 'Silver = a silver', 'Orange = an orange'], 'the guide with {} jeep'),
        list('sglunch', 'Lunch', 'lunch', 'packed {} for lunch', "didn't pack {} for lunch", ['Chapati = a chapati', 'Rice and beans = rice and beans', 'Stew = a stew', 'Samosas = samosas', 'Sandwich = a sandwich',
          'Fried fish = fried fish', 'Roast corn = roast corn', 'Wrap = a wrap', 'Omelette = an omelette', 'Soup = soup']),
      ] }));

    S.push(story({ id: 'teapickers', group: G1, title: 'The Tea Pickers', personName: 'Picker', entity: 'picker', entities: 'pickers',
      intro: n => `${Cap(WORDS[n])} tea pickers worked along the bright green rows of a tea farm in the hills of Kenya.`,
      anchor: count({ id: 'baskets', name: 'Baskets', noun: 'number of baskets', start: 3, step: 1, fmt: v => v + ' baskets', who: 'filled {} baskets', neg: "didn't fill {} baskets",
        less: 'filled fewer baskets than', more: 'filled more baskets than', by: d => `filled ${WORDS[d]} more basket${s_(d)} than` }),
      lists: [
        list('tpbasket', 'Basket', 'basket', 'carried {} basket', "didn't carry {} basket", ['Woven = a woven', 'Big = a big', 'Small = a small', 'Round = a round', 'Tall = a tall',
          'Old = an old', 'New = a new', 'Painted = a painted', 'Deep = a deep', 'Light = a light'], 'the picker with {} basket'),
        list('tpwore', 'Wore', 'thing they wore', 'wore {}', "didn't wear {}", ['Rain cape = a rain cape', 'Sun hat = a sun hat', 'Apron = an apron', 'Fleece = a fleece', 'Headscarf = a headscarf',
          'Wellies = wellies', 'Gloves = gloves', 'Cap = a cap', 'Jumper = a jumper', 'Bandana = a bandana']),
        list('tpsent', 'Tea went to', 'where the tea went', 'sent tea to {}', "didn't send tea to {}", ['Factory = a factory', 'Shop = a shop', 'Cafe = a cafe', 'Restaurant = a restaurant', 'Hotel = a hotel',
          'School = a school', 'Market = a market', 'Office = an office', 'Canteen = a canteen', 'Bakery = a bakery'], 'the picker who sent tea to {}'),
      ] }));

    S.push(story({ id: 'seaweedfarmers', group: G1, title: 'The Seaweed Farmers', personName: 'Farmer', entity: 'farmer', entities: 'farmers',
      intro: n => `${Cap(WORDS[n])} seaweed farmers waded out at low tide off the coast of Zanzibar to look after their rows of seaweed.`,
      anchor: count({ id: 'rows', name: 'Rows', noun: 'number of rows', start: 4, step: 2, fmt: v => v + ' rows', who: 'planted {} rows', neg: "didn't plant {} rows",
        less: 'planted fewer rows than', more: 'planted more rows than', by: d => `planted ${d} more rows than` }),
      lists: [
        list('swkind', 'Seaweed', 'seaweed', 'grew {} seaweed', "didn't grow {} seaweed", ['Green = green', 'Red = red', 'Brown = brown', 'Gold = gold', 'Purple = purple',
          'Pink = pink', 'Frilly = frilly', 'Spiky = spiky', 'Long = long', 'Bushy = bushy'], 'the farmer who grew {} seaweed'),
        list('swtied', 'Tied to', 'what they tied it to', 'tied seaweed to {}', "didn't tie seaweed to {}", ['Sticks = sticks', 'Ropes = ropes', 'Stakes = stakes', 'Floats = floats', 'Poles = poles',
          'Nets = nets', 'Pegs = pegs', 'Bamboo canes = bamboo canes', 'Rafts = rafts', 'Bottles = old bottles'], 'the farmer who tied seaweed to {}'),
        list('swsold', 'Sold to', 'buyer', 'sold seaweed to {}', "didn't sell seaweed to {}", ['Soap maker = a soap maker', 'Market = a market', 'Factory = a factory', 'Cafe = a cafe', 'Spa = a spa',
          'Chef = a chef', 'Shop = a shop', 'Hotel = a hotel', 'School = a school', 'Scientist = a scientist'], 'the farmer who sold seaweed to {}'),
      ] }));

    // ---------- Southern Africa (11-20) ----------
    const G2 = 'Southern Africa';

    S.push(story({ id: 'victoriafalls', group: G2, title: 'Victoria Falls',
      intro: n => `${Cap(WORDS[n])} children walked the rainforest path beside Victoria Falls in Zambia, where the spray makes rainbows over the gorge.`,
      anchor: count({ id: 'rainbows', name: 'Rainbows', noun: 'number of rainbows', start: 2, step: 1, fmt: v => v + ' rainbows', who: 'counted {} rainbows', neg: "didn't count {} rainbows",
        less: 'counted fewer rainbows than', more: 'counted more rainbows than', by: d => `counted ${WORDS[d]} more rainbow${s_(d)} than` }),
      lists: [
        list('vfcoat', 'Raincoat', 'raincoat', 'pulled on {} raincoat', "didn't pull on {} raincoat", ['Yellow = a yellow', 'Red = a red', 'See-through = a see-through', 'Blue = a blue', 'Green = a green',
          'Orange = an orange', 'Pink = a pink', 'Purple = a purple', 'Spotty = a spotty', 'Striped = a striped'], 'the child in {} raincoat'),
        list('vfsaw', 'Saw', 'thing they saw', 'saw {}', "didn't see {}", ['Baboon = a baboon', 'Swallow = a swallow', 'Rafting boat = a rafting boat', 'Bridge = the big bridge', 'Bushbuck = a bushbuck',
          'Vervet = a vervet monkey', 'Butterfly = a butterfly', 'Kingfisher = a kingfisher', 'Fish eagle = a fish eagle', 'Mist = a cloud of mist']),
        list('vfsnack', 'Snack', 'snack', 'snacked on {}', "didn't snack on {}", ['Biscuit = a biscuit', 'Pear = a pear', 'Muffin = a muffin', 'Crisps = crisps', 'Apple = an apple',
          'Banana = a banana', 'Flapjack = a flapjack', 'Popcorn = popcorn', 'Cheese roll = a cheese roll', 'Raisins = raisins']),
      ] }));

    S.push(story({ id: 'mokororide', group: G2, title: 'The Mokoro Ride',
      intro: n => `${Cap(WORDS[n])} children glided through the reedy channels of the Okavango Delta in Botswana in a mokoro, a narrow canoe pushed along with a long pole.`,
      anchor: count({ id: 'frogs', name: 'Frogs', noun: 'number of frogs', start: 3, step: 1, fmt: v => v + ' frogs', who: 'spotted {} frogs', neg: "didn't spot {} frogs",
        less: 'spotted fewer frogs than', more: 'spotted more frogs than', by: d => `spotted ${WORDS[d]} more frog${s_(d)} than` }),
      lists: [
        list('mralso', 'Also saw', 'other sight', 'noticed {}', "didn't notice {}", ['Kingfisher = a kingfisher', 'Elephant = a swimming elephant', 'Jacana = a jacana', 'Water lily = a water lily', 'Fish eagle = a fish eagle',
          'Heron = a heron', 'Antelope = an antelope', 'Dragonfly = a dragonfly', 'Bee-eater = a bee-eater', 'Otter = an otter']),
        list('mrhat', 'Hat', 'hat', 'wore {}', "didn't wear {}", ['Sun hat = a sun hat', 'Cap = a cap', 'Bucket hat = a bucket hat', 'Straw hat = a straw hat', 'Visor = a visor',
          'Bandana = a bandana', 'Cowboy hat = a cowboy hat', 'Floppy hat = a floppy hat', 'Safari hat = a safari hat', 'Headscarf = a headscarf']),
        list('mrsnack', 'Snack', 'snack', 'nibbled {}', "didn't nibble {}", ['Apple = an apple', 'Cheese roll = a cheese roll', 'Nuts = nuts', 'Banana = a banana', 'Biscuit = a biscuit',
          'Orange = an orange', 'Flapjack = a flapjack', 'Dried mango = dried mango', 'Carrot sticks = carrot sticks', 'Muffin = a muffin']),
      ] }));

    S.push(story({ id: 'treetopwalk', group: G2, title: 'The Treetop Walkway',
      intro: n => `${Cap(WORDS[n])} children followed a curving wooden walkway through the treetops of a botanic garden in Cape Town, South Africa, below Table Mountain.`,
      anchor: count({ id: 'sunbirds', name: 'Sunbirds', noun: 'number of sunbirds', start: 2, step: 1, fmt: v => v + ' sunbirds', who: 'counted {} sunbirds', neg: "didn't count {} sunbirds",
        less: 'counted fewer sunbirds than', more: 'counted more sunbirds than', by: d => `counted ${WORDS[d]} more sunbird${s_(d)} than` }),
      lists: [
        list('twflower', 'Favourite flower', 'favourite flower', 'liked {} best', "didn't like {} best", ['Protea = a protea', 'Daisy = a daisy', 'Lily = a lily', 'Freesia = a freesia', 'Pincushion = a pincushion flower',
          'Geranium = a geranium', 'Orchid = an orchid', 'Heather = a heather', 'Aloe = an aloe', 'Red-hot poker = a red-hot poker']),
        list('twpicnic', 'Picnic', 'picnic', 'picnicked on {}', "didn't picnic on {}", ['Sandwich = a sandwich', 'Sausage roll = a sausage roll', 'Grapes = grapes', 'Muffin = a muffin', 'Pie = a pie',
          'Quiche = quiche', 'Crackers = crackers', 'Cheese = cheese', 'Apple = an apple', 'Scone = a scone']),
        list('twdrew', 'Drew', 'thing they drew', 'sketched {}', "didn't sketch {}", ['Tortoise = a tortoise', 'Mountain = the mountain', 'Tree = a tree', 'Butterfly = a butterfly', 'Squirrel = a squirrel',
          'Fountain = a fountain', 'Guinea fowl = a guinea fowl', 'Frog = a frog', 'Pond = a pond', 'Cloud = a cloud']),
      ] }));

    S.push(story({ id: 'sealboat', group: G2, title: 'The Seal Boat',
      intro: n => `${Cap(WORDS[n])} children took a boat trip round the bay at Walvis Bay in Namibia, where cheeky seals sometimes clamber aboard to say hello.`,
      anchor: count({ id: 'seals', name: 'Seals', noun: 'number of seals', start: 10, step: 5, fmt: v => v + ' seals', who: 'counted {} seals', neg: "didn't count {} seals",
        less: 'counted fewer seals than', more: 'counted more seals than', by: d => `counted ${d} more seals than` }),
      lists: [
        list('sbalso', 'Also saw', 'other sight', 'spotted {}', "didn't spot {}", ['Pelican = a pelican', 'Dolphin = a dolphin', 'Flamingo = a flamingo', 'Jellyfish = a jellyfish', 'Cormorant = a cormorant',
          'Gull = a gull', 'Sunfish = a sunfish', 'Turtle = a turtle', 'Lighthouse = a lighthouse', 'Oyster beds = oyster beds']),
        list('sbsat', 'Sat', 'place they sat', 'sat {}', "didn't sit {}", ['Front = at the front', 'Back = at the back', 'Upstairs = upstairs', 'Inside = inside', 'Captain = by the captain',
          'Bench = on a bench', 'Rail = by the rail', 'Steps = on the steps', 'Engine = near the engine', 'Shade = in the shade']),
        list('sbwarm', 'Warmed up', 'thing that warmed them up', 'warmed up with {}', "didn't warm up with {}", ['Hot chocolate = hot chocolate', 'Soup = soup', 'Blanket = a blanket', 'Fleece = a fleece', 'Tea = tea',
          'Hot water bottle = a hot water bottle', 'Woolly hat = a woolly hat', 'Gloves = gloves', 'Towel = a towel', 'Scarf = a scarf']),
      ] }));

    S.push(story({ id: 'capesurf', group: G2, title: 'The Cape Town Surf School',
      intro: n => `${Cap(WORDS[n])} children had a surf lesson on a wide sandy beach near Cape Town, with a row of bright beach huts behind them.`,
      anchor: count({ id: 'waves', name: 'Waves', noun: 'number of waves', start: 2, step: 1, fmt: v => v + ' waves', who: 'caught {} waves', neg: "didn't catch {} waves",
        less: 'caught fewer waves than', more: 'caught more waves than', by: d => `caught ${WORDS[d]} more wave${s_(d)} than` }),
      lists: [
        list('slboard', 'Board', 'board', 'paddled {} board', "didn't paddle {} board", ['Red = a red', 'Yellow = a yellow', 'Blue = a blue', 'Spotty = a spotty', 'Green = a green',
          'Orange = an orange', 'Pink = a pink', 'Striped = a striped', 'White = a white', 'Purple = a purple'], 'the child on {} board'),
        list('sltrick', 'Trick', 'trick', 'tried {}', "didn't try {}", ['Standing = standing up', 'Kneeling = kneeling', 'Lying flat = lying flat', 'Waving = waving', 'Crouching = crouching',
          'Spin = a spin', 'One hand = one hand up', 'Little jump = a little jump', 'Backwards = riding backwards', 'Wobble = a big wobble']),
        list('slate', 'Ate after', 'food afterwards', 'gobbled {}', "didn't gobble {}", ['Fish and chips = fish and chips', 'Ice lolly = an ice lolly', 'Toastie = a toastie', 'Doughnut = a doughnut', 'Hot dog = a hot dog',
          'Pie = a pie', 'Waffle = a waffle', 'Pancake = a pancake', 'Burger = a burger', 'Corn cob = a corn cob']),
      ] }));

    S.push(story({ id: 'zambiafalls', group: G2, title: 'The Zambian Waterfalls', personName: 'Waterfall', entity: 'waterfall', entities: 'waterfalls', copula: 'is', ownNames: true,
      names: ['Amber Falls', 'Beehive Falls', 'Crystal Drop', 'Dove Falls', 'Echo Falls', 'Feather Falls', 'Glimmer Drop', 'Misty Steps', 'Rainbow Drop', 'Silver Veil'],
      intro: n => `${Cap(WORDS[n])} waterfalls tumble down the cliffs and gorges of northern Zambia.`,
      anchor: count({ id: 'drop', name: 'Drop', noun: 'height of the drop', start: 20, step: 10, fmt: v => v + ' metres', who: 'drops {} metres', neg: "doesn't drop {} metres",
        less: 'is lower than', more: 'is higher than', by: d => `drops ${d} metres further than`, subj: 'the waterfall that drops {} metres' }),
      lists: [
        list('wfinto', 'Falls into', 'what it falls into', 'tumbles into {}', "doesn't tumble into {}", ['Gorge = a gorge', 'Pool = a pool', 'River = a river', 'Lake = a lake', 'Canyon = a canyon',
          'Stream = a stream', 'Ravine = a ravine', 'Forest = a forest', 'Valley = a valley', 'Basin = a rocky basin'], 'the waterfall that tumbles into {}'),
        list('wfseen', 'Seen from', 'where it is seen from', 'can be seen from {}', "can't be seen from {}", ['Bridge = a bridge', 'Path = a path', 'Boat = a boat', 'Plane = a plane', 'Viewpoint = a viewpoint',
          'Platform = a platform', 'Cave = a cave', 'Hill = a hill', 'Road = a road', 'Train = a train'], 'the waterfall seen from {}'),
        list('wfnear', 'Nearby', 'what is nearby', 'stands near {}', "doesn't stand near {}", ['Rainforest = a rainforest', 'Village = a village', 'Campsite = a campsite', 'Lodge = a lodge', 'Farm = a farm',
          'Picnic spot = a picnic spot', 'School = a school', 'Market = a market', 'Museum = a museum', 'Cafe = a cafe'], 'the waterfall near {}'),
      ] }));

    S.push(story({ id: 'meerkats', group: G2, title: 'The Meerkat Families', personName: 'Family', entity: 'family', entities: 'families', copula: 'is', ownNames: true,
      names: ['Acorn Mound', 'Biscuit Burrow', 'Crumble Hollow', 'Dusty Mound', 'Ginger Hollow', 'Nutmeg Den', 'Pepper Hollow', 'Sunny Burrow', 'Tumble Hill', 'Whisker Den'],
      intro: n => `${Cap(WORDS[n])} meerkat families live in burrows on the dry grasslands of Botswana, always with one meerkat standing guard.`,
      anchor: count({ id: 'meerkats', name: 'Meerkats', noun: 'number of meerkats', start: 6, step: 2, fmt: v => v + ' meerkats', who: 'numbers {} meerkats', neg: "doesn't number {} meerkats",
        less: 'has fewer meerkats than', more: 'has more meerkats than', by: d => `has ${d} more meerkats than`, subj: 'the family with {} meerkats' }),
      lists: [
        list('mklook', 'Lookout', 'lookout spot', 'keeps watch from {}', "doesn't keep watch from {}", ['Rock = a rock', 'Anthill = an anthill', 'Log = a log', 'Bush = a bush', 'Fence post = a fence post',
          'Tree stump = a tree stump', 'Sandbank = a sandbank', 'Signpost = a signpost', 'Old tyre = an old tyre', 'Water tank = a water tank'], 'the family that keeps watch from {}'),
        list('mkfood', 'Favourite food', 'favourite food', 'loves {}', "doesn't love {}", ['Beetles = beetles', 'Grubs = grubs', 'Crickets = crickets', 'Eggs = eggs', 'Millipedes = millipedes',
          'Caterpillars = caterpillars', 'Melons = melons', 'Roots = roots', 'Termites = termites', 'Moths = moths'], 'the family that loves {}'),
        list('mknear', 'Lives near', 'what it lives near', 'digs near {}', "doesn't dig near {}", ['Road = a road', 'Dry river = a dry river', 'Salt pan = a salt pan', 'Farm = a farm', 'Lodge = a lodge',
          'Waterhole = a waterhole', 'Windmill = a windmill', 'Campsite = a campsite', 'Airstrip = an airstrip', 'Sand dune = a sand dune'], 'the family near {}'),
      ] }));

    S.push(story({ id: 'rooibos', group: G2, title: 'The Rooibos Farmers', personName: 'Farmer', entity: 'farmer', entities: 'farmers',
      intro: n => `${Cap(WORDS[n])} farmers cut and dried rooibos, a red bush tea that grows in the hills of South Africa.`,
      anchor: count({ id: 'bundles', name: 'Bundles', noun: 'number of bundles', start: 6, step: 2, fmt: v => v + ' bundles', who: 'cut {} bundles', neg: "didn't cut {} bundles",
        less: 'cut fewer bundles than', more: 'cut more bundles than', by: d => `cut ${d} more bundles than` }),
      lists: [
        list('rbdried', 'Dried on', 'where they dried it', 'spread tea on {}', "didn't spread tea on {}", ['Yard = a concrete yard', 'Rack = a rack', 'Mat = a mat', 'Roof = a flat roof', 'Sheet = a sheet',
          'Tray = a tray', 'Path = a path', 'Trailer = a trailer', 'Tarpaulin = a tarpaulin', 'Table = a long table'], 'the farmer who spread tea on {}'),
        list('rbtool', 'Tool', 'tool', 'used {}', "didn't use {}", ['Sickle = a sickle', 'Shears = shears', 'Rake = a rake', 'Fork = a fork', 'Knife = a knife',
          'Hoe = a hoe', 'Spade = a spade', 'Secateurs = secateurs', 'Wheelbarrow = a wheelbarrow', 'Sieve = a sieve'], 'the farmer who used {}'),
        list('rbsold', 'Sold to', 'buyer', 'sold rooibos to {}', "didn't sell rooibos to {}", ['Factory = a factory', 'Shop = a shop', 'Cafe = a cafe', 'Market = a market', 'Hotel = a hotel',
          'Bakery = a bakery', 'Ship = a ship', 'School = a school', 'Ice cream maker = an ice cream maker', 'Soap maker = a soap maker'], 'the farmer who sold rooibos to {}'),
      ] }));

    S.push(story({ id: 'wildlifevets', group: G2, title: 'The Wildlife Vets', personName: 'Vet', entity: 'vet', entities: 'vets',
      intro: n => `${Cap(WORDS[n])} wildlife vets travelled around Botswana giving wild animals their check-ups.`,
      anchor: count({ id: 'animals', name: 'Animals', noun: 'number of animals', start: 3, step: 1, fmt: v => v + ' animals', who: 'treated {} animals', neg: "didn't treat {} animals",
        less: 'treated fewer animals than', more: 'treated more animals than', by: d => `treated ${WORDS[d]} more animal${s_(d)} than` }),
      lists: [
        list('wvchecked', 'Checked', 'thing they checked', 'looked at {}', "didn't look at {}", ['Teeth = teeth', 'Ears = ears', 'Hooves = hooves', 'Eyes = eyes', 'Horns = horns',
          'Tails = tails', 'Paws = paws', 'Fur = fur', 'Tusks = tusks', 'Wings = wings'], 'the vet who looked at {}'),
        list('wvby', 'Travelled by', 'transport', 'travelled by {}', "didn't travel by {}", ['Jeep = jeep', 'Helicopter = helicopter', 'Truck = truck', 'Boat = boat', 'Plane = plane',
          'Motorbike = motorbike', 'Quad bike = quad bike', 'Tractor = tractor', 'Canoe = canoe', 'Horse = horse'], 'the vet who travelled by {}'),
        list('wvhelper', 'Helper', 'helper', 'worked with {}', "didn't work with {}", ['Ranger = a ranger', 'Student = a student', 'Pilot = a pilot', 'Driver = a driver', 'Photographer = a photographer',
          'Scientist = a scientist', 'Nurse = a nurse', 'Farmer = a farmer', 'Keeper = a keeper', 'Tracker = a tracker'], 'the vet who worked with {}'),
      ] }));

    S.push(story({ id: 'fruitpackers', group: G2, title: 'The Fruit Packers', personName: 'Packer', entity: 'packer', entities: 'packers',
      intro: n => `${Cap(WORDS[n])} fruit packers worked in a busy packing shed among the orchards of the Western Cape in South Africa.`,
      anchor: count({ id: 'crates', name: 'Crates', noun: 'number of crates', start: 10, step: 5, fmt: v => v + ' crates', who: 'packed {} crates', neg: "didn't pack {} crates",
        less: 'packed fewer crates than', more: 'packed more crates than', by: d => `packed ${d} more crates than` }),
      lists: [
        list('fpfruit', 'Fruit', 'fruit', 'sorted {}', "didn't sort {}", ['Apples = apples', 'Oranges = oranges', 'Pears = pears', 'Plums = plums', 'Peaches = peaches',
          'Lemons = lemons', 'Apricots = apricots', 'Grapes = grapes', 'Cherries = cherries', 'Figs = figs'], 'the packer who sorted {}'),
        list('fpwore', 'Wore', 'thing they wore', 'wore {}', "didn't wear {}", ['Hairnet = a hairnet', 'Apron = an apron', 'Gloves = gloves', 'Fleece = a fleece', 'Cap = a cap',
          'Hi-vis vest = a hi-vis vest', 'Headscarf = a headscarf', 'Overalls = overalls', 'Boots = boots', 'Jumper = a jumper']),
        list('fpsent', 'Sent to', 'where the fruit went', 'sent fruit to {}', "didn't send fruit to {}", ['Ship = a ship', 'Market = a market', 'Juice factory = a juice factory', 'Shop = a shop', 'School = a school',
          'Jam maker = a jam maker', 'Hotel = a hotel', 'Train = a train', 'Bakery = a bakery', 'Cafe = a cafe'], 'the packer who sent fruit to {}'),
      ] }));
    // ---------- West Africa (21-30) ----------
    const G3 = 'West Africa';

    S.push(story({ id: 'canopywalk', group: G3, title: 'The Canopy Walkway',
      intro: n => `${Cap(WORDS[n])} children crossed a chain of rope bridges high in the treetops of a rainforest in Ghana.`,
      anchor: count({ id: 'bridges', name: 'Bridges', noun: 'number of bridges', start: 2, step: 1, fmt: v => v + ' bridges', who: 'crossed {} bridges', neg: "didn't cross {} bridges",
        less: 'crossed fewer bridges than', more: 'crossed more bridges than', by: d => `crossed ${WORDS[d]} more bridge${s_(d)} than` }),
      lists: [
        list('cwsaw', 'Saw', 'thing they saw', 'saw {}', "didn't see {}", ['Hornbill = a hornbill', 'Butterfly = a butterfly', 'Monkey = a monkey', 'Giant snail = a giant snail', 'Squirrel = a squirrel',
          'Parrot = a parrot', 'Lizard = a lizard', 'Termite nest = a termite nest', 'Woodpecker = a woodpecker', 'Giant tree = a giant tree']),
        list('cwhat', 'Hat', 'hat', 'wore {}', "didn't wear {}", ['Sun hat = a sun hat', 'Cap = a cap', 'Bandana = a bandana', 'Hood = a hood', 'Bucket hat = a bucket hat',
          'Visor = a visor', 'Straw hat = a straw hat', 'Headband = a headband', 'Safari hat = a safari hat', 'Scarf = a scarf']),
        list('cwsnack', 'Snack', 'snack', 'nibbled {}', "didn't nibble {}", ['Plantain chips = plantain chips', 'Banana = a banana', 'Peanuts = peanuts', 'Coconut biscuit = a coconut biscuit', 'Orange = an orange',
          'Pineapple = a slice of pineapple', 'Doughnut = a doughnut', 'Apple = an apple', 'Mango = a mango', 'Crackers = crackers']),
      ] }));

    S.push(story({ id: 'chocolateclass', group: G3, title: 'The Chocolate Class',
      intro: n => `${Cap(WORDS[n])} children learned to turn cocoa beans into chocolate at a chocolate workshop in Accra, Ghana.`,
      anchor: count({ id: 'chocolates', name: 'Chocolates', noun: 'number of chocolates', start: 4, step: 2, fmt: v => v + ' chocolates', who: 'made {} chocolates', neg: "didn't make {} chocolates",
        less: 'made fewer chocolates than', more: 'made more chocolates than', by: d => `made ${d} more chocolates than` }),
      lists: [
        list('ccmould', 'Mould', 'mould', 'chose {} mould', "didn't choose {} mould", ['Heart = a heart', 'Star = a star', 'Fish = a fish', 'Round = a round', 'Square = a square',
          'Shell = a shell', 'Bear = a bear', 'Flower = a flower', 'Car = a car', 'Moon = a moon'], 'the child with {} mould'),
        list('cctop', 'Topping', 'topping', 'sprinkled on {}', "didn't sprinkle on {}", ['Coconut = coconut', 'Peanuts = peanuts', 'Orange peel = orange peel', 'Sea salt = sea salt', 'Raisins = raisins',
          'Ginger = ginger', 'Cinnamon = cinnamon', 'Mango = mango pieces', 'Sesame = sesame seeds', 'Chilli = chilli flakes']),
        list('cchome', 'Took home', 'thing they took home', 'took home {}', "didn't take home {}", ['Cocoa pod = a cocoa pod', 'Recipe card = a recipe card', 'Box = a box', 'Apron = an apron', 'Certificate = a certificate',
          'Whisk = a whisk', 'Bag of beans = a bag of beans', 'Spatula = a spatula', 'Badge = a badge', "Chef's hat = a chef's hat"]),
      ] }));

    S.push(story({ id: 'pinklake', group: G3, title: 'The Pink Lake',
      intro: n => `${Cap(WORDS[n])} children visited a lake in Senegal that can look bright pink when the sun shines on it.`,
      anchor: count({ id: 'boats', name: 'Boats', noun: 'number of boats', start: 3, step: 1, fmt: v => v + ' boats', who: 'photographed {} boats', neg: "didn't photograph {} boats",
        less: 'photographed fewer boats than', more: 'photographed more boats than', by: d => `photographed ${WORDS[d]} more boat${s_(d)} than` }),
      lists: [
        list('plcolour', 'Water looked', 'colour of the water', 'saw water that looked {}', "didn't see water that looked {}", ['Pink = pink', 'Purple = purple', 'Red = red', 'Orange = orange', 'Peach = peach',
          'Lilac = lilac', 'Coral = coral', 'Magenta = magenta', 'Salmon = salmon', 'Cherry = cherry']),
        list('plwore', 'Wore', 'thing they wore', 'wore {}', "didn't wear {}", ['Sun hat = a sun hat', 'Cap = a cap', 'Sunglasses = sunglasses', 'Scarf = a scarf', 'Sandals = sandals',
          'Flip-flops = flip-flops', 'Visor = a visor', 'Bandana = a bandana', 'Straw hat = a straw hat', 'Long shirt = a long shirt']),
        list('plsnack', 'Snack', 'snack', 'snacked on {}', "didn't snack on {}", ['Mango = a mango', 'Pancake = a pancake', 'Peanut biscuit = a peanut biscuit', 'Doughnut = a doughnut', 'Baguette = a baguette',
          'Banana = a banana', 'Coconut = coconut', 'Cheese roll = a cheese roll', 'Sesame bar = a sesame bar', 'Grapes = grapes']),
      ] }));

    S.push(story({ id: 'gambiaboat', group: G3, title: 'The River Boat Trip',
      intro: n => `${Cap(WORDS[n])} children chugged up the wide River Gambia in a wooden boat, watching the riverbanks slide by.`,
      anchor: count({ id: 'kingfishers', name: 'Kingfishers', noun: 'number of kingfishers', start: 2, step: 1, fmt: v => v + ' kingfishers', who: 'spotted {} kingfishers', neg: "didn't spot {} kingfishers",
        less: 'spotted fewer kingfishers than', more: 'spotted more kingfishers than', by: d => `spotted ${WORDS[d]} more kingfisher${s_(d)} than` }),
      lists: [
        list('gbalso', 'Also saw', 'other sight', 'watched {}', "didn't watch {}", ['Monkey = a monkey', 'Hippo = a hippo', 'Pelican = a pelican', 'Otter = an otter', 'Heron = a heron',
          'Fish eagle = a fish eagle', 'Fisherman = a fisherman', 'Dolphin = a dolphin', 'Baboon = a baboon', 'Turtle = a turtle']),
        list('gbsat', 'Sat', 'place they sat', 'sat {}', "didn't sit {}", ['Front = at the front', 'Back = at the back', 'Roof = on the roof', 'Engine = by the engine', 'Middle = in the middle',
          'Captain = by the captain', 'Cushion = on a cushion', 'Shade = in the shade', 'Bench = on a bench', 'Rail = by the rail']),
        list('gbdrank', 'Drank', 'drink', 'drank {}', "didn't drink {}", ['Lemonade = lemonade', 'Ginger juice = ginger juice', 'Water = water', 'Baobab juice = baobab juice', 'Orange juice = orange juice',
          'Coconut water = coconut water', 'Hibiscus = hibiscus juice', 'Mango juice = mango juice', 'Milk = milk', 'Smoothie = a smoothie']),
      ] }));

    S.push(story({ id: 'mangopicking', group: G3, title: 'The Mango Picking',
      intro: n => `${Cap(WORDS[n])} children helped with the mango harvest in a big orchard in Senegal.`,
      anchor: count({ id: 'mangoes', name: 'Mangoes', noun: 'number of mangoes', start: 10, step: 5, fmt: v => v + ' mangoes', who: 'picked {} mangoes', neg: "didn't pick {} mangoes",
        less: 'picked fewer mangoes than', more: 'picked more mangoes than', by: d => `picked ${d} more mangoes than` }),
      lists: [
        list('mpused', 'Used', 'thing they used', 'used {}', "didn't use {}", ['Long pole = a long pole', 'Ladder = a ladder', 'Net = a net', 'Hook = a hook', 'Step stool = a step stool',
          'Picking bag = a picking bag', 'Bucket = a bucket', 'Rope = a rope', 'Tall chair = a tall chair', 'Fruit picker = a fruit picker']),
        list('mpkind', 'Favourite', 'favourite mango', 'liked {} mangoes best', "didn't like {} mangoes best", ['Green = green', 'Yellow = yellow', 'Red = red', 'Orange = orange', 'Small = small',
          'Big = big', 'Round = round', 'Long = long', 'Juicy = juicy', 'Sweet = sweet']),
        list('mpate', 'Ate it', 'how they ate it', 'ate mango {}', "didn't eat mango {}", ['Sliced = sliced', 'Smoothie = in a smoothie', 'On a stick = on a stick', 'With lime = with lime', 'Salad = in a salad',
          'Dried = dried', 'Frozen = frozen', 'Yoghurt = with yoghurt', 'Pancake = in a pancake', 'Ice cream = with ice cream']),
      ] }));

    S.push(story({ id: 'paintedboats', group: G3, title: 'The Painted Fishing Boats', personName: 'Boat', entity: 'boat', entities: 'boats', copula: 'is', ownNames: true,
      names: ['Bright Morning', 'Calm Water', 'Dancing Gull', 'Evening Song', 'Happy Return', 'Lucky Seven', 'Morning Glory', 'Proud Pelican', 'Sea Swift', 'True Friend'],
      intro: n => `${Cap(WORDS[n])} long wooden fishing boats, painted in bright colours, are pulled up on a beach in Senegal, ready to head out to sea.`,
      anchor: count({ id: 'crew', name: 'Crew', noun: 'number of crew', start: 4, step: 2, fmt: v => v + ' crew', who: 'carries {} crew', neg: "doesn't carry {} crew",
        less: 'has fewer crew than', more: 'has more crew than', by: d => `has ${d} more crew than`, subj: 'the boat with {} crew' }),
      lists: [
        list('fbpaint', 'Painted with', 'what it is painted with', 'is painted with {}', "isn't painted with {}", ['Stripes = stripes', 'Stars = stars', 'Waves = waves', 'Fish = fish', 'Eyes = eyes',
          'Hearts = hearts', 'Diamonds = diamonds', 'Zigzags = zigzags', 'Moons = moons', 'Flowers = flowers'], 'the boat painted with {}'),
        list('fbcatch', 'Catches', 'main catch', 'catches mostly {}', "doesn't catch mostly {}", ['Sardines = sardines', 'Tuna = tuna', 'Octopus = octopus', 'Crabs = crabs', 'Prawns = prawns',
          'Mackerel = mackerel', 'Lobsters = lobsters', 'Squid = squid', 'Snapper = snapper', 'Mullet = mullet'], 'the boat that catches mostly {}'),
        list('fbfrom', 'Sails from', 'where it sails from', 'sails from {}', "doesn't sail from {}", ['Beach = a beach', 'Harbour = a harbour', 'Village = a village', 'Island = an island', 'River mouth = a river mouth',
          'Lagoon = a lagoon', 'Port = a port', 'Bay = a bay', 'Jetty = a jetty', 'Cove = a cove'], 'the boat that sails from {}'),
      ] }));

    S.push(story({ id: 'lagoons', group: G3, title: 'The Lagoons', personName: 'Lagoon', entity: 'lagoon', entities: 'lagoons', copula: 'is', ownNames: true,
      names: ['Amber Lagoon', 'Breeze Water', 'Coral Lagoon', 'Dawn Water', 'Egret Bay', 'Heron Bay', 'Jade Lagoon', 'Lily Water', 'Palm Bay', 'Sunset Lagoon'],
      intro: n => `${Cap(WORDS[n])} quiet lagoons lie along the coast of The Gambia and Senegal, full of birds and twisty mangrove trees.`,
      anchor: count({ id: 'length', name: 'Length', noun: 'length', start: 2, step: 1, fmt: v => v + ' km', who: 'stretches {} kilometres', neg: "doesn't stretch {} kilometres",
        less: 'is shorter than', more: 'is longer than', by: d => `stretches ${WORDS[d]} kilometre${s_(d)} further than`, subj: 'the lagoon that stretches {} kilometres' }),
      lists: [
        list('lgknown', 'Known for', 'what it is known for', 'is known for {}', "isn't known for {}", ['Flamingos = flamingos', 'Pelicans = pelicans', 'Oysters = oysters', 'Mangroves = mangroves', 'Crabs = crabs',
          'Kingfishers = kingfishers', 'Dolphins = dolphins', 'Turtles = turtles', 'Manatees = manatees', 'Fishing boats = fishing boats'], 'the lagoon known for {}'),
        list('lgwater', 'Water', 'water', 'has {} water', "doesn't have {} water", ['Green = green', 'Blue = blue', 'Brown = brown', 'Pink = pink', 'Clear = clear',
          'Still = still', 'Salty = salty', 'Shallow = shallow', 'Warm = warm', 'Murky = murky'], 'the lagoon with {} water'),
        list('lgreach', 'Reached by', 'how visitors get there', 'can be reached by {}', "can't be reached by {}", ['Canoe = canoe', 'Path = a path', 'Bridge = a bridge', 'Ferry = ferry', 'Boardwalk = a boardwalk',
          'Bike = bike', 'Horse = horse', 'Kayak = kayak', 'Sandy track = a sandy track', 'Bus = bus'], 'the lagoon reached by {}'),
      ] }));

    S.push(story({ id: 'cocoafarmers', group: G3, title: 'The Cocoa Farmers', personName: 'Farmer', entity: 'farmer', entities: 'farmers',
      intro: n => `${Cap(WORDS[n])} cocoa farmers in Ghana harvested the big colourful pods that grow straight out of the trunks of cocoa trees.`,
      anchor: count({ id: 'pods', name: 'Pods', noun: 'number of pods', start: 10, step: 5, fmt: v => v + ' pods', who: 'opened {} pods', neg: "didn't open {} pods",
        less: 'opened fewer pods than', more: 'opened more pods than', by: d => `opened ${d} more pods than` }),
      lists: [
        list('cfpod', 'Pod', 'pod', 'cut down {} pods', "didn't cut down {} pods", ['Yellow = yellow', 'Orange = orange', 'Red = red', 'Green = green', 'Purple = purple',
          'Golden = golden', 'Ribbed = ribbed', 'Knobbly = knobbly', 'Long = long', 'Round = round'], 'the farmer who cut down {} pods'),
        list('cfdried', 'Dried on', 'where they dried beans', 'dried beans on {}', "didn't dry beans on {}", ['Mat = a mat', 'Rack = a rack', 'Table = a table', 'Roof = a roof', 'Sheet = a sheet',
          'Tray = a tray', 'Platform = a platform', 'Path = a path', 'Tarpaulin = a tarpaulin', 'Banana leaves = banana leaves'], 'the farmer who dried beans on {}'),
        list('cfsold', 'Sold to', 'buyer', 'sold beans to {}', "didn't sell beans to {}", ['Chocolate maker = a chocolate maker', 'Market = a market', 'Ship = a ship', 'Factory = a factory', 'Shop = a shop',
          'Cafe = a cafe', 'Baker = a baker', 'Hotel = a hotel', 'Ice cream maker = an ice cream maker', 'Trader = a trader'], 'the farmer who sold beans to {}'),
      ] }));

    S.push(story({ id: 'fruitmarket', group: G3, title: 'The Fruit Market Sellers', personName: 'Seller', entity: 'seller', entities: 'sellers',
      intro: n => `${Cap(WORDS[n])} sellers set out piles of fruit at a busy market in Dakar, Senegal.`,
      anchor: count({ id: 'boxes', name: 'Boxes', noun: 'number of boxes', start: 4, step: 2, fmt: v => v + ' boxes', who: 'sold {} boxes', neg: "didn't sell {} boxes",
        less: 'sold fewer boxes than', more: 'sold more boxes than', by: d => `sold ${d} more boxes than` }),
      lists: [
        list('fmfruit', 'Fruit', 'fruit', 'piled up {}', "didn't pile up {}", ['Pineapples = pineapples', 'Mangoes = mangoes', 'Papayas = papayas', 'Bananas = bananas', 'Oranges = oranges',
          'Watermelons = watermelons', 'Coconuts = coconuts', 'Limes = limes', 'Guavas = guavas', 'Avocados = avocados'], 'the seller who piled up {}'),
        list('fmstall', 'Stall', 'stall', 'ran {} stall', "didn't run {} stall", ['Red = a red', 'Blue = a blue', 'Striped = a striped', 'Wooden = a wooden', 'Green = a green',
          'Yellow = a yellow', 'Tiny = a tiny', 'Big = a big', 'Painted = a painted', 'Shady = a shady'], 'the seller with {} stall'),
        list('fmalso', 'Also sold', 'other thing they sold', 'also offered {}', "didn't also offer {}", ['Peanuts = peanuts', 'Juice = juice', 'Bread = bread', 'Eggs = eggs', 'Honey = honey',
          'Sweets = sweets', 'Tea = tea', 'Flowers = flowers', 'Cakes = cakes', 'Popcorn = popcorn'], 'the seller who also offered {}'),
      ] }));

    S.push(story({ id: 'tailors', group: G3, title: 'The Tailors', personName: 'Tailor', entity: 'tailor', entities: 'tailors',
      intro: n => `${Cap(WORDS[n])} tailors sat at their sewing machines in the shade along a busy street in Dakar, Senegal.`,
      anchor: count({ id: 'shirts', name: 'Shirts', noun: 'number of shirts', start: 2, step: 1, fmt: v => v + ' shirts', who: 'sewed {} shirts', neg: "didn't sew {} shirts",
        less: 'sewed fewer shirts than', more: 'sewed more shirts than', by: d => `sewed ${WORDS[d]} more shirt${s_(d)} than` }),
      lists: [
        list('tlcloth', 'Cloth', 'cloth', 'chose {} cloth', "didn't choose {} cloth", ['Striped = striped', 'Checked = checked', 'Flowery = flowery', 'Spotty = spotty', 'Plain = plain',
          'Bright = bright', 'Zigzag = zigzag', 'Wavy = wavy', 'Starry = starry', 'Swirly = swirly'], 'the tailor who chose {} cloth'),
        list('tlmachine', 'Machine', 'sewing machine', 'worked at {} machine', "didn't work at {} machine", ['Pedal = a pedal', 'Electric = an electric', 'Old = an old', 'New = a new', 'Red = a red',
          'Black = a black', 'Hand-turned = a hand-turned', 'Noisy = a noisy', 'Quiet = a quiet', 'Shiny = a shiny'], 'the tailor with {} machine'),
        list('tlfor', 'Sewn for', 'who the clothes were for', 'made clothes for {}', "didn't make clothes for {}", ['Wedding = a wedding', 'School = a school', 'Party = a party', 'Shop = a shop', 'Football team = a football team',
          'Band = a band', 'Birthday = a birthday', 'Hotel = a hotel', 'Theatre = a theatre', 'Dance group = a dance group'], 'the tailor who made clothes for {}'),
      ] }));
    // ---------- Indian Ocean islands (31-40) ----------
    const G4 = 'Indian Ocean islands';

    S.push(story({ id: 'lemurpark', group: G4, title: 'The Lemur Park',
      intro: n => `${Cap(WORDS[n])} children visited a lemur park in Madagascar, where lemurs leap through the trees right beside the paths.`,
      anchor: count({ id: 'lemurs', name: 'Lemurs', noun: 'number of lemurs', start: 3, step: 1, fmt: v => v + ' lemurs', who: 'watched {} lemurs', neg: "didn't watch {} lemurs",
        less: 'watched fewer lemurs than', more: 'watched more lemurs than', by: d => `watched ${WORDS[d]} more lemur${s_(d)} than` }),
      lists: [
        list('lpkind', 'Favourite lemur', 'favourite lemur', 'liked {} lemur best', "didn't like {} lemur best", ['Ring-tailed = a ring-tailed', 'Dancing = a dancing', 'Black and white = a black and white', 'Mouse = a tiny mouse', 'Brown = a brown',
          'Red-bellied = a red-bellied', 'Bamboo = a bamboo', 'Crowned = a crowned', 'Golden = a golden', 'Woolly = a woolly']),
        list('lpalso', 'Also saw', 'other creature', 'spotted {}', "didn't spot {}", ['Gecko = a gecko', 'Frog = a frog', 'Butterfly = a butterfly', 'Tortoise = a tortoise', 'Chameleon = a chameleon',
          'Stick insect = a stick insect', 'Tenrec = a tenrec', 'Parrot = a parrot', 'Kingfisher = a kingfisher', 'Moth = a big moth']),
        list('lpsnack', 'Snack', 'snack', 'munched {}', "didn't munch {}", ['Banana = a banana', 'Lychee = a lychee', 'Pastry = a pastry', 'Rice cake = a rice cake', 'Mango = a mango',
          'Coconut biscuit = a coconut biscuit', 'Peanuts = peanuts', 'Pineapple = pineapple', 'Sandwich = a sandwich', 'Orange = an orange']),
      ] }));

    S.push(story({ id: 'baobabavenue', group: G4, title: 'The Baobab Avenue',
      intro: n => `${Cap(WORDS[n])} children went to see an avenue of giant baobab trees in Madagascar as the sun went down.`,
      anchor: count({ id: 'baobabs', name: 'Baobabs', noun: 'number of baobabs', start: 6, step: 2, fmt: v => v + ' baobabs', who: 'counted {} baobabs', neg: "didn't count {} baobabs",
        less: 'counted fewer baobabs than', more: 'counted more baobabs than', by: d => `counted ${d} more baobabs than` }),
      lists: [
        list('basaw', 'Saw', 'thing they saw', 'saw {}', "didn't see {}", ['Ox cart = an ox cart', 'Cyclist = a cyclist', 'Rice field = a rice field', 'Sunset = the sunset', 'Goat = a goat',
          'Kite = a kite', 'Lizard = a lizard', 'Heron = a heron', 'Pond = a pond', 'Moon = the moon']),
        list('bawore', 'Wore', 'thing they wore', 'wore {}', "didn't wear {}", ['Sun hat = a sun hat', 'Cap = a cap', 'Scarf = a scarf', 'Sunglasses = sunglasses', 'Sandals = sandals',
          'Shorts = shorts', 'Hoodie = a hoodie', 'T-shirt = a T-shirt', 'Visor = a visor', 'Trainers = trainers']),
        list('basnack', 'Snack', 'snack', 'ate {}', "didn't eat {}", ['Mango = a mango', 'Coconut = coconut', 'Sandwich = a sandwich', 'Biscuit = a biscuit', 'Banana = a banana',
          'Samosa = a samosa', 'Doughnut = a doughnut', 'Peanuts = peanuts', 'Orange = an orange', 'Fritter = a fritter']),
      ] }));

    S.push(story({ id: 'colouredsands', group: G4, title: 'The Coloured Sands',
      intro: n => `${Cap(WORDS[n])} children visited the hills of coloured earth in Mauritius, where the sand lies in stripes of many colours.`,
      anchor: count({ id: 'sandjars', name: 'Sand jars', noun: 'number of sand jars', start: 2, step: 1, fmt: v => v + ' jars', who: 'filled {} sand jars', neg: "didn't fill {} sand jars",
        less: 'filled fewer sand jars than', more: 'filled more sand jars than', by: d => `filled ${WORDS[d]} more sand jar${s_(d)} than` }),
      lists: [
        list('cscolour', 'Favourite colour', 'favourite colour', 'loved {} sand best', "didn't love {} sand best", ['Red = red', 'Purple = purple', 'Yellow = yellow', 'Brown = brown', 'Orange = orange',
          'Blue = blue', 'Green = green', 'Pink = pink', 'Grey = grey', 'Gold = gold']),
        list('csalso', 'Also saw', 'other sight', 'spotted {}', "didn't spot {}", ['Waterfall = a waterfall', 'Tortoise = a tortoise', 'Monkey = a monkey', 'Rainbow = a rainbow', 'Parrot = a parrot',
          'Deer = a deer', 'Butterfly = a butterfly', 'Palm tree = a palm tree', 'Lizard = a lizard', 'Kestrel = a kestrel']),
        list('csbought', 'Bought', 'thing they bought', 'bought {}', "didn't buy {}", ['Postcard = a postcard', 'Bracelet = a bracelet', 'Keyring = a keyring', 'Fridge magnet = a fridge magnet', 'Bookmark = a bookmark',
          'Hat = a hat', 'Pencil = a pencil', 'Poster = a poster', 'T-shirt = a T-shirt', 'Sticker = a sticker']),
      ] }));

    S.push(story({ id: 'tortoisegarden', group: G4, title: 'The Giant Tortoise Garden',
      intro: n => `${Cap(WORDS[n])} children visited a garden in the Seychelles where giant tortoises wander about, slowly munching leaves.`,
      anchor: count({ id: 'tortoises', name: 'Tortoises', noun: 'number of tortoises', start: 2, step: 1, fmt: v => v + ' tortoises', who: 'fed {} tortoises', neg: "didn't feed {} tortoises",
        less: 'fed fewer tortoises than', more: 'fed more tortoises than', by: d => `fed ${WORDS[d]} more tortoise${s_(d)} than` }),
      lists: [
        list('tgname', 'Stroked', 'tortoise they stroked', 'stroked a tortoise called {}', "didn't stroke a tortoise called {}", ['Grandpa = Grandpa', 'Pebble = Pebble', 'Slowcoach = Slowcoach', 'Rosie = Rosie', 'Boulder = Boulder',
          'Biscuit = Biscuit', 'Duchess = Duchess', 'Tank = Tank', 'Mossy = Mossy', 'Professor = Professor']),
        list('tgoffered', 'Offered', 'food they offered', 'offered {}', "didn't offer {}", ['Leaves = leaves', 'Hibiscus = hibiscus flowers', 'Grass = grass', 'Mango = mango', 'Lettuce = lettuce',
          'Papaya = papaya', 'Carrots = carrots', 'Watermelon = watermelon', 'Clover = clover', 'Cabbage = cabbage']),
        list('tghome', 'Took home', 'thing they took home', 'took home {}', "didn't take home {}", ['Photo = a photo', 'Sticker = a sticker', 'Toy tortoise = a toy tortoise', 'Pencil = a pencil', 'Postcard = a postcard',
          'Badge = a badge', 'Keyring = a keyring', 'Poster = a poster', 'Shell = a shell', 'Bookmark = a bookmark']),
      ] }));

    S.push(story({ id: 'chameleonwalk', group: G4, title: 'The Chameleon Walk',
      intro: n => `${Cap(WORDS[n])} children went on a guided walk through a rainforest in Madagascar, looking for chameleons hiding among the leaves.`,
      anchor: count({ id: 'chameleons', name: 'Chameleons', noun: 'number of chameleons', start: 2, step: 1, fmt: v => v + ' chameleons', who: 'found {} chameleons', neg: "didn't find {} chameleons",
        less: 'found fewer chameleons than', more: 'found more chameleons than', by: d => `found ${WORDS[d]} more chameleon${s_(d)} than` }),
      lists: [
        list('chkind', 'Favourite', 'favourite chameleon', 'liked {} chameleon best', "didn't like {} chameleon best", ['Green = a green', 'Blue = a blue', 'Orange = an orange', 'Spotty = a spotty', 'Striped = a striped',
          'Tiny = a tiny', 'Giant = a giant', 'Yellow = a yellow', 'Red = a red', 'Turquoise = a turquoise']),
        list('chalso', 'Also spotted', 'other find', 'spotted {}', "didn't spot {}", ['Stick insect = a stick insect', 'Gecko = a leaf-tailed gecko', 'Orchid = an orchid', 'Frog = a frog', 'Lemur = a lemur',
          'Millipede = a giant millipede', 'Butterfly = a butterfly', 'Snail = a snail', 'Beetle = a beetle', "Bird's nest = a bird's nest"]),
        list('chwore', 'Wore', 'thing they wore', 'wore {}', "didn't wear {}", ['Wellies = wellies', 'Walking boots = walking boots', 'Trainers = trainers', 'Sandals = sandals', 'Raincoat = a raincoat',
          'Hat = a hat', 'Fleece = a fleece', 'Long socks = long socks', 'Poncho = a poncho', 'Backpack = a backpack']),
      ] }));

    S.push(story({ id: 'baobabtrees', group: G4, title: 'The Baobab Trees', personName: 'Tree', entity: 'tree', entities: 'trees', copula: 'is', ownNames: true,
      names: ['Big Teapot', 'Chubby Charlie', 'Dumpling', 'Fat Fred', 'Grandmother', 'Jolly Giant', 'Old Bottle', 'Pudding', 'Round Robin', 'Sleepy Sam'],
      intro: n => `${Cap(WORDS[n])} giant baobab trees stand on the plains of western Madagascar, with fat trunks and branches that look like roots.`,
      anchor: count({ id: 'height', name: 'Height', noun: 'height', start: 10, step: 5, fmt: v => v + ' metres', who: 'reaches {} metres', neg: "doesn't reach {} metres",
        less: 'is shorter than', more: 'is taller than', by: d => `is ${d} metres taller than`, subj: 'the tree that reaches {} metres' }),
      lists: [
        list('bthas', 'Has', 'what it has', 'has {}', "doesn't have {}", ['Hollow = a hollow', 'Nests = nests', 'Flowers = flowers', 'Fruit = fruit', 'Swing = a swing',
          'Moss = moss', 'Bird box = a bird box', 'Rope ladder = a rope ladder', 'Beehive = a beehive', 'Shady seat = a shady seat'], 'the tree with {}'),
        list('btnear', 'Stands near', 'what it stands near', 'stands near {}', "doesn't stand near {}", ['Village = a village', 'Road = a road', 'Rice field = a rice field', 'Lake = a lake', 'River = a river',
          'School = a school', 'Market = a market', 'Beach = a beach', 'Farm = a farm', 'Well = a well'], 'the tree near {}'),
        list('btvisit', 'Visited by', 'visitors', 'is visited by {}', "isn't visited by {}", ['Bats = bats', 'Birds = birds', 'Lemurs = lemurs', 'Photographers = photographers', 'Painters = painters',
          'Goats = goats', 'Bees = bees', 'Tourists = tourists', 'Cyclists = cyclists', 'Butterflies = butterflies'], 'the tree visited by {}'),
      ] }));

    S.push(story({ id: 'seychellesisles', group: G4, title: 'The Seychelles Islands', personName: 'Island', entity: 'island', entities: 'islands', copula: 'is', ownNames: true,
      names: ['Amber Isle', 'Breeze Island', 'Cinnamon Isle', 'Dolphin Key', 'Frangipani Isle', 'Gecko Island', 'Hibiscus Isle', 'Moonlight Key', 'Sapphire Isle', 'Turquoise Key'],
      intro: n => `${Cap(WORDS[n])} little islands sit in the warm sea of the Seychelles, each one ringed with soft white sand.`,
      anchor: count({ id: 'beaches', name: 'Beaches', noun: 'number of beaches', start: 2, step: 1, fmt: v => v + ' beaches', who: 'boasts {} beaches', neg: "doesn't boast {} beaches",
        less: 'has fewer beaches than', more: 'has more beaches than', by: d => `has ${WORDS[d]} more beach${d > 1 ? 'es' : ''} than`, subj: 'the island with {} beaches' }),
      lists: [
        list('liknown', 'Famous for', 'what it is famous for', 'is famous for {}', "isn't famous for {}", ['Tortoises = giant tortoises', 'Seabirds = seabirds', 'Coconuts = coconuts', 'Pink sand = pink sand', 'Turtles = sea turtles',
          'Fruit bats = fruit bats', 'Palm forest = a palm forest', 'Rock pools = rock pools', 'Shells = shells', 'Starfish = starfish'], 'the island famous for {}'),
        list('lireach', 'Reached by', 'how visitors get there', 'can be reached by {}', "can't be reached by {}", ['Boat = boat', 'Little plane = a little plane', 'Kayak = kayak', 'Helicopter = helicopter', 'Ferry = ferry',
          'Catamaran = catamaran', 'Paddleboard = paddleboard', 'Water taxi = water taxi', 'Sandbar = a sandbar at low tide', 'Dinghy = dinghy'], 'the island reached by {}'),
        list('lihas', 'Has', 'what it has', 'has {}', "doesn't have {}", ['Lighthouse = a lighthouse', 'Cafe = a cafe', 'Nature trail = a nature trail', 'Nothing = nothing at all', 'Hut = a hut',
          'Jetty = a jetty', 'Campsite = a campsite', 'School = a school', 'Little shop = a little shop', 'Garden = a garden'], 'the island with {}'),
      ] }));

    S.push(story({ id: 'vanillagrowers', group: G4, title: 'The Vanilla Growers', personName: 'Grower', entity: 'grower', entities: 'growers',
      intro: n => `${Cap(WORDS[n])} vanilla growers in Madagascar looked after their climbing vines, opening each flower by hand so it would turn into a vanilla pod.`,
      anchor: count({ id: 'flowers', name: 'Flowers', noun: 'number of flowers', start: 20, step: 10, fmt: v => v + ' flowers', who: 'pollinated {} flowers', neg: "didn't pollinate {} flowers",
        less: 'pollinated fewer flowers than', more: 'pollinated more flowers than', by: d => `pollinated ${d} more flowers than` }),
      lists: [
        list('vgvine', 'Vine grows on', 'what the vine grows on', 'grew vines up {}', "didn't grow vines up {}", ['Tree = a tree', 'Pole = a pole', 'Fence = a fence', 'Trellis = a trellis', 'Wall = a wall',
          'Frame = a frame', 'Wire = a wire', 'Bamboo cane = a bamboo cane', 'Stick = a stick', 'Arch = an arch'], 'the grower who grew vines up {}'),
        list('vgdried', 'Dried in', 'where the pods dried', 'dried pods in {}', "didn't dry pods in {}", ['Sun = the sun', 'Box = a box', 'Blanket = a blanket', 'Shed = a shed', 'Basket = a basket',
          'Crate = a crate', 'Tray = a tray', 'Cupboard = a cupboard', 'Sack = a sack', 'Barn = a barn'], 'the grower who dried pods in {}'),
        list('vgsold', 'Sold to', 'buyer', 'sold vanilla to {}', "didn't sell vanilla to {}", ['Baker = a baker', 'Market = a market', 'Ice cream maker = an ice cream maker', 'Ship = a ship', 'Chef = a chef',
          'Perfume maker = a perfume maker', 'Shop = a shop', 'Cafe = a cafe', 'Chocolate maker = a chocolate maker', 'Hotel = a hotel'], 'the grower who sold vanilla to {}'),
      ] }));

    S.push(story({ id: 'modelships', group: G4, title: 'The Model Ship Builders', personName: 'Maker', entity: 'maker', entities: 'makers',
      intro: n => `${Cap(WORDS[n])} model makers in Mauritius built tiny wooden ships by hand, with every rope and sail in place.`,
      anchor: count({ id: 'models', name: 'Models', noun: 'number of models', start: 2, step: 1, fmt: v => v + ' models', who: 'finished {} models', neg: "didn't finish {} models",
        less: 'finished fewer models than', more: 'finished more models than', by: d => `finished ${WORDS[d]} more model${s_(d)} than` }),
      lists: [
        list('msship', 'Ship', 'kind of ship', 'built {}', "didn't build {}", ['Sailing ship = a sailing ship', 'Pirate ship = a pirate ship', 'Steamship = a steamship', 'Fishing boat = a fishing boat', 'Tall ship = a tall ship',
          'Ferry = a ferry', 'Tugboat = a tugboat', 'Yacht = a yacht', 'Canoe = a canoe', 'Lifeboat = a lifeboat'], 'the maker who built {}'),
        list('mswood', 'Wood', 'wood', 'carved {}', "didn't carve {}", ['Teak = teak', 'Camphor = camphor', 'Pine = pine', 'Mahogany = mahogany', 'Oak = oak',
          'Cedar = cedar', 'Ebony = ebony', 'Walnut = walnut', 'Maple = maple', 'Balsa = balsa'], 'the maker who carved {}'),
        list('mssold', 'Sold to', 'buyer', 'sold a model to {}', "didn't sell a model to {}", ['Museum = a museum', 'Hotel = a hotel', 'Shop = a shop', 'Visitor = a visitor', 'School = a school',
          'Sailor = a sailor', 'Collector = a collector', 'Library = a library', 'Captain = a captain', 'Restaurant = a restaurant'], 'the maker who sold a model to {}'),
      ] }));

    S.push(story({ id: 'lemurresearchers', group: G4, title: 'The Lemur Researchers', personName: 'Scientist', entity: 'scientist', entities: 'scientists',
      intro: n => `${Cap(WORDS[n])} scientists spent a week in a forest in Madagascar, counting lemurs and watching what they get up to.`,
      anchor: count({ id: 'counted', name: 'Lemurs', noun: 'number of lemurs', start: 6, step: 2, fmt: v => v + ' lemurs', who: 'counted {} lemurs', neg: "didn't count {} lemurs",
        less: 'counted fewer lemurs than', more: 'counted more lemurs than', by: d => `counted ${d} more lemurs than` }),
      lists: [
        list('lrstudied', 'Studied', 'what they studied', 'watched lemurs {}', "didn't watch lemurs {}", ['Sleeping = sleeping', 'Eating = eating', 'Climbing = climbing', 'Calling = calling', 'Grooming = grooming',
          'Leaping = leaping', 'Sunbathing = sunbathing', 'Playing = playing', 'Cuddling = cuddling', 'Dancing = dancing'], 'the scientist who watched lemurs {}'),
        list('lrcamp', 'Camp', 'where they slept', 'slept in {}', "didn't sleep in {}", ['Tent = a tent', 'Hut = a hut', 'Tree platform = a tree platform', 'Cabin = a cabin', 'Hammock = a hammock',
          'Caravan = a caravan', 'Lodge = a lodge', 'Bungalow = a bungalow', 'Jeep = a jeep', 'Shelter = a canvas shelter'], 'the scientist who slept in {}'),
        list('lrtool', 'Tool', 'tool', 'carried {}', "didn't carry {}", ['Binoculars = binoculars', 'Camera = a camera', 'Notebook = a notebook', 'Tape recorder = a tape recorder', 'Torch = a torch',
          'Map = a map', 'Compass = a compass', 'Tablet = a tablet', 'Microphone = a microphone', 'Measuring tape = a measuring tape'], 'the scientist who carried {}'),
      ] }));
    // ---------- On the move (41-50) ----------
    const G5 = 'On the move';

    S.push(story({ id: 'coasttrain', group: G5, title: 'The Coast Train',
      intro: n => `${Cap(WORDS[n])} children took the train from Nairobi to the coast at Mombasa in Kenya, watching the countryside roll past.`,
      anchor: count({ id: 'zebras', name: 'Zebras', noun: 'number of zebras', start: 2, step: 1, fmt: v => v + ' zebras', who: 'spotted {} zebras', neg: "didn't spot {} zebras",
        less: 'spotted fewer zebras than', more: 'spotted more zebras than', by: d => `spotted ${WORDS[d]} more zebra${s_(d)} than` }),
      lists: [
        list('ctseat', 'Seat', 'seat', 'sat {}', "didn't sit {}", ['Window = by the window', 'Table = at a table', 'Backwards = facing backwards', 'Door = by the door', 'Front = in the front carriage',
          'Back = in the back carriage', 'Buffet = near the buffet', 'Aisle = in an aisle seat', 'Sleeper = in a sleeper', 'Middle = in the middle']),
        list('ctalso', 'Also saw', 'other sight', 'watched {}', "didn't watch {}", ['Giraffe = a giraffe', 'Ostrich = an ostrich', 'Baobab = a baobab', 'Goats = a herd of goats', 'Elephant = an elephant',
          'Gazelle = a gazelle', 'Hill = a hill', 'Village = a village', 'River = a river', 'Kite = a kite']),
        list('ctsnack', 'Snack', 'snack', 'nibbled {}', "didn't nibble {}", ['Samosa = a samosa', 'Muffin = a muffin', 'Crisps = crisps', 'Banana = a banana', 'Chapati = a chapati',
          'Peanuts = peanuts', 'Apple = an apple', 'Biscuit = a biscuit', 'Sandwich = a sandwich', 'Popcorn = popcorn']),
      ] }));

    S.push(story({ id: 'zanzibarferry', group: G5, title: 'The Zanzibar Ferry',
      intro: n => `${Cap(WORDS[n])} children crossed the sea from Dar es Salaam to the island of Zanzibar on a fast ferry.`,
      anchor: count({ id: 'dolphins', name: 'Dolphins', noun: 'number of dolphins', start: 2, step: 1, fmt: v => v + ' dolphins', who: 'counted {} dolphins', neg: "didn't count {} dolphins",
        less: 'counted fewer dolphins than', more: 'counted more dolphins than', by: d => `counted ${WORDS[d]} more dolphin${s_(d)} than` }),
      lists: [
        list('zfsat', 'Sat', 'place they sat', 'sat {}', "didn't sit {}", ['Top deck = on the top deck', 'Inside = inside', 'Front = at the front', 'Back = at the back', 'Window = by a window',
          'Bench = on a bench', 'Rail = by the rail', 'Cafe = in the cafe', 'Steps = near the steps', 'Shade = in the shade']),
        list('zfsaw', 'Saw', 'thing they saw', 'saw {}', "didn't see {}", ['Dhow = a dhow', 'Lighthouse = a lighthouse', 'Fishing boat = a fishing boat', 'Sandbank = a sandbank', 'Flying fish = a flying fish',
          'Container ship = a container ship', 'Gull = a gull', 'Little island = a little island', 'Yacht = a yacht', 'Rainbow = a rainbow']),
        list('zfsnack', 'Snack', 'snack', 'munched {}', "didn't munch {}", ['Doughnut = a doughnut', 'Banana = a banana', 'Sandwich = a sandwich', 'Samosa = a samosa', 'Crisps = crisps',
          'Apple = an apple', 'Cake = a slice of cake', 'Nuts = nuts', 'Orange = an orange', 'Biscuit = a biscuit']),
      ] }));

    S.push(story({ id: 'bushplaneflight', group: G5, title: 'The Bush Plane Flight',
      intro: n => `${Cap(WORDS[n])} children flew between safari camps in Botswana in a tiny plane that lands on grass and dirt strips.`,
      anchor: count({ id: 'landings', name: 'Landings', noun: 'number of landings', start: 2, step: 1, fmt: v => v + ' landings', who: 'made {} landings', neg: "didn't make {} landings",
        less: 'made fewer landings than', more: 'made more landings than', by: d => `made ${WORDS[d]} more landing${s_(d)} than` }),
      lists: [
        list('bpseat', 'Seat', 'seat', 'sat {}', "didn't sit {}", ['Pilot = next to the pilot', 'Wing = by the wing', 'Back = at the back', 'Door = by the door', 'Behind = behind the pilot',
          'Front = at the front', 'Window = by a window', 'Middle = in the middle', 'Wheels = over the wheels', 'Parent = beside a parent']),
        list('bpbelow', 'Saw below', 'sight below', 'looked down on {}', "didn't look down on {}", ['Elephants = elephants', 'River = a river', 'Lake = a lake', 'Zebras = zebras', 'Giraffes = giraffes',
          'Buffalo = a herd of buffalo', 'Hippos = hippos', 'Salt pan = a salt pan', 'Island = an island', 'Camp = a safari camp']),
        list('bppacked', 'Packed', 'thing they packed', 'packed {}', "didn't pack {}", ['Camera = a camera', 'Binoculars = binoculars', 'Hat = a hat', 'Sketchbook = a sketchbook', 'Torch = a torch',
          'Water bottle = a water bottle', 'Comic = a comic', 'Teddy = a teddy', 'Sunglasses = sunglasses', 'Map = a map']),
      ] }));

    S.push(story({ id: 'bikesafari', group: G5, title: 'The Bike Safari',
      intro: n => `${Cap(WORDS[n])} children went cycling along dusty tracks through a wildlife park in Kenya, riding right past grazing animals.`,
      anchor: count({ id: 'kilometres', name: 'Kilometres', noun: 'distance', start: 3, step: 1, fmt: v => v + ' km', who: 'cycled {} kilometres', neg: "didn't cycle {} kilometres",
        less: 'cycled less far than', more: 'cycled further than', by: d => `cycled ${WORDS[d]} more kilometre${s_(d)} than` }),
      lists: [
        list('bsbike', 'Bike', 'bike', 'rode {} bike', "didn't ride {} bike", ['Red = a red', 'Blue = a blue', 'Tandem = a tandem', 'Mountain = a mountain', 'Green = a green',
          'Yellow = a yellow', 'Orange = an orange', 'Little = a little', 'Electric = an electric', 'Silver = a silver'], 'the child on {} bike'),
        list('bspassed', 'Passed', 'thing they passed', 'passed {}', "didn't pass {}", ['Zebras = zebras', 'Giraffes = giraffes', 'Gazelles = gazelles', 'Warthogs = warthogs', 'Buffalo = buffalo',
          'Baboons = baboons', 'Ostrich = an ostrich', 'Waterfall = a waterfall', 'Gorge = a gorge', 'Hot springs = hot springs']),
        list('bsdrank', 'Drank', 'drink', 'drank {}', "didn't drink {}", ['Water = water', 'Orange juice = orange juice', 'Lemonade = lemonade', 'Smoothie = a smoothie', 'Milk = milk',
          'Squash = squash', 'Coconut water = coconut water', 'Iced tea = iced tea', 'Milkshake = a milkshake', 'Ginger beer = ginger beer']),
      ] }));

    S.push(story({ id: 'capetownbus', group: G5, title: 'The Open-top Bus Tour',
      intro: n => `${Cap(WORDS[n])} children rode around Cape Town on an open-top tour bus, hopping off and on to explore.`,
      anchor: count({ id: 'stops', name: 'Stops', noun: 'number of stops', start: 3, step: 1, fmt: v => v + ' stops', who: 'counted {} stops', neg: "didn't count {} stops",
        less: 'counted fewer stops than', more: 'counted more stops than', by: d => `counted ${WORDS[d]} more stop${s_(d)} than` }),
      lists: [
        list('cbseat', 'Seat', 'seat', 'sat {}', "didn't sit {}", ['Front row = in the front row', 'Back row = in the back row', 'Downstairs = downstairs', 'Stairs = by the stairs', 'Middle = in the middle',
          'Driver = by the driver', 'Left = on the left', 'Right = on the right', 'Guide = next to the guide', 'Speaker = by a speaker']),
        list('cbsaw', 'Saw', 'thing they saw', 'saw {}', "didn't see {}", ['Mountain = the mountain', 'Harbour = the harbour', 'Beach = a beach', 'Stadium = a stadium', 'Lighthouse = a lighthouse',
          'Painted houses = painted houses', 'Seal = a seal', 'Market = a market', 'Big wheel = a big wheel', 'Garden = a garden']),
        list('cbwore', 'Wore', 'thing they wore', 'wore {}', "didn't wear {}", ['Cap = a cap', 'Sunglasses = sunglasses', 'Sun hat = a sun hat', 'Hoodie = a hoodie', 'Raincoat = a raincoat',
          'Scarf = a scarf', 'Headphones = headphones', 'Jacket = a jacket', 'Fleece = a fleece', 'T-shirt = a T-shirt']),
      ] }));

    S.push(story({ id: 'littleplanes', group: G5, title: 'The Little Planes', personName: 'Plane', entity: 'plane', entities: 'planes', copula: 'is', ownNames: true,
      names: ['Bluebird', 'Cloud Skipper', 'Dragonfly', 'Firefly', 'Lucky Swift', 'Marula Moth', 'Sky Hornbill', 'Tickbird', 'Weaver Wing', 'Zebra Zip'],
      intro: n => `${Cap(WORDS[n])} little planes hop between the safari camps of Botswana, carrying people and supplies.`,
      anchor: count({ id: 'seats', name: 'Seats', noun: 'number of seats', start: 4, step: 2, fmt: v => v + ' seats', who: 'seats {} passengers', neg: "doesn't seat {} passengers",
        less: 'seats fewer passengers than', more: 'seats more passengers than', by: d => `seats ${d} more passengers than`, subj: 'the plane that seats {} passengers' }),
      lists: [
        list('lppaint', 'Painted', 'paintwork', 'is painted {}', "isn't painted {}", ['Red and white = red and white', 'Yellow = yellow', 'Blue = blue', 'Silver = silver', 'Green = green',
          'Orange = orange', 'Striped = in stripes', 'White = white', 'Black and gold = black and gold', 'Purple = purple'], 'the plane painted {}'),
        list('lplands', 'Lands on', 'where it lands', 'lands on {}', "doesn't land on {}", ['Grass strip = a grass strip', 'Dirt strip = a dirt strip', 'Lake = a lake', 'Beach = a beach', 'Salt pan = a salt pan',
          'Sandbank = a sandbank', 'Field = a field', 'Island = an island', 'Riverbank = a riverbank', 'Road = a quiet road'], 'the plane that lands on {}'),
        list('lpcarries', 'Carries', 'what it carries', 'carries {}', "doesn't carry {}", ['Visitors = visitors', 'Post = post', 'Food = food', 'Doctor = a doctor', 'Vet = a vet',
          'Spare parts = spare parts', 'Newspapers = newspapers', 'Chef = a chef', 'Medicine = medicine', 'Guide = a guide'], 'the plane that carries {}'),
      ] }));

    S.push(story({ id: 'safaritrains', group: G5, title: 'The Safari Trains', personName: 'Train', entity: 'train', entities: 'trains', copula: 'is', ownNames: true,
      names: ['Acacia Express', 'Baobab Belle', 'Cheetah Flyer', 'Desert Dawn', 'Eland Express', 'Golden Plains', 'Jacaranda Queen', 'Kudu Comet', 'Sunbird Express', 'Thornbush Rambler'],
      intro: n => `${Cap(WORDS[n])} grand old trains carry holidaymakers slowly across southern Africa, with plenty of time to gaze out of the windows.`,
      anchor: count({ id: 'carriages', name: 'Carriages', noun: 'number of carriages', start: 6, step: 2, fmt: v => v + ' carriages', who: 'pulls {} carriages', neg: "doesn't pull {} carriages",
        less: 'has fewer carriages than', more: 'has more carriages than', by: d => `has ${d} more carriages than`, subj: 'the train that pulls {} carriages' }),
      lists: [
        list('sthas', 'Has', 'what it has on board', 'has {}', "doesn't have {}", ['Dining car = a dining car', 'Viewing deck = a viewing deck', 'Library = a library', 'Lounge = a lounge', 'Piano = a piano',
          'Games room = a games room', 'Cinema = a cinema', 'Balcony = an open balcony', 'Gift shop = a gift shop', 'Bunk beds = bunk beds'], 'the train with {}'),
        list('stpaint', 'Painted', 'paintwork', 'is painted {}', "isn't painted {}", ['Green = green', 'Cream = cream', 'Blue = blue', 'Maroon = maroon', 'Gold = gold',
          'Red = red', 'Brown = brown', 'Black = black', 'Grey = grey', 'Yellow = yellow'], 'the train painted {}'),
        list('stto', 'Travels to', 'where it travels to', 'travels to {}', "doesn't travel to {}", ['Waterfall = a waterfall', 'Game reserve = a game reserve', 'Coast town = a coast town', 'City = a city', 'Desert = a desert',
          'Mountain pass = a mountain pass', 'Lake = a lake', 'Harbour = a harbour', 'Farm = a farm', 'Canyon = a canyon'], 'the train that travels to {}'),
      ] }));

    S.push(story({ id: 'bushpilots', group: G5, title: 'The Bush Pilots', personName: 'Pilot', entity: 'pilot', entities: 'pilots',
      intro: n => `${Cap(WORDS[n])} bush pilots spent the day flying small planes between safari camps in Botswana.`,
      anchor: count({ id: 'flights', name: 'Flights', noun: 'number of flights', start: 3, step: 1, fmt: v => v + ' flights', who: 'flew {} flights', neg: "didn't fly {} flights",
        less: 'flew fewer flights than', more: 'flew more flights than', by: d => `flew ${WORDS[d]} more flight${s_(d)} than` }),
      lists: [
        list('bpplane', 'Plane', 'plane', 'piloted {} plane', "didn't pilot {} plane", ['Red = a red', 'Yellow = a yellow', 'Blue = a blue', 'White = a white', 'Green = a green',
          'Silver = a silver', 'Orange = an orange', 'Striped = a striped', 'Little = a little', 'Old = an old'], 'the pilot with {} plane'),
        list('bpcarried', 'Carried', 'passenger or load', 'carried {}', "didn't carry {}", ['Visitors = visitors', 'Post = post', 'Medicine = medicine', 'Guide = a guide', 'Chef = a chef',
          'Scientist = a scientist', 'Bread = fresh bread', 'Vet = a vet', 'Photographer = a photographer', 'Cake = a birthday cake'], 'the pilot who carried {}'),
        list('bplanded', 'Landed on', 'where they landed', 'landed on {}', "didn't land on {}", ['Grass strip = a grass strip', 'Dirt strip = a dirt strip', 'Lake = a lake', 'Beach = a beach', 'Salt pan = a salt pan',
          'Island = an island', 'Field = a field', 'Road = a quiet road', 'Sandbank = a sandbank', 'Riverbank = a riverbank'], 'the pilot who landed on {}'),
      ] }));

    S.push(story({ id: 'minibusdrivers', group: G5, title: 'The Minibus Drivers', personName: 'Driver', entity: 'driver', entities: 'drivers',
      intro: n => `${Cap(WORDS[n])} drivers spent the day carrying passengers around Nairobi in brightly painted minibuses.`,
      anchor: count({ id: 'trips', name: 'Trips', noun: 'number of trips', start: 6, step: 2, fmt: v => v + ' trips', who: 'made {} trips', neg: "didn't make {} trips",
        less: 'made fewer trips than', more: 'made more trips than', by: d => `made ${d} more trips than` }),
      lists: [
        list('mbpaint', 'Painted with', 'what the minibus was painted with', 'drove a minibus painted with {}', "didn't drive a minibus painted with {}", ['Stars = stars', 'Stripes = stripes', 'Flowers = flowers', 'Rainbow = a rainbow', 'Lightning = lightning',
          'Dots = dots', 'Hearts = hearts', 'Lion = a lion', 'Football = a football', 'Waves = waves'], 'the driver whose minibus was painted with {}'),
        list('mbplayed', 'Played', 'what they played', 'played {}', "didn't play {}", ['Jazz = jazz', 'Reggae = reggae', 'Pop songs = pop songs', 'Old songs = old songs', 'News = the news',
          'Quiz show = a quiz show', 'Commentary = football commentary', 'Audiobook = an audiobook', 'Weather = the weather', 'Love songs = love songs']),
        list('mbpicked', 'Passenger', 'special passenger', 'picked up {}', "didn't pick up {}", ['Students = students', 'Shoppers = shoppers', 'Workers = workers', 'Family = a family', 'Nurse = a nurse',
          'Chef = a chef', 'Band = a band', 'Teacher = a teacher', 'Grandma = a grandma', 'Football team = a football team']),
      ] }));

    S.push(story({ id: 'trainstewards', group: G5, title: 'The Train Stewards', personName: 'Steward', entity: 'steward', entities: 'stewards',
      intro: n => `${Cap(WORDS[n])} stewards worked on the train from Nairobi to Mombasa, looking after the passengers.`,
      anchor: count({ id: 'meals', name: 'Meals', noun: 'number of meals', start: 10, step: 5, fmt: v => v + ' meals', who: 'served {} meals', neg: "didn't serve {} meals",
        less: 'served fewer meals than', more: 'served more meals than', by: d => `served ${d} more meals than` }),
      lists: [
        list('tsdish', 'Dish', 'dish', 'carried {}', "didn't carry {}", ['Curry = curry', 'Stew = stew', 'Rice = rice', 'Salad = salad', 'Fish = fish',
          'Soup = soup', 'Sandwiches = sandwiches', 'Chapatis = chapatis', 'Pancakes = pancakes', 'Omelettes = omelettes'], 'the steward who carried {}'),
        list('tsuniform', 'Uniform', 'uniform', 'wore {} uniform', "didn't wear {} uniform", ['Blue = a blue', 'Green = a green', 'Red = a red', 'White = a white', 'Black = a black',
          'Grey = a grey', 'Purple = a purple', 'Striped = a striped', 'Smart = a smart', 'New = a new'], 'the steward in {} uniform'),
        list('tscarriage', 'Carriage', 'carriage', 'worked in {}', "didn't work in {}", ['First class = first class', 'Second class = second class', 'Dining car = the dining car', 'Sleeper = the sleeper', 'Front = the front carriage',
          'Back = the back carriage', 'Luggage van = the luggage van', 'Lounge = the lounge', 'Kitchen = the kitchen', 'Observation = the observation car'], 'the steward who worked in {}'),
      ] }));

    return S;
  }
  // Case-number codes for these stories. FIXED FOREVER once published, like the ones in themes.js and packs 2 to 9: never change or reuse one.
  const CODES = { safarijeep: 'JE', giraffecentre: 'GS', elephantorphans: 'EO', spicefarm: 'IZ', foothillswalk: 'FG', wateringholes: 'WG', safarilodges: 'LS', safariguides: 'UG', teapickers: 'TE', seaweedfarmers: 'EW',
    victoriafalls: 'VK', mokororide: 'KW', treetopwalk: 'TV', sealboat: 'EA', capesurf: 'UL', zambiafalls: 'WB', meerkats: 'KZ', rooibos: 'OI', wildlifevets: 'VE', fruitpackers: 'ZF',
    canopywalk: 'AY', chocolateclass: 'HJ', pinklake: 'IN', gambiaboat: 'GM', mangopicking: 'NG', paintedboats: 'FZ', lagoons: 'LQ', cocoafarmers: 'KA', fruitmarket: 'UM', tailors: 'TA',
    lemurpark: 'LI', baobabavenue: 'AV', colouredsands: 'DS', tortoisegarden: 'TJ', chameleonwalk: 'HE', baobabtrees: 'BZ', seychellesisles: 'LL', vanillagrowers: 'VL', modelships: 'XM', lemurresearchers: 'LR',
    coasttrain: 'OT', zanzibarferry: 'ZO', bushplaneflight: 'UH', bikesafari: 'IB', capetownbus: 'OE', littleplanes: 'JB', safaritrains: 'YR', bushpilots: 'UV', minibusdrivers: 'NM', trainstewards: 'TN' };
  const api = { build, CODES };
  if (typeof module !== 'undefined' && module.exports) module.exports = api; else { root.LPPack10 = api; if (root.LPThemes && root.LPThemes.addPack) root.LPThemes.addPack(build(root.LPThemes.NAMES), CODES); }
}
LPPack10Factory(typeof self !== 'undefined' ? self : this);
