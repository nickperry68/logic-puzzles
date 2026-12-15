/* Children's pack 17 (15 Dec 2026): Central Asia and the Silk Road - Kazakhstan; Uzbekistan; Kyrgyzstan and Tajikistan; the Silk Road long ago;
 * on the move.
 * Built after pack 18. Same shape as engine/pack18.js. Outlines: project doc claude/children-pack-17-outlines.md.
 * In each group five stories have children in them and five are about the place: invented lakes, gardens, caravans and trains, or grown-ups at
 * work. Nothing real is measured or put in order; no clue may ever depend on knowing a fact.
 * Settings (news checked 15 Dec 2026): Kazakhstan and Uzbekistan calm. Kyrgyzstan votes on 27 January 2027 (ordinary politics), so only Lake
 * Issyk-Kul, the northern mountains and Bishkek. Tajikistan has had clashes on its Afghan border, so only the Fann Mountains and the Zeravshan
 * valley in the west. Left out: Afghanistan, Turkmenistan, Xinjiang, the Pamirs, the Fergana valley, every border area, Baikonur, the Aral Sea.
 * No religious buildings (so no famous squares, domes or minarets), no yurts, herder life, eagle hunting or horse games, no animal rides (camels
 * carry bags and people walk), no palaces, brands or politics, no cotton picking. Nothing frightening.
 * Long-ago stories keep to things people had then (no potatoes, tomatoes, chocolate or chillies) and use a short list of plain old names.
 * A story about things brings its own invented names (ownNames) and gives every list and the ordering a subj, so a clue never says
 * "the lake who".
 * An item is 'Grid name = how it reads in a clue'. N() leaves it as the grid name in lower case; A() puts "a" or "an" in front.
 * Wording: in one story the ordering and every list start with a different verb; no list sentence has "the", "it" or "them" before the item, or
 * its own noun between the verb and the item; in an ordering sentence the number comes straight after a one-word verb; counts never start
 * at 1. No n-tilde, no accents.
 * Case codes: digit then letter, 2G to 4N (never I, L, O or U), carrying on from pack 18.
 */
// a named function, like the engine and themes, so index.html can hand the same code to its background worker
function LPPack17Factory(root) {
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
    const story = o => Object.assign({ k: 4, italics: true, pack: 'Children 17', entity: 'child', entities: 'children', copula: 'was' }, o, { cats: [people(o.personName || 'Child', o.names, o.ownNames)].concat(o.lists) });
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

    // plain old names for people of long ago, all from the main list
    const LONGAGO = ['Adam', 'Daniel', 'Eli', 'Hannah', 'Isaac', 'Jasmine', 'Joseph', 'Layla', 'Maya', 'Nadia', 'Sara', 'Zara'];

    // ---------- Kazakhstan (1-10) ----------
    const G1 = 'Kazakhstan';

    S.push(story({ id: 'wildapples', group: G1, title: 'The Wild Apple Walk',
      intro: n => `${childN(n)} went walking in the green foothills near Almaty, Kazakhstan, where apple trees grow wild on the slopes.`,
      anchor: C('appletrees', 'Apple trees', 3, 1, 'found', "didn't find", 'apple trees', 'apple tree'),
      lists: [
        list('waspotted', 'Spotted', 'wildlife', 'spotted {}', "didn't spot {}", A('woodpecker|red squirrel|hedgehog|butterfly|jay|lizard|ladybird|thrush|grasshopper|fox')),
        list('wahat', 'Hat', 'hat', 'wore {} hat', "didn't wear {} hat", A('straw|floppy|checked|knitted|denim|stripy|canvas|spotty|pointed|furry')),
        list('wamunched', 'Snack', 'snack', 'munched {}', "didn't munch {}", A('cheese roll|honey biscuit|Walnuts = walnuts|boiled egg|Raisins = raisins|jam pancake|pear|Crackers = crackers|carrot|poppy seed bun')),
      ] }));

    S.push(story({ id: 'redcanyon', group: G1, title: 'The Red Canyon Walk',
      intro: n => `${childN(n)} walked along the bottom of a great red canyon in Kazakhstan, where the wind has carved the rocks into towers.`,
      anchor: C('rocktowers', 'Rock towers', 3, 1, 'passed', "didn't pass", 'rock towers', 'rock tower'),
      lists: [
        list('rcimagined', 'Saw a rock like', 'rock shape', 'imagined {} in the rocks', "didn't imagine {} in the rocks", A('castle|sleeping lion|teapot|giant shoe|ship|wizard|tortoise|chess piece|camel|ice cream cone')),
        list('rcsipped', 'Drank', 'drink', 'sipped {}', "didn't sip {}", N('water|apple juice|lemonade|cold tea|cherry cordial|peach juice|milk|ginger beer|grape juice|orange squash')),
        list('rcpacked', 'Packed', 'thing packed', 'packed {}', "didn't pack {}", A('sketchbook|compass|sun umbrella|torch|whistle|bandana|map|spare sock|notebook|magnifying glass')),
      ] }));

    S.push(story({ id: 'turquoiselake', group: G1, title: 'The Turquoise Lake',
      intro: n => `${childN(n)} visited a bright turquoise lake high in the mountains of Kazakhstan, with snowy peaks all around.`,
      anchor: C('lakephotos', 'Photos', 2, 1, 'took', "didn't take", 'photos', 'photo'),
      lists: [
        list('tqrested', 'Rested on', 'resting place', 'rested on {}', "didn't rest on {}", A('flat rock|wooden bench|fallen log|picnic blanket|grassy bank|tree stump|low wall|folding stool|sunny ledge|rolled-up coat')),
        list('tqjacket', 'Jacket', 'jacket', 'zipped up {} jacket', "didn't zip up {} jacket", COLA),
        list('tqwarmed', 'Warmed up with', 'warm treat', 'warmed up with {}', "didn't warm up with {}", N('hot chocolate|noodle soup|star jumps|milky tea|Brisk walk = a brisk walk|toasted cheese|hot dumplings|Cuddle = a cuddle|lemon tea|baked potatoes')),
      ] }));

    S.push(story({ id: 'mountainrink', group: G1, title: 'The Mountain Ice Rink',
      intro: n => `${childN(n)} went skating on a huge outdoor ice rink in the mountains above Almaty, Kazakhstan.`,
      anchor: C('skatedlaps', 'Laps', 2, 1, 'skated', "didn't skate", 'laps', 'lap'),
      lists: [
        list('mrscarf', 'Scarf', 'scarf', 'wrapped up in {} scarf', "didn't wrap up in {} scarf", COLA),
        list('mrtried', 'Tried', 'move', 'tried {}', "didn't try {}", A('slow spin|little hop|long glide|star shape|bunny hop|figure of eight|backwards wiggle|deep curtsey|snowplough stop|Wobble = a one-legged wobble')),
        list('mrate', 'Ate afterwards', 'treat', 'ate {} afterwards', "didn't eat {} afterwards", A('hot dumpling|cheese pie|sugary doughnut|waffle|Roast chestnuts = roast chestnuts|jam pancake|Chips = chips|honey cake|toasted sandwich|bowl of soup')),
      ] }));

    S.push(story({ id: 'singingsands', group: G1, title: 'The Singing Sands',
      intro: n => `${childN(n)} slid down a giant sand dune in Kazakhstan that hums and rumbles whenever the dry sand slips.`,
      anchor: C('duneslides', 'Slides', 2, 1, 'enjoyed', "didn't enjoy", 'slides', 'slide'),
      lists: [
        list('ssheard', 'Sounded like', 'sound', 'thought of {}', "didn't think of {}", A('bumblebee|cello|distant aeroplane|snoring giant|tuba|foghorn|tractor|trombone|kettledrum|purring cat')),
        list('ssfound', 'Sand in', 'sandy thing', 'tipped sand out of {}', "didn't tip sand out of {}", A('trainer|sun hat|rucksack|pocket|sleeve|sock|lunchbox|hood|glove|camera case')),
        list('ssrode', 'Sat on', 'thing sat on', 'sat on {}', "didn't sit on {}", A('tea tray|bin bag|plastic sledge|cushion|cardboard box|old rug|rubber ring|wooden board|towel|big leaf')),
      ] }));

    S.push(story({ id: 'steppelakes', group: G1, title: 'The Steppe Lakes', personName: 'Lake', entity: 'lake', entities: 'lakes', copula: 'is', ownNames: true,
      names: ['Amber Water', 'Breezy Lake', 'Copper Lake', 'Drifting Lake', 'Echo Water', 'Goldgrass Lake', 'Hazy Lake', 'Looking-glass Lake', 'Pebble Lake', 'Skylark Water'],
      intro: n => `${Cap(WORDS[n])} wide, shallow lakes lie on the grassy steppe of Kazakhstan, where thousands of birds stop to rest.`,
      anchor: H('birdhides', 'Bird hides', 2, 'bird hides', 'bird hide', 'the lake with {} bird hides'),
      lists: [
        T('lake', 'slattracts', 'Attracts', 'birds', 'attracts {}', "doesn't attract {}", N('flamingos|pelicans|swans|cranes|herons|ducks|terns|egrets|geese|avocets')),
        T('lake', 'sledged', 'Edged with', 'edge', 'is edged with {}', "isn't edged with {}", N('reeds|salt crystals|feather grass|soft mud|yellow irises|smooth stones|willows|wild thyme|white sand|bulrushes')),
        T('lake', 'sllooks', 'Looks', 'colour', 'looks {} at sunset', "doesn't look {} at sunset", N('pink|purple|orange|silver|crimson|bronze|lilac|peachy|violet|scarlet')),
      ] }));

    S.push(story({ id: 'tulipmeadows', group: G1, title: 'The Wild Tulip Meadows', personName: 'Meadow', entity: 'meadow', entities: 'meadows', copula: 'is', ownNames: true,
      names: ['April Meadow', 'Brightwing Meadow', 'Cuckoo Meadow', 'Dawn Meadow', 'Evergreen Meadow', 'Feathertop Meadow', 'Humming Meadow', 'Larkspur Meadow', 'Quiet Meadow', 'Swaying Meadow'],
      intro: n => `${Cap(WORDS[n])} mountain meadows in Kazakhstan burst into colour every spring, when the wild tulips open.`,
      anchor: H('meadowpaths', 'Paths', 2, 'paths', 'path', 'the meadow with {} paths'),
      lists: [
        T('meadow', 'tmglows', 'Tulips', 'tulip colour', 'glows with {} tulips', "doesn't glow with {} tulips", N('red|yellow|cream|orange|pink|white|golden|apricot|stripy|crimson')),
        T('meadow', 'tmhums', 'Busy with', 'insects', 'buzzes with {}', "doesn't buzz with {}", N('bumblebees|crickets|hoverflies|beetles|honeybees|ladybirds|grasshoppers|butterflies|moths|dragonflies')),
        T('meadow', 'tmsits', 'Sits beside', 'neighbour', 'sits beside {}', "doesn't sit beside {}", A('stream|birch wood|waterfall|rocky ridge|stone bridge|glacier|small lake|fir forest|farmhouse|steep cliff')),
      ] }));

    S.push(story({ id: 'skiinstructors', group: G1, title: 'The Ski Instructors', personName: 'Instructor', entity: 'instructor', entities: 'instructors',
      intro: n => `${Cap(WORDS[n])} ski instructors worked on the snowy slopes above Almaty, Kazakhstan, helping wobbly beginners find their feet.`,
      anchor: C('beginners', 'Beginners', 3, 1, 'coached', "didn't coach", 'beginners', 'beginner'),
      lists: [
        list('siwore', 'Ski suit', 'ski suit', 'wore {} ski suit', "didn't wear {} ski suit", COLA),
        list('sitaught', 'Taught', 'skill', 'taught {}', "didn't teach {}", N('gentle turns|stopping|falling over|side-stepping|getting up|small jumps|pole planting|lift riding|slow zigzags|balancing')),
        list('sipocket', 'In a pocket', 'thing in a pocket', 'kept {} in a pocket', "didn't keep {} in a pocket", A('bar of chocolate|whistle|lip balm|spare glove|trail map|bag of nuts|hanky|toffee|pencil|lucky coin')),
      ] }));

    S.push(story({ id: 'honeycakes', group: G1, title: 'The Honey Cake Bakers', personName: 'Baker', entity: 'baker', entities: 'bakers',
      intro: n => `${Cap(WORDS[n])} bakers in Almaty, Kazakhstan, stacked up tall honey cakes, with thin golden layers and cream in between.`,
      anchor: C('cakelayers', 'Layers', 5, 1, 'stacked', "didn't stack", 'layers', 'layer'),
      lists: [
        list('hcdecorated', 'Decorated with', 'decoration', 'decorated cakes with {}', "didn't decorate cakes with {}", N('chopped walnuts|fresh raspberries|crumbs|sugar stars|iced flowers|toasted almonds|cherries|grated chocolate|candied orange|silver balls')),
        list('hcapron', 'Apron', 'apron', 'wore {} apron', "didn't wear {} apron", A('checked|spotty|stripy|flowery|plain white|frilly|denim|tartan|patchwork|yellow')),
        list('hcserved', 'Baked for', 'occasion', 'baked for {}', "didn't bake for {}", A('wedding|birthday|school fair|cafe|chess club|picnic|book club|hotel|choir trip|retirement party')),
      ] }));

    S.push(story({ id: 'stepperangers', group: G1, title: 'The Steppe Rangers', personName: 'Ranger', entity: 'ranger', entities: 'rangers',
      intro: n => `${Cap(WORDS[n])} rangers looked after the wide grassy steppe of Kazakhstan, home of the saiga, a small antelope with a funny droopy nose.`,
      anchor: C('saiga', 'Saiga', 10, 10, 'counted', "didn't count", 'saiga', 'saiga'),
      lists: [
        list('srdrove', 'Drove', 'vehicle', 'drove {}', "didn't drive {}", A('jeep|pickup truck|quad bike|motorbike|minibus|tractor|dusty van|camper van|open truck|six-wheeler')),
        list('sralso', 'Also saw', 'wildlife', 'also saw {}', "didn't also see {}", A('crane|marmot|hare|lark|steppe fox|bustard|jerboa|kestrel|hedgehog|tortoise')),
        list('srcamped', 'Camped by', 'campsite', 'camped by {}', "didn't camp by {}", A('salt lake|lone tree|low hill|reed bed|dry riverbed|water tower|railway line|spring|old well|sand bank')),
      ] }));

    // ---------- Uzbekistan (11-20) ----------
    const G2 = 'Uzbekistan';

    S.push(story({ id: 'bazaarmorning', group: G2, title: 'The Bazaar Morning',
      intro: n => `${childN(n)} explored a busy bazaar in Samarkand, Uzbekistan, where fruit, nuts and spices are piled up in colourful heaps.`,
      anchor: C('bazaarstalls', 'Stalls', 3, 1, 'visited', "didn't visit", 'stalls', 'stall'),
      lists: [
        list('bmtasted', 'Tasted', 'taster', 'tasted {}', "didn't taste {}", A('melon slice|dried apricot|sugared almond|juicy peach|warm flatbread|lump of halva|salty cheese ball|fresh fig|Fruit leather = a strip of fruit leather|pomegranate seed')),
        list('bmbought', 'Bought', 'purchase', 'bought {}', "didn't buy {}", A('painted bowl|silk purse|wooden spoon|clay whistle|embroidered hat|bunch of mint|straw basket|patterned scarf|little rug|brass bell')),
        list('bmpaid', 'Met', 'person met', 'chatted to {}', "didn't chat to {}", A('spice seller|baker|tea pourer|toy maker|flower seller|honey farmer|knife grinder|juice maker|potter|shoe mender')),
      ] }));

    S.push(story({ id: 'plovclass', group: G2, title: 'The Plov Class',
      intro: n => `${childN(n)} learned to make plov, a big pan of golden rice and carrots, at a cookery class in Tashkent, Uzbekistan.`,
      anchor: C('plovcarrots', 'Carrots', 3, 1, 'chopped', "didn't chop", 'carrots', 'carrot'),
      lists: [
        list('placrowned', 'Topped with', 'topping', 'topped rice with {}', "didn't top rice with {}", N('raisins|chickpeas|boiled eggs|roast garlic|barberries|sliced quince|fresh herbs|pomegranate|crispy onions|apricots')),
        list('plastirred', 'Stirred with', 'spoon', 'stirred with {} spoon', "didn't stir with {} spoon", A('wooden|long|bent|slotted|tiny|giant|blue|shiny|carved|wobbly')),
        list('plasipped', 'Drank', 'drink', 'sipped {}', "didn't sip {}", N('green tea|cherry juice|Yoghurt drink = a yoghurt drink|apple juice|iced water|black tea|peach squash|milk|grape juice|lemonade')),
      ] }));

    S.push(story({ id: 'stampedbread', group: G2, title: 'The Stamped Bread Class',
      intro: n => `${childN(n)} helped a baker in Bukhara, Uzbekistan, to make round loaves, pressing a pretty pattern into each one with a special stamp.`,
      anchor: C('roundloaves', 'Loaves', 2, 1, 'shaped', "didn't shape", 'loaves', 'loaf'),
      lists: [
        list('sbpressed', 'Pattern', 'pattern', 'pressed {} pattern', "didn't press {} pattern", A('star|flower|spiral|sun|wheel|leaf|snowflake|shell|zigzag|Dotty = a dotty')),
        list('sbsprinkled', 'Topping', 'topping', 'added {}', "didn't add {}", N('sesame seeds|nigella seeds|poppy seeds|sea salt|chopped onion|cumin|dried mint|oats|sugar|crushed walnuts')),
        list('sbcarried', 'Carried home in', 'bread holder', 'carried bread home in {}', "didn't carry bread home in {}", A('tea towel|basket|paper bag|rucksack|big bowl|pillowcase|cardboard box|bicycle bag|silk scarf|tin')),
      ] }));

    S.push(story({ id: 'melonfarm', group: G2, title: 'The Melon Farm',
      intro: n => `${childN(n)} spent a sunny day on a melon farm in Uzbekistan, rolling huge sweet melons along to the cart.`,
      anchor: C('melonspicked', 'Melons', 3, 1, 'picked', "didn't pick", 'melons', 'melon'),
      lists: [
        list('mfdrew', 'Drew a face like', 'melon face', 'drew {} on a melon', "didn't draw {} on a melon", A('sleepy face|smiling cat|pirate|cheeky grin|grumpy owl|moustache|clown|surprised frog|pair of glasses|robot')),
        list('mfshaded', 'Sun hat', 'sun hat', 'wore {} sun hat', "didn't wear {} sun hat", COLA),
        list('mfcooled', 'Cooled off in', 'cool spot', 'cooled off in {}', "didn't cool off in {}", A('paddling pool|shady barn|water trough|stream|mulberry grove|stone cellar|hammock|vine arbour|garden shower|tent')),
      ] }));

    S.push(story({ id: 'silkdyeing', group: G2, title: 'The Silk Dyeing Day',
      intro: n => `${childN(n)} dyed plain white silk in pots of bright colour at a workshop in Bukhara, Uzbekistan, tying knots to make the patterns.`,
      anchor: C('silkknots', 'Knots', 4, 2, 'tied', "didn't tie", 'knots', 'knot'),
      lists: [
        list('sddipped', 'Dye', 'dye', 'chose {} dye', "didn't choose {} dye", N('crimson|indigo|saffron|emerald|violet|turquoise|rose pink|rust|plum|lime green')),
        list('sdmade', 'Made', 'thing made', 'made {}', "didn't make {}", A('scarf|cushion cover|hanky|hair ribbon|little flag|bookmark|headband|drawstring bag|table mat|kite tail')),
        list('sdsplashed', 'Splashed', 'thing splashed', 'splashed {} by accident', "didn't splash {} by accident", A('shoe|doorstep|teacher|chair|window|apron|sleeping cat|bucket|clean towel|stool')),
      ] }));

    S.push(story({ id: 'teahouses', group: G2, title: 'The Tea Houses', personName: 'Tea house', entity: 'tea house', entities: 'tea houses', copula: 'is', ownNames: true,
      names: ['Almond Corner', 'Blue Kettle', 'Cool Breeze', 'Dancing Leaf', 'Easy Cushion', 'Friendly Cup', 'Golden Afternoon', 'Happy Traveller', 'Open Gate', 'Singing Spoon'],
      intro: n => `${Cap(WORDS[n])} tea houses welcome thirsty visitors in the old streets of Khiva, Uzbekistan, with big pots of green tea and low tables to sit round.`,
      anchor: H('teatables', 'Tables', 3, 'tables', 'table', 'the tea house with {} tables'),
      lists: [
        T('tea house', 'thserves', 'Serves', 'treat', 'serves {}', "doesn't serve {}", N('honey pastries|sugared nuts|halva|pumpkin pies|dried figs|sesame biscuits|raisin bread|cherry jam|sweet buns|rice pudding')),
        T('tea house', 'thstands', 'Shaded by', 'shade', 'is shaded by {}', "isn't shaded by {}", A('mulberry tree|grapevine|striped awning|plane tree|wooden porch|row of poplars|rose arch|high wall|willow|woven screen')),
        T('tea house', 'thentertains', 'Entertains guests with', 'entertainment', 'entertains guests with {}', "doesn't entertain guests with {}", N('lute music|storytelling|backgammon|chess|puppets|drumming|riddles|poetry|card tricks|Songbird = a songbird')),
      ] }));

    S.push(story({ id: 'mulberrygardens', group: G2, title: 'The Mulberry Gardens', personName: 'Garden', entity: 'garden', entities: 'gardens', copula: 'is', ownNames: true,
      names: ['Autumn Garden', 'Birdsong Garden', 'Cloudless Garden', 'Daybreak Garden', 'Enchanted Garden', 'Hidden Garden', 'Lazy Garden', 'Moonrise Garden', 'Peaceful Garden', 'Tranquil Garden'],
      intro: n => `${Cap(WORDS[n])} cool, leafy gardens lie behind the old streets of Tashkent, Uzbekistan, each with a mulberry tree in the middle.`,
      anchor: H('gardenfountains', 'Fountains', 2, 'fountains', 'fountain', 'the garden with {} fountains'),
      lists: [
        T('garden', 'mggrows', 'Also grows', 'plant', 'grows {}', "doesn't grow {}", N('roses|pomegranates|grapes|marigolds|quinces|basil|hollyhocks|figs|jasmine|persimmons')),
        T('garden', 'mgshelters', 'Home to', 'animal', 'shelters {}', "doesn't shelter {}", A('tortoise|Sparrow family = a family of sparrows|ginger cat|hoopoe|hedgehog|pair of doves|green frog|bat|goldfinch|lizard')),
        T('garden', 'mgoffers', 'Seat', 'seat', 'offers {} to sit on', "doesn't offer {} to sit on", A('swing|marble bench|wooden daybed|stone step|hammock|wicker chair|low wall|tiled ledge|round stool|bright carpet')),
      ] }));

    S.push(story({ id: 'silkweavers', group: G2, title: 'The Silk Weavers', personName: 'Weaver', entity: 'weaver', entities: 'weavers',
      intro: n => `${Cap(WORDS[n])} weavers worked at clattering wooden looms in Samarkand, Uzbekistan, making bright silk cloth with blurry, cloud-like patterns.`,
      anchor: C('silkmetres', 'Silk', 10, 10, 'finished', "didn't finish", 'metres', 'metre'),
      lists: [
        list('swadded', 'Pattern', 'pattern', 'added {}', "didn't add {}", N('zigzags|teardrops|stripes|diamonds|ripples|circles|tulips|feathers|pomegranates|arrows')),
        list('swsold', 'Sold to', 'customer', 'sold cloth to {}', "didn't sell cloth to {}", A('tailor|museum|bride|dressmaker|theatre|curtain maker|fashion student|hotel|hat shop|dance school')),
        list('swhummed', 'Listened to', 'thing listened to', 'listened to {}', "didn't listen to {}", A('radio play|lute player|football match|songbird|quiz show|story tape|brass band|news report|comedy show|rainstorm')),
      ] }));

    S.push(story({ id: 'claywhistles', group: G2, title: 'The Clay Whistle Makers', personName: 'Maker', entity: 'maker', entities: 'makers',
      intro: n => `${Cap(WORDS[n])} makers in a village near Bukhara, Uzbekistan, turned lumps of clay into funny little animals that whistle when you blow them.`,
      anchor: C('whistles', 'Whistles', 10, 10, 'shaped', "didn't shape", 'whistles', 'whistle'),
      lists: [
        list('cwmodelled', 'Animal', 'animal', 'modelled {}', "didn't model {}", A('ram|rooster|camel|fish|tortoise|horse|dragon|donkey|hedgehog|snow leopard')),
        list('cwpainted', 'Decorated with', 'decoration', 'decorated clay with {}', "didn't decorate clay with {}", N('red stripes|blue spots|yellow stars|green leaves|white swirls|orange zigzags|pink petals|purple rings|gold dots|black squares')),
        list('cwtested', 'Whistle sounded like', 'sound', 'heard notes like {}', "didn't hear notes like {}", A('kettle|cuckoo|steam train|squeaky door|blackbird|toy trumpet|mouse|flute|windy chimney|hooting owl')),
      ] }));

    S.push(story({ id: 'driedfruit', group: G2, title: 'The Dried Fruit Sellers', personName: 'Seller', entity: 'seller', entities: 'sellers',
      intro: n => `${Cap(WORDS[n])} stallholders worked in a big market hall in Tashkent, Uzbekistan, behind mountains of nuts and dried fruit.`,
      anchor: C('paperbags', 'Paper bags', 10, 10, 'filled', "didn't fill", 'paper bags', 'paper bag'),
      lists: [
        list('dfpiled', 'Biggest heap', 'biggest heap', 'piled up {}', "didn't pile up {}", N('apricots|raisins|figs|prunes|dates|dried cherries|pistachios|almonds|sultanas|melon strips')),
        list('dfscooped', 'Scoop', 'scoop', 'used {} scoop', "didn't use {} scoop", A('brass|wooden|tin|copper|dented|silver|plastic|enormous|tiny|striped')),
        list('dftempted', 'Offered', 'thing offered', 'offered customers {}', "didn't offer customers {}", A('cup of tea|joke|toffee|sesame bar|chair|kind word|song|recipe|honey lolly|riddle')),
      ] }));

    // ---------- Kyrgyzstan and Tajikistan (21-30) ----------
    const G3 = 'Kyrgyzstan and Tajikistan';

    S.push(story({ id: 'issykkulbeach', group: G3, title: 'The Mountain Lake Beach',
      intro: n => `${childN(n)} spent a day on a sandy beach at Lake Issyk-Kul, Kyrgyzstan, with snowy mountains across the water.`,
      anchor: C('lakeswims', 'Swims', 2, 1, 'had', "didn't have", 'swims', 'swim'),
      lists: [
        list('ikbuilt', 'Built', 'sand model', 'built {} out of sand', "didn't build {} out of sand", A('tower|racing car|snow leopard|tunnel|rocket|mermaid|volcano|crocodile|bridge|giant foot')),
        list('iktowel', 'Towel', 'towel', 'unrolled {} towel', "didn't unroll {} towel", COLA),
        list('ikate', 'Ate', 'beach snack', 'ate {}', "didn't eat {}", N('corn on the cob|smoked fish|cherries|doughnuts|watermelon|raspberries|fried dough|crisps|ice cream|noodles')),
      ] }));

    S.push(story({ id: 'alpinehike', group: G3, title: 'The Alpine Meadow Hike',
      intro: n => `${childN(n)} hiked up through flowery meadows in the mountains of northern Kyrgyzstan, hopping across icy little streams.`,
      anchor: C('icystreams', 'Streams', 2, 1, 'crossed', "didn't cross", 'streams', 'stream'),
      lists: [
        list('ahspotted', 'Spotted', 'wildlife', 'spotted {}', "didn't spot {}", A('marmot|golden eagle|ibex|stoat|butterfly|pika|redstart|snow finch|dipper|bumblebee')),
        list('ahboots', 'Boots', 'boots', 'laced up {} boots', "didn't lace up {} boots", COLN),
        list('ahsmelled', 'Smelled', 'flower', 'sniffed {}', "didn't sniff {}", N('wild thyme|edelweiss|gentians|poppies|wild onions|geraniums|buttercups|forget-me-nots|wild roses|daisies')),
      ] }));

    S.push(story({ id: 'apricotharvest', group: G3, title: 'The Apricot Harvest',
      intro: n => `${childN(n)} helped with the apricot harvest in a green valley in western Tajikistan, spreading the fruit on rooftops to dry in the sun.`,
      anchor: C('fruittrays', 'Trays', 3, 1, 'filled', "didn't fill", 'trays', 'tray'),
      lists: [
        list('apclimbed', 'Reached up from', 'perch', 'stretched up from {}', "didn't stretch up from {}", A('ladder|low branch|wooden crate|garden wall|handcart|step stool|big boulder|water barrel|rooftop|hay bale')),
        list('apchased', 'Shooed away', 'fruit thief', 'shooed away {}', "didn't shoo away {}", A('magpie|cheeky goat|wasp|donkey|starling|hen|squirrel|puppy|crow|sheep')),
        list('apcooked', 'Made', 'apricot treat', 'made {} from apricots', "didn't make {} from apricots", N('jam|crumble|ice cream|juice|cake|soup|biscuits|Tart = a tart|jelly|pancakes')),
      ] }));

    S.push(story({ id: 'fanncamp', group: G3, title: 'The Fann Mountains Camp',
      intro: n => `${childN(n)} camped beside a bright blue lake in the Fann Mountains of Tajikistan, under a sky full of stars.`,
      anchor: C('campnights', 'Nights', 2, 1, 'stayed', "didn't stay", 'nights', 'night'),
      lists: [
        list('fctent', 'Tent', 'tent', 'slept in {} tent', "didn't sleep in {} tent", COLA),
        list('fccooked', 'Cooked', 'campfire supper', 'cooked {} on a campfire', "didn't cook {} on a campfire", N('noodles|rice|fish|flatbread|porridge|lentil soup|sausages|dumplings|beans|pancakes')),
        list('fcheard', 'Heard', 'night sound', 'heard {} at night', "didn't hear {} at night", A('owl|waterfall|snoring grandad|flapping flag|frog|babbling stream|cricket|rustling mouse|distant bell|whistling kettle')),
      ] }));

    S.push(story({ id: 'felttoys', group: G3, title: 'The Felt Toy Workshop',
      intro: n => `${childN(n)} made soft woolly toys out of felt at a workshop in Bishkek, Kyrgyzstan, rolling and patting the warm, soapy wool.`,
      anchor: C('feltstitches', 'Stitches', 10, 10, 'sewed', "didn't sew", 'stitches', 'stitch'),
      lists: [
        list('ftmade', 'Made', 'toy', 'made {}', "didn't make {}", A('snow leopard|camel|tortoise|hedgehog|elephant|fox|penguin|sheep|whale|owl')),
        list('ftwool', 'Wool', 'wool', 'picked {} wool', "didn't pick {} wool", COLN),
        list('ftgave', 'Gave to', 'person', 'gave toys to {}', "didn't give toys to {}", A('baby cousin|best friend|little sister|godmother|teacher|neighbour|new classmate|uncle|big brother|pen pal')),
      ] }));

    S.push(story({ id: 'alpinevalleys', group: G3, title: 'The Hidden Valleys', personName: 'Valley', entity: 'valley', entities: 'valleys', copula: 'is', ownNames: true,
      names: ['Appledew', 'Bluebell Hollow', 'Cloudmere', 'Dimpledown', 'Eaglerest', 'Fernlight', 'Greenfold', 'Honeydell', 'Larchwood', 'Silverbrook'],
      intro: n => `${Cap(WORDS[n])} quiet green valleys lie tucked between the mountains of Kyrgyzstan, with hardly a sound but running water.`,
      anchor: H('valleywaterfalls', 'Waterfalls', 2, 'waterfalls', 'waterfall', 'the valley with {} waterfalls'),
      lists: [
        T('valley', 'avreached', 'Reached by', 'way in', 'can be reached by {}', "can't be reached by {}", A('rope bridge|zigzag path|mossy stairway|log bridge|forest track|cable car|tunnel|jeep road|ladder|boat')),
        T('valley', 'avshelters', 'Shelters', 'animals', 'shelters {}', "doesn't shelter {}", N('marmots|ibex|foxes|deer|otters|hares|badgers|squirrels|stoats|wild goats')),
        T('valley', 'avboasts', 'Boasts', 'feature', 'boasts {}', "doesn't boast {}", A('hot spring|giant boulder|raspberry patch|plum orchard|crystal cave|tiny cabin|stone arch|echo|pine grove|heart-shaped pond')),
      ] }));

    S.push(story({ id: 'guesthouses', group: G3, title: 'The Lakeside Guesthouses', personName: 'Guesthouse', entity: 'guesthouse', entities: 'guesthouses', copula: 'is', ownNames: true,
      names: ['Applewood House', 'Barefoot House', 'Curly Gate House', 'Dreamwell House', 'Evening Star House', 'Fiddler House', 'Lantern House', 'Nutmeg House', 'Sunny Side House', 'Welcome House'],
      intro: n => `${Cap(WORDS[n])} family guesthouses stand along the shore of Lake Issyk-Kul, Kyrgyzstan, with big breakfasts and even bigger views.`,
      anchor: H('guestbedrooms', 'Bedrooms', 3, 'bedrooms', 'bedroom', 'the guesthouse with {} bedrooms'),
      lists: [
        T('guesthouse', 'ghpainted', 'Painted', 'colour', 'is painted {}', "isn't painted {}", N('sky blue|white|mint green|lemon yellow|brick red|lilac|cream|turquoise|peach|grey')),
        T('guesthouse', 'ghserves', 'Breakfast', 'breakfast', 'serves {} for breakfast', "doesn't serve {} for breakfast", N('pancakes|porridge|fried eggs|raspberry jam|warm bread|cheese pies|honeycomb|yoghurt|cherry buns|rice pudding')),
        T('guesthouse', 'ghlends', 'Lends out', 'thing lent', 'lends out {}', "doesn't lend out {}", N('bicycles|rowing boats|fishing rods|kites|sun hats|binoculars|board games|paddle boards|wellies|telescopes')),
      ] }));

    S.push(story({ id: 'raspberryjam', group: G3, title: 'The Raspberry Jam Makers', personName: 'Maker', entity: 'maker', entities: 'makers',
      intro: n => `${Cap(WORDS[n])} jam makers in a mountain town in Kyrgyzstan boiled up big pans of raspberries picked from the hillsides.`,
      anchor: C('jamjars', 'Jars', 10, 10, 'filled', "didn't fill", 'jars', 'jar'),
      lists: [
        list('rjadded', 'Secret ingredient', 'secret ingredient', 'added {}', "didn't add {}", N('lemon peel|vanilla|honey|apple|cinnamon|mint|orange juice|rose petals|ginger|blackcurrants')),
        list('rjlids', 'Lids', 'lids', 'chose {} lids', "didn't choose {} lids", N('gold|checked|red|spotty|silver|flowery|blue|striped|green|white')),
        list('rjswapped', 'Swapped a jar for', 'swap', 'swapped jam for {}', "didn't swap jam for {}", A('loaf of bread|dozen eggs|lump of cheese|pair of socks|bunch of onions|bag of walnuts|haircut|jug of milk|garden fork|woolly hat')),
      ] }));

    S.push(story({ id: 'lakesidecooks', group: G3, title: 'The Lakeside Cooks', personName: 'Cook', entity: 'cook', entities: 'cooks',
      intro: n => `${Cap(WORDS[n])} cooks ran little wooden cafes beside Lake Issyk-Kul, Kyrgyzstan, grilling fresh trout over the coals.`,
      anchor: C('grilledtrout', 'Trout', 10, 10, 'grilled', "didn't grill", 'trout', 'trout'),
      lists: [
        list('lcserved', 'Served with', 'side dish', 'served trout with {}', "didn't serve trout with {}", N('fried potatoes|tomato salad|flatbread|pickled cabbage|rice|roast carrots|noodles|cucumber|buttery beans|mushrooms')),
        list('lcseasoned', 'Seasoning', 'seasoning', 'added {}', "didn't add {}", N('dill|lemon juice|garlic|paprika|parsley|black pepper|sea salt|coriander|chives|cumin')),
        list('lcwelcomed', 'Served', 'customer', 'welcomed {}', "didn't welcome {}", A('family of five|hungry cyclist|bus driver|fisherman|hiking club|birdwatcher|newlywed couple|swimming team|painter|lorry driver')),
      ] }));

    S.push(story({ id: 'trailpainters', group: G3, title: 'The Trail Markers', personName: 'Trail marker', entity: 'trail marker', entities: 'trail markers',
      intro: n => `${Cap(WORDS[n])} trail markers walked the paths of the Fann Mountains in Tajikistan, painting arrows and spots on the rocks so that nobody gets lost.`,
      anchor: C('markedrocks', 'Rocks', 10, 10, 'painted', "didn't paint", 'rocks', 'rock'),
      lists: [
        list('tpcolour', 'Paint', 'paint', 'used {} paint', "didn't use {} paint", COLN),
        list('tpmended', 'Mended', 'thing mended', 'mended {}', "didn't mend {}", A('footbridge|signpost|stile|bench|handrail|wooden gate|stepping stone|rope fence|shelter|map board')),
        list('tprested', 'Lunch spot', 'lunch spot', 'ate lunch by {}', "didn't eat lunch by {}", A('small lake|juniper bush|snow patch|waterfall|cairn|log hut|apricot tree|cave mouth|flowery slope|spring')),
      ] }));

    // ---------- The Silk Road long ago (31-40) ----------
    const G4 = 'The Silk Road long ago';

    S.push(story({ id: 'caravanchildren', group: G4, title: 'The Caravan Children', names: LONGAGO,
      intro: n => `Long ago, ${WORDS[n]} children walked with their families' caravan along the Silk Road, beside camels loaded with goods to trade.`,
      anchor: C('caravanwells', 'Wells', 2, 1, 'reached', "didn't reach", 'wells', 'well'),
      lists: [
        list('cccarried', 'Carried', 'thing carried', 'carried {}', "didn't carry {}", A('water flask|reed flute|stack of firewood|clay lamp|leather ball|rolled blanket|wooden doll|copper pot|walking stick|bag of barley')),
        list('ccsang', 'Passed time with', 'pastime', 'passed time with {}', "didn't pass time with {}", N('riddles|marching songs|cloud spotting|knucklebones|storytelling|clapping games|counting birds|whistling|making rhymes|tongue-twisters')),
        list('ccfed', 'Gave a camel', 'camel treat', 'fed {} to a camel', "didn't feed {} to a camel", A('date|carrot|thorn twig|handful of hay|apple|melon rind|turnip|crust of bread|bean pod|thistle')),
      ] }));

    S.push(story({ id: 'oasismarket', group: G4, title: 'The Oasis Market Day', names: LONGAGO,
      intro: n => `Long ago, ${WORDS[n]} children ran to the market in a Silk Road oasis town on the day a great caravan arrived.`,
      anchor: C('marketcoins', 'Coins', 2, 1, 'spent', "didn't spend", 'coins', 'coin'),
      lists: [
        list('omstared', 'Stared at', 'marvel', 'marvelled at {}', "didn't marvel at {}", A('glass goblet|bolt of silk|jade cup|peacock feather|mirror|lump of amber|painted fan|silver comb|porcelain bowl|string of pearls')),
        list('omnibbled', 'Nibbled', 'treat', 'nibbled {}', "didn't nibble {}", N('dates|almonds|sesame cakes|grapes|honeycomb|dried figs|walnuts|pomegranate|barley bread|raisins')),
        list('omwatched', 'Watched', 'entertainer', 'watched {}', "didn't watch {}", A('juggler|drummer|acrobat|storyteller|puppet show|flute player|stilt walker|conjuror|wrestler|dancer')),
      ] }));

    S.push(story({ id: 'caravanserai', group: G4, title: 'The Night at the Caravan Inn', names: LONGAGO,
      intro: n => `Long ago, ${WORDS[n]} children spent the night at a caravan inn on the Silk Road, where travellers and their camels could rest behind strong walls.`,
      anchor: C('inntales', 'Tales', 2, 1, 'heard', "didn't hear", 'tales', 'tale'),
      lists: [
        list('insupper', 'Supper', 'supper', 'ate {} for supper', "didn't eat {} for supper", N('noodle soup|flatbread|rice|onion stew|lentils|roast turnips|soft cheese|dumplings|bean broth|barley porridge')),
        list('inslept', 'Slept on', 'bed', 'slept on {}', "didn't sleep on {}", A('straw mattress|heap of rugs|flat roof|wool sack|bale of silk|stone bench|feather cushion|pile of hay|rope bed|reed mat')),
        list('inmet', 'Met', 'traveller', 'befriended {}', "didn't befriend {}", A('glass merchant|young cook|mapmaker|musician|spice trader|camel doctor|paper seller|tailor|bell maker|star watcher')),
      ] }));

    S.push(story({ id: 'silkroadmuseum', group: G4, title: 'The Silk Road Museum Day',
      intro: n => `${childN(n)} visited a museum all about the Silk Road, where you can open drawers, sniff spices and try on travellers' clothes.`,
      anchor: C('museumdrawers', 'Drawers', 2, 1, 'opened', "didn't open", 'drawers', 'drawer'),
      lists: [
        list('smsniffed', 'Sniffed', 'spice', 'sniffed {}', "didn't sniff {}", N('cinnamon|ginger|cloves|saffron|nutmeg|cardamom|black pepper|star anise|turmeric|cumin')),
        list('smtried', 'Tried on', 'thing tried on', 'modelled {}', "didn't model {}", A('pointed hat|padded coat|silk robe|woolly cap|leather boot|wide belt|long cloak|money pouch|curly-toed shoe|merchant ring')),
        list('smliked', 'Liked best', 'favourite exhibit', 'liked {} best', "didn't like {} best", A('model camel|moon chart|bronze bell|painted map|old coin|glass bottle|chess set|clay horse|paper scroll|tiny boat')),
      ] }));

    S.push(story({ id: 'silkroadgame', group: G4, title: 'The Silk Road Board Game',
      intro: n => `${childN(n)} spent a rainy afternoon playing a board game about the Silk Road, racing their caravans from one end of the board to the other.`,
      anchor: C('rolledsixes', 'Sixes', 2, 1, 'rolled', "didn't roll", 'sixes', 'six'),
      lists: [
        list('bgcounter', 'Counter', 'counter', 'moved {} counter', "didn't move {} counter", COLA),
        list('bgcollected', 'Collected', 'cargo card', 'collected {}', "didn't collect {}", N('silk|jade|paper|spices|glass|tea|pearls|carpets|amber|perfume')),
        list('bglost', 'Missed a turn for', 'reason for missing a turn', 'blamed {} for missed turns', "didn't blame {} for missed turns", A('sandstorm|sleepy camel|snowy pass|broken wheel|wrong turning|long lunch|lost map|flooded river|noisy party|runaway donkey')),
      ] }));

    S.push(story({ id: 'longagocaravans', group: G4, title: 'The Great Caravans', personName: 'Caravan', entity: 'caravan', entities: 'caravans', copula: 'is', ownNames: true,
      names: ['Bright Banner', 'Crescent Trail', 'Distant Drum', 'Early Start', 'Far Horizon', 'Jingling Bell', 'Morning Star', 'Patient Step', 'Swift Wind', 'Wandering Moon'],
      intro: n => `It is long ago on the Silk Road, and ${WORDS[n]} great caravans are setting out across the desert, each with a long line of loaded camels.`,
      anchor: H('caravanguides', 'Guides', 2, 'guides', 'guide', 'the caravan with {} guides'),
      lists: [
        T('caravan', 'gccarries', 'Carries', 'cargo', 'carries {}', "doesn't carry {}", N('silk|paper|glassware|cinnamon|tea|jade|pearls|wool rugs|porcelain|pepper')),
        T('caravan', 'gcflies', 'Flag', 'flag', 'flies {} flag', "doesn't fly {} flag", COLA),
        T('caravan', 'gcstops', 'Rests at', 'resting place', 'rests at {}', "doesn't rest at {}", A('palm grove|walled town|deep well|river crossing|rocky shelter|caravan inn|salt pan|garden village|ruined tower|hot spring')),
      ] }));

    S.push(story({ id: 'oasistowns', group: G4, title: 'The Oasis Towns', personName: 'Town', entity: 'town', entities: 'towns', copula: 'is', ownNames: true,
      names: ['Almondgate', 'Blossomwell', 'Clearwater', 'Dovecote', 'Figtree', 'Honeywall', 'Lanternford', 'Palmside', 'Restwell', 'Shadebrook'],
      intro: n => `It is long ago on the Silk Road, and ${WORDS[n]} busy oasis towns are waiting for the next caravan to come out of the desert.`,
      anchor: H('towngates', 'Gates', 2, 'gates', 'gate', 'the town with {} gates'),
      lists: [
        T('town', 'otfamous', 'Famous for', 'speciality', 'is famous for {}', "isn't famous for {}", N('melons|bells|carpets|glass beads|saddles|paper|copper pots|grapes|silk thread|painted bowls')),
        T('town', 'otwelcomes', 'Greets caravans with', 'greeting', 'greets caravans with {}', "doesn't greet caravans with {}", N('drums|trumpets|waving flags|hot soup|dancing|cool water|flutes|garlands|fresh bread|cheering')),
        T('town', 'otkeeps', 'Looks after', 'animals', 'looks after {}', "doesn't look after {}", N('camels|donkeys|goats|mules|geese|pigeons|sheep|cats|hens|ponies')),
      ] }));

    S.push(story({ id: 'silktraders', group: G4, title: 'The Silk Traders', personName: 'Trader', entity: 'trader', entities: 'traders', names: LONGAGO,
      intro: n => `Long ago, ${WORDS[n]} traders met in a Silk Road bazaar to swap shining rolls of silk for treasures from far away.`,
      anchor: C('silkrolls', 'Rolls of silk', 2, 1, 'brought', "didn't bring", 'rolls', 'roll'),
      lists: [
        list('strobe', 'Robe', 'robe', 'wore {} robe', "didn't wear {} robe", COLA),
        list('stswapped', 'Swapped silk for', 'swap', 'swapped silk for {}', "didn't swap silk for {}", N('glass cups|saffron|warm blankets|amber beads|walnuts|bronze mirrors|perfume|wool carpets|almonds|gold coins')),
        list('stkept', 'Accounts on', 'account book', 'did sums on {}', "didn't do sums on {}", A('paper scroll|wax tablet|bamboo strip|clay tile|wooden board|sandy floor|scrap of leather|abacus|notched stick|dusty wall')),
      ] }));

    S.push(story({ id: 'caravancooks', group: G4, title: 'The Caravan Cooks', personName: 'Cook', entity: 'cook', entities: 'cooks', names: LONGAGO,
      intro: n => `Long ago, ${WORDS[n]} cooks travelled with the caravans on the Silk Road, making supper for everyone over a desert campfire.`,
      anchor: C('hungrytravellers', 'Travellers', 10, 10, 'fed', "didn't feed", 'travellers', 'traveller'),
      lists: [
        list('ckboiled', 'Boiled', 'main dish', 'boiled up {}', "didn't boil up {}", N('lentil soup|barley stew|noodles|rice|onion broth|chickpeas|dumplings|millet porridge|beans|turnip mash')),
        list('ckflavoured', 'Flavoured with', 'flavouring', 'flavoured supper with {}', "didn't flavour supper with {}", N('cumin|garlic|coriander|salt|ginger|dried mint|pepper|sesame|saffron|cinnamon')),
        list('cklost', 'Mislaid', 'lost thing', 'mislaid {}', "didn't mislay {}", A('ladle|wooden spoon|rolling pin|water jar|sieve|copper lid|spice box|flour sack|clay cup|flint')),
      ] }));

    S.push(story({ id: 'mapmakers', group: G4, title: 'The Silk Road Mapmakers', personName: 'Mapmaker', entity: 'mapmaker', entities: 'mapmakers', names: LONGAGO,
      intro: n => `Long ago, ${WORDS[n]} mapmakers sat in a Silk Road town, listening to travellers' tales and drawing everything they heard about.`,
      anchor: C('roadsdrawn', 'Roads', 3, 1, 'drew', "didn't draw", 'roads', 'road'),
      lists: [
        list('mmink', 'Ink', 'ink', 'dipped into {} ink', "didn't dip into {} ink", N('black|brown|blue|red|green|gold|purple|silver|orange|grey')),
        list('mmadded', 'In the corner', 'corner picture', 'added {} in a corner', "didn't add {} in a corner", A('compass star|smiling sun|friendly whale|camel|puffing wind|flower|crescent moon|ship|snowy peak|palm tree')),
        list('mmasked', 'Listened to', 'traveller', 'listened to {}', "didn't listen to {}", A('sailor|silk merchant|caravan guide|wandering poet|shepherd|musician|glass blower|pearl diver|old teacher|letter carrier')),
      ] }));

    // ---------- On the move (41-50) ----------
    const G5 = 'On the move';

    S.push(story({ id: 'steppetrain', group: G5, title: 'The Train across the Steppe',
      intro: n => `${childN(n)} took a very long train ride across the wide, flat steppe of Kazakhstan, with nothing but grass and sky for hours.`,
      anchor: C('trainnaps', 'Naps', 2, 1, 'had', "didn't have", 'naps', 'nap'),
      lists: [
        list('stspotted', 'Spotted', 'sight', 'spotted {}', "didn't spot {}", A('camel|water tower|lone tree|goods train|herd of horses|crane|dusty road|windmill|tiny station|rainbow')),
        list('stplayed', 'Played', 'game', 'played {}', "didn't play {}", N('dominoes|I spy = I spy|snap|dice games|chess|charades|draughts|word chains|twenty questions|pairs')),
        list('stshared', 'Shared', 'train snack', 'shared {}', "didn't share {}", N('boiled eggs|cucumber sticks|meat pies|apricots|biscuits|pickles|cold chicken|cherries|cheese rolls|sunflower seeds')),
      ] }));

    S.push(story({ id: 'passminibus', group: G5, title: 'The Minibus over the Mountains',
      intro: n => `${childN(n)} rode in a packed minibus over a high mountain pass in Kyrgyzstan, on a road as twisty as a piece of string.`,
      anchor: C('passbends', 'Bends', 10, 10, 'counted', "didn't count", 'bends', 'bend'),
      lists: [
        list('psat', 'Sat beside', 'neighbour', 'sat beside {}', "didn't sit beside {}", A('sack of onions|sleeping uncle|rolled-up carpet|crate of peaches|tall student|box of chicks|spare tyre|cheerful granny|guitar case|bag of flour')),
        list('psang', 'Sang', 'song', 'sang {}', "didn't sing {}", A('silly tune|lullaby|pop tune|number tune|birthday tune|folk tune|cowboy tune|school tune|football tune|rap')),
        list('pstopped', 'Got out to see', 'sight', 'hopped out to see {}', "didn't hop out to see {}", A('snowdrift|waterfall|deep gorge|marmot|frozen stream|eagle|glacier|ibex|field of poppies|stone bridge')),
      ] }));

    S.push(story({ id: 'fasttrainsamarkand', group: G5, title: 'The Fast Train to Samarkand',
      intro: n => `${childN(n)} whizzed across Uzbekistan on a smooth, speedy train from Tashkent to Samarkand.`,
      anchor: C('trainriddles', 'Riddles', 2, 1, 'solved', "didn't solve", 'riddles', 'riddle'),
      lists: [
        list('fsate', 'Snack', 'snack', 'nibbled {}', "didn't nibble {}", A('sesame roll|peach|chocolate biscuit|cheese pastry|Grapes = grapes|honey wafer|nectarine|Pistachios = pistachios|jam sandwich|carrot stick')),
        list('fssat', 'Sat', 'seat', 'sat {}', "didn't sit {}", ['By a window', 'On an aisle', 'Near a door', 'Facing backwards', 'At a table', 'In a front row', 'In a corner', 'Beside a suitcase', 'Near a heater', 'In a back row']),
        list('fswaved', 'Waved to', 'person waved to', 'waved to {}', "didn't wave to {}", A('farmer|signalman|tractor driver|cyclist|station guard|kite flyer|fruit picker|football team|road mender|beekeeper')),
      ] }));

    S.push(story({ id: 'metrohunt', group: G5, title: 'The Metro Station Hunt',
      intro: n => `${childN(n)} rode the metro in Tashkent, Uzbekistan, hopping on and off to look for patterns in the beautiful underground stations.`,
      anchor: C('metrostations', 'Stations', 3, 1, 'explored', "didn't explore", 'stations', 'station'),
      lists: [
        list('mhfound', 'Found', 'pattern', 'found {}', "didn't find {}", A('tiled flower|glass star|marble arch|blue spiral|crystal lamp|golden leaf|carved vine|painted planet|mosaic bird|silver wave')),
        list('mhheld', 'Held on to', 'handhold', 'gripped {}', "didn't grip {}", A('metal pole|hanging strap|seat back|big sister|handrail|window ledge|coat sleeve|rucksack|walking stick|door rail')),
        list('mhticket', 'Kept a ticket in', 'ticket place', 'tucked tickets in {}', "didn't tuck tickets in {}", A('purse|shoe|hatband|pocket|mitten|pencil case|comic|phone case|sock|lunchbox')),
      ] }));

    S.push(story({ id: 'lakecruise', group: G5, title: 'The Mountain Lake Cruise',
      intro: n => `${childN(n)} sailed on a white pleasure boat across Lake Issyk-Kul, Kyrgyzstan, with mountains on every side.`,
      anchor: C('lakegulls', 'Gulls', 3, 1, 'counted', "didn't count", 'gulls', 'gull'),
      lists: [
        list('lcstood', 'Stood by', 'spot on deck', 'stood by {}', "didn't stand by {}", A('lifebelt|brass bell|flagpole|anchor|funnel|railing|snack bar|coil of rope|cabin door|staircase')),
        list('lcdrank', 'Drank', 'drink', 'drank {}', "didn't drink {}", N('cocoa|apple juice|lemonade|mint tea|raspberry squash|milk|cherry juice|iced water|orangeade|peach nectar')),
        list('lcnearly', 'Nearly lost', 'thing nearly lost', 'nearly lost {} overboard', "didn't nearly lose {} overboard", A('sun hat|balloon|sandwich|left glove|comic|scarf|teddy|paper boat|flip-flop|map')),
      ] }));

    S.push(story({ id: 'longtrains', group: G5, title: 'The Silk Road Trains', personName: 'Train', entity: 'train', entities: 'trains', copula: 'is', ownNames: true,
      names: ['Apricot Express', 'Blue Horizon', 'Caravan Star', 'Desert Lark', 'Endless Sky', 'Feather Flyer', 'Morning Mirage', 'Night Nomad', 'Pathfinder', 'Silken Arrow'],
      intro: n => `${Cap(WORDS[n])} long-distance trains follow the old Silk Road across Central Asia, rattling through deserts and past snowy mountains.`,
      anchor: H('sleepingcars', 'Sleeping cars', 3, 'sleeping cars', 'sleeping car', 'the train with {} sleeping cars'),
      lists: [
        T('train', 'ltpainted', 'Painted', 'colour', 'is painted {}', "isn't painted {}", N('green|maroon|cream|yellow|silver|navy|turquoise|orange|white|purple')),
        T('train', 'ltserves', 'Serves', 'dining car dish', 'serves {}', "doesn't serve {}", N('noodle soup|dumplings|rice|pancakes|meat pies|omelettes|pumpkin stew|tomato salad|fried potatoes|honey cake')),
        T('train', 'ltoffers', 'Boasts', 'feature', 'boasts {}', "doesn't boast {}", A('library|piano|glass roof|games room|tea lounge|hot shower|tiny cinema|lookout deck|playroom|bakery')),
      ] }));

    S.push(story({ id: 'bazaarbarrows', group: G5, title: 'The Bazaar Barrows', personName: 'Barrow', entity: 'barrow', entities: 'barrows', copula: 'is', ownNames: true,
      names: ['Bumpety', 'Clatterby', 'Dusty Dora', 'Flying Turnip', 'Grumbler', 'Jolly Roller', 'Lollop', 'Rattlebag', 'Trundle', 'Wobblewheel'],
      intro: n => `${Cap(WORDS[n])} much-loved barrows rumble through a bazaar in Uzbekistan all day long, piled so high that you can hardly see who is pushing.`,
      anchor: H('barrowbells', 'Bells', 2, 'bells', 'bell', 'the barrow with {} bells'),
      lists: [
        T('barrow', 'bbcarries', 'Carries', 'load', 'carries {}', "doesn't carry {}", N('melons|carpets|hot bread|teapots|onions|sacks of rice|brooms|cushions|cabbages|baskets')),
        T('barrow', 'bbpainted', 'Painted with', 'decoration', 'is painted with {}', "isn't painted with {}", N('roses|stars|peacocks|stripes|tulips|clouds|butterflies|spots|suns|birds')),
        T('barrow', 'bbsqueaks', 'Squeaks like', 'squeak', 'squeaks like {}', "doesn't squeak like {}", A('mouse|rusty gate|violin|parrot|old bed|bat|wet shoe|toy trumpet|piglet|seesaw')),
      ] }));

    S.push(story({ id: 'teacarriage', group: G5, title: 'The Train Tea Makers', personName: 'Tea maker', entity: 'tea maker', entities: 'tea makers',
      intro: n => `${Cap(WORDS[n])} tea makers worked on the long-distance trains of Kazakhstan, carrying hot tea along the rocking corridors without spilling a drop.`,
      anchor: C('teaglasses', 'Glasses', 10, 10, 'poured', "didn't pour", 'glasses', 'glass'),
      lists: [
        list('tmadded', 'Added', 'extra', 'added {}', "didn't add {}", N('honey|lemon|milk|raspberry jam|mint|sugar|ginger|cinnamon|apple|cloves')),
        list('tmwoke', 'Woke up', 'passenger', 'woke up {}', "didn't wake up {}", A('chess player|opera singer|student|circus clown|geologist|dentist|football fan|violinist|farmer|grandfather')),
        list('tmwore', 'Waistcoat', 'waistcoat', 'buttoned up {} waistcoat', "didn't button up {} waistcoat", COLA),
      ] }));

    S.push(story({ id: 'sharedtaxis', group: G5, title: 'The Shared Taxi Drivers', personName: 'Driver', entity: 'driver', entities: 'drivers',
      intro: n => `${Cap(WORDS[n])} drivers ran shared taxis between the towns of Uzbekistan, setting off whenever every seat was full.`,
      anchor: C('taxipassengers', 'Passengers', 10, 10, 'carried', "didn't carry", 'passengers', 'passenger'),
      lists: [
        list('sxstrapped', 'On the roof', 'roof load', 'strapped {} on top', "didn't strap {} on top", A('bicycle|rolled rug|wardrobe|crate of melons|ladder|armchair|double bass|garden table|birdcage|mattress')),
        list('sxhung', 'Hung from the mirror', 'mirror charm', 'hung {} from a mirror', "didn't hang {} from a mirror", A('tiny boot|silk tassel|toy camel|paper star|string of beads|felt heart|little bell|fluffy dice|wooden fish|family photo')),
        list('sxwaited', 'Waited by', 'waiting place', 'waited by {}', "didn't wait by {}", A('tea stall|railway station|bakery|fountain|cinema|post office|school gate|bazaar|bridge|park')),
      ] }));

    S.push(story({ id: 'cablecarkeepers', group: G5, title: 'The Cable Car Attendants', personName: 'Attendant', entity: 'attendant', entities: 'attendants',
      intro: n => `${Cap(WORDS[n])} attendants looked after the cable car that glides up to a green hilltop above Almaty, Kazakhstan.`,
      anchor: C('polishedcabins', 'Cabins', 3, 1, 'polished', "didn't polish", 'cabins', 'cabin'),
      lists: [
        list('cafound', 'Lost property', 'lost property', 'rescued {}', "didn't rescue {}", A('mitten|teddy|umbrella|sketchbook|bobble hat|tennis ball|library book|left shoe|water bottle|trumpet')),
        list('cacap', 'Cap', 'cap', 'wore {} cap', "didn't wear {} cap", COLA),
        list('cahelped', 'Helped aboard', 'passenger', 'helped {} aboard', "didn't help {} aboard", A('nervous grandpa|school class|wedding party|photographer|ice cream seller|hiker|brass band|pair of twins|wheelchair user|birthday girl')),
      ] }));

    return S;
  }
  // Case-number codes for these stories. FIXED FOREVER once published, like the ones in themes.js and the other packs: never change or reuse one.
  // Digit then letter (digits 2 to 9; never I, L, O or U), carrying on from pack 18.
  const CODES = { wildapples: '2G', redcanyon: '2H', turquoiselake: '2J', mountainrink: '2K', singingsands: '2M', steppelakes: '2N', tulipmeadows: '2P', skiinstructors: '2Q', honeycakes: '2R', stepperangers: '2S',
    bazaarmorning: '2T', plovclass: '2V', stampedbread: '2W', melonfarm: '2X', silkdyeing: '2Y', teahouses: '2Z', mulberrygardens: '3A', silkweavers: '3B', claywhistles: '3C', driedfruit: '3D',
    issykkulbeach: '3E', alpinehike: '3F', apricotharvest: '3G', fanncamp: '3H', felttoys: '3J', alpinevalleys: '3K', guesthouses: '3M', raspberryjam: '3N', lakesidecooks: '3P', trailpainters: '3Q',
    caravanchildren: '3R', oasismarket: '3S', caravanserai: '3T', silkroadmuseum: '3V', silkroadgame: '3W', longagocaravans: '3X', oasistowns: '3Y', silktraders: '3Z', caravancooks: '4A', mapmakers: '4B',
    steppetrain: '4C', passminibus: '4D', fasttrainsamarkand: '4E', metrohunt: '4F', lakecruise: '4G', longtrains: '4H', bazaarbarrows: '4J', teacarriage: '4K', sharedtaxis: '4M', cablecarkeepers: '4N' };
  const api = { build, CODES };
  if (typeof module !== 'undefined' && module.exports) module.exports = api; else { root.LPPack17 = api; if (root.LPThemes && root.LPThemes.addPack) root.LPThemes.addPack(build(root.LPThemes.NAMES), CODES); }
}
LPPack17Factory(typeof self !== 'undefined' ? self : this);
