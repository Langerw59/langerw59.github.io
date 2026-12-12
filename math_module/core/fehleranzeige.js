// 2026-12-12: die Fehleranzeige – zeigt Programmfehler direkt auf dem Bildschirm
// (für Tablets/Handys ohne Entwicklerwerkzeuge). Ein Foto davon hilft bei der Fehlersuche.
(function () {
  var liste = [];
  function zeigen(text) {
    liste.push(text);
    var box = document.getElementById('mm-fehleranzeige');
    if (!box) {
      if (!document.body) { document.addEventListener('DOMContentLoaded', function () { zeigen(liste.pop()); }); return; }
      box = document.createElement('div');
      box.id = 'mm-fehleranzeige';
      box.style.cssText = 'position:fixed;left:8px;right:8px;bottom:8px;z-index:2147483647;background:#fff3f3;color:#7a0000;border:2px solid #c00;border-radius:12px;padding:10px 12px;font:14px/1.4 system-ui,sans-serif;max-height:45vh;overflow:auto;box-shadow:0 6px 24px rgba(0,0,0,.35)';
      document.body.appendChild(box);
    }
    box.innerHTML = '<strong>⚠️ Fehler im Mathe-Spaß</strong> – bitte ein Foto/Bildschirmfoto machen' +
      ' <button type="button" style="float:right" onclick="this.parentNode.remove()">✕</button>' +
      '<div style="margin-top:6px;white-space:pre-wrap;word-break:break-word">' +
      liste.map(function (t) { return t.replace(/[<>&]/g, function (c) { return {'<':'&lt;','>':'&gt;','&':'&amp;'}[c]; }); }).join('\n\n') +
      '\n\n' + navigator.userAgent + '\n' + location.href + '</div>';
  }
  window.addEventListener('error', function (e) {
    if (e.target && e.target !== window && (e.target.src || e.target.href)) return; // fehlende Bilder ignorieren
    zeigen((e.message || 'Fehler') + '\n' + (e.filename || '').split('/').slice(-2).join('/') + ':' + (e.lineno || '?') + ':' + (e.colno || '?'));
  }, true);
  window.addEventListener('unhandledrejection', function (e) {
    var r = e.reason; zeigen('Promise: ' + (r && (r.stack || r.message) || r));
  });
})();
