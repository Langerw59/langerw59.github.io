// ============================================================
// das Kulturerbe – die Bilder (2026-12-13, mit Claude)
// DE: Jede Karte bekommt oben ein kleines Bild aus der deutschen Wikipedia.
//     Geladen wird erst, wenn die Karte sichtbar wird (spart Zeit und Daten).
//     Antippen → das Bild groß. Ohne Internet: die Karte einfach ohne Bild.
//     Feld in erbe.js (optional):
//       bild:"Mona Lisa"   – genauer Wikipedia-Artikel, falls die Suche danebenliegt
//       galerie:true       – mehrere Bilder aus dem Artikel (z. B. die Sonnenblumen-Serie)
// RU: Картинка на каждой карточке из немецкой Википедии. Грузится, когда карточка
//     видна. Нажать – картинка большая. Без интернета – карточка без картинки.
// ============================================================
(function () {
  "use strict";
  const API = "https://de.wikipedia.org/w/api.php";
  const CACHE = {};
  const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));

  function suchwort(x) {
    if (x.bild) return x.bild;
    let t = (x.such || x.titel).replace(/[„“"«»]/g, "").replace(/^(Der|Die|Das)\s+/, "").split(" – ")[0];
    if (x.b === "mal") t += " " + x.wer.split(" (")[0]; // das Bild + der Maler
    return t;
  }

  // Artikel finden + Vorschaubild (ein Aufruf, ohne Anmeldung)
  function holen(x) {
    const q = suchwort(x);
    if (CACHE[q]) return CACHE[q];
    const p = new URLSearchParams({
      action: "query", format: "json", origin: "*", redirects: "1",
      prop: "pageimages|info", inprop: "url", piprop: "thumbnail", pithumbsize: "400"
    });
    if (x.bild) p.set("titles", q);
    else { p.set("generator", "search"); p.set("gsrsearch", q); p.set("gsrlimit", "1"); }
    CACHE[q] = fetch(API + "?" + p).then((r) => r.json()).then((d) => {
      const s = d && d.query && d.query.pages && Object.values(d.query.pages)[0];
      if (!s || !s.thumbnail) return null;
      // groß = dieselbe Vorschau in 1000 px (nicht das Original – das kann sehr viele MB haben)
      const k = s.thumbnail.source;
      return { klein: k, gross: k.replace(/\/\d+px-/, "/1000px-"), link: s.fullurl, titel: s.title };
    }).catch(() => { delete CACHE[q]; return null; });
    return CACHE[q];
  }

  // mehrere Bilder aus dem Artikel (die Galerie)
  function galerieHolen(titel) {
    const url = "https://de.wikipedia.org/api/rest_v1/page/media-list/" + encodeURIComponent(titel.replace(/ /g, "_"));
    return fetch(url).then((r) => (r.ok ? r.json() : null)).then((d) => {
      if (!d || !d.items) return [];
      return d.items.filter((i) => i.type === "image" && i.srcset && i.srcset.length && !/\.svg/i.test(i.title))
        .slice(0, 8).map((i) => {
          const src = i.srcset[0].src;
          return { klein: (src.indexOf("//") === 0 ? "https:" : "") + src, text: i.caption && i.caption.text ? i.caption.text : "" };
        });
    }).catch(() => []);
  }

  // das große Bild (antippen = schließen)
  function gross(src, text, ersatz) {
    const o = document.createElement("div");
    o.className = "ke-gross";
    o.innerHTML = `<img src="${esc(src)}" alt=""><p>${esc(text || "")}</p><span>✕</span>`;
    if (ersatz) o.querySelector("img").addEventListener("error", function () { this.src = ersatz; }, { once: true });
    o.addEventListener("click", () => o.remove());
    document.addEventListener("keydown", function weg(e) { if (e.key === "Escape") { o.remove(); document.removeEventListener("keydown", weg); } });
    document.body.appendChild(o);
  }

  function laden(box, x) {
    holen(x).then((bi) => {
      if (!bi) { box.remove(); return; }
      box.innerHTML = `<img src="${esc(bi.klein)}" alt="${esc(x.titel)}" loading="lazy" title="antippen = groß">
        <a class="ke-bild-quelle" href="${esc(bi.link)}" target="_blank" rel="noopener">Bild: Wikipedia</a>`;
      box.querySelector("img").addEventListener("click", () => gross(bi.gross, x.titel + " – " + x.wer, bi.klein));
      box.querySelector("img").addEventListener("error", () => box.remove());
      if (x.galerie) galerieHolen(bi.titel).then((liste) => {
        if (liste.length < 2) return;
        const g = document.createElement("div");
        g.className = "ke-galerie";
        g.innerHTML = `<div class="ke-galerie-t">🖼 ${liste.length} Bilder aus dem Artikel – antippen</div>` +
          liste.map((b, i) => `<img src="${esc(b.klein)}" alt="" loading="lazy" data-i="${i}">`).join("");
        g.addEventListener("click", (e) => { const im = e.target.closest("img"); if (im) gross(liste[+im.dataset.i].klein, liste[+im.dataset.i].text); });
        box.after(g);
      });
    });
  }

  const beobachter = "IntersectionObserver" in window ? new IntersectionObserver((eintraege) => {
    eintraege.forEach((e) => { if (e.isIntersecting) { beobachter.unobserve(e.target); laden(e.target, e.target.__x); } });
  }, { rootMargin: "300px" }) : null;

  // wird von karteBauen() aufgerufen
  window.ERBE_BILD = function (el, x) {
    const box = document.createElement("div");
    box.className = "ke-bild";
    box.__x = x;
    el.insertBefore(box, el.firstChild);
    if (beobachter) beobachter.observe(box); else laden(box, x);
  };

  const css = document.createElement("style");
  css.textContent = `
    .ke-bild{margin:0 0 8px;text-align:center}
    .ke-bild img{display:block;margin:0 auto;max-width:100%;max-height:170px;border-radius:10px;cursor:zoom-in;box-shadow:0 2px 8px rgba(0,0,0,.15)}
    .ke-bild-quelle{display:block;font-size:11px;color:var(--text-muted);margin-top:2px}
    .ke-galerie{display:flex;gap:6px;padding:0 0 8px;align-items:center;flex-wrap:wrap;justify-content:center}
    .ke-galerie-t{width:100%;font-size:13px;color:var(--text-muted)}
    .ke-galerie img{height:60px;border-radius:6px;cursor:zoom-in}
    .ke-gross{position:fixed;inset:0;z-index:10060;background:rgba(0,0,0,.85);display:flex;flex-direction:column;align-items:center;justify-content:center;padding:16px;cursor:zoom-out}
    .ke-gross img{max-width:96vw;max-height:84vh;border-radius:8px}
    .ke-gross p{color:#eee;font-size:15px;margin:10px 0 0;text-align:center;max-width:90vw}
    .ke-gross span{position:absolute;top:12px;right:18px;color:#fff;font-size:28px}`;
  document.head.appendChild(css);
})();
