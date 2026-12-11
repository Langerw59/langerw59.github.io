// ============================================================
// Quantura – das Benutzerkonto im Browser (2026-12-11)
// DE: Zeigt oben 👤 (Gast oder Name). Wenn jemand angemeldet ist, wird der
//     Lernstand (alles in localStorage) automatisch mit der Datenbank abgeglichen:
//     beim Öffnen einer Seite holen, alle paar Sekunden und beim Verlassen senden.
//     So hat jeder Benutzer (Waldemar, Lida, Philipp, Nikita …) auf jedem Gerät
//     seinen eigenen Stand.
// RU: «почтальон»: прогресс каждого пользователя автоматически сохраняется
//     в базе и подтягивается на любом устройстве.
// ============================================================
(function () {
  if (window.__Q_KONTO__) return;
  const proto = Storage.prototype;
  const ORIG = { get: proto.getItem, set: proto.setItem, remove: proto.removeItem };
  function raw() { return window.__Q_RAW_STORAGE__ || ORIG; }
  const LS = window.localStorage;
  const rGet = (k) => { try { return raw().get.call(LS, k); } catch (_) { return null; } };
  const rSet = (k, v) => { try { raw().set.call(LS, k, v); } catch (_) {} };
  const rDel = (k) => { try { raw().remove.call(LS, k); } catch (_) {} };

  // ---- eigene Schlüssel (werden NIE übertragen) ----
  const K_NAME = "q_konto_name";        // angemeldeter Name ("" = Gast)
  const K_ZEIT = "q_konto_zeit";        // letzter Abgleich (Serverzeit)
  const K_STAND = "q_konto_stand";      // Prüfsummen des zuletzt abgeglichenen Standes

  // Gerätebezogenes bleibt auf dem Gerät (Stimmen, Seitenleiste offen/zu, Zwischenspeicher)
  function geraetBezogen(k) {
    return /^q_konto_/.test(k) || /^LL_TTS_/.test(k) || /cache/i.test(k) ||
           k === "q_leiste_auf_v1" || k === "kopf2_stimme" || /^q_zettel_weg/.test(k);
  }

  function alleSchluessel() {
    const out = [];
    for (let i = 0; i < LS.length; i++) {
      const k = LS.key(i);
      if (k != null && !geraetBezogen(k)) out.push(k);
    }
    return out;
  }

  // kleine, schnelle Prüfsumme (cyrb53)
  function pruef(str) {
    let h1 = 0xdeadbeef, h2 = 0x41c6ce57;
    for (let i = 0; i < str.length; i++) {
      const ch = str.charCodeAt(i);
      h1 = Math.imul(h1 ^ ch, 2654435761);
      h2 = Math.imul(h2 ^ ch, 1597334677);
    }
    h1 = Math.imul(h1 ^ (h1 >>> 16), 2246822507) ^ Math.imul(h2 ^ (h2 >>> 13), 3266489909);
    h2 = Math.imul(h2 ^ (h2 >>> 16), 2246822507) ^ Math.imul(h1 ^ (h1 >>> 13), 3266489909);
    return (4294967296 * (2097151 & h2) + (h1 >>> 0)).toString(36);
  }

  function standLesen() { try { return JSON.parse(rGet(K_STAND) || "{}"); } catch (_) { return {}; } }
  function standSchreiben(s) { rSet(K_STAND, JSON.stringify(s)); }

  async function api(weg, daten, extra) {
    const opt = Object.assign({ credentials: "same-origin", headers: {} }, extra || {});
    if (daten !== undefined) {
      opt.method = "POST";
      opt.headers["content-type"] = "application/json";
      opt.body = JSON.stringify(daten);
    }
    const r = await fetch("/api/" + weg, opt);
    let j = {};
    try { j = await r.json(); } catch (_) {}
    if (!r.ok && j.ok === undefined) j.ok = false;
    j.status = r.status;
    return j;
  }

  function angemeldet() { return !!rGet(K_NAME); }

  // ---------- senden: was hat sich seit dem letzten Abgleich geändert? ----------
  function aenderungenFinden() {
    const stand = standLesen();
    const aend = {};
    const jetzt = new Set();
    for (const k of alleSchluessel()) {
      jetzt.add(k);
      const v = rGet(k);
      if (v == null) continue;
      const p = pruef(v);
      if (stand[k] !== p) aend[k] = v;
    }
    for (const k of Object.keys(stand)) if (!jetzt.has(k)) aend[k] = null; // gelöscht
    return aend;
  }
  function standNachSenden(aend) {
    const stand = standLesen();
    for (const [k, v] of Object.entries(aend)) {
      if (v === null) delete stand[k]; else stand[k] = pruef(v);
    }
    standSchreiben(stand);
  }

  let sendetGerade = false;
  async function senden(beimVerlassen) {
    if (!angemeldet() || sendetGerade) return;
    const aend = aenderungenFinden();
    if (!Object.keys(aend).length) return;
    sendetGerade = true;
    try {
      const j = await api("daten", { aenderungen: aend }, beimVerlassen ? { keepalive: true } : undefined);
      if (j.ok) standNachSenden(aend);
      else if (j.status === 401) abgemeldetVomServer();
    } catch (_) { /* offline – später noch einmal */ }
    sendetGerade = false;
  }

  // ---------- holen: was haben andere Geräte geändert? ----------
  async function holen() {
    if (!angemeldet()) return false;
    const seit = Number(rGet(K_ZEIT)) || 0;
    let j;
    try { j = await api("daten?seit=" + seit); } catch (_) { return false; }
    if (!j.ok) { if (j.status === 401) abgemeldetVomServer(); return false; }
    const stand = standLesen();
    let geaendert = false;
    for (const [k, v] of Object.entries(j.daten || {})) {
      if (geraetBezogen(k)) continue;
      const lokal = rGet(k);
      const lokalVeraendert = lokal != null && stand[k] !== undefined && stand[k] !== pruef(lokal);
      if (lokalVeraendert) continue; // eigene, noch nicht gesendete Änderung behalten
      if (v === null) {
        if (lokal != null) { rDel(k); geaendert = true; }
        delete stand[k];
      } else {
        if (lokal !== v) { rSet(k, v); geaendert = true; }
        stand[k] = pruef(v);
      }
    }
    standSchreiben(stand);
    rSet(K_ZEIT, String(j.jetzt));
    return geaendert;
  }

  // ---------- Anmelden / Abmelden (benutzt von /pages/konto/) ----------
  function lokaleDatenAnzahl() { return alleSchluessel().length; }

  function lokalLeeren() {
    for (const k of alleSchluessel()) rDel(k);
    rDel(K_STAND); rDel(K_ZEIT);
  }

  // nach erfolgreicher Anmeldung/Registrierung:
  //  uebernehmen = true → die Daten dieses Geräts gehören dem Benutzer (nur wenn er noch nichts gespeichert hat)
  async function nachAnmeldung(name, uebernehmen) {
    const j = await api("daten?seit=0");
    if (!j.ok) throw new Error(j.fehler || "Daten konnten nicht geladen werden");
    if (j.anzahl === 0 && uebernehmen) {
      // erster Start: die vorhandenen Daten dieses Geräts hochladen
      rDel(K_STAND); rDel(K_ZEIT);
      rSet(K_NAME, name);
      const aend = aenderungenFinden();
      if (Object.keys(aend).length) {
        const s = await api("daten", { aenderungen: aend });
        if (!s.ok) throw new Error(s.fehler || "Hochladen fehlgeschlagen");
        standNachSenden(aend);
        rSet(K_ZEIT, String(s.jetzt));
      } else rSet(K_ZEIT, String(j.jetzt));
      return;
    }
    // sonst: Gerät leeren und den Stand des Benutzers laden
    lokalLeeren();
    const stand = {};
    for (const [k, v] of Object.entries(j.daten || {})) {
      if (v === null || geraetBezogen(k)) continue;
      rSet(k, v);
      stand[k] = pruef(v);
    }
    standSchreiben(stand);
    rSet(K_ZEIT, String(j.jetzt));
    rSet(K_NAME, name);
  }

  async function abmelden() {
    await senden(false);
    try { await api("abmelden", {}); } catch (_) {}
    lokalLeeren();
    rDel(K_NAME);
  }

  function abgemeldetVomServer() {
    // Sitzung abgelaufen oder PIN zurückgesetzt: Daten bleiben bis zur neuen Anmeldung liegen
    rDel(K_NAME);
    knopfAktualisieren();
  }

  // ---------- 👤 in der Kopfleiste ----------
  function knopfAktualisieren() {
    const name = rGet(K_NAME);
    document.querySelectorAll("[data-konto-knopf]").forEach((b) => {
      b.textContent = name ? "👤 " + name : "👤 Gast";
      b.title = name ? "Angemeldet als " + name + " – Konto / abmelden" : "Anmelden – der eigene Lernstand auf allen Geräten";
    });
  }
  function knopfEinsetzen() {
    if (document.querySelector("[data-konto-knopf]")) { knopfAktualisieren(); return true; }
    const rechts = document.querySelector(".kopf2__rechts");
    if (!rechts) return false;
    const a = document.createElement("a");
    a.href = "/pages/konto/index.html";
    a.className = "kopf2__knopf kopf2__konto";
    a.setAttribute("data-konto-knopf", "");
    a.style.textDecoration = "none";
    a.style.whiteSpace = "nowrap";
    rechts.insertBefore(a, rechts.firstChild);
    knopfAktualisieren();
    return true;
  }

  // ---------- Start ----------
  let datenbankDa = null;
  async function start() {
    // Kopfleiste wird nachgeladen – kurz warten, bis sie da ist
    let n = 0;
    const t = setInterval(() => { if (knopfEinsetzen() || ++n > 40) clearInterval(t); }, 150);

    if (!angemeldet()) return;
    const geladenUm = performance.now();
    const geaendert = await holen();
    // Neue Daten von einem anderen Gerät: Seite einmal neu laden, damit sie sie anzeigt
    if (geaendert && performance.now() - geladenUm < 8000) {
      const merk = "q_konto_neu:" + location.pathname;
      let schon = null;
      try { schon = sessionStorage.getItem(merk); } catch (_) {}
      if (!schon) {
        try { sessionStorage.setItem(merk, "1"); } catch (_) {}
        location.reload();
        return;
      }
    }
    setInterval(() => senden(false), 5000);
    setInterval(() => { holen(); }, 60000);
    document.addEventListener("visibilitychange", () => {
      if (document.visibilityState === "hidden") senden(true);
      else holen();
    });
    window.addEventListener("pagehide", () => senden(true));
  }

  window.__Q_KONTO__ = {
    api, angemeldet, name: () => rGet(K_NAME) || "", senden, holen,
    nachAnmeldung, abmelden, lokaleDatenAnzahl, knopfAktualisieren,
    datenbank: async () => {
      if (datenbankDa !== null) return datenbankDa;
      try { const j = await api("status"); datenbankDa = j; } catch (_) { datenbankDa = { ok: false, datenbank: false }; }
      return datenbankDa;
    },
  };

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", start);
  else start();
})();
