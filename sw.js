const CACHE_NAME = "netzwerk-a2-v2-1";
const CORE_ASSETS = [
  "./Kapitel%204%20v2.html",
  "./shared/book-view.css",
  "./shared/book-view.js",
  "./shared/book-annotations.js",
  "./shared/book-studio-addons.js",
  "./shared/kap4-book-data.js",
  "./shared/cloud_config.js",
  "./shared/cloud_sync.js"
];

self.addEventListener("install", (e) => {
  e.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(CORE_ASSETS).catch(() => {}))
  );
  self.skipWaiting();
});

self.addEventListener("activate", (e) => {
  e.waitUntil(self.clients.claim());
});

self.addEventListener("message", (e) => {
  if (e.data && e.data.type === "CACHE_KAP4") {
    caches.open(CACHE_NAME).then((cache) => cache.addAll(CORE_ASSETS).catch(() => {}));
  }
});

self.addEventListener("fetch", (e) => {
  if (e.request.method !== "GET") return;
  const url = new URL(e.request.url);
  if (url.origin !== self.location.origin) return;
  if (url.hostname === "127.0.0.1" || url.hostname === "localhost") return;
  e.respondWith(
    fetch(e.request)
      .then((res) => {
        if (res && res.ok) {
          const copy = res.clone();
          caches.open(CACHE_NAME).then((c) => c.put(e.request, copy).catch(() => {}));
        }
        return res;
      })
      .catch(() => caches.match(e.request))
  );
});
