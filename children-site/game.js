/* The children's logic puzzle site: everything except the stories (../engine) and the bookshelf (books.js).
 * The grid, hints, puzzle maker, printing and How to play come from the first site (../index.html), where they were tested. */
(function () {
  'use strict';
  const E = window.LPEngine, TH = window.LPThemes, BOOKS = window.BOOKS, MOMENTS = window.MOMENTS;
  const BANKS = { hard: window.LPBank };
  const bankOf = (level, size) => (BANKS[level] || {})[size] || [];
  const LEVEL = { easy: 'Easy', medium: 'Medium', hard: 'Hard' };
  // small, medium and large: groups x things in each. Any size goes with any level (Nick, 16 Dec 2026)
  const SIZE = { small: [3, 4], medium: [4, 4], large: [4, 5] };
  const sizeOf = P => Object.keys(SIZE).find(s => SIZE[s][0] === P.k && SIZE[s][1] === P.n) || 'small';
  // THE ONE SWITCH for the paid version: true = every story opens. When false, only each book's two free stories do.
  const UNLOCKED = true;
  const $ = s => document.querySelector(s);
  const store = {
    get(k) { try { return JSON.parse(localStorage.getItem('cs.' + k)); } catch (e) { return null; } },
    set(k, v) { try { localStorage.setItem('cs.' + k, JSON.stringify(v)); } catch (e) { } },
  };
  const settings = Object.assign({ autoCross: true, level: 'easy', text: 'normal', look: 'paper', showWrong: false }, store.get('settings') || {});
  if (!LEVEL[settings.level]) settings.level = 'easy';
  if (!SIZE[settings.size]) settings.size = { easy: 'small', medium: 'medium', hard: 'large' }[settings.level]; // before 16 Dec the level set the size
  const saveSettings = () => store.set('settings', settings);
  const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

  // ---------- the bookshelf: every story's place ----------
  const STORY = new Map(); // story id -> { id, title, book, g, s }
  const LIST = [], ALL = LIST;         // in shelf order
  for (const b of BOOKS) b.groups.forEach((g, gi) => g.s.forEach((title, si) => {
    const pack = t => b.n === 1 ? !t.pack || t.pack === 'general' : t.pack === 'Children ' + b.n || t.pack === 'Children 21';
    const t = TH.THEMES.find(t => t.title === title && pack(t));
    if (!t) { console.error('No story called', title, 'in book', b.n); return; }
    const o = { id: t.id, title, book: b, g, gi, free: b.free.includes(title) };
    STORY.set(t.id, o); LIST.push(o);
  }));
  const canOpen = o => UNLOCKED || o.free;
  const done = new Set(store.get('done') || []);

  let G = null;               // current game
  let cellEls = new Map();    // key -> cell element
  let labEls = new Map();     // item -> [label elements]
  const TICK = '<svg viewBox="0 0 24 24"><path d="M4.5 12.8l4.6 4.7L19.8 6.2" fill="none" stroke="currentColor" stroke-width="3.4" stroke-linecap="round" stroke-linejoin="round"/></svg>';
  const CROSS = '<svg viewBox="0 0 24 24"><path d="M7 7l10 10M17 7L7 17" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/></svg>';
  const key = (x, y) => x < y ? x + ',' + y : y + ',' + x;
  // items named in clues and hints arrive wrapped in  ...  (engine/themes.js): shown in italics
  const ital = h => String(h).replace(//g, '<i>').replace(//g, '</i>').replace(/<\/i> <i>/g, ' ');

  function toast(msg) {
    const t = $('#toast'); t.textContent = msg; t.classList.add('show');
    clearTimeout(toast.t); toast.t = setTimeout(() => t.classList.remove('show'), 2400);
  }

  // ---------- pages ----------
  const PAGES = ['book', 'home', 'library', 'puzzle', 'learn'];
  function show(page) {
    for (const p of PAGES) $('#' + p).classList.toggle('hidden', p !== page);
    document.querySelectorAll('nav [data-p]').forEach(a => a.classList.toggle('on', a.dataset.p === page || ((page === 'puzzle' || page === 'book') && a.dataset.p === 'library')));
    document.body.dataset.page = page; closePop(); closeSheet();
    if (page !== 'learn') Object.values(players).forEach(p => p.pause());
  }
  // the address bar says where you are, so the browser's Back button works: #library, #library-7, #play-hopscotch, #how
  const go = h => { if (location.hash === '#' + h) route(); else location.hash = h; };
  function route() {
    const h = location.hash.slice(1), m = h.match(/^play-(.+)$/), l = h.match(/^library(?:-(\d+))?$/), bk = h.match(/^book-(\d+)$/);
    if (bk && BOOKS[bk[1] - 1]) { show('book'); renderBook(+bk[1]); window.scrollTo(0, left && left.n === +bk[1] ? left.y : 0); left = null; return; }
    if (m && STORY.has(m[1])) return openStory(m[1]);
    if (l) {
      show('library'); renderShelf(); openBook(+l[1] || 0);
      // coming back from a puzzle: exactly where they were. Otherwise the book they asked for, or the shelf
      if (l[1] && left && left.n === +l[1]) window.scrollTo(0, left.y); else if (l[1]) $('#open').scrollIntoView(); else window.scrollTo(0, 0);
      left = null; return;
    }
    if (h === 'how') { show('learn'); drawLearn(); window.scrollTo(0, 0); return; }
    show('home'); renderHome(); window.scrollTo(0, 0);
    if (h === 'settings') openSettings(); // from the word search page
  }
  window.addEventListener('hashchange', route); history.scrollRestoration = 'manual';

  // ---------- home ----------
    function renderHome() {
    const s = store.get('game'), o = s && !s.solved && STORY.get(s.theme);
    $('#carry').classList.toggle('hidden', !o);
    if (o) { $('#carry').innerHTML = `Carry on with <b>${esc(o.title)}</b>`; $('#carry').onclick = () => go('play-' + o.id); }
if (!$('#books').innerHTML) carousel($('#books'), 0);
  }
  // the books, five at a time. Each opens its own page: the home page's layout in that book's colour and painting
  function carousel(el, skip) {
    el.innerHTML = '<button class="arr p" aria-label="Back">‹</button><div class="track">' + BOOKS.filter(b => b.n !== skip).map(b => `<button class="bk" data-n="${b.n}" style="--c:${b.col}"><i style="background-image:url(${b.main})"></i><b>${esc(b.name)}</b></button>`).join('') + '</div><button class="arr n" aria-label="More">›</button>';
    const t = el.querySelector('.track'), [p, n] = el.querySelectorAll('.arr');
    const ends = () => { p.disabled = t.scrollLeft < 8; n.disabled = t.scrollLeft + t.clientWidth > t.scrollWidth - 8; };
    const turn = d => t.scrollBy({ left: d * (t.clientWidth + 10), behavior: smooth() });
    p.onclick = () => turn(-1); n.onclick = () => turn(1); t.onscroll = ends; ends(); requestAnimationFrame(ends);
    t.onclick = e => { const b = e.target.closest('.bk'); if (b) go('book-' + b.dataset.n); };
  }
  function renderBook(n) {
    const b = BOOKS[n - 1], el = $('#book'); document.body.style.setProperty('--bc', b.col);
    el.innerHTML = `<div class="hero"><div><p class="kick">Book ${b.n}</p><h1>${esc(b.name)}</h1><p class="say">${esc(b.blurb)}</p><div class="big"><button class="pri" data-x="pick">Pick a story</button><button data-x="any">Surprise me</button></div></div><div class="pic" style="background-image:url(${b.main})"></div></div>${chapters(b)}<div class="row5"><h2>More stories</h2></div><div class="car"></div>`;
    el.onclick = e => {
      const s = e.target.closest('button[data-id]'), x = e.target.closest('[data-x]');
      if (s && !s.classList.contains('lock')) { left = { n, y: window.scrollY, page: 'book-' }; go('play-' + s.dataset.id); }
      if (x && x.dataset.x === 'pick') el.querySelector('.groups').scrollIntoView({ behavior: smooth() });
      if (x && x.dataset.x === 'any') { left = { n, y: 0, page: 'book-' }; surprise(b); }
    };
    carousel(el.querySelector('.car'), n);
  }
  function surprise(book) {
    const LIST = ALL.filter(o => !book || !book.n || o.book === book), fresh = LIST.filter(o => canOpen(o) && !done.has(o.id) && !(G && G.theme === o.id)), from = fresh.length ? fresh : LIST.filter(canOpen);
    go('play-' + from[Math.floor(Math.random() * from.length)].id);
  }
  document.querySelectorAll('[data-go]').forEach(b => b.onclick = () => go(b.dataset.go));
  document.querySelectorAll('[data-surprise]').forEach(b => b.onclick = () => surprise());

  // ---------- library ----------
  let left = null;      // the book and the place on the page they left to do a puzzle: { n, y }
  let lastStory = null; // the story they've just been to, outlined when they come back
  const spineText = b => `<span class="lab2${b.pale ? ' pale' : ''}"${b.ls ? ` style="font-size:calc(var(--u)*3.9*var(--ls,1)*${b.ls})"` : ''}>${esc(b.name)}</span><span class="foot" style="background:${b.col}"></span>`;
  function renderShelf() {
    if ($('#shelf').innerHTML) return;
    const row = bs => '<div>' + bs.map(b => `<button class="spine${b.dark ? ' dark' : ''}" data-n="${b.n}" aria-label="Book ${b.n}, ${esc(b.name)}" style="--r:${b.ratio};background-image:url(${b.spine})">${spineText(b)}</button>`).join('') + '</div>';
    $('#shelf').innerHTML = row(BOOKS.slice(0, 10)) + row(BOOKS.slice(10));
    $('#shelf').onclick = e => { const b = e.target.closest('.spine'); if (b) pickBook(+b.dataset.n); };
    $('#open').onclick = e => {
      const s = e.target.closest('button[data-id]'), n = e.target.closest('button[data-book]');
      if (s && !s.classList.contains('lock')) { left = { n: openN, y: window.scrollY }; go('play-' + s.dataset.id); }
      if (n) +n.dataset.book ? pickBook(+n.dataset.book) : window.scrollTo({ top: 0, behavior: smooth() });
    };
  }
  const smooth = () => matchMedia('(prefers-reduced-motion:reduce)').matches ? 'auto' : 'smooth';
  // replaceState, not a new page: Back goes to where they were before the bookshelf, not through every book they looked at
  function pickBook(n) { history.replaceState(null, '', '#library-' + n); openBook(n); $('#open').scrollIntoView({ behavior: smooth() }); }
  let openN = 0;
  function chapters(b) {
    const mine = LIST.filter(o => o.book === b);
    return `<div class="groups">${b.groups.map((g, gi) => `<div class="grp"><img src="${g.img}" alt="" loading="lazy" style="object-position:${g.pos}% 50%"><h3><i style="background:${b.sh[gi] || b.col}"></i>${esc(g.t)}</h3><div class="tiles">${
        mine.filter(o => o.g === g).map(o => `<button data-id="${o.id}" class="${done.has(o.id) ? 'done ' : ''}${canOpen(o) ? '' : 'lock '}${o.id === lastStory ? 'last' : ''}">${esc(o.title)}</button>`).join('')}</div></div>`).join('')}</div>`;
  }
  function openBook(n) {
    const b = BOOKS.find(b => b.n === n); openN = b ? n : 0;
    document.querySelectorAll('.spine').forEach(s => s.classList.toggle('sel', +s.dataset.n === openN));
    if (!b) { $('#open').innerHTML = ''; return; }
    const mine = LIST.filter(o => o.book === b);
    $('#open').innerHTML = `<div class="jk" style="--sx:${b.sx || 44.5}%"><div class="jin${b.dark ? ' dark' : ''}"><img src="${b.main}" alt="" style="aspect-ratio:${b.ratio}">
      <div class="back" style="${b.back || ''}">${esc(b.blurb)}<b style="color:${b.small}">${mine.length} stories · 3 levels</b></div><div class="jspine">${spineText(b)}</div>
      <div class="front ${b.title || ''}"><small style="color:${b.small}">Book ${b.n}</small><h2>${esc(b.name)}</h2></div></div></div><p class="blurb">${esc(b.blurb)}</p>
      ${chapters(b)}
      <div class="bnav">${n > 1 ? `<button data-book="${n - 1}">‹ ${esc(BOOKS[n - 2].name)}</button>` : ''}<button data-book="0">Bookshelf</button>${n < BOOKS.length ? `<button data-book="${n + 1}">${esc(BOOKS[n].name)} ›</button>` : ''}</div>`;
  }

  // ---------- puzzles ----------
  function dealSkeleton(size, level) {
    const all = bankOf(level, size); if (!all.length) return null;
    const deckKey = 'deck.' + size;
    const byId = new Map(all.map(sk => [sk.id, sk]));
    const ok = id => byId.has(id);
    const shuffle = a => { for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
    const ids = all.map(sk => sk.id), knownKey = deckKey.replace('deck', 'known');
    const known = store.get(knownKey) || ids;
    let deck = (store.get(deckKey) || []).filter(ok); // ids no longer in the bank fall away
    // skeletons added to the bank since this player's deck was made go to the front, so they turn up straight away
    const fresh = ids.filter(id => !known.includes(id) && !deck.includes(id)).filter(ok);
    if (!deck.length) deck = shuffle(ids.filter(ok));
    else if (fresh.length) deck = shuffle(fresh).concat(deck);
    store.set(knownKey, ids);
    if (!deck.length) return null;
    const id = deck.shift(); store.set(deckKey, deck);
    return { id: size + '#' + id, sk: byId.get(id) };
  }
  // Names: the player's own shuffled deck of every name. Each puzzle takes the first ones that fit
  // (different first letters, no clash with the items); those go to the back, so a name returns only after most others.
  function dealNames(P, themeId) {
    const th = TH.byId(themeId), all = TH.NAMES;
    let deck = (store.get('nameDeck') || []).filter(nm => all.includes(nm));
    const missing = all.filter(nm => !deck.includes(nm)); // first run, or names added since
    for (let i = missing.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [missing[i], missing[j]] = [missing[j], missing[i]]; }
    deck = deck.concat(missing);
    const picked = th.pickNames(deck, P.n, P);
    if (!picked) return P;
    deck = deck.filter(nm => !picked.includes(nm)).concat(picked);
    store.set('nameDeck', deck);
    return TH.renamePeople(P, th, picked);
  }
  // ---------- puzzle making, in the background ----------
  // Hard puzzles take a second or more to make, so a worker makes them off the main thread, and the
  // next puzzle is made ahead of time. The worker is built from the engine code already on the page,
  // which also works when index.html is opened straight from disk. If workers aren't available,
  // puzzles are made on the main thread as before.
  function workerMain() {
    self.onmessage = e => {
      const { key, theme, difficulty, k, n } = e.data;
      let P = null;
      for (let tries = 0; tries < 8 && !P; tries++)
        P = self.LPEngine.generate(self.LPThemes.byId(theme), { difficulty, k, n, seed: Math.floor(Math.random() * 2 ** 30) });
      self.postMessage({ key, P });
    };
  }
  const Gen = (() => {
    let worker = null;
    try {
      const packs = Object.keys(window).filter(x => /^LPPack\d+Factory$/.test(x)).map(x => `${window[x]}\n${x}(self);\n`).join('');
      const src = `${LPEngineFactory}\nLPEngineFactory(self);\n${LPThemesFactory}\nLPThemesFactory(self);\n${packs}(${workerMain})();`;
      worker = new Worker(URL.createObjectURL(new Blob([src], { type: 'text/javascript' })));
    } catch (e) { worker = null; }
    const ready = new Map();   // key -> P (made ahead)
    const waiting = new Map(); // key -> [resolve]
    const queue = [];          // keys still to make, most wanted first
    let busy = null;
    const keyOf = (theme, difficulty, k, n) => [theme, difficulty, k, n].join('|');
    const parse = key => { const [theme, difficulty, k, n] = key.split('|'); return { theme, difficulty, k: +k, n: +n }; };
    function finish(key, P) {
      busy = null;
      const w = waiting.get(key);
      if (w && w.length) { w.shift()(P); if (!w.length) waiting.delete(key); } else if (P) ready.set(key, P);
      pump();
    }
    function makeSync(key) {
      const o = parse(key); let P = null;
      for (let tries = 0; tries < 8 && !P; tries++)
        P = E.generate(TH.byId(o.theme), { difficulty: o.difficulty, k: o.k, n: o.n, seed: Math.floor(Math.random() * 2 ** 30) });
      return P;
    }
    function pump() {
      if (busy || !queue.length) return;
      busy = queue.shift();
      if (worker) worker.postMessage(Object.assign({ key: busy }, parse(busy)));
      else { const k = busy; setTimeout(() => finish(k, makeSync(k)), 30); }
    }
    if (worker) {
      worker.onmessage = e => finish(e.data.key, e.data.P);
      worker.onerror = () => { worker = null; if (busy) { const k = busy; busy = null; queue.unshift(k); } pump(); };
    }
    return {
      keyOf,
      // a puzzle now (instantly if one was made ahead)
      get(theme, difficulty, k, n) {
        const key = keyOf(theme, difficulty, k, n);
        if (ready.has(key)) { const P = ready.get(key); ready.delete(key); return Promise.resolve(P); }
        return new Promise(res => {
          if (!waiting.has(key)) waiting.set(key, []);
          waiting.get(key).push(res);
          const i = queue.indexOf(key); if (i >= 0) queue.splice(i, 1);
          if (busy !== key) queue.unshift(key);
          pump();
        });
      },
      // make one ahead of time, unless it's already made or on its way
      prefetch(theme, difficulty, k, n) {
        const key = keyOf(theme, difficulty, k, n);
        if (ready.has(key) || busy === key || queue.includes(key)) return;
        queue.push(key); pump();
      },
      // forget queued work that no longer matches what the player is looking at
      keepOnly(keys) { for (let i = queue.length - 1; i >= 0; i--) if (!keys.includes(queue[i]) && !waiting.has(queue[i])) queue.splice(i, 1); },
      hasWorker: () => !!worker,
    };
  })();

  function withLoading(promise, then) {
    const t = setTimeout(() => $('#loading').classList.remove('hidden'), 150); // only show it if there's an actual wait
    promise.then(v => { clearTimeout(t); $('#loading').classList.add('hidden'); then(v); });
  }
  // a story from the library: carry on with it if it's the one half done, otherwise a new puzzle
  function openStory(id) {
    const s = store.get('game'), P = store.get('gameP');
    if (!canOpen(STORY.get(id))) return go('library');
    show('puzzle');
    if (s && P && s.theme === id && !s.solved && (E.VERSIONS || [E.GEN_VERSION]).includes(s.v)) return start(P, s);
    newGame(id);
  }
  function newGame(id) {
    const level = settings.level, [k, n] = SIZE[settings.size], blank = { theme: id, level, marks: [], done: [], hints: 0 };
    const d = level === 'hard' && dealSkeleton(k + 'x' + n, level);
    if (d) return start(dealNames(E.reskin(TH.byId(id), d.sk, { id: d.id, difficulty: level, seed: Math.floor(Math.random() * E.CASE_SEED.bank), wide: true }), id), blank);
    withLoading(Gen.get(id, level, k, n), P => {
      if (location.hash !== '#play-' + id) return; // they've gone somewhere else meanwhile
      if (!P) { toast('Could not make that one, try again'); return; }
      start(dealNames(P, id), blank);
      Gen.keepOnly([]); Gen.prefetch(id, level, k, n); // ready for "New puzzle"
    });
  }
  function start(P, saved) {
    const o = STORY.get(saved.theme), b = o.book;
    G = { P, theme: saved.theme, level: saved.level, swap: saved.swap || null, marks: new Map(saved.marks || []), undo: [],
      done: new Set(saved.done || []), hints: saved.hints || 0, wrong: new Set(), solved: false, auto: new Map(saved.auto || []) };
    const size = sizeOf(P);
    if (settings.level !== G.level || settings.size !== size) { settings.level = G.level; settings.size = size; saveSettings(); }
    $('#phdr').style.backgroundImage = `url(${b.hdr})`; $('#phdr').style.backgroundPosition = `50% ${b.hp}%`;
    lastStory = saved.theme; { const own = left && left.page && left.n === b.n; $('#pbk').textContent = '‹ ' + (own ? b.name : 'Bookshelf'); $('#pbk').onclick = () => go((own ? 'book-' : 'library-') + b.n); }
    $('#ptitle').textContent = o.title; $('#pgroup').textContent = o.g.t; $('#pintro').textContent = P.intro;
    $('#pscene').src = o.g.img; $('#pscene').style.objectPosition = o.g.pos + '% 50%';
    document.title = o.title + ' · Logic Puzzle Library';
    document.querySelectorAll('#level button').forEach(x => { x.classList.toggle('on', x.dataset.l === G.level); x.setAttribute('aria-pressed', x.dataset.l === G.level); });
    document.querySelectorAll('#size button').forEach(x => { x.classList.toggle('on', x.dataset.s === size); x.setAttribute('aria-pressed', x.dataset.s === size); });
    store.set('gameP', P); // the whole puzzle, so carrying on never has to remake it
    if (settings.showWrong) G.wrong = findWrong();
    renderGrid(); renderClues(); renderMarks(); save(); window.scrollTo(0, 0);
  }
  function save() {
    if (G) store.set('game', { v: G.P.version || E.GEN_VERSION, theme: G.theme, level: G.level, swap: G.swap, marks: [...G.marks], auto: [...G.auto], done: [...G.done], hints: G.hints, solved: G.solved });
  }
  const again = () => { G.solved = true; save(); newGame(G.theme); };
  document.querySelectorAll('#level button').forEach(b => b.onclick = () => { if (!G || b.dataset.l === G.level) return; settings.level = b.dataset.l; saveSettings(); again(); });
  document.querySelectorAll('#size button').forEach(b => b.onclick = () => { if (!G || b.dataset.s === settings.size) return; settings.size = b.dataset.s; saveSettings(); again(); });
  $('#newBtn').onclick = () => G && again();
  const step = d => {
    const open = LIST.filter(canOpen), i = open.findIndex(o => o.id === G.theme); go('play-' + open[(i + d + open.length) % open.length].id);
  };
  $('#prevBtn').onclick = () => G && step(-1); $('#nextBtn').onclick = () => G && step(1);

  // ---------- grid ----------
  function layout() {
    const P = G.P, k = P.k;
    const colCats = []; for (let c = 1; c < k; c++) colCats.push(c);
    const rowCats = [0]; for (let c = k - 1; c >= 2; c--) rowCats.push(c);
    return { colCats, rowCats };
  }
  const itemName = x => E.label(G.P, x);

  // Label strips that fit long names (used by the play grid and the setter grid). The column strip is simply
  // taller. The row strip is wider on a computer; on a phone the name goes on two lines if the squares are
  // tall enough (class w2), otherwise the strip widens a little.
  let labCtx;
  function labFit(grid, longest, cols, rows, CAT, FS) {
    const wide = window.innerWidth >= 860, W = $('.gw').clientWidth - (wide ? 32 : 12);
    const need = 16 + longest * 6.9 * FS, cap = (wide ? 150 : 104) * FS, LABH = Math.min(150 * FS, need);
    let LAB = Math.min(cap, need);
    const top = wide ? Math.max(120, window.innerHeight - 250) : 9999; // on a computer the whole grid should fit on the screen if it can
    const fit = lab => Math.max(wide ? 27 : 21, Math.min(52, Math.floor((W - CAT - lab) / cols), Math.max(wide ? 27 : 30, Math.floor((top - CAT - LABH) / rows))));
    let cs = fit(LAB);
    if (labCtx === undefined) { try { labCtx = document.createElement('canvas').getContext('2d'); } catch (e) { labCtx = null; } }
    if (labCtx) labCtx.font = `500 ${13 * FS}px ${getComputedStyle(grid).fontFamily}`;
    const two = (name, strip) => labCtx && cs >= 25 * FS && name.includes(' ') && labCtx.measureText(name).width + 12 > strip ? ' w2' : '';
    return { LAB, LABH, cs, two };
  }
  function renderGrid() {
    const P = G.P, n = P.n;
    const { colCats, rowCats } = layout();
    const grid = $('#grid'); grid.innerHTML = '';
    cellEls = new Map(); labEls = new Map(); lineX = lineY = -1;
    const CAT = 20;
    const longest = Math.max(...P.cats.flatMap(c => c.items.map(i => i.name.length)));
    const FS = { normal: 1, large: 1.15, larger: 1.3 }[settings.text] * (window.innerWidth >= 860 ? 1.12 : 1);
    const cols = colCats.length * n, rows = rowCats.length * n;
    const { LAB, LABH, cs, two } = labFit(grid, longest, cols, rows, CAT, FS);
    grid.style.gridTemplateColumns = `${CAT}px ${LAB}px repeat(${cols}, ${cs}px)`;
    grid.style.gridTemplateRows = `${CAT}px ${LABH}px repeat(${rows}, ${cs}px)`;
    { const b = STORY.get(G.theme).book, s = Math.min(LAB + CAT, LABH + CAT, 132) - 12; $('#pcorner').src = b.emb; $('#pcorner').style.width = $('#pcorner').style.height = s + 'px'; $('#pcorner').style.left = (LAB + CAT - s) / 2 + 'px'; $('#pcorner').style.top = (LABH + CAT - s) / 2 + 'px'; }
    const put = (el, r, c, rs, cspan) => { el.style.gridRow = rs ? `${r} / span ${rs}` : r; el.style.gridColumn = cspan ? `${c} / span ${cspan}` : c; grid.appendChild(el); };
    const addLab = (x, el) => { if (!labEls.has(x)) labEls.set(x, []); labEls.get(x).push(el); };
    colCats.forEach((c, ci) => {
      const cn = document.createElement('div'); cn.className = 'catname'; cn.textContent = P.cats[c].name;
      put(cn, 1, 3 + ci * n, 0, n);
      for (let i = 0; i < n; i++) {
        const l = document.createElement('div'); l.className = 'lab col' + (i === 0 ? ' g0' : '') + (i === n - 1 ? ' g1' : '') + two(P.cats[c].items[i].name, LABH); l.textContent = P.cats[c].items[i].name;
        put(l, 2, 3 + ci * n + i); addLab(c * n + i, l);
      }
    });
    rowCats.forEach((c, ri) => {
      const cn = document.createElement('div'); cn.className = 'catname v'; cn.textContent = P.cats[c].name;
      put(cn, 3 + ri * n, 1, n, 0);
      for (let i = 0; i < n; i++) {
        const l = document.createElement('div'); l.className = 'lab row' + (i === 0 ? ' g0' : '') + (i === n - 1 ? ' g1' : '') + two(P.cats[c].items[i].name, LAB); l.textContent = P.cats[c].items[i].name;
        put(l, 3 + ri * n + i, 2); addLab(c * n + i, l);
      }
    });
    rowCats.forEach((rc, ri) => colCats.forEach((cc, ci) => {
      if (ri !== 0 && ci >= P.k - 1 - ri) return;
      for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) {
        const x = rc * n + i, y = cc * n + j;
        const el = document.createElement('div');
        el.className = 'cell' + (j === 0 ? ' bl' : '') + (i === 0 ? ' bt' : '') + (j === n - 1 ? ' br' : '') + (i === n - 1 ? ' bb' : '');
        el.dataset.x = x; el.dataset.y = y;
        el.style.fontSize = Math.round(cs * 0.5) + 'px';
        put(el, 3 + ri * n + i, 3 + ci * n + j);
        cellEls.set(key(x, y), el);
      }
    }));
  }

  function renderMarks() {
    for (const [k, el] of cellEls) {
      const v = G.marks.get(k) || 0;
      if (el._v !== v) { el.innerHTML = v === 1 ? TICK : v === -1 ? CROSS : ''; el._v = v; }
      el.classList.toggle('yes', v === 1); el.classList.toggle('no', v === -1);
      el.classList.toggle('wrong', G.wrong.has(k));
    }
  }

  // after any change by the player: if they like, wrong marks show straight away
  function touched() { if (settings.showWrong) G.wrong = findWrong(); renderMarks(); }
  function setMark(x, y, v) {
    const k = key(x, y);
    if (v) G.marks.set(k, v); else G.marks.delete(k);
    G.wrong.delete(k);
  }
  function pushUndo() { G.undo.push({ m: new Map(G.marks), a: new Map(G.auto) }); if (G.undo.length > 300) G.undo.shift(); }

  // a tick crosses out the rest of its row and column; remember which crosses it added (cells that were empty),
  // so tapping that tick away takes them back out again
  function sweep(x, y) {
    const n = G.P.n, cx = Math.floor(x / n), cy = Math.floor(y / n), added = [];
    for (let z = cy * n; z < (cy + 1) * n; z++) if (z !== y && !G.marks.get(key(x, z))) { setMark(x, z, -1); added.push(key(x, z)); }
    for (let z = cx * n; z < (cx + 1) * n; z++) if (z !== x && !G.marks.get(key(z, y))) { setMark(z, y, -1); added.push(key(z, y)); }
    if (added.length) G.auto.set(key(x, y), (G.auto.get(key(x, y)) || []).concat(added));
  }
  // is this cell in the row or column of a tick that's still there?
  function ruledOut(a, b) {
    const n = G.P.n, ca = Math.floor(a / n), cb = Math.floor(b / n);
    for (let z = cb * n; z < (cb + 1) * n; z++) if (z !== b && G.marks.get(key(a, z)) === 1) return true;
    for (let z = ca * n; z < (ca + 1) * n; z++) if (z !== a && G.marks.get(key(z, b)) === 1) return true;
    return false;
  }
  function unsweep(x, y) {
    const k0 = key(x, y), added = G.auto.get(k0); G.auto.delete(k0);
    if (!added) return;
    for (const k of added) { const [a, b] = k.split(',').map(Number); if (G.marks.get(k) === -1 && !ruledOut(a, b)) setMark(a, b, 0); }
  }

  // crosshair: light up the row and column you're on, so you can read across to the right name
  let lineX = -1, lineY = -1;
  function setLine(x, y) {
    if (x === lineX && y === lineY) return;
    document.querySelectorAll('#grid .line, #grid .here').forEach(el => el.classList.remove('line', 'here'));
    lineX = x; lineY = y;
    if (x < 0) return;
    for (const el of cellEls.values()) {
      const cx = +el.dataset.x, cy = +el.dataset.y;
      if (cx === x || cy === y) el.classList.add('line');
    }
    (labEls.get(x) || []).filter(el => el.classList.contains('row')).forEach(el => el.classList.add('line'));
    (labEls.get(y) || []).filter(el => el.classList.contains('col')).forEach(el => el.classList.add('line'));
    const here = cellEls.get(key(x, y)); if (here) here.classList.add('here');
  }
  $('#grid').addEventListener('pointerover', e => {
    if (e.pointerType !== 'mouse') return;
    const el = e.target.closest('.cell'); if (el) setLine(+el.dataset.x, +el.dataset.y);
  });
  $('#grid').addEventListener('pointerleave', e => { if (e.pointerType === 'mouse') setLine(-1, -1); });
  $('#grid').addEventListener('pointerdown', e => {
    const el = e.target.closest('.cell'); if (el) setLine(+el.dataset.x, +el.dataset.y);
  });
  $('#grid').addEventListener('click', e => {
    const el = e.target.closest('.cell'); if (!el || !G || G.solved) return;
    const x = +el.dataset.x, y = +el.dataset.y;
    const cur = G.marks.get(key(x, y)) || 0;
    const next = cur === 0 ? -1 : cur === -1 ? 1 : 0;
    pushUndo(); clearHintHighlights();
    setMark(x, y, next);
    if (next === 1 && settings.autoCross) sweep(x, y);
    if (cur === 1) unsweep(x, y); // tapped a tick away: its automatic crosses go too
    touched(); save(); checkSolved();
  });

  // ---------- clues ----------
  function renderClues() {
    const ol = $('#clues'); ol.innerHTML = '';
    for (const c of G.P.clues) {
      const li = document.createElement('li'); li.dataset.id = c.id;
      li.innerHTML = `<b>${c.id}</b><span>${ital(c.text)}</span>`;
      li.classList.toggle('done', G.done.has(c.id));
      li.onclick = () => { G.done.has(c.id) ? G.done.delete(c.id) : G.done.add(c.id); li.classList.toggle('done'); save(); };
      ol.appendChild(li);
    }
  }

  // ---------- check / solved ----------
  function findWrong() {
    const sol = G.P.solution, wrong = new Set();
    for (const [k, v] of G.marks) {
      const [x, y] = k.split(',').map(Number);
      if ((sol[x] === sol[y]) !== (v === 1)) wrong.add(k);
    }
    return wrong;
  }
  $('#checkBtn').onclick = () => {
    if (!G) return;
    G.wrong = findWrong(); renderMarks();
    toast(G.wrong.size ? `${G.wrong.size} mark${G.wrong.size > 1 ? 's are' : ' is'} wrong (shown in red)` : 'Everything so far is correct');
  };
  function checkSolved() {
    const P = G.P;
    if (findWrong().size) return;
    const S = new E.State(P);
    for (const [k, v] of G.marks) { const [x, y] = k.split(',').map(Number); S.mark(x, y, v); }
    if (!S.solved()) return;
    // fill in the ticks the player implied by crossing out everything else
    for (let y = P.n; y < P.n * P.k; y++) setMark(P.solution[y], y, 1);
    renderMarks(); G.solved = true; save();
    done.add(G.theme); store.set('done', [...done]);
    pop(`<img class="pic" src="${MOMENTS.hero}" alt=""><h3>Solved!</h3><div class="row"><button class="pri" id="oNew">Another puzzle</button><button id="oNext">Next story</button><button id="oLib">Pick a story</button></div>`, 'mid');
    $('#oNew').onclick = () => { closePop(); newGame(G.theme); };
    $('#oNext').onclick = () => { closePop(); step(1); };
    $('#oLib').onclick = () => { closePop(); go('library-' + STORY.get(G.theme).book.n); };
  }

  // ---------- hints ----------
  function clearHintHighlights() {
    document.querySelectorAll('.cell.target, .cell.fact').forEach(el => el.classList.remove('target', 'fact'));
    document.querySelectorAll('.lab.hl').forEach(el => el.classList.remove('hl'));
    document.querySelectorAll('#clues li.hint').forEach(el => el.classList.remove('hint'));
  }
  function closeSheet() { $('#sheet').classList.add('hidden'); clearHintHighlights(); }
  function sheet(html) { $('#sheetCard').innerHTML = `<img class="stuck" src="${MOMENTS.stuck}" alt="">` + html; $('#sheet').classList.remove('hidden'); }

  $('#hintBtn').onclick = () => {
    if (!G || G.solved) return;
    clearHintHighlights();
    const marks = [...G.marks].map(([k, v]) => { const [x, y] = k.split(',').map(Number); return [x, y, v]; });
    // hints in the story's own words ("Otis didn't order hummus"), not grid symbols
    // hints may read an either/or clue plainly ("it's one of these two, so cross off the rest"): the engine's wide move, for hints only.
    // The puzzle itself is made and stored as before, so case numbers are unchanged.
    const h = E.hint(Object.assign({}, G.P, { wide: true }), marks, undefined, TH.voice(swapTheme(G.theme, G.P, G.swap), G.P));
    G.hints++; save();
    if (h.type === 'step') { h.look = ital(h.look); h.facts = h.facts.map(ital); h.conclusion = h.conclusion.map(ital); h.why = (h.why || []).map(ital); }
    if (h.type === 'mistake') {
      sheet(`<h4>Something's not right</h4><p>At least one mark in your grid is wrong, so any hint from here would mislead you.</p>
        <div class="row"><button id="hClose">Close</button><button class="primary" id="hShow">Show the wrong marks</button></div>`);
      $('#hClose').onclick = closeSheet;
      $('#hShow').onclick = () => { G.wrong = new Set(h.wrong.map(([x, y]) => key(x, y))); renderMarks(); closeSheet(); };
      return;
    }
    if (h.type !== 'step') { sheet(`<h4>Nothing to add</h4><p>Your grid already has everything.</p><div class="row"><button id="hClose">Close</button></div>`); $('#hClose').onclick = closeSheet; return; }
    showLevel(h, 1);
  };

  function showLevel(h, level) {
    clearHintHighlights();
    for (const id of h.clues) { const li = document.querySelector(`#clues li[data-id="${id}"]`); if (li) li.classList.add('hint'); }
    for (const x of h.items) (labEls.get(x) || []).forEach(el => el.classList.add('hl'));
    const clueChips = h.clues.length ? `<p>${h.clues.map(id => `<span class="chip">Clue ${id}</span>`).join('')}</p>` : '';
    const usesFacts = h.rule === 'clue' || h.rule === 'combine';
    let body = `<div class="lvl">Hint · step 1 of 3</div><h4>Where to look</h4>${clueChips}<p>${h.look}</p>`;
    if (level >= 2 && usesFacts) {
      for (const f of h.factMarks) { const el = cellEls.get(key(f[0], f[1])); if (el) el.classList.add('fact'); }
      body = `<div class="lvl">Hint · step 2 of 3</div><h4>What you need</h4>${clueChips}` + (h.facts.length
        ? `<p>${h.clues.length > 1 ? 'Read these clues' : 'Read this clue'} together with:</p><ul>${h.facts.map(f => `<li>${f}</li>`).join('')}</ul><p style="color:var(--ink2);font-size:13px">Shaded blue in your grid.</p>`
        : `<p>Nothing from your grid. ${h.clues.length > 1 ? 'These clues give it' : 'This clue gives it'} on ${h.clues.length > 1 ? 'their' : 'its'} own.</p>`);
    }
    if (level >= 3) {
      for (const m of h.marks) { const el = cellEls.get(key(m[0], m[1])); if (el) el.classList.add('target'); }
      body = `<div class="lvl">Hint · step 3 of 3</div><h4>So…</h4>${clueChips}` +
        (usesFacts && h.facts.length ? `<p style="color:var(--ink2)">Using: ${h.facts.join(' ')}</p>` : '') +
        `<ul>${h.conclusion.map(c => `<li>${c}</li>`).join('')}</ul>` +
        (h.why && h.why.length ? `<div class="why"><b>Why?</b>${h.why.map(w => `<p>${w}</p>`).join('')}</div>` : '');
    }
    const nextLabel = level === 1 ? (usesFacts ? 'What do I need?' : 'Show me') : level === 2 ? 'Show me' : 'Fill these in';
    sheet(body + `<div class="row"><button id="hClose">Close</button><button class="primary" id="hNext">${nextLabel}</button></div>`);
    $('#hClose').onclick = closeSheet;
    $('#hNext').onclick = () => {
      if (level === 3) {
        pushUndo();
        for (const [x, y, v] of h.marks) { setMark(x, y, v); if (v === 1 && settings.autoCross) sweep(x, y); }
        touched(); save(); closeSheet(); checkSolved();
      } else showLevel(h, level === 1 && !usesFacts ? 3 : level + 1);
    };
  }

  // ---------- print ----------
  // One A4 page drawn as SVG: printed (or saved as PDF) through the browser, or turned into a picture
  // and handed to the phone's share sheet (WhatsApp, email…). Optional second page with the answers.
  const PW = 1240, PH = 1754, PM = 90;
  const SANS = 'Segoe UI, Roboto, Helvetica, Arial, sans-serif', SERIF = 'Georgia, Palatino, serif';
  const mctx = document.createElement('canvas').getContext('2d');
  const measure = (t, px, font) => { mctx.font = `${px}px ${font || SANS}`; return mctx.measureText(String(t).replace(/[\uE000\uE001]/g, '')).width; };
  function wrap(text, px, width, font) {
    const out = []; let line = '';
    for (const w of String(text).split(' ')) {
      const tryL = line ? line + ' ' + w : w;
      if (line && measure(tryL, px, font) > width) { out.push(line); line = w; } else line = tryL;
    }
    if (line) out.push(line);
    return out;
  }
  const T = (x, y, txt, px, o) => `<text x="${x}" y="${y}" font-size="${px}" font-family="${(o && o.font) || SANS}"${o && o.anchor ? ` text-anchor="${o.anchor}"` : ''}${o && o.weight ? ` font-weight="${o.weight}"` : ''} fill="${(o && o.fill) || '#1d2a3a'}"${o && o.rot ? ` transform="rotate(-90 ${x} ${y})"` : ''}>${esc(txt).replace(/\uE000/g, '<tspan font-style="italic">').replace(/\uE001/g, '</tspan>')}</text>`;
  function pageFrame(body, foot) {
    return `<svg xmlns="http://www.w3.org/2000/svg" width="${PW}" height="${PH}" viewBox="0 0 ${PW} ${PH}"><rect width="${PW}" height="${PH}" fill="#fff"/>${body}` +
      T(PW / 2, PH - 50, foot, 20, { anchor: 'middle', fill: '#8b8f96' }) + '</svg>';
  }
  function puzzlePage(P, level) {
    const n = P.n, k = P.k, W = PW - 2 * PM;
    let y = PM + 50, b = '';
    b += T(PM, y, P.title, 58, { font: SERIF });
    y += 26;
    for (const l of wrap(P.intro, 28, W)) { y += 38; b += T(PM, y, l, 28, { fill: '#4a5566' }); }
    y += 40;
    // grid: same staircase as the app
    const colCats = []; for (let c = 1; c < k; c++) colCats.push(c);
    const rowCats = [0]; for (let c = k - 1; c >= 2; c--) rowCats.push(c);
    const CAT = 34, cols = colCats.length * n, rows = rowCats.length * n;
    // the grid gets up to half the page; a big grid (5 categories) gives some back when the clues would
    // otherwise print very small, and its labels shrink to fit the smaller squares
    const fitClues = (px, top) => {
      const ls = []; P.clues.forEach(c => wrap(c.text, px, W - 50).forEach((l, i) => ls.push([i ? '' : c.id + '.', l])));
      return { lines: ls, fits: ls.length * px * 1.4 + P.clues.length * px * 0.35 <= PH - 110 - top };
    };
    const sizeFor = share => {
      let LPX = 24, lab, cs;
      for (let pass = 0; pass < 4; pass++) {
        lab = Math.ceil(Math.max(...P.cats.flatMap(c => c.items.map(i => measure(i.name, LPX))))) + 18;
        cs = Math.floor(Math.min(64, (W - CAT - lab) / cols, (PH * share - CAT - lab) / rows));
        const want = k < 5 ? 24 : Math.min(24, Math.floor(cs * 0.75));
        if (want === LPX) break;
        LPX = want;
      }
      return { LPX, lab, cs };
    };
    let L = sizeFor(0.5);
    if (k >= 5) for (const share of [0.46, 0.42]) {
      if (fitClues(18, y + CAT + L.lab + rows * L.cs + 56).fits) break;
      L = sizeFor(share);
    }
    const { LPX, lab, cs } = L;
    const gw = CAT + lab + cols * cs, gx = PM + Math.max(0, (W - gw) / 2), gy = y;
    const x0 = gx + CAT + lab, y0 = gy + CAT + lab;
    colCats.forEach((c, ci) => {
      b += T(x0 + ci * n * cs + n * cs / 2, gy + 24, P.cats[c].name.toUpperCase(), 18, { anchor: 'middle', weight: 700, fill: '#4a5566' });
      P.cats[c].items.forEach((it, i) => { const x = x0 + (ci * n + i) * cs + cs / 2 + LPX / 3; b += T(x, y0 - 10, it.name, LPX, { rot: true }); });
      // the block lines carry on out through the labels
      const bx = x0 + ci * n * cs;
      for (let i = 1; i < n; i++) b += `<line x1="${bx + i * cs}" y1="${gy + CAT}" x2="${bx + i * cs}" y2="${y0}" stroke="#a39780" stroke-width="1.5"/>`;
      b += `<path d="M${bx} ${y0}V${gy}H${bx + n * cs}V${y0}" fill="none" stroke="#1d2a3a" stroke-width="3"/>`;
    });
    rowCats.forEach((c, ri) => {
      const cy = y0 + ri * n * cs + n * cs / 2;
      b += T(gx + 24, cy, P.cats[c].name.toUpperCase(), 18, { anchor: 'middle', weight: 700, fill: '#4a5566', rot: true });
      P.cats[c].items.forEach((it, i) => { b += T(x0 - 10, y0 + (ri * n + i) * cs + cs / 2 + LPX / 3, it.name, LPX, { anchor: 'end' }); });
      const by = y0 + ri * n * cs;
      for (let i = 1; i < n; i++) b += `<line x1="${gx + CAT}" y1="${by + i * cs}" x2="${x0}" y2="${by + i * cs}" stroke="#a39780" stroke-width="1.5"/>`;
      b += `<path d="M${x0} ${by}H${gx}V${by + n * cs}H${x0}" fill="none" stroke="#1d2a3a" stroke-width="3"/>`;
    });
    rowCats.forEach((rc, ri) => colCats.forEach((cc, ci) => {
      if (ri !== 0 && ci >= k - 1 - ri) return;
      const bx = x0 + ci * n * cs, by = y0 + ri * n * cs;
      for (let i = 1; i < n; i++) {
        b += `<line x1="${bx}" y1="${by + i * cs}" x2="${bx + n * cs}" y2="${by + i * cs}" stroke="#a39780" stroke-width="1.5"/>`;
        b += `<line x1="${bx + i * cs}" y1="${by}" x2="${bx + i * cs}" y2="${by + n * cs}" stroke="#a39780" stroke-width="1.5"/>`;
      }
      b += `<rect x="${bx}" y="${by}" width="${n * cs}" height="${n * cs}" fill="none" stroke="#1d2a3a" stroke-width="3"/>`;
    }));
    y = y0 + rows * cs + 56;
    // clues: largest type that fits what's left of the page
    const left = PH - 110 - y;
    let px = 28, lines;
    for (; px >= 16; px -= 1) {
      lines = []; P.clues.forEach(c => wrap(c.text, px, W - 50).forEach((l, i) => lines.push([i ? '' : c.id + '.', l])));
      if (lines.length * px * 1.4 + P.clues.length * px * 0.35 <= left) break;
    }
    b += T(PM, y, 'CLUES', 18, { weight: 700, fill: '#4a5566' }); y += 10;
    let last = null;
    for (const [num, l] of lines) {
      if (num) y += px * 0.35;
      y += px * 1.4;
      if (num) b += T(PM, y, num, px, { font: SERIF, fill: '#4a5566' });
      b += T(PM + 50, y, l, px);
    }
    return pageFrame(b, `Logic Puzzle Library · ${STORY.get(G.theme).book.name} · ${LEVEL[level]}`);
  }
  function answerPage(P, level) {
    const n = P.n, W = PW - 2 * PM;
    let y = PM + 50, b = T(PM, y, 'Answers: ' + P.title, 50, { font: SERIF });
    y += 70;
    const order = [0].concat(P.cats.map((c, i) => i).filter(i => i && P.cats[i].person), P.cats.map((c, i) => i).filter(i => i && !P.cats[i].person));
    const colW = W / order.length, rowH = 64;
    order.forEach((c, j) => { b += T(PM + j * colW + 12, y, P.cats[c].name.toUpperCase(), 20, { weight: 700, fill: '#4a5566' }); });
    y += 18;
    for (let g = 0; g < n; g++) {
      b += `<line x1="${PM}" y1="${y}" x2="${PM + W}" y2="${y}" stroke="#a39780" stroke-width="1.5"/>`;
      order.forEach((c, j) => {
        let i = 0; while (i < n && P.solution[c * n + i] !== g) i++;
        const name = P.cats[c].items[i] ? P.cats[c].items[i].name : '';
        let px = 30; while (px > 16 && measure(name, px) > colW - 20) px--;
        b += T(PM + j * colW + 12, y + 42, name, px, { weight: j === 1 ? 700 : 400 });
      });
      y += rowH;
    }
    b += `<line x1="${PM}" y1="${y}" x2="${PM + W}" y2="${y}" stroke="#a39780" stroke-width="1.5"/>`;
    return pageFrame(b, `Logic Puzzle Library · ${STORY.get(G.theme).book.name} · ${LEVEL[level]} · answers`);
  }
  const pages = (withAnswers) => [puzzlePage(G.P, G.level)].concat(withAnswers ? [answerPage(G.P, G.level)] : []);
  function printPages(withAnswers) {
    const area = $('#printArea'); area.innerHTML = pages(withAnswers).join('');
    const done = () => { area.innerHTML = ''; window.removeEventListener('afterprint', done); };
    window.addEventListener('afterprint', done);
    setTimeout(() => window.print(), 50);
  }
  // ---------- how to play ----------
  // version 3: slideshows. Each slide adds marks (animated one after another) to the grid; 'clear' starts from empty
  const PG = {"race":{"cats": [["Car", ["BMW", "Ferrari", "Lotus", "McLaren"]], ["Position", ["1st", "2nd", "3rd", "4th"]], ["Driver", ["Alexander", "Bernadette", "Ruby", "Tommy"]], ["Hometown", ["Falmouth", "Leeds", "Oxford", "Whitby"]]]},"num5":{"cats":[["Number",["1","2","3","4","5"]],["Letter",["A","B","C","D","E"]]]},"party":{"cats":[["Child",["Susan","John","Mary","James"]],["Present",["Bike","Book","Football","Paint set"]],["Birthday",["7th","14th","21st","28th"]]]}};
  const PLAYERS = {"race":{"g": "race", "slides": [{"t": "Here's the empty grid. First, let's look at each clue <b>on its own</b>.", "add": []}, {"t": "<b>Clue 1:</b> Alexander didn't drive the McLaren. One ✕.", "clear": 1, "add": [[3, 8, -1]], "c": 0}, {"t": "<b>Clue 2:</b> The BMW driver is from Oxford. That's a ✓. Nobody else is from Oxford, and the BMW driver isn't from anywhere else, so the rest of its row and column are ✕.", "clear": 1, "add": [[0, 14, 1], [0, 12, -1], [0, 13, -1], [1, 14, -1], [2, 14, -1], [0, 15, -1], [3, 14, -1]], "c": 1}, {"t": "<b>Clue 3:</b> Four different drivers. So Tommy isn't from Leeds or Whitby, and didn't drive the Ferrari. And the Ferrari driver isn't from Leeds or Whitby either.", "clear": 1, "add": [[11, 13, -1], [11, 15, -1], [1, 11, -1], [1, 13, -1], [1, 15, -1]], "c": 2}, {"t": "<b>Clue 4:</b> Of Ruby and the Falmouth driver, one came 2nd and the other drove the Lotus. So Ruby isn't from Falmouth: they're two different people. And whoever came 2nd didn't drive the Lotus.", "clear": 1, "add": [[10, 12, -1], [2, 5, -1]], "c": 3}, {"t": "<b>Clue 5:</b> The driver who finished 4th isn't from Whitby. One ✕.", "clear": 1, "add": [[7, 15, -1]], "c": 4}, {"t": "<b>Clue 6:</b> Ruby finished three places behind the McLaren. Only 1st and 4th are three places apart. So the McLaren came 1st, and Ruby came 4th.", "clear": 1, "add": [[3, 4, 1], [0, 4, -1], [1, 4, -1], [3, 5, -1], [2, 4, -1], [3, 6, -1], [3, 7, -1], [7, 10, 1], [7, 8, -1], [4, 10, -1], [7, 9, -1], [5, 10, -1], [6, 10, -1], [7, 11, -1]], "c": 5}, {"t": "Each clue on its own only does a little. Now let's put them <b>all together</b>, in order, and watch the grid fill up.", "clear": 1, "add": []}, {"t": "<b>Clue 1:</b> Alexander didn't drive the McLaren. One ✕.", "add": [[3, 8, -1]], "c": 0, "u": 0}, {"t": "<b>Clue 2:</b> The BMW driver is from Oxford. Our first ✓.", "add": [[0, 14, 1], [0, 12, -1], [0, 13, -1], [1, 14, -1], [2, 14, -1], [0, 15, -1], [3, 14, -1]], "c": 1, "u": 1}, {"t": "<b>Clue 3:</b> Four different drivers. So Tommy isn't from Leeds or Whitby and didn't drive the Ferrari. The Ferrari driver isn't from Leeds or Whitby.", "add": [[11, 13, -1], [11, 15, -1], [1, 11, -1], [1, 13, -1], [1, 15, -1]], "c": 2, "u": 2}, {"t": "Look at the Ferrari. It isn't from Oxford (that's the BMW), Leeds or Whitby. Only Falmouth is left.", "add": [[1, 12, 1], [2, 12, -1], [3, 12, -1]], "u": 3, "hl": [1]}, {"t": "Now Tommy. He isn't from Leeds or Whitby. The Falmouth driver drove the Ferrari, and Tommy didn't, so he isn't from Falmouth. That leaves Oxford.", "add": [[11, 12, -1], [11, 14, 1], [8, 14, -1], [9, 14, -1], [10, 14, -1]], "u": 3, "hl": [11]}, {"t": "Read across. The Oxford driver drove the BMW, so Tommy drove the BMW.", "add": [[0, 11, 1], [0, 8, -1], [0, 9, -1], [2, 11, -1], [0, 10, -1], [3, 11, -1]], "u": 3}, {"t": "<b>Clue 4:</b> Of Ruby and the Falmouth driver, one came 2nd and the other drove the Lotus. The Falmouth driver drove the Ferrari, not the Lotus. So Ruby drove the Lotus…", "add": [[10, 12, -1], [2, 10, 1], [2, 8, -1], [1, 10, -1], [2, 9, -1], [3, 10, -1]], "c": 3, "u": 3}, {"t": "…and the Falmouth driver came 2nd. That's the Ferrari driver, so the Ferrari came 2nd too.", "add": [[5, 12, 1], [4, 12, -1], [5, 13, -1], [5, 14, -1], [6, 12, -1], [5, 15, -1], [7, 12, -1], [1, 5, 1], [0, 5, -1], [1, 4, -1], [2, 5, -1], [1, 6, -1], [3, 5, -1], [1, 7, -1]], "c": 3, "u": 3}, {"t": "Look at Alexander's car. Not the McLaren (clue 1), not the BMW (Tommy), not the Lotus (Ruby). So Alexander drove the Ferrari, and Bernadette drove the McLaren.", "add": [[1, 8, 1], [1, 9, -1], [3, 9, 1]], "u": 4, "hl": [8]}, {"t": "Read across. The Ferrari came 2nd and is from Falmouth. So Alexander came 2nd and is from Falmouth.", "add": [[5, 8, 1], [4, 8, -1], [5, 9, -1], [6, 8, -1], [5, 10, -1], [7, 8, -1], [5, 11, -1], [8, 12, 1], [8, 13, -1], [9, 12, -1], [8, 15, -1]], "u": 4}, {"t": "<b>Clue 5:</b> The driver who finished 4th isn't from Whitby. One ✕ for now. We'll need it later.", "add": [[7, 15, -1]], "c": 4, "u": 4}, {"t": "<b>Clue 6:</b> Ruby finished three places behind the McLaren. Only 1st and 4th are three apart. So the McLaren came 1st, and Ruby came 4th.", "add": [[3, 4, 1], [0, 4, -1], [2, 4, -1], [3, 6, -1], [3, 7, -1], [7, 10, 1], [4, 10, -1], [7, 9, -1], [6, 10, -1], [7, 11, -1]], "c": 5, "u": 5}, {"t": "Read across. Bernadette drove the McLaren, so she came 1st. That leaves 3rd for Tommy.", "add": [[4, 9, 1], [6, 9, -1], [4, 11, -1], [6, 11, 1]], "u": 6}, {"t": "Back to <b>clue 5</b>. Ruby and Bernadette are from Leeds and Whitby. Ruby came 4th, and 4th isn't from Whitby. So Ruby is from Leeds, and Bernadette from Whitby.", "add": [[10, 13, 1], [9, 13, -1], [10, 15, -1], [9, 15, 1]], "c": 4, "u": 6}, {"t": "Fill in the rest by reading across. <b>Solved!</b> Every row and every column in every box has one ✓.", "add": [[4, 15, 1], [6, 14, 1], [0, 6, 1], [7, 13, 1], [2, 7, 1], [2, 13, 1], [3, 15, 1], [4, 13, -1], [4, 14, -1], [6, 13, -1], [6, 15, -1], [2, 6, -1], [7, 14, -1], [0, 7, -1], [3, 13, -1], [2, 15, -1]], "u": 6, "fast": 1}]},"basics":{"g":"num5","slides":[{"t":"Here's a grid with five letters and five numbers. Each letter goes with exactly one number.","add":[]},{"t":"It could be like this: A with 1, B with 2, C with 3, and so on.","add":[[0,5,1],[1,6,1],[2,7,1],[3,8,1],[4,9,1]]},{"t":"But it could just as easily be the other way: A with 5, B with 4…","clear":1,"add":[[4,5,1],[3,6,1],[2,7,1],[1,8,1],[0,9,1]]},{"t":"…or like this. In fact, there are <b>120</b> different ways to pair them up. Only one of them is the answer.","clear":1,"add":[[2,5,1],[0,6,1],[4,7,1],[1,8,1],[3,9,1]]},{"t":"Whichever way it goes, every row and every column has exactly one ✓. Every other square is a ✕.","add":[[0,5,-1],[1,5,-1],[3,5,-1],[4,5,-1],[1,6,-1],[2,6,-1],[3,6,-1],[4,6,-1],[0,7,-1],[1,7,-1],[2,7,-1],[3,7,-1],[0,8,-1],[2,8,-1],[3,8,-1],[4,8,-1],[0,9,-1],[1,9,-1],[2,9,-1],[4,9,-1]],"fast":1},{"t":"So how do you find the right one? That's what clues are for.","clear":1,"add":[]},{"t":"<b>Clue:</b> A isn't 1. One fact, one ✕.","add":[[0,5,-1]]},{"t":"<b>Clue:</b> B is 3. That's a ✓…","clear":1,"add":[[2,6,1]]},{"t":"…and because nothing is shared, B can't be any other number, and no other letter can be 3. One clue: one ✓ and eight ✕s.","add":[[0,6,-1],[1,6,-1],[3,6,-1],[4,6,-1],[2,5,-1],[2,7,-1],[2,8,-1],[2,9,-1]]},{"t":"<b>Clues:</b> A isn't 1. A isn't 4. A isn't 5.","add":[[0,5,-1],[3,5,-1],[4,5,-1]],"hl":[5]},{"t":"Look at A: only 2 is left. So A is 2. Last one standing.","add":[[1,5,1],[1,7,-1],[1,8,-1],[1,9,-1]],"hl":[5]},{"t":"<b>Clue:</b> C is either 1 or 2. <b>Clue:</b> D is either 1 or 2.","clear":1,"add":[[2,7,-1],[3,7,-1],[4,7,-1],[2,8,-1],[3,8,-1],[4,8,-1]],"hl":[7,8]},{"t":"You don't know which way round. But between them, C and D use up 1 and 2, so no other letter can have them.","add":[[0,5,-1],[1,5,-1],[0,6,-1],[1,6,-1],[0,9,-1],[1,9,-1]],"hl":[0,1]},{"t":"<b>Clue:</b> B's number is bigger than A's. So A can't be the biggest number, and B can't be the smallest.","clear":1,"add":[[4,5,-1],[0,6,-1]]},{"t":"Now say you already know A is 2 or 3.","clear":1,"add":[[0,5,-1],[3,5,-1],[4,5,-1]],"hl":[5]},{"t":"<b>Clue:</b> B is one more than A. So B is 3 or 4.","add":[[0,6,-1],[1,6,-1],[4,6,-1]],"hl":[6]},{"t":"Either A is 3 or B is 3, so C, D and E can't be. That's two clues working together.","add":[[2,7,-1],[2,8,-1],[2,9,-1]],"hl":[2]},{"t":"That's every kind of move. Now let's try a real puzzle.","add":[]}]},"party":{"g":"party","slides":[{"t":"Here's the empty grid. Take the clues one at a time.","add":[]},{"t":"<b>Clue:</b> James got the bike. One ✓, and six ✕s come with it.","add":[[3,4,1],[3,5,-1],[3,6,-1],[3,7,-1],[0,4,-1],[1,4,-1],[2,4,-1]]},{"t":"<b>Clue:</b> Susan didn't get the football. One ✕.","add":[[0,6,-1]]},{"t":"<b>Clue:</b> Of John and Mary, one got the book and the other got the football. So neither got the paint set. And between them they've used up the book and the football, so Susan didn't get the book. That leaves Susan the paint set.","add":[[1,7,-1],[2,7,-1],[0,5,-1],[0,7,1]]},{"t":"<b>Clue:</b> Susan, the child who got the book and the child born on the 7th are three different children. So Susan wasn't born on the 7th, and the book wasn't for the 7th.","add":[[0,8,-1],[5,8,-1]]},{"t":"<b>Clues:</b> John's birthday is a week after Susan's. Mary's is a week after John's. So those three are three weeks in a row, and Susan can't be the 21st or 28th. That leaves her the 14th, and everyone else falls into place.","add":[[0,10,-1],[0,11,-1],[2,8,-1],[2,9,-1],[1,8,-1],[1,11,-1],[0,9,1],[3,8,1],[1,9,-1],[3,9,-1],[1,10,1],[3,10,-1],[3,11,-1],[2,10,-1],[2,11,1]]},{"t":"<b>Clue:</b> The child who got the football has the last birthday of the month. That's the 28th, which is Mary. So Mary got the football, and John the book.","add":[[6,11,1],[2,6,1],[2,5,-1],[1,5,1],[1,6,-1],[6,8,-1],[6,9,-1],[6,10,-1],[4,11,-1],[5,11,-1],[7,11,-1]]},{"t":"James got the bike and his birthday is the 7th, so the bike goes with the 7th. Fill in the rest the same way. <b>Solved!</b>","add":[[4,8,1],[4,9,-1],[4,10,-1],[5,9,-1],[5,10,1],[7,8,-1],[7,9,1],[7,10,-1]],"fast":1}]}};
  const players = {};
  function makePlayer(root) {
    const def = PLAYERS[root.dataset.p], g = PG[def.g], S = def.slides, k = g.cats.length, n = g.cats[0][1].length;
    root.innerHTML = `<div class="pgw"><div class="mg"></div></div><div class="pbar"><i></i></div><div class="pcap" aria-live="polite"></div><div class="pctl"><button data-a="prev" aria-label="Back">‹</button><button data-a="play" class="pplay">▶ Play</button><button data-a="next" aria-label="Next">›</button></div>`;
    const sec = root.closest('section'), clueEls = sec ? [...sec.querySelectorAll('.lclues li')] : [];
    const cup = c => up || Math.max(...g.cats[c][1].map(x => x.length)) <= 3;
    const gridEl = root.querySelector('.mg'), cap = root.querySelector('.pcap'), bar = root.querySelector('.pbar i'), playBtn = root.querySelector('.pplay');
    const colCats = []; for (let c = 1; c < k; c++) colCats.push(c);
    const rowCats = [0]; for (let c = k - 1; c >= 2; c--) rowCats.push(c);
    const longest = Math.max(...g.cats.flatMap(c => c[1].map(x => x.length)));
    const up = longest <= 2, CAT = 14, LAB = up ? 22 : Math.min(76, 12 + longest * 6.2);
    const cols = colCats.length * n, avail = Math.min(root.clientWidth || 340, 560);
    const CS = Math.max(18, Math.min(up ? 48 : 30, Math.floor((avail - CAT - LAB - 6) / cols)));
    gridEl.style.gridTemplateColumns = `${CAT}px ${LAB}px repeat(${cols}, ${CS}px)`;
    gridEl.style.gridTemplateRows = `${CAT}px ${up ? 20 : LAB}px repeat(${rowCats.length * n}, ${CS}px)`;
    const at = (r, c, rs, cs) => `grid-row:${rs ? r + ' / span ' + rs : r};grid-column:${cs ? c + ' / span ' + cs : c}`;
    let h = '';
    colCats.forEach((c, ci) => { h += `<div class="cn" style="${at(1, 3 + ci * n, 0, n)}">${g.cats[c][0]}</div>`; g.cats[c][1].forEach((x, i) => h += `<div class="l col${cup(c) ? ' up' : ''}${i === 0 ? ' g0' : ''}${i === g.cats[c][1].length - 1 ? ' g1' : ''}" style="${at(2, 3 + ci * n + i)};${up ? 'font-size:15px;font-weight:600' : cup(c) ? 'font-weight:600;padding-bottom:4px' : ''}">${x}</div>`); });
    rowCats.forEach((c, ri) => { h += `<div class="cn v" style="${at(3 + ri * n, 1, n, 0)}">${g.cats[c][0]}</div>`; g.cats[c][1].forEach((x, i) => h += `<div class="l row${i === 0 ? ' g0' : ''}${i === g.cats[c][1].length - 1 ? ' g1' : ''}" style="${at(3 + ri * n + i, 2)};${up ? 'font-size:15px;font-weight:600' : ''}">${x}</div>`); });
    const cells = [];
    rowCats.forEach((rc, ri) => colCats.forEach((cc, ci) => {
      if (ri !== 0 && ci >= k - 1 - ri) return;
      for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) {
        const x = rc * n + i, y = cc * n + j;
        cells.push({ x, y, kk: Math.min(x, y) + ',' + Math.max(x, y) });
        h += `<div class="c${j === 0 ? ' bl' : ''}${i === 0 ? ' bt' : ''}${j === n - 1 ? ' br' : ''}${i === n - 1 ? ' bb' : ''}" data-k="${Math.min(x, y)},${Math.max(x, y)}" style="${at(3 + ri * n + i, 3 + ci * n + j)}"></div>`;
      }
    }));
    gridEl.innerHTML = h;
    const cellEl = new Map(); gridEl.querySelectorAll('.c').forEach(el => cellEl.set(el.dataset.k, el));
    const big = up ? ' style="width:70%;height:70%"' : '';
    const cur = new Map();
    const paint = (kk, v, fresh) => { const el = cellEl.get(kk); if (!el) return; if ((cur.get(kk) || 0) !== v) { el.innerHTML = v === 1 ? TICK : v === -1 ? CROSS : ''; el.classList.toggle('yes', v === 1); el.classList.toggle('no', v === -1); cur.set(kk, v); } el.classList.toggle('new', !!fresh); };
    const before = j => { const m = new Map(); let st = j; while (st > 0 && !S[st].clear) st--; for (let q = st; q < j; q++) for (const [a, b, v] of S[q].add) m.set(a + ',' + b, v); if (S[j].clear) m.clear(); return m; };
    let i = 0, playing = false, timers = [];
    const stop = () => { timers.forEach(clearTimeout); timers = []; };
    function show(j) {
      stop(); i = Math.max(0, Math.min(S.length - 1, j));
      const sl = S[i], base = before(i), hl = new Set(sl.hl || []);
      for (const [kk, el] of cellEl) { const v = base.get(kk) || 0; paint(kk, v, false); const [a, b] = kk.split(',').map(Number); el.classList.toggle('hl', hl.has(a) || hl.has(b)); }
      if (!playing) playBtn.textContent = i === S.length - 1 ? '↺ Play again' : '▶ Play';
      clueEls.forEach((li, q) => { li.classList.toggle('on', sl.c === q); li.classList.toggle('used', sl.u != null && q < sl.u && sl.c !== q); });
      cap.innerHTML = sl.t; bar.style.width = (100 * (i + 1) / S.length) + '%';
      const step = sl.add.length ? Math.min(sl.fast ? 45 : 170, 1800 / sl.add.length) : 0;
      sl.add.forEach(([a, b, v], q) => timers.push(setTimeout(() => paint(a + ',' + b, v, true), 250 + q * step)));
      if (playing) timers.push(setTimeout(() => { if (i < S.length - 1) show(i + 1); else setPlay(false); }, 250 + sl.add.length * step + 2200 + sl.t.replace(/<[^>]+>/g, '').length * 42));
    }
    function setPlay(on) { playing = on; playBtn.textContent = on ? '❚❚ Pause' : (i === S.length - 1 ? '↺ Play again' : '▶ Play'); }
    root.querySelector('[data-a=prev]').onclick = () => show(i - 1);
    root.querySelector('[data-a=next]').onclick = () => show(i + 1);
    playBtn.onclick = () => { if (playing) { setPlay(false); stop(); show(i); return; } const restart = i === S.length - 1; setPlay(true); show(restart ? 0 : i + 1 < S.length && i > 0 ? i + 1 : (i === 0 ? 1 : i)); };
    show(0); setPlay(false);
    return { go: j => { setPlay(false); show(j); }, pause: () => { setPlay(false); stop(); } };
  }

  // ---------- toolbar ----------
  $('#undoBtn').onclick = () => { if (!G || !G.undo.length || G.solved) return; const u = G.undo.pop(); G.marks = u.m; G.auto = u.a; G.wrong.clear(); touched(); save(); };
  $('#moreBtn').onclick = () => {
    if (!G) return;
    pop(`<h3>${esc(G.P.title)}</h3><button class="item" id="mRestart">Start this puzzle again</button><button class="item" id="mAnswer">Show the answer</button><button class="item" id="mWs">Make a word search</button><button class="item" id="mHow">How to play</button><button class="item" id="mSet">Settings</button>`);
    $('#mWs').onclick = () => { location.href = 'wordsearch.html'; }; $('#mHow').onclick = () => go('how'); $('#mSet').onclick = openSettings;
    $('#mRestart').onclick = () => { closePop(); pushUndo(); G.marks.clear(); G.auto.clear(); G.wrong.clear(); G.done.clear(); G.solved = false; renderClues(); renderMarks(); save(); };
    $('#mAnswer').onclick = () => { closePop(); pushUndo(); G.marks.clear(); G.auto.clear(); G.wrong.clear();
      const P = G.P, N = P.n * P.k; for (let x = 0; x < N; x++) for (let y = (Math.floor(x / P.n) + 1) * P.n; y < N; y++) setMark(x, y, P.solution[x] === P.solution[y] ? 1 : -1);
      G.solved = true; renderMarks(); save(); };
  };
  let rt; window.addEventListener('resize', () => { clearTimeout(rt); rt = setTimeout(() => { if (G && !$('#puzzle').classList.contains('hidden')) { renderGrid(); renderMarks(); } }, 150); });

  // ---------- pop-ups ----------
  function closePop() { $('#pop').classList.add('hidden'); $('#popc').innerHTML = ''; }
  function pop(html, cls) {
    $('#popc').className = 'card ' + (cls || ''); $('#popc').innerHTML = `<button class="x" aria-label="Close">✕</button>` + html; $('#pop').classList.remove('hidden');
    $('#popc .x').onclick = closePop; $('#popc .x').focus({ preventScroll: true });
  }
  $('#pop').onclick = e => { if (e.target === $('#pop')) closePop(); };
  document.addEventListener('keydown', e => { if (e.key === 'Escape') { closePop(); closeSheet(); } });

  $('#printBtn').onclick = () => {
    if (!G) return;
    pop(`<img class="side" src="${MOMENTS.print}" alt=""><h3>Print</h3><label class="set"><input type="radio" name="pr" ${settings.answers ? '' : 'checked'}> Puzzle only</label><label class="set"><input type="radio" name="pr" id="prA" ${settings.answers ? 'checked' : ''}> Puzzle and answers</label><div class="row"><button class="pri" id="prGo">Print or save as PDF</button></div>`);
    $('#prGo').onclick = () => { settings.answers = $('#prA').checked; saveSettings(); closePop(); printPages(settings.answers); };
  };

  $('#setBtn').onclick = openSettings;
  function openSettings() {
    const seg = (id, now, o) => `<div class="seg" id="${id}">${o.map(([v, l]) => `<button data-v="${v}" class="${v === now ? 'on' : ''}">${l}</button>`).join('')}</div>`;
    pop(`<h3>Settings</h3><h4>Text size</h4>${seg('sText', settings.text, [['normal', 'Normal'], ['large', 'Large'], ['larger', 'Larger']])}<h4>Look</h4>${seg('sLook', settings.look, [['paper', 'Paper'], ['night', 'Night'], ['contrast', 'High contrast']])}
      <label class="set"><input type="checkbox" id="sAuto" ${settings.autoCross ? 'checked' : ''}> A tick crosses off the rest of its row and column</label>
      <label class="set"><input type="checkbox" id="sWrong" ${settings.showWrong ? 'checked' : ''}> Show wrong marks straight away</label>`);
    $('#sText').onclick = e => { if (e.target.dataset.v) { settings.text = e.target.dataset.v; applyLook(); openSettings(); } };
    $('#sLook').onclick = e => { if (e.target.dataset.v) { settings.look = e.target.dataset.v; applyLook(); openSettings(); } };
    $('#sAuto').onchange = e => { settings.autoCross = e.target.checked; saveSettings(); };
    $('#sWrong').onchange = e => { settings.showWrong = e.target.checked; saveSettings(); if (G) { G.wrong.clear(); touched(); } };
  }
  function applyLook() {
    saveSettings(); document.documentElement.dataset.look = settings.look; document.documentElement.dataset.text = settings.text;
    if (G && !$('#puzzle').classList.contains('hidden')) { renderGrid(); renderMarks(); }
  }

  // ---------- change names ----------
  // One-for-one swaps: type over a name or a thing and it changes everywhere in the clues. The puzzle underneath doesn't move.
  // Anything in an order (ages, times, prices) is shown but can't be changed, because the clues count on it.
  const rot13 = s => s.replace(/[a-z]/g, c => String.fromCharCode((c.charCodeAt(0) - 97 + 13) % 26 + 97));
  const RUDE = new Set(rot13('nany nahf nefr nefrubyr nff nffrf nffubyr onyyf onyyfnpx onfgneq oryyraq ovzob ovgpu ovgpurf oybbql oybjwbo obyybpx obyybpxf obzo obare obax obbo obbof obbgl ohttre ohz ohzf ohgg ohggubyr puni pyvg pbpnvar pbpx pbpxf pbaqbz pbba penpx penc penccl phz phag phagf qnza qrnq qrngu qrivy qvpx qvpxurnq qvpxf qvr qvyqb qbat qbhpur qeht qehtf qehax qhzo qlxr rerpgvba snt snttbg sntf snaal sneg snegf sng srpx srypu shpx shpxrq shpxre shpxref shpxvat shpxf shx tnfu travgny travgnyf tvzc tvg tbqqnza tbbx tha tlcb ungr uryy uragnv urebva uvgyre ubr ubrf ubzb ubbxre ubeal uhzc vqvbg wrex wvmm xvxr xvyy xvyyre xabo xabof xhag ynovn yrfob yrmmre ybfre yhfg zrgu zvatr zvatre zbyrfg zbat zbeba zhss zheqre anxrq anmv arteb avttn avttre avttref avccyr avccyrf abo abapr ahqr ahqrf ahgf betnfz betl cnrqb cnxv crpxre crqb crr cravf crei creireg cuhpx cvff cvffrq cvffvat cbb cbbs cbbc cbea cbeab ceng cevpx cevpxf chor chorf chovp chxr chffl dhrre encr encrq encvfg erpghz ergneq fnqvfg fngna fpebgr fpebghz frzra frk frkl funt fuvg fuvgr fuvgf fuvggl fxnax fynt fyntf fyhg fyhgf fzrt fangpu fbq fbqbss fcnfgvp fcnm fcrez fchax fgno fgsh fgbarq fgevccre fghcvq fhpx fhpxf fhvpvqr gnzcba gneg grfgrf grfgvpyr gubat gubg gvg gvgf gvggvrf gvggl gbffre genzc genaal gheq gheqf gjng gjngf htyl intvan incr ihyin jnax jnaxre jnaxref jnaxvat jrr jrrq juber juberf jvyyvrf jvyyl jbt jgs kkk').split(' '));
  const isRude = w => w.toLowerCase().split(/[^a-zà-ÿ]+/).some(x => RUDE.has(x));
  const tidy = w => String(w || '').replace(/[<>]/g, '').replace(/\s+/g, ' ').trim();
  const plain = it => it.say ? String(it.say).replace(/[]/g, '') : it.name;
  // lists a player can change: not the ordering, and not a list that a clue sorts into kinds ("had a hot drink")
  const swappable = (id, P) => {
    const tagged = new Set(P.clues.filter(c => /^(oneOf|noneOf|setOrder|nless|nby)$/.test(c.type)).flatMap(c => (c.cat != null ? [c.cat] : []).concat(c.refs.map(x => Math.floor(x / P.n)))));
    const f = new Set(TH.fillable(TH.byId(id), 4).map(c => c.id));
    return new Set(P.cats.filter((c, i) => f.has(c.id) && !tagged.has(i)).map(c => c.id));
  };
  // the story with the player's words in it: its own sentences, round their words
  function swapTheme(id, P, swap) {
    const base = TH.byId(id); if (!swap) return base;
    const can = swappable(id, P), ids = P.cats.filter(c => can.has(c.id) && swap.words[c.id]).map(c => c.id), names = P.cats.find(c => c.person);
    const t = TH.custom({ base: id, cats: ids, names: names.items.map(i => i.name), words: ids.map(i => P.cats.find(c => c.id === i).items.map(it => it.swapped || it.name)) });
    t.cats = base.cats.map(c => { const x = t.cats.find(x => x.id === c.id); return x ? Object.assign({}, c, x, x.subj ? {} : { subj: c.subj }) : c; }); t.title = base.title;
    return t;
  }
  $('#namesBtn').onclick = () => {
    if (!G) return;
    const P = G.P, can = swappable(G.theme, P);
    const order = [...P.cats.keys()].sort((a, b) => (P.cats[b].person ? 1 : 0) - (P.cats[a].person ? 1 : 0) || (a === 0) - (b === 0));
    pop(`<h3>Change names</h3>${order.map(c => { const cat = P.cats[c], ok = cat.person || can.has(cat.id);
      return `<fieldset><legend>${esc(cat.name)}</legend>${cat.items.map((it, i) => `<input data-c="${c}" data-i="${i}" value="${esc(it.name)}" aria-label="${esc(it.name)}" maxlength="24" autocomplete="off" ${ok ? '' : 'disabled'}>`).join('')}</fieldset>`; }).join('')}
      <p class="bad" id="nBad" aria-live="polite"></p><div class="row"><button class="pri" id="nOk">Done</button>${G.swap ? '<button id="nReset">Put them back</button>' : ''}</div>`);
    $('#nOk').onclick = () => {
      const want = P.cats.map(c => c.items.map(i => i.name)), bad = m => { $('#nBad').textContent = m; };
      $('#popc').querySelectorAll('input:not(:disabled)').forEach(el => { want[el.dataset.c][el.dataset.i] = tidy(el.value) || P.cats[el.dataset.c].items[el.dataset.i].name; });
      const all = want.flat().map(w => w.toLowerCase()), twice = all.find((w, i) => all.indexOf(w) !== i);
      if (twice) return bad(`“${twice}” is in there twice. Everything needs its own name.`);
      for (let c = 0; c < P.k; c++) for (let i = 0; i < P.n; i++) if (want[c][i] !== P.cats[c].items[i].name && isRude(want[c][i])) return bad(`Try a different word instead of “${want[c][i]}”.`);
      swapWords(want); closePop();
    };
    if (G.swap) $('#nReset').onclick = () => { const w = G.swap.was; G.P.cats.forEach((c, i) => { c.items = w[i]; }); G.swap = null; TH.byId(G.theme).text(G.P); afterSwap(); closePop(); };
  };
  function swapWords(want) {
    const P = G.P, swap = G.swap || { was: JSON.parse(JSON.stringify(P.cats.map(c => c.items))), words: {} };
    let changed = false;
    P.cats.forEach((cat, c) => cat.items.forEach((it, i) => {
      let w = want[c][i]; if (w === it.name) return;
      changed = true;
      if (cat.person) { it.name = w; return; }
      swap.words[cat.id] = 1;
      // "a button" becomes "a conker" or "an acorn", and a capital goes unless the story's own word had one
      const was = swap.was[c][i], said = plain(was), def = TH.byId(G.theme).cats.find(d => d.id === cat.id);
      const low = was.say ? /^[a-zà-ÿ]/.test(said.replace(/^(a|an|the|some)\s+/i, '')) : !def.who(was).includes(was.name);
      if (low && !/^[A-Z]{2}/.test(w)) w = w[0].toLowerCase() + w.slice(1);
      if (was.say && !/^(a|an|the|some|my|our|his|her|their)\s/i.test(w)) {
        const art = (said.match(/^(a|an|the|some)\s/i) || [])[1];
        if (/^an?$/i.test(art)) w = (/^[aeiou](?!ni|se|u)/i.test(w) || /^un(?!i)/i.test(w) ? 'an ' : 'a ') + w; else if (art) w = art + ' ' + w;
      }
      const bare = w.replace(/^(a|an|the|some)\s+/i, '');
      it.name = bare[0].toUpperCase() + bare.slice(1); it.say = w; it.swapped = w;
    }));
    if (!changed) return;
    G.swap = swap;
    const t = swapTheme(G.theme, P, swap);
    // things the player didn't touch keep the story's own wording
    P.cats.forEach(cat => { const d = t.cats.find(c => c.id === cat.id); if (!cat.person && swap.words[cat.id]) cat.items = cat.items.map((it, i) => Object.assign({}, it, d.items[i], it.swapped ? { swapped: it.swapped } : {}, { tags: it.tags || [] })); });
    t.text(P); afterSwap();
  }
  function afterSwap() { store.set('gameP', G.P); save(); renderGrid(); renderClues(); renderMarks(); $('#pintro').textContent = G.P.intro; }

  // ---------- start ----------
  let drawn = false;
  function drawLearn() { if (!drawn) { drawn = true; document.querySelectorAll('.lplayer').forEach(el => { players[el.dataset.p] = makePlayer(el); }); } }
  document.querySelectorAll('.lnav a').forEach(a => a.onclick = e => { e.preventDefault(); $(a.getAttribute('href')).scrollIntoView({ behavior: 'smooth' }); });
  applyLook(); route();
  window.SITE = { get G() { return G; }, LIST, STORY, settings, swapWords, swappable, newGame, start }; // for the tests
})();
