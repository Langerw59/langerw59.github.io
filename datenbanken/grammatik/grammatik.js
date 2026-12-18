// ============================================================
// Die Grammatik – Sammlung der Regeln (DE · EN · RU)
// 2026-11-12: angelegt mit Claude
// DE: Jede Regel wird nur EINMAL hier aufgeschrieben.
//     Satzlabor, Satzanalyse, Sprachführer usw. verlinken nur hierher:
//     /pages/language_lab/grammatik/index.html#<id>
// RU: Каждое правило записано только ОДИН раз – здесь.
//     Остальные программы только ссылаются сюда (кнопка «?»).
//
// Aufbau einer Regel:
//   id        – kurzer Name für den Link (#en-ing)
//   thema     – id aus THEMEN
//   titel     – deutscher Titel (immer mit Artikel)
//   titel_ru  – russischer Titel
//   sprache   – "en", "de" …
//   datum     – wann eingetragen
//   formel    – die Formel in einer Zeile
//   erklaerung– Erklärung auf Russisch (Liste von Absätzen)
//   beispiele – [{ de, en, ru, hinweis }]
//   tabelle   – { kopf:[…], zeilen:[[…]], sprechen: Spaltennummer mit englischem Text }
//   merke     – kurzer Merksatz
// ============================================================
window.GRAMMATIK = {
  themen: [
    { id: "grundbegriffe", titel: "die Grundbegriffe", titel_ru: "основные понятия" },
    { id: "verb",    titel: "das Verb",          titel_ru: "глагол" },
    { id: "pronomen", titel: "das Pronomen",     titel_ru: "местоимение" },
    { id: "praeposition", titel: "die Präposition",   titel_ru: "предлог" },
    { id: "artikel", titel: "der Artikel",       titel_ru: "артикль" },
    { id: "satz",    titel: "der Satzbau",       titel_ru: "порядок слов" },
    { id: "lesen",   titel: "das Lesen",         titel_ru: "чтение и произношение" }
  ],

  // fertige Seiten, die zur Grammatik gehören (nur Links)
  links: [
    { thema: "verb", paar: "de", stufe: 8, titel: "📝 Satzlabor: Test „das Verb + die Präposition“", titel_ru: "тест в Satzlabor: какой глагол с каким предлогом и падежом; куда? / где?",
      href: "/pages/language_lab/apps/generator/de/index_de.html#test" },
    { thema: "verb", paar: "de", stufe: 1, titel: "🪜 Satzlabor Stufe 1: die Tabelle nach Petrow (mit Übung)", titel_ru: "глагол: 3 времени × 3 формы, с упражнением",
      href: "/pages/language_lab/apps/generator/de/index_de.html#stufe1" },
    { thema: "lesen", paar: "lesen", titel: "📏 die Leseregeln (Englisch)", titel_ru: "правила чтения: почему time – «тайм», night – «найт»",
      href: "/pages/language_lab/apps/SprachBox_DE_EN_Leitner_PWA/talk_leitner_pwa/leseregeln.html" },
    { thema: "lesen", paar: "lesen", titel: "🔤 der Spickzettel (die Lautschrift)", titel_ru: "все значки транскрипции [ ] в одной таблице – для отдельного слова см. «Wie liest man das?» в глоссарии",
      href: "/pages/language_lab/apps/SprachBox_DE_EN_Leitner_PWA/talk_leitner_pwa/spickzettel.html" }
  ],

  regeln: [
    {
      // 2026-11-18: mit Claude – die Wortarten; das Adjektiv oder das Adverb?
      id: "de-wortarten",
      thema: "grundbegriffe",
      sprache: "de",
      datum: "2026-11-18",
      titel: "die Wortarten – das Adjektiv oder das Adverb?",
      titel_ru: "части речи – прилагательное или наречие?",
      formel: "das Adjektiv kann eine Endung bekommen (das schnelle Auto) · das Adverb bekommt NIE eine Endung (morgens, gern, hier)",
      erklaerung: [
        "ЧАСТИ РЕЧИ. die Wortart (мн. die Wortarten) – часть речи. Изменяемые: das Nomen / das Substantiv (существительное), das Verb (глагол), das Adjektiv (прилагательное), das Pronomen (местоимение), der Artikel (артикль). Неизменяемые: das Adverb (наречие), die Präposition (предлог), die Konjunktion (союз), die Partikel (частица). Неизменяемые слова никогда не получают окончаний.",
        "ПРИЛАГАТЕЛЬНОЕ. das Adjektiv (лат. adiectivum – «приложенное, добавленное» к существительному) описывает предмет: какой? Перед существительным оно склоняется (wird dekliniert) – получает окончание: das schnelle Auto, ein schneller Zug, mit dem schnellen Zug. Его можно сравнивать: schnell – schneller – am schnellsten (die Steigerung).",
        "НАРЕЧИЕ. das Adverb (лат. ad verbum – «при глаголе») описывает действие или всё предложение: когда? где? как? как часто? – morgens, heute, hier, dort, gern, oft. Оно неизменяемое: окончаний не бывает никогда. Нельзя сказать „das gerne Auto“ или „der hiere Mann“.",
        "ГЛАВНАЯ ПУТАНИЦА. В немецком многие прилагательные можно поставить к глаголу БЕЗ окончания: Er fährt schnell. Sie singt schön. По-русски тут наречие («быстро», «красиво»), а по-немецки слово остаётся прилагательным – это называется adverbial gebraucht (употреблено как обстоятельство). Отличие от русского: в русском меняется само слово (быстрый → быстро), в немецком – нет (schnell → schnell).",
        "ТЕСТ. Можно ли поставить слово между артиклем и существительным с окончанием? das schnelle Auto – да → das Adjektiv. das morgense Auto – нет → das Adverb. Второй тест: можно ли образовать сравнение? schnell – schneller → Adjektiv; hier – „hierer“ – нет → Adverb. (Исключения: gern – lieber – am liebsten, oft – öfter.)",
        "В АНГЛИЙСКОМ – НАОБОРОТ ПРОЩЕ. Там наречие обычно получает -ly: quick (adjective) → quickly (adverb): a quick car, he drives quickly. Немецкое schnell = и quick, и quickly. Исключения: good → well, fast → fast, hard → hard.",
        "КАК ЭТО РАБОТАЕТ В SATZLABOR. Вверху «Satz bauen» есть 🔎 der Wortart-Erkenner: введите слово – программа найдёт в словаре Wiktionary его часть речи, объяснит её и кнопкой «→ in die Liste» занесёт слово в нужное поле (Verb, Adjektiv, Wann?, Wie?, Wo? или Nomen)."
      ],
      tabelle: {
        kopf: ["die Wortart", "по-русски", "veränderlich? · изменяется?", "die Frage", "Beispiele"],
        sprechen: false,
        zeilen: [
          ["das Nomen (das Substantiv)", "существительное", "ja – der Kasus, der Plural", "Wer? Was?", "der Garten, die Sonne, das Haus"],
          ["das Verb", "глагол", "ja – wird konjugiert", "Was tut …?", "gehen, schwimmen, arbeiten"],
          ["das Adjektiv", "прилагательное", "ja – wird dekliniert, Steigerung", "Wie ist …? Was für ein …?", "schnell, schön, alt – das schnelle Auto"],
          ["das Adverb", "наречие", "nein – nie eine Endung", "Wann? Wo? Wie? Wie oft?", "morgens, heute, hier, gern, oft"],
          ["das Pronomen", "местоимение", "ja", "–", "ich, du, mein, dieser"],
          ["die Präposition", "предлог", "nein", "–", "in, mit, nach, auf"],
          ["die Konjunktion", "союз", "nein", "–", "und, aber, weil, dass"]
        ]
      },
      beispiele: [
        { de: "Das schnelle Auto steht im Garten.", en: "The fast car is in the garden.", ru: "Быстрая машина стоит в саду.", hinweis: "schnelle – das Adjektiv mit Endung (vor dem Nomen)" },
        { de: "Mein Sohn fährt schnell.", en: "My son drives fast.", ru: "Мой сын ездит быстро.", hinweis: "schnell – das Adjektiv, adverbial gebraucht (ohne Endung); по-русски наречие" },
        { de: "Morgens trinke ich gern Kaffee.", en: "In the morning I like to drink coffee.", ru: "По утрам я охотно пью кофе.", hinweis: "morgens, gern – zwei Adverbien: unveränderlich" },
        { de: "Wir wohnen hier.", en: "We live here.", ru: "Мы живём здесь.", hinweis: "hier – das Adverb (Wo?)" }
      ],
      merke: "Bekommt das Wort vor einem Nomen eine Endung (das schnelle Auto)? → das Adjektiv. Nie eine Endung möglich (morgens, hier, gern)? → das Adverb."
    },
    {
      // 2026-12-02: mit Claude – die deutschen (alten) Namen der Wortarten: das Fürwort, das Verhältniswort …
      id: "de-wortarten-namen",
      thema: "grundbegriffe",
      sprache: "de",
      datum: "2026-12-02",
      titel: "die deutschen Namen der Wortarten – das Fürwort, das Verhältniswort, das Bindewort",
      titel_ru: "немецкие названия частей речи – что они значат дословно",
      formel: "jede Wortart hat zwei Namen: den lateinischen (das Pronomen) und den deutschen (das Fürwort) – der deutsche Name sagt, WAS das Wort TUT",
      erklaerung: [
        "ДВА НАЗВАНИЯ. У каждой части речи в немецком два имени: латинское (das Pronomen, die Präposition) и старое немецкое (das Fürwort, das Verhältniswort). Немецкие названия – это дословные переводы латинских. Их и сегодня употребляют в начальной школе. Если перевести немецкое название по частям, оно само объясняет, что делает слово.",
        "das Fürwort = das Pronomen = МЕСТОИМЕНИЕ. für + das Wort. Здесь für значит не «для», а «вместо»: das Fürwort steht FÜR ein Nomen – стоит ВМЕСТО существительного. Mein Sohn ist müde. → Er ist müde. (er стоит вместо mein Sohn.) Латынь: pro = вместо, nomen = имя → pro-nomen. По-русски точно так же: место-имение = «вместо имени». Все три названия значат одно и то же.",
        "das Verhältniswort = die Präposition = ПРЕДЛОГ. das Verhältnis = отношение, соотношение. Предлог показывает, в каком отношении стоят два предмета друг к другу: где, куда, с кем, для кого. Die Tasche liegt AUF dem Tisch / UNTER dem Tisch / NEBEN dem Tisch – предметы те же, меняется только их отношение. Ich fahre MIT dem Bus (отношение: средство), Er kommt AUS dem Haus (откуда), Das ist FÜR den Sohn (для кого). Латынь: prae = перед, ponere = ставить → praepositio = «поставленное перед» (перед существительным). Русское «пред-лог» – тоже «положенное перед».",
        "ЛОВУШКА: für. Слово für встречается в обоих терминах, но в разной роли. В слове das Fürwort оно часть названия («вместо»). А в предложении «Das ist für dich» само für – это die Präposition (Verhältniswort), «для». То есть: für является Verhältniswort, а в названии Fürwort оно просто означает «вместо».",
        "das Bindewort = die Konjunktion = СОЮЗ. binden = связывать. Союз связывает слова и предложения: und, aber, weil, dass. Латынь: con = вместе, iungere = соединять. Русское «союз» = «соединение».",
        "das Umstandswort = das Adverb = НАРЕЧИЕ. der Umstand = обстоятельство: когда? где? как? (heute, hier, gern). das Eigenschaftswort = das Adjektiv = ПРИЛАГАТЕЛЬНОЕ. die Eigenschaft = свойство: какой? (schnell, alt). das Hauptwort = das Substantiv / das Nomen = СУЩЕСТВИТЕЛЬНОЕ: «главное слово» предложения. das Zeitwort / das Tätigkeitswort = das Verb = ГЛАГОЛ: у глагола есть время (die Zeit), он показывает действие (die Tätigkeit). das Geschlechtswort = der Artikel = АРТИКЛЬ: показывает род (das Geschlecht): der, die, das.",
        "КАК ЗАПОМНИТЬ. Переводи немецкое название по частям: Für-wort → «вместо-слово» → местоимение. Verhältnis-wort → «слово отношения» → предлог. Binde-wort → «связывающее слово» → союз. Umstands-wort → «слово обстоятельства» → наречие. Eigenschafts-wort → «слово свойства» → прилагательное."
      ],
      tabelle: {
        kopf: ["der lateinische Name", "der deutsche Name", "дословно", "по-русски", "Beispiele"],
        sprechen: false,
        zeilen: [
          ["das Pronomen", "das Fürwort", "слово вместо (имени)", "местоимение", "ich, er, sie, mein, dieser"],
          ["die Präposition", "das Verhältniswort", "слово отношения", "предлог", "mit, aus, für, auf, in"],
          ["die Konjunktion", "das Bindewort", "связывающее слово", "союз", "und, aber, weil, dass"],
          ["das Adverb", "das Umstandswort", "слово обстоятельства", "наречие", "heute, hier, gern, oft"],
          ["das Adjektiv", "das Eigenschaftswort", "слово свойства", "прилагательное", "schnell, alt, schön"],
          ["das Substantiv (das Nomen)", "das Hauptwort", "главное слово", "существительное", "der Garten, die Sonne"],
          ["das Verb", "das Zeitwort (das Tätigkeitswort)", "слово времени (действия)", "глагол", "gehen, arbeiten"],
          ["der Artikel", "das Geschlechtswort (der Begleiter)", "слово рода", "артикль", "der, die, das, ein"]
        ]
      },
      beispiele: [
        { de: "Mein Sohn ist müde. → Er ist müde.", en: "My son is tired. → He is tired.", ru: "Мой сын устал. → Он устал.", hinweis: "er – das Fürwort (das Pronomen): steht für „mein Sohn“" },
        { de: "Die Tasche liegt auf dem Tisch.", en: "The bag is on the table.", ru: "Сумка лежит на столе.", hinweis: "auf – das Verhältniswort (die Präposition): das Verhältnis Tasche ↔ Tisch" },
        { de: "Das ist für dich.", en: "This is for you.", ru: "Это для тебя.", hinweis: "für – hier das Verhältniswort (die Präposition), nicht das Fürwort!" },
        { de: "Ich bleibe zu Hause, weil es regnet.", en: "I stay at home because it is raining.", ru: "Я остаюсь дома, потому что идёт дождь.", hinweis: "weil – das Bindewort (die Konjunktion): verbindet zwei Sätze" }
      ],
      merke: "Fürwort = steht FÜR ein Nomen (местоимение). Verhältniswort = zeigt das VERHÄLTNIS zwischen Dingen (предлог). Bindewort = BINDET Sätze (союз)."
    },
    {
      // 2026-12-02: mit Claude – warum heißt es das Umstandswort und das Eigenschaftswort? (Frage aus dem Tagestest)
      id: "de-umstandswort",
      thema: "grundbegriffe",
      sprache: "de",
      datum: "2026-12-02",
      titel: "das Umstandswort und das Eigenschaftswort – was steckt in den Namen?",
      titel_ru: "Umstandswort и Eigenschaftswort – что спрятано в названиях (и почему русские термины ничего не говорят)",
      formel: "das Eigenschaftswort sagt, WIE ein DING ist (das schnelle Auto) · das Umstandswort sagt, WANN, WO, WIE, WARUM etwas GESCHIEHT (heute, hier, gern, deshalb)",
      erklaerung: [
        "КАРТИНКА: СЦЕНА. Представьте предложение как сцену в театре. В центре – действие (das Verb): Er fährt. Вокруг действия стоят «декорации»: когда? (heute), где? (hier), как? (gern), почему? (deshalb). Вот эти декорации и есть die Umstände – обстоятельства.",
        "der Umstand = um + stehen. um = вокруг, stehen = стоять. der Umstand – дословно «то, что стоит вокруг» действия. Ср.: die Umstehenden – люди, стоящие вокруг (зеваки). unter diesen Umständen – при этих обстоятельствах. Значит, das Umstandswort = «слово про то, что стоит вокруг действия»: heute, morgen, hier, dort, gern, oft, deshalb.",
        "umständlich – ТО ЖЕ САМОЕ СЛОВО! umständlich = «со множеством обстоятельств вокруг», т. е. длинно, сложно, с лишними церемониями. Das ist mir zu umständlich = для меня это слишком сложно, слишком много всего вокруг. Machen Sie keine Umstände! = не утруждайтесь, не устраивайте церемоний. Запомнить: Umstandswort звучит «umständlich», потому что оно описывает Umstände.",
        "die Eigenschaft = свойство. eigen = собственный, свой (mein eigenes Auto – моя собственная машина). die Eigenschaft – то, что предмету «своё», его свойство: schnell, alt, rot, schön. das Eigenschaftswort – «слово свойства», отвечает на вопрос: какой предмет? Wie ist das Auto? Was für ein Auto? → das schnelle Auto.",
        "ГЛАВНОЕ ОТЛИЧИЕ ОДНОЙ ФРАЗОЙ. das Eigenschaftswort говорит про ПРЕДМЕТ (какой он). das Umstandswort говорит про ДЕЙСТВИЕ или всё предложение (когда, где, как, почему оно происходит). Предмет → Eigenschaft. Действие → Umstand.",
        "ЛОВУШКА: «Er fährt schnell». Здесь schnell по смыслу описывает действие (как едет?) – это ОБСТОЯТЕЛЬСТВО, die Umstandsbestimmung (= die Adverbialbestimmung der Art und Weise). Но в словаре schnell остаётся Eigenschaftswort: оно может стоять перед существительным с окончанием (das schnelle Auto) и сравниваться (schneller, am schnellsten). Поэтому точно говорят: schnell ist ein Adjektiv, adverbial gebraucht. Настоящее Umstandswort (heute, hier, gern) НИКОГДА не получает окончания: «das gerne Auto», «der hiere Mann» – невозможно. (das heutige Wetter – можно, но heutig – это уже другое слово, das Adjektiv, сделанное из heute.)",
        "ДВА СЛОВА «UMSTAND» – ОТСЮДА ПУТАНИЦА. В немецкой грамматике слово Umstand встречается дважды: 1) das Umstandswort = часть речи (die Wortart) – что за слово по словарю; 2) die Umstandsbestimmung = член предложения (das Satzglied) – какую роль слово играет в предложении. В «Er fährt schnell»: Wortart – das Adjektiv, Satzglied – die Umstandsbestimmung. В «Er fährt heute»: Wortart – das Adverb, Satzglied – тоже die Umstandsbestimmung. Роль одна, части речи разные.",
        "ПОЧЕМУ РУССКИЕ ТЕРМИНЫ НИЧЕГО НЕ ГОВОРЯТ. Русские названия – это дословные переводы (die Lehnübersetzung, калька) с латыни, сделанные очень давно, из старых церковнославянских слов, которыми сегодня никто не пользуется: наречие = на + речие («при слове») ← лат. ad-verbium (ad = при, verbum = слово, глагол) – «то, что стоит при глаголе». прилагательное ← лат. ad-iectivum (ad-icere = прибавлять, прикладывать) – «прилагаемое к существительному». существительное ← лат. substantivum (die Substanz – сущность, существо). глагол ← старославянское «глаголъ» = слово, речь (глаголить = говорить) ← лат. verbum = слово. Немецкие названия – тоже кальки с латыни, но из ЖИВЫХ слов, которые и сегодня употребляют каждый день: die Eigenschaft, der Umstand, die Zeit, die Tätigkeit, das Haupt (голова → главное). Поэтому Eigenschaftswort понятнее, чем «прилагательное».",
        "КАК ЗАПОМНИТЬ. Задайте вопрос: Wie ist das DING? → das Eigenschaftswort (das schnelle Auto, das Auto ist schnell). Wann? Wo? Wie? Warum GESCHIEHT es? → der Umstand (heute, hier, gern, deshalb). Проверка: может ли слово получить окончание перед существительным? Может (das schnelle Auto) → Eigenschaftswort. Не может никогда (heute, hier, gern) → Umstandswort."
      ],
      tabelle: {
        kopf: ["die Frage", "der Umstand", "das Umstandswort (das Adverb)", "по-русски"],
        sprechen: false,
        zeilen: [
          ["Wann? Wie oft?", "die Zeit", "heute, morgen, jetzt, oft, immer, morgens", "когда? как часто?"],
          ["Wo? Wohin? Woher?", "der Ort", "hier, dort, oben, draußen, irgendwo", "где? куда? откуда?"],
          ["Wie?", "die Art und Weise", "gern, so, anders, kaum", "как? каким образом?"],
          ["Warum?", "der Grund", "deshalb, darum, trotzdem", "почему?"]
        ]
      },
      beispiele: [
        { de: "Das schnelle Auto steht vor dem Haus.", en: "The fast car is in front of the house.", ru: "Быстрая машина стоит перед домом.", hinweis: "schnelle – das Eigenschaftswort: Wie ist das Auto? (mit Endung -e)" },
        { de: "Das Auto ist schnell.", en: "The car is fast.", ru: "Машина быстрая.", hinweis: "schnell – das Eigenschaftswort: eine Eigenschaft des Autos (ohne Endung, nach „ist“)" },
        { de: "Er fährt schnell.", en: "He drives fast.", ru: "Он едет быстро.", hinweis: "schnell – die Wortart: das Adjektiv (adverbial gebraucht); im Satz: die Umstandsbestimmung (Wie fährt er?)" },
        { de: "Heute fährt er gern nach Krefeld.", en: "Today he likes driving to Krefeld.", ru: "Сегодня он охотно едет в Krefeld.", hinweis: "heute (Wann?), gern (Wie?) – zwei echte Umstandswörter: nie eine Endung" },
        { de: "Das ist mir zu umständlich.", en: "That is too complicated for me.", ru: "Для меня это слишком сложно.", hinweis: "umständlich ← der Umstand: „mit zu vielen Umständen“" }
      ],
      merke: "der Umstand = um + stehen: was UM die Handlung herum STEHT (wann, wo, wie, warum). die Eigenschaft = was einem DING eigen ist (wie es ist). Ding → Eigenschaftswort. Handlung → Umstandswort."
    },
    {
      // 2026-11-18: mit Claude – die Wortart und das Satzglied (zwei verschiedene Ebenen)
      id: "de-wortart-satzglied",
      thema: "grundbegriffe",
      sprache: "de",
      datum: "2026-11-18",
      titel: "die Wortart und das Satzglied – zwei verschiedene Dinge",
      titel_ru: "часть речи и член предложения – это разные вещи",
      formel: "die Wortart = WAS für ein Wort? (das Verb, das Adverb …) · das Satzglied = WELCHE ROLLE hat es im Satz? (das Subjekt, die Ortsangabe …) – man findet es mit der Frage (Wer? Wo? Wann? Wie?)",
      definitionen: [
        { wort: "die Wortart", de: "Die Wortart sagt, zu welcher Gruppe ein Wort gehört – unabhängig vom Satz. Sie steht im Wörterbuch.", ru: "Часть речи говорит, к какой группе относится слово само по себе, вне предложения. Она указана в словаре." },
        { wort: "das Satzglied", de: "Das Satzglied sagt, welche Aufgabe ein Wort (oder eine Wortgruppe) in einem bestimmten Satz hat. Man erfragt es mit einer Frage.", ru: "Член предложения говорит, какую роль слово (или группа слов) играет в конкретном предложении. Его находят вопросом." }
      ],
      erklaerung: [
        "ДВА УРОВНЯ. В школе это учат как две разные вещи: die Wortart (часть речи) – это «паспорт» слова, он всегда одинаковый. das Satzglied (член предложения) – это «должность» слова в данном предложении, она зависит от предложения. Сравнение: человек по профессии электрослесарь (Wortart), а на собрании он председатель (Satzglied).",
        "ЧЛЕНЫ ПРЕДЛОЖЕНИЯ (die Satzglieder): das Subjekt – подлежащее (Wer? Was?), das Prädikat – сказуемое (Was tut …?), das Dativobjekt – дополнение в дательном (Wem?), das Akkusativobjekt – дополнение в винительном (Wen? Was?), die Adverbialbestimmung – обстоятельство: der Zeit (Wann? Wie oft?), des Ortes (Wo? Wohin? Woher?), der Art und Weise (Wie?).",
        "ОДНА РОЛЬ – РАЗНЫЕ ЧАСТИ РЕЧИ. На вопрос Wo? (die Ortsangabe) могут ответить: das Adverb (hier, dort, irgendwo) или die Präposition + das Nomen (im Garten). На вопрос Wann?: das Adverb (morgens, heute) или die Präposition + das Nomen (am Montag). На вопрос Wie?: das Adverb (gern) или das Adjektiv без окончания (schnell, langsam – adverbial gebraucht).",
        "ОДНА ЧАСТЬ РЕЧИ – РАЗНЫЕ РОЛИ. das Nomen „die Sonne“ может быть das Subjekt (Die Sonne scheint.) или das Akkusativobjekt (Ich sehe die Sonne.) или частью Ortsangabe (in der Sonne).",
        "КАК ЭТО В SATZLABOR (Satz bauen). Поля там – это die Satzglieder (вопросы Wer? Wem? Wann? Wo? Wie?). После «🔍 prüfen» программа сразу показывает 📗 die Wortart слова (например: irgendwo – das Adverb des Ortes). Если слово по смыслу отвечает на другой вопрос, появляется ⚠ подсказка и кнопка «→ ins Feld Wo?» – слово само переходит в нужное поле. В «Meine Wörter» у каждого слова тоже видна часть речи. «✓ steht im Wörterbuch» означает только правильную орфографию.",
        "das Verb И das Prädikat – НЕ одно и то же. das Verb – часть речи (слово в словаре: kümmern, gehen). das Prädikat – член предложения, «сказуемое». В простом предложении Prädikat = один глагол (Die Sonne scheint.). Но Prädikat может состоять из нескольких глаголов: Die Sonne HAT … GESCHIENEN (das Hilfsverb + das Partizip II), Ich WILL nach Hause GEHEN (das Modalverb + der Infinitiv), Ich STEHE früh AUF (trennbares Verb). Все эти части вместе – одно Prädikat. Поэтому das Hilfsverb в Satzlabor не отдельное поле: оно часть Prädikat.",
        "ОТКУДА СЛОВА (die Etymologie). das Prädikat ← лат. praedicatum «высказанное» (praedicare – «объявлять, высказывать»): то, что высказано о подлежащем. Русское «сказуемое» – дословный перевод (калька): «то, что сказано». das Subjekt ← лат. subiectum «положенное под, лежащее в основе» – русское «подлежащее» тоже калька: «лежащее под». То есть русские грамматические термины – переводы латинских, и смысл у них один.",
        "ГЛАГОЛ КАК СУЩЕСТВИТЕЛЬНОЕ (das substantivierte Verb / der substantivierte Infinitiv). Любой инфинитив можно сделать существительным: laufen → das Laufen (бег), essen → das Essen (еда), lesen → das Lesen (чтение). Правило: всегда пишется с большой буквы и всегда среднего рода – das. Das Laufen ist gesund. Beim Laufen höre ich Musik (beim = bei dem). Поэтому программа в поле Nomen находит «das Laufen» – это не ошибка.",
        "ПРОВЕРКА ВОПРОСОМ. Чтобы найти поле, задай вопрос к слову в готовом предложении: Ich habe es irgendwo gefunden. – Wo habe ich es gefunden? – irgendwo → die Ortsangabe."
      ],
      tabelle: {
        kopf: ["das Wort", "die Wortart · часть речи", "die Frage", "das Satzglied · член предложения"],
        sprechen: 0,
        sprache: "de",
        zeilen: [
          ["irgendwo", "das Adverb (Ort) · наречие места", "Wo?", "die Ortsangabe"],
          ["im Garten", "die Präposition + das Nomen", "Wo?", "die Ortsangabe"],
          ["morgens", "das Adverb (Zeit)", "Wann?", "die Zeitangabe"],
          ["oft", "das Adverb (Zeit)", "Wie oft?", "die Zeitangabe"],
          ["gern", "das Adverb", "Wie?", "die Art und Weise"],
          ["schnell", "das Adjektiv (adverbial gebraucht)", "Wie?", "die Art und Weise"],
          ["die Sonne", "der Artikel + das Nomen", "Wer? / Wen?", "das Subjekt oder das Akkusativobjekt"],
          ["kümmert", "das Verb (finit)", "Was tut …?", "das Prädikat"]
        ]
      },
      beispiele: [
        { de: "Ich habe den Schlüssel irgendwo gefunden.", en: "I found the key somewhere.", ru: "Я где-то нашёл ключ.", hinweis: "irgendwo – das Adverb; Frage Wo? → die Ortsangabe" },
        { de: "Morgens trinke ich gern Kaffee.", en: "In the morning I like to drink coffee.", ru: "По утрам я охотно пью кофе.", hinweis: "morgens → Wann? (die Zeitangabe); gern → Wie? (die Art und Weise)" },
        { de: "Die Sonne scheint.", en: "The sun is shining.", ru: "Светит солнце.", hinweis: "die Sonne – das Nomen, hier das Subjekt (Wer? Was?)" },
        { de: "Ich sehe die Sonne.", en: "I see the sun.", ru: "Я вижу солнце.", hinweis: "dasselbe Nomen – hier das Akkusativobjekt (Wen? Was?)" }
      ],
      merke: "Die Wortart steht im Wörterbuch (das Adverb). Das Satzglied findet man mit der Frage im Satz (Wo? → die Ortsangabe). „irgendwo“ = das Adverb und antwortet auf Wo?"
    },
    {
      // 2026-11-18: mit Claude – Einteilung der Verben (wie in der Datenbank)
      id: "de-verbarten",
      thema: "verb",
      sprache: "de",
      datum: "2026-11-18",
      titel: "das starke, das schwache und das gemischte Verb; trennbar und untrennbar; reflexiv",
      titel_ru: "сильные, слабые и смешанные глаголы; отделяемые и неотделяемые приставки; возвратные",
      formel: "die Stammformen: der Infinitiv – das Präteritum – das Partizip II (gehen – ging – gegangen · machen – machte – gemacht · bringen – brachte – gebracht)",
      erklaerung: [
        "ТРИ ОСНОВНЫЕ ФОРМЫ. die Stammformen – три формы, по которым строятся все времена: der Infinitiv (gehen), das Präteritum (ging), das Partizip II (gegangen). По ним глаголы и делятся на типы. Satzlabor показывает их под выбранным глаголом.",
        "СЛАБЫЙ ГЛАГОЛ. das schwache Verb (= regelmäßig, правильный): корень не меняется, в Präteritum добавляется -te, Partizip II: ge- … -t. machen – machte – gemacht, spielen – spielte – gespielt. Таких глаголов большинство, и все новые слова (googeln – googelte – gegoogelt) – слабые.",
        "СИЛЬНЫЙ ГЛАГОЛ. das starke Verb (≈ unregelmäßig, неправильный): в Präteritum меняется корневая гласная – der Ablaut (чередование гласной), Partizip II: ge- … -en. gehen – ging – gegangen, sehen – sah – gesehen, fliegen – flog – geflogen. Их около 200, их учат наизусть – как английские irregular verbs (go – went – gone).",
        "СМЕШАННЫЙ ГЛАГОЛ. das gemischte Verb: гласная меняется (как у сильного), но окончания -te и -t (как у слабого). bringen – brachte – gebracht, denken – dachte – gedacht, wissen – wusste – gewusst. Их всего около десяти.",
        "СМЕНА ГЛАСНОЙ В НАСТОЯЩЕМ. der Vokalwechsel im Präsens: у многих сильных глаголов гласная меняется уже в du и er/sie/es: fahren → du fährst, er fährt; sehen → du siehst; geben → du gibst. В ich, wir, ihr, sie – без изменений.",
        "ОТДЕЛЯЕМЫЕ ПРИСТАВКИ. das trennbare Verb: ударная приставка (an-, auf-, aus-, ein-, mit-, zu- …) в предложении уходит в конец: aufstehen → Ich stehe um 7 Uhr auf. Partizip II: auf-ge-standen (ge- внутри).",
        "НЕОТДЕЛЯЕМЫЕ ПРИСТАВКИ. das untrennbare Verb: безударные приставки be-, ge-, er-, ver-, zer-, ent-, emp-, miss- никогда не отделяются и в Partizip II нет ge-: bezahlen – bezahlte – bezahlt, verkaufen – verkauft, beginnen – begonnen.",
        "ВОЗВРАТНЫЕ. das reflexive Verb: глагол с sich (как русское -ся): sich waschen – ich wasche mich, du wäschst dich. Perfekt всегда с haben: Ich habe mich gewaschen."
      ],
      tabelle: {
        kopf: ["die Art", "der Infinitiv", "das Präteritum", "das Partizip II", "Merkmal · признак"],
        sprechen: false,
        zeilen: [
          ["schwach", "machen", "machte", "gemacht", "-te / ge-…-t, Stamm bleibt"],
          ["stark", "gehen", "ging", "gegangen", "Ablaut / ge-…-en"],
          ["stark + Vokalwechsel", "fahren (du fährst)", "fuhr", "gefahren", "a → ä im Präsens"],
          ["gemischt", "bringen", "brachte", "gebracht", "Ablaut + -te / -t"],
          ["trennbar", "aufstehen", "stand … auf", "aufgestanden", "Vorsilbe ans Satzende"],
          ["untrennbar", "bezahlen", "bezahlte", "bezahlt", "kein ge-"],
          ["reflexiv", "sich waschen", "wusch sich", "hat sich gewaschen", "mit sich"]
        ]
      },
      beispiele: [
        { de: "Ich machte die Hausaufgaben.", en: "I did the homework.", ru: "Я делал домашнее задание.", hinweis: "schwach: machen – machte – gemacht" },
        { de: "Die Sonne schien den ganzen Tag.", en: "The sun shone all day.", ru: "Солнце светило весь день.", hinweis: "stark: scheinen – schien – geschienen" },
        { de: "Er brachte mir einen Brief.", en: "He brought me a letter.", ru: "Он принёс мне письмо.", hinweis: "gemischt: bringen – brachte – gebracht" },
        { de: "Wir haben die Rechnung bezahlt.", en: "We have paid the bill.", ru: "Мы оплатили счёт.", hinweis: "untrennbar: be- → kein ge-" }
      ],
      merke: "schwach: -te / -t · stark: neuer Vokal + -en · gemischt: neuer Vokal + -te / -t · be-, ver-, er- … → kein ge-"
    },
    {
      // 2026-11-18: mit Claude – Artikel-Finder im Satzlabor
      id: "de-artikel-finden",
      kern: true,  // ★ 2026-11-19: zum Lernen (das Kern-Programm)
      thema: "artikel",
      sprache: "de",
      datum: "2026-11-18",
      titel: "der, die oder das? – das Genus erkennen (das Grundwort und die Endungen)",
      titel_ru: "как узнать артикль существительного: основное слово и окончания",
      formel: "das Kompositum: Bestimmungswort + Grundwort → der Artikel kommt vom Grundwort (die Sonne + der Schein = der Sonnenschein)",
      erklaerung: [
        "ЧТО ТАКОЕ GENUS. das Genus (лат. genus – «род, порода») – грамматический род: das Maskulinum (мужской) → der, das Femininum (женский) → die, das Neutrum (средний, лат. neuter – «ни тот, ни другой») → das. Во множественном числе (der Plural) у всех один артикль: die. Род в немецком часто не совпадает с русским: die Sonne – но «солнце» среднего рода; der Mond – но «луна» женского.",
        "ГЛАВНОЕ ПРАВИЛО: ОСНОВНОЕ СЛОВО. das Kompositum (лат. compositum – «составленное») – сложное слово. Первая часть – das Bestimmungswort («определяющее слово»: какой?), последняя – das Grundwort («основное слово»: что?). Артикль ВСЕГДА берётся от последнего слова: die Sonne + der Schein = der Sonnenschein; das Haus + die Tür = die Haustür; die Arbeit + der Kollege = der Arbeitskollege. Поэтому длинные слова не страшны – смотрите на конец.",
        "ОКОНЧАНИЯ – ВСЕГДА (100 %). -ung, -heit, -keit, -schaft, -ion, -tät → die (die Zeitung, die Freiheit, die Station). -chen, -lein (уменьшительные) → das (das Mädchen, das Fräulein – поэтому «девочка» среднего рода!). -ismus, -ling → der (der Tourismus, der Frühling).",
        "ОКОНЧАНИЯ – ОБЫЧНО (есть исключения). -e → чаще die (die Lampe, но der Junge, das Auge). -ei, -ie, -ik, -ur, -anz, -enz → die (die Bäckerei, die Musik). -ment, -um → das (das Dokument, das Zentrum). -or, -ant, -ig, -ich → der (der Motor, der Honig).",
        "N-СКЛОНЕНИЕ. die n-Deklination (слабое склонение): некоторые существительные мужского рода получают -n/-en во всех падежах, кроме именительного: der Kollege → den Kollegen, dem Kollegen. Satzlabor показывает это сразу при поиске артикля.",
        "КАК ЭТО РАБОТАЕТ В SATZLABOR. В полях Wer? / Wem? / Wen? выберите «✏️ eigenes Nomen eingeben», напишите слово и нажмите «🔍 Artikel finden». Программа ищет: 1) в своём словаре, 2) в Wiktionary (сначала всё слово, потом основное слово), 3) без интернета – по правилам окончаний. Артикль можно исправить кнопками der / die / das / Plural; слово сохраняется в «Meine Wörter»."
      ],
      tabelle: {
        kopf: ["die Endung", "der Artikel", "wie sicher · насколько точно", "Beispiele"],
        sprechen: false,
        zeilen: [
          ["-ung, -heit, -keit, -schaft", "die", "immer · всегда", "die Zeitung, die Freiheit, die Möglichkeit, die Freundschaft"],
          ["-ion, -tät", "die", "immer · всегда", "die Station, die Universität"],
          ["-chen, -lein", "das", "immer · всегда", "das Mädchen, das Brötchen, das Fräulein"],
          ["-ismus, -ling", "der", "immer · всегда", "der Tourismus, der Frühling"],
          ["-e", "die", "meistens · обычно", "die Lampe, die Sonne – aber: der Junge, das Auge"],
          ["-ei, -ie, -ik, -ur, -anz, -enz", "die", "meistens · обычно", "die Bäckerei, die Familie, die Musik, die Natur"],
          ["-ment, -um", "das", "meistens · обычно", "das Dokument, das Zentrum – aber: der Reichtum"],
          ["-or, -ant, -ig, -ich", "der", "meistens · обычно", "der Motor, der Elefant, der Honig, der Teppich"]
        ]
      },
      beispiele: [
        { de: "Die Sonne scheint.", en: "The sun is shining.", ru: "Солнце светит.", hinweis: "die Sonne – Femininum (по-русски средний род!)" },
        { de: "Der Sonnenschein ist warm.", en: "The sunshine is warm.", ru: "Солнечный свет тёплый.", hinweis: "das Grundwort: der Schein → der Sonnenschein" },
        { de: "Ich sehe einen Arbeitskollegen.", en: "I see a colleague.", ru: "Я вижу коллегу.", hinweis: "n-Deklination: der Kollege → den Kollegen" },
        { de: "Die Zeitung liegt auf dem Tisch.", en: "The newspaper is on the table.", ru: "Газета лежит на столе.", hinweis: "-ung → immer die" }
      ],
      merke: "Bei langen Wörtern zählt das LETZTE Wort: der Schein → der Sonnenschein. -ung, -heit, -keit, -schaft, -ion, -tät → immer die · -chen, -lein → immer das"
    },
    {
      // 2026-11-18: mit Claude – konjugieren / deklinieren
      id: "de-konjugieren-deklinieren",
      thema: "grundbegriffe",
      sprache: "de",
      datum: "2026-11-18",
      titel: "konjugieren und deklinieren",
      titel_ru: "спрягать и склонять – в чём разница",
      formel: "das Verb → konjugieren (спрягать)  ·  das Nomen, der Artikel, das Adjektiv, das Pronomen → deklinieren (склонять)",
      // definitionen: deutscher Text + Knopf „по-русски“ zum Aufklappen der Übersetzung
      definitionen: [
        { wort: "konjugieren (die Konjugation)",
          de: "Konjugieren bedeutet, ein Verb (Tuwort) an verschiedene grammatische Merkmale anzupassen: an die Person (ich, du, er …), die Zahl (der Numerus), die Zeit (das Tempus) und die Aussageweise (der Modus).",
          ru: "Спрягать – значит изменять глагол в соответствии с грамматическими признаками: по лицам (я, ты, он …), по числам (число), по временам (время) и по наклонениям (наклонение)." },
        { wort: "deklinieren (die Deklination)",
          de: "Deklinieren bedeutet, ein Nomen (Namenwort), einen Artikel, ein Adjektiv (Wiewort) oder ein Pronomen (Fürwort) an den Fall (der Kasus), die Zahl (der Numerus) und das Geschlecht (das Genus) anzupassen.",
          ru: "Склонять – значит изменять существительное, артикль, прилагательное или местоимение по падежам, по числам и по родам." }
      ],
      erklaerung: [
        "Konjugieren (спрягать) – это только про глагол (das Verb). Глагол меняется по лицу, числу, времени и наклонению: ich gehe, du gehst, er geht, wir gehen; ich ging; ich würde gehen.",
        "Deklinieren (склонять) – это про всё, что меняется по падежам: das Nomen (существительное), der Artikel, das Adjektiv, das Pronomen. Они меняются по падежу (der Kasus), числу (der Numerus) и роду (das Genus): der Mann, des Mannes, dem Mann, den Mann.",
        "Значит, «ich gehe, du gehst, er geht» – это die Konjugation (спряжение = изменение глагола по лицам и временам = die Beugung), а не die Deklination. В русском точно так же: «я иду, ты идёшь» – спряжение; «стол, стола, столу» – склонение.",
        "Die Etymologie: konjugieren ← лат. coniugare «запрягать вместе» (con- «вместе» + iugum «ярмо», нем. das Joch). Русское «спрягать» – та же картинка: «впрягать, упряжь». deklinieren ← лат. declinare «отклонять, наклонять» (de- «от» + clinare «наклонять»). Русское «склонять» – тот же образ. Оба русских слова – кальки (Lehnübersetzungen) с латыни.",
        "По-английски: to conjugate (спрягать), to decline (склонять)."
      ],
      tabelle: {
        kopf: ["konjugieren · спрягать (das Verb)", "deklinieren · склонять (das Nomen)"],
        sprechen: true,
        zeilen: [
          ["ich gehe · я иду · 1. Person Singular",      "der Mann · der Nominativ · кто?"],
          ["du gehst · ты идёшь · 2. Person Singular",   "des Mannes · der Genitiv · чей?"],
          ["er geht · он идёт · 3. Person Singular",     "dem Mann · der Dativ · кому?"],
          ["wir gehen · мы идём · 1. Person Plural",     "den Mann · der Akkusativ · кого?"],
          ["ihr geht · вы идёте · 2. Person Plural",     "die Männer · der Plural · мужчины"],
          ["sie gehen · они идут · 3. Person Plural",    "den Männern · der Dativ Plural · мужчинам"],
          ["ich ging · я шёл · das Präteritum",          "—"]
        ]
      },
      beispiele: [
        { de: "Ich gehe nach Hause.", en: "I go home.", ru: "Я иду домой.", hinweis: "gehe – глагол спрягается (konjugiert)" },
        { de: "Du gehst nach Hause.", en: "You go home.", ru: "Ты идёшь домой.", hinweis: "gehst – другое лицо" },
        { de: "Das Auto des Mannes ist neu.", en: "The man's car is new.", ru: "Машина мужчины новая.", hinweis: "des Mannes – склоняется (dekliniert), der Genitiv" },
        { de: "Ich helfe dem Mann.", en: "I help the man.", ru: "Я помогаю мужчине.", hinweis: "dem Mann – der Dativ" }
      ],
      merke: "Глагол – konjugieren (спрягать): ich gehe, du gehst. Существительное, артикль, прилагательное, местоимение – deklinieren (склонять): der Mann, des Mannes, dem Mann."
    },
    {
      id: "en-ing",
      thema: "verb",
      sprache: "en",
      datum: "2026-11-12, überarbeitet 2026-11-17",
      titel: "die Endung -ing (das Partizip I und das Gerundium)",
      titel_ru: "окончание -ing: go → going, visit → visiting",
      formel: "Verb + -ing = das Verb «im Gang»  ·  going ≈ gehend ≈ идущий / идя / хождение",
      erklaerung: [
        "ТЕРМИНЫ (таблица 0). У английского глагола 4 основные формы: V1 (der Infinitiv: go), V2 (das Präteritum: went), V3 (das Partizip II: gone) и V-ing. У формы V-ing два грамматических названия – по её работе в предложении: present participle (das Partizip I) – когда она описывает процесс или признак, и gerund (das Gerundium) – когда она работает как существительное. Форма одна, названия два.",
        "ВРЕМЯ И ВИД. В английской грамматике у глагола два «измерения»: die Zeitform (das Tempus) – КОГДА (Present, Past, Future) и der Aspekt – КАК (Simple – просто факт, Continuous/Progressive – в процессе, die Verlaufsform; Perfect – завершено). Название времени всегда складывается из двух слов: Past + Continuous = Past Continuous. В немецком языке нет грамматической Verlaufsform – её заменяют словом gerade. В русском похожая идея – несовершенный вид (шёл, а не пошёл), но точно совпадает не всегда.",
        "ФОРМУЛЫ (das Hilfsverb be + V-ing): Present Continuous = am / is / are + V-ing. Past Continuous = was / were + V-ing. Future Continuous = will be + V-ing. Отрицание: not после Hilfsverb (I am not going). Вопрос: Hilfsverb вперёд (Are you going?).",
        "-ING – ЭТО ОДНА ИЗ ФОРМ ГЛАГОЛА. Как немецкий глагол имеет формы gehen – geht – ging – gegangen, так и у английского глагола есть свои формы: go – goes – went – gone – going. Каждая форма нужна для своего времени (die Zeitform). Смотрите таблицу 1.",
        "КАЖДОЕ ВРЕМЯ ИМЕЕТ ПАРУ: простое (Simple) и «в процессе» (Continuous). Формула Continuous: глагол be в нужном времени + форма на -ing. Меняется только be (am → was → will be), а going остаётся всегда одинаковым. Смотрите таблицу 2 – она построена на предложении «Ich gehe nach Hause».",
        "ГЛАВНАЯ МЫСЛЬ. Простая форма (go, visit) называет действие вообще – как в словаре: «ходить», «посещать». Форма с -ing (going, visiting) показывает действие изнутри: оно идёт, длится, ещё не закончено. Ближе всего по-немецки окончание -end: gehen → gehend, besuchen → besuchend (das Partizip I). По-русски: идущий / идя, посещающий / посещая.",
        "Форма с -ing сама по себе – не сказуемое. Нельзя сказать I going или we visiting. Ей всегда нужен помощник перед ней или своё место в предложении. Таких ролей четыре.",
        "РОЛЬ 1 – «сейчас в процессе» (das Present Continuous): am / is / are + -ing. Дословно I am going = «я есть идущий», по-немецки «ich bin gehend». Так по-немецки не говорят, говорят Ich gehe gerade. А в английском am going обязательно, если действие идёт в эту минуту или временно (сегодня, на этой неделе).",
        "То же в прошлом (das Past Continuous): was / were + -ing = «был в процессе». I was reading when you called – я как раз читал, когда ты позвонил. Обычно так описывают фон, на котором что-то случилось.",
        "РОЛЬ 2 – план (going to): am / is / are going to + простой глагол = «собираюсь». Здесь going уже не значит «иду», это готовое выражение, как немецкое Ich habe vor … или Ich werde …. После to глагол стоит без -ing: going to visit, а не going to visiting.",
        "РОЛЬ 3 – действие как предмет (das Gerundium). Перед ним нет am / is / are. Это как немецкое das Besuchen, das Lesen, das Reisen: из глагола сделали существительное. Где его ставят: в начале предложения (Visiting museums is interesting); после глаголов like, love, enjoy, stop, finish (I like reading); после предлогов before, after, without (before going – vor dem Gehen, перед тем как идти).",
        "РОЛЬ 4 – признак, как прилагательное (das Partizip I). Стоит перед существительным: a sleeping child – ein schlafendes Kind – спящий ребёнок; boiling water – kochendes Wasser – кипящая вода. Здесь английский и немецкий совпадают полностью: -ing = -end.",
        "КАК УЗНАТЬ РОЛЬ – посмотрите, что стоит слева. am / is / are / was / were → процесс (роль 1). going to → план (роль 2). like, stop, before … или -ing в начале предложения → действие как предмет (роль 3). Сразу после -ing идёт существительное (a sleeping child) → признак (роль 4).",
        "ИСКЛЮЧЕНИЯ для роли 1. Глаголы состояния обычно без -ing, потому что это не процесс: know, like, want, need, understand, have (= иметь). Правильно I know, I want – а не I am knowing.",
        "ПРОИЗНОШЕНИЕ: -ing [ɪŋ] – короткое «и» и носовое «н», как в немецком der Ring, lang. Звук «г» в конце не произносится: going ≈ «гоуин», не «гоуинг».",
        "ПРАВОПИСАНИЕ – смотрите таблицу 3."
      ],
      tabellen: [
      {
        titel: "0) die Fachbegriffe · грамматические термины (выучить!)",
        kopf: ["der Begriff (English)", "Deutsch", "Русский", "das Beispiel · пример"],
        sprechen: false,
        zeilen: [
          ["base form / infinitive (V1)",   "der Infinitiv, die Grundform",            "инфинитив, начальная форма",          "go, visit"],
          ["past simple (V2)",              "das Präteritum",                          "простое прошедшее",                   "went, visited"],
          ["past participle (V3)",          "das Partizip II (das Partizip Perfekt)",  "причастие прошедшего времени",        "gone, visited"],
          ["present participle (V-ing)",    "das Partizip I (das Partizip Präsens)",   "причастие настоящего времени / деепричастие", "going = gehend = идущий / идя"],
          ["gerund (V-ing)",                "das Gerundium, das substantivierte Verb", "герундий, отглагольное существительное", "going = das Gehen = хождение"],
          ["auxiliary verb",                "das Hilfsverb",                           "вспомогательный глагол",              "be, have, will"],
          ["tense",                         "die Zeitform, das Tempus",                "время глагола",                       "Present, Past, Future"],
          ["aspect: simple – continuous (progressive) – perfect", "der Aspekt: einfach – Verlaufsform – vollendet", "вид действия: простой – длительный – завершённый", "I go – I am going – I have gone"]
        ]
      },
      {
        titel: "1) die Formen des Verbs · формы глагола (go = gehen)",
        kopf: ["English", "Deutsch", "Русский", "wofür · для чего"],
        sprechen: 0,
        zeilen: [
          ["go",    "gehen (der Infinitiv)",     "идти / ходить",   "вообще; I go, we go"],
          ["goes",  "er geht",                   "он идёт",         "только he / she / it в настоящем"],
          ["went",  "ging (das Präteritum)",     "шёл / пошёл",     "прошлое: I went"],
          ["gone",  "gegangen (das Partizip II)", "ушёл / ушедший", "с have: I have gone"],
          ["going", "gehend (das Partizip I)",   "идущий / идя",    "с am / is / are / was / were: I am going"]
        ]
      },
      {
        titel: "2) die Zeitformen: einfach und mit -ing · времена: простое и с -ing",
        kopf: ["English", "der Name", "Deutsch", "Русский"],
        sprechen: 0,
        zeilen: [
          ["I go home.",             "Present Simple",     "Ich gehe nach Hause. (oft, immer)",       "Я хожу домой (обычно)."],
          ["I am going home.",       "Present Continuous", "Ich gehe gerade nach Hause.",              "Я сейчас иду домой."],
          ["I went home.",           "Past Simple",        "Ich ging nach Hause.",                     "Я пошёл домой."],
          ["I was going home.",      "Past Continuous",    "Ich war gerade auf dem Weg nach Hause.",   "Я как раз шёл домой."],
          ["I have gone home.",      "Present Perfect",    "Ich bin nach Hause gegangen.",             "Я ушёл домой (и теперь дома)."],
          ["I will go home.",        "Future Simple",      "Ich werde nach Hause gehen.",              "Я пойду домой."],
          ["I will be going home.",  "Future Continuous",  "Ich werde gerade nach Hause gehen.",       "Я буду (в тот момент) идти домой."],
          ["I am going to go home.", "going to",           "Ich habe vor, nach Hause zu gehen.",       "Я собираюсь пойти домой."]
        ]
      },
      {
        titel: "3) die Rechtschreibung · правописание",
        kopf: ["die Regel · правило", "das Verb", "+ -ing"],
        sprechen: false,
        zeilen: [
          ["normal · обычно просто + ing", "go · visit · read", "going · visiting · reading"],
          ["stummes e fällt weg · немая e на конце выпадает", "make · come · write", "making · coming · writing"],
          ["kurze betonte Silbe · короткий ударный слог: согласная удваивается", "sit · run · stop · swim", "sitting · running · stopping · swimming (aber: visit → visiting, ударение не на конце)"],
          ["ie → y", "lie · die", "lying · dying"]
        ]
      }
      ],
      beispiele: [
        { en: "I go home at five.", de: "Ich gehe um fünf nach Hause.", ru: "Я иду (хожу) домой в пять.", hinweis: "вообще, по привычке – просто go" },
        { en: "I am going home now.", de: "Ich gehe jetzt (gerade) nach Hause.", ru: "Я сейчас иду домой.", hinweis: "роль 1 · дословно: я есть идущий домой сейчас" },
        { en: "We are visiting our son this week.", de: "Wir besuchen diese Woche unseren Sohn.", ru: "На этой неделе мы в гостях у сына.", hinweis: "роль 1 · временно, на этой неделе" },
        { en: "I was reading when you called.", de: "Ich habe gerade gelesen, als du angerufen hast.", ru: "Я как раз читал, когда ты позвонил.", hinweis: "роль 1 в прошлом · was + -ing" },
        { en: "I am going to visit Venice.", de: "Ich habe vor, Venedig zu besuchen.", ru: "Я собираюсь посетить Венецию.", hinweis: "роль 2 · going to = собираюсь" },
        { en: "Visiting museums is interesting.", de: "Das Besuchen von Museen ist interessant.", ru: "Посещать музеи интересно.", hinweis: "роль 3 · visiting = das Besuchen" },
        { en: "I like going to the sea.", de: "Ich fahre gern ans Meer.", ru: "Я люблю ездить на море.", hinweis: "роль 3 · после like" },
        { en: "Close the door before going out.", de: "Schließ die Tür, bevor du hinausgehst.", ru: "Закрой дверь перед тем, как выйти.", hinweis: "роль 3 · после before" },
        { en: "Look at the sleeping child.", de: "Sieh das schlafende Kind an.", ru: "Посмотри на спящего ребёнка.", hinweis: "роль 4 · -ing = -end = -ящий" }
      ],
      merke: "go = gehen (вообще) · am going = ich gehe gerade (процесс) · going to = ich habe vor (план) · going = das Gehen (предмет) · a sleeping child = ein schlafendes Kind (признак)"
    },
    {
      id: "en-pronomen",
      kern: true,  // ★ 2026-11-19: zum Lernen (das Kern-Programm)
      thema: "pronomen",
      sprache: "en",
      datum: "2026-11-12",
      titel: "die Personalpronomen und die Possessivpronomen",
      titel_ru: "склонение местоимений: I – me – my – mine",
      formel: "I → me → my → mine  ·  ich → mich/mir → mein → meins",
      erklaerung: [
        "В английском у местоимения всего 4 формы. Немецкие mich (кого?) и mir (кому?) – в английском одно слово me. Так и с him, her, us, them.",
        "my / your / our … стоят перед существительным: our house – unser Haus. mine / yours / ours … стоят одни, без существительного: The house is ours – Das Haus gehört uns.",
        "you – это и du, и ihr, и Sie. Your – и dein, и euer, и Ihr.",
        "Произношение: our [aʊər] ≈ «ауэр», your [jɔːr] ≈ «йор», their [ðer] ≈ «зэа» (как there)."
      ],
      tabelle: {
        kopf: ["wer? · кто?", "wen? / wem? · кого? / кому?", "wessen? + Nomen · чей?", "allein · без сущ."],
        sprechen: true,
        zeilen: [
          ["I · ich · я",           "me · mich / mir · меня / мне",     "my · mein · мой",              "mine · meins"],
          ["you · du · ты",         "you · dich / dir · тебя / тебе",   "your · dein · твой",           "yours · deins"],
          ["he · er · он",          "him · ihn / ihm · его / ему",      "his · sein · его",             "his · seins"],
          ["she · sie · она",       "her · sie / ihr · её / ей",        "her · ihr · её",               "hers · ihrs"],
          ["it · es · оно",         "it · es / ihm · его / ему",        "its · sein · его",             "—"],
          ["we · wir · мы",         "us · uns / uns · нас / нам",       "our · unser · наш",            "ours · unseres"],
          ["you · ihr / Sie · вы",  "you · euch / Ihnen · вас / вам",   "your · euer / Ihr · ваш",      "yours · eures / Ihres"],
          ["they · sie · они",      "them · sie / ihnen · их / им",     "their · ihr · их",             "theirs · ihres"]
        ]
      },
      beispiele: [
        { en: "This is our house.", de: "Das ist unser Haus.", ru: "Это наш дом.", hinweis: "our + существительное" },
        { en: "The house is ours.", de: "Das Haus gehört uns.", ru: "Дом – наш.", hinweis: "ours – одно" },
        { en: "Is this your car?", de: "Ist das dein (Ihr) Auto?", ru: "Это твоя (ваша) машина?", hinweis: "" },
        { en: "Help me, please.", de: "Hilf mir, bitte.", ru: "Помоги мне, пожалуйста.", hinweis: "me = mir" },
        { en: "Can you see me?", de: "Siehst du mich?", ru: "Ты меня видишь?", hinweis: "me = mich" },
        { en: "I give them their books.", de: "Ich gebe ihnen ihre Bücher.", ru: "Я даю им их книги.", hinweis: "" }
      ],
      merke: "Перед существительным – my, your, our. В конце фразы, без существительного – mine, yours, ours."
    },
    {
      id: "en-be",
      kern: true,  // ★ 2026-11-19: zum Lernen (das Kern-Programm)
      thema: "verb",
      sprache: "en",
      datum: "2026-11-12",
      titel: "das Verb to be (sein) und das Futur mit will",
      titel_ru: "глагол be (быть): am / is / are – was / were – will be",
      formel: "be = sein  ·  jetzt: am / is / are  ·  früher: was / were  ·  will / can / must + be",
      erklaerung: [
        "be – это начальная форма глагола «быть» (по-немецки sein). Это не частица «-ся». Как и sein, он меняется: I am – ich bin, it is – es ist, we are – wir sind.",
        "Чистое be (без изменений) стоит только после will, can, must: It will be ready. It can be ready. Так же в немецком: es wird fertig sein, es kann fertig sein.",
        "Зачем be в «It will be ready»? ready (готов, fertig) – не глагол, а прилагательное. В английском предложении обязательно нужен глагол, поэтому: will + be + ready. По-русски «будет готово», по-английски дословно «будет быть готово».",
        "Вопрос: will ставим перед it. It will be ready. → When will it be ready? Так же в немецком: Es wird … → Wann wird es …?",
        "В разговорном немецком чаще говорят просто Wann ist es fertig? (das Präsens вместо будущего) или Wann wird es fertig? (здесь werden – самостоятельный глагол «становиться»). Английское When will it be ready? – обычная разговорная фраза, совсем не книжная.",
        "2026-12-11 · ГДЕ ОШИБКА В РАССУЖДЕНИИ «When is that ready?». Мысль идёт из немецкого: Wann ist es fertig? – там das Präsens (настоящее время) спокойно означает будущее. В английском так нельзя: если речь о будущем, нужен will (исключение – расписание: When does the train leave?). When is it ready? значит скорее «когда оно (обычно/по расписанию) готово?». Вторая причина – русское «будет»: одно слово, а внутри два смысла – «в будущем» + «быть». Английский раскладывает его на два слова: будет = will (в будущем) + be (быть). Поэтому be и кажется лишним – по-русски его не слышно.",
        "АЛГОРИТМ (3 шага): 1) Когда? Сейчас → is, было → was, будет → will be. 2) После ready, late, at home, happy (прилагательное или место) нужен глагол be – английский предложение без глагола не строит. 3) Вопрос: will вперёд, перед it: It will be ready → When will it be ready? (как в немецком: Es wird fertig sein → Wann wird es fertig sein?)."
      ],
      tabelle: {
        kopf: ["die Gegenwart · сейчас", "die Vergangenheit · было", "die Zukunft · будет"],
        sprechen: true,
        zeilen: [
          ["I am · ich bin · я (есть)",         "I was · ich war · я был",          "I will be · ich werde sein · я буду"],
          ["you are · du bist · ты",            "you were · du warst · ты был",     "you will be · du wirst sein · ты будешь"],
          ["he is · er ist · он",               "he was · er war · он был",         "he will be · er wird sein · он будет"],
          ["she is · sie ist · она",            "she was · sie war · она была",     "she will be · sie wird sein · она будет"],
          ["it is · es ist · оно",              "it was · es war · оно было",       "it will be · es wird sein · оно будет"],
          ["we are · wir sind · мы",            "we were · wir waren · мы были",    "we will be · wir werden sein · мы будем"],
          ["you are · ihr seid / Sie sind · вы","you were · ihr wart · вы были",    "you will be · ihr werdet sein · вы будете"],
          ["they are · sie sind · они",         "they were · sie waren · они были", "they will be · sie werden sein · они будут"]
        ]
      },
      beispiele: [
        { en: "When will it be ready?", de: "Wann ist es fertig? (Wann wird es fertig sein?)", ru: "Когда это будет готово?", hinweis: "will + be" },
        { en: "It will be ready tomorrow.", de: "Es ist morgen fertig.", ru: "Это будет готово завтра.", hinweis: "" },
        { en: "It is ready.", de: "Es ist fertig.", ru: "Это готово.", hinweis: "is – сейчас" },
        { en: "It was ready.", de: "Es war fertig.", ru: "Это было готово.", hinweis: "was – было" },
        { en: "I am at home.", de: "Ich bin zu Hause.", ru: "Я дома.", hinweis: "по-русски «есть» не говорим, по-английски am обязательно" },
        { en: "It can be cold.", de: "Es kann kalt sein.", ru: "Может быть холодно.", hinweis: "can + be" },
        { en: "When will you be at home?", de: "Wann bist du zu Hause?", ru: "Когда ты будешь дома?", hinweis: "будешь = will + be · DE: Präsens, EN: will" },
        { en: "Will it be expensive?", de: "Wird es teuer sein? (Ist es teuer?)", ru: "Это будет дорого?", hinweis: "Ja/Nein-Frage: Will вперёд" }
      ],
      merke: "Один be в предложении: либо он меняется сам (am / is / are / was / were), либо перед ним will / can / must – тогда просто be. Неправильно: It is be ready."
    },
    {
      id: "vergleich-wortstellung",
      thema: "satz",
      sprache: "en",
      datum: "2026-11-12",
      titel: "die Wortstellung im Vergleich: DE – EN – RU",
      titel_ru: "порядок слов: где английский как русский, а где как немецкий",
      formel: "Englisch ≈ Russisch  ·  Deutsch oft umgekehrt  ·  Ausnahme: die Uhrzeit (EN ≈ DE)",
      erklaerung: [
        "Хорошая новость: английский в порядке слов чаще всего как русский. «Наоборот» обычно говорит немецкий: jetzt nicht, einundzwanzig, глагол в конце после weil.",
        "Исключение – время на часах: five past five устроено как fünf nach fünf (сначала минуты, потом час, который уже прошёл). Русское «пять минут шестого» считает до следующего часа.",
        "Ловушка – половина: halb sechs = половина шестого = 5:30. А по-английски half past five («половина после пяти»). Если англичанин скажет half six – это 6:30!",
        "Совет: короткие фразы (not now, twenty-one, half past five) сначала заучить целиком как готовый блок, а разбирать уже потом."
      ],
      tabelle: {
        kopf: ["das Thema · тема", "🇷🇺 Russisch", "🇬🇧 Englisch", "🇩🇪 Deutsch", "Wer ist gleich? · кто похож"],
        sprechen: false,
        zeilen: [
          ["nicht + jetzt",        "не сейчас",           "not now",              "jetzt nicht",                "EN = RU"],
          ["die Zahl 21",          "двадцать один",       "twenty-one",           "einundzwanzig",              "EN = RU, DE наоборот"],
          ["die Zahl 85",          "восемьдесят пять",    "eighty-five",          "fünfundachtzig",             "EN = RU, DE наоборот"],
          ["5:05",                 "пять минут шестого",  "five past five",       "fünf nach fünf",             "EN = DE"],
          ["5:15",                 "четверть шестого",    "a quarter past five",  "Viertel nach fünf",          "EN = DE"],
          ["5:30 ⚠️",              "половина шестого",    "half past five",       "halb sechs",                 "DE = RU, EN иначе!"],
          ["5:45",                 "без четверти шесть",  "a quarter to six",     "Viertel vor sechs",          "все похожи"],
          ["5:05 (digital)",       "пять ноль пять",      "five oh five",         "fünf Uhr fünf",              "просто по цифрам"],
          ["die Verneinung",       "я не знаю",           "I don't know",         "ich weiß es nicht",          "EN = RU"],
          ["der Nebensatz (weil)", "потому что я устал",  "because I am tired",   "weil ich müde bin",          "EN = RU, DE глагол в конце"]
        ]
      },
      beispiele: [
        { en: "Not now, please.", de: "Jetzt nicht, bitte.", ru: "Не сейчас, пожалуйста.", hinweis: "EN = RU" },
        { en: "I am twenty-one.", de: "Ich bin einundzwanzig.", ru: "Мне двадцать один.", hinweis: "EN = RU" },
        { en: "It's five past five.", de: "Es ist fünf nach fünf.", ru: "Пять минут шестого.", hinweis: "EN = DE" },
        { en: "It's half past five.", de: "Es ist halb sechs.", ru: "Половина шестого.", hinweis: "⚠️ ловушка" },
        { en: "I stay at home because I am tired.", de: "Ich bleibe zu Hause, weil ich müde bin.", ru: "Я остаюсь дома, потому что устал.", hinweis: "DE – глагол в конце" }
      ],
      merke: "Английский – как русский. Немецкий переворачивает. Только часы: five past five = fünf nach fünf. Осторожно с half!"
    },
    {
      id: "de-laute",
      thema: "lesen",
      sprache: "de",
      datum: "2026-11-17",
      titel: "der Laut und der Buchstabe (der Vokal, der Konsonant, der Doppellaut, der Umlaut)",
      titel_ru: "звук и буква: гласные, согласные, дифтонги, умлауты",
      formel: "der Laut = звук (то, что слышно) · der Buchstabe = буква (то, что написано) · laut (Adjektiv) = громкий",
      erklaerung: [
        "ДВА СЛОВА – ОДИН КОРЕНЬ. laut с маленькой буквы – прилагательное (das Adjektiv): «громкий» (leise und laut – тихо и громко). der Laut с большой буквы и с артиклем – существительное (das Substantiv): «звук речи», любой звук – и гласный, и согласный. Корень общий: древневерхненемецкое hlūt – «звучащий». Отличить легко: у существительного есть артикль и большая буква.",
        "ЗВУК И БУКВА – НЕ ОДНО И ТО ЖЕ. der Buchstabe – буква, её видно. der Laut – звук, его слышно. В английском shine 5 букв (s-h-i-n-e), но только 3 звука: [ʃ] [aɪ] [n]. Поэтому и нужна die Lautschrift (транскрипция, буквально «звукопись») – она записывает звуки, а не буквы.",
        "ГЛАСНЫЕ. der Vokal (латинское слово) = der Selbstlaut (немецкое слово): звучит сам (selbst), без помощи других звуков. Немецкие гласные буквы: a, e, i, o, u (и умлауты ä, ö, ü).",
        "СОГЛАСНЫЕ. der Konsonant (лат. con-sonare – «звучать вместе») = der Mitlaut: звучит вместе (mit) с гласным. Попробуйте сказать «б» без гласного – получится «бэ» или «бы». Это все остальные буквы: b, c, d, f, g, h, k …",
        "ДИФТОНГИ. der Diphthong (греч. di- «два» + phthongos «звук») = der Doppellaut: два гласных звука сливаются в один слог. Немецкие: ei/ai «ай» (das Ei, der Mai), au «ау» (das Haus), eu/äu «ой» (heute, die Häuser). В английском те же: [aɪ] time, [aʊ] house, [ɔɪ] boy, плюс [eɪ] name и [oʊ] home. Doppellaut – это всегда двойной ГЛАСНЫЙ, а не согласный.",
        "УМЛАУТЫ. der Umlaut (um- «из-, пере-» + der Laut): гласный «изменён». a → ä, o → ö, u → ü. Часто появляется во множественном числе и в степенях сравнения: das Haus → die Häuser, alt → älter, der Fuß → die Füße.",
        "ДЛИННЫЙ И КОРОТКИЙ. Немецкие гласные бывают lang (долгие) и kurz (краткие). Правило: перед одним согласным – обычно долго (der Tag, die Rose), перед двумя согласными – кратко (die Stadt, kommen). Долготу показывают h (fahren), удвоение (das Boot, der See) и ie (die Liebe)."
      ],
      tabelle: {
        kopf: ["Deutsch", "das Fachwort", "Русский", "warum so · почему так", "Beispiele"],
        sprechen: false,
        zeilen: [
          ["der Laut",       "—",              "звук",        "то, что слышно",                         "[ʃ] [aɪ] [n]"],
          ["der Buchstabe",  "—",              "буква",       "то, что написано",                       "s, h, i, n, e"],
          ["der Selbstlaut", "der Vokal",      "гласный",     "звучит сам (selbst)",                    "a, e, i, o, u"],
          ["der Mitlaut",    "der Konsonant",  "согласный",   "звучит вместе (mit) с гласным",          "b, d, k, s, t"],
          ["der Doppellaut", "der Diphthong",  "дифтонг",     "два гласных в одном слоге",              "ei, au, eu, äu"],
          ["der Umlaut",     "—",              "умлаут",      "гласный изменён (um-)",                  "ä, ö, ü"],
          ["die Lautschrift","die Transkription","транскрипция","записывает звуки, а не буквы",          "[ˈʃaɪnɪŋ]"],
          ["die Silbe",      "—",              "слог",        "гласный + согласные вокруг",             "Haus (1), Häu-ser (2)"]
        ]
      },
      beispiele: [
        { de: "Das Radio ist zu laut.", en: "The radio is too loud.", ru: "Радио слишком громкое.", hinweis: "laut – Adjektiv: громкий" },
        { de: "Der Laut [ʃ] klingt wie „sch“.", en: "The sound [ʃ] sounds like “sh”.", ru: "Звук [ʃ] звучит как «ш».", hinweis: "der Laut – Substantiv: звук" },
        { de: "Das Wort „Haus“ hat einen Doppellaut: au.", en: "The word “house” has a diphthong: [aʊ].", ru: "В слове «Haus» дифтонг: au.", hinweis: "der Doppellaut" },
        { de: "Im Wort „shine“ sind fünf Buchstaben, aber nur drei Laute.", en: "The word “shine” has five letters but only three sounds.", ru: "В слове «shine» пять букв, но только три звука.", hinweis: "der Buchstabe ≠ der Laut" }
      ],
      merke: "laut = громкий · der Laut = звук · der Selbstlaut (Vokal) – гласный, звучит сам · der Mitlaut (Konsonant) – согласный, звучит вместе · der Doppellaut (Diphthong) – два гласных в одном слоге"
    },
    {
      id: "satzzeichen",
      thema: "satz",
      sprache: "de",
      datum: "2026-11-17",
      titel: "die Satzarten und die Satzzeichen (der Punkt, das Fragezeichen, das Ausrufezeichen, das Komma)",
      titel_ru: "типы предложений и знаки препинания – немецкий и английский",
      formel: "der Aussagesatz → .  ·  der Fragesatz → ?  ·  der Aufforderungssatz / der Ausrufesatz → !",
      erklaerung: [
        "НАЗВАНИЯ ЗНАКОВ. das Satzzeichen – знак препинания (буквально «знак предложения»). der Punkt (.) – точка, das Fragezeichen (?) – вопросительный знак (die Frage – вопрос), das Ausrufezeichen (!) – восклицательный знак (ausrufen – восклицать), das Komma (,) – запятая, der Doppelpunkt (:) – двоеточие, das Semikolon (;) – точка с запятой, die Anführungszeichen („ “) – кавычки.",
        "ЗНАК ЗАВИСИТ ОТ ТИПА ПРЕДЛОЖЕНИЯ (die Satzart). der Aussagesatz – повествовательное: сообщает факт, в конце точка (It hurts. – Es tut weh.). der Fragesatz – вопросительное: в конце всегда «?» (Where is the hospital? – Wo ist das Krankenhaus?). der Aufforderungssatz – побудительное: просьба или приказ, обычно «!» (Call an ambulance! – Rufen Sie einen Krankenwagen!). der Ausrufesatz – восклицательное: эмоция, «!» (How nice! – Wie schön!).",
        "DER IMPERATIV И DIE ELLIPSE. der Imperativ (повелительное наклонение) – это форма ГЛАГОЛА: Call! Come! Komm! Rufen Sie! «Quickly, please!» – тоже просьба (der Aufforderungssatz), но глагола в нём нет. Полностью было бы «Come quickly, please!». Предложение с пропущенной частью называется die Ellipse (эллипсис). quickly – das Adverb (наречие): das Adjektiv quick + окончание -ly. По-немецки окончания нет: schnell – и прилагательное, и наречие.",
        "ВОСКЛИЦАТЕЛЬНЫЙ ЗНАК: НЕМЕЦКИЙ И АНГЛИЙСКИЙ. В немецком после просьбы и приказа «!» ставят обычно; при спокойной вежливой просьбе можно и точку (Bitte schließen Sie die Tür.). В английском «!» ставят реже – только когда срочно или с эмоцией. Спокойно: Please call an ambulance. Срочно: Call an ambulance! Поэтому в английском «.» вместо «!» – не ошибка. А «?» в вопросе обязателен в обоих языках.",
        "ЗАПЯТАЯ: НЕМЕЦКИЙ СТРОЖЕ. В немецком перед придаточным предложением (der Nebensatz) запятая обязательна: Ich glaube, dass er kommt. / Ich bleibe zu Hause, weil ich müde bin. В английском перед that запятую не ставят: I think that he is coming. Перед because – обычно тоже нет: I stay at home because I am tired. Обращение и вежливые слова отделяются запятой в обоих языках: Quickly, please! – Schnell, bitte! / Thank you, Anna. – Danke, Anna.",
        "PLEASE В НАЧАЛЕ ИЛИ В КОНЦЕ (2026-11-19). Оба варианта правильные: Please sit down. = Sit down, please. – Setz dich bitte. / Setzen Sie sich bitte. Запятая зависит от места please: В НАЧАЛЕ – без запятой (Please sit down.), В КОНЦЕ – запятая ПЕРЕД please (Sit down, please.), В СЕРЕДИНЕ вопроса – без запятых (Could you please help me?). Please в начале звучит чуть вежливее и мягче, в конце – как добавка к просьбе. По-немецки bitte обычно без запятой: Setz dich bitte. / Bitte setz dich. (запятая только при особом ударении: Setz dich, bitte!).",
        "КАК ПРОВЕРЯЕТ SPRACHBOX. В режиме «✍️ Schreiben» проверяются знаки препинания (галочка «Satzzeichen prüfen») и большие/маленькие буквы – die Groß- und Kleinschreibung (галочка «Groß-/Kleinschreibung prüfen»): предложение начинается с большой буквы, I – всегда большое, лишняя большая буква тоже ошибка. «!» и «.» в конце считаются одинаковыми (в английском оба верны), «?» должен стоять. Пропущенный знак обводится красным, неверная буква подчёркивается красной волной."
      ],
      tabelle: {
        kopf: ["die Satzart", "Русский", "das Zeichen", "English", "Deutsch"],
        sprechen: 3,
        zeilen: [
          ["der Aussagesatz",       "повествовательное", ".",      "It hurts.",                "Es tut weh."],
          ["der Fragesatz",         "вопросительное",    "?",      "Where is the hospital?",   "Wo ist das Krankenhaus?"],
          ["der Aufforderungssatz", "побудительное",     "! (.)",  "Call an ambulance!",       "Rufen Sie einen Krankenwagen!"],
          ["die Ellipse (Bitte)",   "неполное (просьба)", "!",     "Quickly, please!",         "Schnell, bitte!"],
          ["der Ausrufesatz",       "восклицательное",   "!",      "How nice!",                "Wie schön!"],
          ["der Nebensatz (dass)",  "придаточное",       ", nur DE", "I think that he is coming.", "Ich glaube, dass er kommt."]
        ]
      },
      beispiele: [
        { en: "It hurts.", de: "Es tut weh.", ru: "Больно.", hinweis: "der Aussagesatz → ." },
        { en: "Where is the hospital?", de: "Wo ist das Krankenhaus?", ru: "Где больница?", hinweis: "der Fragesatz → ? (обязательно)" },
        { en: "Call an ambulance!", de: "Rufen Sie einen Krankenwagen!", ru: "Вызовите скорую!", hinweis: "der Imperativ → !" },
        { en: "Quickly, please!", de: "Schnell, bitte!", ru: "Быстрее, пожалуйста!", hinweis: "die Ellipse, quickly = das Adverb" },
        { en: "Please sit down.", de: "Setz dich bitte.", ru: "Садись, пожалуйста.", hinweis: "please в начале → без запятой" },
        { en: "Sit down, please.", de: "Setz dich bitte.", ru: "Садись, пожалуйста.", hinweis: "please в конце → запятая перед please" },
        { en: "I stay at home because I am tired.", de: "Ich bleibe zu Hause, weil ich müde bin.", ru: "Я остаюсь дома, потому что устал.", hinweis: "Komma nur im Deutschen" }
      ],
      merke: "? – всегда в вопросе · ! – в английском по желанию (срочно, эмоция), в немецком обычно после просьбы · запятая перед dass / weil – только в немецком"
    },
    {
      id: "satzart-verneinung",
      kern: true,  // ★ 2026-11-19: zum Lernen (das Kern-Programm)
      thema: "satz",
      sprache: "de",
      datum: "2026-11-18",
      titel: "die Satzart, die Verneinung und die Zeitform – die Tabelle nach Petrow (die Frage · die Behauptung · die Verneinung)",
      titel_ru: "тип предложения, отрицание и время: таблица Петрова (вопрос · утверждение · отрицание)",
      formel: "die Satzart = WAS für ein Satz (Aussage / Frage)  ·  die Verneinung = JA oder NEIN (bejaht / verneint)  ·  die Zeitform = WANN  →  drei getrennte Schalter",
      erklaerung: [
        "ТАБЛИЦА ПЕТРОВА (16 уроков). Столбцы (die Spalten): вопрос – утверждение – отрицание. Строки (die Zeilen): будущее – настоящее – прошедшее. Получается 3 × 3 = 9 клеток: Will I love? – I will love. – I will not love. Для начинающего это очень удобная схема, и она правильная. Но в ней смешаны ДВА разных грамматических признака, и поэтому в Satzlabor «Satzart» выглядит иначе.",
        "ПРИЗНАК 1 – die Satzart (тип предложения): ЧТО это за предложение по цели. der Aussagesatz – повествовательное (сообщаю), der Fragesatz – вопросительное (спрашиваю: die Ja/Nein-Frage или die W-Frage), der Aufforderungssatz – побудительное (прошу, приказываю), der Ausrufesatz – восклицательное. Именно это и стоит в Satzlabor в строке «Satzart».",
        "ПРИЗНАК 2 – die Verneinung (отрицание) и её противоположность die Bejahung (утверждение). Грамматический термин для этой пары – die Polarität: bejaht (утвердительное) или verneint (отрицательное). Это НЕ тип предложения, а отдельный переключатель «да / нет». Петровская «Behauptung» = bejahter Aussagesatz, «Verneinung» = verneinter Aussagesatz.",
        "ДОКАЗАТЕЛЬСТВО, что это два разных признака: вопрос тоже может быть с отрицанием. Gehst du nicht nach Hause? – Ты не идёшь домой? Don't you go home? Значит, полная схема не 3, а 2 × 2: Aussage bejaht · Aussage verneint · Frage bejaht · Frage verneint. Петров для простоты взял три самых частых клетки.",
        "ПРИЗНАК 3 – время. У Петрова строки – это die Zeitstufe (реальное время: die Vergangenheit, die Gegenwart, die Zukunft – их три). В Satzlabor строки – это die Zeitform (das Tempus, грамматическая форма). В немецком их шесть: das Präsens, das Präteritum, das Perfekt, das Plusquamperfekt, das Futur I, das Futur II. На одну Zeitstufe приходится несколько Zeitformen: прошедшее = Präteritum, Perfekt или Plusquamperfekt. Поэтому в Satzlabor 6 строк, а у Петрова 3.",
        "ИТОГО: путаницы нет, если держать в голове три отдельных переключателя: (1) die Satzart – Aussage или Frage; (2) die Verneinung – bejaht или verneint (nicht / kein); (3) die Zeitform – когда. Таблица Петрова – это (1)+(2) по горизонтали и (3) по вертикали.",
        "КАК ОТРИЦАЮТ. Английский: всегда через вспомогательный глагол (das Hilfsverb) + not: will not (won't), do not (don't), did not (didn't). Вопрос: тот же вспомогательный глагол вперёд: Will you …? Do you …? Did you …? Немецкий: вспомогательного do нет – вперёд встаёт само finite Verb (Gehst du …?), а для отрицания служат nicht (отрицает глагол или всё предложение) и kein (отрицает существительное с неопределённым артиклем или без артикля: Ich habe kein Auto). nicht стоит обычно ближе к концу, перед Ortsangabe и перед infinite Teile: Du gehst nicht nach Hause. Du bist nicht nach Hause gegangen."
      ],
      tabellen: [
        {
          titel: "1 · die Tabelle nach Petrow – English (go home)",
          kopf: ["die Zeitstufe", "die Frage · вопрос", "die Behauptung · утверждение", "die Verneinung · отрицание"],
          sprache: "en",
          sprechen: [1, 2, 3],
          zeilen: [
            ["die Zukunft · будущее (Future Simple)", "Will you go home?", "You will go home.", "You will not (won't) go home."],
            ["die Gegenwart · настоящее (Present Simple)", "Do you go home?", "You go home.", "You do not (don't) go home."],
            ["die Vergangenheit · прошедшее (Past Simple)", "Did you go home?", "You went home.", "You did not (didn't) go home."]
          ]
        },
        {
          titel: "2 · dieselbe Tabelle auf Deutsch (nach Hause gehen)",
          kopf: ["die Zeitstufe (die Zeitform)", "die Frage · вопрос", "die Behauptung · утверждение", "die Verneinung · отрицание"],
          sprache: "de",
          sprechen: [1, 2, 3],
          zeilen: [
            ["die Zukunft (das Futur I)", "Wirst du nach Hause gehen?", "Du wirst nach Hause gehen.", "Du wirst nicht nach Hause gehen."],
            ["die Gegenwart (das Präsens)", "Gehst du nach Hause?", "Du gehst nach Hause.", "Du gehst nicht nach Hause."],
            ["die Vergangenheit (das Perfekt)", "Bist du nach Hause gegangen?", "Du bist nach Hause gegangen.", "Du bist nicht nach Hause gegangen."]
          ]
        },
        {
          titel: "3 · die Fachbegriffe · термины (выучить!)",
          kopf: ["der Begriff", "Русский", "Beispiel"],
          sprache: "de",
          sprechen: 0,
          zeilen: [
            ["die Satzart", "тип предложения (по цели)", "Aussagesatz / Fragesatz"],
            ["der Aussagesatz", "повествовательное предложение", "Du gehst nach Hause."],
            ["der Fragesatz", "вопросительное предложение", "Gehst du nach Hause?"],
            ["die Entscheidungsfrage (die Ja/Nein-Frage)", "вопрос «да/нет»: глагол на 1-м месте", "Gehst du nach Hause?"],
            ["die W-Frage (die Ergänzungsfrage)", "вопрос с вопросительным словом на W- (wer, was, wo, wohin, wann, wie, warum); W – не «Wort», а буква W", "Wohin gehst du?"],
            ["die Behauptung / die Bejahung", "утверждение (bejaht)", "Du gehst."],
            ["die Verneinung", "отрицание (verneint)", "Du gehst nicht."],
            ["die Polarität", "полярность: да или нет", "bejaht ↔ verneint"],
            ["die Zeitstufe", "реальное время (прошлое, настоящее, будущее)", "die Vergangenheit"],
            ["die Zeitform (das Tempus)", "грамматическое время (6 форм в немецком)", "das Perfekt"],
            ["die Spalte / die Zeile", "столбец / строка таблицы", "—"]
          ]
        }
      ],
      beispiele: [
        { de: "Gehst du nicht nach Hause?", en: "Don't you go home?", ru: "Ты не идёшь домой?", hinweis: "der Fragesatz + die Verneinung – вопрос тоже бывает отрицательным" },
        { de: "Ich habe kein Auto.", en: "I don't have a car.", ru: "У меня нет машины.", hinweis: "kein – отрицание существительного" },
        { de: "Ich gehe heute nicht nach Hause.", en: "I'm not going home today.", ru: "Я сегодня не иду домой.", hinweis: "nicht – перед Ortsangabe" }
      ],
      merke: "Три переключателя: die Satzart (Aussage / Frage) – die Verneinung (bejaht / verneint) – die Zeitform (wann). Таблица Петрова = Satzart + Verneinung по горизонтали, Zeitstufe по вертикали."
    },
    {
      id: "gross-klein",
      thema: "satz",
      sprache: "de",
      datum: "2026-11-17",
      titel: "die Groß- und Kleinschreibung (Deutsch und Englisch)",
      titel_ru: "большие и маленькие буквы: немецкий и английский",
      formel: "EN: groß nur Satzanfang · Namen · I  ·  DE: groß Satzanfang · alle Substantive · Sie (höflich)",
      erklaerung: [
        "ТЕРМИНЫ. der Großbuchstabe – большая (заглавная) буква, der Kleinbuchstabe – маленькая (строчная) буква, die Groß- und Kleinschreibung – правила, где писать большую, а где маленькую. der Eigenname – имя собственное (имя, город, страна).",
        "АНГЛИЙСКИЙ: БОЛЬШАЯ БУКВА ТОЛЬКО В ТРЁХ СЛУЧАЯХ. 1) начало предложения: May I ask something? 2) имена и названия (der Eigenname): Anna, London, Germany, а также дни недели, месяцы, языки и народы – Monday, November, English, German (в немецком они с маленькой: montags, englisch, но der Montag – как существительное с большой). 3) местоимение I (я) – всегда, в любом месте предложения: Yes, I can. Всё остальное – с маленькой буквы, и существительные тоже: the table, the hospital, help.",
        "ПОЧЕМУ «I» БОЛЬШОЕ. В древнеанглийском «я» было ic (родня немецкого ich), в среднеанглийском – ich / ik, потом сократилось до одной буквы i. Одиночная маленькая буква в рукописях терялась и сливалась с соседними словами, поэтому писцы стали писать её высокой – I. Так закрепилось. Только I: me (меня/мне), my (мой), mine – с маленькой буквы.",
        "НЕМЕЦКИЙ: БОЛЬШАЯ БУКВА – У ВСЕХ СУЩЕСТВИТЕЛЬНЫХ. 1) начало предложения; 2) все существительные (die Substantive): der Tisch, die Hilfe, das Krankenhaus; 3) слова, ставшие существительными (die Substantivierung): das Lesen, das Gute, beim Essen; 4) вежливое обращение Sie / Ihnen / Ihr: Können Sie mir helfen? – а sie (она, они) с маленькой: Sie kommt – в начале предложения не различить, тогда по смыслу. ich – с маленькой буквы (в отличие от английского I).",
        "ЛОВУШКИ ДЛЯ НАС. По-немецки привыкаешь писать существительные с большой буквы – а в английском нельзя: the Hospital – ошибка, правильно the hospital. И наоборот: английское english / monday с маленькой – ошибка, правильно English, Monday. Немецкое englisch (прилагательное) – с маленькой.",
        "КАК ПРОВЕРЯЕТ SPRACHBOX. Галочка «Groß-/Kleinschreibung prüfen» в режиме «✍️ Schreiben»: маленькое начало предложения, маленькое i и лишняя большая буква считаются ошибкой (слово подчёркнуто красной волной)."
      ],
      tabelle: {
        kopf: ["die Regel · правило", "English", "Deutsch", "Русский"],
        sprechen: 1,
        zeilen: [
          ["der Satzanfang · начало предложения",   "May I ask something?",      "Darf ich etwas fragen?",     "Можно спросить?"],
          ["das Pronomen „ich“ · я",               "Yes, I can.",               "Ja, ich kann.",              "EN большое I, DE маленькое ich"],
          ["das Substantiv · существительное",      "Where is the hospital?",    "Wo ist das Krankenhaus?",    "EN маленькая, DE большая"],
          ["die Sprache · язык",                    "I speak German.",           "Ich spreche Deutsch.",       "оба большие (DE: das Deutsch)"],
          ["das Adjektiv der Sprache",              "an English book",           "ein englisches Buch",        "EN большая, DE маленькая"],
          ["der Wochentag · день недели",           "on Monday",                 "am Montag",                  "оба большие"],
          ["die höfliche Anrede · вежливое Вы",     "Can you help me?",          "Können Sie mir helfen?",     "EN you маленькое, DE Sie большое"]
        ]
      },
      beispiele: [
        { en: "May I ask something?", de: "Darf ich etwas fragen?", ru: "Можно кое-что спросить?", hinweis: "I – immer groß, ich – klein" },
        { en: "Where is the hospital?", de: "Wo ist das Krankenhaus?", ru: "Где больница?", hinweis: "hospital klein, das Krankenhaus groß" },
        { en: "I speak a little English.", de: "Ich spreche ein bisschen Englisch.", ru: "Я немного говорю по-английски.", hinweis: "English – immer groß" },
        { en: "Can you help me, please?", de: "Können Sie mir bitte helfen?", ru: "Вы можете мне помочь?", hinweis: "Sie (höflich) – groß" }
      ],
      merke: "EN: большая буква только в начале, в именах (и English, Monday) и в I · DE: большая буква у всех существительных и у вежливого Sie, ich – маленькое"
    },
    {
      id: "moechte-would-like",
      kern: true,  // ★ 2026-11-19: zum Lernen (das Kern-Programm)
      thema: "verb",
      sprache: "en",
      datum: "2026-11-17",
      titel: "ich möchte / ich will – I'd like / I want (die Modalverben)",
      titel_ru: "хочу и хотел бы: would like и want",
      formel: "ich möchte = I'd like (= I would like) + to + Infinitiv  ·  ich will = I want + to + Infinitiv",
      erklaerung: [
        "ЧТО ТАКОЕ «MÖCHTE». möchte – это не отдельный глагол, а форма der Konjunktiv II (сослагательное наклонение, «бы») от глагола mögen (любить, нравиться). Буквально: «мне бы нравилось» → «я хотел бы». Это вежливая форма. Ваша догадка верная: это действительно вопрос формы глагола, только не времени (die Zeitform), а наклонения (der Modus).",
        "АНГЛИЙСКИЙ ДЕЛАЕТ ТО ЖЕ САМОЕ. Конъюнктив II в английском строится через would + глагол. Значит, möchte = would + like: I would like (буквально «я бы любил»). Коротко: I'd like. Поэтому: Ich möchte nach Hause. = I'd like to go home.",
        "ПОЧЕМУ «I WOULD TO GO HOME» – ОШИБКА. would – вспомогательный глагол (das Hilfsverb), он сам по себе ничего не значит, только «бы». После него обязательно нужен смысловой глагол (das Vollverb) – и без to: I would like, I would go. «I would to go» – смыслового глагола нет (пропущено like), а to после would не ставится. Правильно: I would like to go home. или I'd like to go home.",
        "WANT = WOLLEN. want – обычный смысловой глагол «хотеть», прямо и без вежливости: I want to go home. = Ich will nach Hause. После want – to + Infinitiv (I want to pay). В разговоре «I want to go home» тоже часто переводят как «Ich möchte nach Hause» – поэтому программа принимает оба варианта.",
        "ЛОВУШКА: ENGLISCH WILL ≠ DEUTSCH WILL. Немецкое ich will = I want (хочу). Английское I will = ich werde (будущее время, das Futur): I will go home. = Ich werde nach Hause gehen. Слова-родственники (оба от древнего «хотеть»), но значение в языках разошлось – это ложный друг (der falsche Freund).",
        "ВЕЖЛИВОСТЬ. В магазине, кафе, у врача лучше I'd like …: I'd like a coffee, please. – Ich möchte einen Kaffee, bitte. «I want a coffee» звучит грубовато, как «Ich will einen Kaffee».",
        "ВОПРОС: WOULD YOU LIKE …? = MÖCHTEST DU …? (2026-11-19). Möchtest du etwas trinken? – Would you like something to drink? «Would you something to drink?» – ошибка: would – только «бы», смыслового глагола нет (как по-немецки «Würdest du etwas trinken?» без глагола – «бы ты что-то попить»). like здесь – не «любить» (любить = love = lieben), а mögen / «нравиться»: Would you like …? = буквально «Понравилось бы тебе …?» → «Хочешь …? / Не хочешь ли …?». Это НЕ чересчур любезно: немецкое möchtest – ровно то же самое (mögen + Konjunktiv II = würdest mögen). Просто в немецком «бы» спрятано внутри слова möchte, а в английском стоит отдельно: would + like.",
        "ПОПРОЩЕ, СРЕДИ СВОИХ: Do you want something to drink? – Willst du was trinken? – Хочешь что-нибудь попить? Это тоже правильно и нормально (дома, с друзьями). Would you like …? – стандарт для гостя, в кафе, с незнакомыми. Ответ: Yes, please. / No, thank you. Или: I'd like a tea, please."
      ],
      tabelle: {
        kopf: ["Deutsch", "English", "die Form", "Русский"],
        sprechen: 1,
        zeilen: [
          ["Ich möchte nach Hause.",      "I'd like to go home.",        "would like (Konjunktiv II) – höflich", "Я хотел бы домой."],
          ["Ich will nach Hause.",        "I want to go home.",          "want – direkt",                      "Я хочу домой."],
          ["Ich werde nach Hause gehen.", "I will go home.",             "will – das Futur",                   "Я пойду домой."],
          ["Ich würde nach Hause gehen.", "I would go home.",            "would + Verb – der Konjunktiv II",   "Я бы пошёл домой."],
          ["Was möchten Sie?",            "What would you like?",        "die Frage, höflich",                 "Что вы желаете?"],
          ["Ich möchte bezahlen.",        "I'd like to pay.",            "would like + to + Infinitiv",        "Я хотел бы заплатить."]
        ]
      },
      beispiele: [
        { de: "Ich möchte nach Hause.", en: "I'd like to go home.", ru: "Я хотел бы домой.", hinweis: "möchte = would like" },
        { de: "Ich will nach Hause.", en: "I want to go home.", ru: "Я хочу домой.", hinweis: "will (DE) = want (EN)" },
        { de: "Ich werde morgen kommen.", en: "I will come tomorrow.", ru: "Я приду завтра.", hinweis: "will (EN) = werden (DE)!" },
        { de: "Ich möchte einen Kaffee, bitte.", en: "I'd like a coffee, please.", ru: "Мне кофе, пожалуйста.", hinweis: "höflich" },
        { de: "Möchtest du etwas trinken?", en: "Would you like something to drink?", ru: "Хочешь что-нибудь попить?", hinweis: "möchtest = would … like (like = mögen, не «любить»)" },
        { de: "Willst du was trinken?", en: "Do you want something to drink?", ru: "Хочешь попить?", hinweis: "проще, среди своих" }
      ],
      merke: "möchte = would like (I'd like) · will (DE) = want · will (EN) = werden · после would – глагол без to: I would like / I would go, НЕ I would to go · Would you like …? = Möchtest du …?"
    },
    {
      id: "en-phrasal-verb",
      thema: "verb",
      sprache: "en",
      datum: "2026-11-18",
      titel: "das Phrasal Verb – try on = anprobieren (wie das trennbare Verb)",
      titel_ru: "фразовый глагол: try on – примерить; почему on, а не an",
      formel: "Verb + Partikel: try on · put on · take off  ·  Pronomen in die Mitte: try it on (NICHT try on it)",
      erklaerung: [
        "ЧТО ЭТО. В английском есть фразовые глаголы (das Phrasal Verb): глагол + маленькое слово-частица (die Partikel) – on, off, up, out, in. Вместе они дают новое значение: try – пробовать, а try on – примерять (одежду, обувь). Это прямой родственник немецкого отделяемого глагола (das trennbare Verb): anprobieren → Ich probiere es an.",
        "ПОЧЕМУ ON, А НЕ AN. Ваше чувство верное, только оно немецкое: немецкое an + probieren = anprobieren. В английском эту роль играет частица on. Немецкой приставке an- в английском очень часто соответствует on: anziehen = put on (надеть), anmachen/einschalten = turn on (включить), anprobieren = try on. Английского слова «an» в этом значении нет: an – это неопределённый артикль (der unbestimmte Artikel) перед гласным звуком: an apple, an hour.",
        "ПОЧЕМУ СЛЫШИТСЯ «АН». Слово on читается /ɒn/ (британский вариант, короткое «он») или /ɑːn/ (американский вариант, ближе к «ан»). Голос в программе часто американский – поэтому on звучит почти как «ан». Пишется всё равно on.",
        "ПОРЯДОК СЛОВ. Если дополнение – местоимение (das Pronomen: it, this, them), оно стоит МЕЖДУ глаголом и частицей: try it on, try this on, try them on. Неправильно: try on it. Если дополнение – существительное, можно и так, и так: try on the jacket = try the jacket on. Сравните с немецким: Ich probiere die Jacke an – частица тоже уходит в конец.",
        "ОДНО СЛОВО ИЗ ДВУХ. try on – это одно слово по смыслу (одна лексема, das Lexem), хотя пишется раздельно. Три языка – три ступени: по-русски приставка всегда приклеена (при-мерить); по-немецки приклеена только в инфинитиве (anprobieren), а в предложении отрывается (Ich probiere es an); по-английски частица стоит отдельно всегда (try it on). Когда-то в древнеанглийском приставки были, как в немецком, но почти все исчезли, и их место заняли отдельные частицы. Следы старых приставок: understand, overcome, upset. А существительные от фразовых глаголов пишутся слитно: take off → the takeoff (взлёт), check out → the checkout (касса).",
        "ПРОТИВОПОЛОЖНОСТЬ. on – «на себя», off – «с себя»: put on – надеть, take off – снять. Ich ziehe die Jacke an / aus = I put the jacket on / take the jacket off."
      ],
      tabellen: [
      {
        titel: "Drei Sprachen – drei Stufen / три языка – три ступени",
        kopf: ["die Sprache", "Vorsilbe / Partikel", "die Grundform", "im Satz"],
        zeilen: [
          ["Russisch", "immer angeklebt (die Vorsilbe)", "примерить", "я примеряю"],
          ["Deutsch", "angeklebt nur im Infinitiv, im Satz getrennt (das trennbare Verb)", "anprobieren", "Ich probiere es an."],
          ["Englisch", "immer getrennt (das Phrasal Verb)", "try on", "I try it on."]
        ]
      },
      {
        titel: "Reste alter Vorsilben und Substantive / следы приставок и существительные",
        kopf: ["das Thema", "English", "Deutsch", "die Erklärung"],
        sprechen: 1,
        zeilen: [
          ["alte Vorsilbe (Rest)", "understand", "verstehen", "Vorsilbe noch angeklebt"],
          ["alte Vorsilbe (Rest)", "overcome", "überwinden", "Vorsilbe noch angeklebt"],
          ["alte Vorsilbe (Rest)", "upset", "verärgern", "Vorsilbe noch angeklebt"],
          ["das Substantiv aus dem Phrasal Verb", "the takeoff", "der Start (← abheben = take off)", "zusammengeschrieben"],
          ["das Substantiv aus dem Phrasal Verb", "the checkout", "die Kasse (← auschecken = check out)", "zusammengeschrieben"]
        ]
      },
      {
        titel: "Beispiele / примеры",
        kopf: ["Deutsch", "English", "Русский"],
        sprechen: 1,
        zeilen: [
          ["Kann ich das anprobieren?", "Can I try this on?",        "Можно это примерить?"],
          ["Ich probiere die Jacke an.", "I try the jacket on.",     "Я примеряю куртку."],
          ["Zieh die Jacke an!",         "Put the jacket on!",       "Надень куртку!"],
          ["Zieh die Schuhe aus!",       "Take your shoes off!",     "Сними обувь!"],
          ["Mach das Licht an.",         "Turn the light on.",       "Включи свет."],
          ["Mach das Licht aus.",        "Turn the light off.",      "Выключи свет."]
        ]
      }
      ],
      beispiele: [
        { de: "Kann ich das anprobieren?", en: "Can I try this on?", ru: "Можно это примерить?", hinweis: "an- (DE) = on (EN)" },
        { de: "Ich probiere es an.", en: "I try it on.", ru: "Я примеряю это.", hinweis: "it – в середину, НЕ try on it" },
        { de: "Wo ist die Umkleidekabine?", en: "Where is the fitting room?", ru: "Где примерочная?", hinweis: "die Umkleidekabine = fitting room" }
      ],
      merke: "anprobieren = try on · anziehen = put on · ausziehen = take off · местоимение в середину: try it on · an – это артикль (an apple), а не частица"
    },
    {
      id: "en-will-would",
      kern: true,  // ★ 2026-11-19: zum Lernen (das Kern-Programm)
      thema: "verb",
      sprache: "en",
      datum: "2026-11-18",
      titel: "I'm · I'll · I'd – die Kurzformen; will (das Futur) und would (der Konjunktiv II)",
      titel_ru: "I'm – я есть, I'll – я буду, I'd – я бы: will и would",
      formel: "I'm = I am = ich bin  ·  I'll = I will = ich werde (das Futur I)  ·  I'd = I would = ich würde (der Konjunktiv II, «бы»)",
      erklaerung: [
        "КРАТКИЕ ФОРМЫ (die Kurzform, die Kontraktion). В разговорном английском вспомогательный глагол сливается с местоимением, а пропущенные буквы заменяет апостроф (der Apostroph): I am → I'm, I will → I'll, I would → I'd. Значение от этого не меняется – это только сокращение, как в немецком «Wie geht's?» = «Wie geht es?».",
        "'S = IS (2026-11-19). is сокращается до 's: that's, it's, what's, there's, here's, where's, he's, she's. НО НЕ ПОСЛЕ THIS: всегда полностью this is (This is my wife.). Форму «this's» не пишут – два звука [s] подряд неудобно произносить и некрасиво читать. Так же и these/those: these are, those are (без сокращения).",
        "У 'S ТРИ ЗНАЧЕНИЯ – смотрим на соседние слова: 1) 's = is: It's good. – Es ist gut. 2) 's = has (перед V3, das Partizip II): He's seen it. = He has seen it. – Er hat es gesehen. 3) 's = принадлежность (der Genitiv, «чей?»): Peter's car – Peters Auto – машина Петера. ЛОВУШКА: it's = it is, а its (без апострофа) = «его/её» (sein): The dog wags its tail.",
        "I'M = I AM = ICH BIN. am – форма глагола be (sein) в настоящем времени (das Präsens) для I. По-русски «есть» обычно пропускаем: I'm retired. – Ich bin Rentner. – Я на пенсии. Подробно: правило «das Verb to be».",
        "I'LL = I WILL = ICH WERDE. will – вспомогательный глагол (das Hilfsverb) будущего времени (das Futur I), по-немецки werden, по-русски «буду / -у»: I'll take it. – Ich nehme es. / Ich werde es nehmen. – Я возьму это. После will – глагол в начальной форме (der Infinitiv) без to. ЛОВУШКА (der falsche Freund): немецкое ich will = I want (хочу), а английское I will = ich werde (буду).",
        "ПОЧЕМУ «I'LL TAKE IT» – ЭТО «Я ВОЗЬМУ», А НЕ «Я БЕРУ». Грамматически это действительно будущее время: will + Infinitiv. Но will у англичан – это не только «буду», а ещё и решение, принятое в момент речи (die spontane Entscheidung): в магазине посмотрел, подумал – «Беру!». Решение сейчас, а действие (заплатить, забрать) – чуть позже. Поэтому английский ставит будущее. По-русски точный перевод тоже будущее: «Я возьму это» (совершенный вид, der vollendete Aspekt, будущее время). А «беру» – это разговорная замена, как и немецкое «Ich nehme es».",
        "ПОЧЕМУ НЕМЕЦКИЙ ГОВОРИТ «ICH NEHME ES» (DAS PRÄSENS). В немецком настоящее время (das Präsens) очень часто заменяет будущее (das Futur I), если из ситуации ясно, что действие ещё впереди: Ich komme morgen. – I'll come tomorrow. Ich rufe dich an. – I'll call you. Немецкое «Ich werde es nehmen» грамматически верно, но в магазине звучит тяжеловато. В английском так нельзя: «I take it» (das Present Simple) означает привычку, повторение – «я (обычно) это беру». Для решения нужен will.",
        "2026-12-11 · ПРОИЗНОШЕНИЕ I'LL – ПОЧЕМУ СЛЫШНО «ОЛ». По словарю I'll = [aɪl] «айл»: местоимение I всегда «ай», никогда «и». В быстрой речи дифтонг (der Diphthong) [aɪ] теряет вторую половину – остаётся [al] или [ɔl] «ал/ол». Виновато das dunkle L (тёмное, «твёрдое» L [ɫ], как русское «л» в слове «стол»): язык заранее отходит назад, и гласный перед ним темнеет и звучит почти как «о». Так говорят носители в разговоре – это die Reduktion (ослабление безударных слов), не ошибка. Рядом слово call [kɔːl] «кол» – тот же тёмный L. Поэтому I'll call you later слышится как «ол кол ю лейтэ». Писать всегда I'll, а самому можно говорить «айл» – вас поймут.",
        "ИТОГ (die Faustregel): EN – решение сейчас → will (I'll take it). DE – чаще das Präsens (Ich nehme es). RU – будущее совершенного вида (Я возьму это) или разговорно «беру».",
        "I'D = I WOULD = ICH WÜRDE. would – тоже вспомогательный глагол; он образует сослагательное наклонение (der Konjunktiv II, англ. conditional), то есть русскую частицу «бы». Ваша догадка верная: would = «бы». По-немецки würde + Infinitiv: I would go. – Ich würde gehen. – Я бы пошёл. Историческая справка: would – это прошедшее время (das Präteritum) от will (древнеангл. willan – wolde, ср. немецкое wollen – wollte). Поэтому will и would – одна семья: «буду» и «бы».",
        "ГДЕ ВСТРЕЧАЕТСЯ WOULD. 1) Вежливость (die Höflichkeit): I'd like a coffee. – Ich möchte einen Kaffee. – Я хотел бы кофе. Would you help me? – Würden Sie mir helfen? – Вы не помогли бы мне? 2) Условие (der Bedingungssatz, der Konditionalsatz): If I had time, I would go. – Wenn ich Zeit hätte, würde ich gehen. – Если бы у меня было время, я бы пошёл. 3) Будущее в прошлом (в косвенной речи, die indirekte Rede): He said he would come. – Er sagte, er würde kommen. – Он сказал, что придёт.",
        "ОСТОРОЖНО: I'D БЫВАЕТ ДВУХ ВИДОВ. I'd = I would, если после него стоит начальная форма (V1): I'd go, I'd like. Но I'd = I had (ich hatte), если после него стоит третья форма (V3, das Partizip II): I'd seen it. – Ich hatte es gesehen. – Я (уже) видел это. Различаем по следующему глаголу.",
        "ME = MICH / MIR. me – это не глагол, а объектный падеж (der Objektfall) местоимения I: Help me! – Hilf mir! – Помоги мне! Can you see me? – Siehst du mich? – Ты меня видишь? В английском одна форма me на месте немецких mich (Akkusativ) и mir (Dativ)."
      ],
      tabelle: {
        kopf: ["English", "lang", "Deutsch", "Русский", "die Form"],
        sprechen: 0,
        zeilen: [
          ["I'm retired.",       "I am retired.",       "Ich bin Rentner.",               "Я на пенсии.",              "am – das Präsens von be"],
          ["I'll take it.",      "I will take it.",     "Ich nehme es. / Ich werde es nehmen.", "Я возьму это.",      "will – das Futur I (werden)"],
          ["I'd take it.",       "I would take it.",    "Ich würde es nehmen.",           "Я бы взял это.",            "would – der Konjunktiv II (würde, «бы»)"],
          ["I'd like a coffee.", "I would like a coffee.", "Ich möchte einen Kaffee.",    "Я хотел бы кофе.",          "would like = möchte (höflich)"],
          ["I'd seen it.",       "I had seen it.",      "Ich hatte es gesehen.",          "Я (уже) видел это.",        "had + V3 – das Plusquamperfekt"],
          ["Help me!",           "Help me!",            "Hilf mir!",                      "Помоги мне!",               "me – der Objektfall von I"]
        ]
      },
      beispiele: [
        { en: "I'll take it.", de: "Ich nehme es. (Ich werde es nehmen.)", ru: "Я возьму это. (разг.: Беру.)", hinweis: "will = Entscheidung jetzt; DE: das Präsens statt Futur" },
        { en: "I'll call you tomorrow.", de: "Ich rufe dich morgen an.", ru: "Я позвоню тебе завтра.", hinweis: "I'll = I will = ich werde" },
        { en: "I'd call you, but I have no phone.", de: "Ich würde dich anrufen, aber ich habe kein Telefon.", ru: "Я бы тебе позвонил, но у меня нет телефона.", hinweis: "I'd = I would = ich würde (бы)" },
        { en: "If I had time, I would go.", de: "Wenn ich Zeit hätte, würde ich gehen.", ru: "Если бы у меня было время, я бы пошёл.", hinweis: "der Bedingungssatz" },
        { en: "Would you help me, please?", de: "Würden Sie mir bitte helfen?", ru: "Вы не помогли бы мне?", hinweis: "höflich" }
      ],
      merke: "I'll take it = решение сейчас (DE: Ich nehme es, RU: Я возьму) · I'm = ich bin (я есть) · I'll = ich werde (я буду) · I'd = ich würde (я бы) · will (EN) = werden, НЕ wollen · I'd + V3 = I had"
    },
    {
      id: "zeitform-zeitbezug",
      thema: "verb",
      sprache: "de",
      datum: "2026-11-18",
      titel: "die Zeitform ≠ die wirkliche Zeit – der Algorithmus für die Umgangssprache",
      titel_ru: "грамматическое время ≠ реальное время: как говорят на самом деле",
      formel: "Eingabe: die wirkliche Zeit + die Situation (Plan, Entscheidung, Vermutung) → Ausgabe: die Zeitform je Sprache",
      erklaerung: [
        "ДВА РАЗНЫХ ПОНЯТИЯ. die Zeitform (грамматическое время: das Präsens, das Futur I, das Futur II …) – это форма глагола. der Zeitbezug (реальное время) – когда действие происходит на самом деле. Это не одно и то же. Ошибка алгоритма «будущее → das Futur I» в том, что на входе только одна переменная.",
        "АЛГОРИТМ ОСТАЁТСЯ МАТЕМАТИЧЕСКИМ – нужна вторая переменная: die Situation. Функция: Zeitform = f(die Sprache, der Zeitbezug, die Situation).",
        "DEUTSCH. Будущее + понятно из контекста (morgen, gleich, решение) → das Präsens: Ich gehe nach Hause. Ich komme morgen. das Futur I – для обещания, прогноза или подчёркивания: Es wird regnen. Ich werde das schaffen! das Futur II почти всегда означает предположение о прошлом (die Vermutung): Er wird schon nach Hause gegangen sein. = Он, наверное, уже ушёл домой. Как «будущее» его в разговоре почти не используют.",
        "ENGLISCH. Решение сейчас → will (I'll take it). План, уже решено → be going to (I'm going to visit my son). Договорённость → das Present Progressive (I'm meeting him tomorrow). Привычка → das Present Simple (I go home at six).",
        "RUSSISCH. Будущее совершенного вида (возьму, пойду) или разговорно настоящее (иду, беру)."
      ],
      tabelle: {
        kopf: ["die Situation", "Deutsch (Umgangssprache)", "English", "Русский"],
        sprechen: 2,
        zeilen: [
          ["jetzt, gerade",                  "Ich gehe nach Hause.",              "I'm going home.",             "Я иду домой."],
          ["Entscheidung jetzt",             "Ich gehe jetzt nach Hause.",        "I'll go home now.",           "Пойду-ка я домой."],
          ["Plan (schon entschieden)",        "Ich gehe morgen nach Hause.",       "I'm going to go home tomorrow.", "Завтра я пойду домой."],
          ["Gewohnheit",                     "Ich gehe um sechs nach Hause.",     "I go home at six.",           "Я хожу домой в шесть."],
          ["Vermutung (Vergangenheit)",      "Er wird schon nach Hause gegangen sein.", "He'll have gone home already.", "Он, наверное, уже ушёл домой."]
        ]
      },
      beispiele: [
        { de: "Ich gehe nach Hause.", en: "I'm going home.", ru: "Я иду домой.", hinweis: "so spricht man" },
        { de: "Ich werde nach Hause gegangen sein.", en: "I will have gone home.", ru: "Я уже уйду домой (к тому моменту).", hinweis: "grammatisch richtig, aber im Alltag fast nie" }
      ],
      merke: "Zeitform = f(Sprache, wirkliche Zeit, Situation) · DE: Zukunft meist im Präsens · Futur II = meist Vermutung · EN: Entscheidung → will, Plan → going to"
    },
    {
      id: "de-praeposition-kasus",
      kern: true,  // ★ 2026-11-19: zum Lernen (das Kern-Programm)
      thema: "praeposition",
      sprache: "de",
      datum: "2026-11-18",
      titel: "die Präposition bestimmt den Kasus (aus dem Fenster, nicht aus des Fensters)",
      titel_ru: "падеж в немецком определяет предлог, а не русский вопрос",
      formel: "der Kasus = f(die Präposition)  ·  NICHT f(русский вопрос)  ·  aus + Dativ → aus dem Fenster",
      erklaerung: [
        "ОШИБКА-ЛОВУШКА (die Interferenz – влияние родного языка). По-русски: «смотрю из окна» → из чего? → родительный падеж (der Genitiv). Если перенести это в немецкий, получается «aus des Fensters» – неправильно. Правильно: Ich sehe aus dem Fenster.",
        "ПРАВИЛО. В немецком падеж (der Kasus) после предлога определяет сам предлог (die Präposition), а не вопрос и не русский перевод. Каждый предлог «управляет» своим падежом (die Rektion – управление). aus всегда требует дательного падежа (der Dativ): aus dem Fenster, aus der Stadt, aus dem Haus.",
        "ПОЭТОМУ АЛГОРИТМ ТАКОЙ: 1) найти предлог; 2) посмотреть в таблице, какой падеж он требует; 3) поставить артикль в этом падеже. Русский вопрос «кого? чего?» здесь не помогает – он работает только для русского языка.",
        "ЧЕТЫРЕ ГРУППЫ ПРЕДЛОГОВ. 1) Всегда der Dativ: aus, bei, mit, nach, seit, von, zu, gegenüber (стишок: «aus, bei, mit, nach, seit, von, zu»). 2) Всегда der Akkusativ: durch, für, gegen, ohne, um, bis. 3) Предлоги двойного управления (die Wechselpräposition): in, an, auf, über, unter, vor, hinter, neben, zwischen – вопрос Wo? (где?) → der Dativ: Ich bin in dem (im) Haus; вопрос Wohin? (куда?) → der Akkusativ: Ich gehe in das (ins) Haus. Только здесь вопрос имеет значение, и это немецкий вопрос, а не русский. 4) der Genitiv: wegen, trotz, während, statt (anstatt), innerhalb, außerhalb – их немного, в разговоре после wegen и trotz часто тоже ставят Dativ.",
        "СЛИЯНИЕ ПРЕДЛОГА И АРТИКЛЯ (die Verschmelzung): von dem → vom, zu dem → zum, zu der → zur, bei dem → beim, in dem → im, in das → ins, an dem → am."
      ],
      tabelle: {
        kopf: ["der Kasus", "die Präpositionen", "das Beispiel", "Русский"],
        zeilen: [
          ["immer der Dativ",      "aus, bei, mit, nach, seit, von, zu, gegenüber", "Ich sehe aus dem Fenster.",       "Я смотрю из окна."],
          ["immer der Akkusativ",  "durch, für, gegen, ohne, um, bis",              "Das ist für den Enkel.",          "Это для внука."],
          ["Wo? → der Dativ",      "in, an, auf, über, unter, vor, hinter, neben, zwischen", "Das Buch liegt auf dem Tisch.", "Книга лежит на столе."],
          ["Wohin? → der Akkusativ","in, an, auf, über, unter, vor, hinter, neben, zwischen", "Ich lege das Buch auf den Tisch.", "Я кладу книгу на стол."],
          ["der Genitiv",          "wegen, trotz, während, statt",                  "Wegen des Regens bleibe ich zu Hause.", "Из-за дождя я остаюсь дома."]
        ]
      },
      beispiele: [
        { de: "Ich sehe aus dem Fenster.", en: "I look out of the window.", ru: "Я смотрю из окна.", hinweis: "aus + Dativ (NICHT aus des Fensters)" },
        { de: "Ich komme aus der Stadt.", en: "I come from the town.", ru: "Я иду из города.", hinweis: "aus + Dativ: die → der" },
        { de: "Ich fahre mit dem Auto.", en: "I go by car.", ru: "Я еду на машине.", hinweis: "mit + Dativ" },
        { de: "Ich gehe ins Haus.", en: "I go into the house.", ru: "Я иду в дом.", hinweis: "Wohin? → Akkusativ: in das = ins" }
      ],
      merke: "Падеж задаёт предлог: aus, bei, mit, nach, seit, von, zu → Dativ · durch, für, gegen, ohne, um → Akkusativ · in/an/auf…: Wo? Dativ, Wohin? Akkusativ · русский вопрос «из чего?» не переносить!"
    },
    {
      id: "de-finit-infinit",
      thema: "verb",
      sprache: "de",
      datum: "2026-11-18",
      titel: "das finite Verb und der Infinitiv (finite und infinite Verbformen)",
      titel_ru: "спрягаемый глагол и инфинитив: sehe ← sehen",
      formel: "das finite Verb = mit Person, Numerus, Tempus, Modus (ich sehe)  ·  der Infinitiv = die Grundform ohne Person (sehen)",
      erklaerung: [
        "ПРОИСХОЖДЕНИЕ И ПРОИЗНОШЕНИЕ. finit – латинское слово: finitus «ограниченный, определённый» ← finis «граница, конец» (отсюда же das Finale, англ. finish). По-немецки читается «фи-НИТ» [fiˈniːt]. «Файнайт» – это английское чтение того же слова (finite verb). Термины одни и те же, произношение разное – поэтому у немецких терминов свой глоссарий и немецкий голос.",
        "DAS FINITE VERB (спрягаемый, личный глагол; auch: die Personalform, das Finitum) – форма, по которой видно четыре вещи: die Person (лицо: ich / du / er), der Numerus (число: Singular / Plural), das Tempus (время: Präsens, Präteritum …) и der Modus (наклонение: Indikativ, Konjunktiv, Imperativ). Форма «определена» – отсюда название.",
        "DER INFINITIV (неопределённая форма, die Grundform) – лат. in- «не» + finitus = «НЕопределённый». Русское название «неопределённая форма» – буквальный перевод. Лицо и число не видны: sehen, gehen, arbeiten. Так глагол стоит в словаре. Почти всегда оканчивается на -en (sehen) или -n (wandern, sein).",
        "DIE INFINITEN VERBFORMEN – формы без лица: der Infinitiv (sehen), das Partizip I (sehend – видящий), das Partizip II (gesehen – увиденный, нужен для Perfekt). Сами по себе они не могут быть сказуемым: нельзя сказать «Ich gesehen».",
        "ПРИМЕР «Ich sehe aus dem Fenster». sehe – das finite Verb: 1. Person, Singular, Präsens, Indikativ. Der Infinitiv: sehen. У sehen в du и er/sie/es корневая гласная e меняется на ie (du siehst, er sieht) – это der Vokalwechsel, признак сильного глагола (das starke Verb). Таблица 1 – вся die Konjugation.",
        "ГДЕ СТОИТ (die Satzklammer). В повествовательном предложении (der Aussagesatz) finite Verb всегда на 2-м месте (die Verbzweitstellung) – это левая скобка (die linke Klammer). Infinite Teile уходят в самый конец – правая скобка (die rechte Klammer): Ich HABE aus dem Fenster GESEHEN. Ich WILL aus dem Fenster SEHEN. В вопросе без вопросительного слова (die Ja/Nein-Frage) и в повелительном (der Imperativ) finite Verb – на 1-м месте: Siehst du …? Sieh!",
        "КАК НАЙТИ finite Verb: (1) поменяйте лицо подлежащего – какое слово изменилось, то и finit: ich sehe → du siehst. (2) Поставьте предложение в другое время – finit тоже изменится: ich sehe → ich sah. Infinite Formen при смене лица не меняются: ich habe gesehen → du hast gesehen.",
        "РУССКАЯ ПАРАЛЛЕЛЬ: «я вижу» – личная форма (= finit), «видеть» – инфинитив. АНГЛИЙСКАЯ: I see – finite verb, (to) see – infinitive [ɪnˈfɪnətɪv]; см. также формы V1/V2/V3 в правиле про -ing."
      ],
      tabellen: [
        {
          titel: "1 · die Konjugation von «sehen» (der Infinitiv) – das finite Verb im Präsens und Präteritum",
          kopf: ["die Person", "das Präsens · сейчас", "das Präteritum · было"],
          sprechen: [1, 2],
          zeilen: [
            ["1. Person Singular", "ich sehe · я вижу", "ich sah · я видел"],
            ["2. Person Singular", "du siehst · ты видишь (e → ie)", "du sahst · ты видел"],
            ["3. Person Singular", "er sieht · он видит (e → ie)", "er sah · он видел"],
            ["1. Person Plural", "wir sehen · мы видим (= Infinitiv)", "wir sahen · мы видели"],
            ["2. Person Plural", "ihr seht · вы видите", "ihr saht · вы видели"],
            ["3. Person Plural / Sie", "sie sehen · они видят", "sie sahen · они видели"]
          ]
        },
        {
          titel: "2 · finit oder infinit? – Beispiele aus dem Satzlabor",
          kopf: ["der Satz", "das finite Verb (2. / 1. Stelle)", "infinite Teile (am Ende)"],
          sprechen: 0,
          zeilen: [
            ["Ich sehe aus dem Fenster. · я смотрю в окно", "sehe · ← sehen", "—"],
            ["Ich habe aus dem Fenster gesehen. · Perfekt", "habe · ← haben", "gesehen · das Partizip II"],
            ["Ich will heute nicht arbeiten. · Modalverb", "will · ← wollen", "arbeiten · der Infinitiv"],
            ["Wir werden morgen Fußball spielen. · Futur I", "werden · ← werden", "spielen · der Infinitiv"],
            ["Siehst du das Haus? · Ja/Nein-Frage", "siehst · 1. Stelle", "—"]
          ]
        }
      ],
      beispiele: [
        { de: "Ich sehe aus dem Fenster.", en: "I look out of the window.", ru: "Я смотрю в окно.", hinweis: "sehe – finit (1. Person Singular), Infinitiv: sehen" },
        { de: "Du siehst müde aus.", en: "You look tired.", ru: "Ты выглядишь усталым.", hinweis: "siehst … aus – finit + abgetrennte Vorsilbe; Infinitiv: aussehen" },
        { de: "Ich habe ihn gestern gesehen.", en: "I saw him yesterday.", ru: "Я видел его вчера.", hinweis: "habe – finit · gesehen – infinit (Partizip II)" },
        { de: "Ich möchte das Meer sehen.", en: "I would like to see the sea.", ru: "Я хотел бы увидеть море.", hinweis: "möchte – finit · sehen – Infinitiv (в англ. с to)" }
      ],
      merke: "finit [fi-NIT] = с лицом: ich sehe, du siehst – стоит на 2-м месте. Infinitiv = основная форма без лица: sehen – стоит в словаре и в конце предложения. Найти finit: поменяй ich на du – изменившийся глагол и есть finit."
    },
    {
      // 2026-11-18: mit Claude – „Er war Pilot eines Passagierflugzeugs.“
      id: "de-genitiv",
      thema: "artikel",
      sprache: "de",
      datum: "2026-11-18",
      titel: "der Genitiv und das Genitivattribut (Pilot eines Passagierflugzeugs); der Beruf ohne Artikel",
      titel_ru: "родительный падеж: «пилот пассажирского самолёта»; профессия без артикля",
      formel: "Nomen + des/eines/meines … + Nomen-(e)s (m/n)  ·  Nomen + der/einer/meiner … + Nomen (f/Plural)  ·  sein + Beruf ohne Artikel",
      erklaerung: [
        "ПРИМЕР. Он был пилотом пассажирского самолёта → Er war Pilot eines Passagierflugzeugs. Типичная ошибка: „Er war einen Pilot der Passagierflugzeug“.",
        "1) ПОСЛЕ sein – НЕ Akkusativ. После глагола sein (быть), werden (становиться), bleiben (оставаться) стоит der Nominativ (именительный падеж). Эта часть называется das Prädikativ (именная часть сказуемого; лат. praedicare – «высказывать»). Поэтому „einen Pilot“ (это Akkusativ) – неправильно. Правильно: Er war Pilot. / Er war ein guter Pilot.",
        "2) ПРОФЕССИЯ БЕЗ АРТИКЛЯ. Если после sein / werden называют der Beruf (профессию), die Nationalität (национальность) или die Religion, артикль обычно не ставят: Er war Pilot. Sie ist Lehrerin. Ich bin Rentner. Er ist Deutscher. Артикль появляется, когда есть прилагательное: Er war ein guter Pilot. (В английском наоборот – артикль нужен всегда: He was a pilot.)",
        "ТРИ ВАРИАНТА – ТРИ СМЫСЛА (2026-11-18). Er ist Pilot. – профессия, «кем работает» (ответ на вопрос Was ist er von Beruf?) – обычный вариант. Er ist der Pilot (dieses Flugzeugs). – именно ТОТ пилот, конкретный человек: der bestimmte Artikel показывает «тот самый, единственный» (Wer fliegt heute? – Er ist der Pilot.). Er ist ein guter / erfahrener Pilot. – с прилагательным даём оценку, «какой он пилот» → нужен ein. Просто «Er ist ein Pilot» без прилагательного звучит для немца непривычно – как будто «он один из пилотов (а не кто-то другой)». Логика: когда называем профессию, мы говорим, ЧЕМ человек занимается, а не указываем на один предмет из многих – поэтому артикль не нужен. В русском артиклей нет совсем, поэтому эта ошибка у русскоязычных частая.",
        "3) РОДИТЕЛЬНЫЙ ПАДЕЖ. der Genitiv (лат. genitivus – «родовой, происхождения») отвечает на вопрос Wessen? – чей? чего? Он показывает принадлежность: das Auto meines Vaters (машина моего отца), die Tür der Küche (дверь кухни), der Pilot eines Passagierflugzeugs (пилот пассажирского самолёта).",
        "4) das Genitivattribut (определение в родительном падеже) – это НЕ отдельный член предложения (kein eigenes Satzglied). Оно «висит» на существительном перед ним и вместе с ним образует один член предложения. В Satzlabor вся группа „Pilot eines Passagierflugzeugs“ поэтому одного цвета (das Prädikativ).",
        "5) ОКОНЧАНИЯ В ГЕНИТИВЕ. Мужской и средний род (m/n): артикль des / eines / meines …, а само существительное получает -s или -es: des Vaters, eines Passagierflugzeugs, seines Sohnes (-es чаще у коротких слов и после s, ß, z, sch). Слабые существительные (die n-Deklination) получают -(e)n: des Piloten, des Kunden, des Studenten. Женский род и множественное число (f/Plural): артикль der / einer / meiner …, существительное без окончания: der Küche, einer Frau, der Kinder.",
        "6) der unbestimmte Artikel (неопределённый артикль ein) склоняется так: см. таблицу. В разговорной речи Genitiv часто заменяют на von + Dativ: der Pilot von einem Passagierflugzeug, das Auto von meinem Vater. Это понятно, но в письме лучше Genitiv.",
        "ЧАСТЬ РЕЧИ ≠ ЧЛЕН ПРЕДЛОЖЕНИЯ. Pilot по части речи – das Nomen (das Substantiv), а по роли в предложении – das Prädikativ: отвечает на вопрос «кем он был?» (Was war er?). Passagierflugzeugs – тоже das Nomen, но по роли это das Genitivattribut (Wessen Pilot? – пилот чего?). Это НЕ das Objekt (дополнение): дополнение зависит от глагола (Ich sehe den Piloten – Wen sehe ich?), а глагол sein дополнения не имеет. Атрибут зависит не от глагола, а от существительного перед ним. См. также правило «die Wortart und das Satzglied».",
        "eines – ЭТО НЕ DATIV. Dativ от ein: einem (m/n), einer (f). eines – это Genitiv (m/n). Проверка вопросом: Wem? (кому?) → Dativ; Wessen? (чей? чего?) → Genitiv.",
        "7) СЛОЖНОЕ СЛОВО (das Kompositum). der Passagier + das Flugzeug = das Passagierflugzeug. Род определяет ПОСЛЕДНЕЕ слово (das Grundwort): das Flugzeug → das Passagierflugzeug, поэтому в Genitiv: eines Passagierflugzeugs."
      ],
      tabellen: [
        {
          titel: "1 · Wort für Wort: die Wortart und das Satzglied (Er war Pilot eines Passagierflugzeugs.)",
          kopf: ["das Wort", "die Wortart · часть речи", "die Form · форма", "die Frage", "das Satzglied · член предложения"],
          sprechen: 0,
          sprache: "de",
          zeilen: [
            ["er", "das Personalpronomen · личное местоимение", "3. Person Singular, Nominativ", "Wer?", "das Subjekt · подлежащее"],
            ["war", "das Verb „sein“ (das Kopulaverb · глагол-связка)", "finit: 3. Person Singular, Präteritum", "Was tut er?", "das Prädikat · сказуемое"],
            ["Pilot", "das Nomen (das Substantiv) · существительное", "Nominativ Singular, ohne Artikel (der Beruf)", "Was war er? (кем был?)", "das Prädikativ (das Prädikatsnomen) · именная часть сказуемого"],
            ["eines", "der unbestimmte Artikel · неопределённый артикль", "Genitiv Singular, Neutrum (NICHT Dativ – Dativ wäre „einem“)", "—", "gehört zum Attribut"],
            ["Passagierflugzeugs", "das Nomen (das Kompositum) · сложное существительное", "Genitiv Singular, Neutrum: Endung -s", "Wessen Pilot? (пилот чего?)", "das Genitivattribut · определение (KEIN Objekt, kein eigenes Satzglied)"]
          ]
        },
        {
          titel: "2 · der unbestimmte Artikel (ein) und der bestimmte Artikel – alle vier Fälle",
          kopf: ["der Kasus", "Maskulinum (der Pilot)", "Neutrum (das Flugzeug)", "Femininum (die Frau)", "Русский"],
        zeilen: [
          ["der Nominativ (Wer? Was?)",  "ein Pilot · der Pilot",          "ein Flugzeug · das Flugzeug",          "eine Frau · die Frau",   "кто? что?"],
          ["der Akkusativ (Wen? Was?)",  "einen Piloten · den Piloten",    "ein Flugzeug · das Flugzeug",          "eine Frau · die Frau",   "кого? что?"],
          ["der Dativ (Wem?)",           "einem Piloten · dem Piloten",    "einem Flugzeug · dem Flugzeug",        "einer Frau · der Frau",  "кому? чему?"],
          ["der Genitiv (Wessen?)",      "eines Piloten · des Piloten",    "eines Flugzeugs · des Flugzeugs",      "einer Frau · der Frau",  "чей? чего?"]
          ]
        }
      ],
      beispiele: [
        { de: "Er war Pilot eines Passagierflugzeugs.", en: "He was the pilot of a passenger plane.", ru: "Он был пилотом пассажирского самолёта.", hinweis: "Pilot – Beruf ohne Artikel · eines …flugzeugs – Genitiv (n): eines + -s" },
        { de: "Er war Pilot bei einer Fluggesellschaft.", en: "He was a pilot with an airline.", ru: "Он был пилотом в авиакомпании.", hinweis: "bei + Dativ: die → einer" },
        { de: "Das Auto meines Vaters ist alt.", en: "My father's car is old.", ru: "Машина моего отца старая.", hinweis: "meines Vaters – Genitiv (m): -s" },
        { de: "Die Tür der Küche ist offen.", en: "The kitchen door is open.", ru: "Дверь кухни открыта.", hinweis: "der Küche – Genitiv (f): ohne Endung" },
        { de: "Er war ein guter Pilot.", en: "He was a good pilot.", ru: "Он был хорошим пилотом.", hinweis: "mit Adjektiv → mit Artikel, Nominativ (nicht „einen“)" }
      ],
      merke: "После sein – Nominativ, а не Akkusativ: Er war Pilot (профессия без артикля). Чей? чего? = Wessen? → der Genitiv: eines/des + Nomen-s (m/n), einer/der + Nomen (f/Pl)."
    },
    {
      // 2026-11-18: mit Claude – ist „sein“ ein Modalverb? Nein: Vollverb, Hilfsverb, Kopulaverb
      id: "de-sein-kopula",
      thema: "verb",
      sprache: "de",
      datum: "2026-11-18",
      titel: "das Verb „sein“: das Hilfsverb, das Kopulaverb – aber kein Modalverb",
      titel_ru: "глагол sein: вспомогательный глагол и глагол-связка – но не модальный",
      formel: "sein + Partizip II = das Hilfsverb (Er ist gegangen) · sein + Nomen/Adjektiv = das Kopulaverb (Er war Pilot. Er ist alt.)",
      definitionen: [
        { wort: "das Modalverb", de: "Ein Modalverb sagt, wie man zu einer Handlung steht (können, müssen, wollen, dürfen, sollen, mögen/möchten). Danach kommt ein Infinitiv: Ich will schlafen.", ru: "Модальный глагол выражает отношение к действию: мочь, должен, хотеть, сметь, следует, нравиться. После него – инфинитив: Ich will schlafen. sein сюда НЕ относится." },
        { wort: "das Hilfsverb", de: "Ein Hilfsverb hilft, eine Zeitform oder das Passiv zu bilden: haben, sein, werden. Ich bin nach Hause gegangen (das Perfekt).", ru: "Вспомогательный глагол помогает построить время или пассив: haben, sein, werden. Сам по себе смысла не несёт." },
        { wort: "das Kopulaverb", de: "Ein Kopulaverb verbindet das Subjekt mit einem Nomen oder Adjektiv (dem Prädikativ): sein, werden, bleiben. Er war Pilot. Sie wird Lehrerin. Es bleibt kalt.", ru: "Глагол-связка соединяет подлежащее с существительным или прилагательным (das Prädikativ): быть, становиться, оставаться. Он был пилотом. Она станет учительницей." }
      ],
      erklaerung: [
        "sein – НЕ МОДАЛЬНЫЙ ГЛАГОЛ. Модальных глаголов шесть: können, müssen, wollen, dürfen, sollen, mögen (möchten). После них стоит инфинитив: Ich kann schwimmen.",
        "У sein ТРИ РОЛИ. 1) das Hilfsverb (вспомогательный): Er ist nach Hause gegangen – sein строит das Perfekt. 2) das Kopulaverb (глагол-связка): Er war Pilot. Er ist alt. – sein связывает подлежащее с das Prädikativ. 3) das Vollverb (полнозначный, «существовать», редко): Ich denke, also bin ich. – Я мыслю, следовательно, существую.",
        "ОТКУДА СЛОВО (die Etymologie). die Kopula ← лат. copula – «связка, узы, верёвка» (отсюда же das Kopulieren, англ. couple – пара). Глагол-связка ничего не делает сам – он только «связывает» er и Pilot.",
        "В РУССКОМ ТО ЖЕ САМОЕ. «Он был пилотом» – «был» тоже связка. В настоящем времени русский связку опускает («Он – пилот»), а немецкий и английский – никогда: Er ist Pilot. He is a pilot.",
        "das Prädikat И das Prädikativ – РАЗНЫЕ ВЕЩИ. das Prädikat (сказуемое) = спрягаемый глагол: war. das Prädikativ (именная часть сказуемого) = то, что стоит после связки: Pilot, alt.",
        "НЕ ПУТАТЬ: das Genus (род: Maskulinum, Femininum, Neutrum) и der Genitiv (родительный падеж). Оба от лат. genus – «род, происхождение»."
      ],
      tabelle: {
        kopf: ["die Rolle von „sein“", "das Beispiel", "Русский"],
        sprechen: 1,
        sprache: "de",
        zeilen: [
          ["das Hilfsverb (+ Partizip II)", "Er ist nach Hause gegangen.", "Он пошёл домой."],
          ["das Kopulaverb (+ Nomen)", "Er war Pilot.", "Он был пилотом."],
          ["das Kopulaverb (+ Adjektiv)", "Das Auto ist alt.", "Машина старая."],
          ["das Vollverb (existieren)", "Ich denke, also bin ich.", "Я мыслю, следовательно, существую."],
          ["zum Vergleich: das Modalverb", "Ich kann schwimmen.", "Я умею плавать."]
        ]
      },
      beispiele: [
        { de: "Er war Pilot eines Passagierflugzeugs.", en: "He was the pilot of a passenger plane.", ru: "Он был пилотом пассажирского самолёта.", hinweis: "war – das Kopulaverb (Präteritum von sein)" },
        { de: "Er ist Pilot geworden.", en: "He has become a pilot.", ru: "Он стал пилотом.", hinweis: "ist – das Hilfsverb (Perfekt) · geworden – Partizip II von werden (Kopulaverb)" }
      ],
      merke: "sein ≠ Modalverb. sein + gegangen = das Hilfsverb; sein + Pilot / alt = das Kopulaverb (связка, лат. copula)."
    },
    {
      // 2026-11-18: mit Claude – die Bausteine des Satzes (DE · EN), „Ich schaue aus dem Fenster“
      id: "satzglieder-bausteine",
      thema: "satz",
      sprache: "de",
      datum: "2026-11-18",
      titel: "die Satzglieder – die Bausteine des Satzes (Deutsch · English)",
      titel_ru: "блоки предложения: Subjekt – Prädikat – Objekt – Orts- und Zeitangabe",
      formel: "DE: das Prädikat (finit) immer an 2. Stelle · die Zeit vor dem Ort (Ich schaue heute aus dem Fenster.) · EN: Subject – Verb – Object – Place – Time (I met him at the station yesterday.)",
      definitionen: [
        { wort: "die Ortsangabe", de: "Die Ortsangabe sagt, wo, wohin oder woher etwas passiert. Frage: Wo? Wohin? Woher? Beispiel: aus dem Fenster, im Garten, hier. Langer Fachbegriff: die Adverbialbestimmung des Ortes.", ru: "Обстоятельство места: где? куда? откуда? Например: aus dem Fenster (из окна), im Garten (в саду), hier (здесь). Длинное научное название – die Adverbialbestimmung des Ortes, в учебниках короче: die Ortsangabe (die Angabe – указание; не «Eingabe» – это «ввод»)." },
        { wort: "die Zeitangabe", de: "Die Zeitangabe sagt, wann oder wie oft etwas passiert. Frage: Wann? Wie oft? Beispiel: heute, morgens, am Montag.", ru: "Обстоятельство времени: когда? как часто? Например: heute (сегодня), morgens (по утрам), am Montag (в понедельник)." }
      ],
      erklaerung: [
        "ПЯТЬ БЛОКОВ (die Satzglieder). Для начала хватает пяти: das Subjekt (подлежащее: Wer? Was?), das Prädikat (сказуемое: Was tut …?), das Objekt (дополнение: Wen? Was? Wem?), die Ortsangabe (Wo? Wohin? Woher?) и die Zeitangabe (Wann?). Самые главные – три: Subjekt – Prädikat – Objekt.",
        "der Artikel – НЕ БЛОК. der Artikel – это часть речи (die Wortart), а не член предложения (das Satzglied). Он входит в блок вместе с существительным: den Garten = der Artikel + das Nomen = один блок (das Objekt). aus dem Fenster = die Präposition + der Artikel + das Nomen = один блок (die Ortsangabe). Поэтому каждое существительное учим сразу с артиклем – иначе нельзя его просклонять.",
        "НЕМЕЦКИЙ: ГЛАГОЛ НА 2-м МЕСТЕ (die Verbzweitstellung). В повествовательном предложении das Prädikat (спрягаемый глагол) всегда стоит вторым блоком. Остальные блоки можно переставлять: Ich schaue heute aus dem Fenster. → Heute schaue ich aus dem Fenster. → Aus dem Fenster schaue ich heute. Глагол остаётся вторым.",
        "НЕМЕЦКИЙ: ВРЕМЯ ПЕРЕД МЕСТОМ. Если в предложении есть и Zeitangabe, и Ortsangabe, то обычно сначала время, потом место: Ich habe ihn gestern am Bahnhof getroffen. Правило-подсказка: TeKaMoLo – temporal (когда?) – kausal (почему?) – modal (как?) – lokal (где?).",
        "АНГЛИЙСКИЙ: ПОРЯДОК ЖЁСТКИЙ (S – V – O). Subject – Verb – Object стоят всегда в этом порядке, подлежащее всегда перед глаголом (кроме вопросов). Глагол не «прыгает» на второе место: Today I look out of the window (а не «Today look I»). Обстоятельства – наоборот, чем в немецком: сначала место, потом время (Place – Time): I met him at the station yesterday.",
        "РУССКИЙ: порядок слов свободный, нейтральный вариант: подлежащее → сказуемое → остальное (Я смотрю из окна). Английский в этом очень похож на русский, немецкий – из-за глагола на 2-м месте – нет.",
        "ДВА ПРОСТЫХ СЛУЧАЯ ДЛЯ ПАДЕЖА. Нет предлога → падеж по роли блока: das Subjekt = der Nominativ, das Objekt = обычно der Akkusativ (den Garten). Есть предлог → падеж определяет сам предлог: aus → der Dativ (aus dem Fenster). См. правило «die Präposition bestimmt den Kasus»."
      ],
      tabelle: {
        kopf: ["der Baustein · блок", "die Frage", "Deutsch", "English", "Русский"],
        sprechen: 2,
        sprache: "de",
        zeilen: [
          ["das Subjekt · подлежащее", "Wer? Was?", "Ich", "I", "я"],
          ["das Prädikat · сказуемое", "Was tut …?", "schaue", "look", "смотрю"],
          ["die Zeitangabe · обст. времени", "Wann?", "heute", "today", "сегодня"],
          ["die Ortsangabe · обст. места", "Wo? Woher?", "aus dem Fenster", "out of the window", "из окна"],
          ["das Objekt · дополнение", "Wen? Was?", "den Garten", "the garden", "сад"],
          ["der ganze Satz · DE: Zeit vor Ort · EN: Place before Time", "—", "Ich schaue heute aus dem Fenster.", "I look out of the window today.", "Я сегодня смотрю из окна."]
        ]
      },
      beispiele: [
        { de: "Ich schaue aus dem Fenster.", en: "I look out of the window.", ru: "Я смотрю из окна.", hinweis: "Subjekt – Prädikat – Ortsangabe" },
        { de: "Heute schaue ich aus dem Fenster.", en: "Today I look out of the window.", ru: "Сегодня я смотрю из окна.", hinweis: "DE: глагол остаётся на 2-м месте · EN: I всегда перед look" },
        { de: "Ich sehe den Garten.", en: "I see the garden.", ru: "Я вижу сад.", hinweis: "den Garten – das Objekt (Wen? Was?) → Akkusativ: der → den" },
        { de: "Ich habe ihn gestern am Bahnhof getroffen.", en: "I met him at the station yesterday.", ru: "Я встретил его вчера на вокзале.", hinweis: "DE: Zeit → Ort · EN: Place → Time" }
      ],
      merke: "Drei Hauptblöcke: Subjekt – Prädikat – Objekt. DE: das Prädikat immer an 2. Stelle, Zeit vor Ort. EN: S – V – O fest, Place vor Time. Der Artikel ist kein Block – er gehört zum Nomen."
    },
    {
      // 2026-11-18: mit Claude – aus/von, nach Hause/zu Hause, auf die Toilette
      id: "praeposition-als-block",
      thema: "praeposition",
      sprache: "de",
      datum: "2026-11-18",
      titel: "die Präposition lernt man im Block (nach Hause, zu Hause, auf die Toilette)",
      titel_ru: "предлог не выводится логикой – учим готовыми блоками (DE · EN)",
      formel: "die Präposition + der Artikel + das Nomen = EIN Block zum Auswendiglernen: nach Hause gehen · zu Hause sein · auf die Toilette gehen · aus dem Fenster schauen",
      definitionen: [
        { wort: "die feste Verbindung", de: "Eine feste Verbindung (auch: die Wendung, der Chunk) ist eine Wortgruppe, die man immer genau so sagt. Man lernt sie als Ganzes, nicht Wort für Wort.", ru: "Устойчивое сочетание – группа слов, которую всегда говорят именно так. Её учат целиком, как одно слово, а не по отдельности." }
      ],
      erklaerung: [
        "ПОЧЕМУ НЕЛЬЗЯ ВЫВЕСТИ ЛОГИКОЙ. Какой предлог стоит – часто дело привычки языка (die Idiomatik), а не логики. Если предлог известен, дальше всё просто: предлог → падеж → артикль (aus → Dativ → dem). Трудность в том, чтобы выбрать сам предлог. Поэтому его учат вместе с выражением – так же, как существительное учат с артиклем.",
        "В РУССКОМ ТОЧНО ТАК ЖЕ – мы просто не замечаем: «НА почту», но «В банк»; «НА работу», но «В школу». Иностранец тоже спросил бы: почему?",
        "aus ИЛИ von? aus = изнутри наружу: Ich schaue aus dem Fenster (смотрю наружу). von = от / с какого-то места: Ich gehe vom Fenster weg (отхожу от окна); Vom Fenster aus sehe ich den Garten (от окна, с этого места я вижу сад). Оба требуют Dativ, но смысл разный. vom = von + dem.",
        "nach Hause ИЛИ zu Hause? nach Hause = домой (Wohin? куда?): Ich gehe nach Hause. zu Hause = дома (Wo? где?): Ich bin zu Hause. «Ich gehe zu Hause» – неправильно. «К дому» в смысле здания: Ich gehe zum Haus (zum = zu + dem).",
        "auf die Toilette ИЛИ in die Toilette? Правильно: Ich gehe auf die Toilette (так же: auf die Bank, auf die Post, aufs Amt). «Ich gehe in die Toilette» буквально значит «лезу в унитаз» – поэтому дети смеются.",
        "die Wechselpräposition (in, an, auf, über, unter, vor, hinter, neben, zwischen): Wo? → Dativ (Ich bin auf der Toilette), Wohin? → Akkusativ (Ich gehe auf die Toilette). Как в русском: «в доме» (где?) – «в дом» (куда?).",
        "АНГЛИЙСКИЙ – ТО ЖЕ САМОЕ, НО ПРОЩЕ. Предлоги тоже учат блоками: at home (дома), go home (домой – БЕЗ предлога!), on the bus (в автобусе), in the car (в машине), go to the toilet. Но в английском нет падежей и артикль the никогда не меняется – учить нужно только предлог, склонять ничего не надо."
      ],
      tabellen: [
        {
          titel: "1 · Deutsch – feste Blöcke (aufs Wort tippen – vorlesen)",
          kopf: ["der Block", "Русский", "💡"],
          sprechen: 0,
          sprache: "de",
          zeilen: [
            ["nach Hause gehen", "идти домой (куда?)", "nicht: zu Hause gehen"],
            ["zu Hause sein", "быть дома (где?)", "Wo? → zu Hause"],
            ["zum Haus gehen", "идти к дому (к зданию)", "zum = zu + dem"],
            ["aus dem Fenster schauen", "смотреть в окно / из окна (наружу)", "aus = изнутри наружу"],
            ["vom Fenster weggehen", "отойти от окна", "vom = von + dem"],
            ["auf die Toilette gehen", "пойти в туалет", "nicht: in die Toilette (= в унитаз)"],
            ["auf die Bank gehen", "пойти в банк", "auch: zur Bank gehen"],
            ["mit dem Auto fahren", "ехать на машине", "mit + Dativ"]
          ]
        },
        {
          titel: "2 · English – feste Blöcke (ohne Kasus)",
          kopf: ["the chunk", "Deutsch", "Русский"],
          sprechen: 0,
          sprache: "en",
          zeilen: [
            ["go home", "nach Hause gehen", "идти домой (без предлога!)"],
            ["at home", "zu Hause", "дома"],
            ["look out of the window", "aus dem Fenster schauen", "смотреть в окно"],
            ["on the bus", "im Bus", "в автобусе"],
            ["in the car", "im Auto", "в машине"],
            ["go to the toilet", "auf die Toilette gehen", "пойти в туалет"],
            ["by car", "mit dem Auto", "на машине"]
          ]
        }
      ],
      beispiele: [
        { de: "Ich gehe nach Hause.", en: "I am going home.", ru: "Я иду домой.", hinweis: "Wohin? → nach Hause · EN: go home без предлога" },
        { de: "Ich bin zu Hause.", en: "I am at home.", ru: "Я дома.", hinweis: "Wo? → zu Hause" },
        { de: "Ich gehe auf die Toilette.", en: "I am going to the toilet.", ru: "Я иду в туалет.", hinweis: "auf + Akkusativ (Wohin?)" },
        { de: "Vom Fenster aus sehe ich den Garten.", en: "From the window I can see the garden.", ru: "От окна я вижу сад.", hinweis: "von = от; aus = изнутри наружу" }
      ],
      merke: "Präpositionen nicht ausrechnen, sondern als Block lernen: nach Hause gehen · zu Hause sein · auf die Toilette gehen. EN genauso (go home, at home), aber ohne Kasus."
    },
    {
      // 2026-11-18: mit Claude – „он является кем?“ → Nominativ; 6 russische, 4 deutsche Fälle
      id: "kasus-vergleich-gleichsetzung",
      thema: "grundbegriffe",
      sprache: "de",
      datum: "2026-11-18",
      titel: "die Fälle im Vergleich (RU 6 · DE 4 · EN 0) und der Gleichsetzungsnominativ",
      titel_ru: "падежи: русский творительный «кем?» → в немецком Nominativ",
      formel: "sein · werden · bleiben · heißen + der Nominativ (Er ist Pilot. = Er = Pilot) · творительный «чем? с кем?» → mit + Dativ (mit dem Stift)",
      definitionen: [
        { wort: "der Kasus (der Fall)", de: "Der Kasus zeigt die Rolle eines Nomens im Satz. Das Deutsche hat vier Fälle: der Nominativ, der Genitiv, der Dativ, der Akkusativ.", ru: "Падеж показывает роль существительного в предложении. В немецком четыре падежа, в русском – шесть, в английском у существительных падежей нет." },
        { wort: "der Gleichsetzungsnominativ", de: "Nach sein, werden, bleiben und heißen steht ein zweiter Nominativ. Er ist mit dem Subjekt gleich: Er ist Pilot. (er = Pilot)", ru: "«Именительный приравнивания»: после sein, werden, bleiben, heißen второе слово тоже в Nominativ, потому что оно равно подлежащему: он = пилот. Глагол работает как знак «=»." }
      ],
      erklaerung: [
        "ШЕСТЬ РУССКИХ ПАДЕЖЕЙ: именительный (кто? что?), родительный (кого? чего?), дательный (кому? чему?), винительный (кого? что?), творительный (кем? чем?), предложный (о ком? о чём?).",
        "ЧЕТЫРЕ НЕМЕЦКИХ: der Nominativ, der Genitiv, der Dativ, der Akkusativ. Творительного (der Instrumental) и предложного (der Präpositiv) падежа в немецком НЕТ. Поэтому русский вопрос «кем? чем?» нельзя переносить в немецкий – нужно смотреть по смыслу.",
        "СЛУЧАЙ 1: «является кем?» → der Nominativ. По-русски: он является пилотОМ, он стал пилотОМ (творительный). По-немецки после sein, werden, bleiben, heißen – всегда Nominativ: Er ist Pilot. Er wurde Pilot. Er bleibt Pilot. Er heißt Paul. Это der Gleichsetzungsnominativ, а слово после глагола – das Prädikativ (именная часть сказуемого).",
        "КАК ЗАПОМНИТЬ – ТРИ СПОСОБА. 1) Глаголы-«знаки равенства»: sein, werden, bleiben, heißen → сразу Nominativ, думать не нужно. 2) Замените «является» на старое «есть»: он есть КТО? – пилот → кто? = именительный = Nominativ. Немецкий «думает» именно так: Er ist wer? – Pilot. 3) Если между подлежащим и словом можно поставить «=» (он = пилот), это Nominativ.",
        "СРАВНИТЕ С ДОПОЛНЕНИЕМ. Er ist Pilot: er = Pilot (один человек) → das Prädikativ, Nominativ. Er fliegt ein Flugzeug: er ≠ Flugzeug (два разных предмета) → das Objekt, Akkusativ.",
        "СЛУЧАЙ 2: творительный «чем? с кем?» (орудие, вместе с) → mit + der Dativ: пишу ручкой → Ich schreibe mit dem Stift; еду с сыном → Ich fahre mit dem Sohn.",
        "ПРЕДЛОЖНЫЙ ПАДЕЖ в русском всегда с предлогом – в немецком падеж задаёт немецкий предлог: в доме → im Haus (Dativ), о сыне → über den Sohn (Akkusativ) или von dem Sohn (Dativ).",
        "АНГЛИЙСКИЙ: у существительных падежей нет (the pilot всегда одинаково). Падежи остались только у местоимений: I – me, he – him, she – her, we – us, they – them. После be тоже «знак равно», но артикль нужен обязательно: He is a pilot (а по-немецки профессия без артикля: Er ist Pilot)."
      ],
      tabelle: {
        kopf: ["русский падеж", "вопрос", "Beispiel RU", "auf Deutsch", "Beispiel DE"],
        sprechen: 4,
        sprache: "de",
        zeilen: [
          ["именительный", "кто? что?", "пилот", "der Nominativ", "der Pilot"],
          ["родительный", "кого? чего?", "пилота", "der Genitiv", "des Piloten"],
          ["дательный", "кому? чему?", "пилоту", "der Dativ", "dem Piloten"],
          ["винительный", "кого? что?", "пилота", "der Akkusativ", "den Piloten"],
          ["творительный", "кем? чем?", "(является) пилотом · пишу ручкой", "nach sein: der Nominativ · sonst: mit + Dativ", "Er ist Pilot. · Ich schreibe mit dem Stift."],
          ["предложный", "о ком? о чём? где?", "о пилоте · в доме", "die Präposition entscheidet", "im Haus · über den Piloten"]
        ]
      },
      beispiele: [
        { de: "Er ist Pilot.", en: "He is a pilot.", ru: "Он является пилотом.", hinweis: "является кем? → Nominativ · EN: обязательно a" },
        { de: "Er wurde Pilot.", en: "He became a pilot.", ru: "Он стал пилотом.", hinweis: "werden + Nominativ" },
        { de: "Er heißt Paul.", en: "His name is Paul.", ru: "Его зовут Пауль.", hinweis: "heißen + Nominativ" },
        { de: "Ich schreibe mit dem Stift.", en: "I write with a pen.", ru: "Я пишу ручкой.", hinweis: "творительный «чем?» → mit + Dativ" },
        { de: "Ich fahre mit dem Sohn.", en: "I am going with my son.", ru: "Я еду с сыном.", hinweis: "«с кем?» → mit + Dativ" }
      ],
      merke: "sein, werden, bleiben, heißen = знак «=» → immer der Nominativ (Er ist Pilot). Русский творительный «кем?» после «быть/являться» = Nominativ; «чем? с кем?» = mit + Dativ."
    },
    {
      // 2026-11-19: mit Claude – this oder that? (I don't like that / this)
      id: "en-this-that",
      kern: true,  // ★ 2026-11-19: zum Lernen (das Kern-Programm)
      thema: "pronomen",
      sprache: "en",
      datum: "2026-11-19",
      titel: "die Demonstrativpronomen this / that – these / those",
      titel_ru: "указательные местоимения: this или that?",
      formel: "this / these = nah (hier, jetzt) · that / those = fern (dort, vorhin, das Gesagte)",
      erklaerung: [
        "this и that – das Demonstrativpronomen (указательное местоимение). Они «показывают пальцем». Разница – в РАССТОЯНИИ: this – близко ко мне (вот это, здесь, сейчас), that – дальше от меня (вон то, там, тогда).",
        "Расстояние бывает не только в пространстве, но и во времени и в разговоре. this – то, что происходит сейчас, вокруг меня, или то, о чём я сейчас скажу. that – то, что уже было, уже сказано (особенно другим человеком) или находится «там».",
        "ПОЭТОМУ: I don't like that. – реакция на то, что только что сказал или сделал другой («Мне это (то, что ты сказал) не нравится» – Das gefällt mir nicht). I don't like this. – о том, что происходит со мной прямо сейчас («Мне это (вот это, здесь) не нравится» – Das hier gefällt mir nicht). Обе фразы правильные, но смысл разный.",
        "Типичные ответы на слова собеседника – всегда that: That's right. (Stimmt.) · That's good. · That's a good idea. · Thank you, that's very kind.",
        "КАК РЕШИТЬ ЗА СЕКУНДУ (2026-11-19). Задайте себе вопрос: «Я ОТВЕЧАЮ на то, что уже прозвучало или произошло – или я сам сейчас ПОКАЗЫВАЮ / ПРОБУЮ / ПЕРЕЖИВАЮ это?» Ответ на чужие слова, новость, предложение → that (это уже «там», оно сказано, закончено). Я сам держу в руках, ем, смотрю, сейчас нахожусь внутри → this. Русская проверка: можно сказать «то, что ты сказал» → that; можно сказать «вот это (у меня сейчас)» → this. В сомнении в ответе – that: так говорят примерно в 9 случаях из 10.",
        "ПРИМЕР С ЕДОЙ: я ем суп и он вкусный → This is very good! (суп у меня во рту, сейчас). Жена говорит: «Я сварила суп» → That's very good! (это её новость – ответ на сказанное). Друг: «Я починю твою машину» → That's very good! / That's great!",
        "ГРАММАТИКА: «this very good» – так нельзя, в предложении нет сказуемого (das Prädikat). Нужен глагол be: This IS very good. · That IS very good → сокращённо That's very good. (That's = That is.) У this сокращения нет: всегда this is (подробно: правило «I'm · I'll · I'd – die Kurzformen», раздел 's).",
        "Почему путаемся: в русском разговорном «это» стоит и вместо «это», и вместо «то»; в немецком разговорном «das» тоже говорят и про близкое, и про далёкое (das hier – das da). В английском выбирать между this и that нужно ВСЕГДА.",
        "«КТО ЭТИ ЛЮДИ ВОН ТАМ?» (2026-12-08). По-русски так сказать можно: «эти» в разговоре часто стоит и про далёкое, а «те» – точнее. По-немецки тоже можно: Wer sind diese Leute da drüben? – нормально; jene звучит книжно, в разговоре говорят die Leute dort / die da. В английском так НЕЛЬЗЯ: если есть over there (вон там), то только those: Who are those people over there? «these people over there» – ошибка, слова противоречат друг другу (these = здесь, over there = там). Правило: in English entscheidet IMMER die Entfernung – близко (here) → this / these, далеко (there, over there) → that / those.",
        "СЛОВА-ПОДСКАЗКИ В ПРЕДЛОЖЕНИИ: here (hier, здесь), now (jetzt), today → this / these. there, over there (dort drüben, вон там), then (damals), yesterday → that / those.",
        "ПОЧЕМУ ВСЕ ЧЕТЫРЕ ЗВУЧАТ ОДИНАКОВО (2026-12-08). Начало у всех одно – звонкий th [ð] (не «т» и не «з»: кончик языка между зубами, голос включён). Различаются только гласная и последний звук: this [ðɪs] – короткое «и», глухое s в конце · these [ðiːz] – ДОЛГОЕ «ии», звонкое z · that [ðæt] – широкое «э» (рот как для «а», язык как для «э»), t в конце · those [ðəʊz] – «оу», звонкое z. Слушать каждое слово отдельно: в Tagestest и в таблице ниже – нажать на слово 🔊.",
        "Две роли: 1) der Begleiter (перед существительным): this car – dieses Auto, that house – das Haus dort. 2) der Stellvertreter (вместо существительного, одно): I like this. – Das gefällt mir.",
        "Множественное число: this → these, that → those. Произношение: this [ðɪs] (короткое и), these [ðiːz] (долгое и, звонкое z), that [ðæt] (широкое а/э), those [ðəʊz] («зоуз»). Звук th [ð] – кончик языка между зубами, звонко.",
        "THIS ИЛИ IT? (2026-11-24: How much is this? – How much is it?) Оба вопроса правильные. this – das Demonstrativpronomen (указательное местоимение): им я ПОКАЗЫВАЮ новый предмет – беру в руки, показываю пальцем. it – das Personalpronomen (личное местоимение, 3-е лицо ед. ч., средний род): оно только ЗАМЕНЯЕТ предмет, который уже известен обоим (уже назван или уже в разговоре). it ничего не показывает.",
        "В МАГАЗИНЕ: впервые беру куртку и спрашиваю → How much is this? (Сколько стоит вот это?). Про куртку уже говорили («I like this jacket.») → How much is it? (Сколько она стоит?). Вещь на полке далеко → How much is that? Несколько вещей → How much are these? / How much are those? Также правильно: How much does it / this cost?",
        "ТАК ЖЕ В НЕМЕЦКОМ: Was kostet das? (das – das Demonstrativpronomen, показываю) – самый обычный вопрос в магазине. Was kostet es? – грамматически правильно, но звучит странно, если «es» ещё не названо. Правило одно и то же: новое показываем (this / das), известное заменяем (it / es)."
      ],
      tabelle: {
        kopf: ["", "Einzahl · ед. число", "Mehrzahl · мн. число", "Deutsch", "Русский"],
        sprechen: true,
        zeilen: [
          ["nah · близко", "this", "these", "dieser / diese / dieses · das hier", "этот, это · эти"],
          ["fern · далеко", "that", "those", "der / die / das dort · jener", "тот, то · те"]
        ]
      },
      beispiele: [
        { en: "I don't like that.", de: "Das gefällt mir nicht.", ru: "Мне это (то, что ты сказал/сделал) не нравится.", hinweis: "реакция на чужие слова → that" },
        { en: "I don't like this.", de: "Das hier gefällt mir nicht.", ru: "Мне это (вот это, сейчас) не нравится.", hinweis: "то, что передо мной → this" },
        { en: "That's right.", de: "Das stimmt.", ru: "Верно.", hinweis: "ответ на слова собеседника → that" },
        { en: "This is my wife, Anna.", de: "Das ist meine Frau Anna.", ru: "Это моя жена Анна.", hinweis: "знакомлю – человек рядом → this" },
        { en: "Look at that castle!", de: "Schau dir das Schloss dort an!", ru: "Посмотри на тот замок!", hinweis: "далеко → that" },
        { en: "These apples are good.", de: "Diese Äpfel sind gut.", ru: "Эти яблоки хорошие.", hinweis: "мн. число, рядом → these" },
        { en: "Who are those people?", de: "Wer sind die Leute dort?", ru: "Кто те люди?", hinweis: "мн. число, далеко → those" },
        { en: "This soup is very good!", de: "Diese Suppe ist sehr gut!", ru: "Этот суп очень вкусный!", hinweis: "ем сейчас сам → this" },
        { en: "I'll repair your car. – That's very good!", de: "Ich repariere dein Auto. – Das ist sehr gut!", ru: "Я починю твою машину. – Вот это хорошо!", hinweis: "ответ на чужие слова → that" },
        { en: "this week · that day", de: "diese Woche · an jenem Tag", ru: "на этой неделе · в тот день", hinweis: "сейчас → this, тогда → that" },
        { en: "How much is this?", de: "Was kostet das?", ru: "Сколько стоит вот это?", hinweis: "показываю новый предмет → this (das)" },
        { en: "I like this jacket. How much is it?", de: "Die Jacke gefällt mir. Was kostet sie?", ru: "Мне нравится эта куртка. Сколько она стоит?", hinweis: "куртка уже названа → it (sie)" },
        { en: "How much are these?", de: "Was kosten die?", ru: "Сколько стоят эти?", hinweis: "мн. число, рядом → these" },
        { en: "Who are those people over there?", de: "Wer sind diese Leute da drüben?", ru: "Кто эти (те) люди вон там?", hinweis: "over there → nur those; DE und RU erlauben auch diese / эти" }
      ],
      merke: "this / these – hier und jetzt (вот это). that / those – dort, damals, das Gesagte (то). На чужие слова отвечаем that: That's right. I don't like that."
    },
    {
      // 2026-11-19: mit Claude – I slept well: die Konjugation im Past Simple
      id: "en-past-simple",
      kern: true,  // ★ 2026-11-19: zum Lernen (das Kern-Programm)
      thema: "verb",
      sprache: "en",
      datum: "2026-11-19",
      titel: "das Past Simple – sleep → slept (die regelmäßigen und die unregelmäßigen Verben)",
      titel_ru: "простое прошедшее: sleep → slept, правильные и неправильные глаголы",
      formel: "regelmäßig: V + -ed (work → worked)  ·  unregelmäßig: V1 – V2 – V3 (sleep – slept – slept)  ·  im Past Simple für ALLE Personen gleich",
      erklaerung: [
        "КОНЪЮГАЦИЯ ИЛИ ДЕКЛИНАЦИЯ? die Konjugation (спряжение = изменение глагола по лицам и временам = die Beugung) – изменение ГЛАГОЛА: по лицу (ich, du, er …), числу и времени (die Zeitform). die Deklination (склонение = изменение по падежам = die Beugung) – изменение существительного, прилагательного, местоимения по падежам (der Kasus). sleep → slept – это конъюгация: глагол изменился по ВРЕМЕНИ (das Präsens → das Präteritum).",
        "ПО ЛИЦАМ АНГЛИЙСКИЙ ПОЧТИ НЕ МЕНЯЕТСЯ. В настоящем времени (Present Simple) окончание есть только у he / she / it: I sleep, you sleep, he sleeps. В прошедшем (Past Simple) – вообще одинаково для всех: I slept, you slept, he slept, we slept, they slept. Сравните немецкий: ich schlief, du schliefst, er schlief, wir schliefen. Единственное исключение – be: I was, you were, he was, we were.",
        "ПРАВИЛЬНЫЕ ГЛАГОЛЫ (die regelmäßigen Verben, regular verbs): прошедшее = глагол + -ed: work → worked, play → played, visit → visited. Как немецкие слабые глаголы: arbeiten – arbeitete.",
        "НЕПРАВИЛЬНЫЕ ГЛАГОЛЫ (die unregelmäßigen Verben, irregular verbs): у них три формы, их учат наизусть: V1 (der Infinitiv) – V2 (Past Simple, das Präteritum) – V3 (das Partizip II). sleep – slept – slept. Как немецкие сильные глаголы (die starken Verben): schlafen – schlief – geschlafen. Самых нужных – около 50.",
        "ВАЖНОЕ ОТЛИЧИЕ ОТ НЕМЕЦКОГО. В разговоре немцы о прошлом говорят das Perfekt: Ich habe gut geschlafen. Англичане – Past Simple, если время закончилось (ночь прошла): I slept well. «I have slept well» по-английски звучит странно. Правило: законченное прошлое (yesterday, last night, in 2010) → Past Simple.",
        "ВОПРОС И ОТРИЦАНИЕ – через did, а глагол возвращается в V1: Did you sleep well? (не «Did you slept») · I didn't sleep well. did уже показывает прошлое – второй раз его не ставят.",
        "СЛОВО SLEEP В ПРОГРАММИРОВАНИИ – то же самое слово: sleep(1) – «поспи 1 секунду», программа ждёт."
      ],
      tabelle: {
        kopf: ["V1 · der Infinitiv", "V2 · Past Simple", "V3 · das Partizip II", "Deutsch", "Русский"],
        sprechen: true,
        zeilen: [
          ["sleep", "slept", "slept", "schlafen – schlief – geschlafen", "спать"],
          ["go", "went", "gone", "gehen – ging – gegangen", "идти"],
          ["see", "saw", "seen", "sehen – sah – gesehen", "видеть"],
          ["come", "came", "come", "kommen – kam – gekommen", "приходить"],
          ["eat", "ate", "eaten", "essen – aß – gegessen", "есть"],
          ["drink", "drank", "drunk", "trinken – trank – getrunken", "пить"],
          ["take", "took", "taken", "nehmen – nahm – genommen", "брать"],
          ["forget", "forgot", "forgotten", "vergessen – vergaß – vergessen", "забывать"],
          ["have", "had", "had", "haben – hatte – gehabt", "иметь"],
          ["do", "did", "done", "machen / tun – tat – getan", "делать"],
          ["be", "was / were", "been", "sein – war – gewesen", "быть"],
          ["work", "worked", "worked", "arbeiten – arbeitete – gearbeitet", "работать (правильный)"]
        ]
      },
      beispiele: [
        { en: "I slept well.", de: "Ich habe gut geschlafen.", ru: "Я хорошо спал.", hinweis: "EN: Past Simple · DE: das Perfekt" },
        { en: "Did you sleep well?", de: "Hast du gut geschlafen?", ru: "Ты хорошо спал?", hinweis: "did + V1 (sleep, не slept)" },
        { en: "I didn't sleep well.", de: "Ich habe nicht gut geschlafen.", ru: "Я плохо спал.", hinweis: "didn't + V1" },
        { en: "He slept until nine.", de: "Er hat bis neun geschlafen.", ru: "Он спал до девяти.", hinweis: "he slept – без -s: в прошедшем все лица одинаковы" },
        { en: "Yesterday I worked in the garden.", de: "Gestern habe ich im Garten gearbeitet.", ru: "Вчера я работал в саду.", hinweis: "правильный глагол: work + -ed" }
      ],
      merke: "Past Simple: одна форма для всех лиц (I / he / they slept). Правильные: + -ed. Неправильные: V1 – V2 – V3 наизусть (sleep – slept – slept). Вопрос и «не»: did / didn't + V1."
    },
    {
      // 2026-11-19: mit Claude – I slept well, nicht good
      id: "en-good-well",
      thema: "grundbegriffe",
      sprache: "en",
      datum: "2026-11-19",
      titel: "good oder well? – das Adjektiv und das Adverb im Englischen",
      titel_ru: "good или well – прилагательное и наречие",
      formel: "good = das Adjektiv (какой?) · well = das Adverb (как?)  ·  DE: beides gut",
      erklaerung: [
        "ДВЕ ЧАСТИ РЕЧИ. good – das Adjektiv (прилагательное): описывает предмет, отвечает на вопрос «какой?»: a good bed – ein gutes Bett – хорошая кровать. well – das Adverb (наречие): описывает действие (глагол), отвечает на вопрос «как?»: I slept well – Ich habe gut geschlafen – я спал хорошо.",
        "ПОЧЕМУ НЕ «I SLEPT GOOD». slept – глагол. К глаголу в английском нужно наречие, а не прилагательное. Обычно наречие делают окончанием -ly: quick → quickly, slow → slowly, bad → badly (I slept badly – я плохо спал). У good эта форма неправильная – вместо «goodly» используется отдельное слово well. (В разговорном американском «I slept good» иногда слышно, но это считается ошибкой.)",
        "ПОЧЕМУ НЕМЦУ ТРУДНО. В немецком прилагательное ставят к глаголу без изменений (adverbial gebraucht): ein guter Schlaf – Ich habe gut geschlafen. Одно слово gut. В английском – два разных слова, как в русском «хороший» и «хорошо».",
        "ЛОВУШКА: ГЛАГОЛЫ-«ЗНАКИ РАВЕНСТВА». После be, feel, look, smell, taste стоит прилагательное, потому что оно описывает не действие, а САМ ПРЕДМЕТ (как немецкое sein + Prädikativ): The soup is good. · This tastes good. · You look good. · I feel good. Проверка: можно ли поставить «=»? Суп = хороший → good.",
        "WELL ЕЩЁ ЗНАЧИТ «ЗДОРОВ». I am well. / I'm not well. – Мне хорошо / я здоров – мне нехорошо. How are you? – I'm well, thank you. (Или: I'm fine / I'm good.)"
      ],
      tabelle: {
        kopf: ["das Adjektiv · какой?", "das Adverb · как?", "Deutsch", "Русский"],
        sprechen: true,
        zeilen: [
          ["good", "well", "gut", "хороший – хорошо"],
          ["bad", "badly", "schlecht", "плохой – плохо"],
          ["quick", "quickly", "schnell", "быстрый – быстро"],
          ["slow", "slowly", "langsam", "медленный – медленно"],
          ["fast", "fast", "schnell", "быстрый – быстро (без -ly)"],
          ["hard", "hard", "hart / fleißig", "трудный – усердно (без -ly)"]
        ]
      },
      beispiele: [
        { en: "I slept well.", de: "Ich habe gut geschlafen.", ru: "Я хорошо спал.", hinweis: "как спал? → well (Adverb)" },
        { en: "It was a good night.", de: "Es war eine gute Nacht.", ru: "Это была хорошая ночь.", hinweis: "какая ночь? → good (Adjektiv)" },
        { en: "I slept badly.", de: "Ich habe schlecht geschlafen.", ru: "Я плохо спал.", hinweis: "bad + ly" },
        { en: "He speaks English well.", de: "Er spricht gut Englisch.", ru: "Он хорошо говорит по-английски.", hinweis: "как говорит? → well" },
        { en: "This soup tastes good.", de: "Diese Suppe schmeckt gut.", ru: "Этот суп вкусный.", hinweis: "taste = «знак равенства» → good" },
        { en: "I'm not well today.", de: "Mir geht es heute nicht gut.", ru: "Мне сегодня нехорошо.", hinweis: "well = здоров" }
      ],
      merke: "Какой? → good (a good night). Как? → well (I slept well). После be, feel, look, taste → good (It tastes good)."
    },
    {
      // 2026-11-19: mit Claude – Gestern war ich im Garten / Yesterday I was in the garden
      id: "verbzweit-de-en",
      kern: true,  // ★ 2026-11-19: zum Lernen (das Kern-Programm)
      thema: "satz",
      sprache: "de",
      datum: "2026-11-19",
      titel: "die Verbzweitstellung: Gestern war ich im Garten – Yesterday I was in the garden",
      titel_ru: "глагол на втором месте (DE) – подлежащее перед глаголом (EN)",
      formel: "DE: Position 1 (beliebig) – das finite Verb – das Subjekt …  ·  EN: (Zeit) – Subjekt – Verb – …",
      erklaerung: [
        "НЕМЕЦКОЕ ПРАВИЛО. В повествовательном предложении (der Aussagesatz) личная форма глагола (das finite Verb) ВСЕГДА стоит на втором месте. Это называется die Verbzweitstellung. Место считают не по словам, а по членам предложения (die Satzglieder): «Am letzten Sonntag» – три слова, но одно место.",
        "НА ПЕРВОЕ МЕСТО МОЖНО ПОСТАВИТЬ ЧТО УГОДНО: подлежащее, время, место, дополнение. Глагол всё равно остаётся вторым. Если первое место занято НЕ подлежащим, подлежащее уходит за глагол – это die Inversion (обратный порядок): Ich war gestern im Garten. · Gestern war ich im Garten. · Im Garten war ich gestern. Смысл одинаковый, меняется только то, что мы выделяем.",
        "АНГЛИЙСКОЕ ПРАВИЛО. Порядок жёсткий: подлежащее – глагол – остальное (S – V – O: Subjekt – Prädikat – Objekt). Подлежащее стоит ВСЕГДА прямо перед глаголом. Время можно вынести вперёд – тогда глагол окажется третьим: Yesterday I was in the garden. Но чаще время ставят в конец: I was in the garden yesterday. Ошибка немцев: «Yesterday was I in the garden» – так нельзя.",
        "ГДЕ АНГЛИЙСКИЙ ВСЁ-ТАКИ МЕНЯЕТ ПОРЯДОК: в вопросе. Вперёд выходит вспомогательный глагол (das Hilfsverb): Were you in the garden? · Did you sleep well? Плюс несколько готовых фраз: Here comes the bus. – Da kommt der Bus.",
        "РУССКИЙ – свободный порядок: «Вчера я был в саду», «Я вчера был в саду», «В саду я был вчера». Поэтому русскому легко сказать по-немецки «Gestern ich war…» – это типичная ошибка. Проверка: что стоит первым? Если не подлежащее – сразу глагол, потом подлежащее.",
        "В ПРИДАТОЧНОМ (der Nebensatz) немецкий глагол уходит в КОНЕЦ: …, weil ich gestern im Garten war. В английском и там порядок не меняется: …, because I was in the garden yesterday."
      ],
      tabelle: {
        kopf: ["Position 1 · первое место", "Position 2 · das Verb", "Rest · остальное", "English", "Русский"],
        sprechen: false,
        zeilen: [
          ["Ich (das Subjekt)", "war", "gestern im Garten.", "I was in the garden yesterday.", "Я был вчера в саду."],
          ["Gestern (die Zeit)", "war", "ich im Garten.", "Yesterday I was in the garden.", "Вчера я был в саду."],
          ["Im Garten (der Ort)", "war", "ich gestern.", "I was in the garden yesterday.", "В саду я был вчера."],
          ["Am Sonntag (die Zeit, 2 Wörter)", "habe", "ich Tomaten gepflanzt.", "On Sunday I planted tomatoes.", "В воскресенье я посадил помидоры."],
          ["Den Kaffee (das Objekt)", "trinke", "ich ohne Zucker.", "I drink (my) coffee without sugar.", "Кофе я пью без сахара."]
        ]
      },
      beispiele: [
        { de: "Gestern war ich im Garten.", en: "Yesterday I was in the garden.", ru: "Вчера я был в саду.", hinweis: "DE: глагол 2-й · EN: подлежащее перед глаголом (глагол 3-й)" },
        { de: "Ich war gestern im Garten.", en: "I was in the garden yesterday.", ru: "Я вчера был в саду.", hinweis: "EN: время чаще в конце" },
        { de: "Heute regnet es.", en: "It is raining today.", ru: "Сегодня идёт дождь.", hinweis: "DE: Heute + Verb + es" },
        { de: "Warst du im Garten?", en: "Were you in the garden?", ru: "Ты был в саду?", hinweis: "вопрос: глагол вперёд в обоих языках" },
        { de: "Ich bin müde, weil ich im Garten war.", en: "I am tired because I was in the garden.", ru: "Я устал, потому что был в саду.", hinweis: "DE Nebensatz: глагол в конце" }
      ],
      merke: "DE: das Verb immer auf Platz 2 – steht etwas anderes vorn, kommt das Subjekt NACH dem Verb (Gestern war ich …). EN: Subjekt immer direkt vor dem Verb (Yesterday I was …)."
    },
    {
      // 2026-11-24: mit Claude – Is there electricity here? (warum ohne the)
      id: "en-nullartikel-there-is",
      kern: true,  // ★ zum Lernen (das Kern-Programm)
      thema: "artikel",
      sprache: "en",
      datum: "2026-11-24",
      titel: "der Nullartikel: Is there electricity here? – warum ohne the",
      titel_ru: "нулевой артикль: почему Is there electricity here? без the",
      formel: "there is / are + NEUES: unzählbar → ohne Artikel (electricity) · zählbar Einzahl → a (a socket) · Mehrzahl → any / ohne (any shops) · the = schon bekannt, das bestimmte",
      erklaerung: [
        "ФРАЗА: Is there electricity here? – Gibt es hier Strom? – Здесь есть электричество? Перед electricity артикля НЕТ. Это называется der Nullartikel (нулевой артикль). Fußnote: der Nullartikel = zero article ≈ «ohne Artikel».",
        "ПРИЧИНА 1 – НЕИСЧИСЛЯЕМОЕ СУЩЕСТВИТЕЛЬНОЕ. electricity – das unzählbare Substantiv (неисчисляемое существительное). Fußnote: unzählbar = uncountable ≈ der Stoffname / das Massennomen. Его нельзя посчитать: нельзя сказать «one electricity, two electricities». Так же: water, money, information, bread, coffee, Wi-Fi. Перед ними нельзя ставить a, а без особой причины не ставят и the.",
        "ПРИЧИНА 2 – КОНСТРУКЦИЯ there is / there are. Она вводит в разговор НОВОЕ: «есть ли здесь (вообще) что-то?» А the (der bestimmte Artikel, определённый артикль) означает «тот самый, уже известный». Новое и известное одновременно – противоречие, поэтому «Is there THE electricity?» звучит неправильно. После there is стоит: a + счётное в ед. числе (Is there a socket here?), any / ничего + мн. число (Are there any shops here?), ничего + неисчисляемое (Is there electricity / water here?).",
        "КОГДА ВСЁ-ТАКИ THE: если речь идёт о конкретном, уже известном электричестве – например, о снабжении в этом доме или на этой стоянке: The electricity is off. – Der Strom ist weg. – Электричество отключили. Is the electricity on? – Ist der Strom an? Здесь «электричество» уже определённое: то, что подключено к нашему дому.",
        "ОБЩЕЕ ВЫСКАЗЫВАНИЕ – БЕЗ THE: Electricity is dangerous. – Strom ist gefährlich. Речь об электричестве вообще. Немцы и русские здесь часто ставят the по привычке – это типичная ошибка.",
        "НЕМЕЦКИЙ ПОСТУПАЕТ ТАК ЖЕ: Gibt es hier Strom? – тоже без артикля (der Nullartikel). Но: Der Strom ist weg. – с артиклем, потому что конкретный. Проверка: если по-немецки артикль не нужен, в английском его почти наверняка тоже нет.",
        "ПРОИЗНОШЕНИЕ: electricity [ɪˌlekˈtrɪsəti] – ударение на «три»: «илекТРИсити». Отсюда же electric [ɪˈlektrɪk] (электрический), electrician [ɪˌlekˈtrɪʃn] (der Elektriker). Слово от греческого ἤλεκτρον – «янтарь» (der Bernstein)."
      ],
      tabelle: {
        kopf: ["Fall · случай", "English", "Deutsch", "Русский"],
        sprechen: false,
        zeilen: [
          ["unzählbar, neu · неисчисляемое, новое", "Is there electricity here?", "Gibt es hier Strom?", "Здесь есть электричество?"],
          ["zählbar, Einzahl, neu · счётное, ед. ч.", "Is there a socket here?", "Gibt es hier eine Steckdose?", "Здесь есть розетка?"],
          ["Mehrzahl, neu · мн. число", "Are there any shops here?", "Gibt es hier Geschäfte?", "Здесь есть магазины?"],
          ["bestimmt, bekannt · конкретное", "The electricity is off.", "Der Strom ist weg.", "Электричество отключили."],
          ["allgemein · вообще", "Electricity is dangerous.", "Strom ist gefährlich.", "Электричество опасно."]
        ]
      },
      beispiele: [
        { en: "Is there electricity here?", de: "Gibt es hier Strom?", ru: "Здесь есть электричество?", hinweis: "there is + неисчисляемое → без артикля" },
        { en: "Is there water here?", de: "Gibt es hier Wasser?", ru: "Здесь есть вода?", hinweis: "water неисчисляемое → без артикля" },
        { en: "Is there a socket here?", de: "Gibt es hier eine Steckdose?", ru: "Здесь есть розетка?", hinweis: "счётное, ед. число → a" },
        { en: "The electricity is off.", de: "Der Strom ist weg.", ru: "Электричество отключили.", hinweis: "конкретное (в этом доме) → the" },
        { en: "Is there Wi-Fi here?", de: "Gibt es hier WLAN?", ru: "Здесь есть вайфай?", hinweis: "неисчисляемое → без артикля" }
      ],
      merke: "there is + Neues: unzählbar → ohne Artikel (Is there electricity?), zählbar → a (Is there a socket?). the nur für das schon Bekannte (The electricity is off). Wie im Deutschen: Gibt es hier Strom? – ohne Artikel."
    },
    {
      // 2026-11-25: mit Claude – Frage zu „I was tired yesterday“ (die Spracheingabe hörte „die Reifen“)
      id: "en-was-tired",
      thema: "verb",
      sprache: "en",
      datum: "2026-11-25",
      titel: "I was tired yesterday – was + das Adjektiv (das Prädikativ); tired ≠ tires",
      titel_ru: "I was tired yesterday – вчера я устал; tired (уставший) ≠ tires (шины)",
      formel: "das Subjekt + was / were + das Adjektiv (das Prädikativ) + die Zeitangabe  ·  I was tired yesterday = Ich war gestern müde",
      erklaerung: [
        "ПЕРЕВОД. I was tired yesterday = Ich war gestern müde = Я вчера был уставшим (я вчера устал).",
        "ОСТОРОЖНО, ПОХОЖИЕ СЛОВА. tired [ˈtaɪəd] = müde (уставший). tires / tyres [ˈtaɪəz] = die Reifen (шины, колёса). Разница только в последнем звуке: [d] или [z]. Поэтому die Spracheingabe услышала «Reifen».",
        "was = das Präteritum (Past Simple) глагола to be (sein). Только две формы: I / he / she / it was (ich war, er war), you / we / they were (du warst, wir waren, sie waren). Полная таблица – в правиле «das Verb to be».",
        "tired по происхождению das Partizip II (past participle) глагола to tire (ermüden – утомлять). Здесь оно работает как das Adjektiv, так же как немецкое müde / erschöpft. В предложении это das Prädikativ: was + tired вместе образуют сказуемое (was – связка, das Kopulaverb).",
        "ПОРЯДОК СЛОВ. В английском die Zeitangabe (yesterday) обычно стоит в конце: I was tired yesterday. В немецком gestern идёт сразу после глагола: Ich war gestern müde. Если поставить время в начало: EN – Yesterday I was tired (порядок «подлежащее → глагол» не меняется); DE – Gestern war ich müde (глагол остаётся на 2-м месте, подлежащее уходит за него – die Inversion). См. правило «die Verbzweitstellung».",
        "СРАВНЕНИЕ С РУССКИМ. В настоящем времени связку «есть» по-русски опускаем (я устал / я уставший), в английском am обязательно: I am tired. В прошедшем и по-русски есть «был»: я был уставшим = I was tired."
      ],
      tabelle: {
        kopf: ["English", "das Satzglied · член предложения", "Deutsch", "по-русски"],
        sprechen: 0,
        zeilen: [
          ["I", "das Subjekt · подлежащее", "ich", "я"],
          ["was", "das Prädikat (das Kopulaverb, Past Simple) · сказуемое (связка)", "war", "был"],
          ["tired", "das Prädikativ (das Adjektiv) · именная часть сказуемого", "müde", "уставшим"],
          ["yesterday", "die Zeitangabe (das Adverb der Zeit) · обстоятельство времени", "gestern", "вчера"]
        ]
      },
      beispiele: [
        { en: "I was tired yesterday.", de: "Ich war gestern müde.", ru: "Я вчера устал.", hinweis: "was + Adjektiv" },
        { en: "Yesterday I was tired.", de: "Gestern war ich müde.", ru: "Вчера я устал.", hinweis: "EN: порядок не меняется · DE: die Inversion" },
        { en: "We were tired.", de: "Wir waren müde.", ru: "Мы устали.", hinweis: "we → were" },
        { en: "I am tired.", de: "Ich bin müde.", ru: "Я устал.", hinweis: "сейчас: am обязательно" },
        { en: "The tires are new.", de: "Die Reifen sind neu.", ru: "Шины новые.", hinweis: "tires [ˈtaɪəz] – die Reifen, не путать с tired" }
      ],
      merke: "tired [ˈtaɪəd] = müde · tires [ˈtaɪəz] = die Reifen. I was tired = Ich war müde: was / were + das Adjektiv, die Zeitangabe (yesterday) im Englischen meist am Ende."
    },
    {
      // 2026-11-25: mit Claude – Frage: warum „Tomorrow I'm driving to Hanover“ und nicht „I'll drive“?
      id: "en-zukunft-will-goingto-ing",
      thema: "verb",
      sprache: "en",
      datum: "2026-11-25",
      titel: "die Zukunft im Englischen: I'm driving · I'm going to drive · I'll drive",
      titel_ru: "будущее в английском: договорённость, намерение или решение сейчас",
      formel: "fest geplant (der Termin) → am / is / are + V-ing · die Absicht → be going to + Infinitiv · die Entscheidung JETZT, das Versprechen, die Vermutung → will (’ll) + Infinitiv",
      erklaerung: [
        "ГЛАВНОЕ. В английском выбор формы будущего зависит не от того, КОГДА это будет (завтра оно и есть завтра), а от того, КАК вы это решили. Это тот же принцип, что в правиле «die Zeitform ≠ die wirkliche Zeit»: Zeitform = f(Zeitbezug, Situation).",
        "1) das Present Continuous (am / is / are + V-ing) – ДОГОВОРЁННОСТЬ, всё уже организовано: дата известна, сын ждёт, может быть, записано в календаре. Tomorrow I'm driving to Hanover = Morgen fahre ich nach Hannover. Именно поэтому в вашем предложении стоит I'm driving: поездка уже запланирована.",
        "2) be going to + Infinitiv – НАМЕРЕНИЕ: я решил это раньше, но, может быть, ещё ничего не организовал. I'm going to drive to Hanover (one day) = Ich habe vor, nach Hannover zu fahren.",
        "3) will / ’ll + Infinitiv (das Futur I) – РЕШЕНИЕ ПРЯМО СЕЙЧАС, в момент разговора; обещание; предсказание. «It's raining.» – «I'll drive you.» (Ich fahre dich – решил только что.) I'll call you tomorrow (обещание). It will be cold tomorrow (прогноз).",
        "ОШИБКА ЛИ «I will drive to Hanover tomorrow»? Грамматически нет. Но англичанин услышит: «я только что решил» или «обещаю, что поеду». Для поездки, которая уже стоит в плане, естественно сказать I'm driving.",
        "СРАВНЕНИЕ. Немецкий и русский делают то же самое – будущее через настоящее время: Morgen FAHRE ich nach Hannover (das Präsens, не «werde fahren»). Завтра я ЕДУ в Ганновер (настоящее время, не «буду ехать»). Английский I'm driving – их точный родственник, только в форме Continuous. Ваше «буду ехать» – не то: так описывают процесс в будущем (I'll be driving – Future Continuous: «завтра в 10 я буду в дороге»).",
        "ОРФОГРАФИЯ. drive → driving: немое -e в конце отпадает перед -ing (drive – driving, make – making, come – coming). Город: по-английски Hanover (одна n), по-немецки Hannover (две n)."
      ],
      tabelle: {
        kopf: ["die Situation · ситуация", "English", "Deutsch", "по-русски"],
        sprechen: 1,
        zeilen: [
          ["fest geplant, der Termin · договорённость", "Tomorrow I'm driving to Hanover.", "Morgen fahre ich nach Hannover.", "Завтра я еду в Ганновер."],
          ["die Absicht · намерение", "I'm going to drive to Hanover.", "Ich habe vor, nach Hannover zu fahren.", "Я собираюсь поехать в Ганновер."],
          ["die Entscheidung jetzt · решение сейчас", "OK, I'll drive to Hanover.", "Gut, dann fahre ich nach Hannover.", "Ладно, поеду в Ганновер."],
          ["das Versprechen · обещание", "I'll call you tomorrow.", "Ich rufe dich morgen an.", "Я позвоню тебе завтра."],
          ["die Vorhersage · прогноз", "It will be cold tomorrow.", "Morgen wird es kalt.", "Завтра будет холодно."],
          ["der Vorgang in der Zukunft · процесс", "At ten I'll be driving.", "Um zehn bin ich unterwegs.", "В десять я буду в дороге (буду ехать)."]
        ]
      },
      beispiele: [
        { en: "Tomorrow I'm driving to Hanover.", de: "Morgen fahre ich nach Hannover.", ru: "Завтра я еду в Ганновер.", hinweis: "уже запланировано → V-ing" },
        { en: "We're visiting our son on Sunday.", de: "Am Sonntag besuchen wir unseren Sohn.", ru: "В воскресенье мы навещаем сына.", hinweis: "договорённость → V-ing" },
        { en: "I'm going to learn English.", de: "Ich habe vor, Englisch zu lernen.", ru: "Я собираюсь учить английский.", hinweis: "намерение → going to" },
        { en: "The phone is ringing. – I'll get it.", de: "Das Telefon klingelt. – Ich gehe ran.", ru: "Телефон звонит. – Я возьму.", hinweis: "решение сейчас → ’ll" }
      ],
      merke: "Termin → I'm driving · Absicht → I'm going to drive · jetzt entschieden / Versprechen → I'll drive. Wie im Deutschen (Morgen fahre ich …) und Russischen (Завтра я еду …): fester Plan = die Gegenwartsform."
    },
    {
      // 2026-11-25: mit Claude – Frage: warum „I have an appointment“ (an, nicht one) und „einen Termin“
      id: "en-a-an",
      thema: "artikel",
      sprache: "en",
      datum: "2026-11-25",
      titel: "der unbestimmte Artikel a / an (an appointment) und der Akkusativ im Deutschen (einen Termin)",
      titel_ru: "неопределённый артикль a / an и винительный падеж в немецком",
      formel: "a + Konsonant-LAUT (a car, a university) · an + Vokal-LAUT (an appointment, an hour) · DE: haben + der Akkusativ → einen Termin",
      erklaerung: [
        "ПЕРЕВОД. I have an appointment = Ich habe einen Termin = У меня назначена встреча (у меня приём / запись).",
        "a И an – ОДНО СЛОВО, der unbestimmte Artikel (неопределённый артикль). Оба произошли от древнеанглийского ān «один» – родня немецкого ein. Перед согласным звуком n со временем отпало (a car), а перед гласным звуком осталось, чтобы было легче произносить: an appointment, а не «a appointment» (два гласных подряд «э-э» трудно сказать). Читается безударно: [ən], а не «он».",
        "РЕШАЕТ ЗВУК, А НЕ БУКВА. an hour [ˈaʊər] – h не читается, слово начинается с гласного звука. a university [ˌjuːnɪˈvɜːrsəti] – буква u, но звук [j] (согласный). an umbrella – звук [ʌ], гласный.",
        "ПОЧЕМУ НЕ one. one – das Zahlwort (числительное) «один», его используют, когда важно количество: I have one appointment, not two (у меня одна встреча, а не две). an – просто «какой-то, один из многих», количество не подчёркивается. В немецком ein делает обе работы (артикль и числительное), в английском они разделились на a/an и one.",
        "ПОЧЕМУ an, А НЕ on. Это два разных слова. on – die Präposition (предлог) «на, auf, an»: on the table – auf dem Tisch. an – артикль. Путаница идёт из немецкого: немецкий предлог an по-английски чаще всего on или at (an der Wand – on the wall). ИСТОРИЯ: древнеангл. ān «один» разделилось на две формы. Под ударением долгое ā стало ō – отсюда числительное one (пишется с o, читается [wʌn]). Без ударения гласный сократился – отсюда артикль an [ən]. Так что one и an – родные братья, а on к ним не относится. Тот же корень в alone (all + one, «совсем один») и only (one + -ly).",
        "НЕМЕЦКИЙ: der Akkusativ. Да, einen Termin – das Akkusativobjekt (Wen? Was? habe ich? – einen Termin). Глагол haben требует Akkusativ. der Termin – мужской род (das Maskulinum), поэтому ein → einen. Женский и средний род в Akkusativ не меняются: Ich habe eine Frage, ich habe ein Auto.",
        "2026-12-11 · ЛОВУШКА «ОДИН ТЕРМИН». Логика «a appointment = один термин, как a car» понятна, но a/an выбирается не по смыслу, а только по ЗВУКУ СЛЕДУЮЩЕГО СЛОВА. Смысл у a и an одинаковый. Причина – der Hiatus (das Zusammentreffen zweier Vokale · стечение гласных, зияние): «a appointment» = два гласных подряд [ə-ə], язык спотыкается. n работает как мостик (≈ немецкое «Wie geht's?» вместо «Wie geht es?» – ради удобства речи). В немецком ein/eine меняется по роду и падежу, в английском a/an – только по звуку.",
        "ВАЖНО: РЕШАЕТ СЛЕДУЮЩЕЕ СЛОВО, А НЕ СУЩЕСТВИТЕЛЬНОЕ. Если перед существительным стоит прилагательное (das Adjektiv), артикль смотрит на него: an appointment, но a new appointment; a car, но an old car; an hour, но a whole hour.",
        "АНГЛИЙСКИЙ БЕЗ ПАДЕЖЕЙ. В английском у артикля нет падежей и рода: an appointment в любой роли (подлежащее или дополнение). Роль слова показывает только порядок слов (см. «die Fälle im Vergleich»)."
      ],
      tabelle: {
        kopf: ["English", "der Laut am Anfang · первый звук", "Deutsch"],
        sprechen: 0,
        zeilen: [
          ["a car", "[k] – der Konsonant", "ein Auto"],
          ["an appointment", "[ə] – der Vokal", "ein Termin (Akk.: einen Termin)"],
          ["an hour", "[aʊ] – der Vokal (h stumm)", "eine Stunde"],
          ["a university", "[j] – der Konsonant", "eine Universität"],
          ["an umbrella", "[ʌ] – der Vokal", "ein Regenschirm"],
          ["one appointment", "das Zahlwort – genau eins", "ein (einziger) Termin"],
          ["a new appointment", "[n] – das Adjektiv entscheidet", "ein neuer Termin"],
          ["an old car", "[əʊ] – das Adjektiv entscheidet", "ein altes Auto"]
        ]
      },
      beispiele: [
        { en: "I have an appointment.", de: "Ich habe einen Termin.", ru: "У меня назначена встреча.", hinweis: "an – перед гласным звуком · einen – der Akkusativ (der Termin)" },
        { en: "I have a question.", de: "Ich habe eine Frage.", ru: "У меня вопрос.", hinweis: "a – перед согласным · die Frage → eine (не меняется)" },
        { en: "I'll be there in an hour.", de: "Ich bin in einer Stunde da.", ru: "Я буду через час.", hinweis: "h не читается → an" },
        { en: "I have a new appointment.", de: "Ich habe einen neuen Termin.", ru: "У меня новая запись.", hinweis: "new начинается с согласного → a" },
        { en: "I have one appointment today, not two.", de: "Ich habe heute nur einen Termin, nicht zwei.", ru: "Сегодня у меня одна встреча, а не две.", hinweis: "one – количество" }
      ],
      merke: "a / an = ein (ohne Kasus): an vor Vokal-LAUT (an appointment, an hour), a vor Konsonant-LAUT (a car, a university). Es zählt der Laut des NÄCHSTEN Wortes (a new appointment, an old car). one = das Zahlwort. Deutsch: Ich habe einen Termin – der Akkusativ, maskulin → einen."
    },
    {
      // 2026-11-25: mit Claude – Frage: родительный = Genitiv? творительный/предложный = Genitiv? Wie finde ich den Fall?
      id: "de-kasus-bestimmen",
      thema: "grundbegriffe",
      sprache: "de",
      datum: "2026-11-25",
      titel: "den Fall bestimmen – der Algorithmus (und warum родительный ≠ der Genitiv)",
      titel_ru: "как определить падеж в немецком предложении – алгоритм из 4 шагов",
      formel: "1) das Subjekt → der Nominativ · 2) die Präposition? → sie bestimmt den Fall · 3) keine Präposition → das Verb bestimmt (meist Akkusativ; Person = Dativ, Sache = Akkusativ) · 4) sein/werden/bleiben → der Nominativ",
      definitionen: [
        { wort: "die Rektion", de: "Die Rektion ist die Fähigkeit eines Wortes (Verb, Präposition), den Fall des abhängigen Wortes zu bestimmen: helfen regiert den Dativ, mit regiert den Dativ.", ru: "Управление: глагол или предлог «решает», в каком падеже стоит зависимое слово. helfen управляет дательным, mit – тоже дательным." }
      ],
      erklaerung: [
        "РУССКИЙ 6 → НЕМЕЦКИЙ 4. Творительный и предложный падежи в немецком НЕ превращаются в der Genitiv. Их работу делает die Präposition + der Dativ (реже der Akkusativ): ручкой → mit dem Stift; в школе → in der Schule; о фильме → über den Film. Подробно: правило «die Fälle im Vergleich».",
        "РОДИТЕЛЬНЫЙ ≠ der Genitiv. Der Genitiv отвечает только на вопрос Wessen? (чей?) – это принадлежность: das Auto des Vaters (машина отца). Остальные значения русского родительного по-немецки передаются ДРУГИМИ падежами: «нет времени» → Ich habe keine Zeit (der Akkusativ); «из дома» → aus dem Haus (der Dativ); «без друга» → ohne den Freund (der Akkusativ); «стакан воды» → ein Glas Wasser (вообще без падежа). В разговорной речи и сам Genitiv часто заменяют: das Auto von meinem Vater (von + Dativ).",
        "ПАДЕЖ ВИДЕН ПО АРТИКЛЮ. В русском падеж показывает окончание существительного (пилот, пилота, пилоту), в немецком – прежде всего артикль (der, des, dem, den). Поэтому существительное надо учить с артиклем: от рода зависит вся таблица. Только у мужского рода (das Maskulinum) Akkusativ отличается от Nominativ (der → den); у женского, среднего и множественного числа они одинаковые.",
        "ШАГ 1. Кто (что) действует? Это das Subjekt – всегда der Nominativ: Der Mann arbeitet.",
        "ШАГ 2. Есть предлог (die Präposition)? Тогда падеж решает ПРЕДЛОГ, а не русский вопрос: aus, bei, mit, nach, seit, von, zu → der Dativ; durch, für, gegen, ohne, um → der Akkusativ; die Wechselpräposition (in, an, auf, über, unter, vor, hinter, neben, zwischen): Wo? → Dativ, Wohin? → Akkusativ; wegen, trotz, während, statt → der Genitiv. Подробно: правило «die Präposition bestimmt den Kasus». А сам предлог у многих глаголов задаёт ГЛАГОЛ (warten auf, denken an) – см. правило «das Verb mit fester Präposition».",
        "ШАГ 3. Предлога нет? Тогда падеж решает ГЛАГОЛ (die Rektion). Большинство глаголов – der Akkusativ: Ich sehe den Mann. Небольшая группа – der Dativ: helfen, danken, gefallen, gehören, antworten, folgen, gratulieren. Если дополнений два: кому (обычно человек) → der Dativ, что (обычно вещь) → der Akkusativ: Ich gebe dem Sohn das Buch.",
        "ШАГ 4. Глаголы sein, werden, bleiben, heißen – «знак равенства»: справа тоже der Nominativ. «Он был учителем» → Er war Lehrer (не творительный!). Подробно: der Gleichsetzungsnominativ.",
        "ЛОВУШКИ: падеж в русском и немецком НЕ совпадает. благодарю тебя (вин.) → Ich danke dir (Dativ); звоню тебе (дат.) → Ich rufe dich an (Akkusativ); думаю о тебе (предл.) → Ich denke an dich (an + Akkusativ); жду автобус(а) → Ich warte auf den Bus (auf + Akkusativ). Такие глаголы учат сразу с падежом: danken + Dativ, anrufen + Akkusativ (an – приставка, не предлог!), denken an + Akkusativ, warten auf + Akkusativ.",
        "БОНУС: nach Hause, zu Hause. nach и zu требуют Dativ, а -e в слове Hause – старое окончание дательного падежа (dem Hause). Сегодня оно сохранилось почти только в этих выражениях."
      ],
      tabelle: {
        kopf: ["der Kasus · вопрос", "das Maskulinum", "das Femininum", "das Neutrum", "der Plural", "русский"],
        sprechen: 1,
        sprache: "de",
        zeilen: [
          ["der Nominativ · Wer? Was?", "der Mann · ein Mann", "die Frau · eine Frau", "das Kind · ein Kind", "die Kinder", "именительный (кто? что?)"],
          ["der Genitiv · Wessen?", "des Mannes · eines Mannes", "der Frau · einer Frau", "des Kindes · eines Kindes", "der Kinder", "только «чей?» (не весь родительный)"],
          ["der Dativ · Wem?", "dem Mann · einem Mann", "der Frau · einer Frau", "dem Kind · einem Kind", "den Kindern (+n)", "дательный (кому? чему?)"],
          ["der Akkusativ · Wen? Was?", "den Mann · einen Mann", "die Frau · eine Frau", "das Kind · ein Kind", "die Kinder", "винительный (кого? что?)"],
          ["— (kein eigener Fall)", "mit dem Mann", "mit der Frau", "mit dem Kind", "mit den Kindern", "творительный → mit + Dativ"],
          ["— (kein eigener Fall)", "über den Mann · im Haus", "in der Schule", "über das Kind", "über die Kinder", "предложный → Präposition + Dativ/Akk."]
        ]
      },
      beispiele: [
        { de: "Das ist das Auto meines Vaters.", en: "This is my father's car.", ru: "Это машина моего отца.", hinweis: "Wessen? → der Genitiv (разговорно: von meinem Vater)" },
        { de: "Ich habe keine Zeit.", en: "I have no time.", ru: "У меня нет времени.", hinweis: "родительный по-русски → der Akkusativ (haben + Akk.)" },
        { de: "Ich gebe dem Sohn das Buch.", en: "I give my son the book.", ru: "Я даю сыну книгу.", hinweis: "Wem? → Dativ · Was? → Akkusativ" },
        { de: "Ich danke dir.", en: "Thank you.", ru: "Я благодарю тебя.", hinweis: "danken + Dativ (по-русски винительный!)" },
        { de: "Ich rufe dich morgen an.", en: "I'll call you tomorrow.", ru: "Я позвоню тебе завтра.", hinweis: "anrufen + Akkusativ (по-русски дательный!)" },
        { de: "Ich denke an dich.", en: "I'm thinking of you.", ru: "Я думаю о тебе.", hinweis: "предложный → an + Akkusativ" },
        { de: "Ich gehe nach Hause.", en: "I'm going home.", ru: "Я иду домой.", hinweis: "nach + Dativ · Hause = старая форма Dativ" }
      ],
      merke: "Падеж определяют по порядку: Subjekt → Nominativ · есть Präposition → решает предлог · нет предлога → решает Verb (обычно Akkusativ; кому = Dativ) · sein/werden/bleiben → Nominativ. Родительный ≠ Genitiv (Genitiv = только «чей?»). Творительный и предложный → Präposition + Dativ/Akkusativ, НЕ Genitiv."
    },
    {
      // 2026-11-25: mit Claude – Frage: bestimmt das Verb die Präposition? Wie heißen solche Verben? Ist „anrufen“ so ein Verb?
      id: "de-verb-mit-praeposition",
      thema: "verb",
      sprache: "de",
      datum: "2026-11-25",
      titel: "das Verb mit fester Präposition (warten auf + Akk.) – und warum anrufen KEIN solches Verb ist",
      titel_ru: "глаголы с управлением (с постоянным предлогом) и отделяемые глаголы – не путать",
      formel: "das Verb → die Präposition → der Kasus → der Artikel · warten → auf → Akkusativ → auf den Bus · ABER anrufen: an = die Vorsilbe (trennbar), kein Präposition → Akkusativ direkt: Ich rufe dich an",
      definitionen: [
        { wort: "das Verb mit fester Präposition (das präpositionale Verb)", de: "Ein Verb, das immer mit derselben Präposition steht: warten auf, denken an, sich freuen über, sich interessieren für. Die Präposition gehört zum Verb und muss mit ihm gelernt werden.", ru: "Глагол с постоянным (управляемым) предлогом: глагол всегда требует один и тот же предлог, а предлог требует свой падеж. Учат как одно целое: warten auf + Akkusativ." },
        { wort: "das Präpositionalobjekt", de: "Das Objekt, das mit der festen Präposition des Verbs angeschlossen wird: Ich warte auf den Bus. (Worauf warte ich? – auf den Bus)", ru: "Предложное дополнение: дополнение, которое присоединяется через постоянный предлог глагола. Вопрос строится из wo(r) + предлог: Worauf? Woran? Wofür?" }
      ],
      erklaerung: [
        "ДА, ЦЕПОЧКА ИДЁТ ОТ ГЛАГОЛА. Глагол выбирает предлог, предлог выбирает падеж, падеж определяет форму артикля: warten → auf → der Akkusativ → den Bus. Ни предлог, ни падеж, ни артикль логикой не выводятся: «ждать автобус(а)» по-русски вообще без предлога. Поэтому такой глагол учат сразу целиком: warten auf + Akk.",
        "УТОЧНЕНИЕ К АЛГОРИТМУ «den Fall bestimmen». Шаг 2 (предлог решает падеж) работает всегда. Но откуда взялся сам предлог? Если это место или время (in der Schule, nach dem Essen), предлог выбирают по смыслу. Если это das Verb mit fester Präposition, предлог задаёт глагол.",
        "КАК ЭТО НАЗЫВАЕТСЯ. das Verb mit fester Präposition = das präpositionale Verb = das Präpositionalverb (глагол с управлением / с постоянным предлогом). Дополнение после такого предлога называется das Präpositionalobjekt (предложное дополнение). В учебниках есть списки «Verben mit Präpositionen» – их учат как слова.",
        "ЧАСТЫЕ ГЛАГОЛЫ. + der Akkusativ: warten auf, denken an, sich freuen auf (на будущее) / über (о прошедшем), sich interessieren für, sich kümmern um, sich erinnern an, sprechen über. + der Dativ: teilnehmen an, sich fürchten vor, fragen nach, träumen von, sprechen mit, Angst haben vor.",
        "ВОПРОС ЗАДАЮТ ЧЕРЕЗ wo(r) + ПРЕДЛОГ: Worauf wartest du? – Auf den Bus. Woran denkst du? – An den Urlaub. О людях – предлог + wen/wem: Auf wen wartest du? – Auf meinen Sohn. Ответ без повторения: Ich warte darauf (da(r) + предлог).",
        "ВНИМАНИЕ: anrufen – НЕ такой глагол! В «Ich rufe dich an» слово an не предлог, а отделяемая приставка (die trennbare Vorsilbe) глагола anrufen. В предложении приставка уходит в конец: an|rufen → Ich rufe … an. Предлога в предложении нет, поэтому падеж решает сам глагол: anrufen + der Akkusativ (wen? – dich). Отсюда правильно Ich rufe DICH an, а «Ich rufe dir an» – ошибка: по-русски «звоню тебе» (дательный), и эта русская привычка тянет к dir.",
        "ЭТО НЕ ПРЯМОЕ ДОПОЛНЕНИЕ. В «Ich warte auf meinen Sohn» падеж – der Akkusativ, но meinen Sohn – не прямое дополнение (das Akkusativobjekt), а das Präpositionalobjekt. Akkusativ здесь требует предлог auf (вместе с глаголом warten), а не сам глагол. Сравните: Ich sehe meinen Sohn – прямое дополнение, Akkusativ без предлога (sehen + Akk.).",
        "КАК ОТЛИЧИТЬ. Приставка (die Vorsilbe) стоит в конце предложения одна, после неё ничего нет: Ich rufe dich an. Ich stehe früh auf. Предлог (die Präposition) стоит перед своим существительным или местоимением: Ich denke an dich. Ich warte auf den Bus. В словаре: anrufen – одно слово; denken an – два слова.",
        "АНГЛИЙСКИЙ. Там тоже есть глаголы с постоянным предлогом (prepositional verbs): wait for, think of / about, look at, listen to. Их тоже учат целиком: Ich warte auf den Bus – I'm waiting for the bus (не on!)."
      ],
      tabelle: {
        kopf: ["das Verb + die Präposition + der Kasus", "das Beispiel", "по-русски", "English"],
        sprechen: 1,
        sprache: "de",
        zeilen: [
          ["warten auf + Akkusativ", "Ich warte auf den Bus.", "Я жду автобус.", "wait for"],
          ["denken an + Akkusativ", "Ich denke an dich.", "Я думаю о тебе.", "think of"],
          ["sich freuen auf + Akkusativ", "Ich freue mich auf den Urlaub.", "Я жду отпуска с радостью.", "look forward to"],
          ["sich interessieren für + Akkusativ", "Ich interessiere mich für Mathematik.", "Я интересуюсь математикой.", "be interested in"],
          ["sich kümmern um + Akkusativ", "Ich kümmere mich um den Garten.", "Я забочусь о саде.", "take care of"],
          ["teilnehmen an + Dativ", "Ich nehme an dem Kurs teil.", "Я участвую в курсе.", "take part in"],
          ["Angst haben vor + Dativ", "Er hat Angst vor dem Hund.", "Он боится собаки.", "be afraid of"],
          ["anrufen + Akkusativ (KEINE Präposition!)", "Ich rufe dich an.", "Я звоню тебе.", "call (somebody)"]
        ]
      },
      beispiele: [
        { de: "Ich warte auf den Bus.", en: "I'm waiting for the bus.", ru: "Я жду автобус.", hinweis: "warten → auf → Akkusativ → den" },
        { de: "Worauf wartest du? – Darauf.", en: "What are you waiting for?", ru: "Чего ты ждёшь? – Этого.", hinweis: "wo(r) + Präposition / da(r) + Präposition" },
        { de: "Ich denke an dich.", en: "I'm thinking of you.", ru: "Я думаю о тебе.", hinweis: "an = die Präposition (стоит перед dich)" },
        { de: "Ich rufe dich morgen an.", en: "I'll call you tomorrow.", ru: "Я позвоню тебе завтра.", hinweis: "an = die Vorsilbe (в конце) · anrufen + Akk. → dich, не dir" }
      ],
      merke: "das Verb → die Präposition → der Kasus → der Artikel: warten auf + Akk. учить целиком. anrufen: an – приставка (в конце предложения), не предлог → Ich rufe DICH an (Akkusativ)."
    },
    {
      // 2026-11-25: mit Claude – Frage: „Ich gehe wohin? → also Dativ?“ – der Denkweg Wohin? / Wo? → die Präposition → der Kasus
      id: "de-wohin-wo-denkweg",
      thema: "praeposition",
      sprache: "de",
      datum: "2026-11-25",
      titel: "der Denkweg: Wohin? oder Wo? → welche Präposition? → welcher Kasus?",
      titel_ru: "цепочка вопросов к себе: куда или где? → какой предлог? → какой падеж?",
      formel: "1) Wohin? / Wo? / Woher? · 2) die Präposition wählen · 3) aus, bei, mit, nach, seit, von, zu → IMMER Dativ · Wechselpräposition: Wohin? → Akkusativ, Wo? → Dativ · 4) der Artikel",
      erklaerung: [
        "ИДЕЯ ВЕРНАЯ: задавать себе вопросы по порядку. Но вывод «gehen + Wohin? → Dativ» неверный. Вопрос Wohin? сам по себе падеж НЕ определяет. Падеж определяет ПРЕДЛОГ, а вопрос Wohin?/Wo? нужен только для предлогов двойного управления (die Wechselpräposition).",
        "ШАГ 1. Движение или состояние? Wohin? (куда?) – движение, направление, изменение места: gehen, fahren, legen, stellen, setzen, hängen (повесить). Wo? (где?) – состояние, место: sein, wohnen, liegen, stehen, sitzen, hängen (висеть). Woher? (откуда?) – исходная точка: kommen aus, kommen von.",
        "ШАГ 2. Какой предлог? Его выбирают по цели: город или страна без артикля → nach (nach Berlin); к человеку или в учреждение → zu (zum Arzt, zur Arbeit); внутрь помещения или пространства → in (in die Stadt, ins Bett); на горизонтальную поверхность → auf (auf den Tisch); на вертикальную → an (an die Wand). Устойчивые выражения учат целиком: nach Hause (куда?) / zu Hause (где?), auf die Toilette.",
        "ШАГ 3. Какой падеж? Его задаёт предлог. aus, bei, mit, nach, seit, von, zu → ВСЕГДА der Dativ, даже при Wohin? Поэтому nach Hause и zum Arzt стоят в Dativ не из-за вопроса, а из-за предлогов nach и zu. durch, für, gegen, ohne, um → всегда der Akkusativ. И только у Wechselpräposition (in, an, auf, über, unter, vor, hinter, neben, zwischen) вопрос решает: Wohin? → der Akkusativ, Wo? → der Dativ.",
        "ШАГ 4. Артикль: по роду и падежу (der Park → Akkusativ den Park → in den Park; Dativ dem Park → im Park).",
        "ПРОВЕРКА НА ТРЁХ ПРИМЕРАХ С ОДНИМ И ТЕМ ЖЕ Wohin? Ich gehe in die Stadt → in = Wechselpräposition + Wohin? → Akkusativ. Ich gehe zum Arzt → zu = всегда Dativ. Ich gehe nach Hause → nach = всегда Dativ. Вопрос одинаковый, а падежи разные, значит, решает предлог."
      ],
      tabelle: {
        kopf: ["die Frage", "die Präposition", "der Kasus – warum?", "das Beispiel"],
        sprechen: 3,
        sprache: "de",
        zeilen: [
          ["Wohin?", "in (Wechselpräposition)", "Akkusativ – wegen Wohin?", "Ich gehe in die Stadt."],
          ["Wo?", "in (Wechselpräposition)", "Dativ – wegen Wo?", "Ich bin in der Stadt."],
          ["Wohin?", "zu", "Dativ – zu immer Dativ", "Ich gehe zum Arzt."],
          ["Wohin?", "nach", "Dativ – nach immer Dativ", "Ich gehe nach Hause."],
          ["Wo?", "zu (feste Wendung)", "Dativ – zu immer Dativ", "Ich bin zu Hause."],
          ["Woher?", "aus", "Dativ – aus immer Dativ", "Ich komme aus der Stadt."]
        ]
      },
      beispiele: [
        { de: "Ich lege das Buch auf den Tisch.", en: "I put the book on the table.", ru: "Я кладу книгу на стол.", hinweis: "legen = Wohin? · auf = Wechselpräposition → Akkusativ" },
        { de: "Das Buch liegt auf dem Tisch.", en: "The book is lying on the table.", ru: "Книга лежит на столе.", hinweis: "liegen = Wo? → Dativ" },
        { de: "Ich gehe nach Hause.", en: "I'm going home.", ru: "Я иду домой.", hinweis: "Wohin?, aber nach → immer Dativ" }
      ],
      merke: "Erst fragen: Wohin? / Wo? / Woher? → dann die Präposition wählen → die Präposition bestimmt den Kasus. Nur bei der Wechselpräposition entscheidet die Frage: Wohin? = Akkusativ, Wo? = Dativ. nach / zu → immer Dativ."
    },
    {
      // 2026-11-25: mit Claude – Frage: „Ich gehe ins Haus“ oder „Ich gehe nach Hause“? (auf der Terrasse stehen)
      id: "de-ins-haus-nach-hause",
      thema: "praeposition",
      sprache: "de",
      datum: "2026-11-25",
      titel: "ins Haus · nach Hause · zum Haus – und im Haus · zu Hause",
      titel_ru: "в дом (внутрь здания) · домой (к себе домой) · к дому (до дома)",
      formel: "das Ziel fragen: das Gebäude von innen → ins Haus (in + Akk.) · mein Zuhause (wo ich wohne) → nach Hause · bis zum Gebäude, nicht hinein → zum Haus (zu + Dat.)",
      definitionen: [
        { wort: "das Zuhause", de: "Der Ort, an dem man wohnt und lebt – nicht nur das Gebäude, sondern auch der Garten, die Terrasse, die Familie.", ru: "«Свой дом» как место, где живёшь: не только здание, но и сад, терраса, семья. Поэтому в nach Hause / zu Hause нет артикля – речь не о конкретном здании." }
      ],
      erklaerung: [
        "ВОПРОС К СЕБЕ: ЧТО МОЯ ЦЕЛЬ? Здание как помещение – или «мой дом» как место, где я живу? Это не падеж и не вопрос Wohin?, а смысл цели (das Ziel).",
        "ins Haus = in das Haus: войти ВНУТРЬ здания (hinein). Haus здесь – конкретное здание, поэтому с артиклем. Подходит для любого дома, не только своего: Der Postbote geht ins Haus. in – Wechselpräposition, Wohin? → Akkusativ (das Haus → in das → ins).",
        "nach Hause = ДОМОЙ, к себе, туда, где живу. Это устойчивое выражение (feste Wendung), без артикля, -e – старое окончание Dativ. Говорят, когда находятся ВНЕ дома: на работе, в магазине, в гостях. Войду ли я потом в само здание – неважно.",
        "zum Haus = zu dem Haus: идти К дому, ДО него, но не внутрь. Ich gehe zum Haus und warte vor der Tür.",
        "ВАШ СЛУЧАЙ – ТЕРРАСА. Вы уже дома (zu Hause), просто снаружи. Поэтому nach Hause не подходит – вы уже там. Правильно: Ich gehe ins Haus. Разговорно ещё проще: Ich gehe rein. (rein = herein/hinein, внутрь).",
        "ТО ЖЕ САМОЕ ДЛЯ Wo? im Haus = внутри здания. zu Hause = дома, у себя. В саду вы zu Hause, но НЕ im Haus. А мастер, который чинит у вас отопление, im Haus, но не zu Hause (он не у себя дома).",
        "ПРАВИЛО-ПРОВЕРКА: можно ли сказать «домой / дома» по-русски? Да → nach Hause / zu Hause. Нужно «в дом / в доме» (внутрь, внутри)? → ins Haus / im Haus."
      ],
      tabelle: {
        kopf: ["die Frage", "Deutsch", "по-русски", "was ist gemeint?"],
        sprechen: 1,
        sprache: "de",
        zeilen: [
          ["Wohin?", "Ich gehe nach Hause.", "Я иду домой.", "mein Zuhause (von draußen, von weit weg)"],
          ["Wohin?", "Ich gehe ins Haus.", "Я захожу в дом.", "hinein ins Gebäude (z. B. von der Terrasse)"],
          ["Wohin?", "Ich gehe zum Haus.", "Я иду к дому.", "bis zum Gebäude, nicht hinein"],
          ["Wo?", "Ich bin zu Hause.", "Я дома.", "bei mir (auch im Garten!)"],
          ["Wo?", "Ich bin im Haus.", "Я в доме.", "drinnen im Gebäude"],
          ["Woher?", "Ich komme aus dem Haus.", "Я выхожу из дома.", "aus dem Gebäude heraus"]
        ]
      },
      beispiele: [
        { de: "Es regnet, ich gehe ins Haus.", en: "It's raining, I'm going inside.", ru: "Дождь, я захожу в дом.", hinweis: "auf der Terrasse → ins Haus (nicht nach Hause)" },
        { de: "Nach der Arbeit fahre ich nach Hause.", en: "After work I drive home.", ru: "После работы я еду домой.", hinweis: "von außerhalb → nach Hause" },
        { de: "Ich bin zu Hause, aber im Garten.", en: "I'm at home, but in the garden.", ru: "Я дома, но в саду.", hinweis: "zu Hause ≠ im Haus" }
      ],
      merke: "домой → nach Hause · дома → zu Hause · в дом (внутрь) → ins Haus · в доме (внутри) → im Haus · к дому → zum Haus. Auf der Terrasse: Ich gehe ins Haus / Ich gehe rein."
    },
    {
      // 2026-12-03: mit Claude – Frage: „What are you doing tomorrow?“ – warum doing? Was sind does, did, doing, done, don't?
      id: "en-do-formen",
      thema: "verb",
      sprache: "en",
      datum: "2026-12-03",
      titel: "das Verb to do und seine Formen: do · does · did · doing · done · don't",
      titel_ru: "глагол to do (делать) и его формы: какая форма для чего",
      formel: "do (V1) · does (he / she / it) · did (V2, das Präteritum) · doing (V-ing, das Partizip I) · done (V3, das Partizip II) · don't = do not (die Verneinung)  ·  What are you doing tomorrow? = are + doing = Present Continuous",
      erklaerung: [
        "ПЕРЕВОД. What are you doing tomorrow? = Was machst du morgen? = Что ты делаешь (будешь делать) завтра? Дословно: «Что есть ты делающий завтра?»",
        "ПОЧЕМУ doing. Перед ним стоит are – это das Hilfsverb be. Формула: am / is / are + V-ing = das Present Continuous (die Verlaufsform). А с указанием времени в будущем (tomorrow) Present Continuous означает ДОГОВОРЁННОСТЬ, уже запланированное дело: «Какие у тебя на завтра планы?». По-немецки так же – настоящим временем: Was machst du morgen? Подробно: правила «die Endung -ing» и «die Zukunft im Englischen».",
        "ФОРМЫ ГЛАГОЛА to do (das unregelmäßige Verb). do – V1, der Infinitiv и настоящее время для I / you / we / they (I do – ich tue / mache). does [dʌz] – настоящее время только для he / she / it: к глаголу добавляется -s (-es), как he goes, she watches. did – V2, das Präteritum (Past Simple) – одна форма для всех лиц: I did, he did. doing [ˈduːɪŋ] – V-ing, das Partizip I: «делающий» – работает только с am / is / are / was / were. done [dʌn] – V3, das Partizip II: «сделано» – с have / has (I have done = ich habe gemacht). don't = do not, doesn't = does not, didn't = did not – отрицание.",
        "ДВЕ РАБОТЫ ГЛАГОЛА do. 1) das Vollverb (смысловой глагол) = tun / machen / делать: I do my homework. 2) das Hilfsverb (вспомогательный) – ничего не значит, только строит вопрос и отрицание в Present Simple и Past Simple: Do you like tea? · I don't like tea · Did you sleep? По-немецки и по-русски такого помощника нет: Magst du Tee? – Ты любишь чай?",
        "ОБА СРАЗУ. What do you do? – первое do = Hilfsverb (вопрос), второе do = Vollverb (делать). Значит: «Чем ты занимаешься? Кем работаешь?» (Was machst du beruflich?). А What are you doing? – «Что ты делаешь сейчас / в эти дни?» – здесь помощник are, а не do.",
        "КАК ЗАПОМНИТЬ. Форма зависит от того, кто стоит перед ней: am / is / are → doing · have / has → done · he / she / it (без помощника) → does · вчера / прошлое → did · отрицание → don't / doesn't / didn't + V1 (He doesn't go – не «doesn't goes»: -s уже забрал does)."
      ],
      tabelle: {
        kopf: ["English", "die Form · форма", "wann? · когда", "Deutsch", "по-русски"],
        sprechen: 0,
        zeilen: [
          ["I do", "V1 – der Infinitiv / Present Simple", "I, you, we, they", "ich tue / mache", "я делаю"],
          ["he does", "Present Simple, 3. Person (+ -s)", "he, she, it", "er tut / macht", "он делает"],
          ["I did", "V2 – das Präteritum (Past Simple)", "alle Personen, Vergangenheit", "ich tat / machte", "я делал / сделал"],
          ["I am doing", "V-ing – das Partizip I (Present Continuous)", "nach am / is / are / was / were", "ich mache gerade", "я (сейчас) делаю"],
          ["I have done", "V3 – das Partizip II (Present Perfect)", "nach have / has / had", "ich habe gemacht", "я сделал"],
          ["I don't", "do not – die Verneinung", "I, you, we, they", "ich mache nicht", "я не делаю"],
          ["he doesn't", "does not – die Verneinung", "he, she, it", "er macht nicht", "он не делает"],
          ["I didn't", "did not – die Verneinung, Vergangenheit", "alle Personen", "ich machte nicht", "я не делал"]
        ]
      },
      beispiele: [
        { en: "What are you doing tomorrow?", de: "Was machst du morgen?", ru: "Что ты делаешь завтра?", hinweis: "are + doing: geplant (Present Continuous)" },
        { en: "What are you doing?", de: "Was machst du gerade?", ru: "Что ты (сейчас) делаешь?", hinweis: "jetzt im Gang" },
        { en: "What do you do?", de: "Was machst du beruflich?", ru: "Чем ты занимаешься?", hinweis: "do (Hilfsverb) + do (Vollverb)" },
        { en: "She does her homework.", de: "Sie macht ihre Hausaufgaben.", ru: "Она делает домашнее задание.", hinweis: "she → does" },
        { en: "I did it yesterday.", de: "Ich habe es gestern gemacht.", ru: "Я сделал это вчера.", hinweis: "yesterday → did" },
        { en: "I have done it.", de: "Ich habe es gemacht.", ru: "Я это сделал (готово).", hinweis: "have → done" },
        { en: "I don't know.", de: "Ich weiß nicht.", ru: "Я не знаю.", hinweis: "don't + V1" }
      ],
      merke: "am / is / are + doing · have / has + done · he / she / it → does · gestern → did · nicht → don't / doesn't / didn't + V1. What are you doing tomorrow? = Was machst du morgen?"
    },
    {
      // 2026-12-03: mit Claude – das Zeitwort / das Tätigkeitswort; Nomen aus Verben und ihr Artikel
      id: "de-nominalisierung",
      thema: "artikel",
      sprache: "de",
      datum: "2026-12-03",
      titel: "Nomen aus Verben – die Nominalisierung (ordnen → die Ordnung, laufen → der Lauf)",
      titel_ru: "существительные от глаголов: как образуются и какой у них артикль",
      formel: "der Infinitiv → immer das (das Leben) · -ung → immer die (die Ordnung) · der Verbstamm → meistens der (der Lauf) · -er (die Person) → der (der Lehrer)",
      erklaerung: [
        "НАЗВАНИЯ ГЛАГОЛА. das Verb = das Zeitwort = das Tätigkeitswort (в начальной школе ещё das Tuwort). das Zeitwort – «слово времени»: глагол – единственная часть речи, которая изменяется по временам (die Zeitform): ich gehe – ich ging – ich bin gegangen – ich werde gehen. Это изменение называется die Konjugation. das Tätigkeitswort – «слово действия» – школьное название, но неточное: многие глаголы никакого действия не означают: sein, bleiben, schlafen, gehören. Поэтому точнее говорить das Verb или das Zeitwort. (См. также правило «die deutschen Namen der Wortarten».)",
        "БОГАЧЕ ЛИ ЯЗЫК С БОЛЬШИМ ЧИСЛОМ ГЛАГОЛОВ? Такое мнение встречается, но в лингвистике такого правила нет: глаголы трудно даже сосчитать, всё зависит от словаря. Немецкий образует массу глаголов приставками (das Präfix): stehen → verstehen, bestehen, entstehen, aufstehen, gestehen. Русский делает то же самое: писать → написать, переписать, подписать – и вдобавок различает вид глагола (делать / сделать), которого в немецком нет. Языки устроены по-разному, а не «богаче» или «беднее».",
        "ЧТО ТАКОЕ NOMINALISIERUNG. die Nominalisierung (≈ die Substantivierung) – образование существительного (das Nomen / das Substantiv) от другой части речи, чаще всего от глагола. Таких слов в немецком очень много. Главная польза: по способу образования сразу виден артикль.",
        "1) ВЕСЬ ИНФИНИТИВ → ВСЕГДА das. Берём глагол целиком и пишем с большой буквы: leben → das Leben, essen → das Essen, lernen → das Lernen, schwimmen → das Schwimmen. Означает сам процесс: Das Lernen macht Spaß. Здесь исключений нет.",
        "2) ОКОНЧАНИЕ -ung → ВСЕГДА die. Основа глагола + -ung: ordnen → die Ordnung, lösen → die Lösung, erfinden → die Erfindung, wohnen → die Wohnung, üben → die Übung. Тоже без исключений.",
        "3) ОСНОВА ГЛАГОЛА БЕЗ ОКОНЧАНИЯ → ОБЫЧНО der. laufen → der Lauf, springen → der Sprung, gehen → der Gang, schlagen → der Schlag, rufen → der Ruf, besuchen → der Besuch. Часто гласная меняется (springen → der Sprung). Исключения есть (das Spiel – от spielen).",
        "4) ОКОНЧАНИЕ -er (КТО ДЕЛАЕТ) → der. lehren → der Lehrer, fahren → der Fahrer, backen → der Bäcker. Женщина: + -in → die Lehrerin, die Fahrerin. Так же и предметы-«делатели»: der Rechner (от rechnen), der Wecker (от wecken)."
      ],
      tabelle: {
        kopf: ["das Verb", "das Nomen", "die Regel · правило", "по-русски"],
        sprechen: false,
        zeilen: [
          ["leben", "das Leben", "der Infinitiv → immer das", "жизнь"],
          ["lernen", "das Lernen", "der Infinitiv → immer das", "учёба, процесс учения"],
          ["ordnen", "die Ordnung", "-ung → immer die", "порядок"],
          ["lösen", "die Lösung", "-ung → immer die", "решение"],
          ["erfinden", "die Erfindung", "-ung → immer die", "изобретение"],
          ["laufen", "der Lauf", "der Stamm → meistens der", "бег"],
          ["springen", "der Sprung", "der Stamm → meistens der", "прыжок"],
          ["lehren", "der Lehrer", "-er (die Person) → der", "учитель"],
          ["wecken", "der Wecker", "-er (das Gerät) → der", "будильник"]
        ]
      },
      beispiele: [
        { de: "Das Lernen macht mir Spaß.", en: "I enjoy learning.", ru: "Учиться мне нравится.", hinweis: "lernen → das Lernen (der Infinitiv → das)" },
        { de: "In der Garage herrscht Ordnung.", en: "The garage is tidy.", ru: "В гараже порядок.", hinweis: "ordnen → die Ordnung (-ung → die)" },
        { de: "Der Sprung war weit.", en: "The jump was long.", ru: "Прыжок был далёким.", hinweis: "springen → der Sprung (der Stamm → der)" },
        { de: "Der Lehrer erklärt die Lösung.", en: "The teacher explains the solution.", ru: "Учитель объясняет решение.", hinweis: "lehren → der Lehrer · lösen → die Lösung" }
      ],
      merke: "Verb ganz → das (das Leben) · -ung → die (die Ordnung) · nur der Stamm → meistens der (der Lauf) · -er → der (der Lehrer). das Verb = das Zeitwort ≈ das Tätigkeitswort ≈ das Tuwort"
    },
    {
      // 2026-12-08: mit Claude – Frage: warum „it hurts“ und nicht „it is hurts“? (SprachBox: es tut weh)
      id: "en-it-hurts",
      thema: "verb",
      sprache: "en",
      datum: "2026-12-08",
      titel: "it hurts – es tut weh: das Vollverb braucht kein is (falsch: it is hurts)",
      titel_ru: "it hurts – болит: смысловому глаголу связка is не нужна",
      formel: "das Subjekt + das Vollverb (+ -s bei he / she / it): it hurts  ·  is + das Adjektiv: it is painful  ·  is + -ing: it is hurting  ·  NIE: it is hurts",
      erklaerung: [
        "ПЕРЕВОД. it hurts = es tut weh = болит (оно болит). My back hurts = Mir tut der Rücken weh = У меня болит спина.",
        "ГЛАВНОЕ ПРАВИЛО. hurt – das Vollverb (смысловой глагол), так же как русское «болеть». Он сам по себе является сказуемым (das Prädikat). Связка is ему не нужна. В простом предложении одно finite Verb (личная форма глагола): либо is, либо hurts – но не оба сразу. «it is hurts» – это два спрягаемых глагола подряд, такая же ошибка, как по-немецки «es ist tut weh» или по-русски «оно есть болит».",
        "ОКОНЧАНИЕ -s. В it hurts буква -s – окончание 3-го лица единственного числа (he / she / it) во времени Present Simple: I hurt, you hurt, but it hurts. Это та же работа, что -t в немецком: es tu-t weh. Не путать с 's = is: it's cold = it is cold.",
        "КОГДА is НУЖЕН. 1) to be как das Kopulaverb (связка): если сказуемое – не глагол, а das Adjektiv или das Nomen (das Prädikativ): it is painful = es ist schmerzhaft, I am tired = ich bin müde. 2) to be как das Hilfsverb в Present Progressive: it is hurting = es tut (gerade) weh – но тогда hurts превращается в hurting (das Partizip I). 3) to be в Passiv: I was hurt = ich wurde verletzt – с das Partizip II.",
        "ПОЧЕМУ ХОЧЕТСЯ СКАЗАТЬ is. а) В английском очень часто звучит it is / it's: it is cold, it is late, it is nice – но там после is стоит das Adjektiv. Мозг запоминает «it is» как один блок. б) В русском в настоящем времени связки «есть» нет вообще, поэтому учат: «в английском обязательно to be». Это правило касается только прилагательного и существительного (я устал → I am tired), а не глагола (болит → it hurts).",
        "А ЧТО В НЕМЕЦКОМ? Английский – германский язык, и здесь он устроен так же, как немецкий: das Subjekt + das Verb, никакой связки: es tut weh, es regnet, er schläft = it hurts, it rains, he sleeps. Разница только в том, что немецкий выражает «болеть» двумя частями: tun + weh – это das trennbare Verb wehtun (weh – die Verbpartikel, старое слово «больно»). Буквально: «оно делает больно». Английский берёт один глагол hurt, как русский «болеть». Ближе всего по форме немецкое es schmerzt = it hurts.",
        "ФОРМЫ И ЗНАЧЕНИЯ hurt. hurt – hurt – hurt: das unregelmäßige Verb, все три формы одинаковые (как cut, put). 1) болеть: My head hurts. 2) поранить, сделать больно: I hurt my hand = Ich habe mir die Hand verletzt. 3) обидеть: You hurt me = Du hast mich verletzt. Вопрос и отрицание – через does / doesn't, и тогда hurt без -s: Does it hurt? It doesn't hurt. (См. правила «das Verb to be» и «das Verb to do und seine Formen».)"
      ],
      tabelle: {
        kopf: ["English", "Deutsch", "по-русски", "was ist das Prädikat? · что сказуемое?"],
        sprechen: 0,
        zeilen: [
          ["It hurts.", "Es tut weh.", "Болит.", "das Vollverb hurt + -s"],
          ["It is painful.", "Es ist schmerzhaft.", "Это больно.", "is (das Kopulaverb) + das Adjektiv"],
          ["It is hurting.", "Es tut gerade weh.", "Сейчас болит.", "is (das Hilfsverb) + das Partizip I (-ing)"],
          ["Does it hurt?", "Tut es weh?", "Болит?", "does + hurt (ohne -s)"],
          ["✗ It is hurts.", "✗ Es ist tut weh.", "✗ Оно есть болит.", "zwei finite Verben – falsch · два глагола – ошибка"]
        ]
      },
      beispiele: [
        { en: "It hurts.", de: "Es tut weh.", ru: "Болит.", hinweis: "das Vollverb – kein is" },
        { en: "My back hurts.", de: "Mir tut der Rücken weh.", ru: "У меня болит спина.", hinweis: "my back = das Subjekt; der Rücken" },
        { en: "Does it hurt?", de: "Tut es weh?", ru: "Болит?", hinweis: "does + hurt ohne -s" },
        { en: "It doesn't hurt.", de: "Es tut nicht weh.", ru: "Не болит.", hinweis: "doesn't + hurt ohne -s" },
        { en: "It is painful.", de: "Es ist schmerzhaft.", ru: "Это больно.", hinweis: "is + das Adjektiv" },
        { en: "My head is hurting.", de: "Mein Kopf tut gerade weh.", ru: "У меня сейчас болит голова.", hinweis: "Present Progressive: is + -ing; der Kopf" },
        { en: "I hurt my hand.", de: "Ich habe mir die Hand verletzt.", ru: "Я поранил руку.", hinweis: "Past Simple: hurt – hurt – hurt; die Hand" }
      ],
      merke: "it hurts = es tut weh: hurt ist das Vollverb → kein is! is nur vor dem Adjektiv (it is painful) oder vor -ing (it is hurting). Ein Satz – ein finites Verb: it is hurts ✗"
    },
    {
      // 2026-12-09: mit Claude – Anlass: vorhaben („Was hast du vor?“), angeben, vergeben, abgeben
      id: "de-vorsilben-sinn",
      thema: "verb",
      sprache: "de",
      datum: "2026-12-09",
      titel: "ein Verb – viele Vorsilben: geben, angeben, abgeben, vergeben … und haben → vorhaben",
      titel_ru: "один глагол – много приставок: как приставка меняет смысл (и почему всё путается)",
      formel: "die Vorsilbe + das Grundverb = ein NEUES Wort: haben (иметь) → vorhaben (намереваться) · betont = trennbar (ANgeben → gab … an), unbetont = untrennbar (verGEben → vergab)",
      erklaerung: [
        "ПОЧЕМУ ПУТАЕТСЯ. Немецкий строит десятки глаголов из одного корня: geben → angeben, abgeben, aufgeben, ausgeben, vergeben … Смысл нового слова часто НЕ складывается из частей: vergeben – не «раздать», а «простить». Поэтому каждый глагол с приставкой (das Präfixverb / das Partikelverb) надо учить как отдельное слово – как в русском: «дать», «сдать», «предать», «издать» – тоже совсем разные слова.",
        "КАК УЗНАТЬ: ОТДЕЛЯЕТСЯ ИЛИ НЕТ. 1) По ударению: ударная приставка отделяется (das trennbare Verb): ANgeben → Er gibt immer an. Безударная – нет (das untrennbare Verb): verGEben → Ich vergebe dir. 2) По самой приставке: be-, ge-, er-, ver-, zer-, ent-, emp-, miss- – НИКОГДА не отделяются; an-, ab-, auf-, aus-, ein-, mit-, nach-, vor-, zu-, weg-, zurück- – ВСЕГДА отделяются.",
        "ПРИСТАВКА УХОДИТ В КОНЕЦ. У отделяемого глагола личная форма (das finite Verb) стоит на 2-м месте, а приставка – в самом конце предложения. Вместе они образуют рамку – die Satzklammer: Was HAST du heute Abend VOR? Поэтому совет: слушая или читая, всегда ждите конца предложения – там может стоять приставка, которая меняет весь смысл. «Was hast du …» – ещё не понятно; «… vor?» – «что ты собираешься делать?».",
        "PARTIZIP II И zu. Отделяемый: ge- и zu встают ВНУТРЬ: angegeben, vorgehabt; anzugeben, vorzuhaben. Неотделяемый: без ge-, zu стоит отдельно: vergeben (Partizip II = как инфинитив!), zu vergeben.",
        "ДВУЛИКИЕ ПРИСТАВКИ. über-, um-, durch-, unter-, wieder- бывают и такими, и такими – и смысл тогда разный: UMfahren (отделяемый) = сбить машиной: Er fährt den Baum um. – umFAHren (неотделяемый) = объехать: Er umfährt den Stau. Ударение решает всё.",
        "АНГЛИЙСКАЯ ПАРАЛЛЕЛЬ. В английском то же самое делают фразовые глаголы (das Phrasal Verb): aufgeben = give up, nachgeben = give in, zurückgeben = give back, ausgeben ≈ spend. Немецкое vor-haben ≈ английское to have in mind / to plan. (См. правило «das Phrasal Verb».)"
      ],
      tabellen: [
      {
        titel: "die Familie „geben“ / семья глагола geben",
        kopf: ["das Verb", "trennbar?", "по-русски", "das Beispiel"],
        sprechen: 3,
        zeilen: [
          ["geben", "–", "давать", "Gib mir bitte das Brot."],
          ["angeben", "ja: ANgeben", "1) хвастаться 2) указывать (данные)", "Er gibt mit seinem Auto an. · Geben Sie Ihren Namen an."],
          ["abgeben", "ja: ABgeben", "сдавать, отдавать", "Ich gebe die Hausaufgaben ab."],
          ["aufgeben", "ja: AUFgeben", "1) сдаваться, бросать 2) отправлять (посылку)", "Gib nicht auf! · Ich gebe das Paket auf."],
          ["ausgeben", "ja: AUSgeben", "тратить (деньги)", "Wir geben zu viel Geld aus."],
          ["eingeben", "ja: EINgeben", "вводить (ПИН, текст)", "Bitte geben Sie die PIN ein."],
          ["nachgeben", "ja: NACHgeben", "уступать", "Der Klügere gibt nach."],
          ["zugeben", "ja: ZUgeben", "признавать (вину)", "Er gibt seinen Fehler zu."],
          ["vergeben", "nein: verGEben", "1) прощать 2) присуждать", "Ich vergebe dir. · Der Preis wird vergeben."],
          ["ergeben", "nein: erGEben", "давать в итоге; sich ergeben – сдаться", "Zwei mal drei ergibt sechs."],
          ["umgeben", "nein: umGEben", "окружать", "Das Haus ist von Bäumen umgeben."]
        ]
      },
      {
        titel: "die Familie „haben“ / семья глагола haben",
        kopf: ["das Verb", "trennbar?", "по-русски", "das Beispiel"],
        sprechen: 3,
        zeilen: [
          ["haben", "–", "иметь", "Ich habe ein Auto."],
          ["vorhaben", "ja: VORhaben", "намереваться, собираться", "Was hast du heute vor?"],
          ["anhaben", "ja: ANhaben", "быть одетым во что-то", "Was hast du heute an?"],
          ["aufhaben", "ja: AUFhaben", "1) быть открытым (магазин) 2) задано на дом", "Hat die Apotheke noch auf? · Was habt ihr heute auf?"],
          ["dabeihaben", "ja: daBEIhaben", "иметь при себе", "Hast du deinen Ausweis dabei?"]
        ]
      }
      ],
      beispiele: [
        { de: "Was hast du heute Abend vor?", en: "What are you doing tonight? / What are you up to?", ru: "Что ты собираешься делать вечером?", hinweis: "hast … vor = die Satzklammer" },
        { de: "Ich habe vor, morgen nach Krefeld zu fahren.", en: "I plan to go to Krefeld tomorrow.", ru: "Я собираюсь завтра поехать в Крефельд.", hinweis: "vorhaben + zu + der Infinitiv" },
        { de: "Er gibt immer mit seinem Auto an.", en: "He always shows off his car.", ru: "Он всегда хвастается своей машиной.", hinweis: "angeben (trennbar): an ans Ende" },
        { de: "Ich habe dir schon lange vergeben.", en: "I forgave you long ago.", ru: "Я давно тебя простил.", hinweis: "vergeben (untrennbar): kein ge-" }
      ],
      merke: "Präfixverb = neues Wort → als Ganzes lernen · betonte Vorsilbe (an, ab, auf, vor …) → ans Satzende: Was hast du vor? · be-, ver-, er-, ent- … → bleibt dran, kein ge- · beim Zuhören immer auf das Satzende warten!"
    }
    ,{
      // 2026-12-09: mit Claude – Anlass: „obwohl ich habe gearbeitet“ ✗, „alles, was habe ich falsch gesagt“ ✗, deswegen/deshalb
      id: "de-nebensatz-relativsatz-deshalb",
      thema: "satz",
      sprache: "de",
      datum: "2026-12-09",
      titel: "der Nebensatz und der Relativsatz (das Verb am Ende) – und deshalb / deswegen (das Verb an 2. Stelle)",
      titel_ru: "придаточное и определительное придаточное (глагол в конце) – и deshalb / deswegen (глагол на 2-м месте)",
      formel: "weil / obwohl / dass / wenn / ob … → das finite Verb ans ENDE: …, obwohl ich mit dem Kopf gearbeitet HABE · deshalb / deswegen → das finite Verb an 2. Stelle: Deshalb MÖCHTE ich …",
      erklaerung: [
        "ОБЩЕЕ ПОНЯТИЕ. der Nebensatz (придаточное предложение) – это предложение, которое само по себе не стоит, а «висит» на главном (der Hauptsatz). Главный признак немецкого придаточного: личная форма глагола (das finite Verb) стоит В САМОМ КОНЦЕ. Это называется die Verbletztstellung. Придаточное всегда отделяется запятой (das Komma). ✗ …, obwohl ich habe mein ganzes Leben gearbeitet. ✓ …, obwohl ich mein ganzes Leben lang gearbeitet habe.",
        "der Relativsatz – это НЕ что-то другое, а ОДИН ИЗ ВИДОВ придаточного (der Nebensatz). Значит, и в нём глагол в конце. Разница только в том, ЧЕМ он начинается и К ЧЕМУ относится. По-русски: das Relativpronomen = «который / что». Relativsatz поясняет слово перед ним – das Bezugswort: der Mann, DER dort steht (der Mann = das Bezugswort) · das Auto, DAS ich gekauft habe · alles, WAS ich falsch gesagt habe (alles = das Bezugswort).",
        "ТРИ ГЛАВНЫХ ВИДА ПРИДАТОЧНОГО. 1) der Konjunktionalsatz – начинается с союза (die Konjunktion): weil, obwohl, dass, wenn, als, damit: …, weil ich müde bin. 2) der Relativsatz – начинается с относительного местоимения (das Relativpronomen: der, die, das, welcher; после alles, nichts, etwas, das – was): …, das ich gekauft habe. 3) der indirekte Fragesatz (косвенный вопрос) – начинается с вопросительного слова или ob: Ich weiß nicht, ob er kommt. · Sag mir, was ich falsch gesagt habe. Во всех трёх глагол – в конце.",
        "КАК РАЗЛИЧИТЬ «was». Was habe ich falsch gesagt? – обычный вопрос, глагол на 2-м месте (die Verbzweitstellung). Sag mir, was ich falsch gesagt habe. – косвенный вопрос (der indirekte Fragesatz), глагол в конце. Korrigiere alles, was ich falsch gesagt habe. – Relativsatz: «was» относится к слову alles. Для порядка слов разницы нет: в обоих придаточных глагол в конце.",
        "deshalb и deswegen – это НЕ союзы, а наречия (das Konjunktionaladverb, ср. das Umstandswort). Они стоят ВНУТРИ главного предложения и занимают 1-е место (das Vorfeld). Значит, глагол сразу за ними – на 2-м месте (die Verbzweitstellung), а подлежащее уходит за глагол: Deshalb MÖCHTE ich … · Deswegen GEHE ich … Ошибка: ✗ Deswegen ab und zu möchte ich … – на первом месте может стоять только ОДИН член предложения (das Satzglied).",
        "СРАВНЕНИЕ weil ↔ deshalb (одна мысль – два порядка слов): Ich gehe schlafen, WEIL ich müde BIN. (weil – союз → глагол в конце) · Ich bin müde, DESHALB GEHE ich schlafen. (deshalb – наречие → глагол на 2-м месте). Правило: weil = «потому что» (причина), deshalb / deswegen = «поэтому» (следствие).",
        "deshalb ИЛИ deswegen? По смыслу это одно и то же – «поэтому», оба правильны, ошибки нет. deswegen = des + wegen («из-за этого»; wegen + der Genitiv: wegen des Regens). deshalb = des + halb (старое halb/halben = «ради, по причине», ср. сегодняшнее meinethalben, krankheitshalber). Оттенок: deswegen чуть разговорнее и чаще звучит в устной речи; deshalb нейтральнее, чаще в письменной. Синонимы: darum, daher (daher – чуть более книжное, «отсюда»). Можно спокойно говорить deswegen – только с глаголом сразу после него."
      ],
      tabelle: {
        kopf: ["Art · вид", "das Einleitewort · чем начинается", "das Beispiel", "по-русски"],
        sprechen: false,
        zeilen: [
          ["der Hauptsatz", "–", "Ich habe mit dem Kopf gearbeitet.", "Я работал головой. (глагол на 2-м месте)"],
          ["der Konjunktionalsatz", "obwohl (die Konjunktion)", "…, obwohl ich mit dem Kopf gearbeitet habe.", "…, хотя я работал головой."],
          ["der Relativsatz", "was (das Relativpronomen) → alles", "Korrigiere alles, was ich falsch gesagt habe.", "Исправь всё, что я сказал неправильно."],
          ["der Relativsatz", "die (das Relativpronomen) → die Garage", "Das ist die Garage, die ich nutzen möchte.", "Это гараж, который я хочу использовать."],
          ["der indirekte Fragesatz", "wie (das Fragewort)", "Ich weiß nicht, wie ich das nutzen kann.", "Я не знаю, как я могу это использовать."],
          ["der Hauptsatz + deshalb", "deshalb (das Konjunktionaladverb)", "Deshalb möchte ich ab und zu etwas mit den Händen machen.", "Поэтому я иногда хочу что-то делать руками. (глагол на 2-м месте!)"]
        ]
      },
      beispiele: [
        { de: "Ich kann handwerklich arbeiten, obwohl ich mein ganzes Leben lang mit dem Kopf gearbeitet habe.", en: "I can do manual work, although I have worked with my head all my life.", ru: "Я могу работать руками, хотя всю жизнь работал головой.", hinweis: "obwohl → habe ans Ende" },
        { de: "Deswegen möchte ich ab und zu etwas mit den Händen machen.", en: "That's why I want to do something with my hands now and then.", ru: "Поэтому я иногда хочу что-то делать руками.", hinweis: "deswegen = Position 1 → möchte = Position 2" },
        { de: "Korrigiere bitte alles, was ich falsch gesagt habe.", en: "Please correct everything I said wrong.", ru: "Исправь, пожалуйста, всё, что я сказал неправильно.", hinweis: "der Relativsatz: was → alles" },
        { de: "Ich bin müde, deshalb gehe ich schlafen.", en: "I'm tired, so I'm going to bed.", ru: "Я устал, поэтому иду спать.", hinweis: "deshalb → Verbzweitstellung" },
        { de: "Ich gehe schlafen, weil ich müde bin.", en: "I'm going to bed because I'm tired.", ru: "Я иду спать, потому что устал.", hinweis: "weil → Verbletztstellung" }
      ],
      merke: "weil, obwohl, dass, wenn, ob, was, der/die/das (который) → das Verb ans ENDE (der Nebensatz; der Relativsatz ist eine Art Nebensatz) · deshalb / deswegen / darum (поэтому) → das Verb an 2. STELLE · ¹ Gleichbedeutend: der Nebensatz = der Gliedsatz ≈ придаточное; die Verbletztstellung = die Endstellung des Verbs; der Relativsatz ≈ определительное придаточное"
    },
    {
      // 2026-12-16: mit Claude – das Adjektiv nach sein (ohne Endung) und vor dem Nomen (mit Endung)
      id: "de-adjektiv-praedikativ-attributiv",
      thema: "grundbegriffe",
      sprache: "de",
      datum: "2026-12-16",
      titel: "das Adjektiv: prädikativ (Das Haus ist groß) oder attributiv (das große Haus)",
      titel_ru: "прилагательное: после sein без окончания – или перед существительным с окончанием",
      formel: "sein + Adjektiv → KEINE Endung (Das Haus ist groß.) · Artikel + Adjektiv + Nomen → MIT Endung (das große Haus, im großen Haus)",
      erklaerung: [
        "ДВА СПОСОБА УПОТРЕБИТЬ ПРИЛАГАТЕЛЬНОЕ (das Adjektiv). Одно и то же слово groß может стоять в двух местах – и от этого зависит, будет ли у него окончание.",
        "1) PRÄDIKATIV (prädikativ gebraucht – «как часть сказуемого»). После глаголов-связок sein, werden, bleiben (das Kopulaverb, глагол-связка) прилагательное стоит БЕЗ окончания: Das Haus ist groß. Ich bin müde. Er wird alt. Эта часть предложения называется das Prädikativ (именная часть сказуемого; лат. praedicare – «высказывать»). Это легко – поэтому в Satzlabor это уровень 2. Отрицание – nicht: Ich bin nicht müde.",
        "2) ATTRIBUTIV (attributiv gebraucht – «как определение»). Перед существительным прилагательное получает окончание – оно зависит от артикля, рода и падежа: das große Haus, ein großes Haus, im großen Haus, den großen Hund. Это называется die Adjektivdeklination (склонение прилагательных = изменение окончаний по падежам) – одна из самых трудных тем немецкого. Поэтому в Satzlabor она идёт только на уровне 6, когда падежи (Akkusativ, Dativ) уже знакомы. das Attribut (лат. attribuere – «придавать, приписывать») – определение.",
        "СРАВНЕНИЕ С РУССКИМ. По-русски прилагательное меняется в обоих случаях: «дом большой» / «большой дом». По-немецки после sein – никогда: Das Haus ist groß (не „großes“).",
        "СРАВНЕНИЕ С АНГЛИЙСКИМ. В английском окончаний нет вообще: The house is big. · the big house · in the big house. Здесь немецкий труднее."
      ],
      tabelle: {
        kopf: ["Gebrauch · употребление", "wo? · где стоит", "Endung? · окончание", "Beispiel"],
        sprechen: false,
        zeilen: [
          ["prädikativ (das Prädikativ)", "nach sein / werden / bleiben", "nein – нет", "Das Haus ist groß. · Ich bin müde."],
          ["attributiv (das Attribut)", "zwischen Artikel und Nomen", "ja – да (die Adjektivdeklination)", "das große Haus · im großen Haus · einen großen Hund"],
          ["adverbial", "beim Verb (Wie?)", "nein – нет", "Er fährt schnell."]
        ]
      },
      beispiele: [
        { de: "Ich bin heute nicht müde.", en: "I am not tired today.", ru: "Я сегодня не устал.", hinweis: "müde – prädikativ, ohne Endung" },
        { de: "Der alte Mann wohnt in einem kleinen Haus.", en: "The old man lives in a small house.", ru: "Старый человек живёт в маленьком доме.", hinweis: "alte, kleinen – attributiv, mit Endung" }
      ],
      merke: "Nach sein: groß. Vor dem Nomen: das große Haus. · ¹ Gleichbedeutend: prädikativ ≈ als Satzaussage (именная часть сказуемого); attributiv ≈ als Beifügung (определение); die Adjektivdeklination = die Beugung des Adjektivs (склонение прилагательных = изменение окончаний по падежам)"
    },
    {
      // 2026-12-16: mit Claude – die Reihenfolge der Angaben im Mittelfeld
      id: "de-tekamolo",
      thema: "satz",
      sprache: "de",
      datum: "2026-12-16",
      titel: "TeKaMoLo – die Reihenfolge der Angaben: wann – warum – wie – wo",
      titel_ru: "TeKaMoLo – порядок обстоятельств: когда – почему – как – где/куда",
      formel: "temporal (Wann?) → kausal (Warum?) → modal (Wie?) → lokal (Wo? Wohin?): Ich fahre heute wegen des Wetters langsam nach Hause.",
      erklaerung: [
        "ЧТО ЭТО. die Angabe (мн. die Angaben; das Adverbial) – обстоятельство: когда, почему, как, где. Если в предложении их несколько, в середине предложения (das Mittelfeld) они обычно стоят в порядке TeKaMoLo.",
        "РАСШИФРОВКА. Te = temporal (лат. tempus – «время»): Wann? Wie oft? – heute, morgen, oft. Ka = kausal (лат. causa – «причина»): Warum? – wegen des Wetters, deshalb. Mo = modal (лат. modus – «способ»): Wie? – gern, langsam, mit dem Auto. Lo = lokal (лат. locus – «место»): Wo? Wohin? Woher? – nach Hause, im Garten.",
        "ПРИМЕР ПО ШАГАМ. Ich fahre | heute (Te) | wegen des Wetters (Ka) | langsam (Mo) | nach Hause (Lo). Часто бывает только два-три обстоятельства: Ich fahre heute gern nach Hause (Te – Mo – Lo).",
        "ЭТО ПРАВИЛО-ПОДСКАЗКА, А НЕ ЗАКОН. Одно обстоятельство можно вынести на 1-е место (das Vorfeld) – тогда глагол всё равно остаётся на 2-м месте: Heute fahre ich gern nach Hause. Обстоятельство места (Wohin?) при глаголах движения почти всегда стоит в самом конце среднего поля.",
        "В АНГЛИЙСКОМ ПОРЯДОК ОБРАТНЫЙ: место – способ – время (Lo – Mo – Te): I drive home slowly today. Немецкий: Ich fahre heute langsam nach Hause."
      ],
      tabelle: {
        kopf: ["Te · temporal", "Ka · kausal", "Mo · modal", "Lo · lokal"],
        sprechen: false,
        zeilen: [
          ["Wann? Wie oft? · когда?", "Warum? · почему?", "Wie? · как?", "Wo? Wohin? · где? куда?"],
          ["heute", "wegen des Wetters", "langsam", "nach Hause"]
        ]
      },
      beispiele: [
        { de: "Ich fahre heute gern nach Hause.", en: "I'm happy to drive home today.", ru: "Я сегодня с удовольствием еду домой.", hinweis: "Te – Mo – Lo" },
        { de: "Wir arbeiten morgen wegen der Kälte nicht im Garten.", en: "Tomorrow we won't work in the garden because of the cold.", ru: "Завтра из-за холода мы не работаем в саду.", hinweis: "Te – Ka – (nicht) – Lo" }
      ],
      merke: "TeKaMoLo: wann – warum – wie – wo. · ¹ Gleichbedeutend: die Angabe ≈ das Adverbial ≈ die adverbiale Bestimmung (обстоятельство); temporal = Zeit-, kausal = Grund-, modal = Art-und-Weise-, lokal = Ortsangabe"
    },
    {
      // 2026-12-16: mit Claude – „Ich war gefahren nach Kasachstan?“ – über die Vergangenheit erzählen (der Lebenslauf)
      id: "de-vergangenheit-erzaehlen",
      thema: "verb",
      sprache: "de",
      datum: "2026-12-16",
      titel: "über die Vergangenheit erzählen: das Perfekt, „war“ und „hatte“ – das Plusquamperfekt nur selten",
      titel_ru: "как рассказывать о прошлом: Perfekt + war/hatte; Plusquamperfekt – редко",
      formel: "erzählen (im Gespräch, im Lebenslauf mündlich) = das Perfekt (ich bin gefahren, ich habe gearbeitet) + bei sein / haben / Modalverben das Präteritum (ich war, ich hatte, ich konnte)",
      erklaerung: [
        "ГЛАВНОЕ ПРАВИЛО. Рассказ о прошлом в разговоре (и устный рассказ о себе – der Lebenslauf, die Tätigkeit) строится на das Perfekt (прошедшее разговорное): Wir sind nach Kasachstan gefahren. Ich habe dort als Lehrer gearbeitet. Ich bin 30 Jahre in Deutschland gewesen – так тоже можно, но короче и естественнее: Ich war …",
        "ЧАСТОЕ ЗАБЛУЖДЕНИЕ (2026-12-18): das Perfekt НЕ значит «недавно», а das Präteritum НЕ значит «давно». Ich bin nach Hause gegangen и Ich ging nach Hause – это ОДНО И ТО ЖЕ прошлое, разница только в стиле: das Perfekt – разговорная речь (Mündlich: так рассказывают о себе), das Präteritum – письменная (Schriftlich: книги, газеты, сказки). Даже о событии 30 лет назад в разговоре говорят в Perfekt: Vor 30 Jahren bin ich nach Deutschland gekommen. Разница «недавно / с результатом» ↔ «давно, закончено» есть в АНГЛИЙСКОМ (Present Perfect ↔ Past Simple), а не в немецком. А das Plusquamperfekt – это вообще не «недавно», а «ещё раньше другого прошлого».",
        "ИСКЛЮЧЕНИЕ – sein, haben и модальные глаголы. У них в разговоре берут das Präteritum (простое прошедшее), потому что Perfekt звучит длинно: ich war (я был), ich hatte (у меня был), ich konnte (я мог), ich musste (я должен был), ich wollte (я хотел). Damals waren wir in Kasachstan. Ich hatte viel Arbeit. Ich musste früh aufstehen.",
        "ПОЭТОМУ ТРЁХ ВРЕМЁН ХВАТАЕТ: das Präsens + das Perfekt + das Futur I, и к ним маленькое добавление – war / hatte (+ модальные). В Satzlabor «ich war» открыт уже со Stufe 2 (вместе с sein + прилагательное: Ich war müde.).",
        "DAS PLUSQUAMPERFEKT (давнопрошедшее): war / hatte + das Partizip II – «ещё раньше другого прошлого события». Нужен только когда в рассказе два прошлых момента и один был раньше: Als wir nach Deutschland kamen, waren meine Eltern schon gefahren (когда мы приехали, родители уже уехали). В простом рассказе «Ich war nach Kasachstan gefahren» – ошибка по смыслу: нет второго, более позднего события. Правильно: Wir sind nach Kasachstan gefahren.",
        "ПОРЯДОК СЛОВ (die Satzklammer – рамка). das Partizip II стоит всегда в самом конце: Wir sind 1985 nach Kasachstan gefahren. Неправильно: «Wir sind gefahren nach Kasachstan».",
        "СРАВНЕНИЕ С АНГЛИЙСКИМ. I was a teacher = Ich war Lehrer – «быть» в прошлом одинаково коротко (was = war). Но дальше разница: в английском весь рассказ идёт в das Past Simple (простое прошедшее): I worked in Kazakhstan. We moved to Germany. В немецком – das Perfekt: Ich habe in Kasachstan gearbeitet. Wir sind nach Deutschland gezogen. И ещё: перед профессией в немецком артикля нет (Ich war Lehrer), в английском нужен (I was a teacher).",
        "«WIR WAREN IN KASACHSTAN» и «WIR SIND NACH KASACHSTAN GEFAHREN» – разный смысл. waren in … = мы были (находились) там – Wo? (где?). sind nach … gefahren = мы поехали туда – Wohin? (куда?)."
      ],
      tabelle: {
        kopf: ["was will ich sagen? · что хочу сказать", "richtig · правильно", "die Zeitform"],
        sprechen: [1],
        zeilen: [
          ["30 лет назад я приехал в Германию (рассказываю)", "Vor 30 Jahren bin ich nach Deutschland gekommen.", "das Perfekt – auch für „lange her“"],
          ["то же самое в книге / в газете", "Vor 30 Jahren kam er nach Deutschland.", "das Präteritum – geschrieben"],
          ["мы (тогда) поехали в Казахстан", "Wir sind nach Kasachstan gefahren.", "das Perfekt (sein + gefahren)"],
          ["тогда мы были в Казахстане", "Damals waren wir in Kasachstan.", "das Präteritum von sein"],
          ["я работал учителем", "Ich habe als Lehrer gearbeitet.", "das Perfekt (haben + gearbeitet)"],
          ["у меня было много работы", "Ich hatte viel Arbeit.", "das Präteritum von haben"],
          ["я должен был рано вставать", "Ich musste früh aufstehen.", "das Präteritum – das Modalverb"],
          ["когда мы приехали, родители уже уехали", "Als wir kamen, waren die Eltern schon gefahren.", "das Plusquamperfekt – selten"]
        ]
      },
      beispiele: [
        { de: "Wir sind nach Kasachstan gefahren.", en: "We went to Kazakhstan.", ru: "Мы поехали в Казахстан.", hinweis: "das Perfekt – Wohin? → nach" },
        { de: "Damals waren wir in Kasachstan.", en: "At that time we were in Kazakhstan.", ru: "Тогда мы были в Казахстане.", hinweis: "das Präteritum von sein – Wo? → in" },
        { de: "Ich habe dort als Lehrer gearbeitet.", en: "I worked there as a teacher.", ru: "Я работал там учителем.", hinweis: "das Perfekt" },
        { de: "Ich war Lehrer.", en: "I was a teacher.", ru: "Я был учителем.", hinweis: "das Präteritum von sein · ohne Artikel vor dem Beruf (EN: a teacher)" }
      ],
      merke: "Perfekt ≠ „neulich“, Präteritum ≠ „lange her“: gleiche Vergangenheit – Perfekt = gesprochen, Präteritum = geschrieben. Erzählen = das Perfekt + war / hatte (+ konnte, musste, wollte). Das Plusquamperfekt (war gefahren) nur für „noch früher als ein anderes Ereignis“. · ¹ Gleichbedeutend: das Perfekt ≈ die vollendete Gegenwart · das Präteritum = das Imperfekt (alter Name) ≈ die einfache Vergangenheit · das Plusquamperfekt = die Vorvergangenheit"
    },
    {
      id: "de-imperativ",
      thema: "verb",
      sprache: "de",
      datum: "2026-12-16",
      titel: "der Imperativ – die Befehlsform (Beruhig dich! · Lass mich in Ruhe!)",
      titel_ru: "повелительное наклонение: «Успокойся!», «Оставь меня!»",
      formel: "du: Verbstamm (+ -e) + … !  ·  ihr: Verb wie „ihr“ + … !  ·  Sie: Infinitiv + Sie + … !  –  das Verb steht auf Platz 1, das Subjekt fällt weg (außer bei Sie)",
      erklaerung: [
        "ЧТО ЭТО. der Imperativ (повелительное наклонение; ¹ die Befehlsform – форма приказа, der Modus – наклонение) – форма глагола для просьбы, приказа, совета. Предложение с ним – der Aufforderungssatz (побудительное предложение), в конце обычно «!». Это ТРЕТИЙ тип предложения рядом с die Behauptung (утверждение) и die Frage (вопрос).",
        "ГЛАВНОЕ ОТЛИЧИЕ ОТ ОБЫЧНОГО ПРЕДЛОЖЕНИЯ. 1) das finite Verb (спрягаемый глагол) стоит на 1-м месте. 2) das Subjekt (подлежащее) du / ihr ВЫПАДАЕТ: не «Du beruhigst dich!», а «Beruhig dich!». Только у вежливой формы Sie подлежащее остаётся: Beruhigen Sie sich!",
        "КАК СТРОИТСЯ ФОРМА ДЛЯ DU. Берём форму настоящего времени (das Präsens) для du и убираем окончание -st: du beruhigst → beruhig! · du gehst → geh! · du kommst → komm! Можно добавить -e (beruhige!, gehe!) – это книжнее; в разговоре без -e.",
        "ОСОБЫЙ СЛУЧАЙ – das starke Verb (сильный глагол; ² = unregelmäßig = irregular). Если в du-форме a → ä, то в Imperativ умлаут ПРОПАДАЕТ: du lässt → lass! · du fährst → fahr! · du schläfst → schlaf! Если e → i / ie, то i ОСТАЁТСЯ: du gibst → gib! · du nimmst → nimm! · du siehst → sieh! · du sprichst → sprich! Исключение: sein → sei! (Sei ruhig! – Будь спокоен / Тише!)",
        "ВОЗВРАТНЫЙ ГЛАГОЛ (das reflexive Verb – возвратный глагол, русское «-ся»). sich beruhigen = успокаиваться. Русское «-ся» по-немецки – отдельное слово, das Reflexivpronomen (возвратное местоимение): du → dich, ihr → euch, Sie → sich. Поэтому: Beruhig dich! · Beruhigt euch! · Beruhigen Sie sich! Без dich – ошибка.",
        "«ОСТАВЬ МЕНЯ». lassen = оставлять / позволять. Кого? – mich (das Personalpronomen im Akkusativ – личное местоимение в винительном падеже). Lass mich! звучит резко и неполно; по-немецки обычно говорят Lass mich in Ruhe! (оставь меня в покое, дословно «оставь меня в покое»). in Ruhe – устойчивое выражение (die Ruhe – покой).",
        "А «ТЫ» В «УСПОКОЙСЯ ТЫ»? Русское «ты» здесь – эмоция, не подлежащее. По-немецки эмоцию передают частицами (die Modalpartikel – модальная частица): Beruhig dich doch! (да успокойся же!) · Jetzt beruhig dich mal! (ну успокойся уже!). Можно и с du для сильного ударения: Beruhig DU dich erst mal! (ты сначала сам успокойся!) – du тогда стоит ПОСЛЕ глагола.",
        "SATZLABOR (с 16.12.2026). В «Satz bauen» с Stufe 2 в списке Satzart есть «der Imperativ» и «der Imperativ verneint» (Geh nicht!). У Wer? выбирают du, ihr или Sie; время не выбирается — у повелительного наклонения его нет. В «Satz eingeben» Satzlabor узнаёт der Imperativ, озвучивает фразу и пишет, с какой ступени она (ab Stufe …): Beruhig dich! – Stufe 2, Lass mich! – Stufe 4 (mich = Akkusativ), Gib mir das Buch! – Stufe 5 (mir = Dativ)."
      ],
      tabelle: {
        kopf: ["wem sage ich es? · кому", "По-русски", "sich beruhigen", "lassen", "English"],
        sprechen: 2,
        zeilen: [
          ["du (ты)",            "успокойся! / оставь меня!",       "Beruhig dich!",      "Lass mich in Ruhe!",       "Calm down! / Leave me alone!"],
          ["ihr (вы – несколько)", "успокойтесь! / оставьте меня!", "Beruhigt euch!",     "Lasst mich in Ruhe!",      "Calm down! / Leave me alone!"],
          ["Sie (Вы – вежливо)", "успокойтесь! / оставьте меня!",   "Beruhigen Sie sich!", "Lassen Sie mich in Ruhe!", "Calm down! / Leave me alone!"]
        ]
      },
      beispiele: [
        { de: "Beruhig dich!", en: "Calm down!", ru: "Успокойся!", hinweis: "du beruhigst → beruhig + dich (das Reflexivpronomen)" },
        { de: "Beruhig dich doch!", en: "Just calm down!", ru: "Да успокойся ты!", hinweis: "doch = эмоция, как русское «ты»" },
        { de: "Lass mich in Ruhe!", en: "Leave me alone!", ru: "Оставь меня (в покое)!", hinweis: "du lässt → lass (ä → a)" },
        { de: "Gib mir das Buch!", en: "Give me the book!", ru: "Дай мне книгу!", hinweis: "du gibst → gib (i bleibt)" },
        { de: "Sei ruhig!", en: "Be quiet!", ru: "Тише! / Успокойся!", hinweis: "sein → sei (Ausnahme)" }
      ],
      merke: "Imperativ: das Verb zuerst, du fällt weg: du beruhigst dich → Beruhig dich! · ä → a (lass, fahr), i bleibt (gib, nimm) · sich bleibt: dich / euch / sich. · ¹ der Imperativ = die Befehlsform = imperative mood ≈ der Aufforderungssatz (Satzart) · ² das starke Verb = unregelmäßig = irregular"
    },
    {
      // 2026-12-18: Stufe 1 – der Einstieg für jemanden, der gar nichts weiß
      id: "de-satz-erste-schritte",
      thema: "grundbegriffe",
      sprache: "de",
      datum: "2026-12-18",
      titel: "der erste Schritt: der Satz, das Verb, die Person, die Zeitform",
      titel_ru: "первый шаг: что такое предложение, глагол, лицо и время",
      formel: "Wer? + das Verb = der kleinste Satz: Ich gehe. · Das Verb ändert sich nach der Person (ich gehe, du gehst) und nach der Zeitform (ich gehe, ich bin gegangen, ich werde gehen).",
      erklaerung: [
        "DER SATZ (предложение). Самое маленькое немецкое предложение – это два слова: КТО? + ЧТО ДЕЛАЕТ? Ich gehe. (Я иду.) · Er arbeitet. (Он работает.) Без глагола немецкого предложения не бывает: по-русски можно сказать «Я дома», по-немецки обязательно с глаголом: Ich bin zu Hause.",
        "DAS VERB (глагол) – слово-действие: gehen (идти), arbeiten (работать), essen (есть). В словаре оно стоит в начальной форме – der Infinitiv (неопределённая форма, инфинитив); у немецкого инфинитива почти всегда окончание -en: geh-en, arbeit-en.",
        "DIE PERSON (лицо). Кто делает: ich (я), du (ты), er / sie / es (он / она / оно), wir (мы), ihr (вы – несколько), sie (они), Sie (Вы – вежливо). Под каждое лицо глагол меняет окончание: ich geh-e, du geh-st, er geh-t, wir geh-en. Это изменение называется die Konjugation (спряжение = изменение глагола по лицам и временам = die Beugung), а сам процесс – konjugieren (спрягать).",
        "DIE ZEITFORM (грамматическое время). Время показывает, КОГДА: сейчас, раньше или потом. Для начала нужны только три: das Präsens (настоящее): ich gehe · das Perfekt (прошедшее, разговорное): ich bin gegangen · das Futur I (будущее): ich werde gehen. Этого хватает почти для всего разговора. Остальные три времени (das Präteritum, das Plusquamperfekt, das Futur II) – на Stufe 9.",
        "DREI SATZARTEN (три вида предложения) – и всё это видно в таблице Петрова в Satzlabor: die Behauptung (утверждение): Ich gehe. · die Frage (вопрос): Gehst du? – глагол на первом месте · die Verneinung (отрицание): Ich gehe nicht. – nicht в конце.",
        "КАК УЧИТЬ. Не заучивать правила, а строить: в Satzlabor на Stufe 1 выберите Wer? и das Verb, потом время и вид предложения – справа сразу появится готовое предложение, его можно послушать."
      ],
      tabelle: {
        kopf: ["die Zeitform · время", "die Behauptung", "die Frage", "die Verneinung"],
        sprechen: [1, 2, 3],
        sprache: "de",
        zeilen: [
          ["das Futur I · будущее", "Ich werde gehen.", "Wirst du gehen?", "Ich werde nicht gehen."],
          ["das Präsens · настоящее", "Ich gehe.", "Gehst du?", "Ich gehe nicht."],
          ["das Perfekt · прошедшее", "Ich bin gegangen.", "Bist du gegangen?", "Ich bin nicht gegangen."]
        ]
      },
      beispiele: [
        { de: "Ich gehe.", en: "I go.", ru: "Я иду.", hinweis: "Wer? ich + das Verb gehen" },
        { de: "Er arbeitet.", en: "He works.", ru: "Он работает.", hinweis: "er → Endung -t" },
        { de: "Wir haben gegessen.", en: "We ate.", ru: "Мы поели.", hinweis: "das Perfekt: haben + gegessen" }
      ],
      merke: "Wer? + das Verb = der Satz. Das Verb passt sich der Person (ich gehe, du gehst) und der Zeitform an. Für den Anfang: nur Präsens, Perfekt, Futur I."
    },
    {
      // 2026-12-18: «Давай есть» → Lass uns essen! – Stufe 2 (zusammen mit dem Imperativ)
      id: "de-lass-uns",
      thema: "verb",
      sprache: "de",
      datum: "2026-12-18",
      titel: "Lass uns essen! – die Aufforderung an „wir“ (давай …!)",
      titel_ru: "«Давай поедим!», «Пойдём домой!» – призыв к «мы»",
      formel: "Lass uns + … + der Infinitiv am Ende!  ·  oder: das Verb (wir-Form) + wir + …!  →  Lass uns essen! = Essen wir!",
      erklaerung: [
        "ЧТО ЭТО. Русское «давай(те) …!» / «пойдём …!» – это приглашение сделать что-то вместе. По-немецки это тоже der Imperativ (повелительное наклонение; ¹ = die Aufforderung – призыв), только обращённый к «мы» (wir). Поэтому он на Stufe 2, вместе с обычным Imperativ (Komm! Sei ruhig!).",
        "ВАРИАНТ 1 – Lass uns … (разговорный, самый частый). lass – это Imperativ глагола lassen (позволять; дословно «позволь нам»), uns – «нам/нас» (das Personalpronomen im Akkusativ). Второй глагол стоит в самом конце в начальной форме – der Infinitiv: Lass uns essen! · Lass uns nach Hause gehen! Если обращаешься к нескольким – lasst uns, вежливо – lassen Sie uns.",
        "ВАРИАНТ 2 – глагол + wir. Глагол в форме для wir ставим на первое место, сразу за ним wir: Essen wir! · Gehen wir nach Hause! Это короче и чуть энергичнее. Так же работает вежливый Imperativ: Gehen Sie!",
        "ВНИМАНИЕ – ДВА ГЛАГОЛА. В варианте 1 в предложении два глагола: lass (спрягаемый, das finite Verb) – на 1-м месте, и essen (der Infinitiv) – в самом конце. Между ними – всё остальное. Это называется die Satzklammer (рамка предложения) – её подробно разбираем на Stufe 3 у модальных глаголов (ich will essen).",
        "SATZLABOR. Со Stufe 2 в списке Satzart есть «Lass uns …! – давай …! (wir)»: выберите глагол – Satzlabor соберёт Lass uns essen! и покажет разбор. Если сказать в микрофон «Давай есть» на Stufe 1, окно предложит кнопку «➜ zur Stufe 2 – Satz bauen»."
      ],
      beispiele: [
        { de: "Lass uns essen!", en: "Let's eat!", ru: "Давай поедим!", hinweis: "lass + uns + Infinitiv am Ende" },
        { de: "Essen wir!", en: "Let's eat!", ru: "Давай поедим!", hinweis: "Verb (wir-Form) + wir" },
        { de: "Lass uns nach Hause gehen!", en: "Let's go home!", ru: "Пойдём домой!", hinweis: "gehen – ganz am Ende (die Satzklammer)" },
        { de: "Gehen wir spazieren!", en: "Let's go for a walk!", ru: "Пойдём погуляем!", hinweis: "gehen + spazieren (Infinitiv)" }
      ],
      merke: "давай …! = Lass uns + Infinitiv (am Ende)! oder Verb + wir …! · Englisch genauso: Let's … (= let us). · ¹ die Aufforderung = der Imperativ der 1. Person Plural ≈ der Aufforderungssatz"
    },
    {
      // 2026-12-18: das zweite Verb – Stufe 3
      id: "de-modalverb",
      thema: "verb",
      sprache: "de",
      datum: "2026-12-18",
      titel: "das Modalverb + das zweite Verb: Ich will nach Hause gehen (die Satzklammer)",
      titel_ru: "модальный глагол + второй глагол: «Я хочу пойти домой» (рамка предложения)",
      formel: "Wer? + das Modalverb (Platz 2) + … + der Infinitiv (am Ende)  →  Ich will nach Hause gehen.",
      erklaerung: [
        "ЧТО ЭТО. das Modalverb (модальный глагол) не говорит, ЧТО делать, а КАК мы к этому относимся: хочу, могу, должен. Их шесть: wollen (хотеть), möchten (хотел бы – вежливо), können (мочь, уметь), müssen (быть должным, надо), dürfen (иметь разрешение, можно), sollen (следует, велено).",
        "ПРАВИЛО – DIE SATZKLAMMER (рамка предложения). Модальный глагол спрягается (das finite Verb) и стоит на 2-м месте. Второй глагол стоит в начальной форме (der Infinitiv) – в САМОМ КОНЦЕ. Всё остальное – между ними, как в рамке: Ich WILL heute nach Hause GEHEN. По-русски «Я хочу пойти домой» – оба глагола рядом; по-немецки их разводит рамка.",
        "ОСОБЫЕ ФОРМЫ. У модальных глаголов в ich и er/sie/es НЕТ окончания и часто меняется корень: ich will, er will · ich kann, er kann · ich muss, er muss · ich darf, er darf · ich soll, er soll · ich möchte, er möchte. (Сравните: ich gehe, er geht.)",
        "ВОПРОС И ОТРИЦАНИЕ. Вопрос: модальный глагол на 1-е место, Infinitiv – так же в конец: Willst du nach Hause gehen? Отрицание: nicht – перед Infinitiv: Ich will nicht nach Hause gehen.",
        "ПОЧЕМУ STUFE 3. Именно здесь появляется Wohin? (nach Hause, ins Kino) – и вместе с модальным глаголом получается ваше любимое предложение «Ich gehe nach Hause» в живом виде: Ich will / kann / muss nach Hause gehen.",
        "SATZLABOR. Со Stufe 3 под глаголом есть поле «das Modalverb» (wollen, möchten, können, müssen, dürfen, sollen). Или скажите в микрофон «я хочу ехать домой» – Satzlabor соберёт Ich will nach Hause fahren. Пока только в Präsens.",
        "БЛИЗКИЕ СЛУЧАИ. gehen + Infinitiv (Wir gehen essen. – Мы идём есть) и Lass uns …! (Stufe 2) строятся так же: второй глагол – в конце."
      ],
      tabelle: {
        kopf: ["das Modalverb", "по-русски", "ich / er", "Beispiel"],
        sprechen: 3,
        sprache: "de",
        zeilen: [
          ["wollen", "хотеть", "ich will · er will", "Ich will nach Hause gehen."],
          ["möchten", "хотел бы (вежливо)", "ich möchte · er möchte", "Ich möchte Kaffee trinken."],
          ["können", "мочь, уметь", "ich kann · er kann", "Ich kann schwimmen."],
          ["müssen", "быть должным, надо", "ich muss · er muss", "Ich muss arbeiten."],
          ["dürfen", "можно (разрешено)", "ich darf · er darf", "Darf ich hier parken?"],
          ["sollen", "следует, велено", "ich soll · er soll", "Du sollst warten."]
        ]
      },
      beispiele: [
        { de: "Ich will nach Hause gehen.", en: "I want to go home.", ru: "Я хочу пойти домой.", hinweis: "will (Platz 2) … gehen (am Ende)" },
        { de: "Kannst du morgen kommen?", en: "Can you come tomorrow?", ru: "Ты можешь прийти завтра?", hinweis: "Frage: das Modalverb auf Platz 1" },
        { de: "Ich muss heute nicht arbeiten.", en: "I don't have to work today.", ru: "Мне сегодня не надо работать.", hinweis: "nicht vor dem Infinitiv" }
      ],
      merke: "Das Modalverb auf Platz 2, das zweite Verb (Infinitiv) ganz am Ende – die Satzklammer: Ich will nach Hause gehen. · Englisch: kein Rahmen – I want to go home."
    }
  ],

  // ============================================================
  // 2026-12-18: die Stufen – dieselben wie im Satzlabor
  // DE: Jede Regel gehört zu einem Sprachpaar und einer Stufe.
  //     „lesen“ = ohne Stufe (das Lesen braucht man immer).
  // RU: Каждое правило – на своей ступени (как в Satzlabor).
  // ============================================================
  stufen: {
    de: [
      { nr: 1, titel: "Wer? + das Verb", ru: "кто? + глагол · 3 времени" },
      { nr: 2, titel: "sein + wie? · der Imperativ", ru: "быть + какой? · повелительное · давай…!" },
      { nr: 3, titel: "Wohin? Wo? · das Modalverb", ru: "куда? где? · хочу / могу + глагол" },
      { nr: 4, titel: "Wen? Was? – der Akkusativ", ru: "кого? что? – винительный" },
      { nr: 5, titel: "Wem? – der Dativ", ru: "кому? – дательный" },
      { nr: 6, titel: "das Adjektiv vor dem Nomen", ru: "прилагательное с окончанием" },
      { nr: 7, titel: "Wann? Wie? – TeKaMoLo", ru: "когда? как? – порядок слов" },
      { nr: 8, titel: "das Verb mit fester Präposition", ru: "глагол + предлог (warten auf)" },
      { nr: 9, titel: "alles: Präteritum, Genitiv, Nebensatz", ru: "всё остальное" }
    ],
    en: [
      { nr: 1, titel: "Who? + the verb", ru: "кто? + глагол · 3 времени" },
      { nr: 2, titel: "What? – the object · a / an", ru: "что? · артикль · going to" },
      { nr: 3, titel: "Where? When? How?", ru: "где? когда? как? · порядок слов" },
      { nr: 4, titel: "-ing · Present Perfect", ru: "длительные времена · результат" },
      { nr: 5, titel: "all", ru: "всё остальное" }
    ]
  },
  // Regel-id → [Sprachpaar, Stufe]   ("lesen" = ohne Stufe)
  zuordnung: {
    "de-satz-erste-schritte": ["de", 1], "satzart-verneinung": ["de", 1], "satzzeichen": ["de", 1], "gross-klein": ["de", 1],
    "de-sein-kopula": ["de", 2], "de-adjektiv-praedikativ-attributiv": ["de", 2], "de-imperativ": ["de", 2], "de-lass-uns": ["de", 2],
    "de-vergangenheit-erzaehlen": ["de", 2], "zeitform-zeitbezug": ["de", 2], "de-finit-infinit": ["de", 2], 
    "de-modalverb": ["de", 3], "de-wohin-wo-denkweg": ["de", 3], "de-ins-haus-nach-hause": ["de", 3], "praeposition-als-block": ["de", 3], "de-praeposition-kasus": ["de", 3],
    "de-artikel-finden": ["de", 4], "de-kasus-bestimmen": ["de", 4], "satzglieder-bausteine": ["de", 4],
    "kasus-vergleich-gleichsetzung": ["de", 5],
    "de-wortarten": ["de", 6],
    "de-tekamolo": ["de", 7], "verbzweit-de-en": ["de", 7], "de-umstandswort": ["de", 7], "de-wortart-satzglied": ["de", 7],
    "de-verb-mit-praeposition": ["de", 8], "de-verbarten": ["de", 8], "de-vorsilben-sinn": ["de", 8],
    "de-genitiv": ["de", 9], "de-nebensatz-relativsatz-deshalb": ["de", 9], "de-nominalisierung": ["de", 9], "de-wortarten-namen": ["de", 9], "de-konjugieren-deklinieren": ["de", 9],
    "en-pronomen": ["en", 1], "en-be": ["en", 1], "en-do-formen": ["en", 1], "en-past-simple": ["en", 1], "en-it-hurts": ["en", 1], "en-was-tired": ["en", 1],
    "en-a-an": ["en", 2], "en-this-that": ["en", 2], "en-nullartikel-there-is": ["en", 2], "en-zukunft-will-goingto-ing": ["en", 2], "moechte-would-like": ["en", 2],
    "vergleich-wortstellung": ["en", 3], "en-good-well": ["en", 3],
    "en-ing": ["en", 4],
    "en-phrasal-verb": ["en", 5], "en-will-would": ["en", 5],
    "de-laute": ["lesen", 0]
  }
};
