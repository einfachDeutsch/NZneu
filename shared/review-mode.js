/* Zwei Lernmodi für die v2 Digital Edition:
   - "Lernen": die bekannte Buchansicht (Aufgabe für Aufgabe, Audio, Video, Unterrichtsnotizen).
   - "Wiederholen": kompakte Kapitel-Wiederholung vor dem nächsten Kapitel
     (Lernziele, Grammatik, Redemittel, Wortschatz, Lehrer-Tipps, Kapiteltest).
   Alle Inhalte kommen aus den Kapiteldaten (window.BOOK_CHAPTER_DATA / BookStudioHost.DATA)
   und den Unterrichtsnotizen (window.TEACHER_NOTES). Arabisch nur nach Klick auf AR. */
(() => {
  "use strict";

  const SECTIONS = [
    { id: "ziele", label: "Lernziele" },
    { id: "grammatik", label: "Grammatik" },
    { id: "redemittel", label: "Redemittel" },
    { id: "wortschatz", label: "Wortschatz" },
    { id: "karten", label: "Karteikarten", when: () => Boolean(window.Karteikarten?.has(chapterNr())) },
    { id: "tipps", label: "Lehrer-Tipps" },
    { id: "test", label: "Abschlusstest" }
  ];
  const CANDO_LEVELS = [
    { lv: 3, label: "sicher" },
    { lv: 1, label: "geht so" },
    { lv: 0, label: "noch nicht" }
  ];

  let host = null;
  let D = null;
  let root = null;
  let rv = null; // persisted review state
  let storeKey = "";

  const esc = s => String(s ?? "").replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const fmt = s => esc(s).replace(/\*\*(.+?)\*\*/g, "<b>$1</b>");
  const chapterNr = () => D?.config?.nr || 4;

  function loadRv() {
    let v = {};
    try { v = JSON.parse(localStorage.getItem(storeKey) || "{}") || {}; } catch { v = {}; }
    return Object.assign({ mode: "study", section: "ziele", thema: "ALL", filter: "ALL", cover: "none", weak: {}, testBest: null, testRun: null }, v);
  }
  // Test result and "noch üben" are synced (cloud_sync.js); what is open here is not.
  const results = () => JSON.stringify([rv.weak, rv.testBest]);
  let savedResults = "";
  function saveRv() {
    const changed = results() !== savedResults;
    if (changed) { rv._updatedAt = Date.now(); savedResults = results(); }
    try { localStorage.setItem(storeKey, JSON.stringify(rv)); } catch { /* ignore */ }
    if (changed) window.NetzwerkCloud?.notifyLocalSave?.();
  }

  const st = () => host.getState();
  const arOn = () => Boolean(host.isArabicShown && host.isArabicShown());

  // The next step in the course: after every third chapter comes the Plattform (order in today.js).
  const nextUnit = () => window.NetzwerkToday?.nextUnit(chapterNr()) || null;
  const nextName = () => nextUnit()?.name || D.config.nextGoal || "das nächste Kapitel";
  const nextLink = cls => nextUnit() ? `<a class="${cls}" href="${nextUnit().href}?modus=lernen">Weiter zu ${esc(nextUnit().name)} →</a>` : "";

  // Wrong test answer: the rule and exercises for it (grammar-links.js)
  const ruleBtn = q => { const r = window.GrammarLinks?.ruleOfQuestion(q); return r ? `<button type="button" class="rv-booklink is-rule" data-rv-rule="${esc(r)}">Regel ansehen</button>` : ""; };

  function badge(tid) {
    const t = D.tasksById[tid] || D.referenceTasks?.[tid];
    return t?.badge ? String(t.badge).split("·")[0].trim() : tid;
  }
  function bookLinks(tids, max = 4) {
    const list = [...new Set(tids)].filter(t => D.tasksById[t] || D.referenceTasks?.[t]).slice(0, max);
    if (!list.length) return "";
    return `<div class="rv-booklinks"><span>Im Buch:</span>${list.map(t => `<button type="button" class="rv-booklink" data-rv-goto="${esc(t)}">${esc(badge(t))} ›</button>`).join("")}</div>`;
  }
  const tasksWith = (key, id) => D.allTasks.filter(t => t[key] === id).map(t => t.id);

  // ---------- Progress ("Bereit für das nächste Kapitel?") ----------
  function readiness() {
    const s = st();
    const goals = D.config.canDoItems || [];
    const goalsSure = goals.filter(g => s.canDo["rv_" + g.id] === 3).length;
    const words = D.vocabData.length;
    const known = D.vocabData.filter(w => s.knownWords[w.id]).length;
    const m = /(\d+)\s*\/\s*(\d+)/.exec(document.getElementById("progressText")?.textContent || "");
    const solved = m ? Number(m[1]) : 0;
    const total = m ? Number(m[2]) : D.allTasks.length;
    const parts = [goals.length ? goalsSure / goals.length : 0, words ? known / words : 0, total ? solved / total : 0, testPart()];
    const pct = Math.round(parts.reduce((a, b) => a + b, 0) / parts.length * 100);
    return { goalsSure, goals: goals.length, known, words, solved, total, pct };
  }

  function navHtml() {
    const r = readiness();
    const counts = {
      ziele: `${r.goalsSure}/${r.goals}`,
      grammatik: Object.keys(D.grammarCards || {}).length,
      redemittel: Object.keys(D.redemittelCards || {}).length,
      wortschatz: `${r.known}/${r.words}`,
      karten: kartenLabel(),
      tipps: tipBlocks().length,
      test: testLabel()
    };
    return `<nav class="rv-nav" aria-label="Wiederholung">
      ${SECTIONS.filter(s => !s.when || s.when()).map(s => `<button type="button" class="rv-nav-btn ${rv.section === s.id ? "is-on" : ""}" data-rv-sec="${s.id}"><span>${s.label}</span><small>${esc(counts[s.id])}</small></button>`).join("")}
      <div class="rv-ready">
        <b>Bereit für ${esc(nextName())}?</b>
        <div class="rv-ready-bar"><i style="width:${r.pct}%"></i></div>
        <div class="rv-ready-rows">
          <span>Lernziele sicher</span><span>${r.goalsSure} / ${r.goals}</span>
          <span>Wörter gewusst</span><span>${r.known} / ${r.words}</span>
          <span>Aufgaben gelöst</span><span>${r.solved} / ${r.total}</span>
          <span>Abschlusstest</span><span>${esc(testLabel())}</span>
        </div>
        ${nextLink(`rv-next ${rv.testBest >= passPct() ? "is-ready" : ""}`)}
      </div>
    </nav>`;
  }

  // ---------- Sections ----------
  function zieleHtml() {
    const s = st();
    return `<h2 class="rv-h">Kann ich das schon?</h2>
      <p class="rv-sub">Schätzen Sie sich ehrlich ein. Was noch nicht sitzt, können Sie direkt im Buch wiederholen.</p>
      <div class="rv-card rv-goals">${(D.config.canDoItems || []).map(g => {
        const cur = s.canDo["rv_" + g.id] ?? -1;
        return `<div class="rv-goal"><p>${esc(g.txt)}</p><div class="rv-seg">${CANDO_LEVELS.map(c =>
          `<button type="button" class="rv-seg-btn lv-${c.lv} ${cur === c.lv ? "is-on" : ""}" data-rv-cando="${esc(g.id)}" data-lv="${c.lv}" aria-pressed="${cur === c.lv}">${c.label}</button>`).join("")}</div></div>`;
      }).join("")}</div>`;
  }

  function grammatikHtml() {
    const cards = Object.values(D.grammarCards || {});
    return `<h2 class="rv-h">Grammatik auf einen Blick</h2>
      <p class="rv-sub">Die Regeln des Kapitels. Tippen Sie auf einen Beispielsatz, um ihn zu hören.</p>
      ${cards.map(g => `<section class="rv-card">
        <h3>${esc(g.title)}</h3><div class="rv-card-sub">${esc(g.subtitle || "")}</div>
        <div class="rv-table-wrap"><table class="rv-table"><thead><tr>${(g.headers || []).map(h => `<th scope="col">${esc(h)}</th>`).join("")}</tr></thead><tbody>
          ${(g.rows || []).map(r => `<tr>${r.map((c, i) => i === 0 ? `<td class="rv-td-key">${esc(c)}</td>` : `<td><button type="button" class="rv-say" data-rv-say="${esc(c)}">${esc(c)}</button></td>`).join("")}</tr>`).join("")}
        </tbody></table></div>
        ${(g.notes || []).map(n => `<div class="rv-merke"><b>Merke:</b> ${esc(n)}</div>`).join("")}
        ${(g.anhang || []).length ? `<details style="margin-top:10px;">
          <summary style="cursor:pointer;font-weight:700;">📖 Im Buch: Grammatikübersicht (Anhang S. ${g.anhang.map(a => a.page).join(", ")})</summary>
          ${g.anhang.map(a => `<img loading="lazy" decoding="async" src="${esc(a.img)}" alt="Kursbuch Anhang S. ${a.page}" style="display:block;width:100%;margin-top:8px;border-radius:6px;">`).join("")}
        </details>` : ""}
        ${bookLinks(tasksWith("grammarId", g.id))}
      </section>`).join("")}`;
  }

  function redemittelHtml() {
    const hide = rv.cover === "rm";
    return `<h2 class="rv-h">Redemittel</h2>
      <p class="rv-sub">${hide ? "Verdeckt: erst selbst sagen, dann antippen zum Aufdecken und Hören." : "Antippen zum Hören. Mit „Verdecken“ testen Sie sich selbst."}</p>
      <div class="rv-tools"><button type="button" class="rv-chip ${hide ? "is-on" : ""}" data-rv-cover="rm" aria-pressed="${hide}">Verdecken</button></div>
      ${Object.values(D.redemittelCards || {}).map(r => `<section class="rv-card">
        <h3>${esc(r.title)}</h3>
        ${(r.groups || []).map(g => `<div class="rv-rm-group"><h4>${esc(g.h)}</h4><ul class="rv-rm">${(g.list || []).map(x =>
          `<li><button type="button" class="rv-say ${hide ? "is-covered" : ""}" data-rv-say="${esc(x)}" data-rv-reveal="1">${esc(x)}</button></li>`).join("")}</ul></div>`).join("")}
        ${bookLinks(tasksWith("redemittelId", r.id))}
      </section>`).join("")}`;
  }

  function themen() {
    return [...new Set(D.vocabData.map(w => w.thema))];
  }

  function artClass(de) {
    const a = /^(der|die|das)\s/.exec(de);
    return a ? "is-" + a[1] : "";
  }

  function wortschatzHtml() {
    const s = st();
    let words = D.vocabData;
    if (rv.thema !== "ALL") words = words.filter(w => w.thema === rv.thema);
    if (rv.filter === "WEAK") words = words.filter(w => rv.weak[w.id]);
    if (rv.filter === "OPEN") words = words.filter(w => !s.knownWords[w.id]);
    const ar = arOn();
    const cov = rv.cover;
    const filters = [["ALL", "Alle"], ["OPEN", "Noch nicht gewusst"], ["WEAK", `Noch üben (${Object.keys(rv.weak).length})`]];
    return `<h2 class="rv-h">Wortschatz</h2>
      <p class="rv-sub">Antippen zum Aufdecken und Hören, dann einordnen: „kann ich“ oder „noch üben“.</p>
      <div class="rv-tools">
        <button type="button" class="rv-chip ${rv.thema === "ALL" ? "is-on" : ""}" data-rv-thema="ALL">Alle Themen</button>
        ${themen().map(t => `<button type="button" class="rv-chip ${rv.thema === t ? "is-on" : ""}" data-rv-thema="${esc(t)}">${esc(t)}</button>`).join("")}
      </div>
      <div class="rv-tools">
        ${filters.map(([k, l]) => `<button type="button" class="rv-chip ${rv.filter === k ? "is-on" : ""}" data-rv-filter="${k}">${esc(l)}</button>`).join("")}
        <span class="rv-tools-gap"></span>
        <button type="button" class="rv-chip ${cov === "de" ? "is-on" : ""}" data-rv-cover="de" aria-pressed="${cov === "de"}">Deutsch verdecken</button>
        <button type="button" class="rv-chip ${cov === "en" ? "is-on" : ""}" data-rv-cover="en" aria-pressed="${cov === "en"}">Englisch verdecken</button>
        <button type="button" class="rv-chip al-ar-toggle ${ar ? "is-on" : ""}" data-rv-ar="1" title="Arabische Übersetzung ein-/ausblenden" aria-pressed="${ar}">AR</button>
      </div>
      ${words.length ? `<div class="rv-words">${words.map(w => {
        const known = Boolean(s.knownWords[w.id]);
        const weak = Boolean(rv.weak[w.id]);
        return `<div class="rv-word ${known ? "is-known" : ""} ${weak ? "is-weak" : ""}">
          <button type="button" class="rv-word-main" data-rv-word="${esc(w.id)}">
            <span class="rv-de ${artClass(w.de)} ${cov === "de" ? "is-covered" : ""}">${esc(w.de)}</span>
            <span class="rv-en ${cov === "en" ? "is-covered" : ""}">${esc(w.en)}</span>
            ${ar && w.ar ? `<span class="rv-ar" dir="rtl" lang="ar">${esc(w.ar)}</span>` : ""}
            ${w.ex ? `<span class="rv-ex ${cov === "de" ? "is-covered" : ""}">${esc(w.ex)}</span>` : ""}
          </button>
          <div class="rv-word-act">
            <button type="button" class="rv-mini ${known ? "is-on" : ""}" data-rv-known="${esc(w.id)}" aria-pressed="${known}">kann ich</button>
            <button type="button" class="rv-mini is-weakbtn ${weak ? "is-on" : ""}" data-rv-weak="${esc(w.id)}" aria-pressed="${weak}">noch üben</button>
          </div>
        </div>`;
      }).join("")}</div>` : `<div class="rv-empty">Keine Wörter in dieser Auswahl.</div>`}`;
  }

  // Teacher-note highlights: rules, tables and "Merke" tips, not the full lesson notes.
  function tipBlocks() {
    const n = (window.TEACHER_NOTES || {})["kap" + chapterNr()];
    return (n?.blocks || []).filter(b => b.kind === "rule" || b.kind === "table" || b.tip);
  }

  function tippsHtml() {
    const n = (window.TEACHER_NOTES || {})["kap" + chapterNr()];
    const blocks = tipBlocks();
    if (!blocks.length) return `<h2 class="rv-h">Lehrer-Tipps</h2><div class="rv-empty">Für dieses Kapitel gibt es noch keine Unterrichtsnotizen.</div>`;
    const mods = [...new Set(blocks.map(b => b.module || ""))];
    return `<h2 class="rv-h">Lehrer-Tipps</h2>
      <p class="rv-sub">Regeln, Tabellen und Merksätze aus den Unterrichtsnotizen${n.teacher ? ` von ${esc(n.teacher)}` : ""}.</p>
      ${mods.map(m => `${m ? `<h3 class="rv-mod">${esc(m)}</h3>` : ""}${blocks.filter(b => (b.module || "") === m).map(b => `<section class="rv-card">
        <div class="rv-kind">${b.kind === "table" ? "Tabelle" : b.kind === "rule" ? "Regel" : "Merke"}</div>
        <h3>${esc(b.title)}</h3>
        ${b.kind === "rule" && b.text ? `<div class="rv-merke">${fmt(b.text)}</div>` : ""}
        ${b.table ? `<div class="rv-table-wrap"><table class="rv-table"><thead><tr>${b.table.head.map(h => `<th scope="col">${esc(h)}</th>`).join("")}</tr></thead><tbody>${b.table.rows.map(r => `<tr>${r.map(c => `<td>${fmt(c)}</td>`).join("")}</tr>`).join("")}</tbody></table></div>` : ""}
        ${b.kind === "rule" && Array.isArray(b.lines) ? `<ul class="rv-lines">${b.lines.map(l => `<li>${fmt(l)}</li>`).join("")}</ul>` : ""}
        ${b.tip ? `<div class="rv-tip">${fmt(b.tip)}</div>` : ""}
        ${(b.tasks || []).length ? `<div class="rv-booklinks"><button type="button" class="rv-booklink" data-rv-notes="${esc(b.tasks[0])}">Ganze Notiz im Buch ›</button>${(b.tasks || []).slice(0, 3).map(t => D.tasksById[t] ? `<button type="button" class="rv-booklink" data-rv-goto="${esc(t)}">${esc(badge(t))} ›</button>` : "").join("")}</div>` : ""}
      </section>`).join("")}`).join("")}`;
  }

  // ---------- Abschlusstest ----------
  const testBank = () => (window.CHAPTER_TESTS || {})["kap" + chapterNr()] || null;
  const passPct = () => testBank()?.passPct || 80;
  function testPart() { return rv.testBest == null ? 0 : rv.testBest >= passPct() ? 1 : rv.testBest / 100; }
  function testLabel() { return rv.testBest == null ? "offen" : `${rv.testBest} %`; }

  function shuffle(a) {
    const r = a.slice();
    for (let i = r.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [r[i], r[j]] = [r[j], r[i]]; }
    return r;
  }
  // "4c" → kb_4c; if the book task is combined (kb_4b_c, kb_9a_b), find the KB task of that number that includes the letter.
  const vocabTask = w => {
    if (D.tasksById["kb_" + w.aufgabe]) return "kb_" + w.aufgabe;
    if (D.tasksById["ub_" + w.aufgabe]) return "ub_" + w.aufgabe;
    const m = String(w.aufgabe || "").match(/^(\d+)([a-z]?)$/);
    if (!m) return "";
    const hit = Object.keys(D.tasksById).find(id => {
      const p = id.match(/^kb_(\d+)([a-z](?:_[a-z])*)?$/);
      return p && p[1] === m[1] && (!m[2] || (p[2] || "").split("_").includes(m[2]));
    });
    return hit || "";
  };

  // Vocabulary questions are built from the chapter word list: article (der/die/das) and meaning.
  function vocabQuestions(n) {
    const nouns = shuffle(D.vocabData.filter(w => /^(der|die|das) /.test(w.de)));
    const others = shuffle(D.vocabData.filter(w => w.en));
    const out = [];
    const nArt = Math.ceil(n / 2);
    nouns.slice(0, nArt).forEach(w => {
      const [art, ...rest] = w.de.split(",")[0].split(" ");
      out.push({ id: "va_" + w.id, cat: "Wortschatz", q: `___ ${rest.join(" ")}`, correct: art, opts: shuffle(["der", "die", "das"]), exp: `${w.de} – ${w.en}`, task: vocabTask(w), word: w.id, fixedOrder: true });
    });
    others.filter(w => !out.some(q => q.word === w.id)).slice(0, n - out.length).forEach(w => {
      const wrong = shuffle(others.filter(x => x.id !== w.id && x.en !== w.en)).slice(0, 2).map(x => x.en);
      out.push({ id: "vm_" + w.id, cat: "Wortschatz", q: `Was bedeutet „${w.de.split(",")[0]}“?`, correct: w.en, opts: shuffle([w.en, ...wrong]), exp: w.ex || "", task: vocabTask(w), word: w.id });
    });
    return out;
  }

  function newRun() {
    const bank = testBank();
    const fixed = shuffle(bank.questions).slice(0, bank.pick || 14).map(q => ({ id: q.id, cat: q.cat, q: q.q, correct: q.opts[0], opts: shuffle(q.opts), exp: q.exp || "", task: q.task || "" }));
    const qs = shuffle([...fixed, ...vocabQuestions(bank.vocab || 6)]);
    // fixed article order der/die/das reads better
    qs.forEach(q => { if (q.fixedOrder) q.opts = ["der", "die", "das"]; });
    rv.testRun = { qs, i: 0, picked: [] };
    saveRv();
  }

  function testHtml() {
    const bank = testBank();
    const run = rv.testRun;
    const online = D.onlineExercises || [];
    const onlineCard = online.length ? `<section class="rv-card">
        <h3>Online-Übungen zum Kapitel</h3>
        <ul class="rv-online">${online.map(o => `<li><span><b>${esc(o.nr)}.</b> ${esc(o.title)}</span>${o.taskId && D.tasksById[o.taskId] ? `<button type="button" class="rv-booklink" data-rv-goto="${esc(o.taskId)}">${esc(o.kbRef || badge(o.taskId))} ›</button>` : ""}</li>`).join("")}</ul>
      </section>` : "";
    if (!bank) return `<h2 class="rv-h">Abschlusstest</h2><div class="rv-empty">Für dieses Kapitel gibt es noch keinen Test.</div>${onlineCard}`;
    const total = (bank.pick || 14) + (bank.vocab || 6);

    if (!run) {
      return `<h2 class="rv-h">${esc(bank.title)}</h2>
        <p class="rv-sub">${total} gemischte Fragen aus Grammatik, Redemitteln, Landeskunde und Wortschatz. Jeder Durchgang ist neu gemischt. Bestanden ab ${passPct()} %.</p>
        <section class="rv-card rv-test-start">
          ${rv.testBest != null ? `<p>Bestes Ergebnis bisher: <b>${rv.testBest} %</b> ${rv.testBest >= passPct() ? "· bestanden" : ""}</p>` : `<p class="rv-muted">Noch kein Durchgang.</p>`}
          <button type="button" class="rv-cta" data-rv-test="start">${rv.testBest >= passPct() ? "Test wiederholen" : "Test starten"}</button>
          ${rv.testBest >= passPct() ? nextLink("rv-cta") : ""}
          <p class="rv-muted rv-small">Falsche Wortschatzfragen kommen automatisch zu „noch üben“.</p>
        </section>${onlineCard}`;
    }

    const n = run.qs.length;
    if (run.i >= n) {
      const right = run.picked.filter((p, k) => p === run.qs[k].correct).length;
      const pct = Math.round(right / n * 100);
      const wrong = run.qs.map((q, k) => ({ q, p: run.picked[k] })).filter(x => x.p !== x.q.correct);
      const passed = pct >= passPct();
      return `<h2 class="rv-h">Ergebnis: ${right} von ${n} richtig</h2>
        <section class="rv-card rv-result ${passed ? "is-pass" : "is-fail"}">
          <div class="rv-score">${pct} %</div>
          <p>${passed ? `Bestanden! Sie sind bereit für ${esc(nextName())}.` : `Noch nicht bestanden (ab ${passPct()} %). Wiederholen Sie die Fehler unten und versuchen Sie es noch einmal.`}</p>
          ${passed ? nextLink("rv-cta") : ""}
          <button type="button" class="${passed && nextUnit() ? "rv-chip" : "rv-cta"}" data-rv-test="start">Neuer Durchgang</button>
          <button type="button" class="rv-chip" data-rv-test="close">Zur Übersicht</button>
        </section>
        ${wrong.length ? `<h3 class="rv-mod">Ihre Fehler (${wrong.length})</h3>${wrong.map(({ q, p }) => `<section class="rv-card rv-wrong">
          <div class="rv-kind">${esc(q.cat)}</div>
          <h3>${esc(q.q)}</h3>
          <p>Ihre Antwort: <s>${esc(p)}</s> · Richtig: <b>${esc(q.correct)}</b></p>
          ${q.exp ? `<div class="rv-tip">${esc(q.exp)}</div>` : ""}
          ${q.task && (D.tasksById[q.task] || D.referenceTasks?.[q.task]) ? bookLinks([q.task]).replace("</div>", `${ruleBtn(q)}</div>`) : ""}
        </section>`).join("")}` : ""}`;
    }

    const q = run.qs[run.i];
    const picked = run.picked[run.i];
    const answered = picked !== undefined;
    return `<div class="rv-test-top"><span>Frage ${run.i + 1} / ${n}</span><span class="rv-kind">${esc(q.cat)}</span><button type="button" class="rv-booklink" data-rv-test="close">Abbrechen</button></div>
      <div class="rv-ready-bar"><i style="width:${Math.round(run.i / n * 100)}%"></i></div>
      <section class="rv-card rv-question">
        <h3 class="rv-q">${esc(q.q)}</h3>
        <div class="rv-opts">${q.opts.map((o, k) => {
          const cls = !answered ? "" : o === q.correct ? "is-right" : o === picked ? "is-wrong" : "is-dim";
          return `<button type="button" class="rv-opt ${cls}" data-rv-answer="${k}" ${answered ? "disabled" : ""}><span class="rv-opt-k">${k + 1}</span>${esc(o)}</button>`;
        }).join("")}</div>
        ${answered ? `<div class="${picked === q.correct ? "rv-tip" : "rv-merke"}"><b>${picked === q.correct ? "Richtig!" : "Leider falsch."}</b> ${esc(q.exp)}</div>
          <div class="rv-test-next">${picked !== q.correct && q.task && (D.tasksById[q.task] || D.referenceTasks?.[q.task]) ? `<span class="rv-muted rv-small">Nachlernen: ${esc(badge(q.task))} ${ruleBtn(q)}</span>` : "<span></span>"}<button type="button" class="rv-cta" data-rv-test="next">${run.i + 1 < n ? "Weiter" : "Ergebnis anzeigen"}</button></div>` : ""}
      </section>`;
  }

  function answer(k) {
    const run = rv.testRun;
    if (!run || run.i >= run.qs.length || run.picked[run.i] !== undefined) return;
    const q = run.qs[run.i];
    run.picked[run.i] = q.opts[k];
    if (q.opts[k] !== q.correct && q.word) { rv.weak[q.word] = true; const s = st(); if (s.knownWords[q.word]) { delete s.knownWords[q.word]; host.saveState(); } }
    saveRv(); root._keepScroll = true; render();
  }

  function nextQuestion() {
    const run = rv.testRun;
    if (!run) return;
    run.i += 1;
    if (run.i >= run.qs.length) {
      const right = run.picked.filter((p, k) => p === run.qs[k].correct).length;
      const pct = Math.round(right / run.qs.length * 100);
      rv.testBest = Math.max(rv.testBest ?? 0, pct);
    }
    saveRv(); render(); root.querySelector(".rv-main").scrollTop = 0;
  }

  // ---------- Karteikarten (shared/flashcards/karteikarten.js) ----------
  function kartenLabel() {
    const s = window.Karteikarten?.summary(chapterNr(), D);
    return s ? (s.due ? `${s.due} heute` : "✓ heute") : "";
  }
  const kartenHtml = () => `<div class="rv-karten" id="rvKarten"></div>`;
  function mountKarten() {
    const box = root.querySelector("#rvKarten");
    if (!box || !window.Karteikarten) return;
    window.Karteikarten.mount(box, {
      chapter: chapterNr(),
      data: D,
      speak: txt => host.speakText(txt),
      goToTask: tid => setMode("study", { taskId: tid }),
      onChange: () => { const sm = root.querySelector('[data-rv-sec="karten"] small'); if (sm) sm.textContent = kartenLabel(); }
    });
  }

  const RENDER = { ziele: zieleHtml, grammatik: grammatikHtml, redemittel: redemittelHtml, wortschatz: wortschatzHtml, karten: kartenHtml, tipps: tippsHtml, test: testHtml };

  function render() {
    if (!root || rv.mode !== "review") return;
    if (rv.section === "karten" && !window.Karteikarten?.has(chapterNr())) rv.section = "ziele";
    const body = (RENDER[rv.section] || zieleHtml)();
    const scrollEl = root.querySelector(".rv-main");
    const keep = scrollEl ? scrollEl.scrollTop : 0;
    const navKeep = root.querySelector(".rv-nav")?.scrollLeft || 0;
    root.innerHTML = `${navHtml()}<div class="rv-main" tabindex="-1"><div class="rv-inner">${body}</div></div>`;
    if (rv.section === "karten") mountKarten();
    if (root._keepScroll) root.querySelector(".rv-main").scrollTop = keep;
    root._keepScroll = false;
    // Tab-strip layout (portrait tablet): keep the strip where it was and the active section in view.
    const nav = root.querySelector(".rv-nav");
    const on = nav?.querySelector(".rv-nav-btn.is-on");
    if (nav && nav.scrollWidth > nav.clientWidth) {
      nav.scrollLeft = navKeep;
      if (on && (on.offsetLeft < nav.scrollLeft || on.offsetLeft + on.offsetWidth > nav.scrollLeft + nav.clientWidth)) {
        nav.scrollLeft = Math.max(0, on.offsetLeft - 12);
      }
    }
  }

  // ---------- Mode switch ----------
  function syncSwitch() {
    document.querySelectorAll("[data-study-mode]").forEach(b => {
      const on = b.getAttribute("data-study-mode") === rv.mode;
      b.classList.toggle("active", on);
      b.setAttribute("aria-pressed", String(on));
    });
  }

  function setMode(mode, opts = {}) {
    const ref = D.referenceTasks?.[opts.taskId];
    if (ref) { location.href = ref.href; return; }
    rv.mode = mode === "review" ? "review" : "study";
    if (RENDER[opts.section]) rv.section = opts.section;
    saveRv();
    const app = document.getElementById("alApp");
    app?.classList.toggle("is-review", rv.mode === "review");
    root.hidden = rv.mode !== "review";
    syncSwitch();
    if (rv.mode === "review") {
      if (window.TeacherNotes?.isOpen?.()) window.TeacherNotes.close();
      render();
      root.querySelector(".rv-main")?.focus({ preventScroll: true });
    } else {
      host.renderAll();
      window.dispatchEvent(new Event("resize"));
      if (opts.taskId) {
        setTimeout(() => {
          host.goToTask(opts.taskId);
          if (opts.notes && window.TeacherNotes) setTimeout(() => window.TeacherNotes.open(opts.taskId), 120);
        }, 60);
      }
    }
  }

  function onClick(e) {
    const t = e.target.closest("button, input");
    if (!t || !root.contains(t)) return;
    const s = st();
    const a = n => t.getAttribute(n);
    if (a("data-rv-sec")) { rv.section = a("data-rv-sec"); saveRv(); render(); root.querySelector(".rv-main").scrollTop = 0; return; }
    if (a("data-rv-goto")) { setMode("study", { taskId: a("data-rv-goto") }); return; }
    if (a("data-rv-rule")) { host.openGrammarDrawer(a("data-rv-rule")); return; }
    if (a("data-rv-notes")) { setMode("study", { taskId: a("data-rv-notes"), notes: true }); return; }
    if (a("data-rv-cando")) {
      const key = "rv_" + a("data-rv-cando");
      const lv = Number(a("data-lv"));
      s.canDo[key] = s.canDo[key] === lv ? -1 : lv;
      host.saveState(); root._keepScroll = true; render(); return;
    }
    if (a("data-rv-say") !== null && t.hasAttribute("data-rv-say")) {
      if (t.classList.contains("is-covered")) t.classList.remove("is-covered");
      host.speakText(a("data-rv-say"));
      return;
    }
    if (a("data-rv-cover")) { const c = a("data-rv-cover"); rv.cover = rv.cover === c ? "none" : c; saveRv(); root._keepScroll = true; render(); return; }
    if (a("data-rv-thema")) { rv.thema = a("data-rv-thema"); saveRv(); root._keepScroll = true; render(); return; }
    if (a("data-rv-filter")) { rv.filter = a("data-rv-filter"); saveRv(); root._keepScroll = true; render(); return; }
    if (a("data-rv-ar")) { host.setArabicShown(!arOn()); root._keepScroll = true; render(); return; }
    if (a("data-rv-word")) {
      t.querySelectorAll(".is-covered").forEach(x => x.classList.remove("is-covered"));
      const w = D.vocabData.find(x => x.id === a("data-rv-word"));
      if (w) host.speakText(w.speak || w.de);
      return;
    }
    if (a("data-rv-known")) {
      const id = a("data-rv-known");
      if (s.knownWords[id]) delete s.knownWords[id];
      else { s.knownWords[id] = true; delete rv.weak[id]; saveRv(); }
      host.saveState(); root._keepScroll = true; render(); return;
    }
    if (a("data-rv-weak")) {
      const id = a("data-rv-weak");
      if (rv.weak[id]) delete rv.weak[id];
      else { rv.weak[id] = true; if (s.knownWords[id]) { delete s.knownWords[id]; host.saveState(); } }
      saveRv(); root._keepScroll = true; render(); return;
    }
    if (a("data-rv-answer") !== null && t.hasAttribute("data-rv-answer")) { answer(Number(a("data-rv-answer"))); return; }
    if (a("data-rv-test")) {
      const act = a("data-rv-test");
      if (act === "start") { newRun(); render(); root.querySelector(".rv-main").scrollTop = 0; }
      else if (act === "next") nextQuestion();
      else if (act === "close") { rv.testRun = null; saveRv(); render(); }
    }
  }

  function onKey(e) {
    if (rv.mode !== "review" || rv.section !== "test" || !rv.testRun || e.ctrlKey || e.metaKey || e.altKey) return;
    if (/^(INPUT|TEXTAREA|SELECT)$/.test(e.target.tagName)) return;
    const run = rv.testRun;
    if (run.i >= run.qs.length) return;
    if (/^[1-9]$/.test(e.key) && run.picked[run.i] === undefined && Number(e.key) <= run.qs[run.i].opts.length) { e.preventDefault(); e.stopPropagation(); answer(Number(e.key) - 1); }
    else if (e.key === "Enter" && run.picked[run.i] !== undefined) { e.preventDefault(); e.stopPropagation(); nextQuestion(); }
  }

  function init(h) {
    host = h;
    D = h.DATA;
    storeKey = `netzwerk_v2_review_kap${chapterNr()}`;
    rv = loadRv();
    savedResults = results();
    window.addEventListener("nw-remote-applied", () => {
      const v = loadRv();
      rv.weak = v.weak || {}; rv.testBest = v.testBest; rv._updatedAt = v._updatedAt;
      savedResults = results();
      if (rv.mode === "review" && rv.section !== "karten" && !rv.testRun) { root._keepScroll = true; render(); }
    });
    root = document.getElementById("alReview");
    if (!root) return;
    root.addEventListener("click", onClick);
    document.addEventListener("keydown", onKey, true);
    document.querySelectorAll("[data-study-mode]").forEach(b => b.addEventListener("click", () => {
      const m = b.getAttribute("data-study-mode");
      if (m !== rv.mode) setMode(m);
    }));
    const params = host.initialParams ? host.initialParams() : new URLSearchParams(location.search);
    const qs = params.get("modus");
    // ?modus=wiederholen&bereich=wortschatz&wort=<id> (links from the home page)
    const section = params.get("bereich"), wordId = params.get("wort");
    if (qs === "wiederholen" && RENDER[section]) {
      rv.section = section;
      if (wordId) { rv.thema = "ALL"; rv.filter = "ALL"; rv.cover = "none"; }
    }
    if (qs === "wiederholen") rv.mode = "review";
    else if (qs === "lernen") rv.mode = "study";
    if (rv.mode === "review") setMode("review");
    else syncSwitch();
    const row = rv.mode === "review" && wordId && [...root.querySelectorAll("[data-rv-word]")].find(b => b.getAttribute("data-rv-word") === wordId)?.parentElement;
    if (row) { row.classList.add("is-target"); requestAnimationFrame(() => row.scrollIntoView({ block: "center" })); }
  }

  window.StudyModes = { init, setMode, render, getMode: () => rv?.mode };
})();

(() => {
  let tries = 0;
  const boot = () => {
    if (window.BookStudioHost && window.StudyModes) window.StudyModes.init(window.BookStudioHost);
    else if (tries++ < 100) setTimeout(boot, 50);
  };
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", boot);
  else boot();
})();
