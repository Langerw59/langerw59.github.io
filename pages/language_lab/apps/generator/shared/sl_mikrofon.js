/* =====================================================================
   Satzlabor (alle Sprachen) – 🎤 Sagen: die Oberfläche (2026-12-16)
   Die Seite meldet sich an mit:
     window.SL_MIKROFON({
       anker: Element (davor kommt die Mikrofon-Zeile),
       sprachen: [{ code: "ru", name: "Russisch", sr: "ru-RU" }, …],
       parse: { ru: (text) => e | {fehler}, de: … },
       setze: (e) => true/false,          // Felder einstellen
       beschreibe: (e) => "ich · fahren …",
       tipp: "z. B. …", speicher: "satzlabor_mic_lang",
       knopf: "Sagen", stopp: "Stopp"   // Beschriftung in der Lernsprache (EN: "Say", "Stop")
     })
   2026-12-16: der Knopf spricht die Sprache, die im Mikrofon gewählt ist
     (Russisch → «Сказать / Стоп», Deutsch → „Sagen / Stopp“, English → "Say / Stop").
     Eigene Beschriftung je Sprache: { code, …, knopf: "…", stopp: "…" }.
   Eine neue Sprache = ein neuer Eintrag in sprachen + parse.
   ===================================================================== */
(function () {
  "use strict";
  const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const css = `
  .mic-zeile { display: flex; flex-wrap: wrap; align-items: center; gap: 8px; margin: 0 0 10px; padding: 8px 10px; border: 2px dashed #d0d7de; border-radius: 10px; }
  .mic-btn { font: inherit; font-weight: bold; padding: 6px 14px; border-radius: 18px; border: 2px solid #1f6feb; background: #1f6feb; color: #fff; cursor: pointer; }
  .mic-btn.an { background: #d1242f; border-color: #d1242f; animation: micPuls 1.2s infinite; }
  @keyframes micPuls { 50% { opacity: .6; } }
  .mic-zeile select { font: inherit; padding: 4px 6px; }
  .mic-status { flex-basis: 100%; font-size: .9rem; color: #57606a; min-height: 1.2em; }
  .mic-tipp { font-size: .8rem; color: #57606a; }
  .mic-satz { font-size: 1.35rem; font-weight: bold; color: #1a7f37; margin-top: 4px; }
  .mic-warn { margin-top: 6px; padding: 6px 10px; border-left: 4px solid #d4a72c; border-radius: 6px; background: color-mix(in srgb, #d4a72c 10%, transparent); color: inherit; }
  .mic-hilfe { flex-basis: 100%; font-size: .82rem; color: #57606a; }
  .mic-hilfe summary { cursor: pointer; display: inline-block; }
  .mic-hilfe[open] summary { margin-bottom: 3px; }
  `;

  window.SL_MIKROFON = function (C) {
    if (!C || !C.anker) return;
    const st = document.createElement("style"); st.textContent = css; document.head.appendChild(st);
    let rec = null, hoert = false;
    const K = C.speicher || "satzlabor_mic_lang";
    let lang = C.sprachen[0].code;
    try { const g = localStorage.getItem(K); if (C.sprachen.some((s) => s.code === g)) lang = g; } catch (_) { /* egal */ }
    // die Beschriftung des Knopfes je nach gewählter Sprache
    const STD = { ru: ["Сказать", "Стоп"], de: ["Sagen", "Stopp"], en: ["Say", "Stop"] };
    const kn = () => { const s = C.sprachen.find((x) => x.code === lang) || {}; return s.knopf || (STD[lang] || [])[0] || C.knopf || "Sagen"; };
    const stoppText = () => { const s = C.sprachen.find((x) => x.code === lang) || {}; return s.stopp || (STD[lang] || [])[1] || C.stopp || "Stopp"; };
    const d = document.createElement("div");
    d.className = "mic-zeile";
    d.innerHTML = `<button type="button" class="mic-btn">🎤 ${esc(kn())}</button>
      <select title="Sprache des Mikrofons">${C.sprachen.map((s) => `<option value="${s.code}">${esc(s.name)}</option>`).join("")}</select>
      <details class="mic-hilfe"><summary>ⓘ wie? · как?</summary>${C.hilfe || "① Sprache wählen, in der Sie sprechen · выберите язык, на котором говорите ② 🎤 drücken, kurz und deutlich sprechen · нажмите и скажите коротко ③ der Satz erscheint hier und rechts · результат – здесь и справа"}${C.tipp ? `<div class="mic-tipp">${esc(C.tipp)}</div>` : ""}</details>
      <div class="mic-status"></div>`;
    C.anker.parentNode.insertBefore(d, C.anker);
    const btn = d.querySelector(".mic-btn"), sel = d.querySelector("select"), status = d.querySelector(".mic-status");
    sel.value = lang;
    sel.addEventListener("change", () => {
      lang = sel.value;
      try { localStorage.setItem(K, lang); } catch (_) { /* egal */ }
      if (!hoert) btn.textContent = "🎤 " + kn();
    });

    function verarbeite(alternativen, code) {
      let letzter = null;
      for (const t of alternativen) {
        const e = C.parse[code](t);
        const ok = !e.fehler && C.setze(e);
        // 2026-12-16: die Seite kann statt der Felder einen eigenen Hinweis zeigen (z. B. „das kommt erst in Stufe 2“)
        if (ok && typeof ok === "object" && ok.html) {
          status.innerHTML = `✔ gehört: «${esc(t)}» → ${C.beschreibe(e)}` + ok.html;
          return true;
        }
        if (ok) {
          status.innerHTML = `✔ gehört: «${esc(t)}» → ${C.beschreibe(e)}`;
          // 2026-12-16: was das Programm (noch) nicht einbaut – ehrlich zeigen
          if (e.zweites || e.einladung) {
            const v2 = e.zweites ? e.zweites.inf : "";
            status.innerHTML += `<div class="mic-warn">⚠ ` +
              (e.zweites ? `Das zweite Verb «${esc(e.zweites.ru)}» (<b>${esc(v2)}</b>) baut das Satzlabor noch nicht ein – второй глагол пока не встраивается, взят только первый. ` : "") +
              (e.einladung ? `«пойдём …» – это приглашение, по-немецки: <b>Lass uns ${esc(v2 ? v2 + " " : "")}${esc(e.inf)}!</b> или <b>${esc(e.inf === "gehen" ? "Gehen" : e.inf.charAt(0).toUpperCase() + e.inf.slice(1))} wir${v2 ? " " + esc(v2) : ""}!</b>` :
               e.zweites && e.inf === "gehen" ? `So sagt man: <b>… gehen ${esc(v2)}</b> (gehen + der Infinitiv, z. B. Wir gehen essen.)` : "") +
              ` <small>– das kommt in einer höheren Stufe · это будет на более высоком уровне.</small></div>`;
          }
          // 2026-12-16: der fertige Satz gleich hier, groß
          if (C.ergebnis) setTimeout(() => { const s = C.ergebnis(); if (s) status.innerHTML += `<div class="mic-satz">➜ ${esc(s)}</div>`; }, 150);
          return true;
        }
        letzter = { t, e };
      }
      status.innerHTML = `✗ «${esc(letzter ? letzter.t : "")}» – ${esc(letzter && letzter.e.fehler ? letzter.e.fehler : "nichts verstanden")}. Noch einmal sagen oder unten auswählen.`;
      return false;
    }
    const api = { verarbeite };

    const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SR) {
      btn.disabled = true;
      status.textContent = "Das Mikrofon geht nur in Chrome, Edge oder Safari. / Микрофон работает только в Chrome, Edge или Safari.";
      return api;
    }
    btn.addEventListener("click", () => {
      if (hoert && rec) { rec.stop(); return; }
      const sp = C.sprachen.find((s) => s.code === lang);
      rec = new SR();
      rec.lang = sp.sr;
      rec.interimResults = false;
      rec.maxAlternatives = 3;
      rec.onresult = (ev) => {
        const res = ev.results[0], alt = [];
        for (let i = 0; i < res.length; i++) alt.push(res[i].transcript);
        verarbeite(alt, lang);
      };
      rec.onerror = (ev) => {
        status.textContent = ev.error === "not-allowed"
          ? "Das Mikrofon ist nicht erlaubt – bitte im Browser erlauben. / Разрешите микрофон в браузере."
          : ev.error === "no-speech" ? "Nichts gehört – noch einmal. / Ничего не слышно – ещё раз." : "Fehler: " + ev.error;
      };
      rec.onend = () => { hoert = false; btn.classList.remove("an"); btn.textContent = "🎤 " + kn(); };
      rec.start();
      hoert = true;
      btn.classList.add("an");
      btn.textContent = "⏹ " + stoppText();
      status.textContent = sp.hoere || "Ich höre …";
    });
    return api;
  };
})();
