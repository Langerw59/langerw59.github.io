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
  const DINGE = [["🍎", "Äpfel"], ["⭐", "Sterne"], ["🐟", "Fische"], ["🚗", "Autos"], ["🎈", "Ballons"], ["🌸", "Blumen"]];

  // ---------- Bausteine für Rechenaufgaben ----------
  const plus = (max, minA) => { const a = z(minA || 0, max - 1), b = z(1, max - a); return A(`${a} + ${b} = ?`, a + b, "Zähle vom größeren weiter.", `${a} + ${b} = ${a + b}`); };
  const minus = (max) => { const a = z(2, max), b = z(1, a); return A(`${a} − ${b} = ?`, a - b, "Zähle rückwärts.", `${a} − ${b} = ${a - b}`); };
  const zehnerUeber = () => { const a = z(6, 9), b = z(11 - a, 9); return A(`${a} + ${b} = ?`, a + b, `Erst bis 10: ${a} + ${10 - a} = 10, dann noch ${b - (10 - a)}.`, `${a} + ${b} = ${a + b}`); };

  const G = {
    // ===================== Klasse 1 =====================
    "gs1-zo-01": () => { const [s, n] = w(DINGE), k = z(1, 10); return A(`Wie viele ${n} siehst du?`, k, "Zähle langsam, zeige mit dem Finger.", `Es sind ${k}.`, reihe(s, k)); },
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
      () => M("Die Sonne ist … den Wolken.", "über", ["unter", "neben"], "Wo ist der Himmel?", "Die Sonne ist über den Wolken.", "☀️\n☁️"),
      () => M("Was liegt links? 🍎 🍌", "der Apfel 🍎", ["die Banane 🍌"], "Links ist die Hand, mit der du meist nicht schreibst.", "Links liegt der Apfel."),
      () => M("Was liegt rechts? 🐶 🐱", "die Katze 🐱", ["der Hund 🐶"], "Rechts ist auf der anderen Seite.", "Rechts liegt die Katze."),
      () => M("Der Fisch ist … dem Boot.", "unter", ["über", "auf"], "Fische schwimmen im Wasser.", "Der Fisch ist unter dem Boot.", "⛵\n🐟")
    ])(),
    "gs1-rf-02": () => w([
      () => M("Welche Form hat ein Ball?", "der Kreis ⚪", ["das Dreieck 🔺", "das Quadrat ⬜"], "Ein Ball ist rund.", "Rund = der Kreis."),
      () => M("Wie viele Ecken hat ein Dreieck?", "3", ["4", "0"], "„Drei“-eck.", "Ein Dreieck hat 3 Ecken."),
      () => M("Wie viele Ecken hat ein Quadrat?", "4", ["3", "5"], "Zähle die Ecken eines Fensters.", "Ein Quadrat hat 4 Ecken."),
      () => M("Welche Form hat keine Ecke?", "der Kreis", ["das Rechteck", "das Dreieck"], "Rund wie eine Münze.", "Der Kreis hat keine Ecken.")
    ])(),
    "gs1-rf-03": () => { const m = w([["🔴", "🔵"], ["⭐", "🌙"], ["🍎", "🍐"], ["🟩", "🟨"]]); const r = [m[0], m[1], m[0], m[1], m[0]]; return M(`Was kommt als Nächstes? ${r.join(" ")} ?`, m[1], [m[0]], "Schau, was sich wiederholt.", `${m[1]} – das Muster wechselt immer ab.`); },
    "gs1-rf-04": () => M("Welcher Buchstabe ist symmetrisch (gleich, wenn man ihn in der Mitte faltet)?", w(["A", "H", "M", "O", "T"]), ["F", "G", "R"], "Falte in Gedanken in der Mitte.", "Beide Hälften sind gleich."),
    "gs1-rf-05": () => w([
      () => M("Welche Form hat ein Spielwürfel?", "der Würfel", ["die Kugel", "der Zylinder"], "Er hat 6 gleiche Seiten.", "Ein Spielwürfel ist ein Würfel 🎲."),
      () => M("Welche Form hat ein Schuhkarton?", "der Quader", ["die Kugel", "der Würfel"], "Die Seiten sind verschieden lang.", "Ein Schuhkarton ist ein Quader."),
      () => M("Wie viele Flächen hat ein Würfel?", "6", ["4", "8"], "Schau auf einen Spielwürfel: 1 bis 6.", "Ein Würfel hat 6 Flächen.")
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
      () => M("Was ist schwerer?", "der Elefant 🐘", ["die Feder 🪶"], "Was kannst du nicht hochheben?", "Der Elefant ist schwerer."),
      () => M("Wo passt mehr Wasser hinein?", "der Eimer 🪣", ["die Tasse ☕"], "Was ist größer?", "In den Eimer passt mehr.")
    ])(),
    "gs1-gm-06": () => { const a = z(2, 8), b = z(1, 5); return A(`Ein Lolli kostet ${a} €. Ein Eis kostet ${b} €. Was kosten beide zusammen?`, a + b, "Preise zusammenzählen.", `${a} € + ${b} € = ${a + b} €`); },
    "gs1-dhw-01": () => { const k = z(3, 12); return A(`Wie viele Striche sind es? ${"|".repeat(k)}`, k, "Zähle die Striche.", `Es sind ${k} Striche.`); },
    "gs1-dhw-02": () => { const h = z(2, 8), k = z(2, 8); return A(`In der Tabelle steht: 🐶 Hunde ${h}, 🐱 Katzen ${k}. Wie viele Tiere sind es zusammen?`, h + k, "Beide Zahlen zusammenzählen.", `${h} + ${k} = ${h + k}`); },
    "gs1-dhw-03": () => { const a = z(1, 6), b = z(1, 6); return A(`🍎 ${"■".repeat(a)}  🍌 ${"■".repeat(b)}  – Wie viele Äpfel zeigt das Bild?`, a, "Zähle die Kästchen hinter dem Apfel.", `${a} Äpfel.`); },
    "gs1-dhw-04": () => { const a = z(1, 7), b = z(1, 7), c = z(1, 7); const m = Math.max(a, b, c); if ([a, b, c].filter((x) => x === m).length > 1) return A(`Zähle: ${"⭐".repeat(a)}`, a); const sieger = a === m ? "Rot" : b === m ? "Blau" : "Grün"; return M(`Rot ${a}, Blau ${b}, Grün ${c} Stimmen. Welche Farbe hat die meisten?`, sieger, ["Rot", "Blau", "Grün"].filter((x) => x !== sieger), "Die größte Zahl gewinnt.", `${sieger} hat ${m} Stimmen.`); },
    "gs1-dhw-05": () => w([
      () => M("Morgen geht die Sonne auf. Das ist …", "sicher", ["möglich", "unmöglich"], "Passiert das jeden Tag?", "Das ist sicher."),
      () => M("Mit einem Würfel eine 7 würfeln. Das ist …", "unmöglich", ["sicher", "möglich"], "Welche Zahlen hat ein Würfel?", "Ein Würfel hat nur 1 bis 6 – unmöglich."),
      () => M("Mit einem Würfel eine 6 würfeln. Das ist …", "möglich", ["sicher", "unmöglich"], "Kann es passieren, muss aber nicht?", "Das ist möglich.")
    ])(),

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
      () => M("Wie viele Ecken hat ein Rechteck?", "4", ["3", "6"], "Wie ein Blatt Papier.", "4 Ecken."),
      () => M("Welche Figur hat 4 gleich lange Seiten?", "das Quadrat", ["das Rechteck", "das Dreieck"], "Alle Seiten gleich.", "Das Quadrat."),
      () => M("Wie viele Seiten hat ein Dreieck?", "3", ["4", "2"], "So viele wie Ecken.", "3 Seiten.")
    ])(),
    "gs2-rf-02": () => M("Wie viele Spiegelachsen hat ein Quadrat?", "4", ["2", "1"], "Senkrecht, waagerecht und zwei schräge.", "Ein Quadrat hat 4 Spiegelachsen."),
    "gs2-rf-03": () => { const a = z(3, 12), b = z(3, 12); if (a === b) return A(`Eine Strecke ist ${a} cm lang. Wie lang sind zwei davon?`, 2 * a); return M(`Strecke A ist ${a} cm, Strecke B ist ${b} cm lang. Welche ist länger?`, a > b ? "A" : "B", [a > b ? "B" : "A"], "Vergleiche die Zahlen.", `${a > b ? "A" : "B"} ist länger.`); },
    "gs2-rf-04": () => { const a = z(2, 6), b = z(2, 6); return A(`Ein Rechteck ist ${a} cm lang und ${b} cm breit. Wie lang ist der Rand (der Umfang)?`, 2 * a + 2 * b, "Alle vier Seiten zusammenzählen.", `${a} + ${b} + ${a} + ${b} = ${2 * a + 2 * b} cm`); },
    "gs2-rf-05": () => { const a = z(2, 4), b = z(2, 3); return A(`Ein Würfelgebäude: ${a} Würfel nebeneinander, ${b} Reihen hintereinander. Wie viele Würfel sind es?`, a * b, "Reihen mal Würfel pro Reihe.", `${b} · ${a} = ${a * b}`, ("🟦".repeat(a) + "\n").repeat(b)); },
    "gs2-rf-06": () => { const s = z(1, 5), r = z(1, 5); return M(`Im Raster: Spalte ${s}, Zeile ${r}. Wie schreibt man das?`, `(${s}|${r})`, [`(${r}|${s})`, `(${s + 1}|${r})`], "Erst die Spalte (rechts), dann die Zeile (hoch).", `(${s}|${r})`); },
    "gs2-gm-01": () => w([
      () => M("Halb drei – wie viel Uhr ist das?", "2:30", ["3:30", "3:00"], "Halb drei = eine halbe Stunde vor drei.", "Halb drei = 2:30."),
      () => M("Viertel nach vier – wie viel Uhr ist das?", "4:15", ["4:45", "3:15"], "Viertel = 15 Minuten.", "4:15."),
      () => A("Wie viele Minuten hat eine Stunde?", 60, "Der große Zeiger läuft einmal rum.", "60 Minuten.")
    ])(),
    "gs2-gm-02": () => { const p = z(1, 9) * 10 + w([0, 5]); return A(`Ein Brötchen kostet ${p} Cent. Du zahlst mit 1 €. Wie viel Cent Wechselgeld bekommst du?`, 100 - p, "1 € = 100 Cent.", `100 − ${p} = ${100 - p} Cent`); },
    "gs2-gm-03": () => w([
      () => { const m = z(1, 9); return A(`${m} m = ? cm`, m * 100, "1 m = 100 cm.", `${m} m = ${m * 100} cm`); },
      () => { const m = z(1, 9); return A(`${m * 100} cm = ? m`, m, "100 cm = 1 m.", `${m * 100} cm = ${m} m`); }
    ])(),
    "gs2-gm-04": () => w([
      () => { const k = z(1, 5); return A(`${k} kg = ? g`, k * 1000, "1 kg = 1000 g.", `${k} kg = ${f(k * 1000)} g`); },
      () => M("Was wiegt ungefähr 1 kg?", "eine Packung Mehl", ["eine Ameise", "ein Auto"], "Etwas aus der Küche.", "Eine Packung Mehl wiegt 1 kg.")
    ])(),
    "gs2-gm-05": () => w([
      () => { const l = z(1, 5); return A(`${l} l = ? ml`, l * 1000, "1 l = 1000 ml.", `${l} l = ${f(l * 1000)} ml`); },
      () => { const k = z(2, 6); return A(`Eine Flasche hat 1 l. Wie viele Liter haben ${k} Flaschen?`, k, "Jede Flasche 1 Liter.", `${k} l`); }
    ])(),
    "gs2-gm-06": () => { const p = z(2, 5), k = z(2, 4), g = 20; return A(`Ein Spielzeug kostet ${p} €. Du kaufst ${k} Stück und zahlst mit ${g} €. Wie viel bekommst du zurück?`, g - p * k, "Erst den Preis ausrechnen, dann vom Geld abziehen.", `${k} · ${p} = ${p * k} €, ${g} − ${p * k} = ${g - p * k} €`); },
    "gs2-dhw-01": () => { const a = z(3, 9); return A(`Die Strichliste zeigt ${"|".repeat(a)}. Welche Zahl schreibst du in die Tabelle?`, a, "Zähle die Striche.", `${a}`); },
    "gs2-dhw-02": () => { const a = z(2, 9), b = z(2, 9); return A(`Säule A ist ${a} Kästchen hoch, Säule B ${b}. Wie viele Kästchen mehr hat die höhere Säule?`, Math.abs(a - b), "Größere minus kleinere Zahl.", `${Math.max(a, b)} − ${Math.min(a, b)} = ${Math.abs(a - b)}`); },
    "gs2-dhw-03": () => { const f1 = z(5, 15), f2 = z(5, 15); if (f1 === f2) return A(`In der Klasse sind ${f1} Mädchen und ${f2} Jungen. Wie viele Kinder?`, f1 + f2); return M(`Fußball: ${f1} Kinder, Schwimmen: ${f2} Kinder. Was mögen mehr Kinder?`, f1 > f2 ? "Fußball" : "Schwimmen", [f1 > f2 ? "Schwimmen" : "Fußball"], "Vergleiche die Zahlen.", `${f1 > f2 ? "Fußball" : "Schwimmen"} (${Math.max(f1, f2)})`); },
    "gs2-dhw-04": () => { const h = z(2, 3), t = z(2, 3); return A(`Du hast ${h} Hosen und ${t} T-Shirts. Wie viele verschiedene Kombinationen kannst du anziehen?`, h * t, "Jede Hose mit jedem T-Shirt.", `${h} · ${t} = ${h * t}`); },
    "gs2-dhw-05": () => M("In einem Beutel sind 8 rote und 1 blaue Kugel. Was ziehst du wahrscheinlich?", "rot", ["blau"], "Wovon gibt es mehr?", "Rot – es gibt viel mehr rote Kugeln."),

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
    "gs3-rf-03": () => w([() => M("Ein Viereck mit 4 rechten Winkeln und gleich langen Seiten heißt …", "das Quadrat", ["das Rechteck", "die Raute"], "Alle Seiten gleich.", "das Quadrat"), () => M("Ein Dreieck mit 3 gleich langen Seiten heißt …", "gleichseitig", ["rechtwinklig", "stumpfwinklig"], "gleich + Seiten.", "gleichseitiges Dreieck")])(),
    "gs3-rf-04": () => w([() => M("Wie viele Ecken hat ein Würfel?", "8", ["6", "12"], "4 oben, 4 unten.", "8 Ecken."), () => M("Wie viele Kanten hat ein Würfel?", "12", ["8", "6"], "4 oben, 4 unten, 4 senkrecht.", "12 Kanten."), () => M("Aus wie vielen Quadraten besteht ein Würfelnetz?", "6", ["4", "8"], "So viele wie Flächen.", "6 Quadrate.")])(),
    "gs3-rf-05": () => M("Welcher Buchstabe hat eine waagerechte Spiegelachse?", w(["B", "C", "D", "E", "K"]), ["A", "M", "V"], "Oben und unten gleich?", "Oben und unten sind gleich."),
    "gs3-rf-06": () => { const a = z(2, 6), b = z(2, 6); return A(`Ein Rechteck im Raster: ${a} Kästchen breit, ${b} hoch. Wie viele Kästchen ist der Umfang?`, 2 * (a + b), "Alle 4 Seiten zählen.", `${a} + ${b} + ${a} + ${b} = ${2 * (a + b)}`); },
    "gs3-gm-01": () => w([() => { const c = z(1, 9); return A(`${c} cm = ? mm`, c * 10, "1 cm = 10 mm.", `${c * 10} mm`); }, () => { const k = z(1, 9); return A(`${k} km = ? m`, k * 1000, "1 km = 1000 m.", `${f(k * 1000)} m`); }, () => { const m = z(2, 9); return A(`${m} m = ? cm`, m * 100, "1 m = 100 cm.", `${m * 100} cm`); }])(),
    "gs3-gm-02": () => w([() => { const k = z(1, 9); return A(`${k} kg = ? g`, k * 1000, "1 kg = 1000 g.", `${f(k * 1000)} g`); }, () => { const g = z(1, 9) * 500; return M(`${f(g)} g sind …`, `${g / 1000} kg`.replace(".", ","), [`${g / 100} kg`.replace(".", ","), `${g} kg`], "1000 g = 1 kg.", `${f(g)} g = ${String(g / 1000).replace(".", ",")} kg`); }])(),
    "gs3-gm-03": () => w([() => { const h = z(1, 4); return A(`${h} h = ? min`, h * 60, "1 Stunde = 60 Minuten.", `${h * 60} min`); }, () => { const s = z(8, 14), d = z(1, 4); return A(`Der Film beginnt um ${s} Uhr und dauert ${d} Stunden. Um wie viel Uhr ist er zu Ende?`, s + d, "Startzeit plus Dauer.", `${s + d} Uhr`); }, () => A("Wie viele Tage hat eine Woche?", 7, "Montag bis Sonntag.", "7 Tage")])(),
    "gs3-gm-04": () => { const p = z(2, 9), k = z(2, 6); return A(`Ein Becher Joghurt kostet ${p} €. Was kosten ${k} Becher?`, p * k, "Stückpreis mal Anzahl.", `${k} · ${p} = ${p * k} €`); },
    "gs3-gm-05": () => { const ml = w([250, 500]), k = w([2, 4]); return A(`Ein Glas fasst ${ml} ml. Wie viele ml sind ${k} Gläser?`, ml * k, "Malnehmen.", `${k} · ${ml} = ${f(ml * k)} ml`); },
    "gs3-gm-06": () => { const s = z(2, 5) * 100, t = z(2, 4); return A(`Opa fährt ${s} m zum Bäcker und zurück, an ${t} Tagen. Wie viele Meter sind das insgesamt?`, s * 2 * t, "Hin und zurück = doppelt, dann mal Tage.", `${s} · 2 · ${t} = ${f(s * 2 * t)} m`); },
    "gs3-dhw-01": () => M("Du willst wissen, welches Tier deine Klasse mag. Was machst du zuerst?", "eine Frage stellen und Striche machen", ["sofort ein Bild malen", "raten"], "Erst Daten sammeln.", "Eine Umfrage mit Strichliste."),
    "gs3-dhw-02": () => { const a = z(4, 12), b = z(4, 12); return A(`Im Säulendiagramm: Montag ${a} Kinder, Dienstag ${b} Kinder. Wie viele an beiden Tagen?`, a + b, "Zusammenzählen.", `${a + b}`); },
    "gs3-dhw-03": () => w([
      () => A("Wie viele dreistellige Zahlen kannst du aus den Ziffern 1, 2, 3 bilden (jede Ziffer einmal)?", 6, "Systematisch: erst alle mit 1 vorne, dann mit 2, dann mit 3.", "123, 132, 213, 231, 312, 321 = 6"),
      () => A("Wie viele zweistellige Zahlen kannst du aus den Ziffern 4 und 7 bilden (jede Ziffer einmal)?", 2, "47 und …?", "47, 74 = 2"),
      () => A("3 Kinder stellen sich in eine Reihe. Wie viele verschiedene Reihenfolgen gibt es?", 6, "Wer steht vorne? Dann: wer als Zweites?", "3 · 2 · 1 = 6"),
      () => { const k = z(3, 5); return A(`${k} Kinder geben sich alle einmal die Hand. Wie oft wird Hände geschüttelt?`, k * (k - 1) / 2, "Jedes Paar nur einmal zählen.", `${k * (k - 1) / 2}`); }
    ])(),
    "gs3-dhw-04": () => w([() => M("Eine Münze hat wie viele Seiten (Ergebnisse)?", "2", ["1", "6"], "Kopf oder Zahl.", "2: Kopf oder Zahl."), () => M("Ein Würfel hat wie viele mögliche Ergebnisse?", "6", ["2", "12"], "1 bis 6.", "6 Ergebnisse.")])(),
    "gs3-dhw-05": () => M("Glücksrad: 3 Felder rot, 1 Feld gelb. Wo bleibt es eher stehen?", "rot", ["gelb", "beides gleich"], "Mehr Felder = mehr Chancen.", "Eher rot."),

    // ===================== Klasse 4 =====================
    "gs4-zo-01": () => w([() => { const n = z(10000, 999999), r = Math.round(n / 1000) * 1000; return A(`Runde ${f(n)} auf Tausender.`, r, "Schau auf die Hunderter-Ziffer.", `${f(n)} ≈ ${f(r)}`); }, () => { const n = z(100000, 999999); return A(`Welche Ziffer steht bei ${f(n)} an der Zehntausender-Stelle?`, Math.floor(n / 10000) % 10, "Von rechts: E, Z, H, T, ZT.", `${Math.floor(n / 10000) % 10}`); }])(),
    "gs4-zo-02": () => w([() => { const a = z(1000, 6000), b = z(1000, 3999); return A(`${f(a)} + ${f(b)} = ?`, a + b, "Schriftlich, von rechts.", `${f(a + b)}`); }, () => { const a = z(5000, 9999), b = z(1000, a - 500); return A(`${f(a)} − ${f(b)} = ?`, a - b, "Schriftlich, von rechts.", `${f(a - b)}`); }])(),
    "gs4-zo-03": () => { const a = z(12, 99), b = z(12, 49); return A(`${a} · ${b} = ?`, a * b, `Rechne ${a} · ${Math.floor(b / 10) * 10} + ${a} · ${b % 10}.`, `${a} · ${b} = ${f(a * b)}`); },
    "gs4-zo-04": () => { const d = z(3, 9), q = z(12, 99), r = z(0, d - 1), n = d * q + r; return A(`${n} : ${d} = ?  (mit Rest: „5 R 2“)`, r ? `${q} R ${r}` : q, "Stelle für Stelle teilen.", r ? `${n} : ${d} = ${q} Rest ${r}` : `${n} : ${d} = ${q}`); },
    "gs4-zo-05": () => w([() => M("Was ist größer?", "3/4", ["1/4", "2/4"], "Gleicher Nenner: mehr Teile = mehr.", "3/4"), () => M("1/2 ist gleich viel wie …", "2/4", ["1/4", "3/4"], "Teile verdoppeln.", "1/2 = 2/4"), () => { const t = w([2, 4, 5, 10]), n = t * z(2, 10); return A(`1/${t} von ${n} = ?`, n / t, `${n} : ${t}`, `${n / t}`); }])(),
    "gs4-zo-06": () => w([() => { const e = z(1, 9), c = z(10, 99); return M(`${e} € und ${c} Cent sind …`, `${e},${c} €`, [`${e}${c} €`, `${e},0${c % 10} €`], "Cent kommen hinter das Komma.", `${e},${c} €`); }, () => { const m = z(1, 9), c = z(10, 99); return A(`${m} m ${c} cm = ? cm`, m * 100 + c, "1 m = 100 cm.", `${m * 100 + c} cm`); }])(),
    "gs4-zo-07": () => { const a = z(2, 9), b = z(2, 9), c = z(2, 20); return A(`${a} · ${b} + ${c} = ?`, a * b + c, "Punkt vor Strich: erst mal, dann plus.", `${a * b} + ${c} = ${a * b + c}`); },
    "gs4-zo-08": () => { const p = z(3, 8), k = z(3, 6), r = z(2, 5), g = 100; const s = p * k + r; return A(`Klassenfahrt: ${k} Kinder zahlen je ${p} € für den Eintritt, dazu ${r} € für Getränke. Wie viel bleibt von ${g} € übrig?`, g - s, "1. Eintritt, 2. plus Getränke, 3. von 100 abziehen.", `${k} · ${p} + ${r} = ${s}; ${g} − ${s} = ${g - s} €`); },
    "gs4-rf-01": () => { const g = w([30, 45, 60, 90, 120, 150]); const art = g < 90 ? "spitz" : g === 90 ? "recht" : "stumpf"; return M(`Ein Winkel hat ${g}°. Er ist …`, art, ["spitz", "recht", "stumpf"].filter((x) => x !== art), "Recht = 90°, kleiner = spitz, größer = stumpf.", `${g}° ist ${art}.`); },
    "gs4-rf-02": () => { const a = z(3, 12), b = z(2, 10); return A(`Rechteck ${a} m lang, ${b} m breit. Flächeninhalt = ? m²`, a * b, "A = Länge · Breite.", `${a} · ${b} = ${a * b} m²`); },
    "gs4-rf-03": () => { const a = z(4, 12), b = z(3, 9); return A(`Ein Garten ist ${a} m lang und ${b} m breit. Wie viele Meter Zaun braucht man rundherum?`, 2 * (a + b), "Zaun = Umfang.", `2 · (${a} + ${b}) = ${2 * (a + b)} m`); },
    "gs4-rf-04": () => w([() => M("Ein Quader hat wie viele Flächen?", "6", ["4", "8"], "Wie ein Karton.", "6"), () => M("Wie viele verschiedene Würfelnetze gibt es?", "11", ["6", "8"], "Es sind mehr als 10.", "11 Würfelnetze.")])(),
    "gs4-rf-05": () => { const x = z(1, 8), y = z(1, 8); return M(`Der Punkt liegt ${x} nach rechts und ${y} nach oben. Seine Koordinaten?`, `(${x}|${y})`, [`(${y}|${x})`, `(${x + 1}|${y})`], "Erst rechts (x), dann hoch (y).", `(${x}|${y})`); },
    "gs4-rf-06": () => M("Wie oft muss man ein Quadrat um 90° drehen, bis es wieder genauso aussieht wie am Anfang (eine ganze Runde)?", "4", ["2", "3"], "4 · 90° = 360°.", "4 Vierteldrehungen = eine ganze Drehung."),
    "gs4-gm-01": () => w([() => { const k = z(2, 9); return A(`${k} kg = ? g`, k * 1000, "1 kg = 1000 g", `${f(k * 1000)} g`); }, () => { const h = z(2, 5); return A(`${h} h = ? min`, h * 60, "1 h = 60 min", `${h * 60} min`); }, () => { const l = z(2, 9); return A(`${l} l = ? ml`, l * 1000, "1 l = 1000 ml", `${f(l * 1000)} ml`); }, () => { const k = z(2, 9); return A(`${k} km = ? m`, k * 1000, "1 km = 1000 m", `${f(k * 1000)} m`); }])(),
    "gs4-gm-02": () => { const k = z(2, 9), m = w([100, 1000]); return A(`Maßstab 1 : ${m}. Auf dem Plan sind es ${k} cm. Wie viele cm sind es in Wirklichkeit?`, k * m, `1 cm auf dem Plan = ${m} cm in echt.`, `${k} · ${m} = ${f(k * m)} cm`); },
    "gs4-gm-03": () => { const a = z(-5, 10), b = z(1, 12); return A(`Morgens sind es ${a} °C, mittags ist es ${b} Grad wärmer. Wie warm ist es mittags? (°C)`, a + b, "Wärmer = plus.", `${a} + ${b} = ${a + b} °C`); },
    "gs4-gm-04": () => { const h = z(8, 15), m = w([10, 15, 20, 30, 40]), d = w([25, 35, 45, 50]); const tot = h * 60 + m + d; const hh = Math.floor(tot / 60), mm = tot % 60; return A(`Start ${h}:${String(m).padStart(2, "0")} Uhr, Dauer ${d} Minuten. Ende? (z. B. 14:05)`, `${hh}:${String(mm).padStart(2, "0")}`, "Erst bis zur vollen Stunde, dann den Rest.", `${hh}:${String(mm).padStart(2, "0")} Uhr`); },
    "gs4-gm-05": () => { const k1 = w([2, 4, 5]), p1 = k1 * z(1, 3), k2 = w([3, 6]), p2 = k2 * z(1, 3); const s1 = p1 / k1, s2 = p2 / k2; if (s1 === s2) return A(`${k1} Brötchen kosten ${p1} €. Was kostet ein Brötchen? (€)`, s1); return M(`Angebot A: ${k1} Stück für ${p1} €. Angebot B: ${k2} Stück für ${p2} €. Was ist pro Stück billiger?`, s1 < s2 ? "A" : "B", [s1 < s2 ? "B" : "A"], "Rechne den Preis für 1 Stück.", `A: ${s1} € pro Stück, B: ${s2} € pro Stück`); },
    "gs4-gm-06": () => { const l = z(2, 5), p = z(2, 4), k = z(3, 6); return A(`Für Saft braucht man ${l} l pro Tag. Ein Liter kostet ${p} €. Was kostet der Saft für ${k} Tage?`, l * p * k, "1. Liter für alle Tage, 2. mal Preis.", `${l} · ${k} = ${l * k} l; ${l * k} · ${p} = ${l * p * k} €`); },
    "gs4-dhw-01": () => { const a = z(10, 30), b = z(10, 30); return A(`Liniendiagramm: Montag ${a} °C, Dienstag ${b} °C. Um wie viel Grad ist es anders?`, Math.abs(a - b), "Größere minus kleinere Zahl.", `${Math.abs(a - b)} Grad`); },
    "gs4-dhw-02": () => w([() => M("Wie sich die Temperatur über die Woche ändert, zeigt man am besten im …", "Liniendiagramm", ["Kreisdiagramm", "Bilddiagramm"], "Verlauf über die Zeit = Linie.", "im Liniendiagramm"), () => M("Die Lieblingsfarben der Klasse vergleicht man gut im …", "Säulendiagramm", ["Liniendiagramm"], "Kategorien nebeneinander = Säulen.", "im Säulendiagramm")])(),
    "gs4-dhw-03": () => { const n = w([10, 20]), k = z(1, n - 1); return M(`Bei ${n} Würfen kam ${k}-mal die 6. Wie groß ist die relative Häufigkeit?`, `${k}/${n}`, [`${n}/${k}`, `${k}/6`], "Treffer geteilt durch alle Würfe.", `${k} von ${n} = ${k}/${n}`); },
    "gs4-dhw-04": () => M("Würfel: Was ist wahrscheinlicher?", "eine gerade Zahl (2, 4, 6)", ["eine 6"], "Wie viele Möglichkeiten zählen jeweils?", "3 Möglichkeiten sind mehr als 1."),
    "gs4-dhw-05": () => { const e = z(2, 4), s = z(2, 4); return A(`Eis: ${e} Sorten, ${s} Soßen. Wie viele Eisbecher (1 Sorte + 1 Soße) gibt es?`, e * s, "Jede Sorte mit jeder Soße.", `${e} · ${s} = ${e * s}`); }
  };

  return {
    hat(id) { return !!G[id]; },
    runde(id, anzahl) {
      const gen = G[id]; if (!gen) return [];
      const liste = [], gesehen = new Set();
      for (let v = 0; liste.length < (anzahl || 10) && v < 300; v++) {
        let t; try { t = gen(); } catch (e) { continue; }
        if (!t || gesehen.has(t.prompt_de)) continue;
        gesehen.add(t.prompt_de); t.id = `${id}-g${liste.length + 1}`; liste.push(t);
      }
      // Themen mit wenigen möglichen Fragen: auffüllen erlaubt (Wiederholung ist dann gewollt)
      for (let v = 0; liste.length < (anzahl || 10) && v < 50; v++) { const t = gen(); t.id = `${id}-w${liste.length + 1}`; liste.push(t); }
      return liste;
    }
  };
})();
