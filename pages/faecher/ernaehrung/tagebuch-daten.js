/* ============================================================
   DE: das Ernährungstagebuch – die Daten (2026-12-03, mit Claude)
       Neue Einträge trägt Claude im Chat ein („в дневник питания“).
       Werte sind Schätzungen; genauer mit der Nährwerttabelle der Verpackung.
       Pro Lebensmittel: g = Menge in Gramm, kh = die Kohlenhydrate (g),
       eiw = das Eiweiß (g), fett = das Fett (g), kcal = die Kilokalorien.
   RU: Данные дневника питания. Новые записи вносит Claude из чата.
   ============================================================ */
window.Q_TAGEBUCH = [
  {
    datum: "2026-12-03",
    zeit: "09:00",
    mahlzeit: "das Frühstück",
    essen: [
      { name: "der Sandwich-Toast", menge: "4 Scheiben (≈ 150 g)", g: 150, kh: 72, eiw: 12, fett: 6, kcal: 390 },
      { name: "der Käse (Gouda o. Ä.), in Scheiben", menge: "≈ 2 Scheiben (≈ 50 g)", g: 50, kh: 0, eiw: 12, fett: 15, kcal: 185 },
      { name: "der Grüntee, ohne Zucker", menge: "1 Becher", g: 300, kh: 0, eiw: 0, fett: 0, kcal: 2 }
    ],
    notiz: "2 Sandwiches (4 Toastscheiben, Käse dazwischen). Ohne die Butter gerechnet; mit Butter + ca. 70 kcal pro Teelöffel. / 2 сэндвича, масло не учтено."
  },
  {
    datum: "2026-12-04",
    zeit: "08:00",
    typ: "sport",
    mahlzeit: "der Sport (morgens)",
    sport: { art: "die Morgengymnastik (zu Hause): 50 × die Kniebeuge, 55 × das Wadenheben (auf die Zehenspitzen), 2 × 50 × die Bauchpresse (Crunch), 45 + 30 × der Liegestütz, 30 × das Hüftheben rückwärts an der Badewanne, 30 × der Dip (Trizeps) an der Badewanne", kcal: 250 },
    notiz: "Die Apple Watch zeigte 490 kcal, aber ca. die Hälfte der Zeit lief sie ohne Training weiter → nur ≈ 250 kcal gerechnet (realistisch ca. 150–250 kcal). Macht die Gymnastik etwa jeden zweiten Tag. / Часы показали 490 ккал, засчитано ≈ 250; зарядка примерно через день."
  },
  {
    datum: "2026-12-04",
    zeit: "10:00",
    mahlzeit: "das Frühstück",
    essen: [
      { name: "die Eier, weich gekocht", menge: "2 Stück (≈ 110 g)", g: 110, kh: 1, eiw: 13, fett: 10, kcal: 155 },
      { name: "die Pfannkuchen (оладьи), in der Pfanne gebraten", menge: "10 Stück (≈ 450 g)", g: 450, kh: 135, eiw: 27, fett: 36, kcal: 990 },
      { name: "die saure Sahne (Schmand/Smetana)", menge: "≈ 4 EL (≈ 60 g)", g: 60, kh: 2, eiw: 2, fett: 12, kcal: 120 },
      { name: "der Tee, ohne Zucker", menge: "1 Becher", g: 300, kh: 0, eiw: 0, fett: 0, kcal: 2 },
      { name: "die schwarze Johannisbeere (im Tee, mit Zucker gerieben?)", menge: "1 TL (≈ 10 g)", g: 10, kh: 6, eiw: 0, fett: 0, kcal: 25 }
    ],
    notiz: "10 Pfannkuchen mit saurer Sahne – gebraten und fettreich, die größte Mahlzeit des Tages. Menge der sauren Sahne geschätzt. / 10 оладий со сметаной – жареное и жирное, самый большой приём пищи за день."
  },
  {
    datum: "2026-12-04",
    zeit: "13:30",
    mahlzeit: "das Mittagessen (in der Sauna, Arcen)",
    essen: [
      { name: "die Erbsensuppe", menge: "1 kleine Tasse (≈ 250 ml)", g: 250, kh: 20, eiw: 10, fett: 8, kcal: 190 },
      { name: "die Würstchen", menge: "≈ 50 g", g: 50, kh: 1, eiw: 6, fett: 12, kcal: 140 },
      { name: "die Brötchen, klein", menge: "2 Stück (≈ 60 g)", g: 60, kh: 30, eiw: 5, fett: 1, kcal: 155 },
      { name: "der Aufstrich (Butter o. Ä.)", menge: "≈ 15 g", g: 15, kh: 0, eiw: 0, fett: 10, kcal: 95 },
      { name: "der Latte macchiato (mit Milch)", menge: "1 Glas (≈ 300 ml)", g: 300, kh: 12, eiw: 8, fett: 9, kcal: 165 }
    ],
    beschwerden: "ca. 16:00 leichtes Sodbrennen, um 16:20 schon fast weg; sonst gutes Befinden. Eigener Verdacht: der Latte macchiato – er merkt oft Sodbrennen nach Kaffee. Kein Bier. / лёгкая изжога, к 16:20 почти прошла; подозрение на латте макиато — после кофе часто изжога. Пива не было.",
    notiz: "Sauna ab ca. 12:00 (vor dem Mittagessen), dazu Bad, Massage, Schwimmen; in der Sauna nur gesessen, nicht gelegen. Die Erbsen (Hülsenfrüchte) können Blähungen machen; Kaffee und Fett können Sodbrennen fördern. / Сауна с 12:00, до обеда; сидел, не лежал. Горох может давать вздутие; кофе и жир — изжогу."
  },
  {
    datum: "2026-12-04",
    zeit: "16:30",
    mahlzeit: "das Abendessen (früh)",
    essen: [
      { name: "der Erbsenbrei (гороховая каша)", menge: "1 Teller (≈ 300 g)", g: 300, kh: 40, eiw: 15, fett: 3, kcal: 250 },
      { name: "das Gulasch, fast nur die Soße", menge: "2 EL (≈ 40 g)", g: 40, kh: 2, eiw: 2, fett: 4, kcal: 50 },
      { name: "die Pfannkuchen (оладьи)", menge: "2 Stück (≈ 90 g)", g: 90, kh: 27, eiw: 5, fett: 7, kcal: 200 },
      { name: "der Tee, ohne Zucker", menge: "1 Becher", g: 300, kh: 0, eiw: 0, fett: 0, kcal: 2 }
    ],
    notiz: "Ohne Butter/Öl im Erbsenbrei gerechnet. Erbsen können Blähungen machen. / Без масла в каше; горох может давать вздутие."
    },
  {
    datum: "2026-12-05",
    zeit: "09:30",
    mahlzeit: "das Frühstück",
    essen: [
      { name: "das Baguette (Weißbrot)", menge: "≈ 200 g (175 g + aufgerundet)", g: 200, kh: 104, eiw: 18, fett: 3, kcal: 530 },
      { name: "die Eier", menge: "2 Stück (≈ 110 g)", g: 110, kh: 1, eiw: 13, fett: 10, kcal: 155 },
      { name: "die Pfannkuchen (оладьи)", menge: "2 Stück (≈ 90 g)", g: 90, kh: 27, eiw: 5, fett: 7, kcal: 200 },
      { name: "der Tee, ohne Zucker", menge: "1 Becher", g: 300, kh: 0, eiw: 0, fett: 0, kcal: 2 }
    ],
    notiz: "Baguette ohne Butter gerechnet. / Багет посчитан без масла."
    },
  {
    datum: "2026-12-05",
    zeit: "15:00",
    mahlzeit: "das Mittagessen",
    essen: [
      { name: "die Brokkolisuppe mit Kartoffeln", menge: "1 Teller (≈ 300 ml)", g: 300, kh: 18, eiw: 5, fett: 6, kcal: 150 },
      { name: "der Erbsenbrei (гороховая каша)", menge: "kleine Portion (≈ 150 g)", g: 150, kh: 20, eiw: 8, fett: 2, kcal: 125 },
      { name: "das Gulasch", menge: "wenig (≈ 80 g)", g: 80, kh: 3, eiw: 11, fett: 8, kcal: 130 },
      { name: "der Tee, ohne Zucker", menge: "1 Becher", g: 300, kh: 0, eiw: 0, fett: 0, kcal: 2 },
      { name: "die Prjaniki (russische Lebkuchen)", menge: "4 Stück (≈ 110 g)", g: 110, kh: 82, eiw: 5, fett: 4, kcal: 385 }
    ],
    notiz: "Mengen geschätzt. Die Prjaniki sind fast reiner Zucker/Mehl – die Hälfte der Kalorien dieser Mahlzeit. / Количества примерно; пряники – почти половина калорий обеда."
    },
  {
    datum: "2026-12-05",
    zeit: "16:30",
    mahlzeit: "das Abendessen",
    essen: [
      { name: "der Quark (творог)", menge: "≈ 100 g", g: 100, kh: 4, eiw: 12, fett: 5, kcal: 110 },
      { name: "die saure Sahne (Schmand/Smetana)", menge: "½ EL (≈ 8 g)", g: 8, kh: 0, eiw: 0, fett: 2, kcal: 16 }
    ],
    notiz: "Quark mit 20 % Fett i. Tr. gerechnet (Magerquark wären ≈ 70 kcal). Letzte Mahlzeit des Tages. / Творог посчитан средней жирности; последний приём пищи за день."
    },
  {
    datum: "2026-12-09",
    zeit: "08:30",
    typ: "sport",
    mahlzeit: "der Sport (morgens, zu Hause)",
    sport: { art: "die Morgengymnastik mit Hanteln", kcal: 150 },
    notiz: "Neustart nach ein paar Tagen ohne Tagebuch. Je 50×: die Liegestütze, die Kniebeugen, das Zehenheben, die Bauchpresse (Sit-ups), die Crunches (Drehen); 30× Dips rückwärts an der Badewanne; Hanteln: Handgelenke je 50× (beide Richtungen), 30× Handgelenk nach vorn neigen. Kalorien geschätzt (ohne Apple Watch). / Новый старт. Калории примерно."
  },
  {
    datum: "2026-12-09",
    zeit: "09:30",
    mahlzeit: "das Frühstück",
    essen: [
      { name: "die Avocado", menge: "1 ganze (≈ 150 g Fruchtfleisch)", g: 150, kh: 4, eiw: 3, fett: 22, kcal: 240 },
      { name: "das Ei", menge: "1 Stück (≈ 55 g)", g: 55, kh: 0, eiw: 7, fett: 5, kcal: 78 },
      { name: "das Schwarzbrot", menge: "1 Scheibe (≈ 50 g)", g: 50, kh: 20, eiw: 3, fett: 1, kcal: 105 },
      { name: "der Brennnesseltee, ohne Zucker", menge: "1 Becher", g: 300, kh: 0, eiw: 0, fett: 0, kcal: 2 }
    ],
    notiz: "Uhrzeit ungefähr. Der Schlaf: gut; ca. 1 Uhr von der Katze geweckt (in den Keller gebracht), danach gut geschlafen. Vorige Nacht sehr schlecht. Das Befinden: gut, normaler Stuhlgang, keine Blähungen. Am 08.12. Sodbrennen nach 4 Prjaniki – 2 leichte Tabletten genommen. / Сон хороший; самочувствие хорошее, без вздутия. 08.12 изжога после 4 пряников. Beobachtung: der Borschtsch mit Sauerkraut (+ etwas Rotkohl) → sehr gute Verdauung, normaler Stuhlgang – öfter essen! / Борщ на квашеной капусте – отличное пищеварение, есть почаще."
  },
  {
    datum: "2026-12-09",
    zeit: "14:30",
    mahlzeit: "das Mittagessen (ca. 14–15 Uhr)",
    essen: [
      { name: "der Borschtsch (mit Sauerkraut)", menge: "1 Teller (≈ 350 g)", g: 350, kh: 16, eiw: 9, fett: 8, kcal: 175 },
      { name: "die saure Sahne (Schmand/Smetana)", menge: "≈ 2 EL (≈ 30 g)", g: 30, kh: 1, eiw: 1, fett: 6, kcal: 60 },
      { name: "das Brot", menge: "2 Scheiben (≈ 100 g) – Menge unsicher", g: 100, kh: 40, eiw: 6, fett: 2, kcal: 210 },
      { name: "der Apfelkuchen (пирог с яблоком)", menge: "3 Stücke (≈ 250 g)", g: 250, kh: 85, eiw: 10, fett: 20, kcal: 560 },
      { name: "das Kompott (компот), selbst gemacht", menge: "2 Gläser (≈ 500 ml)", g: 500, kh: 40, eiw: 0, fett: 0, kcal: 160 }
    ],
    notiz: "Brot: per Spracheingabe kam „1688 Scheiben“ – als 2 Scheiben gerechnet, bitte korrigieren. Kompott mit etwas Zucker geschätzt. Der Apfelkuchen ist die Hälfte der Kalorien dieser Mahlzeit. / Хлеб: диктовка дала «1688 ломтиков» — посчитано 2 ломтика, поправь. Пирог — половина калорий обеда."
  },
  {
    datum: "2026-12-10",
    zeit: "08:00",
    mahlzeit: "das Frühstück",
    essen: [
      { name: "der Buchweizen (die Gretschka), gekocht", menge: "1 Tasse (≈ 200 g)", g: 200, kh: 40, eiw: 7, fett: 2, kcal: 185 },
      { name: "das Kürbiskernöl", menge: "≈ 1 EL (≈ 10 g) – Menge geschätzt", g: 10, kh: 0, eiw: 0, fett: 10, kcal: 90 },
      { name: "das Ei", menge: "1 Stück (≈ 55 g)", g: 55, kh: 0, eiw: 7, fett: 5, kcal: 78 },
      { name: "der Kuchen", menge: "3 Stücke (≈ 250 g)", g: 250, kh: 85, eiw: 10, fett: 20, kcal: 560 },
      { name: "der Tee, ohne Zucker", menge: "1 Becher", g: 300, kh: 0, eiw: 0, fett: 0, kcal: 2 }
    ],
    notiz: "Der Buchweizen mit Kürbiskernöl und das Ei – ein gutes Frühstück. Der Kuchen bringt mehr Kalorien als alles andere zusammen. Kuchensorte unbekannt, wie Apfelkuchen gerechnet. / Гречка с тыквенным маслом и яйцо – хороший завтрак; кухен даёт больше калорий, чем всё остальное."
  },
  {
    datum: "2026-12-10",
    zeit: "14:30",
    mahlzeit: "das Mittagessen",
    essen: [
      { name: "der Borschtsch (mit Sauerkraut)", menge: "1 Teller (≈ 350 g)", g: 350, kh: 16, eiw: 9, fett: 8, kcal: 175 },
      { name: "der Fenchel mit Buchweizen (Gretschka)", menge: "1 Portion (≈ 250 g) – Menge geschätzt", g: 250, kh: 35, eiw: 6, fett: 4, kcal: 200 },
      { name: "der Tee, ohne Zucker", menge: "1 Becher", g: 300, kh: 0, eiw: 0, fett: 0, kcal: 2 },
      { name: "die süßen Waffeln", menge: "≈ 150 g", g: 150, kh: 95, eiw: 8, fett: 42, kcal: 790 }
    ],
    beschwerden: "Kein Sodbrennen, in der Nacht gut geschlafen. / Изжоги не было, спал нормально.",
    notiz: "Borschtsch und Fenchel mit Buchweizen – gut. Die Waffeln (≈ 150 g) bringen doppelt so viele Kalorien wie der Rest der Mahlzeit; besser 2–3 Stück (30–40 g). / Вафли ≈ 150 г дают вдвое больше калорий, чем весь остальной обед; лучше 2–3 штуки."
  },
  {
    datum: "2026-12-11",
    zeit: "09:00",
    mahlzeit: "das Frühstück",
    essen: [
      { name: "der Haferbrei (die Haferflocken, mit Wasser)", menge: "1 Teller (≈ 50 g Flocken) – Menge geschätzt", g: 250, kh: 30, eiw: 7, fett: 3, kcal: 185 },
      { name: "das Toastbrot", menge: "1 Scheibe (≈ 30 g)", g: 30, kh: 14, eiw: 2, fett: 1, kcal: 80 },
      { name: "der Kräuter-Aufstrich", menge: "≈ 20 g", g: 20, kh: 1, eiw: 1, fett: 4, kcal: 50 },
      { name: "der Kaffee mit Milch", menge: "1 Becher (≈ 50 ml Milch)", g: 300, kh: 3, eiw: 2, fett: 2, kcal: 35 },
      { name: "der Kunsthonig", menge: "ganz wenig (≈ 5 g)", g: 5, kh: 4, eiw: 0, fett: 0, kcal: 16 }
    ],
    beschwerden: "Befinden bis jetzt gut. / Пока самочувствие хорошее.",
    notiz: "Leichtes, gutes Frühstück (≈ 365 kcal). Kaffee: früher öfter Sodbrennen danach – heute beobachten. / Лёгкий хороший завтрак; после кофе раньше бывала изжога – понаблюдать."
  },
  {
    datum: "2026-12-11",
    zeit: "13:00",
    mahlzeit: "das Mittagessen",
    essen: [
      { name: "der Borschtsch (mit Sauerkraut)", menge: "1 Teller (≈ 350 g)", g: 350, kh: 16, eiw: 9, fett: 8, kcal: 175 },
      { name: "der Hafer (gekocht, овёс)", menge: "kleine Portion (≈ 150 g) – Menge geschätzt", g: 150, kh: 18, eiw: 4, fett: 2, kcal: 105 },
      { name: "das Gemüse-Gulasch: der Fenchel mit der Zwiebel und der Zucchini (von gestern)", menge: "1 kleiner Teller (≈ 200 g)", g: 200, kh: 12, eiw: 3, fett: 5, kcal: 100 },
      { name: "das Kompott (eigene Beeren und gekaufte Äpfel), leicht gesüßt", menge: "1 Tasse (≈ 250 ml)", g: 250, kh: 18, eiw: 0, fett: 0, kcal: 70 }
    ],
    notiz: "Leichtes, gutes Mittagessen (≈ 450 kcal) – fast nur Gemüse und Getreide. Der Hafer schmeckt nicht, ist aber gesund. Das Kompott nur leicht süß. / Лёгкий хороший обед – почти только овощи и злаки; овёс невкусный, но полезный; компот несильно сладкий."
  }
];
