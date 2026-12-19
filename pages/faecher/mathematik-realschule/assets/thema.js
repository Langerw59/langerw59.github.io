/* 2026-12-19: die in der Sekundarstufe I gewählte Klasse aufklappen (Lernstand-Speicher); sonst den ersten Abschnitt.
   RU: открыть блок выбранного класса, иначе первый. */
(function () {
  const k = window.Lernstand ? Lernstand.laden("schulmathe", "klasse", "alle") : "alle";
  const teile = Array.from(document.querySelectorAll(".gl-stufe"));
  const n = parseInt(k, 10);
  // genau diese Klasse – sonst die höchste Klasse darunter – sonst der erste Abschnitt
  let ziel = teile.find((d) => d.dataset.klasse === k);
  if (!ziel && n) ziel = teile.filter((d) => parseInt(d.dataset.klasse, 10) <= n).pop();
  (ziel || teile[0]) && ((ziel || teile[0]).open = true);
})();
