/* =====================================================================
   Satzlabor DE – 🎤 Sagen (2026-12-16)
   DE: Einen kurzen Satz sprechen – auf Russisch („я поеду“) oder Deutsch
       („ich werde fahren“, auch mit Fehlern: „ich fahren“). Das Programm
       erkennt Wer? + das Verb + die Zeitform + nicht / Frage und stellt
       die Felder ein – der Satz und die Erklärung erscheinen sofort.
       Ersetzt die frühere Seite „der Satzkonstrukteur RU → DE“.
       Die Oberfläche (Knopf, Sprache, Erkennung) steht in ../shared/sl_mikrofon.js.
       Weitere Sprachen später: je Sprache ein Wörterbuch der Verbformen.
   RU: Сказать короткое предложение в микрофон (по-русски или по-немецки) –
       программа сама выставит поля «Wer?», глагол, время, отрицание.
   Braucht: de_russisch.js (window.SL_RU), window.DE_SATZ_ENGINE, DE_PRONOUNS
   ===================================================================== */
(function () {
  "use strict";
  const $ = (id) => document.getElementById(id);
  const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const PERS6 = ["ich", "du", "er", "wir", "ihr", "sie_pl"];
  const ZEIT_NAME = { praesens: "das Präsens", perfekt: "das Perfekt", futur1: "das Futur I" };

  // ---------- Russisch: steht in ../shared/sl_sprache.js (SL.parseRu) ----------
  const parseRu0 = (t) => window.SL.parseRu(t, (inf) => !inf.startsWith("en:"));

  // 2026-12-18: das Modalverb («хочу / могу / надо / хотел бы» + глагол) – Stufe 3.
  //   Das Satzlabor baut noch nur EIN Verb → wir zeigen den fertigen Satz in der Meldung (das Fenster).
  const MODAL = {
    wollen:  { ru: "хотеть", f: ["will", "willst", "will", "wollen", "wollt", "wollen"] },
    koennen: { inf: "können", ru: "мочь, уметь", f: ["kann", "kannst", "kann", "können", "könnt", "können"] },
    muessen: { inf: "müssen", ru: "надо, быть должным", f: ["muss", "musst", "muss", "müssen", "müsst", "müssen"] },
    moechten:{ inf: "möchten", ru: "хотел бы (вежливо)", f: ["möchte", "möchtest", "möchte", "möchten", "möchtet", "möchten"] },
  };
  const RU_MODAL = [ // [Wort, Modalverb, Person (Index 0–5) oder null]
    ["хочу", "wollen", 0], ["хочешь", "wollen", 1], ["хочет", "wollen", 2], ["хотим", "wollen", 3], ["хотите", "wollen", 4], ["хотят", "wollen", 5],
    ["могу", "koennen", 0], ["можешь", "koennen", 1], ["может", "koennen", 2], ["можем", "koennen", 3], ["можете", "koennen", 4], ["могут", "koennen", 5],
    ["умею", "koennen", 0], ["умеешь", "koennen", 1], ["умеет", "koennen", 2],
    ["должен", "muessen", null], ["должна", "muessen", null], ["должны", "muessen", null], ["надо", "muessen", null], ["нужно", "muessen", null],
    ["хотел", "moechten", null], ["хотела", "moechten", null], ["хотели", "moechten", null], ["хотелось", "moechten", null],
  ];
  const P_IDX = { ich: 0, du: 1, er: 2, sie: 2, es: 2, wir: 3, ihr: 4, sie_pl: 5, Sie_formal: 5 };
  const P_WORT = { ich: "ich", du: "du", er: "er", sie: "sie", es: "es", wir: "wir", ihr: "ihr", sie_pl: "sie", Sie_formal: "Sie" };
  const P_AUS_IDX = ["ich", "du", "er", "wir", "ihr", "sie_pl"];
  // 2026-12-18: das Nomen als Subjekt (Die Frau hört. · Мама слушает.) statt immer „er“
  const RU_NOMEN = {
    "мама": "Mutter", "мать": "Mutter", "папа": "Vater", "отец": "Vater", "сын": "Sohn", "дочь": "Tochter", "дочка": "Tochter",
    "жена": "Frau", "женщина": "Frau", "муж": "Mann", "мужчина": "Mann", "брат": "Bruder", "сестра": "Schwester",
    "бабушка": "Oma", "дедушка": "Opa", "внук": "Enkel", "внучка": "Enkelin", "ребенок": "Kind", "ребёнок": "Kind",
    "собака": "Hund", "пес": "Hund", "пёс": "Hund", "кошка": "Katze", "кот": "Kater", "друг": "Freund", "подруга": "Freundin",
    "учитель": "Lehrer", "учительница": "Lehrerin", "врач": "Arzt", "сосед": "Nachbar", "соседка": "Nachbarin",
    "мальчик": "Junge", "девочка": "Mädchen", "птица": "Vogel", "солнце": "Sonne", "ребята": "Kinder", "дети": "Kinder",
  };
  function nomenIndex(lemma) {
    const sel = $("sgSubj"); if (!sel || !lemma) return null;
    const o = [...sel.options].find((x) => x.value.startsWith("n:") && x.textContent.split(" (")[0].trim().toLowerCase() === lemma.toLowerCase());
    if (!o) return null;
    const pl = /\(Pl\.?\)|\(die\) *$/.test(o.textContent) && /Pl/.test(o.textContent);
    return { wert: o.value, lemma: o.textContent.split(" (")[0].trim(), plural: pl };
  }
  function mitNomen(e, woerter, ru) {
    if (!e || e.fehler || e.imperativ || e.einladung) return e;
    const hatPron = ru
      ? woerter.some((x) => ["я", "ты", "он", "она", "оно", "мы", "вы", "они", "мне", "тебе", "нам"].includes(x))
      : woerter.some((x) => ["ich", "du", "er", "es", "wir", "ihr", "sie"].includes(x));
    if (hatPron) return e;
    for (const x of woerter) {
      const lemma = ru ? RU_NOMEN[x] : (x === "man" ? "Mann" : x); // „Man schläft“ – das Mikrofon hört oft „man“ statt „Mann“
      const n = nomenIndex(lemma);
      if (n) { e.nomen = n; e.person = n.plural ? "sie_pl" : "er"; break; }
    }
    return e;
  }

  function parseRu(t) {
    const e = mitNomen(parseRu0(t), t.toLowerCase().replace(/ё/g, "е").replace(/[.,!?;:«»"]/g, " ").split(/\s+/).filter(Boolean).map((x) => x.replace(/е/g, "е")), true);
    if (!e || e.fehler) return e;
    const w = t.toLowerCase().replace(/[.,!?;:«»"]/g, " ").split(/\s+/).filter(Boolean);
    const hit = RU_MODAL.find(([x]) => w.includes(x));
    if (!hit) return e;
    const [ruWort, key, idx] = hit;
    const m = MODAL[key];
    // die Person: aus dem Pronomen, sonst aus der Form (хочешь → du); «мне надо» → ich
    let person = e.person;
    if (w.includes("мне")) person = "ich"; else if (w.includes("тебе")) person = "du"; else if (w.includes("нам")) person = "wir";
    const hatPron = /(^|\s)(я|ты|он|она|оно|мы|вы|они|мне|тебе|нам)(\s|$)/.test(" " + w.join(" ") + " ");
    if (!hatPron && idx != null) person = P_AUS_IDX[idx];
    const form = m.f[P_IDX[person] != null ? P_IDX[person] : 0];
    const pron = P_WORT[person] || "ich";
    const MOD_INF = ["wollen", "können", "müssen", "möchten", "mögen", "dürfen", "sollen"];
    let inf = String(e.inf || "");
    if (MOD_INF.includes(inf) && e.zweites) inf = e.zweites.inf;
    if (MOD_INF.includes(inf)) return e;
    inf = inf.replace(/^sich\s+/, "");
    const gross = (x) => x.charAt(0).toUpperCase() + x.slice(1);
    const satz = e.frage
      ? `${gross(form)} ${pron}${e.neg ? " nicht" : ""} ${inf}?`
      : `${gross(pron)} ${form}${e.neg ? " nicht" : ""} ${inf}.`;
    e.modal = { ru: ruWort, inf: m.inf || key, bedeutung: m.ru, satz };
    e.inf = inf; e.person = person;
    e.zweites = null; e.einladung = false;
    return e;
  }


  // =====================================================================
  // 2026-12-18: unbekannte Wörter lernen („➕ Hinzufügen?“)
  //   DE: „Der Hund bellt“ – bellt ist unbekannt → Wiktionary → Formen zeigen → ✔ speichern
  //   RU: «собака лает» – «лает» unbekannt → „Wie heißt das auf Deutsch?“ → bellen → speichern
  //   Schutz: Schimpfwörter / vulgäre Wörter → gar nicht reagieren
  // =====================================================================
  const SCHIMPF_RU = /(^|[^а-яё])(ху[йеёияю]|пизд|бля|е[бп]а[тнлш]|ёб|еб[лн]|сук[аиу]|мудак|мудил|говн|жоп|дерьм|пид[оа]р|шлюх|залуп|гандон|хер([^а-яё]|$))/;
  const SCHIMPF_DE = /(^|[^a-zäöüß])(schei(ß|ss)|arsch|fick|fotze|hure|wichs|schwanz|nutte|bitch|fuck|shit|kacke|pisse|titte|porno|schlampe|missgeburt|spast|vögeln)/;
  const istSchimpf = (t) => { const x = String(t || "").toLowerCase().replace(/ё/g, "е"); return SCHIMPF_RU.test(x) || SCHIMPF_DE.test(x); };
  const VULGAER = /\{\{K\|[^}]*(vulgär|derb|obszön|abwertend)|Schimpfwort|\{\{vulg|\{\{derb/i;
  const kleinA = (x) => x.charAt(0).toLowerCase() + x.slice(1);
  const grossA = (x) => x.charAt(0).toUpperCase() + x.slice(1);

  async function wikiSektion(wort) {
    const EW = window.EIGENE_WOERTER;
    if (!EW) return null;
    const titel = [...new Set([wort, kleinA(wort), grossA(wort)])];
    const s = await EW.seiten(titel);
    for (const t of titel) {
      const sec = EW.sektion(s[t], "Deutsch");
      if (sec) return { titel: t, sec, wa: EW.wortarten(sec) };
    }
    return null;
  }

  function fenster(html, knoepfe) {
    const alt = document.querySelector(".mic-m-hg"); if (alt) alt.remove();
    const hg = document.createElement("div");
    hg.className = "mic-m-hg";
    hg.innerHTML = `<div class="mic-m" role="dialog" aria-modal="true"><div class="mic-m-text">${html}</div><div class="lern-knoepfe" style="display:flex;gap:8px;flex-wrap:wrap;margin-top:8px"></div></div>`;
    const kb = hg.querySelector(".lern-knoepfe");
    const zu = () => hg.remove();
    (knoepfe || []).forEach(([text, fn, haupt]) => {
      const b = document.createElement("button"); b.type = "button"; b.className = "mic-btn"; b.textContent = text;
      if (!haupt) { b.style.background = "transparent"; b.style.color = "inherit"; b.style.border = "1px solid #afb8c1"; }
      b.addEventListener("click", async () => { const bleibt = await fn(hg); if (!bleibt) zu(); });
      kb.appendChild(b);
    });
    hg.addEventListener("click", (ev) => { if (ev.target === hg) zu(); });
    document.addEventListener("keydown", function esc(ev) { if (ev.key === "Escape") { zu(); document.removeEventListener("keydown", esc, true); } }, true);
    document.body.appendChild(hg);
    return hg;
  }

  // ein Verb prüfen (Wiktionary) und das Fenster „speichern?“ zeigen
  async function verbAnbieten(inf, gehoert, ruForm, nochmal) {
    const DEW = window.DE_EIGENE_WOERTER;
    const S = window.DE_SATZ_ENGINE;
    // schon da? → nur das russische Wort verbinden
    if (S.alleVerben().some((v) => S.verbInf(v).replace(/^sich\s+/, "") === inf)) {
      if (ruForm) { window.SL.lerneRu(ruForm, inf); nochmal(); return true; }
      return false;
    }
    let info = null;
    try { info = await wikiSektion(inf); } catch (_) { /* offline */ }
    if (!info || VULGAER.test(info.sec)) return false; // unbekannt oder vulgär → nicht reagieren
    const r = await DEW.pruefeVerb(inf);
    if (r.fehler) { fenster(`<p>«${esc(gehoert)}»</p><p>${esc(r.fehler)}</p>`, [["OK", () => false, true]]); return true; }
    let aux = r.wahlVorschlag || "haben";
    const hg = fenster(
      `<div class="mic-m-kopf">➕ Neues Wort · новое слово</div>
       <p>«${esc(gehoert)}» – das Verb <b>${esc(inf)}</b> ist noch nicht in der Datenbank. Im Wörterbuch (Wiktionary) gefunden:</p>
       ${r.html}
       <p class="mic-m-klein">Das Perfekt mit: <label><input type="radio" name="lernAux" value="haben"${aux === "haben" ? " checked" : ""}> haben</label>
       <label><input type="radio" name="lernAux" value="sein"${aux === "sein" ? " checked" : ""}> sein</label></p>
       <p class="mic-m-klein">Gespeichert auf diesem Gerät (Meine Wörter) · сохраняется на этом устройстве.</p>`,
      [["✔ Ja, speichern", (h) => {
        const a = (h.querySelector('input[name="lernAux"]:checked') || {}).value || aux;
        const v = r.eintrag; v.perfektAux = v.aux = a; v.usesSein = a === "sein"; v.ausMikrofon = true;
        DEW.speichereVerb(v);
        if (ruForm) window.SL.lerneRu(ruForm, inf);
        if (window.SL.neuIndex) window.SL.neuIndex();
        setTimeout(nochmal, 50);
        return false;
      }, true], ["Nein", () => false]]);
    return !!hg;
  }

  // ein Nomen (Wer?) prüfen und anbieten
  async function nomenAnbieten(lemma, gehoert, nochmal) {
    const EN = window.DE_EIGENE_NOMEN;
    if (!EN || !EN.finden) return false;
    let info = null;
    try { info = await wikiSektion(lemma); } catch (_) { /* offline */ }
    if (!info || VULGAER.test(info.sec) || !info.wa.some((w) => /Substantiv/.test(w))) return false;
    const erg = await EN.finden(lemma);
    if (!erg || erg.fehler || !erg.gender) return false;
    const ART = { m: "der", f: "die", n: "das", pl: "die (Pl.)" };
    fenster(
      `<div class="mic-m-kopf">➕ Neues Wort · новое слово</div>
       <p>«${esc(gehoert)}» – das Nomen <b>${esc(ART[erg.gender] || "")} ${esc(erg.lemma)}</b> ist noch nicht in der Datenbank.</p>
       <p class="mic-m-klein">${esc(erg.erklaerung || "Gefunden im Wörterbuch.")} · Gespeichert auf diesem Gerät (Meine Wörter).</p>`,
      [["✔ Ja, speichern", () => {
        EN.hinzufuegen({ lemma: erg.lemma, gender: erg.gender, weak: erg.weak, datPl: erg.datPl, quelle: erg.quelle || "wiktionary" });
        if (window.DE_NOMEN_NEU_FUELLEN) window.DE_NOMEN_NEU_FUELLEN();
        setTimeout(nochmal, 50);
        return false;
      }, true], ["Nein", () => false]]);
    return true;
  }

  const RU_NICHT_VERB = new Set(["я", "ты", "он", "она", "оно", "мы", "вы", "они", "не", "мне", "тебе", "нам", "вам", "ему", "ей", "им", "давай", "давайте", "пойдем", "и", "а", "но", "уже", "очень", "тоже"]);
  // wird von sl_mikrofon.js aufgerufen, wenn nichts erkannt wurde (oder ein Nomen fehlt)
  async function lerne(text, code, e, nochmal) {
    if (istSchimpf(text)) return "still"; // Schimpfwörter: gar nicht reagieren
    const DEW = window.DE_EIGENE_WOERTER;
    if (!DEW || !window.EIGENE_WOERTER) return false;
    const woerter = text.replace(/[.,!?;:«»"]/g, " ").split(/\s+/).filter(Boolean);
    if (code === "de") {
      const S = window.DE_SATZ_ENGINE;
      // 1) das unbekannte Verb
      if (e && e.fehler) {
        for (const w of woerter) {
          const wl = w.toLowerCase();
          if (["ich", "du", "er", "sie", "es", "wir", "ihr", "der", "die", "das", "ein", "eine", "nicht", "man", "mein", "meine"].includes(wl)) continue;
          if (nomenIndex(w) || nomenIndex(grossA(wl))) continue;
          let info = null;
          try { info = await wikiSektion(w); } catch (_) { return false; }
          if (!info) continue;
          if (VULGAER.test(info.sec)) return "still";
          let inf = null;
          if (info.wa.includes("Verb")) inf = kleinA(info.titel);
          else if (info.wa.some((x) => /Konjugierte Form/.test(x))) inf = ((info.sec.match(/\{\{Grundformverweis[^|]*\|([^|}#]+)/) || [])[1] || "").trim();
          if (inf) return await verbAnbieten(inf, text, null, nochmal);
        }
        return false;
      }
      // 2) ein unbekanntes Nomen (großgeschrieben, nicht in der Liste) – Wer?
      if (e && !e.nomen && !e.imperativ) {
        const kand = woerter.filter((w) => /^[A-ZÄÖÜ]/.test(w) && !["Ich", "Du", "Er", "Sie", "Es", "Wir", "Ihr", "Der", "Die", "Das", "Ein", "Eine", "Mein", "Meine", "Man"].includes(w) && !nomenIndex(w));
        const verbForm = (w) => S.alleVerben().some((v) => [S.verbInf(v)].concat(Object.values(v.presens || v.praesens || {})).some((f) => String(f).toLowerCase() === w.toLowerCase()));
        const n = kand.find((w) => !verbForm(w));
        if (n) return await nomenAnbieten(n, text, nochmal);
      }
      return false;
    }
    // ---- Russisch: das Verb erfragen ----
    if (code === "ru" && e && e.fehler) {
      const ruKand = woerter.map((w) => w.toLowerCase().replace(/ё/g, "е")).filter((w) => !RU_NICHT_VERB.has(w) && !RU_NOMEN[w]);
      const ruForm = ruKand[ruKand.length - 1];
      if (!ruForm || ruForm.length < 3) return false;
      fenster(
        `<div class="mic-m-kopf">➕ Neues Wort · новое слово</div>
         <p>«${esc(text)}» – das Wort <b>«${esc(ruForm)}»</b> kenne ich noch nicht · это слово я ещё не знаю.</p>
         <p><b>Wie heißt das Verb auf Deutsch?</b> <small>(der Infinitiv, z. B. bellen)</small><br>
         <input type="text" class="lern-inp" lang="de" autocomplete="off" style="font:inherit;font-size:1.15rem;padding:6px 10px;margin-top:4px;width:100%;box-sizing:border-box"></p>
         <p class="lern-info mic-m-klein"></p>`,
        [["🔍 Prüfen", async (h) => {
          const inp = h.querySelector(".lern-inp"); const inf = kleinA(String(inp.value || "").trim());
          const info = h.querySelector(".lern-info");
          if (!inf || istSchimpf(inf)) { info.textContent = "Bitte ein deutsches Verb eingeben."; return true; }
          info.textContent = "Ich suche im Wörterbuch … · ищу в словаре …";
          const ok = await verbAnbieten(inf, text, ruForm, nochmal);
          if (!ok) { info.textContent = `„${inf}“ – nicht im Wörterbuch gefunden. Bitte prüfen (der Infinitiv endet auf -en).`; return true; }
          return true; // verbAnbieten hat sein eigenes Fenster geöffnet
        }, true], ["Abbrechen", () => false]]);
      const inp = document.querySelector(".lern-inp");
      if (inp) { setTimeout(() => inp.focus(), 30); inp.addEventListener("keydown", (ev) => { if (ev.key === "Enter") { ev.preventDefault(); inp.closest(".mic-m").querySelector(".lern-knoepfe button").click(); } }); }
      return true;
    }
    return false;
  }

  // ---------- Deutsch ----------
  const DE_PRON = { ich: "ich", du: "du", er: "er", es: "es", wir: "wir", ihr: "ihr" };
  const WERDEN = ["werde", "wirst", "wird", "werden", "werdet"];
  const AUX = ["habe", "hast", "hat", "haben", "habt", "bin", "bist", "ist", "sind", "seid"];
  function parseDe(text) {
    const e = parseDe0(text);
    return mitNomen(e, text.replace(/[.,!?;:«»"]/g, " ").split(/\s+/).filter(Boolean).map((x) => x.toLowerCase()).filter((x) => !["der", "die", "das", "ein", "eine", "mein", "meine"].includes(x)), false);
  }
  function parseDe0(text) {
    const roh = text.replace(/[.,!?;:«»"]/g, " ").split(/\s+/).filter(Boolean);
    const w = roh.map((x) => x.toLowerCase());
    const S = window.DE_SATZ_ENGINE;
    const verben = S.alleVerben();
    // 2026-12-16: der Imperativ – „beruhig(e) dich“, „lass mich“, „beruhigt euch“, „beruhigen Sie sich“
    if (w.length && S.imperativForm) {
      const x0 = w[0];
      const ohnePron = !w.some((x) => DE_PRON[x] && x !== "ihr") && !w.slice(0, 1).includes("sie");
      for (const v of verben) {
        if (v.modal) continue;
        const du = String(S.imperativForm(v, "du") || "").toLowerCase();
        const ihr = String(S.imperativForm(v, "ihr") || "").toLowerCase();
        const sie = String(S.imperativForm(v, "sie") || "").toLowerCase();
        let person = null;
        if (roh[1] === "Sie" && x0 === sie) person = "Sie_formal";
        else if (ohnePron && du && (x0 === du || x0 === du + "e") && !w.includes("ich")) person = "du";
        else if (ohnePron && x0 === ihr && (w.includes("euch") || w.length === 1 || !w.includes("ihr"))) person = "ihr";
        if (person) {
          return { person, inf: S.verbInf(v).replace(/^sich\s+/, ""), zeit: "praesens", neg: w.includes("nicht"), frage: false, imperativ: true,
            rest: roh.slice(1).filter((x) => !["dich", "euch", "sich", "Sie", "nicht", String(v.prefix || "")].includes(x)).join(" ") };
        }
      }
    }
    let person = null, neg = w.includes("nicht"), zeit = "praesens", inf = null, verbForm = "", verbObj = null;
    const iSie = w.indexOf("sie");
    w.forEach((x, i) => { if (!person && DE_PRON[x]) person = DE_PRON[x]; });
    if (w.some((x) => WERDEN.includes(x))) zeit = "futur1";
    else if (w.some((x) => AUX.includes(x))) zeit = "perfekt";
    for (const x of w) {
      if (["nicht", "mich", "dich", "sich", "uns", "euch"].includes(x) || DE_PRON[x] || x === "sie" || WERDEN.includes(x) || AUX.includes(x)) continue;
      const v = verben.find((vb) => {
        const fs = [S.verbInf(vb), vb.partizip, vb.partizip2].concat(Object.values(vb.presens || vb.praesens || {}));
        return fs.filter(Boolean).some((f) => String(f).toLowerCase().replace(/^sich\s+/, "") === x);
      });
      if (v) { inf = S.verbInf(v).replace(/^sich\s+/, ""); verbForm = x; verbObj = v; break; }
    }
    // 2026-12-16: ohne Hilfsverb gesagt („sie gefahren“) → trotzdem das Perfekt
    if (verbObj && zeit === "praesens" && [verbObj.partizip, verbObj.partizip2].includes(verbForm) && verbForm !== S.verbInf(verbObj)) zeit = "perfekt";
    // 2026-12-16: ohne Pronomen („schläft“) → die Person aus der Verbform
    if (!person && iSie < 0 && verbObj && zeit === "praesens") {
      const pr = verbObj.presens || {};
      const k = ["ich", "du", "er", "ihr", "wir"].find((p) => String(pr[p] || "").toLowerCase() === verbForm);
      if (k) person = k;
    }
    if (!person && iSie >= 0) {
      const sieKlein = roh[iSie] === "sie" || iSie > 0;
      const endetEn = w.some((x) => /en$/.test(x) && x !== "sie");
      person = roh[iSie] === "Sie" && iSie > 0 ? "Sie_formal" : endetEn ? "sie_pl" : "sie";
      if (!sieKlein) person = "sie";
    }
    if (!inf) return { fehler: "das Verb ist nicht in der Datenbank / глагол не найден", woerter: w };
    // Frage: das erste Wort ist ein Verb (Fährst du? Wirst du …?)
    const erstes = w[0];
    // eine Frage nur, wenn nach dem Verb noch ein Pronomen kommt (ein einzelnes „schläft“ ist keine Frage)
    const pronDanach = w.slice(1).some((x) => DE_PRON[x] || x === "sie");
    const frage = /\?/.test(text) || (pronDanach && erstes && !DE_PRON[erstes] && erstes !== "sie" && (erstes === verbForm || WERDEN.includes(erstes) || AUX.includes(erstes)));
    return { person: person || "ich", inf, zeit, neg, frage };
  }

  // ---------- die Felder einstellen ----------
  // 2026-12-16: der Imperativ erst ab Stufe 2 – auf Stufe 1 trotzdem den Satz zeigen + sagen, warum noch nicht
  function imperativSatz(e) {
    const S = window.DE_SATZ_ENGINE;
    const p = (window.DE_PRONOUNS || []).find((x) => x.id === e.person);
    const v = S.alleVerben().find((x) => S.verbInf(x).replace(/^sich\s+/, "") === e.inf);
    if (!p || !v) return "";
    const r = S.bauen({ satzart: "imperativ", verneinung: !!e.neg, tense: "praesens", subj: { pronomen: p }, verb: v, auxOverride: "" });
    return r.text || "";
  }
  // die übrigen Wörter (меня, мне …) – kleine Hilfe, der Rest ehrlich melden
  const RU_PRON_OBJ = { "меня": ["mich", 4], "мне": ["mir", 5], "нас": ["uns", 4], "нам": ["uns", 5], "его": ["ihn", 4], "ему": ["ihm", 5], "ее": ["sie", 4], "её": ["sie", 4], "ей": ["ihr", 5], "их": ["sie", 4], "им": ["ihnen", 5], "в покое": ["in Ruhe", 4], "воды": ["Wasser", 4], "воду": ["Wasser", 4], "вода": ["Wasser", 4] };
  const DE_OBJ = { mich: 4, mir: 5, uns: 4, ihn: 4, ihm: 5, ihnen: 5 };
  function vollerSatz(e, satz) {
    let rest = String(e.rest || "").trim(), extra = [], unbekannt = [], stufeMax = 2;
    if (rest) {
      const roh = rest.split(/\s+/);
      for (let i = 0; i < roh.length; i++) {
        const x = roh[i], xl = x.toLowerCase(), zwei = (xl + " " + (roh[i + 1] || "").toLowerCase());
        if (RU_PRON_OBJ[zwei]) { extra.push(RU_PRON_OBJ[zwei][0]); stufeMax = Math.max(stufeMax, RU_PRON_OBJ[zwei][1]); i++; }
        else if (RU_PRON_OBJ[xl]) { extra.push(RU_PRON_OBJ[xl][0]); stufeMax = Math.max(stufeMax, RU_PRON_OBJ[xl][1]); }
        else if (/^[a-zäöüß]+$/i.test(x)) { extra.push(x); stufeMax = Math.max(stufeMax, DE_OBJ[xl] || 4); }
        else unbekannt.push(x);
      }
    }
    // „оставь меня“ = Lass mich in Ruhe!
    if (e.inf === "lassen" && extra.length === 1 && ["mich", "uns", "ihn", "sie"].includes(extra[0])) extra.push("in Ruhe");
    const voll = extra.length ? satz.replace(/!$/, "") .replace(/^(\S+(?: Sie)?)(.*)$/, (m, a, b) => a + " " + extra.join(" ") + b) + "!" : satz;
    let warn = "";
    if (extra.length || unbekannt.length) {
      warn = `<div class="mic-warn">ℹ Mit dem Mikrofon baut das Satzlabor nur <b>Wer? + das Verb</b> ein (unten/rechts: ${esc(satz)}).` +
        (extra.length ? ` „${esc(extra.join(" "))}“ kommt in <b>Stufe ${stufeMax}</b>${stufeMax === 4 ? " (der Akkusativ – винительный падеж)" : stufeMax === 5 ? " (der Dativ – дательный падеж)" : ""}.` : "") +
        (unbekannt.length ? ` «${esc(unbekannt.join(" "))}» kann ich noch nicht übersetzen – пока не умею перевести; ganz eintippen in „Satz eingeben“.` : "") + `</div>`;
    }
    return { voll: unbekannt.length ? satz : voll, warn, stufeMax };
  }
  function sprichSpaeter(t) { if (t && window.LG_TTS) setTimeout(() => { try { LG_TTS.speak(t); } catch (_) { /* egal */ } }, 60); }

  function setze(e) {
    const S = window.DE_SATZ_ENGINE;
    if (e.imperativ) {
      const stufe = Number(document.body.dataset.stufe || 1);
      if (stufe >= 2) {
        // die Felder einstellen (unten) und hier den ganzen Satz zeigen
        const ok = setzeFelder(e);
        if (!ok) return false;
        const vs = vollerSatz(e, imperativSatz(e));
        sprichSpaeter(vs.voll);
        return { html: `<div class="mic-satz">➜ ${esc(vs.voll)}</div>` + vs.warn };
      }
      {
        const vs = vollerSatz(e, imperativSatz(e));
        const satz = vs.voll;
        sprichSpaeter(satz);
        return { html: `<div class="mic-satz">➜ ${esc(satz || "–")}</div>
          <div class="mic-warn">❗ Das ist <b>der Imperativ</b> (повелительное наклонение – просьба, приказ). Er kommt in <b>Stufe 2</b> – hier, in Stufe 1, gibt es ihn noch nicht.<br>
          <small><b>Warum?</b> In Stufe 1 lernt man den kleinsten Satz: <b>Wer? + das Verb</b> – die Behauptung, die Frage, die Verneinung (die Tabelle nach Petrow). Beim Imperativ fällt „Wer?“ (du, ihr) weg und es gibt keine Zeitform – das ist schon der nächste Schritt.<br>
          Почему нет? На Stufe 1 – самое маленькое предложение «кто? + глагол»: утверждение, вопрос, отрицание. В повелительном «кто?» (du, ihr) пропадает и времени нет – это уже следующий шаг.</small><br>
          <button type="button" class="btn" onclick="if(window.SL_STUFE){SL_STUFE.setze(2);}else{var k=document.querySelectorAll('.st-knopf')[1];if(k)k.click();}">🪜 zur Stufe 2 · перейти на Stufe 2</button>
          <a href="/pages/language_lab/grammatik/index.html#de-imperativ" target="quantura_regel">📐 die Regel ↗</a></div>` };
      }
    }
    return setzeFelder(e);
  }

  function setzeFelder(e) {
    const S = window.DE_SATZ_ENGINE;
    const pron = window.DE_PRONOUNS || [];
    const pi = pron.findIndex((p) => p.id === e.person);
    const vi = S.alleVerben().findIndex((v) => S.verbInf(v).replace(/^sich\s+/, "") === e.inf);
    if ((pi < 0 && !e.nomen) || vi < 0) return false;
    const subj = $("sgSubj"), verb = $("sgVerb"), sa = $("sgSatzart"), zf = $("sgZeitform"), neg = $("sgNeg");
    subj.value = e.nomen ? e.nomen.wert : "p:" + pi;
    // 2026-12-18: das Nomen mit dem bestimmten Artikel (die Frau, der Hund)
    if (e.nomen) { subj.dispatchEvent(new Event("change", { bubbles: true })); const a = $("sgSubjArt"); if (a && [...a.options].some((o) => o.value === "def")) a.value = "def"; }
    verb.value = String(vi);
    zf.value = e.zeit;
    sa.value = e.einladung ? "imperativ-wir" : e.imperativ ? (e.neg ? "imperativ-nicht" : "imperativ") : e.frage ? "frage" : e.neg ? "verneinung" : "aussage";
    if (e.imperativ || e.einladung || e.modal) zf.value = "praesens";
    // 2026-12-18: das Modalverb (Stufe 3)
    if ($("sgModal")) { $("sgModal").value = e.modal ? e.modal.inf : ""; $("sgModal").dispatchEvent(new Event("change", { bubbles: true })); }
    if (neg) neg.checked = !!(e.frage && e.neg && !e.imperativ);
    [subj, verb, zf].forEach((x) => x.dispatchEvent(new Event("change", { bubbles: true })));
    sa.dispatchEvent(new Event("change", { bubbles: true }));
    if ($("sgVerbSuche")) $("sgVerbSuche").value = S.verbInf(S.alleVerben()[vi]);
    return true;
  }

  function beschreibe(e) {
    const p = (window.DE_PRONOUNS || []).find((x) => x.id === e.person);
    return `<b>${esc(e.nomen ? e.nomen.lemma : p ? p.form : e.person)}</b> · <b>${esc(e.inf)}</b> · ${ZEIT_NAME[e.zeit] || e.zeit}` + (e.neg ? " · nicht" : "") + (e.frage ? " · die Frage" : "") + (e.imperativ ? " · <b>der Imperativ</b> (повелительное)" : "");
  }

  function start() {
    const subjBox = $("sgSubj") && $("sgSubj").closest(".sg-box");
    if (!subjBox || !window.SL_MIKROFON) return;
    window.SL_MIC = Object.assign(window.SL_MIKROFON({
      anker: $("slWegWahl") || subjBox, // 2026-12-16: zwischen „① Sagen“ und „② oder auswählen“
      sprachen: [
        { code: "ru", name: "Russisch", sr: "ru-RU", hoere: "Слушаю … скажите, например: «я поеду»" },
        { code: "de", name: "Deutsch", sr: "de-DE", hoere: "Ich höre … z. B. „ich werde fahren“" },
      ],
      parse: { ru: parseRu, de: parseDe },
      setze, beschreibe,
      tipp: "z. B. „я поеду“, „мы не работали“ · „ich werde fahren“",
      speicher: "satzlabor_mic_lang",
      ergebnis: () => ($("deSentenceOutput") ? $("deSentenceOutput").textContent : ""),
      // 2026-12-18: «давай есть» → Stufe 2 (Lass uns …!), das zweite Verb (хочу есть) → Stufe 3 (das Modalverb)
      stufeFuer: (e) => e.einladung && !e.modal
        ? { nr: 2, titel: "der Imperativ · Lass uns …! (die Aufforderung)", regel: "de-lass-uns" }
        : { nr: 3, titel: "das Modalverb + das zweite Verb (die Satzklammer)", regel: "de-modalverb" },
      aktuelleStufe: () => (window.SL_STUFE ? window.SL_STUFE.aktuell() : 0),
      // 2026-12-18: diese Sätze kann das Satzlabor jetzt bauen (in der passenden Stufe)
      kannBauen: (e) => !!e.modal || (e.einladung && !e.zweites),
      baue: (e) => setzeFelder(e),
      lerne, // 2026-12-18: unbekannte Wörter lernen
      zuStufe: (n) => { if (window.SL_STUFE) window.SL_STUFE.setze(n); },
    }) || {}, { parseRu, parseDe });
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", () => setTimeout(start, 0));
  else setTimeout(start, 0);
})();
