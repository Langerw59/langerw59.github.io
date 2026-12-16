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
    // 2026-12-16: der Imperativ – „beruhig(e) dich“, „lass mich“, „beruhigt euch“, „beruhigen Sie sich“
    if (w.length && S.imperativForm) {
      const x0 = w[0];
      const ohnePron = !w.some((x) => DE_PRON[x] && x !== "ihr") && !w.slice(0, 1).includes("sie");
      for (const v of verben) {
        if (v.modal) continue;
        const du = String(S.imperativForm(v, "du") || "").toLowerCase();
        const ihr = String(S.imperativForm(v, "ihr") || "").toLowerCase();
        const sie = String(S.imperativForm(v, "sie") || "").toLowerCase();
        let person = null;
        if (roh[1] === "Sie" && x0 === sie) person = "Sie_formal";
        else if (ohnePron && du && (x0 === du || x0 === du + "e") && !w.includes("ich")) person = "du";
        else if (ohnePron && x0 === ihr && (w.includes("euch") || w.length === 1 || !w.includes("ihr"))) person = "ihr";
        if (person) {
          return { person, inf: S.verbInf(v).replace(/^sich\s+/, ""), zeit: "praesens", neg: w.includes("nicht"), frage: false, imperativ: true,
            rest: roh.slice(1).filter((x) => !["dich", "euch", "sich", "Sie", "nicht", String(v.prefix || "")].includes(x)).join(" ") };
        }
      }
    }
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
  // 2026-12-16: der Imperativ erst ab Stufe 2 – auf Stufe 1 trotzdem den Satz zeigen + sagen, warum noch nicht
  function imperativSatz(e) {
    const S = window.DE_SATZ_ENGINE;
    const p = (window.DE_PRONOUNS || []).find((x) => x.id === e.person);
    const v = S.alleVerben().find((x) => S.verbInf(x).replace(/^sich\s+/, "") === e.inf);
    if (!p || !v) return "";
    const r = S.bauen({ satzart: "imperativ", verneinung: !!e.neg, tense: "praesens", subj: { pronomen: p }, verb: v, auxOverride: "" });
    return r.text || "";
  }
  // die übrigen Wörter (меня, мне …) – kleine Hilfe, der Rest ehrlich melden
  const RU_PRON_OBJ = { "меня": ["mich", 4], "мне": ["mir", 5], "нас": ["uns", 4], "нам": ["uns", 5], "его": ["ihn", 4], "ему": ["ihm", 5], "ее": ["sie", 4], "её": ["sie", 4], "ей": ["ihr", 5], "их": ["sie", 4], "им": ["ihnen", 5], "в покое": ["in Ruhe", 4], "воды": ["Wasser", 4], "воду": ["Wasser", 4], "вода": ["Wasser", 4] };
  const DE_OBJ = { mich: 4, mir: 5, uns: 4, ihn: 4, ihm: 5, ihnen: 5 };
  function vollerSatz(e, satz) {
    let rest = String(e.rest || "").trim(), extra = [], unbekannt = [], stufeMax = 2;
    if (rest) {
      const roh = rest.split(/\s+/);
      for (let i = 0; i < roh.length; i++) {
        const x = roh[i], xl = x.toLowerCase(), zwei = (xl + " " + (roh[i + 1] || "").toLowerCase());
        if (RU_PRON_OBJ[zwei]) { extra.push(RU_PRON_OBJ[zwei][0]); stufeMax = Math.max(stufeMax, RU_PRON_OBJ[zwei][1]); i++; }
        else if (RU_PRON_OBJ[xl]) { extra.push(RU_PRON_OBJ[xl][0]); stufeMax = Math.max(stufeMax, RU_PRON_OBJ[xl][1]); }
        else if (/^[a-zäöüß]+$/i.test(x)) { extra.push(x); stufeMax = Math.max(stufeMax, DE_OBJ[xl] || 4); }
        else unbekannt.push(x);
      }
    }
    // „оставь меня“ = Lass mich in Ruhe!
    if (e.inf === "lassen" && extra.length === 1 && ["mich", "uns", "ihn", "sie"].includes(extra[0])) extra.push("in Ruhe");
    const voll = extra.length ? satz.replace(/!$/, "") .replace(/^(\S+(?: Sie)?)(.*)$/, (m, a, b) => a + " " + extra.join(" ") + b) + "!" : satz;
    let warn = "";
    if (extra.length || unbekannt.length) {
      warn = `<div class="mic-warn">ℹ Mit dem Mikrofon baut das Satzlabor nur <b>Wer? + das Verb</b> ein (unten/rechts: ${esc(satz)}).` +
        (extra.length ? ` „${esc(extra.join(" "))}“ kommt in <b>Stufe ${stufeMax}</b>${stufeMax === 4 ? " (der Akkusativ – винительный падеж)" : stufeMax === 5 ? " (der Dativ – дательный падеж)" : ""}.` : "") +
        (unbekannt.length ? ` «${esc(unbekannt.join(" "))}» kann ich noch nicht übersetzen – пока не умею перевести; ganz eintippen in „Satz eingeben“.` : "") + `</div>`;
    }
    return { voll: unbekannt.length ? satz : voll, warn, stufeMax };
  }
  function sprichSpaeter(t) { if (t && window.LG_TTS) setTimeout(() => { try { LG_TTS.speak(t); } catch (_) { /* egal */ } }, 60); }

  function setze(e) {
    const S = window.DE_SATZ_ENGINE;
    if (e.imperativ) {
      const stufe = Number(document.body.dataset.stufe || 1);
      if (stufe >= 2) {
        // die Felder einstellen (unten) und hier den ganzen Satz zeigen
        const ok = setzeFelder(e);
        if (!ok) return false;
        const vs = vollerSatz(e, imperativSatz(e));
        sprichSpaeter(vs.voll);
        return { html: `<div class="mic-satz">➜ ${esc(vs.voll)}</div>` + vs.warn };
      }
      {
        const vs = vollerSatz(e, imperativSatz(e));
        const satz = vs.voll;
        sprichSpaeter(satz);
        return { html: `<div class="mic-satz">➜ ${esc(satz || "–")}</div>
          <div class="mic-warn">❗ Das ist <b>der Imperativ</b> (повелительное наклонение – просьба, приказ). Er kommt in <b>Stufe 2</b> – hier, in Stufe 1, gibt es ihn noch nicht.<br>
          <small><b>Warum?</b> In Stufe 1 lernt man den kleinsten Satz: <b>Wer? + das Verb</b> – die Behauptung, die Frage, die Verneinung (die Tabelle nach Petrow). Beim Imperativ fällt „Wer?“ (du, ihr) weg und es gibt keine Zeitform – das ist schon der nächste Schritt.<br>
          Почему нет? На Stufe 1 – самое маленькое предложение «кто? + глагол»: утверждение, вопрос, отрицание. В повелительном «кто?» (du, ihr) пропадает и времени нет – это уже следующий шаг.</small><br>
          <button type="button" class="btn" onclick="var k=document.querySelectorAll('.st-knopf')[1];if(k)k.click();">🪜 zur Stufe 2 · перейти на Stufe 2</button>
          <a href="/pages/language_lab/grammatik/index.html#de-imperativ" target="quantura_regel">📐 die Regel ↗</a></div>` };
      }
    }
    return setzeFelder(e);
  }

  function setzeFelder(e) {
    const S = window.DE_SATZ_ENGINE;
    const pron = window.DE_PRONOUNS || [];
    const pi = pron.findIndex((p) => p.id === e.person);
    const vi = S.alleVerben().findIndex((v) => S.verbInf(v).replace(/^sich\s+/, "") === e.inf);
    if (pi < 0 || vi < 0) return false;
    const subj = $("sgSubj"), verb = $("sgVerb"), sa = $("sgSatzart"), zf = $("sgZeitform"), neg = $("sgNeg");
    subj.value = "p:" + pi;
    verb.value = String(vi);
    zf.value = e.zeit;
    sa.value = e.imperativ ? (e.neg ? "imperativ-nicht" : "imperativ") : e.frage ? "frage" : e.neg ? "verneinung" : "aussage";
    if (e.imperativ) zf.value = "praesens";
    if (neg) neg.checked = !!(e.frage && e.neg && !e.imperativ);
    [subj, verb, zf].forEach((x) => x.dispatchEvent(new Event("change", { bubbles: true })));
    sa.dispatchEvent(new Event("change", { bubbles: true }));
    if ($("sgVerbSuche")) $("sgVerbSuche").value = S.verbInf(S.alleVerben()[vi]);
    return true;
  }

  function beschreibe(e) {
    const p = (window.DE_PRONOUNS || []).find((x) => x.id === e.person);
    return `<b>${esc(p ? p.form : e.person)}</b> · <b>${esc(e.inf)}</b> · ${ZEIT_NAME[e.zeit] || e.zeit}` + (e.neg ? " · nicht" : "") + (e.frage ? " · die Frage" : "") + (e.imperativ ? " · <b>der Imperativ</b> (повелительное)" : "");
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
