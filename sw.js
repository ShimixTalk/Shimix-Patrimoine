// Mon patrimoine : ouverture hors connexion.
// Réseau d'abord (toujours la dernière version quand Internet est là), copie en cache en secours.
const CACHE = "patrimoine";
self.addEventListener("install", () => self.skipWaiting());
self.addEventListener("activate", e => e.waitUntil(self.clients.claim()));
self.addEventListener("fetch", e => {
  const u = new URL(e.request.url);
  if (e.request.method !== "GET" || u.origin !== location.origin || u.pathname.endsWith("version.json")) return;
  const key = u.origin + u.pathname; // sans ?v=… pour ne garder qu'une copie
  e.respondWith(
    fetch(u.href, { cache: "no-store" }).then(r => {
      if (r.ok) { const c = r.clone(); caches.open(CACHE).then(x => x.put(key, c)); }
      return r;
    }).catch(() => caches.match(key))
  );
});
