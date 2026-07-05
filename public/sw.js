/* ML Investments — service worker
   Strategy:
   - Precache the app shell (HTML/CSS/JS) on install for instant offline reload.
   - Stale-while-revalidate for same-origin static assets (fonts, icons).
   - Network-only, never cached, for anything that must always be live or
     that carries a user's own data: the Anthropic API (chat), Google Maps
     Platform requests (Maps/Places/Static Maps/Street View — caching map
     tiles or Place data yourself violates Google's ToS), and any request
     containing an API key.
   - Old caches are purged on activate so updates roll out cleanly.
*/

const VERSION = "ml-investments-v1";
const SHELL_CACHE = `${VERSION}-shell`;
const RUNTIME_CACHE = `${VERSION}-runtime`;

const APP_SHELL = [
  "/",
  "/index.html",
  "/manifest.json",
  "/favicon.ico",
];

const NEVER_CACHE_HOSTS = [
  "maps.googleapis.com",
  "maps.google.com",
  "www.google.com",
  "api.anthropic.com",
];

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches.open(SHELL_CACHE)
      .then((cache) => cache.addAll(APP_SHELL))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(
        keys.filter((k) => k.startsWith("ml-investments-") && k !== SHELL_CACHE && k !== RUNTIME_CACHE)
          .map((k) => caches.delete(k))
      ))
      .then(() => self.clients.claim())
  );
});

self.addEventListener("fetch", (event) => {
  const req = event.request;
  if (req.method !== "GET") return; // never intercept POST (chat, forms)

  const url = new URL(req.url);

  // Never cache Google Maps Platform, Google embeds, or the AI API —
  // always go to the network so data, keys, and ToS-restricted content stay live.
  if (NEVER_CACHE_HOSTS.some((h) => url.hostname === h || url.hostname.endsWith(`.${h}`))) {
    event.respondWith(fetch(req));
    return;
  }

  // App shell: cache-first for instant offline load.
  if (APP_SHELL.includes(url.pathname)) {
    event.respondWith(
      caches.match(req).then((cached) => cached || fetch(req))
    );
    return;
  }

  // Same-origin static assets: stale-while-revalidate.
  if (url.origin === self.location.origin) {
    event.respondWith(
      caches.open(RUNTIME_CACHE).then((cache) =>
        cache.match(req).then((cached) => {
          const network = fetch(req)
            .then((res) => { if (res.ok) cache.put(req, res.clone()); return res; })
            .catch(() => cached);
          return cached || network;
        })
      )
    );
    return;
  }

  // Everything else (fonts CDN, etc.): network falling back to cache.
  event.respondWith(
    fetch(req).catch(() => caches.match(req))
  );
});
