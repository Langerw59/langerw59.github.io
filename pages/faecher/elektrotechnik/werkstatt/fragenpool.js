// ============================================================
// Der Fragenpool – die Werkstatt (Elektrotechnik)
// 2026-12-11 · angelegt mit Claude – ersetzt die alten „Aufgaben“.
// DE: Fall 1 = modul "w1" (der Gebläsevorwiderstand), Fall 2 = "w2" (das Relais).
//     Die Test-Maschine: /core/js/q_test.js
// RU: Вопросы теста для мастерской. Заменяют старые задачи.
// ============================================================
window.Q_FRAGENPOOL = (window.Q_FRAGENPOOL || []).concat([
  // ---------- Fall 1: der Gebläsevorwiderstand ----------
  { modul: "w1", typ: "wahl",
    f: { de: "Nur Stufe 1 geht nicht, die Stufen 2, 3 und 4 gehen. Was ist die wahrscheinliche Ursache?", ru: "Не работает только ступень 1, ступени 2, 3 и 4 работают. Вероятная причина?" },
    a: [ { de: "R1 ist unterbrochen oder der Schalterkontakt 1 ist verbrannt", ru: "R1 оборван или контакт 1 переключателя обгорел" },
         { de: "der Motor ist kaputt", ru: "мотор неисправен (der Motor)" },
         { de: "die Sicherung ist durchgebrannt", ru: "сгорел предохранитель (die Sicherung)" } ], r: 0,
    erk: { de: "Motor und Sicherung sind in Ordnung – sonst gingen auch die anderen Stufen nicht. Nur der Weg über Stufe 1 ist betroffen.", ru: "Мотор и предохранитель в порядке – иначе не работали бы и другие ступени. Затронут только путь через ступень 1." } },
  { modul: "w1", typ: "wahl",
    f: { de: "Am abgezogenen Stecker misst du von Anschluss 1 zum Motor-Anschluss: ∞ (OL). Was heißt das?", ru: "На снятом разъёме меряешь от вывода 1 к выводу мотора: ∞ (OL). Что это значит?" },
    a: [ { de: "R1 (der Vorwiderstand) ist unterbrochen", ru: "R1 (добавочный резистор, der Vorwiderstand) оборван" },
         { de: "der Widerstand ist gut, der Fehler liegt im Schalter", ru: "резистор исправен, ошибка в переключателе" },
         { de: "der Motor hat einen Kurzschluss", ru: "в моторе короткое замыкание" } ], r: 0,
    erk: { de: "∞ = kein Durchgang → R1 ist unterbrochen. Ca. 2,5 Ω hieße: der Widerstand ist gut, der Fehler liegt im Schalter oder Kabel.", ru: "∞ = нет цепи → R1 оборван. Около 2,5 Ω означало бы: резистор исправен, ошибка в переключателе или проводе." } },
  { modul: "w1", typ: "wahl",
    f: { de: "Auf Stufe 4 misst du 18 A statt sonst ca. 12 A. Was ist für die Reparatur richtig?", ru: "На ступени 4 намерил 18 A вместо обычных ~12 A. Что правильно для ремонта?" },
    a: [ { de: "den Motor reinigen oder tauschen – er ist schwergängig", ru: "почистить или заменить мотор – он туго вращается" },
         { de: "nur den Vorwiderstand tauschen", ru: "заменить только добавочный резистор" },
         { de: "eine größere Sicherung einsetzen", ru: "поставить предохранитель побольше" } ], r: 0,
    erk: { de: "Der schwergängige Motor (das Lager) zieht zu viel Strom → der Vorwiderstand wird zu heiß → die Thermosicherung brennt wieder durch.", ru: "Тугой мотор (подшипник, das Lager) берёт слишком большой ток → резистор перегревается → термопредохранитель снова сгорит." } },
  { modul: "w1", typ: "zahl", r: 6, einh: "A",
    f: { de: "Stufe 2: der Ersatz-Vorwiderstand hat 1,0 Ω, der Motor 1 Ω, die Spannung 12 V. Wie groß ist der Strom?", ru: "Ступень 2: новый добавочный резистор 1,0 Ω, мотор 1 Ω, напряжение 12 V. Какой ток?" },
    erk: { de: "R_ges = 1,0 + 1,0 = 2,0 Ω → I = 12 V / 2,0 Ω = 6 A (vorher 5,5 A – das Gebläse dreht etwas schneller).", ru: "R_ges = 2,0 Ω → I = 12 / 2 = 6 A (раньше 5,5 A – вентилятор крутится чуть быстрее)." } },
  { modul: "w1", typ: "zahl", r: 36, einh: "W",
    f: { de: "Wie viel Leistung wird dabei im Vorwiderstand (1,0 Ω, 6 A) frei?", ru: "Какая мощность выделяется при этом в добавочном резисторе (1,0 Ω, 6 A)?" },
    erk: { de: "P = I² · R = 36 · 1,0 = 36 W.", ru: "P = I² · R = 36 · 1,0 = 36 W." } },

  // ---------- Fall 2: das Relais ----------
  { modul: "w2", typ: "zahl", r: 0.16, tol: 0.01, einh: "A",
    f: { de: "Eine Relaisspule hat 90 Ω, die Bordspannung beträgt 14 V. Wie groß ist der Steuerstrom? (zwei Stellen nach dem Komma)", ru: "Катушка реле 90 Ω, бортовое напряжение 14 V. Какой управляющий ток? (два знака после запятой)" },
    erk: { de: "I = U / R = 14 V / 90 Ω ≈ 0,16 A.", ru: "I = U / R = 14 / 90 ≈ 0,16 A." } },
  { modul: "w2", typ: "zahl", r: 2.2, tol: 0.1, einh: "W",
    f: { de: "Und die Leistung der Spule (14 V, 90 Ω)?", ru: "А мощность катушки (14 V, 90 Ω)?" },
    erk: { de: "P = U² / R = 196 / 90 ≈ 2,2 W – deshalb wird ein Relais bei langem Betrieb handwarm.", ru: "P = U² / R = 196 / 90 ≈ 2,2 W – поэтому реле при долгой работе тёплое." } },
  { modul: "w2", typ: "zahl", r: 1.78, tol: 0.05, einh: "mm²",
    f: { de: "Die Kraftstoffpumpe braucht 6 A, das Kabel ist 5 m lang (Masse über die Karosserie). Höchstens 0,3 V dürfen verloren gehen (ρ = 0,0178). Welcher Querschnitt ist mindestens nötig?", ru: "Топливный насос берёт 6 A, кабель 5 м (масса через кузов). Потеря не более 0,3 V (ρ = 0,0178). Какое минимальное сечение?" },
    erk: { de: "R_max = 0,3 V / 6 A = 0,05 Ω → A = ρ · l / R = 0,0178 · 5 / 0,05 ≈ 1,78 mm².", ru: "R_max = 0,3 / 6 = 0,05 Ω → A = 0,0178 · 5 / 0,05 ≈ 1,78 mm²." } },
  { modul: "w2", typ: "wahl",
    f: { de: "Nötig sind 1,78 mm². Welchen Querschnitt nimmt man?", ru: "Нужно 1,78 mm². Какое сечение берут?" },
    a: ["2,5 mm²", "1,5 mm²", "1,0 mm²"], r: 0,
    erk: { de: "Der nächste Normquerschnitt nach oben: 2,5 mm². 1,5 mm² wäre zu wenig.", ru: "Следующее большее стандартное сечение: 2,5 mm². 1,5 mm² – мало." } },
  { modul: "w2", typ: "wahl",
    f: { de: "Das Relais klickt, die Hupe ist still. An Klemme 30: 12,4 V. Mit der Drahtbrücke 30 ↔ 87 tönt die Hupe. Wo ist der Fehler?", ru: "Реле щёлкает, сигнал молчит. На клемме 30: 12,4 V. С перемычкой 30 ↔ 87 сигнал звучит. Где неисправность?" },
    a: [ { de: "der Kontakt 30–87 im Relais ist verbrannt", ru: "контакт 30–87 в реле обгорел" },
         { de: "die Spule ist unterbrochen", ru: "катушка оборвана" },
         { de: "die Hupe ist kaputt", ru: "сигнал (die Hupe) неисправен" } ], r: 0,
    erk: { de: "Es klickt → die Spule geht. Mit der Brücke tönt die Hupe → Sicherung, Kabel und Hupe sind gut. Bleibt: der Kontakt. Das Relais tauschen.", ru: "Щёлкает → катушка работает. С перемычкой сигнал звучит → предохранитель, провод и сигнал в порядке. Остаётся контакт. Заменить реле." } },
  { modul: "w2", typ: "wahl",
    f: { de: "Warum liegt bei den meisten Relais die Klemme 85 an Masse und nicht 86?", ru: "Почему у большинства реле на массе клемма 85, а не 86?" },
    a: [ { de: "eine Gewohnheit (Konvention) – nur mit Freilaufdiode muss 86 = + sein", ru: "привычка (договорённость) – только с диодом (die Freilaufdiode) 86 обязательно +" },
         { de: "sonst brennt die Spule durch", ru: "иначе катушка сгорит" },
         { de: "weil Klemme 85 dicker ist", ru: "потому что клемма 85 толще" } ], r: 0,
    erk: { de: "Ohne Diode ist die Spule ungepolt. Oft schaltet das Steuergerät die Masse an 85 – dann liegt an 86 immer Plus.", ru: "Без диода катушке полярность безразлична. Часто блок управления коммутирует массу на 85 – тогда на 86 всегда плюс." } },
  { modul: "w2", typ: "rf",
    f: { de: "Ein Relais mit Freilaufdiode darf man auch verpolt anschließen.", ru: "Реле с диодом (die Freilaufdiode) можно подключать с любой полярностью." }, r: false,
    erk: { de: "Falsch: mit Diode muss 86 = + und 85 = − sein, sonst leitet die Diode und es gibt einen Kurzschluss.", ru: "Неверно: с диодом 86 = +, 85 = −, иначе диод проводит и будет короткое замыкание." } }
]);
