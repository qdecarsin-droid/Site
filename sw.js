/* Service worker de Checkpoint : le site fonctionne hors ligne après une première visite. */
const CACHE = "checkpoint-v2";
const FILES = [
  "./", "./index.html", "./style.css", "./app.js", "./agent.js", "./data.js",
  "./courses.js", "./courses-new.js", "./courses-plus.js",
  "./logo.svg", "./manifest.webmanifest", "./icons/icon-192.png", "./icons/icon-512.png"
];

self.addEventListener("install", e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES)).then(() => self.skipWaiting()));
});

self.addEventListener("activate", e => {
  e.waitUntil(caches.keys()
    .then(keys => Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k))))
    .then(() => self.clients.claim()));
});

// Fichiers du site : réponse immédiate depuis le cache, mise à jour en arrière-plan.
// Le reste (polices, Spotify, liens externes) passe directement par le réseau.
self.addEventListener("fetch", e => {
  const url = new URL(e.request.url);
  if (e.request.method !== "GET" || url.origin !== location.origin) return;
  e.respondWith(caches.open(CACHE).then(async cache => {
    const cached = await cache.match(e.request, { ignoreSearch: true });
    const network = fetch(e.request).then(res => {
      if (res.ok) cache.put(e.request, res.clone());
      return res;
    }).catch(() => cached);
    return cached || network;
  }));
});
