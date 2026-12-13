// ============================================================
// das Kulturerbe – die Malerei, die Architektur, die Musik, die großen Menschen
// 2026-12-12, mit Claude. Die Literatur steht extra in literatur/werke.js.
// DE: Ein Eintrag = eine Karte. Neues einfach unten im passenden Bereich anhängen.
// RU: Одна запись = одна карточка. Новое – добавить в нужный раздел.
//
// Felder / поля:
//   id, b (der Bereich: mal arch art mus mensch), land, unesco (true = UNESCO-Welterbe)
//   titel, wer (Künstler / Lebensdaten), zeit (Text)
//   de    – 2–3 Sätze auf Deutsch        ru – по-русски (кнопка «Russisch»)
//   merk  – { de, ru } das Besondere / интересный факт (optional)
//   ort   – { name, lat, lon }  wo man es sehen / hören kann
//   such  – Suchwörter für Wikipedia (optional, sonst der Titel)
//   hoer  – Suchwörter für YouTube (Musik zum Anhören, optional)
//   kunst – true: Link zu Google Arts & Culture (Bilder in hoher Auflösung)
//   mehr  – { text, url } Link zu einer eigenen Quantura-Seite (optional)
//   bild  – genauer Wikipedia-Artikel für das Bild (optional, sonst Suche) · galerie:true – mehrere Bilder (2026-12-13)
// ============================================================
window.Q_ERBE = [
  /* ===================== 🎨 die Malerei ===================== */
  { id:"sixtina", b:"mal", land:"it", titel:"Die Sixtinische Madonna", wer:"Raffael (1483–1520)", zeit:"1512/13", kunst:true,
    de:"Maria schwebt mit dem Jesuskind auf den Wolken, links der heilige Papst Sixtus, rechts die heilige Barbara. Unten stützen sich zwei kleine Engel nachdenklich auf den Rahmen – sie sind heute berühmter als das ganze Bild und auf unzähligen Postkarten.",
    ru:"Мадонна с Младенцем парит на облаках, слева папа Сикст, справа святая Варвара. Внизу два ангелочка задумчиво облокотились на раму – сегодня они знамениты сами по себе.",
    merk:{ de:"1754 kaufte der sächsische Kurfürst August III. die Madonna in Italien. 1945 brachte die Rote Armee sie nach Moskau, 1955 kam sie nach Dresden zurück.", ru:"В 1754 году её купил саксонский курфюрст Август III. В 1945-м Красная армия вывезла её в Москву, в 1955-м её вернули в Дрезден." },
    ort:{ name:"Dresden – die Gemäldegalerie Alte Meister (im Zwinger)", lat:51.0533, lon:13.7339 } },

  { id:"pelzrock", b:"mal", land:"de", titel:"Das Selbstbildnis im Pelzrock", wer:"Albrecht Dürer (1471–1528)", zeit:"1500", kunst:true,
    de:"Dürer malt sich selbst streng von vorn, mit langen Locken – so, wie man damals nur Christus malte. Das war ein mutiges Zeichen: Der Künstler ist kein einfacher Handwerker mehr, sondern ein Schöpfer.",
    ru:"Дюрер пишет себя строго анфас, с длинными локонами – так тогда изображали только Христа. Смелый знак: художник больше не ремесленник, а творец.",
    merk:{ de:"Von Dürer stammt auch „Der Feldhase“ (1502, Wien) – jedes Haar einzeln gemalt.", ru:"Дюреру принадлежит и «Заяц» (1502, Вена) – каждая шерстинка выписана отдельно." },
    ort:{ name:"München – die Alte Pinakothek", lat:48.1482, lon:11.5700 } },

  { id:"wanderer", b:"mal", land:"de", titel:"Der Wanderer über dem Nebelmeer", wer:"Caspar David Friedrich (1774–1840)", zeit:"um 1818", kunst:true,
    de:"Ein Mann steht von hinten gesehen auf einem Felsen und blickt über ein Meer aus Nebel und Berggipfeln. Wir sehen, was er sieht – und fühlen uns klein vor der Natur. Das Bild ist das Sinnbild der deutschen Romantik.",
    ru:"Человек стоит спиной к нам на скале и смотрит на море тумана и горных вершин. Мы видим то же, что и он, – и чувствуем себя маленькими перед природой. Символ немецкого романтизма.",
    ort:{ name:"Hamburg – die Hamburger Kunsthalle", lat:53.5559, lon:10.0022 } },

  { id:"mona", b:"mal", land:"it", titel:"Die Mona Lisa", wer:"Leonardo da Vinci (1452–1519)", zeit:"um 1503–1519", kunst:true,
    de:"Das berühmteste Gemälde der Welt: das Bildnis einer Florentiner Kaufmannsfrau mit dem rätselhaften Lächeln. Leonardo malte mit weichen, verschwimmenden Übergängen ohne harte Linien. Das Bild ist überraschend klein – nur 77 × 53 cm.",
    ru:"Самая знаменитая картина в мире: портрет жены флорентийского купца с загадочной улыбкой. Леонардо писал мягкими, тающими переходами без резких линий. Картина неожиданно маленькая – 77 × 53 см.",
    merk:{ de:"1911 wurde sie aus dem Louvre gestohlen – erst danach wurde sie weltberühmt. 1913 kam sie zurück.", ru:"В 1911 году её украли из Лувра – и только тогда она стала мировой знаменитостью. В 1913 году её вернули." },
    ort:{ name:"Paris – der Louvre", lat:48.8606, lon:2.3376 } },

  { id:"abendmahl", b:"mal", land:"it", unesco:true, titel:"Das Abendmahl", wer:"Leonardo da Vinci (1452–1519)", zeit:"1494–1498",
    de:"Jesus sagt beim letzten Essen: „Einer von euch wird mich verraten.“ Leonardo malt genau diesen Augenblick – die zwölf Apostel erschrecken, streiten, fragen. Das Bild ist ein Wandgemälde im Speisesaal eines Klosters.",
    ru:"На последней трапезе Иисус говорит: «Один из вас предаст меня». Леонардо пишет именно этот миг – двенадцать апостолов в смятении, спорят, переспрашивают. Это роспись на стене монастырской трапезной.",
    merk:{ de:"Besuch nur mit Anmeldung, 15 Minuten pro Gruppe – Karten früh buchen!", ru:"Посещение только по записи, 15 минут на группу – билеты брать заранее!" },
    ort:{ name:"Mailand – Santa Maria delle Grazie", lat:45.4659, lon:9.1709 } },

  { id:"nachtwache", b:"mal", land:"nl", titel:"Die Nachtwache", wer:"Rembrandt (1606–1669)", zeit:"1642", kunst:true,
    de:"Eine Amsterdamer Bürgerwehr marschiert los – mit Trommel, Fahne, Gewehren und einem Mädchen im Licht. Das riesige Bild (fast 4,5 × 3,8 m) ist voller Bewegung statt steifer Gruppenporträts.",
    ru:"Амстердамское ополчение выступает в поход – с барабаном, знаменем, ружьями и девочкой в луче света. Огромная картина (почти 4,5 × 3,8 м) полна движения вместо скучного группового портрета.",
    merk:{ de:"Eigentlich spielt die Szene am Tag – der alte Firnis hatte das Bild nur nachgedunkelt.", ru:"На самом деле сцена дневная – картину просто затемнил старый лак." },
    ort:{ name:"Amsterdam – das Rijksmuseum", lat:52.3600, lon:4.8852 } },

  { id:"perle", b:"mal", land:"nl", titel:"Das Mädchen mit dem Perlenohrring", wer:"Jan Vermeer (1632–1675)", zeit:"um 1665", kunst:true,
    de:"Ein Mädchen mit blauem Turban dreht sich zu uns um, der Mund leicht geöffnet, am Ohr eine große Perle. Man weiß nicht, wer sie war. Man nennt das Bild auch „die Mona Lisa des Nordens“.",
    ru:"Девушка в синем тюрбане оборачивается к нам, губы чуть приоткрыты, в ухе крупная жемчужина. Кто она – неизвестно. Картину называют «Мона Лизой Севера».",
    ort:{ name:"Den Haag – das Mauritshuis", lat:52.0804, lon:4.3143 } },

  { id:"sonnenblumen", b:"mal", land:"nl", galerie:true, titel:"Die Sonnenblumen", wer:"Vincent van Gogh (1853–1890)", zeit:"1888/89", kunst:true,
    de:"Gelbe Sonnenblumen in einer Vase – mit dicken, leuchtenden Pinselstrichen. Van Gogh malte mehrere Fassungen, um das Zimmer seines Freundes Gauguin zu schmücken. Zu Lebzeiten verkaufte er fast nichts, heute gehören seine Bilder zu den teuersten der Welt.",
    ru:"Жёлтые подсолнухи в вазе – густыми, светящимися мазками. Ван Гог написал несколько вариантов, чтобы украсить комнату друга Гогена. При жизни он почти ничего не продал, сегодня его картины – одни из самых дорогих в мире.",
    ort:{ name:"Amsterdam – das Van Gogh Museum", lat:52.3584, lon:4.8811 } },

  { id:"kuss", b:"mal", land:"at", titel:"Der Kuss", wer:"Gustav Klimt (1862–1918)", zeit:"1908/09", kunst:true,
    de:"Ein Liebespaar umarmt sich auf einer Blumenwiese, eingehüllt in Gewänder aus echtem Blattgold. Das Bild ist das Symbol des Wiener Jugendstils.",
    ru:"Влюблённые обнимаются на цветочном лугу, окутанные одеждами из настоящего сусального золота. Символ венского модерна (югендстиля).",
    ort:{ name:"Wien – das Obere Belvedere", lat:48.1915, lon:16.3809 } },

  { id:"woge", b:"mal", land:"ru", titel:"Die neunte Woge", wer:"Iwan Aiwasowski (1817–1900)", zeit:"1850",
    de:"Nach einem Sturm klammern sich Schiffbrüchige an einen Mast. Die riesige „neunte Woge“ – nach dem Seemannsglauben die stärkste – rollt auf sie zu, doch die Sonne bricht schon durch. Aiwasowski malte über 6000 Bilder, fast alle vom Meer.",
    ru:"После бури потерпевшие крушение держатся за обломок мачты. На них идёт огромный «девятый вал» – по поверью моряков, самый страшный, но солнце уже пробивается. Айвазовский написал более 6000 картин, почти все – о море.",
    ort:{ name:"Sankt Petersburg – das Russische Museum", lat:59.9386, lon:30.3322 } },

  { id:"treidler", b:"mal", land:"ru", titel:"Die Wolgatreidler", wer:"Ilja Repin (1844–1930)", zeit:"1870–1873",
    de:"Elf erschöpfte Männer ziehen in Gurten ein schweres Schiff die Wolga hinauf. Jeder hat sein eigenes Gesicht und Schicksal; nur der Junge in der Mitte hebt den Kopf. Das Bild machte den jungen Repin berühmt.",
    ru:"Одиннадцать измученных мужчин в лямках тянут тяжёлую баржу вверх по Волге. У каждого своё лицо и судьба; только юноша в центре поднимает голову. Картина прославила молодого Репина.",
    ort:{ name:"Sankt Petersburg – das Russische Museum", lat:59.9386, lon:30.3322 } },

  /* ===================== 🏛️ die Architektur ===================== */
  { id:"koelner-dom", b:"arch", land:"de", unesco:true, titel:"Der Kölner Dom", wer:"die Gotik", zeit:"1248–1880",
    de:"Eine der größten gotischen Kathedralen der Welt, mit zwei Türmen von 157 Metern. Man baute über 600 Jahre daran – mit einer langen Pause von fast 300 Jahren. Im Dom liegt der goldene Dreikönigenschrein.",
    ru:"Один из крупнейших готических соборов мира, две башни по 157 метров. Строили больше 600 лет – с перерывом почти в 300 лет. Внутри – золотая рака Трёх волхвов.",
    merk:{ de:"Von Willich aus ein schöner Tagesausflug – mit dem Zug ist man in gut einer Stunde da.", ru:"Из Виллиха – отличная поездка на один день, поездом чуть больше часа." },
    ort:{ name:"Köln", lat:50.9413, lon:6.9583 } },

  { id:"aachener-dom", b:"arch", land:"de", unesco:true, titel:"Der Aachener Dom", wer:"Karl der Große", zeit:"um 800",
    de:"Karl der Große ließ hier seine Pfalzkapelle mit acht Ecken bauen; er ist hier auch begraben. Über 600 Jahre lang wurden in Aachen die deutschen Könige gekrönt. 1978 war der Dom das erste deutsche UNESCO-Welterbe.",
    ru:"Карл Великий построил здесь восьмиугольную дворцовую капеллу и здесь же похоронен. Больше 600 лет в Ахене короновали немецких королей. В 1978 году собор стал первым объектом ЮНЕСКО в Германии.",
    ort:{ name:"Aachen", lat:50.7747, lon:6.0839 } },

  { id:"zollverein", b:"arch", land:"de", unesco:true, titel:"Die Zeche Zollverein", wer:"Fritz Schupp und Martin Kremmer", zeit:"1932 (Schacht XII)",
    de:"Ein Steinkohlebergwerk, gebaut im klaren Bauhaus-Stil – man nannte es „die schönste Zeche der Welt“. 1986 wurde sie stillgelegt, heute ist sie Museum, mit dem Ruhr Museum in der alten Kohlenwäsche. Das Fördergerüst ist das Wahrzeichen des Ruhrgebiets.",
    ru:"Угольная шахта, построенная в чистом стиле Баухауз, – её называли «самой красивой шахтой в мире». В 1986 году её закрыли, сегодня это музей (Рурский музей в бывшей углемойке). Копёр шахты – символ Рурской области.",
    ort:{ name:"Essen", lat:51.4863, lon:7.0450 } },

  { id:"neuschwanstein", b:"arch", land:"de", unesco:true, titel:"Das Schloss Neuschwanstein", wer:"König Ludwig II. von Bayern (1845–1886)", zeit:"1869–1886",
    de:"Der „Märchenkönig“ Ludwig II. ließ sich ein Ritterschloss wie aus einer Sage bauen – mit moderner Technik wie Zentralheizung und Telefon. Er wohnte nur wenige Monate darin. Seit 2025 gehören seine Schlösser zum UNESCO-Welterbe.",
    ru:"«Сказочный король» Людвиг II построил себе рыцарский замок как из легенды – с новейшей техникой: центральным отоплением и телефоном. Он прожил в нём всего несколько месяцев. С 2025 года его замки – наследие ЮНЕСКО.",
    merk:{ de:"Das Schloss war das Vorbild für das Disney-Schloss. Es liegt nur 5 km von Füssen.", ru:"Замок стал образцом для замка Диснея. От Фюссена до него всего 5 км." },
    ort:{ name:"Schwangau bei Füssen", lat:47.5576, lon:10.7498 } },

  { id:"eltz", b:"arch", land:"de", titel:"Die Burg Eltz", wer:"die Familie Eltz", zeit:"seit dem 12. Jahrhundert",
    de:"Eine Ritterburg mitten im Wald, die nie zerstört wurde. Sie gehört seit über 850 Jahren derselben Familie. Von 1965 bis 1995 war sie auf dem 500-DM-Schein abgebildet.",
    ru:"Рыцарский замок посреди леса, который ни разу не был разрушен. Больше 850 лет он принадлежит одной семье. На банкноте в 500 марок (1965–1995) была изображена именно она.",
    ort:{ name:"Wierschem an der Mosel", lat:50.2056, lon:7.3367 } },

  { id:"wartburg", b:"arch", land:"de", unesco:true, titel:"Die Wartburg", wer:"die Landgrafen von Thüringen", zeit:"ab 1067",
    de:"Eine Burg hoch über Eisenach. Hier versteckte sich Martin Luther 1521/22 als „Junker Jörg“ und übersetzte das Neue Testament ins Deutsche – ein Grundstein der deutschen Schriftsprache.",
    ru:"Замок над Айзенахом. Здесь в 1521–1522 годах скрывался Мартин Лютер под именем «юнкер Йорг» и перевёл Новый Завет на немецкий – основа немецкого литературного языка.",
    ort:{ name:"Eisenach", lat:50.9663, lon:10.3062 } },

  { id:"frauenkirche", b:"arch", land:"de", titel:"Die Frauenkirche Dresden", wer:"George Bähr", zeit:"1726–1743, wieder aufgebaut 1994–2005",
    de:"Die barocke Kirche mit der großen steinernen Kuppel stürzte nach dem Bombenangriff im Februar 1945 ein. Jahrzehntelang lag sie als Trümmerberg da. Mit Spenden aus aller Welt wurde sie Stein für Stein wieder aufgebaut – die alten, dunklen Steine sieht man noch.",
    ru:"Барочная церковь с огромным каменным куполом рухнула после бомбардировки в феврале 1945 года. Десятилетиями она лежала грудой руин. На пожертвования со всего мира её восстановили камень за камнем – старые тёмные камни видны до сих пор.",
    ort:{ name:"Dresden", lat:51.0519, lon:13.7416 } },

  { id:"sanssouci", b:"arch", land:"de", unesco:true, titel:"Das Schloss Sanssouci", wer:"Friedrich der Große (1712–1786)", zeit:"1745–1747",
    de:"Ein kleines Sommerschloss auf Weinbergterrassen. Der Name ist Französisch: „sans souci“ – ohne Sorge. Friedrich der Große ist hier begraben.",
    ru:"Небольшой летний дворец на виноградных террасах. Название французское: sans souci – «без забот». Здесь похоронен Фридрих Великий.",
    merk:{ de:"Auf sein Grab legen Besucher Kartoffeln – er hat den Kartoffelanbau in Preußen durchgesetzt.", ru:"На его могилу кладут картошку – он внедрил выращивание картофеля в Пруссии." },
    ort:{ name:"Potsdam", lat:52.4043, lon:13.0384 } },

  { id:"brandenburger", b:"arch", land:"de", titel:"Das Brandenburger Tor", wer:"Carl Gotthard Langhans", zeit:"1788–1791",
    de:"Das Stadttor mit der Quadriga oben – einem Wagen mit vier Pferden. Fast 30 Jahre stand es direkt an der Berliner Mauer. Heute ist es das Symbol der deutschen Einheit.",
    ru:"Городские ворота с квадригой наверху – колесницей с четвёркой коней. Почти 30 лет они стояли прямо у Берлинской стены. Сегодня это символ единства Германии.",
    merk:{ de:"Napoleon nahm die Quadriga 1806 mit nach Paris; 1814 kam sie zurück.", ru:"Наполеон в 1806 году увёз квадригу в Париж; в 1814 году её вернули." },
    ort:{ name:"Berlin", lat:52.5163, lon:13.3777 } },

  { id:"speicherstadt", b:"arch", land:"de", unesco:true, titel:"Die Speicherstadt", wer:"der Hamburger Hafen", zeit:"1883–1927",
    de:"Der größte Lagerhauskomplex der Welt aus rotem Backstein, gebaut auf Eichenpfählen im Wasser. Hier lagerten Kaffee, Tee und Gewürze. Heute gibt es dort auch das Miniatur Wunderland.",
    ru:"Крупнейший в мире комплекс складов из красного кирпича на дубовых сваях в воде. Здесь хранили кофе, чай и пряности. Сегодня там и «Миниатюрная страна чудес».",
    ort:{ name:"Hamburg", lat:53.5437, lon:9.9937 } },

  { id:"basilius", b:"arch", land:"ru", unesco:true, titel:"Die Basilius-Kathedrale", wer:"Zar Iwan IV. (der Schreckliche)", zeit:"1555–1561",
    de:"Die bunte Kirche mit den Zwiebeltürmen am Roten Platz wurde zum Sieg über Kasan gebaut. Sie besteht eigentlich aus neun Kirchen. Nach einer Legende ließ der Zar die Baumeister blenden, damit sie nie wieder so etwas bauen.",
    ru:"Пёстрый храм с луковичными куполами на Красной площади построен в честь взятия Казани. На самом деле это девять церквей. По легенде, царь велел ослепить зодчих, чтобы они больше не построили ничего подобного.",
    ort:{ name:"Moskau – der Rote Platz", lat:55.7525, lon:37.6231 } },

  { id:"eiffel", b:"arch", land:"fr", unesco:true, titel:"Der Eiffelturm", wer:"Gustave Eiffel", zeit:"1887–1889",
    de:"Der Eisenturm wurde für die Weltausstellung 1889 gebaut und sollte nach 20 Jahren wieder abgerissen werden. Viele Pariser fanden ihn hässlich. Er blieb, weil er als Funkturm nützlich war.",
    ru:"Железную башню построили для Всемирной выставки 1889 года и собирались снести через 20 лет. Многие парижане считали её уродливой. Она осталась, потому что пригодилась как радиобашня.",
    ort:{ name:"Paris", lat:48.8584, lon:2.2945 } },

  { id:"kolosseum", b:"arch", land:"it", unesco:true, titel:"Das Kolosseum", wer:"die römischen Kaiser", zeit:"72–80 n. Chr.",
    de:"Das größte Amphitheater der Antike für etwa 50 000 Zuschauer. Hier kämpften Gladiatoren und wilde Tiere. Das Wort kommt von einer riesigen Statue (dem Koloss) des Kaisers Nero, die daneben stand.",
    ru:"Крупнейший амфитеатр древности примерно на 50 000 зрителей. Здесь сражались гладиаторы и дикие звери. Название – от огромной статуи (колосса) императора Нерона, стоявшей рядом.",
    ort:{ name:"Rom", lat:41.8902, lon:12.4922 } },

  { id:"sagrada", b:"arch", land:"es", unesco:true, titel:"Die Sagrada Família", wer:"Antoni Gaudí (1852–1926)", zeit:"seit 1882",
    de:"Eine riesige Kirche, die wie gewachsen aussieht – Säulen wie Bäume, Türme wie Tropfsteine. Gaudí arbeitete über 40 Jahre daran. Sie ist bis heute nicht fertig.",
    ru:"Огромный храм, который будто вырос сам, – колонны как деревья, башни как сталактиты. Гауди работал над ним больше 40 лет. Храм не достроен до сих пор.",
    ort:{ name:"Barcelona", lat:41.4036, lon:2.1744 } },

  /* --- 2026-12-12: die Weltwunder / чудеса света --- */
  { id:"gizeh", b:"arch", land:"eg", unesco:true, titel:"Die Pyramiden von Gizeh", wer:"die Pharaonen Cheops, Chephren und Mykerinos", zeit:"um 2600–2500 v. Chr.",
    de:"Die Cheops-Pyramide war fast 4000 Jahre lang das höchste Bauwerk der Welt (heute 139 m). Sie besteht aus über zwei Millionen Steinblöcken. Von den sieben Weltwundern der Antike steht nur sie noch.",
    ru:"Пирамида Хеопса почти 4000 лет была самым высоким сооружением в мире (сегодня 139 м). В ней более двух миллионов каменных блоков. Из семи чудес света древности сохранилась только она.",
    merk:{ de:"Davor liegt die Sphinx – ein Löwe mit Menschenkopf, aus dem Felsen gehauen.", ru:"Перед ними – Сфинкс: лев с головой человека, высеченный из скалы." },
    ort:{ name:"Gizeh bei Kairo", lat:29.9792, lon:31.1342 } },

  { id:"bigben", b:"arch", land:"gb", unesco:true, titel:"Big Ben und der Westminster-Palast", wer:"Charles Barry und Augustus Pugin", zeit:"1840–1870",
    de:"Im Westminster-Palast tagt das britische Parlament. Big Ben heißt eigentlich nur die große Glocke (über 13 Tonnen) im Uhrturm; der Turm selbst heißt seit 2012 „Elizabeth Tower“. Die Uhr geht seit 1859 sehr genau.",
    ru:"В Вестминстерском дворце заседает британский парламент. Биг-Бен – это, собственно, только большой колокол (более 13 тонн) в часовой башне; сама башня с 2012 года называется «башня Елизаветы». Часы идут очень точно с 1859 года.",
    merk:{ de:"Die Uhr wird mit alten Pennys auf dem Pendel genau eingestellt – ein Penny macht etwa 0,4 Sekunden pro Tag.", ru:"Часы подстраивают старыми монетками-пенни на маятнике – одна монета даёт примерно 0,4 секунды в сутки." },
    ort:{ name:"London", lat:51.5007, lon:-0.1246 } },

  { id:"chichen", b:"arch", land:"mx", unesco:true, titel:"Chichén Itzá – die Pyramide der Maya", wer:"die Maya", zeit:"um 600–1200",
    de:"Die Stufenpyramide „El Castillo“ ist ein steinerner Kalender: vier Treppen mit je 91 Stufen plus die Plattform ergeben 365 – die Tage des Jahres. Die Maya waren große Astronomen und Mathematiker; sie kannten schon die Null.",
    ru:"Ступенчатая пирамида «Эль-Кастильо» – каменный календарь: четыре лестницы по 91 ступени плюс площадка дают 365 – дни года. Майя были великими астрономами и математиками; они уже знали ноль.",
    merk:{ de:"Zur Tagundnachtgleiche im Frühling und Herbst wirft die Sonne einen Schatten, der wie eine Schlange die Treppe hinunterkriecht.", ru:"В дни равноденствия весной и осенью солнце отбрасывает тень, которая ползёт по лестнице, как змея." },
    ort:{ name:"Yucatán, Mexiko", lat:20.6843, lon:-88.5678 } },

  { id:"machupicchu", b:"arch", land:"pe", unesco:true, titel:"Machu Picchu", wer:"die Inka", zeit:"um 1450",
    de:"Eine Stadt der Inka hoch in den Anden, auf etwa 2400 m. Die Steine sind ohne Mörtel so genau aufeinandergesetzt, dass kein Messer dazwischen passt. Die spanischen Eroberer haben sie nie gefunden.",
    ru:"Город инков высоко в Андах, примерно на 2400 м. Камни уложены без раствора так точно, что между ними не пролезет нож. Испанские завоеватели её так и не нашли.",
    merk:{ de:"Weltbekannt wurde sie erst 1911 durch den Amerikaner Hiram Bingham.", ru:"Всемирно известным город стал только в 1911 году благодаря американцу Хайраму Бингему." },
    ort:{ name:"die Anden, Peru", lat:-13.1631, lon:-72.5450 } },

  { id:"tajmahal", b:"arch", land:"in", unesco:true, titel:"Das Taj Mahal", wer:"der Großmogul Shah Jahan", zeit:"1632–1653",
    de:"Ein Grabmal aus weißem Marmor, das der Herrscher für seine geliebte Frau Mumtaz Mahal bauen ließ. Etwa 20 000 Arbeiter bauten über 20 Jahre daran. Es gilt als das schönste Denkmal der Liebe.",
    ru:"Мавзолей из белого мрамора, который правитель построил для любимой жены Мумтаз-Махал. Около 20 000 рабочих строили его больше 20 лет. Его называют самым красивым памятником любви.",
    ort:{ name:"Agra, Indien", lat:27.1751, lon:78.0421 } },

  { id:"mauer", b:"arch", land:"cn", unesco:true, titel:"Die Chinesische Mauer", wer:"viele Kaiserdynastien", zeit:"ab dem 7. Jh. v. Chr., die heutige Mauer vor allem 1368–1644",
    de:"Eigentlich viele Mauern zum Schutz vor den Reitervölkern aus dem Norden. Alle Teile zusammen sind über 20 000 km lang. Der bekannte Teil aus Stein stammt aus der Zeit der Ming-Kaiser.",
    ru:"На самом деле много стен для защиты от кочевников с севера. Все участки вместе – больше 20 000 км. Известная каменная часть построена при императорах династии Мин.",
    merk:{ de:"Ein Irrtum: Vom Mond aus kann man die Mauer nicht sehen – sie ist viel zu schmal.", ru:"Заблуждение: с Луны стену не видно – она слишком узкая." },
    ort:{ name:"Mutianyu bei Peking", lat:40.4319, lon:116.5704 } },

  /* ===================== 🏺 die Artefakte – die Rätsel der Geschichte ===================== */
  { id:"nebra", b:"art", land:"de", titel:"Die Himmelsscheibe von Nebra", wer:"die Bronzezeit", zeit:"um 1600 v. Chr.",
    de:"Eine Bronzescheibe mit Sonne, Mond und Sternen aus Gold – das älteste bekannte Bild des Himmels. Man erkennt die Plejaden (das Siebengestirn). Sie half wohl, den Kalender für Aussaat und Ernte zu bestimmen.",
    ru:"Бронзовый диск с золотыми Солнцем, Луной и звёздами – древнейшее известное изображение неба. Видны Плеяды (Стожары). Вероятно, по нему определяли время сева и урожая.",
    merk:{ de:"1999 fanden Raubgräber die Scheibe; 2002 wurde sie bei einer Polizeiaktion in Basel sichergestellt. Am Fundort steht heute die „Arche Nebra“.", ru:"В 1999 году диск нашли «чёрные копатели»; в 2002 году его изъяла полиция в Базеле. На месте находки сегодня центр «Арка Небры»." },
    such:"Himmelsscheibe von Nebra", ort:{ name:"Halle (Saale) – das Landesmuseum für Vorgeschichte", lat:51.4772, lon:11.9671 } },

  { id:"antikythera", b:"art", land:"gr", titel:"Der Mechanismus von Antikythera", wer:"die alten Griechen", zeit:"um 150–100 v. Chr.",
    de:"Ein Gerät aus Bronze-Zahnrädern, gefunden 1901 in einem Schiffswrack. Mit einer Kurbel zeigte es die Bewegung von Sonne, Mond und Planeten und sagte Finsternisse voraus. Man nennt es den ältesten Analogrechner der Welt.",
    ru:"Устройство из бронзовых шестерёнок, найденное в 1901 году в затонувшем корабле. Поворотом рукоятки оно показывало движение Солнца, Луны и планет и предсказывало затмения. Его называют древнейшим аналоговым компьютером в мире.",
    merk:{ de:"Forscher am University College London haben 2021 einen vollständigen Nachbau (das Modell) vorgestellt.", ru:"В 2021 году учёные Университетского колледжа Лондона представили полную реконструкцию." },
    such:"Mechanismus von Antikythera", hoer:"Antikythera Mechanismus Dokumentation", ort:{ name:"Athen – das Archäologische Nationalmuseum", lat:37.9890, lon:23.7323 } },

  { id:"bagdad", b:"art", land:"iq", titel:"Die Bagdad-Batterie", wer:"die Parther oder Sassaniden", zeit:"um 200 v. Chr. – 600 n. Chr.",
    de:"Ein Tongefäß mit einem Kupferzylinder und einem Eisenstab, gefunden 1936 bei Bagdad im Irak. Mit Essig gefüllt liefert ein Nachbau etwa ein halbes Volt. Ob es wirklich eine Batterie war, ist umstritten – vielleicht war es nur ein Behälter für Schriftrollen.",
    ru:"Глиняный сосуд с медным цилиндром и железным стержнем, найден в 1936 году под Багдадом в Ираке. Наполненная уксусом копия даёт примерно полвольта. Была ли это батарейка – спорно; возможно, это просто футляр для свитков.",
    merk:{ de:"Mit Ägypten verbindet man oft die „Glühbirne von Dendera“ – ein Tempelrelief. Fachleute sehen darin eine Lotusblüte mit Schlange, keine Lampe.", ru:"С Египтом обычно связывают «лампочку из Дендеры» – рельеф в храме. Учёные видят в нём цветок лотоса со змеёй, а не лампу." },
    such:"Bagdad-Batterie", ort:{ name:"Bagdad – das Irakische Nationalmuseum", lat:33.3280, lon:44.3863 } },

  { id:"rosette", b:"art", land:"eg", titel:"Der Stein von Rosette", wer:"Priester im alten Ägypten", zeit:"196 v. Chr.",
    de:"Ein Steinblock mit demselben Text in drei Schriften: Hieroglyphen, demotisch und Griechisch. Französische Soldaten fanden ihn 1799. Mit seiner Hilfe entzifferte Jean-François Champollion 1822 die Hieroglyphen.",
    ru:"Каменная плита с одним и тем же текстом тремя письменами: иероглифами, демотическим письмом и по-гречески. Её нашли французские солдаты в 1799 году. С её помощью Жан-Франсуа Шампольон в 1822 году расшифровал иероглифы.",
    merk:{ de:"Nach dem Stein heißt die Raumsonde „Rosetta“ (ESA): Sie sollte die Geheimnisse eines Kometen „entziffern“. Ihr Landegerät „Philae“ setzte 2014 als erstes auf einem Kometen auf.", ru:"В его честь названа космическая миссия ЕКА «Розетта»: она должна была «расшифровать» тайны кометы. Её посадочный модуль «Филы» в 2014 году первым сел на комету." },
    such:"Stein von Rosette", mehr:{ text:"☄️ die Rosetta-Mission", url:"/pages/faecher/astronomie/rosetta.html" }, ort:{ name:"London – das British Museum", lat:51.5194, lon:-0.1270 } },

  { id:"terrakotta", b:"art", land:"cn", unesco:true, titel:"Die Terrakotta-Armee", wer:"der erste Kaiser Chinas, Qin Shihuangdi", zeit:"um 210 v. Chr.",
    de:"Über 8000 lebensgroße Soldaten aus gebranntem Ton bewachen das Grab des ersten Kaisers. Jedes Gesicht ist anders. Bauern fanden sie 1974, als sie einen Brunnen gruben.",
    ru:"Более 8000 солдат в человеческий рост из обожжённой глины охраняют гробницу первого императора. Все лица разные. Крестьяне нашли их в 1974 году, когда копали колодец.",
    merk:{ de:"die Terrakotta ← italienisch terra cotta, wörtlich „gebrannte Erde“.", ru:"Терракота – от итальянского terra cotta, дословно «обожжённая земля»." },
    ort:{ name:"Xi’an, China", lat:34.3853, lon:109.2785 } },

  { id:"voynich", b:"art", land:"us", titel:"Das Voynich-Manuskript", wer:"unbekannt", zeit:"um 1404–1438",
    de:"Ein Buch mit über 200 Seiten in einer unbekannten Schrift, voller Bilder von seltsamen Pflanzen, Sternen und badenden Frauen. Niemand konnte es bisher lesen – auch nicht die besten Codeknacker des Zweiten Weltkriegs. Benannt ist es nach dem Buchhändler Wilfrid Voynich, der es 1912 kaufte.",
    ru:"Книга более чем на 200 страниц неизвестным письмом, полная рисунков странных растений, звёзд и купающихся женщин. Её до сих пор никто не смог прочитать – даже лучшие дешифровщики Второй мировой войны. Названа по букинисту Вилфриду Войничу, купившему её в 1912 году.",
    merk:{ de:"Die ganze Handschrift kann man online in hoher Auflösung durchblättern (Yale-Universität).", ru:"Всю рукопись можно пролистать онлайн в высоком разрешении (Йельский университет)." },
    such:"Voynich-Manuskript", ort:{ name:"New Haven (USA) – die Beinecke-Bibliothek der Yale-Universität", lat:41.3113, lon:-72.9271 } },

  { id:"nazca", b:"art", land:"pe", unesco:true, titel:"Die Nazca-Linien", wer:"die Nazca-Kultur", zeit:"um 500 v. Chr. – 500 n. Chr.",
    de:"Riesige Bilder in der Wüste Perus – ein Affe, eine Spinne, ein Kolibri, dazu kilometerlange gerade Linien. Man sieht sie richtig nur aus der Luft. Wozu sie dienten, weiß man nicht sicher – vielleicht für Rituale ums Wasser.",
    ru:"Огромные рисунки в пустыне Перу – обезьяна, паук, колибри и прямые линии длиной в километры. По-настоящему их видно только с воздуха. Зачем они – точно неизвестно; возможно, для обрядов, связанных с водой.",
    merk:{ de:"Erforscht und geschützt hat sie ein halbes Leben lang die Deutsche Maria Reiche aus Dresden – in Peru nennt man sie „die Dame der Linien“.", ru:"Полжизни их изучала и защищала немка Мария Райхе из Дрездена – в Перу её называют «дамой линий»." },
    such:"Nazca-Linien", ort:{ name:"die Wüste bei Nazca, Peru", lat:-14.7390, lon:-75.1300 } },

  { id:"stonehenge", b:"art", land:"gb", unesco:true, titel:"Stonehenge", wer:"die Jungsteinzeit", zeit:"um 3000–1500 v. Chr.",
    de:"Ein Kreis aus riesigen Steinen, manche über 20 Tonnen schwer. Einige kleinere Steine wurden über 200 km aus Wales herangeschafft – ohne Rad und Metall. Zur Sommersonnenwende geht die Sonne genau über dem „Fersenstein“ auf.",
    ru:"Круг из огромных камней, некоторые весом больше 20 тонн. Часть меньших камней доставили более чем за 200 км из Уэльса – без колеса и металла. В летнее солнцестояние солнце восходит точно над «Пяточным камнем».",
    ort:{ name:"bei Salisbury, England", lat:51.1789, lon:-1.8262 } },

  { id:"phaistos", b:"art", land:"gr", titel:"Der Diskos von Phaistos", wer:"die minoische Kultur auf Kreta", zeit:"um 1700 v. Chr.",
    de:"Eine Tonscheibe, auf beiden Seiten spiralförmig mit 242 Zeichen bedeckt. Die Zeichen wurden mit Stempeln eingedrückt – fast wie ein Buchdruck 3000 Jahre vor Gutenberg. Entziffert hat sie bis heute niemand.",
    ru:"Глиняный диск, с обеих сторон по спирали покрытый 242 знаками. Знаки выдавлены штампами – почти книгопечатание за 3000 лет до Гутенберга. Расшифровать его до сих пор никто не смог.",
    such:"Diskos von Phaistos", ort:{ name:"Heraklion (Kreta) – das Archäologische Museum", lat:35.3389, lon:25.1366 } },

  /* ===================== 🎵 die Musik ===================== */
  { id:"bach", b:"mus", land:"de", titel:"Johann Sebastian Bach", wer:"1685–1750", zeit:"der Barock",
    de:"Bach war 27 Jahre lang Kantor an der Thomaskirche in Leipzig und schrieb jede Woche neue Musik für den Gottesdienst. Zu Lebzeiten galt er als altmodisch, heute als der größte Komponist überhaupt. Er hatte 20 Kinder.",
    ru:"Бах 27 лет был кантором церкви Святого Фомы в Лейпциге и каждую неделю писал новую музыку для богослужения. При жизни его считали старомодным, сегодня – величайшим композитором. У него было 20 детей.",
    merk:{ de:"Sein Grab ist in der Thomaskirche. „Bach“ heißt auf Deutsch auch der kleine Fluss – Beethoven sagte: „Nicht Bach, Meer sollte er heißen!“", ru:"Его могила – в церкви Святого Фомы. Bach по-немецки – «ручей». Бетховен сказал: «Не ручей, а море ему имя!»" },
    hoer:"Bach Air Orchestersuite 3", ort:{ name:"Leipzig – die Thomaskirche", lat:51.3395, lon:12.3730 } },

  { id:"haendel", b:"mus", land:"de", titel:"Georg Friedrich Händel", wer:"1685–1759", zeit:"der Barock",
    de:"Händel wurde im selben Jahr wie Bach geboren, ging aber nach London und wurde dort ein Star. Sein Oratorium „Der Messias“ mit dem „Halleluja“ ist weltberühmt.",
    ru:"Гендель родился в один год с Бахом, но уехал в Лондон и стал там звездой. Его оратория «Мессия» с хором «Аллилуйя» знаменита на весь мир.",
    merk:{ de:"Beim „Halleluja“ stehen die Zuhörer in England traditionell auf.", ru:"Во время «Аллилуйя» слушатели в Англии по традиции встают." },
    hoer:"Händel Halleluja Messias", ort:{ name:"Halle (Saale) – das Händel-Haus", lat:51.4857, lon:11.9727 } },

  { id:"mozart", b:"mus", land:"at", titel:"Wolfgang Amadeus Mozart", wer:"1756–1791", zeit:"die Klassik",
    de:"Ein Wunderkind: Mit fünf Jahren komponierte er, mit sechs spielte er vor der Kaiserin. In nur 35 Lebensjahren schrieb er über 600 Werke – Opern wie „Die Zauberflöte“ und „Eine kleine Nachtmusik“.",
    ru:"Вундеркинд: в пять лет сочинял, в шесть играл перед императрицей. За 35 лет жизни написал более 600 произведений – оперы вроде «Волшебной флейты» и «Маленькую ночную серенаду».",
    hoer:"Mozart Eine kleine Nachtmusik", ort:{ name:"Salzburg – das Geburtshaus (Getreidegasse)", lat:47.8000, lon:13.0430 } },

  { id:"beethoven", b:"mus", land:"de", titel:"Ludwig van Beethoven", wer:"1770–1827", zeit:"die Klassik / die Romantik",
    de:"Beethoven wurde in Bonn geboren und lebte in Wien. Schon mit etwa 30 Jahren begann er taub zu werden – seine größten Werke schrieb er, ohne sie hören zu können. Der Schlusschor seiner 9. Sinfonie, die „Ode an die Freude“, ist heute die Hymne Europas.",
    ru:"Бетховен родился в Бонне и жил в Вене. Уже около тридцати лет он начал глохнуть – величайшие произведения он написал, не слыша их. Финал его Девятой симфонии, «Ода к радости», – сегодня гимн Европы.",
    merk:{ de:"Das Beethoven-Haus in Bonn ist von Willich aus ein guter Tagesausflug.", ru:"Дом Бетховена в Бонне – хорошая поездка на один день из Виллиха." },
    hoer:"Beethoven 9. Sinfonie Ode an die Freude", ort:{ name:"Bonn – das Beethoven-Haus", lat:50.7375, lon:7.1017 } },

  { id:"stillenacht", b:"mus", land:"at", titel:"„Stille Nacht, heilige Nacht“", wer:"Joseph Mohr (Text), Franz Xaver Gruber (Melodie)", zeit:"1818",
    de:"Weil die Orgel kaputt war, schrieben der Hilfspfarrer und der Lehrer am Heiligabend ein einfaches Lied für Gitarre. Es wurde das bekannteste Weihnachtslied der Welt, übersetzt in über 300 Sprachen.",
    ru:"Орган сломался, и в сочельник помощник священника и учитель написали простую песню для гитары. Она стала самой известной рождественской песней в мире – переведена более чем на 300 языков.",
    merk:{ de:"1914 sangen deutsche und britische Soldaten es zusammen beim „Weihnachtsfrieden“ an der Front.", ru:"В 1914 году немецкие и британские солдаты пели её вместе во время «Рождественского перемирия» на фронте." },
    hoer:"Stille Nacht heilige Nacht", ort:{ name:"Oberndorf bei Salzburg – die Stille-Nacht-Kapelle", lat:47.9447, lon:12.9381 } },

  { id:"wagner", b:"mus", land:"de", titel:"Richard Wagner", wer:"1813–1883", zeit:"die Romantik",
    de:"Wagner schrieb riesige Opern nach alten Sagen, vor allem „Der Ring des Nibelungen“ – vier Abende, etwa 15 Stunden Musik. Für seine Werke ließ er ein eigenes Theater in Bayreuth bauen. Bezahlt hat vieles sein Bewunderer König Ludwig II. – der von Neuschwanstein.",
    ru:"Вагнер писал огромные оперы по старинным сагам, прежде всего «Кольцо нибелунга» – четыре вечера, около 15 часов музыки. Для своих опер он построил собственный театр в Байройте. Многое оплатил его поклонник король Людвиг II – тот самый, из Нойшванштайна.",
    hoer:"Wagner Walkürenritt", ort:{ name:"Bayreuth – das Festspielhaus", lat:49.9597, lon:11.5794 } },

  { id:"strauss", b:"mus", land:"at", titel:"„An der schönen blauen Donau“", wer:"Johann Strauss (Sohn), 1825–1899", zeit:"1867",
    de:"Der berühmteste Walzer der Welt, vom „Walzerkönig“ aus Wien. Er gilt als heimliche Hymne Österreichs. Jedes Jahr am 1. Januar wird er beim Neujahrskonzert der Wiener Philharmoniker gespielt.",
    ru:"Самый знаменитый вальс в мире, от венского «короля вальса». Его считают неофициальным гимном Австрии. Каждый год 1 января он звучит на Новогоднем концерте Венской филармонии.",
    hoer:"An der schönen blauen Donau Neujahrskonzert", ort:{ name:"Wien – die Strauss-Wohnung (Praterstraße)", lat:48.2163, lon:16.3836 } },

  { id:"tschaikowski", b:"mus", land:"ru", titel:"Pjotr Tschaikowski", wer:"1840–1893", zeit:"die Romantik",
    de:"Der bekannteste russische Komponist. Seine Ballette „Schwanensee“, „Dornröschen“ und „Der Nussknacker“ werden auf der ganzen Welt getanzt – „Der Nussknacker“ besonders zu Weihnachten.",
    ru:"Самый известный русский композитор. Его балеты «Лебединое озеро», «Спящая красавица» и «Щелкунчик» танцуют во всём мире – «Щелкунчика» особенно на Рождество.",
    hoer:"Tschaikowski Schwanensee", ort:{ name:"Klin bei Moskau – das Tschaikowski-Haus", lat:56.3384, lon:36.7228 } },

  { id:"vivaldi", b:"mus", land:"it", titel:"„Die vier Jahreszeiten“", wer:"Antonio Vivaldi (1678–1741)", zeit:"1725",
    de:"Vier Violinkonzerte: Frühling, Sommer, Herbst und Winter. Man hört Vögel, ein Gewitter, Jäger und Eis. Vivaldi war Priester und Musiklehrer an einem Waisenhaus für Mädchen in Venedig.",
    ru:"Четыре скрипичных концерта: весна, лето, осень и зима. Слышны птицы, гроза, охотники и лёд. Вивальди был священником и учителем музыки в сиротском приюте для девочек в Венеции.",
    hoer:"Vivaldi Vier Jahreszeiten Frühling", ort:{ name:"Venedig – die Kirche La Pietà", lat:45.4341, lon:12.3448 } },

  /* ===================== 👤 die großen Menschen ===================== */
  { id:"leibniz", b:"mensch", land:"de", titel:"Gottfried Wilhelm Leibniz", wer:"1646–1716, der Universalgelehrte", zeit:"die Aufklärung",
    de:"Leibniz erfand (gleichzeitig mit Newton) die Infinitesimalrechnung und baute eine Rechenmaschine für alle vier Grundrechenarten. Er beschrieb das Dualsystem aus 0 und 1 – die Grundlage jedes Computers. Er lebte 40 Jahre in Hannover.",
    ru:"Лейбниц (одновременно с Ньютоном) создал дифференциальное и интегральное исчисление и построил счётную машину для всех четырёх действий. Он описал двоичную систему из 0 и 1 – основу любого компьютера. 40 лет он прожил в Ганновере.",
    merk:{ de:"Sein Grab ist in der Neustädter Hof- und Stadtkirche in Hannover.", ru:"Его могила – в Нойштедтской церкви в Ганновере." },
    ort:{ name:"Hannover – die Neustädter Hof- und Stadtkirche", lat:52.3713, lon:9.7302 } },

  { id:"gauss", b:"mensch", land:"de", titel:"Carl Friedrich Gauß", wer:"1777–1855, der „Fürst der Mathematiker“", zeit:"",
    de:"Als Schüler rechnete er die Summe 1 + 2 + … + 100 in Sekunden aus. Mit 19 Jahren zeigte er, wie man ein regelmäßiges 17-Eck mit Zirkel und Lineal konstruiert. Er vermaß das Königreich Hannover und erfand mit Weber einen elektrischen Telegrafen.",
    ru:"Школьником он за секунды сложил числа от 1 до 100. В 19 лет показал, как построить правильный 17-угольник циркулем и линейкой. Он провёл геодезическую съёмку Ганноверского королевства и вместе с Вебером изобрёл электрический телеграф.",
    merk:{ de:"Er war auf dem 10-DM-Schein, mit der Glockenkurve (die Gaußsche Normalverteilung). Geboren in Braunschweig, begraben in Göttingen.", ru:"Он был на банкноте в 10 марок вместе с «колоколом» (нормальное распределение). Родился в Брауншвейге, похоронен в Гёттингене." },
    ort:{ name:"Göttingen – der Albanifriedhof", lat:51.5341, lon:9.9439 } },

  { id:"gutenberg", b:"mensch", land:"de", titel:"Johannes Gutenberg", wer:"um 1400–1468", zeit:"das Mittelalter",
    de:"Gutenberg erfand um 1450 den Buchdruck mit beweglichen Metallbuchstaben. Vorher wurden Bücher mit der Hand abgeschrieben. Seine Bibel ist das erste große gedruckte Buch Europas.",
    ru:"Около 1450 года Гутенберг изобрёл книгопечатание с подвижными металлическими литерами. До этого книги переписывали от руки. Его Библия – первая большая печатная книга Европы.",
    ort:{ name:"Mainz – das Gutenberg-Museum", lat:49.9994, lon:8.2763 } },

  { id:"luther", b:"mensch", land:"de", unesco:true, titel:"Martin Luther", wer:"1483–1546", zeit:"die Reformation",
    de:"1517 veröffentlichte der Mönch Luther in Wittenberg 95 Thesen gegen den Ablasshandel – das war der Beginn der Reformation. Seine Übersetzung der Bibel ins Deutsche prägte die deutsche Sprache bis heute. Viele Sprichwörter stammen von ihm.",
    ru:"В 1517 году монах Лютер обнародовал в Виттенберге 95 тезисов против продажи индульгенций – начало Реформации. Его перевод Библии на немецкий сформировал немецкий язык до наших дней. Многие поговорки идут от него.",
    merk:{ de:"Von Luther: „dem Volk aufs Maul schauen“ – so reden wie die Leute.", ru:"От Лютера: «смотреть народу в рот» – говорить так, как говорят люди." },
    ort:{ name:"Lutherstadt Wittenberg", lat:51.8664, lon:12.6430 } },

  { id:"mercator", b:"mensch", land:"de", titel:"Gerhard Mercator", wer:"1512–1594, der Kartograf", zeit:"",
    de:"Mercator lebte über 40 Jahre in Duisburg. Er erfand die Mercator-Projektion: eine Weltkarte, auf der man mit geradem Kurs segeln kann – bis heute die Grundlage vieler Karten. Von ihm stammt auch das Wort „der Atlas“ für ein Kartenbuch.",
    ru:"Меркатор больше 40 лет прожил в Дуйсбурге. Он изобрёл проекцию Меркатора – карту мира, по которой можно прокладывать прямой курс; до сих пор основа многих карт. От него же слово «атлас» для сборника карт.",
    merk:{ de:"Duisburg liegt ganz nah bei Willich – Mercators Globen und Karten sind dort im Museum.", ru:"Дуйсбург совсем рядом с Виллихом – глобусы и карты Меркатора хранятся там в музее." },
    ort:{ name:"Duisburg – das Kultur- und Stadthistorische Museum", lat:51.4336, lon:6.7712 } },

  { id:"roentgen", b:"mensch", land:"de", titel:"Wilhelm Conrad Röntgen", wer:"1845–1923", zeit:"",
    de:"1895 entdeckte Röntgen Strahlen, die durch den Körper gehen – das erste Bild zeigte die Hand seiner Frau mit dem Ehering. 1901 bekam er den allerersten Nobelpreis für Physik. Ein Patent wollte er nicht – die Entdeckung sollte allen gehören.",
    ru:"В 1895 году Рентген открыл лучи, проходящие сквозь тело, – на первом снимке была рука его жены с обручальным кольцом. В 1901 году он получил самую первую Нобелевскую премию по физике. От патента отказался – открытие должно принадлежать всем.",
    ort:{ name:"Remscheid-Lennep – das Deutsche Röntgen-Museum", lat:51.1866, lon:7.2615 } },

  { id:"benz", b:"mensch", land:"de", titel:"Carl Benz und Bertha Benz", wer:"1844–1929 / 1849–1944", zeit:"",
    de:"1886 meldete Carl Benz das erste Automobil zum Patent an. Zwei Jahre später fuhr seine Frau Bertha heimlich mit den Söhnen über 100 km von Mannheim nach Pforzheim – die erste Fernfahrt der Welt. Benzin kaufte sie unterwegs in einer Apotheke.",
    ru:"В 1886 году Карл Бенц запатентовал первый автомобиль. Через два года его жена Берта тайком проехала с сыновьями более 100 км из Мангейма в Пфорцхайм – первая в мире дальняя поездка. Бензин она купила по пути в аптеке.",
    ort:{ name:"Ladenburg – das Automuseum Dr. Carl Benz", lat:49.4730, lon:8.6080 } },

  { id:"einstein", b:"mensch", land:"de", titel:"Albert Einstein", wer:"1879–1955", zeit:"",
    de:"Einstein wurde in Ulm geboren. Mit der Relativitätstheorie zeigte er, dass Zeit und Raum nicht fest sind, und fand die Formel E = mc². Den Nobelpreis bekam er aber für etwas anderes: die Erklärung des Fotoeffekts.",
    ru:"Эйнштейн родился в Ульме. Теорией относительности он показал, что время и пространство не абсолютны, и вывел формулу E = mc². А Нобелевскую премию получил за другое – за объяснение фотоэффекта.",
    ort:{ name:"Ulm", lat:48.3984, lon:9.9916 } },

  { id:"kant", b:"mensch", land:"ru", titel:"Immanuel Kant", wer:"1724–1804, der Philosoph", zeit:"die Aufklärung",
    de:"Kant verließ seine Heimatstadt Königsberg fast nie und war so pünktlich, dass man nach seinem Spaziergang die Uhren stellte. Er fragte: Was kann ich wissen? Was soll ich tun? Sein Grab ist am Dom in Königsberg, dem heutigen Kaliningrad.",
    ru:"Кант почти не покидал родной Кёнигсберг и был так пунктуален, что по его прогулке сверяли часы. Он спрашивал: что я могу знать? что я должен делать? Его могила – у Кафедрального собора в Кёнигсберге, нынешнем Калининграде.",
    ort:{ name:"Kaliningrad (Königsberg) – der Dom", lat:54.7062, lon:20.5117 } },

  { id:"lomonossow", b:"mensch", land:"ru", titel:"Michail Lomonossow", wer:"1711–1765", zeit:"",
    de:"Ein Fischersohn aus dem Norden, der zu Fuß nach Moskau ging, um zu lernen. Er war Chemiker, Physiker, Dichter und Mosaikkünstler. Er studierte auch in Marburg (Deutschland) und gründete 1755 die Moskauer Universität.",
    ru:"Сын рыбака с Севера, который пешком ушёл в Москву учиться. Химик, физик, поэт и мастер мозаики. Учился и в Марбурге (Германия), в 1755 году основал Московский университет.",
    ort:{ name:"Moskau – die Lomonossow-Universität", lat:55.7039, lon:37.5287 } },

  { id:"mendelejew", b:"mensch", land:"ru", titel:"Dmitri Mendelejew", wer:"1834–1907", zeit:"",
    de:"1869 ordnete Mendelejew die chemischen Elemente in einer Tabelle – das Periodensystem. Er ließ Lücken für Elemente, die noch niemand kannte, und sagte ihre Eigenschaften voraus. Später wurden sie tatsächlich gefunden.",
    ru:"В 1869 году Менделеев расположил химические элементы в таблице – периодической системе. Он оставил пустые клетки для неизвестных элементов и предсказал их свойства. Позже их действительно открыли.",
    merk:{ de:"Mehr dazu im Fach die Chemie, Lektion 3 – das Periodensystem.", ru:"Подробнее – в разделе «die Chemie», урок 3." },
    ort:{ name:"Sankt Petersburg – die Universität", lat:59.9415, lon:30.2988 } },

  { id:"kopernikus", b:"mensch", land:"pl", titel:"Nikolaus Kopernikus", wer:"1473–1543", zeit:"die Renaissance",
    de:"Kopernikus zeigte: Nicht die Sonne kreist um die Erde, sondern die Erde um die Sonne. Sein Buch erschien erst in seinem Todesjahr. Diese Wende im Denken nennt man bis heute „die kopernikanische Wende“.",
    ru:"Коперник показал: не Солнце вращается вокруг Земли, а Земля вокруг Солнца. Его книга вышла только в год его смерти. Такой переворот в мышлении до сих пор называют «коперниканским переворотом».",
    ort:{ name:"Toruń (Thorn) – das Geburtshaus", lat:53.0103, lon:18.6050 } }
];

// ============================================================
// 2026-12-12: russische Titel, Personen und Orte – für den Modus „Russisch“ (Text und Vorlesen)
// RU: русские названия, авторы и места.   id: { t: Titel, w: wer, o: Ort }
// ============================================================
window.Q_ERBE_RU = {
  "sixtina":       { t:"Сикстинская мадонна", w:"Рафаэль (1483–1520)", o:"Дрезден – Галерея старых мастеров (в Цвингере)" },
  "pelzrock":      { t:"Автопортрет в одежде, отороченной мехом", w:"Альбрехт Дюрер (1471–1528)", o:"Мюнхен – Старая пинакотека" },
  "wanderer":      { t:"Странник над морем тумана", w:"Каспар Давид Фридрих (1774–1840)", o:"Гамбург – Гамбургский кунстхалле" },
  "mona":          { t:"Мона Лиза (Джоконда)", w:"Леонардо да Винчи (1452–1519)", o:"Париж – Лувр" },
  "abendmahl":     { t:"Тайная вечеря", w:"Леонардо да Винчи (1452–1519)", o:"Милан – церковь Санта-Мария-делле-Грацие" },
  "nachtwache":    { t:"Ночной дозор", w:"Рембрандт (1606–1669)", o:"Амстердам – Рейксмузеум" },
  "perle":         { t:"Девушка с жемчужной серёжкой", w:"Ян Вермеер (1632–1675)", o:"Гаага – музей Маурицхёйс" },
  "sonnenblumen":  { t:"Подсолнухи", w:"Винсент Ван Гог (1853–1890)", o:"Амстердам – музей Ван Гога" },
  "kuss":          { t:"Поцелуй", w:"Густав Климт (1862–1918)", o:"Вена – Верхний Бельведер" },
  "woge":          { t:"Девятый вал", w:"Иван Айвазовский (1817–1900)", o:"Санкт-Петербург – Русский музей" },
  "treidler":      { t:"Бурлаки на Волге", w:"Илья Репин (1844–1930)", o:"Санкт-Петербург – Русский музей" },
  "koelner-dom":   { t:"Кёльнский собор", w:"готика", o:"Кёльн" },
  "aachener-dom":  { t:"Ахенский собор", w:"Карл Великий", o:"Ахен" },
  "zollverein":    { t:"Шахта «Цольферайн»", w:"Фриц Шупп и Мартин Креммер", o:"Эссен" },
  "neuschwanstein":{ t:"Замок Нойшванштайн", w:"король Людвиг II Баварский (1845–1886)", o:"Швангау у Фюссена" },
  "eltz":          { t:"Замок Эльц", w:"семья Эльц", o:"Виршем на Мозеле" },
  "wartburg":      { t:"Вартбург", w:"ландграфы Тюрингии", o:"Айзенах" },
  "frauenkirche":  { t:"Фрауэнкирхе в Дрездене", w:"Георг Бер", o:"Дрезден" },
  "sanssouci":     { t:"Дворец Сан-Суси", w:"Фридрих Великий (1712–1786)", o:"Потсдам" },
  "brandenburger": { t:"Бранденбургские ворота", w:"Карл Готгард Лангганс", o:"Берлин" },
  "speicherstadt": { t:"Шпайхерштадт – город складов", w:"Гамбургский порт", o:"Гамбург" },
  "basilius":      { t:"Собор Василия Блаженного", w:"царь Иван IV Грозный", o:"Москва – Красная площадь" },
  "eiffel":        { t:"Эйфелева башня", w:"Гюстав Эйфель", o:"Париж" },
  "kolosseum":     { t:"Колизей", w:"римские императоры", o:"Рим" },
  "sagrada":       { t:"Саграда Фамилия", w:"Антонио Гауди (1852–1926)", o:"Барселона" },
  "gizeh":         { t:"Пирамиды Гизы", w:"фараоны Хеопс, Хефрен и Микерин", o:"Гиза под Каиром" },
  "bigben":        { t:"Биг-Бен и Вестминстерский дворец", w:"Чарльз Барри и Огастес Пьюджин", o:"Лондон" },
  "chichen":       { t:"Чичен-Ица – пирамида майя", w:"майя", o:"Юкатан, Мексика" },
  "machupicchu":   { t:"Мачу-Пикчу", w:"инки", o:"Анды, Перу" },
  "tajmahal":      { t:"Тадж-Махал", w:"падишах Шах-Джахан", o:"Агра, Индия" },
  "mauer":         { t:"Великая Китайская стена", w:"многие императорские династии", o:"Мутяньюй под Пекином" },
  "nebra":         { t:"Небесный диск из Небры", w:"бронзовый век", o:"Галле – Музей доистории земли Саксония-Анхальт" },
  "antikythera":   { t:"Антикитерский механизм", w:"древние греки", o:"Афины – Национальный археологический музей" },
  "bagdad":        { t:"Багдадская батарейка", w:"парфяне или Сасаниды", o:"Багдад – Национальный музей Ирака" },
  "rosette":       { t:"Розеттский камень", w:"жрецы Древнего Египта", o:"Лондон – Британский музей" },
  "terrakotta":    { t:"Терракотовая армия", w:"первый император Китая Цинь Шихуанди", o:"Сиань, Китай" },
  "voynich":       { t:"Рукопись Войнича", w:"автор неизвестен", o:"Нью-Хейвен (США) – библиотека Бейнеке Йельского университета" },
  "nazca":         { t:"Линии Наска", w:"культура Наска", o:"пустыня у Наски, Перу" },
  "stonehenge":    { t:"Стоунхендж", w:"неолит (новый каменный век)", o:"у Солсбери, Англия" },
  "phaistos":      { t:"Фестский диск", w:"минойская культура на Крите", o:"Ираклион (Крит) – Археологический музей" },
  "bach":          { t:"Иоганн Себастьян Бах", w:"1685–1750", o:"Лейпциг – церковь Святого Фомы" },
  "haendel":       { t:"Георг Фридрих Гендель", w:"1685–1759", o:"Галле – Дом Генделя" },
  "mozart":        { t:"Вольфганг Амадей Моцарт", w:"1756–1791", o:"Зальцбург – дом, где он родился (Гетрайдегассе)" },
  "beethoven":     { t:"Людвиг ван Бетховен", w:"1770–1827", o:"Бонн – Дом Бетховена" },
  "stillenacht":   { t:"«Тихая ночь, святая ночь»", w:"Йозеф Мор (слова), Франц Ксавер Грубер (музыка)", o:"Оберндорф под Зальцбургом – часовня «Тихой ночи»" },
  "wagner":        { t:"Рихард Вагнер", w:"1813–1883", o:"Байройт – Фестшпильхаус" },
  "strauss":       { t:"«На прекрасном голубом Дунае»", w:"Иоганн Штраус (сын), 1825–1899", o:"Вена – квартира Штрауса (Пратерштрассе)" },
  "tschaikowski":  { t:"Пётр Ильич Чайковский", w:"1840–1893", o:"Клин под Москвой – Дом-музей Чайковского" },
  "vivaldi":       { t:"«Времена года»", w:"Антонио Вивальди (1678–1741)", o:"Венеция – церковь Пьета" },
  "leibniz":       { t:"Готфрид Вильгельм Лейбниц", w:"1646–1716, учёный-энциклопедист", o:"Ганновер – Нойштедтская церковь" },
  "gauss":         { t:"Карл Фридрих Гаусс", w:"1777–1855, «король математиков»", o:"Гёттинген – кладбище Альбани" },
  "gutenberg":     { t:"Иоганн Гутенберг", w:"около 1400–1468", o:"Майнц – Музей Гутенберга" },
  "luther":        { t:"Мартин Лютер", w:"1483–1546", o:"Лютерштадт-Виттенберг" },
  "mercator":      { t:"Герард Меркатор", w:"1512–1594, картограф", o:"Дуйсбург – Музей истории культуры и города" },
  "roentgen":      { t:"Вильгельм Конрад Рентген", w:"1845–1923", o:"Ремшайд-Леннеп – Немецкий музей Рентгена" },
  "benz":          { t:"Карл Бенц и Берта Бенц", w:"1844–1929 / 1849–1944", o:"Ладенбург – Автомузей д-ра Карла Бенца" },
  "einstein":      { t:"Альберт Эйнштейн", w:"1879–1955", o:"Ульм" },
  "kant":          { t:"Иммануил Кант", w:"1724–1804, философ", o:"Калининград (Кёнигсберг) – Кафедральный собор" },
  "lomonossow":    { t:"Михаил Ломоносов", w:"1711–1765", o:"Москва – МГУ имени Ломоносова" },
  "mendelejew":    { t:"Дмитрий Менделеев", w:"1834–1907", o:"Санкт-Петербург – университет" },
  "kopernikus":    { t:"Николай Коперник", w:"1473–1543", o:"Торунь – дом, где он родился" }
};
