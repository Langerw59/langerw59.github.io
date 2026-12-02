// ============================================================
// das Wörterbuch zum Grammatik-Tagestest / словарик к тесту
// 2026-12-02 · geschrieben mit Claude
// DE: Übersetzung der englischen Wörter: „deutsch · русский“.
//     Die Seite zeigt sie unter der Frage und unter jeder Antwort.
//     „✗“ = dieses Wort gibt es so nicht (falsche Form).
// RU: Перевод английских слов: «немецкий · русский».
// Neue Wörter einfach unten ergänzen (klein geschrieben).
// ============================================================
window.TT_WB = {
  // --- die Pronomen / местоимения ---
  "i": "ich · я", "me": "mich, mir · меня, мне", "my": "mein · мой", "mine": "meiner (allein) · мой (без сущ.)",
  "you": "du, ihr, Sie · ты, вы", "your": "dein, euer, Ihr · твой, ваш", "yours": "deiner (allein) · твой (без сущ.)",
  "he": "er · он", "him": "ihn, ihm · его, ему", "his": "sein · его",
  "she": "sie (Einzahl) · она", "her": "ihr, sie · её, ей", "hers": "ihrer (allein) · её (без сущ.)",
  "it": "es · оно, это", "its": "sein (bei Dingen) · его (у предмета)",
  "we": "wir · мы", "us": "uns · нас, нам", "our": "unser · наш",
  "they": "sie (Mehrzahl) · они", "them": "sie, ihnen · их, им", "their": "ihr (Mehrzahl) · их",
  "this": "dies, dieser · этот (рядом)", "that": "das, jener · тот, это (сказанное)",
  "these": "diese (Mehrzahl) · эти", "those": "jene (Mehrzahl) · те",
  "who": "wer · кто", "what": "was · что", "where": "wo · где", "something": "etwas · что-нибудь", "nothing": "nichts · ничего",
  // --- die Kurzformen / сокращения ---
  "i'm": "I am – ich bin · я есть", "i'll": "I will – ich werde · я буду", "i'd": "I would / I had – ich würde · я бы",
  "it's": "it is – es ist · это есть", "he's": "he is / he has – er ist / er hat", "she's": "she is / she has – sie ist / sie hat",
  "that's": "that is – das ist · это есть", "they're": "they are – sie sind · они есть", "you're": "you are – du bist · ты есть",
  "isn't": "is not – ist nicht · не есть", "aren't": "are not – sind nicht", "wasn't": "was not – war nicht · не был",
  "don't": "do not – (tue) nicht · не", "doesn't": "does not – (tut) nicht · не (он/она)", "didn't": "did not – (tat) nicht · не (прошлое)",
  "peter's": "Peters (Genitiv) · Петера, принадлежит Петеру",
  "this's": "✗ gibt es nicht · так не пишут", "those's": "✗ gibt es nicht · так не пишут", "thats": "✗ ohne Apostroph falsch · неправильно",
  "thises": "✗ gibt es nicht · так не говорят", "myes": "✗ gibt es nicht · так не говорят",
  // --- die Verben / глаголы ---
  "be": "sein · быть", "am": "bin (ich) · есть (я)", "is": "ist · есть (он/она/оно)", "are": "sind, bist, seid · есть (мы/вы/они)",
  "was": "war (ich, er) · был", "were": "waren, warst · были", "been": "gewesen · был (3. форма)",
  "do": "tun; Hilfsverb für Fragen · делать; вспомогательный", "does": "tut; Hilfsverb (er/sie/es) · делает; вспомогат. (он/она)",
  "did": "tat; Hilfsverb (Vergangenheit) · делал; вспомогат. (прошлое)",
  "have": "haben · иметь", "has": "hat · имеет", "had": "hatte · имел",
  "will": "werden (Zukunft) · буду", "would": "würde · бы", "could": "könnte · мог бы",
  "go": "gehen, fahren · идти, ехать", "went": "ging · пошёл", "gone": "gegangen · ушедший (3. форма)", "goed": "✗ gibt es nicht · так не говорят",
  "sleep": "schlafen · спать", "slept": "schlief, geschlafen · спал", "sleeps": "schläft · спит", "sleeping": "schlafend · спящий",
  "sleeped": "✗ gibt es nicht · так не говорят", "sleept": "✗ gibt es nicht", "slep": "✗ gibt es nicht", "slepts": "✗ gibt es nicht",
  "forget": "vergessen · забывать", "forgot": "vergaß · забыл", "forgotten": "vergessen (V3) · забытый",
  "forgets": "vergisst · забывает", "forgetted": "✗ gibt es nicht · так не говорят", "forgat": "✗ gibt es nicht",
  "eat": "essen · есть (кушать)", "ate": "aß · ел", "eaten": "gegessen · съеденный (3. форма)", "eated": "✗ gibt es nicht · так не говорят",
  "work": "arbeiten · работать", "worked": "arbeitete · работал", "working": "arbeitend · работающий", "works": "arbeitet · работает",
  "visit": "besuchen · навещать", "visited": "besuchte · навестил", "visiting": "besuchend", "visits": "besucht · навещает",
  "see": "sehen · видеть", "seen": "gesehen · увиденный (3. форма)",
  "mean": "bedeuten · значить", "means": "bedeutet · значит", "meant": "bedeutete · значил", "meaning": "die Bedeutung · значение",
  "like": "mögen; wie · нравиться; как", "want": "wollen · хотеть", "speak": "sprechen · говорить", "live": "wohnen, leben · жить",
  "understand": "verstehen · понимать", "help": "helfen · помогать", "repair": "reparieren · ремонтировать", "call": "anrufen, rufen · звонить",
  "talk": "reden · разговаривать", "look": "schauen · смотреть", "tastes": "schmeckt · на вкус", "drink": "trinken · пить",
  "sit": "sitzen, sich setzen · сидеть, садиться", "put": "legen, stellen · класть", "wags": "wedelt · виляет",
  "agree": "zustimmen · соглашаться", "agreed": "stimmte zu · согласился", "thank": "danken · благодарить", "hoped": "hoffte · надеялся", "hopped": "hüpfte · прыгал",
  "tire": "ermüden; der Reifen · утомлять; шина", "retired": "im Ruhestand · на пенсии",
  // --- die Adjektive und Adverbien / прилагательные и наречия ---
  "good": "gut (Adjektiv) · хороший", "well": "gut (Adverb) · хорошо", "better": "besser · лучше", "goodly": "✗ gibt es nicht · так не говорят",
  "bad": "schlecht (Adjektiv) · плохой", "badly": "schlecht (Adverb) · плохо", "worse": "schlechter · хуже", "badness": "die Schlechtigkeit (Substantiv) · плохость, зло",
  "nicely": "schön, nett (Adverb) · мило", "tired": "müde · усталый", "cold": "kalt · холодный", "old": "alt · старый",
  "delicious": "lecker · вкусный", "right": "richtig; rechts · правильный; правый", "very": "sehr · очень",
  "regular": "regelmäßig · правильный", "irregular": "unregelmäßig · неправильный", "pleased": "zufrieden, erfreut · довольный",
  "half": "halb, die Hälfte · половина", "only": "nur · только",
  // --- die Substantive / существительные ---
  "son": "der Sohn · сын", "sons": "die Söhne · сыновья", "wife": "die Ehefrau · жена", "daughter": "die Tochter · дочь",
  "friend": "der Freund · друг", "friends": "die Freunde · друзья", "people": "die Leute · люди",
  "name": "der Name · имя", "names": "die Namen · имена", "house": "das Haus · дом", "home": "das Zuhause · дом (at home = дома)",
  "car": "das Auto · машина", "bus": "der Bus · автобус", "station": "der Bahnhof · вокзал, станция", "television": "der Fernseher · телевизор",
  "castle": "die Burg, das Schloss · замок", "garden": "der Garten · сад", "soup": "die Suppe · суп", "coffee": "der Kaffee · кофе", "tea": "der Tee · чай",
  "dog": "der Hund · собака", "tail": "der Schwanz · хвост", "cat": "die Katze · кошка", "sun": "die Sonne · солнце",
  "weather": "das Wetter · погода", "week": "die Woche · неделя", "years": "die Jahre · годы", "english": "Englisch · английский",
  "monday": "der Montag · понедельник", "sunday": "der Sonntag · воскресенье", "schwa": "das Schwa (schwacher Laut) · слабый звук",
  // --- kleine Wörter / маленькие слова ---
  "a": "ein, eine · (один)", "the": "der, die, das · (артикль)", "and": "und · и", "not": "nicht · не",
  "yes": "ja · да", "please": "bitte · пожалуйста", "to": "zu, nach · к, в", "too": "auch; zu (viel) · тоже; слишком", "two": "zwei · два",
  "in": "in · в", "at": "an, bei · в, у", "from": "aus, von · из, от", "for": "für · для", "over": "über · над",
  "there": "dort · там", "here": "hier · здесь", "because": "weil · потому что", "until": "bis · до", "nine": "neun · девять",
  "yesterday": "gestern · вчера", "today": "heute · сегодня", "last": "letzte · прошлый", "down": "nach unten · вниз"
};

// ============================================================
// die deutschen Grammatik-Wörter / немецкие грамматические термины
// 2026-12-02 · mit Claude: „Fachwort · по-русски · дословно“
// Die Seite zeigt sie erst NACH der Antwort (sonst wäre die Antwort verraten).
// ============================================================
window.TT_WB_DE = {
  "substantiv": "das Substantiv – существительное", "substantive": "die Substantive – существительные",
  "nomen": "das Nomen – существительное (лат. nomen = имя)", "hauptwort": "das Hauptwort – существительное · дословно «главное слово»",
  "verb": "das Verb – глагол", "verben": "die Verben – глаголы", "zeitwort": "das Zeitwort – глагол · дословно «слово времени» (у глагола есть время)",
  "tätigkeitswort": "das Tätigkeitswort – глагол · дословно «слово действия»",
  "adjektiv": "das Adjektiv – прилагательное", "eigenschaftswort": "das Eigenschaftswort – прилагательное · дословно «слово свойства» (какой?)",
  "adverb": "das Adverb – наречие", "adverbien": "die Adverbien – наречия", "umstandswort": "das Umstandswort – наречие · дословно «слово обстоятельства» (как? где? когда?)",
  "pronomen": "das Pronomen – местоимение", "fürwort": "das Fürwort – местоимение · дословно «слово вместо» (für = вместо: steht für ein Nomen)",
  "präposition": "die Präposition – предлог", "präpositionen": "die Präpositionen – предлоги",
  "verhältniswort": "das Verhältniswort – предлог · дословно «слово отношения» (показывает, как предметы относятся друг к другу)",
  "verhältniswörter": "die Verhältniswörter – предлоги · дословно «слова отношения»",
  "konjunktion": "die Konjunktion – союз", "konjunktionen": "die Konjunktionen – союзы",
  "bindewort": "das Bindewort – союз · дословно «связывающее слово»", "bindewörter": "die Bindewörter – союзы · дословно «связывающие слова»",
  "artikel": "der Artikel – артикль", "geschlechtswort": "das Geschlechtswort – артикль · дословно «слово рода» (der/die/das)",
  "begleiter": "der Begleiter – артикль и т. п. · дословно «сопровождающий» (идёт перед существительным)"
};
