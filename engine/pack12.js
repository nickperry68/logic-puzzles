/* Children's pack 12 (begun 14 Dec 2026): East Asia - Japan: towns and coast, Japan: mountains and snow, South Korea, China,
 * on the move.
 * Same shape as engine/pack11.js.  Outlines (signed off): project doc claude/children-pack-12-outlines.md.
 * In each group five stories have children in them (visitors, with the usual names) and five are about the place: invented
 * forts, lakes and so on, or grown-ups at work. Nothing real is measured or put in order; no clue may ever depend on knowing a fact.
 * Nothing political: settings are Japan (not Okinawa or the far south-west islands), South Korea (not the border area) and mainland
 * China (wildlife, scenery, food and crafts only). No Taiwan, Hong Kong, Macau, Tibet, Xinjiang, North Korea, Mongolia or any disputed
 * island. No Indigenous, tribal or minority life (no Ainu, no herders); no temples, shrines, festivals, Great Wall or palaces. Nothing
 * frightening: no tigers, snakes, bears or sharks. No performing animals or animal rides. No brands, theme parks or characters.
 * A story about things brings its own invented names (ownNames). Those stories give every list and the ordering a subj so a clue
 * never says "the fort who".
 * An item is 'Grid name = how it reads in a clue' (left out: the grid name in lower case).
 * Wording: in one story the ordering and every list start with a different verb; no list sentence has "the", "it" or "them" before
 * the item; in an ordering sentence the number comes straight after a one-word verb. No n-tilde, no accents.
 * Improved 15 Dec 2026 (claude/childrens-stories-checkup.md): plain colours, clothes and everyday snacks replaced, orderings changed. List ids, titles
 * and codes are unchanged, so an old case number opens the same answer pattern in new words.
 */
// a named function, like the engine and themes, so index.html can hand the same code to its background worker
function LPPack12Factory(root) {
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
  // a time on the clock, in minutes since midnight or noon, as in packs 2, 3 and 14
  const TIME = v => Math.floor(v / 60) + ':' + String(v % 60).padStart(2, '0');
  const clock = o => count({ id: o.id, name: o.name, noun: 'time', start: o.start, step: o.step, fmt: TIME, say: TIME, who: `${o.verb} at {}`, neg: `didn't ${o.base} at {}`,
    less: `${o.verb} earlier than`, more: `${o.verb} later than`, by: d => `${o.verb} ${d} minutes later than` });
  const placed = o => ({ id: o.id, name: o.name, noun: 'place in the order', values: n => Array.from({ length: n }, (_, i) => i + 1), fmt: ORD,
    who: v => `${o.verb} ${ORD(v)}`, neg: v => `didn't ${o.base} ${ORD(v)}`, less: `${o.verb} before`, more: `${o.verb} after`,
    by: d => d === 1 ? `${o.verb} straight after` : `${o.verb} ${WORDS[d]} places after` });

  function build(names) {
    // own: a story's own names. From the main list (period names) unless ownNames is set: then they are invented names of things
    const people = (label, own, ownNames) => ({ id: 'person', name: label, person: true, items: (own ? (ownNames ? own : names.filter(n => own.includes(n))) : names).map(n => ({ name: n, tags: [] })) });
    const story = o => Object.assign({ k: 4, italics: true, pack: 'Children 12', entity: 'child', entities: 'children', copula: 'was' }, o, { cats: [people(o.personName || 'Child', o.names, o.ownNames)].concat(o.lists) });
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
    // ---------- Japan: towns and coast (1-10) ----------
    const G1 = 'Japan: towns and coast';

    S.push(story({ id: 'sushiclass', group: G1, title: 'The Sushi Rolling Class',
      intro: n => `${childN(n)} went to a sushi class in Tokyo, Japan, rolling rice and fillings up in sheets of seaweed.`,
      anchor: C('rolls', 'Rolls', 2, 1, 'made', "didn't make", 'rolls', 'roll'),
      lists: [
        list('suflling', 'Filling', 'filling', 'picked {} as a filling', "didn't pick {} as a filling", ['Cucumber = cucumber', 'Avocado = avocado', 'Egg = egg', 'Tuna = tuna', 'Salmon = salmon',
          'Carrot = carrot', 'Crab stick = crab stick', 'Sweetcorn = sweetcorn', 'Radish = pickled radish', 'Tofu = tofu']),
        list('sudip', 'Dip', 'dip', 'dipped into {}', "didn't dip into {}", ['Soy sauce = soy sauce', 'Sesame sauce = sesame sauce', 'Mayonnaise = mayonnaise', 'Lemon juice = lemon juice', 'Plum sauce = plum sauce',
          'Ginger sauce = ginger sauce', 'Teriyaki = teriyaki sauce', 'Honey = honey', 'Sweet chilli = sweet chilli sauce', 'Peanut sauce = peanut sauce']),
        list('suapron', 'Stuck rice to', 'sticky accident', 'stuck rice to {}', 'didn\'t stick rice to {}', ['Elbow = an elbow', 'Eyebrow = an eyebrow', 'Teapot = a teapot', 'Light switch = a light switch', 'Door handle = a door handle',
          'Ponytail = a ponytail', 'Wall clock = a wall clock', 'Left sock = a left sock', 'Radio = a radio', 'Window = a window']),
      ] }));

    S.push(story({ id: 'deerpark', group: G1, title: 'The Deer Park',
      intro: n => `${childN(n)} visited a big green park in Nara, Japan, where friendly deer wander about and bow their heads for crackers.`,
      anchor: C('deer', 'Deer', 2, 1, 'fed', "didn't feed", 'deer', 'deer'),
      lists: [
        list('dpsaw', 'Also saw', 'other animal', 'spotted {}', "didn't spot {}", ['Fawn = a fawn', 'Heron = a heron', 'Turtle = a turtle', 'Crow = a crow', 'Squirrel = a squirrel',
          'Carp = a carp', 'Duck = a duck', 'Butterfly = a butterfly', 'Woodpecker = a woodpecker', 'Frog = a frog']),
        list('dpbag', 'Tug of war over', 'thing a deer tugged', 'tugged {} away from a deer', 'didn\'t tug {} away from a deer', ['Map = a map', 'Sleeve = a sleeve', 'Ticket = a ticket', 'Shoelace = a shoelace', 'Paper bag = a paper bag',
          'Hat ribbon = a hat ribbon', 'Scarf = a scarf', 'Guidebook = a guidebook', 'Hanky = a hanky', 'Shopping list = a shopping list']),
        list('dpsnack', 'Made deer', 'what a deer did', 'made deer {}', 'didn\'t make deer {}', ['Bow back', 'Sneeze', 'Blink', 'Yawn', 'Hop',
          'Wag their tails', 'Stamp', 'Flap their ears', 'Trot off', 'Lick their noses']),
      ] }));

    S.push(story({ id: 'ramenshop', group: G1, title: 'The Ramen Shop',
      intro: n => `${childN(n)} squeezed into a little noodle shop in Osaka, Japan, for big steaming bowls of ramen.`,
      anchor: C('bowls', 'Bowls', 2, 1, 'slurped', "didn't slurp", 'bowls', 'bowl'),
      lists: [
        list('rstop', 'Topping', 'topping', 'added {}', "didn't add {}", ['Egg = an egg', 'Sweetcorn = sweetcorn', 'Seaweed = seaweed', 'Spring onion = spring onion', 'Bamboo shoots = bamboo shoots',
          'Mushrooms = mushrooms', 'Tofu = tofu', 'Beansprouts = beansprouts', 'Pork = pork', 'Chicken = chicken']),
        list('rsdrink', 'Sounded like', 'slurping sound', 'sounded like {}', 'didn\'t sound like {}', ['Drain = a gurgling drain', 'Elephant = a thirsty elephant', 'Vacuum cleaner = a vacuum cleaner', 'Emptying bath = an emptying bath', 'Steam train = a steam train',
          'Hippo = a happy hippo', 'Blocked pipe = a blocked pipe', 'Wet welly = a wet welly', 'Walrus = a walrus', 'Bubbling swamp = a bubbling swamp']),
        list('rsseat', 'Splashed', 'thing splashed', 'splashed {}', 'didn\'t splash {}', ['Menu = a menu', 'Clean shirt = a clean shirt', 'Newspaper = a newspaper', 'China cat = a china cat', 'Phone = a phone',
          'Stranger\'s hat = a stranger\'s hat', 'Umbrella = an umbrella', 'Handbag = a handbag', 'Wall calendar = a wall calendar', 'Pair of glasses = a pair of glasses']),
      ] }));

    S.push(story({ id: 'origamiclass', group: G1, title: 'The Origami Class',
      intro: n => `${childN(n)} sat round a low table in Kyoto, Japan, learning to fold squares of paper into birds and animals.`,
      anchor: C('cranes', 'Cranes', 2, 1, 'folded', "didn't fold", 'cranes', 'crane'),
      lists: [
        list('orpaper', 'Paper', 'paper', 'chose {} paper', "didn't choose {} paper", ['Red = red', 'Gold = gold', 'Silver = silver', 'Blue = blue', 'Green = green',
          'Pink = pink', 'Purple = purple', 'Spotty = spotty', 'Flowery = flowery', 'Striped = striped']),
        list('ormade', 'Also made', 'other model', 'made {}', "didn't make {}", ['Frog = a frog', 'Boat = a boat', 'Fox = a fox', 'Fish = a fish', 'Star = a star',
          'Heart = a heart', 'Box = a box', 'Butterfly = a butterfly', 'Cup = a cup', 'Dog = a dog']),
        list('organe', 'Gave one to', 'person they gave one to', 'gave one to {}', "didn't give one to {}", ['Teacher = a teacher', 'Granny = a granny', 'Friend = a friend', 'Brother = a brother', 'Sister = a sister',
          'Neighbour = a neighbour', 'Cousin = a cousin', 'Uncle = an uncle', 'Grandad = a grandad', 'Aunt = an aunt']),
      ] }));

    S.push(story({ id: 'bentolunch', group: G1, title: 'The Bento Box Lunch',
      intro: n => `${childN(n)} packed their own bento lunch boxes in Tokyo, Japan, before a day out exploring the city.`,
      anchor: C('riceballs', 'Rice balls', 2, 1, 'packed', "didn't pack", 'rice balls', 'rice ball'),
      lists: [
        list('bebox', 'Box', 'lunch box', 'chose {} lunch box', "didn't choose {} lunch box", ['Round = a round', 'Square = a square', 'Wooden = a wooden', 'Stacked = a stacked', 'Bunny = a bunny',
          'Panda = a panda', 'Tin = a tin', 'Heart = a heart-shaped', 'Star = a star-shaped', 'Bear = a bear']),
        list('betreat', 'Tucked in', 'extra', 'tucked in {}', "didn't tuck in {}", ['Strawberry = a strawberry', 'Grapes = grapes', 'Tangerine = a tangerine', 'Tomato = a cherry tomato', 'Sausage = a sausage',
          'Egg roll = an egg roll', 'Broccoli = broccoli', 'Edamame = edamame beans', 'Cookie = a cookie', 'Apple slices = apple slices']),
        list('beate', 'Ate lunch', 'lunch spot', 'ate lunch {}', "didn't eat lunch {}", ['Park = in a park', 'Bench = on a bench', 'Pond = by a pond', 'Tree = under a tree', 'Beach = on a beach',
          'Blanket = on a blanket', 'Train = on a train', 'River = by a river', 'Garden = in a garden', 'Hill = on a hill'], 'the child who ate lunch {}'),
      ] }));

    S.push(story({ id: 'japanesegardens', group: G1, title: 'The Japanese Gardens', personName: 'Garden', entity: 'garden', entities: 'gardens', copula: 'is', ownNames: true,
      names: ['Amber Garden', 'Bluebell Garden', 'Crescent Garden', 'Dewdrop Garden', 'Evening Garden', 'Firefly Garden', 'Glimmer Garden', 'Hilltop Garden', 'Ivory Garden', 'Jade Garden'],
      intro: n => `${Cap(WORDS[n])} gardens lie in the old city of Kyoto, Japan, each with ponds, winding paths and little bridges.`,
      anchor: H('bridges', 'Bridges', 2, 'bridges', 'bridge', 'the garden with {} bridges'),
      lists: [
        list('jghome', 'Home to', 'pond life', 'is home to {}', "isn't home to {}", ['Carp = carp', 'Frogs = frogs', 'Turtles = turtles', 'Ducks = ducks', 'Herons = herons',
          'Dragonflies = dragonflies', 'Goldfish = goldfish', 'Newts = newts', 'Swans = swans', 'Kingfishers = kingfishers'], 'the garden that is home to {}'),
        list('jggrows', 'Grows', 'tree or plant', 'grows {}', "doesn't grow {}", ['Maples = maples', 'Pines = pines', 'Cherry trees = cherry trees', 'Bamboo = bamboo', 'Plum trees = plum trees',
          'Azaleas = azaleas', 'Willows = willows', 'Ginkgo trees = ginkgo trees', 'Camellias = camellias', 'Moss = moss'], 'the garden that grows {}'),
        list('jgboasts', 'Has', 'feature', 'boasts {}', "doesn't boast {}", ['Waterfall = a waterfall', 'Tea house = a tea house', 'Stepping stones = stepping stones', 'Pavilion = a pavilion', 'Rock garden = a rock garden',
          'Island = an island', 'Wooden gate = a wooden gate', 'Gravel path = a gravel path', 'Viewing deck = a viewing deck', 'Little shop = a little shop'], 'the garden that boasts {}'),
      ] }));

    S.push(story({ id: 'fishingharbours', group: G1, title: 'The Fishing Harbours', personName: 'Harbour', entity: 'harbour', entities: 'harbours', copula: 'is', ownNames: true,
      names: ['Anchor Bay', 'Breezy Point', 'Cove End', 'Drift Harbour', 'Eastwind Harbour', 'Foam Bay', 'Gull Harbour', 'Heron Bay', 'Inlet Haven', 'Jetty End'],
      intro: n => `${Cap(WORDS[n])} little fishing harbours sit along the rocky coast of Japan, where boats come home early each morning with their catch.`,
      anchor: count({ id: 'piers', name: 'Boats home', noun: 'time', start: 240, step: 30, fmt: TIME, say: TIME, who: 'welcomes boats home at {}', neg: "doesn't welcome boats home at {}",
        less: 'welcomes boats home earlier than', more: 'welcomes boats home later than', by: d => `welcomes boats home ${d} minutes later than`, subj: 'the harbour that welcomes boats home at {}' }),
      lists: [
        list('fhlands', 'Catch', 'catch', 'lands {}', "doesn't land {}", ['Crabs = crabs', 'Squid = squid', 'Oysters = oysters', 'Tuna = tuna', 'Mackerel = mackerel',
          'Sardines = sardines', 'Octopus = octopus', 'Prawns = prawns', 'Scallops = scallops', 'Sea bream = sea bream'], 'the harbour that lands {}'),
        list('fhbusy', 'Busy with', 'boats', 'is busy with {}', "isn't busy with {}", ['Rowing boats = rowing boats', 'Ferries = ferries', 'Yachts = yachts', 'Trawlers = trawlers', 'Kayaks = kayaks',
          'Tugboats = tugboats', 'Canoes = canoes', 'Sailing boats = sailing boats', 'Water taxis = water taxis', 'Paddle boats = paddle boats'], 'the harbour busy with {}'),
        list('fhfaces', 'Faces', 'view', 'faces {}', "doesn't face {}", ['Island = an island', 'Cliff = a cliff', 'Beach = a beach', 'Forest = a forest', 'Volcano = a volcano',
          'Lighthouse = a lighthouse', 'Rocky bay = a rocky bay', 'Town = a town', 'Mountain = a mountain', 'Sea wall = a sea wall'], 'the harbour facing {}'),
      ] }));

    S.push(story({ id: 'sweetmakers', group: G1, title: 'The Sweet Makers', personName: 'Maker', entity: 'maker', entities: 'makers',
      intro: n => `${Cap(WORDS[n])} sweet makers worked in a little shop in Kyoto, Japan, shaping soft sweets as pretty as flowers.`,
      anchor: C('sweets', 'Sweets', 20, 10, 'made', "didn't make", 'sweets', 'sweet'),
      lists: [
        list('smmould', 'Mould', 'mould', 'used a mould shaped like {}', "didn't use a mould shaped like {}", ['Flower = a flower', 'Leaf = a leaf', 'Rabbit = a rabbit', 'Fish = a fish', 'Bird = a bird',
          'Moon = a moon', 'Star = a star', 'Frog = a frog', 'Fan = a fan', 'Shell = a shell'], 'the maker who used a mould shaped like {}'),
        list('smfill', 'Filling', 'filling', 'filled each one with {}', "didn't fill each one with {}", ['Bean paste = bean paste', 'Chestnut = chestnut', 'Strawberry = strawberry', 'Sweet potato = sweet potato', 'Tea cream = green tea cream',
          'Plum jam = plum jam', 'Sesame = sesame paste', 'Custard = custard', 'Peach = peach', 'Lemon = lemon'], 'the maker who filled each one with {}'),
        list('smsold', 'Sold to', 'customer', 'sold a box to {}', "didn't sell a box to {}", ['Tea shop = a tea shop', 'Cafe = a cafe', 'Hotel = a hotel', 'School = a school', 'Visitor = a visitor',
          'Bakery = a bakery', 'Market = a market', 'Neighbour = a neighbour', 'Gift shop = a gift shop', 'Kiosk = a station kiosk']),
      ] }));

    S.push(story({ id: 'umbrellamakers', group: G1, title: 'The Paper Umbrella Makers', personName: 'Maker', entity: 'maker', entities: 'makers',
      intro: n => `${Cap(WORDS[n])} craft workers made paper umbrellas in a workshop in Japan, stretching painted paper over thin wooden ribs.`,
      anchor: C('umbrellas', 'Umbrellas', 3, 1, 'finished', "didn't finish", 'umbrellas', 'umbrella'),
      lists: [
        list('umpaint', 'Painted', 'picture', 'painted on {}', "didn't paint on {}", ['Blossom = cherry blossom', 'Crane = a crane', 'Waves = waves', 'Dragonfly = a dragonfly', 'Moon = a moon',
          'Mountain = a mountain', 'Koi = a koi carp', 'Snowflakes = snowflakes', 'Swallows = swallows', 'Maple leaves = maple leaves']),
        list('umhandle', 'Handle', 'wood for the handle', 'carved a handle from {}', "didn't carve a handle from {}", ['Bamboo = bamboo', 'Cherry = cherry wood', 'Pine = pine', 'Oak = oak', 'Cedar = cedar',
          'Walnut = walnut', 'Beech = beech', 'Ash = ash', 'Birch = birch', 'Willow = willow']),
        list('umpaper', 'Paper', 'paper colour', 'chose {} paper', "didn't choose {} paper", ['Red = red', 'Blue = blue', 'Yellow = yellow', 'Green = green', 'Purple = purple',
          'Orange = orange', 'Pink = pink', 'Black = black', 'White = white', 'Cream = cream']),
      ] }));

    S.push(story({ id: 'oysterfarmers', group: G1, title: 'The Oyster Farmers', personName: 'Farmer', entity: 'farmer', entities: 'farmers',
      intro: n => `${Cap(WORDS[n])} oyster farmers worked in a calm bay in Japan, where oysters grow on long ropes hanging from floating rafts.`,
      anchor: C('ropes', 'Ropes', 3, 1, 'lifted', "didn't lift", 'ropes', 'rope'),
      lists: [
        list('ofboat', 'In an oyster', 'surprise', 'found {} in an oyster', 'didn\'t find {} in an oyster', ['Pearl = a pearl', 'Grumpy crab = a grumpy crab', 'Pinch of sand = a pinch of sand', 'Tiny shrimp = a tiny shrimp', 'Pebble = a pebble',
          'Shiny button = a shiny button', 'Toy pirate = a toy pirate', 'Marble = a marble', 'Lost earring = a lost earring', 'Sea snail = a sea snail']),
        list('ofwore', 'Followed by', 'follower', 'was followed by {}', 'wasn\'t followed by {}', ['Seal = a seal', 'Hopeful cat = a hopeful cat', 'Noisy gull = a noisy gull', 'Hungry heron = a hungry heron', 'Ducklings = a line of ducklings',
          'Dolphin = a dolphin', 'Otter = an otter', 'Swan = a swan', 'Cormorant = a cormorant', 'Cross goose = a cross goose']),
        list('ofsent', 'Sent to', 'customer', 'sent oysters to {}', "didn't send oysters to {}", ['Restaurant = a restaurant', 'Market = a market', 'Hotel = a hotel', 'Cafe = a cafe', 'Shop = a shop',
          'Chef = a chef', 'Fishmonger = a fishmonger', 'Supermarket = a supermarket', 'Food hall = a food hall', 'Neighbour = a neighbour']),
      ] }));

    // ---------- Japan: mountains and snow (11-20) ----------
    const G2 = 'Japan: mountains and snow';

    S.push(story({ id: 'snowmonkeys', group: G2, title: 'The Snow Monkey Park',
      intro: n => `${childN(n)} walked through the snowy woods of Nagano, Japan, to watch monkeys warming up in a steamy pool. They all guessed how hot the water was.`,
      anchor: count({ id: 'monkeys', name: 'Guessed', noun: 'temperature', start: 37, step: 1, fmt: v => v + '°C', who: 'guessed {} degrees', neg: "didn't guess {} degrees", less: 'guessed a cooler pool than', more: 'guessed a warmer pool than',
        by: d => `guessed ${WORDS[d]} degree${s_(d)} warmer than` }),
      lists: [
        list('smdoing', 'Monkey was', 'what a monkey was doing', 'saw a monkey {}', "didn't see a monkey {}", ['Bathing = bathing', 'Grooming = grooming', 'Napping = napping', 'Eating = eating', 'Playing = playing',
          'Cuddling = cuddling', 'Yawning = yawning', 'Splashing = splashing', 'Climbing = climbing', 'Sitting = sitting on a rock']),
        list('smwore', 'On its head', 'hat a monkey wore', 'spied {} on a monkey\'s head', 'didn\'t spy {} on a monkey\'s head', ['Heap of snow = a heap of snow', 'Leaf = a leaf', 'Baby monkey = a baby monkey', 'Lost mitten = a lost mitten', 'Twig = a twig',
          'Icicle = an icicle', 'Feather = a feather', 'Pine cone = a pine cone', 'Small bird = a small bird', 'Orange = an orange']),
        list('smdrank', 'Compared to', 'what the monkeys looked like', 'compared monkeys to {}', 'didn\'t compare monkeys to {}', ['Grandads = grandads in a bath', 'Film stars', 'Teachers = red-faced teachers', 'Old wizards', 'Wet teddies',
          'Sleepy kings', 'Tired swimmers', 'Cross babies', 'Judges = stern judges', 'Melting snowmen']),
      ] }));

    S.push(story({ id: 'blossompicnic', group: G2, title: 'The Cherry Blossom Picnic',
      intro: n => `${childN(n)} had a picnic under the cherry trees in Japan one spring day, while pink petals drifted down like snow.`,
      anchor: C('petals', 'Petals', 3, 1, 'caught', "didn't catch", 'petals', 'petal'),
      lists: [
        list('cbrug', 'Petals in', 'place petals landed', 'found petals in {}', 'didn\'t find petals in {}', ['Lemonade = a cup of lemonade', 'Ear = an ear', 'Sock = a sock', 'Teapot = a teapot', 'Lunch box = a lunch box',
          'Pocket = a pocket', 'Ponytail = a ponytail', 'Welly = a welly', 'Beard = a beard', 'Violin = a violin']),
        list('cbfood', 'Shared', 'picnic food', 'shared {}', "didn't share {}", ['Rice balls = rice balls', 'Sandwiches = sandwiches', 'Strawberries = strawberries', 'Sponge cake = a sponge cake', 'Sausages = sausages',
          'Fried chicken = fried chicken', 'Grapes = grapes', 'Dumplings = dumplings', 'Melon = melon', 'Crisps = crisps']),
        list('cbplay', 'Played', 'game', 'played {}', "didn't play {}", ['Tag = tag', 'Catch = catch', 'Hide and seek = hide and seek', 'Frisbee = frisbee', 'Skipping = skipping',
          'Badminton = badminton', 'Hopscotch = hopscotch', 'I spy = I spy', 'Cards = cards', 'Football = football']),
      ] }));

    S.push(story({ id: 'snowshoewalk', group: G2, title: 'The Snowshoe Walk',
      intro: n => `${childN(n)} tramped through a snowy forest in Hokkaido, Japan, wearing wide snowshoes so they did not sink.`,
      anchor: C('angels', 'Snow angels', 2, 1, 'made', "didn't make", 'snow angels', 'snow angel'),
      lists: [
        list('sstracks', 'Tracks', 'animal tracks', 'followed tracks left by {}', "didn't follow tracks left by {}", ['Fox = a fox', 'Hare = a hare', 'Deer = a deer', 'Squirrel = a squirrel', 'Bird = a bird',
          'Stoat = a stoat', 'Mouse = a mouse', 'Vole = a vole', 'Weasel = a weasel', 'Pheasant = a pheasant']),
        list('ssshoes', 'Waddled like', 'way of walking', 'waddled like {}', 'didn\'t waddle like {}', ['Penguin = a penguin', 'Duck = a duck', 'Astronaut = an astronaut', 'Old king = a very old king', 'Robot = a robot',
          'Diver = a diver in flippers', 'Tired cowboy = a tired cowboy', 'Crab = a crab', 'Toddler = a toddler', 'Clown = a clown in big shoes']),
        list('sssnack', 'Flopped into', 'soft landing', 'flopped into {}', 'didn\'t flop into {}', ['Snowdrift = a snowdrift', 'Snowy bush = a snowy bush', 'Snowman = a snowman', 'Big sister = a big sister', 'Half an igloo = half an igloo',
          'Giant footprint = a giant footprint', 'Hedge = a hedge', 'Snow fort = a snow fort', 'Little hollow = a little hollow', 'Empty tent = an empty tent']),
      ] }));

    S.push(story({ id: 'fujilake', group: G2, title: 'The Lake below Mount Fuji',
      intro: n => `${childN(n)} spent a day by a lake below Mount Fuji in Japan, with the snowy mountain shining in the water.`,
      anchor: C('photos', 'Photos', 3, 1, 'took', "didn't take", 'photos', 'photo'),
      lists: [
        list('flsaw', 'Watched', 'sight', 'watched {}', "didn't watch {}", ['Swan = a swan', 'Heron = a heron', 'Cable car = a cable car', 'Yacht = a yacht', 'Fisher = a fisher',
          'Ducks = ducks', 'Rainbow = a rainbow', 'Cyclist = a cyclist', 'Kite = a kite', 'Painter = a painter']),
        list('flhire', 'Hired', 'thing they hired', 'hired {}', "didn't hire {}", ['Bike = a bike', 'Rowing boat = a rowing boat', 'Pedalo = a pedalo', 'Kayak = a kayak', 'Canoe = a canoe',
          'Scooter = a scooter', 'Tandem = a tandem', 'Paddleboard = a paddleboard', 'Fishing rod = a fishing rod', 'Deckchair = a deckchair']),
        list('flbought', 'Bought', 'snack', 'bought {}', "didn't buy {}", ['Ice cream = an ice cream', 'Peach = a peach', 'Rice cracker = a rice cracker', 'Grilled corn = grilled corn', 'Mochi = a mochi',
          'Melon bun = a melon bun', 'Crepe = a crepe', 'Pancake = a pancake', 'Doughnut = a doughnut', 'Waffle = a waffle']),
      ] }));

    S.push(story({ id: 'wasabifarm', group: G2, title: 'The Wasabi Farm',
      intro: n => `${childN(n)} visited a wasabi farm in the mountains of Japan, where the green plants grow in cold, clear streams. Wasabi tastes hot and tickly!`,
      anchor: C('roots', 'Roots', 2, 1, 'pulled', "didn't pull", 'roots', 'root'),
      lists: [
        list('wftried', 'Tried wasabi on', 'food', 'tried wasabi on {}', "didn't try wasabi on {}", ['Noodles = noodles', 'Rice = rice', 'Cracker = a cracker', 'Ice cream = ice cream', 'Sandwich = a sandwich',
          'Sushi = sushi', 'Tofu = tofu', 'Crisps = crisps', 'Burger = a burger', 'Cheese = cheese']),
        list('wfpast', 'Walked past', 'sight', 'walked past {}', "didn't walk past {}", ['Water wheel = a water wheel', 'Willow = a willow tree', 'Duck = a duck', 'Bridge = a bridge', 'Kingfisher = a kingfisher',
          'Dragonfly = a dragonfly', 'Heron = a heron', 'Shed = a shed', 'Mill pond = a mill pond', 'Scarecrow = a scarecrow']),
        list('wfwore', 'After a taste', 'what the wasabi did', 'started {}', 'didn\'t start {}', ['Hiccupping', 'Dancing', 'Turning pink', 'Gulping water', 'Laughing',
          'Sneezing', 'Hopping', 'Blinking', 'Squeaking', 'Singing']),
      ] }));

    S.push(story({ id: 'skivillages', group: G2, title: 'The Ski Villages', personName: 'Village', entity: 'village', entities: 'villages', copula: 'is', ownNames: true,
      names: ['Alder Rise', 'Blizzard Hill', 'Cloudtop', 'Drift Village', 'Eagle Ridge', 'Frost Hollow', 'Glacier View', 'Hailstone', 'Icicle Fold', 'Juniper Rise'],
      intro: n => `${Cap(WORDS[n])} ski villages sit high in the snowy mountains of Japan, where the snow piles up deep all winter.`,
      anchor: count({ id: 'lifts', name: 'Snow', noun: 'depth of snow', start: 50, step: 10, fmt: v => v + ' cm', who: 'has {} centimetres of snow', neg: "doesn't have {} centimetres of snow", less: 'has thinner snow than', more: 'has deeper snow than',
        by: d => `has snow ${d} centimetres deeper than`, subj: 'the village that has {} centimetres of snow' }),
      lists: [
        list('svfamous', 'Famous for', 'what it is famous for', 'is famous for {}', "isn't famous for {}", ['Giant snowmen = giant snowmen', 'Hot soup = hot soup', 'Ice sculptures = ice sculptures', 'Toboggan run = a toboggan run', 'Starry skies = starry skies',
          'Sledging = sledging', 'Ski jump = a ski jump', 'Night slope = a night slope', 'Cable car = a cable car', 'Snow lanterns = snow lanterns'], 'the village famous for {}'),
        list('svrents', 'Rents out', 'thing it rents out', 'rents out {}', "doesn't rent out {}", ['Skis = skis', 'Sledges = sledges', 'Snowboards = snowboards', 'Snowshoes = snowshoes', 'Skates = skates',
          'Helmets = helmets', 'Goggles = goggles', 'Fat bikes = fat bikes', 'Snow scooters = snow scooters', 'Walking poles = walking poles'], 'the village that rents out {}'),
        list('svlooks', 'Looks out on', 'view', 'looks out on {}', "doesn't look out on {}", ['Valley = a valley', 'Forest = a forest', 'Lake = a lake', 'River = a river', 'Volcano = a volcano',
          'Gorge = a gorge', 'Rice fields = rice fields', 'Orchard = an orchard', 'Town = a town', 'Bay = a bay'], 'the village looking out on {}'),
      ] }));

    S.push(story({ id: 'fireflystreams', group: G2, title: 'The Firefly Streams', personName: 'Stream', entity: 'stream', entities: 'streams', copula: 'is', ownNames: true,
      names: ['Amber Brook', 'Brightwater', 'Chime Stream', 'Dusk Brook', 'Echo Run', 'Flicker Brook', 'Glow Stream', 'Hush Brook', 'Ivy Run', 'Jewel Brook'],
      intro: n => `${Cap(WORDS[n])} little streams wind through the green hills of Japan, and on warm summer evenings fireflies come out and light them up.`,
      anchor: count({ id: 'pools', name: 'Lights up', noun: 'time', start: 450, step: 10, fmt: TIME, say: TIME, who: 'lights up at {}', neg: "doesn't light up at {}", less: 'lights up earlier than', more: 'lights up later than',
        by: d => `lights up ${d} minutes later than`, subj: 'the stream that lights up at {}' }),
      lists: [
        list('fsruns', 'Runs past', 'what it runs past', 'runs past {}', "doesn't run past {}", ['Rice fields = rice fields', 'Village = a village', 'Bamboo grove = a bamboo grove', 'Tea field = a tea field', 'Orchard = an orchard',
          'Farm = a farm', 'School = a school', 'Forest = a forest', 'Meadow = a meadow', 'Mill = a mill'], 'the stream that runs past {}'),
        list('fshome', 'Home to', 'creature', 'is home to {}', "isn't home to {}", ['Frogs = frogs', 'Crabs = crabs', 'Dragonflies = dragonflies', 'Herons = herons', 'Ducks = ducks',
          'Trout = trout', 'Newts = newts', 'Kingfishers = kingfishers', 'Salamanders = salamanders', 'Water beetles = water beetles'], 'the stream that is home to {}'),
        list('fslooks', 'Flows under', 'thing it flows under', 'flows under {}', 'doesn\'t flow under {}', ['Red bridge = a red bridge', 'Rope bridge = a rope bridge', 'Stone arch = a stone arch', 'Fallen tree = a fallen tree', 'Wobbly plank = a wobbly plank',
          'Railway line = a railway line', 'Mossy log = a mossy log', 'Treehouse = a treehouse', 'Washing line = a washing line', 'Row of lanterns = a row of lanterns'], 'the stream that flows under {}'),
      ] }));

    S.push(story({ id: 'snowploughs', group: G2, title: 'The Snow Plough Drivers', personName: 'Driver', entity: 'driver', entities: 'drivers',
      intro: n => `${Cap(WORDS[n])} snow plough drivers worked through a snowy night in Hokkaido, Japan, pushing the deep snow off the roads.`,
      anchor: clock({ id: 'roads', name: 'Set off', start: 180, step: 15, verb: 'set off', base: 'set off' }),
      lists: [
        list('spplough', 'Plough', 'plough', 'drove {}', 'didn\'t drive {}', ['Big Scoop = Big Scoop', 'Snow Biter = Snow Biter', 'Mister Push = Mister Push', 'Blizzard Buster = Blizzard Buster', 'Frosty Nose = Frosty Nose',
          'Captain Shovel = Captain Shovel', 'Snow Joke = Snow Joke', 'Winter Whale = Winter Whale', 'Grumpy Gran = Grumpy Gran', 'Slush Monster = Slush Monster']),
        list('spopened', 'Opened a road to', 'place', 'opened a road to {}', "didn't open a road to {}", ['School = a school', 'Farm = a farm', 'Station = a station', 'Hospital = a hospital', 'Ski lift = a ski lift',
          'Village = a village', 'Shop = a shop', 'Bus stop = a bus stop', 'Bakery = a bakery', 'Post office = a post office']),
        list('splunch', 'Dug out', 'thing under the snow', 'dug out {}', 'didn\'t dig out {}', ['Bicycle = a bicycle', 'Postbox = a postbox', 'Garden gnome = a garden gnome', 'Snowman = a snowman', 'Park bench = a park bench',
          'Lost sledge = a lost sledge', 'Scarecrow = a scarecrow', 'Shopping trolley = a shopping trolley', 'Wheelbarrow = a wheelbarrow', 'Stone lion = a stone lion']),
      ] }));

    S.push(story({ id: 'strawberrygrowers', group: G2, title: 'The Strawberry Growers', personName: 'Grower', entity: 'grower', entities: 'growers',
      intro: n => `${Cap(WORDS[n])} strawberry growers worked in warm greenhouses in the Japanese countryside, picking sweet berries in the middle of winter.`,
      anchor: count({ id: 'punnets', name: 'Price', noun: 'price', start: 300, step: 100, fmt: v => v + ' yen', who: 'charged {} yen a box', neg: "didn't charge {} yen a box", less: 'charged less than', more: 'charged more than', by: d => `charged ${d} yen more than` }),
      lists: [
        list('sgberry', 'Played', 'music for strawberries', 'played {} to strawberries', 'didn\'t play {} to strawberries', ['Opera', 'Brass bands = brass band music', 'Whale song', 'Pop songs', 'Jazz',
          'Piano tunes', 'Birdsong', 'Bagpipes = bagpipe music', 'Drum solos', 'Yodelling']),
        list('sghouse', 'Shaped like', 'funny shape', 'picked strawberries shaped like {}', 'didn\'t pick strawberries shaped like {}', ['Heart = a heart', 'Nose = a nose', 'Rabbit = a rabbit', 'Boot = a boot', 'Crown = a crown',
          'Fish = a fish', 'Teapot = a teapot', 'Snail = a snail', 'Hedgehog = a hedgehog', 'Duck = a duck']),
        list('sgsent', 'Sent to', 'customer', 'sent a box to {}', "didn't send a box to {}", ['Cake shop = a cake shop', 'Market = a market', 'Cafe = a cafe', 'Hotel = a hotel', 'School = a school',
          'Jam maker = a jam maker', 'Smoothie bar = a smoothie bar', 'Bakery = a bakery', 'Sweet shop = a sweet shop', 'Restaurant = a restaurant']),
      ] }));

    S.push(story({ id: 'liftoperators', group: G2, title: 'The Ski Lift Operators', personName: 'Operator', entity: 'operator', entities: 'operators',
      intro: n => `${Cap(WORDS[n])} lift operators worked at a ski resort in the Japanese mountains, helping skiers on and off the lifts all day.`,
      anchor: C('skiers', 'Skiers', 50, 10, 'carried', "didn't carry", 'skiers', 'skier'),
      lists: [
        list('loran', 'Lift', 'lift', 'ran {}', "didn't run {}", ['Chairlift = a chairlift', 'Gondola = a gondola', 'Drag lift = a drag lift', 'Cable car = a cable car', 'Button lift = a button lift',
          'Magic carpet = a magic carpet', 'T-bar = a T-bar', 'Rope tow = a rope tow', 'Funicular = a funicular', 'Cabin lift = a cabin lift']),
        list('lohut', 'Called out', 'call', 'called out {}', 'didn\'t call out {}', ['Tips up = "tips up"', 'Mind the bar = "mind the bar"', 'Lovely day = "lovely day"', 'Hold your hat = "hold your hat"', 'Next please = "next please"',
          'Wave to mum = "wave to mum"', 'Hold tight = "hold tight"', 'Enjoy the view = "enjoy the view"', 'No yodelling = "no yodelling"', 'Knees bent = "knees bent"']),
        list('lowarm', 'Kept warm with', 'thing that kept them warm', 'kept warm with {}', "didn't keep warm with {}", ['Flask = a flask', 'Heater = a heater', 'Blanket = a blanket', 'Hot water bottle = a hot water bottle', 'Gloves = gloves',
          'Scarf = a scarf', 'Woolly hat = a woolly hat', 'Hand warmers = hand warmers', 'Fleece = a fleece', 'Soup = soup']),
      ] }));

    // ---------- South Korea (21-30) ----------
    const G3 = 'South Korea';

    S.push(story({ id: 'kimbapclass', group: G3, title: 'The Kimbap Class',
      intro: n => `${childN(n)} joined a cookery class in Seoul, South Korea, rolling rice and colourful fillings into kimbap.`,
      anchor: C('rolls', 'Rolls', 2, 1, 'finished', "didn't finish", 'rolls', 'roll'),
      lists: [
        list('kbfill', 'Filling', 'filling', 'added {}', "didn't add {}", ['Carrot = carrot', 'Spinach = spinach', 'Egg = egg', 'Cucumber = cucumber', 'Ham = ham',
          'Cheese = cheese', 'Tuna = tuna', 'Radish = pickled radish', 'Crab stick = crab stick', 'Sweetcorn = sweetcorn']),
        list('kbapron', 'Saw rolls', 'what the rolls did', 'saw rolls {}', 'didn\'t see rolls {}', ['Burst', 'Bend', 'Fly off', 'Squirt', 'Unroll',
          'Wobble', 'Topple over', 'Split', 'Squeak', 'Slide away']),
        list('kbside', 'Side dish', 'side dish', 'tried {}', "didn't try {}", ['Kimchi = kimchi', 'Seaweed soup = seaweed soup', 'Pancake = a pancake', 'Fried tofu = fried tofu', 'Bean sprouts = bean sprouts',
          'Rice cakes = rice cakes', 'Potato salad = potato salad', 'Dumplings = dumplings', 'Fruit salad = fruit salad', 'Glass noodles = glass noodles']),
      ] }));

    S.push(story({ id: 'tangerinefarm', group: G3, title: 'The Tangerine Farm',
      intro: n => `${childN(n)} helped pick tangerines on a farm on Jeju Island, South Korea, where little orange fruits hang behind old stone walls.`,
      anchor: C('baskets', 'Baskets', 2, 1, 'filled', "didn't fill", 'baskets', 'basket'),
      lists: [
        list('tfsaw', 'Spotted', 'sight', 'spotted {}', "didn't spot {}", ['Stone wall = a stone wall', 'Pony = a pony', 'Windmill = a windmill', 'Butterfly = a butterfly', 'Tractor = a tractor',
          'Puppy = a puppy', 'Farm cat = a farm cat', 'Beehive = a beehive', 'Scarecrow = a scarecrow', 'Magpie = a magpie']),
        list('tfmade', 'Helped make', 'thing they made', 'helped make {}', "didn't help make {}", ['Juice = juice', 'Jam = jam', 'Marmalade = marmalade', 'Cake = a cake', 'Sweets = sweets',
          'Tea = tea', 'Ice lollies = ice lollies', 'Smoothie = a smoothie', 'Muffins = muffins', 'Jelly = jelly']),
        list('tfwore', 'Bonked', 'thing bonked', 'bonked {} while juggling', 'didn\'t bonk {} while juggling', ['Bucket = a bucket', 'Wheelbarrow = a wheelbarrow', 'Watering can = a watering can', 'Straw hat = a straw hat', 'Fence post = a fence post',
          'Ladder = a ladder', 'Flower pot = a flower pot', 'Umbrella = an umbrella', 'Nose = a nose', 'Garden chair = a garden chair']),
      ] }));

    S.push(story({ id: 'nightmarket', group: G3, title: 'The Night Market',
      intro: n => `${childN(n)} wandered round a busy night market in Seoul, South Korea, where stalls sell hot snacks under strings of lights.`,
      anchor: C('snacks', 'Snacks', 2, 1, 'tried', "didn't try", 'snacks', 'snack'),
      lists: [
        list('nmloved', 'Favourite', 'favourite snack', 'loved {}', "didn't love {}", ['Sweet pancake = a sweet pancake', 'Fish waffle = a fish-shaped waffle', 'Corn dog = a corn dog', 'Rice cakes = rice cakes', 'Dumpling = a dumpling',
          'Egg bread = egg bread', 'Skewer = a skewer', 'Chestnuts = roasted chestnuts', 'Sweet potato = a sweet potato', 'Candied fruit = candied fruit']),
        list('nmbought', 'Bought', 'thing they bought', 'bought {}', "didn't buy {}", ['Socks = socks', 'Keyring = a keyring', 'Hairclip = a hairclip', 'Fan = a fan', 'Notebook = a notebook',
          'Stickers = stickers', 'Cap = a cap', 'Badge = a badge', 'Bracelet = a bracelet', 'Pencil case = a pencil case']),
        list('nmheld', 'Carried', 'thing they carried', 'held {}', "didn't hold {}", ['Balloon = a balloon', 'Paper bag = a paper bag', 'Torch = a torch', 'Map = a map', 'Glow stick = a glow stick',
          'Teddy = a teddy', 'Umbrella = an umbrella', 'Toy windmill = a toy windmill', 'Lantern = a lantern', 'Drink = a drink']),
      ] }));

    S.push(story({ id: 'greenteahills', group: G3, title: 'The Green Tea Hills',
      intro: n => `${childN(n)} climbed up through the tea bushes to the top of a rolling green hill in Boseong, South Korea.`,
      anchor: count({ id: 'rows', name: 'Took', noun: 'time', start: 20, step: 5, fmt: v => v + ' mins', who: 'took {} minutes to reach the top', neg: "didn't take {} minutes to reach the top", less: 'was quicker than', more: 'was slower than', by: d => `was ${d} minutes slower than` }),
      lists: [
        list('gttried', 'Tried', 'treat', 'tried {}', "didn't try {}", ['Ice cream = green tea ice cream', 'Cookie = a green tea cookie', 'Latte = a tea latte', 'Noodles = green tea noodles', 'Rice cake = a rice cake',
          'Pancake = a pancake', 'Chocolate = tea chocolate', 'Bread = green tea bread', 'Jelly = tea jelly', 'Boiled sweets = boiled sweets']),
        list('gtsaw', 'Spotted', 'sight', 'spotted {}', "didn't spot {}", ['Misty hill = a misty hill', 'Pond = a pond', 'Butterfly = a butterfly', 'Dragonfly = a dragonfly', 'Heron = a heron',
          'Bridge = a bridge', 'Tea picker = a tea picker', 'Little shop = a little shop', 'Wooden deck = a wooden deck', 'Cedar tree = a cedar tree']),
        list('gtcarried', 'Rolled like', 'way of rolling', 'rolled downhill like {}', 'didn\'t roll downhill like {}', ['Log = a log', 'Round cheese = a round cheese', 'Pencil = a pencil', 'Runaway barrel = a runaway barrel', 'Old tyre = an old tyre',
          'Hedgehog = a hedgehog', 'Sausage = a sausage', 'Football = a football', 'Carpet = a rolled-up carpet', 'Marble = a marble']),
      ] }));

    S.push(story({ id: 'wetlandwalk', group: G3, title: 'The Wetland Boardwalk',
      intro: n => `${childN(n)} followed a wooden boardwalk through tall swaying reeds at a wetland park in Suncheon, South Korea.`,
      anchor: C('cranes', 'Cranes', 2, 1, 'spotted', "didn't spot", 'cranes', 'crane'),
      lists: [
        list('wwsaw', 'Also saw', 'other creature', 'watched {}', "didn't watch {}", ['Mudskipper = a mudskipper', 'Crab = a crab', 'Heron = a heron', 'Duck = a duck', 'Goose = a goose',
          'Egret = an egret', 'Spoonbill = a spoonbill', 'Snail = a snail', 'Dragonfly = a dragonfly', 'Frog = a frog']),
        list('wwbrought', 'Stood like', 'way of standing still', 'stood still like {}', 'didn\'t stand still like {}', ['Statue = a statue', 'Lamp post = a lamp post', 'Frozen fish = a frozen fish', 'Tree stump = a tree stump', 'Palace guard = a palace guard',
          'Scarecrow = a scarecrow', 'Broom = a broom', 'Snowman = a snowman', 'Sleeping cat = a sleeping cat', 'Chess piece = a chess piece']),
        list('wwrest', 'Cranes copied', 'move the cranes copied', 'saw cranes copy {}', 'didn\'t see cranes copy {}', ['Hop = a hop', 'Bow = a bow', 'Sneeze = a sneeze', 'Twirl = a twirl', 'Yawn = a yawn',
          'Wave = a wave', 'Big stretch = a big stretch', 'Long stride = a long stride', 'Dance step = a dance step', 'Head scratch = a head scratch']),
      ] }));

    S.push(story({ id: 'islandbeaches', group: G3, title: 'The Island Beaches', personName: 'Beach', entity: 'beach', entities: 'beaches', copula: 'is', ownNames: true,
      names: ['Amberstone Beach', 'Bluewave Beach', 'Calm Bay', 'Dolphin Beach', 'Evening Beach', 'Firefly Beach', 'Gull Beach', 'Horizon Beach', 'Iris Beach', 'Jade Beach'],
      intro: n => `${Cap(WORDS[n])} beaches lie around the coast of Jeju Island, South Korea, some of them short and some of them long.`,
      anchor: count({ id: 'huts', name: 'Length', noun: 'length', start: 300, step: 100, fmt: v => v + ' m', who: 'stretches {} metres', neg: "doesn't stretch {} metres", less: 'is shorter than', more: 'is longer than',
        by: d => `stretches ${d} metres further than`, subj: 'the beach that stretches {} metres' }),
      lists: [
        list('ibcover', 'Covered in', 'what it is covered in', 'is covered in {}', "isn't covered in {}", ['White sand = white sand', 'Golden sand = golden sand', 'Black sand = black sand', 'Pebbles = pebbles', 'Shells = shells',
          'Rocks = rocks', 'Pink sand = pink sand', 'Seaweed = seaweed', 'Coral bits = coral bits', 'Driftwood = driftwood'], 'the beach covered in {}'),
        list('ibdraws', 'Draws', 'visitors', 'draws {}', "doesn't draw {}", ['Surfers = surfers', 'Swimmers = swimmers', 'Kite flyers = kite flyers', 'Kayakers = kayakers', 'Paddlers = paddlers',
          'Sunbathers = sunbathers', 'Divers = divers', 'Joggers = joggers', 'Windsurfers = windsurfers', 'Families = families'], 'the beach that draws {}'),
        list('ibnear', 'Near', 'what it is near', 'sits near {}', "doesn't sit near {}", ['Lighthouse = a lighthouse', 'Harbour = a harbour', 'Cafe = a cafe', 'Forest = a forest', 'Volcano = a volcano',
          'Village = a village', 'Campsite = a campsite', 'Market = a market', 'Cliff = a cliff', 'Waterfall = a waterfall'], 'the beach near {}'),
      ] }));

    S.push(story({ id: 'mountaintrails', group: G3, title: 'The Mountain Trails', personName: 'Trail', entity: 'trail', entities: 'trails', copula: 'is', ownNames: true,
      names: ['Acorn Trail', 'Badger Trail', 'Cloud Trail', 'Dawn Trail', 'Echo Trail', 'Fox Trail', 'Gale Trail', 'Hare Trail', 'Iron Trail', 'Juniper Trail'],
      intro: n => `${Cap(WORDS[n])} walking trails climb the rocky mountains of South Korea, crossing streams on little bridges.`,
      anchor: count({ id: 'bridges', name: 'Length', noun: 'length', start: 3, step: 1, fmt: v => v + ' km', who: 'covers {} kilometres', neg: "doesn't cover {} kilometres",
        less: 'is shorter than', more: 'is longer than', by: d => `covers ${WORDS[d]} more kilometre${s_(d)} than`, subj: 'the trail that covers {} kilometres' }),
      lists: [
        list('mtleads', 'Leads to', 'where it leads', 'leads to {}', "doesn't lead to {}", ['Waterfall = a waterfall', 'Rocky peak = a rocky peak', 'Lake = a lake', 'Cave = a cave', 'Viewpoint = a viewpoint',
          'Meadow = a meadow', 'Valley = a valley', 'Hut = a hut', 'Cliff = a cliff', 'Spring = a spring'], 'the trail that leads to {}'),
        list('mtwinds', 'Winds through', 'what it winds through', 'winds through {}', "doesn't wind through {}", ['Pine trees = pine trees', 'Maples = maples', 'Birches = birches', 'Oaks = oaks', 'Bamboo = bamboo',
          'Azaleas = azaleas', 'Ferns = ferns', 'Moss = moss', 'Wildflowers = wildflowers', 'Boulders = boulders'], 'the trail that winds through {}'),
        list('mtpopular', 'Popular with', 'walkers', 'is popular with {}', "isn't popular with {}", ['Families = families', 'Hikers = hikers', 'Runners = runners', 'Painters = painters', 'Birdwatchers = birdwatchers',
          'Schools = schools', 'Photographers = photographers', 'Cyclists = cyclists', 'Dog walkers = dog walkers', 'Students = students'], 'the trail popular with {}'),
      ] }));

    S.push(story({ id: 'pancakesellers', group: G3, title: 'The Pancake Sellers', personName: 'Seller', entity: 'seller', entities: 'sellers',
      intro: n => `${Cap(WORDS[n])} street sellers ran little stalls in Seoul, South Korea, frying sweet stuffed pancakes on hot griddles.`,
      anchor: C('pancakes', 'Pancakes', 20, 10, 'sold', "didn't sell", 'pancakes', 'pancake'),
      lists: [
        list('psfill', 'Filling', 'filling', 'filled each one with {}', "didn't fill each one with {}", ['Brown sugar = brown sugar', 'Honey = honey', 'Nuts = nuts', 'Cheese = cheese', 'Red bean = red bean',
          'Seeds = seeds', 'Cinnamon = cinnamon', 'Chocolate = chocolate', 'Vegetables = vegetables', 'Apple = apple'], 'the seller who filled each one with {}'),
        list('psstall', 'Won customers with', 'way to win customers', 'won customers with {}', 'didn\'t win customers with {}', ['Free jokes', 'Bad singing', 'Warm stove = a warm stove', 'Lovely smell = a lovely smell', 'Juggling',
          'Drum roll = a drum roll', 'Card tricks', 'Tap dancing', 'Loud bell = a loud bell', 'Silly hat = a silly hat']),
        list('pswore', 'Dropped batter on', 'unlucky landing place', 'dropped batter on {}', 'didn\'t drop batter on {}', ['Shoe = a shoe', 'Umbrella = an umbrella', 'Till = a till', 'Newspaper = a newspaper', 'Briefcase = a briefcase',
          'Bicycle seat = a bicycle seat', 'Pigeon = a pigeon', 'Skateboard = a skateboard', 'Violin case = a violin case', 'Doorstep = a doorstep']),
      ] }));

    S.push(story({ id: 'potters', group: G3, title: 'The Potters', personName: 'Potter', entity: 'potter', entities: 'potters',
      intro: n => `${Cap(WORDS[n])} potters worked in a pottery village in South Korea, famous for its soft sea-green glaze.`,
      anchor: C('pots', 'Pots', 20, 10, 'fired', "didn't fire", 'pots', 'pot'),
      lists: [
        list('ptmade', 'Made', 'piece', 'threw {}', "didn't throw {}", ['Vase = a vase', 'Bowl = a bowl', 'Teapot = a teapot', 'Jug = a jug', 'Cup = a cup',
          'Plate = a plate', 'Lamp = a lamp', 'Dish = a dish', 'Mug = a mug', 'Jar = a jar']),
        list('ptglaze', 'Glaze', 'glaze', 'glazed with {}', "didn't glaze with {}", ['Jade = jade green', 'Sky blue = sky blue', 'White = white', 'Cream = cream', 'Brown = brown',
          'Grey = grey', 'Black = black', 'Sea green = sea green', 'Honey = honey', 'Plum = plum'], 'the potter who glazed with {}'),
        list('ptcarved', 'Carved', 'pattern', 'carved {}', "didn't carve {}", ['Crane = a crane', 'Cloud = a cloud', 'Flower = a flower', 'Wave = a wave', 'Willow = a willow',
          'Fish = a fish', 'Duck = a duck', 'Leaf = a leaf', 'Dragonfly = a dragonfly', 'Vine = a vine']),
      ] }));

    S.push(story({ id: 'tofumakers', group: G3, title: 'The Tofu Makers', personName: 'Maker', entity: 'maker', entities: 'makers',
      intro: n => `${Cap(WORDS[n])} tofu makers worked in a seaside village in South Korea, soaking beans overnight and pressing fresh soft tofu each morning.`,
      anchor: C('blocks', 'Blocks', 20, 10, 'pressed', "didn't press", 'blocks', 'block'),
      lists: [
        list('tmbeans', 'Wobbles like', 'wobble', 'said good tofu wobbles like {}', 'didn\'t say good tofu wobbles like {}', ['Jelly = a jelly', 'Loose tooth = a loose tooth', 'Sleepy seal = a sleepy seal', 'Baby\'s tummy = a baby\'s tummy', 'Water balloon = a water balloon',
          'Trampoline = a trampoline', 'Excited puppy = an excited puppy', 'Old bicycle = an old bicycle', 'Giant\'s chin = a giant\'s chin', 'Tightrope walker = a tightrope walker']),
        list('tmturned', 'Made', 'dish', 'turned some into {}', "didn't turn some into {}", ['Soup = soup', 'Stew = a stew', 'Fritters = fritters', 'Salad = a salad', 'Dumplings = dumplings',
          'Pancake = a pancake', 'Crisps = crisps', 'Pudding = a pudding', 'Sauce = a sauce', 'Sandwich = a sandwich'], 'the maker who turned some into {}'),
        list('tmdeliver', 'Delivered to', 'customer', 'delivered to {}', "didn't deliver to {}", ['Restaurant = a restaurant', 'School = a school', 'Market = a market', 'Cafe = a cafe', 'Hospital = a hospital',
          'Shop = a shop', 'Hotel = a hotel', 'Canteen = a canteen', 'Neighbour = a neighbour', 'Office = an office'], 'the maker who delivered to {}'),
      ] }));

    // ---------- China (31-40): wildlife, scenery, food and crafts only ----------
    const G4 = 'China';

    S.push(story({ id: 'pandacentre', group: G4, title: 'The Panda Centre',
      intro: n => `${childN(n)} visited a panda centre in Chengdu, China, where giant pandas munch bamboo among the trees.`,
      anchor: C('pandas', 'Pandas', 2, 1, 'watched', "didn't watch", 'pandas', 'panda'),
      lists: [
        list('pcdoing', 'Panda was', 'what a panda was doing', 'saw a panda {}', "didn't see a panda {}", ['Munching = munching bamboo', 'Napping = napping', 'Climbing = climbing', 'Rolling = rolling', 'Tumbling = tumbling',
          'Yawning = yawning', 'Playing = playing with a ball', 'Scratching = scratching', 'Splashing = splashing', 'Swinging = swinging']),
        list('pcsaw', 'Also saw', 'other animal', 'spotted {}', "didn't spot {}", ['Peacock = a peacock', 'Swan = a swan', 'Butterfly = a butterfly', 'Squirrel = a squirrel', 'Koi = a koi carp',
          'Duck = a duck', 'Heron = a heron', 'Turtle = a turtle', 'Parakeet = a parakeet', 'Frog = a frog']),
        list('pctook', 'Panda name', 'panda nickname', 'chose {} as a panda name', 'didn\'t choose {} as a panda name', ['Sir Chomp = Sir Chomp', 'Dumpling = Dumpling', 'Professor Fluff = Professor Fluff', 'Bamboozle = Bamboozle', 'Lord Snooze = Lord Snooze',
          'Biscuit = Biscuit', 'Duchess = Duchess', 'Pudding = Pudding', 'Captain Roly = Captain Roly', 'Patches = Patches']),
      ] }));

    S.push(story({ id: 'bambooraft', group: G4, title: 'The Bamboo Raft Ride',
      intro: n => `${childN(n)} drifted down a gentle river near Yangshuo, China, on bamboo rafts, past tall green hills shaped like upturned bowls.`,
      anchor: C('hills', 'Hills', 3, 1, 'counted', "didn't count", 'hills', 'hill'),
      lists: [
        list('brsaw', 'Spotted', 'sight', 'spotted {}', "didn't spot {}", ['Water buffalo = a water buffalo', 'Duck = a duck', 'Heron = a heron', 'Fisher = a fisher', 'Waterfall = a waterfall',
          'Cave = a cave', 'Farmer = a farmer', 'Goat = a goat', 'Kingfisher = a kingfisher', 'Rainbow = a rainbow']),
        list('brraft', 'Bumped into', 'bump', 'bumped into {}', 'didn\'t bump into {}', ['Sandbank = a sandbank', 'Smooth rock = a smooth rock', 'Lily pad = a lily pad', 'Wedding boat = a wedding boat', 'Floating log = a floating log',
          'Riverbank = a riverbank', 'Wooden post = a wooden post', 'Lost football = a lost football', 'Sleepy goose = a sleepy goose', 'Floating hat = a floating hat']),
        list('brsnack', 'Snack', 'snack', 'nibbled {}', "didn't nibble {}", ['Peach = a peach', 'Lychee = a lychee', 'Mandarin = a mandarin', 'Sesame ball = a sesame ball', 'Bun = a bun',
          'Pancake = a pancake', 'Pear = a pear', 'Apple = an apple', 'Plum = a plum', 'Sweet potato = a sweet potato']),
      ] }));

    S.push(story({ id: 'dumplingclass', group: G4, title: 'The Dumpling Class',
      intro: n => `${childN(n)} went to a cookery class in Shanghai, China, learning to fill and fold little dumplings.`,
      anchor: C('dumplings', 'Dumplings', 3, 1, 'pinched', "didn't pinch", 'dumplings', 'dumpling'),
      lists: [
        list('dcfill', 'Filling', 'filling', 'chose {} filling', "didn't choose {} filling", ['Pork = a pork', 'Cabbage = a cabbage', 'Mushroom = a mushroom', 'Prawn = a prawn', 'Chicken = a chicken',
          'Egg = an egg', 'Carrot = a carrot', 'Leek = a leek', 'Sweetcorn = a sweetcorn', 'Spinach = a spinach'], 'the child who chose {} filling'),
        list('dcdip', 'Dip', 'dip', 'dunked dumplings in {}', "didn't dunk dumplings in {}", ['Soy sauce = soy sauce', 'Vinegar = vinegar', 'Chilli oil = chilli oil', 'Sesame sauce = sesame sauce', 'Sweet chilli = sweet chilli sauce',
          'Garlic sauce = garlic sauce', 'Ginger sauce = ginger sauce', 'Peanut sauce = peanut sauce', 'Plum sauce = plum sauce', 'Honey = honey']),
        list('dcapron', 'Shaped like', 'dumpling shape', 'made dumplings shaped like {}', 'didn\'t make dumplings shaped like {}', ['Ear = an ear', 'Squashed hat = a squashed hat', 'Purse = a purse', 'Sleepy mouse = a sleepy mouse', 'Half moon = a half moon',
          'Slug = a slug', 'Seashell = a seashell', 'Boat = a boat', 'Moustache = a moustache', 'Boxing glove = a boxing glove']),
      ] }));

    S.push(story({ id: 'kiteworkshop', group: G4, title: 'The Kite Workshop',
      intro: n => `${childN(n)} spent a windy day at a kite workshop in Weifang, China, making paper kites and then flying them.`,
      anchor: C('kites', 'Kites', 2, 1, 'flew', "didn't fly", 'kites', 'kite'),
      lists: [
        list('kwshape', 'Kite shape', 'kite shape', 'made a kite shaped like {}', "didn't make a kite shaped like {}", ['Swallow = a swallow', 'Butterfly = a butterfly', 'Fish = a fish', 'Dragon = a dragon', 'Eagle = an eagle',
          'Bee = a bee', 'Frog = a frog', 'Star = a star', 'Diamond = a diamond', 'Owl = an owl']),
        list('kwtail', 'Untangled from', 'tangle', 'untangled string from {}', 'didn\'t untangle string from {}', ['Plum tree = a plum tree', 'Goalpost = a goalpost', 'Washing line = a washing line', 'Flagpole = a flagpole', 'Lamp post = a lamp post',
          'Statue = a statue', 'Fence = a fence', 'Scarecrow = a scarecrow', 'Cow = a cow', 'Bicycle = a bicycle']),
        list('kwwhere', 'Ran across', 'place', 'ran across {}', "didn't run across {}", ['Beach = a beach', 'Park = a park', 'Field = a field', 'Hill = a hill', 'Square = a square',
          'Meadow = a meadow', 'Playground = a playground', 'Riverbank = a riverbank', 'Sports pitch = a sports pitch', 'Lawn = a lawn']),
      ] }));

    S.push(story({ id: 'silkfarm', group: G4, title: 'The Silk Farm',
      intro: n => `${childN(n)} visited a silk farm near Suzhou, China, where silkworms spin cocoons and the silk is woven into soft cloth.`,
      anchor: C('cocoons', 'Cocoons', 3, 1, 'counted', "didn't count", 'cocoons', 'cocoon'),
      lists: [
        list('sfwatched', 'Watched', 'sight', 'watched {}', "didn't watch {}", ['Loom = a loom', 'Spinning wheel = a spinning wheel', 'Dyer = a dyer', 'Mulberry tree = a mulberry tree', 'Weaver = a weaver',
          'Moth = a moth', 'Sewing machine = a sewing machine', 'Pattern book = a pattern book', 'Quilt maker = a quilt maker', 'Embroiderer = an embroiderer']),
        list('sfchose', 'Took home', 'souvenir', 'chose {}', "didn't choose {}", ['Scarf = a scarf', 'Hair bow = a hair bow', 'Purse = a purse', 'Fan = a fan', 'Bookmark = a bookmark',
          'Hanky = a hanky', 'Pillowcase = a pillowcase', 'Tie = a tie', 'Eye mask = an eye mask', 'Bag = a bag']),
        list('sfliked', 'Favourite silk', 'silk colour', 'liked {} silk', "didn't like {} silk", ['Red = red', 'Gold = gold', 'Blue = blue', 'Pink = pink', 'Green = green',
          'Purple = purple', 'White = white', 'Cream = cream', 'Peach = peach', 'Turquoise = turquoise']),
      ] }));

    S.push(story({ id: 'limestonepeaks', group: G4, title: 'The Limestone Peaks', personName: 'Peak', entity: 'peak', entities: 'peaks', copula: 'is', ownNames: true,
      names: ['Amber Peak', 'Bluebird Peak', 'Crane Peak', 'Dragon Peak', 'Emerald Peak', 'Firefly Peak', 'Gong Peak', 'Heron Peak', 'Ink Peak', 'Jade Peak'],
      intro: n => `${Cap(WORDS[n])} steep limestone peaks rise from the green countryside of southern China, each one a different height.`,
      anchor: count({ id: 'caves', name: 'Height', noun: 'height', start: 100, step: 20, fmt: v => v + ' m', who: 'towers {} metres', neg: "doesn't tower {} metres", less: 'is lower than', more: 'is higher than',
        by: d => `is ${d} metres higher than`, subj: 'the peak that towers {} metres' }),
      lists: [
        list('lplooks', 'Looks like', 'shape', 'looks like {}', "doesn't look like {}", ['Elephant = an elephant', 'Camel = a camel', 'Hat = a hat', 'Teapot = a teapot', 'Finger = a finger',
          'Sleeping cat = a sleeping cat', 'Rabbit = a rabbit', 'Candle = a candle', 'Boot = a boot', 'Pencil = a pencil'], 'the peak that looks like {}'),
        list('lpcover', 'Covered in', 'what covers it', 'is covered in {}', "isn't covered in {}", ['Trees = trees', 'Bamboo = bamboo', 'Ferns = ferns', 'Moss = moss', 'Flowers = flowers',
          'Vines = vines', 'Grass = grass', 'Mist = mist', 'Orchids = orchids', 'Shrubs = shrubs'], 'the peak covered in {}'),
        list('lprises', 'Rises above', 'what it rises above', 'rises above {}', "doesn't rise above {}", ['River = a river', 'Village = a village', 'Rice fields = rice fields', 'Orchard = an orchard', 'Lake = a lake',
          'Road = a road', 'Bridge = a bridge', 'Farm = a farm', 'Market = a market', 'Pond = a pond'], 'the peak rising above {}'),
      ] }));

    S.push(story({ id: 'mistylakes', group: G4, title: 'The Misty Lakes', personName: 'Lake', entity: 'lake', entities: 'lakes', copula: 'is', ownNames: true,
      names: ['Amber Water', 'Breeze Lake', 'Cloud Mirror', 'Dew Lake', 'Echo Water', 'Fable Lake', 'Glass Lake', 'Hush Water', 'Ink Lake', 'Jasper Lake'],
      intro: n => `${Cap(WORDS[n])} calm lakes lie among the hills of eastern China, often wrapped in soft morning mist. Some are much deeper than others.`,
      anchor: count({ id: 'islands', name: 'Depth', noun: 'depth', start: 4, step: 2, fmt: v => v + ' m', who: 'measures {} metres deep', neg: "doesn't measure {} metres deep", less: 'is shallower than', more: 'is deeper than',
        by: d => `is ${d} metres deeper than`, subj: 'the lake that measures {} metres deep' }),
      lists: [
        list('mllined', 'Lined with', 'trees on its shore', 'is lined with {}', "isn't lined with {}", ['Willows = willows', 'Cherry trees = cherry trees', 'Peach trees = peach trees', 'Maples = maples', 'Reeds = reeds',
          'Pines = pines', 'Plum trees = plum trees', 'Bamboo = bamboo', 'Magnolias = magnolias', 'Birches = birches'], 'the lake lined with {}'),
        list('mlcarries', 'Carries', 'what floats on it', 'carries {}', "doesn't carry {}", ['Lotus flowers = lotus flowers', 'Rowing boats = rowing boats', 'Ducks = ducks', 'Swans = swans', 'Lily pads = lily pads',
          'Paddle boats = paddle boats', 'Ferries = ferries', 'Canoes = canoes', 'Geese = geese', 'Sailing boats = little sailing boats'], 'the lake that carries {}'),
        list('mlbeside', 'Beside', 'what it sits beside', 'sits beside {}', "doesn't sit beside {}", ['Hill = a hill', 'Town = a town', 'Tea field = a tea field', 'Park = a park', 'Bridge = a bridge',
          'Garden = a garden', 'Market = a market', 'Forest = a forest', 'Museum = a museum', 'Cafe = a cafe'], 'the lake beside {}'),
      ] }));

    S.push(story({ id: 'pandakeepers', group: G4, title: 'The Panda Keepers', personName: 'Keeper', entity: 'keeper', entities: 'keepers',
      intro: n => `${Cap(WORDS[n])} keepers looked after the giant pandas at a panda centre in China, cutting fresh bamboo every day.`,
      anchor: count({ id: 'bundles', name: 'Bamboo', noun: 'weight of bamboo', start: 20, step: 5, fmt: v => v + ' kg', who: 'cut {} kilograms of bamboo', neg: "didn't cut {} kilograms of bamboo", less: 'cut less bamboo than', more: 'cut more bamboo than', by: d => `cut ${d} kilograms more than` }),
      lists: [
        list('pkpanda', 'Told off for', 'naughty habit', 'told pandas off for {}', 'didn\'t tell pandas off for {}', ['Snoring', 'Burping', 'Hugging legs', 'Sitting on lunch', 'Splashing',
          'Pushing in', 'Throwing leaves', 'Blocking a door', 'Rolling away', 'Showing off']),
        list('pktreat', 'Treat', 'treat', 'gave out {}', "didn't give out {}", ['Apples = apples', 'Carrots = carrots', 'Bamboo shoots = bamboo shoots', 'Pears = pears', 'Sweet potatoes = sweet potatoes',
          'Melon = melon', 'Pumpkin = pumpkin', 'Grapes = grapes', 'Biscuits = panda biscuits', 'Bananas = bananas']),
        list('pkwore', 'Lost to a panda', 'thing a panda took', 'lost {} to a panda', 'didn\'t lose {} to a panda', ['Left welly = a left welly', 'Broom = a broom', 'Clipboard = a clipboard', 'Cap = a cap', 'Sandwich = a sandwich',
          'Glove = a glove', 'Umbrella = an umbrella', 'Notebook = a notebook', 'Bucket = a bucket', 'Torch = a torch']),
      ] }));

    S.push(story({ id: 'porcelainpainters', group: G4, title: 'The Porcelain Painters', personName: 'Painter', entity: 'painter', entities: 'painters',
      intro: n => `${Cap(WORDS[n])} painters worked in a porcelain town in China, decorating smooth white bowls with fine brushes.`,
      anchor: C('bowls', 'Bowls', 3, 1, 'decorated', "didn't decorate", 'bowls', 'bowl'),
      lists: [
        list('pppattern', 'Pattern', 'pattern', 'drew {}', "didn't draw {}", ['Fish = a fish', 'Lotus = a lotus', 'Dragon = a dragon', 'Bird = a bird', 'Clouds = clouds',
          'Waves = waves', 'Peony = a peony', 'Bamboo = bamboo', 'Butterfly = a butterfly', 'Cat = a cat']),
        list('pppaint', 'Paint', 'paint colour', 'used {} paint', "didn't use {} paint", ['Blue = blue', 'Red = red', 'Gold = gold', 'Green = green', 'Black = black',
          'Pink = pink', 'Yellow = yellow', 'Purple = purple', 'Brown = brown', 'Orange = orange']),
        list('ppsent', 'Sent to', 'customer', 'sent a crate to {}', "didn't send a crate to {}", ['Museum = a museum', 'Shop = a shop', 'Hotel = a hotel', 'Cafe = a cafe', 'Gallery = a gallery',
          'School = a school', 'Market = a market', 'Teahouse = a teahouse', 'Restaurant = a restaurant', 'Library = a library']),
      ] }));

    S.push(story({ id: 'noodlemakers', group: G4, title: 'The Noodle Makers', personName: 'Cook', entity: 'cook', entities: 'cooks',
      intro: n => `${Cap(WORDS[n])} noodle cooks worked in little noodle shops in China, stretching and folding dough into long thin noodles by hand. Today they tried to make the longest one.`,
      anchor: count({ id: 'strands', name: 'Longest noodle', noun: 'length', start: 3, step: 1, fmt: v => v + ' m', who: 'made {} metres of noodle', neg: "didn't make {} metres of noodle", less: 'made a shorter noodle than', more: 'made a longer noodle than',
        by: d => `made a noodle ${WORDS[d]} metre${s_(d)} longer than` }),
      lists: [
        list('nmtop', 'Topping', 'topping', 'sprinkled on {}', "didn't sprinkle on {}", ['Spring onions = spring onions', 'Sesame seeds = sesame seeds', 'Chilli = chilli', 'Peanuts = peanuts', 'Coriander = coriander',
          'Egg = egg', 'Beef = beef', 'Mushrooms = mushrooms', 'Pak choi = pak choi', 'Tofu = tofu']),
        list('nmfor', 'Tangled in', 'tangle', 'tangled noodles in {}', 'didn\'t tangle noodles in {}', ['Beard = a beard', 'Door handle = a door handle', 'Apron string = an apron string', 'Ponytail = a ponytail', 'Bicycle wheel = a bicycle wheel',
          'Umbrella = an umbrella', 'Coat button = a coat button', 'Cuckoo clock = a cuckoo clock', 'Shoelace = a shoelace', 'Lampshade = a lampshade']),
        list('nmkitchen', 'Swung dough like', 'way of swinging dough', 'swung dough like {}', 'didn\'t swing dough like {}', ['Skipping rope = a skipping rope', 'Lasso = a lasso', 'Bell rope = a bell rope', 'Kite tail = a kite tail', 'Elephant\'s trunk = an elephant\'s trunk',
          'Giant necklace = a giant necklace', 'Fishing line = a fishing line', 'Propeller = a propeller', 'Monkey = a monkey', 'Conductor = a band conductor']),
      ] }));

    // ---------- On the move (41-50) ----------
    const G5 = 'On the move';

    S.push(story({ id: 'bullettrain', group: G5, title: 'The Bullet Train',
      intro: n => `${childN(n)} zoomed across Japan on a sleek bullet train, whooshing through tunnels and past snowy mountains.`,
      anchor: C('tunnels', 'Tunnels', 3, 1, 'counted', "didn't count", 'tunnels', 'tunnel'),
      lists: [
        list('btseat', 'Balanced', 'thing balanced', 'balanced {} on a table', 'didn\'t balance {} on a table', ['Coin = a coin', 'Pencil = a pencil', 'Toy robot = a toy robot', 'Playing card = a playing card', 'Marble = a marble',
          'Paper crane = a paper crane', 'Rubber = a rubber', 'Chopstick = a chopstick', 'Bottle top = a bottle top', 'Button = a button']),
        list('btsaw', 'Glimpsed', 'sight', 'glimpsed {}', "didn't glimpse {}", ['Snowy mountain = a snowy mountain', 'Rice fields = rice fields', 'Lake = a lake', 'Bay = a bay', 'Castle = a castle',
          'City = a city', 'River = a river', 'Bridge = a bridge', 'Forest = a forest', 'Tea field = a tea field']),
        list('btlunch', 'Lunch', 'lunch', 'unwrapped {}', "didn't unwrap {}", ['Bento = a bento box', 'Sandwich = a sandwich', 'Rice balls = rice balls', 'Pork bun = a pork bun', 'Sushi = sushi',
          'Fruit cup = a fruit cup', 'Crackers = crackers', 'Pastry = a pastry', 'Noodles = noodles', 'Boiled egg = a boiled egg']),
      ] }));

    S.push(story({ id: 'inlandferry', group: G5, title: 'The Inland Sea Ferry',
      intro: n => `${childN(n)} crossed the calm Inland Sea of Japan on a ferry, weaving between hundreds of small green islands.`,
      anchor: C('islands', 'Islands', 3, 1, 'spotted', "didn't spot", 'islands', 'island'),
      lists: [
        list('ifstood', 'Island like', 'island shape', 'compared islands to {}', 'didn\'t compare islands to {}', ['Turtle = a turtle', 'Big hat = a big hat', 'Sleeping dog = a sleeping dog', 'Hedgehog = a hedgehog', 'Submarine = a submarine',
          'Crown = a crown', 'Camel = a camel', 'Slipper = a slipper', 'Snail = a snail', 'Green pudding = a green pudding']),
        list('ifwaved', 'Waved at', 'thing they waved at', 'waved at {}', "didn't wave at {}", ['Fishing boat = a fishing boat', 'Yacht = a yacht', 'Lighthouse = a lighthouse', 'Seagull = a seagull', 'Swimmer = a swimmer',
          'Kayaker = a kayaker', 'Tugboat = a tugboat', 'Sailor = a sailor', 'Bridge = a bridge', 'Dolphin = a dolphin']),
        list('ifbought', 'Windy grab', 'thing the wind nearly took', 'grabbed {} in a gust', 'didn\'t grab {} in a gust', ['Ticket = a ticket', 'Paper map = a paper map', 'Cap = a cap', 'Napkin = a napkin', 'Comic = a comic',
          'Balloon = a balloon', 'Postcard = a postcard', 'Paper fan = a paper fan', 'Shopping bag = a shopping bag', 'Scarf = a scarf']),
      ] }));

    S.push(story({ id: 'islandbikeride', group: G5, title: 'The Island Bridges Bike Ride',
      intro: n => `${childN(n)} went along a famous bike route in Japan that hops from island to island over long bridges.`,
      anchor: count({ id: 'bridges', name: 'Cycled', noun: 'distance', start: 10, step: 5, fmt: v => v + ' km', who: 'cycled {} kilometres', neg: "didn't cycle {} kilometres", less: 'cycled a shorter distance than', more: 'cycled further than', by: d => `cycled ${d} kilometres further than` }),
      lists: [
        list('ibbike', 'Raced', 'thing raced', 'raced {}', 'didn\'t race {}', ['Ferry = a ferry', 'Gull = a gull', 'Postman = a postman', 'Cloud = a cloud', 'Butterfly = a butterfly',
          'Jogger = a jogger', 'Puppy = a puppy', 'Shadow = a shadow', 'Dragonfly = a dragonfly', 'Speedy grandma = a speedy grandma']),
        list('ibstop', 'Stopped for', 'stop', 'stopped for {}', "didn't stop for {}", ['Ice cream = an ice cream', 'Lemon cake = a lemon cake', 'Picnic = a picnic', 'Photo = a photo', 'Swim = a swim',
          'Rest = a rest', 'Sandwich = a sandwich', 'Juice = a juice', 'Paddle = a paddle', 'Snack = a snack']),
        list('ibwore', 'Rang bells at', 'thing they rang at', 'rang bells at {}', 'didn\'t ring bells at {}', ['Goat = a goat', 'Fisherman = a fisherman', 'Sleepy cat = a sleepy cat', 'Crab = a crab', 'Signpost = a signpost',
          'Orange tree = an orange tree', 'Lighthouse = a lighthouse', 'Scarecrow = a scarecrow', 'Pigeon = a pigeon', 'Boat builder = a boat builder']),
      ] }));

    S.push(story({ id: 'railbike', group: G5, title: 'The Rail Bike Ride',
      intro: n => `${childN(n)} pedalled little rail bikes along an old railway line in the South Korean countryside, rattling over the tracks.`,
      anchor: C('km', 'Kilometres', 2, 1, 'pedalled', "didn't pedal", 'kilometres', 'kilometre'),
      lists: [
        list('rbbike', 'Puffed like', 'puffing noise', 'puffed like {}', 'didn\'t puff like {}', ['Steam train = a steam train', 'Hamster = a hamster on a wheel', 'Bulldog = a bulldog', 'Tired donkey = a tired donkey', 'Sleepy dragon = a sleepy dragon',
          'Walrus = a walrus', 'Boiling kettle = a boiling kettle', 'Accordion = an accordion', 'Old tractor = an old tractor', 'Leaky balloon = a leaky balloon']),
        list('rbpassed', 'Passed', 'sight', 'passed {}', "didn't pass {}", ['River = a river', 'Rice field = a rice field', 'Sunflowers = a sunflower field', 'Village = a village', 'Tunnel = a tunnel',
          'Bridge = a bridge', 'Orchard = an apple orchard', 'Cow = a cow', 'Goose = a goose', 'Scarecrow = a scarecrow']),
        list('rbdrink', 'Braked for', 'thing in the way', 'braked for {}', 'didn\'t brake for {}', ['Pile of leaves = a pile of leaves', 'Sleepy cat = a sleepy cat', 'Photographer = a photographer', 'Duck family = a duck family', 'Frog = a frog',
          'Lost hat = a lost hat', 'Tortoise = a tortoise', 'Rolling pumpkin = a rolling pumpkin', 'Picnic rug = a picnic rug', 'Chatty farmer = a chatty farmer']),
      ] }));

    S.push(story({ id: 'lakeboatride', group: G5, title: 'The Lake Boat Ride',
      intro: n => `${childN(n)} took a slow boat across a lake in Hangzhou, China, gliding under arched stone bridges.`,
      anchor: C('bridges', 'Bridges', 2, 1, 'passed', "didn't pass", 'bridges', 'bridge'),
      lists: [
        list('lbboat', 'Dipped in water', 'soggy accident', 'dipped {} in water by mistake', 'didn\'t dip {} in water by mistake', ['Sleeve = a sleeve', 'Shoelace = a shoelace', 'Hat ribbon = a hat ribbon', 'Scarf = a scarf', 'Sock = a sock',
          'Map = a map', 'Camera strap = a camera strap', 'Plait = a plait', 'Elbow = an elbow', 'Teddy = a teddy\'s foot']),
        list('lbsaw', 'Pointed at', 'sight', 'pointed at {}', "didn't point at {}", ['Heron = a heron', 'Willow = a willow', 'Lotus = a lotus', 'Fish = a fish', 'Island = an island',
          'Pavilion = a pavilion', 'Tea field = a tea field', 'Hill = a hill', 'Duck = a duck', 'Kite = a kite']),
        list('lbsnack', 'Snack', 'snack', 'shared {}', "didn't share {}", ['Sweet bun = a sweet bun', 'Tea egg = a tea egg', 'Pancake = a pancake', 'Peanuts = peanuts', 'Pear = a pear',
          'Sunflower seeds = sunflower seeds', 'Rice cake = a rice cake', 'Grapes = grapes', 'Lychee = a lychee', 'Biscuit = a biscuit']),
      ] }));

    S.push(story({ id: 'fasttrains', group: G5, title: 'The Fast Trains', personName: 'Train', entity: 'train', entities: 'trains', copula: 'is', ownNames: true,
      names: ['Arrow', 'Bolt', 'Comet', 'Dart', 'Eagle', 'Falcon', 'Gust', 'Hare', 'Iris', 'Jet'],
      intro: n => `${Cap(WORDS[n])} fast trains race along the lines of East Asia, each with its own funny shape.`,
      anchor: count({ id: 'carriages', name: 'Speed', noun: 'speed', start: 200, step: 20, fmt: v => v + ' km/h', who: 'reaches {} kilometres an hour', neg: "doesn't reach {} kilometres an hour", less: 'is slower than', more: 'is faster than',
        by: d => `is ${d} kilometres an hour faster than`, subj: 'the train that reaches {} kilometres an hour' }),
      lists: [
        list('ftpaint', 'Shaped like', 'shape', 'is shaped like {}', 'isn\'t shaped like {}', ['Duck\'s bill = a duck\'s bill', 'Kingfisher beak = a kingfisher\'s beak', 'Slipper = a slipper', 'Spoon = a spoon', 'Banana = a banana',
          'Raindrop = a raindrop', 'Dolphin = a dolphin', 'Carrot = a carrot', 'Paper plane = a paper plane', 'Pointed hat = a pointed hat'], 'the train shaped like {}'),
        list('ftruns', 'Runs to', 'destination', 'runs to {}', "doesn't run to {}", ['Seaside town = a seaside town', 'Ski resort = a ski resort', 'Big city = a big city', 'Castle town = a castle town', 'Port = a port',
          'Fishing town = a fishing town', 'Airport = an airport', 'Mountain town = a mountain town', 'Garden city = a garden city', 'Market town = a market town'], 'the train that runs to {}'),
        list('ftserves', 'Serves', 'food on board', 'serves {}', "doesn't serve {}", ['Noodles = noodles', 'Bento boxes = bento boxes', 'Ice cream = ice cream', 'Sandwiches = sandwiches', 'Coffee = coffee',
          'Cakes = cakes', 'Curry = curry', 'Sushi = sushi', 'Rice balls = rice balls', 'Fruit = fruit'], 'the train that serves {}'),
      ] }));

    S.push(story({ id: 'cablecars', group: G5, title: 'The Mountain Cable Cars', personName: 'Cable car', entity: 'cable car', entities: 'cable cars', copula: 'is', ownNames: true,
      names: ['Aurora', 'Bluebird', 'Cloudhopper', 'Dragonfly', 'Ember', 'Feather', 'Glider', 'Hummingbird', 'Ivy', 'Juniper'],
      intro: n => `${Cap(WORDS[n])} cable cars glide up the mountains of East Asia, swinging past tall steel pylons on the way.`,
      anchor: count({ id: 'pylons', name: 'Rises', noun: 'height climbed', start: 300, step: 100, fmt: v => v + ' m', who: 'rises {} metres', neg: "doesn't rise {} metres",
        less: 'has a shorter trip up than', more: 'has a longer trip up than', by: d => `rises ${d} metres more than`, subj: 'the cable car that rises {} metres' }),
      lists: [
        list('cccabins', 'Plays', 'sound on board', 'plays {} to passengers', 'doesn\'t play {} to passengers', ['Birdsong', 'Folk tunes', 'Weather reports', 'Yodelling', 'Spooky stories',
          'Opera', 'Silly jokes', 'Drum music', 'Quiz questions', 'Train noises'], 'the cable car that plays {} to passengers'),
        list('ccclimbs', 'Climbs to', 'top station', 'climbs to {}', "doesn't climb to {}", ['Lake = a lake', 'Peak = a peak', 'Cafe = a cafe', 'Forest = a forest', 'Ski slope = a ski slope',
          'Viewpoint = a viewpoint', 'Garden = a garden', 'Waterfall = a waterfall', 'Meadow = a meadow', 'Monkey park = a monkey park'], 'the cable car that climbs to {}'),
        list('ccfloats', 'Floats over', 'what it floats over', 'floats over {}', "doesn't float over {}", ['Rice fields = rice fields', 'River = a river', 'Gorge = a gorge', 'Pine trees = pine trees', 'Town = a town',
          'Valley = a valley', 'Village = a village', 'Road = a road', 'Snow fields = snow fields', 'Farm = a farm'], 'the cable car that floats over {}'),
      ] }));

    S.push(story({ id: 'traincleaners', group: G5, title: 'The Train Cleaners', personName: 'Cleaner', entity: 'cleaner', entities: 'cleaners',
      intro: n => `${Cap(WORDS[n])} cleaners worked at a big station in Tokyo, Japan, making each bullet train sparkle in just a few minutes.`,
      anchor: C('carriages', 'Carriages', 3, 1, 'cleaned', "didn't clean", 'carriages', 'carriage'),
      lists: [
        list('tctool', 'Tool', 'tool', 'used {}', "didn't use {}", ['Mop = a mop', 'Duster = a duster', 'Broom = a broom', 'Cloth = a cloth', 'Vacuum = a vacuum',
          'Sponge = a sponge', 'Dustpan = a dustpan', 'Spray bottle = a spray bottle', 'Squeegee = a squeegee', 'Brush = a brush']),
        list('tcuniform', 'Finished with', 'finishing move', 'finished with {}', 'didn\'t finish with {}', ['Bow = a bow', 'Salute = a salute', 'Spin = a spin', 'Thumbs-up = a thumbs-up', 'Loud cheer = a loud cheer',
          'Star jump = a star jump', 'Wink = a wink', 'High five = a high five', 'Little dance = a little dance', 'Whistle = a whistle']),
        list('tcfound', 'Found', 'thing left behind', 'found {}', "didn't find {}", ['Glove = a glove', 'Book = a book', 'Teddy = a teddy', 'Umbrella = an umbrella', 'Scarf = a scarf',
          'Hat = a hat', 'Toy car = a toy car', 'Phone = a phone', 'Water bottle = a water bottle', 'Map = a map']),
      ] }));

    S.push(story({ id: 'deliveryriders', group: G5, title: 'The Delivery Riders', personName: 'Rider', entity: 'rider', entities: 'riders',
      intro: n => `${Cap(WORDS[n])} delivery riders zipped round the busy streets of Seoul, South Korea, bringing food and treats to doors all over the city.`,
      anchor: C('trips', 'Trips', 10, 5, 'made', "didn't make", 'trips', 'trip'),
      lists: [
        list('drrode', 'Rode', 'thing they rode', 'rode {}', "didn't ride {}", ['Scooter = a scooter', 'Bike = a bike', 'Motorbike = a motorbike', 'Cargo bike = a cargo bike', 'Tricycle = a tricycle',
          'Moped = a moped', 'Tandem = a tandem', 'Electric bike = an electric bike', 'Unicycle = a unicycle']),
        list('drdrop', 'Dropped off', 'delivery', 'dropped off {}', "didn't drop off {}", ['Noodles = noodles', 'Fried chicken = fried chicken', 'Pizza = pizza', 'Flowers = flowers', 'Cake = a cake',
          'Groceries = groceries', 'Birthday gift = a birthday gift', 'Lunch box = a lunch box', 'Ice cream = ice cream', 'Coffee = coffee']),
        list('drhelmet', 'Waited for', 'hold-up', 'waited for {}', 'didn\'t wait for {}', ['Wedding parade = a wedding parade', 'Lost dog = a lost dog', 'Slow lift = a slow lift', 'Marching band = a marching band', 'Duck family = a duck family',
          'Red light = a red light', 'Film crew = a film crew', 'Stubborn cat = a stubborn cat', 'Chatty granny = a chatty granny', 'Window cleaner = a window cleaner']),
      ] }));

    S.push(story({ id: 'stationlunches', group: G5, title: 'The Station Lunch Sellers', personName: 'Seller', entity: 'seller', entities: 'sellers',
      intro: n => `${Cap(WORDS[n])} sellers sold boxed lunches at a busy railway station in Japan, for passengers to eat on the train.`,
      anchor: C('lunches', 'Lunches', 20, 10, 'sold', "didn't sell", 'lunches', 'lunch'),
      lists: [
        list('slpacked', 'Packed', 'lunch', 'packed {}', "didn't pack {}", ['Rice and fish = rice and fish', 'Rice and chicken = rice and chicken', 'Crab rice = crab rice', 'Beef rice = beef rice', 'Noodles = noodles',
          'Sushi = sushi', 'Rice balls = rice balls', 'Dumplings = dumplings', 'Sandwiches = sandwiches', 'Curry = curry']),
        list('slbox', 'Wrapped in', 'wrapping', 'wrapped lunches in {}', 'didn\'t wrap lunches in {}', ['Old maps', 'Comic pages', 'Timetables = train timetables', 'Tartan cloth', 'Bamboo leaves',
          'Spotty hankies', 'Sheet music', 'Gold paper', 'Puzzle pages', 'Old wallpaper']),
        list('slstood', 'Free extra', 'free extra', 'gave away {} with each lunch', 'didn\'t give away {} with each lunch', ['Paper crane = a paper crane', 'Riddle = a riddle', 'Pickle = a pickle', 'Weather tip = a weather tip', 'Joke = a joke',
          'Toy whistle = a toy whistle', 'Sticker = a sticker', 'Wink = a wink', 'Lucky bean = a lucky bean', 'Tiny flag = a tiny flag']),
      ] }));

    return S;
  }
  // Case-number codes for these stories. FIXED FOREVER once published, like the ones in themes.js and packs 2 to 11: never change or reuse one.
  const CODES = { sushiclass: 'AA', deerpark: 'AD', ramenshop: 'AI', origamiclass: 'AJ', bentolunch: 'AU', japanesegardens: 'AW', fishingharbours: 'AZ', sweetmakers: 'DA', umbrellamakers: 'DB', oysterfarmers: 'DD',
    snowmonkeys: 'DG', blossompicnic: 'DN', snowshoewalk: 'DX', fujilake: 'DY', wasabifarm: 'EB', skivillages: 'ED', fireflystreams: 'EE', snowploughs: 'EG', strawberrygrowers: 'EH', liftoperators: 'EI',
    kimbapclass: 'EJ', tangerinefarm: 'EM', nightmarket: 'EN', greenteahills: 'ES', wetlandwalk: 'EU', islandbeaches: 'EV', mountaintrails: 'EX', pancakesellers: 'EZ', potters: 'HI', tofumakers: 'HX',
    pandacentre: 'IA', bambooraft: 'II', dumplingclass: 'IJ', kiteworkshop: 'IL', silkfarm: 'IM', limestonepeaks: 'IQ', mistylakes: 'IU', pandakeepers: 'IV', porcelainpainters: 'IW', noodlemakers: 'IX',
    bullettrain: 'IY', inlandferry: 'JG', islandbikeride: 'JH', railbike: 'JI', lakeboatride: 'JJ', fasttrains: 'JL', cablecars: 'JN', traincleaners: 'JO', deliveryriders: 'JQ', stationlunches: 'JV' };
  const api = { build, CODES };
  if (typeof module !== 'undefined' && module.exports) module.exports = api; else { root.LPPack12 = api; if (root.LPThemes && root.LPThemes.addPack) root.LPThemes.addPack(build(root.LPThemes.NAMES), CODES); }
}
LPPack12Factory(typeof self !== 'undefined' ? self : this);
