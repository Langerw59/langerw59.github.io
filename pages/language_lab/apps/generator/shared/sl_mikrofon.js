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
  .mic-m-hg { position: fixed; inset: 0; z-index: 10000; background: rgba(0,0,0,.35); display: flex; align-items: center; justify-content: center; padding: 16px; }
  .mic-m { background: #fff; color: #24292f; max-width: 480px; width: 100%; border-radius: 14px; border-top: 8px solid #d4a72c; padding: 16px 20px; box-shadow: 0 12px 40px rgba(0,0,0,.3); font-size: 1rem; line-height: 1.45; }
  .mic-m-kopf { font-weight: bold; color: #9a6700; }
  .mic-m-gehoert { font-size: 1.4rem; font-weight: bold; margin: 4px 0 10px; }
  .mic-m-text p { margin: 0 0 8px; }
  .mic-m-satz { font-size: 1.3rem; font-weight: bold; color: #1a7f37; }
  .mic-m-klein { font-size: .85rem; color: #57606a; }
  .mic-m-ok { margin-top: 6px; }
  html[data-theme="dark"] .mic-m { background: #22272e; color: #e6edf3; }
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
    // 2026-12-16: die Hilfe als ⓘ-Fenster (wenn sl_kurz.js geladen ist), sonst zugeklappt
    const hilfeText = (C.hilfe || "① Sprache wählen, in der Sie sprechen · выберите язык, на котором говорите<br>② 🎤 drücken, kurz und deutlich sprechen · нажмите и скажите коротко<br>③ der Satz erscheint hier und rechts · результат – здесь и справа") +
      (C.tipp ? `<div class="mic-tipp" style="margin-top:4px">${esc(C.tipp)}</div>` : "");
    const hilfeHtml = () => window.SL_TIPP ? window.SL_TIPP(hilfeText)
      : `<details class="mic-hilfe"><summary>ⓘ wie? · как?</summary>${hilfeText}</details>`;
    const d = document.createElement("div");
    d.className = "mic-zeile";
    d.innerHTML = `<button type="button" class="mic-btn">🎤 ${esc(kn())}</button>
      <select title="Sprache des Mikrofons">${C.sprachen.map((s) => `<option value="${s.code}">${esc(s.name)}</option>`).join("")}</select>
      ${hilfeHtml()}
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
        // 2026-12-16: Sätze, die das Satzlabor (noch) nicht bauen kann (zweites Verb, «давай/пойдём …»):
        //   nichts einstellen, sondern sofort eine Meldung (das Fenster) mit dem Gehörten + Erklärung
        // 2026-12-18: die konkrete Stufe nennen + Knopf „➜ zur Stufe N“ (C.stufeFuer / C.zuStufe / C.aktuelleStufe von der Seite)
        if (!e.fehler && (e.zweites || e.einladung || e.modal)) {
          const v2 = e.zweites ? e.zweites.inf : "";
          const gross = (w) => w.charAt(0).toUpperCase() + w.slice(1);
          let erkl = "";
          if (e.einladung) erkl += `<p>«пойдём / давай …» – это <b>приглашение</b> (die Aufforderung). По-немецки:</p>
            <p class="mic-m-satz">Lass uns ${esc(v2 ? v2 + " " : "")}${esc(e.inf)}!<br>${esc(gross(e.inf))} wir${v2 ? " " + esc(v2) : ""}!</p>`;
          if (e.zweites) erkl += `<p>Das zweite Verb «${esc(e.zweites.ru)}» (<b>${esc(v2)}</b>) baut das Satzlabor noch nicht ein · второй глагол пока не встраивается.</p>` +
            (!e.einladung && e.inf === "gehen" ? `<p>So sagt man: <b>… gehen ${esc(v2)}</b> (gehen + der Infinitiv, z. B. Wir gehen essen.)</p>` : "");
          // 2026-12-18: das Modalverb – den fertigen Satz zeigen (die Seite liefert e.modal.satz)
          if (e.modal) erkl += `<p>«${esc(e.modal.ru)}» – это <b>das Modalverb</b> (модальный глагол) <b>${esc(e.modal.inf)}</b> (${esc(e.modal.bedeutung)}). По-немецки:</p>
            <p class="mic-m-satz">${esc(e.modal.satz)}</p>
            <p>Das Modalverb auf Platz 2, das zweite Verb (der Infinitiv) ganz am Ende – die Satzklammer · рамка: модальный глагол на 2-м месте, второй глагол – в самом конце.</p>`;
          const st = C.stufeFuer ? C.stufeFuer(e) : null;
          const kann = st && C.kannBauen && C.kannBauen(e) && C.baue;
          const jetzt0 = C.aktuelleStufe ? C.aktuelleStufe() : 0;
          // 2026-12-18: schon in der richtigen Stufe → einfach bauen (Felder + Satz + Erklärung)
          if (kann && jetzt0 >= st.nr) {
            if (C.baue(e)) {
              status.innerHTML = `✔ gehört: «${esc(t)}» → Stufe ${st.nr}: ${esc(st.titel)}`;
              if (C.ergebnis) setTimeout(() => { const s2 = C.ergebnis(); if (s2) status.innerHTML += `<div class="mic-satz">➜ ${esc(s2)}</div>`; }, 150);
              return true;
            }
          }
          if (kann) {
            erkl += `<p>📌 Das gehört zur <b>Stufe ${st.nr}</b>: ${esc(st.titel)}. Sie sind in Stufe ${jetzt0} · вы на Stufe ${jetzt0}, а это <b>Stufe ${st.nr}</b>.</p>
              <p>Drücken Sie unten – das Satzlabor wechselt zur Stufe ${st.nr}, baut den Satz und erklärt ihn · нажмите кнопку: Satzlabor перейдёт на Stufe ${st.nr}, соберёт предложение и покажет разбор.</p>`;
            meldung(t, erkl, { text: `➜ zur Stufe ${st.nr} – Satz bauen`, tun: () => { C.zuStufe(st.nr); setTimeout(() => { if (C.baue(e) && C.ergebnis) setTimeout(() => { const s2 = C.ergebnis(); if (s2) status.innerHTML = `✔ gehört: «${esc(t)}» → Stufe ${st.nr}<div class="mic-satz">➜ ${esc(s2)}</div>`; }, 150); }, 50); } });
            status.innerHTML = `⚠ gehört: «${esc(t)}» – das ist Stufe ${st.nr}.`;
          } else if (st) {
            const jetzt = C.aktuelleStufe ? C.aktuelleStufe() : 0;
            erkl += `<p>📌 Das gehört zur <b>Stufe ${st.nr}</b>: ${esc(st.titel)} · это <b>Stufe ${st.nr}</b>.</p>` +
              (st.regel ? `<p><a href="/pages/language_lab/grammatik/index.html#${esc(st.regel)}" target="quantura_regel">📐 die Regel lesen ↗</a></p>` : "") +
              `<p class="mic-m-klein">Den Satz mit zwei Verben baut das Satzlabor noch nicht ein · такое предложение Satzlabor пока не собирает – скажите другое предложение.</p>`;
            meldung(t, erkl, jetzt && jetzt < st.nr && C.zuStufe ? { text: `➜ zur Stufe ${st.nr}`, tun: () => C.zuStufe(st.nr) } : null);
            status.innerHTML = `⚠ gehört: «${esc(t)}» – das ist Stufe ${st.nr}.`;
          } else {
            meldung(t, erkl + `<p class="mic-m-klein">Das kommt in einer höheren Stufe · это будет на более высоком уровне. Скажите другое предложение.</p>`);
            status.innerHTML = `⚠ gehört: «${esc(t)}» – noch nicht in dieser Stufe.`;
          }
          return true;
        }
        const ok = !e.fehler && C.setze(e);
        // 2026-12-16: die Seite kann statt der Felder einen eigenen Hinweis zeigen (z. B. „das kommt erst in Stufe 2“) – jetzt als Meldung (Fenster)
        if (ok && typeof ok === "object" && ok.html) {
          meldung(t, ok.html);
          status.innerHTML = `⚠ gehört: «${esc(t)}» → ${C.beschreibe(e)}`;
          return true;
        }
        if (ok) {
          status.innerHTML = `✔ gehört: «${esc(t)}» → ${C.beschreibe(e)}`;
          // 2026-12-18: ein unbekanntes Nomen (Die Ente schwimmt → „Er schwimmt“) → anbieten
          if (C.lerne && code === "de" && !e.nomen) Promise.resolve(C.lerne(t, code, e, () => verarbeite([t], code))).catch(() => { /* egal */ });
          // 2026-12-16: der fertige Satz gleich hier, groß
          if (C.ergebnis) setTimeout(() => { const s = C.ergebnis(); if (s) status.innerHTML += `<div class="mic-satz">➜ ${esc(s)}</div>`; }, 150);
          return true;
        }
        letzter = { t, e };
      }
      status.innerHTML = `✗ «${esc(letzter ? letzter.t : "")}» – ${esc(letzter && letzter.e.fehler ? letzter.e.fehler : "nichts verstanden")}. Noch einmal sagen oder unten auswählen.`;
      // 2026-12-18: unbekanntes Wort → „➕ Hinzufügen?“ (Schimpfwörter: still ignorieren)
      if (C.lerne && letzter) {
        const t0 = letzter.t;
        Promise.resolve(C.lerne(t0, code, letzter.e, () => verarbeite([t0], code))).then((r) => {
          if (r === "still") status.innerHTML = "✗ nicht verstanden · не понял. Noch einmal sagen.";
        }).catch(() => { /* egal */ });
      }
      return false;
    }
    // 2026-12-16: die Meldung – ein Fenster in der Mitte, Enter / Esc / OK = schließen
    function meldung(gehoert, html, extra) {
      const alt = document.querySelector(".mic-m-hg"); if (alt) alt.remove();
      const hg = document.createElement("div");
      hg.className = "mic-m-hg";
      hg.innerHTML = `<div class="mic-m" role="alertdialog" aria-modal="true">
        <div class="mic-m-kopf">⚠ Gehört · услышано:</div>
        <div class="mic-m-gehoert">«${esc(gehoert)}»</div>
        <div class="mic-m-text">${html}</div>
        ${extra ? `<button type="button" class="mic-btn mic-m-extra">${esc(extra.text)}</button> ` : ""}<button type="button" class="mic-btn mic-m-ok">OK</button></div>`;
      document.body.appendChild(hg);
      const zu = () => { hg.remove(); document.removeEventListener("keydown", taste, true); };
      const taste = (ev) => { if (ev.key === "Enter" || ev.key === "Escape") { ev.preventDefault(); zu(); } };
      document.addEventListener("keydown", taste, true);
      hg.addEventListener("click", (ev) => {
        if (ev.target.closest(".mic-m-extra")) { zu(); extra.tun(); return; }
        if (ev.target === hg || ev.target.closest(".mic-m-ok")) zu();
      });
      hg.querySelector(".mic-m-ok").focus();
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
