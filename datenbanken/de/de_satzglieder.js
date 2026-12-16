// ============================================================
// DE: Satzglieder – gemeinsame Grundlage für Satzgenerator und Satzanalyse
// EN: Sentence constituents – shared base for generator and analysis
// RU: Члены предложения – общая основа для генератора и анализа
// ------------------------------------------------------------
// Enthält / contains / содержит:
//   DE_SATZGLIEDER      – Rollen, Fragen, Farben (Subjekt, Prädikat, ...)
//   DE_PERSONEN         – Personen-Nomen für Wer? / Wem? / Wen?
//   DE_ARTIKEL_TYPEN    – Artikelwörter (der, ein, mein, ...)
//   DE_VERB_VALENZ      – welche Ergänzungen ein Verb braucht
//   DE_SCHWACHE_NOMEN   – n-Deklination (den Kollegen, dem Kunden)
//   DE_PLURAL_NOMEN     – Nomen, die schon Plural sind (Schuhe)
//   DE_GRAMMATIK        – Funktionen: Artikel, Adjektiv-Endung, Nomengruppe
// ============================================================

const DE_SATZGLIEDER = {
  subj: { name: "Subjekt", frage: "Wer? / Was?", ru: "подлежащее", farbe: "#1f6feb", kasus: "Nominativ" },
  pred: { name: "Prädikat", frage: "Was tut …?", ru: "сказуемое", farbe: "#d1242f", kasus: "" },
  dat:  { name: "Dativobjekt", frage: "Wem?", ru: "дополнение (кому?)", farbe: "#1a7f37", kasus: "Dativ" },
  akk:  { name: "Akkusativobjekt", frage: "Wen? / Was?", ru: "дополнение (кого? что?)", farbe: "#e16f24", kasus: "Akkusativ" },
  zeit: { name: "Zeitangabe", frage: "Wann? / Wie oft?", ru: "обстоятельство времени", farbe: "#8250df", kasus: "" },
  art:  { name: "Art und Weise", frage: "Wie?", ru: "обстоятельство образа действия", farbe: "#0f8a8a", kasus: "" },
  ort:  { name: "Ortsangabe", frage: "Wo? / Wohin? / Woher?", ru: "обстоятельство места", farbe: "#9a6700", kasus: "" },
  neg:  { name: "Negation", frage: "", ru: "отрицание", farbe: "#57606a", kasus: "" },
  // 2026-11-18: nach sein / werden / bleiben (Er war Pilot.)
  pkv:  { name: "Prädikativ", frage: "Was? / Wie? (nach sein)", ru: "именная часть сказуемого", farbe: "#bf3989", kasus: "Nominativ" },
  // 2026-11-25: das Präpositionalobjekt (warten auf den Bus) und das Reflexivpronomen (sich freuen)
  pobj: { name: "Präpositionalobjekt", frage: "Worauf? Woran? Wofür? …", ru: "предложное дополнение", farbe: "#6639ba", kasus: "" },
  refl: { name: "Reflexivpronomen", frage: "(sich)", ru: "возвратное местоимение «себя / -ся»", farbe: "#8c959f", kasus: "Akkusativ" },
};

// ------------------------------------------------------------
// Personen (für Subjekt, Dativobjekt, Akkusativobjekt)
// gender: m / f / n / pl
// datPl: Dativ Plural (den Kindern); weak: n-Deklination
// ------------------------------------------------------------
const DE_PERSONEN = [
  { lemma: "Sohn", gender: "m" },
  { lemma: "Tochter", gender: "f" },
  { lemma: "Mann", gender: "m" },
  { lemma: "Frau", gender: "f" },
  { lemma: "Kind", gender: "n" },
  { lemma: "Enkel", gender: "m" },
  { lemma: "Enkelin", gender: "f" },
  { lemma: "Oma", gender: "f" },
  { lemma: "Opa", gender: "m" },
  { lemma: "Freund", gender: "m" },
  { lemma: "Freundin", gender: "f" },
  { lemma: "Lehrer", gender: "m" },
  { lemma: "Lehrerin", gender: "f" },
  { lemma: "Arzt", gender: "m" },
  { lemma: "Chef", gender: "m" },
  { lemma: "Kollege", gender: "m", weak: "Kollegen" },
  { lemma: "Nachbar", gender: "m", weak: "Nachbarn" },
  { lemma: "Kinder", gender: "pl", datPl: "Kindern" },
  { lemma: "Enkel", gender: "pl", datPl: "Enkeln", label: "Enkel (Plural)" },
  { lemma: "Freunde", gender: "pl", datPl: "Freunden" },
  { lemma: "Eltern", gender: "pl", datPl: "Eltern" },
];

// n-Deklination für Nomen aus DE_NOUNS
const DE_SCHWACHE_NOMEN = {
  Student: "Studenten",
  Kunde: "Kunden",
  Kollege: "Kollegen",
  Pilot: "Piloten", // 2026-11-18: des Piloten, dem Piloten, den Piloten
};

// Nomen in DE_NOUNS, die Plural sind
const DE_PLURAL_NOMEN = { Schuhe: "Schuhen" };

// Nomen in DE_NOUNS, die Personen sind (Frage „Wen?“ statt „Was?“)
const DE_PERSONEN_LEMMAS = [
  "Mann", "Frau", "Kind", "Freund", "Freundin", "Lehrer", "Lehrerin", "Student",
  "Studentin", "Arzt", "Ärztin", "Fahrer", "Fahrerin", "Verkäufer", "Verkäuferin",
  "Kunde", "Kundin", "Chef", "Chefin", "Kollege", "Kollegin", "Schauspieler",
  "Schauspielerin", "Sänger", "Sängerin", "Trainer", "Spieler", "Spielerin",
  "Pilot", "Pilotin", "Passagier", "Flugkapitän", "Vater", "Mutter",
];

// ------------------------------------------------------------
// Artikelwörter
// typ: def = bestimmter Artikel, ein = ein-Wort (ein, kein, mein …), none = ohne
// ------------------------------------------------------------
const DE_ARTIKEL_TYPEN = [
  { id: "def", label: "der / die / das", typ: "def" },
  { id: "ein", label: "ein / eine", typ: "ein", stamm: "ein" },
  { id: "mein", label: "mein", typ: "ein", stamm: "mein" },
  { id: "dein", label: "dein", typ: "ein", stamm: "dein" },
  { id: "sein", label: "sein", typ: "ein", stamm: "sein" },
  { id: "ihr", label: "ihr (её / их)", typ: "ein", stamm: "ihr" },
  { id: "unser", label: "unser", typ: "ein", stamm: "unser" },
  { id: "euer", label: "euer", typ: "ein", stamm: "euer" },
  { id: "Ihr", label: "Ihr (Höflichkeit)", typ: "ein", stamm: "Ihr" },
  { id: "none", label: "— ohne Artikel —", typ: "none" },
];

// ------------------------------------------------------------
// Valenz: welche Satzglieder ein Verb braucht
// akk/dat: "pflicht" | "optional" | false ; ort: "wohin" | "wo" | "woher"
// ------------------------------------------------------------
const DE_VERB_VALENZ = {
  // 2026-12-16: neue Verben
  waschen: { akk: "optional", dat: false }, kochen: { akk: "optional", dat: false }, lesen: { akk: "optional", dat: false },
  schreiben: { akk: "optional", dat: "optional" }, singen: { akk: "optional", dat: false }, schwimmen: { akk: false, dat: false, ort: "wohin" },
  sitzen: { akk: false, dat: false, ort: "wo" }, finden: { akk: "pflicht", dat: false }, verstehen: { akk: "optional", dat: false },
  vergessen: { akk: "optional", dat: false }, treffen: { akk: "pflicht", dat: false }, tragen: { akk: "pflicht", dat: false },
  rufen: { akk: "optional", dat: false }, schließen: { akk: "pflicht", dat: false }, ziehen: { akk: "optional", dat: false },
  werfen: { akk: "pflicht", dat: false }, springen: { akk: false, dat: false, ort: "wohin" }, gewinnen: { akk: "optional", dat: false },
  verlieren: { akk: "optional", dat: false }, kennen: { akk: "pflicht", dat: false }, rennen: { akk: false, dat: false, ort: "wohin" },
  lieben: { akk: "pflicht", dat: false }, suchen: { akk: "pflicht", dat: false }, zeigen: { akk: "pflicht", dat: "optional" },
  öffnen: { akk: "pflicht", dat: "optional" }, tanzen: { akk: false, dat: false }, reisen: { akk: false, dat: false, ort: "wohin" },
  rauchen: { akk: "optional", dat: false }, bauen: { akk: "optional", dat: false }, reparieren: { akk: "pflicht", dat: false },
  studieren: { akk: "optional", dat: false }, telefonieren: { akk: false, dat: false }, wünschen: { akk: "pflicht", dat: "optional" },
  malen: { akk: "optional", dat: false }, zählen: { akk: "optional", dat: false }, schicken: { akk: "pflicht", dat: "optional" },
  legen: { akk: "pflicht", dat: false, ort: "wohin" }, stellen: { akk: "pflicht", dat: false, ort: "wohin" }, hoffen: { akk: "optional", dat: false },
  leben: { akk: false, dat: false, ort: "wo" }, duschen: { akk: false, dat: false }, frühstücken: { akk: "optional", dat: false },
  erklären: { akk: "pflicht", dat: "optional" }, bestellen: { akk: "pflicht", dat: "optional" }, versuchen: { akk: "optional", dat: false },
  verdienen: { akk: "optional", dat: false }, benutzen: { akk: "pflicht", dat: false },
  gehen: { akk: false, dat: false, ort: "wohin" },
  kommen: { akk: false, dat: false, ort: "woher" },
  fahren: { akk: "optional", dat: false, ort: "wohin" },
  laufen: { akk: false, dat: false, ort: "wohin" },
  bleiben: { akk: false, dat: false, ort: "wo" },
  steigen: { akk: false, dat: false, ort: "wohin" },
  machen: { akk: "pflicht", dat: false },
  arbeiten: { akk: false, dat: false },
  lernen: { akk: "optional", dat: false },
  spielen: { akk: "optional", dat: false },
  essen: { akk: "optional", dat: false },
  trinken: { akk: "optional", dat: false },
  schlafen: { akk: false, dat: false },
  kaufen: { akk: "pflicht", dat: "optional" },
  bezahlen: { akk: "pflicht", dat: "optional" },
  verkaufen: { akk: "pflicht", dat: "optional" },
  geben: { akk: "pflicht", dat: "pflicht" },
  nehmen: { akk: "pflicht", dat: false },
  bringen: { akk: "pflicht", dat: "optional" },
  holen: { akk: "pflicht", dat: "optional" },
  sagen: { akk: "optional", dat: "optional" },
  sprechen: { akk: false, dat: false },
  hören: { akk: "optional", dat: false },
  sehen: { akk: "optional", dat: false },
  fragen: { akk: "optional", dat: false },
  denken: { akk: false, dat: false },
  glauben: { akk: "optional", dat: "optional" },
  fühlen: { akk: "optional", dat: false },
  wissen: { akk: "optional", dat: false },
  helfen: { akk: false, dat: "pflicht" },
  brauchen: { akk: "pflicht", dat: false },
  beginnen: { akk: "optional", dat: false },
  enden: { akk: false, dat: false },
  warten: { akk: false, dat: false },
  wohnen: { akk: false, dat: false, ort: "wo" },
  putzen: { akk: "pflicht", dat: false },
  scheinen: { akk: false, dat: false },
  blühen: { akk: false, dat: false },
  wachsen: { akk: false, dat: false },
  fliegen: { akk: false, dat: false, ort: "wohin" },
  fallen: { akk: false, dat: false, ort: "wohin" },
  liegen: { akk: false, dat: false, ort: "wo" },
  stehen: { akk: false, dat: false, ort: "wo" },
  leuchten: { akk: false, dat: false },
  // 2026-11-18: Kopulaverben (das Kopulaverb) – statt Objekt das Prädikativ
  sein: { akk: false, dat: false, pkv: true },
  werden: { akk: false, dat: false, pkv: true },
  // 2026-11-25: Verben mit fester Präposition (das Präpositionalobjekt kommt aus de_verb_praeposition.js)
  freuen: { akk: false, dat: false }, interessieren: { akk: false, dat: false }, kümmern: { akk: false, dat: false },
  erinnern: { akk: false, dat: false }, ärgern: { akk: false, dat: false }, verlassen: { akk: false, dat: false },
  gewöhnen: { akk: false, dat: false }, vorbereiten: { akk: false, dat: false }, entscheiden: { akk: false, dat: false },
  beschweren: { akk: false, dat: false }, bedanken: { akk: false, dat: false }, bewerben: { akk: false, dat: false },
  verabschieden: { akk: false, dat: false }, beschäftigen: { akk: false, dat: false },
  bitten: { akk: "optional", dat: false }, achten: { akk: false, dat: false }, aufpassen: { akk: false, dat: false },
  lachen: { akk: false, dat: false }, antworten: { akk: false, dat: "optional" }, teilnehmen: { akk: false, dat: false },
  träumen: { akk: false, dat: false }, anfangen: { akk: "optional", dat: false }, aufhören: { akk: false, dat: false },
  erzählen: { akk: "optional", dat: "optional" }, einladen: { akk: "pflicht", dat: false }, abhängen: { akk: false, dat: false },
  gratulieren: { akk: false, dat: "pflicht" }, gehören: { akk: false, dat: "optional" },
  // Verben OHNE Präposition – die russische Falle (danken + Dativ, anrufen + Akkusativ)
  danken: { akk: false, dat: "pflicht" }, folgen: { akk: false, dat: "pflicht" }, gefallen: { akk: false, dat: "pflicht" },
  besuchen: { akk: "pflicht", dat: false }, heiraten: { akk: "pflicht", dat: false }, anrufen: { akk: "pflicht", dat: false },
};

// Bewegungsverben: Perfekt mit „sein“ – aber mit Akkusativobjekt „haben“
// (Ich bin nach Hause gefahren. / Ich habe das Auto gefahren.)
const DE_SEIN_ZU_HABEN_MIT_AKK = ["fahren"];

// ------------------------------------------------------------
// Grammatik-Funktionen
// ------------------------------------------------------------
const DE_GRAMMATIK = (() => {
  const DEF = {
    nom: { m: "der", f: "die", n: "das", pl: "die" },
    akk: { m: "den", f: "die", n: "das", pl: "die" },
    dat: { m: "dem", f: "der", n: "dem", pl: "den" },
    gen: { m: "des", f: "der", n: "des", pl: "der" }, // 2026-11-18: der Genitiv
  };
  const EIN_END = {
    nom: { m: "", f: "e", n: "", pl: "e" },
    akk: { m: "en", f: "e", n: "", pl: "e" },
    dat: { m: "em", f: "er", n: "em", pl: "en" },
    gen: { m: "es", f: "er", n: "es", pl: "er" },
  };
  // Adjektiv-Endungen
  const ADJ_SCHWACH = { // nach der/die/das
    nom: { m: "e", f: "e", n: "e", pl: "en" },
    akk: { m: "en", f: "e", n: "e", pl: "en" },
    dat: { m: "en", f: "en", n: "en", pl: "en" },
    gen: { m: "en", f: "en", n: "en", pl: "en" },
  };
  const ADJ_GEMISCHT = { // nach ein/kein/mein
    nom: { m: "er", f: "e", n: "es", pl: "en" },
    akk: { m: "en", f: "e", n: "es", pl: "en" },
    dat: { m: "en", f: "en", n: "en", pl: "en" },
    gen: { m: "en", f: "en", n: "en", pl: "en" },
  };
  const ADJ_STARK = { // ohne Artikel
    nom: { m: "er", f: "e", n: "es", pl: "e" },
    akk: { m: "en", f: "e", n: "es", pl: "e" },
    dat: { m: "em", f: "er", n: "em", pl: "en" },
    gen: { m: "en", f: "er", n: "en", pl: "er" },
  };

  // Artikelwort bilden. Rückgabe "" wenn kein Artikel.
  function artikel(art, gender, kasus) {
    if (!art || art.typ === "none") return "";
    if (art.typ === "def") return DEF[kasus][gender];
    if (art.stamm === "ein" && gender === "pl") return ""; // ein → Plural ohne Artikel
    const end = EIN_END[kasus][gender];
    let stamm = art.stamm;
    if (stamm === "euer" && end) stamm = "eur"; // eure, eurem
    return stamm + end;
  }

  function adjektivForm(base, art, gender, kasus) {
    if (!base) return "";
    const artWort = artikel(art, gender, kasus);
    let tabelle;
    if (art && art.typ === "def") tabelle = ADJ_SCHWACH;
    else if (artWort) tabelle = ADJ_GEMISCHT;
    else tabelle = ADJ_STARK;
    let stamm = base;
    const end = tabelle[kasus][gender];
    if (stamm.endsWith("e")) stamm = stamm.slice(0, -1); // leise → leis-e
    else if (/[^aeiouäöü]el$/.test(stamm)) stamm = stamm.slice(0, -2) + "l"; // dunkel → dunkl-
    else if (/(au|eu)er$/.test(stamm)) stamm = stamm.slice(0, -2) + "r"; // teuer → teur-
    return stamm + end;
  }

  // nomen: { lemma, gender, weak?, datPl? }
  function nomenForm(nomen, kasus) {
    if (nomen.gender === "pl") return kasus === "dat" ? nomen.datPl || nomen.lemma : nomen.lemma;
    if (nomen.weak && kasus !== "nom") return nomen.weak;
    // 2026-11-18: Genitiv – Maskulinum/Neutrum bekommen -s bzw. -es (des Vaters, des Hauses)
    if (kasus === "gen" && (nomen.gender === "m" || nomen.gender === "n")) return genitivNomen(nomen.lemma);
    return nomen.lemma;
  }
  function genitivNomen(lemma) {
    if (/(s|ß|x|z|sch)$/.test(lemma)) return lemma + "es"; // das Haus → des Hauses, der Fuß → des Fußes
    return lemma + "s"; // der Vater → des Vaters, das Flugzeug → des Flugzeugs
  }

  // Ganze Nomengruppe: Artikel + Adjektiv + Nomen
  function nomengruppe(nomen, art, adjBase, kasus) {
    const teile = [artikel(art, nomen.gender, kasus), adjektivForm(adjBase, art, nomen.gender, kasus), nomenForm(nomen, kasus)];
    return teile.filter(Boolean).join(" ");
  }

  return { artikel, adjektivForm, nomenForm, nomengruppe, genitivNomen };
})();

if (typeof window !== "undefined") {
  Object.assign(window, {
    DE_SATZGLIEDER, DE_PERSONEN, DE_SCHWACHE_NOMEN, DE_PLURAL_NOMEN, DE_PERSONEN_LEMMAS,
    DE_ARTIKEL_TYPEN, DE_VERB_VALENZ, DE_SEIN_ZU_HABEN_MIT_AKK, DE_GRAMMATIK,
  });
}
if (typeof module !== "undefined") {
  module.exports = {
    DE_SATZGLIEDER, DE_PERSONEN, DE_SCHWACHE_NOMEN, DE_PLURAL_NOMEN, DE_PERSONEN_LEMMAS,
    DE_ARTIKEL_TYPEN, DE_VERB_VALENZ, DE_SEIN_ZU_HABEN_MIT_AKK, DE_GRAMMATIK,
  };
}
