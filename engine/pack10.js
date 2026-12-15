/* Children's pack 10 (begun 14 Dec 2026): Sub-Saharan Africa - Kenya and Tanzania, Southern Africa, West Africa,
 * Indian Ocean islands, on the move.
 * Same shape as engine/pack9.js.  Outlines (signed off): project doc claude/children-pack-10-outlines.md.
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
 * Improved 15 Dec 2026 (claude/childrens-stories-checkup.md): weak lists replaced, a few orderings changed. List ids, titles and codes are unchanged,
 * so an old case number opens the same answer pattern in new words.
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
        list('sjjeep', 'Photographed', 'thing an animal was doing', 'photographed animals {}', 'didn\'t photograph animals {}', ['Yawning', 'Scratching', 'Sneezing', 'Rolling over', 'Snoring',
          'Dancing', 'Burping', 'Showing off', 'Hiding', 'Tongues out = sticking out tongues']),
        list('sjalso', 'Also saw', 'other animal', 'watched {}', "didn't watch {}", ['Giraffe = a giraffe', 'Zebra = a zebra', 'Sleeping lion = a sleeping lion', 'Hippo = a hippo', 'Warthog = a warthog',
          'Ostrich = an ostrich', 'Wildebeest = a wildebeest', 'Cheetah cubs = cheetah cubs', 'Baboon = a baboon', 'Hornbill = a hornbill']),
        list('sjsnack', 'Dropped', 'thing dropped', 'dropped {} on a big bump', 'didn\'t drop {} on a big bump', ['Map = a map', 'Sun hat = a sun hat', 'Flask = a flask', 'Comic = a comic', 'Camera = a camera',
          'Banana = a banana', 'Teddy = a teddy', 'Water bottle = a water bottle', 'Toffee = a toffee', 'Whistle = a whistle']),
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
        list('gcbought', 'Tongues feel like', 'what tongues feel like', 'said giraffe tongues feel like {}', 'didn\'t say giraffe tongues feel like {}', ['Wet sandpaper', 'Warm socks', 'Hairbrushes', 'Slugs', 'Old rope',
          'Damp carpet', 'Wet towels', 'Doormats', 'Soggy biscuits', 'Paintbrushes']),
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
        list('eohome', 'Squirted on', 'place that got wet', 'was squirted on {}', 'wasn\'t squirted on {}', ['Nose = a nose', 'Ear = an ear', 'Knee = a knee', 'Left shoe = a left shoe', 'Elbow = an elbow',
          'Chin = a chin', 'Big toe = a big toe', 'Hat = a hat', 'Sleeve = a sleeve', 'Sandwich = a sandwich']),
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
        list('fwstick', 'Used sticks as', 'use for a walking stick', 'used walking sticks as {}', 'didn\'t use walking sticks as {}', ['Swords', 'Fishing rods', 'Microphones', 'Flagpoles', 'Guitars',
          'Oars', 'Magic wands', 'Golf clubs', 'Drumsticks', 'Hobby horses']),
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
        list('whwater', 'Answers to', 'boss', 'answers to {}', 'doesn\'t answer to {}', ['Bossy hippo = a bossy hippo', 'Grumpy stork = a grumpy stork', 'Proud ostrich = a proud ostrich', 'Old tortoise = an old tortoise', 'Noisy goose = a noisy goose',
          'Stubborn donkey = a stubborn donkey', 'Nosy mongoose = a nosy mongoose', 'Sleepy lion = a sleepy lion', 'Tiny frog = a tiny frog', 'Fussy flamingo = a fussy flamingo'], 'the watering hole that answers to {}'),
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
        list('sgjeep', 'Taught to', 'lesson', 'taught visitors to {}', 'didn\'t teach visitors to {}', ['Whisper', 'Stand like trees', 'Count stripes', 'Hold their hats', 'Sniff the wind',
          'Walk in a line', 'Hoot like owls', 'Crouch low', 'Read footprints', 'Sit very still']),
        list('sglunch', 'Puncture beside', 'place of the puncture', 'mended punctures beside {}', 'didn\'t mend punctures beside {}', ['Termite mound = a termite mound', 'Thorn bush = a thorn bush', 'Muddy pool = a muddy pool', 'Nosy ostrich = a nosy ostrich', 'Baobab = a baobab',
          'School bus = a school bus', 'Road sign = a road sign', 'Dry river = a dry river', 'Snoring warthog = a snoring warthog', 'Fig tree = a fig tree']),
      ] }));

    S.push(story({ id: 'teapickers', group: G1, title: 'The Tea Pickers', personName: 'Picker', entity: 'picker', entities: 'pickers',
      intro: n => `${Cap(WORDS[n])} tea pickers worked along the bright green rows of a tea farm in the hills of Kenya.`,
      anchor: count({ id: 'baskets', name: 'Baskets', noun: 'number of baskets', start: 3, step: 1, fmt: v => v + ' baskets', who: 'filled {} baskets', neg: "didn't fill {} baskets",
        less: 'filled fewer baskets than', more: 'filled more baskets than', by: d => `filled ${WORDS[d]} more basket${s_(d)} than` }),
      lists: [
        list('tpbasket', 'Chatted about', 'chat', 'chatted about {}', 'didn\'t chat about {}', ['Lazy goats', 'Rain', 'Football', 'Noisy neighbours', 'Lunch',
          'Sore feet', 'Grandchildren', 'Burnt cakes', 'New hats', 'Holidays']),
        list('tpwore', 'Found', 'surprise in the leaves', 'found {} among the leaves', 'didn\'t find {} among the leaves', ['Frog = a frog', 'Kitten = a kitten', 'Lost glove = a lost glove', 'Chameleon = a chameleon', 'Egg = an egg',
          'Toy car = a toy car', 'Bird\'s nest = a bird\'s nest', 'Hair ribbon = a hair ribbon', 'Teaspoon = a teaspoon', 'Old letter = an old letter']),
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
        list('vfcoat', 'Squeezed out', 'thing that got soaked', 'squeezed water out of {}', 'didn\'t squeeze water out of {}', ['Sock = a sock', 'Hat = a hat', 'Sleeve = a sleeve', 'Ponytail = a ponytail', 'Map = a map',
          'Hanky = a hanky', 'Scarf = a scarf', 'Sandwich = a sandwich', 'Teddy = a teddy', 'Guidebook = a guidebook']),
        list('vfsaw', 'Saw', 'thing they saw', 'saw {}', "didn't see {}", ['Baboon = a baboon', 'Swallow = a swallow', 'Rafting boat = a rafting boat', 'Bridge = the big bridge', 'Bushbuck = a bushbuck',
          'Vervet = a vervet monkey', 'Butterfly = a butterfly', 'Kingfisher = a kingfisher', 'Fish eagle = a fish eagle', 'Mist = a cloud of mist']),
        list('vfsnack', 'Sounded like', 'sound of the falls', 'said falling water sounded like {}', 'didn\'t say falling water sounded like {}', ['Roaring lions', 'Giant bath = a giant bath', 'Thunder', 'Hundred drums = a hundred drums', 'Passing train = a passing train',
          'Football crowd = a football crowd', 'Washing machine = a washing machine', 'Jet plane = a jet plane', 'Clapping hands', 'Heavy rain']),
      ] }));

    S.push(story({ id: 'mokororide', group: G2, title: 'The Mokoro Ride',
      intro: n => `${Cap(WORDS[n])} children glided through the reedy channels of the Okavango Delta in Botswana in a mokoro, a narrow canoe pushed along with a long pole.`,
      anchor: count({ id: 'frogs', name: 'Frogs', noun: 'number of frogs', start: 3, step: 1, fmt: v => v + ' frogs', who: 'spotted {} frogs', neg: "didn't spot {} frogs",
        less: 'spotted fewer frogs than', more: 'spotted more frogs than', by: d => `spotted ${WORDS[d]} more frog${s_(d)} than` }),
      lists: [
        list('mralso', 'Also saw', 'other sight', 'noticed {}', "didn't notice {}", ['Kingfisher = a kingfisher', 'Elephant = a swimming elephant', 'Jacana = a jacana', 'Water lily = a water lily', 'Fish eagle = a fish eagle',
          'Heron = a heron', 'Antelope = an antelope', 'Dragonfly = a dragonfly', 'Bee-eater = a bee-eater', 'Otter = an otter']),
        list('mrhat', 'Frogs landed on', 'frog landing place', 'had frogs land on {}', 'didn\'t have frogs land on {}', ['Knee = a knee', 'Paddle = a paddle', 'Lunch box = a lunch box', 'Guide\'s head = a guide\'s head', 'Nose = a nose',
          'Backpack = a backpack', 'Shoe = a shoe', 'Shoulder = a shoulder', 'Camera = a camera', 'Map = a map']),
        list('mrsnack', 'Stuck in', 'sticky place', 'got stuck in {}', 'didn\'t get stuck in {}', ['Thick mud', 'Tall reeds', 'Weeds', 'Lily patch = a lily patch', 'Narrow gap = a narrow gap',
          'Tangled grass', 'Shallow water', 'Sandy bend = a sandy bend', 'Long roots', 'Drifting leaves']),
      ] }));

    S.push(story({ id: 'treetopwalk', group: G2, title: 'The Treetop Walkway',
      intro: n => `${Cap(WORDS[n])} children followed a curving wooden walkway through the treetops of a botanic garden in Cape Town, South Africa, below Table Mountain.`,
      anchor: count({ id: 'sunbirds', name: 'Sunbirds', noun: 'number of sunbirds', start: 2, step: 1, fmt: v => v + ' sunbirds', who: 'counted {} sunbirds', neg: "didn't count {} sunbirds",
        less: 'counted fewer sunbirds than', more: 'counted more sunbirds than', by: d => `counted ${WORDS[d]} more sunbird${s_(d)} than` }),
      lists: [
        list('twflower', 'Favourite flower', 'favourite flower', 'liked {} best', "didn't like {} best", ['Protea = a protea', 'Daisy = a daisy', 'Lily = a lily', 'Freesia = a freesia', 'Pincushion = a pincushion flower',
          'Geranium = a geranium', 'Orchid = an orchid', 'Heather = a heather', 'Aloe = an aloe', 'Red-hot poker = a red-hot poker']),
        list('twpicnic', 'Crossed', 'way of crossing', 'crossed {}', 'didn\'t cross {}', ['On tiptoe', 'Backwards', 'Holding hands', 'Humming', 'Sideways',
          'Hopping', 'Very slowly', 'Counting steps', 'Singing', 'In a line']),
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
        list('sbsat', 'Seals smelled of', 'smell', 'said seals smelled of {}', 'didn\'t say seals smelled of {}', ['Old fish', 'Muddy boots', 'Seaweed soup', 'Mouldy cheese', 'Drains',
          'Rotten eggs', 'Damp towels', 'Sardines', 'Wet wool', 'Cabbage']),
        list('sbwarm', 'Warmed up', 'thing that warmed them up', 'warmed up with {}', "didn't warm up with {}", ['Hot chocolate = hot chocolate', 'Soup = soup', 'Blanket = a blanket', 'Fleece = a fleece', 'Tea = tea',
          'Hot water bottle = a hot water bottle', 'Woolly hat = a woolly hat', 'Gloves = gloves', 'Towel = a towel', 'Scarf = a scarf']),
      ] }));

    S.push(story({ id: 'capesurf', group: G2, title: 'The Cape Town Surf School',
      intro: n => `${Cap(WORDS[n])} children had a surf lesson on a wide sandy beach near Cape Town, with a row of bright beach huts behind them.`,
      anchor: count({ id: 'waves', name: 'Waves', noun: 'number of waves', start: 2, step: 1, fmt: v => v + ' waves', who: 'caught {} waves', neg: "didn't catch {} waves",
        less: 'caught fewer waves than', more: 'caught more waves than', by: d => `caught ${WORDS[d]} more wave${s_(d)} than` }),
      lists: [
        list('slboard', 'Yelled', 'yell', 'yelled {} on a wave', 'didn\'t yell {} on a wave', ['Look at me = "look at me"', 'Help = "help"', 'Woo hoo = "woo hoo"', 'Where\'s the sand = "where\'s the sand"', 'Which way = "which way"',
          'I\'m flying = "I\'m flying"', 'Out of my way = "out of my way"', 'Again = "again"', 'Is this right = "is this right"', 'So cold = "so cold"']),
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
        list('fpwore', 'Chased', 'runaway thing', 'chased {} along a conveyor belt', 'didn\'t chase {} along a conveyor belt', ['Hairnet = a hairnet', 'Clipboard = a clipboard', 'Sandwich = a sandwich', 'Lost glove = a lost glove', 'Teddy = a teddy',
          'Pencil = a pencil', 'Runaway melon = a runaway melon', 'Lunch box = a lunch box', 'Radio = a radio', 'Apron = an apron']),
        list('fpsent', 'Fruit shaped like', 'funny-shaped fruit', 'admired fruit shaped like {}', 'didn\'t admire fruit shaped like {}', ['Nose = a nose', 'Duck = a duck', 'Heart = a heart', 'Boxing glove = a boxing glove', 'Teapot = a teapot',
          'Snail = a snail', 'Rabbit = a rabbit', 'Boot = a boot', 'Moon = a moon', 'Moustache = a moustache']),
      ] }));
    // ---------- West Africa (21-30) ----------
    const G3 = 'West Africa';

    S.push(story({ id: 'canopywalk', group: G3, title: 'The Canopy Walkway',
      intro: n => `${Cap(WORDS[n])} children crossed a chain of rope bridges high in the treetops of a rainforest in Ghana.`,
      anchor: count({ id: 'bridges', name: 'Height', noun: 'height', start: 10, step: 5, fmt: v => v + ' m', who: 'climbed {} metres up', neg: "didn't climb {} metres up", less: 'stayed lower down than', more: 'climbed higher than',
        by: d => `climbed ${d} metres higher than` }),
      lists: [
        list('cwsaw', 'Saw', 'thing they saw', 'saw {}', "didn't see {}", ['Hornbill = a hornbill', 'Butterfly = a butterfly', 'Monkey = a monkey', 'Giant snail = a giant snail', 'Squirrel = a squirrel',
          'Parrot = a parrot', 'Lizard = a lizard', 'Termite nest = a termite nest', 'Woodpecker = a woodpecker', 'Giant tree = a giant tree']),
        list('cwhat', 'Stayed brave by', 'way to stay brave', 'stayed brave by {}', 'didn\'t stay brave by {}', ['Humming', 'Counting planks', 'Holding hands', 'Looking up', 'Telling jokes',
          'Deep breaths = taking deep breaths', 'Hugging a teddy', 'Whistling', 'Thinking of cake', 'Talking to birds']),
        list('cwsnack', 'Heard below', 'sound from below', 'heard {} far below', 'didn\'t hear {} far below', ['Snuffling pig = a snuffling pig', 'Barking dog = a barking dog', 'Trickling stream = a trickling stream', 'Snapping twig = a snapping twig', 'Croaking frog = a croaking frog',
          'Buzzing bee = a buzzing bee', 'Ranger\'s whistle = a ranger\'s whistle', 'Loud echo = a loud echo', 'Falling nut = a falling nut', 'Big sneeze = a big sneeze']),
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
        list('plwore', 'Floated while', 'thing done while floating', 'floated while {}', 'didn\'t float while {}', ['Reading a comic', 'Humming', 'Wiggling toes', 'Napping', 'Waving',
          'Singing', 'Eating toast', 'Juggling shells', 'Counting clouds', 'Telling riddles']),
        list('plsnack', 'Thought of', 'what the lake looked like', 'thought of {}', 'didn\'t think of {}', ['Milkshake', 'Bubblegum', 'Flamingos', 'Melted ice cream', 'Strawberry jam',
          'Candyfloss', 'Piglets', 'Bath bubbles', 'Ballet shoes', 'Raspberry jelly']),
      ] }));

    S.push(story({ id: 'gambiaboat', group: G3, title: 'The River Boat Trip',
      intro: n => `${Cap(WORDS[n])} children chugged up the wide River Gambia in a wooden boat, watching the riverbanks slide by.`,
      anchor: count({ id: 'kingfishers', name: 'Kingfishers', noun: 'number of kingfishers', start: 2, step: 1, fmt: v => v + ' kingfishers', who: 'spotted {} kingfishers', neg: "didn't spot {} kingfishers",
        less: 'spotted fewer kingfishers than', more: 'spotted more kingfishers than', by: d => `spotted ${WORDS[d]} more kingfisher${s_(d)} than` }),
      lists: [
        list('gbalso', 'Also saw', 'other sight', 'watched {}', "didn't watch {}", ['Monkey = a monkey', 'Hippo = a hippo', 'Pelican = a pelican', 'Otter = an otter', 'Heron = a heron',
          'Fish eagle = a fish eagle', 'Fisherman = a fisherman', 'Dolphin = a dolphin', 'Baboon = a baboon', 'Turtle = a turtle']),
        list('gbsat', 'Steered round', 'thing in the way', 'steered round {}', 'didn\'t steer round {}', ['Sandbank = a sandbank', 'Floating log = a floating log', 'Fishing net = a fishing net', 'Sleepy goose = a sleepy goose', 'Reed bed = a reed bed',
          'Little island = a little island', 'Old canoe = an old canoe', 'Muddy bank = a muddy bank', 'Lily patch = a lily patch', 'Paddling goat = a paddling goat']),
        list('gbdrank', 'Told boatmen', 'thing they told', 'told boatmen {}', 'didn\'t tell boatmen {}', ['Joke = a joke', 'Secret = a secret', 'Riddle = a riddle', 'Ghost story = a ghost story', 'Fib = a fib',
          'Long story = a long story', 'Strange dream = a strange dream', 'Funny poem = a funny poem', 'Football score = a football score', 'Tongue twister = a tongue twister']),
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
        list('fmstall', 'Got laughs by', 'way to make people laugh', 'made people laugh by {}', 'didn\'t make people laugh by {}', ['Juggling', 'Singing prices', 'Balancing fruit', 'Pulling faces', 'Telling fibs',
          'Dancing', 'Wearing a basket', 'Making puns', 'Talking to fruit', 'Doing impressions']),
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
        list('tlmachine', 'Stitched in', 'thing stitched in by mistake', 'stitched {} into a pocket by mistake', 'didn\'t stitch {} into a pocket by mistake', ['Bus ticket = a bus ticket', 'Tape measure = a tape measure', 'Sweet wrapper = a sweet wrapper', 'Teaspoon = a teaspoon', 'Sock = a sock',
          'Shopping list = a shopping list', 'Thimble = a thimble', 'Pencil = a pencil', 'Feather = a feather', 'Newspaper = a newspaper']),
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
        list('lpsnack', 'Told lemurs about', 'lemur chat', 'told lemurs about {}', 'didn\'t tell lemurs about {}', ['Climbing', 'Bananas', 'Homework', 'Rain', 'Jumping',
          'Stripy tails', 'Breakfast', 'Bedtime', 'Football', 'Grandmas']),
      ] }));

    S.push(story({ id: 'baobabavenue', group: G4, title: 'The Baobab Avenue',
      intro: n => `${Cap(WORDS[n])} children went to see an avenue of giant baobab trees in Madagascar as the sun went down.`,
      anchor: count({ id: 'baobabs', name: 'Baobabs', noun: 'number of baobabs', start: 6, step: 2, fmt: v => v + ' baobabs', who: 'counted {} baobabs', neg: "didn't count {} baobabs",
        less: 'counted fewer baobabs than', more: 'counted more baobabs than', by: d => `counted ${d} more baobabs than` }),
      lists: [
        list('basaw', 'Saw', 'thing they saw', 'saw {}', "didn't see {}", ['Ox cart = an ox cart', 'Cyclist = a cyclist', 'Rice field = a rice field', 'Sunset = the sunset', 'Goat = a goat',
          'Kite = a kite', 'Lizard = a lizard', 'Heron = a heron', 'Pond = a pond', 'Moon = the moon']),
        list('bawore', 'Hugged trees with', 'hugging helper', 'hugged trees with {}', 'didn\'t hug trees with {}', ['Guide = a guide', 'Big sister = a big sister', 'Stranger = a stranger', 'Grandpa = a grandpa', 'Whole family = a whole family',
          'Farmer = a farmer', 'Friend = a friend', 'Twin brother = a twin brother', 'Photographer = a photographer', 'Teacher = a teacher']),
        list('basnack', 'Looked like', 'what baobabs looked like', 'said baobabs looked like {}', 'didn\'t say baobabs looked like {}', ['Upside-down trees', 'Carrots', 'Giant bottles', 'Elephant legs', 'Old wizards',
          'Chimneys', 'Rolling pins', 'Fat candles', 'Umbrellas', 'Sleepy giants']),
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
        list('csbought', 'Sand in', 'container for leftover sand', 'poured leftover sand into {}', 'didn\'t pour leftover sand into {}', ['Perfume bottle = a perfume bottle', 'Teapot = a teapot', 'Salt shaker = a salt shaker', 'Light bulb = a light bulb', 'Vase = a vase',
          'Old boot = an old boot', 'Egg cup = an egg cup', 'Sock = a sock', 'Lunch box = a lunch box', 'Pencil case = a pencil case']),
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
        list('chwore', 'Copied them by', 'way to copy a chameleon', 'copied chameleons by {}', 'didn\'t copy chameleons by {}', ['Rolling eyes', 'Walking slowly', 'Tongue out = sticking out a tongue', 'Hiding in a bush', 'Wearing green',
          'Gripping a twig', 'Curling up', 'Standing still', 'Swaying', 'Blinking slowly']),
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
        list('ctseat', 'Nodded off on', 'napping place', 'nodded off on {}', 'didn\'t nod off on {}', ['Uncle\'s shoulder = an uncle\'s shoulder', 'Rucksack = a rucksack', 'Suitcase = a suitcase', 'Pile of coats = a pile of coats', 'Table = a table',
          'Sister\'s lap = a sister\'s lap', 'Newspaper = a newspaper', 'Pillow = a pillow', 'Stranger\'s hat = a stranger\'s hat', 'Lunch box = a lunch box']),
        list('ctalso', 'Also saw', 'other sight', 'watched {}', "didn't watch {}", ['Giraffe = a giraffe', 'Ostrich = an ostrich', 'Baobab = a baobab', 'Goats = a herd of goats', 'Elephant = an elephant',
          'Gazelle = a gazelle', 'Hill = a hill', 'Village = a village', 'River = a river', 'Kite = a kite']),
        list('ctsnack', 'Played', 'game', 'played {}', 'didn\'t play {}', ['I spy = I spy', 'Snap', 'Twenty questions', 'Charades', 'Dominoes',
          'Thumb wars', 'Chess', 'Word chains', 'Animal bingo', 'Draughts']),
      ] }));

    S.push(story({ id: 'zanzibarferry', group: G5, title: 'The Zanzibar Ferry',
      intro: n => `${Cap(WORDS[n])} children crossed the sea from Dar es Salaam to the island of Zanzibar on a fast ferry.`,
      anchor: count({ id: 'dolphins', name: 'Dolphins', noun: 'number of dolphins', start: 2, step: 1, fmt: v => v + ' dolphins', who: 'counted {} dolphins', neg: "didn't count {} dolphins",
        less: 'counted fewer dolphins than', more: 'counted more dolphins than', by: d => `counted ${WORDS[d]} more dolphin${s_(d)} than` }),
      lists: [
        list('zfsat', 'Called by', 'way to call dolphins', 'called dolphins by {}', 'didn\'t call dolphins by {}', ['Whistling', 'Clapping', 'Singing', 'Squeaking', 'Splashing',
          'Tapping', 'Waving', 'Clicking', 'Humming', 'Laughing']),
        list('zfsaw', 'Saw', 'thing they saw', 'saw {}', "didn't see {}", ['Dhow = a dhow', 'Lighthouse = a lighthouse', 'Fishing boat = a fishing boat', 'Sandbank = a sandbank', 'Flying fish = a flying fish',
          'Container ship = a container ship', 'Gull = a gull', 'Little island = a little island', 'Yacht = a yacht', 'Rainbow = a rainbow']),
        list('zfsnack', 'Sea spray in', 'place that got wet', 'got sea spray in {}', 'didn\'t get sea spray in {}', ['Ear = an ear', 'Sandwich = a sandwich', 'Sleeve = a sleeve', 'Shoe = a shoe', 'Pocket = a pocket',
          'Flask = a flask', 'Lunch box = a lunch box', 'Rucksack = a rucksack', 'Cup of tea = a cup of tea', 'Hood = a hood']),
      ] }));

    S.push(story({ id: 'bushplaneflight', group: G5, title: 'The Bush Plane Flight',
      intro: n => `${Cap(WORDS[n])} children flew between safari camps in Botswana in a tiny plane that lands on grass and dirt strips.`,
      anchor: count({ id: 'landings', name: 'Landings', noun: 'number of landings', start: 2, step: 1, fmt: v => v + ' landings', who: 'made {} landings', neg: "didn't make {} landings",
        less: 'made fewer landings than', more: 'made more landings than', by: d => `made ${WORDS[d]} more landing${s_(d)} than` }),
      lists: [
        list('bpseat', 'Sat beside', 'neighbour on the plane', 'sat beside {}', 'didn\'t sit beside {}', ['Crate of hens = a crate of hens', 'Vet = a vet', 'Spare wheel = a spare wheel', 'Sleepy dog = a sleepy dog', 'Sack of post = a sack of post',
          'Birthday cake = a birthday cake', 'Chef = a chef', 'Guitar = a guitar', 'Pot plant = a pot plant', 'Box of eggs = a box of eggs']),
        list('bpbelow', 'Saw below', 'sight below', 'looked down on {}', "didn't look down on {}", ['Elephants = elephants', 'River = a river', 'Lake = a lake', 'Zebras = zebras', 'Giraffes = giraffes',
          'Buffalo = a herd of buffalo', 'Hippos = hippos', 'Salt pan = a salt pan', 'Island = an island', 'Camp = a safari camp']),
        list('bppacked', 'Landing felt like', 'what landing felt like', 'said landing felt like {}', 'didn\'t say landing felt like {}', ['Bus on cobbles = a bus on cobbles', 'Skimming stone = a skimming stone', 'Big sneeze = a big sneeze', 'Bouncy castle = a bouncy castle', 'Trampoline = a trampoline',
          'Roller coaster = a roller coaster', 'Belly flop = a belly flop', 'Pogo stick = a pogo stick', 'Bumpy slide = a bumpy slide', 'Giant hiccup = a giant hiccup']),
      ] }));

    S.push(story({ id: 'bikesafari', group: G5, title: 'The Bike Safari',
      intro: n => `${Cap(WORDS[n])} children went cycling along dusty tracks through a wildlife park in Kenya, riding right past grazing animals.`,
      anchor: count({ id: 'kilometres', name: 'Kilometres', noun: 'distance', start: 3, step: 1, fmt: v => v + ' km', who: 'cycled {} kilometres', neg: "didn't cycle {} kilometres",
        less: 'cycled less far than', more: 'cycled further than', by: d => `cycled ${WORDS[d]} more kilometre${s_(d)} than` }),
      lists: [
        list('bsbike', 'Wobbled into', 'soft landing', 'wobbled into {}', 'didn\'t wobble into {}', ['Haystack = a haystack', 'Bush = a bush', 'Puddle = a puddle', 'Termite mound = a termite mound', 'Signpost = a signpost',
          'Friend = a friend', 'Ditch = a ditch', 'Sandy patch = a sandy patch', 'Tree stump = a tree stump', 'Pile of dung = a pile of dung']),
        list('bspassed', 'Passed', 'thing they passed', 'passed {}', "didn't pass {}", ['Zebras = zebras', 'Giraffes = giraffes', 'Gazelles = gazelles', 'Warthogs = warthogs', 'Buffalo = buffalo',
          'Baboons = baboons', 'Ostrich = an ostrich', 'Waterfall = a waterfall', 'Gorge = a gorge', 'Hot springs = hot springs']),
        list('bsdrank', 'Fixed', 'repair', 'fixed {}', 'didn\'t fix {}', ['Flat tyre = a flat tyre', 'Loose chain = a loose chain', 'Squeaky brake = a squeaky brake', 'Wonky saddle = a wonky saddle', 'Bent pedal = a bent pedal',
          'Silent bell = a silent bell', 'Broken light = a broken light', 'Loose basket = a loose basket', 'Muddy wheel = a muddy wheel', 'Twisted handlebar = a twisted handlebar']),
      ] }));

    S.push(story({ id: 'capetownbus', group: G5, title: 'The Open-top Bus Tour',
      intro: n => `${Cap(WORDS[n])} children rode around Cape Town on an open-top tour bus, hopping off and on to explore.`,
      anchor: count({ id: 'stops', name: 'Stops', noun: 'number of stops', start: 3, step: 1, fmt: v => v + ' stops', who: 'counted {} stops', neg: "didn't count {} stops",
        less: 'counted fewer stops than', more: 'counted more stops than', by: d => `counted ${WORDS[d]} more stop${s_(d)} than` }),
      lists: [
        list('cbseat', 'Knocked off', 'thing knocked off', 'had {} knocked off by a branch', 'didn\'t have {} knocked off by a branch', ['Hat = a hat', 'Ice cream = an ice cream', 'Balloon = a balloon', 'Hood = a hood', 'Comic = a comic',
          'Hair bobble = a hair bobble', 'Sandwich = a sandwich', 'Umbrella = an umbrella', 'Paper flag = a paper flag', 'Scarf = a scarf']),
        list('cbsaw', 'Saw', 'thing they saw', 'saw {}', "didn't see {}", ['Mountain = the mountain', 'Harbour = the harbour', 'Beach = a beach', 'Stadium = a stadium', 'Lighthouse = a lighthouse',
          'Painted houses = painted houses', 'Seal = a seal', 'Market = a market', 'Big wheel = a big wheel', 'Garden = a garden']),
        list('cbwore', 'Guide mixed up', 'muddle', 'heard guides mix up {}', 'didn\'t hear guides mix up {}', ['Left and right', 'Two mountains', 'Lunch and dinner', 'Two buses', 'Up and down',
          'Cats and hats', 'Two streets', 'Yes and no', 'Days = Monday and Friday', 'Names = everybody\'s names']),
      ] }));

    S.push(story({ id: 'littleplanes', group: G5, title: 'The Little Planes', personName: 'Plane', entity: 'plane', entities: 'planes', copula: 'is', ownNames: true,
      names: ['Bluebird', 'Cloud Skipper', 'Dragonfly', 'Firefly', 'Lucky Swift', 'Marula Moth', 'Sky Hornbill', 'Tickbird', 'Weaver Wing', 'Zebra Zip'],
      intro: n => `${Cap(WORDS[n])} little planes hop between the safari camps of Botswana, carrying people and supplies.`,
      anchor: count({ id: 'seats', name: 'Seats', noun: 'number of seats', start: 4, step: 2, fmt: v => v + ' seats', who: 'seats {} passengers', neg: "doesn't seat {} passengers",
        less: 'seats fewer passengers than', more: 'seats more passengers than', by: d => `seats ${d} more passengers than`, subj: 'the plane that seats {} passengers' }),
      lists: [
        list('lppaint', 'Starts with', 'engine noise', 'starts with {}', 'doesn\'t start with {}', ['Cough = a cough', 'Pop = a pop', 'Roar = a roar', 'Hiccup = a hiccup', 'Sneeze = a sneeze',
          'Rattle = a rattle', 'Bang = a bang', 'Whistle = a whistle', 'Growl = a growl', 'Burp = a burp'], 'the plane that starts with {}'),
        list('lplands', 'Lands on', 'where it lands', 'lands on {}', "doesn't land on {}", ['Grass strip = a grass strip', 'Dirt strip = a dirt strip', 'Lake = a lake', 'Beach = a beach', 'Salt pan = a salt pan',
          'Sandbank = a sandbank', 'Field = a field', 'Island = an island', 'Riverbank = a riverbank', 'Road = a quiet road'], 'the plane that lands on {}'),
        list('lpcarries', 'Carries', 'what it carries', 'carries {}', "doesn't carry {}", ['Visitors = visitors', 'Post = post', 'Food = food', 'Doctor = a doctor', 'Vet = a vet',
          'Spare parts = spare parts', 'Newspapers = newspapers', 'Chef = a chef', 'Medicine = medicine', 'Guide = a guide'], 'the plane that carries {}'),
      ] }));

    S.push(story({ id: 'safaritrains', group: G5, title: 'The Safari Trains', personName: 'Train', entity: 'train', entities: 'trains', copula: 'is', ownNames: true,
      names: ['Acacia Express', 'Baobab Belle', 'Cheetah Flyer', 'Desert Dawn', 'Eland Express', 'Golden Plains', 'Jacaranda Queen', 'Kudu Comet', 'Sunbird Express', 'Thornbush Rambler'],
      intro: n => `${Cap(WORDS[n])} grand old trains carry holidaymakers slowly across southern Africa, with plenty of time to gaze out of the windows.`,
      anchor: count({ id: 'carriages', name: 'Journey', noun: 'length of journey', start: 2, step: 1, fmt: v => v + ' nights', who: 'takes {} nights', neg: "doesn't take {} nights", less: 'takes fewer nights than', more: 'takes more nights than',
        by: d => `takes ${WORDS[d]} more night${s_(d)} than`, subj: 'the train that takes {} nights' }),
      lists: [
        list('sthas', 'Has', 'what it has on board', 'has {}', "doesn't have {}", ['Dining car = a dining car', 'Viewing deck = a viewing deck', 'Library = a library', 'Lounge = a lounge', 'Piano = a piano',
          'Games room = a games room', 'Cinema = a cinema', 'Balcony = an open balcony', 'Gift shop = a gift shop', 'Bunk beds = bunk beds'], 'the train with {}'),
        list('stpaint', 'Stops for', 'reason to stop', 'stops for {}', 'doesn\'t stop for {}', ['Elephants', 'Sleeping lions', 'Goats', 'Fallen trees', 'Sunsets',
          'Birdsong', 'Lost hats', 'Tea breaks', 'Tortoises', 'Photographs'], 'the train that stops for {}'),
        list('stto', 'Travels to', 'where it travels to', 'travels to {}', "doesn't travel to {}", ['Waterfall = a waterfall', 'Game reserve = a game reserve', 'Coast town = a coast town', 'City = a city', 'Desert = a desert',
          'Mountain pass = a mountain pass', 'Lake = a lake', 'Harbour = a harbour', 'Farm = a farm', 'Canyon = a canyon'], 'the train that travels to {}'),
      ] }));

    S.push(story({ id: 'bushpilots', group: G5, title: 'The Bush Pilots', personName: 'Pilot', entity: 'pilot', entities: 'pilots',
      intro: n => `${Cap(WORDS[n])} bush pilots spent the day flying small planes between safari camps in Botswana. One passenger's hen would keep laying eggs.`,
      anchor: count({ id: 'flights', name: 'Flights', noun: 'number of flights', start: 3, step: 1, fmt: v => v + ' flights', who: 'flew {} flights', neg: "didn't fly {} flights",
        less: 'flew fewer flights than', more: 'flew more flights than', by: d => `flew ${WORDS[d]} more flight${s_(d)} than` }),
      lists: [
        list('bpplane', 'Found eggs in', 'place for an egg', 'found eggs in {}', 'didn\'t find eggs in {}', ['Hat = a hat', 'Mail sack = a mail sack', 'Lunch box = a lunch box', 'Boot = a boot', 'Map case = a map case',
          'Helmet = a helmet', 'Toolbox = a toolbox', 'Pocket = a pocket', 'Coffee mug = a coffee mug', 'Glove = a glove']),
        list('bpcarried', 'Carried', 'passenger or load', 'carried {}', "didn't carry {}", ['Visitors = visitors', 'Post = post', 'Medicine = medicine', 'Guide = a guide', 'Chef = a chef',
          'Scientist = a scientist', 'Bread = fresh bread', 'Vet = a vet', 'Photographer = a photographer', 'Cake = a birthday cake'], 'the pilot who carried {}'),
        list('bplanded', 'Said sorry for', 'reason to say sorry', 'said sorry for {}', 'didn\'t say sorry for {}', ['Bumpy landing = a bumpy landing', 'Late start = a late start', 'Bad song = a bad song', 'Spilt drink = a spilt drink', 'Loud engine = a loud engine',
          'Long queue = a long queue', 'Sharp turn = a sharp turn', 'Squashed bag = a squashed bag', 'Wrong turn = a wrong turn', 'Terrible joke = a terrible joke']),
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
        list('tsuniform', 'Custard on', 'custard landing place', 'spilled custard on {}', 'didn\'t spill custard on {}', ['Shoe = a shoe', 'Napkin = a napkin', 'Sleepy judge = a sleepy judge', 'Window = a window', 'Tablecloth = a tablecloth',
          'Suitcase = a suitcase', 'Hat = a hat', 'Newspaper = a newspaper', 'Handbag = a handbag', 'Menu = a menu']),
        list('tscarriage', 'Balanced while', 'balancing act', 'balanced plates while {}', 'didn\'t balance plates while {}', ['Humming', 'Walking backwards', 'Telling jokes', 'Yawning', 'Dancing',
          'Whistling', 'Hopping', 'Opening doors', 'Counting', 'Bowing']),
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
