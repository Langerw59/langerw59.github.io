/* =====================================================================
   Satzlabor (alle Sprachen) – gemeinsame Bausteine (2026-12-16)
   - das russische Verb-Wörterbuch (Schlüssel: der deutsche Infinitiv)
     + ruSatz(): ein russischer Satz aus Person + Verb + Zeit
   - sprich() / knopf(): Vorlesen DE / EN / RU (🔊-Knöpfe)
   - kurzBox(): unter dem Satz: 🇷🇺 Übersetzung + Kurzinfo-Karten,
     jede Karte öffnet den Schritt der Erklärung (data-ek)
   Wird von de_russisch.js (Deutsch) und en_plus.js (English) benutzt.
   ===================================================================== */
(function () {
  "use strict";
  const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));

  // inf_ru, я, ты, они, Vergangenheit (m oder „m|f“), Zukunft perfektiv „я,ты,они“ ("" = буду + inf)
  // Statt 3 Formen gehen auch alle 6: „я,ты,он,мы,вы,они“
  const RU = {
    gehen: ["идти", "иду", "идёшь", "идут", "пошёл|пошла", "пойду,пойдёшь,пойдут"],
    // 2026-12-16: für den Imperativ (Beruhig dich! · Lass mich!)
    beruhigen: ["успокаиваться", "успокаиваюсь", "успокаиваешься", "успокаиваются", "успокоился", "успокоюсь,успокоишься,успокоятся"],
    lassen: ["оставлять", "оставляю", "оставляешь", "оставляют", "оставил", "оставлю,оставишь,оставят"],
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
    bellen: ["лаять", "лаю", "лаешь", "лают", "лаял", ""], // 2026-12-18
    kratzen: ["царапать", "царапаю", "царапаешь", "царапают", "царапал", ""],
    reden: ["разговаривать", "разговариваю", "разговариваешь", "разговаривают", "разговаривал", ""],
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

  // 2026-12-16: weitere Vergangenheitsformen, die man oft sagt (nur zum Erkennen per 🎤)
  const MEHR_VERG = {
    gehen: ["ушёл|ушла", "шёл|шла", "ходил"], kommen: ["приехал", "пришёл|пришла"], fahren: ["уехал", "ехал", "ездил", "приехал"],
    laufen: ["бежал", "убежал", "бегал"], fliegen: ["улетел", "летел", "летал"], essen: ["ел", "съел"], trinken: ["выпил"],
    schwimmen: ["поплыл", "плыл"], bleiben: ["оставался"], schlafen: ["поспал", "уснул"], arbeiten: ["поработал"],
    lesen: ["читал"], schreiben: ["писал"], kochen: ["готовил"], machen: ["делал"], kaufen: ["покупал"],
    sehen: ["увидел"], hören: ["услышал"], sagen: ["говорил"], sprechen: ["сказал", "поговорил"], warten: ["подождал"],
    waschen: ["мыл"], spielen: ["поиграл"], lernen: ["выучил"], wohnen: ["прожил"], reisen: ["поехал"], helfen: ["помогал"],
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

  // ---------- ein russischer Satz ----------
  // e = { person: ich|du|er|sie|es|wir|ihr|sie_pl|Sie_formal, inf: deutscher Infinitiv, zeit: "jetzt"|"vorher"|"spaeter", neg, frage }
  function ruSatz(e) {
    const d = RU[e.inf], p = PERS[e.person];
    if (!d || !p) return null;
    const [inf, ich, du, sie, verg, fut] = d;
    let verb;
    if (e.zeit === "jetzt") verb = ich ? sechs(ich, du, sie)[p[1]] : null;
    else if (e.zeit === "spaeter") verb = fut ? sechs(...(fut.split(",").length === 6 ? [fut, "", ""] : fut.split(",")))[p[1]] : BUDU[p[1]] + " " + inf;
    else if (e.zeit === "vorher") verb = verg ? vergangen(verg)[p[2]] : null;
    if (!verb) return null;
    let s = p[0] + " " + (e.neg ? "не " : "") + verb;
    s = s.charAt(0).toUpperCase() + s.slice(1);
    return s + (e.frage ? "?" : ".");
  }
  const weiblichHinweis = (e) => ["ich", "du"].includes(e.person) && e.zeit === "vorher" ? `<small>(мужской род; женщина: «-ла»)</small>` : "";

  // ---------- Vorlesen in mehreren Sprachen ----------
  const LANG = { de: "de-DE", en: "en-GB", ru: "ru-RU" };
  function sprich(text, lang) {
    if (!text) return;
    if (window.TTSManager && window.TTSManager.speak) { window.TTSManager.speak(text, lang); return; }
    if (!("speechSynthesis" in window)) return;
    try { speechSynthesis.cancel(); } catch (_) { /* egal */ }
    const u = new SpeechSynthesisUtterance(text);
    u.lang = LANG[lang] || lang;
    speechSynthesis.speak(u);
  }
  document.addEventListener("click", (e) => {
    const b = e.target.closest && e.target.closest("[data-sprich]");
    if (!b) return;
    e.preventDefault(); e.stopPropagation();
    sprich(b.dataset.text, b.dataset.sprich);
  });
  const TITEL = { ru: "прослушать по-русски", de: "auf Deutsch anhören", en: "listen in English" };
  const knopf = (text, lang) => `<button type="button" class="ru-ton" data-sprich="${lang}" data-text="${esc(text)}" title="${TITEL[lang] || ""}">🔊 ${lang.toUpperCase()}</button>`;

  // ---------- die Box unter dem Satz ----------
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
  let cssDa = false;
  function oeffne(wrap, key) {
    const d = wrap && wrap.querySelector(`.ek-block[data-ek="${key}"]`);
    if (!d) return;
    d.classList.remove("ek-verdeckt"); // 2026-12-18: im Schritt-Modus versteckt → zeigen
    d.open = true;
    d.scrollIntoView({ behavior: "smooth", block: "start" });
    d.classList.remove("ru-blink"); void d.offsetWidth; d.classList.add("ru-blink");
  }
  // o = { outId, wrapId, text, lang ("de"|"en"), ru, ruHinweis, chips: [[key, icon, wort, label, ru, cls]], fehlerHtml, fehlerTitel, zurueck }
  function kurzBox(o) {
    if (!cssDa) { const st = document.createElement("style"); st.textContent = css; document.head.appendChild(st); cssDa = true; }
    const out = document.getElementById(o.outId);
    if (!out) return;
    let box = document.getElementById("ruBox");
    if (!box) {
      box = document.createElement("div");
      box.id = "ruBox"; box.className = "ru-box";
      out.parentNode.insertBefore(box, out.nextSibling);
      // ein anderer Satz (z. B. „Satz eingeben“) → die Kurzinfo gilt nicht mehr
      new MutationObserver(() => { if (out.textContent.trim() !== box.dataset.text) box.innerHTML = ""; }).observe(out, { childList: true, characterData: true, subtree: true });
      box.addEventListener("click", (ev) => { const b = ev.target.closest(".ru-chip"); if (b) oeffne(document.getElementById(box.dataset.wrap), b.dataset.ziel); });
    }
    box.dataset.text = (o.text || "").trim();
    box.dataset.wrap = o.wrapId || "ekWrap";
    if (!o.text) { box.innerHTML = ""; return; }
    const chips = (o.chips || []).map(([key, ic, wort, de, ru, k]) =>
      `<button type="button" class="ru-chip${k ? " " + k : ""}" data-ziel="${key}" title="подробнее – откроется объяснение"><span>${ic} ${wort ? `<b>${esc(wort)}</b> = ` : ""}${esc(de)}</span><small>${esc(ru)}</small></button>`).join("");
    box.innerHTML =
      `<div class="ru-uebers">${knopf(o.text, o.lang)} ${o.ru ? knopf(o.ru, "ru") + " 🇷🇺 " + esc(o.ru) + " " + (o.ruHinweis || "") : ""}</div>` +
      `<div class="ru-kurz">${chips}${window.SL_TIPP ? window.SL_TIPP("Нажмите на карточку – откроется подробное объяснение этого пункта.") : '<div class="ru-tipp">Нажмите на карточку – откроется подробное объяснение этого пункта.</div>'}</div>`;
    const wrap = document.getElementById(box.dataset.wrap);
    if (!wrap) return;
    wrap.querySelectorAll(".ek-block[data-ek] > .ek-inhalt").forEach((x) => {
      const b = document.createElement("button");
      b.type = "button"; b.className = "btn ru-zurueck"; b.textContent = o.zurueck || "⬆ zurück zur Kurzinfo · назад к сводке";
      b.addEventListener("click", () => { box.scrollIntoView({ behavior: "smooth", block: "center" }); });
      x.appendChild(b);
    });
    if (o.fehlerHtml) {
      const d = document.createElement("details");
      d.className = "ek-block"; d.dataset.ek = "fehler";
      // 2026-12-18: im Schritt-Modus (Weiter ➜) ist das der letzte Schritt
      if (wrap.querySelector(".ek-weiter")) { d.classList.add("ek-verdeckt"); d.dataset.i = String(wrap.querySelectorAll(".ek-block[data-i]").length); d.dataset.titel = "So nicht · типичные ошибки"; }
      d.innerHTML = `<summary><span class="ek-nr">!</span> ${o.fehlerTitel || "So nicht · так нельзя – типичные ошибки"}</summary><div class="ek-inhalt">${o.fehlerHtml}</div>`;
      wrap.appendChild(d);
    }
  }

  // ---------- 🎤 Russisch verstehen: „я поеду“ → {person, inf, zeit, neg, frage} ----------
  const PERS6 = ["ich", "du", "er", "wir", "ihr", "sie_pl"];
  const RU_PRON = { "я": "ich", "ты": "du", "он": "er", "она": "sie", "оно": "es", "мы": "wir", "вы": "ihr", "они": "sie_pl" };
  const BUDU_P = { "буду": "ich", "будешь": "du", "будет": "er", "будем": "wir", "будете": "ihr", "будут": "sie_pl" };
  let RU_INDEX = null; // Form → [{inf, zeit, person|null}]
  function ruIndex() {
    if (RU_INDEX) { gelerntInIndex(); return RU_INDEX; }
    RU_INDEX = {};
    const R = { RU, sechs, vergangen };
    const add = (form, e) => {
      form = String(form || "").toLowerCase().replace(/ё/g, "е").trim();
      if (!form) return;
      (RU_INDEX[form] = RU_INDEX[form] || []).push(e);
    };
    // 2026-12-18: weitere russische Wörter für dasselbe deutsche Verb (слушать → hören)
    const EXTRA = [["hören", ["слушать", "слушаю", "слушаешь", "слушают", "слушал", ""]]];
    Object.entries(R.RU).concat(EXTRA).forEach(([inf, d]) => {
      const [infRu, ich, du, sie, verg, fut] = d;
      add(infRu, { inf, zeit: "inf" });
      if (ich) R.sechs(ich, du, sie).forEach((f, i) => add(f, { inf, zeit: "praesens", person: PERS6[i] }));
      if (verg) R.vergangen(verg).forEach((f, i) => add(f, { inf, zeit: "perfekt", person: [null, "sie", "es", "pl"][i] }));
      (MEHR_VERG[inf] || []).forEach((v) => R.vergangen(v).forEach((f, i) => add(f, { inf, zeit: "perfekt", person: [null, "sie", "es", "pl"][i] })));
      // auch die unvollendete Vergangenheit aus dem Infinitiv: мыть → мыл, мыла …; работать → работал
      const m = /^([а-яё]+[аяеиуыо])(ть)(ся)?$/.exec(infRu);
      if (m) R.vergangen(m[1] + "л" + (m[3] ? "ся" : "")).forEach((f, i) => add(f, { inf, zeit: "perfekt", person: [null, "sie", "es", "pl"][i] }));
      if (fut) {
        const t = fut.split(",");
        (t.length === 6 ? t : R.sechs(t[0], t[1], t[2])).forEach((f, i) => add(f, { inf, zeit: "futur1", person: PERS6[i] }));
      }
    });
    gelerntInIndex();
    return RU_INDEX;
  }
  const neuIndex = () => { RU_INDEX = null; GELERNT_DA = false; };
  // 2026-12-18: gelernte russische Wörter (vom Mikrofon: «лает» → bellen), im Browser gespeichert
  const K_GELERNT = "satzlabor_ru_gelernt";
  let GELERNT_DA = false;
  function personAusEndung(f) {
    if (/(л|ла|ло|ли|лся|лась|лись)$/.test(f)) return { zeit: "perfekt", person: /ли(сь)?$/.test(f) ? "pl" : /ла(сь)?$/.test(f) ? "sie" : null };
    if (/(ю|у|юсь|усь)$/.test(f)) return { zeit: "praesens", person: "ich" };
    if (/(ешь|ишь|ешься|ишься)$/.test(f)) return { zeit: "praesens", person: "du" };
    if (/(ем|им|емся|имся)$/.test(f)) return { zeit: "praesens", person: "wir" };
    if (/(ете|ите|етесь|итесь)$/.test(f)) return { zeit: "praesens", person: "ihr" };
    if (/(ют|ут|ят|ат|ются|утся|ятся|атся)$/.test(f)) return { zeit: "praesens", person: "sie_pl" };
    if (/(ть|ться|ти)$/.test(f)) return { zeit: "inf" };
    return { zeit: "praesens", person: "er" };
  }
  function gelernt() { try { return JSON.parse(localStorage.getItem(K_GELERNT) || "{}") || {}; } catch (_) { return {}; } }
  function lerneRu(form, inf) {
    form = String(form || "").toLowerCase().replace(/ё/g, "е").trim();
    if (!form || !inf) return;
    const g = gelernt(); g[form] = inf;
    try { localStorage.setItem(K_GELERNT, JSON.stringify(g)); } catch (_) { /* egal */ }
    GELERNT_DA = false;
  }
  function gelerntInIndex() {
    if (GELERNT_DA || !RU_INDEX) return;
    GELERNT_DA = true;
    Object.entries(gelernt()).forEach(([form, inf]) => {
      const pz = personAusEndung(form);
      (RU_INDEX[form] = RU_INDEX[form] || []).unshift(Object.assign({ inf }, pz));
    });
  }
  // filter(inf) → true, wenn das Verb auf dieser Seite gilt
  // 2026-12-16: „кушать“ = „есть“ (разговорное) – dieselben deutschen Formen (essen)
  const KUSHAT = { "кушать": "есть", "покушать": "поесть", "кушаю": "ем", "кушаешь": "ешь", "кушает": "ест", "кушаем": "едим",
    "кушаете": "едите", "кушают": "едят", "кушал": "ел", "кушала": "ела", "кушали": "ели", "покушаю": "поем", "покушаем": "поедим" };
  // „пойдём / давай(те)“ ohne „мы“ = приглашение (lass uns …), не просто будущее время
  const EINLADUNG = ["пойдем", "пойдемте", "давай", "давайте", "поедем", "поедемте"];
  // 2026-12-16: повелительное наклонение (der Imperativ): форма для «ты» → немецкий глагол
  //   для «вы» – автоматически: -ся → -тесь (успокойся → успокойтесь), иначе + те (иди → идите)
  const RU_IMP_DU = {
    "успокойся": "beruhigen", "успокаивайся": "beruhigen", "оставь": "lassen", "оставляй": "lassen",
    "иди": "gehen", "пойди": "gehen", "уходи": "gehen", "приходи": "kommen", "приди": "kommen",
    "езжай": "fahren", "поезжай": "fahren", "беги": "laufen", "останься": "bleiben", "оставайся": "bleiben",
    "делай": "machen", "сделай": "machen", "работай": "arbeiten", "учись": "lernen", "учи": "lernen", "играй": "spielen",
    "ешь": "essen", "поешь": "essen", "пей": "trinken", "выпей": "trinken", "попей": "trinken", "спи": "schlafen",
    "купи": "kaufen", "покупай": "kaufen", "заплати": "bezahlen", "плати": "bezahlen", "продай": "verkaufen",
    "дай": "geben", "возьми": "nehmen", "бери": "nehmen", "принеси": "bringen", "неси": "bringen",
    "забери": "holen", "скажи": "sagen", "говори": "sprechen", "слушай": "hören", "послушай": "hören",
    "смотри": "sehen", "посмотри": "sehen", "спроси": "fragen", "думай": "denken", "подумай": "denken",
    "помоги": "helfen", "помогай": "helfen", "начни": "beginnen", "начинай": "anfangen", "жди": "warten", "подожди": "warten",
    "читай": "lesen", "прочитай": "lesen", "пиши": "schreiben", "напиши": "schreiben", "пой": "singen", "плавай": "schwimmen",
    "сиди": "sitzen", "найди": "finden", "забудь": "vergessen", "позвони": "anrufen", "звони": "anrufen",
    "открой": "öffnen", "закрой": "schließen", "ищи": "suchen", "найди": "finden", "покажи": "zeigen", "вымой": "waschen", "мой": "waschen",
    "готовь": "kochen", "приготовь": "kochen", "радуйся": "freuen", "смейся": "lachen", "отвечай": "antworten", "ответь": "antworten",
    "расскажи": "erzählen", "рассказывай": "erzählen", "будь": "sein", "стой": "stehen", "лежи": "liegen", "лети": "fliegen",
    "танцуй": "tanzen", "кури": "rauchen", "объясни": "erklären", "попробуй": "versuchen", "пользуйся": "benutzen",
    "люби": "lieben", "закажи": "bestellen", "надейся": "hoffen", "живи": "leben", "заботься": "kümmern", "вспомни": "erinnern",
    "не злись": "ärgern", "злись": "ärgern", "благодари": "danken", "прекрати": "aufhören", "перестань": "aufhören", "береги": "aufpassen",
  };
  let RU_IMP = null;
  function ruImp() {
    if (RU_IMP) return RU_IMP;
    RU_IMP = {};
    Object.entries(RU_IMP_DU).forEach(([f, inf]) => {
      const f0 = f.replace(/^не /, "");
      RU_IMP[f0] = { inf, person: "du" };
      const vy = /(ся|сь)$/.test(f0) ? f0.replace(/(ся|сь)$/, "тесь") : f0 + "те";
      RU_IMP[vy] = { inf, person: "ihr" };
    });
    return RU_IMP;
  }

  // Deutsch → Russisch: der Imperativ (beruhigen, du → «Успокойся!»)
  function ruImperativ(inf, person, neg) {
    const f = Object.keys(RU_IMP_DU).find((k) => RU_IMP_DU[k] === inf && !k.startsWith("не "));
    if (!f) return null;
    const vy = person === "ihr" || person === "Sie_formal";
    const form = vy ? (/(ся|сь)$/.test(f) ? f.replace(/(ся|сь)$/, "тесь") : f + "те") : f;
    const t = (neg ? "не " : "") + form;
    return t.charAt(0).toUpperCase() + t.slice(1) + "!";
  }

  function parseRu(text, filter) {
    const w = text.toLowerCase().replace(/ё/g, "е").replace(/[.,!?;:«»"]/g, " ").split(/\s+/).filter(Boolean);
    const orig = {}; w.forEach((x, i) => { if (KUSHAT[x]) { orig[KUSHAT[x]] = x; w[i] = KUSHAT[x]; } });
    // 2026-12-16: der Imperativ – «успокойся (ты)», «оставь меня», «не уходи», «принесите воды»
    {
      const imp = ruImp();
      const i = w.findIndex((x) => imp[x.replace(/ё/g, "е")] && (!filter || filter(imp[x].inf)));
      const pronVorher = w.slice(0, Math.max(i, 0)).some((x) => RU_PRON[x]);
      if (i >= 0 && !pronVorher && !/\?/.test(text)) {
        const e = imp[w[i]];
        const vy = w.includes("вы") || e.person === "ihr";
        return { person: vy ? (w.includes("вы") && e.person === "du" ? "Sie_formal" : "ihr") : "du", inf: e.inf, zeit: "praesens",
          neg: w[i - 1] === "не", frage: false, imperativ: true, rest: w.filter((x, k) => k !== i && x !== "не" && !RU_PRON[x]).join(" ") };
      }
    }
    const idx = ruIndex();
    let person = null, neg = false, frage = /\?/.test(text), zeit = null, inf = null, budu = null;
    w.forEach((x) => {
      if (RU_PRON[x] && !person) person = RU_PRON[x];
      else if (x === "не") neg = true;
      else if (x === "ли") frage = true;
      else if (BUDU_P[x]) budu = BUDU_P[x];
    });
    for (const x of w) {
      const t = idx[x];
      if (!t) continue;
      const e = t.find((y) => !filter || filter(y.inf));
      if (!e) continue;
      inf = e.inf;
      if (e.zeit === "inf") { zeit = budu ? "futur1" : null; if (!person && budu) person = budu; }
      else {
        zeit = e.zeit;
        if (!person) person = e.person === "pl" ? "wir" : e.person || "ich";
      }
      break;
    }
    if (!inf) return { fehler: "глагол не найден / das Verb ist nicht in der Datenbank", woerter: w };
    // 2026-12-16: ein zweites Verb („пойдём есть“) – das Programm baut noch nur EIN Verb → ehrlich sagen
    let zweites = null;
    for (const x of w) {
      const t = idx[x];
      const e = t && t.find((y) => (!filter || filter(y.inf)) && y.inf !== inf);
      if (e) { zweites = { ru: orig[x] || x, inf: e.inf }; break; }
    }
    const einladung = !w.some((x) => RU_PRON[x]) && w.some((x) => EINLADUNG.includes(x));
    return { person: person || "ich", inf, zeit: zeit || "praesens", neg, frage, zweites, einladung };
  }


  window.SL = { lerneRu, gelernt, esc, RU, sechs, vergangen, ruSatz, weiblichHinweis, sprich, knopf, kurzBox, parseRu, neuIndex, ruImperativ };
  // alte Namen (de_stufen.js, de_mikrofon.js)
  window.SL_RU = { RU, sechs, vergangen };
  window.SL_SPRICH = sprich;
  window.SL_KNOPF = knopf;
})();
