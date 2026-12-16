/* =====================================================================
   Satzlabor English – wie das deutsche (2026-12-16)
   - unter dem Satz: 🔊 EN / 🔊 RU, 🇷🇺 по-русски, die Kurzinfo-Karten
     (Person · Verb · Tense · Satzart) und „So nicht“ (typische Fehler)
   - die Suche in langen Listen (../shared/sl_suche.js)
   - 🎤 Sagen auf Russisch oder Englisch (../shared/sl_mikrofon.js)
   Gemeinsame Teile: ../shared/sl_sprache.js (window.SL)
   ===================================================================== */
(function () {
  "use strict";
  const $ = (id) => document.getElementById(id);
  const g = (n) => window[n];

  // ---------- die Suche: muss vor sl_suche.js feststehen ----------
  const SUCHE = ["enSubj", "enVerb", "enObj", "enIo", "enOrt", "enZeit", "enFreq", "enArt"];
  window.SL_SUCHE = {
    listen: [
      { id: "enSubj", ph: "🔎 Subject … (z. B. I, my son)" },
      { id: "enVerb", ph: "🔎 Verb … (z. B. go, wash)" },
      { id: "enObj", ph: "🔎 Whom? / What? …" },
      { id: "enIo", ph: "🔎 To whom? …" },
      { id: "enOrt", ph: "🔎 Where? … (z. B. home)" },
      { id: "enZeit", ph: "🔎 When? … (z. B. yesterday)" },
      { id: "enFreq", ph: "🔎 How often? …" },
      { id: "enArt", ph: "🔎 How? …" },
    ],
    reset: "enClearBtn",
    reihe: SUCHE,
  };

  // ---------- Russisch für englische Verben ----------
  // meist über das deutsche Wort (v.de) aus dem gemeinsamen Wörterbuch; sonst eigene Einträge
  const EN_RU = {
    walk: ["гулять", "гуляю", "гуляешь", "гуляют", "гулял", "погуляю,погуляешь,погуляют"],
    do: ["делать", "делаю", "делаешь", "делают", "сделал", "сделаю,сделаешь,сделают"],
    have: ["иметь", "имею", "имеешь", "имеют", "имел", ""],
    watch: ["смотреть", "смотрю", "смотришь", "смотрят", "смотрел", "посмотрю,посмотришь,посмотрят"],
    like: ["любить", "люблю", "любишь", "любят", "любил", ""],
    want: ["хотеть", "хочу,хочешь,хочет,хотим,хотите,хотят", "", "", "хотел", ""],
    finish: ["заканчивать", "заканчиваю", "заканчиваешь", "заканчивают", "закончил", "закончу,закончишь,закончат"],
    get: ["получать", "получаю", "получаешь", "получают", "получил", "получу,получишь,получат"],
    teach: ["учить", "учу", "учишь", "учат", "учил", ""],
    stop: ["останавливаться", "останавливаюсь", "останавливаешься", "останавливаются", "остановился", "остановлюсь,остановишься,остановятся"],
    plan: ["планировать", "планирую", "планируешь", "планируют", "планировал", ""],
    leave: ["уходить", "ухожу", "уходишь", "уходят", "ушёл|ушла", "уйду,уйдёшь,уйдут"],
    tell: ["рассказывать", "рассказываю", "рассказываешь", "рассказывают", "рассказал", "расскажу,расскажешь,расскажут"],
    study: ["учиться", "учусь", "учишься", "учатся", "учился", ""],
    drive: ["ехать", "еду", "едешь", "едут", "поехал", "поеду,поедешь,поедут"],
  };
  const deKey = (v) => String(v.de || "").split(",")[0].replace(/\(.*?\)/g, "").replace(/^sich\s+/, "").trim();
  function ruKey(v) {
    if (!v) return null;
    if (EN_RU[v.base]) return "en:" + v.base;
    const k = deKey(v);
    return window.SL && window.SL.RU[k] ? k : null;
  }
  function verbVonRuKey(inf) {
    const V = g("EN_SL_VERBS") || [];
    if (inf.startsWith("en:")) return V.findIndex((v) => v.base === inf.slice(3));
    return V.findIndex((v) => !EN_RU[v.base] && deKey(v) === inf);
  }

  // Person (Englisch) ↔ Person (gemeinsam, wie im Deutschen)
  const EN_ZU_P = { I: "ich", you: "du", he: "er", she: "sie", it: "es", we: "wir", you_pl: "ihr", they: "sie_pl" };
  const P_ZU_EN = Object.fromEntries(Object.entries(EN_ZU_P).map(([a, b]) => [b, a]));
  P_ZU_EN.Sie_formal = "you";
  const ZEIT_RU = { pres_simple: "jetzt", pres_prog: "jetzt", past_simple: "vorher", past_prog: "vorher", pres_perf: "vorher", fut_simple: "spaeter", going_to: "spaeter" };

  function russisch(cfg) {
    if (!cfg || !cfg.verb || !cfg.subj || !cfg.subj.pron || !cfg.subj.pron.id) return null;
    if (cfg.io || cfg.obj || cfg.art || cfg.ort || cfg.zeit || cfg.freq || cfg.satzart === "wfrage") return null;
    const k = ruKey(cfg.verb), z = ZEIT_RU[cfg.tense];
    if (!k || !z) return null;
    return window.SL.ruSatz({ person: EN_ZU_P[cfg.subj.pron.id], inf: k, zeit: z, neg: cfg.neg, frage: cfg.satzart === "frage" });
  }

  // ---------- die Kurzinfo ----------
  const PERS_LBL = {
    I: ["1st person singular", "1. Person Singular · я"], you: ["2nd person", "2. Person · ты"],
    he: ["3rd person singular", "3. Person Singular · он – im Present Simple + -s!"], she: ["3rd person singular", "3. Person Singular · она – im Present Simple + -s!"],
    it: ["3rd person singular", "3. Person Singular · оно – im Present Simple + -s!"], we: ["1st person plural", "1. Person Plural · мы"],
    you_pl: ["2nd person plural", "2. Person Plural · вы"], they: ["3rd person plural", "3. Person Plural · они"],
  };
  function chips(r, cfg) {
    const E = g("EN_ENGINE"), c = [];
    const subj = (r.segmente || []).find((x) => x.rolle === "subj");
    const sText = subj ? subj.text : "";
    if (cfg.subj && cfg.subj.pron && PERS_LBL[cfg.subj.pron.id]) { const [en, ru] = PERS_LBL[cfg.subj.pron.id]; c.push(["konj", "👤", sText, en, ru]); }
    else if (cfg.subj && cfg.subj.noun) c.push(["konj", "👤", sText, cfg.subj.plural ? "3rd person plural" : "3rd person singular", cfg.subj.plural ? "как «they»" : "как «he / she / it» – im Present Simple + -s!"]);
    if (cfg.verb) {
      const f = E.formen(cfg.verb);
      c.push(f.unregelmaessig
        ? ["typ", "🔤", cfg.verb.base, `irregular verb: ${f.base} – ${f.past} – ${f.pp}`, "неправильный – формы выучить ≈ das starke Verb", "stark"]
        : ["typ", "🔤", cfg.verb.base, `regular verb: ${f.base} – ${f.past} – ${f.pp}`, "правильный: V2 = V3 = -ed ≈ das schwache Verb", "schwach"]);
    }
    const T = E.TENSES[cfg.tense];
    if (T) c.push(["zeit", "⏱", "", T.en, `${T.ru} ≈ ${T.de}`]);
    const sa = cfg.satzart === "frage" ? ["Yes/No question", "вопрос «да / нет» ≈ die Frage", "?"] : cfg.satzart === "wfrage" ? ["Wh-question", "вопрос с вопросительным словом ≈ die W-Frage", "?"]
      : ["Statement", "утверждение ≈ die Behauptung", "+"];
    c.push(["wort", cfg.neg ? "–" : sa[2], "", sa[0] + (cfg.neg ? " + not (negative)" : ""), sa[1] + (cfg.neg ? " · отрицание" : "")]);
    return c;
  }

  // ---------- typische Fehler ----------
  const esc = (s) => window.SL.esc(s);
  function fehler(cfg) {
    const E = g("EN_ENGINE");
    const v = cfg.verb;
    if (!v || !cfg.subj) return "";
    const f = E.formen(v);
    const pron = cfg.subj.pron ? cfg.subj.pron.form : "he";
    const dritte = !cfg.subj.pron ? !cfg.subj.plural : ["he", "she", "it"].includes(cfg.subj.pron.id);
    const x = (arr) => arr.filter(Boolean).map((t) => `<s>${esc(t)}</s> ✗`).join(" · ");
    const z = [];
    const t = cfg.tense, frage = cfg.satzart === "frage", neg = cfg.neg;
    if (t === "pres_simple" && dritte && !frage && !neg) z.push(`${x([`${pron} ${f.base}`])}<br>Правильно: <b>${esc(pron)} ${esc(f.s)}</b> – у he / she / it в Present Simple глагол получает <b>-s</b> (в немецком так не бывает – там окончание у каждого лица своё).`);
    if (t === "pres_simple" && (frage || neg)) z.push(`${x([dritte ? `does ${pron} ${f.s}` : "", dritte ? `${pron} don't ${f.base}` : `${pron} not ${f.base}`])}<br>Правильно: <b>${frage ? `${dritte ? "Does" : "Do"} ${esc(pron)} ${esc(f.base)}?` : `${esc(pron)} ${dritte ? "doesn't" : "don't"} ${esc(f.base)}`}</b> – вопрос и отрицание строятся с помощником <b>do / does</b>, а сам глагол остаётся в V1 (без -s). В немецком помощника нет: Gehst du? · Ich gehe nicht.`);
    if (t === "past_simple" && !frage && !neg && f.unregelmaessig) z.push(`${x([`${pron} ${f.base}ed`, `${pron} did ${f.base}`])}<br>Правильно: <b>${esc(pron)} ${esc(f.past)}</b> – неправильный глагол, V2 надо выучить: ${esc(f.base)} – <b>${esc(f.past)}</b> – ${esc(f.pp)}.`);
    if (t === "past_simple" && (frage || neg)) z.push(`${x([frage ? `did ${pron} ${f.past}` : `${pron} didn't ${f.past}`])}<br>Правильно: <b>${frage ? `Did ${esc(pron)} ${esc(f.base)}?` : `${esc(pron)} didn't ${esc(f.base)}`}</b> – прошедшее уже «сидит» в <b>did</b>, поэтому глагол снова V1.`);
    if (t === "fut_simple") z.push(`${x([`${pron} will to ${f.base}`, `${pron} will ${f.s}`])}<br>Правильно: <b>${esc(pron)} will ${esc(f.base)}</b> – после will всегда V1 без to и без -s (как в немецком: ich werde + der Infinitiv).`);
    if (t === "pres_perf" && f.unregelmaessig && f.past !== f.pp) z.push(`${x([`${pron} ${dritte ? "has" : "have"} ${f.past}`])}<br>Правильно: <b>${esc(pron)} ${dritte ? "has" : "have"} ${esc(f.pp)}</b> – после have / has нужна V3 (past participle ≈ das Partizip II), не V2.`);
    return z.length ? `<div class="ru-fehler">🚫 ${z.join("<br><br>")}</div>` : "";
  }

  function zeige(ev) {
    const d = ev.detail || {};
    if (d.lang !== "en" || !window.SL) return;
    const { r, cfg } = d;
    const ok = r && r.text && !r.fehler && cfg;
    const ru = ok ? russisch(cfg) : null;
    window.SL.kurzBox({
      outId: "enSentenceOutput", wrapId: "ekWrap", lang: "en",
      text: ok ? r.text : "",
      ru, ruHinweis: ru ? window.SL.weiblichHinweis({ person: EN_ZU_P[cfg.subj.pron.id], zeit: ZEIT_RU[cfg.tense] }) : "",
      chips: ok ? chips(r, cfg) : [],
      fehlerHtml: ok ? fehler(cfg) : "",
      fehlerTitel: "Not like this · так нельзя – типичные ошибки",
      zurueck: "⬆ back to the summary · назад к сводке",
    });
  }
  document.addEventListener("sl:satz", zeige);

  // ---------- 🎤 Englisch verstehen ----------
  const EN_PRON = { i: "I", you: "you", he: "he", she: "she", it: "it", we: "we", they: "they" };
  const AUX = ["do", "does", "did", "will", "am", "is", "are", "was", "were", "have", "has", "had", "going", "to", "not", "don't", "doesn't", "didn't", "won't", "'ll", "be", "been"];
  function parseEn(text) {
    const E = g("EN_ENGINE"), V = g("EN_SL_VERBS") || [];
    let t = " " + text.toLowerCase().replace(/[.,!?;:"]/g, " ").replace(/’/g, "'") + " ";
    t = t.replace(/(\w)'m /g, "$1 am ").replace(/(\w)'re /g, "$1 are ").replace(/(\w)'ve /g, "$1 have ").replace(/(\w)'ll /g, "$1 will ")
      .replace(/won't/g, "will not").replace(/can't/g, "can not").replace(/n't /g, " not ");
    const w = t.split(/\s+/).filter(Boolean);
    let pron = null;
    for (const x of w) if (EN_PRON[x]) { pron = EN_PRON[x]; break; }
    const neg = w.includes("not");
    const frage = /\?/.test(text) || ["do", "does", "did", "will", "am", "is", "are", "was", "were", "have", "has"].includes(w[0]);
    const finde = (mitAux) => {
      for (const x of w) {
        if (EN_PRON[x] || (!mitAux && AUX.includes(x))) continue;
        const i = V.findIndex((v) => { const f = E.formen(v); return [f.base, f.s, f.past, f.pp, f.ing].includes(x); });
        if (i >= 0) return { i, x };
      }
      return null;
    };
    const tr = finde(false) || finde(true);
    if (!tr) return { fehler: "the verb is not in the database / глагол не найден" };
    const f = E.formen(V[tr.i]);
    let tense = "pres_simple";
    if (w.includes("will")) tense = "fut_simple";
    else if (/ going to /.test(t) && tr.x !== "going") tense = "going_to";
    else if (tr.x === f.ing && w.some((x) => ["am", "is", "are"].includes(x))) tense = "pres_prog";
    else if (tr.x === f.ing && w.some((x) => ["was", "were"].includes(x))) tense = "past_prog";
    else if (w.some((x) => ["have", "has"].includes(x)) && tr.x === f.pp && f.base !== "have") tense = "pres_perf";
    else if (w.includes("did") || (tr.x === f.past && tr.x !== f.base)) tense = "past_simple";
    return { pron: pron || "I", verb: tr.i, tense, neg, frage };
  }
  function parseRu(text) {
    const e = window.SL.parseRu(text, (inf) => verbVonRuKey(inf) >= 0);
    if (e.fehler) return e;
    return { pron: P_ZU_EN[e.person] || "I", verb: verbVonRuKey(e.inf), tense: { praesens: "pres_simple", perfekt: "past_simple", futur1: "fut_simple" }[e.zeit] || "pres_simple", neg: e.neg, frage: e.frage };
  }
  function setze(e) {
    const E = g("EN_ENGINE");
    const pi = E.PRONOMEN.findIndex((p) => p.id === e.pron);
    if (pi < 0 || e.verb < 0) return false;
    $("enSubj").value = "s:" + pi;
    $("enVerb").value = String(e.verb);
    $("enTense").value = e.tense;
    $("enSatzart").value = e.frage ? "frage" : "aussage";
    $("enNeg").checked = !!e.neg;
    ["enVerb", "enTense", "enSatzart"].forEach((id) => $(id).dispatchEvent(new Event("change", { bubbles: true })));
    $("enSubj").dispatchEvent(new Event("change", { bubbles: true }));
    return true;
  }
  function beschreibe(e) {
    const E = g("EN_ENGINE"), V = g("EN_SL_VERBS");
    const p = E.PRONOMEN.find((x) => x.id === e.pron);
    return `<b>${esc(p ? p.form : e.pron)}</b> · <b>${esc(V[e.verb].base)}</b> · ${esc(E.TENSES[e.tense].en)}` + (e.neg ? " · not" : "") + (e.frage ? " · question" : "");
  }

  function start() {
    // Russische Einträge für englische Verben ins gemeinsame Wörterbuch
    if (window.SL) { Object.entries(EN_RU).forEach(([k, d]) => { window.SL.RU["en:" + k] = d; }); window.SL.neuIndex(); }
    const box = $("enSubj") && $("enSubj").closest(".sg-box");
    if (box && window.SL_MIKROFON) {
      window.SL_MIC = Object.assign(window.SL_MIKROFON({
        anker: $("slWegWahl") || box,
        sprachen: [
          { code: "ru", name: "Russian · русский", sr: "ru-RU", hoere: "Слушаю … скажите, например: «я поеду»" },
          { code: "en", name: "English", sr: "en-GB", hoere: "I'm listening … e.g. “I will go”" },
        ],
        parse: { ru: parseRu, en: parseEn },
        setze, beschreibe,
        tipp: "e.g. „я поеду“, „он не работал“ · „she goes“, „did you go“",
        speicher: "satzlabor_en_mic_lang",
        knopf: "Say", stopp: "Stop",
        hilfe: "① choose the language you speak · выберите язык, на котором говорите ② press 🎤, speak short and clearly · нажмите и скажите коротко ③ the sentence appears here and on the right · результат – здесь и справа",
        ergebnis: () => ($("enSentenceOutput") ? $("enSentenceOutput").textContent : ""),
      }) || {}, { parseRu, parseEn });
    }
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", () => setTimeout(start, 0));
  else setTimeout(start, 0);
})();
