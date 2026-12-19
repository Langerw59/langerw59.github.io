/* ============================================================
   DE: die Reiter der Finanzmathematik (2026-12-19, Seitenvorlage):
       EIN Menüpunkt „die Finanzmathematik“, darin die Reiter
       Übersicht | der Kreditrechner | das Sparbuch | die Autokosten.
       Einbauen: <script src="fm_reiter.js" defer></script>
   RU: вкладки финансовой математики – один пункт меню, внутри вкладки.
   ============================================================ */
(function () {
  const REITER = [
    ["index.html", "Übersicht"],
    ["kredit.html", "der Kreditrechner"],
    ["sparbuch.html", "das Sparbuch"],
    ["autokosten.html", "die Autokosten"]
  ];
  const hier = location.pathname.split("/").pop() || "index.html";
  const nav = document.createElement("nav");
  nav.setAttribute("aria-label", "die Finanzmathematik");
  nav.style.cssText = "display:flex;flex-wrap:wrap;gap:4px;border-bottom:1px solid #d9d3c5;margin:0 0 16px";
  nav.innerHTML =
    '<a href="../index.html" style="align-self:center;margin-right:10px;font-size:14px;text-decoration:none;color:inherit;opacity:.75">die Mathematik ›</a>' +
    REITER.map(([datei, name]) => {
      const ist = datei === hier;
      return `<a href="${datei}"${ist ? ' aria-current="page"' : ""} style="min-height:44px;display:flex;align-items:center;padding:0 14px;text-decoration:none;font-size:15px;border-bottom:3px solid ${ist ? "#1f6f5c" : "transparent"};color:${ist ? "#1f6f5c" : "inherit"};font-weight:${ist ? 700 : 400}">${name}</a>`;
    }).join("");
  function rein() {
    const main = document.querySelector("main");
    if (!main) return;
    const ziel = main.querySelector(".card") || main;
    const alt = ziel.querySelector(".pfad, nav.oben");
    if (alt) alt.replaceWith(nav); else ziel.prepend(nav);
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", rein); else rein();
})();
