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
    sport: { art: "das Training am Morgen", kcal: 250 },
    notiz: "Die Apple Watch zeigte 490 kcal, aber ca. die Hälfte der Zeit lief sie ohne Training weiter → nur ≈ 250 kcal gerechnet. / Часы показали 490 ккал, половину времени уже не занимался → засчитано ≈ 250."
  },
  {
    datum: "2026-12-04",
    zeit: "10:00",
    mahlzeit: "das Frühstück",
    essen: [
      { name: "die Eier, weich gekocht", menge: "2 Stück (≈ 110 g)", g: 110, kh: 1, eiw: 13, fett: 10, kcal: 155 },
      { name: "die Pfannkuchen (оладьи)", menge: "≈ 3 Stück (≈ 150 g) – geschätzt", g: 150, kh: 45, eiw: 9, fett: 12, kcal: 320 },
      { name: "der Tee, ohne Zucker", menge: "1 Becher", g: 300, kh: 0, eiw: 0, fett: 0, kcal: 2 }
    ],
    notiz: "Anzahl der Pfannkuchen geschätzt (3 Stück). / Количество оладий примерно."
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
    beschwerden: "ca. 16:00 leichtes Sodbrennen nach der Sauna; sonst gutes Befinden. Eigener Verdacht: der Latte macchiato. / лёгкая изжога после сауны, самочувствие хорошее; подозрение на латте макиато.",
    notiz: "Danach Sauna. Die Erbsen (Hülsenfrüchte) können Blähungen machen; Kaffee, Fett und Wärme/Liegen in der Sauna können Sodbrennen fördern. / Горох может давать вздутие; кофе, жир и лежание в жаре — изжогу."
  }
];
