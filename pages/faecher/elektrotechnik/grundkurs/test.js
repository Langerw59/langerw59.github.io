// ============================================================
// Der Test – gemeinsame Test-Maschine für alle Module des Grundkurses
// 2026-12-10 · angelegt mit Claude
// DE: Im Modul steht nur:  <div class="et-test" data-modul="1"></div>
//     Die Fragen kommen aus fragenpool.js. Ergebnis in Prozent + die Note (1–6, IHK-Schlüssel).
//     Bestes Ergebnis und Zahl der Versuche werden im Browser gespeichert (pro Gerät).
// RU: Общая программа теста для всех модулей. Вопросы – из fragenpool.js.
// ============================================================
(function () {
  const istRu = () => (window.QSprache ? QSprache.get() === "ru" : document.documentElement.getAttribute("data-erkl") === "ru");
  const T = (de, ru) => (istRu() ? ru : de);
  const L = (o) => (o == null ? "" : typeof o === "string" ? o : istRu() && o.ru ? o.ru : o.de);
  const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const mische = (a) => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };

  // die Note nach dem IHK-Schlüssel (Prozent → Note)
  const NOTEN = [
    [92, 1, "sehr gut", "отлично"], [81, 2, "gut", "хорошо"], [67, 3, "befriedigend", "удовлетворительно"],
    [50, 4, "ausreichend", "достаточно"], [30, 5, "mangelhaft", "неудовлетворительно"], [0, 6, "ungenügend", "плохо"]
  ];
  const note = (p) => NOTEN.find((n) => p >= n[0]);

  function starte(box) {
    const modul = box.dataset.modul; // 2026-12-10: auch "v1" usw. (Vertiefung)
    const key = "Q_ET_TEST_M" + modul;
    const pool = (window.ET_FRAGENPOOL || []).filter((f) => String(f.modul) === modul);
    let z = null; // der Zustand der Runde

    const lade = () => { try { return JSON.parse(localStorage.getItem(key)) || { versuche: 0, beste: null }; } catch (e) { return { versuche: 0, beste: null }; } };
    const speichere = (s) => { try { localStorage.setItem(key, JSON.stringify(s)); } catch (e) {} };

    function neueRunde() {
      z = {
        fragen: mische(pool).map((f) => ({
          f,
          opt: f.typ === "wahl" ? mische(f.a.map((x, i) => ({ x, i }))) : null,
          rechts: f.typ === "zuordnung" ? mische(f.paare.map((p, i) => ({ x: p[1], i }))) : null
        })),
        nr: 0, antwort: null, richtig: [], fertig: false
      };
      zeige();
    }

    function startSeite() {
      const s = lade();
      box.innerHTML = `
        <div class="tt-start">
          <p>${T(`<b>${pool.length} Fragen</b> zu diesem Modul. Nach jeder Antwort siehst du sofort, ob sie richtig war. Am Ende: das Ergebnis in Prozent und die Note.`,
                 `<b>${pool.length} вопросов</b> по этому модулю. После каждого ответа сразу видно, верно ли. В конце – результат в процентах и оценка (die Note).`)}</p>
          ${s.beste != null ? `<p class="tt-bisher">🏆 ${T("Dein bestes Ergebnis", "Твой лучший результат")}: <b>${s.beste} %</b> · ${T("die Note", "оценка")} ${note(s.beste)[1]} · ${T("Versuche", "попыток")}: ${s.versuche}</p>` : ""}
          <button type="button" class="tt-knopf" data-tt="los">▶ ${T("Test starten", "Начать тест")}</button>
        </div>`;
    }

    function frageSeite() {
      const q = z.fragen[z.nr], f = q.f, a = z.antwort;
      const fort = Math.round((z.nr / z.fragen.length) * 100);
      let html = `<div class="tt-kopf"><span>${T("Frage", "Вопрос")} ${z.nr + 1} ${T("von", "из")} ${z.fragen.length}</span>
                  <span>✔ ${z.richtig.filter(Boolean).length}</span></div>
                  <div class="tt-balken"><div style="width:${fort}%"></div></div>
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
      } else {
        html += `<div class="tt-zuord">` + f.paare.map((p, i) => {
          const gew = a ? a.wert[i] : "";
          const k = a ? (+gew === i ? "ok" : "falsch") : "";
          return `<div class="tt-zeile ${k}"><span>${esc(L(p[0]))}</span>
            <select data-zu="${i}" ${a ? "disabled" : ""}><option value="">– ${T("wählen", "выбрать")} –</option>
            ${q.rechts.map((r) => `<option value="${r.i}" ${String(gew) === String(r.i) ? "selected" : ""}>${esc(L(r.x))}</option>`).join("")}</select>
            ${a && +gew !== i ? `<small>→ ${esc(L(p[1]))}</small>` : ""}</div>`;
        }).join("") + `</div>` + (a ? "" : `<button type="button" class="tt-knopf" data-tt="pruefen">${T("prüfen", "проверить")}</button>`);
      }
      if (a) {
        html += `<div class="tt-rueck ${a.ok ? "ok" : "falsch"}"><b>${a.ok ? "✔ " + T("Richtig!", "Верно!") : "✘ " + T("Leider falsch.", "К сожалению, неверно.")}</b> ${esc(L(f.erk))}</div>
                 <button type="button" class="tt-knopf" data-tt="weiter">${z.nr + 1 < z.fragen.length ? T("weiter", "дальше") + " →" : T("zum Ergebnis", "к результату") + " 🏁"}</button>`;
      }
      box.innerHTML = html;
    }

    function ergebnisSeite() {
      const n = z.fragen.length, r = z.richtig.filter(Boolean).length;
      const p = Math.round((r / n) * 100), no = note(p);
      const s = lade();
      const falsch = z.fragen.filter((q, i) => !z.richtig[i]);
      box.innerHTML = `
        <div class="tt-ergebnis">
          <div class="tt-prozent">${p} %</div>
          <div class="tt-note">${T("die Note", "оценка")} <b>${no[1]}</b> – ${T(no[2], no[3])}</div>
          <p>${r} ${T("von", "из")} ${n} ${T("richtig", "верно")}${z.rekord ? " · 🏆 " + T("neuer Rekord!", "новый рекорд!") : ""}</p>
          <p class="hint-text">${T("Bestes Ergebnis", "Лучший результат")}: ${s.beste} % · ${T("Versuche", "попыток")}: ${s.versuche}</p>
        </div>
        ${falsch.length ? `<h4>${T("Das solltest du noch einmal nachlesen:", "Это стоит перечитать:")}</h4><ul class="et-list">` +
          falsch.map((q) => `<li>${esc(L(q.f.f))}<br><small>${esc(L(q.f.erk))}</small>${q.f.ab ? ` <a href="${q.f.ab}">↑ ${T("im Modul nachlesen", "перечитать в модуле")}</a>` : ""}</li>`).join("") + `</ul>`
          : `<p class="tt-rueck ok">🎉 ${T("Alles richtig – sehr gut!", "Всё верно – отлично!")}</p>`}
        <button type="button" class="tt-knopf" data-tt="los">↻ ${T("Noch einmal (neue Reihenfolge)", "Ещё раз (новый порядок)")}</button>`;
    }

    function zeige() { if (!z) startSeite(); else if (z.fertig) ergebnisSeite(); else frageSeite(); }

    function beantworte(wert, ok) { z.antwort = { wert, ok }; z.richtig[z.nr] = ok; zeige(); }

    box.addEventListener("click", (ev) => {
      const b = ev.target.closest("button"); if (!b || b.disabled) return;
      if (b.dataset.tt === "los") { neueRunde(); return; }
      if (b.dataset.wahl != null) { const w = +b.dataset.wahl; beantworte(w, w === z.fragen[z.nr].f.r); return; }
      if (b.dataset.rf != null) { const w = b.dataset.rf === "true"; beantworte(w, w === z.fragen[z.nr].f.r); return; }
      if (b.dataset.tt === "pruefen") {
        const werte = [...box.querySelectorAll("select[data-zu]")].map((s) => s.value);
        if (werte.some((v) => v === "")) { alert(T("Bitte zuerst alle Zeilen zuordnen.", "Сначала сопоставь все строки.")); return; }
        beantworte(werte, werte.every((v, i) => +v === i)); return;
      }
      if (b.dataset.tt === "weiter") {
        z.antwort = null;
        if (z.nr + 1 < z.fragen.length) z.nr++;
        else {
          z.fertig = true;
          const p = Math.round((z.richtig.filter(Boolean).length / z.fragen.length) * 100);
          const s = lade(); z.rekord = s.beste != null && p > s.beste; s.versuche++; s.beste = s.beste == null ? p : Math.max(s.beste, p); s.letzte = p; speichere(s);
        }
        zeige();
        box.scrollIntoView({ block: "nearest" });
      }
    });
    document.addEventListener("q-sprache", zeige);
    zeige();
  }

  function init() { document.querySelectorAll(".et-test[data-modul]").forEach(starte); }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init); else init();
})();
