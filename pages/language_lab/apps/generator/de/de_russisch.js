/* =====================================================================
   Satzlabor DE – unter dem Satz: 🇷🇺 по-русски + Kurzinfo + „So nicht“ (2026-12-16)
   Die gemeinsamen Teile (Wörterbuch, Vorlesen, die Box) stehen in
   ../shared/sl_sprache.js – hier nur das, was zum Deutschen gehört.
   ===================================================================== */
(function () {
  "use strict";
  const esc = (s) => window.SL.esc(s);
  const ZEIT_RU = { praesens: "jetzt", perfekt: "vorher", praeteritum: "vorher", plusquamperfekt: "vorher", futur1: "spaeter" };

  function infVon(v) {
    const S = window.DE_SATZ_ENGINE;
    let inf = S && S.verbInf ? S.verbInf(v) : (v.inf || "");
    return String(inf).replace(/^sich\s+/, "");
  }

  function russisch(cfg) {
    if (!cfg || !cfg.verb || !cfg.subj || !cfg.subj.pronomen) return null;
    if (cfg.dat || cfg.akk || cfg.pkv || cfg.pobj || cfg.gen || cfg.ort || cfg.zeit || cfg.wie) return null;
    // 2026-12-18: Lass uns …! → Давай …! · das Modalverb → я хочу / мне надо … + инфинитив
    const ruInf = (window.SL.RU[infVon(cfg.verb)] || [])[0];
    if (cfg.satzart === "imperativ" && cfg.impWir) return ruInf ? "Давай " + ruInf + "!" : null;
    if (cfg.modal && cfg.satzart !== "imperativ") {
      if (!ruInf) return null;
      const P = { ich: 0, du: 1, er: 2, sie: 2, es: 2, wir: 3, ihr: 4, sie_pl: 5, Sie_formal: 4 };
      const NOM = ["я", "ты", "он", "мы", "вы", "они"], DAT = ["мне", "тебе", "ему", "нам", "вам", "им"];
      const pid = cfg.subj.pronomen.id, i = P[pid];
      if (i == null) return null;
      const nom = pid === "sie" ? "она" : pid === "es" ? "оно" : pid === "Sie_formal" ? "Вы" : NOM[i];
      const dat = pid === "sie" ? "ей" : pid === "Sie_formal" ? "Вам" : DAT[i];
      const F = {
        "wollen": [nom, ["хочу", "хочешь", "хочет", "хотим", "хотите", "хотят"][i]],
        "können": [nom, ["могу", "можешь", "может", "можем", "можете", "могут"][i]],
        "möchten": [nom, i >= 3 ? "хотели бы" : pid === "sie" ? "хотела бы" : "хотел бы"],
        "müssen": [dat, "надо"], "dürfen": [dat, "можно"], "sollen": [dat, "следует"],
      }[cfg.modal];
      if (!F) return null;
      let t = F[0] + " " + (cfg.verneinung ? "не " : "") + F[1] + " " + ruInf;
      t = t.charAt(0).toUpperCase() + t.slice(1);
      return t + (cfg.satzart === "frage" ? "?" : ".");
    }
    if (cfg.satzart === "imperativ") return window.SL.ruImperativ ? window.SL.ruImperativ(infVon(cfg.verb), cfg.subj.pronomen.id, cfg.verneinung) : null; // 2026-12-16
    if (!ZEIT_RU[cfg.tense]) return null;
    return window.SL.ruSatz({ person: cfg.subj.pronomen.id, inf: infVon(cfg.verb), zeit: ZEIT_RU[cfg.tense], neg: cfg.verneinung, frage: cfg.satzart === "frage" });
  }

  // ---------- typische Fehler ----------
  const KEY = { ich: "ich", du: "du", er: "er", sie: "er", es: "er", wir: "wir", ihr: "ihr", sie_pl: "sie", Sie_formal: "sie" };

  function fehler(cfg) {
    const v = cfg.verb;
    if (!v || !cfg.subj || v.reflexiv) return ""; // sich-Verben: mich/dich … – später
    const inf = infVon(v);
    const pres = v.presens || {};
    const st = inf.replace(/e?n$/, "");
    const pron = cfg.subj.pronomen ? cfg.subj.pronomen.form : "er";
    const key = cfg.subj.pronomen ? KEY[cfg.subj.pronomen.id] || "er" : "er";
    const falsch = (arr) => [...new Set(arr)].filter(Boolean).map((x) => `<s>${esc(x)}</s> ✗`).join(" · ");
    const zeilen = [];
    if (cfg.tense === "futur1") {
      const w = { ich: "werde", du: "wirst", er: "wird", wir: "werden", ihr: "werdet", sie: "werden" }[key];
      zeilen.push(`${falsch([`${pron} ${w} ${pres.ich || st + "e"}`, `${pron} ${w} ${st}`, `${pron} ${w} ${pres.ihr || st + "t"}`].filter((x) => !x.endsWith(" " + inf)))}<br>` +
        `Правильно: <b>${esc(pron)} ${w} ${esc(inf)}</b>. Меняется только <b>werden</b> (по лицам: ich werde, du wirst …). Второй глагол после werden всегда стоит в <b>der Infinitiv</b> (неопределённая форма, как в словаре: <b>${esc(inf)}</b>) и в конце предложения. <small>werden ≠ sein: werden – «становиться» и помощник для будущего, sein – «быть».</small>`);
    } else if (cfg.tense === "perfekt") {
      const aux = v.perfektAux || "haben";
      const anders = aux === "sein" ? "haben" : "sein";
      const pz = v.partizip || "";
      const AUX = { haben: { ich: "habe", du: "hast", er: "hat", wir: "haben", ihr: "habt", sie: "haben" }, sein: { ich: "bin", du: "bist", er: "ist", wir: "sind", ihr: "seid", sie: "sind" } };
      const regel = "ge" + st + (/[td]$/.test(st) ? "et" : "t");
      zeilen.push(`${falsch([`${pron} ${AUX[anders][key]} ${pz}`, regel !== pz ? `${pron} ${AUX[aux][key]} ${regel}` : "", `${pron} ${AUX[aux][key]} ${inf}`])}<br>` +
        `Правильно: <b>${esc(pron)} ${AUX[aux][key]} ${esc(pz)}</b>. Помощник – <b>${aux}</b>` +
        (aux === "sein" ? " (движение или изменение состояния)" : " (так у большинства глаголов)") +
        `; второй глагол – <b>das Partizip II</b> (причастие: <b>${esc(pz)}</b>)` +
        (regel !== pz ? `, не «${esc(regel)}» – этот глагол неправильный, форму надо выучить.` : `.`));
    } else if (cfg.tense === "praesens") {
      const rows = [["ich", "ich"], ["du", "du"], ["er", "er/sie/es"], ["wir", "wir"], ["ihr", "ihr"], ["sie", "sie/Sie"]];
      const andere = rows.filter(([k]) => k !== key && pres[k] && pres[k] !== pres[key]).slice(0, 3)
        .map(([k, n]) => `<s>${esc(pron)} ${esc(pres[k])}</s> ✗ <small>(это для ${n})</small>`);
      if (andere.length) zeilen.push(andere.join(" · ") + `<br>Правильно: <b>${esc(pron)} ${esc(pres[key] || "")}</b> – окончание выбирается по лицу (die Konjugation – спряжение).`);
    }
    return zeilen.length ? `<div class="ru-fehler">🚫 ${zeilen.join("")}</div>` : "";
  }

  // ---------- die Kurzinfo: Person · Verb · Zeit · Satzart (jedes Wort = Link zum Schritt) ----------
  const PERS_LBL = {
    ich: ["1. Person Singular", "я"], du: ["2. Person Singular", "ты"], er: ["3. Person Singular", "он"],
    sie: ["3. Person Singular", "она"], es: ["3. Person Singular", "оно"], wir: ["1. Person Plural", "мы"],
    ihr: ["2. Person Plural", "вы (вы все)"], sie_pl: ["3. Person Plural", "они"], Sie_formal: ["3. Person Plural · die Höflichkeitsform", "Вы (вежливо)"],
  };
  const ZEIT_LBL = {
    praesens: ["das Präsens", "настоящее"], perfekt: ["das Perfekt", "прошедшее (разговорное)"], futur1: ["das Futur I", "будущее"],
    praeteritum: ["das Präteritum", "простое прошедшее"], plusquamperfekt: ["das Plusquamperfekt", "давнопрошедшее"], futur2: ["das Futur II", "будущее совершённое"],
  };
  function verbTyp(v) {
    const S = window.DE_SATZ_ENGINE;
    const inf = infVon(v), st = inf.replace(/e?n$/, "");
    const pz = v.partizip2 || v.partizip || "";
    let pr = "";
    try { pr = (S && S.formen && S.formen(v.praeteritum, "er")) || ""; } catch (_) { /* egal */ }
    if (/en$/.test(pz)) return ["das starke Verb", "сильный = unregelmäßig, неправильный", "stark"];
    if (/t$/.test(pz) && pr && !pr.includes(st)) return ["das gemischte Verb", "смешанный – форму выучить", "gemischt"];
    return ["das schwache Verb", "слабый = regelmäßig, правильный", "schwach"];
  }
  function kurzChips(r, cfg) {
    const chips = [];
    const subj = (r.segmente || []).find((x) => x.rolle === "subj");
    const sText = subj ? subj.text : "";
    if (cfg.subj && cfg.subj.pronomen && PERS_LBL[cfg.subj.pronomen.id]) {
      const [de, ru] = PERS_LBL[cfg.subj.pronomen.id];
      chips.push(["konj", "👤", sText, de, ru]);
    } else if (cfg.subj && cfg.subj.nomen) {
      const pl = cfg.subj.nomen.gender === "pl";
      chips.push(["konj", "👤", sText, pl ? "3. Person Plural" : "3. Person Singular", pl ? "как «они»" : "как «он / она / оно»"]);
    }
    if (cfg.verb) {
      const [de, ru, k] = verbTyp(cfg.verb);
      chips.push(["typ", "🔤", (cfg.verb.reflexiv ? "sich " : "") + infVon(cfg.verb), de, ru, k]);
      // 2026-12-16: sofort sichtbar: reflexiv / trennbar
      if (cfg.verb.reflexiv) chips.push(["typ", "🔁", "", "das reflexive Verb", "возвратный (-ся): mich, dich, sich, uns, euch, sich"]);
      if (cfg.verb.trennbar && cfg.verb.prefix) chips.push(["typ", "✂️", "", "das trennbare Verb", `отделяемая приставка «${cfg.verb.prefix}-» уходит в конец`]);
    }
    if (ZEIT_LBL[cfg.tense]) chips.push(["zeit", "⏱", "", ZEIT_LBL[cfg.tense][0], ZEIT_LBL[cfg.tense][1]]);
    const sa = cfg.satzart === "imperativ" ? ["der Imperativ", "повелительное наклонение", "!"] : cfg.satzart === "frage" ? ["die Frage (Ja/Nein)", "вопрос «да / нет»", "?"] : cfg.satzart === "wfrage" ? ["die W-Frage", "вопрос с W-словом", "?"]
      : cfg.verneinung ? ["die Verneinung", "отрицание", "–"] : ["die Behauptung", "утверждение", "+"];
    chips.push(["wort", sa[2], "", (cfg.verneinung && cfg.satzart !== "aussage" ? sa[0] + " + nicht" : sa[0]), sa[1]]);
    return chips;
  }


  function zeige(ev) {
    const { r, cfg } = ev.detail || {};
    const ok = r && r.text && !r.fehler && cfg;
    const ru = ok ? russisch(cfg) : null;
    window.SL.kurzBox({
      outId: "deSentenceOutput", wrapId: "ekWrap", lang: "de",
      text: ok ? r.text : "",
      ru, ruHinweis: ru ? window.SL.weiblichHinweis({ person: cfg.subj.pronomen.id, zeit: ZEIT_RU[cfg.tense] }) : "",
      chips: ok ? kurzChips(r, cfg) : [],
      fehlerHtml: ok ? fehler(cfg) : "",
    });
  }
  document.addEventListener("sl:satz", zeige);
})();
