// ============================================================
// DE: der Vorleser (2026-12-10) – liest einen Textbereich vor und markiert
//     dabei das gerade gesprochene Wort (wie ein Lauflicht).
//     Einbau: <div data-vorlesen-leiste data-ziel="#ID"></div> + dieses Skript.
//     Gelesen werden h2, p, li im Ziel (nicht: summary, Bilder, Knöpfe).
// RU: «чтец» – читает текст вслух и подсвечивает слово, которое сейчас звучит.
//     Если браузер не сообщает позицию слова (напр. голос Google в Chrome),
//     подсветка идёт по расчёту времени.
// ============================================================
(function () {
  if (window.__VORLESER__) return;
  window.__VORLESER__ = true;

  // ---- Aussehen ----
  const css = `
  .vl-leiste{display:flex;flex-wrap:wrap;gap:8px;align-items:center;margin:6px 0 12px}
  .vl-leiste button{font:inherit;font-size:15px;padding:7px 14px;border-radius:10px;cursor:pointer;
    border:1px solid #c9c2e6;background:#f4f1fd;color:#3b2d7a}
  .vl-leiste button:hover{border-color:#6b4fa3}
  .vl-leiste button.vl-haupt{background:#6b4fa3;color:#fff;border-color:#6b4fa3;font-weight:700}
  .vl-leiste select{font:inherit;font-size:14px;padding:6px 8px;border-radius:8px;border:1px solid #c9c2e6;background:#fff;color:#111827}
  .vl-leiste .vl-info{font-size:13px;color:#5b6475}
  .vl-satz{background:rgba(107,79,163,.08);border-radius:4px}
  .vl-wort.vl-jetzt{background:#ffe27a;color:#111827;border-radius:4px;box-shadow:0 0 0 2px #ffe27a}
  html[data-theme="dark"] .vl-leiste button{background:#2a2540;color:#e4dcff;border-color:#4a4170}
  html[data-theme="dark"] .vl-leiste button.vl-haupt{background:#7c5fc0;color:#fff}
  html[data-theme="dark"] .vl-leiste select{background:#1d222b;color:#e8ebf1;border-color:#353c48}
  html[data-theme="dark"] .vl-leiste .vl-info{color:#a3acbb}
  html[data-theme="dark"] .vl-satz{background:rgba(196,181,253,.10)}
  html[data-theme="dark"] .vl-wort.vl-jetzt{background:#ffd84d;color:#111827}`;
  const st = document.createElement("style");
  st.textContent = css;
  document.head.appendChild(st);

  // ---- die Stimme: beste deutsche Stimme, keine Spaß-Stimmen ----
  const SPASS = /\b(albert|bad news|bahh|bells|boing|bubbles|cellos|deranged|good news|hysterical|jester|organ|superstar|trinoids|whisper|wobble|zarvox|fred|junior|kathy|ralph|grandma|grandpa|eddy|flo|reed|rocko|sandy|shelley|gute neuigkeiten|schlechte neuigkeiten|glocken|seifenblasen|spaßvogel|orgel|pfeifenorgel|monster|flüstern|celli|wackel|hysterisch|verrückt|oma|opa)\b/i;
  // 2026-12-12: auch andere Sprachen (data-sprache="ru" an der Leiste) / и другие языки, напр. русский
  function stimme(sp) {
    sp = sp || "de";
    const vs = (window.speechSynthesis && speechSynthesis.getVoices()) || [];
    let best = null, bs = -1e9;
    vs.forEach((v) => {
      const l = String(v.lang || "").toLowerCase().replace("_", "-");
      if (!l.startsWith(sp)) return;
      let s = (l === sp + "-" + sp) ? 20 : 10;
      if (SPASS.test(v.name) || /speech\.synthesis\.voice|eloquence/i.test(v.voiceURI || "")) s -= 500;
      if (/natural|neural/i.test(v.name)) s += 60;
      if (/premium/i.test(v.name)) s += 55;
      if (/enhanced|erweitert|verbessert/i.test(v.name)) s += 45;
      if (/siri/i.test(v.name)) s += 35;
      if (/google/i.test(v.name)) s += 25;
      if (/compact|kompakt/i.test(v.name)) s -= 30;
      if (s > bs) { bs = s; best = v; }
    });
    return best;
  }
  if (window.speechSynthesis) { speechSynthesis.getVoices(); speechSynthesis.addEventListener?.("voiceschanged", () => {}); }

  // ---- Text in Sätze und Wörter zerlegen ----
  // RU: каждое слово оборачивается в <span>, каждое предложение – отдельная фраза для голоса.
  function vorbereiten(ziel) {
    const saetze = [];
    const bloecke = ziel.querySelectorAll("h2, p, li");
    bloecke.forEach((block) => {
      if (block.closest("summary, .vl-leiste, [data-nicht-vorlesen]")) return;
      // Textknoten einsammeln
      const walker = document.createTreeWalker(block, NodeFilter.SHOW_TEXT);
      const knoten = [];
      while (walker.nextNode()) knoten.push(walker.currentNode);
      let satz = { woerter: [] };
      knoten.forEach((tn) => {
        // steht danach ein Zeilenumbruch <br>? → dort endet auch der Satz
        let n = tn;
        while (n && !n.nextSibling && n.parentNode !== block) n = n.parentNode;
        const vorBr = !!(n && n.nextSibling && n.nextSibling.nodeName === "BR");
        const teile = tn.nodeValue.split(/(\s+)/);
        const frag = document.createDocumentFragment();
        teile.forEach((t) => {
          if (!t) return;
          if (/^\s+$/.test(t)) { frag.appendChild(document.createTextNode(t)); return; }
          const sp = document.createElement("span");
          sp.className = "vl-wort";
          sp.textContent = t;
          frag.appendChild(sp);
          satz.woerter.push(sp);
          // Satzende: . ! ? : (auch vor schließendem Anführungszeichen)
          if (/[.!?:…]["“”»)]*$/.test(t)) { saetze.push(satz); satz = { woerter: [] }; }
        });
        tn.parentNode.replaceChild(frag, tn);
        if (vorBr && satz.woerter.length) { saetze.push(satz); satz = { woerter: [] }; }
      });
      if (satz.woerter.length) saetze.push(satz);
    });
    // gesprochener Text + Position jedes Wortes darin
    saetze.forEach((s) => {
      let txt = "";
      s.pos = [];
      s.woerter.forEach((w, i) => {
        if (i) txt += " ";
        s.pos.push(txt.length);
        txt += w.textContent;
      });
      // Anführungszeichen und Pfeile nicht vorlesen (gleiche Länge, damit die Positionen stimmen)
      s.text = txt.replace(/[„“"«»→←◀▶–]/g, " ")
        // 2026-12-12: Bildzeichen (📍 💡 💬 …) nicht vorlesen – gleiche Länge behalten
        .replace(/[\p{Extended_Pictographic}\uFE0F\u200D]/gu, (m) => " ".repeat(m.length));
    });
    return saetze;
  }

  function einrichten(leiste) {
    const ziel = document.querySelector(leiste.getAttribute("data-ziel"));
    if (!ziel) return;
    if (!window.speechSynthesis) {
      leiste.innerHTML = '<span class="vl-info">Dieser Browser kann leider nicht vorlesen.</span>';
      return;
    }
    leiste.classList.add("vl-leiste");
    // 2026-12-12: kompakte Leiste (nur 🔊 und ⏹) für viele kleine Karten, z. B. im Kulturerbe
    // RU: компактная панель – только кнопки, темп берётся из сохранённой настройки.
    const kompakt = leiste.hasAttribute("data-kompakt");
    // eigene Beschriftung, z. B. data-knopf="🔊 Russisch anhören" / своя надпись на кнопке
    const titel = leiste.getAttribute("data-knopf") || "🔊 Anhören";
    if (kompakt) leiste.innerHTML = `
      <button type="button" class="vl-haupt" data-a="start">${titel}</button>
      <button type="button" data-a="stopp" hidden>⏹ Stopp</button>
      <select data-a="tempo" hidden><option value="0.8">langsam</option><option value="0.95">normal</option><option value="1.15" selected>schnell</option></select>`;
    else leiste.innerHTML = `
      <button type="button" class="vl-haupt" data-a="start">🔊 Anhören</button>
      <button type="button" data-a="stopp" hidden>⏹ Stopp</button>
      <label class="vl-info">das Tempo
        <select data-a="tempo">
          <option value="0.8">langsam</option>
          <option value="0.95">normal</option>
          <option value="1.15" selected>schnell</option>
        </select></label>
      <span class="vl-info">· beim Vorlesen: auf ein Wort tippen = ab dort weiter</span>`;
    const bStart = leiste.querySelector('[data-a="start"]');
    const bStopp = leiste.querySelector('[data-a="stopp"]');
    const selTempo = leiste.querySelector('[data-a="tempo"]');
    try { const t = localStorage.getItem("q_vorleser_tempo_v2"); if (t) selTempo.value = t; } catch (e) {}
    selTempo.addEventListener("change", () => {
      try { localStorage.setItem("q_vorleser_tempo_v2", selTempo.value); } catch (e) {}
      if (zustand === "spricht") { const i = satzNr; anhalten(); lesen(i); }
    });

    let saetze = null;
    let satzNr = 0;
    let zustand = "aus"; // aus | spricht | pause
    let lauf = 0;        // Zähler, damit alte Ereignisse ignoriert werden
    let uhr = null;
    let aktWort = null, aktSatz = null;

    function markiere(s, i) {
      if (aktWort) aktWort.classList.remove("vl-jetzt");
      aktWort = s && s.woerter[i] ? s.woerter[i] : null;
      if (aktWort) {
        aktWort.classList.add("vl-jetzt");
        const r = aktWort.getBoundingClientRect();
        if (r.top < 90 || r.bottom > window.innerHeight - 40) aktWort.scrollIntoView({ block: "center", behavior: "smooth" });
      }
    }
    function satzMarke(s) {
      if (aktSatz) aktSatz.woerter.forEach((w) => w.classList.remove("vl-satz"));
      aktSatz = s;
      if (s) s.woerter.forEach((w) => w.classList.add("vl-satz"));
    }
    function wortBeiZeichen(s, ci) {
      let i = 0;
      while (i + 1 < s.pos.length && s.pos[i + 1] <= ci) i++;
      return i;
    }
    function knoepfe() {
      bStart.textContent = zustand === "spricht" ? "⏸ Pause" : zustand === "pause" ? "▶ Weiter" : titel;
      bStopp.hidden = zustand === "aus";
    }

    function lesen(ab) {
      if (!saetze) saetze = vorbereiten(ziel);
      if (ab >= saetze.length) { beenden(); return; }
      satzNr = ab;
      zustand = "spricht"; knoepfe();
      const meinLauf = ++lauf;
      const s = saetze[ab];
      const tempo = Number(selTempo.value) || 1.15;
      const u = new SpeechSynthesisUtterance(s.text);
      const sp = (leiste.getAttribute("data-sprache") || "de").toLowerCase();
      u.lang = sp === "de" ? "de-DE" : sp === "ru" ? "ru-RU" : sp === "en" ? "en-GB" : sp;
      u.rate = tempo;
      const v = stimme(sp); if (v) u.voice = v;
      let grenzen = false; // meldet der Browser die Wortgrenzen?
      satzMarke(s); markiere(s, 0);
      u.onboundary = (e) => {
        if (meinLauf !== lauf || e.name === "sentence") return;
        grenzen = true;
        if (uhr) { clearInterval(uhr); uhr = null; }
        markiere(s, wortBeiZeichen(s, e.charIndex || 0));
      };
      u.onstart = () => {
        if (meinLauf !== lauf) return;
        // Ersatz: ohne Wortgrenzen nach Zeit schätzen (ca. 14 Zeichen pro Sekunde bei Tempo 1)
        const t0 = performance.now();
        setTimeout(() => {
          if (meinLauf !== lauf || grenzen) return;
          uhr = setInterval(() => {
            if (meinLauf !== lauf) { clearInterval(uhr); uhr = null; return; }
            const ci = ((performance.now() - t0) / 1000) * 14 * tempo;
            markiere(s, wortBeiZeichen(s, ci));
          }, 90);
        }, 350);
      };
      const weiter = () => {
        if (meinLauf !== lauf) return;
        if (uhr) { clearInterval(uhr); uhr = null; }
        if (zustand === "spricht") lesen(ab + 1);
      };
      u.onend = weiter;
      u.onerror = (e) => { if (e && e.error === "interrupted") return; weiter(); };
      speechSynthesis.speak(u);
    }
    function anhalten() {
      lauf++;
      if (uhr) { clearInterval(uhr); uhr = null; }
      try { speechSynthesis.cancel(); } catch (e) {}
    }
    function beenden() {
      anhalten();
      zustand = "aus"; satzNr = 0; markiere(null); satzMarke(null); knoepfe();
    }

    // 2026-12-12: startet eine andere Leiste, hört diese auf / другая панель начала читать – эта останавливается
    document.addEventListener("vl-start", (e) => { if (e.detail !== leiste && zustand !== "aus") beenden(); });
    bStart.addEventListener("click", () => {
      if (zustand === "spricht") { anhalten(); zustand = "pause"; knoepfe(); return; } // Pause = am Satzanfang weiter
      document.dispatchEvent(new CustomEvent("vl-start", { detail: leiste }));
      try { speechSynthesis.cancel(); } catch (e) {}
      lesen(zustand === "pause" ? satzNr : 0);
    });
    bStopp.addEventListener("click", beenden);

    // auf ein Wort klicken → ab diesem Satz vorlesen (nur wenn schon vorbereitet)
    ziel.addEventListener("click", (e) => {
      const w = e.target.closest && e.target.closest(".vl-wort");
      if (!w || !saetze || zustand === "aus") return;
      const i = saetze.findIndex((s) => s.woerter.includes(w));
      if (i < 0) return;
      anhalten(); lesen(i);
    });

    // Seite verlassen / Fenster zuklappen → Ruhe
    window.addEventListener("pagehide", anhalten);
    const det = ziel.closest("details");
    if (det) det.addEventListener("toggle", () => { if (!det.open && zustand !== "aus") beenden(); });
  }

  function start() { document.querySelectorAll("[data-vorlesen-leiste]").forEach(einrichten); }
  // 2026-12-12: für Seiten, die ihre Karten erst später bauen (Filter): neue Leisten nachträglich einrichten
  // RU: для карточек, которые строятся позже – подключить новые панели.
  window.Q_VORLESER_EINRICHTEN = function (wurzel) {
    (wurzel || document).querySelectorAll("[data-vorlesen-leiste]:not(.vl-leiste)").forEach(einrichten);
  };
  // beim Neuzeichnen der Karten verschwindet die Leiste – dann das Vorlesen beenden
  window.Q_VORLESER_STOPP = function () { try { speechSynthesis.cancel(); } catch (e) {} };
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", start);
  else start();
})();
