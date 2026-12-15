/* Children's pack 19 (15 Dec 2026): inventions, transport and simple technology - wheels; flight; messages; everyday inventions; clever machines.
 * Same shape as engine/pack17.js and pack18.js. Outlines: project doc claude/children-pack-19-outlines.md.
 * In each group five stories have children in them (usual names) and five are about the things: invented steamrollers, airships, pigeons and
 * mills with their own names, or grown-ups at work.
 * Real inventors are real people with dates anyone can check, so there are none: the people are children at clubs, fairs, workshops and
 * museums, or made-up inventors. Real machines stay real. Orderings are counts, never dates. No clue may ever depend on knowing a fact.
 * Safe to copy: no mains electricity, no taking things apart, grown-ups lift and drive. No brands (a sticky strip, not the trade name).
 * Not repeated: pack 2 (paper planes), pack 3 (magnets, circuits, parachutes, string telephones, penny post, magic lantern), pack 5 (control
 * tower, balloon fiesta), pack 7 (windmills, clock makers), pack 8 (town clocks), pack 9 (hot-air balloons), pack 18 (picture telephones).
 * A story about things brings its own invented names (ownNames) and gives every list and the ordering a subj, so a clue never says
 * "the airship who".
 * An item is 'Grid name = how it reads in a clue'. N() leaves it as the grid name in lower case; A() puts "a" or "an" in front.
 * Wording: in one story the ordering and every list start with a different verb; no list sentence has "the", "it" or "them" before the item, or
 * its own noun between the verb and the item; in an ordering sentence the number comes straight after a one-word verb; counts never start
 * at 1. No n-tilde, no accents.
 * Case codes: digit then letter (never I, L, O or U), carrying on from pack 17: 4P onwards.
 * Improved 15 Dec 2026 (claude/childrens-stories-checkup.md): weak lists replaced, a few orderings changed. List ids, titles and codes are unchanged,
 * so an old case number opens the same answer pattern in new words.
 */
// a named function, like the engine and themes, so index.html can hand the same code to its background worker
function LPPack19Factory(root) {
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
    const story = o => Object.assign({ k: 4, italics: true, pack: 'Children 19', entity: 'child', entities: 'children', copula: 'was' }, o, { cats: [people(o.personName || 'Child', o.names, o.ownNames)].concat(o.lists) });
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

    // ---------- Wheels (1-10) ----------
    const G1 = 'Wheels';

    S.push(story({ id: 'pennyfarthing', group: G1, title: 'The Penny-farthing Lesson',
      intro: n => `${childN(n)} had a go at riding a penny-farthing, an old bicycle with one enormous wheel and one tiny one, while a grown-up held on tight.`,
      anchor: C('pfwobbles', 'Wobbles', 3, 1, 'had', "didn't have", 'wobbles', 'wobble'),
      lists: [
        list('pfhelmet', 'Climbed up from', 'way to climb up', 'climbed up from {}', 'didn\'t climb up from {}', ['Stepladder = a stepladder', 'Garden wall = a garden wall', 'Kitchen chair = a kitchen chair', 'Tree stump = a tree stump', 'Upturned bucket = an upturned bucket',
          'Low gate = a low gate', 'Wooden crate = a wooden crate', 'Stone step = a stone step', 'Piano stool = a piano stool', 'Uncle\'s shoulders = an uncle\'s shoulders']),
        list('pfsteered', 'Steered round', 'thing steered round', 'steered round {}', "didn't steer round {}", A('puddle|park bench|sleepy dog|lamp post|duck|bandstand|picnic|litter bin|statue|flower bed')),
        list('pfcheered', 'Cheered by', 'person cheering', 'heard cheers from {}', "didn't hear cheers from {}", A('jogger|grandpa|toddler|postman|gardener|brass band|best friend|ice cream seller|bus driver|football team')),
      ] }));

    S.push(story({ id: 'busrally', group: G1, title: 'The Vintage Bus Rally',
      intro: n => `${childN(n)} spent the day at a rally of old buses, climbing up to the top decks and pretending to be the conductor.`,
      anchor: C('rallybuses', 'Buses', 2, 1, 'boarded', "didn't board", 'buses', 'bus'),
      lists: [
        list('brliked', 'Favourite bus', 'favourite bus', 'liked {} bus best', "didn't like {} bus best", A('cream|maroon|blue|green|yellow|silver|orange|purple|tartan|red')),
        list('brcollected', 'Collected', 'souvenir', 'collected {}', "didn't collect {}", A('paper ticket|badge|postcard|old timetable|toy bus|poster|keyring|route map|pencil|sticker')),
        list('brmunched', 'Stuck beside', 'place the bus broke down', 'got stuck beside {}', 'didn\'t get stuck beside {}', ['Duck pond = a duck pond', 'Cake shop = a cake shop', 'Fire station = a fire station', 'Field of cows = a field of cows', 'Chip shop = a chip shop',
          'Haystack = a haystack', 'Toy shop = a toy shop', 'Muddy ditch = a muddy ditch', 'Football match = a football match', 'Car wash = a car wash']),
      ] }));

    S.push(story({ id: 'soapboxderby', group: G1, title: 'The Soapbox Derby',
      intro: n => `${childN(n)} built soapbox carts with help from their families and rolled down a gentle hill with no engine at all.`,
      anchor: C('haybales', 'Hay bales', 2, 1, 'passed', "didn't pass", 'hay bales', 'hay bale'),
      lists: [
        list('sdseat', 'Seat', 'seat', 'used {} for a seat', "didn't use {} for a seat", A('deckchair|cushion|wooden crate|old armchair|paddling pool|garden chair|suitcase|beanbag|bath|barrel')),
        list('sdshaped', 'Cart shape', 'cart shape', 'drove {} cart', "didn't drive {} cart", ['Banana', 'Rocket', 'Shark', 'Teapot', 'Boot', 'Piano', 'Snail', 'Pencil', 'Sausage', 'Dragon'].map(x => `${x} = a ${x.toLowerCase()}-shaped`)),
        list('sdtooted', 'Horn', 'horn', 'tooted {}', "didn't toot {}", A('bicycle horn|trumpet|kazoo|tin whistle|bugle|foghorn|recorder|rubber duck|trombone|party blower')),
      ] }));

    S.push(story({ id: 'steamrally', group: G1, title: 'The Steam Rally',
      intro: n => `${childN(n)} went to a steam rally in a big field, full of puffing engines with shiny brass pipes.`,
      anchor: C('steamwhistles', 'Whistles', 3, 1, 'heard', "didn't hear", 'whistles', 'whistle'),
      lists: [
        list('srpolished', 'Polished', 'brass part', 'polished {}', "didn't polish {}", A('brass lamp|chimney ring|name plate|bell|copper pipe|pressure dial|steering wheel|lever|door handle|water gauge')),
        list('srate', 'Ate', 'fairground food', 'ate {}', "didn't eat {}", A('toffee apple|hot dog|Candyfloss = candyfloss|waffle|jacket potato|doughnut|pancake|Fudge = fudge|Chips = chips|cream bun')),
        list('srwon', 'Won', 'prize', 'won {}', "didn't win {}", A('goldfish mug|teddy|rosette|toy tractor|coconut|skipping rope|jigsaw|bouncy ball|straw hat|tin robot')),
      ] }));

    S.push(story({ id: 'bikerepair', group: G1, title: 'The Bicycle Repair Class',
      intro: n => `${childN(n)} joined a Saturday class where you learn to pump up tyres, oil a chain and patch a puncture.`,
      anchor: C('punctures', 'Punctures', 2, 1, 'patched', "didn't patch", 'punctures', 'puncture'),
      lists: [
        list('rpadded', 'Added', 'extra', 'added {}', "didn't add {}", A('bell|basket|flag|water bottle|bright lamp|mirror|saddlebag|Streamers = streamers|number plate|squeaky horn')),
        list('rpbike', 'Bicycle', 'bicycle', 'owned {} bicycle', "didn't own {} bicycle", A('rusty|folding|stripy|turquoise|creaky|tiny|shiny|muddy|pink|second-hand')),
        list('rprode', 'Rode home past', 'sight', 'rode home past {}', "didn't ride home past {}", A('canal|bakery|fire station|duck pond|library|football pitch|windmill|school|market|railway bridge')),
      ] }));

    S.push(story({ id: 'steamrollers', group: G1, title: 'The Steamrollers', personName: 'Steamroller', entity: 'steamroller', entities: 'steamrollers', copula: 'is', ownNames: true,
      names: ['Big Bertram', 'Crumpet', 'Dawdling Dan', 'Elephant Foot', 'Gravel Gertie', 'Humphrey', 'Juggernaut', 'Mighty Maud', 'Plodder', 'Squasher'],
      intro: n => `${Cap(WORDS[n])} old steamrollers puff slowly along the lanes, flattening new roads as smooth as a tablecloth.`,
      anchor: count({ id: 'rollerlevers', name: 'Weight', noun: 'weight', start: 6, step: 2, fmt: v => v + ' tonnes', who: 'weighs {} tonnes', neg: "doesn't weigh {} tonnes", less: 'is lighter than', more: 'is heavier than',
        by: d => `weighs ${d} tonnes more than`, subj: 'the steamroller that weighs {} tonnes' }),
      lists: [
        list('slpainted', 'Squashed', 'thing squashed by mistake', 'squashed {} by mistake', 'didn\'t squash {} by mistake', ['Tin can = a tin can', 'Football = a football', 'Sandwich = a sandwich', 'Driver\'s hat = a driver\'s hat', 'Bucket = a bucket',
          'Lunch box = a lunch box', 'Trumpet = a trumpet', 'Pumpkin = a pumpkin', 'Umbrella = an umbrella', 'Traffic cone = a traffic cone'], 'the steamroller that squashed {} by mistake'),
        T('steamroller', 'slflattens', 'Flattens', 'road', 'flattens {}', "doesn't flatten {}", A('car park|country lane|playground|seaside road|farm track|racecourse|cycle path|village street|runway|garden path')),
        T('steamroller', 'slhisses', 'Hisses like', 'sound', 'hisses like {}', "doesn't hiss like {}", A('kettle|goose|frying pan|sleepy snake|bicycle pump|leaky tyre|cross cat|bottle of pop|steam iron|waterfall')),
      ] }));

    S.push(story({ id: 'motorcars', group: G1, title: 'The First Motor Cars', personName: 'Car', entity: 'car', entities: 'cars', copula: 'is', ownNames: true,
      names: ['Autumn Belle', 'Buttercup', 'Clattering Kate', 'Duchess', 'Flying Crumb', 'Grumbling Gus', 'Jitterbug', 'Marigold', 'Rumbletum', 'Tin Teacup'],
      intro: n => `${Cap(WORDS[n])} very old motor cars live in a museum garage, with wooden wheels, brass lamps and no roof to speak of.`,
      anchor: H('brasslamps', 'Brass lamps', 2, 'brass lamps', 'brass lamp', 'the car with {} brass lamps'),
      lists: [
        T('car', 'fmstarts', 'Starts with', 'starting noise', 'starts with {}', "doesn't start with {}", A('cough|bang|splutter|shudder|sneeze|pop|rattle|long groan|hiccup|puff of smoke')),
        T('car', 'fmseats', 'Seats are', 'seats', 'boasts {} seats', "doesn't boast {} seats", N('velvet|red leather|wicker|tartan|striped|buttoned|green|patched|wooden|padded')),
        T('car', 'fmcarries', 'Carries', 'luggage', 'carries {}', "doesn't carry {}", A('picnic hamper|spare wheel|parasol|hat box|toolbox|fishing rod|gramophone|birdcage|stack of rugs|water can')),
      ] }));

    S.push(story({ id: 'wheelwrights', group: G1, title: 'The Wheelwrights', personName: 'Wheelwright', entity: 'wheelwright', entities: 'wheelwrights',
      intro: n => `${Cap(WORDS[n])} wheelwrights made strong wooden wheels in an old workshop that smelled of sawdust.`,
      anchor: C('spokes', 'Spokes', 10, 10, 'carved', "didn't carve", 'spokes', 'spoke'),
      lists: [
        list('wwfor', 'Wheels for', 'vehicle', 'made wheels for {}', "didn't make wheels for {}", A('wheelbarrow|farm cart|dog cart|toy wagon|pony trap|market barrow|caravan|stagecoach|handcart|hay wagon')),
        list('wwtool', 'Tool', 'tool', 'worked with {}', "didn't work with {}", A('mallet|chisel|saw|plane|hand drill|clamp|file|spokeshave|long ruler|hammer')),
        list('wwdrank', 'Wheel rolled into', 'place the wheel rolled', 'chased wheels into {}', 'didn\'t chase wheels into {}', ['Pond = a pond', 'Bakery = a bakery', 'Church hall = a church hall', 'Haystack = a haystack', 'Hen house = a hen house',
          'Tea shop = a tea shop', 'Cabbage patch = a cabbage patch', 'Barber\'s shop = a barber\'s shop', 'Ditch = a ditch', 'School = a school']),
      ] }));

    S.push(story({ id: 'vintagerun', group: G1, title: 'The Vintage Car Run', personName: 'Driver', entity: 'driver', entities: 'drivers',
      intro: n => `${Cap(WORDS[n])} drivers took their very old cars on a slow, rattly run to the seaside, with plenty of stops for repairs.`,
      anchor: C('carstops', 'Stops', 3, 1, 'made', "didn't make", 'stops', 'stop'),
      lists: [
        list('vrwore', 'Wore', 'clothing', 'wore {}', "didn't wear {}", A('flat cap|tweed coat|long scarf|Goggles = goggles|bow tie|straw hat|woolly waistcoat|Gauntlets = gauntlets|raincoat|bobble hat')),
        list('vrstuck', 'Stuck behind', 'hold-up', 'crawled along behind {}', "didn't crawl along behind {}", A('flock of sheep|tractor|milk float|marching band|hay cart|street sweeper|family of ducks|row of cyclists|caravan|wide lorry')),
        list('vrtied', 'Fixed a leak with', 'quick fix', 'plugged leaks with {}', "didn't plug leaks with {}", A('lump of putty|cork|hanky|potato|bit of string|carrot|lolly stick|old sock|cabbage leaf|wax candle')),
      ] }));

    S.push(story({ id: 'bikeinventors', group: G1, title: 'The Bicycle Inventors', personName: 'Inventor', entity: 'inventor', entities: 'inventors',
      intro: n => `${Cap(WORDS[n])} cheerful inventors tried to improve the bicycle, with some very odd results.`,
      anchor: C('bikegears', 'Gears', 5, 1, 'fitted', "didn't fit", 'gears', 'gear'),
      lists: [
        list('bigadget', 'Gadget', 'gadget', 'added {}', "didn't add {}", A('toast rack|built-in umbrella|book stand|sandwich box|musical bell|propeller|windscreen wiper|bubble blower|tea urn|foot warmer')),
        list('bitested', 'Tested on', 'testing place', 'pedalled along {}', "didn't pedal along {}", A('pier|beach|cobbled street|forest path|racetrack|bumpy field|canal path|long corridor|steep hill|tennis court')),
        list('bisold', 'Sold to', 'customer', 'sold bicycles to {}', "didn't sell bicycles to {}", A('baker|head teacher|doctor|duchess|acrobat|librarian|farmer|chimney sweep|singer|mayor')),
      ] }));

    // ---------- Flight (11-20) ----------
    const G2 = 'Flight';

    S.push(story({ id: 'balloonmorning', group: G2, title: 'The Balloon Ride at Sunrise',
      intro: n => `${childN(n)} got up before dawn to float over the countryside in the basket of a hot air balloon.`,
      anchor: count({ id: 'riverscrossed', name: 'Height', noun: 'height', start: 200, step: 100, fmt: v => v + ' m', who: 'floated {} metres up', neg: "didn't float {} metres up", less: 'stayed lower than', more: 'floated higher than',
        by: d => `floated ${d} metres higher than` }),
      lists: [
        list('bmspotted', 'Spotted below', 'sight below', 'spotted {} below', "didn't spot {} below", A('deer|farmhouse|water tower|herd of cows|maze|scarecrow|castle|vineyard|tractor|swimming pool')),
        list('bmballoon', 'Balloon', 'balloon', 'chose {} balloon', "didn't choose {} balloon", A('stripy|rainbow|spotty|checked|golden|starry|zigzag|flowery|silver|patchwork')),
        list('bmsipped', 'Sipped', 'hot drink', 'sipped {}', "didn't sip {}", N('cocoa|mint tea|hot milk|hot blackcurrant|lemon tea|malted milk|warm apple juice|ginger tea|tomato soup|fruit tea')),
      ] }));

    S.push(story({ id: 'gliderclub', group: G2, title: 'The Glider Club Day',
      intro: n => `${childN(n)} each went for a flight with a glider pilot, swooping silently through the sky with no engine.`,
      anchor: C('glidercircles', 'Circles', 2, 1, 'flew', "didn't fly", 'circles', 'circle'),
      lists: [
        list('gcnoticed', 'Flew beside', 'bird', 'waved at {}', "didn't wave at {}", A('buzzard|swallow|skylark|gull|kestrel|goose|heron|red kite|crow|pigeon')),
        list('gcfelt', 'Felt', 'feeling', 'felt {}', "didn't feel {}", N('excited|peaceful|brave|giggly|amazed|hungry|sleepy|proud|curious|weightless')),
        list('gclanded', 'Landed near', 'landing place', 'landed near {}', "didn't land near {}", A('windsock|hedge|parked tractor|clubhouse|wheat field|row of poplars|barn|stile|picnic table|footpath')),
      ] }));

    S.push(story({ id: 'flightsimulator', group: G2, title: 'The Flight Simulator',
      intro: n => `${childN(n)} took turns at the controls of a flight simulator, a pretend cockpit that tips and wobbles but never leaves the ground.`,
      anchor: C('smoothlandings', 'Landings', 2, 1, 'managed', "didn't manage", 'landings', 'landing'),
      lists: [
        list('fspretended', 'Flew to', 'pretend place', 'headed for {}', "didn't head for {}", A('desert island|snowy mountain|busy city|jungle|volcano|coral reef|frozen lake|grassy plain|stormy coast|canyon')),
        list('fspressed', 'Alarms like', 'alarm noise', 'heard alarms like {}', 'didn\'t hear alarms like {}', ['Ducks', 'Doorbells', 'Angry kettles', 'Lasers', 'Car horns',
          'Screaming goats', 'Whistles', 'Cuckoo clocks', 'Trombones', 'Smoke alarms']),
        list('fscopilot', 'Co-pilot', 'co-pilot', 'sat beside {}', "didn't sit beside {}", A('teddy|big sister|best friend|grandpa|toy penguin|teacher|cousin|noisy uncle|rag doll|retired captain')),
      ] }));

    S.push(story({ id: 'airshipmuseum', group: G2, title: 'The Airship Museum',
      intro: n => `${childN(n)} explored a museum about airships, the giant flying machines that floated along like enormous silver whales.`,
      anchor: C('museumladders', 'Ladders', 2, 1, 'climbed', "didn't climb", 'ladders', 'ladder'),
      lists: [
        list('amtried', 'Dressed up in', 'costume', 'dressed up in {}', "didn't dress up in {}", A('peaked cap|leather jacket|white apron|long scarf|tall hat|flying helmet|navy blazer|sailor suit|evening gown|boiler suit')),
        list('amliked', 'Liked best', 'favourite exhibit', 'liked {} best', "didn't like {} best", A('model hangar|dining table|silver bell|propeller|map room|folding bunk|brass telescope|galley|radio desk|cutaway engine')),
        list('ambought', 'Bought', 'souvenir', 'bought {}', "didn't buy {}", A('jigsaw|balloon|tea towel|notebook|rubber|fridge magnet|pop-up book|bookmark|snow globe|mug')),
      ] }));

    S.push(story({ id: 'rubberbandplanes', group: G2, title: 'The Rubber Band Planes',
      intro: n => `${childN(n)} built light wooden planes with propellers powered by twisted rubber bands, then let them go in the school hall.`,
      anchor: count({ id: 'bandtwists', name: 'Distance', noun: 'distance', start: 4, step: 2, fmt: v => v + ' m', who: 'reached {} metres', neg: "didn't reach {} metres", less: 'flew less far than', more: 'flew further than',
        by: d => `flew ${d} metres further than` }),
      lists: [
        list('rbdecorated', 'Decorated with', 'decoration', 'decorated wings with {}', "didn't decorate wings with {}", N('stripes|stars|lightning bolts|feathers|flames|polka dots|zigzags|smiley faces|checks|shark teeth')),
        list('rbhit', 'Flew into', 'thing flown into', 'bumped into {}', "didn't bump into {}", A('curtain|piano|basketball hoop|climbing frame|head teacher|noticeboard|stack of chairs|clock|pot plant|stage light')),
        list('rbmended', 'Mended with', 'mending thing', 'made repairs with {}', "didn't make repairs with {}", N('sticky tape|glue|string|paper clips|plasters|ribbon|lolly sticks|wool|modelling clay|drinking straws')),
      ] }));

    S.push(story({ id: 'grandairships', group: G2, title: 'The Grand Airships', personName: 'Airship', entity: 'airship', entities: 'airships', copula: 'is', ownNames: true,
      names: ['Aurora', 'Bluebird', 'Cloud Duchess', 'Drifting Daisy', 'Empress', 'Floating Pearl', 'Gentle Giant', 'Moon Maiden', 'Silver Lining', 'Thistledown'],
      intro: n => `${Cap(WORDS[n])} grand airships drift across the sky, with carpets on the floor and passengers waving from the windows.`,
      anchor: H('airshippropellers', 'Propellers', 2, 'propellers', 'propeller', 'the airship with {} propellers'),
      lists: [
        T('airship', 'galooks', 'Looks like', 'shape', 'looks like {}', "doesn't look like {}", A('whale|cucumber|ostrich egg|fat pencil|loaf of bread|sausage|lemon|submarine|rugby ball|cocoon')),
        T('airship', 'gaoffers', 'Boasts', 'feature', 'boasts {}', "doesn't boast {}", A('ballroom|library|tea lounge|grand piano|barber shop|viewing deck|art gallery|post office|games room|tiny garden')),
        T('airship', 'gafloats', 'Floats over', 'place', 'floats over {}', "doesn't float over {}", A('harbour|desert|city park|mountain lake|wheat field|long beach|deep valley|vineyard|racecourse|forest')),
      ] }));

    S.push(story({ id: 'flyingmachines', group: G2, title: 'The Early Flying Machines', personName: 'Machine', entity: 'machine', entities: 'machines', copula: 'is', ownNames: true,
      names: ['Aerohopper', 'Batwing', 'Contraption', 'Daredevil Duck', 'Flapdoodle', 'Grasshopper', 'Hopeful', 'Leapfrogger', 'Nearly There', 'Whirlabout'],
      intro: n => `It is long ago, and ${WORDS[n]} home-made flying machines wait at the edge of a field. Not one of them has got very far off the ground yet.`,
      anchor: count({ id: 'machinewings', name: 'Distance', noun: 'distance', start: 5, step: 5, fmt: v => v + ' m', who: 'flies {} metres', neg: "doesn't fly {} metres", less: 'flies less far than', more: 'flies further than',
        by: d => `flies ${d} metres further than`, subj: 'the machine that flies {} metres' }),
      lists: [
        T('machine', 'emmade', 'Made from', 'material', 'is made from {}', "isn't made from {}", N('bamboo|canvas|old bedsheets|bicycle parts|wicker|silk|broom handles|umbrellas|brown paper|fishing rods')),
        T('machine', 'emtakes', 'Takes off from', 'starting place', 'takes off from {}', "doesn't take off from {}", A('barn roof|grassy slope|wooden ramp|farm cart|sand dune|jetty|garden wall|village green|springboard|railway truck')),
        T('machine', 'emends', 'Ends up in', 'landing place', 'ends up in {}', "doesn't end up in {}", A('haystack|frog pond|muddy ditch|cabbage patch|tall hedge|pigsty|apple tree|bramble bush|pile of leaves|snowdrift')),
      ] }));

    S.push(story({ id: 'balloonstitchers', group: G2, title: 'The Balloon Stitchers', personName: 'Stitcher', entity: 'stitcher', entities: 'stitchers',
      intro: n => `${Cap(WORDS[n])} stitchers worked in a huge light room, sewing long strips of bright cloth into hot air balloons.`,
      anchor: C('clothpanels', 'Panels', 10, 10, 'joined', "didn't join", 'panels', 'panel'),
      lists: [
        list('bsshape', 'Balloon shape', 'balloon shape', 'made {} balloon', "didn't make {} balloon", ['Bear', 'Cupcake', 'Star', 'Tortoise', 'Teacup', 'Bee', 'House', 'Pineapple', 'Frog', 'Castle'].map(x => `${x} = a ${x.toLowerCase()}-shaped`)),
        list('bsthread', 'Tested seams by', 'seam test', 'tested seams by {}', 'didn\'t test seams by {}', ['Jumping', 'Blowing hard', 'Pouring water', 'Tugging', 'Swinging',
          'Sitting inside', 'Squinting', 'Bouncing', 'Counting stitches', 'Using a hose']),
        list('bslost', 'Lost', 'lost thing', 'lost {} in a heap of cloth', "didn't lose {} in a heap of cloth", A('thimble|tape measure|button|sandwich|pair of glasses|pencil|slipper|hairbrush|pin cushion|teaspoon')),
      ] }));

    S.push(story({ id: 'windtunnel', group: G2, title: 'The Wind Tunnel Testers', personName: 'Tester', entity: 'tester', entities: 'testers',
      intro: n => `${Cap(WORDS[n])} testers worked with a giant fan, blowing air at model planes to see which ones flew best and often losing things themselves.`,
      anchor: C('modelplanes', 'Models', 3, 1, 'tried', "didn't try", 'models', 'model'),
      lists: [
        list('wtblew', 'Blown away', 'thing blown away', 'chased {}', "didn't chase {}", A('woolly hat|shopping bag|umbrella|lab coat|wig|newspaper|silk scarf|crisp packet|feather duster|straw boater')),
        list('wtwrote', 'Notes on', 'notepaper', 'scribbled on {}', "didn't scribble on {}", A('clipboard|shirt cuff|blackboard|envelope|napkin|graph pad|paper plate|calendar|roll of wallpaper|cardboard box')),
        list('wtwore', 'Hair like', 'hairdo', 'ended up with hair like {}', 'didn\'t end up with hair like {}', ['Dandelion = a dandelion', 'Broom = a broom', 'Hedgehog = a hedgehog', 'Ice cream swirl = an ice cream swirl', 'Haystack = a haystack',
          'Mop = a mop', 'Pineapple = a pineapple', 'Bird\'s nest = a bird\'s nest', 'Cactus = a cactus', 'Startled poodle = a startled poodle']),
      ] }));

    S.push(story({ id: 'airfieldmechanics', group: G2, title: 'The Airfield Mechanics', personName: 'Mechanic', entity: 'mechanic', entities: 'mechanics',
      intro: n => `${Cap(WORDS[n])} mechanics looked after the little planes at a grassy airfield, getting them ready for the summer air show.`,
      anchor: C('planebolts', 'Bolts', 10, 10, 'tightened', "didn't tighten", 'bolts', 'bolt'),
      lists: [
        list('afpainted', 'Painted on a plane', 'painted picture', 'painted {} on a plane', "didn't paint {} on a plane", A('swallow|golden sun|smiling shark|shooting star|rainbow|bumblebee|chequered band|dragon|four-leaf clover|crown')),
        list('affound', 'In the hangar', 'hangar find', 'discovered {} in a hangar', "didn't discover {} in a hangar", A('robin|family of mice|hedgehog|barn owl|wren|stray kitten|lost glove|bat|squirrel|blackbird')),
        list('afsnacked', 'Elevenses', 'snack', 'snacked on {}', "didn't snack on {}", A('bacon roll|ginger biscuit|apple turnover|cheese scone|Egg sandwiches = egg sandwiches|pork pie|iced bun|banana|Toast = toast|Fruitcake = fruitcake')),
      ] }));

    // ---------- Messages (21-30) ----------
    const G3 = 'Messages';

    S.push(story({ id: 'morseclub', group: G3, title: 'The Morse Code Club',
      intro: n => `${childN(n)} joined a club where you send messages in Morse code, using nothing but dots and dashes.`,
      anchor: C('morsemessages', 'Messages', 3, 1, 'sent', "didn't send", 'messages', 'message'),
      lists: [
        list('mctapped', 'Signalled with', 'signal', 'signalled with {}', "didn't signal with {}", A('torch|buzzer|wooden spoon|whistle|bicycle bell|drum|saucepan lid|mirror|tambourine|table lamp')),
        list('mcabout', 'Messages about', 'subject', 'chatted about {}', "didn't chat about {}", N('football|custard|homework|snow|dinosaurs|lost socks|pirates|birthdays|hamsters|breakfast')),
        list('mcsat', 'Sat in', 'place', 'sat in {}', "didn't sit in {}", A('treehouse|garden shed|tent|hammock|wheelbarrow|window seat|blanket den|empty bath|summerhouse|attic')),
      ] }));

    S.push(story({ id: 'semaphore', group: G3, title: 'The Semaphore Practice',
      intro: n => `${childN(n)} learned semaphore, spelling out words to each other across a beach by waving a pair of flags.`,
      anchor: C('semaphorewords', 'Words', 2, 1, 'spelled', "didn't spell", 'words', 'word'),
      lists: [
        list('spflags', 'Flags', 'flags', 'waved {} flags', "didn't wave {} flags", N('red and yellow|blue and white|green|orange|black and white|pink|purple|stripy|silver|spotty')),
        list('spstood', 'Stood on', 'perch', 'stood on {}', "didn't stand on {}", A('sea wall|rock|picnic table|sand dune|upturned boat|wooden post|breakwater|bench|lifeguard chair|crate')),
        list('spconfused', 'Confused', 'onlooker', 'confused {}', "didn't confuse {}", A('seagull|passing ship|ice cream seller|swimmer|dog walker|fisherman|surfer|kite flyer|crab|sunbather')),
      ] }));

    S.push(story({ id: 'crystalradio', group: G3, title: 'The Crystal Radio Set',
      intro: n => `${childN(n)} made crystal radios at a weekend workshop, simple sets that work without a plug or a battery.`,
      anchor: C('radiostations', 'Stations', 2, 1, 'found', "didn't find", 'stations', 'station'),
      lists: [
        list('rawound', 'Wire round', 'coil holder', 'wound wire round {}', "didn't wind wire round {}", A('cardboard tube|jam jar|plastic bottle|rolling pin|flowerpot|wooden dowel|tin mug|beaker|broom handle|yoghurt pot')),
        list('raheard', 'Listened to', 'programme', 'listened to {}', "didn't listen to {}", A('news report|brass band|cricket match|play|weather forecast|quiz|choir|comedy show|story|jazz trio')),
        list('rahung', 'Aerial on', 'aerial place', 'hung aerials from {}', "didn't hang aerials from {}", A('curtain rail|washing line|apple tree|bookcase|fence|coat stand|shelf|balcony|shed|clothes horse')),
      ] }));

    S.push(story({ id: 'codewheels', group: G3, title: 'The Code Wheel Workshop',
      intro: n => `${childN(n)} made cardboard code wheels that turn secret letters into real ones, then left notes for each other all over the house.`,
      anchor: C('crackedcodes', 'Codes', 2, 1, 'cracked', "didn't crack", 'codes', 'code'),
      lists: [
        list('cwink', 'Ink', 'ink', 'wrote in {} ink', "didn't write in {} ink", N('green|purple|invisible|gold|brown|red|pink|orange|silver|turquoise')),
        list('cwhid', 'Hid a note in', 'hiding place', 'hid notes in {}', "didn't hide notes in {}", A('teapot|slipper|bread bin|piano stool|coat pocket|flower vase|cereal box|umbrella stand|cuckoo clock|sock drawer')),
        list('cwnick', 'Code name', 'code name', 'signed off as {}', "didn't sign off as {}", ['Agent Custard', 'Silent Hedgehog', 'Badger', 'Midnight Biscuit', 'Captain Noodle', 'Shadow', 'Marmalade', 'Double Trouble', 'Professor Pickle', 'Night Owl'].map(x => `${x} = ${x}`)),
      ] }));

    S.push(story({ id: 'typewriterday', group: G3, title: 'The Typewriter Day',
      intro: n => `${childN(n)} had a go on clattering old typewriters at a museum, where a bell goes ding at the end of every line.`,
      anchor: C('typedlines', 'Lines', 10, 10, 'typed', "didn't type", 'lines', 'line'),
      lists: [
        list('twwrote', 'Wrote', 'piece of writing', 'wrote {}', "didn't write {}", A('mystery|poem|recipe|letter|joke|shopping list|play|newspaper story|diary page|thank-you note')),
        list('twused', 'Typewriter', 'typewriter', 'used {} typewriter', "didn't use {} typewriter", A('black|cream|squeaky|tiny|green|heavy|red|rusty|portable|wonky')),
        list('twgot', 'Got inky', 'inky thing', 'got ink on {}', "didn't get ink on {}", A('nose|thumb|sleeve|sock|collar|sandwich|chin|hair ribbon|elbow|clean hanky')),
      ] }));

    S.push(story({ id: 'signaltowers', group: G3, title: 'The Signal Towers', personName: 'Tower', entity: 'tower', entities: 'towers', copula: 'is', ownNames: true,
      names: ['Arrow Tower', 'Beacon Tower', 'Crow Tower', 'Falcon Tower', 'Gable Tower', 'Hilltop Tower', 'Lookout Tower', 'Pepper Tower', 'Sentry Tower', 'Weather Tower'],
      intro: n => `It is long ago, and ${WORDS[n]} signal towers stand on the hills, passing messages from one to the next by moving big wooden arms.`,
      anchor: H('signalarms', 'Wooden arms', 2, 'wooden arms', 'wooden arm', 'the tower with {} wooden arms'),
      lists: [
        T('tower', 'stoverlooks', 'Overlooks', 'view', 'overlooks {}', "doesn't overlook {}", A('harbour|market town|river|moor|fishing village|forest|lighthouse|canal|castle|row of cottages')),
        T('tower', 'stpasses', 'Passes on', 'news', 'sends {}', "doesn't send {}", N('storm warnings|ship arrivals|birthday news|lost dog notices|good news|race results|fish prices|tide times|wedding plans|fog reports')),
        T('tower', 'sthomes', 'Home to', 'animal', 'shelters {}', "doesn't shelter {}", A('ginger cat|pair of owls|goat|sheepdog|tame jackdaw|tortoise|hen|parrot|family of bats|rabbit')),
      ] }));

    S.push(story({ id: 'messagepigeons', group: G3, title: 'The Message Pigeons', personName: 'Pigeon', entity: 'pigeon', entities: 'pigeons', copula: 'is', ownNames: true,
      names: ['Biscuit', 'Commodore', 'Dumpling', 'Flash', 'Hurry Home', 'Little Feather', 'Pebble', 'Sky Rocket', 'Tailwind', 'Zoomer'],
      intro: n => `${Cap(WORDS[n])} clever pigeons carry tiny messages tied to their legs, and always find the way home.`,
      anchor: H('pigeonmedals', 'Medals', 2, 'medals', 'medal', 'the pigeon with {} medals'),
      lists: [
        T('pigeon', 'mpcarries', 'Carries', 'message', 'carries {}', "doesn't carry {}", N('love letters|secret plans|shopping lists|weather reports|jokes|birthday wishes|chess moves|recipes|treasure maps|apologies')),
        T('pigeon', 'mplives', 'Lives in', 'home', 'lives in {}', "doesn't live in {}", A('loft|clock tower|garden shed|barn|boathouse|attic|rooftop coop|railway arch|windmill|wooden hut')),
        T('pigeon', 'mploves', 'Loves', 'treat', 'loves {}', "doesn't love {}", N('peas|corn|toast crumbs|sunflower seeds|raisins|barley|cake|peanuts|lettuce|porridge oats')),
      ] }));

    S.push(story({ id: 'telegramriders', group: G3, title: 'The Telegram Riders', personName: 'Rider', entity: 'rider', entities: 'riders',
      intro: n => `${Cap(WORDS[n])} telegram riders pedalled round town long ago with urgent messages in their leather pouches.`,
      anchor: C('telegrams', 'Telegrams', 10, 10, 'delivered', "didn't deliver", 'telegrams', 'telegram'),
      lists: [
        list('trnews', 'Best news', 'best news', 'brought news of {}', "didn't bring news of {}", A('new baby|lost parrot|wedding|big win|surprise visit|new job|late train|birthday party|puppy|safe arrival')),
        list('trchased', 'Chased by', 'chaser', 'outran {}', "didn't outrun {}", A('cross goose|terrier|cockerel|billy goat|runaway hoop|noisy turkey|bulldog|spaniel|cheeky pony|sheep')),
        list('trcap', 'Short cut', 'short cut', 'cut through {}', 'didn\'t cut through {}', ['Cabbage patch = a cabbage patch', 'Church hall = a church hall', 'Stream = a stream', 'Kitchen = a kitchen', 'Duck pond = a duck pond',
          'Laundry = a laundry', 'Orchard = an orchard', 'Tea room = a tea room', 'Cricket match = a cricket match', 'Barn dance = a barn dance']),
      ] }));

    S.push(story({ id: 'towncriers', group: G3, title: 'The Town Criers', personName: 'Crier', entity: 'crier', entities: 'criers',
      intro: n => `${Cap(WORDS[n])} town criers stood in the market square and bellowed out the news, ringing a big brass bell to make everyone listen.`,
      anchor: C('crierrings', 'Rings', 5, 1, 'gave', "didn't give", 'rings', 'ring'),
      lists: [
        list('tcannounced', 'Announced', 'announcement', 'announced {}', "didn't announce {}", A('cake sale|lost kitten|village fair|new bridge|cricket match|talent show|bargain on boots|dance|tug of war|flower show')),
        list('tcsoothed', 'Soothed throat with', 'throat soother', 'took {} for a sore throat', "didn't take {} for a sore throat", N('honey|lemon tea|blackcurrant jam|peppermints|warm milk|ginger|ice cream|onion soup|cherry juice|butterscotch')),
        list('tcwore', 'Coat', 'coat', 'buttoned up {} coat', "didn't button up {} coat", A('scarlet|emerald|navy|golden|plum|striped|velvet|tartan|long blue|braided')),
      ] }));

    S.push(story({ id: 'posterprinters', group: G3, title: 'The Poster Printers', personName: 'Printer', entity: 'printer', entities: 'printers',
      intro: n => `${Cap(WORDS[n])} printers worked a creaking old press, setting every letter by hand and hanging the wet posters up to dry.`,
      anchor: C('postersmade', 'Posters', 10, 10, 'finished', "didn't finish", 'posters', 'poster'),
      lists: [
        list('ppadvert', 'Posters for', 'event', 'advertised {}', "didn't advertise {}", A('circus|barn dance|jumble sale|boat race|puppet show|concert|chess match|fireworks display|play|beard contest')),
        list('ppink', 'Ink', 'ink', 'used {} ink', "didn't use {} ink", N('black|crimson|royal blue|emerald|orange|purple|gold|chocolate brown|pink|turquoise')),
        list('ppspelled', 'Dropped', 'thing dropped', 'dropped {}', "didn't drop {}", A('box of letters|pot of glue|teacup|wooden ruler|sponge|ink roller|jam doughnut|pile of paper|mop|pair of tweezers')),
      ] }));

    // ---------- Everyday inventions (31-40) ----------
    const G4 = 'Everyday inventions';

    S.push(story({ id: 'fasteningtest', group: G4, title: 'The Great Fastening Test',
      intro: n => `${childN(n)} raced to do up two coats each as fast as they could, to find out which kind of fastening is the quickest.`,
      anchor: count({ id: 'coatsfastened', name: 'Time taken', noun: 'time taken', start: 20, step: 5, fmt: v => v + ' seconds', who: 'took {} seconds', neg: "didn't take {} seconds", less: 'was quicker than', more: 'was slower than',
        by: d => `took ${d} seconds longer than` }),
      lists: [
        list('ftfastening', 'Fastening', 'fastening', 'tested {}', "didn't test {}", N('zips|buttons|toggles|buckles|poppers|hooks|bows|sticky strips|drawstrings|laces')),
        list('ftcoat', 'Coats were', 'kind of coat', 'picked {} coats', "didn't pick {} coats", N('furry|yellow|waterproof|tartan|padded|denim|knitted|spotty|velvet|silver')),
        list('fttimed', 'Timed with', 'timer', 'kept time with {}', "didn't keep time with {}", A('stopwatch|egg timer|kitchen clock|wristwatch|alarm clock|song|sand timer|drum|phone|metronome')),
      ] }));

    S.push(story({ id: 'umbrellatest', group: G4, title: 'The Umbrella Test',
      intro: n => `${childN(n)} stood under umbrellas in the garden while a friend emptied watering cans over the top, to see which one kept the rain off best.`,
      anchor: C('wateringcans', 'Watering cans', 2, 1, 'survived', "didn't survive", 'watering cans', 'watering can'),
      lists: [
        list('uthandle', 'Handle', 'handle', 'gripped {} handle', "didn't grip {} handle", ['Duck', 'Parrot', 'Horse', 'Dragon', 'Fox', 'Swan', 'Owl', 'Fish', 'Rabbit', 'Elephant'].map(x => `${x} = ${/^[AEIOU]/.test(x) ? 'an' : 'a'} ${x.toLowerCase()}-headed`)),
        list('utpattern', 'Pattern', 'pattern', 'chose {} umbrella', "didn't choose {} umbrella", A('stripy|spotty|see-through|checked|flowery|rainbow|starry|plain black|zigzag|frilly')),
        list('utkept', 'Kept dry', 'thing kept dry', 'kept {} dry', "didn't keep {} dry", A('teddy|paper crown|biscuit|library book|straw hat|newspaper|sleepy cat|woolly jumper|birthday card|cake')),
      ] }));

    S.push(story({ id: 'mysterytins', group: G4, title: 'The Mystery Tins',
      intro: n => `${childN(n)} found a cupboard full of tins with no labels on, and tried to guess what was inside by giving them a shake.`,
      anchor: C('tinsguessed', 'Tins', 2, 1, 'guessed', "didn't guess", 'tins', 'tin'),
      lists: [
        list('mtfound', 'Found inside', 'food', 'discovered {}', "didn't discover {}", N('peaches|baked beans|tomato soup|pineapple|sardines|custard|sweetcorn|pears|spaghetti hoops|rice pudding')),
        list('mtblamed', 'Blamed', 'suspect', 'blamed {} for missing labels', "didn't blame {} for missing labels", A('baby brother|hungry goat|puppy|leaky pipe|mouse|snail|naughty parrot|big sister|damp wall|curious cat')),
        list('mtmade', 'Built with empties', 'thing built', 'built {} from empty tins', "didn't build {} from empty tins", A('robot|castle|pair of stilts|pencil pot|drum kit|tower|telephone|skittle set|flower planter|money box')),
      ] }));

    S.push(story({ id: 'oldkitchen', group: G4, title: 'The Old-fashioned Kitchen',
      intro: n => `${childN(n)} spent a morning in a museum kitchen from long ago, where every gadget is worked by turning a handle.`,
      anchor: C('turnedhandles', 'Handles', 2, 1, 'turned', "didn't turn", 'handles', 'handle'),
      lists: [
        list('okgadget', 'Tried', 'gadget', 'tested {}', "didn't test {}", A('butter churn|mangle|apple peeler|coffee grinder|egg whisk|bean slicer|knife cleaner|sausage maker|flour sifter|nut grater')),
        list('okmade', 'Made', 'food made', 'made {}', "didn't make {}", N('scones|lemonade|oatcakes|raspberry jam|ice cream|soda bread|pancakes|toffee|gingerbread|shortbread')),
        list('okwore', 'Wore', 'clothing', 'wore {}', "didn't wear {}", A('frilly cap|long apron|shawl|waistcoat|pinafore|bow tie|bonnet|neckerchief|pair of clogs|stiff collar')),
      ] }));

    S.push(story({ id: 'inventionfair', group: G4, title: 'The Invention Fair',
      intro: n => `${childN(n)} showed off their own inventions at the school invention fair, and everyone who came dropped a vote in a box.`,
      anchor: C('fairvotes', 'Votes', 10, 10, 'won', "didn't win", 'votes', 'vote'),
      lists: [
        list('ifinvented', 'Invented', 'invention', 'invented {}', "didn't invent {}", A('sock finder|snore stopper|pea catcher|bed maker|homework holder|shoe polisher|biscuit dunker|cat entertainer|page turner|jam spreader')),
        list('ifused', 'Built from', 'material', 'used {}', "didn't use {}", N('cardboard boxes|coat hangers|egg cartons|toy bricks|bottle tops|springs|drainpipes|pegs|bicycle wheels|wooden spoons')),
        list('ifspill', 'Startled', 'person startled', 'startled {}', "didn't startle {}", A('judge|head teacher|grandad|photographer|little brother|caretaker|visiting dog|lollipop lady|mayor|school cook')),
      ] }));

    S.push(story({ id: 'vacuumcleaners', group: G4, title: 'The Old Vacuum Cleaners', personName: 'Vacuum cleaner', entity: 'vacuum cleaner', entities: 'vacuum cleaners', copula: 'is', ownNames: true,
      names: ['Bellows', 'Crumbeater', 'Dustin Downe', 'Fluffy Morris', 'Gobbler', 'Nozzle', 'Rumbler', 'Slurpington', 'Tornado Tim', 'Whoosh'],
      intro: n => `${Cap(WORDS[n])} elderly vacuum cleaners live at a museum of household gadgets, and all of them still work, more or less.`,
      anchor: count({ id: 'vacuumbrushes', name: 'Age', noun: 'age', start: 40, step: 10, fmt: v => v + ' years', who: 'is {} years old', neg: "isn't {} years old", less: 'is younger than', more: 'is older than',
        by: d => `is ${d} years older than`, subj: 'the cleaner that is {} years old' }),
      lists: [
        T('vacuum cleaner', 'vcswallowed', 'Once swallowed', 'thing swallowed', 'once swallowed {}', "never swallowed {}", A('sock|toy soldier|teaspoon|bunch of keys|hair ribbon|jigsaw piece|marble|button|feather boa|postage stamp')),
        T('vacuum cleaner', 'vcroars', 'Sounds like', 'noise', 'sounds like {}', "doesn't sound like {}", A('lion|steam train|motorbike|howling wolf|snoring uncle|tuba|swarm of bees|helicopter|thunderstorm|grumpy bear')),
        list('vccoloured', 'Was used as', 'odd job', 'worked as {}', 'didn\'t work as {}', ['Leaf blower = a leaf blower', 'Goat dryer = a goat dryer', 'Balloon pump = a balloon pump', 'Doorstop = a doorstop', 'Footstool = a footstool',
          'Hair dryer = a hair dryer', 'Scarecrow = a scarecrow', 'Snow machine = a snow machine', 'Coat stand = a coat stand', 'Plant pot = a plant pot'], 'the cleaner that worked as {}'),
      ] }));

    S.push(story({ id: 'gadgetshops', group: G4, title: 'The Gadget Shops', personName: 'Shop', entity: 'shop', entities: 'shops', copula: 'is', ownNames: true,
      names: ['Bits and Bobs', 'Curious Corner', 'Doodads', 'Everything Else', 'Gizmo Den', 'Handy Hands', 'Nifty Things', 'Odds and Ends', 'Thingummy', 'Whatnots'],
      intro: n => `${Cap(WORDS[n])} little shops sell useful gadgets on the same winding street, with windows so full that you can hardly see inside.`,
      anchor: H('shopshelves', 'Shelves', 5, 'shelves', 'shelf', 'the shop with {} shelves'),
      lists: [
        T('shop', 'gssells', 'Famous for', 'best seller', 'sells {}', "doesn't sell {}", N('tin openers|egg timers|clothes pegs|umbrellas|torches|rolling pins|whistles|scissors|bottle brushes|jam funnels')),
        T('shop', 'gswindow', 'In the window', 'window display', 'displays {} in a window', "doesn't display {} in a window", A('giant teapot|model train|toy owl|tower of buckets|clockwork monkey|huge key|wooden nose|row of kettles|dancing puppet|golden spoon')),
        T('shop', 'gsdoor', 'Door', 'door', 'boasts {} door', "doesn't boast {} door", A('yellow|squeaky|round|green|revolving|stripy|tiny|glass|crooked|purple')),
      ] }));

    S.push(story({ id: 'umbrellarepairs', group: G4, title: 'The Umbrella Repairers', personName: 'Repairer', entity: 'repairer', entities: 'repairers',
      intro: n => `${Cap(WORDS[n])} repairers ran a busy little workshop, where umbrellas blown inside out by the wind were made as good as new.`,
      anchor: C('umbrellasfixed', 'Umbrellas', 10, 10, 'fixed', "didn't fix", 'umbrellas', 'umbrella'),
      lists: [
        list('urfound', 'Fell out', 'thing that fell out', 'discovered {} inside', "didn't discover {} inside", A('bus ticket|toffee|love letter|glove|autumn leaf|spider|coin|paper hat|shopping list|lost earring')),
        list('urhandle', 'New handle', 'handle', 'carved {} handle', "didn't carve {} handle", A('curly|silver|bamboo|bird-shaped|plain|cherrywood|knobbly|polished|walnut|twisted')),
        list('urserved', 'Served', 'customer', 'served {}', "didn't serve {}", A('opera singer|postman|bride|detective|weather reporter|sailor|nanny|bank clerk|schoolboy|golfer')),
      ] }));

    S.push(story({ id: 'bulbtesters', group: G4, title: 'The Light Bulb Testers', personName: 'Tester', entity: 'tester', entities: 'testers',
      intro: n => `${Cap(WORDS[n])} testers spent all day in a factory switching light bulbs on and off, to make sure that every one would glow.`,
      anchor: C('bulbschecked', 'Bulbs', 10, 10, 'checked', "didn't check", 'bulbs', 'bulb'),
      lists: [
        list('btglasses', 'Glasses', 'glasses', 'chose {} glasses', "didn't choose {} glasses", N('green|blue|pink|yellow|brown|purple|round|square|tiny|enormous')),
        list('btmade', 'Bulb shape', 'bulb shape', 'admired {} bulb', "didn't admire {} bulb", ['Candle', 'Pear', 'Star', 'Globe', 'Flame', 'Spiral', 'Mushroom', 'Heart', 'Teardrop', 'Tube'].map(x => `${x} = a ${x.toLowerCase()}-shaped`)),
        list('bthummed', 'Whispered', 'whisper', 'whispered {} to every bulb', 'didn\'t whisper {} to every bulb', ['Wakey wakey = "wakey wakey"', 'Good morning = "good morning"', 'Aha = "aha"', 'Next please = "next please"', 'Shine on = "shine on"',
          'Hello sunshine = "hello sunshine"', 'Off you go = "off you go"', 'Ooh lovely = "ooh lovely"', 'Too bright = "too bright"', 'Night night = "night night"']),
      ] }));

    S.push(story({ id: 'zipworkers', group: G4, title: 'The Zip Factory Workers', personName: 'Worker', entity: 'worker', entities: 'workers',
      intro: n => `${Cap(WORDS[n])} workers ran clattering machines in a zip factory, where every tiny tooth has to fit exactly with its neighbour.`,
      anchor: C('zipsmade', 'Zips', 10, 10, 'finished', "didn't finish", 'zips', 'zip'),
      lists: [
        list('zwfor', 'Zips for', 'thing with a zip', 'made zips for {}', "didn't make zips for {}", N('anoraks|tents|pencil cases|boots|suitcases|sleeping bags|cushions|wetsuits|handbags|onesies')),
        list('zwcolour', 'Stuck in a zip', 'thing caught in a zip', 'got {} stuck in a zip', 'didn\'t get {} stuck in a zip', ['Tie = a tie', 'Jumper = a jumper', 'Tea towel = a tea towel', 'Sock = a sock', 'Scarf = a scarf',
          'Shoelace = a shoelace', 'Sandwich bag = a sandwich bag', 'Shirt tail = a shirt tail', 'Newspaper = a newspaper', 'Feather = a feather']),
        list('zwtested', 'Tested on', 'testing thing', 'tested samples on {}', "didn't test samples on {}", A('teddy|tea cosy|lunch bag|shop dummy|apron|snoozing boss|woolly hat|rain cape|doll|curtain')),
      ] }));

    // ---------- Clever machines (41-50) ----------
    const G5 = 'Clever machines';

    S.push(story({ id: 'popoutclocks', group: G5, title: 'The Pop-out Clock Workshop',
      intro: n => `${childN(n)} made their own clocks like cuckoo clocks at a workshop, except that something much sillier than a cuckoo popped out.`,
      anchor: C('clockcogs', 'Cogs', 3, 1, 'fitted', "didn't fit", 'cogs', 'cog'),
      lists: [
        list('pcpops', 'Pops out', 'thing that pops out', 'chose {} to pop out', "didn't choose {} to pop out", A('frog|penguin|sausage|pirate|dinosaur|astronaut|teacup|mouse|robot|pineapple')),
        list('pcsound', 'Sound', 'sound', 'recorded {}', "didn't record {}", A('quack|burp|trumpet blast|giggle|moo|doorbell|sneeze|snore|roar|yodel')),
        list('pcpainted', 'Pops out at', 'time to pop out', 'set alarms for {}', 'didn\'t set alarms for {}', ['Breakfast', 'Teatime', 'Bath time', 'Bedtime', 'Midnight',
          'Lunchtime', 'Sunrise', 'Playtime', 'Home time', 'Story time']),
      ] }));

    S.push(story({ id: 'watermillvisit', group: G5, title: 'The Watermill Visit',
      intro: n => `${childN(n)} visited an old watermill, where a huge wooden wheel turns in the stream and grinds corn into flour.`,
      anchor: C('flourbags', 'Flour bags', 2, 1, 'filled', "didn't fill", 'flour bags', 'flour bag'),
      lists: [
        list('wvspotted', 'By the stream', 'wildlife', 'spotted {}', "didn't spot {}", A('kingfisher|otter|water vole|dragonfly|trout|moorhen|frog|heron|duckling|wagtail')),
        list('wvbaked', 'Baked', 'thing baked', 'baked {}', "didn't bake {}", N('bread rolls|scones|gingerbread|muffins|biscuits|cheese straws|pretzels|fruit loaf|cupcakes|pizza')),
        list('wvdusty', 'Got floury', 'floury thing', 'brushed flour off {}', "didn't brush flour off {}", A('nose|jumper|hat|left boot|camera|rucksack|eyebrow|scarf|notebook|teddy')),
      ] }));

    S.push(story({ id: 'chainreaction', group: G5, title: 'The Chain Reaction Machine',
      intro: n => `${childN(n)} set up long chain reactions in the living room, where one push sends something rolling, tipping and toppling all the way to the end.`,
      anchor: C('dominoes', 'Dominoes', 10, 10, 'toppled', "didn't topple", 'dominoes', 'domino'),
      lists: [
        list('crused', 'Started with', 'starter', 'rolled {} first', "didn't roll {} first", A('marble|tennis ball|toy car|orange|cotton reel|roller skate|golf ball|tin can|hoop|wooden train')),
        list('crended', 'At the end', 'ending', 'ended with {}', "didn't end with {}", A('ringing bell|popped balloon|splash|burst of confetti|falling curtain|toppling tower|loud gong|puff of flour|jumping frog|bright light')),
        list('crspoiled', 'Set off early by', 'spoiler', 'got interrupted by {}', "didn't get interrupted by {}", A('playful kitten|baby sister|draught|bouncy dog|clumsy dad|fly|slammed door|sneeze|escaped hamster|nosy neighbour')),
      ] }));

    S.push(story({ id: 'pulleychallenge', group: G5, title: 'The Pulley Challenge',
      intro: n => `${childN(n)} rigged up pulleys with a grown-up to hoist supplies up to a treehouse, discovering how much easier it makes the lifting.`,
      anchor: C('pulleywheels', 'Pulley wheels', 2, 1, 'needed', "didn't need", 'pulley wheels', 'pulley wheel'),
      lists: [
        list('plhoisted', 'Hoisted', 'load', 'hoisted {}', "didn't hoist {}", A('picnic basket|stack of comics|big cushion|jug of squash|giant teddy|toolbox|rolled-up rug|bag of apples|telescope|chocolate cake')),
        list('plrope', 'Rope', 'rope', 'pulled {} rope', "didn't pull {} rope", A('blue|yellow|hairy|stripy|green|knotted|white|orange|smooth|very long')),
        list('plspilled', 'Dropped', 'thing dropped', 'dropped {}', "didn't drop {}", A('sandwich|shoe|paper cup|satsuma|torch|woolly glove|spoon|pack of cards|biscuit tin|feather')),
      ] }));

    S.push(story({ id: 'oldliftride', group: G5, title: 'The Grand Old Lift',
      intro: n => `${childN(n)} rode in the grand old lift of a department store, with folding brass gates and a velvet seat.`,
      anchor: C('liftfloors', 'Floors', 2, 1, 'passed', "didn't pass", 'floors', 'floor'),
      lists: [
        list('olshared', 'Rode with', 'passenger', 'rode with {}', "didn't ride with {}", A('tall lady|poodle|window cleaner|shop dummy|bride|magician|pram|delivery boy|chef|double bass')),
        list('olgot', 'Got out at', 'department', 'got out at {} department', "didn't get out at {} department", A('toy|hat|shoe|kitchen|book|garden|music|sports|carpet|lighting')),
        list('olbought', 'Bought', 'purchase', 'bought {}', "didn't buy {}", A('yo-yo|silk ribbon|kite|teapot|bar of soap|notebook|bouncy ball|whistle|pencil tin|jigsaw')),
      ] }));

    S.push(story({ id: 'watermills', group: G5, title: 'The Watermills', personName: 'Mill', entity: 'mill', entities: 'mills', copula: 'is', ownNames: true,
      names: ['Alder Mill', 'Brook Mill', 'Cobweb Mill', 'Dabbler Mill', 'Fisher Mill', 'Goose Mill', 'Hollow Mill', 'Mossy Mill', 'Splash Mill', 'Tumble Mill'],
      intro: n => `${Cap(WORDS[n])} old watermills stand along the same winding river, each with a big wooden wheel going round and round.`,
      anchor: H('millstones', 'Millstones', 2, 'millstones', 'millstone', 'the mill with {} millstones'),
      lists: [
        T('mill', 'wmgrinds', 'Grinds', 'grain', 'grinds {}', "doesn't grind {}", N('wheat|oats|barley|rye|maize|mustard seeds|peppercorns|buckwheat|spelt|chestnuts')),
        T('mill', 'wmroof', 'Roof', 'roof', 'boasts {} roof', "doesn't boast {} roof", A('thatched|red-tiled|slate|wooden|crooked|turfed|pointed|rusty tin|green|patched')),
        T('mill', 'wmshelters', 'Home to', 'animals', 'shelters {}', "doesn't shelter {}", N('ducks|barn owls|otters|swallows|water voles|cats|bats|hedgehogs|kingfishers|frogs')),
      ] }));

    S.push(story({ id: 'harbourcranes', group: G5, title: 'The Harbour Cranes', personName: 'Crane', entity: 'crane', entities: 'cranes', copula: 'is', ownNames: true,
      names: ['Beaky', 'Cloudpoker', 'Daddy Longlegs', 'Gangle', 'High Harriet', 'Lofty', 'Nodding Ned', 'Stretch', 'Tiptoes', 'Upsadaisy'],
      intro: n => `${Cap(WORDS[n])} tall cranes work side by side in a busy harbour, loading and unloading the ships from morning until night.`,
      anchor: count({ id: 'cranehooks', name: 'Height', noun: 'height', start: 30, step: 10, fmt: v => v + ' m', who: 'stands {} metres tall', neg: "doesn't stand {} metres tall", less: 'is shorter than', more: 'is taller than',
        by: d => `is ${d} metres taller than`, subj: 'the crane that stands {} metres tall' }),
      lists: [
        T('crane', 'hclifts', 'Lifts', 'cargo', 'lifts {}', "doesn't lift {}", N('bananas|timber|new cars|pianos|sacks of sugar|tractors|crates of tea|bricks|steel pipes|wool bales')),
        list('hcpainted', 'Picked up', 'thing picked up by mistake', 'picked up {} by mistake', 'didn\'t pick up {} by mistake', ['Ice cream van = an ice cream van', 'Captain\'s hat = a captain\'s hat', 'Football goal = a football goal', 'Seagull = a seagull', 'Bus stop = a bus stop',
          'Picnic table = a picnic table', 'Bouncy castle = a bouncy castle', 'Portable loo = a portable loo', 'Statue = a statue', 'Washing line = a washing line'], 'the crane that picked up {} by mistake'),
        T('crane', 'hcswings', 'Creaks like', 'creak', 'creaks like {}', "doesn't creak like {}", A('old gate|rocking chair|wooden stair|ship at sea|rusty hinge|bed spring|leather boot|violin|garden swing|floorboard')),
      ] }));

    S.push(story({ id: 'clockkeepers', group: G5, title: 'The Clock Keepers', personName: 'Keeper', entity: 'keeper', entities: 'keepers',
      intro: n => `${Cap(WORDS[n])} keepers looked after a museum of ticking clocks, making sure that every one was wound up and told the right time.`,
      anchor: C('clockswound', 'Clocks', 10, 10, 'wound', "didn't wind", 'clocks', 'clock'),
      lists: [
        list('ckfavourite', 'Favourite', 'favourite clock', 'loved {} best', "didn't love {} best", A('grandfather clock|water clock|railway clock|musical clock|carriage clock|giant sundial|candle clock|glass clock|cuckoo clock|pocket watch')),
        list('ckdusted', 'Dusted with', 'duster', 'dusted with {}', "didn't dust with {}", A('feather duster|paintbrush|yellow cloth|old sock|toothbrush|silk hanky|sponge|cotton bud|soft broom|chamois leather')),
        list('ckfound', 'Found inside', 'find', 'found {} behind a pendulum', "didn't find {} behind a pendulum", A('moth|silver coin|love letter|spare key|toffee wrapper|tiny spider|lost marble|faded photo|pressed flower|chess piece')),
      ] }));

    S.push(story({ id: 'liftattendants', group: G5, title: 'The Lift Attendants', personName: 'Attendant', entity: 'attendant', entities: 'attendants',
      intro: n => `${Cap(WORDS[n])} lift attendants worked in a very tall hotel, calling out the floors and pressing the buttons for the guests.`,
      anchor: C('liftguests', 'Guests', 10, 10, 'greeted', "didn't greet", 'guests', 'guest'),
      lists: [
        list('lacalled', 'Stopped at', 'floor', 'stopped at {}', "didn't stop at {}", A('tea room|roof garden|ballroom|swimming pool|library|restaurant|cinema|games room|bowling alley|gift shop')),
        list('lawore', 'Announced like', 'way of announcing', 'announced floors like {}', 'didn\'t announce floors like {}', ['Opera singer = an opera singer', 'Football fan = a football fan', 'Ghost = a ghost', 'Sleepy owl = a sleepy owl', 'Pirate = a pirate',
          'Robot = a robot', 'Newsreader = a newsreader', 'King = a king', 'Cowboy = a cowboy', 'Circus ringmaster = a circus ringmaster']),
        list('lacarried', 'Looked after', 'thing looked after', 'looked after {}', "didn't look after {}", A('poodle|huge suitcase|wedding cake|parrot|potted palm|toddler|golf bag|bunch of roses|violin|tall hat')),
      ] }));

    S.push(story({ id: 'fairgroundengineers', group: G5, title: 'The Fairground Engineers', personName: 'Engineer', entity: 'engineer', entities: 'engineers',
      intro: n => `${Cap(WORDS[n])} engineers kept the fairground rides running smoothly, with an oil can in one hand and a spanner in the other.`,
      anchor: C('greasedcogs', 'Cogs', 10, 10, 'greased', "didn't grease", 'cogs', 'cog'),
      lists: [
        list('fereside', 'Ride', 'ride', 'mended {}', "didn't mend {}", A('carousel|big wheel|helter-skelter|teacup ride|swing boat|dodgem|waltzer|miniature train|bouncy slide|hall of mirrors')),
        list('feswapped', 'Tested rides on', 'test passenger', 'tested rides on {}', 'didn\'t test rides on {}', ['Sack of potatoes = a sack of potatoes', 'Teddy = a teddy', 'Brave aunt = a brave aunt', 'Scarecrow = a scarecrow', 'Shop dummy = a shop dummy',
          'Pumpkin = a pumpkin', 'Rag doll = a rag doll', 'Garden gnome = a garden gnome', 'Pile of cushions = a pile of cushions', 'Suit of armour = a suit of armour']),
        list('fesnack', 'Ate', 'fairground snack', 'ate {}', "didn't eat {}", A('toffee apple|Candyfloss = candyfloss|hot dog|Popcorn = popcorn|doughnut|Chips = chips|ice lolly|burger|Fudge = fudge|waffle')),
      ] }));

    return S;
  }
  // Case-number codes for these stories. FIXED FOREVER once published, like the ones in themes.js and the other packs: never change or reuse one.
  // Digit then letter (digits 2 to 9; never I, L, O or U), carrying on from pack 17.
  const CODES = { pennyfarthing: '4P', busrally: '4Q', soapboxderby: '4R', steamrally: '4S', bikerepair: '4T', steamrollers: '4V', motorcars: '4W', wheelwrights: '4X', vintagerun: '4Y', bikeinventors: '4Z',
    balloonmorning: '5A', gliderclub: '5B', flightsimulator: '5C', airshipmuseum: '5D', rubberbandplanes: '5E', grandairships: '5F', flyingmachines: '5G', balloonstitchers: '5H', windtunnel: '5J', airfieldmechanics: '5K',
    morseclub: '5M', semaphore: '5N', crystalradio: '5P', codewheels: '5Q', typewriterday: '5R', signaltowers: '5S', messagepigeons: '5T', telegramriders: '5V', towncriers: '5W', posterprinters: '5X',
    fasteningtest: '5Y', umbrellatest: '5Z', mysterytins: '6A', oldkitchen: '6B', inventionfair: '6C', vacuumcleaners: '6D', gadgetshops: '6E', umbrellarepairs: '6F', bulbtesters: '6G', zipworkers: '6H',
    popoutclocks: '6J', watermillvisit: '6K', chainreaction: '6M', pulleychallenge: '6N', oldliftride: '6P', watermills: '6Q', harbourcranes: '6R', clockkeepers: '6S', liftattendants: '6T', fairgroundengineers: '6V' };
  const api = { build, CODES };
  if (typeof module !== 'undefined' && module.exports) module.exports = api; else { root.LPPack19 = api; if (root.LPThemes && root.LPThemes.addPack) root.LPThemes.addPack(build(root.LPThemes.NAMES), CODES); }
}
LPPack19Factory(typeof self !== 'undefined' ? self : this);
