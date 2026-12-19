/* ============================================================
   DE: die Abschnitte (2026-12-19, Seitenvorlage) – lange Lektionen nicht als eine
       endlose Seite, sondern Teil für Teil: oben „der Abschnitt: 1. Die Theorie ▾“
       mit ◀ ▶, sichtbar ist nur EIN Abschnitt, die anderen sind zugeklappt.
       Gilt automatisch für jede Seite mit mindestens 3 nummerierten <h2> („1. …“, „2. …“).
       Aus: <body data-keine-abschnitte>.  Auch ohne Nummern: <body data-abschnitte>.
       Gemerkt wird der zuletzt offene Abschnitt je Seite; #anker öffnet den passenden Abschnitt.
       Wird von core_init.js geladen.
   RU: длинный урок по частям: сверху выпадающее меню «der Abschnitt» и ◀ ▶,
       видна только одна часть, остальные свёрнуты. Последняя открытая часть запоминается.
   ============================================================ */
(function () {
  if (window.__Q_ABSCHNITTE__) return;
  window.__Q_ABSCHNITTE__ = true;

  function start() {
    const body = document.body;
    if (!body || body.hasAttribute("data-keine-abschnitte") || body.hasAttribute("data-kein-kopf")) return;
    if (document.querySelector(".tw-leiste")) return; // 2026-12-19: die Themenwahl ist schon da / уже есть выбор темы
    const mitNummer = (h) => /^\s*\d+\s*[.·)]/.test(h.textContent);
    // 2026-12-19: Übersichtsseiten mit „Etage 1 – …“, „Etage 2 – …“: jede Etage (und jeder Block danach) ein Abschnitt
    // RU: обзорные страницы с «Etage 1, 2»: виден один этаж, остальные свёрнуты
    const istEtage = (h) => /^\s*(Etage|Stufe|Teil|Kapitel)\s+\d/i.test(h.textContent);
    const alleH2 = [...document.querySelectorAll("main h2, .page-wrapper h2")].filter((h) => !h.closest(".ab-teil, aside, header, footer, details, .kopf2"));
    // die Überschriften müssen im selben Behälter stehen (der Inhalt der Lektion)
    // steht die Überschrift ganz oben in einem Kasten (<section>, .et-box …), zählt der ganze Kasten als Anfang
    // RU: если заголовок первым стоит в блоке, началом части считается весь блок
    const marke = new Map();
    const markeVon = (h) => {
      let el = h;
      while (el.parentElement && el.parentElement.firstElementChild === el &&
             el.parentElement.matches("section, article, div.et-box, div.et-etage, div.box, div.ke-box") &&
             !el.parentElement.matches("main, .card, .page-wrapper")) el = el.parentElement;
      return el;
    };
    const gruppen = new Map();
    alleH2.forEach((h) => { const m = markeVon(h); marke.set(h, m); const p = m.parentElement; if (!gruppen.has(p)) gruppen.set(p, []); gruppen.get(p).push(h); });
    let behaelter = null, kopf = [], art = "lektion";
    gruppen.forEach((hs, p) => {
      let passend = hs.filter(mitNummer), a = "lektion";
      if (body.hasAttribute("data-abschnitte")) { passend = hs; a = "seite"; }
      else if (hs.filter(istEtage).length >= 2) { passend = hs; a = "etage"; }
      else if (passend.length < 3) passend = [];
      if (passend.length > kopf.length) { kopf = passend; behaelter = p; art = a; }
    });
    if (!behaelter || kopf.length < 2) return;

    // innerText: nur der sichtbare Text (bei <span data-sp="de">…</span><span data-sp="ru">…</span> nur die gewählte Sprache)
    const titel = kopf.map((h) => {
      const k = h.cloneNode(true);
      // zweisprachige Überschriften (<span data-sp="de">/<span data-sp="ru">): im Menü nur Deutsch
      if (k.querySelector('[data-sp="de"]')) k.querySelectorAll('[data-sp]:not([data-sp="de"])').forEach((x) => x.remove());
      return k.textContent.replace(/\s+/g, " ").trim();
    });
    const ueberschriften = kopf;
    kopf = kopf.map((h) => marke.get(h));

    // ---- die Abschnitte bilden: alles von einer Überschrift bis zur nächsten ----
    // die Navigation am Ende (← Übersicht · Nächste Lektion →) bleibt immer sichtbar
    const istEnde = (el) => el.matches && el.matches(".et-nav, .lektion-nav, footer, [data-immer]");
    const teile = kopf.map((h, i) => {
      const sec = document.createElement("section");
      sec.className = "ab-teil";
      sec.dataset.nr = String(i);
      h.parentNode.insertBefore(sec, h);
      let el = h;
      while (el && el !== kopf[i + 1] && !(i === kopf.length - 1 && el !== h && istEnde(el))) {
        const weiter = el.nextSibling;
        sec.appendChild(el);
        el = weiter;
      }
      return sec;
    });

    // ---- die Leiste oben ----
    const leiste = document.createElement("div");
    leiste.className = "ab-leiste";
    leiste.innerHTML = `<label class="ab-name" for="ab-wahl">${art === "etage" ? "die Etage:" : "der Abschnitt:"}</label>
      <select id="ab-wahl" class="ab-wahl" aria-label="den Abschnitt wählen">${titel.map((t, i) => `<option value="${i}">${t.replace(/[&<>]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;" }[c]))}</option>`).join("")}</select>
      <button type="button" class="ab-knopf" data-schritt="-1" title="der vorige Abschnitt" aria-label="der vorige Abschnitt">◀</button>
      <span class="ab-zahl"></span>
      <button type="button" class="ab-knopf" data-schritt="1" title="der nächste Abschnitt" aria-label="der nächste Abschnitt">▶</button>
      <button type="button" class="ab-alle" title="alle Abschnitte untereinander zeigen (z. B. zum Suchen mit Strg+F oder zum Drucken)">☰ alle zeigen</button>`;
    teile[0].parentNode.insertBefore(leiste, teile[0]);
    // die Breite bleibt gleich, auch wenn ein Abschnitt kurz ist (sonst „springt“ die Seite)
    behaelter.classList.add("ab-behaelter");
    for (let el = behaelter.parentElement; el && el !== body; el = el.parentElement) el.classList.add("ab-behaelter");
    // die alte Inhalts-Zeile („Inhalt: 1. … · 2. …“) braucht man jetzt nicht mehr – das Menü ersetzt sie
    behaelter.querySelectorAll(":scope > .inhalt").forEach((x) => { x.hidden = true; });

    // unten in jedem Abschnitt: weiter zum nächsten
    teile.forEach((sec, i) => {
      const fuss = document.createElement("div");
      fuss.className = "ab-fuss";
      fuss.innerHTML = (i > 0 ? `<button type="button" class="ab-knopf ab-zurueck" data-geh="${i - 1}">◀ ${titel[i - 1]}</button>` : "<span></span>") +
        (i < teile.length - 1 ? `<button type="button" class="ab-knopf ab-weiter" data-geh="${i + 1}">Weiter: ${titel[i + 1]} ▶</button>` : `<span class="ab-ende">✓ ${art === "lektion" ? "das Ende der Lektion" : "das Ende der Seite"}</span>`);
      sec.appendChild(fuss);
    });

    const wahl = leiste.querySelector(".ab-wahl");
    const zahl = leiste.querySelector(".ab-zahl");
    const alleKnopf = leiste.querySelector(".ab-alle");
    const K = "q_abschnitt_v1:" + location.pathname.replace(/\/index\.html$/, "/");
    let aktuell = 0, alle = false;

    function zeigen(i, rollen) {
      aktuell = Math.max(0, Math.min(teile.length - 1, i));
      teile.forEach((t, k) => { t.hidden = !alle && k !== aktuell; });
      wahl.value = String(aktuell);
      zahl.textContent = `${aktuell + 1} von ${teile.length}`;
      leiste.querySelector('[data-schritt="-1"]').disabled = alle || aktuell === 0;
      leiste.querySelector('[data-schritt="1"]').disabled = alle || aktuell === teile.length - 1;
      wahl.disabled = alle;
      alleKnopf.textContent = alle ? "▤ einzeln zeigen" : "☰ alle zeigen";
      body.classList.toggle("ab-alle-an", alle);
      try { localStorage.setItem(K, String(aktuell)); } catch (e) {}
      // Zeichnungen/Animationen (Canvas) messen ihre Größe neu, wenn ihr Abschnitt sichtbar wird
      window.dispatchEvent(new Event("resize"));
      if (rollen) leiste.scrollIntoView({ behavior: "smooth", block: "start" });
    }

    wahl.addEventListener("change", () => zeigen(+wahl.value, false));
    leiste.addEventListener("click", (e) => {
      const b = e.target.closest("[data-schritt]");
      if (b) zeigen(aktuell + +b.dataset.schritt, false);
    });
    alleKnopf.addEventListener("click", () => { alle = !alle; zeigen(aktuell, false); });
    behaelter.addEventListener("click", (e) => {
      const b = e.target.closest(".ab-fuss [data-geh]");
      if (b) zeigen(+b.dataset.geh, true);
    });

    // ein #anker (z. B. #abschnitt-test, #baukasten) öffnet seinen Abschnitt
    function zumAnker(rollen) {
      const id = decodeURIComponent((location.hash || "").slice(1));
      if (!id) return false;
      let ziel = null;
      try { ziel = document.getElementById(id) || document.querySelector(`[name="${CSS.escape(id)}"]`); } catch (e) {}
      const sec = ziel && ziel.closest(".ab-teil");
      if (!sec) return false;
      zeigen(+sec.dataset.nr, false);
      if (rollen) setTimeout(() => ziel.scrollIntoView({ block: "start" }), 50);
      return true;
    }
    window.addEventListener("hashchange", () => zumAnker(true));
    // Links innerhalb der Seite (z. B. „Inhalt: 1. Die Theorie · 2. …“) auch ohne neuen #anker
    document.addEventListener("click", (e) => {
      const a = e.target.closest && e.target.closest('a[href^="#"]');
      if (!a) return;
      const id = decodeURIComponent(a.getAttribute("href").slice(1));
      const ziel = id && document.getElementById(id);
      const sec = ziel && ziel.closest(".ab-teil");
      if (sec && sec.hidden) { zeigen(+sec.dataset.nr, false); }
    }, true);

    if (!zumAnker(true)) {
      // ohne Gemerktes: bei Etagen-Seiten mit der 1. Etage beginnen (nicht mit einem Vorspann-Block)
      let gemerkt = art === "etage" ? Math.max(0, ueberschriften.findIndex(istEtage)) : 0;
      try { const g = localStorage.getItem(K); if (g !== null) gemerkt = +g; } catch (e) {}
      zeigen(isFinite(gemerkt) ? gemerkt : 0, false);
    }

    // Tastatur: Alt+→ / Alt+← = nächster / voriger Abschnitt
    document.addEventListener("keydown", (e) => {
      if (!e.altKey || alle) return;
      if (e.key === "ArrowRight") { e.preventDefault(); zeigen(aktuell + 1, true); }
      if (e.key === "ArrowLeft") { e.preventDefault(); zeigen(aktuell - 1, true); }
    });

    if (!document.getElementById("ab-stil")) {
      const st = document.createElement("style");
      st.id = "ab-stil";
      st.textContent = `
        .ab-leiste { position: sticky; top: 0; z-index: 30; display: flex; flex-wrap: wrap; align-items: center; gap: 8px;
          margin: 14px 0 12px; padding: 8px 10px; border-radius: 14px; border: 1px solid var(--border-subtle, #d0d7e2);
          background: var(--bg-surface, #fff); box-shadow: 0 6px 18px rgba(0,0,0,.08); }
        .ab-name { font-weight: 600; color: var(--text-muted, #5b6475); font-size: .92em; }
        .ab-wahl { flex: 1 1 260px; min-width: 0; max-width: 100%; min-height: 42px; font: inherit; font-weight: 700; font-size: 1.02em; padding: 0 10px;
          border-radius: 10px; border: 2px solid var(--accent, #2f6fb3); background: var(--bg-surface, #fff); color: var(--text-main, #111827); cursor: pointer; }
        .ab-knopf, .ab-alle { min-height: 42px; min-width: 42px; padding: 0 12px; border-radius: 10px; font: inherit; cursor: pointer;
          border: 1px solid var(--border-subtle, #d0d7e2); background: var(--bg-surface, #fff); color: var(--text-main, #111827); }
        .ab-knopf:hover:not(:disabled), .ab-alle:hover { background: var(--accent-soft, #dbeafe); }
        .ab-knopf:disabled { opacity: .35; cursor: default; }
        .ab-zahl { color: var(--text-muted, #5b6475); font-size: .9em; min-width: 62px; text-align: center; }
        .ab-alle { margin-left: auto; font-size: .9em; }
        .ab-behaelter { width: 100%; box-sizing: border-box; }
        .ab-teil > h2:first-child { margin-top: 6px; }
        .ab-fuss { display: flex; justify-content: space-between; gap: 10px; flex-wrap: wrap; margin: 22px 0 6px; padding-top: 12px;
          border-top: 1px dashed var(--border-subtle, #d0d7e2); }
        .ab-fuss .ab-weiter { background: var(--accent, #2f6fb3); border-color: var(--accent, #2f6fb3); color: #fff; font-weight: 600; }
        .ab-fuss .ab-weiter:hover { filter: brightness(1.08); background: var(--accent, #2f6fb3); }
        .ab-ende { color: #2f8a5b; font-weight: 600; align-self: center; }
        body.ab-alle-an .ab-fuss { display: none; }
        @media (max-width: 600px) { .ab-name { display: none; } .ab-wahl { flex-basis: 100%; } .ab-alle { margin-left: auto; } }
        @media print { .ab-leiste, .ab-fuss { display: none !important; } .ab-teil[hidden] { display: block !important; } }`;
      document.head.appendChild(st);
    }
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", start);
  else start();
})();
