/* ============================================================================
   Heute — the daily plan and the guided tour through exercises of several chapters.
   Loaded by index.html, Heute.html and every chapter / Plattform page.

   Plan (localStorage "netzwerk_today_v1", one per day and device):
     1 Karteikarten: due cards of all chapters + new ones of the current chapter (Heute.html)
     2 Alte Fehler:  up to 5 exercises that are still wrong
     3 Weiterlernen: 3 new exercises, starting where the student stopped
   Tour (sessionStorage "netzwerk_tour"): a bar at the bottom of the chapter page that leads
   from exercise to exercise, also into the next chapter.
   ============================================================================ */
(() => {
  "use strict";

  const PLAN_KEY = "netzwerk_today_v1", TOUR_KEY = "netzwerk_tour";
  const CARD_LIMIT = 40, ERROR_LIMIT = 5, NEW_GOAL = 3;

  // In learning order: a Plattform after every third chapter.
  const chapter = (nr, title, tasksN, wordsN, cardsN) => ({ nr, title, tasksN, wordsN, cardsN, name: `Kapitel ${nr}`, href: `Kapitel%20${nr}%20v2.html` });
  const platform = (nr, tasksN) => ({ nr: 100 + nr, platform: true, title: `Kapitel ${nr * 3 - 2}–${nr * 3}`, tasksN, name: `Plattform ${nr}`, href: `Plattform%20${nr}.html` });
  const UNITS = [
    chapter(1, "Und was machst du?", 73, 82, 111),
    chapter(2, "Nach der Schulzeit", 70, 133, 163),
    chapter(3, "Immer online?", 75, 132, 131),
    platform(1, 20),
    chapter(4, "Große und kleine Gefühle", 74, 124, 140),
    chapter(5, "Leben in der Stadt", 71, 147, 142),
    chapter(6, "Arbeitswelten", 74, 158, 163),
    platform(2, 23),
    chapter(7, "Ganz schön mobil", 78, 137, 145),
    chapter(8, "Gelernt ist gelernt!", 66, 172, 190),
    chapter(9, "Sportlich, sportlich!", 68, 123, 143),
    platform(3, 17),
    chapter(10, "Zusammen leben", 83, 128, 153),
    chapter(11, "Wie die Zeit vergeht!", 76, 89, 115),
    chapter(12, "Gute Unterhaltung!", 79, 140, 146),
    platform(4, 22)
  ];
  const unit = nr => UNITS.find(u => u.nr === Number(nr)) || null;
  const nextUnit = nr => UNITS[UNITS.findIndex(u => u.nr === Number(nr)) + 1] || null;

  const esc = s => String(s ?? "").replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const readJson = (key, store = localStorage) => { try { return JSON.parse(store.getItem(key)) || {}; } catch { return {}; } };
  const writeJson = (key, val, store = localStorage) => { try { store.setItem(key, JSON.stringify(val)); } catch { /* ignore */ } };
  const dayKey = () => { const d = new Date(); return `${d.getFullYear()}-${d.getMonth() + 1}-${d.getDate()}`; };
  const endOfDay = () => new Date().setHours(23, 59, 59, 999);

  // ---------- What is there to do? ----------
  const progress = nr => readJson(`netzwerk_interactive_kap${nr}_v1`);
  const isWrong = c => Boolean(c && !c.solved);
  function openErrors() {
    return UNITS.flatMap(u => Object.entries(progress(u.nr).checked || {}).filter(([, c]) => isWrong(c)).map(([id]) => ({ nr: u.nr, id })));
  }
  const checkedTotal = () => UNITS.reduce((n, u) => n + Object.keys(progress(u.nr).checked || {}).length, 0);

  // Same rules as the Karteikarten themselves; the Plattform decks repeat the chapter cards and don't count here.
  function cardStatus(newFrom) {
    const eod = endOfDay(), chapters = [];
    let due = 0, fresh = 0;
    for (const u of UNITS) {
      if (u.platform) continue;
      const S = readJson(`netzwerk_v2_fc_kap${u.nr}`), cards = Object.values(S.cards || {});
      let n = cards.filter(c => c && (c.q === "learn" || c.due <= eod)).length;
      due += n;
      if (u.nr === newFrom) {
        // new cards only after the student has started to work in the chapter
        if (cards.length || Object.keys(progress(u.nr).checked || {}).length >= 3) {
          const left = Math.max(0, (S.settings?.newPerDay ?? 15) - (S.days?.[dayKey()]?.fresh || 0));
          fresh = Math.min(left, Math.max(0, u.cardsN - cards.length));
          n += fresh;
        }
      }
      if (n) chapters.push(u.nr);
    }
    return { due, fresh, total: due + fresh, chapters };
  }

  function currentUnit() {
    let nr = 0;
    try { nr = Number(localStorage.getItem("netzwerk_last_chapter")) || 0; } catch { /* ignore */ }
    if (unit(nr)) return unit(nr);
    return UNITS.find(u => Object.keys(progress(u.nr).checked || {}).length) || UNITS[0];
  }
  const cardChapter = () => { const u = currentUnit(); return u.platform ? (u.nr - 100) * 3 : u.nr; };
  // "Weiterlernen": the current unit, or the next one that still has open exercises.
  function learnUnit() {
    for (let u = currentUnit(); u; u = nextUnit(u.nr)) {
      if (Object.keys(progress(u.nr).checked || {}).length < u.tasksN) return u;
    }
    return currentUnit();
  }

  // ---------- Plan of the day ----------
  function plan() {
    let p = readJson(PLAN_KEY);
    const left = cardStatus(cardChapter()).total;
    const before = JSON.stringify(p);
    if (p.day !== dayKey()) {
      const last = new Set((p.errors || []).map(e => e.nr + e.id));
      // exercises that were not in the last plan come first
      const errors = openErrors().sort((a, b) => last.has(a.nr + a.id) - last.has(b.nr + b.id)).slice(0, ERROR_LIMIT);
      p = { day: dayKey(), cards: left, errors, seen: {}, base: checkedTotal() };
    }
    p.cards = Math.max(p.cards, left);
    if (JSON.stringify(p) !== before) writeJson(PLAN_KEY, p);
    return p;
  }
  function steps() {
    const p = plan(), out = [];
    const cs = cardStatus(cardChapter());
    if (p.cards) {
      const goal = Math.min(CARD_LIMIT, p.cards), did = p.cards - cs.total;
      const from = cs.chapters.length > 1 ? `aus ${cs.chapters.length} Kapiteln` : cs.chapters.length ? `aus Kapitel ${cs.chapters[0]}` : "";
      const n = Math.min(cs.total, goal - did);
      const done = cs.total === 0 || did >= goal;
      out.push({ id: "karten", title: "Karteikarten", done, sub: done ? "Für heute wiederholt" : `${n} ${n === 1 ? "Karte" : "Karten"} ${from}`, min: Math.max(1, Math.round(n * .25)), href: "Heute.html?schritt=karten" });
    }
    if (p.errors.length) {
      const open = p.errors.filter(e => !p.seen[e.nr + e.id] && isWrong(progress(e.nr).checked?.[e.id]));
      const done = !open.length;
      out.push({ id: "fehler", title: "Alte Fehler", done, sub: done ? "Noch einmal versucht" : `${open.length} ${open.length === 1 ? "Übung" : "Übungen"} noch einmal versuchen`, min: open.length * 2, items: open, href: "#" });
    }
    const u = learnUnit(), did = Math.max(0, checkedTotal() - p.base);
    out.push({ id: "neu", title: "Weiterlernen", done: did >= NEW_GOAL, count: Math.min(did, NEW_GOAL), sub: did >= NEW_GOAL ? `${did} neue Übungen gemacht` : `${u.name} · ${did ? `${did} von ${NEW_GOAL}` : NEW_GOAL} neue Übungen`, min: Math.max(0, NEW_GOAL - did) * 4, unit: u, href: u.href });
    return out;
  }
  const TICK = '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="20 6 9 17 4 12"/></svg>';
  const stepsHtml = (list = steps()) => {
    const cur = list.find(s => !s.done);
    return `<ol class="nt-steps">${list.map((s, i) => `<li class="${s.done ? "is-done" : s === cur ? "is-now" : ""}"><button type="button" data-step="${s.id}" ${s.done && s.id !== "neu" ? "disabled" : ""}>
      <span class="nt-dot">${s.done ? TICK : i + 1}</span><span class="nt-step-txt"><strong>${esc(s.title)}</strong><span>${esc(s.sub)}</span></span></button></li>`).join("")}</ol>`;
  };
  const minutes = (list = steps()) => list.reduce((n, s) => n + (s.done ? 0 : s.min), 0);
  // Every list of steps on a page is clickable.
  document.addEventListener("click", e => { const b = e.target.closest?.("[data-step]"); if (b) go(b.dataset.step); });
  const nextStep = () => steps().find(s => !s.done) || null;

  // Starts a step. Exercises open in their chapter with the tour bar.
  function go(id) {
    const s = steps().find(x => x.id === id);
    if (id === "fehler" && s?.items?.length) return startErrors(s.items, "heute");
    if (id === "neu") { writeJson(TOUR_KEY, { kind: "neu" }, sessionStorage); return open(s.unit); }
    if (id === "karten") { location.href = "Heute.html?schritt=karten"; return; }
    location.href = "Heute.html";
  }
  function goNext() { const s = nextStep(); s ? go(s.id) : (location.href = "Heute.html"); }
  function startErrors(items, from) {
    if (!items.length) return;
    writeJson(TOUR_KEY, { kind: "fehler", from, items, i: 0, solved: 0, back: currentUnit().nr }, sessionStorage);
    open(unit(items[0].nr));
  }
  const open = u => { location.href = u.href + "?modus=lernen"; };

  window.NetzwerkToday = { UNITS, unit, nextUnit, currentUnit, cardChapter, cardStatus, openErrors, steps, stepsHtml, minutes, nextStep, go, goNext, startErrors, CARD_LIMIT };

  // ---------- Tour bar in the chapter ----------
  let host = null, bar = null, tour = null, task = "", atStart = null, okBefore = false;
  const nr = () => host.DATA.config.nr;
  const checked = id => host.getState().checked[id];
  const badge = id => String(host.DATA.tasksById[id]?.badge || id).split("·")[0].trim();
  const save = () => writeJson(TOUR_KEY, tour, sessionStorage);
  function end() {
    try { sessionStorage.removeItem(TOUR_KEY); } catch { /* ignore */ }
    tour = null; bar?.remove(); bar = null;
    document.body.classList.remove("has-tour");
  }

  // Next exercise that was never checked: after the last one the student worked on, else from the beginning.
  function nextOpen(after) {
    const list = host.DATA.allTasks.map(t => t.id), i = list.indexOf(after);
    return [...list.slice(i + 1), ...list.slice(0, i + 1)].find(id => !checked(id)) || "";
  }
  function show(id, jump = true) {
    task = id;
    const c = checked(id);
    if (tour.kind === "fehler" && isWrong(c)) {
      // a fresh attempt: the old answers stay, the solution is covered again
      host.resetTries(id);
      if (host.getState().shownSol[id]) { delete host.getState().shownSol[id]; host.saveState(); host.renderAll(); }
    }
    atStart = checked(id);
    okBefore = Boolean(atStart?.solved);
    if (jump) host.goToTask(id);
    render();
  }
  function current() {
    if (tour.kind === "neu") {
      const last = host.getUi().lastTask?.id;
      return last && host.DATA.tasksById[last] && !checked(last) ? last : nextOpen(last);
    }
    // skip what is solved already or no longer exists
    while (tour.i < tour.items.length) {
      const it = tour.items[tour.i];
      if (it.nr !== nr()) return null;
      if (host.DATA.tasksById[it.id] && isWrong(checked(it.id))) return it.id;
      markSeen(it);   // otherwise the plan would come back to it again and again
      tour.i += 1;
    }
    return "";
  }
  function markSeen(it) {
    if (tour.from !== "heute") return;
    const p = plan();
    p.seen[it.nr + it.id] = 1;
    writeJson(PLAN_KEY, p);
  }
  function forward() {
    if (tour.kind === "neu") {
      const done = steps().find(s => s.id === "neu").done, next = done ? "" : nextOpen(task);
      if (next && next !== task) return show(next);
      end();
      if (next) { location.href = "index.html"; return; }   // only this one is left, and it was skipped
      return goNext();
    }
    markSeen(tour.items[tour.i]);
    if (!okBefore && checked(task)?.solved) tour.solved += 1;
    tour.i += 1; save();
    const id = current(); save();
    if (id) return show(id);
    if (id === null) return open(unit(tour.items[tour.i].nr));
    const { from, items, solved } = tour;
    end();
    if (from === "heute") return goNext();
    location.href = `Heute.html?fehler=${items.length}&geloest=${solved}`;
  }
  function render() {
    if (!tour || !task) return;
    if (!bar) {
      bar = document.createElement("div");
      bar.className = "nt-bar";
      bar.setAttribute("role", "region");
      bar.setAttribute("aria-label", "Lernplan");
      document.body.appendChild(bar);
      document.body.classList.add("has-tour");
      bar.addEventListener("click", e => {
        const a = e.target.closest("[data-nt]")?.dataset.nt;
        if (a === "next") forward();
        else if (a === "show") { document.querySelector('[data-study-mode="study"]:not(.active)')?.click(); host.goToTask(task); }
        else if (a === "end") end();
      });
    }
    const c = checked(task), tried = c !== atStart, ok = Boolean(c?.solved);
    const fehler = tour.kind === "fehler", s = fehler ? null : steps().find(x => x.id === "neu");
    const last = fehler ? tour.i >= tour.items.length - 1 : s.done;
    const html = `<button type="button" class="nt-main" data-nt="show" title="Zur Übung">
        <span class="nt-kicker">${fehler ? `Fehler ${tour.i + 1} von ${tour.items.length}` : `Heute neu · ${s.count} von ${NEW_GOAL}`}</span>
        <span class="nt-task"><strong>${esc(badge(task))}</strong> ${tried ? (ok ? "✓ Richtig!" : fehler ? "Noch nicht ganz" : "Geprüft") : esc(host.DATA.tasksById[task]?.title || "")}</span>
      </button>
      <button type="button" class="nt-next ${tried ? "is-ready" : ""}" data-nt="next">${tried || (!fehler && last) ? (last ? "Fertig" : "Weiter") : fehler ? "Überspringen" : "Andere Übung"} →</button>
      <button type="button" class="nt-x" data-nt="end" aria-label="Lernplan beenden" title="Beenden">✕</button>`;
    if (bar._html !== html) { bar._html = html; bar.innerHTML = html; }
  }

  function boot(tries = 0) {
    host = window.BookStudioHost;
    if (!host) { if (window.BOOK_CHAPTER_DATA && tries < 100) setTimeout(() => boot(tries + 1), 50); return; }
    plan();   // the day starts with the first page that is opened
    tour = readJson(TOUR_KEY, sessionStorage);
    if (!tour.kind) { tour = null; return; }
    if (tour.kind === "fehler" && !tour.items?.some(it => it.nr === nr())) { tour = null; return; }
    // The student opened another chapter of the tour by hand: go on there.
    if (tour.kind === "fehler" && tour.items[tour.i]?.nr !== nr()) { tour = null; return; }
    // Repeating mistakes in other chapters doesn't change the chapter the student is working on.
    if (tour.back) try { localStorage.setItem("netzwerk_last_chapter", String(tour.back)); } catch { /* ignore */ }
    const id = current(); save();
    if (id) show(id, true);
    else if (tour.kind === "neu") { end(); }
    else if (id === null) open(unit(tour.items[tour.i].nr));
    else { const from = tour.from; end(); if (from === "heute") goNext(); }
    // the result appears after "Prüfen", wherever that button is
    ["click", "keyup"].forEach(ev => document.addEventListener(ev, () => setTimeout(render, 60)));
    window.addEventListener("nw-remote-applied", () => setTimeout(render, 60));
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", () => boot()); else boot();
})();
