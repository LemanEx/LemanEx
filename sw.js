// Service worker minimal : met l'app en cache pour qu'elle s'ouvre même hors-ligne.
// Change le numéro de VERSION à chaque mise à jour pour forcer le rafraîchissement.
const VERSION = "v22";
const FILES = ["./","index.html","data.js","manifest.webmanifest","icons/icon-192.png","icons/icon-512.png"];
self.addEventListener("install", e => { e.waitUntil(caches.open(VERSION).then(c => c.addAll(FILES))); self.skipWaiting(); });
self.addEventListener("activate", e => { e.waitUntil(caches.keys().then(k => Promise.all(k.filter(x => x !== VERSION).map(x => caches.delete(x))))); self.clients.claim(); });
self.addEventListener("fetch", e => {
  // réseau d'abord (toujours à jour), cache en secours
  e.respondWith(fetch(e.request,{cache:"no-cache"}).catch(() => caches.match(e.request)));
});
