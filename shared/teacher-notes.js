/* Teacher notes (Unterrichtsnotizen) for the v2 Digital Edition.
   Data: window.TEACHER_NOTES["kap<N>"] (see shared/notes/*.js).
   Each block lists the task ids it belongs to; book-view.js asks
   TeacherNotes.buttonHtml(taskId) for the small button in each task's tool strip.
   The drawer is non-modal: on wide screens it sits beside the page (the chapter sidebar folds
   while it is open); on portrait tablets it is a bottom sheet under the page. */
(() => {
  "use strict";

  const KIND_LABEL = {
    vocab: "Wortschatz", examples: "Beispiele", rule: "Regel", table: "Tabelle",
    dialog: "Dialog", text: "Lesetext", letter: "Musterbrief", links: "Online-Übung", solution: "Lösung"
  };

  let notes = null;
  let byTask = {};
  let drawer = null;
  let current = { taskId: null, showAll: false };
  let autoCollapsedSidebar = false;

  // Tasks that have notes, in book order (KB pages, then ÜB pages).
  function notedSequence() {
    const D = window.BookStudioHost?.DATA;
    const order = D ? [...(D.kbPages || []), ...(D.ubPages || [])].flatMap(m => m.tasks || []) : Object.keys(byTask);
    const seen = new Set();
    return order.filter(t => byTask[t] && !seen.has(t) && seen.add(t));
  }

  // Bottom sheet (portrait tablet / narrow) vs. side panel; must match the CSS media query.
  const sheetMq = window.matchMedia ? window.matchMedia("(max-width: 999px), (orientation: portrait) and (max-width: 1100px)") : null;
  const isSheet = () => Boolean(sheetMq?.matches);

  function chapterKey() {
    const nr = window.BOOK_CHAPTER_DATA?.config?.nr || window.KAP4_BOOK_DATA?.config?.nr || 4;
    return `kap${nr}`;
  }

  function load() {
    if (notes) return notes;
    notes = (window.TEACHER_NOTES || {})[chapterKey()] || null;
    byTask = {};
    (notes?.blocks || []).forEach(b => (b.tasks || []).forEach(t => (byTask[t] = byTask[t] || []).push(b)));
    return notes;
  }

  const esc = s => String(s ?? "").replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  // Only markup allowed in note text: **bold**
  const fmt = s => esc(s).replace(/\*\*(.+?)\*\*/g, "<b>$1</b>");

  function taskInfo(taskId) {
    const t = window.BookStudioHost?.DATA?.tasksById?.[taskId] || (window.BOOK_CHAPTER_DATA || window.KAP4_BOOK_DATA)?.tasksById?.[taskId];
    return { badge: t?.badge ? String(t.badge).split("·")[0].trim() : taskId, title: t?.title || "" };
  }

  function chips(items) {
    return `<div class="tn-chips">${items.map(([art, w]) => {
      const cls = art === "der" ? "is-der" : art === "die" ? "is-die" : art === "das" ? "is-das" : "";
      return `<span class="tn-chip ${cls}">${art ? `<b>${esc(art)}</b> ` : ""}${esc(w)}</span>`;
    }).join("")}</div>`;
  }

  function table(t) {
    return `<div class="tn-table-wrap"><table class="tn-table"><thead><tr>${t.head.map(h => `<th scope="col">${esc(h)}</th>`).join("")}</tr></thead><tbody>${
      t.rows.map(r => `<tr>${r.map(c => `<td>${fmt(c)}</td>`).join("")}</tr>`).join("")}</tbody></table></div>`;
  }

  function links(list) {
    return `<div class="tn-links">${list.map(l => `<a class="tn-link" href="${esc(l.url)}" target="_blank" rel="noopener noreferrer"><span>${esc(l.label)}</span><span class="tn-link-src">${l.kind === "video" ? "Video ↗" : "Wordwall ↗"}</span></a>`).join("")}</div>`;
  }

  function blockHtml(b) {
    let body = "";
    if (b.text && b.kind === "rule") body += `<div class="tn-merke"><b>Merke:</b> ${fmt(b.text)}</div>`;
    if (b.kind === "vocab") body += chips(b.items || []);
    if (b.table) body += table(b.table);
    if (b.kind === "dialog") {
      body += `<div class="tn-dialog">${(b.lines || []).map(([who, txt]) => `<div class="tn-bubble ${who === "F" ? "is-q" : "is-a"}">${fmt(txt)}</div>`).join("")}</div>`;
    } else if (b.lines) {
      body += `<ul class="tn-lines">${b.lines.map(l => `<li>${fmt(l)}</li>`).join("")}</ul>`;
    }
    if (b.kind === "text") body += (b.paras || []).map(p => `<p class="tn-para">${fmt(p)}</p>`).join("");
    if (b.kind === "letter") body += `<div class="tn-letter">${fmt(b.text)}</div>`;
    if (b.kind === "solution") {
      body += `<button type="button" class="tn-sol-btn" data-tn-sol="${esc(b.id)}" aria-expanded="false">Lösung zeigen</button><div class="tn-sol" id="tn-sol-${esc(b.id)}" hidden>${fmt(b.text)}</div>`;
    }
    if (b.vocab) body += chips(b.vocab);
    if (b.tip) body += `<div class="tn-tip">${fmt(b.tip)}</div>`;
    if (b.questions) body += `<details class="tn-questions"><summary>Fragen zum Text (${b.questions.length})</summary><ol>${b.questions.map(q => `<li>${fmt(q)}</li>`).join("")}</ol></details>`;
    if (b.links) body += links(b.links);

    const others = (b.tasks || []).filter(t => t !== current.taskId);
    const also = others.length
      ? `<div class="tn-also">Auch zu: ${others.map(t => `<button type="button" class="tn-also-btn" data-tn-goto="${esc(t)}">${esc(taskInfo(t).badge)}</button>`).join(" ")}</div>`
      : "";
    return `<section class="tn-card"><div class="tn-kind">${esc(KIND_LABEL[b.kind] || b.kind)}</div><h3 class="tn-card-title">${esc(b.title)}</h3>${body}${also}</section>`;
  }

  function ensureDrawer() {
    if (drawer) return drawer;
    drawer = document.createElement("aside");
    drawer.className = "tn-drawer";
    drawer.id = "tnDrawer";
    drawer.setAttribute("aria-label", "Unterrichtsnotizen");
    drawer.hidden = true;
    document.body.appendChild(drawer);
    drawer.addEventListener("click", e => {
      const sol = e.target.closest("[data-tn-sol]");
      if (sol) {
        const box = drawer.querySelector(`#tn-sol-${CSS.escape(sol.getAttribute("data-tn-sol"))}`);
        const show = box.hidden;
        box.hidden = !show;
        sol.textContent = show ? "Lösung ausblenden" : "Lösung zeigen";
        sol.setAttribute("aria-expanded", String(show));
        return;
      }
      const go = e.target.closest("[data-tn-goto]");
      if (go) {
        const tid = go.getAttribute("data-tn-goto");
        const host = window.BookStudioHost;
        const t = host?.DATA?.tasksById?.[tid];
        open(tid);
        if (t && host.goToTask) {
          host.goToTask(tid, { followNotes: false });
        } else if (t && host.jumpToPage) {
          const src = t.source === "UB" ? "UB" : "KB";
          const pages = (src === "UB" ? host.DATA.ubPages : host.DATA.kbPages) || [];
          const meta = pages.find(m => (m.tasks || []).includes(tid));
          if (meta) {
            host.jumpToPage(src, meta.page);
            setTimeout(() => document.getElementById(`ex-${tid}`)?.scrollIntoView({ block: "start", behavior: "smooth" }), 120);
          }
        }
        return;
      }
      const nav = e.target.closest("[data-tn-nav]");
      if (nav) {
        const tid = nav.getAttribute("data-tn-nav");
        if (window.BookStudioHost?.goToTask) window.BookStudioHost.goToTask(tid, { followNotes: false });
        open(tid);
        return;
      }
      if (e.target.closest("[data-tn-expand]")) {
        d_expand(!drawer.classList.contains("is-expanded"));
        return;
      }
      if (e.target.closest("[data-tn-close]")) close();
      if (e.target.closest("[data-tn-all]")) { current.showAll = !current.showAll; render(); }
    });
    return drawer;
  }

  function d_expand(on) {
    if (!drawer) return;
    drawer.classList.toggle("is-expanded", on);
    document.body.classList.toggle("tn-sheet-expanded", on);
    const b = drawer.querySelector(".tn-grip");
    if (b) {
      b.setAttribute("aria-expanded", String(on));
      b.title = on ? "Notizen verkleinern" : "Notizen vergrößern";
    }
    const sz = drawer.querySelector(".tn-size");
    if (sz) sz.textContent = on ? "▾" : "▴";
    refit();
  }

  function render() {
    const d = ensureDrawer();
    const tid = current.taskId;
    const info = taskInfo(tid);
    let content;
    if (current.showAll) {
      const groups = {};
      (notes.blocks || []).forEach(b => (groups[b.module] = groups[b.module] || []).push(b));
      content = Object.keys(groups).map(m => `<div class="tn-group">Notizen · ${esc(m)}</div>${groups[m].map(blockHtml).join("")}`).join("");
    } else {
      content = (byTask[tid] || []).map(blockHtml).join("") || `<p class="tn-empty">Zu dieser Aufgabe gibt es keine Notizen.</p>`;
    }
    const seq = notedSequence();
    const i = seq.indexOf(tid);
    const prevId = !current.showAll && i > 0 ? seq[i - 1] : null;
    const nextId = !current.showAll && i >= 0 && i < seq.length - 1 ? seq[i + 1] : (!current.showAll && i < 0 ? seq[0] || null : null);
    const navBtn = (id, dir) => id
      ? `<button type="button" class="tn-nav-btn" data-tn-nav="${esc(id)}" title="${dir < 0 ? "Vorherige" : "Nächste"} Aufgabe mit Notizen: ${esc(taskInfo(id).badge)}">${dir < 0 ? "‹ " + esc(taskInfo(id).badge) : esc(taskInfo(id).badge) + " ›"}</button>`
      : `<span></span>`;
    d.innerHTML = `
      <button type="button" class="tn-grip" data-tn-expand aria-expanded="${d.classList.contains("is-expanded")}" title="Notizen vergrößern"><span></span></button>
      <div class="tn-head">
        <div>
          <div class="tn-eyebrow">Notizen von Herrn ${esc(notes.teacher)}</div>
          <div class="tn-title">${current.showAll ? "Alle Notizen · Kapitel " + esc(notes.chapter) : "zu " + esc(info.badge)}</div>
          ${!current.showAll && info.title ? `<div class="tn-sub">${esc(info.title)}</div>` : ""}
        </div>
        <div class="tn-head-btns">
          <button type="button" class="tn-size" data-tn-expand aria-label="Notizen vergrößern oder verkleinern" title="Größer / kleiner">${d.classList.contains("is-expanded") ? "▾" : "▴"}</button>
          <button type="button" class="tn-close" data-tn-close aria-label="Notizen schließen">✕</button>
        </div>
      </div>
      ${current.showAll ? "" : `<div class="tn-navrow">${navBtn(prevId, -1)}${navBtn(nextId, 1)}</div>`}
      <div class="tn-body">${content}</div>
      <div class="tn-foot">
        <button type="button" class="tn-all-btn" data-tn-all>${current.showAll ? "← Nur diese Aufgabe" : "Alle Notizen anzeigen"}</button>
        <span>${esc(notes.level)} · Kapitel ${esc(notes.chapter)}</span>
      </div>`;
    d.querySelector(".tn-body").scrollTop = 0;
    document.querySelectorAll("[data-tnotes-task]").forEach(b =>
      b.classList.toggle("is-open", !d.hidden && b.getAttribute("data-tnotes-task") === tid && !current.showAll));
  }

  // The book viewer re-computes "Fit" zoom on resize; tell it the stage width changed.
  function refit() {
    requestAnimationFrame(() => {
      window.dispatchEvent(new Event("resize"));
      window.BookStudioHost?.updateTaskBar?.();
    });
  }

  // On side-panel layouts, fold the chapter sidebar while notes are open so the page keeps its size.
  function foldSidebar() {
    const ui = window.BookStudioHost?.getUi?.();
    if (isSheet() || !ui || !ui.sidebarOpen) return;
    document.getElementById("alSidebarToggle")?.click();
    autoCollapsedSidebar = true;
  }

  function restoreSidebar() {
    const ui = window.BookStudioHost?.getUi?.();
    if (autoCollapsedSidebar && ui && !ui.sidebarOpen) document.getElementById("alSidebarToggle")?.click();
    autoCollapsedSidebar = false;
  }

  function open(taskId, opts = {}) {
    if (!load()) return;
    const wasOpen = drawer && !drawer.hidden;
    current = { taskId, showAll: false };
    ensureDrawer().hidden = false;
    document.body.classList.add("tn-drawer-open");
    render();
    if (!wasOpen) {
      foldSidebar();
      refit();
      // Keep the task the student is working on visible next to / above the notes.
      if (!opts.keepScroll) setTimeout(() => {
        const el = document.getElementById(`ex-${taskId}`) || document.getElementById(`cutout-${taskId}`);
        const canvas = document.getElementById("alCanvas");
        if (!el || !canvas) return;
        const r = el.getBoundingClientRect(), c = canvas.getBoundingClientRect();
        if (r.top < c.top || r.top > c.top + c.height * 0.4) canvas.scrollBy({ top: r.top - c.top - 10, behavior: "smooth" });
      }, 260);
    }
  }

  function close() {
    if (!drawer) return;
    drawer.hidden = true;
    drawer.classList.remove("is-expanded");
    document.body.classList.remove("tn-drawer-open", "tn-sheet-expanded");
    restoreSidebar();
    refit();
    document.querySelectorAll("[data-tnotes-task].is-open").forEach(b => b.classList.remove("is-open"));
  }

  function buttonHtml(taskId) {
    if (!load()) return "";
    const n = (byTask[taskId] || []).length;
    if (!n) return "";
    const isOpen = drawer && !drawer.hidden && current.taskId === taskId && !current.showAll;
    return `<button type="button" class="kp-tool-btn tn-btn ${isOpen ? "is-open" : ""}" data-tnotes-task="${esc(taskId)}" title="Notizen von Herrn ${esc(notes.teacher)} zu dieser Aufgabe">Notizen · ${n}</button>`;
  }

  document.addEventListener("click", e => {
    const btn = e.target.closest("[data-tnotes-task]");
    if (!btn) return;
    e.preventDefault();
    e.stopPropagation();
    const tid = btn.getAttribute("data-tnotes-task");
    if (drawer && !drawer.hidden && current.taskId === tid && !current.showAll) close();
    else open(tid);
  }, true);

  document.addEventListener("keydown", e => {
    if (e.key === "Escape" && drawer && !drawer.hidden) close();
  });

  window.TeacherNotes = { buttonHtml, open, close, isOpen: () => Boolean(drawer && !drawer.hidden), currentTask: () => current.showAll ? null : current.taskId, count: tid => (load(), (byTask[tid] || []).length) };
})();
