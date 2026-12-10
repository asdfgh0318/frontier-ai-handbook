/* Frontier AI Handbook: service worker. Makes the handbook installable and readable offline.
   Same-origin files: answer from cache at once, refresh the cache in the background.
   Bump VERSION to drop old caches. */
var VERSION = 'v3';
var CACHE = 'handbook-' + VERSION;
var CORE = ['./', 'index.html', 'review.html', 'learn.html', 'manifest.webmanifest', 'assets/style.css', 'assets/core.js',
  'assets/map.js', 'assets/viz.js', 'assets/lesson.js', 'assets/chapter.js', 'assets/home.js', 'assets/review.js',
  'assets/icon-192.png',
  'data/map-foundations.js', 'data/map-training.js', 'data/map-compression.js',
  'data/map-inference.js', 'data/map-harness.js', 'data/map-compute.js'];

function addEach(cache, urls) {
  return Promise.all(urls.map(function (u) {
    return fetch(u, { cache: 'no-cache' }).then(function (r) { if (r.ok) return cache.put(u, r); }).catch(function () {});
  }));
}
self.addEventListener('install', function (e) {
  e.waitUntil(caches.open(CACHE).then(function (c) { return addEach(c, CORE); }).then(function () { return self.skipWaiting(); }));
});
self.addEventListener('activate', function (e) {
  e.waitUntil(caches.keys().then(function (keys) {
    return Promise.all(keys.filter(function (k) { return k.indexOf('handbook-') === 0 && k !== CACHE; }).map(function (k) { return caches.delete(k); }));
  }).then(function () { return self.clients.claim(); }));
});
// the page sends the list of chapters so that all of them are available offline
self.addEventListener('message', function (e) {
  if (e.data && e.data.type === 'precache' && Array.isArray(e.data.urls)) {
    e.waitUntil(caches.open(CACHE).then(function (c) { return addEach(c, e.data.urls); }).then(function () {
      if (e.source) e.source.postMessage({ type: 'precached', count: e.data.urls.length });
    }));
  }
});
self.addEventListener('fetch', function (e) {
  var req = e.request;
  if (req.method !== 'GET') return;
  var url = new URL(req.url);
  var fonts = url.hostname === 'fonts.googleapis.com' || url.hostname === 'fonts.gstatic.com';
  if (url.origin !== self.location.origin && !fonts) return;
  e.respondWith(caches.open(CACHE).then(function (cache) {
    return cache.match(req, { ignoreSearch: url.origin === self.location.origin }).then(function (hit) {
      var fresh = fetch(req).then(function (res) {
        if (res && (res.ok || res.type === 'opaque')) cache.put(req, res.clone());
        return res;
      });
      if (hit) { fresh.catch(function () {}); return hit; }
      return fresh.catch(function () {
        if (req.mode === 'navigate') return cache.match('index.html');
        return new Response('', { status: 504, statusText: 'Offline' });
      });
    });
  }));
});
