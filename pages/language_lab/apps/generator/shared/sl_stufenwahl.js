/* ============================================================
   DE: die Stufenwahl im Satzlabor (2026-12-19) – statt 9 Knöpfen nebeneinander
       EIN Klapp-Knopf „Stufe 1 · das Verb ▾“ (wie „das Thema ▾“ in den Lektionen),
       mit ◀ ▶. In der Liste steht bei jeder Stufe eine kurze Zusammenfassung.
       Rechts daneben bleibt die Info der gewählten Stufe mit dem ⓘ-Fenster
       (das Pop-up-Fenster) und dem Link „die Grammatik dieser Stufe“.
       Benutzt von de_stufen.js und en_stufen.js:
         SL_STUFENWAHL({ stufen, aktuell, geschafft, setze })
   RU: выбор ступени (Stufe) в Satzlabor: вместо 9 кнопок – одно выпадающее
       меню со стрелочкой и ◀ ▶; в списке у каждой ступени краткое описание.
       Справа – инфо выбранной ступени с окошком ⓘ (всплывающее окно).
   ============================================================ */
(function () {
  "use strict";
  const esc = (s) => String(s == null ? "" : s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const CSS = `
  .st-leiste.st-mit-wahl .st-titel { display: none; }
  .stw-reihe { display: flex; flex-wrap: wrap; align-items: center; gap: 8px; margin: 4px 0 8px; padding: 8px 10px;
    border: 1px solid var(--border-subtle, #d0d7e2); border-radius: 14px; background: var(--bg-surface, #fff); box-shadow: 0 6px 18px rgba(0,0,0,.08); }
  .stw-name { font-weight: 600; color: var(--text-muted, #5b6475); font-size: .92em; }
  .stw-wahl { position: relative; }
  .stw-knopf { min-height: 42px; padding: 0 14px; border-radius: 10px; border: 2px solid var(--accent, #2f6fb3); background: var(--bg-surface, #fff);
    color: var(--text-main, #111827); font: inherit; font-weight: 700; font-size: 1.02em; cursor: pointer; white-space: nowrap; }
  .stw-pfeil { min-height: 42px; min-width: 42px; border-radius: 10px; border: 1px solid var(--border-subtle, #d0d7e2); background: var(--bg-surface, #fff);
    color: var(--text-main, #111827); font: inherit; cursor: pointer; }
  .stw-pfeil:disabled { opacity: .35; cursor: default; }
  .stw-liste { position: absolute; top: 48px; left: 0; z-index: 60; min-width: min(380px, 90vw); max-height: 70vh; overflow: auto; display: none;
    background: var(--bg-surface, #fff); border: 1px solid var(--border-subtle, #d0d7e2); border-radius: 14px; box-shadow: 0 8px 26px rgba(0,0,0,.18); padding: 6px; }
  .stw-liste.offen { display: block; }
  .stw-liste button { display: block; width: 100%; padding: 7px 12px; border: 0; border-radius: 10px; background: none; color: var(--text-main, #111827);
    font: inherit; text-align: left; cursor: pointer; line-height: 1.3; }
  .stw-liste button:hover, .stw-liste button[aria-checked="true"] { background: var(--accent-soft, #dbeafe); }
  .stw-liste button b { font-size: 1.02em; }
  .stw-liste button small { display: block; color: var(--text-muted, #5b6475); font-size: .86em; }
  .stw-ok { color: #1a7f37; font-weight: 700; }
  .stw-reihe .st-info { flex: 1 1 300px; margin: 0; }
  html[data-theme="dark"] .stw-reihe, html[data-theme="dark"] .stw-liste, html[data-theme="dark"] .stw-knopf, html[data-theme="dark"] .stw-pfeil { background: #0f172a; color: #e5e7eb; border-color: #334155; }
  html[data-theme="dark"] .stw-knopf { border-color: #93c5fd; }
  html[data-theme="dark"] .stw-liste button { color: #e5e7eb; }
  html[data-theme="dark"] .stw-liste button:hover, html[data-theme="dark"] .stw-liste button[aria-checked="true"] { background: #1e3a5f; }
  @media (max-width: 600px) { .stw-name { display: none; } }`;

  let reihe = null;
  function bauen() {
    const kn = document.getElementById("stKnoepfe");
    if (!kn) return null;
    if (!document.getElementById("stw-stil")) {
      const st = document.createElement("style"); st.id = "stw-stil"; st.textContent = CSS; document.head.appendChild(st);
    }
    const leiste = kn.closest(".st-leiste");
    if (leiste) leiste.classList.add("st-mit-wahl");
    reihe = document.createElement("div");
    reihe.className = "stw-reihe";
    reihe.innerHTML = `<span class="stw-name" title="Höhere Stufen zeigen mehr Felder · чем выше ступень, тем больше полей">die Stufe:</span>
      <button type="button" class="stw-pfeil" data-r="-1" title="die vorige Stufe" aria-label="die vorige Stufe">◀</button>
      <div class="stw-wahl"><button type="button" class="stw-knopf" aria-haspopup="true" aria-expanded="false"></button><div class="stw-liste" role="menu"></div></div>
      <button type="button" class="stw-pfeil" data-r="1" title="die nächste Stufe" aria-label="die nächste Stufe">▶</button>`;
    kn.parentNode.insertBefore(reihe, kn);
    kn.style.display = "none";
    const info = document.getElementById("stInfo");
    if (info) reihe.appendChild(info);   // die Info der Stufe (mit ⓘ) in dieselbe Zeile
    const knopf = reihe.querySelector(".stw-knopf"), liste = reihe.querySelector(".stw-liste");
    const zu = () => { liste.classList.remove("offen"); knopf.setAttribute("aria-expanded", "false"); };
    knopf.addEventListener("click", () => knopf.setAttribute("aria-expanded", String(liste.classList.toggle("offen"))));
    document.addEventListener("click", (e) => { if (!e.target.closest(".stw-wahl")) zu(); });
    document.addEventListener("keydown", (e) => { if (e.key === "Escape") zu(); });
    liste.addEventListener("click", (e) => { const b = e.target.closest("button[data-nr]"); if (!b) return; zu(); reihe._setze(Number(b.dataset.nr)); });
    reihe.querySelectorAll(".stw-pfeil").forEach((b) => b.addEventListener("click", () => reihe._setze(reihe._aktuell + Number(b.dataset.r))));
    return reihe;
  }

  window.SL_STUFENWAHL = function (o) {
    if (!reihe && !bauen()) return false;
    const stufen = o.stufen || [], akt = o.aktuell, ok = o.geschafft || [];
    reihe._setze = o.setze; reihe._aktuell = akt;
    const s = stufen.find((x) => x.nr === akt) || stufen[0];
    reihe.querySelector(".stw-knopf").textContent = `Stufe ${s.nr} · ${s.kurz}${ok.includes(s.nr) ? " ✓" : ""} ▾`;
    reihe.querySelector(".stw-liste").innerHTML = stufen.map((x) =>
      `<button type="button" role="menuitemradio" data-nr="${x.nr}" aria-checked="${x.nr === akt}"><b>Stufe ${x.nr} · ${esc(x.kurz)}</b>` +
      `${ok.includes(x.nr) ? ' <span class="stw-ok">✓</span>' : ""}<small>${esc(x.titel)}</small></button>`).join("");
    const [zurueck, weiter] = reihe.querySelectorAll(".stw-pfeil");
    zurueck.disabled = akt <= stufen[0].nr;
    weiter.disabled = akt >= stufen[stufen.length - 1].nr;
    return true;
  };
})();
