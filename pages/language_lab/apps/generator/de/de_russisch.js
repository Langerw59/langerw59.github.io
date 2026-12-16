/* =====================================================================
   Satzlabor DE – „по-русски“ + „Так нельзя“ (2026-12-16)
   DE: Unter dem erzeugten Satz:
       1) die russische Übersetzung – für Sätze aus Subjekt (Pronomen) + Verb
          (die Stufe 1: Ich werde fahren. → Я поеду.)
       2) typische Fehler: warum NICHT „ich werde fahre / fahr / fahret“.
   RU: Под готовым предложением – русский перевод и типичные ошибки.
   Braucht: window.DE_SATZ_ENGINE, das Ereignis „sl:satz“ aus de_script.js
   ===================================================================== */
(function () {
  "use strict";

  // inf_ru, я, ты, они, Vergangenheit (m oder „m|f“), Zukunft perfektiv „я,ты,они“ ("" = буду + inf)
  // Statt 3 Formen gehen auch alle 6: „я,ты,он,мы,вы,они“
  const RU = {
    gehen: ["идти", "иду", "идёшь", "идут", "пошёл|пошла", "пойду,пойдёшь,пойдут"],
    kommen: ["приходить", "прихожу", "приходишь", "приходят", "пришёл|пришла", "приду,придёшь,придут"],
    fahren: ["ехать", "еду", "едешь", "едут", "поехал", "поеду,поедешь,поедут"],
    laufen: ["бежать", "бегу", "бежишь", "бегут", "побежал", "побегу,побежишь,побегут"],
    bleiben: ["оставаться", "остаюсь", "остаёшься", "остаются", "остался", "останусь,останешься,останутся"],
    steigen: ["подниматься", "поднимаюсь", "поднимаешься", "поднимаются", "поднялся", "поднимусь,поднимешься,поднимутся"],
    machen: ["делать", "делаю", "делаешь", "делают", "сделал", "сделаю,сделаешь,сделают"],
    arbeiten: ["работать", "работаю", "работаешь", "работают", "работал", ""],
    lernen: ["учиться", "учусь", "учишься", "учатся", "учился", ""],
    spielen: ["играть", "играю", "играешь", "играют", "играл", ""],
    essen: ["есть", "ем,ешь,ест,едим,едите,едят", "", "", "поел", ""],
    trinken: ["пить", "пью", "пьёшь", "пьют", "пил", ""],
    schlafen: ["спать", "сплю", "спишь", "спят", "спал", ""],
    kaufen: ["покупать", "покупаю", "покупаешь", "покупают", "купил", "куплю,купишь,купят"],
    bezahlen: ["платить", "плачу", "платишь", "платят", "заплатил", "заплачу,заплатишь,заплатят"],
    verkaufen: ["продавать", "продаю", "продаёшь", "продают", "продал", "продам,продашь,продаст,продадим,продадите,продадут"],
    geben: ["давать", "даю", "даёшь", "дают", "дал", "дам,дашь,даст,дадим,дадите,дадут"],
    nehmen: ["брать", "беру", "берёшь", "берут", "взял", "возьму,возьмёшь,возьмут"],
    bringen: ["приносить", "приношу", "приносишь", "приносят", "принёс|принесла", "принесу,принесёшь,принесут"],
    holen: ["забирать", "забираю", "забираешь", "забирают", "забрал", "заберу,заберёшь,заберут"],
    sagen: ["говорить", "говорю", "говоришь", "говорят", "сказал", "скажу,скажешь,скажут"],
    sprechen: ["говорить", "говорю", "говоришь", "говорят", "говорил", ""],
    hören: ["слышать", "слышу", "слышишь", "слышат", "слышал", "услышу,услышишь,услышат"],
    sehen: ["видеть", "вижу", "видишь", "видят", "видел", "увижу,увидишь,увидят"],
    fragen: ["спрашивать", "спрашиваю", "спрашиваешь", "спрашивают", "спросил", "спрошу,спросишь,спросят"],
    denken: ["думать", "думаю", "думаешь", "думают", "думал", ""],
    glauben: ["верить", "верю", "веришь", "верят", "верил", ""],
    fühlen: ["чувствовать", "чувствую", "чувствуешь", "чувствуют", "чувствовал", ""],
    wissen: ["знать", "знаю", "знаешь", "знают", "знал", ""],
    helfen: ["помогать", "помогаю", "помогаешь", "помогают", "помог|помогла", "помогу,поможешь,помогут"],
    brauchen: ["нуждаться", "нуждаюсь", "нуждаешься", "нуждаются", "нуждался", ""],
    beginnen: ["начинать", "начинаю", "начинаешь", "начинают", "начал", "начну,начнёшь,начнут"],
    anfangen: ["начинать", "начинаю", "начинаешь", "начинают", "начал", "начну,начнёшь,начнут"],
    enden: ["заканчиваться", "заканчиваюсь", "заканчиваешься", "заканчиваются", "закончился", "закончусь,закончишься,закончатся"],
    warten: ["ждать", "жду", "ждёшь", "ждут", "ждал", ""],
    wohnen: ["жить", "живу", "живёшь", "живут", "жил", ""],
    putzen: ["убирать", "убираю", "убираешь", "убирают", "убрал", "уберу,уберёшь,уберут"],
    scheinen: ["светить", "свечу", "светишь", "светят", "светил", ""],
    blühen: ["цвести", "цвету", "цветёшь", "цветут", "цвёл|цвела", ""],
    wachsen: ["расти", "расту", "растёшь", "растут", "рос|росла", ""],
    fliegen: ["лететь", "лечу", "летишь", "летят", "полетел", "полечу,полетишь,полетят"],
    fallen: ["падать", "падаю", "падаешь", "падают", "упал", "упаду,упадёшь,упадут"],
    liegen: ["лежать", "лежу", "лежишь", "лежат", "лежал", ""],
    stehen: ["стоять", "стою", "стоишь", "стоят", "стоял", ""],
    leuchten: ["светиться", "свечусь", "светишься", "светятся", "светился", ""],
    freuen: ["радоваться", "радуюсь", "радуешься", "радуются", "радовался", ""],
    interessieren: ["интересоваться", "интересуюсь", "интересуешься", "интересуются", "интересовался", ""],
    kümmern: ["заботиться", "забочусь", "заботишься", "заботятся", "заботился", ""],
    erinnern: ["вспоминать", "вспоминаю", "вспоминаешь", "вспоминают", "вспомнил", "вспомню,вспомнишь,вспомнят"],
    ärgern: ["злиться", "злюсь", "злишься", "злятся", "злился", ""],
    gewöhnen: ["привыкать", "привыкаю", "привыкаешь", "привыкают", "привык|привыкла", "привыкну,привыкнешь,привыкнут"],
    vorbereiten: ["готовиться", "готовлюсь", "готовишься", "готовятся", "подготовился", "подготовлюсь,подготовишься,подготовятся"],
    beschweren: ["жаловаться", "жалуюсь", "жалуешься", "жалуются", "пожаловался", "пожалуюсь,пожалуешься,пожалуются"],
    bedanken: ["благодарить", "благодарю", "благодаришь", "благодарят", "поблагодарил", "поблагодарю,поблагодаришь,поблагодарят"],
    danken: ["благодарить", "благодарю", "благодаришь", "благодарят", "поблагодарил", "поблагодарю,поблагодаришь,поблагодарят"],
    verabschieden: ["прощаться", "прощаюсь", "прощаешься", "прощаются", "попрощался", "попрощаюсь,попрощаешься,попрощаются"],
    beschäftigen: ["заниматься", "занимаюсь", "занимаешься", "занимаются", "занимался", ""],
    verlassen: ["полагаться", "полагаюсь", "полагаешься", "полагаются", "положился", "положусь,положишься,положатся"],
    entscheiden: ["решать", "решаю", "решаешь", "решают", "решил", "решу,решишь,решат"],
    achten: ["следить", "слежу", "следишь", "следят", "следил", ""],
    lachen: ["смеяться", "смеюсь", "смеёшься", "смеются", "смеялся", ""],
    antworten: ["отвечать", "отвечаю", "отвечаешь", "отвечают", "ответил", "отвечу,ответишь,ответят"],
    träumen: ["мечтать", "мечтаю", "мечтаешь", "мечтают", "мечтал", ""],
    erzählen: ["рассказывать", "рассказываю", "рассказываешь", "рассказывают", "рассказал", "расскажу,расскажешь,расскажут"],
    gratulieren: ["поздравлять", "поздравляю", "поздравляешь", "поздравляют", "поздравил", "поздравлю,поздравишь,поздравят"],
    gehören: ["принадлежать", "принадлежу", "принадлежишь", "принадлежат", "принадлежал", ""],
    folgen: ["следовать", "следую", "следуешь", "следуют", "последовал", "последую,последуешь,последуют"],
    besuchen: ["посещать", "посещаю", "посещаешь", "посещают", "посетил", "посещу,посетишь,посетят"],
    heiraten: ["жениться", "женюсь", "женишься", "женятся", "женился", ""],
    aufpassen: ["присматривать", "присматриваю", "присматриваешь", "присматривают", "присмотрел", "присмотрю,присмотришь,присмотрят"],
    aufhören: ["прекращать", "прекращаю", "прекращаешь", "прекращают", "прекратил", "прекращу,прекратишь,прекратят"],
    bitten: ["просить", "прошу", "просишь", "просят", "попросил", "попрошу,попросишь,попросят"],
    teilnehmen: ["участвовать", "участвую", "участвуешь", "участвуют", "участвовал", ""],
    einladen: ["приглашать", "приглашаю", "приглашаешь", "приглашают", "пригласил", "приглашу,пригласишь,пригласят"],
    abhängen: ["зависеть", "завишу", "зависишь", "зависят", "зависел", ""],
    anrufen: ["звонить", "звоню", "звонишь", "звонят", "позвонил", "позвоню,позвонишь,позвонят"],
    gefallen: ["нравиться", "нравлюсь", "нравишься", "нравятся", "понравился", "понравлюсь,понравишься,понравятся"],
    kochen: ["готовить", "готовлю", "готовишь", "готовят", "приготовил", "приготовлю,приготовишь,приготовят"],
    lesen: ["читать", "читаю", "читаешь", "читают", "прочитал", "прочитаю,прочитаешь,прочитают"],
    schreiben: ["писать", "пишу", "пишешь", "пишут", "написал", "напишу,напишешь,напишут"],
    singen: ["петь", "пою", "поёшь", "поют", "пел", ""],
    schwimmen: ["плавать", "плаваю", "плаваешь", "плавают", "плавал", ""],
  };

  // я, ты, они → alle 6 Formen (он/мы/вы aus ты)
  function sechs(ich, du, sie) {
    if (ich.includes(",")) return ich.split(",");
    const refl = /ся$/.test(du);
    const d = refl ? du.slice(0, -2) : du;          // едешь / остаёшь(ся)
    const er = d.replace(/шь$/, "т");                 // едет
    const wir = er.replace(/т$/, "м");                // едем
    const ihr = er + "е";                              // едете
    return refl ? [ich, du, er + "ся", wir + "ся", ihr + "сь", sie] : [ich, du, er, wir, ihr, sie];
  }
  // Vergangenheit: m, f, n, pl
  function vergangen(feld) {
    let [m, f] = feld.split("|");
    const refl = /ся$/.test(m);
    if (!f) f = refl ? m.slice(0, -2) + "ась" : m + "а";
    const reflF = /сь$/.test(f);
    const b = reflF ? f.slice(0, -2) : f;              // осталa / пошла
    const stamm = b.slice(0, -1);
    const end = reflF ? "сь" : "";
    return [m, f, stamm + "о" + end, stamm + "и" + end];
  }

  // Person → [Pronomen, Index der Form 0..5, Index der Vergangenheit 0..3]
  const PERS = {
    ich: ["я", 0, 0], du: ["ты", 1, 0], er: ["он", 2, 0], sie: ["она", 2, 1], es: ["оно", 2, 2],
    wir: ["мы", 3, 3], ihr: ["вы", 4, 3], sie_pl: ["они", 5, 3], Sie_formal: ["Вы", 4, 3],
  };
  const BUDU = ["буду", "будешь", "будет", "будем", "будете", "будут"];

  function infVon(v) {
    const S = window.DE_SATZ_ENGINE;
    let inf = S && S.verbInf ? S.verbInf(v) : (v.inf || "");
    return String(inf).replace(/^sich\s+/, "");
  }

  function russisch(cfg) {
    if (!cfg || !cfg.verb || !cfg.subj || !cfg.subj.pronomen) return null;
    if (cfg.dat || cfg.akk || cfg.pkv || cfg.pobj || cfg.gen || cfg.ort || cfg.zeit || cfg.wie) return null;
    const d = RU[infVon(cfg.verb)];
    const p = PERS[cfg.subj.pronomen.id];
    if (!d || !p) return null;
    const [inf, ich, du, sie, verg, fut] = d;
    let verb;
    if (cfg.tense === "praesens") verb = sechs(ich, du, sie)[p[1]];
    else if (cfg.tense === "futur1") verb = fut ? sechs(...(fut.split(",").length === 6 ? [fut, "", ""] : fut.split(",")))[p[1]] : BUDU[p[1]] + " " + inf;
    else if (["perfekt", "praeteritum", "plusquamperfekt"].includes(cfg.tense)) verb = vergangen(verg)[p[2]];
    else return null;
    let s = p[0] + " " + (cfg.verneinung ? "не " : "") + verb;
    s = s.charAt(0).toUpperCase() + s.slice(1);
    return s + (cfg.satzart === "frage" ? "?" : ".");
  }

  // ---------- typische Fehler ----------
  const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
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
    return zeilen.length ? `<div class="ru-fehler">🚫 <b>So nicht · так нельзя:</b> ${zeilen.join("")}</div>` : "";
  }

  const css = `
  .ru-box { margin: 8px 0; display: grid; gap: 6px; }
  .ru-uebers { padding: 8px 12px; border-left: 5px solid #1a7f37; border-radius: 8px; background: color-mix(in srgb, #1a7f37 7%, transparent); font-size: 1.15rem; }
  .ru-uebers small { color: #57606a; font-size: .8rem; }
  .ru-fehler { padding: 8px 12px; border-left: 5px solid #cf222e; border-radius: 8px; background: color-mix(in srgb, #cf222e 6%, transparent); line-height: 1.5; }
  .ru-fehler s { color: #cf222e; }
  .ru-fehler small { color: #57606a; }
  `;

  function zeige(e) {
    const { r, cfg } = e.detail || {};
    let box = document.getElementById("ruBox");
    const out = document.getElementById("deSentenceOutput");
    if (!out) return;
    if (!box) {
      box = document.createElement("div");
      box.id = "ruBox"; box.className = "ru-box";
      out.parentNode.insertBefore(box, out.nextSibling);
    }
    if (!r || !r.text || r.fehler) { box.innerHTML = ""; return; }
    const ru = russisch(cfg);
    box.innerHTML =
      (ru ? `<div class="ru-uebers">🇷🇺 <b>по-русски:</b> ${esc(ru)} ${["ich", "du"].includes(cfg.subj.pronomen.id) && cfg.tense !== "praesens" && cfg.tense !== "futur1" ? `<small>(мужской род; женщина скажет с «-ла»)</small>` : ""}</div>` : "") +
      fehler(cfg);
  }

  function start() {
    const st = document.createElement("style"); st.textContent = css; document.head.appendChild(st);
    document.addEventListener("sl:satz", zeige);
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", start); else start();
})();
