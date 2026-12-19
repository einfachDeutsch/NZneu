/* ============================================================================
   Netzwerk neu A2 · Kapitel 1 — book pages for the v2 engine
   ----------------------------------------------------------------------------
   Kapitel 1 shows the ORIGINAL book pages (Allango, Netzwerk neu A2.1) as
   images, with a strip of the page's tasks underneath. A tap on a task opens
   it in the exercise window; Lesemodus shows the same tasks as cards.
   The tasks themselves are drawn by the shared type renderer
   (shared/task-types.js), so no per-task renderers are needed here (R = {}).
   Hand-made, print-faithful pages like Kap. 4 can replace this later.
   ========================================================================== */
(() => {
  "use strict";

  window.BOOK_PAGE_RENDERERS = window.BOOK_PAGE_RENDERERS || {};

  window.BOOK_PAGE_RENDERERS.kap1 = function (kit) {
    const { DATA, escapeHtml } = kit;

    function taskChipsHtml(meta) {
      const tasks = (meta.tasks || []).map(id => DATA.tasksById[id]).filter(Boolean);
      if (!tasks.length) {
        return `<span class="bk-img-taskbar-empty">Auf dieser Seite gibt es keine interaktiven Aufgaben.</span>`;
      }
      return `<span class="bk-img-taskbar-lbl">Aufgaben:</span>` + tasks.map(t => {
        const chk = kit.state.checked[t.id];
        const cls = chk ? (chk.solved ? "is-solved" : "is-tried") : "";
        const label = String(t.badge || t.id).replace(/^(KB|ÜB)\s*/, "").replace(/\s*·.*$/, "");
        return `<button type="button" class="bk-img-task ${cls}" data-img-task="${escapeHtml(t.id)}" title="${escapeHtml(t.title || "")}">${escapeHtml(label)}${chk && chk.solved ? " ✓" : ""}</button>`;
      }).join("");
    }

    function imagePageHtml(meta, src) {
      const alt = `${src === "UB" ? "Übungsbuch" : "Kursbuch"} Seite ${meta.page}`;
      return `
        <div class="bk-page is-img-page is-${meta.side || "even"}" data-page-key="${src}_${meta.page}">
          <img class="bk-page-img" src="${escapeHtml(meta.img)}" alt="${escapeHtml(alt)}" width="1601" height="2134" decoding="async" draggable="false" />
          <div class="bk-img-taskbar">${taskChipsHtml(meta)}</div>
        </div>`;
    }

    function bind(root) {
      root.querySelectorAll("[data-img-task]").forEach(btn => {
        btn.addEventListener("click", (e) => {
          e.stopPropagation();
          const host = window.BookStudioHost;
          if (host && typeof host.openExerciseModal === "function") host.openExerciseModal(btn.getAttribute("data-img-task"));
        });
      });
    }

    return {
      R: {},
      renderKbPageHtml: (meta) => imagePageHtml(meta, "KB"),
      renderUbPageHtml: (meta) => imagePageHtml(meta, "UB"),
      bind
    };
  };
})();
