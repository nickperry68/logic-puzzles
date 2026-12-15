/* Children's pack 5 (begun 13 Dec 2026): North America and the Caribbean - Canada, the USA, Mexico, the Caribbean, on the move.
 * Same shape as engine/pack4.js. All 50 built (13 Dec 2026). Outlines (signed off): project doc claude/children-pack-5-outlines.md.
 * In each group five stories have children in them (visitors, with the usual names) and five are about the place: invented peaks,
 * lighthouses, boats and so on, or grown-ups at work. Nothing real is measured or put in order; no clue may ever depend on knowing a fact.
 * Nothing political (Nick, 13 Dec): no land acknowledgements, causes or current affairs.
 * A story about things brings its own invented names (ownNames). Those stories give every list and the ordering a subj ("the peak
 * above a jade lake") so a clue never says "the peak who".
 * An item is 'Grid name = how it reads in a clue' (left out: the grid name in lower case).
 * Wording: in one story the ordering and every list start with a different verb; no list sentence has "the", "it" or "them" before
 * the item; in an ordering sentence the number comes straight after the verb or a preposition.
 * Improved 15 Dec 2026 (claude/childrens-stories-checkup.md): weak lists replaced, a few orderings changed. List ids, titles and codes are unchanged,
 * so an old case number opens the same answer pattern in new words.
 */
// a named function, like the engine and themes, so index.html can hand the same code to its background worker
function LPPack5Factory(root) {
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
    const story = o => Object.assign({ k: 4, italics: true, pack: 'Children 5', entity: 'child', entities: 'children', copula: 'was' }, o, { cats: [people(o.personName || 'Child', o.names, o.ownNames)].concat(o.lists) });
    const S = [];

    // ---------- Canada (1-10) ----------
    const G1 = 'Canada';

    S.push(story({ id: 'boatfalls', group: G1, title: 'The Boat to the Falls',
      intro: n => `${Cap(WORDS[n])} children took the boat right up to the thundering waterfall, getting splashed all the way.`,
      anchor: count({ id: 'photos', name: 'Photos', noun: 'number of photos', start: 6, step: 2, fmt: v => v + ' photos', who: 'took {} photos', neg: "didn't take {} photos",
        less: 'took fewer photos than', more: 'took more photos than', by: d => `took ${d} more photos than` }),
      lists: [
        list('poncho', 'Got soaked', 'soaked thing', 'had {} soaked by spray', 'didn\'t have {} soaked by spray', ['Sock = a sock', 'Map = a map', 'Sandwich = a sandwich', 'Ponytail = a ponytail', 'Pocket = a pocket',
          'Ticket = a ticket', 'Shoe = a shoe', 'Notebook = a notebook', 'Teddy = a teddy', 'Hanky = a hanky']),
        list('stood', 'Stood', 'place they stood', 'stood {}', "didn't stand {}", ['Bow = at the bow', 'Rail = by the rail', 'Top deck = on the top deck', 'Steps = by the steps', 'Stern = at the stern',
          'Lifebelt = by a lifebelt', 'Wheelhouse = by the wheelhouse', 'Flagpole = by the flagpole', 'Bench = on a bench', 'Lower deck = on the lower deck']),
        list('boughtafter', 'Falls sound like', 'waterfall noise', 'said waterfalls sounded like {}', 'didn\'t say waterfalls sounded like {}', ['Lions', 'Giant baths', 'Drums', 'Football crowds', 'Thunder',
          'Washing machines', 'Steam trains', 'Stampedes', 'Rockets', 'Applause']),
      ] }));

    S.push(story({ id: 'sugarshack', group: G1, title: 'The Maple Sugar Shack',
      intro: n => `${Cap(WORDS[n])} children spent a frosty morning helping at a maple sugar shack in the woods.`,
      anchor: count({ id: 'sapbuckets', name: 'Sap', noun: 'number of buckets', start: 2, step: 1, fmt: v => v + ' buckets', who: 'carried {} buckets of sap', neg: "didn't carry {} buckets of sap",
        less: 'carried fewer buckets of sap than', more: 'carried more buckets of sap than', by: d => `carried ${WORDS[d]} more bucket${s_(d)} of sap than` }),
      lists: [
        list('shackjob', 'Job', 'job', 'helped by {}', "didn't help by {}", ['Stirring = stirring the pan', 'Logs = stacking logs', 'Bottling = filling bottles', 'Lunch bell = ringing the lunch bell', 'Labels = sticking on labels',
          'Tapping = tapping the trees', 'Sweeping = sweeping the porch', 'Sledge = pulling the sledge', 'Lids = screwing on lids', 'Tasting = tasting the syrup']),
        list('pouredon', 'Poured on', 'thing they poured syrup on', 'poured syrup on {}', "didn't pour syrup on {}", ['Pancakes = pancakes', 'Waffles = waffles', 'Porridge = porridge', 'Snow = fresh snow', 'Ice cream = ice cream',
          'French toast = French toast', 'Yoghurt = yoghurt', 'Crumpets = crumpets', 'Rice pudding = rice pudding', 'Baked apple = a baked apple']),
        list('shacktookhome', 'Took home', 'thing they took home', 'took home {}', "didn't take home {}", ['Maple candy = some maple candy', 'Leaf lolly = a leaf-shaped lolly', 'Maple butter = a pot of maple butter',
          'Tiny bottle = a tiny bottle of syrup', 'Maple biscuits = a bag of maple biscuits', 'Wooden spoon = a wooden spoon', 'Maple toffee = some maple toffee', 'Maple sugar = a bag of maple sugar', 'Tea towel = a tea towel', 'Postcard = a postcard']),
      ] }));

    S.push(story({ id: 'whalewatch', group: G1, title: 'Whale Watching',
      intro: n => `${Cap(WORDS[n])} children went whale watching on a little boat off the Pacific coast.`,
      anchor: count({ id: 'whales', name: 'Whales', noun: 'number of whales', start: 2, step: 1, fmt: v => v + ' whales', who: 'spotted {} whales', neg: "didn't spot {} whales",
        less: 'spotted fewer whales than', more: 'spotted more whales than', by: d => `spotted ${WORDS[d]} more whale${s_(d)} than` }),
      lists: [
        list('caughtsight', 'Also saw', 'other creature', 'caught sight of {}', "didn't catch sight of {}", ['Sea lion = a sea lion', 'Bald eagle = a bald eagle', 'Sea otter = a sea otter', 'Porpoise = a porpoise', 'Seal = a seal',
          'Puffin = a puffin', 'Dolphin = a dolphin', 'Heron = a heron', 'Jellyfish = a jellyfish', 'Starfish = a starfish']),
        list('whalesat', 'Not a whale', 'thing that was not a whale', 'mistook {} for a whale', 'didn\'t mistake {} for a whale', ['Floating log = a floating log', 'Big wave = a big wave', 'Submarine = a submarine', 'Grandpa\'s hat = Grandpa\'s hat', 'Rock = a rock',
          'Upturned boat = an upturned boat', 'Grey cloud = a grey cloud', 'Buoy = a buoy', 'Canoe = a canoe', 'Wet umbrella = a wet umbrella']),
        list('warmedup', 'Warmed up with', 'thing they warmed up with', 'warmed up with {}', "didn't warm up with {}", ['Hot chocolate = a hot chocolate', 'Tomato soup = a cup of tomato soup', 'Blanket = a blanket',
          'Cinnamon bun = a cinnamon bun', 'Woolly hat = a woolly hat', 'Mittens = a pair of mittens', 'Hot apple juice = a hot apple juice', 'Scarf = a scarf', 'Flask of tea = a flask of tea', 'Porridge = a bowl of porridge']),
      ] }));

    S.push(story({ id: 'icehockey', group: G1, title: 'The Ice Hockey Lesson',
      intro: n => `${Cap(WORDS[n])} children had their first ice hockey lesson at the town rink.`,
      anchor: count({ id: 'goals', name: 'Goals', noun: 'number of goals', start: 2, step: 1, fmt: v => v + ' goals', who: 'scored {} goals', neg: "didn't score {} goals",
        less: 'scored fewer goals than', more: 'scored more goals than', by: d => `scored ${WORDS[d]} more goal${s_(d)} than` }),
      lists: [
        list('jersey', 'Skated like', 'way of skating', 'skated like {}', 'didn\'t skate like {}', ['Newborn giraffe = a newborn giraffe', 'Penguin = a penguin', 'Robot = a robot', 'Swan = a swan', 'Crab = a crab',
          'Snowplough = a snowplough', 'Windmill = a windmill', 'Cowboy = a cowboy', 'Wobbly table = a wobbly table', 'Ballet dancer = a ballet dancer']),
        list('helmetsticker', 'Helmet sticker', 'sticker', 'had {} on their helmet', "didn't have {} on their helmet", ['Moose = a moose', 'Maple leaf = a maple leaf', 'Beaver = a beaver', 'Snowflake = a snowflake', 'Loon = a loon',
          'Polar bear = a polar bear', 'Star = a star', 'Lightning = a lightning bolt', 'Pine tree = a pine tree', 'Wolf = a wolf']),
        list('afterhockey', 'Afterwards', 'treat afterwards', 'enjoyed {} afterwards', "didn't enjoy {} afterwards", ['Hot chocolate = a hot chocolate', 'Apple juice = an apple juice', 'Doughnut = a doughnut', 'Chips = a bowl of chips',
          'Pancakes = pancakes', 'Hot dog = a hot dog', 'Popcorn = popcorn', 'Muffin = a muffin', 'Pretzel = a pretzel', 'Milkshake = a milkshake']),
      ] }));

    S.push(story({ id: 'wintercarnival', group: G1, title: 'The Winter Carnival',
      intro: n => `${Cap(WORDS[n])} children each made a snow sculpture for the winter carnival, and the visitors voted for their favourites.`,
      anchor: count({ id: 'votes', name: 'Votes', noun: 'number of votes', start: 5, step: 5, fmt: v => v + ' votes', who: 'won {} votes', neg: "didn't win {} votes",
        less: 'won fewer votes than', more: 'won more votes than', by: d => `won ${d} more votes than` }),
      lists: [
        list('sculpted', 'Sculpted', 'sculpture', 'sculpted {}', "didn't sculpt {}", ['Polar bear = a polar bear', 'Castle = a castle', 'Canoe = a canoe', 'Owl = an owl', 'Moose = a moose',
          'Snowman = a giant snowman', 'Whale = a whale', 'Steam train = a steam train', 'Beaver = a beaver', 'Lighthouse = a lighthouse']),
        list('carnivalhat', 'Laughed at', 'silly sculpture', 'laughed at {}', 'didn\'t laugh at {}', ['Snow sausage = a snow sausage', 'Lopsided cat = a lopsided cat', 'Ice sofa = an ice sofa', 'Giant nose = a giant nose', 'Ice teapot = an ice teapot',
          'Upside-down bus = an upside-down bus', 'Snow hippo = a snow hippo', 'Square football = a square football', 'Wonky robot = a wonky robot', 'Frozen sandwich = a frozen sandwich']),
        list('rode', 'Rode', 'ride', 'rode {}', "didn't ride {}", ['Ice slide = the ice slide', 'Toboggan = a toboggan', 'Sleigh = a horse-drawn sleigh', 'Snow tube = a snow tube', 'Dog sled = a dog sled',
          'Big wheel = the big wheel', 'Ice carousel = the ice carousel', 'Ski lift = the ski lift', 'Pony = a pony', 'Snowmobile = a snowmobile']),
      ] }));

    S.push(story({ id: 'mountainpeaks', group: G1, title: 'The Mountain Peaks', personName: 'Peak', entity: 'peak', entities: 'peaks', copula: 'is', ownNames: true,
      names: ['Bear Paw', 'Cloudcap', 'Eagle Tooth', 'Fox Ridge', 'Grey Lady', 'Jagged Jack', 'Kettle Top', 'Misty Peak', 'Old Grumble', 'Thunder Horn'],
      intro: n => `${Cap(WORDS[n])} peaks rise above the lakes and forests of the Rockies, each with its own way to the top.`,
      anchor: count({ id: 'height', name: 'Height', noun: 'height', start: 2100, step: 100, say: comma, fmt: v => comma(v) + ' m', who: 'stands {} metres high', neg: "doesn't stand {} metres high",
        less: 'is lower than', more: 'is higher than', by: d => `is ${d} metres higher than`, subj: 'the peak that stands {} metres high' }),
      lists: [
        list('peaklake', 'Lake', 'colour of lake', 'sits above {} lake', "doesn't sit above {} lake", ['Turquoise = a turquoise', 'Emerald = an emerald', 'Milky blue = a milky blue', 'Dark green = a dark green', 'Sapphire = a sapphire',
          'Jade = a jade', 'Silver = a silver', 'Teal = a teal', 'Glassy = a glassy', 'Inky = an inky'], 'the peak above {} lake'),
        list('peakhome', 'Home to', 'animal', 'is home to {}', "isn't home to {}", ['Mountain goats = mountain goats', 'Elk = elk', 'Marmots = marmots', 'Bighorn sheep = bighorn sheep', 'Pikas = pikas',
          'Ptarmigans = ptarmigans', 'Caribou = caribou', 'Chipmunks = chipmunks', 'Ravens = ravens', 'Red squirrels = red squirrels'], 'the peak that is home to {}'),
        list('peakway', 'Way up', 'way to the top', 'has {} to the top', "doesn't have {} to the top", ['Gondola = a gondola', 'Forest trail = a forest trail', 'Chairlift = a chairlift', 'Ridge path = a path along a rocky ridge',
          'Zigzag path = a zigzag path', 'Little railway = a little railway', 'Steps = a long flight of steps', 'Meadow path = a meadow path', 'Boulders = a scramble over boulders', 'Waterfall trail = a waterfall trail'], 'the peak with {} to the top'),
      ] }));

    S.push(story({ id: 'traincanada', group: G1, title: 'The Train Across Canada', personName: 'Passenger', entity: 'passenger', entities: 'passengers',
      intro: n => `${Cap(WORDS[n])} passengers took the long train ride across Canada, each getting off at a different stop.`,
      anchor: count({ id: 'trainhours', name: 'Hours', noun: 'number of hours', start: 12, step: 6, fmt: v => v + ' hours', who: 'travelled for {} hours', neg: "didn't travel for {} hours",
        less: 'travelled for less time than', more: 'travelled for longer than', by: d => `travelled ${d} hours longer than` }),
      lists: [
        list('boardedwith', 'Boarded with', 'thing they boarded with', 'boarded with {}', "didn't board with {}", ['Cello = a cello', 'Skis = a pair of skis', 'Paddle = a canoe paddle', 'Hat box = a hat box', 'Guitar = a guitar',
          'Easel = an easel', 'Bicycle = a folding bicycle', 'Fishing rod = a fishing rod', 'Picnic hamper = a picnic hamper', 'Telescope = a telescope']),
        list('trainsat', 'Sat in', 'place they sat', 'sat in {}', "didn't sit in {}", ['Dome car = the dome car', 'Dining car = the dining car', 'Sleeper = a sleeper cabin', 'Front carriage = the front carriage', 'Back carriage = the back carriage',
          'Lounge car = the lounge car', 'Quiet coach = the quiet coach', 'Window seat = a window seat', 'Top bunk = a top bunk', 'Armchair = a big armchair']),
        list('fromwindow', 'Spotted', 'thing they spotted', 'spotted {} from the window', "didn't spot {} from the window", ['Moose = a moose', 'Black bear = a black bear', 'Red barn = a red barn', 'Frozen lake = a frozen lake', 'Waterfall = a waterfall',
          'Eagle = an eagle', 'Wheat field = a wheat field', 'Grain elevator = a grain elevator', 'Wolf = a wolf', 'Covered bridge = a covered bridge']),
      ] }));

    S.push(story({ id: 'lighthouses', group: G1, title: 'The Lighthouses', personName: 'Lighthouse', entity: 'lighthouse', entities: 'lighthouses', copula: 'is', ownNames: true,
      names: ['Anchor Point', 'Barnacle Light', 'Cape Puffin', 'Dory Head', "Fiddler's Light", 'Gull Point', 'Haddock Bay', 'Lobster Rock', 'Pebble Ness', 'Whistle Cove'],
      intro: n => `${Cap(WORDS[n])} lighthouses keep watch along a stretch of the Atlantic coast, each with its own foghorn.`,
      anchor: count({ id: 'steps', name: 'Steps', noun: 'number of steps', start: 60, step: 20, fmt: v => v + ' steps', who: 'has {} steps to the top', neg: "doesn't have {} steps to the top",
        less: 'has fewer steps than', more: 'has more steps than', by: d => `has ${d} more steps than`, subj: 'the lighthouse with {} steps' }),
      lists: [
        list('painted', 'Painted', 'paintwork', 'is painted {}', "isn't painted {}", ['Red stripes = with red and white stripes', 'Plain white = plain white', 'Green and white = green and white', 'Checks = in black and white checks',
          'Yellow = bright yellow', 'Spiral = with a red spiral', 'Blue band = with one blue band', 'Orange top = white with an orange top', 'Grey = pale grey', 'Pink = pink and white'], 'the lighthouse painted {}'),
        list('standson', 'Stands on', 'place it stands', 'stands on {}', "doesn't stand on {}", ['Rocky point = a rocky point', 'Little island = a little island', 'Harbour wall = the harbour wall', 'Sandbar = a sandbar', 'Cliff top = a cliff top',
          'Reef = a reef', 'Pier = the end of a pier', 'Grassy hill = a grassy hill', 'Breakwater = a breakwater', 'Sand dune = a sand dune'], 'the lighthouse on {}'),
        list('foghorn', 'Foghorn', 'sound of the foghorn', 'sounds like {} in the fog', "doesn't sound like {} in the fog", ['Cow = a cow', 'Tuba = a tuba', 'Sleepy whale = a sleepy whale', "Ship's hooter = a ship's hooter", 'Bassoon = a bassoon',
          'Goose = a grumpy goose', 'Bear = a yawning bear', 'Steam train = a steam train', 'Moose = a moose', 'Trombone = a trombone'], 'the lighthouse whose foghorn sounds like {}'),
      ] }));

    S.push(story({ id: 'dogsled', group: G1, title: 'The Dog Sled Race', personName: 'Racer', entity: 'racer', entities: 'racers',
      intro: n => `${Cap(WORDS[n])} racers set off across the snow in the dog sled race.`,
      anchor: placed({ id: 'sledplace', name: 'Finished', verb: 'finished', base: 'finish' }),
      lists: [
        list('leaddog', 'Dogs', 'thing the dogs did', 'laughed when dogs {}', 'didn\'t laugh when dogs {}', ['Sang', 'Rolled over', 'Stole a mitten', 'Sat down', 'Chased snowflakes',
          'Sneezed', 'Got lost', 'Yawned', 'Ate the map', 'Danced']),
        list('sled', 'Shouted', 'shout', 'shouted {}', 'didn\'t shout {}', ['Mush = "mush"', 'Left a bit = "left a bit"', 'Good dogs = "good dogs"', 'Who has the map = "who has the map"', 'Whoa = "whoa"',
          'Dinner time = "dinner time"', 'Mind that tree = "mind that tree"', 'Wheee = "wheee"', 'Nearly there = "nearly there"', 'Faster = "faster"']),
        list('trailsnack', 'Trail snack', 'trail snack', 'packed {} as a trail snack', "didn't pack {} as a trail snack", ['Dried fish = dried fish', 'Oat biscuits = oat biscuits', 'Soup = a flask of soup', 'Cheese = cheese', 'Nuts = a bag of nuts',
          'Flapjack = flapjack', 'Jerky = beef jerky', 'Apple = an apple', 'Sandwich = a sandwich', 'Chocolate = chocolate']),
      ] }));

    S.push(story({ id: 'northernlights', group: G1, title: 'The Northern Lights Lodge', personName: 'Guest', entity: 'guest', entities: 'guests',
      intro: n => `${Cap(WORDS[n])} guests stayed at a lodge in the far north, hoping to see the northern lights.`,
      anchor: count({ id: 'nights', name: 'Waited', noun: 'number of nights', start: 2, step: 1, fmt: v => v + ' nights', who: 'waited {} nights for the lights', neg: "didn't wait {} nights for the lights",
        less: 'waited fewer nights than', more: 'waited more nights than', by: d => `waited ${WORDS[d]} night${s_(d)} longer than` }),
      lists: [
        list('lightcolour', 'Saw', 'colour of the lights', 'saw {} lights', "didn't see {} lights", ['Green = green', 'Pink = pink', 'Violet = violet', 'Green and red = green and red', 'Blue = blue',
          'Yellow-green = yellow-green', 'Crimson = crimson', 'Silvery = silvery', 'Turquoise = turquoise', 'Lilac = lilac']),
        list('watchedfrom', 'Watched from', 'place they watched from', 'watched from {}', "didn't watch from {}", ['Porch = the cabin porch', 'Frozen lake = the frozen lake', 'Snowshoe trail = a snowshoe trail', 'Hot tub = the hot tub', 'Hilltop = a hilltop',
          'Dog sled = a dog sled', 'Lodge window = the lodge window', 'Glass dome = a glass dome', 'Jetty = the jetty', 'Balcony = a balcony']),
        list('keptwarm', 'Kept warm with', 'thing that kept them warm', 'kept warm with {}', "didn't keep warm with {}", ['Fleecy hood = a fleecy hood', 'Hot cocoa = hot cocoa', 'Socks = two pairs of socks', 'Hand warmer = a hand warmer',
          'Blanket = a woolly blanket', 'Earmuffs = earmuffs', 'Sleeping bag = a sleeping bag', 'Snowsuit = a snowsuit', 'Soup = a mug of soup', 'Ginger tea = ginger tea']),
      ] }));

    // ---------- The USA (11-20) ----------
    const G2 = 'The USA';

    S.push(story({ id: 'canyonmule', group: G2, title: 'The Canyon Mule Ride',
      intro: n => `${Cap(WORDS[n])} children rode mules down a winding canyon trail, stopping now and then for a rest.`,
      anchor: count({ id: 'reststops', name: 'Rest stops', noun: 'number of rest stops', start: 2, step: 1, fmt: v => v + ' stops', who: 'made {} rest stops', neg: "didn't make {} rest stops",
        less: 'made fewer rest stops than', more: 'made more rest stops than', by: d => `made ${WORDS[d]} more rest stop${s_(d)} than` }),
      lists: [
        list('mule', 'Mule', 'mule', 'rode {}', "didn't ride {}", ['Pepper = a mule called Pepper', 'Biscuit = a mule called Biscuit', 'Clementine = a mule called Clementine', 'Dusty = a mule called Dusty', 'Pickles = a mule called Pickles',
          'Nutmeg = a mule called Nutmeg', 'Tumbleweed = a mule called Tumbleweed', 'Waffles = a mule called Waffles', 'Buttons = a mule called Buttons', 'Cactus = a mule called Cactus'], 'the child on {}'),
        list('mulehat', 'Mules', 'thing the mules did', 'waited while mules {}', 'didn\'t wait while mules {}', ['Ate a bush', 'Stared', 'Sneezed', 'Admired the view', 'Had a nap',
          'Scratched', 'Argued', 'Sniffed a cactus', 'Yawned', 'Posed for photos']),
        list('canyonspotted', 'Spotted', 'creature', 'spotted {}', "didn't spot {}", ['Condor = a condor', 'Lizard = a lizard', 'Roadrunner = a roadrunner', 'Chipmunk = a chipmunk', 'Hawk = a hawk',
          'Bighorn sheep = a bighorn sheep', 'Raven = a raven', 'Jackrabbit = a jackrabbit', 'Squirrel = a squirrel', 'Tortoise = a desert tortoise']),
      ] }));

    S.push(story({ id: 'juniorrangers', group: G2, title: 'The Junior Rangers',
      intro: n => `${Cap(WORDS[n])} children spent the day as junior rangers in a national park, collecting stamps in their ranger books.`,
      anchor: count({ id: 'rangerstamps', name: 'Stamps', noun: 'number of stamps', start: 3, step: 1, fmt: v => v + ' stamps', who: 'collected {} stamps', neg: "didn't collect {} stamps",
        less: 'collected fewer stamps than', more: 'collected more stamps than', by: d => `collected ${WORDS[d]} more stamp${s_(d)} than` }),
      lists: [
        list('rangerwatched', 'Watched', 'thing they watched', 'watched {}', "didn't watch {}", ['Geyser = a geyser erupt', 'Hot spring = a hot spring steaming', 'Mud pot = a mud pot bubbling', 'Waterfall = a waterfall', 'Sunset = the sunset',
          'River = the river rushing by', 'Storm = a storm rolling past', 'Stars = the stars come out', 'Campfire = the campfire being lit', 'Rainbow = a rainbow over the falls']),
        list('rangerspotted', 'Spotted', 'animal', 'spotted {}', "didn't spot {}", ['Bison = a bison', 'Elk = an elk', 'Beaver = a beaver', 'Pine marten = a pine marten', 'Moose = a moose',
          'Otter = an otter', 'Coyote = a coyote', 'Osprey = an osprey', 'Pronghorn = a pronghorn', 'Black bear = a black bear']),
        list('rangergave', 'Given', 'thing the ranger gave', 'was given {}', "wasn't given {}", ['Badge = a badge', 'Sticker = a sticker', 'Pencil = a pencil', 'Paper hat = a paper ranger hat', 'Certificate = a certificate',
          'Bookmark = a bookmark', 'Patch = a sew-on patch', 'Trail map = a trail map', 'Postcard = a postcard', 'Magnifier = a magnifying glass']),
      ] }));

    S.push(story({ id: 'bigcity', group: G2, title: 'A Day in the Big City',
      intro: n => `${Cap(WORDS[n])} children spent a day exploring the big city on foot, counting the blocks as they went.`,
      anchor: count({ id: 'blocks', name: 'Walked', noun: 'number of blocks', start: 10, step: 5, fmt: v => v + ' blocks', who: 'walked {} blocks', neg: "didn't walk {} blocks",
        less: 'walked fewer blocks than', more: 'walked more blocks than', by: d => `walked ${d} more blocks than` }),
      lists: [
        list('cityrode', 'Rode', 'ride', 'rode {}', "didn't ride {}", ['Taxi = a yellow taxi', 'Subway = the subway', 'Ferry = the harbour ferry', 'Bus tour = an open-top bus', 'Tram = a tram',
          'Bicycle = a hire bicycle', 'Carriage = a horse and carriage', 'Cable car = a cable car', 'Rickshaw = a bicycle rickshaw', 'Water taxi = a water taxi']),
        list('cityate', 'Ate', 'thing they ate', 'ate {}', "didn't eat {}", ['Pretzel = a pretzel', 'Bagel = a bagel', 'Pizza = a slice of pizza', 'Hot dog = a hot dog', 'Cheesecake = a slice of cheesecake',
          'Pancakes = a stack of pancakes', 'Corn dog = a corn dog', 'Sundae = an ice cream sundae', 'Doughnut = a doughnut', 'Cookie = a giant cookie']),
        list('citybest', 'Liked best', 'place they liked best', 'liked {} best', "didn't like {} best", ['Park = the big park', 'Tower = the tall tower', 'Toy shop = the toy shop', 'Bridge = the bridge', 'Museum = the dinosaur museum',
          'Zoo = the zoo', 'Aquarium = the aquarium', 'Street band = a street band', 'Fountain = the fountain', 'Skating rink = the skating rink']),
      ] }));

    S.push(story({ id: 'spacecentre', group: G2, title: 'The Space Centre',
      intro: n => `${Cap(WORDS[n])} children spent the day at a space centre, and each had a turn in the rocket simulator.`,
      anchor: count({ id: 'simminutes', name: 'Simulator', noun: 'number of minutes', start: 5, step: 5, fmt: v => v + ' minutes', who: 'spent {} minutes in the simulator', neg: "didn't spend {} minutes in the simulator",
        less: 'spent less time in the simulator than', more: 'spent longer in the simulator than', by: d => `spent ${d} more minutes in the simulator than` }),
      lists: [
        list('triedon', 'Tried on', 'thing they tried on', 'tried on {}', "didn't try on {}", ['Helmet = a space helmet', 'Gloves = a pair of space gloves', 'Moon boots = moon boots', 'Flight suit = a flight suit', 'Backpack = an oxygen backpack',
          'Visor = a gold visor', 'Mission cap = a mission cap', 'Overalls = silver overalls', 'Headset = a headset', 'Wrist computer = a wrist computer']),
        list('spacetasted', 'Tasted', 'space food', 'tasted {}', "didn't taste {}", ['Space ice cream = freeze-dried ice cream', 'Strawberries = space strawberries', 'Apple sauce = apple sauce from a tube', 'Space toast = astronaut toast',
          'Peaches = dried peaches', 'Tortilla = a tortilla', 'Pudding = a pudding pouch', 'Banana chips = banana chips', 'Cheese cubes = cheese cubes', 'Cocoa = a cocoa pouch']),
        list('spacebought', 'Bought', 'thing they bought', 'bought {}', "didn't buy {}", ['Mission patch = a mission patch', 'Model rocket = a model rocket', 'Glow star = a glow star', 'Poster = a poster', 'Space pen = a space pen',
          'Moon rock = a pretend moon rock', 'Keyring = an astronaut keyring', 'Moon globe = a Moon globe', 'T-shirt = a T-shirt', 'Mug = a rocket mug']),
      ] }));

    S.push(story({ id: 'ballgame', group: G2, title: 'The Ball Game',
      intro: n => `${Cap(WORDS[n])} children went to watch a baseball game and sat in different rows of the stadium.`,
      anchor: count({ id: 'rowsback', name: 'Row', noun: 'row', start: 2, step: 1, fmt: v => v + ' rows back', who: 'sat {} rows from the front', neg: "didn't sit {} rows from the front",
        less: 'sat nearer the front than', more: 'sat further back than', by: d => `sat ${WORDS[d]} row${s_(d)} further back than` }),
      lists: [
        list('cheered', 'Cheered for', 'team', 'cheered for {}', "didn't cheer for {}", ['Otters = the Otters', 'Comets = the Comets', 'Raccoons = the Raccoons', 'Hummingbirds = the Hummingbirds', 'Bullfrogs = the Bullfrogs',
          'Lumberjacks = the Lumberjacks', 'Possums = the Possums', 'Sea Lions = the Sea Lions', 'Lightning Bugs = the Lightning Bugs', 'Jackrabbits = the Jackrabbits']),
        list('snackedon', 'Snack', 'snack', 'snacked on {}', "didn't snack on {}", ['Popcorn = popcorn', 'Peanuts = peanuts', 'Nachos = nachos', 'Soft pretzel = a soft pretzel', 'Hot dog = a hot dog',
          'Candyfloss = candyfloss', 'Corn on the cob = corn on the cob', 'Ice lolly = an ice lolly', 'Sunflower seeds = sunflower seeds', 'Burger = a burger']),
        list('waved', 'Waved', 'thing they waved', 'waved {}', "didn't wave {}", ['Foam finger = a foam finger', 'Pennant = a pennant', 'Cap = a cap', 'Rattle = a rattle', 'Team flag = a team flag',
          'Scarf = a scarf', 'Sign = a home-made sign', 'Pompom = a pompom', 'Glove = a baseball glove', 'Towel = a towel']),
      ] }));

    S.push(story({ id: 'canyonlookouts', group: G2, title: 'The Canyon Lookouts', personName: 'Lookout', entity: 'lookout', entities: 'lookouts', copula: 'is', ownNames: true,
      names: ['Bobcat Bluff', 'Coyote Point', 'Echo Rim', "Hawk's Perch", 'Juniper Ledge', 'Kestrel Crag', 'Lizard Rock', 'Owl Arch', "Raven's Rest", 'Thunder Ledge'],
      intro: n => `${Cap(WORDS[n])} lookouts sit along the rim of a great canyon, high above the river below.`,
      anchor: count({ id: 'aboveriver', name: 'Height', noun: 'height', start: 300, step: 100, fmt: v => v + ' m', who: 'stands {} metres above the river', neg: "doesn't stand {} metres above the river",
        less: 'is lower than', more: 'is higher than', by: d => `is ${d} metres higher than`, subj: 'the lookout that stands {} metres above the river' }),
      lists: [
        list('rock', 'Rock', 'colour of rock', 'looks out over {} rock', "doesn't look out over {} rock", ['Red = red', 'Orange = orange', 'Pink = pink', 'Cream = cream', 'Purple = purple',
          'Rusty = rust-coloured', 'Striped = striped', 'Golden = golden', 'Brown = chocolate-brown', 'Grey = grey'], 'the lookout over {} rock'),
        list('bestseen', 'Best seen at', 'time of day', 'is best seen at {}', "isn't best seen at {}", ['Sunrise = sunrise', 'Mid-morning = mid-morning', 'Midday = midday', 'Teatime = teatime', 'Sunset = sunset',
          'Twilight = twilight', 'Moonrise = moonrise', 'Night = night', 'Full moon = full moon', 'Early evening = early evening'], 'the lookout best seen at {}'),
        list('reachedby', 'Reached by', 'way there', 'can be reached by {}', "can't be reached by {}", ['Mule trail = the mule trail', 'Shuttle bus = the shuttle bus', 'Footpath = a footpath', 'Zigzag stair = a zigzag stair', 'Rope bridge = a rope bridge',
          'Jeep track = a jeep track', 'Boardwalk = a boardwalk', 'Ladder = a wooden ladder', 'Scenic road = a scenic road', 'Tunnel = a rock tunnel'], 'the lookout reached by {}'),
      ] }));

    S.push(story({ id: 'paddlesteamers', group: G2, title: 'The Paddle Steamers', personName: 'Steamer', entity: 'steamer', entities: 'steamers', copula: 'is', ownNames: true,
      names: ['Bayou Queen', 'Catfish Kate', 'Firefly', 'Honeysuckle', 'Jubilee', 'Magnolia Belle', 'Pelican Polly', 'River Otter', 'Sassafras', 'Willow Wren'],
      intro: n => `${Cap(WORDS[n])} paddle steamers carry passengers up and down a great river, their paddle wheels churning.`,
      anchor: count({ id: 'decks', name: 'Length', noun: 'length', start: 40, step: 10, fmt: v => v + ' m', who: 'measures {} metres long', neg: "doesn't measure {} metres long", less: 'is shorter than', more: 'is longer than',
        by: d => `is ${d} metres longer than`, subj: 'the steamer that measures {} metres long' }),
      lists: [
        list('steamerband', 'Band', 'kind of band', 'carries {} band', "doesn't carry {} band", ['Jazz = a jazz', 'Ragtime = a ragtime', 'Blues = a blues', 'Bluegrass = a bluegrass', 'Brass = a brass',
          'Swing = a swing', 'Banjo = a banjo', 'Fiddle = a fiddle', 'Washboard = a washboard', 'Zydeco = a zydeco'], 'the steamer with {} band'),
        list('funnels', 'Shows off', 'captain\'s collection', 'shows off {}', 'doesn\'t show off {}', ['Antique teapots', 'Rare feathers', 'Old buttons', 'Silly hats', 'Moustache combs',
          'Giant spoons', 'Cuckoo clocks', 'Toy frogs', 'Odd socks', 'Model ducks'], 'the steamer that shows off {}'),
        list('serves', 'Serves', 'food on board', 'serves {}', "doesn't serve {}", ['Gumbo = gumbo', 'Cornbread = cornbread', 'Pecan pie = pecan pie', 'Lemonade = lemonade', 'Peach cobbler = peach cobbler',
          'Hush puppies = hush puppies', 'Iced tea = iced tea', 'Fried chicken = fried chicken', 'Jambalaya = jambalaya', 'Beignets = beignets'], 'the steamer that serves {}'),
      ] }));

    S.push(story({ id: 'redwoods', group: G2, title: 'The Giant Redwoods', personName: 'Tree', entity: 'tree', entities: 'trees', copula: 'is', ownNames: true,
      names: ['Cloud Catcher', 'Elder Moss', 'Forest Crown', "Giant's Thumb", 'Hollow Heart', 'Lantern Tree', 'Old Whisper', 'Quiet Tower', 'Twin Spires', 'Velvet Bark'],
      intro: n => `${Cap(WORDS[n])} giant redwood trees grow in a misty forest near the Pacific coast, each with a name of its own.`,
      anchor: count({ id: 'treeheight', name: 'Height', noun: 'height', start: 80, step: 5, fmt: v => v + ' m', who: 'rises {} metres', neg: "doesn't rise {} metres",
        less: 'is shorter than', more: 'is taller than', by: d => `is ${d} metres taller than`, subj: 'the tree that rises {} metres' }),
      lists: [
        list('treehome', 'Home to', 'creature', 'is home to {}', "isn't home to {}", ['Owl = an owl', 'Squirrel = a squirrel', 'Woodpecker = a woodpecker', 'Bats = a family of bats', 'Salamander = a salamander',
          'Chipmunk = a chipmunk', 'Raccoon = a raccoon', 'Jay = a jay', 'Banana slug = a banana slug', 'Hummingbird = a hummingbird'], 'the tree that is home to {}'),
        list('treefoot', 'At its foot', 'thing at its foot', 'has {} at its foot', "doesn't have {} at its foot", ['Tunnel = a tunnel', 'Hollow = a hollow', 'Bench = a bench', 'Mushrooms = a ring of mushrooms', 'Stream = a little stream',
          'Signpost = a signpost', 'Log seat = a fallen-log seat', 'Ferns = a bed of ferns', 'Moss = a carpet of moss', 'Picnic table = a picnic table'], 'the tree with {} at its foot'),
        list('treereached', 'Reached by', 'way there', 'can be reached by {}', "can't be reached by {}", ['Boardwalk = the boardwalk', 'Fern trail = the fern trail', 'Creek path = the creek path', 'Little train = the little train', 'Stepping stones = stepping stones',
          'Footbridge = a footbridge', 'Log steps = log steps', 'Muddy path = a muddy path', 'Bike trail = a bike trail', 'Horse trail = a horse trail'], 'the tree reached by {}'),
      ] }));

    S.push(story({ id: 'skyscrapers', group: G2, title: 'The Skyscrapers', personName: 'Tower', entity: 'tower', entities: 'towers', copula: 'is', ownNames: true,
      names: ['Acorn Tower', 'Comet Tower', 'Diamond Point', 'Eagle Spire', 'Harbour Heights', 'Lantern Building', 'Maple Tower', 'Ribbon Tower', 'Sparrow Tower', 'Zigzag Tower'],
      intro: n => `${Cap(WORDS[n])} skyscrapers stand side by side in the middle of a busy city, each one different from the rest.`,
      anchor: count({ id: 'floors', name: 'Floors', noun: 'number of floors', start: 40, step: 10, fmt: v => v + ' floors', who: 'has {} floors', neg: "doesn't have {} floors",
        less: 'has fewer floors than', more: 'has more floors than', by: d => `has ${d} more floors than`, subj: 'the tower with {} floors' }),
      lists: [
        list('roof', 'On the roof', 'thing on the roof', 'carries {} on its roof', "doesn't carry {} on its roof", ['Garden = a garden', 'Restaurant = a restaurant', 'Telescopes = a telescope deck', 'Clock = a clock', 'Spire = a spire',
          'Helipad = a helipad', 'Pool = a swimming pool', 'Weathervane = a weathervane', 'Dome = a glass dome', 'Beehives = beehives'], 'the tower with {} on its roof'),
        list('covered', 'Covered in', 'outside', 'is covered in {}', "isn't covered in {}", ['Glass = glass', 'Brick = brick', 'Steel = steel', 'Stone = stone', 'Copper = copper',
          'Marble = marble', 'Blue tiles = blue tiles', 'Mirrors = mirrors', 'Ivy = ivy', 'Wood = wood'], 'the tower covered in {}'),
        list('lobby', 'Lobby', 'thing in the lobby', 'welcomes visitors with {}', "doesn't welcome visitors with {}", ['Fountain = a fountain', 'Piano = a piano', 'Globe = a giant globe', 'Fish pond = a goldfish pond', 'Waterfall = an indoor waterfall',
          'Tree = a tree', 'Model train = a model train', 'Mural = a mural', 'Aquarium = an aquarium', 'Chandelier = a chandelier'], 'the tower with {} in its lobby'),
      ] }));

    S.push(story({ id: 'jazzparade', group: G2, title: 'The Jazz Parade', personName: 'Musician', entity: 'musician', entities: 'musicians',
      intro: n => `${Cap(WORDS[n])} musicians marched one behind another through the streets in a jazz parade.`,
      anchor: placed({ id: 'paradeplace', name: 'Marched', verb: 'marched', base: 'march' }),
      lists: [
        list('instrument', 'Played', 'instrument', 'played {}', "didn't play {}", ['Trumpet = the trumpet', 'Trombone = the trombone', 'Clarinet = the clarinet', 'Sousaphone = the sousaphone', 'Saxophone = the saxophone',
          'Banjo = the banjo', 'Snare drum = the snare drum', 'Bass drum = the bass drum', 'Cornet = the cornet', 'Tuba = the tuba']),
        list('paradewore', 'Wore', 'thing they wore', 'wore {}', "didn't wear {}", ['Straw boater = a straw boater', 'Top hat = a top hat', 'Feathered cap = a feathered cap', 'Bowler hat = a bowler hat', 'Bow tie = a bow tie',
          'Waistcoat = a red waistcoat', 'Sash = a gold sash', 'Spats = white spats', 'Sunglasses = sunglasses', 'Buttonhole = a flower in their buttonhole']),
        list('paradecarried', 'Carried', 'thing they carried', 'carried {}', "didn't carry {}", ['Parasol = a parasol', 'Banner = a banner', 'Feather fan = a feather fan', 'Beads = a string of beads', 'Umbrella = a spotty umbrella',
          'Lantern = a lantern', 'Hanky = a handkerchief', 'Balloon = a balloon', 'Streamers = streamers', 'Sunflower = a sunflower']),
      ] }));

    // ---------- Mexico (21-30) ----------
    const G3 = 'Mexico';

    S.push(story({ id: 'pinata', group: G3, title: 'The Piñata Party',
      intro: n => `${Cap(WORDS[n])} children each had a turn at a different piñata at a birthday party in the garden.`,
      anchor: count({ id: 'sweets', name: 'Sweets', noun: 'number of sweets', start: 4, step: 2, fmt: v => v + ' sweets', who: 'collected {} sweets', neg: "didn't collect {} sweets",
        less: 'collected fewer sweets than', more: 'collected more sweets than', by: d => `collected ${d} more sweets than` }),
      lists: [
        list('pinatashape', 'Piñata', 'piñata', 'whacked {}', "didn't whack {}", ['Star = a star piñata', 'Donkey = a donkey piñata', 'Parrot = a parrot piñata', 'Rocket = a rocket piñata', 'Fish = a fish piñata',
          'Sun = a sun piñata', 'Cactus = a cactus piñata', 'Unicorn = a unicorn piñata', 'Dragon = a dragon piñata', 'Pineapple = a pineapple piñata']),
        list('blindfold', 'Missed and hit', 'thing hit by mistake', 'hit {} by mistake', 'didn\'t hit {} by mistake', ['Garden gnome = a garden gnome', 'Washing line = a washing line', 'Flower pot = a flower pot', 'Tree = a tree', 'Fence = a fence',
          'Deck chair = a deck chair', 'Watering can = a watering can', 'Hedge = a hedge', 'Balloon = a balloon', 'Big cushion = a big cushion']),
        list('keptsweets', 'Kept sweets in', 'thing they kept sweets in', 'kept their sweets in {}', "didn't keep their sweets in {}", ['Paper cone = a paper cone', 'Hat = a hat', 'Pocket = a pocket', 'Basket = a little basket', 'Lunch box = a lunch box',
          'Party bag = a party bag', 'Bucket = a bucket', 'Sock = a clean sock', 'Jam jar = a jam jar', 'Hood = their hood']),
      ] }));

    S.push(story({ id: 'butterflyforest', group: G3, title: 'The Butterfly Forest',
      intro: n => `${Cap(WORDS[n])} children climbed up to a mountain forest where thousands of orange butterflies spend the winter.`,
      anchor: count({ id: 'landed', name: 'Landed on them', noun: 'number of butterflies', start: 2, step: 2, fmt: v => v + ' butterflies', who: 'had {} butterflies land on them', neg: "didn't have {} butterflies land on them",
        less: 'had fewer butterflies land on them than', more: 'had more butterflies land on them than', by: d => `had ${d} more butterflies land on them than` }),
      lists: [
        list('firstlanded', 'First landed on', 'place the first one landed', 'felt the first one land on {}', "didn't feel the first one land on {}", ['Hat = their hat', 'Sleeve = their sleeve', 'Rucksack = their rucksack', 'Nose = their nose', 'Elbow = their elbow',
          'Knee = their knee', 'Hand = their hand', 'Shoe = their shoe', 'Ear = their ear', 'Scarf = their scarf']),
        list('wentup', 'Went up on', 'way up', 'went up on {}', "didn't go up on {}", ['Pony = a pony', 'Mule = a mule', 'Cart = a cart', 'Foot = foot', 'Horse = a horse',
          'Donkey = a donkey', 'Bicycle = a bicycle', 'Shoulders = a grown-up\'s shoulders', 'Chairlift = a chairlift', 'Trailer = a tractor trailer']),
        list('drew', 'Drew', 'drawing', 'drew {}', "didn't draw {}", ['One butterfly = one butterfly', 'Branch = a whole branch of them', 'Forest path = the forest path', 'Flower = a butterfly on a flower', 'Map = a map of the walk',
          'Pine tree = a pine tree', 'Cloud = a cloud of butterflies', 'Caterpillar = a caterpillar', 'Wing = a close-up of a wing', 'Sunbeam = a sunbeam through the trees']),
      ] }));

    S.push(story({ id: 'marketday', group: G3, title: 'Market Day',
      intro: n => `${Cap(WORDS[n])} children spent their pocket money at a busy town market.`,
      anchor: count({ id: 'pesos', name: 'Spent', noun: 'number of pesos', start: 20, step: 10, fmt: v => v + ' pesos', who: 'spent {} pesos', neg: "didn't spend {} pesos",
        less: 'spent less than', more: 'spent more than', by: d => `spent ${d} more pesos than` }),
      lists: [
        list('marketbought', 'Bought', 'thing they bought', 'bought {}', "didn't buy {}", ['Clay whistle = a clay whistle', 'Bracelet = a woven bracelet', 'Wooden cat = a painted wooden cat', 'Spinning top = a spinning top', 'Yo-yo = a wooden yo-yo',
          'Maracas = a pair of maracas', 'Paper flowers = some paper flowers', 'Little guitar = a little guitar', 'Marbles = a bag of marbles', 'Rag doll = a rag doll']),
        list('markettasted', 'Tasted', 'thing they tasted', 'tasted {}', "didn't taste {}", ['Mango = mango with lime', 'Churro = a churro', 'Hot chocolate = hot chocolate', 'Tamale = a tamale', 'Corn = corn on a stick',
          'Watermelon = watermelon with lime', 'Coconut = coconut sweets', 'Quesadilla = a quesadilla', 'Fruit cup = a cup of fruit', 'Rice pudding = rice pudding']),
        list('stall', 'Stall', 'stall', 'shopped at a stall with {}', "didn't shop at a stall with {}", ['Red awning = a red awning', 'Umbrella = a striped umbrella', 'Blue cloth = a blue cloth', 'Paper flags = paper flags', 'Wind chimes = wind chimes',
          'Parrot = a parrot on a perch', 'Radio = a radio playing', 'Baskets = baskets hanging up', 'Lanterns = paper lanterns', 'Bell = a little bell'], 'the child who shopped at the stall with {}'),
      ] }));

    S.push(story({ id: 'swimminghole', group: G3, title: 'The Swimming Hole',
      intro: n => `${Cap(WORDS[n])} children spent a hot afternoon at a swimming hole in the forest, jumping from a wooden platform into the cool water.`,
      anchor: count({ id: 'jumps', name: 'Jumps', noun: 'number of jumps', start: 3, step: 1, fmt: v => v + ' jumps', who: 'jumped {} times from the platform', neg: "didn't jump {} times from the platform",
        less: 'jumped fewer times than', more: 'jumped more times than', by: d => `jumped ${WORDS[d]} more time${s_(d)} than` }),
      lists: [
        list('swimwore', 'Wore', 'thing they wore', 'wore {}', "didn't wear {}", ['Goggles = goggles', 'Armbands = armbands', 'Snorkel = a snorkel', 'Swimming cap = a swimming cap', 'Nose clip = a nose clip',
          'Flippers = flippers', 'Rash vest = a rash vest', 'Water shoes = water shoes', 'Diving mask = a diving mask', 'Ear plugs = ear plugs']),
        list('swimspotted', 'Spotted', 'creature', 'spotted {}', "didn't spot {}", ['Turtle = a turtle', 'Silver fish = tiny silver fish', 'Dragonfly = a dragonfly', 'Swallow = a swallow', 'Bat = a bat',
          'Iguana = an iguana', 'Butterfly = a butterfly', 'Frog = a frog', 'Kingfisher = a kingfisher', 'Toucan = a toucan']),
        list('floatedon', 'Floated on', 'thing they floated on', 'floated on {}', "didn't float on {}", ['Rubber ring = a rubber ring', 'Log = a log', 'Lilo = a lilo', 'Back = their back', 'Foam float = a foam float',
          'Pool noodle = a pool noodle', 'Inner tube = an inner tube', 'Raft = a little raft', 'Body board = a body board', 'Crocodile = an inflatable crocodile']),
      ] }));

    S.push(story({ id: 'tortillas', group: G3, title: 'Making Tortillas',
      intro: n => `${Cap(WORDS[n])} children learned to make tortillas in a family kitchen, flipping them on a hot griddle.`,
      anchor: count({ id: 'flipped', name: 'Flipped', noun: 'number of tortillas', start: 4, step: 2, fmt: v => v + ' tortillas', who: 'flipped {} tortillas', neg: "didn't flip {} tortillas",
        less: 'flipped fewer tortillas than', more: 'flipped more tortillas than', by: d => `flipped ${d} more tortillas than` }),
      lists: [
        list('filled', 'Filled with', 'filling', 'filled theirs with {}', "didn't fill theirs with {}", ['Beans = beans', 'Cheese = cheese', 'Chicken = chicken', 'Avocado = avocado', 'Scrambled egg = scrambled egg',
          'Peppers = peppers', 'Sweetcorn = sweetcorn', 'Mushrooms = mushrooms', 'Potato = potato', 'Courgette = courgette']),
        list('tortilladrank', 'Drank', 'drink', 'drank {}', "didn't drink {}", ['Rice milk = rice milk with cinnamon', 'Hibiscus = hibiscus water', 'Lime water = lime water', 'Hot chocolate = hot chocolate', 'Mango juice = mango juice',
          'Orange juice = orange juice', 'Watermelon = watermelon water', 'Milk = a glass of milk', 'Pineapple = pineapple juice', 'Tamarind = tamarind water']),
        list('apron', 'Landed on', 'landing place', 'landed tortillas on {}', 'didn\'t land tortillas on {}', ['Cat = a cat', 'Lampshade = a lampshade', 'Radio = a radio', 'Clock = a clock', 'Shelf = a shelf',
          'Fruit bowl = a fruit bowl', 'Calendar = a calendar', 'Sleeping uncle = a sleeping uncle', 'Chair = a chair', 'Straw hat = a straw hat']),
      ] }));

    S.push(story({ id: 'pyramiddig', group: G3, title: 'The Pyramid Dig', personName: 'Archaeologist', entity: 'archaeologist', entities: 'archaeologists',
      intro: n => `${Cap(WORDS[n])} archaeologists dug beside an ancient pyramid in the forest, each at a different spot.`,
      anchor: count({ id: 'dugdown', name: 'Dug down', noun: 'depth', start: 2, step: 1, fmt: v => v + ' m', who: 'dug {} metres down', neg: "didn't dig {} metres down",
        less: 'dug less deep than', more: 'dug deeper than', by: d => `dug ${d} metre${s_(d)} deeper than` }),
      lists: [
        list('digfound', 'Found', 'find', 'found {}', "didn't find {}", ['Jade bead = a jade bead', 'Clay whistle = a clay whistle', 'Painted bowl = a painted bowl', 'Stone mask = a stone mask', 'Shell necklace = a shell necklace',
          'Clay figure = a little clay figure', 'Spindle whorl = a spindle whorl', 'Cocoa cup = a cocoa cup', 'Stone mirror = a polished stone mirror', 'Bone flute = a bone flute']),
        list('workedwith', 'Worked with', 'tool', 'worked with {}', "didn't work with {}", ['Trowel = a trowel', 'Soft brush = a soft brush', 'Sieve = a sieve', 'Toothpick = a toothpick', 'Paintbrush = a paintbrush',
          'Dental pick = a dental pick', 'Spoon = a spoon', 'Bucket = a bucket', 'Small spade = a small spade', 'Tweezers = tweezers']),
        list('searchednear', 'Searched near', 'spot', 'searched near {}', "didn't search near {}", ['Great steps = the great steps', 'Ball court = the ball court', 'East wall = the east wall', 'Plaza = the plaza', 'Old well = the old well',
          'Fig tree = a fig tree', 'Carved gate = the carved gate', 'North steps = the north steps', 'Water channel = a water channel', 'Little temple = the little temple']),
      ] }));

    S.push(story({ id: 'mariachi', group: G3, title: 'The Mariachi Bands', personName: 'Band', entity: 'band', entities: 'bands', copula: 'is', ownNames: true,
      names: ['Agave Star', 'Cactus Flower', 'Desert Dove', 'Golden Rooster', 'Hummingbird', 'Lucky Lantern', 'Moonlight', 'Papaya', 'Silver Spur', 'Twilight'],
      intro: n => `${Cap(WORDS[n])} mariachi bands are booked to play around town this weekend, each in its own matching suits.`,
      anchor: count({ id: 'players', name: 'Players', noun: 'number of players', start: 5, step: 1, fmt: v => v + ' players', who: 'has {} players', neg: "doesn't have {} players",
        less: 'has fewer players than', more: 'has more players than', by: d => `has ${WORDS[d]} more player${s_(d)} than`, subj: 'the band with {} players' }),
      lists: [
        list('ledby', 'Led by', 'lead instrument', 'is led by {}', "isn't led by {}", ['Trumpet = a trumpet', 'Violin = a violin', 'Guitar = a guitar', 'Harp = a harp', 'Bass guitar = a big bass guitar',
          'Little guitar = a little guitar', 'Accordion = an accordion', 'Flute = a flute', 'Singer = a singer', 'Marimba = a marimba'], 'the band led by {}'),
        list('suits', 'Suits', 'colour of suits', 'wears {} suits', "doesn't wear {} suits", ['Black and silver = black and silver', 'White = white', 'Deep red = deep red', 'Midnight blue = midnight blue', 'Grey = grey',
          'Cream = cream', 'Emerald = emerald', 'Plum = plum', 'Gold = gold', 'Sky blue = sky blue'], 'the band in {} suits'),
        list('playsat', 'Plays at', 'booking', 'plays at {}', "doesn't play at {}", ['Wedding = a wedding', 'Town square = the town square', 'Birthday = a birthday party', 'Restaurant = a restaurant', 'Festival = a festival',
          'Station = the railway station', 'Market = the market', 'Bandstand = the bandstand', 'Hotel = a hotel', 'River boat = a river boat'], 'the band that plays at {}'),
      ] }));

    S.push(story({ id: 'chocolatemakers', group: G3, title: 'The Chocolate Makers', personName: 'Maker', entity: 'chocolate maker', entities: 'chocolate makers',
      intro: n => `${Cap(WORDS[n])} chocolate makers ground roasted cocoa beans by hand in a village workshop.`,
      anchor: count({ id: 'cocoakg', name: 'Cocoa beans', noun: 'weight of beans', start: 5, step: 5, fmt: v => v + ' kg', who: 'ground {} kilograms of beans', neg: "didn't grind {} kilograms of beans",
        less: 'ground fewer beans than', more: 'ground more beans than', by: d => `ground ${d} more kilograms of beans than` }),
      lists: [
        list('flavoured', 'Flavoured with', 'flavour', 'flavoured theirs with {}', "didn't flavour theirs with {}", ['Cinnamon = cinnamon', 'Vanilla = vanilla', 'Almond = almond', 'Orange peel = orange peel', 'Chilli = a pinch of chilli',
          'Honey = honey', 'Coconut = coconut', 'Peanut = peanut', 'Mint = mint', 'Sea salt = sea salt']),
        list('moulded', 'Shape', 'shape', 'moulded {}', "didn't mould {}", ['Discs = discs', 'Bars = bars', 'Hearts = hearts', 'Stars = stars', 'Buttons = buttons',
          'Coins = coins', 'Shells = shells', 'Squares = squares', 'Animals = little animals', 'Balls = balls']),
        list('soldat', 'Sold at', 'place they sold', 'sold at {}', "didn't sell at {}", ['Market = the market', 'Café = a café', 'Bus station = the bus station', 'Corner shop = a corner shop', 'Bakery = a bakery',
          'Hotel = a hotel', 'Museum shop = a museum shop', 'School fair = a school fair', 'Beach stall = a beach stall', 'Festival = a festival']),
      ] }));

    S.push(story({ id: 'woodcarvers', group: G3, title: 'The Wood Carvers', personName: 'Carver', entity: 'carver', entities: 'carvers',
      intro: n => `${Cap(WORDS[n])} wood carvers each carved and painted a make-believe animal for the craft fair.`,
      anchor: count({ id: 'carvingdays', name: 'Days', noun: 'number of days', start: 3, step: 2, fmt: v => v + ' days', who: 'spent {} days carving', neg: "didn't spend {} days carving",
        less: 'spent fewer days carving than', more: 'spent more days carving than', by: d => `spent ${d} more days carving than` }),
      lists: [
        list('carvedanimal', 'Carved', 'make-believe animal', 'carved {}', "didn't carve {}", ['Winged cat = a winged cat', 'Antler rabbit = a rabbit with antlers', 'Spotted lizard = a spotted lizard', 'Fish-tail owl = an owl with a fish tail', 'Dragon frog = a frog with dragon wings',
          'Horned dog = a dog with horns', 'Beaked lion = a lion with a beak', 'Goat fish = a goat with fins', 'Six-legged cow = a cow with six legs', 'Shell horse = a horse with a snail shell']),
        list('decorated', 'Decorated with', 'pattern', 'decorated theirs with {}', "didn't decorate theirs with {}", ['Dots = dots', 'Stripes = stripes', 'Zigzags = zigzags', 'Tiny flowers = tiny flowers', 'Swirls = swirls',
          'Stars = stars', 'Hearts = hearts', 'Checks = checks', 'Leaves = leaves', 'Moons = moons']),
        list('maincolour', 'Guards', 'thing to guard', 'used carvings to guard {}', 'didn\'t use carvings to guard {}', ['Cake tin = a cake tin', 'Bedroom door = a bedroom door', 'Sweet jar = a sweet jar', 'Vegetable patch = a vegetable patch', 'Hen house = a hen house',
          'Letter box = a letter box', 'Comfy chair = a comfy chair', 'Goldfish = a goldfish', 'Biscuit barrel = a biscuit barrel', 'Secret diary = a secret diary']),
      ] }));

    S.push(story({ id: 'whalelagoon', group: G3, title: 'The Whale Lagoon', personName: 'Boat', entity: 'boat', entities: 'boats', ownNames: true,
      names: ['Blue Heron', 'Coral', 'Dolphin Dancer', 'Gull Wing', 'Little Pelican', 'Manta', 'Pearl', 'Sea Star', 'Tortuga', 'Wave Rider'],
      intro: n => `${Cap(WORDS[n])} little boats took visitors out on a calm lagoon where grey whales come to rest, and each boat counted the whales it saw.`,
      anchor: count({ id: 'whalesseen', name: 'Whales', noun: 'number of whales', start: 2, step: 1, fmt: v => v + ' whales', who: 'counted {} whales', neg: "didn't count {} whales",
        less: 'counted fewer whales than', more: 'counted more whales than', by: d => `counted ${WORDS[d]} more whale${s_(d)} than`, subj: 'the boat that counted {} whales' }),
      lists: [
        list('boatcolour', 'Greeted whales by', 'way to say hello', 'greeted whales by {}', 'didn\'t greet whales by {}', ['Humming', 'Whistling', 'Splashing', 'Waving hats', 'Ringing a bell',
          'Singing', 'Clapping', 'Bowing', 'Drumming', 'Blowing kisses'], 'the boat that greeted whales by {}'),
        list('whaledid', 'Whale', 'thing the whale did', 'met a whale that {}', "didn't meet a whale that {}", ['Rolled over = rolled over', 'Flipper = waved a flipper', 'Spout = blew a spout', 'Underneath = swam underneath', 'Tail = splashed its tail',
          'Calf = had a calf beside it', 'Peeked = peeked out of the water', 'Leapt = leapt right out', 'Sang = sang a whale song', 'Bubbles = blew bubbles'], 'the boat whose whale {}'),
        list('skipper', 'Skipper', 'what the skipper wore', 'had a skipper in {}', "didn't have a skipper in {}", ['Straw hat = a straw hat', 'Sunglasses = sunglasses', 'Red scarf = a red scarf', "Captain's cap = a captain's cap", 'Flowered shirt = a flowered shirt',
          'Bandana = a bandana', 'Life jacket = a bright life jacket', 'Sun visor = a sun visor', 'Striped top = a striped top', 'Raincoat = a yellow raincoat'], 'the boat whose skipper wore {}'),
      ] }));

    // ---------- The Caribbean (31-40) ----------
    const G4 = 'The Caribbean';

    S.push(story({ id: 'carnivalcostumes', group: G4, title: 'The Carnival Costumes',
      intro: n => `${Cap(WORDS[n])} children made costumes for the carnival parade, each with a feathered headdress.`,
      anchor: count({ id: 'feathers', name: 'Feathers', noun: 'number of feathers', start: 10, step: 5, fmt: v => v + ' feathers', who: 'stuck {} feathers on their headdress', neg: "didn't stick {} feathers on their headdress",
        less: 'stuck fewer feathers on their headdress than', more: 'stuck more feathers on their headdress than', by: d => `stuck ${d} more feathers on their headdress than` }),
      lists: [
        list('dressedas', 'Dressed as', 'costume', 'dressed up as {}', "didn't dress up as {}", ['Hummingbird = a hummingbird', 'Butterfly = a butterfly', 'Sun = the Sun', 'Parrotfish = a parrotfish', 'Flamingo = a flamingo',
          'Peacock = a peacock', 'Hibiscus = a hibiscus flower', 'Seahorse = a seahorse', 'Firework = a firework', 'Rainbow = a rainbow']),
        list('sparkled', 'Colour', 'main colour', 'sparkled in {}', "didn't sparkle in {}", ['Gold = gold', 'Turquoise = turquoise', 'Scarlet = scarlet', 'Lime = lime green', 'Purple = purple',
          'Orange = orange', 'Silver = silver', 'Hot pink = hot pink', 'Royal blue = royal blue', 'Yellow = sunshine yellow']),
        list('dancedto', 'Danced to', 'music', 'danced to {}', "didn't dance to {}", ['Steel band = a steel band', 'Drums = drums', 'Brass band = a brass band', 'Calypso = a calypso singer', 'Whistles = whistles',
          'Soca = soca music', 'Music truck = a music truck', 'Shakers = shakers', 'Tambourines = tambourines', 'Guitar = a guitar']),
      ] }));

    S.push(story({ id: 'snorkelling', group: G4, title: 'Snorkelling on the Reef',
      intro: n => `${Cap(WORDS[n])} children went snorkelling over a coral reef from a little boat.`,
      anchor: count({ id: 'fishkinds', name: 'Kinds of fish', noun: 'number of kinds', start: 3, step: 1, fmt: v => v + ' kinds', who: 'spotted {} kinds of fish', neg: "didn't spot {} kinds of fish",
        less: 'spotted fewer kinds of fish than', more: 'spotted more kinds of fish than', by: d => `spotted ${WORDS[d]} more kind${s_(d)} of fish than` }),
      lists: [
        list('sawfirst', 'Saw first', 'first thing they saw', 'saw {} first', "didn't see {} first", ['Parrotfish = a parrotfish', 'Angelfish = an angelfish', 'Turtle = a turtle', 'Starfish = a starfish', 'Ray = a ray',
          'Seahorse = a seahorse', 'Octopus = an octopus', 'Lobster = a lobster', 'Sea urchin = a sea urchin', 'Pufferfish = a pufferfish']),
        list('flippers', 'Fish nibbled', 'nibbled thing', 'had {} nibbled by a fish', 'didn\'t have {} nibbled by a fish', ['Toe = a toe', 'Snorkel = a snorkel', 'Bracelet = a bracelet', 'Flipper = a flipper', 'Hair clip = a hair clip',
          'Swimming cap = a swimming cap', 'Mask = a mask', 'Elbow = an elbow', 'Wristband = a wristband', 'Ponytail = a ponytail']),
        list('boatsnack', 'Boat snack', 'snack', 'munched {} on the boat', "didn't munch {} on the boat", ['Pineapple = pineapple', 'Banana bread = banana bread', 'Mango = mango slices', 'Coconut = coconut chunks', 'Watermelon = watermelon',
          'Plantain chips = plantain chips', 'Guava = a guava', 'Sandwich = a sandwich', 'Rock cake = a rock cake', 'Papaya = papaya']),
      ] }));

    S.push(story({ id: 'beachcricket', group: G4, title: 'Beach Cricket',
      intro: n => `${Cap(WORDS[n])} children played beach cricket on the sand until the tide came in.`,
      anchor: count({ id: 'runs', name: 'Runs', noun: 'number of runs', start: 5, step: 5, fmt: v => v + ' runs', who: 'scored {} runs', neg: "didn't score {} runs",
        less: 'scored fewer runs than', more: 'scored more runs than', by: d => `scored ${d} more runs than` }),
      lists: [
        list('battedwith', 'Batted with', 'bat', 'batted with {}', "didn't bat with {}", ['Real bat = a real cricket bat', 'Driftwood = a piece of driftwood', 'Palm branch = a palm branch', 'Canoe paddle = a canoe paddle', 'Plank = a plank',
          'Tennis racket = a tennis racket', 'Broom = an old broom', 'Plastic bat = a plastic bat', 'Rolling pin = a rolling pin', 'Oar = an oar']),
        list('fielded', 'Fielded', 'place they fielded', 'fielded {}', "didn't field {}", ['Palm tree = by the palm tree', 'Shallows = in the shallows', 'Boat = by the boat', 'Rocks = on the rocks', 'Beach hut = by the beach hut',
          'Sandcastle = by a sandcastle', 'Umbrella = under an umbrella', 'Dunes = in the dunes', 'Lifeguard = by the lifeguard chair', "Water's edge = at the water's edge"]),
        list('cooledoff', 'Cooled off with', 'way to cool off', 'cooled off with {}', "didn't cool off with {}", ['Snow cone = a snow cone', 'Coconut water = coconut water', 'Swim = a swim', 'Ice lolly = an ice lolly', 'Lemonade = lemonade',
          'Shade = a rest in the shade', 'Paper fan = a paper fan', 'Ice cream = an ice cream', 'Wet towel = a wet towel', 'Ginger beer = ginger beer']),
      ] }));

    S.push(story({ id: 'turtlehatching', group: G4, title: 'Turtle Hatching Night',
      intro: n => `${Cap(WORDS[n])} children joined a night walk on the beach to watch baby turtles hatch and scurry down to the sea.`,
      anchor: count({ id: 'hatchlings', name: 'Hatchlings', noun: 'number of hatchlings', start: 5, step: 5, fmt: v => v + ' hatchlings', who: 'counted {} hatchlings', neg: "didn't count {} hatchlings",
        less: 'counted fewer hatchlings than', more: 'counted more hatchlings than', by: d => `counted ${d} more hatchlings than` }),
      lists: [
        list('nestby', 'Nest by', 'place of the nest', 'watched a nest by {}', "didn't watch a nest by {}", ['Driftwood = a driftwood log', 'Sea grape = a sea grape tree', 'Dunes = the dunes', 'Lifeguard hut = the lifeguard hut', 'Palm tree = a palm tree',
          'Rocks = the rocks', 'Signpost = a signpost', 'Fence = a little fence', 'Jetty = the jetty', 'Beach café = the beach café']),
        list('turtlecarried', 'Carried', 'thing they carried', 'carried {}', "didn't carry {}", ['Red torch = a red torch', 'Notebook = a notebook', 'Blanket = a blanket', 'Flask = a flask', 'Water bottle = a water bottle',
          'Clipboard = a clipboard', 'Pencil = a pencil', 'Cushion = a cushion', 'Snacks = a bag of snacks', 'Binoculars = binoculars']),
        list('turtlewore', 'Whispered', 'whisper', 'whispered {}', 'didn\'t whisper {}', ['Good luck = "good luck"', 'That way = "that way"', 'Mind the crab = "mind the crab"', 'Hurry up = "hurry up"', 'Bye-bye = "bye-bye"',
          'Well done = "well done"', 'Keep going = "keep going"', 'Big wave coming = "big wave coming"', 'Hello tiny = "hello tiny"', 'Wrong way = "wrong way"']),
      ] }));

    S.push(story({ id: 'steelpan', group: G4, title: 'The Steel Pan Lesson',
      intro: n => `${Cap(WORDS[n])} children had a steel pan lesson in the village, and each learned some tunes.`,
      anchor: count({ id: 'tunes', name: 'Tunes', noun: 'number of tunes', start: 2, step: 1, fmt: v => v + ' tunes', who: 'learned {} tunes', neg: "didn't learn {} tunes",
        less: 'learned fewer tunes than', more: 'learned more tunes than', by: d => `learned ${WORDS[d]} more tune${s_(d)} than` }),
      lists: [
        list('sticks', 'Sounded like', 'noise at the start', 'sounded like {}', 'didn\'t sound like {}', ['Falling saucepans', 'Church bells', 'Robot hiccups', 'Rain on a roof', 'Dropped spoons',
          'Ice cream vans', 'Raindrops', 'Old doorbells', 'Tap dancers', 'Bouncing marbles']),
        list('favtune', 'Liked best', 'favourite tune', 'liked {} best', "didn't like {} best", ['Calypso = the calypso', 'Lullaby = the lullaby', 'Birthday song = the birthday song', 'Sea shanty = the sea shanty', 'Nursery rhyme = the nursery rhyme',
          'Marching tune = the marching tune', 'Dance tune = the dance tune', 'Rain song = the rain song', 'Mango song = the mango song', 'Fishing song = the fishing song']),
        list('practised', 'Practised', 'place they practised', 'practised {}', "didn't practise {}", ['Mango tree = under a mango tree', 'Veranda = on the veranda', 'Bandstand = at the bandstand', 'Beach hut = in the beach hut', 'Garden = in the garden',
          'Kitchen = in the kitchen', 'Porch = on the porch', 'Harbour = by the harbour', 'Classroom = in the classroom', 'Palm shade = in the shade of a palm']),
      ] }));

    S.push(story({ id: 'littleislands', group: G4, title: 'The Little Islands', personName: 'Island', entity: 'island', entities: 'islands', copula: 'is', ownNames: true,
      names: ['Breadfruit Cay', 'Conch Island', 'Dolphin Key', 'Flamingo Isle', 'Guava Cay', 'Hummingbird Rock', 'Mango Island', 'Pumpkin Cay', 'Starfish Island', 'Turtle Isle'],
      intro: n => `${Cap(WORDS[n])} little islands lie scattered across a turquoise sea, each with its own sandy beaches.`,
      anchor: count({ id: 'beaches', name: 'Beaches', noun: 'number of beaches', start: 2, step: 1, fmt: v => v + ' beaches', who: 'has {} beaches', neg: "doesn't have {} beaches",
        less: 'has fewer beaches than', more: 'has more beaches than', by: d => `has ${WORDS[d]} more ${d > 1 ? 'beaches' : 'beach'} than`, subj: 'the island with {} beaches' }),
      lists: [
        list('grows', 'Grows', 'crop', 'grows {}', "doesn't grow {}", ['Nutmeg = nutmeg', 'Bananas = bananas', 'Limes = limes', 'Coconuts = coconuts', 'Cocoa = cocoa',
          'Pineapples = pineapples', 'Honey = honey', 'Coffee = coffee', 'Oranges = oranges', 'Vanilla = vanilla'], 'the island that grows {}'),
        list('sand', 'Sand', 'colour of sand', 'is ringed by {} sand', "isn't ringed by {} sand", ['White = white', 'Pink = pink', 'Black = black', 'Golden = golden', 'Silvery = silvery',
          'Creamy = creamy', 'Coral = coral-coloured', 'Grey = grey', 'Reddish = reddish', 'Speckled = speckled'], 'the island with {} sand'),
        list('islandreached', 'Reached by', 'way there', 'can be reached by {}', "can't be reached by {}", ['Ferry = the ferry', 'Seaplane = a seaplane', 'Sailing boat = a sailing boat', 'Mail boat = the mail boat', 'Water taxi = a water taxi',
          'Kayak = a kayak', 'Catamaran = a catamaran', 'Fishing boat = a fishing boat', 'Sandbar = a sandbar at low tide', 'Helicopter = a helicopter'], 'the island reached by {}'),
      ] }));

    S.push(story({ id: 'fishingboats', group: G4, title: 'The Fishing Boats', personName: 'Boat', entity: 'boat', entities: 'boats', ownNames: true,
      names: ['Calypso Queen', 'Evening Star', 'Golden Hook', 'Island Girl', 'Lucky Star', 'Morning Glory', 'Pearl Diver', 'Rainbow', 'Sea Biscuit', 'Tradewind'],
      intro: n => `${Cap(WORDS[n])} fishing boats came back into the harbour at sunrise with their morning catch.`,
      anchor: count({ id: 'fishbaskets', name: 'Baskets', noun: 'number of baskets', start: 3, step: 1, fmt: v => v + ' baskets', who: 'landed {} baskets of fish', neg: "didn't land {} baskets of fish",
        less: 'landed fewer baskets of fish than', more: 'landed more baskets of fish than', by: d => `landed ${WORDS[d]} more basket${s_(d)} of fish than`, subj: 'the boat that landed {} baskets of fish' }),
      lists: [
        list('fishboatcolour', 'Followed by', 'follower', 'was followed home by {}', 'wasn\'t followed home by {}', ['Pelican = a pelican', 'Hungry seal = a hungry seal', 'Dolphin = a dolphin', 'Line of gulls = a line of gulls', 'Lost duck = a lost duck',
          'Sea turtle = a sea turtle', 'Rain cloud = a rain cloud', 'Rowing boat = a rowing boat', 'Heron = a heron', 'Nosy ray = a nosy ray'], 'the boat that was followed home by {}'),
        list('caughtmostly', 'Caught', 'main catch', 'caught mostly {}', "didn't catch mostly {}", ['Snapper = snapper', 'Flying fish = flying fish', 'Kingfish = kingfish', 'Lobster = lobster', 'Tuna = tuna',
          'Mackerel = mackerel', 'Grouper = grouper', 'Mahi-mahi = mahi-mahi', 'Crab = crab', 'Sardines = sardines'], 'the boat that caught mostly {}'),
        list('soldto', 'Sold to', 'buyer', 'sold its catch to {}', "didn't sell its catch to {}", ['Hotel = the hotel', 'Market = the market', 'Café = a beach café', 'Neighbours = the neighbours', 'Restaurant = a restaurant',
          'School = the school kitchen', 'Fish shop = the fish shop', 'Cruise ship = a cruise ship', 'Fish fry = the Friday fish fry', 'Hospital = the hospital kitchen'], 'the boat that sold its catch to {}'),
      ] }));

    S.push(story({ id: 'spicemarket', group: G4, title: 'The Spice Market', personName: 'Stallholder', entity: 'stallholder', entities: 'stallholders',
      intro: n => `${Cap(WORDS[n])} stallholders sold jars of spices at the Saturday market by the harbour.`,
      anchor: count({ id: 'jars', name: 'Jars', noun: 'number of jars', start: 10, step: 5, fmt: v => v + ' jars', who: 'sold {} jars', neg: "didn't sell {} jars",
        less: 'sold fewer jars than', more: 'sold more jars than', by: d => `sold ${d} more jars than` }),
      lists: [
        list('spice', 'Spice', 'spice', 'specialised in {}', "didn't specialise in {}", ['Nutmeg = nutmeg', 'Cinnamon = cinnamon', 'Ginger = ginger', 'Vanilla = vanilla', 'Cloves = cloves',
          'Allspice = allspice', 'Bay leaves = bay leaves', 'Turmeric = turmeric', 'Black pepper = black pepper', 'Cocoa sticks = cocoa sticks']),
        list('stallcloth', 'Sneeze scared', 'animal or person', 'scared {} with a sneeze', 'didn\'t scare {} with a sneeze', ['Pigeon = a pigeon', 'Cat = a cat', 'Customer = a customer', 'Goat = a goat', 'Crab = a crab',
          'Donkey = a donkey', 'Seagull = a seagull', 'Parrot = a parrot', 'Mouse = a mouse', 'Mayor = a mayor']),
        list('tasters', 'Tasters', 'taster', 'handed out tasters of {}', "didn't hand out tasters of {}", ['Ginger beer = ginger beer', 'Coconut ice = coconut ice', 'Spiced bun = spiced bun', 'Mango chutney = mango chutney', 'Sorrel = sorrel drink',
          'Pepper sauce = pepper sauce', 'Banana cake = banana cake', 'Guava jam = guava jam', 'Tamarind balls = tamarind balls', 'Nutmeg fudge = nutmeg fudge']),
      ] }));

    S.push(story({ id: 'calypso', group: G4, title: 'The Calypso Contest', personName: 'Singer', entity: 'singer', entities: 'singers',
      intro: n => `${Cap(WORDS[n])} singers took to the stage in the village calypso contest, each with a funny song of their own.`,
      anchor: count({ id: 'points', name: 'Score', noun: 'score', start: 60, step: 5, fmt: v => v + ' points', who: 'scored {} points', neg: "didn't score {} points",
        less: 'scored fewer points than', more: 'scored more points than', by: d => `scored ${d} more points than` }),
      lists: [
        list('sangabout', 'Sang about', 'song', 'sang about {}', "didn't sing about {}", ['Goat = a goat on the bus', 'Rain = the rain', 'Cricket = a cricket match', 'Mangoes = mangoes', 'Lost hat = a lost hat',
          "Grandma = their grandma's cooking", 'Donkey = a stubborn donkey', 'Fishing = a fishing trip', 'Moon = the moon over the sea', 'Bicycle = a squeaky bicycle']),
        list('backedby', 'Backed by', 'backing', 'was backed by {}', "wasn't backed by {}", ['Guitar = a guitar', 'Steel pan = a steel pan', 'Drums = drums', 'Trumpet = a trumpet', 'Banjo = a banjo',
          'Piano = a piano', 'Saxophone = a saxophone', 'Choir = a little choir', 'Shakers = shakers', 'Double bass = a double bass']),
        list('singerwore', 'Wore', 'outfit', 'wore {}', "didn't wear {}", ['Straw hat = a straw hat', 'Flowered shirt = a flowered shirt', 'White suit = a white suit', 'Sequins = a sequinned jacket', 'Panama hat = a panama hat',
          'Bow tie = a bow tie', 'Headscarf = a bright headscarf', 'Sunglasses = sunglasses', 'Waistcoat = a waistcoat', 'Long dress = a long dress']),
      ] }));

    S.push(story({ id: 'waterfalls', group: G4, title: 'The Rainforest Waterfalls', personName: 'Waterfall', entity: 'waterfall', entities: 'waterfalls', copula: 'is', ownNames: true,
      names: ['Bamboo Falls', 'Coconut Falls', 'Dragonfly Falls', 'Emerald Drop', 'Fern Curtain', 'Mist Maker', 'Parrot Falls', 'Rainbow Ribbon', 'Silver Thread', 'Whisper Falls'],
      intro: n => `${Cap(WORDS[n])} waterfalls tumble down the green hillsides of a rainforest island, each with a pool at the bottom.`,
      anchor: count({ id: 'drop', name: 'Height', noun: 'height', start: 10, step: 5, fmt: v => v + ' m', who: 'drops {} metres', neg: "doesn't drop {} metres",
        less: 'is lower than', more: 'is higher than', by: d => `is ${d} metres higher than`, subj: 'the waterfall that drops {} metres' }),
      lists: [
        list('pool', 'Pool', 'colour of pool', 'falls into {} pool', "doesn't fall into {} pool", ['Deep blue = a deep blue', 'Clear = a clear', 'Jade = a jade', 'Green = a green', 'Turquoise = a turquoise',
          'Dark = a dark', 'Sparkling = a sparkling', 'Milky = a milky', 'Golden = a golden', 'Teal = a teal'], 'the waterfall with {} pool'),
        list('fallpath', 'Path', 'path', 'is reached by {}', "isn't reached by {}", ['Rope bridge = a rope bridge', 'Wooden steps = wooden steps', 'Stepping stones = stepping stones', 'Ladder = a ladder', 'Muddy track = a muddy track',
          'River walk = a walk up the river', 'Boardwalk = a boardwalk', 'Tree roots = a staircase of tree roots', 'Rope = a rope to hold', 'Zigzag path = a zigzag path'], 'the waterfall reached by {}'),
        list('fallbird', 'Heard there', 'call heard there', 'echoes with the call of {}', "doesn't echo with the call of {}", ['Parrot = a parrot', 'Hummingbird = a hummingbird', 'Woodpecker = a woodpecker', 'Dove = a dove', 'Owl = an owl',
          'Tree frog = a tree frog', 'Kingfisher = a kingfisher', 'Thrush = a thrush', 'Bananaquit = a bananaquit', 'Heron = a heron'], 'the waterfall where you hear {}'),
      ] }));

    // ---------- On the move (41-50) ----------
    const G5 = 'On the move';

    S.push(story({ id: 'coastcruise', group: G5, title: 'The Pacific Coast Cruise',
      intro: n => `${Cap(WORDS[n])} children sailed on a cruise along the Pacific coast, each with a cabin on a different deck.`,
      anchor: count({ id: 'decksup', name: 'Cabin', noun: 'deck', start: 2, step: 1, fmt: v => v + ' decks up', who: 'stayed {} decks up', neg: "didn't stay {} decks up",
        less: 'stayed lower down than', more: 'stayed higher up than', by: d => `stayed ${WORDS[d]} deck${s_(d)} higher than` }),
      lists: [
        list('favport', 'Favourite port', 'port', 'liked {} best', "didn't like {} best", ['Vancouver = Vancouver', 'San Francisco = San Francisco', 'Los Angeles = Los Angeles', 'Acapulco = Acapulco', 'Seattle = Seattle',
          'San Diego = San Diego', 'Juneau = Juneau', 'Cabo San Lucas = Cabo San Lucas', 'Mazatlán = Mazatlán', 'Monterey = Monterey']),
        list('onboard', 'On board', 'thing on board', 'enjoyed {} most', "didn't enjoy {} most", ['Mini golf = the mini golf', 'Magic show = the magic show', 'Treasure hunt = the treasure hunt', 'Pool = the pool', 'Water slide = the water slide',
          'Art class = the art class', 'Disco = the disco', 'Climbing wall = the climbing wall', 'Talent show = the talent show', 'Ice cream bar = the ice cream bar']),
        list('fromrail', 'Spotted', 'thing they spotted', 'spotted {} from the rail', "didn't spot {} from the rail", ['Dolphins = dolphins', 'Sea otter = a sea otter', 'Pelican = a pelican', 'Lighthouse = a lighthouse', 'Whale = a whale',
          'Seals = seals', 'Big bridge = a big bridge', 'Albatross = an albatross', 'Sailing boat = a sailing boat', 'Flying fish = flying fish']),
      ] }));

    S.push(story({ id: 'islandhopping', group: G5, title: 'Island Hopping',
      intro: n => `${Cap(WORDS[n])} children went island hopping around the Caribbean, collecting a stamp in a pretend passport at every stop.`,
      anchor: count({ id: 'passportstamps', name: 'Stamps', noun: 'number of stamps', start: 3, step: 1, fmt: v => v + ' stamps', who: 'collected {} stamps', neg: "didn't collect {} stamps",
        less: 'collected fewer stamps than', more: 'collected more stamps than', by: d => `collected ${WORDS[d]} more stamp${s_(d)} than` }),
      lists: [
        list('favisland', 'Favourite island', 'island', 'liked {} best', "didn't like {} best", ['Barbados = Barbados', 'Jamaica = Jamaica', 'St Lucia = St Lucia', 'Grenada = Grenada', 'Antigua = Antigua',
          'Tobago = Tobago', 'Dominica = Dominica', 'Aruba = Aruba', 'Bahamas = the Bahamas', 'St Kitts = St Kitts']),
        list('travelby', 'Loved travelling by', 'way to travel', 'loved travelling by {}', "didn't love travelling by {}", ['Ferry = ferry', 'Seaplane = seaplane', 'Catamaran = catamaran', 'Glass-bottom boat = glass-bottomed boat', 'Speedboat = speedboat',
          'Sailing boat = sailing boat', 'Small plane = small plane', 'Water taxi = water taxi', 'Yacht = yacht', 'Mail boat = mail boat']),
        list('broughthome', 'Brought home', 'souvenir', 'brought home {}', "didn't bring home {}", ['Shells = shells', 'Postcards = postcards', 'Badges = badges', 'Pressed flowers = pressed flowers', 'Sand = a jar of sand',
          'Pebbles = pebbles', 'Fridge magnets = fridge magnets', 'Keyrings = keyrings', 'Feathers = feathers', 'Bookmarks = bookmarks']),
      ] }));

    S.push(story({ id: 'lostluggage', group: G5, title: 'Lost Luggage',
      intro: n => `${Cap(WORDS[n])} children landed at the airport, but their bags didn't arrive with them, so each waited for theirs to turn up.`,
      anchor: count({ id: 'bagwait', name: 'Waited', noun: 'number of hours', start: 2, step: 1, fmt: v => v + ' hours', who: 'waited {} hours for their bag', neg: "didn't wait {} hours for their bag",
        less: 'waited less time than', more: 'waited longer than', by: d => `waited ${WORDS[d]} hour${s_(d)} longer than` }),
      lists: [
        list('bag', 'Bag', 'bag', 'had lost {}', "hadn't lost {}", ['Red suitcase = a red suitcase', 'Spotty rucksack = a spotty rucksack', 'Green holdall = a green holdall', 'Silver trunk = a silver trunk', 'Duffel bag = a blue duffel bag',
          'Tartan case = a tartan case', 'Wheelie bag = a pink wheelie bag', 'Sports bag = a sports bag', 'Tiger case = a tiger-striped case', 'Sticker case = a case covered in stickers']),
        list('flewinfrom', 'Flew in from', 'city', 'flew in from {}', "didn't fly in from {}", ['Toronto = Toronto', 'Chicago = Chicago', 'Mexico City = Mexico City', 'Kingston = Kingston', 'Montreal = Montreal',
          'Boston = Boston', 'Miami = Miami', 'Denver = Denver', 'Nassau = Nassau', 'Halifax = Halifax']),
        list('gotback', 'Turned up', 'place the bag turned up', 'got their bag back {}', "didn't get their bag back {}", ['Wrong carousel = from the wrong carousel', 'Next flight = off the next flight', 'Lost property = from lost property', 'Hotel = at the hotel', 'Delivery van = from a delivery van',
          'Help desk = at the help desk', 'Doorstep = on the doorstep', 'Airport café = at the airport café', 'Trolley = on a luggage trolley', 'Airport bus = on the airport bus']),
      ] }));

    S.push(story({ id: 'departures', group: G5, title: 'The Departures Board',
      intro: n => `${Cap(WORDS[n])} children watched the departures board at the airport, waiting for their holiday flights to board.`,
      anchor: count({ id: 'boardwait', name: 'Waited', noun: 'number of minutes', start: 10, step: 10, fmt: v => v + ' minutes', who: 'waited {} minutes to board', neg: "didn't wait {} minutes to board",
        less: 'waited less time than', more: 'waited longer than', by: d => `waited ${d} minutes longer than` }),
      lists: [
        list('flewto', 'Flying to', 'destination', 'flew to {}', "didn't fly to {}", ['Montreal = Montreal', 'New York = New York', 'Cancún = Cancún', 'Orlando = Orlando', 'Vancouver = Vancouver',
          'Barbados = Barbados', 'Bermuda = Bermuda', 'San Juan = San Juan', 'Quebec City = Quebec City', 'New Orleans = New Orleans']),
        list('packedplane', 'Packed', 'thing for the plane', 'packed {} for the plane', "didn't pack {} for the plane", ['Comic = a comic', 'Puzzle book = a puzzle book', 'Headphones = headphones', 'Teddy = a teddy', 'Colouring book = a colouring book',
          'Travel game = a travel game', 'Neck pillow = a neck pillow', 'Snacks = a bag of snacks', 'Story book = a story book', 'Eye mask = an eye mask']),
        list('planeseat', 'Seat', 'seat', 'sat {}', "didn't sit {}", ['Window = by the window', 'Aisle = on the aisle', 'Middle = in the middle', 'Back row = in the back row', 'Front row = in the front row',
          'Wing = over the wing', 'Toilets = near the toilets', 'Upstairs = upstairs', 'Galley = by the galley', 'Cockpit = near the cockpit']),
      ] }));

    S.push(story({ id: 'roadtrip', group: G5, title: 'The Road Trip',
      intro: n => `${Cap(WORDS[n])} children went on a long road trip, keeping count of the number plates from far-away places.`,
      anchor: count({ id: 'plates', name: 'Number plates', noun: 'number of plates', start: 5, step: 5, fmt: v => v + ' plates', who: 'spotted {} number plates', neg: "didn't spot {} number plates",
        less: 'spotted fewer number plates than', more: 'spotted more number plates than', by: d => `spotted ${d} more number plates than` }),
      lists: [
        list('rodein', 'Rode in', 'vehicle', 'rode in {}', "didn't ride in {}", ['Camper van = a camper van', 'Pick-up = a pick-up truck', 'Estate car = an estate car', 'Convertible = a convertible', 'Minibus = a minibus',
          'Jeep = a jeep', 'Classic car = a classic car', 'Motorhome = a motorhome', 'Electric car = an electric car', 'People carrier = a people carrier']),
        list('stoppedat', 'Stopped at', 'stop', 'stopped at {}', "didn't stop at {}", ['Diner = a diner', 'Fruit stand = a fruit stand', 'Drive-in = a drive-in', 'Dinosaur = a giant roadside dinosaur', 'Motel = a motel',
          'Lake = a lake', 'Ice cream stand = an ice cream stand', 'Giant doughnut = a giant doughnut sign', 'Lookout = a scenic lookout', 'Corn maze = a corn maze']),
        list('cargame', 'Played', 'car game', 'played {}', "didn't play {}", ['I spy = I spy', 'Twenty questions = twenty questions', 'Singing game = a singing game', 'Cards = cards', 'Car cricket = car cricket',
          'Word chain = a word chain', 'Spot the cow = spot the cow', 'Travel bingo = travel bingo', 'Hangman = hangman', 'Story game = a story game']),
      ] }));

    S.push(story({ id: 'controltower', group: G5, title: 'The Control Tower', personName: 'Pilot', entity: 'pilot', entities: 'pilots',
      intro: n => `${Cap(WORDS[n])} pilots landed one after another at a busy airport, guided in by the control tower.`,
      anchor: placed({ id: 'landedorder', name: 'Landed', verb: 'landed', base: 'land' }),
      lists: [
        list('tail', 'Radioed', 'radio message', 'radioed {}', 'didn\'t radio {}', ['Are we early = "are we early"', 'Lovely clouds = "lovely clouds"', 'Hello down there = "hello down there"', 'Nearly home = "nearly home"', 'Is that a cow = "is that a cow"',
          'Nice runway = "nice runway"', 'Time for tea = "time for tea"', 'Bit bumpy = "bit bumpy"', 'Save me a bun = "save me a bun"', 'What a view = "what a view"']),
        list('camefrom', 'Came from', 'city', 'came in from {}', "didn't come in from {}", ['Vancouver = Vancouver', 'Miami = Miami', 'Guadalajara = Guadalajara', 'Nassau = Nassau', 'Toronto = Toronto',
          'Dallas = Dallas', 'Calgary = Calgary', 'Kingston = Kingston', 'Boston = Boston', 'Anchorage = Anchorage']),
        list('planecarried', 'Carried', 'passengers or cargo', 'carried {}', "didn't carry {}", ['Holidaymakers = holidaymakers', 'Football team = a football team', 'Orchestra = an orchestra', 'Post = the post', 'Choir = a school choir',
          'Penguins = penguins for a zoo', 'Flowers = a load of flowers', 'Scientists = a team of scientists', 'Circus = a circus troupe', 'Books = books for a library']),
      ] }));

    S.push(story({ id: 'harbourships', group: G5, title: 'Ships in the Harbour', personName: 'Ship', entity: 'ship', entities: 'ships', copula: 'is', ownNames: true,
      names: ['Albatross', 'Coral Queen', 'Emerald Wave', 'Harbour Light', 'Island Dream', 'Moonbeam', 'Northern Star', 'Ocean Pearl', 'Seafarer', 'Tropic Breeze'],
      intro: n => `${Cap(WORDS[n])} cruise ships are tied up in the harbour today, each getting ready for its next voyage.`,
      anchor: count({ id: 'shipdecks', name: 'Decks', noun: 'number of decks', start: 8, step: 2, fmt: v => v + ' decks', who: 'has {} decks', neg: "doesn't have {} decks",
        less: 'has fewer decks than', more: 'has more decks than', by: d => `has ${d} more decks than`, subj: 'the ship with {} decks' }),
      lists: [
        list('hull', 'Horn', 'horn noise', 'plays {} on its horn', 'doesn\'t play {} on its horn', ['Birthday tune = a birthday tune', 'Loud moo = a loud moo', 'Fanfare = a fanfare', 'Duck quack = a duck quack', 'Donkey bray = a donkey bray',
          'Lullaby = a lullaby', 'Rude raspberry = a rude raspberry', 'Elephant trumpet = an elephant trumpet', 'Pop song = a pop song', 'Wolf howl = a wolf howl'], 'the ship that plays {} on its horn'),
        list('boasts', 'Famous for', 'thing on board', 'boasts {}', "doesn't boast {}", ['Ice rink = an ice rink', 'Water slide = a water slide', 'Cinema = a cinema under the stars', 'Climbing wall = a climbing wall', 'Theatre = a theatre',
          'Planetarium = a planetarium', 'Go-karts = a go-kart track', 'Zip line = a zip line', 'Wave pool = a wave pool', 'Bowling = a bowling alley'], 'the ship with {}'),
        list('sailsto', 'Sailing to', 'next voyage', 'sails next to {}', "doesn't sail next to {}", ['Alaska = Alaska', 'Caribbean = the Caribbean', 'Mexico = Mexico', 'Bermuda = Bermuda', 'Hawaii = Hawaii',
          'Bahamas = the Bahamas', 'Canada = Canada', 'Panama = Panama', 'Florida = Florida', 'Jamaica = Jamaica'], 'the ship sailing next to {}'),
      ] }));

    S.push(story({ id: 'seaplanepilots', group: G5, title: 'The Seaplane Pilots', personName: 'Pilot', entity: 'pilot', entities: 'pilots',
      intro: n => `${Cap(WORDS[n])} seaplane pilots flew round the lakes and islands, delivering whatever was needed.`,
      anchor: count({ id: 'seaplanestops', name: 'Stops', noun: 'number of stops', start: 3, step: 1, fmt: v => v + ' stops', who: 'made {} stops', neg: "didn't make {} stops",
        less: 'made fewer stops than', more: 'made more stops than', by: d => `made ${WORDS[d]} more stop${s_(d)} than` }),
      lists: [
        list('seaplane', 'Moored beside', 'grumpy neighbour', 'moored beside {}', 'didn\'t moor beside {}', ['Grumpy beaver = a grumpy beaver', 'Cross goose = a cross goose', 'Fisherman = a fisherman', 'Moose = a moose', 'Houseboat = a houseboat',
          'Family of ducks = a family of ducks', 'Floating log = a floating log', 'Otter = an otter', 'Canoe club = a canoe club', 'Sleepy swimmer = a sleepy swimmer']),
        list('delivered', 'Delivered', 'delivery', 'delivered {}', "didn't deliver {}", ['Post = the post', 'Groceries = groceries', 'Piano = a piano', 'Chicks = a crate of chicks', 'Bicycle = a bicycle',
          'Birthday cake = a birthday cake', 'Library books = library books', 'Wedding dress = a wedding dress', 'Puppy = a puppy', 'Boat engine = a boat engine']),
        list('finishedon', 'Last landing', 'last landing place', 'finished the day on {}', "didn't finish the day on {}", ['Lake = a lake', 'Lagoon = a lagoon', 'River = a river', 'Creek = a creek', 'Bay = a quiet bay',
          'Pond = a big pond', 'Reservoir = a reservoir', 'Inlet = an inlet', 'Estuary = an estuary', 'Marina = the marina']),
      ] }));

    S.push(story({ id: 'balloonfiesta', group: G5, title: 'The Balloon Fiesta', personName: 'Pilot', entity: 'pilot', entities: 'pilots',
      intro: n => `${Cap(WORDS[n])} pilots launched their balloons one after another at a hot-air balloon fiesta in the desert at dawn.`,
      anchor: placed({ id: 'takeoff', name: 'Launched', verb: 'launched', base: 'launch' }),
      lists: [
        list('balloonshape', 'Balloon', 'balloon shape', 'flew a balloon shaped like {}', "didn't fly a balloon shaped like {}", ['Cactus = a cactus', 'Cow = a cow', 'Chilli = a chilli pepper', 'Teapot = a teapot', 'Owl = an owl',
          'Bee = a bumblebee', 'Castle = a castle', 'Rocket = a rocket', 'Pig = a pig', 'Strawberry = a strawberry']),
        list('basket', 'Basket', 'basket decoration', 'decorated the basket with {}', "didn't decorate the basket with {}", ['Bunting = bunting', 'Flowers = flowers', 'Ribbons = ribbons', 'Fairy lights = fairy lights', 'Bells = bells',
          'Streamers = streamers', 'Pompoms = pompoms', 'Stickers = stickers', 'Tinsel = tinsel', 'Little balloons = little balloons']),
        list('camedown', 'Came down in', 'landing place', 'came down in {}', "didn't come down in {}", ['Cornfield = a cornfield', 'Car park = a car park', 'School field = a school field', 'Golf course = a golf course', 'Meadow = a meadow',
          'Back garden = a back garden', 'Football pitch = a football pitch', 'Sunflowers = a sunflower field', 'Desert = the desert', 'Park = a park']),
      ] }));

    S.push(story({ id: 'snifferdogs', group: G5, title: 'The Airport Sniffer Dogs', personName: 'Handler', entity: 'handler', entities: 'handlers',
      intro: n => `${Cap(WORDS[n])} dog handlers and their sniffer dogs checked bags at the airport, finding all sorts of forgotten food.`,
      anchor: count({ id: 'bagschecked', name: 'Bags', noun: 'number of bags', start: 20, step: 10, fmt: v => v + ' bags', who: 'checked {} bags', neg: "didn't check {} bags",
        less: 'checked fewer bags than', more: 'checked more bags than', by: d => `checked ${d} more bags than` }),
      lists: [
        list('dogbreed', 'Dog', 'dog', 'worked with {}', "didn't work with {}", ['Beagle = a beagle', 'Spaniel = a spaniel', 'Labrador = a labrador', 'Terrier = a terrier', 'Collie = a collie',
          'Poodle = a poodle', 'Dachshund = a dachshund', 'Boxer = a boxer', 'Retriever = a golden retriever', 'Basset = a basset hound']),
        list('dogfound', 'Dog found', 'thing the dog found', 'had a dog that found {}', "didn't have a dog that found {}", ['Sandwich = a forgotten sandwich', 'Apple = an apple', 'Sausages = a string of sausages', 'Cheese = a wedge of cheese', 'Banana = a banana',
          'Pork pie = a pork pie', 'Mango = a mango', 'Cake = a slice of cake', 'Ham roll = a ham roll', 'Orange = an orange'], 'the handler whose dog found {}'),
        list('reward', 'Reward', 'reward', 'rewarded their dog with {}', "didn't reward their dog with {}", ['Ball = a ball', 'Biscuit = a biscuit', 'Squeaky toy = a squeaky toy', 'Tummy rub = a tummy rub', 'Rope toy = a rope toy',
          'Chewy treat = a chewy treat', 'Pat = a pat on the head', 'Frisbee = a frisbee', 'Tug = a game of tug', 'Walk = a walk']),
      ] }));

    return S;
  }
  // Case-number codes for these stories. FIXED FOREVER once published, like the ones in themes.js and packs 2 to 4: never change or reuse one.
  const CODES = { boatfalls: 'BF', sugarshack: 'MZ', whalewatch: 'WW', icehockey: 'IH', wintercarnival: 'WI', mountainpeaks: 'MK', traincanada: 'XC', lighthouses: 'LT', dogsled: 'DL', northernlights: 'NL',
    canyonmule: 'MU', juniorrangers: 'JR', bigcity: 'BG', spacecentre: 'QZ', ballgame: 'BB', canyonlookouts: 'LK', paddlesteamers: 'JU', redwoods: 'TW', skyscrapers: 'MR', jazzparade: 'JZ',
    pinata: 'KX', butterflyforest: 'BY', marketday: 'MX', swimminghole: 'GW', tortillas: 'QM', pyramiddig: 'VW', mariachi: 'MI', chocolatemakers: 'BU', woodcarvers: 'LG', whalelagoon: 'WL',
    carnivalcostumes: 'KV', snorkelling: 'RF', beachcricket: 'QC', turtlehatching: 'TU', steelpan: 'XP', littleislands: 'IS', fishingboats: 'FX', spicemarket: 'QS', calypso: 'CY', waterfalls: 'WZ',
    coastcruise: 'CU', islandhopping: 'IP', lostluggage: 'LU', departures: 'DP', roadtrip: 'RT', controltower: 'QV', harbourships: 'HP', seaplanepilots: 'ZQ', balloonfiesta: 'BV', snifferdogs: 'DO' };
  const api = { build, CODES };
  if (typeof module !== 'undefined' && module.exports) module.exports = api; else { root.LPPack5 = api; if (root.LPThemes && root.LPThemes.addPack) root.LPThemes.addPack(build(root.LPThemes.NAMES), CODES); }
}
LPPack5Factory(typeof self !== 'undefined' ? self : this);
