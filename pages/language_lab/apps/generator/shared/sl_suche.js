/* =====================================================================
   Satzlabor (alle Sprachen) – die Suche in langen Listen (2026-12-16)
   Die Seite legt fest, welche Listen ein Suchfeld bekommen:
     window.SL_SUCHE = { listen: [{id, ph}], reset: "Knopf-ID", reihe: [IDs für Enter → weiter] }
   (ohne Angabe: die Listen des deutschen Satzlabors)
   DE: Über jeder langen Auswahlliste (Wer?, Wem?, Wen?/Was?, Ort, Wann?,
       Wie? …) steht ein Suchfeld. Buchstaben tippen → sofort Vorschläge;
       „hund“ findet „der Hund“, „drau“ findet „draußen“.
       Bedienung: ↑ ↓ wählen · Enter übernehmen · Esc schließen.
   RU: Над каждым длинным списком – строка поиска с подсказками.
   ===================================================================== */
(function () {
  "use strict";

  // welche Listen ein Suchfeld bekommen (das Verb hat schon eins)
  const CFG = window.SL_SUCHE || {};
  const LISTEN = CFG.listen || [
    { id: "sgSubj", ph: "🔎 Subjekt suchen … (z. B. hund)" },
    { id: "sgDatNomen", ph: "🔎 Wem? suchen …" },
    { id: "sgAkkNomen", ph: "🔎 Wen? / Was? suchen …" },
    { id: "sgPkvNomen", ph: "🔎 Prädikativ suchen …" },
    { id: "sgPobjNomen", ph: "🔎 Nomen suchen …" },
    { id: "sgGenNomen", ph: "🔎 Wessen? suchen …" },
    { id: "sgZeit", ph: "🔎 Wann? suchen … (z. B. heute)" },
    { id: "sgWie", ph: "🔎 Wie? suchen …" },
    { id: "sgOrt", ph: "🔎 Ort suchen … (z. B. drau, Schule)" },
  ];
  const MAX = 12;

  const css = `
  .as-wrap { position: relative; margin-bottom: 4px; }
  .as-feld { width: 100%; box-sizing: border-box; font: inherit; padding: 6px 10px;
             border: 1px solid #d0d7de; border-radius: 8px; background: #fff; color: inherit; }
  .as-feld:disabled { opacity: .5; }
  .as-liste { position: absolute; left: 0; right: 0; top: 100%; z-index: 50; margin: 2px 0 0; padding: 4px 0;
              list-style: none; background: #fff; border: 1px solid #d0d7de; border-radius: 8px;
              box-shadow: 0 8px 24px rgba(0,0,0,.15); max-height: 320px; overflow-y: auto; }
  .as-liste li { padding: 6px 10px; cursor: pointer; display: flex; justify-content: space-between; gap: 8px; }
  .as-liste li small { color: #57606a; white-space: nowrap; }
  .as-liste li b { color: #0969da; }
  .as-liste li.an, .as-liste li:hover { background: #ddf4ff; }
  .as-liste li.leer { color: #57606a; cursor: default; background: none; }
  [data-theme="dark"] .as-feld, [data-theme="dark"] .as-liste { background: #161b22; border-color: #30363d; color: #e6edf3; }
  [data-theme="dark"] .as-liste li small, [data-theme="dark"] .as-liste li.leer { color: #8b949e; }
  [data-theme="dark"] .as-liste li b { color: #58a6ff; }
  [data-theme="dark"] .as-liste li.an, [data-theme="dark"] .as-liste li:hover { background: #1f3a5f; }
  `;

  const norm = (s) => String(s || "").toLowerCase()
    .replace(/ä/g, "a").replace(/ö/g, "o").replace(/ü/g, "u").replace(/ß/g, "ss")
    .replace(/ae/g, "a").replace(/oe/g, "o").replace(/ue/g, "u");
  const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));

  // alle wählbaren Einträge der Liste (live gelesen – die Listen ändern sich je nach Stufe und Verb)
  function eintraege(sel) {
    return [...sel.options].filter((o) => o.value !== "" && !o.disabled && !o.hidden &&
      !(o.parentElement.tagName === "OPTGROUP" && (o.parentElement.hidden || o.parentElement.disabled)))
      .map((o) => ({ o, text: o.textContent.trim(), gruppe: o.parentElement.tagName === "OPTGROUP" ? o.parentElement.label : "" }));
  }

  // Punkte: genau = 0 · ein Wort beginnt so = 1 · irgendwo enthalten = 2
  function suche(sel, t) {
    const q = norm(t.trim());
    if (!q) return [];
    const treffer = [];
    eintraege(sel).forEach((e) => {
      const n = norm(e.text.replace(/\s*\(.*?\)\s*$/, ""));
      const woerter = n.split(/[\s\/,.-]+/);
      let p = -1;
      if (n === q || woerter.includes(q)) p = 0;
      else if (n.startsWith(q) || woerter.some((w) => w.startsWith(q))) p = 1;
      else if (n.includes(q)) p = 2;
      if (p >= 0) treffer.push({ ...e, p });
    });
    treffer.sort((a, b) => a.p - b.p || a.text.localeCompare(b.text, "de"));
    return treffer;
  }

  function markiere(text, t) {
    const q = norm(t.trim());
    const n = norm(text);
    // Position im normalisierten Text grob auf den Originaltext übertragen (gleiche Länge, wenn keine ä/ae-Umwandlung)
    const i = n.indexOf(q);
    if (i < 0 || n.length !== text.length) return esc(text);
    return esc(text.slice(0, i)) + "<b>" + esc(text.slice(i, i + q.length)) + "</b>" + esc(text.slice(i + q.length));
  }

  function baue(def) {
    const sel = document.getElementById(def.id);
    if (!sel || sel.dataset.asFertig) return;
    sel.dataset.asFertig = "1";

    const wrap = document.createElement("div");
    wrap.className = "as-wrap";
    const feld = document.createElement("input");
    feld.type = "search";
    feld.className = "as-feld";
    feld.placeholder = def.ph;
    feld.autocomplete = "off";
    feld.spellcheck = false;
    feld.lang = "de";
    feld.title = "Buchstaben tippen – Vorschläge erscheinen sofort · ↑ ↓ wählen, Enter übernehmen";
    feld.setAttribute("aria-autocomplete", "list");
    const liste = document.createElement("ul");
    liste.className = "as-liste";
    liste.hidden = true;
    wrap.append(feld, liste);
    sel.parentNode.insertBefore(wrap, sel);

    let treffer = [], an = 0;

    const zu = () => { liste.hidden = true; };
    const zeig = () => {
      treffer = suche(sel, feld.value);
      an = 0;
      if (!feld.value.trim()) { zu(); return; }
      if (!treffer.length) {
        liste.innerHTML = `<li class="leer">nichts gefunden · ничего не найдено</li>`;
      } else {
        liste.innerHTML = treffer.slice(0, MAX).map((e, i) =>
          `<li data-i="${i}" class="${i === 0 ? "an" : ""}"><span>${markiere(e.text, feld.value)}</span>${e.gruppe ? `<small>${esc(e.gruppe)}</small>` : ""}</li>`
        ).join("") + (treffer.length > MAX ? `<li class="leer">… noch ${treffer.length - MAX} – weiter tippen</li>` : "");
      }
      liste.hidden = false;
    };
    const hell = () => [...liste.querySelectorAll("li[data-i]")].forEach((li) => li.classList.toggle("an", Number(li.dataset.i) === an));
    const nimm = (e) => {
      if (!e) return;
      sel.value = e.o.value;
      sel.dispatchEvent(new Event("change", { bubbles: true }));
      feld.value = e.text;
      zu();
      weiter(feld);
    };
    const zeigeWahl = () => {
      if (document.activeElement === feld) return;
      const o = sel.selectedOptions[0];
      feld.value = o && o.value !== "" ? o.textContent.trim() : "";
    };

    feld.addEventListener("input", zeig);
    feld.addEventListener("focus", () => { feld.select(); if (feld.value.trim()) zeig(); });
    feld.addEventListener("blur", () => setTimeout(() => { zu(); zeigeWahl(); }, 150));
    feld.addEventListener("keydown", (ev) => {
      const n = Math.min(treffer.length, MAX);
      if (ev.key === "ArrowDown" && n) { ev.preventDefault(); if (liste.hidden) zeig(); else { an = (an + 1) % n; hell(); } }
      else if (ev.key === "ArrowUp" && n) { ev.preventDefault(); an = (an - 1 + n) % n; hell(); }
      else if (ev.key === "Enter") { ev.preventDefault(); nimm(treffer[an]); }
      else if (ev.key === "Escape") { zu(); }
    });
    // mousedown statt click: kommt vor dem blur des Feldes
    liste.addEventListener("mousedown", (ev) => {
      const li = ev.target.closest("li[data-i]");
      if (!li) return;
      ev.preventDefault();
      nimm(treffer[Number(li.dataset.i)]);
    });

    // umgekehrt: in der Liste gewählt / zurückgesetzt / gesperrt → im Suchfeld zeigen
    sel.addEventListener("change", zeigeWahl);
    const sync = () => { feld.disabled = sel.disabled; zeigeWahl(); };
    new MutationObserver(sync).observe(sel, { attributes: true, attributeFilter: ["disabled"], childList: true, subtree: true });
    // „Zurücksetzen“ setzt selectedIndex ohne change-Ereignis
    const reset = document.getElementById(CFG.reset || "deClearBtn");
    if (reset) reset.addEventListener("click", () => setTimeout(() => { feld.value = ""; sync(); }, 0));
    sync();
  }

  // 2026-12-16: nach Enter zum nächsten sichtbaren Feld springen (ohne Maus)
  const REIHE = CFG.reihe || ["sgSubj", "sgVerbSuche", "sgPkvNomen", "sgDatNomen", "sgAkkNomen", "sgPobjNomen", "sgGenNomen", "sgZeit", "sgWie", "sgOrt"];
  function feldVon(id) {
    const sel = document.getElementById(id);
    if (sel && sel.tagName === "INPUT") return sel;
    const w = sel && sel.previousElementSibling;
    return w && w.classList.contains("as-wrap") ? w.querySelector(".as-feld") : null;
  }
  function weiter(vonFeld) {
    const ids = REIHE.map((id) => [id, feldVon(id)]).filter(([, f]) => f);
    const i = ids.findIndex(([, f]) => f === vonFeld);
    for (let k = i + 1; k < ids.length; k++) {
      const f = ids[k][1];
      if (f.offsetParent !== null && !f.disabled) { f.focus(); return; }
    }
    vonFeld.blur();
  }
  window.SL_WEITER = weiter;

  function start() {
    const st = document.createElement("style");
    st.textContent = css;
    document.head.appendChild(st);
    LISTEN.forEach(baue);
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", start);
  else start();
})();
