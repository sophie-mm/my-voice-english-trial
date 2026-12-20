// 自分の声で英単語 試作 ver13
// 更新の仕組み：
// - 画面（HTML）は、つながっているときは必ず新しいものを取りに行く
//   （network-first）。古い画面をキャッシュから出すことはしない。
// - 音声・アイコンはキャッシュから出す（cache-first）。
// - 新しい版が入ったら、古いキャッシュを全部消してすぐ引き継ぐ。
// 録音した声は IndexedDB にあり、このファイルは一切触れない。

const CACHE_NAME = "my-voice-english-trial-v13";
const ASSETS = [
  "./",
  "./index.html",
  "./manifest.webmanifest",
  "./icons/icon-192.png",
  "./icons/icon-512.png",
  "./icons/apple-touch-icon.png",
  "./audio/001-apple.mp3",
  "./audio/002-textbooks.mp3",
  "./audio/003-lets-go.mp3",
  "./audio/004-notebook.mp3",
  "./audio/005-thank-you.mp3",
  "./audio/006-go.mp3",
  "./audio/007-went.mp3"
];

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME)
      // ブラウザ側の古い保存（HTTPキャッシュ）を持ち込まないよう、
      // 最初の保存も必ず取り直してから入れる。
      .then((cache) => Promise.all(ASSETS.map((asset) =>
        fetch(asset, {cache: "reload"}).then((response) => {
          if (response && response.ok) return cache.put(asset, response);
          return undefined;
        })
      )))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(
        keys.filter((key) => key !== CACHE_NAME)
            .map((key) => caches.delete(key))
      ))
      .then(() => self.clients.claim())
  );
});

function isPageRequest(request, url) {
  return request.mode === "navigate" ||
    request.destination === "document" ||
    url.pathname.endsWith("/") ||
    url.pathname.endsWith(".html") ||
    url.pathname.endsWith(".webmanifest");
}

self.addEventListener("fetch", (event) => {
  if (event.request.method !== "GET") return;
  const url = new URL(event.request.url);
  if (url.origin !== self.location.origin) return;

  if (isPageRequest(event.request, url)) {
    // 画面は network-first：つながっていれば必ず新しい版を出す。
    // ブラウザ側の古い保存も使わない（no-store）。
    // つながっていないときだけ、保存してある画面を出す。
    event.respondWith(
      fetch(event.request.url, {cache: "no-store", credentials: "same-origin"})
        .then((response) => {
          if (response && response.ok) {
            const copy = response.clone();
            const isManifest = url.pathname.endsWith(".webmanifest");
            caches.open(CACHE_NAME).then((cache) => {
              // オフライン用に保存し直す。manifestで画面を上書きしない。
              cache.put(isManifest ? "./manifest.webmanifest" : "./index.html", copy);
            });
          }
          return response;
        })
        .catch(() => caches.match(event.request, {ignoreSearch: true})
          .then((cached) => cached || caches.match("./index.html", {ignoreSearch: true})))
    );
    return;
  }

  // 音声・アイコンなどは cache-first（変わらないものなので速く出す）。
  event.respondWith(
    caches.match(event.request, {ignoreSearch: true}).then((cached) => {
      if (cached) return cached;
      return fetch(event.request).then((response) => {
        if (response && response.ok) {
          const copy = response.clone();
          caches.open(CACHE_NAME).then((cache) => cache.put(event.request, copy));
        }
        return response;
      });
    })
  );
});
