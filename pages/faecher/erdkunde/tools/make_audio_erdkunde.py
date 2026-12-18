# -*- coding: utf-8 -*-
"""
die Länder-Karteikarten: erzeugt MP3-Dateien mit schönen Microsoft-Stimmen (edge-tts).
Erstellt 2026-12-18 (wie make_audio_de_en.py im Sprachführer).

Einmalig:   pip install edge-tts
Starten:    Doppelklick auf make_audio_erdkunde.bat  (oder: python tools\\make_audio_erdkunde.py im Ordner erdkunde)

Ergebnis:   audio/de/*.mp3, audio/en/*.mp3, audio/it/*.mp3 und audio/index.json (Text -> Datei).
Die Seite spielt diese Dateien automatisch ab; fehlt eine Datei, nimmt sie die Browser-Stimme.
Vorhandene Dateien werden übersprungen -> nach neuen Karten einfach noch einmal starten.
Danach in VS Code synchronisieren (hochladen), damit die Stimmen auch auf iPhone/Tablet da sind.
"""
import asyncio, hashlib, json, os, re, sys, unicodedata

try:
    import edge_tts
except ImportError:
    sys.exit("Bitte zuerst installieren:  pip install edge-tts")

HERE = os.path.dirname(os.path.abspath(__file__))
SEITE = os.path.dirname(HERE)
STIMMEN = {"de": "de-DE-KatjaNeural", "en": "en-US-AriaNeural", "it": "it-IT-ElsaNeural"}
FELDER = ["land", "hauptstadt", "kontinent", "fluss", "meer", "gebirge", "berg"]


def sprech_text(t):
    # Muss zu sprechText() in index.html passen: Klammern weg, NFC, Leerzeichen zusammenfassen
    t = re.sub(r"\s*\([^)]*\)", "", str(t or ""))
    t = unicodedata.normalize("NFC", t)
    return " ".join(t.split())


def datei(text):
    return hashlib.sha1(text.encode("utf-8")).hexdigest()[:16] + ".mp3"


async def main():
    with open(os.path.join(SEITE, "laender.json"), encoding="utf-8-sig") as f:
        daten = json.load(f)
    texte = {sp: set() for sp in STIMMEN}
    for k in daten["items"]:
        for feld in FELDER:
            o = k.get(feld)
            if isinstance(o, dict):
                for sp in STIMMEN:
                    t = sprech_text(o.get(sp))
                    if t:
                        texte[sp].add(t)
    index = {sp: {} for sp in STIMMEN}
    neu = 0
    for sp, menge in texte.items():
        ordner = os.path.join(SEITE, "audio", sp)
        os.makedirs(ordner, exist_ok=True)
        for t in sorted(menge):
            name = datei(t)
            pfad = os.path.join(ordner, name)
            if not os.path.exists(pfad):
                print(f"  {sp}: {t}")
                await edge_tts.Communicate(t, STIMMEN[sp]).save(pfad)
                neu += 1
            index[sp][t] = f"{sp}/{name}"
    with open(os.path.join(SEITE, "audio", "index.json"), "w", encoding="utf-8") as f:
        json.dump(index, f, ensure_ascii=False, indent=1)
    print(f"Fertig: {neu} neue Dateien, insgesamt {sum(len(v) for v in index.values())}.")


asyncio.run(main())
