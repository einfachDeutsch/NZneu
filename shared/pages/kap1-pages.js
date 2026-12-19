/* ============================================================================
   Netzwerk neu A2 · Kapitel 1 — book pages for the v2 engine
   ----------------------------------------------------------------------------
   Each page looks like the printed book: the page artwork (colours, boxes,
   photos, lines) is an image WITHOUT text, taken from the Allango edition
   (assets/kap1_v2/bg), and all the book text is laid on top as real,
   selectable text at its original place, size and colour
   (shared/pages/kap1-page-text.js). Answer fields sit on the book's own answer
   lines (PAGE_FIELDS); every task number opens the full task (PAGE_SPOTS).
   Tasks themselves use the shared type renderer (R = {}).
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

  // Answer fields on the book's own lines: [task, item index (-1 = whole text), kind f|w, x, y, w, h] in pt.
  const PAGE_FIELDS = {"KB_6":[["kb_1b",0,"f",152.4,588.4,22.7,14],["kb_1b",1,"f",328,588.4,22.7,14],["kb_1b",2,"f",498.4,588.4,22.7,14],["kb_1b",3,"f",135.3,607.9,22.7,14],["kb_1b",4,"f",328.7,607.9,22.7,14]],"KB_7":[["kb_2a",0,"f",147.5,568.9,408.2,14],["kb_2a",1,"f",147.5,588.4,408.2,14],["kb_2a",2,"f",147.5,607.9,408.2,14],["kb_2a",3,"f",147.5,627.4,408.2,14],["kb_2a",4,"f",147.5,646.9,408.2,14],["kb_2b",-1,"w",211.7,732.2,184.3,16.0]],"KB_8":[["kb_3b",-1,"w",347.7,627.2,191.5,16.1]],"KB_10":[["kb_7a",0,"f",232.1,646.9,22.7,14],["kb_7a",1,"f",189.8,666.4,22.7,14],["kb_7a",2,"f",207.2,685.9,22.7,14],["kb_7a",3,"f",248.4,705.4,22.7,14],["kb_7a",4,"f",218.7,724.9,22.7,14]],"KB_11":[["kb_7d",-1,"w",119.9,388.3,483.9,62.5]],"KB_14":[["kb_12",0,"f",174.8,341.4,22.7,14],["kb_12",1,"f",195.3,360.9,22.7,14],["kb_12",2,"f",172.7,380.4,22.7,14],["kb_12",3,"f",205.7,399.9,22.7,14],["kb_12",4,"f",205,419.4,22.7,14],["kb_12",5,"f",206.9,438.9,22.7,14],["kb_13a",0,"f",109,484.4,99.2,14],["kb_13a",1,"f",332.7,484.4,99.2,14],["kb_13a",2,"f",109,503.9,99.2,14],["kb_13a",3,"f",332.7,503.9,99.2,14],["kb_13a",4,"f",109,523.4,99.2,14],["kb_13a",5,"f",332.7,523.4,99.2,14]],"UB_78":[["ub_1a",0,"f",180.9,243.9,22.7,14],["ub_1a",1,"f",200.9,263.4,22.7,14],["ub_1a",2,"f",183.5,282.9,22.7,14],["ub_1a",3,"f",228.7,302.4,22.7,14],["ub_1a",4,"f",256.8,321.9,22.7,14],["ub_1b",0,"f",165.2,373.9,22.7,14],["ub_1b",1,"f",181.2,393.4,22.7,14],["ub_1b",2,"f",186.6,412.9,22.7,14],["ub_1b",3,"f",253,432.4,22.7,14],["ub_1c",0,"f",157,503.1,162.7,14],["ub_1c",1,"f",406.7,503.9,144.1,14],["ub_1c",2,"f",171.9,523.4,147.8,14],["ub_1c",3,"f",433.4,523.4,116.8,14],["ub_1c",4,"f",148.3,542.9,171.4,14],["ub_1c",5,"f",415.9,542.9,134.8,14],["ub_1c",6,"f",147.4,562.4,172.3,14],["ub_1c",7,"f",373.7,562.4,177,14]],"UB_79":[["ub_1e",0,"f",176,81.4,110.6,14],["ub_1e",1,"f",134.6,100.9,110.6,14],["ub_1e",2,"f",139.9,120.4,110.6,14],["ub_1e",3,"f",115.2,139.9,110.6,14],["ub_1e",4,"f",153.4,159.4,110.6,14],["ub_1e",5,"f",323.6,178.9,110.6,14],["ub_1e",6,"f",269.7,198.4,110.6,14],["ub_2",-1,"w",100.5,457.2,453.8,147.0]],"UB_80":[["ub_4b",0,"f",309.9,666.4,240.9,14],["ub_4b",1,"f",338.1,685.9,212.1,14],["ub_4b",2,"f",339.7,705.4,210.8,14],["ub_4b",3,"f",318.9,724.9,231.6,14]],"UB_81":[["ub_4c",0,"f",335.7,139.9,133.2,14],["ub_4c",1,"f",336.6,178.9,133.2,14],["ub_4c",2,"f",406.2,237.4,133.2,14],["ub_4c",3,"f",237.6,256.9,133.2,14],["ub_4c",4,"f",223.7,276.4,133.2,14],["ub_4c",5,"f",115.2,295.9,133.2,14],["ub_4c",6,"f",364.4,295.9,133.2,14],["ub_4c",7,"f",115.2,334.9,133.2,14]],"UB_83":[["ub_6",0,"f",109.1,243,22.7,14],["ub_6",1,"f",110,272.8,22.7,14],["ub_6",2,"f",110,316.8,22.7,14],["ub_7b",0,"f",227.4,471.4,22.7,14],["ub_7b",1,"f",204.3,490.9,22.7,14],["ub_7b",2,"f",239.7,510.4,22.7,14],["ub_7b",3,"f",235.4,529.9,22.7,14],["ub_7b",4,"f",226.5,549.4,22.7,14],["ub_7b",5,"f",226,568.9,22.7,14]],"UB_86":[["ub_9b",0,"f",160.6,464.9,22.7,14],["ub_9b",1,"f",161.3,484.4,22.7,14],["ub_9b",2,"f",154.8,503.9,22.7,14],["ub_9b",3,"f",171.5,523.4,22.7,14]],"UB_87":[["ub_r1",-1,"w",101,71.3,454.3,89.5],["ub_r3",-1,"w",101,439.8,454.3,78.2]]};

  const PT = 760 / 595.2756;          // page points -> CSS px (page is 760 px wide like Kap. 4)
  const PAGE_H = Math.round(793.7008 * PT);
  const BG = "assets/kap1_v2/bg/";

  window.BOOK_PAGE_RENDERERS = window.BOOK_PAGE_RENDERERS || {};

  window.BOOK_PAGE_RENDERERS.kap1 = function (kit) {
    const { DATA, escapeHtml } = kit;
    const esc = escapeHtml;
    const TEXT = window.KAP1_PAGE_TEXT || {};
    const px = (v) => (v * PT).toFixed(1);

    function textLayerHtml(page) {
      return (TEXT[page] || []).map(([x, y, s, w, f, col, t, rot]) => {
        const fs = s * PT;
        const st = `left:${px(x)}px;top:${(y * PT - fs * 0.8).toFixed(1)}px;font-size:${fs.toFixed(1)}px;${col ? `color:#${col};` : ""}${rot ? `--r:${-rot}deg;` : ""}`;
        return `<span class="k1t k1t-${f}${rot ? " k1t-rot" : ""}" style="${st}" data-w="${px(w)}">${esc(t)}</span>`;
      }).join("");
    }

    function itemOpts(t, idx) {
      const it = (t.items || [])[idx] || {};
      return it.opts || it.options || t.options || null;
    }

    function fieldsHtml(key) {
      return (PAGE_FIELDS[key] || []).map(([tid, idx, kind, x, y, w, h]) => {
        const t = DATA.tasksById[tid];
        if (!t) return "";
        const box = `left:${px(x)}px;top:${px(y)}px;width:${px(w)}px;height:${px(h)}px;`;
        if (kind === "w") {
          const val = typeof kit.state.answers[tid] === "string" ? kit.state.answers[tid] : "";
          return `<textarea class="k1-fx-write" style="${box}" data-writing-task="${esc(tid)}" aria-label="${esc(t.title || tid)}">${esc(val)}</textarea>`;
        }
        const ans = kit.getTaskAnswerMap(tid);
        const chk = kit.state.checked[tid];
        const res = chk && chk.perItem ? chk.perItem[idx] : null;
        const stCls = res ? (res.ok ? "is-right" : "is-wrong") : "";
        const opts = itemOpts(t, idx);
        const label = `${t.badge || tid}, ${idx + 1}`;
        if (opts && opts.length) {
          const o = [`<option value=""></option>`].concat(opts.map(v => `<option value="${esc(v)}"${ans[idx] === v ? " selected" : ""}>${esc(v)}</option>`)).join("");
          return `<select class="k1-fx-in ${stCls}" style="${box}" data-task-input="${esc(tid)}" data-item-idx="${idx}" aria-label="${esc(label)}">${o}</select>`;
        }
        return `<input type="text" class="k1-fx-in ${stCls}" style="${box}" value="${esc(ans[idx] || "")}" data-task-input="${esc(tid)}" data-item-idx="${idx}" autocomplete="off" spellcheck="false" aria-label="${esc(label)}" />`;
      }).join("");
    }

    // small "Prüfen" button beside every task that has answer fields on the page
    function checkBtnsHtml(key) {
      const seen = new Set();
      return (PAGE_FIELDS[key] || []).filter(f => f[2] === "f" && !seen.has(f[0]) && seen.add(f[0])).map(f => {
        const sp = (PAGE_SPOTS[key] || []).find(s => s.task === f[0]);
        if (!sp) return "";
        const chk = kit.state.checked[f[0]];
        return `<button type="button" class="k1-fx-check${chk ? (chk.solved ? " is-solved" : " is-tried") : ""}" style="top:${sp.y}%;" data-check-task="${esc(f[0])}" title="Prüfen">${chk ? `${chk.right}/${chk.total}` : "Prüfen"}</button>`;
      }).join("");
    }

    function spotsHtml(key) {
      return (PAGE_SPOTS[key] || []).filter(sp => DATA.tasksById[sp.task]).map(sp => {
        const t = DATA.tasksById[sp.task];
        const chk = kit.state.checked[sp.task];
        const cls = chk ? (chk.solved ? "is-solved" : "is-tried") : "";
        return `<button type="button" class="bk-spot ${cls}" style="left:${sp.x}%;top:${sp.y}%;" data-img-task="${esc(sp.task)}" title="Aufgabe ${esc(sp.label)}: ${esc(t.title || "")}" aria-label="Aufgabe ${esc(sp.label)} öffnen"><span class="bk-spot-dot" aria-hidden="true">${chk ? (chk.solved ? "✓" : "!") : ""}</span></button>`;
      }).join("");
    }

    function pageHtml(meta, src) {
      const key = `${src}_${meta.page}`;
      const file = `${src === "UB" ? "ub" : "kb"}${String(meta.page).padStart(2, "0")}.webp`;
      return `
        <div class="bk-page k1-fx is-${meta.side || "even"}" data-page-key="${key}" style="height:${PAGE_H}px;">
          <img class="k1-fx-bg" src="${BG}${file}" alt="" width="1601" height="2135" decoding="async" draggable="false" />
          <div class="k1-fx-text" lang="de">${textLayerHtml(meta.page)}</div>
          ${fieldsHtml(key)}
          ${spotsHtml(key)}
          ${checkBtnsHtml(key)}
        </div>`;
    }

    // The browser's font is a little wider or narrower than the book's: stretch every
    // text run to its printed width so lines end exactly where they end in the book.
    // Each text run is squeezed/stretched (scaleX) to its printed width, so it lands exactly on the
    // artwork whatever fonts the device has. Measured with layout when visible, else with a canvas.
    let measureCtx = null, fontHook = false;
    function runWidth(s) {
      const w = s.offsetWidth;
      if (w) return w;
      try {
        measureCtx = measureCtx || document.createElement("canvas").getContext("2d");
        const cs = getComputedStyle(s);
        measureCtx.font = `${cs.fontStyle} ${cs.fontWeight} ${cs.fontSize} ${cs.fontFamily}`;
        return measureCtx.measureText(s.textContent).width;
      } catch (e) { return 0; }
    }
    function fitText(root) {
      root.querySelectorAll(".k1t[data-w]").forEach(s => {
        const want = parseFloat(s.getAttribute("data-w"));
        const have = runWidth(s);
        if (!have || !want) return;
        let k = want / have;
        // never let a run reach past the page edge
        if (!s.classList.contains("k1t-rot")) {
          const left = parseFloat(s.style.left) || 0;
          const room = 756 - left;
          if (room > 4 && have * k > room) k = room / have;
        }
        k = Math.max(0.3, Math.min(2, k));
        s.style.setProperty("--k", k.toFixed(3));
      });
    }
    function scheduleFit(root) {
      fitText(root);
      requestAnimationFrame(() => fitText(root));
      [400, 1500].forEach(t => setTimeout(() => { if (root.isConnected) fitText(root); }, t));
      if (document.fonts) {
        if (document.fonts.ready) document.fonts.ready.then(() => { if (root.isConnected) fitText(root); });
        if (!fontHook && document.fonts.addEventListener) {
          fontHook = true;
          document.fonts.addEventListener("loadingdone", () => document.querySelectorAll(".bk-page.k1-fx").forEach(fitText));
        }
      }
    }

    function bind(root) {
      scheduleFit(root);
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
      renderKbPageHtml: (meta) => pageHtml(meta, "KB"),
      renderUbPageHtml: (meta) => pageHtml(meta, "UB"),
      bind
    };
  };
})();
