// ============================================================
// 📝 Teste dich – kurze Tests zu den Regeln (2026-12-18)
// DE: Zu jeder Regel 5 Fragen „das Richtige wählen“. Schlüssel = id der Regel.
//     f = die Aufgabe (___ = die Lücke) · ru = Übersetzung · a = Antworten · r = Nummer der richtigen (0 = erste)
//     warum = eine Zeile Erklärung · satz = der ganze richtige Satz (zum Vorlesen; sonst f mit eingesetzter Antwort)
//     Die Seite mischt die Antworten.
// RU: По 5 вопросов к каждому правилу (выбрать правильное). Варианты перемешиваются.
// ============================================================
window.GRAMMATIK_TESTS = {
  // ---------------- Stufe 1 ----------------
  "de-satz-erste-schritte": [
    { f: "Ich ___ nach Hause.", ru: "Я иду домой.", a: ["gehe", "gehst", "geht"], warum: "ich → Endung -e (ich geh-e)." },
    { f: "Du ___ viel.", ru: "Ты много работаешь.", a: ["arbeitest", "arbeitet", "arbeite"], warum: "du → Endung -st; nach -t kommt ein -e- dazwischen: arbeit-e-st." },
    { f: "Wir ___ Kaffee.", ru: "Мы пьём кофе.", a: ["trinken", "trinkt", "trinke"], warum: "wir → Endung -en (wie der Infinitiv)." },
    { f: "„Ich bin gegangen.“ – welche Zeitform?", ru: "«Я пошёл.» – какое время?", a: ["das Perfekt", "das Präsens", "das Futur I"], warum: "sein / haben + das Partizip II (gegangen) = das Perfekt (прошедшее разговорное)." },
    { f: "Ich ___ morgen kommen.", ru: "Я приду завтра.", a: ["werde", "wird", "bin"], warum: "das Futur I = werden + der Infinitiv; ich → werde." }
  ],
  "satzart-verneinung": [
    { f: "___ du nach Hause?", ru: "Ты идёшь домой?", a: ["Gehst", "Geht", "Gehen"], warum: "die Frage (Ja/Nein): das Verb auf Platz 1, du → -st." },
    { f: "Ich gehe ___.", ru: "Я не иду.", a: ["nicht", "kein", "nein"], warum: "Ein Verb verneint man mit nicht; kein steht vor einem Nomen, nein ist die Antwort." },
    { f: "Welcher Satz ist richtig?", ru: "Ты не пошёл?", a: ["Bist du nicht gegangen?", "Bist nicht du gegangen?", "Du bist gegangen nicht?"], warum: "Frage: Verb auf Platz 1, dann du, nicht vor dem Partizip am Ende." },
    { f: "„Kommst du?“ – welche Satzart?", ru: "«Ты придёшь?» – какой вид предложения?", a: ["die Frage", "die Behauptung", "die Verneinung"], warum: "Das Verb steht auf Platz 1 und am Ende steht ? → die Frage." },
    { f: "Wir werden nicht ___.", ru: "Мы не поедем.", a: ["fahren", "fahrt", "gefahren"], warum: "Futur I: werden + der Infinitiv am Ende (fahren)." }
  ],
  "satzzeichen": [
    { f: "Wie heißt du___", ru: "Как тебя зовут?", a: ["?", ".", "!"], warum: "Ein Fragesatz endet mit dem Fragezeichen." },
    { f: "Komm her___", ru: "Иди сюда!", a: ["!", "?", "."], warum: "der Aufforderungssatz (Imperativ) → das Ausrufezeichen." },
    { f: "Ich gehe nach Hause___", ru: "Я иду домой.", a: [".", "?", "!"], warum: "der Aussagesatz → der Punkt." },
    { f: "Welcher Satz ist ein Fragesatz?", ru: "Какое предложение – вопрос?", a: ["Gehst du?", "Geh!", "Du gehst."], warum: "Verb vorne + Fragezeichen." },
    { f: "Welcher Satz ist richtig geschrieben?", ru: "Я знаю, что ты придёшь.", a: ["Ich weiß, dass du kommst.", "Ich weiß dass du kommst.", "Ich weiß, dass, du kommst."], warum: "Vor dass steht immer ein Komma (wie im Russischen vor «что»)." }
  ],
  "gross-klein": [
    { f: "Welcher Satz ist richtig?", ru: "Я пью кофе.", a: ["Ich trinke Kaffee.", "ich trinke kaffee.", "Ich Trinke Kaffee."], warum: "Satzanfang groß, das Nomen (der Kaffee) groß, das Verb klein." },
    { f: "Вы (вежливо): Haben ___ Zeit?", ru: "У Вас есть время?", a: ["Sie", "sie"], warum: "Die höfliche Anrede Sie schreibt man immer groß (sie klein = они / она)." },
    { f: "Englisch: ___ am here.", ru: "Я здесь.", a: ["I", "i"], warum: "Im Englischen ist I (я) immer groß." },
    { f: "Ich kaufe ein ___.", ru: "Я покупаю дом.", a: ["Haus", "haus"], warum: "Alle Nomen (Substantive) schreibt man im Deutschen groß." },
    { f: "Am ___ gehe ich schwimmen.", ru: "В понедельник я иду плавать.", a: ["Montag", "montag"], warum: "der Montag ist ein Nomen → groß." }
  ],
  // ---------------- Stufe 2 ----------------
  "de-sein-kopula": [
    { f: "Ich ___ müde.", ru: "Я устал.", a: ["bin", "habe", "ist"], warum: "sein: ich bin. Müde sein = быть усталым." },
    { f: "Du ___ Lehrer.", ru: "Ты учитель.", a: ["bist", "ist", "bin"], warum: "sein: du bist." },
    { f: "Wir ___ zu Hause.", ru: "Мы дома.", a: ["sind", "seid", "ist"], warum: "sein: wir sind (ihr seid)." },
    { f: "Ich bin ___ Rentner.", ru: "Я пенсионер.", a: ["— (ohne Artikel)", "ein", "der"], warum: "Beruf / Rolle nach sein meist ohne Artikel: Ich bin Rentner.", satz: "Ich bin Rentner." },
    { f: "Ihr ___ sehr nett.", ru: "Вы очень милые.", a: ["seid", "sind", "seit"], warum: "sein: ihr seid (seit = с какого-то времени – другое слово!)." }
  ],
  "de-adjektiv-praedikativ-attributiv": [
    { f: "Das Haus ist ___.", ru: "Дом большой.", a: ["groß", "große", "großes"], warum: "Nach sein (prädikativ) hat das Adjektiv KEINE Endung." },
    { f: "Ich bin ___.", ru: "Я устал.", a: ["müde", "müder", "müdes"], warum: "prädikativ – ohne Endung." },
    { f: "Das Wetter ist ___.", ru: "Погода хорошая.", a: ["schön", "schönes", "schöne"], warum: "prädikativ – ohne Endung." },
    { f: "Die Kinder sind ___.", ru: "Дети шумные.", a: ["laut", "laute", "lauten"], warum: "Auch im Plural: nach sein ohne Endung." },
    { f: "Welcher Satz ist richtig?", ru: "У меня большой дом.", a: ["Ich habe ein großes Haus.", "Ich habe ein groß Haus.", "Ich habe ein Haus großes."], warum: "VOR dem Nomen (attributiv) bekommt das Adjektiv eine Endung – das kommt in Stufe 6." }
  ],
  "de-imperativ": [
    { f: "___ nach Hause! (du)", ru: "Иди домой!", a: ["Geh", "Gehst", "Gehe du"], warum: "du gehst → -st weg → Geh! (das du fällt weg)." },
    { f: "Welcher Satz ist richtig? (du, fahren)", ru: "Езжай медленно!", a: ["Fahr langsam!", "Fähr langsam!", "Fahrst langsam!"], warum: "ä → a: du fährst → Fahr!" },
    { f: "Welcher Satz ist richtig? (du, geben)", ru: "Дай мне книгу!", a: ["Gib mir das Buch!", "Geb mir das Buch!", "Gibst mir das Buch!"], warum: "e → i bleibt: du gibst → Gib!" },
    { f: "___ ruhig! (du, sein)", ru: "Успокойся! / Тише!", a: ["Sei", "Bist", "Ist"], warum: "sein → Sei! (Ausnahme)." },
    { f: "Welcher Satz ist richtig? (Sie – вежливо)", ru: "Пожалуйста, приходите!", a: ["Kommen Sie bitte!", "Komm Sie bitte!", "Kommt Sie bitte!"], warum: "Höflich: der Infinitiv + Sie." }
  ],
  "de-lass-uns": [
    { f: "«Давай поедим!»", ru: "Давай поедим!", a: ["Lass uns essen!", "Lass wir essen!", "Lassen uns essen!"], warum: "Lass + uns (нам) + der Infinitiv am Ende." },
    { f: "«Пойдём домой!»", ru: "Пойдём домой!", a: ["Lass uns nach Hause gehen!", "Lass uns gehen nach Hause!", "Lass nach Hause uns gehen!"], warum: "Das zweite Verb (gehen) steht ganz am Ende – die Satzklammer." },
    { f: "Essen ___!", ru: "Давай поедим!", a: ["wir", "uns", "ihr"], warum: "Variante 2: das Verb (wir-Form) + wir." },
    { f: "Lass uns Schach ___!", ru: "Давай сыграем в шахматы!", a: ["spielen", "spielt", "gespielt"], warum: "Am Ende steht der Infinitiv (spielen)." },
    { f: "Gehen ___ spazieren!", ru: "Пойдём погуляем!", a: ["wir", "uns", "ihr"], warum: "Verb + wir: Gehen wir …!" }
  ],
  "de-vergangenheit-erzaehlen": [
    { f: "Welcher Satz passt (im Gespräch)?", ru: "Вчера я работал.", a: ["Gestern habe ich gearbeitet.", "Gestern arbeite ich.", "Gestern hatte ich gearbeitet."], warum: "Erzählen im Gespräch = das Perfekt (habe gearbeitet)." },
    { f: "Welcher Satz ist richtig?", ru: "Я был учителем.", a: ["Ich war Lehrer.", "Ich habe Lehrer gewesen.", "Ich wurde Lehrer gewesen."], warum: "sein → im Gespräch meist das Präteritum: ich war." },
    { f: "Vor 30 Jahren ___ ich nach Deutschland gekommen.", ru: "30 лет назад я приехал в Германию.", a: ["bin", "habe", "werde"], warum: "kommen = Bewegung → Perfekt mit sein. Perfekt auch für „lange her“!" },
    { f: "„Ich ging nach Hause.“ – wo sagt man das typisch so?", ru: "Где обычно так говорят?", a: ["in einem Buch / beim Schreiben", "nur bei „gestern“", "das ist falsch"], warum: "das Präteritum = geschriebene Sprache (НЕ «давно»). Im Gespräch: Ich bin nach Hause gegangen.", satz: "Ich ging nach Hause." },
    { f: "Gestern ___ ich keine Zeit.", ru: "Вчера у меня не было времени.", a: ["hatte", "hat", "haben"], warum: "haben → im Gespräch das Präteritum: ich hatte." }
  ],
  "zeitform-zeitbezug": [
    { f: "Welcher Satz ist richtig?", ru: "Завтра я еду в Krefeld.", a: ["Morgen fahre ich nach Krefeld.", "Morgen ich fahre nach Krefeld.", "Morgen gefahren ich nach Krefeld."], warum: "Präsens + morgen = Zukunft; das Verb auf Platz 2." },
    { f: "„Morgen komme ich.“ – ist das richtig?", ru: "«Завтра я приду» – так можно?", a: ["Ja – Präsens + morgen = Zukunft", "Nein – nur mit Futur I"], warum: "Im Alltag sagt man die Zukunft meist mit dem Präsens + Zeitwort (morgen, nächste Woche).", satz: "Morgen komme ich." },
    { f: "Nächste Woche ___ wir in den Urlaub.", ru: "На следующей неделе мы едем в отпуск.", a: ["fahren", "gefahren", "fuhren"], warum: "Präsens für die Zukunft (nächste Woche)." },
    { f: "Ich ___ dich morgen an.", ru: "Я позвоню тебе завтра.", a: ["rufe", "rief", "gerufen"], warum: "anrufen, Präsens: ich rufe … an (die Vorsilbe an ans Ende)." },
    { f: "Was sagt man im Alltag?", ru: "Я иду домой.", a: ["Ich gehe nach Hause.", "Ich werde nach Hause gegangen sein."], warum: "Futur II sagt im Alltag fast niemand." }
  ],
  "de-finit-infinit": [
    { f: "„Ich will schwimmen.“ – das finite Verb?", ru: "Какой глагол спрягается?", a: ["will", "schwimmen", "ich"], warum: "finit = die Form, die zur Person passt (ich will). schwimmen = der Infinitiv.", satz: "Ich will schwimmen." },
    { f: "„Er hat gearbeitet.“ – das finite Verb?", ru: "Какой глагол спрягается?", a: ["hat", "gearbeitet"], warum: "hat passt zu er; gearbeitet = das Partizip II.", satz: "Er hat gearbeitet." },
    { f: "Der Infinitiv von „geht“?", ru: "Начальная форма от «geht»?", a: ["gehen", "gegangen", "ging"], warum: "der Infinitiv = die Form im Wörterbuch (-en)." },
    { f: "Wir werden ___.", ru: "Мы придём.", a: ["kommen", "kommt", "gekommen"], warum: "Nach werden steht der Infinitiv." },
    { f: "Wo steht das finite Verb in der Behauptung?", ru: "Где стоит спрягаемый глагол в утверждении?", a: ["auf Platz 2", "auf Platz 1", "ganz am Ende"], warum: "die Verbzweitstellung: Ich gehe … / Heute gehe ich …", satz: "Heute gehe ich nach Hause." }
  ],
  // ---------------- Stufe 3 ----------------
  "de-modalverb": [
    { f: "Ich ___ schwimmen.", ru: "Я умею плавать.", a: ["kann", "könne", "kannst"], warum: "können: ich kann (ohne Endung!)." },
    { f: "Er ___ arbeiten.", ru: "Ему надо работать.", a: ["muss", "müsst", "müssen"], warum: "müssen: er muss (wie ich muss)." },
    { f: "Welcher Satz ist richtig?", ru: "Я хочу пойти домой.", a: ["Ich will nach Hause gehen.", "Ich will gehen nach Hause.", "Ich gehe will nach Hause."], warum: "Modalverb auf Platz 2, der Infinitiv ganz am Ende." },
    { f: "Welche Frage ist richtig?", ru: "Ты можешь прийти завтра?", a: ["Kannst du morgen kommen?", "Kommen du kannst morgen?", "Kannst du kommen morgen?"], warum: "Frage: das Modalverb auf Platz 1, der Infinitiv bleibt am Ende." },
    { f: "Welcher Satz ist richtig?", ru: "Я не хочу работать.", a: ["Ich will nicht arbeiten.", "Ich nicht will arbeiten.", "Ich will arbeiten nicht."], warum: "nicht steht vor dem Infinitiv am Ende." }
  ],
  "de-wohin-wo-denkweg": [
    { f: "Ich gehe ___.", ru: "Я иду домой.", a: ["nach Hause", "zu Hause"], warum: "Wohin? → nach Hause. Wo? → zu Hause." },
    { f: "Welcher Satz ist richtig?", ru: "Я дома.", a: ["Ich bin zu Hause.", "Ich bin nach Hause."], warum: "Wo? → zu Hause." },
    { f: "Ich fahre ___ Krefeld.", ru: "Я еду в Krefeld.", a: ["nach", "in", "zu"], warum: "Wohin? + Stadt / Land ohne Artikel → nach." },
    { f: "Ich wohne ___ Willich.", ru: "Я живу в Willich.", a: ["in", "nach", "zu"], warum: "Wo? + Stadt → in." },
    { f: "Ich gehe ___ Kino.", ru: "Я иду в кино.", a: ["ins", "im", "in der"], warum: "Wohin? → in + Akkusativ: in das = ins Kino. (Wo? → im Kino.)" }
  ],
  "de-ins-haus-nach-hause": [
    { f: "Ich gehe ___ Haus.", ru: "Я иду в дом (внутрь).", a: ["ins", "im", "nach"], warum: "Wohin? hinein → ins Haus (in das)." },
    { f: "Ich bin ___ Haus.", ru: "Я в доме (внутри).", a: ["im", "ins", "nach"], warum: "Wo? → im Haus (in dem)." },
    { f: "«домой» =", ru: "домой", a: ["nach Hause", "ins Haus", "zu Hause"], warum: "nach Hause – feste Wendung: домой.", satz: "Ich gehe nach Hause." },
    { f: "«к дому» (подойти) =", ru: "к дому", a: ["zum Haus", "ins Haus", "im Haus"], warum: "zu + dem = zum: bis zum Haus, nicht hinein.", satz: "Ich gehe zum Haus." },
    { f: "«дома» =", ru: "дома", a: ["zu Hause", "nach Hause", "zum Haus"], warum: "zu Hause – feste Wendung: дома.", satz: "Ich bin zu Hause." }
  ],
  "praeposition-als-block": [
    { f: "«в туалет» =", ru: "в туалет", a: ["auf die Toilette", "in die Toilette", "zu Toilette"], warum: "Man lernt es als Block: auf die Toilette gehen.", satz: "Ich gehe auf die Toilette." },
    { f: "«на работу» =", ru: "на работу", a: ["zur Arbeit", "nach Arbeit", "zu Arbeit"], warum: "zu der Arbeit = zur Arbeit.", satz: "Ich gehe zur Arbeit." },
    { f: "«к врачу» =", ru: "к врачу", a: ["zum Arzt", "nach Arzt", "in den Arzt"], warum: "Zu Personen → zu: zum Arzt (zu dem).", satz: "Ich gehe zum Arzt." },
    { f: "«в Германию» =", ru: "в Германию", a: ["nach Deutschland", "in Deutschland", "zu Deutschland"], warum: "Wohin? + Land ohne Artikel → nach.", satz: "Wir sind nach Deutschland gekommen." },
    { f: "«в Германии» =", ru: "в Германии", a: ["in Deutschland", "nach Deutschland"], warum: "Wo? → in.", satz: "Wir wohnen in Deutschland." }
  ],
  "de-praeposition-kasus": [
    { f: "Er schaut aus ___ Fenster.", ru: "Он смотрит из окна.", a: ["dem", "das", "des"], warum: "aus + Dativ → aus dem Fenster." },
    { f: "Ich fahre mit ___ Auto.", ru: "Я еду на машине.", a: ["dem", "das", "den"], warum: "mit + Dativ → mit dem Auto." },
    { f: "Das Geschenk ist für ___ Mann.", ru: "Подарок для мужчины.", a: ["den", "dem", "der"], warum: "für + Akkusativ → für den Mann." },
    { f: "Ich gehe ohne ___ Frau.", ru: "Я иду без жены.", a: ["meine", "meiner", "meinen"], warum: "ohne + Akkusativ → ohne meine Frau." },
    { f: "Ich wohne bei ___ Mutter.", ru: "Я живу у матери.", a: ["meiner", "meine", "meinen"], warum: "bei + Dativ → bei meiner Mutter." }
  ]
  // ---------------- Stufe 4 ----------------
  ,"de-artikel-finden": [
    { f: "___ Sonnenschein", ru: "солнечный свет", a: ["der", "die", "das"], warum: "die Sonne + der Schein → das Grundwort (am Ende) bestimmt: der Sonnenschein.", satz: "der Sonnenschein" },
    { f: "___ Haustür", ru: "входная дверь", a: ["die", "das", "der"], warum: "das Haus + die Tür → die Haustür (Grundwort: die Tür).", satz: "die Haustür" },
    { f: "___ Ordnung", ru: "порядок", a: ["die", "der", "das"], warum: "-ung → immer die.", satz: "die Ordnung" },
    { f: "___ Mädchen", ru: "девочка", a: ["das", "die", "der"], warum: "-chen → immer das.", satz: "das Mädchen" },
    { f: "___ Lehrer", ru: "учитель", a: ["der", "die", "das"], warum: "-er (Person) → meist der.", satz: "der Lehrer" }
  ],
  "de-kasus-bestimmen": [
    { f: "Ich sehe ___ Hund.", ru: "Я вижу собаку.", a: ["den", "der", "dem"], warum: "Wen sehe ich? → der Akkusativ: der → den." },
    { f: "___ Hund schläft.", ru: "Собака спит.", a: ["Der", "Den", "Dem"], warum: "Wer schläft? → der Nominativ (das Subjekt)." },
    { f: "Ich gebe ___ Kind einen Apfel.", ru: "Я даю ребёнку яблоко.", a: ["dem", "das", "den"], warum: "Wem gebe ich? → der Dativ: das → dem." },
    { f: "Ich kaufe ___ Auto.", ru: "Я покупаю машину.", a: ["ein", "einen", "einem"], warum: "Was kaufe ich? → Akkusativ; das Auto (Neutrum) → ein (bleibt gleich)." },
    { f: "Ich habe ___ Bruder.", ru: "У меня есть брат.", a: ["einen", "ein", "einem"], warum: "haben + Akkusativ; der Bruder → einen." }
  ],
  "satzglieder-bausteine": [
    { f: "Welcher Satz ist richtig?", ru: "Сегодня я иду домой.", a: ["Heute gehe ich nach Hause.", "Heute ich gehe nach Hause.", "Heute ich nach Hause gehe."], warum: "Das Verb (das Prädikat) steht immer auf Platz 2." },
    { f: "Welcher Satz ist richtig?", ru: "Я сегодня смотрю в окно.", a: ["Ich schaue heute aus dem Fenster.", "Ich schaue aus dem Fenster heute.", "Ich heute schaue aus dem Fenster."], warum: "DE: die Zeit vor dem Ort." },
    { f: "Englisch – welcher Satz ist richtig?", ru: "Я встретил его вчера на вокзале.", a: ["I met him at the station yesterday.", "I met him yesterday at the station.", "Yesterday met I him at the station."], warum: "EN: Ort – Zeit (place – time); das Verb nicht nach vorn wie im Deutschen.", lang: "en" },
    { f: "„Ich gehe nach Hause.“ – das Subjekt?", ru: "Где подлежащее?", a: ["ich", "gehe", "nach Hause"], warum: "Wer geht? → ich.", satz: "Ich gehe nach Hause." },
    { f: "„Ich gehe nach Hause.“ – nach Hause ist …", ru: "«nach Hause» – это …", a: ["die Ortsangabe (Wohin?)", "das Subjekt", "das Prädikat"], warum: "Wohin? → nach Hause = die Ortsangabe.", satz: "Ich gehe nach Hause." }
  ],
  // ---------------- Stufe 5 ----------------
  "kasus-vergleich-gleichsetzung": [
    { f: "Er ist ___.", ru: "Он пилот.", a: ["Pilot", "einen Piloten", "dem Piloten"], warum: "Nach sein → der Nominativ (Er = Pilot), Beruf ohne Artikel." },
    { f: "Ich schreibe ___ Stift.", ru: "Я пишу ручкой.", a: ["mit dem", "den", "dem"], warum: "Творительный «чем?» → mit + Dativ." },
    { f: "Ich fahre ___ Bus.", ru: "Я еду автобусом.", a: ["mit dem", "dem", "den"], warum: "«чем? на чём?» → mit + Dativ." },
    { f: "Wie viele Fälle hat das Deutsche?", ru: "Сколько падежей в немецком?", a: ["4", "6", "0"], warum: "DE 4 · RU 6 · EN (fast) 0.", satz: "Das Deutsche hat vier Fälle." },
    { f: "Er bleibt ___ Freund.", ru: "Он остаётся моим другом.", a: ["mein", "meinen", "meinem"], warum: "bleiben wie sein → der Nominativ: mein Freund." }
  ],
  // ---------------- Stufe 6 ----------------
  "de-wortarten": [
    { f: "„schnell“ in „das schnelle Auto“ ist …", ru: "«schnell» здесь – это …", a: ["das Adjektiv", "das Adverb", "das Verb"], warum: "Es hat eine Endung (schnell-e) → das Adjektiv.", satz: "das schnelle Auto" },
    { f: "„gern“ ist …", ru: "«gern» – это …", a: ["das Adverb", "das Adjektiv", "das Nomen"], warum: "gern bekommt nie eine Endung → das Adverb.", satz: "Ich esse gern." },
    { f: "Ich sehe den ___ Hund.", ru: "Я вижу большую собаку.", a: ["großen", "groß", "großer"], warum: "Vor dem Nomen im Akkusativ (der → den) → -en." },
    { f: "Das ist ein ___ Auto.", ru: "Это новая машина.", a: ["neues", "neue", "neu"], warum: "ein + das Auto (Neutrum, Nominativ) → -es." },
    { f: "Er fährt ___.", ru: "Он ездит быстро.", a: ["schnell", "schnelle", "schneller Weg"], warum: "Beim Verb ohne Endung (adverbial gebraucht)." }
  ],
  // ---------------- Stufe 7 ----------------
  "de-tekamolo": [
    { f: "Welcher Satz ist richtig?", ru: "Я завтра еду в Krefeld.", a: ["Ich fahre morgen nach Krefeld.", "Ich fahre nach Krefeld morgen.", "Ich morgen fahre nach Krefeld."], warum: "TeKaMoLo: die Zeit (morgen) vor dem Ort (nach Krefeld)." },
    { f: "Welcher Satz ist richtig?", ru: "Я сегодня охотно еду домой.", a: ["Ich fahre heute gern nach Hause.", "Ich fahre gern heute nach Hause.", "Ich fahre nach Hause heute gern."], warum: "temporal (heute) – modal (gern) – lokal (nach Hause)." },
    { f: "Was bedeutet „Te“ in TeKaMoLo?", ru: "Что значит «Te»?", a: ["temporal – Wann?", "teuer – Wie viel?", "Text – Was?"], warum: "Te = temporal (когда?), Ka = kausal (почему?), Mo = modal (как?), Lo = lokal (где? куда?).", satz: "temporal, kausal, modal, lokal" },
    { f: "Welcher Satz ist richtig?", ru: "Я еду завтра из-за работы в Neuss.", a: ["Ich fahre morgen wegen der Arbeit nach Neuss.", "Ich fahre wegen der Arbeit nach Neuss morgen.", "Ich fahre nach Neuss morgen wegen der Arbeit."], warum: "Te (morgen) – Ka (wegen der Arbeit) – Lo (nach Neuss)." },
    { f: "Welcher Satz ist richtig?", ru: "Он работает каждый день в саду.", a: ["Er arbeitet jeden Tag im Garten.", "Er arbeitet im Garten jeden Tag.", "Er jeden Tag arbeitet im Garten."], warum: "Wann? vor Wo?" }
  ],
  "verbzweit-de-en": [
    { f: "Gestern ___ ich im Garten.", ru: "Вчера я был в саду.", a: ["war", "ich war", "bin war"], warum: "Etwas auf Platz 1 (gestern) → das Verb auf Platz 2, das Subjekt danach." },
    { f: "Welcher Satz ist richtig?", ru: "Завтра я работаю.", a: ["Morgen arbeite ich.", "Morgen ich arbeite.", "Ich morgen arbeite."], warum: "Verb auf Platz 2 – die Inversion." },
    { f: "Englisch – welcher Satz ist richtig?", ru: "Вчера я был в саду.", a: ["Yesterday I was in the garden.", "Yesterday was I in the garden."], warum: "EN: das Subjekt bleibt vor dem Verb.", lang: "en" },
    { f: "Heute ___ wir Pizza.", ru: "Сегодня мы едим пиццу.", a: ["essen", "wir essen", "gegessen"], warum: "Platz 1: heute, Platz 2: essen, dann wir." },
    { f: "Im Sommer ___ wir nach Italien.", ru: "Летом мы едем в Италию.", a: ["fahren", "wir fahren", "fahren wir wir"], warum: "Verbzweitstellung: Im Sommer fahren wir …" }
  ],
  "de-umstandswort": [
    { f: "„heute“ ist …", ru: "«heute» – это …", a: ["ein Umstandswort (Adverb)", "ein Eigenschaftswort (Adjektiv)", "ein Hauptwort (Nomen)"], warum: "Es sagt, WANN etwas geschieht → das Umstandswort.", satz: "Ich komme heute." },
    { f: "„schön“ in „das schöne Haus“ ist …", ru: "«schön» здесь – это …", a: ["ein Eigenschaftswort", "ein Umstandswort", "ein Zeitwort"], warum: "Es sagt, WIE ein Ding ist → das Eigenschaftswort.", satz: "das schöne Haus" },
    { f: "Welches Wort ist ein Umstandswort?", ru: "Какое слово – наречие?", a: ["hier", "Haus", "groß"], warum: "hier = Wo? → das Umstandswort.", satz: "hier" },
    { f: "„deshalb“ sagt …", ru: "«deshalb» отвечает на вопрос …", a: ["Warum?", "Wer?", "Was?"], warum: "deshalb = поэтому → Warum?", satz: "deshalb" },
    { f: "Ein Umstandswort bekommt …", ru: "Наречие получает …", a: ["nie eine Endung", "immer -e", "einen Artikel"], warum: "Umstandswörter sind unveränderlich.", satz: "Das Umstandswort bekommt nie eine Endung." }
  ],
  "de-wortart-satzglied": [
    { f: "„morgen“ – die Wortart?", ru: "«morgen» – часть речи?", a: ["das Adverb", "das Subjekt", "das Prädikat"], warum: "die Wortart = WAS für ein Wort → das Adverb.", satz: "morgen" },
    { f: "„Morgen komme ich.“ – das Satzglied von „morgen“?", ru: "Какой член предложения?", a: ["die Zeitangabe (Wann?)", "das Subjekt", "das Objekt"], warum: "das Satzglied = die ROLLE → Wann? → die Zeitangabe.", satz: "Morgen komme ich." },
    { f: "Womit findet man ein Satzglied?", ru: "Как найти член предложения?", a: ["mit einer Frage (Wer? Wo? Wann?)", "mit dem Wörterbuch", "mit dem Artikel"], warum: "Satzglieder findet man mit Fragen.", satz: "Wer? Wo? Wann? Wie?" },
    { f: "„Der alte Mann geht.“ – wie viele Wörter hat das Subjekt?", ru: "Сколько слов в подлежащем?", a: ["3 (der alte Mann)", "1 (Mann)", "4"], warum: "Ein Satzglied kann aus mehreren Wörtern bestehen.", satz: "Der alte Mann geht." },
    { f: "„Ich gehe nach Hause.“ – „nach“ ist …", ru: "«nach» – это …", a: ["die Wortart Präposition", "das Satzglied Subjekt", "das Prädikat"], warum: "nach = die Präposition (Wortart); nach Hause zusammen = die Ortsangabe (Satzglied).", satz: "Ich gehe nach Hause." }
  ],
  // ---------------- Stufe 8 ----------------
  "de-verb-mit-praeposition": [
    { f: "Ich warte ___ den Bus.", ru: "Я жду автобус.", a: ["auf", "für", "an"], warum: "warten auf + Akkusativ." },
    { f: "Ich denke ___ dich.", ru: "Я думаю о тебе.", a: ["an", "über", "von"], warum: "denken an + Akkusativ." },
    { f: "Er hilft mir ___ der Arbeit.", ru: "Он помогает мне с работой.", a: ["bei", "mit", "für"], warum: "helfen bei + Dativ." },
    { f: "Ich freue mich ___ den Urlaub.", ru: "Я радуюсь предстоящему отпуску.", a: ["auf", "über", "für"], warum: "sich freuen auf (Zukunft) + Akkusativ; über = über etwas, das schon da ist." },
    { f: "Ich rufe dich morgen ___.", ru: "Я позвоню тебе завтра.", a: ["an", "auf", "—"], warum: "anrufen ist KEIN Verb mit Präposition: an ist die Vorsilbe (trennbar)." }
  ],
  "de-verbarten": [
    { f: "„gehen – ging – gegangen“ ist …", ru: "Это глагол …", a: ["stark (unregelmäßig)", "schwach (regelmäßig)"], warum: "Der Stammvokal ändert sich → stark.", satz: "gehen – ging – gegangen" },
    { f: "„machen – machte – gemacht“ ist …", ru: "Это глагол …", a: ["schwach (regelmäßig)", "stark (unregelmäßig)"], warum: "-te und ge-…-t → schwach.", satz: "machen – machte – gemacht" },
    { f: "Ich ___ jeden Morgen ___.", ru: "Я каждое утро встаю.", a: ["stehe … auf", "aufstehe … —", "stehe … —"], warum: "aufstehen ist trennbar: die Vorsilbe auf geht ans Ende.", satz: "Ich stehe jeden Morgen auf." },
    { f: "Ich ___ das Buch.", ru: "Я понимаю книгу.", a: ["verstehe", "stehe … ver", "verstehe … ver"], warum: "ver- ist untrennbar: ich verstehe.", satz: "Ich verstehe das Buch." },
    { f: "Ich freue ___.", ru: "Я радуюсь.", a: ["mich", "mir", "sich"], warum: "sich freuen ist reflexiv: ich freue mich." }
  ],
  "de-vorsilben-sinn": [
    { f: "haben → vorhaben =", ru: "vorhaben значит …", a: ["намереваться", "иметь перед собой", "потерять"], warum: "Die Vorsilbe macht ein NEUES Wort.", satz: "Was hast du heute vor?" },
    { f: "Was hast du heute ___?", ru: "Что ты сегодня собираешься делать?", a: ["vor", "—", "an"], warum: "vorhaben ist trennbar: vor geht ans Ende." },
    { f: "geben → angeben (betont: ANgeben) ist …", ru: "angeben – глагол …", a: ["trennbar", "untrennbar"], warum: "betonte Vorsilbe → trennbar: er gibt … an.", satz: "Er gibt an." },
    { f: "geben → vergeben (betont: verGEben) ist …", ru: "vergeben – глагол …", a: ["untrennbar", "trennbar"], warum: "unbetonte Vorsilbe (ver-) → untrennbar: er vergibt.", satz: "Er vergibt mir." },
    { f: "Er ___ den Brief ___.", ru: "Он отдаёт письмо.", a: ["gibt … ab", "abgibt … —", "gibt … an"], warum: "abgeben = отдавать, trennbar.", satz: "Er gibt den Brief ab." }
  ],
  // ---------------- Stufe 9 ----------------
  "de-genitiv": [
    { f: "das Auto ___ Sohnes", ru: "машина моего сына", a: ["meines", "meinem", "meinen"], warum: "Wessen? → der Genitiv: der Sohn → meines Sohnes.", satz: "das Auto meines Sohnes" },
    { f: "die Farbe ___ Hauses", ru: "цвет дома", a: ["des", "dem", "das"], warum: "Genitiv: das Haus → des Hauses.", satz: "die Farbe des Hauses" },
    { f: "der Name ___ Frau", ru: "имя женщины", a: ["der", "die", "des"], warum: "Genitiv Femininum: die → der (ohne Endung am Nomen).", satz: "der Name der Frau" },
    { f: "Im Gespräch sagt man oft statt Genitiv …", ru: "В разговоре вместо Genitiv часто …", a: ["von + Dativ (das Auto von meinem Sohn)", "mit + Akkusativ", "gar nichts"], warum: "Umgangssprache: von + Dativ.", satz: "das Auto von meinem Sohn" },
    { f: "Er war Pilot ___ Passagierflugzeugs.", ru: "Он был пилотом пассажирского самолёта.", a: ["eines", "einem", "ein"], warum: "Wessen? → eines (das Flugzeug → eines …flugzeugs)." }
  ],
  "de-nebensatz-relativsatz-deshalb": [
    { f: "Ich bleibe zu Hause, weil ich krank ___.", ru: "Я остаюсь дома, потому что я болен.", a: ["bin", "bin ich", "ich bin"], warum: "Im Nebensatz (weil, dass …) steht das Verb am Ende." },
    { f: "Ich weiß, dass du morgen ___.", ru: "Я знаю, что ты завтра придёшь.", a: ["kommst", "kommst du", "du kommst"], warum: "dass → das Verb ans Ende." },
    { f: "Ich bin krank, deshalb ___ ich zu Hause.", ru: "Я болен, поэтому остаюсь дома.", a: ["bleibe", "ich bleibe", "bleiben"], warum: "deshalb ist KEIN Nebensatz: das Verb auf Platz 2." },
    { f: "Das ist der Mann, ___ hier wohnt.", ru: "Это мужчина, который здесь живёт.", a: ["der", "den", "dem"], warum: "der Relativsatz: der Mann (Nominativ – er wohnt) → der." },
    { f: "Welcher Satz ist richtig?", ru: "Когда я пришёл домой, было темно.", a: ["Als ich nach Hause kam, war es dunkel.", "Als ich kam nach Hause, es war dunkel.", "Als kam ich nach Hause, war es dunkel."], warum: "Nebensatz: Verb am Ende (kam); danach der Hauptsatz mit dem Verb zuerst (war)." }
  ],
  "de-nominalisierung": [
    { f: "leben → ___ Leben", ru: "жизнь", a: ["das", "die", "der"], warum: "Der Infinitiv als Nomen → immer das.", satz: "das Leben" },
    { f: "ordnen → ___ Ordnung", ru: "порядок", a: ["die", "das", "der"], warum: "-ung → immer die.", satz: "die Ordnung" },
    { f: "laufen → ___ Lauf", ru: "бег", a: ["der", "das", "die"], warum: "Der Verbstamm → meistens der.", satz: "der Lauf" },
    { f: "lehren → ___ Lehrer", ru: "учитель", a: ["der", "die", "das"], warum: "-er (Person) → der.", satz: "der Lehrer" },
    { f: "Das ___ macht Spaß.", ru: "Плавание доставляет удовольствие.", a: ["Schwimmen", "schwimmen", "Schwimmung"], warum: "Nominalisierter Infinitiv → groß: das Schwimmen." }
  ],
  "de-wortarten-namen": [
    { f: "das Fürwort =", ru: "местоимение", a: ["das Pronomen", "die Präposition", "das Adverb"], warum: "Fürwort = steht FÜR ein Nomen → das Pronomen.", satz: "das Fürwort = das Pronomen" },
    { f: "das Verhältniswort =", ru: "предлог", a: ["die Präposition", "die Konjunktion", "der Artikel"], warum: "Es zeigt das VERHÄLTNIS (auf, unter, neben).", satz: "das Verhältniswort = die Präposition" },
    { f: "das Bindewort =", ru: "союз", a: ["die Konjunktion", "das Verb", "das Adjektiv"], warum: "Es BINDET Sätze (und, aber, weil).", satz: "das Bindewort = die Konjunktion" },
    { f: "das Zeitwort =", ru: "глагол", a: ["das Verb", "das Adverb", "das Nomen"], warum: "Das Verb hat Zeiten (Zeitformen).", satz: "das Zeitwort = das Verb" },
    { f: "das Hauptwort =", ru: "существительное", a: ["das Nomen", "das Pronomen", "das Adjektiv"], warum: "das Hauptwort = das Nomen = das Substantiv.", satz: "das Hauptwort = das Nomen" }
  ],
  "de-konjugieren-deklinieren": [
    { f: "Das Verb wird …", ru: "Глагол …", a: ["konjugiert", "dekliniert"], warum: "das Verb → konjugieren (спрягать = изменять по лицам).", satz: "Das Verb wird konjugiert." },
    { f: "Das Nomen wird …", ru: "Существительное …", a: ["dekliniert", "konjugiert"], warum: "das Nomen → deklinieren (склонять = изменять по падежам).", satz: "Das Nomen wird dekliniert." },
    { f: "„ich gehe, du gehst, er geht“ ist …", ru: "Это …", a: ["die Konjugation", "die Deklination"], warum: "Die Person ändert das Verb → die Konjugation.", satz: "ich gehe, du gehst, er geht" },
    { f: "„der Hund, den Hund, dem Hund“ ist …", ru: "Это …", a: ["die Deklination", "die Konjugation"], warum: "Der Fall ändert Artikel/Nomen → die Deklination.", satz: "der Hund, den Hund, dem Hund" },
    { f: "Der Artikel wird …", ru: "Артикль …", a: ["dekliniert", "konjugiert"], warum: "Artikel, Adjektiv, Pronomen → deklinieren.", satz: "Der Artikel wird dekliniert." }
  ],
  // ---------------- das Lesen ----------------
  "de-laute": [
    { f: "„der Laut“ bedeutet …", ru: "der Laut – это …", a: ["звук (das, was man hört)", "буква (das, was man schreibt)", "громкий"], warum: "der Laut = звук; der Buchstabe = буква.", satz: "der Laut" },
    { f: "Wie viele Buchstaben hat „sch“?", ru: "Сколько букв в «sch»?", a: ["3 Buchstaben, 1 Laut", "1 Buchstabe, 3 Laute", "3 Buchstaben, 3 Laute"], warum: "s-c-h = 3 Buchstaben, man hört nur einen Laut [ʃ] (ш).", satz: "Schule" },
    { f: "ä, ö, ü sind …", ru: "ä, ö, ü – это …", a: ["die Umlaute", "die Konsonanten", "die Doppellaute"], warum: "der Umlaut = изменённый гласный.", satz: "ä, ö, ü" },
    { f: "„ei“ in „mein“ ist …", ru: "«ei» – это …", a: ["ein Doppellaut (der Diphthong)", "ein Umlaut", "ein Konsonant"], warum: "ei = [aɪ] «ай» – zwei Vokale in einer Silbe.", satz: "mein" },
    { f: "„laut“ (Adjektiv) bedeutet …", ru: "laut (прилагательное) значит …", a: ["громкий", "звук", "буква"], warum: "Die Musik ist laut = музыка громкая.", satz: "Die Musik ist laut." }
  ],
  // ================ English (RU → EN) ================
  "en-pronomen": [
    { f: "___ is my brother.", ru: "Он мой брат.", a: ["He", "His", "Him"], warum: "Subjekt → he." },
    { f: "This is ___ car.", ru: "Это моя машина.", a: ["my", "me", "I"], warum: "Possessiv: my = мой." },
    { f: "___ house is big.", ru: "Наш дом большой.", a: ["Our", "We", "Us"], warum: "our = наш (we = мы)." },
    { f: "I see ___.", ru: "Я вижу её.", a: ["her", "she", "hers"], warum: "Objekt → her." },
    { f: "___ are at home.", ru: "Мы дома.", a: ["We're", "Were", "Where"], warum: "we're = we are (were = были, where = где)." }
  ],
  "en-be": [
    { f: "I ___ tired.", ru: "Я устал.", a: ["am", "is", "are"], warum: "to be: I am." },
    { f: "She ___ a teacher.", ru: "Она учительница.", a: ["is", "am", "are"], warum: "he / she / it → is." },
    { f: "They ___ at home.", ru: "Они дома.", a: ["are", "is", "am"], warum: "we / you / they → are." },
    { f: "I ___ go tomorrow.", ru: "Я пойду завтра.", a: ["will", "am", "is"], warum: "Zukunft: will + Verb." },
    { f: "We ___ in Italy last year.", ru: "Мы были в Италии в прошлом году.", a: ["were", "was", "are"], warum: "Past: I / he was, we / you / they were." }
  ],
  "en-do-formen": [
    { f: "___ you speak English?", ru: "Ты говоришь по-английски?", a: ["Do", "Does", "Are"], warum: "Frage im Present Simple: do + Subjekt + Verb." },
    { f: "___ he work here?", ru: "Он здесь работает?", a: ["Does", "Do", "Is"], warum: "he / she / it → does." },
    { f: "I ___ like coffee.", ru: "Я не люблю кофе.", a: ["don't", "doesn't", "not"], warum: "Verneinung: I don't + Verb." },
    { f: "___ you see him yesterday?", ru: "Ты видел его вчера?", a: ["Did", "Do", "Does"], warum: "Past: did + Verb (Grundform)." },
    { f: "She ___ know.", ru: "Она не знает.", a: ["doesn't", "don't", "isn't"], warum: "he / she / it → doesn't." }
  ],
  "en-past-simple": [
    { f: "Yesterday I ___ well.", ru: "Вчера я хорошо спал.", a: ["slept", "sleeped", "sleep"], warum: "sleep → slept (unregelmäßig)." },
    { f: "We ___ to London.", ru: "Мы поехали в Лондон.", a: ["went", "goed", "go"], warum: "go → went." },
    { f: "She ___ in a shop.", ru: "Она работала в магазине.", a: ["worked", "work", "workt"], warum: "regelmäßig: work + -ed." },
    { f: "I ___ a new car.", ru: "Я купил новую машину.", a: ["bought", "buyed", "buy"], warum: "buy → bought." },
    { f: "Did you ___ the film?", ru: "Ты посмотрел фильм?", a: ["see", "saw", "seen"], warum: "Nach did steht die Grundform." }
  ],
  "en-it-hurts": [
    { f: "My leg ___.", ru: "У меня болит нога.", a: ["hurts", "is hurts", "hurt is"], warum: "Vollverb: it hurts (+ -s), kein is!" },
    { f: "It ___ painful.", ru: "Это больно.", a: ["is", "hurts", "does"], warum: "is + das Adjektiv (painful)." },
    { f: "My head ___ right now.", ru: "Голова болит прямо сейчас.", a: ["is hurting", "is hurts", "hurting"], warum: "is + -ing (gerade jetzt)." },
    { f: "He ___ every day.", ru: "Он работает каждый день.", a: ["works", "is works", "work"], warum: "he / she / it + Vollverb + -s." },
    { f: "Welcher Satz ist FALSCH?", ru: "Какое предложение неправильное?", a: ["It is hurts.", "It hurts.", "It is painful."], warum: "NIE: is + hurts.", satz: "It hurts." }
  ],
  "en-was-tired": [
    { f: "I ___ tired yesterday.", ru: "Вчера я был уставшим.", a: ["was", "were", "am"], warum: "I / he / she / it → was." },
    { f: "They ___ happy.", ru: "Они были счастливы.", a: ["were", "was", "are"], warum: "we / you / they → were." },
    { f: "„tired“ bedeutet …", ru: "tired – это …", a: ["müde", "die Reifen", "das Ziel"], warum: "tired = müde; tires = die Reifen.", satz: "I was tired." },
    { f: "Welcher Satz ist richtig?", ru: "Вчера я был занят.", a: ["I was busy yesterday.", "Yesterday was I busy.", "I yesterday was busy."], warum: "Subjekt – was – Adjektiv – Zeit." },
    { f: "___ you at home?", ru: "Ты был дома?", a: ["Were", "Was", "Did"], warum: "Frage: Were you …?" }
  ],
  "en-a-an": [
    { f: "I have ___ appointment.", ru: "У меня назначена встреча.", a: ["an", "a", "—"], warum: "an vor einem Vokal-LAUT (appointment)." },
    { f: "She is ___ teacher.", ru: "Она учительница.", a: ["a", "an", "—"], warum: "Beruf: a (im Deutschen ohne Artikel!)." },
    { f: "It takes ___ hour.", ru: "Это занимает час.", a: ["an", "a"], warum: "hour – das h ist stumm → an hour." },
    { f: "I need ___ umbrella.", ru: "Мне нужен зонт.", a: ["an", "a"], warum: "umbrella beginnt mit Vokal-Laut → an." },
    { f: "He is ___ university student.", ru: "Он студент университета.", a: ["a", "an"], warum: "university klingt [ju:] – Konsonant-Laut → a." }
  ],
  "en-this-that": [
    { f: "___ is my house. (hier)", ru: "Это мой дом. (здесь)", a: ["This", "That", "These"], warum: "nah, Einzahl → this." },
    { f: "___ shoes are new. (hier)", ru: "Эти туфли новые.", a: ["These", "Those", "This"], warum: "nah, Mehrzahl → these." },
    { f: "Look at ___ car over there!", ru: "Посмотри на ту машину!", a: ["that", "this", "these"], warum: "fern, Einzahl → that." },
    { f: "___ houses are old. (dort)", ru: "Те дома старые.", a: ["Those", "These", "That"], warum: "fern, Mehrzahl → those." },
    { f: "„That's right!“ bedeutet …", ru: "That's right! =", a: ["Das stimmt!", "Das ist rechts!", "Hier ist es!"], warum: "that = das Gesagte → Das stimmt / Верно!", satz: "That's right!" }
  ],
  "en-nullartikel-there-is": [
    { f: "Is there ___ electricity here?", ru: "Здесь есть электричество?", a: ["—", "an", "the"], warum: "Unzählbar → ohne Artikel.", satz: "Is there electricity here?" },
    { f: "There is ___ socket.", ru: "Тут есть розетка.", a: ["a", "the", "—"], warum: "zählbar Einzahl, NEU → a." },
    { f: "Are there ___ shops?", ru: "Здесь есть магазины?", a: ["any", "a", "an"], warum: "Mehrzahl in der Frage → any." },
    { f: "Where is ___ station?", ru: "Где вокзал?", a: ["the", "a", "—"], warum: "der bestimmte, bekannte Bahnhof → the." },
    { f: "There ___ two cars.", ru: "Там две машины.", a: ["are", "is", "be"], warum: "Mehrzahl → there are." }
  ],
  "en-zukunft-will-goingto-ing": [
    { f: "I'm ___ buy a car. (Plan)", ru: "Я собираюсь купить машину.", a: ["going to", "will to", "go"], warum: "Plan → going to." },
    { f: "I ___ help you! (gerade entschieden)", ru: "Я тебе помогу!", a: ["'ll", "'m going", "am"], warum: "spontan → will (I'll)." },
    { f: "I'm ___ to Berlin tomorrow. (fest abgemacht)", ru: "Завтра я еду в Берлин.", a: ["driving", "drive", "drove"], warum: "Termin fest → Present Progressive (am + -ing)." },
    { f: "It ___ rain. (Vorhersage)", ru: "Будет дождь.", a: ["will", "is", "does"], warum: "Vorhersage → will." },
    { f: "We are going to ___ our son.", ru: "Мы собираемся навестить сына.", a: ["visit", "visiting", "visited"], warum: "going to + Grundform." }
  ],
  "moechte-would-like": [
    { f: "I'd ___ a coffee, please.", ru: "Я бы хотел кофе, пожалуйста.", a: ["like", "want", "liking"], warum: "I'd like = ich möchte (höflich)." },
    { f: "Ich möchte … = ", ru: "Я хотел бы …", a: ["I'd like …", "I like …", "I will …"], warum: "möchte = would like; I like = ich mag.", satz: "I'd like a tea." },
    { f: "Ich will … = ", ru: "Я хочу …", a: ["I want …", "I will …", "I would …"], warum: "Achtung: ich will = I want (NICHT I will = ich werde).", satz: "I want a tea." },
    { f: "Would you ___ some water?", ru: "Хотите воды?", a: ["like", "want to", "liked"], warum: "Höfliches Angebot: Would you like …?" },
    { f: "I'd like ___ go home.", ru: "Я бы хотел пойти домой.", a: ["to", "—", "for"], warum: "would like + to + Verb." }
  ],
  // ---------------- English Stufe 3 ----------------
  "vergleich-wortstellung": [
    { f: "Englisch: Я иду домой.", ru: "Я иду домой.", a: ["I go home.", "Home go I.", "I home go."], warum: "EN wie RU: Subjekt – Verb – Rest.", lang: "en" },
    { f: "Deutsch: Сегодня я иду домой.", ru: "Сегодня я иду домой.", a: ["Heute gehe ich nach Hause.", "Heute ich gehe nach Hause."], warum: "DE: das Verb auf Platz 2 – anders als RU / EN." },
    { f: "Englisch: Сегодня я иду домой.", ru: "Сегодня я иду домой.", a: ["Today I go home.", "Today go I home."], warum: "EN: das Subjekt bleibt vor dem Verb.", lang: "en" },
    { f: "Englisch: Ты идёшь домой?", ru: "Ты идёшь домой?", a: ["Do you go home?", "Go you home?", "You go home?"], warum: "EN-Frage mit do.", lang: "en" },
    { f: "Deutsch: Ты идёшь домой?", ru: "Ты идёшь домой?", a: ["Gehst du nach Hause?", "Machst du gehen nach Hause?", "Du gehst nach Hause?"], warum: "DE-Frage: das Verb nach vorn (kein do)." }
  ],
  "en-good-well": [
    { f: "She is a ___ driver.", ru: "Она хороший водитель.", a: ["good", "well"], warum: "Vor dem Nomen → das Adjektiv good." },
    { f: "She drives ___.", ru: "Она хорошо водит.", a: ["well", "good"], warum: "Beim Verb → das Adverb well." },
    { f: "He drives ___.", ru: "Он ездит быстро.", a: ["fast", "fastly"], warum: "fast → fast (Ausnahme, kein -ly)." },
    { f: "Speak ___, please!", ru: "Говори медленно, пожалуйста!", a: ["slowly", "slow"], warum: "Beim Verb → -ly: slowly." },
    { f: "I feel ___.", ru: "Я хорошо себя чувствую.", a: ["good", "goodly"], warum: "feel / be + Adjektiv: I feel good (I'm well = mir geht es gut).", satz: "I feel good." }
  ],
  // ---------------- English Stufe 4 ----------------
  "en-ing": [
    { f: "I am ___ now.", ru: "Я сейчас читаю.", a: ["reading", "read", "reads"], warum: "am + -ing = gerade jetzt (Present Progressive)." },
    { f: "She ___ working at the moment.", ru: "Она сейчас работает.", a: ["is", "are", "does"], warum: "she → is + -ing." },
    { f: "___ is good for you.", ru: "Плавание полезно.", a: ["Swimming", "Swim", "Swims"], warum: "das Gerundium: -ing als Nomen = das Schwimmen." },
    { f: "I like ___.", ru: "Я люблю готовить.", a: ["cooking", "cook", "cooks"], warum: "like + -ing (Gerundium)." },
    { f: "Were you ___ when I called?", ru: "Ты спал, когда я позвонил?", a: ["sleeping", "sleep", "slept"], warum: "Past Progressive: were + -ing." }
  ],
  // ---------------- English Stufe 5 ----------------
  "en-phrasal-verb": [
    { f: "Can I try ___?", ru: "Можно мне это примерить?", a: ["it on", "on it", "it"], warum: "Pronomen in die Mitte: try it on." },
    { f: "Take ___ your shoes!", ru: "Сними обувь!", a: ["off", "on", "out"], warum: "take off = снимать." },
    { f: "Put ___ your coat!", ru: "Надень пальто!", a: ["on", "off", "in"], warum: "put on = надевать." },
    { f: "„try on“ ist wie im Deutschen …", ru: "try on похоже на немецкий …", a: ["anprobieren (das trennbare Verb)", "versuchen", "probieren ohne an"], warum: "Ich probiere es an = I try it on.", satz: "I try it on." },
    { f: "Welcher Satz ist richtig?", ru: "Выключи его!", a: ["Turn it off!", "Turn off it!", "Turn it!"], warum: "Pronomen in die Mitte." }
  ],
  "en-will-would": [
    { f: "I'll = ", ru: "I'll =", a: ["I will (ich werde)", "I would (ich würde)", "I am (ich bin)"], warum: "'ll = will.", satz: "I'll come." },
    { f: "I'd = ", ru: "I'd =", a: ["I would (ich würde)", "I will (ich werde)", "I do"], warum: "'d = would (или had).", satz: "I'd come." },
    { f: "I ___ help you if I could.", ru: "Я бы помог тебе, если бы мог.", a: ["would", "will", "am"], warum: "«бы» = would (der Konjunktiv II)." },
    { f: "Tomorrow I ___ call you.", ru: "Завтра я тебе позвоню.", a: ["will", "would", "am"], warum: "Zukunft = will." },
    { f: "I'm = ", ru: "I'm =", a: ["I am (ich bin)", "I will", "I would"], warum: "'m = am.", satz: "I'm here." }
  ]
};