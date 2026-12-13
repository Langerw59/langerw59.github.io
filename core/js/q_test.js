// ============================================================
// Der Test – gemeinsame Test-Maschine für ALLE Lektionen in „die Fächer“
// 2026-12-10 · angelegt mit Claude (Grundkurs Elektrik)
// 2026-12-11 · erweitert: für alle Fächer (Mathematik, Elektrotechnik, Chemie, Technik …),
//              die Zeit wählbar (ohne Zeit / 60 s / 30 s / 15 s pro Frage),
//              neuer Fragetyp "zahl" (Rechenaufgabe mit Zahl als Antwort).
//              Ersetzt überall die alten „Aufgaben mit Lösung“.
// DE: In der Lektion steht nur:  <div class="et-test" data-modul="c1"></div>
//     Die Fragen kommen aus einem fragenpool.js (window.ET_FRAGENPOOL oder window.Q_FRAGENPOOL).
//     Ergebnis in Prozent + die Note (1–6, IHK-Schlüssel). Bestes Ergebnis je Zeit-Modus
//     und Zahl der Versuche werden im Browser gespeichert (pro Gerät).
// RU: Общая программа теста для всех уроков. Время можно выбрать: без времени или
//     60 / 30 / 15 секунд на вопрос. Новый тип "zahl" – ответ числом (задачи с расчётом).
//
// Fragetypen / типы вопросов:
//   typ: "wahl"      – eine Antwort aus mehreren; a: [Antworten], r: Nummer der richtigen (ab 0)
//   typ: "rf"        – richtig oder falsch; r: true | false
//   typ: "zuordnung" – Begriff ↔ Erklärung; paare: [[links, rechts], …]
//   typ: "zahl"      – die Antwort ist eine Zahl; r: Zahl, tol: erlaubte Abweichung
//                      (absolut, Standard 1 % von r), einh: die Einheit (z. B. "A", "1/min")
//   f – die Frage · erk – kurze Erklärung/Lösungsweg nach der Antwort · ab – Abschnitt (#id)
// 2026-12-13 · nach der Stilvorlage: zwei Wege.
//   1) die Selbstkontrolle (Standard): 5 zufällige Fragen, ohne Zeit, ohne Note – nur „4 von 5“.
//   2) die Prüfung mit Note: alle Fragen, Zeit wählbar, Note 1–6, Rekorde (wie bisher).
//   RU: по умолчанию самопроверка – 5 случайных вопросов без оценки; экзамен с оценкой – по кнопке.
// ============================================================
(function () {
  const istRu = () => (window.QSprache ? QSprache.get() === "ru" : document.documentElement.getAttribute("data-erkl") === "ru");
  const T = (de, ru) => (istRu() ? ru : de);
  const L = (o) => (o == null ? "" : typeof o === "string" ? o : istRu() && o.ru ? o.ru : o.de);
  const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const mische = (a) => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const zahlText = (x) => String(x).replace(".", ",");
  const leseZahl = (s) => { s = String(s).trim().replace(/\s/g, "").replace("−", "-").replace(",", "."); return s === "" || isNaN(+s) ? null : +s; };

  // die Note nach dem IHK-Schlüssel (Prozent → Note)
  const NOTEN = [
    [92, 1, "sehr gut", "отлично"], [81, 2, "gut", "хорошо"], [67, 3, "befriedigend", "удовлетворительно"],
    [50, 4, "ausreichend", "достаточно"], [30, 5, "mangelhaft", "неудовлетворительно"], [0, 6, "ungenügend", "плохо"]
  ];
  const note = (p) => NOTEN.find((n) => p >= n[0]);

  // die Zeit pro Frage (Sekunden); 0 = ohne Zeit. Rechen- und Zuordnungsfragen bekommen doppelt so viel.
  const ZEITEN = [
    [0, "ohne Zeit", "без времени"], [60, "60 s", "60 с"], [30, "30 s", "30 с"], [15, "15 s", "15 с"]
  ];
  const ZEIT_KEY = "Q_TEST_ZEIT";
  const ladeZeit = () => { try { const v = +localStorage.getItem(ZEIT_KEY); return ZEITEN.some((z) => z[0] === v) ? v : 0; } catch (e) { return 0; } };
  const sekFuer = (f, basis) => (basis ? (f.typ === "zahl" || f.typ === "zuordnung" ? basis * 2 : basis) : 0);

  function starte(box) {
    const modul = box.dataset.modul;
    const keyBasis = "Q_ET_TEST_M" + modul; // alter Schlüssel bleibt = „ohne Zeit“
    const keyFuer = (zeit) => (zeit ? keyBasis + "_Z" + zeit : keyBasis);
    const pool = [].concat(window.ET_FRAGENPOOL || [], window.Q_FRAGENPOOL || []).filter((f) => String(f.modul) === modul);
    let z = null; // der Zustand der Runde
    let zeit = ladeZeit();
    let uhr = null; // der Countdown

    const lade = (k) => { try { return JSON.parse(localStorage.getItem(k)) || { versuche: 0, beste: null }; } catch (e) { return { versuche: 0, beste: null }; } };
    const speichere = (k, s) => { try { localStorage.setItem(k, JSON.stringify(s)); } catch (e) {} };
    const stoppeUhr = () => { if (uhr) { clearInterval(uhr); uhr = null; } };

    const KURZ = 5; // die Selbstkontrolle: so viele Fragen
    function neueRunde(pruefung) {
      z = {
        pruefung: !!pruefung,
        fragen: mische(pool).slice(0, pruefung ? pool.length : Math.min(KURZ, pool.length)).map((f) => ({
          f,
          opt: f.typ === "wahl" ? mische(f.a.map((x, i) => ({ x, i }))) : null,
          rechts: f.typ === "zuordnung" ? mische(f.paare.map((p, i) => ({ x: p[1], i }))) : null
        })),
        nr: 0, antwort: null, richtig: [], fertig: false, zeit: pruefung ? zeit : 0, start: Date.now()
      };
      zeige();
    }

    function startSeite() {
      const s = lade(keyFuer(zeit));
      box.innerHTML = `
        <div class="tt-start">
          <p>${T(`<b>Die Selbstkontrolle:</b> ${Math.min(KURZ, pool.length)} zufällige Fragen, ohne Zeit und ohne Note. Nach jeder Antwort siehst du sofort, ob sie richtig war – und warum.`,
                 `<b>Самопроверка:</b> ${Math.min(KURZ, pool.length)} случайных вопросов, без времени и без оценки. После каждого ответа сразу видно, верно ли – и почему.`)}</p>
          <button type="button" class="tt-knopf" data-tt="kurz">▶ ${T("Selbstkontrolle starten", "Начать самопроверку")}</button>
          <details class="tt-pruefung"><summary>🎓 ${T(`die Prüfung mit Note (alle ${pool.length} Fragen)`, `экзамен с оценкой (все ${pool.length} вопросов)`)}</summary>
          <div class="tt-zeitwahl"><span>⏱ ${T("die Zeit pro Frage", "время на вопрос")}:</span>
            ${ZEITEN.map((w) => `<button type="button" class="tt-zeit ${w[0] === zeit ? "an" : ""}" data-zeit="${w[0]}">${T(w[1], w[2])}</button>`).join("")}
          </div>
          ${zeit ? `<p class="hint-text">${T("Rechenaufgaben und Zuordnungen bekommen doppelt so viel Zeit. Wenn die Zeit abläuft, zählt die Frage als falsch.",
                                          "На задачи с расчётом и сопоставление – вдвое больше времени. Если время вышло, вопрос считается неверным.")}</p>` : ""}
          ${s.beste != null ? `<p class="tt-bisher">🏆 ${T("Dein bestes Ergebnis", "Твой лучший результат")} (${T(ZEITEN.find((w) => w[0] === zeit)[1], ZEITEN.find((w) => w[0] === zeit)[2])}): <b>${s.beste} %</b> · ${T("die Note", "оценка")} ${note(s.beste)[1]} · ${T("Versuche", "попыток")}: ${s.versuche}${s.bestzeit ? ` · ⏱ ${s.bestzeit} s` : ""}</p>` : ""}
          <button type="button" class="tt-knopf tt-zweit" data-tt="los">🎓 ${T("Prüfung starten", "Начать экзамен")}</button>
          </details>
        </div>`;
    }

    function uhrStarten() {
      stoppeUhr();
      const q = z.fragen[z.nr];
      const gesamt = sekFuer(q.f, z.zeit);
      if (!gesamt || z.antwort) return;
      q.ende = q.ende || Date.now() + gesamt * 1000;
      const tick = () => {
        const rest = Math.max(0, Math.ceil((q.ende - Date.now()) / 1000));
        const el = box.querySelector(".tt-uhr"), bal = box.querySelector(".tt-uhrbalken div");
        if (el) { el.textContent = "⏱ " + rest + " s"; el.classList.toggle("knapp", rest <= 5); }
        if (bal) bal.style.width = Math.max(0, ((q.ende - Date.now()) / (gesamt * 1000)) * 100) + "%";
        if (rest <= 0) { stoppeUhr(); beantworte(null, false, true); }
      };
      tick();
      uhr = setInterval(tick, 250);
    }

    function frageSeite() {
      const q = z.fragen[z.nr], f = q.f, a = z.antwort;
      const fort = Math.round((z.nr / z.fragen.length) * 100);
      let html = `<div class="tt-kopf"><span>${T("Frage", "Вопрос")} ${z.nr + 1} ${T("von", "из")} ${z.fragen.length}</span>
                  ${z.zeit ? `<span class="tt-uhr"></span>` : ""}
                  <span>✔ ${z.richtig.filter(Boolean).length}</span></div>
                  <div class="tt-balken"><div style="width:${fort}%"></div></div>
                  ${z.zeit && !a ? `<div class="tt-uhrbalken"><div></div></div>` : ""}
                  <p class="tt-frage">${esc(L(f.f))}</p>`;
      if (f.typ === "wahl") {
        html += `<div class="tt-antworten">` + q.opt.map((o) => {
          let k = "";
          if (a) { if (o.i === f.r) k = "ok"; else if (o.i === a.wert) k = "falsch"; else k = "aus"; }
          return `<button type="button" class="tt-antwort ${k}" data-wahl="${o.i}" ${a ? "disabled" : ""}>${esc(L(o.x))}</button>`;
        }).join("") + `</div>`;
      } else if (f.typ === "rf") {
        html += `<div class="tt-antworten tt-zwei">` + [true, false].map((w) => {
          let k = "";
          if (a) { if (w === f.r) k = "ok"; else if (w === a.wert) k = "falsch"; else k = "aus"; }
          return `<button type="button" class="tt-antwort ${k}" data-rf="${w}" ${a ? "disabled" : ""}>${w ? "✔ " + T("richtig", "верно") : "✘ " + T("falsch", "неверно")}</button>`;
        }).join("") + `</div>`;
      } else if (f.typ === "zahl") {
        const k = a ? (a.ok ? "ok" : "falsch") : "";
        html += `<div class="tt-zahl ${k}">
            ${a ? "" : `<button type="button" class="tt-vz" data-tt="vz" title="${T("das Vorzeichen: plus/minus", "знак: плюс/минус")}">±</button>`}
            <input type="text" inputmode="decimal" autocomplete="off" data-zahl placeholder="${T("die Zahl", "число")}" value="${a && a.wert != null ? esc(zahlText(a.wert)) : ""}" ${a ? "disabled" : ""} />
            ${f.einh ? `<span class="tt-einh">${esc(f.einh)}</span>` : ""}
            ${a ? "" : `<button type="button" class="tt-knopf" data-tt="pruefen">${T("prüfen", "проверить")}</button>`}
          </div>
          ${a && !a.ok ? `<p class="tt-richtigwert">${T("Richtig ist", "Правильно")}: <b>${esc(zahlText(f.r))}${f.einh ? " " + esc(f.einh) : ""}</b></p>` : ""}
          ${a ? "" : `<p class="hint-text">${T("Komma oder Punkt – beides geht. Minus: der Knopf ±.", "Запятая или точка – всё равно. Минус: кнопка ±.")}</p>`}`;
      } else {
        html += `<div class="tt-zuord">` + f.paare.map((p, i) => {
          const gew = a && a.wert ? a.wert[i] : "";
          const k = a ? (gew !== "" && +gew === i ? "ok" : "falsch") : "";
          return `<div class="tt-zeile ${k}"><span>${esc(L(p[0]))}</span>
            <select data-zu="${i}" ${a ? "disabled" : ""}><option value="">– ${T("wählen", "выбрать")} –</option>
            ${q.rechts.map((r) => `<option value="${r.i}" ${String(gew) === String(r.i) ? "selected" : ""}>${esc(L(r.x))}</option>`).join("")}</select>
            ${a && !(gew !== "" && +gew === i) ? `<small>→ ${esc(L(p[1]))}</small>` : ""}</div>`;
        }).join("") + `</div>` + (a ? "" : `<button type="button" class="tt-knopf" data-tt="pruefen">${T("prüfen", "проверить")}</button>`);
      }
      if (a) {
        const titel = a.zeitAus ? "⏰ " + T("Die Zeit ist abgelaufen.", "Время вышло.") : a.ok ? "✔ " + T("Richtig!", "Верно!") : "✘ " + T("Leider falsch.", "К сожалению, неверно.");
        html += `<div class="tt-rueck ${a.ok ? "ok" : "falsch"}"><b>${titel}</b> ${esc(L(f.erk))}</div>
                 <button type="button" class="tt-knopf" data-tt="weiter">${z.nr + 1 < z.fragen.length ? T("weiter", "дальше") + " →" : T("zum Ergebnis", "к результату") + " 🏁"}</button>`;
      }
      box.innerHTML = html;
      if (!a) {
        uhrStarten();
        const inp = box.querySelector("input[data-zahl]");
        if (inp && !("ontouchstart" in window)) inp.focus({ preventScroll: true });
      }
    }

    function ergebnisSeite() {
      const n = z.fragen.length, r = z.richtig.filter(Boolean).length;
      if (!z.pruefung) { // die Selbstkontrolle – ohne Note
        const falschK = z.fragen.filter((q, i) => !z.richtig[i]);
        box.innerHTML = `
        <div class="tt-ergebnis"><div class="tt-prozent">${r} ${T("von", "из")} ${n}</div></div>
        ${falschK.length ? `<h4>${T("Das solltest du noch einmal nachlesen:", "Это стоит перечитать:")}</h4><ul class="et-list">` +
          falschK.map((q) => `<li>${esc(L(q.f.f))}<br><small>${q.f.typ === "zahl" ? `→ <b>${esc(zahlText(q.f.r))}${q.f.einh ? " " + esc(q.f.einh) : ""}</b>. ` : ""}${esc(L(q.f.erk))}</small>${q.f.ab ? ` <a href="${q.f.ab}">↑ ${T("in der Lektion nachlesen", "перечитать в уроке")}</a>` : ""}</li>`).join("") + `</ul>`
          : `<p class="tt-rueck ok">🎉 ${T("Alles richtig – sehr gut!", "Всё верно – отлично!")}</p>`}
        <button type="button" class="tt-knopf" data-tt="kurz">↻ ${T(`Noch einmal – ${n} neue Fragen`, `Ещё раз – ${n} новых вопросов`)}</button>
        <button type="button" class="tt-knopf tt-zweit" data-tt="anfang">🎓 ${T("zur Prüfung mit Note", "к экзамену с оценкой")}</button>`;
        return;
      }
      const p = Math.round((r / n) * 100), no = note(p);
      const s = lade(keyFuer(z.zeit));
      const falsch = z.fragen.filter((q, i) => !z.richtig[i]);
      const zw = ZEITEN.find((w) => w[0] === z.zeit);
      box.innerHTML = `
        <div class="tt-ergebnis">
          <div class="tt-prozent">${p} %</div>
          <div class="tt-note">${T("die Note", "оценка")} <b>${no[1]}</b> – ${T(no[2], no[3])}</div>
          <p>${r} ${T("von", "из")} ${n} ${T("richtig", "верно")}${z.rekord ? " · 🏆 " + T("neuer Rekord!", "новый рекорд!") : ""}</p>
          <p>⏱ ${T("die Zeit", "время")}: <b>${z.dauer} s</b> (${T(zw[1], zw[2])})${z.zeitAus ? ` · ⏰ ${T("abgelaufen", "время вышло")}: ${z.zeitAus}` : ""}</p>
          <p class="hint-text">${T("Bestes Ergebnis", "Лучший результат")}: ${s.beste} % · ${T("Versuche", "попыток")}: ${s.versuche}</p>
        </div>
        ${falsch.length ? `<h4>${T("Das solltest du noch einmal nachlesen:", "Это стоит перечитать:")}</h4><ul class="et-list">` +
          falsch.map((q) => `<li>${esc(L(q.f.f))}<br><small>${q.f.typ === "zahl" ? `→ <b>${esc(zahlText(q.f.r))}${q.f.einh ? " " + esc(q.f.einh) : ""}</b>. ` : ""}${esc(L(q.f.erk))}</small>${q.f.ab ? ` <a href="${q.f.ab}">↑ ${T("in der Lektion nachlesen", "перечитать в уроке")}</a>` : ""}</li>`).join("") + `</ul>`
          : `<p class="tt-rueck ok">🎉 ${T("Alles richtig – sehr gut!", "Всё верно – отлично!")}</p>`}
        <button type="button" class="tt-knopf" data-tt="los">↻ ${T("Noch einmal (neue Reihenfolge)", "Ещё раз (новый порядок)")}</button>
        <button type="button" class="tt-knopf tt-zweit" data-tt="anfang">⏱ ${T("andere Zeit wählen", "выбрать другое время")}</button>`;
    }

    function zeige() { stoppeUhr(); if (!z) startSeite(); else if (z.fertig) ergebnisSeite(); else frageSeite(); }

    function beantworte(wert, ok, zeitAus) {
      stoppeUhr();
      z.antwort = { wert, ok, zeitAus: !!zeitAus };
      z.richtig[z.nr] = ok;
      if (zeitAus) z.zeitAus = (z.zeitAus || 0) + 1;
      zeige();
    }

    function pruefeZahl() {
      const f = z.fragen[z.nr].f;
      const inp = box.querySelector("input[data-zahl]");
      const w = leseZahl(inp ? inp.value : "");
      if (w == null) { if (inp) { inp.classList.add("leer"); inp.focus(); } return; }
      const tol = f.tol != null ? f.tol : Math.max(Math.abs(f.r) * 0.01, 1e-9);
      beantworte(w, Math.abs(w - f.r) <= tol + 1e-9);
    }

    box.addEventListener("click", (ev) => {
      const b = ev.target.closest("button"); if (!b || b.disabled) return;
      if (b.dataset.zeit != null) { zeit = +b.dataset.zeit; try { localStorage.setItem(ZEIT_KEY, String(zeit)); } catch (e) {} zeige(); return; }
      if (b.dataset.tt === "los") { neueRunde(true); return; }
      if (b.dataset.tt === "kurz") { neueRunde(false); return; }
      if (b.dataset.tt === "vz") { const i = box.querySelector("input[data-zahl]"); if (i) { const v = i.value.trim(); i.value = /^[-−]/.test(v) ? v.replace(/^[-−]/, "") : "−" + v; i.focus(); } return; }
      if (b.dataset.tt === "anfang") { z = null; zeige(); return; }
      if (b.dataset.wahl != null) { const w = +b.dataset.wahl; beantworte(w, w === z.fragen[z.nr].f.r); return; }
      if (b.dataset.rf != null) { const w = b.dataset.rf === "true"; beantworte(w, w === z.fragen[z.nr].f.r); return; }
      if (b.dataset.tt === "pruefen") {
        if (z.fragen[z.nr].f.typ === "zahl") { pruefeZahl(); return; }
        const werte = [...box.querySelectorAll("select[data-zu]")].map((s) => s.value);
        if (werte.some((v) => v === "")) { alert(T("Bitte zuerst alle Zeilen zuordnen.", "Сначала сопоставь все строки.")); return; }
        beantworte(werte, werte.every((v, i) => +v === i)); return;
      }
      if (b.dataset.tt === "weiter") {
        z.antwort = null;
        if (z.nr + 1 < z.fragen.length) z.nr++;
        else {
          z.fertig = true;
          z.dauer = Math.round((Date.now() - z.start) / 1000);
          if (z.pruefung) {
          const p = Math.round((z.richtig.filter(Boolean).length / z.fragen.length) * 100);
          const k = keyFuer(z.zeit), s = lade(k);
          z.rekord = s.beste != null && p > s.beste;
          s.versuche++;
          if (s.beste == null || p > s.beste || (p === s.beste && (!s.bestzeit || z.dauer < s.bestzeit))) s.bestzeit = z.dauer;
          s.beste = s.beste == null ? p : Math.max(s.beste, p); s.letzte = p;
          speichere(k, s);
          }
        }
        zeige();
        box.scrollIntoView({ block: "nearest" });
      }
    });
    box.addEventListener("keydown", (ev) => {
      if (ev.key !== "Enter" || !z || z.fertig) return;
      if (ev.target.matches("input[data-zahl]") && !z.antwort) { ev.preventDefault(); pruefeZahl(); }
    });
    document.addEventListener("keydown", (ev) => {
      if (ev.key === "Enter" && z && z.antwort && !z.fertig && box.querySelector('[data-tt="weiter"]') && document.activeElement && !document.activeElement.matches("input,textarea,select")) {
        const r = box.getBoundingClientRect(); if (r.bottom > 0 && r.top < innerHeight) { ev.preventDefault(); box.querySelector('[data-tt="weiter"]').click(); }
      }
    });
    document.addEventListener("q-sprache", () => { if (!z || z.fertig || z.antwort) zeige(); });
    zeige();
  }

  function init() { document.querySelectorAll(".et-test[data-modul]").forEach(starte); }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init); else init();
})();
