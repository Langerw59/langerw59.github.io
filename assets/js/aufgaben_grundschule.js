/* ============================================================
   DE: die Aufgaben-Generatoren für ALLE Themen der Primarstufe (2026-12-19).
       Jedes Thema (gs1-zo-01 …) erzeugt bei jedem Start 10 neue Aufgaben.
       Themen mit festen Aufgaben (mathe_grundschule_tasks.json) behalten diese.
       Aufgabe: {type:"input"|"mcq", prompt_de, answer, choices_de?, hint_de, explain_de, bild?}
   RU: генераторы заданий для всех тем начальной школы – каждый раз 10 новых.
   ============================================================ */
window.AUFGABEN_GS = (function () {
  "use strict";
  const z = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
  const w = (arr) => arr[Math.floor(Math.random() * arr.length)];
  const mischen = (arr) => arr.map((x) => [Math.random(), x]).sort((a, b) => a[0] - b[0]).map((x) => x[1]);
  const f = (n) => Number(n).toLocaleString("de-DE");
  const A = (frage, antwort, tipp, loesung, bild) =>
    ({ type: "input", prompt_de: frage, answer: String(antwort), hint_de: tipp || "", explain_de: loesung || String(antwort), bild: bild || "" });
  const M = (frage, richtig, falsche, tipp, loesung, bild) => {
    const set = [String(richtig)];
    falsche.map(String).forEach((x) => { if (!set.includes(x)) set.push(x); });
    return { type: "mcq", prompt_de: frage, choices_de: mischen(set), answer: String(richtig), hint_de: tipp || "", explain_de: loesung || String(richtig), bild: bild || "" };
  };
  const reihe = (sym, n) => sym.repeat(n);
  const strichliste = (n) => ("||||| ".repeat(Math.floor(n / 5)) + "|".repeat(n % 5)).trim();
  const ZAHLWORT = ["", "eins", "zwei", "drei", "vier", "fünf", "sechs", "sieben", "acht", "neun", "zehn", "elf", "zwölf"];
  const NAMEN = ["Anna", "Ben", "Mia", "Tom", "Lea", "Max", "Emma", "Paul"];
  // DE: Farben für Glücksrad und Kugelbeutel – jedes Mal andere Farben und Zahlen. RU: каждый раз другие цвета и числа.
  const FARBEN = [["🟥", "rot", "🔴"], ["🟨", "gelb", "🟡"], ["🟦", "blau", "🔵"], ["🟩", "grün", "🟢"], ["🟪", "lila", "🟣"], ["🟧", "orange", "🟠"]];
  const LAGE_DINGE = [["🍎", "der Apfel"], ["🍌", "die Banane"], ["🐶", "der Hund"], ["🐱", "die Katze"], ["🚗", "das Auto"], ["⚽", "der Ball"], ["🌸", "die Blume"], ["🐟", "der Fisch"], ["⭐", "der Stern"], ["🎈", "der Ballon"]];
  const UEBER_UNTER = [["☀️", "☁️", "Die Sonne ist … den Wolken.", "über"], ["⛵", "🐟", "Der Fisch ist … dem Boot.", "unter"], ["🐦", "🌳", "Der Vogel ist … dem Baum.", "über"], ["💡", "🛋️", "Die Lampe ist … dem Sofa.", "über"], ["🪑", "🐱", "Die Katze ist … dem Stuhl.", "unter"], ["✈️", "🏠", "Das Flugzeug ist … dem Haus.", "über"], ["☂️", "🧒", "Das Kind ist … dem Schirm.", "unter"], ["🌉", "🚤", "Das Boot ist … der Brücke.", "unter"]];
  const FORM_DINGE = [["ein Ball (von vorne)", "der Kreis"], ["eine Münze", "der Kreis"], ["ein Teller", "der Kreis"], ["eine Pizza", "der Kreis"], ["das Schild „Vorfahrt gewähren“", "das Dreieck"], ["ein Stück Pizza", "das Dreieck"], ["eine Tafel Schokolade", "das Rechteck"], ["eine Tür", "das Rechteck"], ["ein Buch", "das Rechteck"], ["eine Seite vom Spielwürfel", "das Quadrat"], ["ein Feld vom Schachbrett", "das Quadrat"]];
  const KOERPER_DINGE = [["ein Spielwürfel", "der Würfel"], ["ein Zuckerwürfel", "der Würfel"], ["ein Eiswürfel", "der Würfel"], ["ein Schuhkarton", "der Quader"], ["ein Ziegelstein", "der Quader"], ["eine Milchpackung", "der Quader"], ["ein Fußball", "die Kugel"], ["eine Orange", "die Kugel"], ["eine Murmel", "die Kugel"], ["eine Getränkedose", "der Zylinder"], ["eine Kerze", "der Zylinder"], ["eine Eiswaffel", "der Kegel"], ["ein Partyhut", "der Kegel"]];
  const SCHWER_LEICHT = [["der Elefant 🐘", "die Feder 🪶"], ["das Auto 🚗", "das Fahrrad 🚲"], ["der Kürbis 🎃", "die Kirsche 🍒"], ["der Hund 🐕", "die Maus 🐭"], ["der Stein 🪨", "das Blatt 🍃"], ["die Wassermelone 🍉", "die Erdbeere 🍓"], ["der Schrank 🚪", "das Kissen 🛏️"], ["das Pferd 🐎", "die Ente 🦆"]];
  const MEHR_WENIGER = [["den Eimer 🪣", "die Tasse ☕"], ["die Badewanne 🛁", "das Glas 🥛"], ["die Gießkanne", "den Löffel 🥄"], ["den Kochtopf 🍲", "den Eierbecher 🥚"], ["die Flasche 🍼", "den Fingerhut"]];
  const SICHER_MOEGLICH = [["Morgen geht die Sonne auf.", "sicher"], ["Mit einem Würfel eine 7 würfeln.", "unmöglich"], ["Mit einem Würfel eine 6 würfeln.", "möglich"], ["Morgen regnet es.", "möglich"], ["Nach Montag kommt Dienstag.", "sicher"], ["Ein Hund lernt fliegen.", "unmöglich"], ["Bei der Münze kommt „Kopf“.", "möglich"], ["Im Sommer schneit es in Willich.", "unmöglich"], ["Ein Jahr hat 12 Monate.", "sicher"], ["Du ziehst aus einem Beutel mit nur roten Kugeln eine rote Kugel.", "sicher"], ["Du ziehst aus einem Beutel mit nur roten Kugeln eine blaue Kugel.", "unmöglich"], ["Dein Freund ruft dich heute an.", "möglich"]];
  const VIELECKE = [["ein Dreieck", 3], ["ein Quadrat", 4], ["ein Rechteck", 4], ["ein Viereck", 4], ["ein Fünfeck", 5], ["ein Sechseck", 6]];
  const SPIEGELACHSEN = [["ein Quadrat", 4, "⬜"], ["ein Rechteck", 2, "▭"], ["ein gleichseitiges Dreieck", 3, "🔺"], ["ein Herz", 1, "❤️"], ["der Buchstabe A", 1, "A"], ["der Buchstabe H", 2, "H"], ["der Buchstabe F", 0, "F"], ["der Buchstabe M", 1, "M"], ["der Buchstabe X", 2, "X"], ["der Buchstabe R", 0, "R"], ["der Buchstabe T", 1, "T"]];
  const KOMBI = [["Hosen", "T-Shirts"], ["Mützen", "Schals"], ["Brotsorten", "Beläge"], ["Eissorten", "Becherfarben"], ["Röcke", "Blusen"], ["Säfte", "Strohhalmfarben"]];
  const FIGUREN_3 = [["Ein Viereck mit 4 rechten Winkeln und 4 gleich langen Seiten heißt …", "das Quadrat", ["das Rechteck", "die Raute"]], ["Ein Viereck mit 4 rechten Winkeln, gegenüberliegende Seiten gleich lang, heißt …", "das Rechteck", ["das Quadrat", "das Dreieck"]], ["Ein Viereck mit 4 gleich langen Seiten, aber schiefen Winkeln heißt …", "die Raute", ["das Quadrat", "das Rechteck"]], ["Ein Dreieck mit 3 gleich langen Seiten heißt …", "gleichseitig", ["rechtwinklig", "stumpfwinklig"]], ["Ein Dreieck mit einem rechten Winkel heißt …", "rechtwinklig", ["gleichseitig", "spitzwinklig"]], ["Ein Dreieck mit 2 gleich langen Seiten heißt …", "gleichschenklig", ["gleichseitig", "rechtwinklig"]], ["Wie viele rechte Winkel hat ein Rechteck?", "4", ["2", "1"]], ["Wie viele rechte Winkel hat ein rechtwinkliges Dreieck?", "1", ["2", "3"]]];
  const KOERPER_ZAHLEN = [["ein Würfel", "Ecken", 8], ["ein Würfel", "Kanten", 12], ["ein Würfel", "Flächen", 6], ["ein Quader", "Ecken", 8], ["ein Quader", "Kanten", 12], ["ein Quader", "Flächen", 6], ["eine Pyramide (mit quadratischem Boden)", "Ecken", 5], ["eine Pyramide (mit quadratischem Boden)", "Kanten", 8], ["eine Pyramide (mit quadratischem Boden)", "Flächen", 5], ["ein Zylinder", "Flächen", 3], ["ein Würfelnetz", "Quadrate", 6]];
  const UMFRAGEN = [["welches Tier deine Klasse am liebsten mag.", "Hund", "Katze"], ["welche Farbe deine Klasse am liebsten mag.", "Blau", "Rot"], ["wie die Kinder zur Schule kommen.", "zu Fuß", "mit dem Bus"], ["welches Obst die Kinder am liebsten essen.", "Apfel", "Banane"], ["welchen Sport die Kinder mögen.", "Fußball", "Schwimmen"], ["welche Jahreszeit die Kinder lieben.", "Sommer", "Winter"]];
  const DIAGRAMME = [["Die Temperatur jeden Tag in einer Woche", "Liniendiagramm", ["Kreisdiagramm", "Säulendiagramm"]], ["Wie groß eine Sonnenblume jede Woche wird", "Liniendiagramm", ["Kreisdiagramm", "Säulendiagramm"]], ["Die Lieblingsfarben der Klasse vergleichen", "Säulendiagramm", ["Liniendiagramm", "Kreisdiagramm"]], ["Wie viele Bücher jedes Kind gelesen hat", "Säulendiagramm", ["Liniendiagramm", "Kreisdiagramm"]], ["Welcher Teil der Klasse Jungen und welcher Mädchen sind", "Kreisdiagramm", ["Liniendiagramm", "Säulendiagramm"]], ["Wofür das Taschengeld ausgegeben wird (Anteile vom Ganzen)", "Kreisdiagramm", ["Liniendiagramm", "Säulendiagramm"]], ["Die Zahl der Besucher im Zoo jeden Monat", "Liniendiagramm", ["Kreisdiagramm", "Säulendiagramm"]], ["Wie viele Tore jede Mannschaft geschossen hat", "Säulendiagramm", ["Liniendiagramm", "Kreisdiagramm"]]];
  const WUERFEL_EREIGNISSE = [["eine gerade Zahl", 3], ["eine ungerade Zahl", 3], ["eine 6", 1], ["eine 1", 1], ["eine Zahl größer als 4", 2], ["eine Zahl kleiner als 3", 2], ["eine Zahl größer als 1", 5], ["eine 7", 0], ["eine Zahl kleiner als 5", 4]];
  // DE: das Glücksrad – Farben, Anzahl der Felder und Frage jedes Mal neu. RU: колесо фортуны – цвета, число полей и вопрос каждый раз новые.
  const gluecksrad = () => {
    const [a, b, c] = mischen(FARBEN.slice()).slice(0, 3);
    const na = z(1, 6), nb = z(1, 6), FA = (n) => n === 1 ? "1 Feld" : `${n} Felder`;
    const bild = mischen([...Array(na).fill(a[0]), ...Array(nb).fill(b[0])]).join("");
    const art = z(1, 3);
    if (art === 1) {
      if (na === nb) return M(`Glücksrad: ${FA(na)} ${a[1]}, ${FA(nb)} ${b[1]}. Wo bleibt es eher stehen?`, "beides gleich", [a[1], b[1]], "Zähle die Felder jeder Farbe.", "Gleich viele Felder = gleiche Chance.", bild);
      const r = na > nb ? a[1] : b[1];
      return M(`Glücksrad: ${FA(na)} ${a[1]}, ${FA(nb)} ${b[1]}. Wo bleibt es eher stehen?`, r, [na > nb ? b[1] : a[1], "beides gleich"], "Mehr Felder = mehr Chancen.", `Eher ${r} (${Math.max(na, nb)} von ${na + nb} Feldern).`, bild);
    }
    if (art === 2) return M(`Glücksrad: ${FA(na)} ${a[1]}, ${FA(nb)} ${b[1]}. Kann es auf ${c[1]} stehen bleiben?`, "unmöglich", ["sicher", "möglich"], `Gibt es ein ${c[1]}es Feld?`, `Es gibt kein ${c[1]}es Feld – unmöglich.`, bild);
    return A(`Glücksrad: ${FA(na)} ${a[1]}, ${FA(nb)} ${b[1]}. Bei wie vielen von ${na + nb} Feldern gewinnt ${a[1]}?`, na, `Zähle nur die ${a[1]}en Felder.`, `${na} von ${na + nb}`, bild);
  };
  // DE: der Kugelbeutel (Klasse 2) – ebenso jedes Mal anders. RU: мешочек с шариками – тоже каждый раз иначе.
  const kugelBeutel = () => {
    const [a, b, c] = mischen(FARBEN.slice()).slice(0, 3);
    const na = z(1, 9), nb = z(1, 9);
    const bild = mischen([...Array(na).fill(a[2]), ...Array(nb).fill(b[2])]).join("");
    if (Math.random() < 0.25) return M(`Im Beutel: ${na} ${a[1]}e und ${nb} ${b[1]}e Kugeln. Ziehst du eine ${c[1]}e Kugel?`, "unmöglich", ["sicher", "möglich"], `Liegt eine ${c[1]}e Kugel drin?`, "Unmöglich – es gibt keine.", bild);
    if (na === nb) return M(`Im Beutel: ${na} ${a[1]}e und ${nb} ${b[1]}e Kugeln. Was ziehst du wahrscheinlich?`, "beides gleich", [a[1], b[1]], "Zähle beide Farben.", "Gleich viele – gleiche Chance.", bild);
    const r = na > nb ? a[1] : b[1];
    return M(`Im Beutel: ${na} ${a[1]}e und ${nb} ${b[1]}e Kugeln. Was ziehst du wahrscheinlich?`, r, [na > nb ? b[1] : a[1], "beides gleich"], "Wovon gibt es mehr?", `${r} – davon gibt es mehr.`, bild);
  };
  const DINGE = [["🍎", "Äpfel"], ["⭐", "Sterne"], ["🐟", "Fische"], ["🚗", "Autos"], ["🎈", "Ballons"], ["🌸", "Blumen"]];

  // ---------- Bausteine für Rechenaufgaben ----------
  const plus = (max, minA) => { const a = z(minA || 0, max - 1), b = z(1, max - a); return A(`${a} + ${b} = ?`, a + b, "Zähle vom größeren weiter.", `${a} + ${b} = ${a + b}`); };
  const minus = (max) => { const a = z(2, max), b = z(1, a); return A(`${a} − ${b} = ?`, a - b, "Zähle rückwärts.", `${a} − ${b} = ${a - b}`); };
  const zehnerUeber = () => { const a = z(6, 9), b = z(11 - a, 9); return A(`${a} + ${b} = ?`, a + b, `Erst bis 10: ${a} + ${10 - a} = 10, dann noch ${b - (10 - a)}.`, `${a} + ${b} = ${a + b}`); };

  const G = {
    // ===================== Klasse 1 =====================
    "gs1-zo-01": () => { const [s, n] = w(DINGE), k = z(1, 12); return A(`Wie viele ${n} siehst du?`, k, "Zähle langsam, zeige mit dem Finger.", `Es sind ${k}.`, reihe(s, k)); },
    "gs1-zo-02": () => w([
      () => { const a = z(1, 19); return A(`Welche Zahl kommt nach ${a}?`, a + 1, "Zähle eins weiter.", `Nach ${a} kommt ${a + 1}.`); },
      () => { const a = z(2, 20); return A(`Welche Zahl kommt vor ${a}?`, a - 1, "Zähle eins zurück.", `Vor ${a} kommt ${a - 1}.`); },
      () => { const a = z(1, 20), b = z(1, 20); if (a === b) return A(`Welche Zahl kommt nach ${a}?`, a + 1); return M(`Welche Zahl ist größer: ${a} oder ${b}?`, Math.max(a, b), [Math.min(a, b)], "Welche Zahl kommt beim Zählen später?", `${Math.max(a, b)} ist größer.`); }
    ])(),
    "gs1-zo-03": () => w([
      () => { const n = z(3, 10), a = z(1, n - 1); return A(`${a} + ? = ${n}`, n - a, `Wie viel fehlt von ${a} bis ${n}?`, `${a} + ${n - a} = ${n}`); },
      () => { const a = z(1, 9); return A(`Ergänze auf 10: ${a} + ? = 10`, 10 - a, "Denk an die Finger: zusammen 10.", `${a} + ${10 - a} = 10`); }
    ])(),
    "gs1-zo-04": () => { const [s, n] = w(DINGE), a = z(1, 5), b = z(1, 10 - a); return A(`Wie viele ${n} sind es zusammen? ${a} + ${b}`, a + b, "Zähle alle zusammen.", `${a} + ${b} = ${a + b}`, reihe(s, a) + " + " + reihe(s, b)); },
    "gs1-zo-05": () => { const [s, n] = w(DINGE), a = z(3, 10), b = z(1, a - 1); return A(`${a} ${n}, ${b} gehen weg. Wie viele bleiben?`, a - b, "Streiche in Gedanken weg und zähle den Rest.", `${a} − ${b} = ${a - b}`, reihe(s, a)); },
    "gs1-zo-06": () => w([() => plus(20), () => minus(20)])(),
    "gs1-zo-07": () => w([zehnerUeber, () => { const a = z(11, 18), b = z(a - 9, 9); return A(`${a} − ${b} = ?`, a - b, `Erst bis 10: ${a} − ${a - 10} = 10, dann noch ${b - (a - 10)} weg.`, `${a} − ${b} = ${a - b}`); }])(),
    "gs1-zo-08": () => w([
      () => { const s = z(1, 3), a = z(0, 8); const r = [a, a + s, a + 2 * s, a + 3 * s]; return A(`Wie geht es weiter? ${r.join(", ")}, ?`, a + 4 * s, `Jedes Mal kommt ${s} dazu.`, `${a + 4 * s} (immer +${s})`); },
      () => { const a = z(2, 19); return A(`Der Nachbar links von ${a} ist …`, a - 1, "Der Vorgänger ist eins kleiner.", `${a - 1}`); }
    ])(),
    "gs1-zo-09": () => w([
      () => { const a = z(2, 6), b = z(1, 4); return A(`Lena hat ${a} Murmeln. Sie bekommt ${b} dazu. Wie viele hat sie jetzt?`, a + b, "Dazu bekommen heißt plus.", `${a} + ${b} = ${a + b}`); },
      () => { const a = z(5, 10), b = z(1, 4); return A(`Im Bus sitzen ${a} Kinder. ${b} steigen aus. Wie viele sind noch im Bus?`, a - b, "Aussteigen heißt minus.", `${a} − ${b} = ${a - b}`); }
    ])(),
    "gs1-rf-01": () => w([
      () => { const [a, b] = mischen(LAGE_DINGE).slice(0, 2), frage = w(["links", "rechts"]); const r = frage === "links" ? a : b; return M(`Was liegt ${frage}? ${a[0]} ${b[0]}`, `${r[1]} ${r[0]}`, [`${(r === a ? b : a)[1]} ${(r === a ? b : a)[0]}`], frage === "links" ? "Links ist die Seite, wo du anfängst zu lesen." : "Rechts ist die Seite, wo die Zeile aufhört.", `${frage[0].toUpperCase() + frage.slice(1)} liegt ${r[1]}.`); },
      () => { const [oben, unten, satz, wort] = w(UEBER_UNTER); return M(satz, wort, wort === "über" ? ["unter", "neben"] : ["über", "neben"], "Schau auf das Bild: was ist oben, was ist unten?", satz.replace("…", wort), `${oben}\n${unten}`); }
    ])(),
    "gs1-rf-02": () => w([
      () => { const [ding, form] = w(FORM_DINGE); return M(`Welche Form hat ${ding}?`, form, mischen(["der Kreis", "das Dreieck", "das Quadrat", "das Rechteck"].filter((x) => x !== form)).slice(0, 2), "Stell dir das Ding von vorne vor.", `${ding[0].toUpperCase() + ding.slice(1)}: ${form}.`); },
      () => { const [form, e] = w([["ein Dreieck", 3], ["ein Quadrat", 4], ["ein Rechteck", 4], ["ein Kreis", 0]]); return M(`Wie viele Ecken hat ${form}?`, String(e), mischen(["0", "3", "4", "5"].filter((x) => x !== String(e))).slice(0, 2), "Zähle die Spitzen.", `${form[0].toUpperCase() + form.slice(1)} hat ${e} Ecken.`); },
      () => { const sym = w(["🔺", "🟦", "🟡"]), name = { "🔺": "Dreiecke", "🟦": "Quadrate", "🟡": "Kreise" }[sym], k = z(2, 6); const andere = ["🔺", "🟦", "🟡"].filter((x) => x !== sym); const reiheF = mischen([...Array(k).fill(sym), ...Array(z(2, 5)).fill(0).map(() => w(andere))]); return A(`Wie viele ${name} siehst du?`, k, "Zeige mit dem Finger auf jede Form.", `Es sind ${k} ${name}.`, reiheF.join(" ")); }
    ])(),
    "gs1-rf-03": () => { const [a, b, c] = mischen(w([["🔴", "🔵", "🟢"], ["⭐", "🌙", "☀️"], ["🍎", "🍐", "🍌"], ["🟩", "🟨", "🟥"], ["🐶", "🐱", "🐭"], ["🚗", "🚲", "🚌"]])); const muster = w([[a, b], [a, b, b], [a, a, b], [a, b, c]]); const lang = muster.length * 2 + z(0, muster.length - 1); const r = Array.from({ length: lang }, (_, i) => muster[i % muster.length]); const naechstes = muster[lang % muster.length]; return M(`Was kommt als Nächstes? ${r.join(" ")} ?`, naechstes, [...new Set(muster)].filter((x) => x !== naechstes).concat(muster.length === 2 && new Set(muster).size === 2 ? [] : []), "Schau, welcher Teil sich wiederholt.", `${naechstes} – das Muster ${muster.join(" ")} wiederholt sich.`); },
    "gs1-rf-04": () => { const r = w(["A", "H", "M", "O", "T", "U", "V", "W", "X", "Y"]), f2 = mischen(["F", "G", "J", "L", "N", "P", "R", "S", "Z"]).slice(0, 2); const opt = [r, ...f2].sort(); return M(`Welcher Buchstabe ist symmetrisch (gleich, wenn man ihn in der Mitte senkrecht faltet): ${opt.join(", ")}?`, r, f2, "Falte in Gedanken in der Mitte.", `${r} – beide Hälften sind gleich.`); },
    "gs1-rf-05": () => w([
      () => { const [ding, k] = w(KOERPER_DINGE); return M(`Welche Form hat ${ding}?`, k, mischen(["der Würfel", "der Quader", "die Kugel", "der Zylinder", "der Kegel"].filter((x) => x !== k)).slice(0, 2), "Stell dir das Ding in der Hand vor: rund? eckig?", `${ding[0].toUpperCase() + ding.slice(1)}: ${k}.`); },
      () => { const [frage, r, f1] = w([["Wie viele Flächen hat ein Würfel?", "6", ["4", "8"]], ["Welcher Körper kann rollen und hat keine Ecke?", "die Kugel", ["der Würfel", "der Quader"]], ["Welcher Körper hat 6 gleich große Quadrate als Flächen?", "der Würfel", ["der Quader", "der Zylinder"]], ["Welcher Körper sieht aus wie eine Dose?", "der Zylinder", ["der Kegel", "die Kugel"]]]); return M(frage, r, f1, "Denk an Dinge aus der Küche oder dem Kinderzimmer.", r); }
    ])(),
    "gs1-rf-06": () => { const a = z(2, 5), b = z(2, 5); return A(`Ein Rechteck auf Kästchenpapier ist ${a} Kästchen breit und ${b} hoch. Wie viele Kästchen hat der Rand oben?`, a, "Oben ist die Breite.", `Oben sind es ${a} Kästchen.`, "⬜".repeat(a)); },
    "gs1-gm-01": () => w([
      () => { const a = z(2, 9), b = z(2, 9); if (a === b) return A("Wie viele Finger hat eine Hand?", 5); return M(`Wo sind mehr? ${"🍎".repeat(a)} oder ${"🍐".repeat(b)}`, a > b ? "die Äpfel" : "die Birnen", [a > b ? "die Birnen" : "die Äpfel"], "Zähle beide.", `${Math.max(a, b)} ist mehr als ${Math.min(a, b)}.`); },
      () => M("Was ist länger?", "der Zug 🚆", ["die Maus 🐭"], "Stell dir beide nebeneinander vor.", "Der Zug ist länger.")
    ])(),
    "gs1-gm-02": () => { const a = z(2, 15), b = z(1, 8); return A(`Ein Stift ist ${a} cm lang, ein zweiter ${b} cm. Wie lang sind beide hintereinander?`, a + b, "Beide Längen zusammenzählen.", `${a} cm + ${b} cm = ${a + b} cm`); },
    "gs1-gm-03": () => { const h = z(1, 12); const uhr = ["🕐", "🕑", "🕒", "🕓", "🕔", "🕕", "🕖", "🕗", "🕘", "🕙", "🕚", "🕛"][h - 1]; return A("Wie viel Uhr ist es? (nur die Stunde)", h, "Der kurze Zeiger zeigt die Stunde.", `Es ist ${h} Uhr.`, uhr); },
    "gs1-gm-04": () => { const a = z(1, 5), b = z(1, 5); return A(`Du hast ${a} € und bekommst ${b} € dazu. Wie viel Euro hast du?`, a + b, "Euro zusammenzählen.", `${a} € + ${b} € = ${a + b} €`, "🪙".repeat(a) + " + " + "🪙".repeat(b)); },
    "gs1-gm-05": () => w([
      () => { const [schwer, leicht] = w(SCHWER_LEICHT), fr = w(["schwerer", "leichter"]); const r = fr === "schwerer" ? schwer : leicht; return M(`Was ist ${fr}: ${schwer} oder ${leicht}?`, r, [r === schwer ? leicht : schwer], fr === "schwerer" ? "Was kannst du schwerer hochheben?" : "Was kannst du leichter hochheben?", `${r[0].toUpperCase() + r.slice(1)} ist ${fr}.`); },
      () => { const [gross, klein] = w(MEHR_WENIGER), fr = w(["mehr", "weniger"]); const r = fr === "mehr" ? gross : klein; return M(`Wo passt ${fr} Wasser hinein: in ${gross} oder in ${klein}?`, r, [r === gross ? klein : gross], "Was ist größer?", `In ${r} passt ${fr} Wasser.`); }
    ])(),
    "gs1-gm-06": () => { const a = z(2, 8), b = z(1, 5); return A(`Ein Lolli kostet ${a} €. Ein Eis kostet ${b} €. Was kosten beide zusammen?`, a + b, "Preise zusammenzählen.", `${a} € + ${b} € = ${a + b} €`); },
    "gs1-dhw-01": () => { const k = z(3, 20); return A(`Wie viele Striche sind es? ${strichliste(k)}`, k, "Ein Bündel ||||| sind 5. Zähle in Fünfern weiter.", `Es sind ${k} Striche.`); },
    "gs1-dhw-02": () => { const h = z(2, 8), k = z(2, 8); return A(`In der Tabelle steht: 🐶 Hunde ${h}, 🐱 Katzen ${k}. Wie viele Tiere sind es zusammen?`, h + k, "Beide Zahlen zusammenzählen.", `${h} + ${k} = ${h + k}`); },
    "gs1-dhw-03": () => { const a = z(1, 6), b = z(1, 6); return A(`🍎 ${"■".repeat(a)}  🍌 ${"■".repeat(b)}  – Wie viele Äpfel zeigt das Bild?`, a, "Zähle die Kästchen hinter dem Apfel.", `${a} Äpfel.`); },
    "gs1-dhw-04": () => { const a = z(1, 7), b = z(1, 7), c = z(1, 7); const m = Math.max(a, b, c); if ([a, b, c].filter((x) => x === m).length > 1) return A(`Zähle: ${"⭐".repeat(a)}`, a); const sieger = a === m ? "Rot" : b === m ? "Blau" : "Grün"; return M(`Rot ${a}, Blau ${b}, Grün ${c} Stimmen. Welche Farbe hat die meisten?`, sieger, ["Rot", "Blau", "Grün"].filter((x) => x !== sieger), "Die größte Zahl gewinnt.", `${sieger} hat ${m} Stimmen.`); },
    "gs1-dhw-05": () => { const [satz, r] = w(SICHER_MOEGLICH); return M(`${satz} Das ist …`, r, ["sicher", "möglich", "unmöglich"].filter((x) => x !== r), "Passiert es immer, manchmal oder nie?", `Das ist ${r}.`); },

    // ===================== Klasse 2 =====================
    "gs2-zo-01": () => w([
      () => { const n = z(11, 99); return A(`Wie viele Zehner hat die Zahl ${n}?`, Math.floor(n / 10), "Die linke Ziffer sind die Zehner.", `${n} = ${Math.floor(n / 10)} Zehner und ${n % 10} Einer`); },
      () => { const t = z(1, 9), e = z(0, 9); return A(`${t} Zehner und ${e} Einer sind …`, t * 10 + e, "Zehner nach links, Einer nach rechts.", `${t * 10 + e}`); }
    ])(),
    "gs2-zo-02": () => w([
      () => { const a = z(1, 8) * 10 + z(0, 4), b = z(1, 9 - Math.floor(a / 10)) * 10 + z(0, 5 - (a % 10) > 0 ? 5 - (a % 10) : 0); return A(`${a} + ${b} = ?`, a + b, "Zehner plus Zehner, Einer plus Einer.", `${a} + ${b} = ${a + b}`); },
      () => { const a = z(3, 9) * 10 + z(5, 9), b = z(1, Math.floor(a / 10) - 1) * 10 + z(0, a % 10); return A(`${a} − ${b} = ?`, a - b, "Zehner minus Zehner, Einer minus Einer.", `${a} − ${b} = ${a - b}`); }
    ])(),
    "gs2-zo-03": () => w([
      () => { const a = z(1, 7) * 10 + z(5, 9), b = z(1, 2) * 10 + z(5, 9); return A(`${a} + ${b} = ?`, a + b, "Erst die Zehner, dann die Einer – über den Zehner!", `${a} + ${b} = ${a + b}`); },
      () => { const a = z(4, 9) * 10 + z(0, 4), b = z(1, 3) * 10 + z(5, 9); return A(`${a} − ${b} = ?`, a - b, "Erst die Zehner weg, dann die Einer.", `${a} − ${b} = ${a - b}`); }
    ])(),
    "gs2-zo-04": () => { const a = z(2, 8), b = w([9, 19, 29, 39]); return A(`${a * 10} + ${b} = ?  (Tipp: ${b + 1} − 1)`, a * 10 + b, `Rechne ${a * 10} + ${b + 1} und dann − 1.`, `${a * 10} + ${b} = ${a * 10 + b}`); },
    "gs2-zo-05": () => w([
      () => { const a = z(2, 50); return A(`Das Doppelte von ${a} ist …`, 2 * a, "Doppelt = zweimal = plus sich selbst.", `${a} + ${a} = ${2 * a}`); },
      () => { const a = z(1, 50) * 2; return A(`Die Hälfte von ${a} ist …`, a / 2, "Halbieren = in zwei gleiche Teile.", `${a} : 2 = ${a / 2}`); }
    ])(),
    "gs2-zo-06": () => { const r = w([2, 5, 10]), k = z(1, 10); return A(`${k} · ${r} = ?`, k * r, `Zähle in ${r}er-Schritten.`, `${k} · ${r} = ${k * r}`); },
    "gs2-zo-07": () => { const k = w([2, 3, 4, 5]), je = z(2, 5); return A(`${k * je} Bonbons werden an ${k} Kinder verteilt. Wie viele bekommt jedes Kind?`, je, "Gerecht verteilen = teilen.", `${k * je} : ${k} = ${je}`, "🍬".repeat(k * je)); },
    "gs2-zo-08": () => { const a = z(11, 49), b = z(11, 49), s = a + b, r = Math.round(s / 10) * 10; return M(`Ungefähr: ${a} + ${b} ≈ ?`, r, [r - 10, r + 10, r + 20], "Runde beide Zahlen auf Zehner.", `${a} + ${b} = ${s}, ungefähr ${r}`); },
    "gs2-zo-09": () => w([
      () => { const p = z(2, 9), k = z(2, 5); return A(`Ein Heft kostet ${p} €. Tim kauft ${k} Hefte. Wie viel bezahlt er?`, p * k, "Gleiche Preise mehrmals = malnehmen.", `${k} · ${p} € = ${p * k} €`); },
      () => { const a = z(30, 90), b = z(10, a - 5); return A(`Das Buch hat ${a} Seiten. Mia hat ${b} gelesen. Wie viele fehlen noch?`, a - b, "Was noch fehlt = minus.", `${a} − ${b} = ${a - b}`); }
    ])(),
    "gs2-rf-01": () => w([
      () => { const [fig, e] = w(VIELECKE), was = w(["Ecken", "Seiten"]); return M(`Wie viele ${was} hat ${fig}?`, String(e), mischen([e - 1, e + 1, e + 2].map(String)).slice(0, 2), "Ein Vieleck hat genauso viele Seiten wie Ecken.", `${fig[0].toUpperCase() + fig.slice(1)} hat ${e} ${was}.`); },
      () => { const [beschr, r, f1] = w([["Welche Figur hat 4 gleich lange Seiten und 4 rechte Winkel?", "das Quadrat", ["das Rechteck", "das Dreieck"]], ["Welche Figur hat 4 rechte Winkel, aber nicht alle Seiten gleich lang?", "das Rechteck", ["das Quadrat", "der Kreis"]], ["Welche Figur hat 3 Ecken?", "das Dreieck", ["das Viereck", "der Kreis"]], ["Welche Figur hat keine Ecke?", "der Kreis", ["das Dreieck", "das Quadrat"]]]); return M(beschr, r, f1, "Zähle Ecken und vergleiche die Seiten.", r); }
    ])(),
    "gs2-rf-02": () => { const [fig, r, bild] = w(SPIEGELACHSEN); return M(`Wie viele Spiegelachsen hat ${fig}?`, String(r), mischen([0, 1, 2, 3, 4].filter((x) => x !== r).map(String)).slice(0, 2), "Wo kannst du falten, damit beide Hälften genau aufeinander liegen?", `${fig[0].toUpperCase() + fig.slice(1)} hat ${r} Spiegelachse${r === 1 ? "" : "n"}.`, bild); },
    "gs2-rf-03": () => { const a = z(3, 12), b = z(3, 12); if (a === b) return A(`Eine Strecke ist ${a} cm lang. Wie lang sind zwei davon?`, 2 * a); return M(`Strecke A ist ${a} cm, Strecke B ist ${b} cm lang. Welche ist länger?`, a > b ? "A" : "B", [a > b ? "B" : "A"], "Vergleiche die Zahlen.", `${a > b ? "A" : "B"} ist länger.`); },
    "gs2-rf-04": () => { const a = z(2, 6), b = z(2, 6); return A(`Ein Rechteck ist ${a} cm lang und ${b} cm breit. Wie lang ist der Rand (der Umfang)?`, 2 * a + 2 * b, "Alle vier Seiten zusammenzählen.", `${a} + ${b} + ${a} + ${b} = ${2 * a + 2 * b} cm`); },
    "gs2-rf-05": () => { const a = z(2, 6), b = z(2, 4); return A(`Ein Würfelgebäude: ${a} Würfel nebeneinander, ${b} Reihen hintereinander. Wie viele Würfel sind es?`, a * b, "Reihen mal Würfel pro Reihe.", `${b} · ${a} = ${a * b}`, ("🟦".repeat(a) + "\n").repeat(b)); },
    "gs2-rf-06": () => { const s = z(1, 5), r = z(1, 5); return M(`Im Raster: Spalte ${s}, Zeile ${r}. Wie schreibt man das?`, `(${s}|${r})`, [`(${r}|${s})`, `(${s + 1}|${r})`], "Erst die Spalte (rechts), dann die Zeile (hoch).", `(${s}|${r})`); },
    "gs2-gm-01": () => w([
      () => { const h = z(1, 12), vorher = h === 1 ? 12 : h - 1; return M(`Halb ${ZAHLWORT[h]} – wie viel Uhr ist das?`, `${vorher}:30`, [`${h}:30`, `${h}:00`], `Halb ${ZAHLWORT[h]} = eine halbe Stunde vor ${h} Uhr.`, `Halb ${ZAHLWORT[h]} = ${vorher}:30.`); },
      () => { const h = z(1, 12); return M(`Viertel nach ${ZAHLWORT[h]} – wie viel Uhr ist das?`, `${h}:15`, [`${h}:45`, `${h === 1 ? 12 : h - 1}:15`], "Viertel = 15 Minuten. „Nach“ = nach der vollen Stunde.", `${h}:15.`); },
      () => { const h = z(1, 12), vorher = h === 1 ? 12 : h - 1; return M(`Viertel vor ${ZAHLWORT[h]} – wie viel Uhr ist das?`, `${vorher}:45`, [`${h}:45`, `${h}:15`], "Viertel vor = 15 Minuten vor der vollen Stunde.", `${vorher}:45.`); },
      () => { const h = z(1, 4); return A(`Wie viele Minuten haben ${h === 1 ? "eine Stunde" : h + " Stunden"}?`, 60 * h, "1 Stunde = 60 Minuten.", `${60 * h} Minuten.`); }
    ])(),
    "gs2-gm-02": () => { const p = z(1, 9) * 10 + w([0, 5]); return A(`Ein Brötchen kostet ${p} Cent. Du zahlst mit 1 €. Wie viel Cent Wechselgeld bekommst du?`, 100 - p, "1 € = 100 Cent.", `100 − ${p} = ${100 - p} Cent`); },
    "gs2-gm-03": () => w([
      () => { const m = z(1, 9); return A(`${m} m = ? cm`, m * 100, "1 m = 100 cm.", `${m} m = ${m * 100} cm`); },
      () => { const m = z(1, 9); return A(`${m * 100} cm = ? m`, m, "100 cm = 1 m.", `${m * 100} cm = ${m} m`); }
    ])(),
    "gs2-gm-04": () => w([
      () => { const k = z(1, 9); return A(`${k} kg = ? g`, k * 1000, "1 kg = 1000 g.", `${k} kg = ${f(k * 1000)} g`); },
      () => { const k = z(1, 9); return A(`${f(k * 1000)} g = ? kg`, k, "1000 g = 1 kg.", `${f(k * 1000)} g = ${k} kg`); },
      () => { const [r, f1] = w([["eine Packung Mehl", ["eine Ameise", "ein Auto"]], ["eine Packung Zucker", ["ein Blatt Papier", "ein Pferd"]], ["eine große Flasche Wasser", ["ein Bleistift", "ein Schrank"]], ["eine Ananas", ["eine Erbse", "ein Kühlschrank"]]]); return M(`Was wiegt ungefähr 1 kg? ${[r, ...f1].sort().join(" / ")}`, r, f1, "Etwas, das du gut mit einer Hand tragen kannst.", `${r[0].toUpperCase() + r.slice(1)} wiegt ungefähr 1 kg.`); }
    ])(),
    "gs2-gm-05": () => w([
      () => { const l = z(1, 9); return A(`${l} l = ? ml`, l * 1000, "1 l = 1000 ml.", `${l} l = ${f(l * 1000)} ml`); },
      () => { const k = z(2, 9), [gef, l] = w([["Flasche", 1], ["Kanne", 2], ["Eimer", 5]]); return A(`Eine ${gef} hat ${l} l. Wie viele Liter haben ${k} solche ${gef === "Flasche" ? "Flaschen" : gef === "Kanne" ? "Kannen" : "Eimer"}?`, k * l, "Malnehmen: Anzahl · Liter.", `${k} · ${l} l = ${k * l} l`); }
    ])(),
    "gs2-gm-06": () => { const p = z(2, 5), k = z(2, 4), g = 20; return A(`Ein Spielzeug kostet ${p} €. Du kaufst ${k} Stück und zahlst mit ${g} €. Wie viel bekommst du zurück?`, g - p * k, "Erst den Preis ausrechnen, dann vom Geld abziehen.", `${k} · ${p} = ${p * k} €, ${g} − ${p * k} = ${g - p * k} €`); },
    "gs2-dhw-01": () => { const a = z(3, 25); return A(`Die Strichliste zeigt ${strichliste(a)}. Welche Zahl schreibst du in die Tabelle?`, a, "Ein Bündel ||||| sind 5. Zähle in Fünfern.", `${a}`); },
    "gs2-dhw-02": () => { const a = z(2, 9), b = z(2, 9); return A(`Säule A ist ${a} Kästchen hoch, Säule B ${b}. Wie viele Kästchen mehr hat die höhere Säule?`, Math.abs(a - b), "Größere minus kleinere Zahl.", `${Math.max(a, b)} − ${Math.min(a, b)} = ${Math.abs(a - b)}`); },
    "gs2-dhw-03": () => { const f1 = z(5, 15), f2 = z(5, 15); if (f1 === f2) return A(`In der Klasse sind ${f1} Mädchen und ${f2} Jungen. Wie viele Kinder?`, f1 + f2); return M(`Fußball: ${f1} Kinder, Schwimmen: ${f2} Kinder. Was mögen mehr Kinder?`, f1 > f2 ? "Fußball" : "Schwimmen", [f1 > f2 ? "Schwimmen" : "Fußball"], "Vergleiche die Zahlen.", `${f1 > f2 ? "Fußball" : "Schwimmen"} (${Math.max(f1, f2)})`); },
    "gs2-dhw-04": () => { const [x, y] = w(KOMBI), a = z(2, 4), b = z(2, 4); return A(`Du hast ${a} ${x} und ${b} ${y}. Wie viele verschiedene Kombinationen gibt es (immer 1 + 1)?`, a * b, "Jedes Teil der ersten Sorte mit jedem der zweiten.", `${a} · ${b} = ${a * b}`); },
    "gs2-dhw-05": () => kugelBeutel(),

    // ===================== Klasse 3 =====================
    "gs3-zo-01": () => w([
      () => { const n = z(101, 999); return A(`Wie viele Hunderter hat ${n}?`, Math.floor(n / 100), "Die erste Ziffer sind die Hunderter.", `${n} = ${Math.floor(n / 100)} H, ${Math.floor(n / 10) % 10} Z, ${n % 10} E`); },
      () => { const n = z(101, 999), r = Math.round(n / 10) * 10; return A(`Runde ${n} auf Zehner.`, r, "Einer 0–4 abrunden, 5–9 aufrunden.", `${n} ≈ ${r}`); }
    ])(),
    "gs3-zo-02": () => w([() => { const a = z(100, 700), b = z(100, 999 - a); return A(`${a} + ${b} = ?`, a + b, "Erst Hunderter, dann Zehner, dann Einer.", `${a} + ${b} = ${a + b}`); }, () => { const a = z(300, 999), b = z(100, a - 50); return A(`${a} − ${b} = ?`, a - b, "Schrittweise abziehen.", `${a} − ${b} = ${a - b}`); }])(),
    "gs3-zo-03": () => w([() => { const a = z(150, 600), b = z(150, 399); return A(`Schriftlich: ${a} + ${b} = ?`, a + b, "Untereinander schreiben, von rechts rechnen, Übertrag merken.", `${a} + ${b} = ${a + b}`); }, () => { const a = z(500, 999), b = z(120, a - 100); return A(`Schriftlich: ${a} − ${b} = ?`, a - b, "Untereinander, von rechts, entbündeln.", `${a} − ${b} = ${a - b}`); }])(),
    "gs3-zo-04": () => { const a = z(3, 9), b = z(6, 9); return A(`${a} · ${b} = ?  (Tipp: ${a} · 5 + ${a} · ${b - 5})`, a * b, "Zerlegen: erst mal 5, dann den Rest.", `${a} · ${b} = ${a * b}`); },
    "gs3-zo-05": () => w([() => { const b = z(2, 9), e = z(2, 9); return A(`${b * e} : ${b} = ?  (Umkehraufgabe: ? · ${b} = ${b * e})`, e, "Welche Zahl mal " + b + "?", `${b * e} : ${b} = ${e}`); }, () => { const k = z(3, 6), j = z(2, 5), r = z(1, k - 1), n = k * j + r; return A(`${n} Äpfel für ${k} Kinder. Jedes bekommt gleich viele. Wie viele Äpfel bleiben übrig?`, r, "Erst gerecht verteilen, dann den Rest zählen.", `${n} : ${k} = ${j} Rest ${r}`); }])(),
    "gs3-zo-06": () => { const a = z(2, 9), b = z(2, 9), c = z(2, 9); return A(`${a} · ${b} + ${a} · ${c} = ${a} · ( ? )`, b + c, "Gleiche Zahl ausklammern.", `${a} · (${b} + ${c}) = ${a * (b + c)}`); },
    "gs3-zo-07": () => { const a = z(110, 480), b = z(110, 480), s = a + b, r = Math.round(s / 100) * 100; return M(`Überschlag: ${a} + ${b} ≈ ?`, r, [r - 100, r + 100, r + 200], "Auf Hunderter runden.", `${a} + ${b} = ${s} ≈ ${r}`); },
    "gs3-zo-08": () => w([() => M("Eine Pizza in 4 gleiche Teile. Ein Teil ist …", "1/4", ["1/2", "1/3"], "Ein Teil von vier.", "ein Viertel = 1/4", "🍕"), () => M("Was ist mehr: 1/2 oder 1/4 einer Torte?", "1/2", ["1/4"], "Weniger Teile = größere Stücke.", "1/2 ist mehr.", "🎂"), () => { const n = w([2, 3, 4]) * z(2, 5), t = w([2, 3, 4]); const nn = Math.round(n / t) * t || t * 2; return A(`1/${t} von ${nn} = ?`, nn / t, `Teile durch ${t}.`, `${nn} : ${t} = ${nn / t}`); }])(),
    "gs3-zo-09": () => { const p = z(3, 9), k = z(3, 6), g = 50; return A(`Ein Kinoticket kostet ${p} €. Eine Familie kauft ${k} Tickets und zahlt mit ${g} €. Wie viel Wechselgeld?`, g - p * k, "1. Preis ausrechnen, 2. vom Geld abziehen.", `${k} · ${p} = ${p * k}; ${g} − ${p * k} = ${g - p * k} €`); },
    "gs3-rf-01": () => { const a = z(3, 15), b = z(2, 12); return A(`Rechteck: ${a} cm lang, ${b} cm breit. Der Umfang = ?`, 2 * (a + b), "u = 2 · (Länge + Breite).", `2 · (${a} + ${b}) = ${2 * (a + b)} cm`); },
    "gs3-rf-02": () => { const a = z(2, 6), b = z(2, 5); return A("Wie viele Kästchen hat die Fläche?", a * b, "Reihen mal Kästchen pro Reihe.", `${b} · ${a} = ${a * b} Kästchen`, ("🟨".repeat(a) + "\n").repeat(b)); },
    "gs3-rf-03": () => { const [beschr, r, f1] = w(FIGUREN_3); return M(beschr, r, f1, "Achte auf die Seiten und die Winkel.", r); },
    "gs3-rf-04": () => { const [koerper, was, r] = w(KOERPER_ZAHLEN); return M(`Wie viele ${was} hat ${koerper}?`, String(r), mischen([...new Set([r - 2, r + 2, r + 4, r - 1].filter((x) => x >= 0 && x !== r))].map(String)).slice(0, 2), "Zähle in Gedanken: oben, unten, an den Seiten.", `${koerper[0].toUpperCase() + koerper.slice(1)} hat ${r} ${was}.`); },
    "gs3-rf-05": () => { const r = w(["B", "C", "D", "E", "H", "I", "K", "O", "X"]), f2 = mischen(["A", "F", "G", "J", "L", "M", "N", "P", "R", "V"]).slice(0, 2); const opt = [r, ...f2].sort(); return M(`Welcher Buchstabe hat eine waagerechte Spiegelachse (oben = unten): ${opt.join(", ")}?`, r, f2, "Falte in Gedanken waagerecht in der Mitte.", `${r} – oben und unten sind gleich.`); },
    "gs3-rf-06": () => { const a = z(2, 6), b = z(2, 6); return A(`Ein Rechteck im Raster: ${a} Kästchen breit, ${b} hoch. Wie viele Kästchen ist der Umfang?`, 2 * (a + b), "Alle 4 Seiten zählen.", `${a} + ${b} + ${a} + ${b} = ${2 * (a + b)}`); },
    "gs3-gm-01": () => w([() => { const c = z(1, 9); return A(`${c} cm = ? mm`, c * 10, "1 cm = 10 mm.", `${c * 10} mm`); }, () => { const k = z(1, 9); return A(`${k} km = ? m`, k * 1000, "1 km = 1000 m.", `${f(k * 1000)} m`); }, () => { const m = z(2, 9); return A(`${m} m = ? cm`, m * 100, "1 m = 100 cm.", `${m * 100} cm`); }])(),
    "gs3-gm-02": () => w([() => { const k = z(1, 9); return A(`${k} kg = ? g`, k * 1000, "1 kg = 1000 g.", `${f(k * 1000)} g`); }, () => { const g = z(1, 9) * 500; return M(`${f(g)} g sind …`, `${g / 1000} kg`.replace(".", ","), [`${g / 100} kg`.replace(".", ","), `${g} kg`], "1000 g = 1 kg.", `${f(g)} g = ${String(g / 1000).replace(".", ",")} kg`); }])(),
    "gs3-gm-03": () => w([() => { const h = z(1, 4); return A(`${h} h = ? min`, h * 60, "1 Stunde = 60 Minuten.", `${h * 60} min`); }, () => { const s = z(8, 14), d = z(1, 4); return A(`Der Film beginnt um ${s} Uhr und dauert ${d} Stunden. Um wie viel Uhr ist er zu Ende?`, s + d, "Startzeit plus Dauer.", `${s + d} Uhr`); }, () => A("Wie viele Tage hat eine Woche?", 7, "Montag bis Sonntag.", "7 Tage")])(),
    "gs3-gm-04": () => { const p = z(2, 9), k = z(2, 6); return A(`Ein Becher Joghurt kostet ${p} €. Was kosten ${k} Becher?`, p * k, "Stückpreis mal Anzahl.", `${k} · ${p} = ${p * k} €`); },
    "gs3-gm-05": () => { const ml = w([100, 150, 200, 250, 300, 500]), k = z(2, 6); return A(`Ein Glas fasst ${ml} ml. Wie viele ml sind ${k} Gläser?`, ml * k, "Malnehmen.", `${k} · ${ml} = ${f(ml * k)} ml`); },
    "gs3-gm-06": () => { const s = z(2, 5) * 100, t = z(2, 4); return A(`Opa fährt ${s} m zum Bäcker und zurück, an ${t} Tagen. Wie viele Meter sind das insgesamt?`, s * 2 * t, "Hin und zurück = doppelt, dann mal Tage.", `${s} · 2 · ${t} = ${f(s * 2 * t)} m`); },
    "gs3-dhw-01": () => w([
      () => { const [thema] = w(UMFRAGEN); return M(`Du willst wissen: ${thema} Was machst du zuerst?`, "fragen und eine Strichliste führen", ["sofort ein Diagramm malen", "einfach raten"], "Erst Daten sammeln, dann darstellen.", "Eine Umfrage mit Strichliste."); },
      () => { const [, a, b, c] = w(UMFRAGEN), na = z(2, 12), nb = z(2, 12); return A(`Umfrage: ${a} ${strichliste(na)}, ${b} ${strichliste(nb)}. Wie viele Kinder haben ${a} gewählt?`, na, "Bündel ||||| = 5.", `${a}: ${na}`); },
      () => { const [, a, b] = w(UMFRAGEN), na = z(2, 12), nb = z(2, 12); return A(`Umfrage: ${a} ${na}, ${b} ${nb}. Wie viele Kinder wurden insgesamt gefragt?`, na + nb, "Alle zusammenzählen.", `${na} + ${nb} = ${na + nb}`); }
    ])(),
    "gs3-dhw-02": () => { const a = z(4, 12), b = z(4, 12); return A(`Im Säulendiagramm: Montag ${a} Kinder, Dienstag ${b} Kinder. Wie viele an beiden Tagen?`, a + b, "Zusammenzählen.", `${a + b}`); },
    "gs3-dhw-03": () => w([
      () => { const d = mischen([1, 2, 3, 4, 5, 6, 7, 8, 9]).slice(0, 3).sort(); return A(`Wie viele dreistellige Zahlen kannst du aus den Ziffern ${d.join(", ")} bilden (jede Ziffer genau einmal)?`, 6, "Systematisch: erst alle mit der ersten Ziffer vorne, dann mit der zweiten …", `${d[0]}${d[1]}${d[2]}, ${d[0]}${d[2]}${d[1]}, ${d[1]}${d[0]}${d[2]}, ${d[1]}${d[2]}${d[0]}, ${d[2]}${d[0]}${d[1]}, ${d[2]}${d[1]}${d[0]} = 6`); },
      () => { const d = mischen([1, 2, 3, 4, 5, 6, 7, 8, 9]).slice(0, 2).sort(); return A(`Wie viele zweistellige Zahlen kannst du aus den Ziffern ${d[0]} und ${d[1]} bilden (jede Ziffer genau einmal)?`, 2, `${d[0]}${d[1]} und …?`, `${d[0]}${d[1]}, ${d[1]}${d[0]} = 2`); },
      () => { const k = w([2, 3]), n = mischen(NAMEN).slice(0, k); return A(`${n.join(", ").replace(/, ([^,]*)$/, " und $1")} stellen sich in eine Reihe. Wie viele verschiedene Reihenfolgen gibt es?`, k === 2 ? 2 : 6, "Wer steht vorne? Wer dann als Zweites?", k === 2 ? "2 · 1 = 2" : "3 · 2 · 1 = 6"); },
      () => { const k = z(3, 6); return A(`${k} Kinder geben sich alle einmal die Hand. Wie oft wird Hände geschüttelt?`, k * (k - 1) / 2, "Jedes Paar nur einmal zählen.", `${k * (k - 1) / 2}`); }
    ])(),
    "gs3-dhw-04": () => w([
      () => { const n = z(3, 10); return A(`Ein Glücksrad hat ${n} gleich große Felder mit den Zahlen 1 bis ${n}. Wie viele mögliche Ergebnisse gibt es?`, n, "Jedes Feld ist ein Ergebnis.", `${n} Ergebnisse.`); },
      () => { const [frage, r, f1] = w([["Eine Münze: wie viele mögliche Ergebnisse?", "2", ["1", "6"]], ["Ein Spielwürfel: wie viele mögliche Ergebnisse?", "6", ["2", "12"]], ["Du wirfst zwei Münzen. Wie viele Ergebnisse gibt es (Kopf/Zahl)?", "4", ["2", "3"]]]); return M(frage, r, f1, "Schreib alle Möglichkeiten auf.", r); },
      () => { const n = z(4, 9), [a, b] = mischen(FARBEN).slice(0, 2); return A(`In einem Beutel liegen Kugeln in ${n} verschiedenen Farben (z. B. ${a[1]}, ${b[1]}, …). Wie viele verschiedene Farben kannst du ziehen?`, n, "So viele Farben, wie es gibt.", `${n}`); }
    ])(),
    "gs3-dhw-05": () => gluecksrad(),

    // ===================== Klasse 4 =====================
    "gs4-zo-01": () => w([() => { const n = z(10000, 999999), r = Math.round(n / 1000) * 1000; return A(`Runde ${f(n)} auf Tausender.`, r, "Schau auf die Hunderter-Ziffer.", `${f(n)} ≈ ${f(r)}`); }, () => { const n = z(100000, 999999); return A(`Welche Ziffer steht bei ${f(n)} an der Zehntausender-Stelle?`, Math.floor(n / 10000) % 10, "Von rechts: E, Z, H, T, ZT.", `${Math.floor(n / 10000) % 10}`); }])(),
    "gs4-zo-02": () => w([() => { const a = z(1000, 6000), b = z(1000, 3999); return A(`${f(a)} + ${f(b)} = ?`, a + b, "Schriftlich, von rechts.", `${f(a + b)}`); }, () => { const a = z(5000, 9999), b = z(1000, a - 500); return A(`${f(a)} − ${f(b)} = ?`, a - b, "Schriftlich, von rechts.", `${f(a - b)}`); }])(),
    "gs4-zo-03": () => { const a = z(12, 99), b = z(12, 49); return A(`${a} · ${b} = ?`, a * b, `Rechne ${a} · ${Math.floor(b / 10) * 10} + ${a} · ${b % 10}.`, `${a} · ${b} = ${f(a * b)}`); },
    "gs4-zo-04": () => { const d = z(3, 9), q = z(12, 99), r = z(0, d - 1), n = d * q + r; return A(`${n} : ${d} = ?  (mit Rest: „5 R 2“)`, r ? `${q} R ${r}` : q, "Stelle für Stelle teilen.", r ? `${n} : ${d} = ${q} Rest ${r}` : `${n} : ${d} = ${q}`); },
    "gs4-zo-05": () => w([() => M("Was ist größer?", "3/4", ["1/4", "2/4"], "Gleicher Nenner: mehr Teile = mehr.", "3/4"), () => M("1/2 ist gleich viel wie …", "2/4", ["1/4", "3/4"], "Teile verdoppeln.", "1/2 = 2/4"), () => { const t = w([2, 4, 5, 10]), n = t * z(2, 10); return A(`1/${t} von ${n} = ?`, n / t, `${n} : ${t}`, `${n / t}`); }])(),
    "gs4-zo-06": () => w([() => { const e = z(1, 9), c = z(10, 99); return M(`${e} € und ${c} Cent sind …`, `${e},${c} €`, [`${e}${c} €`, `${e},0${c % 10} €`], "Cent kommen hinter das Komma.", `${e},${c} €`); }, () => { const m = z(1, 9), c = z(10, 99); return A(`${m} m ${c} cm = ? cm`, m * 100 + c, "1 m = 100 cm.", `${m * 100 + c} cm`); }])(),
    "gs4-zo-07": () => { const a = z(2, 9), b = z(2, 9), c = z(2, 20); return A(`${a} · ${b} + ${c} = ?`, a * b + c, "Punkt vor Strich: erst mal, dann plus.", `${a * b} + ${c} = ${a * b + c}`); },
    "gs4-zo-08": () => { const p = z(3, 8), k = z(3, 6), r = z(2, 5), g = 100; const s = p * k + r; return A(`Klassenfahrt: ${k} Kinder zahlen je ${p} € für den Eintritt, dazu ${r} € für Getränke. Wie viel bleibt von ${g} € übrig?`, g - s, "1. Eintritt, 2. plus Getränke, 3. von 100 abziehen.", `${k} · ${p} + ${r} = ${s}; ${g} − ${s} = ${g - s} €`); },
    "gs4-rf-01": () => { const g = w([z(2, 17) * 5, z(19, 35) * 5, 90]); const art = g < 90 ? "spitz" : g === 90 ? "recht" : "stumpf"; return M(`Ein Winkel hat ${g}°. Er ist …`, art, ["spitz", "recht", "stumpf"].filter((x) => x !== art), "Recht = 90°, kleiner = spitz, größer (bis 180°) = stumpf.", `${g}° ist ${art}.`); },
    "gs4-rf-02": () => { const a = z(3, 12), b = z(2, 10); return A(`Rechteck ${a} m lang, ${b} m breit. Flächeninhalt = ? m²`, a * b, "A = Länge · Breite.", `${a} · ${b} = ${a * b} m²`); },
    "gs4-rf-03": () => { const a = z(4, 12), b = z(3, 9); return A(`Ein Garten ist ${a} m lang und ${b} m breit. Wie viele Meter Zaun braucht man rundherum?`, 2 * (a + b), "Zaun = Umfang.", `2 · (${a} + ${b}) = ${2 * (a + b)} m`); },
    "gs4-rf-04": () => w([
      () => { const [koerper, was, r] = w(KOERPER_ZAHLEN); return M(`Wie viele ${was} hat ${koerper}?`, String(r), mischen([...new Set([r - 2, r + 2, r + 4, r - 1].filter((x) => x >= 0 && x !== r))].map(String)).slice(0, 2), "Zähle in Gedanken: oben, unten, an den Seiten.", `${koerper[0].toUpperCase() + koerper.slice(1)} hat ${r} ${was}.`); },
      () => M("Wie viele verschiedene Würfelnetze gibt es?", "11", ["6", "8"], "Es sind mehr als 10.", "11 Würfelnetze."),
      () => { const [netz, r] = w([["6 Quadrate", "einen Würfel"], ["2 Kreise und ein Rechteck", "einen Zylinder"], ["1 Quadrat und 4 Dreiecke", "eine Pyramide"]]); return M(`Aus einem Netz mit ${netz} faltest du …`, r, ["einen Würfel", "einen Zylinder", "eine Pyramide", "eine Kugel"].filter((x) => x !== r).slice(0, 2), "Welche Flächen hat der Körper?", r); }
    ])(),
    "gs4-rf-05": () => { const x = z(1, 8), y = z(1, 8); return M(`Der Punkt liegt ${x} nach rechts und ${y} nach oben. Seine Koordinaten?`, `(${x}|${y})`, [`(${y}|${x})`, `(${x + 1}|${y})`], "Erst rechts (x), dann hoch (y).", `(${x}|${y})`); },
    "gs4-rf-06": () => w([
      () => { const [fig, n] = w([["ein Quadrat", 4], ["ein gleichseitiges Dreieck", 3], ["ein Rechteck", 2], ["ein regelmäßiges Sechseck", 6]]); return M(`Wie oft sieht ${fig} bei einer ganzen Drehung (360°) genauso aus wie am Anfang?`, String(n), mischen([1, 2, 3, 4, 6, 8].filter((x) => x !== n).map(String)).slice(0, 2), "Drehe in Gedanken Schritt für Schritt.", `${n}-mal, also alle ${360 / n}°.`); },
      () => { const k = z(1, 4); return A(`Wie viel Grad sind ${k} Vierteldrehung${k > 1 ? "en" : ""}?`, 90 * k, "Eine Vierteldrehung = 90°.", `${k} · 90° = ${90 * k}°`); },
      () => { const [d, g] = w([["eine halbe Drehung", 180], ["eine Dreivierteldrehung", 270], ["eine ganze Drehung", 360]]); return A(`Wie viel Grad sind ${d}?`, g, "Ganze Drehung = 360°.", `${g}°`); }
    ])(),
    "gs4-gm-01": () => w([() => { const k = z(2, 9); return A(`${k} kg = ? g`, k * 1000, "1 kg = 1000 g", `${f(k * 1000)} g`); }, () => { const h = z(2, 5); return A(`${h} h = ? min`, h * 60, "1 h = 60 min", `${h * 60} min`); }, () => { const l = z(2, 9); return A(`${l} l = ? ml`, l * 1000, "1 l = 1000 ml", `${f(l * 1000)} ml`); }, () => { const k = z(2, 9); return A(`${k} km = ? m`, k * 1000, "1 km = 1000 m", `${f(k * 1000)} m`); }])(),
    "gs4-gm-02": () => { const k = z(2, 9), m = w([100, 1000]); return A(`Maßstab 1 : ${m}. Auf dem Plan sind es ${k} cm. Wie viele cm sind es in Wirklichkeit?`, k * m, `1 cm auf dem Plan = ${m} cm in echt.`, `${k} · ${m} = ${f(k * m)} cm`); },
    "gs4-gm-03": () => { const a = z(-5, 10), b = z(1, 12); return A(`Morgens sind es ${a} °C, mittags ist es ${b} Grad wärmer. Wie warm ist es mittags? (°C)`, a + b, "Wärmer = plus.", `${a} + ${b} = ${a + b} °C`); },
    "gs4-gm-04": () => { const h = z(8, 15), m = w([10, 15, 20, 30, 40]), d = w([25, 35, 45, 50]); const tot = h * 60 + m + d; const hh = Math.floor(tot / 60), mm = tot % 60; return A(`Start ${h}:${String(m).padStart(2, "0")} Uhr, Dauer ${d} Minuten. Ende? (z. B. 14:05)`, `${hh}:${String(mm).padStart(2, "0")}`, "Erst bis zur vollen Stunde, dann den Rest.", `${hh}:${String(mm).padStart(2, "0")} Uhr`); },
    "gs4-gm-05": () => { const k1 = w([2, 4, 5]), p1 = k1 * z(1, 3), k2 = w([3, 6]), p2 = k2 * z(1, 3); const s1 = p1 / k1, s2 = p2 / k2; if (s1 === s2) return A(`${k1} Brötchen kosten ${p1} €. Was kostet ein Brötchen? (€)`, s1); return M(`Angebot A: ${k1} Stück für ${p1} €. Angebot B: ${k2} Stück für ${p2} €. Was ist pro Stück billiger?`, s1 < s2 ? "A" : "B", [s1 < s2 ? "B" : "A"], "Rechne den Preis für 1 Stück.", `A: ${s1} € pro Stück, B: ${s2} € pro Stück`); },
    "gs4-gm-06": () => { const l = z(2, 5), p = z(2, 4), k = z(3, 6); return A(`Für Saft braucht man ${l} l pro Tag. Ein Liter kostet ${p} €. Was kostet der Saft für ${k} Tage?`, l * p * k, "1. Liter für alle Tage, 2. mal Preis.", `${l} · ${k} = ${l * k} l; ${l * k} · ${p} = ${l * p * k} €`); },
    "gs4-dhw-01": () => { const a = z(10, 30), b = z(10, 30); return A(`Liniendiagramm: Montag ${a} °C, Dienstag ${b} °C. Um wie viel Grad ist es anders?`, Math.abs(a - b), "Größere minus kleinere Zahl.", `${Math.abs(a - b)} Grad`); },
    "gs4-dhw-02": () => { const [sit, r, f1] = w(DIAGRAMME); return M(`${sit} – welches Diagramm passt am besten?`, r, f1, "Verlauf über die Zeit = Linie; Dinge vergleichen = Säulen; Anteile vom Ganzen = Kreis.", `das ${r}`); },
    "gs4-dhw-03": () => { const n = w([10, 20]), k = z(1, n - 1); return M(`Bei ${n} Würfen kam ${k}-mal die 6. Wie groß ist die relative Häufigkeit?`, `${k}/${n}`, [`${n}/${k}`, `${k}/6`], "Treffer geteilt durch alle Würfe.", `${k} von ${n} = ${k}/${n}`); },
    "gs4-dhw-04": () => { const [e1, e2] = mischen(WUERFEL_EREIGNISSE.slice()).slice(0, 2).sort((x, y) => WUERFEL_EREIGNISSE.indexOf(x) - WUERFEL_EREIGNISSE.indexOf(y)); if (e1[1] === e2[1]) return M(`Würfel: Was ist wahrscheinlicher – ${e1[0]} oder ${e2[0]}?`, "beides gleich", [e1[0], e2[0]], "Zähle die passenden Augenzahlen.", `Beide haben ${e1[1]} von 6 Möglichkeiten.`); const [g, k] = e1[1] > e2[1] ? [e1, e2] : [e2, e1]; return M(`Würfel: Was ist wahrscheinlicher – ${e1[0]} oder ${e2[0]}?`, g[0], [k[0], "beides gleich"], "Zähle die passenden Augenzahlen.", `${g[0]}: ${g[1]} von 6, ${k[0]}: ${k[1]} von 6.`); },
    "gs4-dhw-05": () => { const [x, y, ein] = w([["Eissorten", "Soßen", "Eisbecher (1 Sorte + 1 Soße)"], ["Brotsorten", "Beläge", "Brote (1 Brot + 1 Belag)"], ["Vorspeisen", "Hauptgerichte", "Menüs (1 + 1)"], ["T-Shirts", "Hosen", "Outfits (1 + 1)"]]), a = z(2, 5), b = z(2, 5); return A(`${a} ${x}, ${b} ${y}. Wie viele ${ein} gibt es?`, a * b, "Jedes mit jedem: malnehmen.", `${a} · ${b} = ${a * b}`); }
  };

  return {
    hat(id) { return !!G[id]; },
    runde(id, anzahl) {
      const gen = G[id]; if (!gen) return [];
      const liste = [], gesehen = new Set();
      for (let v = 0; liste.length < (anzahl || 10) && v < 300; v++) {
        let t; try { t = gen(); } catch (e) { continue; }
        const key = t && (t.prompt_de + "|" + (t.bild || ""));
        if (!t || gesehen.has(key)) continue;
        gesehen.add(key); t.id = `${id}-g${liste.length + 1}`; liste.push(t);
      }
      // DE: 2026-12-19 – nie mehr auffüllen: dieselbe Aufgabe kommt in einer Runde höchstens einmal.
      //     Hat ein Thema weniger als 10 verschiedene Aufgaben, wird die Runde eben kürzer.
      // RU: одно и то же задание в раунде не повторяется; если вариантов мало – раунд короче.
      return liste;
    }
  };
})();
