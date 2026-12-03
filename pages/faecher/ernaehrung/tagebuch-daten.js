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
  }
];
