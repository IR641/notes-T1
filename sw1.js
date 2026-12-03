// Service worker : charge toujours la dernière version si Internet est disponible,
// sinon utilise la dernière copie enregistrée (utilisation hors connexion).
var CACHE = 'saisie-notes-t1';
self.addEventListener('install', function () { self.skipWaiting(); });
self.addEventListener('activate', function (e) { e.waitUntil(self.clients.claim()); });
self.addEventListener('fetch', function (e) {
  var r = e.request;
  if (r.method !== 'GET' || r.url.indexOf('http') !== 0) return;
  e.respondWith(
    fetch(r.url, { cache: 'no-cache' }).then(function (res) {
      if (res && res.ok) { var cp = res.clone(); caches.open(CACHE).then(function (c) { c.put(r.url, cp); }); }
      return res;
    }).catch(function () {
      return caches.match(r.url).then(function (m) { return m || caches.match(self.registration.scope); });
    })
  );
});
