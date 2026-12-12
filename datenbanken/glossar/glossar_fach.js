// ============================================================
// Fachglossar – Mathematik und Elektrotechnik (Kurse in „die Fächer“)
// 2026-11-24 · angelegt mit Claude. Mathe-Begriffe aus dem alten Generator-Glossar übernommen.
// DE: Fachbegriffe der Kurse mit Artikel, Herkunft (meist Latein/Griechisch) und Beispiel.
// RU: Термины курсов математики и электротехники – с артиклем, происхождением, примером.
//
// Felder / поля:
//   w    – Begriff mit Artikel            fach – Mathematik | Elektrotechnik | Chemie | Technik | Ernährung | Anatomie
//   auch – gleichbedeutende Namen (z. B. das Vertauschungsgesetz)
//   her_de / erk_de – Herkunft / Erklärung auf Deutsch (2026-12-10, für den Sprach-Schalter)
//   k    – weitere Suchformen             ru   – по-русски
//   h    – Herkunft-Gruppe: lat, griech, arab, germ
//   her  – Herkunft erklärt               erk  – объяснение
//   ver  – verwandte Wörter / кальки      bsp  – [[Beispiel, Hinweis], …]
//   lek  – Link zur Lektion (relativ zu /pages/faecher/elektrotechnik/)
//   fach darf auch eine Liste sein: ["Elektrotechnik", "Chemie"] – erscheint dann in beiden Fächern
//   sag  – so spricht die deutsche Stimme das Wort (z. B. Coulomb → „Kulong“)
//   en, aus_en – englisches Wort und Aussprache (🔊 EN)
// Neue Begriffe einfach unten anhängen. Im Chat: «в фачглоссарий».
// ============================================================
window.GLOSSAR_FACH = [
 {
  "w": "die Mathematik",
  "fach": "Mathematik",
  "ru": "математика",
  "h": "griech",
  "her": "греч. mathēma «знание, наука, то, чему учатся» → «наука о знании», учение",
  "erk": "Для древних греков — просто «то, что изучают». Позже — наука о числах и формах.",
  "bsp": [
   [
    "Mathematik ist überall.",
    ""
   ]
  ],
  "aus": "ma-the-ma-TIK [matemaˈtiːk]"
 },
 {
  "w": "senkrecht / das Perpendikel",
  "fach": "Mathematik",
  "ru": "перпендикуляр",
  "h": "lat",
  "her": "лат. perpendiculum «отвес» ← per-pendere «свисать» → «отвес»",
  "erk": "Перпендикуляр — линия, как нить с грузиком (отвес), висящая к земле: под прямым углом. Немецкое senkrecht = «опущенно-прямой».",
  "ver": "Слова «маятник» (Pendel) и «подвеска» (Anhänger, pendant) — родственники pendere «висеть».",
  "bsp": [
   [
    "Die Gerade steht senkrecht auf der anderen.",
    ""
   ]
  ],
  "aus": "SENK-recht [ˈzɛŋkʁɛçt] · per-PEN-di-kel [pɛʁˈpɛndɪkl̩]"
 },
 {
  "w": "die Konstante",
  "fach": "Mathematik",
  "ru": "постоянная (константа)",
  "h": "lat",
  "her": "лат. constans ← con-stare «твёрдо стоять» → «твёрдо стоящая»",
  "erk": "Величина, которая не меняется: π, g = 9,81 м/с².",
  "ver": "«Постоянная» = «по-стоянная», стоящая на месте — калька.",
  "bsp": [
   [
    "Die Kreiszahl π ist eine Konstante.",
    ""
   ]
  ],
  "aus": "kon-STAN-te [kɔnˈstantə]"
 },
 {
  "w": "die Variable",
  "fach": "Mathematik",
  "ru": "переменная",
  "h": "lat",
  "her": "лат. variabilis ← variare «изменять» → «изменчивая»",
  "erk": "Буква вместо числа, которое может меняться: x, y.",
  "ver": "«Переменная» — калька.",
  "bsp": [
   [
    "Setze für x die Zahl 3 ein.",
    ""
   ]
  ],
  "aus": "va-ri-A-ble [vaˈʁi̯aːblə]"
 },
 {
  "w": "parallel",
  "fach": "Mathematik",
  "ru": "параллельный",
  "h": "griech",
  "her": "греч. para allēlois → «рядом друг с другом»",
  "erk": "Прямые, которые идут рядом и никогда не пересекаются.",
  "bsp": [
   [
    "Die Schienen verlaufen parallel.",
    ""
   ]
  ],
  "aus": "pa-ral-LEL [paʁaˈleːl]"
 },
 {
  "w": "die Diagonale",
  "fach": "Mathematik",
  "ru": "диагональ",
  "h": "griech",
  "her": "греч. dia «через» + gōnia «угол» → «из угла через угол»",
  "erk": "Отрезок, соединяющий два несоседних угла.",
  "ver": "gōnia «угол» — также в «три-гон-ометрия», «поли-гон» (многоугольник).",
  "bsp": [
   [
    "Ein Rechteck hat zwei Diagonalen.",
    ""
   ]
  ],
  "aus": "di-a-go-NA-le [di̯aɡoˈnaːlə]"
 },
 {
  "w": "die Kathete",
  "fach": "Mathematik",
  "ru": "катет",
  "h": "griech",
  "her": "греч. kathetos «опущенный (отвесно)» → «отвес, опущенная»",
  "erk": "Сторона прямоугольного треугольника, прилегающая к прямому углу. Один катет «опущен» на другой, как отвес.",
  "bsp": [
   [
    "a² + b² = c² – a und b sind die Katheten.",
    ""
   ]
  ],
  "aus": "ka-THE-te [kaˈteːtə]"
 },
 {
  "w": "die Hypotenuse",
  "fach": "Mathematik",
  "ru": "гипотенуза",
  "h": "griech",
  "her": "греч. hypoteinousa ← hypo «под» + teinein «натягивать» → «натянутая под (прямым углом)»",
  "erk": "Самая длинная сторона прямоугольного треугольника, лежит напротив прямого угла — как тетива, натянутая под углом.",
  "bsp": [
   [
    "c ist die Hypotenuse.",
    ""
   ]
  ],
  "aus": "hy-po-te-NU-se [hypoteˈnuːzə]"
 },
 {
  "w": "die Geometrie",
  "fach": "Mathematik",
  "ru": "геометрия",
  "h": "griech",
  "her": "греч. gē «земля» + metrein «измерять» → «землемерие»",
  "erk": "В Египте после разливов Нила заново измеряли участки земли — отсюда наука о фигурах.",
  "ver": "Русское слово «землемер» — дословный перевод.",
  "bsp": [
   [
    "Geometrie: Dreieck, Kreis, Quadrat",
    ""
   ]
  ],
  "aus": "ge-o-me-TRIE [ɡeomeˈtʁiː]"
 },
 {
  "w": "der Radius / der Durchmesser",
  "fach": "Mathematik",
  "ru": "радиус / диаметр",
  "h": "griech",
  "her": "лат. radius «спица колеса, луч»; греч. dia-metros «мера через» → «спица» / «мера насквозь»",
  "erk": "Radius — от центра до окружности, как спица колеса. Durchmesser (диаметр) — через весь круг = 2 · r. Немецкое Durch-messer — калька с dia-metros.",
  "bsp": [
   [
    "d = 2 · r",
    ""
   ]
  ],
  "aus": "RA-di-us [ˈʁaːdi̯ʊs] · DURCH-mes-ser [ˈdʊʁçˌmɛsɐ]"
 },
 {
  "w": "das Prozent",
  "fach": "Mathematik",
  "ru": "процент",
  "h": "lat",
  "her": "лат. pro centum → «на сотню»",
  "erk": "Одна сотая часть. 3 % = 3 из 100. Отсюда и вычисления процентов по кредиту при покупке машины.",
  "bsp": [
   [
    "3 % Zinsen auf 10 000 € = 300 €",
    ""
   ]
  ],
  "aus": "pro-ZENT [pʁoˈt͡sɛnt]"
 },
 {
  "w": "die Algebra",
  "fach": "Mathematik",
  "ru": "алгебра",
  "h": "arab",
  "her": "араб. al-ǧabr (аль-джабр) «восполнение, дополнение» – слово из названия книги аль-Хорезми «Китаб аль-мухтасар фи хисаб аль-джабр валь-мукабала» – «Краткая книга о счёте через дополнение и уравнивание» (около 825 г.)",
  "erk": "Наука о решении уравнений. Аль-Хорезми (родился около 780 г. в Хорезме – Средняя Азия, у Аральского моря; работал в Багдаде, в «Доме мудрости») описал два приёма: al-ǧabr – «дополнить»: перенести вычитаемое на другую сторону как сложение; al-muqābala – «уравнять»: убрать одинаковое с обеих сторон. В 1145 г. книгу перевели на латынь (Liber algebrae et almucabala) – так слово попало в Европу.",
  "bsp": [
   [
    "x − 3 = 5 → x = 5 + 3 = 8",
    "al-ǧabr – das Ergänzen (дополнение)"
   ],
   [
    "x + 3 = 5 + 3 → x = 5",
    "al-muqābala – das Ausgleichen (уравнивание)"
   ]
  ],
  "aus": "AL-ge-bra [ˈalɡebʁa]",
  "links": [
   [
    "die Algebra",
    "https://de.wikipedia.org/wiki/Algebra"
   ],
   [
    "das Buch „Hisab al-dschabr wa-l-muqabala“ (um 825)",
    "https://de.wikipedia.org/wiki/Hisab_al-dschabr_wa-l-muqabala"
   ],
   [
    "al-Chwarizmi – der Mathematiker",
    "https://de.wikipedia.org/wiki/Al-Chwarizmi"
   ],
   [
    "Choresmien – seine Heimat",
    "https://de.wikipedia.org/wiki/Choresm"
   ],
   [
    "das Haus der Weisheit in Bagdad",
    "https://de.wikipedia.org/wiki/Haus_der_Weisheit_(Bagdad)"
   ],
   [
    "die Mathematik in der Blütezeit des Islam",
    "https://de.wikipedia.org/wiki/Mathematik_in_der_Bl%C3%BCtezeit_des_Islam"
   ]
  ],
  "ver": "Родственник: der Algorithmus – тоже от аль-Хорезми. Испанское algebrista когда-то значило «костоправ» – тот, кто «восстанавливает» кости (тот же корень ǧabr)."
 },
 {
  "w": "der Algorithmus",
  "fach": "Mathematik",
  "ru": "алгоритм",
  "h": "lat",
  "her": "от имени аль-Хорезми (al-Ḫwārizmī = «хорезмиец»), лат. Algorismi → Algorismus → der Algorithmus (буквы -rith- – под влиянием греч. arithmos «число»)",
  "erk": "Точная последовательность шагов для решения задачи. Латинский перевод его книги о счёте индийскими цифрами (XII век) начинался словами «Dixit Algorizmi…» – «сказал аль-Хорезми». В 1983 г. в СССР вышла марка к 1200-летию со дня его рождения.",
  "bsp": [
   [
    "Ein Kochrezept ist auch ein Algorithmus.",
    ""
   ],
   [
    "Der schriftliche Rechenweg der Division ist ein Algorithmus.",
    ""
   ]
  ],
  "aus": "al-go-RITH-mus [alɡoˈʁɪtmʊs]",
  "links": [
   [
    "der Algorithmus (mit Briefmarke 1983)",
    "https://de.wikipedia.org/wiki/Algorithmus"
   ],
   [
    "al-Chwarizmi – der Namensgeber",
    "https://de.wikipedia.org/wiki/Al-Chwarizmi"
   ],
   [
    "„Dixit Algorizmi“ – die lateinische Übersetzung",
    "https://de.wikipedia.org/wiki/Dixit_Algorizmi"
   ],
   [
    "Choresmien",
    "https://de.wikipedia.org/wiki/Choresm"
   ]
  ]
 },
 {
  "w": "der Summand",
  "fach": "Mathematik",
  "ru": "слагаемое",
  "h": "lat",
  "her": "лат. summandus ← summare «складывать» → «то, что нужно сложить»",
  "erk": "Число, которое прибавляют. Окончание -and (лат. -andus) всегда значит «тот, с которым что-то надо сделать»: Summand, Minuend, Subtrahend, Dividend, Radikand.",
  "ver": "«Слагаемое» = «то, что слагают» — точная калька с summandus.",
  "bsp": [
   [
    "3 + 2 = 5 – 3 und 2 sind die Summanden.",
    ""
   ]
  ],
  "lek": "kurs-1-mathematik/01-rechenarten.html",
  "aus": "sum-MAND [zʊˈmant]"
 },
 {
  "w": "die Summe",
  "fach": "Mathematik",
  "ru": "сумма",
  "h": "lat",
  "her": "лат. summa «высшее, верхнее» → «верхняя (строка)»",
  "erk": "Результат сложения. Римляне складывали столбик снизу вверх и писали итог наверху — отсюда «summa linea» «верхняя строка».",
  "ver": "Родственники: «суммировать», англ. summit «вершина».",
  "bsp": [
   [
    "3 + 2 = 5 – 5 ist die Summe.",
    ""
   ]
  ],
  "lek": "kurs-1-mathematik/01-rechenarten.html",
  "aus": "SUM-me [ˈzʊmə]"
 },
 {
  "w": "der Minuend",
  "fach": "Mathematik",
  "ru": "уменьшаемое",
  "h": "lat",
  "her": "лат. minuendus ← minuere «уменьшать» → «то, что нужно уменьшить»",
  "erk": "Число, из которого вычитают.",
  "ver": "«Уменьшаемое» — калька. Родственники: minus, «минута» (pars minuta — «уменьшенная часть» часа).",
  "bsp": [
   [
    "5 − 2 = 3 – 5 ist der Minuend.",
    ""
   ]
  ],
  "lek": "kurs-1-mathematik/01-rechenarten.html",
  "aus": "mi-nu-END [minuˈɛnt]"
 },
 {
  "w": "der Subtrahend",
  "fach": "Mathematik",
  "ru": "вычитаемое",
  "h": "lat",
  "her": "лат. subtrahendus ← sub-trahere «вытягивать из-под» → «то, что нужно вытянуть»",
  "erk": "Число, которое вычитают.",
  "ver": "«Вычитаемое» — калька. trahere «тянуть» — также в «трактор» (тянущий).",
  "bsp": [
   [
    "5 − 2 = 3 – 2 ist der Subtrahend.",
    ""
   ]
  ],
  "lek": "kurs-1-mathematik/01-rechenarten.html",
  "aus": "sub-tra-HEND [zʊptʁaˈhɛnt]"
 },
 {
  "w": "die Differenz",
  "fach": "Mathematik",
  "ru": "разность",
  "h": "lat",
  "her": "лат. differentia ← dis-ferre «разносить в стороны» → «разнесённость, различие»",
  "erk": "Результат вычитания: насколько одно число отличается от другого.",
  "ver": "«Разность» = «то, чем числа разнятся» — калька.",
  "bsp": [
   [
    "5 − 2 = 3 – 3 ist die Differenz.",
    ""
   ]
  ],
  "lek": "kurs-1-mathematik/01-rechenarten.html",
  "aus": "dif-fe-RENZ [dɪfəˈʁɛnt͡s]"
 },
 {
  "w": "der Faktor",
  "fach": "Mathematik",
  "ru": "множитель",
  "h": "lat",
  "her": "лат. factor ← facere «делать» → «делатель»",
  "erk": "Число, которое умножают. Оба числа при умножении — Faktoren.",
  "ver": "Родственники: «факт» (сделанное), «фабрика».",
  "bsp": [
   [
    "2 · 4 = 8 – 2 und 4 sind die Faktoren.",
    ""
   ]
  ],
  "lek": "kurs-1-mathematik/01-rechenarten.html",
  "aus": "FAK-tor [ˈfaktoːɐ̯]"
 },
 {
  "w": "das Produkt",
  "fach": "Mathematik",
  "ru": "произведение",
  "h": "lat",
  "her": "лат. productum ← pro-ducere «выводить вперёд, производить» → «произведённое»",
  "erk": "Результат умножения.",
  "ver": "«Произведение» — точная калька с productum.",
  "bsp": [
   [
    "2 · 4 = 8 – 8 ist das Produkt.",
    ""
   ]
  ],
  "lek": "kurs-1-mathematik/01-rechenarten.html",
  "aus": "pro-DUKT [pʁoˈdʊkt]"
 },
 {
  "w": "der Dividend",
  "fach": "Mathematik",
  "ru": "делимое",
  "h": "lat",
  "her": "лат. dividendus ← dividere «делить» → «то, что нужно разделить»",
  "erk": "Число, которое делят. В экономике die Dividende — доля прибыли, «то, что делят» между акционерами.",
  "ver": "«Делимое» — калька.",
  "bsp": [
   [
    "8 : 4 = 2 – 8 ist der Dividend.",
    ""
   ]
  ],
  "lek": "kurs-1-mathematik/01-rechenarten.html",
  "aus": "di-vi-DEND [diviˈdɛnt]"
 },
 {
  "w": "der Divisor",
  "fach": "Mathematik",
  "ru": "делитель",
  "h": "lat",
  "her": "лат. divisor «делящий» → «делитель»",
  "erk": "Число, на которое делят. На ноль делить нельзя!",
  "ver": "«Делитель» — калька. Окончание -or = «тот, кто делает»: Divisor, Faktor, Motor.",
  "bsp": [
   [
    "8 : 4 = 2 – 4 ist der Divisor.",
    ""
   ]
  ],
  "lek": "kurs-1-mathematik/01-rechenarten.html",
  "aus": "di-VI-sor [diˈviːzoːɐ̯]"
 },
 {
  "w": "der Quotient",
  "fach": "Mathematik",
  "ru": "частное",
  "h": "lat",
  "her": "лат. quotiens «сколько раз» → «сколько раз»",
  "erk": "Результат деления: сколько раз делитель помещается в делимом. Также сама запись a : b или дробь.",
  "ver": "Русское «частное» — от «часть»: на сколько частей поделили.",
  "bsp": [
   [
    "8 : 4 = 2 – 2 ist der Quotient.",
    ""
   ]
  ],
  "lek": "kurs-1-mathematik/01-rechenarten.html",
  "aus": "quo-ti-ENT [kvoˈt͡si̯ɛnt]"
 },
 {
  "w": "die Basis",
  "fach": "Mathematik",
  "ru": "основание (степени)",
  "h": "griech",
  "her": "греч. basis «шаг, ступень, основание» → «основание»",
  "erk": "В степени 2⁴ — число 2, которое умножают само на себя. Также основание логарифма.",
  "ver": "«Основание» — калька. Родственник: «база».",
  "bsp": [
   [
    "2⁴ = 16 – 2 ist die Basis.",
    ""
   ]
  ],
  "lek": "kurs-1-mathematik/01-rechenarten.html",
  "aus": "BA-sis [ˈbaːzɪs]"
 },
 {
  "w": "der Exponent",
  "fach": "Mathematik",
  "ru": "показатель степени",
  "h": "lat",
  "her": "лат. exponens ← ex-ponere «выставлять наружу» → «выставляющий (наверх)»",
  "erk": "Маленькое число вверху: сколько раз основание умножают само на себя.",
  "ver": "«Показатель» — тот, кто показывает, «выставляет». Родственник: «экспонат» (выставленный).",
  "bsp": [
   [
    "2⁴ = 16 – 4 ist der Exponent.",
    ""
   ]
  ],
  "lek": "kurs-1-mathematik/01-rechenarten.html",
  "aus": "ex-po-NENT [ɛkspoˈnɛnt]"
 },
 {
  "w": "die Potenz",
  "fach": "Mathematik",
  "ru": "степень",
  "h": "lat",
  "her": "лат. potentia «сила, мощь» → «сила»",
  "erk": "Запись вида aⁿ и её значение (der Potenzwert). potenzieren = возводить в степень. В физике die Zehnerpotenz: 10³ = kilo, 10⁻³ = milli.",
  "ver": "Родственник: «потенциал». Русское «степень» — «ступень»: число поднимается по ступеням.",
  "bsp": [
   [
    "2⁴ = 2 · 2 · 2 · 2 = 16",
    ""
   ]
  ],
  "lek": "kurs-1-mathematik/01-rechenarten.html",
  "aus": "po-TENZ [poˈtɛnt͡s]"
 },
 {
  "w": "der Radikand",
  "fach": "Mathematik",
  "ru": "подкоренное число",
  "h": "lat",
  "her": "лат. radicandus ← radix «корень» → «то, из чего нужно извлечь корень»",
  "erk": "Число под знаком корня. radizieren = извлекать корень.",
  "bsp": [
   [
    "⁴√16 = 2 – 16 ist der Radikand.",
    ""
   ]
  ],
  "lek": "kurs-1-mathematik/01-rechenarten.html",
  "aus": "ra-di-KAND [ʁadiˈkant]"
 },
 {
  "w": "die Wurzel",
  "fach": "Mathematik",
  "ru": "корень",
  "h": "lat",
  "her": "нем. Wurzel «корень растения» — калька с лат. radix → «корень»",
  "erk": "Обратное действие к степени: какое число в степени n даёт радикант? Знак √ — это искажённая буква r от radix. Показатель корня — der Wurzelexponent.",
  "ver": "Слово «радикальный» = «до корня»; «редиска» тоже от radix!",
  "bsp": [
   [
    "√9 = 3, weil 3² = 9",
    ""
   ]
  ],
  "lek": "kurs-1-mathematik/01-rechenarten.html",
  "aus": "WUR-zel [ˈvʊʁt͡sl̩]"
 },
 {
  "w": "der Logarithmus",
  "fach": "Mathematik",
  "ru": "логарифм",
  "h": "griech",
  "her": "греч. logos «отношение, слово» + arithmos «число»; придумал Джон Непер (1614) → «число отношения»",
  "erk": "Второе обратное действие к степени: в какую степень надо возвести основание, чтобы получить число?",
  "ver": "arithmos — также в «арифметика».",
  "bsp": [
   [
    "²log 16 = 4, weil 2⁴ = 16",
    ""
   ]
  ],
  "lek": "kurs-1-mathematik/01-rechenarten.html",
  "aus": "lo-ga-RITH-mus [loɡaˈʁɪtmʊs]"
 },
 {
  "w": "der Numerus",
  "fach": "Mathematik",
  "ru": "число под логарифмом",
  "h": "lat",
  "her": "лат. numerus «число» → «число»",
  "erk": "Число, от которого берут логарифм. В грамматике der Numerus — число (Singular/Plural).",
  "ver": "Родственники: «номер», «нумерация».",
  "bsp": [
   [
    "²log 16 = 4 – 16 ist der Numerus.",
    ""
   ]
  ],
  "lek": "kurs-1-mathematik/01-rechenarten.html",
  "aus": "NU-me-rus [ˈnuːməʁʊs]"
 },
 {
  "w": "das Kommutativgesetz",
  "fach": "Mathematik",
  "ru": "переместительный закон",
  "h": "lat",
  "her": "лат. com-mutare «менять местами» → «закон перестановки»",
  "erk": "Слагаемые и множители можно менять местами, результат не изменится. Для вычитания и деления — нет!",
  "ver": "«Переместительный» — калька. Родственник: «коммутатор» (переключатель).",
  "bsp": [
   [
    "3 + 5 = 5 + 3 und 3 · 5 = 5 · 3",
    ""
   ]
  ],
  "auch": "das Vertauschungsgesetz",
  "k": [
   "Vertauschungsgesetz",
   "kommutativ"
  ],
  "lek": "kurs-1-mathematik/01-rechenarten.html",
  "aus": "kom-mu-ta-TIF-ge-setz [kɔmutaˈtiːfɡəˌzɛt͡s]",
  "links": [
   [
    "das Kommutativgesetz",
    "https://de.wikipedia.org/wiki/Kommutativgesetz"
   ]
  ]
 },
 {
  "w": "das Assoziativgesetz",
  "fach": "Mathematik",
  "ru": "сочетательный закон",
  "h": "lat",
  "her": "лат. associare «объединять» ← socius «товарищ» → «закон объединения»",
  "erk": "Скобки при одних только сложениях (или одних умножениях) можно ставить как угодно.",
  "ver": "«Сочетательный» — калька. Родственники: «ассоциация», «социальный».",
  "bsp": [
   [
    "(2 + 3) + 4 = 2 + (3 + 4)",
    ""
   ]
  ],
  "auch": "das Verbindungsgesetz",
  "k": [
   "Verbindungsgesetz",
   "assoziativ"
  ],
  "lek": "kurs-1-mathematik/01-rechenarten.html",
  "aus": "as-so-zi-a-TIF-ge-setz [asot͡si̯aˈtiːfɡəˌzɛt͡s]",
  "links": [
   [
    "das Assoziativgesetz",
    "https://de.wikipedia.org/wiki/Assoziativgesetz"
   ]
  ]
 },
 {
  "w": "das Distributivgesetz",
  "fach": "Mathematik",
  "ru": "распределительный закон",
  "h": "lat",
  "her": "лат. distribuere «распределять» → «закон распределения»",
  "erk": "Множитель перед скобкой «распределяется» на каждое слагаемое в скобке. Так раскрывают скобки (die Klammer auflösen) и выносят за скобку (ausklammern).",
  "ver": "«Распределительный» — калька. Родственник: «дистрибьютор».",
  "bsp": [
   [
    "3 · (4 + 5) = 3 · 4 + 3 · 5",
    ""
   ]
  ],
  "auch": "das Verteilungsgesetz",
  "k": [
   "Verteilungsgesetz",
   "distributiv"
  ],
  "lek": "kurs-1-mathematik/01-rechenarten.html",
  "aus": "dis-tri-bu-TIF-ge-setz [dɪstʁibuˈtiːfɡəˌzɛt͡s]",
  "links": [
   [
    "das Distributivgesetz",
    "https://de.wikipedia.org/wiki/Distributivgesetz"
   ]
  ]
 },
 {
  "w": "die Klammer",
  "fach": "Mathematik",
  "ru": "скобка",
  "h": "germ",
  "her": "нем. Klammer «зажим, скоба» (Wäscheklammer — прищепка) → «зажим»",
  "erk": "Скобка «зажимает» то, что нужно посчитать сначала. die Klammer auflösen — раскрыть скобки; ausklammern — вынести за скобку.",
  "bsp": [
   [
    "2 · (3 + 4) = 2 · 7 = 14",
    ""
   ]
  ],
  "lek": "kurs-1-mathematik/01-rechenarten.html",
  "aus": "KLAM-mer [ˈklamɐ]"
 },
 {
  "w": "die Reihenfolge der Rechenoperationen",
  "fach": "Mathematik",
  "ru": "порядок действий",
  "h": "germ",
  "her": "нем. Reihe «ряд» + Folge «следование» → «следование по ряду»",
  "erk": "Сначала скобки, потом степени и корни, потом умножение и деление, в конце сложение и вычитание. Коротко: Klammer vor Punkt vor Strich (Punkt = · und :, Strich = + und −).",
  "bsp": [
   [
    "2 + 3 · 4 = 2 + 12 = 14",
    ""
   ]
  ],
  "lek": "kurs-1-mathematik/01-rechenarten.html",
  "aus": "REI-hen-fol-ge [ˈʁaɪ̯ənˌfɔlɡə]"
 },
 {
  "w": "der Bruch",
  "fach": "Mathematik",
  "ru": "дробь",
  "h": "lat",
  "her": "нем. brechen «ломать» — калька с лат. fractio ← frangere «ломать» → «обломок»",
  "erk": "Часть целого. Сверху der Zähler (числитель — «считающий», сколько частей взяли), снизу der Nenner (знаменатель — «называющий», на сколько частей разломили).",
  "ver": "Три языка — одна картинка: fractio = Bruch = «дробь» (от «дробить»). Родственник: «фракция».",
  "bsp": [
   [
    "¾ – 3 ist der Zähler, 4 ist der Nenner.",
    ""
   ]
  ],
  "aus": "BRUCH [bʁʊx]"
 },
 {
  "w": "die ganze Zahl",
  "fach": "Mathematik",
  "ru": "целое число",
  "h": "germ",
  "her": "нем. ganz «целый» → «целое число»",
  "erk": "Числа …, −2, −1, 0, 1, 2, … без дробей. Вместе с дробями — die rationale Zahl (лат. ratio «отношение»). Положительные и отрицательные числа в книге называются relative Zahlen (относительные).",
  "bsp": [
   [
    "−3, 0, 7 sind ganze Zahlen.",
    ""
   ]
  ],
  "lek": "kurs-1-mathematik/02-zahlenarten.html",
  "aus": "GAN-ze ZAHL [ˈɡant͡sə ˈt͡saːl]"
 },
 {
  "w": "der Dreisatz",
  "fach": "Mathematik",
  "ru": "тройное правило (пропорция)",
  "h": "lat",
  "her": "нем. drei «три» + Satz «предложение, шаг»; лат. {L}regula de tribus{E} «правило трёх» → «три шага»",
  "erk": "Решение пропорций за три шага: 1) что дано, 2) приводим к единице, 3) к нужному числу.",
  "ver": "По-русски раньше так и говорили: «тройное правило».",
  "bsp": [
   [
    "3 kg kosten 6 €. 1 kg kostet 2 €. 5 kg kosten 10 €.",
    ""
   ]
  ],
  "aus": "DREI-satz [ˈdʁaɪ̯zat͡s]"
 },
 {
  "w": "die Gleichung",
  "fach": "Mathematik",
  "ru": "уравнение",
  "h": "lat",
  "her": "нем. gleich «равный» — калька с лат. {L}aequatio{E} «уравнивание» → «уравнивание»",
  "erk": "Две стороны со знаком =. Решить уравнение — найти x. Правило: с обеих сторон делать одно и то же.",
  "ver": "«Уравнение» — та же калька с aequatio.",
  "bsp": [
   [
    "2x + 3 = 11 → 2x = 8 → x = 4",
    ""
   ]
  ],
  "aus": "GLEI-chung [ˈɡlaɪ̯çʊŋ]"
 },
 {
  "w": "die Funktion",
  "fach": "Mathematik",
  "ru": "функция",
  "h": "lat",
  "her": "лат. functio «исполнение, работа» ← fungi «исполнять»; в математику ввёл Лейбниц → «исполнение»",
  "erk": "Каждому x соответствует ровно одно y. die Funktionsgleichung — y = m·x + b; die Steigung m — наклон (подъём) прямой.",
  "bsp": [
   [
    "y = 2x + 1 – die Steigung ist 2.",
    ""
   ]
  ],
  "aus": "funk-TSION [fʊŋkˈt͡si̯oːn]"
 },
 {
  "w": "die natürliche Zahl",
  "fach": "Mathematik",
  "ru": "натуральное число",
  "h": "lat",
  "k": [
   "natürliche Zahlen",
   "ℕ"
  ],
  "her": "лат. naturalis «природный» ← natura «природа» → «природное число»",
  "erk": "Числа для счёта: 0, 1, 2, 3 … Обозначение ℕ (N – natürlich). Появились раньше всех – «от природы».",
  "bsp": [
   [
    "Im Kasten liegen 3 Widerstände.",
    "3 ist eine natürliche Zahl"
   ]
  ],
  "lek": "kurs-1-mathematik/02-zahlenarten.html",
  "aus": "na-TÜR-li-che ZAHL [naˈtyːɐ̯lɪçə ˈt͡saːl]",
  "links": [
   [
    "der Zahlenbereich",
    "https://de.wikipedia.org/wiki/Zahlenbereich"
   ]
  ]
 },
 {
  "w": "die rationale Zahl",
  "fach": "Mathematik",
  "ru": "рациональное число",
  "h": "lat",
  "auch": "die gebrochene Zahl, der Bruch",
  "k": [
   "rationale Zahlen",
   "gebrochene Zahl",
   "ℚ"
  ],
  "her": "лат. ratio «отношение, расчёт» → «число-отношение»",
  "erk": "Число, которое можно записать как отношение двух целых: 3/4, −1/2, 0,25. Обозначение ℚ – от Quotient.",
  "ver": "Родственники: die Ration (порция, «рассчитанная доля»), rational «разумный», рацион.",
  "bsp": [
   [
    "3 : 4 = ¾ = 0,75",
    ""
   ]
  ],
  "lek": "kurs-1-mathematik/02-zahlenarten.html",
  "aus": "ra-tsio-NA-le ZAHL [ʁat͡si̯oˈnaːlə ˈt͡saːl]",
  "links": [
   [
    "der Zahlenbereich",
    "https://de.wikipedia.org/wiki/Zahlenbereich"
   ]
  ]
 },
 {
  "w": "die irrationale Zahl",
  "fach": "Mathematik",
  "ru": "иррациональное число",
  "h": "lat",
  "k": [
   "irrational",
   "irrationale Zahlen"
  ],
  "her": "лат. ir- (in-) «не» + ratio «отношение» → «не-отношение»",
  "erk": "Число, которое нельзя записать дробью: бесконечно много знаков после запятой без периода. Примеры: √2, π, e. Лежит НЕ внутри ℚ, а рядом: ℚ + иррациональные = ℝ.",
  "bsp": [
   [
    "√2 = 1,41421356…",
    ""
   ],
   [
    "π = 3,14159265…",
    ""
   ]
  ],
  "lek": "kurs-1-mathematik/02-zahlenarten.html",
  "aus": "IR-ra-tsio-na-le ZAHL [ˈɪʁat͡si̯oˌnaːlə ˈt͡saːl]",
  "links": [
   [
    "die irrationale Zahl",
    "https://de.wikipedia.org/wiki/Irrationale_Zahl"
   ]
  ]
 },
 {
  "w": "die reelle Zahl",
  "fach": "Mathematik",
  "ru": "действительное (вещественное) число",
  "h": "lat",
  "k": [
   "reelle Zahlen",
   "ℝ"
  ],
  "her": "лат. realis «вещественный» ← res «вещь» → «вещественное число»",
  "erk": "Все рациональные и иррациональные числа вместе (ℝ = ℚ + иррациональные) – каждая точка числовой прямой, каждый результат измерения. Обозначение ℝ.",
  "ver": "Родственники: real, die Realität, реальный. «Вещественное» – калька: res = вещь.",
  "lek": "kurs-1-mathematik/02-zahlenarten.html",
  "aus": "re-EL-le ZAHL [ʁeˈɛlə ˈt͡saːl]",
  "links": [
   [
    "der Zahlenbereich",
    "https://de.wikipedia.org/wiki/Zahlenbereich"
   ]
  ]
 },
 {
  "w": "die relative Zahl",
  "fach": "Mathematik",
  "ru": "относительное число (число со знаком)",
  "h": "lat",
  "k": [
   "relative Zahlen"
  ],
  "her": "лат. relativus «относящийся (к чему-то)» ← referre «относить»",
  "erk": "Число со знаком + или −: показывает, насколько и в какую сторону от нуля. Число «относится» к нулю как к точке отсчёта.",
  "bsp": [
   [
    "−4 °C",
    ""
   ],
   [
    "+12 V gegen Masse",
    ""
   ]
  ],
  "lek": "kurs-1-mathematik/02-zahlenarten.html",
  "aus": "re-la-TI-ve ZAHL [ʁelaˈtiːvə ˈt͡saːl]"
 },
 {
  "w": "die Zahlengerade",
  "fach": "Mathematik",
  "ru": "числовая прямая",
  "h": "germ",
  "k": [
   "Zahlenstrahl"
  ],
  "her": "нем. die Zahl «число» + die Gerade «прямая» (gerade «прямой»)",
  "erk": "Прямая, на которой каждой точке соответствует число: справа от 0 – положительные, слева – отрицательные. Только с положительной частью – der Zahlenstrahl (числовой луч).",
  "lek": "kurs-1-mathematik/02-zahlenarten.html",
  "aus": "ZAH-len-ge-ra-de [ˈt͡saːlənɡəˌʁaːdə]"
 },
 {
  "w": "der Betrag",
  "fach": "Mathematik",
  "ru": "модуль (абсолютная величина)",
  "h": "germ",
  "auch": "der Absolutbetrag",
  "k": [
   "Absolutbetrag",
   "|x|"
  ],
  "her": "нем. betragen «составлять (сумму)» → «сколько составляет»",
  "erk": "Расстояние числа от нуля, всегда без минуса: |−3| = 3. В быту der Betrag – сумма денег: «der Rechnungsbetrag».",
  "bsp": [
   [
    "|−7| = 7",
    ""
   ],
   [
    "Der Betrag beträgt 50 Euro.",
    "сумма составляет 50 евро"
   ]
  ],
  "lek": "kurs-1-mathematik/02-zahlenarten.html",
  "aus": "be-TRAG [bəˈtʁaːk]",
  "links": [
   [
    "der Betrag (die Betragsfunktion)",
    "https://de.wikipedia.org/wiki/Betragsfunktion"
   ]
  ]
 },
 {
  "w": "das Vorzeichen",
  "fach": "Mathematik",
  "ru": "знак числа (плюс или минус)",
  "h": "germ",
  "k": [
   "Vorzeichenregel",
   "Vorzeichenregeln"
  ],
  "her": "нем. vor «перед» + das Zeichen «знак» → «знак впереди»",
  "erk": "Знак перед числом: + или −. Не путать с das Rechenzeichen – знаком действия. В 5 − (−3) первый минус – Rechenzeichen, второй – Vorzeichen.",
  "bsp": [
   [
    "(−3) · (−4) = 12",
    "gleiche Vorzeichen → plus"
   ]
  ],
  "lek": "kurs-1-mathematik/02-zahlenarten.html",
  "aus": "VOR-zei-chen [ˈfoːɐ̯ˌt͡saɪ̯çn̩]"
 },
 {
  "w": "das Rechenzeichen",
  "fach": "Mathematik",
  "ru": "знак действия (+ − · :)",
  "h": "germ",
  "her": "нем. rechnen «считать» + das Zeichen «знак»",
  "erk": "Знак, который говорит, ЧТО делать: +, −, ·, :. Отличать от das Vorzeichen (знак самого числа).",
  "lek": "kurs-1-mathematik/02-zahlenarten.html",
  "aus": "RE-chen-zei-chen [ˈʁɛçn̩ˌt͡saɪ̯çn̩]"
 },
 {
  "w": "die Gegenzahl",
  "fach": "Mathematik",
  "ru": "противоположное число",
  "h": "germ",
  "her": "нем. gegen «против» + die Zahl → «противо-число»",
  "erk": "Число с тем же модулем, но обратным знаком: Gegenzahl von 5 ist −5. Сумма числа и его Gegenzahl = 0.",
  "bsp": [
   [
    "5 + (−5) = 0",
    ""
   ]
  ],
  "lek": "kurs-1-mathematik/02-zahlenarten.html",
  "aus": "GE-gen-zahl [ˈɡeːɡn̩ˌt͡saːl]"
 },
 {
  "w": "das Potential",
  "fach": "Elektrotechnik",
  "ru": "потенциал",
  "h": "lat",
  "k": [
   "Potenzial",
   "φ"
  ],
  "her": "лат. potentia «сила, возможность» ← posse «мочь» → «возможность (совершить работу)»",
  "erk": "Напряжение точки относительно точки отсчёта (die Masse, 0 V). Знак φ – греческая буква das Phi [fiː], «фи». Напряжение между двумя точками – разность потенциалов: U = φA − φB.",
  "ver": "Родственники: die Potenz (степень), potent, потенциальный. Пишут и Potential, и Potenzial – оба верно.",
  "bsp": [
   [
    "φ = +12 V gegen Masse",
    ""
   ]
  ],
  "lek": "kurs-1-mathematik/02-zahlenarten.html",
  "aus": "po-ten-TSIAL [potɛnˈt͡si̯aːl]",
  "links": [
   [
    "das elektrische Potential",
    "https://de.wikipedia.org/wiki/Elektrisches_Potential"
   ]
  ],
  "her_de": "lat. potentia „die Kraft, die Möglichkeit“ ← posse „können“",
  "erk_de": "Die Spannung eines Punktes gegenüber einem Bezugspunkt (der Masse, 0 V). Formelzeichen φ (das Phi). Die Spannung zwischen zwei Punkten ist die Potentialdifferenz: U = φA − φB."
 },
 {
  "w": "die Masse",
  "fach": "Elektrotechnik",
  "ru": "масса, «земля» схемы (общий провод, 0 В)",
  "h": "lat",
  "k": [
   "Masse",
   "GND",
   "⏚"
  ],
  "her": "лат. massa «ком, глыба» → в технике: металлический корпус, «общая масса» железа",
  "erk": "Точка отсчёта в схеме, 0 В. В автомобиле масса – кузов: минус аккумулятора соединён с кузовом. Англ. ground (GND). Не путать с физической массой (кг) – слово то же.",
  "bsp": [
   [
    "Das Minuskabel ist an Masse.",
    "минус соединён с массой"
   ]
  ],
  "lek": "kurs-1-mathematik/02-zahlenarten.html",
  "aus": "MAS-se [ˈmasə]",
  "her_de": "lat. massa „der Klumpen“ → in der Technik: das gemeinsame Metall (das Gehäuse, die Karosserie)",
  "erk_de": "Der Bezugspunkt im Schaltplan, 0 V. Im Auto ist die Karosserie die Masse: der Minuspol der Batterie ist mit ihr verbunden. Englisch: ground (GND). Nicht verwechseln mit der physikalischen Masse (kg)."
 },
 {
  "w": "die Spannung",
  "fach": "Elektrotechnik",
  "ru": "напряжение",
  "h": "germ",
  "k": [
   "U",
   "Volt"
  ],
  "her": "нем. spannen «натягивать» → «натяжение» (как натянутая пружина, готовая сработать)",
  "erk": "Разность потенциалов между двумя точками; «давление», которое гонит ток. Знак U, единица – вольт (V). Измеряют параллельно.",
  "ver": "Родственники: gespannt «натянутый, напряжённый», die Hochspannung (высокое напряжение). «Напряжение» – калька.",
  "bsp": [
   [
    "U = 12 V",
    ""
   ]
  ],
  "lek": "etage-1/01-ladung-strom-spannung.html",
  "aus": "SPAN-nung [ˈʃpanʊŋ]",
  "her_de": "spannen „straff ziehen“ → wie eine gespannte Feder, die bereit ist loszuschnellen",
  "erk_de": "Der Potentialunterschied zwischen zwei Punkten – der „Druck“, der den Strom antreibt. Formelzeichen U, Einheit das Volt (V). Man misst sie parallel."
 },
 {
  "w": "der Strom",
  "fach": "Elektrotechnik",
  "ru": "ток",
  "h": "germ",
  "auch": "die Stromstärke",
  "k": [
   "Stromstärke",
   "I",
   "Ampere"
  ],
  "her": "нем. der Strom «поток, течение (реки)» → поток зарядов",
  "erk": "Упорядоченное движение зарядов. Знак I, единица – ампер (A). Измеряют последовательно. В быту «Strom» = электричество вообще (die Stromrechnung).",
  "ver": "Родственники: strömen «течь», der Golfstrom. Русское «ток» – тоже «течение».",
  "bsp": [
   [
    "I = 0,5 A",
    ""
   ]
  ],
  "lek": "etage-1/01-ladung-strom-spannung.html",
  "aus": "STROM [ʃtʁoːm]",
  "her_de": "der Strom „der Fluss, die Strömung“ → der Fluss der Ladungen",
  "erk_de": "Die gerichtete Bewegung von Ladungen. Formelzeichen I, Einheit das Ampere (A). Man misst ihn in Reihe. Im Alltag heißt „Strom“ einfach Elektrizität (die Stromrechnung)."
 },
 {
  "w": "der Widerstand",
  "fach": "Elektrotechnik",
  "ru": "сопротивление; резистор (деталь)",
  "h": "germ",
  "k": [
   "R",
   "Ohm",
   "Widerstände"
  ],
  "her": "нем. wider «против» + stehen «стоять» → «стоять против»",
  "erk": "Свойство проводника мешать току; и сама деталь – резистор. Знак R, единица – ом (Ω). Закон Ома: R = U / I.",
  "ver": "«Сопротивление» = «со-противо-стояние» – точная калька. Родственники: widersprechen (возражать).",
  "bsp": [
   [
    "R = 220 Ω",
    ""
   ]
  ],
  "lek": "etage-1/02-leiter-widerstand.html",
  "aus": "WI-der-stand [ˈviːdɐˌʃtant]",
  "her_de": "wider „gegen“ + stehen → „dagegenstehen“",
  "erk_de": "Die Eigenschaft eines Leiters, den Strom zu bremsen; auch das Bauteil heißt so. Formelzeichen R, Einheit das Ohm (Ω). Das ohmsche Gesetz: R = U / I."
 },
 {
  "w": "die komplexe Zahl",
  "fach": "Mathematik",
  "ru": "комплексное число",
  "h": "lat",
  "k": [
   "komplexe Zahlen",
   "ℂ",
   "Realteil",
   "Imaginärteil"
  ],
  "her": "лат. complexus «сплетённый, составной» ← com-plectere «сплетать» → «составное число»",
  "erk": "Число из двух частей: der Realteil + der Imaginärteil · i, например z = 3 + 4i. Множество ℂ включает все действительные числа. В электротехнике нужны для расчёта переменного тока (Modul 6); там пишут j вместо i.",
  "ver": "Родственники: der Komplex, kompliziert, комплекс.",
  "bsp": [
   [
    "z = 3 + 4i",
    ""
   ],
   [
    "Z = R + jX",
    "der komplexe Widerstand in der Elektrotechnik"
   ]
  ],
  "aus": "kom-PLE-xe ZAHL [kɔmˈplɛksə ˈt͡saːl]",
  "lek": "kurs-1-mathematik/02-zahlenarten.html",
  "links": [
   [
    "die komplexe Zahl",
    "https://de.wikipedia.org/wiki/Komplexe_Zahl"
   ]
  ]
 },
 {
  "w": "die imaginäre Einheit",
  "fach": "Mathematik",
  "ru": "мнимая единица",
  "h": "lat",
  "k": [
   "imaginär",
   "i",
   "j"
  ],
  "her": "лат. imaginarius «воображаемый» ← imago «образ» → «воображаемая единица»",
  "erk": "Число i, для которого i² = −1. «Воображаемое», потому что среди действительных чисел такого нет. Электрики пишут j, потому что i (I) – это ток.",
  "ver": "Родственники: das Image, die Imagination, имидж. «Мнимая» – калька.",
  "bsp": [
   [
    "i² = −1",
    ""
   ],
   [
    "√(−4) = 2i",
    ""
   ]
  ],
  "aus": "i-ma-gi-NÄ-re EIN-heit [imaɡiˈnɛːʁə ˈaɪ̯nhaɪ̯t]",
  "lek": "kurs-1-mathematik/02-zahlenarten.html"
 },
 {
  "w": "das Phi",
  "fach": "Elektrotechnik",
  "ru": "фи (греческая буква φ, Φ)",
  "h": "griech",
  "k": [
   "φ",
   "Φ",
   "phi"
  ],
  "her": "греч. φῖ (phi) – 21-я буква греческого алфавита",
  "erk": "Маленькая φ – потенциал (das Potential) или угол сдвига фаз (der Phasenwinkel); большая Φ – магнитный поток (der magnetische Fluss). Названия греческих букв в немецком среднего рода: das Phi.",
  "bsp": [
   [
    "U = φA − φB",
    "die Spannung als Differenz der Potentiale"
   ]
  ],
  "aus": "FI [fiː]",
  "lek": "kurs-1-mathematik/02-zahlenarten.html"
 },
 {
  "w": "die Primzahl",
  "fach": "Mathematik",
  "ru": "простое число",
  "h": "lat",
  "k": [
   "Primzahlen",
   "prim"
  ],
  "aus": "PRIM-zahl [ˈpʁiːmˌt͡saːl]",
  "her": "лат. primus «первый» → «первичное число»",
  "erk": "Число, у которого ровно два делителя: 1 и само число. 2, 3, 5, 7, 11, 13 … Единица – НЕ простое число. 2 – единственное чётное простое.",
  "ver": "Родственники: die Primel (первоцвет – «первый цветок весны»), primitiv, прима, примадонна.",
  "bsp": [
   [
    "13 ist eine Primzahl.",
    "T(13) = {1, 13}"
   ]
  ],
  "lek": "kurs-1-mathematik/03-primzahlen.html",
  "links": [
   [
    "die Primzahl",
    "https://de.wikipedia.org/wiki/Primzahl"
   ]
  ]
 },
 {
  "w": "die zusammengesetzte Zahl",
  "fach": "Mathematik",
  "ru": "составное число",
  "h": "germ",
  "aus": "tsu-SAM-men-ge-setz-te ZAHL [t͡suˈzamənɡəˌzɛt͡stə ˈt͡saːl]",
  "her": "нем. zusammensetzen «составлять» → «составленное число»",
  "erk": "Натуральное число больше 1, у которого больше двух делителей: 4, 6, 8, 9 … Его можно разложить на простые множители.",
  "bsp": [
   [
    "12 = 2 · 2 · 3",
    ""
   ]
  ],
  "lek": "kurs-1-mathematik/03-primzahlen.html"
 },
 {
  "w": "der Teiler",
  "fach": "Mathematik",
  "ru": "делитель",
  "h": "germ",
  "k": [
   "Teilermenge",
   "teilbar",
   "T(n)"
  ],
  "aus": "TEI-ler [ˈtaɪ̯lɐ]",
  "her": "нем. teilen «делить» → «тот, кто делит»",
  "erk": "Число, на которое данное число делится без остатка. 3 ist ein Teiler von 12 (3 | 12). Teilermenge: T(12) = {1, 2, 3, 4, 6, 12}. Не путать с der Divisor – делитель в конкретном примере деления.",
  "bsp": [
   [
    "3 | 12",
    "3 teilt 12"
   ]
  ],
  "lek": "kurs-1-mathematik/03-primzahlen.html"
 },
 {
  "w": "das Vielfache",
  "fach": "Mathematik",
  "ru": "кратное",
  "h": "germ",
  "k": [
   "Vielfache",
   "Vielfachenmenge",
   "V(n)"
  ],
  "aus": "FIEL-fa-che [ˈfiːlˌfaxə]",
  "her": "нем. viel «много» + -fach «-кратный» → «многократное»",
  "erk": "Результат умножения числа на 1, 2, 3 … V(3) = {3, 6, 9, 12 …}. Кратных бесконечно много.",
  "bsp": [
   [
    "12 ist ein Vielfaches von 3.",
    ""
   ]
  ],
  "lek": "kurs-1-mathematik/03-primzahlen.html"
 },
 {
  "w": "die Quersumme",
  "fach": "Mathematik",
  "ru": "сумма цифр числа",
  "h": "germ",
  "aus": "QUER-sum-me [ˈkveːɐ̯ˌzʊmə]",
  "her": "нем. quer «поперёк» + die Summe → «сумма поперёк (по цифрам)»",
  "erk": "Сумма всех цифр числа. Признак делимости: число делится на 3 (на 9), если его Quersumme делится на 3 (на 9).",
  "bsp": [
   [
    "Quersumme von 456 = 4 + 5 + 6 = 15",
    "→ 456 ist durch 3 teilbar"
   ]
  ],
  "lek": "kurs-1-mathematik/03-primzahlen.html"
 },
 {
  "w": "die Primfaktorzerlegung",
  "fach": "Mathematik",
  "ru": "разложение на простые множители",
  "h": "lat",
  "k": [
   "Primfaktor",
   "Primfaktoren",
   "Faktorbaum"
  ],
  "aus": "PRIM-fak-tor-zer-le-gung [ˈpʁiːmfaktoːɐ̯t͡sɛɐ̯ˌleːɡʊŋ]",
  "her": "лат. primus «первый» + factor «делающий» + нем. zerlegen «разбирать на части»",
  "erk": "Запись числа как произведения простых чисел. Она единственная для каждого числа (der Hauptsatz der Arithmetik).",
  "bsp": [
   [
    "60 = 2² · 3 · 5",
    ""
   ]
  ],
  "lek": "kurs-1-mathematik/03-primzahlen.html",
  "links": [
   [
    "die Primfaktorzerlegung",
    "https://de.wikipedia.org/wiki/Primfaktorzerlegung"
   ]
  ]
 },
 {
  "w": "der größte gemeinsame Teiler",
  "fach": "Mathematik",
  "auch": "der ggT",
  "ru": "наибольший общий делитель (НОД)",
  "h": "germ",
  "k": [
   "ggT",
   "ggt"
  ],
  "aus": "ge-ge-TE [ɡeːɡeːˈteː]",
  "her": "нем. größte «наибольший» + gemeinsam «общий» + der Teiler",
  "erk": "Самое большое число, на которое делятся оба числа. Нужен для сокращения дробей (das Kürzen). По простым множителям: берут ОБЩИЕ множители.",
  "bsp": [
   [
    "ggT(24; 36) = 12",
    "24/36 = 2/3"
   ]
  ],
  "lek": "kurs-1-mathematik/03-primzahlen.html",
  "links": [
   [
    "der größte gemeinsame Teiler",
    "https://de.wikipedia.org/wiki/Gr%C3%B6%C3%9Fter_gemeinsamer_Teiler"
   ]
  ]
 },
 {
  "w": "das kleinste gemeinsame Vielfache",
  "fach": "Mathematik",
  "auch": "das kgV",
  "ru": "наименьшее общее кратное (НОК)",
  "h": "germ",
  "k": [
   "kgV",
   "kgv"
  ],
  "aus": "ka-ge-FAU [kaːɡeːˈfaʊ̯]",
  "her": "нем. kleinste «наименьшее» + gemeinsam «общее» + das Vielfache",
  "erk": "Самое маленькое число, которое делится на оба числа. Нужно для общего знаменателя (der Hauptnenner). По простым множителям: каждый множитель столько раз, сколько он встречается максимум.",
  "bsp": [
   [
    "kgV(4; 6) = 12",
    "1/4 + 1/6 = 3/12 + 2/12"
   ]
  ],
  "lek": "kurs-1-mathematik/03-primzahlen.html",
  "links": [
   [
    "das kleinste gemeinsame Vielfache",
    "https://de.wikipedia.org/wiki/Kleinstes_gemeinsames_Vielfaches"
   ]
  ]
 },
 {
  "w": "teilerfremd",
  "fach": "Mathematik",
  "ru": "взаимно простые",
  "h": "germ",
  "aus": "TEI-ler-fremd [ˈtaɪ̯lɐˌfʁɛmt]",
  "her": "нем. der Teiler + fremd «чужой» → «чужие по делителям»",
  "erk": "Два числа teilerfremd, если их НОД = 1: у них нет общих делителей, кроме 1. Например 8 и 15 – сами не простые, но взаимно простые.",
  "bsp": [
   [
    "ggT(8; 15) = 1",
    ""
   ]
  ],
  "lek": "kurs-1-mathematik/03-primzahlen.html"
 },
 {
  "w": "das Sieb des Eratosthenes",
  "fach": "Mathematik",
  "ru": "решето Эратосфена",
  "h": "griech",
  "aus": "E-ra-TOS-the-nes [eʁaˈtɔsteːnɛs]",
  "her": "по имени Эратосфена Киренского (ок. 276–194 до н. э.), греческого учёного, библиотекаря в Александрии; нем. das Sieb «сито, решето»",
  "erk": "Способ найти все простые числа: вычёркивают кратные 2, потом 3, 5, 7 … Оставшиеся – простые. Эратосфен также измерил окружность Земли.",
  "lek": "kurs-1-mathematik/03-primzahlen.html",
  "links": [
   [
    "das Sieb des Eratosthenes",
    "https://de.wikipedia.org/wiki/Sieb_des_Eratosthenes"
   ]
  ]
 },
 {
  "w": "die Chemie",
  "fach": "Chemie",
  "ru": "химия",
  "h": "arab",
  "aus": "che-MIE [çeˈmiː] (süddt. auch [keˈmiː])",
  "her": "араб. al-kīmiyā «алхимия» ← возможно егип. kmt «чёрная земля» (Египет) или греч. chymeia «литьё металла»",
  "erk": "Наука о веществах и их превращениях. В слове Alchemie сохранился арабский артикль al- – как в Alkohol, Algebra.",
  "ver": "die Alchemie (алхимия), der Chemiker (химик)",
  "bsp": [
   [
    "Die Chemie ist die Lehre von den Stoffen.",
    ""
   ]
  ],
  "lek": "../chemie/01-stoffe.html"
 },
 {
  "w": "der Stoff",
  "fach": "Chemie",
  "auch": "die Substanz",
  "ru": "вещество",
  "h": "germ",
  "aus": "STOFF [ʃtɔf]",
  "her": "через ср.-нидерл. stof «ткань, материал» (ср. рус. «штоф» – ткань); Substanz ← лат. substantia «сущность, то, что лежит в основе»",
  "erk": "То, из чего состоит тело (предмет): железо, стекло, вода. Тело – ложка; вещество – дерево или сталь.",
  "bsp": [
   [
    "Der Löffel besteht aus dem Stoff Holz.",
    ""
   ]
  ],
  "lek": "../chemie/01-stoffe.html"
 },
 {
  "w": "das Gemisch",
  "fach": "Chemie",
  "auch": "das Stoffgemisch",
  "ru": "смесь",
  "h": "germ",
  "aus": "ge-MISCH [ɡəˈmɪʃ]",
  "her": "от mischen «смешивать» ← лат. miscere (ср. Mixer, mix)",
  "erk": "Несколько веществ вместе; разделяется физическими способами (фильтр, выпаривание, магнит). homogen – однородная, heterogen – неоднородная.",
  "bsp": [
   [
    "Meerwasser ist ein Gemisch aus Wasser und Salz.",
    ""
   ]
  ],
  "lek": "../chemie/01-stoffe.html"
 },
 {
  "w": "die Verbindung",
  "fach": "Chemie",
  "ru": "(химическое) соединение",
  "h": "germ",
  "aus": "ver-BIN-dung [fɛɐ̯ˈbɪndʊŋ]",
  "her": "от verbinden «соединять» (binden «вязать»)",
  "erk": "Новое вещество из нескольких элементов с совсем новыми свойствами: натрий + хлор → поваренная соль. Не путать со смесью!",
  "bsp": [
   [
    "Wasser ist eine Verbindung aus Wasserstoff und Sauerstoff.",
    ""
   ]
  ],
  "lek": "../chemie/01-stoffe.html"
 },
 {
  "w": "das Element",
  "fach": "Chemie",
  "ru": "химический элемент",
  "h": "lat",
  "aus": "e-le-MENT [eleˈmɛnt]",
  "her": "лат. elementum «первоначало, буква алфавита» – возможно от l-m-n (буквы L, M, N подряд, «азы»)",
  "erk": "Вещество из атомов одного вида (одно число протонов). Химически дальше не разлагается.",
  "bsp": [
   [
    "Gold und Sauerstoff sind Elemente.",
    ""
   ]
  ],
  "lek": "../chemie/01-stoffe.html"
 },
 {
  "w": "das Atom",
  "fach": "Chemie",
  "ru": "атом",
  "h": "griech",
  "aus": "a-TOM [aˈtoːm]",
  "her": "греч. átomos «неделимый» (a- «не» + tomē «разрез»; ср. Anatomie, Tomografie)",
  "erk": "Мельчайшая частица элемента. Идея Демокрита (ок. 400 до н. э.). Сегодня знаем: делится на протоны, нейтроны, электроны – но химически остаётся целым.",
  "bsp": [
   [
    "Das Atom besteht aus dem Kern und der Hülle.",
    ""
   ]
  ],
  "lek": "../chemie/02-atom.html",
  "her_de": "griech. átomos „unteilbar“ (a- „nicht“ + tomē „der Schnitt“; vgl. die Anatomie, die Tomografie)",
  "erk_de": "Der kleinste Baustein eines Elements. Die Idee stammt von Demokrit (um 400 v. Chr.). Heute wissen wir: Es besteht aus Protonen, Neutronen und Elektronen – chemisch bleibt es aber ganz."
 },
 {
  "w": "das Proton",
  "fach": "Chemie",
  "ru": "протон",
  "h": "griech",
  "aus": "PRO-ton [ˈproːtɔn]",
  "her": "греч. prōton «первое»",
  "erk": "Положительная частица в ядре. Число протонов = порядковый номер = какой это элемент.",
  "bsp": [
   [
    "Der Wasserstoff hat ein Proton.",
    ""
   ]
  ],
  "lek": "../chemie/02-atom.html",
  "her_de": "griech. prōton „das Erste“",
  "erk_de": "Das positive Teilchen im Kern. Die Zahl der Protonen = die Ordnungszahl = welches Element es ist."
 },
 {
  "w": "das Neutron",
  "fach": "Chemie",
  "ru": "нейтрон",
  "h": "lat",
  "aus": "NEU-tron [ˈnɔɪ̯trɔn]",
  "her": "лат. neuter «ни тот, ни другой» (ср. neutral)",
  "erk": "Частица без заряда в ядре. Разное число нейтронов – разные изотопы.",
  "bsp": [
   [
    "Das Neutron ist elektrisch neutral.",
    ""
   ]
  ],
  "lek": "../chemie/02-atom.html",
  "her_de": "lat. neuter „keines von beiden“ (vgl. neutral)",
  "erk_de": "Teilchen ohne Ladung im Kern. Verschieden viele Neutronen ergeben verschiedene Isotope."
 },
 {
  "w": "die Ordnungszahl",
  "fach": "Chemie",
  "auch": "die Kernladungszahl, die Protonenzahl",
  "ru": "порядковый номер",
  "h": "germ",
  "aus": "ORD-nungs-zahl [ˈɔʁdnʊŋsˌtsaːl]",
  "her": "die Ordnung «порядок» (← лат. ordo) + die Zahl",
  "erk": "Число протонов в ядре = число электронов в нейтральном атоме = место в таблице Менделеева.",
  "bsp": [
   [
    "Kohlenstoff hat die Ordnungszahl 6.",
    ""
   ]
  ],
  "lek": "../chemie/02-atom.html"
 },
 {
  "w": "das Isotop",
  "fach": "Chemie",
  "ru": "изотоп",
  "h": "griech",
  "aus": "i-so-TOP [izoˈtoːp]",
  "her": "греч. isos «равный» + topos «место» – стоит на том же месте в таблице (topos – как в die Toponymie)",
  "erk": "Атомы одного элемента с разным числом нейтронов: ¹²C и ¹⁴C (радиоуглеродный метод).",
  "bsp": [
   [
    "C-14 ist ein radioaktives Isotop.",
    ""
   ]
  ],
  "lek": "../chemie/02-atom.html"
 },
 {
  "w": "das Valenzelektron",
  "fach": "Chemie",
  "auch": "das Außenelektron",
  "ru": "валентный (внешний) электрон",
  "h": "lat",
  "aus": "va-LENZ-e-lek-tron",
  "her": "лат. valentia «сила» (valere «быть сильным, стоить») + греч. ēlektron «янтарь»",
  "erk": "Электроны на внешней оболочке. Определяют, как атом реагирует и его валентность. Число = номер главной группы.",
  "bsp": [
   [
    "Natrium hat ein Valenzelektron.",
    ""
   ]
  ],
  "lek": "../chemie/02-atom.html"
 },
 {
  "w": "das Periodensystem",
  "fach": "Chemie",
  "auch": "das PSE, das Periodensystem der Elemente",
  "ru": "периодическая система (таблица Менделеева)",
  "h": "griech",
  "aus": "pe-RI-o-den-sys-tem",
  "her": "греч. periodos «круговорот» (peri «вокруг» + hodos «путь») + systēma «составленное целое»",
  "erk": "Таблица элементов по порядковому номеру; свойства повторяются периодически. Менделеев (1869) и Лотар Майер. Строка – период, столбец – группа.",
  "bsp": [
   [
    "Mendelejew ordnete 1869 das Periodensystem.",
    ""
   ]
  ],
  "lek": "../chemie/03-periodensystem.html",
  "links": [
   [
    "das Periodensystem",
    "https://de.wikipedia.org/wiki/Periodensystem"
   ]
  ]
 },
 {
  "w": "das Halogen",
  "fach": "Chemie",
  "ru": "галоген",
  "h": "griech",
  "aus": "ha-lo-GEN [haloˈɡeːn]",
  "her": "греч. hals «соль» + gennan «порождать» = «солеобразователь»",
  "erk": "Элементы VII главной группы (F, Cl, Br, I): не хватает одного электрона, очень активны, с металлами образуют соли.",
  "bsp": [
   [
    "Chlor ist ein Halogen.",
    ""
   ]
  ],
  "lek": "../chemie/03-periodensystem.html"
 },
 {
  "w": "das Edelgas",
  "fach": "Chemie",
  "ru": "инертный (благородный) газ",
  "h": "germ",
  "aus": "E-del-gas [ˈeːdl̩ɡaːs]",
  "her": "edel «благородный» – как Edelmetall: ни с кем не «связывается»; рус. «инертный» ← лат. iners «ленивый» (как Argon ← греч. argos «ленивый»)",
  "erk": "VIII главная группа (He, Ne, Ar): внешняя оболочка заполнена, почти не реагируют. Аргон – защитный газ при сварке.",
  "bsp": [
   [
    "Argon ist ein Edelgas.",
    ""
   ]
  ],
  "lek": "../chemie/03-periodensystem.html"
 },
 {
  "w": "das Getriebe",
  "fach": "Technik",
  "ru": "передача; редуктор; коробка передач",
  "h": "germ",
  "aus": "ge-TRIE-be [ɡəˈtʁiːbə]",
  "her": "от treiben «гнать, приводить в движение» + собирательная приставка ge- (как das Gebirge, das Gewässer): «всё, что приводит в движение»",
  "erk": "Механизм, который передаёт вращение от мотора к машине и меняет обороты, крутящий момент и направление.",
  "ver": "der Antrieb (привод), der Abtrieb (выход) – тот же корень treiben.",
  "bsp": [
   [
    "Das Auto hat ein Schaltgetriebe mit 6 Gängen.",
    ""
   ]
  ],
  "lek": "../technik/01-zahnradgetriebe.html"
 },
 {
  "w": "das Zahnrad",
  "fach": "Technik",
  "ru": "зубчатое колесо, шестерня",
  "h": "germ",
  "aus": "ZAHN-rad [ˈtsaːnʁaːt]",
  "her": "der Zahn «зуб» + das Rad «колесо» – буквально «зуб-колесо»",
  "erk": "Колесо с зубьями; зубья двух колёс входят друг в друга – «зуб за зуб».",
  "k": [
   "Zahnräder"
  ],
  "bsp": [
   [
    "Das kleine Zahnrad treibt das große an.",
    ""
   ]
  ],
  "lek": "../technik/01-zahnradgetriebe.html"
 },
 {
  "w": "die Übersetzung",
  "fach": "Technik",
  "auch": "das Übersetzungsverhältnis",
  "ru": "передаточное число (отношение)",
  "h": "germ",
  "aus": "Ü-ber-SET-zung [yːbɐˈzɛtsʊŋ]",
  "her": "über-setzen «перенести на другую сторону» (как паром через реку) – то же слово, что «перевод» с языка на язык",
  "erk": "i = z₂ / z₁ = n₁ / n₂. i > 1 – ins Langsame (понижающая), i < 1 – ins Schnelle (повышающая). Ступени перемножаются: i_ges = i₁ · i₂ · i₃.",
  "ver": "Русское «передача» – тоже «передать дальше»; по-немецки один корень и для языка, и для механики.",
  "bsp": [
   [
    "i = 36 : 12 = 3 – die Übersetzung ins Langsame.",
    ""
   ]
  ],
  "lek": "../technik/01-zahnradgetriebe.html"
 },
 {
  "w": "die Untersetzung",
  "fach": "Technik",
  "auch": "die Übersetzung ins Langsame",
  "ru": "понижающая передача, редукция",
  "h": "germ",
  "her": "unter «под, ниже» + setzen – «поставить ниже» (обороты становятся меньше)",
  "erk": "i > 1: обороты меньше, крутящий момент больше.",
  "bsp": [
   [
    "Die Untersetzung macht den Motor langsamer, aber stärker.",
    ""
   ]
  ],
  "lek": "../technik/01-zahnradgetriebe.html"
 },
 {
  "w": "die Drehzahl",
  "fach": "Technik",
  "ru": "частота вращения, обороты (об/мин)",
  "h": "germ",
  "aus": "DREH-zahl [ˈdʁeːtsaːl]",
  "her": "drehen «вращать» + die Zahl «число» – «число оборотов»",
  "erk": "Обозначение n, единица 1/min (min⁻¹). n₂ = n₁ / i.",
  "bsp": [
   [
    "Der Motor hat eine Drehzahl von 3000 1/min.",
    ""
   ]
  ],
  "lek": "../technik/01-zahnradgetriebe.html"
 },
 {
  "w": "das Drehmoment",
  "fach": "Technik",
  "ru": "крутящий момент",
  "h": "lat",
  "aus": "DREH-mo-ment [ˈdʁeːmoˌmɛnt]",
  "her": "drehen + das Moment ← лат. momentum «движущая сила» ← movimentum ← movere «двигать»",
  "erk": "«Сила вращения» на валу: M = F · r, единица Nm (ньютон-метр). В передаче: M₂ = M₁ · i (без потерь).",
  "ver": "der Moment (мгновение, мужск. род) и das Moment (момент силы, средн. род) – одно латинское слово, разный артикль!",
  "bsp": [
   [
    "Im 1. Gang ist das Drehmoment am Rad am größten.",
    ""
   ]
  ],
  "lek": "../technik/01-zahnradgetriebe.html"
 },
 {
  "w": "das Ritzel",
  "fach": "Technik",
  "ru": "малая шестерня; звёздочка (велосипед)",
  "h": "germ",
  "aus": "RIT-zel [ˈʁɪtsl̩]",
  "erk": "Маленькое (обычно ведущее) зубчатое колесо; на велосипеде – задние звёздочки.",
  "bsp": [
   [
    "Das Ritzel hat nur 11 Zähne.",
    ""
   ]
  ],
  "lek": "../technik/01-zahnradgetriebe.html"
 },
 {
  "w": "das Zwischenrad",
  "fach": "Technik",
  "ru": "промежуточное (паразитное) колесо",
  "h": "germ",
  "her": "zwischen «между» + das Rad",
  "erk": "Стоит между ведущим и ведомым колесом: меняет только направление вращения, передаточное число не меняет.",
  "bsp": [
   [
    "Mit dem Zwischenrad drehen beide Räder in dieselbe Richtung.",
    ""
   ]
  ],
  "lek": "../technik/01-zahnradgetriebe.html"
 },
 {
  "w": "die Welle",
  "fach": "Technik",
  "ru": "вал",
  "h": "germ",
  "her": "от wallen/wälzen «катить, вращать»; то же слово, что «волна» (die Welle im Meer)",
  "erk": "Вращающийся стержень, на котором сидят зубчатые колёса.",
  "ver": "die Welle = 1) вал, 2) волна (Radiowelle) – одно слово, два значения.",
  "bsp": [
   [
    "Auf der Zwischenwelle sitzen zwei Zahnräder.",
    ""
   ]
  ],
  "lek": "../technik/01-zahnradgetriebe.html"
 },
 {
  "w": "der Modul",
  "fach": "Technik",
  "ru": "модуль зацепления",
  "h": "lat",
  "aus": "MO-dul [ˈmoːdʊl]",
  "her": "лат. modulus «маленькая мера» ← modus «мера»",
  "erk": "«Размер зуба» в мм: d = m · z. Два колеса работают вместе только при одинаковом модуле.",
  "ver": "Achtung Artikel: der Modul (техника, математика) – но das Modul (блок, часть программы/курса).",
  "bsp": [
   [
    "Beide Zahnräder haben den Modul m = 2 mm.",
    ""
   ]
  ],
  "lek": "../technik/01-zahnradgetriebe.html"
 },
 {
  "w": "das ohmsche Gesetz",
  "fach": "Elektrotechnik",
  "ru": "закон Ома",
  "h": "germ",
  "k": [
   "Ohm",
   "ohmsches Gesetz",
   "U = R · I",
   "Ohmsches Gesetz"
  ],
  "her": "по имени Georg Simon Ohm (1789–1854), учитель математики и физики из Эрлангена, опубликовал закон в 1827 г. das Gesetz ← setzen «ставить» → «установленное, поставленное»",
  "erk": "I = U / R: ток растёт с напряжением и падает с сопротивлением. Единица сопротивления – das Ohm (Ω): 1 Ω = 1 V / 1 A. Действует точно только для «омических» сопротивлений (R постоянно).",
  "ver": "das Gesetz и setzen, der Satz (теорема) – одного корня. Пишут и «das Ohm'sche Gesetz», но по новой орфографии – «das ohmsche Gesetz» (с маленькой буквы).",
  "bsp": [
   [
    "U = R · I",
    "12 V = 4 Ω · 3 A"
   ]
  ],
  "lek": "etage-1/03-ohmsches-gesetz.html",
  "aus": "das OHM-sche ge-SETZ [ˈoːmʃə ɡəˈzɛts]",
  "her_de": "nach Georg Simon Ohm (1789–1854), Lehrer für Mathematik und Physik, veröffentlicht 1827. das Gesetz ← setzen „festsetzen“",
  "erk_de": "I = U / R: Der Strom steigt mit der Spannung und sinkt mit dem Widerstand. 1 Ω = 1 V / 1 A. Gilt genau nur für „ohmsche“ Widerstände (R bleibt gleich)."
 },
 {
  "w": "der Leitwert",
  "fach": "Elektrotechnik",
  "ru": "проводимость",
  "h": "germ",
  "auch": "der reziproke Widerstand",
  "k": [
   "G",
   "Siemens",
   "Leitwert",
   "Mho"
  ],
  "her": "нем. leiten «вести, проводить» + der Wert «величина» → «величина проводимости». Единица das Siemens (S) – по имени Werner von Siemens (1816–1892).",
  "erk": "Обратная величина сопротивления: G = 1 / R. Чем меньше R, тем больше G. 1 S = 1 / Ω. Наклон прямой на характеристике I(U) – это и есть G.",
  "ver": "Старое (американское) название единицы – «mho» = «ohm» задом наперёд, знак ℧.",
  "bsp": [
   [
    "G = 1 / R = 1 / 50 Ω = 0,02 S = 20 mS",
    ""
   ]
  ],
  "lek": "etage-1/03-ohmsches-gesetz.html",
  "aus": "LEIT-wert [ˈlaɪ̯tˌveːɐ̯t]",
  "her_de": "leiten + der Wert → „die Größe des Leitens“. Einheit das Siemens (S) – nach Werner von Siemens (1816–1892).",
  "erk_de": "Der Kehrwert des Widerstands: G = 1 / R. Je kleiner R, desto größer G. 1 S = 1 / Ω."
 },
 {
  "w": "die Kennlinie",
  "fach": "Elektrotechnik",
  "ru": "характеристика (график)",
  "h": "lat",
  "k": [
   "Kennlinie",
   "Kennlinien",
   "Strom-Spannungs-Kennlinie"
  ],
  "her": "нем. kennen «знать» + die Linie ← лат. linea «льняная нить, шнур» ← linum «лён» → «линия, по которой узнают (деталь)»",
  "erk": "График, показывающий, как ток зависит от напряжения (I от U). У омического резистора – прямая через ноль, у лампы накаливания – изогнутая, у диода – совсем другая. По характеристике «узнают» деталь.",
  "ver": "Родственники linea: das Lineal (линейка), linear, das Leinen (лён, полотно), линия, линейка.",
  "bsp": [
   [
    "Die Kennlinie eines ohmschen Widerstands ist eine Gerade.",
    ""
   ]
  ],
  "lek": "etage-1/03-ohmsches-gesetz.html",
  "aus": "KENN-li-ni-e [ˈkɛnˌliːni̯ə]"
 },
 {
  "w": "die Äquivalenzumformung",
  "fach": "Mathematik",
  "ru": "равносильное преобразование (уравнения)",
  "h": "lat",
  "auch": "die Umformung = „die Formel umstellen“ = „nach x auflösen“",
  "k": [
   "Umformung",
   "Formel umstellen",
   "auflösen",
   "umstellen",
   "äquivalent"
  ],
  "her": "лат. aequus «равный» + valere «стоить, иметь силу» → aequivalens «равноценный»; + нем. umformen «переделать форму»",
  "erk": "Действие, которое делают с обеими частями уравнения сразу (+, −, ·, :, √), так что уравнение остаётся верным – как весы в равновесии. Так «переставляют» формулу: U = R · I | : R → I = U / R.",
  "ver": "Родственники aequus: der Äquator (делит Землю на равные половины), adäquat, эквивалент. valere: die Valenz (валентность), die Valuta.",
  "bsp": [
   [
    "U = R · I   | : R   →   I = U / R",
    ""
   ]
  ],
  "lek": "kurs-1-mathematik/09-formeln-umstellen.html",
  "aus": "ä-qui-va-LENZ-um-for-mung [ɛkvivaˈlɛnt͡sʔʊmˌfɔʁmʊŋ]"
 },
 {
  "w": "der Kehrwert",
  "fach": "Mathematik",
  "ru": "обратная величина, обратное число",
  "h": "germ",
  "auch": "der reziproke Wert = das Reziproke",
  "k": [
   "Kehrwert",
   "reziprok",
   "Reziproke",
   "1/x"
  ],
  "her": "нем. kehren «поворачивать» (umkehren – перевернуть) + der Wert → «перевёрнутое число». reziprok ← лат. reciprocus «идущий туда и обратно»",
  "erk": "Дробь «переворачивают»: числитель и знаменатель меняются местами. Kehrwert от 2/3 – это 3/2, от 5 – это 1/5. Нужен для деления дробей и для параллельного соединения: 1/R = 1/R₁ + 1/R₂, а в конце – Kehrwert.",
  "ver": "kehren / umkehren / die Kehrseite (обратная сторона медали). Не путать с kehren «подметать» (der Besen kehrt) – это другое слово-омоним.",
  "bsp": [
   [
    "Der Kehrwert von 3/4 ist 4/3.",
    ""
   ],
   [
    "G = 1 / R – der Leitwert ist der Kehrwert des Widerstands",
    ""
   ]
  ],
  "lek": "kurs-1-mathematik/09-formeln-umstellen.html",
  "aus": "KEHR-wert [ˈkeːɐ̯ˌveːɐ̯t]"
 },
 {
  "w": "die Ladung",
  "fach": [
   "Elektrotechnik",
   "Chemie"
  ],
  "ru": "заряд (электрический)",
  "h": "germ",
  "auch": "die elektrische Ladung",
  "k": [
   "Q",
   "Ladung",
   "Ladungen",
   "elektrische Ladung"
  ],
  "her": "нем. laden «грузить, нагружать» → die Ladung «груз, загрузка». Заряд – это «груз» электричества на теле.",
  "erk": "Свойство частиц: протон заряжен положительно (+), электрон – отрицательно (−). Знак Q, единица – das Coulomb (C). Одноимённые заряды отталкиваются, разноимённые притягиваются. В химии: заряд иона (Na⁺, Cl⁻).",
  "ver": "Родственники: laden (заряжать, грузить), das Ladegerät (зарядное устройство), entladen (разряжать), die Ladung eines LKW (груз грузовика). Русское «заряд» ← «заряжать (ружьё)» – тоже «загрузить».",
  "bsp": [
   [
    "Gleiche Ladungen stoßen sich ab.",
    "одноимённые заряды отталкиваются"
   ],
   [
    "Q = I · t",
    "заряд = ток · время"
   ]
  ],
  "lek": "etage-1/01-ladung-strom-spannung.html",
  "aus": "LA-dung [ˈlaːdʊŋ]",
  "en": "the charge",
  "aus_en": "[tʃɑːdʒ]",
  "her_de": "laden „beladen“ → die Ladung „die Fracht“: die „Fracht“ an Elektrizität, die ein Körper trägt.",
  "erk_de": "Eigenschaft der Teilchen: das Proton ist positiv (+), das Elektron negativ (−). Formelzeichen Q, Einheit das Coulomb (C). Gleiche Ladungen stoßen sich ab, ungleiche ziehen sich an. In der Chemie: die Ladung eines Ions (Na⁺, Cl⁻)."
 },
 {
  "w": "das Coulomb",
  "fach": "Elektrotechnik",
  "ru": "кулон (единица заряда)",
  "h": "",
  "k": [
   "C",
   "Coulomb",
   "Kulon",
   "Kulong",
   "кулон"
  ],
  "her": "по имени французского физика Charles-Augustin de Coulomb (1736–1806), открывшего закон притяжения зарядов (закон Кулона, 1785).",
  "erk": "Единица заряда: 1 C = 1 A · 1 s – заряд, который проходит за 1 секунду при токе 1 ампер. Это примерно 6,24 · 10¹⁸ электронов. Имя французское, поэтому по-немецки читают по-французски: ку-ЛОН с носовым «он» в конце, «m» и «b» не произносятся. По-английски – КУ-лом [ˈkuːlɒm].",
  "ver": "Название единицы в немецком – среднего рода (das Coulomb), как das Volt, das Ampere, das Ohm. После числа – без множественного числа: 5 Coulomb.",
  "bsp": [
   [
    "1 Coulomb = 1 Ampere mal 1 Sekunde",
    ""
   ],
   [
    "Wie viel Coulomb sind 2 Amperestunden?",
    ""
   ]
  ],
  "lek": "etage-1/01-ladung-strom-spannung.html",
  "aus": "ku-LÕ [kuˈlõː] (по-французски, «ку-ЛОН»)",
  "sag": "Kulong",
  "en": "the coulomb",
  "aus_en": "[ˈkuːlɒm]",
  "her_de": "nach dem französischen Physiker Charles-Augustin de Coulomb (1736–1806), der das Gesetz der Kraft zwischen Ladungen fand (das coulombsche Gesetz, 1785).",
  "erk_de": "Einheit der Ladung: 1 C = 1 A · 1 s – die Ladung, die bei 1 Ampere in 1 Sekunde fließt. Das sind etwa 6,24 · 10¹⁸ Elektronen. Aussprache französisch: ku-LÕ, ohne m und b."
 },
 {
  "w": "das Ampere",
  "fach": "Elektrotechnik",
  "ru": "ампер (единица силы тока)",
  "h": "",
  "k": [
   "A",
   "Ampere",
   "Ampère"
  ],
  "her": "по имени французского физика André-Marie Ampère (1775–1836). В немецком пишется без значка: Ampere.",
  "erk": "Единица силы тока (der Strom, I). 1 A = 1 C / 1 s: каждую секунду через провод проходит 1 кулон заряда. Измеряют амперметром – последовательно.",
  "ver": "Род – средний: das Ampere (не der!). Так у всех единиц: das Volt, das Ohm, das Watt. После числа – без окончания: 16 Ampere. Родственники: das Amperemeter, die Amperestunde (Ah).",
  "bsp": [
   [
    "Die Sicherung hat 16 Ampere.",
    "предохранитель на 16 ампер"
   ]
  ],
  "lek": "etage-1/01-ladung-strom-spannung.html",
  "aus": "am-PÄR [amˈpɛːɐ̯]",
  "en": "the ampere / the amp",
  "aus_en": "[ˈæmpeə]",
  "her_de": "nach dem französischen Physiker André-Marie Ampère (1775–1836). Im Deutschen ohne Akzent: Ampere.",
  "erk_de": "Einheit der Stromstärke (I). 1 A = 1 C / 1 s: In jeder Sekunde fließt 1 Coulomb durch den Draht. Man misst mit dem Amperemeter – in Reihe."
 },
 {
  "w": "das Volt",
  "fach": "Elektrotechnik",
  "ru": "вольт (единица напряжения)",
  "h": "",
  "k": [
   "V",
   "Volt"
  ],
  "her": "по имени итальянского физика Alessandro Volta (1745–1827), создателя первой батареи (вольтов столб, 1800).",
  "erk": "Единица напряжения (die Spannung, U). Батарейка – 1,5 V, автомобильный аккумулятор – 12 V, розетка – 230 V.",
  "ver": "Род средний: das Volt. После числа без окончания: 230 Volt. Родственники: das Voltmeter, die Voltaische Säule (вольтов столб).",
  "bsp": [
   [
    "Die Steckdose hat 230 Volt.",
    "в розетке 230 вольт"
   ]
  ],
  "lek": "etage-1/01-ladung-strom-spannung.html",
  "aus": "VOLT [vɔlt]",
  "en": "the volt",
  "aus_en": "[vəʊlt]",
  "her_de": "nach dem italienischen Physiker Alessandro Volta (1745–1827), der die erste Batterie baute (die Volta-Säule, 1800).",
  "erk_de": "Einheit der Spannung (U). Batterie 1,5 V, Autobatterie 12 V, Steckdose 230 V."
 },
 {
  "w": "das Ohm",
  "fach": "Elektrotechnik",
  "ru": "ом (единица сопротивления)",
  "h": "",
  "k": [
   "Ω",
   "Ohm",
   "Omega"
  ],
  "her": "по имени немецкого физика Georg Simon Ohm (1789–1854). Знак – греческая буква das Omega (Ω).",
  "erk": "Единица сопротивления (der Widerstand, R). 1 Ω = 1 V / 1 A. Знак Ω выбрали, потому что «O» уже занято нулём.",
  "ver": "Род средний: das Ohm. После числа без окончания: 470 Ohm. Родственники: das ohmsche Gesetz, das Ohmmeter. Не путать с der Ohm (старое слово «дядя»).",
  "bsp": [
   [
    "Der Widerstand hat 100 Ohm.",
    ""
   ]
  ],
  "lek": "etage-1/03-ohmsches-gesetz.html",
  "aus": "OHM [oːm]",
  "en": "the ohm",
  "aus_en": "[əʊm]",
  "her_de": "nach dem deutschen Physiker Georg Simon Ohm (1789–1854). Das Zeichen ist der griechische Buchstabe das Omega (Ω).",
  "erk_de": "Einheit des Widerstands (R). 1 Ω = 1 V / 1 A. Man nahm Ω, weil ein „O“ leicht mit der Null verwechselt wird."
 },
 {
  "w": "das Elektron",
  "fach": [
   "Chemie",
   "Elektrotechnik"
  ],
  "ru": "электрон",
  "h": "griech",
  "k": [
   "e",
   "e⁻",
   "Elektronen"
  ],
  "her": "греч. ēlektron «янтарь». Натёртый янтарь притягивает бумажки – отсюда и die Elektrizität.",
  "erk": "Отрицательно заряженная частица в оболочке атома. Электрический ток в металле – это движение электронов. Заряд одного электрона – die Elementarladung.",
  "ver": "Родственники: die Elektrizität, die Elektronik, der Elektriker. Мн. число: die Elektronen.",
  "bsp": [
   [
    "Das Elektron ist negativ geladen.",
    ""
   ]
  ],
  "lek": "etage-1/01-ladung-strom-spannung.html",
  "aus": "E-lek-tron [ˈeːlɛktʁɔn]",
  "en": "the electron",
  "aus_en": "[ɪˈlektrɒn]",
  "her_de": "griech. ēlektron „der Bernstein“. Geriebener Bernstein zieht Papierschnipsel an – daher die Elektrizität.",
  "erk_de": "Negativ geladenes Teilchen in der Hülle des Atoms. Der Strom im Metall ist die Bewegung der Elektronen. Die Ladung eines Elektrons ist die Elementarladung."
 },
 {
  "w": "die Elementarladung",
  "fach": [
   "Elektrotechnik",
   "Chemie"
  ],
  "ru": "элементарный заряд",
  "h": "lat",
  "k": [
   "e",
   "Elementarladung"
  ],
  "her": "лат. elementum «первоначало, основа» + нем. die Ladung → «самый маленький, основной заряд»",
  "erk": "Самый маленький заряд в природе – заряд одного электрона или протона: e = 1,6 · 10⁻¹⁹ C.",
  "ver": "Родственники: das Element (элемент), elementar (элементарный, простейший).",
  "bsp": [
   [
    "e = 1,6 · 10⁻¹⁹ C",
    ""
   ]
  ],
  "lek": "etage-1/01-ladung-strom-spannung.html",
  "aus": "e-le-men-TAR-la-dung [elemɛnˈtaːɐ̯ˌlaːdʊŋ]",
  "en": "the elementary charge",
  "aus_en": "[ˌelɪˈmentəri tʃɑːdʒ]",
  "her_de": "lat. elementum „der Grundstoff, der Anfang“ + die Ladung → „die Grundladung“",
  "erk_de": "Die kleinste Ladung in der Natur – die Ladung eines Elektrons oder Protons: e = 1,6 · 10⁻¹⁹ C."
 },
 {
  "w": "die Amperestunde",
  "fach": "Elektrotechnik",
  "ru": "ампер-час",
  "h": "",
  "k": [
   "Ah",
   "Amperestunde",
   "Amperestunden"
  ],
  "her": "das Ampere + die Stunde «час»",
  "erk": "Единица заряда для аккумуляторов: 1 Ah = 1 A · 3600 s = 3600 C. Автомобильный аккумулятор 60 Ah может час отдавать ток 60 A (в теории).",
  "bsp": [
   [
    "2 Ah = 7200 Coulomb",
    ""
   ]
  ],
  "lek": "etage-1/01-ladung-strom-spannung.html",
  "aus": "am-PÄR-stun-de [amˈpɛːɐ̯ˌʃtʊndə]",
  "en": "the ampere-hour",
  "aus_en": "[ˈæmpeər aʊə]"
 },
 {
  "w": "die Ernährungswissenschaft",
  "fach": "Ernährung",
  "ru": "наука о питании",
  "auch": "die Ökotrophologie (Studienfach)",
  "h": "germ",
  "her": "die Ernährung (от nähren «кормить») + die Wissenschaft «наука»",
  "erk": "Наука о том, из чего состоит еда и что с ней происходит в теле. Объединяет химию, биохимию, анатомию, физиологию и микробиологию.",
  "bsp": [
   [
    "Die Ernährungswissenschaft erklärt, warum Fett satt macht.",
    ""
   ]
  ],
  "lek": "../ernaehrung/index.html",
  "aus": "er-NÄ-rungs-wis-sen-schaft [ɛɐ̯ˈnɛːʁʊŋsˌvɪsn̩ʃaft]",
  "en": "the nutrition science",
  "aus_en": "[njuːˈtrɪʃn ˈsaɪəns]"
 },
 {
  "w": "die Ökotrophologie",
  "fach": "Ernährung",
  "ru": "экотрофология (наука о питании и домашнем хозяйстве)",
  "auch": "die Ernährungswissenschaft",
  "h": "griech",
  "k": [
   "Ökotrophologie",
   "Oekotrophologie",
   "Ökotrophologe"
  ],
  "her": "греч. oíkos «дом, хозяйство» + trophḗ «питание, корм» + lógos «учение» → «учение о питании в домашнем хозяйстве»",
  "erk": "Так в Германии называется учебная специальность в университетах: питание + ведение хозяйства. Специалист – der Ökotrophologe / die Ökotrophologin.",
  "ver": "oíkos – тот же корень в die Ökonomie (экономика, «законы хозяйства»), die Ökologie («учение о доме-природе»). trophḗ – в die Atrophie (атрофия, «без питания»).",
  "bsp": [
   [
    "Sie hat Ökotrophologie studiert.",
    ""
   ]
  ],
  "lek": "../ernaehrung/index.html",
  "aus": "ö-ko-tro-fo-lo-GIE [økotʁofoloˈɡiː]",
  "en": "the home economics and nutrition science",
  "aus_en": "[həʊm ˌiːkəˈnɒmɪks]"
 },
 {
  "w": "der Nährstoff",
  "fach": "Ernährung",
  "ru": "питательное вещество",
  "h": "germ",
  "k": [
   "Nährstoffe",
   "Makronährstoff",
   "Mikronährstoff"
  ],
  "her": "nähren «кормить» + der Stoff «вещество»",
  "erk": "Вещество из еды, которое нужно телу: углеводы, белки, жиры, витамины, минералы, вода.",
  "bsp": [
   [
    "Eiweiß ist ein wichtiger Nährstoff.",
    ""
   ]
  ],
  "lek": "../ernaehrung/01-naehrstoffe.html",
  "aus": "NÄR-stoff [ˈnɛːɐ̯ʃtɔf]",
  "en": "the nutrient",
  "aus_en": "[ˈnjuːtriənt]"
 },
 {
  "w": "das Kohlenhydrat",
  "fach": [
   "Ernährung",
   "Chemie"
  ],
  "ru": "углевод",
  "h": "griech",
  "k": [
   "Kohlenhydrate"
  ],
  "her": "die Kohle (углерод C) + греч. hýdor «вода» (H₂O) → «уголь + вода»",
  "erk": "Формула похожа на Cₙ(H₂O)ₘ – как будто углерод с водой. Сахар, крахмал, клетчатка. Даёт 4 ккал на грамм.",
  "ver": "Русское «угле-вод» – точная калька (Lehnübersetzung) немецкого слова!",
  "bsp": [
   [
    "Brot enthält viele Kohlenhydrate.",
    ""
   ]
  ],
  "lek": "../ernaehrung/01-naehrstoffe.html",
  "aus": "KO-len-hy-drat [ˈkoːlənhyˌdʁaːt]",
  "en": "the carbohydrate",
  "aus_en": "[ˌkɑːbəʊˈhaɪdreɪt]"
 },
 {
  "w": "das Eiweiß",
  "fach": "Ernährung",
  "ru": "белок",
  "auch": "das Protein",
  "h": "germ",
  "k": [
   "Eiweiße",
   "Protein",
   "Proteine"
  ],
  "her": "das Ei + weiß → «белое в яйце» (яичный белок)",
  "erk": "Белки состоят из аминокислот и содержат азот N. Строительный материал мышц, органов, ферментов. 4 ккал на грамм.",
  "ver": "Русское «белок» тоже от «белый» – как немецкое Ei-weiß.",
  "bsp": [
   [
    "Quark hat viel Eiweiß.",
    ""
   ]
  ],
  "lek": "../ernaehrung/01-naehrstoffe.html",
  "aus": "EI-weiß [ˈaɪ̯vaɪ̯s]",
  "en": "the protein",
  "aus_en": "[ˈprəʊtiːn]"
 },
 {
  "w": "das Protein",
  "fach": [
   "Ernährung",
   "Chemie"
  ],
  "ru": "белок (протеин)",
  "auch": "das Eiweiß",
  "h": "griech",
  "k": [
   "Proteine"
  ],
  "her": "греч. prōteîos «первый, главнейший» ← prôtos «первый»",
  "erk": "Название дал в 1838 году голландский химик Мульдер (по совету Берцелиуса): белок считали главным веществом жизни.",
  "ver": "prôtos – тот же корень в der Prototyp (прототип), das Protokoll, das Proton («первая» частица атома).",
  "bsp": [
   [
    "Proteine bestehen aus Aminosäuren.",
    ""
   ]
  ],
  "lek": "../ernaehrung/01-naehrstoffe.html",
  "aus": "pro-te-IN [pʁoteˈiːn]",
  "en": "the protein",
  "aus_en": "[ˈprəʊtiːn]"
 },
 {
  "w": "das Fett",
  "fach": "Ernährung",
  "ru": "жир",
  "h": "germ",
  "k": [
   "Fette"
  ],
  "her": "древнегерм. *faita- «жирный, откормленный»",
  "erk": "Запас энергии: 9 ккал на грамм – больше чем вдвое больше, чем углеводы или белки.",
  "ver": "Англ. fat – то же слово.",
  "bsp": [
   [
    "Butter besteht zu 82 % aus Fett.",
    ""
   ]
  ],
  "lek": "../ernaehrung/01-naehrstoffe.html",
  "aus": "FETT [fɛt]",
  "en": "the fat",
  "aus_en": "[fæt]"
 },
 {
  "w": "der Ballaststoff",
  "fach": "Ernährung",
  "ru": "пищевое волокно (клетчатка)",
  "h": "germ",
  "k": [
   "Ballaststoffe"
  ],
  "her": "der Ballast «балласт, лишний груз» + der Stoff",
  "erk": "Часть растений, которую человек сам не переваривает. Раньше считали «балластом» – сегодня знают: это корм для бактерий кишечника.",
  "bsp": [
   [
    "Vollkornbrot hat viele Ballaststoffe.",
    ""
   ]
  ],
  "lek": "../ernaehrung/01-naehrstoffe.html",
  "aus": "BAL-last-stoff [ˈbalastˌʃtɔf]",
  "en": "the dietary fibre",
  "aus_en": "[ˈdaɪətəri ˈfaɪbə]"
 },
 {
  "w": "die Glukose",
  "fach": [
   "Ernährung",
   "Chemie"
  ],
  "ru": "глюкоза",
  "auch": "der Traubenzucker",
  "h": "griech",
  "k": [
   "Glucose",
   "Traubenzucker"
  ],
  "her": "греч. glykýs «сладкий» + -ose (окончание химиков для сахаров)",
  "erk": "Главный сахар в крови, C₆H₁₂O₆. Из него клетки получают энергию: C₆H₁₂O₆ + 6 O₂ → 6 CO₂ + 6 H₂O.",
  "ver": "glykýs – в слове das Glykogen (запасной сахар в печени) и das Glyzerin.",
  "bsp": [
   [
    "Die Glukose geht ins Blut.",
    ""
   ]
  ],
  "lek": "../ernaehrung/01-naehrstoffe.html",
  "aus": "glu-KO-se [ɡluˈkoːzə]",
  "en": "the glucose",
  "aus_en": "[ˈɡluːkəʊs]"
 },
 {
  "w": "die Stärke",
  "fach": "Ernährung",
  "ru": "крахмал",
  "h": "germ",
  "her": "stark «сильный» – крахмалом «укрепляли» (крахмалили) бельё",
  "erk": "Длинная цепочка из множества молекул глюкозы. Есть в хлебе, картофеле, макаронах.",
  "bsp": [
   [
    "Kartoffeln enthalten viel Stärke.",
    ""
   ]
  ],
  "lek": "../ernaehrung/01-naehrstoffe.html",
  "aus": "SCHTER-ke [ˈʃtɛʁkə]",
  "en": "the starch",
  "aus_en": "[stɑːtʃ]"
 },
 {
  "w": "das Enzym",
  "fach": [
   "Ernährung",
   "Chemie"
  ],
  "ru": "фермент (энзим)",
  "h": "griech",
  "k": [
   "Enzyme"
  ],
  "her": "греч. en «в» + zýmē «закваска» → «то, что в закваске»",
  "erk": "Белок-ускоритель: заставляет реакцию в теле идти быстро и при 37 °C. Например, das Pepsin в желудке режет белки.",
  "ver": "Русское «фермент» ← лат. fermentum «закваска, брожение». Оба слова – про тесто и брожение!",
  "bsp": [
   [
    "Enzyme zerlegen die Nahrung.",
    ""
   ]
  ],
  "lek": "../ernaehrung/01-naehrstoffe.html",
  "aus": "en-TSÜM [ɛnˈt͡syːm]",
  "en": "the enzyme",
  "aus_en": "[ˈenzaɪm]"
 },
 {
  "w": "die Kalorie",
  "fach": "Ernährung",
  "ru": "калория",
  "h": "lat",
  "k": [
   "Kalorien",
   "Kilokalorie",
   "kcal"
  ],
  "her": "лат. calor «тепло»",
  "erk": "Мера энергии: 1 ккал нагревает 1 литр воды на 1 °C. 1 kcal = 4,184 kJ; 1 kWh = 860 kcal.",
  "bsp": [
   [
    "Ein Apfel hat etwa 80 Kalorien.",
    ""
   ]
  ],
  "lek": "../ernaehrung/01-naehrstoffe.html",
  "aus": "ka-lo-RIE [kaloˈʁiː]",
  "en": "the calorie",
  "aus_en": "[ˈkæləri]"
 },
 {
  "w": "der Stoffwechsel",
  "fach": "Ernährung",
  "ru": "обмен веществ (метаболизм)",
  "auch": "der Metabolismus",
  "h": "germ",
  "her": "der Stoff «вещество» + der Wechsel «смена, обмен»",
  "erk": "Все химические реакции в теле: еда разбирается, из неё строится новое, остаток выводится.",
  "ver": "der Metabolismus ← греч. metabolḗ «перемена». Русское «обмен веществ» – калька немецкого.",
  "bsp": [
   [
    "Im Alter wird der Stoffwechsel langsamer.",
    ""
   ]
  ],
  "lek": "../ernaehrung/index.html",
  "aus": "SCHTOF-wech-sel [ˈʃtɔfˌvɛksl̩]",
  "en": "the metabolism",
  "aus_en": "[məˈtæbəlɪzəm]"
 },
 {
  "w": "die Verdauung",
  "fach": [
   "Ernährung",
   "Anatomie"
  ],
  "ru": "пищеварение",
  "h": "germ",
  "k": [
   "verdauen"
  ],
  "her": "verdauen ← древневерхненем. firdouwen «размягчать, растворять»",
  "erk": "Разложение еды на маленькие молекулы, которые могут пройти в кровь.",
  "bsp": [
   [
    "Die Verdauung beginnt schon im Mund.",
    ""
   ]
  ],
  "lek": "../ernaehrung/index.html",
  "aus": "fer-DAU-ung [fɛɐ̯ˈdaʊ̯ʊŋ]",
  "en": "the digestion",
  "aus_en": "[daɪˈdʒestʃən]"
 },
 {
  "w": "die Anatomie",
  "fach": "Anatomie",
  "ru": "анатомия",
  "h": "griech",
  "her": "греч. anatomḗ «рассечение» ← ana- «вверх, по» + témnein «резать»",
  "erk": "Наука о строении тела. Её изучали, вскрывая тело – отсюда название.",
  "ver": "témnein «резать» – и в das Atom: a-tomos «неразрезаемый».",
  "bsp": [
   [
    "In der Anatomie lernt man die Organe kennen.",
    ""
   ]
  ],
  "lek": "../anatomie/index.html",
  "aus": "a-na-to-MIE [anatoˈmiː]",
  "en": "the anatomy",
  "aus_en": "[əˈnætəmi]"
 },
 {
  "w": "die Physiologie",
  "fach": "Anatomie",
  "ru": "физиология",
  "h": "griech",
  "her": "греч. phýsis «природа» + lógos «учение»",
  "erk": "Наука о том, как работают органы. Анатомия – «схема», физиология – «как схема работает».",
  "ver": "phýsis – и в die Physik.",
  "bsp": [
   [
    "Die Physiologie erklärt, wie das Herz arbeitet.",
    ""
   ]
  ],
  "lek": "../anatomie/index.html",
  "aus": "fü-zi-o-lo-GIE [fyzioloˈɡiː]",
  "en": "the physiology",
  "aus_en": "[ˌfɪziˈɒlədʒi]"
 },
 {
  "w": "die Speiseröhre",
  "fach": [
   "Anatomie",
   "Ernährung"
  ],
  "ru": "пищевод",
  "auch": "der Ösophagus",
  "h": "germ",
  "k": [
   "Ösophagus"
  ],
  "her": "die Speise «пища» + die Röhre «труба» → «пищевая труба»",
  "erk": "Трубка ок. 25 см от глотки до желудка. Не защищена от кислоты.",
  "ver": "der Ösophagus ← греч. oisophágos «несущий съеденное». Русское «пище-вод» – того же типа: «то, что ведёт пищу».",
  "bsp": [
   [
    "Die Speiseröhre führt zum Magen.",
    ""
   ]
  ],
  "lek": "../ernaehrung/02-magen-sodbrennen.html",
  "aus": "SCHPAI-ze-rö-re [ˈʃpaɪ̯zəˌʁøːʁə]",
  "en": "the oesophagus",
  "aus_en": "[iˈsɒfəɡəs]"
 },
 {
  "w": "der Magen",
  "fach": [
   "Anatomie",
   "Ernährung"
  ],
  "ru": "желудок",
  "h": "germ",
  "her": "древнегерм. *magō «мешок, желудок»",
  "erk": "Мешок из мышц объёмом ок. 1,5 л. Выделяет соляную кислоту и пепсин.",
  "ver": "Англ. maw (пасть, утроба животного) – родственное слово.",
  "bsp": [
   [
    "Mir tut der Magen weh.",
    ""
   ]
  ],
  "lek": "../ernaehrung/02-magen-sodbrennen.html",
  "aus": "MA-gen [ˈmaːɡn̩]",
  "en": "the stomach",
  "aus_en": "[ˈstʌmək]"
 },
 {
  "w": "der Schließmuskel",
  "fach": [
   "Anatomie",
   "Ernährung"
  ],
  "ru": "сфинктер (мышца-замыкатель)",
  "auch": "der Sphinkter",
  "h": "griech",
  "k": [
   "Sphinkter",
   "Ösophagussphinkter"
  ],
  "her": "schließen «закрывать» + der Muskel; der Sphinkter ← греч. sphíngein «стягивать, душить»",
  "erk": "Кольцевая мышца-«клапан». Нижний сфинктер пищевода не даёт желудочному соку подниматься вверх.",
  "ver": "От sphíngein – и die Sphinx (Сфинкс, «душительница»). der Muskel ← лат. musculus «мышонок» – мышца под кожей бегает, как мышка.",
  "bsp": [
   [
    "Der Schließmuskel funktioniert wie ein Rückschlagventil.",
    ""
   ]
  ],
  "lek": "../ernaehrung/02-magen-sodbrennen.html",
  "aus": "SCHLIS-mus-kel [ˈʃliːsˌmʊskl̩]",
  "en": "the sphincter",
  "aus_en": "[ˈsfɪŋktə]"
 },
 {
  "w": "die Salzsäure",
  "fach": [
   "Chemie",
   "Ernährung"
  ],
  "ru": "соляная кислота",
  "h": "germ",
  "k": [
   "HCl",
   "Magensäure"
  ],
  "her": "das Salz + die Säure: раньше её получали из поваренной соли",
  "erk": "HCl. В воде: HCl → H⁺ + Cl⁻. Желудочный сок с ней имеет pH 1–2.",
  "bsp": [
   [
    "Der Magen bildet Salzsäure.",
    ""
   ]
  ],
  "lek": "../ernaehrung/02-magen-sodbrennen.html",
  "aus": "ZALTS-zoi-re [ˈzalt͡sˌzɔɪ̯ʁə]",
  "en": "the hydrochloric acid",
  "aus_en": "[ˌhaɪdrəˈklɒrɪk ˈæsɪd]"
 },
 {
  "w": "der pH-Wert",
  "fach": [
   "Chemie",
   "Ernährung"
  ],
  "ru": "водородный показатель pH",
  "h": "lat",
  "k": [
   "pH",
   "pH-Wert"
  ],
  "her": "лат. potentia hydrogenii «сила водорода»; ввёл датский химик Сёренсен (1909)",
  "erk": "Шкала кислотности 0–14: 7 – нейтрально, меньше – кислое, больше – щелочное. Шаг 1 = в 10 раз (логарифм).",
  "bsp": [
   [
    "Der Magensaft hat einen pH-Wert von 1 bis 2.",
    ""
   ]
  ],
  "lek": "../ernaehrung/02-magen-sodbrennen.html",
  "aus": "pe-HA-wert [peːˈhaːˌveːɐ̯t]",
  "en": "the pH value",
  "aus_en": "[ˌpiː ˈeɪtʃ ˈvæljuː]"
 },
 {
  "w": "das Sodbrennen",
  "fach": "Ernährung",
  "ru": "изжога",
  "h": "germ",
  "her": "средневерхненем. sōt «кипение» (как sieden, der Sud) + brennen «жечь»",
  "erk": "Жжение за грудиной, когда желудочный сок попадает в пищевод.",
  "ver": "Англ. heartburn – «жжение в сердце», потому что болит на уровне сердца.",
  "bsp": [
   [
    "Nach fettem Essen bekomme ich Sodbrennen.",
    ""
   ]
  ],
  "lek": "../ernaehrung/02-magen-sodbrennen.html",
  "aus": "ZOT-bren-nen [ˈzoːtˌbʁɛnən]",
  "en": "the heartburn",
  "aus_en": "[ˈhɑːtbɜːn]"
 },
 {
  "w": "der Reflux",
  "fach": "Ernährung",
  "ru": "рефлюкс (обратный заброс)",
  "h": "lat",
  "k": [
   "Refluxkrankheit"
  ],
  "her": "лат. re- «назад» + fluxus «течение» ← fluere «течь»",
  "erk": "Обратное течение желудочного содержимого в пищевод. Если часто – die Refluxkrankheit (рефлюксная болезнь).",
  "ver": "Лат. fluere «течь» – и в das Fluid, der Einfluss/die Influenz (in-fluere «втекать»), англ. fluent «беглый (о речи)». А der Fluss – германское слово, не родственное.",
  "bsp": [
   [
    "Reflux kommt oft nachts im Liegen.",
    ""
   ]
  ],
  "lek": "../ernaehrung/02-magen-sodbrennen.html",
  "aus": "re-FLUX [ʁeˈflʊks]",
  "en": "the reflux",
  "aus_en": "[ˈriːflʌks]"
 },
 {
  "w": "der Windbeutel",
  "fach": "Ernährung",
  "ru": "заварное пирожное, профитроль",
  "auch": "das Profiterol",
  "h": "germ",
  "k": [
   "Windbeutel",
   "Profiterole",
   "Brandteig"
  ],
  "her": "der Wind «ветер» + der Beutel «мешочек» → «мешочек с ветром»: тесто (der Brandteig) в духовке раздувается паром и внутри становится пустым",
  "erk": "Пустой шарик из заварного теста, наполненный сливочным кремом. Мало теста, много крема: жир + сахар. Целая пачка (250 г) – это несколько сотен ккал, вечером – типичный повод для изжоги.",
  "ver": "В переносном смысле der Windbeutel – «пустой, ненадёжный человек, болтун» (внутри только воздух). Русское «профитроль» ← франц. profiterole «маленькая прибыль, угощение».",
  "bsp": [
   [
    "Gestern Abend habe ich zu viele Windbeutel gegessen.",
    ""
   ],
   [
    "Er ist ein Windbeutel – er verspricht viel und tut nichts.",
    "переносный смысл"
   ]
  ],
  "lek": "../ernaehrung/spiel-magen.html",
  "aus": "WIND-boi-tel [ˈvɪntˌbɔɪ̯tl̩]",
  "en": "the cream puff",
  "aus_en": "[kriːm pʌf]"
 },
 {
  "w": "das Quiz",
  "fach": "Elektrotechnik",
  "ru": "викторина, квиз (игра в вопросы и ответы)",
  "auch": "das Ratespiel, die Wissensabfrage",
  "h": "engl",
  "k": [
   "Quiz",
   "Elektro-Quiz",
   "Quizsendung",
   "Test",
   "der Test",
   "викторина",
   "квиз"
  ],
  "her": "Из английского quiz. Происхождение самого английского слова неизвестно. Впервые записано около 1780 года, тогда оно значило «чудак, странный человек», а также «шутка, розыгрыш». Есть известная легенда: в 1791 году директор театра в Дублине Ричард Дейли поспорил, что за один день введёт в язык новое слово, и велел написать мелом «QUIZ» на стенах по всему городу. Но это сказка – слово уже было в ходу раньше. Значение «проверка знаний, опрос» появилось в середине XIX века в Америке (возможно, под влиянием inquisitive «любопытный»). В немецкий язык слово пришло в XX веке вместе с викторинами по радио и телевидению.",
  "her_de": "Aus dem Englischen: quiz. Woher das englische Wort selbst kommt, weiß man nicht. Zuerst aufgeschrieben um 1780 – damals hieß es „komischer Kauz, Sonderling“ und auch „Scherz, Streich“. Eine bekannte Legende: 1791 soll der Dubliner Theaterdirektor Richard Daly gewettet haben, an einem Tag ein neues Wort in Umlauf zu bringen, und ließ „QUIZ“ mit Kreide an die Wände der Stadt schreiben. Das ist aber nur eine Geschichte – das Wort gab es schon vorher. Die Bedeutung „Wissensprüfung, Befragung“ entstand Mitte des 19. Jahrhunderts in Amerika (vielleicht beeinflusst von inquisitive – „neugierig“). Ins Deutsche kam das Wort im 20. Jahrhundert mit den Quizsendungen im Radio und Fernsehen.",
  "erk": "Игра в вопросы и ответы, где проверяют знания – часто с очками, процентами или призами. Отличие: der Test – проверка в учёбе (в конце модуля), das Quiz – то же, но в виде игры, для удовольствия. Мн. число: die Quiz. Сопутствующее: der Quizmaster (ведущий), die Quizsendung (передача-викторина).",
  "erk_de": "Ein Frage-und-Antwort-Spiel, bei dem man sein Wissen prüft – oft mit Punkten, Prozenten oder Preisen. Der Unterschied: der Test prüft das Gelernte (z. B. am Ende eines Moduls), das Quiz ist dasselbe als Spiel, zum Spaß. Die Mehrzahl: die Quiz. Dazu: der Quizmaster (der Spielleiter), die Quizsendung.",
  "ver": "Ähnliche Wörter: der Test (aus dem Englischen, dort ← lat. testum „Tontopf“ für Metallproben), die Prüfung, die Lernkontrolle. Englisch quizzical „spöttisch, fragend“ stammt aus der alten Bedeutung „Sonderling“.",
  "bsp": [
   [
    "Am Ende jedes Moduls gibt es einen kleinen Test, später ein großes Quiz.",
    ""
   ],
   [
    "Wer wird Millionär? ist ein bekanntes Quiz im Fernsehen.",
    "Quizsendung"
   ]
  ],
  "lek": "grundkurs/01-atom-ladung.html#abschnitt-test",
  "aus": "KWISS [kvɪs]",
  "en": "the quiz",
  "aus_en": "[kwɪz]"
 },
 {
  "w": "der Komet",
  "fach": "Astronomie",
  "auch": "der Schweifstern",
  "k": [
   "Komet",
   "Kometen",
   "Schweifstern"
  ],
  "ru": "комета",
  "h": "griech",
  "her": "греч. komḗtēs «длинноволосый» ← kómē «волосы»: хвост кометы похож на развевающиеся волосы. Немецкое der Schweifstern – дословно «звезда с хвостом».",
  "her_de": "griechisch komḗtēs „der Langhaarige“ ← kómē „das Haar“: der Schweif sieht aus wie wehendes Haar.",
  "erk": "Глыба изо льда, пыли и камня, оставшаяся с рождения Солнечной системы. Возле Солнца лёд испаряется – появляются кома (облако) и хвост.",
  "erk_de": "ein Brocken aus Eis, Staub und Gestein aus der Entstehungszeit des Sonnensystems. Nahe der Sonne verdampft das Eis – es entstehen die Koma (die Hülle) und der Schweif.",
  "ver": "DE die Koma (die Hülle des Kometen) · EN comet · RU комета, кома",
  "bsp": [
   [
    "Der Komet 67P/Tschurjumow-Gerassimenko ist etwa 4 km groß.",
    "die Rosetta-Mission"
   ]
  ],
  "lek": "../astronomie/rosetta.html",
  "en": "the comet",
  "aus_en": "[ˈkɒmɪt]"
 },
 {
  "w": "das Swing-by",
  "fach": [
   "Astronomie",
   "Technik"
  ],
  "auch": "das Fly-by, die Gravitationsumlenkung, das Schwerkraftmanöver",
  "k": [
   "Swing-by",
   "Swingby",
   "Fly-by",
   "Gravitationsumlenkung",
   "Schwerkraftmanöver"
  ],
  "ru": "гравитационный манёвр («праща»)",
  "h": "engl",
  "her": "англ. to swing by – дословно «пролететь мимо, качнувшись». Русское «гравитационный манёвр»; в шутку – «праща».",
  "her_de": "englisch to swing by „vorbeischwingen“.",
  "erk": "Зонд пролетает близко к планете; её притяжение разворачивает и разгоняет его – планета отдаёт ничтожную часть своей энергии движения. Так «Розетта» получила скорость без топлива.",
  "erk_de": "Eine Sonde fliegt nah an einem Planeten vorbei; seine Schwerkraft lenkt sie um und macht sie schneller – der Planet gibt einen winzigen Teil seiner Bewegungsenergie ab. So holte Rosetta Schwung ohne Treibstoff.",
  "ver": "DE schwingen, der Schwung · EN swing, fly-by, gravity assist · RU гравитационный манёвр",
  "bsp": [
   [
    "Rosetta machte vier Swing-bys: dreimal an der Erde, einmal am Mars.",
    ""
   ]
  ],
  "lek": "../astronomie/rosetta.html",
  "en": "the swing-by / gravity assist",
  "aus_en": "[ˈswɪŋ baɪ]"
 }
];
