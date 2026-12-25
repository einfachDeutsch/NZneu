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
  let A = { sel: null, kind: "ALL", newPerDay: 15, goal: 20, ...read(KEY, {}) };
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
  const freshLeft = P => Math.max(0, A.newPerDay - DECKS.reduce((n, d) => n + (P[d.nr].days[dayKey()]?.fresh || 0), 0));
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
  // New cards: the book in its order, and every second one from "Meine Wörter" as long as there are some.
  const isMine = c => mineKeys.has(c.ctx.nr + ":" + c.id);
  function pickNew(cards) {
    if (!selected().includes(MINE)) return cards.slice(0, freshLeft(allProgress()));
    const own = cards.filter(isMine), book = cards.filter(c => !isMine(c)), out = [];
    while (own.length || book.length) { if (book.length) out.push(book.shift()); if (own.length) out.push(own.shift()); }
    return out.slice(0, freshLeft(allProgress()));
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

  // ---------- study ----------
  function study(opts = {}) {
    const list = itemsOf(opts.nrs || selected()).filter(i => opts.browseAll || kindOk(i.c)), keys = new Set(list.map(i => i.key));
    const nrs = [...new Set(list.map(i => i.nr))].sort((a, b) => a - b);
    if (!nrs.length) return;
    studying = true; document.body.classList.add("is-study"); view.innerHTML = "<div></div>"; scrollTo(0, 0);
    const back = () => { studying = false; document.body.classList.remove("is-study"); render(); };
    const n = window.Karteikarten.session(view.firstChild, {
      chapters: nrs.map(nr => ({ nr, data: engineData(byNr[nr]) })), filter: c => keys.has(c.ctx.nr + ":" + c.id), pickNew, goal: A.goal,
      browse: opts.browse, startAt: opts.startAt, onQuit: back,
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
    let streak = 0; for (let t = today ? Date.now() : Date.now() - DAY; doneOn(t); t -= DAY) streak++;
    const WD = ["So", "Mo", "Di", "Mi", "Do", "Fr", "Sa"];
    view.innerHTML = `<div class="kk kk-home">
      <div class="kk-hero"><div><div class="kk-greet">${h < 11 ? "Guten Morgen! ☀️" : h < 18 ? "Hallo! Schön, dass du da bist." : "Guten Abend! 🌙"}</div>
        <div class="kk-big">${total ? `${total} ${total === 1 ? "Karte" : "Karten"}` : "Alles erledigt!"}</div>
        <div class="kk-hint">${total ? `ca. ${Math.max(1, Math.round(total * .25))} Minuten` : "Komm morgen wieder. 🧠"}</div></div>
        <div class="kk-ring"><svg viewBox="0 0 112 112" width="112" height="112"><circle cx="56" cy="56" r="48" fill="none" stroke="rgba(255,255,255,.22)" stroke-width="11"/><circle cx="56" cy="56" r="48" fill="none" stroke="#fde68a" stroke-width="11" stroke-linecap="round" stroke-dasharray="301.6" stroke-dashoffset="${301.6 * (1 - Math.min(1, today / A.goal))}"/></svg>
        <div class="kk-ring-lbl"><b>${today}</b><span>von ${A.goal} heute</span></div></div></div>
      <button type="button" class="ka-sel" data-tab="auswahl"><span><small>Du lernst</small><b>${esc(selName(nrs))}</b></span><em>Ändern</em></button>
      <div class="kk-stats"><div class="kk-stat is-new"><b>${fresh}</b><span>Neu</span></div><div class="kk-stat is-learn"><b>${c.learn}</b><span>Im Lernen</span></div><div class="kk-stat is-due"><b>${c.due}</b><span>Wiederholen</span></div></div>
      <div class="kk-streak">${ico(streak ? "🔥" : "🌱", "fc-ico")}<div><b>${streak === 1 ? "1 Tag" : streak + " Tage"}</b><div class="kk-sub">Lernserie</div></div>
        <div class="kk-days">${[6, 5, 4, 3, 2, 1, 0].map(k => { const t = Date.now() - k * DAY; return `<span class="kk-d ${doneOn(t) ? "on" : ""} ${k ? "" : "today"}">${WD[new Date(t).getDay()]}</span>`; }).join("")}</div></div>
      <div class="kk-h3">Was möchtest du üben?</div>
      <div class="kk-decks">${KINDS.map(([k, t, s, i]) => { const x = count(P, nrs, k); return x.all || k === "ALL" ? `<button type="button" class="kk-deck ${A.kind === k ? "on" : ""}" data-kind="${k}" aria-pressed="${A.kind === k}"><span class="kk-deck-ic">${ico(i)}</span>
        <span class="ka-grow"><span class="kk-deck-t">${t}</span><span class="kk-deck-s">${s}</span><span class="kk-bar"><i style="width:${x.all ? 100 * x.known / x.all : 0}%"></i></span></span>
        <span class="kk-deck-cnt"><b>${x.known}</b>/${x.all}<br>gelernt</span></button>` : ""; }).join("")}</div>
      <div class="kk-startbar"><button type="button" class="kk-go" data-do="start" ${total ? "" : "disabled"}>${total ? `Los geht's · ${total} ${total === 1 ? "Karte" : "Karten"}` : c.all ? "Für heute fertig 🎉" : "Wähle zuerst Kapitel aus"}</button></div>
      ${c.all ? `<button type="button" class="kk-browse" data-do="browse">${ico("📖")} Alle ${c.all} Karten durchblättern</button>` : ""}</div>`;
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
    sh.className = "kk-layer kk-sheet";
    sh.innerHTML = `<div class="kk-sheet-in" role="dialog" aria-label="Einstellungen"><h3>Einstellungen</h3>
      <div class="kk-set"><b>Neue Karten pro Tag</b><span class="kk-sub">Zusammen für alle Kapitel, die du ausgewählt hast.</span><div class="kk-chips">${chips("newPerDay", [5, 10, 15, 20, 30, 50, ALL])}</div></div>
      <div class="kk-set"><b>Tagesziel</b><div class="kk-chips">${chips("goal", [10, 20, 30, 50, 100])}</div></div>
      ${installed ? "" : `<div class="kk-set"><b>Als App installieren</b>${installEvt ? `<div class="kk-chips"><button type="button" class="kk-chip" data-install="1">Jetzt installieren</button></div>` : `<span class="kk-sub">iPhone: Teilen → „Zum Home-Bildschirm“. Android: Menü ⋮ → „App installieren“.</span>`}</div>`}
      <button type="button" class="kk-go">Fertig</button></div>`;
  }

  // ---------- frame ----------
  const TABS = [["heute", "Heute", "🎯"], ["auswahl", "Auswahl", "✅"], ["woerter", "Wörter", "📚"]];
  function render() {
    if (studying) return;
    $("title").textContent = { heute: "Karten", auswahl: "Auswahl", woerter: "Wörter" }[tab];
    $("tabs").innerHTML = TABS.map(([k, t, i]) => `<button type="button" data-tab="${k}" ${tab === k ? 'aria-current="page"' : ""}>${ico(i)}<span>${t}</span></button>`).join("");
    ({ heute, auswahl, woerter })[tab]();
  }
  document.addEventListener("click", e => {
    if (studying) return;
    const b = e.target.closest("button"); if (!b) return;
    const d = b.dataset;
    if (b.id === "gear") return settings();
    if (d.tab) { tab = d.tab; render(); return scrollTo(0, 0); }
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
  addEventListener("nw-remote-applied", () => { if (tab !== "woerter") render(); });
  $("gear").innerHTML = ico("⚙️");
  net(); render();
  window.NetzwerkCloud?.init({ triggerSelector: "#cloudAuthBtn" });
  if ("serviceWorker" in navigator) navigator.serviceWorker.register("karten/sw.js", { updateViaCache: "none" }).catch(() => {});
})();
