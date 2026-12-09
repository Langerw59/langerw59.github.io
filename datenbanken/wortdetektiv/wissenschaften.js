// ============================================================
// Die Etymologie – das Wissenschafts-Quiz: Wie heißt die Wissenschaft?
// 2026-12-09 – mit Claude
// DE: Namen der Wissenschaften (die Theologie, die Ökotrophologie …) mit Bedeutung und Wortwurzeln.
// RU: названия наук: что значит, из каких корней состоит.
// Felder: w = der Name (mit Artikel) · alt = andere richtige Schreibweise · de / ru = die Bedeutung
//         e = die Endung (logie, nomie, grafie, sophie, andere) · st = 1 leicht / 2 schwer
//         t = die Teile [Wurzel, Sprache, Deutsch, Russisch] · p = die Person (wer das macht) · h = der Hinweis
// Neues Wort: im Chat „в научную игру“ sagen – Claude trägt es hier ein.
// ============================================================
window.WISSENSCHAFTEN_ENDUNGEN = [
  { e: "logie",  zeichen: "-logie",  wurzel: "lógos",   de: "das Wort, die Lehre, die Wissenschaft", ru: "слово, учение, наука" },
  { e: "nomie",  zeichen: "-nomie",  wurzel: "nómos",   de: "das Gesetz, die Ordnung", ru: "закон, правило, порядок" },
  { e: "grafie", zeichen: "-grafie / -graphie", wurzel: "gráphein", de: "schreiben, beschreiben", ru: "писать, описывать" },
  { e: "sophie", zeichen: "-sophie", wurzel: "sophía",  de: "die Weisheit", ru: "мудрость" },
  { e: "andere", zeichen: "-ik, -nymie, -tomie …", wurzel: "", de: "andere Endungen: -ik (griech. -ikḗ téchnē „die Kunst von …“), -nymie (ónyma „der Name“), -tomie (témnein „schneiden“)", ru: "другие окончания: -ik – «искусство чего-то», -nymie – «имя», -tomie – «резать»" }
];

window.WISSENSCHAFTEN = [
  // ---------- -logie: die Lehre von … ----------
  { w: "die Biologie", e: "logie", st: 1, de: "die Lehre vom Leben (Pflanzen, Tiere, Menschen)", ru: "наука о жизни, о живых существах",
    t: [["bíos", "griech.", "das Leben", "жизнь"], ["lógos", "griech.", "die Lehre", "учение"]], p: "der Biologe / die Biologin" },
  { w: "die Theologie", e: "logie", st: 1, de: "die Lehre von Gott und vom Glauben", ru: "наука о Боге, богословие",
    t: [["theós", "griech.", "der Gott", "Бог"], ["lógos", "griech.", "die Lehre", "учение"]], p: "der Theologe" },
  { w: "die Geologie", e: "logie", st: 1, de: "die Lehre vom Aufbau der Erde (Gesteine, Schichten)", ru: "наука о строении Земли",
    t: [["gē", "griech.", "die Erde", "земля"], ["lógos", "griech.", "die Lehre", "учение"]], p: "der Geologe" },
  { w: "die Zoologie", e: "logie", st: 1, de: "die Lehre von den Tieren", ru: "наука о животных",
    t: [["zṓon", "griech.", "das Lebewesen, das Tier", "живое существо, животное"], ["lógos", "griech.", "die Lehre", "учение"]], p: "der Zoologe", h: "Verwandt: der Zoo." },
  { w: "die Psychologie", e: "logie", st: 1, de: "die Lehre von der Seele, vom Denken und Fühlen", ru: "наука о душе, о психике",
    t: [["psychḗ", "griech.", "die Seele, der Hauch", "душа, дыхание"], ["lógos", "griech.", "die Lehre", "учение"]], p: "der Psychologe" },
  { w: "die Etymologie", e: "logie", st: 1, de: "die Lehre von der Herkunft der Wörter", ru: "наука о происхождении слов",
    t: [["étymon", "griech.", "die wahre Bedeutung", "истинное значение"], ["lógos", "griech.", "die Lehre", "учение"]] },
  { w: "die Ökologie", e: "logie", st: 1, de: "die Lehre von den Lebewesen und ihrer Umwelt", ru: "наука о связях живых существ с окружающей средой",
    t: [["oíkos", "griech.", "das Haus, der Haushalt", "дом, хозяйство"], ["lógos", "griech.", "die Lehre", "учение"]], h: "Die Natur als „Haus“ aller Lebewesen. Das Wort hat Ernst Haeckel 1866 gebildet." },
  { w: "die Ökotrophologie", e: "logie", st: 1, de: "die Lehre von der Ernährung und vom Haushalt (die Ernährungswissenschaft)", ru: "наука о питании и домашнем хозяйстве",
    t: [["oíkos", "griech.", "das Haus, der Haushalt", "дом, хозяйство"], ["trophḗ", "griech.", "die Ernährung", "питание"], ["lógos", "griech.", "die Lehre", "учение"]], p: "der Ökotrophologe",
    h: "Schreibung mit -ph-: tropho- = Ernährung (nicht „tropisch“!)." },
  { w: "die Meteorologie", e: "logie", st: 1, de: "die Lehre vom Wetter und von der Luft", ru: "наука о погоде и атмосфере",
    t: [["metéōros", "griech.", "in der Luft schwebend", "парящий в воздухе"], ["lógos", "griech.", "die Lehre", "учение"]], p: "der Meteorologe", h: "Verwandt: der Meteor – „etwas, das oben in der Luft ist“." },
  { w: "die Archäologie", e: "logie", st: 1, de: "die Lehre von alten Kulturen (Ausgrabungen)", ru: "наука о древностях, раскопки",
    t: [["archaíos", "griech.", "alt, uralt", "древний"], ["lógos", "griech.", "die Lehre", "учение"]], p: "der Archäologe" },
  { w: "die Anthropologie", e: "logie", st: 1, de: "die Lehre vom Menschen", ru: "наука о человеке",
    t: [["ánthrōpos", "griech.", "der Mensch", "человек"], ["lógos", "griech.", "die Lehre", "учение"]] },
  { w: "die Technologie", e: "logie", st: 1, de: "die Lehre von den Verfahren der Technik", ru: "учение о методах производства, технология",
    t: [["téchnē", "griech.", "die Kunst, das Handwerk", "искусство, ремесло"], ["lógos", "griech.", "die Lehre", "учение"]] },
  { w: "die Kardiologie", e: "logie", st: 1, de: "die Lehre vom Herzen (Herzmedizin)", ru: "наука о сердце",
    t: [["kardía", "griech.", "das Herz", "сердце"], ["lógos", "griech.", "die Lehre", "учение"]], p: "der Kardiologe" },
  { w: "die Astrologie", e: "logie", st: 2, de: "die Sterndeutung – aus den Sternen das Schicksal lesen", ru: "звездочётство, гадание по звёздам",
    t: [["ástron", "griech.", "der Stern", "звезда"], ["lógos", "griech.", "die Lehre", "учение"]], h: "Achtung Falle: die Astrologie ist keine Wissenschaft! Die echte Sternkunde ist die Astronomie." },
  { w: "die Mythologie", e: "logie", st: 2, de: "die Lehre von den Göttersagen und Mythen", ru: "учение о мифах",
    t: [["mýthos", "griech.", "die Sage, die Erzählung", "сказание"], ["lógos", "griech.", "die Lehre", "учение"]] },
  { w: "die Dermatologie", e: "logie", st: 2, de: "die Lehre von der Haut (Hautmedizin)", ru: "наука о коже",
    t: [["dérma", "griech.", "die Haut", "кожа"], ["lógos", "griech.", "die Lehre", "учение"]], p: "der Dermatologe (der Hautarzt)" },
  { w: "die Neurologie", e: "logie", st: 2, de: "die Lehre von den Nerven", ru: "наука о нервах, о нервной системе",
    t: [["neũron", "griech.", "der Nerv, die Sehne", "нерв, жила"], ["lógos", "griech.", "die Lehre", "учение"]], p: "der Neurologe" },
  { w: "die Ophthalmologie", e: "logie", st: 2, de: "die Lehre vom Auge (Augenheilkunde)", ru: "наука о глазах, офтальмология",
    t: [["ophthalmós", "griech.", "das Auge", "глаз"], ["lógos", "griech.", "die Lehre", "учение"]], p: "der Augenarzt" },
  { w: "die Onkologie", e: "logie", st: 2, de: "die Lehre von den Geschwülsten (Krebsmedizin)", ru: "наука об опухолях",
    t: [["ónkos", "griech.", "die Geschwulst, die Masse", "опухоль, масса"], ["lógos", "griech.", "die Lehre", "учение"]] },
  { w: "die Pathologie", e: "logie", st: 2, de: "die Lehre von den Krankheiten", ru: "наука о болезнях",
    t: [["páthos", "griech.", "das Leiden", "страдание"], ["lógos", "griech.", "die Lehre", "учение"]], h: "Verwandt: das Pathos, die Sympathie (mit-leiden)." },
  { w: "die Physiologie", e: "logie", st: 2, de: "die Lehre von den Vorgängen im Körper (wie Organe arbeiten)", ru: "наука о работе органов и тела",
    t: [["phýsis", "griech.", "die Natur", "природа"], ["lógos", "griech.", "die Lehre", "учение"]] },
  { w: "die Mineralogie", e: "logie", st: 2, de: "die Lehre von den Mineralien", ru: "наука о минералах",
    t: [["minera", "mittellat.", "das Erz", "руда"], ["lógos", "griech.", "die Lehre", "учение"]], h: "Ein Mischwort: halb lateinisch, halb griechisch." },
  { w: "die Paläontologie", e: "logie", st: 2, de: "die Lehre von den Lebewesen der Urzeit (Fossilien, Dinosaurier)", ru: "наука о вымерших организмах, окаменелостях",
    t: [["palaiós", "griech.", "alt", "старый"], ["ṓn, óntos", "griech.", "das Seiende", "сущее"], ["lógos", "griech.", "die Lehre", "учение"]] },
  { w: "die Soziologie", e: "logie", st: 2, de: "die Lehre von der Gesellschaft", ru: "наука об обществе",
    t: [["socius", "lat.", "der Gefährte", "товарищ"], ["lógos", "griech.", "die Lehre", "учение"]], h: "Mischwort Latein + Griechisch; gebildet von Auguste Comte (19. Jh.)." },
  { w: "die Ornithologie", e: "logie", st: 2, de: "die Lehre von den Vögeln (Vogelkunde)", ru: "наука о птицах",
    t: [["órnis, órnithos", "griech.", "der Vogel", "птица"], ["lógos", "griech.", "die Lehre", "учение"]] },
  { w: "die Entomologie", e: "logie", st: 2, de: "die Lehre von den Insekten", ru: "наука о насекомых",
    t: [["éntomon", "griech.", "das Insekt (das Eingeschnittene)", "насекомое («насечённое»)"], ["lógos", "griech.", "die Lehre", "учение"]], h: "Lustig: lat. insectum bedeutet genau dasselbe – „eingeschnitten“ (на-сек-омое!)." },
  { w: "die Ichthyologie", e: "logie", st: 2, de: "die Lehre von den Fischen (Fischkunde)", ru: "наука о рыбах",
    t: [["ichthýs", "griech.", "der Fisch", "рыба"], ["lógos", "griech.", "die Lehre", "учение"]] },
  { w: "die Morphologie", e: "logie", st: 2, de: "die Lehre von der Gestalt und Form (auch der Wortformen)", ru: "учение о форме (и о формах слов)",
    t: [["morphḗ", "griech.", "die Gestalt", "форма, облик"], ["lógos", "griech.", "die Lehre", "учение"]], h: "Verwandt: das Morphium – nach Morpheus, dem Gott der Träume (der „Gestalten“ formt)." },
  { w: "die Philologie", e: "logie", st: 2, de: "die Sprach- und Literaturwissenschaft", ru: "языкознание и литературоведение",
    t: [["phílos", "griech.", "der Freund", "друг"], ["lógos", "griech.", "das Wort", "слово"]], h: "Wörtlich: „die Liebe zum Wort“." },
  { w: "die Genealogie", e: "logie", st: 2, de: "die Lehre von der Abstammung (Ahnenforschung, Stammbaum)", ru: "наука о родословной",
    t: [["geneá", "griech.", "die Abstammung, das Geschlecht", "род, происхождение"], ["lógos", "griech.", "die Lehre", "учение"]] },
  { w: "die Hydrologie", e: "logie", st: 2, de: "die Lehre vom Wasser (Flüsse, Grundwasser)", ru: "наука о воде",
    t: [["hýdōr", "griech.", "das Wasser", "вода"], ["lógos", "griech.", "die Lehre", "учение"]], h: "Verwandt: der Hydrant, die Hydraulik." },
  { w: "die Seismologie", e: "logie", st: 2, de: "die Lehre von den Erdbeben", ru: "наука о землетрясениях",
    t: [["seismós", "griech.", "die Erschütterung, das Erdbeben", "сотрясение, землетрясение"], ["lógos", "griech.", "die Lehre", "учение"]] },
  { w: "die Virologie", e: "logie", st: 2, de: "die Lehre von den Viren", ru: "наука о вирусах",
    t: [["vīrus", "lat.", "das Gift, der Schleim", "яд, слизь"], ["lógos", "griech.", "die Lehre", "учение"]] },

  // ---------- -nomie: das Gesetz, die Ordnung ----------
  { w: "die Astronomie", e: "nomie", st: 1, de: "die Sternkunde – die Wissenschaft von den Sternen und dem Weltall", ru: "наука о звёздах и Вселенной",
    t: [["ástron", "griech.", "der Stern", "звезда"], ["nómos", "griech.", "das Gesetz", "закон"]], p: "der Astronom", h: "Wörtlich: „die Gesetze der Sterne“. Nicht verwechseln mit der Astrologie!" },
  { w: "die Ökonomie", e: "nomie", st: 1, de: "die Wirtschaft, die Wirtschaftswissenschaft", ru: "экономика, наука о хозяйстве",
    t: [["oíkos", "griech.", "das Haus, der Haushalt", "дом, хозяйство"], ["nómos", "griech.", "das Gesetz, die Ordnung", "закон, порядок"]], h: "Wörtlich: „die Ordnung im Haus“ – die Haushaltsführung." },
  { w: "die Gastronomie", e: "nomie", st: 2, de: "die Kochkunst, das Gaststättengewerbe", ru: "кулинарное искусство, общепит",
    t: [["gastḗr", "griech.", "der Magen", "желудок"], ["nómos", "griech.", "das Gesetz", "закон"]], h: "Wörtlich: „die Gesetze des Magens“." },
  { w: "die Agronomie", e: "nomie", st: 2, de: "die Lehre vom Ackerbau", ru: "наука о земледелии",
    t: [["agrós", "griech.", "der Acker", "поле, пашня"], ["nómos", "griech.", "das Gesetz", "закон"]], p: "der Agronom" },

  // ---------- -grafie: beschreiben ----------
  { w: "die Geografie", alt: ["die Geographie"], e: "grafie", st: 1, de: "die Erdkunde – die Beschreibung der Erde", ru: "наука о Земле, её странах и ландшафтах",
    t: [["gē", "griech.", "die Erde", "земля"], ["gráphein", "griech.", "schreiben, beschreiben", "писать, описывать"]], h: "Beide Schreibungen sind richtig: Geografie und Geographie. Geologie = Aufbau der Erde, Geografie = Beschreibung der Erdoberfläche." },
  { w: "die Orthografie", alt: ["die Orthographie"], e: "grafie", st: 1, de: "die Rechtschreibung", ru: "правописание, орфография",
    t: [["orthós", "griech.", "richtig, gerade", "правильный, прямой"], ["gráphein", "griech.", "schreiben", "писать"]], h: "Wörtlich: „das Richtig-Schreiben“ – genau wie russ. право-писание!" },
  { w: "die Kartografie", alt: ["die Kartographie"], e: "grafie", st: 2, de: "die Lehre vom Zeichnen der Landkarten", ru: "наука о составлении карт",
    t: [["chártēs", "griech.", "das Blatt (Papyrus)", "лист (папируса)"], ["gráphein", "griech.", "schreiben, zeichnen", "писать, чертить"]] },
  { w: "die Ozeanografie", alt: ["die Ozeanographie"], e: "grafie", st: 2, de: "die Meereskunde", ru: "наука об океанах",
    t: [["ōkeanós", "griech.", "das Weltmeer", "мировой океан"], ["gráphein", "griech.", "beschreiben", "описывать"]] },

  // ---------- -sophie: die Weisheit ----------
  { w: "die Philosophie", e: "sophie", st: 1, de: "die Lehre vom Denken, vom Sein und vom richtigen Leben", ru: "философия, «любовь к мудрости»",
    t: [["phílos", "griech.", "der Freund", "друг"], ["sophía", "griech.", "die Weisheit", "мудрость"]], p: "der Philosoph", h: "Wörtlich: „die Liebe zur Weisheit“. Verwandt: die Philologie (Liebe zum Wort)." },

  // ---------- andere Endungen ----------
  { w: "die Toponymie", e: "andere", st: 1, de: "die Ortsnamenkunde – woher die Namen von Orten, Flüssen, Ländern kommen", ru: "наука о названиях мест",
    t: [["tópos", "griech.", "der Ort", "место"], ["ónyma", "griech.", "der Name", "имя"]], h: "Verwandt: das Synonym, das Antonym (gleicher / gegenteiliger Name)." },
  { w: "die Mathematik", e: "andere", st: 1, de: "die Lehre von den Zahlen, Formen und Strukturen", ru: "математика",
    t: [["máthēma", "griech.", "das Gelernte, das Wissen", "изученное, знание"], ["-ikḗ", "griech.", "die Kunst von …", "искусство чего-то"]], p: "der Mathematiker" },
  { w: "die Physik", e: "andere", st: 1, de: "die Naturlehre – Kräfte, Bewegung, Strom, Licht", ru: "физика, наука о природе",
    t: [["phýsis", "griech.", "die Natur", "природа"], ["-ikḗ", "griech.", "die Kunst von …", "искусство чего-то"]], p: "der Physiker" },
  { w: "die Pädagogik", e: "andere", st: 1, de: "die Erziehungswissenschaft", ru: "педагогика, наука о воспитании",
    t: [["país, paidós", "griech.", "das Kind", "ребёнок"], ["ágein", "griech.", "führen", "вести"]], p: "der Pädagoge (der Lehrer)", h: "Im alten Athen war der paidagōgós ein Sklave, der das Kind zur Schule führte." },
  { w: "die Botanik", e: "andere", st: 1, de: "die Pflanzenkunde", ru: "ботаника, наука о растениях",
    t: [["botánē", "griech.", "die Pflanze, das Futterkraut", "растение, трава"], ["-ikḗ", "griech.", "die Kunst von …", "искусство чего-то"]] },
  { w: "die Anatomie", e: "andere", st: 1, de: "die Lehre vom Bau des Körpers", ru: "наука о строении тела",
    t: [["aná", "griech.", "auf, durch", "вверх, через"], ["témnein", "griech.", "schneiden", "резать"]], h: "Wörtlich: „das Aufschneiden“ – man lernte den Körper durch Sezieren kennen." },
  { w: "die Informatik", e: "andere", st: 1, de: "die Wissenschaft von der Verarbeitung von Informationen mit Computern", ru: "информатика",
    t: [["informātiō", "lat.", "die Bildung, die Unterrichtung", "образование, сведения"], ["-ik", "", "wie in Mathematik, Automatik", "как в «математика»"]], h: "Das Wort hat Karl Steinbuch 1957 gebildet: Information + Automatik." },
  { w: "die Chemie", e: "andere", st: 1, de: "die Lehre von den Stoffen und ihren Umwandlungen", ru: "химия, наука о веществах",
    t: [["al-kīmiyāʾ", "arab.", "die Alchemie", "алхимия"], ["chēmeía", "griech.", "(Kunst des Metall-Gießens?)", "(искусство литья металлов?)"]], h: "Die Herkunft ist nicht ganz sicher – vielleicht von griech. chéein „gießen“ oder vom alten Namen Ägyptens „Kēmi“." }
];
