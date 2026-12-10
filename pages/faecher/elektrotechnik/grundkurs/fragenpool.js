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
