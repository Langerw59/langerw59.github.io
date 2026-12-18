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
  const parseRu0 = (t) => window.SL.parseRu(t, (inf) => !inf.startsWith("en:"));

  // 2026-12-18: das Modalverb («хочу / могу / надо / хотел бы» + глагол) – Stufe 3.
  //   Das Satzlabor baut noch nur EIN Verb → wir zeigen den fertigen Satz in der Meldung (das Fenster).
  const MODAL = {
    wollen:  { ru: "хотеть", f: ["will", "willst", "will", "wollen", "wollt", "wollen"] },
    koennen: { inf: "können", ru: "мочь, уметь", f: ["kann", "kannst", "kann", "können", "könnt", "können"] },
    muessen: { inf: "müssen", ru: "надо, быть должным", f: ["muss", "musst", "muss", "müssen", "müsst", "müssen"] },
    moechten:{ inf: "möchten", ru: "хотел бы (вежливо)", f: ["möchte", "möchtest", "möchte", "möchten", "möchtet", "möchten"] },
  };
  const RU_MODAL = [ // [Wort, Modalverb, Person (Index 0–5) oder null]
    ["хочу", "wollen", 0], ["хочешь", "wollen", 1], ["хочет", "wollen", 2], ["хотим", "wollen", 3], ["хотите", "wollen", 4], ["хотят", "wollen", 5],
    ["могу", "koennen", 0], ["можешь", "koennen", 1], ["может", "koennen", 2], ["можем", "koennen", 3], ["можете", "koennen", 4], ["могут", "koennen", 5],
    ["умею", "koennen", 0], ["умеешь", "koennen", 1], ["умеет", "koennen", 2],
    ["должен", "muessen", null], ["должна", "muessen", null], ["должны", "muessen", null], ["надо", "muessen", null], ["нужно", "muessen", null],
    ["хотел", "moechten", null], ["хотела", "moechten", null], ["хотели", "moechten", null], ["хотелось", "moechten", null],
  ];
  const P_IDX = { ich: 0, du: 1, er: 2, sie: 2, es: 2, wir: 3, ihr: 4, sie_pl: 5, Sie_formal: 5 };
  const P_WORT = { ich: "ich", du: "du", er: "er", sie: "sie", es: "es", wir: "wir", ihr: "ihr", sie_pl: "sie", Sie_formal: "Sie" };
  const P_AUS_IDX = ["ich", "du", "er", "wir", "ihr", "sie_pl"];
  // 2026-12-18: das Nomen als Subjekt (Die Frau hört. · Мама слушает.) statt immer „er“
  const RU_NOMEN = {
    "мама": "Mutter", "мать": "Mutter", "папа": "Vater", "отец": "Vater", "сын": "Sohn", "дочь": "Tochter", "дочка": "Tochter",
    "жена": "Frau", "женщина": "Frau", "муж": "Mann", "мужчина": "Mann", "брат": "Bruder", "сестра": "Schwester",
    "бабушка": "Oma", "дедушка": "Opa", "внук": "Enkel", "внучка": "Enkelin", "ребенок": "Kind", "ребёнок": "Kind",
    "собака": "Hund", "пес": "Hund", "пёс": "Hund", "кошка": "Katze", "кот": "Kater", "друг": "Freund", "подруга": "Freundin",
    "учитель": "Lehrer", "учительница": "Lehrerin", "врач": "Arzt", "сосед": "Nachbar", "соседка": "Nachbarin",
    "мальчик": "Junge", "девочка": "Mädchen", "птица": "Vogel", "солнце": "Sonne", "ребята": "Kinder", "дети": "Kinder",
  };
  function nomenIndex(lemma) {
    const sel = $("sgSubj"); if (!sel || !lemma) return null;
    const o = [...sel.options].find((x) => x.value.startsWith("n:") && x.textContent.split(" (")[0].trim().toLowerCase() === lemma.toLowerCase());
    if (!o) return null;
    const pl = /\(Pl\.?\)|\(die\) *$/.test(o.textContent) && /Pl/.test(o.textContent);
    return { wert: o.value, lemma: o.textContent.split(" (")[0].trim(), plural: pl };
  }
  function mitNomen(e, woerter, ru) {
    if (!e || e.fehler || e.imperativ || e.einladung) return e;
    const hatPron = ru
      ? woerter.some((x) => ["я", "ты", "он", "она", "оно", "мы", "вы", "они", "мне", "тебе", "нам"].includes(x))
      : woerter.some((x) => ["ich", "du", "er", "es", "wir", "ihr", "sie"].includes(x));
    if (hatPron) return e;
    for (const x of woerter) {
      const lemma = ru ? RU_NOMEN[x] : (x === "man" ? "Mann" : x); // „Man schläft“ – das Mikrofon hört oft „man“ statt „Mann“
      const n = nomenIndex(lemma);
      if (n) { e.nomen = n; e.person = n.plural ? "sie_pl" : "er"; break; }
    }
    return e;
  }

  function parseRu(t) {
    const e = mitNomen(parseRu0(t), t.toLowerCase().replace(/ё/g, "е").replace(/[.,!?;:«»"]/g, " ").split(/\s+/).filter(Boolean).map((x) => x.replace(/е/g, "е")), true);
    if (!e || e.fehler) return e;
    const w = t.toLowerCase().replace(/[.,!?;:«»"]/g, " ").split(/\s+/).filter(Boolean);
    const hit = RU_MODAL.find(([x]) => w.includes(x));
    if (!hit) return e;
    const [ruWort, key, idx] = hit;
    const m = MODAL[key];
    // die Person: aus dem Pronomen, sonst aus der Form (хочешь → du); «мне надо» → ich
    let person = e.person;
    if (w.includes("мне")) person = "ich"; else if (w.includes("тебе")) person = "du"; else if (w.includes("нам")) person = "wir";
    const hatPron = /(^|\s)(я|ты|он|она|оно|мы|вы|они|мне|тебе|нам)(\s|$)/.test(" " + w.join(" ") + " ");
    if (!hatPron && idx != null) person = P_AUS_IDX[idx];
    const form = m.f[P_IDX[person] != null ? P_IDX[person] : 0];
    const pron = P_WORT[person] || "ich";
    const MOD_INF = ["wollen", "können", "müssen", "möchten", "mögen", "dürfen", "sollen"];
    let inf = String(e.inf || "");
    if (MOD_INF.includes(inf) && e.zweites) inf = e.zweites.inf;
    if (MOD_INF.includes(inf)) return e;
    inf = inf.replace(/^sich\s+/, "");
    const gross = (x) => x.charAt(0).toUpperCase() + x.slice(1);
    const satz = e.frage
      ? `${gross(form)} ${pron}${e.neg ? " nicht" : ""} ${inf}?`
      : `${gross(pron)} ${form}${e.neg ? " nicht" : ""} ${inf}.`;
    e.modal = { ru: ruWort, inf: m.inf || key, bedeutung: m.ru, satz };
    e.inf = inf; e.person = person;
    e.zweites = null; e.einladung = false;
    return e;
  }

  // ---------- Deutsch ----------
  const DE_PRON = { ich: "ich", du: "du", er: "er", es: "es", wir: "wir", ihr: "ihr" };
  const WERDEN = ["werde", "wirst", "wird", "werden", "werdet"];
  const AUX = ["habe", "hast", "hat", "haben", "habt", "bin", "bist", "ist", "sind", "seid"];
  function parseDe(text) {
    const e = parseDe0(text);
    return mitNomen(e, text.replace(/[.,!?;:«»"]/g, " ").split(/\s+/).filter(Boolean).map((x) => x.toLowerCase()).filter((x) => !["der", "die", "das", "ein", "eine", "mein", "meine"].includes(x)), false);
  }
  function parseDe0(text) {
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
    if ((pi < 0 && !e.nomen) || vi < 0) return false;
    const subj = $("sgSubj"), verb = $("sgVerb"), sa = $("sgSatzart"), zf = $("sgZeitform"), neg = $("sgNeg");
    subj.value = e.nomen ? e.nomen.wert : "p:" + pi;
    // 2026-12-18: das Nomen mit dem bestimmten Artikel (die Frau, der Hund)
    if (e.nomen) { subj.dispatchEvent(new Event("change", { bubbles: true })); const a = $("sgSubjArt"); if (a && [...a.options].some((o) => o.value === "def")) a.value = "def"; }
    verb.value = String(vi);
    zf.value = e.zeit;
    sa.value = e.einladung ? "imperativ-wir" : e.imperativ ? (e.neg ? "imperativ-nicht" : "imperativ") : e.frage ? "frage" : e.neg ? "verneinung" : "aussage";
    if (e.imperativ || e.einladung || e.modal) zf.value = "praesens";
    // 2026-12-18: das Modalverb (Stufe 3)
    if ($("sgModal")) { $("sgModal").value = e.modal ? e.modal.inf : ""; $("sgModal").dispatchEvent(new Event("change", { bubbles: true })); }
    if (neg) neg.checked = !!(e.frage && e.neg && !e.imperativ);
    [subj, verb, zf].forEach((x) => x.dispatchEvent(new Event("change", { bubbles: true })));
    sa.dispatchEvent(new Event("change", { bubbles: true }));
    if ($("sgVerbSuche")) $("sgVerbSuche").value = S.verbInf(S.alleVerben()[vi]);
    return true;
  }

  function beschreibe(e) {
    const p = (window.DE_PRONOUNS || []).find((x) => x.id === e.person);
    return `<b>${esc(e.nomen ? e.nomen.lemma : p ? p.form : e.person)}</b> · <b>${esc(e.inf)}</b> · ${ZEIT_NAME[e.zeit] || e.zeit}` + (e.neg ? " · nicht" : "") + (e.frage ? " · die Frage" : "") + (e.imperativ ? " · <b>der Imperativ</b> (повелительное)" : "");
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
      // 2026-12-18: «давай есть» → Stufe 2 (Lass uns …!), das zweite Verb (хочу есть) → Stufe 3 (das Modalverb)
      stufeFuer: (e) => e.einladung && !e.modal
        ? { nr: 2, titel: "der Imperativ · Lass uns …! (die Aufforderung)", regel: "de-lass-uns" }
        : { nr: 3, titel: "das Modalverb + das zweite Verb (die Satzklammer)", regel: "de-modalverb" },
      aktuelleStufe: () => (window.SL_STUFE ? window.SL_STUFE.aktuell() : 0),
      // 2026-12-18: diese Sätze kann das Satzlabor jetzt bauen (in der passenden Stufe)
      kannBauen: (e) => !!e.modal || (e.einladung && !e.zweites),
      baue: (e) => setzeFelder(e),
      zuStufe: (n) => { if (window.SL_STUFE) window.SL_STUFE.setze(n); },
    }) || {}, { parseRu, parseDe });
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", () => setTimeout(start, 0));
  else setTimeout(start, 0);
})();
