/* Children's pack 2 (begun 12 Dec 2026): child-focused stories, same shape as the stories in engine/themes.js.
 * Loaded by index.html after themes.js (12 Dec 2026, Desktop only so far): it adds itself to LPThemes with addPack. Outlines: project doc claude/children-pack-2-outlines.md.
 * Each story: children doing one thing, one ordering, three lists of about ten (a 4-list grid uses two of the three, a 5-list grid all three).
 * An item is 'Grid name = how it reads in a clue' (left out: the grid name in lower case).
 * Use: LPPack2.build(names) returns the stories; the caller gives each its text and pickNames, as themes.js does for its own.
 * Improved 15 Dec 2026 (claude/childrens-stories-checkup.md): weak lists replaced, a few orderings changed. List ids, titles and codes are unchanged,
 * so an old case number opens the same answer pattern in new words.
 */
// a named function, like the engine and themes, so index.html can hand the same code to its background worker
function LPPack2Factory(root) {
  'use strict';
  const WORDS = ['zero', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight'];
  const DAYS = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'];
  const Cap = s => s.charAt(0).toUpperCase() + s.slice(1);
  const s_ = d => d > 1 ? 's' : '';
  const ORD = v => v + (v % 100 >= 11 && v % 100 <= 13 ? 'th' : ['th', 'st', 'nd', 'rd'][v % 10] || 'th');
  const item = line => { const [name, say] = line.split(' = '); return { name: name.trim(), say: (say || name.toLowerCase()).trim(), tags: [] }; };
  // a list: who / neg are sentences with {} where the item goes; subj (optional) names the child by it
  const list = (id, name, noun, who, neg, items, subj) => {
    const c = { id, name, noun, who: i => who.replace('{}', i.say), neg: i => neg.replace('{}', i.say), items: items.map(item) };
    if (subj) c.subj = i => subj.replace('{}', i.say);
    return c;
  };
  // orderings: evenly spaced numbers, as the Hard and Fiendish decks need
  const count = (o) => ({ id: o.id, name: o.name, noun: o.noun, values: n => Array.from({ length: n }, (_, i) => o.start + o.step * i), fmt: o.fmt || (v => String(v)),
    who: v => o.who.replace('{}', v), neg: v => o.neg.replace('{}', v), less: o.less, more: o.more, by: o.by });
  const day = (o) => ({ id: 'day', name: o.name, noun: 'day', values: n => Array.from({ length: n }, (_, i) => i + 1), fmt: v => DAYS[v - 1].slice(0, 3),
    who: v => `${o.verb} on ${DAYS[v - 1]}`, neg: v => `didn't ${o.base} on ${DAYS[v - 1]}`,
    less: `${o.verb} earlier in the week than`, more: `${o.verb} later in the week than`, by: d => `${o.verb} ${WORDS[d]} day${s_(d)} after` });

  function build(names) {
    const people = label => ({ id: 'person', name: label, person: true, items: names.map(n => ({ name: n, tags: [] })) });
    const story = o => Object.assign({ k: 4, italics: true, pack: 'Children 2', entity: 'child', entities: 'children', copula: 'was' }, o, { cats: [people(o.personName || 'Child')].concat(o.lists) });
    const S = [];

    // ---------- On holiday (1-10) ----------
    S.push(story({ id: 'shells', group: 'On holiday', title: 'The Shell Collectors',
      intro: n => `${Cap(WORDS[n])} children went looking for shells on the beach.`,
      anchor: count({ id: 'shells', name: 'Shells', noun: 'number of shells', start: 10, step: 5, who: 'found {} shells', neg: "didn't find {} shells",
        less: 'found fewer shells than', more: 'found more shells than', by: d => `found ${d} more shells than` }),
      lists: [
        list('bestshell', 'Best shell', 'best shell', 'was proudest of {}', "wasn't proudest of {}", ['Cockle = a cockle', 'Limpet = a limpet', 'Whelk = a whelk', 'Scallop = a scallop', 'Mussel = a mussel shell',
          'Razor shell = a razor shell', 'Periwinkle = a periwinkle', 'Cowrie = a cowrie', 'Oyster = an oyster shell', 'Tellin = a tellin'], 'the child proudest of {}'),
        list('keptin', 'Kept in', 'thing they kept them in', 'kept them in {}', "didn't keep them in {}", ['Bucket = a bucket', 'Jam jar = a jam jar', 'Sun hat = a sun hat', 'Sock = a sock', 'Lunch box = a lunch box',
          'Pocket = a pocket', 'Paper bag = a paper bag', 'Welly = a welly', 'Fishing net = a fishing net', 'Towel = a rolled-up towel']),
        list('searched', 'Searched', 'place they searched', 'searched {}', "didn't search {}", ['Rock pools = by the rock pools', 'Pier = under the pier', 'Dunes = by the dunes', 'Breakwater = along the breakwater',
          'Tideline = along the tideline', 'Harbour wall = by the harbour wall', 'Cove = in the cove', 'Jetty = by the jetty', 'Cliffs = under the cliffs', 'Sandbank = on the sandbank']),
      ] }));

    S.push(story({ id: 'waterslide', group: 'On holiday', title: 'The Water Slide',
      intro: n => `${Cap(WORDS[n])} children spent the afternoon on the water slide at the holiday pool.`,
      anchor: count({ id: 'slides', name: 'Times down', noun: 'number of times down', start: 5, step: 1, who: 'made {} trips down the slide', neg: "didn't make {} trips down the slide",
        less: 'made fewer trips down the slide than', more: 'made more trips down the slide than', by: d => `made ${WORDS[d]} more trip${s_(d)} down the slide than` }),
      lists: [
        list('slidestyle', 'Liked going', 'favourite way down', 'liked going down {} best', "didn't like going down {} best", ['Feet first = feet first', 'Backwards = backwards', 'On a mat = on a mat', 'Arms up = with arms up',
          'Eyes shut = with eyes shut', 'In a train = in a train', 'Lying flat = lying flat', 'Sitting up = sitting up', 'Spinning = spinning round', 'Holding nose = holding their nose'], 'the child who liked going down {} best'),
        list('float', 'Float', 'float', 'took {} into the pool', "didn't take {} into the pool", ['Flamingo ring = a flamingo ring', 'Lilo = a lilo', 'Doughnut ring = a doughnut ring', 'Crocodile = an inflatable crocodile',
          'Beach ball = a beach ball', 'Dolphin = an inflatable dolphin', 'Armbands = armbands', 'Pool noodle = a pool noodle', 'Turtle = an inflatable turtle', 'Unicorn = an inflatable unicorn']),
        list('poolsnack', 'Afterwards', 'snack afterwards', 'had {} afterwards', "didn't have {} afterwards", ['Ice lolly = an ice lolly', 'Chips = chips', 'Slush = a slush', 'Watermelon = watermelon', 'Milkshake = a milkshake',
          'Crisps = crisps', 'Hot dog = a hot dog', 'Lemonade = lemonade', 'Grapes = grapes', 'Toastie = a toastie']),
      ] }));

    S.push(story({ id: 'postcards', group: 'On holiday', title: 'Postcards Home',
      intro: n => `${Cap(WORDS[n])} children each sent a postcard home from their holiday.`,
      anchor: day({ name: 'Posted', verb: 'posted their card', base: 'post their card' }),
      lists: [
        list('sentto', 'Sent to', 'person they wrote to', 'wrote to {}', "didn't write to {}", ['Grandma = Grandma', 'Grandad = Grandad', 'Teacher = their teacher', 'Cousin = a cousin', 'Neighbours = the neighbours',
          'Best friend = their best friend', 'Aunt = an aunt', 'Uncle = an uncle', 'Childminder = the childminder', 'Class = their class']),
        list('cardpicture', 'Picture', 'picture on the card', 'chose a card with {} on it', "didn't choose a card with {} on it", ['Lighthouse = a lighthouse', 'Donkey = a donkey', 'Harbour = the harbour', 'Beach huts = beach huts',
          'Seagull = a seagull', 'Pier = the pier', 'Ice cream = an ice cream', 'Sailing boat = a sailing boat', 'Castle = a castle', 'Crab = a crab']),
        list('wroteabout', 'Wrote about', 'thing they wrote about', 'wrote about {}', "didn't write about {}", ['Weather = the weather', 'Food = the food', 'Wasps = the wasps', 'Pool = the pool', 'Journey = the journey',
          'Beach = the beach', 'Campsite = the campsite', 'Boat trip = a boat trip', 'Arcade = the arcade', 'Fireworks = the fireworks']),
      ] }));

    S.push(story({ id: 'longdrive', group: 'On holiday', title: 'The Long Drive', entity: 'cousin', entities: 'cousins', personName: 'Cousin',
      intro: n => `${Cap(WORDS[n])} cousins played games all the way to the seaside.`,
      anchor: count({ id: 'points', name: 'Points', noun: 'number of points', start: 10, step: 10, fmt: v => v + ' pts', who: 'scored {} points', neg: "didn't score {} points",
        less: 'scored fewer points than', more: 'scored more points than', by: d => `scored ${d} more points than` }),
      lists: [
        list('cargame', 'Best game', 'best game', 'was best at {}', "wasn't best at {}", ['I spy = I spy', 'Yellow car = yellow car', 'Number plates = the number-plate game', 'Twenty questions = twenty questions',
          'Animal alphabet = the animal alphabet', 'Counting lorries = counting lorries', 'Name that tune = name that tune', 'Rhyming game = the rhyming game', 'Shopping list = the shopping-list game', 'Spot the tractor = spot the tractor'], 'the cousin who was best at {}'),
        list('carsnack', 'Snack', 'snack', 'ate {}', "didn't eat {}", ['Apple slices', 'Crisps', 'Cheese cubes', 'Raisins', 'Carrot sticks', 'Rice cakes', 'Grapes', 'Sausage rolls', 'Biscuits', 'Popcorn']),
        list('listened', 'Listened to', 'thing to listen to', 'chose {} to listen to', "didn't choose {} to listen to", ['Story = a story', 'Pop songs = pop songs', 'Quiz = a quiz', 'Football = the football', 'Film songs = film songs',
          'Joke show = a joke show', 'Dinosaur facts = dinosaur facts', 'Sea shanties = sea shanties', 'Radio = the radio', 'Ghost story = a ghost story']),
      ] }));

    S.push(story({ id: 'holidayclub', group: 'On holiday', title: 'The Holiday Club',
      intro: n => `${Cap(WORDS[n])} children of different ages joined the holiday club at the campsite.`,
      anchor: count({ id: 'age', name: 'Age', noun: 'age', start: 5, step: 1, fmt: v => 'Age ' + v, who: 'was {}', neg: "wasn't {}",
        less: 'was younger than', more: 'was older than', by: d => `was ${WORDS[d]} year${s_(d)} older than` }),
      lists: [
        list('clubbest', 'Liked best', 'favourite activity', 'liked {} best', "didn't like {} best", ['Archery = the archery', 'Treasure hunt = the treasure hunt', 'Mini golf = the mini golf', 'T-shirt printing = the T-shirt printing',
          'Raft building = the raft building', 'Face painting = the face painting', 'Kayaking = the kayaking', 'Den building = the den building', 'Talent show = the talent show', 'Water fight = the water fight'], 'the child who liked {} best'),
        list('clubteam', 'Team', 'team', 'was in the {} team', "wasn't in the {} team", ['Red', 'Green', 'Yellow', 'Purple', 'Blue', 'Orange', 'Pink', 'White', 'Black', 'Silver'], 'the child in the {} team'),
        list('clubwon', 'Won', 'prize', 'won {}', "didn't win {}", ['Sticker = a sticker', 'Medal = a medal', 'Certificate = a certificate', 'Cap = a cap', 'Badge = a badge', 'Water bottle = a water bottle',
          'Frisbee = a frisbee', 'Wristband = a wristband', 'Trophy = a trophy', 'Bookmark = a bookmark']),
      ] }));

    S.push(story({ id: 'crazygolf', group: 'On holiday', title: 'Crazy Golf', entity: 'player', entities: 'players', personName: 'Player',
      intro: n => `${Cap(WORDS[n])} children played a round of crazy golf on the seafront.`,
      anchor: count({ id: 'shots', name: 'Shots', noun: 'number of shots', start: 30, step: 2, who: 'took {} shots', neg: "didn't take {} shots",
        less: 'took fewer shots than', more: 'took more shots than', by: d => `took ${d} more shots than` }),
      lists: [
        list('golfball', 'Hit balls into', 'place the ball landed', 'hit balls into {}', 'didn\'t hit balls into {}', ['Duck pond = a duck pond', 'Café = a café', 'Flower bed = a flower bed', 'Litter bin = a litter bin', 'Handbag = a handbag',
          'Coat hood = a coat hood', 'Paddling pool = a paddling pool', 'Picnic = a picnic', 'Bus shelter = a bus shelter', 'Hedge = a hedge']),
        list('golfhole', 'Got stuck at', 'trickiest hole', 'got stuck at {}', "didn't get stuck at {}", ['Windmill = the windmill', 'Loop = the loop', 'Pirate ship = the pirate ship', 'Volcano = the volcano', 'Bridge = the bridge',
          'Tunnel = the tunnel', 'Castle = the castle', 'Whale = the whale', 'Lighthouse = the lighthouse', 'Waterfall = the waterfall']),
        list('golftreat', 'Afterwards', 'treat afterwards', 'had {} afterwards', "didn't have {} afterwards", ['Candyfloss = candyfloss', 'Doughnuts = doughnuts', 'Milkshake = a milkshake', 'Chips = chips', 'Ice cream = an ice cream',
          'Waffle = a waffle', 'Lemonade = lemonade', 'Popcorn = popcorn', 'Hot chocolate = a hot chocolate', 'Toffee apple = a toffee apple']),
      ] }));

    S.push(story({ id: 'caravanpark', group: 'On holiday', title: 'The Caravan Park',
      intro: n => `${Cap(WORDS[n])} children arrived at the caravan park on different days.`,
      anchor: day({ name: 'Arrived', verb: 'arrived', base: 'arrive' }),
      lists: [
        list('sleptin', 'Slept in', 'bed', 'slept in {}', "didn't sleep in {}", ['Top bunk = the top bunk', 'Bottom bunk = the bottom bunk', 'Sofa bed = the sofa bed', 'Sleeping bag = a sleeping bag', 'Pull-out bed = the pull-out bed',
          'Camp bed = a camp bed', 'Awning = the awning', 'Hammock = a hammock', 'Airbed = an airbed', 'Box room = the box room']),
        list('parkplace', 'Favourite place', 'favourite place', 'liked {} best', "didn't like {} best", ['Arcade = the arcade', 'Playground = the playground', 'Stream = the stream', 'Shop = the shop', 'Swimming pool = the swimming pool',
          'Football pitch = the football pitch', 'Woods = the woods', 'Beach path = the beach path', 'Clubhouse = the clubhouse', 'Go-karts = the go-karts'], 'the child who liked {} best'),
        list('rainygame', 'Rainy-day game', 'rainy-day game', 'played {} when it rained', "didn't play {} when it rained", ['Snap', 'Dominoes', 'Charades', 'Ludo', 'Draughts', 'Happy families', 'Old maid', 'Hangman', 'Pairs', 'Bingo']),
      ] }));

    S.push(story({ id: 'rockpools', group: 'On holiday', title: 'The Rock Pools',
      intro: n => `${Cap(WORDS[n])} children went rock pooling at low tide.`,
      anchor: count({ id: 'creatures', name: 'Creatures', noun: 'number of creatures', start: 4, step: 2, who: 'found {} creatures', neg: "didn't find {} creatures",
        less: 'found fewer creatures than', more: 'found more creatures than', by: d => `found ${d} more creatures than` }),
      lists: [
        list('bestfind', 'Best find', 'best find', 'was most pleased with {}', "wasn't most pleased with {}", ['Crab = a crab', 'Starfish = a starfish', 'Shrimp = a shrimp', 'Sea anemone = a sea anemone', 'Blenny = a blenny',
          'Hermit crab = a hermit crab', 'Limpet = a limpet', 'Sea snail = a sea snail', 'Prawn = a prawn', 'Sea urchin = a sea urchin'], 'the child most pleased with {}'),
        list('poolkit', 'Used', 'thing they used', 'used {}', "didn't use {}", ['Net = a net', 'Bucket = a bucket', 'Spade = a spade', 'Jam jar = a jam jar', 'Sieve = a sieve', 'Magnifying glass = a magnifying glass',
          'Tray = a tray', 'Yoghurt pot = a yoghurt pot', 'Ladle = a ladle', 'Tea strainer = a tea strainer']),
        list('poolshoes', 'Wore', 'footwear', 'wore {}', "didn't wear {}", ['Wellies = wellies', 'Jelly shoes = jelly shoes', 'Old trainers = old trainers', 'Flip-flops = flip-flops', 'Water shoes = water shoes',
          'Sandals = sandals', 'Rubber clogs = rubber clogs', 'Walking boots = walking boots', 'Plimsolls = plimsolls', 'Swim socks = swim socks']),
      ] }));

    S.push(story({ id: 'sledging', group: 'On holiday', title: 'The Sledging Hill',
      intro: n => `${Cap(WORDS[n])} children went sledging on the first snowy day of the holidays.`,
      anchor: count({ id: 'runs', name: 'Runs', noun: 'number of runs', start: 6, step: 1, fmt: v => v + ' runs', who: 'had {} runs down the hill', neg: "didn't have {} runs down the hill",
        less: 'had fewer runs than', more: 'had more runs than', by: d => `had ${WORDS[d]} more run${s_(d)} than` }),
      lists: [
        list('rodeon', 'Rode on', 'sledge', 'rode on {}', "didn't ride on {}", ['Wooden sledge = a wooden sledge', 'Tea tray = a tea tray', 'Plastic saucer = a plastic saucer', 'Rubber ring = a rubber ring', 'Bin bag = a bin bag',
          'Toboggan = a toboggan', 'Baking tray = a baking tray', 'Bodyboard = a bodyboard', 'Dustbin lid = a dustbin lid', 'Plastic sledge = a plastic sledge']),
        list('snowhat', 'Hat', 'hat', 'wore {}', "didn't wear {}", ['Bobble hat = a bobble hat', 'Balaclava = a balaclava', 'Ear muffs = ear muffs', 'Deerstalker = a deerstalker', 'Beanie = a beanie',
          'Trapper hat = a trapper hat', 'Furry hood = a furry hood', 'Headband = a headband', 'Flat cap = a flat cap', 'Ski helmet = a ski helmet']),
        list('warmedup', 'Warmed up with', 'way they warmed up', 'warmed up with {}', "didn't warm up with {}", ['Hot chocolate = hot chocolate', 'Soup = soup', 'Toast = toast', 'Hot-water bottle = a hot-water bottle', 'Crumpets = crumpets',
          'Warm milk = warm milk', 'Porridge = porridge', 'Jacket potato = a jacket potato', 'Blanket = a blanket', 'Blackcurrant = hot blackcurrant']),
      ] }));

    S.push(story({ id: 'souvenirs', group: 'On holiday', title: 'Holiday Souvenirs',
      intro: n => `${Cap(WORDS[n])} children each spent some pocket money on a souvenir.`,
      anchor: count({ id: 'spent', name: 'Spent', noun: 'amount spent', start: 1, step: 1, fmt: v => '£' + v, who: 'spent £{}', neg: "didn't spend £{}",
        less: 'spent less than', more: 'spent more than', by: d => `spent £${d} more than` }),
      lists: [
        list('souvenir', 'Bought', 'souvenir', 'bought {}', "didn't buy {}", ['Snow globe = a snow globe', 'Fridge magnet = a fridge magnet', 'Stick of rock = a stick of rock', 'Keyring = a keyring', 'Pencil = a pencil',
          'Bouncy ball = a bouncy ball', 'Tea towel = a tea towel', 'Windmill = a toy windmill', 'Notebook = a notebook', 'Badge = a badge']),
        list('souvenirshop', 'Shop', 'shop', 'shopped at {}', "didn't shop at {}", ['Pier kiosk = the pier kiosk', 'Gift shop = the gift shop', 'Market stall = a market stall', 'Museum shop = the museum shop', 'Sweet shop = the sweet shop',
          'Seafront stall = a seafront stall', 'Post office = the post office', 'Lifeboat shop = the lifeboat shop', 'Toy shop = the toy shop', 'Newsagent = the newsagent']),
        list('souvenirfor', 'It was for', 'person it was for', 'was buying for {}', "wasn't buying for {}", ['Themselves = themselves', 'Grandad = Grandad', 'Grandma = Grandma', 'Best friend = their best friend', 'Teacher = their teacher',
          'Cousin = a cousin', 'Neighbour = a neighbour', 'The dog = the dog', 'Aunt = an aunt', 'Uncle = an uncle']),
      ] }));

    // ---------- Playground games (11-20) ----------
    const G2 = 'Playground games';
    S.push(story({ id: 'hopscotch', group: G2, title: 'Hopscotch',
      intro: n => `${Cap(WORDS[n])} children played hopscotch in the playground.`,
      anchor: count({ id: 'square', name: 'Reached', noun: 'square', start: 5, step: 1, fmt: v => 'Square ' + v, who: 'got as far as square {}', neg: "didn't get as far as square {}",
        less: 'got less far than', more: 'got further than', by: d => `got ${WORDS[d]} square${s_(d)} further than` }),
      lists: [
        list('marker', 'Marker', 'marker', 'threw {}', "didn't throw {}", ['Pebble = a pebble', 'Bottle top = a bottle top', 'Conker = a conker', 'Beanbag = a beanbag', 'Coin = a coin', 'Shell = a shell',
          'Button = a button', 'Twig = a twig', 'Acorn = an acorn', 'Rubber = a rubber']),
        list('chalk', 'Chalk', 'chalk colour', 'drew their squares in {} chalk', "didn't draw their squares in {} chalk", ['Pink', 'Yellow', 'Blue', 'White', 'Green', 'Orange', 'Purple', 'Red', 'Lilac', 'Turquoise'], 'the child with the {} chalk'),
        list('hopshoes', 'Wore', 'shoes', 'wore {}', "didn't wear {}", ['Trainers = trainers', 'Wellies = wellies', 'Sandals = sandals', 'Plimsolls = plimsolls', 'School shoes = school shoes', 'Boots = boots',
          'Slippers = slippers', 'Football boots = football boots', 'Jelly shoes = jelly shoes', 'Flip-flops = flip-flops']),
      ] }));

    S.push(story({ id: 'skipping', group: G2, title: 'The Skipping Contest',
      intro: n => `${Cap(WORDS[n])} children held a skipping contest at playtime.`,
      anchor: count({ id: 'skips', name: 'Skips', noun: 'number of skips', start: 20, step: 5, who: 'did {} skips in a row', neg: "didn't do {} skips in a row",
        less: 'did fewer skips than', more: 'did more skips than', by: d => `did ${d} more skips than` }),
      lists: [
        list('rope', 'Rope', 'rope', 'used {}', "didn't use {}", ['Beaded rope = a beaded rope', 'Stripy rope = a stripy rope', 'Long rope = the long rope', 'Washing line = a washing line', 'Glittery rope = a glittery rope',
          'Plaited rope = a plaited rope', 'Neon rope = a neon rope', 'Rainbow rope = a rainbow rope', 'Speed rope = a speed rope', 'Knotted rope = a knotted rope']),
        list('skipstyle', 'Skipped', 'way of skipping', 'skipped {}', "didn't skip {}", ['Backwards = backwards', 'Crossovers = with crossovers', 'One foot = on one foot', 'With a partner = with a partner', 'Double jumps = with double jumps',
          'Eyes shut = with eyes shut', 'On tiptoe = on tiptoe', 'Side to side = side to side', 'Running = while running', 'Knees up = with knees up']),
        list('rhyme', 'Rhyme', 'skipping rhyme', 'chanted {}', "didn't chant {}", ['Teddy Bear = Teddy Bear', 'Salt and Pepper = Salt and Pepper', 'Cinderella = Cinderella', 'Rosy Apple = Rosy Apple',
          'I Like Coffee = I Like Coffee', 'Jelly on a Plate = Jelly on a Plate', 'Bluebells = Bluebells', 'One Potato = One Potato', 'On a Mountain = On a Mountain', 'Engine Engine = Engine Engine']),
      ] }));

    S.push(story({ id: 'marbles', group: G2, title: 'Marbles',
      intro: n => `${Cap(WORDS[n])} children played marbles by the playground wall.`,
      anchor: count({ id: 'won', name: 'Won', noun: 'number of marbles won', start: 2, step: 1, fmt: v => v + ' marbles', who: 'won {} marbles', neg: "didn't win {} marbles",
        less: 'won fewer marbles than', more: 'won more marbles than', by: d => `won ${WORDS[d]} more marble${s_(d)} than` }),
      lists: [
        list('bestmarble', 'Best marble', 'best marble', 'had {} as their best marble', "didn't have {} as their best marble", ["Cat's eye = a cat's eye", 'Steelie = a steelie', 'Galaxy = a galaxy', 'Oily = an oily', 'Clear blue = a clear blue',
          'Bumblebee = a bumblebee', 'Swirl = a swirl', 'Milky = a milky', 'Glitter = a glitter', 'Giant = a giant'], 'the child whose best marble was {}'),
        list('marblebag', 'Kept in', 'thing they kept them in', 'kept their marbles in {}', "didn't keep their marbles in {}", ['Sock = a sock', 'Tin = a tin', 'Pouch = a pouch', 'Pencil case = a pencil case', 'Jam jar = a jam jar',
          'Pocket = a pocket', 'Egg box = an egg box', 'Purse = a purse', 'Lunch box = a lunch box', 'Drawstring bag = a drawstring bag']),
        list('taughtby', 'Learned from', 'person they learned from', 'learned to play from {}', "didn't learn to play from {}", ['Grandad = Grandad', 'Grandma = Grandma', 'Cousin = a cousin', 'Neighbour = a neighbour', 'Book = a book',
          'Teacher = a teacher', 'Older sister = an older sister', 'Older brother = an older brother', 'Uncle = an uncle', 'Aunt = an aunt']),
      ] }));

    S.push(story({ id: 'conkers', group: G2, title: 'Conkers',
      intro: n => `${Cap(WORDS[n])} children played conkers one autumn lunchtime.`,
      anchor: count({ id: 'wins', name: 'Wins', noun: 'number of wins', start: 2, step: 1, fmt: v => v + ' wins', who: 'won {} games', neg: "didn't win {} games",
        less: 'won fewer games than', more: 'won more games than', by: d => `won ${WORDS[d]} more game${s_(d)} than` }),
      lists: [
        list('conkerfrom', 'Found it', 'place they found it', 'found their conker {}', "didn't find their conker {}", ['Park = in the park', 'Churchyard = in the churchyard', 'School field = on the school field', 'Lane = down the lane', 'Garden = in the garden',
          'Village green = on the village green', 'Car park = by the car park', 'Riverbank = on the riverbank', 'Bus stop = by the bus stop', 'Woods = in the woods']),
        list('conkerstring', 'String', 'string', 'threaded it on {}', "didn't thread it on {}", ['Shoelace = a shoelace', 'Wool = wool', 'Ribbon = a ribbon', 'Garden twine = garden twine', 'Bootlace = a bootlace',
          'Fishing line = fishing line', 'Parcel string = parcel string', 'Elastic = elastic', 'Dental floss = dental floss', 'Kite string = kite string']),
        list('conkersecret', 'Secret', 'secret', 'said the secret was {}', "didn't say the secret was {}", ['Vinegar = soaking it in vinegar', 'Drawer = keeping it in a drawer', "Last year's = using last year's", 'Polish = polishing it', 'Sunshine = leaving it in the sun',
          'Airing cupboard = the airing cupboard', 'Varnish = a coat of varnish', 'Luck = just luck', 'Biggest = picking the biggest', 'Roundest = picking the roundest']),
      ] }));

    S.push(story({ id: 'hideandseek', group: G2, title: 'Hide and Seek',
      intro: n => `${Cap(WORDS[n])} children hid while a friend counted to a hundred.`,
      anchor: { id: 'found', name: 'Found', noun: 'position', values: n => Array.from({ length: n }, (_, i) => i + 1), fmt: ORD,
        who: v => `was found ${ORD(v)}`, neg: v => `wasn't found ${ORD(v)}`, less: 'was found before', more: 'was found after',
        by: d => d === 1 ? 'was found straight after' : `was found ${WORDS[d]} places after` },
      lists: [
        list('hidingplace', 'Hid', 'hiding place', 'hid {}', "didn't hide {}", ['Shed = behind the shed', 'Slide = under the slide', 'Bike shelter = in the bike shelter', 'Bins = behind the bins', 'Bench = under the bench',
          'Hedge = in the hedge', 'Big tree = behind the big tree', 'Climbing frame = on the climbing frame', 'Steps = under the steps', 'Coats = among the coats']),
        list('givenaway', 'Given away by', 'thing that gave them away', 'was given away by {}', "wasn't given away by {}", ['Sneeze = a sneeze', 'Giggling = giggling', 'Shoe = a shoe sticking out', 'Crisp packet = a rustling crisp packet', 'Cough = a cough',
          'Shadow = their shadow', 'Hiccups = hiccups', 'Bright coat = a bright coat', 'Squeak = a squeaky boot', 'Whisper = a whisper']),
        list('playnext', 'Next game', 'game they wanted next', 'wanted to play {} next', "didn't want to play {} next", ['Tag', 'Football', 'Skipping', 'Stuck in the mud', 'Hopscotch', 'Marbles', 'Catch', 'Leapfrog', 'Rounders', 'Duck duck goose']),
      ] }));

    S.push(story({ id: 'penalties', group: G2, title: 'The Penalty Shoot-Out', entity: 'player', entities: 'players', personName: 'Player',
      intro: n => `${Cap(WORDS[n])} children had a penalty shoot-out on the school field.`,
      anchor: count({ id: 'goals', name: 'Goals', noun: 'number of goals', start: 2, step: 1, fmt: v => v + ' goals', who: 'scored {} goals', neg: "didn't score {} goals",
        less: 'scored fewer goals than', more: 'scored more goals than', by: d => `scored ${WORDS[d]} more goal${s_(d)} than` }),
      lists: [
        list('aimedfor', 'Aimed for', 'place they aimed for', 'aimed for {}', "didn't aim for {}", ['Top left = the top left', 'Top right = the top right', 'Bottom left = the bottom left', 'Bottom right = the bottom right', 'Middle = the middle',
          'Under the bar = just under the bar', 'Side netting = the side netting', "Keeper's legs = the keeper's legs", 'Roof of the net = the roof of the net']),
        list('boots', 'Put off by', 'goalkeeper\'s trick', 'was put off by {}', 'wasn\'t put off by {}', ['Loud yawn = a loud yawn', 'Big wave = a big wave', 'Silly dance = a silly dance', 'Whistle = a whistle', 'Burp = a burp',
          'Moo = a moo', 'Wink = a wink', 'Funny face = a funny face', 'Bad joke = a bad joke', 'Pretend sneeze = a pretend sneeze']),
        list('celebration', 'Celebration', 'celebration', 'celebrated with {}', "didn't celebrate with {}", ['Knee slide = a knee slide', 'Cartwheel = a cartwheel', 'Aeroplane arms = aeroplane arms', 'Robot dance = a robot dance', 'High fives = high fives',
          'Forward roll = a forward roll', 'Dab = a dab', 'Lap of the pitch = a lap of the pitch', 'Bow = a bow', 'Star jump = a star jump']),
      ] }));

    S.push(story({ id: 'paperplanes', group: G2, title: 'The Paper Plane Contest',
      intro: n => `${Cap(WORDS[n])} children held a paper plane contest across the playground.`,
      anchor: count({ id: 'metres', name: 'Distance', noun: 'distance', start: 4, step: 2, fmt: v => v + ' m', who: 'reached {} metres with their plane', neg: "didn't reach {} metres with their plane",
        less: 'threw their plane less far than', more: 'threw their plane further than', by: d => `threw their plane ${d} metres further than` }),
      lists: [
        list('planepaper', 'Made from', 'paper', 'folded theirs from {}', "didn't fold theirs from {}", ['Newspaper = newspaper', 'Graph paper = graph paper', 'Wrapping paper = wrapping paper', 'Spelling test = an old spelling test', 'Comic = a comic page',
          'Sugar paper = sugar paper', 'Tracing paper = tracing paper', 'Envelope = an envelope', 'Map = an old map', 'Sheet music = sheet music']),
        list('planedesign', 'Design', 'design', 'made {}', "didn't make {}", ['Dart = a dart', 'Glider = a glider', 'Stunt plane = a stunt plane', 'Delta wing = a delta wing', 'Jet = a jet', 'Looper = a looper',
          'Square nose = a square nose', 'Long wing = a long wing', 'Arrow = an arrow']),
        list('planelanded', 'Landed', 'landing place', 'saw theirs land {}', "didn't see theirs land {}", ['Puddle = in a puddle', 'Hedge = in the hedge', 'Bin = in the bin', 'Bench = on the bench', 'Goal = in the goal',
          'Sandpit = in the sandpit', 'Flower bed = in the flower bed', 'Bike rack = on the bike rack', 'Shed roof = on the shed roof', 'Drain = by the drain']),
      ] }));

    S.push(story({ id: 'stickerswap', group: G2, title: 'The Sticker Swap',
      intro: n => `${Cap(WORDS[n])} children swapped stickers at morning break.`,
      anchor: count({ id: 'needed', name: 'Still needs', noun: 'number still needed', start: 5, step: 5, who: 'needed {} more stickers', neg: "didn't need {} more stickers",
        less: 'needed fewer stickers than', more: 'needed more stickers than', by: d => `needed ${d} more stickers than` }),
      lists: [
        list('collects', 'Collects', 'kind of sticker', 'collected {} stickers', "didn't collect {} stickers", ['Animal', 'Football', 'Dinosaur', 'Space', 'Car', 'Monster', 'Flag', 'Bug', 'Robot', 'Train'], 'the child who collected {} stickers'),
        list('rarest', 'Rarest', 'rarest sticker', 'had {} as their rarest sticker', "didn't have {} as their rarest sticker", ['Shiny = a shiny', 'Gold = a gold', 'Hologram = a hologram', 'Glow = a glow-in-the-dark', 'Fuzzy = a fuzzy',
          'Scratch and sniff = a scratch-and-sniff', 'Giant = a giant', 'Puffy = a puffy', 'Glitter = a glitter', '3D = a 3D']),
        list('swapskept', 'Keeps swaps in', 'thing they keep swaps in', 'kept their swaps in {}', "didn't keep their swaps in {}", ['Tin = a tin', 'Elastic band = an elastic band', 'Envelope = an envelope', 'Lunch box = a lunch box', 'Pocket = a pocket',
          'Pencil case = a pencil case', 'Wallet = a wallet', 'Jar = a jar', 'Book = a book', 'Sandwich bag = a sandwich bag']),
      ] }));

    S.push(story({ id: 'hulahoop', group: G2, title: 'The Hula Hoop Contest',
      intro: n => `${Cap(WORDS[n])} children saw who could keep a hula hoop going longest.`,
      anchor: count({ id: 'seconds', name: 'Kept going', noun: 'time', start: 30, step: 10, fmt: v => v + ' secs', who: 'kept going for {} seconds', neg: "didn't keep going for {} seconds",
        less: 'kept going for less time than', more: 'kept going longer than', by: d => `kept going ${d} seconds longer than` }),
      lists: [
        list('hoop', 'Hoop', 'hoop', 'had the {} hoop', "didn't have the {} hoop", ['Stripy', 'Glittery', 'Glowing', 'Rainbow', 'Pink', 'Blue', 'Yellow', 'Green', 'Spotty', 'Silver'], 'the child with the {} hoop'),
        list('hooptrick', 'Trick', 'trick', 'could spin it {}', "couldn't spin it {}", ['Neck = round their neck', 'Arm = on one arm', 'Knees = round their knees', 'Walking = while walking', 'Kneeling = while kneeling',
          'Ankle = round one ankle', 'Hopping = while hopping', 'Wrist = on one wrist', 'Clapping = while clapping', 'Singing = while singing']),
        list('practised', 'Practised', 'place they practised', 'practised {}', "didn't practise {}", ['Garden = in the garden', 'Hall = in the hall', "Gran's = at Gran's", 'Park = in the park', 'Garage = in the garage',
          'Kitchen = in the kitchen', 'Driveway = on the driveway', 'Bedroom = in their bedroom', 'Yard = in the yard', 'Beach = on the beach']),
      ] }));

    S.push(story({ id: 'wetplay', group: G2, title: 'Wet Playtime',
      intro: n => `${Cap(WORDS[n])} children stayed in for wet playtime.`,
      anchor: count({ id: 'gameswon', name: 'Won', noun: 'number of games won', start: 2, step: 1, fmt: v => v + ' games', who: 'won {} games', neg: "didn't win {} games",
        less: 'won fewer games than', more: 'won more games than', by: d => `won ${WORDS[d]} more game${s_(d)} than` }),
      lists: [
        list('wetgame', 'Game', 'game', 'played {}', "didn't play {}", ['Snap', 'Dominoes', 'Draughts', 'Ludo', 'Four in a row', 'Hangman', 'Pairs', 'Jacks', 'Tiddlywinks', 'Pick-up sticks']),
        list('satby', 'Sat by', 'place they sat', 'sat by {}', "didn't sit by {}", ['Window = the window', 'Radiator = the radiator', 'Fish tank = the fish tank', 'Book corner = the book corner', 'Door = the door',
          'Sink = the sink', 'Whiteboard = the whiteboard', 'Coat pegs = the coat pegs', 'Globe = the globe', "Teacher's desk = the teacher's desk"]),
        list('drew', 'Drew', 'drawing', 'drew {}', "didn't draw {}", ['Dragon = a dragon', 'Rocket = a rocket', 'Pirate ship = a pirate ship', 'Volcano = a volcano', 'Robot = a robot', 'Castle = a castle',
          'Rainbow = a rainbow', 'Shark = a shark', 'Monster = a monster', 'Treehouse = a treehouse']),
      ] }));

    // ---------- Adventures and days out (21-30) ----------
    const G3 = 'Adventures and days out';
    const ageOrder = () => count({ id: 'age', name: 'Age', noun: 'age', start: 5, step: 1, fmt: v => 'Age ' + v, who: 'was {}', neg: "wasn't {}",
      less: 'was younger than', more: 'was older than', by: d => `was ${WORDS[d]} year${s_(d)} older than` });
    S.push(story({ id: 'zootrip', group: G3, title: 'The Zoo Trip',
      intro: n => `${Cap(WORDS[n])} children spent the day at the zoo with a spotter sheet each.`,
      anchor: count({ id: 'ticked', name: 'Spotted', noun: 'number of animals', start: 10, step: 5, who: 'spotted {} animals', neg: "didn't spot {} animals",
        less: 'spotted fewer animals than', more: 'spotted more animals than', by: d => `spotted ${d} more animals than` }),
      lists: [
        list('zoofav', 'Favourite', 'favourite animals', 'liked {} best', "didn't like {} best", ['Penguins = the penguins', 'Giraffes = the giraffes', 'Meerkats = the meerkats', 'Lemurs = the lemurs', 'Otters = the otters',
          'Tigers = the tigers', 'Flamingos = the flamingos', 'Zebras = the zebras', 'Red pandas = the red pandas', 'Tortoises = the tortoises'], 'the child who liked {} best'),
        list('zoolunch', 'Lunch spot', 'lunch spot', 'ate lunch by {}', "didn't eat lunch by {}", ['Lake = the lake', 'Playground = the playground', 'Picnic lawn = the picnic lawn', 'Carousel = the carousel', 'Fountain = the fountain',
          'Bandstand = the bandstand', 'Main gate = the main gate', 'Gift shop = the gift shop', 'Little train = the little train', 'Ice cream hut = the ice cream hut']),
        list('zoosouvenir', 'Took home', 'souvenir', 'took home {}', "didn't take home {}", ['Badge = a badge', 'Pencil = a pencil', 'Bookmark = a bookmark', 'Poster = a poster', 'Keyring = a keyring', 'Cuddly toy = a cuddly toy',
          'Sticker book = a sticker book', 'Mask = an animal mask', 'Bouncy ball = a bouncy ball', 'Magnet = a magnet']),
      ] }));

    S.push(story({ id: 'castlevisit', group: G3, title: 'The Castle Visit',
      intro: n => `${Cap(WORDS[n])} children explored a castle on a school trip.`,
      anchor: count({ id: 'steps', name: 'Steps', noun: 'number of steps', start: 60, step: 20, who: 'climbed {} steps', neg: "didn't climb {} steps",
        less: 'climbed fewer steps than', more: 'climbed more steps than', by: d => `climbed ${d} more steps than` }),
      lists: [
        list('castlepart', 'Favourite part', 'favourite part', 'liked {} best', "didn't like {} best", ['Dungeon = the dungeon', 'Drawbridge = the drawbridge', 'Battlements = the battlements', 'Great hall = the great hall', 'Armoury = the armoury',
          'Moat = the moat', 'Kitchens = the kitchens', 'Gatehouse = the gatehouse', 'Tallest tower = the tallest tower', 'Stables = the stables'], 'the child who liked {} best'),
        list('dressedas', 'Dressed up as', 'costume', 'dressed up as {}', "didn't dress up as {}", ['Knight = a knight', 'Jester = a jester', 'Archer = an archer', 'Falconer = a falconer', 'Herald = a herald', 'Cook = a cook',
          'Minstrel = a minstrel', 'Squire = a squire', 'Blacksmith = a blacksmith', 'Page = a page']),
        list('castlebought', 'Bought', 'souvenir', 'bought {}', "didn't buy {}", ['Wooden sword = a wooden sword', 'Quill = a quill', 'Coin = a replica coin', 'Flag = a flag', 'Shield = a toy shield', 'Scroll = a scroll',
          'Postcard = a postcard', 'Guidebook = a guidebook', 'Goblet = a goblet', 'Helmet = a toy helmet']),
      ] }));

    S.push(story({ id: 'foresttrail', group: G3, title: 'The Forest Trail',
      intro: n => `${Cap(WORDS[n])} children followed the nature trail through the forest.`,
      anchor: count({ id: 'markers', name: 'Markers', noun: 'number of trail markers', start: 4, step: 1, fmt: v => v + ' markers', who: 'found {} trail markers', neg: "didn't find {} trail markers",
        less: 'found fewer trail markers than', more: 'found more trail markers than', by: d => `found ${WORDS[d]} more trail marker${s_(d)} than` }),
      lists: [
        list('forestspot', 'Spotted', 'animal they spotted', 'spotted {}', "didn't spot {}", ['Deer = a deer', 'Woodpecker = a woodpecker', 'Squirrel = a squirrel', 'Beetle = a beetle', 'Fox = a fox', 'Hedgehog = a hedgehog',
          'Toad = a toad', 'Owl = an owl', 'Rabbit = a rabbit', 'Badger = a badger']),
        list('forestfind', 'Collected', 'thing they collected', 'collected {}', "didn't collect {}", ['Pine cone = a pine cone', 'Acorn = an acorn', 'Feather = a feather', 'Fern = a fern leaf', 'Conker = a conker', 'Stick = a forked stick',
          'Moss = some moss', 'Red leaf = a red leaf', 'Pebble = a pebble', 'Beech nut = a beech nut']),
        list('wellies', 'Fairies got', 'thing built for fairies', 'built {} for fairies', 'didn\'t build {} for fairies', ['Twig door = a twig door', 'Leaf hammock = a leaf hammock', 'Bark slide = a bark slide', 'Acorn bath = an acorn bath', 'Moss sofa = a moss sofa',
          'Stick ladder = a stick ladder', 'Petal umbrella = a petal umbrella', 'Nutshell boat = a nutshell boat', 'Feather bed = a feather bed', 'Mud oven = a mud oven']),
      ] }));

    S.push(story({ id: 'farmvisit', group: G3, title: 'The Farm Visit',
      intro: n => `${Cap(WORDS[n])} children helped out on a visit to the farm.`,
      anchor: count({ id: 'eggs', name: 'Eggs', noun: 'number of eggs', start: 3, step: 1, fmt: v => v + ' eggs', who: 'collected {} eggs', neg: "didn't collect {} eggs",
        less: 'collected fewer eggs than', more: 'collected more eggs than', by: d => `collected ${WORDS[d]} more egg${s_(d)} than` }),
      lists: [
        list('farmfed', 'Fed', 'animals they fed', 'fed {}', "didn't feed {}", ['Lambs = the lambs', 'Goats = the goats', 'Piglets = the piglets', 'Ducks = the ducks', 'Calves = the calves', 'Hens = the hens',
          'Donkey = the donkey', 'Ponies = the ponies', 'Geese = the geese', 'Rabbits = the rabbits']),
        list('farmwore', 'Wore', 'clothes', 'wore {}', "didn't wear {}", ['Overalls = overalls', 'Old coat = an old coat', 'Woolly hat = a woolly hat', 'Waterproofs = waterproofs', 'Dungarees = dungarees', 'Flat cap = a flat cap',
          'Scarf = a scarf', 'Thick gloves = thick gloves', 'Body warmer = a body warmer', 'Raincoat = a raincoat']),
        list('farmhome', 'Took home', 'thing they took home', 'took home {}', "didn't take home {}", ['Honey = a jar of honey', 'Cheese = some cheese', 'Apple juice = apple juice', 'Jam = a jar of jam', 'Bread = a loaf of bread', 'Butter = some butter',
          'Carrots = a bag of carrots', 'Fudge = some fudge', 'Wool = a ball of wool', 'Chutney = a jar of chutney']),
      ] }));

    S.push(story({ id: 'themepark', group: G3, title: 'The Theme Park',
      intro: n => `${Cap(WORDS[n])} children had a day out at the theme park.`,
      anchor: count({ id: 'rides', name: 'Rides', noun: 'number of rides', start: 4, step: 1, fmt: v => v + ' rides', who: 'went on {} rides', neg: "didn't go on {} rides",
        less: 'went on fewer rides than', more: 'went on more rides than', by: d => `went on ${WORDS[d]} more ride${s_(d)} than` }),
      lists: [
        list('favride', 'Favourite ride', 'favourite ride', 'liked {} best', "didn't like {} best", ['Log flume = the log flume', 'Ghost train = the ghost train', 'Dodgems = the dodgems', 'Teacups = the teacups', 'Carousel = the carousel',
          'Big wheel = the big wheel', 'Pirate ship = the pirate ship', 'Helter-skelter = the helter-skelter', 'Runaway train = the runaway train', 'Swing boats = the swing boats'], 'the child who liked {} best'),
        list('stallprize', 'Won', 'prize', 'won {}', "didn't win {}", ['Rubber duck = a rubber duck', 'Bouncy ball = a bouncy ball', 'Giant pencil = a giant pencil', 'Teddy = a teddy', 'Yo-yo = a yo-yo', 'Sunglasses = toy sunglasses',
          'Whistle = a whistle', 'Balloon = a balloon', 'Keyring = a keyring', 'Paper fan = a paper fan']),
        list('parkfood', 'Ate', 'food', 'ate {}', "didn't eat {}", ['Candyfloss = candyfloss', 'Doughnuts = doughnuts', 'Hot dog = a hot dog', 'Toffee apple = a toffee apple', 'Chips = chips', 'Popcorn = popcorn',
          'Ice cream = an ice cream', 'Pancake = a pancake', 'Pizza slice = a slice of pizza', 'Waffle = a waffle']),
      ] }));

    S.push(story({ id: 'aquarium', group: G3, title: 'The Aquarium',
      intro: n => `${Cap(WORDS[n])} children visited the aquarium with a spotter sheet each.`,
      anchor: count({ id: 'seen', name: 'Spotted', noun: 'number of creatures', start: 8, step: 2, who: 'spotted {} creatures', neg: "didn't spot {} creatures",
        less: 'spotted fewer creatures than', more: 'spotted more creatures than', by: d => `spotted ${d} more creatures than` }),
      lists: [
        list('aquafav', 'Favourite', 'favourite creatures', 'liked {} best', "didn't like {} best", ['Seahorses = the seahorses', 'Jellyfish = the jellyfish', 'Rays = the rays', 'Octopus = the octopus', 'Clownfish = the clownfish',
          'Turtles = the turtles', 'Sharks = the sharks', 'Eels = the eels', 'Starfish = the starfish', 'Piranhas = the piranhas'], 'the child who liked {} best'),
        list('watchedfrom', 'Watched from', 'place they watched from', 'watched from {}', "didn't watch from {}", ['Tunnel = the tunnel', 'Big window = the big window', 'Bubble dome = the bubble dome', 'Bridge = the bridge', 'Steps = the steps',
          'Balcony = the balcony', 'Front row = the front row', 'Bench = the bench', 'Viewing deck = the viewing deck']),
        list('askedkeeper', 'Asked', 'question for the keeper', 'asked the keeper {}', "didn't ask the keeper {}", ['What they eat = what they eat', 'How old = how old they are', 'Do they sleep = whether they sleep', 'How deep = how deep they go',
          'How fast = how fast they swim', 'How big = how big they grow', 'Where from = where they come from', 'How many = how many there are', 'Do they bite = whether they bite', 'Who feeds them = who feeds them']),
      ] }));

    S.push(story({ id: 'steamtrain', group: G3, title: 'The Steam Train',
      intro: n => `${Cap(WORDS[n])} children of different ages rode the steam train to the coast.`,
      anchor: ageOrder(),
      lists: [
        list('trainseat', 'Sat', 'seat', 'sat {}', "didn't sit {}", ['Window = by the window', 'Backwards = facing backwards', 'Guard = next to the guard', 'Door = by the door', 'Front = at the front',
          'Back = at the very back', 'Aisle = on the aisle', 'Table = at a table', 'Buffet car = by the buffet car', 'Corner = in the corner']),
        list('wavedat', 'Waved at', 'thing they waved at', 'waved at {}', "didn't wave at {}", ['Cows = some cows', 'Walkers = some walkers', 'Signalman = the signalman', 'Cyclist = a cyclist', 'Farmer = a farmer',
          'Horse rider = a horse rider', 'Sheep = some sheep', 'Photographer = a photographer', 'Dog walker = a dog walker', 'Tractor = a tractor']),
        list('trainsouvenir', 'Bought', 'souvenir', 'bought {}', "didn't buy {}", ['Whistle = a whistle', 'Flag = a flag', 'Badge = a badge', "Driver's cap = a driver's cap", 'Pencil = a pencil', 'Ticket = a souvenir ticket',
          'Poster = a poster', 'Model engine = a model engine', 'Mug = a mug', 'Tea towel = a tea towel']),
      ] }));

    S.push(story({ id: 'canalboat', group: G3, title: 'The Canal Boat',
      intro: n => `${Cap(WORDS[n])} children spent a weekend on a canal boat.`,
      anchor: count({ id: 'locks', name: 'Locks', noun: 'number of locks', start: 2, step: 1, fmt: v => v + ' locks', who: 'helped with {} locks', neg: "didn't help with {} locks",
        less: 'helped with fewer locks than', more: 'helped with more locks than', by: d => `helped with ${WORDS[d]} more lock${s_(d)} than` }),
      lists: [
        list('boatjob', 'Favourite job', 'favourite job', 'liked {} best', "didn't like {} best", ['Steering = steering', 'Lock gates = opening the lock gates', 'Ropes = tying the ropes', 'Lookout = being lookout', 'Feeding ducks = feeding the ducks',
          'Map = reading the map', 'Mopping = mopping the deck', 'Horn = sounding the horn', 'Fenders = putting out the fenders', 'Kettle = putting the kettle on'], 'the child who liked {} best'),
        list('canalspot', 'Spotted', 'thing they spotted', 'spotted {}', "didn't spot {}", ['Heron = a heron', 'Kingfisher = a kingfisher', 'Swan = a swan', 'Dragonfly = a dragonfly', 'Moorhen = a moorhen', 'Water vole = a water vole',
          'Otter = an otter', 'Duckling = a duckling', 'Pike = a pike', 'Coot = a coot']),
        list('boatbed', 'Slept', 'bed', 'slept {}', "didn't sleep {}", ['Top bunk = in the top bunk', 'Fold-down bed = on the fold-down bed', 'Stove = by the stove', 'Bow = at the bow', 'Bottom bunk = in the bottom bunk',
          'Sofa = on the sofa', 'Stern = at the stern', 'Hammock = in a hammock', 'Back cabin = in the back cabin', 'Cushions = on the floor cushions']),
      ] }));

    S.push(story({ id: 'dinomuseum', group: G3, title: 'The Dinosaur Museum',
      intro: n => `${Cap(WORDS[n])} children dug for fossils in the museum's dig pit.`,
      anchor: count({ id: 'fossils', name: 'Fossils', noun: 'number of fossils', start: 2, step: 1, fmt: v => v + ' fossils', who: 'found {} fossils', neg: "didn't find {} fossils",
        less: 'found fewer fossils than', more: 'found more fossils than', by: d => `found ${WORDS[d]} more fossil${s_(d)} than` }),
      lists: [
        list('dinofav', 'Favourite', 'favourite dinosaur', 'liked {} best', "didn't like {} best", ['T. rex = the T. rex', 'Triceratops = the Triceratops', 'Stegosaurus = the Stegosaurus', 'Diplodocus = the Diplodocus', 'Velociraptor = the Velociraptor',
          'Ankylosaurus = the Ankylosaurus', 'Iguanodon = the Iguanodon', 'Pterodactyl = the Pterodactyl', 'Spinosaurus = the Spinosaurus', 'Brachiosaurus = the Brachiosaurus'], 'the child who liked {} best'),
        list('dugwith', 'Dug with', 'tool', 'dug with {}', "didn't dig with {}", ['Brush = a brush', 'Trowel = a trowel', 'Sieve = a sieve', 'Spoon = a spoon', 'Toothbrush = a toothbrush', 'Paintbrush = a paintbrush',
          'Fingers = their fingers', 'Lolly stick = a lolly stick', 'Dustpan = a dustpan', 'Wooden pick = a wooden pick']),
        list('dinomade', 'Made', 'thing they made', 'made {}', "didn't make {}", ['Clay footprint = a clay footprint', 'Fossil rubbing = a fossil rubbing', 'Mask = a dinosaur mask', 'Badge = a badge', 'Model skeleton = a model skeleton',
          'Tooth necklace = a tooth necklace', 'Egg = a papier-mâché egg', 'Poster = a poster', 'Finger puppet = a finger puppet', 'Bookmark = a bookmark']),
      ] }));

    S.push(story({ id: 'treasurehunt', group: G3, title: 'The Park Treasure Hunt',
      intro: n => `${Cap(WORDS[n])} children went on a treasure hunt in the park.`,
      anchor: count({ id: 'clues', name: 'Clues', noun: 'number of clues', start: 3, step: 1, fmt: v => v + ' clues', who: 'found {} clues', neg: "didn't find {} clues",
        less: 'found fewer clues than', more: 'found more clues than', by: d => `found ${WORDS[d]} more clue${s_(d)} than` }),
      lists: [
        list('clueplace', 'Found a clue at', 'place they found a clue', 'found a clue at {}', "didn't find a clue at {}", ['Bandstand = the bandstand', 'Duck pond = the duck pond', 'Sundial = the sundial', 'Fountain = the fountain', 'Oak tree = the old oak tree',
          'Park gate = the park gate', 'Rose garden = the rose garden', 'Café = the café', 'Swings = the swings', 'Statue = the statue']),
        list('huntkit', 'Carried', 'thing they carried', 'carried {}', "didn't carry {}", ['Map = a map', 'Compass = a compass', 'Torch = a torch', 'Magnifying glass = a magnifying glass', 'Notebook = a notebook', 'Whistle = a whistle',
          'Binoculars = binoculars', 'Rucksack = a rucksack', 'Pencil = a pencil', 'Clipboard = a clipboard']),
        list('huntprize', 'Prize', 'prize', 'won {}', "didn't win {}", ['Chocolate coins = chocolate coins', 'Medal = a medal', 'Eye patch = an eye patch', 'Treasure chest = a toy treasure chest', 'Telescope = a toy telescope',
          'Gold star = a gold star', 'Pirate hat = a pirate hat', 'Certificate = a certificate', 'Badge = a badge', 'Trophy = a trophy']),
      ] }));

    // ---------- At home (31-35) ----------
    const G4 = 'At home';
    const TIME = v => Math.floor(v / 60) + ':' + String(v % 60).padStart(2, '0');
    const clock = o => ({ id: o.id, name: o.name, noun: 'time', values: n => Array.from({ length: n }, (_, i) => o.start + o.step * i), fmt: TIME,
      who: v => `${o.verb} at ${TIME(v)}`, neg: v => `didn't ${o.base} at ${TIME(v)}`, less: `${o.verb} earlier than`, more: `${o.verb} later than`, by: d => `${o.verb} ${d} minutes after` });
    const placed = o => ({ id: o.id, name: o.name, noun: 'place in the order', values: n => Array.from({ length: n }, (_, i) => i + 1), fmt: ORD,
      who: v => `${o.verb} ${ORD(v)}`, neg: v => `didn't ${o.base} ${ORD(v)}`, less: `${o.verb} before`, more: `${o.verb} after`,
      by: d => d === 1 ? `${o.verb} straight after` : `${o.verb} ${WORDS[d]} places after` });

    S.push(story({ id: 'whosepet', group: G4, title: 'Whose Pet?',
      intro: n => `${Cap(WORDS[n])} children each brought a photo of their pet to show the class.`,
      anchor: count({ id: 'petyears', name: 'Had pet for', noun: 'number of years', start: 2, step: 1, fmt: v => v + ' years', who: 'had owned their pet for {} years', neg: "hadn't owned their pet for {} years",
        less: 'had owned their pet for less time than', more: 'had owned their pet longer than', by: d => `had owned their pet ${WORDS[d]} year${s_(d)} longer than` }),
      lists: [
        list('pet', 'Pet', 'pet', 'had {}', "didn't have {}", ['Hamster = a hamster', 'Rabbit = a rabbit', 'Cat = a cat', 'Tortoise = a tortoise', 'Guinea pig = a guinea pig', 'Goldfish = a goldfish',
          'Budgie = a budgie', 'Dog = a dog', 'Gerbil = a gerbil', 'Stick insect = a stick insect'], 'the child with {}'),
        list('petfrom', 'Got it from', 'place the pet came from', 'got their pet from {}', "didn't get their pet from {}", ['Rescue centre = the rescue centre', 'Neighbour = a neighbour', 'Farm = a farm', 'Pet shop = the pet shop',
          'Aunt = an aunt', 'Cousin = a cousin', 'Vet = the vet', 'Family friend = a family friend', 'Breeder = a breeder', 'Grandparent = a grandparent']),
        list('petname', 'Named after', 'thing the pet was named after', 'named their pet after {}', "didn't name their pet after {}", ['Footballer = a footballer', 'Biscuit = a biscuit', 'Planet = a planet', 'Book character = a book character',
          'Singer = a singer', 'Flower = a flower', 'Wizard = a wizard', 'Cheese = a cheese', 'King = a king', 'Superhero = a superhero']),
      ] }));

    S.push(story({ id: 'teatime', group: G4, title: "What's for Tea?",
      intro: n => `${Cap(WORDS[n])} children on the same street sat down to tea at different times.`,
      anchor: clock({ id: 'teatime', name: 'Tea at', start: 300, step: 15, verb: 'had tea', base: 'have tea' }),
      lists: [
        list('tea', 'Tea', 'tea', 'had {} for tea', "didn't have {} for tea", ['Fish fingers = fish fingers', 'Spaghetti = spaghetti', 'Jacket potato = a jacket potato', 'Omelette = an omelette', 'Sausages = sausages',
          'Pizza = pizza', 'Curry = curry', 'Stir-fry = a stir-fry', "Shepherd's pie = shepherd's pie", 'Soup = soup']),
        list('teapudding', 'Pudding', 'pudding', 'had {} for pudding', "didn't have {} for pudding", ['Yoghurt = a yoghurt', 'Jelly = jelly', 'Rice pudding = rice pudding', 'Flapjack = a flapjack', 'Banana = a banana',
          'Ice cream = ice cream', 'Apple crumble = apple crumble', 'Fruit salad = fruit salad', 'Custard = custard', 'Trifle = trifle']),
        list('teajob', 'Job', 'job', 'helped by {}', "didn't help by {}", ['Laying table = laying the table', 'Washing up = washing up', 'Drying up = drying up', 'Pouring drinks = pouring the drinks', 'Clearing plates = clearing the plates',
          'Stirring = stirring the pan', 'Peeling = peeling the vegetables', 'Wiping table = wiping the table', 'Grating cheese = grating the cheese', 'Feeding cat = feeding the cat']),
      ] }));

    S.push(story({ id: 'toschool', group: G4, title: 'Getting to School',
      intro: n => `${Cap(WORDS[n])} children in the same class each got to school a different way.`,
      anchor: count({ id: 'minutes', name: 'Journey', noun: 'journey time', start: 5, step: 5, fmt: v => v + ' mins', who: 'took {} minutes to get to school', neg: "didn't take {} minutes to get to school",
        less: 'took less time to get to school than', more: 'took longer to get to school than', by: d => `took ${d} minutes longer to get to school than` }),
      lists: [
        list('travel', 'Travelled', 'way of travelling', 'travelled {}', "didn't travel {}", ['Bike = by bike', 'Scooter = by scooter', 'Bus = by bus', 'Walking bus = with the walking bus', 'Car = by car', 'Train = by train',
          'On foot = on foot', 'Tram = by tram', 'Skateboard = by skateboard', 'Taxi = by taxi']),
        list('setoffwith', 'Set off with', 'person they set off with', 'set off with {}', "didn't set off with {}", ['Neighbour = a neighbour', 'Cousin = a cousin', 'Grandad = Grandad', 'Childminder = the childminder',
          'Big sister = a big sister', 'Big brother = a big brother', 'Best friend = their best friend', 'Grandma = Grandma', 'Aunt = an aunt', 'Uncle = an uncle']),
        list('schoolbag', 'Stopped to see', 'thing on the way', 'stopped to look at {}', 'didn\'t stop to look at {}', ['Digger = a digger', 'Sleepy cat = a sleepy cat', 'Deep puddle = a deep puddle', 'Giant snail = a giant snail', 'Fire engine = a fire engine',
          'Rainbow = a rainbow', 'Squirrel = a squirrel', 'Lost glove = a lost glove', 'Spider\'s web = a spider\'s web', 'Robin = a robin']),
      ] }));

    S.push(story({ id: 'satmorning', group: G4, title: 'Saturday Morning',
      intro: n => `${Cap(WORDS[n])} children got up at different times on Saturday morning.`,
      anchor: clock({ id: 'gotup', name: 'Got up', start: 390, step: 15, verb: 'got up', base: 'get up' }),
      lists: [
        list('watched', 'Watched', 'programme', 'watched {}', "didn't watch {}", ['Cartoons = cartoons', 'Nature programme = a nature programme', 'Cooking show = a cooking show', 'Quiz = a quiz', 'Football = the football highlights',
          'Film = a film', 'Science show = a science show', 'Art show = an art show', 'Puppet show = a puppet show', 'Dance show = a dance show']),
        list('satwore', 'Wore', 'clothes', 'wore {}', "didn't wear {}", ['Stripy pyjamas = stripy pyjamas', 'Dressing gown = a dressing gown', 'Dinosaur onesie = a dinosaur onesie', 'Odd socks = odd socks', 'Slippers = fluffy slippers',
          'Spotty pyjamas = spotty pyjamas', 'Football kit = a football kit', 'Superhero cape = a superhero cape', 'Woolly jumper = a woolly jumper', 'Bobble hat = a bobble hat']),
        list('breakfast', 'Breakfast', 'breakfast', 'had {} for breakfast', "didn't have {} for breakfast", ['Crumpets = crumpets', 'Porridge = porridge', 'Boiled egg = a boiled egg', 'Pancakes = pancakes', 'Toast = toast',
          'Cereal = cereal', 'Beans on toast = beans on toast', 'Bagel = a bagel', 'Fruit salad = fruit salad', 'Waffles = waffles']),
      ] }));

    S.push(story({ id: 'bedtime', group: G4, title: 'Bedtime',
      intro: n => `${Cap(WORDS[n])} children went to bed at different times one evening.`,
      anchor: clock({ id: 'bedtime', name: 'Bedtime', start: 420, step: 15, verb: 'went to bed', base: 'go to bed' }),
      lists: [
        list('bedstory', 'Story about', 'bedtime story', 'had a story about {}', "didn't have a story about {}", ['Pirates = pirates', 'Dragons = dragons', 'Space = space', 'Detectives = detectives', 'Dinosaurs = dinosaurs',
          'Wizards = wizards', 'Robots = robots', 'Knights = knights', 'Mermaids = mermaids', 'Explorers = explorers']),
        list('bedlight', 'Light', 'light', 'fell asleep by the light of {}', "didn't fall asleep by the light of {}", ['Star projector = a star projector', 'Landing light = the landing light', 'Glow stars = some glow stars', 'Torch = a torch',
          'Night light = a night light', 'Lava lamp = a lava lamp', 'Fairy lights = some fairy lights', 'Moon lamp = a moon lamp', 'Bedside lamp = a bedside lamp', 'Street lamp = the street lamp']),
        list('cuddly', 'Cuddly toy', 'cuddly toy', 'cuddled {}', "didn't cuddle {}", ['Rabbit = a toy rabbit', 'Bear = a teddy bear', 'Elephant = a toy elephant', 'Penguin = a toy penguin', 'Monkey = a toy monkey', 'Owl = a toy owl',
          'Giraffe = a toy giraffe', 'Lion = a toy lion', 'Dog = a toy dog', 'Tiger = a toy tiger']),
      ] }));

    // ---------- After-school clubs (36-45) ----------
    const G5 = 'After-school clubs';
    // The Judo Club (Nick, 12 Dec): the belt is the ordering, so it is the first list on the grid, written in belt order, highest at the top.
    const BELTS = ['brown', 'blue', 'green', 'orange', 'yellow', 'white'];

    S.push(story({ id: 'packmeeting', group: G5, title: 'The Pack Meeting', entity: 'Cub', entities: 'Cubs', personName: 'Cub',
      intro: n => `${Cap(WORDS[n])} Cubs were at this week's pack meeting.`,
      anchor: count({ id: 'badges', name: 'Badges', noun: 'number of badges', start: 3, step: 1, fmt: v => v + ' badges', who: 'wore {} badges', neg: "didn't wear {} badges",
        less: 'wore fewer badges than', more: 'wore more badges than', by: d => `wore ${WORDS[d]} more badge${s_(d)} than` }),
      lists: [
        list('newbadge', 'Newest badge', 'newest badge', 'had just been given the {} badge', "hadn't just been given the {} badge", ['Cook', 'Cyclist', 'Map reader', 'Stargazer', 'Gardener', 'Swimmer', 'Artist', 'Camper', 'First aid', 'Musician'], 'the Cub with the new {} badge'),
        list('six', 'Six', 'six', 'was in the {} six', "wasn't in the {} six", ['Red', 'Blue', 'Green', 'Yellow', 'Orange', 'Purple', 'White', 'Black', 'Grey', 'Brown'], 'the Cub in the {} six'),
        list('putaway', 'Put away', 'thing they put away', 'put away {}', "didn't put away {}", ['Chairs = the chairs', 'Flag = the flag', 'Ropes = the ropes', 'Games box = the games box', 'Tents = the tents', 'Benches = the benches',
          'Footballs = the footballs', 'Craft box = the craft box', 'Mats = the mats', 'Cones = the cones']),
      ] }));

    S.push(story({ id: 'stampclub', group: G5, title: 'The Stamp Club',
      intro: n => `${Cap(WORDS[n])} children brought their stamp collections to stamp club.`,
      anchor: count({ id: 'stamps', name: 'Stamps', noun: 'number of stamps', start: 20, step: 10, who: 'brought {} stamps', neg: "didn't bring {} stamps",
        less: 'brought fewer stamps than', more: 'brought more stamps than', by: d => `brought ${d} more stamps than` }),
      lists: [
        list('stampfrom', 'Favourite from', 'country their favourite stamp came from', 'had a favourite stamp from {}', "didn't have a favourite stamp from {}", ['Japan = Japan', 'Brazil = Brazil', 'Kenya = Kenya', 'Iceland = Iceland', 'India = India',
          'Canada = Canada', 'Peru = Peru', 'Egypt = Egypt', 'Fiji = Fiji', 'Norway = Norway'], 'the child whose favourite stamp came from {}'),
        list('stampshow', 'Looked for', 'kind of stamp they looked for', 'looked for stamps with {} on', "didn't look for stamps with {} on", ['Birds = birds', 'Ships = ships', 'Trains = trains', 'Butterflies = butterflies', 'Mountains = mountains',
          'Flowers = flowers', 'Lighthouses = lighthouses', 'Tigers = tigers', 'Rockets = rockets', 'Bridges = bridges']),
        list('swapsin', 'Swaps in', 'thing they kept their swaps in', 'kept their swaps in {}', "didn't keep their swaps in {}", ['Biscuit tin = a biscuit tin', 'Shoebox = a shoebox', 'Folder = a folder', 'Envelope = an envelope', 'Jam jar = a jam jar',
          'Matchbox = a matchbox', 'Lunch box = a lunch box', 'Pencil case = a pencil case', 'Sweet tin = a sweet tin', 'Paper bag = a paper bag']),
      ] }));

    S.push(story({ id: 'chessclub', group: G5, title: 'The Chess Club', entity: 'player', entities: 'players', personName: 'Player',
      intro: n => `${Cap(WORDS[n])} children added up the games they had won at chess club this term.`,
      anchor: count({ id: 'chesswins', name: 'Games won', noun: 'number of games', start: 2, step: 1, fmt: v => v + ' games', who: 'won {} games', neg: "didn't win {} games",
        less: 'won fewer games than', more: 'won more games than', by: d => `won ${WORDS[d]} more game${s_(d)} than` }),
      lists: [
        list('taughtby', 'Taught by', 'person who taught them', 'was taught to play by {}', "wasn't taught to play by {}", ['Grandad = Grandad', 'Grandma = Grandma', 'Uncle = an uncle', 'Aunt = an aunt', 'Neighbour = a neighbour',
          'Big sister = a big sister', 'Big brother = a big brother', 'Cousin = a cousin', 'Teacher = a teacher', 'Friend = a friend']),
        list('chessset', 'Set', 'chess set', 'played on the {} set', "didn't play on the {} set", ['Wooden', 'Magnetic', 'Glass', 'Giant', 'Travel', 'Plastic', 'Marble', 'Pocket', 'Cardboard', 'Home-made'], 'the player on the {} set'),
        list('lucky', 'Lucky thing', 'lucky thing', 'brought a lucky {}', "didn't bring a lucky {}", ['Pencil', 'Cap', 'Coin', 'Pebble', 'Scarf', 'Badge', 'Sock', 'Keyring', 'Conker', 'Button'], 'the player with the lucky {}'),
      ] }));

    S.push(story({ id: 'gardeningclub', group: G5, title: 'The Gardening Club',
      intro: n => `${Cap(WORDS[n])} children measured the sunflowers they had grown at gardening club.`,
      anchor: count({ id: 'sunflower', name: 'Sunflower', noun: 'height of sunflower', start: 60, step: 10, fmt: v => v + ' cm', who: 'measured their sunflower at {} cm', neg: "didn't measure their sunflower at {} cm",
        less: 'had a shorter sunflower than', more: 'had a taller sunflower than', by: d => `had a sunflower ${d} cm taller than` }),
      lists: [
        list('alsogrew', 'Also grew', 'other thing they grew', 'also grew {}', "didn't grow {}", ['Radishes = radishes', 'Cress = cress', 'Beans = beans', 'Strawberries = strawberries', 'Peas = peas', 'Carrots = carrots',
          'Lettuce = lettuce', 'Tomatoes = tomatoes', 'Pumpkins = pumpkins', 'Marigolds = marigolds']),
        list('plantedin', 'Planted in', 'thing they planted it in', 'planted their sunflower in {}', "didn't plant their sunflower in {}", ['Welly = an old welly', 'Tin can = a tin can', 'Teapot = an old teapot', 'Bucket = a bucket',
          'Flowerpot = a flowerpot', 'Tyre = an old tyre', 'Wheelbarrow = a wheelbarrow', 'Crate = a wooden crate', 'Sink = an old sink', 'Barrel = a barrel']),
        list('gardenjob', 'Job', 'job', 'had the job of {}', "didn't have the job of {}", ['Watering = watering', 'Weeding = weeding', 'Labels = writing the labels', 'Sweeping = sweeping the path', 'Compost = turning the compost',
          'Digging = digging', 'Raking = raking the leaves', 'Tools = cleaning the tools', 'Snail patrol = going on snail patrol', 'Bird feeder = filling the bird feeder']),
      ] }));

    S.push(story({ id: 'artclub', group: G5, title: 'The Art Club',
      intro: n => `${Cap(WORDS[n])} children counted up the pictures they had finished at art club.`,
      anchor: count({ id: 'pictures', name: 'Finished', noun: 'number of pictures', start: 2, step: 1, fmt: v => v + ' pictures', who: 'finished {} pictures', neg: "didn't finish {} pictures",
        less: 'finished fewer pictures than', more: 'finished more pictures than', by: d => `finished ${WORDS[d]} more picture${s_(d)} than` }),
      lists: [
        list('pictureof', 'Best picture', 'best picture', 'was proudest of a picture of {}', "wasn't proudest of a picture of {}", ['Dragon = a dragon', 'Volcano = a volcano', 'Robot = a robot', 'Sea = the sea', 'Rainbow = a rainbow',
          'Castle = a castle', 'Tiger = a tiger', 'Rocket = a rocket', 'Forest = a forest', 'Snowman = a snowman'], 'the child proudest of a picture of {}'),
        list('artused', 'Used', 'thing they used', 'used {}', "didn't use {}", ['Poster paint = poster paint', 'Pastels = pastels', 'Charcoal = charcoal', 'Collage = collage', 'Watercolours = watercolours', 'Felt tips = felt tips',
          'Crayons = crayons', 'Chalk = chalk', 'Finger paint = finger paint', 'Potato prints = potato prints']),
        list('smudge', 'Smudge on', 'place they got a smudge', 'went home with a smudge on {}', "didn't go home with a smudge on {}", ['Nose = their nose', 'Elbow = an elbow', 'Shoe = a shoe', 'Sleeve = a sleeve', 'Chin = their chin',
          'Ear = an ear', 'Knee = a knee', 'Forehead = their forehead', 'Thumb = a thumb', 'Sock = a sock']),
      ] }));

    S.push(story({ id: 'gymclub', group: G5, title: 'The Gymnastics Club', entity: 'gymnast', entities: 'gymnasts', personName: 'Gymnast',
      intro: n => `${Cap(WORDS[n])} children showed their routines at gymnastics club and were given a score.`,
      anchor: count({ id: 'gymscore', name: 'Score', noun: 'score', start: 5, step: 1, fmt: v => v + ' pts', who: 'scored {} points', neg: "didn't score {} points",
        less: 'scored fewer points than', more: 'scored more points than', by: d => `scored ${WORDS[d]} more point${s_(d)} than` }),
      lists: [
        list('gymbest', 'Best at', 'best move', 'was best at {}', "wasn't best at {}", ['Cartwheels = cartwheels', 'Forward rolls = forward rolls', 'Handstands = handstands', 'Beam = the beam', 'Vault = the vault', 'Bridges = bridges',
          'Splits = the splits', 'Headstands = headstands', 'Roundoffs = roundoffs', 'Backward rolls = backward rolls'], 'the gymnast who was best at {}'),
        list('gymkit', 'Landed like', 'landing', 'landed like {}', 'didn\'t land like {}', ['Feather = a feather', 'Kangaroo = a kangaroo', 'Sack of flour = a sack of flour', 'Cat = a cat', 'Elephant = an elephant',
          'Wet fish = a wet fish', 'Frog = a frog', 'Superhero = a superhero', 'Dropped pie = a dropped pie', 'Ballerina = a ballerina']),
        list('warmup', 'Warm-up', 'warm-up', 'warmed up with {}', "didn't warm up with {}", ['Star jumps = star jumps', 'Skipping = skipping', 'Stretches = stretches', 'Running on spot = running on the spot', 'Hopping = hopping',
          'Bunny hops = bunny hops', 'Arm circles = arm circles', 'Lunges = lunges', 'Jogging = jogging', 'Toe touches = toe touches']),
      ] }));

    S.push(story({ id: 'codingclub', group: G5, title: 'The Coding Club',
      intro: n => `${Cap(WORDS[n])} children worked through the levels at coding club, then each made something of their own.`,
      anchor: count({ id: 'levels', name: 'Levels', noun: 'number of levels', start: 3, step: 1, fmt: v => v + ' levels', who: 'finished {} levels', neg: "didn't finish {} levels",
        less: 'finished fewer levels than', more: 'finished more levels than', by: d => `finished ${WORDS[d]} more level${s_(d)} than` }),
      lists: [
        list('codemade', 'Made', 'thing they made', 'made {}', "didn't make {}", ['Maze game = a maze game', 'Quiz = a quiz', 'Animation = an animation', 'Racing game = a racing game', 'Platform game = a platform game',
          'Talking story = a talking story', 'Music maker = a music maker', 'Drawing tool = a drawing tool', 'Catching game = a catching game', 'Clock = a clock']),
        list('codechar', 'Character', 'character', 'chose {} as their character', "didn't choose {} as their character", ['Dragon = a dragon', 'Robot = a robot', 'Alien = an alien', 'Wizard = a wizard', 'Cat = a cat', 'Penguin = a penguin',
          'Knight = a knight', 'Ghost = a ghost', 'Astronaut = an astronaut', 'Frog = a frog']),
        list('codebug', 'Bug', 'bug', 'had to fix {}', "didn't have to fix {}", ['Too fast = a game that ran too fast', 'Stuck score = a score that got stuck', 'No sound = a sound that would not play', 'Walls = a wall you could walk through',
          'Upside down = an upside-down picture', 'Never-ending = a level that never ended', 'Wrong colours = the wrong colours', 'Frozen screen = a frozen screen', 'Backwards = a timer that ran backwards', 'Vanishing = a button that vanished']),
      ] }));

    S.push(story({ id: 'cookeryclub', group: G5, title: 'The Cookery Club',
      intro: n => `${Cap(WORDS[n])} children each baked something different at cookery club.`,
      anchor: count({ id: 'ovenmins', name: 'In the oven', noun: 'time in the oven', start: 10, step: 5, fmt: v => v + ' mins', who: 'set their oven timer for {} minutes', neg: "didn't set their oven timer for {} minutes",
        less: 'set their oven timer for less time than', more: 'set their oven timer for longer than', by: d => `set their oven timer for ${d} minutes longer than` }),
      lists: [
        list('clubbaked', 'Baked', 'thing they baked', 'baked {}', "didn't bake {}", ['Flapjacks = flapjacks', 'Scones = scones', 'Bread rolls = bread rolls', 'Gingerbread = gingerbread', 'Cheese straws = cheese straws', 'Muffins = muffins',
          'Shortbread = shortbread', 'Pizza = a pizza', 'Rock cakes = rock cakes', 'Jam tarts = jam tarts']),
        list('cookjob', 'Job after', 'job afterwards', 'had the job of {} afterwards', "didn't have the job of {} afterwards", ['Washing up = washing up', 'Drying up = drying up', 'Wiping tables = wiping the tables', 'Sweeping = sweeping the floor',
          'Aprons = hanging up the aprons', 'Bowls = putting the bowls away', 'Bin = emptying the bin', 'Scales = putting away the scales', 'Oven trays = scrubbing the oven trays', 'Recipe cards = collecting the recipe cards']),
        list('homein', 'Took home in', 'thing they took it home in', 'took their baking home in {}', "didn't take their baking home in {}", ['Tin = a tin', 'Tub = a tub', 'Foil = foil', 'Tea towel = a tea towel', 'Paper bag = a paper bag',
          'Lunch box = a lunch box', 'Cake box = a cake box', 'Basket = a basket', 'Napkin = a napkin', 'Egg box = an egg box']),
      ] }));

    S.push(story({ id: 'judoclub', group: G5, title: 'The Judo Club',
      intro: n => `${Cap(WORDS[n])} children lined up at judo club, each with a different belt. From the highest, the belts go ${BELTS.slice(0, n - 1).join(', ')} and ${BELTS[n - 1]}.`,
      anchor: { id: 'belt', name: 'Belt', noun: 'belt', values: n => Array.from({ length: n }, (_, i) => i + 1), fmt: v => Cap(BELTS[v - 1]),
        who: v => `wore the \uE000${BELTS[v - 1]}\uE001 belt`, neg: v => `didn't wear the \uE000${BELTS[v - 1]}\uE001 belt`, less: 'had a higher belt than', more: 'had a lower belt than',
        by: d => `was ${WORDS[d]} belt${s_(d)} below` },
      lists: [
        list('judobest', 'Best at', 'best move', 'was best at {}', "wasn't best at {}", ['Forward rolls = forward rolls', 'Breakfalls = breakfalls', 'Hold-downs = hold-downs', 'Foot sweeps = foot sweeps', 'Hip throws = hip throws',
          'Shoulder throws = shoulder throws', 'Backward rolls = backward rolls', 'Escapes = escapes', 'Footwork = footwork', 'Balance = balance'], 'the child who was best at {}'),
        list('kitbag', 'Bowed to', 'thing bowed to by mistake', 'bowed politely to {}', 'didn\'t bow politely to {}', ['Coat stand = a coat stand', 'Caretaker = a caretaker', 'Mirror = a mirror', 'Vending machine = a vending machine', 'Mop = a mop',
          'Radiator = a radiator', 'Cardboard box = a cardboard box', 'Broom = a broom', 'Lost sock = a lost sock', 'Pot plant = a pot plant']),
        list('afterclass', 'After class', 'snack after class', 'had {} after class', "didn't have {} after class", ['Banana = a banana', 'Cereal bar = a cereal bar', 'Crackers = crackers', 'Satsuma = a satsuma', 'Apple = an apple',
          'Raisins = raisins', 'Flapjack = a flapjack', 'Rice cakes = rice cakes', 'Grapes = grapes', 'Cheese sandwich = a cheese sandwich']),
      ] }));

    S.push(story({ id: 'modelmakers', group: G5, title: 'The Model Makers',
      intro: n => `${Cap(WORDS[n])} children each finished a model at the model-making club.`,
      anchor: count({ id: 'weeks', name: 'Took', noun: 'number of weeks', start: 2, step: 1, fmt: v => v + ' weeks', who: 'took {} weeks to finish their model', neg: "didn't take {} weeks to finish their model",
        less: 'took less time to finish their model than', more: 'took longer to finish their model than', by: d => `took ${WORDS[d]} week${s_(d)} longer to finish their model than` }),
      lists: [
        list('built', 'Built', 'model', 'built {}', "didn't build {}", ['Castle = a castle', 'Rocket = a rocket', 'Bridge = a bridge', 'Lighthouse = a lighthouse', 'Windmill = a windmill', 'Pirate ship = a pirate ship',
          'Treehouse = a treehouse', 'Robot = a robot', 'Tram = a tram', 'Dinosaur = a dinosaur']),
        list('madefrom', 'Made from', 'thing it was made from', 'made it from {}', "didn't make it from {}", ['Bricks = plastic bricks', 'Cardboard = cardboard', 'Lolly sticks = lolly sticks', 'Clay = clay', 'Matchsticks = matchsticks',
          'Egg boxes = egg boxes', 'Straws = paper straws', 'Papier-mâché = papier-mâché', 'Balsa wood = balsa wood', 'Bottle tops = bottle tops']),
        list('finishing', 'Finishing touch', 'finishing touch', 'added {} as a finishing touch', "didn't add {} as a finishing touch", ['Flag = a flag', 'Lights = tiny lights', 'Glitter = glitter', 'Tiny people = tiny people', 'Gold paint = gold paint',
          'Windows = little windows', 'Door = a little door', 'Name plate = a name plate', 'Bell = a bell', 'Stickers = stickers']),
      ] }));

    // ---------- At school (46-50) ----------
    const G6 = 'At school';
    S.push(story({ id: 'lunchhall', group: G6, title: 'The Lunch Hall',
      intro: n => `${Cap(WORDS[n])} children sat at the same table in the lunch hall and finished their lunch one after another.`,
      anchor: placed({ id: 'finished', name: 'Finished', verb: 'finished', base: 'finish' }),
      lists: [
        list('lunchmain', 'Main', 'main course', 'chose {}', "didn't choose {}", ['Pasta bake = the pasta bake', 'Roast dinner = the roast dinner', 'Veggie burger = the veggie burger', 'Macaroni cheese = the macaroni cheese',
          'Fish fingers = the fish fingers', 'Jacket potato = the jacket potato', 'Curry = the curry', 'Pizza = the pizza', 'Sausages = the sausages', 'Soup = the soup']),
        list('lunchpud', 'Pudding', 'pudding', 'had {} for pudding', "didn't have {} for pudding", ['Sponge = sponge and custard', 'Fruit = fruit', 'Cookie = a cookie', 'Jelly = jelly', 'Yoghurt = a yoghurt', 'Flapjack = a flapjack',
          'Ice cream = ice cream', 'Rice pudding = rice pudding', 'Shortbread = shortbread', 'Crumble = apple crumble']),
        list('lunchjob', 'Job', 'job', 'had the job of {}', "didn't have the job of {}", ['Wiping tables = wiping the tables', 'Stacking trays = stacking the trays', 'Sweeping = sweeping the floor', 'Ringing bell = ringing the bell',
          'Water jugs = filling the water jugs', 'Cutlery = sorting the cutlery', 'Stacking chairs = stacking the chairs', 'Scraping plates = scraping the plates', 'Holding door = holding the door', 'Cups = collecting the cups']),
      ] }));

    S.push(story({ id: 'assembly', group: G6, title: 'The Class Assembly',
      intro: n => `${Cap(WORDS[n])} children each had a part in the class assembly.`,
      anchor: placed({ id: 'spoke', name: 'Spoke', verb: 'spoke', base: 'speak' }),
      lists: [
        list('assemblypart', 'Read out', 'thing they read out', 'read out {}', "didn't read out {}", ['Poem = a poem', 'Joke = a joke', 'Weather = the weather report', 'Fact = a fact', 'Riddle = a riddle', 'Welcome = the welcome',
          'Class news = the class news', 'Thank-yous = the thank-yous', 'Story = a short story', 'Recipe = a recipe']),
        list('heldup', 'Held up', 'thing they held up', 'held up {}', "didn't hold up {}", ['Painting = a painting', 'Model = a model', 'Map = a map', 'Poster = a poster', 'Photo = a photo', 'Puppet = a puppet', 'Flag = a flag',
          'Chart = a chart', 'Mask = a mask', 'Collage = a collage']),
        list('wavedto', 'Waved to', 'person they waved to', 'waved to {}', "didn't wave to {}", ['Grandma = Grandma', 'Uncle = an uncle', 'Big brother = a big brother', 'Neighbour = a neighbour', 'Grandad = Grandad', 'Aunt = an aunt',
          'Big sister = a big sister', 'Childminder = their childminder', 'Cousin = a cousin', 'Little sister = a little sister']),
      ] }));

    S.push(story({ id: 'bookcorner', group: G6, title: 'The Book Corner',
      intro: n => `${Cap(WORDS[n])} children kept a count of the books they read this term.`,
      anchor: count({ id: 'books', name: 'Books', noun: 'number of books', start: 4, step: 2, fmt: v => v + ' books', who: 'read {} books', neg: "didn't read {} books",
        less: 'read fewer books than', more: 'read more books than', by: d => `read ${d} more books than` }),
      lists: [
        list('booklikes', 'Liked best', 'favourite kind of book', 'liked {} best', "didn't like {} best", ['Adventure = adventure stories', 'Funny = funny stories', 'Mysteries = mysteries', 'Animals = animal stories', 'Fairy tales = fairy tales',
          'Comics = comics', 'Fact books = fact books', 'Poems = poems', 'Ghost stories = ghost stories', 'Space = space stories'], 'the child who liked {} best'),
        list('readplace', 'Read', 'reading spot', 'usually read {}', "didn't usually read {}", ['Beanbag = on the beanbag', 'Table = under the table', 'Window = by the window', 'Tent = in the reading tent', 'Rug = on the rug',
          'Sofa = on the sofa', 'Cushions = on the cushions', 'Bookshelf = by the bookshelf', 'Corner = in the corner', 'Rocking chair = in the rocking chair']),
        list('bookmark', 'Bookmark', 'bookmark', 'used {} as a bookmark', "didn't use {} as a bookmark", ['Ribbon = a ribbon', 'Lolly stick = a lolly stick', 'Bus ticket = a bus ticket', 'Leaf = a leaf', 'Feather = a feather',
          'Postcard = a postcard', 'Sticker = a sticker', 'Paper clip = a paper clip', 'Birthday card = a birthday card', 'Sweet wrapper = a sweet wrapper']),
      ] }));

    S.push(story({ id: 'schoolplay', group: G6, title: 'The School Play',
      intro: n => `${Cap(WORDS[n])} children each had a part in the school play.`,
      anchor: count({ id: 'lines', name: 'Lines', noun: 'number of lines', start: 2, step: 2, fmt: v => v + ' lines', who: 'had {} lines to learn', neg: "didn't have {} lines to learn",
        less: 'had fewer lines to learn than', more: 'had more lines to learn than', by: d => `had ${d} more lines to learn than` }),
      lists: [
        list('playpart', 'Played', 'part', 'played {}', "didn't play {}", ['Dragon = the dragon', 'Narrator = the narrator', 'Tree = a tree', 'Wizard = the wizard', 'King = the king', 'Giant = the giant', 'Owl = the owl',
          'Baker = the baker', 'Pirate = the pirate', 'Moon = the moon'], 'the child who played {}'),
        list('costume', 'Costume from', 'thing the costume was made from', 'had a costume made from {}', "didn't have a costume made from {}", ['Curtain = a curtain', 'Cardboard = cardboard', 'Bedsheet = a bedsheet', 'Tin foil = tin foil',
          'Bin bags = bin bags', 'Pillowcase = a pillowcase', 'Tablecloth = a tablecloth', 'Old jumper = an old jumper', 'Crepe paper = crepe paper', 'Felt = felt']),
        list('forgot', 'Forgot', 'thing they forgot', 'forgot {}', "didn't forget {}", ['Hat = their hat', 'Line = a line', 'Bow = to bow', 'Prop = their prop', 'Shoes = their shoes', 'Cue = their cue', 'Wave = to wave',
          'Song words = the words of the song', 'Place = where to stand', 'Smile = to smile']),
      ] }));

    S.push(story({ id: 'bakesale', group: G6, title: 'The Bake Sale',
      intro: n => `${Cap(WORDS[n])} children each ran a stall at the school bake sale.`,
      anchor: count({ id: 'raised', name: 'Raised', noun: 'amount raised', start: 2, step: 1, fmt: v => '£' + v, who: 'raised £{}', neg: "didn't raise £{}",
        less: 'raised less than', more: 'raised more than', by: d => `raised £${d} more than` }),
      lists: [
        list('sold', 'Sold', 'thing they sold', 'sold {}', "didn't sell {}", ['Fairy cakes = fairy cakes', 'Brownies = brownies', 'Cookies = cookies', 'Shortbread = shortbread', 'Flapjacks = flapjacks', 'Scones = scones',
          'Gingerbread = gingerbread', 'Rock cakes = rock cakes', 'Jam tarts = jam tarts', 'Muffins = muffins']),
        list('decorated', 'Topped with', 'topping', 'topped their bakes with {}', "didn't top their bakes with {}", ['Sprinkles = sprinkles', 'Icing faces = icing faces', 'Cherries = cherries', 'Marshmallows = marshmallows',
          'Chocolate drops = chocolate drops', 'Jelly sweets = jelly sweets', 'Sugar stars = sugar stars', 'Lemon icing = lemon icing', 'Raisins = raisins', 'Coconut = coconut']),
        list('stalljob', 'In charge of', 'thing they were in charge of', 'was in charge of {}', "wasn't in charge of {}", ['Money = the money', 'Squash = the squash', 'Signs = the signs', 'Wrapping = the wrapping',
          'Change = the change', 'Napkins = the napkins', 'Tablecloth = the tablecloth', 'Prices = the prices', 'Tidying = the tidying up', 'Bunting = the bunting'], 'the child in charge of {}'),
      ] }));

    return S;
  }
  // Case-number codes for these stories. FIXED FOREVER, like the ones in themes.js: never change or reuse one.
  const CODES = {"shells": "SL", "waterslide": "WS", "postcards": "PH", "longdrive": "LD", "holidayclub": "HC", "crazygolf": "CG", "caravanpark": "CP", "rockpools": "RP", "sledging": "SI", "souvenirs": "HS", "hopscotch": "HO", "skipping": "SK", "marbles": "MA", "conkers": "CO", "hideandseek": "HA", "penalties": "PS", "paperplanes": "PP", "stickerswap": "ST", "hulahoop": "HH", "wetplay": "WP", "zootrip": "ZT", "castlevisit": "CV", "foresttrail": "FT", "farmvisit": "FV", "themepark": "TP", "aquarium": "AQ", "steamtrain": "SM", "canalboat": "CA", "dinomuseum": "DM", "treasurehunt": "PT", "whosepet": "WH", "teatime": "WF", "toschool": "GT", "satmorning": "SU", "bedtime": "BE", "packmeeting": "PM", "stampclub": "SB", "chessclub": "CE", "gardeningclub": "GA", "artclub": "AC", "gymclub": "GY", "codingclub": "CI", "cookeryclub": "CK", "judoclub": "JC", "modelmakers": "MM", "lunchhall": "LH", "assembly": "CL", "bookcorner": "BO", "schoolplay": "SO", "bakesale": "BS"};
  const api = { build, CODES };
  if (typeof module !== 'undefined' && module.exports) module.exports = api; else { root.LPPack2 = api; if (root.LPThemes && root.LPThemes.addPack) root.LPThemes.addPack(build(root.LPThemes.NAMES), CODES); }
}
LPPack2Factory(typeof self !== 'undefined' ? self : this);
