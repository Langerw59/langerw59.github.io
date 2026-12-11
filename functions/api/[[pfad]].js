// ============================================================
// Quantura – das Benutzerkonto (Cloudflare Pages Function)
// 2026-12-11: Anmeldung mit Name + PIN, Registrierung mit Einladungscode,
// Lernstand pro Benutzer in der Datenbank (Cloudflare D1, Bindung „DB“).
// RU: вход по имени и PIN, регистрация по коду приглашения,
//     прогресс каждого пользователя хранится в базе D1.
//
// Wege (alle unter /api/…):
//   GET  status                      – gibt es die Datenbank? gibt es schon Benutzer?
//   POST registrieren  {name,pin,code}
//   POST anmelden      {name,pin}
//   POST abmelden
//   GET  ich                         – wer ist angemeldet?
//   GET  daten?seit=ms               – Lernstand (nur Änderungen seit …)
//   POST daten         {aenderungen:{schluessel: wert|null}}
//   GET  admin/uebersicht            – nur Verwalter: Benutzer + Einladungscode
//   POST admin/code    {code}
//   POST admin/pin     {id,pin}
//   POST admin/loeschen {id}
// ============================================================

const COOKIE = "q_sitzung";
const MAX_FEHLER = 5;              // falsche PINs bis zur Sperre
const SPERRE_MS = 15 * 60 * 1000;  // 15 Minuten
const PBKDF2_RUNDEN = 5000;        // klein halten: Workers-Gratisplan erlaubt wenig Rechenzeit

let schemaFertig = false;

async function schema(db) {
  if (schemaFertig) return;
  await db.batch([
    db.prepare(`CREATE TABLE IF NOT EXISTS benutzer (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      name TEXT NOT NULL UNIQUE COLLATE NOCASE,
      salz TEXT NOT NULL,
      pin_hash TEXT NOT NULL,
      verwalter INTEGER NOT NULL DEFAULT 0,
      fehler INTEGER NOT NULL DEFAULT 0,
      gesperrt_bis INTEGER NOT NULL DEFAULT 0,
      seit INTEGER NOT NULL,
      zuletzt INTEGER NOT NULL DEFAULT 0)`),
    db.prepare(`CREATE TABLE IF NOT EXISTS sitzungen (
      token TEXT PRIMARY KEY,
      benutzer_id INTEGER NOT NULL,
      erstellt INTEGER NOT NULL)`),
    db.prepare(`CREATE TABLE IF NOT EXISTS daten (
      benutzer_id INTEGER NOT NULL,
      schluessel TEXT NOT NULL,
      wert TEXT,
      zeit INTEGER NOT NULL,
      PRIMARY KEY (benutzer_id, schluessel))`),
    db.prepare(`CREATE INDEX IF NOT EXISTS daten_zeit ON daten (benutzer_id, zeit)`),
    db.prepare(`CREATE TABLE IF NOT EXISTS einstellungen (
      schluessel TEXT PRIMARY KEY,
      wert TEXT)`),
  ]);
  schemaFertig = true;
}

// ---------- Hilfen ----------
function json(daten, status = 200, extraHeaders = {}) {
  return new Response(JSON.stringify(daten), {
    status,
    headers: { "content-type": "application/json; charset=utf-8", "cache-control": "no-store", ...extraHeaders },
  });
}
const fehler = (text, status = 400) => json({ ok: false, fehler: text }, status);

function hex(buf) {
  return [...new Uint8Array(buf)].map((b) => b.toString(16).padStart(2, "0")).join("");
}
function zufall(bytes) {
  const a = new Uint8Array(bytes);
  crypto.getRandomValues(a);
  return hex(a);
}
async function pinHash(pin, salz) {
  const key = await crypto.subtle.importKey("raw", new TextEncoder().encode(pin), "PBKDF2", false, ["deriveBits"]);
  const bits = await crypto.subtle.deriveBits(
    { name: "PBKDF2", hash: "SHA-256", salt: new TextEncoder().encode(salz), iterations: PBKDF2_RUNDEN },
    key, 256);
  return hex(bits);
}
function gleich(a, b) {
  if (a.length !== b.length) return false;
  let d = 0;
  for (let i = 0; i < a.length; i++) d |= a.charCodeAt(i) ^ b.charCodeAt(i);
  return d === 0;
}
function cookieLesen(request) {
  const c = request.headers.get("cookie") || "";
  const m = c.match(new RegExp("(?:^|;\\s*)" + COOKIE + "=([a-f0-9]{64})"));
  return m ? m[1] : null;
}
function cookieSetzen(token) {
  return `${COOKIE}=${token}; Path=/; HttpOnly; Secure; SameSite=Lax; Max-Age=31536000`;
}
const cookieLoeschen = `${COOKIE}=; Path=/; HttpOnly; Secure; SameSite=Lax; Max-Age=0`;

function nameOk(name) {
  return typeof name === "string" && /^[\p{L}][\p{L}\p{N} .\-]{0,29}$/u.test(name.trim());
}
function pinOk(pin) {
  return typeof pin === "string" && /^\d{4,8}$/.test(pin);
}
async function koerper(request) {
  try { return await request.json(); } catch (_) { return {}; }
}

async function wer(db, request) {
  const token = cookieLesen(request);
  if (!token) return null;
  const b = await db.prepare(
    `SELECT b.id, b.name, b.verwalter FROM sitzungen s JOIN benutzer b ON b.id = s.benutzer_id WHERE s.token = ?`
  ).bind(token).first();
  return b ? { ...b, token } : null;
}

async function neueSitzung(db, benutzerId) {
  const token = zufall(32);
  const jetzt = Date.now();
  await db.batch([
    db.prepare(`INSERT INTO sitzungen (token, benutzer_id, erstellt) VALUES (?, ?, ?)`).bind(token, benutzerId, jetzt),
    db.prepare(`UPDATE benutzer SET zuletzt = ?, fehler = 0, gesperrt_bis = 0 WHERE id = ?`).bind(jetzt, benutzerId),
  ]);
  return token;
}

// ---------- Hauptweiche ----------
export async function onRequest(context) {
  const { request, env, params } = context;
  const pfad = (params.pfad || []).join("/");
  const methode = request.method;
  const db = env.DB;

  if (!db) return json({ ok: false, datenbank: false, fehler: "Die Datenbank ist noch nicht eingerichtet." }, 503);
  await schema(db);

  try {
    // ---- status ----
    if (pfad === "status" && methode === "GET") {
      const n = await db.prepare(`SELECT COUNT(*) AS n FROM benutzer`).first();
      return json({ ok: true, datenbank: true, ersterBenutzer: n.n === 0 });
    }

    // ---- registrieren ----
    if (pfad === "registrieren" && methode === "POST") {
      const { name, pin, code } = await koerper(request);
      if (!nameOk(name)) return fehler("Der Name: nur Buchstaben (höchstens 30 Zeichen).");
      if (!pinOk(pin)) return fehler("Die PIN: 4 bis 8 Ziffern.");
      const anzahl = (await db.prepare(`SELECT COUNT(*) AS n FROM benutzer`).first()).n;
      const erster = anzahl === 0;
      if (!erster) {
        const ein = await db.prepare(`SELECT wert FROM einstellungen WHERE schluessel = 'einladungscode'`).first();
        if (!ein || !ein.wert) return fehler("Die Registrierung ist im Moment geschlossen.", 403);
        if (typeof code !== "string" || code.trim().toLowerCase() !== ein.wert.trim().toLowerCase())
          return fehler("Der Einladungscode stimmt nicht.", 403);
      }
      const vorhanden = await db.prepare(`SELECT id FROM benutzer WHERE name = ?`).bind(name.trim()).first();
      if (vorhanden) return fehler("Diesen Namen gibt es schon. Bitte einen anderen wählen.", 409);
      const salz = zufall(16);
      const hash = await pinHash(pin, salz);
      const r = await db.prepare(
        `INSERT INTO benutzer (name, salz, pin_hash, verwalter, seit) VALUES (?, ?, ?, ?, ?)`
      ).bind(name.trim(), salz, hash, erster ? 1 : 0, Date.now()).run();
      const id = r.meta.last_row_id;
      const token = await neueSitzung(db, id);
      return json({ ok: true, name: name.trim(), verwalter: erster }, 200, { "set-cookie": cookieSetzen(token) });
    }

    // ---- anmelden ----
    if (pfad === "anmelden" && methode === "POST") {
      const { name, pin } = await koerper(request);
      if (!nameOk(name) || !pinOk(pin)) return fehler("Name oder PIN stimmt nicht.", 401);
      const b = await db.prepare(`SELECT * FROM benutzer WHERE name = ?`).bind(name.trim()).first();
      if (!b) return fehler("Name oder PIN stimmt nicht.", 401);
      const jetzt = Date.now();
      if (b.gesperrt_bis > jetzt) {
        const min = Math.ceil((b.gesperrt_bis - jetzt) / 60000);
        return fehler(`Zu viele falsche Versuche. Bitte in ${min} Minuten noch einmal.`, 429);
      }
      const hash = await pinHash(pin, b.salz);
      if (!gleich(hash, b.pin_hash)) {
        const f = b.fehler + 1;
        await db.prepare(`UPDATE benutzer SET fehler = ?, gesperrt_bis = ? WHERE id = ?`)
          .bind(f >= MAX_FEHLER ? 0 : f, f >= MAX_FEHLER ? jetzt + SPERRE_MS : 0, b.id).run();
        return fehler("Name oder PIN stimmt nicht.", 401);
      }
      const token = await neueSitzung(db, b.id);
      return json({ ok: true, name: b.name, verwalter: !!b.verwalter }, 200, { "set-cookie": cookieSetzen(token) });
    }

    // ---- ab hier: nur angemeldet ----
    const ich = await wer(db, request);

    if (pfad === "abmelden" && methode === "POST") {
      if (ich) await db.prepare(`DELETE FROM sitzungen WHERE token = ?`).bind(ich.token).run();
      return json({ ok: true }, 200, { "set-cookie": cookieLoeschen });
    }
    if (pfad === "ich" && methode === "GET") {
      return json(ich ? { ok: true, angemeldet: true, name: ich.name, verwalter: !!ich.verwalter }
                      : { ok: true, angemeldet: false });
    }
    if (!ich) return fehler("Nicht angemeldet.", 401);

    // ---- daten ----
    if (pfad === "daten" && methode === "GET") {
      const seit = Number(new URL(request.url).searchParams.get("seit")) || 0;
      const jetzt = Date.now();
      const { results } = await db.prepare(
        `SELECT schluessel, wert, zeit FROM daten WHERE benutzer_id = ? AND zeit > ?`
      ).bind(ich.id, seit).all();
      const daten = {};
      for (const r of results) daten[r.schluessel] = r.wert; // null = gelöscht
      const anzahl = (await db.prepare(`SELECT COUNT(*) AS n FROM daten WHERE benutzer_id = ? AND wert IS NOT NULL`)
        .bind(ich.id).first()).n;
      return json({ ok: true, jetzt, daten, anzahl });
    }
    if (pfad === "daten" && methode === "POST") {
      const { aenderungen } = await koerper(request);
      if (!aenderungen || typeof aenderungen !== "object") return fehler("Keine Änderungen.");
      const jetzt = Date.now();
      const st = db.prepare(
        `INSERT INTO daten (benutzer_id, schluessel, wert, zeit) VALUES (?, ?, ?, ?)
         ON CONFLICT (benutzer_id, schluessel) DO UPDATE SET wert = excluded.wert, zeit = excluded.zeit`);
      const liste = Object.entries(aenderungen)
        .filter(([k, v]) => typeof k === "string" && k.length <= 200 && (v === null || typeof v === "string"))
        .map(([k, v]) => st.bind(ich.id, k, v, jetzt));
      for (let i = 0; i < liste.length; i += 50) await db.batch(liste.slice(i, i + 50));
      return json({ ok: true, jetzt, gespeichert: liste.length });
    }

    // ---- admin ----
    if (pfad.startsWith("admin/")) {
      if (!ich.verwalter) return fehler("Nur für den Verwalter.", 403);
      if (pfad === "admin/uebersicht" && methode === "GET") {
        const { results } = await db.prepare(
          `SELECT id, name, verwalter, seit, zuletzt, gesperrt_bis FROM benutzer ORDER BY name`).all();
        const ein = await db.prepare(`SELECT wert FROM einstellungen WHERE schluessel = 'einladungscode'`).first();
        return json({ ok: true, benutzer: results, code: ein ? ein.wert : "" });
      }
      if (pfad === "admin/code" && methode === "POST") {
        const { code } = await koerper(request);
        const c = typeof code === "string" ? code.trim() : "";
        if (c && c.length < 4) return fehler("Der Einladungscode: mindestens 4 Zeichen.");
        await db.prepare(`INSERT INTO einstellungen (schluessel, wert) VALUES ('einladungscode', ?)
                          ON CONFLICT (schluessel) DO UPDATE SET wert = excluded.wert`).bind(c).run();
        return json({ ok: true, code: c });
      }
      if (pfad === "admin/pin" && methode === "POST") {
        const { id, pin } = await koerper(request);
        if (!pinOk(pin)) return fehler("Die PIN: 4 bis 8 Ziffern.");
        const salz = zufall(16);
        const hash = await pinHash(pin, salz);
        await db.batch([
          db.prepare(`UPDATE benutzer SET salz = ?, pin_hash = ?, fehler = 0, gesperrt_bis = 0 WHERE id = ?`).bind(salz, hash, id),
          db.prepare(`DELETE FROM sitzungen WHERE benutzer_id = ?`).bind(id),
        ]);
        return json({ ok: true });
      }
      if (pfad === "admin/loeschen" && methode === "POST") {
        const { id } = await koerper(request);
        if (id === ich.id) return fehler("Sich selbst kann man nicht löschen.");
        await db.batch([
          db.prepare(`DELETE FROM daten WHERE benutzer_id = ?`).bind(id),
          db.prepare(`DELETE FROM sitzungen WHERE benutzer_id = ?`).bind(id),
          db.prepare(`DELETE FROM benutzer WHERE id = ?`).bind(id),
        ]);
        return json({ ok: true });
      }
    }

    return fehler("Unbekannter Weg.", 404);
  } catch (e) {
    return fehler("Serverfehler: " + (e && e.message ? e.message : String(e)), 500);
  }
}
