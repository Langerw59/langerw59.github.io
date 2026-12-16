/* =====================================================================
   Satzlabor DE – 🎤 Sagen (2026-12-16)
   DE: Einen kurzen Satz sprechen – auf Russisch („я поеду“) oder Deutsch
       („ich werde fahren“, auch mit Fehlern: „ich fahren“). Das Programm
       erkennt Wer? + das Verb + die Zeitform + nicht / Frage und stellt
       die Felder ein – der Satz und die Erklärung erscheinen sofort.
       Ersetzt die frühere Seite „der Satzkonstrukteur RU → DE“.
       Die Oberfläche (Knopf, Sprache, Erkennung) steht in ../shared/sl_mikrofon.js.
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

  // ---------- Russisch: steht in ../shared/sl_sprache.js (SL.parseRu) ----------
  const parseRu = (t) => window.SL.parseRu(t, (inf) => !inf.startsWith("en:"));

  // ---------- Deutsch ----------
  const DE_PRON = { ich: "ich", du: "du", er: "er", es: "es", wir: "wir", ihr: "ihr" };
  const WERDEN = ["werde", "wirst", "wird", "werden", "werdet"];
  const AUX = ["habe", "hast", "hat", "haben", "habt", "bin", "bist", "ist", "sind", "seid"];
  function parseDe(text) {
    const roh = text.replace(/[.,!?;:«»"]/g, " ").split(/\s+/).filter(Boolean);
    const w = roh.map((x) => x.toLowerCase());
    const S = window.DE_SATZ_ENGINE;
    const verben = S.alleVerben();
    let person = null, neg = w.includes("nicht"), zeit = "praesens", inf = null, verbForm = "", verbObj = null;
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
      if (v) { inf = S.verbInf(v).replace(/^sich\s+/, ""); verbForm = x; verbObj = v; break; }
    }
    // 2026-12-16: ohne Hilfsverb gesagt („sie gefahren“) → trotzdem das Perfekt
    if (verbObj && zeit === "praesens" && [verbObj.partizip, verbObj.partizip2].includes(verbForm) && verbForm !== S.verbInf(verbObj)) zeit = "perfekt";
    // 2026-12-16: ohne Pronomen („schläft“) → die Person aus der Verbform
    if (!person && iSie < 0 && verbObj && zeit === "praesens") {
      const pr = verbObj.presens || {};
      const k = ["ich", "du", "er", "ihr", "wir"].find((p) => String(pr[p] || "").toLowerCase() === verbForm);
      if (k) person = k;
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
    // eine Frage nur, wenn nach dem Verb noch ein Pronomen kommt (ein einzelnes „schläft“ ist keine Frage)
    const pronDanach = w.slice(1).some((x) => DE_PRON[x] || x === "sie");
    const frage = /\?/.test(text) || (pronDanach && erstes && !DE_PRON[erstes] && erstes !== "sie" && (erstes === verbForm || WERDEN.includes(erstes) || AUX.includes(erstes)));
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

  function beschreibe(e) {
    const p = (window.DE_PRONOUNS || []).find((x) => x.id === e.person);
    return `<b>${esc(p ? p.form : e.person)}</b> · <b>${esc(e.inf)}</b> · ${ZEIT_NAME[e.zeit] || e.zeit}` + (e.neg ? " · nicht" : "") + (e.frage ? " · die Frage" : "");
  }

  function start() {
    const subjBox = $("sgSubj") && $("sgSubj").closest(".sg-box");
    if (!subjBox || !window.SL_MIKROFON) return;
    window.SL_MIC = Object.assign(window.SL_MIKROFON({
      anker: $("slWegWahl") || subjBox, // 2026-12-16: zwischen „① Sagen“ und „② oder auswählen“
      sprachen: [
        { code: "ru", name: "Russisch", sr: "ru-RU", hoere: "Слушаю … скажите, например: «я поеду»" },
        { code: "de", name: "Deutsch", sr: "de-DE", hoere: "Ich höre … z. B. „ich werde fahren“" },
      ],
      parse: { ru: parseRu, de: parseDe },
      setze, beschreibe,
      tipp: "z. B. „я поеду“, „мы не работали“ · „ich werde fahren“",
      speicher: "satzlabor_mic_lang",
      ergebnis: () => ($("deSentenceOutput") ? $("deSentenceOutput").textContent : ""),
    }) || {}, { parseRu, parseDe });
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", () => setTimeout(start, 0));
  else setTimeout(start, 0);
})();
