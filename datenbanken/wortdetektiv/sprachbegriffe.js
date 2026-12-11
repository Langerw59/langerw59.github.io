// ============================================================
// Die Etymologie – Wörter über Wörter: die Fachbegriffe der Sprache
// 2026-12-11 · geschrieben mit Claude
// DE: Fachbegriffe rund um Wörter, Schrift und Lernen – mit griechischen
//     und lateinischen Wurzeln (gleicher Aufbau wie die Wortwurzeln).
// RU: Термины о словах, письме и запоминании – с греческими и латинскими корнями.
//
// Felder / поля (wie wurzeln.js):
//   id, gr (Gruppe), emo
//   w     – der Begriff (mit Artikel)
//   form  – die Wurzeln (griechisch / lateinisch)
//   sag   – was die Sprachausgabe liest; l – Sprache der Stimme (de)
//   bed   – Bedeutung (RU)
//   de    – Beispiele auf Deutsch (Substantive IMMER mit Artikel!)
//   en, it, ru – dasselbe in anderen Sprachen
//   her   – Erklärung (RU, Fachwörter auf Deutsch)
// Neue Begriffe: im Chat «в этимологию».
// ============================================================
window.WORTDETEKTIV_SPRACHGRUPPEN = [
  { id: "onym",   icon: "🏷️", de: "die -onym-Familie",                 ru: "семья слов на -оним: синоним, антоним, пароним …" },
  { id: "schrift", icon: "✒️", de: "die Schrift und die Rechtschreibung", ru: "письмо и орфография" },
  { id: "lernen", icon: "🧠", de: "das Lernen und das Gedächtnis",     ru: "учение и память" }
];

window.WORTDETEKTIV_SPRACHBEGRIFFE = [
// ---------------- die -onym-Familie ----------------
{ id:"synonym", gr:"onym", emo:"🟰", w:"das Synonym", form:"σύν (syn) „zusammen, mit“ + ὄνυμα (ónyma) „der Name“", l:"de", sag:"das Synonym",
  bed:"синоним – слово с тем же значением",
  de:["das Synonym","synonym","kaufen = erwerben","anfangen = beginnen"],
  en:["synonym","to buy = to purchase"],
  it:["il sinonimo"],
  ru:["синоним","покупать = приобретать"],
  her:"Греческое ónyma (то же, что ónoma) – «имя». syn- «вместе» → «имеющий вместе (общее) имя», т. е. одинаковое значение. Тот же syn- – в die Synthese, die Symphonie (перед p, b, m он превращается в sym-), das Synchronisieren. Все слова этой семьи – «имена»: Syn-onym, Ant-onym, Par-onym, Hom-onym, Pseud-onym, an-onym, Top-onym, Ep-onym. Играть: das Synonym-Spiel." },

{ id:"antonym", gr:"onym", emo:"↔️", w:"das Antonym", form:"ἀντί (antí) „gegen“ + ὄνυμα (ónyma) „der Name“", l:"de", sag:"das Antonym",
  bed:"антоним – слово с противоположным значением",
  de:["das Antonym","das Gegenteil","heiß ≠ kalt","mieten ≠ vermieten"],
  en:["antonym","opposite","hot ≠ cold"],
  it:["l'antonimo","il contrario"],
  ru:["антоним","горячий ≠ холодный"],
  her:"anti- «против» → «противоположное имя». Тот же корень – в das Antibiotikum («против жизни» – против бактерий), die Antipathie («против чувства»), antiautoritär. Осторожно, ложные родственники: antik (лат. antiquus «старый») и die Antenne (лат. antenna «рей мачты») к anti- не относятся." },

{ id:"paronym", gr:"onym", emo:"≈", w:"das Paronym", form:"παρά (pará) „neben, bei“ + ὄνυμα (ónyma) „der Name“", l:"de", sag:"das Paronym",
  bed:"пароним – похожее слово, которое легко спутать",
  de:["das Paronym","die Paronymie","das / dass","seit / seid","wieder / wider"],
  en:["paronym","weather / water","little / letter","quiet / quite"],
  it:["il paronimo"],
  ru:["пароним","одеть / надеть","абонент / абонемент"],
  her:"para- «рядом» → «имя, стоящее рядом»: слова похожи по звучанию или написанию, но значат разное – weather (das Wetter) и water (das Wasser). Тот же para- – в die Parallele («рядом друг с другом»), die Parodie («рядом с песней»), der Parasit («едящий рядом»). Важно: в немецкой лингвистике das Paronym иногда значит и «однокоренное слово» (kaufen – der Käufer); в русской традиции и в обычной речи – именно легко путаемые слова. Играть: das Synonym-Spiel → ≈ die Paronyme." },

{ id:"homonym", gr:"onym", emo:"🔀", w:"das Homonym", form:"ὁμός (homós) „gleich“ + ὄνυμα (ónyma) „der Name“", l:"de", sag:"das Homonym",
  bed:"омоним – одинаковое слово с разными значениями",
  de:["das Homonym","die Bank (die Sitzbank / das Geldinstitut)","das Schloss (das Türschloss / die Burg)","der Leiter / die Leiter"],
  en:["homonym","bank","bat (die Fledermaus / der Schläger)"],
  it:["l'omonimo","la banca / il banco"],
  ru:["омоним","замок – замок","ключ (от двери / родник)"],
  her:"homo- «одинаковый» → «одинаковое имя». das Schloss – как русское «замок»: и Türschloss, и Burg! die Bank: оба значения из одного германского слова «скамья»; значение «банк» пришло через итальянское banco – стол менялы. Множественное число разное: die Bänke (скамьи), die Banken (банки). Для электрика: der Leiter (проводник, начальник) и die Leiter (лестница) – различает только артикль." },

{ id:"homophon", gr:"onym", emo:"👂", w:"das Homophon", form:"ὁμός (homós) „gleich“ + φωνή (phōnḗ) „die Stimme, der Laut“", l:"de", sag:"das Homophon",
  bed:"омофон – звучит одинаково, пишется по-разному",
  de:["das Homophon","seit / seid","das Lied / das Lid","viel / fiel","die Stadt / statt"],
  en:["homophone","weather / whether","there / their / they're","to / too / two"],
  it:["l'omofono"],
  ru:["омофон","луг / лук","плод / плот"],
  her:"phōnḗ «голос, звук» – как в das Telefon («далёкий звук»), das Mikrofon («маленький звук»), die Phonetik. Омофоны – главная ловушка в диктанте: на слух их не различить, помогает только смысл. Особенно много их в английском (глубокая орфография – см. die Orthographie)." },

{ id:"homograph", gr:"onym", emo:"👁️", w:"das Homograph", form:"ὁμός (homós) „gleich“ + γράφειν (gráphein) „schreiben“", l:"de", sag:"das Homograph",
  bed:"омограф – пишется одинаково, звучит по-разному",
  de:["das Homograph","modern (современный) / modern (гнить)","umfahren (объехать / сбить)"],
  en:["homograph","read [riːd] / read [red]","lead [liːd] / lead [led] (das Blei)"],
  it:["l'omografo"],
  ru:["омограф","за́мок / замо́к","мука́ / му́ка"],
  her:"graphein «писать» – как в die Grafik, die Orthographie, der Telegraf. Омограф – обратная ловушка: при чтении вслух. Немецкое modern: [moˈdɛrn] «современный» и [ˈmoːdɐn] «гнить». Английское read: настоящее время [riːd], прошедшее [red] – пишется одинаково." },

{ id:"pseudonym", gr:"onym", emo:"🎭", w:"das Pseudonym", form:"ψευδής (pseudḗs) „falsch, unecht“ + ὄνυμα (ónyma) „der Name“", l:"de", sag:"das Pseudonym",
  bed:"псевдоним – вымышленное имя",
  de:["das Pseudonym","der Künstlername","anonym"],
  en:["pseudonym","pen name","anonymous"],
  it:["lo pseudonimo","anonimo"],
  ru:["псевдоним","аноним","анонимный"],
  her:"pseudo- «ложный» → «ложное имя»: Mark Twain, Maxim Gorki (Пешков). Сюда же anonym: ἀν- (an-) «без» + ónyma → «безымянный». Тот же отрицательный a-/an- – в die Anarchie («без власти»), die Amnesie («без памяти»), die Apathie («без чувства»)." },

// ---------------- die Schrift und die Rechtschreibung ----------------
{ id:"orthographie", gr:"schrift", emo:"✍️", w:"die Orthographie", form:"ὀρθός (orthós) „richtig, gerade“ + γράφειν (gráphein) „schreiben“", l:"de", sag:"die Orthographie",
  bed:"орфография – правописание",
  de:["die Orthographie","die Rechtschreibung","der Orthopäde","tiefe / flache Orthographie"],
  en:["orthography","spelling"],
  it:["l'ortografia"],
  ru:["орфография","правописание","ортопед"],
  her:"orthós «прямой, правильный» – как в der Orthopäde («выпрямляющий детей»: paidíon «ребёнок»), orthodox («правильное мнение»). Die Rechtschreibung – калька (Lehnübersetzung): recht = orthós, schreiben = graphein; русское «правописание» – тоже калька! Лингвисты различают: flache Orthographie (плоская) – пишется почти как слышится: итальянский, финский, во многом немецкий и русский; tiefe Orthographie (глубокая) – написание далеко от звучания: английский, французский. Поэтому в английском так много паронимов и омофонов." },

{ id:"apostroph", gr:"schrift", emo:"❜", w:"der Apostroph", form:"ἀπόστροφος (apóstrophos) „abgewandt, weggedreht“", l:"de", sag:"der Apostroph",
  bed:"апостроф – значок ' на месте выпавшей буквы",
  de:["der Apostroph","geht's = geht es","Wie geht's?"],
  en:["apostrophe","it's = it is","we're = we are","they're = they are"],
  it:["l'apostrofo","l'anno = lo anno"],
  ru:["апостроф"],
  her:"apo- «прочь» + stréphein «поворачивать» – знак того, что буква «отвернулась», выпала. Главное правило для английского: апостроф = пропущенная буква: it's = it is, we're = we are. Поэтому its (его, принадлежность) пишется БЕЗ апострофа – там ничего не пропущено. Для немецкого: Wie geht's? = Wie geht es?" },

{ id:"eselsbruecke", gr:"schrift", emo:"🌉", w:"die Eselsbrücke", form:"Lehnübersetzung von lateinisch pons asinorum „die Brücke der Esel“", l:"de", sag:"die Eselsbrücke",
  bed:"подсказка для памяти, мнемоническое правило",
  de:["die Eselsbrücke","die Merkhilfe","der Merksatz"],
  en:["mnemonic","memory aid"],
  it:["il ponte dell'asino","il trucco per ricordare"],
  ru:["мнемоническое правило","подсказка для запоминания"],
  her:"Средневековые учёные называли pons asinorum («мост ослов») трудную теорему Евклида – кто не мог её «перейти», тот «осёл». Другое объяснение: осёл боится воды и идёт через ручей только по мостику – так и ученик через трудное место. Немецкое die Eselsbrücke – калька (Lehnübersetzung) латинского выражения. Пример: «das WEtter → WEather»." },

// ---------------- das Lernen und das Gedächtnis ----------------
{ id:"ranschburg", gr:"lernen", emo:"🧲", w:"die Ähnlichkeitshemmung", form:"der Ranschburg-Effekt · die Ranschburgsche Hemmung · nach Paul Ranschburg (1870–1945)", l:"de", sag:"die Ähnlichkeitshemmung",
  bed:"торможение по сходству: похожее мешает запоминать друг друга",
  de:["die Ähnlichkeitshemmung","die Ranschburgsche Hemmung","b / d","weather / water"],
  en:["Ranschburg effect","similarity interference"],
  it:["l'effetto Ranschburg"],
  ru:["эффект Раншбурга","торможение по сходству"],
  her:"Paul Ranschburg – венгерский врач-психиатр и психолог из Будапешта, в начале XX века исследовал память. Он заметил: если учить похожие вещи одновременно, они путаются и тормозят друг друга. В немецкой школьной педагогике поэтому говорят: похожее (b и d, das и dass, weather и water) не вводить в один день – а когда уже путаешь, сознательно сравнивать рядом, с Eselsbrücke. Значит, путаница – не «плохая память», а закон памяти." },

{ id:"interferenz", gr:"lernen", emo:"〰️", w:"die Interferenz", form:"lateinisch inter „zwischen“ + ferire „schlagen, treffen“", l:"de", sag:"die Interferenz",
  bed:"интерференция – наложение, взаимное мешание",
  de:["die Interferenz","interferieren","die Wellen (die Physik)"],
  en:["interference","to interfere"],
  it:["l'interferenza"],
  ru:["интерференция"],
  her:"inter- «между» + ferire «ударять» → «ударяться друг о друга». В физике: волны (свет, звук) накладываются и усиливают или гасят друг друга. В психологии памяти: старое и новое знание мешают друг другу. И в изучении языков: родной язык «вмешивается» в новый (sprachliche Interferenz) – как у ваших детей, которые говорят по-русски с немецким порядком слов." },

{ id:"mnemotechnik", gr:"lernen", emo:"💡", w:"die Mnemotechnik", form:"μνήμη (mnḗmē) „das Gedächtnis“ + τέχνη (téchnē) „die Kunst, das Handwerk“", l:"de", sag:"die Mnemotechnik",
  bed:"мнемотехника – искусство запоминания",
  de:["die Mnemotechnik","die Amnesie","die Eselsbrücke","die Technik"],
  en:["mnemonics","amnesia","technique"],
  it:["la mnemotecnica","l'amnesia"],
  ru:["мнемотехника","мнемоника","амнезия"],
  her:"mnḗmē «память» – отсюда Mnemosyne, богиня памяти и мать девяти муз. a- «без» + mnēsis → die Amnesie, потеря памяти. téchnē «искусство, ремесло» – отсюда die Technik. Кнопка «💡 Mnemo» на карточках Sprachführer – это тоже отсюда: туда записывается своя Eselsbrücke." }
];
