/* ============================================================
   DE: die Suche (2026-12-11) – ein Suchfeld mit Vorschlägen.
       Schon beim Tippen erscheinen passende Seiten aus allen Etagen
       (aus /core/js/etagen_daten.js) und alle Spiele (Q_SPIELE).
       Gefunden wird auch über Stichwörter/Synonyme (STICHWOERTER unten),
       ohne Artikel (der/die/das), ohne Umlaute (ae = ä) und mit
       kleinen Tippfehlern (ein Buchstabe falsch/zu viel/zu wenig).
       Private Seiten erscheinen nur, wenn der Privatbereich offen ist
       (das erledigt schon etagen_daten.js).
       Einbauen: <div data-suche></div>  +  <script src="/core/js/suche.js" defer></script>
       Neues Stichwort: unten bei STICHWOERTER beim passenden Pfad ergänzen.
   RU: поиск с подсказками. Ищет по названиям, подсказкам и синонимам,
       без артикля, без умлаутов и с мелкими опечатками.
   ============================================================ */
(function () {
  "use strict";

  // Pfad (Anfang genügt) → zusätzliche Suchwörter
  const STICHWOERTER = {
    "/pages/stilvorlage": "Stilvorlage Regeln Lernstruktur Lektion Aufbau Einstieg Selbstkontrolle Test Gestaltung Design Begriffe Lernmethode",
    "/pages/language_lab/apps/SprachBox_DE_EN": "Karteikarten Vokabeln Wörter lernen Englisch Leitner SprachBox Sprachführer Lieder Lied Karten",
    "/pages/language_lab/apps/SprachBox_DE_RU": "Karteikarten Russisch Vokabeln SprachBox Sprachführer Karten",
    "/pages/language_lab/diktat-trainer": "Diktat schreiben hören Rechtschreibung tippen",
    "/pages/language_lab/apps/satzlabor": "Satzlabor Sprachpaar Russisch Deutsch Englisch Satz bauen Mikrofon",
    "/pages/language_lab/apps/generator": "Satz bauen Satzgenerator Satzanalyse Satzglieder Zeitform Wortstellung Mikrofon sagen Russisch übersetzen Satzkonstrukteur",
    "/pages/language_lab/grammatik": "Regeln Zeitform Verb Konjunktiv Präposition Pronomen Artikel Kasus Fälle Lautschrift Leseregeln",
    "/pages/language_lab/grundlagen": "Pronomen sein haben Anfänger Level",
    "/pages/language_lab/tagestest": "Test Prüfung täglich Quiz",
    "/pages/language_lab/lesetrainer": "lesen Text Fabel Hahn Fuchs",
    "/stories/maus": "Geschichte Maus Mausefalle lesen Bilder",
    "/pages/language_lab/weisheiten": "Sprüche Aphorismen Bibel Sprichwort Lebensweisheit",
    // 2026-12-13: Stichwörter für die Astronomie-Seiten / ключевые слова для страниц астрономии
    "/pages/faecher/astronomie/index": "Astronomie Sterne Stern Himmel Nachthimmel Sternenhimmel Weltall Weltraum Planeten Mond Sternwarte Sternkunde",
    "/pages/faecher/astronomie/himmel-willich": "Sternbild Sternbilder Sternschnuppe Sternschnuppen Winterhimmel Orion Großer Wagen Polarstern Nacht dunkel Himmel Sterne beobachten",
    "/pages/faecher/astronomie/tierkreis": "Tierkreis Sternzeichen Horoskop Zodiak Geburtstag Widder Stier Zwillinge Krebs Löwe Jungfrau Waage Skorpion Schütze Steinbock Wassermann Fische Schlangenträger",
    "/pages/faecher/astronomie/teleskop": "Teleskop Fernrohr Fernglas Okular Vergrößerung Linse Spiegel Stativ beobachten Mond Planeten",
    "/pages/faecher/astronomie/rosetta":"Rosetta Philae Komet Kometen Raumsonde Sonde Weltraum Raumfahrt ESA Swing-by Landung Tschurjumow Gerassimenko",
    "/pages/faecher/kulturerbe/index": "Kulturerbe Kultur Erbe UNESCO Welterbe Malerei Gemälde Bild Bilder Museum Galerie Architektur Dom Kirche Schloss Burg Musik Komponist Konzert Oper große Menschen Gelehrte Erfinder Sehenswürdigkeit Ausflug Reise Leibniz Gauß Bach Beethoven Dresden Madonna Artefakt Artefakte Rätsel Archäologie Weltwunder Pyramide Maya Nazca Himmelsscheibe Nebra Antikythera Batterie Rosette Voynich Stonehenge",
    "/pages/faecher/kulturerbe/literatur": "Literatur Weltliteratur Klassiker Klassik Bücher Buch Roman Hörbuch Hörbücher Film Filme lesen Inhalt Zusammenfassung Kurzfassung Zitat Zitate geflügelte Worte Shakespeare Goethe Strugazki",
    "/pages/language_lab/lieder": "Lied Lieder Song singen Yesterday",
    "/pages/language_lab/glossar": "Wörterbuch Wort Bedeutung nachschlagen Vokabel",
    "/pages/language_lab/wortdetektiv": "Herkunft Wortgeschichte Wortdetektiv Toponymie Ortsnamen Wortwurzeln Latein Griechisch",
    "/pages/language_lab/synonym-spiel": "Synonyme Antonyme Gegenteil gleichbedeutend Spiel",
    "/pages/language_lab/wissenschafts-quiz": "Wissenschaften Quiz Lehre",
    "/pages/faecher/mathematik": "Mathe Rechnen Zahlen Aufgaben",
    "/math_module": "Mathe Rechnen Kinder Enkel Spiel Grundschule",
    "/schach_module": "Schach Springer Blindschach Spiel",
    "/mathe_grundschule": "Mathe Grundschule Kinder",
    "/pages/faecher/mathematik/finanzmathematik": "Geld Zinsen Finanzen Finanzierung",
    "/pages/faecher/mathematik/finanzmathematik/kredit": "Kredit Darlehen Rate Tilgung Zinsen Finanzierung Hauskredit",
    "/pages/faecher/mathematik/finanzmathematik/sparbuch": "Sparen Zinseszins Sparplan Geld",
    "/pages/faecher/mathematik/finanzmathematik/autokosten": "Auto Wertverlust Reparatur Autokauf",
    "/pages/faecher/mathematik/quadratgleichung": "Gleichung Formel Rechner pq",
    "/pages/faecher/elektrotechnik": "Strom Spannung Elektrik Ohm Widerstand Schaltung Elektronik",
    "/pages/faecher/elektrotechnik/werkstatt": "Werkstatt Auto Fehlersuche Relais Gebläse Reparatur Autoelektrik",
    "/pages/faecher/elektrotechnik/labortagebuch": "Versuche Experimente Tagebuch Labor",
    "/pages/faecher/physik": "Physik Experimente Versuche Sachunterricht Mechanik Optik Akustik Wärmelehre Elektrizität Atom Kompass Zitronenbatterie",
    "/pages/faecher/chemie": "Chemie Atom Elemente Stoffe Periodensystem Molekül",
    "/pages/faecher/ernaehrung": "Essen Ernährung Nährstoffe Kalorien Magen Verdauung Ökotrophologie",
    "/pages/faecher/ernaehrung/gesundheit": "Gesundheit Schlaf Tagebuch Körper",
    "/pages/faecher/anatomie": "Körper Organe Mensch Verdauung",
    "/pages/faecher/technik": "Technik Getriebe Zahnrad Übersetzung Maschine",
    "/pages/faecher/wegweiser": "Links Videos Simulationen Wegweiser",
    "/pages/faecher/glossar": "Fachwörter Wörterbuch Fachbegriffe",
    "/pages/faecher/erfinder-quiz": "Erfinder Erfindung Karte Quiz Geschichte",
    "/pages/faecher/erdkunde": "Erdkunde Geografie Geographie Länder Land Hauptstadt Hauptstädte Fluss Flüsse Gebirge Berg Berge Kontinent Europa Karteikarten Karte Weltkarte",
    // 14.12.2026: Stichwörter für die Informatik und die Überlebenskunst / RU: ключевые слова для информатики и выживания
    "/pages/faecher/informatik": "Informatik Computer Rechner Programmieren Programm Webseite Internetseite Homepage HTML CSS JavaScript Code Web",
    "/pages/faecher/ueberlebenskunst": "Überlebenskunst Überleben Notfall Wildnis Wald Feuer Survival Draußen Natur Wasser Trinkwasser Kompass Orientierung Unterkunft Zelt Meer Zitronenbatterie Dynamo",
    "/pages/programme/urlaubsplaner": "Urlaub Reise Ferien Camping Campingplatz Wohnwagen Hotel Ausflug Therme Familie",
    "/pages/language_lab/stundenplan": "Stundenplan Lernbilanz Lernzeit Statistik Plan",
    "/pages/spielzimmer": "Spiele spielen Spielzimmer Quiz",
    "/etagen.html": "Übersicht alles Plan Etagenplan",
    "/pages/sicherung.html": "Datensicherung Sicherung Lernstand speichern laden Backup Umzug",
    "/pages/language_lab/apps/tools/auto-kauf-assistent": "Auto Autokauf Checkliste Gebrauchtwagen",
    "https://claude.ai/artifact/316pXHXSPa2jNCCFBJ32mA": "Auto Kosten Vergleich",
    "https://claude.ai/artifact/KvNP4xakr67qjxerUz2nai": "Auto Kredit Rabatt Zinsen",
    "https://claude.ai/artifact/D5UobLUZ5xDzLyv9RWRnD4": "Auto Leasing leasen kaufen",
    "https://claude.ai/artifact/FZc51ozqHHEh9Wc9x1GVma": "Familie Aufgaben Fristen Termine Haushalt",
    "https://claude.ai/artifact/WcPhutG3FNYSpvvSsLY29r": "Morgen Briefing Termine Wetter Tag",
    "https://claude.ai/artifact/Hge72bF1dtNkXHQihGKecw": "Projekte Ideen Übersicht"
  };

  const ARTIKEL = /\b(der|die|das|den|dem|des|ein|eine|einen|einem|einer|the|a|an)\b/g;
  function norm(s) {
    return String(s || "").toLowerCase()
      .replace(/ä/g, "ae").replace(/ö/g, "oe").replace(/ü/g, "ue").replace(/ß/g, "ss")
      .normalize("NFD").replace(/[̀-ͯ]/g, "")
      .replace(/[^a-z0-9а-яё ]+/g, " ").replace(ARTIKEL, " ").replace(/\s+/g, " ").trim();
  }
  const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));

  // höchstens 1 Tippfehler (Levenshtein ≤ 1)
  function fastGleich(a, b) {
    if (Math.abs(a.length - b.length) > 1) return false;
    let i = 0, j = 0, fehler = 0;
    while (i < a.length && j < b.length) {
      if (a[i] === b[j]) { i++; j++; continue; }
      if (++fehler > 1) return false;
      if (a.length > b.length) i++; else if (b.length > a.length) j++; else { i++; j++; }
    }
    return fehler + (a.length - i) + (b.length - j) <= 1;
  }

  // alle Seiten einsammeln
  function sammeln() {
    const liste = [], gesehen = new Set();
    const stich = (pfad) => Object.keys(STICHWOERTER).filter((k) => pfad.indexOf(k) === 0).map((k) => STICHWOERTER[k]).join(" ");
    const dazu = (name, pfad, hinweis, ort, neu) => {
      if (!pfad || gesehen.has(pfad)) return;
      gesehen.add(pfad);
      const extern = /^https?:/.test(pfad);
      liste.push({ name, pfad, hinweis: hinweis || "", ort, neu: !!neu || extern,
        nName: norm(name), nAlles: norm([name, hinweis, ort, stich(pfad)].join(" ")) });
    };
    (window.Q_ETAGEN || []).forEach((e) => (e.gruppen || []).forEach((g) => (g.r || []).forEach((r) => {
      const ort = `${e.nr} › ${g.t}`;
      if (Array.isArray(r[4])) r[4].forEach((u) => dazu(u[0], u[1], u[2], `${ort} › ${r[0]}`, u[4] === "neu"));
      else dazu(r[0], r[1], r[2], ort, r[4] === "neu");
    })));
    (window.Q_SPIELE || []).forEach((s) => dazu(`${s[0]} ${s[1]}`, s[4], s[5], `🎮 die Spiele › ${s[2]}`, s[6]));
    // 2026-12-19: Unterseiten (nicht im Menü, aber auffindbar) / подстраницы для поиска
    (window.Q_UNTERSEITEN || []).forEach((u) => dazu(u[0], u[1], u[2], u[3]));
    return liste;
  }

  function suchen(liste, frage) {
    const woerter = norm(frage).split(" ").filter(Boolean);
    if (!woerter.length) return [];
    const treffer = [];
    for (const s of liste) {
      const teile = s.nAlles.split(" ");
      let punkte = 0, alle = true;
      for (const w of woerter) {
        let p = 0;
        if (s.nName.split(" ").some((t) => t.indexOf(w) === 0)) p = 5;          // Name beginnt so
        else if (s.nName.indexOf(w) >= 0) p = 4;                                 // im Namen
        else if (teile.some((t) => t.indexOf(w) === 0)) p = 3;                   // Stichwort beginnt so
        else if (w.length >= 4 && s.nAlles.indexOf(w) >= 0) p = 2;               // irgendwo drin
        else if (w.length >= 4 && s.nName.split(" ").some((t) => fastGleich(t.slice(0, w.length), w) || fastGleich(t, w))) p = 1.5; // Tippfehler im Namen
        else if (w.length >= 4 && teile.some((t) => fastGleich(t.slice(0, w.length), w) || fastGleich(t, w))) p = 1; // Tippfehler
        if (!p) { alle = false; break; }
        punkte += p;
      }
      if (alle) treffer.push({ s, punkte });
    }
    return treffer.sort((a, b) => b.punkte - a.punkte || a.s.name.length - b.s.name.length).slice(0, 8).map((t) => t.s);
  }

  function stil() {
    if (document.getElementById("qsu-stil")) return;
    const st = document.createElement("style");
    st.id = "qsu-stil";
    st.textContent = `
      .qsu{position:relative;max-width:1060px;margin:0 auto 18px}
      .qsu-feld{display:flex;align-items:center;gap:10px;background:#fff;border:2px solid #6b4fa3;border-radius:14px;padding:4px 14px;box-shadow:0 2px 10px rgba(75,58,143,.12)}
      .qsu-feld span{font-size:22px}
      .qsu-feld input{flex:1;border:0;outline:0;background:transparent;font-size:19px;padding:12px 0;color:#111827;min-width:0}
      .qsu-feld button{border:0;background:none;font-size:20px;cursor:pointer;color:#5b6475;padding:4px 6px}
      .qsu-liste{position:absolute;left:0;right:0;top:calc(100% + 6px);z-index:50;background:#fff;border:1px solid #d9dee7;border-radius:14px;
        box-shadow:0 10px 30px rgba(0,0,0,.15);overflow:hidden;list-style:none;margin:0;padding:6px}
      .qsu-liste a{display:block;padding:10px 12px;border-radius:10px;text-decoration:none;color:#111827;font-size:17px}
      .qsu-liste a small{display:block;font-size:13px;color:#5b6475;margin-top:2px}
      .qsu-liste a b{font-weight:700}
      .qsu-liste a.aktiv,.qsu-liste a:hover{background:#efeafc}
      .qsu-leer{padding:12px;color:#5b6475;font-size:15px}
      html[data-theme="dark"] .qsu-feld,html[data-theme="dark"] .qsu-liste{background:#1d222b;border-color:#6b4fa3}
      html[data-theme="dark"] .qsu-feld input,html[data-theme="dark"] .qsu-liste a{color:#e8ebf1}
      html[data-theme="dark"] .qsu-liste a small,html[data-theme="dark"] .qsu-leer{color:#a3acbb}
      html[data-theme="dark"] .qsu-liste a.aktiv,html[data-theme="dark"] .qsu-liste a:hover{background:#2c2745}`;
    document.head.appendChild(st);
  }

  function einbauen(platz) {
    stil();
    const liste = sammeln();
    platz.classList.add("qsu");
    platz.innerHTML = `
      <label class="qsu-feld"><span aria-hidden="true">🔎</span>
        <input type="text" enterkeyhint="go" placeholder="die Suche – was suchen Sie? z. B. Karteikarten, Strom, Urlaub …" autocomplete="off" spellcheck="false" aria-label="die Suche">
        <button type="button" title="leeren" hidden>✕</button></label>
      <ul class="qsu-liste" hidden></ul>`;
    const ein = platz.querySelector("input"), knopf = platz.querySelector("button"), ul = platz.querySelector("ul");
    let aktiv = -1, ergebnis = [];

    const markiere = (text, frage) => {
      let h = esc(text);
      norm(frage).split(" ").filter((w) => w.length > 1).forEach((w) => {
        const re = new RegExp("(" + w.replace(/[.*+?^${}()|[\]\\]/g, "\\$&") + ")", "ig");
        h = h.replace(re, "<b>$1</b>");
      });
      return h;
    };
    function zeigen() {
      const f = ein.value;
      knopf.hidden = !f;
      ergebnis = suchen(liste, f);
      aktiv = ergebnis.length ? 0 : -1;
      if (!f.trim()) { ul.hidden = true; return; }
      ul.innerHTML = ergebnis.length
        ? ergebnis.map((s, i) => `<li><a href="${esc(s.pfad)}"${s.neu ? ' target="_blank" rel="noopener"' : ""} class="${i === 0 ? "aktiv" : ""}">
            ${markiere(s.name, f)}${s.neu ? " ↗" : ""}<small>${esc(s.ort)}${s.hinweis ? " – " + esc(s.hinweis) : ""}</small></a></li>`).join("")
        : `<li class="qsu-leer">Nichts gefunden. Anderes Wort versuchen – oder im Menü links suchen.</li>`;
      ul.hidden = false;
    }
    function wechsle(n) {
      const a = ul.querySelectorAll("a");
      if (!a.length) return;
      aktiv = (aktiv + n + a.length) % a.length;
      a.forEach((x, i) => x.classList.toggle("aktiv", i === aktiv));
      a[aktiv].scrollIntoView({ block: "nearest" });
    }
    ein.addEventListener("input", zeigen);
    ein.addEventListener("focus", () => { if (ein.value.trim()) zeigen(); });
    ein.addEventListener("keydown", (e) => {
      if (e.key === "ArrowDown") { e.preventDefault(); wechsle(1); }
      else if (e.key === "ArrowUp") { e.preventDefault(); wechsle(-1); }
      else if (e.key === "Enter") { const a = ul.querySelectorAll("a")[aktiv]; if (a) { e.preventDefault(); a.click(); } }
      else if (e.key === "Escape") { ul.hidden = true; }
    });
    knopf.addEventListener("click", () => { ein.value = ""; zeigen(); ein.focus(); });
    document.addEventListener("click", (e) => { if (!platz.contains(e.target)) ul.hidden = true; });
    // Taste „/“ springt überall ins Suchfeld
    document.addEventListener("keydown", (e) => {
      if (e.key === "/" && !/^(INPUT|TEXTAREA|SELECT)$/.test(document.activeElement.tagName)) { e.preventDefault(); ein.focus(); }
    });
  }

  function start() { document.querySelectorAll("[data-suche]").forEach(einbauen); }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", start); else start();
  window.Q_SUCHE = { sammeln, suchen, norm };
})();
