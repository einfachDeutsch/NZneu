/* ============================================================================
   Netzwerk neu A2 · shared task-type renderer for the v2 engine
   ----------------------------------------------------------------------------
   Renders a task from its data "type" (book-two-col, cloze, choice, tf, ...),
   ported from the classic engine (shared/engine.js) so that every chapter's
   existing task data works in the v2 Digital Edition without hand-made pages.
   The answer keys are the same as in the classic pages, so a learner's
   progress stays shared between "Kapitel N.html" and "Kapitel N v2.html".

   API (used by shared/book-view.js):
     BookTaskTypes.has(type)            -> true if this file can render the type
     BookTaskTypes.render(task, ctx)    -> HTML (ctx: {esc, ansMap, checkState, state})
     BookTaskTypes.bind(root, api)      -> extra handlers (named inputs, odd-one,
                                           word bank, umlaut bar, word counter)
   Styles: shared/task-types.css (everything scoped under .tt).
   ========================================================================== */
(() => {
  "use strict";

  const TYPES = new Set([
    "book-two-col", "book-pair-2col", "book-double-blank", "book-odd-one", "book-flow",
    "book-dialogue", "book-inline-choice", "book-matrix", "book-order-dialog",
    "book-horizontal", "book-ub9a", "matching", "choice", "tf", "cloze", "writing"
  ]);

  function render(task, ctx) {
    const esc = ctx.esc;
    const ansMap = ctx.ansMap || {};
    const checkState = ctx.checkState || null;
    const res = (i) => (checkState && checkState.perItem ? checkState.perItem[i] : null);
    const stCls = (r) => (r ? (r.ok ? "is-right" : "is-wrong") : "");
    const tid = esc(task.id);
    const exLine = task.exampleLine ? `<div class="bk-example"><strong>Beispiel:</strong> ${esc(task.exampleLine)}</div>` : "";

    const wordBank = () => (!task.wordBank || !task.wordBank.length) ? "" :
      `<div class="word-bank"><span class="word-bank-label">Wortkasten:</span>${task.wordBank.map(w => `<button type="button" class="wb-chip" data-tt-wb="${tid}" data-tt-word="${esc(w)}">${esc(w)}</button>`).join("")}</div>`;
    const umlautBar = () =>
      `<div class="umlaut-bar"><span class="umlaut-label">Sonderzeichen:</span>${["ä", "ö", "ü", "ß", "Ä", "Ö", "Ü"].map(ch => `<button type="button" class="umlaut-btn" data-tt-umlaut="${tid}" data-tt-char="${ch}">${ch}</button>`).join("")}</div>`;
    const sideFig = () => task.sideImg ? `
        <figure class="bk-side-fig">
          <img class="zoomable-img" src="${esc(task.sideImg.src)}" alt="${esc(task.sideImg.caption || "")}" loading="lazy" />
          ${task.sideImg.caption ? `<figcaption>${esc(task.sideImg.caption)}</figcaption>` : ""}
        </figure>` : "";
    const optionTags = (opts, val, empty) => [`<option value="">${empty}</option>`]
      .concat(opts.map(o => `<option value="${esc(o)}"${val === o ? " selected" : ""}>${esc(o)}</option>`)).join("");
    const textInput = (idx, val, cls, extra = "") =>
      `<input type="text" class="bk-blank ${cls}" value="${esc(val)}" placeholder="" data-task-input="${tid}" data-item-idx="${idx}" autocomplete="off"${extra} />`;

    switch (task.type) {
      case "book-two-col": {
        const opts = task.options && task.options.length ? task.options : Array.from(new Set(task.items.map(i => i.ans)));
        const leftRows = task.items.map((item, idx) => {
          const val = ansMap[idx] || "";
          const r = res(idx);
          return `
          <div class="bk-stem-row ${stCls(r)}">
            <span>${esc(item.q)}</span>
            <span style="display:inline-flex;align-items:center;gap:6px;">
              <select class="ex-select" style="min-width:74px;padding:4px 8px;" data-task-input="${tid}" data-item-idx="${idx}">${optionTags(opts, val, "—")}</select>
              ${r && !r.ok ? `<span class="ans-hint">→ ${esc(item.ans)}</span>` : ""}
            </span>
          </div>`;
        }).join("");
        const rightItems = (task.rightCol || []).map(r => `
          <div class="bk-opt-item"><span class="bk-opt-key">${esc(r.k)}</span><span>${esc(r.txt)}</span></div>`).join("");
        return `${exLine}
          <div class="${task.sideImg ? "bk-flow-wrap" : ""}">
            <div class="bk-two-col" style="flex:1 1 420px;">
              <div class="bk-col-list">${leftRows}</div>
              ${rightItems ? `<div class="bk-right-card">${rightItems}</div>` : ""}
            </div>
            ${sideFig()}
          </div>`;
      }

      case "book-pair-2col": {
        const rows = task.items.map((item, idx) => {
          const r = res(idx);
          return `
          <div class="bk-line-item ${stCls(r)}">
            <span>${esc(item.pre || "")}</span>
            ${textInput(idx, ansMap[idx] || "", "")}
            <span>${esc(item.post || "")}</span>
            ${r && !r.ok ? `<span class="ans-hint">→ ${esc(item.ans)}</span>` : ""}
          </div>`;
        }).join("");
        return `${exLine}${wordBank()}${umlautBar()}<div class="${task.sideImg ? "bk-flow-wrap" : ""}"><div class="bk-pair-2col" style="flex:1 1 420px;">${rows}</div>${sideFig()}</div>`;
      }

      case "book-double-blank": {
        const rows = task.items.map((item, idx) => {
          const r = res(idx);
          const c1 = r ? (r.ok1 ? "is-right" : "is-wrong") : "";
          const c2 = r ? (r.ok2 ? "is-right" : "is-wrong") : "";
          return `
          <div class="bk-line-item ${stCls(r)}">
            <span class="bk-num">${esc(item.num)}</span>
            <input type="text" class="bk-blank tiny ${c1}" value="${esc(ansMap[`a1_${idx}`] || "")}" placeholder="der/die/das" data-tt-named="${tid}" data-tt-key="a1_${idx}" autocomplete="off" />
            <span> ${esc(item.mid)} </span>
            <input type="text" class="bk-blank ${c2}" value="${esc(ansMap[`a2_${idx}`] || "")}" placeholder="Verb" data-tt-named="${tid}" data-tt-key="a2_${idx}" autocomplete="off" />
            ${r && !r.ok ? `<span class="ans-hint">→ ${esc(item.ans1)} / ${esc(item.ans2)}</span>` : ""}
          </div>`;
        }).join("");
        return `${exLine}${umlautBar()}<div class="bk-pair-2col">${rows}</div>`;
      }

      case "book-odd-one": {
        const ex = task.exampleRow ? `
          <div class="bk-odd-row" style="opacity:0.85;background:var(--surface-alt);border-radius:6px;margin-bottom:6px;">
            <div class="bk-odd-words">
              <span class="bk-num">${esc(task.exampleRow.num)}</span>
              ${task.exampleRow.words.map(w => `<span class="odd-word ${w === task.exampleRow.odd ? "struck" : ""}">${esc(w)}</span>`).join("")}
            </div>
            <span style="color:#2563eb;font-style:italic;font-weight:700;">→ ${esc(task.exampleRow.cat)} (Beispiel)</span>
          </div>` : "";
        const rows = task.items.map((item, idx) => {
          const uOdd = ansMap[`odd_${idx}`] || "";
          const r = res(idx);
          const catCls = r ? (r.catOk ? "is-right" : "is-wrong") : "";
          return `
          <div class="bk-odd-row ${stCls(r)}">
            <div class="bk-odd-words">
              <span class="bk-num">${esc(item.num)}</span>
              ${item.words.map(w => `<button type="button" class="odd-word ${uOdd === w ? "struck" : ""}" data-tt-odd="${tid}" data-tt-idx="${idx}" data-tt-word="${esc(w)}">${esc(w)}</button>`).join("")}
            </div>
            <div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap;">
              <input type="text" class="bk-blank ${catCls}" value="${esc(ansMap[`cat_${idx}`] || "")}" placeholder="Oberbegriff ..." data-tt-named="${tid}" data-tt-key="cat_${idx}" autocomplete="off" />
              ${r && !r.ok ? `<span class="ans-hint">→ <s>${esc(item.oddAns)}</s> · ${esc(item.catAns)}</span>` : ""}
            </div>
          </div>`;
        }).join("");
        return `${wordBank()}${umlautBar()}${ex}<div>${rows}</div>`;
      }

      case "book-flow": {
        const flow = (task.flowParts || []).map(part => {
          if (typeof part === "string") return esc(part).replace(/\n\n/g, "<br><br>").replace(/\n/g, "<br>");
          const i = part.blank;
          const r = res(i);
          const ans = task.items[i] ? task.items[i].ans : "";
          return `<span class="bk-num">${esc(part.num)}</span>${textInput(i, ansMap[i] || "", stCls(r))}${r && !r.ok ? `<span class="ans-hint">(${esc(ans)})</span>` : ""}`;
        }).join("");
        return `${wordBank()}${umlautBar()}<div class="bk-flow-wrap"><div class="bk-flow-sheet">${flow}</div>${sideFig()}</div>`;
      }

      case "book-dialogue": {
        const parts = (ps) => (ps || []).map(part => {
          if (typeof part === "string") return esc(part);
          const i = part.blank;
          const r = res(i);
          const ans = task.items[i] ? task.items[i].ans : "";
          const cls = [part.cls || "", stCls(r)].filter(Boolean).join(" ");
          return `${part.num ? `<span class="bk-num">${esc(part.num)}</span>` : ""}${textInput(i, ansMap[i] || "", cls)}${r && !r.ok ? `<span class="ans-hint">(${esc(ans)})</span>` : ""}`;
        }).join("");
        const cols = task.dialogueCols || [];
        const colsHtml = cols.map(col => `
          <div class="bk-dlg-col">
            ${col.heading ? `<div class="bk-dlg-col-head">${esc(col.heading)}</div>` : ""}
            ${col.img ? `<img class="bk-dlg-col-img zoomable-img" src="${esc(col.img.src)}" alt="${esc(col.img.caption || "")}" loading="lazy" />` : ""}
            ${(col.lines || []).map(line => `<div class="bk-dlg-line"><span class="tt-sp">${esc(line.sp)}</span><span>${parts(line.parts)}</span></div>`).join("")}
          </div>`).join("");
        return `${wordBank()}${umlautBar()}<div class="${cols.length > 1 ? "bk-dlg-cols" : ""}">${colsHtml}</div>`;
      }

      case "book-inline-choice": {
        const dlg = (task.dialogueLines || []).map(line => {
          const inner = line.parts.map(part => {
            if (typeof part === "string") return esc(part);
            const i = part.pick;
            const val = ansMap[i] || "";
            const r = res(i);
            const ans = task.items[i] ? task.items[i].ans : "";
            const btns = part.opts.map(opt => `<button type="button" class="bk-pick-opt ${val === opt ? "selected" : ""}" data-choice-task="${tid}" data-item-idx="${i}" data-choice-val="${esc(opt)}">${esc(opt)}</button>`).join("");
            return `<span class="bk-inline-pick ${stCls(r)}">${btns}</span>${r && !r.ok ? `<span class="ans-hint">→ ${esc(ans)}</span>` : ""}`;
          }).join("");
          return `<div class="bk-dlg-line"><span class="tt-sp">${esc(line.sp)}</span><span>${inner}</span></div>`;
        }).join("");
        return `<div class="bk-flow-wrap"><div class="bk-flow-sheet">${dlg}</div>${sideFig()}</div>`;
      }

      case "book-matrix": {
        let head, body;
        if (task.rowQuestions) {
          head = (task.colLabels || []).map(c => `<th style="text-align:center;">${esc(c)}</th>`).join("");
          body = (task.rows || []).map((row, rIdx) => {
            const val = ansMap[rIdx] || "";
            const r = res(rIdx);
            const tds = (task.colLabels || []).map(cLab => {
              const sel = val === cLab;
              let c = "";
              if (r && row.ans === cLab && !r.ok) c = "is-right";
              if (r && sel) c = r.ok ? "is-right" : "is-wrong";
              return `<td class="${c}" style="text-align:center;"><button type="button" class="matrix-box-btn ${sel ? "selected" : ""}" data-choice-task="${tid}" data-item-idx="${rIdx}" data-choice-val="${esc(cLab)}" aria-label="${esc(cLab)}">${sel ? "✓" : ""}</button></td>`;
            }).join("");
            return `<tr><td>${esc(row.label)}</td>${tds}</tr>`;
          }).join("");
        } else {
          head = (task.cols || []).map(c => `<th>${esc(c.label)}</th>`).join("");
          body = (task.rowsLabel || []).map(rowLab => {
            const tds = (task.cols || []).map((col, idx) => {
              const sel = (ansMap[idx] || "") === rowLab;
              const r = res(idx);
              let c = "";
              if (r && col.ans === rowLab && !r.ok) c = "is-right";
              if (r && sel) c = r.ok ? "is-right" : "is-wrong";
              return `<td class="${c}"><button type="button" class="matrix-box-btn ${sel ? "selected" : ""}" data-choice-task="${tid}" data-item-idx="${idx}" data-choice-val="${esc(rowLab)}" aria-label="${esc(rowLab)}">${sel ? "✓" : ""}</button></td>`;
            }).join("");
            return `<tr><td>${esc(rowLab)}</td>${tds}</tr>`;
          }).join("");
        }
        return `
          <div class="bk-flow-wrap">
            <div style="flex:1 1 420px;overflow-x:auto;">
              <table class="bk-matrix-table"><thead><tr><th></th>${head}</tr></thead><tbody>${body}</tbody></table>
            </div>
            ${sideFig()}
          </div>`;
      }

      case "book-order-dialog": {
        const cols = (task.colsData || []).map(col => {
          const lines = col.lines.map(l => {
            if (l.fixedNum) return `<div class="bk-order-line"><span class="bk-fixed-num">${esc(l.fixedNum)}</span><span class="tt-sp">${esc(l.sp)}</span><span>${esc(l.txt)}</span></div>`;
            const i = l.itemIdx;
            const r = res(i);
            return `
            <div class="bk-order-line ${stCls(r)}">
              <input type="text" class="bk-blank tiny" style="min-width:34px;max-width:44px;" value="${esc(ansMap[i] || "")}" placeholder="?" data-task-input="${tid}" data-item-idx="${i}" autocomplete="off" inputmode="numeric" />
              <span class="tt-sp">${esc(l.sp)}</span>
              <span>${esc(l.txt)}${r && !r.ok ? ` <span class="ans-hint">→ ${esc(l.ans)}</span>` : ""}</span>
            </div>`;
          }).join("");
          return `<div class="bk-order-col"><h4>${esc(col.heading)}</h4>${lines}</div>`;
        }).join("");
        return `<div class="bk-order-grid">${cols}</div>`;
      }

      case "book-horizontal": {
        const opts = task.options && task.options.length ? task.options : Array.from(new Set(task.items.map(i => i.ans)));
        const cells = (task.items || []).map((item, idx) => {
          const r = res(idx);
          return `
          <div class="bk-horiz-cell ${stCls(r)}">
            <span>${esc(item.label)}</span>
            <select class="ex-select" style="min-width:0;width:100%;" data-task-input="${tid}" data-item-idx="${idx}">${optionTags(opts, ansMap[idx] || "", "— wählen —")}</select>
            ${r && !r.ok ? `<span class="ans-hint">→ ${esc(item.ans)}</span>` : ""}
          </div>`;
        }).join("");
        return `${wordBank()}<div class="bk-horiz-grid">${cells}</div>`;
      }

      case "book-ub9a": {
        const solBox = (solIdx, width, placeholder) => {
          const r = res(solIdx);
          return `
            <div style="margin-top:10px;padding:9px 12px;background:#fef9c3;color:#713f12;border-radius:8px;font-weight:800;display:flex;align-items:center;gap:10px;flex-wrap:wrap;">
              <span>Lösungswort:</span>
              <input type="text" class="bk-blank ${stCls(r)}" style="background:#fff;border-radius:4px;padding:3px 8px;width:${width}px;" value="${esc(ansMap[solIdx] || "")}" placeholder="${esc(placeholder)}" data-task-input="${tid}" data-item-idx="${solIdx}" autocomplete="off" />
              ${r && !r.ok ? `<span class="ans-hint">→ ${esc(task.solutionWordAns)}</span>` : ""}
            </div>`;
        };
        if (task.singleCol) {
          const boxes = (len, keyLabels) => {
            const map = {};
            (keyLabels || []).forEach(kl => { map[kl.pos] = kl.label; });
            let h = "";
            for (let k = 1; k <= len; k++) h += `<span class="dash-cell${map[k] ? " key" : ""}"${map[k] ? ` data-knum="${esc(map[k])}"` : ""}></span>`;
            return `<span class="bk-dash-boxes" title="${len} Buchstaben">${h}</span>`;
          };
          const rows = (task.rows || []).map((row, rIdx) => {
            const r = res(rIdx);
            return `
            <div class="bk-ub9a-row" style="grid-template-columns:30px 1fr auto;gap:10px;align-items:center;">
              <span class="bk-num">${esc(row.num)}</span>
              <div style="font-size:13.5px;">${esc(row.clue || "")}</div>
              <div class="bk-ub9a-keycell" style="flex-wrap:wrap;justify-content:flex-end;">
                ${textInput(rIdx, ansMap[rIdx] || "", stCls(r))}
                ${boxes(row.len, row.keyLabels)}
                ${r && !r.ok ? `<span class="ans-hint">${esc(row.wordAns)}</span>` : ""}
              </div>
            </div>`;
          }).join("");
          return `${umlautBar()}<div class="bk-ub9a-rows"><div>${rows}</div>${solBox((task.rows || []).length, 160, task.solPlaceholder || "")}</div>`;
        }
        const boxes = (len, keyPos) => {
          let h = "";
          for (let k = 1; k <= len; k++) h += `<span class="dash-cell${k === keyPos ? " key" : ""}"></span>`;
          return `<span class="bk-dash-boxes" title="${len} Buchstaben">${h}</span>`;
        };
        const exRow = task.exampleRow ? `
          <div class="bk-ub9a-row" style="background:var(--surface-alt);border-radius:6px;margin-bottom:6px;">
            <span class="bk-num">${esc(task.exampleRow.num)}</span>
            <div class="bk-ub9a-keycell">
              <span style="color:#2563eb;font-weight:700;font-style:italic;">${esc(task.exampleRow.word)}</span>
              ${boxes(task.exampleRow.len || 6, task.exampleRow.keyPos || 6)}
            </div>
            <span style="color:#2563eb;font-style:italic;">${esc(task.exampleRow.full)} (Beispiel)</span>
          </div>` : "";
        const rows = (task.rows || []).map((row, rIdx) => {
          const wIdx = rIdx * 2;
          const fIdx = rIdx * 2 + 1;
          const rW = res(wIdx);
          const rF = res(fIdx);
          return `
            <div class="bk-ub9a-row">
              <span class="bk-num">${esc(row.num)}</span>
              <div class="bk-ub9a-keycell">
                ${textInput(wIdx, ansMap[wIdx] || "", stCls(rW))}
                ${boxes(row.len, row.keyPos)}
                ${rW && !rW.ok ? `<span class="ans-hint">${esc(row.wordAns)}</span>` : ""}
              </div>
              <div>
                <input type="text" class="bk-blank wide ${stCls(rF)}" value="${esc(ansMap[fIdx] || "")}" placeholder="Artikel Singular, Plural" data-task-input="${tid}" data-item-idx="${fIdx}" autocomplete="off" />
                ${rF && !rF.ok ? `<span class="ans-hint">${esc(row.fullAns)}</span>` : ""}
              </div>
            </div>`;
        }).join("");
        const strip = task.utensilImg ? `<div class="bk-ub9a-strip"><img class="zoomable-img" src="${esc(task.utensilImg.src)}" alt="${esc(task.utensilImg.caption || "")}" loading="lazy" /></div>` : "";
        return `${umlautBar()}<div class="bk-ub9a-wrap">${strip}<div class="bk-ub9a-rows">${exRow}<div>${rows}</div>${solBox((task.rows || []).length * 2, 150, "10 Buchstaben ...")}</div></div>`;
      }

      case "matching": {
        const opts = task.options && task.options.length ? task.options : Array.from(new Set(task.items.map(i => i.ans)));
        const rows = task.items.map((item, idx) => {
          const r = res(idx);
          return `
          <div class="ex-row ${stCls(r)}">
            <div class="ex-q">${esc(item.q)}</div>
            <select class="ex-select" data-task-input="${tid}" data-item-idx="${idx}">${optionTags(opts, ansMap[idx] || "", "— wählen —")}</select>
            ${r && !r.ok ? `<span class="ans-hint">→ ${esc(item.ans)}</span>` : ""}
          </div>`;
        }).join("");
        return `${exLine}<div class="ex-list">${rows}</div>`;
      }

      case "choice": {
        const cards = task.items.map((item, idx) => {
          const val = ansMap[idx] || "";
          const r = res(idx);
          const btns = item.opts.map(opt => `<button type="button" class="opt-pill ${val === opt ? "selected" : ""}" data-choice-task="${tid}" data-item-idx="${idx}" data-choice-val="${esc(opt)}">${esc(opt)}</button>`).join("");
          return `
          <div class="choice-card ${stCls(r)}">
            <div class="choice-q">${esc(item.q)}</div>
            <div class="choice-opts">${btns}</div>
            ${r && !r.ok ? `<div class="ans-hint" style="margin-top:6px;">Richtig: ${esc(item.ans)}</div>` : ""}
          </div>`;
        }).join("");
        return `<div class="ex-list">${cards}</div>`;
      }

      case "tf": {
        const rows = task.items.map((item, idx) => {
          const val = ansMap[idx] || "";
          const r = res(idx);
          return `
          <div class="ex-row ${stCls(r)}">
            <div class="ex-q">${esc(item.q)}</div>
            <div class="tf-pills">
              <button type="button" class="tf-btn ${val === "richtig" ? "selected" : ""}" data-choice-task="${tid}" data-item-idx="${idx}" data-choice-val="richtig">Richtig</button>
              <button type="button" class="tf-btn ${val === "falsch" ? "selected" : ""}" data-choice-task="${tid}" data-item-idx="${idx}" data-choice-val="falsch">Falsch</button>
            </div>
            ${r && !r.ok ? `<span class="ans-hint">→ ${esc(item.ans)}</span>` : ""}
          </div>`;
        }).join("");
        return `<div class="ex-list">${rows}</div>`;
      }

      case "cloze": {
        const rows = task.items.map((item, idx) => {
          const r = res(idx);
          return `
          <div class="cloze-row ${stCls(r)}">
            <span>${esc(item.pre || "")}</span>
            ${textInput(idx, ansMap[idx] || "", "wide")}
            <span>${esc(item.post || "")}</span>
            ${r && !r.ok ? `<span class="ans-hint">→ ${esc(item.ans)}</span>` : ""}
          </div>`;
        }).join("");
        return `${exLine}${wordBank()}${umlautBar()}<div class="ex-list">${rows}</div>`;
      }

      case "writing": {
        const txt = ctx.state && typeof ctx.state.answers[task.id] === "string" ? ctx.state.answers[task.id] : "";
        const words = txt.trim() ? txt.trim().split(/\s+/).length : 0;
        return `
          ${task.promptText ? `<div class="note-box" style="margin-bottom:10px;white-space:pre-line;"><strong>Startimpuls:</strong>\n${esc(task.promptText)}</div>` : ""}
          <textarea class="writing-area" data-writing-task="${tid}" placeholder="Schreiben Sie hier Ihren deutschen Text ...">${esc(txt)}</textarea>
          <div class="writing-meta"><span data-tt-wc="${tid}">${words} Wörter</span><span>Speichert automatisch beim Tippen</span></div>`;
      }
    }
    return "";
  }

  // Pictures and the task's reading text (stimulus). stimulusHtml is authored
  // chapter data (no user input), exactly as the classic pages show it.
  function stimulusHtml(task, esc) {
    const imgs = (task.images || []).map(img => `
      <figure class="task-img-card img-${esc(img.size || "md")}">
        <img class="zoomable-img" src="${esc(img.src)}" alt="${esc(img.caption || task.title || "")}" loading="lazy" />
        ${img.caption ? `<figcaption>${esc(img.caption)}</figcaption>` : ""}
      </figure>`).join("");
    return `${imgs ? `<div class="task-img-gallery">${imgs}</div>` : ""}${task.stimulusHtml ? `<div class="tt-stim">${task.stimulusHtml}</div>` : ""}`;
  }

  let lastFocus = { taskId: null, el: null };

  function bind(root, api) {
    const answerMap = (tid) => {
      const v = api.state.answers[tid];
      return (v && typeof v === "object" && !Array.isArray(v)) ? v : {};
    };
    root.querySelectorAll(".tt input.bk-blank").forEach(el => {
      const tid = el.getAttribute("data-task-input") || el.getAttribute("data-tt-named");
      el.addEventListener("focus", () => { lastFocus = { taskId: tid, el }; });
    });

    // Named inputs (double-blank a1_/a2_, odd-one cat_)
    root.querySelectorAll("[data-tt-named]").forEach(el => {
      const tid = el.getAttribute("data-tt-named");
      const key = el.getAttribute("data-tt-key");
      el.addEventListener("input", () => {
        const cur = answerMap(tid);
        cur[key] = el.value;
        api.state.answers[tid] = cur;
        api.saveState();
      });
    });

    // Odd-one-out: strike one word per row (odd_<idx>)
    root.querySelectorAll("[data-tt-odd]").forEach(btn => {
      btn.addEventListener("click", () => {
        const tid = btn.getAttribute("data-tt-odd");
        const idx = btn.getAttribute("data-tt-idx");
        const cur = answerMap(tid);
        cur[`odd_${idx}`] = btn.getAttribute("data-tt-word");
        api.state.answers[tid] = cur;
        api.saveState();
        const row = btn.closest(".bk-odd-words");
        if (row) row.querySelectorAll("[data-tt-odd]").forEach(b => b.classList.toggle("struck", b === btn));
      });
    });

    const targetFor = (tid) => {
      if (lastFocus.taskId === tid && lastFocus.el && document.body.contains(lastFocus.el)) return lastFocus.el;
      const scope = root.querySelector(`[data-ex-id="${CSS.escape(tid)}"]`) || root;
      const inputs = Array.from(scope.querySelectorAll("input.bk-blank"));
      return inputs.find(i => !i.value.trim()) || inputs[0] || null;
    };

    // Word bank: put the word into the focused (or first empty) field
    root.querySelectorAll("[data-tt-wb]").forEach(chip => {
      chip.addEventListener("click", () => {
        const el = targetFor(chip.getAttribute("data-tt-wb"));
        if (!el) return;
        el.value = chip.getAttribute("data-tt-word");
        el.dispatchEvent(new Event("input"));
        el.focus();
      });
    });

    // Umlaut bar: insert at the caret
    root.querySelectorAll("[data-tt-umlaut]").forEach(btn => {
      btn.addEventListener("mousedown", e => e.preventDefault()); // keep focus in the field
      btn.addEventListener("click", () => {
        const el = targetFor(btn.getAttribute("data-tt-umlaut"));
        if (!el) return;
        const ch = btn.getAttribute("data-tt-char");
        const start = el.selectionStart ?? el.value.length;
        const end = el.selectionEnd ?? el.value.length;
        el.value = el.value.slice(0, start) + ch + el.value.slice(end);
        el.dispatchEvent(new Event("input"));
        el.focus();
        if (el.setSelectionRange) el.setSelectionRange(start + 1, start + 1);
      });
    });

    // Live word counter for writing tasks
    root.querySelectorAll(".tt [data-writing-task]").forEach(ta => {
      const tid = ta.getAttribute("data-writing-task");
      ta.addEventListener("input", () => {
        const words = ta.value.trim() ? ta.value.trim().split(/\s+/).length : 0;
        root.querySelectorAll(`[data-tt-wc="${CSS.escape(tid)}"]`).forEach(el => { el.textContent = `${words} Wörter`; });
      });
    });
  }

  window.BookTaskTypes = { has: (type) => TYPES.has(type), render, stimulusHtml, bind };
})();
