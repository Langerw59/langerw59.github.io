// ============================================================
// Wortdetektiv – Geschichten der Wörter / Словодетектив – истории слов
// 2026-11-04 · geschrieben mit Claude
// DE: Jede Geschichte = ein Fall. Text mit Ortsnamen-Links [[ort:id|Name]],
//     Karte (Orte + Wege), „Mehr erfahren“-Links, Rätsel.
// RU: Каждая история – «дело». В тексте ссылки на места [[ort:id|Name]]:
//     нажал – место показывается на карте.
//
// Felder / поля:
//   id, titel (DE), ru (RU-Untertitel), wort (Hauptwort), h (Herkunft wie im Glossar)
//   thema     – Thema / тема: voelker | tiere | pflanzen | woerter (Liste unten: WORTDETEKTIV_THEMEN)
//   Im Text außerdem: [[ton:it|pomi d'oro]] – Wort zum Anhören in seiner Sprache (de, en, fr, it, es, la, ru …)
//   kurz      – ein Satz, worum es geht (RU)
//   text      – Absätze (RU, Fachwörter auf Deutsch); **fett**, [[ort:id|Name]]
//   spuren    – Wort-Spuren: [Wort, Erklärung]  (родственные слова, «улики»)
//   orte      – { id: { name, lat, lng, info } }
//   wege      – [ [von, nach, Beschriftung] ]   (стрелки на карте)
//   links     – [ { t: Titel, url, art: "lexikon|woerterbuch|video|karte", sp: "DE|RU|EN", info } ]
//   raetsel   – { frage, antwort }
// Neue Geschichten einfach unten anhängen.
// ============================================================
// Themen / темы – Reihenfolge = Reihenfolge auf der Seite
// 2026-11-17: neu geordnet nach großen Gruppen (Auswahlliste oben auf der Seite).
//   unter – Untergruppen; eine Geschichte gehört mit „gruppe: …“ dazu.
//   Tiere / Pflanzen / Werkstatt haben ihre Untergruppen in tiere.js, pflanzen.js, werkstatt.js.
window.WORTDETEKTIV_THEMEN = [
  { id: "wurzeln",   icon: "🌱", de: "die Wortwurzeln",               ru: "корни слов: латынь и греческий" },  // 2026-11-19
  { id: "pflanzen",  icon: "🌿", de: "die Pflanzen",                  ru: "растения: деревья, ягоды, фрукты, овощи" },
  { id: "tiere",     icon: "🐾", de: "die Tiere",                     ru: "животный мир: звери, птицы, рыбы" },
  { id: "toponymie", icon: "🗺️", de: "die Toponymie – die Ortsnamen", ru: "топонимика: города, страны, реки",
    unter: [
      { id: "staedte", icon: "🏘️", de: "die Städte und die Dörfer",          ru: "города и сёла" },
      { id: "laender", icon: "🌍", de: "die Länder und die Landschaften",    ru: "страны и края" },
      { id: "fluesse", icon: "🌊", de: "die Flüsse, die Seen und die Berge", ru: "реки, озёра и горы" }
    ] },
  { id: "werkstatt", icon: "🧰", de: "das Werkzeug und der Bau",      ru: "мастерская и стройка" },
  { id: "woerter",   icon: "🔤", de: "die Wörter über Wörter",        ru: "слова о словах: язык и наука о языке" },
  { id: "personen",  icon: "👤", de: "die Eponyme – Wörter nach Personen", ru: "слова, названные в честь людей: дрезина, дизель, вольт …" }  // 2026-11-25
  // versteckt (nicht gelöscht): { id: "voelker", icon: "🌍", de: "Völker & Länder", ru: "народы и страны" }
];

window.WORTDETEKTIV = [

{
  id: "english",
  titel: "English – wie die Angeln England ihren Namen gaben",
  ru: "Как англы из Шлезвиг-Гольштейна дали имя Англии",
  wort: "English / England",
  h: "germ",
  thema: "toponymie",
  gruppe: "laender",
  kurz: "Англичане – не «дети» немцев, а двоюродные братья: у них общие германские предки.",
  text: [
    "Около **410 года** римляне ушли из [[lex:britannia|Британии]]. Вскоре через [[lex:nordsee|Северное море]] туда начали переселяться германские племена. По преданию, которое записал монах **[[lex:beda|Беда Достопочтенный]]** (Beda Venerabilis, 731 г.), первые пришли в **449 году**.",
    "Пришли три главных племени: **[[lex:angeln_volk|англы (Angeln)]]** – с полуострова [[ort:angeln|Angeln]] между [[ort:flensburg|Flensburg]] и [[ort:schleswig|Schleswig]]; **[[lex:sachsen_volk|саксы (Sachsen)]]** – с земель между [[lex:elbe|Эльбой]] и [[lex:weser|Везером]], [[ort:sachsen|Niedersachsen]]; **[[lex:jueten|юты (Jüten)]]** – из [[ort:juetland|Jütland]], нынешней [[lex:daenemark|Дании]].",
    "Беда пишет, что англы ушли почти все – их старая родина Angeln после этого долго стояла полупустой. В Британии они осели на востоке и севере: [[ort:eastanglia|East Anglia]], [[ort:northumbria|Northumbria]]. Саксы – на юге: [[ort:wessex|Wessex]]. Юты – в [[ort:kent|Kent]].",
    "От англов – имя всей страны: [[lex:altenglisch|древнеангл.]] **Engla land** «земля англов» → **England**, а **Englisc** → **English**. Саксы остались в названиях графств: **[[lex:essex|Essex]]** = East Saxons (восточные саксы), **[[lex:sussex|Sussex]]** = South Saxons (южные), **[[lex:wessex|Wessex]]** = West Saxons (западные).",
    "Поэтому английский – **германский язык**, родня немецкому: Haus – house, Wasser – water, Hand – hand, gut – good, Vater – father.",
    "**Важная поправка:** немцев как народа тогда ещё не было. Были германские племена – и от них потом произошли и немцы, и англичане, и голландцы, и датчане. Так что англичане немцам – как **двоюродные братья**.",
    "А кто жил в Британии до них? **[[lex:kelten|Кельты]] ([[lex:briten|бритты]])**. Их язык сохранился в [[lex:wales|Уэльсе]] ([[lex:walisisch|валлийский]]) и [[lex:schottland|Шотландии]]. Потом в английский пришли слова **[[lex:wikinger|викингов]]** (sky, egg, they) и в [[lex:normannen1066|1066 году]] – **[[lex:normannen|французов-норманнов]]** (поэтому столько «умных» французских слов, как engagement)."
  ],
  spuren: [
    ["Angeln (Landschaft)", "Одна из версий: от германского *angul «крючок» (нем. die Angel – удочка, крючок) – по изогнутой форме земли или узкой бухты Schlei. Это гипотеза, не точно."],
    ["England", "Engla land – «земля англов»."],
    ["Essex · Sussex · Wessex", "East / South / West + Seax (саксы). Саксы – возможно, от Sax «нож, короткий меч»."],
    ["die Anglistik", "Нем. «наука об английском языке» – от лат. Angli «англы»."]
  ],
  orte: {
    angeln:     { name: "Angeln", lat: 54.70, lng: 9.75, info: "Полуостров в Шлезвиг-Гольштейне. Родина англов.", wiki: "Angeln (Halbinsel)", wikiRu: "Ангельн" },
    flensburg:  { name: "Flensburg", lat: 54.78, lng: 9.44, info: "Город на Фленсбургской бухте, на краю Angeln.", wiki: "Flensburg", wikiRu: "Фленсбург" },
    schleswig:  { name: "Schleswig", lat: 54.52, lng: 9.56, info: "Город на заливе Schlei. Рядом – Haithabu, древний город викингов.", wiki: "Schleswig", wikiRu: "Шлезвиг (город)" },
    juetland:   { name: "Jütland", lat: 56.20, lng: 9.20, info: "Полуостров Ютландия (Дания) – родина ютов.", wiki: "Jütland", wikiRu: "Ютландия" },
    sachsen:    { name: "Land der Sachsen", lat: 53.30, lng: 8.80, info: "Между Эльбой и Везером – откуда пришли саксы (нынешняя Нижняя Саксония).", wiki: "Niedersachsen", wikiRu: "Нижняя Саксония" },
    eastanglia: { name: "East Anglia", lat: 52.65, lng: 1.10, info: "«Восточная Англия» – здесь осели англы.", wiki: "East Anglia", wikiRu: "Восточная Англия" },
    northumbria:{ name: "Northumbria", lat: 55.00, lng: -1.70, info: "Королевство англов на севере – «к северу от реки Humber».", wiki: "Northumbria", wikiRu: "Нортумбрия" },
    wessex:     { name: "Wessex", lat: 51.10, lng: -1.80, info: "Королевство западных саксов. Отсюда позже объединили Англию.", wiki: "Wessex", wikiRu: "Уэссекс" },
    kent:       { name: "Kent", lat: 51.20, lng: 0.90, info: "Сюда пришли юты. По преданию – первыми, в 449 году.", wiki: "Kent", wikiRu: "Кент" }
  },
  wege: [
    ["angeln", "eastanglia", "Angeln"],
    ["sachsen", "wessex", "Sachsen"],
    ["juetland", "kent", "Jüten"]
  ],
  links: [
    { t: "Angeln (Volk) – Wikipedia", url: "https://de.wikipedia.org/w/index.php?search=Angeln+Volk", art: "lexikon", sp: "DE", info: "Подробно о племени англов." },
    { t: "Англы – Википедия", url: "https://ru.wikipedia.org/wiki/Англы", art: "lexikon", sp: "RU", info: "То же по-русски." },
    { t: "Angelsachsen – Wikipedia", url: "https://de.wikipedia.org/w/index.php?search=Angelsachsen", art: "lexikon", sp: "DE", info: "Англосаксы: как жили, королевства." },
    { t: "„englisch“ im DWDS", url: "https://www.dwds.de/wb/englisch", art: "woerterbuch", sp: "DE", info: "Немецкий словарь с происхождением слова." },
    { t: "„English“ – Etymonline", url: "https://www.etymonline.com/word/English", art: "woerterbuch", sp: "EN", info: "Английский этимологический словарь." },
    { t: "Videos: Angelsachsen Geschichte", url: "https://www.youtube.com/results?search_query=Angelsachsen+Geschichte+Doku", art: "video", sp: "DE", info: "Поиск видео на YouTube (документальные фильмы)." },
    { t: "Видео: история английского языка", url: "https://www.youtube.com/results?search_query=история+английского+языка+англосаксы", art: "video", sp: "RU", info: "Поиск видео на YouTube по-русски." }
  ],
  raetsel: { frage: "Что значит название графства Sussex?", antwort: "South Saxons – «южные саксы». Как Essex – восточные, Wessex – западные." }
},

{
  id: "detektiv",
  titel: "Detektiv – der, der das Dach abnimmt",
  ru: "Детектив – тот, кто «снимает крышу»",
  wort: "der Detektiv / detective",
  h: "lat",
  thema: "woerter",
  kurz: "Слово пришло в немецкий из английского, а туда – из латыни. И оно родня немецкому «Dach»!",
  text: [
    "**der Detektiv** – не немецкое слово. В немецкий оно пришло в **XIX веке из английского** detective. В [[lex:london|Лондоне]] около **1828 года** появилась «detective police» – полиция, которая раскрывает преступления. Потом осталось одно слово: detective.",
    "Английское detect «обнаружить, раскрыть» – из [[lex:latein|латыни]]: **detegere** = **de-** «прочь, с» + **tegere** «покрывать». То есть буквально: **снять покров, раскрыть то, что спрятано**.",
    "А теперь самое интересное. Латинское **tegere** и немецкое **das Dach** (крыша) – из одного очень древнего ([[lex:indogermanisch|индоевропейского]]) корня **steg- «покрывать»**. [[lex:roemer|Римляне]] говорили tegere, [[lex:germanen|германцы]] – das Dach. Значит, **der Detektiv – это «тот, кто снимает крышу»** и смотрит, что под ней.",
    "Из того же латинского корня – **tegula** «черепица» → немецкое **der Ziegel** (кирпич, черепица) и английское **tile** (плитка). А **protegere** «прикрыть спереди» → **der Protektor, die Protektion** (протекция – когда тебя «прикрывают»).",
    "Так что **der Wortdetektiv** (словодетектив) – это тот, кто снимает «крышу» со слова и смотрит, что у него внутри."
  ],
  spuren: [
    ["das Dach (DE) · thatch (EN)", "Германские родственники tegere: нем. das Dach – крыша, англ. thatch – соломенная крыша, deck – палуба (то, что покрывает корабль)."],
    ["der Ziegel · tile", "Лат. tegula «черепица» (то, чем кроют) → нем. der Ziegel, англ. tile."],
    ["der Protektor · die Protektion", "Лат. protegere «прикрывать спереди». Протекция – «прикрытие»."],
    ["detektieren", "В технике: обнаруживать (der Metalldetektor – металлоискатель, «снимает покров» с земли)."]
  ],
  orte: {},
  wege: [],
  links: [
    { t: "„Detektiv“ im DWDS", url: "https://www.dwds.de/wb/Detektiv", art: "woerterbuch", sp: "DE", info: "Немецкий словарь: значение и история." },
    { t: "„detective“ – Etymonline", url: "https://www.etymonline.com/word/detective", art: "woerterbuch", sp: "EN", info: "Английский этимологический словарь: 1828, detective police." },
    { t: "„Dach“ im DWDS", url: "https://www.dwds.de/wb/Dach", art: "woerterbuch", sp: "DE", info: "Происхождение слова Dach – там же корень «покрывать»." }
  ],
  raetsel: { frage: "Какое немецкое слово, которое вы видите каждый день, – «двоюродный брат» слова Detektiv?", antwort: "das Dach (крыша)! И ещё der Ziegel (черепица) – через латинское tegula." }
},

{
  id: "tomate",
  titel: "Tomate – die „anschwellende Frucht“ der Azteken",
  ru: "Помидор – «набухающий плод» ацтеков, «золотое яблоко» итальянцев",
  wort: "die Tomate / tomato / помидор",
  h: "amerika",
  thema: "pflanzen",
  kurz: "Одно растение – два имени: «томат» пришёл от ацтеков через Испанию, а «помидор» – от итальянского «золотого яблока».",
  text: [
    "Дикий [[lex:tomate|томат]] родом из [[ort:anden|Anden]] ([[lex:anden|Анды]]) – гор [[lex:peru|Перу]] и [[lex:ecuador|Эквадора]]. Там он рос маленькими ягодками, как смородина, и его почти не ели.",
    "Кто там жил? В Андах издавна жили индейские народы – [[lex:quechua|кечуа (Quechua)]] и [[lex:aymara|аймара (Aymara)]]. В XV веке здесь возникла огромная империя [[lex:inka|инков (Inka)]] со столицей [[ort:cusco|Cusco]]. Но, насколько известно, томат инки не выращивали – культурным растением он стал далеко на севере, в [[lex:mexiko|Мексике]].",
    "Настоящим овощем его сделали в Мексике. [[lex:azteken|Ацтеки]] в [[ort:tenochtitlan|Tenochtitlan]] (сегодня [[lex:mexikostadt|Mexiko-Stadt]]) называли его на своём языке [[lex:nahuatl|науатль]] **[[ton:es|tomatl]]** – по одному толкованию «набухающий плод» (от tomana «набухать»). Был и вариант **xitomatl**.",
    "В **1519–1521 годах** испанцы во главе с **[[lex:cortes|Эрнаном Кортесом]]** [[lex:eroberung|завоевали царство ацтеков]]. Корабли из Америки приходили в [[ort:sevilla|Sevilla]]. Испанцы переделали слово под себя: **[[ton:es|tomate]]**. Из испанского – французское **[[ton:fr|tomate]]**, а оттуда немецкое **die [[ton:de|Tomate]]**.",
    "Самое раннее описание томата в Европе – у итальянского врача **[[lex:mattioli|Пьетро Андреа Маттиоли]]** в **1544 году**, в книге, напечатанной в [[ort:venedig|Venedig]]. Имени он ещё не дал – назвал «новым видом баклажана» и написал, что его жарят в масле с солью и перцем. Растения тогда выращивали в первом [[lex:ortobotanico_pisa|университетском ботаническом саду]] в [[ort:pisa|Pisa]].",
    "В **1554 году** Маттиоли пишет: в народе их зовут **[[ton:it|pomi d'oro]]** – «золотые яблоки». Первые томаты в Европе часто были **жёлтые**, золотые! Отсюда итальянское **[[ton:it|pomodoro]]** – и наше русское **[[ton:ru|помидор]]**. В том же году фламандский врач **[[lex:dodoens|Додунс]]** в [[ort:antwerpen|Antwerpen]] переводит это как «gulden appelen» – тоже «золотые яблоки».",
    "Север Европы томата **боялся**. Он из семейства паслёновых (**die [[lex:nachtschatten|Nachtschattengewächse]]**) – как ядовитые [[lex:belladonna|белладонна]] и [[lex:stechapfel|дурман]]. Поэтому долго его держали как **декоративное растение** в саду, а не на столе. Смелее всех были на юге Италии – в [[ort:neapel|Neapel]], который тогда принадлежал Испании.",
    "Отсюда и другие красивые имена: французское **[[ton:fr|pomme d'amour]]** – «яблоко любви», немецкое **der [[ton:de|Liebesapfel]]**, а в Австрии и сегодня – **der [[ton:de|Paradeiser]]**, «райское яблоко» ([[ort:wien|Wien]]).",
    "Учёный **[[lex:linne|Карл Линней]]** в **1753 году** дал томату латинское имя **[[ton:la|Solanum lycopersicum]]**: lycopersicum – от греческого **lykos** «волк» + **persikon** «персик», то есть «волчий персик». Слово **die Tomate** впервые появилось в немецком орфографическом словаре [[lex:duden|Duden]] в **1897 году**.",
    "В Россию томат пришёл, по распространённому рассказу, в **XVIII веке** – тоже сначала как диковинка. Поэтому у нас два слова: **томат** (как у ацтеков и испанцев) и **помидор** (как у итальянцев)."
  ],
  spuren: [
    ["tomatl · xitomatl", "Науатль, язык ацтеков. Толкование «набухающий плод» (tomana «набухать») – распространённое, но не единственное."],
    ["die Schokolade · der Kakao", "Тоже от ацтеков: науатль **xocolatl** и **cacahuatl**. Через испанский chocolate, cacao."],
    ["die Avocado · der Chili · der Kojote", "Науатль **āhuacatl**, **chīlli**, **coyōtl** – ещё «ацтекские» слова в немецком и русском (авокадо, чили, койот)."],
    ["pomodoro · помидор", "Итал. pomo d'oro «золотое яблоко»: pomo (лат. pomum «плод», нем. die Pomologie – наука о плодах) + oro (лат. aurum «золото»)."],
    ["der Paradeiser", "Австрийское слово: Paradeisapfel → Paradeiser, «райское яблоко»."],
    ["der Nachtschatten · Solanum", "Паслёновые: томат, картофель, баклажан, перец. Нем. die Nachtschattengewächse, лат. Solanaceae."]
  ],
  orte: {
    anden:        { name: "Anden (Peru / Ecuador)", lat: -6.5, lng: -78.5, info: "Родина дикого томата: маленькие ягоды на склонах гор.", wiki: "Anden", wikiRu: "Анды" },
    tenochtitlan: { name: "Tenochtitlan", lat: 19.43, lng: -99.13, info: "Столица ацтеков на озере. Сегодня здесь Mexiko-Stadt. Здесь томат – tomatl.", wiki: "Tenochtitlan", wikiRu: "Теночтитлан" },
    sevilla:      { name: "Sevilla", lat: 37.39, lng: -5.99, info: "Главный порт для кораблей из Америки. Испанцы: tomate.", wiki: "Sevilla", wikiRu: "Севилья" },
    pisa:         { name: "Pisa", lat: 43.72, lng: 10.40, info: "Первый университетский ботанический сад Европы (Luca Ghini, 1544). Здесь росли одни из первых томатов.", wiki: "Pisa", wikiRu: "Пиза" },
    venedig:      { name: "Venedig", lat: 45.44, lng: 12.33, info: "Здесь печатали книгу Маттиоли – первое описание томата (1544), потом имя pomi d'oro (1554).", wiki: "Venedig", wikiRu: "Венеция" },
    antwerpen:    { name: "Antwerpen", lat: 51.22, lng: 4.40, info: "Додунс, 1554: первая книга с рисунком томата – «gulden appelen», золотые яблоки.", wiki: "Antwerpen", wikiRu: "Антверпен" },
    neapel:       { name: "Neapel", lat: 40.85, lng: 14.27, info: "Юг Италии, тогда под властью Испании. Здесь томат раньше всех стал едой – потом соус к пасте и пицце.", wiki: "Neapel", wikiRu: "Неаполь" },
    cusco:        { name: "Cusco", lat: -13.53, lng: -71.97, info: "Столица империи инков в Андах (XV–XVI век).", wiki: "Cusco", wikiRu: "Куско" },
    wien:         { name: "Wien", lat: 48.21, lng: 16.37, info: "В Австрии томат и сегодня – Paradeiser, «райское яблоко».", wiki: "Wien", wikiRu: "Вена" },
    petersburg:   { name: "Sankt Petersburg", lat: 59.94, lng: 30.31, info: "В России томат – с XVIII века, сначала как диковинка. Два имени: томат и помидор.", wiki: "Sankt Petersburg", wikiRu: "Санкт-Петербург" }
  },
  wege: [
    ["anden", "tenochtitlan", "Wildtomate"],
    ["tenochtitlan", "sevilla", "Spanier, 16. Jh."],
    ["sevilla", "neapel", "nach Italien"],
    ["venedig", "antwerpen", "pomi d'oro"],
    ["neapel", "petersburg", "помидор"]
  ],
  links: [
    { t: "„Tomate“ im Duden", url: "https://www.duden.de/rechtschreibung/Tomate", art: "woerterbuch", sp: "DE", info: "Herkunft: franz. tomate < span. tomate < Nahuatl tomatl. Синонимы: Paradeiser, Liebesapfel." },
    { t: "„Tomate“ im DWDS", url: "https://www.dwds.de/wb/Tomate", art: "woerterbuch", sp: "DE", info: "Немецкий словарь с историей слова." },
    { t: "„tomato“ – Etymonline", url: "https://www.etymonline.com/word/tomato", art: "woerterbuch", sp: "EN", info: "Английский этимологический словарь: tomatl, «the swelling fruit»." },
    { t: "Tomate – Wikipedia", url: "https://de.wikipedia.org/wiki/Tomate", art: "lexikon", sp: "DE", info: "Растение, история, сорта." },
    { t: "Томат – Википедия", url: "https://ru.wikipedia.org/wiki/Томат", art: "lexikon", sp: "RU", info: "То же по-русски." },
    { t: "Videos: Geschichte der Tomate", url: "https://www.youtube.com/results?search_query=Geschichte+der+Tomate+Doku", art: "video", sp: "DE", info: "Поиск документальных фильмов на YouTube." },
    { t: "Видео: история помидора", url: "https://www.youtube.com/results?search_query=история+помидора+как+томат+попал+в+Европу", art: "video", sp: "RU", info: "Поиск видео на YouTube по-русски." }
  ],
  raetsel: { frage: "Почему итальянцы называют помидор «золотым яблоком» – pomodoro, – если он красный?", antwort: "Первые томаты, которые увидели в Европе, часто были **жёлтые**, золотистые. Маттиоли в 1554 году писал: у одних растений плоды золотые, у других красные." }
}
,

// 2026-11-11: try und Trier – falsche Verwandte / ложные родственники
{
  id: "try-trier",
  titel: "try und Trier – ähnlich, aber nicht verwandt",
  ru: "try и Trier – похожи, но не родственники",
  wort: "try / trier (FR) / Trier",
  h: "frz",
  thema: "woerter",
  kurz: "Английское try пришло из французского trier «отбирать», а город Trier назван по кельтскому племени треверов. Сходство – случайность.",
  text: [
    "Английское **[[ton:en|try]]** («пробовать») пришло из старофранцузского **[[ton:fr|trier]]** – «отбирать, отделять, просеивать». Сначала try и значило: отделить хорошее от плохого. Отсюда «проверять», а потом – «пробовать».",
    "Французские слова попали в английский после **1066 года**, когда [[lex:normannen1066|нормандцы]] из [[ort:rouen|Rouen]] (Нормандия) завоевали Англию. Знать в [[ort:london|London]] долго говорила по-французски, и тысячи слов остались в английском навсегда.",
    "Откуда само trier – точно не известно. Возможно, от позднелатинского слова, но учёные спорят. Во французском оно живёт и сегодня: **[[ton:fr|le tri sélectif]]** – раздельный сбор мусора.",
    "А **[[ort:trier|Trier]]** на Мозеле – один из старейших городов Германии. Около **16 года до н. э.** римляне при императоре [[lex:augustus|Августе]] основали здесь город **[[ton:la|Augusta Treverorum]]** – «Августа у треверов». **Die [[lex:treverer|Treverer]]** – племя, которое жило в долине [[lex:mosel|Мозеля]]; их обычно считают кельтами.",
    "Позже от длинного римского имени осталось только **Treveris**, а из него – **Trier**. Самый известный памятник тех времён – римские ворота **die [[lex:porta_nigra|Porta Nigra]]**.",
    "Лучшее доказательство, что это разные слова: по-французски город Trier называется **[[ton:fr|Trèves]]** – совсем не похоже на глагол trier!"
  ],
  spuren: [
    ["try · trial", "Англ. trial – «проба, испытание» и «суд» (дело проверяют). Тот же корень."],
    ["die Triage", "Нем. и франц.: сортировка раненых по тяжести – от того же trier «отбирать»."],
    ["le tri · trier (FR)", "Франц. «сортировка, сортировать» – сегодня так говорят о мусоре и о почте."],
    ["Trèves (FR) · Treviri (IT)", "Так называют Trier во Франции и в Италии – видно имя треверов."]
  ],
  orte: {
    trier:  { name: "Trier", lat: 49.75, lng: 6.64, info: "Augusta Treverorum, основан римлянами около 16 г. до н. э. Porta Nigra.", wiki: "Trier", wikiRu: "Трир" },
    rouen:  { name: "Rouen (Normandie)", lat: 49.44, lng: 1.10, info: "Столица Нормандии. Отсюда в 1066 году нормандцы пошли на Англию – с французским языком.", wiki: "Rouen", wikiRu: "Руан" },
    london: { name: "London", lat: 51.51, lng: -0.13, info: "После 1066 года здесь при дворе говорили по-французски. Так trier стало английским try.", wiki: "London", wikiRu: "Лондон" }
  },
  wege: [
    ["rouen", "london", "trier → try (nach 1066)"]
  ],
  links: [
    { t: "„try“ – Etymonline", url: "https://www.etymonline.com/word/try", art: "woerterbuch", sp: "EN", info: "Английский этимологический словарь: от старофранцузского trier." },
    { t: "Trier – Wikipedia", url: "https://de.wikipedia.org/wiki/Trier", art: "lexikon", sp: "DE", info: "История города, Augusta Treverorum." },
    { t: "Трир – Википедия", url: "https://ru.wikipedia.org/wiki/Трир", art: "lexikon", sp: "RU", info: "То же по-русски." },
    { t: "Treverer – Wikipedia", url: "https://de.wikipedia.org/wiki/Treverer", art: "lexikon", sp: "DE", info: "Племя, давшее имя городу." }
  ],
  raetsel: { frage: "Как по-французски называется город Trier – и почему это доказывает, что try тут ни при чём?", antwort: "**Trèves** – от имени треверов. А глагол «отбирать» по-французски – trier. Будь это одно слово, город назывался бы так же." }
},

// 2026-11-12: Caravan / die Karawane – vom Kamelzug zum Wohnwagen
{
  id: "caravan",
  titel: "Caravan – vom Kamelzug in der Wüste zum Wohnwagen",
  ru: "Караван – от верблюдов в пустыне до жилого прицепа",
  wort: "die Karawane / caravan / van / караван",
  h: "orient",
  thema: "woerter",
  kurz: "Персидское слово «караван» прошло по Шёлковому пути, через крестоносцев, Италию и Францию – и в Англии стало жилым прицепом, а потом коротким словом van.",
  text: [
    "Начало – в [[ort:persien|Persien]] ([[lex:persien|Персии]]). На [[lex:persisch|персидском]] языке **kārwān** (کاروان) – группа людей, которые идут через пустыню вместе: купцы, паломники, верблюды. Вместе – значит безопаснее. Слово есть уже в среднеперсидском, то есть ему больше 1500 лет.",
    "Откуда само kārwān – точно не известно. Одна версия (словарь Klein) связывает его с [[lex:sanskrit|санскритским]] **karabha** «верблюд». Другая – с древнеиранскими «дело, торговля» + «идти». Это гипотезы.",
    "По [[lex:seidenstrasse|Шёлковому пути]] (**die Seidenstraße**) караваны ходили от [[ort:samarkand|Samarkand]] через Персию до [[ort:aleppo|Aleppo]] и Средиземного моря. Торговый язык этих дорог был во многом персидский – поэтому слово ушло так далеко. В арабском оно стало **qairawān** – и, по распространённому объяснению, дало имя городу **[[ort:kairouan|Kairouan]]** в Тунисе: «лагерь, стоянка».",
    "В Европу слово принесли **[[lex:kreuzzuege|крестоносцы]]** и купцы. В **XIII веке** старофранцузское **carvane, carevane**, средневековая латынь **caravana**. Итальянские купцы из [[ort:venedig|Venedig]] и Генуи торговали с Востоком – итальянское **[[ton:it|carovana]]**. Французское – **[[ton:fr|caravane]]**.",
    "В немецком **die [[ton:de|Karawane]]** известно с **XVI века** – через итальянский carovana. Интересно: ещё раньше в средневерхненемецком было слово **karabane** – «армейский обоз». В английском **[[ton:en|caravan]]** – с **1590-х годов**, из французского.",
    "А дальше англичане сделали неожиданное. В **1670-х** caravan – уже большая крытая повозка для пассажиров. В XIX веке – фургоны бродячих циркачей и цыган. В **1885 году** шотландский врач и писатель **[[lex:gordon_stables|Gordon Stables]]** заказал в [[ort:bristol|Bristol]] повозку «The Wanderer» – одну из первых, построенных **для отдыха**. В **1907 году** в Британии основан клуб караванщиков – **[[lex:caravan_club|The Caravan Club]]**. Так караван стал **жилым прицепом** – **der Wohnwagen**!",
    "А в **1829 году** англичане укоротили caravan до **[[ton:en|van]]** – крытый фургон для перевозки мебели. Отсюда и сегодняшний **der Van** (минивэн) и **[[ton:en|the camper van]]**. В последнем слоге «van» – персидский след!",
    "В немецком сегодня – оба слова рядом: **die Karawane** (верблюды, пустыня, длинная колонна машин) и **der [[ton:en|Caravan]]** (жилой прицеп). Самая большая в мире выставка жилых прицепов и автодомов – **der [[lex:caravan_salon|Caravan Salon]]** в [[ort:duesseldorf|Düsseldorf]]. Персидское слово – совсем рядом с Willich.",
    "В русском **[[ton:ru|караван]]** – с Востока; учёные спорят, пришло оно прямо через тюркские языки (тур. **kervan**) или через западные. А вот родственник, о котором мало кто знает, – **[[ton:ru|сарай]]**! См. «улики» ниже."
  ],
  spuren: [
    ["die Karawanserei · караван-сарай", "Перс. kārwān-sarāy: «караван» + **sarāy** «дворец, большой дом, постоялый двор». Здание с большим двором на дороге, где ночевали караваны."],
    ["сарай · Sarai · Бахчисарай", "То же персидское **sarāy** «дворец» через тюркские языки → русское **сарай**. Столица Золотой Орды на Волге называлась **Сарай** – «дворец»! Бахчисарай (Крым) – «дворец-сад». Так «дворец» в русском стал сараем."],
    ["das Serail · seraglio", "Тот же sarāy через турецкий и итальянский (serraglio) → немецкое **das Serail** – дворец султана."],
    ["der Van · camper van", "Англ. van (1829) – сокращение от caravan. Немецкое der Van – минивэн."],
    ["die Hunde bellen, aber die Karawane zieht weiter", "Пословица – «собака лает, а караван идёт». Есть и в немецком, и в русском, родом с Востока."]
  ],
  orte: {
    persien:   { name: "Persien (Isfahan)", lat: 32.65, lng: 51.67, info: "Родина слова kārwān. В Персии стояли сотни караван-сараев.", wiki: "Karawanserei", wikiRu: "Караван-сарай" },
    samarkand: { name: "Samarkand", lat: 39.65, lng: 66.96, info: "Большой город Шёлкового пути. Отсюда караваны шли на запад.", wiki: "Samarkand", wikiRu: "Самарканд" },
    aleppo:    { name: "Aleppo", lat: 36.20, lng: 37.16, info: "Конец караванных дорог у Средиземного моря. Здесь европейские купцы встречали караваны.", wiki: "Aleppo", wikiRu: "Алеппо" },
    kairouan:  { name: "Kairouan (Tunesien)", lat: 35.68, lng: 10.10, info: "Араб. qairawān – «лагерь, стоянка каравана». Город назван так, по распространённому объяснению, от персидского kārwān.", wiki: "Kairouan", wikiRu: "Кайруан" },
    akkon:     { name: "Akkon", lat: 32.92, lng: 35.07, info: "Крепость крестоносцев. Отсюда в XIII веке слово carvane пришло во французский.", wiki: "Akkon", wikiRu: "Акко" },
    venedig:   { name: "Venedig", lat: 45.44, lng: 12.33, info: "Купцы Венеции торговали с Востоком. Итал. carovana → нем. Karawane (XVI век).", wiki: "Venedig", wikiRu: "Венеция" },
    sarai:     { name: "Sarai (an der Wolga)", lat: 47.20, lng: 47.30, info: "Сарай-Бату – столица Золотой Орды (XIII век). Имя – персидское sarāy «дворец» → русское «сарай».", wiki: "Sarai (Stadt)", wikiRu: "Сарай-Бату" },
    bristol:   { name: "Bristol", lat: 51.45, lng: -2.59, info: "1885: здесь построили «The Wanderer» Гордона Стейблса – один из первых караванов для отдыха.", wiki: "Bristol", wikiRu: "Бристоль" },
    london:    { name: "London", lat: 51.51, lng: -0.13, info: "Caravan в английском – с 1590-х; в 1829 году сокращение van.", wiki: "London", wikiRu: "Лондон" },
    duesseldorf:{ name: "Düsseldorf", lat: 51.26, lng: 6.74, info: "Caravan Salon – самая большая выставка жилых прицепов и автодомов в мире.", wiki: "Caravan Salon", wikiRu: "Дюссельдорф" }
  },
  wege: [
    ["samarkand", "persien", "kārwān"],
    ["persien", "aleppo", "Seidenstraße"],
    ["persien", "kairouan", "arab. qairawān"],
    ["akkon", "venedig", "Kreuzzüge, 13. Jh."],
    ["venedig", "london", "caravan, 1590er"],
    ["persien", "sarai", "sarāy → сарай"],
    ["bristol", "duesseldorf", "der Caravan (Wohnwagen)"]
  ],
  links: [
    { t: "„caravan“ – Etymonline", url: "https://www.etymonline.com/word/caravan", art: "woerterbuch", sp: "EN", info: "Английский этимологический словарь: 1590-е, Persian karwan, крестоносцы." },
    { t: "„van“ – Etymonline", url: "https://www.etymonline.com/word/van", art: "woerterbuch", sp: "EN", info: "1829: van – сокращение от caravan." },
    { t: "„Karawane“ im DWDS", url: "https://www.dwds.de/wb/Karawane", art: "woerterbuch", sp: "DE", info: "Немецкий словарь с историей слова." },
    { t: "Karawane – Wiktionary", url: "https://de.wiktionary.org/wiki/Karawane", art: "woerterbuch", sp: "DE", info: "С XVI века, через итал. carovana; mhd. karabane." },
    { t: "Karawanserei – Wikipedia", url: "https://de.wikipedia.org/wiki/Karawanserei", art: "lexikon", sp: "DE", info: "Постоялые дворы для караванов, с фотографиями." },
    { t: "Караван – Википедия", url: "https://ru.wikipedia.org/wiki/Караван", art: "lexikon", sp: "RU", info: "По-русски." },
    { t: "Seidenstraße – Wikipedia", url: "https://de.wikipedia.org/wiki/Seidenstraße", art: "lexikon", sp: "DE", info: "Дороги караванов от Китая до Средиземного моря." },
    { t: "Videos: Karawanen und Seidenstraße", url: "https://www.youtube.com/results?search_query=Seidenstraße+Karawanen+Doku", art: "video", sp: "DE", info: "Поиск документальных фильмов на YouTube." },
    { t: "Видео: Великий шёлковый путь", url: "https://www.youtube.com/results?search_query=Великий+шёлковый+путь+караваны+документальный", art: "video", sp: "RU", info: "Поиск видео на YouTube по-русски." }
  ],
  raetsel: { frage: "Какое простое русское слово – «двоюродный брат» каравана и когда-то значило «дворец»?", antwort: "**сарай**! Персидское sarāy «дворец» (как в караван-сарай) → через тюркские языки → русское «сарай». Столица Золотой Орды так и называлась – Сарай." }
},

// 2026-11-12: Etymologie – die Lehre vom „wahren Wort“
{
  id: "etymologie",
  titel: "Etymologie – die Lehre vom „wahren Wort“",
  ru: "Этимология – наука об «истинном значении» слова",
  wort: "die Etymologie / etymology / этимология",
  h: "griech",
  thema: "woerter",
  kurz: "То, чем занимается Wortdetektiv, по-научному называется Etymologie. Слово греческое: «истинное» + «слово, учение».",
  text: [
    "**die [[ton:de|Etymologie]]** (этимология) – наука о происхождении слов: откуда слово пришло, что значило сначала и как менялось. Именно этим и занимается наш **der Wortdetektiv**.",
    "Слово – [[lex:altgriechisch|древнегреческое]]: **[[ton:el|ἐτυμολογία]]** (etymología) = **étymon** «истинное (значение слова)» + **lógos** «слово, учение». От прилагательного **étymos** «истинный, настоящий». Буквально: **учение об истинном смысле слова**.",
    "Греки верили: в каждом слове спрятан его «настоящий» смысл, и его можно найти. Об этом спорит уже **[[lex:platon|Платон]]** в диалоге **«[[lex:kratylos|Кратил]]»** (около **IV века до н. э.**, [[ort:athen|Athen]]): даны ли имена вещам «по природе» или по договорённости людей? Слово etymologia особенно любили философы-**[[lex:stoiker|стоики]]**.",
    "[[lex:roemer|Римляне]] взяли слово в [[lex:latein|латынь]]: **[[ton:la|etymologia]]**. **[[lex:cicero|Цицерон]]** в [[ort:rom|Rom]] даже пытался перевести его по-латински – **veriloquium**, «истинноречие». Не прижилось. Учёный **[[lex:varro|Варрон]]** написал целую книгу о происхождении латинских слов – «De lingua Latina».",
    "Самая знаменитая книга с этим словом в названии – **«Etymologiae»** епископа **[[lex:isidor|Исидора Севильского]]** ([[ort:sevilla|Sevilla]], около **630 года**). Это энциклопедия всего знания того времени, объяснённого через слова. Её переписывали и читали всё Средневековье. Многие его объяснения сегодня кажутся смешными – тогда этимология была больше игрой ума, чем наукой.",
    "Настоящей наукой этимология стала только в **XIX веке**. Немецкие учёные – **[[lex:grimm|братья Гримм]]**, **[[lex:bopp|Франц Бопп]]** – сравнили много языков и нашли законы: как звуки меняются правильно, по правилам. Например, лат. **pater** – нем. **Vater** – англ. **father** ([[lex:grimmsches_gesetz|закон Гримма]]). С тех пор этимолог – действительно **детектив**: он не угадывает, а доказывает по уликам.",
    "Так что Wortdetektiv и Etymologie – одно и то же: «Wortdetektiv» – название для игры и для внуков, а «Etymologie» – название науки."
  ],
  spuren: [
    ["das Etymon", "Лингвисты и сегодня так называют «исходное слово», от которого произошло другое: etymon от Karawane – перс. kārwān."],
    ["-logie · -логия", "Греч. lógos «слово, учение»: die Biologie (bíos «жизнь»), die Geologie (gē «земля»), die Zoologie, die Psychologie – биология, геология и т. д."],
    ["die Logik · der Dialog · das Logo", "Тоже от lógos: Logik – «наука о правильной мысли», Dialog – «разговор двоих», Logo – «знак-слово»."],
    ["der Prolog · der Epilog", "pro- «перед» + lógos – слово перед (пьесой); epi- «после» – слово после."]
  ],
  orte: {
    athen:   { name: "Athen", lat: 37.98, lng: 23.73, info: "Платон, диалог «Кратил»: откуда у вещей имена? Здесь же – стоики (Stoa – «портик»).", wiki: "Kratylos", wikiRu: "Кратил (диалог)" },
    rom:     { name: "Rom", lat: 41.90, lng: 12.50, info: "Варрон «De lingua Latina», Цицерон: etymologia → veriloquium.", wiki: "Marcus Terentius Varro", wikiRu: "Марк Теренций Варрон" },
    sevilla: { name: "Sevilla", lat: 37.39, lng: -5.99, info: "Исидор Севильский, «Etymologiae» (около 630 г.) – энциклопедия Средневековья.", wiki: "Isidor von Sevilla", wikiRu: "Исидор Севильский" },
    kassel:  { name: "Kassel", lat: 51.31, lng: 9.48, info: "Здесь долго жили и работали братья Гримм. Закон Гримма (1822) – начало научной этимологии.", wiki: "Brüder Grimm", wikiRu: "Братья Гримм" }
  },
  wege: [
    ["athen", "rom", "etymologia"],
    ["rom", "sevilla", "Etymologiae, ~630"],
    ["sevilla", "kassel", "Wissenschaft, 19. Jh."]
  ],
  links: [
    { t: "Etymologie – Wikipedia", url: "https://de.wikipedia.org/wiki/Etymologie", art: "lexikon", sp: "DE", info: "Что такое этимология, история науки." },
    { t: "Этимология – Википедия", url: "https://ru.wikipedia.org/wiki/Этимология", art: "lexikon", sp: "RU", info: "То же по-русски." },
    { t: "„Etymologie“ im DWDS", url: "https://www.dwds.de/wb/Etymologie", art: "woerterbuch", sp: "DE", info: "Немецкий словарь – и там же этимологический словарь Пфайфера." },
    { t: "„etymology“ – Etymonline", url: "https://www.etymonline.com/word/etymology", art: "woerterbuch", sp: "EN", info: "Английский этимологический словарь о самом слове." },
    { t: "Videos: Was ist Etymologie?", url: "https://www.youtube.com/results?search_query=Was+ist+Etymologie+Wortherkunft", art: "video", sp: "DE", info: "Поиск видео на YouTube." }
  ],
  raetsel: { frage: "Что общего у слов Biologie, Logik, Dialog и Etymologie?", antwort: "Греческое **lógos** – «слово, учение, разум». А etymo- – «истинный»: Etymologie – «учение об истинном слове»." }
},

// 2026-11-12: Die falschen Freunde – Wörter, die täuschen
{
  id: "falsche_freunde",
  titel: "Die falschen Freunde – Wörter, die täuschen",
  ru: "Ложные друзья – слова, которые обманывают",
  wort: "die falschen Freunde / false friends / ложные друзья переводчика",
  h: "unklar",
  thema: "woerter",
  kurz: "Слово выглядит знакомо – и мы уверены, что понимаем его. А оно значит совсем другое. Лингвисты называют такие слова «ложными друзьями».",
  text: [
    "**die falschen Freunde** (ложные друзья переводчика) – слова двух языков, которые пишутся или звучат почти одинаково, но значат разное. Часто у них **общий предок**, но в каждом языке слово пошло своей дорогой.",
    "**Обман глаз: electricity.** Кажется, что это «electric city» – электрический город. Но слово делится иначе: **electric + -ity**. Суффикс -ity – это латинское **-itas**, немецкое **-ität**, русское **-ость**: electricity = **die Elektrizität**, как university = **die Universität**, quality = **die Qualität**. Ударение: [[ton:en|electricity]] – «илек-ТРИ-сэти».",
    "**Английский ↔ немецкий:** **[[ton:en|become]]** – не «bekommen», а **werden** (стать). «I become a doctor» = «Ich werde Arzt». Немецкое bekommen по-английски – **get**.",
    "**[[ton:en|gift]]** – это **das Geschenk** (подарок). А **das Gift** по-немецки – яд! Корень один – **geben** (давать): Gift сначала значило «то, что дают» (дача лекарства), потом – «смертельная доза». Старый смысл живёт в слове **die Mitgift** – приданое.",
    "**[[ton:en|chef]]** – это **der Koch** (повар), а **der Chef** – начальник. Оба от французского **chef** «голова» (лат. caput): шеф-повар – «голова кухни».",
    "**[[ton:en|handy]]** – «удобный, практичный» (praktisch). А мобильный телефон, **das Handy**, англичане называют **mobile phone**: «Handy» – немецкое изобретение, англичане его не понимают.",
    "**[[ton:en|brave]]** – **mutig** (смелый), а немецкое **brav** – «послушный, хороший» (ребёнок). **[[ton:en|sensible]]** – **vernünftig** (разумный), а **sensibel** – «чувствительный».",
    "**Немецкий ↔ русский:** **die Familie** – семья, а **фамилия** по-немецки – **der Nachname**. Оба слова от латинского **familia** «семья, домашние».",
    "**das Magazin** – журнал или склад, а **магазин** по-немецки – **das Geschäft**, **der Laden**. Корень арабский: **makhāzin** «склады».",
    "**der Dom** – собор, а **дом** – **das Haus**. И тут они настоящие родственники: латинское **domus** «дом» → **Domus Dei** «дом Бога» → der Dom. А русское «дом» – из того же древнего индоевропейского корня.",
    "**der Artist** по-немецки – артист цирка (акробат, жонглёр). А **артист** театра или кино – **der Schauspieler**.",
    "Совет: если слово «слишком знакомое» – остановитесь и проверьте. Именно здесь делают самые смешные ошибки."
  ],
  spuren: [
    ["electricity ≠ electric city", "electric + -ity (-ität, -ость) = die Elektrizität."],
    ["become ≠ bekommen", "become = werden · bekommen = get."],
    ["gift ≠ das Gift", "gift = das Geschenk · das Gift = яд (EN poison). Общий корень geben; die Mitgift – приданое."],
    ["chef ≠ der Chef", "chef = der Koch · der Chef = boss. Оба от франц. chef «голова»."],
    ["handy ≠ das Handy", "handy = praktisch · das Handy = mobile phone."],
    ["die Familie ≠ фамилия", "die Familie = семья · фамилия = der Nachname."],
    ["das Magazin ≠ магазин", "das Magazin = журнал, склад · магазин = das Geschäft, der Laden."],
    ["der Dom ≠ дом", "der Dom = собор · дом = das Haus. Но корень общий: лат. domus."]
  ],
  links: [
    { t: "Falscher Freund – Wikipedia", url: "https://de.wikipedia.org/wiki/Falscher_Freund", art: "lexikon", sp: "DE", info: "Что такое falsche Freunde, много примеров." },
    { t: "Ложные друзья переводчика – Википедия", url: "https://ru.wikipedia.org/wiki/Ложные_друзья_переводчика", art: "lexikon", sp: "RU", info: "То же по-русски, примеры из многих языков." },
    { t: "Videos: falsche Freunde Englisch", url: "https://www.youtube.com/results?search_query=falsche+Freunde+Englisch+Deutsch", art: "video", sp: "DE", info: "Поиск видео на YouTube." }
  ],
  raetsel: { frage: "Англичанин хочет сказать по-немецки «у меня для тебя подарок» и говорит: «Ich habe ein Gift für dich». Что услышит немец? И что значит английское «I will become a beer»?", antwort: "Немец услышит: «У меня для тебя **яд**!» Правильно: «Ich habe **ein Geschenk** für dich». А «I will become a beer» – «я **стану** пивом». Правильно: **I will get a beer** – «Ich bekomme ein Bier»." }
}

// 2026-11-14: die Lehnübersetzung – Wort für Wort übersetzt (калька)
,{
  id: "lehnuebersetzung",
  titel: "Die Lehnübersetzung – Wort für Wort übersetzt",
  ru: "Калька – когда переводят слово в слово",
  wort: "die Lehnübersetzung / calque / калька",
  h: "frz",
  thema: "woerter",
  kurz: "Выражение переводят из чужого языка слово в слово – и оно приживается. Так в русский пришли многие «старинные» вежливые обороты, а в немецкий – Wolkenkratzer и Fernsehen.",
  text: [
    "**die Lehnübersetzung** (калька) – слово или выражение, переведённое из чужого языка **по частям, слово в слово**. Чужого слова не видно, а «скелет» у него чужой. Само слово «калька» – французское **[[ton:fr|calque]]**: прозрачная бумага, через которую копируют рисунок.",
    "В **XVIII–XIX веках** русское дворянство в [[ort:petersburg|Sankt Petersburg]] и Москве говорило по-французски лучше, чем по-русски. Вежливые обороты переводили прямо с французского, и они вошли в русский язык. Поэтому старый вежливый русский так похож на подстрочник.",
    "**«Имею честь»** – франц. **[[ton:fr|j'ai l'honneur]]**, по-немецки **Ich habe die Ehre**. **«Иметь место»** – франц. **[[ton:fr|avoir lieu]]** (буквально «иметь место») – по-немецки **stattfinden**. **«Произвести впечатление»** – франц. **faire impression**, по-немецки **einen Eindruck machen**. **«Смею спросить»** – как английское **[[ton:en|May I ask?]]** и немецкое **Darf ich fragen?**",
    "**«Не в своей тарелке»** – знаменитая ошибка. Французское **ne pas être dans son assiette** значило «быть не в своём положении, не в духе»: **assiette** – и «тарелка», и «положение, посадка (в седле)». Перевели как «тарелка» – и ошибка прижилась навсегда.",
    "**Немецкий тоже полон калек.** **der Wolkenkratzer** = англ. **[[ton:en|skyscraper]]** (sky – небо, scrape – скрести) = русское **небоскрёб**: одно слово, три кальки! **das Fernsehen** = греч. tele «далеко» + лат. visio «зрение» – **television**. **die Halbinsel** = лат. **paen-insula** «почти-остров» = русское **полуостров**. **das Wochenende** = англ. **[[ton:en|weekend]]**.",
    "**И из немецкого – в русский:** **die Weltanschauung** → **мировоззрение** (Welt – мир, Anschauung – воззрение); **der Übermensch** (Ницше) → **сверхчеловек**. Даже **«насекомое»** – калька с латинского **insectum** «насечённое» (у насекомых тело как бы разрезано на части).",
    "**Калька в обратную сторону.** Дети, которые выросли в Германии, думают уже по-немецки и переводят на русский дословно: **«Почему ты двигаешь вину на меня?»** – это **Warum schiebst du die Schuld auf mich?** (по-русски: «Почему ты меня обвиняешь? / сваливаешь вину на меня?»). **«Я позвоню тебе назад»** – **Ich rufe dich zurück** (по-русски: «я перезвоню»). **«Я имею день рождения»** – **Ich habe Geburtstag** («у меня день рождения»). **«Поедем с автобусом»** – **mit dem Bus fahren** («поедем на автобусе»). Лингвисты называют это **die Interferenz** – один язык «просвечивает» сквозь другой.",
    "**Совет для учёбы:** подстрочник (дословный перевод) помогает понять, **как устроена** чужая фраза – как на карточках в SprachBox: «Я есть смотрящий для одна куртка» = **I'm looking for a jacket**. Но запоминать надо нормальный перевод: «Я ищу куртку»."
  ],
  spuren: [
    ["имею честь ← j'ai l'honneur", "DE: Ich habe die Ehre. Вежливость XIX века – из французского."],
    ["иметь место ← avoir lieu", "DE: stattfinden (statt – место, finden – находить)."],
    ["не в своей тарелке ← dans son assiette", "assiette – «тарелка» и «положение»: ошибка перевода прижилась."],
    ["der Wolkenkratzer = skyscraper = небоскрёб", "Одна идея в трёх языках: «скребущий небо (облака)»."],
    ["die Halbinsel = paeninsula = полуостров", "Латинское paene «почти» + insula «остров»."],
    ["die Weltanschauung → мировоззрение", "Немецкое слово, переведённое на русский по частям."],
    ["Schuld schieben → «двигать вину»", "Калька наоборот: немецкий «просвечивает» в русской речи (die Interferenz)."]
  ],
  orte: {
    paris:      { name: "Paris", lat: 48.86, lng: 2.35, info: "Отсюда шла мода на французский язык при всех дворах Европы.", wiki: "Französische Sprache", wikiRu: "Французский язык" },
    petersburg: { name: "Sankt Petersburg", lat: 59.94, lng: 30.31, info: "Дворянство говорило по-французски; вежливые обороты переводили на русский дословно.", wiki: "Gallomanie", wikiRu: "Галломания" }
  },
  wege: [
    ["paris", "petersburg", "j'ai l'honneur → имею честь"]
  ],
  links: [
    { t: "Lehnübersetzung – Wikipedia", url: "https://de.wikipedia.org/wiki/Lehnübersetzung", art: "lexikon", sp: "DE", info: "Что такое Lehnübersetzung, много немецких примеров." },
    { t: "Калька (лингвистика) – Википедия", url: "https://ru.wikipedia.org/wiki/Калька_(лингвистика)", art: "lexikon", sp: "RU", info: "Кальки в русском языке, примеры." },
    { t: "Interferenz (Linguistik) – Wikipedia", url: "https://de.wikipedia.org/wiki/Interferenz_(Linguistik)", art: "lexikon", sp: "DE", info: "Когда один язык «просвечивает» в другом." },
    { t: "Videos: Lehnübersetzung", url: "https://www.youtube.com/results?search_query=Lehnübersetzung+Beispiele", art: "video", sp: "DE", info: "Поиск видео на YouTube." }
  ],
  raetsel: { frage: "Внук говорит: «Бабушка, я завтра имею день рождения, мы поедем с автобусом в Krefeld». Какие две немецкие фразы «просвечивают» в этой речи? Как сказать по-русски?", antwort: "**Ich habe morgen Geburtstag** и **mit dem Bus fahren**. По-русски: «**У меня** завтра день рождения, мы поедем **на автобусе** в Krefeld»." }
}

,

// 2026-11-17: Die Toponymie – die Lehre von den Ortsnamen (Gruppe „die Toponymie – die Ortsnamen“)
{
  id: "toponymie",
  titel: "Die Toponymie – die Lehre von den Ortsnamen",
  ru: "Топонимика – наука об именах мест: городов, стран, рек и гор",
  wort: "die Toponymie / toponymy / топонимика",
  h: "griech",
  thema: "toponymie",
  kurz: "Греческое tópos «место» + ónyma «имя»: наука о том, откуда у городов, стран, рек и гор их имена.",
  text: [
    "**die [[ton:de|Toponymie]]** (произносится «то-по-ню-МИ», ударение на последний слог) – от греческого **tópos** «место» (отсюда же **die Topografie**) и **ónyma** «имя» (как в **das Synonym** и **anonym**). По-немецки её ещё называют **die Ortsnamenkunde** – «наука об именах мест».",
    "**Внимание, по-русски иначе:** наука называется **топонимика**, а **топонимия** – это сами названия какой-то местности, их совокупность. В немецком **die Toponymie** (или **die Toponomastik**) – и то, и другое.",
    "Имена мест – самые старые слова языка. Город могли перестроить, народ мог смениться, а имя остаётся. Поэтому в названиях сохраняются языки, на которых здесь давно никто не говорит: латынь римлян, кельтский, древнесаксонский, славянский.",
    "Два примера от римлян: **[[ort:koeln|Köln]]** ← латинское **Colonia** – «колония», поселение римских граждан (отсюда же **die Kolonie**). **[[ort:koblenz|Koblenz]]** ← латинское **Confluentes** – «сливающиеся»: здесь Mosel впадает в Rhein, у **das Deutsche Eck**.",
    "Окончания немецких названий – как подсказки сыщику: **-burg** (die Burg – крепость: Hamburg, Magdeburg), **-furt** (die Furt – брод: [[ort:frankfurt|Frankfurt]], Erfurt), **-dorf** (das Dorf – деревня: Düsseldorf), **-heim** (das Heim – дом, поселение: Mannheim), **-feld** (das Feld – поле), **-bach** (der Bach – ручей), **-berg** (der Berg – гора).",
    "На востоке Германии много славянских имён – там когда-то жили славяне: окончания **-itz** и **-ow**, например [[ort:chemnitz|Chemnitz]] или Pankow в Берлине.",
    "У науки есть разделы: имена рек и озёр – **die Hydronymie** (греч. hýdor «вода»), имена гор – **die Oronymie** (греч. óros «гора»). Названия рек обычно самые древние – часто старше всех народов, которые потом жили на их берегах."
  ],
  spuren: [
    ["die Topografie", "tópos «место» + gráphein «писать»: описание местности."],
    ["das Synonym · anonym", "ónyma «имя»: syn- «вместе» → другое слово с тем же значением; an- «без» → без имени."],
    ["die Utopie", "u- «не» + tópos: «место, которого нет». Так назвал свою книгу Томас Мор (1516)."],
    ["Frankfurt", "die Furt der Franken – «брод франков» через Main."]
  ],
  orte: {
    koeln:     { name: "Köln", lat: 50.9413, lng: 6.9583, info: "Лат. Colonia – римская колония на Rhein.", wiki: "Köln", wikiRu: "Кёльн" },
    koblenz:   { name: "Koblenz – das Deutsche Eck", lat: 50.3644, lng: 7.6066, info: "Лат. Confluentes – «сливающиеся»: Mosel впадает в Rhein.", wiki: "Koblenz", wikiRu: "Кобленц" },
    frankfurt: { name: "Frankfurt am Main", lat: 50.1109, lng: 8.6821, info: "die Furt der Franken – брод франков через Main.", wiki: "Frankfurt am Main", wikiRu: "Франкфурт-на-Майне" },
    chemnitz:  { name: "Chemnitz", lat: 50.8278, lng: 12.9214, info: "Славянское имя (по реке Chemnitz) – окончание -itz.", wiki: "Chemnitz", wikiRu: "Хемниц" }
  },
  wege: [],
  links: [
    { t: "Toponymie – Wikipedia", url: "https://de.wikipedia.org/w/index.php?search=Toponymie&go=Go", art: "lexikon", sp: "DE", info: "Что такое Toponymie / Ortsnamenkunde." },
    { t: "Топонимика – Википедия", url: "https://ru.wikipedia.org/wiki/Топонимика", art: "lexikon", sp: "RU", info: "То же по-русски." },
    { t: "„Toponymie“ im DWDS", url: "https://www.dwds.de/wb/Toponymie", art: "woerterbuch", sp: "DE", info: "Немецкий словарь." },
    { t: "Videos: Woher kommen Ortsnamen?", url: "https://www.youtube.com/results?search_query=Woher+kommen+Ortsnamen+Bedeutung", art: "video", sp: "DE", info: "Поиск видео на YouTube." }
  ],
  raetsel: { frage: "Что значит название **Frankfurt**? Подсказка: die Furt.", antwort: "**die Furt der Franken** – «брод франков»: место, где франки переходили реку Main вброд." }
}
,

// 2026-11-17: Hannover – am hohen Ufer der Leine
{
  id: "hannover",
  titel: "Hannover – die Siedlung am hohen Ufer",
  ru: "Ганновер – поселение «на высоком берегу» реки Leine",
  wort: "Hannover / Hanover / Ганновер",
  h: "germ",
  thema: "toponymie",
  gruppe: "staedte",
  kurz: "Старое имя Honovere обычно толкуют как «hohes Ufer» – высокий, сухой берег реки Leine. Толкование распространённое, но учёные о нём спорят.",
  text: [
    "Ганновер начинался в Средние века как маленькая деревня перевозчиков и рыбаков на восточном берегу реки [[ort:hohesufer|Leine]]. Место выбрали не случайно: высокая сухая терраса над рекой, которую не заливало при паводке.",
    "Около **1150 года** в латинском тексте упоминается **vicus Honovere** – «поселение Honovere». На средненижненемецком **hō, hōch** – «высокий», а **ōver** – «берег» (сравните нидерландское **oever** – берег). Получается **«am hohen Ufer»** – «на высоком берегу».",
    "Учёные спорят, точно ли это так, поэтому правильнее говорить «вероятно». Но место в старом городе и сегодня называется **[[ort:hohesufer|Am Hohen Ufer]]** – там стоит Historisches Museum.",
    "В **1241 году** герцог **Otto das Kind** (Оттон Дитя), внук Генриха Льва, дал Ганноверу городские права – **das Stadtrecht**.",
    "Двойное **nn** – немецкое написание; по-английски традиционно пишут **Hanover**. С **1714 по 1837 год** курфюрсты, а потом короли Ганновера были одновременно королями Великобритании (**die Personalunion**): первым был **Georg I.**, уехавший в [[ort:london|London]]. Поэтому города с именем Hanover есть и в США, и в Канаде."
  ],
  spuren: [
    ["das Ufer · oever", "Нижненемецкое ōver, нидерландское oever – «берег»: та же основа, что во второй части Honovere."],
    ["hoch · hohe", "Средненижненем. hō / hōch – «высокий»: первая часть имени."],
    ["Hanover (USA, Kanada)", "Названы в честь Ганноверской династии английских королей."]
  ],
  orte: {
    hohesufer: { name: "Hannover – Am Hohen Ufer", lat: 52.3713, lng: 9.7322, info: "Высокий берег Leine – здесь возникло поселение Honovere.", wiki: "Hannover", wikiRu: "Ганновер" },
    london:    { name: "London", lat: 51.5074, lng: -0.1278, info: "1714: курфюрст Ганновера стал королём Великобритании – Georg I.", wiki: "Personalunion zwischen Großbritannien und Hannover", wikiRu: "Ганноверская династия" }
  },
  wege: [
    ["hohesufer", "london", "1714 Georg I."]
  ],
  links: [
    { t: "Hannover – Wikipedia", url: "https://de.wikipedia.org/wiki/Hannover", art: "lexikon", sp: "DE", info: "Город, история, имя Honovere." },
    { t: "Ганновер – Википедия", url: "https://ru.wikipedia.org/wiki/Ганновер", art: "lexikon", sp: "RU", info: "То же по-русски." },
    { t: "Am Hohen Ufer – Wikipedia", url: "https://de.wikipedia.org/w/index.php?search=Hohes+Ufer+Hannover&go=Go", art: "lexikon", sp: "DE", info: "Место, где начинался город." },
    { t: "Videos: Geschichte Hannovers", url: "https://www.youtube.com/results?search_query=Geschichte+Hannover+Doku", art: "video", sp: "DE", info: "Поиск видео на YouTube." }
  ],
  raetsel: { frage: "Почему первые жители поселились именно на высоком берегу?", antwort: "Leine часто разливалась. На высокой сухой террасе дома не заливало, а рядом было удобно переправляться через реку – здесь жили перевозчики и рыбаки." }
}
,

// 2026-11-17: Die Leine – der Fluss, der kein Seil ist
{
  id: "leine",
  titel: "Die Leine – ein Fluss, der kein Seil ist",
  ru: "Лайне – река, которая не «верёвка»",
  wort: "die Leine (Fluss) / die Leine (Seil)",
  h: "unklar",
  thema: "toponymie",
  gruppe: "fluesse",
  kurz: "Река Leine звучит как die Leine «верёвка, поводок» – но это совпадение. Древнесаксонское имя реки – Lagina.",
  text: [
    "**die Leine** – река в Тюрингии и Нижней Саксонии, длиной около **281 км**. Она начинается в городе [[ort:leinefelde|Leinefelde]] (край Eichsfeld), течёт через [[ort:goettingen|Göttingen]] и [[ort:hannover_l|Hannover]] и впадает слева в [[ort:aller|Aller]], а Aller – в Weser.",
    "Обычное слово **die Leine** – «верёвка, шнур, поводок» (**die Hundeleine**, **die Wäscheleine**) – идёт от древневерхненемецкого **līna** и родственно слову **das Leinen** – «лён, льняное полотно»: верёвки делали из льна. Английское **line** и латинское **linum** «лён» – той же семьи.",
    "А у реки имя совсем другое: по-древнесаксонски она называлась **Lagina** (или **Legina**). Со временем оно стянулось в **Leine** – и случайно совпало со словом «верёвка». Это **ложный родственник**, как try и Trier.",
    "Что значит **Lagina** – надёжно не известно. Названия рек – самые древние имена в языке, нередко старше германских племён. Есть разные гипотезы, но доказанного толкования нет.",
    "Город **Leinefelde** назван по реке: в нём **das Feld** – «поле» у Leine. А в Ганновере Leine течёт мимо места **Am Hohen Ufer**, где начинался город (смотри дело «Hannover»)."
  ],
  spuren: [
    ["die Leine (Seil)", "Древневерхненем. līna ← das Leinen «лён»: верёвки из льна. Англ. line, лат. linum. С рекой не родня!"],
    ["das Linoleum", "Лат. linum «лён» + oleum «масло»: первый линолеум делали из льняного масла."],
    ["Lagina → Leine", "Древнесаксонская форма имени реки."]
  ],
  orte: {
    leinefelde: { name: "Leinefelde (Quelle)", lat: 51.3889, lng: 10.3256, info: "Здесь начинается Leine. Город назван по реке.", wiki: "Leinefelde", wikiRu: "Лайнефельде" },
    goettingen: { name: "Göttingen", lat: 51.5413, lng: 9.9158, info: "Университетский город на Leine.", wiki: "Göttingen", wikiRu: "Гёттинген" },
    hannover_l: { name: "Hannover", lat: 52.3713, lng: 9.7322, info: "Am Hohen Ufer – высокий берег Leine.", wiki: "Hannover", wikiRu: "Ганновер" },
    aller:      { name: "Mündung in die Aller", lat: 52.70, lng: 9.62, info: "Около Schwarmstedt Leine впадает в Aller, а та – в Weser.", wiki: "Aller (Fluss)", wikiRu: "Аллер" }
  },
  wege: [
    ["leinefelde", "goettingen", "Leine"],
    ["goettingen", "hannover_l", "Leine"],
    ["hannover_l", "aller", "Leine"]
  ],
  links: [
    { t: "Leine (Fluss) – Wikipedia", url: "https://de.wikipedia.org/w/index.php?search=Leine+Aller+Fluss&go=Go", art: "lexikon", sp: "DE", info: "Река, её путь и притоки." },
    { t: "Лайне – Википедия", url: "https://ru.wikipedia.org/wiki/Лайне", art: "lexikon", sp: "RU", info: "То же по-русски." },
    { t: "„Leine“ im DWDS", url: "https://www.dwds.de/wb/Leine", art: "woerterbuch", sp: "DE", info: "Слово die Leine «верёвка» и его история." },
    { t: "Leine auf der Karte", url: "https://www.openstreetmap.org/search?query=Leine%20Fluss", art: "karte", sp: "DE", info: "Найти реку на карте OpenStreetMap." }
  ],
  raetsel: { frage: "Что общего у верёвки **die Leine** и **das Linoleum**?", antwort: "**Лён.** Верёвка die Leine – от das Leinen (лён), а Linoleum – от латинского linum «лён» + oleum «масло». А река Leine к ним не относится – её древнее имя Lagina." }
},

{
  // 2026-11-19: mit Claude – Entdeckung des Autors: yesterday = gestern
  id: "yesterday",
  titel: "gestern → yesterday: das deutsche G wird zum englischen Y",
  ru: "Почему немецкое gestern по-английски yesterday – и ещё десяток таких пар",
  wort: "yesterday / gestern",
  h: "germ",
  thema: "woerter",
  kurz: "Английский не «исковеркал» немецкий: оба языка – дети одного германского праязыка, и у каждого свои привычки менять звуки.",
  text: [
    "Слово **[[ton:en|yesterday]]** кажется совсем чужим. Но разрежем его: **yester** + **day**. day – это der Tag. А yester – это наше **[[ton:de|gestern]]**!",
    "В [[lex:altenglisch|древнеанглийском]] (около 450–1100 гг.) «вчера» писалось **geostran dæg** – «вчерашний день». Буква g ещё стояла, но перед гласными e и i англосаксы уже произносили её мягко, как «й». Со временем и написание поменялось: **g → y**. Так gestern превратилось в yester-.",
    "Это не случайность, а **правило**: немецкое **g** в начале слова перед e, i часто = английское **y**. **gelb** – [[ton:en|yellow]], **gähnen** – [[ton:en|yawn]], **das Garn** – [[ton:en|yarn]], **der Garten** – [[ton:en|yard]] (двор). Зная правило, можно угадывать слова!",
    "**А теперь шутка наоборот.** Во второй половине того же слова «исковеркал» как раз **немецкий**. В германском праязыке было *dagaz с буквой d. Английский её сохранил – **day**, а немецкий около 500–800 гг. превратил d в t – **Tag**. Это называется die zweite Lautverschiebung (второе передвижение согласных). Поэтому: Tag – day, Tochter – daughter, tief – deep, trinken – drink.",
    "**Кто кому родня.** Англичане не брали немецкий язык. Около 450 года [[ort:angeln|англы]] и [[ort:sachsen|саксы]] переплыли [[lex:nordsee|Северное море]] в Британию (см. историю «English»). Немецкий и английский – **двоюродные братья**: у них общий дед – германский праязык. А после [[lex:normannen1066|1066 года]] норманны принесли в английский тысячи французских и латинских слов – поэтому сегодня английский так не похож на немецкий."
  ],
  spuren: [
    ["gestern – yesterday", "g → y: древнеангл. geostran, нем. gestern."],
    ["gelb – yellow", "g → y. Ср. русское «жёлтый» – тоже родственник (индоевроп. корень *ghel- «блестящий»)."],
    ["gähnen – yawn", "g → y: зевать."],
    ["der Garten – yard", "g → y: двор, участок. Английское garden пришло позже через французский – тоже родственник!"],
    ["der Tag – day", "d → t: тут изменился немецкий (die zweite Lautverschiebung)."],
    ["die Tochter – daughter · tief – deep", "Та же пара d ↔ t."]
  ],
  orte: {
    angeln:  { name: "Angeln", lat: 54.70, lng: 9.75, info: "Родина англов (Шлезвиг-Гольштейн).", wiki: "Angeln (Halbinsel)", wikiRu: "Ангельн" },
    sachsen: { name: "Land der Sachsen", lat: 53.30, lng: 8.80, info: "Откуда пришли саксы (нынешняя Нижняя Саксония).", wiki: "Niedersachsen", wikiRu: "Нижняя Саксония" },
    england: { name: "England", lat: 52.40, lng: -1.20, info: "Здесь из языка англов и саксов вырос английский.", wiki: "England", wikiRu: "Англия" }
  },
  wege: [
    ["angeln", "england", "Angeln"],
    ["sachsen", "england", "Sachsen"]
  ],
  links: [
    { t: "„yesterday“ – Etymonline", url: "https://www.etymonline.com/word/yesterday", art: "woerterbuch", sp: "EN", info: "Английский этимологический словарь: история слова." },
    { t: "„gestern“ im DWDS", url: "https://www.dwds.de/wb/gestern", art: "woerterbuch", sp: "DE", info: "Немецкий словарь с происхождением слова." },
    { t: "Altenglische Sprache – Wikipedia", url: "https://de.wikipedia.org/wiki/Altenglische_Sprache", art: "lexikon", sp: "DE", info: "Древнеанглийский язык." },
    { t: "Древнеанглийский язык – Википедия", url: "https://ru.wikipedia.org/wiki/Древнеанглийский_язык", art: "lexikon", sp: "RU", info: "То же по-русски." },
    { t: "Zweite Lautverschiebung – Wikipedia", url: "https://de.wikipedia.org/wiki/Zweite_Lautverschiebung", art: "lexikon", sp: "DE", info: "Почему немецкий говорит Tag, а английский day." }
  ],
  raetsel: { frage: "Немецкое **gelb** по-английски … ? А немецкое **die Tür** (подсказка: t → d)?", antwort: "**yellow** (g → y) и **door** (t → d). Правила работают!" }
},

{
  // 2026-11-19: mit Claude – Notiz: фраер ← der Freier
  id: "fraer",
  titel: "фраер ← der Freier: vom Bräutigam zum „Fraer“",
  ru: "Фраер – не от frei, а от der Freier «жених, ухажёр»",
  wort: "der Freier / фраер",
  h: "germ",
  thema: "woerter",
  kurz: "Русское «фраер» пришло из немецкого der Freier («жених, ухажёр») – через воровской немецкий и идиш. С frei оно в далёком родстве.",
  text: [
    "**der [[ton:de|Freier]]** в обычном немецком – **жених, ухажёр**. Глагол **[[ton:de|freien]]** (устаревшее) – свататься: «um ein Mädchen freien».",
    "В воровском немецком жаргоне (**das Rotwelsch**) и в языке **идиш** der Freier стал значить **клиента проститутки**, а отсюда – **простака, жертву обмана**. Значение «клиент проститутки» есть в разговорном немецком и сегодня.",
    "Через идиш слово попало в русский блатной жаргон: **фраер** – «чужой, не из воровского мира, лох». Позже – ещё и «щёголь, франт», отсюда **фраериться**.",
    "**А при чём тут frei?** Слова **[[ton:de|frei]]**, **der [[ton:de|Freund]]** и **freien** восходят к одному индоевропейскому корню со значением **«любить»**. «Свободными» сначала называли **своих, любимых** – членов рода, в отличие от рабов. Поэтому der Freier и frei – дальние родственники, но «фраер» пришёл через **ухажёра**, а не через **свободу**."
  ],
  spuren: [
    ["der Freier – фраер", "Жених, ухажёр → (жаргон) клиент → простак → «фраер»."],
    ["freien – свататься", "Устаревший глагол: um eine Frau freien."],
    ["frei · der Freund · free · friend", "Один корень «любить»: свободный = «свой, любимый»; друг = «тот, кто любит»."],
    ["der Friede", "По распространённому объяснению – тот же корень: мир между «своими»."]
  ],
  links: [
    { t: "„Freier“ im DWDS", url: "https://www.dwds.de/wb/Freier", art: "woerterbuch", sp: "DE", info: "Немецкий словарь: значения и история слова." },
    { t: "„frei“ im DWDS", url: "https://www.dwds.de/wb/frei", art: "woerterbuch", sp: "DE", info: "Происхождение frei – корень «любить»." },
    { t: "Фраер – Викисловарь", url: "https://ru.wiktionary.org/wiki/фраер", art: "woerterbuch", sp: "RU", info: "Значения и этимология по-русски." },
    { t: "„free“ – Etymonline", url: "https://www.etymonline.com/word/free", art: "woerterbuch", sp: "EN", info: "Free = «дорогой, любимый, свой»." }
  ],
  raetsel: { frage: "Какое немецкое слово – «брат» слова frei и значит человека, которого любят?", antwort: "**der Freund** (англ. friend). Тот же древний корень «любить»." }
}
,
{
  id: "draisine",
  titel: "Draisine – das Wort, das einen Namen trägt",
  ru: "Дрезина – слово, в котором спрятано имя: Karl Drais",
  wort: "die Draisine / дрезина",
  h: "germ",
  thema: "personen",
  kurz: "Дрезину все знают с детства – а это фамилия человека из Мангейма, который в 1817 году придумал прадедушку велосипеда.",
  text: [
    "**Karl Drais** (1785–1851) родился в [[ort:karlsruhe|Karlsruhe]], был лесничим (der Forstbeamte) в Бадене и бароном: полное имя – Karl Freiherr von Drais. Он очень любил изобретать.",
    "**12 июня 1817 года** он выехал из [[ort:mannheim|Mannheim]] на своей **die Laufmaschine** («беговой машине»): две деревянных колеса, руль, сиденье – и **никаких педалей**. Ехали так: отталкивались ногами от земли. До [[ort:relaishaus|Schwetzinger Relaishaus]] и обратно – около 13–14 км примерно за час. Быстрее почтовой кареты!",
    "Одна из версий, зачем это было нужно: 1816 год называли **«das Jahr ohne Sommer»** (год без лета) – после извержения вулкана Тамбора был неурожай, корм для лошадей стал дорогим, многие лошади погибли. Нужна была «лошадь, которая не ест».",
    "Люди сразу стали называть машину по фамилии изобретателя: **die Draisine**, по-французски **[[ton:fr|draisienne]]**, по-английски шутливо **[[ton:en|dandy horse]]** («лошадка для франтов»). Так фамилия стала словом – это называется **das Eponym** (эпоним): слово, названное в честь человека.",
    "Потом велосипеду дали педали, а слово **Draisine** «переехало» на железную дорогу: так стали называть маленькую тележку, которую рабочие двигают руками или мотором. Именно в этом значении слово пришло и в русский язык: **дрезина**. Произносят по-немецки: drai-SI-ne («драйзи́не») – [[ton:de|die Draisine]].",
    "Drais придумал и другое: одну из первых пишущих машин с клавишами (die Schreibmaschine – как в нашем Erfinder-Quiz!) и, как часто пишут, мясорубку (**der Fleischwolf**).",
    "И грустный конец, как у Philipp Reis: после революции 1848 года Drais отказался от дворянского титула, его высмеивали, и в **1851 году он умер в бедности** в Karlsruhe. Признание пришло только потом: в 2017 году вся Германия праздновала 200 лет велосипеда."
  ],
  spuren: [
    ["die Draisine (DE) · дрезина (RU)", "Сначала – беговая машина без педалей, потом – тележка на рельсах. Русское слово взяло второе значение."],
    ["die Laufmaschine · das Laufrad", "Так Drais сам назвал машину. Сегодня das Laufrad – детский беговел без педалей: та же идея 1817 года!"],
    ["der Diesel", "Тоже эпоним: двигатель назван по Rudolf Diesel (Augsburg, 1893)."],
    ["das Volt · das Ampere · das Ohm · das Hertz", "Единицы в электротехнике – тоже фамилии: Volta, Ampère, Ohm, Hertz. Эпонимы, которые Вы знаете из профессии."],
    ["die Röntgenstrahlen", "Названы по Wilhelm Conrad Röntgen (Würzburg, 1895). По-русски тоже: рентген."]
  ],
  orte: {
    mannheim:    { name: "Mannheim", lat: 49.4875, lng: 8.4660, info: "Отсюда Drais выехал 12.06.1817. Здесь же Carl Benz построил первый автомобиль (1886). В TECHNOSEUM можно увидеть Laufmaschine.", wiki: "Mannheim", wikiRu: "Мангейм" },
    relaishaus:  { name: "Schwetzinger Relaishaus", lat: 49.43, lng: 8.53, info: "Почтовая станция (сегодня в Mannheim-Rheinau) – цель первой поездки. Позиция примерная.", wiki: "Karl Drais", wikiRu: "Дрез, Карл" },
    karlsruhe:   { name: "Karlsruhe", lat: 49.0094, lng: 8.4044, info: "Здесь Drais родился (1785) и умер (1851).", wiki: "Karlsruhe", wikiRu: "Карлсруэ" }
  },
  wege: [ ["mannheim", "relaishaus", "12.06.1817 · ca. 7 km"] ],
  links: [
    { t: "Karl Drais – Wikipedia", url: "https://de.wikipedia.org/wiki/Karl_Drais", art: "lexikon", sp: "DE", info: "Жизнь и изобретения Drais." },
    { t: "Дрез, Карл – Википедия", url: "https://ru.wikipedia.org/wiki/Дрез,_Карл", art: "lexikon", sp: "RU", info: "То же по-русски." },
    { t: "„Draisine“ im DWDS", url: "https://www.dwds.de/wb/Draisine", art: "woerterbuch", sp: "DE", info: "Немецкий словарь: значение и история слова." },
    { t: "TECHNOSEUM Mannheim", url: "https://www.technoseum.de", art: "karte", sp: "DE", info: "Музей техники в Мангейме – там есть Laufmaschine. Недалеко от Willich (ок. 3 ч)." }
  ],
  raetsel: { frage: "Какая единица измерения из Вашей профессии – тоже чья-то фамилия, как Draisine? (их несколько)", antwort: "das Volt (Volta), das Ampere (Ampère), das Ohm (Georg Simon Ohm), das Watt (James Watt), das Hertz (Heinrich Hertz) – всё это эпонимы." }
},
// 2026-12-02: Ökotrophologie – zum neuen Fach „die Ernährungswissenschaft“
{
  id: "oekotrophologie",
  titel: "Ökotrophologie – die Lehre vom „Haus“ und vom „Futter“",
  ru: "Экотрофология: «дом» + «питание» + «учение» – и почему рядом стоят экономика, экология и диета",
  wort: "die Ökotrophologie / экотрофология",
  h: "griech",
  thema: "woerter",
  kurz: "Длинное немецкое название науки о питании собрано из трёх греческих слов. А рядом – ещё несколько «пищевых» слов с интересной историей: Diät, koscher, Kalorie.",
  text: [
    "**die [[ton:de|Ökotrophologie]]** – так в немецких университетах называется специальность «наука о питании и домашнем хозяйстве». Слово искусственное, его составили учёные в XX веке из трёх [[lex:altgriechisch|древнегреческих]] кирпичиков:",
    "**[[ton:el|οἶκος]]** (oíkos) – «дом, хозяйство» · **[[ton:el|τροφή]]** (trophḗ) – «питание, корм» · **[[ton:el|λόγος]]** (lógos) – «слово, учение». Вместе: **«учение о питании в доме»**.",
    "**oíkos** Вы уже знаете из двух других слов: **die Ökonomie** – oíkos + nómos «закон»: «законы ведения хозяйства» (у древних греков это было именно домашнее хозяйство, а не государство!). И **die Ökologie** – «учение о доме», только дом здесь – вся природа.",
    "**trophḗ** тоже прячется в медицине: **die Atrophie** (атрофия) – a- «без» + trophḗ: мышца «без питания» становится тоньше. А **die Hypertrophie** – «сверх-питание», увеличение органа.",
    "Научная химия питания родилась в Германии: **[[lex:liebig|Justus von Liebig]]** в [[ort:giessen|Gießen]] (1824–1852) первым стал измерять, из каких веществ состоит еда и что из неё нужно растениям и людям. Именно в Гиссенском университете в 1960-х годах одними из первых в Германии открыли учёбу по «науке о питании и хозяйстве» – отсюда и пошло слово Ökotrophologie.",
    "**die [[ton:de|Diät]]** – тоже греческое: **díaita** значило вовсе не «есть меньше», а **«образ жизни, распорядок дня»**. Врачи [[ort:athen|Древней Греции]] (Гиппократ) лечили «диетой» – то есть правильным режимом: еда, сон, движение. Ловушка: депутатские **die Diäten** (жалованье) – совсем другое слово! Оно от лат. **dies** «день» (средневек. dieta – «день заседания»). Пишутся похоже, корни разные.",
    "А **[[ton:de|koscher]]** (кошерный) – слово из иврита: **kašer** – «пригодный, правильный, подходящий». В иудаизме – еда, приготовленная по религиозным правилам (например, мясное и молочное отдельно). Через идиш слово пришло в немецкий разговорный язык: **„Das ist nicht ganz koscher“** = «что-то тут нечисто, подозрительно». Научной химии в нём нет – это правила веры, а не реакции веществ. Химией займёмся в нашем предмете."
  ],
  spuren: [
    ["die Ökonomie · die Ökologie · die Ökumene", "oíkos «дом»: хозяйство, природа как дом, весь «обитаемый мир» (экумена)."],
    ["die Atrophie · die Hypertrophie", "trophḗ «питание»: атрофия – «без питания», гипертрофия – «сверх-питания»."],
    ["die Diät ≠ die Diäten", "die Diät ← греч. díaita «образ жизни»; die Diäten (жалованье депутатов) ← лат. dies «день». Похожи, но не родственники."],
    ["koscher · nicht ganz koscher", "иврит kašer «пригодный» → идиш → немецкий: «нечисто, подозрительно»."],
    ["die Kalorie", "лат. calor «тепло»: энергию еды мерили, сжигая её и нагревая воду."]
  ],
  orte: {
    athen:  { name: "Athen", lat: 37.98, lng: 23.73, info: "oíkos, trophḗ, díaita – греческие корни. Гиппократ лечил «диетой» – режимом жизни.", wiki: "Diät", wikiRu: "Диета" },
    giessen:{ name: "Gießen", lat: 50.584, lng: 8.678, info: "Justus von Liebig – отец химии питания (1824–1852). Здесь же в 1960-х одна из первых учёб по Ökotrophologie.", wiki: "Justus von Liebig", wikiRu: "Либих, Юстус фон" }
  },
  wege: [ ["athen", "giessen", "oíkos + trophḗ → Ökotrophologie"] ],
  links: [
    { t: "Ökotrophologie – Wikipedia", url: "https://de.wikipedia.org/wiki/Ökotrophologie", art: "lexikon", sp: "DE", info: "Что это за специальность и откуда слово." },
    { t: "„Diät“ im DWDS", url: "https://www.dwds.de/wb/Diät", art: "woerterbuch", sp: "DE", info: "Немецкий словарь: история слова." },
    { t: "„koscher“ im DWDS", url: "https://www.dwds.de/wb/koscher", art: "woerterbuch", sp: "DE", info: "Значение и путь через идиш." },
    { t: "Justus von Liebig – Wikipedia", url: "https://de.wikipedia.org/wiki/Justus_von_Liebig", art: "lexikon", sp: "DE", info: "Химик из Гиссена." }
  ],
  raetsel: { frage: "Что общего у слов Ökonomie, Ökologie и Ökotrophologie?", antwort: "Греческое **oíkos** – «дом, хозяйство». Экономика – законы хозяйства, экология – учение о доме-природе, экотрофология – учение о питании в доме." }
}

];

// ------------------------------------------------------------
// Lexikon für Links im Text / словарь ссылок: [[lex:id|Text]]
// Klick → Wikipedia Deutsch oder Russisch. de / ru = Titel des Artikels.
// Neue Namen einfach hier ergänzen.
// ------------------------------------------------------------
window.WORTDETEKTIV_LEXIKON = {
  // Völker & Geschichte
  beda:         { de: "Beda Venerabilis", ru: "Беда Достопочтенный" },
  britannia:    { de: "Britannia", ru: "Римская Британия" },
  angeln_volk:  { de: "Angeln (Volk)", ru: "Англы" },
  sachsen_volk: { de: "Sachsen (Volk)", ru: "Саксы" },
  jueten:       { de: "Jüten", ru: "Юты" },
  altenglisch:  { de: "Altenglische Sprache", ru: "Древнеанглийский язык" },
  kelten:       { de: "Kelten", ru: "Кельты" },
  briten:       { de: "Briten (Volk)", ru: "Бритты" },
  walisisch:    { de: "Walisische Sprache", ru: "Валлийский язык" },
  wikinger:     { de: "Wikinger", ru: "Викинги" },
  normannen:    { de: "Normannen", ru: "Норманны" },
  normannen1066:{ de: "Normannische Eroberung Englands", ru: "Нормандское завоевание Англии" },
  roemer:       { de: "Römisches Reich", ru: "Римская империя" },
  germanen:     { de: "Germanen", ru: "Германцы" },
  latein:       { de: "Latein", ru: "Латинский язык" },
  indogermanisch:{ de: "Indogermanische Ursprache", ru: "Праиндоевропейский язык" },
  azteken:      { de: "Azteken", ru: "Ацтеки" },
  nahuatl:      { de: "Nahuatl", ru: "Науатль" },
  cortes:       { de: "Hernán Cortés", ru: "Кортес, Эрнан" },
  eroberung:    { de: "Spanische Eroberung des Aztekenreiches", ru: "Испанское завоевание империи ацтеков" },
  inka:         { de: "Inka", ru: "Инки" },
  quechua:      { de: "Quechua (Volk)", ru: "Кечуа (народ)" },
  aymara:       { de: "Aymara (Volk)", ru: "Аймара" },
  // Länder, Orte, Natur
  nordsee:      { de: "Nordsee", ru: "Северное море" },
  elbe:         { de: "Elbe", ru: "Эльба" },
  weser:        { de: "Weser", ru: "Везер" },
  daenemark:    { de: "Dänemark", ru: "Дания" },
  essex:        { de: "Essex", ru: "Эссекс" },
  sussex:       { de: "Sussex", ru: "Суссекс" },
  wessex:       { de: "Wessex", ru: "Уэссекс" },
  wales:        { de: "Wales", ru: "Уэльс" },
  schottland:   { de: "Schottland", ru: "Шотландия" },
  london:       { de: "London", ru: "Лондон" },
  anden:        { de: "Anden", ru: "Анды" },
  peru:         { de: "Peru", ru: "Перу" },
  ecuador:      { de: "Ecuador", ru: "Эквадор" },
  mexiko:       { de: "Mexiko", ru: "Мексика" },
  mexikostadt:  { de: "Mexiko-Stadt", ru: "Мехико" },
  ortobotanico_pisa: { de: "Botanischer Garten Pisa", ru: "Ботанический сад Пизы" },
  // Menschen
  mattioli:     { de: "Pietro Andrea Mattioli", ru: "Маттиоли, Пьетро Андреа" },
  dodoens:      { de: "Rembert Dodoens", ru: "Додунс, Ремберт" },
  linne:        { de: "Carl von Linné", ru: "Линней, Карл" },
  // Pflanzen, Bücher
  tomate:       { de: "Tomate", ru: "Томат" },
  nachtschatten:{ de: "Nachtschattengewächse", ru: "Паслёновые" },
  belladonna:   { de: "Schwarze Tollkirsche", ru: "Красавка" },
  stechapfel:   { de: "Gemeiner Stechapfel", ru: "Дурман обыкновенный" },
  duden:        { de: "Duden", ru: "Дуден (словарь)" },
  // 2026-11-11: try und Trier
  augustus:     { de: "Augustus", ru: "Октавиан Август" },
  treverer:     { de: "Treverer", ru: "Треверы" },
  mosel:        { de: "Mosel", ru: "Мозель" },
  porta_nigra:  { de: "Porta Nigra", ru: "Порта Нигра" },
  // 2026-11-12: Caravan
  persien:      { de: "Persien", ru: "Персия" },
  persisch:     { de: "Persische Sprache", ru: "Персидский язык" },
  sanskrit:     { de: "Sanskrit", ru: "Санскрит" },
  seidenstrasse:{ de: "Seidenstraße", ru: "Великий шёлковый путь" },
  kreuzzuege:   { de: "Kreuzzug", ru: "Крестовые походы" },
  gordon_stables:{ de: "William Gordon Stables", ru: "Стейблс, Уильям Гордон" },
  caravan_club: { de: "The Caravan and Motorhome Club", ru: "Караван (прицеп)" },
  caravan_salon:{ de: "Caravan Salon", ru: "Дом на колёсах" },
  // 2026-11-12: Etymologie
  altgriechisch:{ de: "Altgriechische Sprache", ru: "Древнегреческий язык" },
  platon:       { de: "Platon", ru: "Платон" },
  kratylos:     { de: "Kratylos", ru: "Кратил (диалог)" },
  stoiker:      { de: "Stoa", ru: "Стоицизм" },
  cicero:       { de: "Marcus Tullius Cicero", ru: "Цицерон" },
  varro:        { de: "Marcus Terentius Varro", ru: "Марк Теренций Варрон" },
  isidor:       { de: "Isidor von Sevilla", ru: "Исидор Севильский" },
  grimm:        { de: "Brüder Grimm", ru: "Братья Гримм" },
  bopp:         { de: "Franz Bopp", ru: "Бопп, Франц" },
  grimmsches_gesetz:{ de: "Erste Lautverschiebung", ru: "Закон Гримма" },
  // 2026-12-02: Ökotrophologie
  liebig:       { de: "Justus von Liebig", ru: "Либих, Юстус фон" }
};
