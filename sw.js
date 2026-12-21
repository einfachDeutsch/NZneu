const CACHE_NAME = "netzwerk-a2-v2-35";
const CORE_ASSETS = [
  "./index.html",
  "./Kapitel%206%20v2.html",
  "./shared/kap6-book-data.js",
  "./shared/flashcards/kap6-cards.js",
  "./shared/notes/elhalawany-a2-kap6.js",
  "./shared/pages/kap6-fields.js",
  "./shared/pages/kap6-page-text.js",
  "./shared/pages/kap6-pages.css",
  "./shared/pages/kap6-pages.js",
  "./shared/tests/kap6-test.js",
  "./assets/kap6_v2/anhang/Anhang_S161.webp",
  "./assets/kap6_v2/anhang/Anhang_S164.webp",
  "./assets/kap6_v2/anhang/Anhang_S165.webp",
  "./assets/kap6_v2/bg/kb62.webp",
  "./assets/kap6_v2/bg/kb63.webp",
  "./assets/kap6_v2/bg/kb64.webp",
  "./assets/kap6_v2/bg/kb65.webp",
  "./assets/kap6_v2/bg/kb66.webp",
  "./assets/kap6_v2/bg/kb67.webp",
  "./assets/kap6_v2/bg/kb68.webp",
  "./assets/kap6_v2/bg/kb69.webp",
  "./assets/kap6_v2/bg/kb70.webp",
  "./assets/kap6_v2/bg/kb71.webp",
  "./assets/kap6_v2/bg/ub142.webp",
  "./assets/kap6_v2/bg/ub143.webp",
  "./assets/kap6_v2/bg/ub144.webp",
  "./assets/kap6_v2/bg/ub145.webp",
  "./assets/kap6_v2/bg/ub146.webp",
  "./assets/kap6_v2/bg/ub147.webp",
  "./assets/kap6_v2/bg/ub148.webp",
  "./assets/kap6_v2/bg/ub149.webp",
  "./assets/kap6_v2/bg/ub150.webp",
  "./assets/kap6_v2/bg/ub151.webp",
  "./assets/kap6_v2/bg/ub152.webp",
  "./assets/kap6_v2/bg/ub153.webp",
  "./Kapitel%203%20v2.html",
  "./shared/kap3-book-data.js",
  "./assets/kap3_v2/extra/device0.webp",
  "./assets/kap3_v2/extra/device1.webp",
  "./assets/kap3_v2/extra/device2.webp",
  "./assets/kap3_v2/extra/device3.webp",
  "./assets/kap3_v2/extra/device4.webp",
  "./assets/kap3_v2/extra/device6.webp",
  "./assets/kap3_v2/extra/device7.webp",
  "./assets/kap3_v2/extra/device8.webp",
  "./assets/kap3_v2/extra/pair0.webp",
  "./assets/kap3_v2/extra/pair1.webp",
  "./assets/kap3_v2/extra/pair2.webp",
  "./assets/kap3_v2/extra/pair3.webp",
  "./assets/kap3_v2/anhang/Anhang_S159.webp",
  "./assets/kap3_v2/anhang/Anhang_S165.webp",
  "./assets/kap3_v2/fc/v03.webp",
  "./assets/kap3_v2/fc/v07.webp",
  "./assets/kap3_v2/fc/v08.webp",
  "./assets/kap3_v2/fc/v09.webp",
  "./assets/kap3_v2/fc/v10.webp",
  "./assets/kap3_v2/fc/v12.webp",
  "./shared/pages/kap3-page-text.js",
  "./shared/pages/kap3-fields.js",
  "./shared/pages/kap3-pages.js",
  "./shared/pages/kap3-pages.css",
  "./shared/notes/elhalawany-a2-kap3.js",
  "./shared/tests/kap3-test.js",
  "./shared/flashcards/kap3-cards.js",
  "./assets/kap3_v2/bg/kb26.webp",
  "./assets/kap3_v2/bg/kb27.webp",
  "./assets/kap3_v2/bg/kb28.webp",
  "./assets/kap3_v2/bg/kb29.webp",
  "./assets/kap3_v2/bg/kb30.webp",
  "./assets/kap3_v2/bg/kb31.webp",
  "./assets/kap3_v2/bg/kb32.webp",
  "./assets/kap3_v2/bg/kb33.webp",
  "./assets/kap3_v2/bg/kb34.webp",
  "./assets/kap3_v2/bg/kb35.webp",
  "./assets/kap3_v2/bg/ub102.webp",
  "./assets/kap3_v2/bg/ub103.webp",
  "./assets/kap3_v2/bg/ub104.webp",
  "./assets/kap3_v2/bg/ub105.webp",
  "./assets/kap3_v2/bg/ub106.webp",
  "./assets/kap3_v2/bg/ub107.webp",
  "./assets/kap3_v2/bg/ub108.webp",
  "./assets/kap3_v2/bg/ub109.webp",
  "./assets/kap3_v2/bg/ub110.webp",
  "./assets/kap3_v2/bg/ub111.webp",
  "./assets/kap3_v2/bg/ub112.webp",
  "./assets/kap3_v2/bg/ub113.webp",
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
