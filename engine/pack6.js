/* Children's pack 6 (begun 13 Dec 2026): Central and South America - Central America, the Andes, the Amazon and Brazil, the far south, on the move.
 * Same shape as engine/pack5.js.  Outlines (signed off): project doc claude/children-pack-6-outlines.md.
 * In each group five stories have children in them (visitors, with the usual names) and five are about the place: invented volcanoes,
 * bridges, buses and so on, or grown-ups at work. Nothing real is measured or put in order; no clue may ever depend on knowing a fact.
 * Nothing political (Nick, 13 Dec). No Indigenous cultures.
 * A story about things brings its own invented names (ownNames). Those stories give every list and the ordering a subj ("the volcano
 * that stands 1,500 metres high") so a clue never says "the volcano who".
 * An item is 'Grid name = how it reads in a clue' (left out: the grid name in lower case).
 * Wording: in one story the ordering and every list start with a different verb; no list sentence has "the", "it" or "them" before
 * the item; in an ordering sentence the number comes straight after the verb or a preposition.
 * Improved 15 Dec 2026 (claude/childrens-stories-checkup.md): weak lists replaced, a few orderings changed. List ids, titles and codes are unchanged,
 * so an old case number opens the same answer pattern in new words.
 */
// a named function, like the engine and themes, so index.html can hand the same code to its background worker
function LPPack6Factory(root) {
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
    const story = o => Object.assign({ k: 4, italics: true, pack: 'Children 6', entity: 'child', entities: 'children', copula: 'was' }, o, { cats: [people(o.personName || 'Child', o.names, o.ownNames)].concat(o.lists) });
    const S = [];

    // ---------- Central America (1-10) ----------
    const G1 = 'Central America';

    S.push(story({ id: 'cloudforest', group: G1, title: 'The Cloud Forest Walk',
      intro: n => `${Cap(WORDS[n])} children went for a misty walk through the cloud forest, high up in the hills of Costa Rica.`,
      anchor: count({ id: 'bridgescrossed', name: 'Bridges', noun: 'number of bridges', start: 2, step: 1, fmt: v => v + ' bridges', who: 'crossed {} hanging bridges', neg: "didn't cross {} hanging bridges",
        less: 'crossed fewer hanging bridges than', more: 'crossed more hanging bridges than', by: d => `crossed ${WORDS[d]} more hanging bridge${s_(d)} than` }),
      lists: [
        list('cfspotted', 'Spotted', 'creature', 'spotted {}', "didn't spot {}", ['Sloth = a sloth', 'Toucan = a toucan', 'Tree frog = a red-eyed tree frog', 'Hummingbird = a hummingbird', 'Coati = a coati',
          'Morpho = a blue morpho butterfly', 'Howler monkey = a howler monkey', 'Iguana = an iguana', 'Quetzal = a quetzal', 'Agouti = an agouti']),
        list('cfponcho', 'Emptied', 'thing full of rain', 'emptied rain out of {}', 'didn\'t empty rain out of {}', ['Boot = a boot', 'Ear = an ear', 'Lunch box = a lunch box', 'Pocket = a pocket', 'Hood = a hood',
          'Sleeve = a sleeve', 'Rucksack = a rucksack', 'Camera case = a camera case', 'Hat = a hat', 'Glove = a glove']),
        list('cfshown', 'Guide showed', 'thing the guide showed them', 'was shown {} by the guide', "wasn't shown {} by the guide", ['Giant leaf = a giant leaf', 'Ant trail = a leafcutter ant trail', 'Orchid = a tiny orchid', 'Strangler fig = a strangler fig',
          'Bromeliad = a bromeliad', 'Tree fern = a tree fern', "Bird's nest = a hanging bird's nest", 'Termite nest = a termite nest', 'Vine = a swinging vine', 'Moss = a cushion of moss']),
      ] }));

    S.push(story({ id: 'zipline', group: G1, title: 'The Zip Line',
      intro: n => `${Cap(WORDS[n])} children clipped on their harnesses and whizzed over the treetops on a rainforest zip line.`,
      anchor: count({ id: 'ziplines', name: 'Zip lines', noun: 'number of zip lines', start: 3, step: 1, fmt: v => v + ' lines', who: 'rode {} zip lines', neg: "didn't ride {} zip lines",
        less: 'rode fewer zip lines than', more: 'rode more zip lines than', by: d => `rode ${WORDS[d]} more zip line${s_(d)} than` }),
      lists: [
        list('zlhelmet', 'Flew like', 'way of flying', 'flew like {}', 'didn\'t fly like {}', ['Sack of potatoes = a sack of potatoes', 'Hawk = a hawk', 'Superhero = a superhero', 'Wet towel = a wet towel', 'Paper plane = a paper plane',
          'Startled chicken = a startled chicken', 'Rocket = a rocket', 'Falling leaf = a falling leaf', 'Bumblebee = a bumblebee', 'Witch = a witch']),
        list('zlyelled', 'Yelled', 'thing they yelled', 'yelled {} on the way down', "didn't yell {} on the way down", ['Wheee = wheee', 'Yippee = yippee', 'Hooray = hooray', 'Wahoo = wahoo', 'Banana = banana',
          'Geronimo = geronimo', 'Woo-hoo = woo-hoo', 'Faster = faster', 'Look at me = look at me', 'Here I come = here I come']),
        list('zlbelow', 'Saw below', 'thing they saw below', 'looked down on {}', "didn't look down on {}", ['River = a river', 'Waterfall = a waterfall', 'Monkeys = a troop of monkeys', 'Coffee field = a coffee field', 'Volcano = a volcano',
          'Lake = a lake', 'Cows = a herd of cows', 'Rainbow = a rainbow', 'Village = a village', 'Parrots = a flock of parrots']),
      ] }));

    S.push(story({ id: 'coffeefarm', group: G1, title: 'The Coffee Farm',
      intro: n => `${Cap(WORDS[n])} children spent a sunny morning helping out on a coffee farm in the hills of Guatemala.`,
      anchor: count({ id: 'cherrybaskets', name: 'Baskets', noun: 'number of baskets', start: 2, step: 1, fmt: v => v + ' baskets', who: 'picked {} baskets of coffee cherries', neg: "didn't pick {} baskets of coffee cherries",
        less: 'picked fewer baskets than', more: 'picked more baskets than', by: d => `picked ${WORDS[d]} more basket${s_(d)} than` }),
      lists: [
        list('cofjob', 'Job', 'job', 'helped by {}', "didn't help by {}", ['Raking = raking the beans', 'Sorting = sorting cherries', 'Sacks = filling sacks', 'Hens = feeding the hens', 'Weighing = weighing the baskets',
          'Labels = sticking on labels', 'Water = carrying water', 'Seedlings = watering seedlings', 'Sweeping = sweeping the patio', 'Lunch = laying the lunch table']),
        list('coftasted', 'Tasted', 'thing they tasted', 'tasted {}', "didn't taste {}", ['Pineapple = fresh pineapple', 'Hot chocolate = a sip of hot chocolate', 'Coconut = fresh coconut', 'Banana fritter = a banana fritter', 'Papaya = papaya',
          'Mango = mango', 'Rice pudding = rice pudding', 'Corn cake = a corn cake', 'Guava jam = guava jam', 'Lemonade = homemade lemonade']),
        list('coftookhome', 'Took home', 'thing they took home', 'took home {}', "didn't take home {}", ['Beans = a bag of beans', 'Postcard = a postcard', 'Wooden spoon = a wooden spoon', 'Clay mug = a clay mug', 'Badge = a badge',
          'Straw hat = a straw hat', 'Notebook = a notebook', 'Seedling = a coffee seedling', 'Bookmark = a bookmark', 'Tea towel = a tea towel']),
      ] }));

    S.push(story({ id: 'slothsanctuary', group: G1, title: 'The Sloth Sanctuary',
      intro: n => `${Cap(WORDS[n])} children visited a sanctuary where rescued sloths are looked after, and each sat quietly watching one sloth.`,
      anchor: count({ id: 'slothminutes', name: 'Watched', noun: 'number of minutes', start: 10, step: 5, fmt: v => v + ' minutes', who: 'watched for {} minutes', neg: "didn't watch for {} minutes",
        less: 'watched for less time than', more: 'watched for longer than', by: d => `watched ${d} minutes longer than` }),
      lists: [
        list('slothname', 'Sloth', 'sloth', 'met a sloth called {}', "didn't meet a sloth called {}", ['Pebble = Pebble', 'Mango = Mango', 'Snooze = Snooze', 'Button = Button', 'Biscuit = Biscuit',
          'Noodle = Noodle', 'Pudding = Pudding', 'Willow = Willow', 'Toffee = Toffee', 'Bramble = Bramble']),
        list('slothdoing', 'Sloth was', 'what the sloth was doing', 'found their sloth {}', "didn't find their sloth {}", ['Upside down = hanging upside down', 'Munching = munching a leaf', 'Yawning = yawning', 'Bath = having a bath', 'Asleep = fast asleep',
          'Climbing = climbing a rope', 'Cuddling = cuddling a teddy', 'Stretching = stretching', 'Smiling = smiling', 'Scratching = scratching its ear']),
        list('slothdrew', 'Drew', 'thing they drew', 'drew {}', "didn't draw {}", ['Baby sloth = a baby sloth', 'Whole tree = a whole tree', 'Keeper = the keeper', 'Giant leaf = a giant leaf', 'Rope bridge = a rope bridge',
          'Hammock = a hammock', 'Frog = a frog', 'Butterfly = a butterfly', 'Flower = a flower', 'Map = a map of the sanctuary']),
      ] }));

    S.push(story({ id: 'volcanovisit', group: G1, title: 'The Volcano Visit',
      intro: n => `${Cap(WORDS[n])} children climbed up to the rim of a sleepy volcano in Nicaragua and peered down into the crater.`,
      anchor: count({ id: 'rimsteps', name: 'Steps', noun: 'number of steps', start: 100, step: 50, fmt: v => v + ' steps', who: 'climbed {} steps to the rim', neg: "didn't climb {} steps to the rim",
        less: 'climbed fewer steps than', more: 'climbed more steps than', by: d => `climbed ${d} more steps than` }),
      lists: [
        list('rimsaw', 'Saw', 'thing they saw', 'saw {} from the rim', "didn't see {} from the rim", ['Crater lake = a green crater lake', 'Steam = puffs of steam', 'Black sand = black sand', 'Rainbow = a rainbow', 'Lava rock = lava rock',
          'Clouds = clouds below them', 'Hawk = a soaring hawk', 'Coffee fields = coffee fields', 'Faraway lake = a faraway lake', 'Parakeets = a flock of parakeets']),
        list('rimlunch', 'Lunch', 'packed lunch', 'packed {} for lunch', "didn't pack {} for lunch", ['Rice and beans = rice and beans', 'Cheese sandwich = a cheese sandwich', 'Plantain chips = plantain chips', 'Mango = a mango', 'Tamale = a tamale',
          'Pupusa = a pupusa', 'Banana = a banana', 'Corn on the cob = corn on the cob', 'Tortilla = a tortilla', 'Boiled egg = a boiled egg']),
        list('rimwore', 'Craters smell of', 'crater smell', 'said craters smell of {}', 'didn\'t say craters smell of {}', ['Old eggs', 'Matches', 'School dinners', 'Drains', 'Burnt toast',
          'Fireworks', 'Boiled cabbage', 'Gym bags', 'Hot metal', 'Mud']),
      ] }));

    S.push(story({ id: 'volcanoes', group: G1, title: 'The Volcanoes', personName: 'Volcano', entity: 'volcano', entities: 'volcanoes', copula: 'is', ownNames: true,
      names: ['Ash Crown', 'Blue Smoke', 'Cloud Cap', 'Dragon Hill', 'Ember Peak', 'Grumble Top', 'Little Ember', 'Old Smoky', 'Puffing Pete', 'Sleepy Sam'],
      intro: n => `${Cap(WORDS[n])} old volcanoes stand in a line across the green hills of Central America, each with its own way to the top.`,
      anchor: count({ id: 'volcheight', name: 'Height', noun: 'height', start: 1500, step: 100, say: comma, fmt: v => comma(v) + ' m', who: 'stands {} metres high', neg: "doesn't stand {} metres high",
        less: 'is lower than', more: 'is higher than', by: d => `is ${d} metres higher than`, subj: 'the volcano that stands {} metres high' }),
      lists: [
        list('volcrater', 'Crater', 'thing in its crater', 'holds {} in its crater', "doesn't hold {} in its crater", ['Green lake = a green lake', 'Blue lake = a blue lake', 'Steam vents = steam vents', 'Meadow = a meadow', 'Snow = a patch of snow',
          'Bubbling mud = bubbling mud', 'Moss = soft moss', 'Frog pond = a pond full of frogs', 'Pink rocks = pink rocks', 'Wild horses = wild horses'], 'the volcano with {} in its crater'),
        list('volslopes', 'Slopes', 'what covers its slopes', 'is covered in {}', "isn't covered in {}", ['Coffee = coffee bushes', 'Cloud forest = cloud forest', 'Pine trees = pine trees', 'Black sand = black sand', 'Wildflowers = wildflowers',
          'Long grass = long grass', 'Orange trees = orange trees', 'Bamboo = bamboo', 'Cactus = cactus', 'Palm trees = palm trees'], 'the volcano covered in {}'),
        list('volway', 'Way up', 'way to the top', 'has {} to the top', "doesn't have {} to the top", ['Jeep track = a jeep track', 'Horse trail = a horse trail', 'Footpath = a footpath', 'Zigzag road = a zigzag road', 'Stone steps = stone steps',
          'Cable car = a cable car', 'Bike path = a bike path', 'Ridge walk = a ridge walk', 'Forest trail = a forest trail', 'Boat and path = a boat ride and a short path'], 'the volcano with {} to the top'),
      ] }));

    S.push(story({ id: 'hangingbridges', group: G1, title: 'The Hanging Bridges', personName: 'Bridge', entity: 'bridge', entities: 'bridges', copula: 'is', ownNames: true,
      names: ['Butterfly Span', 'Canopy Walk', 'Dizzy Drop', 'Fern Crossing', 'Howler Hop', 'Long Sway', 'Monkey Crossing', 'Parrot Pass', 'Treetop Trail', 'Wobbly Way'],
      intro: n => `${Cap(WORDS[n])} hanging bridges sway high above the rainforest, each one with its own view.`,
      anchor: count({ id: 'bridgelength', name: 'Length', noun: 'length', start: 40, step: 10, fmt: v => v + ' m', who: 'is {} metres long', neg: "isn't {} metres long",
        less: 'is shorter than', more: 'is longer than', by: d => `is ${d} metres longer than`, subj: 'the bridge that is {} metres long' }),
      lists: [
        list('bridgecrosses', 'Crosses', 'what it crosses', 'crosses {}', "doesn't cross {}", ['River = a river', 'Gorge = a gorge', 'Treetops = the treetops', 'Waterfall = a waterfall', 'Stream = a stream',
          'Valley = a valley', 'Swamp = a swamp', 'Hot spring = a hot spring', 'Lagoon = a lagoon', 'Canyon = a deep canyon'], 'the bridge over {}'),
        list('bridgerails', 'Wobbles like', 'wobble', 'wobbles like {}', 'doesn\'t wobble like {}', ['Jelly = a jelly', 'Loose tooth = a loose tooth', 'Old chair = an old chair', 'Trampoline = a trampoline', 'Newborn foal = a newborn foal',
          'Tightrope = a tightrope', 'Rowing boat = a rowing boat', 'Stack of books = a stack of books', 'Washing line = a washing line', 'Plate of peas = a plate of peas'], 'the bridge that wobbles like {}'),
        list('bridgeview', 'View of', 'view', 'gives a view of {}', "doesn't give a view of {}", ['Toucans = toucans', 'Sloths = sloths', 'Orchids = orchids', 'Butterflies = blue butterflies', 'Volcano = a volcano',
          'Monkeys = monkeys', 'Hummingbirds = hummingbirds', 'Rainbow = a rainbow', 'Sea = the sea', "Hawk's nest = a hawk's nest"], 'the bridge with a view of {}'),
      ] }));

    S.push(story({ id: 'paintedbuses', group: G1, title: 'The Painted Buses', personName: 'Bus', entity: 'bus', entities: 'buses', copula: 'is', ownNames: true,
      names: ['Comet', 'Daisy Dash', 'Golden Arrow', 'Happy Jaguar', 'Lucky Star', 'Morning Glory', 'Queen Bee', 'Rocket', 'Speedy Iguana', 'Toucan Express'],
      intro: n => `${Cap(WORDS[n])} brightly painted buses rattle along the mountain roads of Guatemala, each with its own name painted on the front.`,
      anchor: count({ id: 'bustrips', name: 'Trips', noun: 'number of trips a day', start: 3, step: 1, fmt: v => v + ' trips', who: 'makes {} trips a day', neg: "doesn't make {} trips a day",
        less: 'makes fewer trips a day than', more: 'makes more trips a day than', by: d => `makes ${WORDS[d]} more trip${s_(d)} a day than`, subj: 'the bus that makes {} trips a day' }),
      lists: [
        list('buspaint', 'Painted with', 'paintwork', 'is painted with {}', "isn't painted with {}", ['Flames = flames', 'Flowers = flowers', 'Stars = stars', 'Rainbow stripes = rainbow stripes', 'Parrots = parrots',
          'Waves = waves', 'Zigzags = zigzags', 'Hearts = hearts', 'Lightning = lightning bolts', 'Suns = smiling suns'], 'the bus painted with {}'),
        list('busroof', 'Roof', 'load on the roof', 'carries {} on the roof', "doesn't carry {} on the roof", ['Baskets = baskets', 'Bicycles = bicycles', 'Maize = sacks of maize', 'Ladder = a ladder', 'Suitcases = suitcases',
          'Mattress = a mattress', 'Melons = a pile of melons', 'Chairs = chairs', 'Guitar = a guitar case', 'Eggs = crates of eggs'], 'the bus with {} on the roof'),
        list('bushorn', 'Horn', 'sound of the horn', 'has a horn that sounds like {}', "doesn't have a horn that sounds like {}", ['Jolly tune = a jolly tune', 'Goose = a goose', 'Trumpet = a trumpet', 'Cow = a cow', 'Cuckoo = a cuckoo clock',
          'Duck = a duck', 'Doorbell = a doorbell', 'Donkey = a donkey', 'Whistle = a whistle', 'Kazoo = a kazoo'], 'the bus whose horn sounds like {}'),
      ] }));

    S.push(story({ id: 'reefwardens', group: G1, title: 'The Reef Wardens', personName: 'Warden', entity: 'warden', entities: 'wardens',
      intro: n => `${Cap(WORDS[n])} wardens spent a week looking after the coral reef off the coast of Belize.`,
      anchor: count({ id: 'dives', name: 'Dives', noun: 'number of dives', start: 2, step: 1, fmt: v => v + ' dives', who: 'made {} dives', neg: "didn't make {} dives",
        less: 'made fewer dives than', more: 'made more dives than', by: d => `made ${WORDS[d]} more dive${s_(d)} than` }),
      lists: [
        list('rwspotted', 'Spotted', 'creature', 'spotted {}', "didn't spot {}", ['Manta ray = a manta ray', 'Seahorse = a seahorse', 'Parrotfish = a parrotfish', 'Eagle ray = a spotted eagle ray', 'Nurse shark = a sleepy nurse shark',
          'Turtle = a turtle', 'Octopus = an octopus', 'Lobster = a lobster', 'Angelfish = an angelfish', 'Starfish = a starfish']),
        list('rwboat', 'Followed by', 'nosy follower', 'was followed by {}', 'wasn\'t followed by {}', ['Nosy grouper = a nosy grouper', 'Cuttlefish = a cuttlefish', 'Shoal of sardines = a shoal of sardines', 'Dolphin = a dolphin', 'Curious crab = a curious crab',
          'Pufferfish = a pufferfish', 'Friendly seal = a friendly seal', 'Squid = a squid', 'Clownfish = a clownfish', 'Sea snail = a sea snail']),
        list('rwchecked', 'Checked', 'thing they checked', 'checked {}', "didn't check {}", ['Coral = the coral', 'Buoys = the mooring buoys', 'Sea grass = the sea grass', 'Temperature = the water temperature', 'Fish = the fish numbers',
          'Litter = the beach for litter', 'Mangroves = the mangroves', 'Signs = the signs', 'Sponges = the sponges', 'Anchors = the anchors']),
      ] }));

    S.push(story({ id: 'birdwatchers', group: G1, title: 'The Birdwatchers', personName: 'Birdwatcher', entity: 'birdwatcher', entities: 'birdwatchers',
      intro: n => `${Cap(WORDS[n])} birdwatchers spent a week in the forests of Central America, each keeping a list of the birds they saw.`,
      anchor: count({ id: 'birdkinds', name: 'Kinds', noun: 'number of kinds of bird', start: 20, step: 5, fmt: v => v + ' kinds', who: 'spotted {} kinds of bird', neg: "didn't spot {} kinds of bird",
        less: 'spotted fewer kinds of bird than', more: 'spotted more kinds of bird than', by: d => `spotted ${d} more kinds of bird than` }),
      lists: [
        list('bwbest', 'Best bird', 'favourite bird', 'liked {} best', "didn't like {} best", ['Quetzal = the quetzal', 'Macaw = the scarlet macaw', 'Motmot = the motmot', 'Toucan = the toucan', 'Hummingbird = the hummingbird',
          'Kingfisher = the kingfisher', 'Oropendola = the oropendola', 'Pelican = the pelican', 'Heron = the heron', 'Parrot = the parrot']),
        list('bwfrom', 'Watched from', 'place they watched from', 'watched from {}', "didn't watch from {}", ['Tower = a tower', 'Hide = a hide', 'Boat = a boat', 'Hammock = a hammock', 'Bridge = a hanging bridge',
          'Balcony = a balcony', 'Treehouse = a treehouse', 'Hilltop = a hilltop', 'Jetty = a jetty', 'Rooftop = a rooftop']),
        list('bwnotes', 'Not a bird', 'thing that was not a bird', 'mistook {} for a bird call', 'didn\'t mistake {} for a bird call', ['Squeaky gate = a squeaky gate', 'Boiling kettle = a boiling kettle', 'Car alarm = a car alarm', 'Laughing aunt = a laughing aunt', 'Ringing phone = a ringing phone',
          'Flute = a flute', 'Rusty bike = a rusty bike', 'Crying baby = a crying baby', 'Creaky door = a creaky door', 'Whistling postman = a whistling postman']),
      ] }));

    // ---------- The Andes (11-20) ----------
    const G2 = 'The Andes';

    S.push(story({ id: 'llamatrek', group: G2, title: 'The Llama Trek',
      intro: n => `${Cap(WORDS[n])} children went trekking along a mountain path in Peru, each leading a llama that carried some of the gear.`,
      anchor: count({ id: 'trekkm', name: 'Walked', noun: 'number of kilometres', start: 4, step: 2, fmt: v => v + ' km', who: 'walked {} kilometres', neg: "didn't walk {} kilometres",
        less: 'walked fewer kilometres than', more: 'walked more kilometres than', by: d => `walked ${d} more kilometres than` }),
      lists: [
        list('llamaname', 'Llama', 'llama', 'led a llama called {}', "didn't lead a llama called {}", ['Fluffy = Fluffy', 'Pancho = Pancho', 'Daisy = Daisy', 'Snowflake = Snowflake', 'Pepper = Pepper',
          'Coco = Coco', 'Tilly = Tilly', 'Marshmallow = Marshmallow', 'Ziggy = Ziggy', 'Bonbon = Bonbon']),
        list('llamaload', 'Llama carried', 'thing the llama carried', 'had a llama that carried {}', "didn't have a llama that carried {}", ['Tent = the tent', 'Lunch = the lunch', 'Water = the water bottles', 'Blankets = the blankets', 'Cooking pot = the cooking pot',
          'Sleeping bags = the sleeping bags', 'Firewood = the firewood', 'First aid = the first aid kit', 'Kite = a kite', 'Guitar = a guitar'], 'the child whose llama carried {}'),
        list('trekspotted', 'Spotted', 'creature', 'spotted {}', "didn't spot {}", ['Condor = a condor', 'Viscacha = a viscacha', 'Vicuna = a vicuna', 'Hummingbird = a hummingbird', 'Fox = a mountain fox',
          'Eagle = an eagle', 'Deer = a deer', 'Lizard = a lizard', 'Butterfly = a big butterfly', 'Owl = a burrowing owl']),
      ] }));

    S.push(story({ id: 'saltflats', group: G2, title: 'The Salt Flats',
      intro: n => `${Cap(WORDS[n])} children visited the great white salt flats of Bolivia, where the ground is so flat you can take funny trick photos.`,
      anchor: count({ id: 'trickphotos', name: 'Photos', noun: 'number of trick photos', start: 3, step: 1, fmt: v => v + ' photos', who: 'made {} trick photos', neg: "didn't make {} trick photos",
        less: 'made fewer trick photos than', more: 'made more trick photos than', by: d => `made ${WORDS[d]} more trick photo${s_(d)} than` }),
      lists: [
        list('trickphoto', 'Best photo', 'best trick photo', 'took a photo of themselves {}', "didn't take a photo of themselves {}", ['Teacup = standing on a teacup', 'Dinosaur = being chased by a toy dinosaur', 'Boot = jumping out of a boot', 'Bottle = climbing out of a bottle',
          'Spoon = sitting on a spoon', 'Hat = hiding under a hat', 'Toy llama = riding a toy llama', 'Crisp packet = diving into a crisp packet', 'Shoe = balancing on a shoe', 'Tin = popping out of a tin']),
        list('sunglasses', 'Sunglasses', 'sunglasses', 'wore {} sunglasses', "didn't wear {} sunglasses", ['Pink = pink', 'Round = round', 'Mirrored = mirrored', 'Star-shaped = star-shaped', 'Heart-shaped = heart-shaped',
          'Green = green', 'Gold = gold', 'Spotty = spotty', 'Huge = huge', 'Blue = blue'], 'the child in {} sunglasses'),
        list('saltsnack', 'Snack', 'snack', 'snacked on {}', "didn't snack on {}", ['Popcorn = popcorn', 'Quinoa bar = a quinoa bar', 'Banana = a banana', 'Crackers = crackers', 'Apple = an apple',
          'Biscuits = biscuits', 'Cheese = cheese', 'Nuts = nuts', 'Raisins = raisins', 'Toasted corn = toasted corn']),
      ] }));

    S.push(story({ id: 'lostcity', group: G2, title: 'The Lost City Climb',
      intro: n => `${Cap(WORDS[n])} children climbed the steep stone terraces of an old city in the clouds, high in the mountains of Peru.`,
      anchor: count({ id: 'terraces', name: 'Terraces', noun: 'number of terraces', start: 6, step: 2, fmt: v => v + ' terraces', who: 'climbed {} terraces', neg: "didn't climb {} terraces",
        less: 'climbed fewer terraces than', more: 'climbed more terraces than', by: d => `climbed ${d} more terraces than` }),
      lists: [
        list('lcspotted', 'Spotted', 'thing they spotted', 'spotted {}', "didn't spot {}", ['Llama = a llama', 'Orchid = an orchid', 'Lizard = a lizard', 'Condor = a condor', 'Butterfly = a butterfly',
          'Chinchilla = a chinchilla', 'Hummingbird = a hummingbird', 'Viscacha = a viscacha', 'Fox = a fox', 'Rainbow = a rainbow']),
        list('lchat', 'Llama chewed', 'thing a llama chewed', 'had {} chewed by a llama', 'didn\'t have {} chewed by a llama', ['Sleeve = a sleeve', 'Hat ribbon = a hat ribbon', 'Sandwich = a sandwich', 'Ticket = a ticket', 'Shoelace = a shoelace',
          'Scarf = a scarf', 'Postcard = a postcard', 'Glove = a glove', 'Bobble = a bobble', 'Paper bag = a paper bag']),
        list('lccarried', 'Clouds like', 'cloud shape', 'said clouds looked like {}', 'didn\'t say clouds looked like {}', ['Sheep', 'Ships', 'Giant pillows', 'Whales', 'Dragons',
          'Cauliflowers', 'Castles', 'Rabbits', 'Wizards', 'Teapots']),
      ] }));

    S.push(story({ id: 'fruittasting', group: G2, title: 'The Fruit Tasting',
      intro: n => `${Cap(WORDS[n])} children went to a busy fruit market in Colombia and tried as many new fruits as they could.`,
      anchor: count({ id: 'fruits', name: 'Fruits', noun: 'number of fruits', start: 4, step: 1, fmt: v => v + ' fruits', who: 'tasted {} fruits', neg: "didn't taste {} fruits",
        less: 'tasted fewer fruits than', more: 'tasted more fruits than', by: d => `tasted ${WORDS[d]} more fruit${s_(d)} than` }),
      lists: [
        list('favfruit', 'Favourite', 'favourite fruit', 'liked {} best', "didn't like {} best", ['Passion fruit = passion fruit', 'Dragon fruit = dragon fruit', 'Guava = guava', 'Soursop = soursop', 'Lulo = lulo',
          'Papaya = papaya', 'Mango = mango', 'Star fruit = star fruit', 'Custard apple = custard apple', 'Pineapple = pineapple']),
        list('ftdrank', 'Drank', 'drink', 'drank {}', "didn't drink {}", ['Mango juice = mango juice', 'Blackberry juice = blackberry juice', 'Smoothie = a fruit smoothie', 'Hot chocolate = hot chocolate with cheese', 'Coconut lemonade = coconut lemonade',
          'Orange juice = orange juice', 'Watermelon juice = watermelon juice', 'Milkshake = a banana milkshake', 'Strawberry juice = strawberry juice', 'Lime water = lime water']),
        list('ftdiary', 'Diary', 'thing they put in their diary', 'put {} in their diary', "didn't put {} in their diary", ['Drawing = a drawing', 'Poem = a poem', 'List = a list', 'Recipe = a recipe', 'Sticker = a fruit sticker',
          'Map = a map of the market', 'Photo = a photo', 'Label = a label', 'Joke = a joke', 'Seed = a pressed seed']),
      ] }));

    S.push(story({ id: 'equator', group: G2, title: 'The Equator Line',
      intro: n => `${Cap(WORDS[n])} children visited the line that marks the middle of the world in Ecuador, and tried to balance an egg on the head of a nail.`,
      anchor: count({ id: 'eggtries', name: 'Tries', noun: 'number of tries', start: 2, step: 1, fmt: v => v + ' tries', who: 'tried {} times to balance the egg', neg: "didn't try {} times to balance the egg",
        less: 'tried fewer times than', more: 'tried more times than', by: d => `tried ${WORDS[d]} more time${s_(d)} than` }),
      lists: [
        list('alsotried', 'Also tried', 'other thing they tried', 'also tried {}', "didn't also try {}", ['Eyes shut = walking the line with eyes shut', 'Plughole = watching water swirl down a plughole', 'Sundial = reading a sundial', 'Jump = jumping from north to south',
          'One leg = standing on one leg', 'Weighing = weighing themselves', 'Shadow = looking for their shadow at noon', 'Compass = holding a compass', 'Hopping = hopping along the line', 'Stamp = getting a passport stamp']),
        list('eqprize', 'Prize', 'prize', 'won {}', "didn't win {}", ['Certificate = a certificate', 'Badge = a badge', 'Sticker = a sticker', 'Pencil = a pencil', 'Postcard = a postcard',
          'Magnet = a magnet', 'Keyring = a keyring', 'Rubber = a rubber', 'Ruler = a ruler', 'Egg cup = an egg cup']),
        list('eqwore', 'Dropped eggs into', 'place an egg fell', 'dropped eggs into {}', 'didn\'t drop eggs into {}', ['Hat = a hat', 'Shoe = a shoe', 'Sandpit = a sandpit', 'Pocket = a pocket', 'Handbag = a handbag',
          'Bucket = a bucket', 'Flower pot = a flower pot', 'Hood = a hood', 'Lunch box = a lunch box', 'Drum = a drum']),
      ] }));

    S.push(story({ id: 'mountainlakes', group: G2, title: 'The Mountain Lakes', personName: 'Lake', entity: 'lake', entities: 'lakes', copula: 'is', ownNames: true,
      names: ['Blue Moon', 'Cloud Water', 'Flamingo Water', 'Glass Lake', 'Hidden Tarn', 'Ice Pool', 'Mirror Lake', 'Pebble Pool', 'Red Lagoon', 'Silver Mere'],
      intro: n => `${Cap(WORDS[n])} lakes lie high in the Andes, each a different colour and each with its own visitors.`,
      anchor: count({ id: 'lakeheight', name: 'Height', noun: 'height', start: 3500, step: 100, say: comma, fmt: v => comma(v) + ' m', who: 'lies {} metres up', neg: "doesn't lie {} metres up",
        less: 'lies lower than', more: 'lies higher than', by: d => `lies ${d} metres higher than`, subj: 'the lake that lies {} metres up' }),
      lists: [
        list('lakewater', 'Water', 'colour of water', 'has {} water', "doesn't have {} water", ['Turquoise = turquoise', 'Red = red', 'Emerald = emerald', 'Deep blue = deep blue', 'Green = green',
          'Milky = milky', 'Pink = pink', 'Silvery = silvery', 'Jade = jade', 'Golden = golden'], 'the lake with {} water'),
        list('lakebirds', 'Visited by', 'birds', 'is visited by {}', "isn't visited by {}", ['Flamingos = flamingos', 'Ducks = ducks', 'Coots = coots', 'Ibises = ibises', 'Geese = geese',
          'Gulls = gulls', 'Herons = herons', 'Grebes = grebes', 'Swallows = swallows', 'Hummingbirds = hummingbirds'], 'the lake visited by {}'),
        list('lakeshore', 'Shore', 'what is round it', 'sits among {}', "doesn't sit among {}", ['Reeds = reeds', 'Salt = white salt', 'Black rocks = black rocks', 'Grass = soft grass', 'Snowy peaks = snowy peaks',
          'Cactus = cactus', 'Pink rocks = pink rocks', 'Moss = cushions of moss', 'Hot springs = hot springs', 'Geysers = geysers'], 'the lake among {}'),
      ] }));

    S.push(story({ id: 'potatofarmers', group: G2, title: 'The Potato Farmers', personName: 'Farmer', entity: 'farmer', entities: 'farmers',
      intro: n => `${Cap(WORDS[n])} farmers grow potatoes on the steep fields of the Andes, where there are more kinds of potato than anywhere else.`,
      anchor: count({ id: 'potatokinds', name: 'Kinds', noun: 'number of kinds of potato', start: 10, step: 5, fmt: v => v + ' kinds', who: 'grew {} kinds of potato', neg: "didn't grow {} kinds of potato",
        less: 'grew fewer kinds of potato than', more: 'grew more kinds of potato than', by: d => `grew ${d} more kinds of potato than` }),
      lists: [
        list('potatocolour', 'Favourite', 'favourite potato colour', 'liked {} potatoes best', "didn't like {} potatoes best", ['Purple = purple', 'Yellow = yellow', 'Red = red', 'Blue = blue', 'Pink = pink',
          'White = white', 'Golden = golden', 'Speckled = speckled', 'Black = black', 'Striped = striped'], 'the farmer who liked {} potatoes best'),
        list('potatodish', 'Cooked into', 'dish', 'made their potatoes into {}', "didn't make their potatoes into {}", ['Soup = soup', 'Chips = chips', 'Pie = a pie', 'Stew = a stew', 'Mash = mash',
          'Bread = potato bread', 'Pancakes = pancakes', 'Dumplings = dumplings', 'Salad = a salad', 'Croquettes = croquettes']),
        list('potatosold', 'Sold at', 'place they sold potatoes', 'sold potatoes at {}', "didn't sell potatoes at {}", ['Market = the market', 'Restaurant = a restaurant', 'School = the school', 'Roadside stall = a roadside stall', 'Station = the station',
          'Shop = a shop', 'Hotel = a hotel', 'Festival = a festival', 'Town square = the town square', 'Café = a café']),
      ] }));

    S.push(story({ id: 'hatmakers', group: G2, title: 'The Hat Makers', personName: 'Maker', entity: 'maker', entities: 'makers',
      intro: n => `${Cap(WORDS[n])} hat makers in Ecuador spent a week weaving straw sun hats, the kind people often call Panama hats.`,
      anchor: count({ id: 'hats', name: 'Hats', noun: 'number of hats', start: 3, step: 1, fmt: v => v + ' hats', who: 'finished {} hats', neg: "didn't finish {} hats",
        less: 'finished fewer hats than', more: 'finished more hats than', by: d => `finished ${WORDS[d]} more hat${s_(d)} than` }),
      lists: [
        list('ribbon', 'Squashed hats by', 'way to squash a hat', 'squashed hats by {}', 'didn\'t squash hats by {}', ['Sitting down', 'Sneezing', 'Stacking books', 'Dancing', 'Tripping over',
          'Dropping a melon', 'Leaning back', 'Juggling', 'Napping', 'Chasing a cat']),
        list('hatshape', 'Shape', 'shape of hat', 'made hats with {}', "didn't make hats with {}", ['Wide brim = a wide brim', 'Narrow brim = a narrow brim', 'Rolled brim = a rolled-up brim', 'Flat top = a flat top', 'Pinched top = a pinched top',
          'Floppy brim = a floppy brim', 'Round top = a round top', 'Turned-down brim = a turned-down brim', 'Curly brim = a curly brim', 'Short brim = a short brim']),
        list('hatsoldto', 'Sold to', 'buyer', 'sold a hat to {}', "didn't sell a hat to {}", ['Shop = a shop', 'Tourist = a tourist', 'Film crew = a film crew', 'Farmer = a farmer', 'Fisherman = a fisherman',
          'Bride = a bride', 'Teacher = a teacher', 'Band = a band', 'Gardener = a gardener', 'Museum = a museum']),
      ] }));

    S.push(story({ id: 'rosegrowers', group: G2, title: 'The Rose Growers', personName: 'Grower', entity: 'grower', entities: 'growers',
      intro: n => `${Cap(WORDS[n])} flower growers in the mountains of Ecuador cut fresh roses early one morning, ready to send across the world.`,
      anchor: count({ id: 'roses', name: 'Roses', noun: 'number of roses', start: 100, step: 50, fmt: v => v + ' roses', who: 'cut {} roses before breakfast', neg: "didn't cut {} roses before breakfast",
        less: 'cut fewer roses than', more: 'cut more roses than', by: d => `cut ${d} more roses than` }),
      lists: [
        list('rosecolour', 'Colour', 'colour of roses', 'grew {} roses', "didn't grow {} roses", ['Red = red', 'Yellow = yellow', 'Pink = pink', 'White = white', 'Orange = orange',
          'Peach = peach', 'Purple = purple', 'Cream = cream', 'Striped = striped', 'Coral = coral'], 'the grower of {} roses'),
        list('wrapped', 'Wrapped in', 'wrapping', 'wrapped each bunch in {}', "didn't wrap each bunch in {}", ['Brown paper = brown paper', 'Tissue = tissue paper', 'Cellophane = cellophane', 'Newspaper = newspaper', 'Leaves = big green leaves',
          'Lace = lace', 'Cloth = cloth', 'Card = card', 'Raffia = raffia', 'Netting = netting']),
        list('sentto', 'Sent to', 'city', 'sent flowers to {}', "didn't send flowers to {}", ['Paris = Paris', 'Tokyo = Tokyo', 'London = London', 'Toronto = Toronto', 'Madrid = Madrid',
          'Berlin = Berlin', 'Sydney = Sydney', 'Dubai = Dubai', 'New York = New York', 'Rome = Rome']),
      ] }));

    S.push(story({ id: 'observatories', group: G2, title: 'The Observatories', personName: 'Observatory', entity: 'observatory', entities: 'observatories', copula: 'is', ownNames: true,
      names: ['Comet Watch', 'Desert Star', 'Eagle Eye', 'Far Sight', 'Moon Dome', 'Night Owl', 'Orion Hill', 'Polar Point', 'Silver Eye', 'Twinkle Top'],
      intro: n => `${Cap(WORDS[n])} observatories sit on the dry mountains of the Chilean desert, where the night sky is wonderfully clear.`,
      anchor: count({ id: 'telescopes', name: 'Telescopes', noun: 'number of telescopes', start: 2, step: 1, fmt: v => v + ' telescopes', who: 'holds {} telescopes', neg: "doesn't hold {} telescopes",
        less: 'holds fewer telescopes than', more: 'holds more telescopes than', by: d => `holds ${WORDS[d]} more telescope${s_(d)} than`, subj: 'the observatory with {} telescopes' }),
      lists: [
        list('dome', 'Visited by', 'night visitor', 'gets visits from {}', 'doesn\'t get visits from {}', ['Fox = a fox', 'Llama = a llama', 'Owl = an owl', 'Mouse = a mouse', 'Stray dog = a stray dog',
          'Moth = a moth', 'Lizard = a lizard', 'Condor = a condor', 'Rabbit = a rabbit', 'Lost camper = a lost camper'], 'the observatory that gets visits from {}'),
        list('bestfor', 'Best for', 'best thing to watch', 'is best for watching {}', "isn't best for watching {}", ['Moon = the Moon', 'Comets = comets', 'Milky Way = the Milky Way', 'Saturn = Saturn', 'Jupiter = Jupiter',
          'Shooting stars = shooting stars', 'Mars = Mars', 'Southern Cross = the Southern Cross', 'Galaxies = faraway galaxies', 'Star clusters = star clusters'], 'the observatory best for watching {}'),
        list('roadend', 'Midnight snack', 'midnight snack', 'serves {} at midnight', 'doesn\'t serve {} at midnight', ['Cheese toast', 'Hot soup', 'Popcorn', 'Cold pizza', 'Pancakes',
          'Cocoa', 'Jam sandwiches', 'Noodles', 'Porridge', 'Star biscuits'], 'the observatory that serves {} at midnight'),
      ] }));

    // ---------- The Amazon and Brazil (21-30) ----------
    const G3 = 'The Amazon and Brazil';

    S.push(story({ id: 'canopylodge', group: G3, title: 'The Canopy Lodge',
      intro: n => `${Cap(WORDS[n])} children stayed at a lodge deep in the Amazon rainforest and climbed a tall tower to look out over the treetops.`,
      anchor: count({ id: 'monkeys', name: 'Monkeys', noun: 'number of monkeys', start: 2, step: 1, fmt: v => v + ' monkeys', who: 'spotted {} monkeys', neg: "didn't spot {} monkeys",
        less: 'spotted fewer monkeys than', more: 'spotted more monkeys than', by: d => `spotted ${WORDS[d]} more monkey${s_(d)} than` }),
      lists: [
        list('clsaw', 'Also saw', 'other creature', 'caught sight of {}', "didn't catch sight of {}", ['Toucan = a toucan', 'Tree frog = a tree frog', 'Sloth = a sloth', 'Morpho = a blue morpho butterfly', 'Macaw = a macaw',
          'Anteater = an anteater', 'Tapir = a tapir', 'Kinkajou = a kinkajou', 'Iguana = an iguana', 'Woodpecker = a woodpecker']),
        list('clslept', 'Slept in', 'bed', 'slept in {}', "didn't sleep in {}", ['Hammock = a hammock', 'Bunk = a bunk bed', 'Stilt tent = a tent on stilts', 'Treehouse = a treehouse', 'Cabin = a wooden cabin',
          'Thatched hut = a thatched hut', 'Net bed = a bed with a mosquito net', 'Loft = a loft', 'Camp bed = a camp bed', 'Deck = a sleeping bag on the deck']),
        list('cltorch', 'Woken by', 'wake-up noise', 'was woken by {}', 'wasn\'t woken by {}', ['Raindrop = a raindrop', 'Falling mango = a falling mango', 'Noisy parrot = a noisy parrot', 'Croaking frog = a croaking frog', 'Snoring guide = a snoring guide',
          'Thunderstorm = a thunderstorm', 'Buzzing bee = a buzzing bee', 'Cockerel = a cockerel', 'Singing cook = a singing cook', 'Creaky ladder = a creaky ladder']),
      ] }));

    S.push(story({ id: 'riverdolphins', group: G3, title: 'The Pink River Dolphins',
      intro: n => `${Cap(WORDS[n])} children paddled canoes along a quiet stretch of the Amazon, looking out for the pink river dolphins.`,
      anchor: count({ id: 'dolphins', name: 'Dolphins', noun: 'number of dolphins', start: 2, step: 1, fmt: v => v + ' dolphins', who: 'counted {} dolphins', neg: "didn't count {} dolphins",
        less: 'counted fewer dolphins than', more: 'counted more dolphins than', by: d => `counted ${WORDS[d]} more dolphin${s_(d)} than` }),
      lists: [
        list('canoe', 'Looked like', 'what dolphins looked like', 'said pink dolphins looked like {}', 'didn\'t say pink dolphins looked like {}', ['Giant prawns', 'Bubblegum', 'Balloons', 'Flying sausages', 'Wet piglets',
          'Ice lollies', 'Rubber toys', 'Ballet shoes', 'Candyfloss', 'Slippery soap']),
        list('rdsaw', 'Also saw', 'other thing they saw', 'saw {}', "didn't see {}", ['Water lily = a giant water lily', 'Kingfisher = a kingfisher', 'Capybara = a capybara', 'Turtle = a turtle', 'Otter = a giant otter',
          'Heron = a heron', 'Butterflies = a cloud of butterflies', 'Squirrel monkey = a squirrel monkey', 'Parrots = a pair of parrots', 'Jumping fish = a jumping fish']),
        list('rdsnack', 'Snack', 'snack', 'nibbled {}', "didn't nibble {}", ['Brazil nuts = Brazil nuts', 'Banana chips = banana chips', 'Cheese roll = a cheese roll', 'Passion fruit = a passion fruit', 'Pineapple = pineapple',
          'Cassava chips = cassava chips', 'Mango = a mango', 'Biscuits = biscuits', 'Popcorn = popcorn', 'Coconut = coconut']),
      ] }));

    S.push(story({ id: 'beachfootball', group: G3, title: 'Beach Football',
      intro: n => `${Cap(WORDS[n])} children joined in a game of football on a long sandy beach in Brazil, and then had a keepy-uppy contest.`,
      anchor: count({ id: 'keepyuppies', name: 'Keepy-uppies', noun: 'number of keepy-uppies', start: 5, step: 5, fmt: v => String(v), who: 'did {} keepy-uppies', neg: "didn't do {} keepy-uppies",
        less: 'did fewer keepy-uppies than', more: 'did more keepy-uppies than', by: d => `did ${d} more keepy-uppies than` }),
      lists: [
        list('bfshirt', 'Kicked balls into', 'landing place', 'kicked balls into {}', 'didn\'t kick balls into {}', ['Picnic = a picnic', 'Beach bag = a beach bag', 'Paddling pool = a paddling pool', 'Waiter\'s tray = a waiter\'s tray', 'Fishing boat = a fishing boat',
          'Flower bed = a flower bed', 'Drum = a drum', 'Tent = a tent', 'Straw hat = a straw hat', 'Big wave = a big wave']),
        list('bfplayed', 'Played by', 'place they played', 'played by {}', "didn't play by {}", ['Lifeguard tower = the lifeguard tower', 'Ice cream cart = the ice cream cart', 'Volleyball net = the volleyball net', 'Rocks = the rocks', 'Palm trees = the palm trees',
          'Kiosk = a coconut kiosk', 'Pier = the pier', 'Sandcastle = a giant sandcastle', 'Umbrellas = the beach umbrellas', 'Shallows = the shallows']),
        list('bfdrank', 'Drank', 'drink', 'drank {}', "didn't drink {}", ['Coconut water = coconut water', 'Lime juice = lime juice', 'Guava juice = guava juice', 'Water = water', 'Orange juice = orange juice',
          'Mango juice = mango juice', 'Watermelon juice = watermelon juice', 'Lemonade = lemonade', 'Pineapple juice = pineapple juice', 'Iced tea = iced tea']),
      ] }));

    S.push(story({ id: 'nightwalk', group: G3, title: 'The Jungle Night Walk',
      intro: n => `${Cap(WORDS[n])} children went on a night walk through the rainforest with a guide, looking for creatures that only come out after dark.`,
      anchor: count({ id: 'frogs', name: 'Frogs', noun: 'number of frogs', start: 3, step: 1, fmt: v => v + ' frogs', who: 'found {} frogs', neg: "didn't find {} frogs",
        less: 'found fewer frogs than', more: 'found more frogs than', by: d => `found ${WORDS[d]} more frog${s_(d)} than` }),
      lists: [
        list('nwalso', 'Also found', 'other thing they found', 'also found {}', "didn't also find {}", ['Stick insect = a stick insect', 'Fireflies = fireflies', 'Mushroom = a glowing mushroom', 'Owl = an owl', 'Moth = a giant moth',
          'Bat = a bat', 'Snail = a snail', 'Gecko = a gecko', 'Grasshopper = a grasshopper', 'Beetle = a shiny beetle']),
        list('nwwore', 'Jumped at', 'surprise', 'jumped at {}', 'didn\'t jump at {}', ['Shadow = a shadow', 'Falling leaf = a falling leaf', 'Squelchy boot = a squelchy boot', 'Loud hoot = a loud hoot', 'Snapping twig = a snapping twig',
          'Big sneeze = a big sneeze', 'Dripping branch = a dripping branch', 'Rustling bush = a rustling bush', 'Rumbling tummy = a rumbling tummy', 'Bright torch = a bright torch']),
        list('nwtorch', 'Frogs sounded', 'frog noise', 'said frogs sounded like {}', 'didn\'t say frogs sounded like {}', ['Doorbells', 'Ducks', 'Rusty springs', 'Hiccups', 'Car horns',
          'Squeaky toys', 'Burps', 'Banjos', 'Old engines', 'Laughing uncles']),
      ] }));

    S.push(story({ id: 'junefestival', group: G3, title: 'The June Festival',
      intro: n => `${Cap(WORDS[n])} children went to a June festival in Brazil, with bunting, a big bonfire, country dancing and games.`,
      anchor: count({ id: 'prizes', name: 'Prizes', noun: 'number of prizes', start: 2, step: 1, fmt: v => v + ' prizes', who: 'won {} prizes', neg: "didn't win {} prizes",
        less: 'won fewer prizes than', more: 'won more prizes than', by: d => `won ${WORDS[d]} more prize${s_(d)} than` }),
      lists: [
        list('jfgame', 'Joined in', 'game', 'joined in {}', "didn't join in {}", ['Fishing game = the fishing game', 'Ring toss = ring toss', 'Sack race = the sack race', 'Tin toss = knock down the tins', 'Egg and spoon = the egg and spoon race',
          'Hook a duck = hook a duck', 'Tug of war = tug of war', 'Hopscotch = hopscotch', 'Musical chairs = musical chairs', 'Bean bag toss = bean bag toss']),
        list('jfate', 'Ate', 'food', 'ate {}', "didn't eat {}", ['Corn cake = corn cake', 'Popcorn = popcorn', 'Peanut brittle = peanut brittle', 'Cheese bread = a cheese bread roll', 'Corn on the cob = corn on the cob',
          'Coconut sweets = coconut sweets', 'Rice pudding = sweet rice pudding', 'Toffee apple = a toffee apple', 'Fudge balls = chocolate fudge balls', 'Pumpkin sweets = pumpkin sweets']),
        list('jfdressed', 'Dressed in', 'outfit', 'dressed up in {}', "didn't dress up in {}", ['Straw hat = a straw hat', 'Checked shirt = a checked shirt', 'Flowery dress = a flowery dress', 'Dungarees = dungarees', 'Patched jeans = patched jeans',
          'Neckerchief = a neckerchief', 'Bonnet = a bonnet', 'Braces = braces', 'Waistcoat = a waistcoat', 'Ribbons = ribbons']),
      ] }));

    S.push(story({ id: 'riverboats', group: G3, title: 'The River Boats', personName: 'Boat', entity: 'boat', entities: 'boats', copula: 'is', ownNames: true,
      names: ['Blue Heron', 'Capybara Belle', 'Dolphin Dancer', 'Happy Toucan', 'Jungle Pearl', 'Lily Pad', 'Morning Star', 'Paddle Pete', 'Sunny Days', 'Wandering Otter'],
      intro: n => `${Cap(WORDS[n])} riverboats chug up and down the Amazon, carrying people in hammocks and all sorts of cargo.`,
      anchor: count({ id: 'hammocks', name: 'Hammocks', noun: 'number of hammocks', start: 20, step: 10, fmt: v => v + ' hammocks', who: 'has {} hammocks', neg: "doesn't have {} hammocks",
        less: 'has fewer hammocks than', more: 'has more hammocks than', by: d => `has ${d} more hammocks than`, subj: 'the boat with {} hammocks' }),
      lists: [
        list('rbhull', 'Snores like', 'snore', 'rocks to snores like {}', 'doesn\'t rock to snores like {}', ['Tuba = a tuba', 'Tractor = a tractor', 'Sea lion = a sea lion', 'Saw = a saw', 'Motorbike = a motorbike',
          'Walrus = a walrus', 'Foghorn = a foghorn', 'Lawnmower = a lawnmower', 'Piglet = a piglet', 'Steam train = a steam train'], 'the riverboat that rocks to snores like {}'),
        list('rbcarries', 'Carries', 'cargo', 'carries {}', "doesn't carry {}", ['Bananas = bananas', 'Chickens = crates of chickens', 'Bicycles = bicycles', 'Piano = a piano', 'Fridges = new fridges',
          'Pineapples = pineapples', 'Post = the post', 'Schoolbooks = schoolbooks', 'Footballs = a net of footballs', 'Mattresses = mattresses'], 'the boat that carries {}'),
        list('rbstops', 'Stops at', 'stop', 'stops at {}', "doesn't stop at {}", ['School = a school', 'Market town = a market town', 'Petrol station = a floating petrol station', 'Sawmill = a sawmill', 'Village = a village',
          'Lodge = a jungle lodge', 'Clinic = a river clinic', 'Fruit farm = a fruit farm', 'Ferry dock = a ferry dock', 'Fishing camp = a fishing camp'], 'the boat that stops at {}'),
      ] }));

    S.push(story({ id: 'tepuis', group: G3, title: 'The Table-top Mountains', personName: 'Mountain', entity: 'mountain', entities: 'mountains', copula: 'is', ownNames: true,
      names: ['Cloud Table', 'Eagle Shelf', "Giant's Anvil", 'Jaguar Rock', 'Kettle Mountain', 'Misty Shelf', 'Parrot Top', 'Rainbow Rock', 'Silent Mesa', 'Thunder Table'],
      intro: n => `${Cap(WORDS[n])} flat-topped mountains rise straight up out of the forest where Venezuela, Guyana and Brazil meet, with strange little worlds on top.`,
      anchor: count({ id: 'tepuiheight', name: 'Height', noun: 'height', start: 2000, step: 100, say: comma, fmt: v => comma(v) + ' m', who: 'rises {} metres high', neg: "doesn't rise {} metres high",
        less: 'is lower than', more: 'is higher than', by: d => `is ${d} metres higher than`, subj: 'the mountain that rises {} metres high' }),
      lists: [
        list('tepuitop', 'On top', 'thing on top', 'has {} on top', "doesn't have {} on top", ['Pitcher plants = pitcher plants', 'Pink rocks = pink rocks', 'Waterfall = a waterfall', 'Black frogs = tiny black frogs', 'Pools = crystal pools',
          'Mist = a blanket of mist', 'Orchids = orchids', 'Cave = a deep cave', 'Rock towers = rock towers', 'Bog = a squelchy bog'], 'the mountain with {} on top'),
        list('tepuiabove', 'Looks down on', 'what lies below', 'looks down on {}', "doesn't look down on {}", ['River = a river', 'Savannah = a savannah', 'Rainforest = a rainforest', 'Village = a village', 'Lake = a lake',
          'Gorge = a gorge', 'Swamp = a swamp', 'Valley = a valley', 'Plain = a wide plain', 'Camp = an explorers\' camp'], 'the mountain above {}'),
        list('tepuiway', 'Reached by', 'way to the top', 'is reached by {}', "isn't reached by {}", ['Long climb = a long climb', 'Helicopter = helicopter', 'Forest trail = a forest trail', 'Ladders = ladders', 'Rope climb = a rope climb',
          'Rocky ramp = a rocky ramp', 'Steep gully = a steep gully', 'Small plane = small plane', 'Canoe and walk = a canoe and a long walk', 'Balloon = hot-air balloon'], 'the mountain reached by {}'),
      ] }));

    S.push(story({ id: 'researchers', group: G3, title: 'The Rainforest Researchers', personName: 'Scientist', entity: 'scientist', entities: 'scientists',
      intro: n => `${Cap(WORDS[n])} scientists spent a month in the Amazon rainforest, each counting the creatures they found.`,
      anchor: count({ id: 'creaturekinds', name: 'Kinds', noun: 'number of kinds of creature', start: 10, step: 5, fmt: v => v + ' kinds', who: 'recorded {} kinds of creature', neg: "didn't record {} kinds of creature",
        less: 'recorded fewer kinds of creature than', more: 'recorded more kinds of creature than', by: d => `recorded ${d} more kinds of creature than` }),
      lists: [
        list('studied', 'Studied', 'creature studied', 'studied {}', "didn't study {}", ['Frogs = frogs', 'Bats = bats', 'Butterflies = butterflies', 'Ants = ants', 'Beetles = beetles',
          'Spiders = spiders', 'Hummingbirds = hummingbirds', 'Fish = fish', 'Moths = moths', 'Snails = snails']),
        list('basecamp', 'Base camp', 'base camp', 'lived in {}', "didn't live in {}", ['Stilt house = a house on stilts', 'Riverboat = a riverboat', 'Hut = a hut', 'Tent = a tent', 'Cabin = a cabin',
          'Hammock camp = a hammock camp', 'Treehouse = a treehouse', 'Floating hut = a floating hut', 'Log cabin = a log cabin', 'Field station = a field station']),
        list('worktool', 'Tool', 'tool', 'worked with {}', "didn't work with {}", ['Camera trap = a camera trap', 'Net = a net', 'Magnifier = a magnifier', 'Notebook = a notebook', 'Microscope = a microscope',
          'Sound recorder = a sound recorder', 'Drone = a drone', 'Torch = a torch', 'Tape measure = a tape measure', 'Binoculars = binoculars']),
      ] }));

    S.push(story({ id: 'sambaschools', group: G3, title: 'The Samba Schools', personName: 'School', entity: 'school', entities: 'schools', copula: 'is', ownNames: true,
      names: ['Blue Lagoon', 'Coconut Grove', 'Dancing Star', 'Golden Parrot', 'Happy Hummingbird', 'Lucky Jaguar', 'Moonlight Drums', 'Pink Flamingo', 'Silver Wave', 'Tropical Sun'],
      intro: n => `${Cap(WORDS[n])} samba schools are getting ready for the big parade in Brazil, each with its own drummers, colours and float.`,
      anchor: count({ id: 'drummers', name: 'Drummers', noun: 'number of drummers', start: 50, step: 10, fmt: v => v + ' drummers', who: 'has {} drummers', neg: "doesn't have {} drummers",
        less: 'has fewer drummers than', more: 'has more drummers than', by: d => `has ${d} more drummers than`, subj: 'the school with {} drummers' }),
      lists: [
        list('sambacolours', 'Colours', 'colours', 'dances in {}', "doesn't dance in {}", ['Green and pink = green and pink', 'Blue and white = blue and white', 'Red and gold = red and gold', 'Purple and silver = purple and silver', 'Yellow and green = yellow and green',
          'All white = all white', 'Red and blue = red and blue', 'Pink and silver = pink and silver', 'Gold and black = gold and black', 'Orange = orange'], 'the school that dances in {}'),
        list('sambafloat', 'Float', 'float', 'builds a float shaped like {}', "doesn't build a float shaped like {}", ['Toucan = a giant toucan', 'Pirate ship = a pirate ship', 'Rocket = a rocket', 'Birthday cake = a birthday cake', 'Dragon = a dragon',
          'Castle = a castle', 'Sun = the Sun', 'Whale = a whale', 'Guitar = a guitar', 'Balloon = a hot-air balloon'], 'the school with a float shaped like {}'),
        list('sambatheme', 'Theme', 'theme', 'chooses {} as its theme', "doesn't choose {} as its theme", ['Sea = the sea', 'Stars = the stars', 'Rainforest = the rainforest', 'Circus = the circus', 'Music = music',
          'Moon = the Moon', 'Dinosaurs = dinosaurs', 'Flowers = flowers', 'Football = football', 'Robots = robots'], 'the school with {} as its theme'),
      ] }));

    S.push(story({ id: 'beachkiosks', group: G3, title: 'The Beach Kiosks', personName: 'Stallholder', entity: 'stallholder', entities: 'stallholders',
      intro: n => `${Cap(WORDS[n])} stallholders ran little kiosks along a busy beach in Brazil, selling fresh coconuts with a straw.`,
      anchor: count({ id: 'coconuts', name: 'Coconuts', noun: 'number of coconuts', start: 20, step: 10, fmt: v => v + ' coconuts', who: 'sold {} coconuts', neg: "didn't sell {} coconuts",
        less: 'sold fewer coconuts than', more: 'sold more coconuts than', by: d => `sold ${d} more coconuts than` }),
      lists: [
        list('kioskmade', 'Also made', 'other food', 'made {}', "didn't make {}", ['Acai bowls = acai bowls', 'Corn on the cob = corn on the cob', 'Cheese bread = cheese bread', 'Grilled cheese = grilled cheese on a stick', 'Smoothies = smoothies',
          'Fruit salad = fruit salad', 'Ice lollies = ice lollies', 'Pancakes = sweet pancakes', 'Sandwiches = sandwiches', 'Popcorn = popcorn']),
        list('kioskumbrella', 'Lost to a wave', 'thing a wave took', 'lost {} to a wave', 'didn\'t lose {} to a wave', ['Menu = a menu', 'Flip-flop = a flip-flop', 'Beach ball = a beach ball', 'Pile of cups = a pile of cups', 'Straw hat = a straw hat',
          'Tea towel = a tea towel', 'Price list = a price list', 'Bucket = a bucket', 'Folding chair = a folding chair', 'Bag of ice = a bag of ice']),
        list('kioskmusic', 'Music', 'instrument', 'played music on {}', "didn't play music on {}", ['Radio = a radio', 'Guitar = a guitar', 'Banjo = a banjo', 'Tambourine = a tambourine', 'Drum = a drum',
          'Harmonica = a harmonica', 'Phone = a phone', 'Flute = a flute', 'Accordion = an accordion', 'Triangle = a triangle']),
      ] }));

    // ---------- The far south (31-40) ----------
    const G4 = 'The far south';

    S.push(story({ id: 'penguincolony', group: G4, title: 'The Penguin Colony',
      intro: n => `${Cap(WORDS[n])} children walked along a windy boardwalk in Patagonia to visit a colony of penguins by the sea.`,
      anchor: count({ id: 'penguins', name: 'Penguins', noun: 'number of penguins', start: 10, step: 5, fmt: v => v + ' penguins', who: 'counted {} penguins', neg: "didn't count {} penguins",
        less: 'counted fewer penguins than', more: 'counted more penguins than', by: d => `counted ${d} more penguins than` }),
      lists: [
        list('penguindoing', 'Watched', 'what the penguin was doing', 'watched a penguin {}', "didn't watch a penguin {}", ['Waddling = waddling', 'Swimming = swimming', 'Feeding a chick = feeding a chick', 'Sleeping = sleeping', 'Diving = diving',
          'Sliding = sliding on its tummy', 'Preening = preening', 'Calling = calling loudly', 'Nest building = building a nest', 'Hopping = hopping over rocks']),
        list('pcwore', 'Penguin pecked', 'thing a penguin pecked', 'had {} pecked by a penguin', 'didn\'t have {} pecked by a penguin', ['Bootlace = a bootlace', 'Glove = a glove', 'Zip = a zip', 'Rucksack = a rucksack', 'Sleeve = a sleeve',
          'Camera strap = a camera strap', 'Bobble hat = a bobble hat', 'Notebook = a notebook', 'Pocket = a pocket', 'Welly = a welly']),
        list('pcsnack', 'Sounded like', 'penguin noise', 'said penguins sounded like {}', 'didn\'t say penguins sounded like {}', ['Donkeys', 'Trumpets', 'Playtime', 'Traffic jams', 'Rusty gates',
          'Football crowds', 'Kazoos', 'Angry geese', 'Brass bands', 'Squeaky toys']),
      ] }));

    S.push(story({ id: 'ranchholiday', group: G4, title: 'The Ranch Holiday',
      intro: n => `${Cap(WORDS[n])} children spent a week on a big ranch on the grassy plains of Argentina, helping with the animals.`,
      anchor: count({ id: 'horsesfed', name: 'Horses', noun: 'number of horses', start: 2, step: 1, fmt: v => v + ' horses', who: 'fed {} horses', neg: "didn't feed {} horses",
        less: 'fed fewer horses than', more: 'fed more horses than', by: d => `fed ${WORDS[d]} more horse${s_(d)} than` }),
      lists: [
        list('horsename', 'Horse', 'horse', 'rode a horse called {}', "didn't ride a horse called {}", ['Chico = Chico', 'Luna = Luna', 'Pampa = Pampa', 'Canela = Canela', 'Tango = Tango',
          'Brisa = Brisa', 'Moro = Moro', 'Pepita = Pepita', 'Rayo = Rayo', 'Nube = Nube']),
        list('ranchjob', 'Helped by', 'job', 'helped by {}', "didn't help by {}", ['Brushing = brushing the horses', 'Eggs = collecting eggs', 'Fence = mending a fence', 'Sheep = rounding up sheep', 'Hay = stacking hay',
          'Trough = filling the water trough', 'Lambs = feeding the lambs', 'Saddles = polishing saddles', 'Milking = milking a cow', 'Weeding = weeding the garden']),
        list('ranchate', 'Barbecue', 'barbecue food', 'ate {} at the barbecue', "didn't eat {} at the barbecue", ['Sausage = a sausage', 'Corn = corn on the cob', 'Baked potato = a baked potato', 'Caramel pancake = a pancake with caramel sauce', 'Burger = a burger',
          'Grilled cheese = grilled cheese', 'Peppers = roast peppers', 'Salad = a salad', 'Bread roll = a bread roll', 'Pumpkin = roast pumpkin']),
      ] }));

    S.push(story({ id: 'glacierwalk', group: G4, title: 'The Glacier Walk',
      intro: n => `${Cap(WORDS[n])} children strapped spikes to their boots and went for a walk on a huge glacier with a guide.`,
      anchor: count({ id: 'cracks', name: 'Cracks', noun: 'number of cracks', start: 2, step: 1, fmt: v => v + ' cracks', who: 'heard {} cracks from the ice', neg: "didn't hear {} cracks from the ice",
        less: 'heard fewer cracks than', more: 'heard more cracks than', by: d => `heard ${WORDS[d]} more crack${s_(d)} than` }),
      lists: [
        list('crampons', 'Looks like', 'what a glacier looks like', 'said glaciers look like {}', 'didn\'t say glaciers look like {}', ['Mint ice cream', 'Crumpled paper', 'Frozen waves', 'Giant meringues', 'Broken plates',
          'Blue marble', 'Whipped cream', 'Cracked mirrors', 'Old teeth', 'Wedding cakes']),
        list('gwsaw', 'Saw', 'thing they saw', 'saw {}', "didn't see {}", ['Ice cave = an ice cave', 'Blue ice = blue ice', 'Crevasse = a deep crevasse', 'Meltwater = a meltwater stream', 'Ice arch = an ice arch',
          'Iceberg = a floating iceberg', 'Condor = a condor', 'Ice tunnel = an ice tunnel', 'Snow bridge = a snow bridge', 'Icicles = giant icicles']),
        list('gwwarm', 'Warmed up with', 'thing they warmed up with', 'warmed up with {}', "didn't warm up with {}", ['Hot chocolate = hot chocolate', 'Soup = soup', 'Tea = a flask of tea', 'Blanket = a fleece blanket', 'Porridge = porridge',
          'Apple juice = hot apple juice', 'Hand warmers = hand warmers', 'Mittens = a pair of mittens', 'Scarf = a long scarf', 'Hot-water bottle = a hot-water bottle']),
      ] }));

    S.push(story({ id: 'footprinttrail', group: G4, title: 'The Dinosaur Footprint Trail',
      intro: n => `${Cap(WORDS[n])} children followed a trail of giant dinosaur footprints pressed into the rocks of Patagonia.`,
      anchor: count({ id: 'footprints', name: 'Footprints', noun: 'number of footprints', start: 5, step: 5, fmt: v => v + ' footprints', who: 'followed {} footprints', neg: "didn't follow {} footprints",
        less: 'followed fewer footprints than', more: 'followed more footprints than', by: d => `followed ${d} more footprints than` }),
      lists: [
        list('favdino', 'Favourite', 'favourite dinosaur', 'liked {} best', "didn't like {} best", ['Long-neck = the long-neck', 'Three-horn = the three-horn', 'Duck-bill = the duck-bill', 'Spiky tail = the spiky tail', 'Sail-back = the sail-back',
          'Tiny runner = the tiny runner', 'Crested = the crested one', 'Bone-head = the bone-head', 'Feathered = the feathered one', 'Armoured = the armoured one']),
        list('dinomade', 'Made', 'thing they made', 'made {}', "didn't make {}", ['Plaster cast = a plaster cast', 'Rubbing = a rubbing', 'Drawing = a drawing', 'Clay model = a clay model', 'Trail map = a map of the trail',
          'Poster = a poster', 'Notes = a page of notes', 'Mask = a dinosaur mask', 'Video = a short video', 'Sign = a sign for the trail']),
        list('dinobought', 'Bought', 'thing they bought', 'bought {}', "didn't buy {}", ['Toy dinosaur = a toy dinosaur', 'Fossil = a fossil', 'Badge = a badge', 'Book = a book', 'Keyring = a keyring',
          'Postcard = a postcard', 'Pencil = a pencil', 'Chocolate egg = a chocolate dinosaur egg', 'Stickers = stickers', 'Cap = a cap']),
      ] }));

    S.push(story({ id: 'icecreamparlour', group: G4, title: 'The Ice Cream Parlour',
      intro: n => `${Cap(WORDS[n])} children visited a famous ice cream parlour in Buenos Aires and tried tiny spoonfuls of lots of flavours.`,
      anchor: count({ id: 'flavours', name: 'Flavours', noun: 'number of flavours', start: 3, step: 1, fmt: v => v + ' flavours', who: 'tried {} flavours', neg: "didn't try {} flavours",
        less: 'tried fewer flavours than', more: 'tried more flavours than', by: d => `tried ${WORDS[d]} more flavour${s_(d)} than` }),
      lists: [
        list('favflavour', 'Favourite', 'favourite flavour', 'loved {} best', "didn't love {} best", ['Dulce de leche = dulce de leche', 'Chocolate = chocolate', 'Lemon = lemon', 'Strawberry = strawberry', 'Mint = mint',
          'Banana = banana', 'Peach = peach', 'Cherry = cherry', 'Vanilla = vanilla', 'Pistachio = pistachio']),
        list('icin', 'Had it in', 'cone or cup', 'had their ice cream in {}', "didn't have their ice cream in {}", ['Cone = a cone', 'Cup = a cup', 'Tub = a tub', 'Waffle bowl = a waffle bowl', 'Wafer cone = a wafer cone',
          'Double cone = a double cone', 'Glass bowl = a glass bowl', 'Tall glass = a tall glass', 'Cookie cup = a cookie cup', 'Pancake = a pancake']),
        list('ictopping', 'Topping', 'topping', 'chose {} on top', "didn't choose {} on top", ['Sprinkles = sprinkles', 'Chocolate sauce = chocolate sauce', 'Nuts = nuts', 'Wafer = a wafer', 'Cherry on top = a cherry',
          'Marshmallows = marshmallows', 'Caramel sauce = caramel sauce', 'Chocolate chips = chocolate chips', 'Cream = cream', 'Fudge = fudge pieces']),
      ] }));

    S.push(story({ id: 'glaciers', group: G4, title: 'The Glaciers', personName: 'Glacier', entity: 'glacier', entities: 'glaciers', copula: 'is', ownNames: true,
      names: ['Blue Giant', 'Crystal Tongue', 'Diamond Falls', 'Frosty Jack', 'Grand Wall', 'Ice Queen', 'Long Snout', 'Marble River', 'Silver Sleeper', 'White Whisper'],
      intro: n => `${Cap(WORDS[n])} great glaciers flow down from the mountains of Patagonia, each ending in a wall of ice above the water.`,
      anchor: count({ id: 'icefront', name: 'Ice front', noun: 'height of the ice front', start: 40, step: 10, fmt: v => v + ' m', who: 'rises {} metres out of the water', neg: "doesn't rise {} metres out of the water",
        less: 'is lower than', more: 'is taller than', by: d => `is ${d} metres taller than`, subj: 'the glacier that rises {} metres out of the water' }),
      lists: [
        list('iceshine', 'Ice', 'colour of the ice', 'shines {}', "doesn't shine {}", ['Bright blue = bright blue', 'White = white', 'Striped = with grey stripes', 'Turquoise = turquoise', 'Silver = silver',
          'Sky blue = sky blue', 'Pearly = pearly white', 'Glassy = glassy', 'Sparkly = sparkly', 'Deep blue = deep blue'], 'the glacier that shines {}'),
        list('iceends', 'Ends in', 'water it ends in', 'ends in {}', "doesn't end in {}", ['Lake = a lake', 'Sea = the sea', 'Fjord = a fjord', 'River = a river', 'Bay = a bay',
          'Lagoon = a lagoon', 'Channel = a channel', 'Cove = a cove', 'Inlet = an inlet', 'Green pool = a green pool'], 'the glacier that ends in {}'),
        list('iceseen', 'Seen from', 'best place to see it', 'is best seen from {}', "isn't best seen from {}", ['Boat = a boat', 'Walkway = a walkway', 'Plane = a plane', 'Hilltop = a hilltop', 'Kayak = a kayak',
          'Cable car = a cable car', 'Lookout = a lookout', 'Beach = a pebble beach', 'Bridge = a bridge', 'Mountain hut = a mountain hut'], 'the glacier best seen from {}'),
      ] }));

    S.push(story({ id: 'tangodancers', group: G4, title: 'The Tango Dancers', personName: 'Dancer', entity: 'dancer', entities: 'dancers',
      intro: n => `${Cap(WORDS[n])} dancers took part in a friendly tango competition in Buenos Aires.`,
      anchor: count({ id: 'tangopoints', name: 'Points', noun: 'number of points', start: 20, step: 5, fmt: v => v + ' points', who: 'won {} points from the judges', neg: "didn't win {} points from the judges",
        less: 'won fewer points than', more: 'won more points than', by: d => `won ${d} more points than` }),
      lists: [
        list('tangowore', 'Wore', 'outfit', 'wore {}', "didn't wear {}", ['Red dress = a red dress', 'Black suit = a black suit', 'Sparkly top = a sparkly top', 'Feather hat = a hat with a feather', 'Blue dress = a blue dress',
          'White suit = a white suit', 'Flowery skirt = a flowery skirt', 'Waistcoat = a waistcoat', 'Black dress = a black dress', 'Silver jacket = a silver jacket']),
        list('tangomusic', 'Danced to', 'music', 'danced to {}', "didn't dance to {}", ['Bandoneon = a bandoneon', 'Violin = a violin', 'Piano = a piano', 'Guitar = a guitar', 'Double bass = a double bass',
          'Flute = a flute', 'Accordion = an accordion', 'Cello = a cello', 'Orchestra = a small orchestra', 'Harp = a harp']),
        list('tangoplace', 'Performed in', 'place they performed', 'performed in {}', "didn't perform in {}", ['Town square = a town square', 'Café = a café', 'Theatre = a theatre', 'Park = a park', 'Ballroom = a ballroom',
          'Street = a cobbled street', 'Museum = a museum', 'Hotel = a hotel', 'Garden = a garden', 'Ship = a ship']),
      ] }));

    S.push(story({ id: 'sheepshearers', group: G4, title: 'The Sheep Shearers', personName: 'Shearer', entity: 'shearer', entities: 'shearers',
      intro: n => `${Cap(WORDS[n])} shearers spent a busy day clipping the woolly coats of the sheep on a farm in Patagonia.`,
      anchor: count({ id: 'sheep', name: 'Sheep', noun: 'number of sheep', start: 20, step: 10, fmt: v => v + ' sheep', who: 'sheared {} sheep', neg: "didn't shear {} sheep",
        less: 'sheared fewer sheep than', more: 'sheared more sheep than', by: d => `sheared ${d} more sheep than` }),
      lists: [
        list('sheepdog', 'Chased sheep from', 'place the sheep hid', 'chased sheep out of {}', 'didn\'t chase sheep out of {}', ['Kitchen = a kitchen', 'Vegetable patch = a vegetable patch', 'Dance hall = a dance hall', 'Post office = a post office', 'Bathroom = a bathroom',
          'Phone box = a phone box', 'Pickup truck = a pickup truck', 'Tent = a tent', 'Garden shed = a garden shed', 'Duck pond = a duck pond']),
        list('shearlunch', 'Looked like', 'what shorn sheep looked like', 'said shorn sheep looked like {}', 'didn\'t say shorn sheep looked like {}', ['Goats', 'Bald uncles', 'Skinny dogs', 'Plucked chickens', 'Peeled eggs',
          'Wet poodles', 'Marshmallows', 'Ghosts', 'Snowmen', 'Babies']),
        list('woolto', 'Wool went to', 'where the wool went', 'sent their wool to {}', "didn't send their wool to {}", ['Mill = a mill', 'Market = a market', 'Knitting shop = a knitting shop', 'Factory = a factory', 'Blanket maker = a blanket maker',
          'Rug maker = a rug maker', 'Jumper shop = a jumper shop', 'School = a school', 'Farm shop = a farm shop', 'Sock maker = a sock maker']),
      ] }));

    S.push(story({ id: 'hillsidelifts', group: G4, title: 'The Hillside Lifts', personName: 'Lift', entity: 'lift', entities: 'lifts', copula: 'is', ownNames: true,
      names: ['Anchor Lift', 'Blue Bird', 'Clifftop', 'Hopper', 'Kite Hill', "Painters' Lift", 'Rattler', 'Tin Cup', 'Up-and-Down', 'Windy Steps'],
      intro: n => `${Cap(WORDS[n])} little hillside lifts carry people up the steep, colourful hills of a port in Chile.`,
      anchor: count({ id: 'liftclimb', name: 'Climb', noun: 'height it climbs', start: 30, step: 10, fmt: v => v + ' m', who: 'climbs {} metres up the hill', neg: "doesn't climb {} metres up the hill",
        less: 'is shorter than', more: 'is longer than', by: d => `climbs ${d} metres more than`, subj: 'the lift that climbs {} metres up the hill' }),
      lists: [
        list('liftcar', 'Squeaks like', 'squeak', 'squeaks like {}', 'doesn\'t squeak like {}', ['Mouse = a mouse', 'Violin = a violin', 'Old bed = an old bed', 'Parrot = a parrot', 'Rusty gate = a rusty gate',
          'New shoe = a new shoe', 'Dolphin = a dolphin', 'Bicycle brake = a bicycle brake', 'Balloon = a balloon', 'Guinea pig = a guinea pig'], 'the lift that squeaks like {}'),
        list('lifttop', 'At the top', 'thing at the top', 'stops at {} at the top', "doesn't stop at {} at the top", ['Café = a café', 'Viewpoint = a viewpoint', 'Painted house = a painted house', 'Park = a park', 'Museum = a museum',
          'Bakery = a bakery', 'Garden = a garden', 'Playground = a playground', 'Bandstand = a bandstand', 'Ice cream shop = an ice cream shop'], 'the lift with {} at the top'),
        list('liftbuilt', 'Carries', 'morning load', 'carries {} every morning', 'doesn\'t carry {} every morning', ['Shopping bags', 'Cats in baskets', 'Cellos', 'Trays of eggs', 'Schoolchildren',
          'Bread rolls', 'Flower sellers', 'Sleepy dogs', 'Milk churns', 'Bicycles'], 'the lift that carries {} every morning'),
      ] }));

    S.push(story({ id: 'barbecuecooks', group: G4, title: 'The Barbecue Cooks', personName: 'Cook', entity: 'cook', entities: 'cooks',
      intro: n => `${Cap(WORDS[n])} cooks fired up their grills at a big outdoor barbecue in Uruguay.`,
      anchor: count({ id: 'sausages', name: 'Sausages', noun: 'number of sausages', start: 20, step: 10, fmt: v => v + ' sausages', who: 'grilled {} sausages', neg: "didn't grill {} sausages",
        less: 'grilled fewer sausages than', more: 'grilled more sausages than', by: d => `grilled ${d} more sausages than` }),
      lists: [
        list('bbqalso', 'Also cooked', 'other thing they cooked', 'cooked {}', "didn't cook {}", ['Corn = corn', 'Peppers = peppers', 'Cheese = a wheel of cheese', 'Pumpkin = pumpkin', 'Mushrooms = mushrooms',
          'Onions = onions', 'Aubergine = aubergine', 'Courgettes = courgettes', 'Sweet potatoes = sweet potatoes', 'Pineapple = pineapple']),
        list('bbqapron', 'Lost to a dog', 'thing a dog took', 'lost {} to a hungry dog', 'didn\'t lose {} to a hungry dog', ['Spatula = a spatula', 'Oven glove = an oven glove', 'Bread roll = a bread roll', 'Tea towel = a tea towel', 'Burger = a burger',
          'Wooden spoon = a wooden spoon', 'Straw hat = a straw hat', 'Kebab = a kebab', 'Napkin = a napkin', 'Big bone = a big bone']),
        list('bbqsauce', 'Sauce', 'sauce', 'served {}', "didn't serve {}", ['Green sauce = green herb sauce', 'Salsa = tomato salsa', 'Garlic sauce = garlic sauce', 'Chilli sauce = chilli sauce', 'Mustard = mustard',
          'Ketchup = ketchup', 'Mayonnaise = mayonnaise', 'Relish = onion relish', 'Pepper sauce = pepper sauce', 'Lemon dressing = lemon dressing']),
      ] }));

    // ---------- On the move (41-50) ----------
    const G5 = 'On the move';

    S.push(story({ id: 'canallocks', group: G5, title: 'Watching the Canal Locks',
      intro: n => `${Cap(WORDS[n])} children stood on a viewing platform at the Panama Canal and watched giant ships rise and fall in the locks.`,
      anchor: count({ id: 'shipswatched', name: 'Ships', noun: 'number of ships', start: 3, step: 1, fmt: v => v + ' ships', who: 'watched {} ships', neg: "didn't watch {} ships",
        less: 'watched fewer ships than', more: 'watched more ships than', by: d => `watched ${WORDS[d]} more ship${s_(d)} than` }),
      lists: [
        list('cheeredship', 'Favourite ship', 'favourite ship', 'cheered for a ship carrying {}', "didn't cheer for a ship carrying {}", ['Cars = cars', 'Bananas = bananas', 'Containers = containers', 'Holidaymakers = holidaymakers', 'Coffee = coffee',
          'Timber = timber', 'Grain = grain', 'Trainers = trainers', 'Fruit juice = fruit juice', 'Tractors = tractors']),
        list('clspotted', 'Spotted', 'creature', 'spotted {}', "didn't spot {}", ['Crocodile = a crocodile', 'Capybara = a capybara', 'Pelican = a pelican', 'Toucan = a toucan', 'Sloth = a sloth',
          'Iguana = an iguana', 'Frigatebird = a frigatebird', 'Turtle = a turtle', 'Monkey = a monkey', 'Heron = a heron']),
        list('clate', 'Ate', 'snack', 'ate {}', "didn't eat {}", ['Plantain = fried plantain', 'Mango = a mango', 'Coconut ice = coconut ice', 'Tortilla = a tortilla', 'Corn cake = a corn cake',
          'Banana = a banana', 'Fish taco = a fish taco', 'Pineapple = a slice of pineapple', 'Empanada = an empanada', 'Rice pudding = rice pudding']),
      ] }));

    S.push(story({ id: 'galapagos', group: G5, title: 'The Galapagos Cruise',
      intro: n => `${Cap(WORDS[n])} children sailed round the Galapagos Islands on a small boat, meeting animals that aren't a bit afraid of people.`,
      anchor: count({ id: 'snorkels', name: 'Snorkelled', noun: 'number of snorkelling trips', start: 2, step: 1, fmt: v => v + ' times', who: 'snorkelled {} times', neg: "didn't snorkel {} times",
        less: 'snorkelled fewer times than', more: 'snorkelled more times than', by: d => `snorkelled ${WORDS[d]} more time${s_(d)} than` }),
      lists: [
        list('galanimal', 'Favourite', 'favourite animal', 'loved {} best', "didn't love {} best", ['Tortoise = the giant tortoise', 'Sea lion = the sea lion', 'Booby = the blue-footed booby', 'Marine iguana = the marine iguana', 'Penguin = the penguin',
          'Frigatebird = the frigatebird', 'Flamingo = the flamingo', 'Red crab = the red crab', 'Stingray = the stingray', 'Fur seal = the fur seal']),
        list('galisland', 'Best day', 'island', 'spent their best day on {}', "didn't spend their best day on {}", ['Santa Cruz = Santa Cruz', 'Isabela = Isabela', 'Floreana = Floreana', 'Santiago = Santiago', 'Fernandina = Fernandina',
          'Genovesa = Genovesa', 'Baltra = Baltra', 'Pinta = Pinta', 'Marchena = Marchena', 'North Seymour = North Seymour']),
        list('galcabin', 'Slept in', 'cabin', 'slept in {}', "didn't sleep in {}", ['Porthole = a cabin with a porthole', 'Bunk bed = a bunk bed', 'Top deck = a top deck room', 'Stairs = a cabin by the stairs', 'Hammock = a hammock on deck',
          'Front = a cabin at the front', 'Back = a cabin at the back', 'Twin room = a twin room', 'Kitchen = a cabin by the kitchen', 'Tiny cabin = a tiny cabin']),
      ] }));

    S.push(story({ id: 'cablecarcity', group: G5, title: 'The Cable Car City',
      intro: n => `${Cap(WORDS[n])} children explored La Paz in Bolivia, where cable cars of every colour float over the rooftops.`,
      anchor: count({ id: 'cablerides', name: 'Rides', noun: 'number of rides', start: 2, step: 1, fmt: v => v + ' rides', who: 'took {} cable car rides', neg: "didn't take {} cable car rides",
        less: 'took fewer rides than', more: 'took more rides than', by: d => `took ${WORDS[d]} more ride${s_(d)} than` }),
      lists: [
        list('cableline', 'Line', 'favourite line', 'liked {} line best', "didn't like {} line best", ['Red = the red', 'Yellow = the yellow', 'Green = the green', 'Blue = the blue', 'Orange = the orange',
          'White = the white', 'Purple = the purple', 'Silver = the silver', 'Brown = the brown', 'Sky blue = the sky blue'], 'the child who liked {} line best'),
        list('cablebelow', 'Saw below', 'thing they saw below', 'looked down on {}', "didn't look down on {}", ['Football pitch = a football pitch', 'Market = a market', 'Rooftop garden = a rooftop garden', 'Playground = a playground', 'Busy street = a busy street',
          'Swimming pool = a swimming pool', 'School = a school', 'Park = a park', 'Bus station = a bus station', 'Basketball = a basketball court']),
        list('cablesnack', 'Snack', 'snack', 'snacked on {}', "didn't snack on {}", ['Pasty = a pasty', 'Popcorn = popcorn', 'Banana = a banana', 'Biscuit = a biscuit', 'Empanada = an empanada',
          'Cheese pastry = a cheese pastry', 'Toasted corn = toasted corn', 'Tangerine = a tangerine', 'Doughnut = a cinnamon doughnut', 'Fruit cup = a fruit cup']),
      ] }));

    S.push(story({ id: 'coachride', group: G5, title: 'The Long Coach Ride',
      intro: n => `${Cap(WORDS[n])} children took a long overnight coach across Argentina with their families, stopping now and then for snacks.`,
      anchor: count({ id: 'slept', name: 'Slept', noun: 'number of hours', start: 2, step: 1, fmt: v => v + ' hours', who: 'slept for {} hours', neg: "didn't sleep for {} hours",
        less: 'slept for less time than', more: 'slept for longer than', by: d => `slept ${WORDS[d]} hour${s_(d)} longer than` }),
      lists: [
        list('coachseat', 'Seat', 'seat', 'sat {}', "didn't sit {}", ['Window = by the window', 'Upstairs front = upstairs at the front', 'Back row = in the back row', 'Aisle = on the aisle', 'Behind driver = behind the driver',
          'Upstairs back = upstairs at the back', 'Door = by the door', 'Middle = in the middle', 'Luggage rack = under the luggage rack', 'Downstairs = downstairs']),
        list('coachgame', 'Played', 'game', 'played {}', "didn't play {}", ['Cards = cards', 'I spy = I spy', 'Word game = a word game', 'Noughts = noughts and crosses', 'Twenty questions = twenty questions',
          'Snap = snap', 'Board game = a travel board game', 'Hangman = hangman', 'Clapping game = a clapping game', 'Dominoes = dominoes']),
        list('coachbought', 'Bought', 'thing they bought at the stop', 'bought {} at the stop', "didn't buy {} at the stop", ['Corn cake = a corn cake', 'Orange = an orange', 'Juice = a carton of juice', 'Toffee = a toffee', 'Crisps = a bag of crisps',
          'Cheese roll = a cheese roll', 'Water = a bottle of water', 'Banana = a banana', 'Sweet bun = a sweet bun', 'Lolly = a lolly']),
      ] }));

    S.push(story({ id: 'trainclouds', group: G5, title: 'The Train to the Clouds',
      intro: n => `${Cap(WORDS[n])} children rode a little train that climbs high into the mountains of northern Argentina, over bridges and through tunnels.`,
      anchor: count({ id: 'tunnels', name: 'Tunnels', noun: 'number of tunnels', start: 3, step: 1, fmt: v => v + ' tunnels', who: 'counted {} tunnels', neg: "didn't count {} tunnels",
        less: 'counted fewer tunnels than', more: 'counted more tunnels than', by: d => `counted ${WORDS[d]} more tunnel${s_(d)} than` }),
      lists: [
        list('carriage', 'Clouds are like', 'what clouds are like', 'compared clouds to {}', 'didn\'t compare clouds to {}', ['Candyfloss', 'Wet wool', 'Cold steam', 'Pillows', 'Soap suds',
          'Sheep', 'Whipped cream', 'Beards', 'Feathers', 'Old curtains']),
        list('tcspotted', 'Spotted', 'thing they spotted', 'spotted {}', "didn't spot {}", ['Cactus = a cactus', 'Viaduct = a viaduct', 'Llama = a llama', 'Snowy peak = a snowy peak', 'Condor = a condor',
          'Salt lake = a salt lake', 'Red rock = a red rock', 'Waterfall = a waterfall', 'Village = a village', 'Flamingos = a flock of flamingos']),
        list('tcwarm', 'Kept warm with', 'thing that kept them warm', 'kept warm with {}', "didn't keep warm with {}", ['Blanket = a blanket', 'Woolly hat = a woolly hat', 'Cocoa = cocoa', 'Hot-water bottle = a hot-water bottle', 'Gloves = gloves',
          'Scarf = a scarf', 'Poncho = a poncho', 'Soup = soup', 'Fleece = a fleece', 'Earmuffs = earmuffs']),
      ] }));

    S.push(story({ id: 'canalships', group: G5, title: 'Ships Through the Canal', personName: 'Ship', entity: 'ship', entities: 'ships', copula: 'is', ownNames: true,
      names: ['Big Pelican', 'Coffee Queen', 'Dolphin Star', 'Harbour Moon', 'Jolly Giant', 'Mango Express', 'Ocean Mule', 'Pacific Dawn', 'Sea Tortoise', 'Tropic Wind'],
      intro: n => `${Cap(WORDS[n])} big container ships are queuing to go through the Panama Canal, each loaded high with boxes.`,
      anchor: count({ id: 'containers', name: 'Containers', noun: 'number of containers', start: 500, step: 100, say: comma, fmt: v => comma(v), who: 'carries {} containers', neg: "doesn't carry {} containers",
        less: 'carries fewer containers than', more: 'carries more containers than', by: d => `carries ${comma(d)} more containers than`, subj: 'the ship carrying {} containers' }),
      lists: [
        list('shiphull', 'In the cabin', 'thing in the captain\'s cabin', 'hides {} in its cabin', 'doesn\'t hide {} in its cabin', ['Goldfish = a goldfish', 'Train set = a train set', 'Orange tree = an orange tree', 'Rocking chair = a rocking chair', 'Drum kit = a drum kit',
          'Football table = a football table', 'Stuffed parrot = a stuffed parrot', 'Jigsaw = a jigsaw', 'Trampoline = a trampoline', 'Cuckoo clock = a cuckoo clock'], 'the ship that hides {} in its cabin'),
        list('shipcargo', 'Cargo', 'main cargo', 'is loaded mostly with {}', "isn't loaded mostly with {}", ['Bananas = bananas', 'Cars = cars', 'Coffee = coffee', 'Trainers = trainers', 'Toys = toys',
          'Tractors = tractors', 'Books = books', 'Bicycles = bicycles', 'Fridges = fridges', 'Fruit juice = fruit juice'], 'the ship loaded mostly with {}'),
        list('shipto', 'Heading for', 'where it is heading', 'heads for {}', "doesn't head for {}", ['Honduras = Honduras', 'El Salvador = El Salvador', 'Peru = Peru', 'Japan = Japan', 'Chile = Chile',
          'Canada = Canada', 'Spain = Spain', 'Korea = Korea', 'Australia = Australia', 'Ecuador = Ecuador'], 'the ship heading for {}'),
      ] }));

    S.push(story({ id: 'ferrycaptains', group: G5, title: 'The River Ferry Captains', personName: 'Captain', entity: 'captain', entities: 'captains',
      intro: n => `${Cap(WORDS[n])} ferry captains spent a busy day taking people and all sorts of things back and forth across a wide river in Paraguay.`,
      anchor: count({ id: 'crossings', name: 'Crossings', noun: 'number of crossings', start: 4, step: 2, fmt: v => v + ' crossings', who: 'made {} crossings', neg: "didn't make {} crossings",
        less: 'made fewer crossings than', more: 'made more crossings than', by: d => `made ${d} more crossings than` }),
      lists: [
        list('ferryload', 'Carried', 'thing on board', 'carried {} on board', "didn't carry {} on board", ['Cars = cars', 'Cow = a cow', 'School band = a school band', 'Wedding party = a wedding party', 'Football team = a football team',
          'Goats = a herd of goats', 'Circus = a circus', 'Bicycles = bicycles', 'Melons = a lorry of melons', 'Choir = a choir']),
        list('ferrycolour', 'Paid with', 'payment', 'was paid with {}', 'wasn\'t paid with {}', ['Pumpkin = a pumpkin', 'Song = a song', 'Jar of honey = a jar of honey', 'Live hen = a live hen', 'Haircut = a haircut',
          'Big fish = a big fish', 'Basket of eggs = a basket of eggs', 'Poem = a poem', 'Birthday cake = a birthday cake', 'Straw hat = a straw hat']),
        list('ferrylunch', 'Lunch', 'lunch', 'ate {} for lunch', "didn't eat {} for lunch", ['Fish stew = fish stew', 'Rice and beans = rice and beans', 'Sandwich = a sandwich', 'Mango = a mango', 'Empanada = an empanada',
          'Soup = soup', 'Corn bread = corn bread', 'Chicken and rice = chicken and rice', 'Fried fish = fried fish', 'Salad = a salad']),
      ] }));

    S.push(story({ id: 'busdrivers', group: G5, title: 'The Mountain Bus Drivers', personName: 'Driver', entity: 'driver', entities: 'drivers',
      intro: n => `${Cap(WORDS[n])} bus drivers took their passengers along winding mountain roads in the Andes, with hairpin bends all the way.`,
      anchor: count({ id: 'hairpins', name: 'Bends', noun: 'number of hairpin bends', start: 10, step: 5, fmt: v => v + ' bends', who: 'took {} hairpin bends', neg: "didn't take {} hairpin bends",
        less: 'took fewer hairpin bends than', more: 'took more hairpin bends than', by: d => `took ${d} more hairpin bends than` }),
      lists: [
        list('buscolour', 'On the dashboard', 'mascot', 'had {} on the dashboard', 'didn\'t have {} on the dashboard', ['Nodding dog = a nodding dog', 'Toy condor = a toy condor', 'Knitted llama = a knitted llama', 'Rubber duck = a rubber duck', 'Wobbly cactus = a wobbly cactus',
          'Plastic king = a plastic king', 'Tiny guitar = a tiny guitar', 'Lucky potato = a lucky potato', 'Teddy = a teddy', 'Snow globe = a snow globe']),
        list('buspassengers', 'Passengers', 'passengers', 'carried {}', "didn't carry {}", ['Choir = a choir', 'Football team = a football team', 'Schoolchildren = schoolchildren', 'Hikers = hikers', 'Brass band = a brass band',
          'Tourists = tourists', 'Wedding party = a wedding party', 'Farmers = farmers', 'Grandparents = grandparents', 'Dance group = a dance group']),
        list('busradio', 'Radio', 'what was on the radio', 'played {} on the radio', "didn't play {} on the radio", ['Cumbia = cumbia', 'Salsa = salsa', 'Folk songs = folk songs', 'Football = the football', 'Pop songs = pop songs',
          'Quiz show = a quiz show', 'Jazz = jazz', 'Story = a story', 'Panpipes = panpipe music', 'Love songs = love songs']),
      ] }));

    S.push(story({ id: 'fjordferries', group: G5, title: 'The Fjord Ferries', personName: 'Ferry', entity: 'ferry', entities: 'ferries', copula: 'is', ownNames: true,
      names: ['Albatross', 'Blue Penguin', 'Condor', 'Fjord Queen', 'Glacier Belle', 'Ice Dancer', 'Kelp Star', 'Puffin', 'Southern Cross', 'Whale Song'],
      intro: n => `${Cap(WORDS[n])} ferries wind their way through the deep, quiet fjords of southern Chile.`,
      anchor: count({ id: 'cabins', name: 'Trip', noun: 'length of trip', start: 2, step: 1, fmt: v => v + ' nights', who: 'takes {} nights', neg: "doesn't take {} nights", less: 'has a shorter trip than', more: 'has a longer trip than',
        by: d => `takes ${WORDS[d]} more night${s_(d)} than`, subj: 'the ferry that takes {} nights' }),
      lists: [
        list('funnel', 'After dark', 'evening fun', 'hosts {} after dark', 'doesn\'t host {} after dark', ['Bingo', 'Charades', 'Card games', 'Quizzes', 'Sing-songs',
          'Film nights', 'Storytelling', 'Dancing lessons', 'Chess contests', 'Magic shows'], 'the ferry that hosts {} after dark'),
        list('sailspast', 'Sails past', 'what it sails past', 'sails past {}', "doesn't sail past {}", ['Glaciers = glaciers', 'Waterfalls = waterfalls', 'Fishing villages = fishing villages', 'Sea lions = sea lions', 'Penguins = penguins',
          'Dolphins = dolphins', 'Volcanoes = volcanoes', 'Hot springs = hot springs', 'Forests = forests', 'Islands = little islands'], 'the ferry that sails past {}'),
        list('ferryserves', 'Serves', 'food on board', 'serves {}', "doesn't serve {}", ['Salmon pie = salmon pie', 'Hot soup = hot soup', 'Cake = cake', 'Pancakes = pancakes', 'Toasties = toasted sandwiches',
          'Apple pie = apple pie', 'Fish and chips = fish and chips', 'Hot chocolate = hot chocolate', 'Scones = scones', 'Empanadas = empanadas'], 'the ferry that serves {}'),
      ] }));

    S.push(story({ id: 'antarcticcrew', group: G5, title: 'The Antarctic Ship Crew', personName: 'Sailor', entity: 'sailor', entities: 'sailors',
      intro: n => `${Cap(WORDS[n])} sailors set off from the southern tip of South America on a ship bound for Antarctica.`,
      anchor: count({ id: 'icebergs', name: 'Icebergs', noun: 'number of icebergs', start: 5, step: 5, fmt: v => v + ' icebergs', who: 'spotted {} icebergs', neg: "didn't spot {} icebergs",
        less: 'spotted fewer icebergs than', more: 'spotted more icebergs than', by: d => `spotted ${d} more icebergs than` }),
      lists: [
        list('crewjob', 'Job', 'job', 'spent the trip {}', "didn't spend the trip {}", ['Cooking = cooking', 'Steering = steering', 'Charts = reading charts', 'Little boats = driving the little boats', 'Ropes = mending ropes',
          'Washing up = washing up', 'Lookout = keeping lookout', 'Engine = fixing the engine', 'Guiding = guiding visitors', 'Weather = checking the weather']),
        list('photographed', 'Photographed', 'animal they photographed', 'photographed {}', "didn't photograph {}", ['Penguins = penguins', 'Seal = a seal', 'Whale tail = a whale\'s tail', 'Albatross = an albatross', 'Petrel = a petrel',
          'Orca = an orca', 'Elephant seal = an elephant seal', 'Skua = a skua', 'Krill = a swarm of krill', 'Dolphins = dolphins']),
        list('crewwore', 'Missed', 'thing they missed', 'missed {}', 'didn\'t miss {}', ['Trees', 'Strawberries', 'Pet cat = a pet cat', 'Hot sun', 'Fresh bread',
          'Football', 'Grass', 'Grandma\'s soup = Grandma\'s soup', 'Long baths', 'Bus rides']),
      ] }));

    return S;
  }
  // Case-number codes for these stories. FIXED FOREVER once published, like the ones in themes.js and packs 2 to 5: never change or reuse one.
  const CODES = { cloudforest: 'CQ', zipline: 'ZL', coffeefarm: 'KO', slothsanctuary: 'YS', volcanovisit: 'VV', volcanoes: 'VO', hangingbridges: 'HB', paintedbuses: 'PZ', reefwardens: 'RZ', birdwatchers: 'BW',
    llamatrek: 'LJ', saltflats: 'QF', lostcity: 'QL', fruittasting: 'FQ', equator: 'EQ', mountainlakes: 'KL', potatofarmers: 'OV', hatmakers: 'HM', rosegrowers: 'RG', observatories: 'OB',
    canopylodge: 'QN', riverdolphins: 'QD', beachfootball: 'KU', nightwalk: 'NW', junefestival: 'JF', riverboats: 'RV', tepuis: 'TT', researchers: 'RH', sambaschools: 'YB', beachkiosks: 'KK',
    penguincolony: 'QP', ranchholiday: 'RX', glacierwalk: 'GK', footprinttrail: 'YF', icecreamparlour: 'XI', glaciers: 'GZ', tangodancers: 'TG', sheepshearers: 'HZ', hillsidelifts: 'HL', barbecuecooks: 'QB',
    canallocks: 'QK', galapagos: 'GP', cablecarcity: 'XK', coachride: 'JK', trainclouds: 'QT', canalships: 'VC', ferrycaptains: 'ZK', busdrivers: 'BD', fjordferries: 'FJ', antarcticcrew: 'AN' };
  const api = { build, CODES };
  if (typeof module !== 'undefined' && module.exports) module.exports = api; else { root.LPPack6 = api; if (root.LPThemes && root.LPThemes.addPack) root.LPThemes.addPack(build(root.LPThemes.NAMES), CODES); }
}
LPPack6Factory(typeof self !== 'undefined' ? self : this);
