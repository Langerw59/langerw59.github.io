/* =====================================================================
   Satzlabor English – die Stufen 1–5 (2026-12-16)
   Wie im deutschen Satzlabor: Schritt für Schritt, Felder der höheren
   Stufen sind versteckt. Stufe 1 = Who? + Verb, nur 3 Zeiten.
   ===================================================================== */
(function () {
  "use strict";
  const $ = (id) => document.getElementById(id);
  const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const K = "satzlabor_en_stufe";

  const STUFEN = [
    { nr: 1, kurz: "Who? + verb", titel: "Who? + the verb – the smallest sentence",
      ru: "кто? + глагол: 3 времени × утверждение / вопрос / отрицание",
      neu: "Present Simple (I go), Past Simple (I went), Future Simple (I will go) · do / does / did in questions and negatives",
      bsp: "She works. · Did you go? · I will not stay.",
      warum: "Only 3 tenses: Present Simple, Past Simple, Future Simple – enough to talk about yourself. In English the whole story about the past goes in the Past Simple (I worked, I was a teacher).",
      warum_ru: "Только 3 времени – их хватает, чтобы рассказать о себе. О прошлом в английском рассказывают в Past Simple (I worked, I was a teacher) – в отличие от немецкого Perfekt." },
    { nr: 2, kurz: "What?", titel: "Whom? / What? – the direct object",
      ru: "кого? что? – прямое дополнение · план: going to",
      neu: "the direct object (прямое дополнение) · a / an / the · going to (план: I am going to buy a car)",
      bsp: "I wash the car. · We are going to visit our son." },
    { nr: 3, kurz: "Where? When?", titel: "Where? When? How? How often?",
      ru: "где? когда? как? как часто? · вопрос с вопросительным словом",
      neu: "place – time (Lo – Te, обратно немецкому TeKaMoLo) · always / never перед глаголом · the Wh-question (Where do you live?)",
      bsp: "I went home yesterday. · Where do you live?" },
    { nr: 4, kurz: "-ing · have", titel: "Progressive and Present Perfect",
      ru: "длительные времена (-ing) и Present Perfect (результат)",
      neu: "Present Progressive (I am working – сейчас) · Past Progressive · Present Perfect (I have seen – результат, без «yesterday»!)",
      bsp: "She is reading now. · I have lost my key." },
    { nr: 5, kurz: "all", titel: "everything: to whom? · all 13 tenses",
      ru: "всё: кому? · все времена",
      neu: "the indirect object (кому?: I give my son a book) · Perfect Progressive · Future Progressive · Future Perfect",
      bsp: "I gave my grandson a book. · I will have finished." },
  ];
  const ZEITEN = {
    1: ["pres_simple", "past_simple", "fut_simple"],
    2: ["pres_simple", "past_simple", "fut_simple", "going_to"],
    3: ["pres_simple", "past_simple", "fut_simple", "going_to"],
    4: ["pres_simple", "past_simple", "fut_simple", "going_to", "pres_prog", "past_prog", "pres_perf"],
  };
  // ab welcher Stufe sichtbar: [Element-ID oder @Select-ID (seine .sg-box), Stufe, Felder zum Leeren]
  const AB = [["enObjBox", 2, ["enObj"]], ["@enOrt", 3, ["enOrt"]], ["@enZeit", 3, ["enZeit", "enFreq"]], ["@enArt", 3, ["enArt"]], ["enIoBox", 5, ["enIo"]]];

  let stufe = 1;
  const css = `
  .st-leiste { margin: 8px 0 10px; }
  .st-titel { font-weight: bold; margin-bottom: 6px; }
  .st-titel small, .st-info .st-ru { font-weight: normal; color: #57606a; }
  .st-knoepfe { display: flex; flex-wrap: wrap; gap: 6px; }
  .st-knopf { box-sizing: border-box; display: flex; flex-direction: column; align-items: center; min-width: 74px; padding: 5px 6px; border: 2px solid #d0d7de; border-radius: 10px; background: #f6f8fa; cursor: pointer; font: inherit; color: inherit; line-height: 1.15; }
  .st-knopf b { font-size: 1.15rem; } .st-knopf small { font-size: .72rem; color: #57606a; }
  .st-knopf.st-aktiv { border-color: #1f6feb; background: #ddf4ff; color: #0550ae; }
  /* 2026-12-18: ⓘ auf jedem Knopf */
  .st-knopf { position: relative; padding-right: 14px; }
  .st-i { position: absolute; top: 2px; right: 3px; width: 1.1em; height: 1.1em; line-height: 1.1em; border: 1px solid #0969da; color: #0969da; border-radius: 50%; font-size: .7rem; font-style: normal; text-align: center; opacity: .75; cursor: pointer; }
  .st-pop { position: absolute; z-index: 9999; top: calc(100% + 6px); left: 0; width: max-content; max-width: min(340px, 86vw); padding: 8px 11px; border-radius: 8px; border: 1px solid #d0d7de; background: #fff; color: #24292f; box-shadow: 0 6px 20px rgba(0,0,0,.18); font-size: .85rem; line-height: 1.45; text-align: left; font-weight: normal; display: none; cursor: auto; }
  .st-knopf:hover .st-pop, .st-knopf.st-pop-auf .st-pop { display: block; }
  html[data-theme="dark"] .st-pop { background: #22272e; color: #e6edf3; }
  .st-info { margin-top: 8px; padding: 8px 10px; border-left: 5px solid #1f6feb; border-radius: 8px; background: color-mix(in srgb, #1f6feb 7%, transparent); font-size: .92rem; line-height: 1.45; }
  .stufe-zu { display: none !important; }
  .st-intro { margin: 4px 0 10px; padding: 8px 12px; border-left: 5px solid #d4a72c; border-radius: 8px; background: color-mix(in srgb, #d4a72c 9%, transparent); font-size: .95rem; line-height: 1.45; }
  .st-intro-ru { color: #57606a; font-size: .88rem; margin-top: 2px; }
  .st-mehr summary { cursor: pointer; color: #0969da; font-size: .85rem; margin-top: 2px; }
  html[data-theme="dark"] .st-knopf { background: transparent; }
  `;

  function el(k) { return k.startsWith("@") ? ($(k.slice(1)) && $(k.slice(1)).closest(".sg-box")) : $(k); }

  function zeichne() {
    const kn = $("stKnoepfe");
    kn.innerHTML = "";
    // 2026-12-19: die Stufe im Klapp-Knopf „Stufe 1 · … ▾“ (shared/sl_stufenwahl.js) / ступень в выпадающем меню
    if (window.SL_STUFENWAHL && window.SL_STUFENWAHL({ stufen: STUFEN, aktuell: stufe, geschafft: [], setze: setze })) { /* fertig */ }
    else STUFEN.forEach((s) => {
      // 2026-12-18: kein <button> mehr – darin darf kein Link (die Grammatik ↗) stehen
      const b = document.createElement("div");
      b.setAttribute("role", "button"); b.tabIndex = 0;
      b.addEventListener("keydown", (ev) => { if (ev.key === "Enter" || ev.key === " ") { ev.preventDefault(); b.click(); } });
      b.className = "st-knopf" + (s.nr === stufe ? " st-aktiv" : "");
      const bsp1 = String(s.bsp || "").split(" · ")[0];
      b.title = `Stufe ${s.nr}: ${s.kurz} — ${bsp1}`;
      b.innerHTML = `<b>${s.nr}</b><small>${esc(s.kurz)}</small><i class="st-i">i</i><span class="st-pop"><b>Stufe ${s.nr}: ${esc(s.titel)}</b><br><span style="color:#57606a">${esc(s.ru)}</span>` +
        `<div style="margin-top:5px">✨ <b>New:</b> ${esc(s.neu)}</div><div>💬 <i>${esc(bsp1)}</i></div>` +
        `<div style="margin-top:6px"><a href="/pages/language_lab/grammatik/index.html?paar=en&stufe=${s.nr}" target="quantura_regel">📘 die Grammatik dieser Stufe ↗</a></div></span>`;
      b.addEventListener("click", (ev) => {
        if (ev.target.closest(".st-i")) { ev.stopPropagation(); const auf = b.classList.contains("st-pop-auf"); document.querySelectorAll(".st-pop-auf").forEach((x) => x.classList.remove("st-pop-auf")); if (!auf) b.classList.add("st-pop-auf"); return; }
        if (ev.target.closest(".st-pop")) return;
        setze(s.nr);
      });
      kn.appendChild(b);
    });
    const s = STUFEN[stufe - 1];
    const k = window.SL_KNOPF;
    $("stInfo").innerHTML =
      `<b>Stufe ${s.nr}: ${esc(s.titel)}</b> <span class="st-ru">· ${esc(s.ru)}</span>` +
      ` <a href="/pages/language_lab/grammatik/index.html?paar=en&stufe=${s.nr}" target="quantura_regel" style="margin-left:8px;font-weight:700">📘 die Grammatik dieser Stufe ↗</a>` +
      `<details class="st-mehr"><summary>ℹ️ what is new, why? · что нового и почему</summary>` +
      `<div style="margin-top:4px">✨ <b>New:</b> ${esc(s.neu)}</div><div>💬 <b>Example:</b> <i>${esc(s.bsp)}</i></div>` +
      (s.warum ? `<div style="margin-top:4px">❓ <b>Why so few?</b> ${k ? k(s.warum, "en") + " " + k(s.warum_ru, "ru") : ""} ${esc(s.warum)}<div class="st-ru">${esc(s.warum_ru)}</div></div>` : "") +
      (stufe > 1 ? `<div class="st-ru" style="margin-top:4px">Fields of higher levels are hidden · поля следующих уровней пока скрыты.</div>` : "") + `</details>`;
  }

  function wendeAn() {
    AB.forEach(([k, ab, leeren]) => {
      const e = el(k); if (!e) return;
      e.classList.toggle("stufe-zu", stufe < ab);
      if (stufe < ab) leeren.forEach((id) => { const x = $(id); if (x && x.value !== "") x.value = ""; });
    });
    const erlaubt = ZEITEN[stufe];
    const t = $("enTense");
    [...t.options].forEach((o) => { const zu = !!erlaubt && !erlaubt.includes(o.value); o.hidden = zu; o.disabled = zu; });
    [...t.querySelectorAll("optgroup")].forEach((gr) => { gr.hidden = ![...gr.children].some((o) => !o.hidden); });
    if (t.selectedOptions[0] && t.selectedOptions[0].disabled) t.value = "pres_simple";
    const w = $("enSatzart").querySelector('option[value="wfrage"]');
    if (w) { w.hidden = stufe < 3; w.disabled = stufe < 3; if (stufe < 3 && $("enSatzart").value === "wfrage") $("enSatzart").value = "aussage"; }
    zeichne();
    $("enTense").dispatchEvent(new Event("change", { bubbles: true }));
  }
  function setze(n) {
    stufe = Math.max(1, Math.min(5, n));
    try { localStorage.setItem(K, String(stufe)); } catch (_) { /* egal */ }
    wendeAn();
  }

  function start() {
    const grid = document.querySelector(".language-grid");
    if (!grid || !$("enTense")) return;
    const st = document.createElement("style"); st.textContent = css; document.head.appendChild(st);
    const d = document.createElement("div");
    d.className = "st-leiste";
    // 2026-12-18: oben eine kleine Erklärung für die ganze Seite – mit 🔊
    const WAS = "Here you build English sentences. Choose the words – on the right you see the sentence and the explanation at once. Start with level 1 – every level adds something new.";
    const WAS_RU = "Здесь вы строите английские предложения. Выберите слова – справа сразу появится предложение и объяснение. Начните со Stufe 1 – каждая ступень добавляет что-то новое.";
    const k0 = window.SL_KNOPF;
    const intro = `<div class="st-intro">💡 <b>Was kann man hier?</b> ${k0 ? k0(WAS, "en") + " " + k0(WAS_RU, "ru") : ""}<div>${WAS}</div><div class="st-intro-ru">${WAS_RU}</div></div>`;
    d.innerHTML = intro + `<div class="st-titel">die Stufe · level <small>уровень – Schritt für Schritt, шаг за шагом</small></div><div class="st-knoepfe" id="stKnoepfe"></div><div class="st-info" id="stInfo"></div>`;
    grid.parentNode.insertBefore(d, grid);
    // vor „Build sentence“ die versteckten Felder leeren
    document.addEventListener("click", (e) => { if (e.target.closest && e.target.closest("#enGenerateBtn")) wendeAnStill(); }, true);
    let n = 1;
    try { n = parseInt(localStorage.getItem(K) || "1", 10) || 1; } catch (_) { /* egal */ }
    const m = /^#stufe(\d)$/.exec(location.hash);
    if (m) n = Number(m[1]);
    stufe = Math.max(1, Math.min(5, n));
    wendeAn();
  }
  function wendeAnStill() {
    AB.forEach(([k, ab, leeren]) => { if (stufe < ab) leeren.forEach((id) => { const x = $(id); if (x) x.value = ""; }); });
  }
  window.addEventListener("hashchange", () => { const m = /^#stufe(\d)$/.exec(location.hash); if (m && $("enTense")) setze(Number(m[1])); });
  document.addEventListener("DOMContentLoaded", () => setTimeout(start, 0));
})();
