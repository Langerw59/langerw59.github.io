// 2026-02-23 | RU/DE/EN: Cache bump + safer update flow (skipWaiting/message).
// 2026-11-02: Lektionen Level 1-2, Lernen der Reihe nach.
// 2026-11-11: Spickzettel (Lautschrift) dazu.
// 2026-11-11: Lautschrift im Wort-Fenster.
// 2026-11-11: Zurück-Knöpfe (Glossar, Spickzettel).
// 2026-11-11: die Leseregeln dazu.
// 2026-11-11: Navi-Knöpfe (core_init.js neu).
// 2026-11-12: Auto-Stimme ohne Spass-Stimmen (iPhone, deutsche Namen).
// 2026-11-12: Knopf „Lieder“ (Lied-Trainer).
// 2026-11-12: Lieder aus dem Lied-Trainer als Karteikarten.
// 2026-11-17: der Schreib-Modus (schreiben.js).
// 2026-11-17: Spickzettel ?z=, Leseregel stummes E (shining).
const CACHE = "sprachbox-v74"; // 2026-12-11: Sind Sie sicher? (Tippfehler) // 2026-12-11: Sind Sie sicher? (Fragezeichen) // 2026-12-11: Knopf Korrektur // 2026-12-11: Box wählen + Enter = Start // 2026-12-09: Schalter Reihenfolge (der Reihe nach / gemischt) // 2026-12-08: Enter = Gewusst, noch einmal Enter = Weiter // 2026-12-05: Lektion A-02 Störung (Wischmopp) // 2026-12-05: Lektion A-01 Warnhinweis (Wischmopp) // 2026-12-03: Lektion T-08 (to do: doing · does · did · done) // 2026-11-25: Deutsch auch auf der Rückseite // 2026-11-23: Lektionen T-01…T-07 aus dem Tagestest // 2026-11-19: Leseregel ci/ti/si // 2026-11-19: Leseregel -s/-ed // 2026-11-19: Leseregel a vor l // 2026-11-19: please vorne/hinten beides richtig // 2026-11-17: alt-Antworten // 2026-11-17: Übersetzen: erst Deutsch, Englisch nach dem Prüfen // 2026-11-17: Akzent é freiwillig // 2026-11-17: Groß-/Kleinschreibung prüfen // 2026-11-17: Satzzeichen prüfen // 2026-11-17: Knopf Grammatik statt Spickzettel/Leseregeln
const CORE = [
  "./",
  "./index.html",
  "./spickzettel.html",
  "./leseregeln.html",
  "./data/leseregeln_en.json",
  "./styles.css",
  "./app.js",
  "./schreiben.js",
  "./benutzer.js",
  "./manifest.webmanifest",
  "./assets/icon-192.png",
  "./assets/icon-512.png",
  "./assets/bg-de-en.webp",
  "./data/de_en_sample.json",
  "./data/talk_levels_de_en.json",
  "./data/lektionen_de_en.json"
];

self.addEventListener("install", (event) => {
  event.waitUntil((async ()=>{
    const cache = await caches.open(CACHE);
    await cache.addAll(CORE);
    self.skipWaiting();
  })());
});

self.addEventListener("activate", (event) => {
  event.waitUntil((async ()=>{
    const keys = await caches.keys();
    await Promise.all(keys.map(k => (k === CACHE || !k.startsWith("sprachbox-v")) ? null : caches.delete(k) /* 2026-11-06: nur eigene alte Caches loeschen (nicht die von DE↔IT) */));
    self.clients.claim();
  })());
});

self.addEventListener("message", (event) => {
  if (event.data && event.data.type === "SKIP_WAITING") {
    self.skipWaiting();
  }
});

// Cache-first for same-origin, runtime cache for JSON
self.addEventListener("fetch", (event) => {
  // 2026-12-11: das Benutzerkonto (/api/…) nie aus dem Cache
  try { if (new URL(event.request.url).pathname.startsWith("/api/")) return; } catch (_) {}
  const req = event.request;
  const url = new URL(req.url);

  // Only handle same-origin
  if (url.origin !== self.location.origin) return;

  // 2026-11-02: Audio (mp3 + index.json) nicht ueber den SW-Cache:
  // Safari braucht Range-Requests fuer <audio>, und der Index soll immer frisch sein.
  if (url.pathname.includes("/audio/")) return;

  event.respondWith((async ()=>{
    const cache = await caches.open(CACHE);

    // Prefer fresh HTML for navigation so updates show up sooner.
    if (req.mode === "navigate") {
      try{
        const fresh = await fetch(req, { cache: "no-cache" });
        if (fresh && fresh.ok) cache.put(req, fresh.clone());
        return fresh;
      }catch(_e){
        const fallbackNav = await cache.match(req);
        if (fallbackNav) return fallbackNav;
        const fallbackIndex = await cache.match("./index.html");
        if (fallbackIndex) return fallbackIndex;
      }
    }

    // 2026-11-05: Programm-Dateien (js, css, json, html) immer zuerst frisch aus dem Netz,
    // nur offline aus dem Cache – sonst sieht man neue Funktionen erst nach mehrmaligem Neuladen.
    if (/\.(js|css|json|html|webmanifest)$/i.test(url.pathname)) {
      try {
        const fresh = await fetch(req, { cache: "no-cache" });
        if (fresh && fresh.ok) cache.put(req, fresh.clone());
        return fresh;
      } catch (_e) {
        const old = (await cache.match(req)) || (await cache.match(req, { ignoreSearch: true }));
        if (old) return old;
        throw _e;
      }
    }

    // Bilder usw.: Cache zuerst
    const cached = await cache.match(req);
    if (cached) return cached;

    try{
      const res = await fetch(req);
      // Cache successful responses (including JSON)
      if (res && res.ok){
        cache.put(req, res.clone());
      }
      return res;
    }catch(e){
      // Offline fallback to index for navigation
      if (req.mode === "navigate"){
        const fallback = await cache.match("./index.html");
        if (fallback) return fallback;
      }
      throw e;
    }
  })());
});



