/* Karten app: the Karteikarten of all chapters plus "Meine Wörter", on the phone, online and offline.
   Cards and scheduling come from shared/flashcards/karteikarten.js; the progress is the same as on the platform. */
(() => {
  "use strict";
  const $ = id => document.getElementById(id), view = $("view");
  const MINE = 900, DAY = 864e5, ALL = 9999, KEY = "netzwerk_karten_app_v1";
  const esc = s => String(s ?? "").replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const ico = (s, cls) => window.FCIcons.html(s, cls);
  const read = (k, d) => { try { return JSON.parse(localStorage.getItem(k)) || d; } catch { return d; } };
  const dayKey = (t = Date.now()) => { const d = new Date(t); return `${d.getFullYear()}-${d.getMonth() + 1}-${d.getDate()}`; };
  const KINDS = [["ALL", "Alles gemischt", "Wörter, Ausdrücke und Redemittel", "🎯"], ["word", "Wörter", "Mit Artikel und Bild", "📚"],
    ["nv", "Nomen + Verb", "Was passt zusammen?", "🧩"], ["rm", "Redemittel", "Was sagt man, wenn …?", "💬"]];

  // ---------- decks ----------
  const mine = window.FLASHCARDS?.kap900 || { cards: [], sources: {} };
  const DECKS = [...Object.values(window.KARTEN_BOOK).map(d => ({ nr: d.chapter, name: `Kapitel ${d.chapter}`, title: d.title, deck: d })),
    { nr: MINE, name: "Meine Wörter", title: "Aus Artikeln, Videos und dem Alltag", deck: mine }];
  window.FLASHCARDS = Object.fromEntries(DECKS.map(d => ["kap" + d.nr, d.deck]));
  // "Meine Wörter" = own cards + cards of the book that were also met elsewhere (one card, one progress).
  const items = Object.fromEntries(DECKS.map(d => [d.nr, d.deck.cards.map(c => ({ nr: d.nr, c, key: d.nr + ":" + c.id }))]));
  for (const x of mine.shared || []) {
    const it = (items[x.kap] || []).find(i => i.c.id === x.id);
    if (!it) continue;
    it.c.src = x.src; window.KARTEN_BOOK["kap" + x.kap].sources = mine.sources;
    items[MINE].push(it);
  }
  const mineKeys = new Set(items[MINE].map(i => i.key));
  // Every card once, even if it belongs to two chosen sections.
  const itemsOf = nrs => [...new Map(nrs.flatMap(nr => items[nr]).map(i => [i.key, i])).values()];
  const byNr = Object.fromEntries(DECKS.map(d => [d.nr, d]));
  const engineData = d => ({ config: { unitLabel: d.name }, vocabData: [], tasksById: d.deck.tasks || {} });

  // ---------- state ----------
  let A = { sel: null, kind: "ALL", newPerDay: 15, goal: 20, shuffle: false, ...read(KEY, {}) };
  const keep = () => { try { localStorage.setItem(KEY, JSON.stringify(A)); } catch { /* ignore */ } };
  let tab = "heute", studying = false, query = "", scope = "mine";
  const progress = nr => { const S = read(`netzwerk_v2_fc_kap${nr}`, {}); return { cards: S.cards || {}, days: S.days || {} }; };
  // Until something is chosen: the chapters already started, or Kapitel 1.
  function selected() {
    if (A.sel) return A.sel.filter(n => byNr[n]);
    const begun = DECKS.filter(d => d.nr !== MINE && Object.keys(progress(d.nr).cards).length).map(d => d.nr);
    return [...(begun.length ? begun : [1]), MINE];
  }
  const kindOk = (c, k = A.kind) => k === "ALL" || c.kind === k;
  const freshToday = (P, nrs) => nrs.reduce((n, nr) => n + (P[nr].days[dayKey()]?.fresh || 0), 0);
  function newPerDay(P) { const x = activePlan(P); return x ? x.days[0].fresh : A.newPerDay; }
  const freshLeft = P => Math.max(0, newPerDay(P) - freshToday(P, DECKS.map(d => d.nr)));
  const allProgress = () => Object.fromEntries(DECKS.map(d => [d.nr, progress(d.nr)]));
  function count(P, nrs, kind) {
    const eod = new Date().setHours(23, 59, 59, 999), r = { all: 0, fresh: 0, learn: 0, due: 0, known: 0 };
    for (const { nr, c } of itemsOf(nrs)) {
      if (!kindOk(c, kind)) continue;
      const s = P[nr].cards[c.id];
      r.all++;
      if (!s) r.fresh++; else if (s.q === "learn") r.learn++; else { if (s.due <= eod) r.due++; if (s.ivl >= 1) r.known++; }
    }
    return r;
  }
  // Cards finished today: known, so the next date is "today + interval". A card that is repeated in the same session counts once.
  const finishedToday = (P, nrs) => itemsOf(nrs).filter(({ nr, c }) => { const s = P[nr].cards[c.id]; return s?.q === "review" && dayKey(s.due - s.ivl * DAY) === dayKey(); }).length;
  // ---------- history: answers per day; right / almost / wrong are counted since December 2026, older days only have the number ----------
  let histDays = 7, histPick = 0;   // histPick: days ago
  function dayStat(P, ago) {
    const t = new Date(); t.setHours(12, 0, 0, 0); t.setDate(t.getDate() - ago);
    const r = { ago, date: t, done: 0, fresh: 0, right: 0, almost: 0, wrong: 0 }, k = dayKey(t);
    for (const d of DECKS) { const x = P[d.nr].days[k]; if (x) for (const f of ["done", "fresh", "right", "almost", "wrong"]) r[f] += x[f] || 0; }
    r.open = Math.max(0, r.done - r.right - r.almost - r.wrong);
    return r;
  }
  function historyHtml(P) {
    const list = Array.from({ length: histDays }, (_, i) => dayStat(P, histDays - 1 - i)), max = Math.max(1, ...list.map(d => d.done));
    const cur = list.find(d => d.ago === histPick) || list[list.length - 1], rated = cur.right + cur.almost + cur.wrong;
    const seg = (n, cls) => n ? `<i class="${cls}" style="flex-grow:${n}"></i>` : "";
    const bar = d => `<button type="button" class="ka-hb ${d === cur ? "on" : ""}" data-hday="${d.ago}" aria-pressed="${d === cur}" aria-label="${showDate(d.date)}: ${d.done} Antworten">
      ${histDays === 7 ? `<b>${d.done || ""}</b>` : ""}<span class="ka-hc"><span class="ka-hf" style="height:${d.done ? Math.max(5, 100 * d.done / max) : 0}%">${seg(d.open, "o")}${seg(d.wrong, "w")}${seg(d.almost, "a")}${seg(d.right, "r")}</span></span>
      <small>${histDays === 7 ? showDate(d.date, { weekday: "short" }).slice(0, 2) : (d.ago % 7 ? "" : d.date.getDate() + ".")}</small></button>`;
    const cell = (n, t, cls) => `<div><b class="${cls}">${n}</b><span>${t}</span></div>`;
    const sum = list.reduce((n, d) => n + d.done, 0), active = list.filter(d => d.done).length;
    return `<div class="ka-hist"><div class="ka-hh"><b>Deine Antworten</b><span>${[7, 30].map(n => `<button type="button" class="${histDays === n ? "on" : ""}" data-hist="${n}" aria-pressed="${histDays === n}">${n} Tage</button>`).join("")}</span></div>
      <div class="ka-hbars ${histDays === 7 ? "" : "is-month"}">${list.map(bar).join("")}</div>
      <div class="ka-hd"><p><b>${cur.ago === 0 ? "Heute" : cur.ago === 1 ? "Gestern" : showDate(cur.date)}</b> · ${cur.done === 1 ? "1 Antwort" : cur.done + " Antworten"}${rated ? ` · ${Math.round(100 * cur.right / rated)} % gewusst` : ""}</p>
        ${rated ? `<div class="ka-hn">${cell(cur.right, "Gewusst", "r")}${cell(cur.almost, "Fast", "a")}${cell(cur.wrong, "Nicht gewusst", "w")}</div>` : ""}
        ${cur.open ? `<small>${rated ? `${cur.open} Antworten davon ohne Ergebnis (vor dem Update).` : "Für diesen Tag ist nur die Zahl gespeichert."}</small>` : ""}</div>
      <small class="ka-hs">${histDays} Tage: ${sum} Antworten an ${active === 1 ? "1 Lerntag" : active + " Lerntagen"}</small></div>`;
  }
  // ---------- study plan ----------
  // { nrs, start, end, days: [weekdays], time }, saved inside the progress of "Meine Wörter" as a list with one entry:
  // so it travels with the account like the progress itself. Days are recalculated every day, a missed day is spread over the rest.
  const PLAN_KEY = `netzwerk_v2_fc_kap${MINE}`;
  const iso = d => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
  const dateOf = s => { const [y, m, d] = s.split("-").map(Number); return new Date(y, m - 1, d, 12); };
  const plus = (d, n) => { const x = new Date(d); x.setDate(x.getDate() + n); return x; };
  const dayNo = d => Math.round(Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()) / DAY);
  const showDate = (d, o = { weekday: "short", day: "numeric", month: "short" }) => d.toLocaleDateString("de-DE", o);
  const getPlan = () => read(PLAN_KEY, {}).plan?.[0] || null;
  function setPlan(plan) {
    const S = { cards: {}, days: {}, ...read(PLAN_KEY, {}) };
    S.plan = plan ? [plan] : []; S._updatedAt = Date.now();
    try { localStorage.setItem(PLAN_KEY, JSON.stringify(S)); } catch { /* ignore */ }
    window.NetzwerkCloud?.notifyLocalSave();
  }
  function planInfo(plan, P) {
    const list = itemsOf([...plan.nrs].filter(n => items[n]).sort((a, b) => a - b)), now = new Date(), end = dateOf(plan.end), span = dayNo(end) - dayNo(now) + 1;
    const unseen = arrange(list.filter(i => !P[i.nr].cards[i.c.id]), i => plan.nrs.includes(MINE) && mineKeys.has(i.key));
    const info = { list, unseen: unseen.length, seen: list.length - unseen.length, span, over: span < 1, days: [] };
    if (info.over) return info;
    // The last days are only for reviewing.
    info.buffer = span >= 14 ? 3 : span >= 6 ? 1 : 0;
    const days = Array.from({ length: span }, (_, i) => ({ date: plus(now, i), study: plan.days.includes(plus(now, i).getDay()), fresh: 0, review: 0 }));
    let slots = days.filter((d, i) => d.study && i < span - info.buffer);
    if (!slots.length) slots = days.filter(d => d.study);
    if (!slots.length) slots = [days[0]];
    const today = freshToday(P, [...new Set(list.map(i => i.nr))]);
    info.today = today;
    let left = unseen.length + today, at = 0;
    const nextStudy = i => { while (i < span && !days[i].study) i++; return i; };
    const reviews = (i, ivl) => { for (i += ivl; i < span; i += ivl) { const j = nextStudy(i); if (j < span) days[j].review++; ivl = Math.max(ivl + 1, Math.round(ivl * 2.5)); } };
    slots.forEach((d, k) => {
      d.fresh = Math.ceil(left / (slots.length - k)); left -= d.fresh;
      const n = d === days[0] ? Math.max(0, d.fresh - today) : d.fresh, part = unseen.slice(at, at += n);
      d.nrs = [...new Set(part.map(i => plan.nrs.includes(i.nr) ? i.nr : MINE))];
      for (let x = 0; x < d.fresh; x++) reviews(days.indexOf(d), 1);
    });
    for (const i of list) {
      const s = P[i.nr].cards[i.c.id];
      if (!s || (s.q === "review" && s.ivl === 1 && s.reps <= 2 && dayNo(new Date(s.due)) === dayNo(now) + 1)) continue;   // learned today: counted above
      const at0 = Math.max(0, dayNo(new Date(s.due || Date.now())) - dayNo(now)), j = nextStudy(at0);
      if (j < span) { days[j].review++; reviews(j, Math.max(3, Math.round((s.ivl || 1) * 2.5))); }
    }
    days.forEach(d => { d.min = Math.ceil(d.fresh * .5 + d.review * .2); });
    return { ...info, days, perDay: Math.max(...slots.map(d => d.fresh)), studyDays: slots.length };
  }
  // The plan sets the number of new cards while it runs and at least one of its sections is chosen.
  function activePlan(P) {
    const plan = getPlan();
    if (!plan || !plan.nrs.some(n => selected().includes(n))) return null;
    const x = planInfo(plan, P);
    return x.over ? null : x;
  }

  // New cards: the book in its order, and every second one from "Meine Wörter" as long as there are some.
  function arrange(list, own) {
    const a = list.filter(x => !own(x)), b = list.filter(own), out = [];
    while (a.length || b.length) { if (a.length) out.push(a.shift()); if (b.length) out.push(b.shift()); }
    return out;
  }
  const mixed = list => list.map(x => [Math.random(), x]).sort((a, b) => a[0] - b[0]).map(x => x[1]);
  const isMine = c => mineKeys.has(c.ctx.nr + ":" + c.id);
  function pickNew(cards) {
    const P = allProgress(), order = l => A.shuffle ? mixed(l) : arrange(l, c => selected().includes(MINE) && isMine(c));
    const first = activePlan(P) ? new Set(itemsOf(getPlan().nrs).map(i => i.key)) : null, inPlan = c => !first || first.has(c.ctx.nr + ":" + c.id);
    return [...order(cards.filter(inPlan)), ...order(cards.filter(c => !inPlan(c)))].slice(0, freshLeft(P));
  }
  function selName(nrs) {
    const n = nrs.filter(x => x !== MINE).sort((a, b) => a - b), parts = [];
    if (n.length === 12) parts.push("Alle Kapitel");
    else if (n.length) {
      const runs = [];
      n.forEach(x => { const l = runs[runs.length - 1]; if (l && l[1] === x - 1) l[1] = x; else runs.push([x, x]); });
      parts.push("Kapitel " + runs.map(([a, b]) => a === b ? a : b === a + 1 ? `${a}, ${b}` : `${a}–${b}`).join(", "));
    }
    if (nrs.includes(MINE)) parts.push("Meine Wörter");
    return parts.join(" + ") || "Nichts ausgewählt";
  }

  // ---------- where am I? (a refresh comes back to the same page and card; a new start of the app begins at Heute) ----------
  const HERE = "netzwerk_karten_here";
  let running = null;
  function remember() {
    try { sessionStorage.setItem(HERE, JSON.stringify({ tab, query, scope, draft, running, y: scrollY })); } catch { /* ignore */ }
  }
  addEventListener("pagehide", remember);
  document.addEventListener("visibilitychange", remember);
  function comeBack() {
    let h = null; try { h = JSON.parse(sessionStorage.getItem(HERE)); } catch { /* ignore */ }
    if (!h) return render();
    if (TABS.some(t => t[0] === h.tab)) tab = h.tab;
    query = h.query || ""; scope = h.scope || "mine"; draft = h.draft || null;
    render(); scrollTo(0, h.y || 0);
    if (h.running) study({ ...h.running, back: h.running });
  }
  const keyOf = c => c.ctx.nr + ":" + c.id;

  // ---------- study ----------
  function study(opts = {}) {
    const list = itemsOf(opts.nrs || selected()).filter(i => opts.browseAll || kindOk(i.c)), keys = new Set(list.map(i => i.key));
    const nrs = [...new Set(list.map(i => i.nr))].sort((a, b) => a - b);
    if (!nrs.length) return;
    studying = true; document.body.classList.add("is-study"); view.innerHTML = "<div></div>"; scrollTo(0, 0);
    const old = opts.back, place = old && new Map((old.order || []).map((k, i) => [k, i]));
    const byPlace = l => [...l].sort((a, b) => (place.get(keyOf(a)) ?? 1e9) - (place.get(keyOf(b)) ?? 1e9));
    const back = () => { studying = false; running = null; document.body.classList.remove("is-study"); render(); };
    const n = window.Karteikarten.session(view.firstChild, {
      chapters: nrs.map(nr => ({ nr, data: engineData(byNr[nr]) })), filter: c => keys.has(c.ctx.nr + ":" + c.id), pickNew: old?.order ? l => byPlace(l).slice(0, freshLeft(allProgress())) : pickNew, goal: activePlan(allProgress()) ? Infinity : A.goal,
      browse: opts.browse, startAt: old ? c => keyOf(c) === old.card : opts.startAt, shuffle: A.shuffle && !opts.startAt,
      order: old?.order && byPlace, stats: old?.stats,
      onCard: (c, q) => {
        running = { nrs: opts.nrs, browse: opts.browse, browseAll: opts.browseAll, card: keyOf(c), order: q.browse ? q.list.map(keyOf) : [keyOf(c), ...q.queue.map(keyOf)],
          stats: q.browse ? null : { answered: q.answered, right: q.right, combo: q.combo, t0: q.t0 } };
        remember();
      }, onQuit: back,
      onEnd: s => { back(); done(s); },
      goToTask: (id, nr) => { location.href = `Kapitel%20${nr}%20v2.html?modus=lernen&task=${encodeURIComponent(id)}`; }
    });
    if (!n) back();
  }
  function done(s) {
    const tile = (n, t) => `<div class="kk-tile"><b>${n}</b><span>${t}</span></div>`;
    view.innerHTML = `<div class="kk kk-done">${ico("🏆", "kk-trophy")}<h3>Super gemacht!</h3><p>Für heute ist alles wiederholt.</p>
      <div class="kk-tiles">${tile(s.n, "Karten gelernt")}${tile(s.pct + "%", "gewusst")}${tile(s.mins + " Min", "Lernzeit")}${tile(s.tomorrow, "Karten morgen")}</div>
      <div class="kk-startbar"><button type="button" class="kk-go" data-tab="heute">Zur Übersicht</button></div></div>`;
  }

  // ---------- Heute ----------
  function heute() {
    const P = allProgress(), nrs = selected(), c = count(P, nrs, A.kind), fresh = Math.min(c.fresh, freshLeft(P)), total = fresh + c.learn + c.due;
    const doneOn = t => DECKS.reduce((n, d) => n + (P[d.nr].days[dayKey(t)]?.done || 0), 0);
    const today = doneOn(Date.now()), h = new Date().getHours();
    // With a plan the ring shows the cards of today (new + repeat), without one the Tagesziel from the settings.
    const all = count(P, nrs, "ALL"), ringDone = activePlan(P) ? finishedToday(P, nrs) : today;
    const ringGoal = activePlan(P) ? ringDone + Math.min(all.fresh, freshLeft(P)) + all.learn + all.due : A.goal, part = ringGoal ? Math.min(1, ringDone / ringGoal) : 1;
    let streak = 0; for (let t = today ? Date.now() : Date.now() - DAY; doneOn(t); t -= DAY) streak++;
    const WD = ["So", "Mo", "Di", "Mi", "Do", "Fr", "Sa"];
    view.innerHTML = `<div class="kk kk-home">
      <div class="kk-hero"><div><div class="kk-greet">${h < 11 ? "Guten Morgen! ☀️" : h < 18 ? "Hallo! Schön, dass du da bist." : "Guten Abend! 🌙"}</div>
        <div class="kk-big">${total ? `${total} ${total === 1 ? "Karte" : "Karten"}` : "Alles erledigt!"}</div>
        <div class="kk-hint">${total ? total < 6 ? "ca. 1 Minute" : `ca. ${Math.round(total * .25)} Minuten` : "Komm morgen wieder. 🧠"}</div></div>
        <div class="kk-ring" role="img" aria-label="Heute ${ringDone} von ${ringGoal} Karten"><svg viewBox="0 0 112 112" width="112" height="112"><circle cx="56" cy="56" r="48" fill="none" stroke="rgba(255,255,255,.22)" stroke-width="11"/><circle cx="56" cy="56" r="48" fill="none" stroke="#fde68a" stroke-width="11" stroke-linecap="round" stroke-dasharray="301.6" stroke-dashoffset="${301.6 * (1 - part)}"/></svg>
        <div class="kk-ring-lbl">${ringGoal ? `<b>${ringDone}</b><span>von ${ringGoal}</span><span>heute</span>` : "<b>✓</b><span>heute frei</span>"}</div></div></div>
      <button type="button" class="ka-sel" data-tab="auswahl"><span><small>Du lernst</small><b>${esc(selName(nrs))}</b></span><em>Ändern</em></button>
      ${planCard(P)}
      <div class="kk-stats"><div class="kk-stat is-new"><b>${fresh}</b><span>Neu</span></div><div class="kk-stat is-learn"><b>${c.learn}</b><span>Im Lernen</span></div><div class="kk-stat is-due"><b>${c.due}</b><span>Wiederholen</span></div></div>
      <div class="kk-streak">${ico(streak ? "🔥" : "🌱", "fc-ico")}<div><b>${streak === 1 ? "1 Tag" : streak + " Tage"}</b><div class="kk-sub">Lernserie</div></div>
        <div class="kk-days">${[6, 5, 4, 3, 2, 1, 0].map(k => { const t = Date.now() - k * DAY; return `<span class="kk-d ${doneOn(t) ? "on" : ""} ${k ? "" : "today"}">${WD[new Date(t).getDay()]}</span>`; }).join("")}</div></div>
      ${historyHtml(P)}
      <div class="kk-h3">Reihenfolge der Karten</div>
      <div class="ka-quick">${[["", "Wie im Buch"], ["1", "Gemischt"]].map(([v, t]) => `<button type="button" class="kk-chip ${A.shuffle === !!v ? "on" : ""}" data-shuffle="${v}" aria-pressed="${A.shuffle === !!v}">${t}</button>`).join("")}</div>
      <div class="kk-h3">Was möchtest du üben?</div>
      <div class="kk-decks">${KINDS.map(([k, t, s, i]) => { const x = count(P, nrs, k); return x.all || k === "ALL" ? `<button type="button" class="kk-deck ${A.kind === k ? "on" : ""}" data-kind="${k}" aria-pressed="${A.kind === k}"><span class="kk-deck-ic">${ico(i)}</span>
        <span class="ka-grow"><span class="kk-deck-t">${t}</span><span class="kk-deck-s">${s}</span><span class="kk-bar"><i style="width:${x.all ? 100 * x.known / x.all : 0}%"></i></span></span>
        <span class="kk-deck-cnt"><b>${x.known}</b>/${x.all}<br>gelernt</span></button>` : ""; }).join("")}</div>
      <div class="kk-startbar"><button type="button" class="kk-go" data-do="start" ${total ? "" : "disabled"}>${total ? `Los geht's · ${total} ${total === 1 ? "Karte" : "Karten"}` : c.all ? "Für heute fertig 🎉" : "Wähle zuerst Kapitel aus"}</button></div>
      ${c.all ? `<button type="button" class="kk-browse" data-do="browse">${ico("📖")} Alle ${c.all} Karten durchblättern</button>` : ""}</div>`;
  }

  // ---------- Plan ----------
  const WDAYS = [[1, "Mo"], [2, "Di"], [3, "Mi"], [4, "Do"], [5, "Fr"], [6, "Sa"], [0, "So"]], BY = ["SU", "MO", "TU", "WE", "TH", "FR", "SA"];
  let draft = null;
  const daysText = n => n === 1 ? "1 Tag" : `${n} Tage`;
  function planCard(P) {
    const plan = getPlan();
    if (!plan) return `<button type="button" class="ka-sel ka-plan" data-tab="plan"><span><small>Lernplan</small><b>Bis wann möchtest du fertig sein?</b></span><em>Planen</em></button>`;
    const x = planInfo(plan, P), on = plan.nrs.every(n => selected().includes(n));
    const text = x.over ? "Der Plan ist zu Ende" : !x.unseen ? "Alle neuen Karten geschafft 🎉" : x.days[0].fresh > x.today ? `Heute noch ${x.days[0].fresh - x.today} neue Karten` : x.days[0].fresh ? "Neue Karten für heute geschafft ✅" : "Heute nur wiederholen";
    return `<button type="button" class="ka-sel ka-plan" data-tab="plan"><span><small>Lernplan · ${x.over ? "bis " + showDate(dateOf(plan.end)) : "noch " + daysText(x.span)}</small><b>${text}</b></span><em>Ansehen</em></button>
      ${on || x.over ? "" : `<button type="button" class="ka-warn" data-do="plansel">Nicht alle Kapitel aus deinem Plan sind ausgewählt. Jetzt auswählen ›</button>`}`;
  }
  function previewHtml() {
    if (!draft.nrs.length) return `<p class="ka-warn">Wähle mindestens ein Kapitel aus.</p>`;
    if (!draft.days.length) return `<p class="ka-warn">Wähle mindestens einen Lerntag aus.</p>`;
    if (!draft.end || dayNo(dateOf(draft.end)) <= dayNo(new Date())) return `<p class="ka-warn">Wähle ein Datum in der Zukunft.</p>`;
    const x = planInfo(draft, allProgress());
    if (!x.unseen) return `<div class="ka-sum"><b>Du kennst schon alle ${x.list.length} Karten.</b><span>Der Plan erinnert dich an die Wiederholungen.</span></div>`;
    const study = x.days.filter(d => d.study), avg = Math.round(study.reduce((n, d) => n + d.min, 0) / Math.max(1, study.length));
    let tip = "";
    if (x.perDay > 30) {   // first date with about 20 new cards a day
      let e = dateOf(draft.end), y = x;
      for (let i = 0; i < 700 && y.perDay > 20; i++) { e = plus(e, 1); y = quick(e); }
      tip = `<p class="ka-warn">Das ist sehr viel für jeden Tag. Mit 20 neuen Karten pro Lerntag bist du am ${showDate(e, { day: "numeric", month: "long", year: "numeric" })} fertig.<button type="button" class="kk-chip" data-end="${iso(e)}">Dieses Datum nehmen</button></p>`;
    }
    return `<div class="ka-sum"><b>${x.perDay} neue Karten pro Lerntag</b><span>${x.unseen} neue Karten in ${x.studyDays} Lerntagen · ungefähr ${avg} Minuten pro Tag mit Wiederholungen${x.buffer ? ` · die letzten ${daysText(x.buffer)} nur zum Wiederholen` : ""}</span></div>${tip}`;
    function quick(e) {
      const span = dayNo(e) - dayNo(new Date()) + 1, buf = span >= 14 ? 3 : span >= 6 ? 1 : 0; let n = 0;
      for (let i = 0; i < span - buf; i++) if (draft.days.includes(plus(new Date(), i).getDay())) n++;
      return { perDay: Math.ceil(x.unseen / Math.max(1, n)) };
    }
  }
  function planForm() {
    view.innerHTML = `<div class="kk"><h2 class="ka-h">Dein Lernplan</h2>
      <div class="kk-h3">Was möchtest du schaffen?</div><div class="ka-units">${[...DECKS].map(d => `<button type="button" class="kk-chip ${draft.nrs.includes(d.nr) ? "on" : ""}" data-pnr="${d.nr}" aria-pressed="${draft.nrs.includes(d.nr)}">${d.nr === MINE ? "Meine Wörter" : "Kap. " + d.nr}</button>`).join("")}</div>
      <label class="ka-field"><span>Fertig bis</span><input type="date" id="pEnd" min="${iso(plus(new Date(), 1))}" value="${draft.end}"></label>
      <div class="kk-h3">An welchen Tagen lernst du?</div><div class="ka-units">${WDAYS.map(([n, t]) => `<button type="button" class="kk-chip ka-wd ${draft.days.includes(n) ? "on" : ""}" data-pday="${n}" aria-pressed="${draft.days.includes(n)}">${t}</button>`).join("")}</div>
      <label class="ka-field"><span>Erinnerung um</span><input type="time" id="pTime" value="${draft.time}"></label>
      <div id="pPrev">${previewHtml()}</div>
      <div class="kk-startbar"><button type="button" class="kk-go" data-do="plansave">Plan speichern</button></div>
      ${getPlan() ? `<button type="button" class="kk-browse" data-do="plancancel">Abbrechen</button>` : ""}</div>`;
    $("pEnd").addEventListener("change", e => { draft.end = e.target.value; $("pPrev").innerHTML = previewHtml(); });
    $("pTime").addEventListener("change", e => { draft.time = e.target.value || "18:00"; });
  }
  function plan() {
    const saved = getPlan();
    if (draft || !saved) {
      draft = draft || { nrs: selected(), end: iso(plus(new Date(), 28)), days: [0, 1, 2, 3, 4, 5, 6], time: "18:00" };
      return planForm();
    }
    const x = planInfo(saved, allProgress()), pct = Math.round(100 * x.seen / Math.max(1, x.list.length));
    const names = nrs => nrs.map(n => n === MINE ? "Meine Wörter" : "Kap. " + n).join(", ");
    const row = (d, i) => `<li class="${i ? "" : "today"} ${d.study ? "" : "free"}"><b>${i ? showDate(d.date) : "Heute"}</b><span>${!d.study ? "frei" : d.fresh ? `${d.fresh} neu${d.review ? ` + ca. ${d.review} wiederholen` : ""}` : d.review ? `ca. ${d.review} wiederholen` : "nichts Neues"}${!A.shuffle && d.study && d.nrs?.length ? `<small>${names(d.nrs)}</small>` : ""}</span><em>${d.study && d.min ? d.min + " Min" : ""}</em></li>`;
    view.innerHTML = `<div class="kk"><h2 class="ka-h">${esc(selName(saved.nrs))}</h2>
      <div class="ka-sum"><b>${x.over ? "Der Plan ist zu Ende" : `Noch ${daysText(x.span)} bis ${showDate(dateOf(saved.end), { day: "numeric", month: "long" })}`}</b>
        <span>${x.seen} von ${x.list.length} Karten gelernt (${pct} %)</span><span class="kk-bar"><i style="width:${pct}%"></i></span>
        ${x.over || !x.unseen ? "" : "<span>Verpasst du einen Tag, verteilt der Plan die Karten neu.</span>"}</div>
      ${x.over ? "" : `<div class="kk-h3">Erinnerung um ${esc(saved.time)} Uhr</div>
        <p class="kk-sub ka-p">Trag deine Lerntage in den Kalender ein. Dann erinnert dich dein Handy, auch ohne Internet. Hast du den Plan geändert? Dann lösch zuerst den alten Termin im Kalender.</p>
        <div class="ka-quick"><button type="button" class="kk-chip" data-do="ics">Kalender-Datei (iPhone)</button><a class="kk-chip" href="${esc(googleLink(saved))}" target="_blank" rel="noopener">Google Kalender</a></div>
        <div class="kk-h3">Die nächsten Tage</div><ul class="ka-days">${x.days.slice(0, 14).map(row).join("")}</ul>`}
      <button type="button" class="kk-browse" data-do="planedit">${x.over ? "Neuer Plan" : "Plan ändern"}</button>
      <button type="button" class="kk-reset" data-do="plandel">Plan löschen</button></div>`;
  }
  // Reminder: a repeating event on the days of the plan until its end.
  function eventOf(p) {
    const [h, m] = p.time.split(":").map(Number); let d = new Date();
    if (d.getHours() * 60 + d.getMinutes() >= h * 60 + m) d = plus(d, 1);
    while (!p.days.includes(d.getDay())) d = plus(d, 1);
    const day = iso(d).replace(/-/g, ""), t = n => `${String(Math.floor(n / 60) % 24).padStart(2, "0")}${String(n % 60).padStart(2, "0")}00`;
    const late = h * 60 + m + 15 >= 1440;
    return { start: `${day}T${t(h * 60 + m)}`, end: late ? `${day}T235900` : `${day}T${t(h * 60 + m + 15)}`, rule: `RRULE:FREQ=WEEKLY;BYDAY=${[...p.days].sort().map(n => BY[n]).join(",")};UNTIL=${p.end.replace(/-/g, "")}T235959`,
      title: "Karteikarten lernen", link: new URL("karten/", document.baseURI).href };
  }
  function googleLink(p) {
    const e = eventOf(p), q = new URLSearchParams({ action: "TEMPLATE", text: e.title, dates: `${e.start}/${e.end}`, details: e.link, recur: e.rule + "Z", ctz: Intl.DateTimeFormat().resolvedOptions().timeZone });
    return "https://calendar.google.com/calendar/render?" + q;
  }
  function icsText(p) {
    const e = eventOf(p), stamp = new Date().toISOString().replace(/[-:]|\.\d+/g, "");
    return ["BEGIN:VCALENDAR", "VERSION:2.0", "PRODID:-//Karten//Netzwerk A2//DE", "BEGIN:VEVENT", `UID:lernplan-${p.start}-${p.end}@karten`, `DTSTAMP:${stamp}`, `DTSTART:${e.start}`, `DTEND:${e.end}`, e.rule,
      `SUMMARY:${e.title}`, `URL:${e.link}`, "BEGIN:VALARM", "ACTION:DISPLAY", `DESCRIPTION:${e.title}`, "TRIGGER:PT0M", "END:VALARM", "END:VEVENT", "END:VCALENDAR", ""].join("\r\n");
  }
  function saveIcs() {
    const a = document.createElement("a");
    a.href = URL.createObjectURL(new Blob([icsText(getPlan())], { type: "text/calendar;charset=utf-8" })); a.download = "lernplan.ics";
    document.body.append(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(a.href), 60000);
  }
  function planClick(d) {
    const y = scrollY, toggle = (list, n) => list.includes(n) ? list.filter(x => x !== n) : [...list, n];
    if (d.pnr) draft.nrs = toggle(draft.nrs, +d.pnr);
    else if (d.pday) draft.days = toggle(draft.days, +d.pday);
    else if (d.end) draft.end = d.end;
    else if (d.do === "planedit") draft = { ...getPlan(), ...(dayNo(dateOf(getPlan().end)) <= dayNo(new Date()) ? { end: iso(plus(new Date(), 28)) } : {}) };
    else if (d.do === "plancancel") draft = null;
    else if (d.do === "plandel") { if (!confirm("Den Lernplan löschen? Dein Lernstand bleibt erhalten.")) return true; setPlan(null); }
    else if (d.do === "ics") { saveIcs(); return true; }
    else if (d.do === "plansel") { A.sel = [...new Set([...selected(), ...getPlan().nrs])].sort((a, b) => a - b); keep(); }
    else if (d.do === "plansave") {
      if (!draft.nrs.length || !draft.days.length || !draft.end || dayNo(dateOf(draft.end)) <= dayNo(new Date())) return $("pPrev").scrollIntoView({ block: "center" }), true;
      setPlan({ nrs: [...draft.nrs].sort((a, b) => a - b), start: iso(new Date()), end: draft.end, days: draft.days, time: draft.time });
      A.sel = [...draft.nrs].sort((a, b) => a - b); keep(); draft = null; render(); scrollTo(0, 0); return true;
    } else return false;
    render(); scrollTo(0, /^plan(edit|cancel|del)$/.test(d.do || "") ? 0 : y); return true;
  }

  // ---------- Auswahl ----------
  function auswahl() {
    const P = allProgress(), sel = new Set(selected());
    const row = d => { const x = count(P, [d.nr], "ALL"); return `<label class="ka-row ${d.nr === MINE ? "is-mine" : ""}"><input type="checkbox" data-sel="${d.nr}" ${sel.has(d.nr) ? "checked" : ""}>
      <span class="ka-nr">${d.nr === MINE ? "★" : d.nr}</span><span class="ka-grow"><b>${esc(d.nr === MINE ? d.name : d.title || d.name)}</b><small>${x.known} von ${x.all} gelernt</small><span class="kk-bar"><i style="width:${x.all ? 100 * x.known / x.all : 0}%"></i></span></span></label>`; };
    view.innerHTML = `<div class="kk"><h2 class="ka-h">Welche Karten möchtest du lernen?</h2>
      <div class="ka-quick"><button type="button" class="kk-chip" data-all="1">Alle</button><button type="button" class="kk-chip" data-all="">Keine</button></div>
      <div class="kk-h3">Nicht aus dem Buch</div>${row(byNr[MINE])}
      <div class="kk-h3">Netzwerk neu A2</div>${DECKS.filter(d => d.nr !== MINE).map(row).join("")}
      <div class="kk-startbar"><button type="button" class="kk-go" data-tab="heute" ${sel.size ? "" : "disabled"}>${sel.size ? "Fertig" : "Wähle mindestens eins aus"}</button></div></div>`;
  }

  // ---------- Wörter ----------
  const label = c => c.kind === "rm" ? c.de || c.b.replace(/[{}]/g, "") : c.de;
  const plain = s => String(s || "").toLowerCase().replace(/\|/g, "");
  function wordHtml(c) {
    const m = /^(der|die|das)\s+([^,]+)/.exec(c.de || "");
    return m && c.kind === "word" ? `<b class="c-${m[1]}">${m[1]} ${esc(m[2])}</b>` : `<b>${esc(String(label(c)).split(c.kind === "word" ? "," : "\n")[0].replace(/\|/g, ""))}</b>`;
  }
  function listHtml() {
    const P = allProgress(), q = plain(query).trim();
    const decks = scope === "mine" ? [byNr[MINE]] : [byNr[MINE], ...DECKS.filter(d => d.nr !== MINE)];
    const row = (d, { nr, c }) => { const s = P[nr].cards[c.id], st = !s ? "Neu" : s.ivl >= 1 && s.q !== "learn" ? "Gelernt" : "Im Lernen";
      return `<button type="button" class="ka-word" data-card="${nr}:${esc(c.id)}" data-nr="${d.nr}"><span class="ka-wi">${ico(Array.from(new Intl.Segmenter("de").segment(c.i || "💬"))[0].segment)}</span>
        <span class="ka-grow">${wordHtml(c)}<small>${esc(c.p || c.a)}</small></span>${d.nr === MINE && nr !== MINE ? `<i class="ka-st">Kap. ${nr}</i>` : ""}<i class="ka-st s-${st[0]}">${st}</i></button>`; };
    let left = 150, hits = 0;
    const out = decks.map(d => {
      const found = items[d.nr].filter(({ c }) => !q || plain([c.de, c.b, c.ar, c.alt].join(" ")).includes(q));
      hits += found.length;
      const groups = d.nr === MINE ? Object.entries(d.deck.sources).sort((a, b) => String(b[1].date).localeCompare(String(a[1].date))).map(([id, s]) => [s, found.filter(i => i.c.src === id)]) : [[{ title: `${d.name} · ${d.title}` }, found]];
      return groups.map(([s, cards]) => {
        const show = cards.slice(0, left); left -= show.length;
        return show.length ? `<div class="kk-h3">${esc(s.title)} <small>${cards.length}</small>${/^https?:/.test(s.url || "") ? ` <a href="${esc(s.url)}" target="_blank" rel="noopener">Öffnen ›</a>` : ""}</div>${show.map(c => row(d, c)).join("")}` : "";
      }).join("");
    }).join("");
    return (out || `<div class="kk-empty">${q ? `„${esc(query)}“ gibt es hier noch nicht.` : "Noch keine Wörter."}</div>`) + (hits > 150 ? `<div class="kk-empty">Such nach einem Wort, um mehr zu sehen (${hits} Karten).</div>` : "");
  }
  function woerter() {
    view.innerHTML = `<div class="kk"><input type="search" class="ka-search" id="q" placeholder="Wort suchen (Deutsch oder Arabisch)" value="${esc(query)}" autocomplete="off" autocapitalize="off">
      <div class="ka-quick">${[["mine", "Meine Wörter"], ["all", "Alle Wörter"]].map(([k, t]) => `<button type="button" class="kk-chip ${scope === k ? "on" : ""}" data-scope="${k}">${t}</button>`).join("")}</div>
      <div id="list">${listHtml()}</div></div>`;
    $("q").addEventListener("input", e => { query = e.target.value; $("list").innerHTML = listHtml(); });
  }

  // ---------- settings ----------
  let installEvt = null;
  addEventListener("beforeinstallprompt", e => { e.preventDefault(); installEvt = e; });
  function settings() {
    let sh = $("sheet");
    if (!sh) {
      sh = document.createElement("div"); sh.id = "sheet"; document.body.append(sh);
      sh.addEventListener("click", async e => {
        const b = e.target.closest("button");
        if (b?.dataset.set) { A[b.dataset.set] = +b.dataset.val; keep(); return settings(); }
        if (b?.dataset.install) { const x = installEvt; installEvt = null; await x.prompt(); return settings(); }
        if (b || e.target === sh) { sh.className = "kk-hidden"; render(); }
      });
    }
    const chips = (k, o) => o.map(v => `<button type="button" class="kk-chip ${A[k] === v ? "on" : ""}" data-set="${k}" data-val="${v}">${v === ALL ? "Alle" : v}</button>`).join("");
    const installed = matchMedia("(display-mode: standalone)").matches || navigator.standalone;
    const planned = activePlan(allProgress());
    sh.className = "kk-layer kk-sheet";
    sh.innerHTML = `<div class="kk-sheet-in" role="dialog" aria-label="Einstellungen"><h3>Einstellungen</h3>
      <div class="kk-set"><b>Neue Karten pro Tag</b>${planned ? `<span class="kk-sub">Dein Lernplan bestimmt die Zahl: heute ${planned.days[0].fresh}.</span>` : `<span class="kk-sub">Zusammen für alle Kapitel, die du ausgewählt hast.</span><div class="kk-chips">${chips("newPerDay", [5, 10, 15, 20, 30, 50, ALL])}</div>`}</div>
      <div class="kk-set"><b>Tagesziel</b>${planned ? `<span class="kk-sub">Kommt auch aus deinem Lernplan: neue Karten und Wiederholungen von heute.</span>` : `<div class="kk-chips">${chips("goal", [10, 20, 30, 50, 100])}</div>`}</div>
      ${installed ? "" : `<div class="kk-set"><b>Als App installieren</b>${installEvt ? `<div class="kk-chips"><button type="button" class="kk-chip" data-install="1">Jetzt installieren</button></div>` : `<span class="kk-sub">iPhone: Teilen → „Zum Home-Bildschirm“. Android: Menü ⋮ → „App installieren“.</span>`}</div>`}
      <button type="button" class="kk-go">Fertig</button></div>`;
  }

  // ---------- frame ----------
  const TABS = [["heute", "Heute", "🎯"], ["auswahl", "Auswahl", "✅"], ["plan", "Plan", "📅"], ["woerter", "Wörter", "📚"]];
  function render() {
    if (studying) return;
    $("title").textContent = { heute: "Karten", auswahl: "Auswahl", plan: "Lernplan", woerter: "Wörter" }[tab];
    $("tabs").innerHTML = TABS.map(([k, t, i]) => `<button type="button" data-tab="${k}" ${tab === k ? 'aria-current="page"' : ""}>${ico(i)}<span>${t}</span></button>`).join("");
    ({ heute, auswahl, plan, woerter })[tab]();
  }
  document.addEventListener("click", e => {
    if (studying) return;
    const b = e.target.closest("button"); if (!b) return;
    const d = b.dataset;
    if (b.id === "gear") return settings();
    if (d.shuffle !== undefined) { A.shuffle = !!d.shuffle; keep(); const y = scrollY; render(); return scrollTo(0, y); }
    if (d.hist || d.hday) { if (d.hist) { histDays = +d.hist; histPick = 0; } else histPick = +d.hday; const y = scrollY; render(); return scrollTo(0, y); }
    if (planClick(d)) return;
    if (d.tab) { if (tab === "plan") draft = null; tab = d.tab; render(); return scrollTo(0, 0); }
    if (d.kind) { A.kind = d.kind; keep(); return render(); }
    if (d.all !== undefined) { A.sel = d.all ? DECKS.map(x => x.nr) : []; keep(); return render(); }
    if (d.scope) { scope = d.scope; return render(); }
    if (d.card) return study({ nrs: [+d.nr], browse: true, startAt: c => c.ctx.nr + ":" + c.id === d.card, browseAll: true });
    if (d.do === "start") study();
    if (d.do === "browse") study({ browse: true });
  });
  document.addEventListener("change", e => {
    if (!e.target.dataset?.sel) return;
    const s = new Set(selected()), nr = +e.target.dataset.sel;
    if (e.target.checked) s.add(nr); else s.delete(nr);
    A.sel = [...s].sort((a, b) => a - b);
    if (A.kind !== "ALL" && !count(allProgress(), A.sel, A.kind).all) A.kind = "ALL";
    const y = scrollY; keep(); render(); scrollTo(0, y);
  });
  const net = () => { $("offline").hidden = navigator.onLine; };
  addEventListener("online", () => { net(); window.NetzwerkCloud?.syncNow("online"); });
  addEventListener("offline", net);
  addEventListener("nw-remote-applied", () => { if (tab !== "woerter" && !draft) render(); });
  $("gear").innerHTML = ico("⚙️");
  net(); comeBack();
  window.NetzwerkCloud?.init({ triggerSelector: "#cloudAuthBtn" });
  if ("serviceWorker" in navigator) navigator.serviceWorker.register("karten/sw.js", { updateViaCache: "none" }).catch(() => {});
})();
