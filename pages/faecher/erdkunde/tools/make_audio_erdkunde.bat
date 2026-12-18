@echo off
rem die Laender-Karteikarten: Stimmen (MP3) erzeugen
cd /d "%~dp0.."
python tools\make_audio_erdkunde.py
pause
