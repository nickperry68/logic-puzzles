/* Children's pack 21 (15 Dec 2026): Russia; Bali and Cambodia. A short pack of 20, using the last of the case codes.
 * Same shape as engine/pack20.js (its header has the wording rules). Outlines: project doc claude/children-pack-21-outlines.md.
 * Nick, 15 Dec: use real places by name, no news checks. The people and the own names are invented; no clue depends on knowing a fact.
 * Case codes: 9C to 9Z, the last of the digit-then-letter ones.
 * Improved 15 Dec 2026 (claude/childrens-stories-checkup.md): weak lists replaced, a few orderings changed. List ids, titles and codes are unchanged,
 * so an old case number opens the same answer pattern in new words.
 */
// a named function, like the engine and themes, so index.html can hand the same code to its background worker
function LPPack21Factory(root) {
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
  // a time on the clock, in minutes since midnight or noon
  const TIME = v => Math.floor(v / 60) + ':' + String(v % 60).padStart(2, '0');
  const placed = o => ({ id: o.id, name: o.name, noun: 'place in the order', values: n => Array.from({ length: n }, (_, i) => i + 1), fmt: ORD,
    who: v => `${o.verb} ${ORD(v)}`, neg: v => `didn't ${o.base} ${ORD(v)}`, less: `${o.verb} before`, more: `${o.verb} after`,
    by: d => d === 1 ? `${o.verb} straight after` : `${o.verb} ${WORDS[d]} places after` });

  function build(names) {
    // own: a story's own names. From the main list (period names) unless ownNames is set: then they are invented names of things
    const people = (label, own, ownNames) => ({ id: 'person', name: label, person: true, items: (own ? (ownNames ? own : names.filter(n => own.includes(n))) : names).map(n => ({ name: n, tags: [] })) });
    const story = o => Object.assign({ k: 4, italics: true, pack: 'Children 21', entity: 'child', entities: 'children', copula: 'was' }, o, { cats: [people(o.personName || 'Child', o.names, o.ownNames)].concat(o.lists) });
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
    // colours for "{} hat" style templates (article in the item) and for plain "{} stripes" templates
    const COLA = ['Red = a red', 'Blue = a blue', 'Green = a green', 'Yellow = a yellow', 'Pink = a pink', 'Purple = a purple', 'Orange = an orange', 'White = a white', 'Black = a black', 'Silver = a silver'];
    const COLN = ['Red', 'Blue', 'Green', 'Yellow', 'Pink', 'Purple', 'Orange', 'White', 'Black', 'Silver'];

    // A('flag|umbrella') reads "a flag", "an umbrella"; N('popcorn|grapes') has no article; either can hold 'Grid name = wording'
    const A = s => s.split('|').map(x => x.includes(' = ') ? x : `${Cap(x)} = ${/^[aeiou]/i.test(x) ? 'an' : 'a'} ${x}`);
    const N = s => s.split('|').map(x => x.includes(' = ') ? x : Cap(x));
    // T: a list for a story about things: the one it belongs to is "the rocket that carries post"
    const T = (thing, id, name, noun, who, neg, items) => list(id, name, noun, who, neg, items, `the ${thing} that ${who}`);

    // ---------- Russia (1-10) ----------
    const G1 = 'Russia';

    S.push(story({ id: 'transsiberian', group: G1, title: 'The Trans-Siberian Railway',
      intro: n => `${childN(n)} spent a whole week on the Trans-Siberian Railway, rattling across Russia from one end to the other.`,
      anchor: C('siberiatunnels', 'Tunnels', 3, 1, 'counted', "didn't count", 'tunnels', 'tunnel'),
      lists: [
        list('tsplayed', 'Played', 'game', 'played {}', "didn't play {}", N('chess|snap|dominoes|charades|draughts|Tic-tac-toe = tic-tac-toe|hangman|bingo|marbles|I spy = I spy')),
        list('tsshared', 'Shared', 'snack', 'shared {}', "didn't share {}", N('honey cake|apple slices|cheese pies|sunflower seeds|gingerbread|boiled eggs|raspberry jam|pickled cucumbers|chocolate|dried apricots')),
        list('tswatched', 'Watched', 'sight from a window', 'watched {}', "didn't watch {}", A('birch forest|frozen river|herd of cows|goods train|snowstorm|little village|pink sunset|wide steppe|eagle|lumber yard')),
      ] }));

    S.push(story({ id: 'baikalskating', group: G1, title: 'Skating on Lake Baikal',
      intro: n => `${childN(n)} went skating with a guide on Lake Baikal in Siberia, where the winter ice is as clear as glass.`,
      anchor: C('baikallaps', 'Laps', 2, 1, 'skated', "didn't skate", 'laps', 'lap'),
      lists: [
        list('bkhat', 'Cried', 'cry', 'cried {} while slipping over', 'didn\'t cry {} while slipping over', ['Whoops = "whoops"', 'Catch me = "catch me"', 'Not again = "not again"', 'Look out = "look out"', 'Too fast = "too fast"',
          'Who did that = "who did that"', 'Wait for me = "wait for me"', 'Oh no = "oh no"', 'Hold my hand = "hold my hand"', 'Is it tea time = "is it tea time"']),
        list('bkspotted', 'In the ice', 'thing in the ice', 'spotted {}', "didn't spot {}", A('frozen bubble|long crack|maple leaf|feather|tiny fish|pebble|twig|lost button|snowy footprint|patch of weed')),
        list('bkwarmed', 'Warmed up with', 'warm thing', 'warmed up with {}', "didn't warm up with {}", A('cup of cocoa|bowl of soup|bonfire|star jump|thick blanket|hot potato|group hug|mug of tea|cheese pancake|brisk walk')),
      ] }));

    S.push(story({ id: 'baikalseals', group: G1, title: 'The Seals of Lake Baikal',
      intro: n => `${childN(n)} took a summer boat trip on Lake Baikal to see its round, shiny seals snoozing on the rocks.`,
      anchor: C('roundseals', 'Seals', 3, 1, 'counted', "didn't count", 'seals', 'seal'),
      lists: [
        list('bsthought', 'Seals looked like', 'seal shape', 'thought of {}', "didn't think of {}", A('beach ball|sofa cushion|slug|snoozing grandpa|baked potato|bowling ball|balloon|teapot|torpedo|bean bag')),
        list('bsborrowed', 'Seals dream of', 'seal dream', 'guessed that seals dream of {}', 'didn\'t guess that seals dream of {}', ['Giant fish', 'Flying', 'Warm baths', 'Winning races', 'Ice cream',
          'Dancing', 'Soft pillows', 'Long holidays', 'Being king', 'Skiing']),
        list('bsate', 'Lunch', 'lunch', 'ate {}', "didn't eat {}", N('smoked fish|rye bread|cabbage pie|dumplings|tomato salad|buckwheat|cheese toast|cold chicken|noodles|pancakes')),
      ] }));

    S.push(story({ id: 'steppepicnic', group: G1, title: 'The Picnic on the Steppe',
      intro: n => `${childN(n)} had a picnic on the Russian steppe, a sea of grass so wide that you can see the weather coming.`,
      anchor: C('steppelarks', 'Skylarks', 2, 1, 'heard', "didn't hear", 'skylarks', 'skylark'),
      lists: [
        list('spkite', 'Chased', 'runaway thing', 'chased {} through long grass', 'didn\'t chase {} through long grass', ['Napkin = a napkin', 'Straw hat = a straw hat', 'Paper plate = a paper plate', 'Balloon = a balloon', 'Sunshade = a sunshade',
          'Football = a football', 'Map = a map', 'Tea towel = a tea towel', 'Frisbee = a frisbee', 'Scarf = a scarf']),
        list('spfood', 'Unpacked', 'picnic food', 'unpacked {}', "didn't unpack {}", N('potato salad|plum cake|meat pies|radishes|watermelon|honey biscuits|egg rolls|cherries|beetroot soup|poppy seed buns')),
        list('spglimpsed', 'Glimpsed', 'animal', 'glimpsed {}', "didn't glimpse {}", A('marmot|hare|crane|fox|buzzard|grasshopper|lizard|hamster|saiga|swallowtail')),
      ] }));

    S.push(story({ id: 'nestingdolls', group: G1, title: 'The Nesting Doll Workshop',
      intro: n => `${childN(n)} painted sets of wooden nesting dolls at a workshop near Moscow, each one hiding a smaller one inside.`,
      anchor: C('woodendolls', 'Dolls', 3, 1, 'painted', "didn't paint", 'dolls', 'doll'),
      lists: [
        list('ndscarf', 'Gave dolls', 'doll\'s face', 'gave dolls {}', 'didn\'t give dolls {}', ['Curly moustaches', 'Round glasses', 'Cheeky grins', 'Crooked noses', 'Rosy cheeks',
          'Long eyelashes', 'Bow ties', 'Freckles', 'Top hats', 'Bushy eyebrows']),
        list('ndhid', 'Hid inside', 'hidden thing', 'hid {} inside', "didn't hide {} inside", A('bead|button|paper star|jelly bean|lucky coin|secret note|dried pea|tiny bell|marble|raisin')),
        list('nddressed', 'Dressed dolls as', 'costume', 'dressed dolls as {}', "didn't dress dolls as {}", N('cooks|astronauts|cats|farmers|penguins|clowns|snowmen|owls|firefighters|ballerinas')),
      ] }));

    S.push(story({ id: 'kamchatkavolcanoes', group: G1, title: 'The Volcanoes of Kamchatka', personName: 'Volcano', entity: 'volcano', entities: 'volcanoes', copula: 'is', ownNames: true,
      names: ['Ashcap', 'Bubbling Boris', 'Cinder Top', 'Drowsy', 'Grumbler', 'Inky Summit', 'Old Smoky', 'Puffing Peak', 'Rumbletum', 'Tall Timothy'],
      intro: n => `${Cap(WORDS[n])} sleepy volcanoes stand in a row in Kamchatka, in the far east of Russia, puffing gently and bothering nobody.`,
      anchor: count({ id: 'volcanocraters', name: 'Height', noun: 'height', start: 1000, step: 200, fmt: v => comma(v) + ' m', say: comma, who: 'rises {} metres', neg: "doesn't rise {} metres", less: 'is lower than', more: 'is higher than',
        by: d => `is ${comma(d)} metres higher than`, subj: 'the volcano that rises {} metres' }),
      lists: [
        T('volcano', 'kvpuffs', 'Puffs', 'smoke', 'puffs out {} steam', "doesn't puff out {} steam", N('white|grey|pink|yellow|silver|lilac|cream|golden|bluish|peachy')),
        T('volcano', 'kvoverlooks', 'Overlooks', 'view', 'overlooks {}', "doesn't overlook {}", A('salmon river|geyser valley|fishing village|birch wood|sandy bay|hot spring|turquoise lake|lighthouse|glacier|reindeer pasture')),
        T('volcano', 'kvrumbles', 'Rumbles like', 'rumble', 'rumbles like {}', "doesn't rumble like {}", A('empty tummy|washing machine|tractor|bass drum|snoring dog|passing lorry|purring cat|tuba|kettle|bowling alley')),
      ] }));

    S.push(story({ id: 'volgaboats', group: G1, title: 'The Volga River Boats', personName: 'Boat', entity: 'boat', entities: 'boats', copula: 'is', ownNames: true,
      names: ['Autumn Breeze', 'Birch Leaf', 'Duchess', 'Evening Star', 'Firebird', 'Golden Carp', 'Nightingale', 'Riverside Belle', 'Summer Wave', 'Wanderer'],
      intro: n => `${Cap(WORDS[n])} big white river boats cruise up and down the Volga, the longest river in Europe.`,
      anchor: count({ id: 'volgadecks', name: 'Cruise', noun: 'length of cruise', start: 3, step: 1, fmt: v => v + ' nights', who: 'sails for {} nights', neg: "doesn't sail for {} nights", less: 'sails for fewer nights than', more: 'sails for more nights than',
        by: d => `sails for ${WORDS[d]} more night${s_(d)} than`, subj: 'the boat that sails for {} nights' }),
      lists: [
        T('boat', 'vbserves', 'Serves', 'dinner', 'serves {}', "doesn't serve {}", N('beef stew|mushroom soup|fishcakes|dumplings|roast duck|stuffed peppers|potato pancakes|chicken pie|noodles|cabbage rolls')),
        list('vbfunnel', 'Hoots like', 'hoot', 'hoots like {}', 'doesn\'t hoot like {}', ['Owl = an owl', 'Goose = a goose', 'Cow = a cow', 'Trombone = a trombone', 'Sea lion = a sea lion',
          'Foghorn = a foghorn', 'Donkey = a donkey', 'Sleepy giant = a sleepy giant', 'Lorry = a lorry', 'Old teapot = an old teapot'], 'the boat that hoots like {}'),
        T('boat', 'vbentertains', 'Evening fun', 'evening fun', 'offers {} after dark', "doesn't offer {} after dark", A('accordion concert|quiz|magic show|dance class|film|chess contest|puppet play|bingo night|singalong|story hour')),
      ] }));

    S.push(story({ id: 'moscowpancakes', group: G1, title: 'The Pancake Cooks of Moscow', personName: 'Cook', entity: 'cook', entities: 'cooks',
      intro: n => `${Cap(WORDS[n])} cooks made thin, buttery pancakes at little stalls in a snowy park in Moscow.`,
      anchor: C('moscowflips', 'Pancakes', 10, 10, 'flipped', "didn't flip", 'pancakes', 'pancake'),
      lists: [
        list('mpfilled', 'Filling', 'filling', 'used {} filling', "didn't use {} filling", A('cherry|mushroom|cheese|salmon|apple|honey|blackcurrant|ham|chocolate|banana')),
        list('mpfed', 'Fed', 'customer', 'fed {}', "didn't feed {}", A('skating teacher|bus driver|street musician|postman|chess champion|park keeper|school class|ballet dancer|lorry driver|painter')),
        list('mpapron', 'Caught with', 'catcher', 'caught pancakes with {}', 'didn\'t catch pancakes with {}', ['Frying pan = a frying pan', 'Fur hat = a fur hat', 'Umbrella = an umbrella', 'Elbow = an elbow', 'Tennis racket = a tennis racket',
          'Big mitten = a big mitten', 'Fishing net = a fishing net', 'Snow shovel = a snow shovel', 'Drum = a drum', 'Tea tray = a tea tray']),
      ] }));

    S.push(story({ id: 'sleeperattendants', group: G1, title: 'The Sleeper Train Attendants', personName: 'Attendant', entity: 'attendant', entities: 'attendants',
      intro: n => `${Cap(WORDS[n])} attendants looked after the carriages on a night train from Moscow, bringing everybody hot tea in tall glasses.`,
      anchor: C('teaglasses', 'Glasses of tea', 10, 10, 'poured', "didn't pour", 'glasses', 'glass'),
      lists: [
        list('slfound', 'Found', 'lost thing', 'found {} under a seat', "didn't find {} under a seat", A('slipper|toy bear|phone|silver earring|chess piece|glove|library book|umbrella|pair of glasses|lunchbox')),
        list('slmended', 'Mended', 'mended thing', 'mended {}', "didn't mend {}", A('reading lamp|curtain|wobbly table|kettle|door handle|suitcase|squeaky bunk|clock|window blind|ladder')),
        list('slhummed', 'Fetched', 'midnight request', 'fetched {} at midnight', 'didn\'t fetch {} at midnight', ['Extra pillow = an extra pillow', 'Cheese sandwich = a cheese sandwich', 'Second blanket = a second blanket', 'Warm milk', 'Crossword = a crossword',
          'Ear plugs', 'Jam biscuits', 'Storybook = a storybook', 'Clean socks', 'Teddy bear = a teddy bear']),
      ] }));

    S.push(story({ id: 'moscowsnow', group: G1, title: 'The Snowplough Drivers of Moscow', personName: 'Driver', entity: 'driver', entities: 'drivers',
      intro: n => `${Cap(WORDS[n])} drivers set out with their snowploughs before breakfast, so that everyone in Moscow could get to school and work.`,
      anchor: count({ id: 'clearstreets', name: 'Started', noun: 'time', start: 120, step: 15, fmt: TIME, say: TIME, who: 'started at {}', neg: "didn't start at {}", less: 'started earlier than', more: 'started later than', by: d => `started ${d} minutes later than` }),
      lists: [
        list('mssteered', 'Snowplough', 'snowplough', 'steered {}', 'didn\'t steer {}', ['Snow Problem = Snow Problem', 'Chilly Wheels = Chilly Wheels', 'Blizzard Lizard = Blizzard Lizard', 'Big Shove = Big Shove', 'Sir Ploughalot = Sir Ploughalot',
          'Ice Breaker = Ice Breaker', 'Mrs Shovel = Mrs Shovel', 'Cold Feet = Cold Feet', 'Snow Angel = Snow Angel', 'Flake Muncher = Flake Muncher']),
        list('msuncovered', 'Uncovered', 'thing uncovered', 'uncovered {}', "didn't uncover {}", A('bicycle|park bench|dustbin|garden gnome|shopping trolley|lost mitten|postbox|doormat|parked car|football')),
        list('mslistened', 'Listened to', 'thing listened to', 'listened to {}', "didn't listen to {}", N('opera|jazz|weather reports|comedy shows|rock music|chess news|audiobooks|brass bands|quiz shows|birdsong')),
      ] }));

    // ---------- Bali and Cambodia (11-20) ----------
    const G2 = 'Bali and Cambodia';

    S.push(story({ id: 'balisurfing', group: G2, title: 'Surf School in Bali',
      intro: n => `${childN(n)} learned to surf on a long sandy beach in Bali, with an instructor beside them and warm water up to their waists.`,
      anchor: C('baliwaves', 'Waves', 2, 1, 'caught', "didn't catch", 'waves', 'wave'),
      lists: [
        list('bwboard', 'Fell in front of', 'audience', 'fell off in front of {}', 'didn\'t fall off in front of {}', ['Wedding party = a wedding party', 'Big sister = a big sister', 'Lifeguard = a lifeguard', 'Film crew = a film crew', 'Turtle = a turtle',
          'Brass band = a brass band', 'Old fisherman = an old fisherman', 'Ice cream seller = an ice cream seller', 'School trip = a school trip', 'Surprised crab = a surprised crab']),
        list('bwwobbled', 'Wobbled like', 'wobble', 'wobbled like {}', "didn't wobble like {}", A('jelly|newborn foal|penguin|tall ladder|jumping bean|spinning plate|flamingo|loose tooth|duckling|pile of books')),
        list('bwdrank', 'Seaweed on', 'seaweed landing place', 'got seaweed on {}', 'didn\'t get seaweed on {}', ['Big toe = a big toe', 'Teacher = a teacher', 'Nose = a nose', 'Ear = an ear', 'Surfboard = a surfboard',
          'Elbow = an elbow', 'Ponytail = a ponytail', 'Flip-flop = a flip-flop', 'Knee = a knee', 'Chin = a chin']),
      ] }));

    S.push(story({ id: 'balirice', group: G2, title: 'The Ducks in the Rice Fields',
      intro: n => `${childN(n)} walked through the rice terraces of Bali, which climb the hillsides like giant green stairs.`,
      anchor: C('terraceducks', 'Ducks', 3, 1, 'counted', "didn't count", 'ducks', 'duck'),
      lists: [
        list('rthat', 'Quacked at', 'one they quacked at', 'quacked at {}', 'didn\'t quack at {}', ['Farmer = a farmer', 'Scarecrow = a scarecrow', 'Goat = a goat', 'Grandma = a grandma', 'Tour guide = a tour guide',
          'Postman = a postman', 'Water buffalo = a water buffalo', 'Motorbike = a motorbike', 'Sleepy cat = a sleepy cat', 'Big brother = a big brother']),
        list('rtcrossed', 'Crossed', 'thing crossed', 'crossed {}', "didn't cross {}", A('bamboo bridge|muddy ditch|fallen palm|shallow stream|stone step|grassy bank|log|plank|puddle|steep path')),
        list('rtspotted', 'Spotted', 'wildlife', 'spotted {}', "didn't spot {}", A('dragonfly|kingfisher|frog|heron|gecko|butterfly|egret|snail|squirrel|beetle')),
      ] }));

    S.push(story({ id: 'balikites', group: G2, title: 'The Windy Season in Bali',
      intro: n => `${childN(n)} flew huge kites on a breezy field by the sea in Bali, holding on tight with a grown-up.`,
      anchor: C('kiteloops', 'Loops', 2, 1, 'flew', "didn't fly", 'loops', 'loop'),
      lists: [
        list('bkshape', 'Kite', 'kite', 'launched {} kite', "didn't launch {} kite", ['Fish', 'Bird', 'Boat', 'Leaf', 'Moon', 'Butterfly', 'Turtle', 'Star', 'Plane', 'Owl'].map(x => `${x} = ${/^[AEIOU]/.test(x) ? 'an' : 'a'} ${x.toLowerCase()}-shaped`)),
        list('bktangled', 'Freed a kite from', 'tangle', 'freed a kite from {}', "didn't free a kite from {}", A('palm tree|garden fence|washing line|hammock|bush|beach umbrella|flagpole|volleyball net|bicycle|hedge')),
        list('bknibbled', 'Nibbled', 'snack', 'nibbled {}', "didn't nibble {}", N('fried bananas|peanuts|rice cakes|mango slices|corn fritters|coconut pancakes|prawn crackers|pineapple chunks|sweet potato|sticky rice')),
      ] }));

    S.push(story({ id: 'bambootrain', group: G2, title: 'The Bamboo Train',
      intro: n => `${childN(n)} rode the bamboo train in Cambodia, a wooden platform on wheels that clatters through the fields with a little engine on the back.`,
      anchor: C('bamboobridges', 'Bridges', 2, 1, 'crossed', "didn't cross", 'bridges', 'bridge'),
      lists: [
        list('btgripped', 'Gripped', 'thing gripped', 'gripped {}', "didn't grip {}", A('handrail|big sister|rolled-up mat|rucksack|wooden post|rope|hat|teddy|water bottle|camera strap')),
        list('btwaved', 'Waved at', 'person waved at', 'waved at {}', "didn't wave at {}", A('farmer|cyclist|fisherman|fruit seller|schoolgirl|tractor driver|painter|grandmother|signalman|dog walker')),
        list('btsat', 'Shook loose', 'thing shaken loose', 'shook {} loose', 'didn\'t shake {} loose', ['Wobbly tooth = a wobbly tooth', 'Button = a button', 'Shoelace = a shoelace', 'Coin = a coin', 'Hair clip = a hair clip',
          'Sock = a sock', 'Badge = a badge', 'Toffee = a toffee', 'Glove = a glove', 'Sandwich = a sandwich']),
      ] }));

    S.push(story({ id: 'mekongdolphins', group: G2, title: 'The Dolphins of the Mekong',
      intro: n => `${childN(n)} sat quietly in a wooden boat on the Mekong River in Cambodia, waiting for the smiling river dolphins to come up for air.`,
      anchor: C('riverdolphins', 'Dolphins', 2, 1, 'spotted', "didn't spot", 'dolphins', 'dolphin'),
      lists: [
        list('mdjacket', 'Passed time by', 'way to pass the time', 'passed time by {}', 'didn\'t pass time by {}', ['Counting clouds', 'Yawning', 'Plaiting hair', 'Drawing fish', 'Telling riddles',
          'Folding paper', 'Making faces', 'Learning a poem', 'Writing a diary', 'Crossing fingers']),
        list('mdheard', 'Heard', 'sound', 'heard {}', "didn't hear {}", A('splash|croaking frog|distant radio|puff of breath|creaking oar|sneeze|buzzing fly|whisper|cockerel|rustling reed')),
        list('mdpeeled', 'Peeled', 'fruit', 'peeled {}', "didn't peel {}", A('banana|mango|lychee|mandarin|rambutan|papaya|longan|pomelo|dragon fruit|jackfruit')),
      ] }));

    S.push(story({ id: 'balifishingboats', group: G2, title: 'The Fishing Boats of Bali', personName: 'Boat', entity: 'boat', entities: 'boats', copula: 'is', ownNames: true,
      names: ['Bright Eyes', 'Coral Queen', 'Dancing Crab', 'Early Bird', 'Happy Prawn', 'Lazy Lobster', 'Moonbeam', 'Pelican', 'Salty Sue', 'Tiptoe'],
      intro: n => `${Cap(WORDS[n])} bright wooden fishing boats are pulled up on a beach in Bali, each with a pair of long bamboo arms to keep it steady. They all set off before sunrise.`,
      anchor: count({ id: 'boatlanterns', name: 'Sets off', noun: 'time', start: 240, step: 15, fmt: TIME, say: TIME, who: 'sets off at {}', neg: "doesn't set off at {}", less: 'sets off earlier than', more: 'sets off later than', by: d => `sets off ${d} minutes later than`, subj: 'the boat that sets off at {}' }),
      lists: [
        T('boat', 'bfcatches', 'Catches', 'catch', 'catches {}', "doesn't catch {}", N('tuna|squid|mackerel|sardines|snapper|anchovies|garfish|grouper|mullet|octopus')),
        list('bfpainted', 'On the bow', 'picture on the bow', 'wears {} on its bow', 'doesn\'t wear {} on its bow', ['Big eyes', 'Dragon = a dragon', 'Wide smile = a wide smile', 'Golden sun = a golden sun', 'Pointed teeth',
          'Flying fish = a flying fish', 'Crown = a crown', 'Moustache = a moustache', 'Parrot = a parrot', 'Rainbow = a rainbow'], 'the boat with {} on its bow'),
        T('boat', 'bfrests', 'Rests beside', 'resting place', 'rests beside {}', "doesn't rest beside {}", A('palm tree|net shed|wooden jetty|big rock|beach cafe|row of baskets|driftwood log|sleeping dog|surf shack|stone wall')),
      ] }));

    S.push(story({ id: 'floatingshops', group: G2, title: 'The Floating Shops', personName: 'Shop', entity: 'shop', entities: 'shops', copula: 'is', ownNames: true,
      names: ['Bobbing Basket', 'Crafty Crate', 'Drifting Pantry', 'Everything Afloat', 'Friendly Frog', 'Lotus Stores', 'Mister Paddle', 'Open Hatch', 'Rainy Day Supplies', 'Water Lily'],
      intro: n => `${Cap(WORDS[n])} little shops float on a great lake in Cambodia, and the customers all arrive by boat.`,
      anchor: count({ id: 'shopwindows', name: 'Opens', noun: 'opening time', start: 330, step: 30, fmt: TIME, say: TIME, who: 'opens at {}', neg: "doesn't open at {}", less: 'opens earlier than', more: 'opens later than', by: d => `opens ${d} minutes later than`, subj: 'the shop that opens at {}' }),
      lists: [
        T('shop', 'fssells', 'Sells', 'goods', 'sells {}', "doesn't sell {}", N('noodles|fishing nets|school books|batteries|soap|ice lollies|flip-flops|saucepans|pineapples|rope')),
        list('fsflag', 'Calls with', 'way to call customers', 'calls customers with {}', 'doesn\'t call customers with {}', ['Duck call = a duck call', 'Tin drum = a tin drum', 'Bicycle horn = a bicycle horn', 'Bad singing', 'Big gong = a big gong',
          'Cowbell = a cowbell', 'Loud whistle = a loud whistle', 'Megaphone = a megaphone', 'Trumpet = a trumpet', 'Talking parrot = a talking parrot'], 'the shop that calls customers with {}'),
        T('shop', 'fsfloats', 'Floats beside', 'neighbour', 'floats beside {}', "doesn't float beside {}", A('bakery|clinic|petrol pump|vegetable raft|cafe|boat builder|barber|fish farm|library|football pitch')),
      ] }));

    S.push(story({ id: 'balicarvers', group: G2, title: 'The Wood Carvers of Bali', personName: 'Carver', entity: 'carver', entities: 'carvers',
      intro: n => `${Cap(WORDS[n])} carvers sat in the shade at a workshop in Bali, turning blocks of wood into smooth, round animals.`,
      anchor: C('woodenanimals', 'Animals', 2, 1, 'finished', "didn't finish", 'animals', 'animal'),
      lists: [
        list('bcbest', 'Best animal', 'best animal', 'liked {} best', "didn't like {} best", A('sleepy owl|fat frog|stretching cat|turtle|elephant|whale|long-necked heron|curled-up gecko|hippo|rabbit')),
        list('bcsold', 'Sold to', 'customer', 'sold work to {}', "didn't sell work to {}", A('hotel|toy shop|museum|film company|teacher|restaurant|honeymoon couple|sailor|gallery|vet')),
        list('bcpolished', 'Polished with', 'polishing thing', 'polished wood with {}', "didn't polish wood with {}", A('banana leaf|old sock|soft brush|sandpaper block|sponge|silk scarf|lump of beeswax|woolly glove|handkerchief|coconut husk')),
      ] }));

    S.push(story({ id: 'pepperfarmers', group: G2, title: 'The Pepper Farmers of Kampot', personName: 'Farmer', entity: 'farmer', entities: 'farmers',
      intro: n => `${Cap(WORDS[n])} farmers picked peppercorns at Kampot in Cambodia, trying very hard not to sneeze.`,
      anchor: C('pepperbaskets', 'Baskets', 10, 10, 'filled', "didn't fill", 'baskets', 'basket'),
      lists: [
        list('pfwore', 'Dried pepper on', 'drying place', 'dried pepper on {}', 'didn\'t dry pepper on {}', ['Old bed sheet = an old bed sheet', 'Shed roof = a shed roof', 'Trampoline = a trampoline', 'Ping-pong table = a ping-pong table', 'Front step = a front step',
          'Fishing net = a fishing net', 'Picnic rug = a picnic rug', 'Tractor bonnet = a tractor bonnet', 'Hammock = a hammock', 'Garden bench = a garden bench']),
        list('pfsneezed', 'Sneezed like', 'sneeze', 'sneezed like {}', "didn't sneeze like {}", A('trumpet|mouse|popping balloon|steam train|kitten|elephant|whistle|firework|foghorn|squeaky toy')),
        list('pfgrew', 'Also planted', 'other crop', 'planted {}', "didn't plant {}", N('mangoes|ginger|coconuts|limes|pumpkins|chillies|durians|sugar cane|lemongrass|peanuts')),
      ] }));

    S.push(story({ id: 'noodlecarts', group: G2, title: 'The Noodle Carts of Phnom Penh', personName: 'Cook', entity: 'cook', entities: 'cooks',
      intro: n => `${Cap(WORDS[n])} cooks wheeled their noodle carts through Phnom Penh in Cambodia, just in time for breakfast.`,
      anchor: C('noodlebowls', 'Bowls', 10, 10, 'served', "didn't serve", 'bowls', 'bowl'),
      lists: [
        list('ncadded', 'Added', 'topping', 'added {}', "didn't add {}", N('bean sprouts|crispy garlic|fresh mint|spring onions|fish balls|lime juice|basil leaves|chilli sauce|roast duck|peanuts')),
        list('ncparked', 'Parked beside', 'parking place', 'parked beside {}', "didn't park beside {}", A('flower stall|bus stop|fountain|bank|school gate|riverside bench|tailor shop|tall tree|post office|cinema')),
        list('ncrang', 'Called customers with', 'signal', 'called customers with {}', "didn't call customers with {}", A('bell|bicycle horn|wooden clacker|loud song|whistle|drum|gong|saucepan lid|tambourine|megaphone')),
      ] }));

    return S;
  }
  // Case-number codes for these stories. FIXED FOREVER once published, like the ones in themes.js and the other packs: never change or reuse one.
  const CODES = { transsiberian: '9C', baikalskating: '9D', baikalseals: '9E', steppepicnic: '9F', nestingdolls: '9G', kamchatkavolcanoes: '9H', volgaboats: '9J', moscowpancakes: '9K', sleeperattendants: '9M', moscowsnow: '9N',
    balisurfing: '9P', balirice: '9Q', balikites: '9R', bambootrain: '9S', mekongdolphins: '9T', balifishingboats: '9V', floatingshops: '9W', balicarvers: '9X', pepperfarmers: '9Y', noodlecarts: '9Z' };
  const api = { build, CODES };
  if (typeof module !== 'undefined' && module.exports) module.exports = api; else { root.LPPack21 = api; if (root.LPThemes && root.LPThemes.addPack) root.LPThemes.addPack(build(root.LPThemes.NAMES), CODES); }
}
LPPack21Factory(typeof self !== 'undefined' ? self : this);
