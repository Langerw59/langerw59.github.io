/* =====================================================================
   Satzlabor – weniger Text auf der Seite (2026-12-16)
   DE: Alle Kommentare (kleine Zusatztexte) wandern in ein ⓘ-Fenster.
       Maus darüber = sehen, antippen (iPhone/iPad) = auf/zu.
   RU: Все комментарии убраны во всплывающие окна ⓘ:
       навести мышь – видно, нажать (на телефоне) – открыть/закрыть.

   window.SL_TIPP(html)  → HTML eines ⓘ mit Fenster
   Automatisch gekürzt werden (auch wenn die Seite sie später neu zeichnet):
     .sg-head          – nur die <b>-Frage bleibt (Wer?, Was tut …?), der Rest → ⓘ
     .language-panel__title, .sl-weg, .st-titel, Labels mit <small> → <small> → ⓘ
     .sl-tab <small>   → nur noch als title (Maus darüber)
     [data-tipp]       – das ganze Element wird zum ⓘ beim vorigen Titel
   ===================================================================== */
(function () {
  "use strict";
  const css = `
  .sl-tip { position: relative; display: inline-block; margin-left: 4px; cursor: pointer; color: #0969da;
            font-weight: normal; font-size: .9rem; line-height: 1; vertical-align: middle; outline: none; user-select: none; }
  .sl-tip > .sl-tip-i { display: inline-block; width: 1.15em; height: 1.15em; line-height: 1.15em; text-align: center;
            border-radius: 50%; border: 1px solid currentColor; font-size: .78em; font-style: normal; opacity: .75; }
  .sl-tip:hover > .sl-tip-i, .sl-tip.offen > .sl-tip-i { opacity: 1; background: color-mix(in srgb, #0969da 12%, transparent); }
  .sl-tip-box { display: none; position: absolute; z-index: 9999; top: calc(100% + 6px); left: -8px;
            width: max-content; max-width: min(360px, 86vw); max-height: 60vh; overflow: auto;
            padding: 8px 11px; border-radius: 8px; border: 1px solid #d0d7de; background: #fff; color: #24292f;
            box-shadow: 0 6px 20px rgba(0,0,0,.18); font-size: .85rem; line-height: 1.45; font-weight: normal;
            text-align: left; white-space: normal; cursor: auto; }
  .sl-tip.rechts .sl-tip-box { left: auto; right: -8px; }
  .sl-tip:hover .sl-tip-box, .sl-tip.offen .sl-tip-box { display: block; }
  .sl-tip-box small { font-size: inherit; color: inherit; }
  .sl-tip-box p { margin: 0 0 6px; }
  html[data-theme="dark"] .sl-tip-box, body.dark .sl-tip-box, .dark .sl-tip-box { background: #22272e; color: #e6edf3; border-color: #444c56; }
  @media (prefers-color-scheme: dark) { html:not([data-theme="light"]) .sl-tip-box { background: #22272e; color: #e6edf3; border-color: #444c56; } }
  `;
  const st = document.createElement("style"); st.textContent = css; document.head.appendChild(st);

  window.SL_TIPP = function (html) {
    if (!html || !String(html).trim()) return "";
    return `<span class="sl-tip" tabindex="0" role="button" aria-label="Erklärung"><i class="sl-tip-i">i</i><span class="sl-tip-box">${html}</span></span>`;
  };
  const neuTipp = (html) => { const t = document.createElement("span"); t.innerHTML = window.SL_TIPP(html); return t.firstElementChild; };

  // auf/zu per Antippen; Klick außerhalb schließt; nach rechts klappen, wenn kein Platz
  document.addEventListener("click", (ev) => {
    const tip = ev.target.closest(".sl-tip");
    if (tip && !ev.target.closest(".sl-tip-box")) {
      ev.preventDefault(); ev.stopPropagation();
      const war = tip.classList.contains("offen");
      document.querySelectorAll(".sl-tip.offen").forEach((t) => t.classList.remove("offen"));
      if (!war) { richte(tip); tip.classList.add("offen"); }
      return;
    }
    if (!ev.target.closest(".sl-tip-box")) document.querySelectorAll(".sl-tip.offen").forEach((t) => t.classList.remove("offen"));
  }, true);
  document.addEventListener("mouseover", (ev) => { const t = ev.target.closest && ev.target.closest(".sl-tip"); if (t) richte(t); });
  function richte(tip) {
    const r = tip.getBoundingClientRect();
    tip.classList.toggle("rechts", r.left > window.innerWidth - 380);
  }

  // ---------- automatisch kürzen ----------
  const text = (n) => (n.textContent || "").replace(/\s+/g, " ").trim();

  function kuerzeKopf(h) { // .sg-head: <b> + .sg-tag bleiben, alles andere → ⓘ
    const rest = [];
    [...h.childNodes].forEach((n) => {
      if (n.nodeType === 1 && (n.tagName === "B" || n.classList.contains("sg-tag") || n.classList.contains("sl-tip"))) return;
      const t = text(n).replace(/^[–\-·]\s*/, "");
      if (t) rest.push(n.nodeType === 1 && n.tagName === "SMALL" ? t : `<b>${t}</b>`);
      n.remove();
    });
    if (rest.length) {
      const tag = h.querySelector(".sg-tag");
      const tip = neuTipp(rest.join(" · "));
      if (tag) h.insertBefore(tip, tag); else h.appendChild(tip);
    }
  }
  function kleinesZuTipp(el) { // <small> → ⓘ
    const sm = [...el.querySelectorAll(":scope > small")];
    if (!sm.length) return;
    const t = sm.map(text).map((x) => x.replace(/^[·–\-]\s*/, "")).join(" · ");
    sm.forEach((s) => s.remove());
    el.appendChild(neuTipp(t));
  }
  function datenTipp(el) { // [data-tipp]: ganzes Element → ⓘ beim Ziel
    const ziel = el.dataset.tipp && document.getElementById(el.dataset.tipp);
    const html = el.innerHTML.trim();
    el.remove();
    if (ziel && html) ziel.appendChild(neuTipp(html));
  }

  function lauf() {
    document.querySelectorAll(".sg-head:not([data-kurz])").forEach((h) => { h.dataset.kurz = "1"; kuerzeKopf(h); });
    document.querySelectorAll(".language-panel__title:not([data-kurz]), .sl-weg:not([data-kurz]), .st-titel:not([data-kurz]), .sg-box label:not([data-kurz]), .form-row label:not([data-kurz])")
      .forEach((e) => { e.dataset.kurz = "1"; kleinesZuTipp(e); });
    document.querySelectorAll(".sl-tab:not([data-kurz])").forEach((b) => {
      b.dataset.kurz = "1";
      const sm = b.querySelector("small"); if (!sm) return;
      b.title = text(sm); const br = sm.previousElementSibling; if (br && br.tagName === "BR") br.remove(); sm.remove();
    });
    document.querySelectorAll("[data-tipp]").forEach(datenTipp);
  }
  let geplant = false;
  const plane = () => { if (geplant) return; geplant = true; requestAnimationFrame(() => { geplant = false; lauf(); }); };
  const start = () => { lauf(); new MutationObserver(plane).observe(document.body, { childList: true, subtree: true }); };
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", start); else start();
})();
