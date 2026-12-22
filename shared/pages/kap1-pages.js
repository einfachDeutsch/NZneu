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

    // ---- answer fields, tools and task cut-outs (data: shared/pages/kap1-fields.js) ----
    const FX = window.KAP1_FX || { tasks: {}, fields: {}, tools: {}, regions: {} };

    // Tasks rewritten to match the printed exercise: their items (answers) come from FX.
    Object.entries(FX.tasks || {}).forEach(([tid, o]) => {
      const t = DATA.tasksById[tid];
      if (!t) return;
      if (o.items) { t.items = o.items; t.type = o.type || "k1fx"; }
      else if (o.type) t.type = o.type;
      if (o.solutionText) t.solutionText = o.solutionText;
      if (o.instruction) t.instruction = o.instruction;
    });

    function itemOpts(t, idx) {
      const it = (t.items || [])[idx] || {};
      return it.opts || it.options || t.options || null;
    }

    function resFor(tid, idx) {
      const chk = kit.state.checked[tid];
      const r = chk && chk.perItem ? chk.perItem[idx] : null;
      return r ? (r.ok ? "is-right" : "is-wrong") : "";
    }

    // one field: [tid, idx, kind, x, y, w, h, val, style]  (pt; kind in|sel|pick|w)
    function fieldHtml(f, dy) {
      const [tid, idx, kind, x, y, w, h, val, style] = f;
      const t = DATA.tasksById[tid];
      if (!t) return "";
      const box = `left:${px(x)}px;top:${px(y - dy)}px;width:${px(w)}px;height:${px(h)}px;`;
      if (kind === "w") {
        const v = typeof kit.state.answers[tid] === "string" ? kit.state.answers[tid] : "";
        return `<textarea class="k1-fx-write" style="${box}" data-writing-task="${esc(tid)}" aria-label="${esc(t.title || tid)}" spellcheck="false" placeholder="Schreiben Sie hier Ihre Antwort …">${esc(v)}</textarea>`;
      }
      if (kind === "lab") return `<span class="k1-lab" style="${box}" aria-hidden="true">${esc(val || "")}</span>`;
      const ans = kit.getTaskAnswerMap(tid);
      const cur = ans[idx] || "";
      if (kind === "ta") {
        return `<textarea class="k1-fx-write k1-fx-ta ${resFor(tid, idx)}" style="${box}" data-task-input="${esc(tid)}" data-item-idx="${idx}" aria-label="${esc(`${t.badge || tid}, ${idx + 1}`)}" spellcheck="false"${val ? ` placeholder="${esc(val)}"` : ""}>${esc(cur)}</textarea>`;
      }
      const label = `${t.badge || tid}, ${idx + 1}`;
      if (kind === "cyc") {
        // click to mark a word; each click switches to the next choice (e.g. ich -> acht -> none)
        const opts = String(val || "").split("|");
        const oi = opts.indexOf(cur);
        const r = (kit.state.checked[tid] || {}).perItem;
        const st = oi >= 0 && r && r[idx] ? (r[idx].ok ? " is-right" : " is-wrong") : "";
        return `<button type="button" class="k1-cyc${oi >= 0 ? " k1-cyc-" + oi : ""}${st}" style="${box}" data-k1-cyc="${esc(tid)}" data-item-idx="${idx}" data-opts="${esc(val || "")}"${oi >= 0 ? ` data-short="${esc(cur.replace(/^wie /, ""))}"` : ""} aria-label="${esc(label)}${oi >= 0 ? ": " + esc(cur) : ""}"></button>`;
      }
      if (kind === "tick") {
        const on = cur === "x";
        const r = (kit.state.checked[tid] || {}).perItem;
        const st = r && r[idx] ? (r[idx].ok ? " is-right" : " is-wrong") : "";
        return `<button type="button" class="k1-pick k1-pick-x${on ? " is-on" : ""}${st}" style="${box}" data-k1-tick="${esc(tid)}" data-item-idx="${idx}" aria-pressed="${on}" aria-label="${esc(label)}"></button>`;
      }
      if (kind === "pick") {
        const on = cur === val;
        const chk = kit.state.checked[tid];
        const r = chk && chk.perItem ? chk.perItem[idx] : null;
        const st = on && r ? (r.ok ? " is-right" : " is-wrong") : "";
        return `<button type="button" class="k1-pick k1-pick-${style || "x"}${on ? " is-on" : ""}${st}" style="${box}" data-choice-task="${esc(tid)}" data-item-idx="${idx}" data-choice-val="${esc(val)}" aria-pressed="${on}" aria-label="${esc(label)}: ${esc(val)}"></button>`;
      }
      const stCls = resFor(tid, idx);
      const opts = kind === "sel" ? itemOpts(t, idx) : null;
      if (opts && opts.length && h >= 24 && Math.max(...opts.map(v => String(v).length)) > 14) {
        // long sentence options in a speech bubble: show the full text wrapped, pick from a small menu
        const menu = opts.map(v => `<button type="button" class="${cur === v ? "is-on" : ""}" data-choice-task="${esc(tid)}" data-item-idx="${idx}" data-choice-val="${esc(v)}">${esc(v)}</button>`).join("");
        return `<div class="k1-bpick ${stCls}" style="${box}"><button type="button" class="k1-bpick-btn${cur ? "" : " is-empty"}" data-k1-bpick="${esc(tid)}:${idx}" aria-haspopup="menu" aria-label="${esc(label)}">${cur ? esc(cur) : "Antwort wählen …"}</button><div class="k1-bpick-menu" role="menu" hidden>${menu}</div></div>`;
      }
      if (opts && opts.length) {
        const o = [`<option value=""></option>`].concat(opts.map(v => `<option value="${esc(v)}"${cur === v ? " selected" : ""}>${esc(v)}</option>`)).join("");
        return `<select class="k1-fx-in ${stCls}" style="${box}" data-task-input="${esc(tid)}" data-item-idx="${idx}" aria-label="${esc(label)}">${o}</select>`;
      }
      return `<input type="text" class="k1-fx-in ${stCls}${style === "cover" ? " k1-cover" : ""}" style="${box}${h > 22 ? "font-size:" + Math.min(15, h * PT * 0.55).toFixed(0) + "px;" : ""}" value="${esc(cur)}" data-task-input="${esc(tid)}" data-item-idx="${idx}" autocomplete="off" spellcheck="false" aria-label="${esc(label)}"${val ? ` placeholder="${esc(val)}"` : ""} />`;
    }

    const PADS = FX.pads || {};          // tasks without room on the page: a note card that opens on the page
    const openPads = new Set();
    function fieldsHtml(key, onlyTid, dy) {
      return (FX.fields[key] || []).filter(f => (onlyTid ? f[0] === onlyTid : !PADS[f[0]])).map(f => fieldHtml(f, dy || 0)).join("");
    }
    function padsHtml(key) {
      return Object.entries(PADS).filter(([, p]) => p[0] === key).map(([tid, p]) => {
        const t = DATA.tasksById[tid];
        if (!t) return "";
        const [, x, y, w, h] = p;
        const inner = (FX.fields[key] || []).filter(f => f[0] === tid).map(f => fieldHtml([f[0], f[1], f[2], f[3] - x, f[4], f[5], f[6], f[7], f[8]], y)).join("");
        return `<div class="k1-pad${openPads.has(tid) ? " is-open" : ""}" data-k1-pad="${esc(tid)}" style="left:${px(x)}px;top:${px(y - 16)}px;width:${px(w)}px;height:${px(h + 16)}px;">
          <div class="k1-pad-head"><span>${esc(String(t.badge || "").replace(/\s*·.*$/, ""))} · ${esc(t.title || "")}</span><button type="button" class="k1-pad-x" data-k1-pad-toggle="${esc(tid)}" aria-label="Schließen">✕</button></div>
          <div class="k1-pad-body" style="height:${px(h)}px;">${inner}</div>
        </div>`;
      }).join("");
    }

    // Kap.-4 tool strip (Prüfen, Lösung, reset, flag, homework, G, Redemittel, Notizen) beside each task

    // Solution text as a tidy card: answer chips for short keys, rows for keyed lines, numbered sentences, bullets.
    const SOL_MARK = /^(\d{1,2})\.\s+|^(\d{1,2})\s(?=[A-ZÄÖÜ][a-zäöü].*,\s*\d{1,2}\s)|^(\d{1,2})\s?([A-F])(?=\W|$)\s*|^([A-F])\s?(\d{1,2})(?=\W|$)\s*/;
    function solParts(line) {
      if (!SOL_MARK.test(line)) return null;
      const parts = line.split(/\s*[·,;]\s*(?=\d{1,2}\.\s|\d{1,2}\s?[A-F](?:\W|$)|[A-F]\s?\d{1,2}(?:\W|$)|\d{1,2}\s(?=[A-ZÄÖÜ]))|\s+(?=\d{1,2}\.\s|\d{1,2}[A-F]\s)/);
      const out = [];
      for (const raw of parts) {
        const part = raw.trim().replace(/[.;]$/, "");
        let m = part.match(/^(\d{1,2})\.\s+(.+)$/) || part.match(/^(\d{1,2})\s?([A-F])(?:\s+(.+))?$/) || part.match(/^([A-F])\s?(\d{1,2})$/) || part.match(/^(\d{1,2})\s(.+)$/);
        if (!m) return null;
        if (m[3]) out.push([m[1], `${m[2]} ${m[3]}`]); else out.push([m[1], m[2]]);
      }
      return out.length >= 2 ? out : null;
    }
    function solutionHtml(text) {
      let src = String(text || "").trim();
      let tag = "";
      const pre = src.match(/^(?:(\S+)\s*\((?:KB|ÜB)[^)]*\)|(?:KB|ÜB)\s+(?:LWS\s+)?[0-9A-Za-z]+(?:\s+([A-Za-zÄÖÜäöüß]+))?)\s*:\s*/);
      if (pre) { tag = pre[1] || pre[2] || ""; src = src.slice(pre[0].length); }
      const rows = [];
      src.split(/\n+/).forEach(line => {
        line = line.trim();
        if (!line) return;
        const bullet = /^[•\-–]\s*/.test(line);
        line = line.replace(/^[•\-–]\s*/, "");
        const chips = solParts(line);
        if (chips) {
          const short = chips.every(c => c[1].length <= 30);
          rows.push(short
            ? `<div class="k1-sol-chips">${chips.map(c => `<span class="k1-sol-chip"><b>${esc(c[0])}</b>${esc(c[1])}</span>`).join("")}</div>`
            : `<ol class="k1-sol-list">${chips.map(c => `<li><b>${esc(c[0])}</b><span>${esc(c[1])}</span></li>`).join("")}</ol>`);
          return;
        }
        line.split(/\s+·\s+/).forEach(seg => {
          seg = seg.trim().replace(/\.$/, m => (/[a-zäöüß)]\.$/.test(seg) && seg.split(" ").length < 6 ? "" : m));
          const kv = seg.match(/^([^:.!?]{1,40}):\s+(.+)$/) || (bullet ? seg.match(/^([^:.!?]{6,45}\?)\s+(.+)$/) : null);
          if (kv) {
            let v = kv[2], vh;
            const seq = v.split(/\s+–\s+/);
            if (seq.length >= 3 && seq.every(x => /\s\d{1,2}$/.test(x))) {
              vh = `<div class="k1-sol-chips">${seq.map(x => { const m = x.match(/^(.*)\s(\d{1,2})$/); return `<span class="k1-sol-chip"><b>${esc(m[2])}</b>${esc(m[1])}</span>`; }).join("")}</div>`;
            } else if ((v.match(/ – /g) || []).length >= 2 && v.includes(", ")) {
              vh = v.split(/,\s+/).map(x => `<div class="k1-sol-line">${esc(x)}</div>`).join("");
            } else vh = esc(v);
            rows.push(`<div class="k1-sol-kv"><b>${esc(kv[1])}</b><span>${vh}</span></div>`);
          }
          else rows.push(`<div class="k1-sol-p${bullet ? " is-bullet" : ""}">${esc(seg)}</div>`);
        });
      });
      return `<strong>Lösung${tag && !/^(Lösung|Lösungen)$/i.test(tag) ? ` <i>${esc(tag)}</i>` : ""}</strong><div class="k1-sol-body">${rows.join("")}</div>`;
    }

    function toolsHtml(key, onlyTid, dy) {
      return Object.entries(FX.tools || {}).filter(([tid, p]) => p[0] === key && (!onlyTid || tid === onlyTid)).map(([tid, p]) => {
        const t = DATA.tasksById[tid];
        if (!t) return "";
        const pad = PADS[tid] && !onlyTid ? `<button type="button" class="kp-tool-btn k1-pad-btn${openPads.has(tid) ? " is-open" : ""}" data-k1-pad-toggle="${esc(tid)}" title="Antwort hier schreiben">✎ Schreiben</button>` : "";
        // icons only, so the strip fits beside the printed instruction
        const tools = kit.exToolsHtml(t)
          .replace(/data-check-task="([^"]*)">([\s\S]*?<\/svg>)\s*Prüfen/, 'data-check-task="$1" title="Prüfen">$2')
          .replace(/data-sol-task="([^"]*)">([\s\S]*?<\/svg>)\s*(Lösung|Ausblenden)/, 'data-sol-task="$1" title="$3">$2')
          .replace(/>Notizen · (\d+)</, '>📝<')
          .replace(/>(✓) (?:Richtig|Erledigt)</, ' title="Richtig">$1<').replace(/>(✗) Falsch</, ' title="Falsch">$1<')
          .replace(/<div class="kp-sol-drawer">[\s\S]*?<\/div>/, () => `<div class="kp-sol-drawer k1-sol">${solutionHtml(t.solutionText)}</div>`);
        return `<div class="k1-tools${openPads.has(tid) ? " pad-open" : ""}" style="right:${px(595.2756 - p[1])}px;top:${px(p[2] - (dy || 0))}px;" data-k1-tools="${esc(tid)}">${pad}${tools}</div>`;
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

    // Printed media markers: speaker icon + track number ("1.7", "1.4–6") plays the track; "G1" opens the grammar clip.
    function mediaHtml(key) {
      const [src, n] = key.split("_");
      const spans = (window.KAP1_PAGE_TEXT || {})[n] || [];
      const pre = src === "UB" ? "ub" : "kb";
      const clips = (DATA.extraMedia && DATA.extraMedia.clipsOverview) || [];
      let out = "";
      spans.forEach(sp => {
        const txt = String(sp[6] || "").trim();
        const m = txt.match(/^(\d+)\.(\d+)(?:\s*[–-]\s*(\d+))?$/);
        if (m && sp[2] <= 9) {
          const a = Number(m[2]), b = m[3] ? Number(m[3]) : a;
          const ids = [];
          for (let i = a; i <= b; i++) if (DATA.audioTracks[`${pre}_${m[1]}_${i}`]) ids.push(`${pre}_${m[1]}_${i}`);
          if (!ids.length) return;
          const w = Math.max(22, (sp[3] || 12) + 8);
          out += `<button type="button" class="k1-media" style="left:${px(sp[0] - 4)}px;top:${px(sp[1] - 19)}px;width:${px(w)}px;height:${px(31)}px;" data-play-tracks="${esc(ids.join(","))}" title="Audio ${esc(txt)} abspielen" aria-label="Audio ${esc(txt)} abspielen"></button>`;
          return;
        }
        const g = txt.match(/^G\s?(\d+)$/);
        if (g) {
          const c = clips.find(c => Number(c.page) === Number(n) && /Grammatik-Clip/.test(c.label || "") && Number((c.label.match(/\d+/) || [])[0]) === Number(g[1]));
          if (!c || !c.allangoUrl) return;
          out += `<a class="k1-media is-clip" href="${esc(c.allangoUrl)}" target="_blank" rel="noopener" style="left:${px(sp[0] - 9)}px;top:${px(sp[1] - 11)}px;width:${px(30)}px;height:${px(16)}px;" title="${esc(c.label)}: ${esc(c.title || "")} (Allango)" aria-label="${esc(c.label)} öffnen"></a>`;
        }
      });
      return out;
    }

    function bgFile(key) {
      const [src, n] = key.split("_");
      return `${BG}${src === "UB" ? "ub" : "kb"}${String(n).padStart(2, "0")}.webp`;
    }

    // One invisible zone per task (its printed area): lets the viewer scroll to a task, know which task is being
    // worked on, and spotlight it ("Aufgabe im Fokus") – on the book page itself instead of separate cards.
    function zonesHtml(key) {
      return Object.entries(FX.regions || {}).filter(([tid, r]) => r[0] === key && DATA.tasksById[tid]).map(([tid, r]) =>
        `<div class="k1-zone" id="zone-${esc(tid)}" data-task-zone="${esc(tid)}" style="top:${px(r[1])}px;height:${px(r[2] - r[1])}px;" aria-hidden="true"></div>`
      ).join("");
    }

    function pageHtml(meta, src) {
      const key = `${src}_${meta.page}`;
      return `
        <div class="bk-page k1-fx is-${meta.side || "even"}" data-page-key="${key}" style="height:${PAGE_H}px;">
          <img class="k1-fx-bg" src="${bgFile(key)}" alt="" width="1601" height="2135" decoding="async" draggable="false" />
          ${zonesHtml(key)}
          <div class="k1-fx-text" lang="de">${textLayerHtml(meta.page)}</div>
          ${fieldsHtml(key)}
          ${spotsHtml(key)}
          ${mediaHtml(key)}
          ${padsHtml(key)}
          ${toolsHtml(key)}
        </div>`;
    }

    // The task as a cut-out of its book page (exercise window, Lesemodus): same fields, bigger.
    // withFields=false: the printed excerpt only (for the phone card's "Buchausschnitt"), readable size, scrolls sideways.
    function cutoutHtml(tid, withFields = true) {
      const reg = (FX.regions || {})[tid];
      if (!reg) return "";
      const key = reg[0];
      const own = withFields ? (FX.fields[key] || []).filter(f => f[0] === tid) : [];
      const pad = PADS[tid] && PADS[tid][0] === key ? PADS[tid] : null;
      // fields printed a little above or below the task's own area: the cut-out is made taller
      const printed = pad ? [] : own;
      const y0 = Math.max(0, Math.min(reg[1], ...printed.map(f => f[4] - 8)));
      const y1 = Math.max(reg[2], ...printed.map(f => f[4] + f[6] + 8));
      // a writing card outside the task's printed area is added below the cut-out,
      // otherwise the task could not be answered in the exercise window
      const p = withFields && pad && (pad[2] < y0 || pad[2] + pad[4] > y1) ? pad : null;
      const cutH = (y1 - y0) * PT;
      const h = cutH + (p ? (p[4] + 14) * PT : 0);
      const padBox = p ? `<div class="k1-cut-pad" style="top:${cutH.toFixed(1)}px;height:${((p[4] + 14) * PT).toFixed(1)}px;"><div style="position:absolute;left:${px(p[1])}px;top:${px(7)}px;width:${px(p[3])}px;height:${px(p[4])}px;">${
        own.map(f => fieldHtml([f[0], f[1], f[2], f[3] - p[1], f[4], f[5], f[6], f[7], f[8]], p[2])).join("")}</div></div>` : "";
      return `
        <div class="k1-cut${withFields ? "" : " is-peek"}" data-k1-cut${withFields ? "" : ` data-k1-zmin="0.85"`} style="height:${h.toFixed(0)}px;">
          <div class="k1-cut-in bk-page k1-fx" style="height:${h.toFixed(0)}px;">
            <img class="k1-fx-bg" src="${bgFile(key)}" alt="" style="top:${(-y0 * PT).toFixed(1)}px;height:${PAGE_H}px;" draggable="false" />
            <div class="k1-fx-text" lang="de" style="top:${(-y0 * PT).toFixed(1)}px;">${textLayerHtml(key.split("_")[1])}</div>
            ${!withFields ? "" : p ? padBox : fieldsHtml(key, tid, y0)}
          </div>
        </div>`;
    }

    // ---- Phone card: the same answers as the page fields (same task / item index), as normal-size form rows ----
    const FIELDS_BY_TASK = {};
    Object.values(FX.fields || {}).forEach(list => list.forEach(f => {
      if (f[2] === "lab") return;
      const m = FIELDS_BY_TASK[f[0]] = FIELDS_BY_TASK[f[0]] || {};
      (m[f[1]] = m[f[1]] || []).push(f);
    }));
    const isNarrow = () => window.matchMedia("(max-width: 640px)").matches;
    const openPeeks = new Set();

    // ---- Context for the phone card, read from the printed text inside the task's region ----
    // Labels like "2." or "(3)" and options "A"–"F" only make sense next to the printed sentences;
    // the page's text layer has them, so the card shows the matching printed line as a hint.
    const lineCache = {};
    function regionSegments(tid) {
      if (lineCache[tid]) return lineCache[tid];
      const reg = (FX.regions || {})[tid];
      if (!reg) return (lineCache[tid] = []);
      const [key, y0, y1] = reg;
      const runs = (TEXT[key.split("_")[1]] || []).filter(r => !r[7] && r[1] >= y0 - 2 && r[1] <= y1 + 2 && String(r[6] || "").trim());
      const rows = [];
      runs.slice().sort((a, b) => a[1] - b[1] || a[0] - b[0]).forEach(r => {
        let row = rows.find(rw => Math.abs(rw.y - r[1]) < 2.5);
        if (!row) rows.push(row = { y: r[1], runs: [] });
        row.runs.push(r);
      });
      const segs = [];
      rows.forEach(row => {
        row.runs.sort((a, b) => a[0] - b[0]);
        let cur = null;
        row.runs.forEach(r => {
          const s = String(r[6]).trim();
          if (s === "|") { if (cur) segs.push(cur); cur = null; return; }            // "A … | B …" separators
          const bare = cur && /^\(?\d{1,2}[.)]?$/.test(cur.text);                     // "1." alone keeps the sentence beside it
          const starts = /^\d{1,2}\.$/.test(s) || /^[A-F]\s+\S/.test(s);            // a new numbered item or option
          if (cur && !bare && (r[0] - cur.end > 24 || starts)) { segs.push(cur); cur = null; }
          if (!cur) cur = { x: r[0], tx: r[0], y: row.y, text: "", end: 0 };
          else if (bare) cur.tx = r[0];
          cur.text += (cur.text && !/\s$/.test(cur.text) ? " " : "") + s;
          cur.end = r[0] + (r[3] || 0);
        });
        if (cur) segs.push(cur);
        row.text = row.runs.map(r => String(r[6]).trim()).filter(s => s !== "|").join(" ").replace(/\s+([,.?!])/g, "$1");
      });
      segs.rows = rows;
      const out = segs.map(s => ({ ...s, text: s.text.replace(/\s+/g, " ").trim() }));
      out.rows = rows;
      return (lineCache[tid] = out);
    }
    // a sentence that wraps: add the following lines of the same column
    function withWrap(segs, seg, text) {
      let y = seg.y;
      for (;;) {
        const next = segs.find(s => s.y > y + 1 && s.y <= y + 16 && Math.abs(s.x - seg.tx) < 16 && !/^(\(?\d{1,2}[.)]|[A-F]\s)/.test(s.text));
        if (!next) return text;
        text = (/-$/.test(text) ? text.slice(0, -1) : text + " ") + next.text;
        y = next.y;
      }
    }
    const MIN_HINT = 6;
    // hand-written hints where the printed line cannot be matched automatically (tid → item index → text)
    const HINTS = {
      kb_7b: [
        "Lea kann nicht kommen, ___ sie ihren Vater besucht.",
        "Ben schreibt den Freunden, ___ er sie einladen will.",
        "Ben schreibt den Freunden, weil er ___ will.",
        "… weil er sie einladen ___.",
        "Felix kommt gern, ___ er Ben lange nicht gesehen hat.",
        "Felix kommt gern, weil er ___ hat.",
        "… weil er Ben lange nicht gesehen ___."
      ]
    };
    function promptFor(tid, label) {
      const m = String(label || "").trim().match(/^\(?(\d{1,2})\)?\.?$/);
      if (!m) return "";
      const n = m[1];
      const segs = regionSegments(tid);
      // "(3)" inside a dialogue line, or a numbered sentence "3. … hat eine Wohnung gesucht."
      // dialogue: the whole printed line that holds "(3)", blanks included
      const row = (segs.rows || []).find(r => r.text.includes(`(${n})`) && r.text.length > MIN_HINT);
      if (row) return row.text;
      // "4 a Perfekt …" is the task heading, not item 4
      const numbered = segs.filter(s => new RegExp(`^${n}(?:[.)]\\s*|\\s+(?![a-h]\\s))\\S`).test(s.text) && s.text.length > n.length + MIN_HINT);
      const pick = numbered.sort((a, b) => b.text.length - a.text.length)[0];
      if (!pick) return "";
      return withWrap(segs, { ...pick, tx: pick.tx === pick.x ? pick.x + 12 : pick.tx }, pick.text.replace(new RegExp(`^${n}[.)]?\\s*`), ""));
    }
    function optionLabel(tid, v) {
      if (!/^[A-F]$/.test(String(v))) return "";
      const segs = regionSegments(tid);
      const seg = segs.find(s => new RegExp(`^${v}([.):]?\\s+\\S|$)`).test(s.text) && (s.text.length > 3 || segs.some(o => Math.abs(o.y - s.y) < 1 && o.x > s.x && o.x - s.x < 20)));
      if (!seg) return "";
      let text = seg.text.replace(new RegExp(`^${v}[.):]?\\s*`), "").replace(/\s[B-F]\s+[A-ZÄÖÜ].*$/, "");
      if (!text) {   // "C" printed apart from its sentence
        const side = segs.find(o => Math.abs(o.y - seg.y) < 1 && o.x > seg.x && o.x - seg.x < 20);
        if (!side) return "";
        return withWrap(segs, side, side.text);
      }
      return withWrap(segs, { ...seg, tx: seg.x + 12 }, text);
    }

    function textFieldHtml(t, idx, fl) {
      const tid = t.id;
      const ans = kit.getTaskAnswerMap(tid);
      const cur = ans[idx] || "";
      const res = resFor(tid, idx);
      const kind = fl.length ? fl[0][2] : "in";
      const lab = `${t.badge || tid}, ${idx + 1}`;
      const btn = (val, text, attr) => `<button type="button" class="k1-tc-opt${cur === val ? " is-on" + (res ? " " + res : "") : ""}" ${attr} aria-pressed="${cur === val}">${esc(text)}</button>`;
      if (kind === "pick" || kind === "cyc") {
        const vals = kind === "pick" ? [...new Set(fl.map(f => f[7]))] : String(fl[0][7] || "").split("|");
        return `<div class="k1-tc-opts">${vals.map(v => btn(v, v, `data-choice-task="${esc(tid)}" data-item-idx="${idx}" data-choice-val="${esc(v)}"`)).join("")}</div>`;
      }
      if (kind === "tick") {
        const on = cur === "x";
        const r = (kit.state.checked[tid] || {}).perItem;
        const st = r && r[idx] ? (r[idx].ok ? " is-right" : " is-wrong") : "";
        return `<button type="button" class="k1-tc-tick${on ? " is-on" : ""}${st}" data-k1-tick="${esc(tid)}" data-item-idx="${idx}" aria-pressed="${on}" aria-label="${esc(lab)}"></button>`;
      }
      const opts = kind === "sel" ? itemOpts(t, idx) : null;
      if (opts && opts.length) {
        const o = [`<option value="">– wählen –</option>`].concat(opts.map(v => { const l = optionLabel(tid, v); return `<option value="${esc(v)}"${cur === v ? " selected" : ""}>${esc(l ? `${v} – ${l}` : v)}</option>`; })).join("");
        return `<select class="k1-tc-in ${res}" data-task-input="${esc(tid)}" data-item-idx="${idx}" aria-label="${esc(lab)}">${o}</select>`;
      }
      const ph = fl.length && fl[0][7] && kind !== "sel" ? fl[0][7] : "";
      if (kind === "ta") return `<textarea class="k1-tc-in is-ta ${res}" rows="2" data-task-input="${esc(tid)}" data-item-idx="${idx}" aria-label="${esc(lab)}" spellcheck="false"${ph ? ` placeholder="${esc(ph)}"` : ""}>${esc(cur)}</textarea>`;
      return `<input type="text" class="k1-tc-in ${res}" value="${esc(cur)}" data-task-input="${esc(tid)}" data-item-idx="${idx}" autocomplete="off" autocapitalize="off" spellcheck="false" aria-label="${esc(lab)}"${ph ? ` placeholder="${esc(ph)}"` : ""} />`;
    }

    function textCardHtml(t) {
      const fx = FIELDS_BY_TASK[t.id] || {};
      const hasWrite = Object.values(fx).some(fl => fl.some(f => f[2] === "w"));
      if (hasWrite || t.type === "writing") {
        const v = typeof kit.state.answers[t.id] === "string" ? kit.state.answers[t.id] : "";
        return `<textarea class="k1-tc-in is-write" rows="6" data-writing-task="${esc(t.id)}" aria-label="${esc(t.title || t.id)}" spellcheck="false" placeholder="Schreiben Sie hier Ihre Antwort …">${esc(v)}</textarea>`;
      }
      // Tasks with a classic type (two columns, pairs, flow text, choice, cloze): the shared type renderer
      // (shared/task-types.js) uses the same answer keys (task id + item index) as this page's fields.
      const TT = window.BookTaskTypes;
      if (t.type !== "k1fx" && TT && TT.has(t.type)) {
        const body = TT.render(t, { esc, ansMap: kit.getTaskAnswerMap(t.id), checkState: kit.state.checked[t.id], state: kit.state });
        return `<div class="tt k1-tt">${TT.stimulusHtml ? TT.stimulusHtml(t, esc) : ""}${body}</div>`;
      }
      if (t.type !== "k1fx" || !Array.isArray(t.items) || !t.items.length) return "";
      const rows = t.items.map((it, i) => {
        const q = String(it.q || it.label || it.pre || "").trim();
        const hint = (HINTS[t.id] && HINTS[t.id][i]) || promptFor(t.id, q);
        return `<li class="k1-tc-row"><span class="k1-tc-q">${esc(q || String(i + 1))}${hint ? ` <span class="k1-tc-hint">${esc(hint)}</span>` : ""}</span><span class="k1-tc-f">${textFieldHtml(t, i, fx[i] || [])}</span></li>`;
      }).join("");
      return `<ol class="k1-tc-list">${rows}</ol>`;
    }

    function peekHtml(tid) {
      if (!(FX.regions || {})[tid]) return "";
      return `<details class="k1-tc-peek" data-k1-peek="${esc(tid)}"${openPeeks.has(tid) ? " open" : ""}>
          <summary>📖 Buchausschnitt ansehen</summary>
          <div class="k1-tc-peek-scroll">${cutoutHtml(tid, false)}</div>
        </details>`;
    }

    const R = {};
    Object.keys(FX.regions || {}).forEach(tid => {
      R[tid] = (t, ctx) => {
        // audio of the task next to its number (the printed speaker icons only exist on the full page)
        const audios = [...new Set([t.audioId, t.audioId2].concat(t.audioIds || []).filter(id => id && DATA.audioTracks[id]))];
        const audioBtn = audios.length && kit.audioTriggerHtml ? kit.audioTriggerHtml(audios, audios.map(id => DATA.audioTracks[id].code).join(" · ")) : "";
        const margin = `<span class="kp-num">${esc(String(t.badge || "").replace(/^(KB|ÜB)\s*/, "").replace(/\s*·.*$/, ""))}</span>${audioBtn}`;
        const head = `<div class="kp-head"><span class="kp-instr">${esc(t.instruction || t.title || "")}</span></div>`;
        // Lesemodus on a phone: the cut-out would shrink to ~45 % (unreadable) – show form rows + the excerpt on demand.
        if (ctx && ctx.mode === "cutout" && isNarrow()) {
          const tc = textCardHtml(t);
          if (tc) return kit.wrapEx(tid, margin, `${head}<div class="k1-tc">${tc}</div>${peekHtml(tid)}`);
        }
        return kit.wrapEx(tid, margin, `${head}${cutoutHtml(tid)}`);
      };
    });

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

    // cut-outs are 760 px wide like the page: shrink them to the card / window width
    function fitCut(c) {
      const inner = c.firstElementChild;
      const zmin = parseFloat(c.getAttribute("data-k1-zmin")) || 0;
      // a readable minimum size (phone excerpt): the excerpt keeps it and its box scrolls sideways
      const w = zmin ? (c.parentElement ? c.parentElement.clientWidth : 0) : c.clientWidth;
      if (!inner || !w) return;
      const s = Math.max(zmin, Math.min(1.15, w / 760));
      if (inner.style.zoom === s.toFixed(3)) return;
      inner.style.zoom = s.toFixed(3);
      if (zmin) c.style.width = (760 * s).toFixed(0) + "px";
      c.style.height = (parseFloat(inner.style.height) * s).toFixed(0) + "px";
    }
    // the card can still change width after the first layout (side panels, rotation): keep refitting
    const cutObserver = window.ResizeObserver ? new ResizeObserver(entries => entries.forEach(en => en.target.isConnected ? fitCut(en.target) : cutObserver.unobserve(en.target))) : null;
    function fitCuts(root) {
      root.querySelectorAll("[data-k1-cut]").forEach(c => {
        fitCut(c);
        if (cutObserver && !c.__k1Obs) { c.__k1Obs = true; cutObserver.observe(c); }
      });
    }

    // Touch: the printed blanks are ~20 px high, so a tap that lands just beside a field still opens it.
    let nearTapBound = false;
    function bindNearTap() {
      if (nearTapBound) return;
      nearTapBound = true;
      const SLOP = 14;
      const FIELD = ".k1-fx-in, .k1-fx-write, .k1-pick, .k1-cyc, .k1-bpick-btn, [data-k1-tick]";
      document.addEventListener("pointerdown", e => {
        if (e.pointerType !== "touch" && e.pointerType !== "pen") return;
        const page = e.target.closest && e.target.closest(".bk-page.k1-fx");
        if (!page || e.target.closest(FIELD + ", a, button, input, select, textarea, .k1-tools")) return;
        let best = null, bestD = SLOP;
        page.querySelectorAll(FIELD).forEach(el => {
          const r = el.getBoundingClientRect();
          if (!r.width) return;
          const dx = Math.max(r.left - e.clientX, 0, e.clientX - r.right);
          const dy = Math.max(r.top - e.clientY, 0, e.clientY - r.bottom);
          const d = Math.hypot(dx, dy);
          if (d < bestD) { bestD = d; best = el; }
        });
        if (!best) return;
        e.preventDefault();
        if (best.matches("input, textarea")) best.focus();
        else if (best.matches("select")) { best.focus(); try { best.showPicker(); } catch (_) {} }
        else best.click();
      }, { passive: false });
    }

    function bind(root, api) {
      bindNearTap();
      root.querySelectorAll("[data-k1-tick]").forEach(btn => {
        btn.addEventListener("click", () => {
          const tid = btn.getAttribute("data-k1-tick");
          const idx = Number(btn.getAttribute("data-item-idx"));
          const cur = kit.getTaskAnswerMap(tid);
          cur[idx] = cur[idx] === "x" ? "" : "x";
          kit.state.answers[tid] = cur;
          const on = cur[idx] === "x";
          btn.classList.toggle("is-on", on);
          btn.setAttribute("aria-pressed", String(on));
          if (api && api.saveState) api.saveState();
          if (api && api.updateProgressPill) api.updateProgressPill();
        });
      });
      root.querySelectorAll("[data-k1-cyc]").forEach(btn => {
        btn.addEventListener("click", () => {
          const tid = btn.getAttribute("data-k1-cyc");
          const idx = Number(btn.getAttribute("data-item-idx"));
          const opts = btn.getAttribute("data-opts").split("|");
          const cur = kit.getTaskAnswerMap(tid);
          const next = opts[opts.indexOf(cur[idx] || "") + 1] || "";
          cur[idx] = next;
          kit.state.answers[tid] = cur;
          const oi = opts.indexOf(next);
          btn.className = "k1-cyc" + (oi >= 0 ? " k1-cyc-" + oi : "");
          if (oi >= 0) btn.setAttribute("data-short", next.replace(/^wie /, "")); else btn.removeAttribute("data-short");
          if (api && api.saveState) api.saveState();
        });
      });
      root.querySelectorAll("[data-k1-peek]").forEach(d => {
        d.addEventListener("toggle", () => {
          const tid = d.getAttribute("data-k1-peek");
          if (d.open) { openPeeks.add(tid); fitCuts(d); scheduleFit(d); } else openPeeks.delete(tid);
        });
      });
      root.querySelectorAll("[data-k1-pad-toggle]").forEach(btn => {
        btn.addEventListener("click", () => {
          const tid = btn.getAttribute("data-k1-pad-toggle");
          const open = !openPads.has(tid);
          if (open) openPads.add(tid); else openPads.delete(tid);
          root.querySelectorAll(`[data-k1-pad="${CSS.escape(tid)}"]`).forEach(p => p.classList.toggle("is-open", open));
          root.querySelectorAll(`.k1-pad-btn[data-k1-pad-toggle="${CSS.escape(tid)}"]`).forEach(b => b.classList.toggle("is-open", open));
          root.querySelectorAll(`[data-k1-tools="${CSS.escape(tid)}"]`).forEach(b => b.classList.toggle("pad-open", open));
          if (open) { const f = root.querySelector(`[data-k1-pad="${CSS.escape(tid)}"] textarea, [data-k1-pad="${CSS.escape(tid)}"] input`); if (f) f.focus(); }
        });
      });
      // Prüfen on a task whose answer lives in a closed card: open the card first instead of an empty check.
      root.querySelectorAll(".k1-tools [data-check-task]").forEach(btn => {
        const tid = btn.getAttribute("data-check-task");
        if (!PADS[tid]) return;
        btn.addEventListener("click", e => {
          if (openPads.has(tid)) return;
          const a = (kit.state.answers || {})[tid];
          const filled = a && (typeof a === "string" ? a.trim() : Object.values(a).some(v => String(v || "").trim()));
          if (filled) return;
          e.stopImmediatePropagation(); e.preventDefault();
          const tg = root.querySelector(`.k1-pad-btn[data-k1-pad-toggle="${CSS.escape(tid)}"]`);
          if (tg) tg.click();
        }, true);
      });
      root.querySelectorAll("[data-k1-bpick]").forEach(btn => {
        btn.addEventListener("click", e => {
          e.stopPropagation();
          const menu = btn.nextElementSibling;
          const open = menu.hidden;
          root.querySelectorAll(".k1-bpick-menu").forEach(m => { m.hidden = true; m.parentElement.classList.remove("is-open"); });
          menu.hidden = !open; btn.parentElement.classList.toggle("is-open", open);
        });
      });
      if (!root.__k1bpick) {
        root.__k1bpick = true;
        document.addEventListener("click", e => {
          if (e.target.closest(".k1-bpick")) return;
          document.querySelectorAll(".k1-bpick-menu").forEach(m => { m.hidden = true; m.parentElement.classList.remove("is-open"); });
        });
      }
      // Long answers: shrink the field's font (down to 10px) instead of hiding text past the printed line.
      const fitField = el => {
        if (!el.dataset.k1Fs) el.dataset.k1Fs = parseFloat(getComputedStyle(el).fontSize) || 13;
        let fs = Number(el.dataset.k1Fs);
        el.style.fontSize = "";
        const over = () => (el.tagName === "TEXTAREA" ? el.scrollHeight - el.clientHeight > 2 : el.scrollWidth - el.clientWidth > 1);
        while (over() && fs > 10) { fs -= 0.5; el.style.fontSize = fs + "px"; }
        el.classList.toggle("k1-overfull", over());
      };
      root.querySelectorAll(".k1-fx input[data-task-input], .k1-fx textarea[data-task-input], .k1-fx textarea[data-writing-task]").forEach(el => {
        if (el.value) requestAnimationFrame(() => fitField(el));
        el.addEventListener("input", () => fitField(el));
      });
      scheduleFit(root);
      fitCuts(root);
      requestAnimationFrame(() => fitCuts(root));
      root.querySelectorAll("[data-img-task]").forEach(btn => {
        btn.addEventListener("click", (e) => {
          e.stopPropagation();
          const host = window.BookStudioHost;
          if (host && typeof host.openExerciseModal === "function") host.openExerciseModal(btn.getAttribute("data-img-task"));
        });
      });
    }

    return {
      R,
      renderKbPageHtml: (meta) => pageHtml(meta, "KB"),
      renderUbPageHtml: (meta) => pageHtml(meta, "UB"),
      bind
    };
  };
})();
