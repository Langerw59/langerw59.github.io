/* ============================================================
   DE: Etagen-Menü in der Kopfleiste (2026-11-25, umgebaut 2026-12-10).
       Schritt für Schritt aufklappen wie im Windows-Menü:
         die Etage ▾  →  das Fach / der Bereich ›  →  die Seite
       Dazu ein Knopf „🎮 die Spiele ▾“: alle Spiele aus allen Etagen
       in einem Fenster (sie bleiben trotzdem in ihren Fächern).
       Auf jeder Seite eines Fachs zeigt die Fach-Leiste darunter
       den Weg (Etage › Fach) und nur die Seiten dieses Fachs.
       Daten: /core/js/etagen_daten.js. Wird von core_init.js geladen.
   RU: Меню по шагам: этаж ▾ → фах › → страница. Кнопка «die Spiele»
       собирает все игры. Полоса фаха показывает путь и только его страницы.
   ============================================================ */
(function () {
  if (window.__ETAGEN_MENUE__) return;
  window.__ETAGEN_MENUE__ = true;

  const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const pfadOhneIndex = (p) => p.replace(/#.*$/, "").replace(/\/index\.html$/, "/");
  const hier = pfadOhneIndex(window.location.pathname);
  const hierHash = window.location.hash;
  const istHier = (url) => {
    if (!url || pfadOhneIndex(url) !== hier) return false;
    const h = (url.match(/#.*$/) || [""])[0];
    return !h || !hierHash || h === hierHash;
  };
  const alle = (r) => (Array.isArray(r[4]) ? r[4] : [r]);
  const gruppeHier = (g) => g.r.some((r) => alle(r).some((u) => istHier(u[1])));
  const schmal = () => window.matchMedia("(max-width: 760px), (hover: none)").matches;

  function daten(fertig) {
    if (window.Q_ETAGEN) return fertig();
    const s = document.createElement("script");
    s.src = "/core/js/etagen_daten.js";
    s.onload = fertig;
    document.head.appendChild(s);
  }

  function bauen() {
    const kopf = document.querySelector("header.kopf2");
    const nav = kopf && kopf.querySelector(".kopf2__menue");
    if (!nav || !window.Q_ETAGEN || nav.dataset.etagen) return;
    nav.dataset.etagen = "1";
    nav.innerHTML = "";

    const fenster = document.createElement("div");
    fenster.className = "etm__fenster etm__fenster--stufen";
    fenster.hidden = true;
    kopf.appendChild(fenster);

    let offenId = null;
    const knoepfe = {};

    function zu() {
      fenster.hidden = true;
      offenId = null;
      document.body.classList.remove("etm-offen");
      Object.values(knoepfe).forEach((k) => k.setAttribute("aria-expanded", "false"));
    }

    // eine Seite (Link) – oder ein kleines Untermenü (5. Feld = Liste der Unterpunkte)
    function raum(r) {
      if (Array.isArray(r[4])) {
        const offen = r[4].some((u) => istHier(u[1]));
        return `<details class="etm__unter"${offen ? " open" : ""}><summary class="etm__raum">${esc(r[0])} <span class="etm__unterpfeil">▸</span>${r[2] ? `<small>${esc(r[2])}</small>` : ""}</summary>
          <div class="etm__unterliste">${r[4].map(raum).join("")}</div></details>`;
      }
      const ist = istHier(r[1]);
      const extern = /^https?:/.test(r[1] || "");
      const neu = r[5] === "neu";
      return `<a href="${esc(r[1])}"${extern || neu ? ' target="_blank" rel="noopener"' : ""}${neu ? " data-neues-fenster" : ""} class="etm__raum${r[3] === "idee" ? " etm__idee" : ""}${ist ? " etm__ist-hier" : ""}"${ist ? ' aria-current="page"' : ""}>${esc(r[0])}${extern || neu ? " ↗" : ""}${r[2] ? `<small>${esc(r[2])}</small>` : ""}</a>`;
    }

    // Fenster genau unter den Knopf setzen (am Computer); auf dem Handy volle Breite
    function setzen(k) {
      if (schmal()) { fenster.style.left = ""; return; }
      const kr = kopf.getBoundingClientRect(), br = k.getBoundingClientRect();
      const max = kr.width - 330;
      fenster.style.left = Math.max(8, Math.min(br.left - kr.left, max)) + "px";
    }

    // Stufe 1: die Etage → Liste der Fächer/Bereiche; Stufe 2: › klappt die Seiten auf
    function aufEtage(e, k) {
      offenId = e.id;
      Object.entries(knoepfe).forEach(([id, kk]) => kk.setAttribute("aria-expanded", String(id === e.id)));
      fenster.style.setProperty("--etm-farbe", e.farbe);
      fenster.innerHTML =
        `<div class="etm__kopf"><b>${esc(e.nr)} · ${esc(e.name)}</b><button type="button" class="etm__zu" aria-label="Schließen">✕</button></div>
         ${e.eingang ? `<a href="${esc(e.eingang)}" class="etm__zeile etm__zeile--eingang">➜ Eingang zur Etage</a>` : ""}
         ${e.gruppen.map((g, i) =>
           `<div class="etm__stufe${gruppeHier(g) ? " etm__stufe--hier" : ""}" data-i="${i}">
              <button type="button" class="etm__zeile" aria-expanded="false" title="${esc(g.info || "")}">${esc(g.t)}<span class="etm__weiter">›</span></button>
              <div class="etm__seiten"><div class="etm__seiten-titel">${esc(g.t)}</div>${g.r.map(raum).join("")}</div>
            </div>`).join("")}`;
      fertigMachen(k);
    }

    // der Knopf „die Spiele“: alle Spiele, nach Fächern sortiert
    function aufSpiele(k) {
      offenId = "spiele";
      Object.entries(knoepfe).forEach(([id, kk]) => kk.setAttribute("aria-expanded", String(id === "spiele")));
      fenster.style.setProperty("--etm-farbe", "#c0563a");
      const S = window.Q_SPIELE || [];
      const faecher = [...new Set(S.map((s) => s[2]))];
      fenster.innerHTML =
        `<div class="etm__kopf"><b>🎮 die Spiele</b><button type="button" class="etm__zu" aria-label="Schließen">✕</button></div>
         <div class="etm__spielliste">${faecher.map((f) =>
           `<div class="etm__seiten-titel">${esc(f)}</div>${S.filter((s) => s[2] === f).map((s) =>
             `<a href="${esc(s[4])}" class="etm__raum${istHier(s[4]) ? " etm__ist-hier" : ""}"${s[6] ? ' target="_blank" rel="noopener" data-neues-fenster' : ""}>${s[0]} ${esc(s[1])}${s[6] ? " ↗" : ""}<small>${esc(s[5])}</small></a>`).join("")}`).join("")}
           <a href="/pages/spielzimmer.html" class="etm__zeile etm__zeile--eingang">➜ das Spielzimmer – alle als Karten</a>
         </div>`;
      fertigMachen(k);
    }

    function fertigMachen(k) {
      fenster.querySelector(".etm__zu").addEventListener("click", zu);
      // Fach antippen/anklicken = aufklappen (am Computer reicht auch die Maus darüber)
      fenster.querySelectorAll(".etm__stufe").forEach((st) => {
        const b = st.querySelector(".etm__zeile");
        const oeffnen = (nurDieses) => {
          fenster.querySelectorAll(".etm__stufe").forEach((x) => {
            const an = x === st ? (nurDieses ? true : !x.classList.contains("offen")) : false;
            x.classList.toggle("offen", an);
            x.querySelector(".etm__zeile").setAttribute("aria-expanded", String(an));
          });
        };
        b.addEventListener("click", () => oeffnen(false));
        st.addEventListener("mouseenter", () => { if (!schmal()) oeffnen(true); });
      });
      // am Computer: das Fach der aktuellen Seite gleich aufgeklappt zeigen
      const hierSt = fenster.querySelector(".etm__stufe--hier");
      if (hierSt && !schmal()) hierSt.classList.add("offen");
      setzen(k);
      fenster.hidden = false;
      document.body.classList.add("etm-offen");
    }

    function knopf(id, kurz, name, farbe, titel, istHierNow, klick) {
      const k = document.createElement("button");
      k.type = "button";
      k.className = "nav-link etm__knopf";
      k.style.setProperty("--etm-farbe", farbe);
      k.setAttribute("aria-expanded", "false");
      k.title = titel;
      k.innerHTML = `${kurz ? `<span class="etm__nr">${esc(kurz)}</span>` : ""}<span class="etm__name">${esc(name)}</span><span class="etm__pfeil">▾</span>`;
      if (istHierNow) k.classList.add("ist-hier");
      k.addEventListener("click", (ev) => {
        ev.stopPropagation();
        offenId === id ? zu() : klick(k);
      });
      knoepfe[id] = k;
      nav.appendChild(k);
    }

    for (const e of window.Q_ETAGEN) {
      if (e.id === "eg") continue;   // das Erdgeschoss = Q Quantura (Logo links)
      const da = e.gruppen.some(gruppeHier) || (e.eingang && istHier(e.eingang));
      knopf(e.id, e.kurz, e.name, e.farbe, `${e.nr} · ${e.name}`, da, (k) => aufEtage(e, k));
    }
    if ((window.Q_SPIELE || []).length) {
      const da = window.Q_SPIELE.some((s) => istHier(s[4])) || istHier("/pages/spielzimmer.html");
      knopf("spiele", "", "🎮 die Spiele", "#c0563a", "alle Spiele aus allen Etagen", da, (k) => aufSpiele(k));
    }

    // die Fach-Leiste: Weg (Etage › Fach) + nur die Seiten dieses Fachs
    // RU: полоса фаха – путь и только страницы этого фаха
    for (const e of window.Q_ETAGEN) {
      if (e.keller || e.id === "eg") continue;
      const g = e.gruppen.find(gruppeHier);
      if (!g) continue;
      const links = g.r.flatMap(alle).filter((r) => r[1] && r[3] !== "idee");
      const leiste = document.createElement("div");
      leiste.className = "etm__bereich";
      leiste.style.setProperty("--etm-farbe", e.farbe);
      leiste.innerHTML = `<div class="etm__bereich-innen"><span class="etm__bereich-name"><span class="etm__nr">${esc(e.kurz)}</span><span class="etm__weg">${esc(e.name)} ›</span> ${esc(g.t)}:</span>${
        links.map((r) => `<a href="${esc(r[1])}" class="etm__reiter${istHier(r[1]) ? " etm__reiter--hier" : ""}"${/^https?:/.test(r[1]) || r[5] === "neu" ? ' target="_blank" rel="noopener"' : ""}>${esc(r[0])}</a>`).join("")}</div>`;
      kopf.appendChild(leiste);
      break;
    }

    fenster.addEventListener("click", (ev) => {
      ev.stopPropagation();
      if (ev.target.closest("a")) zu();   // nach Klick auf eine Seite Fenster schließen
    });
    window.addEventListener("pageshow", zu);
    window.addEventListener("pagehide", zu);
    window.addEventListener("resize", () => { if (!fenster.hidden && knoepfe[offenId]) setzen(knoepfe[offenId]); });
    document.addEventListener("click", zu);
    document.addEventListener("keydown", (ev) => { if (ev.key === "Escape") zu(); });
  }

  function warten(n) {
    if (document.querySelector("header.kopf2 .kopf2__menue")) return daten(bauen);
    if (n < 50) setTimeout(() => warten(n + 1), 100);
  }
  warten(0);
})();
