/* Children's pack 11 (begun 14 Dec 2026): South Asia - North and West India, South India, Sri Lanka and the Maldives,
 * Nepal and Bhutan, on the move.
 * Same shape as engine/pack10.js.  Outlines (signed off): project doc claude/children-pack-11-outlines.md.
 * In each group five stories have children in them (visitors, with the usual names) and five are about the place: invented
 * forts, lakes and so on, or grown-ups at work. Nothing real is measured or put in order; no clue may ever depend on knowing a fact.
 * Nothing political: settings are India (not Kashmir, Ladakh, the north-east or any border area), Sri Lanka (hill country, the centre
 * and the south coast), the Maldives, Bhutan and Nepal (mountains, lakes and wildlife only). No Indigenous, tribal or minority life;
 * no temples, monasteries, prayer flags, festivals or yoga; nothing to do with caste. No Taj Mahal. Nothing frightening: no tigers,
 * snakes or crocodiles. No elephant or camel rides, no performing animals. No brands.
 * A story about things brings its own invented names (ownNames). Those stories give every list and the ordering a subj so a clue
 * never says "the fort who".
 * An item is 'Grid name = how it reads in a clue' (left out: the grid name in lower case).
 * Wording: in one story the ordering and every list start with a different verb; no list sentence has "the", "it" or "them" before
 * the item; in an ordering sentence the number comes straight after a one-word verb. No n-tilde, no accents.
 * Improved 15 Dec 2026 (claude/childrens-stories-checkup.md): weak lists replaced, a few orderings changed. List ids, titles and codes are unchanged,
 * so an old case number opens the same answer pattern in new words.
 */
// a named function, like the engine and themes, so index.html can hand the same code to its background worker
function LPPack11Factory(root) {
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
    const story = o => Object.assign({ k: 4, italics: true, pack: 'Children 11', entity: 'child', entities: 'children', copula: 'was' }, o, { cats: [people(o.personName || 'Child', o.names, o.ownNames)].concat(o.lists) });
    const S = [];
    // ---------- North and West India (1-10) ----------
    const G1 = 'North and West India';

    S.push(story({ id: 'blockprint', group: G1, title: 'The Block Printing Workshop',
      intro: n => `${Cap(WORDS[n])} children spent a morning at a block printing workshop in Jaipur, India, pressing carved wooden stamps onto cloth.`,
      anchor: count({ id: 'patterns', name: 'Patterns', noun: 'number of patterns', start: 3, step: 1, fmt: v => v + ' patterns', who: 'printed {} patterns', neg: "didn't print {} patterns",
        less: 'printed fewer patterns than', more: 'printed more patterns than', by: d => `printed ${WORDS[d]} more pattern${s_(d)} than` }),
      lists: [
        list('bpstamp', 'Stamp', 'stamp', 'chose a stamp shaped like {}', "didn't choose a stamp shaped like {}", ['Peacock = a peacock', 'Elephant = an elephant', 'Flower = a flower', 'Leaf = a leaf', 'Camel = a camel',
          'Parrot = a parrot', 'Mango = a mango', 'Star = a star', 'Fish = a fish', 'Sun = a sun']),
        list('bpink', 'Ink', 'ink colour', 'dipped into {} ink', "didn't dip into {} ink", ['Indigo = indigo', 'Red = red', 'Green = green', 'Black = black', 'Yellow = yellow',
          'Pink = pink', 'Orange = orange', 'Purple = purple', 'Brown = brown', 'Turquoise = turquoise']),
        list('bptook', 'Took home', 'thing they took home', 'carried home {}', "didn't carry home {}", ['Cushion cover = a cushion cover', 'Tote bag = a tote bag', 'Scarf = a scarf', 'Napkin = a napkin', 'Tablecloth = a tablecloth',
          'Hanky = a hanky', 'Apron = an apron', 'Pencil case = a pencil case', 'T-shirt = a T-shirt', 'Book bag = a book bag']),
      ] }));

    S.push(story({ id: 'rickshawride', group: G1, title: 'The Rickshaw Ride',
      intro: n => `${Cap(WORDS[n])} children rode through the pink old streets of Jaipur, India, in bicycle rickshaws.`,
      anchor: count({ id: 'peacocks', name: 'Peacocks', noun: 'number of peacocks', start: 2, step: 1, fmt: v => v + ' peacocks', who: 'spotted {} peacocks', neg: "didn't spot {} peacocks",
        less: 'spotted fewer peacocks than', more: 'spotted more peacocks than', by: d => `spotted ${WORDS[d]} more peacock${s_(d)} than` }),
      lists: [
        list('rrride', 'Squeezed beside', 'neighbour in the rickshaw', 'squeezed in beside {}', 'didn\'t squeeze in beside {}', ['Sack of onions = a sack of onions', 'Goat = a goat', 'Rolled-up rug = a rolled-up rug', 'Wedding cake = a wedding cake', 'Drum kit = a drum kit',
          'Sleepy aunt = a sleepy aunt', 'Ladder = a ladder', 'Pile of books = a pile of books', 'Cello = a cello', 'Crate of hens = a crate of hens']),
        list('rralso', 'Also saw', 'other sight', 'noticed {}', "didn't notice {}", ['Camel cart = a camel cart', 'Monkey = a monkey', 'Pink gateway = a pink gateway', 'Balloon seller = a balloon seller', 'Pigeons = a flock of pigeons',
          'Juggler = a juggler', 'Fruit cart = a fruit cart', 'Puppet show = a puppet show', 'Parrot = a parrot', 'Squirrel = a squirrel']),
        list('rrsnack', 'Snack', 'snack', 'tasted {}', "didn't taste {}", ['Samosa = a samosa', 'Lassi = a lassi', 'Jalebi = a jalebi', 'Mango = a mango', 'Pakora = a pakora',
          'Ladoo = a ladoo', 'Kulfi = a kulfi', 'Banana = a banana', 'Roti = a roti', 'Popcorn = popcorn']),
      ] }));

    S.push(story({ id: 'appleorchard', group: G1, title: 'The Apple Orchard',
      intro: n => `${Cap(WORDS[n])} children spent a crisp autumn day at an apple orchard in the hills of Himachal Pradesh, India.`,
      anchor: count({ id: 'apples', name: 'Apples', noun: 'number of apples', start: 4, step: 2, fmt: v => v + ' apples', who: 'picked {} apples', neg: "didn't pick {} apples",
        less: 'picked fewer apples than', more: 'picked more apples than', by: d => `picked ${d} more apple${s_(d)} than` }),
      lists: [
        list('aobasket', 'In an apple', 'surprise in an apple', 'discovered {} in an apple', 'didn\'t discover {} in an apple', ['Polite worm = a polite worm', 'Star pattern = a star pattern', 'Tiny hole = a tiny hole', 'Ladybird = a ladybird', 'Brown spot = a brown spot',
          'Earwig = an earwig', 'Extra pip = an extra pip', 'Beetle = a beetle', 'Tooth mark = a tooth mark', 'Caterpillar = a caterpillar']),
        list('aowore', 'Shooed', 'one after the apples', 'shooed {} off the crates', 'didn\'t shoo {} off the crates', ['Monkey = a monkey', 'Pony = a pony', 'Magpie = a magpie', 'Little brother = a little brother', 'Goat = a goat',
          'Squirrel = a squirrel', 'Hen = a hen', 'Sleepy cat = a sleepy cat', 'Puppy = a puppy', 'Crow = a crow']),
        list('aomade', 'Made', 'thing they made', 'helped make {}', "didn't help make {}", ['Juice = juice', 'Jam = jam', 'Pie = a pie', 'Crumble = a crumble', 'Chutney = chutney',
          'Cake = a cake', 'Fritters = fritters', 'Sauce = sauce', 'Tart = a tart', 'Smoothie = a smoothie']),
      ] }));

    S.push(story({ id: 'snowdayhills', group: G1, title: 'The Snow Day in the Hills',
      intro: n => `${Cap(WORDS[n])} children woke up to fresh snow in the mountain town of Manali, India, and ran straight outside to play.`,
      anchor: count({ id: 'snowballs', name: 'Snowballs', noun: 'number of snowballs', start: 3, step: 1, fmt: v => v + ' snowballs', who: 'rolled {} snowballs', neg: "didn't roll {} snowballs",
        less: 'rolled fewer snowballs than', more: 'rolled more snowballs than', by: d => `rolled ${WORDS[d]} more snowball${s_(d)} than` }),
      lists: [
        list('sdbuilt', 'Built', 'thing they built', 'made {}', "didn't make {}", ['Snowman = a snowman', 'Snow fort = a snow fort', 'Snow cat = a snow cat', 'Snow slide = a snow slide', 'Igloo = an igloo',
          'Snow dog = a snow dog', 'Snow castle = a snow castle', 'Snow angel = a snow angel', 'Snow tunnel = a snow tunnel', 'Snow bench = a snow bench']),
        list('sdhat', 'Snowman nose', 'nose', 'used {} as a snowman nose', 'didn\'t use {} as a snowman nose', ['Carrot = a carrot', 'Ginger root = a ginger root', 'Chilli = a chilli', 'Teaspoon = a teaspoon', 'Pine cone = a pine cone',
          'Banana = a banana', 'Cork = a cork', 'Toothbrush = a toothbrush', 'Potato = a potato', 'Twig = a twig']),
        list('sdwarm', 'Warmed up with', 'way to warm up', 'warmed up with {}', "didn't warm up with {}", ['Hot chocolate = hot chocolate', 'Ginger tea = ginger tea', 'Soup = soup', 'Blanket = a blanket', 'Hot water bottle = a hot water bottle',
          'Toast = toast', 'Porridge = porridge', 'Campfire = a campfire', 'Warm milk = warm milk', 'Noodles = noodles']),
      ] }));

    S.push(story({ id: 'birdsanctuary', group: G1, title: 'The Bird Sanctuary',
      intro: n => `${Cap(WORDS[n])} children spent a day at a bird sanctuary near Bharatpur, India, where the wetlands are full of birds.`,
      anchor: count({ id: 'storks', name: 'Storks', noun: 'number of storks', start: 5, step: 5, fmt: v => v + ' storks', who: 'counted {} storks', neg: "didn't count {} storks",
        less: 'counted fewer storks than', more: 'counted more storks than', by: d => `counted ${d} more storks than` }),
      lists: [
        list('bsalso', 'Also saw', 'other bird', 'spotted {}', "didn't spot {}", ['Kingfisher = a kingfisher', 'Pelican = a pelican', 'Heron = a heron', 'Parakeet = a parakeet', 'Owl = an owl',
          'Egret = an egret', 'Spoonbill = a spoonbill', 'Cormorant = a cormorant', 'Hoopoe = a hoopoe', 'Bee-eater = a bee-eater']),
        list('bsrode', 'Got about by', 'way of getting about', 'travelled by {}', "didn't travel by {}", ['Bike rickshaw = bicycle rickshaw', 'Rowing boat = rowing boat', 'Bike = bike', 'Electric cart = electric cart', 'Tandem = tandem',
          'Canoe = canoe', 'Minibus = minibus', 'Scooter = scooter', 'Tricycle = tricycle', 'Buggy = buggy']),
        list('bspacked', 'On one leg until', 'reason to stop', 'stood on one leg until {}', 'didn\'t stand on one leg until {}', ['Bell rang = a bell rang', 'Frog croaked = a frog croaked', 'Nose itched = a nose itched', 'Lunch came = lunch came', 'Stork stared = a stork stared',
          'Leg ached = a leg ached', 'Bus left = a bus left', 'Rain fell = rain fell', 'Fly landed = a fly landed', 'Friend giggled = a friend giggled']),
      ] }));

    S.push(story({ id: 'desertforts', group: G1, title: 'The Desert Forts', personName: 'Fort', entity: 'fort', entities: 'forts', copula: 'is', ownNames: true,
      names: ['Amber Keep', 'Bluebell Fort', 'Copper Watch', 'Falcon Fort', 'Golden Watch', 'Hilltop Keep', 'Jasmine Keep', 'Kestrel Fort', 'Marigold Fort', 'Sunset Keep'],
      intro: n => `${Cap(WORDS[n])} old forts stand on the hills of the desert in Rajasthan, India, each with its own towers and walls.`,
      anchor: count({ id: 'towers', name: 'Towers', noun: 'number of towers', start: 2, step: 1, fmt: v => v + ' towers', who: 'has {} towers', neg: "doesn't have {} towers",
        less: 'has fewer towers than', more: 'has more towers than', by: d => `has ${WORDS[d]} more tower${s_(d)} than`, subj: 'the fort with {} towers' }),
      lists: [
        list('dfbuilt', 'Built from', 'what it is built from', 'is built from {}', "isn't built from {}", ['Yellow stone = yellow stone', 'Pink stone = pink stone', 'Red brick = red brick', 'Grey rock = grey rock', 'White marble = white marble',
          'Mud brick = mud brick', 'Flint = flint', 'Granite = granite', 'Slate = slate', 'Pebbles = pebbles'], 'the fort built from {}'),
        list('dflooks', 'Looks over', 'view', 'looks over {}', "doesn't look over {}", ['Lake = a lake', 'Town = a town', 'Sand dunes = sand dunes', 'Dry river = a dry river', 'Village = a village',
          'Valley = a valley', 'Market = a market', 'Road = a road', 'Palm grove = a palm grove', 'Farmland = farmland'], 'the fort looking over {}'),
        list('dfhome', 'Home to', 'what it houses', 'houses {}', "doesn't house {}", ['Pigeons = pigeons', 'Squirrels = squirrels', 'Museum = a museum', 'Cafe = a cafe', 'Bats = bats',
          'Peacocks = peacocks', 'Library = a library', 'Gift shop = a gift shop', 'Art school = an art school', 'Parrots = parrots'], 'the fort that houses {}'),
      ] }));

    S.push(story({ id: 'palacelakes', group: G1, title: 'The Palace Lakes', personName: 'Lake', entity: 'lake', entities: 'lakes', copula: 'is', ownNames: true,
      names: ['Breeze Water', 'Cedar Mere', 'Dove Water', 'Fern Lake', 'Heron Mere', 'Lily Water', 'Maple Lake', 'Rose Lake', 'Swan Mere', 'Willow Lake'],
      intro: n => `${Cap(WORDS[n])} lakes lie around an old palace city in Rajasthan, India, each one different from the rest.`,
      anchor: count({ id: 'length', name: 'Length', noun: 'length', start: 2, step: 1, fmt: v => v + ' km', say: v => v + ' kilometres', who: 'stretches {}', neg: "doesn't stretch {}",
        less: 'is shorter than', more: 'is longer than', by: d => `stretches ${WORDS[d]} kilometre${s_(d)} further than`, subj: 'the lake that stretches {}' }),
      lists: [
        list('plhas', 'Has', 'feature', 'boasts {}', "doesn't boast {}", ['Island = an island', 'Jetty = a jetty', 'Garden = a garden', 'Boathouse = a boathouse', 'Fountain = a fountain',
          'Bridge = a bridge', 'Beach = a little beach', 'Bandstand = a bandstand', 'Pavilion = a pavilion', 'Stepping stones = stepping stones'], 'the lake with {}'),
        list('plwater', 'Water', 'colour of the water', 'shimmers {}', "doesn't shimmer {}", ['Blue = blue', 'Green = green', 'Silver = silver', 'Grey = grey', 'Gold = gold',
          'Turquoise = turquoise', 'Pink = pink', 'Purple = purple', 'Bronze = bronze', 'Amber = amber'], 'the lake that shimmers {}'),
        list('plvisit', 'Visitors', 'visitors', 'welcomes {}', "doesn't welcome {}", ['Ducks = ducks', 'Rowing boats = rowing boats', 'Swimmers = swimmers', 'Painters = painters', 'Kayakers = kayakers',
          'Picnickers = picnickers', 'Geese = geese', 'Anglers = anglers', 'Pedalos = pedalos', 'Joggers = joggers'], 'the lake that welcomes {}'),
      ] }));

    S.push(story({ id: 'chaistalls', group: G1, title: 'The Chai Stall Keepers', personName: 'Seller', entity: 'seller', entities: 'sellers',
      intro: n => `${Cap(WORDS[n])} chai sellers ran little stalls on the busy streets of Delhi, India, pouring spicy milky tea all day long.`,
      anchor: count({ id: 'cups', name: 'Cups', noun: 'number of cups', start: 20, step: 10, fmt: v => v + ' cups', who: 'poured {} cups', neg: "didn't pour {} cups",
        less: 'poured fewer cups than', more: 'poured more cups than', by: d => `poured ${d} more cups than` }),
      lists: [
        list('csserve', 'Served in', 'what the chai went in', 'served chai in {}', "didn't serve chai in {}", ['Clay cup = a clay cup', 'Glass = a glass', 'Paper cup = a paper cup', 'Steel cup = a steel cup', 'Tin mug = a tin mug',
          'Teacup = a teacup', 'Flask = a flask', 'Beaker = a beaker', 'Enamel mug = an enamel mug', 'Bowl = a bowl'], 'the seller who served chai in {}'),
        list('csadded', 'Added', 'thing stirred in', 'stirred in {}', "didn't stir in {}", ['Ginger = ginger', 'Cardamom = cardamom', 'Cinnamon = cinnamon', 'Extra milk = extra milk', 'Cloves = cloves',
          'Black pepper = black pepper', 'Honey = honey', 'Fennel = fennel', 'Nutmeg = nutmeg', 'Mint = mint']),
        list('csalso', 'Also sold', 'snack', 'sold {}', "didn't sell {}", ['Biscuits = biscuits', 'Buns = buns', 'Rusks = rusks', 'Toast = toast', 'Samosas = samosas',
          'Pakoras = pakoras', 'Bread rolls = bread rolls', 'Peanuts = peanuts', 'Crackers = crackers', 'Cake = cake']),
      ] }));

    S.push(story({ id: 'lunchboxes', group: G1, title: 'The Lunchbox Carriers', personName: 'Carrier', entity: 'carrier', entities: 'carriers',
      intro: n => `${Cap(WORDS[n])} lunchbox carriers raced across Mumbai, India, bringing home-cooked lunches to people at work.`,
      anchor: count({ id: 'deliveries', name: 'Deliveries', noun: 'number of lunches', start: 20, step: 10, fmt: v => v + ' lunches', who: 'delivered {} lunches', neg: "didn't deliver {} lunches",
        less: 'delivered fewer lunches than', more: 'delivered more lunches than', by: d => `delivered ${d} more lunches than` }),
      lists: [
        list('lcby', 'Travelled by', 'way of getting about', 'got about by {}', "didn't get about by {}", ['Bike = bike', 'Handcart = handcart', 'Train = train', 'Bus = bus', 'Ferry = ferry',
          'Scooter = scooter', 'Tricycle = tricycle', 'Rickshaw = rickshaw', 'Minibus = minibus', 'Taxi = taxi'], 'the carrier who got about by {}'),
        list('lcbox', 'Dodged', 'thing in the way', 'dodged {}', 'didn\'t dodge {}', ['Cow = a cow', 'Cricket match = a cricket match', 'Wedding parade = a wedding parade', 'Fruit cart = a fruit cart', 'Big puddle = a big puddle',
          'Sleeping dog = a sleeping dog', 'Brass band = a brass band', 'Pothole = a pothole', 'Ice cream queue = an ice cream queue', 'Runaway hen = a runaway hen']),
        list('lcto', 'Delivered to', 'workplace', 'dropped lunches at {}', "didn't drop lunches at {}", ['Office = an office', 'Bank = a bank', 'Shop = a shop', 'School = a school', 'Hospital = a hospital',
          'Library = a library', 'Fire station = a fire station', 'Post office = a post office', 'Bakery = a bakery', 'Studio = a studio']),
      ] }));

    S.push(story({ id: 'puppetmakers', group: G1, title: 'The Puppet Makers', personName: 'Maker', entity: 'maker', entities: 'makers',
      intro: n => `${Cap(WORDS[n])} puppet makers worked in a busy workshop in Rajasthan, India, carving and dressing string puppets.`,
      anchor: count({ id: 'puppets', name: 'Puppets', noun: 'number of puppets', start: 3, step: 1, fmt: v => v + ' puppets', who: 'finished {} puppets', neg: "didn't finish {} puppets",
        less: 'finished fewer puppets than', more: 'finished more puppets than', by: d => `finished ${WORDS[d]} more puppet${s_(d)} than` }),
      lists: [
        list('pmpuppet', 'Character', 'puppet', 'carved {}', "didn't carve {}", ['Horse = a horse', 'King = a king', 'Juggler = a juggler', 'Dancer = a dancer', 'Camel = a camel',
          'Queen = a queen', 'Drummer = a drummer', 'Elephant = an elephant', 'Clown = a clown', 'Acrobat = an acrobat']),
        list('pmpaint', 'Taught puppets to', 'puppet trick', 'taught puppets to {}', 'didn\'t teach puppets to {}', ['Wink', 'Bow', 'Faint', 'Moonwalk', 'Drop a hat',
          'Sneeze', 'Do the splits', 'Wave', 'Nod off', 'Scratch']),
        list('pmsold', 'Made for', 'customer', 'made puppets for {}', "didn't make puppets for {}", ['Theatre = a theatre', 'School = a school', 'Visitor = a visitor', 'Toy shop = a toy shop', 'Museum = a museum',
          'Hotel = a hotel', 'Library = a library', 'Nursery = a nursery', 'Market stall = a market stall', 'Birthday party = a birthday party']),
      ] }));

    // ---------- South India (11-20) ----------
    const G2 = 'South India';

    S.push(story({ id: 'backwaterboat', group: G2, title: 'The Backwater Houseboat',
      intro: n => `${Cap(WORDS[n])} children spent two days on a houseboat drifting along the backwaters of Kerala, India.`,
      anchor: count({ id: 'canoes', name: 'Canoes', noun: 'number of canoes', start: 3, step: 1, fmt: v => v + ' canoes', who: 'counted {} canoes', neg: "didn't count {} canoes",
        less: 'counted fewer canoes than', more: 'counted more canoes than', by: d => `counted ${WORDS[d]} more canoe${s_(d)} than` }),
      lists: [
        list('bhslept', 'Slept in', 'bed', 'slept in {}', "didn't sleep in {}", ['Bunk = a bunk', 'Hammock = a hammock', 'Cabin = a cabin', 'Sleeping bag = a sleeping bag', 'Camp bed = a camp bed',
          'Window seat = a window seat', 'Little room = a little room', 'Cosy nook = a cosy nook', 'Big bed = a big bed', 'Folding bed = a folding bed']),
        list('bhsaw', 'Saw', 'sight', 'gazed at {}', "didn't gaze at {}", ['Water lily = a water lily', 'Kingfisher = a kingfisher', 'Ducks = ducks', 'Rice field = a rice field', 'Fisher = a fisher',
          'Heron = a heron', 'Otter = an otter', 'Egret = an egret', 'Sunset = a sunset', 'Buffalo = a buffalo']),
        list('bhate', 'Ate', 'food', 'enjoyed {}', "didn't enjoy {}", ['Fish curry = a fish curry', 'Appam = an appam', 'Banana fritter = a banana fritter', 'Coconut rice = coconut rice', 'Pineapple = pineapple',
          'Dosa = a dosa', 'Pancake = a pancake', 'Vegetable stew = a vegetable stew', 'Mango = a mango', 'Custard = custard']),
      ] }));

    S.push(story({ id: 'teagarden', group: G2, title: 'The Tea Garden Visit',
      intro: n => `${Cap(WORDS[n])} children visited a tea garden high in the green hills around Munnar, India, where the bushes grow in neat rows.`,
      anchor: count({ id: 'teas', name: 'Teas', noun: 'number of teas', start: 2, step: 1, fmt: v => v + ' teas', who: 'tasted {} teas', neg: "didn't taste {} teas",
        less: 'tasted fewer teas than', more: 'tasted more teas than', by: d => `tasted ${WORDS[d]} more tea${s_(d)} than` }),
      lists: [
        list('tgfav', 'Favourite', 'favourite tea', 'liked {} tea best', "didn't like {} tea best", ['Black = black', 'Green = green', 'White = white', 'Masala = masala', 'Ginger = ginger',
          'Lemon = lemon', 'Mint = mint', 'Honey = honey', 'Cardamom = cardamom', 'Iced = iced'], 'the child who liked {} tea best'),
        list('tgalso', 'Also saw', 'sight', 'spotted {}', "didn't spot {}", ['Waterfall = a waterfall', 'Mountain goat = a mountain goat', 'Butterfly = a butterfly', 'Rainbow = a rainbow', 'Squirrel = a giant squirrel',
          'Eagle = an eagle', 'Lizard = a lizard', 'Monkey = a monkey', 'Cloud = a low cloud', 'Orchid = an orchid']),
        list('tgtook', 'Tea tasted of', 'what the tea tasted of', 'said tea tasted of {}', 'didn\'t say tea tasted of {}', ['Wet leaves', 'Flowers', 'Toast', 'Rainwater', 'Old books',
          'Grass', 'Bonfires', 'Perfume', 'Biscuits', 'Pencils']),
      ] }));

    S.push(story({ id: 'goabeach', group: G2, title: 'The Goa Beach Day',
      intro: n => `${Cap(WORDS[n])} children spent a sunny day on a long sandy beach in Goa, India.`,
      anchor: count({ id: 'shells', name: 'Shells', noun: 'number of shells', start: 3, step: 1, fmt: v => v + ' shells', who: 'found {} shells', neg: "didn't find {} shells",
        less: 'found fewer shells than', more: 'found more shells than', by: d => `found ${WORDS[d]} more shell${s_(d)} than` }),
      lists: [
        list('gbdid', 'Did', 'activity', 'had fun {}', "didn't have fun {}", ['Paddling = paddling', 'Flying a kite = flying a kite', 'Digging = digging a hole', 'Reading = reading a comic', 'Swimming = swimming',
          'Bodyboarding = bodyboarding', 'Frisbee = throwing a frisbee', 'Kayaking = kayaking', 'Rock pooling = rock pooling', 'Volleyball = playing volleyball']),
        list('gbtowel', 'Buried', 'thing buried', 'buried {} in the sand', 'didn\'t bury {} in the sand', ['Grandpa = a grandpa', 'Left foot = a left foot', 'Beach ball = a beach ball', 'Flip-flop = a flip-flop', 'Toy dinosaur = a toy dinosaur',
          'Spoon = a spoon', 'Secret note = a secret note', 'Teddy = a teddy', 'Bucket = a bucket', 'Big sister = a big sister']),
        list('gbsnack', 'Ran from', 'thing they ran from', 'ran away from {}', 'didn\'t run away from {}', ['Huge wave = a huge wave', 'Crab = a crab', 'Beach dog = a beach dog', 'Wasp = a wasp', 'Cheeky crow = a cheeky crow',
          'Wet brother = a wet brother', 'Pile of seaweed = a pile of seaweed', 'Water pistol = a water pistol', 'Noisy gull = a noisy gull', 'Cold splash = a cold splash']),
      ] }));

    S.push(story({ id: 'coconutfarm', group: G2, title: 'The Coconut Farm',
      intro: n => `${Cap(WORDS[n])} children spent a morning on a coconut farm in Kerala, India, among rows of tall palm trees.`,
      anchor: count({ id: 'coconuts', name: 'Coconuts', noun: 'number of coconuts', start: 2, step: 1, fmt: v => v + ' coconuts', who: 'cracked {} coconuts', neg: "didn't crack {} coconuts",
        less: 'cracked fewer coconuts than', more: 'cracked more coconuts than', by: d => `cracked ${WORDS[d]} more coconut${s_(d)} than` }),
      lists: [
        list('cftried', 'Tried', 'treat', 'tasted {}', "didn't taste {}", ['Coconut water = coconut water', 'Coconut sweets = coconut sweets', 'Coconut chutney = coconut chutney', 'Coconut ice = coconut ice', 'Coconut milk = coconut milk',
          'Coconut cake = coconut cake', 'Coconut curry = coconut curry', 'Coconut cookies = coconut cookies', 'Toasted coconut = toasted coconut', 'Coconut jelly = coconut jelly']),
        list('cfwatched', 'Watched', 'worker', 'watched {}', "didn't watch {}", ['Climber = a climber', 'Basket weaver = a basket weaver', 'Rope maker = a rope maker', 'Cook = a cook', 'Planter = a planter',
          'Gardener = a gardener', 'Oil presser = an oil presser', 'Carver = a shell carver', 'Painter = a painter', 'Brush maker = a brush maker']),
        list('cfwore', 'Bashed with', 'coconut basher', 'bashed coconuts with {}', 'didn\'t bash coconuts with {}', ['Rock = a rock', 'Spoon = a spoon', 'Shoe = a shoe', 'Garden fork = a garden fork', 'Frying pan = a frying pan',
          'Rolling pin = a rolling pin', 'Umbrella = an umbrella', 'Cricket bat = a cricket bat', 'Big book = a big book', 'Drumstick = a drumstick']),
      ] }));

    S.push(story({ id: 'dosaclass', group: G2, title: 'The Dosa Class',
      intro: n => `${Cap(WORDS[n])} children went to a cookery class in Bengaluru, India, to learn how to make dosas, thin crispy pancakes.`,
      anchor: count({ id: 'dosas', name: 'Dosas', noun: 'number of dosas', start: 2, step: 1, fmt: v => v + ' dosas', who: 'flipped {} dosas', neg: "didn't flip {} dosas",
        less: 'flipped fewer dosas than', more: 'flipped more dosas than', by: d => `flipped ${WORDS[d]} more dosa${s_(d)} than` }),
      lists: [
        list('dcfill', 'Filling', 'filling', 'chose {} filling', "didn't choose {} filling", ['Potato = a potato', 'Cheese = a cheese', 'Onion = an onion', 'Egg = an egg', 'Paneer = a paneer',
          'Spinach = a spinach', 'Mushroom = a mushroom', 'Carrot = a carrot', 'Tomato = a tomato', 'Sweetcorn = a sweetcorn']),
        list('dcdip', 'Dip', 'dip', 'dunked a dosa in {}', "didn't dunk a dosa in {}", ['Coconut chutney = coconut chutney', 'Tomato chutney = tomato chutney', 'Mint chutney = mint chutney', 'Lentil soup = lentil soup', 'Yoghurt = yoghurt',
          'Honey = honey', 'Peanut sauce = peanut sauce', 'Lime pickle = lime pickle', 'Ketchup = ketchup', 'Butter = butter']),
        list('dcapron', 'Shaped like', 'dosa shape', 'served dosas shaped like {}', 'didn\'t serve dosas shaped like {}', ['Elephant\'s ear = an elephant\'s ear', 'Sock = a sock', 'Moon = a moon', 'Map = a map', 'Boot = a boot',
          'Hat = a hat', 'Leaf = a leaf', 'Fish = a fish', 'Cloud = a cloud', 'Guitar = a guitar']),
      ] }));

    S.push(story({ id: 'backwaters', group: G2, title: 'The Backwaters', personName: 'Waterway', entity: 'waterway', entities: 'waterways', copula: 'is', ownNames: true,
      names: ['Bamboo Reach', 'Cassia Cut', 'Dragonfly Run', 'Egret Cut', 'Frangipani Reach', 'Jackfruit Run', 'Kingfisher Cut', 'Mango Reach', 'Pepper Run', 'Tamarind Cut'],
      intro: n => `${Cap(WORDS[n])} quiet waterways wind through the backwaters of Kerala, India, between lagoons, villages and palm trees.`,
      anchor: count({ id: 'length', name: 'Length', noun: 'length', start: 2, step: 1, fmt: v => v + ' km', say: v => v + ' kilometres', who: 'winds {}', neg: "doesn't wind {}",
        less: 'is shorter than', more: 'is longer than', by: d => `winds ${WORDS[d]} kilometre${s_(d)} further than`, subj: 'the waterway that winds {}' }),
      lists: [
        list('bwlined', 'Lined with', 'what lines it', 'is lined with {}', "isn't lined with {}", ['Coconut palms = coconut palms', 'Rice fields = rice fields', 'Gardens = gardens', 'Houses = houses', 'Banana trees = banana trees',
          'Mangroves = mangroves', 'Little shops = little shops', 'Reeds = reeds', 'Fishing nets = fishing nets', 'Flower beds = flower beds'], 'the waterway lined with {}'),
        list('bwbusy', 'Busy with', 'what it is busy with', 'bustles with {}', "doesn't bustle with {}", ['Houseboats = houseboats', 'Canoes = canoes', 'Ducks = ducks', 'Ferries = ferries', 'Swimmers = swimmers',
          'Rowing boats = rowing boats', 'Fishers = fishers', 'Market boats = market boats', 'Paddlers = paddlers', 'Geese = geese'], 'the waterway bustling with {}'),
        list('bwwater', 'Floating', 'floating place', 'boasts {}', 'doesn\'t boast {}', ['Floating bank = a floating bank', 'School = a floating school', 'Post office = a floating post office', 'Flower stall = a floating flower stall', 'Cafe = a floating cafe',
          'Library = a floating library', 'Barber = a floating barber', 'Bakery = a floating bakery', 'Clinic = a floating clinic', 'Stage = a floating stage'], 'the waterway that boasts {}'),
      ] }));

    S.push(story({ id: 'coffeeestates', group: G2, title: 'The Coffee Estates', personName: 'Estate', entity: 'estate', entities: 'estates', copula: 'is', ownNames: true,
      names: ['Amber Slope', 'Briar Hill', 'Cloudberry Hill', 'Dewdrop Ridge', 'Emerald Slope', 'Fernbank', 'Hazel Ridge', 'Misty Ridge', 'Raven Hill', 'Sunny Slope'],
      intro: n => `${Cap(WORDS[n])} coffee estates cover the misty green hills of Coorg in Karnataka, India, where the beans are dried in big open yards.`,
      anchor: count({ id: 'yards', name: 'Drying yards', noun: 'number of drying yards', start: 2, step: 1, fmt: v => v + ' yards', who: 'has {} drying yards', neg: "doesn't have {} drying yards",
        less: 'has fewer drying yards than', more: 'has more drying yards than', by: d => `has ${WORDS[d]} more drying yard${s_(d)} than`, subj: 'the estate with {} drying yards' }),
      lists: [
        list('cegrows', 'Also grows', 'other crop', 'grows {}', "doesn't grow {}", ['Pepper = pepper', 'Oranges = oranges', 'Bananas = bananas', 'Cardamom = cardamom', 'Vanilla = vanilla',
          'Avocados = avocados', 'Lemons = lemons', 'Ginger = ginger', 'Tea = tea', 'Cocoa = cocoa'], 'the estate that grows {}'),
        list('ceshade', 'Shaded by', 'shade trees', 'sits under {}', "doesn't sit under {}", ['Silver oaks = silver oaks', 'Jackfruit trees = jackfruit trees', 'Fig trees = fig trees', 'Palms = palms', 'Rosewood trees = rosewood trees',
          'Teak trees = teak trees', 'Cedars = cedars', 'Tamarind trees = tamarind trees', 'Mango trees = mango trees', 'Rubber trees = rubber trees'], 'the estate under {}'),
        list('cevisit', 'Visited by', 'visitors', 'attracts {}', "doesn't attract {}", ['Hornbills = hornbills', 'Squirrels = squirrels', 'Monkeys = monkeys', 'Butterflies = butterflies', 'Parakeets = parakeets',
          'Bees = bees', 'Peacocks = peacocks', 'Woodpeckers = woodpeckers', 'Deer = deer', 'Birdwatchers = birdwatchers'], 'the estate that attracts {}'),
      ] }));

    S.push(story({ id: 'netfishers', group: G2, title: 'The Net Fishers', personName: 'Fisher', entity: 'fisher', entities: 'fishers',
      intro: n => `${Cap(WORDS[n])} fishers worked the giant wooden lift nets on the shore at Kochi, India, lowering them into the water and hauling them up again.`,
      anchor: count({ id: 'lifts', name: 'Lifts', noun: 'number of lifts', start: 10, step: 5, fmt: v => v + ' lifts', who: 'lifted {} nets', neg: "didn't lift {} nets",
        less: 'lifted fewer nets than', more: 'lifted more nets than', by: d => `lifted ${d} more nets than` }),
      lists: [
        list('nfcaught', 'Caught', 'catch', 'landed {}', "didn't land {}", ['Sardines = sardines', 'Prawns = prawns', 'Crabs = crabs', 'Mackerel = mackerel', 'Squid = squid',
          'Anchovies = anchovies', 'Mullet = mullet', 'Pomfret = pomfret', 'Catfish = catfish', 'Cuttlefish = cuttlefish'], 'the fisher who landed {}'),
        list('nfnet', 'Hauled up', 'thing hauled up', 'hauled up {} by mistake', 'didn\'t haul up {} by mistake', ['Boot = a boot', 'Bucket = a bucket', 'Bicycle wheel = a bicycle wheel', 'Sun hat = a sun hat', 'Teapot = a teapot',
          'Umbrella = an umbrella', 'Flip-flop = a flip-flop', 'Saucepan = a saucepan', 'Toy boat = a toy boat', 'Alarm clock = an alarm clock']),
        list('nfsold', 'Shared with', 'hungry visitor', 'shared fish with {}', 'didn\'t share fish with {}', ['Heron = a heron', 'Cat = a cat', 'Cheeky crow = a cheeky crow', 'Pelican = a pelican', 'Stray dog = a stray dog',
          'Otter = an otter', 'Gull = a gull', 'Egret = an egret', 'Hungry goat = a hungry goat', 'Grandma = a grandma']),
      ] }));

    S.push(story({ id: 'bananaleafcooks', group: G2, title: 'The Banana Leaf Cooks', personName: 'Cook', entity: 'cook', entities: 'cooks',
      intro: n => `${Cap(WORDS[n])} cooks made lunch in Kerala, India, serving each meal on a big fresh banana leaf instead of a plate.`,
      anchor: count({ id: 'lunches', name: 'Lunches', noun: 'number of lunches', start: 20, step: 10, fmt: v => v + ' lunches', who: 'served {} lunches', neg: "didn't serve {} lunches",
        less: 'served fewer lunches than', more: 'served more lunches than', by: d => `served ${d} more lunches than` }),
      lists: [
        list('blcooked', 'Cooked', 'main dish', 'cooked {}', "didn't cook {}", ['Rice = rice', 'Vegetable curry = vegetable curry', 'Lentils = lentils', 'Sambar = sambar', 'Cabbage = cabbage',
          'Okra = okra', 'Beetroot = beetroot', 'Spinach = spinach', 'Pumpkin = pumpkin', 'Chickpeas = chickpeas'], 'the cook who cooked {}'),
        list('blextra', 'Extra', 'extra', 'added {}', "didn't add {}", ['Poppadom = a poppadom', 'Pudding = a pudding', 'Yoghurt = yoghurt', 'Pickle = a pickle', 'Banana chips = banana chips',
          'Buttermilk = buttermilk', 'Chutney = chutney', 'Sweet = a sweet', 'Salad = a salad', 'Fried chilli = a fried chilli']),
        list('blkitchen', 'Blamed', 'excuse for a spill', 'blamed {} for a spill', 'didn\'t blame {} for a spill', ['Sneeze = a sneeze', 'Passing bus = a passing bus', 'Sea breeze = a sea breeze', 'Cheeky goat = a cheeky goat', 'Slippery floor = a slippery floor',
          'Wobbly table = a wobbly table', 'Ceiling fan = a ceiling fan', 'Loud noise = a loud noise', 'Runaway hen = a runaway hen', 'Sleepy waiter = a sleepy waiter']),
      ] }));

    S.push(story({ id: 'coirropes', group: G2, title: 'The Coir Rope Makers', personName: 'Maker', entity: 'maker', entities: 'makers',
      intro: n => `${Cap(WORDS[n])} rope makers worked in Kerala, India, twisting coir, the tough fibre from coconut husks, into ropes and mats.`,
      anchor: count({ id: 'ropes', name: 'Ropes', noun: 'number of ropes', start: 3, step: 1, fmt: v => v + ' ropes', who: 'twisted {} ropes', neg: "didn't twist {} ropes",
        less: 'twisted fewer ropes than', more: 'twisted more ropes than', by: d => `twisted ${WORDS[d]} more rope${s_(d)} than` }),
      lists: [
        list('crmade', 'Also made', 'thing they wove', 'wove {}', "didn't weave {}", ['Doormat = a doormat', 'Basket = a basket', 'Plant pot = a plant pot', 'Rug = a rug', 'Bag = a bag',
          'Placemat = a placemat', 'Hammock = a hammock', 'Coaster = a coaster', 'Lampshade = a lampshade', 'Hat = a hat'], 'the maker who wove {}'),
        list('crdyed', 'Dye', 'dye colour', 'dyed coir {}', "didn't dye coir {}", ['Red = red', 'Green = green', 'Blue = blue', 'Yellow = yellow', 'Black = black',
          'Orange = orange', 'Purple = purple', 'Pink = pink', 'Brown = brown', 'Gold = gold'], 'the maker who dyed coir {}'),
        list('crsent', 'Sent to', 'customer', 'shipped goods to {}', "didn't ship goods to {}", ['Garden centre = a garden centre', 'Boatyard = a boatyard', 'Shop = a shop', 'Farm = a farm', 'Market = a market',
          'Hotel = a hotel', 'School = a school', 'Zoo = a zoo', 'Harbour = a harbour', 'Gym = a gym']),
      ] }));

    // ---------- Sri Lanka and the Maldives (21-30) ----------
    const G3 = 'Sri Lanka and the Maldives';

    S.push(story({ id: 'rockfortress', group: G3, title: 'The Rock Fortress',
      intro: n => `${Cap(WORDS[n])} children climbed the long stairways up the giant rock fortress of Sigiriya in Sri Lanka, stopping on the landings to rest.`,
      anchor: count({ id: 'landings', name: 'Landings', noun: 'number of landings', start: 2, step: 1, fmt: v => v + ' landings', who: 'reached {} landings', neg: "didn't reach {} landings",
        less: 'reached fewer landings than', more: 'reached more landings than', by: d => `reached ${WORDS[d]} more landing${s_(d)} than` }),
      lists: [
        list('rfsaw', 'Saw', 'sight', 'admired {}', "didn't admire {}", ['Lion paws = giant stone lion paws', 'Lake = a lake', 'Water garden = a water garden', 'Lizard = a lizard', 'Monkey = a monkey',
          'Eagle = an eagle', 'Boulder = a giant boulder', 'Butterfly = a butterfly', 'Jungle view = a jungle view', 'Fountain = an old fountain']),
        list('rfhat', 'Begged for', 'thing begged for', 'begged for {}', 'didn\'t beg for {}', ['Lift = a lift', 'Piggyback = a piggyback', 'Ice lolly = an ice lolly', 'Cold drink = a cold drink', 'Long rest = a long rest',
          'Helicopter = a helicopter', 'Strong camel = a strong camel', 'Moving staircase = a moving staircase', 'Fan = a fan', 'Flying carpet = a flying carpet']),
        list('rfsnack', 'Raced', 'one they raced', 'raced {} up the steps', 'didn\'t race {} up the steps', ['Big brother = a big brother', 'Tour guide = a tour guide', 'Dragonfly = a dragonfly', 'Grandma = a grandma', 'Squirrel = a squirrel',
          'Puppy = a puppy', 'School class = a school class', 'Shadow = a shadow', 'Cloud = a cloud', 'Friend = a friend']),
      ] }));

    S.push(story({ id: 'wildelephants', group: G3, title: 'The Wild Elephant Park',
      intro: n => `${Cap(WORDS[n])} children rode in jeeps around a wild elephant park in Sri Lanka, where herds gather beside a big lake.`,
      anchor: count({ id: 'elephants', name: 'Elephants', noun: 'number of elephants', start: 5, step: 5, fmt: v => v + ' elephants', who: 'watched {} elephants', neg: "didn't watch {} elephants",
        less: 'watched fewer elephants than', more: 'watched more elephants than', by: d => `watched ${d} more elephants than` }),
      lists: [
        list('epdoing', 'Elephant was', 'what an elephant was doing', 'saw an elephant {}', "didn't see an elephant {}", ['Bathing = bathing', 'Eating grass = eating grass', 'Flapping ears = flapping its ears', 'Splashing = splashing', 'Rolling = rolling in mud',
          'Drinking = drinking', 'Dozing = dozing', 'Trumpeting = trumpeting', 'Spraying dust = spraying dust', 'Playing = playing with a calf']),
        list('epjeep', 'Played', 'game while waiting', 'played {} in an elephant traffic jam', 'didn\'t play {} in an elephant traffic jam', ['I spy = I spy', 'Snap', 'Charades', 'Cards', 'Thumb wars',
          'Twenty questions', 'Word chains', 'Dominoes', 'Sleeping lions', 'Guess the tune']),
        list('epalso', 'Also saw', 'other animal', 'pointed out {}', "didn't point out {}", ['Peacock = a peacock', 'Monkey = a monkey', 'Water buffalo = a water buffalo', 'Eagle = an eagle', 'Kingfisher = a kingfisher',
          'Stork = a stork', 'Mongoose = a mongoose', 'Squirrel = a squirrel', 'Pelican = a pelican', 'Heron = a heron']),
      ] }));

    S.push(story({ id: 'mantaboat', group: G3, title: 'The Manta Ray Boat',
      intro: n => `${Cap(WORDS[n])} children went out on a little boat over the clear blue sea of the Maldives, hoping to see manta rays gliding by.`,
      anchor: count({ id: 'mantas', name: 'Manta rays', noun: 'number of manta rays', start: 2, step: 1, fmt: v => v + ' manta rays', who: 'spotted {} manta rays', neg: "didn't spot {} manta rays",
        less: 'spotted fewer manta rays than', more: 'spotted more manta rays than', by: d => `spotted ${WORDS[d]} more manta ray${s_(d)} than` }),
      lists: [
        list('mbalso', 'Also saw', 'other sea creature', 'glimpsed {}', "didn't glimpse {}", ['Turtle = a turtle', 'Dolphin = a dolphin', 'Parrotfish = a parrotfish', 'Starfish = a starfish', 'Pufferfish = a pufferfish',
          'Octopus = an octopus', 'Flying fish = a flying fish', 'Angelfish = an angelfish', 'Sea cucumber = a sea cucumber', 'Hermit crab = a hermit crab']),
        list('mbsat', 'Squealed like', 'squeal', 'squealed like {}', 'didn\'t squeal like {}', ['Kettle = a kettle', 'Seagull = a seagull', 'Mouse = a mouse', 'Piglet = a piglet', 'Rusty gate = a rusty gate',
          'Whistle = a whistle', 'Parrot = a parrot', 'Violin = a violin', 'Puppy = a puppy', 'Balloon = a balloon']),
        list('mbwore', 'Compared rays to', 'what a ray looked like', 'compared rays to {}', 'didn\'t compare rays to {}', ['Flying blankets', 'Kites', 'Pancakes', 'Spaceships', 'Magic carpets',
          'Tablecloths', 'Paper planes', 'Superhero capes', 'Giant leaves', 'Bath mats']),
      ] }));

    S.push(story({ id: 'glowingbeach', group: G3, title: 'The Glowing Beach',
      intro: n => `${Cap(WORDS[n])} children walked along a beach in the Maldives one warm night, where tiny sea creatures make the waves sparkle and glow.`,
      anchor: count({ id: 'circles', name: 'Circles', noun: 'number of circles', start: 2, step: 1, fmt: v => v + ' circles', who: 'drew {} glowing circles', neg: "didn't draw {} glowing circles",
        less: 'drew fewer circles than', more: 'drew more circles than', by: d => `drew ${WORDS[d]} more circle${s_(d)} than` }),
      lists: [
        list('glsea', 'Wrote', 'message in the sand', 'wrote {} in glowing sand', 'didn\'t write {} in glowing sand', ['Hello = "hello"', 'Follow me = "follow me"', 'Good night = "good night"', 'I was here = "i was here"', 'Wow = "wow"',
          'Turn left = "turn left"', 'Top secret = "top secret"', 'Best night ever = "best night ever"', 'Hello Moon = "hello Moon"', 'Boo = "boo"']),
        list('glbrought', 'Brought', 'thing they brought', 'brought {}', "didn't bring {}", ['Torch = a torch', 'Bucket = a bucket', 'Blanket = a blanket', 'Camera = a camera', 'Jumper = a jumper',
          'Flask = a flask', 'Notebook = a notebook', 'Towel = a towel', 'Spade = a spade', 'Teddy = a teddy']),
        list('gldrank', 'Glowed like', 'what the waves looked like', 'said waves glowed like {}', 'didn\'t say waves glowed like {}', ['Fairy lights', 'Spilt stars', 'City at night = a city at night', 'Blue fire', 'Cats\' eyes',
          'Magic dust', 'Sparklers', 'Fireflies', 'Disco ball = a disco ball', 'Wizard\'s potion = a wizard\'s potion']),
      ] }));

    S.push(story({ id: 'batikworkshop', group: G3, title: 'The Batik Workshop',
      intro: n => `${Cap(WORDS[n])} children went to a batik workshop in Sri Lanka, drawing on cloth with hot wax and then dipping it in bright dyes.`,
      anchor: count({ id: 'cloths', name: 'Cloths', noun: 'number of cloths', start: 2, step: 1, fmt: v => v + ' cloths', who: 'dyed {} cloths', neg: "didn't dye {} cloths",
        less: 'dyed fewer cloths than', more: 'dyed more cloths than', by: d => `dyed ${WORDS[d]} more cloth${s_(d)} than` }),
      lists: [
        list('bkpattern', 'Pattern', 'pattern', 'drew {} in wax', "didn't draw {} in wax", ['Fish = a fish', 'Leaf = a leaf', 'Sun = a sun', 'Butterfly = a butterfly', 'Elephant = an elephant',
          'Peacock = a peacock', 'Flower = a flower', 'Wave = a wave', 'Turtle = a turtle', 'Bird = a bird']),
        list('bkdye', 'Dye', 'dye colour', 'used {} dye', "didn't use {} dye", ['Turquoise = turquoise', 'Purple = purple', 'Orange = orange', 'Yellow = yellow', 'Red = red',
          'Blue = blue', 'Green = green', 'Pink = pink', 'Brown = brown', 'Indigo = indigo'], 'the child who used {} dye'),
        list('bkmade', 'Made', 'thing they made', 'finished {}', "didn't finish {}", ['Bandana = a bandana', 'Wall hanging = a wall hanging', 'Cushion = a cushion', 'Tablecloth = a tablecloth', 'Bag = a bag',
          'Scarf = a scarf', 'Placemat = a placemat', 'Bookmark = a bookmark', 'Apron = an apron', 'Hanky = a hanky']),
      ] }));

    S.push(story({ id: 'maldivesatolls', group: G3, title: 'The Maldives Atolls', personName: 'Atoll', entity: 'atoll', entities: 'atolls', copula: 'is', ownNames: true,
      names: ['Azure Ring', 'Breeze Atoll', 'Driftwood Atoll', 'Emerald Ring', 'Glimmer Atoll', 'Moonlit Ring', 'Pearl Atoll', 'Sunray Atoll', 'Tidewater Ring', 'Velvet Atoll'],
      intro: n => `${Cap(WORDS[n])} atolls, rings of little islands around shallow lagoons, lie scattered across the sea in the Maldives.`,
      anchor: count({ id: 'islands', name: 'Islands', noun: 'number of islands', start: 4, step: 2, fmt: v => v + ' islands', who: 'has {} islands', neg: "doesn't have {} islands",
        less: 'has fewer islands than', more: 'has more islands than', by: d => `has ${d} more islands than`, subj: 'the atoll with {} islands' }),
      lists: [
        list('maknown', 'Known for', 'what it is known for', 'is famous for {}', "isn't famous for {}", ['Turtles = turtles', 'Sandbanks = sandbanks', 'Seabirds = seabirds', 'Coral = coral', 'Manta rays = manta rays',
          'Dolphins = dolphins', 'Whale sharks = whale sharks', 'Palm groves = palm groves', 'Shells = shells', 'Clear water = clear water'], 'the atoll famous for {}'),
        list('mareach', 'Reached by', 'way of getting there', 'welcomes visitors by {}', "doesn't welcome visitors by {}", ['Speedboat = speedboat', 'Seaplane = seaplane', 'Ferry = ferry', 'Dhoni = dhoni boat', 'Yacht = yacht',
          'Kayak = kayak', 'Water taxi = water taxi', 'Catamaran = catamaran', 'Sailing boat = sailing boat', 'Rowing boat = rowing boat'], 'the atoll reached by {}'),
        list('mahas', 'Has', 'feature', 'boasts {}', "doesn't boast {}", ['Dive school = a dive school', 'Cafe = a cafe', 'Pier = a pier', 'Lagoon = a lagoon', 'Lighthouse = a lighthouse',
          'Library = a library', 'Football pitch = a football pitch', 'Little school = a little school', 'Market = a market', 'Clinic = a clinic'], 'the atoll with {}'),
      ] }));

    S.push(story({ id: 'overwatervillas', group: G3, title: 'The Overwater Villas', personName: 'Villa', entity: 'villa', entities: 'villas', copula: 'is', ownNames: true,
      names: ['Anchor Deck', 'Blue Lagoon House', 'Conch Villa', 'Dolphin Deck', 'Frangipani House', 'Gull Villa', 'Hibiscus Deck', 'Lantern House', 'Mermaid Villa', 'Sunbeam Deck'],
      intro: n => `${Cap(WORDS[n])} wooden villas stand on stilts over a lagoon in the Maldives, each with its own steps down into the sea.`,
      anchor: count({ id: 'steps', name: 'Steps', noun: 'number of steps', start: 3, step: 1, fmt: v => v + ' steps', who: 'has {} steps down to the sea', neg: "doesn't have {} steps down to the sea",
        less: 'has fewer steps than', more: 'has more steps than', by: d => `has ${WORDS[d]} more step${s_(d)} than`, subj: 'the villa with {} steps down to the sea' }),
      lists: [
        list('ovhas', 'Has', 'feature', 'boasts {}', "doesn't boast {}", ['Glass floor = a glass floor', 'Hammock = a hammock', 'Slide = a slide', 'Plunge pool = a plunge pool', 'Telescope = a telescope',
          'Sun deck = a sun deck', 'Swing = a swing', 'Outdoor shower = an outdoor shower', 'Bathtub = a bathtub', 'Day bed = a day bed'], 'the villa with {}'),
        list('ovroof', 'Roof', 'roof', 'sits under {} roof', "doesn't sit under {} roof", ['Thatched = a thatched', 'Wooden = a wooden', 'Tin = a tin', 'Palm-leaf = a palm-leaf', 'Grass = a grass',
          'Pointed = a pointed', 'Curved = a curved', 'Flat = a flat', 'Blue = a blue', 'Shingle = a shingle'], 'the villa under {} roof'),
        list('ovseen', 'Seen below', 'what it looks down on', 'looks down on {}', "doesn't look down on {}", ['Fish = little fish', 'Ray = a ray', 'Crab = a crab', 'Turtle = a turtle', 'Starfish = a starfish',
          'Coral = coral', 'Octopus = an octopus', 'Seagrass = seagrass', 'Shrimps = shrimps', 'Sea urchin = a sea urchin'], 'the villa looking down on {}'),
      ] }));

    S.push(story({ id: 'stiltfishers', group: G3, title: 'The Stilt Fishers', personName: 'Fisher', entity: 'fisher', entities: 'fishers',
      intro: n => `${Cap(WORDS[n])} fishers sat on poles in the shallow sea off the south coast of Sri Lanka, fishing with long rods.`,
      anchor: count({ id: 'fish', name: 'Fish', noun: 'number of fish', start: 3, step: 1, fmt: v => v + ' fish', who: 'caught {} fish', neg: "didn't catch {} fish",
        less: 'caught fewer fish than', more: 'caught more fish than', by: d => `caught ${WORDS[d]} more fish than` }),
      lists: [
        list('sfpole', 'Shared with', 'pole partner', 'shared perches with {}', 'didn\'t share perches with {}', ['Crab = a crab', 'Kingfisher = a kingfisher', 'Umbrella = an umbrella', 'Lunch tin = a lunch tin', 'Radio = a radio',
          'Sleepy gull = a sleepy gull', 'Lizard = a lizard', 'Small cousin = a small cousin', 'Dragonfly = a dragonfly', 'Pelican = a pelican']),
        list('sfwore', 'Tempted fish with', 'bait', 'tempted fish with {}', 'didn\'t tempt fish with {}', ['Bread crust = a bread crust', 'Lump of cheese = a lump of cheese', 'Wriggly worm = a wriggly worm', 'Prawn = a prawn', 'Silver spoon = a silver spoon',
          'Jelly sweet = a jelly sweet', 'Shiny button = a shiny button', 'Funny face = a funny face', 'Feather = a feather', 'Slice of mango = a slice of mango']),
        list('sfsold', 'Sold to', 'customer', 'sold fish to {}', "didn't sell fish to {}", ['Market = a market', 'Cafe = a cafe', 'Neighbour = a neighbour', 'Hotel = a hotel', 'Cook = a cook',
          'Fishmonger = a fishmonger', 'Restaurant = a restaurant', 'Food stall = a food stall', 'Guest house = a guest house', 'Village shop = a village shop']),
      ] }));

    S.push(story({ id: 'teatasters', group: G3, title: 'The Tea Tasters', personName: 'Taster', entity: 'taster', entities: 'tasters',
      intro: n => `${Cap(WORDS[n])} tea tasters worked in a tea factory high in the hills of Sri Lanka, slurping, sniffing and choosing the best teas.`,
      anchor: count({ id: 'teas', name: 'Teas', noun: 'number of teas', start: 10, step: 5, fmt: v => v + ' teas', who: 'sampled {} teas', neg: "didn't sample {} teas",
        less: 'sampled fewer teas than', more: 'sampled more teas than', by: d => `sampled ${d} more teas than` }),
      lists: [
        list('ttfrom', 'Slurped from', 'what they slurped from', 'slurped tea from {}', "didn't slurp tea from {}", ['Spoon = a spoon', 'Cup = a cup', 'Bowl = a bowl', 'Saucer = a saucer', 'Mug = a mug',
          'Glass = a glass', 'Ladle = a ladle', 'Beaker = a beaker', 'Jug = a jug', 'Tin cup = a tin cup'], 'the taster who slurped tea from {}'),
        list('ttsmell', 'Smelled of', 'smell', 'found a tea that smelled of {}', "didn't find a tea that smelled of {}", ['Flowers = flowers', 'Honey = honey', 'Smoke = smoke', 'Toast = toast', 'Lemon = lemon',
          'Malt = malt', 'Caramel = caramel', 'Nuts = nuts', 'Peaches = peaches', 'Grass = grass']),
        list('ttfor', 'Chose for', 'customer', 'chose tea for {}', "didn't choose tea for {}", ['Shop = a shop', 'Cafe = a cafe', 'Hotel = a hotel', 'Bakery = a bakery', 'Tea room = a tea room',
          'Market = a market', 'Supermarket = a supermarket', 'Hospital = a hospital', 'School = a school', 'Office = an office']),
      ] }));

    S.push(story({ id: 'coralgardeners', group: G3, title: 'The Coral Gardeners', personName: 'Gardener', entity: 'gardener', entities: 'gardeners',
      intro: n => `${Cap(WORDS[n])} reef gardeners worked underwater in the Maldives, planting baby corals to help the reef grow back.`,
      anchor: count({ id: 'corals', name: 'Corals', noun: 'number of corals', start: 10, step: 5, fmt: v => v + ' corals', who: 'planted {} corals', neg: "didn't plant {} corals",
        less: 'planted fewer corals than', more: 'planted more corals than', by: d => `planted ${d} more corals than` }),
      lists: [
        list('cgon', 'Fixed to', 'what the corals were fixed to', 'fixed corals to {}', "didn't fix corals to {}", ['Frame = a metal frame', 'Rope = a rope', 'Rock = a rock', 'Table = an underwater table', 'Net = a net',
          'Rack = a rack', 'Dome = a dome', 'Ladder = a ladder', 'Pipe = a pipe', 'Block = a concrete block'], 'the gardener who fixed corals to {}'),
        list('cgcoral', 'Coral', 'kind of coral', 'grew {} coral', "didn't grow {} coral", ['Branching = branching', 'Round = round', 'Plate = plate', 'Fan = fan', 'Brain = brain',
          'Pink = pink', 'Purple = purple', 'Yellow = yellow', 'Blue = blue', 'Lettuce = lettuce'], 'the gardener who grew {} coral'),
        list('cghelp', 'Helped by', 'helper', 'worked with {}', "didn't work with {}", ['Diver = a diver', 'Student = a student', 'Boat captain = a boat captain', 'Scientist = a scientist', 'Photographer = a photographer',
          'Lifeguard = a lifeguard', 'Teacher = a teacher', 'Volunteer = a volunteer', 'Snorkeller = a snorkeller', 'Guide = a guide']),
      ] }));

    // ---------- Nepal and Bhutan (31-40) ----------
    const G4 = 'Nepal and Bhutan';

    S.push(story({ id: 'lakesideboats', group: G4, title: 'The Lakeside Boats',
      intro: n => `${Cap(WORDS[n])} children hired little boats on the lake at Pokhara, Nepal, with snowy mountains reflected in the water.`,
      anchor: count({ id: 'laps', name: 'Laps', noun: 'number of laps', start: 2, step: 1, fmt: v => v + ' laps', who: 'paddled {} laps', neg: "didn't paddle {} laps",
        less: 'paddled fewer laps than', more: 'paddled more laps than', by: d => `paddled ${WORDS[d]} more lap${s_(d)} than` }),
      lists: [
        list('lbboat', 'Boat', 'boat', 'hopped aboard {}', 'didn\'t hop aboard {}', ['Wobbly Yak = Wobbly Yak', 'Lake Duck = Lake Duck', 'Puddle Jumper = Puddle Jumper', 'Steady On = Steady On', 'Bobbing Apple = Bobbing Apple',
          'Leaky Teacup = Leaky Teacup', 'Splish Splash = Splish Splash', 'Slow Coach = Slow Coach', 'Muddy Paddle = Muddy Paddle', 'Soggy Noodle = Soggy Noodle']),
        list('lbsaw', 'Saw', 'sight', 'gazed at {}', "didn't gaze at {}", ['Mountains = snowy mountains', 'Paraglider = a paraglider', 'Island = an island', 'Heron = a heron', 'Jumping fish = a jumping fish',
          'Kingfisher = a kingfisher', 'Rainbow = a rainbow', 'Ducks = ducks', 'Cloud = a fluffy cloud', 'Sunset = a sunset']),
        list('lbsnack', 'Went', 'way of going', 'went {}', 'didn\'t go {}', ['Backwards', 'In circles', 'In zigzags', 'Sideways', 'Very slowly',
          'In silence', 'With one oar', 'Nowhere', 'In a hurry', 'Into reeds']),
      ] }));

    S.push(story({ id: 'rhinotrip', group: G4, title: 'The Rhino Spotting Trip',
      intro: n => `${Cap(WORDS[n])} children bumped along forest tracks in a jeep in Chitwan National Park, Nepal, looking out for rhinos.`,
      anchor: count({ id: 'rhinos', name: 'Rhinos', noun: 'number of rhinos', start: 2, step: 1, fmt: v => v + ' rhinos', who: 'spotted {} rhinos', neg: "didn't spot {} rhinos",
        less: 'spotted fewer rhinos than', more: 'spotted more rhinos than', by: d => `spotted ${WORDS[d]} more rhino${s_(d)} than` }),
      lists: [
        list('rwalso', 'Also saw', 'other animal', 'noticed {}', "didn't notice {}", ['Deer = a deer', 'Peacock = a peacock', 'Kingfisher = a kingfisher', 'Monkey = a monkey', 'Hornbill = a hornbill',
          'Wild boar = a wild boar', 'Stork = a stork', 'Butterfly = a butterfly', 'Otter = an otter', 'Mongoose = a mongoose']),
        list('rwwore', 'Not a rhino', 'thing that was not a rhino', 'mistook {} for a rhino', 'didn\'t mistake {} for a rhino', ['Boulder = a boulder', 'Grumpy uncle = a grumpy uncle', 'Fallen log = a fallen log', 'Parked car = a parked car', 'Muddy hill = a muddy hill',
          'Big bush = a big bush', 'Termite mound = a termite mound', 'Shadow = a shadow', 'Haystack = a haystack', 'Armchair = an armchair']),
        list('rwpacked', 'Froze at', 'sudden noise', 'froze at {}', 'didn\'t freeze at {}', ['Snapping twig = a snapping twig', 'Loud sneeze = a loud sneeze', 'Rumbling tummy = a rumbling tummy', 'Squelchy boot = a squelchy boot', 'Croaking frog = a croaking frog',
          'Buzzing bee = a buzzing bee', 'Ringing phone = a ringing phone', 'Crunchy leaf = a crunchy leaf', 'Distant snort = a distant snort', 'Falling branch = a falling branch']),
      ] }));

    S.push(story({ id: 'mountainsunrise', group: G4, title: 'The Mountain Sunrise',
      intro: n => `${Cap(WORDS[n])} children got up in the dark at Nagarkot, Nepal, to watch the sun rise over a long line of snowy Himalayan peaks.`,
      anchor: count({ id: 'peaks', name: 'Peaks', noun: 'number of peaks', start: 3, step: 1, fmt: v => v + ' peaks', who: 'counted {} peaks', neg: "didn't count {} peaks",
        less: 'counted fewer peaks than', more: 'counted more peaks than', by: d => `counted ${WORDS[d]} more peak${s_(d)} than` }),
      lists: [
        list('mssky', 'Sky turned', 'sky colour', 'watched the sky turn {}', "didn't watch the sky turn {}", ['Pink = pink', 'Orange = orange', 'Gold = gold', 'Purple = purple', 'Red = red',
          'Peach = peach', 'Lilac = lilac', 'Yellow = yellow', 'Silver = silver', 'Amber = amber'], 'the child who watched the sky turn {}'),
        list('mswrap', 'Wrapped in', 'thing they snuggled in', 'snuggled in {}', "didn't snuggle in {}", ['Blanket = a blanket', 'Sleeping bag = a sleeping bag', 'Duvet = a duvet', 'Scarf = a scarf', 'Shawl = a shawl',
          'Quilt = a quilt', 'Big coat = a big coat', 'Poncho = a poncho', 'Dressing gown = a dressing gown', 'Hoodie = a hoodie']),
        list('msdrank', 'Drank', 'drink', 'sipped {}', "didn't sip {}", ['Hot chocolate = hot chocolate', 'Ginger tea = ginger tea', 'Warm milk = warm milk', 'Soup = soup', 'Lemon tea = lemon tea',
          'Apple juice = apple juice', 'Mint tea = mint tea', 'Mango juice = mango juice', 'Water = water', 'Smoothie = a smoothie']),
      ] }));

    S.push(story({ id: 'momoclass', group: G4, title: 'The Momo Class',
      intro: n => `${Cap(WORDS[n])} children went to a cookery class in Kathmandu, Nepal, to learn how to fold momos, little steamed dumplings.`,
      anchor: count({ id: 'momos', name: 'Momos', noun: 'number of momos', start: 3, step: 1, fmt: v => v + ' momos', who: 'folded {} momos', neg: "didn't fold {} momos",
        less: 'folded fewer momos than', more: 'folded more momos than', by: d => `folded ${WORDS[d]} more momo${s_(d)} than` }),
      lists: [
        list('mcfill', 'Filling', 'filling', 'chose {} filling', "didn't choose {} filling", ['Potato = a potato', 'Cabbage = a cabbage', 'Cheese = a cheese', 'Chicken = a chicken', 'Spinach = a spinach',
          'Mushroom = a mushroom', 'Carrot = a carrot', 'Tofu = a tofu', 'Pumpkin = a pumpkin', 'Onion = an onion'], 'the child who chose {} filling'),
        list('mcshape', 'Shape', 'shape', 'made a momo shaped like {}', "didn't make a momo shaped like {}", ['Moon = a moon', 'Purse = a purse', 'Flower = a flower', 'Ball = a ball', 'Star = a star',
          'Shell = a shell', 'Pillow = a pillow', 'Leaf = a leaf', 'Fish = a fish', 'Heart = a heart']),
        list('mcdip', 'Dip', 'dip', 'dipped momos in {}', "didn't dip momos in {}", ['Tomato sauce = tomato sauce', 'Sesame sauce = sesame sauce', 'Chilli sauce = chilli sauce', 'Mint yoghurt = mint yoghurt', 'Peanut sauce = peanut sauce',
          'Soy sauce = soy sauce', 'Garlic dip = garlic dip', 'Honey = honey', 'Plum sauce = plum sauce', 'Ketchup = ketchup']),
      ] }));

    S.push(story({ id: 'archeryday', group: G4, title: 'The Archery Day',
      intro: n => `${Cap(WORDS[n])} children had a go at archery in a sunny field in Bhutan, aiming their arrows at a big painted target.`,
      anchor: count({ id: 'hits', name: 'Hits', noun: 'number of hits', start: 2, step: 1, fmt: v => v + ' hits', who: 'scored {} hits', neg: "didn't score {} hits",
        less: 'scored fewer hits than', more: 'scored more hits than', by: d => `scored ${WORDS[d]} more hit${s_(d)} than` }),
      lists: [
        list('adbow', 'Sent arrows into', 'unlucky landing place', 'sent arrows into {}', 'didn\'t send arrows into {}', ['Haystack = a haystack', 'Cabbage = a cabbage', 'Duck pond = a duck pond', 'Muddy puddle = a muddy puddle', 'Hedge = a hedge',
          'Straw hat = a straw hat', 'Flower bed = a flower bed', 'Pumpkin = a pumpkin', 'Tree trunk = a tree trunk', 'Bucket = a bucket']),
        list('adcheer', 'Cheered with', 'way of cheering', 'celebrated with {}', "didn't celebrate with {}", ['Song = a song', 'Clap = a clap', 'Dance = a dance', 'Whoop = a whoop', 'High five = a high five',
          'Cartwheel = a cartwheel', 'Jump = a jump', 'Wiggle = a wiggle', 'Thumbs up = a thumbs up', 'Spin = a spin']),
        list('adlunch', 'Lunch', 'lunch', 'ate {}', "didn't eat {}", ['Red rice = red rice', 'Chillies = cheese and chillies', 'Dumpling = a dumpling', 'Apple = an apple', 'Noodles = noodles',
          'Pancake = a buckwheat pancake', 'Potato curry = potato curry', 'Soup = soup', 'Banana = a banana', 'Sandwich = a sandwich']),
      ] }));

    S.push(story({ id: 'riceterraces', group: G4, title: 'The Rice Terraces', personName: 'Hillside', entity: 'hillside', entities: 'hillsides', copula: 'is', ownNames: true,
      names: ['Amber Steps', 'Bluebird Terrace', 'Cloud Ladder', 'Dragonfly Steps', 'Echo Terrace', 'Fern Ladder', 'Juniper Steps', 'Mist Terrace', 'Robin Ladder', 'Sunrise Steps'],
      intro: n => `${Cap(WORDS[n])} hillsides in the valleys of Bhutan are carved into terraces, flat green steps of fields climbing up the slopes.`,
      anchor: count({ id: 'terraces', name: 'Terraces', noun: 'number of terraces', start: 10, step: 5, fmt: v => v + ' terraces', who: 'has {} terraces', neg: "doesn't have {} terraces",
        less: 'has fewer terraces than', more: 'has more terraces than', by: d => `has ${d} more terraces than`, subj: 'the hillside with {} terraces' }),
      lists: [
        list('rtgrows', 'Grows', 'crop', 'grows {}', "doesn't grow {}", ['Red rice = red rice', 'Wheat = wheat', 'Potatoes = potatoes', 'Buckwheat = buckwheat', 'Barley = barley',
          'Chillies = chillies', 'Beans = beans', 'Maize = maize', 'Millet = millet', 'Turnips = turnips'], 'the hillside that grows {}'),
        list('rtwater', 'Watered by', 'where its water comes from', 'is watered by {}', "isn't watered by {}", ['Stream = a stream', 'Rain = rain', 'Pipe = a pipe', 'Waterfall = a waterfall', 'Spring = a spring',
          'Canal = a little canal', 'Pond = a pond', 'Melting snow = melting snow', 'Water wheel = a water wheel', 'Tank = a tank'], 'the hillside watered by {}'),
        list('rtlooks', 'Looks over', 'view', 'gazes over {}', "doesn't gaze over {}", ['Valley = a valley', 'River = a river', 'Forest = a forest', 'Road = a road', 'Village = a village',
          'Lake = a lake', 'Bridge = a bridge', 'Meadow = a meadow', 'Orchard = an orchard', 'Town = a town'], 'the hillside gazing over {}'),
      ] }));

    S.push(story({ id: 'mountainrivers', group: G4, title: 'The Mountain Rivers', personName: 'River', entity: 'river', entities: 'rivers', copula: 'is', ownNames: true,
      names: ['Alder Run', 'Boulder Beck', 'Cascade Run', 'Drift Water', 'Eagle Run', 'Falcon Beck', 'Hazel Water', 'Juniper Run', 'Otter Beck', 'Snowmelt Run'],
      intro: n => `${Cap(WORDS[n])} rivers tumble down from the snowy mountains of Nepal, rushing over rocks on their way to the valleys.`,
      anchor: count({ id: 'length', name: 'Length', noun: 'length', start: 5, step: 5, fmt: v => v + ' km', say: v => v + ' kilometres', who: 'runs {}', neg: "doesn't run {}",
        less: 'is shorter than', more: 'is longer than', by: d => `runs ${d} kilometres further than`, subj: 'the river that runs {}' }),
      lists: [
        list('mrwater', 'Water', 'colour of the water', 'looks {}', "doesn't look {}", ['Blue = blue', 'Grey = grey', 'White = white', 'Green = green', 'Turquoise = turquoise',
          'Clear = clear', 'Milky = milky', 'Brown = brown', 'Silver = silver', 'Frothy = frothy'], 'the river that looks {}'),
        list('mrcross', 'Crossed by', 'crossing', 'is crossed by {}', "isn't crossed by {}", ['Rope bridge = a rope bridge', 'Stone bridge = a stone bridge', 'Ferry = a ferry', 'Stepping stones = stepping stones', 'Wooden bridge = a wooden bridge',
          'Cable car = a cable car', 'Log = a log', 'Ford = a ford', 'Iron bridge = an iron bridge', 'Pulley seat = a pulley seat'], 'the river crossed by {}'),
        list('mrbusy', 'Busy with', 'what it is busy with', 'bustles with {}', "doesn't bustle with {}", ['Rafts = rafts', 'Kayaks = kayaks', 'Fishers = fishers', 'Ducks = ducks', 'Canoes = canoes',
          'Herons = herons', 'Paddlers = paddlers', 'Geese = geese', 'Picnickers = picnickers', 'Photographers = photographers'], 'the river bustling with {}'),
      ] }));

    S.push(story({ id: 'trekkingguides', group: G4, title: 'The Trekking Guides', personName: 'Guide', entity: 'guide', entities: 'guides',
      intro: n => `${Cap(WORDS[n])} trekking guides led walkers along mountain paths in Nepal, past tea houses and across rushing streams.`,
      anchor: count({ id: 'treks', name: 'Treks', noun: 'number of treks', start: 3, step: 1, fmt: v => v + ' treks', who: 'led {} treks', neg: "didn't lead {} treks",
        less: 'led fewer treks than', more: 'led more treks than', by: d => `led ${WORDS[d]} more trek${s_(d)} than` }),
      lists: [
        list('tkcarry', 'Carried', 'thing they carried', 'carried {}', "didn't carry {}", ['Map = a map', 'Stove = a stove', 'First-aid kit = a first-aid kit', 'Flask = a flask', 'Rope = a rope',
          'Compass = a compass', 'Whistle = a whistle', 'Torch = a torch', 'Radio = a radio', 'Umbrella = an umbrella'], 'the guide who carried {}'),
        list('tklunch', 'Lunch stop', 'lunch stop', 'stopped for lunch at {}', "didn't stop for lunch at {}", ['Tea house = a tea house', 'Meadow = a meadow', 'Rock = a big rock', 'Bridge = a bridge', 'Waterfall = a waterfall',
          'Lake = a lake', 'Hilltop = a hilltop', 'Hut = a hut', 'Stream = a stream', 'Pine wood = a pine wood']),
        list('tkgroup', 'Group', 'group', 'guided {}', "didn't guide {}", ['School group = a school group', 'Walking club = a walking club', 'Family = a family', 'College group = a college group', 'Choir = a choir',
          'Book club = a book club', 'Photographers = some photographers', 'Birdwatchers = some birdwatchers', 'Scout group = a scout group', 'Running club = a running club']),
      ] }));

    S.push(story({ id: 'redricefarmers', group: G4, title: 'The Red Rice Farmers', personName: 'Farmer', entity: 'farmer', entities: 'farmers',
      intro: n => `${Cap(WORDS[n])} farmers harvested red rice in a green valley in Bhutan, cutting, drying and bagging it up.`,
      anchor: count({ id: 'sacks', name: 'Sacks', noun: 'number of sacks', start: 3, step: 1, fmt: v => v + ' sacks', who: 'harvested {} sacks', neg: "didn't harvest {} sacks",
        less: 'harvested fewer sacks than', more: 'harvested more sacks than', by: d => `harvested ${WORDS[d]} more sack${s_(d)} than` }),
      lists: [
        list('rftool', 'Tool', 'tool', 'worked with {}', "didn't work with {}", ['Sickle = a sickle', 'Rake = a rake', 'Basket = a basket', 'Sieve = a sieve', 'Hoe = a hoe',
          'Spade = a spade', 'Fork = a fork', 'Tray = a winnowing tray', 'Bucket = a bucket', 'Broom = a broom'], 'the farmer who worked with {}'),
        list('rfdried', 'Dried on', 'drying place', 'spread rice on {}', "didn't spread rice on {}", ['Mat = a mat', 'Roof = a roof', 'Wall = a low wall', 'Rack = a rack', 'Sheet = a sheet',
          'Tarpaulin = a tarpaulin', 'Porch = a porch', 'Balcony = a balcony', 'Bench = a bench', 'Platform = a platform']),
        list('rfsold', 'Shooed birds with', 'bird scarer', 'shooed birds off with {}', 'didn\'t shoo birds off with {}', ['Tin can = a tin can', 'Old kettle = an old kettle', 'Flapping coat = a flapping coat', 'Loud clap = a loud clap', 'Wind chime = a wind chime',
          'Saucepan lid = a saucepan lid', 'Silly dance = a silly dance', 'Football rattle = a football rattle', 'Angry goose = an angry goose', 'Scarecrow = a scarecrow']),
      ] }));

    S.push(story({ id: 'papermakers', group: G4, title: 'The Paper Makers', personName: 'Maker', entity: 'maker', entities: 'makers',
      intro: n => `${Cap(WORDS[n])} paper makers worked in a little workshop in Nepal, making soft handmade paper from the bark of mountain bushes.`,
      anchor: count({ id: 'sheets', name: 'Sheets', noun: 'number of sheets', start: 10, step: 5, fmt: v => v + ' sheets', who: 'made {} sheets', neg: "didn't make {} sheets",
        less: 'made fewer sheets than', more: 'made more sheets than', by: d => `made ${d} more sheets than` }),
      lists: [
        list('pkpaper', 'Paper', 'paper', 'pressed {} paper', "didn't press {} paper", ['Plain = plain', 'Flowery = flowery', 'Speckled = speckled', 'Leafy = leafy', 'Thick = thick',
          'Thin = thin', 'Rough = rough', 'Smooth = smooth', 'Pink = pink', 'Cream = cream'], 'the maker who pressed {} paper'),
        list('pkinto', 'Made into', 'thing made from it', 'turned paper into {}', "didn't turn paper into {}", ['Notebook = a notebook', 'Lampshade = a lampshade', 'Card = a card', 'Gift bag = a gift bag', 'Kite = a kite',
          'Envelope = an envelope', 'Calendar = a calendar', 'Photo frame = a photo frame', 'Bookmark = a bookmark', 'Lantern = a lantern']),
        list('pkdried', 'Dried in', 'drying place', 'dried sheets in {}', "didn't dry sheets in {}", ['Sunshine = sunshine', 'Loft = a loft', 'Shed = a shed', 'Yard = a yard', 'Breeze = a breeze',
          'Greenhouse = a greenhouse', 'Attic = an attic', 'Courtyard = a courtyard', 'Barn = a barn', 'Doorway = a doorway']),
      ] }));

    // ---------- On the move (41-50) ----------
    const G5 = 'On the move';

    S.push(story({ id: 'toytrain', group: G5, title: 'The Toy Train',
      intro: n => `${Cap(WORDS[n])} children rode the little blue toy train that puffs up the steep hills of Darjeeling, India, looping round and round as it climbs.`,
      anchor: count({ id: 'loops', name: 'Loops', noun: 'number of loops', start: 2, step: 1, fmt: v => v + ' loops', who: 'counted {} loops', neg: "didn't count {} loops",
        less: 'counted fewer loops than', more: 'counted more loops than', by: d => `counted ${WORDS[d]} more loop${s_(d)} than` }),
      lists: [
        list('dtseat', 'Gave the driver', 'present for the driver', 'gave {} to the driver', 'didn\'t give {} to the driver', ['Drawing = a drawing', 'Toffee = a toffee', 'Thank-you note = a thank-you note', 'Flower = a flower', 'High five = a high five',
          'Satsuma = a satsuma', 'Sticker = a sticker', 'Big wave = a big wave', 'Shiny button = a shiny button', 'Riddle = a riddle']),
        list('dtsaw', 'Saw', 'sight', 'spotted {}', "didn't spot {}", ['Tea garden = a tea garden', 'Market = a market', 'Mountains = snowy mountains', 'Waterfall = a waterfall', 'Monkey = a monkey',
          'Goat = a goat', 'Playground = a school playground', 'Washing line = a washing line', 'Dog = a sleepy dog', 'Steam = a puff of steam']),
        list('dtsnack', 'Drew', 'picture on a steamy window', 'drew {} on a steamy window', 'didn\'t draw {} on a steamy window', ['Smiley face = a smiley face', 'Big heart = a big heart', 'Stick man = a stick man', 'Cat = a cat', 'Snail = a snail',
          'Star = a star', 'Elephant = an elephant', 'Snowman = a snowman', 'Moustache = a moustache', 'Rocket = a rocket']),
      ] }));

    S.push(story({ id: 'hillcountrytrain', group: G5, title: 'The Hill Country Train',
      intro: n => `${Cap(WORDS[n])} children took the slow train through the green hill country of Sri Lanka, winding past tea gardens and through tunnels.`,
      anchor: count({ id: 'tunnels', name: 'Tunnels', noun: 'number of tunnels', start: 3, step: 1, fmt: v => v + ' tunnels', who: 'passed {} tunnels', neg: "didn't pass {} tunnels",
        less: 'passed fewer tunnels than', more: 'passed more tunnels than', by: d => `passed ${WORDS[d]} more tunnel${s_(d)} than` }),
      lists: [
        list('hcsat', 'Swapped', 'thing swapped', 'swapped {} with a friend', 'didn\'t swap {} with a friend', ['Comic = a comic', 'Seat = a seat', 'Joke = a joke', 'Sandwich = a sandwich', 'Hat = a hat',
          'Riddle = a riddle', 'Sticker = a sticker', 'Story = a story', 'Toffee = a toffee', 'Pencil = a pencil']),
        list('hcsaw', 'Saw', 'sight', 'pointed at {}', "didn't point at {}", ['Tea picker = a tea picker', 'Waterfall = a waterfall', 'Bridge = a bridge', 'Monkey = a monkey', 'Cloud = a cloud',
          'Pine forest = a pine forest', 'Rice field = a rice field', 'Peacock = a peacock', 'Eagle = an eagle', 'Lake = a lake']),
        list('hcsnack', 'Snack', 'snack', 'enjoyed {}', "didn't enjoy {}", ['Vadai = a vadai', 'Roti = a roti', 'Banana = a banana', 'Mango = a mango', 'Peanuts = peanuts',
          'Corn = a corn cob', 'Pineapple = pineapple', 'Rice cake = a rice cake', 'Biscuit = a biscuit', 'Samosa = a samosa']),
      ] }));

    S.push(story({ id: 'seaplanehop', group: G5, title: 'The Seaplane Hop',
      intro: n => `${Cap(WORDS[n])} children flew low over the Maldives in a little seaplane that took off and landed on the water.`,
      anchor: count({ id: 'islands', name: 'Islands', noun: 'number of islands', start: 3, step: 1, fmt: v => v + ' islands', who: 'spotted {} islands', neg: "didn't spot {} islands",
        less: 'spotted fewer islands than', more: 'spotted more islands than', by: d => `spotted ${WORDS[d]} more island${s_(d)} than` }),
      lists: [
        list('shseat', 'Squeezed', 'thing squeezed', 'squeezed {} at take-off', 'didn\'t squeeze {} at take-off', ['Teddy = a teddy', 'Sister\'s hand = a sister\'s hand', 'Armrest = an armrest', 'Cushion = a cushion', 'Rolled-up map = a rolled-up map',
          'Grandpa\'s arm = a grandpa\'s arm', 'Comic = a comic', 'Rubber duck = a rubber duck', 'Scarf = a scarf', 'Elbow = an elbow']),
        list('shbelow', 'Saw below', 'sight below', 'looked down on {}', "didn't look down on {}", ['Sandbank = a sandbank', 'Reef = a reef', 'Boat = a boat', 'Turtle = a turtle', 'Lagoon = a lagoon',
          'Jetty = a jetty', 'Dolphins = dolphins', 'Whale shark = a whale shark', 'Ray = a ray', 'Palm tree = a palm tree']),
        list('shpacked', 'Landed with', 'landing noise', 'landed with {}', 'didn\'t land with {}', ['Bump = a bump', 'Big splash = a big splash', 'Squeal = a squeal', 'Wobble = a wobble', 'Loud whoop = a loud whoop',
          'Hiccup = a hiccup', 'Bounce = a bounce', 'Giggle = a giggle', 'Gasp = a gasp', 'Cheer = a cheer']),
      ] }));

    S.push(story({ id: 'sleepertrain', group: G5, title: 'The Sleeper Train',
      intro: n => `${Cap(WORDS[n])} children took an overnight sleeper train from Delhi to Jaipur in India, falling asleep to the rattle of the wheels.`,
      anchor: count({ id: 'stations', name: 'Stations', noun: 'number of stations', start: 3, step: 1, fmt: v => v + ' stations', who: 'passed {} stations', neg: "didn't pass {} stations",
        less: 'passed fewer stations than', more: 'passed more stations than', by: d => `passed ${WORDS[d]} more station${s_(d)} than` }),
      lists: [
        list('stbunk', 'Snores like', 'snore from next door', 'heard snores like {}', 'didn\'t hear snores like {}', ['Walrus = a walrus', 'Saw = a saw', 'Tuba = a tuba', 'Tractor = a tractor', 'Bee = a bee',
          'Lawnmower = a lawnmower', 'Hungry bear = a hungry bear', 'Motorbike = a motorbike', 'Piglet = a piglet', 'Kettle = a kettle']),
        list('stbrought', 'Brought', 'thing they brought', 'brought {}', "didn't bring {}", ['Pillow = a pillow', 'Torch = a torch', 'Comic = a comic', 'Teddy = a teddy', 'Book = a book',
          'Puzzle book = a puzzle book', 'Pyjamas = pyjamas', 'Cards = a pack of cards', 'Headphones = headphones', 'Blanket = a blanket']),
        list('stbreak', 'Breakfast', 'breakfast', 'ate {} for breakfast', "didn't eat {} for breakfast", ['Omelette = an omelette', 'Toast = toast', 'Paratha = a paratha', 'Porridge = porridge', 'Poha = poha',
          'Cornflakes = cornflakes', 'Banana = a banana', 'Idli = an idli', 'Pancake = a pancake', 'Fruit salad = fruit salad']),
      ] }));

    S.push(story({ id: 'hillbus', group: G5, title: 'The Hill Bus Ride',
      intro: n => `${Cap(WORDS[n])} children rode a bus up the winding mountain roads to Shimla, India, round bend after bend.`,
      anchor: count({ id: 'bends', name: 'Bends', noun: 'number of bends', start: 10, step: 5, fmt: v => v + ' bends', who: 'rounded {} bends', neg: "didn't round {} bends",
        less: 'rounded fewer bends than', more: 'rounded more bends than', by: d => `rounded ${d} more bends than` }),
      lists: [
        list('hbbus', 'Squashed', 'thing squashed', 'squashed {} by mistake', 'didn\'t squash {} by mistake', ['Straw hat = a straw hat', 'Warm samosa = a warm samosa', 'Paper crown = a paper crown', 'Umbrella = an umbrella', 'Newspaper = a newspaper',
          'Packet of crisps = a packet of crisps', 'Cream cake = a cream cake', 'Banana = a banana', 'Rubber duck = a rubber duck', 'Wet coat = a wet coat']),
        list('hbsaw', 'Saw', 'sight', 'spotted {}', "didn't spot {}", ['Monkey = a monkey', 'Pine forest = a pine forest', 'Snowy peak = a snowy peak', 'Waterfall = a waterfall', 'Apple orchard = an apple orchard',
          'Pony = a pony', 'Goat = a goat', 'Eagle = an eagle', 'Rainbow = a rainbow', 'Roadside stall = a roadside stall']),
        list('hbplayed', 'Played', 'game', 'played {}', "didn't play {}", ['I spy = I spy', 'Cards = cards', 'Quiz = a quiz', 'Counting game = a counting game', 'Word game = a word game',
          'Twenty questions = twenty questions', 'Hangman = hangman', 'Snap = snap', 'Charades = charades', 'Memory game = a memory game']),
      ] }));

    S.push(story({ id: 'paintedlorries', group: G5, title: 'The Painted Lorries', personName: 'Lorry', entity: 'lorry', entities: 'lorries', copula: 'is', ownNames: true,
      names: ['Arrow Express', 'Comet Queen', 'Dazzler', 'Evening Star', 'Firefly', 'Golden Road', 'Happy Highway', 'Jolly Rover', 'Lucky Star', 'Moonbeam'],
      intro: n => `${Cap(WORDS[n])} brightly painted lorries rumble along the roads of India, each one decorated from bumper to bumper.`,
      anchor: count({ id: 'wheels', name: 'Wheels', noun: 'number of wheels', start: 4, step: 2, fmt: v => v + ' wheels', who: 'has {} wheels', neg: "doesn't have {} wheels",
        less: 'has fewer wheels than', more: 'has more wheels than', by: d => `has ${d} more wheels than`, subj: 'the lorry with {} wheels' }),
      lists: [
        list('plpaint', 'Painted with', 'pictures', 'is painted with {}', "isn't painted with {}", ['Flowers = flowers', 'Peacocks = peacocks', 'Stripes = stripes', 'Mountains = mountains', 'Parrots = parrots',
          'Elephants = elephants', 'Fish = fish', 'Swirls = swirls', 'Rainbows = rainbows', 'Hearts = hearts'], 'the lorry painted with {}'),
        list('plcarry', 'Carries', 'load', 'carries {}', "doesn't carry {}", ['Bananas = bananas', 'Bricks = bricks', 'Hay = hay', 'Oranges = oranges', 'Rice sacks = rice sacks',
          'Melons = melons', 'Cabbages = cabbages', 'Cotton = cotton', 'Timber = timber', 'Chairs = chairs'], 'the lorry carrying {}'),
        list('plhoot', 'Hooter', 'hooter', 'honks with {}', "doesn't honk with {}", ['Tune = a tune', 'Toot = a toot', 'Beep = a beep', 'Jingle = a jingle', 'Moo = a moo',
          'Whistle = a whistle', 'Trumpet = a trumpet blast', 'Fanfare = a fanfare', 'Cuckoo = a cuckoo call', 'Squeak = a squeak'], 'the lorry that honks with {}'),
      ] }));

    S.push(story({ id: 'tuktuks', group: G5, title: 'The Tuk-tuks', personName: 'Tuk-tuk', entity: 'tuk-tuk', entities: 'tuk-tuks', copula: 'is', ownNames: true,
      names: ['Bumblebee', 'Coconut', 'Dash', 'Ginger', 'Hopper', 'Jasmine', 'Marigold', 'Pepper', 'Rocket', 'Zippy'],
      intro: n => `${Cap(WORDS[n])} little three-wheeled tuk-tuks buzz around the streets of a seaside town in Sri Lanka, each with a name and a look of its own.`,
      anchor: count({ id: 'passengers', name: 'Passengers', noun: 'number of passengers', start: 10, step: 5, fmt: v => v + ' passengers', who: 'carries {} passengers a day', neg: "doesn't carry {} passengers a day",
        less: 'carries fewer passengers than', more: 'carries more passengers than', by: d => `carries ${d} more passengers than`, subj: 'the tuk-tuk that carries {} passengers a day' }),
      lists: [
        list('tkpaint', 'Sticker says', 'sticker', 'says {} on the back', 'doesn\'t say {} on the back', ['No rush = "no rush"', 'Tell me a joke = "tell me a joke"', 'Honk if hungry = "honk if hungry"', 'I love Mum = "i love Mum"', 'Mind the goat = "mind the goat"',
          'Wheee = "wheee"', 'Born to beep = "born to beep"', 'Slow but happy = "slow but happy"', 'One more fits = "one more fits"', 'Follow me = "follow me"'], 'the tuk-tuk that says {} on the back'),
        list('tkdeco', 'Decorated with', 'decorations', 'shows off {}', "doesn't show off {}", ['Tassels = tassels', 'Stickers = stickers', 'Ribbons = ribbons', 'Bells = bells', 'Fairy lights = fairy lights',
          'Mirrors = mirrors', 'Pom-poms = pom-poms', 'Flags = flags', 'Feathers = feathers', 'Cushions = cushions'], 'the tuk-tuk with {}'),
        list('tkgoes', 'Goes to', 'favourite stop', 'heads to {}', "doesn't head to {}", ['Beach = a beach', 'Market = a market', 'Station = a station', 'Cafe = a cafe', 'Harbour = a harbour',
          'Zoo = a zoo', 'Park = a park', 'School = a school', 'Hotel = a hotel', 'Bus stop = a bus stop'], 'the tuk-tuk that heads to {}'),
      ] }));

    S.push(story({ id: 'stationporters', group: G5, title: 'The Station Porters', personName: 'Porter', entity: 'porter', entities: 'porters',
      intro: n => `${Cap(WORDS[n])} porters worked at a busy railway station in Delhi, India, carrying luggage on their heads and shoulders to the trains.`,
      anchor: count({ id: 'bags', name: 'Bags', noun: 'number of bags', start: 10, step: 5, fmt: v => v + ' bags', who: 'carried {} bags', neg: "didn't carry {} bags",
        less: 'carried fewer bags than', more: 'carried more bags than', by: d => `carried ${d} more bags than` }),
      lists: [
        list('spload', 'Load', 'heaviest load', 'lifted {}', "didn't lift {}", ['Suitcase = a suitcase', 'Trunk = a trunk', 'Rucksack = a rucksack', 'Box = a box', 'Bicycle = a bicycle',
          'Guitar case = a guitar case', 'Pram = a pram', 'Crate = a crate', 'Parcel = a parcel', 'Birdcage = an empty birdcage'], 'the porter who lifted {}'),
        list('spshirt', 'Said', 'thing said about a bag', 'said {} about a bag', 'didn\'t say {} about a bag', ['Weighs nothing = "weighs nothing"', 'Is it a piano = "is it a piano"', 'No problem = "no problem"', 'Mind your toes = "mind your toes"', 'Who packed rocks = "who packed rocks"',
          'What\'s in here = "what\'s in here"', 'Heavy as a cow = "heavy as a cow"', 'Easy peasy = "easy peasy"', 'It\'s moving = "it\'s moving"', 'Is it an elephant = "is it an elephant"']),
        list('sphelp', 'Helped', 'traveller', 'helped {}', "didn't help {}", ['Family = a family', 'Student = a student', 'Teacher = a teacher', 'Band = a band', 'Grandparent = a grandparent',
          'Football team = a football team', 'Choir = a choir', 'Tourist = a tourist', 'Doctor = a doctor', 'Chef = a chef']),
      ] }));

    S.push(story({ id: 'lakerowers', group: G5, title: 'The Lake Boat Rowers', personName: 'Rower', entity: 'rower', entities: 'rowers',
      intro: n => `${Cap(WORDS[n])} boat rowers took people across the lake in Udaipur, India, gliding past gardens and old stone steps.`,
      anchor: count({ id: 'trips', name: 'Trips', noun: 'number of trips', start: 4, step: 2, fmt: v => v + ' trips', who: 'made {} trips', neg: "didn't make {} trips",
        less: 'made fewer trips than', more: 'made more trips than', by: d => `made ${d} more trips than` }),
      lists: [
        list('lrboat', 'Told tales of', 'tale', 'told tales of {}', 'didn\'t tell tales of {}', ['Lost ring = a lost ring', 'Giant fish = a giant fish', 'Sunken bell = a sunken bell', 'Golden boat = a golden boat', 'Ghostly swan = a ghostly swan',
          'Secret cave = a secret cave', 'Royal picnic = a royal picnic', 'Singing frog = a singing frog', 'Hidden staircase = a hidden staircase', 'Upside-down tree = an upside-down tree']),
        list('lrtook', 'Passengers', 'passengers', 'ferried {}', "didn't ferry {}", ['Visitors = visitors', 'Shoppers = shoppers', 'Painter = a painter', 'Photographer = a photographer', 'School class = a school class',
          'Musicians = some musicians', 'Gardener = a gardener', 'Cook = a cook', 'Family = a family', 'Grandparents = some grandparents']),
        list('lrto', 'Landed at', 'landing place', 'landed at {}', "didn't land at {}", ['Island = an island', 'Jetty = a jetty', 'Garden = a garden', 'Cafe = a cafe', 'Steps = some stone steps',
          'Boathouse = a boathouse', 'Market = a market', 'Hotel = a hotel', 'Bridge = a bridge', 'Park = a park']),
      ] }));

    S.push(story({ id: 'signalkeepers', group: G5, title: 'The Signal Keepers', personName: 'Keeper', entity: 'keeper', entities: 'keepers',
      intro: n => `${Cap(WORDS[n])} signal keepers looked after the little stations on a mountain railway in India, keeping the trains safe on the single track.`,
      anchor: count({ id: 'trains', name: 'Trains', noun: 'number of trains', start: 4, step: 2, fmt: v => v + ' trains', who: 'signalled {} trains', neg: "didn't signal {} trains",
        less: 'signalled fewer trains than', more: 'signalled more trains than', by: d => `signalled ${d} more trains than` }),
      lists: [
        list('sksignal', 'Signal', 'signal', 'used {}', "didn't use {}", ['Flag = a flag', 'Lamp = a lamp', 'Lever = a lever', 'Whistle = a whistle', 'Bell = a bell',
          'Board = a sign board', 'Torch = a torch', 'Horn = a horn', 'Paddle = a paddle', 'Disc = a disc'], 'the keeper who used {}'),
        list('skhut', 'Kept in a hut', 'thing in the hut', 'kept {} in a hut', 'didn\'t keep {} in a hut', ['Pet goat = a pet goat', 'Tomato plant = a tomato plant', 'Chess set = a chess set', 'Drum = a drum', 'Parrot = a parrot',
          'Model train = a model train', 'Stuffed owl = a stuffed owl', 'Trombone = a trombone', 'Rocking chair = a rocking chair', 'Goldfish = a goldfish']),
        list('sklunch', 'Chased off', 'thing on the line', 'chased {} off the line', 'didn\'t chase {} off the line', ['Cow = a cow', 'Kite = a kite', 'Umbrella = an umbrella', 'Football = a football', 'Sheep = a sheep',
          'Hen = a hen', 'Balloon = a balloon', 'Monkey = a monkey', 'Straw hat = a straw hat', 'Donkey = a donkey']),
      ] }));

    return S;
  }
  // Case-number codes for these stories. FIXED FOREVER once published, like the ones in themes.js and packs 2 to 10: never change or reuse one.
  const CODES = { blockprint: 'XB', rickshawride: 'UR', appleorchard: 'AO', snowdayhills: 'ZW', birdsanctuary: 'YD', desertforts: 'DT', palacelakes: 'UE', chaistalls: 'UC', lunchboxes: 'UX', puppetmakers: 'UO',
    backwaterboat: 'HU', teagarden: 'TY', goabeach: 'OZ', coconutfarm: 'OO', dosaclass: 'DQ', backwaters: 'EK', coffeeestates: 'EF', netfishers: 'NS', bananaleafcooks: 'NA', coirropes: 'IR',
    rockfortress: 'IG', wildelephants: 'EY', mantaboat: 'JM', glowingbeach: 'XG', batikworkshop: 'JT', maldivesatolls: 'AM', overwatervillas: 'XV', stiltfishers: 'ZS', teatasters: 'ET', coralgardeners: 'QG',
    lakesideboats: 'KQ', rhinotrip: 'RU', mountainsunrise: 'UQ', momoclass: 'OM', archeryday: 'AX', riceterraces: 'IT', mountainrivers: 'NV', trekkingguides: 'KG', redricefarmers: 'XD', papermakers: 'XF',
    toytrain: 'YQ', hillcountrytrain: 'HQ', seaplanehop: 'QH', sleepertrain: 'YU', hillbus: 'HW', paintedlorries: 'LX', tuktuks: 'UK', stationporters: 'XU', lakerowers: 'LY', signalkeepers: 'QI' };
  const api = { build, CODES };
  if (typeof module !== 'undefined' && module.exports) module.exports = api; else { root.LPPack11 = api; if (root.LPThemes && root.LPThemes.addPack) root.LPThemes.addPack(build(root.LPThemes.NAMES), CODES); }
}
LPPack11Factory(typeof self !== 'undefined' ? self : this);
