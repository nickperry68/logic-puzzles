/* Idea dice for the word search maker ("Stuck for an idea?"). 2 Dec 2026.
   Loaded only when a child asks for it. The dice never supply words: they only suggest a subject. No AI, nothing leaves the device.
   How the dice work is copied from Nick's Parlor Dice: the result is chosen first, then each dice lifts, spins and settles on
   the chosen face (so every roll is equally likely), and every face is painted on a canvas. Drag-to-turn is new here.
   three.min.js beside this file is three.js (MIT licence, Copyright 2010-2023 Three.js Authors).

   Rules for a dice set (project doc claude/word-search-maker-notes.md): every roll must make sense; people only appear in a set
   whose other dice are all neutral; British spelling; words a child can read. */
(() => {
  'use strict';
  const cap = s => s.charAt(0).toUpperCase() + s.slice(1);
  const SETS = [
    { id: 'everyday', name: 'Everyday', tex: 'ivory', ink: '#1d2a3a', flat: '#eee3c8',
      dice: [['I love', 'very big', 'funny', 'smelly', 'noisy', 'tiny'],
             ['animals', 'foods', 'places', 'things at home', 'things at school', 'things in the garden']],
      line: (v, d) => v[0] < 1 ? `${d[1][v[1]]} ${d[0][v[0]]}` : `${d[0][v[0]]} ${d[1][v[1]]}` },
    { id: 'thanme', name: 'Than me', tex: 'duckegg', ink: '#1a110b', flat: '#a9c9c8',
      dice: [['animals', 'people', 'things at home', 'things outside', 'things with wheels', 'characters in stories'],
             ['bigger than me', 'smaller than me', 'older than me', 'younger than me', 'faster than me', 'louder than me']],
      line: (v, d) => `${d[0][v[0]]} ${d[1][v[1]]}` },
    { id: 'world', name: 'The world', tex: 'walnut', ink: '#fbf1da', flat: '#6a4a30',
      dice: [['animals from', 'foods from', 'hot or cold places in', "things you'd see in", "things you'd pack for", 'countries in'],
             ['Africa', 'Asia', 'Europe', 'North America', 'South America', 'Oceania']],
      line: (v, d) => `${d[0][v[0]]} ${d[1][v[1]]}` },
    { id: 'story', name: 'Story', tex: 'ebony', ink: '#fbf1da', flat: '#2b2521',
      dice: [['cat', 'dog', 'dragon', 'pirate', 'robot', 'fairy'],
             ['in a castle', 'in the forest', 'in space', 'under the sea', 'in a cave', 'at school']],
      line: (v, d) => `A ${d[0][v[0]]} ${d[1][v[1]]}`, note: 'Which words are in this story?' },
    // history: "Ways to travel when Grandma was little"
    { id: 'longago', name: 'Long ago', tex: 'driftwood', ink: '#1d2a3a', flat: '#b6b1ae',
      dice: [['toys', 'homes', 'ways to travel', 'things in a kitchen', 'things at school', 'clothes'],
             ['in castle times', 'in Victorian times', 'when Grandma was little', 'today', 'in the future', 'long ago']],
      line: (v, d) => `${d[0][v[0]]} ${d[1][v[1]]}` },
    // seasons and weather: "Things you wear when it snows"
    { id: 'seasons', name: 'Seasons', tex: 'jade', ink: '#fbf1da', flat: '#365548',
      dice: [['things you wear', 'things you do', 'things you eat', 'things you see', 'animals you see', 'games you play'],
             ['in spring', 'in summer', 'in autumn', 'in winter', 'when it rains', 'when it snows']],
      line: (v, d) => `${d[0][v[0]]} ${d[1][v[1]]}` },
    // position words: "Hiding under a bridge"
    { id: 'hide', name: 'Hide and seek', tex: 'ruby', ink: '#fbf1da', flat: '#860e18',
      dice: [['under', 'on top of', 'behind', 'beside', 'in front of', 'near'],
             ['a bridge', 'a tree', 'a big rock', 'a shed', 'a castle', 'a hill']],
      line: (v, d) => `Hiding ${d[0][v[0]]} ${d[1][v[1]]}` },
    // something kind to do for someone: "A picnic for Grandma"
    { id: 'forsomeone', name: 'For someone', tex: 'marble', ink: '#1d2a3a', flat: '#e0e0e4',
      dice: [['a present for', 'a picnic for', 'a party for', 'a den for', 'a surprise for', 'a holiday for'],
             ['Grandma', 'Granddad', 'a baby', 'my best friend', 'my teacher', 'a dragon']],
      line: (v, d) => `${d[0][v[0]]} ${d[1][v[1]]}` },
  ];
  const $ = id => document.getElementById(id);
  const STILL = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const rnd = (a, b) => a + Math.random() * (b - a);
  const face6 = () => Math.floor(Math.random() * 6);
  const DATA = () => window.WSDICE_DATA || null;
  const FONT = '"WS Andika", sans-serif';

  let api = null, cur = SETS[0], vals = null, rolling = false, G = null, open = false;
  const mem = {};   // the last roll of each set, for this visit
  const lineOf = () => vals ? cap(cur.line(vals, cur.dice)) : '';

  // ---------- painting a face ----------
  // the biggest type that fits the words on one, two or three lines
  function fitText(x, text, maxW, maxH) {
    const w = text.split(' '), n = w.length, splits = [[w.join(' ')]];
    for (let i = 1; i < n; i++) splits.push([w.slice(0, i).join(' '), w.slice(i).join(' ')]);
    for (let i = 1; i < n; i++) for (let j = i + 1; j < n; j++) splits.push([w.slice(0, i).join(' '), w.slice(i, j).join(' '), w.slice(j).join(' ')]);
    for (let px = 136; px >= 36; px -= 4) {
      x.font = `700 ${px}px ${FONT}`; const lh = px * 1.1;
      let best = null;
      for (const s of splits) {
        if (s.length * lh > maxH) continue;
        const wd = Math.max(...s.map(t => x.measureText(t).width));
        if (wd <= maxW && (!best || s.length < best.lines.length || (s.length === best.lines.length && wd < best.wd))) best = { lines: s, wd };
      }
      if (best) return { lines: best.lines, px, lh };
    }
    return { lines: [text], px: 36, lh: 40 };
  }
  function faceCanvas(set, text, img, seed, mirror) {
    const N = 512, cv = document.createElement('canvas'); cv.width = cv.height = N; const x = cv.getContext('2d');
    if (img && img.width) { const s = Math.min(img.width, img.height) * .5, ox = (seed * .37 % 1) * (img.width - s), oy = (seed * .61 % 1) * (img.height - s); x.drawImage(img, ox, oy, s, s, 0, 0, N, N); }
    else { x.fillStyle = set.flat; x.fillRect(0, 0, N, N); }
    if (mirror) { x.translate(N, 0); x.scale(-1, 1); }
    const L = fitText(x, text, N * .8, N * .76);
    x.font = `700 ${L.px}px ${FONT}`; x.fillStyle = set.ink; x.textAlign = 'center'; x.textBaseline = 'middle'; x.globalAlpha = .95;
    const light = set.ink.charAt(1) > '9';   // cream words on a dark dice get a dark edge, so they stand off the wood grain
    L.lines.forEach((t, i) => { const ty = N / 2 + (i - (L.lines.length - 1) / 2) * L.lh + L.px * .04;
      if (light) { x.lineJoin = 'round'; x.lineWidth = L.px * .13; x.strokeStyle = 'rgba(24, 12, 4, .55)'; x.strokeText(t, N / 2, ty); }
      x.fillText(t, N / 2, ty); });
    return cv;
  }
  const imgs = {};
  const texImg = id => imgs[id] || (imgs[id] = new Promise(res => {
    const d = DATA(); if (!d || !d.tex[id]) return res(null);
    const im = new Image(); im.onload = () => res(im); im.onerror = () => res(null); im.src = d.tex[id];
  }));

  // ---------- the 3D dice ----------
  function make3D() {
    const T = window.THREE, D = DATA(), canvas = $('wdCanvas');
    if (!T || !D || !canvas) return null;
    let renderer;
    try { renderer = new T.WebGLRenderer({ canvas, antialias: true, alpha: true }); } catch (e) { return null; }
    renderer.setPixelRatio(Math.min(devicePixelRatio || 1, 2));
    renderer.shadowMap.enabled = true; renderer.shadowMap.type = T.PCFSoftShadowMap;
    renderer.toneMapping = T.ACESFilmicToneMapping; renderer.toneMappingExposure = 1.0; renderer.outputColorSpace = T.SRGBColorSpace;
    const scene = new T.Scene(), camera = new T.PerspectiveCamera(26, 2, .1, 100);
    // soft room light to reflect in the dice (no felt, no gold: this is the cream page)
    { const pm = new T.PMREMGenerator(renderer), es = new T.Scene();
      es.add(new T.Mesh(new T.BoxGeometry(20, 20, 20), new T.MeshBasicMaterial({ color: 0x6b6558, side: T.BackSide })));
      const lp = (x, y, z, w, h, r, g, b) => { const m = new T.MeshBasicMaterial({ side: T.DoubleSide }); m.color.setRGB(r, g, b); const q = new T.Mesh(new T.PlaneGeometry(w, h), m); q.position.set(x, y, z); q.lookAt(0, 0, 0); es.add(q); };
      lp(0, 9.5, 0, 9, 9, 3, 2.9, 2.7); lp(-9.5, 4, 4, 5, 6, 1.6, 1.4, 1.1); lp(8, 3, -6, 4, 4, .7, .8, 1); lp(0, 2, 9.5, 10, 3, .9, .9, .8);
      scene.environment = pm.fromScene(es, .04).texture; }
    scene.add(new T.HemisphereLight(0xfff4e0, 0xcfc4ad, .6));
    const sun = new T.DirectionalLight(0xfff0dc, 2.0); sun.position.set(-4, 11, 5); sun.castShadow = true;
    sun.shadow.mapSize.set(1024, 1024); Object.assign(sun.shadow.camera, { left: -9, right: 9, top: 7, bottom: -7, near: 1, far: 30 }); sun.shadow.bias = -.0005; scene.add(sun);
    const ground = new T.Mesh(new T.PlaneGeometry(60, 30), new T.ShadowMaterial({ opacity: .26 }));
    ground.rotation.x = -Math.PI / 2; ground.receiveShadow = true; scene.add(ground);

    // the blank dice: its first six parts are the six faces (they keep their own picture co-ordinates), the rest is the body
    const BLANK = (() => {
      const bin = Uint8Array.from(atob(D.glb), ch => ch.charCodeAt(0)), dv = new DataView(bin.buffer);
      const jl = dv.getUint32(12, true), json = JSON.parse(new TextDecoder().decode(bin.subarray(20, 20 + jl)));
      const bo = 20 + jl, bl = dv.getUint32(bo, true), B = bin.buffer.slice(bo + 8, bo + 8 + bl);
      const acc = i => { const a = json.accessors[i], bv = json.bufferViews[a.bufferView], n = { SCALAR: 1, VEC2: 2, VEC3: 3, VEC4: 4 }[a.type];
        const A = a.componentType === 5126 ? Float32Array : a.componentType === 5125 ? Uint32Array : Uint16Array; return new A(B, (bv.byteOffset || 0) + (a.byteOffset || 0), a.count * n); };
      return json.meshes[0].primitives.map(p => {
        const g = new T.BufferGeometry();
        g.setAttribute('position', new T.BufferAttribute(acc(p.attributes.POSITION), 3));
        g.setAttribute('normal', new T.BufferAttribute(acc(p.attributes.NORMAL), 3));
        if (p.material < 6) g.setAttribute('uv', new T.BufferAttribute(acc(p.attributes.TEXCOORD_0), 2));
        else { const P = g.attributes.position.array, N = g.attributes.normal.array, uv = new Float32Array(P.length / 3 * 2);
          for (let i = 0; i < P.length / 3; i++) { const ax = Math.abs(N[i * 3]), ay = Math.abs(N[i * 3 + 1]), az = Math.abs(N[i * 3 + 2]); let u, v;
            if (ax >= ay && ax >= az) { u = P[i * 3 + 2]; v = P[i * 3 + 1]; } else if (ay >= az) { u = P[i * 3]; v = P[i * 3 + 2]; } else { u = P[i * 3]; v = P[i * 3 + 1]; }
            uv[i * 2] = u * .5 + .5 + (ax >= ay && ax >= az ? .31 : ay >= az ? .57 : 0); uv[i * 2 + 1] = v * .5 + .5 + (ay > ax && ay >= az ? .43 : 0); }
          g.setAttribute('uv', new T.BufferAttribute(uv, 2)); }
        if (p.indices != null) g.setIndex(new T.BufferAttribute(acc(p.indices), 1));
        return { g, m: p.material };
      });
    })();
    // each face's outward direction, which way is up on its picture, and whether it is mirrored
    const FACEINFO = BLANK.slice(0, 6).map(({ g }) => {
      const P = g.attributes.position.array, U = g.attributes.uv.array, k = P.length / 3;
      const n = new T.Vector3(...g.attributes.normal.array.slice(0, 3)).normalize(), c = new T.Vector3(), du = new T.Vector3(), dv = new T.Vector3();
      for (let i = 0; i < k; i++) c.add(new T.Vector3(P[i * 3], P[i * 3 + 1], P[i * 3 + 2])); c.divideScalar(k);
      for (let i = 0; i < k; i++) { const p = new T.Vector3(P[i * 3], P[i * 3 + 1], P[i * 3 + 2]).sub(c); du.addScaledVector(p, U[i * 2] - .5); dv.addScaledVector(p, U[i * 2 + 1] - .5); }
      du.normalize(); dv.normalize(); const mirror = du.dot(new T.Vector3().crossVectors(dv, n)) < 0;
      // the faces lie along the axes: snap to them, so a landed dice sits exactly square
      const snap = v => { const a = [Math.abs(v.x), Math.abs(v.y), Math.abs(v.z)], k = a.indexOf(Math.max(...a)), c = [0, 0, 0]; c[k] = Math.sign(v.getComponent(k)); return v.set(c[0], c[1], c[2]); };
      snap(n); dv.addScaledVector(n, -dv.dot(n)); snap(dv); return { n, up: dv, mirror };
    });
    const basisQuat = (fi, toN, toUp) => { const f = FACEINFO[fi];
      const src = new T.Matrix4().makeBasis(new T.Vector3().crossVectors(f.up, f.n), f.up, f.n);
      const dst = new T.Matrix4().makeBasis(new T.Vector3().crossVectors(toUp, toN), toUp, toN);
      return new T.Quaternion().setFromRotationMatrix(dst.multiply(src.invert())); };
    const Y = new T.Vector3(0, 1, 0), X = new T.Vector3(1, 0, 0);
    const UPQ = [0, 1, 2, 3, 4, 5].map(k => basisQuat(k, Y, new T.Vector3(0, 0, -1)));   // face up, word upright for the reader
    let HH = 1; { const b = new T.Box3(); BLANK.forEach(p => { p.g.computeBoundingBox(); b.union(p.g.boundingBox); }); HH = (b.max.y - b.min.y) / 2; }
    const SP = HH * 3.6, FLOAT = HH * .55;
    const TILT = new T.Quaternion().setFromEuler(new T.Euler(-.5, .62, .14));

    let dice = [], bodyMat = null, token = 0, pending = null, running = false, last = 0;
    const homeX = (i, n) => (i - (n - 1) / 2) * SP;
    function fit() {
      const w = canvas.clientWidth, h = canvas.clientHeight; if (!w || !h) return;
      renderer.setSize(w, h, false); camera.aspect = w / h;
      const n = Math.max(2, dice.length), vw = n * SP + HH * .9, vd = HH * 4.3, t = Math.tan(camera.fov * Math.PI / 360);
      const d = Math.max(vd / (2 * t), vw / (2 * t * camera.aspect)), el = 60 * Math.PI / 180;
      camera.position.set(0, Math.sin(el) * d + HH, Math.cos(el) * d); camera.lookAt(0, HH * 1.05, 0); camera.updateProjectionMatrix();
    }
    function clear() {
      dice.forEach(d => { scene.remove(d.g); d.mats.forEach(m => { if (m.map) m.map.dispose(); m.dispose(); }); });
      dice = []; if (bodyMat) { if (bodyMat.map) bodyMat.map.dispose(); bodyMat.dispose(); bodyMat = null; }
    }
    // put a set on the table: turning in the air when it has not been rolled, or lying on its last roll
    async function setDice(set, v) {
      const my = ++token; pending = null;
      const img = await texImg(set.tex);
      try { if (document.fonts && document.fonts.load) await document.fonts.load(`700 80px ${FONT}`); } catch (e) { }
      if (my !== token) return;
      clear();
      const pm = () => new T.MeshPhysicalMaterial({ color: 0xffffff, roughness: .5, clearcoat: .3, clearcoatRoughness: .45, envMapIntensity: .75 });
      bodyMat = pm();
      if (img) { const t = new T.Texture(img); t.colorSpace = T.SRGBColorSpace; t.wrapS = t.wrapT = T.RepeatWrapping; t.center.set(.5, .5); t.repeat.set(.6, .6); t.offset.set(.3, .6); t.needsUpdate = true; bodyMat.map = t; bodyMat.bumpMap = t; bodyMat.bumpScale = .35; }
      else bodyMat.color.set(set.flat);
      const n = set.dice.length;
      set.dice.forEach((faces, i) => {
        const g = new T.Group(), mats = faces.map((text, k) => { const m = pm(), t = new T.CanvasTexture(faceCanvas(set, text, img, i * 2.3 + k * 1.7 + .4, FACEINFO[k].mirror)); t.colorSpace = T.SRGBColorSpace; t.anisotropy = 8; m.map = t; return m; });
        BLANK.forEach((p, k) => { const m = new T.Mesh(p.g, k < 6 ? mats[k] : bodyMat); m.castShadow = true; g.add(m); });
        const d = { g, mats, mode: 'look', anim: null, drag: false, w: new T.Vector3(), wt: new T.Vector3(0, STILL ? 0 : (i % 2 ? -.5 : .5), 0) };
        d.w.copy(d.wt);
        if (v) { d.mode = 'land'; g.position.set(homeX(i, n), HH, 0); g.quaternion.copy(UPQ[v[i]]); }
        else { g.position.set(homeX(i, n), HH + FLOAT, 0); g.quaternion.copy(TILT).premultiply(new T.Quaternion().setFromAxisAngle(Y, i * 1.3)); }
        scene.add(g); dice.push(d);
      });
      fit(); renderer.render(scene, camera);
    }
    const hop = t => t < .42 ? 1.5 * Math.sin(Math.PI * t / .42) : t < .72 ? .42 * Math.sin(Math.PI * (t - .42) / .3) : t < .88 ? .1 * Math.sin(Math.PI * (t - .72) / .16) : 0;
    const tq = new T.Quaternion(), sq = new T.Quaternion(), ax = new T.Vector3();
    function tick(now) {
      if (!running) return;
      const dt = Math.min(.05, (now - last) / 1000); last = now;
      for (const d of dice) {
        const a = d.anim;
        if (a) {
          let t = (now - a.t0) / a.dur; if (t < 0) continue; if (t > 1) t = 1;
          const e = 1 - Math.pow(1 - t, 3);
          d.g.position.lerpVectors(a.p0, a.p1, e); d.g.position.y = HH + hop(t) * HH * .85 + (1 - e) * (a.p0.y - HH);
          tq.slerpQuaternions(a.q0, a.q1, e); sq.setFromAxisAngle(a.axis, (1 - e) * a.spin); d.g.quaternion.copy(sq.multiply(tq));
          if (t === 1) { d.anim = null; d.mode = 'land'; }
        } else if (d.mode === 'look') {
          d.g.position.y += (HH + FLOAT - d.g.position.y) * Math.min(1, dt * 7);
          if (!d.drag) {   // let go: drift back to turning slowly
            d.w.lerp(d.wt, 1 - Math.exp(-dt / .9));
            const ang = d.w.length() * dt; if (ang > 1e-6) { sq.setFromAxisAngle(ax.copy(d.w).normalize(), ang); d.g.quaternion.premultiply(sq); }
          }
        }
      }
      renderer.render(scene, camera);
      if (pending && dice.every(d => !d.anim)) { const p = pending; pending = null; p(); }
      requestAnimationFrame(tick);
    }
    function roll(idxs, v) {
      return new Promise(res => {
        const n = dice.length, now = performance.now();
        for (const i of idxs) {
          const d = dice[i]; if (!d) continue;
          const p1 = new T.Vector3(homeX(i, n) + rnd(-.08, .08) * HH, HH, rnd(-.12, .12) * HH);
          const q1 = new T.Quaternion().setFromAxisAngle(Y, rnd(-.02, .02)).multiply(UPQ[v[i]]);   // square-on, so the top face reads cleanly
          d.drag = false;
          if (STILL) { d.g.position.copy(p1); d.g.quaternion.copy(q1); d.mode = 'land'; d.anim = null; continue; }
          d.anim = { t0: now + rnd(0, 110), dur: rnd(760, 1020), p0: d.g.position.clone(), p1, q0: d.g.quaternion.clone(), q1,
            axis: new T.Vector3(rnd(-1, 1), rnd(-.25, .25), rnd(-1, 1)).normalize(), spin: rnd(1.6, 2.6) * Math.PI * 2 };
        }
        pending = res;
      });
    }
    // tap a dice to roll it; drag a dice to turn it round and see every face
    function pickDie(cx, cy) {
      const r = canvas.getBoundingClientRect(), v = new T.Vector3(); let best = -1, bd = 1e9;
      dice.forEach((d, i) => { v.copy(d.g.position).project(camera); const dd = Math.hypot(r.left + (v.x + 1) / 2 * r.width - cx, (r.top + (1 - v.y) / 2 * r.height - cy) * .6); if (dd < bd) { bd = dd; best = i; } });
      return bd < r.width / (Math.max(2, dice.length) * 1.7) ? best : -1;
    }
    let P = null;
    canvas.addEventListener('pointerdown', e => {
      if (canvas.closest('.typing')) { const ta = $('wsWords'); if (ta) ta.blur(); return; }
      if (rolling) return;
      const i = pickDie(e.clientX, e.clientY); if (i < 0) return;
      e.preventDefault();
      P = { i, x0: e.clientX, y0: e.clientY, x: e.clientX, y: e.clientY, t: performance.now(), moved: false };
      try { canvas.setPointerCapture(e.pointerId); } catch (x) { }
    });
    canvas.addEventListener('pointermove', e => {
      if (!P) return; const d = dice[P.i]; if (!d) return;
      if (!P.moved) { if (Math.hypot(e.clientX - P.x0, e.clientY - P.y0) < 7) return; P.moved = true; d.mode = 'look'; d.drag = true; canvas.classList.add('grab'); }
      const now = performance.now(), dtm = Math.max(.008, (now - P.t) / 1000), K = 3.4 / Math.max(120, canvas.clientHeight);
      const rx = (e.clientY - P.y) * K, ry = (e.clientX - P.x) * K;
      sq.setFromAxisAngle(Y, ry); d.g.quaternion.premultiply(sq); sq.setFromAxisAngle(X, rx); d.g.quaternion.premultiply(sq);
      ax.set(rx / dtm, ry / dtm, 0); if (ax.length() > 12) ax.setLength(12); d.w.lerp(ax, .5);
      P.x = e.clientX; P.y = e.clientY; P.t = now;
    });
    const end = e => {
      if (!P) return; const p = P, d = dice[p.i]; P = null; canvas.classList.remove('grab');
      if (d) d.drag = false;
      if (d && p.moved && performance.now() - p.t > 120) d.w.set(0, 0, 0);   // held still before letting go: no flick
      if (!p.moved && e.type === 'pointerup') rollNow(vals ? [p.i] : null);
    };
    canvas.addEventListener('pointerup', end); canvas.addEventListener('pointercancel', end);
    if (window.ResizeObserver) new ResizeObserver(fit).observe(canvas); else window.addEventListener('resize', fit);
    return { setDice, roll,
      run(on) { if (on && !running) { running = true; last = performance.now(); fit(); requestAnimationFrame(tick); } else if (!on) running = false; },
      debug: () => ({ n: dice.length, modes: dice.map(d => d.mode), q: dice.map(d => d.g.quaternion.toArray()), up: dice.map(d => FACEINFO.map(f => f.n.clone().applyQuaternion(d.g.quaternion).y).reduce((b, y, k, a) => y > a[b] ? k : b, 0)) }) };
  }

  // ---------- flat dice, for a device that cannot draw the 3D ones ----------
  const flat = {
    setDice(set, v) {
      const box = $('wdFlat'), d = DATA(); box.innerHTML = '';
      set.dice.forEach((faces, i) => {
        const b = document.createElement('button'); b.className = 'wdflatdie'; b.style.color = set.ink; b.style.backgroundColor = set.flat;
        if (d && d.tex[set.tex]) b.style.backgroundImage = `url(${d.tex[set.tex]})`;
        b.textContent = v ? faces[v[i]] : faces[0]; b.onclick = () => rollNow(vals ? [i] : null); box.appendChild(b);
      });
      return Promise.resolve();
    },
    roll(idxs, v) {
      const els = [...$('wdFlat').children];
      return new Promise(res => {
        let n = STILL ? 0 : 7;
        const step = () => { for (const i of idxs) if (els[i]) els[i].textContent = n > 0 ? cur.dice[i][face6()] : cur.dice[i][v[i]]; if (n-- > 0) setTimeout(step, 90); else res(); };
        step();
      });
    },
    run() { },
  };

  // ---------- the panel ----------
  function ivy(spin) {
    const im = $('wdIvy'); if (!im) return;
    im.src = spin ? 'dice/ivy-curled.jpg' : 'dice/ivy-standing.jpg'; im.classList.toggle('spin', !!spin && !STILL);
  }
  function showLine() {
    $('wdLine').textContent = lineOf(); $('wdLine').classList.remove('dim');
    $('wdNote').textContent = vals && cur.note ? cur.note : '';
  }
  function tray() {
    const d = DATA(), box = $('wdTray'); box.innerHTML = '';
    for (const s of SETS) {
      const b = document.createElement('button'); b.dataset.s = s.id; b.className = s.id === cur.id ? 'on' : ''; b.setAttribute('aria-pressed', s.id === cur.id);
      const sw = s.dice.map(() => `<i style="background-color:${s.flat}${d && d.tex[s.tex] ? `;background-image:url(${d.tex[s.tex]})` : ''}"></i>`).join('');
      b.innerHTML = `<span>${sw}</span>${s.name}`; b.onclick = () => choose(s.id); box.appendChild(b);
    }
  }
  function choose(id) {
    if (rolling || id === cur.id) return;
    cur = SETS.find(s => s.id === id) || SETS[0]; vals = mem[cur.id] || null;
    api.save({ set: cur.id, vals }); tray(); showLine(); (G || flat).setDice(cur, vals);
  }
  function rollNow(idxs) {
    if (rolling) return;
    if (!vals || !idxs) { vals = cur.dice.map(() => 0); idxs = cur.dice.map((_, i) => i); }
    else vals = vals.slice();
    for (const i of idxs) vals[i] = face6();   // chosen here, so every face is equally likely
    rolling = true; $('wdLine').classList.add('dim');
    const v = vals, set = cur;
    (G || flat).roll(idxs, v).then(() => {
      rolling = false;
      if (set !== cur) return;
      mem[cur.id] = v; showLine(); api.save({ set: cur.id, vals: v }); api.head(lineOf());
    });
  }

  window.WSDice = {
    SETS,
    start(a) {
      api = a; const sv = a.saved || {};
      cur = SETS.find(s => s.id === sv.set) || SETS[0];
      vals = Array.isArray(sv.vals) && sv.vals.length === cur.dice.length && sv.vals.every(v => v >= 0 && v < 6) ? sv.vals : null;
      if (vals) mem[cur.id] = vals;
      G = make3D();
      $('wsDice').classList.toggle('flat', !G);
      $('wdRoll').onclick = () => rollNow(null);
      const im = $('wdIvy'); if (im) { im.onerror = () => { im.style.visibility = 'hidden'; }; new Image().src = 'dice/ivy-curled.jpg';
        let curl = 0; im.onclick = () => { if (curl) return; ivy(true); curl = setTimeout(() => { curl = 0; ivy(false); }, 1100); }; }
      const ta = $('wsWords'), narrow = matchMedia('(max-width: 700px)');
      // on a phone the dice shrink to a strip while the child types; tap the strip to bring them back
      let grow = 0;
      ta.addEventListener('focus', () => { clearTimeout(grow); if (open && narrow.matches) $('wsDice').classList.add('typing'); });
      ta.addEventListener('blur', () => { clearTimeout(grow); grow = setTimeout(() => $('wsDice').classList.remove('typing'), 350); });
      tray(); ivy(false); showLine();
      (G || flat).setDice(cur, vals);
      this.open();
    },
    open() { open = true; (G || flat).run(true); },
    close() { open = false; (G || flat).run(false); $('wsDice').classList.remove('typing'); },
    debug: () => ({ set: cur.id, vals, line: lineOf(), flat: !G, g: G && G.debug() }),
  };
})();
