# quantura-lernlab
Quantura – Lernportal für Sprache, Mathematik und Denken. Apps &amp; Tools direkt starten, Themen entdecken und Materialien (z. B. EPUB) ansehen oder herunterladen. Maß &amp; Klarheit – „Alles wird klar, wenn es messbar wird.“

## Regel für jede neue Seite / Правило для каждой новой страницы

Jede neue HTML-Seite braucht im `<head>` genau diese eine Zeile – dann kommen die Kopfleiste (Zurück, Portal, Uhr, Hell/Dunkel, ⚙️) und der Dunkel-Modus automatisch:

```html
<script src="/core/js/core_init.js" defer></script>  <!-- Kopfleiste v2 -->
```

Каждой новой странице нужна в `<head>` только эта одна строка – шапка и тёмная тема подключаются сами.
Seite ohne Kopfleiste (z. B. Offline-Datei): `<body data-kein-kopf>`.

## Navi-Knöpfe / кнопки навигации (2026-11-11)

Auf jeder Seite mit `core_init.js` erscheinen rechts am Rand automatisch: ⬆ nach oben · ⬇ nach unten · ← zurück · → vor.
Links zu fremden Seiten (Wikipedia, YouTube …) öffnen im selben Fenster, damit „← zurück“ funktioniert.
Ausschalten pro Seite: `<body data-keine-navi>` (z. B. in den SprachBox-Karteikarten).

На каждой странице справа автоматически: вверх, вниз, назад, вперёд. Отключить: `<body data-keine-navi>`.

## Kompass 🧭 und Begriff-Erklärer (2026-12-03)

- **🧭 der Kompass** (Knopf in der Kopfleiste): 📍 Wo bin ich? (Etage › Bereich › Raum, ◀ ▶ Nachbarräume) · 📝 der Merkzettel (Notiz zur Seite – beim nächsten Besuch erinnert ein gelber Zettel; „📋 kopieren“ für Claude) · 🕘 zuletzt besucht · 🎮 das Spielzimmer. Datei: `core/js/kompass.js`.
- **Begriff-Erklärer**: auf allen Seiten unter `/pages/faecher/` werden Fachwörter und Formeln (HCl, H⁺, der pH-Wert …) gepunktet unterstrichen – Maus darüber / antippen → Aussprache 🔊, Russisch, Erklärung. Daten: `datenbanken/begriffe/begriffe.js` (neues Wort = ein Eintrag). Andere Seiten: `<body data-erklaerer>`, aus: `<body data-kein-erklaerer>`.
- **🎮 das Spielzimmer**: `/pages/spielzimmer.html` – alle Spiele, Filme, Baukästen an einem Ort.

Компас (где я, заметки «зачем я здесь», недавние страницы), объяснялка терминов при наведении и комната игр.

## die Seitenvorlage / шаблон страниц (2026-12-19)

- Im Menü (Seitenleiste links) stehen **nur die Bereiche** eines Fachs – keine einzelnen Lektionen, Rechner oder Fälle. Ein Bereich mit nur einer Seite ist ein direkter Link (kein Aufklappen).
- Das **Sprachpaar** wird auf der Seite gewählt (der Sprachführer `/pages/language_lab/sprachfuehrer/`, das Satzlabor, das Glossar), nicht im Menü.
- Einzelne Seiten stehen auf der Seite ihres Bereichs und in `Q_UNTERSEITEN` (etagen_daten.js) – für die Suche und damit in der Seitenleiste der richtige Bereich markiert ist (`gehört zu`, sonst automatisch die Übersicht im selben Ordner).
- Spiele stehen in `Q_SPIELE` (🎮 die Spiele) und als Link in ihrem Bereich.

В меню только разделы; языковая пара – на странице; отдельные страницы – в `Q_UNTERSEITEN`.

## die Abschnitte / части урока (2026-12-19)

Jede Seite mit mindestens 3 nummerierten `<h2>` („1. Die Theorie“, „2. …“) zeigt automatisch oben das Menü „der Abschnitt ▾“ mit ◀ ▶ – sichtbar ist nur ein Abschnitt, unten „Weiter: …“, „☰ alle zeigen“ zeigt alles (Suchen/Drucken). Der zuletzt offene Abschnitt wird gemerkt, `#anker` öffnet seinen Abschnitt. Datei: `core/js/abschnitte.js`.
Aus: `<body data-keine-abschnitte>` · auch ohne Nummern: `<body data-abschnitte>`.

Урок по частям: видна одна часть, выбор в выпадающем меню.

## die Klappwahl / выпадающие настройки (2026-12-19)

Viele Knopf-Reihen (die Sprache, das Tempo, die Runde …) → eine Zeile Klapp-Knöpfe „die Sprache: Deutsch ▾“. Behälter `data-klappwahl`, Reihen mit Beschriftung zuerst (`<b>` oder `<span>`), selten Gebrauchtes in `data-klappwahl-mehr="⚙️ mehr"`. Datei: `core/js/klappwahl.js`. Im Einsatz: die Erdkunde, das Synonym-Spiel, das Wissenschafts-Quiz, der Wegweiser, das Fachglossar.
