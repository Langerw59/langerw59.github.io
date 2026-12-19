/* ============================================================
   DE: die Rechenrunden (2026-12-19) – aus dem früheren Mathe-Spaß übernommen:
       die 12 Level als Aufgaben-Generatoren. Jede Runde = 10 NEUE Aufgaben,
       nie dieselben. Eingebaut in die Primarstufe (mathe_grundschule.html)
       als erster Bereich jeder Klasse.
   RU: «вычислительные раунды» из бывшего Mathe-Spaß: 12 уровней,
       каждый раз 10 новых задач. Встроено в Primarstufe.
   ============================================================ */
window.RECHENRUNDEN = (function () {
  const z = (a, b) => a + Math.floor(Math.random() * (b - a + 1)); // Zufallszahl a..b
  const fmt = (n) => n.toLocaleString("de-DE");
  const aufgabe = (id, frage, antwort, tipp, loesung) =>
    ({ id, type: "input", prompt_de: frage, answer: String(antwort), hint_de: tipp, explain_de: loesung,
       prompt_en: "", hint_en: "", explain_en: "" });

  // [Level, Klasse, Name, Generator]
  const LEVEL = [
    [0, 1, "Plus und Minus bis 10", (i) => {
      if (Math.random() < 0.5) { const a = z(0, 9), b = z(1, 10 - a); return aufgabe(i, `${a} + ${b} = ?`, a + b, "Zähle vom größeren weiter.", `${a} + ${b} = ${a + b}`); }
      const a = z(2, 10), b = z(1, a); return aufgabe(i, `${a} − ${b} = ?`, a - b, "Zähle rückwärts.", `${a} − ${b} = ${a - b}`); }],
    [1, 1, "Plus bis 20", (i) => { const a = z(3, 15), b = z(2, 20 - a); return aufgabe(i, `${a} + ${b} = ?`, a + b, "Erst bis 10 auffüllen, dann den Rest.", `${a} + ${b} = ${a + b}`); }],
    [2, 1, "Minus bis 20", (i) => { const a = z(11, 20), b = z(2, a - 1); return aufgabe(i, `${a} − ${b} = ?`, a - b, "Erst bis 10 zurück, dann den Rest.", `${a} − ${b} = ${a - b}`); }],
    [3, 2, "Plus und Minus bis 100", (i) => {
      if (Math.random() < 0.5) { const a = z(10, 80), b = z(5, 100 - a); return aufgabe(i, `${a} + ${b} = ?`, a + b, "Erst die Zehner, dann die Einer.", `${a} + ${b} = ${a + b}`); }
      const a = z(30, 100), b = z(5, a - 5); return aufgabe(i, `${a} − ${b} = ?`, a - b, "Erst die Zehner abziehen, dann die Einer.", `${a} − ${b} = ${a - b}`); }],
    [4, 2, "Das kleine Einmaleins", (i) => { const a = z(2, 10), b = z(2, 10); return aufgabe(i, `${a} · ${b} = ?`, a * b, `${a} · ${b} heißt: ${b}-mal die ${a}.`, `${a} · ${b} = ${a * b}`); }],
    [5, 2, "Geteilt durch", (i) => { const b = z(2, 10), e = z(2, 10); return aufgabe(i, `${b * e} : ${b} = ?`, e, `Welche Zahl mal ${b} ergibt ${b * e}?`, `${b * e} : ${b} = ${e}, weil ${e} · ${b} = ${b * e}`); }],
    [6, 3, "Plus und Minus bis 1000", (i) => {
      if (Math.random() < 0.5) { const a = z(100, 800), b = z(20, 1000 - a); return aufgabe(i, `${a} + ${b} = ?`, a + b, "Hunderter, Zehner, Einer – einzeln rechnen.", `${a} + ${b} = ${a + b}`); }
      const a = z(200, 1000), b = z(20, a - 50); return aufgabe(i, `${a} − ${b} = ?`, a - b, "Hunderter, Zehner, Einer – einzeln abziehen.", `${a} − ${b} = ${a - b}`); }],
    [7, 3, "Mal und geteilt mit Zehnern", (i) => {
      const a = z(2, 9), b = z(2, 9) * 10;
      if (Math.random() < 0.5) return aufgabe(i, `${a} · ${b} = ?`, a * b, `Rechne ${a} · ${b / 10} und hänge eine Null an.`, `${a} · ${b} = ${a * b}`);
      return aufgabe(i, `${a * b} : ${a} = ?`, b, `Rechne ${a * b / 10} : ${a} und hänge eine Null an.`, `${a * b} : ${a} = ${b}`); }],
    [8, 3, "Geteilt mit Rest", (i) => { const b = z(3, 9), e = z(2, 9), r = z(1, b - 1), a = b * e + r;
      return aufgabe(i, `${a} : ${b} = ? (Schreibe z. B. „5 R 2“)`, `${e} R ${r}`, `Wie oft passt die ${b} in ${a}? Was bleibt übrig?`, `${a} : ${b} = ${e} Rest ${r}, weil ${e} · ${b} = ${b * e} und ${a} − ${b * e} = ${r}`); }],
    [9, 4, "Große Zahlen bis 1 Million", (i) => {
      const n = z(10000, 999999), stelle = [10, 100, 1000][z(0, 2)], name = { 10: "Zehner", 100: "Hunderter", 1000: "Tausender" }[stelle];
      const r = Math.round(n / stelle) * stelle;
      return aufgabe(i, `Runde ${fmt(n)} auf ${name}.`, r, `Schau auf die Ziffer rechts von den ${name}n: ab 5 aufrunden.`, `${fmt(n)} ≈ ${fmt(r)}`); }],
    [10, 4, "Schriftlich malnehmen", (i) => { const a = z(120, 989), b = z(3, 9); return aufgabe(i, `${a} · ${b} = ?`, a * b, "Von rechts: Einer · " + b + ", dann Zehner, dann Hunderter – den Übertrag nicht vergessen.", `${a} · ${b} = ${fmt(a * b)}`); }],
    [11, 4, "Schriftlich teilen", (i) => { const b = z(3, 9), e = z(21, 199); return aufgabe(i, `${fmt(b * e)} : ${b} = ?`, e, "Von links Stelle für Stelle teilen.", `${fmt(b * e)} : ${b} = ${e}`); }]
  ];

  return {
    // Themen für die Liste einer Klasse (gs1 … gs4)
    themen(klasseId) {
      const k = parseInt(String(klasseId).replace(/\D/g, ""), 10);
      return LEVEL.filter((l) => l[1] === k).map((l) => ({ id: "rr-" + l[0], title_de: `Level ${l[0]} – ${l[2]}` }));
    },
    ist(id) { return /^rr-\d+$/.test(id); },
    // 10 neue Aufgaben
    runde(id, anzahl) {
      const l = LEVEL.find((x) => "rr-" + x[0] === id);
      if (!l) return [];
      const gesehen = new Set(), liste = [];
      for (let v = 0; liste.length < (anzahl || 10) && v < 200; v++) {
        const t = l[3](`${id}-${liste.length + 1}`);
        if (gesehen.has(t.prompt_de)) continue;
        gesehen.add(t.prompt_de); liste.push(t);
      }
      return liste;
    }
  };
})();
