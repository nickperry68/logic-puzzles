const CACHE = 'logic-puzzles-v67';
const FILES = ['./', './index.html', './wordsearch.html', './dice/dice.js', './dice/three.min.js', './dice/dice-data.js', './dice/ivy-standing.jpg', './dice/ivy-curled.jpg', './engine/engine.js', './engine/themes.js', './engine/pack2.js', './engine/pack3.js', './engine/pack4.js', './engine/pack5.js', './engine/pack6.js', './engine/pack7.js', './engine/pack8.js', './engine/pack9.js', './engine/pack10.js', './engine/pack11.js', './engine/pack12.js', './engine/pack13.js', './engine/pack14.js', './engine/pack15.js', './engine/pack16.js', './engine/pack17.js', './engine/pack18.js', './engine/pack19.js', './engine/pack20.js', './engine/pack21.js', './engine/bank.js', './engine/bank-big.js', './manifest.webmanifest', './icon.svg'];
self.addEventListener('install', e => e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES)).then(() => self.skipWaiting())));
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k.startsWith('logic-puzzles-') && k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim())));
// network first, so updates show up; fall back to cache offline
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET') return;
  e.respondWith(fetch(e.request).then(r => { const copy = r.clone(); caches.open(CACHE).then(c => c.put(e.request, copy)); return r; }).catch(() => caches.match(e.request)));
});
