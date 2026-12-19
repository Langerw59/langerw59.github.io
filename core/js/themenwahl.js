/* ============================================================
   DE: die Themenwahl (2026-12-19) – wie im Hauptmenü, jetzt auch IN der Seite:
       oben ein Klapp-Knopf „das Thema: … ▾“, darunter sofort NUR der Inhalt
       des gewählten Themas. Unten: ← das vorige Thema · das nächste Thema →.
       In der Liste gibt es auch „alle Themen“ (alles untereinander).
       Einschalten pro Seite:
         <body data-themenwahl>          → Start mit dem 1. Thema
         <body data-themenwahl="alle">   → Start mit „alle Themen“ (kleine Bereiche)
       Die Themen sind die Überschriften <h2> (oder Elemente mit data-thema="Name").
       Immer sichtbar bleiben: alles vor dem 1. Thema (h1, Einleitung) und
       am Ende nav / .et-nav / [data-immer]. Ein altes Inhaltsverzeichnis
       aus #Ankern wird ausgeblendet – die Klapp-Liste ersetzt es.
       Gemerkt wird das gewählte Thema im Lernstand-Speicher (pro Seite).
       Wird automatisch von core_init.js geladen.
   RU: выбор темы внутри страницы, как в главном меню: кнопка «das Thema ▾»,
       сразу под ней только содержание выбранной темы; внизу ← предыдущая /
       следующая →. Есть пункт «alle Themen». Включается атрибутом
       data-themenwahl у <body>. Выбор запоминается для каждой страницы.
   ============================================================ */
(function () {
  "use strict";
  if (window.__Q_THEMENWAHL__) return;
  window.__Q_THEMENWAHL__ = true;

  const IMMER = "nav, .et-nav, footer, [data-immer], [data-partial]";
  const KEY = "q_themenwahl_v1";

  const CSS = `
  .tw-leiste{display:flex;flex-wrap:wrap;align-items:center;gap:8px;margin:14px 0 12px;position:relative;z-index:30;
    padding:8px 10px;border-radius:14px;border:1px solid var(--border-subtle,#d0d7e2);background:var(--bg-surface,#fff);box-shadow:0 6px 18px rgba(0,0,0,.08)}
  .tw-leiste .tw-wort{font-weight:600;color:var(--text-muted,#5b6475);font-size:.92em}
  .tw-wahl{position:relative}
  .tw-knopf{min-height:42px;max-width:min(78vw,560px);padding:0 14px;border-radius:10px;border:2px solid var(--accent,#2f6fb3);
    background:var(--bg-surface,#fff);color:var(--text-main,#111827);font:inherit;font-size:1.05em;font-weight:700;cursor:pointer;
    white-space:nowrap;overflow:hidden;text-overflow:ellipsis;text-align:left}
  .tw-zahl{color:var(--text-muted,#6b7280);font-size:.95em}
  .tw-liste{position:absolute;top:52px;left:0;min-width:min(300px,88vw);max-width:92vw;max-height:70vh;overflow:auto;
    background:var(--bg-surface,#fff);border:1px solid var(--border-subtle,#d1d5db);border-radius:14px;
    box-shadow:0 8px 26px rgba(0,0,0,.18);padding:6px;display:none}
  .tw-liste.offen{display:block}
  .tw-liste button{display:block;width:100%;min-height:44px;padding:8px 12px;border:0;border-radius:10px;background:none;
    color:var(--text-main,#111827);font:inherit;font-size:1.02em;text-align:left;cursor:pointer}
  .tw-liste button:hover,.tw-liste button[aria-checked="true"]{background:var(--accent-soft,#dbeafe)}
  .tw-liste button[aria-checked="true"]{font-weight:700}
  .tw-liste hr{border:0;border-top:1px solid var(--border-subtle,#d1d5db);margin:4px 6px}
  .tw-unten{display:flex;flex-wrap:wrap;justify-content:space-between;gap:10px;margin:22px 0 8px;
    padding-top:12px;border-top:1px dashed var(--border-subtle,#d1d5db)}
  .tw-unten button{min-height:42px;padding:0 14px;border-radius:10px;border:1px solid var(--accent-strong,#1d4ed8);
    background:var(--bg-surface,#fff);color:var(--accent-strong,#1d4ed8);font:inherit;font-weight:600;cursor:pointer;max-width:46%;
    white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
  .tw-unten button[hidden]{display:none}
  .tw-unten button[data-r="1"]{margin-left:auto}
  [data-tw-aus]{display:none !important}
  html[data-theme="dark"] .tw-knopf,html[data-theme="dark"] .tw-unten button{background:#0f172a;color:#93c5fd;border-color:#93c5fd}
  html[data-theme="dark"] .tw-liste,html[data-theme="dark"] .tw-leiste{background:#0f172a;border-color:#334155}
  html[data-theme="dark"] .tw-knopf{color:#e5e7eb}
  html[data-theme="dark"] .tw-liste button{color:#e5e7eb}
  html[data-theme="dark"] .tw-liste button:hover,html[data-theme="dark"] .tw-liste button[aria-checked="true"]{background:#1e3a5f}
  @media print{.tw-leiste,.tw-unten{display:none}[data-tw-aus]{display:revert !important}}`;

  function laden() {
    try { return JSON.parse(localStorage.getItem(KEY) || "{}")[location.pathname]; } catch (e) { return undefined; }
  }
  function merken(wert) {
    if (window.Lernstand) { try { window.Lernstand.speichern("themenwahl", location.pathname, wert); } catch (e) {} }
    try {
      const d = JSON.parse(localStorage.getItem(KEY) || "{}");
      d[location.pathname] = wert;
      localStorage.setItem(KEY, JSON.stringify(d));
    } catch (e) {}
  }

  // Titel ohne russische Zweitsprache / заголовок без русского варианта
  function titel(el) {
    if (el.dataset && el.dataset.thema) return el.dataset.thema;
    let h = el.matches("h2") ? el : el.querySelector("h2");
    if (!h && el.matches("details")) h = el.querySelector("summary");
    if (!h) return "?";
    const k = h.cloneNode(true);
    k.querySelectorAll('[data-sp]:not([data-sp="de"]), .ru, [lang="ru"], small').forEach((x) => x.remove());
    if (k.matches("summary")) k.querySelectorAll("span, b").forEach((x) => x.append(" – "));
    let t = k.textContent.replace(/\s+/g, " ").replace(/–\s*$/, "").trim();
    // „Etage 1 – Liebhaber-Astronomie / астрономия …“ → Teil vor „ / “ mit Kyrillisch
    t = t.replace(/\s*[\/·|]\s*[^\/·|]*[а-яё][^\/·|]*$/i, "").replace(/\s*\([^)]*[а-яё][^)]*\)/gi, "").trim();
    return t || "?";
  }

  function topVon(el, c) {
    let x = el;
    while (x && x.parentElement !== c) x = x.parentElement;
    return x;
  }

  function einrichten() {
    const body = document.body;
    if (!body || !body.hasAttribute("data-themenwahl") || document.querySelector(".tw-leiste")) return;
    // Hat die Seite schon „der Abschnitt ▾“ (abschnitte.js, nummerierte Lektionen)? → nicht doppelt.
    // RU: если на странице уже есть меню «der Abschnitt» (abschnitte.js) – второе не строим.
    if (document.querySelector(".ab-leiste, .ab-teil")) return;
    const root = document.querySelector("[data-themenwahl-bereich]") || document.querySelector("main") || body;

    // 1) die Themen finden / найти темы
    let marken = Array.from(root.querySelectorAll("[data-thema]"));
    if (!marken.length) {
      marken = Array.from(root.querySelectorAll("h2")).filter((h) =>
        !h.closest("dialog, header, footer, nav, [data-partial], [data-keine-themenwahl], [hidden]"));
    }
    // keine <h2>? dann die Klapp-Abschnitte <details> nebeneinander (z. B. Klasse 7 / 8 / 9)
    if (marken.length < 2) {
      const d = Array.from(root.querySelectorAll("details")).filter((x) =>
        !x.closest("dialog, header, footer, nav, [data-partial], [data-keine-themenwahl]") &&
        x.parentElement.querySelectorAll(":scope > details").length >= 2);
      if (d.length >= 2 && d.every((x) => x.parentElement === d[0].parentElement)) marken = d;
    }
    if (marken.length < 2) return;
    // gemeinsamer Behälter / общий контейнер
    let c, tops;
    for (let runde = 0; runde < 4; runde++) {
      c = marken[0].parentElement;
      while (c && !marken.every((m) => c.contains(m))) c = c.parentElement;
      if (!c) return;
      tops = marken.map((m) => topVon(m, c));
      if (new Set(tops).size === tops.length) break;
      // mehrere Themen im selben Block → in den Block mit den meisten Themen hineingehen
      // RU: несколько тем в одном блоке → берём блок, где их больше всего
      const zahl = new Map();
      tops.forEach((t) => zahl.set(t, (zahl.get(t) || 0) + 1));
      const best = Array.from(zahl.entries()).sort((a, b) => b[1] - a[1])[0][0];
      marken = marken.filter((m) => best.contains(m) && m !== best);
      if (marken.length < 2) return;
    }
    if (new Set(tops).size !== tops.length) return;

    // 2) Gruppen bilden / сгруппировать
    const kinder = Array.from(c.children);
    const gruppen = tops.map((t, i) => ({ titel: titel(marken[i]), teile: [], details: t.matches("details") ? t : null }));
    let g = -1;
    kinder.forEach((k) => {
      const i = tops.indexOf(k);
      if (i >= 0) g = i;
      if (g >= 0 && !(g === tops.length - 1 && i < 0 && k.matches(IMMER)) && !k.matches("script, style, template")) gruppen[g].teile.push(k);
    });
    // altes Inhaltsverzeichnis aus #Ankern ausblenden (vor dem 1. Thema)
    kinder.slice(0, kinder.indexOf(tops[0])).forEach((k) => {
      const links = k.querySelectorAll("a[href]");
      if (links.length >= 3 && Array.from(links).every((a) => a.getAttribute("href").startsWith("#"))) k.setAttribute("data-tw-aus", "");
    });

    // 3) Leiste bauen / построить панель
    const st = document.createElement("style");
    st.textContent = CSS;
    document.head.appendChild(st);
    const leiste = document.createElement("div");
    leiste.className = "tw-leiste";
    leiste.innerHTML = `<span class="tw-wort">das Thema:</span>
      <div class="tw-wahl"><button type="button" class="tw-knopf" aria-haspopup="true" aria-expanded="false"></button>
      <div class="tw-liste" role="menu"></div></div><span class="tw-zahl"></span>`;
    // im Raster (grid/flex) die Leiste VOR das Raster setzen, nicht als Kachel
    // RU: в сетке карточек панель ставим перед сеткой, а не как карточку
    const anz = getComputedStyle(c).display;
    const raster = /grid|flex/.test(anz) && c !== root;
    if (raster) c.parentElement.insertBefore(leiste, c);
    else c.insertBefore(leiste, tops[0]);
    const knopf = leiste.querySelector(".tw-knopf");
    const liste = leiste.querySelector(".tw-liste");
    const zahl = leiste.querySelector(".tw-zahl");
    liste.innerHTML = gruppen.map((x, i) =>
      `<button type="button" role="menuitemradio" data-i="${i}">${i + 1}. ${x.titel.replace(/^\d+\.\s*/, "").replace(/[&<>]/g, (z) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;" }[z]))}</button>`).join("") +
      `<hr><button type="button" role="menuitemradio" data-i="alle">📚 alle Themen untereinander</button>`;

    const unten = document.createElement("div");
    unten.className = "tw-unten";
    unten.innerHTML = `<button type="button" data-r="-1"></button><button type="button" data-r="1"></button>`;
    const letzter = gruppen[gruppen.length - 1].teile;
    const nach = raster ? c : letzter[letzter.length - 1];
    nach.parentElement.insertBefore(unten, nach.nextSibling);
    const [zurueckK, weiterK] = unten.querySelectorAll("button");

    let aktuell = "alle";
    function zeigen(w, scrollen) {
      aktuell = w;
      const alle = w === "alle";
      gruppen.forEach((x, i) => {
        const an = alle || i === w;
        x.teile.forEach((t) => an ? t.removeAttribute("data-tw-aus") : t.setAttribute("data-tw-aus", ""));
        if (an && !alle && x.details) x.details.open = true;
      });
      const kurz = (i) => gruppen[i].titel.replace(/^\d+\.\s*/, "");
      knopf.textContent = (alle ? "📚 alle Themen" : (w + 1) + ". " + kurz(w)) + " ▾";
      zahl.textContent = alle ? gruppen.length + " Themen" : "Thema " + (w + 1) + " von " + gruppen.length;
      liste.querySelectorAll("button").forEach((b) => b.setAttribute("aria-checked", String(b.dataset.i === String(w))));
      unten.hidden = alle;
      zurueckK.hidden = alle || w === 0;
      weiterK.hidden = alle || w === gruppen.length - 1;
      if (!alle) {
        if (w > 0) zurueckK.textContent = "← " + kurz(w - 1);
        if (w < gruppen.length - 1) weiterK.textContent = kurz(w + 1) + " →";
      }
      merken(w);
      try { window.dispatchEvent(new Event("resize")); } catch (e) {}
      if (scrollen) leiste.scrollIntoView({ behavior: "smooth", block: "start" });
    }
    function zu() { liste.classList.remove("offen"); knopf.setAttribute("aria-expanded", "false"); }
    knopf.addEventListener("click", () => knopf.setAttribute("aria-expanded", String(liste.classList.toggle("offen"))));
    liste.addEventListener("click", (e) => {
      const b = e.target.closest("button"); if (!b) return;
      zu(); zeigen(b.dataset.i === "alle" ? "alle" : +b.dataset.i, true);
    });
    document.addEventListener("click", (e) => { if (!e.target.closest(".tw-wahl")) zu(); });
    document.addEventListener("keydown", (e) => { if (e.key === "Escape") zu(); });
    unten.addEventListener("click", (e) => {
      const b = e.target.closest("button"); if (!b || aktuell === "alle") return;
      zeigen(aktuell + +b.dataset.r, true);
    });

    // #Anker → passendes Thema öffnen / якорь → открыть нужную тему
    function ausHash() {
      if (!location.hash || location.hash.length < 2) return false;
      let ziel = null;
      try { ziel = document.getElementById(decodeURIComponent(location.hash.slice(1))); } catch (e) {}
      if (!ziel) return false;
      const i = gruppen.findIndex((x) => x.teile.some((t) => t === ziel || t.contains(ziel)));
      if (i < 0) return false;
      if (aktuell !== "alle" && aktuell !== i) zeigen(i);
      setTimeout(() => ziel.scrollIntoView({ block: "start" }), 30);
      return true;
    }
    window.addEventListener("hashchange", ausHash);

    // Start: gemerkt → sonst Seiten-Wunsch / старт: сохранённое → иначе по умолчанию
    const gemerkt = laden();
    let start = body.getAttribute("data-themenwahl") === "alle" ? "alle" : 0;
    const offen = gruppen.findIndex((x) => x.details && x.details.open);
    if (offen >= 0 && start !== "alle") start = offen;
    if (gemerkt === "alle" || (typeof gemerkt === "number" && gemerkt >= 0 && gemerkt < gruppen.length)) start = gemerkt;
    zeigen(start);
    ausHash();
  }

  // Manche Seiten bauen ihre Abschnitte erst nach dem Laden (fetch) → noch ein paar Mal versuchen.
  // RU: некоторые страницы строят разделы позже (fetch) → пробуем ещё несколько раз.
  function versuchen() {
    // zuerst abschnitte.js den Vortritt lassen / сначала даём отработать abschnitte.js
    [350, 1200, 3000].forEach((ms) => setTimeout(() => { if (!document.querySelector(".tw-leiste")) einrichten(); }, ms));
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", versuchen);
  else versuchen();
})();
