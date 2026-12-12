// ============================================================
// Weltliteratur kurz gefasst – die Werke (2026-12-12, mit Claude)
// DE: Ein Werk = ein Eintrag. Neues Werk einfach unten anhängen.
// RU: Одно произведение = одна запись. Новое – просто добавить в конец.
//
// Felder / поля:
//   id    – kurzer Name (für den Lernstand)
//   land  – ru de gb fr es us se br cz pl gr at   (die Flagge)
//   g     – die Gattung (Schlüssel aus GATTUNGEN in index.html)
//   autor, titel (deutsch), orig (Originaltitel), jahr
//   de    – die Kurzfassung auf Deutsch (3–4 einfache Sätze)
//   ru    – краткое содержание по-русски (под кнопкой «Russisch»)
//   z     – das geflügelte Wort: { de, ru, wo (woher – deutsch), woru (откуда – по-русски) }
//   film  – die beste Verfilmung (Text)
//   hde / hru – Suchwörter für das Hörbuch (YouTube) auf Deutsch / по-русски
//   mein  – Startwert: "gelesen", "gesehen", "beides" oder leer
// ============================================================
window.Q_WERKE = [
  /* ===================== 🇷🇺 Russland ===================== */
  { id:"strug-gott", land:"ru", g:"scifi", autor:"Arkadi und Boris Strugazki", titel:"Es ist nicht leicht, ein Gott zu sein", orig:"Трудно быть богом", jahr:1964,
    de:"Der Erdenmensch Anton lebt als Edelmann Don Rumata auf einem fremden Planeten, wo noch das Mittelalter herrscht. Er darf nur beobachten, aber nicht eingreifen. Er sieht, wie die Gelehrten verfolgt werden und wie die Grausamkeit immer stärker wird. Am Ende kann er nicht mehr zusehen und greift zum Schwert.",
    ru:"Землянин Антон под именем дона Руматы живёт на чужой планете, где царит средневековье. Ему можно только наблюдать, но не вмешиваться. Он видит, как преследуют учёных и как растёт жестокость. В конце он не выдерживает и берётся за меч.",
    z:{ de:"Wo die Grauen siegen, kommen die Schwarzen an die Macht.", ru:"Там, где торжествуют серые, к власти всегда приходят чёрные.", wo:"Die Grauen sind die Dummen und Mittelmäßigen; nach ihnen kommen die Fanatiker.", woru:"Серые – посредственность; за ними всегда приходят фанатики." },
    film:"„Es ist nicht leicht, ein Gott zu sein“ (Aleksei German, 2013)", hde:"Es ist nicht leicht ein Gott zu sein Strugazki Hörbuch", hru:"аудиокнига Трудно быть богом Стругацкие", mein:"gelesen" },

  { id:"strug-hotel", land:"ru", g:"krimi", autor:"Arkadi und Boris Strugazki", titel:"Das Hotel „Zum verunglückten Alpinisten“", orig:"Отель «У Погибшего Альпиниста»", jahr:1970,
    de:"Inspektor Glebsky macht Urlaub in einem einsamen Berghotel. Eine Lawine schneidet das Hotel ab, und ein Gast wird tot aufgefunden. Die seltsamen Gäste sind in Wahrheit Außerirdische, die nach Hause wollen. Der Inspektor glaubt es nicht und hält sie auf – sie sterben, und er bereut es sein Leben lang.",
    ru:"Инспектор Глебски отдыхает в одиноком горном отеле. Лавина отрезает отель от мира, и одного из гостей находят мёртвым. Странные постояльцы на самом деле пришельцы, которым нужно домой. Инспектор не верит и задерживает их – они гибнут, и он всю жизнь об этом жалеет.",
    film:"„Das Hotel zum verunglückten Alpinisten“ (Grigori Kromanow, 1979)", hde:"Hotel zum verunglückten Alpinisten Hörbuch", hru:"аудиокнига Отель У погибшего альпиниста", mein:"beides" },

  { id:"strug-picknick", land:"ru", g:"scifi", autor:"Arkadi und Boris Strugazki", titel:"Picknick am Wegesrand", orig:"Пикник на обочине", jahr:1972,
    de:"Außerirdische waren kurz auf der Erde und haben „die Zone“ hinterlassen – wie Müll nach einem Picknick. Der Stalker Roderic Schuhart geht heimlich in die gefährliche Zone und holt seltsame Gegenstände heraus. Am Ende sucht er die goldene Kugel, die angeblich jeden Wunsch erfüllt. Dort weiß er plötzlich nicht mehr, was er sich wünschen soll.",
    ru:"Пришельцы ненадолго посетили Землю и оставили «Зону» – как мусор после пикника. Сталкер Рэдрик Шухарт тайком ходит в опасную Зону и выносит странные артефакты. В конце он идёт к Золотому шару, который будто бы исполняет желания. Там он вдруг не знает, чего пожелать.",
    z:{ de:"Glück für alle, umsonst, und niemand soll leer ausgehen!", ru:"Счастья для всех, даром, и пусть никто не уйдёт обиженный!", wo:"Der letzte Satz des Romans – der Wunsch an die goldene Kugel.", woru:"Последние слова повести – желание у Золотого шара." },
    film:"„Stalker“ (Andrei Tarkowski, 1979)", hde:"Picknick am Wegesrand Hörbuch", hru:"аудиокнига Пикник на обочине", mein:"" },

  { id:"strug-montag", land:"ru", g:"satire", autor:"Arkadi und Boris Strugazki", titel:"Montag beginnt am Samstag", orig:"Понедельник начинается в субботу", jahr:1965,
    de:"Der junge Programmierer Sascha Priwalow nimmt zwei Anhalter mit und landet in einem Forschungsinstitut für Zauberei. Dort arbeiten echte Zauberer, Hexen und sprechende Tiere – aber wie in jedem Amt. Die besten Mitarbeiter lieben ihre Arbeit so sehr, dass sie auch am Wochenende forschen. Ein fröhliches Buch über Wissenschaftler.",
    ru:"Молодой программист Саша Привалов подвозит двух попутчиков и попадает в НИИ чародейства и волшебства. Там работают настоящие маги, ведьмы и говорящие звери – но как в обычном учреждении. Лучшие сотрудники так любят работу, что трудятся и в выходные. Весёлая книга об учёных.",
    z:{ de:"Der Montag beginnt am Samstag.", ru:"Понедельник начинается в субботу.", wo:"Für die echten Forscher ist die Arbeit so schön, dass die neue Woche schon am Samstag anfängt.", woru:"Для настоящих учёных работа – радость, и новая неделя начинается уже в субботу." },
    film:"„Die Zauberer“ (Чародеи, 1982) – ein Neujahrsmärchen nach dem Buch", hde:"Montag beginnt am Samstag Strugazki", hru:"аудиокнига Понедельник начинается в субботу", mein:"gesehen" },

  { id:"ilf-stuehle", land:"ru", g:"satire", autor:"Ilja Ilf und Jewgeni Petrow", titel:"Zwölf Stühle", orig:"Двенадцать стульев", jahr:1928,
    de:"Eine alte Dame verrät vor ihrem Tod: In einem von zwölf Stühlen sind Brillanten versteckt. Ihr Schwiegersohn Worobjaninow und der schlaue Gauner Ostap Bender jagen die Stühle durch ganz Russland. Stuhl für Stuhl ist leer. Der Schatz wurde längst gefunden – man hat damit einen Arbeiterklub gebaut.",
    ru:"Старушка перед смертью признаётся: в одном из двенадцати стульев спрятаны бриллианты. Её зять Воробьянинов и ловкий комбинатор Остап Бендер гоняются за стульями по всей стране. Стул за стулом пустой. Клад давно нашли – и построили на него клуб для рабочих.",
    z:{ de:"Das Eis ist gebrochen, meine Herren Geschworenen!", ru:"Лёд тронулся, господа присяжные заседатели!", wo:"Ostap Bender ruft es, wenn die Sache endlich vorangeht.", woru:"Так восклицает Остап Бендер, когда дело наконец сдвинулось." },
    film:"„Zwölf Stühle“ (Leonid Gaidai, 1971; Mark Sacharow, 1976)", hde:"Zwölf Stühle Ilf Petrow Hörbuch", hru:"аудиокнига Двенадцать стульев", mein:"gesehen" },

  { id:"ilf-kalb", land:"ru", g:"satire", autor:"Ilja Ilf und Jewgeni Petrow", titel:"Das goldene Kalb", orig:"Золотой телёнок", jahr:1931,
    de:"Ostap Bender ist zurück. Er findet heraus, dass der unscheinbare Büroangestellte Koreiko heimlich ein Millionär ist. Mit drei Gaunern jagt er ihm das Geld ab. Doch in der Sowjetunion kann man mit einer Million nichts kaufen – das Geld macht ihn nicht glücklich.",
    ru:"Остап Бендер возвращается. Он узнаёт, что незаметный служащий Корейко – тайный миллионер. С тремя жуликами он отбирает у него деньги. Но в Советском Союзе на миллион ничего не купишь – деньги не приносят ему счастья.",
    z:{ de:"Die Parade kommandiere ich!", ru:"Командовать парадом буду я!", wo:"Ostap Bender – so sagt man, wenn man die Führung übernimmt.", woru:"Остап Бендер – так говорят, когда берут руководство на себя." },
    film:"„Das goldene Kalb“ (Michail Schweizer, 1968)", hde:"Das goldene Kalb Ilf Petrow Hörbuch", hru:"аудиокнига Золотой телёнок", mein:"gelesen" },

  { id:"bulg-herz", land:"ru", g:"satire", autor:"Michail Bulgakow", titel:"Hundeherz", orig:"Собачье сердце", jahr:1925,
    de:"Professor Preobraschenski pflanzt einem Straßenhund die Organe eines toten Kleinkriminellen ein. Aus dem Hund wird ein Mensch: Herr Scharikow. Er ist frech, trinkt und macht schnell Karriere in der neuen Sowjetbehörde. Am Ende macht der Professor die Operation rückgängig.",
    ru:"Профессор Преображенский пересаживает бродячему псу органы умершего хулигана. Пёс превращается в человека – Шарикова. Он хамит, пьёт и быстро делает карьеру в советском учреждении. В конце профессор делает обратную операцию.",
    z:{ de:"Die Zerstörung ist nicht in den Toiletten, sondern in den Köpfen.", ru:"Разруха не в клозетах, а в головах.", wo:"Der Professor über die Unordnung nach der Revolution.", woru:"Профессор о беспорядке после революции." },
    film:"„Hundeherz“ (Wladimir Bortko, 1988)", hde:"Hundeherz Bulgakow Hörbuch", hru:"аудиокнига Собачье сердце", mein:"beides" },

  { id:"bulg-meister", land:"ru", g:"fantastik", autor:"Michail Bulgakow", titel:"Der Meister und Margarita", orig:"Мастер и Маргарита", jahr:1940,
    de:"Der Teufel Woland kommt mit seinem Gefolge – darunter ein riesiger sprechender Kater – nach Moskau und stellt die Stadt auf den Kopf. Daneben die Geschichte eines Schriftstellers, des Meisters, der einen Roman über Pontius Pilatus geschrieben hat und verzweifelt ist. Seine Geliebte Margarita wird eine Hexe, um ihn zu retten. Das Buch erschien erst 26 Jahre nach Bulgakows Tod.",
    ru:"Дьявол Воланд со свитой – среди них огромный говорящий кот – приезжает в Москву и переворачивает город вверх дном. Рядом история писателя, Мастера, который написал роман о Понтии Пилате и впал в отчаяние. Его возлюбленная Маргарита становится ведьмой, чтобы его спасти. Книга вышла только через 26 лет после смерти автора.",
    z:{ de:"Manuskripte brennen nicht.", ru:"Рукописи не горят.", wo:"Woland gibt dem Meister seinen verbrannten Roman zurück.", woru:"Воланд возвращает Мастеру сожжённый роман." },
    film:"„Der Meister und Margarita“ (Wladimir Bortko, Serie 2005; Michail Lokschin, 2024)", hde:"Der Meister und Margarita Hörbuch", hru:"аудиокнига Мастер и Маргарита", mein:"" },

  { id:"bulg-iwan", land:"ru", g:"komoedie", autor:"Michail Bulgakow", titel:"Iwan Wassiljewitsch", orig:"Иван Васильевич", jahr:1936,
    de:"Ein Erfinder baut eine Zeitmaschine. Durch ein Versehen landet der Hausverwalter Bunscha zusammen mit einem Dieb im Moskau von Zar Iwan dem Schrecklichen. Gleichzeitig sitzt der echte Zar in einer modernen Wohnung. Weil Bunscha dem Zaren ähnlich sieht, muss er plötzlich das Land regieren.",
    ru:"Изобретатель строит машину времени. По ошибке управдом Бунша вместе с вором попадает в Москву Ивана Грозного. А настоящий царь оказывается в современной квартире. Бунша похож на царя – и ему приходится править государством.",
    film:"„Iwan Wassiljewitsch wechselt den Beruf“ (Leonid Gaidai, 1973)", hde:"Iwan Wassiljewitsch Bulgakow", hru:"аудиокнига Иван Васильевич Булгаков", mein:"gesehen" },

  { id:"gribo", land:"ru", g:"komoedie", autor:"Alexander Gribojedow", titel:"Verstand schafft Leiden", orig:"Горе от ума", jahr:1825,
    de:"Der junge Tschazki kommt nach drei Jahren im Ausland zurück nach Moskau zu seiner Liebe Sofja. Er kritisiert laut die dumme und unterwürfige Moskauer Gesellschaft. Sofja liebt inzwischen einen anderen, und die Gesellschaft erklärt Tschazki für verrückt. Fast jede Zeile des Stücks ist zum Sprichwort geworden.",
    ru:"Молодой Чацкий после трёх лет за границей возвращается в Москву к любимой Софье. Он громко обличает глупое и угодливое московское общество. Софья уже любит другого, а общество объявляет Чацкого сумасшедшим. Почти каждая строка пьесы стала поговоркой.",
    z:{ de:"Die Glücklichen sehen nicht auf die Uhr.", ru:"Счастливые часов не наблюдают.", wo:"Sofja – wer verliebt ist, vergisst die Zeit. Auch von hier: „Und wer sind die Richter?“", woru:"Софья – влюблённые забывают о времени. Отсюда же: «А судьи кто?»" },
    film:"Aufführungen im Theater (z. B. Maly-Theater)", hde:"Verstand schafft Leiden Gribojedow", hru:"Горе от ума спектакль", mein:"" },

  { id:"puschkin-onegin", land:"ru", g:"liebe", autor:"Alexander Puschkin", titel:"Eugen Onegin", orig:"Евгений Онегин", jahr:1833,
    de:"Der gelangweilte junge Adlige Onegin lernt auf dem Land die stille Tatjana kennen. Sie schreibt ihm einen Liebesbrief, aber er weist sie kühl zurück. Jahre später trifft er sie als vornehme Dame wieder und verliebt sich. Jetzt weist sie ihn zurück – sie liebt ihn noch, bleibt aber ihrem Mann treu.",
    ru:"Скучающий молодой дворянин Онегин знакомится в деревне с тихой Татьяной. Она пишет ему любовное письмо, но он холодно отказывает. Через годы он встречает её светской дамой и влюбляется. Теперь отказывает она – любит, но остаётся верна мужу.",
    z:{ de:"Wir alle lernten nach und nach – etwas und irgendwie.", ru:"Мы все учились понемногу чему-нибудь и как-нибудь.", wo:"Puschkin über die oberflächliche Bildung des Adels.", woru:"Пушкин о поверхностном образовании дворян." },
    film:"Oper von Peter Tschaikowsky (1879); Film „Onegin“ (1999)", hde:"Eugen Onegin Puschkin Hörbuch", hru:"аудиокнига Евгений Онегин", mein:"" },

  { id:"gogol-seelen", land:"ru", g:"satire", autor:"Nikolai Gogol", titel:"Die toten Seelen", orig:"Мёртвые души", jahr:1842,
    de:"Der Betrüger Tschitschikow reist durch die Provinz und kauft den Gutsbesitzern ihre gestorbenen Leibeigenen ab – auf dem Papier leben sie noch. Mit diesen „toten Seelen“ will er bei der Bank Geld leihen. Jeder Gutsbesitzer ist eine komische Figur: der Geizige, der Träumer, der Lügner. Das Buch ist ein Spiegel ganz Russlands.",
    ru:"Аферист Чичиков ездит по губернии и скупает у помещиков умерших крепостных – по бумагам они ещё живы. Под залог этих «мёртвых душ» он хочет получить деньги. Каждый помещик – смешной тип: скупой, мечтатель, враль. Книга – зеркало всей России.",
    z:{ de:"Und welcher Russe fährt nicht gern schnell?", ru:"И какой же русский не любит быстрой езды?", wo:"Aus dem Bild der „Troika“ – Russland als dahinjagendes Pferdegespann.", woru:"Из образа «птицы-тройки» – Русь как мчащаяся тройка." },
    film:"„Die toten Seelen“ (Michail Schweizer, Serie 1984)", hde:"Die toten Seelen Gogol Hörbuch", hru:"аудиокнига Мёртвые души", mein:"" },

  { id:"tolstoi-anna", land:"ru", g:"liebe", autor:"Lew Tolstoi", titel:"Anna Karenina", orig:"Анна Каренина", jahr:1878,
    de:"Die verheiratete Anna verliebt sich in den Offizier Wronski und verlässt ihren Mann. Die feine Gesellschaft stößt sie aus, sie verliert ihren Sohn und wird immer einsamer. Daneben die Geschichte von Lewin, der auf dem Land Glück in Familie und Arbeit findet. Annas Geschichte endet tragisch.",
    ru:"Замужняя Анна влюбляется в офицера Вронского и уходит от мужа. Высший свет отвергает её, она теряет сына и становится всё более одинокой. Рядом история Левина, который находит счастье в семье и труде на земле. История Анны кончается трагически.",
    z:{ de:"Alle glücklichen Familien gleichen einander, jede unglückliche Familie ist auf ihre eigene Weise unglücklich.", ru:"Все счастливые семьи похожи друг на друга, каждая несчастливая семья несчастлива по-своему.", wo:"Der berühmte erste Satz des Romans.", woru:"Знаменитая первая фраза романа." },
    film:"„Anna Karenina“ (1967, mit Tatjana Samoilowa; 2012, mit Keira Knightley)", hde:"Anna Karenina Hörbuch", hru:"аудиокнига Анна Каренина", mein:"" },

  { id:"dosto-schuld", land:"ru", g:"gesellschaft", autor:"Fjodor Dostojewski", titel:"Schuld und Sühne (Verbrechen und Strafe)", orig:"Преступление и наказание", jahr:1866,
    de:"Der arme Student Raskolnikow glaubt, große Menschen dürfen Gesetze brechen. Er erschlägt eine alte Pfandleiherin, um es sich selbst zu beweisen. Danach quälen ihn Angst und Gewissen, und ein kluger Ermittler kommt ihm immer näher. Durch die Liebe der armen Sonja findet er den Weg zur Reue.",
    ru:"Бедный студент Раскольников верит, что великим людям можно преступать закон. Он убивает старуху-процентщицу, чтобы доказать это себе. Потом его мучают страх и совесть, а умный следователь подбирается всё ближе. Через любовь бедной Сони он приходит к раскаянию.",
    z:{ de:"Bin ich eine zitternde Kreatur, oder habe ich das Recht?", ru:"Тварь ли я дрожащая или право имею?", wo:"Raskolnikows Frage an sich selbst.", woru:"Вопрос Раскольникова к самому себе." },
    film:"„Verbrechen und Strafe“ (Lew Kulidschanow, 1969)", hde:"Schuld und Sühne Dostojewski Hörbuch", hru:"аудиокнига Преступление и наказание", mein:"" },

  { id:"akunin-fandorin", land:"ru", g:"krimi", autor:"Boris Akunin", titel:"Fandorin (Azazel)", orig:"Азазель", jahr:1998,
    de:"Moskau 1876: Ein junger Student erschießt sich im Park vor einer Frau. Der zwanzigjährige Polizeischreiber Erast Fandorin ermittelt und stößt auf eine geheime weltweite Organisation. Das ist der erste Fall einer langen Krimireihe. Akunin schreibt wie ein Schriftsteller des 19. Jahrhunderts – spannend und elegant.",
    ru:"Москва, 1876 год: молодой студент стреляется в саду на глазах у дамы. Двадцатилетний полицейский писарь Эраст Фандорин начинает расследование и выходит на тайную всемирную организацию. Это первое дело длинной серии детективов. Акунин пишет как писатель XIX века – увлекательно и изящно.",
    film:"„Azazel“ (Serie, 2002); „Türkisches Gambit“ (2005)", hde:"Akunin Fandorin Hörbuch", hru:"аудиокнига Акунин Азазель", mein:"" },

  /* ===================== 🇩🇪 Deutschland ===================== */
  { id:"goethe-faust", land:"de", g:"tragoedie", autor:"Johann Wolfgang von Goethe", titel:"Faust. Der Tragödie erster Teil", orig:"Faust", jahr:1808,
    de:"Der Gelehrte Doktor Faust hat alles studiert und weiß doch nichts. Er schließt einen Pakt mit dem Teufel Mephisto: Wenn er zu einem Augenblick sagt „Verweile doch!“, gehört seine Seele dem Teufel. Mephisto bringt ihn mit dem einfachen Mädchen Gretchen zusammen – diese Liebe zerstört sie. Im zweiten Teil wird Fausts Seele am Ende gerettet.",
    ru:"Учёный доктор Фауст изучил все науки и понял, что ничего не знает. Он заключает договор с чёртом Мефистофелем: если он скажет мгновению «Остановись!», его душа достанется чёрту. Мефистофель сводит его с простой девушкой Гретхен – эта любовь её губит. Во второй части душа Фауста в конце спасена.",
    z:{ de:"Das also war des Pudels Kern!", ru:"Так вот что сидело в пуделе! (= вот в чём суть)", wo:"Mephisto erscheint zuerst als schwarzer Pudel – heute sagt man es, wenn man den wahren Grund entdeckt.", woru:"Мефистофель сначала явился в виде чёрного пуделя. Так говорят, когда открылась истинная причина." },
    film:"„Faust“ (Gustaf Gründgens, 1960 – die berühmte Theateraufführung als Film)", hde:"Faust Goethe Hörbuch", hru:"аудиокнига Фауст Гёте", mein:"gelesen" },

  { id:"goethe-werther", land:"de", g:"liebe", autor:"Johann Wolfgang von Goethe", titel:"Die Leiden des jungen Werthers", orig:"Die Leiden des jungen Werthers", jahr:1774,
    de:"Der junge Werther erzählt in Briefen an einen Freund von seiner Liebe zu Lotte. Lotte ist aber schon mit dem ruhigen Albert verlobt. Werther kommt von ihr nicht los und verzweifelt immer mehr. Die Geschichte endet tragisch; das Buch machte den jungen Goethe in ganz Europa berühmt.",
    ru:"Молодой Вертер в письмах другу рассказывает о любви к Лотте. Но Лотта уже помолвлена со спокойным Альбертом. Вертер не может от неё оторваться и всё больше отчаивается. История кончается трагически; книга прославила молодого Гёте на всю Европу.",
    film:"„Die Leiden des jungen Werther“ (Egon Günther, DEFA 1976)", hde:"Die Leiden des jungen Werthers Hörbuch", hru:"аудиокнига Страдания юного Вертера", mein:"" },

  { id:"schiller-tell", land:"de", g:"historisch", autor:"Friedrich Schiller", titel:"Wilhelm Tell", orig:"Wilhelm Tell", jahr:1804,
    de:"Die Schweiz wird von dem grausamen Vogt Gessler unterdrückt. Weil Wilhelm Tell den Hut des Vogts nicht grüßt, muss er einen Apfel vom Kopf seines Sohnes schießen. Der Schuss gelingt. Danach tötet Tell den Vogt in einer engen Gasse, und das Volk befreit sich.",
    ru:"Швейцарию угнетает жестокий наместник Гесслер. Вильгельм Телль не кланяется шляпе наместника – и должен сбить яблоко с головы сына. Выстрел удаётся. Потом Телль убивает наместника в узком ущелье, и народ освобождается.",
    z:{ de:"Die Axt im Haus erspart den Zimmermann.", ru:"Топор в доме – и плотник не нужен (= сделай сам).", wo:"Tell, der alles selbst repariert. Auch von hier: „Durch diese hohle Gasse muss er kommen.“", woru:"Телль, который всё чинит сам. Отсюда же: «Через это узкое ущелье он должен пройти»." },
    film:"Aufführungen im Theater; jedes Jahr die Tellspiele in Interlaken (Schweiz)", hde:"Wilhelm Tell Schiller Hörbuch", hru:"аудиокнига Вильгельм Телль Шиллер", mein:"" },

  { id:"lessing-nathan", land:"de", g:"parabel", autor:"Gotthold Ephraim Lessing", titel:"Nathan der Weise", orig:"Nathan der Weise", jahr:1779,
    de:"Jerusalem zur Zeit der Kreuzzüge. Sultan Saladin fragt den klugen Juden Nathan: Welche Religion ist die wahre – Judentum, Christentum oder Islam? Nathan antwortet mit der Ringparabel: Ein Vater hatte drei Söhne und ließ zwei Kopien seines Zauberrings machen; keiner weiß, welcher echt ist. Jeder soll durch gute Taten beweisen, dass sein Ring der echte ist.",
    ru:"Иерусалим во время крестовых походов. Султан Саладин спрашивает мудрого еврея Натана: какая религия истинная – иудейство, христианство или ислам? Натан отвечает притчей о трёх кольцах: у отца было три сына, и он заказал две копии волшебного кольца; никто не знает, какое настоящее. Каждый должен добрыми делами доказать, что его кольцо – настоящее.",
    film:"„Nathan der Weise“ (Manfred Noa, 1922 – Stummfilm)", hde:"Nathan der Weise Lessing Hörbuch", hru:"Натан Мудрый Лессинг", mein:"" },

  { id:"grimm", land:"de", g:"maerchen", autor:"Jacob und Wilhelm Grimm", titel:"Kinder- und Hausmärchen", orig:"Kinder- und Hausmärchen", jahr:1812,
    de:"Die Brüder Grimm waren Sprachforscher. Sie sammelten alte Märchen, die man sich im Volk erzählte: Rotkäppchen, Hänsel und Gretel, Schneewittchen, Aschenputtel und über 200 weitere. Die Sammlung gehört heute zum Weltdokumentenerbe der UNESCO. Die Grimms schrieben außerdem das erste große „Deutsche Wörterbuch“.",
    ru:"Братья Гримм были языковедами. Они собирали старые народные сказки: Красная Шапочка, Гензель и Гретель, Белоснежка, Золушка и ещё более 200. Сегодня это собрание входит в «Память мира» ЮНЕСКО. Гриммы написали ещё и первый большой «Немецкий словарь».",
    z:{ de:"Spieglein, Spieglein an der Wand, wer ist die Schönste im ganzen Land?", ru:"Свет мой, зеркальце, скажи… (кто на свете всех милее?)", wo:"Die böse Königin in „Schneewittchen“. Puschkin hat daraus sein „Märchen von der toten Zarentochter“ gemacht.", woru:"Злая королева в «Белоснежке». Пушкин сделал из этого «Сказку о мёртвой царевне»." },
    film:"„Drei Haselnüsse für Aschenbrödel“ (1973) – der Weihnachtsfilm schlechthin", hde:"Grimms Märchen Hörbuch", hru:"аудиокнига сказки братьев Гримм", mein:"" },

  { id:"mann-budd", land:"de", g:"gesellschaft", autor:"Thomas Mann", titel:"Buddenbrooks", orig:"Buddenbrooks. Verfall einer Familie", jahr:1901,
    de:"Die reiche Kaufmannsfamilie Buddenbrook in Lübeck. Über vier Generationen wird die Familie immer schwächer: Die Söhne lieben Kunst und Musik mehr als den Handel. Die Firma geht unter, die Familie stirbt aus. Für diesen Roman bekam Thomas Mann 1929 den Nobelpreis.",
    ru:"Богатая купеческая семья Будденброков в Любеке. За четыре поколения семья слабеет: сыновья любят искусство и музыку больше, чем торговлю. Фирма гибнет, род угасает. За этот роман Томас Манн получил в 1929 году Нобелевскую премию.",
    z:{ de:"Verfall einer Familie", ru:"Упадок одной семьи", wo:"Der Untertitel des Romans – heute Inbegriff für das Ende einer Dynastie.", woru:"Подзаголовок романа – сегодня символ конца династии." },
    film:"„Buddenbrooks“ (Heinrich Breloer, 2008)", hde:"Buddenbrooks Hörbuch", hru:"аудиокнига Будденброки", mein:"" },

  { id:"kafka-verw", land:"cz", g:"parabel", autor:"Franz Kafka (Prag, schrieb deutsch)", titel:"Die Verwandlung", orig:"Die Verwandlung", jahr:1915,
    de:"Der Handelsvertreter Gregor Samsa wacht eines Morgens auf und ist ein riesiger Käfer. Seine erste Sorge: Er kommt zu spät zur Arbeit. Seine Familie, die er bisher ernährt hat, ekelt sich vor ihm und versteckt ihn. Am Ende sind alle erleichtert, als er stirbt.",
    ru:"Коммивояжёр Грегор Замза однажды утром просыпается огромным жуком. Его первая забота: он опаздывает на работу. Семья, которую он кормил, брезгует им и прячет его. В конце все с облегчением вздыхают, когда он умирает.",
    z:{ de:"kafkaesk", ru:"кафкианский", wo:"Ein eigenes Wort: so sagt man, wenn eine Lage absurd und bedrohlich ist – wie im Amt ohne Ausweg.", woru:"Отдельное слово: так говорят об абсурдной и пугающей ситуации – как в учреждении без выхода." },
    film:"„Die Verwandlung“ (Jan Němec, 1975)", hde:"Die Verwandlung Kafka Hörbuch", hru:"аудиокнига Превращение Кафка", mein:"" },

  { id:"remarque", land:"de", g:"krieg", autor:"Erich Maria Remarque", titel:"Im Westen nichts Neues", orig:"Im Westen nichts Neues", jahr:1928,
    de:"Der Schüler Paul Bäumer meldet sich mit seiner ganzen Klasse begeistert zum Ersten Weltkrieg. An der Front erlebt er Hunger, Angst und den Tod seiner Freunde. Er merkt, dass die Begeisterung eine Lüge war. Paul fällt an einem ruhigen Tag – der Heeresbericht meldet nur: „Im Westen nichts Neues.“",
    ru:"Школьник Пауль Боймер со всем классом добровольно идёт на Первую мировую войну. На фронте он узнаёт голод, страх и смерть друзей. Он понимает, что воодушевление было ложью. Пауль гибнет в тихий день – в сводке только: «На Западном фронте без перемен».",
    z:{ de:"Im Westen nichts Neues", ru:"На Западном фронте без перемен", wo:"Heute sagt man es scherzhaft, wenn sich nichts geändert hat.", woru:"Сегодня так шутливо говорят, когда ничего не изменилось." },
    film:"„Im Westen nichts Neues“ (Edward Berger, 2022 – vier Oscars)", hde:"Im Westen nichts Neues Hörbuch", hru:"аудиокнига На Западном фронте без перемен", mein:"" },

  { id:"sueskind", land:"de", g:"krimi", autor:"Patrick Süskind", titel:"Das Parfum", orig:"Das Parfum. Die Geschichte eines Mörders", jahr:1985,
    de:"Paris im 18. Jahrhundert: Jean-Baptiste Grenouille hat selbst keinen Geruch, aber die beste Nase der Welt. Er wird Parfümeur und will den vollkommenen Duft schaffen. Dafür tötet er junge Frauen, um ihren Duft einzufangen. Mit seinem Parfum kann er am Ende alle Menschen verzaubern.",
    ru:"Париж XVIII века: у Жана-Батиста Гренуя нет собственного запаха, зато у него лучший нос на свете. Он становится парфюмером и хочет создать совершенный аромат. Ради этого он убивает девушек, чтобы поймать их запах. В конце своими духами он может околдовать всех людей.",
    film:"„Das Parfum – Die Geschichte eines Mörders“ (Tom Tykwer, 2006)", hde:"Das Parfum Süskind Hörbuch", hru:"аудиокнига Парфюмер Зюскинд", mein:"beides" },

  /* ===================== 🇬🇧 England ===================== */
  { id:"shak-hamlet", land:"gb", g:"tragoedie", autor:"William Shakespeare", titel:"Hamlet", orig:"Hamlet, Prince of Denmark", jahr:1601,
    de:"Prinz Hamlet von Dänemark erfährt vom Geist seines Vaters: Sein Onkel hat den König vergiftet und die Mutter geheiratet. Hamlet soll Rache nehmen, zögert aber immer wieder. Er spielt den Verrückten, um die Wahrheit herauszufinden. Am Ende sterben fast alle, auch Hamlet.",
    ru:"Принц Гамлет узнаёт от призрака отца: дядя отравил короля и женился на матери. Гамлет должен отомстить, но всё время колеблется. Он притворяется безумным, чтобы узнать правду. В конце гибнут почти все, и Гамлет тоже.",
    z:{ de:"Sein oder Nichtsein, das ist hier die Frage.", ru:"Быть или не быть – вот в чём вопрос.", wo:"Hamlets berühmtester Monolog – ob man das Leiden ertragen oder sich wehren soll.", woru:"Знаменитый монолог Гамлета: терпеть страдания или бороться." },
    film:"„Hamlet“ (Grigori Kosinzew, 1964, mit Innokenti Smoktunowski)", hde:"Hamlet Shakespeare Hörbuch", hru:"аудиокнига Гамлет", mein:"" },

  { id:"shak-richard", land:"gb", g:"historisch", autor:"William Shakespeare", titel:"Richard III.", orig:"Richard III", jahr:1593,
    de:"Der bucklige und listige Herzog Richard will König von England werden. Er räumt alle aus dem Weg, sogar seine kleinen Neffen. Am Ende steht das ganze Land gegen ihn. In der Schlacht bei Bosworth (1485) wird sein Pferd getötet – er sucht verzweifelt ein neues und stirbt.",
    ru:"Горбатый и коварный герцог Ричард хочет стать королём Англии. Он убирает всех со своего пути, даже маленьких племянников. В конце против него поднимается вся страна. В битве при Босворте (1485) под ним убивают коня – он ищет нового и погибает.",
    z:{ de:"Ein Pferd! Ein Pferd! Mein Königreich für ein Pferd!", ru:"Коня! Коня! Полцарства за коня!", wo:"Richard in der letzten Schlacht – heute: alles geben für eine einzige nötige Sache.", woru:"Ричард в последней битве. Сегодня – отдать всё за одну нужную вещь." },
    film:"„Richard III.“ (Laurence Olivier, 1955; Richard Loncraine, 1995)", hde:"Richard III Shakespeare Hörbuch", hru:"аудиокнига Ричард III", mein:"" },

  { id:"shak-lear", land:"gb", g:"tragoedie", autor:"William Shakespeare", titel:"König Lear", orig:"King Lear", jahr:1606,
    de:"Der alte König Lear teilt sein Reich unter seinen drei Töchtern auf – nach den schönsten Worten über ihre Liebe. Die zwei älteren schmeicheln, die jüngste Cordelia sagt ehrlich die Wahrheit und wird verstoßen. Die Schmeichlerinnen jagen den Vater bald davon, er wird wahnsinnig. Nur Cordelia hilft ihm – zu spät.",
    ru:"Старый король Лир делит царство между тремя дочерьми – по тому, кто красивее скажет о любви. Старшие льстят, младшая Корделия честно говорит правду и изгнана. Льстивые дочери вскоре выгоняют отца, он сходит с ума. Только Корделия помогает ему – слишком поздно.",
    z:{ de:"Aus nichts wird nichts.", ru:"Из ничего и выйдет ничего.", wo:"Lear zu Cordelia, als sie „nichts“ Schmeichelhaftes sagen will.", woru:"Лир Корделии, когда она «ничего» льстивого не говорит." },
    film:"„König Lear“ (Grigori Kosinzew, 1970)", hde:"König Lear Shakespeare Hörbuch", hru:"аудиокнига Король Лир", mein:"" },

  { id:"doyle-holmes", land:"gb", g:"krimi", autor:"Arthur Conan Doyle", titel:"Sherlock Holmes", orig:"Sherlock Holmes", jahr:1887,
    de:"Der Londoner Detektiv Sherlock Holmes löst jeden Fall mit Beobachtung und Logik – an einem Fleck auf dem Ärmel erkennt er den Beruf. Sein Freund, der Arzt Dr. Watson, erzählt die Geschichten. Es gibt 4 Romane und 56 Erzählungen; der bekannteste Fall ist „Der Hund von Baskerville“. Ideal zum Hören: jede Erzählung dauert nur etwa eine Stunde.",
    ru:"Лондонский сыщик Шерлок Холмс раскрывает любое дело наблюдением и логикой – по пятну на рукаве он узнаёт профессию. Его друг, доктор Ватсон, рассказывает эти истории. Есть 4 романа и 56 рассказов; самое известное дело – «Собака Баскервилей». Идеально слушать: каждый рассказ – около часа.",
    z:{ de:"Elementar, mein lieber Watson!", ru:"Элементарно, Ватсон!", wo:"Kurios: Genau so steht der Satz in keinem Buch – er stammt aus späteren Filmen.", woru:"Любопытно: в книгах этой фразы ровно так нет – она из более поздних фильмов." },
    film:"„Sherlock Holmes und Dr. Watson“ (Igor Maslennikow, 1979–1986, mit Wassili Liwanow)", hde:"Sherlock Holmes Hörbuch", hru:"аудиокнига Шерлок Холмс", mein:"" },

  { id:"jerome-boot", land:"gb", g:"satire", autor:"Jerome K. Jerome", titel:"Drei Mann in einem Boot", orig:"Three Men in a Boat (To Say Nothing of the Dog)", jahr:1889,
    de:"Drei Freunde fühlen sich krank und überarbeitet und machen deshalb eine Bootsfahrt auf der Themse – mit dem Hund Montmorency. Beim Packen, Kochen und Zeltaufbauen geht alles schief. Dazwischen erzählt der Ich-Erzähler unzählige komische Geschichten, z. B. wie Onkel Podger ein Bild aufhängt. Das Buch gilt als eines der lustigsten der Welt.",
    ru:"Трое друзей чувствуют себя больными и переутомлёнными и отправляются в плавание по Темзе – с собакой Монморанси. При сборах, готовке и установке палатки всё идёт наперекосяк. Между делом рассказчик вспоминает бесчисленные смешные истории, например, как дядюшка Поджер вешал картину. Книга считается одной из самых смешных в мире.",
    z:{ de:"… vom Hund ganz zu schweigen", ru:"… не считая собаки", wo:"Aus dem Originaltitel – heute: und noch etwas, das man fast vergessen hätte.", woru:"Из оригинального названия – о том, что чуть не забыли посчитать." },
    film:"„Трое в лодке, не считая собаки“ (Naum Birman, 1979, mit Andrei Mironow)", hde:"Drei Mann in einem Boot Hörbuch", hru:"аудиокнига Трое в лодке не считая собаки", mein:"gelesen" },

  { id:"defoe-robinson", land:"gb", g:"abenteuer", autor:"Daniel Defoe", titel:"Robinson Crusoe", orig:"Robinson Crusoe", jahr:1719,
    de:"Der Seemann Robinson strandet nach einem Schiffbruch allein auf einer einsamen Insel. Er baut sich ein Haus, hält Ziegen und baut Getreide an – 28 Jahre lang. Später rettet er einen Eingeborenen vor Menschenfressern und nennt ihn Freitag. Ein Buch darüber, wie der Mensch mit Arbeit und Verstand überlebt.",
    ru:"Моряк Робинзон после кораблекрушения оказывается один на необитаемом острове. Он строит дом, разводит коз и выращивает зерно – 28 лет подряд. Позже он спасает туземца от людоедов и называет его Пятницей. Книга о том, как человек выживает трудом и разумом.",
    z:{ de:"mein Freitag", ru:"мой Пятница", wo:"So nennt man scherzhaft einen treuen Helfer.", woru:"Так шутливо называют верного помощника." },
    film:"„Robinson Crusoe“ (Stanislaw Goworuchin, 1972)", hde:"Robinson Crusoe Hörbuch", hru:"аудиокнига Робинзон Крузо", mein:"" },

  { id:"orwell-1984", land:"gb", g:"dystopie", autor:"George Orwell", titel:"1984", orig:"Nineteen Eighty-Four", jahr:1949,
    de:"In einem totalitären Staat wird jeder Mensch über einen Bildschirm überwacht. Winston Smith arbeitet im „Ministerium für Wahrheit“ und fälscht dort die Geschichte. Er verliebt sich heimlich in Julia und beginnt, gegen das System zu denken. Am Ende wird er gebrochen und liebt den Großen Bruder.",
    ru:"В тоталитарном государстве за каждым следят через экран. Уинстон Смит работает в «Министерстве правды» и подделывает историю. Он тайно влюбляется в Джулию и начинает мыслить против системы. В конце его ломают, и он любит Старшего Брата.",
    z:{ de:"Der Große Bruder sieht dich.", ru:"Старший Брат следит за тобой.", wo:"Die Plakate überall im Land. Davon kommt auch der Name der Fernsehshow „Big Brother“.", woru:"Плакаты по всей стране. Отсюда и название телешоу «Big Brother»." },
    film:"„1984“ (Michael Radford, 1984)", hde:"1984 Orwell Hörbuch", hru:"аудиокнига 1984 Оруэлл", mein:"" },

  /* ===================== 🇺🇸 USA ===================== */
  { id:"ohenry-haeuptling", land:"us", g:"satire", autor:"O. Henry", titel:"Das Lösegeld des Roten Häuptlings", orig:"The Ransom of Red Chief", jahr:1907,
    de:"Zwei Gauner entführen den Sohn eines reichen Mannes und wollen Lösegeld. Doch der Junge ist ein schrecklicher Wildfang: Er spielt „Roter Häuptling“ und quält die Entführer Tag und Nacht. Der Vater will ihn nicht zurückkaufen. Am Ende bezahlen die Gauner selbst, damit der Vater den Jungen zurücknimmt.",
    ru:"Два жулика похищают сына богача и хотят выкуп. Но мальчишка – ужасный сорванец: он играет в «Вождя краснокожих» и мучает похитителей день и ночь. Отец не хочет его выкупать. В конце жулики сами платят отцу, чтобы он забрал сына.",
    film:"„Деловые люди“ (Leonid Gaidai, 1962)", hde:"O. Henry Roter Häuptling", hru:"аудиокнига Вождь краснокожих О. Генри", mein:"gelesen" },

  { id:"ohenry-magi", land:"us", g:"gesellschaft", autor:"O. Henry", titel:"Das Geschenk der Weisen", orig:"The Gift of the Magi", jahr:1905,
    de:"Ein armes junges Ehepaar will sich zu Weihnachten etwas schenken. Della verkauft ihr wunderschönes langes Haar, um eine Kette für Jims Uhr zu kaufen. Jim verkauft seine Uhr, um ihr Kämme für ihr Haar zu kaufen. Beide Geschenke sind nutzlos – und doch das Wertvollste: die Liebe.",
    ru:"Бедная молодая пара хочет сделать друг другу подарки к Рождеству. Делла продаёт свои прекрасные длинные волосы, чтобы купить цепочку для часов Джима. Джим продаёт часы, чтобы купить ей гребни для волос. Оба подарка бесполезны – и всё же самые ценные: это любовь.",
    film:"mehrere Kurzfilme; zum Hören reichen 15 Minuten", hde:"Das Geschenk der Weisen O. Henry", hru:"аудиокнига Дары волхвов", mein:"" },

  { id:"bradbury-451", land:"us", g:"dystopie", autor:"Ray Bradbury", titel:"Fahrenheit 451", orig:"Fahrenheit 451", jahr:1953,
    de:"In der Zukunft sind Bücher verboten. Feuerwehrmänner löschen keine Brände mehr, sondern verbrennen Bücher – bei 451 Grad Fahrenheit brennt Papier. Der Feuerwehrmann Montag beginnt heimlich zu lesen und muss fliehen. Er findet Menschen, die ganze Bücher auswendig lernen, um sie zu retten.",
    ru:"В будущем книги запрещены. Пожарные больше не тушат пожары, а сжигают книги – при 451° по Фаренгейту горит бумага. Пожарный Монтэг начинает тайком читать и вынужден бежать. Он находит людей, которые учат целые книги наизусть, чтобы их спасти.",
    film:"„Fahrenheit 451“ (François Truffaut, 1966)", hde:"Fahrenheit 451 Hörbuch", hru:"аудиокнига 451 градус по Фаренгейту", mein:"gelesen" },

  { id:"twain-tom", land:"us", g:"abenteuer", autor:"Mark Twain", titel:"Die Abenteuer des Tom Sawyer", orig:"The Adventures of Tom Sawyer", jahr:1876,
    de:"Der Lausbub Tom lebt bei seiner Tante an einem Fluss in Amerika. Als Strafe soll er einen Zaun streichen – er tut so, als wäre es ein Vergnügen, und die anderen Jungen bezahlen ihn dafür, dass sie streichen dürfen. Mit seinem Freund Huckleberry Finn wird er nachts Zeuge eines Verbrechens. Am Ende finden die beiden einen Schatz.",
    ru:"Сорванец Том живёт у тёти на берегу реки в Америке. В наказание он должен покрасить забор – он делает вид, что это удовольствие, и мальчишки сами платят ему за право красить. С другом Гекльберри Финном он ночью становится свидетелем преступления. В конце друзья находят клад.",
    z:{ de:"den Zaun streichen lassen", ru:"покраска забора по Тому Сойеру", wo:"So nennt man es, wenn man andere dazu bringt, die eigene Arbeit gern zu machen.", woru:"Так говорят, когда умеют заставить других с радостью делать свою работу." },
    film:"„Приключения Тома Сойера и Гекльберри Финна“ (Stanislaw Goworuchin, 1981)", hde:"Tom Sawyer Hörbuch", hru:"аудиокнига Приключения Тома Сойера", mein:"" },

  { id:"salinger", land:"us", g:"gesellschaft", autor:"J. D. Salinger", titel:"Der Fänger im Roggen", orig:"The Catcher in the Rye", jahr:1951,
    de:"Der 16-jährige Holden Caulfield fliegt von seinem Internat. Bevor er nach Hause geht, irrt er drei Tage durch New York. Alle Erwachsenen findet er falsch und verlogen. Sein Traum: am Rand eines Roggenfeldes stehen und Kinder auffangen, bevor sie in den Abgrund fallen.",
    ru:"Шестнадцатилетнего Холдена Колфилда выгоняют из интерната. Прежде чем вернуться домой, он три дня бродит по Нью-Йорку. Все взрослые кажутся ему фальшивыми. Его мечта – стоять у края ржаного поля и ловить детей, чтобы они не упали в пропасть.",
    film:"keine Verfilmung – Salinger hat es nie erlaubt", hde:"Der Fänger im Roggen Hörbuch", hru:"аудиокнига Над пропастью во ржи", mein:"" },

  { id:"hemingway", land:"us", g:"gesellschaft", autor:"Ernest Hemingway", titel:"Der alte Mann und das Meer", orig:"The Old Man and the Sea", jahr:1952,
    de:"Der alte kubanische Fischer Santiago hat 84 Tage nichts gefangen. Allein im Boot fängt er einen riesigen Schwertfisch und kämpft drei Tage mit ihm. Auf dem Heimweg fressen die Haie den Fisch auf, nur das Skelett bleibt. Er hat verloren und doch nicht aufgegeben.",
    ru:"Старый кубинский рыбак Сантьяго 84 дня ничего не ловил. Один в лодке он ловит огромную рыбу и три дня с ней борется. На обратном пути акулы съедают рыбу, остаётся только скелет. Он проиграл – и всё же не сдался.",
    z:{ de:"Man kann vernichtet werden, aber nicht besiegt.", ru:"Человека можно уничтожить, но его нельзя победить.", wo:"Santiago im Kampf mit den Haien.", woru:"Сантьяго в борьбе с акулами." },
    film:"„Der alte Mann und das Meer“ (1958, mit Spencer Tracy)", hde:"Der alte Mann und das Meer Hörbuch", hru:"аудиокнига Старик и море", mein:"" },

  /* ===================== 🇫🇷 Frankreich ===================== */
  { id:"dumas-musketiere", land:"fr", g:"abenteuer", autor:"Alexandre Dumas", titel:"Die drei Musketiere", orig:"Les Trois Mousquetaires", jahr:1844,
    de:"Der junge d’Artagnan kommt aus der Provinz nach Paris und will Musketier des Königs werden. Am ersten Tag fordert er drei Musketiere zum Duell – Athos, Porthos und Aramis – und wird ihr bester Freund. Gemeinsam retten sie die Ehre der Königin vor dem listigen Kardinal Richelieu. Dabei kämpfen sie gegen die schöne, gefährliche Mylady.",
    ru:"Юный д’Артаньян приезжает из провинции в Париж и хочет стать королевским мушкетёром. В первый же день он вызывает на дуэль трёх мушкетёров – Атоса, Портоса и Арамиса – и становится их лучшим другом. Вместе они спасают честь королевы от коварного кардинала Ришелье. Против них – прекрасная и опасная миледи.",
    z:{ de:"Einer für alle, alle für einen!", ru:"Один за всех, и все за одного!", wo:"Der Wahlspruch der vier Freunde.", woru:"Девиз четырёх друзей." },
    film:"„Д’Артаньян и три мушкетёра“ (Georgi Jungwald-Chilkewitsch, 1979, mit Michail Bojarski)", hde:"Die drei Musketiere Hörbuch", hru:"аудиокнига Три мушкетёра", mein:"" },

  { id:"verne-80", land:"fr", g:"abenteuer", autor:"Jules Verne", titel:"In achtzig Tagen um die Welt", orig:"Le Tour du monde en quatre-vingts jours", jahr:1873,
    de:"Der pünktliche Engländer Phileas Fogg wettet im Klub: Er schafft es in 80 Tagen um die ganze Welt. Mit seinem Diener Passepartout reist er mit Zug, Schiff und sogar auf einem Elefanten. Ein Polizist verfolgt ihn, weil er ihn für einen Bankräuber hält. Fogg glaubt, er hat einen Tag verloren – doch durch die Datumsgrenze gewinnt er die Wette.",
    ru:"Пунктуальный англичанин Филеас Фогг спорит в клубе, что обогнёт земной шар за 80 дней. Со слугой Паспарту он едет поездом, плывёт на корабле и даже скачет на слоне. За ним гонится сыщик, который считает его грабителем банка. Фогг думает, что опоздал на день, – но из-за линии перемены дат выигрывает пари.",
    film:"„In 80 Tagen um die Welt“ (Michael Anderson, 1956)", hde:"In achtzig Tagen um die Welt Hörbuch", hru:"аудиокнига Вокруг света за 80 дней", mein:"" },

  { id:"saint-ex", land:"fr", g:"maerchen", autor:"Antoine de Saint-Exupéry", titel:"Der kleine Prinz", orig:"Le Petit Prince", jahr:1943,
    de:"Ein Pilot muss in der Wüste notlanden und trifft einen kleinen Prinzen von einem winzigen Planeten. Der Prinz erzählt von seiner Rose und von seiner Reise zu anderen Planeten mit seltsamen Erwachsenen. Ein Fuchs lehrt ihn, was Freundschaft bedeutet. Ein Märchen für Kinder, das eigentlich für Erwachsene geschrieben ist.",
    ru:"Лётчик терпит аварию в пустыне и встречает маленького принца с крошечной планеты. Принц рассказывает о своей розе и о путешествии по планетам со странными взрослыми. Лис учит его, что такое дружба. Сказка для детей, которая на самом деле написана для взрослых.",
    z:{ de:"Man sieht nur mit dem Herzen gut.", ru:"Зорко одно лишь сердце.", wo:"Das Geheimnis des Fuchses. Auch: „Du bist zeitlebens verantwortlich für das, was du dir vertraut gemacht hast.“", woru:"Секрет Лиса. Отсюда же: «Мы в ответе за тех, кого приручили»." },
    film:"„Der kleine Prinz“ (Mark Osborne, Zeichentrick 2015)", hde:"Der kleine Prinz Hörbuch", hru:"аудиокнига Маленький принц", mein:"" },

  /* ===================== 🇪🇸 Spanien ===================== */
  { id:"cervantes", land:"es", g:"satire", autor:"Miguel de Cervantes", titel:"Don Quijote", orig:"Don Quijote de la Mancha", jahr:1605,
    de:"Ein armer spanischer Edelmann liest so viele Ritterromane, dass er selbst Ritter werden will. Er nennt sich Don Quijote, steigt auf sein mageres Pferd Rosinante und zieht mit dem Bauern Sancho Pansa los. Windmühlen hält er für Riesen, Gasthäuser für Burgen, eine Bäuerin für seine Dame. Er gilt als der erste moderne Roman der Welt.",
    ru:"Бедный испанский идальго начитался рыцарских романов и решил сам стать рыцарем. Он называет себя Дон Кихотом, садится на тощего коня Росинанта и отправляется в путь с крестьянином Санчо Пансой. Ветряные мельницы он принимает за великанов, постоялые дворы – за замки, крестьянку – за прекрасную даму. Это считается первым современным романом в мире.",
    z:{ de:"gegen Windmühlen kämpfen", ru:"сражаться с ветряными мельницами", wo:"Don Quijote greift Windmühlen an – heute: gegen einen eingebildeten oder aussichtslosen Feind kämpfen.", woru:"Дон Кихот нападает на мельницы – сегодня: бороться с мнимым или непобедимым врагом." },
    film:"„Дон Кихот“ (Grigori Kosinzew, 1957, mit Nikolai Tscherkassow)", hde:"Don Quijote Hörbuch", hru:"аудиокнига Дон Кихот", mein:"" },

  /* ===================== 🌍 weitere Länder ===================== */
  { id:"homer-odyssee", land:"gr", g:"abenteuer", autor:"Homer", titel:"Die Odyssee", orig:"Ὀδύσσεια (Odýsseia)", jahr:-700,
    de:"Nach dem Trojanischen Krieg will der listige König Odysseus nach Hause auf seine Insel Ithaka. Die Götter lassen ihn zehn Jahre über das Meer irren: Er blendet den Zyklopen, widersteht dem Gesang der Sirenen und verliert alle Gefährten. Zu Hause warten seine treue Frau Penelope und viele freche Freier. Verkleidet als Bettler kehrt er zurück und nimmt sein Haus wieder ein.",
    ru:"После Троянской войны хитроумный царь Одиссей хочет вернуться на родной остров Итаку. Боги заставляют его десять лет скитаться по морю: он ослепляет циклопа, не поддаётся пению сирен и теряет всех спутников. Дома его ждут верная жена Пенелопа и множество наглых женихов. В обличье нищего он возвращается и снова становится хозяином дома.",
    z:{ de:"die Odyssee", ru:"одиссея", wo:"Der Titel selbst wurde zum Wort: eine lange Irrfahrt mit vielen Hindernissen. Auch: das Trojanische Pferd.", woru:"Само название стало словом: долгие скитания с препятствиями. Отсюда же: троянский конь." },
    film:"„Die Abenteuer des Odysseus“ (Franco Rossi, Serie 1968)", hde:"Odyssee Homer Hörbuch", hru:"аудиокнига Одиссея Гомер", mein:"" },

  { id:"lem-solaris", land:"pl", g:"scifi", autor:"Stanisław Lem", titel:"Solaris", orig:"Solaris", jahr:1961,
    de:"Der Psychologe Kelvin kommt auf eine Raumstation über dem Planeten Solaris. Der ganze Planet ist ein riesiger denkender Ozean, den die Menschen nicht verstehen können. Der Ozean schickt jedem Forscher einen Menschen aus seinen Erinnerungen – Kelvin trifft seine verstorbene Frau. Ein Buch über die Grenzen des menschlichen Verstehens.",
    ru:"Психолог Кельвин прилетает на станцию над планетой Солярис. Вся планета – огромный мыслящий океан, который люди не могут понять. Океан посылает каждому учёному человека из его воспоминаний – Кельвин встречает свою умершую жену. Книга о пределах человеческого понимания.",
    film:"„Solaris“ (Andrei Tarkowski, 1972)", hde:"Solaris Lem Hörbuch", hru:"аудиокнига Солярис Лем", mein:"" },

  { id:"coelho", land:"br", g:"parabel", autor:"Paulo Coelho", titel:"Der Alchimist", orig:"O Alquimista", jahr:1988,
    de:"Der spanische Hirte Santiago träumt zweimal von einem Schatz bei den Pyramiden in Ägypten. Er verkauft seine Schafe und macht sich auf die Reise durch die Wüste. Unterwegs lernt er von einem Alchimisten, auf sein Herz und auf die Zeichen zu hören. Der Schatz liegt am Ende ganz woanders, als er dachte.",
    ru:"Испанский пастух Сантьяго дважды видит во сне клад у египетских пирамид. Он продаёт овец и отправляется в путь через пустыню. По дороге алхимик учит его слушать своё сердце и знаки. Клад в конце оказывается совсем не там, где он думал.",
    film:"keine bekannte Verfilmung", hde:"Der Alchimist Coelho Hörbuch", hru:"аудиокнига Алхимик Коэльо", mein:"gelesen" },

  { id:"backman-ove", land:"se", g:"gesellschaft", autor:"Fredrik Backman", titel:"Ein Mann namens Ove", orig:"En man som heter Ove", jahr:2012,
    de:"Ove ist ein mürrischer älterer Schwede, ordentlich bis zur Pedanterie. Seit seine Frau Sonja tot ist und er seine Arbeit verloren hat, sieht er keinen Sinn mehr im Leben. Doch die neuen Nachbarn stören ihn ständig: Mal muss er ein Auto fahren, mal jemanden ins Krankenhaus bringen. Langsam taut der Brummbär auf und wird fast ein Großvater für die ganze Straße.",
    ru:"Уве – ворчливый пожилой швед, аккуратный до педантизма. С тех пор как умерла жена Соня и он потерял работу, он не видит смысла в жизни. Но новые соседи постоянно ему мешают: то машину отвезти, то кого-то в больницу. Постепенно ворчун оттаивает и становится почти дедушкой для всей улицы.",
    film:"„Ein Mann namens Ove“ (Hannes Holm, 2015); „Ein Mann namens Otto“ (2022, mit Tom Hanks)", hde:"Ein Mann namens Ove Hörbuch", hru:"аудиокнига Вторая жизнь Уве", mein:"gelesen" }
];

// ============================================================
// 2026-12-12: russische Titel und Autoren – für den Modus „Russisch“ (Text und Vorlesen)
// RU: русские названия и авторы – для режима «по-русски».   id: { t: Titel, a: Autor, f: Film }
// ============================================================
window.Q_WERKE_RU = {
  "strug-gott":        { t:"Трудно быть богом", a:"Аркадий и Борис Стругацкие" },
  "strug-hotel":       { t:"Отель «У Погибшего Альпиниста»", a:"Аркадий и Борис Стругацкие" },
  "strug-picknick":    { t:"Пикник на обочине", a:"Аркадий и Борис Стругацкие" },
  "strug-montag":      { t:"Понедельник начинается в субботу", a:"Аркадий и Борис Стругацкие" },
  "ilf-stuehle":       { t:"Двенадцать стульев", a:"Илья Ильф и Евгений Петров" },
  "ilf-kalb":          { t:"Золотой телёнок", a:"Илья Ильф и Евгений Петров" },
  "bulg-herz":         { t:"Собачье сердце", a:"Михаил Булгаков" },
  "bulg-meister":      { t:"Мастер и Маргарита", a:"Михаил Булгаков" },
  "bulg-iwan":         { t:"Иван Васильевич", a:"Михаил Булгаков" },
  "gribo":             { t:"Горе от ума", a:"Александр Грибоедов" },
  "puschkin-onegin":   { t:"Евгений Онегин", a:"Александр Пушкин" },
  "gogol-seelen":      { t:"Мёртвые души", a:"Николай Гоголь" },
  "tolstoi-anna":      { t:"Анна Каренина", a:"Лев Толстой" },
  "dosto-schuld":      { t:"Преступление и наказание", a:"Фёдор Достоевский" },
  "akunin-fandorin":   { t:"Азазель (Фандорин)", a:"Борис Акунин" },
  "goethe-faust":      { t:"Фауст. Часть первая", a:"Иоганн Вольфганг Гёте" },
  "goethe-werther":    { t:"Страдания юного Вертера", a:"Иоганн Вольфганг Гёте" },
  "schiller-tell":     { t:"Вильгельм Телль", a:"Фридрих Шиллер" },
  "lessing-nathan":    { t:"Натан Мудрый", a:"Готхольд Эфраим Лессинг" },
  "grimm":             { t:"Детские и домашние сказки", a:"Якоб и Вильгельм Гримм" },
  "mann-budd":         { t:"Будденброки", a:"Томас Манн" },
  "kafka-verw":        { t:"Превращение", a:"Франц Кафка (Прага, писал по-немецки)" },
  "remarque":          { t:"На Западном фронте без перемен", a:"Эрих Мария Ремарк" },
  "sueskind":          { t:"Парфюмер. История одного убийцы", a:"Патрик Зюскинд" },
  "shak-hamlet":       { t:"Гамлет", a:"Уильям Шекспир" },
  "shak-richard":      { t:"Ричард III", a:"Уильям Шекспир" },
  "shak-lear":         { t:"Король Лир", a:"Уильям Шекспир" },
  "doyle-holmes":      { t:"Шерлок Холмс", a:"Артур Конан Дойл" },
  "jerome-boot":       { t:"Трое в лодке, не считая собаки", a:"Джером К. Джером" },
  "defoe-robinson":    { t:"Робинзон Крузо", a:"Даниель Дефо" },
  "orwell-1984":       { t:"1984", a:"Джордж Оруэлл" },
  "ohenry-haeuptling": { t:"Вождь краснокожих", a:"О. Генри" },
  "ohenry-magi":       { t:"Дары волхвов", a:"О. Генри" },
  "bradbury-451":      { t:"451 градус по Фаренгейту", a:"Рэй Брэдбери" },
  "twain-tom":         { t:"Приключения Тома Сойера", a:"Марк Твен" },
  "salinger":          { t:"Над пропастью во ржи", a:"Джером Д. Сэлинджер" },
  "hemingway":         { t:"Старик и море", a:"Эрнест Хемингуэй" },
  "dumas-musketiere":  { t:"Три мушкетёра", a:"Александр Дюма" },
  "verne-80":          { t:"Вокруг света за восемьдесят дней", a:"Жюль Верн" },
  "saint-ex":          { t:"Маленький принц", a:"Антуан де Сент-Экзюпери" },
  "cervantes":         { t:"Дон Кихот", a:"Мигель де Сервантес" },
  "homer-odyssee":     { t:"Одиссея", a:"Гомер" },
  "lem-solaris":       { t:"Солярис", a:"Станислав Лем" },
  "coelho":            { t:"Алхимик", a:"Пауло Коэльо" },
  "backman-ove":       { t:"Вторая жизнь Уве", a:"Фредрик Бакман" }
};
