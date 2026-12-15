/* Children's pack 18 (15 Dec 2026): science fiction, the world of tomorrow as people imagined it in the 1950s - the rocket age; robots and
 * thinking machines; visitors from other worlds; the town of tomorrow; amazing inventions.
 * Built before pack 17 (Nick, 15 Dec). Same shape as engine/pack16.js. Outlines: project doc claude/children-pack-18-outlines.md.
 * In each group five stories have children in them (usual names) and five are about the place: invented rockets, robots, saucers and
 * planets, or grown-ups at work. The children live in the world of tomorrow; they are not dressing up (pack 4 did that).
 * Never frightening: no invasions, monsters or ray guns; visitors from other planets are friendly and a bit silly.
 * Nothing borrowed: no robot, saucer, ship, planet, catchphrase or look from any book, film or TV show (so no police-box time machine, no
 * car that folds into a briefcase); no real astronauts, space agencies, planets or brands. The town of tomorrow is the invented Zoomborough.
 * Not repeated from pack 4's Space cadets group: robot workshop, moon buggies, pen pals, canteen, space walk, packing for Mars, pet show,
 * zero gravity games, new planet, robot sports day. No clue may ever depend on knowing a fact (dinosaurs are spiky or sleepy, not named).
 * A story about things brings its own invented names (ownNames) and gives every list and the ordering a subj, so a clue never says
 * "the rocket who".
 * An item is 'Grid name = how it reads in a clue'. N() leaves it as the grid name in lower case; A() puts "a" or "an" in front.
 * Wording: in one story the ordering and every list start with a different verb; no list sentence has "the", "it" or "them" before
 * the item; in an ordering sentence the number comes straight after a one-word verb; counts never start at 1. No n-tilde, no accents.
 * Case codes: W8 to Z9, then the 18 spare two-letter codes, then the first digit-then-letter ones (2A to 2F).
 * Improved 15 Dec 2026 (claude/childrens-stories-checkup.md): weak lists replaced, a few orderings changed. List ids, titles and codes are unchanged,
 * so an old case number opens the same answer pattern in new words.
 */
// a named function, like the engine and themes, so index.html can hand the same code to its background worker
function LPPack18Factory(root) {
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
    const story = o => Object.assign({ k: 4, italics: true, pack: 'Children 18', entity: 'child', entities: 'children', copula: 'was' }, o, { cats: [people(o.personName || 'Child', o.names, o.ownNames)].concat(o.lists) });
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

    // ---------- The rocket age (1-10) ----------
    const G1 = 'The rocket age';

    S.push(story({ id: 'launchpicnic', group: G1, title: 'The Launch Day Picnic',
      intro: n => `${childN(n)} picnicked on a grassy hill to see the shiny silver rockets whoosh up into the sky.`,
      anchor: C('rocketsseen', 'Rockets', 2, 1, 'watched', "didn't watch", 'rockets', 'rocket'),
      lists: [
        list('lpsat', 'Sat on', 'seat', 'sat on {}', "didn't sit on {}", A('tartan rug|deckchair|hay bale|tree stump|beanbag|picnic bench|garden gate|cushion|wheelbarrow|swing')),
        list('lpmunched', 'Munched', 'picnic food', 'munched {}', "didn't munch {}", A('jam sandwich|sausage roll|Scotch egg = a Scotch egg|apple|Cheese straws = cheese straws|Popcorn = popcorn|fairy cake|Grapes = grapes|tomato|crumpet')),
        list('lpwaved', 'Waved', 'thing waved', 'waved {}', "didn't wave {}", A('flag|hanky|scarf|balloon|sun hat|tea towel|ribbon|newspaper|feather|paper windmill')),
      ] }));

    S.push(story({ id: 'moonhotel', group: G1, title: 'The Moon Hotel',
      intro: n => `${childN(n)} went on holiday to a grand glass hotel on the Moon, where everybody bounces along the corridors.`,
      anchor: C('moonnights', 'Nights', 2, 1, 'stayed', "didn't stay", 'nights', 'night'),
      lists: [
        list('mhslept', 'Slept in', 'bed', 'slept in {}', "didn't sleep in {}", A('bubble bed|hammock|round bed|floating bed|bunk bed|sleeping pod|four-poster|window seat|giant armchair|fold-up cot')),
        list('mhordered', 'Room service', 'room service order', 'ordered {}', "didn't order {}", A('cheese toastie|milkshake|bowl of noodles|Crumpets = crumpets|jam tart|Star-shaped chips = star-shaped chips|fruit salad|Tomato soup = tomato soup|banana split|boiled egg')),
        list('mhtried', 'Tried', 'hotel fun', 'tried {}', "didn't try {}", N('floaty tennis|crater golf|Giant trampoline = a giant trampoline|bouncy ballet|high-jump lessons|balloon rides|ceiling skating|Roof garden = a roof garden|table tennis|Glass lift = a glass lift')),
      ] }));

    S.push(story({ id: 'rockettraining', group: G1, title: 'The Rocket Training Day',
      intro: n => `${childN(n)} spent a day learning how to be rocket passengers, starting with a whirl in the big spinning chair.`,
      anchor: C('spins', 'Spins', 3, 1, 'managed', "didn't manage", 'spins', 'spin'),
      lists: [
        list('rtsuit', 'Wobbled like', 'wobble', 'wobbled about like {}', 'didn\'t wobble about like {}', ['Crab = a crab', 'Sleepy penguin = a sleepy penguin', 'Jelly = a jelly', 'Newborn foal = a newborn foal', 'Spinning top = a spinning top',
          'Sailor = a sailor', 'Rag doll = a rag doll', 'Dizzy duck = a dizzy duck', 'Broken robot = a broken robot', 'Toddler = a toddler']),
        list('rtpractised', 'Practised', 'skill', 'practised {}', "didn't practise {}", N('floating|button pressing|slow walking|hatch opening|map reading|radio calls|knot tying|seat buckling|Upside-down maths = upside-down sums|window cleaning')),
        list('rtwon', 'Prize', 'prize', 'won {}', "didn't win {}", A('medal|certificate|sticker|toy rocket|rosette|torch|mug|pennant|whistle|bar of chocolate')),
      ] }));

    S.push(story({ id: 'roundthemoon', group: G1, title: 'The Round-the-Moon Trip',
      intro: n => `${childN(n)} took a day trip round the Moon and home again on a sightseeing rocket with big round windows.`,
      anchor: C('craters', 'Craters', 10, 10, 'counted', "didn't count", 'craters', 'crater'),
      lists: [
        list('rmbeside', 'Sat beside', 'fellow passenger', 'sat beside {}', "didn't sit beside {}", A('violinist|retired sailor|film star|beekeeper|magician|poet|chess champion|tap dancer|sleepy farmer|newsreader')),
        list('rmsipped', 'Sipped', 'drink', 'sipped {} through a straw', "didn't sip {} through a straw", N('lemonade|cocoa|orange squash|milk|ginger beer|tomato juice|pineapple juice|limeade|cherryade|blackcurrant')),
        list('rmbought', 'Souvenir', 'souvenir', 'bought {}', "didn't buy {}", A('snow globe|keyring|tea towel|postcard|pencil case|Helmet teddy = a teddy in a helmet|jigsaw|fridge magnet|poster|Glowing yo-yo = a glow-in-the-dark yo-yo')),
      ] }));

    S.push(story({ id: 'modelrockets', group: G1, title: 'The Model Rocket Contest',
      intro: n => `${childN(n)} launched home-made rockets from the school field, with a fizz, a pop and a puff of smoke.`,
      anchor: count({ id: 'gluedfins', name: 'Height', noun: 'height', start: 20, step: 10, fmt: v => v + ' m', who: 'soared {} metres', neg: "didn't soar {} metres", less: 'stayed lower than', more: 'soared higher than',
        by: d => `soared ${d} metres higher than` }),
      lists: [
        list('mrbuilt', 'Built from', 'material', 'used {}', "didn't use {}", A('cereal box|drinks bottle|cardboard tube|milk carton|biscuit tin|rolled-up map|crisp tube|shoebox|traffic cone|watering can')),
        list('mrnose', 'Rocket', 'rocket', 'launched {}', 'didn\'t launch {}', ['Whoosh = Whoosh', 'Star Biter = Star Biter', 'Up We Go = Up We Go', 'Soggy Comet = Soggy Comet', 'Fizzy Wizard = Fizzy Wizard',
          'Cloud Poker = Cloud Poker', 'Big Banana = Big Banana', 'Moon Tickler = Moon Tickler', 'Turbo Turnip = Turbo Turnip', 'Sir Zoom = Sir Zoom']),
        list('mrfetched', 'Hit by accident', 'thing hit', 'hit {} by accident', "didn't hit {} by accident", A('duck pond|oak tree|gutter|flower bed|bus shelter|sandpit|hedge|paddling pool|washing line|compost heap')),
      ] }));

    S.push(story({ id: 'silverrockets', group: G1, title: 'The Silver Rockets', personName: 'Rocket', entity: 'rocket', entities: 'rockets', copula: 'is', ownNames: true,
      names: ['Arrowhead', 'Bold Breeze', 'Cosmic Kettle', 'Dashing Dart', 'Evening Spark', 'Flying Feather', 'Giddy Goose', 'Humming Top', 'Jolly Thimble', 'Moonbeam Express'],
      intro: n => `${Cap(WORDS[n])} gleaming silver rockets stand in a row on the launch field, polished so brightly that you can see your face in them.`,
      anchor: H('rocketfins', 'Fins', 3, 'fins', 'fin', 'the rocket with {} fins'),
      lists: [
        T('rocket', 'srcarries', 'Carries', 'cargo', 'carries {}', "doesn't carry {}", N('letters|tourists|fresh bread|library books|musicians|pot plants|toys|ice cream|footballers|bicycles')),
        T('rocket', 'srtrail', 'Smoke trail', 'smoke trail', 'leaves {} smoke trail', "doesn't leave {} smoke trail", A('pink|purple|green|curly|blue|sparkly|yellow|wiggly|orange|stripy')),
        T('rocket', 'srlands', 'Lands on', 'landing place', 'lands on {}', "doesn't land on {}", A('beach|lake|hilltop|meadow|rooftop|frozen pond|playing field|car park|raft|sand dune')),
      ] }));

    S.push(story({ id: 'moonvillages', group: G1, title: 'The Moon Villages', personName: 'Village', entity: 'village', entities: 'villages', copula: 'is', ownNames: true,
      names: ['Applecrater', 'Bounceby', 'Craterton', 'Dustwick', 'Eclipse End', 'Floatham', 'Glimmerdale', 'Hoverham', 'Lunarley', 'Moonmouth'],
      intro: n => `${Cap(WORDS[n])} tidy little villages nestle in the craters of the Moon, each one snug under shiny glass domes.`,
      anchor: H('domes', 'Domes', 2, 'domes', 'dome', 'the village with {} domes'),
      lists: [
        T('village', 'mvgrows', 'Grows', 'crop', 'grows {}', "doesn't grow {}", N('lettuces|tomatoes|strawberries|roses|pumpkins|beans|sunflowers|potatoes|melons|mushrooms')),
        T('village', 'mvboasts', 'Boasts', 'attraction', 'boasts {}', "doesn't boast {}", A('cinema|swimming pool|bandstand|bowling alley|duck pond|roller rink|library|funfair|tea room|maze')),
        list('mvlamps', 'Contest in', 'yearly contest', 'hosts contests in {}', 'doesn\'t host contests in {}', ['Crater hopping', 'Floaty darts', 'Slow racing', 'Moon golf', 'Jelly juggling',
          'Dust sweeping', 'Sock throwing', 'Rock painting', 'High jumping'], 'the village that hosts contests in {}'),
      ] }));

    S.push(story({ id: 'testpilots', group: G1, title: 'The Rocket Test Pilots', personName: 'Pilot', entity: 'pilot', entities: 'pilots',
      intro: n => `${Cap(WORDS[n])} cheerful test pilots tried out the newest rockets, looping the loop before landing in time for tea.`,
      anchor: C('skyloops', 'Loops', 2, 1, 'completed', "didn't complete", 'loops', 'loop'),
      lists: [
        list('tpsoared', 'Soared over', 'place', 'soared over {}', "didn't soar over {}", A('lighthouse|cricket match|mountain|harbour|forest|windmill|castle|sheep farm|seaside pier|reservoir')),
        list('tpscarf', 'Radioed', 'radio message', 'radioed {}', 'didn\'t radio {}', ['Where\'s the brake = "where\'s the brake"', 'Tea please = "tea please"', 'I can see home = "I can see home"', 'Whoops = "whoops"', 'Going up = "going up"',
          'Wheee = "wheee"', 'Which way is down = "which way is down"', 'Hello birds = "hello birds"', 'Again again = "again again"', 'Upside down now = "upside down now"']),
        list('tpluck', 'For luck', 'lucky charm', 'carried {} for luck', "didn't carry {} for luck", A('conker|teddy|four-leaf clover|brass button|lucky sock|toy mouse|shell|marble|old key|wooden spoon')),
      ] }));

    S.push(story({ id: 'missioncontrol', group: G1, title: 'The Mission Controllers', personName: 'Controller', entity: 'controller', entities: 'controllers',
      intro: n => `${Cap(WORDS[n])} controllers sat at a long desk covered in switches and screens, talking the rockets safely home.`,
      anchor: C('rocketshome', 'Rockets home', 2, 1, 'guided', "didn't guide", 'rockets', 'rocket'),
      lists: [
        list('mcdesk', 'On the desk', 'desk item', 'kept {} on a desk', "didn't keep {} on a desk", A('cactus|goldfish bowl|photo frame|snow globe|teapot|jar of sweets|desk fan|toy dinosaur|alarm clock|bunch of tulips')),
        list('mcflicked', 'Flicked', 'switch', 'flicked {} switch', "didn't flick {} switch", A('green|wobbly|silver|tiny|squeaky|purple|enormous|glowing|sticky|yellow')),
        list('mchummed', 'At lift-off', 'words at lift-off', 'said {} at lift-off', 'didn\'t say {} at lift-off', ['Cheerio = "cheerio"', 'Hold on tight = "hold on tight"', 'Up you go = "up you go"', 'Mind the Moon = "mind the Moon"', 'Send a postcard = "send a postcard"',
          'Off we pop = "off we pop"', 'Bye for now = "bye for now"', 'Seat belts on = "seat belts on"', 'Don\'t look down = "don\'t look down"', 'Back by tea = "back by tea"']),
      ] }));

    S.push(story({ id: 'rocketcleaners', group: G1, title: 'The Rocket Cleaners', personName: 'Cleaner', entity: 'cleaner', entities: 'cleaners',
      intro: n => `${Cap(WORDS[n])} cleaners got the big chrome rockets sparkling again after a long trip through the stardust.`,
      anchor: C('portholes', 'Portholes', 10, 10, 'scrubbed', "didn't scrub", 'portholes', 'porthole'),
      lists: [
        list('rcstood', 'Stood on', 'perch', 'stood on {}', "didn't stand on {}", A('ladder|crane|crate|pair of stilts|hover board|stool|scaffold|trolley|rope bridge|moving platform')),
        list('rcsoap', 'Soap', 'soap', 'used {} soap', "didn't use {} soap", N('lemon|rose|coconut|peppermint|lavender|pine|honey|apple|vanilla|ginger')),
        list('rcfound', 'Found', 'find', 'found {} in an engine', "didn't find {} in an engine", A('lost glove|umbrella|paper plane|teaspoon|tennis ball|pair of glasses|kite|jigsaw piece|woolly hat|rubber duck')),
      ] }));

    // ---------- Robots and thinking machines (11-20) ----------
    const G2 = 'Robots and thinking machines';

    S.push(story({ id: 'robotbutler', group: G2, title: 'The Robot Butler',
      intro: n => `${childN(n)} each borrowed a robot butler for the day, a very polite one that muddled nearly everything up.`,
      anchor: C('butlerorders', 'Orders', 2, 1, 'gave', "didn't give", 'orders', 'order'),
      lists: [
        list('rbasked', 'Asked for', 'thing asked for', 'asked for {}', "didn't ask for {}", A('cup of cocoa|bacon sandwich|bedtime story|clean shirt|bubble bath|jam doughnut|glass of milk|comic|pillow|slice of toast')),
        list('rbgot', 'Got', 'muddle', 'received {} instead', "didn't receive {} instead", A('bucket of sand|cauliflower|wet sponge|trombone|garden gnome|roller skate|bag of nails|tin of paint|lampshade|left shoe')),
        list('rbdressed', 'Robot wore', 'robot outfit', 'admired {} on a robot', "didn't admire {} on a robot", A('bow tie|top hat|frilly apron|waistcoat|pair of mittens|straw boater|feather boa|tailcoat|party hat|dressing gown')),
      ] }));

    S.push(story({ id: 'robotdogs', group: G2, title: 'The Robot Dog Walk',
      intro: n => `${childN(n)} took their robot dogs to the park, then had to shout to get them home again.`,
      anchor: C('sticksthrown', 'Sticks', 2, 1, 'threw', "didn't throw", 'sticks', 'stick'),
      lists: [
        list('rdnamed', 'Dog', 'robot dog', 'shouted for {}', "didn't shout for {}", ['Sprocket', 'Rivet', 'Cog', 'Widget', 'Clank', 'Beeper', 'Magnet', 'Fuse', 'Tinny', 'Spanner'].map(x => `${x} = ${x}`)),
        list('rdlead', 'Scolded for', 'bad habit', 'scolded robot dogs for {}', 'didn\'t scold robot dogs for {}', ['Chewing spanners', 'Barking in code', 'Chasing toasters', 'Rolling in oil', 'Leaking',
          'Beeping at cats', 'Burying bolts', 'Eating homework', 'Howling at lamps', 'Digging up wires']),
        list('rdsniffed', 'Stopped to sniff', 'thing sniffed', 'waited beside {}', "didn't wait beside {}", A('lamp post|postbox|dustbin|bus stop|puddle|park bench|tulip bed|parked scooter|drinking fountain|tree')),
      ] }));

    S.push(story({ id: 'giantcomputer', group: G2, title: 'The Room-sized Computer',
      intro: n => `${childN(n)} visited a clever computer as big as a whole room, covered in flashing lights and whirring wheels.`,
      anchor: C('flashes', 'Lights', 10, 10, 'counted', "didn't count", 'flashing lights', 'flashing light'),
      lists: [
        list('gcasked', 'Asked about', 'question', 'asked about {}', "didn't ask about {}", N('lost socks|rainbows|lumpy custard|hiccups|sleepy cats|buttered toast|wobbly teeth|puddles|Monday mornings = Monday mornings|missing biscuits')),
        list('gclever', 'Lever', 'lever', 'pulled {} lever', "didn't pull {} lever", A('brass|wooden|red|squeaky|stiff|tiny|curly|green|spotty|bent')),
        list('gcgot', 'Answer', 'answer', 'got {} for an answer', "didn't get {} for an answer", A('long beep|Penguin picture = a picture of a penguin|riddle|recipe for jam|rude noise|Garden map = a map of a garden|loud ding|knock-knock joke|puff of smoke|blank card')),
      ] }));

    S.push(story({ id: 'robotchef', group: G2, title: 'The Robot that Learned to Cook',
      intro: n => `${childN(n)} gave a cookery lesson to a keen kitchen robot that had never seen an egg before.`,
      anchor: C('eggscracked', 'Eggs', 2, 1, 'cracked', "didn't crack", 'eggs', 'egg'),
      lists: [
        list('rkmade', 'Made', 'dish', 'made {}', "didn't make {}", N('pancakes|Omelette = an omelette|cheese puffs|Victoria sponge = a Victoria sponge|fritters|Yorkshire pudding = a Yorkshire pudding|Quiche = a quiche|waffles|meringues|jam roly-poly')),
        list('rkspilled', 'Robot spilled', 'spill', 'mopped up {}', "didn't mop up {}", N('flour|milk|treacle|custard|gravy|sugar|melted butter|golden syrup|cocoa powder|ketchup')),
        list('rkwore', 'Chef\'s hat', 'hat', 'wore {} hat', "didn't wear {} hat", A('tall|floppy|checked|paper|stripy|crooked|spotty|enormous|knitted|tiny')),
      ] }));

    S.push(story({ id: 'robotball', group: G2, title: 'The Robot Ball',
      intro: n => `${childN(n)} went to a grand ball and danced the night away with shiny robots that had been specially oiled.`,
      anchor: C('dancesteps', 'New steps', 3, 1, 'learned', "didn't learn", 'steps', 'step'),
      lists: [
        list('ropartner', 'Robot partner', 'robot partner', 'partnered {} robot', "didn't partner {} robot", A('copper|creaky|very tall|bashful|golden|wobbly|chatty|tartan|giggly|round')),
        list('rodanced', 'Danced', 'dance', 'danced {}', "didn't dance {}", A('waltz|jig|tango|conga|polka|foxtrot|ballet solo|hornpipe|barn dance|tap routine')),
        list('rosupper', 'Supper', 'supper', 'chose {} for supper', "didn't choose {} for supper", A('cheese tart|jelly|Cucumber rolls = cucumber rolls|trifle|mushroom pie|Sausages = sausages|jacket potato|sherbet dip|Crackers = crackers|cream bun')),
      ] }));

    S.push(story({ id: 'helpfulrobots', group: G2, title: 'The Helpful Robots', personName: 'Robot', entity: 'robot', entities: 'robots', copula: 'is', ownNames: true,
      names: ['Bleepworth', 'Clankerby', 'Dinglebell', 'Fizzwick', 'Gearwell', 'Quibble', 'Rattlebox', 'Tockington', 'Whirligig', 'Zigwatt'],
      intro: n => `${Cap(WORDS[n])} helpful robots work in the town of Zoomborough, always ready to lend a hand, or several.`,
      anchor: H('robotarms', 'Arms', 2, 'arms', 'arm', 'the robot with {} arms'),
      lists: [
        T('robot', 'hrlooks', 'Looks after', 'job', 'looks after {}', "doesn't look after {}", A('library|greenhouse|swimming pool|duck pond|toy shop|bakery|railway station|playground|museum|post office')),
        T('robot', 'hrruns', 'Runs on', 'power', 'runs on {}', "doesn't run on {}", N('steam|sunshine|clockwork|lemonade|moonlight|peppermint tea|elastic bands|rainwater|treacle|marmalade')),
        T('robot', 'hrgreets', 'Says hello with', 'greeting', 'greets people with {}', "doesn't greet people with {}", A('beep|whistle|bow|wink|handshake|toot|twirl|curtsey|cheery ping|salute')),
      ] }));

    S.push(story({ id: 'thinkingmachines', group: G2, title: 'The Thinking Machines', personName: 'Machine', entity: 'machine', entities: 'machines', copula: 'is', ownNames: true,
      names: ['Abacus Major', 'Brainbox', 'Cleverclogs', 'Digitop', 'Figurewell', 'Hummingbox', 'Mathmaster', 'Numberella', 'Puzzlewit', 'Sumthing'],
      intro: n => `${Cap(WORDS[n])} enormous thinking machines click, whirr and blink all day long, working things out for anyone who asks.`,
      anchor: H('machinedials', 'Dials', 3, 'dials', 'dial', 'the machine with {} dials'),
      lists: [
        T('machine', 'tmfills', 'Fills', 'building', 'fills {}', "doesn't fill {}", A('barn|warehouse|ballroom|cellar|theatre|boathouse|town hall|tower|garage|lighthouse')),
        T('machine', 'tmworks', 'Works out', 'problem', 'works out {}', "doesn't work out {}", N('bus timetables|crossword clues|knitting patterns|cake recipes|chess moves|shopping lists|weather forecasts|birthday presents|school dinners|holiday plans')),
        T('machine', 'tmsmells', 'Smells of', 'smell', 'smells of {}', "doesn't smell of {}", N('toast|peppermint|old books|roses|bananas|warm socks|candyfloss|pencils|oranges|cheese')),
      ] }));

    S.push(story({ id: 'robotmenders', group: G2, title: 'The Robot Menders', personName: 'Mender', entity: 'mender', entities: 'menders',
      intro: n => `${Cap(WORDS[n])} menders worked in a busy repair shop, where poorly robots sat in a row and waited their turn.`,
      anchor: C('robotsfixed', 'Robots', 2, 1, 'fixed', "didn't fix", 'robots', 'robot'),
      lists: [
        list('rmoiled', 'Oiled', 'squeaky part', 'oiled {}', "didn't oil {}", A('squeaky elbow|stiff knee|rusty neck|creaky hip|sticky jaw|noisy ankle|jammed thumb|wonky wrist|tin toe|Clicky shoulder = a clicking shoulder')),
        list('rmreplaced', 'New part', 'new part', 'replaced {}', "didn't replace {}", A('spring|fuse|light bulb|battery|cog|aerial|wheel|bolt|dial|handle')),
        list('rmcheered', 'Cheered robots up', 'way to cheer robots up', 'cheered robots up with {}', "didn't cheer robots up with {}", A('joke|song|magic trick|story|puppet show|quiz|balloon animal|tickle|silly dance|card game')),
      ] }));

    S.push(story({ id: 'computeroperators', group: G2, title: 'The Computer Operators', personName: 'Operator', entity: 'operator', entities: 'operators',
      intro: n => `${Cap(WORDS[n])} operators looked after a huge humming computer that got so warm they used the top of it to heat things up.`,
      anchor: C('valves', 'Valves', 10, 10, 'changed', "didn't change", 'valves', 'valve'),
      lists: [
        list('cowarmed', 'Warmed', 'thing warmed', 'warmed {} on a computer', "didn't warm {} on a computer", A('pasty|pair of slippers|pot of soup|damp sock|teacake|sausage roll|apple pie|woolly jumper|tin of beans|hot-water bottle')),
        list('coanswered', 'Helped', 'visitor', 'helped {}', "didn't help {}", A('farmer|teacher|sailor|baker|postman|train driver|dentist|librarian|tailor|gardener')),
        list('copen', 'Found mice in', 'place the mice were', 'found mice in {}', 'didn\'t find mice in {}', ['Card tray = a card tray', 'Cooling fan = a cooling fan', 'Drawer = a drawer', 'Tape reel = a tape reel', 'Biscuit tin = a biscuit tin',
          'Coat pocket = a coat pocket', 'Paper bin = a paper bin', 'Fuse box = a fuse box', 'Teapot = a teapot', 'Cable box = a cable box']),
      ] }));

    S.push(story({ id: 'robotdesigners', group: G2, title: 'The Robot Designers', personName: 'Designer', entity: 'designer', entities: 'designers',
      intro: n => `${Cap(WORDS[n])} designers dreamed up new robots at big drawing boards, then tried out the best ones.`,
      anchor: C('robotsketches', 'Sketches', 3, 1, 'drew', "didn't draw", 'sketches', 'sketch'),
      lists: [
        list('degave', 'Robot has', 'robot part', 'added {}', "didn't add {}", N('wheels|springy legs|flippers|roller skates|big ears|telescopic arms|eyebrows|Propeller = a propeller|suction feet|handlebars')),
        list('detested', 'Tested in', 'testing place', 'ran tests in {}', "didn't run tests in {}", A('car park|garden|corridor|ballroom|supermarket|swimming pool|sandpit|muddy field|laundry|sports hall')),
        list('depainted', 'Robot says', 'robot word', 'heard robots say {}', 'didn\'t hear robots say {}', ['Bother = "bother"', 'Hello = "hello"', 'Biscuit = "biscuit"', 'Why = "why"', 'After you = "after you"',
          'Beep = "beep"', 'Silly me = "silly me"', 'Tea or coffee = "tea or coffee"', 'Watch out = "watch out"', 'I am not a fridge = "I am not a fridge"']),
      ] }));

    // ---------- Visitors from other worlds (21-30) ----------
    const G3 = 'Visitors from other worlds';

    S.push(story({ id: 'saucerfete', group: G3, title: 'The Saucer at the Summer Fair',
      intro: n => `${childN(n)} were at the village summer fair when a friendly flying saucer landed by the tombola and everyone came out to say hello.`,
      anchor: C('handshakes', 'Hands shaken', 2, 1, 'shook', "didn't shake", 'green hands', 'green hand'),
      lists: [
        list('sfshared', 'Shared', 'treat shared', 'shared {} with a visitor', "didn't share {} with a visitor", A('toffee apple|cream tea|bag of crisps|hot dog|Lemon cake = a slice of lemon cake|ice cream cone|Candyfloss = candyfloss|flapjack|sherbet fountain|cheese scone')),
        list('sfplayed', 'Played', 'game', 'played {} with a visitor', "didn't play {} with a visitor", N('hoopla|skittles|hook-a-duck|tug of war|ring toss|splat the rat|dominoes|bat and ball|musical chairs|bingo')),
        list('sfreceived', 'Present', 'present', 'received {}', "didn't receive {}", A('singing pebble|bouncing hat|glowing spoon|square balloon|purple feather|tiny umbrella|jar of fog|ticklish scarf|backwards clock|humming cushion')),
      ] }));

    S.push(story({ id: 'spacephrasebook', group: G3, title: 'The Phrasebook for Visitors',
      intro: n => `${childN(n)} put together a phrasebook so that visitors from other planets could find their way about and order lunch.`,
      anchor: C('spacewords', 'Words', 10, 10, 'explained', "didn't explain", 'words', 'word'),
      lists: [
        list('sppractised', 'Way of talking', 'way of talking', 'practised {}', "didn't practise {}", N('burbling|clicking|yodelling|gargling|tongue twirling|ear wiggling|foot tapping|squeaking|nose honking|finger snapping')),
        list('sptranslated', 'Translated', 'thing translated', 'translated {}', "didn't translate {}", A('bus ticket|cafe menu|road sign|knock-knock joke|birthday card|football chant|shopping list|bedtime story|postcard|Pool rules = a list of pool rules')),
        list('spdrew', 'Drew', 'picture', 'drew {}', "didn't draw {}", A('teapot|bicycle|sandwich|duck|umbrella|toothbrush|tree|wellington boot|letterbox|cat')),
      ] }));

    S.push(story({ id: 'aliensleepover', group: G3, title: 'The Visitors Stay the Night',
      intro: n => `${childN(n)} each had a friendly visitor from another planet to stay the night, and nobody got much sleep.`,
      anchor: C('bedtimejokes', 'Jokes', 2, 1, 'told', "didn't tell", 'jokes', 'joke'),
      lists: [
        list('asbed', 'Visitor\'s bed', 'bed', 'offered {} as a bed', "didn't offer {} as a bed", A('bathtub|laundry basket|rocking chair|sock drawer|paddling pool|tent|hammock|airing cupboard|wheelbarrow|armchair')),
        list('aslent', 'Lent', 'thing lent', 'lent {} to a visitor', "didn't lend {} to a visitor", A('pair of slippers|toothbrush|torch|bobble hat|teddy bear|nightshirt|dressing gown|picture book|eye mask|patchwork quilt')),
        list('asserved', 'Breakfast', 'breakfast', 'served {} for breakfast', "didn't serve {} for breakfast", N('porridge|kippers|crumpets|cornflakes|marmalade toast|baked beans|pancakes|fried bananas|rice pudding|boiled eggs')),
      ] }));

    S.push(story({ id: 'schoolswap', group: G3, title: 'The Faraway School Swap',
      intro: n => `${childN(n)} swapped places with pupils from another planet and spent a day at a school with purple grass.`,
      anchor: C('spacestickers', 'Stickers', 2, 1, 'earned', "didn't earn", 'stickers', 'sticker'),
      lists: [
        list('sslesson', 'Lesson', 'lesson', 'studied {}', "didn't study {}", N('cloud knitting|bubble sums|noisy spelling|puddle science|moon gardening|whispering|sock juggling|echo singing|jelly sculpture|giggle practice')),
        list('ssbeside', 'Classmate', 'classmate', 'sat next to {} classmate', "didn't sit next to {} classmate", A('fluffy|spotty|see-through|three-eyed|bouncy|stripy|glowing|feathery|tiny|curly-tailed')),
        list('sslunch', 'Lunch', 'lunch', 'ate {} for lunch', "didn't eat {} for lunch", N('blue mash|square peas|crunchy soup|fizzy carrots|pink chips|bouncy dumplings|orange rice|warm ice lollies|popping pasta|silver pie')),
      ] }));

    S.push(story({ id: 'saucerride', group: G3, title: 'The Flying Saucer Ride',
      intro: n => `${childN(n)} were taken for a spin in a flying saucer by a kind pilot with six elbows, and were home before supper.`,
      anchor: C('weathervanes', 'Weathervanes', 2, 1, 'circled', "didn't circle", 'weathervanes', 'weathervane'),
      lists: [
        list('zrsat', 'Sat on', 'seat', 'sat on {}', "didn't sit on {}", A('spinning stool|cloud cushion|see-through chair|bouncy ball|rocking horse|swivel seat|footstool|velvet sofa|wicker chair|upturned bucket')),
        list('zrpressed', 'Button', 'button', 'pressed {} button', "didn't press {} button", A('bright red|fuzzy|star-shaped|tiny blue|wobbly|sparkly|triangular|squashy|musical|lemon yellow')),
        list('zrphoto', 'Photo', 'photo', 'photographed {}', "didn't photograph {}", A('rainbow|flock of geese|sleepy village|paddle steamer|football match|windmill|herd of cows|river|bonfire|beach')),
      ] }));

    S.push(story({ id: 'flyingsaucers', group: G3, title: 'The Flying Saucers', personName: 'Saucer', entity: 'saucer', entities: 'saucers', copula: 'is', ownNames: true,
      names: ['Blip', 'Cloudskipper', 'Dizzy Dumpling', 'Fandango', 'Giddy Button', 'Humdinger', 'Jellyroll', 'Pennytwirl', 'Spinaroo', 'Wobbler'],
      intro: n => `${Cap(WORDS[n])} flying saucers are parked around the village while their friendly crews go shopping for tea towels.`,
      anchor: H('landinglegs', 'Landing legs', 3, 'landing legs', 'landing leg', 'the saucer with {} landing legs'),
      lists: [
        T('saucer', 'fslooks', 'Looks like', 'shape', 'looks like {}', "doesn't look like {}", A('pie dish|hubcap|bowler hat|doughnut|lemon squeezer|dustbin lid|cymbal|bun|soup bowl|mushroom')),
        T('saucer', 'fsspins', 'Spins with', 'sound', 'spins with {}', "doesn't spin with {}", A('soft hum|loud whistle|tinkle|gentle purr|clatter|rumble|squeak|fizz|jolly tune|whoosh')),
        T('saucer', 'fssits', 'Parked behind', 'parking place', 'sits behind {}', "doesn't sit behind {}", A('village hall|cricket pavilion|tea shop|duck pond|bus shelter|haystack|school|garden centre|bakery|post office')),
      ] }));

    S.push(story({ id: 'farawayplanets', group: G3, title: 'The Faraway Planets', personName: 'Planet', entity: 'planet', entities: 'planets', copula: 'is', ownNames: true,
      names: ['Arbloo', 'Bimbly', 'Crumbulon', 'Dodderix', 'Flimm', 'Gloopiter', 'Hibbledon', 'Mopperon', 'Quonk', 'Zibble'],
      intro: n => `${Cap(WORDS[n])} cheerful planets spin in a far corner of the sky where nobody has ever been in a hurry.`,
      anchor: H('planetrings', 'Rings', 2, 'rings', 'ring', 'the planet with {} rings'),
      lists: [
        T('planet', 'fpcovered', 'Covered in', 'surface', 'is covered in {}', "isn't covered in {}", N('purple grass|bubbles|soft moss|warm puddles|giant daisies|pink sand|jelly|feathers|stripy rocks|blue snow')),
        T('planet', 'fpsmells', 'Smells of', 'smell', 'smells of {}', "doesn't smell of {}", N('popcorn|fresh paint|strawberries|new shoes|lavender|toast|wet dogs|vanilla|bonfires|cucumber')),
        T('planet', 'fpwelcomes', 'Home to', 'creatures', 'shelters {}', "doesn't shelter {}", N('singing slugs|flying hamsters|polite snails|knitting owls|bouncing goats|tap-dancing hens|shy giants|two-tailed cats|giggling frogs|hopping turnips')),
      ] }));

    S.push(story({ id: 'saucerparking', group: G3, title: 'The Saucer Park Attendants', personName: 'Attendant', entity: 'attendant', entities: 'attendants',
      intro: n => `${Cap(WORDS[n])} attendants looked after a field set aside for flying saucers, waving each one gently down into its own space.`,
      anchor: C('saucersin', 'Saucers', 10, 10, 'directed', "didn't direct", 'saucers', 'saucer'),
      lists: [
        list('sasignal', 'Signalled with', 'signal', 'signalled with {}', "didn't signal with {}", A('torch|table tennis bat|feather duster|chequered flag|brass bell|umbrella|glow stick|Newspaper = a rolled-up newspaper|mirror|trumpet')),
        list('sacap', 'Told off for', 'naughty thing', 'told off saucers for {}', 'didn\'t tell off saucers for {}', ['Humming', 'Double parking', 'Scaring hens', 'Dripping slime', 'Glowing',
          'Spinning', 'Blowing bubbles', 'Hovering', 'Squashing tulips', 'Beeping all night']),
        list('saaccepted', 'Payment', 'payment', 'accepted {} as payment', "didn't accept {} as payment", A('humming marble|jar of moonlight|furry coin|dancing acorn|bag of stardust|square egg|glass button|bottle of giggles|striped pebble|wriggly ribbon')),
      ] }));

    S.push(story({ id: 'starteachers', group: G3, title: 'The Star Visitors\' Teachers', personName: 'Teacher', entity: 'teacher', entities: 'teachers',
      intro: n => `${Cap(WORDS[n])} patient teachers ran classes for visitors from other planets who wanted to learn how things are done on Earth.`,
      anchor: C('earthlessons', 'Lessons', 2, 1, 'led', "didn't lead", 'lessons', 'lesson'),
      lists: [
        list('stshowed', 'Showed how to', 'skill', 'demonstrated {}', "didn't demonstrate {}", N('queueing|tying shoelaces|buttering toast|riding a bicycle|posting a letter|skipping|making a bed|eating spaghetti|opening umbrellas|waving goodbye')),
        list('stheld', 'Unpacked', 'thing unpacked', 'unpacked {}', "didn't unpack {}", A('globe|toy train|goldfish|rubber glove|garden rake|cuckoo clock|pineapple|football|kettle|toy parrot')),
        list('strewarded', 'Reward', 'reward', 'rewarded pupils with {}', "didn't reward pupils with {}", N('gold stars|raisins|stickers|badges|extra playtime|peppermints|colouring pencils|balloons|jelly beans|bookmarks')),
      ] }));

    S.push(story({ id: 'starpost', group: G3, title: 'The Star Post Workers', personName: 'Worker', entity: 'worker', entities: 'workers',
      intro: n => `${Cap(WORDS[n])} postal workers took letters and parcels from planet to planet, whatever the space weather.`,
      anchor: C('starparcels', 'Parcels', 10, 10, 'stamped', "didn't stamp", 'parcels', 'parcel'),
      lists: [
        list('pwtravelled', 'Travelled by', 'transport', 'travelled by {}', "didn't travel by {}", N('space scooter|comet taxi|star bus|rocket sledge|moon tram|balloon|sky canoe|saucer|glider|flying bicycle')),
        list('pwweighed', 'Weighed', 'odd parcel', 'weighed {}', "didn't weigh {}", A('box of snowballs|giant cheese|wobbly trifle|ticking hatbox|rolled-up rug|bundle of kites|tuba|upside-down clock|sack of feathers|barrel of buttons')),
        list('pwcalled', 'Delivered to', 'customer', 'called on {}', "didn't call on {}", A('gardener|robot choir|portrait painter|cloud shepherd|lady mayor|retired inventor|baker|clockmaker|hairdresser|village school')),
      ] }));

    // ---------- The town of tomorrow (31-40) ----------
    const G4 = 'The town of tomorrow';

    S.push(story({ id: 'jetpacklesson', group: G4, title: 'The Jetpack Lesson',
      intro: n => `${childN(n)} in the town of Zoomborough strapped on small jetpacks for a first lesson, hovering just above the hedges.`,
      anchor: C('hedges', 'Hedges', 2, 1, 'cleared', "didn't clear", 'hedges', 'hedge'),
      lists: [
        list('jphelmet', 'Lost in mid-air', 'thing lost in mid-air', 'lost {} in mid-air', 'didn\'t lose {} in mid-air', ['Left shoe = a left shoe', 'Hat = a hat', 'Sandwich = a sandwich', 'Door key = a door key', 'Glove = a glove',
          'Lunch box = a lunch box', 'Scarf = a scarf', 'Sock = a sock', 'Bus ticket = a bus ticket', 'Biscuit = a biscuit']),
        list('jpwaved', 'Waved to', 'person waved to', 'waved to {}', "didn't wave to {}", A('window cleaner|milkman|postwoman|robot|jogger|police officer|grandma|dog walker|bus driver|street sweeper')),
        list('jplanded', 'Landed in', 'landing place', 'landed in {}', "didn't land in {}", A('paddling pool|haystack|sandpit|flower bed|puddle|pile of leaves|vegetable patch|hammock|fountain|laundry basket')),
      ] }));

    S.push(story({ id: 'movingpavement', group: G4, title: 'The Moving Pavement',
      intro: n => `${childN(n)} stood still and let the moving pavement carry them all the way across the town of Zoomborough.`,
      anchor: C('lampposts', 'Lamp posts', 10, 10, 'passed', "didn't pass", 'lamp posts', 'lamp post'),
      lists: [
        list('mpbehind', 'Stood behind', 'person in front', 'stood behind {}', "didn't stand behind {}", A('cellist|robot nanny|chef|clown|brass band|Painter = a painter with a ladder|schoolteacher|florist|very tall man|ballerina')),
        list('mpcarried', 'Carried', 'thing carried', 'carried {}', "didn't carry {}", A('birthday cake|goldfish bowl|model boat|kite|violin case|bunch of balloons|tennis racket|stack of books|picnic basket|pot plant')),
        list('mphopped', 'Hopped off at', 'stop', 'hopped off at {}', "didn't hop off at {}", A('cinema|museum|school|park|market|ice rink|library|bowling alley|zoo|toy shop')),
      ] }));

    S.push(story({ id: 'underseadome', group: G4, title: 'The Undersea Dome',
      intro: n => `${childN(n)} spent the day in a town under the sea, where the streets are covered by a great glass dome and fish swim overhead.`,
      anchor: C('submarines', 'Submarines', 2, 1, 'spotted', "didn't spot", 'submarines', 'submarine'),
      lists: [
        list('udwaved', 'Waved at', 'sea animal', 'waved at {}', "didn't wave at {}", A('octopus|dolphin|turtle|starfish|whale|seahorse|lobster|shoal of sardines|seal|crab')),
        list('udlunched', 'Lunch', 'lunch', 'lunched on {}', "didn't lunch on {}", N('seaweed crisps|beetroot salad|salty noodles|cheese on toast|bubble and squeak|pea soup|tomato pasta|pickled onions|egg sandwiches|potato wedges')),
        list('udbought', 'Bought', 'souvenir', 'bought {}', "didn't buy {}", A('pearl button|toy diver|shell necklace|bottle of bubbles|snorkel|stripy towel|glass fish|sponge|wave machine|waterproof map')),
      ] }));

    S.push(story({ id: 'weathermachine', group: G4, title: 'The Weather Machine',
      intro: n => `${childN(n)} in the town of Zoomborough each had a turn at choosing the weather, using a big machine on the town hall roof.`,
      anchor: C('weatherdials', 'Dials', 2, 1, 'turned', "didn't turn", 'dials', 'dial'),
      lists: [
        list('wmordered', 'Weather', 'weather', 'ordered {}', "didn't order {}", A('rainbow|light breeze|Fluffy snow = fluffy snow|warm shower|bright spell|morning mist|crisp frost|Drizzle = drizzle|gentle thaw|pink sunset')),
        list('wmcloud', 'Cloud shape', 'cloud shape', 'made {} cloud', "didn't make {} cloud", ['Teapot', 'Rabbit', 'Dinosaur', 'Banana', 'Boot', 'Sailing boat', 'Hedgehog', 'Guitar', 'Cupcake', 'Snail'].map(x => `${x} = a ${x.toLowerCase().replace(' ', '-')}-shaped`)),
        list('wmgrabbed', 'Grabbed', 'thing grabbed', 'grabbed {} just in case', "didn't grab {} just in case", A('umbrella|raincoat|sun hat|woolly scarf|kite|sledge|Sunglasses = sunglasses|Wellies = wellies|fan|hot drink')),
      ] }));

    S.push(story({ id: 'pushbuttonhouse', group: G4, title: 'The Push-button House',
      intro: n => `${childN(n)} went to stay in the newest house in Zoomborough, where everything happens at the push of a button, though not always the right thing.`,
      anchor: C('housebuttons', 'Buttons', 3, 1, 'pushed', "didn't push", 'buttons', 'button'),
      lists: [
        list('phwanted', 'Wanted', 'thing wanted', 'wanted {}', "didn't want {}", A('slice of toast|warm bath|glass of squash|clean towel|boiled egg|comfy chair|bedside light|bowl of cereal|soft pillow|quiet nap')),
        list('phgot', 'Got', 'surprise', 'got {} by mistake', "didn't get {} by mistake", A('Confetti = a shower of confetti|brass band tune|gust of wind|lampshade hat|bucket of bubbles|Cold custard = cold custard|haircut|foot massage|hundred spoons|indoor rainbow')),
        list('phwatched', 'Machine did', 'job for a machine', 'skipped {} thanks to a machine', "didn't skip {} thanks to a machine", N('folding socks|peeling potatoes|slicing bread|combing cats|watering plants|polishing shoes|making beds|stirring tea|wrapping presents|finding glasses')),
      ] }));

    S.push(story({ id: 'monorails', group: G4, title: 'The Monorails', personName: 'Monorail', entity: 'monorail', entities: 'monorails', copula: 'is', ownNames: true,
      names: ['Arrowline', 'Breezeway', 'Cirrus Line', 'Dashaway', 'Echo Line', 'Featherline', 'Glideaway', 'Kingfisher Line', 'Larkline', 'Swiftline'],
      intro: n => `${Cap(WORDS[n])} smooth and silent monorails swoop high above the streets of Zoomborough.`,
      anchor: count({ id: 'moncarriages', name: 'Height', noun: 'height', start: 10, step: 5, fmt: v => v + ' m', who: 'runs {} metres above the street', neg: "doesn't run {} metres above the street", less: 'is lower than', more: 'is higher than',
        by: d => `runs ${d} metres higher than`, subj: 'the monorail that runs {} metres above the street' }),
      lists: [
        T('monorail', 'moglides', 'Glides past', 'sight', 'glides past {}', "doesn't glide past {}", A('waterfall|football ground|clock tower|rose garden|boating lake|rocket field|Greenhouse = a giant greenhouse|museum|big wheel|zoo')),
        list('mopainted', 'Driven by', 'driver', 'is driven by {}', 'isn\'t driven by {}', ['Polite robot = a polite robot', 'Retired pirate = a retired pirate', 'Opera singer = an opera singer', 'Sleepy wizard = a sleepy wizard', 'Racing driver = a racing driver',
          'Magician = a magician', 'Poet = a poet', 'Circus clown = a circus clown', 'Ballet dancer = a ballet dancer', 'Old sea captain = an old sea captain'], 'the monorail driven by {}'),
        T('monorail', 'moserves', 'Serves', 'trolley treat', 'serves {}', "doesn't serve {}", N('iced buns|milkshakes|hot chestnuts|cheese rolls|lemonade|popcorn|doughnuts|fruit tea|sandwiches|crisps')),
      ] }));

    S.push(story({ id: 'cloudtowers', group: G4, title: 'The Towers in the Clouds', personName: 'Tower', entity: 'tower', entities: 'towers', copula: 'is', ownNames: true,
      names: ['Aerial Court', 'Breezy Heights', 'Cloudcap Tower', 'Dizzy Court', 'Featherstone Heights', 'Gleaming Point', 'Highfield Tower', 'Loftmere', 'Nimbus House', 'Zephyr House'],
      intro: n => `${Cap(WORDS[n])} slender towers rise above the clouds over Zoomborough, with landing pads where the neighbours park their flying cars.`,
      anchor: count({ id: 'landingpads', name: 'Floors', noun: 'number of floors', start: 100, step: 10, fmt: v => v + ' floors', who: 'soars {} floors high', neg: "doesn't soar {} floors high", less: 'is shorter than', more: 'is taller than',
        by: d => `is ${d} floors taller than`, subj: 'the tower that soars {} floors high' }),
      lists: [
        T('tower', 'ctboasts', 'Boasts', 'attraction', 'boasts {}', "doesn't boast {}", A('spiral slide|rooftop pool|bubble lift|hanging garden|indoor beach|sky cafe|roller rink|robot barber|cinema|playroom')),
        T('tower', 'cttopped', 'Topped by', 'roof', 'is topped by {}', "isn't topped by {}", A('golden ball|weathervane|glass dome|flagpole|giant clock|telescope|windmill|radio mast|silver star|lighthouse')),
        T('tower', 'cthouses', 'Home to', 'residents', 'houses {}', "doesn't house {}", N('rocket pilots|opera singers|inventors|beekeepers|dancers|young families|artists|gardeners|chess players|retired sailors')),
      ] }));

    S.push(story({ id: 'flyingcartest', group: G4, title: 'The Flying Car Examiners', personName: 'Examiner', entity: 'examiner', entities: 'examiners',
      intro: n => `${Cap(WORDS[n])} brave examiners in Zoomborough sat beside learner drivers taking the flying car test.`,
      anchor: C('learners', 'Learners', 2, 1, 'passed', "didn't pass", 'learners', 'learner'),
      lists: [
        list('feparked', 'Parking test', 'parking place', 'tested parking on {}', "didn't test parking on {}", A('rooftop|floating raft|narrow ledge|windy hill|bandstand|tall chimney|tennis court|treehouse|harbour wall|railway bridge')),
        list('fecalm', 'Calmed down with', 'calming treat', 'calmed down with {}', "didn't calm down with {}", A('peppermint|cup of tea|deep breath|lie-down|crossword|digestive biscuit|hot bath|stroll|toffee|long yawn')),
        list('febag', 'Mixed up', 'mix-up', 'watched learners mix up {}', 'didn\'t watch learners mix up {}', ['Up and down', 'Left and right', 'Horn and wipers', 'Stop and go', 'Brake and radio',
          'In and out', 'Fast and slow', 'Lights and fan', 'Map and menu', 'Clock and mirror']),
      ] }));

    S.push(story({ id: 'spaceportporters', group: G4, title: 'The Spaceport Porters', personName: 'Porter', entity: 'porter', entities: 'porters',
      intro: n => `${Cap(WORDS[n])} porters at the Zoomborough spaceport helped travellers with their bags, some of which kept floating away.`,
      anchor: C('spacetrunks', 'Trunks', 10, 10, 'loaded', "didn't load", 'trunks', 'trunk'),
      lists: [
        list('sptrolley', 'Trunk said', 'label on the trunk', 'read {} on a trunk', 'didn\'t read {} on a trunk', ['This way up = "this way up"', 'Do not tickle = "do not tickle"', 'Contains fog = "contains fog"', 'Open on Mars = "open on Mars"', 'Mind the tail = "mind the tail"',
          'Keep upside down = "keep upside down"', 'May giggle = "may giggle"', 'Not a trunk = "not a trunk"', 'Feed at noon = "feed at noon"', 'Full of socks = "full of socks"']),
        list('sphelped', 'Helped', 'passenger', 'helped {}', "didn't help {}", A('moon farmer|opera singer|honeymoon couple|school party|planet explorer|juggler|famous chef|robot conductor|professor|pair of twins')),
        list('spchased', 'Chased', 'runaway luggage', 'chased {}', "didn't chase {}", A('floating hatbox|runaway suitcase|bouncing football|escaped balloon|drifting umbrella|rolling cheese|flapping map|hovering hammock|spinning top|loose parasol')),
      ] }));

    S.push(story({ id: 'picturephones', group: G4, title: 'The Picture Telephone Operators', personName: 'Operator', entity: 'operator', entities: 'operators',
      intro: n => `${Cap(WORDS[n])} operators in Zoomborough put through calls on the new picture telephones, which show your face whether you have brushed your hair or not.`,
      anchor: C('callsmade', 'Calls', 10, 10, 'connected', "didn't connect", 'calls', 'call'),
      lists: [
        list('ptspoke', 'Spoke to', 'caller', 'spoke to {}', "didn't speak to {}", A('moon miner|ship captain|mountain guide|grandfather|lighthouse keeper|rocket cook|snow scientist|submarine crew|acrobat|ice cream seller')),
        list('ptsaw', 'Saw on screen', 'sight on screen', 'noticed {} on a screen', "didn't notice {} on a screen", A('sleeping cat|milk moustache|pair of curlers|jigsaw|bubble bath|wonky picture|birthday party|parrot|pillow fight|Washing-up = a pile of washing-up')),
        list('ptheadset', 'Wrong number', 'wrong number', 'rang {} by mistake', 'didn\'t ring {} by mistake', ['Bakery = a bakery', 'Zoo = a zoo', 'Fire station = a fire station', 'Wrong planet = a wrong planet', 'Haunted castle = a haunted castle',
          'Swimming pool = a swimming pool', 'Hat shop = a hat shop', 'Chess club = a chess club', 'School kitchen = a school kitchen', 'Sleeping king = a sleeping king']),
      ] }));

    // ---------- Amazing inventions (41-50) ----------
    const G5 = 'Amazing inventions';

    S.push(story({ id: 'shrinkingray', group: G5, title: 'The Shrinking Ray',
      intro: n => `${childN(n)} tried out a shrinking ray, spent the afternoon exploring the garden and sailing on puddles, and were back to normal by teatime.`,
      anchor: C('ladybirds', 'Ladybirds', 2, 1, 'met', "didn't meet", 'ladybirds', 'ladybird'),
      lists: [
        list('sysailed', 'Sailed in', 'boat', 'sailed in {}', "didn't sail in {}", A('walnut shell|bottle top|paper boat|teaspoon|jam jar lid|leaf|soap dish|egg cup|buttercup|sardine tin')),
        list('synapped', 'Napped in', 'bed', 'napped in {}', "didn't nap in {}", A('matchbox|rosebud|slipper|bird box|flowerpot|mitten|thimble|tulip|teacup|coat pocket')),
        list('synibbled', 'Nibbled', 'food', 'nibbled {}', "didn't nibble {}", A('cake crumb|single pea|raspberry|grain of rice|breadcrumb|sunflower seed|blackcurrant|cornflake|strand of cheese|raisin')),
      ] }));

    S.push(story({ id: 'giantvegetables', group: G5, title: 'The Giant Vegetable Show',
      intro: n => `${childN(n)} used a growing ray on their vegetable patches and turned up at the village show with some very big vegetables indeed.`,
      anchor: C('wheelbarrows', 'Wheelbarrows', 2, 1, 'needed', "didn't need", 'wheelbarrows', 'wheelbarrow'),
      lists: [
        list('gvgrew', 'Grew', 'vegetable', 'grew {}', "didn't grow {}", A('Marrow = a giant marrow|Carrot = a giant carrot|Leek = a giant leek|Pumpkin = a giant pumpkin|Turnip = a giant turnip|Sprout = a giant sprout|Radish = a giant radish|Cabbage = a giant cabbage|Onion = a giant onion|Beetroot = a giant beetroot')),
        list('gvcooked', 'Cooked', 'dish', 'cooked {} for a whole village', "didn't cook {} for a whole village", N('soup|crumble|curry|chutney|stew|pie|fritters|crisps|pasta sauce|stir-fry')),
        list('gvwon', 'Prize', 'prize', 'won {}', "didn't win {}", A('silver cup|garden gnome|watering can|blue rosette|box of chocolates|hand trowel|straw hat|book token|bag of compost|brass medal')),
      ] }));

    S.push(story({ id: 'invisiblepaint', group: G5, title: 'The Invisible Paint',
      intro: n => `${childN(n)} tried out a new invention, invisible paint, and then spent the rest of the day looking for the things they had painted.`,
      anchor: C('painttins', 'Tins', 2, 1, 'opened', "didn't open", 'tins', 'tin'),
      lists: [
        list('ippainted', 'Painted', 'thing painted', 'painted {}', "didn't paint {}", A('bicycle|garden bench|front gate|football|piano|wheelbarrow|rocking chair|shed door|toy car|bathtub')),
        list('ipsearched', 'Searched with', 'way of searching', 'searched with {}', "didn't search with {}", A('feather duster|fishing net|long stick|bag of flour|torch|magnet|very good dog|broom|Oven gloves = a pair of oven gloves|butterfly net')),
        list('ipsurprised', 'Surprised', 'person surprised', 'surprised {}', "didn't surprise {}", A('postman|neighbour|big brother|plumber|visiting aunt|milkman|robot|gardener|dance teacher|paper girl')),
      ] }));

    S.push(story({ id: 'gravityboots', group: G5, title: 'The Upside-down Boots',
      intro: n => `${childN(n)} pulled on a pair of anti-gravity boots each and went for a stroll along the ceiling.`,
      anchor: C('ceilings', 'Ceilings', 2, 1, 'crossed', "didn't cross", 'ceilings', 'ceiling'),
      lists: [
        list('gbboots', 'Startled', 'startled person or pet', 'startled {}', 'didn\'t startle {}', ['Cat = a cat', 'Piano teacher = a piano teacher', 'Budgie = a budgie', 'Postman = a postman', 'Window cleaner = a window cleaner',
          'Sleeping uncle = a sleeping uncle', 'Babysitter = a babysitter', 'Goldfish = a goldfish', 'Plumber = a plumber', 'Puppy = a puppy']),
        list('gbdusted', 'Dusted', 'thing dusted', 'dusted {}', "didn't dust {}", A('chandelier|lampshade|curtain rail|high shelf|paper lantern|cuckoo clock|Fan = a big fan|picture rail|light bulb|glitter ball')),
        list('gbdropped', 'Dropped', 'thing dropped', 'dropped {}', "didn't drop {}", A('glass marble|bag of sweets|hanky|pencil|bunch of keys|yo-yo|half-eaten bun|comb|coin|hair slide')),
      ] }));

    S.push(story({ id: 'timemachinetrip', group: G5, title: 'The Time Machine Trip',
      intro: n => `${childN(n)} took a trip in a time machine to see the dinosaurs, who turned out to be very pleased to have company.`,
      anchor: count({ id: 'timelevers', name: 'Went back', noun: 'time travelled', start: 80, step: 20, fmt: v => v + ' million years', who: 'reached {} million years back', neg: "didn't reach {} million years back", less: 'went back less far than', more: 'went back further than',
        by: d => `went back ${d} million years further than` }),
      lists: [
        list('tiwaved', 'Dinosaur', 'dinosaur', 'met {} dinosaur', "didn't meet {} dinosaur", A('spiky|long-necked|sleepy|spotty|tiny|muddy|feathery|bouncy|crested|enormous')),
        list('ticollected', 'Collected', 'souvenir', 'collected {}', "didn't collect {}", A('fern leaf|smooth pebble|pine cone|bit of eggshell|Footprint = a plaster footprint|curly shell|lump of clay|seed pod|stripy stone|piece of bark')),
        list('tileft', 'Left behind', 'thing left behind', 'left {} behind', "didn't leave {} behind", A('sandwich|glove|umbrella|comic|water bottle|lunchbox|skipping rope|sun hat|cushion|toffee')),
      ] }));

    S.push(story({ id: 'timemachines', group: G5, title: 'The Time Machines', personName: 'Time machine', entity: 'time machine', entities: 'time machines', copula: 'is', ownNames: true,
      names: ['Ago-Go', 'Backtracker', 'Clockhopper', 'Dawdler', 'Eventually', 'Fortnighter', 'Justabout', 'Momento', 'Yesterdaisy', 'Zigzagger'],
      intro: n => `${Cap(WORDS[n])} home-made time machines stand ready to go at the inventors' fair, though none of them ever lands quite where it should.`,
      anchor: H('clockfaces', 'Clock faces', 2, 'clock faces', 'clock face', 'the time machine with {} clock faces'),
      lists: [
        T('time machine', 'tkbegan', 'Once was', 'starting point', 'started life as {}', "didn't start life as {}", A('bathtub|garden shed|rowing boat|caravan|barrel|greenhouse|tea chest|pram|piano crate|henhouse')),
        T('time machine', 'tkleaves', 'Leaves with', 'noise', 'leaves with {}', "doesn't leave with {}", A('pop|whizz|hiccup|long toot|sneeze|jingle|boing|crackle|soft sigh|clang')),
        T('time machine', 'tklands', 'Lands in', 'landing place', 'lands in {}', "doesn't land in {}", A('duck pond|cornfield|library|snowdrift|fish market|football match|apple tree|ballroom|muddy ditch|bandstand')),
      ] }));

    S.push(story({ id: 'hovercars', group: G5, title: 'The Hover Cars', personName: 'Hover car', entity: 'hover car', entities: 'hover cars', copula: 'is', ownNames: true,
      names: ['Airy Dancer', 'Bumblebeam', 'Dandelion', 'Featherfoot', 'Gossamer', 'Hushaby', 'Lullaby', 'Puffling', 'Skimmer', 'Whisper'],
      intro: n => `${Cap(WORDS[n])} shiny hover cars bob gently in the showroom window, floating on nothing but air.`,
      anchor: H('carseats', 'Seats', 2, 'seats', 'seat', 'the hover car with {} seats'),
      lists: [
        T('hover car', 'hcpowered', 'Powered by', 'power', 'is powered by {}', "isn't powered by {}", N('sunlight|bubbles|fizzy pop|magnets|static socks|warm air|tiny windmills|springs|bath water|bicycle pedals')),
        T('hover car', 'hccolour', 'Paintwork', 'paintwork', 'gleams with {} paintwork', "doesn't gleam with {} paintwork", N('chrome|raspberry|mint green|butter yellow|sky blue|plum|tangerine|pearl white|emerald|rose pink')),
        T('hover car', 'hchonks', 'Horn sounds like', 'horn', 'honks like {}', "doesn't honk like {}", A('goose|trombone|sea lion|duck|foghorn|kazoo|donkey|seagull|squeaky toy|bullfrog')),
      ] }));

    S.push(story({ id: 'muddledprofessors', group: G5, title: 'The Muddled Professors', personName: 'Professor', entity: 'professor', entities: 'professors',
      intro: n => `${Cap(WORDS[n])} kindly professors worked in a laboratory full of bubbling flasks, forever inventing things and losing their glasses.`,
      anchor: C('gadgets', 'Gadgets', 2, 1, 'invented', "didn't invent", 'gadgets', 'gadget'),
      lists: [
        list('mpnotes', 'Wrote notes on', 'notepaper', 'wrote notes on {}', "didn't write notes on {}", A('paper napkin|shirt cuff|bus ticket|brown bag|window pane|old envelope|banana skin|tablecloth|lampshade|eggshell')),
        list('mpglasses', 'Glasses were in', 'where the glasses were', 'found some glasses in {}', "didn't find some glasses in {}", A('teapot|fridge|slipper|biscuit tin|goldfish tank|top hat|butter dish|sock drawer|plant pot|bread bin')),
        list('mpkept', 'Pet', 'laboratory pet', 'kept {}', "didn't keep {}", A('tortoise|parrot|sleepy cat|hedgehog|floppy rabbit|sausage dog|hamster|canary|stick insect|guinea pig')),
      ] }));

    S.push(story({ id: 'pocketdinners', group: G5, title: 'The Pocket Dinner Cooks', personName: 'Cook', entity: 'cook', entities: 'cooks',
      intro: n => `${Cap(WORDS[n])} cooks worked in the kitchen of the future, squashing whole dinners down into tiny cubes that fit in a pocket.`,
      anchor: C('dinners', 'Dinners', 10, 10, 'squashed', "didn't squash", 'dinners', 'dinner'),
      lists: [
        list('dptasted', 'Flavour', 'flavour', 'chose {} flavour', "didn't choose {} flavour", N('fish and chips|beans on toast|roast potatoes|macaroni cheese|apple crumble|chicken soup|cottage pie|vegetable curry|spaghetti|sticky toffee')),
        list('dpcoating', 'Coating', 'coating', 'added {} coating', "didn't add {} coating", A('crunchy|sugary|shiny|stripy|minty|fizzy|rainbow|lemony|smooth|sparkly')),
        list('dpoffered', 'Samples for', 'taster', 'gave samples to {}', "didn't give samples to {}", A('mayor|hungry pilot|train driver|head teacher|robot waiter|footballer|doctor|school inspector|shopkeeper|weightlifter')),
      ] }));

    S.push(story({ id: 'gadgetsellers', group: G5, title: 'The Gadget Sellers', personName: 'Seller', entity: 'seller', entities: 'sellers',
      intro: n => `${Cap(WORDS[n])} sellers went from door to door in Zoomborough, showing off the very latest gadgets that nobody knew they needed.`,
      anchor: C('housecalls', 'Houses', 10, 10, 'visited', "didn't visit", 'houses', 'house'),
      lists: [
        list('gsshowed', 'Showed off', 'gadget', 'showed off {}', "didn't show off {}", A('Stirring teacup = a self-stirring teacup|back scratcher|toast catcher|sock sorter|egg peeler|talking doormat|hat warmer|pea counter|nose wiper|sandwich cutter')),
        list('gstravelled', 'Travelled by', 'transport', 'travelled by {}', "didn't travel by {}", N('flying van|hover scooter|jetpack|monorail|rocket bike|moving pavement|air taxi|bubble car|robot cart|balloon')),
        list('gsbowtie', 'Bow tie', 'bow tie', 'wore {} bow tie', "didn't wear {} bow tie", A('spotty|tartan|stripy|velvet|twirling|glittery|crooked|checked|enormous|paisley')),
      ] }));

    return S;
  }
  // Case-number codes for these stories. FIXED FOREVER once published, like the ones in themes.js and packs 2 to 16: never change or reuse one.
  // W8 to Z9 finish the letter-then-digit codes; the next 18 are the last spare two-letter codes; 2A to 2F begin digit-then-letter (never I, L, O or U).
  const CODES = { launchpicnic: 'W8', moonhotel: 'W9', rockettraining: 'X2', roundthemoon: 'X3', modelrockets: 'X4', silverrockets: 'X5', moonvillages: 'X6', testpilots: 'X7', missioncontrol: 'X8', rocketcleaners: 'X9',
    robotbutler: 'Y2', robotdogs: 'Y3', giantcomputer: 'Y4', robotchef: 'Y5', robotball: 'Y6', helpfulrobots: 'Y7', thinkingmachines: 'Y8', robotmenders: 'Y9', computeroperators: 'Z2', robotdesigners: 'Z3',
    saucerfete: 'Z4', spacephrasebook: 'Z5', aliensleepover: 'Z6', schoolswap: 'Z7', saucerride: 'Z8', flyingsaucers: 'Z9', farawayplanets: 'XY', saucerparking: 'XZ', starteachers: 'YE', starpost: 'YG',
    jetpacklesson: 'YH', movingpavement: 'YI', underseadome: 'YJ', weathermachine: 'YV', pushbuttonhouse: 'YX', monorails: 'YZ', cloudtowers: 'ZA', flyingcartest: 'ZD', spaceportporters: 'ZJ', picturephones: 'ZM',
    shrinkingray: 'ZR', giantvegetables: 'ZU', invisiblepaint: 'ZV', gravityboots: 'ZX', timemachinetrip: '2A', timemachines: '2B', hovercars: '2C', muddledprofessors: '2D', pocketdinners: '2E', gadgetsellers: '2F' };
  const api = { build, CODES };
  if (typeof module !== 'undefined' && module.exports) module.exports = api; else { root.LPPack18 = api; if (root.LPThemes && root.LPThemes.addPack) root.LPThemes.addPack(build(root.LPThemes.NAMES), CODES); }
}
LPPack18Factory(typeof self !== 'undefined' ? self : this);
