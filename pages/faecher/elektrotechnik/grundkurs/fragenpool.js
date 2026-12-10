// ============================================================
// Der Fragenpool – Grundkurs Elektrik für die Werkstatt
// 2026-12-10 · angelegt mit Claude
// DE: Alle Testfragen des Grundkurses an EINEM Ort. Jedes Modul zeigt am Ende
//     nur seine eigenen Fragen (modul: 1, 2 …). Später holt sich das große
//     „Elektro-Quiz“ die Fragen aus allen Modulen von hier.
// RU: Все вопросы курса в одном месте («копилка вопросов»). Модуль берёт свои,
//     будущий большой Elektro-Quiz – из всех модулей.
//
// Fragetypen / типы вопросов:
//   typ: "wahl"      – eine Antwort aus mehreren; a: [Antworten], r: Nummer der richtigen (ab 0)
//   typ: "rf"        – richtig oder falsch; r: true | false
//   typ: "zuordnung" – Begriff ↔ Erklärung; paare: [[links, rechts], …]
//   f – die Frage · erk – kurze Erklärung nach der Antwort · ab – Abschnitt im Modul (#id)
//   stufe – 1 leicht, 2 mittel, 3 schwer (für das spätere Quiz)
// Neue Fragen einfach unten anhängen.
// ============================================================
window.ET_FRAGENPOOL = (window.ET_FRAGENPOOL || []).concat([
  // ---------- Modul 1: das Atom, das Elektron, die Ladung ----------
  { modul: 1, stufe: 1, typ: "wahl", ab: "#abschnitt-animation",
    f: { de: "Welches Teilchen ist negativ (−) geladen?", ru: "Какая частица заряжена отрицательно (−)?" },
    a: [ { de: "das Elektron", ru: "электрон (das Elektron)" },
         { de: "das Proton", ru: "протон (das Proton)" },
         { de: "das Neutron", ru: "нейтрон (das Neutron)" } ], r: 0,
    erk: { de: "Das Elektron ist negativ, das Proton positiv, das Neutron hat keine Ladung.", ru: "Электрон отрицательный, протон положительный, у нейтрона заряда нет." } },

  { modul: 1, stufe: 1, typ: "wahl", ab: "#abschnitt-animation",
    f: { de: "Wo sitzen die Protonen und die Neutronen?", ru: "Где находятся протоны и нейтроны?" },
    a: [ { de: "im Kern des Atoms", ru: "в ядре атома (der Kern)" },
         { de: "in der Elektronenhülle", ru: "в электронной оболочке (die Elektronenhülle)" },
         { de: "frei im Metall", ru: "свободно в металле" } ], r: 0,
    erk: { de: "Protonen und Neutronen bilden zusammen den Kern. Die Elektronen bewegen sich außen herum.", ru: "Протоны и нейтроны вместе образуют ядро. Электроны движутся снаружи вокруг него." } },

  { modul: 1, stufe: 1, typ: "rf", ab: "#abschnitt-animation",
    f: { de: "Das Neutron ist positiv geladen.", ru: "Нейтрон заряжен положительно." }, r: false,
    erk: { de: "Falsch: das Neutron hat keine Ladung (lat. neuter – „keines von beiden“). Positiv ist das Proton.", ru: "Неверно: у нейтрона нет заряда (лат. neuter – «ни то, ни другое»). Положительный – протон." } },

  { modul: 1, stufe: 1, typ: "rf", ab: "#abschnitt-animation",
    f: { de: "Gleiche Ladungen stoßen sich ab.", ru: "Одноимённые заряды отталкиваются." }, r: true,
    erk: { de: "Richtig: + und + oder − und − stoßen sich ab (die Abstoßung).", ru: "Верно: + и + или − и − отталкиваются (die Abstoßung)." } },

  { modul: 1, stufe: 1, typ: "wahl", ab: "#abschnitt-animation",
    f: { de: "Was passiert zwischen einer Plus- und einer Minus-Ladung?", ru: "Что происходит между зарядом плюс и зарядом минус?" },
    a: [ { de: "Sie ziehen sich an.", ru: "Они притягиваются." },
         { de: "Sie stoßen sich ab.", ru: "Они отталкиваются." },
         { de: "Nichts – sie wirken nicht aufeinander.", ru: "Ничего – они друг на друга не действуют." } ], r: 0,
    erk: { de: "Ungleiche Ladungen ziehen sich an – die Anziehung.", ru: "Разноимённые заряды притягиваются – притяжение (die Anziehung)." } },

  { modul: 1, stufe: 2, typ: "wahl", ab: "#abschnitt-text",
    f: { de: "Wann ist ein Atom elektrisch neutral?", ru: "Когда атом электрически нейтрален?" },
    a: [ { de: "Wenn es gleich viele Protonen wie Elektronen hat.", ru: "Когда в нём столько же протонов, сколько электронов." },
         { de: "Wenn es gleich viele Neutronen wie Protonen hat.", ru: "Когда в нём столько же нейтронов, сколько протонов." },
         { de: "Wenn es keine Elektronen hat.", ru: "Когда в нём нет электронов." } ], r: 0,
    erk: { de: "Gleich viel Plus (Protonen) und Minus (Elektronen) heben sich auf. Die Neutronen zählen nicht mit – sie haben keine Ladung.", ru: "Одинаково плюсов (протоны) и минусов (электроны) – они уравновешивают друг друга. Нейтроны не считаются – у них нет заряда." } },

  { modul: 1, stufe: 2, typ: "wahl", ab: "#abschnitt-text",
    f: { de: "Aus welchen Elektronen entsteht später der elektrische Strom?", ru: "Из каких электронов потом получается электрический ток?" },
    a: [ { de: "aus den freien Elektronen im Metall", ru: "из свободных электронов в металле (die freien Elektronen)" },
         { de: "aus den Elektronen im Kern", ru: "из электронов в ядре" },
         { de: "aus den Neutronen", ru: "из нейтронов" } ], r: 0,
    erk: { de: "Im Metall sitzen einige Elektronen nur locker – diese freien Elektronen wandern und bilden den Strom. Im Kern gibt es übrigens keine Elektronen.", ru: "В металле некоторые электроны держатся слабо – эти свободные электроны перемещаются и образуют ток. Кстати, в ядре электронов нет." } },

  { modul: 1, stufe: 2, typ: "wahl", ab: "#abschnitt-text",
    f: { de: "Warum sind Kabel meistens aus Kupfer?", ru: "Почему провода обычно делают из меди?" },
    a: [ { de: "Kupfer hat viele freie Elektronen.", ru: "В меди много свободных электронов." },
         { de: "Kupfer ist magnetisch.", ru: "Медь магнитная." },
         { de: "Kupfer hat keine Atome.", ru: "В меди нет атомов." } ], r: 0,
    erk: { de: "Die vielen freien Elektronen machen Kupfer zu einem sehr guten Leiter. Magnetisch ist Kupfer nicht.", ru: "Множество свободных электронов делает медь очень хорошим проводником. Магнитной медь не является." } },

  { modul: 1, stufe: 1, typ: "wahl", ab: "#abschnitt-woerter",
    f: { de: "Woher kommt das Wort „das Elektron“?", ru: "Откуда слово «das Elektron»?" },
    a: [ { de: "griechisch „élektron“ – der Bernstein", ru: "греч. «élektron» – янтарь (der Bernstein)" },
         { de: "lateinisch „electrum“ – der Blitz", ru: "лат. «electrum» – молния" },
         { de: "englisch „electric“ – der Strom", ru: "англ. «electric» – ток" } ], r: 0,
    erk: { de: "Geriebener Bernstein zieht Haare und Staub an – das kannten schon die alten Griechen.", ru: "Натёртый янтарь притягивает волосы и пыль – это знали ещё древние греки." } },

  { modul: 1, stufe: 1, typ: "rf", ab: "#abschnitt-werkstatt",
    f: { de: "Beim Aussteigen aus dem Auto reibt die Kleidung am Sitz – dabei kann man elektrisch aufgeladen werden.", ru: "При выходе из машины одежда трётся о сиденье – при этом можно зарядиться." }, r: true,
    erk: { de: "Richtig: Elektronen wandern beim Reiben. Fasst man dann die Tür an, gleichen sich die Ladungen mit einem Funken aus.", ru: "Верно: при трении электроны переходят. Если потом коснуться двери, заряды выравниваются искрой." } },

  { modul: 1, stufe: 2, typ: "wahl", ab: "#abschnitt-werkstatt",
    f: { de: "Du willst ein Steuergerät anfassen. Was machst du vorher?", ru: "Ты собираешься взять в руки блок управления (das Steuergerät). Что сделать сначала?" },
    a: [ { de: "die Karosserie anfassen oder ein ESD-Armband tragen", ru: "коснуться кузова или надеть антистатический браслет (das ESD-Armband)" },
         { de: "die Pins mit dem Finger prüfen", ru: "проверить контакты (die Pins) пальцем" },
         { de: "nichts – kleine Funken sind harmlos", ru: "ничего – маленькие искры безвредны" } ], r: 0,
    erk: { de: "So wird die Ladung vorher abgeleitet. Ein kleiner Funke (die elektrostatische Entladung, ESD) kann die Elektronik zerstören.", ru: "Так заряд снимается заранее. Маленькая искра (электростатический разряд, ESD) может убить электронику." } },

  { modul: 1, stufe: 2, typ: "zuordnung", ab: "#abschnitt-woerter",
    f: { de: "Ordne zu: Welche Ladung hat das Teilchen?", ru: "Сопоставь: какой заряд у частицы?" },
    paare: [
      [ { de: "das Proton", ru: "протон (das Proton)" }, { de: "positiv (+)", ru: "положительный (+)" } ],
      [ { de: "das Elektron", ru: "электрон (das Elektron)" }, { de: "negativ (−)", ru: "отрицательный (−)" } ],
      [ { de: "das Neutron", ru: "нейтрон (das Neutron)" }, { de: "ohne Ladung", ru: "без заряда" } ] ],
    erk: { de: "Proton +, Elektron −, Neutron ohne Ladung.", ru: "Протон +, электрон −, нейтрон без заряда." } }
]);

// ============================================================
// Vertiefung (Etage 1) – 2026-12-10: die früheren „Aufgaben“ als Testfragen
// modul: "v1" = die Ladung, der Strom, die Spannung · "v2" = der Leiter und der Widerstand · "v3" = das ohmsche Gesetz
// ============================================================
window.ET_FRAGENPOOL = window.ET_FRAGENPOOL.concat([
  // ---------- v1: die Ladung, der Strom, die Spannung ----------
  { modul: "v1", stufe: 1, typ: "zuordnung",
    f: { de: "Ordne zu: die Größe ↔ die Einheit", ru: "Сопоставь: величина ↔ единица" },
    paare: [
      [ { de: "die Ladung Q", ru: "заряд Q (die Ladung)" }, { de: "das Coulomb (C)", ru: "кулон (das Coulomb, C)" } ],
      [ { de: "der Strom I", ru: "ток I (der Strom)" }, { de: "das Ampere (A)", ru: "ампер (das Ampere, A)" } ],
      [ { de: "die Spannung U", ru: "напряжение U (die Spannung)" }, { de: "das Volt (V)", ru: "вольт (das Volt, V)" } ] ],
    erk: { de: "Q – das Coulomb, I – das Ampere, U – das Volt.", ru: "Q – кулон, I – ампер, U – вольт." } },

  { modul: "v1", stufe: 2, typ: "wahl",
    f: { de: "Ein Handy-Akku hat 3000 mAh, das Ladegerät liefert 1,5 A. Wie lange dauert das Laden (ohne Verluste)?", ru: "Аккумулятор телефона 3000 мА·ч, зарядка даёт 1,5 А. Сколько длится зарядка (без потерь)?" },
    a: [ { de: "2 h", ru: "2 ч" }, { de: "20 min", ru: "20 мин" }, { de: "4,5 h", ru: "4,5 ч" } ], r: 0,
    erk: { de: "3000 mAh = 3 Ah; t = Q / I = 3 Ah / 1,5 A = 2 h. In Wirklichkeit etwas länger: am Ende lädt das Handy langsamer, ein Teil wird zu Wärme.", ru: "3000 мА·ч = 3 А·ч; t = Q / I = 3 / 1,5 = 2 ч. На деле чуть дольше: в конце зарядка идёт медленнее, часть уходит в тепло." } },

  { modul: "v1", stufe: 2, typ: "wahl",
    f: { de: "Eine Autobatterie hat 60 Ah. Das Licht bleibt an, es fließen 5 A. Nach wie vielen Stunden ist sie leer?", ru: "Автомобильный аккумулятор 60 А·ч. Свет оставили включённым, течёт 5 А. Через сколько часов он разрядится?" },
    a: [ { de: "nach 12 h", ru: "через 12 ч" }, { de: "nach 300 h", ru: "через 300 ч" }, { de: "nach 1,2 h", ru: "через 1,2 ч" } ], r: 0,
    erk: { de: "t = Q / I = 60 Ah / 5 A = 12 h – über Nacht ist die Batterie leer. Im Winter springt der Motor oft schon bei halber Ladung nicht mehr an.", ru: "t = 60 / 5 = 12 ч – за ночь аккумулятор сядет. Зимой мотор часто не заводится уже при половине заряда." } },

  { modul: "v1", stufe: 2, typ: "wahl",
    f: { de: "Wie viel Coulomb sind 2 Ah?", ru: "Сколько кулонов в 2 А·ч?" },
    a: [ { de: "7200 C", ru: "7200 C" }, { de: "120 C", ru: "120 C" }, { de: "2 C", ru: "2 C" } ], r: 0,
    erk: { de: "1 h = 3600 s → Q = 2 A · 3600 s = 7200 C.", ru: "1 ч = 3600 с → Q = 2 А · 3600 с = 7200 Кл." } },

  { modul: "v1", stufe: 2, typ: "wahl",
    f: { de: "In 4 Sekunden fließen 2 C durch einen Draht. Wie groß ist die Stromstärke?", ru: "За 4 секунды через провод проходит 2 Кл. Какова сила тока?" },
    a: [ { de: "0,5 A", ru: "0,5 А" }, { de: "2 A", ru: "2 А" }, { de: "8 A", ru: "8 А" } ], r: 0,
    erk: { de: "I = Q / t = 2 C / 4 s = 0,5 A = 500 mA.", ru: "I = Q / t = 2 / 4 = 0,5 А = 500 мА." } },

  { modul: "v1", stufe: 1, typ: "rf",
    f: { de: "Die Spannung liegt immer zwischen zwei Punkten an – wie ein Höhenunterschied.", ru: "Напряжение всегда действует между двумя точками – как разница высот." }, r: true,
    erk: { de: "Richtig. Der Strom fließt durch den Leiter, die Spannung liegt zwischen zwei Punkten.", ru: "Верно. Ток течёт по проводнику, напряжение – между двумя точками." } },

  { modul: "v1", stufe: 1, typ: "rf",
    f: { de: "Ist Spannung da, fließt immer Strom – auch ohne geschlossenen Stromkreis.", ru: "Если есть напряжение, ток течёт всегда – даже без замкнутой цепи." }, r: false,
    erk: { de: "Falsch: Ohne geschlossenen Stromkreis – kein Strom, auch wenn Spannung da ist.", ru: "Неверно: без замкнутой цепи тока нет, даже если напряжение есть." } },

  { modul: "v1", stufe: 1, typ: "zuordnung",
    f: { de: "Das Wassermodell: Was entspricht was?", ru: "Водяная модель: что чему соответствует?" },
    paare: [
      [ { de: "die Pumpe", ru: "насос (die Pumpe)" }, { de: "die Batterie (U)", ru: "батарея (U)" } ],
      [ { de: "der Wasserstrom", ru: "поток воды (der Wasserstrom)" }, { de: "der Strom (I)", ru: "ток (I)" } ],
      [ { de: "das enge Rohr", ru: "узкая труба (das enge Rohr)" }, { de: "der Widerstand (R)", ru: "сопротивление (R)" } ] ],
    erk: { de: "Die Pumpe treibt das Wasser wie die Batterie die Elektronen; das enge Rohr bremst wie ein Widerstand.", ru: "Насос гонит воду, как батарея – электроны; узкая труба тормозит, как сопротивление." } },

  { modul: "v1", stufe: 2, typ: "wahl",
    f: { de: "Ein Vogel sitzt auf einer Hochspannungsleitung, und nichts passiert. Warum?", ru: "Птица сидит на высоковольтном проводе, и ничего не происходит. Почему?" },
    a: [ { de: "Beide Füße sitzen auf demselben Draht – zwischen den Füßen gibt es (fast) keine Spannung.", ru: "Обе лапки на одном проводе – между ними (почти) нет напряжения." },
         { de: "Die Federn isolieren den Vogel.", ru: "Перья изолируют птицу." },
         { de: "In der Hochspannungsleitung fließt kein Strom.", ru: "В высоковольтном проводе нет тока." } ], r: 0,
    erk: { de: "Spannung gibt es immer nur zwischen zwei Punkten. Gefährlich wird es, wenn der Vogel gleichzeitig einen zweiten Draht oder den Mast berührt.", ru: "Напряжение – всегда между двумя точками. Опасно, если птица одновременно коснётся второго провода или опоры." } },

  { modul: "v1", stufe: 3, typ: "wahl",
    f: { de: "Die Elektronen kriechen im Draht nur wenige Millimeter pro Sekunde. Warum geht das Licht trotzdem sofort an?", ru: "Электроны ползут в проводе всего на несколько миллиметров в секунду. Почему же свет загорается сразу?" },
    a: [ { de: "Der Draht ist schon voll mit Elektronen – beim Einschalten bewegen sich alle gleichzeitig.", ru: "Провод уже полон электронов – при включении все сдвигаются одновременно." },
         { de: "Die Elektronen fliegen mit Lichtgeschwindigkeit.", ru: "Электроны летят со скоростью света." },
         { de: "Die Lampe hat Strom gespeichert.", ru: "Лампа запасла ток заранее." } ], r: 0,
    erk: { de: "Wie beim vollen Gartenschlauch: vorne kommt sofort Wasser heraus, obwohl das „neue“ Wasser erst später ankommt.", ru: "Как с полным садовым шлангом: вода сразу льётся спереди, хотя «новая» вода дойдёт позже." } },

  // ---------- v2: der Leiter und der Widerstand ----------
  { modul: "v2", stufe: 1, typ: "rf",
    f: { de: "Je länger ein Draht ist, desto kleiner ist sein Widerstand.", ru: "Чем длиннее провод, тем меньше его сопротивление." }, r: false,
    erk: { de: "Falsch: länger → größerer Widerstand. Dicker (größerer Querschnitt) → kleinerer Widerstand.", ru: "Неверно: длиннее → сопротивление больше. Толще (больше сечение) → сопротивление меньше." } },

  { modul: "v2", stufe: 1, typ: "rf",
    f: { de: "Bei Metallen (z. B. Kupfer) steigt der Widerstand, wenn sie warm werden.", ru: "У металлов (например, меди) сопротивление растёт при нагреве." }, r: true,
    erk: { de: "Richtig: Kupfer hat etwa +0,39 % pro Kelvin (α = 0,0039 1/K).", ru: "Верно: у меди примерно +0,39 % на каждый кельвин (α = 0,0039 1/K)." } },

  { modul: "v2", stufe: 2, typ: "wahl",
    f: { de: "Ein Verlängerungskabel (Kupfer, 1,5 mm²) ist 25 m lang. Wie groß ist der Widerstand der Leitung? (ρ Cu = 0,0178 Ω·mm²/m)", ru: "Удлинитель (медь, 1,5 мм²) длиной 25 м. Каково сопротивление линии? (ρ меди = 0,0178 Ом·мм²/м)" },
    a: [ { de: "≈ 0,59 Ω", ru: "≈ 0,59 Ом" }, { de: "≈ 0,30 Ω", ru: "≈ 0,30 Ом" }, { de: "≈ 2,97 Ω", ru: "≈ 2,97 Ом" } ], r: 0,
    erk: { de: "Der Strom fließt hin und zurück: l = 2 · 25 m = 50 m. R = 0,0178 · 50 / 1,5 ≈ 0,59 Ω. (0,30 Ω wäre nur der Hinleiter.)", ru: "Ток идёт туда и обратно: l = 50 м. R = 0,0178 · 50 / 1,5 ≈ 0,59 Ом. (0,30 Ом – только один провод.)" } },

  { modul: "v2", stufe: 3, typ: "wahl",
    f: { de: "Statt Kupfer 1,5 mm² soll Aluminium mit gleichem Widerstand und gleicher Länge verlegt werden. Welchen genormten Querschnitt nimmt man? (ρ Al = 0,0278)", ru: "Вместо меди 1,5 мм² нужен алюминий с тем же сопротивлением и той же длиной. Какое стандартное сечение взять? (ρ Al = 0,0278)" },
    a: [ { de: "2,5 mm²", ru: "2,5 мм²" }, { de: "1,5 mm²", ru: "1,5 мм²" }, { de: "1,0 mm²", ru: "1,0 мм²" } ], r: 0,
    erk: { de: "A = 1,5 · 0,0278 / 0,0178 ≈ 2,34 mm² → nächster genormter Querschnitt 2,5 mm².", ru: "A = 1,5 · 0,0278 / 0,0178 ≈ 2,34 мм² → ближайшее стандартное сечение 2,5 мм²." } },

  { modul: "v2", stufe: 3, typ: "wahl",
    f: { de: "Eine Kupferwicklung hat bei 20 °C 10 Ω. Im Betrieb wird sie 70 °C warm. Wie groß ist der Widerstand jetzt? (α = 0,0039 1/K)", ru: "Медная обмотка при 20 °C имеет 10 Ом. В работе она нагревается до 70 °C. Каково теперь сопротивление? (α = 0,0039 1/K)" },
    a: [ { de: "≈ 11,95 Ω", ru: "≈ 11,95 Ом" }, { de: "10 Ω", ru: "10 Ом" }, { de: "≈ 8,05 Ω", ru: "≈ 8,05 Ом" } ], r: 0,
    erk: { de: "ΔT = 50 K; R = 10 · (1 + 0,0039 · 50) ≈ 11,95 Ω – fast 20 % mehr!", ru: "ΔT = 50 K; R = 10 · (1 + 0,0039 · 50) ≈ 11,95 Ом – почти на 20 % больше!" } },

  { modul: "v2", stufe: 2, typ: "wahl",
    f: { de: "Kupferdraht 0,5 mm² auf einer Rolle, das Multimeter zeigt 1,78 Ω. Wie lang ist der Draht?", ru: "Медный провод 0,5 мм² на катушке, мультиметр показывает 1,78 Ом. Какова длина провода?" },
    a: [ { de: "50 m", ru: "50 м" }, { de: "25 m", ru: "25 м" }, { de: "5 m", ru: "5 м" } ], r: 0,
    erk: { de: "Formel umstellen: l = R · A / ρ = 1,78 · 0,5 / 0,0178 = 50 m.", ru: "Выражаем длину: l = R · A / ρ = 1,78 · 0,5 / 0,0178 = 50 м." } },

  { modul: "v2", stufe: 3, typ: "wahl",
    f: { de: "Ein Konstantandraht: Durchmesser 0,8 mm, Länge 2 m. Wie groß ist sein Widerstand? (ρ = 0,49)", ru: "Константановая проволока: диаметр 0,8 мм, длина 2 м. Каково её сопротивление? (ρ = 0,49)" },
    a: [ { de: "≈ 1,95 Ω", ru: "≈ 1,95 Ом" }, { de: "≈ 1,23 Ω", ru: "≈ 1,23 Ом" }, { de: "≈ 0,98 Ω", ru: "≈ 0,98 Ом" } ], r: 0,
    erk: { de: "Zuerst die Fläche: A = π · d² / 4 ≈ 0,503 mm². Dann R = 0,49 · 2 / 0,503 ≈ 1,95 Ω. (1,23 Ω – wer den Durchmesser statt der Fläche nimmt.)", ru: "Сначала площадь: A = π · d² / 4 ≈ 0,503 мм². Потом R = 0,49 · 2 / 0,503 ≈ 1,95 Ом. (1,23 Ом – если взять диаметр вместо площади.)" } },

  { modul: "v2", stufe: 2, typ: "wahl",
    f: { de: "Warum wird ein langes, dünnes Verlängerungskabel beim Heizlüfter warm, ein kurzes dickes aber nicht?", ru: "Почему длинный тонкий удлинитель с обогревателем греется, а короткий толстый – нет?" },
    a: [ { de: "Lang und dünn → großer Widerstand → ein Teil der Energie wird zu Wärme.", ru: "Длинный и тонкий → большое сопротивление → часть энергии уходит в тепло." },
         { de: "Im dünnen Kabel fließen mehr Elektronen.", ru: "В тонком кабеле течёт больше электронов." },
         { de: "Der Heizlüfter bläst warme Luft auf das Kabel.", ru: "Обогреватель дует тёплым воздухом на кабель." } ], r: 0,
    erk: { de: "Je größer der Strom und je größer R, desto wärmer das Kabel. Genau rechnen: Lektion 6 (die Leistung).", ru: "Чем больше ток и сопротивление, тем сильнее нагрев. Точный расчёт – урок 6 (мощность, die Leistung)." } },

  // ---------- v3: das ohmsche Gesetz ----------
  { modul: "v3", stufe: 2, typ: "wahl", ab: "#a1",
    f: { de: "Eine Glühlampe an 230 V nimmt 0,26 A auf. Wie groß ist ihr Widerstand (heiß)?", ru: "Лампа накаливания на 230 В потребляет 0,26 А. Каково её сопротивление (в горячем состоянии)?" },
    a: [ { de: "≈ 885 Ω", ru: "≈ 885 Ом" }, { de: "≈ 60 Ω", ru: "≈ 60 Ом" }, { de: "≈ 0,0011 Ω", ru: "≈ 0,0011 Ом" } ], r: 0,
    erk: { de: "R = U / I = 230 / 0,26 ≈ 885 Ω. Kalt misst man nur ca. 60–70 Ω – deshalb brennen Glühlampen meist beim Einschalten durch.", ru: "R = 230 / 0,26 ≈ 885 Ом. В холодном состоянии лишь ок. 60–70 Ом – поэтому лампы чаще перегорают при включении." } },

  { modul: "v3", stufe: 2, typ: "wahl", ab: "#a1",
    f: { de: "Die Spule eines Kfz-Relais hat 80 Ω, das Bordnetz 12 V. Wie groß ist der Spulenstrom?", ru: "Катушка автомобильного реле – 80 Ом, бортовая сеть – 12 В. Каков ток катушки?" },
    a: [ { de: "150 mA", ru: "150 мА" }, { de: "960 mA", ru: "960 мА" }, { de: "6,7 mA", ru: "6,7 мА" } ], r: 0,
    erk: { de: "I = U / R = 12 / 80 = 0,15 A = 150 mA (bei laufendem Motor, 14 V: 175 mA). So schaltet ein kleiner Schalter über das Relais große Ströme.", ru: "I = 12 / 80 = 0,15 А = 150 мА (при работающем моторе, 14 В: 175 мА). Так маленький выключатель через реле коммутирует большие токи." } },

  { modul: "v3", stufe: 2, typ: "wahl", ab: "#a3",
    f: { de: "An einem Widerstand von 4,7 kΩ liegen 9 V. Wie groß ist der Strom?", ru: "На резисторе 4,7 кОм – 9 В. Каков ток?" },
    a: [ { de: "≈ 1,91 mA", ru: "≈ 1,91 мА" }, { de: "≈ 42,3 mA", ru: "≈ 42,3 мА" }, { de: "≈ 0,52 mA", ru: "≈ 0,52 мА" } ], r: 0,
    erk: { de: "Der Trick: V / kΩ = mA → 9 / 4,7 ≈ 1,91 mA.", ru: "Приём: В / кОм = мА → 9 / 4,7 ≈ 1,91 мА." } },

  { modul: "v3", stufe: 2, typ: "wahl", ab: "#a2",
    f: { de: "Durch einen Widerstand von 220 Ω fließen 20 mA. Welche Spannung liegt an?", ru: "Через резистор 220 Ом течёт 20 мА. Какое на нём напряжение?" },
    a: [ { de: "4,4 V", ru: "4,4 В" }, { de: "4400 V", ru: "4400 В" }, { de: "11 V", ru: "11 В" } ], r: 0,
    erk: { de: "U = R · I = 220 Ω · 0,020 A = 4,4 V (oder 0,22 kΩ · 20 mA).", ru: "U = R · I = 220 · 0,020 = 4,4 В (или 0,22 кОм · 20 мА)." } },

  { modul: "v3", stufe: 1, typ: "wahl", ab: "#a1",
    f: { de: "Die Spannung wird verdreifacht, R bleibt gleich. Was passiert mit dem Strom?", ru: "Напряжение увеличили втрое, R то же. Что с током?" },
    a: [ { de: "dreimal so groß", ru: "втрое больше" }, { de: "bleibt gleich", ru: "не меняется" }, { de: "ein Drittel", ru: "втрое меньше" } ], r: 0,
    erk: { de: "I ~ U: dreifache Spannung → dreifacher Strom.", ru: "I ~ U: втрое больше напряжение → втрое больше ток." } },

  { modul: "v3", stufe: 2, typ: "wahl", ab: "#a1",
    f: { de: "Der Widerstand wird halbiert, U bleibt gleich. Was passiert mit dem Strom?", ru: "Сопротивление уменьшили вдвое, U то же. Что с током?" },
    a: [ { de: "doppelt so groß", ru: "вдвое больше" }, { de: "halb so groß", ru: "вдвое меньше" }, { de: "bleibt gleich", ru: "не меняется" } ], r: 0,
    erk: { de: "I ~ 1/R: halber Widerstand → doppelter Strom.", ru: "I ~ 1/R: вдвое меньше сопротивление → вдвое больше ток." } },

  { modul: "v3", stufe: 2, typ: "rf", ab: "#a1",
    f: { de: "Werden U und R beide verdoppelt, bleibt der Strom gleich.", ru: "Если удвоить и U, и R, ток не изменится." }, r: true,
    erk: { de: "Richtig: 2U / 2R = U / R.", ru: "Верно: 2U / 2R = U / R." } },

  { modul: "v3", stufe: 3, typ: "wahl", ab: "#a4",
    f: { de: "Messung: 3 V → 15 mA, 6 V → 30 mA, 9 V → 45 mA. Was ist das?", ru: "Измерения: 3 В → 15 мА, 6 В → 30 мА, 9 В → 45 мА. Что это?" },
    a: [ { de: "ein ohmscher Widerstand mit 200 Ω", ru: "омический резистор 200 Ом" }, { de: "ein ohmscher Widerstand mit 5 Ω", ru: "омический резистор 5 Ом" }, { de: "kein ohmscher Widerstand", ru: "не омический резистор" } ], r: 0,
    erk: { de: "U / I ist immer 200 Ω – konstant, also ohmsch. Die Kennlinie ist eine Gerade durch den Nullpunkt.", ru: "U / I всегда 200 Ом – постоянно, значит омический. Характеристика – прямая через ноль." } },

  { modul: "v3", stufe: 2, typ: "wahl", ab: "#a1",
    f: { de: "Nasse Hände, ein defekter 230-V-Draht, der Körperwiderstand ca. 500 Ω. Wie groß wäre der Strom – und löst der FI-Schalter aus?", ru: "Мокрые руки, повреждённый провод 230 В, сопротивление тела ок. 500 Ом. Какой ток – и сработает ли FI-Schalter (УЗО)?" },
    a: [ { de: "≈ 460 mA – lebensgefährlich; der FI-Schalter löst ab 30 mA aus", ru: "≈ 460 мА – смертельно опасно; FI-Schalter срабатывает от 30 мА" },
         { de: "≈ 2 mA – harmlos, der FI-Schalter löst nicht aus", ru: "≈ 2 мА – безвредно, FI-Schalter не сработает" },
         { de: "≈ 46 mA – der FI-Schalter löst erst ab 100 mA aus", ru: "≈ 46 мА – FI-Schalter срабатывает только от 100 мА" } ], r: 0,
    erk: { de: "I = 230 / 500 = 0,46 A. Darum: nie ohne FI-Schalter, nie mit nassen Händen.", ru: "I = 230 / 500 = 0,46 А. Поэтому: никогда без FI-Schalter и никогда мокрыми руками." } },

  { modul: "v3", stufe: 2, typ: "wahl", ab: "#a1",
    f: { de: "Warum misst man den Widerstand eines Bauteils nur bei ausgeschalteter Schaltung?", ru: "Почему сопротивление детали измеряют только при выключенной схеме?" },
    a: [ { de: "Das Multimeter schickt selbst einen kleinen Strom; fremde Spannung verfälscht die Messung und kann das Gerät beschädigen.", ru: "Мультиметр сам пускает маленький ток; чужое напряжение искажает измерение и может повредить прибор." },
         { de: "Weil der Widerstand bei Strom immer null ist.", ru: "Потому что при токе сопротивление всегда равно нулю." },
         { de: "Damit die Batterie des Multimeters länger hält.", ru: "Чтобы батарейка мультиметра дольше прослужила." } ], r: 0,
    erk: { de: "Das Multimeter rechnet R = U / I mit seinem eigenen Messstrom (→ Lektion 4: das Messen mit dem Multimeter).", ru: "Мультиметр считает R = U / I по своему собственному измерительному току (→ урок 4: измерения мультиметром)." } }
]);
