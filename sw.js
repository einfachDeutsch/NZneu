const CACHE_NAME = "netzwerk-a2-v2-32";
const CORE_ASSETS = [
  "./index.html",
  "./shared/chapters_meta.js",
  "./Kapitel%202%20v2.html",
  "./shared/kap2-book-data.js",
  "./shared/pages/kap2-page-text.js",
  "./shared/pages/kap2-fields.js",
  "./shared/pages/kap2-pages.js",
  "./shared/pages/kap2-pages.css",
  "./shared/notes/elhalawany-a2-kap2.js",
  "./shared/tests/kap2-test.js",
  "./shared/flashcards/kap2-cards.js",
  "./Kapitel%204%20v2.html",
  "./Kapitel%201%20v2.html",
  "./shared/book-view.css",
  "./shared/review-mode.css",
  "./shared/review-mode.js",
  "./shared/tests/kap4-test.js",
  "./shared/tests/kap1-test.js",
  "./shared/notes/elhalawany-a2-kap1.js",
  "./shared/book-view.js",
  "./shared/book-annotations.js",
  "./shared/book-studio-addons.js",
  "./shared/kap4-book-data.js",
  "./shared/pages/kap4-pages.js",
  "./shared/notes/elhalawany-a2-kap4.js",
  "./shared/teacher-notes.js",
  "./shared/task-types.js",
  "./shared/task-types.css",
  "./shared/kap1-book-data.js",
  "./shared/pages/kap1-page-text.js",
  "./shared/pages/kap1-fields.js",
  "./shared/pages/kap1-pages.js",
  "./shared/pages/kap1-pages.css",
  "./shared/cloud_config.js",
  "./shared/cloud_sync.js",
  "./shared/flashcards/fc-icons.js",
  "./shared/flashcards/kap1-cards.js",
  "./shared/flashcards/karteikarten.js",
  "./shared/flashcards/karteikarten.css"
];
const IMAGE_RE = /\/assets\/.+\.(webp|jpg|jpeg|png|svg)$/i;

self.addEventListener("install", (e) => {
  e.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(CORE_ASSETS).catch(() => {}))
  );
  self.skipWaiting();
});

self.addEventListener("activate", (e) => {
  // Drop caches from older versions so a CACHE_NAME bump really refreshes everything.
  e.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((k) => k.startsWith("netzwerk-a2-") && k !== CACHE_NAME).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener("message", (e) => {
  // "CACHE_CHAPTER" is sent by the "Offline speichern" button of any chapter (old name: CACHE_KAP4)
  if (e.data && (e.data.type === "CACHE_CHAPTER" || e.data.type === "CACHE_KAP4")) {
    caches.open(CACHE_NAME).then((cache) => cache.addAll(CORE_ASSETS).catch(() => {}));
  }
});

function putInCache(request, res) {
  if (res && res.ok && res.status === 200) {
    const copy = res.clone();
    caches.open(CACHE_NAME).then((c) => c.put(request, copy).catch(() => {}));
  }
  return res;
}

self.addEventListener("fetch", (e) => {
  if (e.request.method !== "GET") return;
  const url = new URL(e.request.url);
  if (url.origin !== self.location.origin) return;
  if (url.hostname === "127.0.0.1" || url.hostname === "localhost") return;
  // Videos stream straight from the server (range requests); the service worker stays out of the way.
  if (/\.(mp4|webm)$/i.test(url.pathname)) return;

  // Book images rarely change: answer from cache at once, refresh it in the background.
  if (IMAGE_RE.test(url.pathname)) {
    e.respondWith(
      caches.match(e.request).then((cached) => {
        const network = fetch(e.request).then((res) => putInCache(e.request, res));
        if (cached) {
          e.waitUntil(network.catch(() => {}));
          return cached;
        }
        return network;
      })
    );
    return;
  }

  // HTML / JS / CSS / audio: network first so updates show up right away, cache as offline fallback.
  e.respondWith(
    fetch(e.request)
      .then((res) => putInCache(e.request, res))
      .catch(() => caches.match(e.request))
  );
});
