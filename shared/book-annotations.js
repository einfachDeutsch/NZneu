/* ==========================================================================
   BookAnnotations — Per-page Pen, Marker, Eraser, Text, Mask, Note, Area & Translate
   ========================================================================== */
(() => {
  "use strict";

  const chapterData = () => window.BOOK_CHAPTER_DATA || window.KAP4_BOOK_DATA || null;
  const ANNOT_KEY = `netzwerk_v2_annots_kap${(chapterData() && chapterData().config && chapterData().config.nr) || 4}`;
  const PAGE_W = 760;
  const PAGE_H = 1030;

  let activeTool = "cursor"; // cursor | translate | pen | marker | eraser | text | mask | note | area
  let penCfg = { width: 2, color: "#111827" };
  let markerCfg = { width: 18, color: "#fde047" };
  let store = loadAnnots();
  let onToolChangeCb = null;
  let undoStack = [];
  let redoStack = [];
  const MAX_HISTORY = 40;

  function syncUndoButtons() {
    const uBtn = document.getElementById("alAnnotUndoBtn");
    const rBtn = document.getElementById("alAnnotRedoBtn");
    if (uBtn) uBtn.disabled = undoStack.length === 0;
    if (rBtn) rBtn.disabled = redoStack.length === 0;
  }

  function pushHistory() {
    try {
      undoStack.push(JSON.stringify(store));
      if (undoStack.length > MAX_HISTORY) undoStack.shift();
      redoStack = [];
      syncUndoButtons();
    } catch { /* ignore */ }
  }

  function loadAnnots() {
    const base = () => ({
      activeVersion: "default",
      versions: {
        original: { id: "original", name: "Original (sauber)", readonly: true, pages: {} },
        default: { id: "default", name: "Meine Notizen", readonly: false, pages: {} }
      }
    });
    try {
      const raw = localStorage.getItem(ANNOT_KEY);
      if (!raw) return base();
      const parsed = JSON.parse(raw);
      if (parsed && typeof parsed === "object" && parsed.versions && parsed.activeVersion) {
        const res = base();
        Object.keys(parsed.versions).forEach(k => {
          if (k === "original") return;
          const v = parsed.versions[k];
          if (v && typeof v === "object") {
            res.versions[k] = { id: k, name: v.name || k, readonly: false, pages: v.pages || {} };
          }
        });
        res.activeVersion = res.versions[parsed.activeVersion] ? parsed.activeVersion : "default";
        return res;
      }
      // Migrate legacy flat { KB_44: { ... } } format into default version
      const res = base();
      if (parsed && typeof parsed === "object") {
        res.versions.default.pages = parsed;
      }
      return res;
    } catch { return base(); }
  }

  function saveAnnots() {
    try {
      store._updatedAt = Date.now();
      localStorage.setItem(ANNOT_KEY, JSON.stringify(store));
      syncUndoButtons();
      if (window.NetzwerkCloud && typeof window.NetzwerkCloud.notifyLocalSave === "function") {
        window.NetzwerkCloud.notifyLocalSave();
      }
    } catch { /* ignore */ }
  }

  function isReadOnlyVersion() {
    return store.activeVersion === "original";
  }

  function getActivePages() {
    if (isReadOnlyVersion()) return {};
    const v = store.versions[store.activeVersion] || store.versions.default;
    if (!v.pages) v.pages = {};
    return v.pages;
  }

  function ensurePage(pageKey) {
    if (isReadOnlyVersion()) {
      return { strokes: [], shapes: [], notes: [], texts: [] };
    }
    const pages = getActivePages();
    if (!pages[pageKey]) {
      pages[pageKey] = { strokes: [], shapes: [], notes: [], texts: [] };
    }
    const p = pages[pageKey];
    if (!p.strokes) p.strokes = [];
    if (!p.shapes) p.shapes = [];
    if (!p.notes) p.notes = [];
    if (!p.texts) p.texts = [];
    return p;
  }

  function uid() {
    return "a" + Math.random().toString(36).slice(2, 9);
  }

  function esc(str) {
    return String(str || "")
      .replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;").replace(/'/g, "&#39;");
  }

  // Coordinate converter accounting for CSS transform scale() on .bk-scale-inner
  function clientToPageCoords(pageEl, clientX, clientY) {
    const r = pageEl.getBoundingClientRect();
    const w = pageEl.offsetWidth || PAGE_W;
    const h = pageEl.offsetHeight || PAGE_H;
    const x = Math.max(0, Math.min(w, ((clientX - r.left) / (r.width || 1)) * w));
    const y = Math.max(0, Math.min(h, ((clientY - r.top) / (r.height || 1)) * h));
    return { x: Math.round(x * 10) / 10, y: Math.round(y * 10) / 10, w, h };
  }

  // Vocabulary lookup for Mark & Translate
  function lookupVocab(rawWord) {
    const vocab = (chapterData() && chapterData().vocabData) || [];
    const clean = String(rawWord || "").replace(/[.,!?;:„“"‚‘’'()\[\]–—…]/g, "").trim().toLowerCase();
    if (!clean || clean.length < 2) return null;

    // 1. Exact or article-stripped match
    for (const v of vocab) {
      const head = v.de.toLowerCase().replace(/\|/g, "");
      const bare = head.replace(/^(der|die|das|sich)\s+/i, "").split(/[,(]/)[0].trim();
      if (bare === clean || head === clean) return v;
    }
    // 2. Prefix/stem match (handles inflected verbs/plurals like "erinnere", "gefeiert", "freut")
    const stem = clean.length >= 4 ? clean.slice(0, Math.max(4, clean.length - 2)) : clean;
    for (const v of vocab) {
      const head = v.de.toLowerCase().replace(/\|/g, "");
      const bare = head.replace(/^(der|die|das|sich)\s+/i, "").split(/[,(]/)[0].trim();
      if (bare.startsWith(stem) || clean.startsWith(bare.slice(0, Math.max(4, bare.length - 2)))) return v;
    }
    // 3. Example sentence mention
    for (const v of vocab) {
      if ((v.ex || "").toLowerCase().includes(clean)) return v;
    }
    return { de: rawWord, en: "(Kein direkter Eintrag im Kapitelwortschatz — zum Vorlesen klicken)", ex: "", speak: rawWord, fallback: true };
  }

  function extractWordAtPoint(clientX, clientY) {
    let range = null;
    if (document.caretRangeFromPoint) {
      range = document.caretRangeFromPoint(clientX, clientY);
    } else if (document.caretPositionFromPoint) {
      const pos = document.caretPositionFromPoint(clientX, clientY);
      if (pos) {
        range = document.createRange();
        range.setStart(pos.offsetNode, pos.offset);
      }
    }
    if (!range || !range.startContainer || range.startContainer.nodeType !== Node.TEXT_NODE) return "";
    const text = range.startContainer.textContent || "";
    let i = range.startOffset;
    if (i >= text.length) i = text.length - 1;
    const isWordChar = (ch) => /[A-Za-zÄÖÜäöüß\-]/.test(ch);
    if (!isWordChar(text[i])) return "";
    let s = i, e = i;
    while (s > 0 && isWordChar(text[s - 1])) s--;
    while (e < text.length && isWordChar(text[e])) e++;
    return text.slice(s, e).trim();
  }

  function showTranslateCard(word, clientX, clientY) {
    let card = document.getElementById("alTranslateCard");
    if (!card) {
      card = document.createElement("div");
      card.id = "alTranslateCard";
      card.className = "al-translate-card";
      document.body.appendChild(card);
    }
    const hit = lookupVocab(word);
    if (!hit) return;
    let arVisible = Boolean(window.BookStudioHost?.isArabicShown?.());
    card.innerHTML = `
      <div class="al-tc-head">
        <strong>${esc(hit.de)}</strong>
        <div style="display:flex;gap:4px;">
          ${hit.ar ? `<button type="button" class="al-tc-btn al-ar-toggle ${arVisible ? "is-active" : ""}" id="alTcArBtn" title="Arabische Übersetzung anzeigen">AR</button>` : ""}
          <button type="button" class="al-tc-btn" id="alTcSpeak" title="Vorlesen">🔊</button>
          <button type="button" class="al-tc-btn" id="alTcClose" title="Schließen">✕</button>
        </div>
      </div>
      <div class="al-tc-en">${esc(hit.en)}</div>
      ${hit.ar ? `<div class="al-tc-ar ${arVisible ? "" : "hidden"}" id="alTcArText" dir="rtl">${arVisible ? esc(hit.ar) : ""}</div>` : ""}
      ${hit.ex ? `<div class="al-tc-ex">${esc(hit.ex)}</div>` : ""}
    `;
    const left = Math.min(window.innerWidth - 290, Math.max(12, clientX - 40));
    const top = Math.min(window.innerHeight - 160, Math.max(60, clientY + 14));
    card.style.left = `${left}px`;
    card.style.top = `${top}px`;
    card.classList.remove("hidden");
    const arBtn = card.querySelector("#alTcArBtn");
    const arEl = card.querySelector("#alTcArText");
    if (arBtn && arEl) {
      arBtn.addEventListener("click", () => {
        arVisible = !arVisible;
        arBtn.classList.toggle("is-active", arVisible);
        arEl.textContent = arVisible ? hit.ar : "";
        arEl.classList.toggle("hidden", !arVisible);
      });
    }
    card.querySelector("#alTcClose").addEventListener("click", () => card.classList.add("hidden"));
    card.querySelector("#alTcSpeak").addEventListener("click", () => {
      if ("speechSynthesis" in window) {
        window.speechSynthesis.cancel();
        const u = new SpeechSynthesisUtterance(hit.speak || hit.de);
        u.lang = "de-DE";
        window.speechSynthesis.speak(u);
      }
    });
  }

  function renderPageOverlay(pageEl, pageKey) {
    const pData = ensurePage(pageKey);
    let layer = pageEl.querySelector(".al-annot-layer");
    if (!layer) {
      layer = document.createElement("div");
      layer.className = "al-annot-layer";
      pageEl.appendChild(layer);
    }
    const h = pageEl.offsetHeight || PAGE_H;
    if (isReadOnlyVersion()) {
      layer.innerHTML = `<svg class="al-annot-svg" viewBox="0 0 ${PAGE_W} ${h}" preserveAspectRatio="none"></svg>`;
      return;
    }
    const strokesSvg = pData.strokes.map(s => `
      <path d="${esc(s.d)}" fill="none" stroke="${esc(s.color)}" stroke-width="${s.width}"
        stroke-linecap="round" stroke-linejoin="round" opacity="${s.kind === "marker" ? "0.38" : "1"}"
        class="al-svg-item" data-annot-kind="stroke" data-annot-id="${esc(s.id)}" />
    `).join("");

    const shapesSvg = pData.shapes.map(sh => {
      const isMask = sh.kind === "mask";
      return `<rect x="${sh.x}" y="${sh.y}" width="${sh.w}" height="${sh.h}" rx="3"
        fill="${isMask ? "#1e293b" : "rgba(0, 95, 127, 0.14)"}"
        stroke="${isMask ? "#0f172a" : "#005F7F"}" stroke-width="${isMask ? 1 : 2}"
        class="al-svg-item" data-annot-kind="shape" data-annot-id="${esc(sh.id)}" />`;
    }).join("");

    const shapeBtns = pData.shapes.map(sh => `
      <button type="button" class="al-obj-del" style="left:${sh.x + sh.w - 18}px;top:${sh.y + 3}px;"
        data-del-kind="shape" data-del-id="${esc(sh.id)}" title="Entfernen">×</button>
    `).join("");

    const notesHtml = pData.notes.map(n => `
      <div class="al-sticky-wrap" style="left:${n.x}px;top:${n.y}px;">
        <button type="button" class="al-sticky-pin ${n.open ? "is-open" : ""}" data-toggle-note="${esc(n.id)}" title="Notiz">💬</button>
        ${n.open ? `<div class="al-sticky-pop">
          <div class="al-sticky-head"><span>Notiz</span><button type="button" data-del-kind="note" data-del-id="${esc(n.id)}">✕</button></div>
          <textarea class="al-sticky-ta" rows="3" data-edit-note="${esc(n.id)}" placeholder="Notiz schreiben ...">${esc(n.text)}</textarea>
        </div>` : ""}
      </div>
    `).join("");

    const textsHtml = pData.texts.map(tx => `
      <div class="al-freetext-wrap" style="left:${tx.x}px;top:${tx.y}px;">
        <button type="button" class="al-freetext-del" data-del-kind="text" data-del-id="${esc(tx.id)}" title="Löschen">×</button>
        <input type="text" class="al-freetext-inp" value="${esc(tx.text)}" placeholder="Text eingeben ..." data-edit-text="${esc(tx.id)}" />
      </div>
    `).join("");

    layer.innerHTML = `
      <svg class="al-annot-svg" viewBox="0 0 ${PAGE_W} ${h}" preserveAspectRatio="none">
        ${shapesSvg}
        ${strokesSvg}
        <g class="al-preview-g"></g>
      </svg>
      ${shapeBtns}
      ${notesHtml}
      ${textsHtml}
    `;

    // Bind object events
    layer.querySelectorAll("[data-del-id]").forEach(btn => {
      btn.addEventListener("click", (e) => {
        e.stopPropagation();
        pushHistory();
        const kind = btn.getAttribute("data-del-kind");
        const id = btn.getAttribute("data-del-id");
        if (kind === "shape") pData.shapes = pData.shapes.filter(x => x.id !== id);
        if (kind === "note") pData.notes = pData.notes.filter(x => x.id !== id);
        if (kind === "text") pData.texts = pData.texts.filter(x => x.id !== id);
        saveAnnots();
        renderPageOverlay(pageEl, pageKey);
      });
    });

    layer.querySelectorAll("[data-toggle-note]").forEach(btn => {
      btn.addEventListener("click", (e) => {
        e.stopPropagation();
        const id = btn.getAttribute("data-toggle-note");
        const n = pData.notes.find(x => x.id === id);
        if (n) {
          n.open = !n.open;
          saveAnnots();
          renderPageOverlay(pageEl, pageKey);
        }
      });
    });

    layer.querySelectorAll("[data-edit-note]").forEach(ta => {
      ta.addEventListener("input", () => {
        const id = ta.getAttribute("data-edit-note");
        const n = pData.notes.find(x => x.id === id);
        if (n) { n.text = ta.value; saveAnnots(); }
      });
    });

    layer.querySelectorAll("[data-edit-text]").forEach(inp => {
      inp.addEventListener("input", () => {
        const id = inp.getAttribute("data-edit-text");
        const tx = pData.texts.find(x => x.id === id);
        if (tx) { tx.text = inp.value; saveAnnots(); }
      });
    });

    // Eraser click on SVG items
    layer.querySelectorAll(".al-svg-item").forEach(el => {
      const removeIt = () => {
        if (activeTool !== "eraser") return;
        pushHistory();
        const kind = el.getAttribute("data-annot-kind");
        const id = el.getAttribute("data-annot-id");
        if (kind === "stroke") pData.strokes = pData.strokes.filter(x => x.id !== id);
        if (kind === "shape") pData.shapes = pData.shapes.filter(x => x.id !== id);
        saveAnnots();
        renderPageOverlay(pageEl, pageKey);
      };
      el.addEventListener("pointerdown", removeIt);
      el.addEventListener("pointerenter", (e) => { if (e.buttons === 1) removeIt(); });
    });
  }

  function attachPagePointerHandlers(pageEl, pageKey) {
    if (pageEl.dataset.annotBound === "1") return;
    pageEl.dataset.annotBound = "1";

    let drawing = null;

    pageEl.addEventListener("pointerdown", (e) => {
      if (activeTool === "cursor") return;
      if (e.target.closest(".al-sticky-wrap, .al-freetext-wrap, .al-obj-del")) return;

      if (activeTool === "translate") {
        const w = extractWordAtPoint(e.clientX, e.clientY);
        if (w) {
          e.preventDefault();
          showTranslateCard(w, e.clientX, e.clientY);
        }
        return;
      }

      if (isReadOnlyVersion()) {
        if (window.BookStudioAddons && typeof window.BookStudioAddons.showToast === "function") {
          window.BookStudioAddons.showToast("Ansicht „Original (sauber)“ ist schreibgeschützt. Wechseln Sie zu einer Notiz-Version.");
        }
        return;
      }

      const pt = clientToPageCoords(pageEl, e.clientX, e.clientY);
      const pData = ensurePage(pageKey);

      if (activeTool === "note") {
        e.preventDefault();
        pushHistory();
        pData.notes.push({ id: uid(), x: pt.x - 12, y: pt.y - 12, text: "", open: true });
        saveAnnots();
        renderPageOverlay(pageEl, pageKey);
        return;
      }

      if (activeTool === "text") {
        e.preventDefault();
        pushHistory();
        const tid = uid();
        pData.texts.push({ id: tid, x: pt.x, y: pt.y - 10, text: "" });
        saveAnnots();
        renderPageOverlay(pageEl, pageKey);
        setTimeout(() => pageEl.querySelector(`[data-edit-text="${tid}"]`)?.focus(), 20);
        return;
      }

      if (activeTool === "pen" || activeTool === "marker") {
        e.preventDefault();
        pageEl.setPointerCapture(e.pointerId);
        const cfg = activeTool === "marker" ? markerCfg : penCfg;
        drawing = {
          mode: activeTool,
          pts: [[pt.x, pt.y]],
          color: cfg.color,
          width: cfg.width
        };
      } else if (activeTool === "mask" || activeTool === "area") {
        e.preventDefault();
        pageEl.setPointerCapture(e.pointerId);
        drawing = {
          mode: activeTool,
          sx: pt.x,
          sy: pt.y,
          cx: pt.x,
          cy: pt.y
        };
      }
    });

    pageEl.addEventListener("pointermove", (e) => {
      if (!drawing) return;
      const pt = clientToPageCoords(pageEl, e.clientX, e.clientY);
      const g = pageEl.querySelector(".al-preview-g");
      if (!g) return;

      if (drawing.mode === "pen" || drawing.mode === "marker") {
        drawing.pts.push([pt.x, pt.y]);
        const d = drawing.pts.map((p, idx) => `${idx === 0 ? "M" : "L"}${p[0]} ${p[1]}`).join(" ");
        g.innerHTML = `<path d="${d}" fill="none" stroke="${esc(drawing.color)}" stroke-width="${drawing.width}" stroke-linecap="round" stroke-linejoin="round" opacity="${drawing.mode === "marker" ? "0.38" : "1"}" />`;
      } else {
        drawing.cx = pt.x;
        drawing.cy = pt.y;
        const x = Math.min(drawing.sx, drawing.cx);
        const y = Math.min(drawing.sy, drawing.cy);
        const w = Math.abs(drawing.cx - drawing.sx);
        const h = Math.abs(drawing.cy - drawing.sy);
        const isMask = drawing.mode === "mask";
        g.innerHTML = `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="3" fill="${isMask ? "#1e293b" : "rgba(0, 95, 127, 0.14)"}" stroke="${isMask ? "#0f172a" : "#005F7F"}" stroke-width="${isMask ? 1 : 2}" />`;
      }
    });

    const finishDraw = () => {
      if (!drawing) return;
      const pData = ensurePage(pageKey);
      if (drawing.mode === "pen" || drawing.mode === "marker") {
        if (drawing.pts.length >= 2) {
          pushHistory();
          const d = drawing.pts.map((p, idx) => `${idx === 0 ? "M" : "L"}${p[0]} ${p[1]}`).join(" ");
          pData.strokes.push({ id: uid(), kind: drawing.mode, d, color: drawing.color, width: drawing.width });
          saveAnnots();
        }
      } else {
        const x = Math.min(drawing.sx, drawing.cx);
        const y = Math.min(drawing.sy, drawing.cy);
        const w = Math.abs(drawing.cx - drawing.sx);
        const h = Math.abs(drawing.cy - drawing.sy);
        if (w >= 14 && h >= 12) {
          pushHistory();
          pData.shapes.push({ id: uid(), kind: drawing.mode, x: Math.round(x), y: Math.round(y), w: Math.round(w), h: Math.round(h) });
          saveAnnots();
        }
      }
      drawing = null;
      renderPageOverlay(pageEl, pageKey);
    };

    pageEl.addEventListener("pointerup", finishDraw);
    pageEl.addEventListener("pointercancel", finishDraw);
  }

  function renderToolPopover() {
    const pop = document.getElementById("alAnnotPopover");
    if (!pop) return;
    if (activeTool !== "pen" && activeTool !== "marker") {
      pop.classList.add("hidden");
      return;
    }
    const cfg = activeTool === "marker" ? markerCfg : penCfg;
    const minW = activeTool === "marker" ? 8 : 1;
    const maxW = activeTool === "marker" ? 32 : 12;
    const colors = activeTool === "marker"
      ? ["#fde047", "#86efac", "#93c5fd", "#f9a8d4"]
      : ["#111827", "#dc2626", "#2563eb", "#16a34a"];

    pop.classList.remove("hidden");
    pop.innerHTML = `
      <div class="al-pop-row">
        <span class="al-pop-lbl">${activeTool === "marker" ? "Marker-Breite" : "Stift-Breite"}</span>
        <div style="display:flex;align-items:center;gap:8px;">
          <input type="range" id="alWidthRange" min="${minW}" max="${maxW}" value="${cfg.width}" />
          <span class="al-width-val">${cfg.width}</span>
        </div>
      </div>
      <div class="al-pop-row">
        <span class="al-pop-lbl">Farbe</span>
        <div class="al-swatch-row">
          ${colors.map(c => `<button type="button" class="al-swatch ${cfg.color === c ? "active" : ""}" style="background:${c};" data-pick-color="${c}"></button>`).join("")}
          <label class="al-swatch al-swatch-custom" title="Eigene Farbe">+</label>
        </div>
      </div>
    `;

    pop.querySelector("#alWidthRange").addEventListener("input", (e) => {
      cfg.width = Number(e.target.value);
      pop.querySelector(".al-width-val").textContent = String(cfg.width);
    });
    pop.querySelectorAll("[data-pick-color]").forEach(b => {
      b.addEventListener("click", () => {
        cfg.color = b.getAttribute("data-pick-color");
        renderToolPopover();
      });
    });
    const lbl = pop.querySelector(".al-swatch-custom");
    const ci = document.createElement("input");
    ci.type = "color";
    ci.value = cfg.color;
    ci.style.cssText = "position:absolute;opacity:0;width:0;height:0;";
    lbl.appendChild(ci);
    ci.addEventListener("input", () => { cfg.color = ci.value; renderToolPopover(); });
  }

  function syncBodyToolState() {
    document.body.setAttribute("data-annot-tool", activeTool);
    document.querySelectorAll("[data-annot-tool-btn]").forEach(b => {
      b.classList.toggle("active", b.getAttribute("data-annot-tool-btn") === activeTool);
    });
    renderToolPopover();
  }

  window.BookAnnotations = {
    mountPages(rootEl) {
      if (!rootEl) return;
      rootEl.querySelectorAll(".bk-page[data-page-key]").forEach(pageEl => {
        const key = pageEl.getAttribute("data-page-key");
        renderPageOverlay(pageEl, key);
        attachPagePointerHandlers(pageEl, key);
      });
      syncBodyToolState();
      syncUndoButtons();
    },
    setTool(tool) {
      activeTool = (activeTool === tool && tool !== "cursor") ? "cursor" : tool;
      syncBodyToolState();
      if (typeof onToolChangeCb === "function") onToolChangeCb(activeTool);
    },
    getTool() { return activeTool; },
    canUndo() { return undoStack.length > 0; },
    canRedo() { return redoStack.length > 0; },
    undo(rootEl) {
      if (undoStack.length === 0) return false;
      try {
        redoStack.push(JSON.stringify(store));
        store = JSON.parse(undoStack.pop());
        saveAnnots();
        if (rootEl) this.mountPages(rootEl);
        return true;
      } catch { return false; }
    },
    redo(rootEl) {
      if (redoStack.length === 0) return false;
      try {
        undoStack.push(JSON.stringify(store));
        store = JSON.parse(redoStack.pop());
        saveAnnots();
        if (rootEl) this.mountPages(rootEl);
        return true;
      } catch { return false; }
    },
    reloadFromStorage(rootEl) {
      store = loadAnnots();
      undoStack = [];
      redoStack = [];
      if (rootEl) this.mountPages(rootEl);
      syncUndoButtons();
    },
    clearPage(pageKey, rootEl) {
      if (isReadOnlyVersion()) return;
      const pages = getActivePages();
      if (pages[pageKey]) {
        pushHistory();
        delete pages[pageKey];
        saveAnnots();
      }
      if (rootEl) this.mountPages(rootEl);
    },
    addQuickNote(pageKey, rootEl, initialText) {
      if (isReadOnlyVersion()) {
        this.setVersion("default", rootEl);
      }
      pushHistory();
      const pData = ensurePage(pageKey);
      pData.notes.push({ id: uid(), x: 260, y: 180 + (pData.notes.length * 24) % 240, text: initialText || "", open: true });
      saveAnnots();
      if (rootEl) this.mountPages(rootEl);
    },
    listVersions() {
      return Object.values(store.versions).map(v => ({
        id: v.id,
        name: v.name,
        readonly: Boolean(v.readonly),
        active: v.id === store.activeVersion,
        itemCount: v.readonly ? 0 : Object.values(v.pages || {}).reduce((acc, p) =>
          acc + (p.strokes?.length || 0) + (p.shapes?.length || 0) + (p.notes?.length || 0) + (p.texts?.length || 0), 0)
      }));
    },
    getActiveVersion() {
      const v = store.versions[store.activeVersion] || store.versions.default;
      return { id: v.id, name: v.name, readonly: Boolean(v.readonly), savedAt: v.savedAt || null };
    },
    setVersion(versionId, rootEl) {
      if (!store.versions[versionId]) return;
      store.activeVersion = versionId;
      saveAnnots();
      if (versionId === "original" && !["cursor", "translate"].includes(activeTool)) {
        activeTool = "cursor";
        syncBodyToolState();
      }
      if (rootEl) this.mountPages(rootEl);
    },
    createVersion(name, copyCurrent, rootEl) {
      const cleanName = String(name || "").trim() || `Notizen ${Object.keys(store.versions).length}`;
      const id = "v_" + Date.now().toString(36);
      const srcPages = (copyCurrent && !isReadOnlyVersion())
        ? JSON.parse(JSON.stringify(getActivePages()))
        : {};
      store.versions[id] = { id, name: cleanName, readonly: false, savedAt: Date.now(), pages: srcPages };
      store.activeVersion = id;
      saveAnnots();
      if (rootEl) this.mountPages(rootEl);
      return store.versions[id];
    },
    saveCurrentVersion() {
      if (isReadOnlyVersion()) return false;
      const v = store.versions[store.activeVersion];
      if (!v) return false;
      v.savedAt = Date.now();
      saveAnnots();
      return true;
    },
    deleteVersion(versionId, rootEl) {
      if (versionId === "original" || versionId === "default" || !store.versions[versionId]) return false;
      delete store.versions[versionId];
      if (store.activeVersion === versionId) store.activeVersion = "default";
      saveAnnots();
      if (rootEl) this.mountPages(rootEl);
      return true;
    },
    onToolChange(cb) { onToolChangeCb = cb; }
  };
})();
