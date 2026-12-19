// =============================================================
// de_stufen.js – die Stufen im Satzlabor (2026-12-16)
// DE: Schritt für Schritt: oben wählt man die Stufe (1–9).
//     Stufe 1 = die Tabelle nach Petrow (das Verb: 3 Zeiten × 3 Formen).
//     Ab Stufe 2 erscheint „Satz bauen“, aber nur mit den Feldern
//     (Satzgliedern), die man auf dieser Stufe schon kennt.
//     Alles andere wird versteckt (ausgeblendet).
// RU: Уровни в Satzlabor: на каждом уровне видны только те поля,
//     которые уже пройдены. Уровень 1 – таблица Петрова.
//     Уровень запоминается (у вошедшего пользователя – на всех устройствах).
// =============================================================
(() => {
  "use strict";

  const $ = (id) => document.getElementById(id);
  const K_STUFE = "satzlabor_stufe";
  const K_GESCHAFFT = "satzlabor_stufen_geschafft"; // JSON-Liste der geschafften Stufen
  const K_VERB = "satzlabor_petrow_verb";

  // ------------------------------------------------------------
  // Die Stufen – was ist neu?
  // ------------------------------------------------------------
  const STUFEN = [
    { nr: 1, kurz: "das Verb", titel: "Wer? + das Verb – der kleinste Satz",
      ru: "кто? + глагол: 3 времени × вопрос / утверждение / отрицание",
      neu: "1) Wer? wählen (ich, du …) · 2) das Verb wählen · 3) die Satzart und die Zeitform – rechts steht sofort der Satz, по-русски, und warum so. die Konjugation (спряжение = изменение глагола · die Beugung) · das Präsens, das Perfekt, das Futur I",
      bsp: "Ich gehe. · Gehst du? · Ich bin nicht gegangen.",
      warum: "Nur 3 Zeitformen: das Präsens (ich fahre), das Perfekt (ich bin gefahren), das Futur I (ich werde fahren) – damit spricht man fast alles im Alltag. Ausnahme ab Stufe 2: sein → ich war (Damals waren wir in Kasachstan). Das Präteritum, das Plusquamperfekt und das Futur II – erst in der Stufe 9.",
      warum_ru: "Только 3 времени – их хватает почти для всей разговорной речи. О прошлом рассказывают в Perfekt; исключение – sein: «ich war» (со Stufe 2). Книжные и редкие времена – на Stufe 9." },
    { nr: 2, kurz: "sein + wie?", titel: "sein + das Adjektiv · hier / dort",
      ru: "«быть» + какой? (прилагательное без окончания) · где? (наречие места)",
      neu: "das Adjektiv ohne Endung (prädikativ – именная часть сказуемого) · das Adverb des Ortes (наречие места: hier, dort) – das Feld „Wo?“ kommt dazu · der Imperativ (повелительное наклонение: Komm! Sei ruhig!) · Lass uns …! (давай …!)",
      bsp: "Ich bin müde. · Er ist nicht hier. · Ich bin Rentner. · Sei ruhig! · Beruhig dich! · Lass uns essen!" },
    { nr: 3, kurz: "Wohin? Wo?", titel: "Wohin? / Wo? – die Präposition des Ortes · das Modalverb",
      ru: "куда? / где? – предлоги места · хочу / могу + второй глагол",
      neu: "die Präposition (предлог): nach, zu, in, auf, bei · die Ortsangabe (обстоятельство места) · das Modalverb + das zweite Verb (модальный глагол: Ich will nach Hause gehen – die Satzklammer)",
      bsp: "Ich gehe nach Hause. · Ich bin zu Hause. · Ich will nach Hause gehen." },
    { nr: 4, kurz: "Wen? Was?", titel: "Wen? / Was? – das Akkusativobjekt",
      ru: "кого? что? – прямое дополнение, винительный падеж",
      neu: "der Akkusativ (винительный падеж) · der Artikel im Akkusativ: den, einen · kein statt nicht ein",
      bsp: "Ich sehe den Hund. · Ich kaufe kein Auto." },
    { nr: 5, kurz: "Wem?", titel: "Wem? – das Dativobjekt",
      ru: "кому? – косвенное дополнение, дательный падеж",
      neu: "der Dativ (дательный падеж) · der Artikel im Dativ: dem, der, den … + n",
      bsp: "Ich gebe dem Kind das Buch." },
    { nr: 6, kurz: "großer Hund", titel: "das Adjektiv vor dem Nomen",
      ru: "прилагательное перед существительным – с окончанием",
      neu: "die Adjektivdeklination (склонение прилагательных = изменение окончаний по падежам): der große Hund → den großen Hund → dem großen Hund",
      bsp: "Ich sehe den großen Hund." },
    { nr: 7, kurz: "Wann? Wie?", titel: "Wann? Wie oft? Wie? – TeKaMoLo",
      ru: "когда? как часто? как? – порядок обстоятельств",
      neu: "das Adverb der Zeit und der Art (наречия времени и образа действия) · die Reihenfolge TeKaMoLo: temporal – kausal – modal – lokal",
      bsp: "Ich fahre heute gern nach Hause." },
    { nr: 8, kurz: "warten auf", titel: "das Verb mit fester Präposition",
      ru: "глагол с постоянным предлогом – предложное дополнение",
      neu: "das Präpositionalobjekt (предложное дополнение): warten auf + Akkusativ, helfen bei + Dativ · der Test „Verb + Präposition“",
      bsp: "Ich warte auf den Bus." },
    { nr: 9, kurz: "alles", titel: "alles: das Präteritum, der Genitiv …",
      ru: "всё: простое прошедшее, родительный падеж, все времена",
      neu: "das Präteritum (простое прошедшее, в основном в книгах), das Plusquamperfekt, das Futur II · der Genitiv (Wessen? чей?) · der Nebensatz kommt später ins Satzlabor",
      bsp: "Ich ging nach Hause. · das Auto meines Sohnes" },
  ];

  // ab welcher Stufe ist ein Feld sichtbar?
  const AB = {
    "@sgOrt": 2, sgPkvBox: 2, sgModalZeile: 3,
    sgAkkBox: 4, sgDatBox: 5, sgPobjBox: 8, sgGenBox: 9,
    "@sgZeit": 7, "@sgWie": 7,
    sgSubjAdj: 6, sgDatAdj: 6, sgAkkAdj: 6, sgPobjAdj: 6, sgGenAdj: 9,
  };
  // Werte, die beim Verstecken geleert werden
  const LEEREN = {
    sgModalZeile: ["sgModal"], "@sgOrt": ["sgOrt"], sgPkvBox: ["sgPkvNomen", "sgPkvAdj"],
    sgAkkBox: ["sgAkkNomen"], sgDatBox: ["sgDatNomen"], sgPobjBox: ["sgPobjNomen"], sgGenBox: ["sgGenNomen"],
    "@sgZeit": ["sgZeit"], "@sgWie": ["sgWie"],
    sgSubjAdj: ["sgSubjAdj"], sgDatAdj: ["sgDatAdj"], sgAkkAdj: ["sgAkkAdj"], sgPobjAdj: ["sgPobjAdj"], sgGenAdj: ["sgGenAdj"],
  };
  const ZEITEN_AB_9 = ["praeteritum", "plusquamperfekt", "futur2"];

  // ------------------------------------------------------------
  // Speicher
  // ------------------------------------------------------------
  const lies = (k, d) => { try { const v = localStorage.getItem(k); return v == null ? d : v; } catch (_) { return d; } };
  const schreib = (k, v) => { try { localStorage.setItem(k, v); } catch (_) { /* egal */ } };
  function geschafft() { try { return JSON.parse(lies(K_GESCHAFFT, "[]")) || []; } catch (_) { return []; } }
  function setzeGeschafft(nr) { const g = geschafft(); if (!g.includes(nr)) { g.push(nr); schreib(K_GESCHAFFT, JSON.stringify(g)); } }

  let stufe = 1;

  // ------------------------------------------------------------
  // Stil
  // ------------------------------------------------------------
  const css = `
  .st-leiste { margin: 8px 0 10px; }
  .st-titel { font-weight: bold; margin-bottom: 6px; }
  .st-titel small { font-weight: normal; color: #57606a; }
  .st-knoepfe { display: flex; flex-wrap: wrap; gap: 6px; }
  .st-knopf { box-sizing: border-box; display: flex; flex-direction: column; align-items: center; min-width: 74px; padding: 5px 6px; border: 2px solid #d0d7de; border-radius: 10px; background: #f6f8fa; cursor: pointer; font: inherit; color: inherit; line-height: 1.15; }
  .st-knopf b { font-size: 1.15rem; }
  .st-knopf small { font-size: .72rem; color: #57606a; }
  .st-knopf.st-ok { border-color: #1a7f37; }
  .st-knopf.st-ok b::after { content: " ✓"; color: #1a7f37; font-size: .9rem; }
  .st-knopf.st-aktiv { border-color: #1f6feb; background: #ddf4ff; color: #0550ae; }
  /* 2026-12-18: ⓘ auf jedem Knopf – was gibt es in dieser Stufe? */
  .st-knopf { position: relative; padding-right: 14px; }
  .st-knopf > .sl-tip { position: absolute; top: 2px; right: 3px; margin: 0; font-size: .8rem; }
  .st-knopf .sl-tip-box { font-size: .85rem; min-width: 260px; }
  .st-knopf .sl-tip-box b.st-tt { display: block; font-size: .95rem; margin-bottom: 3px; }
  .st-info { margin-top: 8px; padding: 8px 10px; border-left: 5px solid #1f6feb; border-radius: 8px; background: color-mix(in srgb, #1f6feb 7%, transparent); font-size: .92rem; line-height: 1.45; }
  .st-info .st-ru { color: #57606a; font-size: .85rem; }
  .st-mehr summary { cursor: pointer; color: #0969da; font-size: .85rem; margin-top: 2px; }
  .stufe-zu { display: none !important; }
  .st-intro { margin: 4px 0 10px; padding: 8px 12px; border-left: 5px solid #d4a72c; border-radius: 8px; background: color-mix(in srgb, #d4a72c 9%, transparent); font-size: .95rem; line-height: 1.45; }
  .st-intro-ru { color: #57606a; font-size: .88rem; margin-top: 2px; }
  .pw-auf { margin: 12px 0; border: 2px solid #1a7f37; border-radius: 10px; padding: 8px 12px; }
  .pw-auf > summary { cursor: pointer; font-weight: bold; font-size: 1.05rem; }
  .pw-auf > summary small { font-weight: normal; color: #57606a; }
  /* die Tabelle nach Petrow */
  .pw-wahl { display: flex; flex-wrap: wrap; gap: 10px 18px; align-items: center; margin: 6px 0 10px; }
  .pw-wahl select { font: inherit; font-size: 1.05rem; padding: 4px 8px; }
  .pw-personen { display: flex; flex-wrap: wrap; gap: 4px; }
  .pw-personen button { font: inherit; padding: 4px 10px; border: 2px solid #d0d7de; border-radius: 14px; background: #f6f8fa; color: inherit; cursor: pointer; }
  .pw-personen button.an { border-color: #1f6feb; background: #ddf4ff; color: #0550ae; font-weight: bold; }
  .pw-tab { width: 100%; border-collapse: separate; border-spacing: 5px; table-layout: fixed; }
  .pw-tab th { font-size: .9rem; padding: 4px; text-align: center; }
  .pw-tab th small, .pw-tab td small { display: block; font-weight: normal; color: #57606a; font-size: .75rem; }
  .pw-tab th.pw-zeile { text-align: left; width: 21%; }
  .pw-zelle { border: 2px solid #d0d7de; border-radius: 10px; padding: 10px 8px; text-align: center; font-size: 1.15rem; cursor: pointer; background: #fff; }
  .pw-zelle:hover { border-color: #1f6feb; background: #ddf4ff; }
  .pw-zelle .pw-verb, .pw-warum .pw-verb { color: #d1242f; font-weight: bold; }
  .pw-zelle .pw-nicht, .pw-warum .pw-nicht { color: #8250df; font-weight: bold; }
  .pw-frage { background: color-mix(in srgb, #1f6feb 5%, #fff); }
  .pw-minus { background: color-mix(in srgb, #8250df 5%, #fff); }
  .pw-knoepfe { display: flex; flex-wrap: wrap; gap: 6px; margin: 10px 0; }
  .pw-erkl { margin: 10px 0; border: 1px solid #d0d7de; border-radius: 8px; padding: 6px 12px; }
  .pw-erkl summary { cursor: pointer; font-weight: bold; }
  .pw-erkl li { margin: 6px 0; line-height: 1.45; }
  .pw-test { margin-top: 12px; padding: 10px 12px; border: 2px solid #1a7f37; border-radius: 10px; }
  .pw-aufgabe { font-size: 1.1rem; margin: 6px 0; }
  .pw-aufgabe b { color: #0550ae; }
  .pw-test input[type=text] { width: 100%; box-sizing: border-box; font: inherit; font-size: 1.2rem; padding: 8px; border: 2px solid #afb8c1; border-radius: 8px; }
  .pw-test input.richtig { border-color: #1a7f37; }
  .pw-test input.falsch { border-color: #cf222e; }
  .pw-rueck { min-height: 1.6em; margin: 6px 0; font-size: 1rem; }
  .pw-rueck .ok { color: #1a7f37; font-weight: bold; }
  .pw-rueck .nein { color: #cf222e; font-weight: bold; }
  .pw-stand { color: #57606a; font-size: .88rem; }
  /* 2026-12-16: der Steckbrief des Verbs + „Warum so?“ für einen Satz */
  .pw-steck { margin: 0 0 10px; padding: 8px 12px; border-left: 5px solid #d1242f; border-radius: 8px; background: color-mix(in srgb, #d1242f 6%, transparent); line-height: 1.5; }
  .pw-steck .pw-name { font-size: 1.15rem; font-weight: bold; color: #d1242f; }
  .pw-steck .pw-hinweis { margin-top: 4px; }
  .pw-steck small, .pw-warum small { color: #57606a; }
  .pw-art { display: inline-block; padding: 0 8px; border-radius: 10px; font-weight: bold; font-size: .9rem; }
  .pw-art.schwach { background: #dafbe1; color: #1a7f37; }
  .pw-art.stark { background: #ffebe9; color: #cf222e; }
  .pw-art.gemischt { background: #fff8c5; color: #9a6700; }
  .pw-warum { margin: 10px 0; padding: 10px 14px; border: 2px solid #1f6feb; border-radius: 10px; background: color-mix(in srgb, #1f6feb 4%, transparent); min-height: 3em; line-height: 1.5; }
  .pw-warum .pw-leer { color: #57606a; }
  .pw-warum .pw-gross { font-size: 1.3rem; margin-bottom: 6px; }
  .pw-warum ol { margin: 4px 0 0; padding-left: 1.4em; }
  .pw-warum li { margin: 5px 0; }
  .pw-mini { display: inline-flex; flex-wrap: wrap; gap: 3px 10px; margin-top: 3px; padding: 3px 8px; border-radius: 6px; background: color-mix(in srgb, #8c959f 10%, transparent); font-size: .92rem; }
  .pw-mini .an { background: #fff8c5; color: #000; font-weight: bold; border-radius: 4px; padding: 0 4px; outline: 2px solid #d4a72c; }
  .pw-zelle.pw-fest { border-color: #1f6feb; box-shadow: 0 0 0 2px #1f6feb inset; }
  .pw-pos { display: inline-block; min-width: 1.4em; text-align: center; border-radius: 50%; background: #1f6feb; color: #fff; font-size: .8rem; font-weight: bold; margin-right: 3px; }
  html[data-theme="dark"] .pw-zelle, html[data-theme="dark"] .pw-frage, html[data-theme="dark"] .pw-minus { background: transparent; }
  html[data-theme="dark"] .st-knopf, html[data-theme="dark"] .pw-personen button { background: transparent; }
  `;

  // ------------------------------------------------------------
  // Verben für die Tabelle – gut ohne Objekt (wie bei Petrow)
  // ------------------------------------------------------------
  const PW_VERBEN = [
    ["gehen", "идти"], ["kommen", "приходить"], ["fahren", "ехать"], ["laufen", "бежать, идти пешком"],
    ["fliegen", "лететь"], ["bleiben", "оставаться"], ["arbeiten", "работать"], ["lernen", "учить(ся)"],
    ["spielen", "играть"], ["essen", "есть (кушать)"], ["trinken", "пить"], ["schlafen", "спать"],
    ["wohnen", "жить (проживать)"], ["warten", "ждать"], ["sprechen", "говорить"], ["hören", "слышать, слушать"],
    ["sehen", "видеть"], ["fragen", "спрашивать"], ["kaufen", "покупать"], ["helfen", "помогать"],
    ["denken", "думать"], ["glauben", "верить, думать"], ["wissen", "знать"], ["kochen", "готовить"],
    ["lesen", "читать"], ["schreiben", "писать"], ["singen", "петь"], ["schwimmen", "плавать"],
  ];
  const PERSONEN = [
    ["ich", "я"], ["du", "ты"], ["er", "он"], ["sie", "она"], ["es", "оно"],
    ["wir", "мы"], ["ihr", "вы (вы все)"], ["sie_pl", "они"], ["Sie_formal", "Вы (вежливо)"],
  ];
  const ZEILEN = [ // wie bei Petrow: oben die Zukunft
    { t: "futur1", de: "die Zukunft", zf: "das Futur I", ru: "будущее" },
    { t: "praesens", de: "die Gegenwart", zf: "das Präsens", ru: "настоящее" },
    { t: "perfekt", de: "die Vergangenheit", zf: "das Perfekt", ru: "прошедшее" },
  ];
  const SPALTEN = [
    { k: "frage", zeichen: "?", de: "die Frage", ru: "вопрос", cls: "pw-frage" },
    { k: "aussage", zeichen: "+", de: "die Behauptung", ru: "утверждение", cls: "" },
    { k: "verneinung", zeichen: "–", de: "die Verneinung", ru: "отрицание", cls: "pw-minus" },
  ];

  let E = null;          // DE_SATZ_ENGINE
  let pwVerben = [];     // [{v, inf, ru}]
  let pwVerb = 0;
  let pwPerson = "ich";

  function pronomen(id) { return (window.DE_PRONOUNS || []).find((p) => p.id === id); }

  function satz(verbObj, personId, spalte, zeit) {
    const r = E.bauen({
      satzart: spalte === "frage" ? "frage" : "aussage",
      verneinung: spalte === "verneinung",
      tense: zeit, subj: { pronomen: pronomen(personId) }, verb: verbObj, auxOverride: "",
    });
    return r && r.text ? r : null;
  }

  const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  function satzHtml(r) {
    return r.segmente.map((s, i) => {
      let t = esc(i === 0 ? s.text.charAt(0).toUpperCase() + s.text.slice(1) : s.text);
      if (s.rolle === "pred") t = `<span class="pw-verb">${t}</span>`;
      else if (s.rolle === "neg") t = `<span class="pw-nicht">${t}</span>`;
      return t;
    }).join(" ") + (r.text.endsWith("?") ? "?" : ".");
  }

  function sprich(t) {
    if (typeof LG_TTS !== "undefined" && LG_TTS.speak) LG_TTS.speak(t);
  }

  // ------------------------------------------------------------
  // Stufe 1: die Tabelle nach Petrow
  // ------------------------------------------------------------
  function baueTabelle() {
    const box = $("pwTabelle");
    if (!box || !pwVerben.length) return;
    const v = pwVerben[pwVerb].v;
    let html = `<table class="pw-tab"><thead><tr><th></th>`;
    SPALTEN.forEach((s) => (html += `<th class="${s.cls}">${s.zeichen} ${s.de}<small>${s.ru}</small></th>`));
    html += `</tr></thead><tbody>`;
    ZEILEN.forEach((z) => {
      html += `<tr><th class="pw-zeile">${z.de}<small>${z.zf} · ${z.ru}</small></th>`;
      SPALTEN.forEach((s) => {
        const r = satz(v, pwPerson, s.k, z.t);
        html += r
          ? `<td class="pw-zelle ${s.cls}" data-text="${esc(r.text)}" data-z="${z.t}" data-s="${s.k}" title="zeigen: warum so? · klicken: anhören">${satzHtml(r)}</td>`
          : `<td class="pw-zelle">–</td>`;
      });
      html += `</tr>`;
    });
    html += `</tbody></table>`;
    box.innerHTML = html;
    box.querySelectorAll(".pw-zelle[data-text]").forEach((td) => {
      td.addEventListener("mouseenter", () => zeigeWarum(td.dataset.z, td.dataset.s));
      td.addEventListener("mouseleave", () => zeigeWarum(pwFest ? pwFest.z : null, pwFest ? pwFest.s : null));
      td.addEventListener("click", () => {
        sprich(td.dataset.text);
        pwFest = { z: td.dataset.z, s: td.dataset.s };
        box.querySelectorAll(".pw-zelle").forEach((x) => x.classList.toggle("pw-fest", x === td));
        zeigeWarum(pwFest.z, pwFest.s);
      });
      if (pwFest && td.dataset.z === pwFest.z && td.dataset.s === pwFest.s) td.classList.add("pw-fest");
    });
    zeigeSteckbrief();
    zeigeWarum(pwFest ? pwFest.z : null, pwFest ? pwFest.s : null);
  }

  // ------------------------------------------------------------
  // 2026-12-16: der Steckbrief des Verbs (паспорт глагола) und
  //             „Warum so?“ – die Erklärung für EINEN Satz
  // ------------------------------------------------------------
  let pwFest = null; // der angeklickte Satz {z, s}

  const P_KEY = { ich: "ich", du: "du", er: "er", sie: "er", es: "er", wir: "wir", ihr: "ihr", sie_pl: "sie", Sie_formal: "sie" };
  const P_NAME = {
    ich: "ich – я (1. Person Singular)", du: "du – ты (2. Person Singular)", er: "er – он (3. Person Singular)",
    sie: "sie – она (3. Person Singular)", es: "es – оно (3. Person Singular)", wir: "wir – мы (1. Person Plural)",
    ihr: "ihr – вы, когда на «ты» с каждым (2. Person Plural)", sie_pl: "sie – они (3. Person Plural)",
    Sie_formal: "Sie – Вы, вежливо (Höflichkeitsform – формы как у «sie – они»)",
  };
  const REIHE = [["ich", "ich"], ["du", "du"], ["er", "er/sie/es"], ["wir", "wir"], ["ihr", "ihr"], ["sie", "sie/Sie"]];
  const WERDEN = { ich: "werde", du: "wirst", er: "wird", wir: "werden", ihr: "werdet", sie: "werden" };
  const HABEN = { ich: "habe", du: "hast", er: "hat", wir: "haben", ihr: "habt", sie: "haben" };
  const SEIN = { ich: "bin", du: "bist", er: "ist", wir: "sind", ihr: "seid", sie: "sind" };
  const BEWEGUNG = ["gehen", "kommen", "fahren", "laufen", "fliegen", "schwimmen", "reisen", "fallen", "steigen", "springen"];

  function mini(formen, key, vorne) {
    return `<span class="pw-mini">${REIHE.map(([k, p]) =>
      `<span class="${k === key ? "an" : ""}">${p} ${esc(vorne ? vorne(formen[k]) : formen[k])}</span>`).join("")}</span>`;
  }
  const stammVon = (inf) => inf.replace(/(e?n)$/, "");
  function verbArt(v) {
    const inf = E.verbInf(v), st = stammVon(inf), pz = v.partizip || "";
    const regel = "ge" + st + (/[td]$/.test(st) ? "et" : "t");
    if (/en$/.test(pz)) return "stark";
    if (pz === regel) return "schwach";
    return "gemischt";
  }
  function praesForm(v, key) { return (v.presens && v.presens[key]) || ""; }

  function zeigeSteckbrief() {
    const box = $("pwSteckbrief");
    if (!box || !pwVerben.length) return;
    const { v, inf, ru } = pwVerben[pwVerb];
    const art = verbArt(v), st = stammVon(inf), pz = v.partizip || "?", aux = v.perfektAux || "haben";
    const ARTTEXT = {
      schwach: `<span class="pw-art schwach">schwach</span> <small>слабый = regelmäßig, правильный: das Partizip II = ge- + Stamm + -t</small>`,
      stark: `<span class="pw-art stark">stark</span> <small>сильный = unregelmäßig, неправильный: das Partizip II auf -en, oft mit anderem Vokal – выучить наизусть</small>`,
      gemischt: `<span class="pw-art gemischt">gemischt</span> <small>смешанный: Endung -t wie schwach, aber der Vokal ändert sich – выучить наизусть</small>`,
    };
    const hinweise = [];
    const du = praesForm(v, "du"), er = praesForm(v, "er");
    if (inf === "wissen") hinweise.push(`⚠ <b>wissen</b> ist ein Sonderfall: ich <b>weiß</b>, du <b>weißt</b>, er <b>weiß</b> – bei ich und er <b>keine Endung</b> (как у модальных глаголов).`);
    else if (/[td]$/.test(st)) hinweise.push(`⚠ Der Stamm endet auf <b>-${st.slice(-1)}</b> → vor der Endung kommt ein <b>e</b> (иначе не выговорить): du ${esc(st)}<b>e</b>st, er ${esc(st)}<b>e</b>t, ihr ${esc(st)}<b>e</b>t.`);
    else if (du && du !== st + "st" && du !== st + "t") hinweise.push(`⚠ Der Vokal ändert sich bei <b>du</b> und <b>er/sie/es</b> (меняется гласная): du <b>${esc(du)}</b>, er <b>${esc(er)}</b> – aber ich ${esc(praesForm(v, "ich"))}, ihr ${esc(praesForm(v, "ihr"))}.`);
    const auxGrund = aux === "sein"
      ? (BEWEGUNG.includes(inf) ? "Bewegung (движение с места на место)" : inf === "bleiben" ? "Ausnahme – запомнить: bleiben → sein" : "Zustandsänderung (изменение состояния)")
      : "keine Bewegung von A nach B (нет перемещения)";
    box.innerHTML =
      `<span class="pw-name">${esc(inf)}</span> – ${esc(ru)} · ${ARTTEXT[art]}<br>` +
      `das Perfekt mit <b>${aux}</b> <small>(${auxGrund})</small> · das Partizip II: <b>${esc(pz)}</b>` +
      (hinweise.length ? `<div class="pw-hinweis">${hinweise.join("<br>")}</div>` : "");
  }

  function zeigeWarum(zeit, spalte) {
    const box = $("pwWarum");
    if (!box) return;
    if (!zeit || !pwVerben.length) {
      box.innerHTML = `<div class="pw-leer">💡 <b>Warum so?</b> Mit der Maus auf einen Satz zeigen – hier steht dann, warum er genau so gebaut ist. Klicken = anhören und die Erklärung bleibt stehen.<br><small>Наведите мышь на предложение – здесь появится разбор именно этого предложения. Щелчок – прослушать и закрепить разбор.</small></div>`;
      return;
    }
    const { v, inf } = pwVerben[pwVerb];
    const key = P_KEY[pwPerson] || "ich";
    const pron = pronomen(pwPerson) ? pronomen(pwPerson).form : pwPerson;
    const r = satz(v, pwPerson, spalte, zeit);
    const st = stammVon(inf), pz = v.partizip || "", aux = v.perfektAux || "haben";
    const schritte = [];
    schritte.push(`<b>die Person</b> (лицо): ${P_NAME[pwPerson] || pron}`);

    let finit = "", rest = "";
    if (zeit === "praesens") {
      finit = praesForm(v, key);
      const ENDUNG = { ich: "-e", du: "-st", er: "-t", wir: "-en", ihr: "-t", sie: "-en" };
      schritte.push(`<b>die Gegenwart = das Präsens</b> (настоящее): nur <b>ein</b> Verb. Der Stamm <b>${esc(st)}-</b> + die Endung für <b>${esc(pron)}</b>: <b>${ENDUNG[key]}</b> → <b>${esc(finit)}</b><br>` +
        mini(v.presens, key) + (inf === "wissen" ? `<br><small>wissen – Sonderfall: ich weiß, er weiß ohne Endung.</small>` : ""));
    } else if (zeit === "futur1") {
      finit = WERDEN[key]; rest = inf;
      schritte.push(`<b>die Zukunft = das Futur I</b> (будущее): das Hilfsverb <b>werden</b> (вспомогательный глагол «буду») + <b>der Infinitiv</b> (неопределённая форма). Für <b>${esc(pron)}</b>: <b>${finit}</b><br>` + mini(WERDEN, key));
      schritte.push(`<b>${esc(inf)}</b> ändert sich nicht (не изменяется) und steht <b>am Ende</b> des Satzes.`);
    } else {
      const tab = aux === "sein" ? SEIN : HABEN;
      finit = tab[key]; rest = pz;
      schritte.push(`<b>die Vergangenheit = das Perfekt</b> (прошедшее): das Hilfsverb <b>${aux}</b> + <b>das Partizip II</b> (причастие прошедшего времени).`);
      schritte.push(`Warum <b>${aux}</b> und nicht ${aux === "sein" ? "haben" : "sein"}? ` + (aux === "sein"
        ? (BEWEGUNG.includes(inf) ? `${esc(inf)} = Bewegung (движение) → <b>sein</b>.` : inf === "bleiben" ? `bleiben – Ausnahme (исключение), запомнить → <b>sein</b>.` : `Zustandsänderung (изменение состояния) → <b>sein</b>.`)
        : `${esc(inf)} – keine Bewegung von A nach B → <b>haben</b> (так у большинства глаголов).`) +
        `<br>${aux} für <b>${esc(pron)}</b>: <b>${finit}</b> ` + mini(tab, key));
      const art = verbArt(v);
      schritte.push(`das Partizip II: <b>${esc(pz)}</b> – ` + (art === "schwach"
        ? `schwach: <b>ge</b> + ${esc(st)} + <b>${/[td]$/.test(st) ? "et" : "t"}</b>`
        : art === "stark" ? `stark: endet auf <b>-en</b>, выучить наизусть` : `gemischt: Endung -t, aber anderer Vokal – выучить наизусть`) +
        `. Es ändert sich nicht und steht <b>am Ende</b>.`);
    }

    const F = (t) => `<b style="color:#d1242f">${esc(t)}</b>`;
    if (spalte === "aussage") {
      schritte.push(`<b>die Behauptung</b> (утверждение): ${F(finit)} – das Verb mit der Personalendung (личная форма, das finite Verb) – steht an der <b>2. Stelle</b>, nach ${esc(pron)}.`);
    } else if (spalte === "frage") {
      schritte.push(`<b>die Frage</b> (вопрос): ${F(finit)} geht an die <b>1. Stelle</b>, ${esc(pron)} kommt danach. Kein Hilfswort nötig (в английском было бы <i>do</i>).`);
    } else {
      schritte.push(`<b>die Verneinung</b> (отрицание): ${F(finit)} bleibt an der <b>2. Stelle</b>, <b style="color:#8250df">nicht</b> kommt ` +
        (rest ? `<b>vor ${esc(rest)}</b> (перед последним словом).` : `<b>ans Ende</b> (в конец).`));
    }
    box.innerHTML = `<div class="pw-gross">${r ? satzHtml(r) : ""}</div><ol>${schritte.map((x) => `<li>${x}</li>`).join("")}</ol>`;
  }

  function allesVorlesen() {
    const t = [...document.querySelectorAll("#pwTabelle .pw-zelle[data-text]")].map((td) => td.dataset.text).join(" ");
    sprich(t);
  }

  // ---------- die Übung (10 Aufgaben) ----------
  const UEB = { nr: 0, richtig: 0, aufgabe: null, geprueft: false, anzahl: 10 };

  function norm(s) {
    return String(s).toLowerCase().replace(/[.?!,]/g, " ").replace(/\s+/g, " ").trim();
  }

  function neueAufgabe() {
    const alle = $("pwMischen") && $("pwMischen").checked;
    const vi = alle ? Math.floor(Math.random() * pwVerben.length) : pwVerb;
    const p = PERSONEN[Math.floor(Math.random() * PERSONEN.length)];
    const z = ZEILEN[Math.floor(Math.random() * ZEILEN.length)];
    const s = SPALTEN[Math.floor(Math.random() * SPALTEN.length)];
    const r = satz(pwVerben[vi].v, p[0], s.k, z.t);
    if (!r) return neueAufgabe();
    const pForm = pronomen(p[0]).form;
    UEB.aufgabe = { text: r.text, html: satzHtml(r) };
    UEB.geprueft = false;
    $("pwAufgabe").innerHTML =
      `Aufgabe ${UEB.nr + 1} von ${UEB.anzahl}: <b>${esc(pwVerben[vi].inf)}</b> · <b>${esc(pForm)}</b> <small>(${p[1]})</small> · <b>${s.de}</b> <small>(${s.ru})</small> · <b>${z.de}</b> <small>(${z.zf} · ${z.ru})</small>`;
    const inp = $("pwEingabe");
    inp.value = ""; inp.className = ""; inp.disabled = false; inp.focus();
    $("pwRueck").innerHTML = "";
    $("pwPruefen").textContent = "Prüfen (Enter)";
  }

  function startUebung() {
    UEB.nr = 0; UEB.richtig = 0;
    $("pwUebung").hidden = false;
    $("pwStand").textContent = "";
    neueAufgabe();
  }

  function pruefen() {
    if (!UEB.aufgabe) return;
    const inp = $("pwEingabe");
    if (UEB.geprueft) { // zweites Enter = weiter
      UEB.nr++;
      if (UEB.nr >= UEB.anzahl) return ende();
      return neueAufgabe();
    }
    if (!inp.value.trim()) return;
    const ok = norm(inp.value) === norm(UEB.aufgabe.text);
    UEB.geprueft = true;
    if (ok) UEB.richtig++;
    inp.className = ok ? "richtig" : "falsch";
    $("pwRueck").innerHTML = ok
      ? `<span class="ok">✓ Richtig!</span> ${UEB.aufgabe.html}`
      : `<span class="nein">✗ Richtig ist:</span> ${UEB.aufgabe.html}`;
    sprich(UEB.aufgabe.text);
    $("pwPruefen").textContent = UEB.nr + 1 >= UEB.anzahl ? "Ergebnis (Enter)" : "Weiter (Enter)";
    $("pwStand").textContent = `Richtig beim 1. Versuch: ${UEB.richtig} von ${UEB.nr + 1}`;
  }

  function ende() {
    const proz = Math.round((UEB.richtig / UEB.anzahl) * 100);
    const inp = $("pwEingabe");
    inp.disabled = true;
    UEB.aufgabe = null;
    let txt = `<b>Ergebnis: ${UEB.richtig} von ${UEB.anzahl} = ${proz} %</b>. `;
    if (proz >= 80) {
      setzeGeschafft(1);
      txt += `🎉 Die Stufe 1 ist geschafft! / Уровень 1 пройден. <button type="button" class="btn btn-primary" id="pwWeiter">→ weiter zur Stufe 2</button>`;
    } else {
      txt += `Für die Stufe 1 braucht man 80 %. Noch einmal üben! / Для уровня 1 нужно 80 %.`;
    }
    $("pwAufgabe").innerHTML = "";
    $("pwRueck").innerHTML = txt;
    $("pwPruefen").textContent = "Neu starten";
    $("pwPruefen").onclick = () => { $("pwPruefen").onclick = null; startUebung(); };
    const w = $("pwWeiter");
    if (w) w.addEventListener("click", () => setzeStufe(2));
    zeichneLeiste();
  }

  function bauePetrow() {
    const sek = document.createElement("details");
    sek.id = "slPetrow";
    sek.className = "pw-auf";
    sek.innerHTML = `<summary title="alle Sätze dieses Verbs auf einmal + 10 Aufgaben · все предложения глагола и упражнение">📝 die Übung · 📋 die Tabelle</summary>
      <div class="pw-wahl">
        <label>das Verb <small>глагол</small>: <select id="pwVerbWahl"></select></label>
        <div><div style="font-size:.85rem;margin-bottom:3px">die Person <small>лицо</small>:</div><div class="pw-personen" id="pwPersonen"></div></div>
      </div>
      <div class="pw-steck" id="pwSteckbrief"></div>
      <div id="pwTabelle"></div>
      <div class="pw-warum" id="pwWarum"></div>
      <div class="pw-knoepfe">
        <button type="button" class="btn" id="pwAlle">🔊 alle 9 Sätze vorlesen</button>
        <button type="button" class="btn btn-primary" id="pwStart">📝 Übung: 10 Aufgaben</button>
        <a class="btn" href="/pages/language_lab/grammatik/index.html#satzart-verneinung" target="quantura_regel">📐 die Regel ↗</a>
      </div>
      <div class="sg-info">Mit der Maus auf einen Satz = warum so? · Klicken = anhören · наведите мышь – разбор, щелчок – прослушать. <span class="pw-verb" style="color:#d1242f;font-weight:bold">Rot</span> = das Verb (сказуемое), <span style="color:#8250df;font-weight:bold">lila</span> = nicht.</div>
      <details class="pw-erkl">
        <summary>📐 alle Regeln auf einmal · все правила сразу</summary>
        <ul>
          <li><b>die Frage</b> (вопрос): das finite Verb (личная форма глагола) kommt an die <b>1. Stelle</b>: Du gehst. → <b>Gehst</b> du? В немецком не нужен вспомогательный глагол, как английский <i>do</i> (Do you go?).</li>
          <li><b>die Verneinung</b> (отрицание): man fügt <b>nicht</b> hinzu: Ich gehe nicht. · Ich bin nicht gegangen. · Ich werde nicht gehen. (Перед существительным с неопределённым артиклем – <b>kein</b>: das kommt in der Stufe 4.)</li>
          <li><b>die Gegenwart</b> – <b>das Präsens</b> (настоящее время): nur das Verb, mit der Endung der Person: ich geh<b>e</b>, du geh<b>st</b>, er geh<b>t</b>, wir geh<b>en</b>, ihr geh<b>t</b>, sie geh<b>en</b>. Das ist <b>die Konjugation</b> (спряжение).</li>
          <li><b>die Zukunft</b> – <b>das Futur I</b> (будущее время): <b>werden</b> (konjugiert) + <b>der Infinitiv</b> (неопределённая форма) am Satzende: Ich <b>werde</b> … <b>gehen</b>. Im Gespräch sagt man oft einfach das Präsens: Ich gehe morgen. (= я завтра пойду)</li>
          <li><b>die Vergangenheit</b> – <b>das Perfekt</b> (сложное прошедшее): <b>haben</b> oder <b>sein</b> + <b>das Partizip II</b> (причастие прошедшего времени) am Satzende: Ich <b>habe</b> … <b>gelernt</b>. · Ich <b>bin</b> … <b>gegangen</b>. <b>sein</b> – bei Bewegung (gehen, fahren, kommen) und Zustandsänderung, sonst <b>haben</b>.</li>
          <li>Warum das Perfekt und nicht das Präteritum (ich ging)? Im Gespräch sagen die Deutschen fast immer das Perfekt. Das Präteritum (простое прошедшее) steht vor allem in Büchern – es kommt in der Stufe 9.</li>
          <li>¹ Gleichbedeutend: die Gegenwart = das Präsens · die Zukunft ≈ das Futur I · die Vergangenheit ≈ das Perfekt (im Gespräch) · die Behauptung = der Aussagesatz (bejaht) · die Verneinung = die Negation.</li>
        </ul>
      </details>
      <div class="pw-test" id="pwUebung" hidden>
        <label class="sg-check" style="margin-bottom:6px"><input type="checkbox" id="pwMischen"> alle Verben mischen <small>перемешать все глаголы</small></label>
        <div class="pw-aufgabe" id="pwAufgabe"></div>
        <input type="text" id="pwEingabe" autocomplete="off" spellcheck="false" lang="de" placeholder="den Satz schreiben … / напишите предложение">
        <div class="pw-rueck" id="pwRueck"></div>
        <div class="btn-row"><button type="button" class="btn btn-primary" id="pwPruefen">Prüfen (Enter)</button> <span class="pw-stand" id="pwStand"></span></div>
        <div class="sg-info">Enter = prüfen · noch einmal Enter = weiter. Es zählt nur der 1. Versuch. Groß-/Kleinschreibung und der Punkt am Ende sind egal.</div>
      </div>`;
    return sek;
  }

  function initPetrow(sek) {
    const alle = E.alleVerben();
    pwVerben = PW_VERBEN.map(([inf, ru]) => {
      const v = alle.find((x) => E.verbInf(x) === inf);
      return v ? { v, inf, ru } : null;
    }).filter(Boolean);
    const sel = $("pwVerbWahl");
    pwVerben.forEach((x, i) => { const o = document.createElement("option"); o.value = String(i); o.textContent = `${x.inf} – ${x.ru}`; sel.appendChild(o); });
    const gesp = pwVerben.findIndex((x) => x.inf === lies(K_VERB, "gehen"));
    pwVerb = gesp >= 0 ? gesp : 0;
    sel.value = String(pwVerb);
    sel.addEventListener("change", () => { pwVerb = Number(sel.value); schreib(K_VERB, pwVerben[pwVerb].inf); baueTabelle(); });

    const pb = $("pwPersonen");
    PERSONEN.forEach(([id, ru]) => {
      // 2026-12-18: kein <button> mehr – darin darf kein Link (die Grammatik ↗) stehen
      const b = document.createElement("div");
      b.setAttribute("role", "button"); b.tabIndex = 0;
      b.addEventListener("keydown", (ev) => { if (ev.key === "Enter" || ev.key === " ") { ev.preventDefault(); b.click(); } }); b.dataset.p = id; b.title = ru;
      b.textContent = pronomen(id) ? pronomen(id).form + (id === "sie_pl" ? " (Pl.)" : id === "Sie_formal" ? " (höflich)" : "") : id;
      b.addEventListener("click", () => {
        pwPerson = id;
        pb.querySelectorAll("button").forEach((x) => x.classList.toggle("an", x.dataset.p === id));
        baueTabelle();
      });
      pb.appendChild(b);
    });
    pb.querySelector('[data-p="ich"]').classList.add("an");

    $("pwAlle").addEventListener("click", allesVorlesen);
    $("pwStart").addEventListener("click", startUebung);
    $("pwPruefen").addEventListener("click", () => { if (!$("pwPruefen").onclick) pruefen(); });
    $("pwEingabe").addEventListener("keydown", (e) => { if (e.key === "Enter") { e.preventDefault(); pruefen(); } });
    // Enter auch, wenn das Feld nach „Prüfen“ den Fokus verloren hat
    sek.addEventListener("keydown", (e) => {
      if (e.key === "Enter" && UEB.geprueft && e.target !== $("pwEingabe") && e.target.tagName !== "BUTTON") { e.preventDefault(); pruefen(); }
    });
    baueTabelle();
  }

  // ------------------------------------------------------------
  // Stufen-Leiste
  // ------------------------------------------------------------
  function baueLeiste() {
    const d = document.createElement("div");
    d.className = "st-leiste";
    // 2026-12-18: oben eine kleine Erklärung für die ganze Seite – mit 🔊
    const WAS = "Hier baust du deutsche Sätze. ① Sag einen Satz ins Mikrofon oder ② wähle die Wörter. Rechts siehst du sofort den Satz und die Erklärung. Fang mit Stufe 1 an – jede Stufe bringt etwas Neues dazu.";
    const WAS_RU = "Здесь вы строите немецкие предложения. ① Скажите фразу в микрофон или ② выберите слова. Справа сразу появится предложение и объяснение. Начните со Stufe 1 – каждая ступень добавляет что-то новое.";
    const k0 = window.SL_KNOPF;
    const intro = `<div class="st-intro">💡 <b>Was kann man hier?</b> ${k0 ? k0(WAS, "de") + " " + k0(WAS_RU, "ru") : ""}<div>${WAS}</div><div class="st-intro-ru">${WAS_RU}</div></div>`;
    d.innerHTML = intro + `<div class="st-titel">die Stufe <small>уровень – Schritt für Schritt, шаг за шагом. Höhere Stufen zeigen mehr Felder.</small></div>
      <div class="st-knoepfe" id="stKnoepfe"></div><div class="st-info" id="stInfo"></div>`;
    return d;
  }

  function zeichneLeiste() {
    const kn = $("stKnoepfe");
    if (!kn) return;
    const ok = geschafft();
    kn.innerHTML = "";
    // 2026-12-19: die Stufe im Klapp-Knopf „Stufe 1 · das Verb ▾“ (shared/sl_stufenwahl.js) / ступень в выпадающем меню
    if (window.SL_STUFENWAHL && window.SL_STUFENWAHL({ stufen: STUFEN, aktuell: stufe, geschafft: ok, setze: setzeStufe })) { /* fertig */ }
    else STUFEN.forEach((s) => {
      const b = document.createElement("button");
      b.type = "button";
      b.className = "st-knopf" + (s.nr === stufe ? " st-aktiv" : "") + (ok.includes(s.nr) ? " st-ok" : "");
      // 2026-12-18: kurz beim Darüberfahren, ⓘ = das kleine Fenster (auch auf iPhone/iPad antippen)
      const bsp1 = String(s.bsp || "").split(" · ").slice(0, 2).join(" · ");
      const tipp = `<b class="st-tt">Stufe ${s.nr}: ${esc(s.titel)}</b><div style="color:#57606a">${esc(s.ru)}</div>` +
        `<div style="margin-top:5px">✨ <b>Was kann man hier?</b> ${esc(s.neu)}</div>` +
        `<div style="margin-top:4px">💬 <i>${esc(bsp1)}</i></div>` +
        `<div style="margin-top:6px"><a href="/pages/language_lab/grammatik/index.html?paar=de&stufe=${s.nr}" target="quantura_regel">📘 die Grammatik dieser Stufe ↗</a></div>`;
      b.innerHTML = `<b>${s.nr}</b><small>${esc(s.kurz)}</small>` + (window.SL_TIPP ? window.SL_TIPP(tipp) : "");
      b.title = `Stufe ${s.nr}: ${s.kurz} — ${bsp1}`;
      b.addEventListener("click", (ev) => { if (ev.target.closest && ev.target.closest(".sl-tip")) return; setzeStufe(s.nr); });
      kn.appendChild(b);
    });
    const s = STUFEN[stufe - 1];
    // 2026-12-16: nur die Überschrift sichtbar, alles andere zugeklappt (weniger Text auf einmal)
    // 2026-12-16: nur die Überschrift sichtbar, alles andere im ⓘ-Fenster
    const mehr =
      `<div class="st-ru">${esc(s.ru)}</div>` +
      `<div style="margin-top:4px">✨ <b>Neu:</b> ${esc(s.neu)}</div>` +
      `<div>💬 <b>Beispiel:</b> <i>${esc(s.bsp)}</i></div>` +
      (s.warum ? `<div style="margin-top:4px">❓ <b>Warum nur so wenig?</b> ${window.SL_KNOPF ? window.SL_KNOPF(s.warum, "de") + " " + window.SL_KNOPF(s.warum_ru, "ru") : ""} ${esc(s.warum)}<div class="st-ru">${esc(s.warum_ru)}</div> <a href="/pages/language_lab/grammatik/index.html#de-vergangenheit-erzaehlen" target="quantura_regel">📐 die Regel ↗</a></div>` : "") +
      (stufe > 1 ? `<div class="st-ru" style="margin-top:4px">Versteckt sind die Felder der höheren Stufen · поля следующих уровней пока скрыты.</div>` : "");
    $("stInfo").innerHTML = `<b>Stufe ${s.nr}: ${esc(s.titel)}</b> <a href="/pages/language_lab/grammatik/index.html?paar=de&stufe=${s.nr}" target="quantura_regel" style="margin-left:8px;font-weight:700">📘 die Grammatik dieser Stufe ↗</a>` +
      (window.SL_TIPP ? window.SL_TIPP(mehr) : `<details class="st-mehr"><summary>ℹ️ mehr</summary>${mehr}</details>`);
  }

  // Felder ein-/ausblenden
  function element(key) {
    if (key.startsWith("@")) { const e = $(key.slice(1)); return e ? e.closest(".sg-box") : null; }
    return $(key);
  }

  function leereVersteckte() {
    Object.keys(AB).forEach((k) => {
      if (stufe >= AB[k]) return;
      (LEEREN[k] || []).forEach((id) => { const e = $(id); if (e && e.value !== "") e.value = ""; });
    });
    if (stufe < 3) { const o = $("sgOrt"); if (o && o.value.startsWith("p:")) o.value = ""; }
    if (stufe < 9) { const z = $("sgZeitform"); if (z && ZEITEN_AB_9.includes(z.value) && !(z.value === "praeteritum" && praetFrei())) z.value = "praesens"; }
  }

  // 2026-12-16: das Präteritum von „sein“ (ich war) braucht man im Gespräch – deshalb schon ab Stufe 2
  const PRAET_FRUEH = ["sein", "haben"];
  function praetFrei() {
    if (stufe < 2) return false;
    const v = $("sgVerb");
    if (!v || v.value === "") return false;
    const vb = E.alleVerben()[Number(v.value)];
    return !!vb && PRAET_FRUEH.includes(E.verbInf(vb));
  }
  function zeitformenFreigeben() {
    const zf = $("sgZeitform");
    if (!zf) return;
    [...zf.options].forEach((o) => {
      if (!o.dataset.lbl) o.dataset.lbl = o.textContent;
      const frei = stufe >= 9 || !ZEITEN_AB_9.includes(o.value) || (o.value === "praeteritum" && praetFrei());
      o.hidden = !frei; o.disabled = !frei;
      o.textContent = o.value === "praeteritum" && stufe < 9 ? "Präteritum – nur sein: ich war" : o.dataset.lbl;
    });
    if (zf.selectedOptions[0] && zf.selectedOptions[0].disabled) { zf.value = "praesens"; zf.dispatchEvent(new Event("change")); }
  }

  function wendeAn() {
    document.body.dataset.stufe = String(stufe);
    const grid = document.querySelector(".language-grid");
    const pw = $("slPetrow");
    // 2026-12-16: auch die Stufe 1 baut Sätze im „Satz bauen“ (nur Wer? + Verb); Tabelle + Übung darunter, zugeklappt
    if (grid) grid.classList.remove("stufe-zu");
    if (pw) pw.classList.toggle("stufe-zu", stufe !== 1);
    // die W-Frage erst ab Stufe 2, das Hilfsverb von Hand erst ab Stufe 9
    const saW = $("sgSatzart");
    if (saW) {
      const w = saW.querySelector('option[value="wfrage"]');
      if (w) { w.hidden = stufe < 2; w.disabled = stufe < 2; if (stufe < 2 && saW.value === "wfrage") saW.value = "aussage"; }
      // 2026-12-16: der Imperativ ebenfalls ab Stufe 2
      saW.querySelectorAll('option[value^="imperativ"]').forEach((o) => { o.hidden = stufe < 2; o.disabled = stufe < 2; });
      if (stufe < 2 && saW.value.startsWith("imperativ")) saW.value = "aussage";
    }
    const aux = $("sgAux");
    if (aux && aux.parentElement) { aux.parentElement.classList.toggle("stufe-zu", stufe < 9); if (stufe < 9) aux.value = ""; }

    Object.keys(AB).forEach((k) => { const e = element(k); if (e) e.classList.toggle("stufe-zu", stufe < AB[k]); });

    // Zeitformen: Präteritum, Plusquamperfekt, Futur II erst ab Stufe 9
    const zf = $("sgZeitform");
    zeitformenFreigeben();

    // Ort: in der Stufe 2 nur hier / dort (Adverbien), ab Stufe 3 auch die Präpositionen
    const ort = $("sgOrt");
    if (ort) {
      [...ort.querySelectorAll("option")].forEach((o) => { const zu = stufe < 3 && o.value.startsWith("p:"); o.hidden = zu; o.disabled = zu; });
      [...ort.querySelectorAll("optgroup")].forEach((g) => { g.hidden = ![...g.children].some((o) => !o.hidden); });
      const kopf = ort.closest(".sg-box") && ort.closest(".sg-box").querySelector(".sg-head");
      if (kopf) kopf.innerHTML = stufe < 3
        ? `<b>Wo?</b> – Ortsangabe <small>где? · hier, dort (das Adverb – наречие)</small>`
        : `<b>Wo? / Wohin? / Woher?</b> – Ortsangabe <small>где? куда? откуда?</small>`;
    }

    // der Test „Verb + Präposition“ erst ab Stufe 8
    const testTab = document.querySelector('.sl-tab[data-mode="test"]');
    if (testTab) {
      testTab.classList.toggle("stufe-zu", stufe < 8);
      if (stufe < 8 && testTab.classList.contains("active")) {
        const bt = document.querySelector('.sl-tab[data-mode="bauen"]'); if (bt) bt.click();
      }
    }

    leereVersteckte();
    const sa = $("sgSatzart"); if (sa) sa.dispatchEvent(new Event("change"));
    zeichneLeiste();
  }

  function setzeStufe(n) {
    stufe = Math.max(1, Math.min(9, n));
    schreib(K_STUFE, String(stufe));
    wendeAn();
    const l = document.querySelector(".st-leiste");
    if (l && l.getBoundingClientRect().top < 0) l.scrollIntoView({ behavior: "smooth" });
  }

  // ------------------------------------------------------------
  // Start
  // ------------------------------------------------------------
  function init() {
    E = window.DE_SATZ_ENGINE;
    if (!E) return;
    const st = document.createElement("style"); st.textContent = css; document.head.appendChild(st);

    const grid = document.querySelector(".language-grid");
    if (!grid) return;
    const leiste = baueLeiste();
    grid.parentNode.insertBefore(leiste, grid);
    const sek = bauePetrow();
    grid.parentNode.insertBefore(sek, grid.nextSibling);
    initPetrow(sek);

    const sv = $("sgVerb"); if (sv) sv.addEventListener("change", zeitformenFreigeben);
    // vor dem „Satz erzeugen“ die versteckten Felder leeren (damit nichts Verstecktes in den Satz kommt)
    document.addEventListener("click", (e) => { if (e.target.closest && e.target.closest("#deGenerateBtn")) leereVersteckte(); }, true);

    let n = parseInt(lies(K_STUFE, "1"), 10) || 1;
    const m = /^#stufe(\d)$/.exec(location.hash);
    if (m) n = Number(m[1]);
    if (location.hash === "#test") n = Math.max(n, 8);
    if (location.hash === "#eingabe") n = Math.max(n, 2);
    stufe = Math.max(1, Math.min(9, n));
    wendeAn();
  }

  // 2026-12-18: für das Mikrofon (Knopf „➜ zur Stufe N“)
  window.SL_STUFE = { aktuell: () => stufe, setze: (n) => setzeStufe(n) };
  window.addEventListener("hashchange", () => { const m = /^#stufe(\d)$/.exec(location.hash); if (m && E) setzeStufe(Number(m[1])); });

  document.addEventListener("DOMContentLoaded", () => setTimeout(init, 0));
})();
