/* ============================================================
   DE: der Begriff-Erklärer (2026-12-03, mit Claude)
       Auf den Seiten der Fächer (/pages/faecher/…) werden Fachwörter und
       Formeln (HCl, H⁺, der pH-Wert, die Speiseröhre …) gepunktet unterstrichen.
       Maus darüber (PC) oder antippen (iPhone/Tablet) → kleines Fenster mit
       Aussprache 🔊, russischer Übersetzung, Erklärung und gleichbedeutenden Wörtern.
       Daten: /datenbanken/begriffe/begriffe.js
       Auch auf anderen Seiten einschalten: <body data-erklaerer>
       Ausschalten: <body data-kein-erklaerer>, für einen Bereich: class="kein-erklaerer"
   RU: «Объяснялка терминов»: термины и формулы подчёркнуты точками.
       Навести мышь или нажать пальцем → окошко: произношение, перевод, объяснение.
   Wird automatisch von core_init.js geladen.
   ============================================================ */
(function () {
  "use strict";
  if (window.__BEGRIFF_ERKLAERER__) return;
  window.__BEGRIFF_ERKLAERER__ = true;

  const DATEN = "/datenbanken/begriffe/begriffe.js?v=20261213b";
  const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const reEsc = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

  // ---------- die Sprache der Erklärung (DE / RU; EN später) – 2026-12-10 ----------
  // Gespeichert pro Gerät. Seiten zeigen Blöcke mit data-sp="de" / data-sp="ru" je nach Wahl.
  // Ein Element mit [data-sprachwahl] bekommt automatisch die Knöpfe.
  const SP_KEY = "Q_ERKL_SPRACHE", SPRACHEN = [["de", "🇩🇪 Deutsch"], ["ru", "🇷🇺 Русский"]];
  function spGet() { try { const v = localStorage.getItem(SP_KEY); return v === "ru" ? "ru" : "de"; } catch (_) { return "de"; } }
  function spSet(v) {
    try { localStorage.setItem(SP_KEY, v); } catch (_) {}
    document.documentElement.setAttribute("data-erkl", v);
    document.querySelectorAll("[data-sprachwahl] button[data-sprache]").forEach((b) => b.classList.toggle("an", b.dataset.sprache === v));
    document.dispatchEvent(new CustomEvent("q-sprache", { detail: v }));
    if (typeof fenster !== "undefined" && fenster && !fenster.hidden && aktuell) zeigen(aktuell, festgehalten);
  }
  function spLeisten() {
    document.querySelectorAll("[data-sprachwahl]").forEach((el) => {
      if (el.dataset.gebaut) return; el.dataset.gebaut = "1";
      el.classList.add("q-sprachwahl");
      el.innerHTML = '<span class="qs-t">die Sprache der Erklärung:</span>' +
        SPRACHEN.map(([k, n]) => `<button type="button" data-sprache="${k}" class="${k === spGet() ? "an" : ""}">${n}</button>`).join("");
      el.addEventListener("click", (e) => { const b = e.target.closest("button[data-sprache]"); if (b) spSet(b.dataset.sprache); });
    });
  }
  window.QSprache = { get: spGet, set: spSet };
  document.documentElement.setAttribute("data-erkl", spGet());
  (function () {
    const st = document.createElement("style");
    st.textContent = `html:not([data-erkl="ru"]) [data-sp="ru"],html[data-erkl="ru"] [data-sp="de"]{display:none!important}
    .q-sprachwahl{display:flex;gap:6px;align-items:center;flex-wrap:wrap;margin:8px 0}
    .q-sprachwahl .qs-t{font-size:.9em;opacity:.75}
    .q-sprachwahl button{border:1px solid var(--accent,#0969da);background:transparent;color:var(--accent,#0969da);border-radius:8px;padding:4px 10px;cursor:pointer;font-size:.95em}
    .q-sprachwahl button.an{background:var(--accent,#0969da);color:#fff}`;
    (document.head || document.documentElement).appendChild(st);
  })();
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", spLeisten); else spLeisten();

  function aktiv() {
    const b = document.body;
    if (!b || b.hasAttribute("data-kein-erklaerer")) return false;
    return b.hasAttribute("data-erklaerer") || location.pathname.indexOf("/pages/faecher/") === 0;
  }

  const CSS = `
  .q-begriff{text-decoration:underline dotted;text-decoration-color:color-mix(in srgb,currentColor 55%,transparent);
    text-underline-offset:3px;text-decoration-thickness:2px;cursor:help;border-radius:3px}
  .q-begriff:hover,.q-begriff.q-begriff--an{background:rgba(255,200,60,.28)}
  tspan.q-begriff{text-decoration:underline dotted;cursor:help}
  #q-erkl{position:fixed;z-index:10050;max-width:min(380px,94vw);background:#fffdf5;color:#1d2433;
    border:1px solid #e2c770;border-left:5px solid #e0a030;border-radius:12px;padding:10px 12px 10px;
    box-shadow:0 8px 28px rgba(0,0,0,.22);font:15px/1.4 system-ui,Segoe UI,Arial,sans-serif;text-align:left}
  #q-erkl .qe-bild{margin:8px 0 4px;text-align:center}
  #q-erkl .qe-bild img{max-width:100%;max-height:170px;border-radius:8px;display:block;margin:0 auto}
  #q-erkl .qe-bild-lade{font-size:13px;opacity:.6}
  #q-erkl .qe-quelle{display:block;font-size:11px;opacity:.7;margin-top:2px}
  html[data-theme="dark"] #q-erkl{background:#232a36;color:#e8ebf1;border-color:#6a5a2a}
  #q-erkl[hidden]{display:none}
  #q-erkl .qe-kopf{display:flex;align-items:flex-start;gap:8px}
  #q-erkl .qe-titel{font-weight:800;font-size:17px;flex:1}
  #q-erkl button{border:1px solid rgba(0,0,0,.18);background:rgba(255,255,255,.6);color:inherit;border-radius:8px;
    font-size:15px;padding:2px 8px;cursor:pointer}
  html[data-theme="dark"] #q-erkl button{background:rgba(255,255,255,.08);border-color:rgba(255,255,255,.2)}
  #q-erkl .qe-sp{color:#8a5a00;font-size:14px;margin:2px 0 4px}
  html[data-theme="dark"] #q-erkl .qe-sp{color:#f0c060}
  #q-erkl .qe-ru{font-weight:700;margin:2px 0}
  #q-erkl .qe-e{margin:4px 0}
  #q-erkl .qe-auch{margin-top:6px;padding-top:6px;border-top:1px dashed rgba(0,0,0,.2);font-size:13px;opacity:.85}
  #q-erkl .qe-gl{margin-top:6px;font-size:14px}
  #q-erkl .qe-spw{margin-top:6px;display:flex;gap:4px}
  #q-erkl .qe-spw button{font-size:13px;padding:1px 6px}
  #q-erkl .qe-spw button.an{font-weight:800;border-color:#e0a030}
  #q-erkl .qe-gl a{color:inherit;font-weight:700}
  @media print{#q-erkl{display:none}.q-begriff{text-decoration:none}}`;

  let LISTE = [], KARTE = new Map(), RE = null;

  function vorbereiten() {
    LISTE = window.Q_BEGRIFFE || [];
    const formen = [];
    LISTE.forEach((b, i) => (b.f || []).forEach((f) => { KARTE.set(f, i); formen.push(f); }));
    if (!formen.length) return false;
    formen.sort((a, b) => b.length - a.length);           // das längste zuerst: „pH-Wert“ vor „pH“
    RE = new RegExp("(?<![\\p{L}\\p{N}])(" + formen.map(reEsc).join("|") + ")(?![\\p{L}\\p{N}])", "gu");
    return true;
  }

  const VERBOTEN = "script,style,textarea,input,select,button,a,header,nav,code,pre,#q-erkl,#navi-knoepfe,#q-kompass,.kein-erklaerer,.q-begriff,[contenteditable]";

  // jeden Begriff höchstens einmal pro Absatz (p, li, td, Überschrift, SVG-text) – sonst zu unruhig
  function block(n) {
    return n.parentElement && n.parentElement.closest("p,li,td,th,h1,h2,h3,h4,dd,dt,figcaption,text,div");
  }

  function markieren(wurzel) {
    if (!RE) return;
    const gang = document.createTreeWalker(wurzel, NodeFilter.SHOW_TEXT, {
      acceptNode(n) {
        if (!n.nodeValue || n.nodeValue.trim().length < 2) return NodeFilter.FILTER_REJECT;
        const el = n.parentElement;
        if (!el || el.closest(VERBOTEN)) return NodeFilter.FILTER_REJECT;
        return NodeFilter.FILTER_ACCEPT;
      }
    });
    const knoten = [];
    while (gang.nextNode()) knoten.push(gang.currentNode);
    const schonDa = new WeakMap();
    for (const n of knoten) {
      const text = n.nodeValue;
      RE.lastIndex = 0;
      if (!RE.test(text)) continue;
      RE.lastIndex = 0;
      const b = block(n) || n.parentElement;
      let gesehen = schonDa.get(b);
      if (!gesehen) { gesehen = new Set(); schonDa.set(b, gesehen); }
      const imSvg = !!(n.parentElement && n.parentElement.namespaceURI === "http://www.w3.org/2000/svg");
      const frag = document.createDocumentFragment();
      let pos = 0, m, etwas = false;
      while ((m = RE.exec(text))) {
        const idx = KARTE.get(m[1]);
        if (idx === undefined || gesehen.has(idx)) continue;
        gesehen.add(idx);
        etwas = true;
        if (m.index > pos) frag.appendChild(document.createTextNode(text.slice(pos, m.index)));
        const s = imSvg ? document.createElementNS("http://www.w3.org/2000/svg", "tspan") : document.createElement("span");
        s.setAttribute("class", "q-begriff");
        s.setAttribute("data-b", String(idx));
        if (!imSvg) { s.tabIndex = 0; s.setAttribute("role", "button"); }
        s.textContent = m[1];
        frag.appendChild(s);
        pos = m.index + m[1].length;
      }
      if (!etwas) continue;
      if (pos < text.length) frag.appendChild(document.createTextNode(text.slice(pos)));
      n.parentNode.replaceChild(frag, n);
    }
  }

  // ---------- das kleine Fenster ----------
  let fenster = null, aktuell = null, festgehalten = false, zuTimer = null;

  function fensterBauen() {
    fenster = document.createElement("div");
    fenster.id = "q-erkl";
    fenster.hidden = true;
    fenster.setAttribute("role", "dialog");
    document.body.appendChild(fenster);
    fenster.addEventListener("mouseenter", () => clearTimeout(zuTimer));
    fenster.addEventListener("mouseleave", () => { if (!festgehalten) spaeterZu(); });
    fenster.addEventListener("click", (e) => {
      e.stopPropagation();
      const k = e.target.closest("[data-qe]");
      if (!k) return;
      if (k.dataset.qe === "zu") zu();
      if (k.dataset.qe === "sag") sagen(LISTE[+fenster.dataset.b]);
      if (k.dataset.qe.indexOf("sp-") === 0) spSet(k.dataset.qe.slice(3));
    });
  }

  function sagen(b) {
    if (!b) return;
    const text = b.sag || b.t;
    if (window.TTSManager && typeof window.TTSManager.speak === "function") { window.TTSManager.speak(text, "de"); return; }
    try { const u = new SpeechSynthesisUtterance(text); u.lang = "de-DE"; speechSynthesis.cancel(); speechSynthesis.speak(u); } catch (_) {}
  }

  function zeigen(el, fest) {
    const b = LISTE[+el.getAttribute("data-b")];
    if (!b) return;
    clearTimeout(zuTimer);
    if (aktuell && aktuell !== el) aktuell.classList.remove("q-begriff--an");
    aktuell = el;
    festgehalten = !!fest;
    el.classList.add("q-begriff--an");
    fenster.dataset.b = el.getAttribute("data-b");
    fenster.innerHTML =
      `<div class="qe-kopf"><div class="qe-titel">${esc(b.t)}</div>
         <button type="button" data-qe="sag" title="anhören / послушать">🔊</button>
         <button type="button" data-qe="zu" title="schließen">✕</button></div>
       ${b.sp ? `<div class="qe-sp">🗣 ${esc(b.sp)}</div>` : ""}
       ${spGet() === "de" && b.e_de
         ? `<div class="qe-e">${esc(b.e_de)}</div>${b.auch_de ? `<div class="qe-auch">≈ ${esc(b.auch_de)}</div>` : ""}`
         : `${b.ru ? `<div class="qe-ru">🇷🇺 ${esc(b.ru)}</div>` : ""}
            ${b.e ? `<div class="qe-e">${esc(b.e)}</div>` : ""}
            ${b.auch ? `<div class="qe-auch">≈ ${esc(b.auch)}</div>` : ""}
            ${spGet() === "de" ? `<div class="qe-auch">(noch nicht auf Deutsch)</div>` : ""}`}
       <div class="qe-spw">${SPRACHEN.map(([k, n]) => `<button type="button" data-qe="sp-${k}" class="${k === spGet() ? "an" : ""}">${n}</button>`).join("")}</div>
       ${b.bild ? `<div class="qe-bild" data-bild="${esc(b.bild)}"><span class="qe-bild-lade">🖼 …</span></div>` : ""}
       <div class="qe-gl"><a href="/pages/faecher/glossar.html#w=${encodeURIComponent(String(b.t).replace(/\s*\(.*\)\s*$/, ""))}" target="_blank" rel="noopener">📘 im Glossar öffnen</a></div>`;
    fenster.hidden = false;
    platz(el);
    if (b.bild) bildLaden(b.bild, el);
  }

  /* 2026-12-13: das Bild im Fenster (Stilvorlage: sehen statt nur lesen).
     b.bild = Titel des Artikels in der deutschen Wikipedia (z. B. "Bernstein")
     oder eine volle Adresse eines eigenen Bildes (https://… oder /assets/…).
     Geladen wird nur die kleine Vorschau (Datei vom Wikimedia-Server, ohne Anmeldung).
     RU: картинка в окошке – маленькое превью из Wikipedia, без входа в аккаунт. */
  const BILD_CACHE = {};
  function bildHolen(name) {
    if (BILD_CACHE[name]) return BILD_CACHE[name];
    if (/^(https?:)?\/\//.test(name) || name.charAt(0) === "/")
      return (BILD_CACHE[name] = Promise.resolve({ src: name, link: "", quelle: "" }));
    const url = "https://de.wikipedia.org/api/rest_v1/page/summary/" + encodeURIComponent(name.replace(/ /g, "_"));
    BILD_CACHE[name] = fetch(url).then((r) => (r.ok ? r.json() : null)).then((d) => {
      if (!d || !d.thumbnail || !d.thumbnail.source) return null;
      return { src: d.thumbnail.source, link: (d.content_urls && d.content_urls.desktop && d.content_urls.desktop.page) || "", quelle: "Wikipedia" };
    }).catch(() => { delete BILD_CACHE[name]; return null; });
    return BILD_CACHE[name];
  }
  function bildLaden(name, el) {
    bildHolen(name).then((bi) => {
      const box = fenster && fenster.querySelector(".qe-bild");
      if (box && box.dataset.bild !== name) return;
      if (!box) return; // Fenster inzwischen zu oder anderes Wort
      if (!bi) { box.remove(); platz(el); return; } // kein Netz oder kein Bild → einfach ohne
      const img = new Image();
      img.alt = "";
      img.onload = () => { box.innerHTML = ""; box.appendChild(img);
        if (bi.quelle) box.insertAdjacentHTML("beforeend", `<a class="qe-quelle" href="${esc(bi.link)}" target="_blank" rel="noopener">Bild: ${esc(bi.quelle)}</a>`);
        platz(el); };
      img.onerror = () => { box.remove(); platz(el); };
      img.src = bi.src;
    });
  }

  // Platz suchen: unter dem Wort, sonst darüber
  function platz(el) {
    if (!fenster || fenster.hidden) return;
    const r = el.getBoundingClientRect();
    const w = fenster.offsetWidth, h = fenster.offsetHeight;
    let x = Math.min(Math.max(8, r.left + r.width / 2 - w / 2), window.innerWidth - w - 8);
    let y = r.bottom + 8;
    if (y + h > window.innerHeight - 8) y = Math.max(8, r.top - h - 8);
    fenster.style.left = x + "px";
    fenster.style.top = y + "px";
  }

  function zu() {
    clearTimeout(zuTimer);
    if (fenster) fenster.hidden = true;
    if (aktuell) aktuell.classList.remove("q-begriff--an");
    aktuell = null; festgehalten = false;
  }
  function spaeterZu() { clearTimeout(zuTimer); zuTimer = setTimeout(zu, 350); }

  function ereignisse() {
    const ziel = (e) => (e.target && e.target.closest ? e.target.closest(".q-begriff") : null);
    let zeigTimer = null;
    document.addEventListener("mouseover", (e) => {
      const el = ziel(e);
      if (!el || festgehalten) return;
      clearTimeout(zeigTimer);
      zeigTimer = setTimeout(() => zeigen(el, false), 220);
    });
    document.addEventListener("mouseout", (e) => {
      const el = ziel(e);
      if (!el) return;
      clearTimeout(zeigTimer);
      if (!festgehalten) spaeterZu();
    });
    // Klick / Antippen: festhalten (bleibt offen, bis ✕ oder woanders tippen)
    document.addEventListener("click", (e) => {
      const el = ziel(e);
      if (el) {
        e.preventDefault(); e.stopPropagation();
        if (aktuell === el && festgehalten) zu(); else zeigen(el, true);
        return;
      }
      if (fenster && !fenster.hidden && !e.target.closest("#q-erkl")) zu();
    }, true);
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") zu();
      if ((e.key === "Enter" || e.key === " ") && document.activeElement && document.activeElement.classList.contains("q-begriff")) {
        e.preventDefault(); zeigen(document.activeElement, true);
      }
    });
    window.addEventListener("scroll", () => { if (!festgehalten) zu(); }, { passive: true });
  }

  function start() {
    if (!aktiv()) return;
    const go = () => {
      if (!vorbereiten()) return;
      const st = document.createElement("style");
      st.textContent = CSS;
      document.head.appendChild(st);
      fensterBauen();
      ereignisse();
      markieren(document.body);
      // Inhalte, die später kommen (z. B. aufgeklappte Lösungen, Spiele) – kurz danach noch einmal
      setTimeout(() => markieren(document.body), 1500);
    };
    if (window.Q_BEGRIFFE) return go();
    const s = document.createElement("script");
    s.src = DATEN;
    s.onload = go;
    document.head.appendChild(s);
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", start);
  else start();
})();
