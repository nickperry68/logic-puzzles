/* Children's pack 8 (begun 13 Dec 2026): southern and eastern Europe - Italy, Spain and Portugal, Greece and the Balkans,
 * Central Europe, on the move.
 * Same shape as engine/pack7.js.  Outlines (signed off): project doc claude/children-pack-8-outlines.md.
 * In each group five stories have children in them (visitors, with the usual names) and five are about the place: invented hill towns,
 * fountains and so on, or grown-ups at work. Nothing real is measured or put in order; no clue may ever depend on knowing a fact.
 * Nothing political (no Ukraine, Russia, Belarus or disputed places). No minority cultures (no flamenco). No religious sites or festivals. No brands.
 * A story about things brings its own invented names (ownNames). Those stories give every list and the ordering a subj so a clue
 * never says "the fountain who".
 * An item is 'Grid name = how it reads in a clue' (left out: the grid name in lower case).
 * Wording: in one story the ordering and every list start with a different verb; no list sentence has "the", "it" or "them" before
 * the item; in an ordering sentence the number comes straight after a one-word verb. No n-tilde, no accents.
 * Improved 15 Dec 2026 (claude/childrens-stories-checkup.md): plain colours, clothes and everyday snacks replaced, a few orderings changed. List ids,
 * titles and codes are unchanged, so an old case number opens the same answer pattern in new words.
 */
// a named function, like the engine and themes, so index.html can hand the same code to its background worker
function LPPack8Factory(root) {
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
    const story = o => Object.assign({ k: 4, italics: true, pack: 'Children 8', entity: 'child', entities: 'children', copula: 'was' }, o, { cats: [people(o.personName || 'Child', o.names, o.ownNames)].concat(o.lists) });
    const S = [];

    // ---------- Italy (1-10) ----------
    const G1 = 'Italy';

    S.push(story({ id: 'pizzaclass', group: G1, title: 'The Pizza Class',
      intro: n => `${Cap(WORDS[n])} children spent a morning in a pizza kitchen in Naples, stretching dough and learning from the cook.`,
      anchor: count({ id: 'pizzas', name: 'Pizzas', noun: 'number of pizzas', start: 2, step: 1, fmt: v => v + ' pizzas', who: 'made {} pizzas', neg: "didn't make {} pizzas",
        less: 'made fewer pizzas than', more: 'made more pizzas than', by: d => `made ${WORDS[d]} more pizza${s_(d)} than` }),
      lists: [
        list('pztopping', 'Topping', 'topping', 'topped their pizza with {}', "didn't top their pizza with {}", ['Mushrooms = mushrooms', 'Olives = olives', 'Ham = ham', 'Peppers = peppers', 'Basil = basil',
          'Sweetcorn = sweetcorn', 'Spinach = spinach', 'Pineapple = pineapple', 'Courgette = courgette', 'Artichokes = artichokes']),
        list('pzapron', 'Spun dough on', 'spinning spot', 'spun dough on {}', 'didn\'t spin dough on {}', ['Finger = a finger', 'Elbow = an elbow', 'Nose = a nose', 'Broom handle = a broom handle', 'Umbrella = an umbrella',
          'Big toe = a big toe', 'Ladle = a ladle', 'Walking stick = a walking stick', 'Pencil = a pencil', 'Trumpet = a trumpet']),
        list('pztookhome', 'Took home', 'thing they took home', 'took home {}', "didn't take home {}", ['Recipe card = a recipe card', "Chef's hat = a chef's hat", 'Pizza cutter = a pizza cutter', 'Jar of sauce = a jar of tomato sauce', 'Wooden spoon = a wooden spoon',
          'Rolling pin = a rolling pin', 'Tea towel = a tea towel', 'Postcard = a postcard', 'Badge = a badge', 'Fridge magnet = a fridge magnet']),
      ] }));

    S.push(story({ id: 'gondolaride', group: G1, title: 'The Gondola Ride',
      intro: n => `${Cap(WORDS[n])} children glided along the canals of Venice in a gondola, ducking under one little bridge after another.`,
      anchor: count({ id: 'bridges', name: 'Bridges', noun: 'number of bridges', start: 3, step: 1, fmt: v => v + ' bridges', who: 'counted {} bridges', neg: "didn't count {} bridges",
        less: 'counted fewer bridges than', more: 'counted more bridges than', by: d => `counted ${WORDS[d]} more bridge${s_(d)} than` }),
      lists: [
        list('gcushion', 'Song about', 'subject of the song', 'heard songs about {}', 'didn\'t hear songs about {}', ['Lost sock = a lost sock', 'Giant pizza = a giant pizza', 'Sad crab = a sad crab', 'Brave grandma = a brave grandma', 'Runaway hat = a runaway hat',
          'Wobbly oar = a wobbly oar', 'Sleepy moon = a sleepy moon', 'Burnt pie = a burnt pie', 'Dancing goat = a dancing goat', 'Broken heart = a broken heart']),
        list('gspotted', 'Spotted', 'thing they spotted', 'spotted {}', "didn't spot {}", ['Pigeon = a pigeon', 'Water bus = a water bus', 'Mask shop = a mask shop', 'Cat = a cat on a balcony', 'Gull = a gull',
          'Glass shop = a glass shop', 'Dog in a boat = a dog in a boat', 'Delivery boat = a delivery boat', 'Street painter = a street painter', 'Window boxes = window boxes']),
        list('gsnack', 'Snack', 'snack', 'nibbled {}', "didn't nibble {}", ['Gelato = a cone of gelato', 'Breadstick = a breadstick', 'Pizza slice = a slice of pizza', 'Almond biscuit = an almond biscuit', 'Rice ball = a rice ball',
          'Doughnut = a doughnut', 'Peach = a peach', 'Focaccia = some focaccia', 'Cheese roll = a cheese roll', 'Grapes = some grapes']),
      ] }));

    S.push(story({ id: 'leaningtower', group: G1, title: 'The Leaning Tower',
      intro: n => `${Cap(WORDS[n])} children visited the famous leaning tower in Pisa and took silly photos on the grass in front of it.`,
      anchor: count({ id: 'photos', name: 'Photos', noun: 'number of photos', start: 4, step: 2, fmt: v => v + ' photos', who: 'took {} photos', neg: "didn't take {} photos",
        less: 'took fewer photos than', more: 'took more photos than', by: d => `took ${d} more photos than` }),
      lists: [
        list('ltpose', 'Pose', 'pose', 'posed {}', "didn't pose {}", ['Holding up = holding the tower up', 'Pushing = pushing the tower', 'Leaning = leaning the same way', 'Jumping = jumping in the air', 'Thumbs up = giving a thumbs up',
          'Pointing = pointing at the top', 'Waving = waving to the camera', 'Sitting = sitting on the grass', 'Kicking = pretending to kick the tower', 'Hugging = pretending to hug the tower']),
        list('lthat', 'Shouted', 'thing shouted', 'shouted {} at the tower', 'didn\'t shout {} at the tower', ['Stand up straight = "stand up straight"', 'Timber = "timber"', 'Wake up = "wake up"', 'Don\'t fall = "don\'t fall"', 'Who pushed you = "who pushed you"',
          'Left a bit = "left a bit"', 'Hold still = "hold still"', 'You\'re wonky = "you\'re wonky"', 'Mind your back = "mind your back"', 'Are you tired = "are you tired"']),
        list('ltbought', 'Suggested', 'way to straighten it', 'suggested {} to straighten the tower', 'didn\'t suggest {} to straighten the tower', ['Giant wedge = a giant wedge', 'Huge crane = a huge crane', 'Pile of books = a pile of books', 'Strong elephant = a strong elephant', 'Long rope = a long rope',
          'Stack of pizzas = a stack of pizzas', 'Big stick = a big stick', 'Line of grandads = a line of grandads', 'Enormous spring = an enormous spring', 'Magic spell = a magic spell']),
      ] }));

    S.push(story({ id: 'lemongrove', group: G1, title: 'The Lemon Grove',
      intro: n => `${Cap(WORDS[n])} children helped on a farm high above the sea on the Amalfi coast, where giant lemons grow on terraces.`,
      anchor: count({ id: 'lemons', name: 'Lemons', noun: 'number of lemons', start: 4, step: 2, fmt: v => v + ' lemons', who: 'picked {} lemons', neg: "didn't pick {} lemons",
        less: 'picked fewer lemons than', more: 'picked more lemons than', by: d => `picked ${d} more lemons than` }),
      lists: [
        list('lgbasket', 'Sour face at', 'one they pulled a face at', 'pulled sour faces at {}', 'didn\'t pull sour faces at {}', ['Farmer = a farmer', 'Camera = a camera', 'Big sister = a big sister', 'Mirror = a mirror', 'Scarecrow = a scarecrow',
          'Tourist = a tourist', 'Postman = a postman', 'Grandpa = a grandpa', 'Baby cousin = a baby cousin', 'Waiter = a waiter']),
        list('lgsaw', 'Also saw', 'other thing they saw', 'saw {}', "didn't see {}", ['Lizard = a lizard', 'Donkey = a donkey', 'Butterfly = a butterfly', 'Fishing boat = a fishing boat', 'Bee = a bee',
          'Goat = a goat', 'Cat = a sleepy cat', 'Tortoise = a tortoise', 'Swallow = a swallow', 'Hedgehog = a hedgehog']),
        list('lgdrank', 'Hid lemons in', 'hiding place', 'hid lemons in {}', 'didn\'t hide lemons in {}', ['Straw hat = a straw hat', 'Welly = a welly', 'Teapot = a teapot', 'Postbox = a postbox', 'Flower pot = a flower pot',
          'Watering can = a watering can', 'Coat pocket = a coat pocket', 'Picnic basket = a picnic basket', 'Pillowcase = a pillowcase', 'Toy pram = a toy pram']),
      ] }));

    S.push(story({ id: 'trufflehunt', group: G1, title: 'The Truffle Hunt',
      intro: n => `${Cap(WORDS[n])} children went into the woods of Italy with clever dogs that sniff out truffles hidden under the ground.`,
      anchor: count({ id: 'truffles', name: 'Truffles', noun: 'number of truffles', start: 2, step: 1, fmt: v => v + ' truffles', who: 'found {} truffles', neg: "didn't find {} truffles",
        less: 'found fewer truffles than', more: 'found more truffles than', by: d => `found ${WORDS[d]} more truffle${s_(d)} than` }),
      lists: [
        list('thdog', 'Dog', 'dog', 'walked with {}', "didn't walk with {}", ['Spaniel = a spaniel', 'Terrier = a terrier', 'Curly dog = a curly dog', 'Scruffy dog = a scruffy dog', 'Poodle = a poodle',
          'Beagle = a beagle', 'Labrador = a labrador', 'Dachshund = a dachshund', 'Collie = a collie', 'Greyhound = a greyhound']),
        list('thshoes', 'Footwear', 'footwear', 'tramped about in {}', "didn't tramp about in {}", ['Wellies = wellies', 'Walking boots = walking boots', 'Trainers = trainers', 'Sandals = sandals', 'Plimsolls = plimsolls',
          'Clogs = clogs', 'Moccasins = moccasins', 'Jelly shoes = jelly shoes', 'Snow boots = snow boots', 'Sliders = sliders']),
        list('thsnack', 'Snack', 'snack', 'munched {}', "didn't munch {}", ['Bread and cheese = bread and cheese', 'Apple = an apple', 'Breadstick = a breadstick', 'Chestnut cake = chestnut cake', 'Pear = a pear',
          'Salami roll = a salami roll', 'Biscuit = a biscuit', 'Plum = a plum', 'Pizza slice = a slice of pizza', 'Crackers = crackers']),
      ] }));

    S.push(story({ id: 'hilltowns', group: G1, title: 'The Hill Towns', personName: 'Town', entity: 'town', entities: 'towns', copula: 'is', ownNames: true,
      names: ['Altavista', 'Borgo Lupo', 'Castagna', 'Dolcevalle', 'Fontebella', 'Lucciola', 'Montebello', 'Poggio Sole', 'Rocca Gufo', 'Vallerosa'],
      intro: n => `${Cap(WORDS[n])} little towns perch on hilltops in the middle of Italy, each with old walls and tall stone towers.`,
      anchor: count({ id: 'towntowers', name: 'Towers', noun: 'number of towers', start: 2, step: 1, fmt: v => v + ' towers', who: 'counts {} towers', neg: "doesn't count {} towers",
        less: 'has fewer towers than', more: 'has more towers than', by: d => `has ${WORDS[d]} more tower${s_(d)} than`, subj: 'the town with {} towers' }),
      lists: [
        list('townwalls', 'Walls', 'walls', 'glows with walls of {}', "doesn't glow with walls of {}", ['Golden stone = golden stone', 'Red brick = red brick', 'Grey stone = grey stone', 'Pink plaster = pink plaster', 'White marble = white marble',
          'Yellow plaster = yellow plaster', 'Flint = flint', 'Orange plaster = orange plaster', 'Limestone = pale limestone', 'Rough rock = rough rock'], 'the town with walls of {}'),
        list('townknown', 'Famous for', 'what it is famous for', 'is famous for {}', "isn't famous for {}", ['Honey = honey', 'Olives = olives', 'Pottery = pottery', 'Cheese = cheese', 'Truffles = truffles',
          'Lace = lace', 'Chestnuts = chestnuts', 'Saffron = saffron', 'Ham = ham', 'Woodcarving = woodcarving'], 'the town famous for {}'),
        list('townreach', 'Reached by', 'way up', 'can be reached by {}', "can't be reached by {}", ['Winding road = a winding road', 'Funicular = a funicular', 'Steep steps = steep steps', 'Little bus = a little bus', 'Cable car = a cable car',
          'Footpath = a footpath', 'Mule track = a mule track', 'Tunnel = a tunnel', 'Bridge = a bridge', 'Lift = a lift'], 'the town reached by {}'),
      ] }));

    S.push(story({ id: 'fountains', group: G1, title: 'The Fountains', personName: 'Fountain', entity: 'fountain', entities: 'fountains', copula: 'is', ownNames: true,
      names: ['Acorn Fountain', 'Bell Fountain', 'Comet Fountain', 'Daisy Fountain', 'Feather Fountain', 'Lantern Fountain', 'Moon Fountain', 'Poppy Fountain', 'Star Fountain', 'Willow Fountain'],
      intro: n => `${Cap(WORDS[n])} old fountains splash in the squares of Rome, each with a carved figure and a tall jet of water in the middle.`,
      anchor: count({ id: 'jets', name: 'Height', noun: 'height', start: 3, step: 1, fmt: v => v + ' m', who: 'reaches {} metres high', neg: "doesn't reach {} metres high",
        less: 'has a lower jet than', more: 'has a higher jet than', by: d => `reaches ${WORDS[d]} metre${s_(d)} higher than`, subj: 'the fountain that reaches {} metres high' }),
      lists: [
        list('fshows', 'Shows', 'carved figure', 'shows {}', "doesn't show {}", ['Dolphin = a dolphin', 'Turtle = a turtle', 'Sea horse = a sea horse', 'Lion = a lion', 'Boat = a boat',
          'Elephant = an elephant', 'Horse = a horse', 'Fish = a fish', 'Swan = a swan', 'Octopus = an octopus'], 'the fountain showing {}'),
        list('fstone', 'Splashes', 'who gets splashed', 'splashes {}', 'doesn\'t splash {}', ['Pigeons', 'Tourists', 'Sleepy dogs', 'Waiters', 'Taxi drivers',
          'Wedding parties', 'Traffic wardens', 'Street painters', 'Ice cream vans', 'Bus queues'], 'the fountain that splashes {}'),
        list('fby', 'Stands by', 'what it stands by', 'stands by {}', "doesn't stand by {}", ['Steps = a flight of steps', 'Cafe = a cafe', 'Market = a market', 'Palace = a palace', 'Bakery = a bakery',
          'Bus stop = a bus stop', 'Park gate = a park gate', 'Library = a library', 'Bookshop = a bookshop', 'Theatre = a theatre'], 'the fountain by {}'),
      ] }));

    S.push(story({ id: 'gondoliers', group: G1, title: 'The Gondoliers', personName: 'Gondolier', entity: 'gondolier', entities: 'gondoliers',
      intro: n => `${Cap(WORDS[n])} gondoliers spent a sunny day rowing visitors along the canals of Venice, standing at the back of their boats.`,
      anchor: count({ id: 'passengers', name: 'Passengers', noun: 'number of passengers', start: 6, step: 2, fmt: v => v + ' passengers', who: 'carried {} passengers', neg: "didn't carry {} passengers",
        less: 'carried fewer passengers than', more: 'carried more passengers than', by: d => `carried ${d} more passengers than` }),
      lists: [
        list('gribbon', 'Lost', 'thing lost', 'lost {} under a bridge', 'didn\'t lose {} under a bridge', ['Straw hat = a straw hat', 'Sandwich = a sandwich', 'Newspaper = a newspaper', 'Scarf = a scarf', 'Banana = a banana',
          'Umbrella = an umbrella', 'Map = a map', 'Whistle = a whistle', 'Left shoe = a left shoe', 'Balloon = a balloon']),
        list('gpassed', 'Rowed past', 'what they rowed past', 'rowed past {}', "didn't row past {}", ['Palace = a palace', 'Fish market = a fish market', 'Glass shop = a glass shop', 'Garden = a garden', 'Bakery = a bakery',
          'Hotel = a hotel', 'Museum = a museum', 'Bookshop = a bookshop', 'Mask shop = a mask shop', 'Boatyard = a boatyard']),
        list('glunch', 'Practised', 'hobby', 'practised {} between trips', 'didn\'t practise {} between trips', ['Yoga', 'Yodelling', 'Juggling', 'Handstands', 'Knitting',
          'Whistling', 'Card tricks', 'Tap dancing', 'Tongue twisters', 'Drumming']),
      ] }));

    S.push(story({ id: 'pastamakers', group: G1, title: 'The Pasta Makers', personName: 'Maker', entity: 'pasta maker', entities: 'pasta makers',
      intro: n => `${Cap(WORDS[n])} pasta makers rolled, cut and shaped fresh pasta all morning in their little shops in Bologna.`,
      anchor: count({ id: 'trays', name: 'Trays', noun: 'number of trays', start: 4, step: 2, fmt: v => v + ' trays', who: 'filled {} trays', neg: "didn't fill {} trays",
        less: 'filled fewer trays than', more: 'filled more trays than', by: d => `filled ${d} more trays than` }),
      lists: [
        list('pmshape', 'Shape', 'pasta shape', 'shaped {}', "didn't shape {}", ['Bows = bows', 'Shells = shells', 'Twists = twists', 'Little hats = little hats', 'Tubes = tubes',
          'Ribbons = ribbons', 'Ears = little ears', 'Stars = stars', 'Wheels = wheels', 'Pillows = pillows']),
        list('pmsauce', 'Sauce', 'sauce', 'cooked {}', "didn't cook {}", ['Tomato = tomato sauce', 'Pesto = pesto', 'Butter and sage = butter and sage', 'Mushroom = mushroom sauce', 'Cheese = cheese sauce',
          'Meat = meat sauce', 'Pumpkin = pumpkin sauce', 'Lemon = lemon sauce', 'Walnut = walnut sauce', 'Pepper = pepper sauce']),
        list('pmdoor', 'Unrolled pasta to', 'place the pasta reached', 'unrolled pasta to {}', 'didn\'t unroll pasta to {}', ['Garden gate = a garden gate', 'Cat basket = a cat basket', 'Bus stop = a bus stop', 'Bathroom = a bathroom', 'Postbox = a postbox',
          'Park bench = a park bench', 'Front step = a front step', 'Bookshop = a bookshop', 'Phone box = a phone box', 'Broom cupboard = a broom cupboard']),
      ] }));

    S.push(story({ id: 'violinmakers', group: G1, title: 'The Violin Makers', personName: 'Maker', entity: 'violin maker', entities: 'violin makers',
      intro: n => `${Cap(WORDS[n])} violin makers carved, glued and varnished new violins in their workshops in Cremona.`,
      anchor: count({ id: 'violins', name: 'Violins', noun: 'number of violins', start: 2, step: 1, fmt: v => v + ' violins', who: 'finished {} violins', neg: "didn't finish {} violins",
        less: 'finished fewer violins than', more: 'finished more violins than', by: d => `finished ${WORDS[d]} more violin${s_(d)} than` }),
      lists: [
        list('vmwood', 'Wood', 'wood', 'carved {} wood', "didn't carve {} wood", ['Maple = maple', 'Spruce = spruce', 'Willow = willow', 'Pear = pear', 'Poplar = poplar',
          'Cherry = cherry', 'Walnut = walnut', 'Beech = beech', 'Ash = ash', 'Lime = lime'], 'the maker who carved {} wood'),
        list('vmvarnish', 'Varnish', 'varnish', 'brushed on {} varnish', "didn't brush on {} varnish", ['Golden = golden', 'Orange = orange', 'Dark brown = dark brown', 'Red = red', 'Amber = amber',
          'Honey = honey', 'Pale = pale', 'Chestnut = chestnut', 'Clear = clear', 'Black = black'], 'the maker who used {} varnish'),
        list('vmsold', 'Sold one to', 'buyer', 'sold one to {}', "didn't sell one to {}", ['School = a school', 'Orchestra = an orchestra', 'Busker = a busker', 'Museum = a museum', 'Teacher = a teacher',
          'Student = a student', 'Folk band = a folk band', 'Film studio = a film studio', 'Collector = a collector', 'Music shop = a music shop']),
      ] }));

    // ---------- Spain and Portugal (11-20) ----------
    const G2 = 'Spain and Portugal';

    S.push(story({ id: 'tilepainting', group: G2, title: 'The Tile Painting Workshop',
      intro: n => `${Cap(WORDS[n])} children joined a workshop in Porto, where many buildings are covered in painted tiles, and painted some of their own.`,
      anchor: count({ id: 'tiles', name: 'Tiles', noun: 'number of tiles', start: 2, step: 1, fmt: v => v + ' tiles', who: 'painted {} tiles', neg: "didn't paint {} tiles",
        less: 'painted fewer tiles than', more: 'painted more tiles than', by: d => `painted ${WORDS[d]} more tile${s_(d)} than` }),
      lists: [
        list('tppicture', 'Picture', 'picture', 'drew {}', "didn't draw {}", ['Fish = a fish', 'Flower = a flower', 'Boat = a boat', 'Bird = a bird', 'Sun = a sun',
          'Anchor = an anchor', 'Star = a star', 'Cat = a cat', 'Heart = a heart', 'Moon = a moon']),
        list('tppaint', 'Stuck tiles on', 'place for the tiles', 'stuck tiles on {}', 'didn\'t stick tiles on {}', ['Garden shed = a garden shed', 'Bathroom wall = a bathroom wall', 'Rabbit hutch = a rabbit hutch', 'Birdhouse = a birdhouse', 'Front door = a front door',
          'Dog kennel = a dog kennel', 'Old table = an old table', 'Letter box = a letter box', 'Biscuit tin = a biscuit tin', 'Doorstep = a doorstep']),
        list('tptookhome', 'Took home', 'thing they took home', 'took home {}', "didn't take home {}", ['Coaster = a coaster', 'Fridge magnet = a fridge magnet', 'Paintbrush = a paintbrush', 'Sticker = a sticker', 'Postcard = a postcard',
          'Pencil case = a pencil case', 'Bookmark = a bookmark', 'Keyring = a keyring', 'Notebook = a notebook', 'Apron = an apron']),
      ] }));

    S.push(story({ id: 'lisbontram', group: G2, title: 'The Tram up the Hill',
      intro: n => `${Cap(WORDS[n])} children rattled up and down the steep hills of Lisbon on little old trams.`,
      anchor: count({ id: 'tramrides', name: 'Trams', noun: 'number of trams', start: 2, step: 1, fmt: v => v + ' trams', who: 'rode {} trams', neg: "didn't ride {} trams",
        less: 'rode fewer trams than', more: 'rode more trams than', by: d => `rode ${WORDS[d]} more tram${s_(d)} than` }),
      lists: [
        list('tramhold', 'Held on to', 'thing they held on to', 'held on to {}', "didn't hold on to {}", ['Strap = a strap', 'Pole = a pole', 'Rail = a rail', "Grown-up = a grown-up's hand", 'Seat = the seat in front',
          'Bag = a bag', 'Balloon = a balloon', 'Hat = a hat', 'Map = a map', 'Umbrella = an umbrella']),
        list('tramsaw', 'Saw', 'thing they saw', 'saw {}', "didn't see {}", ['Castle = a castle', 'Cat = a cat', 'Viewpoint = a viewpoint', 'Washing = washing on a line', 'River = the river',
          'Busker = a street musician', 'Parrot = a parrot', 'Mural = a mural', 'Kite = a kite', 'Ship = a big ship']),
        list('tramsnack', 'Snack', 'snack', 'ate {}', "didn't eat {}", ['Custard tart = a custard tart', 'Orange = an orange', 'Bread roll = a bread roll', 'Sardine sandwich = a sardine sandwich', 'Toastie = a cheese toastie',
          'Doughnut = a doughnut', 'Ice lolly = an ice lolly', 'Peach = a peach', 'Biscuit = a biscuit', 'Rice pudding = rice pudding']),
      ] }));

    S.push(story({ id: 'surflesson', group: G2, title: 'The Surf Lesson',
      intro: n => `${Cap(WORDS[n])} children had their first surf lesson on a wide sandy beach in Portugal.`,
      anchor: count({ id: 'waves', name: 'Stood up for', noun: 'time', start: 3, step: 1, fmt: v => v + ' secs', who: 'stood up for {} seconds', neg: "didn't stand up for {} seconds",
        less: 'fell off sooner than', more: 'stayed up longer than', by: d => `stayed up ${WORDS[d]} second${s_(d)} longer than` }),
      lists: [
        list('surfboard', 'Blamed', 'excuse for falling off', 'blamed {} for falling off', 'didn\'t blame {} for falling off', ['Big wave = a big wave', 'Nosy fish = a nosy fish', 'Sudden sneeze = a sudden sneeze', 'Itchy nose = an itchy nose', 'Slippery foot = a slippery foot',
          'Rude gull = a rude gull', 'Wobbly knee = a wobbly knee', 'Loud noise = a loud noise', 'Wonky board = a wonky board', 'Teacher = a teacher']),
        list('wetsuit', 'Tipped water from', 'thing full of water', 'tipped water out of {}', 'didn\'t tip water out of {}', ['Ear = an ear', 'Sleeve = a sleeve', 'Swimming cap = a swimming cap', 'Sock = a sock', 'Pocket = a pocket',
          'Hood = a hood', 'Shoe = a shoe', 'Rucksack = a rucksack', 'Lunch box = a lunch box', 'Bucket = a bucket']),
        list('surfsnack', 'Snack', 'snack', 'gobbled {}', "didn't gobble {}", ['Banana = a banana', 'Sandwich = a sandwich', 'Doughnut = a doughnut', 'Crisps = crisps', 'Apple = an apple',
          'Flapjack = a flapjack', 'Orange slices = orange slices', 'Cereal bar = a cereal bar', 'Grapes = grapes', 'Pasty = a pasty']),
      ] }));

    S.push(story({ id: 'oliveharvest', group: G2, title: 'The Olive Harvest',
      intro: n => `${Cap(WORDS[n])} children spent a sunny autumn day helping to bring in the olives on a farm in the south of Spain.`,
      anchor: count({ id: 'olivebaskets', name: 'Baskets', noun: 'number of baskets', start: 2, step: 1, fmt: v => v + ' baskets', who: 'filled {} baskets', neg: "didn't fill {} baskets",
        less: 'filled fewer baskets than', more: 'filled more baskets than', by: d => `filled ${WORDS[d]} more basket${s_(d)} than` }),
      lists: [
        list('ohjob', 'Job', 'job', 'helped by {}', "didn't help by {}", ['Shaking = shaking branches', 'Nets = spreading nets', 'Sorting = sorting the fruit', 'Carrying = carrying crates', 'Ladder = holding a ladder',
          'Sweeping = sweeping up', 'Water = fetching water', 'Picnic = laying out the picnic', 'Tractor = riding on the tractor', 'Raking = raking up leaves']),
        list('ohhat', 'Shook olives over', 'one under the tree', 'shook olives over {}', 'didn\'t shake olives over {}', ['Uncle = an uncle', 'Sleeping dog = a sleeping dog', 'Farmer = a farmer', 'Donkey = a donkey', 'Straw hat = a straw hat',
          'Umbrella = an umbrella', 'Wheelbarrow = a wheelbarrow', 'Parked car = a parked car', 'Goat = a goat', 'Grandma = a grandma']),
        list('ohtasted', 'Tasted', 'thing they tasted', 'tasted {}', "didn't taste {}", ['Oil on bread = olive oil on bread', 'Green olives = green olives', 'Black olives = black olives', 'Orange juice = orange juice', 'Almonds = almonds',
          'Figs = figs', 'Cheese = cheese', 'Grapes = grapes', 'Melon = melon', 'Honey = honey']),
      ] }));

    S.push(story({ id: 'footballcamp', group: G2, title: 'The Football Camp',
      intro: n => `${Cap(WORDS[n])} children spent a week at a summer football camp in Spain, training every morning in the sunshine.`,
      anchor: count({ id: 'goals', name: 'Goals', noun: 'number of goals', start: 2, step: 1, fmt: v => v + ' goals', who: 'scored {} goals', neg: "didn't score {} goals",
        less: 'scored fewer goals than', more: 'scored more goals than', by: d => `scored ${WORDS[d]} more goal${s_(d)} than` }),
      lists: [
        list('fcbib', 'Celebrated with', 'goal celebration', 'celebrated with {}', 'didn\'t celebrate with {}', ['Robot dance = a robot dance', 'Cartwheel = a cartwheel', 'Knee slide = a knee slide', 'Big bow = a big bow', 'Star jump = a star jump',
          'Moonwalk = a moonwalk', 'Aeroplane run = an aeroplane run', 'Loud roar = a loud roar', 'Group hug = a group hug', 'Wiggle = a wiggle']),
        list('fcskill', 'Practised', 'skill', 'practised {}', "didn't practise {}", ['Dribbling = dribbling', 'Heading = heading', 'Passing = passing', 'Saving = saving', 'Shooting = shooting',
          'Tackling = tackling', 'Free kicks = free kicks', 'Throw-ins = throw-ins', 'Corners = corners', 'Keepy-uppies = keepy-uppies']),
        list('fcprize', 'Prize', 'prize', 'won {}', "didn't win {}", ['Medal = a medal', 'Ball = a ball', 'Cap = a cap', 'Certificate = a certificate', 'Trophy = a trophy',
          'Water bottle = a water bottle', 'Wristband = a wristband', 'Sticker book = a sticker book', 'Whistle = a whistle', 'Kit bag = a kit bag']),
      ] }));

    S.push(story({ id: 'whitevillages', group: G2, title: 'The White Villages', personName: 'Village', entity: 'village', entities: 'villages', copula: 'is', ownNames: true,
      names: ['Almendra', 'Benalto', 'Cerro Azul', 'Fuentesol', 'Hornillo', 'Mirasol', 'Olivar', 'Rocablanca', 'Torrecilla', 'Valdeluz'],
      intro: n => `${Cap(WORDS[n])} villages of little white houses cling to the hills of southern Spain, gleaming in the sun.`,
      anchor: count({ id: 'villagehouses', name: 'Houses', noun: 'number of houses', start: 20, step: 10, fmt: v => v + ' houses', who: 'holds {} houses', neg: "doesn't hold {} houses",
        less: 'has fewer houses than', more: 'has more houses than', by: d => `has ${d} more houses than`, subj: 'the village with {} houses' }),
      lists: [
        list('wvflowers', 'Flowers', 'flowers on the walls', 'grows {} on its walls', "doesn't grow {} on its walls", ['Geraniums = geraniums', 'Roses = roses', 'Jasmine = jasmine', 'Bougainvillea = bougainvillea', 'Ivy = ivy',
          'Lavender = lavender', 'Marigolds = marigolds', 'Daisies = daisies', 'Herbs = pots of herbs', 'Morning glory = morning glory'], 'the village with {} on its walls'),
        list('wvsits', 'Sits on', 'where it sits', 'sits on {}', "doesn't sit on {}", ['Hilltop = a hilltop', 'Cliff = a cliff', 'Valley floor = a valley floor', 'Lakeside = a lakeside', 'Ridge = a ridge',
          'Gorge = the edge of a gorge', 'Riverbank = a riverbank', 'Mountain pass = a mountain pass', 'Crag = a rocky crag', 'Bay = a sandy bay'], 'the village on {}'),
        list('wvknown', 'Famous for', 'what it is famous for', 'is famous for {}', "isn't famous for {}", ['Almonds = almonds', 'Cheese = cheese', 'Oranges = oranges', 'Pottery = pottery', 'Ham = ham',
          'Honey = honey', 'Baskets = baskets', 'Lace = lace', 'Figs = figs', 'Chestnuts = chestnuts'], 'the village famous for {}'),
      ] }));

    S.push(story({ id: 'wavyhouses', group: G2, title: 'The Wavy Houses', personName: 'House', entity: 'house', entities: 'houses', copula: 'is', ownNames: true,
      names: ['Bubble House', 'Coral House', 'Dune House', 'Eggshell House', 'Fizz House', 'Jelly House', 'Marble House', 'Pebble House', 'Sandcastle House', 'Wave House'],
      intro: n => `${Cap(WORDS[n])} houses in Barcelona have no straight lines at all: wavy walls, twisty chimneys and roofs that sparkle.`,
      anchor: count({ id: 'chimneys', name: 'Chimneys', noun: 'number of chimneys', start: 2, step: 1, fmt: v => v + ' chimneys', who: 'boasts {} chimneys', neg: "doesn't boast {} chimneys",
        less: 'has fewer chimneys than', more: 'has more chimneys than', by: d => `has ${WORDS[d]} more chimney${s_(d)} than`, subj: 'the house with {} chimneys' }),
      lists: [
        list('whroof', 'Roof', 'roof', 'wears a roof of {}', "doesn't wear a roof of {}", ['Blue tiles = blue tiles', 'Green scales = green scales', 'Rainbow mosaic = rainbow mosaic', 'Gold tiles = gold tiles', 'Broken plates = broken plates',
          'Silver discs = silver discs', 'Red waves = red waves', 'Purple bumps = purple bumps', 'Orange stripes = orange stripes', 'Pink shells = pink shells'], 'the house with a roof of {}'),
        list('whdecor', 'Decoration', 'decoration', 'shows off {}', "doesn't show off {}", ['Lizard = a lizard', 'Dragon = a dragon', 'Mushrooms = mushrooms', 'Snail = a snail', 'Butterflies = butterflies',
          'Sunflowers = sunflowers', 'Masks = masks', 'Spirals = spirals', 'Fish = a fish', 'Owl = an owl'], 'the house decorated with {}'),
        list('whnext', 'Next to', 'what it is next to', 'stands next to {}', "doesn't stand next to {}", ['Park = a park', 'Market = a market', 'School = a school', 'Bakery = a bakery', 'Library = a library',
          'Toy shop = a toy shop', 'Cinema = a cinema', 'Swimming pool = a swimming pool', 'Station = a station', 'Bookshop = a bookshop'], 'the house next to {}'),
      ] }));

    S.push(story({ id: 'corkharvesters', group: G2, title: 'The Cork Harvesters', personName: 'Harvester', entity: 'harvester', entities: 'harvesters',
      intro: n => `${Cap(WORDS[n])} harvesters worked in the cork oak forests of Portugal, carefully peeling the thick bark, which grows back again.`,
      anchor: count({ id: 'corktrees', name: 'Trees', noun: 'number of trees', start: 10, step: 5, fmt: v => v + ' trees', who: 'stripped {} trees', neg: "didn't strip {} trees",
        less: 'stripped fewer trees than', more: 'stripped more trees than', by: d => `stripped ${d} more trees than` }),
      lists: [
        list('chtruck', 'Donkeys fond of', 'donkey\'s hobby', 'owned donkeys fond of {}', 'didn\'t own donkeys fond of {}', ['Eating hats', 'Sitting down', 'Loud singing', 'Untying knots', 'Paddling',
          'Chasing hens', 'Hiding', 'Rolling in mud', 'Opening gates', 'Stealing socks']),
        list('chmadeinto', 'Bark sent for', 'what the cork became', 'sent bark off for {}', "didn't send bark off for {}", ['Stoppers = bottle stoppers', 'Notice boards = notice boards', 'Floor tiles = floor tiles', 'Shoe soles = shoe soles', 'Coasters = coasters',
          'Fishing floats = fishing floats', 'Yoga mats = yoga mats', 'Shuttlecocks = shuttlecocks', 'Handbags = handbags', 'Dartboards = dartboards']),
        list('chlunch', 'Signalled with', 'signal', 'signalled with {}', 'didn\'t signal with {}', ['Whistle = a whistle', 'Red flag = a red flag', 'Loud song = a loud song', 'Cowbell = a cowbell', 'Mirror = a mirror',
          'Drum = a drum', 'Trumpet = a trumpet', 'Tin can = a tin can', 'Owl hoot = an owl hoot', 'Kite = a kite']),
      ] }));

    S.push(story({ id: 'paellacooks', group: G2, title: 'The Paella Cooks', personName: 'Cook', entity: 'cook', entities: 'cooks',
      intro: n => `${Cap(WORDS[n])} cooks in Valencia made paella, a golden rice dish, in wide flat pans over open fires.`,
      anchor: count({ id: 'paellapans', name: 'Pans', noun: 'number of pans', start: 2, step: 1, fmt: v => v + ' pans', who: 'cooked {} pans', neg: "didn't cook {} pans",
        less: 'cooked fewer pans than', more: 'cooked more pans than', by: d => `cooked ${WORDS[d]} more pan${s_(d)} than` }),
      lists: [
        list('pckind', 'Paella', 'kind of paella', 'made {} paella', "didn't make {} paella", ['Seafood = seafood', 'Chicken = chicken', 'Vegetable = vegetable', 'Black = black', 'Duck = duck',
          'Mushroom = mushroom', 'Pork = pork', 'Bean = bean', 'Pepper = pepper', 'Artichoke = artichoke'], 'the cook who made {} paella'),
        list('pcpan', 'Stirred with', 'stirrer', 'stirred with {}', 'didn\'t stir with {}', ['Clean oar = a clean oar', 'Garden spade = a garden spade', 'Giant spoon = a giant spoon', 'Broom handle = a broom handle', 'Hockey stick = a hockey stick',
          'Walking stick = a walking stick', 'Cricket bat = a cricket bat', 'Clean rake = a clean rake', 'Snow shovel = a snow shovel', 'Tennis racket = a tennis racket']),
        list('pcfed', 'Cooked for', 'who they cooked for', 'fed {}', "didn't feed {}", ['Wedding = a wedding party', 'Beach party = a beach party', 'School = a school', 'Market = a market crowd', 'Football team = a football team',
          'Family = a family lunch', 'Sports club = a sports club', 'Office = an office', 'Hikers = a group of hikers', 'Boat crew = a boat crew']),
      ] }));

    S.push(story({ id: 'orangepickers', group: G2, title: 'The Orange Pickers', personName: 'Picker', entity: 'picker', entities: 'pickers',
      intro: n => `${Cap(WORDS[n])} pickers spent a winter's day gathering oranges in the groves of eastern Spain.`,
      anchor: count({ id: 'crates', name: 'Crates', noun: 'number of crates', start: 10, step: 5, fmt: v => v + ' crates', who: 'filled {} crates', neg: "didn't fill {} crates",
        less: 'filled fewer crates than', more: 'filled more crates than', by: d => `filled ${d} more crates than` }),
      lists: [
        list('opladder', 'Made from peel', 'thing made from peel', 'turned orange peel into {}', 'didn\'t turn orange peel into {}', ['Curly moustache = a curly moustache', 'Crown = a crown', 'Set of teeth = a set of teeth', 'Bracelet = a bracelet', 'Tiny boat = a tiny boat',
          'Flower = a flower', 'Elephant = an elephant', 'Star = a star', 'Pair of glasses = a pair of glasses', 'Bow tie = a bow tie']),
        list('opfor', 'Packed for', 'where the oranges went', 'packed fruit for {}', "didn't pack fruit for {}", ['Juice = a juice bar', 'Market = a market', 'Marmalade = a marmalade maker', 'Abroad = a shop abroad', 'School = a school',
          'Cafe = a cafe', 'Cake maker = a cake maker', 'Lolly factory = an ice lolly factory', 'Hotel = a hotel', 'Sweet shop = a sweet shop']),
        list('opwore', 'Napped in', 'napping place', 'napped in {}', 'didn\'t nap in {}', ['Wheelbarrow = a wheelbarrow', 'Hammock = a hammock', 'Empty crate = an empty crate', 'Tractor seat = a tractor seat', 'Haystack = a haystack',
          'Shady ditch = a shady ditch', 'Tool shed = a tool shed', 'Deckchair = a deckchair', 'Cart = a cart', 'Tent = a tent']),
      ] }));

    // ---------- Greece and the Balkans (21-30) ----------
    const G3 = 'Greece and the Balkans';

    S.push(story({ id: 'ancienttheatre', group: G3, title: 'The Ancient Theatre',
      intro: n => `${Cap(WORDS[n])} children visited an ancient stone theatre in Greece, where even a whisper on the stage can be heard from the top row.`,
      anchor: count({ id: 'songs', name: 'Songs', noun: 'number of songs', start: 2, step: 1, fmt: v => v + ' songs', who: 'sang {} songs', neg: "didn't sing {} songs",
        less: 'sang fewer songs than', more: 'sang more songs than', by: d => `sang ${WORDS[d]} more song${s_(d)} than` }),
      lists: [
        list('atspot', 'Climbed to', 'spot', 'climbed to {}', "didn't climb to {}", ['Top row = the top row', 'Middle row = the middle row', 'Front row = the front row', 'Stage = the stage', 'Highest step = the highest step',
          'Lowest step = the lowest step', 'Shady step = a shady step', 'Sunny step = a sunny step', 'Corner seat = a corner seat', 'Flat stone = a big flat stone']),
        list('atperformed', 'Tried out', 'performance', 'tried out {}', "didn't try out {}", ['Poem = a poem', 'Joke = a joke', 'Dance = a dance', 'Magic trick = a magic trick', 'Cartwheel = a cartwheel',
          'Tongue twister = a tongue twister', 'Riddle = a riddle', 'Clapping rhyme = a clapping rhyme', 'Whistled tune = a whistled tune', 'Animal noise = an animal noise']),
        list('atbrought', 'Heard', 'sound from far away', 'heard {} from far away', 'didn\'t hear {} from far away', ['Whisper = a whisper', 'Tummy rumble = a tummy rumble', 'Dropped coin = a dropped coin', 'Sneeze = a sneeze', 'Rustling packet = a rustling packet',
          'Yawn = a yawn', 'Giggle = a giggle', 'Ticking watch = a ticking watch', 'Hiccup = a hiccup', 'Squeaky shoe = a squeaky shoe']),
      ] }));

    S.push(story({ id: 'waterfalllakes', group: G3, title: 'The Waterfall Lakes',
      intro: n => `${Cap(WORDS[n])} children walked round a string of clear green lakes in Croatia, joined together by tumbling waterfalls.`,
      anchor: count({ id: 'waterfalls', name: 'Waterfalls', noun: 'number of waterfalls', start: 3, step: 1, fmt: v => v + ' waterfalls', who: 'counted {} waterfalls', neg: "didn't count {} waterfalls",
        less: 'counted fewer waterfalls than', more: 'counted more waterfalls than', by: d => `counted ${WORDS[d]} more waterfall${s_(d)} than` }),
      lists: [
        list('wlspotted', 'Spotted', 'creature', 'spotted {}', "didn't spot {}", ['Trout = a trout', 'Duck = a duck', 'Dragonfly = a dragonfly', 'Heron = a heron', 'Frog = a frog',
          'Kingfisher = a kingfisher', 'Butterfly = a butterfly', 'Woodpecker = a woodpecker', 'Lizard = a lizard', 'Snail = a snail']),
        list('wlpath', 'Walked along', 'path', 'walked along {}', "didn't walk along {}", ['Boardwalk = a boardwalk', 'Forest path = a forest path', 'Wooden bridge = a wooden bridge', 'Stepping stones = stepping stones', 'Lakeshore = the lakeshore',
          'Cliff path = a cliff path', 'Gravel track = a gravel track', 'Muddy trail = a muddy trail', 'Rope bridge = a rope bridge', 'Stone steps = stone steps']),
        list('wlsnack', 'Snack', 'snack', 'nibbled {}', "didn't nibble {}", ['Pastry = a pastry', 'Apple = an apple', 'Cheese roll = a cheese roll', 'Fig = a fig', 'Pear = a pear',
          'Walnut cake = walnut cake', 'Pretzel = a pretzel', 'Corn cob = a corn cob', 'Plum = a plum', 'Sandwich = a sandwich']),
      ] }));

    S.push(story({ id: 'oldtownwalls', group: G3, title: 'The Old Town Walls',
      intro: n => `${Cap(WORDS[n])} children walked all the way round the high stone walls of an old town on the Croatian coast, keeping a look-out for cats.`,
      anchor: count({ id: 'cats', name: 'Cats', noun: 'number of cats', start: 3, step: 1, fmt: v => v + ' cats', who: 'spotted {} cats', neg: "didn't spot {} cats",
        less: 'spotted fewer cats than', more: 'spotted more cats than', by: d => `spotted ${WORDS[d]} more cat${s_(d)} than` }),
      lists: [
        list('owhat', 'Guarded against', 'pretend enemy', 'stood guard against {}', 'didn\'t stand guard against {}', ['Pirates', 'Giant gulls', 'Sandwich thieves', 'Dragons', 'Sea monsters',
          'Big brothers', 'Angry geese', 'Robots', 'Trolls', 'Maths teachers']),
        list('owview', 'Looked down on', 'view', 'looked down on {}', "didn't look down on {}", ['Ferry = a ferry', 'Harbour = the harbour', 'Kayaks = kayaks', 'Market = a market', 'Rooftops = orange rooftops',
          'Washing = washing lines', 'Swimmers = swimmers', 'Island = an island', 'Cable car = a cable car', 'Sailing boats = sailing boats']),
        list('owicecream', 'Ice cream', 'ice cream', 'licked {} ice cream', "didn't lick {} ice cream", ['Lemon = a lemon', 'Strawberry = a strawberry', 'Chocolate = a chocolate', 'Pistachio = a pistachio', 'Vanilla = a vanilla',
          'Mint = a mint', 'Mango = a mango', 'Cherry = a cherry', 'Fig = a fig', 'Coconut = a coconut'], 'the child with {} ice cream'),
      ] }));

    S.push(story({ id: 'sailinglesson', group: G3, title: 'The Sailing Lesson',
      intro: n => `${Cap(WORDS[n])} children had a sailing lesson in little dinghies in a sheltered bay on a Greek island.`,
      anchor: count({ id: 'knots', name: 'Knots', noun: 'number of knots', start: 2, step: 1, fmt: v => v + ' knots', who: 'tied {} knots', neg: "didn't tie {} knots",
        less: 'tied fewer knots than', more: 'tied more knots than', by: d => `tied ${WORDS[d]} more knot${s_(d)} than` }),
      lists: [
        list('slsail', 'Knots like', 'knot shape', 'made knots shaped like {}', 'didn\'t make knots shaped like {}', ['Pretzel = a pretzel', 'Bow tie = a bow tie', 'Bird\'s nest = a bird\'s nest', 'Butterfly = a butterfly', 'Doughnut = a doughnut',
          'Bunch of grapes = a bunch of grapes', 'Moustache = a moustache', 'Cauliflower = a cauliflower', 'Sausage dog = a sausage dog', 'Teapot = a teapot']),
        list('sljob', 'Job', 'job', 'took a turn at {}', "didn't take a turn at {}", ['Steering = steering', 'Ropes = pulling ropes', 'Bailing = bailing water', 'Lookout = keeping lookout', 'Map = reading the map',
          'Tying up = tying up at the jetty', 'Paddling = paddling', 'Fending off = fending off', 'Compass = reading the compass', 'Anchor = dropping the anchor']),
        list('slsaw', 'Saw', 'sea creature', 'saw {}', "didn't see {}", ['Dolphin = a dolphin', 'Turtle = a turtle', 'Flying fish = a flying fish', 'Seagull = a seagull', 'Octopus = an octopus',
          'Jellyfish = a jellyfish', 'Starfish = a starfish', 'Cormorant = a cormorant', 'Seal = a seal', 'Crab = a crab']),
      ] }));

    S.push(story({ id: 'beefarm', group: G3, title: 'The Bee Farm',
      intro: n => `${Cap(WORDS[n])} children visited a bee farm in Slovenia, where the front of every hive is painted with a little picture.`,
      anchor: count({ id: 'honeys', name: 'Honeys', noun: 'number of honeys', start: 2, step: 1, fmt: v => v + ' honeys', who: 'tasted {} honeys', neg: "didn't taste {} honeys",
        less: 'tasted fewer honeys than', more: 'tasted more honeys than', by: d => `tasted ${WORDS[d]} more hone${d > 1 ? 'ys' : 'y'} than` }),
      lists: [
        list('bfhive', 'Hive picture', 'picture on their favourite hive', 'admired a hive painted with {}', "didn't admire a hive painted with {}", ['Fox = a fox', 'Cockerel = a cockerel', 'Horse and cart = a horse and cart', 'Flowers = flowers', 'Bear = a bear',
          'Hare = a hare', 'Windmill = a windmill', 'Fiddler = a fiddler', 'Deer = a deer', 'Cat = a cat']),
        list('bfwore', 'Put on', 'thing they put on', 'put on {}', "didn't put on {}", ['Veil hat = a veil hat', 'Gloves = gloves', 'White suit = a white suit', 'Wellies = wellies', 'Overalls = overalls',
          'Apron = an apron', 'Goggles = goggles', 'Mesh jacket = a mesh jacket', 'Sun hat = a sun hat', 'Long socks = long socks']),
        list('bfmade', 'Made', 'thing they made', 'made {}', "didn't make {}", ['Candle = a beeswax candle', 'Spice cake = a spice cake', 'Pot label = a pot label', 'Bee badge = a bee badge', 'Lip balm = lip balm',
          'Wax crayon = a wax crayon', 'Postcard = a postcard', 'Bookmark = a bookmark', 'Bee mask = a bee mask', 'Paper flower = a paper flower']),
      ] }));

    S.push(story({ id: 'seacaves', group: G3, title: 'The Sea Caves', personName: 'Cave', entity: 'cave', entities: 'caves', copula: 'is', ownNames: true,
      names: ['Amber Cave', 'Coral Cave', 'Echo Cave', 'Lantern Cave', 'Mermaid Cave', 'Needle Cave', 'Pearl Cave', 'Sapphire Cave', 'Thunder Cave', 'Whisper Cave'],
      intro: n => `${Cap(WORDS[n])} sea caves are hidden in the cliffs of a Greek island, where sunlight makes the water inside glow.`,
      anchor: count({ id: 'cavelength', name: 'Length', noun: 'length', start: 20, step: 10, fmt: v => v + ' m', who: 'runs {} metres into the cliff', neg: "doesn't run {} metres into the cliff",
        less: 'is shorter than', more: 'is longer than', by: d => `is ${d} metres longer than`, subj: 'the cave that runs {} metres into the cliff' }),
      lists: [
        list('scwater', 'Water', 'colour of the water', 'glows with {} water', "doesn't glow with {} water", ['Blue = blue', 'Green = green', 'Silver = silver', 'Dark = dark', 'Turquoise = turquoise',
          'Clear = clear', 'Milky = milky', 'Golden = golden', 'Purple = purple', 'Glittering = glittering'], 'the cave with {} water'),
        list('screach', 'Reached by', 'way in', 'can be reached by {}', "can't be reached by {}", ['Rowing boat = rowing boat', 'Swimming = swimming', 'Cliff path = a cliff path', 'Motor boat = motor boat', 'Kayak = kayak',
          'Paddleboard = paddleboard', 'Ladder = a ladder', 'Rope = a rope', 'Glass boat = glass-bottomed boat', 'Snorkelling = snorkelling'], 'the cave reached by {}'),
        list('schome', 'Home to', 'what lives there', 'is home to {}', "isn't home to {}", ['Bats = bats', 'Seals = seals', 'Crabs = crabs', 'Swallows = swallows', 'Starfish = starfish',
          'Octopus = an octopus', 'Sea urchins = sea urchins', 'Pigeons = pigeons', 'Lobsters = lobsters', 'Little fish = little fish'], 'the cave that is home to {}'),
      ] }));

    S.push(story({ id: 'stonebridges', group: G3, title: 'The Stone Bridges', personName: 'Bridge', entity: 'bridge', entities: 'bridges', copula: 'is', ownNames: true,
      names: ['Almond Bridge', 'Bell Bridge', 'Cobble Bridge', 'Fern Bridge', 'Hollow Bridge', 'Juniper Bridge', 'Moss Bridge', 'Pine Bridge', 'Swallow Bridge', 'Violet Bridge'],
      intro: n => `${Cap(WORDS[n])} old stone bridges curve over rivers and gorges in the hills of the Balkans, each built hundreds of years ago.`,
      anchor: count({ id: 'arches', name: 'Arches', noun: 'number of arches', start: 2, step: 1, fmt: v => v + ' arches', who: 'stands on {} arches', neg: "doesn't stand on {} arches",
        less: 'has fewer arches than', more: 'has more arches than', by: d => `has ${WORDS[d]} more arch${d > 1 ? 'es' : ''} than`, subj: 'the bridge on {} arches' }),
      lists: [
        list('sbcrosses', 'Crosses', 'what it crosses', 'spans {}', "doesn't span {}", ['River = a river', 'Gorge = a gorge', 'Stream = a stream', 'Dry valley = a dry valley', 'Canal = a canal',
          'Ravine = a ravine', 'Lake inlet = a lake inlet', 'Road = a road', 'Railway = a railway', 'Marsh = a marsh'], 'the bridge over {}'),
        list('sbbeside', 'Beside', 'what it is beside', 'sits beside {}', "doesn't sit beside {}", ['Mill = a mill', 'Cafe = a cafe', 'Market = a market', 'Forest = a forest', 'Old tower = an old tower',
          'Orchard = an orchard', 'Village = a village', 'Campsite = a campsite', 'Bakery = a bakery', 'Beach = a beach'], 'the bridge beside {}'),
        list('sbcrossed', 'Crossed by', 'who crosses it', 'is crossed by {}', "isn't crossed by {}", ['Walkers = walkers', 'Donkeys = donkeys', 'Bikes = bikes', 'Sheep = sheep', 'Goats = goats',
          'Horses = horses', 'Cats = cats', 'Cows = cows', 'Market carts = market carts', 'Ducks = ducks'], 'the bridge crossed by {}'),
      ] }));

    S.push(story({ id: 'olivepressers', group: G3, title: 'The Olive Oil Pressers', personName: 'Presser', entity: 'presser', entities: 'pressers',
      intro: n => `${Cap(WORDS[n])} pressers on the island of Crete crushed the autumn olives and turned them into golden oil.`,
      anchor: count({ id: 'oilbottles', name: 'Bottles', noun: 'number of bottles', start: 20, step: 10, fmt: v => v + ' bottles', who: 'filled {} bottles', neg: "didn't fill {} bottles",
        less: 'filled fewer bottles than', more: 'filled more bottles than', by: d => `filled ${d} more bottles than` }),
      lists: [
        list('opolives', 'Olives', 'olives', 'pressed {} olives', "didn't press {} olives", ['Green = green', 'Black = black', 'Purple = purple', 'Mixed = mixed', 'Small = small',
          'Big = big', 'Wild = wild', 'Shiny = shiny', 'Wrinkly = wrinkly', 'Early = early'], 'the presser who pressed {} olives'),
        list('oppress', 'Stopped work for', 'reason to stop', 'stopped work for {}', 'didn\'t stop work for {}', ['Loose goat = a loose goat', 'Long lunch = a long lunch', 'Thunderstorm = a thunderstorm', 'Lost shoe = a lost shoe', 'Cheeky bird = a cheeky bird',
          'Old friend = an old friend', 'Football match = a football match', 'Birthday cake = a birthday cake', 'Sleepy cat = a sleepy cat', 'Good story = a good story']),
        list('opsold', 'Sold at', 'where they sold oil', 'sold oil at {}', "didn't sell oil at {}", ['Market = a market', 'Shop = a shop', 'Farm gate = the farm gate', 'Festival = a festival', 'Harbour = the harbour',
          'Cafe = a cafe', 'Bakery = a bakery', 'Hotel = a hotel', 'Roadside stall = a roadside stall', 'School fair = a school fair']),
      ] }));

    S.push(story({ id: 'lifeguards', group: G3, title: 'The Lifeguards', personName: 'Lifeguard', entity: 'lifeguard', entities: 'lifeguards',
      intro: n => `${Cap(WORDS[n])} lifeguards kept watch over a busy beach in Greece on a hot summer's day.`,
      anchor: count({ id: 'swimmers', name: 'Swimmers', noun: 'number of swimmers', start: 2, step: 1, fmt: v => v + ' swimmers', who: 'helped {} swimmers', neg: "didn't help {} swimmers",
        less: 'helped fewer swimmers than', more: 'helped more swimmers than', by: d => `helped ${WORDS[d]} more swimmer${s_(d)} than` }),
      lists: [
        list('lgtower', 'Spoke kindly to', 'one who needed telling', 'spoke kindly to {}', 'didn\'t speak kindly to {}', ['Sand thrower = a sand thrower', 'Greedy gull = a greedy gull', 'Naughty dog = a naughty dog', 'Loud singer = a loud singer', 'Cheeky toddler = a cheeky toddler',
          'Hungry goat = a hungry goat', 'Sandwich thief = a sandwich thief', 'Grumpy grandad = a grumpy grandad', 'Water squirter = a water squirter', 'Nosy donkey = a nosy donkey']),
        list('lgkit', 'Carried', 'rescue kit', 'carried {}', "didn't carry {}", ['Float = a float', 'Board = a board', 'Whistle = a whistle', 'Rope = a rope', 'Megaphone = a megaphone',
          'First aid kit = a first aid kit', 'Flag = a flag', 'Binoculars = binoculars', 'Life ring = a life ring', 'Radio = a radio']),
        list('lgsaw', 'Spotted', 'thing they spotted', 'spotted {}', "didn't spot {}", ['Jellyfish = a jellyfish', 'Dolphin = a dolphin', 'Lost hat = a lost hat', 'Lilo = a lilo', 'Flamingo = an inflatable flamingo',
          'Crab = a crab', 'Kite = a kite', 'Sandcastle = a sandcastle', 'Beach ball = a beach ball', 'Turtle = a turtle']),
      ] }));

    S.push(story({ id: 'archaeologists', group: G3, title: 'The Archaeologists', personName: 'Digger', entity: 'archaeologist', entities: 'archaeologists',
      intro: n => `${Cap(WORDS[n])} archaeologists spent a summer digging carefully through the remains of an ancient Greek town.`,
      anchor: count({ id: 'pots', name: 'Depth', noun: 'depth', start: 40, step: 20, fmt: v => v + ' cm', who: 'reached {} centimetres down', neg: "didn't reach {} centimetres down",
        less: 'stopped higher up than', more: 'went deeper than', by: d => `went ${d} centimetres deeper than` }),
      lists: [
        list('arfound', 'Dug up', 'other find', 'dug up {}', "didn't dig up {}", ['Coin = a coin', 'Tile = a tile', 'Bead = a bead', 'Oil lamp = an oil lamp', 'Ring = a ring',
          'Comb = a comb', 'Spoon = a spoon', 'Hairpin = a hairpin', 'Toy horse = a toy horse', 'Whistle = a clay whistle']),
        list('artool', 'Tool', 'tool', 'worked with {}', "didn't work with {}", ['Trowel = a trowel', 'Brush = a brush', 'Sieve = a sieve', 'Bucket = a bucket', 'Spade = a spade',
          'Tape measure = a tape measure', 'Pick = a pick', 'Notebook = a notebook', 'Camera = a camera', 'Wheelbarrow = a wheelbarrow']),
        list('arhat', 'Not treasure', 'thing that was not treasure', 'mistook {} for treasure', 'didn\'t mistake {} for treasure', ['Bottle top = a bottle top', 'Yoghurt lid = a yoghurt lid', 'Toy car = a toy car', 'Dog\'s bone = a dog\'s bone', 'Old button = an old button',
          'Sweet wrapper = a sweet wrapper', 'Golf ball = a golf ball', 'Paper clip = a paper clip', 'Door knob = a door knob', 'Biscuit tin = a biscuit tin']),
      ] }));

    // ---------- Central Europe (31-40) ----------
    const G4 = 'Central Europe';

    S.push(story({ id: 'saltmine', group: G4, title: 'The Salt Mine',
      intro: n => `${Cap(WORDS[n])} children went deep underground into an old salt mine in Poland, where miners once carved statues out of the salt. Then they had a go at carving too.`,
      anchor: count({ id: 'carvings', name: 'Depth', noun: 'depth', start: 60, step: 10, fmt: v => v + ' m', who: 'went {} metres underground', neg: "didn't go {} metres underground",
        less: 'stayed higher up than', more: 'went deeper than', by: d => `went ${d} metres deeper than` }),
      lists: [
        list('smliked', 'Liked best', 'favourite carving', 'loved {} best', "didn't love {} best", ['Dragon = the dragon', 'King = the king', 'Dwarf = the dwarf', 'Horse = the horse', 'Queen = the queen',
          'Mermaid = the mermaid', 'Castle = the castle', 'Owl = the owl', 'Bear = the bear', 'Crown = the crown']),
        list('smwore', 'Lost in a tunnel', 'thing lost', 'lost {} in a tunnel', 'didn\'t lose {} in a tunnel', ['Glove = a glove', 'Left boot = a left boot', 'Map = a map', 'Sandwich = a sandwich', 'Hair clip = a hair clip',
          'Ticket = a ticket', 'Bobble hat = a bobble hat', 'Toy mouse = a toy mouse', 'Toffee = a toffee', 'Scarf = a scarf']),
        list('smtookhome', 'Carved', 'salt model', 'carved {} out of salt', 'didn\'t carve {} out of salt', ['Tiny shoe = a tiny shoe', 'Teapot = a teapot', 'Rabbit = a rabbit', 'Snowman = a snowman', 'Giant nose = a giant nose',
          'Toothbrush = a toothbrush', 'Banana = a banana', 'Guitar = a guitar', 'Robot = a robot', 'Spoon = a spoon']),
      ] }));

    S.push(story({ id: 'bronzedwarfs', group: G4, title: 'The Little Bronze Dwarfs',
      intro: n => `${Cap(WORDS[n])} children hunted for the hundreds of little bronze dwarf statues hidden around the streets of Wroclaw in Poland.`,
      anchor: count({ id: 'dwarfs', name: 'Dwarfs', noun: 'number of dwarfs', start: 3, step: 1, fmt: v => v + ' dwarfs', who: 'found {} dwarfs', neg: "didn't find {} dwarfs",
        less: 'found fewer dwarfs than', more: 'found more dwarfs than', by: d => `found ${WORDS[d]} more dwarf${s_(d)} than` }),
      lists: [
        list('bdfav', 'Favourite dwarf', 'favourite dwarf', 'photographed a dwarf {}', "didn't photograph a dwarf {}", ['Fishing = fishing', 'Reading = reading', 'Sleeping = sleeping', 'Washing = washing clothes', 'Painting = painting',
          'Riding a bike = riding a bike', 'Pushing a cart = pushing a cart', 'Fiddle = playing a fiddle', 'Ladder = carrying a ladder', 'Eating = eating lunch']),
        list('bdmap', 'Left for a dwarf', 'present for a dwarf', 'left {} for a dwarf', 'didn\'t leave {} for a dwarf', ['Acorn = an acorn', 'Tiny scarf = a tiny scarf', 'Shiny button = a shiny button', 'Daisy = a daisy', 'Thimble = a thimble',
          'Matchbox bed = a matchbox bed', 'Paper boat = a paper boat', 'Pebble = a pebble', 'Love letter = a love letter', 'Birthday card = a birthday card']),
        list('bdsnack', 'Snack', 'snack', 'munched {}', "didn't munch {}", ['Pretzel ring = a pretzel ring', 'Doughnut = a doughnut', 'Dumpling = a dumpling', 'Apple = an apple', 'Waffle = a waffle',
          'Pancake = a pancake', 'Cheese roll = a cheese roll', 'Bagel = a bagel', 'Gingerbread = gingerbread', 'Ice lolly = an ice lolly']),
      ] }));

    S.push(story({ id: 'puppettheatre', group: G4, title: 'The Puppet Theatre',
      intro: n => `${Cap(WORDS[n])} children spent a day at a puppet theatre in Prague, watching shows with wooden puppets on strings.`,
      anchor: count({ id: 'shows', name: 'Shows', noun: 'number of shows', start: 2, step: 1, fmt: v => v + ' shows', who: 'watched {} shows', neg: "didn't watch {} shows",
        less: 'watched fewer shows than', more: 'watched more shows than', by: d => `watched ${WORDS[d]} more show${s_(d)} than` }),
      lists: [
        list('ptfav', 'Cheered for', 'favourite puppet', 'cheered for {}', "didn't cheer for {}", ['Knight = the knight', 'Dragon = the dragon', 'Jester = the jester', 'Princess = the princess', 'Wizard = the wizard',
          'Clown = the clown', 'Little dog = the little dog', 'Baker = the baker', 'King = the king', 'Water sprite = the water sprite']),
        list('ptseat', 'Seat', 'seat', 'sat in {}', "didn't sit in {}", ['Front row = the front row', 'Balcony = the balcony', 'Box = a box', 'Back row = the back row', 'Middle row = the middle row',
          'Aisle seat = an aisle seat', 'Corner seat = a corner seat', "Lap = a grown-up's lap", 'Window seat = a window seat', 'Gallery = the gallery']),
        list('ptmade', 'Made', 'puppet they made', 'made {}', "didn't make {}", ['Sock puppet = a sock puppet', 'Finger puppet = a finger puppet', 'Paper puppet = a paper puppet', 'String puppet = a string puppet', 'Shadow puppet = a shadow puppet',
          'Glove puppet = a glove puppet', 'Spoon puppet = a spoon puppet', 'Paper crown = a paper crown', 'Mask = a mask', 'Ticket = a pretend ticket']),
      ] }));

    S.push(story({ id: 'icerink', group: G4, title: 'The Ice Rink in the Park',
      intro: n => `${Cap(WORDS[n])} children went skating on a huge open-air ice rink in a park in Budapest, beside a fairytale castle.`,
      anchor: count({ id: 'laps', name: 'Before falling', noun: 'time', start: 2, step: 1, fmt: v => v + ' mins', who: 'lasted {} minutes before falling over', neg: "didn't last {} minutes before falling over",
        less: 'fell over sooner than', more: 'stayed up longer than', by: d => `stayed up ${WORDS[d]} minute${s_(d)} longer than` }),
      lists: [
        list('irskates', 'Clung to', 'thing clung to', 'clung to {}', 'didn\'t cling to {}', ['Barrier = a barrier', 'Stranger\'s scarf = a stranger\'s scarf', 'Plastic seal = a plastic seal', 'Teacher = a teacher', 'Big brother = a big brother',
          'Snowman = a snowman', 'Lamp post = a lamp post', 'Hockey goal = a hockey goal', 'Fir tree = a fir tree', 'Litter bin = a litter bin']),
        list('irhat', 'Showed off', 'skating move', 'showed off {}', 'didn\'t show off {}', ['Wobbly spin = a wobbly spin', 'Backwards glide = a backwards glide', 'One-legged pose = a one-legged pose', 'Big jump = a big jump', 'Bunny hop = a bunny hop',
          'Slow twirl = a slow twirl', 'Speedy sprint = a speedy sprint', 'Elegant bow = an elegant bow', 'Zigzag = a zigzag', 'Bottom slide = a bottom slide']),
        list('irwarm', 'Warmed up with', 'warm treat', 'warmed up with {}', "didn't warm up with {}", ['Hot chocolate = hot chocolate', 'Chimney cake = a chimney cake', 'Soup = soup', 'Hot dog = a hot dog', 'Pancake = a pancake',
          'Chestnuts = roasted chestnuts', 'Apple juice = warm apple juice', 'Doughnut = a doughnut', 'Waffle = a waffle', 'Strudel = strudel']),
      ] }));

    S.push(story({ id: 'gingerbread', group: G4, title: 'The Gingerbread Workshop',
      intro: n => `${Cap(WORDS[n])} children joined a gingerbread workshop in Torun, a Polish town that has been baking gingerbread for hundreds of years.`,
      anchor: count({ id: 'biscuits', name: 'Biscuits', noun: 'number of biscuits', start: 3, step: 1, fmt: v => v + ' biscuits', who: 'iced {} biscuits', neg: "didn't ice {} biscuits",
        less: 'iced fewer biscuits than', more: 'iced more biscuits than', by: d => `iced ${WORDS[d]} more biscuit${s_(d)} than` }),
      lists: [
        list('gbshape', 'Shape', 'shape', 'cut out {}', "didn't cut out {}", ['Heart = a heart', 'Horse = a horse', 'Star = a star', 'House = a house', 'Bear = a bear',
          'Fish = a fish', 'Owl = an owl', 'Rocket = a rocket', 'Moon = a moon', 'Crown = a crown']),
        list('gbicing', 'Wrote in icing', 'icing message', 'wrote {} in icing', 'didn\'t write {} in icing', ['Eat me = "eat me"', 'For Gran = "for Gran"', 'Hands off = "hands off"', 'Yum yum = "yum yum"', 'Best biscuit = "best biscuit"',
          'Crumbly = "crumbly"', 'Share me = "share me"', 'Not for dogs = "not for dogs"', 'Nibble here = "nibble here"', 'Too good to eat = "too good to eat"']),
        list('gbtookhome', 'Took home', 'thing they took home', 'took home {}', "didn't take home {}", ['Cutter = a cutter', 'Tin = a tin', 'Apron = an apron', 'Recipe = a recipe', 'Rolling pin = a rolling pin',
          'Piping bag = a piping bag', 'Postcard = a postcard', 'Paper hat = a paper hat', 'Gift box = a gift box', 'Bookmark = a bookmark']),
      ] }));

    S.push(story({ id: 'townclocks', group: G4, title: 'The Town Clocks', personName: 'Clock', entity: 'clock', entities: 'clocks', copula: 'is', ownNames: true,
      names: ['Acorn Clock', 'Bramble Clock', 'Daisy Clock', 'Ember Clock', 'Fennel Clock', 'Hazel Clock', 'Juniper Clock', 'Maple Clock', 'Pepper Clock', 'Thistle Clock'],
      intro: n => `${Cap(WORDS[n])} old clocks in the towns of Central Europe put on a little show every hour, when carved figures come out and move about.`,
      anchor: count({ id: 'figures', name: 'Figures', noun: 'number of figures', start: 2, step: 1, fmt: v => v + ' figures', who: 'releases {} figures every hour', neg: "doesn't release {} figures every hour",
        less: 'has fewer figures than', more: 'has more figures than', by: d => `has ${WORDS[d]} more figure${s_(d)} than`, subj: 'the clock with {} figures' }),
      lists: [
        list('tcshows', 'Shows', 'what its show has', 'shows off {}', "doesn't show off {}", ['Knights = knights', 'Musicians = musicians', 'Dancing bear = a dancing bear', 'Animal parade = a parade of animals', 'Trumpeter = a trumpeter',
          'Sun and moon = a sun and moon', 'Baker = a baker', 'Dragon = a dragon', 'Juggler = a juggler', 'Rooster = a rooster'], 'the clock with {}'),
        list('tcpaint', 'Startles', 'who gets startled', 'startles {} at noon', 'doesn\'t startle {} at noon', ['Pigeons', 'Sleepy dogs', 'Tourists', 'Shopkeepers', 'Cats',
          'Students', 'Window cleaners', 'Grandads', 'Waiters', 'Geese'], 'the clock that startles {} at noon'),
        list('tcon', 'Sits on', 'building', 'sits on {}', "doesn't sit on {}", ['Tower = a tower', 'Town hall = a town hall', 'Gate = a gate', 'Bridge = a bridge', 'Market hall = a market hall',
          'School = a school', 'Library = a library', 'Station = a station', 'Old mill = an old mill', 'Hotel = a hotel'], 'the clock on {}'),
      ] }));

    S.push(story({ id: 'marketsquares', group: G4, title: 'The Market Squares', personName: 'Square', entity: 'square', entities: 'squares', copula: 'is', ownNames: true,
      names: ['Apple Square', 'Bell Square', 'Cherry Square', 'Dove Square', 'Fiddle Square', 'Lantern Square', 'Nutmeg Square', 'Oak Square', 'Plum Square', 'Rose Square'],
      intro: n => `${Cap(WORDS[n])} old market squares sit at the heart of towns in Central Europe, ringed by tall painted houses.`,
      anchor: count({ id: 'cafes', name: 'Cafes', noun: 'number of cafes', start: 3, step: 1, fmt: v => v + ' cafes', who: 'packs in {} cafes', neg: "doesn't pack in {} cafes",
        less: 'has fewer cafes than', more: 'has more cafes than', by: d => `has ${WORDS[d]} more cafe${s_(d)} than`, subj: 'the square with {} cafes' }),
      lists: [
        list('msknown', 'Famous for', 'what it is famous for', 'is famous for {}', "isn't famous for {}", ['Fountain = its fountain', 'Flower market = its flower market', 'Dragon statue = its dragon statue', 'Sundial = its sundial', 'Clock tower = its clock tower',
          'Bandstand = its bandstand', 'Old well = its old well', 'Carousel = its carousel', 'Horse statue = its horse statue', 'Chessboard = its giant chessboard'], 'the square famous for {}'),
        list('mshouses', 'Houses', 'colour of houses', 'shines with {} houses', "doesn't shine with {} houses", ['Pink = pink', 'Yellow = yellow', 'Mint = mint green', 'Cream = cream', 'Blue = blue',
          'Orange = orange', 'Peach = peach', 'Lilac = lilac', 'White = white', 'Striped = striped'], 'the square with {} houses'),
        list('msbusy', 'Busy with', 'what it is busy with', 'buzzes with {}', "doesn't buzz with {}", ['Pigeons = pigeons', 'Musicians = street musicians', 'Painters = painters', 'Jugglers = jugglers', 'Skateboarders = skateboarders',
          'Dog walkers = dog walkers', 'Tourists = tourists', 'Bubble blowers = bubble blowers', 'Dancers = dancers', 'Shoppers = shoppers'], 'the square busy with {}'),
      ] }));

    S.push(story({ id: 'horseriders', group: G4, title: 'The Horse Riders', personName: 'Rider', entity: 'rider', entities: 'riders',
      intro: n => `${Cap(WORDS[n])} riders put on a horse show on the wide grassy plains of Hungary, famous for their clever riding.`,
      anchor: count({ id: 'tricks', name: 'Tricks', noun: 'number of tricks', start: 2, step: 1, fmt: v => v + ' tricks', who: 'showed {} tricks', neg: "didn't show {} tricks",
        less: 'showed fewer tricks than', more: 'showed more tricks than', by: d => `showed ${WORDS[d]} more trick${s_(d)} than` }),
      lists: [
        list('hrhorse', 'Horse', 'colour of horse', 'rode {} horse', "didn't ride {} horse", ['Chestnut = a chestnut', 'Grey = a grey', 'Black = a black', 'White = a white', 'Bay = a bay',
          'Palomino = a palomino', 'Dun = a dun', 'Spotted = a spotted', 'Cream = a cream', 'Roan = a roan'], 'the rider on {} horse'),
        list('hrtrick', 'Best trick', 'best trick', 'wowed the crowd by {}', "didn't wow the crowd by {}", ['Standing = standing on two horses', 'Lying down = getting the horse to lie down', 'Whip = cracking a whip', 'Galloping = galloping flat out', 'Bowing = making the horse bow',
          'Jumping = jumping a fence', 'Sitting = getting the horse to sit', 'Backwards = riding backwards', 'Flag = waving a flag', 'Spinning = spinning in a circle']),
        list('hrhat', 'Blew kisses to', 'one who got a kiss', 'blew kisses to {}', 'didn\'t blow kisses to {}', ['Mayor = a mayor', 'Grandma = a grandma', 'TV camera = a tV camera', 'Scarecrow = a scarecrow', 'Judge = a judge',
          'Baby goat = a baby goat', 'Brass band = a brass band', 'Balloon seller = a balloon seller', 'Policeman = a policeman', 'Photographer = a photographer']),
      ] }));

    S.push(story({ id: 'glassblowers', group: G4, title: 'The Glass Blowers', personName: 'Blower', entity: 'glass blower', entities: 'glass blowers',
      intro: n => `${Cap(WORDS[n])} glass blowers in Bohemia spent the day shaping glowing hot glass into beautiful things.`,
      anchor: count({ id: 'pieces', name: 'Pieces', noun: 'number of pieces', start: 3, step: 1, fmt: v => v + ' pieces', who: 'made {} pieces', neg: "didn't make {} pieces",
        less: 'made fewer pieces than', more: 'made more pieces than', by: d => `made ${WORDS[d]} more piece${s_(d)} than` }),
      lists: [
        list('gwcolour', 'Glass', 'colour of glass', 'used {} glass', "didn't use {} glass", ['Blue = blue', 'Green = green', 'Clear = clear', 'Red = red', 'Purple = purple',
          'Amber = amber', 'Pink = pink', 'Smoky = smoky', 'Swirly = swirly', 'Gold = gold'], 'the blower who used {} glass'),
        list('gwshape', 'Blew', 'shape', 'blew {}', "didn't blow {}", ['Vase = a vase', 'Bowl = a bowl', 'Bird = a bird', 'Fish = a fish', 'Jug = a jug',
          'Cup = a cup', 'Paperweight = a paperweight', 'Lamp = a lamp', 'Bottle = a bottle', 'Snail = a snail']),
        list('gwsold', 'Sold work to', 'buyer', 'sold work to {}', "didn't sell work to {}", ['Hotel = a hotel', 'Shop = a shop', 'Museum = a museum', 'Restaurant = a restaurant', 'Gallery = a gallery',
          'Collector = a collector', 'Theatre = a theatre', 'Florist = a florist', 'Cafe = a cafe', 'Garden centre = a garden centre']),
      ] }));

    S.push(story({ id: 'forestrangers', group: G4, title: 'The Forest Rangers', personName: 'Ranger', entity: 'ranger', entities: 'rangers',
      intro: n => `${Cap(WORDS[n])} rangers looked after an ancient forest in Poland, home to herds of wild bison.`,
      anchor: count({ id: 'bison', name: 'Bison', noun: 'number of bison', start: 4, step: 2, fmt: v => v + ' bison', who: 'counted {} bison', neg: "didn't count {} bison",
        less: 'counted fewer bison than', more: 'counted more bison than', by: d => `counted ${d} more bison than` }),
      lists: [
        list('frspotted', 'Also spotted', 'other animal', 'spotted {}', "didn't spot {}", ['Deer = a deer', 'Boar = a boar', 'Owl = an owl', 'Beaver = a beaver', 'Woodpecker = a woodpecker',
          'Lynx = a lynx', 'Fox = a fox', 'Stork = a stork', 'Squirrel = a squirrel', 'Hare = a hare']),
        list('frtower', 'Squashed by bison', 'thing squashed', 'had {} squashed by a bison', 'didn\'t have {} squashed by a bison', ['Picnic = a picnic', 'Bicycle = a bicycle', 'Straw hat = a straw hat', 'Tent = a tent', 'Folding chair = a folding chair',
          'Flask = a flask', 'Umbrella = an umbrella', 'Guitar = a guitar', 'Rucksack = a rucksack', 'Birthday cake = a birthday cake']),
        list('frlunch', 'Hid behind', 'hiding place', 'hid behind {}', 'didn\'t hide behind {}', ['Thin tree = a thin tree', 'Fern = a fern', 'Big log = a big log', 'Bush = a bush', 'Signpost = a signpost',
          'Boulder = a boulder', 'Tree stump = a tree stump', 'Pile of leaves = a pile of leaves', 'Jeep = a jeep', 'Friend = a friend']),
      ] }));

    // ---------- On the move (41-50) ----------
    const G5 = 'On the move';

    S.push(story({ id: 'overnightferry', group: G5, title: 'The Overnight Ferry',
      intro: n => `${Cap(WORDS[n])} children sailed overnight on a big ferry from Italy to Greece, waking up to a new country.`,
      anchor: count({ id: 'ships', name: 'Ships', noun: 'number of ships', start: 2, step: 1, fmt: v => v + ' ships', who: 'spotted {} ships', neg: "didn't spot {} ships",
        less: 'spotted fewer ships than', more: 'spotted more ships than', by: d => `spotted ${WORDS[d]} more ship${s_(d)} than` }),
      lists: [
        list('ofbed', 'Bed', 'bed', 'slept in {}', "didn't sleep in {}", ['Top bunk = a top bunk', 'Bottom bunk = a bottom bunk', 'Porthole cabin = a cabin with a porthole', 'Reclining seat = a reclining seat', 'Deck = a sleeping bag on deck',
          'Inside cabin = an inside cabin', 'Family cabin = a family cabin', 'Hammock = a hammock', 'Camp bed = a camp bed', 'Armchair = an armchair']),
        list('ofsupper', 'Supper', 'supper', 'had {} for supper', "didn't have {} for supper", ['Pizza = pizza', 'Risotto = risotto', 'Salad = a salad', 'Sandwich = a sandwich', 'Soup = soup',
          'Chips = chips', 'Omelette = an omelette', 'Burger = a burger', 'Rice = rice', 'Lasagne = lasagne']),
        list('ofevening', 'Evening', 'how they spent the evening', 'spent the evening {}', "didn't spend the evening {}", ['Film = watching a film', 'Cards = playing cards', 'Reading = reading', 'Stars = looking at stars', 'Drawing = drawing',
          'Board game = playing a board game', 'Exploring = exploring the decks', 'Diary = writing a diary', 'Puzzle = doing a puzzle', 'Singing = singing songs']),
      ] }));

    S.push(story({ id: 'rowingboat', group: G5, title: 'The Rowing Boat on the Lake',
      intro: n => `${Cap(WORDS[n])} children hired rowing boats on a green mountain lake in Slovenia, with a little island in the middle.`,
      anchor: count({ id: 'rowlaps', name: 'Laps', noun: 'number of laps', start: 2, step: 1, fmt: v => v + ' laps', who: 'rowed {} laps', neg: "didn't row {} laps",
        less: 'rowed fewer laps than', more: 'rowed more laps than', by: d => `rowed ${WORDS[d]} more lap${s_(d)} than` }),
      lists: [
        list('rbboat', 'Drifted into', 'soft crash', 'drifted into {}', 'didn\'t drift into {}', ['Reeds', 'Jetty = a jetty', 'Lily pads', 'Muddy bank = a muddy bank', 'Another boat = another boat',
          'Buoy = a buoy', 'Floating log = a floating log', 'Willow tree = a willow tree', 'Sandbank = a sandbank', 'Thick mist']),
        list('rbsaw', 'Saw', 'thing they saw', 'saw {}', "didn't see {}", ['Swan = a swan', 'Island = the island', 'Castle = a castle on a cliff', 'Ducks = ducks', 'Fish = a fish',
          'Heron = a heron', 'Swimmers = swimmers', 'Mountains = snowy mountains', 'Paddleboarder = a paddleboarder', 'Kingfisher = a kingfisher']),
        list('rbsnack', 'Wished for', 'wish', 'wished for {}', 'didn\'t wish for {}', ['Motor = a motor', 'Longer arms', 'Bigger muscles', 'Strong helper = a strong helper', 'Pet octopus = a pet octopus',
          'Sail = a sail', 'Padded seat = a padded seat', 'Magic oars', 'Flippers', 'Long nap = a long nap']),
      ] }));

    S.push(story({ id: 'roadtrain', group: G5, title: 'The Little Road Train',
      intro: n => `${Cap(WORDS[n])} children rode a little road train on wheels along the seafront of a Spanish holiday town.`,
      anchor: count({ id: 'roundabouts', name: 'Roundabouts', noun: 'number of roundabouts', start: 2, step: 1, fmt: v => v + ' roundabouts', who: 'counted {} roundabouts', neg: "didn't count {} roundabouts",
        less: 'counted fewer roundabouts than', more: 'counted more roundabouts than', by: d => `counted ${WORDS[d]} more roundabout${s_(d)} than` }),
      lists: [
        list('rtcarriage', 'Overtaken by', 'thing that overtook', 'was overtaken by {}', 'wasn\'t overtaken by {}', ['Jogger = a jogger', 'Pushchair = a pushchair', 'Tortoise = a tortoise', 'Skateboarder = a skateboarder', 'Tractor = a tractor',
          'Toddler = a toddler', 'Roller skater = a roller skater', 'Donkey = a donkey', 'Duck = a duck', 'Snail = a snail']),
        list('rtsaw', 'Saw', 'thing they saw', 'saw {}', "didn't see {}", ['Palm tree = a palm tree', 'Lighthouse = a lighthouse', 'Beach = a beach', 'Fountain = a fountain', 'Harbour = a harbour',
          'Castle = a castle', 'Funfair = a funfair', 'Market = a market', 'Statue = a statue', 'Pier = a pier']),
        list('rtwaved', 'Waved at', 'who they waved at', 'waved at {}', "didn't wave at {}", ['Dog = a dog', 'Baker = a baker', 'Cyclist = a cyclist', 'Lifeguard = a lifeguard', 'Police officer = a police officer',
          'Fisherman = a fisherman', 'Ice cream seller = an ice cream seller', 'Grandma = a grandma', 'Juggler = a juggler', 'Seagull = a seagull']),
      ] }));

    S.push(story({ id: 'campervan', group: G5, title: 'The Camper Van Holiday',
      intro: n => `${Cap(WORDS[n])} children spent a summer holiday travelling along the coast of Portugal in camper vans.`,
      anchor: count({ id: 'beaches', name: 'Beaches', noun: 'number of beaches', start: 2, step: 1, fmt: v => v + ' beaches', who: 'visited {} beaches', neg: "didn't visit {} beaches",
        less: 'visited fewer beaches than', more: 'visited more beaches than', by: d => `visited ${WORDS[d]} more beach${d > 1 ? 'es' : ''} than` }),
      lists: [
        list('cvvan', 'Van went', 'noise the van made', 'heard vans go {}', 'didn\'t hear vans go {}', ['Clank', 'Pop', 'Hiss', 'Phut', 'Rattle',
          'Bang', 'Gurgle', 'Squeak', 'Honk', 'Wheeze']),
        list('cvslept', 'Slept in', 'bed', 'slept in {}', "didn't sleep in {}", ['Top bunk = the top bunk', 'Roof tent = the roof tent', 'Back seat = the back seat', 'Hammock = a hammock', 'Front seat = the front seat',
          'Pop-up bed = a pop-up bed', 'Camp bed = a camp bed', 'Sleeping bag = a sleeping bag', 'Bottom bunk = the bottom bunk', 'Over the cab = the bed over the cab']),
        list('cvcooked', 'Helped cook', 'meal', 'helped cook {}', "didn't help cook {}", ['Sausages = sausages', 'Pancakes = pancakes', 'Beans = beans', 'Eggs = eggs', 'Sardines = sardines',
          'Corn on the cob = corn on the cob', 'Pasta = pasta', 'Toast = toast', 'Soup = soup', 'Rice = rice']),
      ] }));

    S.push(story({ id: 'pedalorace', group: G5, title: 'The Pedalo Race',
      intro: n => `${Cap(WORDS[n])} children held a week of pedalo races in a calm, clear bay on the coast of Croatia.`,
      anchor: count({ id: 'races', name: 'Races', noun: 'number of races', start: 2, step: 1, fmt: v => v + ' races', who: 'won {} races', neg: "didn't win {} races",
        less: 'won fewer races than', more: 'won more races than', by: d => `won ${WORDS[d]} more race${s_(d)} than` }),
      lists: [
        list('pdpedalo', 'Pedalo', 'pedalo', 'pedalled {}', "didn't pedal {}", ['Swan = a swan', 'Duck = a duck', 'Car = a car', 'Dragon = a dragon with a slide', 'Flamingo = a flamingo',
          'Unicorn = a unicorn', 'Bus = a bus', 'Tortoise = a tortoise', 'Whale = a whale', 'Rocket = a rocket']),
        list('pdjacket', 'Crashed into', 'bump', 'crashed into {}', 'didn\'t crash into {}', ['Jetty = a jetty', 'Rubber ring = a rubber ring', 'Surprised gull = a surprised gull', 'Buoy = a buoy', 'Sandbank = a sandbank',
          'Sandcastle = a sandcastle', 'Rowing boat = a rowing boat', 'Diving board = a diving board', 'Judge\'s boat = a judge\'s boat', 'Lilo = a lilo']),
        list('pdsnack', 'Steered by', 'way of steering', 'steered by {}', 'didn\'t steer by {}', ['Shouting', 'Leaning', 'Pointing', 'Guessing', 'Splashing',
          'Arguing', 'Wiggling', 'Flapping', 'Humming', 'Magic']),
      ] }));

    S.push(story({ id: 'waterbuses', group: G5, title: 'The Water Buses', personName: 'Water bus', entity: 'water bus', entities: 'water buses', copula: 'is', ownNames: true,
      names: ['Blue Heron', 'Coral Star', 'Dolphin', 'Flying Gull', 'Harbour Swift', 'Lagoon Lark', 'Marsh Wren', 'Pearl Ray', 'Sea Lizard', 'Tide Runner'],
      intro: n => `${Cap(WORDS[n])} water buses carry people up and down the canals of Venice and out across the lagoon.`,
      anchor: count({ id: 'stops', name: 'Stops', noun: 'number of stops', start: 4, step: 2, fmt: v => v + ' stops', who: 'makes {} stops', neg: "doesn't make {} stops",
        less: 'makes fewer stops than', more: 'makes more stops than', by: d => `makes ${d} more stops than`, subj: 'the water bus that makes {} stops' }),
      lists: [
        list('wbgoes', 'Goes to', 'where it goes', 'runs out to {}', "doesn't run out to {}", ['Glass island = the glass island', 'Beach = the beach', 'Lace island = the lace island', 'Station = the station', 'Airport = the airport',
          'Fish market = the fish market', 'Garden island = the garden island', 'Old fort = the old fort', 'Car park = the car park', 'Campsite = the campsite'], 'the water bus to {}'),
        list('wbstripe', 'Followed by', 'followers', 'is followed by {}', 'isn\'t followed by {}', ['Ducks', 'Rowing teams', 'Paper boats', 'Swans', 'Kayaks',
          'Speedboats', 'Lost gondolas', 'Police boats', 'Windsurfers', 'Barges'], 'the water bus followed by {}'),
        list('wbbusy', 'Busy with', 'passengers', 'fills up with {}', "doesn't fill up with {}", ['Visitors = visitors', 'School children = school children', 'Shoppers = shoppers', 'Workers = workers', 'Musicians = musicians',
          'Cyclists = cyclists', 'Fishermen = fishermen', 'Grandparents = grandparents', 'Dog walkers = dog walkers', 'Students = students'], 'the water bus busy with {}'),
      ] }));

    S.push(story({ id: 'hilltrams', group: G5, title: 'The Hill Trams', personName: 'Tram', entity: 'tram', entities: 'trams', copula: 'is', ownNames: true,
      names: ['Apple Cart', 'Bumble', 'Clatter', 'Hill Goat', 'Jingle', 'Little Lark', 'Mountain Mouse', 'Puffer', 'Rattler', 'Sunny'],
      intro: n => `${Cap(WORDS[n])} little old trams grind up the steep, winding streets of a hilly city in southern Europe.`,
      anchor: count({ id: 'hills', name: 'To the top', noun: 'time', start: 10, step: 2, fmt: v => v + ' mins', who: 'takes {} minutes to reach the top', neg: "doesn't take {} minutes to reach the top",
        less: 'is quicker than', more: 'is slower than', by: d => `is ${d} minutes slower than`, subj: 'the tram that takes {} minutes to reach the top' }),
      lists: [
        list('httcolour', 'Stuck behind', 'hold-up', 'gets stuck behind {}', 'doesn\'t get stuck behind {}', ['Donkeys', 'Dustbin lorries', 'Tourists', 'Ice cream vans', 'Geese',
          'Street cleaners', 'Wedding cars', 'Slow cyclists', 'Brass bands', 'Removal vans'], 'the tram stuck behind {}'),
        list('htgoes', 'Goes to', 'where it goes', 'rattles along to {}', "doesn't rattle along to {}", ['Castle = a castle', 'Market = a market', 'Park = a park', 'River = the river', 'Viewpoint = a viewpoint',
          'Zoo = the zoo', 'Museum = a museum', 'Beach = the beach', 'Station = the station', 'Football ground = a football ground'], 'the tram to {}'),
        list('htbell', 'Smells of', 'smell', 'smells of {}', 'doesn\'t smell of {}', ['Fresh bread', 'Old socks', 'Oranges', 'Wet umbrellas', 'Coffee',
          'Lavender', 'Floor polish', 'Fried onions', 'Bubblegum', 'Peppermint'], 'the tram that smells of {}'),
      ] }));

    S.push(story({ id: 'watertaxis', group: G5, title: 'The Water Taxi Drivers', personName: 'Driver', entity: 'driver', entities: 'drivers',
      intro: n => `${Cap(WORDS[n])} water taxi drivers zipped between the islands of the Croatian coast, taking people wherever they needed to go.`,
      anchor: count({ id: 'taxitrips', name: 'Fare', noun: 'fare', start: 10, step: 5, fmt: v => v + ' euros', who: 'charged {} euros', neg: "didn't charge {} euros",
        less: 'charged less than', more: 'charged more than', by: d => `charged ${d} euros more than` }),
      lists: [
        list('wtboat', 'Boat', 'boat', 'steered {}', 'didn\'t steer {}', ['Splash and Dash = Splash and Dash', 'Lucky Duck = Lucky Duck', 'Wet Elbow = Wet Elbow', 'Salty Biscuit = Salty Biscuit', 'Bouncing Bean = Bouncing Bean',
          'Sea Slug = Sea Slug', 'Zippy Fish = Zippy Fish', 'Captain Soggy = Captain Soggy', 'Wave Goodbye = Wave Goodbye', 'Flip Flop = Flip Flop']),
        list('wtcarried', 'Carried', 'special passenger', 'carried {}', "didn't carry {}", ['Wedding couple = a wedding couple', 'Family = a family', 'Parcel = a parcel', 'Chef = a chef', 'Doctor = a doctor',
          'Band = a band', 'Postal worker = a postal worker', 'Football team = a football team', 'Birthday cake = a birthday cake', 'Bicycle = a bicycle']),
        list('wtwore', 'Left on an island', 'thing left behind', 'left {} on an island', 'didn\'t leave {} on an island', ['Trombone = a trombone', 'Big cheese = a big cheese', 'Walking stick = a walking stick', 'Sleeping cat = a sleeping cat', 'Top hat = a top hat',
          'Suitcase = a suitcase', 'Parrot = a parrot', 'Fishing rod = a fishing rod', 'Watermelon = a watermelon', 'Teddy = a teddy']),
      ] }));

    S.push(story({ id: 'raftingguides', group: G5, title: 'The Rafting Guides', personName: 'Guide', entity: 'guide', entities: 'guides',
      intro: n => `${Cap(WORDS[n])} guides took visitors rafting down a fast, clear river through a deep gorge in Montenegro.`,
      anchor: count({ id: 'rafts', name: 'Distance', noun: 'distance', start: 4, step: 2, fmt: v => v + ' km', who: 'travelled {} kilometres', neg: "didn't travel {} kilometres",
        less: 'travelled a shorter distance than', more: 'travelled further than', by: d => `travelled ${d} kilometres further than` }),
      lists: [
        list('rgraft', 'Promised', 'promise', 'promised {} at the finish', 'didn\'t promise {} at the finish', ['Hot bath = a hot bath', 'Huge pizza = a huge pizza', 'Gold medal = a gold medal', 'Warm blanket = a warm blanket', 'Long nap = a long nap',
          'Round of applause = a round of applause', 'Cup of cocoa = a cup of cocoa', 'Silly certificate = a silly certificate', 'Barbecue = a barbecue', 'Bouncy castle = a bouncy castle']),
        list('rghelmet', 'Strapped on board', 'luggage', 'strapped {} to a raft', 'didn\'t strap {} to a raft', ['Picnic basket = a picnic basket', 'Guitar = a guitar', 'Toolbox = a toolbox', 'Cooking pot = a cooking pot', 'Folding chair = a folding chair',
          'Teddy = a teddy', 'First aid box = a first aid box', 'Drum = a drum', 'Birthday cake = a birthday cake', 'Garden gnome = a garden gnome']),
        list('rgpast', 'Steered past', 'what they passed', 'steered past {}', "didn't steer past {}", ['Gorge wall = a gorge wall', 'Bridge = a bridge', 'Waterfall = a waterfall', 'Beach = a beach', 'Cliff = a cliff',
          'Old mill = an old mill', 'Cave = a cave', 'Village = a village', 'Forest = a forest', 'Island = an island']),
      ] }));

    S.push(story({ id: 'carriagedrivers', group: G5, title: 'The Carriage Drivers', personName: 'Driver', entity: 'driver', entities: 'drivers',
      intro: n => `${Cap(WORDS[n])} drivers took visitors round the old streets of Krakow in horse-drawn carriages.`,
      anchor: count({ id: 'rides', name: 'Rides', noun: 'number of rides', start: 4, step: 2, fmt: v => v + ' rides', who: 'gave {} rides', neg: "didn't give {} rides",
        less: 'gave fewer rides than', more: 'gave more rides than', by: d => `gave ${d} more rides than` }),
      lists: [
        list('cdhorse', 'Horse', 'colour of horse', 'drove behind {} horse', "didn't drive behind {} horse", ['White = a white', 'Black = a black', 'Grey = a grey', 'Chestnut = a chestnut', 'Bay = a bay',
          'Dappled = a dappled', 'Cream = a cream', 'Brown = a brown', 'Spotted = a spotted', 'Palomino = a palomino'], 'the driver with {} horse'),
        list('cdcarriage', 'Happy horse with', 'horse treat', 'kept horses happy with {}', 'didn\'t keep horses happy with {}', ['Carrot = a carrot', 'Song = a song', 'Kind word = a kind word', 'Nose rub = a nose rub', 'Sugar lump = a sugar lump',
          'Straw hat = a straw hat', 'Apple = an apple', 'Poem = a poem', 'Bubble bath = a bubble bath', 'Bedtime story = a bedtime story']),
        list('cdpassengers', 'Passengers', 'passengers', 'took {} round town', "didn't take {} round town", ['Family = a family', 'Bride and groom = a bride and groom', 'Tourists = a group of tourists', 'School class = a school class', 'Football fans = some football fans',
          'Photographer = a photographer', 'Choir = a choir', 'Twins = a pair of twins', 'Teachers = some teachers', 'Grandparents = some grandparents']),
      ] }));

    return S;
  }
  // Case-number codes for these stories. FIXED FOREVER once published, like the ones in themes.js and packs 2 to 7: never change or reuse one.
  const CODES = { pizzaclass: 'PV', gondolaride: 'GL', leaningtower: 'LV', lemongrove: 'LE', trufflehunt: 'TH', hilltowns: 'HT', fountains: 'FN', gondoliers: 'GO', pastamakers: 'PJ', violinmakers: 'VI',
    tilepainting: 'TL', lisbontram: 'LB', surflesson: 'US', oliveharvest: 'OH', footballcamp: 'FO', whitevillages: 'WV', wavyhouses: 'WO', corkharvesters: 'OK', paellacooks: 'AE', orangepickers: 'OR',
    ancienttheatre: 'AT', waterfalllakes: 'WT', oldtownwalls: 'OW', sailinglesson: 'KN', beefarm: 'HN', seacaves: 'EC', stonebridges: 'BX', olivepressers: 'OP', lifeguards: 'GU', archaeologists: 'AR',
    saltmine: 'XS', bronzedwarfs: 'DW', puppettheatre: 'UP', icerink: 'IK', gingerbread: 'GN', townclocks: 'TK', marketsquares: 'MQ', horseriders: 'HR', glassblowers: 'GI', forestrangers: 'FR',
    overnightferry: 'OF', rowingboat: 'RE', roadtrain: 'RR', campervan: 'VA', pedalorace: 'EP', waterbuses: 'WQ', hilltrams: 'HY', watertaxis: 'WJ', raftingguides: 'RJ', carriagedrivers: 'KD' };
  const api = { build, CODES };
  if (typeof module !== 'undefined' && module.exports) module.exports = api; else { root.LPPack8 = api; if (root.LPThemes && root.LPThemes.addPack) root.LPThemes.addPack(build(root.LPThemes.NAMES), CODES); }
}
LPPack8Factory(typeof self !== 'undefined' ? self : this);
