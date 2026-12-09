// ============================================================
// die Wortarten – gemeinsam für Glossar DE und Glossar EN · 2026-12-09 · Claude
// DE: Jedes Wort zeigt seine Wortart. Gleichbedeutende Namen als Erinnerung (= …).
// RU: Каждое слово показывает часть речи (die Wortart) + другие названия термина.
// Kürzel im Feld „wa“: n v adj adv pron praep konj num interj art (mehrere: "v n")
// ============================================================
window.WORTARTEN = {
  n:      { de: "das Nomen",       en: "noun",         ru: "существительное",   auch: "das Substantiv = das Hauptwort", farbe: "#0969da" },
  v:      { de: "das Verb",        en: "verb",         ru: "глагол",            auch: "das Zeitwort = das Tätigkeitswort", farbe: "#cf222e" },
  adj:    { de: "das Adjektiv",    en: "adjective",    ru: "прилагательное",    auch: "das Eigenschaftswort", farbe: "#1a7f37" },
  adv:    { de: "das Adverb",      en: "adverb",       ru: "наречие",           auch: "das Umstandswort", farbe: "#8250df" },
  pron:   { de: "das Pronomen",    en: "pronoun",      ru: "местоимение",       auch: "das Fürwort", farbe: "#bf3989" },
  praep:  { de: "die Präposition", en: "preposition",  ru: "предлог",           auch: "das Verhältniswort", farbe: "#9a6700" },
  konj:   { de: "die Konjunktion", en: "conjunction",  ru: "союз",              auch: "das Bindewort", farbe: "#bc4c00" },
  num:    { de: "das Numerale",    en: "numeral",      ru: "числительное",      auch: "das Zahlwort", farbe: "#57606a" },
  interj: { de: "die Interjektion",en: "interjection", ru: "междометие",        auch: "das Ausrufewort", farbe: "#6e7781" },
  art:    { de: "der Artikel",     en: "article",      ru: "артикль",           auch: "das Geschlechtswort = der Begleiter", farbe: "#57606a" }
};
// kleines Schild im Kopf / значок в строке
window.waSchild = function (wa, sprache) {
  return String(wa || "").split(/\s+/).filter(Boolean).map(function (k) {
    var x = window.WORTARTEN[k]; if (!x) return "";
    var txt = sprache === "en" ? x.en : x.de;
    return '<span class="wa-schild" style="display:inline-block;font:700 .72rem system-ui,sans-serif;padding:1px 8px;border-radius:999px;border:1px solid ' + x.farbe + ';color:' + x.farbe + ';white-space:nowrap" title="' + x.de + ' · ' + x.en + ' · ' + x.ru + '">' + txt + '</span>';
  }).join(" ");
};
// ausführliche Zeile im aufgeklappten Eintrag / подробная строка
window.waZeile = function (wa) {
  var t = String(wa || "").split(/\s+/).filter(Boolean).map(function (k) {
    var x = window.WORTARTEN[k]; if (!x) return "";
    return "<b>" + x.de + "</b> (engl. " + x.en + ", " + x.ru + ") <small style=\"opacity:.75\">= " + x.auch + "</small>";
  }).filter(Boolean);
  return t.length ? '<div style="margin:4px 0"><b>Wortart / часть речи:</b> ' + t.join(" · ") + "</div>" : "";
};
