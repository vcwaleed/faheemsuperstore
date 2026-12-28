/* Faheem Super Store service worker.
   Safety rule: NEVER cache HTML, navigations, or build assets (/_next/).
   Only images, the manifest, and the offline page are cached, so a fresh
   deploy can never be paired with stale pages or styles. */
const CACHE = "faheem-super-store-v0.3.0-1";
const PRECACHE = ["/offline", "/manifest.webmanifest", "/icons/icon.svg"];

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches.open(CACHE).then((cache) => cache.addAll(PRECACHE)).then(() => self.skipWaiting())
  );
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches
      .keys()
      .then((keys) => Promise.all(keys.filter((k) => k !== CACHE).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener("fetch", (event) => {
  const { request } = event;
  if (request.method !== "GET") return;
  const url = new URL(request.url);

  // Navigations: network only, offline page as fallback. Never cached.
  if (request.mode === "navigate") {
    event.respondWith(fetch(request).catch(() => caches.match("/offline")));
    return;
  }

  // Build assets and API/data: always network, never cached.
  if (url.pathname.startsWith("/_next/")) return;

  const isImage =
    request.destination === "image" ||
    url.hostname === "images.unsplash.com" ||
    /\.(png|jpe?g|webp|gif|svg|ico)$/i.test(url.pathname);
  const isManifest = url.pathname === "/manifest.webmanifest";

  if (isImage || isManifest) {
    event.respondWith(
      caches.match(request).then(
        (cached) =>
          cached ||
          fetch(request).then((response) => {
            if (response && (response.ok || response.type === "opaque")) {
              const copy = response.clone();
              caches.open(CACHE).then((cache) => cache.put(request, copy));
            }
            return response;
          })
      )
    );
  }
  // Everything else: plain network, no caching.
});
