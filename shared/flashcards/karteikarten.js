/* ============================================================================
   Karteikarten — spaced-repetition flashcards for "Wiederholen".
   Cards: window.FLASHCARDS["kap<n>"] (shared/flashcards/kap<n>-cards.js),
   icons: window.FCIcons (shared/flashcards/fc-icons.js, Noto Emoji SVGs).
   Progress: localStorage "netzwerk_v2_fc_kap<n>" (synced by cloud_sync.js).

   Karteikarten.mount(el, { chapter, data, speak, goToTask }) draws the section into el.
   Karteikarten.session(el, { chapters: [{ nr, data }], newFrom, limit, ... }) runs one session with the due
   cards of several chapters (Heute.html). Every card keeps the schedule of its own chapter.
   Karteikarten.summary(chapter, data) → { due, total, learned } for the tab label.
   Browsing ("durchblättern") never changes the schedule. Arabic only via the AR button.
   ============================================================================ */
(() => {
  "use strict";

  const MIN = 60e3, HOUR = 60 * MIN, DAY = 24 * HOUR;
  const ALL = 9999;
  const NEW_OPTS = [5, 10, 15, 20, 30, 50, ALL], GOAL_OPTS = [10, 20, 30, 50, 100];
  const KIND = { word: "Wort", nv: "Nomen + Verb", rm: "Redemittel" };
  const FN = { selbst: ["🙋", "Über sich sprechen"], vorschlag: ["💡", "Etwas vorschlagen"], zusage: ["✅", "Zusagen"], absage: ["❌", "Absagen"], frage: ["❓", "Nachfragen"], kurz: ["✂️", "Kurz schreiben"],
    ueberrascht: ["😮", "Überrascht reagieren"], kommentar: ["💬", "Kommentieren"], meinung: ["🗣️", "Meinung sagen"],
    zustimmen: ["👍", "Zustimmen"], ablehnen: ["👎", "Widersprechen"], praesentieren: ["📣", "Präsentieren"] };
  const WHO_COL = { Julia: "#e11d48", Jonas: "#2563eb", Matteo: "#059669", Marie: "#9333ea", Ben: "#ea580c" };
  const DECKS = [
    { k: "ALL", t: "Alles gemischt", s: "Wörter, Ausdrücke und Redemittel", i: "🎯" },
    { k: "word", t: "Wörter", s: "Mit Artikel und Bild", i: "📚" },
    { k: "nv", t: "Nomen + Verb", s: "Was passt zusammen?", i: "🧩" },
    { k: "rm", t: "Redemittel", s: "Was sagt man, wenn …?", i: "💬" }
  ];
  const PRAISE = ["Stark! 💪", "Genau so!", "Super!", "Weiter so! 🚀", "Klasse!", "Sehr gut! ⭐"];

  const esc = s => String(s ?? "").replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const ico = (s, cls) => window.FCIcons ? window.FCIcons.html(s, cls) : esc(s);
  const dayKey = (t = Date.now()) => { const d = new Date(t); return `${d.getFullYear()}-${d.getMonth() + 1}-${d.getDate()}`; };
  const endOfDay = () => { const d = new Date(); d.setHours(23, 59, 59, 999); return +d; };
  const fmt = ms => ms < MIN ? "<1 Min" : ms < HOUR ? Math.round(ms / MIN) + " Min" : ms < DAY ? Math.round(ms / HOUR) + " Std"
    : ms < 30 * DAY ? Math.round(ms / DAY) + (Math.round(ms / DAY) === 1 ? " Tag" : " Tage") : Math.round(ms / (30 * DAY)) + " Mon";
  const nounParts = de => { const m = /^(der|die|das)\s+([^,]+)(?:,\s*(.+))?$/.exec(de || ""); return m ? { art: m[1], noun: m[2].trim(), pl: (m[3] || "").trim() } : null; };
  const pluralText = (noun, pl) => {
    if (!pl) return "";
    if (/^\(?Sg/.test(pl)) return "nur Singular";
    if (pl === "-") return "Plural: die " + noun;
    if (/^"?-/.test(pl) && !/[A-ZÄÖÜ]/.test(pl)) return "Plural: die " + noun + pl.replace(/^"?-/, "") + (pl.startsWith('"') ? " (mit Umlaut)" : "");
    return "Plural: die " + pl;
  };
  const head = de => String(de).split(",")[0].replace(/\|/g, "").trim();
  const extraForms = de => String(de).split(",").slice(1).join(",").trim();
  const norm = s => String(s).toLowerCase().replace(/[.,!?…„“"]/g, " ").replace(/\s+/g, " ").trim();

  // ---------- per-chapter context ----------
  let C = null;        // { nr, key, cards, voc, tasks, deck, S, opts }
  let el = null;       // mount element
  let view = "home";   // home | study | done
  let Q = null;        // running session
  let lastDone = null; // stats of the last finished session

  function loadState(key) {
    let S; try { S = JSON.parse(localStorage.getItem(key)) || {}; } catch { S = {}; }
    S.cards = S.cards || {}; S.days = S.days || {}; S.deck = S.deck || "ALL";
    S.settings = { newPerDay: 15, goal: 20, ...(S.settings || {}) };
    return S;
  }
  function save(ctx = C) {
    ctx.S._updatedAt = Date.now();
    try { localStorage.setItem(ctx.key, JSON.stringify(ctx.S)); } catch { /* ignore */ }
    if (window.NetzwerkCloud && typeof window.NetzwerkCloud.notifyLocalSave === "function") window.NetzwerkCloud.notifyLocalSave();
    if (C.opts && C.opts.onChange) C.opts.onChange();
  }
  function buildCtx(nr, data) {
    const deck = (window.FLASHCARDS || {})["kap" + nr];
    if (!deck) return null;
    const voc = Object.fromEntries((data.vocabData || []).map(v => [v.id, v]));
    const cards = deck.cards.map(c => {
      const v = c.vocab ? voc[c.vocab] || {} : {};
      const o = { ...c, de: c.de || v.de || "", ex: c.ex || v.ex || "", ar: c.ar || v.ar || "", task: c.task || v.aufgabe || "", speak: c.speak || v.speak || "" };
      if (c.kind === "rm" && c.b) { const m = /\{([^}]+)\}/.exec(c.b); o.ans = m ? m[1] : ""; o.bFull = c.b.replace(/[{}]/g, ""); }
      return o;
    });
    const key = `netzwerk_v2_fc_kap${nr}`;
    const ctx = { nr, key, cards, voc, deck, unitLabel: data.config?.unitLabel, tasks: data.referenceTasks || data.tasksById || {}, S: loadState(key), opts: {} };
    cards.forEach(c => { c.ctx = ctx; });
    return ctx;
  }
  const today = (ctx = C) => (ctx.S.days[dayKey()] = ctx.S.days[dayKey()] || { done: 0, fresh: 0 });
  const doneToday = () => C.multi ? C.multi.reduce((n, x) => n + today(x).done, 0) : today().done;
  const stateOf = c => c.ctx.S.cards[c.id] || null;
  const inDeck = c => C.S.deck === "ALL" || c.kind === C.S.deck;
  const newPerDay = () => C.S.settings.newPerDay;
  const goal = () => C.opts.goal || C.S.settings.goal;

  function counts(filter = inDeck) {
    let n = 0, l = 0, r = 0, known = 0; const eod = endOfDay();
    C.cards.filter(filter).forEach(c => {
      const s = stateOf(c);
      if (!s) n++; else if (s.q === "learn") l++; else { if (s.due <= eod) r++; if (s.ivl >= 1) known++; }
    });
    return { n: Math.min(n, Math.max(0, newPerDay() - today().fresh)), nAll: n, l, r, known };
  }

  // Three grades: 1 Nicht gewusst, 2 Fast (hardly known, or only the article was wrong), 3 Gewusst.
  // Gewusst: 1 → 3 → 8 → 20 … days. Fast: again in 10 minutes, then half of the old interval (keep).
  // Nicht gewusst: again in 1 minute (new card) or 10 minutes, then from one day.
  function schedule(st0, g) {
    const st = { q: "new", step: 0, ivl: 0, ease: 2.5, reps: 0, lapses: 0, ...st0 }, now = Date.now();
    const review = st.q === "review", old = review || st.lapses > 0 || st.keep > 0;
    st.reps++;
    if (g === 3) {
      st.ivl = review ? Math.max(st.ivl + 1, Math.round(st.ivl * st.ease)) : st.keep || 1;
      st.q = "review"; delete st.keep; st.due = now + st.ivl * DAY; return st;
    }
    if (g === 2) { if (review) st.keep = Math.max(1, Math.round(st.ivl / 2)); }
    else {
      if (review) { st.lapses++; st.ease = Math.max(1.3, st.ease - .2); }
      st.ivl = 0; delete st.keep;
    }
    st.q = "learn"; st.due = now + (g === 1 && !old ? 1 : 10) * MIN; return st;
  }

  function taskId(t, ctx = C) {
    if (!t) return "";
    if (ctx.tasks[t]) return t;
    const m = /^(\S+)\s+(ÜB|KB)$/i.exec(String(t).trim());
    const id = m ? `${m[2].toUpperCase() === "ÜB" ? "ub" : "kb"}_${m[1]}` : `kb_${t}`;
    return ctx.tasks[id] ? id : "";
  }
  function taskBadge(t, ctx = C) {
    const id = taskId(t, ctx);
    if (id && ctx.tasks[id].badge) return String(ctx.tasks[id].badge).split("·")[0].trim();
    const m = /^(\S+)\s+(ÜB|KB)$/i.exec(String(t || "").trim());
    if (m) return `${m[2].toUpperCase()} ${m[1]}`;
    const k = /^(kb|ub)_(.+)$/.exec(t || "");
    return k ? `${k[1] === "ub" ? "ÜB" : "KB"} ${k[2]}` : `Aufgabe ${t}`;
  }

  // ---------- layers in <body> ----------
  function layer(cls) {
    let x = document.querySelector("body > ." + cls);
    if (!x) { x = document.createElement("div"); x.className = cls + " kk-layer"; document.body.appendChild(x); }
    return x;
  }
  let toastT;
  function toast(t) { const x = layer("kk-toast"); x.textContent = t; requestAnimationFrame(() => x.classList.add("on")); clearTimeout(toastT); toastT = setTimeout(() => x.classList.remove("on"), 1600); }
  function confetti() {
    const box = document.createElement("div"); box.className = "kk-confetti";
    const cols = ["#f59e0b", "#10b981", "#3b82f6", "#e11d48", "#8b5cf6", "#14b8a6"];
    box.innerHTML = Array.from({ length: 70 }, () => `<i style="left:${Math.random() * 100}%;background:${cols[Math.floor(Math.random() * cols.length)]};animation-duration:${2 + Math.random() * 2}s;animation-delay:${Math.random() * .6}s;transform:rotate(${Math.random() * 360}deg)"></i>`).join("");
    document.body.appendChild(box); setTimeout(() => box.remove(), 5000);
  }
  function speak(t) {
    if (!t) return;
    const txt = String(t).replace(/\|/g, "").replace(/…/g, "").replace(/\p{Extended_Pictographic}/gu, "");
    if (C.opts.speak) return C.opts.speak(txt);
    if (!("speechSynthesis" in window)) return;
    speechSynthesis.cancel(); const u = new SpeechSynthesisUtterance(txt); u.lang = "de-DE"; u.rate = .92; speechSynthesis.speak(u);
  }

  // ---------- settings sheet ----------
  function openSettings() {
    const sh = layer("kk-sheet");
    const lbl = v => v === ALL ? "Alle" : v;
    const chips = (k, opts) => opts.map(v => `<button type="button" class="kk-chip ${C.S.settings[k] === v ? "on" : ""}" data-kk-set="${k}" data-kk-val="${v}">${lbl(v)}</button>`).join("");
    const rest = C.cards.filter(c => !stateOf(c)).length;
    sh.innerHTML = `<div class="kk-sheet-in" role="dialog" aria-label="Einstellungen Karteikarten">
      <h3>Einstellungen</h3>
      <div class="kk-set"><b>Neue Karten pro Tag</b><span class="kk-sub">So viele neue Karten kommen jeden Tag dazu. Wiederholungen kommen immer zusätzlich.</span>
        <div class="kk-chips">${chips("newPerDay", NEW_OPTS)}</div>
        ${C.S.settings.newPerDay === ALL ? `<div class="kk-note">Alle ${rest} neuen Karten kommen sofort – das kann eine lange Sitzung werden.</div>` : ""}</div>
      <div class="kk-set"><b>Tagesziel</b><span class="kk-sub">Wie viele Karten möchtest du pro Tag schaffen?</span>
        <div class="kk-chips">${chips("goal", GOAL_OPTS)}</div></div>
      <button type="button" class="kk-go" data-kk="sheet-close">Fertig</button>
      <button type="button" class="kk-reset" data-kk="reset">Lernstand dieses Kapitels zurücksetzen</button>
    </div>`;
    sh.classList.remove("kk-hidden");
    if (!sh._kk) { sh._kk = true; sh.addEventListener("click", onSheetClick); }
  }
  function onSheetClick(e) {
    const sh = e.currentTarget;
    if (e.target === sh) { sh.classList.add("kk-hidden"); return renderHome(); }
    const b = e.target.closest("button"); if (!b) return;
    if (b.dataset.kkSet) { C.S.settings[b.dataset.kkSet] = +b.dataset.kkVal; save(); openSettings(); return; }
    if (b.dataset.kk === "sheet-close") { sh.classList.add("kk-hidden"); return renderHome(); }
    if (b.dataset.kk === "reset" && confirm("Den Lernstand der Karteikarten in diesem Kapitel löschen? Das kann nicht rückgängig gemacht werden.")) {
      C.S = loadState("__none__"); save(); sh.classList.add("kk-hidden"); Q = null; view = "home"; renderHome();
    }
  }

  // ---------- home ----------
  function renderHome() {
    view = "home";
    const h = new Date().getHours(), c = counts(), total = c.n + c.l + c.r, done = today().done;
    let streak = 0; for (let t = Date.now(); C.S.days[dayKey(t)] && C.S.days[dayKey(t)].done; t -= DAY) streak++;
    if (!streak) for (let t = Date.now() - DAY; C.S.days[dayKey(t)] && C.S.days[dayKey(t)].done; t -= DAY) streak++;
    const WD = ["So", "Mo", "Di", "Mi", "Do", "Fr", "Sa"];
    el.innerHTML = `<div class="kk kk-home">
      <div class="kk-top"><div><h2>Karteikarten</h2><div class="kk-sub">${esc(C.unitLabel || ("Kapitel " + C.nr))} · ${C.cards.length} Karten</div></div>
        <button type="button" class="kk-gear" data-kk="settings" title="Einstellungen" aria-label="Einstellungen">${ico("⚙️")}</button></div>
      <div class="kk-hero"><div>
          <div class="kk-greet">${h < 11 ? "Guten Morgen! ☀️" : h < 18 ? "Hallo! Schön, dass du da bist." : "Guten Abend! 🌙"}</div>
          <div class="kk-big">${total ? `${total} Karten` : "Alles erledigt!"}</div>
          <div class="kk-hint">${total ? `ca. ${Math.max(1, Math.round(total * .25))} Minuten · du schaffst das!` : "Komm morgen wieder – dein Gehirn arbeitet weiter. 🧠"}</div></div>
        <div class="kk-ring"><svg width="112" height="112" viewBox="0 0 112 112"><circle cx="56" cy="56" r="48" fill="none" stroke="rgba(255,255,255,.22)" stroke-width="11"/><circle cx="56" cy="56" r="48" fill="none" stroke="#fde68a" stroke-width="11" stroke-linecap="round" stroke-dasharray="301.6" stroke-dashoffset="${301.6 * (1 - Math.min(1, done / goal()))}"/></svg>
          <div class="kk-ring-lbl"><b>${done}</b><span>von ${goal()} heute</span></div></div></div>
      <div class="kk-stats"><div class="kk-stat is-new"><b>${c.n}</b><span>Neu</span></div><div class="kk-stat is-learn"><b>${c.l}</b><span>Im Lernen</span></div><div class="kk-stat is-due"><b>${c.r}</b><span>Wiederholen</span></div></div>
      <div class="kk-streak">${ico(streak ? "🔥" : "🌱", "fc-ico")}<div><b>${streak === 1 ? "1 Tag" : streak + " Tage"}</b><div class="kk-sub" style="font-size:12.5px">Lernserie – jeden Tag ein bisschen!</div></div>
        <div class="kk-days">${[6, 5, 4, 3, 2, 1, 0].map(k => { const t = Date.now() - k * DAY, d = C.S.days[dayKey(t)]; return `<span class="kk-d ${d && d.done ? "on" : ""} ${k === 0 ? "today" : ""}">${WD[new Date(t).getDay()]}</span>`; }).join("")}</div></div>
      <div class="kk-h3">Was möchtest du üben?</div>
      <div class="kk-decks">${DECKS.filter(d => d.k === "ALL" || C.cards.some(x => x.kind === d.k)).map(d => {
        const f = x => d.k === "ALL" || x.kind === d.k, all = C.cards.filter(f).length, cc = counts(f);
        return `<button type="button" class="kk-deck ${C.S.deck === d.k ? "on" : ""}" data-kk-deck="${d.k}" aria-pressed="${C.S.deck === d.k}"><span class="kk-deck-ic">${ico(d.i)}</span>
          <span style="flex:1;min-width:0"><span class="kk-deck-t">${d.t}</span><span class="kk-deck-s">${d.s}</span><div class="kk-bar"><i style="width:${Math.round(cc.known / all * 100)}%"></i></div></span>
          <span class="kk-deck-cnt"><b>${cc.known}</b>/${all}<br>gelernt</span></button>`;
      }).join("")}</div>
      <div class="kk-legend"><span><b class="c-der">der</b> maskulin</span><span><b class="c-die">die</b> feminin</span><span><b class="c-das">das</b> neutral</span></div>
      <div class="kk-startbar">
        <button type="button" class="kk-go" data-kk="start" ${total ? "" : "disabled"}>${total ? `Los geht's · ${total} Karten` : "Für heute fertig 🎉"}</button>
        <button type="button" class="kk-browse" data-kk="browse">${ico("📖", "fc-ico")} Alle ${C.cards.filter(inDeck).length} Karten durchblättern</button>
      </div></div>`;
  }

  // ---------- session ----------
  function startSession() {
    const eod = endOfDay(), now = Date.now(), pool = C.cards.filter(inDeck);
    const learn = pool.filter(c => stateOf(c) && stateOf(c).q === "learn");
    const due = pool.filter(c => stateOf(c) && stateOf(c).q === "review" && stateOf(c).due <= eod);
    const fresh = pool.filter(c => !stateOf(c)).slice(0, Math.max(0, newPerDay() - today().fresh));
    const queue = [], a = [...due], b = [...fresh];
    while (a.length || b.length) { if (a.length) queue.push(a.shift()); if (b.length) queue.push(b.shift()); if (a.length) queue.push(a.shift()); }
    Q = { queue, later: learn.map(c => ({ c, due: stateOf(c).due || now })), cur: null, answered: 0, right: 0, combo: 0, t0: now };
    next();
  }
  function startBrowse() { Q = { browse: true, list: C.cards.filter(inDeck), i: 0, cur: null }; showBrowse(); }
  function next() {
    const now = Date.now();
    Q.later.sort((x, y) => x.due - y.due);
    let pick = null;
    if (Q.later.length && Q.later[0].due <= now) pick = Q.later.shift().c;
    else if (Q.queue.length) pick = Q.queue.shift();
    else if (Q.later.length) pick = Q.later.shift().c;
    if (!pick) return finish();
    Q.cur = { c: pick, flipped: false, verdict: null, showAr: false };
    renderStudy();
  }
  function showBrowse() { Q.cur = { c: Q.list[Q.i], flipped: false, verdict: null, showAr: false }; renderStudy(); }
  function quit() {
    Q = null;
    if (C.multi) { view = "done"; return C.opts.onQuit?.(); }
    renderHome();
  }
  function browseGo(d) {
    const j = Q.i + d;
    if (j < 0) return;
    if (j >= Q.list.length) { toast("👍 Alle Karten angesehen!"); return quit(); }
    Q.i = j; showBrowse();
  }

  // ---------- card faces ----------
  function chatHtml(c, mode) {
    const parts = String(c.b).split(/\{[^}]+\}/);
    const reply = mode === "gap"
      ? `${esc(parts[0])}<input class="kk-gap" data-kk-gap autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="…" aria-label="Lücke" style="width:${Math.max(4, c.ans.length * .62)}em">${esc(parts[1] || "")}`
      : `${esc(parts[0])}<mark>${esc(c.ans)}</mark>${esc(parts[1] || "")}`;
    return `<div class="kk-chat">
      <div class="kk-msg"><span class="kk-av" style="background:${WHO_COL[c.who] || "#0e7490"}">${esc((c.who || "?")[0])}</span>
        <div><div class="kk-who">${esc(c.who || "")}</div><div class="kk-bub">${esc(c.a)}</div></div></div>
      <div class="kk-msg me"><div><div class="kk-who">Du</div><div class="kk-bub">${reply}</div>${mode === "gap" && c.hint ? `<div class="kk-hint2">${esc(c.hint)}</div>` : ""}</div></div>
    </div>`;
  }
  function frontHtml(c) {
    if (c.kind === "rm") {
      const f = FN[c.fn] || ["💬", "Redemittel"];
      return `<div class="kk-rm-top"><span class="kk-kind rm">${KIND.rm}</span><span class="kk-fn">${ico(f[0], "fc-ico")} ${esc(f[1])}</span></div>
        ${chatHtml(c, "gap")}
        <div class="kk-ask">${c.fn === "kurz" ? "Schreib die kurze Form – wie in einer Nachricht." : "Was fehlt in deiner Antwort? Schreib es oder sag es laut."}</div>`;
    }
    const n = c.kind === "word" ? nounParts(c.de) : null;
    let ask, body = "";
    if (n) {
      body = `<div class="kk-arts">${["der", "die", "das"].map(a => `<button type="button" class="kk-art ${a}" data-kk-art="${a}">${a}</button>`).join("")}</div>`;
      ask = "Welches Nomen ist das? Wähle zuerst den Artikel.";
    } else if (c.kind === "nv") {
      const parts = String(c.cloze).split("___");
      const inp = `<input class="kk-gap" data-kk-gap autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="…" aria-label="Lücke">`;
      body = parts.length === 2 ? `<div class="kk-cloze">${esc(parts[0])}${inp}${esc(parts[1])}</div>` : `<div class="kk-cloze">${esc(c.cloze)}</div><div class="kk-cloze">${inp}</div>`;
      ask = "Ergänze die Lücke und drücke Enter – oder dreh einfach um.";
    } else ask = "Welches Wort ist das? Denk kurz nach, dann dreh um.";
    return `<span class="kk-kind ${c.kind}">${KIND[c.kind]}</span>
      ${c.i ? `<div class="kk-icons">${ico(c.i)}</div>` : ""}
      ${c.img ? `<img class="kk-pic" src="${esc(c.img)}" alt="">` : ""}
      <div class="kk-p">${esc(c.p)}</div>${body}
      <div class="kk-ask">${ask}</div>`;
  }
  // Words from outside the book (deck.sources): where the word was met.
  function srcHtml(c) {
    const q = c.src && (c.ctx.deck.sources || {})[c.src];
    if (!q) return "";
    const t = `${{ video: "🎬", artikel: "📰", audio: "🎧" }[q.type] || "📝"} ${esc(q.title)}`;
    return /^https?:/.test(q.url || "") ? `<a class="kk-book" href="${esc(q.url)}" target="_blank" rel="noopener">${t} ›</a>` : `<span class="kk-book">${t}</span>`;
  }
  function backHtml(c, cur) {
    const n = c.kind === "word" ? nounParts(c.de) : null;
    const band = n ? n.art : c.kind === "word" ? "" : c.kind;
    const bandTxt = n ? { der: "maskulin · der", die: "feminin · die", das: "neutral · das" }[n.art] : c.kind === "rm" && FN[c.fn] ? `${KIND.rm} · ${FN[c.fn][1]}` : KIND[c.kind];
    const sayBtn = txt => `<button type="button" class="kk-say" data-kk-say="${esc(txt)}" title="Anhören" aria-label="Anhören">${ico("🔊")}</button>`;
    let main;
    if (n) {
      main = `<div class="kk-word"><h3 class="c-${n.art} ${n.noun.length > 12 ? "long" : ""}"><span class="art">${n.art}</span> ${esc(n.noun)}</h3>${sayBtn(c.speak || n.art + " " + n.noun)}</div>
        <div class="kk-plural">${esc(pluralText(n.noun, n.pl))}</div>`;
    } else if (c.kind === "nv") {
      let ph = esc(c.de); String(c.ans).split("…").map(s => s.trim()).filter(Boolean).forEach(a => { ph = ph.replace(esc(a), `<mark>${esc(a)}</mark>`); });
      main = `<div class="kk-word"><div class="kk-phrase">${ph}</div>${sayBtn(c.de)}</div>`;
    } else if (c.kind === "rm") {
      main = `<div class="kk-word" style="align-items:flex-start;gap:6px"><div style="flex:1">${chatHtml(c, "full")}</div>${sayBtn(c.bFull)}</div>
        ${c.alt ? `<div class="kk-alt"><span>Du kannst auch sagen:</span> ${esc(c.alt).replace(/ \/ /g, "<br>")}</div>` : ""}`;
    } else {
      const h = head(c.de);
      main = `<div class="kk-word"><h3 class="${h.length > 13 ? "long" : ""}">${esc(h)}</h3>${sayBtn(c.speak || h)}</div>
        ${!c.f && extraForms(c.de) ? `<div class="kk-plural">${esc(extraForms(c.de))}</div>` : ""}`;
    }
    const covers = (c.covers || []).map(id => {
      const w = { ...(c.ctx.voc[id] || {}), ...((c.ctx.deck.wordInfo || {})[id] || {}) }, nn = nounParts(w.de);
      return `<li>${nn ? `<b class="c-${nn.art}">${nn.art} ${esc(nn.noun)}</b> <span style="color:#64748b">${esc(pluralText(nn.noun, nn.pl))}</span>` : `<b>${esc(head(w.de))}</b>`}${w.f ? ` · ${esc(w.f)}` : ""}${w.c ? ` · <span style="color:#9a3412">${esc(w.c)}</span>` : ""}</li>`;
    }).join("");
    const tid = taskId(c.task, c.ctx), book = C.multi ? `Kapitel ${c.ctx.nr} · ` : "";
    return `<div class="kk-band ${band}">${esc(bandTxt)}${c.ar ? `<button type="button" class="kk-ar-btn" data-kk="ar" aria-pressed="${cur.showAr}">${cur.showAr ? "AR ausblenden" : "AR"}</button>` : ""}</div>
      ${cur.verdict ? `<div class="kk-verdict ${cur.verdict.ok ? "ok" : "no"}">${cur.verdict.ok ? "✓ Richtig!" : "✗ " + esc(cur.verdict.msg)}</div>` : ""}
      ${main}
      <div class="kk-tags">${c.f ? `<span class="kk-tag">${esc(c.f)}</span>` : ""}${c.c ? `<span class="kk-tag case">${esc(c.c)}</span>` : ""}</div>
      ${covers ? `<div class="kk-covers"><div class="h">Darin steckt</div><ul>${covers}</ul></div>` : ""}
      ${c.ex ? `<div class="kk-ex"><button type="button" data-kk-say="${esc(c.ex)}" title="Anhören" aria-label="Beispiel anhören">${ico("🔊")}</button><i>${esc(c.ex)}</i></div>` : ""}
      ${c.rel ? `<div class="kk-rel">↔ ${esc(c.rel)}</div>` : ""}
      ${cur.showAr && c.ar ? `<div class="kk-ar-text" dir="rtl" lang="ar">${esc(c.ar)}</div>` : ""}
      <div class="kk-foot">${srcHtml(c)}${c.task ? (tid && C.opts.goToTask
        ? `<button type="button" class="kk-book" data-kk-goto="${esc(tid)}">📖 Im Buch: ${book}${esc(taskBadge(c.task, c.ctx))} ›</button>`
        : `<span class="kk-book">📖 Im Buch: ${book}${esc(taskBadge(c.task, c.ctx))}</span>`) : ""}</div>`;
  }

  function headHtml() {
    if (Q.browse) return `<div class="kk-shead"><button type="button" class="kk-x" data-kk="quit" title="Beenden" aria-label="Beenden">✕</button>
      <div class="kk-prog"><i style="width:${Math.round(100 * (Q.i + 1) / Q.list.length)}%"></i></div><div class="kk-counts"><span class="n">${Q.i + 1} / ${Q.list.length}</span></div></div>`;
    const n = Q.queue.filter(c => !stateOf(c)).length, r = Q.queue.filter(c => stateOf(c)?.q === "review").length, l = Q.later.length;
    const cs = stateOf(Q.cur.c), kind = !cs ? "n" : cs.q === "review" ? "r" : "l";
    const left = Q.queue.length + Q.later.length + 1;
    return `<div class="kk-shead"><button type="button" class="kk-x" data-kk="quit" title="Beenden" aria-label="Beenden">✕</button>
      <div class="kk-prog"><i style="width:${Math.round(100 * Q.answered / Math.max(1, Q.answered + left))}%"></i></div>
      <div class="kk-counts" title="Neu · Im Lernen · Wiederholen"><span class="n ${kind === "n" ? "cur" : ""}">${n + (kind === "n" ? 1 : 0)}</span><span class="l ${kind === "l" ? "cur" : ""}">${l + (kind === "l" ? 1 : 0)}</span><span class="r ${kind === "r" ? "cur" : ""}">${r + (kind === "r" ? 1 : 0)}</span></div></div>`;
  }
  function actionsHtml() {
    if (Q.browse) return `<div class="kk-nav"><button type="button" class="kk-arrow" data-kk-nav="-1" ${Q.i ? "" : "disabled"} aria-label="Zurück">‹</button>
      <button type="button" class="kk-show" data-kk="flip">${Q.cur.flipped ? "Vorderseite" : "Umdrehen"}<kbd>Leertaste</kbd></button>
      <button type="button" class="kk-arrow" data-kk-nav="1" aria-label="Weiter">›</button></div>
      <div class="kk-keys">Pfeiltasten ← → · Durchblättern ändert deinen Lernplan nicht.</div>`;
    if (!Q.cur.flipped) return `<button type="button" class="kk-show" data-kk="flip">Antwort zeigen<kbd>Leertaste</kbd></button>`;
    const st = stateOf(Q.cur.c), now = Date.now(), v = Q.cur.verdict, sug = v ? (v.ok ? 3 : v.art ? 2 : 1) : 0;
    return `<div class="kk-grades">${[[1, "again", "Nicht gewusst"], [2, "hard", "Fast"], [3, "good", "Gewusst"]].map(([g, cls, t]) =>
      `<button type="button" class="kk-g ${cls} ${sug === g ? "suggest" : ""}" data-kk-grade="${g}">${t}<small>${fmt(schedule(st, g).due - now)}</small></button>`).join("")}</div>
      <div class="kk-keys">Tasten 1 – 3 · Die Zeit zeigt, wann die Karte wiederkommt.</div>`;
  }
  function renderStudy() {
    view = "study";
    const c = Q.cur.c;
    C.opts?.onCard?.(c, Q);
    el.innerHTML = `<div class="kk kk-study">${headHtml()}<div class="kk-combo ${Q.combo >= 3 ? "on" : ""}">${Q.combo >= 3 ? `${ico("🔥", "fc-ico")} ${Q.combo} in Folge!` : ""}</div>
      <div class="kk-scene"><div class="kk-card"><div class="kk-face kk-front">${frontHtml(c)}</div><div class="kk-face kk-back">${backHtml(c, Q.cur)}</div></div></div>
      <div class="kk-actions">${actionsHtml()}</div></div>`;
    const g = el.querySelector("[data-kk-gap]");
    if (g && matchMedia("(pointer:fine)").matches) setTimeout(() => g.focus({ preventScroll: true }), 50);
    el.closest(".rv-main")?.scrollTo?.({ top: 0 });
  }
  const refreshBack = () => { el.querySelector(".kk-back").innerHTML = backHtml(Q.cur.c, Q.cur); };
  const refreshActions = () => { el.querySelector(".kk-actions").innerHTML = actionsHtml(); };

  function flip() {
    if (!Q || !Q.cur || Q.cur.flipped) return;
    const g = el.querySelector("[data-kk-gap]");
    if (g && g.value.trim() && !Q.cur.verdict) Q.cur.verdict = checkGap(g.value);
    Q.cur.flipped = true;
    refreshBack(); el.querySelector(".kk-card").classList.add("flip"); refreshActions();
    const c = Q.cur.c;
    speak(c.kind === "word" ? (c.speak || head(c.de)) : c.kind === "rm" ? c.bFull : c.de);
  }
  function unflip() { Q.cur.flipped = false; el.querySelector(".kk-card").classList.remove("flip"); refreshActions(); }
  function checkGap(v) {
    const want = norm(Q.cur.c.ans), got = norm(v);
    const ok = got === want || (want.includes(" ") && want.split(" ").every(w => got.includes(w)));
    return { ok, msg: ok ? "" : `Du hast „${v.trim()}“ geschrieben. Richtig: ${Q.cur.c.ans}` };
  }
  function pickArt(a) {
    if (Q.cur.flipped || Q.cur.verdict) return;
    const n = nounParts(Q.cur.c.de), ok = a === n.art;
    Q.cur.verdict = { ok, art: true, msg: ok ? "" : `Nicht „${a}“ – es heißt ${n.art} ${n.noun}. Wort gewusst? Dann „Fast“.` };
    el.querySelectorAll(".kk-art").forEach(b => { if (b.dataset.kkArt === n.art) b.classList.add("sel"); else if (b.dataset.kkArt === a) b.classList.add("wrong"); });
    setTimeout(flip, ok ? 380 : 900);
  }
  function grade(g) {
    if (!Q || !Q.cur || !Q.cur.flipped || Q.browse) return;
    const c = Q.cur.c, prev = stateOf(c), st = schedule(prev, g);
    c.ctx.S.cards[c.id] = st;
    const d = today(c.ctx); d.done++; if (!prev) d.fresh++; const how = ["wrong", "almost", "right"][g - 1]; d[how] = (d[how] || 0) + 1;
    Q.answered++;
    if (g >= 3) { Q.right++; Q.combo++; } else Q.combo = 0;
    if (st.q === "learn") Q.later.push({ c, due: st.due });
    save(c.ctx);
    if (g >= 3 && Q.answered % 5 === 0) toast(PRAISE[Math.floor(Math.random() * PRAISE.length)]);
    if (doneToday() === goal()) toast("🎯 Tagesziel geschafft!");
    next();
  }
  function finish() {
    const mins = Math.max(1, Math.round((Date.now() - Q.t0) / MIN));
    const pct = Q.answered ? Math.round(100 * Q.right / Q.answered) : 0;
    const tomorrow = C.cards.filter(c => { const s = stateOf(c); return s && s.due <= endOfDay() + DAY; }).length;
    lastDone = { n: Q.answered, pct, mins, tomorrow, rest: Q.rest || 0 };
    Q = null; confetti();
    if (C.multi) { view = "done"; return C.opts.onEnd?.(lastDone); }
    renderDone();
  }
  function renderDone() {
    view = "done";
    const s = lastDone || { n: 0, pct: 0, mins: 0, tomorrow: 0 };
    el.innerHTML = `<div class="kk kk-done">${ico("🏆", "kk-trophy")}
      <h3>Super gemacht!</h3><p>Für heute ist alles wiederholt. Dein Gehirn speichert jetzt weiter.</p>
      <div class="kk-tiles">
        <div class="kk-tile"><b>${s.n}</b><span>Karten gelernt</span></div>
        <div class="kk-tile"><b style="color:#10b981">${s.pct}%</b><span>gewusst</span></div>
        <div class="kk-tile"><b>${s.mins} Min</b><span>Lernzeit</span></div>
        <div class="kk-tile"><b style="color:#ea580c">${today().done}/${goal()}</b><span>Tagesziel</span></div>
      </div>
      <div class="kk-next">📅 Morgen warten ca. <b>${s.tomorrow}</b> Karten auf dich.</div>
      <div class="kk-startbar"><button type="button" class="kk-go" data-kk="home">Zur Übersicht</button></div></div>`;
  }

  // ---------- events ----------
  function onClick(e) {
    const b = e.target.closest("button");
    if (!b) {
      if (Q && Q.cur && !Q.cur.flipped && e.target.closest(".kk-card") && !e.target.closest("input")
        && !(Q.cur.c.kind === "word" && nounParts(Q.cur.c.de))) flip();
      return;
    }
    const d = b.dataset;
    if (d.kkDeck) { C.S.deck = d.kkDeck; save(); return renderHome(); }
    if (d.kkArt) return pickArt(d.kkArt);
    if (d.kkGrade) return grade(+d.kkGrade);
    if (d.kkNav) return browseGo(+d.kkNav);
    if (d.kkSay !== undefined) return speak(d.kkSay);
    if (d.kkGoto) { if (C.opts.goToTask) C.opts.goToTask(d.kkGoto, Q?.cur?.c.ctx.nr); return; }
    switch (d.kk) {
      case "start": return startSession();
      case "browse": return startBrowse();
      case "settings": return openSettings();
      case "quit": case "home": if ("speechSynthesis" in window) speechSynthesis.cancel(); return quit();
      case "flip": return Q.browse && Q.cur.flipped ? unflip() : flip();
      case "ar": Q.cur.showAr = !Q.cur.showAr; return refreshBack();
    }
  }
  const active = () => el && el.isConnected && el.offsetParent !== null && view === "study" && Q && Q.cur
    && !document.querySelector("body > .kk-sheet:not(.kk-hidden)");
  function onKey(e) {
    if (!active() || e.ctrlKey || e.metaKey || e.altKey) return;
    const inGap = e.target.matches && e.target.matches("[data-kk-gap]");
    if (!inGap && /^(INPUT|TEXTAREA|SELECT)$/.test(e.target.tagName)) return;
    const noun = Q.cur.c.kind === "word" && nounParts(Q.cur.c.de);
    const stop = () => { e.preventDefault(); e.stopPropagation(); };
    if (inGap) { if (e.key === "Enter") { stop(); Q.cur.verdict = checkGap(e.target.value); flip(); } return; }
    if (Q.browse) {
      if (e.key === "ArrowRight") { stop(); browseGo(1); }
      else if (e.key === "ArrowLeft") { stop(); browseGo(-1); }
      else if (e.key === " " || e.key === "Enter") { stop(); Q.cur.flipped ? unflip() : flip(); }
      else if (!Q.cur.flipped && noun && /^[1-3]$/.test(e.key)) { stop(); pickArt(["der", "die", "das"][+e.key - 1]); }
      return;
    }
    if ((e.key === " " || e.key === "Enter") && !Q.cur.flipped) { stop(); if (!noun) flip(); }
    else if (Q.cur.flipped && /^[1-3]$/.test(e.key)) { stop(); grade(+e.key); }
    else if (!Q.cur.flipped && noun && /^[1-3]$/.test(e.key)) { stop(); pickArt(["der", "die", "das"][+e.key - 1]); }
    else if (e.key === "Escape") { stop(); quit(); }
  }
  let keyBound = false;

  // ---------- API ----------
  function bind(target) {
    if (el && el !== target) el.removeEventListener("click", onClick);
    el = target;
    el.addEventListener("click", onClick);
    if (!keyBound) { document.addEventListener("keydown", onKey, true); keyBound = true; }
  }
  // Due cards of all given chapters (the longest overdue first), new ones only from "newFrom".
  // The Karten app passes its own choice: filter(card), pickNew(new cards) → cards, goal, browse, startAt, shuffle;
  // onCard(card, session) + order(cards) + stats bring a session back after the page was reloaded.
  function mix(list) { for (let i = list.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [list[i], list[j]] = [list[j], list[i]]; } return list; }
  function session(target, opts = {}) {
    const ctxs = (opts.chapters || []).map(x => buildCtx(x.nr, x.data || {})).filter(Boolean);
    if (!ctxs.length) return 0;
    const main = ctxs.find(x => x.nr === opts.newFrom) || ctxs[0];
    C = { ...main, nr: "ALL", multi: ctxs, main, S: main.S, cards: ctxs.flatMap(x => x.cards), opts };
    bind(target);
    if (opts.filter) C.cards = C.cards.filter(opts.filter);
    if (opts.browse) {
      if (!C.cards.length) return 0;
      if (opts.order) C.cards = opts.order(C.cards); else if (opts.shuffle) mix(C.cards);
      Q = { browse: true, list: C.cards, i: Math.max(0, opts.startAt ? C.cards.findIndex(opts.startAt) : 0), cur: null };
      showBrowse();
      return C.cards.length;
    }
    const eod = endOfDay(), now = Date.now(), limit = opts.limit || Infinity;
    const learn = C.cards.filter(c => stateOf(c)?.q === "learn");
    const due = C.cards.filter(c => stateOf(c)?.q === "review" && stateOf(c).due <= eod).sort((a, b) => stateOf(a).due - stateOf(b).due);
    const fresh = opts.pickNew ? opts.pickNew(C.cards.filter(c => !stateOf(c))) : main.nr === opts.newFrom ? main.cards.filter(c => !stateOf(c)).slice(0, Math.max(0, main.S.settings.newPerDay - today(main).fresh)) : [];
    const all = learn.length + due.length + fresh.length;
    const later = learn.slice(0, limit), room = limit - later.length;
    const a = due.slice(0, room), b = fresh.slice(0, Math.max(0, room - a.length)), queue = [];
    while (a.length || b.length) { if (a.length) queue.push(a.shift()); if (b.length) queue.push(b.shift()); if (a.length) queue.push(a.shift()); }
    if (opts.order) queue.splice(0, queue.length, ...opts.order(queue)); else if (opts.shuffle) mix(queue);
    const first = opts.startAt ? queue.findIndex(opts.startAt) : -1;
    if (first > 0) queue.unshift(...queue.splice(first, 1));
    const n = later.length + queue.length;
    if (!n) return 0;
    Q = { queue, later: later.map(c => ({ c, due: stateOf(c).due || now })), cur: null, answered: 0, right: 0, combo: 0, t0: now, rest: all - n, ...(opts.stats || {}) };
    next();
    return n;
  }
  function mount(target, opts = {}) {
    const nr = opts.chapter;
    if (!C || C.nr !== nr) { C = buildCtx(nr, opts.data || {}); Q = null; view = "home"; }
    if (!C) { target.innerHTML = `<div class="kk"><div class="kk-empty">Für dieses Kapitel gibt es noch keine Karteikarten.</div></div>`; return; }
    if (!Q) C.S = loadState(C.key);   // pick up cloud changes between visits
    C.opts = opts;
    bind(target);
    if (Q && Q.cur) renderStudy(); else if (view === "done" && lastDone) renderDone(); else renderHome();
  }
  function summary(nr, data) {
    const deck = (window.FLASHCARDS || {})["kap" + nr];
    if (!deck) return null;
    const ctx = C && C.nr === nr ? C : buildCtx(nr, data || {});
    const S = ctx === C && Q ? C.S : loadState(ctx.key), eod = endOfDay(), t = S.days[dayKey()] || { fresh: 0 };
    let n = 0, due = 0, learned = 0;
    ctx.cards.forEach(c => { const s = S.cards[c.id]; if (!s) n++; else if (s.q === "learn" || s.due <= eod) due++; if (s && s.ivl >= 1) learned++; });
    return { due: due + Math.min(n, Math.max(0, S.settings.newPerDay - t.fresh)), total: ctx.cards.length, learned };
  }
  const has = nr => Boolean((window.FLASHCARDS || {})["kap" + nr]);

  // Cards learned on another device arrived: a running session goes on with the new state.
  window.addEventListener("nw-remote-applied", () => {
    if (!C) return;
    (C.multi || [C]).forEach(x => { x.S = loadState(x.key); });
    if (C.multi) C.S = C.main.S;
    if (!C.multi && !Q && view === "home" && el && el.isConnected && el.offsetParent !== null) renderHome();
  });

  window.Karteikarten = { mount, session, summary, has };
})();
