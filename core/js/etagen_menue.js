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
  // 2026-12-12: mit #Anker (z. B. der Urlaubsplaner) wird nur der passende Punkt markiert;
  // ohne Anker in der Adresse der erste Anker-Punkt dieser Seite (nicht alle auf einmal).
  // RU: подсвечивается только нужный пункт с #якорем, а не все сразу.
  let hierHash = window.location.hash;
  const ersterAnker = {};
  // 2026-12-19 (Seitenvorlage): im Menü stehen nur die Bereiche. Auf einer Unterseite
  // (Lektion, Modul, Rechner …) wird der Bereich markiert, zu dem sie gehört:
  // zuerst „gehört zu“ aus Q_UNTERSEITEN, sonst die Übersicht im selben Ordner.
  // RU: на подстранице подсвечивается её раздел в меню.
  let eltern;
  const elternErster = {};
  const elternVon = () => {
    if (eltern !== undefined || !window.Q_ETAGEN) return eltern || null;
    eltern = null;
    const menue = [];
    window.Q_ETAGEN.forEach((e) => e.gruppen.forEach((g) => g.r.forEach((r) =>
      alle(r).forEach((u) => { if (u[1] && !/^https?:/.test(u[1])) menue.push(pfadOhneIndex(u[1])); }))));
    if (menue.includes(hier)) return null;
    const u = (window.Q_UNTERSEITEN || []).find((x) => x[4] && pfadOhneIndex(x[1]) === hier);
    if (u) return (eltern = pfadOhneIndex(u[4]));
    let best = "";
    menue.forEach((m) => { if (m.length > 1 && m.endsWith("/") && hier.startsWith(m) && m.length > best.length) best = m; });
    return (eltern = best || null);
  };
  const istHier = (url) => {
    if (url && pfadOhneIndex(url) !== hier && elternVon() && pfadOhneIndex(url) === eltern) {
      const h = (url.match(/#.*$/) || [""])[0];
      if (!h) return true;
      elternErster[eltern] = elternErster[eltern] || h;
      return h === elternErster[eltern];
    }
    if (!url || pfadOhneIndex(url) !== hier) return false;
    const h = (url.match(/#.*$/) || [""])[0];
    if (!h) return true;
    if (!hierHash) { ersterAnker[hier] = ersterAnker[hier] || h; return h === ersterAnker[hier]; }
    return h === hierHash;
  };
  // Anker wechselt ohne neues Laden der Seite → Markierung in der Seitenleiste nachziehen
  window.addEventListener("hashchange", () => {
    hierHash = window.location.hash;
    document.querySelectorAll(".sl a[href], .etm a[href]").forEach((a) => {
      const u = a.getAttribute("href") || "";
      if (!/#/.test(u) || pfadOhneIndex(u) !== hier) return;
      const ja = istHier(u);
      a.classList.toggle(a.classList.contains("sl__seite") ? "sl__hier" : "etm__ist-hier", ja);
      if (ja) a.setAttribute("aria-current", "page"); else a.removeAttribute("aria-current");
    });
  });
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

    // 2026-12-10: zwei Ansichten zum Ausprobieren – A „das Menü oben“ / B „die Seitenleiste links“
    // RU: два вида на выбор – меню вверху (A) или колонка слева (B); запоминается на каждом устройстве
    // seit 2026-12-10 ist die Seitenleiste der Normalfall; „Menü oben“ nur noch, wenn man es ausdrücklich wählt
    let modus = "leiste";
    try { modus = localStorage.getItem("q_navi_v1") === "menue" ? "menue" : "leiste"; } catch (e) {}
    const wechsel = document.createElement("button");
    wechsel.type = "button";
    wechsel.className = "nav-link etm__knopf etm__wechsel";
    wechsel.innerHTML = modus === "leiste" ? "☰ <span class=\"etm__name\">die Seitenleiste</span>" : "▤ <span class=\"etm__name\">Leiste links</span>";
    wechsel.title = modus === "leiste" ? "Seitenleiste auf/zu – lange drücken oder Doppelklick: zurück zum Menü oben" : "die Seitenleiste links zeigen (Ansicht B ausprobieren)";
    nav.appendChild(wechsel);
    const setzeModus = (m) => { try { localStorage.setItem("q_navi_v1", m); } catch (e) {} location.reload(); };
    if (modus === "leiste") {
      leisteBauen(kopf, nav, wechsel, () => setzeModus("menue"));
      return;
    }
    wechsel.addEventListener("click", (ev) => { ev.stopPropagation(); setzeModus("leiste"); });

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

    // Maus verlässt Knopf und Fenster → nach kurzer Pause schließen (damit man bequem hinüberfahren kann)
    let zuTimer = null;
    function spaeterZu() {
      if (schmal()) return;
      clearTimeout(zuTimer);
      zuTimer = setTimeout(zu, 400);
    }
    fenster.addEventListener("mouseenter", () => clearTimeout(zuTimer));
    fenster.addEventListener("mouseleave", spaeterZu);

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
        // Computer: Klick öffnet (zu geht es mit der Maus weg oder ✕); Handy: Klick auf/zu
        if (offenId === id && schmal()) zu(); else if (offenId !== id) klick(k);
      });
      // 2026-12-10: am Computer öffnet sich das Fenster schon, wenn die Maus darüber fährt
      // RU: на компьютере окно открывается уже при наведении мышки
      k.addEventListener("mouseenter", () => {
        if (schmal()) return;
        clearTimeout(zuTimer);
        if (offenId !== id) klick(k);
      });
      k.addEventListener("mouseleave", spaeterZu);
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
      // ein Untermenü (z. B. „der Grundkurs“) erscheint als EIN Reiter – er führt zu seiner ersten Seite
      // und ist markiert, wenn man auf irgendeiner seiner Seiten ist. RU: подменю = одна вкладка
      const links = g.r.map((r) => Array.isArray(r[4])
        ? [r[0], (r[4].find((u) => u[1]) || [])[1], "", "", "", "", r[4].some((u) => istHier(u[1]))]
        : r).filter((r) => r[1] && r[3] !== "idee");
      const leiste = document.createElement("div");
      leiste.className = "etm__bereich";
      leiste.style.setProperty("--etm-farbe", e.farbe);
      leiste.innerHTML = `<div class="etm__bereich-innen"><span class="etm__bereich-name"><span class="etm__nr">${esc(e.kurz)}</span><span class="etm__weg">${esc(e.name)} ›</span> ${esc(g.t)}:</span>${
        links.map((r) => `<a href="${esc(r[1])}" class="etm__reiter${istHier(r[1]) || r[6] === true ? " etm__reiter--hier" : ""}"${/^https?:/.test(r[1]) || r[5] === "neu" ? ' target="_blank" rel="noopener"' : ""}>${esc(r[0])}</a>`).join("")}</div>`;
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


  // ---------- Ansicht B: die Seitenleiste links (wie der Explorer in Windows) ----------
  // Etage ▸ Fach ▸ Seiten; die aktuelle Seite ist markiert und ihr Fach aufgeklappt.
  // kleine Symbole für die Fächer und Bereiche (nur in der Seitenleiste)
  const ICO = {
    "der Sprachführer": "🗂️", "das Satzlabor": "🔧", "die Grammatik": "📐", "Lesen & Texte": "📖", "die Wörter": "🔤",
    "die Mathematik": "➗", "die Elektrotechnik": "⚡", "die Physik": "🧲", "die Chemie": "⚗️",
    "die Erdkunde": "🌍", "die Astronomie": "🔭", "das Kulturerbe": "🏛️",
    "die Ernährungswissenschaft": "🍎", "die Anatomie": "🫀", "die Technik": "⚙️", "Für alle Fächer": "🧭",
    "Ideen und ruhende Fächer": "💤", "das Auto": "🚗", "der Alltag": "🏠", "das Lernen": "🎓"
  };

  function leisteBauen(kopf, nav, wechsel, zumMenue) {
    const merk = (() => { try { return JSON.parse(localStorage.getItem("q_leiste_auf_v2") || "{}"); } catch (e) { return {}; } })();
    const merken = () => { try { localStorage.setItem("q_leiste_auf_v2", JSON.stringify(merk)); } catch (e) {} };
    const link = (r) => {
      const ist = istHier(r[1]);
      const neu = r[4] === "neu" || r[5] === "neu" || r[6] === true || /^https?:/.test(r[1] || "");
      return `<a href="${esc(r[1])}" class="sl__seite${ist ? " sl__hier" : ""}${r[3] === "idee" ? " etm__idee" : ""}"${neu ? ' target="_blank" rel="noopener"' : ""}${ist ? ' aria-current="page"' : ""}>${esc(r[0])}${neu ? " ↗" : ""}</a>`;
    };
    const ast = (key, titel, innen, hierDrin, klasse) =>
      `<details class="${klasse}" data-k="${esc(key)}"${hierDrin || merk[key] ? " open" : ""}><summary>${titel}</summary><div class="sl__innen">${innen}</div></details>`;

    let html = `<div class="sl__kopf"><a href="/index.html" class="sl__start${istHier("/index.html") ? " sl__hier" : ""}">die Startseite</a>
      <button type="button" class="sl__zu" title="das Menü oben statt der Leiste (Ansicht A)" aria-label="Menü oben">▤</button>
      <button type="button" class="sl__zu sl__weg" title="die Seitenleiste ganz wegklappen">◀</button></div>`;
    for (const e of window.Q_ETAGEN) {
      if (e.id === "eg") continue;
      const eHier = e.gruppen.some(gruppeHier) || (e.eingang && istHier(e.eingang));
      const gruppen = (e.eingang ? link(["Überblick über die Etage", e.eingang]) : "") + e.gruppen.map((g) => {
        // 2026-12-19 (Seitenvorlage): ein Bereich mit nur EINER Seite = ein direkter Link, kein Aufklappen
        // RU: раздел с одной страницей – сразу ссылка, без раскрытия
        if (g.r.length === 1 && !Array.isArray(g.r[0][4]) && g.r[0][1]) {
          const r = g.r[0], ist = istHier(r[1]);
          const neu = r[4] === "neu" || /^https?:/.test(r[1]);
          return `<a href="${esc(r[1])}" class="sl__seite sl__einzel${ist ? " sl__hier" : ""}"${neu ? ' target="_blank" rel="noopener"' : ""}${ist ? ' aria-current="page"' : ""}${r[2] ? ` title="${esc(r[2])}"` : ""}><span class="sl__ico" aria-hidden="true">${ICO[g.t] || "•"}</span><span class="sl__text">${esc(g.t)}</span>${neu ? " ↗" : ""}</a>`;
        }
        const seiten = g.r.map((r) => Array.isArray(r[4])
          ? ast(e.id + "/" + g.t + "/" + r[0], `<span class="sl__text">${esc(r[0])}</span>`, r[4].map(link).join(""), r[4].some((u) => istHier(u[1])), "sl__unter")
          : link(r)).join("");
        const nurIdeen = g.r.flatMap(alle).filter((r) => r[1]);
        // 2026-12-10: Gruppe nur aus Ideen (z. B. „Ideen und ruhende Fächer“) – trotzdem echte Zahl zeigen statt 0
        const anzahl = nurIdeen.filter((r) => r[3] !== "idee").length || nurIdeen.length;
        return ast(e.id + "/" + g.t, `<span class="sl__ico" aria-hidden="true">${ICO[g.t] || "•"}</span><span class="sl__text">${esc(g.t)}</span><span class="sl__zahl">${anzahl}</span>`, seiten, gruppeHier(g), "sl__fach");
      }).join("");
      html += `<div class="sl__etage" style="--etm-farbe:${e.farbe}">` +
        ast(e.id, `<span class="sl__knopf">${esc(e.kurz)}</span><span class="sl__ename">${esc(e.name)}${e.motto ? `<small>${esc(e.motto)}</small>` : ""}</span>`, gruppen, eHier, "sl__etg") + `</div>`;
    }
    const S = window.Q_SPIELE || [];
    if (S.length) {
      const spHier = S.some((x) => istHier(x[4]));
      html += `<div class="sl__etage" style="--etm-farbe:#c0563a">` + ast("spiele", `<span class="sl__knopf">🎮</span><span class="sl__ename">die Spiele<small>alle Spiele aus allen Etagen</small></span>`,
        S.map((x) => link([x[0] + " " + x[1], x[4], "", "", x[6] ? "neu" : ""])).join("") + link(["➜ das Spielzimmer", "/pages/spielzimmer.html"]),
        spHier, "sl__etg") + `</div>`;
    }
    html += `<div class="sl__fuss">${link(["der Etagenplan – alles auf einer Seite", "/etagen.html"])}<br>${link(["💾 die Datensicherung", "/pages/sicherung.html"])}</div>`;

    const leiste = document.createElement("aside");
    leiste.className = "sl";
    leiste.setAttribute("aria-label", "die Seitenleiste");
    leiste.innerHTML = html;
    document.body.appendChild(leiste);
    document.body.classList.add("mit-leiste");

    // 2026-12-19: nur merken, was man SELBST auf- oder zuklappt – Bereiche, die sich von allein öffnen
    // (weil man gerade dort ist), sollen beim nächsten Besuch anderer Seiten nicht offen bleiben.
    // RU: запоминаем только то, что раскрыл сам пользователь – иначе панель со временем «разрастается».
    leiste.addEventListener("click", (ev) => {
      const sm = ev.target.closest("summary"); if (sm && sm.parentElement) sm.parentElement.dataset.selbst = "1";
    }, true);
    leiste.addEventListener("toggle", (ev) => {
      const d = ev.target; if (!d.dataset || !d.dataset.k || !d.dataset.selbst) return;
      delete d.dataset.selbst;
      if (d.open) merk[d.dataset.k] = 1; else delete merk[d.dataset.k];
      merken();
    }, true);
    leiste.querySelector(".sl__zu").addEventListener("click", zumMenue);

    // Handy/Tablet: Leiste nur auf Knopfdruck. Computer: da – oder mit ◀ ganz weggeklappt.
    // Der Zustand wird gemerkt; im Sprachführer (Karteikarten) startet sie weggeklappt.
    // RU: на компьютере колонку можно убрать кнопкой ◀ (запоминается); в Sprachführer она сразу убрана.
    const klein = () => window.matchMedia("(max-width: 900px)").matches;
    const sprachfuehrer = /SprachBox_|diktat-trainer/.test(location.pathname);
    const K_ZU = sprachfuehrer ? "q_leiste_zu_sprachfuehrer_v1" : "q_leiste_zu_v1";
    let zuGemerkt = null;
    try { zuGemerkt = localStorage.getItem(K_ZU); } catch (e) {}
    const versteckt = zuGemerkt === null ? sprachfuehrer : zuGemerkt === "1";
    const zeigeKnopf = () => {
      const zu = document.body.classList.contains("sl-versteckt");
      wechsel.innerHTML = klein() || zu ? "☰ <span class=\"etm__name\">das Menü</span>" : "◀ <span class=\"etm__name\">Leiste weg</span>";
      wechsel.title = zu ? "die Seitenleiste wieder zeigen" : "die Seitenleiste ganz wegklappen";
    };
    if (versteckt) document.body.classList.add("sl-versteckt");
    zeigeKnopf();
    const umschalten = () => {
      if (klein()) { document.body.classList.toggle("sl-offen"); return; }
      const zu = document.body.classList.toggle("sl-versteckt");
      try { localStorage.setItem(K_ZU, zu ? "1" : "0"); } catch (e) {}
      zeigeKnopf();
    };
    wechsel.addEventListener("click", (ev) => { ev.stopPropagation(); umschalten(); });
    leiste.querySelector(".sl__weg").addEventListener("click", (ev) => { ev.stopPropagation(); umschalten(); });
    window.addEventListener("resize", zeigeKnopf);
    leiste.addEventListener("click", (ev) => { if (ev.target.closest("a") && klein()) document.body.classList.remove("sl-offen"); });
    document.addEventListener("click", (ev) => { if (klein() && !ev.target.closest(".sl")) document.body.classList.remove("sl-offen"); });

    // die Leiste beginnt unter der Kopfleiste und rutscht beim Scrollen mit nach oben
    const oben = () => { leiste.style.top = Math.max(0, kopf.getBoundingClientRect().bottom) + "px"; };
    oben();
    window.addEventListener("scroll", oben, { passive: true });
    window.addEventListener("resize", oben);
    setTimeout(oben, 500);
    const hierEl = leiste.querySelector(".sl__hier");
    if (hierEl) hierEl.scrollIntoView({ block: "center" });
  }

  function warten(n) {
    if (document.querySelector("header.kopf2 .kopf2__menue")) return daten(bauen);
    if (n < 50) setTimeout(() => warten(n + 1), 100);
  }
  warten(0);
})();
