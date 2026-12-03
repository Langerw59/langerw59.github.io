/* ============================================================
   DE: der Kompass 🧭 (2026-12-03, mit Claude)
       Damit man sich in Quantura nicht verläuft („от ветки к ветке“):
         📍 Wo bin ich?      – Etage › Bereich › Raum, dazu ◀ voriger / nächster Raum ▶
         📝 der Merkzettel   – kurz notieren, WARUM ich hier bin / was ich ändern will.
                               Kommt man wieder auf die Seite, erinnert ein gelber Zettel daran.
                               „📋 alles kopieren“ → im Chat bei Claude einfügen.
         🕘 zuletzt besucht  – die letzten 12 Seiten
         🎮 das Spielzimmer  – alle Spiele, Filme und Baukästen an einem Ort
       Knopf 🧭 in der Kopfleiste (mit Zahl = offene Notizen).
       Speicher: localStorage „q_merkzettel_v1“, „q_verlauf_v1“ (pro Gerät getrennt).
   RU: «Компас»: где я, заметки «зачем я сюда пришёл», недавние страницы, комната игр.
   Wird automatisch von core_init.js geladen.
   ============================================================ */
(function () {
  "use strict";
  if (window.__Q_KOMPASS__) return;
  window.__Q_KOMPASS__ = true;

  const K_NOTIZ = "q_merkzettel_v1", K_VERLAUF = "q_verlauf_v1";
  const esc = (s) => String(s == null ? "" : s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const lesen = (k) => { try { return JSON.parse(localStorage.getItem(k) || "[]"); } catch (_) { return []; } };
  const schreiben = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch (_) {} };
  const ohneIndex = (p) => String(p || "").replace(/[?#].*$/, "").replace(/\/index\.html$/, "/");
  const HIER = ohneIndex(location.pathname);
  const HIER_URL = location.pathname + location.hash;
  const datum = (t) => { const d = new Date(t); return d.toLocaleDateString("de-DE", { day: "2-digit", month: "2-digit" }) + " " + d.toLocaleTimeString("de-DE", { hour: "2-digit", minute: "2-digit" }); };

  // ---------- wo bin ich? (aus /core/js/etagen_daten.js) ----------
  function ort() {
    const E = window.Q_ETAGEN || [];
    for (const e of E) for (const g of e.gruppen) {
      const links = g.r.flatMap((r) => (Array.isArray(r[4]) ? r[4] : [r])).filter((r) => r[1] && !/^https?:/.test(r[1]) && r[3] !== "idee");
      const i = links.findIndex((r) => ohneIndex(r[1]) === HIER);
      if (i >= 0) return { e, g, links, i, raum: links[i] };
    }
    for (const e of E) if (e.eingang && ohneIndex(e.eingang) === HIER) return { e, g: null, links: [], i: -1, raum: [e.name, e.eingang] };
    return null;
  }
  function seitenName() {
    const o = ort();
    if (o && o.raum) return o.raum[0];
    return (document.title || location.pathname).replace(/\s*[–-]\s*Quantura\s*$/, "");
  }

  // ---------- 🕘 der Verlauf ----------
  function verlaufMerken() {
    if (HIER === "/" && !location.hash) { /* Startseite trotzdem merken */ }
    const v = lesen(K_VERLAUF).filter((x) => x.url !== HIER_URL);
    v.unshift({ url: HIER_URL, t: seitenName(), z: Date.now() });
    schreiben(K_VERLAUF, v.slice(0, 12));
  }

  // ---------- 📝 der Merkzettel ----------
  const notizen = () => lesen(K_NOTIZ);
  const offeneHier = () => notizen().filter((n) => !n.fertig && ohneIndex(n.url) === HIER);
  const anzahlOffen = () => notizen().filter((n) => !n.fertig).length;

  function notizNeu(text) {
    text = String(text || "").trim();
    if (!text) return;
    const n = notizen();
    n.unshift({ id: Date.now().toString(36), url: HIER_URL, t: seitenName(), text, z: Date.now(), fertig: false });
    schreiben(K_NOTIZ, n.slice(0, 200));
  }
  function notizSetzen(id, was) {
    let n = notizen();
    if (was === "weg") n = n.filter((x) => x.id !== id);
    else n = n.map((x) => (x.id === id ? Object.assign({}, x, { fertig: !x.fertig }) : x));
    schreiben(K_NOTIZ, n);
  }
  function alsText(nur) {
    const n = notizen().filter((x) => !x.fertig);
    const liste = nur === "hier" ? n.filter((x) => ohneIndex(x.url) === HIER) : n;
    if (!liste.length) return "";
    return "Meine Notizen aus Quantura (Merkzettel):\n" + liste.map((x, i) =>
      `${i + 1}. ${x.t} – https://langerw59.github.io${x.url}\n   ${x.text}`).join("\n");
  }

  // ---------- Aussehen ----------
  const CSS = `
  #q-kompass-knopf{position:relative}
  #q-kompass-knopf .qk-zahl{position:absolute;top:-6px;right:-6px;min-width:18px;height:18px;border-radius:9px;
    background:#e0a030;color:#fff;font-size:11px;font-weight:800;line-height:18px;text-align:center;padding:0 4px}
  #q-kompass{position:fixed;z-index:10040;top:64px;right:8px;width:min(440px,96vw);max-height:calc(100vh - 80px);overflow:auto;
    background:#fff;color:#1d2433;border:1px solid #cfd6e4;border-radius:14px;box-shadow:0 12px 36px rgba(0,0,0,.25);
    font:15px/1.4 system-ui,Segoe UI,Arial,sans-serif;padding:10px 12px 12px}
  html[data-theme="dark"] #q-kompass{background:#1d222b;color:#e8ebf1;border-color:#353c48}
  #q-kompass[hidden]{display:none}
  #q-kompass h3{font-size:15px;margin:12px 0 6px;display:flex;align-items:center;gap:6px}
  #q-kompass h3:first-of-type{margin-top:2px}
  #q-kompass .qk-kopf{display:flex;align-items:center;gap:8px;font-weight:800;font-size:17px}
  #q-kompass .qk-kopf span{flex:1}
  #q-kompass button,#q-kompass .qk-btn{border:1px solid #cfd6e4;background:#f4f6fb;color:inherit;border-radius:9px;
    padding:6px 10px;font-size:14px;cursor:pointer;text-decoration:none;display:inline-block}
  html[data-theme="dark"] #q-kompass button,html[data-theme="dark"] #q-kompass .qk-btn{background:#252b35;border-color:#353c48}
  #q-kompass button:hover,#q-kompass .qk-btn:hover{border-color:#2f6fb3}
  #q-kompass .qk-pfad{background:#f4f6fb;border-radius:10px;padding:8px 10px}
  html[data-theme="dark"] #q-kompass .qk-pfad{background:#252b35}
  #q-kompass .qk-pfad b{color:var(--qk-farbe,#2f6fb3)}
  #q-kompass .qk-nachbarn{display:flex;gap:6px;margin-top:8px;flex-wrap:wrap}
  #q-kompass .qk-nachbarn .qk-btn{flex:1 1 140px;font-size:13px}
  #q-kompass textarea{width:100%;box-sizing:border-box;min-height:58px;font:15px/1.35 inherit;padding:8px;border-radius:9px;
    border:1px solid #cfd6e4;background:#fffdf0;color:inherit;resize:vertical}
  html[data-theme="dark"] #q-kompass textarea{background:#2a2a22;border-color:#5a5530}
  #q-kompass .qk-reihe{display:flex;gap:6px;flex-wrap:wrap;margin-top:6px;align-items:center}
  #q-kompass .qk-liste{display:flex;flex-direction:column;gap:6px}
  #q-kompass .qk-notiz{border:1px solid #ecd98a;background:#fffbe6;border-radius:10px;padding:6px 8px}
  html[data-theme="dark"] #q-kompass .qk-notiz{background:#2c2a1d;border-color:#5a5530}
  #q-kompass .qk-notiz.fertig{opacity:.55;text-decoration:line-through}
  #q-kompass .qk-notiz a{font-weight:700;color:inherit}
  #q-kompass .qk-notiz small,#q-kompass .qk-zeit{color:#6b7385;font-size:12px}
  #q-kompass .qk-notiz .qk-reihe button{padding:2px 8px;font-size:13px}
  #q-kompass .qk-verlauf a{display:flex;justify-content:space-between;gap:8px;padding:5px 8px;border-radius:8px;color:inherit;text-decoration:none}
  #q-kompass .qk-verlauf a:hover{background:rgba(47,111,179,.1)}
  #q-kompass .qk-spiel{display:block;text-align:center;font-weight:800;font-size:16px;padding:10px;margin-top:4px;
    background:linear-gradient(90deg,#ffe8a8,#c9f0d6)!important;color:#1d2433!important}
  #q-kompass .qk-leer{color:#6b7385;font-size:13px}
  #q-zettel{position:fixed;left:10px;bottom:12px;z-index:10030;max-width:min(330px,80vw);background:#fff4a8;color:#3a3200;
    border-radius:4px 14px 14px 14px;box-shadow:0 6px 18px rgba(0,0,0,.25);padding:10px 12px;font:14px/1.35 system-ui,sans-serif;transform:rotate(-1deg)}
  #q-zettel b{display:block;margin-bottom:2px}
  #q-zettel .qz-reihe{display:flex;gap:6px;margin-top:6px}
  #q-zettel button{border:1px solid rgba(0,0,0,.2);background:rgba(255,255,255,.6);border-radius:8px;padding:3px 8px;cursor:pointer;font-size:13px}
  @media print{#q-kompass,#q-zettel{display:none}}`;

  let panel = null, knopf = null;

  function zahlZeigen() {
    if (!knopf) return;
    const n = anzahlOffen();
    let z = knopf.querySelector(".qk-zahl");
    if (!n) { if (z) z.remove(); return; }
    if (!z) { z = document.createElement("span"); z.className = "qk-zahl"; knopf.appendChild(z); }
    z.textContent = n;
  }

  function panelInhalt() {
    const o = ort();
    let wo;
    if (o) {
      const vor = o.i > 0 ? o.links[o.i - 1] : null, nach = o.i >= 0 && o.i < o.links.length - 1 ? o.links[o.i + 1] : null;
      wo = `<div class="qk-pfad" style="--qk-farbe:${esc(o.e.farbe)}">
          <b>${esc(o.e.nr)}</b> · ${o.e.eingang ? `<a href="${esc(o.e.eingang)}">${esc(o.e.name)}</a>` : esc(o.e.name)}
          ${o.g ? ` › ${esc(o.g.t)}` : ""} › <b>${esc(o.raum[0])}</b>
          ${o.links.length > 1 ? `<div class="qk-nachbarn">
              ${vor ? `<a class="qk-btn" href="${esc(vor[1])}">◀ ${esc(vor[0])}</a>` : ""}
              ${nach ? `<a class="qk-btn" href="${esc(nach[1])}">${esc(nach[0])} ▶</a>` : ""}</div>` : ""}
        </div>`;
    } else {
      wo = `<div class="qk-pfad">${esc(seitenName())}<br><small class="qk-zeit">Diese Seite steht (noch) nicht im Etagenplan.</small></div>`;
    }

    const alle = notizen();
    const offen = alle.filter((n) => !n.fertig), fertig = alle.filter((n) => n.fertig);
    const notizHtml = (n) => `<div class="qk-notiz${n.fertig ? " fertig" : ""}">
        <a href="${esc(n.url)}">${esc(n.t)}</a> <small>· ${esc(datum(n.z))}</small>
        <div>${esc(n.text)}</div>
        <div class="qk-reihe"><button type="button" data-qk="fertig" data-id="${esc(n.id)}">${n.fertig ? "↩ wieder offen" : "✓ erledigt"}</button>
        <button type="button" data-qk="weg" data-id="${esc(n.id)}" title="löschen">🗑</button></div></div>`;

    const v = lesen(K_VERLAUF).filter((x) => x.url !== HIER_URL).slice(0, 10);

    panel.innerHTML = `
      <div class="qk-kopf"><span>🧭 der Kompass <small style="font-weight:400;font-size:13px">· компас</small></span>
        <button type="button" data-qk="zu" aria-label="Schließen">✕</button></div>

      <h3>📍 Wo bin ich? <small class="qk-zeit">где я</small></h3>
      ${wo}

      <h3>📝 der Merkzettel <small class="qk-zeit">зачем я здесь, что хотел изменить</small></h3>
      <textarea id="qkText" placeholder="Warum bin ich hier? Was will ich ändern?  (Например: «здесь при наведении нужен перевод»)"></textarea>
      <div class="qk-reihe">
        <button type="button" data-qk="neu">➕ merken – zu dieser Seite</button>
        ${offen.length ? `<button type="button" data-qk="kopieren">📋 alle ${offen.length} kopieren – für Claude</button>` : ""}
        <span id="qkMeldung" class="qk-zeit"></span>
      </div>
      <div class="qk-liste" style="margin-top:8px">
        ${offen.length ? offen.map(notizHtml).join("") : `<div class="qk-leer">Noch keine offenen Notizen.</div>`}
        ${fertig.length ? `<details><summary class="qk-zeit">✓ erledigt (${fertig.length})</summary><div class="qk-liste">${fertig.slice(0, 20).map(notizHtml).join("")}</div></details>` : ""}
      </div>

      <h3>🕘 zuletzt besucht <small class="qk-zeit">недавно открытые</small></h3>
      <div class="qk-verlauf">${v.length ? v.map((x) => `<a href="${esc(x.url)}"><span>${esc(x.t)}</span><span class="qk-zeit">${esc(datum(x.z))}</span></a>`).join("") : `<div class="qk-leer">Noch leer.</div>`}</div>

      <h3>🎮 Spielen statt lesen</h3>
      <a class="qk-btn qk-spiel" href="/pages/spielzimmer.html">🎮 das Spielzimmer – alle Spiele, Filme, Baukästen</a>
      <div class="qk-reihe"><a class="qk-btn" href="/etagen.html">🏢 der Etagenplan – alles</a></div>`;
  }

  function auf() {
    panelInhalt();
    panel.hidden = false;
    knopf && knopf.setAttribute("aria-expanded", "true");
  }
  function zu() {
    if (!panel || panel.hidden) return;
    panel.hidden = true;
    knopf && knopf.setAttribute("aria-expanded", "false");
  }

  function panelBauen() {
    panel = document.createElement("div");
    panel.id = "q-kompass";
    panel.hidden = true;
    panel.setAttribute("role", "dialog");
    document.body.appendChild(panel);
    panel.addEventListener("click", (e) => {
      e.stopPropagation();
      const b = e.target.closest("[data-qk]");
      if (!b) return;
      const was = b.dataset.qk;
      if (was === "zu") return zu();
      if (was === "neu") {
        const t = panel.querySelector("#qkText");
        if (!t.value.trim()) { t.focus(); return; }
        notizNeu(t.value);
        panelInhalt(); zahlZeigen(); zettelZeigen();
        panel.querySelector("#qkMeldung").textContent = "✓ gemerkt";
        return;
      }
      if (was === "fertig" || was === "weg") {
        if (was === "weg" && !confirm("Diese Notiz löschen?")) return;
        notizSetzen(b.dataset.id, was);
        panelInhalt(); zahlZeigen(); zettelZeigen();
        return;
      }
      if (was === "kopieren") {
        const text = alsText();
        const fertigMeldung = () => { const m = panel.querySelector("#qkMeldung"); if (m) m.textContent = "✓ kopiert – im Chat einfügen (Strg+V)"; };
        if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(text).then(fertigMeldung, () => prompt("Kopieren:", text));
        else prompt("Kopieren:", text);
      }
    });
    document.addEventListener("click", (e) => { if (!e.target.closest || !e.target.closest("#q-kompass-knopf")) zu(); });
    document.addEventListener("keydown", (e) => { if (e.key === "Escape") zu(); });
    window.addEventListener("pagehide", zu);
  }

  // gelber Zettel: offene Notizen zu DIESER Seite
  function zettelZeigen() {
    let z = document.getElementById("q-zettel");
    const n = offeneHier();
    let weg = false;
    try { weg = sessionStorage.getItem("q_zettel_weg:" + HIER) === "1"; } catch (_) {}
    if (!n.length || weg) { if (z) z.remove(); return; }
    if (!z) { z = document.createElement("div"); z.id = "q-zettel"; document.body.appendChild(z); }
    z.innerHTML = `<b>📝 Hier wolltest du:</b>${n.slice(0, 3).map((x) => `<div>• ${esc(x.text)}</div>`).join("")}
      <div class="qz-reihe"><button type="button" data-qz="fertig">✓ erledigt</button><button type="button" data-qz="aus">✕ später</button></div>`;
    z.onclick = (e) => {
      const b = e.target.closest("[data-qz]");
      if (!b) return;
      if (b.dataset.qz === "fertig") offeneHier().forEach((x) => notizSetzen(x.id, "fertig"));
      if (b.dataset.qz === "aus") { try { sessionStorage.setItem("q_zettel_weg:" + HIER, "1"); } catch (_) {} }
      zettelZeigen(); zahlZeigen();
    };
  }

  function knopfEinsetzen() {
    const rechts = document.querySelector("header.kopf2 .kopf2__rechts");
    if (!rechts || document.getElementById("q-kompass-knopf")) return !!rechts;
    knopf = document.createElement("button");
    knopf.type = "button";
    knopf.id = "q-kompass-knopf";
    knopf.className = "kopf2__knopf";
    knopf.title = "der Kompass: Wo bin ich? · der Merkzettel · zuletzt besucht · das Spielzimmer";
    knopf.setAttribute("aria-expanded", "false");
    knopf.textContent = "🧭";
    knopf.addEventListener("click", (e) => { e.stopPropagation(); panel.hidden ? auf() : zu(); });
    const thema = rechts.querySelector(".kopf2__thema");
    rechts.insertBefore(knopf, thema || rechts.firstChild);
    zahlZeigen();
    return true;
  }

  function start() {
    if (!document.body) return;
    const st = document.createElement("style");
    st.textContent = CSS;
    document.head.appendChild(st);
    panelBauen();
    const weiter = () => {
      verlaufMerken();
      zettelZeigen();
      let n = 0;
      (function warten() { if (!knopfEinsetzen() && n++ < 60) setTimeout(warten, 100); })();
    };
    if (window.Q_ETAGEN) return weiter();
    // Etagen-Daten werden sonst vom Etagen-Menü geladen – kurz warten, dann selbst laden
    let n = 0;
    (function daten() {
      if (window.Q_ETAGEN) return weiter();
      if (n++ < 15) return setTimeout(daten, 100);
      const s = document.createElement("script");
      s.src = "/core/js/etagen_daten.js";
      s.onload = weiter; s.onerror = weiter;
      document.head.appendChild(s);
    })();
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", start);
  else start();
})();
