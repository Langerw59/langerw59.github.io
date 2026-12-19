/* ============================================================
   DE: der Lernstand-Speicher (2026-12-19) – EIN Modul für alle Programme.
       Kein Programm schreibt selbst in localStorage, alle speichern nur hier:
         Lernstand.speichern("schulmathe", "klasse", "8")
         Lernstand.laden("schulmathe", "klasse", "alle")
       Heute: im Browser dieses Geräts. Später: in der Cloud mit Anmeldung
       (Name + PIN) – dann ändert sich NUR diese Datei, nicht die Programme.
   RU: единое хранилище прогресса для всех программ. Сейчас – в браузере,
       потом – в облаке со входом; менять придётся только этот файл.
   ============================================================ */
(function () {
  "use strict";
  const KEY = "q_lernstand_v1";
  function alles() {
    try { return JSON.parse(localStorage.getItem(KEY) || "{}"); } catch (e) { return {}; }
  }
  function sichern(daten) {
    try { localStorage.setItem(KEY, JSON.stringify(daten)); } catch (e) {}
  }
  window.Lernstand = {
    speichern(programm, schluessel, wert) {
      const d = alles();
      d[programm] = d[programm] || {};
      d[programm][schluessel] = wert;
      d._zuletzt = { programm, seite: location.pathname, zeit: Date.now() };
      sichern(d);
    },
    laden(programm, schluessel, ersatz) {
      const d = alles();
      return d[programm] && schluessel in d[programm] ? d[programm][schluessel] : ersatz;
    },
    zuletzt() { return alles()._zuletzt || null; }
  };
})();
