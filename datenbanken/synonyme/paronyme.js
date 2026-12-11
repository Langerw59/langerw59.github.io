// ============================================================
// Die Paronyme – ähnlich, aber anders (≈) – Daten für das Synonym-Spiel
// 2026-12-11 · angelegt mit Claude
// DE: Wörter, die man leicht verwechselt (weather / water, little / letter …).
//     Jede Gruppe hat 2–3 Wörter; zu jedem Wort die Bedeutung, ein Beispielsatz
//     und die Eselsbrücke (die Merkhilfe).
// RU: Паронимы – похожие слова, которые легко спутать. К каждому слову –
//     значение, пример и «Eselsbrücke» (подсказка для памяти).
// Felder:
//   st  – die Stufe: 1 = leicht · 2 = schwerer
//   woerter – die Wörter der Gruppe:
//      w    – das Wort (so muss es geschrieben werden)
//      bed  – die Bedeutung auf Deutsch (Substantive mit Artikel)
//      ru   – Übersetzung (Hilfe 💡)
//      bsp  – Beispielsatz; das Wort steht zwischen *Sternchen*
//      esel – die Eselsbrücke
//   hin – Hinweis zur ganzen Gruppe (optional)
// Neue Paare: im Chat «в паронимы».
// ============================================================
window.PARONYME = {
 en: [
  { st: 1, woerter: [
    { w: "weather", bed: "das Wetter", ru: "погода", bsp: "The *weather* is nice today.",
      esel: "das WEtter → WEather · in w-EAT-her steckt eat: bei schönem Wetter essen wir draußen" },
    { w: "water", bed: "das Wasser", ru: "вода", bsp: "Can I have a glass of *water*?",
      esel: "das WAsser → WAter" } ],
    hin: "Beide Wörter sind mit dem Deutschen verwandt: das Wetter → weather, das Wasser → water. Achte auf den zweiten Buchstaben: We… / Wa…" },

  { st: 1, woerter: [
    { w: "little", bed: "klein, wenig", ru: "маленький, немного", bsp: "I have a *little* time.",
      esel: "das i ist der kleinste Buchstabe → l-I-ttle = klein · am Ende -le wie apple, table" },
    { w: "letter", bed: "der Brief; der Buchstabe", ru: "письмо; буква", bsp: "I wrote a *letter* to my son.",
      esel: "wie deutsch die Letter (der Drucktyp, die Lettern) → l-E-tter · am Ende -er" } ],
    hin: "Beide haben das Doppel-T (TT)! Der Unterschied: little mit i und -le, letter mit e und -er." },

  { st: 1, woerter: [
    { w: "were", bed: "waren, wart (to be im Präteritum)", ru: "были", bsp: "We *were* at home yesterday.",
      esel: "were ≈ deutsch waren – es geht um die Vergangenheit" },
    { w: "where", bed: "wo, wohin (das Fragewort)", ru: "где, куда", bsp: "*Where* is the station?",
      esel: "in wh-ERE steckt here (hier) → die Frage nach dem Ort · Fragewörter mit wh: what, why, when" },
    { w: "we're", bed: "wir sind (= we are)", ru: "мы (есть)", bsp: "*We're* very tired.",
      esel: "der Apostroph (') ersetzt das a: we are → we're" } ],
    hin: "were [wɜː] · where [weə] · we're [wɪə] – drei ähnliche Wörter, drei verschiedene Bedeutungen." },

  { st: 1, woerter: [
    { w: "there", bed: "da, dort", ru: "там", bsp: "The book is over *there*.",
      esel: "in t-HERE steckt here (hier) → ein Ort, wie where und here" },
    { w: "their", bed: "ihr, ihre (gehört ihnen)", ru: "их", bsp: "*Their* car is red.",
      esel: "in the-I-r steckt I (ich) → es gehört jemandem (der Besitz)" },
    { w: "they're", bed: "sie sind (= they are)", ru: "они (есть)", bsp: "*They're* my friends.",
      esel: "der Apostroph (') ersetzt das a: they are → they're" } ],
    hin: "Alle drei klingen gleich [ðeə] – das sind die Homophone (gleicher Klang)." },

  { st: 1, woerter: [
    { w: "know", bed: "wissen, kennen", ru: "знать", bsp: "I *know* the answer.",
      esel: "das k ist stumm wie in knife, knee – im Deutschen hört man es noch: das Knie, kennen" },
    { w: "no", bed: "nein, kein", ru: "нет", bsp: "I have *no* time.",
      esel: "no – kurz und klar wie nein" } ],
    hin: "Beide klingen gleich [nəʊ] (die Homophone)." },

  { st: 1, woerter: [
    { w: "buy", bed: "kaufen", ru: "покупать", bsp: "I want to *buy* bread.",
      esel: "kaUfen hat ein u → bUy" },
    { w: "by", bed: "von, bei, mit (by car = mit dem Auto)", ru: "у, около; на (машине)", bsp: "We go *by* car.",
      esel: "by – kurz wie bei" } ],
    hin: "Beide klingen gleich [baɪ] (die Homophone)." },

  { st: 1, woerter: [
    { w: "hear", bed: "hören", ru: "слышать", bsp: "I can *hear* the music.",
      esel: "in h-EAR steckt ear (das Ohr) → hören" },
    { w: "here", bed: "hier", ru: "здесь", bsp: "Come *here*, please.",
      esel: "here ≈ hier · steckt auch in there und where (die Orte)" } ],
    hin: "Beide klingen gleich [hɪə] (die Homophone)." },

  { st: 1, woerter: [
    { w: "then", bed: "dann, damals (die Zeit)", ru: "тогда, потом", bsp: "First we eat, *then* we go.",
      esel: "th-E-n wie d-E-nn / dann → die Zeit" },
    { w: "than", bed: "als (beim Vergleich)", ru: "чем", bsp: "My car is older *than* yours.",
      esel: "th-A-n: A wie Abgleich, der Vergleich → bigger than = größer als" } ] },

  { st: 2, woerter: [
    { w: "quiet", bed: "leise, ruhig", ru: "тихий, спокойный", bsp: "Please be *quiet*.",
      esel: "quiet [ˈkwaɪət] hat zwei Silben: qui-et" },
    { w: "quite", bed: "ziemlich, ganz", ru: "довольно, вполне", bsp: "It is *quite* cold today.",
      esel: "quite [kwaɪt] hat eine Silbe – das e am Ende ist stumm wie bei white, write" } ] },

  { st: 2, woerter: [
    { w: "write", bed: "schreiben", ru: "писать", bsp: "Please *write* your name.",
      esel: "das w vorne ist stumm wie bei wrong, wrist" },
    { w: "right", bed: "richtig; rechts", ru: "правильный; направо", bsp: "Your answer is *right*.",
      esel: "right ≈ recht, richtig · deutsches ch → englisches gh: das Licht → light, die Nacht → night" } ],
    hin: "Beide klingen gleich [raɪt] (die Homophone)." },

  { st: 2, woerter: [
    { w: "its", bed: "sein, ihr (der Besitz)", ru: "его, её (принадлежность)", bsp: "The dog wants *its* food.",
      esel: "der Besitz ohne Apostroph – wie his, hers, ours" },
    { w: "it's", bed: "es ist (= it is)", ru: "это есть, (оно) есть", bsp: "*It's* eight o'clock.",
      esel: "der Apostroph (') ersetzt das i: it is → it's" } ] },

  { st: 2, woerter: [
    { w: "weather", bed: "das Wetter", ru: "погода", bsp: "The *weather* is cold.",
      esel: "das WEtter → WEather · w-EAT-her" },
    { w: "whether", bed: "ob (die Konjunktion)", ru: "ли", bsp: "I don't know *whether* he is at home.",
      esel: "wh- wie bei den Fragewörtern (what, where) – ob ist auch eine Frage" } ],
    hin: "Beide klingen gleich [ˈweðə] (die Homophone)." },

  { st: 2, woerter: [
    { w: "to", bed: "zu, nach", ru: "к, в", bsp: "I go *to* work.",
      esel: "to – das kurze Wörtchen der Richtung" },
    { w: "too", bed: "auch; zu (zu viel)", ru: "тоже; слишком", bsp: "It is *too* cold.",
      esel: "too hat ein o zu viel → zu viel!" },
    { w: "two", bed: "zwei", ru: "два", bsp: "I have *two* cats.",
      esel: "das w wie in twelve, twenty, twin – zwei, zwölf, zwanzig, der Zwilling" } ],
    hin: "Alle drei klingen gleich [tuː] (die Homophone)." },

  { st: 2, woerter: [
    { w: "lose", bed: "verlieren", ru: "терять", bsp: "Don't *lose* your key.",
      esel: "lose [luːz] hat ein o weniger – wer verliert, hat eins verloren!" },
    { w: "loose", bed: "locker, lose", ru: "свободный, расшатанный", bsp: "The screw is *loose*.",
      esel: "loose [luːs] mit oo – die Schraube ist locker" } ] }
 ],

 de: [
  { st: 1, woerter: [
    { w: "das", bed: "der Artikel / das Pronomen", ru: "артикль; это, который", bsp: "Ich kaufe *das* Auto.",
      esel: "Kann man „dieses“ oder „welches“ einsetzen? → das" },
    { w: "dass", bed: "die Konjunktion (Nebensatz)", ru: "что (союз)", bsp: "Ich weiß, *dass* er kommt.",
      esel: "kein „dieses/welches“ möglich → dass; danach kommt ein Nebensatz mit dem Verb am Ende" } ] },

  { st: 1, woerter: [
    { w: "seit", bed: "seit (die Zeit)", ru: "с (какого-то времени)", bsp: "Ich wohne *seit* 30 Jahren in Deutschland.",
      esel: "seiT mit t wie die Zeit" },
    { w: "seid", bed: "ihr seid (das Verb sein)", ru: "(вы) есть", bsp: "Ihr *seid* sehr nett.",
      esel: "ihr seiD – mit d; ihr seid da" } ],
    hin: "Beide klingen gleich (die Homophone)." },

  { st: 1, woerter: [
    { w: "Stadt", bed: "die Stadt", ru: "город", bsp: "Krefeld ist eine große *Stadt*.",
      esel: "die Stadt – das Nomen: groß und mit dt" },
    { w: "statt", bed: "statt, anstatt (die Präposition)", ru: "вместо", bsp: "Ich trinke Tee *statt* Kaffee.",
      esel: "statt = anstatt: klein und mit tt" } ],
    hin: "Beide klingen gleich – achte auf die Groß-/Kleinschreibung!" },

  { st: 1, woerter: [
    { w: "Mann", bed: "der Mann", ru: "мужчина", bsp: "Der *Mann* liest die Zeitung.",
      esel: "der Mann – das Nomen: groß und mit nn" },
    { w: "man", bed: "man (das Pronomen: jemand, alle)", ru: "(неопределённо-личное: «говорят»)", bsp: "Hier darf *man* nicht rauchen.",
      esel: "man = jemand, alle (man sagt …): klein, ein n" } ] },

  { st: 1, woerter: [
    { w: "wenn", bed: "wenn (die Konjunktion: die Bedingung, die Zeit)", ru: "если, когда", bsp: "Ich komme, *wenn* ich Zeit habe.",
      esel: "wenn – die Konjunktion mit nn, danach das Verb am Ende" },
    { w: "wen", bed: "wen (wer im Akkusativ)", ru: "кого", bsp: "Für *wen* ist das Geschenk?",
      esel: "wer → wen (der Akkusativ), wie der → den" } ] },

  { st: 1, woerter: [
    { w: "Ende", bed: "das Ende", ru: "конец", bsp: "Der Film ist zu *Ende*.",
      esel: "das EnDe – d wie danach nichts mehr" },
    { w: "Ente", bed: "die Ente", ru: "утка", bsp: "Die *Ente* schwimmt im Teich.",
      esel: "die EnTe – t wie der Teich" } ] },

  { st: 2, woerter: [
    { w: "wieder", bed: "wieder (noch einmal)", ru: "снова", bsp: "Komm bald *wieder*.",
      esel: "wIEder mit ie = noch einmal (wiederholen, das Wiedersehen)" },
    { w: "wider", bed: "wider (gegen)", ru: "против", bsp: "Er handelt *wider* besseres Wissen.",
      esel: "wider = gegen: der Widerstand (das Ohm!), widersprechen" } ] },

  { st: 2, woerter: [
    { w: "den", bed: "den (der Artikel im Akkusativ)", ru: "артикль (винительный падеж)", bsp: "Ich sehe *den* Hund.",
      esel: "der → den (der Akkusativ), ein n" },
    { w: "denn", bed: "denn (die Konjunktion: der Grund)", ru: "потому что; же", bsp: "Ich bleibe zu Hause, *denn* es regnet.",
      esel: "denn = weil (der Grund), mit nn" } ] },

  { st: 2, woerter: [
    { w: "viel", bed: "viel", ru: "много", bsp: "Ich habe *viel* Zeit.",
      esel: "viel – mit v wie vielleicht, vier" },
    { w: "fiel", bed: "fiel (fallen im Präteritum)", ru: "упал(а)", bsp: "Das Glas *fiel* auf den Boden.",
      esel: "fiel kommt von fallen → f" } ],
    hin: "Beide klingen gleich (die Homophone)." },

  { st: 2, woerter: [
    { w: "Lied", bed: "das Lied", ru: "песня", bsp: "Wir singen ein *Lied*.",
      esel: "das LIEd mit ie – lang gesungen" },
    { w: "Lid", bed: "das Lid (das Augenlid)", ru: "веко", bsp: "Das *Lid* schützt das Auge.",
      esel: "das Lid – kurz wie ein Wimpernschlag" } ],
    hin: "Beide klingen gleich (die Homophone)." }
 ]
};
