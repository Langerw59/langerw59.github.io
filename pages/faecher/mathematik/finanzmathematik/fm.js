/* ============================================================
   DE: Gemeinsame Rechen-Bausteine der Finanzmathematik (2026-12-08, mit Claude).
       Alle drei eigenen Rechner (Kredit, Sparbuch, Autokosten) rechnen mit
       DENSELBEN Formeln – deshalb passen die Zahlen zusammen, wenn man
       von einem Rechner zum anderen springt.
   RU: Общие формулы для всех трёх калькуляторов – цифры везде совпадают.
   ============================================================ */
window.FM = (function () {
  const eur = (n) => Math.round(n).toLocaleString("de-DE") + " €";
  const eur2 = (n) => n.toLocaleString("de-DE", { minimumFractionDigits: 2, maximumFractionDigits: 2 }) + " €";
  const pct = (n) => n.toLocaleString("de-DE") + " %";

  // die Annuität: gleiche Monatsrate für den Betrag K, Jahreszins z (%), n Monate
  function rate(K, z, n) {
    if (K <= 0 || n <= 0) return 0;
    const i = z / 1200;
    if (i === 0) return K / n;
    const q = Math.pow(1 + i, n);
    return (K * q * i) / (q - 1);
  }
  // der Tilgungsplan nach Jahren: [{jahr, zinsen, tilgung, rest}]
  function plan(K, z, n) {
    const i = z / 1200, R = rate(K, z, n), rows = [];
    let rest = K, zj = 0, tj = 0;
    for (let m = 1; m <= n; m++) {
      const zm = rest * i, tm = Math.min(R - zm, rest);
      rest -= tm; zj += zm; tj += tm;
      if (m % 12 === 0 || m === n) { rows.push({ jahr: Math.ceil(m / 12), zinsen: zj, tilgung: tj, rest: Math.max(rest, 0) }); zj = 0; tj = 0; }
    }
    return rows;
  }
  // Laufzeit in Monaten, wenn die Monatsrate R fest ist (Infinity = Rate reicht nicht)
  function monateKredit(K, z, R) {
    const i = z / 1200;
    if (i === 0) return Math.ceil(K / R);
    if (R <= K * i) return Infinity;
    return Math.ceil(-Math.log(1 - (K * i) / R) / Math.log(1 + i));
  }
  // das Sparbuch: Anfangskapital K0, Monatsrate r, Jahreszins z, Zinsen monatlich gutgeschrieben
  // liefert für jedes Jahr {jahr, eingezahlt, kapital}
  function sparen(K0, r, z, jahre) {
    const i = z / 1200, rows = [];
    let k = K0, ein = K0;
    for (let m = 1; m <= jahre * 12; m++) {
      k = k * (1 + i) + r; ein += r;
      if (m % 12 === 0) rows.push({ jahr: m / 12, eingezahlt: ein, kapital: k });
    }
    return rows;
  }
  // wie viele Monate sparen, bis das Ziel erreicht ist
  function monateSparen(ziel, r, z, K0 = 0) {
    const i = z / 1200;
    let k = K0, m = 0;
    while (k < ziel && m < 1200) { k = k * (1 + i) + r; m++; }
    return { monate: m, kapital: k };
  }
  // Zahl aus der Adresse lesen: ?betrag=6000
  function param(name, def) {
    const v = new URLSearchParams(location.search).get(name);
    const n = v === null ? NaN : parseFloat(v);
    return isNaN(n) ? def : n;
  }
  function nice(v) {
    if (v <= 0) return 1;
    const raw = v / 5, p = Math.pow(10, Math.floor(Math.log10(raw))), k = raw / p;
    return (k <= 1 ? 1 : k <= 2 ? 2 : k <= 2.5 ? 2.5 : k <= 5 ? 5 : 10) * p;
  }
  /* Liniendiagramm in ein <svg>.
     opt = { x:[Werte], serien:[{y:[...], farbe, breite, flaeche}], xTitel, punkte:[{x,y,farbe,text}], band:[x1,x2] } */
  function linien(svg, opt) {
    const W = svg.clientWidth, H = svg.clientHeight;
    if (!W) return;
    const schmal = W < 520, m = { l: schmal ? 44 : 64, r: 14, t: 18, b: 44 };
    const xs = opt.x, x0 = xs[0], x1 = xs[xs.length - 1];
    const ymaxRoh = Math.max(1, ...opt.serien.flatMap((s) => s.y));
    const st = nice(ymaxRoh * 1.08), ymax = Math.ceil((ymaxRoh * 1.08) / st) * st;
    const X = (v) => m.l + ((W - m.l - m.r) * (v - x0)) / (x1 - x0 || 1);
    const Y = (v) => m.t + (H - m.t - m.b) * (1 - v / ymax);
    let g = "";
    if (opt.band) g += `<rect x="${X(opt.band[0])}" y="${m.t}" width="${Math.max(0, X(opt.band[1]) - X(opt.band[0]))}" height="${H - m.t - m.b}" fill="var(--amber)" opacity=".18"/>`;
    for (let v = 0; v <= ymax + 1e-9; v += st) {
      const y = Y(v), lab = v >= 1000 ? (v / 1000).toLocaleString("de-DE") + (schmal ? "k" : " T€") : v.toLocaleString("de-DE") + " €";
      g += `<line x1="${m.l}" x2="${W - m.r}" y1="${y}" y2="${y}" stroke="var(--border-subtle)"/><text x="${m.l - 8}" y="${y + 4}" text-anchor="end" font-size="12" fill="var(--text-muted)">${lab}</text>`;
    }
    const span = x1 - x0, schritt = Math.max(1, Math.ceil(span / (schmal ? 5 : 10)));
    for (let v = x0; v <= x1; v += schritt) g += `<text x="${X(v)}" y="${H - m.b + 18}" text-anchor="middle" font-size="12" fill="var(--text-muted)">${v}</text>`;
    g += `<text x="${(m.l + W - m.r) / 2}" y="${H - 4}" text-anchor="middle" font-size="13" fill="var(--text-muted)">${opt.xTitel || ""}</text>`;
    for (const s of opt.serien) {
      const d = s.y.map((v, k) => (k ? "L" : "M") + X(xs[k]).toFixed(1) + " " + Y(v).toFixed(1)).join("");
      if (s.flaeche) g += `<path d="${d}L${X(x1)} ${Y(0)}L${X(x0)} ${Y(0)}Z" fill="${s.farbe}" opacity=".13"/>`;
      g += `<path d="${d}" fill="none" stroke="${s.farbe}" stroke-width="${s.breite || 3}" stroke-linejoin="round"/>`;
    }
    for (const p of opt.punkte || []) {
      const anc = X(p.x) > W - 120 ? "end" : X(p.x) < m.l + 60 ? "start" : "middle";
      g += p.ring
        ? `<circle cx="${X(p.x)}" cy="${Y(p.y)}" r="11" fill="none" stroke="${p.farbe}" stroke-width="3"/>`
        : `<circle cx="${X(p.x)}" cy="${Y(p.y)}" r="8" fill="${p.farbe}" stroke="var(--bg-surface)" stroke-width="3"/>`;
      if (p.text) g += `<text x="${X(p.x)}" y="${Y(p.y) - 16}" text-anchor="${anc}" font-size="13" font-weight="800" fill="var(--text-main)">${p.text}</text>`;
    }
    svg.innerHTML = g;
  }
  // Diagramm neu zeichnen, wenn sich die Breite ändert
  function beobachten(svg, zeichnen) {
    const ro = new ResizeObserver(() => zeichnen());
    ro.observe(svg);
    return ro;
  }
  return { eur, eur2, pct, rate, plan, monateKredit, sparen, monateSparen, param, linien, beobachten, nice };
})();
