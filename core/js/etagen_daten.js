/* ============================================================
   DE: Alle Räume von Quantura an EINEM Ort (2026-11-25).
       Daraus bauen sich das Etagen-Menü in der Kopfleiste
       (etagen_menue.js) und der Etagenplan (etagen.html).
       Neue Seite = eine Zeile: ["Name", "/pfad/zur/seite.html", "Hinweis", "idee"]
       Untermenü: ["Name", "", "Hinweis", "", [ [Unterpunkt], [Unterpunkt] ]]
       Neues Fenster: ["Name", "/pfad", "Hinweis", "", "neu"]
       Privat (nur mit PIN sichtbar, 2026-11-26): ["Name", "/pfad", "Hinweis", "privat"]
         oder bei einer Etage/Gruppe: privat:true  (siehe /core/js/privat.js)
   RU: Все комнаты Quantura в одном месте. Из этого списка строится
       меню в шапке и план этажей. Новая страница = одна строка.
   ============================================================ */
window.Q_ETAGEN = [
 { id:"e3", kurz:"3", nr:"3. Etage", name:"das Language Lab", motto:"Sprachen lernen und verstehen", farbe:"#2f6fb3", eingang:"/pages/language_lab/index.html",
   /* 2026-12-19: nach der Seitenvorlage – im Menü nur die Programme/Bereiche.
      Das Sprachpaar wird erst AUF der Seite gewählt (der Sprachführer, das Satzlabor, das Glossar).
      Einzelne Seiten stehen in Q_UNTERSEITEN (Suche + Markierung des Bereichs in der Seitenleiste).
      RU: в меню только программы; языковая пара выбирается на самой странице. */
   gruppen:[
    { t:"der Sprachführer", info:"die Karteikarten und das Diktat – das Sprachpaar auf der Seite wählen; die Lieder sind auch Karten (🎵)", r:[
      ["🗂️ der Sprachführer","/pages/language_lab/sprachfuehrer/index.html","DE ⇄ EN, RU → DE – die Karteikarten, das Diktat"]]},
      /* weitere Sprachpaare (IT, ES, FR, TR) kommen später – vorerst versteckt (/pages/language_lab/sprachfuehrer_auswahl/) */
    { t:"das Satzlabor", info:"ein Satzlabor – das Sprachpaar oben auf der Seite wählen; den Satz bauen und sofort zerlegen", r:[
      ["🔧 das Satzlabor","/pages/language_lab/apps/generator/de/index_de.html","RU → DE (Stufen 1–9), RU → EN (Stufen 1–5) · 🎤 sagen"]]},
    { t:"die Grammatik", info:"die Regeln nach Stufen, die Grundlagen (Level 1) und der tägliche Test an einem Ort", r:[
      ["📐 die Grammatik","/pages/language_lab/grammatik/index.html","die Regeln nach Stufen, DE und EN · 📝 Teste dich"]]},
    { t:"Lesen & Texte", info:"Texte, Geschichten und Lieder in mehreren Sprachen – lesen, hören, auswendig lernen", r:[
      ["📖 der Lese-Trainer","/pages/language_lab/lesetrainer/index.html","Der Hahn und der Fuchs …"],
      ["🐭 die Mausefalle – eine Geschichte","/stories/maus/maus_index.html","in 5 Sprachen, mit Bildern und Sprachausgabe"],
      ["📜 die Weisheiten","/pages/language_lab/weisheiten/index.html","Sprüche in 4 Sprachen"],
      ["🎵 der Lied-Trainer","/pages/language_lab/lieder/index.html","Liedtexte eingeben – lernen im Sprachführer"]]},
    { t:"die Wörter", info:"Nachschlagen: Bedeutung, Herkunft, Geschichte – die Spiele dazu unter 🎮 die Spiele", r:[
      ["📖 das Glossar","/pages/language_lab/glossar/index.html","Englisch / Deutsch – oben auf der Seite umschalten"],
      ["📜 die Etymologie – Wortgeschichte","/pages/language_lab/wortdetektiv/index.html","mit der Toponymie und dem Wissenschafts-Quiz"]]}
   ]},
 { id:"e2", kurz:"2", nr:"2. Etage", name:"die Fächer", motto:"Wissen entdecken und vertiefen", farbe:"#2f8a5b", eingang:"/pages/faecher/index.html",
   gruppen:[
    /* 2026-12-19: die Mathematik nach der Seitenvorlage – im Menü nur die Bereiche.
       Einzelne Rechner/Aufgaben stehen in ihrer Themen-Seite (Q_UNTERSEITEN, für die Suche).
       Mathe-Spaß über „die Spiele“; das Schach ist jetzt ein eigener Bereich in „die Spiele“.
       RU: в меню только разделы математики; отдельные задачи – внутри тем. */
    { t:"die Mathematik", info:"nach Stufen – wie in der Schule", r:[
      ["die Primarstufe (Grundschule, Klasse 1–4)","/mathe_grundschule.html"],
      ["die Sekundarstufe I (Klasse 5–10)","/pages/faecher/mathematik-realschule/index.html","Realschule, Gesamtschule, Gymnasium"],
      ["die Sekundarstufe II (Oberstufe, Klasse 11–13)","/pages/faecher/mathematik/sekundarstufe-2/index.html","die Analysis, die Vektoren, die Stochastik"],
      ["💶 die Finanzmathematik","/pages/faecher/mathematik/finanzmathematik/index.html","Kredit, Sparbuch, Autokosten"]]},
    /* 2026-12-19: alle Fächer nach der Seitenvorlage – im Menü nur die Bereiche;
       die Lektionen, Module, Fälle und Simulationen stehen auf der Seite des Bereichs.
       RU: у всех предметов в меню только разделы; уроки – на странице раздела. */
    { t:"die Elektrotechnik", info:"ein Weg: der Grundkurs – dann die Werkstatt; die Mathematik, wenn ein Modul sie braucht", r:[
      ["⚡ der Grundkurs – Elektrik für die Werkstatt","/pages/faecher/elektrotechnik/grundkurs/index.html","9 Module, der Reihe nach"],
      ["🔧 die Werkstatt – die Fehlersuche","/pages/faecher/elektrotechnik/werkstatt/index.html","echte Fälle aus Auto und Haus"],
      ["🧮 die Mathematik für die Elektrotechnik","/pages/faecher/elektrotechnik/kurs-1-mathematik/index.html","wenn ein Modul sie braucht"],
      ["📓 mein Labortagebuch","/pages/faecher/elektrotechnik/labortagebuch.html","eigene Versuche mit Fotos"]]},
    { t:"die Physik", r:[
      ["🧲 die Physik","/pages/faecher/physik/index.html","nach Stufen: die Primarstufe (Versuche), die Sekundarstufe I und II, die Simulationen"]]},
    { t:"die Chemie", r:[
      ["⚗️ die Chemie","/pages/faecher/chemie/index.html","die Grundlagen – 3 Lektionen, der Atom-Baukasten"]]},
    { t:"die Ernährungswissenschaft", info:"die Ökotrophologie – Chemie und Anatomie der Ernährung", r:[
      ["🍎 die Ernährungswissenschaft","/pages/faecher/ernaehrung/index.html","die Lektionen, das Abendessen-Spiel, der Film"]]},
    { t:"die Anatomie", r:[
      ["🫀 die Anatomie","/pages/faecher/anatomie/index.html","der Körper des Menschen, das Verdauungssystem"]]},
    { t:"die Technik", r:[
      ["⚙️ die Technik","/pages/faecher/technik/index.html","wie Maschinen funktionieren – das Zahnradgetriebe"]]},
    /* 2026-12-18: die Erdkunde – die Länder-Karteikarten / RU: география – карточки стран */
    { t:"die Erdkunde", r:[
      ["🌍 die Erdkunde","/pages/faecher/erdkunde/index.html","die Länder-Karteikarten – DE, EN, IT","","neu"]]},
    { t:"die Astronomie", r:[
      ["🔭 die Astronomie","/pages/faecher/astronomie/index.html","der Himmel über Willich, der Tierkreis, das Teleskop, Rosetta"]]},
    { t:"Für alle Fächer", r:[
      ["🧭 der Wegweiser","/pages/faecher/wegweiser/index.html","Simulationen, Videos, Wörterbücher"],
      ["📘 das Fachglossar","/pages/faecher/glossar.html","Mathematik, Elektrotechnik, Chemie, Technik, Ernährung, Anatomie"]]},
    { t:"Ideen und ruhende Fächer", r:[
      ["die Überlebenskunst","/pages/faecher/ueberlebenskunst/index.html","noch leer","idee"],
      ["die Informatik (HTML, CSS, JavaScript)","/pages/faecher/informatik/index.html","ruht – 10 Web-Lektionen","idee"]]}
   ]},
 /* 2026-12-12: das Kulturerbe – eigener Bereich in der Seitenleiste (Wunsch: neben Language Lab, Fächer, Spiele)
    RU: «Культурное наследие» – отдельный раздел в боковой панели. */
 { id:"ke", kurz:"🏛️", nr:"das Kulturerbe", name:"das Kulturerbe", motto:"was die Menschheit geschaffen hat", farbe:"#8a5a2b",  /* 2026-12-19: kein eigener „Überblick“ – „alles auf der Karte“ ist die Übersicht */
   gruppen:[
    { t:"das Kulturerbe", info:"kurz gefasst – und wo man es sehen oder hören kann", r:[
      ["🗺️ alles auf der Karte","/pages/faecher/kulturerbe/index.html#alle","die Übersicht, sortiert nach der Entfernung"],
      ["📚 die Literatur","/pages/faecher/kulturerbe/literatur/index.html","Weltliteratur kurz gefasst – mit Film und Hörbuch"],
      ["🎨 die Malerei","/pages/faecher/kulturerbe/index.html#mal","die berühmten Bilder und wo sie hängen"],
      ["🏛️ die Architektur","/pages/faecher/kulturerbe/index.html#arch","Dome, Schlösser, die Weltwunder – UNESCO-Welterbe"],
      ["🏺 die Artefakte","/pages/faecher/kulturerbe/index.html#art","die Rätsel der Geschichte: Nebra, Antikythera, Voynich …"],
      ["🎵 die Musik","/pages/faecher/kulturerbe/index.html#mus","Komponisten und Werke zum Anhören"],
      ["👤 die großen Menschen","/pages/faecher/kulturerbe/index.html#mensch","Leibniz, Gauß, Luther … – wo sie lebten"]]}
   ]},
 { id:"e1", privat:true, kurz:"1", nr:"1. Etage", name:"die Programme", motto:"Wissen praktisch anwenden", farbe:"#b0742a",
   info:"Programme, die Claude gebaut hat – sie öffnen in Claude (Anmeldung nötig)",
   gruppen:[
    { t:"das Auto", r:[
      ["🚗 der Auto-Kostenvergleich","https://claude.ai/artifact/316pXHXSPa2jNCCFBJ32mA","in Claude"],
      ["💶 der Autokredit-Rechner","https://claude.ai/artifact/KvNP4xakr67qjxerUz2nai","Rabatt oder 0 % Zinsen?"],
      ["⚖️ Kaufen oder Leasen","https://claude.ai/artifact/D5UobLUZ5xDzLyv9RWRnD4","Kosten über die Jahre"],
      ["🚗 der Auto-Kauf-Assistent","/pages/language_lab/apps/tools/auto-kauf-assistent/index.html","die Checkliste (auf dieser Seite)"]]},
    { t:"der Alltag", r:[
      ["👨‍👩‍👧 der Familienplaner","https://claude.ai/artifact/FZc51ozqHHEh9Wc9x1GVma","Aufgaben, Pläne, Fristen"],
      ["🏕️ der Urlaubsplaner","","die Reise, die Campingplätze, die Ausflüge","",[
        /* 2026-12-12: die Teile des Urlaubsplaners direkt in der Seitenleiste (#Anker) */
        ["🔎 die Reise – wohin, wann, wer?","/pages/programme/urlaubsplaner/index.html#reise"],
        ["🗺️ die Karte","/pages/programme/urlaubsplaner/index.html#karte"],
        ["🚗 die Anreise","/pages/programme/urlaubsplaner/index.html#anreise","der Weg und die Kosten"],
        ["🏕️ die Unterkunft","/pages/programme/urlaubsplaner/index.html#unterkunft","die Campingplätze, die Hotels"],
        ["🎯 die Ausflüge","/pages/programme/urlaubsplaner/index.html#ausfluege","alle Ziele, nach Thema"],
        ["🔍 in der Nähe","/pages/programme/urlaubsplaner/index.html#umgebung","lohnt sich der Ort?"],
        ["🚐 Wohnwagen kaufen","/pages/programme/urlaubsplaner/index.html#wwkauf","die Händler und die Messen"]]],
      ["☀️ das Morgen-Briefing","https://claude.ai/artifact/WcPhutG3FNYSpvvSsLY29r","in Claude"],
      ["🗺️ die Projektkarte","https://claude.ai/artifact/Hge72bF1dtNkXHQihGKecw","alle Projekte und Ideen"]]},
    { t:"das Lernen", r:[
      ["🎓 die Lernzentrale","https://claude.ai/artifact/GS1BWtaybDHL7NrY1bJfcy","in Claude"],
      ["🔥 der heiße Stuhl","https://claude.ai/artifact/2ixYA68agnLDwxgfCLC5Y1","in Claude"]]}
   ]},
 { id:"eg", kurz:"EG", nr:"Erdgeschoss", name:"der Eingang", farbe:"#6b4fa3", eingang:"/index.html",
   gruppen:[
    { t:"Start", r:[
      ["🏠 die Startseite – was ist Quantura?","/index.html"],
      ["🎮 das Spielzimmer – alle Spiele an einem Ort","/pages/spielzimmer.html","Spiele, Filme, Baukästen, Quiz"],
      ["🗓️ der Stundenplan","/pages/language_lab/stundenplan/index.html","was heute dran ist","privat"],
      ["🏢 der Etagenplan – alles auf einer Seite","/etagen.html"],
      ["📏 die Stilvorlage – die Regeln für alle Lektionen","/pages/stilvorlage.html","die Lernstruktur, die Tests, die Begriffe"]]}
   ]}
];

/* ============================================================
   DE: die Spiele (2026-12-10) – EINE Liste für den Knopf „🎮 die Spiele“
       in der Kopfleiste und für das Spielzimmer. Die Spiele selbst
       bleiben in ihren Etagen/Fächern – hier stehen nur die Verweise.
       [Symbol, Name, Fach, Art, Pfad, Hinweis, neues Fenster?]
   RU: все игры одним списком для кнопки «die Spiele» и Spielzimmer.
       Сами игры остаются в своих разделах.
   ============================================================ */
window.Q_SPIELE = [
  ["🐯", "Mathe-Spaß", "die Mathematik", "das Spiel", "/math_module/index.html", "das Level-System, mit Sternen", true],
  ["♞", "Schach-Spaß", "das Schach", "das Spiel", "/schach_module/index.html", "Figuren, Springer-Rundreise, Blindschach", true],
  ["🔁", "das Synonym-Spiel", "die Sprachen", "das Spiel", "/pages/language_lab/synonym-spiel/index.html", "Quiz, Paare, meine Fehler – DE und EN"],
  ["🎓", "das Wissenschafts-Quiz", "die Sprachen", "das Quiz", "/pages/language_lab/wissenschafts-quiz/index.html", "die Theologie, die Astronomie … – mit Wortwurzeln"],
  ["📝", "der Tagestest", "die Sprachen", "das Quiz", "/pages/language_lab/tagestest/index.html", "15 Minuten am Tag"],
  ["✍️", "das Diktat Deutsch", "die Sprachen", "das Training", "/pages/language_lab/diktat-trainer.html#de", "hören und schreiben"],
  ["🐭", "die Mausefalle", "die Sprachen", "die Geschichte", "/stories/maus/maus_index.html", "mit Bildern und Sprachausgabe"],
  ["⚛️", "der Atom-Baukasten", "die Chemie", "der Baukasten", "/pages/faecher/chemie/02-atom.html#baukasten", "Protonen, Neutronen, Elektronen zusammenbauen"],
  ["🧪", "das Periodensystem", "die Chemie", "zum Ausprobieren", "/pages/faecher/chemie/03-periodensystem.html", "Elemente antippen"],
  ["⚙️", "der Zahnrad-Trainer", "die Technik", "das Spiel", "/pages/faecher/technik/01-zahnradgetriebe.html", "die Übersetzung – Trainer und Test"],
  ["💥", "die Kanonenkugel", "die Physik", "die Anwendungsaufgabe", "/pages/faecher/physik-oberstufe/kanonenkugel_physik.html", "der schiefe Wurf"],
  ["🍽️", "das Abendessen-Spiel", "die Ernährung", "das Spiel", "/pages/faecher/ernaehrung/spiel-magen.html", "der Magen-Simulator, 4 Level"],
  ["🎬", "der Film: Warum brennt es?", "die Ernährung", "der Film", "/pages/faecher/ernaehrung/film-02-sodbrennen.html", "das Sodbrennen in 8 Bildern"],
  ["🗺️", "das Erfinder-Quiz", "für alle Fächer", "das Quiz", "/pages/faecher/erfinder-quiz/index.html", "wer hat was wo erfunden – mit Karte"],
  ["🌍", "die Länder-Karteikarten", "die Erdkunde", "die Karteikarten", "/pages/faecher/erdkunde/index.html", "Hauptstädte, Flüsse, Gebirge – DE, EN, IT"]
];

/* ============================================================
   DE: Unterseiten (2026-12-19) – Rechner und Aufgaben, die NICHT im Menü stehen,
       sondern in ihrer Themen-Seite. Für die Suche: [Name, Pfad, Hinweis, Ort, gehört zu]
       „gehört zu“ = der Menüpunkt, der in der Seitenleiste markiert wird, wenn man auf
       dieser Seite ist. Ohne „gehört zu“ gilt der Ordner: eine Seite in /…/chemie/
       markiert automatisch den Menüpunkt /…/chemie/index.html.
   RU: подстраницы – не в меню, а внутри своей темы; для поиска и подсветки раздела.
   ============================================================ */
window.Q_UNTERSEITEN = [
  // das Language Lab
  ["🇩🇪⇄🇬🇧 der Sprachführer Deutsch ⇄ English", "/pages/language_lab/apps/SprachBox_DE_EN_Leitner_PWA/talk_leitner_pwa/index.html", "die Karteikarten, auch die Lieder", "das Language Lab › der Sprachführer", "/pages/language_lab/sprachfuehrer/index.html"],
  ["🇷🇺→🇩🇪 der Sprachführer Russisch → Deutsch", "/pages/language_lab/apps/SprachBox_DE_RU_Leitner_PWA/talk_leitner_pwa/index.html", "dieselben Karten wie DE ⇄ EN", "das Language Lab › der Sprachführer", "/pages/language_lab/sprachfuehrer/index.html"],
  ["✍️ das Diktat Deutsch / English", "/pages/language_lab/diktat-trainer.html", "Sätze hören und schreiben", "das Language Lab › der Sprachführer", "/pages/language_lab/sprachfuehrer/index.html"],
  ["📏 die Leseregeln (Englisch)", "/pages/language_lab/apps/SprachBox_DE_EN_Leitner_PWA/talk_leitner_pwa/leseregeln.html", "warum man warm/worm, time, good so liest", "das Language Lab › der Sprachführer", "/pages/language_lab/sprachfuehrer/index.html"],
  ["🔤 der Spickzettel – die Lautschrift", "/pages/language_lab/apps/SprachBox_DE_EN_Leitner_PWA/talk_leitner_pwa/spickzettel.html", "die IPA-Zeichen mit Beispielen", "das Language Lab › der Sprachführer", "/pages/language_lab/sprachfuehrer/index.html"],
  ["🔧 das Satzlabor Russisch → English", "/pages/language_lab/apps/generator/en/index_en.html", "Stufen 1–5 · 🎤 say", "das Language Lab › das Satzlabor", "/pages/language_lab/apps/generator/de/index_de.html"],
  ["🧱 Level 1 – die Grundlagen", "/pages/language_lab/grundlagen/index.html", "Pronomen, sein/haben, we're/were", "das Language Lab › die Grammatik", "/pages/language_lab/grammatik/index.html"],
  ["📝 der Tagestest", "/pages/language_lab/tagestest/index.html", "15 Minuten am Tag", "das Language Lab › die Grammatik", "/pages/language_lab/grammatik/index.html"],
  ["📖 das Glossar Deutsch", "/pages/language_lab/glossar/de.html", "Fachwörter der Grammatik", "das Language Lab › die Wörter", "/pages/language_lab/glossar/index.html"],
  ["🔁 das Synonym-Spiel", "/pages/language_lab/synonym-spiel/index.html", "Quiz, Paare, die Paronyme – DE und EN", "das Language Lab › die Wörter"],
  ["🎓 das Wissenschafts-Quiz", "/pages/language_lab/wissenschafts-quiz/index.html", "Wie heißt die Wissenschaft?", "das Language Lab › die Etymologie", "/pages/language_lab/wortdetektiv/index.html"],
  // die Fächer
  ["⚡ die Elektrotechnik – Übersicht", "/pages/faecher/elektrotechnik/index.html", "der Grundkurs, die Werkstatt, die Mathematik", "die Fächer › die Elektrotechnik", "/pages/faecher/elektrotechnik/grundkurs/index.html"],
  ["Modul 1 – das Atom, das Elektron, die Ladung", "/pages/faecher/elektrotechnik/grundkurs/01-atom-ladung.html", "", "die Elektrotechnik › der Grundkurs"],
  ["Vertiefung: die Ladung, der Strom, die Spannung", "/pages/faecher/elektrotechnik/etage-1/01-ladung-strom-spannung.html", "gehört zu Modul 2", "die Elektrotechnik › der Grundkurs", "/pages/faecher/elektrotechnik/grundkurs/index.html"],
  ["Vertiefung: der Leiter und der Widerstand", "/pages/faecher/elektrotechnik/etage-1/02-leiter-widerstand.html", "gehört zu Modul 3", "die Elektrotechnik › der Grundkurs", "/pages/faecher/elektrotechnik/grundkurs/index.html"],
  ["Vertiefung: das ohmsche Gesetz", "/pages/faecher/elektrotechnik/etage-1/03-ohmsches-gesetz.html", "gehört zu Modul 4", "die Elektrotechnik › der Grundkurs", "/pages/faecher/elektrotechnik/grundkurs/index.html"],
  ["Fall 1 – das Gebläse läuft nur auf Stufe 4", "/pages/faecher/elektrotechnik/werkstatt/01-geblaesevorwiderstand.html", "der Vorwiderstand", "die Elektrotechnik › die Werkstatt"],
  ["Fall 2 – es klickt, aber nichts passiert (das Relais)", "/pages/faecher/elektrotechnik/werkstatt/02-relais.html", "das Relais", "die Elektrotechnik › die Werkstatt"],
  ["💥 die Kanonenkugel – der schiefe Wurf", "/pages/faecher/physik-oberstufe/kanonenkugel_physik.html", "die Mechanik, Sekundarstufe II", "die Physik", "/pages/faecher/physik/index.html"],
  ["Lektion 1 – der Stoff, das Gemisch", "/pages/faecher/chemie/01-stoffe.html", "", "die Chemie"],
  ["Lektion 2 – das Atom", "/pages/faecher/chemie/02-atom.html", "der Atom-Baukasten", "die Chemie"],
  ["Lektion 3 – das Periodensystem", "/pages/faecher/chemie/03-periodensystem.html", "", "die Chemie"],
  ["🍽️ das Abendessen-Spiel", "/pages/faecher/ernaehrung/spiel-magen.html", "der Magen-Simulator, 4 Level", "die Ernährungswissenschaft"],
  ["🎬 der Film: Warum brennt es?", "/pages/faecher/ernaehrung/film-02-sodbrennen.html", "8 animierte Bilder", "die Ernährungswissenschaft"],
  ["Lektion 1 – die Nährstoffe", "/pages/faecher/ernaehrung/01-naehrstoffe.html", "Kohlenhydrate, Eiweiße, Fette", "die Ernährungswissenschaft"],
  ["Lektion 2 – der Magen und das Sodbrennen", "/pages/faecher/ernaehrung/02-magen-sodbrennen.html", "die Salzsäure, der pH-Wert, der Reflux", "die Ernährungswissenschaft"],
  ["Lektion 1 – das Zahnradgetriebe", "/pages/faecher/technik/01-zahnradgetriebe.html", "die Übersetzung, Aufgaben-Trainer, der Test", "die Technik"],
  ["🌌 der Himmel über Willich", "/pages/faecher/astronomie/himmel-willich.html", "Sternbilder finden, Sternschnuppen", "die Astronomie"],
  ["♈ der Tierkreis", "/pages/faecher/astronomie/tierkreis.html", "12 (13) Sternbilder, 🎂 Geburtstags-Rechner", "die Astronomie"],
  ["🔭 das Teleskop", "/pages/faecher/astronomie/teleskop.html", "die erste Beobachtung, die Vergrößerung", "die Astronomie"],
  ["☄️ die Rosetta-Mission", "/pages/faecher/astronomie/rosetta.html", "Landung auf einem Kometen, das Swing-by", "die Astronomie"],
  ["🗺️ das Erfinder-Quiz", "/pages/faecher/erfinder-quiz/index.html", "wer hat was wo erfunden", "die Fächer › für alle Fächer", "/pages/faecher/wegweiser/index.html"],
  // die Mathematik (seit 2026-12-19 vormittags)
  ["🧮 der Rechner: die quadratische Gleichung", "/pages/faecher/mathematik/quadratgleichung/index.html", "die pq-Formel, mit Training", "die Mathematik › die Sekundarstufe I › die Gleichungen", "/pages/faecher/mathematik-realschule/index.html"],
  ["💳 der Kreditrechner", "/pages/faecher/mathematik/finanzmathematik/kredit.html", "Rate, Zinsen, Tilgungsplan", "die Mathematik › die Finanzmathematik"],
  ["🐷 das Sparbuch", "/pages/faecher/mathematik/finanzmathematik/sparbuch.html", "Zinseszins, ansparen oder Kredit?", "die Mathematik › die Finanzmathematik"],
  ["🚗 die Autokosten – wann kaufen?", "/pages/faecher/mathematik/finanzmathematik/autokosten.html", "Wertverlust und Reparaturen", "die Mathematik › die Finanzmathematik"]
];

/* 2026-11-25: Keller geleert. Gelöscht (in der GitHub-Historie noch vorhanden): Bibliothek, Projekte,
   Store, Werkstatt/TagBook, Legacy-Portal, Talk Levels, alte Glossare, Generator-Übersicht.
   Videos aus der Bibliothek liegen jetzt in /portfolio/videos/.
   Nur versteckt (Datei bleibt): weitere Sprachpaare IT/ES/FR/TR (/pages/language_lab/sprachfuehrer_auswahl/),
   Informatik-Kurse (/pages/faecher/informatik/). */

/* 2026-11-26: der Privatbereich – ohne PIN (siehe /core/js/privat.js) werden private
   Etagen, Gruppen und Räume aus allen Menüs entfernt.
   RU: без PIN-кода приватные этажи/группы/комнаты убираются из всех меню. */
(function () {
  let offen = false;
  try { offen = localStorage.getItem("q_privat_v1") === "offen"; } catch (e) {}
  window.Q_PRIVAT = offen;
  if (offen) return;
  const istPrivat = (r) => r[3] === "privat";
  window.Q_ETAGEN = window.Q_ETAGEN
    .filter((e) => !e.privat)
    .map((e) => Object.assign({}, e, {
      gruppen: e.gruppen
        .filter((g) => !g.privat)
        .map((g) => Object.assign({}, g, {
          r: g.r.filter((r) => !istPrivat(r)).map((r) =>
            Array.isArray(r[4]) ? r.slice(0, 4).concat([r[4].filter((u) => !istPrivat(u))], r.slice(5)) : r)
        }))
        .filter((g) => g.r.length)
    }));
})();
