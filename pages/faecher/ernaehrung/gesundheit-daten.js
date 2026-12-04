/* ============================================================
   DE: das Gesundheitstagebuch – die Daten (2026-12-04, mit Claude)
       Ein Eintrag pro Tag. Claude trägt ihn aus dem Chat ein
       („в дневник здоровья: …“).
       befinden:   1 = sehr schlecht … 5 = prima
       sodbrennen: 0 = keins, 1 = leicht/kurz, 2 = mittel, 3 = stark
       bauch:      "weich" | "normal" | "gebläht"
       kaffee, sauna, sport: true / false (gab es das an diesem Tag?)
       schlaf: Stunden Schlaf (Apple Watch), imBett: von–bis,
       nachtsAuf: wie oft nachts aufgestanden
   RU: Дневник самочувствия. Одна запись в день; вносит Claude из чата.
   ============================================================ */
window.Q_GESUNDHEIT = [
  {
    datum: "2026-12-04",
    befinden: 5,
    sodbrennen: 1,
    bauch: "weich",
    kaffee: true,
    sauna: true,
    sport: true,
    schlaf: 6.03,          // Stunden (Apple Watch: 6 h 2 min)
    imBett: "23:00–08:00", // ≈ 9 h im Bett
    nachtsAuf: 3,          // so oft nachts aufgestanden (die Toilette)
    schlafNotiz: "Die Apple Watch zeigte unruhigen Schlaf; nachts ca. 3 × zur Toilette aufgestanden, dazu wirre Träume. Selbst: „nicht sehr schlecht geschlafen“. / Часы: сон неровный, ночью ~3 раза в туалет, снится ерунда; сам: спал не так уж плохо.",
    gut: "weicher Bauch, trainierte Muskeln, nach der Sauna erholt – der Zustand ist prima / мягкий живот, мышцы накачаны, после сауны отдохнул – состояние прекрасное",
    notiz: "ca. 16:00 leichtes Sodbrennen nach dem Latte macchiato, um 16:30 schon weg. Morgens die Gymnastik, mittags die Sauna (Arcen). / Около 16:00 лёгкая изжога после латте, к 16:30 прошла."
  }
];
