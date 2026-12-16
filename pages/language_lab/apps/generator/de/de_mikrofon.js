/* =====================================================================
   Satzlabor DE – 🎤 Sagen (2026-12-16)
   DE: Einen kurzen Satz sprechen – auf Russisch („я поеду“) oder Deutsch
       („ich werde fahren“, auch mit Fehlern: „ich fahren“). Das Programm
       erkennt Wer? + das Verb + die Zeitform + nicht / Frage und stellt
       die Felder ein – der Satz und die Erklärung erscheinen sofort.
       Ersetzt die frühere Seite „der Satzkonstrukteur RU → DE“.
       Weitere Sprachen später: je Sprache ein Wörterbuch der Verbformen.
   RU: Сказать короткое предложение в микрофон (по-русски или по-немецки) –
       программа сама выставит поля «Wer?», глагол, время, отрицание.
   Braucht: de_russisch.js (window.SL_RU), window.DE_SATZ_ENGINE, DE_PRONOUNS
   ===================================================================== */
(function () {
  "use strict";
  const $ = (id) => document.getElementById(id);
  const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const PERS6 = ["ich", "du", "er", "wir", "ihr", "sie_pl"];
  const ZEIT_NAME = { praesens: "das Präsens", perfekt: "das Perfekt", futur1: "das Futur I" };

  // ---------- Russisch ----------
  const RU_PRON = { "я": "ich", "ты": "du", "он": "er", "она": "sie", "оно": "es", "мы": "wir", "вы": "ihr", "они": "sie_pl" };
  const BUDU = { "буду": "ich", "будешь": "du", "будет": "er", "будем": "wir", "будете": "ihr", "будут": "sie_pl" };
  let RU_INDEX = null; // Form → [{inf, zeit, person|null}]
  function ruIndex() {
    if (RU_INDEX) return RU_INDEX;
    RU_INDEX = {};
    const R = window.SL_RU;
    if (!R) return RU_INDEX;
    const add = (form, e) => {
      form = String(form || "").toLowerCase().replace(/ё/g, "е").trim();
      if (!form) return;
      (RU_INDEX[form] = RU_INDEX[form] || []).push(e);
    };
    Object.entries(R.RU).forEach(([inf, d]) => {
      const [infRu, ich, du, sie, verg, fut] = d;
      add(infRu, { inf, zeit: "inf" });
      if (ich) R.sechs(ich, du, sie).forEach((f, i) => add(f, { inf, zeit: "praesens", person: PERS6[i] }));
      if (verg) R.vergangen(verg).forEach((f, i) => add(f, { inf, zeit: "perfekt", person: [null, "sie", "es", "pl"][i] }));
      // auch die unvollendete Vergangenheit aus dem Infinitiv: мыть → мыл, мыла …; работать → работал
      const m = /^([а-яё]+)(ть)(ся)?$/.exec(infRu);
      if (m) R.vergangen(m[1] + "л" + (m[3] ? "ся" : "")).forEach((f, i) => add(f, { inf, zeit: "perfekt", person: [null, "sie", "es", "pl"][i] }));
      if (fut) {
        const t = fut.split(",");
        (t.length === 6 ? t : R.sechs(t[0], t[1], t[2])).forEach((f, i) => add(f, { inf, zeit: "futur1", person: PERS6[i] }));
      }
    });
    return RU_INDEX;
  }
  function parseRu(text) {
    const w = text.toLowerCase().replace(/ё/g, "е").replace(/[.,!?;:«»"]/g, " ").split(/\s+/).filter(Boolean);
    const idx = ruIndex();
    let person = null, neg = false, frage = /\?/.test(text), zeit = null, inf = null, budu = null;
    w.forEach((x) => {
      if (RU_PRON[x] && !person) person = RU_PRON[x];
      else if (x === "не") neg = true;
      else if (x === "ли") frage = true;
      else if (BUDU[x]) budu = BUDU[x];
    });
    for (const x of w) {
      const t = idx[x];
      if (!t) continue;
      const e = t[0];
      inf = e.inf;
      if (e.zeit === "inf") { zeit = budu ? "futur1" : null; if (!person && budu) person = budu; }
      else {
        zeit = e.zeit;
        if (!person) person = e.person === "pl" ? "wir" : e.person || "ich";
      }
      break;
    }
    if (!inf) return { fehler: "глагол не найден / das Verb ist nicht in der Datenbank", woerter: w };
    return { person: person || "ich", inf, zeit: zeit || "praesens", neg, frage };
  }

  // ---------- Deutsch ----------
  const DE_PRON = { ich: "ich", du: "du", er: "er", es: "es", wir: "wir", ihr: "ihr" };
  const WERDEN = ["werde", "wirst", "wird", "werden", "werdet"];
  const AUX = ["habe", "hast", "hat", "haben", "habt", "bin", "bist", "ist", "sind", "seid"];
  function parseDe(text) {
    const roh = text.replace(/[.,!?;:«»"]/g, " ").split(/\s+/).filter(Boolean);
    const w = roh.map((x) => x.toLowerCase());
    const S = window.DE_SATZ_ENGINE;
    const verben = S.alleVerben();
    let person = null, neg = w.includes("nicht"), zeit = "praesens", inf = null, verbForm = "";
    const iSie = w.indexOf("sie");
    w.forEach((x, i) => { if (!person && DE_PRON[x]) person = DE_PRON[x]; });
    if (w.some((x) => WERDEN.includes(x))) zeit = "futur1";
    else if (w.some((x) => AUX.includes(x))) zeit = "perfekt";
    for (const x of w) {
      if (["nicht", "mich", "dich", "sich", "uns", "euch"].includes(x) || DE_PRON[x] || x === "sie" || WERDEN.includes(x) || AUX.includes(x)) continue;
      const v = verben.find((vb) => {
        const fs = [S.verbInf(vb), vb.partizip, vb.partizip2].concat(Object.values(vb.presens || vb.praesens || {}));
        return fs.filter(Boolean).some((f) => String(f).toLowerCase().replace(/^sich\s+/, "") === x);
      });
      if (v) { inf = S.verbInf(v).replace(/^sich\s+/, ""); verbForm = x; break; }
    }
    if (!person && iSie >= 0) {
      const sieKlein = roh[iSie] === "sie" || iSie > 0;
      const endetEn = w.some((x) => /en$/.test(x) && x !== "sie");
      person = roh[iSie] === "Sie" && iSie > 0 ? "Sie_formal" : endetEn ? "sie_pl" : "sie";
      if (!sieKlein) person = "sie";
    }
    if (!inf) return { fehler: "das Verb ist nicht in der Datenbank / глагол не найден", woerter: w };
    // Frage: das erste Wort ist ein Verb (Fährst du? Wirst du …?)
    const erstes = w[0];
    const frage = /\?/.test(text) || (erstes && !DE_PRON[erstes] && erstes !== "sie" && (erstes === verbForm || WERDEN.includes(erstes) || AUX.includes(erstes)));
    return { person: person || "ich", inf, zeit, neg, frage };
  }

  // ---------- die Felder einstellen ----------
  function setze(e) {
    const S = window.DE_SATZ_ENGINE;
    const pron = window.DE_PRONOUNS || [];
    const pi = pron.findIndex((p) => p.id === e.person);
    const vi = S.alleVerben().findIndex((v) => S.verbInf(v).replace(/^sich\s+/, "") === e.inf);
    if (pi < 0 || vi < 0) return false;
    const subj = $("sgSubj"), verb = $("sgVerb"), sa = $("sgSatzart"), zf = $("sgZeitform"), neg = $("sgNeg");
    subj.value = "p:" + pi;
    verb.value = String(vi);
    zf.value = e.zeit;
    sa.value = e.frage ? "frage" : e.neg ? "verneinung" : "aussage";
    if (neg) neg.checked = !!(e.frage && e.neg);
    [subj, verb, zf].forEach((x) => x.dispatchEvent(new Event("change", { bubbles: true })));
    sa.dispatchEvent(new Event("change", { bubbles: true }));
    if ($("sgVerbSuche")) $("sgVerbSuche").value = S.verbInf(S.alleVerben()[vi]);
    return true;
  }

  function verarbeite(alternativen, lang) {
    const st = $("micStatus");
    let letzter = null;
    for (const t of alternativen) {
      const e = lang === "ru" ? parseRu(t) : parseDe(t);
      if (!e.fehler && setze(e)) {
        const p = (window.DE_PRONOUNS || []).find((x) => x.id === e.person);
        st.innerHTML = `✔ «${esc(t)}» → <b>${esc(p ? p.form : e.person)}</b> · <b>${esc(e.inf)}</b> · ${ZEIT_NAME[e.zeit] || e.zeit}` +
          (e.neg ? " · nicht" : "") + (e.frage ? " · die Frage" : "");
        return;
      }
      letzter = { t, e };
    }
    st.innerHTML = `✗ «${esc(letzter ? letzter.t : "")}» – ${esc(letzter ? letzter.e.fehler : "nichts verstanden")}. ` +
      `Noch einmal sagen oder das Verb unten auswählen.`;
  }

  // ---------- Oberfläche ----------
  const css = `
  .mic-zeile { display: flex; flex-wrap: wrap; align-items: center; gap: 8px; margin: 0 0 10px; padding: 8px 10px; border: 2px dashed #d0d7de; border-radius: 10px; }
  .mic-btn { font: inherit; font-weight: bold; padding: 6px 14px; border-radius: 18px; border: 2px solid #1f6feb; background: #1f6feb; color: #fff; cursor: pointer; }
  .mic-btn.an { background: #d1242f; border-color: #d1242f; animation: micPuls 1.2s infinite; }
  @keyframes micPuls { 50% { opacity: .6; } }
  .mic-zeile select { font: inherit; padding: 4px 6px; }
  .mic-status { flex-basis: 100%; font-size: .9rem; color: #57606a; min-height: 1.2em; }
  .mic-status b { color: inherit; }
  .mic-tipp { font-size: .8rem; color: #57606a; }
  `;
  const K_LANG = "satzlabor_mic_lang";

  function start() {
    const subjBox = $("sgSubj") && $("sgSubj").closest(".sg-box");
    if (!subjBox) return;
    const st = document.createElement("style"); st.textContent = css; document.head.appendChild(st);
    let lang = "ru";
    try { lang = localStorage.getItem(K_LANG) || "ru"; } catch (_) { /* egal */ }
    const d = document.createElement("div");
    d.className = "mic-zeile";
    d.innerHTML = `<button type="button" class="mic-btn" id="micBtn">🎤 Sagen</button>
      <select id="micLang" title="Sprache des Mikrofons"><option value="ru">Russisch</option><option value="de">Deutsch</option></select>
      <span class="mic-tipp">z. B. „я поеду“, „мы не работали“ · „ich werde fahren“</span>
      <div class="mic-status" id="micStatus"></div>`;
    subjBox.parentNode.insertBefore(d, subjBox);
    $("micLang").value = lang;
    $("micLang").addEventListener("change", () => { lang = $("micLang").value; try { localStorage.setItem(K_LANG, lang); } catch (_) { /* egal */ } });

    const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SR) {
      $("micBtn").disabled = true;
      $("micStatus").textContent = "Das Mikrofon geht nur in Chrome, Edge oder Safari. / Микрофон работает только в Chrome, Edge или Safari.";
      return;
    }
    let rec = null, hoert = false;
    $("micBtn").addEventListener("click", () => {
      if (hoert && rec) { rec.stop(); return; }
      rec = new SR();
      rec.lang = lang === "ru" ? "ru-RU" : "de-DE";
      rec.interimResults = false;
      rec.maxAlternatives = 3;
      rec.onresult = (ev) => {
        const res = ev.results[0];
        const alt = [];
        for (let i = 0; i < res.length; i++) alt.push(res[i].transcript);
        verarbeite(alt, lang);
      };
      rec.onerror = (ev) => {
        $("micStatus").textContent = ev.error === "not-allowed"
          ? "Das Mikrofon ist nicht erlaubt – bitte im Browser erlauben. / Разрешите микрофон в браузере."
          : ev.error === "no-speech" ? "Nichts gehört – noch einmal. / Ничего не слышно – ещё раз." : "Fehler: " + ev.error;
      };
      rec.onend = () => { hoert = false; $("micBtn").classList.remove("an"); $("micBtn").textContent = "🎤 Sagen"; };
      rec.start();
      hoert = true;
      $("micBtn").classList.add("an");
      $("micBtn").textContent = "⏹ Stopp";
      $("micStatus").textContent = lang === "ru" ? "Слушаю … скажите, например: «я поеду»" : "Ich höre … z. B. „ich werde fahren“";
    });
  }

  // für Tests: window.SL_MIC.verarbeite(["я поеду"], "ru")
  window.SL_MIC = { verarbeite, parseRu, parseDe };
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", () => setTimeout(start, 0));
  else setTimeout(start, 0);
})();
