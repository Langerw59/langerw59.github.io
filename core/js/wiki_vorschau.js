/* ============================================================
   DE: die Wikipedia-Vorschau (2026-12-10, mit Claude)
       Wie bei Wikipedia: Maus über einen Link → kleines Fenster mit Bild,
       Name, Lebensjahren (bei Personen) und 2–3 Sätzen. Klick → Artikel in neuem Tab.
       iPhone/iPad: 1. Antippen → Fenster, im Fenster „weiterlesen“ antippen.
       Bild und Text kommen live von Wikipedia (nichts wird kopiert).
       Sprache: folgt dem Schalter „die Sprache der Erklärung“ (DE/RU);
       fehlt im russischen Artikel das Bild, wird das deutsche genommen.
       Benutzung im HTML:
         <a data-wiki="Charles_Augustin_de_Coulomb">Coulomb</a>
         (Titel = deutscher Wikipedia-Artikel, wie in der Adresse de.wikipedia.org/wiki/…)
         2026-12-18: data-wiki-sp="en" / "it" → Vorschau aus der englischen/italienischen Wikipedia
   RU: Окошко-предпросмотр Википедии: навести мышь → фото, имя, годы жизни,
       2–3 предложения. Клик → статья в новой вкладке. На iPhone: 1-е касание – окошко.
   Wird automatisch von core_init.js geladen.
   ============================================================ */
(function () {
  "use strict";
  if (window.__WIKI_VORSCHAU__) return;
  window.__WIKI_VORSCHAU__ = true;

  const esc = (s) => String(s == null ? "" : s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const sprache = () => (window.QSprache ? QSprache.get() : (document.documentElement.getAttribute("data-erkl") === "ru" ? "ru" : "de"));
  const touch = () => window.matchMedia && matchMedia("(hover: none)").matches;
  const cache = {};

  const CSS = `
  a[data-wiki]{text-decoration:underline;text-decoration-style:solid;text-underline-offset:2px}
  a[data-wiki]::after{content:"W";font:700 .62em Georgia,serif;vertical-align:super;margin-left:2px;opacity:.55}
  #q-wiki{position:fixed;z-index:10060;width:min(460px,94vw);display:flex;background:#fff;color:#202122;
    border:1px solid #c8ccd1;border-radius:6px;box-shadow:0 6px 26px rgba(0,0,0,.25);overflow:hidden;
    font:15px/1.45 system-ui,Segoe UI,Arial,sans-serif;text-align:left}
  html[data-theme="dark"] #q-wiki{background:#1e2430;color:#e8ebf1;border-color:#3a4250}
  #q-wiki[hidden]{display:none}
  #q-wiki .qw-text{flex:1;padding:12px 14px;min-width:0}
  #q-wiki .qw-name{font-weight:800;font-size:16px}
  #q-wiki .qw-jahre{font-weight:600;opacity:.75;white-space:nowrap}
  #q-wiki .qw-besch{font-size:13px;opacity:.7;margin:1px 0 6px}
  #q-wiki .qw-auszug{font-size:14px;display:-webkit-box;-webkit-line-clamp:8;-webkit-box-orient:vertical;overflow:hidden}
  #q-wiki .qw-fuss{margin-top:8px;font-size:13px;display:flex;justify-content:space-between;gap:8px;align-items:center}
  #q-wiki .qw-fuss a{color:#3366cc;font-weight:600;text-decoration:none}
  html[data-theme="dark"] #q-wiki .qw-fuss a{color:#8ab4f8}
  #q-wiki .qw-quelle{opacity:.55}
  #q-wiki .qw-bild{width:170px;flex:0 0 170px;background:#eaecf0 center/cover no-repeat}
  #q-wiki.qw-ohnebild .qw-bild{display:none}
  @media (max-width:420px){#q-wiki .qw-bild{width:110px;flex-basis:110px}}`;

  let fenster, offenFuer = null, timerAuf = null, timerZu = null;

  function bauen() {
    if (fenster) return;
    const st = document.createElement("style"); st.textContent = CSS; document.head.appendChild(st);
    fenster = document.createElement("div");
    fenster.id = "q-wiki"; fenster.hidden = true; fenster.className = "kein-erklaerer";
    fenster.addEventListener("mouseenter", () => clearTimeout(timerZu));
    fenster.addEventListener("mouseleave", () => spaeterZu());
    document.body.appendChild(fenster);
  }

  async function json(url) {
    const r = await fetch(url, { headers: { "Api-User-Agent": "Quantura-Lernseite (langerw59.github.io)" } });
    if (!r.ok) throw new Error(r.status);
    return r.json();
  }
  const jahr = (claim) => {
    try {
      const t = claim[0].mainsnak.datavalue.value.time; // "+1736-06-14T00:00:00Z"
      const m = t.match(/^([+-])0*(\d+)-/); return (m[1] === "-" ? "-" : "") + m[2];
    } catch (_) { return ""; }
  };

  // 2026-12-18: Artikel nicht gefunden (falscher Titel) → bei Wikipedia nach dem Titel suchen
  //   RU: если статьи с таким названием нет – ищем похожую через поиск Википедии
  const summaryUrl = (t) => "https://de.wikipedia.org/api/rest_v1/page/summary/" + encodeURIComponent(t);
  async function deutschHolen(titel) {
    try { return await json(summaryUrl(titel)); }
    catch (fehler) {
      const suche = async (q) => {
        const r = await json("https://de.wikipedia.org/w/api.php?action=opensearch&format=json&origin=*&limit=1&search=" + encodeURIComponent(q));
        return r && r[1] && r[1][0];
      };
      const roh = titel.replace(/_/g, " ");
      const gefunden = (await suche(roh)) || (await suche(roh.replace(/\s*\([^)]*\)\s*$/, "")));
      if (!gefunden) throw fehler;
      return json(summaryUrl(gefunden));
    }
  }

  // Daten holen: deutscher Artikel (Bild) + Wikidata (Lebensjahre, russischer Titel) + ggf. russischer Artikel
  async function laden(titel, sp) {
    const key = titel + "|" + sp;
    if (cache[key]) return cache[key];
    cache[key] = (async () => {
      const de = await deutschHolen(titel);
      const d = { name: de.title, besch: de.description || "", auszug: de.extract || "",
        bild: (de.thumbnail && de.thumbnail.source) || "", url: (de.content_urls && de.content_urls.desktop.page) || ("https://de.wikipedia.org/wiki/" + encodeURIComponent(titel)),
        jahre: "", quelle: "de.wikipedia.org" };
      if (de.wikibase_item) {
        try {
          const wd = await json("https://www.wikidata.org/w/api.php?action=wbgetentities&format=json&origin=*&props=claims|sitelinks&sitefilter=" + (sp === "de" ? "ruwiki" : sp + "wiki") + "&ids=" + de.wikibase_item);
          const e = wd.entities[de.wikibase_item];
          const istMensch = e.claims && e.claims.P31 && e.claims.P31.some((c) => c.mainsnak.datavalue && c.mainsnak.datavalue.value.id === "Q5");
          if (istMensch) {
            const g = jahr(e.claims.P569), t = jahr(e.claims.P570);
            if (g) d.jahre = "(" + g + "–" + (t || "") + ")";
          }
          // 2026-12-18: nicht nur Russisch – jede Sprache (data-wiki-sp="en"/"it" an den Länder-Karteikarten)
          if (sp !== "de" && e.sitelinks && e.sitelinks[sp + "wiki"]) {
            const ru = await json("https://" + sp + ".wikipedia.org/api/rest_v1/page/summary/" + encodeURIComponent(e.sitelinks[sp + "wiki"].title));
            d.name = ru.title || d.name; d.besch = ru.description || ""; d.auszug = ru.extract || d.auszug;
            if (ru.thumbnail && ru.thumbnail.source) d.bild = ru.thumbnail.source;
            d.url = (ru.content_urls && ru.content_urls.desktop.page) || d.url; d.quelle = sp + ".wikipedia.org";
          }
        } catch (_) { /* ohne Lebensjahre weiter */ }
      }
      return d;
    })();
    cache[key].catch(() => delete cache[key]);
    return cache[key];
  }

  function platzieren(link) {
    const r = link.getBoundingClientRect(), w = fenster.offsetWidth, h = fenster.offsetHeight;
    let x = Math.min(Math.max(8, r.left), innerWidth - w - 8);
    let y = r.bottom + 8;
    if (y + h > innerHeight - 8) y = Math.max(8, r.top - h - 8);
    fenster.style.left = x + "px"; fenster.style.top = y + "px";
  }

  async function oeffnen(link) {
    bauen();
    clearTimeout(timerZu);
    offenFuer = link;
    const sp = link.dataset.wikiSp || sprache();
    const weiter = sp === "ru" ? "читать в Википедии ↗" : "weiterlesen bei Wikipedia ↗";
    fenster.className = "kein-erklaerer qw-ohnebild";
    fenster.innerHTML = `<div class="qw-text"><div class="qw-name">${esc(link.textContent)}</div><div class="qw-besch">${sp === "ru" ? "загружается …" : "wird geladen …"}</div></div>`;
    fenster.hidden = false; platzieren(link);
    try {
      const d = await laden(link.dataset.wiki, sp);
      if (offenFuer !== link) return;
      fenster.className = "kein-erklaerer" + (d.bild ? "" : " qw-ohnebild");
      fenster.innerHTML =
        `<div class="qw-text">
          <div class="qw-name">${esc(d.name)} <span class="qw-jahre">${esc(d.jahre)}</span></div>
          ${d.besch ? `<div class="qw-besch">${esc(d.besch)}</div>` : ""}
          <div class="qw-auszug">${esc(d.auszug)}</div>
          <div class="qw-fuss"><a href="${esc(d.url)}" target="_blank" rel="noopener">${weiter}</a><span class="qw-quelle">${esc(d.quelle)}</span></div>
        </div>
        <div class="qw-bild" ${d.bild ? `style="background-image:url('${esc(d.bild)}')"` : ""}></div>`;
      // der Link selbst zeigt auf denselben Artikel (gleiche Sprache)
      link.href = d.url;
      platzieren(link);
    } catch (_) {
      if (offenFuer !== link) return;
      fenster.innerHTML = `<div class="qw-text"><div class="qw-name">${esc(link.textContent)}</div><div class="qw-besch">${sp === "ru" ? "Нет связи с Википедией." : "Wikipedia ist gerade nicht erreichbar."}</div>
        <div class="qw-fuss"><a href="${esc(link.href)}" target="_blank" rel="noopener">${weiter}</a></div></div>`;
    }
  }
  function zu() { if (fenster) fenster.hidden = true; offenFuer = null; }
  function spaeterZu() { clearTimeout(timerAuf); clearTimeout(timerZu); timerZu = setTimeout(zu, 300); }

  function vorbereiten(root) {
    (root || document).querySelectorAll("a[data-wiki]").forEach((a) => {
      if (a.dataset.wikiFertig) return; a.dataset.wikiFertig = "1";
      if (!a.getAttribute("href")) a.href = "https://de.wikipedia.org/wiki/" + encodeURIComponent(a.dataset.wiki);
      a.target = "_blank"; a.rel = "noopener";
      a.addEventListener("mouseenter", () => { if (touch()) return; clearTimeout(timerZu); clearTimeout(timerAuf); timerAuf = setTimeout(() => oeffnen(a), 350); });
      a.addEventListener("mouseleave", () => { if (!touch()) spaeterZu(); });
      a.addEventListener("click", (e) => {
        if (!touch()) return;                       // PC: Klick öffnet direkt den Artikel
        if (offenFuer === a && fenster && !fenster.hidden) return; // 2. Antippen → Artikel
        e.preventDefault(); oeffnen(a);
      });
    });
  }

  document.addEventListener("click", (e) => {
    if (!fenster || fenster.hidden) return;
    if (e.target.closest("#q-wiki") || e.target.closest("a[data-wiki]")) return;
    zu();
  });
  document.addEventListener("keydown", (e) => { if (e.key === "Escape") zu(); });
  window.addEventListener("scroll", () => { if (touch()) zu(); }, { passive: true });
  document.addEventListener("q-sprache", () => { if (offenFuer && fenster && !fenster.hidden) oeffnen(offenFuer); });

  window.QWikiVorschau = { vorbereiten };
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", () => vorbereiten()); else vorbereiten();
})();
