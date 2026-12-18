// ============================================================
// Die gleichbedeutenden Wörter (die Synonyme) der Grammatik
// 2026-11-19: angelegt mit Claude
// DE: Ein Begriff hat oft mehrere Namen (unregelmäßig = irregular ≈ stark).
//     Die Grammatik-Seite markiert diese Wörter (gepunktet unterstrichen)
//     und zeigt am Ende jeder Regel „🔁 gleichbedeutende Wörter“.
// RU: Один термин – несколько названий. На странице «die Grammatik» такие слова
//     подчёркнуты точками (нажать – подсказка), а в конце правила – сноска.
//
// Aufbau:
//   namen – was angezeigt wird (= gleich, ≈ ungefähr gleich)
//   ru    – auf Russisch
//   such  – Wörter, nach denen im Text gesucht wird (Anfang des Wortes; Endungen erlaubt)
//   nicht – Wörter, die NICHT gemeint sind (z. B. Prädikativ ≠ Prädikat)
// Neue Einträge einfach unten anhängen.
// ============================================================
window.GRAMMATIK_SYNONYME = [
  // --- das Verb ---
  { namen: "unregelmäßig = irregular ≈ stark (das starke Verb)", ru: "неправильный глагол", such: ["unregelmäßig", "irregular", "starke Verb", "starken Verb"] },
  { namen: "regelmäßig = regular ≈ schwach (das schwache Verb)", ru: "правильный глагол", such: ["regelmäßig", "regular", "schwache Verb", "schwachen Verb"] },
  { namen: "das Hilfsverb = auxiliary verb", ru: "вспомогательный глагол", such: ["Hilfsverb", "auxiliary"] },
  { namen: "das Modalverb = modal verb", ru: "модальный глагол", such: ["Modalverb"] },
  { namen: "die Konjugation = die Beugung des Verbs (konjugieren)", ru: "спряжение – проще: изменение глагола (по лицам: ich gehe, du gehst; и по временам)", such: ["Konjugation", "konjugier", "Beugung"] },
  { namen: "die Deklination = die Beugung des Nomens (deklinieren)", ru: "склонение – проще: изменение существительного, артикля, прилагательного по падежам (der Hund → den Hund)", such: ["Deklination", "dekliniert", "deklinieren"] },
  { namen: "die Zeitform = das Tempus = tense", ru: "время глагола", such: ["Zeitform", "Tempus"] },
  { namen: "das Präsens = die Gegenwart ≈ Present Simple", ru: "настоящее время", such: ["Präsens", "Gegenwart", "Present Simple"] },
  { namen: "das Präteritum = das Imperfekt = die 1. Vergangenheit ≈ Past Simple", ru: "простое прошедшее", such: ["Präteritum", "Imperfekt", "Past Simple"] },
  { namen: "das Perfekt = die vollendete Gegenwart = die 2. Vergangenheit ≈ Present Perfect", ru: "перфект (прошедшее разговорное)", such: ["Perfekt", "Present Perfect"] },
  { namen: "das Plusquamperfekt = die Vorvergangenheit = die 3. Vergangenheit ≈ Past Perfect", ru: "предпрошедшее время", such: ["Plusquamperfekt", "Vorvergangenheit", "Past Perfect"] },
  { namen: "das Futur II = die vollendete Zukunft ≈ Future Perfect", ru: "будущее совершённое (к моменту в будущем уже сделано)", such: ["Futur II", "vollendete Zukunft", "Future Perfect"] },
  { namen: "das Futur I = die Zukunft ≈ will + Infinitiv", ru: "будущее время", such: ["Futur", "Zukunft"], nicht: ["Futur II", "Zukunft ≈ Future"] },
  { namen: "der Infinitiv = die Grundform = die Nennform = V1", ru: "начальная (неопределённая) форма", such: ["Infinitiv", "Grundform", "Nennform", "V1"] },
  { namen: "das Partizip I = das Mittelwort der Gegenwart = present participle (-ing)", ru: "причастие настоящего времени", such: ["Partizip I"] },
  { namen: "das Partizip II = das Mittelwort der Vergangenheit = V3 = past participle", ru: "причастие прошедшего времени", such: ["Partizip II", "V3", "past participle"] },
  { namen: "der Imperativ = die Befehlsform", ru: "повелительное наклонение", such: ["Imperativ", "Befehlsform"] },
  { namen: "der Konjunktiv II = die Möglichkeitsform ≈ conditional (would)", ru: "сослагательное наклонение («бы»)", such: ["Konjunktiv II", "Möglichkeitsform", "conditional"] },
  // --- die Wortarten ---
  { namen: "das Substantiv = das Nomen = das Hauptwort = noun", ru: "имя существительное", such: ["Substantiv", "Nomen", "Hauptwort"] },
  { namen: "das Verb = das Zeitwort = das Tätigkeitswort = verb", ru: "глагол", such: ["Verb", "Zeitwort", "Tätigkeitswort"] },
  { namen: "das Adjektiv = das Eigenschaftswort = adjective", ru: "имя прилагательное", such: ["Adjektiv", "Eigenschaftswort", "adjective"] },
  { namen: "das Adverb = das Umstandswort = adverb", ru: "наречие", such: ["Adverb", "Umstandswort", "adverb"] },
  { namen: "das Pronomen = das Fürwort = pronoun", ru: "местоимение", such: ["Pronomen", "Fürwort", "pronoun"] },
  { namen: "die Präposition = das Verhältniswort = preposition", ru: "предлог", such: ["Präposition", "Verhältniswort", "preposition"] },
  { namen: "der Artikel = das Geschlechtswort = article", ru: "артикль", such: ["Artikel", "Geschlechtswort"] },
  { namen: "die Konjunktion = das Bindewort = conjunction", ru: "союз", such: ["Konjunktion", "Bindewort"] },
  // --- die Fälle ---
  { namen: "der Kasus = der Fall", ru: "падеж", such: ["Kasus"] },
  { namen: "der Nominativ = der 1. Fall = der Wer-Fall", ru: "именительный падеж", such: ["Nominativ", "Wer-Fall"] },
  { namen: "der Genitiv = der 2. Fall = der Wessen-Fall", ru: "родительный падеж", such: ["Genitiv", "Wessen-Fall"] },
  { namen: "der Dativ = der 3. Fall = der Wem-Fall", ru: "дательный падеж", such: ["Dativ", "Wem-Fall"] },
  { namen: "der Akkusativ = der 4. Fall = der Wen-Fall", ru: "винительный падеж", such: ["Akkusativ", "Wen-Fall"] },
  // --- der Satz ---
  { namen: "das Subjekt = der Satzgegenstand", ru: "подлежащее", such: ["Subjekt", "Satzgegenstand"] },
  { namen: "das Prädikat = die Satzaussage", ru: "сказуемое", such: ["Prädikat", "Satzaussage"], nicht: ["Prädikativ"] },
  { namen: "das Prädikativ = die Gleichsetzung (nach sein, werden, bleiben)", ru: "именная часть сказуемого", such: ["Prädikativ"] },
  { namen: "das Objekt = die Ergänzung", ru: "дополнение", such: ["Objekt"] },
  { namen: "der Nebensatz = der Gliedsatz", ru: "придаточное предложение", such: ["Nebensatz", "Nebensätze"] },
  { namen: "der Aussagesatz = der Behauptungssatz = der Deklarativsatz = statement", ru: "повествовательное предложение", such: ["Aussagesatz", "Behauptungssatz", "Deklarativsatz"] },
  { namen: "die Verbzweitstellung = die V2-Stellung (das Verb auf Platz 2)", ru: "глагол на втором месте", such: ["Verbzweitstellung"] },
  { namen: "die Inversion = die Umstellung (das Subjekt steht nach dem Verb)", ru: "обратный порядок слов", such: ["Inversion"] },
  { namen: "das finite Verb = die Personalform = die gebeugte Form", ru: "личная форма глагола", such: ["finite Verb", "finiten Verb", "Personalform"] },
  { namen: "das Satzglied = der Satzteil", ru: "член предложения", such: ["Satzglied"] }
  // 2026-11-25
  ,{ namen: "Present Continuous = Present Progressive ≈ die Verlaufsform der Gegenwart (am / is / are + -ing)", ru: "настоящее длительное", such: ["Present Continuous", "Present Progressive", "Verlaufsform"] }
  ,{ namen: "Future Simple = will-future ≈ das Futur I", ru: "простое будущее", such: ["Future Simple", "will-future"] }
  ,{ namen: "der unbestimmte Artikel = indefinite article (a / an, ein / eine)", ru: "неопределённый артикль", such: ["unbestimmte Artikel", "indefinite article"] }
  ,{ namen: "das Zahlwort = das Numerale = numeral", ru: "числительное", such: ["Zahlwort", "Numerale", "numeral"] }
  ,{ namen: "die Rektion – ein Verb / eine Präposition verlangt einen bestimmten Fall", ru: "управление (глагол или предлог требует падеж)", such: ["Rektion"] }
  ,{ namen: "die Wechselpräposition = die Präposition mit Dativ oder Akkusativ (Wo? / Wohin?)", ru: "предлог двойного управления", such: ["Wechselpräposition"] }
  ,{ namen: "das Verb mit fester Präposition = das präpositionale Verb = das Präpositionalverb ≈ prepositional verb (warten auf, wait for)", ru: "глагол с постоянным предлогом (с управлением)", such: ["fester Präposition", "präpositionale Verb", "Präpositionalverb"] }
  ,{ namen: "das Präpositionalobjekt = das Objekt mit Präposition (Worauf? Woran?)", ru: "предложное дополнение", such: ["Präpositionalobjekt"] }
  ,{ namen: "die Vorsilbe = das Präfix (beim trennbaren Verb: an-, auf-, aus- …)", ru: "приставка", such: ["Vorsilbe", "Präfix"] }
  ,{ namen: "das Gerundium = gerund = das substantivierte Verb (-ing als Nomen: reading = das Lesen)", ru: "герундий", such: ["Gerundium", "gerund"] }
  ,{ namen: "das Vollverb = das Hauptverb = main verb (≠ das Hilfsverb)", ru: "смысловой (полнозначный) глагол", such: ["Vollverb", "Hauptverb", "main verb"] }
  ,{ namen: "V2 = das Präteritum = past simple = die 2. Form", ru: "вторая форма глагола", such: ["V2"] }
  // 2026-12-08
  ,{ namen: "das Kopulaverb = die Kopula = das Bindeverb ≈ linking verb (sein / to be + das Adjektiv)", ru: "глагол-связка", such: ["Kopulaverb", "Kopula", "Bindeverb", "linking verb"] }
  // 2026-12-09
  ,{ namen: "das trennbare Verb = das Partikelverb ≈ unfest zusammengesetztes Verb (an-, ab-, vor- …)", ru: "глагол с отделяемой приставкой", such: ["trennbare Verb", "trennbaren Verb", "Partikelverb"] }
  ,{ namen: "das untrennbare Verb = das Präfixverb (im engeren Sinn) ≈ fest zusammengesetztes Verb (be-, ver-, er- …)", ru: "глагол с неотделяемой приставкой", such: ["untrennbare Verb", "untrennbaren Verb", "Präfixverb"] }
  ,{ namen: "die Satzklammer = die Verbklammer (das finite Verb … der Rest am Ende)", ru: "рамочная конструкция", such: ["Satzklammer", "Verbklammer"] }
];

// ============================================================
// 2026-12-18: Zu jedem Begriff ein KONKRETES Beispiel – „возьми отвёртку в правую руку“
// DE: Schlüssel = das erste Wort aus „such“. Das Fenster (Antippen des gepunkteten Wortes) zeigt:
//     wann (когда так говорят) · 1–2 Beispiele mit 🔊 und Übersetzung · Link auf die Regel.
// RU: Ключ = первое слово из «such». Окно показывает: когда так говорят, пример, ссылку на правило.
// ============================================================
window.GRAMMATIK_SYNONYME_MEHR = {
  "Präsens": { wann: "Сейчас, всегда, регулярно – и очень часто о будущем (со словом morgen).",
    bsp: [["Ich gehe nach Hause.", "Я иду домой."], ["Morgen gehe ich nach Hause.", "Завтра я пойду домой."]], regel: "zeitform-zeitbezug" },
  "Präteritum": { wann: "НЕ «давно»! То же прошлое, что Perfekt, только письменный стиль. Прошедшее время ОДНИМ словом (ging, machte). Так пишут в книгах, газетах, сказках («Es war einmal …»). В разговоре – почти только war, hatte и модальные (wollte, konnte).",
    bsp: [["Ich ging nach Hause.", "Я пошёл домой. (в рассказе, в книге)"], ["Gestern war ich zu Hause.", "Вчера я был дома. (так говорят и в разговоре)"]], regel: "de-vergangenheit-erzaehlen" },
  "Perfekt": { wann: "НЕ «недавно»! Так рассказывают о любом прошлом, хоть 30 лет назад. ГЛАВНОЕ прошедшее время в разговоре: haben / sein на 2-м месте + das Partizip II в самом конце.",
    bsp: [["Ich bin nach Hause gegangen.", "Я пошёл домой."], ["Vor 30 Jahren bin ich nach Deutschland gekommen.", "30 лет назад я приехал в Германию."]], regel: "de-vergangenheit-erzaehlen" },
  "Plusquamperfekt": { wann: "Прошлое ДО другого прошлого: сначала случилось одно, потом другое. hatte / war + das Partizip II. Встречается редко.",
    bsp: [["Als du kamst, war ich schon nach Hause gegangen.", "Когда ты пришёл, я уже ушёл домой. (сначала ушёл я, потом пришёл ты)"], ["Ich hatte schon gegessen, als er anrief.", "Я уже поел, когда он позвонил."]], regel: "de-vergangenheit-erzaehlen" },
  "Futur II": { wann: "К какому-то моменту в будущем дело будет УЖЕ сделано. werde + das Partizip II + haben / sein. Очень редко.",
    bsp: [["Bis Montag werde ich das Buch gelesen haben.", "К понедельнику я (уже) прочитаю книгу."], ["Um acht werde ich nach Hause gegangen sein.", "К восьми я уже уйду домой."]], regel: "de-vergangenheit-erzaehlen" },
  "Futur": { wann: "Будущее: обещание, план, предположение. werden на 2-м месте + der Infinitiv в конце. В разговоре часто проще: Präsens + morgen.",
    bsp: [["Ich werde nach Hause gehen.", "Я пойду домой."], ["Er wird wohl krank sein.", "Он, наверное, болен. (предположение)"]], regel: "zeitform-zeitbezug" },
  "Infinitiv": { wann: "Форма из словаря, почти всегда на -en. Стоит в конце после werden, модального глагола и lass uns.",
    bsp: [["gehen, machen, essen", "идти, делать, есть"], ["Ich will nach Hause gehen.", "Я хочу пойти домой."]], regel: "de-finit-infinit" },
  "Partizip II": { wann: "«Третья форма» глагола (ge-…-t / ge-…-en). Нужна для Perfekt и Plusquamperfekt – стоит в самом конце.",
    bsp: [["gehen → gegangen, machen → gemacht", "идти → (пошёл), делать → (сделал)"], ["Ich habe das Auto gewaschen.", "Я помыл машину."]], regel: "de-vergangenheit-erzaehlen" },
  "Konjugation": { wann: "Изменение глагола: окончание меняется по лицу (ich, du, er …) и по времени.",
    bsp: [["ich gehe · du gehst · er geht · wir gehen", "я иду · ты идёшь · он идёт · мы идём"]], regel: "de-satz-erste-schritte" },
  "Deklination": { wann: "Изменение существительного, артикля и прилагательного по падежам.",
    bsp: [["Der Hund schläft. · Ich sehe den Hund. · Ich gebe dem Hund Wasser.", "Собака спит. · Я вижу собаку. · Я даю собаке воду."]], regel: "de-kasus-bestimmen" },
  "unregelmäßig": { wann: "Глагол меняет корень в прошедшем: gehen – ging – gegangen. Формы надо запоминать.",
    bsp: [["gehen – ging – gegangen", "идти"], ["trinken – trank – getrunken", "пить"]], regel: "de-verbarten" },
  "regelmäßig": { wann: "Корень не меняется, всё по правилу: -te и ge-…-t.",
    bsp: [["machen – machte – gemacht", "делать"], ["kaufen – kaufte – gekauft", "покупать"]], regel: "de-verbarten" },
  "Hilfsverb": { wann: "haben, sein, werden – «помощники»: строят время, сам смысл несёт другой глагол.",
    bsp: [["Ich bin nach Hause gegangen.", "Я пошёл домой. (bin – помощник)"], ["Ich werde kommen.", "Я приду. (werde – помощник)"]], regel: "de-sein-kopula" },
  "Modalverb": { wann: "хочу, могу, должен … + второй глагол в самом конце.",
    bsp: [["Ich will nach Hause gehen.", "Я хочу пойти домой."], ["Ich kann schwimmen.", "Я умею плавать."]], regel: "de-modalverb" },
  "Imperativ": { wann: "Просьба или приказ: глагол на 1-м месте, du пропадает.",
    bsp: [["Geh nach Hause!", "Иди домой!"], ["Lass uns nach Hause gehen!", "Пойдём домой!"]], regel: "de-imperativ" },
  "Konjunktiv II": { wann: "Русское «бы»: мечта, вежливая просьба, нереальное. würde + Infinitiv, hätte, wäre.",
    bsp: [["Ich würde gern nach Hause gehen.", "Я бы с удовольствием пошёл домой."], ["Wenn ich Zeit hätte, käme ich.", "Если бы у меня было время, я бы пришёл."]], regel: "en-will-would" },
  "Nominativ": { wann: "Кто? Что? – тот, кто делает (подлежащее).", bsp: [["Der Mann geht nach Hause.", "Мужчина идёт домой."]], regel: "de-kasus-bestimmen" },
  "Akkusativ": { wann: "Кого? Что? – на кого направлено действие.", bsp: [["Ich sehe den Mann.", "Я вижу мужчину."]], regel: "de-kasus-bestimmen" },
  "Dativ": { wann: "Кому? Где? – кому что-то дают; после mit, bei, nach, zu …", bsp: [["Ich gebe dem Mann das Buch.", "Я даю мужчине книгу."], ["Ich bin zu Hause.", "Я дома."]], regel: "de-kasus-bestimmen" },
  "Genitiv": { wann: "Чей? – принадлежность (в разговоре часто von + Dativ).", bsp: [["das Auto meines Sohnes", "машина моего сына"]], regel: "de-genitiv" },
  "Satzklammer": { wann: "Глагол из двух частей: первая на 2-м месте, вторая – в самом конце, всё остальное между ними.",
    bsp: [["Ich will heute nach Hause gehen.", "Я хочу сегодня пойти домой."], ["Ich bin gestern nach Hause gegangen.", "Я вчера пошёл домой."]], regel: "de-modalverb" },
  "trennbare Verb": { wann: "Приставка отрывается и уходит в конец.", bsp: [["anrufen → Ich rufe dich morgen an.", "звонить → Я позвоню тебе завтра."]], regel: "de-verbarten" },
  "finite Verb": { wann: "Та часть глагола, которая изменяется по лицу (стоит на 2-м месте).", bsp: [["Ich will nach Hause gehen. – finit: will", "Я хочу пойти домой."]], regel: "de-finit-infinit" }
};
