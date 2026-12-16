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
    // 2026-12-16: neue Verben
    waschen: ["мыть", "мою", "моешь", "моют", "помыл", "помою,помоешь,помоют"],
    sitzen: ["сидеть", "сижу", "сидишь", "сидят", "сидел", ""],
    finden: ["находить", "нахожу", "находишь", "находят", "нашёл|нашла", "найду,найдёшь,найдут"],
    verstehen: ["понимать", "понимаю", "понимаешь", "понимают", "понял|поняла", "пойму,поймёшь,поймут"],
    vergessen: ["забывать", "забываю", "забываешь", "забывают", "забыл", "забуду,забудешь,забудут"],
    treffen: ["встречать", "встречаю", "встречаешь", "встречают", "встретил", "встречу,встретишь,встретят"],
    tragen: ["носить", "ношу", "носишь", "носят", "носил", ""],
    rufen: ["звать", "зову", "зовёшь", "зовут", "позвал", "позову,позовёшь,позовут"],
    schließen: ["закрывать", "закрываю", "закрываешь", "закрывают", "закрыл", "закрою,закроешь,закроют"],
    ziehen: ["тянуть", "тяну", "тянешь", "тянут", "потянул", "потяну,потянешь,потянут"],
    werfen: ["бросать", "бросаю", "бросаешь", "бросают", "бросил", "брошу,бросишь,бросят"],
    springen: ["прыгать", "прыгаю", "прыгаешь", "прыгают", "прыгнул", "прыгну,прыгнешь,прыгнут"],
    gewinnen: ["выигрывать", "выигрываю", "выигрываешь", "выигрывают", "выиграл", "выиграю,выиграешь,выиграют"],
    verlieren: ["терять", "теряю", "теряешь", "теряют", "потерял", "потеряю,потеряешь,потеряют"],
    kennen: ["знать", "знаю", "знаешь", "знают", "знал", ""],
    rennen: ["бежать", "бегу", "бежишь", "бегут", "побежал", "побегу,побежишь,побегут"],
    lieben: ["любить", "люблю", "любишь", "любят", "любил", ""],
    suchen: ["искать", "ищу", "ищешь", "ищут", "искал", ""],
    zeigen: ["показывать", "показываю", "показываешь", "показывают", "показал", "покажу,покажешь,покажут"],
    öffnen: ["открывать", "открываю", "открываешь", "открывают", "открыл", "открою,откроешь,откроют"],
    tanzen: ["танцевать", "танцую", "танцуешь", "танцуют", "танцевал", ""],
    reisen: ["путешествовать", "путешествую", "путешествуешь", "путешествуют", "путешествовал", ""],
    rauchen: ["курить", "курю", "куришь", "курят", "курил", ""],
    bauen: ["строить", "строю", "строишь", "строят", "построил", "построю,построишь,построят"],
    reparieren: ["ремонтировать", "ремонтирую", "ремонтируешь", "ремонтируют", "отремонтировал", "отремонтирую,отремонтируешь,отремонтируют"],
    studieren: ["учиться (в вузе)", "учусь", "учишься", "учатся", "учился", ""],
    telefonieren: ["звонить (по телефону)", "звоню", "звонишь", "звонят", "звонил", ""],
    wünschen: ["желать", "желаю", "желаешь", "желают", "пожелал", "пожелаю,пожелаешь,пожелают"],
    malen: ["рисовать", "рисую", "рисуешь", "рисуют", "нарисовал", "нарисую,нарисуешь,нарисуют"],
    zählen: ["считать", "считаю", "считаешь", "считают", "посчитал", "посчитаю,посчитаешь,посчитают"],
    schicken: ["посылать", "посылаю", "посылаешь", "посылают", "послал", "пошлю,пошлёшь,пошлют"],
    legen: ["класть", "кладу", "кладёшь", "кладут", "положил", "положу,положишь,положат"],
    stellen: ["ставить", "ставлю", "ставишь", "ставят", "поставил", "поставлю,поставишь,поставят"],
    hoffen: ["надеяться", "надеюсь", "надеешься", "надеются", "надеялся", ""],
    leben: ["жить", "живу", "живёшь", "живут", "жил", ""],
    frühstücken: ["завтракать", "завтракаю", "завтракаешь", "завтракают", "позавтракал", "позавтракаю,позавтракаешь,позавтракают"],
    erklären: ["объяснять", "объясняю", "объясняешь", "объясняют", "объяснил", "объясню,объяснишь,объяснят"],
    bestellen: ["заказывать", "заказываю", "заказываешь", "заказывают", "заказал", "закажу,закажешь,закажут"],
    versuchen: ["пробовать", "пробую", "пробуешь", "пробуют", "попробовал", "попробую,попробуешь,попробуют"],
    verdienen: ["зарабатывать", "зарабатываю", "зарабатываешь", "зарабатывают", "заработал", "заработаю,заработаешь,заработают"],
    benutzen: ["пользоваться", "пользуюсь", "пользуешься", "пользуются", "пользовался", ""],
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
    return zeilen.length ? `<div class="ru-fehler">🚫 ${zeilen.join("")}</div>` : "";
  }

  // ---------- 2026-12-16: Vorlesen in zwei Sprachen (DE / RU) ----------
  function sprich(text, lang) {
    if (!text) return;
    if (window.TTSManager && window.TTSManager.speak) { window.TTSManager.speak(text, lang); return; }
    if (!("speechSynthesis" in window)) return;
    try { speechSynthesis.cancel(); } catch (_) { /* egal */ }
    const u = new SpeechSynthesisUtterance(text);
    u.lang = lang === "ru" ? "ru-RU" : "de-DE";
    speechSynthesis.speak(u);
  }
  window.SL_SPRICH = sprich;
  window.SL_RU = { RU, sechs, vergangen }; // für 🎤 (de_mikrofon.js)
  // jeder Knopf mit data-sprich="de|ru" liest data-text vor
  document.addEventListener("click", (e) => {
    const b = e.target.closest && e.target.closest("[data-sprich]");
    if (!b) return;
    e.preventDefault(); e.stopPropagation();
    sprich(b.dataset.text, b.dataset.sprich);
  });
  const knopf = (text, lang) => `<button type="button" class="ru-ton" data-sprich="${lang}" data-text="${esc(text)}" title="${lang === "ru" ? "прослушать по-русски" : "auf Deutsch anhören"}">🔊 ${lang.toUpperCase()}</button>`;
  window.SL_KNOPF = knopf;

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
  function kurz(r, cfg) {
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
    const sa = cfg.satzart === "frage" ? ["die Frage (Ja/Nein)", "вопрос «да / нет»", "?"] : cfg.satzart === "wfrage" ? ["die W-Frage", "вопрос с W-словом", "?"]
      : cfg.verneinung ? ["die Verneinung", "отрицание", "–"] : ["die Behauptung", "утверждение", "+"];
    chips.push(["wort", sa[2], "", (cfg.verneinung && cfg.satzart !== "aussage" ? sa[0] + " + nicht" : sa[0]), sa[1]]);
    return `<div class="ru-kurz">` + chips.map(([key, ic, wort, de, ru, k]) =>
      `<button type="button" class="ru-chip${k ? " " + k : ""}" data-ziel="${key}" title="подробнее – откроется объяснение"><span>${ic} ${wort ? `<b>${esc(wort)}</b> = ` : ""}${esc(de)}</span><small>${esc(ru)}</small></button>`).join("") + `</div>`;
  }

  function oeffne(key) {
    const d = document.querySelector(`#ekWrap .ek-block[data-ek="${key}"]`);
    if (!d) return;
    d.open = true;
    d.scrollIntoView({ behavior: "smooth", block: "start" });
    d.classList.remove("ru-blink"); void d.offsetWidth; d.classList.add("ru-blink");
  }

  const css = `
  .ru-box { margin: 8px 0; display: grid; gap: 6px; }
  .ru-uebers { padding: 6px 12px; border-left: 5px solid #1a7f37; border-radius: 8px; background: color-mix(in srgb, #1a7f37 7%, transparent); font-size: 1.15rem; }
  .ru-uebers small { color: #57606a; font-size: .8rem; }
  .ru-kurz { display: flex; flex-wrap: wrap; gap: 6px; }
  .ru-chip { display: flex; flex-direction: column; align-items: flex-start; text-align: left; font: inherit; font-size: .95rem; line-height: 1.25; padding: 5px 10px; border: 2px solid #d0d7de; border-radius: 10px; background: #f6f8fa; color: inherit; cursor: pointer; }
  .ru-chip small { color: #57606a; font-size: .78rem; }
  .ru-chip:hover { border-color: #1f6feb; background: #ddf4ff; }
  .ru-chip.schwach { border-color: #1a7f37; } .ru-chip.stark { border-color: #cf222e; } .ru-chip.gemischt { border-color: #d4a72c; }
  .ru-ton { font: inherit; font-size: .8rem; padding: 2px 7px; margin-right: 2px; border: 1px solid #d0d7de; border-radius: 12px; background: #fff; color: inherit; cursor: pointer; vertical-align: middle; }
  .ru-ton:hover { border-color: #1f6feb; background: #ddf4ff; }
  html[data-theme="dark"] .ru-ton { background: transparent; }
  .ru-zurueck { margin-top: 8px; font-size: .85rem; }
  .ru-tipp { font-size: .8rem; color: #57606a; }
  .ru-fehler { line-height: 1.5; }
  .ru-fehler s { color: #cf222e; }
  .ru-fehler small { color: #57606a; }
  @keyframes ruBlink { 0% { box-shadow: 0 0 0 4px #d4a72c; } 100% { box-shadow: 0 0 0 0 transparent; } }
  .ru-blink { animation: ruBlink 1.6s ease-out; }
  html[data-theme="dark"] .ru-chip { background: transparent; }
  `;

  let letzterText = "";
  function zeige(e) {
    const { r, cfg } = e.detail || {};
    let box = document.getElementById("ruBox");
    const out = document.getElementById("deSentenceOutput");
    if (!out) return;
    if (!box) {
      box = document.createElement("div");
      box.id = "ruBox"; box.className = "ru-box";
      out.parentNode.insertBefore(box, out.nextSibling);
      // ein anderer Satz (z. B. „Satz eingeben“) → die Kurzinfo gilt nicht mehr
      new MutationObserver(() => { if (out.textContent.trim() !== letzterText) box.innerHTML = ""; }).observe(out, { childList: true, characterData: true, subtree: true });
      box.addEventListener("click", (ev) => { const b = ev.target.closest(".ru-chip"); if (b) oeffne(b.dataset.ziel); });
    }
    letzterText = r && r.text ? r.text.trim() : "";
    if (!r || !r.text || r.fehler || !cfg) { box.innerHTML = ""; return; }
    const ru = russisch(cfg);
    box.innerHTML =
      (ru ? `<div class="ru-uebers">${knopf(r.text, "de")} ${knopf(ru, "ru")} 🇷🇺 ${esc(ru)} ${["ich", "du"].includes(cfg.subj.pronomen.id) && !["praesens", "futur1"].includes(cfg.tense) ? `<small>(мужской род; женщина: «-ла»)</small>` : ""}</div>` : "") +
      kurz(r, cfg) + `<div class="ru-tipp">Нажмите на карточку – откроется подробное объяснение этого пункта.</div>`;
    // „So nicht“ – ganz unten in der Erklärung, zugeklappt
    const f = fehler(cfg), wrap = document.getElementById("ekWrap");
    // in jedem Schritt: zurück zur Kurzinfo
    if (wrap) wrap.querySelectorAll(".ek-block[data-ek] > .ek-inhalt").forEach((x) => {
      const b = document.createElement("button");
      b.type = "button"; b.className = "btn ru-zurueck"; b.textContent = "⬆ zurück zur Kurzinfo · назад к сводке";
      b.addEventListener("click", () => { box.scrollIntoView({ behavior: "smooth", block: "center" }); });
      x.appendChild(b);
    });
    if (f && wrap) {
      const d = document.createElement("details");
      d.className = "ek-block"; d.dataset.ek = "fehler";
      d.innerHTML = `<summary><span class="ek-nr">!</span> So nicht · так нельзя – типичные ошибки</summary><div class="ek-inhalt">${f}</div>`;
      wrap.appendChild(d);
    }
  }

  function start() {
    const st = document.createElement("style"); st.textContent = css; document.head.appendChild(st);
    document.addEventListener("sl:satz", zeige);
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", start); else start();
})();
