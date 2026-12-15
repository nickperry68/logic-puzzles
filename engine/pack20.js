/* Children's pack 20 (15 Dec 2026): polar and extreme places - Antarctica; the Arctic; deserts; caves and the deep sea; on the move. The last
 * pack of the 1,000.
 * Same shape as engine/pack19.js. Outlines: project doc claude/children-pack-20-outlines.md.
 * In each group five stories have children in them (usual names) and five are about the place: invented stations, walruses, caverns and
 * ships with their own names, or grown-ups at work. Nothing real is measured or put in order; no clue may ever depend on knowing a fact.
 * Settings: real places by name (Svalbard, the Atacama, the Namib, the Sahara, Arizona, Utah). v53 put the names back in: Nick, 15 Dec 2026,
 * doesn't want places left out because of something in the news. Arctic stories are about science and visitors.
 * Real animals stay where they live: penguins only in the south; walruses, foxes, reindeer and puffins only in the north. Visitors keep their
 * distance from wildlife. Nothing frightening: nobody is lost, trapped or in the dark without a light; no animal rides.
 * Not repeated: pack 3 (Polar Explorers Day), pack 5 (northern lights lodge), pack 6 (penguin colony, glaciers, Antarctic ship crew, salt
 * flats, observatories), pack 7 (ice hotel), pack 9 (desert camp, dunes, oases, rangers), packs 8, 13, 14, 15 and 16 (cave visits).
 * A story about things brings its own invented names (ownNames) and gives every list and the ordering a subj, so a clue never says
 * "the iceberg who".
 * An item is 'Grid name = how it reads in a clue'. N() leaves it as the grid name in lower case; A() puts "a" or "an" in front.
 * Wording: in one story the ordering and every list start with a different verb; no list sentence has "the", "it" or "them" before the item, or
 * its own noun between the verb and the item; in an ordering sentence the number comes straight after a one-word verb; counts never start
 * at 1. No n-tilde, no accents.
 * Case codes: digit then letter (never I, L, O or U), carrying on from pack 19: 6W onwards.
 * Improved 15 Dec 2026 (claude/childrens-stories-checkup.md): weak lists replaced, a few orderings changed. List ids, titles and codes are unchanged,
 * so an old case number opens the same answer pattern in new words.
 */
// a named function, like the engine and themes, so index.html can hand the same code to its background worker
function LPPack20Factory(root) {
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
    const story = o => Object.assign({ k: 4, italics: true, pack: 'Children 20', entity: 'child', entities: 'children', copula: 'was' }, o, { cats: [people(o.personName || 'Child', o.names, o.ownNames)].concat(o.lists) });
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

    // ---------- Antarctica (1-10) ----------
    const G1 = 'Antarctica';

    S.push(story({ id: 'icelanding', group: G1, title: 'The First Step on the Ice',
      intro: n => `${childN(n)} on a family voyage stepped off a little rubber boat and stood on Antarctica for the very first time.`,
      anchor: C('landingseals', 'Seals', 2, 1, 'counted', "didn't count", 'seals', 'seal'),
      lists: [
        list('ilcelebrated', 'Celebrated with', 'celebration', 'celebrated with {}', "didn't celebrate with {}", A('star jump|loud cheer|silly dance|snow angel|cartwheel|group hug|deep bow|song|handstand|round of applause')),
        list('ilhat', 'First words', 'first words', 'said {} on the ice', 'didn\'t say {} on the ice', ['Chilly = "chilly"', 'Hello penguins = "hello penguins"', 'Where\'s my tea = "where\'s my tea"', 'We made it = "we made it"', 'Is this it = "is this it"',
          'Wow = "wow"', 'Don\'t slip = "don\'t slip"', 'My nose is cold = "my nose is cold"', 'It squeaks = "it squeaks"', 'Big fridge = "big fridge"']),
        list('ilspotted', 'Also spotted', 'sight', 'also spotted {}', "didn't also spot {}", A('gentoo penguin|whale|giant iceberg|storm petrel|research hut|sailing yacht|tern|flag|glacier|rainbow')),
      ] }));

    S.push(story({ id: 'bergwatch', group: G1, title: 'The Iceberg Spotters',
      intro: n => `${childN(n)} stood on the deck of a ship near Antarctica, deciding what all the drifting icebergs looked like.`,
      anchor: C('bergsseen', 'Icebergs', 3, 1, 'sketched', "didn't sketch", 'icebergs', 'iceberg'),
      lists: [
        list('bwthought', 'Looked like', 'iceberg shape', 'thought of {}', "didn't think of {}", A('castle|sleeping cat|wedding cake|shark fin|top hat|grand piano|sofa|swan|teapot|crocodile')),
        list('bwleaned', 'Leaned on', 'spot on deck', 'leaned on {}', "didn't lean on {}", A('ship\'s rail|lifeboat|coil of rope|wooden chest|flagpole|porthole|life ring|steep ladder|anchor winch|cabin door')),
        list('bwsipped', 'Sipped', 'hot drink', 'sipped {}', "didn't sip {}", N('cocoa|mint tea|hot milk|chicken soup|lemon tea|malted milk|hot blackcurrant|ginger tea|tomato soup|warm apple juice')),
      ] }));

    S.push(story({ id: 'southpost', group: G1, title: 'The Post Office at the Bottom of the World',
      intro: n => `${childN(n)} called at a tiny wooden post office in Antarctica, where the letters take weeks and weeks to get home.`,
      anchor: C('southcards', 'Postcards', 2, 1, 'posted', "didn't post", 'postcards', 'postcard'),
      lists: [
        list('spstamp', 'Stamp', 'stamp', 'chose {} stamp', "didn't choose {} stamp", A('penguin|ship|seal|compass|whale|snowflake|iceberg|map|tent|albatross')),
        list('spwrote', 'Wrote to', 'person', 'wrote to {}', "didn't write to {}", A('grandpa|best friend|teacher|neighbour|cousin|football coach|pen pal|librarian|aunt|school cook')),
        list('spmentioned', 'Mentioned', 'thing mentioned', 'mentioned {}', "didn't mention {}", N('cold toes|snowballs|wobbly boats|fish pie|late sunshine|seasick uncles|frozen eyelashes|odd socks|fishy smells|lost mittens')),
      ] }));

    S.push(story({ id: 'polarkit', group: G1, title: 'The Polar Kit Room',
      intro: n => `${childN(n)} got ready for a trip ashore in Antarctica, pulling on so many clothes that they could hardly bend their knees.`,
      anchor: C('kitlayers', 'Layers', 4, 1, 'wore', "didn't wear", 'layers', 'layer'),
      lists: [
        list('pkcoat', 'Needed help with', 'tricky thing', 'needed help with {}', 'didn\'t need help with {}', ['Zip = a zip', 'Sleeve = a sleeve', 'Buckle = a buckle', 'Bootlace = a bootlace', 'Mitten = a mitten',
          'Snow trousers', 'Hat strap = a hat strap', 'Top button = a top button', 'Rucksack = a rucksack', 'Belt = a belt']),
        list('pkmislaid', 'Mislaid', 'lost thing', 'mislaid {}', "didn't mislay {}", A('left boot|glove|scarf|Goggles = some goggles|thick sock|hood|lip balm|camera|badge|neck warmer')),
        list('pkwaddled', 'Walked like', 'walk', 'walked like {}', "didn't walk like {}", A('penguin|robot|snowman|teddy bear|duck|astronaut|giant crab|wardrobe|tortoise|stuffed cushion')),
      ] }));

    S.push(story({ id: 'icecamp', group: G1, title: 'The Night on the Ice',
      intro: n => `${childN(n)} camped for one night on the snow in Antarctica with their families and a guide, behind walls they had built themselves.`,
      anchor: C('snowblocks', 'Snow blocks', 10, 10, 'stacked', "didn't stack", 'snow blocks', 'snow block'),
      lists: [
        list('icbag', 'Sleeping bag', 'sleeping bag', 'chose {} sleeping bag', "didn't choose {} sleeping bag", A('orange|stripy|puffy|green|starry|silver|tartan|furry|purple|enormous')),
        list('icdreamed', 'Dreamed about', 'dream', 'dreamed about {}', "didn't dream about {}", N('hot beaches|flying whales|roast dinners|talking seals|palm trees|warm baths|dancing snowmen|school|ice skating|giant pancakes')),
        list('icheard', 'Heard', 'night sound', 'heard {}', "didn't hear {}", A('snoring dad|creaking glacier|splash|flapping tent|distant penguin|puff of wind|giggle|snorting seal|yawn|rustling wrapper')),
      ] }));

    S.push(story({ id: 'southstations', group: G1, title: 'The Research Stations', personName: 'Station', entity: 'station', entities: 'stations', copula: 'is', ownNames: true,
      names: ['Blizzard Point', 'Compass Station', 'Frostholm', 'Halfway Station', 'Last Lamp', 'Midsummer Station', 'Petrel Point', 'Snug Harbour', 'Tern Station', 'Whiteout House'],
      intro: n => `${Cap(WORDS[n])} research stations stand far apart on the Antarctic ice, raised up on legs to keep them clear of the snow.`,
      anchor: H('stationlabs', 'Laboratories', 2, 'laboratories', 'laboratory', 'the station with {} laboratories'),
      lists: [
        list('rspainted', 'Contest in', 'yearly contest', 'holds contests in {}', 'doesn\'t hold contests in {}', ['Snowman building', 'Beard growing', 'Table tennis', 'Pudding racing', 'Joke telling',
          'Sledge pulling', 'Yodelling', 'Sock darning', 'Pancake tossing', 'Impressions'], 'the station that holds contests in {}'),
        T('station', 'rsstudies', 'Studies', 'subject', 'studies {}', "doesn't study {}", N('penguins|old ice|clouds|stars|seaweed|krill|snowflakes|whale songs|moss|earthquakes')),
        T('station', 'rsboasts', 'Boasts', 'comfort', 'boasts {}', "doesn't boast {}", A('sauna|library|music room|dartboard|film room|climbing wall|greenhouse|bakery|snooker room|pizza oven')),
      ] }));

    S.push(story({ id: 'namedbergs', group: G1, title: 'The Great Icebergs', personName: 'Iceberg', entity: 'iceberg', entities: 'icebergs', copula: 'is', ownNames: true,
      names: ['Alabaster', 'Behemoth', 'Crystal', 'Drifter', 'Everlasting', 'Frosty Maurice', 'Glimmer', 'Lumpy', 'Mint Imperial', 'Sugarloaf'],
      intro: n => `${Cap(WORDS[n])} enormous icebergs drift around Antarctica, so big that the scientists have given them names.`,
      anchor: count({ id: 'bergarches', name: 'Height', noun: 'height', start: 30, step: 10, fmt: v => v + ' m', who: 'rises {} metres', neg: "doesn't rise {} metres", less: 'is lower than', more: 'is higher than',
        by: d => `is ${d} metres higher than`, subj: 'the iceberg that rises {} metres' }),
      lists: [
        T('iceberg', 'nbcarries', 'Carries', 'passengers', 'carries {}', "doesn't carry {}", N('Chinstraps = chinstrap penguins|sleepy seals|terns|petrels|Weather mast = a weather mast|Emperors = emperor penguins|skuas|Flag = a flag|Lone boulder = a lone boulder|Snowman = a snowman')),
        T('iceberg', 'nbshines', 'Shines', 'colour', 'shines {} at dusk', "doesn't shine {} at dusk", N('pink|gold|violet|turquoise|orange|silver|green|lilac|pearly white|deep blue')),
        T('iceberg', 'nbsounds', 'Sounds like', 'sound', 'creaks like {}', "doesn't creak like {}", A('old door|rocking chair|wooden ship|leather shoe|garden gate|stiff drawer|bed|violin|rusty hinge|loose floorboard')),
      ] }));

    S.push(story({ id: 'stationcooks', group: G1, title: 'The Station Cooks', personName: 'Cook', entity: 'cook', entities: 'cooks',
      intro: n => `${Cap(WORDS[n])} cooks kept everyone well fed at a research station in Antarctica, where the nearest shop is a very long way away.`,
      anchor: C('stationloaves', 'Loaves', 10, 10, 'baked', "didn't bake", 'loaves', 'loaf'),
      lists: [
        list('scran', 'Ran out of', 'thing run out of', 'ran out of {}', "didn't run out of {}", N('onions|eggs|chocolate|cheese|lemons|custard powder|ketchup|raisins|bananas|mustard')),
        list('scserved', 'Friday treat', 'weekly treat', 'served {} on Fridays', "didn't serve {} on Fridays", N('pizza|fish and chips|curry|pancakes|apple pie|tacos|burgers|trifle|noodles|doughnuts')),
        list('scgrew', 'Grew indoors', 'plant', 'grew {} under a lamp', "didn't grow {} under a lamp", N('basil|lettuce|radishes|cress|strawberries|chives|tomatoes|spinach|mint|peppers')),
      ] }));

    S.push(story({ id: 'penguincounters', group: G1, title: 'The Penguin Counters', personName: 'Scientist', entity: 'scientist', entities: 'scientists',
      intro: n => `${Cap(WORDS[n])} scientists spent the summer in Antarctica counting fluffy grey penguin chicks, starting again whenever one of them waddled off.`,
      anchor: C('greychicks', 'Chicks', 10, 10, 'counted', "didn't count", 'chicks', 'chick'),
      lists: [
        list('pcsat', 'Sat on', 'seat', 'sat on {}', "didn't sit on {}", A('flat rock|upturned bucket|folding chair|snow bank|equipment box|sledge|rolled-up mat|rucksack|camping stool|fuel drum')),
        list('pclost', 'Pecked by a penguin', 'thing pecked', 'rescued {} from a nosy penguin', "didn't rescue {} from a nosy penguin", A('pencil|bootlace|notebook|glove|sandwich|tripod|bobble hat|tape measure|flask|zip')),
        list('pcjacket', 'Mistaken for', 'thing a penguin took them for', 'was mistaken for {}', 'wasn\'t mistaken for {}', ['Big penguin = a big penguin', 'Slide = a slide', 'Lighthouse = a lighthouse', 'Snowman = a snowman', 'Tree = a tree',
          'Statue = a statue', 'Windbreak = a windbreak', 'Seal = a seal', 'Tent = a tent', 'Giant egg = a giant egg']),
      ] }));

    S.push(story({ id: 'icedrillers', group: G1, title: 'The Ice Core Drillers', personName: 'Driller', entity: 'driller', entities: 'drillers',
      intro: n => `${Cap(WORDS[n])} drillers in Antarctica brought up long sticks of very old ice, with tiny bubbles of ancient air trapped inside.`,
      anchor: count({ id: 'icecores', name: 'Depth', noun: 'depth', start: 100, step: 50, fmt: v => v + ' m', who: 'reached {} metres down', neg: "didn't reach {} metres down", less: 'stopped higher up than', more: 'drilled deeper than', by: d => `drilled ${d} metres deeper than` }),
      lists: [
        list('idwarmed', 'Warmed up with', 'warm thing', 'warmed up with {}', "didn't warm up with {}", N('hot noodles|star jumps|onion soup|Hot-water bottle = a hot-water bottle|porridge|strong tea|Brisk jog = a brisk jog|baked beans|Woolly blanket = a woolly blanket|hot chocolate')),
        list('idwrapped', 'Wrapped ice in', 'wrapping', 'wrapped ice in {}', "didn't wrap ice in {}", N('foil|bubble wrap|plastic sheets|old newspapers|towels|canvas|paper sacks|felt|netting|sailcloth')),
        list('idlistened', 'Listened to', 'thing listened to', 'listened to {}', "didn't listen to {}", A('jazz record|football match|detective story|opera|quiz|comedy show|choir|steel band|sea shanty|ship forecast')),
      ] }));

    // ---------- The Arctic (11-20) ----------
    const G2 = 'The Arctic';

    S.push(story({ id: 'midnightsun', group: G2, title: 'The Midnight Sun',
      intro: n => `${childN(n)} stayed on Svalbard, far up in the Arctic, in summer, where the sun shines all night and nobody wants to go to bed.`,
      anchor: C('midnightyawns', 'Yawns', 2, 1, 'gave', "didn't give", 'yawns', 'yawn'),
      lists: [
        list('msplayed', 'At midnight', 'midnight activity', 'tried {} at midnight', "didn't try {} at midnight", N('football|kite flying|fishing|sunbathing|hopscotch|bike riding|painting|birdwatching|gardening|skipping')),
        list('mscovered', 'Window covered with', 'window cover', 'blocked out sunshine with {}', "didn't block out sunshine with {}", A('thick curtain|blanket|cardboard box|beach towel|big poster|mattress|sheet of foil|black umbrella|dressing gown|folding screen')),
        list('mssnacked', 'Snack', 'midnight snack', 'nibbled {}', "didn't nibble {}", A('cheese cracker|cinnamon bun|Cloudberries = cloudberries|jam pancake|oatcake|Popcorn = popcorn|banana|Rye bread = rye bread|waffle|Raisins = raisins')),
      ] }));

    S.push(story({ id: 'tundrawalk', group: G2, title: 'The Tundra Walk',
      intro: n => `${childN(n)} went walking on the Svalbard tundra in summer with a guide, where the tallest plants only come up to your ankles.`,
      anchor: C('tundrareindeer', 'Reindeer', 2, 1, 'spotted', "didn't spot", 'reindeer', 'reindeer'),
      lists: [
        list('twfound', 'Found', 'find', 'found {}', "didn't find {}", A('antler|feather|footprint|tuft of wool|tiny willow|mushroom|smooth pebble|old bottle|clump of moss|fox trail')),
        list('twboots', 'Reindeer sniffed', 'thing a reindeer sniffed', 'had {} sniffed by a reindeer', 'didn\'t have {} sniffed by a reindeer', ['Rucksack = a rucksack', 'Bobble hat = a bobble hat', 'Flapjack = a flapjack', 'Notebook = a notebook', 'Glove = a glove',
          'Sock = a sock', 'Map = a map', 'Flask = a flask', 'Ponytail = a ponytail', 'Camera = a camera']),
        list('twtrod', 'Rested beside', 'resting place', 'rested beside {}', "didn't rest beside {}", A('boulder|stream|snow patch|wooden hut|bog pool|signpost|cairn|grassy bank|empty sledge|lake')),
      ] }));

    S.push(story({ id: 'birdcliffs', group: G2, title: 'The Seabird Cliffs',
      intro: n => `${childN(n)} took a boat along a towering Arctic cliff where thousands of seabirds nest on ledges, all shouting at once.`,
      anchor: C('clifflaps', 'Puffins', 10, 10, 'counted', "didn't count", 'puffins', 'puffin'),
      lists: [
        list('bcheld', 'Earplugs', 'ear cover', 'covered both ears with {}', "didn't cover both ears with {}", N('mittens|earmuffs|Scarf = a scarf|Hood = a hood|cotton wool|hands|Bobble hat = a bobble hat|cushions|Jumper = a jumper|headphones')),
        list('bcadmired', 'Favourite bird', 'favourite bird', 'liked {} best', "didn't like {} best", A('guillemot|fulmar|kittiwake|razorbill|little auk|ivory gull|Arctic tern = an Arctic tern|eider duck|goose|skua')),
        list('bcphoto', 'Photographed', 'photo', 'photographed {}', "didn't photograph {}", A('fluffy chick|speckled egg|waterfall|rainbow|sea arch|splashy landing|pair of beaks|nosy seal|crowded ledge|passing whale')),
      ] }));

    S.push(story({ id: 'fossilbeach', group: G2, title: 'The Arctic Fossil Beach',
      intro: n => `${childN(n)} hunted for fossils on a stony beach on Svalbard, finding leaves that fell when the far north was warm and covered in forest.`,
      anchor: C('arcticfossils', 'Fossils', 2, 1, 'found', "didn't find", 'fossils', 'fossil'),
      lists: [
        list('fbbest', 'Best fossil', 'best fossil', 'treasured {}', "didn't treasure {}", A('round leaf|fern|pine cone|twig|snail shell|seed pod|sea urchin|stem|acorn cup|strip of bark')),
        list('fbwrapped', 'Carried in', 'container', 'carried treasures in {}', "didn't carry treasures in {}", A('egg box|sock|lunchbox|bucket|woolly hat|paper bag|biscuit tin|jam jar|saucepan|pillowcase')),
        list('fbused', 'Tool', 'tool', 'used {}', "didn't use {}", A('trowel|paintbrush|magnifying glass|teaspoon|toothbrush|rake|small hammer|sieve|garden fork|wooden stick')),
      ] }));

    S.push(story({ id: 'polarnight', group: G2, title: 'The Midwinter Lantern Walk',
      intro: n => `${childN(n)} walked through an Arctic village with glowing paper lanterns in midwinter, when the sun doesn't come up at all.`,
      anchor: C('paperlanterns', 'Lanterns', 2, 1, 'made', "didn't make", 'lanterns', 'lantern'),
      lists: [
        list('pnshape', 'Lantern shape', 'lantern shape', 'carried {} lantern', "didn't carry {} lantern", ['Star', 'Fish', 'Moon', 'Whale', 'House', 'Boat', 'Owl', 'Snowflake', 'Fox', 'Rocket'].map(x => `${x} = ${/^[AEIOU]/.test(x) ? 'an' : 'a'} ${x.toLowerCase()}-shaped`)),
        list('pnhummed', 'Sang', 'song', 'sang {}', "didn't sing {}", A('lullaby|snow song|marching tune|silly rhyme|folk song|sea shanty|counting song|pop song|round|skating song')),
        list('pnsipped', 'Drank', 'hot drink', 'drank {}', "didn't drink {}", N('cocoa|blueberry soup|hot milk|fruit tea|hot lemon|spiced juice|apple tea|hot blackcurrant|ginger cordial|tomato soup')),
      ] }));

    S.push(story({ id: 'fjordhuts', group: G2, title: 'The Arctic Cabins', personName: 'Cabin', entity: 'cabin', entities: 'cabins', copula: 'is', ownNames: true,
      names: ['Bearberry', 'Cloudberry', 'Driftwood', 'Fox Tail', 'Guillemot', 'Lamplight', 'Northern Star', 'Old Faithful', 'Stovepipe', 'Windowpane'],
      intro: n => `${Cap(WORDS[n])} little wooden cabins stand along an icy shore on Svalbard, always unlocked for anyone who needs a warm place to rest.`,
      anchor: H('cabinbunks', 'Bunks', 2, 'bunks', 'bunk', 'the cabin with {} bunks'),
      lists: [
        T('cabin', 'acstocked', 'Cupboard full of', 'food', 'stores {}', "doesn't store {}", N('biscuits|tinned soup|pancake mix|dried fruit|oats|cocoa powder|sardines|rice|crackers|honey')),
        list('acdoor', 'Notes about', 'note on the wall', 'displays notes about {}', 'doesn\'t display notes about {}', ['Lost sock = a lost sock', 'Best soup = the best soup', 'Midnight walrus = a midnight walrus', 'Loud snorer = a loud snorer', 'Burnt pancake = a burnt pancake',
          'Polite fox = a polite fox', 'Wobbly table = a wobbly table', 'Snowball fight = a snowball fight', 'Missing spoon = a missing spoon', 'Frozen boot = a frozen boot'], 'the cabin that displays notes about {}'),
        T('cabin', 'acoverlooks', 'Overlooks', 'view', 'overlooks {}', "doesn't overlook {}", A('glacier|fjord|bird cliff|frozen lake|walrus beach|snowy valley|small harbour|row of peaks|river mouth|sea stack')),
      ] }));

    S.push(story({ id: 'walruses', group: G2, title: 'The Walruses on the Beach', personName: 'Walrus', entity: 'walrus', entities: 'walruses', copula: 'is', ownNames: true,
      names: ['Admiral', 'Blubberton', 'Colonel Whiskers', 'Dozy', 'Grumbleguts', 'Humphrey', 'Lady Flump', 'Marmaduke', 'Snorty', 'Tuskerella'],
      intro: n => `${Cap(WORDS[n])} walruses lie in a heap on an Arctic beach, grunting, scratching and trying to get comfortable.`,
      anchor: H('walrusrocks', 'Favourite rocks', 2, 'favourite rocks', 'favourite rock', 'the walrus with {} favourite rocks'),
      lists: [
        T('walrus', 'wasnores', 'Snores like', 'snore', 'snores like {}', "doesn't snore like {}", A('tractor|tuba|foghorn|rusty saw|motorbike|bassoon|steam train|coffee grinder|far-off storm|rolling drum')),
        T('walrus', 'waloves', 'Loves', 'treat', 'loves {}', "doesn't love {}", N('clams|sea snails|mussels|crabs|cockles|shrimps|sea cucumbers|soft worms|whelks|scallops')),
        T('walrus', 'wasleeps', 'Sleeps beside', 'sleeping place', 'sleeps beside {}', "doesn't sleep beside {}", A('driftwood log|rock pool|patch of seaweed|old fishing net|heap of shells|shingle bank|ice floe|wooden buoy|stream|grumpy seal')),
      ] }));

    S.push(story({ id: 'weatherballoons', group: G2, title: 'The Weather Balloon Launchers', personName: 'Forecaster', entity: 'forecaster', entities: 'forecasters',
      intro: n => `${Cap(WORDS[n])} forecasters on Svalbard sent big white balloons up into the sky to find out what the weather was going to do.`,
      anchor: C('skyballoons', 'Balloons', 3, 1, 'launched', "didn't launch", 'balloons', 'balloon'),
      lists: [
        list('wbpredicted', 'Predicted', 'forecast', 'predicted {}', "didn't predict {}", N('thick fog|clear skies|light snow|strong winds|freezing rain|sunshine|hailstones|low cloud|Hard frost = a hard frost|Thaw = a thaw')),
        list('wbchased', 'Blew away', 'thing blown away', 'chased {}', "didn't chase {}", A('woolly hat|clipboard|scarf|plastic cup|umbrella|glove|weather map|sandwich bag|hood|newspaper')),
        list('wbkept', 'In the office', 'thing in the office', 'kept {} in an office', "didn't keep {} in an office", A('goldfish|cactus|rubber plant|toy penguin|snow globe|parrot|hamster|stick insect|potted fern|tortoise')),
      ] }));

    S.push(story({ id: 'snowscientists', group: G2, title: 'The Snow Scientists', personName: 'Scientist', entity: 'scientist', entities: 'scientists',
      intro: n => `${Cap(WORDS[n])} scientists in the far north studied snowflakes under a microscope, working quickly before they melted.`,
      anchor: C('flakesdrawn', 'Snowflakes', 10, 10, 'drew', "didn't draw", 'snowflakes', 'snowflake'),
      lists: [
        list('sscaught', 'Caught them on', 'snowflake catcher', 'caught flakes on {}', "didn't catch flakes on {}", A('black cloth|velvet glove|metal spoon|dark scarf|cold mirror|tin lid|sleeve|paintbrush|sheet of card|baking tray')),
        list('ssfavourite', 'Best shape', 'best shape', 'liked {} best', "didn't like {} best", A('star|feather|needle|hexagon|wheel|fern|column|button|flower|lace collar')),
        list('ssstore', 'Work place', 'work place', 'worked in {}', "didn't work in {}", A('chilly attic|unheated shed|tent|parked van|wooden porch|snow shelter|garage|windy doorway|boathouse|cellar')),
      ] }));

    S.push(story({ id: 'arcticgardeners', group: G2, title: 'The Arctic Gardeners', personName: 'Gardener', entity: 'gardener', entities: 'gardeners',
      intro: n => `${Cap(WORDS[n])} gardeners grew fresh vegetables in a warm, bright dome in a snowy town on Svalbard.`,
      anchor: C('domelettuces', 'Lettuces', 10, 10, 'picked', "didn't pick", 'lettuces', 'lettuce'),
      lists: [
        list('agtalked', 'Talked to', 'plant', 'talked to {}', "didn't talk to {}", N('tomatoes|pea plants|courgettes|herbs|carrots|strawberries|beans|radishes|chillies|cucumbers')),
        list('agwater', 'Played', 'music for the plants', 'played {} to the plants', 'didn\'t play {} to the plants', ['Piano tunes', 'Whale song', 'Football results', 'Brass bands', 'Opera',
          'Bedtime stories', 'Weather reports', 'Drum solos', 'Birdsong', 'Quiz shows']),
        list('agsupplied', 'Delivered to', 'customer', 'delivered to {}', "didn't deliver to {}", A('village school|hotel|weather station|cafe|ship|hospital|research team|bakery|museum|airport')),
      ] }));

    // ---------- Deserts (21-30) ----------
    const G3 = 'Deserts';

    S.push(story({ id: 'desertstars', group: G3, title: 'The Desert Stargazers',
      intro: n => `${childN(n)} lay on their backs in the Atacama Desert in Chile, where the night sky is so clear that there seem to be more stars than dark.`,
      anchor: C('shootingstars', 'Shooting stars', 2, 1, 'saw', "didn't see", 'shooting stars', 'shooting star'),
      lists: [
        list('dslay', 'Lay on', 'resting place', 'lay on {}', "didn't lie on {}", A('picnic rug|sun lounger|car roof|yoga mat|deckchair|flat rock|air bed|pile of cushions|hammock|sleeping bag')),
        list('dsinvented', 'Star pattern', 'made-up star pattern', 'pointed out {}', "didn't point out {}", A('flying pig|giant sock|wobbly chair|sausage dog|soup spoon|dancing frog|lost shoe|pirate hat|happy snail|broken umbrella')),
        list('dswrapped', 'Wrapped in', 'cover', 'wrapped up in {}', "didn't wrap up in {}", A('patchwork quilt|poncho|fleece|big shawl|woolly jumper|stripy blanket|dressing gown|padded coat|long cardigan|beach towel')),
      ] }));

    S.push(story({ id: 'cactusgarden', group: G3, title: 'The Cactus Garden',
      intro: n => `${childN(n)} explored a garden full of prickly plants in the Arizona desert, keeping their elbows well tucked in.`,
      anchor: C('cactusflowers', 'Cactus flowers', 2, 1, 'smelled', "didn't smell", 'flowers', 'flower'),
      lists: [
        list('cgnamed', 'Cactus looked like', 'cactus shape', 'thought of {}', "didn't think of {}", A('hedgehog|candlestick|old man|green balloon|pincushion|pipe organ|rabbit|waving hand|pineapple|lighthouse')),
        list('cgspotted', 'Spotted', 'wildlife', 'spotted {}', "didn't spot {}", A('lizard|hummingbird|tortoise|woodpecker|beetle|ground squirrel|butterfly|roadrunner|tiny owl|grasshopper')),
        list('cgcooled', 'Cooled down with', 'cold treat', 'cooled down with {}', "didn't cool down with {}", A('ice lolly|paper fan|wet flannel|lemon sorbet|Iced tea = iced tea|melon slice|water pistol|milkshake|mango smoothie|shady hat')),
      ] }));

    S.push(story({ id: 'namibdune', group: G3, title: 'The Sunrise on the Dune',
      intro: n => `${childN(n)} set off before dawn to climb a huge orange dune in the Namib Desert, in time to watch the sun come up from the top.`,
      anchor: C('dunerests', 'Rests', 2, 1, 'took', "didn't take", 'rests', 'rest'),
      lists: [
        list('nddrew', 'Drew in the sand', 'sand picture', 'drew {} in some sand', "didn't draw {} in some sand", A('smiling sun|spiral|giant foot|fish|maze|heart|star|snake|treasure map|sailing boat')),
        list('ndwatched', 'Tracks made by', 'track maker', 'followed tracks left by {}', "didn't follow tracks left by {}", A('beetle|gecko|oryx|jackal|ostrich|hare|lark|springbok|mongoose|tiny mouse')),
        list('ndbreakfast', 'Breakfast', 'breakfast', 'ate {} for breakfast', "didn't eat {} for breakfast", N('muffins|boiled eggs|porridge|mango slices|toast|cold pancakes|rusks|bananas|cheese rolls|yoghurt')),
      ] }));

    S.push(story({ id: 'desertbloom', group: G3, title: 'The Desert in Flower',
      intro: n => `${childN(n)} visited the Atacama Desert just after rain, when seeds that have been asleep for years burst into flower all at once.`,
      anchor: C('bloompaintings', 'Paintings', 2, 1, 'painted', "didn't paint", 'pictures', 'picture'),
      lists: [
        list('dbfavourite', 'Favourite flower', 'favourite flower', 'liked {} flowers best', "didn't like {} flowers best", N('purple|yellow|white|scarlet|orange|pink|blue|cream|lilac|stripy')),
        list('dbnoticed', 'Visitor to a flower', 'insect', 'noticed {}', "didn't notice {}", A('bumblebee|butterfly|hoverfly|ladybird|hawk moth|honeybee|green beetle|ant|cricket|shield bug')),
        list('dbknelt', 'Knelt on', 'thing knelt on', 'knelt on {}', "didn't kneel on {}", A('cushion|folded coat|newspaper|rucksack|picnic blanket|straw mat|flat stone|rolled towel|plastic bag|big scarf')),
      ] }));

    S.push(story({ id: 'desertnight', group: G3, title: 'The Desert After Dark',
      intro: n => `${childN(n)} went on a torchlit walk in the Sahara with a guide in the cool of the evening, when the desert animals wake up and come out.`,
      anchor: C('desertburrows', 'Burrows', 2, 1, 'noticed', "didn't notice", 'burrows', 'burrow'),
      lists: [
        list('dnglimpsed', 'Glimpsed', 'animal', 'glimpsed {}', "didn't glimpse {}", A('fennec fox|hedgehog|gecko|jumping mouse|eagle owl|porcupine|moth|long-eared hare|sand cat|badger')),
        list('dntorch', 'Whispered', 'whisper', 'whispered {}', 'didn\'t whisper {}', ['Look = "look"', 'What was that = "what was that"', 'After you = "after you"', 'I\'m not scared = "I\'m not scared"', 'Did you hear it = "did you hear it"',
          'Stay close = "stay close"', 'Is it asleep = "is it asleep"', 'Hold my hand = "hold my hand"', 'That\'s my foot = "that\'s my foot"', 'It moved = "it moved"']),
        list('dnwhispered', 'Tiptoed like', 'way of tiptoeing', 'tiptoed like {}', "didn't tiptoe like {}", A('panther|ballerina|ghost|penguin|detective|heron|spy|snowflake|giraffe|fairy')),
      ] }));

    S.push(story({ id: 'rockarches', group: G3, title: 'The Desert Rock Towers', personName: 'Rock', entity: 'rock', entities: 'rocks', copula: 'is', ownNames: true,
      names: ['Anvil Rock', 'Broken Tooth', 'Camel Hump', 'Giant Thumb', 'Keyhole Rock', 'Leaning Larry', 'Mushroom Rock', 'Needle Rock', 'Ragged Crown', 'Sleeping Dog'],
      intro: n => `${Cap(WORDS[n])} strange rocks tower over the red desert of Utah, carved into shape by the wind and the sand.`,
      anchor: count({ id: 'rockstripes', name: 'Height', noun: 'height', start: 20, step: 10, fmt: v => v + ' m', who: 'towers {} metres', neg: "doesn't tower {} metres", less: 'is lower than', more: 'is higher than',
        by: d => `is ${d} metres higher than`, subj: 'the rock that towers {} metres' }),
      lists: [
        T('rock', 'ratnests', 'Home to', 'bird', 'shelters {}', "doesn't shelter {}", A('falcon|pair of ravens|barn owl|swift|kestrel|vulture|white dove|buzzard|eagle|Wren family = a family of wrens')),
        T('rock', 'ratglows', 'Glows', 'colour', 'glows {} at sunset', "doesn't glow {} at sunset", N('crimson|gold|purple|orange|pink|copper|violet|scarlet|bronze|peachy')),
        T('rock', 'ratstands', 'Stands beside', 'neighbour', 'stands beside {}', "doesn't stand beside {}", A('dry riverbed|lone tree|dusty road|deep canyon|clump of cactuses|salt lake|sand dune|railway line|old well|water tower')),
      ] }));

    S.push(story({ id: 'giantcactuses', group: G3, title: 'The Giant Cactuses', personName: 'Cactus', entity: 'cactus', entities: 'cactuses', copula: 'is', ownNames: true,
      names: ['Big Bristle', 'Captain Spike', 'Elbows', 'Grandpa Green', 'Lanky Lou', 'Mister Prickles', 'Old Needles', 'Scratchy', 'Tickles', 'Warty Walter'],
      intro: n => `${Cap(WORDS[n])} giant cactuses have stood in the same corner of Arizona for longer than anyone can remember, holding up their prickly arms.`,
      anchor: H('cactusarms', 'Arms', 2, 'arms', 'arm', 'the cactus with {} arms'),
      lists: [
        T('cactus', 'cshouses', 'Home to', 'animal', 'houses {}', "doesn't house {}", A('tiny owl|woodpecker|wren|bat|lizard|hawk|finch|Bee family = a family of bees|moth|desert mouse')),
        T('cactus', 'csflowers', 'Flowers', 'flowers', 'grows {} flowers', "doesn't grow {} flowers", N('white|yellow|pink|red|orange|cream|purple|crimson|lilac|peach')),
        T('cactus', 'cswears', 'Wears', 'decoration', 'wears {}', "doesn't wear {}", A('straw hat|woolly scarf|string of lights|birthday badge|lost kite|necktie|paper crown|Sunglasses = sunglasses|bell|feather boa')),
      ] }));

    S.push(story({ id: 'telescopeteam', group: G3, title: 'The Desert Telescope Team', personName: 'Astronomer', entity: 'astronomer', entities: 'astronomers',
      intro: n => `${Cap(WORDS[n])} astronomers worked through the night at a giant telescope on a mountain in the Atacama Desert, and slept all day with the curtains shut.`,
      anchor: C('galaxies', 'Galaxies', 10, 10, 'photographed', "didn't photograph", 'galaxies', 'galaxy'),
      lists: [
        list('ttstayed', 'Stayed awake with', 'way to stay awake', 'stayed awake with {}', "didn't stay awake with {}", N('strong coffee|loud music|crossword puzzles|star jumps|cold showers|card games|knitting|singing|peppermints|table tennis')),
        list('ttslept', 'Slept in', 'sleepwear', 'slept in {}', "didn't sleep in {}", N('stripy pyjamas|Nightshirt = a nightshirt|Tracksuit = a tracksuit|bed socks|Eye mask = an eye mask|Poncho = a poncho|long johns|Nightcap = a nightcap|Old jumper = an old jumper|Dressing gown = a dressing gown')),
        list('ttdiscovered', 'Discovered', 'discovery', 'discovered {}', "didn't discover {}", A('comet|quasar|tiny moon|asteroid|dust cloud|ringed planet|nebula|lens smudge|meteor|gas giant')),
      ] }));

    S.push(story({ id: 'saltharvesters', group: G3, title: 'The Desert Salt Harvesters', personName: 'Harvester', entity: 'harvester', entities: 'harvesters',
      intro: n => `${Cap(WORDS[n])} harvesters raked up sparkling salt from shallow desert pools, after the sun had dried up the water.`,
      anchor: C('saltsacks', 'Sacks', 10, 10, 'filled', "didn't fill", 'sacks', 'sack'),
      lists: [
        list('shhat', 'Wrote in salt', 'message in salt', 'wrote {} in salt', 'didn\'t write {} in salt', ['Hello = "hello"', 'Good morning = "good morning"', 'Tea this way = "tea this way"', 'Do not lick = "do not lick"', 'Happy birthday = "happy birthday"',
          'I love salt = "i love salt"', 'Back soon = "back soon"', 'Yum = "yum"', 'Keep out = "keep out"', 'Smile = "smile"']),
        list('shsold', 'Sold to', 'customer', 'sold salt to {}', "didn't sell salt to {}", A('baker|crisp factory|chef|cheese maker|fishmonger|popcorn seller|grocer|butcher|soap maker|pretzel shop')),
        list('shmoved', 'Moved salt with', 'transport', 'moved heaps with {}', "didn't move heaps with {}", A('wheelbarrow|handcart|shovel|little train|tractor|bucket|wooden sledge|conveyor belt|trolley|pickup truck')),
      ] }));

    S.push(story({ id: 'fogcatchers', group: G3, title: 'The Fog Catchers', personName: 'Fog catcher', entity: 'fog catcher', entities: 'fog catchers',
      intro: n => `${Cap(WORDS[n])} fog catchers hung up tall nets on a dry mountain in the Atacama Desert, where drops of mist trickle down to make fresh drinking water.`,
      anchor: C('fogbuckets', 'Buckets', 10, 10, 'collected', "didn't collect", 'buckets', 'bucket'),
      lists: [
        list('fcwatered', 'Watered', 'plants', 'watered {}', "didn't water {}", N('beans|tomato plants|sunflowers|lemon trees|pumpkins|herbs|melons|roses|olive trees|maize')),
        list('fcmended', 'Mended nets with', 'mending thing', 'mended nets with {}', "didn't mend nets with {}", N('string|wire|fishing line|shoelaces|tape|wool|hooks|ribbon|safety pins|cable ties')),
        list('fcgreeted', 'Shooed off', 'animal visitor', 'shooed off {}', "didn't shoo off {}", A('nosy goat|donkey|fox|crow|cheeky sparrow|lizard|stray dog|hen|llama|cat')),
      ] }));

    // ---------- Caves and the deep sea (31-40) ----------
    const G4 = 'Caves and the deep sea';

    S.push(story({ id: 'crystalcavern', group: G4, title: 'The Crystal Cavern',
      intro: n => `${childN(n)} followed a guide down into a cavern full of crystals, where every torch beam turns into a hundred sparkles.`,
      anchor: C('cavernsteps', 'Steps down', 10, 10, 'descended', "didn't descend", 'steps', 'step'),
      lists: [
        list('ccrystals', 'Best crystals', 'best crystals', 'loved {} crystals best', "didn't love {} crystals best", N('purple|clear|pink|green|golden|milky|blue|smoky|orange|star-shaped')),
        list('cechoed', 'Echo', 'echo', 'shouted {} to make an echo', "didn't shout {} to make an echo", ['Hello', 'Cooee', 'Bananas', 'Goodnight', 'Custard', 'Yoo-hoo', 'Abracadabra', 'Pyjamas', 'Hooray', 'Sausages'].map(x => `${x} = ${x.toLowerCase()}`)),
        list('ccarried', 'Light', 'light', 'carried {}', "didn't carry {}", A('head torch|lantern|glow stick|bicycle lamp|wind-up light|camping lamp|keyring light|brass lamp|light-up wand|big torch')),
      ] }));

    S.push(story({ id: 'caveconcert', group: G4, title: 'The Concert in the Cave',
      intro: n => `${childN(n)} went to a concert in an enormous cave, where the music echoes round the walls long after the players have stopped.`,
      anchor: C('concertclaps', 'Encores', 2, 1, 'cheered', "didn't cheer", 'encores', 'encore'),
      lists: [
        list('cvliked', 'Favourite instrument', 'favourite instrument', 'liked {} best', "didn't like {} best", A('harp|cello|tuba|flute|drum kit|violin|trumpet|double bass|oboe|grand piano')),
        list('cvsat', 'Sat on', 'seat', 'sat on {}', "didn't sit on {}", A('stone step|red cushion|folding chair|wooden bench|rolled-up coat|smooth boulder|picnic rug|bale of straw|tall stool|beanbag')),
        list('cvdripped', 'Dripped on', 'thing dripped on', 'wiped drips off {}', "didn't wipe drips off {}", A('programme|nose|best hat|pair of glasses|sleeve|chocolate bar|knee|phone|left shoe|handbag')),
      ] }));

    S.push(story({ id: 'submarinetrip', group: G4, title: 'The Submarine Trip',
      intro: n => `${childN(n)} went down in a small submarine with big round windows, deep enough for the water to turn from blue to black.`,
      anchor: count({ id: 'jellyfishseen', name: 'Dived', noun: 'depth', start: 200, step: 100, fmt: v => v + ' m', who: 'dived {} metres', neg: "didn't dive {} metres", less: 'stayed shallower than', more: 'dived deeper than',
        by: d => `dived ${d} metres deeper than` }),
      lists: [
        list('smspotted', 'Spotted', 'sea creature', 'spotted {}', "didn't spot {}", A('octopus|lanternfish|prawn|giant crab|squid|sea lily|eel|brittle star|sponge|sunfish')),
        list('smpassed', 'Passed time with', 'pastime', 'passed time with {}', "didn't pass time with {}", N('I spy = I spy|humming|riddles|sketching|silly noises|Comic = a comic|bubble counting|card tricks|Quiz = a quiz|whispering')),
        list('smjumper', 'Pressed', 'thing pressed on a window', 'pressed {} against a window', 'didn\'t press {} against a window', ['Nose = a nose', 'Ear = an ear', 'Teddy = a teddy', 'Sandwich = a sandwich', 'Cheek = a cheek',
          'Drawing = a drawing', 'Thumb = a thumb', 'Chin = a chin', 'Camera = a camera', 'Toy fish = a toy fish']),
      ] }));

    S.push(story({ id: 'deepaquarium', group: G4, title: 'The Deep Sea Aquarium',
      intro: n => `${childN(n)} explored the darkest rooms of an aquarium, where the fish make their own light.`,
      anchor: C('darktanks', 'Tanks', 3, 1, 'visited', "didn't visit", 'tanks', 'tank'),
      lists: [
        list('dagasped', 'Amazed by', 'amazing animal', 'gasped at {}', "didn't gasp at {}", A('glowing shrimp|giant sea louse|flashlight fish|long-legged crab|comb jelly|nautilus|sea pen|snipe eel|cuttlefish|pink octopus')),
        list('dabought', 'Souvenir', 'souvenir', 'bought {}', "didn't buy {}", A('poster|night light|squid toy|jigsaw|mug|keyring|puppet|postcard|snow globe|Glowing ring = a glowing ring')),
        list('daate', 'Cafe snack', 'cafe snack', 'munched {}', "didn't munch {}", A('cheese toastie|flapjack|Fishcakes = fishcakes|cupcake|banana|Chips = chips|scone|iced bun|Grapes = grapes|tuna roll')),
      ] }));

    S.push(story({ id: 'underwaterrobot', group: G4, title: 'The Underwater Robot',
      intro: n => `${childN(n)} took turns to steer a little underwater robot from a research ship, watching the seabed on a screen.`,
      anchor: C('robotdives', 'Shells', 3, 1, 'collected', "didn't collect", 'shells', 'shell'),
      lists: [
        list('urfilmed', 'Filmed', 'thing filmed', 'filmed {}', "didn't film {}", A('hermit crab|coral garden|sleepy flatfish|lost anchor|sea urchin|old boot|shoal of fish|curious seal|sea slug|bottle')),
        list('urbumped', 'Bumped into', 'thing bumped into', 'bumped into {}', "didn't bump into {}", A('sandbank|rope|big rock|clump of kelp|lobster pot|wooden post|sunken barrel|chain|whale bone|cart wheel')),
        list('urnamed', 'Robot name', 'robot name', 'chose {} for a robot name', "didn't choose {} for a robot name", ['Bubbles', 'Scuttle', 'Periwinkle', 'Splodge', 'Limpet', 'Squelch', 'Barnacle', 'Puddle', 'Wobble', 'Snorkel'].map(x => `${x} = ${x}`)),
      ] }));

    S.push(story({ id: 'deepfish', group: G4, title: 'The Fish of the Deep', personName: 'Fish', entity: 'fish', entities: 'fish', copula: 'is', ownNames: true,
      names: ['Beamer', 'Candlewick', 'Dazzle', 'Flicker', 'Glowena', 'Inkwell', 'Lampy', 'Moonface', 'Sparky', 'Twinkletail'],
      intro: n => `${Cap(WORDS[n])} friendly fish live at the very bottom of the sea, where it is always dark and everybody carries their own lights.`,
      anchor: H('fishlights', 'Lights', 3, 'lights', 'light', 'the fish with {} lights'),
      lists: [
        T('fish', 'dflives', 'Lives in', 'home', 'lives in {}', "doesn't live in {}", A('teapot|wooden chest|diving helmet|big shell|rocky crack|old bathtub|coral cave|sunken bell|glass jar|soft sponge')),
        T('fish', 'dfglows', 'Glows', 'colour', 'glows {}', "doesn't glow {}", N('green|blue|pink|orange|violet|yellow|red|silver|turquoise|white')),
        T('fish', 'dfcollects', 'Collects', 'collection', 'collects {}', "doesn't collect {}", N('buttons|spoons|bottle tops|pearls|lost keys|marbles|coins|smooth pebbles|rings|single socks')),
      ] }));

    S.push(story({ id: 'bigcaverns', group: G4, title: 'The Great Caverns', personName: 'Cavern', entity: 'cavern', entities: 'caverns', copula: 'is', ownNames: true,
      names: ['Dripstone Hall', 'Echo Hall', 'Frozen Curtain', 'Goblin Pantry', 'Hidden Ballroom', 'Jewel Box', 'Midnight Hall', 'Organ Loft', 'Velvet Hole', 'Whispering Hall'],
      intro: n => `${Cap(WORDS[n])} huge caverns lie deep under the same green hill, joined together by twisting passages.`,
      anchor: H('cavernlakes', 'Underground lakes', 2, 'lakes', 'lake', 'the cavern with {} lakes'),
      lists: [
        T('cavern', 'gcboasts', 'Boasts', 'rock shape', 'boasts {}', "doesn't boast {}", A('stone elephant|rock waterfall|giant mushroom|crystal tree|stone throne|row of icicles|rocky dragon|marble staircase|stone bridge|pillar of salt')),
        T('cavern', 'gcshelters', 'Home to', 'animals', 'shelters {}', "doesn't shelter {}", N('bats|blind fish|cave crickets|moths|white shrimps|swallows|salamanders|snails|beetles|newts')),
        T('cavern', 'gcreached', 'Reached by', 'way in', 'can be reached by {}', "can't be reached by {}", A('spiral stair|metal ladder|low tunnel|rowing boat|long slide|iron gate|narrow ledge|tiny train|wooden walkway|trapdoor')),
      ] }));

    S.push(story({ id: 'cavemappers', group: G4, title: 'The Cave Mappers', personName: 'Mapper', entity: 'mapper', entities: 'mappers',
      intro: n => `${Cap(WORDS[n])} mappers explored a winding cave together, measuring every passage to make a map of it.`,
      anchor: C('cavetunnels', 'Tunnels', 3, 1, 'measured', "didn't measure", 'tunnels', 'tunnel'),
      lists: [
        list('cmhelmet', 'Got stuck by', 'thing that got stuck', 'got stuck by {}', 'didn\'t get stuck by {}', ['Rucksack = a rucksack', 'Welly = a welly', 'Tummy = a tummy', 'Coat hood = a coat hood', 'Belt = a belt',
          'Big elbow = a big elbow', 'Lunch box = a lunch box', 'Map case = a map case', 'Shoelace = a shoelace', 'Bobble hat = a bobble hat']),
        list('cmnamed', 'Named a passage', 'passage name', 'named passages after {}', "didn't name passages after {}", N('biscuits|film stars|cheeses|pet dogs|puddings|planets|football grounds|birds|teachers|trees')),
        list('cmate', 'Lunch underground', 'lunch', 'unpacked {}', "didn't unpack {}", A('ham roll|pork pie|Malt loaf = malt loaf|flask of soup|squashed banana|bag of nuts|Egg sandwiches = egg sandwiches|fruitcake|pasty|jam tart')),
      ] }));

    S.push(story({ id: 'subpilots', group: G4, title: 'The Deep Sea Pilots', personName: 'Pilot', entity: 'pilot', entities: 'pilots',
      intro: n => `${Cap(WORDS[n])} pilots steered tiny submarines down to the bottom of the sea, with just enough room inside for a scientist and some sandwiches.`,
      anchor: C('deepdives', 'Dives', 2, 1, 'completed', "didn't complete", 'dives', 'dive'),
      lists: [
        list('sppainted', 'Submarine', 'submarine', 'steered {}', 'didn\'t steer {}', ['Deep Thinker = Deep Thinker', 'Soggy Biscuit = Soggy Biscuit', 'Nosy Parker = Nosy Parker', 'Bubble Bus = Bubble Bus', 'Tin Sardine = Tin Sardine',
          'Sea Potato = Sea Potato', 'Rusty Whale = Rusty Whale', 'Little Plop = Little Plop', 'Dizzy Squid = Dizzy Squid', 'Captain Bubbles = Captain Bubbles']),
        list('spdiscovered', 'Discovered', 'discovery', 'discovered {}', "didn't discover {}", A('new jellyfish|undersea peak|hot spring|glowing worm|ancient jar|whale bone|field of sponges|deep trench|furry crab|brass telescope')),
        list('spsang', 'Radioed about', 'news for home', 'radioed home about {}', 'didn\'t radio home about {}', ['Cold toes', 'Strange noises', 'Missing biscuits', 'Cheeky crabs', 'Sunken ships',
          'Wet socks', 'Funny fish', 'Bedtime', 'Octopus hugs', 'Bad jokes']),
      ] }));

    S.push(story({ id: 'wreckdivers', group: G4, title: 'The Shipwreck Explorers', personName: 'Diver', entity: 'diver', entities: 'divers',
      intro: n => `${Cap(WORDS[n])} divers explored an old sailing ship on the seabed, carefully bringing up the things its sailors used every day.`,
      anchor: C('raisedplates', 'Plates', 10, 10, 'raised', "didn't raise", 'plates', 'plate'),
      lists: [
        list('wdfound', 'Best find', 'best find', 'cleaned {}', "didn't clean {}", A('brass bell|soup ladle|compass|teapot|leather shoe|ink bottle|wooden comb|telescope|chess piece|candlestick')),
        list('wdwatched', 'Watched by', 'sea creature', 'befriended {}', "didn't befriend {}", A('seal|octopus|lobster|wrasse|conger eel|cuttlefish|spider crab|shy blenny|turbot|starfish')),
        list('wdflippers', 'Saved plates for', 'place for the plates', 'saved plates for {}', 'didn\'t save plates for {}', ['Museum = a museum', 'Film set = a film set', 'Captain\'s dinner = a captain\'s dinner', 'Giant jigsaw = a giant jigsaw', 'School = a school',
          'Tea party = a tea party', 'Gallery = a gallery', 'Library = a library', 'Cafe = a cafe', 'Sailor\'s grandma = a sailor\'s grandma']),
      ] }));

    // ---------- On the move (41-50) ----------
    const G5 = 'On the move';

    S.push(story({ id: 'icebreakervoyage', group: G5, title: 'The Icebreaker Voyage',
      intro: n => `${childN(n)} travelled on an icebreaker, a ship strong enough to crunch its way through a frozen sea.`,
      anchor: C('crunches', 'Big crunches', 3, 1, 'felt', "didn't feel", 'crunches', 'crunch'),
      lists: [
        list('ivspilled', 'Spilled', 'spill', 'spilled {}', "didn't spill {}", N('porridge|orange juice|tomato soup|cocoa|jelly|milk|custard|peas|gravy|water')),
        list('ivvisited', 'Looked round', 'part of the ship', 'looked round {}', "didn't look round {}", A('engine room|chart house|galley|laundry|helicopter deck|tiny library|lookout post|radio cabin|workshop|sauna')),
        list('ivslept', 'Bunk', 'bunk', 'chose {} bunk', "didn't choose {} bunk", A('top|bottom|creaky|narrow|cosy|blue|wooden|corner|fold-down|middle')),
      ] }));

    S.push(story({ id: 'snowcoach', group: G5, title: 'The Giant Snow Bus',
      intro: n => `${childN(n)} rode across a glacier in a snow bus, with wheels taller than a grown-up.`,
      anchor: C('busbumps', 'Bumps', 3, 1, 'counted', "didn't count", 'bumps', 'bump'),
      lists: [
        list('sbsat', 'Sat', 'seat', 'sat {}', "didn't sit {}", ['By a window', 'In a back row', 'Behind a driver', 'On an aisle', 'Near a heater', 'Beside a guide', 'In a front row', 'Under a hatch', 'At a table', 'Next to a sledge']),
        list('sbtasted', 'Tasted', 'taster', 'tasted {}', "didn't taste {}", N('fudge|gingerbread|hot juice|ice cream|soup|cocoa|lemon tea|warm milk|maple syrup|blackcurrant')),
        list('sbgoggles', 'Sunglasses', 'sunglasses', 'wore {} sunglasses', "didn't wear {} sunglasses", N('round|mirrored|pink|enormous|star-shaped|green|square|tartan|silver|orange')),
      ] }));

    S.push(story({ id: 'deserttrain', group: G5, title: 'The Train across the Desert',
      intro: n => `${childN(n)} crossed a wide red desert by train, with the blinds down at midday and the windows glowing at sunset.`,
      anchor: C('watertanks', 'Water towers', 2, 1, 'passed', "didn't pass", 'water towers', 'water tower'),
      lists: [
        list('dtspotted', 'Spotted', 'sight', 'spotted {}', "didn't spot {}", A('lizard|dust devil|eagle|lone tree|abandoned truck|Antelope herd = a herd of antelope|rocky arch|tortoise|mirage|cactus')),
        list('dtordered', 'Dining car order', 'dining car order', 'ordered {}', "didn't order {}", A('cheese omelette|fruit salad|bowl of pasta|iced bun|tomato sandwich|pancake|Rice pudding = rice pudding|jacket potato|lemon sorbet|chicken pie')),
        list('dtbrought', 'Cooled down with', 'fan', 'waved {} to keep cool', "didn't wave {} to keep cool", A('ticket|comic|paper plate|map|newspaper|menu|birthday card|napkin|big leaf|envelope')),
      ] }));

    S.push(story({ id: 'skiplaneflight', group: G5, title: 'The Plane with Skis',
      intro: n => `${childN(n)} flew over the ice in a little plane that has skis where the wheels should be.`,
      anchor: C('frozenlakes', 'Frozen lakes', 2, 1, 'spotted', "didn't spot", 'frozen lakes', 'frozen lake'),
      lists: [
        list('psheld', 'Held', 'thing held', 'clutched {}', "didn't clutch {}", A('teddy|cushion|camera|map|rucksack|lucky pebble|flask|comic|pair of mittens|toy penguin')),
        list('psdescribed', 'Landing felt like', 'landing', 'compared landing to {}', "didn't compare landing to {}", A('sledge ride|bouncy castle|slide|skateboard|trampoline|washing machine|roller coaster|pillow fight|rolling barrel|rocking boat')),
        list('psears', 'Pilot said', 'thing the pilot said', 'heard pilots say {}', 'didn\'t hear pilots say {}', ['Hold your hats = "hold your hats"', 'Nearly there = "nearly there"', 'Look left = "look left"', 'Biscuit time = "biscuit time"', 'Which way now = "which way now"',
          'Oops = "oops"', 'Lovely clouds = "lovely clouds"', 'Bumpy bit = "bumpy bit"', 'Hello penguins = "hello penguins"', 'Sit tight = "sit tight"']),
      ] }));

    S.push(story({ id: 'caverailway', group: G5, title: 'The Cave Railway',
      intro: n => `${childN(n)} rode a tiny train into the side of a mountain, rattling past underground lakes and lit-up rocks.`,
      anchor: C('cavecurves', 'Corners', 3, 1, 'rounded', "didn't round", 'corners', 'corner'),
      lists: [
        list('crwaved', 'Waved at', 'rock shape', 'waved at {}', "didn't wave at {}", A('stone bear|photographer|guide|stone giant|rocky owl|model miner|stone lion|passing train|cleaner|rocky camel')),
        list('crcarriage', 'Called out', 'echo', 'called out {} to hear an echo', 'didn\'t call out {} to hear an echo', ['Hello = "hello"', 'Sausages = "sausages"', 'Wheee = "wheee"', 'Are we there yet = "are we there yet"', 'Boo = "boo"',
          'Who\'s there = "who\'s there"', 'Yoo-hoo = "yoo-hoo"', 'Cheese = "cheese"', 'Good night = "good night"', 'Choo choo = "choo choo"']),
        list('crlost', 'Wore', 'clothing', 'wrapped up in {}', "didn't wrap up in {}", A('bright cagoule|fleece|long scarf|duffel coat|woolly jumper|padded jacket|hooded cape|cardigan|tartan blanket|anorak')),
      ] }));

    S.push(story({ id: 'icebreakers', group: G5, title: 'The Icebreakers', personName: 'Ship', entity: 'ship', entities: 'ships', copula: 'is', ownNames: true,
      names: ['Aurora Queen', 'Boldly Northward', 'Cracker', 'Frost Giant', 'Iron Duchess', 'Midnight Plough', 'Nimble Walrus', 'Polar Pearl', 'Snow Goose', 'Thunderbow'],
      intro: n => `${Cap(WORDS[n])} powerful icebreakers push through the frozen sea, clearing a path for the smaller ships behind.`,
      anchor: H('shipcranes', 'Cranes', 2, 'cranes', 'crane', 'the ship with {} cranes'),
      lists: [
        list('ibpainted', 'Mascot', 'mascot', 'keeps {} as a mascot', 'doesn\'t keep {} as a mascot', ['Stuffed puffin = a stuffed puffin', 'Plastic palm tree = a plastic palm tree', 'Lucky boot = a lucky boot', 'Knitted walrus = a knitted walrus', 'Garden gnome = a garden gnome',
          'Rubber chicken = a rubber chicken', 'Old teddy = an old teddy', 'Wooden owl = a wooden owl', 'Toy camel = a toy camel', 'Golden spoon = a golden spoon'], 'the icebreaker that keeps {} as a mascot'),
        T('ship', 'ibcarries', 'Carries', 'cargo', 'carries {}', "doesn't carry {}", N('scientists|fresh fruit|tractors|post|explorers|timber|weather balloons|warm clothes|film crews|fuel')),
        T('ship', 'ibhorn', 'Horn sounds like', 'horn', 'toots like {}', "doesn't toot like {}", A('tuba|elephant|duck|trombone|whale|cow|steam train|bugle|donkey|bassoon')),
      ] }));

    S.push(story({ id: 'snowtractors', group: G5, title: 'The Snow Tractors', personName: 'Tractor', entity: 'tractor', entities: 'tractors', copula: 'is', ownNames: true,
      names: ['Bulldozing Bill', 'Clank', 'Doris', 'Earthquake', 'Gobbler', 'Muscles', 'Old Reliable', 'Rumble', 'Scoop', 'Trundler'],
      intro: n => `${Cap(WORDS[n])} big snow tractors work at a polar research station, pulling sledges and digging out the doors after every storm.`,
      anchor: count({ id: 'tractorlamps', name: 'Top speed', noun: 'speed', start: 10, step: 5, fmt: v => v + ' km/h', who: 'reaches {} kilometres an hour', neg: "doesn't reach {} kilometres an hour", less: 'is slower than', more: 'is faster than',
        by: d => `is ${d} kilometres an hour faster than`, subj: 'the tractor that reaches {} kilometres an hour' }),
      lists: [
        T('tractor', 'stpulls', 'Pulls', 'load', 'pulls {}', "doesn't pull {}", N('fuel sledges|food crates|Wooden hut = a wooden hut|tents|snowmobiles|Water tank = a water tank|building planks|Caravan = a caravan|rubbish bins|telescopes')),
        list('stcolour', 'On the dashboard', 'thing on the dashboard', 'keeps {} on its dashboard', 'doesn\'t keep {} on its dashboard', ['Nodding penguin = a nodding penguin', 'Cactus = a cactus', 'Biscuit tin = a biscuit tin', 'Holiday photo = a holiday photo', 'Snow globe = a snow globe',
          'Toy dinosaur = a toy dinosaur', 'Lucky sock = a lucky sock', 'Rubber duck = a rubber duck', 'Tiny flag = a tiny flag', 'Teapot = a teapot'], 'the tractor that keeps {} on its dashboard'),
        T('tractor', 'ststarts', 'Starts with', 'noise', 'starts with {}', "doesn't start with {}", A('roar|cough|whistle|splutter|bang|groan|rattle|sneeze|shudder|purr')),
      ] }));

    S.push(story({ id: 'skiplanepilots', group: G5, title: 'The Polar Pilots', personName: 'Pilot', entity: 'pilot', entities: 'pilots',
      intro: n => `${Cap(WORDS[n])} pilots flew supplies to camps on the Antarctic ice, landing on runways made of snow.`,
      anchor: C('snowlandings', 'Landings', 3, 1, 'made', "didn't make", 'landings', 'landing'),
      lists: [
        list('ppdelivered', 'Delivered', 'cargo', 'delivered {}', "didn't deliver {}", N('fresh eggs|letters|birthday cakes|spare parts|oranges|tents|clean socks|batteries|newspapers|coffee')),
        list('ppkept', 'Cockpit mascot', 'mascot', 'flew with {}', "didn't fly with {}", A('toy penguin|rubber duck|teddy|lucky horseshoe|plastic flamingo|knitted whale|garden gnome|tin robot|rag doll|snow globe')),
        list('ppwarmed', 'Hat', 'hat', 'wore {} hat', "didn't wear {} hat", A('furry|bobble|tartan|leather|stripy|crocheted|bright yellow|peaked|fleecy|spotty')),
      ] }));

    S.push(story({ id: 'supplyship', group: G5, title: 'The Supply Ship Crew', personName: 'Sailor', entity: 'sailor', entities: 'sailors',
      intro: n => `${Cap(WORDS[n])} sailors unloaded a ship that brings a whole year of supplies to a polar station in a single trip.`,
      anchor: C('supplycrates', 'Crates', 10, 10, 'unloaded', "didn't unload", 'crates', 'crate'),
      lists: [
        list('sufavourite', 'Looked for', 'thing looked for', 'searched for {}', "didn't search for {}", N('marmalade|toilet rolls|jigsaws|tinned peaches|light bulbs|woolly socks|board games|custard powder|paintbrushes|teabags')),
        list('sugloves', 'Unpacked', 'thing in the wrong crate', 'unpacked {} by mistake', 'didn\'t unpack {} by mistake', ['Ping-pong balls', 'Feathers', 'Party hats', 'Trombones', 'Rubber ducks',
          'Marbles', 'Umbrellas', 'Glitter', 'Garden gnomes', 'Football socks']),
        list('suslipped', 'Dropped', 'thing dropped', 'dropped {} in a snowdrift', "didn't drop {} in a snowdrift", A('spanner|mug of tea|clipboard|torch|radio|bunch of keys|whistle|pencil|chocolate bar|rope')),
      ] }));

    S.push(story({ id: 'deserttrucks', group: G5, title: 'The Desert Truck Drivers', personName: 'Driver', entity: 'driver', entities: 'drivers',
      intro: n => `${Cap(WORDS[n])} drivers took big dusty trucks across a desert, carrying everything that the faraway towns might need.`,
      anchor: C('truckstops', 'Towns', 3, 1, 'visited', "didn't visit", 'towns', 'town'),
      lists: [
        list('dtcarried', 'Carried', 'load', 'carried {}', "didn't carry {}", N('watermelons|bicycles|school desks|rice|garden chairs|lemonade|carpets|sewing machines|bricks|books')),
        list('dtdug', 'Dug out with', 'digging tool', 'dug wheels out with {}', "didn't dig wheels out with {}", A('shovel|frying pan|wooden plank|bucket|dustpan|big spoon|old tray|rake|saucepan lid|boot')),
        list('dtstopped', 'Stopped for', 'hold-up', 'stopped for {}', "didn't stop for {}", A('herd of goats|slow tortoise|camel|flat tyre|tea break|lost tourist|Ostrich family = a family of ostriches|roadside stall|sand drift|donkey')),
      ] }));

    return S;
  }
  // Case-number codes for these stories. FIXED FOREVER once published, like the ones in themes.js and the other packs: never change or reuse one.
  // Digit then letter (digits 2 to 9; never I, L, O or U), carrying on from pack 19.
  const CODES = { icelanding: '6W', bergwatch: '6X', southpost: '6Y', polarkit: '6Z', icecamp: '7A', southstations: '7B', namedbergs: '7C', stationcooks: '7D', penguincounters: '7E', icedrillers: '7F',
    midnightsun: '7G', tundrawalk: '7H', birdcliffs: '7J', fossilbeach: '7K', polarnight: '7M', fjordhuts: '7N', walruses: '7P', weatherballoons: '7Q', snowscientists: '7R', arcticgardeners: '7S',
    desertstars: '7T', cactusgarden: '7V', namibdune: '7W', desertbloom: '7X', desertnight: '7Y', rockarches: '7Z', giantcactuses: '8A', telescopeteam: '8B', saltharvesters: '8C', fogcatchers: '8D',
    crystalcavern: '8E', caveconcert: '8F', submarinetrip: '8G', deepaquarium: '8H', underwaterrobot: '8J', deepfish: '8K', bigcaverns: '8M', cavemappers: '8N', subpilots: '8P', wreckdivers: '8Q',
    icebreakervoyage: '8R', snowcoach: '8S', deserttrain: '8T', skiplaneflight: '8V', caverailway: '8W', icebreakers: '8X', snowtractors: '8Y', skiplanepilots: '8Z', supplyship: '9A', deserttrucks: '9B' };
  const api = { build, CODES };
  if (typeof module !== 'undefined' && module.exports) module.exports = api; else { root.LPPack20 = api; if (root.LPThemes && root.LPThemes.addPack) root.LPThemes.addPack(build(root.LPThemes.NAMES), CODES); }
}
LPPack20Factory(typeof self !== 'undefined' ? self : this);
