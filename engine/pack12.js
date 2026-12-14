/* Children's pack 12 (begun 14 Dec 2026): East Asia - Japan: towns and coast, Japan: mountains and snow, South Korea, China,
 * on the move.
 * Same shape as engine/pack11.js. NOT YET LOADED BY THE SITE. Outlines (signed off): project doc claude/children-pack-12-outlines.md.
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
        list('suapron', 'Apron', 'apron', 'tied on {} apron', "didn't tie on {} apron", ['Red = a red', 'Blue = a blue', 'Green = a green', 'Yellow = a yellow', 'Pink = a pink',
          'Striped = a striped', 'Spotty = a spotty', 'Checked = a checked', 'White = a white', 'Purple = a purple']),
      ] }));

    S.push(story({ id: 'deerpark', group: G1, title: 'The Deer Park',
      intro: n => `${childN(n)} visited a big green park in Nara, Japan, where friendly deer wander about and bow their heads for crackers.`,
      anchor: C('deer', 'Deer', 2, 1, 'fed', "didn't feed", 'deer', 'deer'),
      lists: [
        list('dpsaw', 'Also saw', 'other animal', 'spotted {}', "didn't spot {}", ['Fawn = a fawn', 'Heron = a heron', 'Turtle = a turtle', 'Crow = a crow', 'Squirrel = a squirrel',
          'Carp = a carp', 'Duck = a duck', 'Butterfly = a butterfly', 'Woodpecker = a woodpecker', 'Frog = a frog']),
        list('dpbag', 'Bag', 'bag', 'carried {}', "didn't carry {}", ['Rucksack = a rucksack', 'Tote bag = a tote bag', 'Satchel = a satchel', 'Basket = a basket', 'Bum bag = a bum bag',
          'Paper bag = a paper bag', 'Lunch box = a lunch box', 'Shoulder bag = a shoulder bag', 'Drawstring bag = a drawstring bag', 'Handbag = a handbag']),
        list('dpsnack', 'Snack', 'snack', 'munched {}', "didn't munch {}", ['Rice ball = a rice ball', 'Sweet potato = a sweet potato', 'Melon bun = a melon bun', 'Pancake = a pancake', 'Apple = an apple',
          'Mochi = a mochi', 'Pear = a pear', 'Banana = a banana', 'Mandarin = a mandarin', 'Cookie = a cookie']),
      ] }));

    S.push(story({ id: 'ramenshop', group: G1, title: 'The Ramen Shop',
      intro: n => `${childN(n)} squeezed into a little noodle shop in Osaka, Japan, for big steaming bowls of ramen.`,
      anchor: C('bowls', 'Bowls', 2, 1, 'slurped', "didn't slurp", 'bowls', 'bowl'),
      lists: [
        list('rstop', 'Topping', 'topping', 'added {}', "didn't add {}", ['Egg = an egg', 'Sweetcorn = sweetcorn', 'Seaweed = seaweed', 'Spring onion = spring onion', 'Bamboo shoots = bamboo shoots',
          'Mushrooms = mushrooms', 'Tofu = tofu', 'Beansprouts = beansprouts', 'Pork = pork', 'Chicken = chicken']),
        list('rsdrink', 'Drink', 'drink', 'sipped {}', "didn't sip {}", ['Green tea = green tea', 'Water = water', 'Apple juice = apple juice', 'Melon soda = melon soda', 'Barley tea = barley tea',
          'Milk = milk', 'Lemonade = lemonade', 'Peach juice = peach juice', 'Grape juice = grape juice', 'Iced tea = iced tea']),
        list('rsseat', 'Sat', 'seat', 'sat {}', "didn't sit {}", ['Counter = at the counter', 'Window = by the window', 'Booth = in a booth', 'Stool = on a stool', 'Table = at a table',
          'Door = by the door', 'Corner = in a corner', 'Kitchen = by the kitchen', 'Upstairs = upstairs', 'Back = at the back'], 'the child who sat {}'),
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
      intro: n => `${Cap(WORDS[n])} little fishing harbours sit along the rocky coast of Japan, where boats come home each morning with their catch.`,
      anchor: H('piers', 'Piers', 2, 'piers', 'pier', 'the harbour with {} piers'),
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
        list('ofboat', 'Boat', 'boat', 'steered {} boat', "didn't steer {} boat", ['Red = a red', 'Blue = a blue', 'Green = a green', 'Yellow = a yellow', 'White = a white',
          'Little = a little', 'Flat = a flat', 'Old = an old', 'New = a new', 'Wooden = a wooden'], 'the farmer who steered {} boat'),
        list('ofwore', 'Wore', 'thing they wore', 'pulled on {}', "didn't pull on {}", ['Wellies = wellies', 'Waders = waders', 'Gloves = gloves', 'Waterproof = a waterproof', 'Cap = a cap',
          'Apron = an apron', 'Woolly hat = a woolly hat', 'Overalls = overalls', 'Fleece = a fleece', 'Headband = a headband']),
        list('ofsent', 'Sent to', 'customer', 'sent oysters to {}', "didn't send oysters to {}", ['Restaurant = a restaurant', 'Market = a market', 'Hotel = a hotel', 'Cafe = a cafe', 'Shop = a shop',
          'Chef = a chef', 'Fishmonger = a fishmonger', 'Supermarket = a supermarket', 'Food hall = a food hall', 'Neighbour = a neighbour']),
      ] }));

    // ---------- Japan: mountains and snow (11-20) ----------
    const G2 = 'Japan: mountains and snow';

    S.push(story({ id: 'snowmonkeys', group: G2, title: 'The Snow Monkey Park',
      intro: n => `${childN(n)} walked through the snowy woods of Nagano, Japan, to watch monkeys warming up in a steamy hot pool.`,
      anchor: C('monkeys', 'Monkeys', 3, 1, 'counted', "didn't count", 'monkeys', 'monkey'),
      lists: [
        list('smdoing', 'Monkey was', 'what a monkey was doing', 'saw a monkey {}', "didn't see a monkey {}", ['Bathing = bathing', 'Grooming = grooming', 'Napping = napping', 'Eating = eating', 'Playing = playing',
          'Cuddling = cuddling', 'Yawning = yawning', 'Splashing = splashing', 'Climbing = climbing', 'Sitting = sitting on a rock']),
        list('smwore', 'Wore', 'thing they wore', 'wore {}', "didn't wear {}", ['Woolly hat = a woolly hat', 'Mittens = mittens', 'Snow boots = snow boots', 'Scarf = a scarf', 'Earmuffs = earmuffs',
          'Ski jacket = a ski jacket', 'Bobble hat = a bobble hat', 'Snowsuit = a snowsuit', 'Fleece = a fleece', 'Neck warmer = a neck warmer']),
        list('smdrank', 'Warmed up with', 'warm drink', 'warmed up with {}', "didn't warm up with {}", ['Hot chocolate = hot chocolate', 'Soup = soup', 'Hot milk = hot milk', 'Hot lemon = hot lemon', 'Ginger tea = ginger tea',
          'Apple juice = hot apple juice', 'Corn soup = corn soup', 'Cocoa = cocoa', 'Barley tea = barley tea', 'Honey drink = a honey drink']),
      ] }));

    S.push(story({ id: 'blossompicnic', group: G2, title: 'The Cherry Blossom Picnic',
      intro: n => `${childN(n)} had a picnic under the cherry trees in Japan one spring day, while pink petals drifted down like snow.`,
      anchor: C('petals', 'Petals', 3, 1, 'caught', "didn't catch", 'petals', 'petal'),
      lists: [
        list('cbrug', 'Blanket', 'picnic blanket', 'spread out {} blanket', "didn't spread out {} blanket", ['Pink = a pink', 'Blue = a blue', 'Checked = a checked', 'Striped = a striped', 'Spotty = a spotty',
          'Yellow = a yellow', 'Green = a green', 'Tartan = a tartan', 'Red = a red', 'Purple = a purple']),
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
        list('ssshoes', 'Snowshoes', 'snowshoes', 'strapped on {} snowshoes', "didn't strap on {} snowshoes", ['Red = red', 'Blue = blue', 'Green = green', 'Orange = orange', 'Black = black',
          'Yellow = yellow', 'Purple = purple', 'Silver = silver', 'Pink = pink', 'White = white']),
        list('sssnack', 'Snack', 'snack', 'nibbled {}', "didn't nibble {}", ['Rice cracker = a rice cracker', 'Corn cob = a corn cob', 'Cheese stick = a cheese stick', 'Melon bun = a melon bun', 'Chocolate = a chocolate bar',
          'Apple = an apple', 'Cookie = a cookie', 'Banana = a banana', 'Pretzel = a pretzel', 'Toffee = a toffee']),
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
      intro: n => `${childN(n)} visited a wasabi farm in the mountains of Japan, where the green plants grow in cold, clear streams.`,
      anchor: C('roots', 'Roots', 2, 1, 'pulled', "didn't pull", 'roots', 'root'),
      lists: [
        list('wftried', 'Tried wasabi on', 'food', 'tried wasabi on {}', "didn't try wasabi on {}", ['Noodles = noodles', 'Rice = rice', 'Cracker = a cracker', 'Ice cream = ice cream', 'Sandwich = a sandwich',
          'Sushi = sushi', 'Tofu = tofu', 'Crisps = crisps', 'Burger = a burger', 'Cheese = cheese']),
        list('wfpast', 'Walked past', 'sight', 'walked past {}', "didn't walk past {}", ['Water wheel = a water wheel', 'Willow = a willow tree', 'Duck = a duck', 'Bridge = a bridge', 'Kingfisher = a kingfisher',
          'Dragonfly = a dragonfly', 'Heron = a heron', 'Shed = a shed', 'Mill pond = a mill pond', 'Scarecrow = a scarecrow']),
        list('wfwore', 'Wore', 'thing they wore', 'wore {}', "didn't wear {}", ['Sun hat = a sun hat', 'Cap = a cap', 'Wellies = wellies', 'Raincoat = a raincoat', 'Sandals = sandals',
          'Trainers = trainers', 'Visor = a visor', 'Bandana = a bandana', 'Sunglasses = sunglasses', 'T-shirt = a T-shirt']),
      ] }));

    S.push(story({ id: 'skivillages', group: G2, title: 'The Ski Villages', personName: 'Village', entity: 'village', entities: 'villages', copula: 'is', ownNames: true,
      names: ['Alder Rise', 'Blizzard Hill', 'Cloudtop', 'Drift Village', 'Eagle Ridge', 'Frost Hollow', 'Glacier View', 'Hailstone', 'Icicle Fold', 'Juniper Rise'],
      intro: n => `${Cap(WORDS[n])} ski villages sit high in the snowy mountains of Japan, each with its own lifts up the slopes.`,
      anchor: H('lifts', 'Lifts', 2, 'lifts', 'lift', 'the village with {} lifts'),
      lists: [
        list('svfamous', 'Famous for', 'what it is famous for', 'is famous for {}', "isn't famous for {}", ['Deep snow = deep snow', 'Hot soup = hot soup', 'Ice sculptures = ice sculptures', 'Toboggan run = a toboggan run', 'Starry skies = starry skies',
          'Sledging = sledging', 'Ski jump = a ski jump', 'Night slope = a night slope', 'Cable car = a cable car', 'Snow lanterns = snow lanterns'], 'the village famous for {}'),
        list('svrents', 'Rents out', 'thing it rents out', 'rents out {}', "doesn't rent out {}", ['Skis = skis', 'Sledges = sledges', 'Snowboards = snowboards', 'Snowshoes = snowshoes', 'Skates = skates',
          'Helmets = helmets', 'Goggles = goggles', 'Fat bikes = fat bikes', 'Snow scooters = snow scooters', 'Walking poles = walking poles'], 'the village that rents out {}'),
        list('svlooks', 'Looks out on', 'view', 'looks out on {}', "doesn't look out on {}", ['Valley = a valley', 'Forest = a forest', 'Lake = a lake', 'River = a river', 'Volcano = a volcano',
          'Gorge = a gorge', 'Rice fields = rice fields', 'Orchard = an orchard', 'Town = a town', 'Bay = a bay'], 'the village looking out on {}'),
      ] }));

    S.push(story({ id: 'fireflystreams', group: G2, title: 'The Firefly Streams', personName: 'Stream', entity: 'stream', entities: 'streams', copula: 'is', ownNames: true,
      names: ['Amber Brook', 'Brightwater', 'Chime Stream', 'Dusk Brook', 'Echo Run', 'Flicker Brook', 'Glow Stream', 'Hush Brook', 'Ivy Run', 'Jewel Brook'],
      intro: n => `${Cap(WORDS[n])} little streams wind through the green hills of Japan, and on warm summer nights fireflies twinkle above them.`,
      anchor: H('pools', 'Pools', 2, 'pools', 'pool', 'the stream with {} pools'),
      lists: [
        list('fsruns', 'Runs past', 'what it runs past', 'runs past {}', "doesn't run past {}", ['Rice fields = rice fields', 'Village = a village', 'Bamboo grove = a bamboo grove', 'Tea field = a tea field', 'Orchard = an orchard',
          'Farm = a farm', 'School = a school', 'Forest = a forest', 'Meadow = a meadow', 'Mill = a mill'], 'the stream that runs past {}'),
        list('fshome', 'Home to', 'creature', 'is home to {}', "isn't home to {}", ['Frogs = frogs', 'Crabs = crabs', 'Dragonflies = dragonflies', 'Herons = herons', 'Ducks = ducks',
          'Trout = trout', 'Newts = newts', 'Kingfishers = kingfishers', 'Salamanders = salamanders', 'Water beetles = water beetles'], 'the stream that is home to {}'),
        list('fslooks', 'Water', 'how the water looks', 'looks {}', "doesn't look {}", ['Clear = clear', 'Green = green', 'Blue = blue', 'Silver = silver', 'Bubbly = bubbly',
          'Sparkly = sparkly', 'Still = still', 'Shallow = shallow', 'Cool = cool', 'Brown = brown'], 'the stream that looks {}'),
      ] }));

    S.push(story({ id: 'snowploughs', group: G2, title: 'The Snow Plough Drivers', personName: 'Driver', entity: 'driver', entities: 'drivers',
      intro: n => `${Cap(WORDS[n])} snow plough drivers worked through a snowy night in Hokkaido, Japan, pushing the deep snow off the roads.`,
      anchor: C('roads', 'Roads', 3, 1, 'cleared', "didn't clear", 'roads', 'road'),
      lists: [
        list('spplough', 'Plough', 'plough', 'drove {} plough', "didn't drive {} plough", ['Yellow = a yellow', 'Orange = an orange', 'Red = a red', 'Blue = a blue', 'Green = a green',
          'Big = a big', 'Little = a little', 'New = a new', 'Old = an old', 'Striped = a striped'], 'the driver who drove {} plough'),
        list('spopened', 'Opened a road to', 'place', 'opened a road to {}', "didn't open a road to {}", ['School = a school', 'Farm = a farm', 'Station = a station', 'Hospital = a hospital', 'Ski lift = a ski lift',
          'Village = a village', 'Shop = a shop', 'Bus stop = a bus stop', 'Bakery = a bakery', 'Post office = a post office']),
        list('splunch', 'Lunch', 'lunch', 'ate {}', "didn't eat {}", ['Ramen = ramen', 'Rice balls = rice balls', 'Curry = curry', 'Sandwich = a sandwich', 'Dumplings = dumplings',
          'Fried rice = fried rice', 'Bento = a bento box', 'Udon = udon noodles', 'Omelette = an omelette', 'Toast = toast']),
      ] }));

    S.push(story({ id: 'strawberrygrowers', group: G2, title: 'The Strawberry Growers', personName: 'Grower', entity: 'grower', entities: 'growers',
      intro: n => `${Cap(WORDS[n])} strawberry growers worked in warm greenhouses in the Japanese countryside, picking sweet berries in the middle of winter.`,
      anchor: C('punnets', 'Punnets', 20, 10, 'picked', "didn't pick", 'punnets', 'punnet'),
      lists: [
        list('sgberry', 'Strawberries', 'kind of strawberry', 'grew {} strawberries', "didn't grow {} strawberries", ['Big = big', 'Little = little', 'White = white', 'Pink = pink', 'Sweet = sweet',
          'Juicy = juicy', 'Round = round', 'Pointy = pointy', 'Shiny = shiny', 'Early = early']),
        list('sghouse', 'Greenhouse', 'greenhouse', 'worked in {} greenhouse', "didn't work in {} greenhouse", ['Long = a long', 'Tall = a tall', 'Glass = a glass', 'Plastic = a plastic', 'Warm = a warm',
          'Sunny = a sunny', 'New = a new', 'Old = an old', 'Curved = a curved', 'Misty = a misty'], 'the grower who worked in {} greenhouse'),
        list('sgsent', 'Sent to', 'customer', 'sent a box to {}', "didn't send a box to {}", ['Cake shop = a cake shop', 'Market = a market', 'Cafe = a cafe', 'Hotel = a hotel', 'School = a school',
          'Jam maker = a jam maker', 'Smoothie bar = a smoothie bar', 'Bakery = a bakery', 'Sweet shop = a sweet shop', 'Restaurant = a restaurant']),
      ] }));

    S.push(story({ id: 'liftoperators', group: G2, title: 'The Ski Lift Operators', personName: 'Operator', entity: 'operator', entities: 'operators',
      intro: n => `${Cap(WORDS[n])} lift operators worked at a ski resort in the Japanese mountains, helping skiers on and off the lifts all day.`,
      anchor: C('skiers', 'Skiers', 50, 10, 'carried', "didn't carry", 'skiers', 'skier'),
      lists: [
        list('loran', 'Lift', 'lift', 'ran {}', "didn't run {}", ['Chairlift = a chairlift', 'Gondola = a gondola', 'Drag lift = a drag lift', 'Cable car = a cable car', 'Button lift = a button lift',
          'Magic carpet = a magic carpet', 'T-bar = a T-bar', 'Rope tow = a rope tow', 'Funicular = a funicular', 'Cabin lift = a cabin lift']),
        list('lohut', 'Hut', 'hut', 'worked in {} hut', "didn't work in {} hut", ['Red = a red', 'Blue = a blue', 'Green = a green', 'Yellow = a yellow', 'Wooden = a wooden',
          'Stone = a stone', 'Tiny = a tiny', 'Cosy = a cosy', 'Glass = a glass', 'White = a white'], 'the operator who worked in {} hut'),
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
        list('kbapron', 'Apron', 'apron', 'put on {} apron', "didn't put on {} apron", ['Red = a red', 'Blue = a blue', 'Green = a green', 'Yellow = a yellow', 'Pink = a pink',
          'Striped = a striped', 'Spotty = a spotty', 'Checked = a checked', 'White = a white', 'Orange = an orange']),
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
        list('tfwore', 'Wore', 'thing they wore', 'wore {}', "didn't wear {}", ['Sun hat = a sun hat', 'Straw hat = a straw hat', 'Gloves = gloves', 'Wellies = wellies', 'Apron = an apron',
          'Cap = a cap', 'Bandana = a bandana', 'Sunglasses = sunglasses', 'Raincoat = a raincoat', 'Dungarees = dungarees']),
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
      intro: n => `${childN(n)} walked among the rows of tea bushes on the rolling green hills of Boseong, South Korea.`,
      anchor: C('rows', 'Rows', 3, 1, 'counted', "didn't count", 'rows', 'row'),
      lists: [
        list('gttried', 'Tried', 'treat', 'tried {}', "didn't try {}", ['Ice cream = green tea ice cream', 'Cookie = a green tea cookie', 'Latte = a tea latte', 'Noodles = green tea noodles', 'Rice cake = a rice cake',
          'Pancake = a pancake', 'Chocolate = tea chocolate', 'Bread = green tea bread', 'Jelly = tea jelly', 'Boiled sweets = boiled sweets']),
        list('gtsaw', 'Spotted', 'sight', 'spotted {}', "didn't spot {}", ['Misty hill = a misty hill', 'Pond = a pond', 'Butterfly = a butterfly', 'Dragonfly = a dragonfly', 'Heron = a heron',
          'Bridge = a bridge', 'Tea picker = a tea picker', 'Little shop = a little shop', 'Wooden deck = a wooden deck', 'Cedar tree = a cedar tree']),
        list('gtcarried', 'Carried', 'thing they carried', 'carried {}', "didn't carry {}", ['Water bottle = a water bottle', 'Camera = a camera', 'Sketchbook = a sketchbook', 'Kite = a kite', 'Picnic = a picnic',
          'Binoculars = binoculars', 'Map = a map', 'Umbrella = an umbrella', 'Notebook = a notebook', 'Ball = a ball']),
      ] }));

    S.push(story({ id: 'wetlandwalk', group: G3, title: 'The Wetland Boardwalk',
      intro: n => `${childN(n)} followed a wooden boardwalk through tall swaying reeds at a wetland park in Suncheon, South Korea.`,
      anchor: C('cranes', 'Cranes', 2, 1, 'spotted', "didn't spot", 'cranes', 'crane'),
      lists: [
        list('wwsaw', 'Also saw', 'other creature', 'watched {}', "didn't watch {}", ['Mudskipper = a mudskipper', 'Crab = a crab', 'Heron = a heron', 'Duck = a duck', 'Goose = a goose',
          'Egret = an egret', 'Spoonbill = a spoonbill', 'Snail = a snail', 'Dragonfly = a dragonfly', 'Frog = a frog']),
        list('wwbrought', 'Brought', 'thing they brought', 'brought {}', "didn't bring {}", ['Binoculars = binoculars', 'Camera = a camera', 'Sketchbook = a sketchbook', 'Notebook = a notebook', 'Flask = a flask',
          'Scarf = a scarf', 'Bird book = a bird book', 'Map = a map', 'Snack box = a snack box', 'Telescope = a telescope']),
        list('wwrest', 'Rested', 'resting spot', 'rested {}', "didn't rest {}", ['Bench = on a bench', 'Hide = in a hide', 'Pond = by a pond', 'Step = on a step', 'Tree = under a tree',
          'Rock = on a rock', 'Tower = in a tower', 'Gate = by a gate', 'Wall = on a wall', 'Hilltop = on a hilltop'], 'the child who rested {}'),
      ] }));

    S.push(story({ id: 'islandbeaches', group: G3, title: 'The Island Beaches', personName: 'Beach', entity: 'beach', entities: 'beaches', copula: 'is', ownNames: true,
      names: ['Amberstone Beach', 'Bluewave Beach', 'Calm Bay', 'Dolphin Beach', 'Evening Beach', 'Firefly Beach', 'Gull Beach', 'Horizon Beach', 'Iris Beach', 'Jade Beach'],
      intro: n => `${Cap(WORDS[n])} beaches lie around the coast of Jeju Island, South Korea, each with its own little lifeguard huts.`,
      anchor: H('huts', 'Huts', 2, 'huts', 'hut', 'the beach with {} huts'),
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
      anchor: count({ id: 'bridges', name: 'Bridges', noun: 'number of bridges', start: 2, step: 1, fmt: v => v + ' bridges', who: 'crosses {} bridges', neg: "doesn't cross {} bridges",
        less: 'crosses fewer bridges than', more: 'crosses more bridges than', by: d => `crosses ${WORDS[d]} more bridge${s_(d)} than`, subj: 'the trail that crosses {} bridges' }),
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
        list('psstall', 'Stall', 'stall', 'ran {} stall', "didn't run {} stall", ['Red = a red', 'Blue = a blue', 'Yellow = a yellow', 'Green = a green', 'Tiny = a tiny',
          'Busy = a busy', 'Striped = a striped', 'Corner = a corner', 'Pink = a pink', 'Orange = an orange'], 'the seller who ran {} stall'),
        list('pswore', 'Wore', 'thing they wore', 'wore {}', "didn't wear {}", ['Apron = an apron', 'Cap = a cap', 'Headband = a headband', 'Gloves = gloves', 'Padded coat = a padded coat',
          'Woolly hat = a woolly hat', 'Earmuffs = earmuffs', 'Scarf = a scarf', 'Fleece = a fleece', 'Visor = a visor']),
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
        list('tmbeans', 'Beans', 'beans', 'soaked {} beans', "didn't soak {} beans", ['Yellow = yellow', 'Black = black', 'Green = green', 'White = white', 'Brown = brown',
          'Big = big', 'Small = small', 'Local = local', 'Fresh = fresh', 'Speckled = speckled']),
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
        list('pctook', 'Took home', 'souvenir', 'took home {}', "didn't take home {}", ['Keyring = a keyring', 'Postcard = a postcard', 'Badge = a badge', 'Fan = a fan', 'Cap = a cap',
          'Mug = a mug', 'Pencil = a pencil', 'Bookmark = a bookmark', 'T-shirt = a T-shirt', 'Magnet = a magnet']),
      ] }));

    S.push(story({ id: 'bambooraft', group: G4, title: 'The Bamboo Raft Ride',
      intro: n => `${childN(n)} drifted down a gentle river near Yangshuo, China, on bamboo rafts, past tall green hills shaped like upturned bowls.`,
      anchor: C('hills', 'Hills', 3, 1, 'counted', "didn't count", 'hills', 'hill'),
      lists: [
        list('brsaw', 'Spotted', 'sight', 'spotted {}', "didn't spot {}", ['Water buffalo = a water buffalo', 'Duck = a duck', 'Heron = a heron', 'Fisher = a fisher', 'Waterfall = a waterfall',
          'Cave = a cave', 'Farmer = a farmer', 'Goat = a goat', 'Kingfisher = a kingfisher', 'Rainbow = a rainbow']),
        list('brraft', 'Raft', 'raft', 'rode {} raft', "didn't ride {} raft", ['Long = a long', 'Short = a short', 'Wide = a wide', 'Narrow = a narrow', 'Creaky = a creaky',
          'New = a new', 'Old = an old', 'Shady = a shady', 'Flat = a flat', 'Speedy = a speedy'], 'the child who rode {} raft'),
        list('brsnack', 'Snack', 'snack', 'nibbled {}', "didn't nibble {}", ['Peach = a peach', 'Lychee = a lychee', 'Mandarin = a mandarin', 'Sesame ball = a sesame ball', 'Bun = a bun',
          'Pancake = a pancake', 'Pear = a pear', 'Apple = an apple', 'Plum = a plum', 'Sweet potato = a sweet potato']),
      ] }));

    S.push(story({ id: 'dumplingclass', group: G4, title: 'The Dumpling Class',
      intro: n => `${childN(n)} went to a cookery class in Shanghai, China, learning to fill and fold little dumplings.`,
      anchor: C('dumplings', 'Dumplings', 3, 1, 'pinched', "didn't pinch", 'dumplings', 'dumpling'),
      lists: [
        list('dcfill', 'Filling', 'filling', 'chose {} filling', "didn't choose {} filling", ['Pork = a pork', 'Cabbage = a cabbage', 'Mushroom = a mushroom', 'Prawn = a prawn', 'Chicken = a chicken',
          'Egg = an egg', 'Carrot = a carrot', 'Leek = a leek', 'Sweetcorn = a sweetcorn', 'Spinach = a spinach'], 'the child who chose {} filling'),
        list('dcdip', 'Dip', 'dip', 'dunked one in {}', "didn't dunk one in {}", ['Soy sauce = soy sauce', 'Vinegar = vinegar', 'Chilli oil = chilli oil', 'Sesame sauce = sesame sauce', 'Sweet chilli = sweet chilli sauce',
          'Garlic sauce = garlic sauce', 'Ginger sauce = ginger sauce', 'Peanut sauce = peanut sauce', 'Plum sauce = plum sauce', 'Honey = honey']),
        list('dcapron', 'Apron', 'apron', 'wore {} apron', "didn't wear {} apron", ['Red = a red', 'Blue = a blue', 'Green = a green', 'Yellow = a yellow', 'Pink = a pink',
          'Striped = a striped', 'Spotty = a spotty', 'Checked = a checked', 'White = a white', 'Purple = a purple']),
      ] }));

    S.push(story({ id: 'kiteworkshop', group: G4, title: 'The Kite Workshop',
      intro: n => `${childN(n)} spent a windy day at a kite workshop in Weifang, China, making paper kites and then flying them.`,
      anchor: C('kites', 'Kites', 2, 1, 'flew', "didn't fly", 'kites', 'kite'),
      lists: [
        list('kwshape', 'Kite shape', 'kite shape', 'made a kite shaped like {}', "didn't make a kite shaped like {}", ['Swallow = a swallow', 'Butterfly = a butterfly', 'Fish = a fish', 'Dragon = a dragon', 'Eagle = an eagle',
          'Bee = a bee', 'Frog = a frog', 'Star = a star', 'Diamond = a diamond', 'Owl = an owl']),
        list('kwtail', 'Tail', 'tail', 'added {} tail', "didn't add {} tail", ['Red = a red', 'Blue = a blue', 'Yellow = a yellow', 'Green = a green', 'Purple = a purple',
          'Pink = a pink', 'Striped = a striped', 'Spotty = a spotty', 'Orange = an orange', 'Rainbow = a rainbow'], 'the child who added {} tail'),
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
      intro: n => `${Cap(WORDS[n])} steep limestone peaks rise from the green countryside of southern China, each one riddled with caves.`,
      anchor: H('caves', 'Caves', 2, 'caves', 'cave', 'the peak with {} caves'),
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
      intro: n => `${Cap(WORDS[n])} calm lakes lie among the hills of eastern China, often wrapped in soft morning mist, each dotted with little islands.`,
      anchor: H('islands', 'Islands', 2, 'islands', 'island', 'the lake with {} islands'),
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
      anchor: C('bundles', 'Bundles', 3, 1, 'cut', "didn't cut", 'bundles', 'bundle'),
      lists: [
        list('pkpanda', 'Panda', 'panda', 'looked after {}', "didn't look after {}", ['Cub = a tiny cub', 'Twins = twin cubs', 'Mother = a mother panda', 'Old = an old panda', 'Shy = a shy panda',
          'Greedy = a greedy panda', 'Playful = a playful panda', 'Sleepy = a sleepy panda', 'Big = a big panda', 'Noisy = a noisy panda']),
        list('pktreat', 'Treat', 'treat', 'gave out {}', "didn't give out {}", ['Apples = apples', 'Carrots = carrots', 'Bamboo shoots = bamboo shoots', 'Pears = pears', 'Sweet potatoes = sweet potatoes',
          'Melon = melon', 'Pumpkin = pumpkin', 'Grapes = grapes', 'Biscuits = panda biscuits', 'Bananas = bananas']),
        list('pkwore', 'Wore', 'thing they wore', 'wore {}', "didn't wear {}", ['Overalls = overalls', 'Wellies = wellies', 'Gloves = gloves', 'Cap = a cap', 'Fleece = a fleece',
          'Raincoat = a raincoat', 'Apron = an apron', 'Sun hat = a sun hat', 'Hoodie = a hoodie', 'Waistcoat = a waistcoat']),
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
      intro: n => `${Cap(WORDS[n])} noodle cooks worked in little noodle shops in China, stretching and folding dough into long thin noodles by hand.`,
      anchor: C('strands', 'Strands', 20, 10, 'pulled', "didn't pull", 'strands', 'strand'),
      lists: [
        list('nmtop', 'Topping', 'topping', 'sprinkled on {}', "didn't sprinkle on {}", ['Spring onions = spring onions', 'Sesame seeds = sesame seeds', 'Chilli = chilli', 'Peanuts = peanuts', 'Coriander = coriander',
          'Egg = egg', 'Beef = beef', 'Mushrooms = mushrooms', 'Pak choi = pak choi', 'Tofu = tofu']),
        list('nmfor', 'Served', 'customer', 'served {}', "didn't serve {}", ['Family = a family', 'Builder = a builder', 'Student = a student', 'Bus driver = a bus driver', 'Teacher = a teacher',
          'Nurse = a nurse', 'Doctor = a doctor', 'Painter = a painter', 'Shopkeeper = a shopkeeper', 'Gardener = a gardener']),
        list('nmkitchen', 'Kitchen', 'kitchen', 'worked in {} kitchen', "didn't work in {} kitchen", ['Tiny = a tiny', 'Busy = a busy', 'Steamy = a steamy', 'Noisy = a noisy', 'Big = a big',
          'Bright = a bright', 'Upstairs = an upstairs', 'Open = an open', 'Quiet = a quiet', 'Cosy = a cosy'], 'the cook who worked in {} kitchen'),
      ] }));

    // ---------- On the move (41-50) ----------
    const G5 = 'On the move';

    S.push(story({ id: 'bullettrain', group: G5, title: 'The Bullet Train',
      intro: n => `${childN(n)} zoomed across Japan on a sleek bullet train, whooshing through tunnels and past snowy mountains.`,
      anchor: C('tunnels', 'Tunnels', 3, 1, 'counted', "didn't count", 'tunnels', 'tunnel'),
      lists: [
        list('btseat', 'Seat', 'seat', 'sat {}', "didn't sit {}", ['Window = by the window', 'Aisle = by the aisle', 'Backwards = facing backwards', 'Table = at a table', 'Front = in the front carriage',
          'Middle = in the middle', 'Door = near the door', 'Quiet = in a quiet carriage', 'Swivel = on a swivel seat', 'Back = at the back'], 'the child who sat {}'),
        list('btsaw', 'Glimpsed', 'sight', 'glimpsed {}', "didn't glimpse {}", ['Snowy mountain = a snowy mountain', 'Rice fields = rice fields', 'Lake = a lake', 'Bay = a bay', 'Castle = a castle',
          'City = a city', 'River = a river', 'Bridge = a bridge', 'Forest = a forest', 'Tea field = a tea field']),
        list('btlunch', 'Lunch', 'lunch', 'unwrapped {}', "didn't unwrap {}", ['Bento = a bento box', 'Sandwich = a sandwich', 'Rice balls = rice balls', 'Pork bun = a pork bun', 'Sushi = sushi',
          'Fruit cup = a fruit cup', 'Crackers = crackers', 'Pastry = a pastry', 'Noodles = noodles', 'Boiled egg = a boiled egg']),
      ] }));

    S.push(story({ id: 'inlandferry', group: G5, title: 'The Inland Sea Ferry',
      intro: n => `${childN(n)} crossed the calm Inland Sea of Japan on a ferry, weaving between hundreds of small green islands.`,
      anchor: C('islands', 'Islands', 3, 1, 'spotted', "didn't spot", 'islands', 'island'),
      lists: [
        list('ifstood', 'Stood', 'spot on the ferry', 'stood {}', "didn't stand {}", ['Front = at the front', 'Back = at the back', 'Top deck = on the top deck', 'Rail = by the rail', 'Inside = inside',
          'Flag = by the flag', 'Funnel = near the funnel', 'Stairs = on the stairs', 'Cafe = by the cafe', 'Window = at a window'], 'the child who stood {}'),
        list('ifwaved', 'Waved at', 'thing they waved at', 'waved at {}', "didn't wave at {}", ['Fishing boat = a fishing boat', 'Yacht = a yacht', 'Lighthouse = a lighthouse', 'Seagull = a seagull', 'Swimmer = a swimmer',
          'Kayaker = a kayaker', 'Tugboat = a tugboat', 'Sailor = a sailor', 'Bridge = a bridge', 'Dolphin = a dolphin']),
        list('ifbought', 'Bought', 'snack', 'bought {}', "didn't buy {}", ['Ice cream = an ice cream', 'Sandwich = a sandwich', 'Udon = udon noodles', 'Lemonade = a lemonade', 'Melon bun = a melon bun',
          'Crisps = crisps', 'Juice = a juice', 'Muffin = a muffin', 'Hot dog = a hot dog', 'Popcorn = popcorn']),
      ] }));

    S.push(story({ id: 'islandbikeride', group: G5, title: 'The Island Bridges Bike Ride',
      intro: n => `${childN(n)} cycled along a famous bike route in Japan that hops from island to island over long bridges.`,
      anchor: C('bridges', 'Bridges', 2, 1, 'crossed', "didn't cross", 'bridges', 'bridge'),
      lists: [
        list('ibbike', 'Bike', 'bike', 'rode {} bike', "didn't ride {} bike", ['Red = a red', 'Blue = a blue', 'Yellow = a yellow', 'Green = a green', 'Little = a little',
          'Folding = a folding', 'Electric = an electric', 'Striped = a striped', 'White = a white', 'Tandem = a tandem'], 'the child who rode {} bike'),
        list('ibstop', 'Stopped for', 'stop', 'stopped for {}', "didn't stop for {}", ['Ice cream = an ice cream', 'Lemon cake = a lemon cake', 'Picnic = a picnic', 'Photo = a photo', 'Swim = a swim',
          'Rest = a rest', 'Sandwich = a sandwich', 'Juice = a juice', 'Paddle = a paddle', 'Snack = a snack']),
        list('ibwore', 'Wore', 'thing they wore', 'wore {}', "didn't wear {}", ['Sunglasses = sunglasses', 'Bright vest = a bright vest', 'Bandana = a bandana', 'Shorts = shorts', 'Rain jacket = a rain jacket',
          'Trainers = trainers', 'Bum bag = a bum bag', 'Backpack = a backpack', 'Cap = a cap', 'T-shirt = a T-shirt']),
      ] }));

    S.push(story({ id: 'railbike', group: G5, title: 'The Rail Bike Ride',
      intro: n => `${childN(n)} pedalled little rail bikes along an old railway line in the South Korean countryside, rattling over the tracks.`,
      anchor: C('km', 'Kilometres', 2, 1, 'pedalled', "didn't pedal", 'kilometres', 'kilometre'),
      lists: [
        list('rbbike', 'Rail bike', 'rail bike', 'sat on {} rail bike', "didn't sit on {} rail bike", ['Red = a red', 'Blue = a blue', 'Yellow = a yellow', 'Green = a green', 'Pink = a pink',
          'Orange = an orange', 'Purple = a purple', 'White = a white', 'Striped = a striped', 'Spotty = a spotty'], 'the child who sat on {} rail bike'),
        list('rbpassed', 'Passed', 'sight', 'passed {}', "didn't pass {}", ['River = a river', 'Rice field = a rice field', 'Sunflowers = a sunflower field', 'Village = a village', 'Tunnel = a tunnel',
          'Bridge = a bridge', 'Orchard = an apple orchard', 'Cow = a cow', 'Goose = a goose', 'Scarecrow = a scarecrow']),
        list('rbdrink', 'Drink', 'drink', 'gulped {}', "didn't gulp {}", ['Water = water', 'Juice = juice', 'Lemonade = lemonade', 'Milk = milk', 'Iced tea = iced tea',
          'Smoothie = a smoothie', 'Yoghurt drink = a yoghurt drink', 'Slushie = a slushie', 'Squash = squash', 'Milkshake = a milkshake']),
      ] }));

    S.push(story({ id: 'lakeboatride', group: G5, title: 'The Lake Boat Ride',
      intro: n => `${childN(n)} took a slow boat across a lake in Hangzhou, China, gliding under arched stone bridges.`,
      anchor: C('bridges', 'Bridges', 2, 1, 'passed', "didn't pass", 'bridges', 'bridge'),
      lists: [
        list('lbboat', 'Boat', 'boat', 'boarded {} boat', "didn't board {} boat", ['Painted = a painted', 'Wooden = a wooden', 'Little = a little', 'Covered = a covered', 'Long = a long',
          'Red = a red', 'Quiet = a quiet', 'Slow = a slow', 'Flat = a flat', 'Rowing = a rowing'], 'the child who boarded {} boat'),
        list('lbsaw', 'Pointed at', 'sight', 'pointed at {}', "didn't point at {}", ['Heron = a heron', 'Willow = a willow', 'Lotus = a lotus', 'Fish = a fish', 'Island = an island',
          'Pavilion = a pavilion', 'Tea field = a tea field', 'Hill = a hill', 'Duck = a duck', 'Kite = a kite']),
        list('lbsnack', 'Snack', 'snack', 'shared {}', "didn't share {}", ['Sweet bun = a sweet bun', 'Tea egg = a tea egg', 'Pancake = a pancake', 'Peanuts = peanuts', 'Pear = a pear',
          'Sunflower seeds = sunflower seeds', 'Rice cake = a rice cake', 'Grapes = grapes', 'Lychee = a lychee', 'Biscuit = a biscuit']),
      ] }));

    S.push(story({ id: 'fasttrains', group: G5, title: 'The Fast Trains', personName: 'Train', entity: 'train', entities: 'trains', copula: 'is', ownNames: true,
      names: ['Arrow', 'Bolt', 'Comet', 'Dart', 'Eagle', 'Falcon', 'Gust', 'Hare', 'Iris', 'Jet'],
      intro: n => `${Cap(WORDS[n])} fast trains race along the lines of East Asia, each pulling its own string of carriages.`,
      anchor: H('carriages', 'Carriages', 4, 'carriages', 'carriage', 'the train with {} carriages'),
      lists: [
        list('ftpaint', 'Painted', 'colour', 'is painted {}', "isn't painted {}", ['White = white', 'Silver = silver', 'Blue = blue', 'Green = green', 'Red = red',
          'Yellow = yellow', 'Pink = pink', 'Purple = purple', 'Gold = gold', 'Orange = orange'], 'the train painted {}'),
        list('ftruns', 'Runs to', 'destination', 'runs to {}', "doesn't run to {}", ['Seaside town = a seaside town', 'Ski resort = a ski resort', 'Big city = a big city', 'Castle town = a castle town', 'Port = a port',
          'Fishing town = a fishing town', 'Airport = an airport', 'Mountain town = a mountain town', 'Garden city = a garden city', 'Market town = a market town'], 'the train that runs to {}'),
        list('ftserves', 'Serves', 'food on board', 'serves {}', "doesn't serve {}", ['Noodles = noodles', 'Bento boxes = bento boxes', 'Ice cream = ice cream', 'Sandwiches = sandwiches', 'Coffee = coffee',
          'Cakes = cakes', 'Curry = curry', 'Sushi = sushi', 'Rice balls = rice balls', 'Fruit = fruit'], 'the train that serves {}'),
      ] }));

    S.push(story({ id: 'cablecars', group: G5, title: 'The Mountain Cable Cars', personName: 'Cable car', entity: 'cable car', entities: 'cable cars', copula: 'is', ownNames: true,
      names: ['Aurora', 'Bluebird', 'Cloudhopper', 'Dragonfly', 'Ember', 'Feather', 'Glider', 'Hummingbird', 'Ivy', 'Juniper'],
      intro: n => `${Cap(WORDS[n])} cable cars glide up the mountains of East Asia, swinging past tall steel pylons on the way.`,
      anchor: count({ id: 'pylons', name: 'Pylons', noun: 'number of pylons', start: 2, step: 1, fmt: v => v + ' pylons', who: 'passes {} pylons', neg: "doesn't pass {} pylons",
        less: 'passes fewer pylons than', more: 'passes more pylons than', by: d => `passes ${WORDS[d]} more pylon${s_(d)} than`, subj: 'the cable car that passes {} pylons' }),
      lists: [
        list('cccabins', 'Cabins', 'cabins', 'uses {} cabins', "doesn't use {} cabins", ['Red = red', 'Yellow = yellow', 'Glass = glass', 'Round = round', 'Square = square',
          'Tiny = tiny', 'Big = big', 'Open = open', 'Silver = silver', 'Blue = blue'], 'the cable car with {} cabins'),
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
        list('tcuniform', 'Uniform', 'uniform', 'wore {} uniform', "didn't wear {} uniform", ['Pink = a pink', 'Red = a red', 'Blue = a blue', 'Green = a green', 'Yellow = a yellow',
          'White = a white', 'Purple = a purple', 'Grey = a grey', 'Orange = an orange', 'Striped = a striped'], 'the cleaner who wore {} uniform'),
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
        list('drhelmet', 'Helmet', 'helmet', 'wore {} helmet', "didn't wear {} helmet", ['Red = a red', 'Blue = a blue', 'Yellow = a yellow', 'Green = a green', 'Black = a black',
          'White = a white', 'Pink = a pink', 'Silver = a silver', 'Orange = an orange', 'Striped = a striped'], 'the rider who wore {} helmet'),
      ] }));

    S.push(story({ id: 'stationlunches', group: G5, title: 'The Station Lunch Sellers', personName: 'Seller', entity: 'seller', entities: 'sellers',
      intro: n => `${Cap(WORDS[n])} sellers sold boxed lunches at a busy railway station in Japan, for passengers to eat on the train.`,
      anchor: C('lunches', 'Lunches', 20, 10, 'sold', "didn't sell", 'lunches', 'lunch'),
      lists: [
        list('slpacked', 'Packed', 'lunch', 'packed {}', "didn't pack {}", ['Rice and fish = rice and fish', 'Rice and chicken = rice and chicken', 'Crab rice = crab rice', 'Beef rice = beef rice', 'Noodles = noodles',
          'Sushi = sushi', 'Rice balls = rice balls', 'Dumplings = dumplings', 'Sandwiches = sandwiches', 'Curry = curry']),
        list('slbox', 'Box', 'box', 'used {} box', "didn't use {} box", ['Wooden = a wooden', 'Paper = a paper', 'Round = a round', 'Square = a square', 'Clay = a clay',
          'Bamboo = a bamboo', 'Train-shaped = a train-shaped', 'Red = a red', 'Stacked = a stacked', 'Tin = a tin'], 'the seller who used {} box'),
        list('slstood', 'Stood', 'spot', 'stood {}', "didn't stand {}", ['Platform = on a platform', 'Gates = by the gates', 'Exit = at the exit', 'Stairs = by the stairs', 'Kiosk = in a kiosk',
          'Ticket office = by the ticket office', 'Clock = by the clock', 'Lift = near the lift', 'Waiting room = in the waiting room', 'Entrance = at the entrance'], 'the seller who stood {}'),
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
