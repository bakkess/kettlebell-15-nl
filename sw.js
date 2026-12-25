/* Kettlebell 15 — Service Worker (Cache-First für eigene Assets) */

const CACHE = "kb15-nl-v10";

const ASSETS = [
  "./",
  "./index.html",
  "./css/style.css",
  "./js/app.js",
  "./js/timer.js",
  "./fonts/barlow-500.woff2",
  "./fonts/barlow-600.woff2",
  "./fonts/barlow-700.woff2",
  "./fonts/barlow-condensed-600.woff2",
  "./fonts/barlow-condensed-700.woff2",
  "./fonts/barlow-condensed-800.woff2",
  "./manifest.webmanifest",
  "./icons/icon-192.png",
  "./icons/icon-512.png",
  "./icons/icon-512-maskable.png",
  "./videos/front-squat.mp4",
  "./videos/goblet-squat.mp4",
  "./videos/clean-press.mp4",
  "./videos/clean-press-1kb.mp4",
  "./videos/row.mp4",
  "./videos/row-1kb.mp4",
  "./videos/swing.mp4",
  "./videos/thruster.mp4",
  "./videos/goblet-thruster.mp4",
];

self.addEventListener("install", (ev) => {
  ev.waitUntil(
    caches.open(CACHE)
      // cache: "reload" → altijd de nieuwste bestanden van de server, niet uit de browsercache
      .then((c) => c.addAll(ASSETS.map((u) => new Request(u, { cache: "reload" }))))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener("activate", (ev) => {
  ev.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((k) => k !== CACHE).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

/* Range-Anfragen (Videos) aus dem Cache selbst zuschneiden — Safari/iOS
   akzeptiert für <video> nur echte 206-Antworten, keine vollen 200er */
async function serveRange(req) {
  const full = await caches.match(req.url);
  if (!full) return fetch(req);
  const buf = await full.arrayBuffer();
  const m = /bytes=(\d+)-(\d+)?/i.exec(req.headers.get("range") || "");
  if (!m) return full;
  const start = Number(m[1]);
  const end = m[2] ? Math.min(Number(m[2]), buf.byteLength - 1) : buf.byteLength - 1;
  if (start >= buf.byteLength) return new Response(null, { status: 416 });
  return new Response(buf.slice(start, end + 1), {
    status: 206,
    headers: {
      "Content-Type": full.headers.get("Content-Type") || "video/mp4",
      "Content-Range": "bytes " + start + "-" + end + "/" + buf.byteLength,
      "Content-Length": String(end - start + 1),
      "Accept-Ranges": "bytes",
    },
  });
}

self.addEventListener("fetch", (ev) => {
  const req = ev.request;
  if (req.method !== "GET") return;

  if (req.headers.has("range")) {
    ev.respondWith(serveRange(req));
    return;
  }

  // Navigation: Netz zuerst (frische index.html), Fallback Cache → offline-fähig
  if (req.mode === "navigate") {
    ev.respondWith(
      fetch(req)
        .then((res) => {
          const copy = res.clone();
          caches.open(CACHE).then((c) => c.put("./index.html", copy));
          return res;
        })
        .catch(() => caches.match("./index.html"))
    );
    return;
  }

  // Assets: Cache zuerst, sonst Netz (und nachcachen)
  ev.respondWith(
    caches.match(req).then(
      (hit) =>
        hit ||
        fetch(req).then((res) => {
          // Nur volle 200er cachen — 206-Teilantworten würden den Cache vergiften
          if (res.status === 200 && new URL(req.url).origin === location.origin) {
            const copy = res.clone();
            caches.open(CACHE).then((c) => c.put(req, copy));
          }
          return res;
        })
    )
  );
});
