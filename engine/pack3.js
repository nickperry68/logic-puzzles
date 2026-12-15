/* Children's pack 3 (begun 12 Dec 2026): stories of interest to Key Stage 2 - Victorian times, long ago, science investigations,
 * nature and collecting, our world. Same shape as engine/pack2.js. Loaded by index.html after pack2.js (13 Dec 2026, Desktop only so far):
 * it adds itself to LPThemes with addPack. Outlines: project doc claude/children-pack-3-outlines.md. No clue may ever depend on knowing a fact: the subject is the setting, the puzzle is logic.
 * An item is 'Grid name = how it reads in a clue' (left out: the grid name in lower case).
 * A story with `names` only takes people from that list (the Victorian stories use period names; all are in LPThemes.NAMES).
 * Improved 15 Dec 2026 (claude/childrens-stories-checkup.md): weak lists replaced, a few orderings changed. List ids, titles and codes are unchanged,
 * so an old case number opens the same answer pattern in new words.
 */
// a named function, like the engine and themes, so index.html can hand the same code to its background worker
function LPPack3Factory(root) {
  'use strict';
  const WORDS = ['zero', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight'];
  const Cap = s => s.charAt(0).toUpperCase() + s.slice(1);
  const s_ = d => d > 1 ? 's' : '';
  const ORD = v => v + (v % 100 >= 11 && v % 100 <= 13 ? 'th' : ['th', 'st', 'nd', 'rd'][v % 10] || 'th');
  const TIME = v => Math.floor(v / 60) + ':' + String(v % 60).padStart(2, '0');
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
  const clock = o => ({ id: o.id, name: o.name, noun: 'time', values: n => Array.from({ length: n }, (_, i) => o.start + o.step * i), fmt: TIME,
    who: v => `${o.verb} at ${TIME(v)}`, neg: v => `didn't ${o.base} at ${TIME(v)}`, less: `${o.verb} earlier than`, more: `${o.verb} later than`, by: d => `${o.verb} ${d} minutes after` });
  const placed = o => ({ id: o.id, name: o.name, noun: 'place in the order', values: n => Array.from({ length: n }, (_, i) => i + 1), fmt: ORD,
    who: v => `${o.verb} ${ORD(v)}`, neg: v => `didn't ${o.base} ${ORD(v)}`, less: `${o.verb} before`, more: `${o.verb} after`,
    by: d => d === 1 ? `${o.verb} straight after` : `${o.verb} ${WORDS[d]} places after` });
  // period names for the Victorian stories: every one is also in the site's main list of names
  const VICTORIAN = ['Ada', 'Agatha', 'Agnes', 'Albert', 'Alice', 'Annie', 'Arnold', 'Arthur', 'Beatrice', 'Bernard', 'Charlotte', 'Clara', 'Daisy', 'Edith', 'Edward', 'Eleanor', 'Eliza', 'Elsie',
    'Emily', 'Florence', 'Frances', 'Frederick', 'George', 'Grace', 'Harriet', 'Harry', 'Henry', 'Ivy', 'Jack', 'James', 'Jane', 'Jemima', 'John', 'Joseph', 'Lily', 'Lottie', 'Mabel', 'Martha',
    'Matilda', 'Nancy', 'Nora', 'Olive', 'Oliver', 'Rosie', 'Ruby', 'Samuel', 'Stanley', 'Thomas', 'Tom', 'Vera', 'Victor', 'Violet', 'William', 'Winston'];

  function build(names) {
    const people = (label, own) => ({ id: 'person', name: label, person: true, items: (own ? names.filter(n => own.includes(n)) : names).map(n => ({ name: n, tags: [] })) });
    const story = o => Object.assign({ k: 4, italics: true, pack: 'Children 3', entity: 'child', entities: 'children', copula: 'was' }, o, { cats: [people(o.personName || 'Child', o.names)].concat(o.lists) });
    const S = [];

    // ---------- Victorian times (1-10) ----------
    const G1 = 'Victorian times';
    const vic = o => story(Object.assign({ group: G1, names: VICTORIAN }, o));

    S.push(vic({ id: 'vschoolroom', title: 'The Schoolroom',
      intro: n => `${Cap(WORDS[n])} children sat the spelling test in a Victorian schoolroom.`,
      anchor: count({ id: 'marks', name: 'Marks', noun: 'number of marks', start: 4, step: 1, fmt: v => v + ' marks', who: 'got {} marks', neg: "didn't get {} marks",
        less: 'got fewer marks than', more: 'got more marks than', by: d => `got ${WORDS[d]} more mark${s_(d)} than` }),
      lists: [
        list('wrotewith', 'Wrote with', 'thing they wrote with', 'wrote with {}', "didn't write with {}", ['Slate pencil = a slate pencil', 'Dip pen = a dip pen', 'Chalk = a stick of chalk', 'Quill = a quill', 'Pencil stub = a pencil stub',
          'Steel nib = a steel nib', 'Charcoal = a piece of charcoal', 'Crayon = a wax crayon', 'Borrowed pen = a borrowed pen', 'Red ink = red ink']),
        list('monitor', 'Monitor for', 'monitor job', 'was the monitor for {}', "wasn't the monitor for {}", ['Inkwells = the inkwells', 'Bell = the bell', 'Slates = the slates', 'Coal = the coal', 'Blackboard = the blackboard',
          'Register = the register', 'Windows = the windows', 'Books = the books', 'Stove = the stove', 'Coat pegs = the coat pegs'], 'the monitor for {}'),
        list('vdinner', 'Dinner', 'dinner', 'brought {} for dinner', "didn't bring {} for dinner", ['Dripping = bread and dripping', 'Cold potato = a cold potato', 'Apple = an apple', 'Cheese = a piece of cheese', 'Meat pie = a meat pie',
          'Boiled egg = a boiled egg', 'Oatcake = an oatcake', 'Jam sandwich = a jam sandwich', 'Pear = a pear', 'Cold sausage = a cold sausage']),
      ] }));

    S.push(vic({ id: 'vexcursion', title: 'The Seaside Excursion',
      intro: n => `${Cap(WORDS[n])} children went on the Sunday school excursion to the seaside, each with a few pennies to spend.`,
      anchor: count({ id: 'pennies', name: 'Spent', noun: 'number of pennies', start: 2, step: 1, fmt: v => v + 'd', who: 'spent {} pennies', neg: "didn't spend {} pennies",
        less: 'spent less than', more: 'spent more than', by: d => `spent ${WORDS[d]} ${d > 1 ? 'pennies' : 'penny'} more than` }),
      lists: [
        list('vrode', 'Rode', 'ride', 'had a ride on {}', "didn't have a ride on {}", ['Donkey = a donkey', 'Pier train = the pier train', 'Rowing boat = a rowing boat', 'Bathing machine = a bathing machine', 'Carousel = the carousel',
          'Goat cart = a goat cart', 'Paddle steamer = the paddle steamer', 'Swing boat = a swing boat', 'Pony = a pony', 'Tram = the tram']),
        list('vwatched', 'Watched', 'thing they watched', 'watched {}', "didn't watch {}", ['Punch and Judy = the Punch and Judy show', 'Brass band = the brass band', 'Sand artist = the sand artist', 'Pierrots = the pierrots', 'Fishing boats = the fishing boats',
          'Juggler = a juggler', 'Organ grinder = the organ grinder', 'Fire eater = a fire eater', 'Lifeboat = the lifeboat', 'Acrobats = the acrobats']),
        list('vtookhome', 'Took home', 'thing they took home', 'took home {}', "didn't take home {}", ['Stick of rock = a stick of rock', 'Shell box = a shell box', 'Paper windmill = a paper windmill', 'Painted pebble = a painted pebble', 'Toy boat = a toy boat',
          'Tin bucket = a tin bucket', 'Postcard = a postcard', 'Cockles = a bag of cockles', 'Paper flag = a paper flag', 'Starfish = a dried starfish']),
      ] }));

    S.push(vic({ id: 'vtoyshop', title: 'The Toy Shop Window',
      intro: n => `${Cap(WORDS[n])} children saved their pennies for something in the toy shop window.`,
      anchor: count({ id: 'savedweeks', name: 'Saved for', noun: 'number of weeks', start: 2, step: 1, fmt: v => v + ' weeks', who: 'saved up for {} weeks', neg: "didn't save up for {} weeks",
        less: 'saved up for less time than', more: 'saved up longer than', by: d => `saved up ${WORDS[d]} week${s_(d)} longer than` }),
      lists: [
        list('vwanted', 'Wanted', 'toy', 'wanted {}', "didn't want {}", ['Spinning top = a spinning top', 'Hoop = a hoop and stick', 'Tin soldier = a tin soldier', "Noah's ark = a Noah's ark", 'Rag doll = a rag doll', 'Kite = a kite',
          'Toy drum = a toy drum', 'Skipping rope = a skipping rope', 'Wooden train = a wooden train', 'Jack-in-the-box = a jack-in-the-box']),
        list('vsavedin', 'Pennies in', 'place they kept the pennies', 'kept pennies in {}', "didn't keep pennies in {}", ['Tin = a tin', 'Sock = a sock', 'Jam jar = a jam jar', 'Matchbox = a matchbox', 'Teapot = an old teapot', 'Boot = a boot',
          'Handkerchief = a knotted handkerchief', 'Purse = a purse', 'Flowerpot = a flowerpot', 'Drawer = a drawer']),
        list('vearned', 'Earned by', 'way of earning', 'earned pennies by {}', "didn't earn pennies by {}", ['Errands = running errands', 'Sweeping = sweeping steps', 'Bread = delivering bread', 'Hens = minding the hens', 'Firewood = chopping firewood',
          'Horses = holding horses', 'Boots = polishing boots', 'Parcels = carrying parcels', 'Weeding = weeding gardens', 'Milk = fetching the milk']),
      ] }));

    S.push(vic({ id: 'vstation', title: 'The Railway Station',
      intro: n => `${Cap(WORDS[n])} children each caught a different steam train from the town station one morning.`,
      anchor: { id: 'traintime', name: 'Train', noun: 'train', values: n => Array.from({ length: n }, (_, i) => 540 + 15 * i), fmt: TIME,
        who: v => `caught the ${TIME(v)} train`, neg: v => `didn't catch the ${TIME(v)} train`, less: 'caught an earlier train than', more: 'caught a later train than', by: d => `caught a train ${d} minutes later than` },
      lists: [
        list('vgoingto', 'Going to', 'place they were going', 'was going to {}', "wasn't going to {}", ['Seaside = the seaside', 'City = the city', "Grandmother's = Grandmother's", 'Market town = the market town', 'Farm = the farm', 'Port = the port',
          'Mill town = the mill town', 'Fair = the fair', 'Hills = the hills', 'Cathedral = the cathedral']),
        list('vcarried', 'Carried', 'thing they carried', 'carried {}', "didn't carry {}", ['Carpet bag = a carpet bag', 'Hat box = a hat box', 'Hamper = a hamper', 'Birdcage = a birdcage', 'Umbrella = an umbrella', 'Parcel = a brown paper parcel',
          'Basket of eggs = a basket of eggs', 'Trunk = a small trunk', 'Fishing rod = a fishing rod', 'Violin case = a violin case']),
        list('vwavedoff', 'Waved off by', 'person who waved them off', 'was waved off by {}', "wasn't waved off by {}", ['Aunt = an aunt', 'Stationmaster = the stationmaster', 'Big brother = a big brother', 'Neighbours = the neighbours', 'Grandfather = Grandfather',
          'Porter = the porter', 'Cousin = a cousin', 'Uncle = an uncle', 'Big sister = a big sister', 'Vicar = the vicar']),
      ] }));

    S.push(vic({ id: 'vpennypost', title: 'The Penny Post',
      intro: n => `${Cap(WORDS[n])} children earned a penny each helping to deliver the morning post.`,
      anchor: count({ id: 'letters', name: 'Letters', noun: 'number of letters', start: 10, step: 5, who: 'delivered {} letters', neg: "didn't deliver {} letters",
        less: 'delivered fewer letters than', more: 'delivered more letters than', by: d => `delivered ${d} more letters than` }),
      lists: [
        list('vround', 'Round', 'round', 'worked along {}', "didn't work along {}", ['Mill Lane = Mill Lane', 'Church Street = Church Street', 'High Street = the High Street', 'Station Road = Station Road', 'Market Square = the Market Square',
          'Canal Row = Canal Row', 'Bridge Street = Bridge Street', 'Chapel Hill = Chapel Hill', 'Forge Lane = Forge Lane', 'Orchard Road = Orchard Road']),
        list('vlastletter', 'Last letter to', 'person who got the last letter', 'delivered last to {}', "didn't deliver last to {}", ['Baker = the baker', 'Doctor = the doctor', 'Blacksmith = the blacksmith', 'Vicar = the vicar', 'Schoolmistress = the schoolmistress',
          'Butcher = the butcher', 'Tailor = the tailor', 'Innkeeper = the innkeeper', 'Miller = the miller', 'Chemist = the chemist']),
        list('vchased', 'Chased by', 'animal that chased them', 'was chased by {}', "wasn't chased by {}", ['Goose = a goose', 'Terrier = a terrier', 'Goat = a goat', 'Cockerel = a cockerel', 'Donkey = a donkey', 'Pig = a pig', 'Swan = a swan',
          'Sheepdog = a sheepdog', 'Turkey = a turkey', 'Ram = a ram']),
      ] }));

    S.push(vic({ id: 'vexhibition', title: 'The Great Exhibition',
      intro: n => `${Cap(WORDS[n])} children spent a day at the Great Exhibition in the Crystal Palace.`,
      anchor: count({ id: 'exhibits', name: 'Exhibits', noun: 'number of exhibits', start: 10, step: 5, who: 'saw {} exhibits', neg: "didn't see {} exhibits",
        less: 'saw fewer exhibits than', more: 'saw more exhibits than', by: d => `saw ${d} more exhibits than` }),
      lists: [
        list('vlikedbest', 'Liked best', 'favourite exhibit', 'liked {} best', "didn't like {} best", ['Steam engine = the steam engine', 'Crystal fountain = the crystal fountain', 'Telegraph = the telegraph', 'Giant diamond = the giant diamond',
          'Printing press = the printing press', 'Stuffed elephant = the stuffed elephant', 'Great organ = the great organ', 'Looms = the weaving looms', 'Giant telescope = the giant telescope', 'Lighthouse lamp = the lighthouse lamp'], 'the child who liked {} best'),
        list('vtravelled', 'Travelled', 'way of travelling', 'travelled {}', "didn't travel {}", ['Train = by train', 'Omnibus = by omnibus', 'Cart = by cart', 'Canal boat = by canal boat', 'On foot = on foot', 'Steamer = by river steamer',
          'Pony trap = by pony trap', 'Hansom cab = by hansom cab', 'Stagecoach = by stagecoach', 'Wagon = by farm wagon']),
        list('vbought', 'Bought', 'thing they bought', 'bought {}', "didn't buy {}", ['Lemonade = a glass of lemonade', 'Guidebook = a guidebook', 'Medal = a souvenir medal', 'Ginger beer = a ginger beer', 'Currant bun = a currant bun',
          'Print = a picture print', 'Ribbon = a ribbon', 'Jelly = a jelly', 'Paper fan = a paper fan', 'Handkerchief = a printed handkerchief']),
      ] }));

    S.push(vic({ id: 'vbighouse', title: 'The Big House',
      intro: n => `${Cap(WORDS[n])} children worked below stairs at the big house, and each got up at a different time.`,
      anchor: clock({ id: 'vgotup', name: 'Got up', start: 300, step: 15, verb: 'got up', base: 'get up' }),
      lists: [
        list('vjob', 'Job', 'job', 'had the job of {}', "didn't have the job of {}", ['Boots = polishing the boots', 'Fires = lighting the fires', 'Coal = carrying the coal', 'Water = fetching the water', 'Silver = polishing the silver',
          'Steps = scrubbing the steps', 'Lamps = filling the lamps', 'Vegetables = peeling the vegetables', 'Hens = feeding the hens', 'Bells = answering the bells']),
        list('vworkedfor', 'Worked for', 'person they worked for', 'worked for {}', "didn't work for {}", ['Cook = the cook', 'Butler = the butler', 'Housekeeper = the housekeeper', 'Gardener = the gardener', 'Coachman = the coachman',
          'Groom = the groom', 'Gamekeeper = the gamekeeper', 'Dairymaid = the dairymaid', 'Laundress = the laundress', 'Nanny = the nanny']),
        list('vtreat', 'Sunday treat', 'weekly treat', 'had {} as a Sunday treat', "didn't have {} as a Sunday treat", ['Currant bun = a currant bun', 'Half day = a half day off', 'Cart ride = a ride on the cart', 'Boiled sweet = a boiled sweet',
          'Plum pudding = a slice of plum pudding', 'Lie-in = a lie-in', 'Walk = a walk to the village', 'Apple pie = a slice of apple pie', 'Penny = a shiny penny', 'Orange = an orange']),
      ] }));

    S.push(vic({ id: 'vstreetgames', title: 'Street Games',
      intro: n => `${Cap(WORDS[n])} children played in the street until the lamps were lit.`,
      anchor: count({ id: 'turns', name: 'Turns won', noun: 'number of turns', start: 2, step: 1, fmt: v => v + ' turns', who: 'won {} turns', neg: "didn't win {} turns",
        less: 'won fewer turns than', more: 'won more turns than', by: d => `won ${WORDS[d]} more turn${s_(d)} than` }),
      lists: [
        list('vgame', 'Game', 'game', 'played {}', "didn't play {}", ['Hoop and stick = hoop and stick', 'Marbles = marbles', 'Spinning tops = spinning tops', 'Jacks = jacks', 'Skipping = skipping', 'Hopscotch = hopscotch',
          'Leapfrog = leapfrog', 'Conkers = conkers', 'Tag = tag', 'Five stones = five stones']),
        list('vpitch', 'Set up by', 'place they set up', 'set up by {}', "didn't set up by {}", ['Pump = the pump', 'Lamp post = the lamp post', 'Bakery = the bakery', 'Church steps = the church steps', 'Horse trough = the horse trough',
          'Forge = the forge', 'Bridge = the bridge', 'Market cross = the market cross', 'Chapel wall = the chapel wall', 'Coal yard = the coal yard']),
        list('vcalledin', 'Called in by', 'person or thing that called them in', 'was called in by {}', "wasn't called in by {}", ['Grandmother = Grandmother', 'Big sister = a big sister', 'Lamplighter = the lamplighter', 'Church bell = the church bell',
          'Aunt = an aunt', 'Neighbour = a neighbour', 'Factory whistle = the factory whistle', 'Big brother = a big brother', 'Muffin man = the muffin man', 'Night watchman = the night watchman']),
      ] }));

    S.push(vic({ id: 'vphotograph', title: "The Photographer's Studio",
      intro: n => `${Cap(WORDS[n])} children took turns to sit very still for the photographer.`,
      anchor: placed({ id: 'vsat', name: 'Sat', verb: 'sat', base: 'sit' }),
      lists: [
        list('vposed', 'Posed with', 'thing they posed with', 'posed with {}', "didn't pose with {}", ['Hoop = a hoop', 'Toy boat = a toy boat', 'Book = a book', 'Rocking horse = a rocking horse', 'Doll = a doll', 'Drum = a drum',
          'Kitten = a kitten', 'Parasol = a parasol', 'Cricket bat = a cricket bat', 'Flower basket = a basket of flowers']),
        list('vwore', 'Wore', 'clothes', 'wore {}', "didn't wear {}", ['Sailor suit = a sailor suit', 'Pinafore = a pinafore', 'Bonnet = a bonnet', 'Velvet jacket = a velvet jacket', 'Straw hat = a straw hat', 'Lace collar = a lace collar',
          'Tartan sash = a tartan sash', 'Button boots = button boots', 'Flat cap = a flat cap', 'Shawl = a shawl']),
        list('vbackdrop', 'Backdrop', 'backdrop', 'stood in front of a painted {}', "didn't stand in front of a painted {}", ['Garden', 'Seaside', 'Library', 'Balloon = hot-air balloon', 'Castle', 'Forest', 'Lake', 'Mountain',
          'Staircase = grand staircase', 'Ship = sailing ship'], 'the child in front of the painted {}'),
      ] }));

    S.push(vic({ id: 'vlantern', title: 'The Magic Lantern Show',
      intro: n => `${Cap(WORDS[n])} children squeezed into the church hall for the magic lantern show, each in a different row.`,
      anchor: { id: 'row', name: 'Row', noun: 'row', values: n => Array.from({ length: n }, (_, i) => i + 1), fmt: v => 'Row ' + v,
        who: v => `sat in row ${v}`, neg: v => `didn't sit in row ${v}`, less: 'sat nearer the front than', more: 'sat further back than', by: d => `sat ${WORDS[d]} row${s_(d)} behind` },
      lists: [
        list('vslide', 'Favourite slide', 'favourite slide', 'liked the slide of {} best', "didn't like the slide of {} best", ['Tiger = a tiger', 'Volcano = a volcano', 'Storm = a ship in a storm', 'Moon = the Moon', 'Pyramids = the pyramids',
          'Whale = a whale', 'Dragon = a dragon', 'Iceberg = an iceberg', 'Elephant = an elephant', 'Comet = a comet'], 'the child who liked the slide of {} best'),
        list('vcamewith', 'Came with', 'person they came with', 'came with {}', "didn't come with {}", ['Cousin = a cousin', 'Grandfather = Grandfather', 'Neighbours = the neighbours', 'Big brother = a big brother', 'Aunt = an aunt',
          'Big sister = a big sister', 'Uncle = an uncle', 'Grandmother = Grandmother', 'School friend = a friend from school', 'Twins = the twins next door']),
        list('vate', 'Ate', 'thing they ate', 'ate {}', "didn't eat {}", ['Toffee apple = a toffee apple', 'Chestnuts = roast chestnuts', 'Hot pie = a hot pie', 'Barley sugar = barley sugar', 'Gingerbread = gingerbread',
          'Baked potato = a baked potato', 'Humbugs = humbugs', 'Muffin = a muffin', 'Liquorice = liquorice', 'Peppermints = peppermints']),
      ] }));

    // ---------- Long ago (11-20): Stone Age, Egypt, Greece, Romans, Vikings and Saxons ----------
    const G2 = 'Long ago';

    S.push(story({ id: 'cavepainters', group: G2, title: 'The Cave Painters',
      intro: n => `${Cap(WORDS[n])} Stone Age children painted animals on the wall of their cave.`,
      anchor: count({ id: 'cavecount', name: 'Painted', noun: 'number of animals', start: 2, step: 1, fmt: v => v + ' animals', who: 'painted {} animals', neg: "didn't paint {} animals",
        less: 'painted fewer animals than', more: 'painted more animals than', by: d => `painted ${WORDS[d]} more animal${s_(d)} than` }),
      lists: [
        list('cavebest', 'Best animal', 'best animal', 'was proudest of {}', "wasn't proudest of {}", ['Mammoth = a mammoth', 'Deer = a deer', 'Bison = a bison', 'Horse = a horse', 'Bear = a bear', 'Wild ox = a wild ox', 'Wolf = a wolf',
          'Reindeer = a reindeer', 'Boar = a wild boar', 'Rhino = a woolly rhino'], 'the child proudest of {}'),
        list('cavecolour', 'Colour', 'colour', 'used {} most', "didn't use {} most", ['Red', 'Black', 'Yellow', 'White', 'Brown', 'Orange', 'Grey', 'Purple', 'Cream', 'Rust'], 'the child who used {} most'),
        list('cavebrush', 'Painted with', 'thing they painted with', 'painted with {}', "didn't paint with {}", ['Fingers = their fingers', 'Moss = a pad of moss', 'Chewed stick = a chewed stick', 'Feather = a feather', 'Fur = a tuft of fur',
          'Hollow bone = a hollow bone', 'Leaf = a leaf', 'Reed = a reed', 'Palm = the palm of a hand', 'Twig brush = a twig brush']),
      ] }));

    S.push(story({ id: 'stoneagecamp', group: G2, title: 'The Stone Age Camp',
      intro: n => `${Cap(WORDS[n])} children each had their jobs to do around a Stone Age camp.`,
      anchor: count({ id: 'firewood', name: 'Firewood', noun: 'number of bundles', start: 2, step: 1, fmt: v => v + ' bundles', who: 'carried {} bundles of firewood', neg: "didn't carry {} bundles of firewood",
        less: 'carried fewer bundles of firewood than', more: 'carried more bundles of firewood than', by: d => `carried ${WORDS[d]} more bundle${s_(d)} of firewood than` }),
      lists: [
        list('gathered', 'Gathered', 'food they gathered', 'gathered {}', "didn't gather {}", ['Hazelnuts = hazelnuts', 'Blackberries = blackberries', 'Mushrooms = mushrooms', 'Crab apples = crab apples', 'Acorns = acorns', 'Sloes = sloes',
          'Wild garlic = wild garlic', 'Elderberries = elderberries', 'Nettles = nettles', 'Rosehips = rosehips']),
        list('campmade', 'Made', 'thing they made', 'made {}', "didn't make {}", ['Bone needle = a bone needle', 'Flint scraper = a flint scraper', 'Shell necklace = a shell necklace', 'Fish hook = a fish hook', 'Clay pot = a clay pot',
          'Reed basket = a reed basket', 'Fishing net = a fishing net', 'Bone whistle = a bone whistle', 'Leather pouch = a leather pouch', 'Antler comb = an antler comb']),
        list('camphelped', 'Helped', 'person they helped', 'helped {}', "didn't help {}", ['Hunters = the hunters', 'Fishers = the fishers', 'Flint knapper = the flint knapper', 'Potter = the potter', 'Weaver = the weaver',
          'Fire keeper = the fire keeper', 'Storyteller = the storyteller', 'Herder = the herder', 'Tanner = the tanner', 'Basket maker = the basket maker']),
      ] }));

    S.push(story({ id: 'scribeschool', group: G2, title: 'The Scribe School',
      intro: n => `${Cap(WORDS[n])} children were learning to write at a scribe school in ancient Egypt.`,
      anchor: count({ id: 'signs', name: 'Signs', noun: 'number of signs', start: 10, step: 5, who: 'knew {} signs', neg: "didn't know {} signs",
        less: 'knew fewer signs than', more: 'knew more signs than', by: d => `knew ${d} more signs than` }),
      lists: [
        list('favsign', 'Favourite sign', 'favourite sign', 'liked the {} sign best', "didn't like the {} sign best", ['Owl', 'Snake', 'Eye', 'Reed', 'Lion', 'Hand', 'Water', 'Basket', 'Foot', 'Sun'], 'the child who liked the {} sign best'),
        list('practisedon', 'Practised on', 'thing they practised on', 'practised on {}', "didn't practise on {}", ['Papyrus = a scrap of papyrus', 'Broken pot = a piece of broken pot', 'Wooden board = a wooden board', 'Stone flake = a flake of stone',
          'Clay tablet = a clay tablet', 'Wet sand = a tray of wet sand', 'Palm leaf = a palm leaf', 'Linen = a strip of linen', 'Mud brick = a mud brick', 'Slate = a piece of slate']),
        list('scribesat', 'Sat by', 'place they sat', 'sat by {}', "didn't sit by {}", ['Door = the door', 'Water jar = the water jar', 'Teacher = the teacher', 'Palm tree = the palm tree', 'Window = the window', 'Ink pots = the ink pots',
          'Scroll shelf = the scroll shelf', 'Courtyard = the courtyard', 'Temple cat = the temple cat', 'Pillar = the pillar']),
      ] }));

    S.push(story({ id: 'onthenile', group: G2, title: 'On the Nile',
      intro: n => `${Cap(WORDS[n])} children went fishing on the River Nile in ancient Egypt.`,
      anchor: count({ id: 'nilefish', name: 'Caught', noun: 'number of fish', start: 2, step: 1, fmt: v => v + ' fish', who: 'caught {} fish', neg: "didn't catch {} fish",
        less: 'caught fewer fish than', more: 'caught more fish than', by: d => `caught ${WORDS[d]} more fish than` }),
      lists: [
        list('nilesaw', 'Saw', 'animal they saw', 'saw {}', "didn't see {}", ['Hippo = a hippo', 'Crocodile = a crocodile', 'Ibis = an ibis', 'Heron = a heron', 'Pelican = a pelican', 'Kingfisher = a kingfisher', 'Water snake = a water snake',
          'Turtle = a turtle', 'Egret = an egret', 'Frog = a frog']),
        list('fishedwith', 'Fished with', 'way of fishing', 'fished with {}', "didn't fish with {}", ['Net = a net', 'Line = a hook and line', 'Basket trap = a basket trap', 'Spear = a spear', 'Reed trap = a reed trap', 'Bare hands = bare hands',
          'Clay pot = a clay pot', 'Scoop = a wooden scoop', 'Bow = a bow and arrow', 'Stone weir = a stone weir']),
        list('nileboat', 'Went out in', 'boat', 'went out in {}', "didn't go out in {}", ['Reed boat = a reed boat', 'Raft = a raft', 'Rowing boat = a rowing boat', 'Ferry = the ferry', 'Fishing boat = a fishing boat', 'Barge = a grain barge',
          'Dugout = a dugout canoe', 'Sailing boat = a sailing boat', 'Skiff = a papyrus skiff', 'Punt = a punt']),
      ] }));

    S.push(story({ id: 'greekgames', group: G2, title: 'The Greek Games', entity: 'runner', entities: 'runners', personName: 'Runner',
      intro: n => `${Cap(WORDS[n])} young runners raced at the games in ancient Greece.`,
      anchor: placed({ id: 'raceplace', name: 'Finished', verb: 'finished', base: 'finish' }),
      lists: [
        list('camefrom', 'Came from', 'home city', 'came from {}', "didn't come from {}", ['Athens = Athens', 'Sparta = Sparta', 'Corinth = Corinth', 'Thebes = Thebes', 'Argos = Argos', 'Delphi = Delphi', 'Olympia = Olympia', 'Rhodes = Rhodes',
          'Crete = Crete', 'Marathon = Marathon']),
        list('alsoentered', 'Also entered', 'other event', 'also entered {}', "didn't enter {}", ['Discus = the discus', 'Javelin = the javelin', 'Long jump = the long jump', 'Wrestling = the wrestling', 'Chariot race = the chariot race',
          'Boxing = the boxing', 'Torch relay = the torch relay', 'Horse race = the horse race', 'Hoop race = the hoop race', 'Ball game = the ball game']),
        list('cheeredby', 'Cheered on by', 'person who cheered them on', 'was cheered on by {}', "wasn't cheered on by {}", ['Uncle = an uncle', 'Trainer = a trainer', 'Little sister = a little sister', 'Whole street = the whole street',
          'Grandfather = Grandfather', 'Cousins = some cousins', 'Neighbours = the neighbours', 'Big brother = a big brother', 'Teacher = a teacher', 'Potter = the village potter']),
      ] }));

    S.push(story({ id: 'greekpottery', group: G2, title: 'The Pottery Workshop',
      intro: n => `${Cap(WORDS[n])} children helped to paint the pots in a workshop in ancient Greece.`,
      anchor: count({ id: 'pots', name: 'Pots', noun: 'number of pots', start: 2, step: 1, fmt: v => v + ' pots', who: 'painted {} pots', neg: "didn't paint {} pots",
        less: 'painted fewer pots than', more: 'painted more pots than', by: d => `painted ${WORDS[d]} more pot${s_(d)} than` }),
      lists: [
        list('potpicture', 'Liked painting', 'favourite thing to paint', 'liked painting {} best', "didn't like painting {} best", ['Heroes = heroes', 'Owls = owls', 'Ships = ships', 'Chariots = chariots', 'Dolphins = dolphins', 'Horses = horses',
          'Waves = waves', 'Runners = runners', 'Olive trees = olive trees', 'Lions = lions'], 'the child who liked painting {} best'),
        list('potkind', 'Worked on', 'kind of pot', 'worked mostly on {}', "didn't work mostly on {}", ['Jugs = jugs', 'Cups = cups', 'Bowls = bowls', 'Storage jars = storage jars', 'Plates = plates', 'Oil flasks = oil flasks', 'Lamps = lamps',
          'Vases = vases', 'Lids = lids', 'Water jars = water jars']),
        list('potsold', 'Sold one to', 'customer', 'sold a pot to {}', "didn't sell a pot to {}", ['Sailor = a sailor', 'Farmer = a farmer', 'Soldier = a soldier', 'Baker = a baker', 'Fisherman = a fisherman', 'Poet = a poet', 'Merchant = a merchant',
          'Shepherd = a shepherd', 'Athlete = an athlete', 'Priestess = a priestess']),
      ] }));

    S.push(story({ id: 'romanmarket', group: G2, title: 'The Roman Market',
      intro: n => `${Cap(WORDS[n])} children were sent to the Roman market with a few coins each.`,
      anchor: count({ id: 'coins', name: 'Spent', noun: 'number of coins', start: 2, step: 1, fmt: v => v + ' coins', who: 'spent {} coins', neg: "didn't spend {} coins",
        less: 'spent fewer coins than', more: 'spent more coins than', by: d => `spent ${WORDS[d]} more coin${s_(d)} than` }),
      lists: [
        list('rbought', 'Bought', 'thing they bought', 'bought {}', "didn't buy {}", ['Olives = olives', 'Honey = a pot of honey', 'Bread = a loaf of bread', 'Figs = figs', "Cheese = goat's cheese", 'Grapes = grapes', 'Dates = dates',
          'Fish sauce = a jar of fish sauce', 'Walnuts = walnuts', 'Eggs = eggs']),
        list('rcarried', 'Carried in', 'thing they carried it in', 'carried it home in {}', "didn't carry it home in {}", ['Basket = a basket', 'Clay pot = a clay pot', 'Cloth = a cloth', 'Sack = a sack', 'Wooden bowl = a wooden bowl',
          'Net bag = a net bag', 'Cloak = a fold of cloak', 'Jar = a jar', 'Wooden box = a wooden box', 'Leather bag = a leather bag']),
        list('rfor', 'Shopping for', 'person or occasion', 'was shopping for {}', "wasn't shopping for {}", ['Feast = a feast', 'Grandmother = Grandmother', 'Soldiers = the soldiers', 'Neighbour = a neighbour', 'Teacher = the teacher', 'Birthday = a birthday',
          'Uncle = an uncle', 'Festival = the festival', "Ship's crew = a ship's crew", 'Wedding = a wedding']),
      ] }));

    S.push(story({ id: 'mosaicmakers', group: G2, title: 'The Mosaic Makers',
      intro: n => `${Cap(WORDS[n])} children helped the mosaic makers at a Roman villa, each on a different floor.`,
      anchor: count({ id: 'tiles', name: 'Tiles', noun: 'number of tiles', start: 20, step: 10, who: 'laid {} tiles', neg: "didn't lay {} tiles",
        less: 'laid fewer tiles than', more: 'laid more tiles than', by: d => `laid ${d} more tiles than` }),
      lists: [
        list('mosaicpic', 'Picture', 'picture', 'worked on {}', "didn't work on {}", ['Dolphin = the dolphin', 'Peacock = the peacock', 'Lion = the lion', 'Grapes = the bunch of grapes', 'Fish = the fish', 'Sea god = the sea god',
          'Songbird = the songbird', 'Hare = the hare', 'Wine jug = the wine jug', 'Border = the border pattern']),
        list('mosaiccolour', 'Main colour', 'main colour', 'laid mostly {} tiles', "didn't lay mostly {} tiles", ['Blue', 'Red', 'Cream', 'Green', 'Black', 'White', 'Yellow', 'Brown', 'Grey', 'Orange'], 'the child with mostly {} tiles'),
        list('mosaicroom', 'Room', 'room', 'worked in {}', "didn't work in {}", ['Dining room = the dining room', 'Bath house = the bath house', 'Hall = the hall', 'Courtyard = the courtyard', 'Bedroom = the bedroom', 'Kitchen = the kitchen',
          'Library = the library', 'Entrance = the entrance', 'Garden room = the garden room', 'Study = the study']),
      ] }));

    S.push(story({ id: 'longship', group: G2, title: 'The Longship Crew', entity: 'rower', entities: 'rowers', personName: 'Rower',
      intro: n => `${Cap(WORDS[n])} young Vikings each took an oar on the longship, one bench behind another.`,
      anchor: { id: 'bench', name: 'Bench', noun: 'bench', values: n => Array.from({ length: n }, (_, i) => i + 1), fmt: v => 'Bench ' + v,
        who: v => `rowed on bench ${v}`, neg: v => `didn't row on bench ${v}`, less: 'rowed nearer the front than', more: 'rowed further back than', by: d => `rowed ${WORDS[d]} bench${d > 1 ? 'es' : ''} behind` },
      lists: [
        list('shield', 'Shield', 'shield', 'carried the {} shield', "didn't carry the {} shield", ['Red', 'Yellow', 'Black', 'Blue', 'Green', 'White', 'Striped', 'Orange', 'Grey', 'Brown'], 'the rower with the {} shield'),
        list('shipjob', 'Other job', 'other job', 'also helped by {}', "didn't help by {}", ['Bailing = bailing', 'Lookout = keeping lookout', 'Sail = mending the sail', 'Hens = minding the hens', 'Steering = helping to steer',
          'Anchor = minding the anchor', 'Ropes = coiling the ropes', 'Cooking = stirring the pot', 'Drum = beating the drum', 'Water = sharing out the water']),
        list('packed', 'Packed', 'thing they packed', 'packed {}', "didn't pack {}", ['Dried fish = dried fish', 'Comb = a comb', 'Wool cloak = a wool cloak', 'Carved game = a carved game', 'Fur hat = a fur hat', 'Honey cakes = honey cakes',
          'Spare boots = spare boots', 'Bone flute = a bone flute', 'Blanket = a blanket', 'Lucky stone = a lucky stone']),
      ] }));

    S.push(story({ id: 'saxonvillage', group: G2, title: 'The Saxon Village',
      intro: n => `${Cap(WORDS[n])} children helped with the baking and the chores in a Saxon village.`,
      anchor: count({ id: 'loaves', name: 'Loaves', noun: 'number of loaves', start: 2, step: 1, fmt: v => v + ' loaves', who: 'baked {} loaves', neg: "didn't bake {} loaves",
        less: 'baked fewer loaves than', more: 'baked more loaves than', by: d => `baked ${WORDS[d]} more ${d > 1 ? 'loaves' : 'loaf'} than` }),
      lists: [
        list('saxonjob', 'Helped with', 'other job', 'also helped with {}', "didn't help with {}", ['Weaving = the weaving', 'Grinding = the grinding', 'Thatching = the thatching', 'Firewood = the firewood', 'Fishing = the fishing',
          'Bee hives = the bee hives', 'Ploughing = the ploughing', 'Dyeing = the dyeing', 'Harvest = the harvest', 'Fences = the fences']),
        list('livedby', 'Lived by', 'place they lived', 'lived by {}', "didn't live by {}", ['Great hall = the great hall', 'Forge = the forge', 'Stream = the stream', 'Gate = the gate', 'Well = the well', 'Barn = the barn', 'Old oak = the old oak',
          'Ford = the ford', 'Orchard = the orchard', 'Pond = the pond']),
        list('lookedafter', 'Looked after', 'animal they looked after', 'looked after {}', "didn't look after {}", ['Goose = a goose', 'Pig = a pig', 'Lamb = a lamb', 'Calf = a calf', 'Goat = a goat', 'Hen = a hen', 'Puppy = a puppy', 'Pony = a pony',
          'Duck = a duck', 'Ox = an ox']),
      ] }));

    // ---------- Science investigations (21-30) ----------
    // Lists are chosen so nothing a child knows would let them guess the order (the passenger and the string, not the size of the parachute).
    const G3 = 'Science investigations';
    // The Planet Models: the planets are the ordering, in their real order out from the Sun (real things stay real, as with the judo belts in pack 2)
    const PLANETS = ['Mercury', 'Venus', 'Earth', 'Mars', 'Jupiter', 'Saturn'];

    S.push(story({ id: 'magnettest', group: G3, title: 'The Magnet Test',
      intro: n => `${Cap(WORDS[n])} children tested how many paper clips their magnet could pick up in one go.`,
      anchor: count({ id: 'clips', name: 'Paper clips', noun: 'number of paper clips', start: 4, step: 2, fmt: v => v + ' clips', who: 'lifted {} paper clips', neg: "didn't lift {} paper clips",
        less: 'lifted fewer paper clips than', more: 'lifted more paper clips than', by: d => `lifted ${d} more paper clips than` }),
      lists: [
        list('magnet', 'Magnet', 'magnet', 'used the {} magnet', "didn't use the {} magnet", ['Horseshoe', 'Bar', 'Ring', 'Wand', 'Button', 'Fridge', 'Disc', 'Ball', 'Block', 'Giant'], 'the child with the {} magnet'),
        list('triedon', 'Also tried', 'other thing they tried', 'also tried it on {}', "didn't try it on {}", ['Spoon = a spoon', 'Coin = a coin', 'Key = a key', 'Drinks can = a drinks can', 'Scissors = the scissors', 'Zip = a zip',
          'Door handle = the door handle', 'Radiator = the radiator', 'Ruler = a ruler', 'Belt buckle = a belt buckle']),
        list('workedat', 'Worked', 'place they worked', 'worked {}', "didn't work {}", ['Window = by the window', 'Sink = by the sink', 'Carpet = on the carpet', 'Book corner = in the book corner', 'Round table = at the round table',
          'Door = by the door', 'Cushions = on the floor cushions', 'Back table = at the back table', 'Coat pegs = by the coat pegs', 'Front desk = at the front desk']),
      ] }));

    S.push(story({ id: 'shadowsticks', group: G3, title: 'Playground Shadows',
      intro: n => `${Cap(WORDS[n])} children measured their own shadows in the playground at different times of day.`,
      anchor: count({ id: 'shadow', name: 'Shadow', noun: 'length of shadow', start: 40, step: 10, fmt: v => v + ' cm', who: 'measured their shadow at {} cm', neg: "didn't measure their shadow at {} cm",
        less: 'measured a shorter shadow than', more: 'measured a longer shadow than', by: d => `measured a shadow ${d} cm longer than` }),
      lists: [
        list('markedwith', 'Marked with', 'thing they marked it with', 'marked it with {}', "didn't mark it with {}", ['Chalk = chalk', 'Pebbles = pebbles', 'String = string', 'Skipping rope = a skipping rope', 'Cones = cones',
          'Beanbags = beanbags', 'Sticks = sticks', 'Tape = sticky tape', 'Lolly sticks = lolly sticks', 'Leaves = leaves']),
        list('shadowstood', 'Stood', 'place they stood', 'stood {}', "didn't stand {}", ['Netball court = on the netball court', 'Gate = by the gate', 'Hopscotch = on the hopscotch', 'Bike shed = by the bike shed', 'Path = on the path',
          'Climbing frame = by the climbing frame', 'Field = on the field', 'Pond = by the pond', 'Bench = by the bench', 'Steps = on the steps']),
        list('shadowwore', 'Wore', 'thing they wore', 'wore {}', "didn't wear {}", ['Sun hat = a sun hat', 'Cap = a cap', 'Bobble hat = a bobble hat', 'Hood = a hood', 'Hair band = a hair band', 'Sunglasses = sunglasses', 'Scarf = a scarf',
          'Big bow = a big bow', 'Helmet = a cycle helmet', 'Visor = a visor']),
      ] }));

    S.push(story({ id: 'circuitmakers', group: G3, title: 'The Circuit Makers',
      intro: n => `${Cap(WORDS[n])} children each built something with batteries, wires and bulbs.`,
      anchor: count({ id: 'bulbs', name: 'Bulbs lit', noun: 'number of bulbs', start: 2, step: 1, fmt: v => v + ' bulbs', who: 'lit {} bulbs', neg: "didn't light {} bulbs",
        less: 'lit fewer bulbs than', more: 'lit more bulbs than', by: d => `lit ${WORDS[d]} more bulb${s_(d)} than` }),
      lists: [
        list('circuitmade', 'Made', 'thing they made', 'made {}', "didn't make {}", ['Buzzer game = a buzzer game', 'Lighthouse = a model lighthouse', 'Robot = a robot with light-up eyes', 'Quiz board = a quiz board', 'Torch = a torch',
          'Traffic lights = a set of traffic lights', 'Doorbell = a doorbell', 'Night light = a night light', 'Burglar alarm = a burglar alarm', 'Fan = a little fan']),
        list('switch', 'Switch', 'switch', 'made a switch from {}', "didn't make a switch from {}", ['Paper clip = a paper clip', 'Foil = some foil', 'Split pin = a split pin', 'Clothes peg = a clothes peg', 'Drawing pin = a drawing pin',
          'Coin = a coin', 'Key = a key', 'Bottle top = a bottle top', 'Hair grip = a hair grip', 'Zip = a zip']),
        list('circuitfix', 'Had to fix', 'thing they had to fix', 'had to fix {}', "didn't have to fix {}", ['Loose wire = a loose wire', 'Flat battery = a flat battery', 'Loose bulb = a loose bulb', 'Missing clip = a missing clip',
          'Backwards battery = a battery in backwards', 'Bent pin = a bent pin', 'Broken bulb = a broken bulb', 'Tangle = a tangle of wires', 'Gap = a gap in the circuit', 'Stuck switch = a stuck switch']),
      ] }));

    S.push(story({ id: 'parachutedrop', group: G3, title: 'The Parachute Drop',
      intro: n => `${Cap(WORDS[n])} children made parachutes and timed how long each one took to float down.`,
      anchor: count({ id: 'dropsecs', name: 'Drop', noun: 'time', start: 2, step: 1, fmt: v => v + ' secs', who: 'timed their drop at {} seconds', neg: "didn't time their drop at {} seconds",
        less: 'had a shorter drop than', more: 'had a longer drop than', by: d => `had a drop ${WORDS[d]} second${s_(d)} longer than` }),
      lists: [
        list('passenger', 'Passenger', 'passenger', 'sent down {}', "didn't send down {}", ['Toy soldier = a toy soldier', 'Plastic bear = a plastic bear', 'Clothes peg = a clothes peg', 'Cork = a cork', 'Conker = a conker',
          'Toy astronaut = a toy astronaut', 'Dinosaur = a plastic dinosaur', 'Finger puppet = a finger puppet', 'Pom-pom = a pom-pom', 'Acorn = an acorn']),
        list('chutestring', 'Parachutist', 'name', 'named it {}', 'didn\'t name it {}', ['Captain Plop = Captain Plop', 'Floaty = Floaty', 'Major Drop = Major Drop', 'Sky Potato = Sky Potato', 'Sir Drift = Sir Drift',
          'Dizzy = Dizzy', 'Lady Flutter = Lady Flutter', 'Wobbles = Wobbles', 'Professor Splat = Professor Splat', 'Breezy = Breezy']),
        list('landed', 'Landed', 'landing place', 'landed it {}', "didn't land it {}", ['Mat = on the mat', 'Hoop = in the hoop', 'Chair = on a chair', 'Bucket = in the bucket', 'Bench = on the bench', 'Sandpit = in the sandpit',
          'Piano = on the piano', 'Book box = in the book box', 'Windowsill = on the windowsill', 'Bin = in the bin']),
      ] }));

    S.push(story({ id: 'growingbeans', group: G3, title: 'Growing Beans',
      intro: n => `${Cap(WORDS[n])} children each grew a bean plant on the classroom windowsill.`,
      anchor: count({ id: 'beancm', name: 'Height', noun: 'height', start: 10, step: 2, fmt: v => v + ' cm', who: 'grew their bean to {} cm', neg: "didn't grow their bean to {} cm",
        less: 'grew a shorter bean than', more: 'grew a taller bean than', by: d => `grew a bean ${d} cm taller than` }),
      lists: [
        list('grewin', 'Planted in', 'pot', 'planted it in {}', "didn't plant it in {}", ['Jam jar = a jam jar', 'Yoghurt pot = a yoghurt pot', 'Welly = an old welly', 'Mug = a mug', 'Plastic cup = a plastic cup', 'Tin can = a tin can',
          'Flowerpot = a flowerpot', 'Milk carton = a milk carton', 'Teacup = a teacup', 'Paper cup = a paper cup']),
        list('measuredwith', 'Measured with', 'thing they measured with', 'measured it with {}', "didn't measure it with {}", ['Ruler = a ruler', 'String = a piece of string', 'Cubes = cubes', 'Hand spans = hand spans', 'Tape measure = a tape measure',
          'Paper strip = a paper strip', 'Lolly sticks = lolly sticks', 'Pencils = pencils', 'Straws = straws', 'Metre stick = a metre stick']),
        list('beanlabel', 'Label', 'label', 'gave it a {} label', "didn't give it a {} label", ['Stripy', 'Spotty', 'Star-shaped', 'Gold', 'Heart-shaped', 'Rainbow', 'Glittery', 'Zigzag', 'Leaf-shaped', 'Silver'], 'the child with the {} label'),
      ] }));

    S.push(story({ id: 'stringphones', group: G3, title: 'String Telephones',
      intro: n => `${Cap(WORDS[n])} children made string telephones and tested how far a whisper would carry.`,
      anchor: count({ id: 'phonemetres', name: 'Distance', noun: 'distance', start: 4, step: 2, fmt: v => v + ' m', who: 'tested their telephone at {} metres', neg: "didn't test their telephone at {} metres",
        less: 'sent a whisper less far than', more: 'sent a whisper further than', by: d => `sent a whisper ${d} metres further than` }),
      lists: [
        list('phonecups', 'Used', 'thing they used', 'used {}', "didn't use {}", ['Paper cups = paper cups', 'Tin cans = tin cans', 'Yoghurt pots = yoghurt pots', 'Flowerpots = flowerpots', 'Plastic cups = plastic cups',
          'Cardboard tubes = cardboard tubes', 'Margarine tubs = margarine tubs', 'Egg cups = egg cups', 'Milk cartons = milk cartons', 'Biscuit tins = biscuit tins']),
        list('whispered', 'Whispered', 'thing they whispered', 'whispered {}', "didn't whisper {}", ['Joke = a joke', 'Riddle = a riddle', 'Tongue twister = a tongue twister', 'Password = a secret password', 'Times table = a times table',
          'Rhyme = a rhyme', 'Animal noise = an animal noise', 'Weather forecast = the weather forecast', 'Spelling = a spelling', 'Football score = a football score']),
        list('phonestring', 'Joined with', 'string', 'joined them with {}', "didn't join them with {}", ['Wool = wool', 'Garden twine = garden twine', 'Shoelace = a long shoelace', 'Fishing line = fishing line', 'Ribbon = ribbon',
          'Parcel string = parcel string', 'Cotton thread = cotton thread', 'Kite string = kite string', 'Washing line = washing line', 'Elastic = elastic']),
      ] }));

    S.push(story({ id: 'planetmodels', group: G3, title: 'The Planet Models',
      intro: n => `${Cap(WORDS[n])} children each made a model of a different planet. Going out from the Sun, their planets are ${PLANETS.slice(0, n - 1).join(', ')} and ${PLANETS[n - 1]}.`,
      anchor: { id: 'planet', name: 'Planet', noun: 'planet', values: n => Array.from({ length: n }, (_, i) => i + 1), fmt: v => PLANETS[v - 1],
        who: v => `made ${PLANETS[v - 1]}`, neg: v => `didn't make ${PLANETS[v - 1]}`, less: 'made a planet nearer the Sun than', more: 'made a planet further from the Sun than',
        by: d => `made a planet ${WORDS[d]} place${s_(d)} further from the Sun than` },
      lists: [
        list('planetfrom', 'Made from', 'thing it was made from', 'built it from {}', "didn't build it from {}", ['Papier-mâché = papier-mâché', 'Balloon = a balloon', 'Clay = clay', 'Ping-pong ball = a ping-pong ball', 'Polystyrene = a polystyrene ball',
          'Foil = scrunched foil', 'Ball of wool = a ball of wool', 'Tennis ball = a tennis ball', 'Salt dough = salt dough', 'Bouncy ball = a bouncy ball']),
        list('planetcolour', 'Coloured with', 'thing they coloured it with', 'coloured it with {}', "didn't colour it with {}", ['Poster paint = poster paint', 'Felt tips = felt tips', 'Chalk = chalk', 'Glitter glue = glitter glue', 'Watercolours = watercolours',
          'Crayons = crayons', 'Tissue paper = tissue paper', 'Pastels = pastels', 'Nail varnish = nail varnish', 'Marbling ink = marbling ink']),
        list('planethung', 'Hung with', 'thing they hung it with', 'hung it with {}', "didn't hang it with {}", ['Ribbon = ribbon', 'String = string', 'Fishing line = fishing line', 'Coat hanger = a coat hanger', 'Paper-clip chain = a paper-clip chain',
          'Thread = cotton thread', 'Elastic = elastic', 'Tinsel = tinsel', 'Pipe cleaner = a pipe cleaner', 'Shoelace = a shoelace']),
      ] }));

    S.push(story({ id: 'foilboats', group: G3, title: 'The Foil Boats',
      intro: n => `${Cap(WORDS[n])} children each made a boat from kitchen foil and loaded it with marbles until it sank.`,
      anchor: count({ id: 'marbles', name: 'Marbles', noun: 'number of marbles', start: 6, step: 2, who: 'loaded {} marbles', neg: "didn't load {} marbles",
        less: 'loaded fewer marbles than', more: 'loaded more marbles than', by: d => `loaded ${d} more marbles than` }),
      lists: [
        list('boatshape', 'Shape', 'shape', 'made {}', "didn't make {}", ['Canoe = a canoe', 'Raft = a raft', 'Bowl = a bowl shape', 'Barge = a barge', 'Tub = a tub', 'Dish = a flat dish', 'Box = a box shape', 'Catamaran = a catamaran',
          'Kayak = a kayak', 'Gondola = a gondola']),
        list('boatname', 'Named after', 'thing it was named after', 'named it after {}', "didn't name it after {}", ['Fish = a fish', 'Pirate = a pirate', 'River = a river', 'Bird = a bird', 'Planet = a planet', 'Teacher = a teacher',
          'Biscuit = a biscuit', 'Pet = a pet', 'Grandparent = a grandparent', 'Football team = a football team']),
        list('testedin', 'Tested in', 'place they tested it', 'tested it in {}', "didn't test it in {}", ['Sink = the sink', 'Washing-up bowl = a washing-up bowl', 'Water tray = the water tray', 'Paddling pool = the paddling pool', 'Bucket = a bucket',
          'Fish tank = an empty fish tank', 'Baby bath = a baby bath', 'Storage box = a storage box', 'Mop bucket = a mop bucket', 'Trough = the water trough']),
      ] }));

    S.push(story({ id: 'colourspinners', group: G3, title: 'Colour Spinners',
      intro: n => `${Cap(WORDS[n])} children made colour spinners and timed how long each one kept spinning.`,
      anchor: count({ id: 'spinsecs', name: 'Spun for', noun: 'time', start: 4, step: 2, fmt: v => v + ' secs', who: 'kept their spinner going for {} seconds', neg: "didn't keep their spinner going for {} seconds",
        less: 'kept their spinner going for less time than', more: 'kept their spinner going longer than', by: d => `kept their spinner going ${d} seconds longer than` }),
      lists: [
        list('spincolours', 'Coloured it', 'colours', 'coloured it {}', "didn't colour it {}", ['Red and yellow = red and yellow', 'Blue and green = blue and green', 'Rainbow = rainbow', 'Black and white = black and white',
          'Pink and purple = pink and purple', 'Orange and blue = orange and blue', 'Red and green = red and green', 'Yellow and blue = yellow and blue', 'Spotty = spotty', 'Stripy = stripy']),
        list('spunon', 'Spun it on', 'thing they spun it on', 'spun it on {}', "didn't spin it on {}", ['Pencil = a pencil', 'Cocktail stick = a cocktail stick', 'Matchstick = a matchstick', 'Straw = a straw', 'Crayon = a crayon',
          'Lolly stick = a lolly stick', 'Pen lid = a pen lid', 'Golf tee = a golf tee', 'Chopstick = a chopstick', 'Knitting needle = a knitting needle']),
        list('cutfrom', 'Cut it from', 'thing they cut it from', 'cut it from {}', "didn't cut it from {}", ['Cereal box = a cereal box', 'Paper plate = a paper plate', 'Postcard = a postcard', 'Old folder = an old folder', 'Pizza box = a pizza box',
          'Birthday card = a birthday card', 'Egg box lid = an egg box lid', 'Shoebox lid = a shoebox lid', 'Calendar = an old calendar', 'Tissue box = a tissue box']),
      ] }));

    S.push(story({ id: 'pulsetest', group: G3, title: 'The Pulse Test',
      intro: n => `${Cap(WORDS[n])} children exercised for a minute, then counted their heartbeats.`,
      anchor: count({ id: 'pulse', name: 'Heartbeats', noun: 'number of heartbeats', start: 80, step: 10, who: 'counted {} heartbeats', neg: "didn't count {} heartbeats",
        less: 'counted fewer heartbeats than', more: 'counted more heartbeats than', by: d => `counted ${d} more heartbeats than` }),
      lists: [
        list('exercise', 'Exercise', 'exercise', 'did {} first', "didn't do {} first", ['Star jumps = star jumps', 'Skipping = skipping', 'Hopping = hopping', 'Jogging = jogging', 'Dancing = dancing', 'Hula hooping = hula hooping',
          'Step-ups = step-ups', 'Shuttle runs = shuttle runs', 'Bunny hops = bunny hops', 'Lunges = lunges']),
        list('timedwith', 'Timed with', 'timer', 'timed it with {}', "didn't time it with {}", ['Stopwatch = a stopwatch', 'Sand timer = a sand timer', 'Wall clock = the wall clock', 'Kitchen timer = a kitchen timer', 'Wristwatch = a wristwatch',
          'Tablet = a tablet', 'Whiteboard timer = the whiteboard timer', 'Hall clock = the hall clock', 'Laptop = a laptop', 'Buzzer = a buzzer']),
        list('wroteon', 'Wrote it on', 'thing they wrote it on', 'wrote it on {}', "didn't write it on {}", ['Whiteboard = a whiteboard', 'Clipboard = a clipboard', 'Sticky note = a sticky note', 'Class chart = the class chart', 'Hand = the back of a hand',
          'Notebook page = a notebook page', 'Tally sheet = a tally sheet', 'Graph paper = graph paper', 'Scrap paper = scrap paper', 'Worksheet = a worksheet']),
      ] }));

    // ---------- Nature and collecting (31-40) ----------
    const G4 = 'Nature and collecting';
    const DAYS = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'];

    S.push(story({ id: 'rockcollection', group: G4, title: 'The Rock Collection',
      intro: n => `${Cap(WORDS[n])} children brought their rock collections in to show the class.`,
      anchor: count({ id: 'rocks', name: 'Rocks', noun: 'number of rocks', start: 10, step: 5, who: 'brought {} rocks', neg: "didn't bring {} rocks",
        less: 'brought fewer rocks than', more: 'brought more rocks than', by: d => `brought ${d} more rocks than` }),
      lists: [
        list('favrock', 'Favourite', 'favourite rock', 'liked their piece of {} best', "didn't like their piece of {} best", ['Quartz', 'Flint', 'Slate', 'Sandstone', 'Granite', 'Chalk', 'Marble', 'Limestone', 'Pumice', 'Basalt'], 'the child who liked their piece of {} best'),
        list('rockfound', 'Found it', 'place they found it', 'found it {}', "didn't find it {}", ['Beach = on a beach', 'Stream = in a stream', 'Hill walk = on a hill walk', 'Garden = in the garden', 'Quarry = by a quarry', 'Farm track = on a farm track',
          'Mountain = on a mountain', 'River = by a river', 'Park = in the park', 'Holiday = on holiday']),
        list('rockkept', 'Kept in', 'thing they kept them in', 'kept their rocks in {}', "didn't keep their rocks in {}", ['Egg box = an egg box', 'Biscuit tin = a biscuit tin', 'Drawer = a drawer', 'Shoebox = a shoebox', 'Toolbox = a toolbox',
          'Lunch box = a lunch box', 'Bucket = a bucket', 'Cake tin = a cake tin', 'Tackle box = a fishing tackle box', 'Rucksack = a rucksack']),
      ] }));

    S.push(story({ id: 'fossilhunt', group: G4, title: 'The Fossil Hunt',
      intro: n => `${Cap(WORDS[n])} children went hunting for fossils on the beach after a storm.`,
      anchor: count({ id: 'fossilcount', name: 'Fossils', noun: 'number of fossils', start: 2, step: 1, fmt: v => v + ' fossils', who: 'found {} fossils', neg: "didn't find {} fossils",
        less: 'found fewer fossils than', more: 'found more fossils than', by: d => `found ${WORDS[d]} more fossil${s_(d)} than` }),
      lists: [
        list('fossilbest', 'Best find', 'best find', 'was proudest of {}', "wasn't proudest of {}", ['Ammonite = an ammonite', "Shark's tooth = a shark's tooth", 'Sea urchin = a fossil sea urchin', 'Fern = a fossil fern', 'Belemnite = a belemnite',
          'Trilobite = a trilobite', 'Sea lily = a sea lily', 'Coral = a piece of fossil coral', 'Fossil shell = a fossil shell', 'Footprint = a dinosaur footprint'], 'the child proudest of {}'),
        list('fossilused', 'Used', 'tool', 'used {}', "didn't use {}", ['Brush = a brush', 'Trowel = a trowel', 'Toothpick = a toothpick', 'Magnifying glass = a magnifying glass', 'Hammer = a small hammer', 'Sieve = a sieve',
          'Old spoon = an old spoon', 'Chisel = a chisel', 'Toothbrush = a toothbrush', 'Bucket = a bucket']),
        list('fossilsearched', 'Searched', 'place they searched', 'searched {}', "didn't search {}", ['Cliff = under the cliff', 'Shingle = in the shingle', 'Rock pools = by the rock pools', 'Tideline = along the tideline', 'Stream = by the stream',
          'Mudflats = on the mudflats', 'Harbour = near the harbour', 'Landslip = by the landslip', 'Boulders = among the boulders', 'Ledges = on the ledges']),
      ] }));

    S.push(story({ id: 'beachcombers', group: G4, title: 'Beachcombers',
      intro: n => `${Cap(WORDS[n])} children walked the tideline to see what the sea had left behind.`,
      anchor: count({ id: 'beachfinds', name: 'Found', noun: 'number of things', start: 4, step: 1, fmt: v => v + ' things', who: 'found {} things', neg: "didn't find {} things",
        less: 'found fewer things than', more: 'found more things than', by: d => `found ${WORDS[d]} more thing${s_(d)} than` }),
      lists: [
        list('beachbest', 'Best find', 'best find', 'was proudest of {}', "wasn't proudest of {}", ['Sea glass = a piece of sea glass', 'Driftwood = a piece of driftwood', "Mermaid's purse = a mermaid's purse", 'Cuttlefish bone = a cuttlefish bone',
          'Crab shell = a crab shell', 'Gull feather = a gull feather', 'Old rope = a knot of old rope', 'Holed pebble = a pebble with a hole', 'Old bottle = an old bottle', 'Fishing float = a fishing float'], 'the child proudest of {}'),
        list('beachcarried', 'Carried in', 'thing they carried it in', 'carried it all in {}', "didn't carry it all in {}", ['Bucket = a bucket', 'Net bag = a net bag', 'Pocket = a pocket', 'Hat = a hat', 'Rucksack = a rucksack',
          'Carrier bag = a carrier bag', 'Welly = a welly', 'Lunch box = a lunch box', 'Towel = a towel', 'Basket = a basket']),
        list('beachwore', 'Wore', 'footwear', 'wore {}', "didn't wear {}", ['Wellies = wellies', 'Jelly shoes = jelly shoes', 'Old trainers = old trainers', 'Flip-flops = flip-flops', 'Sandals = sandals', 'Clogs = clogs',
          'Water shoes = water shoes', 'Walking boots = walking boots', 'Plimsolls = plimsolls', 'Odd socks = odd socks']),
      ] }));

    S.push(story({ id: 'ponddipping', group: G4, title: 'Pond Dipping',
      intro: n => `${Cap(WORDS[n])} children went pond dipping at the nature reserve.`,
      anchor: count({ id: 'pondcount', name: 'Creatures', noun: 'number of creatures', start: 3, step: 1, who: 'found {} creatures', neg: "didn't find {} creatures",
        less: 'found fewer creatures than', more: 'found more creatures than', by: d => `found ${WORDS[d]} more creature${s_(d)} than` }),
      lists: [
        list('pondbest', 'Liked best', 'favourite creature', 'liked {} best', "didn't like {} best", ['Newt = the newt', 'Water boatman = the water boatman', 'Pond snail = the pond snail', 'Tadpole = the tadpole', 'Dragonfly nymph = the dragonfly nymph',
          'Pond skater = the pond skater', 'Diving beetle = the diving beetle', 'Stickleback = the stickleback', 'Leech = the leech', 'Water scorpion = the water scorpion'], 'the child who liked {} best'),
        list('pondused', 'Used', 'thing they used', 'used {}', "didn't use {}", ['Net = a net', 'White tray = a white tray', 'Jam jar = a jam jar', 'Spoon = a spoon', 'Sieve = a sieve', 'Bucket = a bucket', 'Ice-cream tub = an ice-cream tub',
          'Pipette = a pipette', 'Paintbrush = a paintbrush', 'Ladle = a ladle']),
        list('pondstood', 'Stood', 'place they stood', 'stood {}', "didn't stand {}", ['Jetty = on the jetty', 'Bank = on the bank', 'Bridge = on the bridge', 'Stepping stones = on the stepping stones', 'Reeds = by the reeds',
          'Platform = on the dipping platform', 'Willow = by the willow', 'Boardwalk = on the boardwalk', 'Lily pads = by the lily pads', 'Shallow end = at the shallow end']),
      ] }));

    S.push(story({ id: 'birdtable', group: G4, title: 'The Bird Table',
      intro: n => `${Cap(WORDS[n])} children took turns to count the birds on the school bird table.`,
      anchor: count({ id: 'birdcount', name: 'Birds', noun: 'number of birds', start: 6, step: 2, who: 'counted {} birds', neg: "didn't count {} birds",
        less: 'counted fewer birds than', more: 'counted more birds than', by: d => `counted ${d} more birds than` }),
      lists: [
        list('favbird', 'Liked best', 'favourite bird', 'liked {} best', "didn't like {} best", ['Robin = the robin', 'Blue tit = the blue tit', 'Blackbird = the blackbird', 'Wren = the wren', 'Goldfinch = the goldfinch', 'Sparrow = the sparrow',
          'Starling = the starling', 'Chaffinch = the chaffinch', 'Nuthatch = the nuthatch', 'Woodpecker = the woodpecker'], 'the child who liked {} best'),
        list('putout', 'Put out', 'food they put out', 'put out {}', "didn't put out {}", ['Seeds = sunflower seeds', 'Fat ball = a fat ball', 'Apple = half an apple', 'Mealworms = mealworms', 'Peanuts = peanuts', 'Raisins = raisins',
          'Cheese = grated cheese', 'Oats = porridge oats', 'Suet = a suet block', 'Breadcrumbs = breadcrumbs']),
        list('watchedfrom', 'Watched from', 'place they watched from', 'watched from {}', "didn't watch from {}", ['Classroom window = the classroom window', 'Bench = the bench', 'Shed = the shed', 'Bird hide = the bird hide', 'Steps = the steps',
          'Library = the library', 'Doorway = the doorway', 'Climbing frame = the climbing frame', 'Hall window = the hall window', 'Garden gate = the garden gate']),
      ] }));

    S.push(story({ id: 'minibeasthunt', group: G4, title: 'The Minibeast Hunt',
      intro: n => `${Cap(WORDS[n])} children went on a minibeast hunt around the school grounds.`,
      anchor: count({ id: 'minibeasts', name: 'Minibeasts', noun: 'number of minibeasts', start: 4, step: 2, who: 'found {} minibeasts', neg: "didn't find {} minibeasts",
        less: 'found fewer minibeasts than', more: 'found more minibeasts than', by: d => `found ${d} more minibeasts than` }),
      lists: [
        list('beastbest', 'Liked best', 'favourite minibeast', 'liked {} best', "didn't like {} best", ['Woodlouse = the woodlouse', 'Beetle = the beetle', 'Snail = the snail', 'Centipede = the centipede', 'Earwig = the earwig', 'Ladybird = the ladybird',
          'Worm = the worm', 'Spider = the spider', 'Millipede = the millipede', 'Caterpillar = the caterpillar'], 'the child who liked {} best'),
        list('lookedunder', 'Looked under', 'place they looked', 'looked under {}', "didn't look under {}", ['Log = a log', 'Stone = a stone', 'Flowerpot = a flowerpot', 'Leaves = the leaves', 'Bark = some bark', 'Old bucket = an old bucket',
          'Plank = a plank', 'Hedge = the hedge', 'Compost lid = the compost lid', 'Doormat = a doormat']),
        list('beastused', 'Used', 'thing they used', 'used {}', "didn't use {}", ['Magnifying glass = a magnifying glass', 'Bug box = a bug box', 'Paintbrush = a paintbrush', 'Spoon = a spoon', 'Pooter = a pooter', 'Yoghurt pot = a yoghurt pot',
          'Tweezers = tweezers', 'White sheet = a white sheet', 'Torch = a torch', 'Jam jar = a jam jar']),
      ] }));

    S.push(story({ id: 'treesurvey', group: G4, title: 'The Tree Survey',
      intro: n => `${Cap(WORDS[n])} children each chose a tree in the park and measured the distance round its trunk.`,
      anchor: count({ id: 'trunk', name: 'Trunk', noun: 'distance round the trunk', start: 60, step: 20, fmt: v => v + ' cm', who: 'measured their tree at {} cm round', neg: "didn't measure their tree at {} cm round",
        less: 'measured a smaller trunk than', more: 'measured a bigger trunk than', by: d => `measured a trunk ${d} cm bigger than` }),
      lists: [
        list('tree', 'Tree', 'tree', 'chose {}', "didn't choose {}", ['Oak = an oak', 'Ash = an ash', 'Beech = a beech', 'Birch = a birch', 'Sycamore = a sycamore', 'Horse chestnut = a horse chestnut', 'Lime = a lime', 'Willow = a willow',
          'Hawthorn = a hawthorn', 'Cherry = a cherry'], 'the child who chose {}'),
        list('treecollected', 'Brought back', 'thing they brought back', 'brought back {}', "didn't bring back {}", ['Leaf = a leaf', 'Bark rubbing = a bark rubbing', 'Seed = a seed', 'Twig = a twig', 'Photo = a photo', 'Sketch = a sketch',
          'Fallen nut = a fallen nut', 'Catkin = a catkin', 'Leaf print = a leaf print', 'Blossom = some blossom']),
        list('treemeasure', 'Measured with', 'thing they measured with', 'used {}', "didn't use {}", ['Tape measure = a tape measure', 'String = a ball of string', 'Skipping rope = a skipping rope', 'Arm spans = arm spans', 'Ribbon = a ribbon',
          'Wool = a length of wool', 'Scarf = a scarf', 'Paper chain = a paper chain', 'Belt = a belt', 'Washing line = a washing line']),
      ] }));

    S.push(story({ id: 'wildflowers', group: G4, title: 'The Wildflower Meadow',
      intro: n => `${Cap(WORDS[n])} children counted the flowers in a square of meadow, then each pressed one to keep.`,
      anchor: count({ id: 'flowercount', name: 'Flowers', noun: 'number of flowers', start: 10, step: 5, who: 'counted {} flowers', neg: "didn't count {} flowers",
        less: 'counted fewer flowers than', more: 'counted more flowers than', by: d => `counted ${d} more flowers than` }),
      lists: [
        list('pressed', 'Pressed', 'flower they pressed', 'pressed {}', "didn't press {}", ['Poppy = a poppy', 'Daisy = a daisy', 'Buttercup = a buttercup', 'Clover = some clover', 'Cornflower = a cornflower', 'Dandelion = a dandelion',
          'Cowslip = a cowslip', 'Forget-me-not = a forget-me-not', 'Primrose = a primrose', 'Campion = a red campion']),
        list('pressedin', 'Dried it in', 'thing they dried it in', 'dried it in {}', "didn't dry it in {}", ['Dictionary = a dictionary', 'Atlas = an atlas', 'Phone book = an old phone book', 'Flower press = a flower press',
          'Cookery book = a cookery book', 'Encyclopedia = an encyclopedia', 'Catalogue = a catalogue', 'Hymn book = a hymn book', 'Annual = an old annual', 'Bird book = a bird book']),
        list('drewwith', 'Drew it with', 'thing they drew with', 'drew it with {}', "didn't draw it with {}", ['Pencil = a pencil', 'Pastels = pastels', 'Watercolours = watercolours', 'Felt tips = felt tips', 'Crayons = crayons', 'Charcoal = charcoal',
          'Pen and ink = pen and ink', 'Chalk = chalk', 'Biro = a biro', 'Coloured pencils = coloured pencils']),
      ] }));

    S.push(story({ id: 'stargazing', group: G4, title: 'Stargazing',
      intro: n => `${Cap(WORDS[n])} children stayed up late to watch a meteor shower.`,
      anchor: count({ id: 'shootingstars', name: 'Shooting stars', noun: 'number of shooting stars', start: 2, step: 1, who: 'counted {} shooting stars', neg: "didn't count {} shooting stars",
        less: 'counted fewer shooting stars than', more: 'counted more shooting stars than', by: d => `counted ${WORDS[d]} more shooting star${s_(d)} than` }),
      lists: [
        list('starfound', 'Found first', 'thing they found first', 'found {} first', "didn't find {} first", ['Plough = the Plough', 'Orion = Orion', 'North Star = the North Star', 'Moon craters = the craters on the Moon', 'Jupiter = Jupiter',
          'Milky Way = the Milky Way', 'Seven Sisters = the Seven Sisters', 'Mars = Mars', 'Venus = Venus', 'Space station = the space station']),
        list('lookedthrough', 'Looked through', 'thing they looked through', 'looked through {}', "didn't look through {}", ['Binoculars = binoculars', 'Telescope = a telescope', 'Cardboard tube = a cardboard tube', 'Camera = a camera',
          'Skylight = the skylight', 'Tent flap = the tent flap', 'Toy telescope = a toy telescope', 'Opera glasses = opera glasses', 'Car sunroof = the car sunroof', 'Monocular = a monocular']),
        list('wrappedin', 'Wrapped in', 'thing they were wrapped in', 'was wrapped in {}', "wasn't wrapped in {}", ['Blanket = a blanket', 'Sleeping bag = a sleeping bag', 'Big coat = a big coat', 'Picnic rug = a picnic rug', 'Duvet = a duvet',
          'Dressing gown = a dressing gown', 'Poncho = a poncho', 'Long scarf = a long scarf', 'Quilt = a quilt', 'Fleece = a fleece']),
      ] }));

    S.push(story({ id: 'wildlifecamera', group: G4, title: 'The Wildlife Camera',
      intro: n => `${Cap(WORDS[n])} children took turns with the wildlife camera, one night each.`,
      anchor: { id: 'camnight', name: 'Night', noun: 'night', values: n => Array.from({ length: n }, (_, i) => i + 1), fmt: v => DAYS[v - 1].slice(0, 3),
        who: v => `had their turn on ${DAYS[v - 1]} night`, neg: v => `didn't have their turn on ${DAYS[v - 1]} night`, less: 'had the camera earlier in the week than', more: 'had the camera later in the week than',
        by: d => `had the camera ${WORDS[d]} night${s_(d)} after` },
      lists: [
        list('filmed', 'Filmed', 'animal they filmed', 'filmed {}', "didn't film {}", ['Fox = a fox', 'Hedgehog = a hedgehog', 'Badger = a badger', 'Owl = an owl', 'Deer = a deer', 'Rabbit = a rabbit', 'Wood mouse = a wood mouse', 'Bat = a bat',
          'Squirrel = a squirrel', 'Stoat = a stoat']),
        list('camby', 'Set up by', 'place they set up', 'set up by {}', "didn't set up by {}", ['Shed = the shed', 'Compost heap = the compost heap', 'Hedge = the hedge', 'Pond = the pond', 'Log pile = the log pile', 'Bird table = the bird table',
          'Back fence = the back fence', 'Apple tree = the apple tree', 'Gate = the gate', 'Greenhouse = the greenhouse']),
        list('leftout', 'Left out', 'food they left out', 'left out {}', "didn't leave out {}", ['Peanuts = peanuts', 'Cat food = cat food', 'Apple = slices of apple', 'Water = a dish of water', 'Seeds = sunflower seeds', 'Raisins = raisins',
          'Dog biscuits = dog biscuits', 'Carrot = a carrot', 'Mealworms = mealworms', 'Cheese = a bit of cheese']),
      ] }));

    // ---------- Our world (41-50) ----------
    const G5 = 'Our world';

    S.push(story({ id: 'riverwalk', group: G5, title: 'The River Walk',
      intro: n => `${Cap(WORDS[n])} children raced sticks under the bridge on their river walk.`,
      anchor: placed({ id: 'stickrace', name: 'Stick race', verb: 'finished', base: 'finish' }),
      lists: [
        list('riversketch', 'Sketched', 'thing they sketched', 'sketched {}', "didn't sketch {}", ['Waterfall = the waterfall', 'Weir = the weir', 'River bend = the bend in the river', 'Stepping stones = the stepping stones', 'Old mill = the old mill',
          'Stone bridge = the stone bridge', 'Ford = the ford', 'Island = the little island', 'Rapids = the rapids', 'Muddy bank = the muddy bank']),
        list('riverspot', 'Spotted', 'thing they spotted', 'spotted {}', "didn't spot {}", ['Kingfisher = a kingfisher', 'Heron = a heron', 'Dipper = a dipper', 'Trout = a trout', 'Otter = an otter', 'Dragonfly = a dragonfly',
          'Water vole = a water vole', 'Swan = a swan', 'Minnows = a shoal of minnows', 'Frog = a frog']),
        list('rivermeasure', 'Measured', 'thing they measured', 'measured {}', "didn't measure {}", ['Depth = the depth', 'Width = the width', 'Speed = the speed of the water', 'Temperature = the temperature', 'Bank height = the height of the bank',
          'Pebble size = the size of the pebbles', 'Clearness = how clear the water was', 'Rainfall = the rainfall', 'Footbridge = the length of the footbridge', 'Slope = the slope of the bank']),
      ] }));

    S.push(story({ id: 'weatherstation', group: G5, title: 'The Weather Station',
      intro: n => `${Cap(WORDS[n])} children took turns to read the school weather station, one day each.`,
      anchor: { id: 'weatherday', name: 'Day', noun: 'day', values: n => Array.from({ length: n }, (_, i) => i + 1), fmt: v => DAYS[v - 1].slice(0, 3),
        who: v => `took their turn on ${DAYS[v - 1]}`, neg: v => `didn't take their turn on ${DAYS[v - 1]}`, less: 'took the readings earlier in the week than', more: 'took the readings later in the week than',
        by: d => `took the readings ${WORDS[d]} day${s_(d)} after` },
      lists: [
        list('weather', 'Weather', 'weather', 'had a {} day', "didn't have a {} day", ['Foggy', 'Drizzly', 'Breezy', 'Frosty', 'Sunny', 'Showery', 'Cloudy', 'Windy', 'Misty', 'Snowy'], 'the child who had the {} day'),
        list('checkedfirst', 'Checked first', 'thing they checked first', 'checked {} first', "didn't check {} first", ['Rain gauge = the rain gauge', 'Thermometer = the thermometer', 'Wind sock = the wind sock', 'Clouds = the clouds',
          'Barometer = the barometer', 'Weather vane = the weather vane', 'Sun recorder = the sunshine recorder', 'Puddles = the puddles', 'Frost = the grass for frost', 'Wind cups = the wind cups']),
        list('recorded', 'Recorded it', 'way of recording', 'recorded it {}', "didn't record it {}", ['Chart = on a chart', 'Tally = in a tally', 'Drawing = as a drawing', 'Class blog = on the class blog', 'Notebook = in a notebook', 'Graph = on a graph',
          'Table = in a table', 'Whiteboard = on the whiteboard', 'Symbols = with symbols', 'Diary = in a diary']),
      ] }));

    S.push(story({ id: 'volcanomodels', group: G5, title: 'The Volcano Models',
      intro: n => `${Cap(WORDS[n])} children each built a model volcano and set it off in the playground.`,
      anchor: count({ id: 'eruption', name: 'Eruption', noun: 'height of eruption', start: 10, step: 5, fmt: v => v + ' cm', who: 'measured their eruption at {} cm', neg: "didn't measure their eruption at {} cm",
        less: 'had a smaller eruption than', more: 'had a bigger eruption than', by: d => `had an eruption ${d} cm higher than` }),
      lists: [
        list('volcanoname', 'Named after', 'volcano it was named after', 'named it after {}', "didn't name it after {}", ['Etna = Etna', 'Vesuvius = Vesuvius', 'Fuji = Fuji', 'Hekla = Hekla', 'Krakatoa = Krakatoa', 'Stromboli = Stromboli',
          'Kilauea = Kilauea', 'Teide = Teide', 'Pinatubo = Pinatubo', 'Cotopaxi = Cotopaxi']),
        list('volcanofrom', 'Built from', 'thing it was built from', 'built it from {}', "didn't build it from {}", ['Papier-mâché = papier-mâché', 'Clay = clay', 'Sand = wet sand', 'Plaster = plaster', 'Salt dough = salt dough', 'Cardboard = cardboard',
          'Mud = garden mud', 'Plasticine = plasticine', 'Chicken wire = chicken wire and paper', 'Newspaper = newspaper and tape']),
        list('lava', 'Lava', 'lava colour', 'made {} lava', "didn't make {} lava", ['Red', 'Orange', 'Purple', 'Green', 'Yellow', 'Pink', 'Blue', 'Black', 'Gold', 'Glittery'], 'the child with the {} lava'),
      ] }));

    S.push(story({ id: 'mapandcompass', group: G5, title: 'Map and Compass',
      intro: n => `${Cap(WORDS[n])} children went orienteering in the country park with a map and a compass each.`,
      anchor: count({ id: 'checkpoints', name: 'Checkpoints', noun: 'number of checkpoints', start: 3, step: 1, who: 'found {} checkpoints', neg: "didn't find {} checkpoints",
        less: 'found fewer checkpoints than', more: 'found more checkpoints than', by: d => `found ${WORDS[d]} more checkpoint${s_(d)} than` }),
      lists: [
        list('setoff', 'Set off', 'direction they set off', 'set off {}', "didn't set off {}", ['North', 'East', 'South', 'West', 'North-east', 'North-west', 'South-east', 'South-west']),
        list('mapcarried', 'Carried', 'thing they carried', 'carried {}', "didn't carry {}", ['Whistle = a whistle', 'Clipboard = a clipboard', 'Water bottle = a water bottle', 'Torch = a torch', 'Map case = a map case', 'Stopwatch = a stopwatch',
          'Pencil = a pencil', 'First-aid kit = a first-aid kit', 'Rucksack = a rucksack', 'Binoculars = a pair of binoculars']),
        list('lastpoint', 'Reached last', 'last checkpoint', 'reached {} last', "didn't reach {} last", ['Old oak = the old oak', 'Bridge = the bridge', 'Gate = the gate', 'Pond = the pond', 'Bandstand = the bandstand', 'Stile = the stile',
          'Signpost = the signpost', 'Hilltop = the hilltop', 'Bench = the bench', 'Stream = the stream']),
      ] }));

    S.push(story({ id: 'rainforestproject', group: G5, title: 'The Rainforest Project',
      intro: n => `${Cap(WORDS[n])} children each gave a talk for the class rainforest project.`,
      anchor: count({ id: 'talkmins', name: 'Talk', noun: 'length of talk', start: 2, step: 1, fmt: v => v + ' mins', who: 'spoke for {} minutes', neg: "didn't speak for {} minutes",
        less: 'gave a shorter talk than', more: 'gave a longer talk than', by: d => `gave a talk ${WORDS[d]} minute${s_(d)} longer than` }),
      lists: [
        list('talkedabout', 'Talked about', 'animal they talked about', 'talked about {}', "didn't talk about {}", ['Toucan = the toucan', 'Sloth = the sloth', 'Jaguar = the jaguar', 'Tree frog = the tree frog', 'Macaw = the macaw', 'Tapir = the tapir',
          'Anaconda = the anaconda', 'Orangutan = the orangutan', 'Leafcutter ant = the leafcutter ant', 'Howler monkey = the howler monkey']),
        list('projectmade', 'Made', 'thing they made', 'made {}', "didn't make {}", ['Diorama = a diorama', 'Poster = a poster', 'Mask = a mask', 'Clay model = a clay model', 'Collage = a collage', 'Fact file = a fact file', 'Slideshow = a slideshow',
          'Mobile = a hanging mobile', 'Quiz = a quiz', 'Puppet = a puppet']),
        list('forestin', 'Rainforest in', 'place', 'chose a rainforest in {}', "didn't choose a rainforest in {}", ['Brazil = Brazil', 'Peru = Peru', 'Congo = the Congo', 'Borneo = Borneo', 'Costa Rica = Costa Rica', 'Ecuador = Ecuador',
          'Madagascar = Madagascar', 'Indonesia = Indonesia', 'Colombia = Colombia', 'New Guinea = New Guinea']),
      ] }));

    S.push(story({ id: 'mountainclimb', group: G5, title: 'The Mountain Climb',
      intro: n => `${Cap(WORDS[n])} children on a school trip to the mountains each climbed as high as they could.`,
      anchor: count({ id: 'climbed', name: 'Height', noun: 'height', start: 300, step: 100, fmt: v => v + ' m', who: 'climbed to {} metres', neg: "didn't climb to {} metres",
        less: 'climbed less high than', more: 'climbed higher than', by: d => `climbed ${d} metres higher than` }),
      lists: [
        list('jacket', 'Wind took', 'thing the wind took', 'lost {} to a gust of wind', 'didn\'t lose {} to a gust of wind', ['Map = a map', 'Woolly hat = a woolly hat', 'Crisp packet = a crisp packet', 'Glove = a glove', 'Hanky = a hanky',
          'Scarf = a scarf', 'Notebook = a notebook', 'Sandwich bag = a sandwich bag', 'Umbrella = an umbrella', 'Hair ribbon = a hair ribbon']),
        list('climbspot', 'Spotted', 'thing they spotted', 'spotted {}', "didn't spot {}", ['Buzzard = a buzzard', 'Mountain hare = a mountain hare', 'Waterfall = a waterfall', 'Wild goat = a wild goat', 'Raven = a raven', 'Red deer = a red deer',
          'Eagle = an eagle', 'Lizard = a lizard', 'Wild pony = a wild pony', 'Cairn = a cairn']),
        list('climbsnack', 'Snack', 'snack', 'ate {} on the way up', "didn't eat {} on the way up", ['Flapjack = a flapjack', 'Mint cake = mint cake', 'Apple = an apple', 'Cheese sandwich = a cheese sandwich', 'Banana = a banana', 'Trail mix = trail mix',
          'Oatcakes = oatcakes', 'Chocolate = a bar of chocolate', 'Dried apricots = dried apricots', 'Jelly babies = jelly babies']),
      ] }));

    S.push(story({ id: 'penpals', group: G5, title: 'Pen Pals',
      intro: n => `${Cap(WORDS[n])} children each wrote to a pen pal in another country and waited for a reply.`,
      anchor: count({ id: 'replyweeks', name: 'Waited', noun: 'number of weeks', start: 2, step: 1, fmt: v => v + ' weeks', who: 'waited {} weeks for a reply', neg: "didn't wait {} weeks for a reply",
        less: 'waited less time for a reply than', more: 'waited longer for a reply than', by: d => `waited ${WORDS[d]} week${s_(d)} longer for a reply than` }),
      lists: [
        list('penpalin', 'Pen pal in', 'country', 'had a pen pal in {}', "didn't have a pen pal in {}", ['Kenya = Kenya', 'Japan = Japan', 'Canada = Canada', 'India = India', 'Brazil = Brazil', 'Iceland = Iceland', 'Australia = Australia',
          'Mexico = Mexico', 'Norway = Norway', 'Egypt = Egypt'], 'the child with a pen pal in {}'),
        list('pensent', 'Sent', 'thing they sent', 'sent {}', "didn't send {}", ['Photo = a photo', 'Pressed flower = a pressed flower', 'Drawing = a drawing', 'Stamps = some stamps', 'Postcard = a postcard', 'Bookmark = a bookmark', 'Recipe = a recipe',
          'Town map = a map of their town', 'Bracelet = a friendship bracelet', 'Football card = a football card']),
        list('askedabout', 'Asked about', 'thing they asked about', 'asked about {}', "didn't ask about {}", ['School = school', 'Weather = the weather', 'Food = the food', 'Pets = pets', 'Games = games', 'Holidays = holidays', 'Music = music',
          'Sport = sport', 'Wildlife = the wildlife', 'Festivals = festivals']),
      ] }));

    S.push(story({ id: 'coastpath', group: G5, title: 'The Coast Path',
      intro: n => `${Cap(WORDS[n])} children walked different stretches of the coast path and sketched what they saw.`,
      anchor: count({ id: 'coastkm', name: 'Walked', noun: 'distance', start: 3, step: 1, fmt: v => v + ' km', who: 'walked {} kilometres', neg: "didn't walk {} kilometres",
        less: 'walked less far than', more: 'walked further than', by: d => `walked ${WORDS[d]} kilometre${s_(d)} further than` }),
      lists: [
        list('coastsketch', 'Sketched', 'thing they sketched', 'sketched {}', "didn't sketch {}", ['Sea arch = a sea arch', 'Cave = a cave', 'Lighthouse = a lighthouse', 'Cove = a cove', 'Sea stack = a sea stack', 'Fishing boat = a fishing boat',
          'Cliffs = the cliffs', 'Rock pool = a rock pool', 'Wreck = an old wreck', 'Headland = the headland']),
        list('lunchstop', 'Lunch stop', 'lunch stop', 'stopped for lunch {}', "didn't stop for lunch {}", ['Harbour wall = by the harbour wall', 'Dunes = in the dunes', 'Café = at the café', 'Beach = on the beach', 'Lifeboat station = by the lifeboat station',
          'Bench = on a bench', 'Lookout = at the lookout', 'Coastguard hut = by the coastguard hut', 'Jetty = on the jetty', 'Bird hide = in a bird hide']),
        list('coastcarried', 'Carried', 'thing they carried', 'carried {}', "didn't carry {}", ['Binoculars = binoculars', 'Flask = a flask', 'Map = the map', 'Camera = a camera', 'Kite = a kite', 'Bucket = a bucket', 'First-aid kit = the first-aid kit',
          'Picnic rug = a picnic rug', 'Walking stick = a walking stick', 'Compass = the compass']),
      ] }));

    S.push(story({ id: 'polarexplorers', group: G5, title: 'Polar Explorers Day',
      intro: n => `${Cap(WORDS[n])} children dressed up warm for Polar Explorers Day at school.`,
      anchor: count({ id: 'layers', name: 'Layers', noun: 'number of layers', start: 3, step: 1, fmt: v => v + ' layers', who: 'wore {} layers', neg: "didn't wear {} layers",
        less: 'wore fewer layers than', more: 'wore more layers than', by: d => `wore ${WORDS[d]} more layer${s_(d)} than` }),
      lists: [
        list('researched', 'Researched', 'animal they researched', 'researched {}', "didn't research {}", ['Penguins = penguins', 'Polar bears = polar bears', 'Seals = seals', 'Snowy owls = snowy owls', 'Walruses = walruses', 'Arctic foxes = arctic foxes',
          'Whales = whales', 'Reindeer = reindeer', 'Huskies = huskies', 'Albatrosses = albatrosses']),
        list('polarbuilt', 'Built', 'thing they built', 'built {}', "didn't build {}", ['Igloo = an igloo', 'Sledge = a sledge', 'Ice-breaker = an ice-breaker ship', 'Research hut = a research hut', 'Snowmobile = a snowmobile', "Tent = an explorer's tent",
          'Kayak = a kayak', 'Weather mast = a weather mast', 'Snow tractor = a snow tractor', 'Ice cave = an ice cave']),
        list('polarfrom', 'Made out of', 'thing it was made out of', 'made it out of {}', "didn't make it out of {}", ['Sugar cubes = sugar cubes', 'Lolly sticks = lolly sticks', 'Cardboard = cardboard', 'Foam = packing foam', 'Cotton wool = cotton wool',
          'Egg boxes = egg boxes', 'Marshmallows = marshmallows', 'Polystyrene = polystyrene', 'White clay = white clay', 'Ice-cube trays = ice-cube trays']),
      ] }));

    S.push(story({ id: 'trafficcount', group: G5, title: 'The Traffic Count',
      intro: n => `${Cap(WORDS[n])} children counted the traffic passing through their village for half an hour.`,
      anchor: count({ id: 'vehicles', name: 'Vehicles', noun: 'number of vehicles', start: 20, step: 10, who: 'counted {} vehicles', neg: "didn't count {} vehicles",
        less: 'counted fewer vehicles than', more: 'counted more vehicles than', by: d => `counted ${d} more vehicles than` }),
      lists: [
        list('sawmost', 'Saw most', 'vehicle they saw most', 'saw mostly {}', "didn't see mostly {}", ['Bikes = bikes', 'Buses = buses', 'Vans = vans', 'Tractors = tractors', 'Lorries = lorries', 'Taxis = taxis', 'Motorbikes = motorbikes', 'Cars = cars',
          'Scooters = scooters', 'Milk floats = milk floats']),
        list('stoodat', 'Stood at', 'place they stood', 'stood at {}', "didn't stand at {}", ['Crossroads = the crossroads', 'Bridge = the bridge', 'Post office = the post office', 'School gate = the school gate', 'Roundabout = the roundabout',
          'Bus stop = the bus stop', 'Zebra crossing = the zebra crossing', 'Church corner = the church corner', 'Level crossing = the level crossing', 'Garage = the garage']),
        list('recordedwith', 'Recorded with', 'thing they recorded with', 'kept count with {}', "didn't keep count with {}", ['Tally chart = a tally chart', 'Clicker = a clicker', 'Clipboard = a clipboard', 'Coloured pegs = coloured pegs', 'Tablet = a tablet',
          'Abacus = an abacus', 'Beads = a string of beads', 'Whiteboard = a mini whiteboard', 'Notebook = a notebook', 'Counters = a pot of counters']),
      ] }));

    return S;
  }
  // Case-number codes for these stories. FIXED FOREVER, like the ones in themes.js and pack2.js: never change or reuse one.
  const CODES = {"vschoolroom": "SX", "vexcursion": "SN", "vtoyshop": "TO", "vstation": "RS", "vpennypost": "PE", "vexhibition": "GE", "vbighouse": "BH", "vstreetgames": "SZ", "vphotograph": "PO", "vlantern": "MG", "cavepainters": "CT", "stoneagecamp": "SQ", "scribeschool": "SJ", "onthenile": "ON", "greekgames": "GG", "greekpottery": "PW", "romanmarket": "RM", "mosaicmakers": "MO", "longship": "LC", "saxonvillage": "SV", "magnettest": "MN", "shadowsticks": "PL", "circuitmakers": "CR", "parachutedrop": "PD", "growingbeans": "GR", "stringphones": "SW", "planetmodels": "PA", "foilboats": "FB", "colourspinners": "CS", "pulsetest": "PU", "rockcollection": "RC", "fossilhunt": "FH", "beachcombers": "BA", "ponddipping": "PI", "birdtable": "BI", "minibeasthunt": "MH", "treesurvey": "TR", "wildflowers": "WM", "stargazing": "SY", "wildlifecamera": "WC", "riverwalk": "RW", "weatherstation": "WA", "volcanomodels": "VM", "mapandcompass": "MP", "rainforestproject": "RA", "mountainclimb": "MC", "penpals": "PX", "coastpath": "CX", "polarexplorers": "PR", "trafficcount": "TC"};
  const api = { build, CODES };
  if (typeof module !== 'undefined' && module.exports) module.exports = api; else { root.LPPack3 = api; if (root.LPThemes && root.LPThemes.addPack) root.LPThemes.addPack(build(root.LPThemes.NAMES), CODES); }
}
LPPack3Factory(typeof self !== 'undefined' ? self : this);
