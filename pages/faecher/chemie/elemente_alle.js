// ============================================================
// Chemie – ALLE 118 Elemente (2026-12-03, mit Claude) – für den Atom-Baukasten (Lektion 2)
// 1–20 kommen ausführlich aus elemente.js, 21–118 kurz aus der Tabelle unten.
// Die Schalen werden aus der echten Elektronenkonfiguration berechnet
// (Reihenfolge 1s 2s 2p 3s 3p 4s 3d …, mit den bekannten Ausnahmen wie Cr, Cu, Pd, Au).
// RU: все 118 элементов; слои считаются по настоящей электронной конфигурации.
// ============================================================
(function () {
  // z|Symbol|Name|по-русски|Massenzahl (häufigstes/stabilstes Isotop)|Art|kurze Info
  const T = `21|Sc|Scandium|скандий|45|Ü|
22|Ti|Titan|титан|48|Ü|leicht und fest: Flugzeuge, Hüftgelenke
23|V|Vanadium|ванадий|51|Ü|
24|Cr|Chrom|хром|52|Ü|glänzt an Armaturen; Ausnahme: 2 – 8 – 13 – 1
25|Mn|Mangan|марганец|55|Ü|
26|Fe|Eisen|железо|56|Ü|der Stahl; im Blut (das Hämoglobin)
27|Co|Cobalt|кобальт|59|Ü|blaue Farbe; im Akku
28|Ni|Nickel|никель|58|Ü|in Münzen, Edelstahl
29|Cu|Kupfer|медь|63|Ü|das Kabel! 1 Außenelektron → bester billiger Leiter; 2 – 8 – 18 – 1
30|Zn|Zink|цинк|64|Ü|verzinkter Stahl rostet nicht
31|Ga|Gallium|галлий|69|M|schmilzt in der Hand (30 °C); LEDs
32|Ge|Germanium|германий|74|H|nach Deutschland benannt; die ersten Transistoren
33|As|Arsen|мышьяк|75|H|sehr giftig
34|Se|Selen|селен|80|N|
35|Br|Brom|бром|79|N|flüssig, braun, stinkt
36|Kr|Krypton|криптон|84|E|
37|Rb|Rubidium|рубидий|85|M|
38|Sr|Strontium|стронций|88|M|rot im Feuerwerk
39|Y|Yttrium|иттрий|89|Ü|nach dem Dorf Ytterby (Schweden)
40|Zr|Zirconium|цирконий|90|Ü|
41|Nb|Niob|ниобий|93|Ü|
42|Mo|Molybdän|молибден|98|Ü|
43|Tc|Technetium|технеций|98|Ü|das erste künstliche Element; radioaktiv
44|Ru|Ruthenium|рутений|102|Ü|lat. Ruthenia = Russland
45|Rh|Rhodium|родий|103|Ü|
46|Pd|Palladium|палладий|106|Ü|im Katalysator des Autos
47|Ag|Silber|серебро|107|Ü|leitet Strom am allerbesten
48|Cd|Cadmium|кадмий|114|Ü|giftig
49|In|Indium|индий|115|M|im Touchscreen
50|Sn|Zinn|олово|120|M|das Lötzinn!
51|Sb|Antimon|сурьма|121|H|
52|Te|Tellur|теллур|130|H|
53|I|Iod|иод|127|N|die Schilddrüse braucht es; das Jodsalz
54|Xe|Xenon|ксенон|132|E|im Xenon-Scheinwerfer
55|Cs|Caesium|цезий|133|M|die Atomuhr
56|Ba|Barium|барий|138|M|grün im Feuerwerk
57|La|Lanthan|лантан|139|L|
58|Ce|Cer|церий|140|L|der Feuerstein im Feuerzeug
59|Pr|Praseodym|празеодим|141|L|
60|Nd|Neodym|неодим|142|L|die stärksten Magnete
61|Pm|Promethium|прометий|145|L|radioaktiv
62|Sm|Samarium|самарий|152|L|
63|Eu|Europium|европий|153|L|leuchtet in Euro-Scheinen
64|Gd|Gadolinium|гадолиний|158|L|im MRT
65|Tb|Terbium|тербий|159|L|
66|Dy|Dysprosium|диспрозий|164|L|
67|Ho|Holmium|гольмий|165|L|
68|Er|Erbium|эрбий|166|L|
69|Tm|Thulium|тулий|169|L|
70|Yb|Ytterbium|иттербий|174|L|
71|Lu|Lutetium|лютеций|175|L|
72|Hf|Hafnium|гафний|180|Ü|
73|Ta|Tantal|тантал|181|Ü|im Kondensator (der Tantal-Elko)
74|W|Wolfram|вольфрам|184|Ü|der Glühfaden der Glühbirne
75|Re|Rhenium|рений|187|Ü|
76|Os|Osmium|осмий|192|Ü|das schwerste Element (die Dichte)
77|Ir|Iridium|иридий|193|Ü|
78|Pt|Platin|платина|195|Ü|
79|Au|Gold|золото|197|Ü|rostet nie; 2 – 8 – 18 – 32 – 18 – 1
80|Hg|Quecksilber|ртуть|202|Ü|das einzige flüssige Metall
81|Tl|Thallium|таллий|205|M|giftig
82|Pb|Blei|свинец|208|M|die Autobatterie (der Bleiakku)
83|Bi|Bismut|висмут|209|M|
84|Po|Polonium|полоний|209|M|nach Polen benannt (Marie Curie); radioaktiv
85|At|Astat|астат|210|H|radioaktiv
86|Rn|Radon|радон|222|E|radioaktives Gas aus dem Boden
87|Fr|Francium|франций|223|M|radioaktiv
88|Ra|Radium|радий|226|M|von Marie Curie entdeckt; radioaktiv
89|Ac|Actinium|актиний|227|A|radioaktiv
90|Th|Thorium|торий|232|A|radioaktiv
91|Pa|Protactinium|протактиний|231|A|radioaktiv
92|U|Uran|уран|238|A|der Brennstoff im Kernkraftwerk
93|Np|Neptunium|нептуний|237|A|künstlich
94|Pu|Plutonium|плутоний|244|A|künstlich
95|Am|Americium|америций|243|A|im Rauchmelder
96|Cm|Curium|кюрий|247|A|nach Marie und Pierre Curie
97|Bk|Berkelium|берклий|247|A|künstlich
98|Cf|Californium|калифорний|251|A|künstlich
99|Es|Einsteinium|эйнштейний|252|A|nach Albert Einstein
100|Fm|Fermium|фермий|257|A|künstlich
101|Md|Mendelevium|менделевий|258|A|nach Dmitri Mendelejew – dem Vater des Periodensystems!
102|No|Nobelium|нобелий|259|A|nach Alfred Nobel
103|Lr|Lawrencium|лоуренсий|266|A|künstlich
104|Rf|Rutherfordium|резерфордий|267|Ü|künstlich
105|Db|Dubnium|дубний|268|Ü|nach Dubna bei Moskau
106|Sg|Seaborgium|сиборгий|269|Ü|künstlich
107|Bh|Bohrium|борий|270|Ü|nach Niels Bohr (das Schalenmodell!)
108|Hs|Hassium|хассий|277|Ü|nach Hessen (lat. Hassia)
109|Mt|Meitnerium|мейтнерий|278|Ü|nach Lise Meitner
110|Ds|Darmstadtium|дармштадтий|281|Ü|in Darmstadt hergestellt
111|Rg|Roentgenium|рентгений|282|Ü|nach Wilhelm Conrad Röntgen
112|Cn|Copernicium|коперниций|285|Ü|nach Kopernikus
113|Nh|Nihonium|нихоний|286|M|Nihon = Japan
114|Fl|Flerovium|флеровий|289|M|nach Georgi Fljorow (Dubna)
115|Mc|Moscovium|московий|290|M|nach Moskau
116|Lv|Livermorium|ливерморий|293|M|künstlich
117|Ts|Tenness|теннессин|294|H|künstlich
118|Og|Oganesson|оганесон|294|E|nach Juri Oganessjan; das schwerste bekannte Element`;
  const ART = { "Ü": "Übergangsmetall", M: "Metall", H: "Halbmetall", N: "Nichtmetall", E: "Edelgas", L: "Lanthanoid (die Seltenen Erden)", A: "Actinoid (radioaktiv)" };
  const alle = (window.CHEMIE_ELEMENTE || []).slice(0, 20);
  T.split("\n").forEach((zeile) => {
    const [z, s, name, ru, a, art, info] = zeile.split("|");
    alle.push({ z: +z, s, n: "das " + name, ru, a: +a, art: ART[art] || art, lat: "", info: info || "" });
  });
  window.CHEMIE_ALLE = alle;

  // ---- die Schalen aus der Elektronenkonfiguration ----
  const ORDNUNG = ["1s","2s","2p","3s","3p","4s","3d","4p","5s","4d","5p","6s","4f","5d","6p","7s","5f","6d","7p"];
  const PLATZ = { s: 2, p: 6, d: 10, f: 14 };
  // Ausnahmen: [von, nach, Anzahl Elektronen]
  const AUS = { 24:[["4s","3d",1]], 29:[["4s","3d",1]], 41:[["5s","4d",1]], 42:[["5s","4d",1]], 44:[["5s","4d",1]],
    45:[["5s","4d",1]], 46:[["5s","4d",2]], 47:[["5s","4d",1]], 57:[["4f","5d",1]], 58:[["4f","5d",1]], 64:[["4f","5d",1]],
    78:[["6s","5d",1]], 79:[["6s","5d",1]], 89:[["5f","6d",1]], 90:[["5f","6d",2]], 91:[["5f","6d",1]], 92:[["5f","6d",1]],
    93:[["5f","6d",1]], 96:[["5f","6d",1]], 103:[["6d","7p",1]] };
  window.chemieKonfiguration = function (z) {
    const k = {}; let rest = z;
    for (const o of ORDNUNG) { if (rest <= 0) break; const n = Math.min(PLATZ[o[1]], rest); k[o] = n; rest -= n; }
    (AUS[z] || []).forEach(([von, nach, n]) => { k[von] = (k[von] || 0) - n; k[nach] = (k[nach] || 0) + n; });
    return k;
  };
  window.chemieSchalenAlle = function (z) {
    const k = window.chemieKonfiguration(z), s = [];
    Object.keys(k).forEach((o) => { const n = +o[0]; s[n - 1] = (s[n - 1] || 0) + k[o]; });
    return Array.from(s, (x) => x || 0).filter((x, i, a) => x > 0 || i < a.length - 1);
  };
})();

// ============================================================
// 2026-12-03: die Familie (Kategorie) jedes Elements – für den Atom-Baukasten
// RU: к какой категории/семейству относится элемент
// ============================================================
(function () {
  const ENDE = [2, 10, 18, 36, 54, 86, 118];
  const KAT = {
    alkali:   { t: "das Alkalimetall", pl: "die Alkalimetalle", ru: "щелочной металл", f: "#f4a261", e: "Мягкий металл, режется ножом, бурно реагирует с водой. 1 внешний электрон – очень хочет его отдать." },
    erdalk:   { t: "das Erdalkalimetall", pl: "die Erdalkalimetalle", ru: "щёлочноземельный металл", f: "#e9c46a", e: "2 внешних электрона. Встречается в камнях, известняке, костях (кальций, магний)." },
    ueberg:   { t: "das Übergangsmetall", pl: "die Übergangsmetalle (die Nebengruppen)", ru: "переходный металл (побочная подгруппа)", f: "#8ab6d6", e: "Твёрдые блестящие металлы, хорошо проводят ток. У них заполняется не внешний, а предпоследний слой – поэтому снаружи почти всегда 1–2 электрона." },
    lanth:    { t: "das Lanthanoid", pl: "die Lanthanoide (die Seltenen Erden)", ru: "лантаноид (редкоземельный металл)", f: "#c9a0dc", e: "15 очень похожих металлов: заполняется глубокий слой N. Нужны для магнитов, экранов, лазеров." },
    actin:    { t: "das Actinoid", pl: "die Actinoide", ru: "актиноид", f: "#e5989b", e: "Все радиоактивны. После урана – только искусственные, сделанные в лаборатории." },
    metall:   { t: "das Metall (Hauptgruppe)", pl: "die Metalle der Hauptgruppen", ru: "металл главной подгруппы", f: "#9fc5e8", e: "Обычный металл: блестит, проводит ток и тепло, гнётся." },
    halb:     { t: "das Halbmetall", pl: "die Halbmetalle", ru: "полуметалл", f: "#b6d7a8", e: "Немного металл, немного неметалл. Многие – полупроводники (der Halbleiter): кремний и германий в транзисторах и микросхемах." },
    nicht:    { t: "das Nichtmetall", pl: "die Nichtmetalle", ru: "неметалл", f: "#ffe599", e: "Не блестит и (почти) не проводит ток. Часто газы: водород, азот, кислород." },
    halogen:  { t: "das Halogen", pl: "die Halogene", ru: "галоген", f: "#a8e6cf", e: "«Солеобразователь» (griech. hals = соль): 7 внешних электронов, не хватает одного – поэтому очень активны. Na + Cl → NaCl, соль." },
    edelgas:  { t: "das Edelgas", pl: "die Edelgase", ru: "благородный (инертный) газ", f: "#d5a6f0", e: "Внешний слой полный (8, у гелия 2) – почти ни с чем не реагируют. Светятся в рекламных трубках." }
  };
  const FAM = { 13: ["die Borgruppe (die Erdmetalle)", "подгруппа бора"], 14: ["die Kohlenstoffgruppe", "подгруппа углерода"],
    15: ["die Stickstoffgruppe", "подгруппа азота"], 16: ["die Chalkogene (die Sauerstoffgruppe)", "халькогены, подгруппа кислорода"],
    11: ["die Kupfergruppe (die Münzmetalle)", "подгруппа меди: медь, серебро, золото"], 8: ["die Eisengruppe", "подгруппа железа"],
    10: ["die Nickelgruppe", "подгруппа никеля"], 12: ["die Zinkgruppe", "подгруппа цинка"] };
  const ROEM = ["I", "II", "III", "IV", "V", "VI", "VII", "VIII"];

  function lage(z) {
    const p = ENDE.findIndex((e) => z <= e) + 1;
    const start = p === 1 ? 1 : ENDE[p - 2] + 1, o = z - start;
    let g = null;
    if (p === 1) g = z === 1 ? 1 : 18;
    else if (p <= 3) g = o < 2 ? o + 1 : o + 11;
    else if (p <= 5) g = o + 1;
    else g = o < 2 ? o + 1 : o <= 16 ? 3 : o - 13;   // o 2–16 = La…Lu / Ac…Lr
    return { p, g, fBlock: p >= 6 && o >= 2 && o <= 16 };
  }

  window.chemieFamilie = function (z) {
    const { p, g, fBlock } = lage(z);
    let k;
    if ([3, 11, 19, 37, 55, 87].includes(z)) k = "alkali";
    else if ([4, 12, 20, 38, 56, 88].includes(z)) k = "erdalk";
    else if (fBlock) k = p === 6 ? "lanth" : "actin";
    else if (g >= 3 && g <= 12) k = "ueberg";
    else if ([9, 17, 35, 53, 85, 117].includes(z)) k = "halogen";
    else if (g === 18) k = "edelgas";
    else if ([5, 14, 32, 33, 51, 52].includes(z)) k = "halb";
    else if ([1, 6, 7, 8, 15, 16, 34].includes(z)) k = "nicht";
    else k = "metall";
    const haupt = g <= 2 || g >= 13;
    const fam = k === "alkali" || k === "erdalk" || k === "halogen" || k === "edelgas" ? [KAT[k].pl, ""] : FAM[g] || null;
    return {
      kat: KAT[k], schluessel: k, periode: p, gruppe: fBlock ? null : g,
      hauptgruppe: haupt && !fBlock ? ROEM[g <= 2 ? g - 1 : g - 11] : null,
      familie: fam ? fam[0] : null, familieRu: fam ? fam[1] : "",
      sonder: z === 1 ? "Steht über den Alkalimetallen, ist aber KEIN Metall, sondern ein Gas (ein Nichtmetall). / Стоит над щелочными металлами, но это газ, а не металл." : ""
    };
  };
})();
