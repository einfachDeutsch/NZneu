/* ============================================================================
   Netzwerk neu A2 · Kapitel 1 — book pages for the v2 engine
   ----------------------------------------------------------------------------
   Kapitel 1 shows the ORIGINAL book pages (Allango, Netzwerk neu A2.1) as
   images, with tappable task markers on the page and a strip of the page's
   tasks underneath. A tap on a marker or chip opens the task in the exercise
   window; Lesemodus shows the same tasks as cards.
   The tasks themselves are drawn by the shared type renderer
   (shared/task-types.js), so no per-task renderers are needed here (R = {}).
   Hand-made, print-faithful pages like Kap. 4 can replace this later.
   ========================================================================== */
(() => {
  "use strict";

  // Task markers on the original pages (x/y in % of the page, from the Allango PDF text layer).
  // A tap on a marker opens that task; the marker shows its state (solved / tried).
  const PAGE_SPOTS = {
    KB_6: [{"task": "kb_1a", "label": "1a", "x": 10.8, "y": 67.8}, {"task": "kb_1b", "label": "1b", "x": 12.6, "y": 71.8}, {"task": "kb_1c", "label": "1c", "x": 12.9, "y": 80.9}],
    KB_7: [{"task": "kb_2a", "label": "2a", "x": 11.3, "y": 67.8}, {"task": "kb_2b", "label": "2b", "x": 13.1, "y": 85.8}],
    KB_8: [{"task": "kb_3a", "label": "3a", "x": 10.8, "y": 11.2}, {"task": "kb_3b", "label": "3b", "x": 12.6, "y": 68.5}, {"task": "kb_3c", "label": "3c", "x": 12.9, "y": 81.6}],
    KB_9: [{"task": "kb_4a", "label": "4a", "x": 11.3, "y": 8.8}, {"task": "kb_4b", "label": "4b", "x": 13.1, "y": 38.3}, {"task": "kb_4c", "label": "4c", "x": 13.3, "y": 42.3}, {"task": "kb_4d", "label": "4d", "x": 13.1, "y": 64.5}, {"task": "kb_5a", "label": "5a", "x": 11.3, "y": 70.2}, {"task": "kb_5b", "label": "5b", "x": 13.1, "y": 79.2}],
    KB_10: [{"task": "kb_6a", "label": "6a", "x": 10.8, "y": 11.2}, {"task": "kb_6b", "label": "6b", "x": 12.6, "y": 44}, {"task": "kb_7a", "label": "7a", "x": 10.8, "y": 79.2}],
    KB_11: [{"task": "kb_7b", "label": "7b", "x": 13.1, "y": 7.9}, {"task": "kb_7c", "label": "7c", "x": 13.3, "y": 35.8}, {"task": "kb_7d", "label": "7d", "x": 13.1, "y": 49.8}, {"task": "kb_8a", "label": "8a", "x": 11.3, "y": 58.7}, {"task": "kb_8b", "label": "8b", "x": 13.1, "y": 62.9}, {"task": "kb_8c", "label": "8c", "x": 13.3, "y": 84.9}],
    KB_12: [{"task": "kb_9a", "label": "9a", "x": 10.8, "y": 11.2}, {"task": "kb_9b", "label": "9b", "x": 12.6, "y": 24.3}, {"task": "kb_9c", "label": "9c", "x": 12.9, "y": 28.5}, {"task": "kb_9d", "label": "9d", "x": 12.6, "y": 78.4}, {"task": "kb_9e", "label": "9e", "x": 12.8, "y": 84.9}, {"task": "kb_9f", "label": "9f", "x": 13.1, "y": 90.7}],
    KB_13: [{"task": "kb_10", "label": "10a", "x": 10.1, "y": 11.2}, {"task": "kb_10c", "label": "10c", "x": 13.3, "y": 86.6}, {"task": "kb_10d", "label": "10d", "x": 13.1, "y": 90.7}],
    KB_14: [{"task": "kb_11", "label": "11", "x": 11.1, "y": 11}, {"task": "kb_12", "label": "12", "x": 11.3, "y": 40.4}, {"task": "kb_13a", "label": "13a", "x": 9.4, "y": 58.7}, {"task": "kb_13b", "label": "13b", "x": 12.6, "y": 69.4}, {"task": "kb_13c", "label": "13c", "x": 12.9, "y": 86.6}],
    UB_78: [{"task": "ub_1a", "label": "1a", "x": 10.8, "y": 11.2}, {"task": "ub_1b", "label": "1b", "x": 12.6, "y": 44.9}, {"task": "ub_1c", "label": "1c", "x": 12.9, "y": 58.7}, {"task": "ub_1d", "label": "1d", "x": 12.6, "y": 75.1}],
    UB_79: [{"task": "ub_1e", "label": "1e", "x": 13.1, "y": 7.9}, {"task": "ub_2", "label": "2", "x": 12.9, "y": 29}, {"task": "ub_3a", "label": "3a", "x": 11.3, "y": 82.5}],
    UB_80: [{"task": "ub_3b", "label": "3b", "x": 12.6, "y": 7.9}, {"task": "ub_3c", "label": "3c", "x": 12.9, "y": 26}, {"task": "ub_4a", "label": "4a", "x": 10.8, "y": 48.9}, {"task": "ub_4b", "label": "4b", "x": 12.6, "y": 81.6}],
    UB_81: [{"task": "ub_4c", "label": "4c", "x": 13.3, "y": 7.9}, {"task": "ub_4d", "label": "4d", "x": 13.1, "y": 46.5}],
    UB_82: [{"task": "ub_4e", "label": "4e", "x": 12.8, "y": 7.9}, {"task": "ub_4f", "label": "4f", "x": 13.1, "y": 27.6}, {"task": "ub_4g", "label": "4g", "x": 12.6, "y": 73.5}, {"task": "ub_4h", "label": "4h", "x": 12.4, "y": 84.9}],
    UB_83: [{"task": "ub_5a", "label": "5a", "x": 11.3, "y": 7.9}, {"task": "ub_6", "label": "6", "x": 12.9, "y": 28.2}, {"task": "ub_7a", "label": "7a", "x": 11.3, "y": 45.6}, {"task": "ub_7b", "label": "7b", "x": 13.1, "y": 57.1}, {"task": "ub_7c", "label": "7c", "x": 13.3, "y": 76}],
    UB_84: [{"task": "ub_7d", "label": "7d", "x": 12.6, "y": 7.9}, {"task": "ub_7ef", "label": "7e", "x": 12.8, "y": 26.8}, {"task": "ub_7g", "label": "7g", "x": 12.6, "y": 62.9}],
    UB_85: [{"task": "ub_7h", "label": "7h", "x": 12.9, "y": 7.9}, {"task": "ub_8a", "label": "8a", "x": 11.3, "y": 43.2}, {"task": "ub_8b", "label": "8b", "x": 13.1, "y": 71.1}],
    UB_86: [{"task": "ub_9a", "label": "9a", "x": 10.8, "y": 11.2}, {"task": "ub_9b", "label": "9b", "x": 12.6, "y": 56.3}, {"task": "ub_10", "label": "10", "x": 11.1, "y": 74.1}],
    UB_87: [{"task": "ub_r1", "label": "R1", "x": 11.4, "y": 7.7}, {"task": "ub_r2", "label": "R2", "x": 11.4, "y": 28.2}, {"task": "ub_r3", "label": "R3", "x": 11.4, "y": 54.4}],
    UB_89: [{"task": "ub_lws1", "label": "LW 1", "x": 6.7, "y": 49.1}, {"task": "ub_lws2", "label": "LW 2", "x": 6.7, "y": 63}]
  };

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

    function spotsHtml(spots) {
      return spots.filter(sp => DATA.tasksById[sp.task]).map(sp => {
        const t = DATA.tasksById[sp.task];
        const chk = kit.state.checked[sp.task];
        const cls = chk ? (chk.solved ? "is-solved" : "is-tried") : "";
        return `<button type="button" class="bk-spot ${cls}" style="left:${sp.x}%;top:${sp.y}%;" data-img-task="${escapeHtml(sp.task)}" title="Aufgabe ${escapeHtml(sp.label)}: ${escapeHtml(t.title || "")}" aria-label="Aufgabe ${escapeHtml(sp.label)} öffnen"><span class="bk-spot-dot" aria-hidden="true">${chk ? (chk.solved ? "✓" : "!") : ""}</span></button>`;
      }).join("");
    }

    function imagePageHtml(meta, src) {
      const alt = `${src === "UB" ? "Übungsbuch" : "Kursbuch"} Seite ${meta.page}`;
      return `
        <div class="bk-page is-img-page is-${meta.side || "even"}" data-page-key="${src}_${meta.page}">
          <div class="bk-img-wrap">
            <img class="bk-page-img" src="${escapeHtml(meta.img)}" alt="${escapeHtml(alt)}" width="1601" height="2134" decoding="async" draggable="false" />
            ${spotsHtml(PAGE_SPOTS[`${src}_${meta.page}`] || [])}
          </div>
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
