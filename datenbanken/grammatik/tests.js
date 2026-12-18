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
};
