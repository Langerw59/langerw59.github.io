/* ============================================================
   DE: die Klappwahl (2026-12-19, Seitenvorlage) – viele Knopf-Reihen („die Sprache: Deutsch English Italiano“,
       „das Tempo: langsam normal schnell“ …) werden zu EINER Zeile mit Klapp-Knöpfen:
       „die Sprache: Deutsch ▾“ – erst beim Antippen klappt die Auswahl auf. Keine „Überdosis“ mehr.

       Gebrauch: ein Behälter <div data-klappwahl>, darin je Eintrag eine Reihe mit Beschriftung zuerst:
         <span><b>die Sprache:</b> <span id="…">…Knöpfe…</span></span>
         <div class="wahl" id="…"><span>die Sprache</span><button>…</button><button>…</button></div>
       Die Knöpfe macht die Seite selbst wie bisher (die Reihe selbst wird zum Klapp-Fenster,
       ids und Programmcode der Seite bleiben unverändert).
       Gewählt = .an / .aktiv / .active / [aria-pressed="true"].
       Mehrfachwahl (bleibt offen): data-mehrfach an der Reihe.
       Mehrere selten gebrauchte Einstellungen in EINEM Knopf: <div data-klappwahl-mehr="⚙️ mehr"> … Reihen … </div>.
       Wird von core_init.js geladen.
   RU: много рядов кнопок → одна строка выпадающих кнопок «die Sprache: Deutsch ▾».
   ============================================================ */
(function () {
  if (window.__Q_KLAPPWAHL__) return;
  window.__Q_KLAPPWAHL__ = true;

  const GEWAEHLT = '.an, .aktiv, .active, [aria-pressed="true"], [aria-checked="true"], [aria-selected="true"]';

  function stil() {
    if (document.getElementById("kw-stil")) return;
    const st = document.createElement("style");
    st.id = "kw-stil";
    st.textContent = `
      [data-klappwahl].kw-fertig { display: flex !important; flex-wrap: wrap; gap: 8px; align-items: center; margin: 10px 0; }
      .kw-leiste-mitte.kw-fertig { justify-content: center; }
      .kw-wahl { position: relative; display: inline-block; }
      .kw-wahl[hidden] { display: none !important; }
      .kw-auf { min-height: 42px; padding: 0 14px; border-radius: 21px; font: inherit; font-size: .95em; cursor: pointer; white-space: nowrap;
        border: 1px solid var(--line, var(--border-subtle, #d0d7e2)); background: var(--panel, var(--bg-surface, #fff)); color: var(--ink, var(--text-main, #111827)); }
      .kw-auf b { font-weight: 400; color: var(--soft, var(--text-muted, #5b6475)); }
      .kw-auf .kw-wert { font-weight: 700; }
      .kw-auf[aria-expanded="true"], .kw-auf:hover { border-color: var(--acc, var(--accent, #2f6fb3)); }
      .kw-pop { position: absolute !important; top: calc(100% + 6px); left: 0; z-index: 600; min-width: 220px; max-width: min(92vw, 420px);
        max-height: 60vh; overflow: auto; padding: 6px !important; margin: 0 !important; border-radius: 12px;
        background: var(--panel, var(--bg-surface, #fff)); border: 1px solid var(--line, var(--border-subtle, #d0d7e2)); box-shadow: 0 12px 30px rgba(0,0,0,.18);
        display: flex !important; flex-direction: column !important; align-items: stretch !important; justify-content: flex-start !important; gap: 3px; text-align: left; }
      .kw-pop:not(.offen) { display: none !important; }
      .kw-pop > .kw-name { display: none !important; }
      .kw-pop > span:not(.kw-name), .kw-pop > div { display: flex !important; flex-direction: column !important; gap: 3px; }
      .kw-pop button { width: 100%; text-align: left; justify-content: flex-start; margin: 0 !important; min-height: 40px; border-radius: 10px !important; }
      .kw-mehr .kw-pop > .kw-reihe { margin: 4px 2px 8px; }
      .kw-mehr .kw-reihe > .kw-name { display: block !important; font-size: .85em; font-weight: 600; color: var(--soft, var(--text-muted, #5b6475)); margin: 2px 4px 4px; text-align: left !important; min-width: 0 !important; }
      .kw-mehr .kw-reihe > span:not(.kw-name) { display: flex; flex-direction: column; gap: 3px; }
      .kw-mehr .kw-reihe[hidden] { display: none !important; }
      @media (max-width: 600px) { .kw-pop { position: fixed !important; left: 4vw; right: 4vw; top: auto; bottom: 10px; max-width: none; } }`;
    document.head.appendChild(st);
  }

  function zu() {
    document.querySelectorAll(".kw-pop.offen").forEach((p) => {
      p.classList.remove("offen");
      const auf = p.parentElement && p.parentElement.querySelector(":scope > .kw-auf");
      if (auf) auf.setAttribute("aria-expanded", "false");
    });
  }

  // die Beschriftung einer Reihe: <b> oder das erste <span>/<label> ohne Knöpfe darin
  function nameVon(reihe) {
    const el = [...reihe.children].find((c) => /^(B|SPAN|LABEL|STRONG)$/.test(c.tagName) && !c.querySelector("button, input, select"));
    if (!el || !el.textContent.trim()) return null;
    el.classList.add("kw-name");
    return el.textContent.replace(/:\s*$/, "").trim();
  }

  function gewaehlt(reihe) {
    return [...reihe.querySelectorAll(GEWAEHLT)].filter((x) => !x.classList.contains("kw-name"))
      .map((x) => x.textContent.replace(/\s+/g, " ").trim()).filter(Boolean);
  }

  // ein Klapp-Knopf vor der Reihe; die Reihe selbst wird zum Klapp-Fenster
  function knopf(reihe, name, mitWert, mehrfach, wertVon) {
    const wahl = document.createElement("span");
    wahl.className = "kw-wahl";
    reihe.parentNode.insertBefore(wahl, reihe);
    const auf = document.createElement("button");
    auf.type = "button";
    auf.className = "kw-auf";
    auf.setAttribute("aria-expanded", "false");
    wahl.append(auf, reihe);
    reihe.classList.add("kw-pop");

    const zeigen = () => {
      const an = wertVon();
      if (!mitWert) {
        auf.innerHTML = '<span class="kw-wert"></span> ▾';
        auf.firstChild.textContent = name;
        auf.title = an.join(" · ");
      } else {
        const wert = an.length ? (an.length > 2 ? an.slice(0, 2).join(", ") + " …" : an.join(", ")) : "alle";
        auf.innerHTML = '<b></b> <span class="kw-wert"></span> ▾';
        auf.firstChild.textContent = name + ":";
        auf.querySelector(".kw-wert").textContent = wert;
        auf.title = `${name}: ${an.join(", ") || "alle"}`;
      }
      // die Seite blendet eine Reihe aus (hidden / display:none) → auch den Klapp-Knopf ausblenden
      wahl.hidden = reihe.hidden || reihe.style.display === "none";
    };
    zeigen();
    new MutationObserver(zeigen).observe(reihe, { childList: true, subtree: true, attributes: true, attributeFilter: ["class", "hidden", "style", "aria-pressed", "aria-checked", "aria-selected"] });

    auf.addEventListener("click", (e) => {
      e.stopPropagation();
      const war = reihe.classList.contains("offen");
      zu();
      if (!war) { reihe.classList.add("offen"); auf.setAttribute("aria-expanded", "true"); }
    });
    reihe.addEventListener("click", (e) => {
      e.stopPropagation();
      if (!mehrfach && e.target.closest("button")) setTimeout(zu, 120);
    });
    return wahl;
  }

  function bauen(leiste) {
    if (leiste.classList.contains("kw-fertig")) return;
    [...leiste.children].forEach((reihe) => {
      if (reihe.hasAttribute("data-klappwahl-mehr")) {
        // mehrere Reihen unter einem Knopf „⚙️ mehr ▾“
        const unter = [...reihe.children].filter((u) => nameVon(u));
        unter.forEach((u) => u.classList.add("kw-reihe"));
        const w = knopf(reihe, reihe.getAttribute("data-klappwahl-mehr") || "⚙️ mehr", false, true, () =>
          unter.filter((u) => !u.hidden).map((u) => gewaehlt(u).join(", ")).filter(Boolean));
        w.classList.add("kw-mehr");
        return;
      }
      const n = nameVon(reihe);
      if (!n) return;
      knopf(reihe, n, true, reihe.hasAttribute("data-mehrfach"), () => gewaehlt(reihe));
    });
    leiste.classList.add("kw-fertig");
  }

  function start() {
    const alle = document.querySelectorAll("[data-klappwahl]");
    if (!alle.length) return;
    stil();
    alle.forEach(bauen);
    document.addEventListener("click", zu);
    document.addEventListener("keydown", (e) => { if (e.key === "Escape") zu(); });
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", start);
  else start();
})();
