(() => {
  "use strict";

  // The address as it was opened: syncUrlParams() rewrites it at once, so later scripts
  // (review-mode.js: ?modus=wiederholen) read their parameters from here.
  const INITIAL_SEARCH = location.search;

  // One engine for every chapter: the chapter's data file sets window.BOOK_CHAPTER_DATA
  // (KAP4_BOOK_DATA is the old name, still accepted).
  const DATA = window.BOOK_CHAPTER_DATA || window.KAP4_BOOK_DATA;
  if (!DATA) return;

  const CFG = DATA.config;
  const NR = CFG.nr;
  const unitLabel = CFG.unitLabel || `Kapitel ${NR}`;
  const KAP = "kap" + NR; // "kap4" — suffix of every per-chapter storage key
  const KB_PAGES = DATA.kbPages || [];
  const UB_PAGES = DATA.ubPages || [];
  const firstPage = (list, fb) => (list[0] && list[0].page) || fb;
  const lastPage = (list, fb) => (list.length && list[list.length - 1].page) || fb;
  const pageRange = list => {
    const a = firstPage(list, ""), b = lastPage(list, "");
    return a === b ? `${a}` : `${a}–${b}`;
  };
  // Special book pages (Kurz & klar, Rückblick, Lernwortschatz) come from the chapter config.
  const SPECIAL = Object.assign({ kurzKlar: null, rueckblick: null, lernwortschatz: null }, CFG.specialPages || {});
  const STORAGE_KEY = CFG.storageKey || `netzwerk_interactive_${KAP}_v1`;
  const UI_KEY = `netzwerk_v2_ui_${KAP}`;
  const TRIES_KEY = `netzwerk_v2_tries_${KAP}`;
  const ANNOTS_KEY = `netzwerk_v2_annots_${KAP}`;
  const LISTS_KEY = `netzwerk_v2_lists_${KAP}`;
  const EXTRA_KEY = `netzwerk_v2_extra_${KAP}`;

  // specialPages entry: { src: "KB"|"UB", page: 53 } or { src, pages: [56, 57] }
  function specialPagesOf(name) {
    const sp = SPECIAL[name];
    if (!sp) return [];
    return Array.isArray(sp.pages) ? sp.pages : (sp.page != null ? [sp.page] : []);
  }
  function isSpecialPage(name, src, page) {
    const sp = SPECIAL[name];
    return Boolean(sp && sp.src === src && specialPagesOf(name).includes(page));
  }
  function specialJumpHtml(name, icon, label) {
    const sp = SPECIAL[name];
    const pages = specialPagesOf(name);
    if (!sp || !pages.length) return "";
    const range = pages.length > 1 ? `${pages[0]}–${pages[pages.length - 1]}` : `${pages[0]}`;
    return `<button type="button" class="al-media-item" data-sb-jump-src="${sp.src}" data-sb-jump-p="${pages[0]}">${ico(icon, 13)}<span>${label} (${sp.src === "UB" ? "ÜB" : "KB"} S. ${range})</span></button>`;
  }
  // Optional vocab decks (Bildkarten / Gegenteil-Karten) from the chapter's extraMedia
  const picDeck = (DATA.extraMedia && (DATA.extraMedia.pictureDeck || DATA.extraMedia.kb1cPictureDeck)) || [];
  const oppDeck = (DATA.extraMedia && (DATA.extraMedia.oppositeDeck || DATA.extraMedia.ub12aGegenteilDeck)) || [];
  const picInfo = (DATA.extraMedia && DATA.extraMedia.pictureDeckInfo) || {};
  const oppInfo = (DATA.extraMedia && DATA.extraMedia.oppositeDeckInfo) || {};
  const klettDecks = (DATA.extraMedia && DATA.extraMedia.klettDecks) || [];

  const defaultState = () => ({
    theme: "light",
    focusMode: false,
    view: "book",
    activeMod: "mod1",
    sourceFilter: "ALL",
    listFilter: "ALL",
    examMode: false,
    answers: {},
    checked: {},
    shownSol: {},
    flagged: {},
    homework: {},
    knownWords: {},
    srs: {},
    canDo: {},
    lwsNotes: {}
  });

  const defaultUi = () => ({
    sourceMode: "KB", // "KB" | "UB" | "ALL"
    pageViewMode: "auto", // "auto" | "single" | "spread"
    spreadOffset: 0, // 0 = standard pairing, 1 = shifted pairing
    bookLayout: window.innerWidth >= 1060 ? "spread" : "single",
    kbPage: firstPage(KB_PAGES, 1),
    ubPage: firstPage(UB_PAGES, 1),
    zoomMode: "fit", // "fit" | number
    showTools: true,
    strictTries: true,
    showLetterHints: true,
    showArabic: false,
    activeMod: "ALL",
    listFilter: "ALL",
    ub2Flipped: false,
    r2Flipped: false,
    sidebarOpen: window.innerWidth >= 1100,
    sidebarTab: "chapters", // "chapters" | "media" | "filters" | "bookmarks" | "lists"
    mediaScope: "page", // "page" | "general"
    filterSearch: "",
    filterStatus: "ALL", // "ALL" | "FLAG" | "HW" | "SOLVED" | "UNSOLVED"
    rightRailOpen: true,
    condBar: null, // null | "search" | "view" | "version"
    moreOpen: false,
    fabOpen: null, // null | "audio" | "video" | "exercises" | "vocab" | "refs"
    audioMaximized: false,
    readMode: false, // Lesemodus: tasks of the visible page(s) as natural-size cards, drawing layer off
    readModeUserSet: false, // true once the student switched Lesemodus by hand (phones then keep that choice)
    lastTask: null, // { id, ts }: the task the student worked on last ("Weiter, wo ich war")
    readHintSeen: 0 // how often the Lesemodus explanation was shown (after 2x only a slim line)
  });

  function loadJson(key, fallbackFn) {
    try {
      const raw = localStorage.getItem(key);
      if (!raw) return fallbackFn();
      return { ...fallbackFn(), ...JSON.parse(raw) };
    } catch {
      return fallbackFn();
    }
  }

  // Printed editions may use different controls for the same classic exercise.
  const fromStorage = value => DATA.answerFormat ? DATA.answerFormat.read(value) : value;
  const forStorage = value => DATA.answerFormat ? DATA.answerFormat.write(value) : value;
  let state = fromStorage(loadJson(STORAGE_KEY, defaultState));
  let ui = loadJson(UI_KEY, defaultUi);
  let triesMap = loadJson(TRIES_KEY, () => ({}));

  function saveTries() {
    try { localStorage.setItem(TRIES_KEY, JSON.stringify(triesMap)); } catch { /* ignore */ }
  }

  function saveState() {
    try {
      state._updatedAt = Date.now();
      localStorage.setItem(STORAGE_KEY, JSON.stringify(forStorage(state)));
      if (window.NetzwerkCloud && typeof window.NetzwerkCloud.notifyLocalSave === "function") {
        window.NetzwerkCloud.notifyLocalSave();
      }
    } catch { /* ignore */ }
  }

  function saveUi() {
    try { localStorage.setItem(UI_KEY, JSON.stringify(ui)); } catch { /* ignore */ }
  }

  function escapeHtml(str) {
    if (str === null || str === undefined) return "";
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function normAns(str) {
    return String(str || "")
      .trim()
      .replace(/[„“”‚‘’']/g, "")
      .replace(/\s*([,.;:!?])/g, "$1")
      .replace(/[.!?]+$/g, "")
      .replace(/\s+/g, " ")
      .toLowerCase();
  }

  function expandOptionalVariants(ans) {
    const raw = String(ans || "");
    const out = [raw];
    if (raw.includes("(") && raw.includes(")")) {
      out.push(raw.replace(/\s*\([^)]*\)/g, ""));
      out.push(raw.replace(/[()]/g, ""));
    }
    return out;
  }

  function matchesAnswer(userStr, expected, altList = []) {
    const uNorm = normAns(userStr);
    if (!uNorm) return false;
    const candidates = [expected, ...(altList || [])];
    for (const cand of candidates) {
      for (const variant of expandOptionalVariants(cand)) {
        if (normAns(variant) === uNorm) return true;
      }
    }
    return false;
  }

  function getTaskAnswerMap(taskId) {
    const val = state.answers[taskId];
    return (val && typeof val === "object" && !Array.isArray(val)) ? val : {};
  }

  function evaluateTask(task) {
    if (task.type === "writing") {
      const txt = typeof state.answers[task.id] === "string" ? state.answers[task.id].trim() : "";
      const done = txt.length >= 15;
      return { right: done ? 1 : 0, total: 1, solved: done, perItem: [] };
    }
    const ansMap = getTaskAnswerMap(task.id);
    // Answer-key formats of the classic engine (shared/engine.js), so progress stays shared with "Kapitel N.html"
    if (task.type === "book-odd-one") {
      const perItem = (task.items || []).map((item, idx) => {
        const uOdd = ansMap[`odd_${idx}`] || "";
        const uCat = ansMap[`cat_${idx}`] || "";
        const oddOk = matchesAnswer(uOdd, item.oddAns);
        const catOk = matchesAnswer(uCat, item.catAns, item.catAlt);
        return { filled: Boolean(uOdd || uCat), ok: oddOk && catOk, oddOk, catOk };
      });
      const right = perItem.reduce((acc, r) => acc + (r.oddOk ? 1 : 0) + (r.catOk ? 1 : 0), 0);
      const total = (task.items || []).length * 2;
      return { right, total, solved: total > 0 && right === total, perItem };
    }
    if (task.type === "book-ub9a" && task.singleCol) {
      const rows = task.rows || [];
      const perItem = rows.map((r, idx) => {
        const uVal = ansMap[idx] || "";
        return { filled: Boolean(String(uVal).trim()), ok: matchesAnswer(uVal, r.wordAns, r.alt) };
      });
      const uSol = ansMap[rows.length] || "";
      perItem.push({ filled: Boolean(String(uSol).trim()), ok: matchesAnswer(uSol, task.solutionWordAns) });
      const right = perItem.filter(r => r.ok).length;
      const total = perItem.length;
      return { right, total, solved: total > 0 && right === total, perItem };
    }
    if (task.type === "book-double-blank") {
      const perItem = (task.items || []).map((item, idx) => {
        const u1 = ansMap[`a1_${idx}`] || "";
        const u2 = ansMap[`a2_${idx}`] || "";
        const ok1 = matchesAnswer(u1, item.ans1);
        const ok2 = matchesAnswer(u2, item.ans2, item.alt2);
        return { filled: Boolean(u1 || u2), ok: ok1 && ok2, ok1, ok2 };
      });
      const right = perItem.reduce((acc, r) => acc + (r.ok1 ? 1 : 0) + (r.ok2 ? 1 : 0), 0);
      const total = (task.items || []).length * 2;
      return { right, total, solved: total > 0 && right === total, perItem };
    }
    if (task.type === "book-matrix" && task.rowQuestions) {
      const perItem = (task.rows || []).map((r, idx) => {
        const uVal = ansMap[idx] || "";
        return { filled: Boolean(uVal), ok: matchesAnswer(uVal, r.ans) };
      });
      const right = perItem.filter(r => r.ok).length;
      const total = perItem.length;
      return { right, total, solved: total > 0 && right === total, perItem };
    }
    const perItem = (task.items || []).map((item, idx) => {
      const userVal = ansMap[idx] || "";
      // tick boxes: a box is right when it is ticked exactly if it should be
      if (item.tick) return { filled: Boolean(userVal), ok: (userVal === "x") === (item.ans === "x") };
      if (!String(userVal).trim()) return { filled: false, ok: false };
      // open answers (free) and lists in any order (set) for tasks without one fixed answer
      if (item.free) return { filled: true, ok: String(userVal).trim().length >= (Number(item.free) || 2) };
      if (Array.isArray(item.set)) {
        const got = String(userVal).split(/[,;\n]+/).map(v => v.trim()).filter(Boolean);
        const ok = got.length === item.set.length && item.set.every(exp => got.some(g => matchesAnswer(g, exp)));
        return { filled: true, ok };
      }
      return { filled: true, ok: matchesAnswer(userVal, item.ans, item.alt) };
    });
    // task.swapGroups: [[i, j, …]] – these items may hold their answers in any order, each answer used once (ÜB 9b)
    (task.swapGroups || []).forEach(group => {
      const got = group.map(i => String(ansMap[i] || "").trim());
      if (got.some(v => !v)) return;
      const left = group.map(i => (task.items[i] || {}).ans);
      const permOk = got.every(v => { const k = left.findIndex(exp => exp != null && matchesAnswer(v, exp)); if (k < 0) return false; left[k] = null; return true; });
      if (permOk) group.forEach(i => { if (perItem[i]) perItem[i].ok = true; });
    });
    const right = perItem.filter(r => r.ok).length;
    const total = perItem.length;
    return { right, total, solved: total > 0 && right === total, perItem };
  }

  // ---------------- SVG Icons ----------------
  const SVG = {
    back: '<line x1="19" y1="12" x2="5" y2="12"/><polyline points="12 19 5 12 12 5"/>',
    book: '<path d="M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H20v20H6.5a2.5 2.5 0 0 1 0-5H20"/>',
    spread: '<path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z"/><path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z"/>',
    page: '<path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/>',
    audio: '<polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><path d="M15.54 8.46a5 5 0 0 1 0 7.07"/><path d="M19.07 4.93a10 10 0 0 1 0 14.14"/>',
    video: '<polygon points="23 7 16 12 23 17 23 7"/><rect x="1" y="5" width="15" height="14" rx="2"/>',
    pen: '<path d="M12 20h9"/><path d="M16.5 3.5a2.121 2.121 0 0 1 3 3L7 19l-4 1 1-4L16.5 3.5z"/>',
    chat: '<path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/>',
    check: '<polyline points="20 6 9 17 4 12"/>',
    bulb: '<path d="M9 18h6"/><path d="M10 22h4"/><path d="M15.09 14c.18-.98.65-1.74 1.41-2.5A4.65 4.65 0 0 0 18 8 6 6 0 0 0 6 8c0 1 .23 2.23 1.5 3.5A4.61 4.61 0 0 1 8.91 14"/>',
    rotate: '<polyline points="1 4 1 10 7 10"/><path d="M3.51 15a9 9 0 1 0 2.13-9.36L1 10"/>',
    flag: '<path d="M4 15s1-1 4-1 5 2 8 2 4-1 4-1V3s-1 1-4 1-5-2-8-2-4 1-4 1z"/><line x1="4" y1="22" x2="4" y2="15"/>',
    bookmark: '<path d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z"/>',
    sun: '<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41"/>',
    moon: '<path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/>',
    settings: '<circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z"/>',
    x: '<line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/>',
    play: '<polygon points="6 3 20 12 6 21 6 3"/>',
    pause: '<rect x="6" y="4" width="4" height="16"/><rect x="14" y="4" width="4" height="16"/>',
    chevL: '<polyline points="15 18 9 12 15 6"/>',
    chevR: '<polyline points="9 18 15 12 9 6"/>',
    search: '<circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/>',
    more: '<circle cx="12" cy="5" r="1.5" fill="currentColor"/><circle cx="12" cy="12" r="1.5" fill="currentColor"/><circle cx="12" cy="19" r="1.5" fill="currentColor"/>',
    fullscreen: '<polyline points="15 3 21 3 21 9"/><polyline points="9 21 3 21 3 15"/><line x1="21" y1="3" x2="14" y2="10"/><line x1="3" y1="21" x2="10" y2="14"/>',
    zoomIn: '<circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/><line x1="11" y1="8" x2="11" y2="14"/><line x1="8" y1="11" x2="14" y2="11"/>',
    zoomOut: '<circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/><line x1="8" y1="11" x2="14" y2="11"/>',
    checkSquare: '<polyline points="9 11 12 14 22 4"/><path d="M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11"/>',
    list: '<line x1="8" y1="6" x2="21" y2="6"/><line x1="8" y1="12" x2="21" y2="12"/><line x1="8" y1="18" x2="21" y2="18"/><line x1="3" y1="6" x2="3.01" y2="6"/><line x1="3" y1="12" x2="3.01" y2="12"/><line x1="3" y1="18" x2="3.01" y2="18"/>',
    prevTr: '<polygon points="19 20 9 12 19 4 19 20"/><line x1="5" y1="19" x2="5" y2="5"/>',
    nextTr: '<polygon points="5 4 15 12 5 20 5 4"/><line x1="19" y1="5" x2="19" y2="19"/>',
    vol: '<polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><path d="M15.54 8.46a5 5 0 0 1 0 7.07"/>',
    mute: '<polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><line x1="23" y1="9" x2="17" y2="15"/><line x1="17" y1="9" x2="23" y2="15"/>',
    min: '<polyline points="4 14 10 14 10 20"/><polyline points="20 10 14 10 14 4"/><line x1="14" y1="10" x2="21" y2="3"/><line x1="3" y1="21" x2="10" y2="14"/>',
    max: '<polyline points="15 3 21 3 21 9"/><polyline points="9 21 3 21 3 15"/><line x1="21" y1="3" x2="14" y2="10"/><line x1="3" y1="21" x2="10" y2="14"/>',
    sliders: '<line x1="4" y1="21" x2="4" y2="14"/><line x1="4" y1="10" x2="4" y2="3"/><line x1="12" y1="21" x2="12" y2="12"/><line x1="12" y1="8" x2="12" y2="3"/><line x1="20" y1="21" x2="20" y2="16"/><line x1="20" y1="12" x2="20" y2="3"/>',
    version: '<circle cx="12" cy="12" r="9"/><polyline points="12 7 12 12 15 15"/>',
    vocab: '<path d="M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H20v20H6.5a2.5 2.5 0 0 1 0-5H20"/><path d="M9 10h6M9 14h4"/>',
    print: '<polyline points="6 9 6 2 18 2 18 9"/><path d="M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2"/><rect x="6" y="14" width="12" height="8"/>',
    link: '<path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"/><path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"/>',
    download: '<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/>'
  };

  function ico(name, size = 14) {
    return `<svg class="ui-ico" width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${SVG[name] || ""}</svg>`;
  }

  // Klett vector emotion faces for KB 3a
  function emotionFaceSvg(kind) {
    const map = {
      happy: '<circle cx="12" cy="12" r="9" fill="none" stroke="#334155" stroke-width="1.3"/><circle cx="9" cy="10" r="1" fill="#334155"/><circle cx="15" cy="10" r="1" fill="#334155"/><path d="M8.5 14.5c1 1.8 6 1.8 7 0" fill="none" stroke="#334155" stroke-width="1.3" stroke-linecap="round"/>',
      sad: '<circle cx="12" cy="12" r="9" fill="none" stroke="#334155" stroke-width="1.3"/><circle cx="9" cy="10" r="1" fill="#334155"/><circle cx="15" cy="10" r="1" fill="#334155"/><path d="M8.5 16c1-1.8 6-1.8 7 0" fill="none" stroke="#334155" stroke-width="1.3" stroke-linecap="round"/>',
      afraid: '<ellipse cx="12" cy="12" rx="8.5" ry="9.5" fill="none" stroke="#334155" stroke-width="1.3"/><circle cx="9" cy="10" r="1.3" fill="#334155"/><circle cx="15" cy="10" r="1.3" fill="#334155"/><ellipse cx="12" cy="15.5" rx="2" ry="2.6" fill="none" stroke="#334155" stroke-width="1.3"/>',
      nervous: '<circle cx="12" cy="12" r="9" fill="none" stroke="#334155" stroke-width="1.3"/><circle cx="9" cy="10" r="1" fill="#334155"/><circle cx="15" cy="10" r="1" fill="#334155"/><path d="M8 15q2-1 4 0t4 0" fill="none" stroke="#334155" stroke-width="1.3"/>',
      annoyed: '<circle cx="12" cy="12" r="9" fill="none" stroke="#334155" stroke-width="1.3"/><path d="M7.5 8.5l3 1.2M16.5 8.5l-3 1.2" stroke="#334155" stroke-width="1.3"/><circle cx="9" cy="11" r="1" fill="#334155"/><circle cx="15" cy="11" r="1" fill="#334155"/><line x1="9" y1="15.5" x2="15" y2="15.5" stroke="#334155" stroke-width="1.3"/>'
    };
    return `<svg width="20" height="20" viewBox="0 0 24 24" style="vertical-align:-5px;margin-left:3px;" aria-hidden="true">${map[kind] || map.happy}</svg>`;
  }

  function smileySvg(level, active) {
    const mouths = [
      '<path d="M7.5 13.5c1 2.5 8 2.5 9 0" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/><path d="M8.5 14.5l1.5 1.5M15.5 14.5l-1.5 1.5" stroke="currentColor" stroke-width="1.2"/>',
      '<path d="M8 14c1 2 7 2 8 0" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/>',
      '<line x1="8.5" y1="14.5" x2="15.5" y2="14.5" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/>',
      '<path d="M8.5 16c1-2 6-2 7 0" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/>'
    ];
    return `<svg width="16" height="16" viewBox="0 0 24 24" style="color:${active ? "#15803d" : "#475569"};"><circle cx="12" cy="12" r="9.5" fill="${active ? "#dcfce7" : "#fff"}" stroke="currentColor" stroke-width="1.5"/><circle cx="9" cy="9.5" r="1.1" fill="currentColor"/><circle cx="15" cy="9.5" r="1.1" fill="currentColor"/>${mouths[level] || mouths[0]}</svg>`;
  }

  // ---------------- Speech Synthesis & Audio Dock ----------------
  function pickGermanVoice() {
    if (!("speechSynthesis" in window)) return null;
    const voices = window.speechSynthesis.getVoices() || [];
    const de = voices.filter(v => /^de([-_]|$)/i.test(v.lang || ""));
    return de.find(v => /natural|katja|conrad|google/i.test(v.name || "")) || de[0] || null;
  }

  function speakText(text, rate = 0.96) {
    if (!("speechSynthesis" in window) || !text) return;
    window.speechSynthesis.cancel();
    const u = new SpeechSynthesisUtterance(text);
    u.lang = "de-DE";
    const v = pickGermanVoice();
    if (v) u.voice = v;
    u.rate = Number(rate) || 0.96;
    window.speechSynthesis.speak(u);
  }

  function closeAudioDock() {
    clearSegmentTimer();
    audioState.segmentEnd = null;
    audioState.activeLineIdx = -1;
    audioState.pendingSeek = null;
    if (audioState.el && !audioState.el.paused) audioState.el.pause();
    audioState.activeId = null;
    updateAudioDock();
    syncTranscriptHighlight();
  }

  let exModalState = null;

  const audioState = {
    el: new Audio(),
    trackIds: [],
    activeId: null,
    loadedId: null,
    rate: 1,
    segmentEnd: null,
    activeLineIdx: -1,
    pendingSeek: null,
    verifySeek: null,
    segTimer: 0,
    lastHighlightedKey: ""
  };
  const audioBlobCache = {};
  const audioBlobLoading = {};

  function clearSegmentTimer() {
    if (audioState.segTimer) {
      clearInterval(audioState.segTimer);
      audioState.segTimer = 0;
    }
  }

  function isBlobAudioSrc() {
    return String(audioState.el.currentSrc || audioState.el.src || "").startsWith("blob:");
  }

  function isAudioSeekable(targetSec) {
    if (isBlobAudioSrc()) return true;
    if (!location.protocol.startsWith("http")) return true;
    if (targetSec <= 0.5) return true;
    const sk = audioState.el.seekable;
    if (!sk || sk.length === 0) return false;
    return sk.end(sk.length - 1) >= Math.max(1, targetSec * 0.9);
  }

  function loadBlobAndSeek(trackId, src, targetTime, shouldPlay) {
    if (audioState.activeId !== trackId) return;
    if (audioBlobCache[trackId]) {
      audioState.pendingSeek = { trackId, time: targetTime, autoPlay: shouldPlay !== false };
      audioState.loadedId = trackId;
      audioState.el.src = audioBlobCache[trackId];
      audioState.el.playbackRate = audioState.rate;
      audioState.el.load();
      return;
    }
    audioState.pendingSeek = { trackId, time: targetTime, autoPlay: shouldPlay !== false };
    if (audioBlobLoading[trackId]) return;
    audioBlobLoading[trackId] = true;
    audioState.el.pause();
    fetch(src)
      .then(r => { if (!r.ok) throw new Error("HTTP " + r.status); return r.blob(); })
      .then(blob => {
        audioBlobLoading[trackId] = false;
        audioBlobCache[trackId] = URL.createObjectURL(blob);
        if (audioState.activeId !== trackId) return;
        audioState.loadedId = trackId;
        audioState.el.src = audioBlobCache[trackId];
        audioState.el.playbackRate = audioState.rate;
        audioState.el.load();
      })
      .catch(() => {
        audioBlobLoading[trackId] = false;
      });
  }

  function seekAudioTo(sec, shouldPlay) {
    const id = audioState.activeId;
    const track = id ? DATA.audioTracks[id] : null;
    if (!track) return;
    const dur = audioState.el.duration || 0;
    const target = dur > 0 ? Math.min(dur, Math.max(0, sec)) : Math.max(0, sec);
    const keepPlaying = typeof shouldPlay === "boolean" ? shouldPlay : !audioState.el.paused;
    if (!isAudioSeekable(target) && location.protocol.startsWith("http")) {
      loadBlobAndSeek(id, track.src, target, keepPlaying);
      return;
    }
    audioState.verifySeek = (target > 1.2 && location.protocol.startsWith("http") && !isBlobAudioSrc())
      ? { trackId: id, time: target, autoPlay: keepPlaying }
      : null;
    audioState.el.currentTime = target;
    audioState.el.playbackRate = audioState.rate;
    if (keepPlaying && audioState.el.paused) audioState.el.play().catch(() => {});
  }

  function checkSegmentStop() {
    if (audioState.segmentEnd !== null && !audioState.el.paused && (audioState.el.currentTime || 0) >= audioState.segmentEnd) {
      audioState.el.pause();
      audioState.segmentEnd = null;
      audioState.activeLineIdx = -1;
      clearSegmentTimer();
      updateAudioDock();
      syncTranscriptHighlight();
    }
  }

  function startSegmentTimer() {
    clearSegmentTimer();
    if (audioState.segmentEnd === null) return;
    audioState.segTimer = setInterval(checkSegmentStop, 60);
  }

  function syncTranscriptHighlight() {
    const cur = audioState.el.currentTime || 0;
    const isBusySegment = Boolean(audioState.activeId && audioState.segmentEnd !== null && (audioBlobLoading[audioState.activeId] || audioState.pendingSeek || audioState.verifySeek));
    let hiIdx = -1;
    if (audioState.activeId && (!audioState.el.paused || isBusySegment)) {
      if (audioState.segmentEnd !== null && audioState.activeLineIdx >= 0) {
        hiIdx = audioState.activeLineIdx;
      } else {
        const lines = DATA.audioTracks[audioState.activeId]?.transcript || [];
        hiIdx = lines.findIndex(l => typeof l.start === "number" && typeof l.end === "number" && cur >= (l.start - 0.12) && cur < l.end);
      }
    }
    const key = hiIdx >= 0 ? `${audioState.activeId}:${hiIdx}` : "";
    const changed = key !== audioState.lastHighlightedKey;
    audioState.lastHighlightedKey = key;

    let activeDrawerLine = null;
    document.querySelectorAll("#refDrawer .t-line[data-audio-track], #alGeneralModal .t-line[data-audio-track]").forEach(el => {
      const match = Boolean(audioState.activeId && hiIdx >= 0 && el.getAttribute("data-audio-track") === audioState.activeId && Number(el.getAttribute("data-line-idx")) === hiIdx);
      el.classList.toggle("is-playing", match);
      const icoEl = el.querySelector(".t-line-play");
      if (icoEl) icoEl.textContent = match ? "⏸" : "▶";
      if (match && el.closest("#refDrawer")) activeDrawerLine = el;
    });

    if (changed && activeDrawerLine && audioState.segmentEnd === null && document.getElementById("refDrawer")?.classList.contains("open")) {
      activeDrawerLine.scrollIntoView({ block: "nearest", behavior: "smooth" });
    }
  }

  audioState.el.addEventListener("loadedmetadata", () => {
    const ps = audioState.pendingSeek;
    if (!ps || ps.trackId !== audioState.activeId) return;
    const dur = audioState.el.duration || 0;
    const targetTime = dur > 0 ? Math.min(dur, Math.max(0, ps.time)) : Math.max(0, ps.time);
    if (!isAudioSeekable(targetTime) && location.protocol.startsWith("http")) {
      const track = DATA.audioTracks[ps.trackId];
      if (track) {
        loadBlobAndSeek(ps.trackId, track.src, targetTime, ps.autoPlay !== false);
        return;
      }
    }
    audioState.pendingSeek = null;
    audioState.verifySeek = (targetTime > 1.2 && location.protocol.startsWith("http") && !isBlobAudioSrc())
      ? { trackId: ps.trackId, time: targetTime, autoPlay: ps.autoPlay !== false }
      : null;
    audioState.el.currentTime = targetTime;
    audioState.el.playbackRate = audioState.rate;
    if (ps.autoPlay !== false) {
      audioState.el.play().catch(() => {});
    }
  });
  audioState.el.addEventListener("ended", () => {
    audioState.segmentEnd = null;
    audioState.activeLineIdx = -1;
    audioState.verifySeek = null;
    clearSegmentTimer();
    updateAudioDock();
    syncTranscriptHighlight();
  });
  audioState.el.addEventListener("timeupdate", () => {
    checkSegmentStop();
    updateAudioDockTime();
    syncTranscriptHighlight();
  });
  audioState.el.addEventListener("seeked", () => {
    const vs = audioState.verifySeek;
    if (vs && vs.trackId === audioState.activeId) {
      audioState.verifySeek = null;
      if (Math.abs((audioState.el.currentTime || 0) - vs.time) > 1.2 && location.protocol.startsWith("http") && !isBlobAudioSrc()) {
        const track = DATA.audioTracks[vs.trackId];
        if (track) {
          loadBlobAndSeek(vs.trackId, track.src, vs.time, vs.autoPlay);
          return;
        }
      }
    }
    updateAudioDockTime();
    syncTranscriptHighlight();
  });
  audioState.el.addEventListener("play", () => {
    if (audioState.segmentEnd !== null) startSegmentTimer();
    updateAudioDock();
    syncTranscriptHighlight();
  });
  audioState.el.addEventListener("pause", () => {
    clearSegmentTimer();
    updateAudioDock();
    syncTranscriptHighlight();
  });
  audioState.el.addEventListener("error", () => {
    clearSegmentTimer();
    const t = DATA.audioTracks[audioState.activeId];
    if (t && t.transcript) {
      const single = audioState.activeLineIdx >= 0 ? t.transcript[audioState.activeLineIdx] : null;
      speakText(single ? single.txt : t.transcript.map(l => l.txt).join(" "));
    }
  });

  function fmtTime(sec) {
    if (!isFinite(sec) || sec < 0) return "0:00";
    const m = Math.floor(sec / 60);
    const s = Math.floor(sec % 60);
    return `${m}:${String(s).padStart(2, "0")}`;
  }

  function playTrackGroup(trackIds, startId) {
    audioState.trackIds = trackIds.filter(id => DATA.audioTracks[id]);
    const id = startId || audioState.trackIds[0];
    if (!id || !DATA.audioTracks[id]) return;
    audioState.segmentEnd = null;
    audioState.activeLineIdx = -1;
    audioState.pendingSeek = null;
    audioState.verifySeek = null;
    clearSegmentTimer();
    if (audioState.activeId === id && !audioState.el.paused) {
      audioState.el.pause();
      return;
    }
    const track = DATA.audioTracks[id];
    const desiredSrc = audioBlobCache[id] || track.src;
    if (audioState.loadedId !== id || audioState.activeId !== id) {
      audioState.activeId = id;
      audioState.loadedId = id;
      audioState.el.src = desiredSrc;
      audioState.el.playbackRate = audioState.rate;
    }
    audioState.el.play().catch(() => {});
    updateAudioDock();
    syncTranscriptHighlight();
  }

  function playAudioSegment(trackId, startSec, endSec, lineIdx) {
    const track = DATA.audioTracks[trackId];
    if (!track) return;
    if ("speechSynthesis" in window) window.speechSynthesis.cancel();
    const idxNum = Number.isInteger(lineIdx) ? lineIdx : Number(lineIdx);
    const normIdx = isFinite(idxNum) ? idxNum : -1;
    const isBusy = Boolean(audioBlobLoading[trackId] || audioState.pendingSeek?.trackId === trackId);
    if (audioState.activeId === trackId && (!audioState.el.paused || isBusy) && audioState.activeLineIdx === normIdx && audioState.segmentEnd !== null) {
      audioState.segmentEnd = null;
      audioState.activeLineIdx = -1;
      audioState.pendingSeek = null;
      audioState.verifySeek = null;
      clearSegmentTimer();
      audioState.el.pause();
      syncTranscriptHighlight();
      return;
    }
    if (!audioState.trackIds.includes(trackId)) {
      audioState.trackIds = [trackId];
    }
    const safeStart = Math.max(0, Number(startSec) || 0);
    const safeEnd = (typeof endSec === "number" && isFinite(endSec) && endSec > safeStart) ? endSec : null;
    audioState.segmentEnd = safeEnd;
    audioState.activeLineIdx = normIdx;
    audioState.activeId = trackId;

    if (audioBlobCache[trackId]) {
      if (audioState.loadedId !== trackId || !isBlobAudioSrc() || audioState.el.readyState < 1) {
        audioState.loadedId = trackId;
        audioState.pendingSeek = { trackId, time: safeStart, autoPlay: true };
        audioState.el.src = audioBlobCache[trackId];
        audioState.el.playbackRate = audioState.rate;
        audioState.el.load();
      } else {
        audioState.pendingSeek = null;
        audioState.el.currentTime = safeStart;
        audioState.el.playbackRate = audioState.rate;
        audioState.el.play().catch(() => {});
      }
    } else if (audioState.loadedId !== trackId || audioState.el.readyState < 1) {
      if (safeStart > 0.5 && location.protocol.startsWith("http")) {
        loadBlobAndSeek(trackId, track.src, safeStart, true);
      } else {
        audioState.loadedId = trackId;
        audioState.pendingSeek = { trackId, time: safeStart, autoPlay: true };
        audioState.el.src = track.src;
        audioState.el.playbackRate = audioState.rate;
        audioState.el.load();
      }
    } else {
      seekAudioTo(safeStart, true);
    }
    if (safeEnd !== null) startSegmentTimer();
    updateAudioDock();
    syncTranscriptHighlight();
  }

  function updateAudioDockTime() {
    const dur = audioState.el.duration || 0;
    const cur = audioState.el.currentTime || 0;
    const pct = dur > 0 ? String((cur / dur) * 100) : "0";
    const timeStr = `${fmtTime(cur)} / ${dur > 0 ? fmtTime(dur) : "--:--"}`;
    [document.getElementById("alAudioDock"), document.getElementById("alExAudioBox")].forEach(root => {
      if (!root || root.classList.contains("hidden")) return;
      const seek = root.querySelector(".al-ad-seek");
      const tm = root.querySelector(".al-ad-time");
      if (seek && dur > 0) seek.value = pct;
      if (tm) tm.textContent = timeStr;
    });
  }

  function updateAudioDock() {
    const dock = document.getElementById("alAudioDock");
    if (!dock) return;
    if (!audioState.activeId) {
      dock.classList.add("hidden");
      document.body.classList.remove("has-audio-dock", "has-audio-dock-max");
      if (exModalState && exModalState.audioOpen) renderExerciseModal();
      return;
    }
    const t = DATA.audioTracks[audioState.activeId];
    const playing = !audioState.el.paused;
    const muted = audioState.el.muted;
    const isMax = Boolean(ui.audioMaximized);
    dock.classList.remove("hidden", "is-compact", "is-maximized");
    dock.classList.add(isMax ? "is-maximized" : "is-compact");
    document.body.classList.add("has-audio-dock");
    document.body.classList.toggle("has-audio-dock-max", isMax);

    if (isMax) {
      const listHtml = audioState.trackIds.map(id => {
        const tr = DATA.audioTracks[id];
        return `<button type="button" class="al-ad-track-btn ${id === audioState.activeId ? "active" : ""}" data-fad-switch="${escapeHtml(id)}">${ico("audio", 13)}<span>${escapeHtml(tr.code)} · ${escapeHtml(tr.title)}</span></button>`;
      }).join("");
      dock.innerHTML = `
        <div class="al-ad-list">
          <div class="al-ad-list-head"><span>Audios</span><span class="al-ad-cnt">${audioState.trackIds.length}</span></div>
          <div class="al-ad-tracks">${listHtml}</div>
        </div>
        <div class="al-ad-ctrl">
          <div class="al-ad-top">
            <div class="al-ad-title">${escapeHtml(t.code)} — ${escapeHtml(t.title)}</div>
            <div style="display:flex;gap:6px;align-items:center;">
              <button type="button" class="al-ad-btn" data-fad-act="bookmark" title="Lesezeichen">${window.BookStudioAddons?.isBookmarked(`audio:${t.id}`) ? "★" : "☆"}</button>
              <button type="button" class="al-ad-btn" data-open-list-pop="audio">+ Liste</button>
              <button type="button" class="al-ad-btn" data-fad-act="transcript">Transkript</button>
              <a href="${escapeHtml(t.src)}" download="${escapeHtml(t.id)}.mp3" class="al-ad-btn" title="MP3 herunterladen" style="text-decoration:none;display:inline-flex;align-items:center;">${ico("download", 13)}</a>
              <button type="button" class="al-ad-btn" data-fad-act="toggleMax" title="Verkleinern">${ico("min", 13)}</button>
              <button type="button" class="al-ad-btn" data-fad-act="close" title="Schließen">${ico("x", 13)}</button>
            </div>
          </div>
          <div class="al-ad-bar">
            <button type="button" class="al-ad-btn" data-fad-act="prev" title="Vorheriger Track">${ico("prevTr", 13)}</button>
            <button type="button" class="al-play-circle" data-fad-act="toggle" title="${playing ? "Pause" : "Abspielen"}">${playing ? ico("pause", 16) : ico("play", 16)}</button>
            <button type="button" class="al-ad-btn" data-fad-act="next" title="Nächster Track">${ico("nextTr", 13)}</button>
            <button type="button" class="al-ad-btn" data-fad-act="rew">-10s</button>
            <button type="button" class="al-ad-btn" data-fad-act="fwd">+10s</button>
            <button type="button" class="al-ad-btn" data-fad-act="rate">${audioState.rate}×</button>
            <input type="range" class="al-ad-seek" min="0" max="100" step="0.5" value="0" aria-label="Audio Position" />
            <span class="al-ad-time">0:00 / --:--</span>
            <button type="button" class="al-ad-btn" data-fad-act="mute" title="Stumm">${muted ? ico("mute", 13) : ico("vol", 13)}</button>
          </div>
        </div>
      `;
    } else {
      const tabsHtml = audioState.trackIds.length > 1
        ? `<div style="display:flex;gap:4px;margin-bottom:6px;flex-wrap:wrap;">${audioState.trackIds.map(id => {
            const tr = DATA.audioTracks[id];
            return `<button type="button" class="al-ad-btn ${id === audioState.activeId ? "active" : ""}" style="${id === audioState.activeId ? "background:var(--primary-soft);border-color:var(--al-teal);color:var(--primary-dark);" : ""}" data-fad-switch="${escapeHtml(id)}">${escapeHtml(tr.code.replace(/^(KB|ÜB)\s+/, ""))}</button>`;
          }).join("")}</div>`
        : "";
      dock.innerHTML = `
        <div class="al-ad-top" style="margin-bottom:6px;">
          <div class="al-ad-title" style="font-size:12.5px;" title="${escapeHtml(t.title)}">${escapeHtml(t.code)} · ${escapeHtml(t.title)}</div>
          <div style="display:flex;gap:4px;">
            <button type="button" class="al-ad-btn" data-fad-act="bookmark" title="Lesezeichen">${window.BookStudioAddons?.isBookmarked(`audio:${t.id}`) ? "★" : "☆"}</button>
            <button type="button" class="al-ad-btn" data-open-list-pop="audio" title="In Liste speichern">📋</button>
            <button type="button" class="al-ad-btn" data-fad-act="transcript" title="Transkript">📄</button>
            <a href="${escapeHtml(t.src)}" download="${escapeHtml(t.id)}.mp3" class="al-ad-btn" title="MP3 herunterladen" style="text-decoration:none;display:inline-flex;align-items:center;">${ico("download", 12)}</a>
            <button type="button" class="al-ad-btn" data-fad-act="toggleMax" title="Maximieren">${ico("max", 12)}</button>
            <button type="button" class="al-ad-btn" data-fad-act="close" title="Schließen">${ico("x", 12)}</button>
          </div>
        </div>
        ${tabsHtml}
        <div class="al-ad-bar" style="gap:6px;">
          <button type="button" class="al-play-circle" style="width:32px;height:32px;" data-fad-act="toggle">${playing ? ico("pause", 13) : ico("play", 13)}</button>
          <button type="button" class="al-ad-btn" data-fad-act="rew">-10s</button>
          <button type="button" class="al-ad-btn" data-fad-act="fwd">+10s</button>
          <input type="range" class="al-ad-seek" min="0" max="100" step="0.5" value="0" aria-label="Audio Position" />
          <span class="al-ad-time">0:00 / --:--</span>
          <button type="button" class="al-ad-btn" data-fad-act="rate">${audioState.rate}×</button>
        </div>
      `;
    }
    updateAudioDockTime();
    if (exModalState && exModalState.audioOpen) renderExerciseModal();
  }

  // ---------------- Reference / Transcript Drawer ----------------
  function openDrawer(title, bodyHtml) {
    document.getElementById("drawerTitle").textContent = title;
    const body = document.getElementById("drawerBody");
    body.innerHTML = bodyHtml;
    body.querySelectorAll("[data-audio-track][data-seg-start]").forEach(el => {
      el.addEventListener("click", () => {
        playAudioSegment(
          el.getAttribute("data-audio-track"),
          Number(el.getAttribute("data-seg-start")),
          Number(el.getAttribute("data-seg-end")),
          Number(el.getAttribute("data-line-idx"))
        );
      });
    });
    body.querySelectorAll("[data-speak-line]").forEach(el => {
      el.addEventListener("click", () => speakText(el.getAttribute("data-speak-line")));
    });
    document.getElementById("drawerBackdrop").classList.add("open");
    const d = document.getElementById("refDrawer");
    d.classList.add("open");
    d.setAttribute("aria-hidden", "false");
    document.body.classList.add("drawer-open");
    syncTranscriptHighlight();
  }

  function closeDrawer() {
    document.getElementById("drawerBackdrop").classList.remove("open");
    const d = document.getElementById("refDrawer");
    d.classList.remove("open");
    d.setAttribute("aria-hidden", "true");
    document.body.classList.remove("drawer-open");
  }

  function openTranscriptDrawer(trackId) {
    const t = DATA.audioTracks[trackId];
    if (!t) return;
    const html = `
      <div style="font-size:12px;color:var(--shell-muted);margin-bottom:10px;">Klicken Sie auf eine Zeile, um diesen Satz aus dem Original-Audio abzuspielen (erneuter Klick pausiert).</div>
      ${t.transcript.map((l, idx) => `<div class="t-line" data-audio-track="${escapeHtml(t.id)}" data-line-idx="${idx}" data-seg-start="${l.start}" data-seg-end="${l.end}"><span class="t-line-play" aria-hidden="true">▶</span>${l.sp ? `<span class="t-sp">${escapeHtml(l.sp)}:</span>` : ""}<span style="flex:1;">${escapeHtml(l.txt)}</span><span class="t-line-time">${fmtTime(l.start)}</span></div>`).join("")}
    `;
    openDrawer(`${t.code} · ${t.title}`, html);
  }

  function openVideoDrawer(vidId) {
    if (window.BookStudioAddons && typeof window.BookStudioAddons.openVideoDock === "function") {
      window.BookStudioAddons.openVideoDock(vidId);
      return;
    }
    const v = DATA.videoScenes.find(s => s.id === vidId);
    if (!v) return;
    const html = `
      <div style="font-size:12px;color:var(--shell-muted);margin-bottom:10px;">Referenz: ${escapeHtml(v.ref)} · Klick auf Zeile spricht den Satz auf Deutsch.</div>
      ${v.lines.map(l => `<div class="t-line" data-speak-line="${escapeHtml(l.txt)}">${l.sp ? `<span class="t-sp">${escapeHtml(l.sp)}:</span>` : ""}<span>${escapeHtml(l.txt)}</span></div>`).join("")}
    `;
    openDrawer(`Video Szene ${v.nr} · ${v.title}`, html);
  }

  // Wrong answer in a grammar exercise: the button to the rule becomes visible ("Regel" instead of "G").
  const needsRule = task => { const c = state.checked[task.id]; return Boolean(c && !c.solved && DATA.grammarCards[task.grammarId]); };
  const ruleButton = (task, cls) => needsRule(task)
    ? `<button type="button" class="${cls} is-rule" data-open-grammar="${escapeHtml(task.grammarId)}" data-rule-from="${escapeHtml(task.id)}" title="Regel ansehen und ähnliche Übungen"><span>Regel</span></button>` : "";

  // Exercises for the same rule: not solved yet first, then the solved ones.
  function similarHtml(gramId, fromTask) {
    const list = window.GrammarLinks?.similar(gramId, fromTask) || [];
    const order = new Map(DATA.allTasks.map((t, i) => [t.id, i]));
    const rank = t => {
      const c = t.nr === CFG.nr ? state.checked[t.id] : null;
      return (c && c.solved ? 2000 : c ? 1000 : 0) + (t.nr === CFG.nr ? order.get(t.id) ?? 500 : 800);
    };
    const items = list.map(t => [rank(t), t]).sort((a, b) => a[0] - b[0]).slice(0, 4).map(x => x[1]);
    if (!items.length) return "";
    return `<div class="al-similar"><h3>Jetzt üben</h3>${items.map(t => {
      const own = t.nr === CFG.nr, c = own && state.checked[t.id];
      const txt = `<strong>${escapeHtml(own ? t.badge : `Kapitel ${t.nr} · ${t.badge}`)}</strong><span>${escapeHtml(t.title)}</span><i>${c ? (c.solved ? "✓" : "✗") : "→"}</i>`;
      return own ? `<button type="button" data-similar-task="${escapeHtml(t.id)}">${txt}</button>`
        : `<a href="Kapitel%20${t.nr}%20v2.html?modus=lernen&task=${encodeURIComponent(t.id)}">${txt}</a>`;
    }).join("")}</div>`;
  }

  function openGrammarDrawer(gramId, fromTask) {
    const cards = gramId === "ALL" ? Object.values(DATA.grammarCards) : [DATA.grammarCards[gramId]].filter(Boolean);
    const html = cards.map(g => `
      <div style="margin-bottom:16px;padding:12px;border:1.5px solid #d86a1f;border-radius:8px;">
        <div style="font-weight:800;color:#d86a1f;margin-bottom:4px;">${escapeHtml(g.title)}</div>
        <div style="font-size:12px;color:var(--shell-muted);margin-bottom:8px;">${escapeHtml(g.subtitle)}</div>
        <table style="width:100%;border-collapse:collapse;font-size:12.5px;margin-bottom:8px;">
          <thead><tr>${g.headers.map(h => `<th style="text-align:left;padding:5px;border-bottom:1px solid var(--shell-border);">${escapeHtml(h)}</th>`).join("")}</tr></thead>
          <tbody>${g.rows.map(r => `<tr>${r.map(c => `<td style="padding:5px;border-bottom:1px solid var(--shell-border);">${escapeHtml(c)}</td>`).join("")}</tr>`).join("")}</tbody>
        </table>
        ${(g.notes || []).map(n => `<div style="font-size:12px;color:var(--shell-muted);margin-top:4px;">• ${escapeHtml(n)}</div>`).join("")}
        ${(g.anhang || []).length ? `<details style="margin-top:10px;">
          <summary style="cursor:pointer;font-size:12px;font-weight:700;">📖 Im Buch: Grammatikübersicht (Anhang S. ${g.anhang.map(a => a.page).join(", ")})</summary>
          ${g.anhang.map(a => `<img loading="lazy" decoding="async" src="${escapeHtml(a.img)}" alt="Kursbuch Anhang S. ${a.page}" style="display:block;width:100%;margin-top:8px;border:1px solid var(--shell-border);border-radius:6px;">`).join("")}
        </details>` : ""}
      </div>
    `).join("");
    openDrawer(`Grammatik · ${unitLabel}`, html + (gramId === "ALL" ? "" : similarHtml(gramId, fromTask)));
    document.querySelectorAll("#drawerBody [data-similar-task]").forEach(b => b.addEventListener("click", () => {
      const id = b.getAttribute("data-similar-task");
      closeDrawer();
      if (exModalState) { exModalState = null; renderExerciseModal(); }
      if (window.StudyModes?.getMode() === "review") window.StudyModes.setMode("study", { taskId: id });
      else goToTask(id);
    }));
  }

  function openRedemittelDrawer(redeId) {
    const cards = redeId === "ALL" ? Object.values(DATA.redemittelCards) : [DATA.redemittelCards[redeId]].filter(Boolean);
    const html = cards.map(r => `
      <div style="margin-bottom:16px;padding:12px;border:1px solid var(--shell-border);border-radius:8px;">
        <div style="font-weight:800;color:var(--primary-dark);margin-bottom:8px;">${escapeHtml(r.title)}</div>
        ${r.groups.map(g => `
          <div style="font-size:12px;font-weight:800;margin:6px 0 3px;">${escapeHtml(g.h)}</div>
          ${g.list.map(s => `<div class="t-line" data-speak-line="${escapeHtml(s)}"><span>🔊 ${escapeHtml(s)}</span></div>`).join("")}
        `).join("")}
      </div>
    `).join("");
    openDrawer(`Redemittel · ${unitLabel}`, html);
  }

  // ---------------- Helper UI Builders for Exercises ----------------
  let lastFocused = { taskId: null, el: null };

  function blankHtml(tid, idx, val, cls = "md", placeholder = "", itemRes = null, expected = "") {
    const stCls = itemRes ? (itemRes.ok ? "is-right" : "is-wrong") : "";
    const hint = (itemRes && !itemRes.ok && expected) ? `<span class="kp-ans-hint">→ ${escapeHtml(expected)}</span>` : "";
    return `<input type="text" class="kp-blank ${cls} ${stCls}" value="${escapeHtml(val || "")}" placeholder="${escapeHtml(placeholder)}" data-task-input="${escapeHtml(tid)}" data-item-idx="${idx}" autocomplete="off" />${hint}`;
  }

  function selectBlankHtml(tid, idx, opts, val, itemRes = null, expected = "") {
    const stCls = itemRes ? (itemRes.ok ? "is-right" : "is-wrong") : "";
    const hint = (itemRes && !itemRes.ok && expected) ? `<span class="kp-ans-hint">→ ${escapeHtml(expected)}</span>` : "";
    const oTags = [`<option value=""></option>`].concat(opts.map(o => `<option value="${escapeHtml(o)}"${val === o ? " selected" : ""}>${escapeHtml(o)}</option>`)).join("");
    return `<select class="kp-select-blank ${stCls}" data-task-input="${escapeHtml(tid)}" data-item-idx="${idx}">${oTags}</select>${hint}`;
  }

  function wordBankHtml(tid, words, crossed = []) {
    const ansVals = Object.values(getTaskAnswerMap(tid)).map(v => normAns(v));
    return `<div class="kp-wordbank">${words.map((w, i) => {
      const used = crossed.includes(w) || ansVals.includes(normAns(w));
      return `${i > 0 ? '<span class="kp-wb-sep">|</span>' : ""}<button type="button" class="kp-wb-chip ${used ? "is-used" : ""}" data-wb-task="${escapeHtml(tid)}" data-wb-word="${escapeHtml(w)}">${escapeHtml(w)}</button>`;
    }).join("")}</div>`;
  }

  function writingPadHtml(tid, rows = 2, placeholder = "Ihre Antwort ...") {
    const val = typeof state.answers[tid] === "string" ? state.answers[tid] : "";
    return `<textarea class="kp-write-pad" rows="${rows}" data-writing-task="${escapeHtml(tid)}" placeholder="${escapeHtml(placeholder)}">${escapeHtml(val)}</textarea>`;
  }

  function audioTriggerHtml(trackIds, label) {
    return `<button type="button" class="kp-media-trig" data-play-tracks="${escapeHtml(trackIds.join(","))}" title="Audio abspielen">${ico("audio", 14)}<span>${escapeHtml(label)}</span></button>`;
  }

  function videoTriggerHtml(vidId, label) {
    return `<button type="button" class="kp-media-trig is-video" data-open-video="${escapeHtml(vidId)}" title="Video-Transkript öffnen">${ico("video", 14)}<span>${escapeHtml(label)}</span></button>`;
  }

  function onlineTriggerHtml(ouId, label) {
    return `<button type="button" class="kp-media-trig is-online" data-open-online="${escapeHtml(ouId)}" title="Klett Onlineübung öffnen"><span>🌐 ${escapeHtml(label)}</span></button>`;
  }

  let statusMenuFor = null;
  // "⋯" in a task's tool strip: shows the less-used tools (reset, status, flag, homework). Kept open across re-renders.
  const toolsMoreOpen = new Set();
  // tasks whose Redemittel are unfolded under the tool strip (not saved: they start closed on the next visit)
  const redeOpenFor = new Set();
  // Solutions / Redemittel opened with a task's own button float over the page (book view): a click anywhere
  // else closes them. "Lösungen" for the whole page is not affected, and the click still does its own job.
  const popOpenFor = new Set();
  document.addEventListener("click", e => {
    if (!popOpenFor.size) return;
    [...popOpenFor].forEach(tid => {
      const sel = `[data-sol-task="${CSS.escape(tid)}"], [data-rede-inline="${CSS.escape(tid)}"]`;
      if (e.target.closest(sel)) return;   // its own buttons toggle it themselves
      const drawers = [...document.querySelectorAll(`[data-k1-tools="${CSS.escape(tid)}"] .kp-sol-drawer, [data-k1-tools="${CSS.escape(tid)}"] .kp-rede-drawer`)]
        .filter(d => getComputedStyle(d).position === "absolute");
      if (!drawers.length) { popOpenFor.delete(tid); return; }
      if (drawers.some(d => d.contains(e.target))) return;
      popOpenFor.delete(tid);
      redeOpenFor.delete(tid);
      if (state.shownSol[tid]) { state.shownSol[tid] = false; saveState(); }
      drawers.forEach(d => d.remove());
      document.querySelectorAll(sel).forEach(b => { b.classList.remove("active"); b.setAttribute("aria-expanded", "false"); if (b.matches("[data-sol-task]") && b.title === "Ausblenden") b.title = "Lösung"; });
      try { renderTaskBar(); } catch (_) {}
    });
  }, true);
  document.addEventListener("click", e => {
    const sp = e.target.closest("[data-rede-speak]");
    if (sp) { speakText(sp.getAttribute("data-rede-speak")); return; }
    const rb = e.target.closest("[data-rede-inline]");
    if (!rb) return;
    e.preventDefault(); e.stopPropagation();
    const tid = rb.getAttribute("data-rede-inline");
    if (redeOpenFor.has(tid)) { redeOpenFor.delete(tid); popOpenFor.delete(tid); }
    else { redeOpenFor.add(tid); popOpenFor.add(tid); if (state.shownSol[tid]) { state.shownSol[tid] = false; saveState(); } }
    if (exModalState && !exModalState.minimized) renderExerciseModal(); else renderWorkspace();
  }, true);
  document.addEventListener("click", e => {
    const more = e.target.closest("[data-tools-more]");
    if (!more) return;
    e.preventDefault(); e.stopPropagation();
    const tid = more.getAttribute("data-tools-more");
    const open = !toolsMoreOpen.has(tid);
    if (open) toolsMoreOpen.add(tid); else toolsMoreOpen.delete(tid);
    document.querySelectorAll(`[data-tools-more="${CSS.escape(tid)}"]`).forEach(b => {
      b.setAttribute("aria-expanded", String(open));
      b.closest(".kp-ex-tools")?.classList.toggle("more-open", open);
    });
  }, true);
  // The "⋯" menu closes after a choice (except ± which opens its own menu), on a click elsewhere and on Esc.
  const closeToolsMore = (keep) => {
    if (!toolsMoreOpen.size) return;
    [...toolsMoreOpen].forEach(tid => { if (tid !== keep) toolsMoreOpen.delete(tid); });
    document.querySelectorAll(".kp-ex-tools.more-open").forEach(el => {
      const b = el.querySelector("[data-tools-more]");
      const tid = b && b.getAttribute("data-tools-more");
      if (tid === keep || statusMenuFor === tid) return;
      el.classList.remove("more-open");
      b && b.setAttribute("aria-expanded", "false");
    });
  };
  document.addEventListener("click", e => {
    // ± inside the menu only unfolds the right/wrong choices below it: no redraw, so nothing jumps
    const st = e.target.closest("[data-status-inline]");
    if (st) {
      e.preventDefault(); e.stopPropagation();
      const box = st.closest(".kp-tool-more");
      const open = !box.classList.contains("st-open");
      box.classList.toggle("st-open", open);
      st.setAttribute("aria-expanded", String(open));
      return;
    }
    if (e.target.closest("[data-tools-more], [data-status-task], .kp-status-menu")) return;
    const item = e.target.closest(".kp-tool-more .kp-tool-btn, .kp-tool-more .kp-tm-sub");
    if (item) { closeToolsMore(null); return; }   // before the item's own handler redraws the page
    closeToolsMore(null);
  }, true);
  document.addEventListener("keydown", e => { if (e.key === "Escape") closeToolsMore(null); });
  document.addEventListener("click", e => {
    if (!statusMenuFor || e.target.closest(".kp-status-menu, [data-status-task]")) return;
    statusMenuFor = null;
    if (exModalState && !exModalState.minimized) renderExerciseModal(); else renderWorkspace();
  });
  document.addEventListener("keydown", e => {
    if (e.key !== "Escape" || !statusMenuFor) return;
    statusMenuFor = null;
    if (exModalState && !exModalState.minimized) renderExerciseModal(); else renderWorkspace();
  });
  function manualStatus(tid, mark) {
    const task = DATA.tasksById[tid];
    if (!task) return;
    const n = Math.max(1, (task.items || []).length || 1);
    if (mark === "clear") delete state.checked[tid];
    else state.checked[tid] = { right: mark === "ok" ? n : 0, total: n, solved: mark === "ok", manual: mark, at: Date.now() };
  }
  function exToolsHtml(task) {
    const chk = state.checked[task.id];
    const isFlag = Boolean(state.flagged[task.id]);
    const isHw = Boolean(state.homework[task.id]);
    const solOpen = Boolean(state.shownSol[task.id]);
    const isWriting = task.type === "writing";
    const scorePill = chk
      ? (chk.manual
        ? `<span class="kp-score-pill ${chk.solved ? "ok" : "partial"} is-manual" title="Status selbst gesetzt">${chk.solved ? "✓ Richtig" : "✗ Falsch"}</span>`
        : `<span class="kp-score-pill ${chk.solved ? "ok" : "partial"}"${isWriting && !chk.solved ? ' title="Mindestens 15 Zeichen schreiben"' : ""}>${isWriting ? (chk.solved ? "✓ Erledigt" : "zu kurz") : `${chk.right}/${chk.total}`}</span>`)
      : "";
    const stOpen = statusMenuFor === task.id;
    const statusMenu = stOpen ? `<div class="kp-status-menu" role="menu">
        <div class="kp-status-menu-head">Status selbst setzen</div>
        <button type="button" role="menuitem" class="is-ok" data-mark-task="${escapeHtml(task.id)}" data-mark="ok">✓ Als richtig zählen</button>
        <button type="button" role="menuitem" class="is-bad" data-mark-task="${escapeHtml(task.id)}" data-mark="bad">✗ Als falsch zählen</button>
        ${chk ? `<button type="button" role="menuitem" data-mark-task="${escapeHtml(task.id)}" data-mark="clear">○ Status löschen</button>` : ""}
      </div>` : "";
    const solHtml = solOpen && task.solutionText
      ? `<div class="kp-sol-drawer"><strong>Lösung:</strong> ${escapeHtml(task.solutionText)}</div>`
      : "";
    // Redemittel open under the tools like the solution (one of the two at a time); tap a phrase to hear it
    const redeCard = task.redemittelId && DATA.redemittelCards[task.redemittelId];
    const redeOpen = Boolean(redeCard) && redeOpenFor.has(task.id) && !solOpen;
    const redeHtml = redeOpen ? `<div class="kp-rede-drawer" role="region" aria-label="Redemittel">
        <strong class="kp-rede-head">💬 ${escapeHtml(redeCard.title)}</strong>
        <div class="kp-rede-groups${redeCard.groups.length > 1 ? " is-multi" : ""}">${redeCard.groups.map(g => `<div class="kp-rede-group">
          <div class="kp-rede-h">${escapeHtml(g.h)}</div>
          ${g.list.map(s => `<button type="button" class="kp-rede-line" data-rede-speak="${escapeHtml(s)}" title="Anhören">${escapeHtml(s)}</button>`).join("")}
        </div>`).join("")}</div>
      </div>` : "";

    return `
      <div class="kp-ex-tools${toolsMoreOpen.has(task.id) || stOpen ? " more-open" : ""}">
        <button type="button" class="kp-tool-btn is-check" data-check-task="${escapeHtml(task.id)}">${ico("check", 11)} Prüfen</button>
        <button type="button" class="kp-tool-btn" data-sol-task="${escapeHtml(task.id)}">${ico("bulb", 11)} ${solOpen ? "Ausblenden" : "Lösung"}</button>
        ${needsRule(task) ? ruleButton(task, "kp-tool-btn") : task.grammarId ? `<button type="button" class="kp-tool-btn" data-open-grammar="${escapeHtml(task.grammarId)}" title="Grammatik">G</button>` : ""}
        ${task.redemittelId && DATA.redemittelCards[task.redemittelId] ? `<button type="button" class="kp-tool-btn ${redeOpen ? "active" : ""}" data-rede-inline="${escapeHtml(task.id)}" title="Redemittel" aria-expanded="${redeOpen}">${ico("chat", 11)}</button>` : ""}
        ${window.TeacherNotes ? window.TeacherNotes.buttonHtml(task.id) : ""}
        ${scorePill}
        <span class="kp-tool-more-wrap">
        <button type="button" class="kp-tool-btn kp-more-btn" data-tools-more="${escapeHtml(task.id)}" title="Weitere Werkzeuge (Zurücksetzen, Status, Markieren, Hausaufgabe)" aria-haspopup="menu" aria-expanded="${toolsMoreOpen.has(task.id) || stOpen}">⋯</button>
        <span class="kp-tool-more" role="menu">
        <button type="button" class="kp-tool-btn" data-reset-task="${escapeHtml(task.id)}" title="Zurücksetzen">${ico("rotate", 11)}<span class="kp-tm-lbl">Zurücksetzen</span></button>
        <button type="button" class="kp-tool-btn is-status ${chk && chk.manual ? (chk.solved ? "st-ok" : "st-bad") : ""}" data-status-inline="${escapeHtml(task.id)}" title="Status selbst setzen (richtig / falsch)" aria-expanded="false"><b class="kp-tm-ico">±</b><span class="kp-tm-lbl">Status selbst setzen</span><span class="kp-tm-caret">›</span></button>
        <span class="kp-tm-status">
          <button type="button" class="kp-tm-sub is-ok" data-mark-task="${escapeHtml(task.id)}" data-mark="ok">✓ Als richtig zählen</button>
          <button type="button" class="kp-tm-sub is-bad" data-mark-task="${escapeHtml(task.id)}" data-mark="bad">✗ Als falsch zählen</button>
          ${chk ? `<button type="button" class="kp-tm-sub" data-mark-task="${escapeHtml(task.id)}" data-mark="clear">○ Status löschen</button>` : ""}
        </span>
        <button type="button" class="kp-tool-btn is-flag ${isFlag ? "active" : ""}" data-flag-task="${escapeHtml(task.id)}" title="Markieren">${ico("flag", 11)}<span class="kp-tm-lbl">${isFlag ? "Markierung entfernen" : "Markieren"}</span></button>
        <button type="button" class="kp-tool-btn is-hw ${isHw ? "active" : ""}" data-hw-task="${escapeHtml(task.id)}" title="Hausaufgabe">${ico("bookmark", 11)}<span class="kp-tm-lbl">${isHw ? "Keine Hausaufgabe mehr" : "Als Hausaufgabe"}</span></button>
        </span>
        </span>
      </div>
      ${statusMenu}
      ${solHtml}
      ${redeHtml}
    `;
  }

  function wrapEx(tid, marginHtml, bodyHtml) {
    const task = DATA.tasksById[tid];
    const chk = state.checked[tid];
    return `
      <div class="kp-ex ${chk ? "has-result" : ""}" id="ex-${escapeHtml(tid)}" data-ex-id="${escapeHtml(tid)}">
        <div class="kp-row">
          <div class="kp-margin">${marginHtml}</div>
          <div class="kp-main">
            ${bodyHtml}
            ${exToolsHtml(task)}
          </div>
        </div>
      </div>
    `;
  }

  // ---------------- Chapter Pages (shared/pages/kap<N>-pages.js) ----------------
  // Every chapter brings its own print-faithful page + task renderers. The engine
  // hands them a kit of helpers; missing renderers fall back to generic ones.
  const PAGE_KIT = {
    DATA, CFG, KAP,
    get state() { return state; },
    get ui() { return ui; },
    escapeHtml, ico, emotionFaceSvg, smileySvg, getTaskAnswerMap, evaluateTask,
    blankHtml, selectBlankHtml, wordBankHtml, writingPadHtml,
    audioTriggerHtml, videoTriggerHtml, onlineTriggerHtml, exToolsHtml, wrapEx,
    pageChromeTop: genericPageChromeTop, pageChromeFooter: genericPageChromeFooter,
    genericTaskHtml
  };
  const PAGES = (() => {
    const factory = (window.BOOK_PAGE_RENDERERS || {})[KAP];
    if (typeof factory !== "function") return {};
    try { return factory(PAGE_KIT) || {}; } catch (err) { console.error("Seiten-Renderer für " + KAP + " fehlgeschlagen:", err); return {}; }
  })();
  const R = PAGES.R || {};

  function genericPageChromeTop(meta) {
    return `
      <div class="kp-topbar">
        <div class="kp-rule-teal"></div>
        <div class="kp-chap-tab">${escapeHtml(CFG.nr)}</div>
        <div class="kp-rule-green"></div>
        <div class="kp-topic-line">${escapeHtml(meta.topic || "")}</div>
      </div>`;
  }

  function genericPageChromeFooter(meta) {
    if (meta.side === "even") {
      return `<div class="kp-footer"><span class="kp-footer-num">${meta.page}</span><span class="kp-footer-word">${escapeHtml(meta.word || "")}</span></div>`;
    }
    return `<div class="kp-footer"><span class="kp-footer-word">${escapeHtml(meta.word || "")}</span><span class="kp-footer-num">${meta.page}</span></div>`;
  }

  // Generic task layout for chapters whose page file has no hand-made renderer yet:
  // instruction, optional pictures/word bank, then one answer field per item.
  function genericTaskHtml(t) {
    if (!t) return "";
    const ans = getTaskAnswerMap(t.id);
    const chk = state.checked[t.id];
    // Shared type renderer (shared/task-types.js): classic task data, same answer keys as "Kapitel N.html"
    if (window.BookTaskTypes && window.BookTaskTypes.has(t.type)) return typedTaskHtml(t, ans, chk);
    const imgs = (t.images || []).map(im => `<figure style="margin:0;"><img loading="lazy" decoding="async" class="zoomable-img" src="${escapeHtml(im.src)}" alt="${escapeHtml(im.caption || "")}" style="width:100%;max-height:180px;object-fit:contain;background:#fff;" />${im.caption ? `<figcaption style="font-size:10.5px;color:#64748b;">${escapeHtml(im.caption)}</figcaption>` : ""}</figure>`).join("");
    let items = "";
    if (t.type === "writing") {
      items = writingPadHtml(t.id, 3, t.promptText || "Ihre Antwort ...");
    } else if (Array.isArray(t.items) && t.items.length) {
      items = t.items.map((it, i) => {
        const label = it.q || it.label || it.pre || "";
        const post = it.post || "";
        const opts = it.options || t.options;
        const field = Array.isArray(opts) && opts.length
          ? selectBlankHtml(t.id, i, opts, ans[i], chk?.perItem?.[i], it.ans)
          : blankHtml(t.id, i, ans[i], "md", "", chk?.perItem?.[i], it.ans);
        return `<div style="margin:2px 0;">${escapeHtml(label)} ${field}${post ? " " + escapeHtml(post) : ""}</div>`;
      }).join("");
    }
    const media = [
      t.audioId ? audioTriggerHtml([t.audioId, t.audioId2].filter(Boolean), (DATA.audioTracks[t.audioId] || {}).code || "Audio") : "",
      t.videoId ? videoTriggerHtml(t.videoId, "Video") : ""
    ].join("");
    return wrapEx(t.id, `<span class="kp-num">${escapeHtml(String(t.badge || "").replace(/^(KB|ÜB)\s*/, "").replace(/\s*·.*$/, ""))}</span>${media}`, `
      <div class="kp-head"><span class="kp-instr">${escapeHtml(t.instruction || t.title || "")}</span></div>
      ${imgs ? `<div style="display:grid;grid-template-columns:repeat(auto-fill,minmax(120px,1fr));gap:6px;margin:4px 0 6px;">${imgs}</div>` : ""}
      ${Array.isArray(t.wordBank) && t.wordBank.length ? wordBankHtml(t.id, t.wordBank) : ""}
      <div style="font-size:11.6px;line-height:1.7;">${items}</div>
    `);
  }

  function taskMarginHtml(t) {
    const audios = Array.from(new Set([t.audioId, t.audioId2].concat(t.audioIds || []).filter(id => id && DATA.audioTracks[id])));
    const media = [
      audios.length ? audioTriggerHtml(audios, audios.map(id => DATA.audioTracks[id].code).join(" · ")) : "",
      t.videoId && (DATA.videoScenes || []).some(v => v.id === t.videoId) ? videoTriggerHtml(t.videoId, "Video") : ""
    ].join("");
    return `<span class="kp-num">${escapeHtml(String(t.badge || "").replace(/^(KB|ÜB)\s*/, "").replace(/\s*·.*$/, ""))}</span>${media}`;
  }

  function typedTaskHtml(t, ans, chk) {
    const TT = window.BookTaskTypes;
    const body = TT.render(t, { esc: escapeHtml, ansMap: ans, checkState: chk, state });
    const sub = t.instruction && t.instruction !== t.title ? `<div class="tt-sub">${escapeHtml(t.instruction)}</div>` : "";
    return wrapEx(t.id, taskMarginHtml(t), `
      <div class="tt">
        <div class="kp-head"><span class="kp-instr">${escapeHtml(t.title || t.instruction || "")}</span></div>
        ${sub}
        ${TT.stimulusHtml(t, escapeHtml)}
        ${body}
      </div>
    `);
  }

  function genericPageHtml(meta, src) {
    const body = (meta.tasks || []).map(tid => {
      const t = DATA.tasksById[tid];
      if (!t) return "";
      return R[tid] ? R[tid](t, { mode: "book", pageNum: meta.page }) : genericTaskHtml(t);
    }).join("");
    return `<div class="bk-page is-${meta.side || "even"}" data-page-key="${src}_${meta.page}">${genericPageChromeTop(meta)}${body}${genericPageChromeFooter(meta)}</div>`;
  }

  function renderKbPageHtml(meta) {
    return PAGES.renderKbPageHtml ? PAGES.renderKbPageHtml(meta) : genericPageHtml(meta, "KB");
  }

  function renderUbPageHtml(meta) {
    return PAGES.renderUbPageHtml ? PAGES.renderUbPageHtml(meta) : genericPageHtml(meta, "UB");
  }

  function renderTaskHtml(t, ctx) {
    if (!t) return "";
    return R[t.id] ? R[t.id](t, ctx) : genericTaskHtml(t);
  }

  // ---------------- Layout Scaling & Navigation ----------------
  function getPagesList() {
    return ui.sourceMode === "UB" ? DATA.ubPages : DATA.kbPages;
  }

  function getSpreads() {
    const pages = getPagesList();
    const out = [];
    let start = 0;
    if (ui.spreadOffset === 1 && pages.length > 1) {
      out.push([pages[0]]);
      start = 1;
    }
    for (let i = start; i < pages.length; i += 2) {
      out.push(pages.slice(i, i + 2));
    }
    return out;
  }

  function getVocabForPages(pagesMeta) {
    const pNums = (pagesMeta || []).map(m => m.page);
    if (pNums.some(n => isSpecialPage("lernwortschatz", ui.sourceMode, n) || isSpecialPage("kurzKlar", ui.sourceMode, n))) {
      return DATA.vocabData.slice();
    }
    const nums = new Set();
    (pagesMeta || []).forEach(m => {
      (m.tasks || []).forEach(tid => {
        const match = String(tid).match(/^(?:kb|ub)_(\d+)/i);
        if (match) nums.add(match[1]);
      });
    });
    if (!nums.size) return [];
    const seen = new Set();
    return DATA.vocabData.filter(w => {
      const m = String(w.aufgabe || "").match(/(\d+)/);
      if (!m || !nums.has(m[1]) || seen.has(w.id)) return false;
      seen.add(w.id);
      return true;
    });
  }

  function syncUrlParams() {
    try {
      const params = new URLSearchParams();
      params.set("src", ui.sourceMode);
      if (ui.sourceMode !== "ALL") {
        params.set("page", String(getCurrentPageNum()));
        params.set("view", ui.pageViewMode);
        if (ui.spreadOffset) params.set("offset", "1");
      } else if (ui.activeMod !== "ALL") {
        params.set("mod", ui.activeMod);
      }
      const nextUrl = `${location.pathname}?${params.toString()}`;
      if (`${location.pathname}${location.search}` !== nextUrl) {
        history.replaceState(null, "", nextUrl);
      }
    } catch { /* ignore on restricted origins */ }
  }

  function getCurrentPageNum() {
    return ui.sourceMode === "UB" ? ui.ubPage : ui.kbPage;
  }

  function setCurrentPageNum(num) {
    if (ui.sourceMode === "UB") ui.ubPage = num;
    else ui.kbPage = num;
    saveUi();
  }

  function resolveBookLayout() {
    if (ui.pageViewMode === "single") return "single";
    if (ui.pageViewMode === "spread") return "spread";
    const canvas = document.getElementById("alCanvas");
    const w = canvas ? canvas.clientWidth : window.innerWidth;
    // Two pages side by side only when both still get a readable size (≈ 85 % of print or more);
    // on a 1366-px laptop one page at full width is far easier to read and write in.
    return w >= 1400 ? "spread" : "single";
  }

  function fitScale() {
    const canvas = document.getElementById("alCanvas");
    const baseW = resolveBookLayout() === "spread" ? 1520 : 760;
    let gutter = 86;
    if (canvas) {
      const cs = getComputedStyle(canvas);
      gutter = (parseFloat(cs.paddingLeft) || 0) + (parseFloat(cs.paddingRight) || 0) + 2;
    }
    const availW = Math.max(240, (canvas ? canvas.clientWidth : document.documentElement.clientWidth) - gutter);
    return Math.min(1.04, availW / baseW);
  }

  function currentScale() {
    return ui.zoomMode === "fit" ? fitScale() : Number(ui.zoomMode);
  }

  function applyScale() {
    const outer = document.getElementById("bkScaleOuter");
    const inner = document.getElementById("bkScaleInner");
    if (!outer || !inner) return;
    const layout = resolveBookLayout();
    const baseW = layout === "spread" ? 1520 : 760;
    const scale = currentScale();
    inner.style.width = `${baseW}px`;
    inner.style.transform = `scale(${scale})`;
    const rectH = inner.offsetHeight || 1030;
    outer.style.width = `${Math.round(baseW * scale)}px`;
    outer.style.height = `${Math.round(rectH * scale)}px`;
    document.body.classList.toggle("is-zoomed", ui.zoomMode !== "fit" && Math.abs(scale - fitScale()) > 0.02);
  }

  // Zoom the book page to `scale`, keeping the page point under (clientX, clientY) where it is.
  function zoomAt(scale, clientX, clientY, opts = {}) {
    const canvas = document.getElementById("alCanvas");
    const outer = document.getElementById("bkScaleOuter");
    if (!canvas || !outer) return;
    const old = currentScale();
    const fit = fitScale();
    const next = Math.max(Math.min(fit, 0.5) * 0.9, Math.min(3, scale));
    const r0 = outer.getBoundingClientRect();
    const px = (clientX - r0.left) / old;
    const py = (clientY - r0.top) / old;
    ui.zoomMode = Math.abs(next - fit) < 0.015 ? "fit" : Math.round(next * 1000) / 1000;
    applyScale();
    const r1 = outer.getBoundingClientRect();
    canvas.scrollLeft += r1.left + px * next - clientX;
    canvas.scrollTop += r1.top + py * next - clientY;
    if (opts.commit !== false) { saveUi(); renderToolbar(); }
  }

  function getVisiblePagesMeta() {
    if (ui.sourceMode === "ALL") return [];
    const pages = getPagesList();
    const cur = getCurrentPageNum();
    if (resolveBookLayout() === "spread") {
      return getSpreads().find(s => s.some(m => m.page === cur)) || getSpreads()[0] || [];
    }
    const one = pages.find(m => m.page === cur) || pages[0];
    return one ? [one] : [];
  }

  function collectSpreadResources(pagesMeta) {
    const audios = [], videos = [], tasks = [], grammars = [], redes = [];
    const pushUniq = (arr, val) => { if (val && !arr.includes(val)) arr.push(val); };
    pagesMeta.forEach(m => {
      if (isSpecialPage("kurzKlar", ui.sourceMode, m.page)) {
        Object.keys(DATA.grammarCards).forEach(g => pushUniq(grammars, g));
        Object.keys(DATA.redemittelCards).forEach(r => pushUniq(redes, r));
      }
      (m.tasks || []).forEach(tid => {
        const t = DATA.tasksById[tid];
        if (!t) return;
        pushUniq(tasks, tid);
        if (t.audioId) pushUniq(audios, t.audioId);
        if (t.audioId2) pushUniq(audios, t.audioId2);
        (t.audioIds || []).forEach(a => pushUniq(audios, a)); // tasks with 3+ tracks list them all here
        if (t.videoId) pushUniq(videos, t.videoId);
        if (t.grammarId) pushUniq(grammars, t.grammarId);
        if (t.redemittelId) pushUniq(redes, t.redemittelId);
      });
    });
    return { audios, videos, tasks, grammars, redes };
  }

  // ---------------- Main Render Orchestration ----------------
  function updateProgressPill() {
    const all = DATA.allTasks;
    const solved = all.filter(t => state.checked[t.id] && state.checked[t.id].solved).length;
    const pct = all.length ? solved / all.length : 0;
    const txtEl = document.getElementById("progressText");
    const ring = document.getElementById("alProgRing");
    if (txtEl) {
      const wrong = all.filter(t => state.checked[t.id] && !state.checked[t.id].solved).length;
      txtEl.textContent = `${solved} / ${all.length}`;
      const pill = txtEl.parentElement;
      if (pill) pill.title = `Richtig: ${solved} · Falsch: ${wrong} · Offen: ${all.length - solved - wrong}`;
      let w = document.getElementById("progressWrong");
      if (!w && pill) { w = document.createElement("span"); w.id = "progressWrong"; w.className = "al-prog-wrong"; txtEl.after(w); }
      if (w) { w.textContent = wrong ? `✗ ${wrong}` : ""; w.hidden = !wrong; }
    }
    if (ring) {
      const circ = 59.7;
      ring.style.strokeDashoffset = String(Math.round((circ * (1 - pct)) * 10) / 10);
    }
  }

  function renderHeaderState() {
    document.querySelectorAll("[data-src-mode]").forEach(b => {
      b.classList.toggle("active", b.getAttribute("data-src-mode") === ui.sourceMode);
    });
    const toolsBtn = document.getElementById("toggleToolsBtn");
    if (toolsBtn) toolsBtn.classList.toggle("active", ui.showTools);
    document.body.classList.toggle("hide-ex-tools", !ui.showTools);

    const themeBtn = document.getElementById("themeToggleBtn");
    if (themeBtn) {
      themeBtn.innerHTML = state.theme === "dark" ? ico("sun", 15) : ico("moon", 15);
    }
    document.documentElement.setAttribute("data-theme", state.theme || "light");

    const sb = document.getElementById("alSidebar");
    const chev = document.getElementById("alSbChevron");
    if (sb) sb.classList.toggle("collapsed", !ui.sidebarOpen);
    if (chev) chev.textContent = ui.sidebarOpen ? "‹" : "›";
    document.body.classList.toggle("sb-open", Boolean(ui.sidebarOpen));
    if (typeof syncBottomNav === "function") syncBottomNav();

    const rr = document.getElementById("alRightRail");
    const reopen = document.getElementById("alRightReopen");
    if (rr) rr.classList.toggle("collapsed", !ui.rightRailOpen);
    if (reopen) reopen.classList.toggle("hidden", ui.rightRailOpen);

    document.querySelectorAll("[data-sb-tab]").forEach(t => {
      t.classList.toggle("active", t.getAttribute("data-sb-tab") === ui.sidebarTab);
    });
    document.querySelectorAll("[data-rail-act]").forEach(b => {
      const act = b.getAttribute("data-rail-act");
      b.classList.toggle("active", act === "search" ? ui.condBar === "search" : act === ui.sidebarTab);
    });
  }

  function progressCounts(ids) {
    const list = ids || DATA.allTasks.map(t => t.id);
    let ok = 0, bad = 0;
    list.forEach(id => { const c = state.checked[id]; if (c) { if (c.solved) ok++; else bad++; } });
    return { total: list.length, ok, bad, open: list.length - ok - bad, done: ok + bad };
  }
  function wrongBadge(ids) {
    const n = progressCounts(ids).bad;
    return n ? `<span class="al-ch-bad" title="${n} falsch">✗${n}</span>` : "";
  }
  function progressSummaryHtml() {
    const c = progressCounts();
    const pc = v => (c.total ? (v / c.total) * 100 : 0).toFixed(1);
    return `<div class="al-prog-card">
      <div class="al-prog-card-top"><strong>Fortschritt · ${unitLabel}</strong><span>${Math.round(pc(c.done))} % bearbeitet</span></div>
      <div class="al-prog-bar" role="img" aria-label="${c.ok} richtig, ${c.bad} falsch, ${c.open} offen"><span class="ok" style="width:${pc(c.ok)}%"></span><span class="bad" style="width:${pc(c.bad)}%"></span></div>
      <div class="al-prog-stats">
        <span><b>${c.done}</b>/${c.total}<small>bearbeitet</small></span>
        <span class="ok"><b>${c.ok}</b><small>richtig</small></span>
        <span class="bad"><b>${c.bad}</b><small>falsch</small></span>
        <span class="open"><b>${c.open}</b><small>offen</small></span>
      </div>
    </div>`;
  }

  function renderSidebar() {
    const body = document.getElementById("alSidebarBody");
    if (!body) return;
    if (ui.sidebarTab === "bookmarks" && window.BookStudioAddons) {
      window.BookStudioAddons.renderBookmarksSidebar(body);
      return;
    }
    if (ui.sidebarTab === "lists" && window.BookStudioAddons) {
      window.BookStudioAddons.renderListsSidebar(body);
      return;
    }
    updateErrorBadge();
    if (ui.sidebarTab === "errors") {
      const errs = errorTasks();
      body.innerHTML = `
        <div class="al-err-head">
          <strong>Meine Fehler</strong>
          <span>Aufgaben, die nach „Prüfen“ noch nicht ganz richtig sind.</span>
        </div>
        ${errs.length ? errs.map(t => {
          const chk = state.checked[t.id];
          const badge = String(t.badge || t.id).replace(/\s*·.*$/, "");
          return `<button type="button" class="al-ch-row al-err-row" data-err-goto="${escapeHtml(t.id)}">
            <span class="al-err-main"><strong>${escapeHtml(badge)}</strong> · ${escapeHtml(t.title || "")}</span>
            <span class="al-err-score">${t.type === "writing" ? "…" : `${chk.right}/${chk.total}`}</span>
          </button>`;
        }).join("") : `<div class="al-err-empty">Keine offenen Fehler 🎉<br><small>Nach „Prüfen“ landen nicht ganz richtige Aufgaben hier.</small></div>`}
      `;
      return;
    }
    if (ui.sidebarTab === "chapters") {
      const kbSpreads = [];
      for (let i = 0; i < DATA.kbPages.length; i += 2) kbSpreads.push(DATA.kbPages.slice(i, i + 2));
      const ubSpreads = [];
      for (let i = 0; i < DATA.ubPages.length; i += 2) ubSpreads.push(DATA.ubPages.slice(i, i + 2));
      const spreadRow = (src, sp) => {
        const isActive = ui.sourceMode === src && sp.some(m => m.page === getCurrentPageNum());
        const tids = sp.flatMap(m => m.tasks);
        const solvedCnt = tids.filter(id => state.checked[id]?.solved).length;
        const lbl = sp.length === 2 ? `S. ${sp[0].page}–${sp[1].page}` : `S. ${sp[0].page}`;
        const topic = sp[0].topic || (src === "KB" && sp[0].page === firstPage(KB_PAGES) && CFG.coverTopic ? CFG.coverTopic : "");
        return `<button type="button" class="al-ch-row ${isActive ? "active" : ""}" data-sb-jump-src="${src}" data-sb-jump-p="${sp[0].page}">
          <span style="min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">${escapeHtml(lbl)} · ${escapeHtml(topic)}</span>
          <span class="al-ch-sub">${tids.length ? `${wrongBadge(tids)}${solvedCnt}/${tids.length}` : "Info"}</span>
        </button>`;
      };
      const modRows = DATA.modules.map(m => {
        const isActive = ui.sourceMode === "ALL" && ui.activeMod === m.id;
        const solvedCnt = m.tasks.filter(t => state.checked[t.id]?.solved).length;
        return `<button type="button" class="al-ch-row ${isActive ? "active" : ""}" data-sb-mod="${escapeHtml(m.id)}">
          <span>${escapeHtml(m.short)}</span>
          <span class="al-ch-sub">${wrongBadge(m.tasks.map(t => t.id))}${solvedCnt}/${m.tasks.length}</span>
        </button>`;
      }).join("");
      body.innerHTML = `
        ${progressSummaryHtml()}
        <div class="al-ch-group-lbl">Kursbuch · ${unitLabel} (S. ${pageRange(KB_PAGES)})</div>
        ${kbSpreads.map(sp => spreadRow("KB", sp)).join("")}
        <div class="al-ch-group-lbl">Übungsbuch · ${unitLabel} (S. ${pageRange(UB_PAGES)})</div>
        ${ubSpreads.map(sp => spreadRow("UB", sp)).join("")}
        <div class="al-ch-group-lbl">KB + ÜB Lernmodule</div>
        ${modRows}
      `;
    } else if (ui.sidebarTab === "media") {
      const visible = getVisiblePagesMeta();
      const activePages = visible.length ? visible : [DATA.kbPages[0]];
      const res = collectSpreadResources(activePages);
      const pageVocab = getVocabForPages(activePages);
      const audioList = ui.mediaScope === "page" ? res.audios : Object.keys(DATA.audioTracks);
      const videoList = ui.mediaScope === "page" ? res.videos : DATA.videoScenes.map(v => v.id);
      const gramList = ui.mediaScope === "page" ? res.grammars : Object.keys(DATA.grammarCards);
      const redeList = ui.mediaScope === "page" ? res.redes : Object.keys(DATA.redemittelCards);
      const exList = ui.mediaScope === "page" ? res.tasks : [];

      const pageOnline = (DATA.onlineExercises || []).filter(ex => res.tasks.includes(ex.taskId));
      body.innerHTML = `
        <div class="al-media-mode">
          <label class="al-radio-lbl"><input type="radio" name="alMediaScope" value="page" ${ui.mediaScope === "page" ? "checked" : ""}> Für diese Seite</label>
          <label class="al-radio-lbl"><input type="radio" name="alMediaScope" value="general" ${ui.mediaScope === "general" ? "checked" : ""}> Alle Medien</label>
        </div>
        ${ui.mediaScope === "page" && pageVocab.length ? `<div class="al-media-card">
          <div class="al-media-card-head"><span>🎯 Wortschatz üben</span><span>${pageVocab.length}</span></div>
          <button type="button" class="al-media-item" data-open-vocab="page">${ico("vocab", 13)}<span>Karteikarten &amp; Quiz (${pageVocab.length} Wörter)</span></button>
          ${picDeck.length && res.tasks.includes(picInfo.taskId) ? `<button type="button" class="al-media-item" data-open-vocab-tab="kb1c_pics"><span>🖼️</span><span>Klett Bildkarten (${picDeck.length} · ${escapeHtml(picInfo.ref || "")})</span></button>` : ""}
          ${oppDeck.length && res.tasks.includes(oppInfo.taskId) ? `<button type="button" class="al-media-item" data-open-vocab-tab="ub12a_opp"><span>↔️</span><span>Klett Gegenteil-Karten (${oppDeck.length} · ${escapeHtml(oppInfo.ref || "")})</span></button>` : ""}
          ${klettDecks.filter(d => res.tasks.includes(d.taskId)).map(d => `<button type="button" class="al-media-item" data-open-vocab-tab="deck:${escapeHtml(d.id)}"><span>🃏</span><span>Klett Wortschatz üben (${(d.cards || []).length} · ${escapeHtml(d.ref || "")})</span></button>`).join("")}
        </div>` : ""}
        ${ui.mediaScope === "page" && pageOnline.length ? `<div class="al-media-card">
          <div class="al-media-card-head"><span>🌐 Onlineübungen</span><span>${pageOnline.length}</span></div>
          ${pageOnline.map(ex => `<button type="button" class="al-media-item" data-open-online="${escapeHtml(ex.id)}"><span>🌐</span><span><strong>Übung ${ex.nr} (${escapeHtml(ex.kbRef)})</strong> · ${escapeHtml(ex.title)}</span></button>`).join("")}
        </div>` : ""}
        ${audioList.length ? `<div class="al-media-card">
          <div class="al-media-card-head"><span>🎧 Audios</span><span>${audioList.length}</span></div>
          ${audioList.map(aid => {
            const tr = DATA.audioTracks[aid];
            return tr ? `<button type="button" class="al-media-item" data-play-tracks="${escapeHtml(aid)}">${ico("audio", 13)}<span><strong>${escapeHtml(tr.code)}</strong> · ${escapeHtml(tr.title)}</span></button>` : "";
          }).join("")}
        </div>` : ""}
        ${videoList.length ? `<div class="al-media-card">
          <div class="al-media-card-head"><span>🎬 Videos &amp; Clips</span><span>${videoList.length}</span></div>
          ${videoList.map(vid => {
            const v = DATA.videoScenes.find(x => x.id === vid);
            return v ? `<button type="button" class="al-media-item" data-open-video="${escapeHtml(vid)}">${ico("video", 13)}<span>Szene ${escapeHtml(v.nr)} · ${escapeHtml(v.title)}</span></button>` : "";
          }).join("")}
        </div>` : ""}
        ${exList.length ? `<div class="al-media-card">
          <div class="al-media-card-head"><span>☑️ Interaktive Übungen</span><span>${exList.length}</span></div>
          ${exList.map(tid => {
            const t = DATA.tasksById[tid];
            return t ? `<button type="button" class="al-media-item" data-open-ex-modal="${escapeHtml(tid)}">${ico("checkSquare", 13)}<span><strong>${escapeHtml(t.badge.replace(/\s*·.*$/, ""))}</strong> · ${escapeHtml(t.title)}</span></button>` : "";
          }).join("")}
        </div>` : ""}
        ${(gramList.length || redeList.length) ? `<div class="al-media-card">
          <div class="al-media-card-head"><span>G Grammatik &amp; Redemittel</span></div>
          ${gramList.map(gid => `<button type="button" class="al-media-item" data-open-grammar="${escapeHtml(gid)}"><strong>G</strong><span>${escapeHtml(DATA.grammarCards[gid].title)}</span></button>`).join("")}
          ${redeList.map(rid => `<button type="button" class="al-media-item" data-open-rede="${escapeHtml(rid)}">${ico("chat", 13)}<span>${escapeHtml(DATA.redemittelCards[rid].title)}</span></button>`).join("")}
        </div>` : ""}
        ${ui.mediaScope === "general" ? `
        <div class="al-media-card">
          <div class="al-media-card-head"><span>🌐 Onlineübungen &amp; Zusatzmaterial</span></div>
          <button type="button" class="al-media-item" data-open-gen="online"><span>🌐</span><span>Klett Onlineübungen (1–4)</span></button>
          <button type="button" class="al-media-item" data-open-gen="zusatz"><span>✨</span><span>Verlagsliste-Video, Clips &amp; Übersichten</span></button>
        </div>
        <div class="al-media-card">
          <div class="al-media-card-head"><span>📖 Transkripte &amp; Lösungen</span></div>
          <button type="button" class="al-media-item" data-open-gen="transcripts">${ico("file", 13)}<span>Alle Transkripte (KB, ÜB &amp; Video)</span></button>
          <button type="button" class="al-media-item" data-open-gen="solutions">${ico("check", 13)}<span>Lösungsschlüssel komplett (74)</span></button>
        </div>
        <div class="al-media-card">
          <div class="al-media-card-head"><span>📚 Wortschatz &amp; Kursraum</span></div>
          <button type="button" class="al-media-item" data-open-gen="glossary">${ico("list", 13)}<span>Kapitelwortschatz (${DATA.vocabData.length} Wörter)</span></button>
          <button type="button" class="al-media-item" data-open-vocab="all">${ico("vocab", 13)}<span>Wortschatz üben (Flashcards &amp; Quiz)</span></button>
          ${picDeck.length ? `<button type="button" class="al-media-item" data-open-vocab-tab="kb1c_pics"><span>🖼️</span><span>Klett Bildkarten (${picDeck.length} · ${escapeHtml(picInfo.ref || "")})</span></button>` : ""}
          ${oppDeck.length ? `<button type="button" class="al-media-item" data-open-vocab-tab="ub12a_opp"><span>↔️</span><span>Klett Gegenteil-Karten (${oppDeck.length} · ${escapeHtml(oppInfo.ref || "")})</span></button>` : ""}
          ${klettDecks.map(d => `<button type="button" class="al-media-item" data-open-vocab-tab="deck:${escapeHtml(d.id)}"><span>🃏</span><span>Klett Wortschatz üben (${(d.cards || []).length} · ${escapeHtml(d.ref || "")})</span></button>`).join("")}
          <button type="button" class="al-media-item" data-open-gen="kurssprache">${ico("chat", 13)}<span>Kurssprache &amp; Infos</span></button>
          ${(DATA.extraMedia?.dachPins || []).length ? `<button type="button" class="al-media-item" data-open-gen="dach">${ico("link", 13)}<span>D-A-CH Landkarte (Feste &amp; Orte)</span></button>` : ""}
        </div>
        ${(SPECIAL.kurzKlar || SPECIAL.rueckblick || SPECIAL.lernwortschatz) ? `<div class="al-media-card">
          <div class="al-media-card-head"><span>📄 Buch-Referenzen</span></div>
          ${specialJumpHtml("kurzKlar", "book", "Kurz &amp; Klar")}
          ${specialJumpHtml("rueckblick", "check", "Rückblick &amp; Can-Do")}
          ${specialJumpHtml("lernwortschatz", "list", "Lernwortschatz")}
        </div>` : ""}` : ""}
      `;
    } else {
      const q = (ui.filterSearch || "").trim().toLowerCase();
      const hits = DATA.allTasks.filter(t => {
        if (ui.filterStatus === "FLAG" && !state.flagged[t.id]) return false;
        if (ui.filterStatus === "HW" && !state.homework[t.id]) return false;
        if (ui.filterStatus === "SOLVED" && !state.checked[t.id]?.solved) return false;
        if (ui.filterStatus === "UNSOLVED" && state.checked[t.id]?.solved) return false;
        if (q && !`${t.badge} ${t.title} ${t.source} S.${t.bookPage}`.toLowerCase().includes(q)) return false;
        return true;
      });
      body.innerHTML = `
        <div style="padding:10px 12px;border-bottom:1px solid var(--shell-border);">
          <input type="search" id="alFilterSearch" class="v2-search-input" style="margin-bottom:8px;" value="${escapeHtml(ui.filterSearch)}" placeholder="Übung filtern ..." />
          <div style="display:flex;flex-wrap:wrap;gap:4px;">
            ${[["ALL","Alle"],["FLAG","🚩 Markiert"],["HW","🔖 HA"],["SOLVED","✓ Gelöst"],["UNSOLVED","Offen"]].map(([k, lbl]) =>
              `<button type="button" class="al-ad-btn" style="${ui.filterStatus === k ? "background:var(--primary-soft);border-color:var(--al-teal);color:var(--primary-dark);" : ""}" data-sb-fstatus="${k}">${lbl}</button>`
            ).join("")}
          </div>
        </div>
        <div>
          ${hits.slice(0, 45).map(t => `<button type="button" class="al-ch-row" data-sb-jump-task="${escapeHtml(t.id)}">
            <span style="min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;"><strong>${escapeHtml(t.badge.replace(/\s*·.*$/, ""))}</strong> · ${escapeHtml(t.title)}</span>
            <span class="al-ch-sub">${escapeHtml(t.source)} ${t.bookPage}</span>
          </button>`).join("")}
        </div>
      `;
    }
  }

  function renderToolbar() {
    const left = document.getElementById("alTbLeft");
    const right = document.getElementById("alTbRight");
    const sub = document.getElementById("alCondSubbar");
    if (!left || !right) return;

    if (ui.sourceMode !== "ALL") {
      const cur = getCurrentPageNum();
      const visible = getVisiblePagesMeta();
      const rangeLbl = visible.length === 2 ? `${visible[0].page}–${visible[1].page}` : `${cur}`;
      left.innerHTML = `
        <button type="button" class="al-tb-icon-btn" data-step-page="-1" title="Vorherige Seite">${ico("chevL", 16)}</button>
        <input type="number" class="al-page-inp" id="alPageInput" value="${cur}" min="${firstPage(getPagesList(), 1)}" max="${lastPage(getPagesList(), 1)}" aria-label="Seitenzahl" />
        <button type="button" class="al-tb-icon-btn" data-step-page="1" title="Nächste Seite">${ico("chevR", 16)}</button>
        <span style="font-size:12px;font-weight:700;color:var(--shell-muted);margin-left:4px;">${ui.sourceMode === "UB" ? "Übungsbuch" : "Kursbuch"} · S. ${rangeLbl}</span>
      `;
      const zVal = ui.zoomMode === "fit" ? "fit" : String(ui.zoomMode);
      const curKey = `page:${ui.sourceMode}:${cur}`;
      const isPageBm = window.BookStudioAddons?.isBookmarked(curKey);
      right.innerHTML = `
        ${readModeAllowed() ? `<button type="button" class="al-read-toggle ${readOn() ? "active" : ""}" data-read-toggle aria-pressed="${readOn() ? "true" : "false"}" title="${readOn() ? "Zurück zur Buchseite (mit Zeichnungen)" : "Lesemodus: Aufgaben in normaler Größe"}">${ico(readOn() ? "book" : "list", 15)}<span>${readOn() ? "Buchseite" : "Lesemodus"}</span></button>` : ""}
        <button type="button" class="al-tb-icon-btn ${ui.condBar === "search" ? "active" : ""}" data-cond-toggle="search" title="Im Kapitel suchen (Ctrl+K)">${ico("search", 16)}<span class="al-tb-lbl is-key">Suchen</span></button>
        <button type="button" class="al-tb-icon-btn ${ui.condBar === "view" ? "active" : ""}" data-cond-toggle="view" title="Seitenansicht (Einzel / Doppel / Auto)">${ico("spread", 16)}<span class="al-tb-lbl">Ansicht</span></button>
        <button type="button" class="al-tb-icon-btn ${ui.condBar === "version" ? "active" : ""}" id="alVersionBtn" data-cond-toggle="version" title="Notiz-Versionen anzeigen/wechseln">${ico("version", 16)}<span class="al-tb-lbl">Versionen</span></button>
        <button type="button" class="al-tb-icon-btn" data-page-act="check" title="Sichtbare Seite(n) prüfen">${ico("check", 16)}<span class="al-tb-lbl is-key">Seite prüfen</span></button>
        <button type="button" class="al-tb-icon-btn" data-page-act="sol" title="Lösungen ein-/ausblenden">${ico("bulb", 16)}<span class="al-tb-lbl is-key">Lösungen</span></button>
        <div class="al-more-wrap">
          <button type="button" class="al-tb-icon-btn" id="alMoreBtn" title="Weitere Optionen">${ico("more", 16)}<span class="al-tb-lbl">Mehr</span></button>
          <div class="al-more-menu ${ui.moreOpen ? "" : "hidden"}" id="alMoreMenu">
            <button type="button" class="al-more-item" data-bm-page="1">${ico("bookmark", 14)} ${isPageBm ? "Lesezeichen entfernen" : "Lesezeichen hinzufügen"}</button>
            <button type="button" class="al-more-item" data-open-list-pop="page">${ico("list", 14)} In Lernliste speichern …</button>
            <button type="button" class="al-more-item" data-more-act="copyLink">${ico("link", 14)} Link zur Seite kopieren</button>
            <button type="button" class="al-more-item" data-more-act="print">${ico("print", 14)} Seite drucken / PDF</button>
            <button type="button" class="al-more-item" data-more-act="offline">${ico("sliders", 14)} Offline verfügbar machen</button>
            <button type="button" class="al-more-item" data-page-act="reset">${ico("rotate", 14)} Seite zurücksetzen</button>
            <button type="button" class="al-more-item" data-page-act="clearAnnots">${ico("x", 14)} Zeichnungen/Notizen löschen</button>
            <button type="button" class="al-more-item" data-open-grammar="ALL"><strong>G</strong> Alle Grammatik-Boxen</button>
            <button type="button" class="al-more-item" data-open-rede="ALL">${ico("chat", 14)} Alle Redemittel</button>
          </div>
        </div>
        <button type="button" class="al-tb-icon-btn" id="zoomOutBtn" title="Verkleinern">${ico("zoomOut", 16)}</button>
        <select class="al-zoom-select" id="alZoomSelect" aria-label="Zoomstufe">
          <option value="fit" ${zVal === "fit" ? "selected" : ""}>Fit</option>
          <option value="0.75" ${zVal === "0.75" ? "selected" : ""}>75%</option>
          <option value="1" ${zVal === "1" ? "selected" : ""}>100%</option>
          <option value="1.25" ${zVal === "1.25" ? "selected" : ""}>125%</option>
          <option value="1.5" ${zVal === "1.5" ? "selected" : ""}>150%</option>
        </select>
        <button type="button" class="al-tb-icon-btn" id="zoomInBtn" title="Vergrößern">${ico("zoomIn", 16)}</button>
        <button type="button" class="al-tb-icon-btn" id="alFullscreenBtn" title="Vollbild">${ico("fullscreen", 15)}</button>
      `;
    } else {
      const modPills = [{ id: "ALL", short: "Alle" }].concat(DATA.modules).map((m, idx) =>
        `<button type="button" class="al-ad-btn" style="${ui.activeMod === m.id ? "background:var(--primary-soft);border-color:var(--al-teal);color:var(--primary-dark);" : ""}" data-mod-filter="${escapeHtml(m.id)}">${idx === 0 ? "Alle" : `M${idx}`}</button>`
      ).join("");
      const flagCnt = Object.values(state.flagged).filter(Boolean).length;
      const hwCnt = Object.values(state.homework).filter(Boolean).length;
      left.innerHTML = `<div style="display:flex;gap:4px;align-items:center;flex-wrap:wrap;">${modPills}</div>`;
      right.innerHTML = `
        <button type="button" class="al-ad-btn" style="${ui.listFilter === "FLAG" ? "background:var(--amber-soft);border-color:var(--amber);color:var(--amber);" : ""}" data-list-filter="FLAG">🚩 ${flagCnt}</button>
        <button type="button" class="al-ad-btn" style="${ui.listFilter === "HW" ? "background:var(--primary-soft);border-color:var(--al-teal);color:var(--primary-dark);" : ""}" data-list-filter="HW">🔖 ${hwCnt}</button>
        <button type="button" class="al-tb-icon-btn ${ui.condBar === "search" ? "active" : ""}" data-cond-toggle="search" title="Suchen">${ico("search", 16)}</button>
        <button type="button" class="al-tb-icon-btn" data-open-grammar="ALL" title="Grammatik"><strong>G</strong></button>
        <button type="button" class="al-tb-icon-btn" data-open-rede="ALL" title="Redemittel">${ico("chat", 16)}</button>
      `;
    }

    if (sub) {
      if (ui.condBar === "search") {
        sub.classList.remove("hidden");
        sub.innerHTML = `
          <div style="display:flex;align-items:center;gap:8px;flex:1;position:relative;">
            <input type="search" class="v2-search-input" id="v2SearchInput" placeholder="Im gesamten Kapitel suchen (z. B. ${escapeHtml(CFG.searchExample || "KB 1a, ÜB 2b")}) ..." autocomplete="off" />
            <div class="v2-search-drop hidden" id="v2SearchDrop"></div>
          </div>
          <button type="button" class="al-tb-icon-btn" data-cond-toggle="close" title="Schließen">${ico("x", 15)}</button>
        `;
        setTimeout(() => document.getElementById("v2SearchInput")?.focus(), 20);
      } else if (ui.condBar === "view" && ui.sourceMode !== "ALL") {
        sub.classList.remove("hidden");
        const pages = getPagesList();
        const cur = getCurrentPageNum();
        const idx = Math.max(0, pages.findIndex(m => m.page === cur));
        const prevPairOff = (idx - 1) % 2;
        const nextPairOff = idx % 2;
        const prevLbl = idx > 0 ? `${pages[idx - 1].page} / ${pages[idx].page}` : null;
        const nextLbl = idx < pages.length - 1 ? `${pages[idx].page} / ${pages[idx + 1].page}` : null;
        const layoutNow = resolveBookLayout();
        const isPrevChecked = ui.pageViewMode === "spread" && ui.spreadOffset === prevPairOff;
        const isNextChecked = ui.pageViewMode === "spread" && ui.spreadOffset === nextPairOff && !isPrevChecked;
        sub.innerHTML = `
          <div class="al-view-pill-group">
            <span style="font-size:12px;font-weight:800;color:var(--shell-muted);">Ansicht:</span>
            <label class="al-subbar-radio"><input type="radio" name="alPageView" data-view-pick="single" ${ui.pageViewMode === "single" ? "checked" : ""}> Einzelseite (${cur})</label>
            ${prevLbl ? `<label class="al-subbar-radio"><input type="radio" name="alPageView" data-view-pick="spread:${prevPairOff}" ${isPrevChecked ? "checked" : ""}> ${prevLbl}</label>` : ""}
            ${nextLbl ? `<label class="al-subbar-radio"><input type="radio" name="alPageView" data-view-pick="spread:${nextPairOff}" ${isNextChecked ? "checked" : ""}> ${nextLbl}</label>` : ""}
            <label class="al-subbar-radio"><input type="radio" name="alPageView" data-view-pick="auto" ${ui.pageViewMode === "auto" ? "checked" : ""}> Automatisch (${layoutNow === "spread" ? "Doppel" : "Einzel"})</label>
          </div>
          <button type="button" class="al-tb-icon-btn" data-cond-toggle="close" title="Schließen">${ico("x", 15)}</button>
        `;
      } else if (ui.condBar === "version" && window.BookAnnotations) {
        sub.classList.remove("hidden");
        const vers = window.BookAnnotations.listVersions();
        const act = window.BookAnnotations.getActiveVersion();
        sub.innerHTML = `
          <div class="al-view-pill-group" style="gap:8px;">
            <span style="font-size:12px;font-weight:800;color:var(--shell-muted);">Version:</span>
            <select id="alVersionSelect" class="al-zoom-select" style="min-width:170px;">
              ${vers.map(v => `<option value="${escapeHtml(v.id)}" ${v.active ? "selected" : ""}>${escapeHtml(v.name)}${v.readonly ? " (sauber)" : ` (${v.itemCount})`}</option>`).join("")}
            </select>
            ${act.readonly ? `<span style="font-size:11.5px;color:var(--amber);font-weight:700;">Schreibgeschützt — sauberes Buch</span>` : `<button type="button" class="al-btn-teal" id="alVersionSaveBtn" style="padding:4px 12px;font-size:12px;">Speichern</button>`}
            <input type="text" id="alNewVerNameInp" class="v2-search-input" style="width:155px;padding:4px 8px;" placeholder="Neue Version ..." />
            <button type="button" class="al-ad-btn" id="alVersionCreateBtn">+ Erstellen</button>
            ${(!act.readonly && act.id !== "default") ? `<button type="button" class="al-ad-btn" id="alVersionDelBtn" style="color:var(--danger);border-color:var(--danger);">Löschen</button>` : ""}
          </div>
          <button type="button" class="al-tb-icon-btn" data-cond-toggle="close" title="Schließen">${ico("x", 15)}</button>
        `;
      } else {
        sub.classList.add("hidden");
        sub.innerHTML = "";
      }
    }
  }

  function renderFabStack() {
    const stack = document.getElementById("alFabStack");
    if (!stack) return;
    if (ui.sourceMode === "ALL") {
      stack.innerHTML = "";
      return;
    }
    const visiblePages = getVisiblePagesMeta();
    const res = collectSpreadResources(visiblePages);
    const pageVocab = getVocabForPages(visiblePages);
    const btns = [];

    if (res.audios.length) {
      const open = ui.fabOpen === "audio";
      btns.push(`
        <div class="al-fab-row">
          <button type="button" class="al-fab-btn ${open ? "active" : ""}" data-fab-toggle="audio" title="Audios dieser Seite">
            ${ico("audio", 20)}<span class="al-fab-cnt">${res.audios.length}</span>
          </button>
          ${open ? `<div class="al-fab-menu">
            <div class="al-fab-menu-head">Audios auf dieser Seite</div>
            ${res.audios.map(aid => {
              const tr = DATA.audioTracks[aid];
              return `<button type="button" class="al-fab-menu-item" data-play-tracks="${escapeHtml(res.audios.join(","))}" data-play-start="${escapeHtml(aid)}"><span><strong>${escapeHtml(tr.code)}</strong> · ${escapeHtml(tr.title)}</span><span>▶</span></button>`;
            }).join("")}
          </div>` : ""}
        </div>`);
    }
    if (res.videos.length) {
      const open = ui.fabOpen === "video";
      btns.push(`
        <div class="al-fab-row">
          <button type="button" class="al-fab-btn ${open ? "active" : ""}" data-fab-toggle="video" title="Videos dieser Seite">
            ${ico("video", 20)}<span class="al-fab-cnt">${res.videos.length}</span>
          </button>
          ${open ? `<div class="al-fab-menu">
            <div class="al-fab-menu-head">Videos / Clips</div>
            ${res.videos.map(vid => {
              const v = DATA.videoScenes.find(x => x.id === vid);
              return `<button type="button" class="al-fab-menu-item" data-open-video="${escapeHtml(vid)}"><span>Szene ${escapeHtml(v.nr)} · ${escapeHtml(v.title)}</span><span>▶</span></button>`;
            }).join("")}
          </div>` : ""}
        </div>`);
    }
    if (res.tasks.length) {
      const open = ui.fabOpen === "exercises";
      btns.push(`
        <div class="al-fab-row">
          <button type="button" class="al-fab-btn ${open ? "active" : ""}" data-fab-toggle="exercises" title="Übungen im Fokus-Dialog öffnen">
            ${ico("checkSquare", 20)}<span class="al-fab-cnt">${res.tasks.length}</span>
          </button>
          ${open ? `<div class="al-fab-menu">
            <div class="al-fab-menu-head">Interaktive Übungen</div>
            ${res.tasks.map(tid => {
              const t = DATA.tasksById[tid];
              const ok = state.checked[tid]?.solved ? "✓" : "→";
              return `<button type="button" class="al-fab-menu-item" data-open-ex-modal="${escapeHtml(tid)}"><span><strong>${escapeHtml(t.badge.replace(/\s*·.*$/, ""))}</strong> · ${escapeHtml(t.title)}</span><span>${ok}</span></button>`;
            }).join("")}
          </div>` : ""}
        </div>`);
    }
    if (pageVocab.length) {
      const open = ui.fabOpen === "vocab";
      btns.push(`
        <div class="al-fab-row">
          <button type="button" class="al-fab-btn ${open ? "active" : ""}" data-fab-toggle="vocab" title="Wortschatz dieser Seite üben">
            ${ico("vocab", 20)}<span class="al-fab-cnt">${pageVocab.length}</span>
          </button>
          ${open ? `<div class="al-fab-menu">
            <div class="al-fab-menu-head">Wortschatz üben</div>
            <button type="button" class="al-fab-menu-item" data-open-vocab="page"><span>🎯 Wortschatz dieser Seite (${pageVocab.length})</span><span>→</span></button>
            <button type="button" class="al-fab-menu-item" data-open-vocab="all"><span>📚 Alle Kapitelwörter (${DATA.vocabData.length})</span><span>→</span></button>
          </div>` : ""}
        </div>`);
    }
    if (res.grammars.length || res.redes.length) {
      const open = ui.fabOpen === "refs";
      const total = res.grammars.length + res.redes.length;
      btns.push(`
        <div class="al-fab-row">
          <button type="button" class="al-fab-btn ${open ? "active" : ""}" data-fab-toggle="refs" title="Grammatik &amp; Redemittel">
            <strong style="font-size:17px;">G</strong><span class="al-fab-cnt">${total}</span>
          </button>
          ${open ? `<div class="al-fab-menu">
            <div class="al-fab-menu-head">Grammatik &amp; Redemittel</div>
            ${res.grammars.map(gid => `<button type="button" class="al-fab-menu-item" data-open-grammar="${escapeHtml(gid)}"><span><strong>G</strong> ${escapeHtml(DATA.grammarCards[gid].title)}</span><span>→</span></button>`).join("")}
            ${res.redes.map(rid => `<button type="button" class="al-fab-menu-item" data-open-rede="${escapeHtml(rid)}"><span>💬 ${escapeHtml(DATA.redemittelCards[rid].title)}</span><span>→</span></button>`).join("")}
          </div>` : ""}
        </div>`);
    }
    stack.innerHTML = btns.join("");
  }

  // ---------------- Focused Allango Exercise Modal ----------------
  function openExerciseModal(taskId, taskIdsList) {
    const res = collectSpreadResources(getVisiblePagesMeta());
    const list = (taskIdsList && taskIdsList.length) ? taskIdsList : (res.tasks.length ? res.tasks : [taskId]);
    exModalState = {
      taskId: list.includes(taskId) ? taskId : list[0],
      taskIds: list,
      minimized: false,
      audioOpen: false
    };
    ui.fabOpen = null;
    renderFabStack();
    renderExerciseModal();
  }

  function renderExerciseModal() {
    const modal = document.getElementById("alExerciseModal");
    const minBar = document.getElementById("alMinExBar");
    if (!modal || !minBar) return;

    // A closed dialog must not keep its copy of the exercise: goToTask would find that one instead of the page.
    if (!exModalState) {
      modal.classList.add("hidden");
      modal.innerHTML = "";
      minBar.classList.add("hidden");
      return;
    }

    const t = DATA.tasksById[exModalState.taskId];
    if (!t) return;
    const idx = exModalState.taskIds.indexOf(t.id);
    const total = exModalState.taskIds.length;

    if (exModalState.minimized) {
      modal.classList.add("hidden");
      modal.innerHTML = "";
      minBar.classList.remove("hidden");
      minBar.innerHTML = `
        <span>${ico("checkSquare", 14)} ${escapeHtml(t.badge.replace(/\s*·.*$/, ""))} · ${escapeHtml(t.title)}</span>
        <button type="button" class="al-ad-btn" id="alRestoreExBtn">Öffnen</button>
        <button type="button" class="al-ad-btn" id="alCloseMinExBtn">${ico("x", 12)}</button>
      `;
      minBar.querySelector("#alRestoreExBtn").addEventListener("click", () => { exModalState.minimized = false; renderExerciseModal(); });
      minBar.querySelector("#alCloseMinExBtn").addEventListener("click", () => { exModalState = null; renderExerciseModal(); renderAll(); });
      return;
    }

    minBar.classList.add("hidden");
    modal.classList.remove("hidden");

    const taskAudios = [];
    if (t.audioId) taskAudios.push(t.audioId);
    if (t.audioId2) taskAudios.push(t.audioId2);
    (t.audioIds || []).forEach(a => taskAudios.push(a));
    const uniqAudios = Array.from(new Set(taskAudios));

    const chk = state.checked[t.id];
    const isFlag = Boolean(state.flagged[t.id]);
    const isHw = Boolean(state.homework[t.id]);
    const isExBm = window.BookStudioAddons?.isBookmarked(`task:${t.id}`);
    const triesUsed = triesMap[t.id] || 0;
    const triesLeft = Math.max(0, 3 - triesUsed);
    const isSolved = Boolean(chk && chk.solved);
    const solLocked = Boolean(ui.strictTries && !isSolved && triesLeft > 0);
    const solOpen = Boolean(state.shownSol[t.id]) && !solLocked;
    const innerHtml = renderTaskHtml(t, { mode: "cutout", pageNum: t.bookPage });

    let embAudioHtml = "";
    if (exModalState.audioOpen && uniqAudios.length) {
      const curAid = (audioState.activeId && uniqAudios.includes(audioState.activeId)) ? audioState.activeId : uniqAudios[0];
      const curTrack = DATA.audioTracks[curAid];
      const playing = audioState.activeId === curAid && !audioState.el.paused;
      embAudioHtml = `
        <div id="alExAudioBox" style="margin-top:10px;border:1px solid var(--shell-border);border-radius:8px;padding:10px 12px;background:var(--shell-surface-alt);">
          <div style="display:flex;gap:5px;flex-wrap:wrap;margin-bottom:8px;">
            ${uniqAudios.map(aid => {
              const tr = DATA.audioTracks[aid];
              return `<button type="button" class="al-ad-btn" style="${aid === curAid ? "background:var(--primary-soft);border-color:var(--al-teal);color:var(--primary-dark);" : ""}" data-ex-play="${escapeHtml(aid)}">${escapeHtml(tr.code)}</button>`;
            }).join("")}
          </div>
          <div class="al-ad-bar">
            <button type="button" class="al-play-circle" style="width:36px;height:36px;" data-ex-play-toggle="${escapeHtml(curAid)}">${playing ? ico("pause", 14) : ico("play", 14)}</button>
            <button type="button" class="al-ad-btn" data-fad-act="rew">-10s</button>
            <button type="button" class="al-ad-btn" data-fad-act="fwd">+10s</button>
            <input type="range" class="al-ad-seek" min="0" max="100" step="0.5" value="0" />
            <span class="al-ad-time">0:00 / --:--</span>
            <span style="font-size:11.5px;color:var(--shell-muted);">${escapeHtml(curTrack.title)}</span>
          </div>
        </div>`;
    }

    modal.innerHTML = `
      <div class="al-ex-dialog">
        <div class="al-ex-head">
          <div class="al-ex-stepper">
            <button type="button" class="al-tb-icon-btn" id="alExPrev" ${idx <= 0 ? "disabled" : ""} title="Vorherige Übung">${ico("chevL", 16)}</button>
            <span>${idx + 1} von ${total}</span>
            <button type="button" class="al-tb-icon-btn" id="alExNext" ${idx >= total - 1 ? "disabled" : ""} title="Nächste Übung">${ico("chevR", 16)}</button>
          </div>
          <div style="display:flex;align-items:center;gap:6px;">
            <button type="button" class="al-ad-btn" id="alExMinBtn" title="Minimieren">${ico("min", 13)} Minimieren</button>
            <button type="button" class="al-tb-icon-btn ${isExBm ? "active" : ""}" id="alExBmBtn" title="Lesezeichen">${isExBm ? "★" : "☆"}</button>
            <button type="button" class="al-tb-icon-btn" id="alExListBtn" data-open-list-pop="ex" title="In Lernliste speichern">${ico("list", 15)}</button>
            <button type="button" class="al-tb-icon-btn ${isFlag ? "active" : ""}" id="alExFlagBtn" title="Markieren">${ico("flag", 15)}</button>
            <button type="button" class="al-tb-icon-btn ${isHw ? "active" : ""}" id="alExHwBtn" title="Hausaufgabe">${ico("bookmark", 15)}</button>
            <button type="button" class="al-tb-icon-btn" id="alExCloseBtn" title="Schließen">${ico("x", 16)}</button>
          </div>
        </div>
        <div class="al-ex-body">
          <div class="al-ex-prompt">
            <div class="al-ex-eyebrow">${escapeHtml(t.badge.replace(/\s*·.*$/, ""))} | ${unitLabel} · ${t.source === "ÜB" ? "Übungsbuch" : "Kursbuch"} S. ${t.bookPage}</div>
            <h2 class="al-ex-title" id="alExTitle">${escapeHtml(t.title)}</h2>
            ${tutorButton(t.id)}
            ${uniqAudios.length ? `<button type="button" class="al-ex-inline-audio" id="alExAudioTrig" title="Audio abspielen">${ico("audio", 18)}</button>` : ""}
            ${embAudioHtml}
          </div>
          <div class="al-ex-answer-zone ${solLocked ? "is-tries-locked" : ""}" id="alExAnswerZone">
            ${innerHtml}
            ${solOpen && t.solutionText ? `<div class="kp-sol-drawer" style="margin-top:10px;"><strong>Lösung:</strong> ${escapeHtml(t.solutionText)}</div>` : ""}
          </div>
        </div>
        <div class="al-ex-footer">
          <div style="display:flex;gap:8px;align-items:center;flex-wrap:wrap;">
            <button type="button" class="al-ad-btn" id="alExSolBtn" ${solLocked ? `disabled title="Lösung wird nach 3 Versuchen freigeschaltet"` : ""}>${ico("bulb", 13)} ${solOpen ? "Lösung ausblenden" : "Lösung"}</button>
            <button type="button" class="al-ad-btn" id="alExResetBtn">${ico("rotate", 13)} Zurücksetzen</button>
            ${window.TeacherNotes && window.TeacherNotes.count(t.id) ? `<button type="button" class="al-ad-btn tn-btn" data-tnotes-task="${escapeHtml(t.id)}">Notizen · ${window.TeacherNotes.count(t.id)}</button>` : ""}
            <button type="button" class="al-ad-btn ${ui.strictTries ? "is-active-chip" : ""}" id="alExStrictToggle" title="3-Versuche-Modus umschalten">3-Versuche: ${ui.strictTries ? "An" : "Aus"}</button>
            ${chk ? `<span class="kp-score-pill ${chk.solved ? "ok" : "partial"}">${t.type === "writing" ? (chk.solved ? "✓ Erledigt" : "Min. 15 Zeichen") : `${chk.right} / ${chk.total} richtig`}</span>` : ""}
            ${ruleButton(t, "al-ad-btn")}
          </div>
          <div style="display:flex;flex-direction:column;align-items:flex-end;">
            <button type="button" class="al-btn-teal" id="alExCheckBtn">${ico("check", 14)} Prüfen</button>
            ${ui.strictTries ? `<span class="al-tries-hint" id="alExTriesHint">${isSolved ? "✓ Gelöst" : (triesLeft > 0 ? `${triesLeft} ${triesLeft === 1 ? "Versuch" : "Versuche"} übrig` : "Lösung freigeschaltet")}</span>` : ""}
          </div>
        </div>
      </div>
    `;

    const az = modal.querySelector("#alExAnswerZone");
    if (ui.showLetterHints && az && Array.isArray(t.items)) {
      az.querySelectorAll("input.kp-blank[data-task-input]").forEach(inp => {
        if (inp.classList.contains("tiny")) return;
        const iIdx = Number(inp.getAttribute("data-item-idx"));
        const item = t.items[iIdx];
        if (!item || !item.ans) return;
        const primary = String(Array.isArray(item.ans) ? item.ans[0] : item.ans).split("/")[0].trim();
        const letters = primary.replace(/[^a-zA-ZäöüÄÖÜß]/g, "").length;
        if (letters >= 2) {
          const hint = document.createElement("span");
          hint.className = "kp-len-hint";
          hint.textContent = `(${letters} Buchst.)`;
          inp.insertAdjacentElement("afterend", hint);
        }
      });
    }
    bindInteractiveHandlers(az);

    modal.querySelector(".al-ex-footer [data-open-grammar]")?.addEventListener("click", () => openGrammarDrawer(t.grammarId, t.id));
    modal.querySelector("#alExCloseBtn").addEventListener("click", () => { exModalState = null; renderExerciseModal(); renderAll(); });
    modal.querySelector("#alExMinBtn").addEventListener("click", () => { exModalState.minimized = true; renderExerciseModal(); });
    modal.querySelector("#alExBmBtn")?.addEventListener("click", () => {
      window.BookStudioAddons?.toggleBookmark({
        key: `task:${t.id}`, type: "task", taskId: t.id,
        src: t.source === "ÜB" ? "UB" : "KB", page: t.bookPage,
        title: `${t.badge.replace(/\s*·.*$/, "")} · ${t.title}`,
        sub: `${t.source} S. ${t.bookPage}`
      });
    });
    modal.querySelector("#alExListBtn")?.addEventListener("click", (e) => {
      e.stopPropagation();
      window.BookStudioAddons?.openListPopover(e.currentTarget, {
        key: `task:${t.id}`, type: "task", taskId: t.id,
        src: t.source === "ÜB" ? "UB" : "KB", page: t.bookPage,
        title: `${t.badge.replace(/\s*·.*$/, "")} · ${t.title}`,
        sub: `${t.source} S. ${t.bookPage}`
      });
    });
    modal.querySelector("#alExPrev").addEventListener("click", () => {
      if (idx > 0) { exModalState.taskId = exModalState.taskIds[idx - 1]; exModalState.audioOpen = false; renderExerciseModal(); }
    });
    modal.querySelector("#alExNext").addEventListener("click", () => {
      if (idx < total - 1) { exModalState.taskId = exModalState.taskIds[idx + 1]; exModalState.audioOpen = false; renderExerciseModal(); }
    });
    modal.querySelector("#alExCheckBtn").addEventListener("click", () => {
      const res = evaluateTask(t);
      state.checked[t.id] = res;
      if (ui.strictTries && !res.solved) {
        triesMap[t.id] = (triesMap[t.id] || 0) + 1;
        saveTries();
        if (triesMap[t.id] >= 3) {
          state.shownSol[t.id] = true;
          window.BookStudioAddons?.showToast("3 Versuche erreicht — Lösung freigeschaltet");
        }
      }
      saveState();
      renderExerciseModal();
      updateProgressPill();
    });
    modal.querySelector("#alExStrictToggle")?.addEventListener("click", () => {
      ui.strictTries = !ui.strictTries;
      saveUi();
      renderExerciseModal();
    });
    modal.querySelector("#alExSolBtn").addEventListener("click", () => {
      if (solLocked) return;
      state.shownSol[t.id] = !state.shownSol[t.id];
      saveState();
      renderExerciseModal();
    });
    modal.querySelector("#alExResetBtn").addEventListener("click", () => {
      delete state.answers[t.id];
      delete state.checked[t.id];
      delete state.shownSol[t.id];
      delete triesMap[t.id];
      saveTries();
      saveState();
      renderExerciseModal();
      updateProgressPill();
    });
    modal.querySelector("#alExFlagBtn").addEventListener("click", () => {
      if (state.flagged[t.id]) delete state.flagged[t.id]; else state.flagged[t.id] = true;
      saveState();
      renderExerciseModal();
    });
    modal.querySelector("#alExHwBtn").addEventListener("click", () => {
      if (state.homework[t.id]) delete state.homework[t.id]; else state.homework[t.id] = true;
      saveState();
      renderExerciseModal();
    });
    modal.querySelector("#alExAudioTrig")?.addEventListener("click", () => {
      exModalState.audioOpen = !exModalState.audioOpen;
      if (exModalState.audioOpen && !audioState.activeId) {
        playTrackGroup(uniqAudios, uniqAudios[0]);
      } else {
        renderExerciseModal();
      }
    });
    modal.querySelectorAll("[data-ex-play]").forEach(b => {
      b.addEventListener("click", () => playTrackGroup(uniqAudios, b.getAttribute("data-ex-play")));
    });
    modal.querySelectorAll("[data-ex-play-toggle]").forEach(b => {
      b.addEventListener("click", () => playTrackGroup(uniqAudios, b.getAttribute("data-ex-play-toggle")));
    });
    modal.querySelectorAll("[data-fad-act]").forEach(b => {
      b.addEventListener("click", () => {
        const a = b.getAttribute("data-fad-act");
        audioState.segmentEnd = null;
        audioState.activeLineIdx = -1;
        clearSegmentTimer();
        if (a === "rew") seekAudioTo((audioState.el.currentTime || 0) - 10);
        if (a === "fwd") seekAudioTo((audioState.el.currentTime || 0) + 10);
      });
    });
    modal.querySelector(".al-ad-seek")?.addEventListener("input", (e) => {
      audioState.segmentEnd = null;
      audioState.activeLineIdx = -1;
      clearSegmentTimer();
      if (audioState.el.duration > 0) seekAudioTo((Number(e.target.value) / 100) * audioState.el.duration);
    });
    updateAudioDockTime();
  }

  function cutoutCardHtml(t) {
    const inner = renderTaskHtml(t, { mode: "cutout", pageNum: t.bookPage });
    const srcCls = t.source === "ÜB" ? "ub" : "kb";
    const srcName = t.source === "ÜB" ? "Übungsbuch" : "Kursbuch";
    const isSolved = Boolean(state.checked[t.id]?.solved);
    return `
            <article class="bk-cutout-card is-${srcCls} ${isSolved ? "is-solved" : ""}" id="cutout-${escapeHtml(t.id)}">
              <div class="bk-cutout-ribbon">
                <span class="bk-src-tag ${srcCls}">${srcName} · S. ${t.bookPage || "?"} · ${escapeHtml(t.badge)}</span>
                <button type="button" class="bk-jump-page-btn" data-jump-book="${t.source === "ÜB" ? "UB" : "KB"}" data-jump-p="${t.bookPage}">Im Buch öffnen →</button>
              </div>
              ${inner}
            </article>`;
  }

  // Lesemodus: the visible page's tasks reflow at natural size. The drawing layer is not mounted here,
  // so drawings/notes keep their exact place on the fixed 760px book page and reappear in the book view.
  function renderReadMode(ws) {
    const visible = getVisiblePagesMeta();
    const pagesLbl = visible.map(m => m.page).join("–");
    const srcName = ui.sourceMode === "UB" ? "Übungsbuch" : "Kursbuch";
    const tasks = visible.flatMap(m => m.tasks || []).map(id => DATA.tasksById[id]).filter(Boolean);
    const cards = tasks.map(cutoutCardHtml);
    if (!cards.length) cards.push(`<div class="bk-cutout-card al-read-empty">Auf dieser Seite gibt es keine Aufgaben. <button type="button" class="al-read-exit-btn" data-read-toggle>Buchseite anzeigen</button></div>`);
    const slim = (ui.readHintSeen || 0) >= 2;
    if (!slim && !renderReadMode._counted) { ui.readHintSeen = (ui.readHintSeen || 0) + 1; renderReadMode._counted = true; saveUi(); }
    ws.innerHTML = `
      <div class="v2-combined-wrap is-read-mode">
        <div class="al-read-head ${slim ? "is-slim" : ""}">
          <div>
            <div class="al-read-title">Lesemodus · ${srcName} S. ${escapeHtml(pagesLbl)}</div>
            <div class="al-read-sub">Aufgaben in normaler Größe. Zeichnen ist hier aus – deine Zeichnungen bleiben auf der Buchseite gespeichert.</div>
          </div>
          <button type="button" class="al-read-exit-btn" data-read-toggle>${ico("book", 15)} Buchseite</button>
        </div>
        ${cards.join("")}
      </div>
      ${pageEndNavHtml()}`;
    bindInteractiveHandlers(ws);
    applySearchHighlights(ws, searchHighlightQuery);
    updateTaskBar();
  }

  // Lesemodus (task cards) is a phone view only: on laptop/tablet the book page itself is big enough,
  // and the cards only repeated it in a worse layout. The saved choice is kept for the phone.
  const READ_MAX_W = 640;
  const readModeAllowed = () => window.innerWidth <= READ_MAX_W;
  const readOn = () => Boolean(ui.readMode) && readModeAllowed() && ui.sourceMode !== "ALL";

  function setReadMode(on) {
    ui.readMode = Boolean(on);
    ui.readModeUserSet = true;
    if (ui.readMode && window.BookAnnotations && window.BookAnnotations.getTool() !== "cursor") window.BookAnnotations.setTool("cursor");
    saveUi();
    const tid = taskBarState.current;
    renderAll();
    if (tid) requestAnimationFrame(() => requestAnimationFrame(() => scrollToTask(tid, false)));
    else scrollCanvasTop();
  }

  function renderWorkspace() {
    const ws = document.getElementById("v2Workspace");
    if (!ws) return;
    document.body.classList.toggle("read-mode", readOn());
    if (readOn()) {
      renderReadMode(ws);
      return;
    }
    if (ui.sourceMode !== "ALL") {
      const pages = getPagesList();
      const cur = getCurrentPageNum();
      const renderer = ui.sourceMode === "UB" ? renderUbPageHtml : renderKbPageHtml;
      const layout = resolveBookLayout();
      if (layout === "spread") {
        const spreads = getSpreads();
        const sp = spreads.find(s => s.some(m => m.page === cur)) || spreads[0];
        ws.innerHTML = `
          <div class="bk-scale-outer" id="bkScaleOuter">
            <div class="bk-scale-inner" id="bkScaleInner">
              <div class="bk-spread">${sp.map(m => renderer(m)).join("")}</div>
            </div>
          </div>`;
      } else {
        const meta = pages.find(m => m.page === cur) || pages[0];
        ws.innerHTML = `
          <div class="bk-scale-outer" id="bkScaleOuter">
            <div class="bk-scale-inner" id="bkScaleInner">
              <div class="bk-single-wrap">${renderer(meta)}</div>
            </div>
          </div>`;
      }
      ws.insertAdjacentHTML("beforeend", pageEndNavHtml());
      bindInteractiveHandlers(ws);
      if (window.BookAnnotations) window.BookAnnotations.mountPages(ws);
      applySearchHighlights(ws, searchHighlightQuery);
      requestAnimationFrame(() => { applyScale(); updateTaskBar(); fitRuleStrips(ws); });
    } else {
      const cards = [];
      DATA.modules.forEach(mod => {
        if (ui.activeMod !== "ALL" && mod.id !== ui.activeMod) return;
        const modTasks = mod.tasks.filter(t => {
          if (ui.listFilter === "FLAG" && !state.flagged[t.id]) return false;
          if (ui.listFilter === "HW" && !state.homework[t.id]) return false;
          return true;
        });
        if (!modTasks.length) return;
        cards.push(`<div style="font-weight:800;font-size:15px;color:var(--primary-dark);padding:6px 4px 0;">${escapeHtml(mod.title)}</div>`);
        modTasks.forEach(t => cards.push(cutoutCardHtml(t)));
      });
      if (!cards.length) {
        cards.push(`<div class="bk-cutout-card" style="text-align:center;padding:28px;color:#64748b;">Keine Aufgaben für diesen Filter gefunden.</div>`);
      }
      ws.innerHTML = `<div class="v2-combined-wrap">${cards.join("")}</div>`;
      bindInteractiveHandlers(ws);
      applySearchHighlights(ws, searchHighlightQuery);
      updateTaskBar();
    }
  }

  // The rule button makes a strip longer. Where it would cover print, the score goes first, then the button
  // (the task bar above the page shows both), but only if that really frees the print.
  function fitRuleStrips(ws) {
    ws.querySelectorAll(".bk-page").forEach(page => {
      const strips = [...page.querySelectorAll(".k1-tools")].filter(s => s.querySelector("[data-open-grammar]"));
      if (!strips.length) return;
      const print = [...page.querySelectorAll(".k1-fx-text .k1t")].map(el => el.getBoundingClientRect());
      strips.forEach(s => {
        const covers = () => {
          const a = s.getBoundingClientRect();
          return print.some(b => a.left < b.right - 2 && b.left < a.right - 2 && a.top < b.bottom - 2 && b.top < a.bottom - 2);
        };
        if (!covers()) return;
        s.classList.add("is-tight");
        if (!covers()) return;
        s.classList.add("is-tighter");
        if (covers()) s.classList.remove("is-tight", "is-tighter");
      });
    });
  }

  function renderAll() {
    document.body.classList.toggle("show-arabic", Boolean(ui.showArabic));
    renderHeaderState();
    updateProgressPill();
    renderSidebar();
    renderToolbar();
    renderFabStack();
    renderWorkspace();
    if (exModalState && !exModalState.minimized) renderExerciseModal();
    syncUrlParams();
  }

  // ---------------- Event Binding inside Rendered Book/Cutout ----------------
  function bindInteractiveHandlers(root) {
    root.querySelectorAll("[data-task-input]").forEach(el => {
      const tid = el.getAttribute("data-task-input");
      const idx = Number(el.getAttribute("data-item-idx"));
      const evt = el.tagName === "SELECT" ? "change" : "input";
      if (el.tagName === "INPUT") {
        el.addEventListener("focus", () => { lastFocused = { taskId: tid, el }; });
      }
      el.addEventListener(evt, () => {
        const cur = getTaskAnswerMap(tid);
        cur[idx] = el.value;
        state.answers[tid] = cur;
        saveState();
      });
    });

    root.querySelectorAll("[data-writing-task]").forEach(ta => {
      const tid = ta.getAttribute("data-writing-task");
      ta.addEventListener("input", () => {
        state.answers[tid] = ta.value;
        saveState();
      });
    });

    root.querySelectorAll("[data-lws-id]").forEach(inp => {
      const wid = inp.getAttribute("data-lws-id");
      inp.addEventListener("input", () => {
        state.lwsNotes = state.lwsNotes || {};
        state.lwsNotes[wid] = inp.value;
        saveState();
      });
    });

    root.querySelectorAll("[data-toggle-arabic]").forEach(btn => {
      btn.addEventListener("click", () => {
        ui.showArabic = !ui.showArabic;
        saveUi();
        renderAll();
      });
    });

    root.querySelectorAll("[data-choice-task]").forEach(btn => {
      btn.addEventListener("click", () => {
        const tid = btn.getAttribute("data-choice-task");
        const idx = Number(btn.getAttribute("data-item-idx"));
        const val = btn.getAttribute("data-choice-val");
        const cur = getTaskAnswerMap(tid);
        cur[idx] = val;
        state.answers[tid] = cur;
        saveState();
        if (exModalState && !exModalState.minimized && exModalState.taskId === tid) renderExerciseModal();
        else renderWorkspace();
        updateProgressPill();
      });
    });

    root.querySelectorAll("[data-wb-task]").forEach(chip => {
      chip.addEventListener("click", () => {
        const tid = chip.getAttribute("data-wb-task");
        const word = chip.getAttribute("data-wb-word");
        let target = (lastFocused.taskId === tid && lastFocused.el && document.body.contains(lastFocused.el)) ? lastFocused.el : null;
        if (!target) {
          const allInps = Array.from(root.querySelectorAll(`#ex-${tid} .kp-blank`));
          target = allInps.find(i => !i.value.trim()) || allInps[0];
        }
        if (target) {
          target.value = word;
          target.dispatchEvent(new Event("input"));
          target.focus();
          chip.classList.add("is-used");
        }
      });
    });

    // Shared task types (named inputs, odd-one words, word bank, umlaut bar, word counter)
    if (window.BookTaskTypes) window.BookTaskTypes.bind(root, { state, saveState });

    // Chapter-specific widgets (e.g. Kap. 4: KB 1c word ticks, ÜB 3a T-chart) bind their own handlers
    if (typeof PAGES.bind === "function") {
      PAGES.bind(root, {
        saveState,
        updateProgressPill,
        renderWorkspace,
        // re-render the open exercise modal (only if it shows taskId, when given) or else the book page
        rerender(taskId) {
          if (exModalState && !exModalState.minimized && (taskId == null || exModalState.taskId === taskId)) renderExerciseModal();
          else renderWorkspace();
        }
      });
    }

    root.querySelectorAll("[data-cando-id]").forEach(btn => {
      btn.addEventListener("click", () => {
        const id = btn.getAttribute("data-cando-id");
        const lv = Number(btn.getAttribute("data-cando-lv"));
        state.canDo[id] = state.canDo[id] === lv ? -1 : lv;
        saveState();
        renderWorkspace();
      });
    });

    root.querySelectorAll("[data-toggle-flip]").forEach(btn => {
      btn.addEventListener("click", () => {
        const w = btn.getAttribute("data-toggle-flip");
        const key = `${w}Flipped`; // e.g. data-toggle-flip="ub2" -> ui.ub2Flipped
        ui[key] = !ui[key];
        saveUi();
        if (exModalState && !exModalState.minimized) renderExerciseModal();
        else renderWorkspace();
      });
    });

    root.querySelectorAll("[data-check-task]").forEach(btn => {
      btn.addEventListener("click", () => {
        const tid = btn.getAttribute("data-check-task");
        const task = DATA.tasksById[tid];
        if (!task) return;
        state.checked[tid] = evaluateTask(task);
        saveState();
        renderAll();
      });
    });

    root.querySelectorAll("[data-status-task]").forEach(btn => {
      btn.addEventListener("click", e => {
        e.stopPropagation();
        const tid = btn.getAttribute("data-status-task");
        statusMenuFor = statusMenuFor === tid ? null : tid;
        if (exModalState && !exModalState.minimized) renderExerciseModal(); else renderWorkspace();
      });
    });
    root.querySelectorAll("[data-mark-task]").forEach(btn => {
      btn.addEventListener("click", e => {
        e.stopPropagation();
        manualStatus(btn.getAttribute("data-mark-task"), btn.getAttribute("data-mark"));
        statusMenuFor = null;
        saveState();
        renderAll();
      });
    });

    root.querySelectorAll("[data-sol-task]").forEach(btn => {
      btn.addEventListener("click", () => {
        const tid = btn.getAttribute("data-sol-task");
        state.shownSol[tid] = !state.shownSol[tid];
        if (state.shownSol[tid]) { redeOpenFor.delete(tid); popOpenFor.add(tid); } else popOpenFor.delete(tid);
        saveState();
        renderWorkspace();
      });
    });

    root.querySelectorAll("[data-reset-task]").forEach(btn => {
      btn.addEventListener("click", () => {
        const tid = btn.getAttribute("data-reset-task");
        delete state.answers[tid];
        delete state.checked[tid];
        delete state.shownSol[tid];
        saveState();
        renderAll();
      });
    });

    root.querySelectorAll("[data-flag-task]").forEach(btn => {
      btn.addEventListener("click", () => {
        const tid = btn.getAttribute("data-flag-task");
        if (state.flagged[tid]) delete state.flagged[tid];
        else state.flagged[tid] = true;
        saveState();
        renderAll();
      });
    });

    root.querySelectorAll("[data-hw-task]").forEach(btn => {
      btn.addEventListener("click", () => {
        const tid = btn.getAttribute("data-hw-task");
        if (state.homework[tid]) delete state.homework[tid];
        else state.homework[tid] = true;
        saveState();
        renderAll();
      });
    });

    root.querySelectorAll("[data-play-tracks]").forEach(btn => {
      btn.addEventListener("click", () => {
        const ids = btn.getAttribute("data-play-tracks").split(",").filter(Boolean);
        playTrackGroup(ids);
      });
    });

    root.querySelectorAll("[data-open-video]").forEach(btn => {
      btn.addEventListener("click", () => openVideoDrawer(btn.getAttribute("data-open-video")));
    });

    root.querySelectorAll("[data-open-online]").forEach(btn => {
      btn.addEventListener("click", () => {
        window.BookStudioAddons?.openOnlineExercise(btn.getAttribute("data-open-online"));
      });
    });

    root.querySelectorAll("[data-open-grammar]").forEach(btn => {
      btn.addEventListener("click", () => openGrammarDrawer(btn.getAttribute("data-open-grammar"), btn.closest("[data-ex-id]")?.getAttribute("data-ex-id") || btn.getAttribute("data-rule-from")));
    });

    root.querySelectorAll("[data-open-rede]").forEach(btn => {
      btn.addEventListener("click", () => openRedemittelDrawer(btn.getAttribute("data-open-rede")));
    });

    root.querySelectorAll("[data-speak-text]").forEach(el => {
      el.addEventListener("click", () => speakText(el.getAttribute("data-speak-text")));
    });

    root.querySelectorAll("[data-jump-book]").forEach(btn => {
      btn.addEventListener("click", () => {
        ui.sourceMode = btn.getAttribute("data-jump-book");
        ui.readMode = false;
        setCurrentPageNum(Number(btn.getAttribute("data-jump-p")));
        renderAll();
      });
    });

    root.querySelectorAll(".zoomable-img").forEach(img => {
      img.addEventListener("click", () => {
        if (window.BookAnnotations && window.BookAnnotations.getTool() !== "cursor") return;
        document.getElementById("lightboxImg").src = img.src;
        document.getElementById("lightboxCap").textContent = img.alt || "";
        const lb = document.getElementById("imgLightbox");
        lb.classList.add("open");
        lb.setAttribute("aria-hidden", "false");
      });
    });
  }

  // ---------------- Global Shell Event Listeners ----------------
  document.querySelectorAll("[data-src-mode]").forEach(btn => {
    btn.addEventListener("click", () => {
      ui.sourceMode = btn.getAttribute("data-src-mode");
      ui.fabOpen = null;
      ui.moreOpen = false;
      saveUi();
      renderAll();
    });
  });

  document.getElementById("alSidebarToggle")?.addEventListener("click", () => {
    ui.sidebarOpen = !ui.sidebarOpen;
    saveUi();
    renderHeaderState();
    setTimeout(applyScale, 210);
  });

  document.getElementById("alRightToggle")?.addEventListener("click", () => {
    ui.rightRailOpen = false;
    saveUi();
    renderHeaderState();
    setTimeout(applyScale, 210);
  });

  document.getElementById("alRightReopen")?.addEventListener("click", () => {
    ui.rightRailOpen = true;
    saveUi();
    renderHeaderState();
    setTimeout(applyScale, 210);
  });

  document.querySelectorAll("[data-sb-tab]").forEach(tab => {
    tab.addEventListener("click", () => {
      ui.sidebarTab = tab.getAttribute("data-sb-tab");
      saveUi();
      renderHeaderState();
      renderSidebar();
    });
  });

  document.getElementById("alOpenProgressBtn")?.addEventListener("click", () => {
    window.BookStudioAddons?.openProgressModal();
  });

  document.querySelectorAll("[data-rail-act]").forEach(btn => {
    btn.addEventListener("click", () => {
      const act = btn.getAttribute("data-rail-act");
      if (act === "search") {
        ui.condBar = ui.condBar === "search" ? null : "search";
        saveUi();
        renderToolbar();
      } else if (ui.sidebarOpen && ui.sidebarTab === act) {
        // Tapping the active rail icon again closes the sidebar.
        closeSidebar();
      } else {
        ui.sidebarOpen = true;
        ui.sidebarTab = act;
        saveUi();
        renderHeaderState();
        renderSidebar();
        setTimeout(applyScale, 210);
      }
      renderHeaderState();
    });
  });

  // ---- Sidebar closing: ✕ button, tap outside (overlay mode), swipe left, Esc ----
  const sidebarIsOverlay = () => window.matchMedia("(max-width: 900px)").matches;
  function closeSidebar() {
    if (!ui.sidebarOpen) return;
    ui.sidebarOpen = false;
    saveUi();
    renderHeaderState();
    setTimeout(applyScale, 210);
  }
  {
    const backdrop = document.createElement("div");
    backdrop.className = "al-sb-backdrop";
    backdrop.id = "alSbBackdrop";
    backdrop.setAttribute("aria-hidden", "true");
    document.querySelector(".al-sidebar-wrap")?.prepend(backdrop);
    backdrop.addEventListener("click", closeSidebar);
    document.getElementById("alSbCloseBtn")?.addEventListener("click", closeSidebar);
    const sbEl = document.getElementById("alSidebar");
    let sbTouch = null;
    sbEl?.addEventListener("touchstart", (e) => {
      sbTouch = e.touches.length === 1 ? { x: e.touches[0].clientX, y: e.touches[0].clientY, ts: Date.now() } : null;
    }, { passive: true });
    sbEl?.addEventListener("touchend", (e) => {
      if (!sbTouch || e.changedTouches.length !== 1) return;
      const dx = e.changedTouches[0].clientX - sbTouch.x;
      const dy = e.changedTouches[0].clientY - sbTouch.y;
      const dt = Date.now() - sbTouch.ts;
      sbTouch = null;
      if (dx < -60 && Math.abs(dy) < Math.abs(dx) * 0.6 && dt < 700) closeSidebar();
    }, { passive: true });
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && ui.sidebarOpen && sidebarIsOverlay()) closeSidebar();
    });
  }

  document.getElementById("alSidebarBody")?.addEventListener("click", (e) => {
    const js = e.target.closest("[data-sb-jump-src]");
    if (js) {
      ui.sourceMode = js.getAttribute("data-sb-jump-src");
      if (sidebarIsOverlay()) ui.sidebarOpen = false; // page picked: get the sidebar out of the way
      setCurrentPageNum(Number(js.getAttribute("data-sb-jump-p")));
      saveUi();
      renderAll();
      return;
    }
    const sm = e.target.closest("[data-sb-mod]");
    if (sm) {
      ui.sourceMode = "ALL";
      ui.activeMod = sm.getAttribute("data-sb-mod");
      saveUi();
      renderAll();
      return;
    }
    const jt = e.target.closest("[data-sb-jump-task]");
    if (jt) {
      const t = DATA.tasksById[jt.getAttribute("data-sb-jump-task")];
      if (!t) return;
      ui.sourceMode = t.source === "ÜB" ? "UB" : "KB";
      setCurrentPageNum(t.bookPage);
      saveUi();
      renderAll();
      setTimeout(() => openExerciseModal(t.id), 40);
      return;
    }
    const fs = e.target.closest("[data-sb-fstatus]");
    if (fs) {
      ui.filterStatus = fs.getAttribute("data-sb-fstatus");
      saveUi();
      renderSidebar();
      return;
    }
    const pt = e.target.closest("[data-play-tracks]");
    if (pt) {
      playTrackGroup(pt.getAttribute("data-play-tracks").split(","));
      return;
    }
    const ov = e.target.closest("[data-open-video]");
    if (ov) { openVideoDrawer(ov.getAttribute("data-open-video")); return; }
    const oe = e.target.closest("[data-open-ex-modal]");
    if (oe) { openExerciseModal(oe.getAttribute("data-open-ex-modal")); return; }
    const og = e.target.closest("[data-open-grammar]");
    if (og) { openGrammarDrawer(og.getAttribute("data-open-grammar")); return; }
    const or = e.target.closest("[data-open-rede]");
    if (or) { openRedemittelDrawer(or.getAttribute("data-open-rede")); return; }
    const ovoc = e.target.closest("[data-open-vocab]");
    if (ovoc && window.BookStudioAddons) {
      const scope = ovoc.getAttribute("data-open-vocab");
      const vis = getVisiblePagesMeta();
      const words = scope === "page" ? getVocabForPages(vis) : DATA.vocabData;
      const lbl = scope === "page" ? `Seite ${vis.map(m => m.page).join("–")} (${words.length} Wörter)` : `${unitLabel} (${DATA.vocabData.length} Wörter)`;
      window.BookStudioAddons.openVocabModal(words, lbl);
      return;
    }
    const ovoct = e.target.closest("[data-open-vocab-tab]");
    if (ovoct && window.BookStudioAddons) {
      window.BookStudioAddons.openVocabTab(ovoct.getAttribute("data-open-vocab-tab"));
      return;
    }
    const ogen = e.target.closest("[data-open-gen]");
    if (ogen && window.BookStudioAddons) {
      window.BookStudioAddons.openGeneralModal(ogen.getAttribute("data-open-gen"));
      return;
    }
    const oou = e.target.closest("[data-open-online]");
    if (oou && window.BookStudioAddons) {
      window.BookStudioAddons.openOnlineExercise(oou.getAttribute("data-open-online"));
    }
  });

  document.getElementById("alSidebarBody")?.addEventListener("change", (e) => {
    if (e.target.name === "alMediaScope") {
      ui.mediaScope = e.target.value;
      saveUi();
      renderSidebar();
    }
  });
  document.getElementById("alSidebarBody")?.addEventListener("input", (e) => {
    if (e.target.id === "alFilterSearch") {
      ui.filterSearch = e.target.value;
      renderSidebar();
      const inp = document.getElementById("alFilterSearch");
      if (inp) { inp.focus(); inp.setSelectionRange(inp.value.length, inp.value.length); }
    }
  });

  const zoomStep = (delta) => {
    const cur = ui.zoomMode === "fit" ? 1 : Number(ui.zoomMode);
    ui.zoomMode = Math.max(0.65, Math.min(1.5, Math.round((cur + delta) * 100) / 100));
    saveUi();
    renderToolbar();
    applyScale();
  };

  document.getElementById("toggleToolsBtn")?.addEventListener("click", () => {
    ui.showTools = !ui.showTools;
    saveUi();
    renderHeaderState();
  });

  document.getElementById("themeToggleBtn")?.addEventListener("click", () => {
    state.theme = state.theme === "dark" ? "light" : "dark";
    saveState();
    renderHeaderState();
  });

  // White Document Toolbar Delegation
  document.getElementById("alDocToolbar")?.addEventListener("click", (e) => {
    if (e.target.closest("#zoomOutBtn")) { zoomStep(-0.15); return; }
    if (e.target.closest("#zoomInBtn")) { zoomStep(0.15); return; }
    if (e.target.closest("#alMoreBtn")) {
      e.stopPropagation();
      ui.moreOpen = !ui.moreOpen;
      renderToolbar();
      return;
    }
    if (e.target.closest("#alFullscreenBtn")) {
      if (!document.fullscreenElement) document.documentElement.requestFullscreen?.().catch(() => {});
      else document.exitFullscreen?.().catch(() => {});
      return;
    }
    const ct = e.target.closest("[data-cond-toggle]");
    if (ct) {
      const m = ct.getAttribute("data-cond-toggle");
      ui.condBar = (m === "close" || ui.condBar === m) ? null : m;
      saveUi();
      renderToolbar();
      return;
    }
    const sp = e.target.closest("[data-step-page]");
    if (sp) {
      const delta = Number(sp.getAttribute("data-step-page"));
      const pages = getPagesList();
      const cur = getCurrentPageNum();
      const step = resolveBookLayout() === "spread" ? 2 : 1;
      const idx = Math.max(0, pages.findIndex(m => m.page === cur));
      const nextIdx = Math.max(0, Math.min(pages.length - 1, idx + delta * step));
      setCurrentPageNum(pages[nextIdx].page);
      ui.fabOpen = null;
      renderAll();
      return;
    }
    const pa = e.target.closest("[data-page-act]");
    if (pa) {
      const act = pa.getAttribute("data-page-act");
      const visible = getVisiblePagesMeta();
      const tids = visible.flatMap(m => m.tasks);
      ui.moreOpen = false;
      if (act === "check") {
        tids.forEach(id => { if (DATA.tasksById[id]) state.checked[id] = evaluateTask(DATA.tasksById[id]); });
        saveState(); renderAll();
      } else if (act === "sol") {
        const allShown = tids.every(id => state.shownSol[id]);
        tids.forEach(id => { state.shownSol[id] = !allShown; });
        saveState(); renderAll();
      } else if (act === "reset") {
        tids.forEach(id => { delete state.answers[id]; delete state.checked[id]; delete state.shownSol[id]; });
        saveState(); renderAll();
      } else if (act === "clearAnnots" && window.BookAnnotations) {
        const ws = document.getElementById("v2Workspace");
        visible.forEach(m => window.BookAnnotations.clearPage(`${ui.sourceMode}_${m.page}`, ws));
        renderToolbar();
      }
      return;
    }
    const mf = e.target.closest("[data-mod-filter]");
    if (mf) { ui.activeMod = mf.getAttribute("data-mod-filter"); saveUi(); renderAll(); return; }
    const lf = e.target.closest("[data-list-filter]");
    if (lf) { const v = lf.getAttribute("data-list-filter"); ui.listFilter = ui.listFilter === v ? "ALL" : v; saveUi(); renderAll(); return; }
    const og = e.target.closest("[data-open-grammar]");
    if (og) { ui.moreOpen = false; renderToolbar(); openGrammarDrawer(og.getAttribute("data-open-grammar")); return; }
    const or = e.target.closest("[data-open-rede]");
    if (or) { ui.moreOpen = false; renderToolbar(); openRedemittelDrawer(or.getAttribute("data-open-rede")); return; }
    const bm = e.target.closest("[data-bm-page]");
    if (bm && window.BookStudioAddons) {
      e.stopPropagation();
      const cur = getCurrentPageNum();
      const src = ui.sourceMode === "UB" ? "UB" : "KB";
      const meta = getPagesList().find(m => m.page === cur);
      ui.moreOpen = false;
      window.BookStudioAddons.toggleBookmark({
        key: `page:${src}:${cur}`, type: "page", src, page: cur,
        title: `${src === "UB" ? "Übungsbuch" : "Kursbuch"} · S. ${cur}`,
        sub: meta?.topic || `${unitLabel}`
      });
      return;
    }
    const lp = e.target.closest("[data-open-list-pop='page']");
    if (lp && window.BookStudioAddons) {
      e.stopPropagation();
      const cur = getCurrentPageNum();
      const src = ui.sourceMode === "UB" ? "UB" : "KB";
      const meta = getPagesList().find(m => m.page === cur);
      ui.moreOpen = false;
      renderToolbar();
      window.BookStudioAddons.openListPopover(document.getElementById("alMoreBtn"), {
        key: `page:${src}:${cur}`, type: "page", src, page: cur,
        title: `${src === "UB" ? "Übungsbuch" : "Kursbuch"} · S. ${cur}`,
        sub: meta?.topic || `${unitLabel}`
      });
      return;
    }
    const ma = e.target.closest("[data-more-act]");
    if (ma) {
      e.stopPropagation();
      const act = ma.getAttribute("data-more-act");
      ui.moreOpen = false;
      renderToolbar();
      if (act === "copyLink") window.BookStudioAddons?.copyDeepLink();
      else if (act === "print") setTimeout(() => window.print(), 60);
      else if (act === "offline") window.BookStudioAddons?.cacheOfflineNow();
    }
  });

  document.getElementById("alDocToolbar")?.addEventListener("change", (e) => {
    if (e.target.id === "alPageInput") {
      const pages = getPagesList();
      const val = Number(e.target.value);
      const found = pages.find(m => m.page === val);
      if (found) { setCurrentPageNum(found.page); renderAll(); }
    } else if (e.target.id === "alZoomSelect") {
      const v = e.target.value;
      ui.zoomMode = v === "fit" ? "fit" : Number(v);
      saveUi();
      applyScale();
    }
  });

  // Conditional Subbar Delegation (Search, View Radios & Annotation Versions)
  document.getElementById("alCondSubbar")?.addEventListener("click", (e) => {
    if (e.target.closest("[data-cond-toggle='close']")) {
      ui.condBar = null; saveUi(); renderToolbar();
      return;
    }
    if (e.target.closest("#alVersionSaveBtn") && window.BookAnnotations) {
      e.stopPropagation();
      window.BookAnnotations.saveCurrentVersion();
      window.BookStudioAddons?.showToast("Notiz-Version gespeichert ✓");
      renderToolbar();
      return;
    }
    if (e.target.closest("#alVersionCreateBtn") && window.BookAnnotations) {
      e.stopPropagation();
      const inp = document.getElementById("alNewVerNameInp");
      const name = (inp?.value || "").trim();
      window.BookAnnotations.createVersion(name, true, document.getElementById("v2Workspace"));
      window.BookStudioAddons?.showToast("Neue Version erstellt ✓");
      renderToolbar();
      return;
    }
    if (e.target.closest("#alVersionDelBtn") && window.BookAnnotations) {
      e.stopPropagation();
      const act = window.BookAnnotations.getActiveVersion();
      if (act && window.BookAnnotations.deleteVersion(act.id, document.getElementById("v2Workspace"))) {
        window.BookStudioAddons?.showToast("Version gelöscht");
        renderToolbar();
      }
      return;
    }
    let hit = e.target.closest("[data-search-tid]");
    if (hit) {
      const t = DATA.tasksById[hit.getAttribute("data-search-tid")];
      const inpVal = (document.getElementById("v2SearchInput")?.value || "").trim();
      searchHighlightQuery = inpVal.length >= 2 ? inpVal : "";
      ui.condBar = null; saveUi();
      if (!t) return;
      if (ui.sourceMode !== "ALL") {
        ui.sourceMode = t.source === "ÜB" ? "UB" : "KB";
        setCurrentPageNum(t.bookPage);
      } else {
        ui.activeMod = "ALL"; ui.listFilter = "ALL";
      }
      renderAll();
      setTimeout(() => {
        const el = document.getElementById(`ex-${t.id}`) || document.querySelector("mark.al-search-hl");
        if (el) {
          el.scrollIntoView({ behavior: "smooth", block: "center" });
          el.classList?.add("is-highlighted");
          setTimeout(() => el.classList?.remove("is-highlighted"), 2000);
        }
      }, 60);
      return;
    }
    const svoc = e.target.closest("[data-search-voc]");
    if (svoc && window.BookStudioAddons) {
      const wid = svoc.getAttribute("data-search-voc");
      const w = DATA.vocabData.find(x => x.id === wid);
      ui.condBar = null; saveUi(); renderToolbar();
      if (w) window.BookStudioAddons.openVocabModal([w], `Suchtreffer: ${w.de}`);
      return;
    }
    const saud = e.target.closest("[data-search-aud]");
    if (saud) {
      const aid = saud.getAttribute("data-search-aud");
      ui.condBar = null; saveUi(); renderToolbar();
      playTrackGroup([aid], aid);
      return;
    }
    const svid = e.target.closest("[data-search-vid]");
    if (svid) {
      const vid = svid.getAttribute("data-search-vid");
      ui.condBar = null; saveUi(); renderToolbar();
      openVideoDrawer(vid);
      return;
    }
    const sou = e.target.closest("[data-search-ou]");
    if (sou && window.BookStudioAddons) {
      const ouid = sou.getAttribute("data-search-ou");
      ui.condBar = null; saveUi(); renderToolbar();
      window.BookStudioAddons.openOnlineExercise(ouid);
      return;
    }
    const szus = e.target.closest("[data-search-zusatz]");
    if (szus && window.BookStudioAddons) {
      ui.condBar = null; saveUi(); renderToolbar();
      window.BookStudioAddons.openGeneralModal("zusatz");
      return;
    }
  });
  let searchHighlightQuery = "";
  function clearSearchHighlights(root) {
    if (!root) return;
    root.querySelectorAll("mark.al-search-hl").forEach(m => {
      const p = m.parentNode;
      if (!p) return;
      p.replaceChild(document.createTextNode(m.textContent), m);
      p.normalize();
    });
  }
  function applySearchHighlights(root, query) {
    if (!root) return;
    clearSearchHighlights(root);
    const q = String(query || "").trim();
    if (q.length < 2) return;
    const ql = q.toLowerCase();
    const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, {
      acceptNode(node) {
        if (!node.nodeValue || !node.nodeValue.trim()) return NodeFilter.FILTER_REJECT;
        const par = node.parentElement;
        if (!par || par.closest("script, style, input, textarea, select, mark.al-search-hl, .al-annot-layer")) {
          return NodeFilter.FILTER_REJECT;
        }
        return node.nodeValue.toLowerCase().includes(ql) ? NodeFilter.FILTER_ACCEPT : NodeFilter.FILTER_REJECT;
      }
    });
    const nodes = [];
    while (walker.nextNode()) nodes.push(walker.currentNode);
    nodes.slice(0, 60).forEach(node => {
      const text = node.nodeValue;
      const idx = text.toLowerCase().indexOf(ql);
      if (idx < 0 || !node.parentNode) return;
      const frag = document.createDocumentFragment();
      if (idx > 0) frag.appendChild(document.createTextNode(text.slice(0, idx)));
      const mk = document.createElement("mark");
      mk.className = "al-search-hl";
      mk.textContent = text.slice(idx, idx + q.length);
      frag.appendChild(mk);
      if (idx + q.length < text.length) frag.appendChild(document.createTextNode(text.slice(idx + q.length)));
      node.parentNode.replaceChild(frag, node);
    });
  }
  function getTaskSearchBlob(t) {
    const parts = [t.badge, t.title, t.source, `S.${t.bookPage}`, t.instruction, t.promptText, t.solutionText];
    if (t.article) parts.push(t.article.title, (t.article.paragraphs || []).map(p => p.txt).join(" "));
    if (t.letter) parts.push(t.letter.head, t.letter.body);
    if (Array.isArray(t.items)) t.items.forEach(it => parts.push(it.q, it.label, it.pre, it.post, it.ans, it.text, (it.opts || []).join(" ")));
    if (Array.isArray(t.rows)) t.rows.forEach(r => parts.push(r.q, r.txt, r.ans));
    if (Array.isArray(t.rightCol)) t.rightCol.forEach(r => parts.push(r.txt));
    if (Array.isArray(t.sentences)) parts.push(t.sentences.join(" "));
    return parts.filter(Boolean).join(" ").toLowerCase();
  }
  document.getElementById("alCondSubbar")?.addEventListener("input", (e) => {
    if (e.target.id === "v2SearchInput") {
      const drop = document.getElementById("v2SearchDrop");
      if (!drop) return;
      const rawQ = (e.target.value || "").trim();
      const ql = rawQ.toLowerCase();
      searchHighlightQuery = ql.length >= 2 ? rawQ : "";
      if (ui.sourceMode !== "ALL") applySearchHighlights(document.getElementById("v2Workspace"), searchHighlightQuery);
      const taskHits = DATA.allTasks.filter(t => !ql || getTaskSearchBlob(t).includes(ql)).slice(0, 10);
      const vocHits = ql.length >= 2
        ? DATA.vocabData.filter(w => `${w.de} ${w.en} ${w.ar || ""} ${w.ex || ""}`.toLowerCase().includes(ql)).slice(0, 5)
        : [];
      const audHits = ql.length >= 2
        ? Object.values(DATA.audioTracks).filter(tr => `${tr.code} ${tr.title} ${(tr.transcript || []).map(l => l.txt).join(" ")}`.toLowerCase().includes(ql)).slice(0, 4)
        : [];
      const vidHits = ql.length >= 2
        ? DATA.videoScenes.filter(v => `Szene ${v.nr} ${v.title} ${(v.lines || []).map(l => l.txt).join(" ")}`.toLowerCase().includes(ql)).slice(0, 3)
        : [];
      const ouHits = ql.length >= 2
        ? (DATA.onlineExercises || []).filter(ex => `onlineübung ${ex.nr} ${ex.title} ${ex.kbRef} ${ex.instruction}`.toLowerCase().includes(ql)).slice(0, 4)
        : [];
      const vl = DATA.extraMedia?.verlagsliste;
      const vlBlob = vl ? `${vl.title} ${vl.subtitle} ${vl.prompts.map(p => `${p.txt} ${(p.bullets || []).join(" ")}`).join(" ")}`.toLowerCase() : "";
      const vlHit = (vl && ql.length >= 2 && vlBlob.includes(ql)) ? vl : null;
      const rows = [];
      taskHits.forEach(t => rows.push(`<button type="button" class="v2-search-hit" data-search-tid="${escapeHtml(t.id)}"><span><span class="al-search-res-tag">Übung</span><strong>${escapeHtml(t.badge.replace(/\s*·.*$/, ""))}</strong> · ${escapeHtml(t.title)}</span><span style="font-size:11px;color:var(--shell-muted);">${escapeHtml(t.source)} S.${t.bookPage}</span></button>`));
      ouHits.forEach(ex => rows.push(`<button type="button" class="v2-search-hit" data-search-ou="${escapeHtml(ex.id)}"><span><span class="al-search-res-tag">Online</span><strong>Onlineübung ${ex.nr}</strong> · ${escapeHtml(ex.title)} (${escapeHtml(ex.kbRef)})</span><span style="font-size:11px;color:var(--shell-muted);">🌐</span></button>`));
      if (vlHit) rows.push(`<button type="button" class="v2-search-hit" data-search-zusatz="1"><span><span class="al-search-res-tag">Zusatz</span><strong>${escapeHtml(vlHit.subtitle)}</strong></span><span style="font-size:11px;color:var(--shell-muted);">${vlHit.youtubeId ? "YouTube" : "Link"}</span></button>`);
      vocHits.forEach(w => rows.push(`<button type="button" class="v2-search-hit" data-search-voc="${escapeHtml(w.id)}"><span><span class="al-search-res-tag">Wort</span><strong>${escapeHtml(w.de)}</strong> — ${escapeHtml(w.en)}${ui.showArabic && w.ar ? ` <span dir="rtl">(${escapeHtml(w.ar)})</span>` : ""}</span><span style="font-size:11px;color:var(--shell-muted);">Wortschatz</span></button>`));
      audHits.forEach(tr => rows.push(`<button type="button" class="v2-search-hit" data-search-aud="${escapeHtml(tr.id)}"><span><span class="al-search-res-tag">Audio</span><strong>${escapeHtml(tr.code)}</strong> · ${escapeHtml(tr.title)}</span><span style="font-size:11px;color:var(--shell-muted);">▶</span></button>`));
      vidHits.forEach(v => rows.push(`<button type="button" class="v2-search-hit" data-search-vid="${escapeHtml(v.id)}"><span><span class="al-search-res-tag">Video</span><strong>${escapeHtml(v.nr)}</strong> · ${escapeHtml(v.title)}</span><span style="font-size:11px;color:var(--shell-muted);">🎬</span></button>`));
      drop.innerHTML = rows.length
        ? rows.join("")
        : `<div style="padding:10px;font-size:12px;color:var(--shell-muted);">Keine Treffer für „${escapeHtml(rawQ)}“</div>`;
      drop.classList.remove("hidden");
    }
  });
  document.getElementById("alCondSubbar")?.addEventListener("change", (e) => {
    if (e.target.name === "alPageView") {
      const pick = e.target.getAttribute("data-view-pick") || e.target.value;
      if (pick === "single") {
        ui.pageViewMode = "single";
      } else if (pick === "auto") {
        ui.pageViewMode = "auto";
        ui.spreadOffset = 0;
      } else if (pick.startsWith("spread:")) {
        ui.pageViewMode = "spread";
        ui.spreadOffset = Number(pick.split(":")[1]) || 0;
      } else {
        ui.pageViewMode = pick;
      }
      saveUi();
      renderAll();
    } else if (e.target.id === "alVersionSelect" && window.BookAnnotations) {
      window.BookAnnotations.setVersion(e.target.value, document.getElementById("v2Workspace"));
      renderToolbar();
    }
  });

  // Top-Right Floating Orange Stack Delegation
  document.getElementById("alFabStack")?.addEventListener("click", (e) => {
    e.stopPropagation();
    if (window.innerWidth <= 900 && ui.sidebarOpen) {
      ui.sidebarOpen = false;
      renderHeaderState();
    }
    const fb = e.target.closest("[data-fab-toggle]");
    if (fb) {
      const k = fb.getAttribute("data-fab-toggle");
      ui.fabOpen = ui.fabOpen === k ? null : k;
      renderFabStack();
      return;
    }
    const pt = e.target.closest("[data-play-tracks]");
    if (pt) {
      playTrackGroup(pt.getAttribute("data-play-tracks").split(","), pt.getAttribute("data-play-start"));
      ui.fabOpen = null; renderFabStack();
      return;
    }
    const ov = e.target.closest("[data-open-video]");
    if (ov) { openVideoDrawer(ov.getAttribute("data-open-video")); ui.fabOpen = null; renderFabStack(); return; }
    const oe = e.target.closest("[data-open-ex-modal]");
    if (oe) { openExerciseModal(oe.getAttribute("data-open-ex-modal")); return; }
    const og = e.target.closest("[data-open-grammar]");
    if (og) { openGrammarDrawer(og.getAttribute("data-open-grammar")); ui.fabOpen = null; renderFabStack(); return; }
    const or = e.target.closest("[data-open-rede]");
    if (or) { openRedemittelDrawer(or.getAttribute("data-open-rede")); ui.fabOpen = null; renderFabStack(); return; }
    const ovoc = e.target.closest("[data-open-vocab]");
    if (ovoc && window.BookStudioAddons) {
      const scope = ovoc.getAttribute("data-open-vocab");
      const vis = getVisiblePagesMeta();
      const words = scope === "page" ? getVocabForPages(vis) : DATA.vocabData;
      const lbl = scope === "page" ? `Seite ${vis.map(m => m.page).join("–")} (${words.length} Wörter)` : `${unitLabel} (${DATA.vocabData.length} Wörter)`;
      ui.fabOpen = null; renderFabStack();
      window.BookStudioAddons.openVocabModal(words, lbl);
    }
  });

  // Right Rail Annotation Tool Buttons & Undo/Redo
  document.querySelectorAll("[data-annot-tool-btn]").forEach(btn => {
    btn.addEventListener("click", () => {
      if (window.BookAnnotations) {
        window.BookAnnotations.setTool(btn.getAttribute("data-annot-tool-btn"));
      }
    });
  });
  document.getElementById("alAnnotUndoBtn")?.addEventListener("click", () => {
    if (window.BookAnnotations) window.BookAnnotations.undo(document.getElementById("v2Workspace"));
  });
  document.getElementById("alAnnotRedoBtn")?.addEventListener("click", () => {
    if (window.BookAnnotations) window.BookAnnotations.redo(document.getElementById("v2Workspace"));
  });

  // Split / Compact Audio Dock Delegation
  document.getElementById("alAudioDock")?.addEventListener("click", (e) => {
    const sw = e.target.closest("[data-fad-switch]");
    if (sw) {
      playTrackGroup(audioState.trackIds, sw.getAttribute("data-fad-switch"));
      return;
    }
    const lp = e.target.closest("[data-open-list-pop='audio']");
    if (lp && window.BookStudioAddons && audioState.activeId) {
      e.stopPropagation();
      const tr = DATA.audioTracks[audioState.activeId];
      if (tr) {
        window.BookStudioAddons.openListPopover(lp, {
          key: `audio:${tr.id}`, type: "audio", audioId: tr.id,
          title: `${tr.code} · ${tr.title}`, sub: "Audio"
        });
      }
      return;
    }
    const actBtn = e.target.closest("[data-fad-act]");
    if (!actBtn) return;
    const act = actBtn.getAttribute("data-fad-act");
    if (act === "bookmark" && window.BookStudioAddons && audioState.activeId) {
      const tr = DATA.audioTracks[audioState.activeId];
      if (tr) {
        window.BookStudioAddons.toggleBookmark({
          key: `audio:${tr.id}`, type: "audio", audioId: tr.id,
          title: `${tr.code} · ${tr.title}`, sub: "Audio"
        });
        updateAudioDock();
      }
      return;
    }
    if (act === "toggle") {
      audioState.segmentEnd = null;
      audioState.activeLineIdx = -1;
      clearSegmentTimer();
      if (audioState.el.paused) audioState.el.play().catch(() => {});
      else audioState.el.pause();
    } else if (act === "prev" || act === "next") {
      const i = audioState.trackIds.indexOf(audioState.activeId);
      const ni = act === "prev" ? i - 1 : i + 1;
      if (ni >= 0 && ni < audioState.trackIds.length) playTrackGroup(audioState.trackIds, audioState.trackIds[ni]);
    } else if (act === "rew") {
      audioState.segmentEnd = null;
      audioState.activeLineIdx = -1;
      clearSegmentTimer();
      seekAudioTo((audioState.el.currentTime || 0) - 10);
    } else if (act === "fwd") {
      audioState.segmentEnd = null;
      audioState.activeLineIdx = -1;
      clearSegmentTimer();
      seekAudioTo((audioState.el.currentTime || 0) + 10);
    } else if (act === "rate") {
      const rates = [0.7, 0.8, 1, 1.2];
      audioState.rate = rates[(rates.indexOf(audioState.rate) + 1) % rates.length];
      audioState.el.playbackRate = audioState.rate;
      updateAudioDock();
    } else if (act === "mute") {
      audioState.el.muted = !audioState.el.muted;
      updateAudioDock();
    } else if (act === "toggleMax") {
      ui.audioMaximized = !ui.audioMaximized;
      saveUi();
      updateAudioDock();
    } else if (act === "transcript") {
      openTranscriptDrawer(audioState.activeId);
    } else if (act === "close") {
      closeAudioDock();
    }
  });
  document.getElementById("alAudioDock")?.addEventListener("input", (e) => {
    if (e.target.classList.contains("al-ad-seek") && audioState.el.duration > 0) {
      audioState.segmentEnd = null;
      audioState.activeLineIdx = -1;
      clearSegmentTimer();
      seekAudioTo((Number(e.target.value) / 100) * audioState.el.duration);
    }
  });

  // Close popovers on outside click
  document.addEventListener("click", (e) => {
    if (!e.target || !e.target.isConnected) return;
    if (ui.moreOpen && !e.target.closest(".al-more-wrap")) {
      ui.moreOpen = false;
      renderToolbar();
    }
    if (ui.fabOpen && !e.target.closest("#alFabStack")) {
      ui.fabOpen = null;
      renderFabStack();
    }
  });

  // Keyboard shortcuts
  document.addEventListener("keydown", (e) => {
    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
      e.preventDefault();
      ui.condBar = "search";
      saveUi();
      renderToolbar();
      return;
    }
    const tagFocused = document.activeElement?.tagName;
    if ((e.ctrlKey || e.metaKey) && !["INPUT", "TEXTAREA", "SELECT"].includes(tagFocused) && window.BookAnnotations) {
      const k = e.key.toLowerCase();
      if (k === "z" && !e.shiftKey) {
        if (window.BookAnnotations.undo(document.getElementById("v2Workspace"))) { e.preventDefault(); return; }
      } else if (k === "y" || (k === "z" && e.shiftKey)) {
        if (window.BookAnnotations.redo(document.getElementById("v2Workspace"))) { e.preventDefault(); return; }
      }
    }
    if (e.key === "Escape") {
      if (window.BookAnnotations && window.BookAnnotations.getTool() !== "cursor") {
        window.BookAnnotations.setTool("cursor");
        return;
      }
      if (exModalState && !exModalState.minimized) {
        exModalState = null; renderExerciseModal(); renderAll(); return;
      }
      closeDrawer();
      document.getElementById("imgLightbox")?.classList.remove("open");
      document.getElementById("settingsModal")?.classList.remove("open");
      document.getElementById("alTranslateCard")?.classList.add("hidden");
      ui.fabOpen = null; ui.moreOpen = false;
      renderFabStack(); renderToolbar();
      return;
    }
    const tag = document.activeElement?.tagName;
    if (tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT") return;
    if (ui.sourceMode !== "ALL" && !exModalState && (e.key === "ArrowLeft" || e.key === "ArrowRight")) {
      const delta = e.key === "ArrowLeft" ? -1 : 1;
      const pages = getPagesList();
      const cur = getCurrentPageNum();
      const step = resolveBookLayout() === "spread" ? 2 : 1;
      const idx = Math.max(0, pages.findIndex(m => m.page === cur));
      const nextIdx = Math.max(0, Math.min(pages.length - 1, idx + delta * step));
      if (nextIdx !== idx) {
        setCurrentPageNum(pages[nextIdx].page);
        renderAll();
      }
    }
  });

  // Drawer, Lightbox & Settings Modals
  document.getElementById("drawerCloseBtn")?.addEventListener("click", closeDrawer);
  document.getElementById("drawerBackdrop")?.addEventListener("click", closeDrawer);
  document.getElementById("imgLightbox")?.addEventListener("click", (e) => {
    if (e.target.id === "imgLightbox" || e.target.id === "lightboxImg") {
      e.currentTarget.classList.remove("open");
      e.currentTarget.setAttribute("aria-hidden", "true");
    }
  });

  const settingsModal = document.getElementById("settingsModal");
  document.getElementById("settingsBtn")?.addEventListener("click", () => {
    const st = document.getElementById("setStrictTries");
    const lh = document.getElementById("setLetterHints");
    const sa = document.getElementById("setShowArabic");
    if (st) st.checked = Boolean(ui.strictTries);
    if (lh) lh.checked = Boolean(ui.showLetterHints);
    if (sa) sa.checked = Boolean(ui.showArabic);
    settingsModal?.classList.add("open");
  });
  document.getElementById("setStrictTries")?.addEventListener("change", (e) => {
    ui.strictTries = e.target.checked;
    saveUi();
    if (exModalState && !exModalState.minimized) renderExerciseModal();
  });
  document.getElementById("setLetterHints")?.addEventListener("change", (e) => {
    ui.showLetterHints = e.target.checked;
    saveUi();
    if (exModalState && !exModalState.minimized) renderExerciseModal();
  });
  document.getElementById("setShowArabic")?.addEventListener("change", (e) => {
    ui.showArabic = e.target.checked;
    saveUi();
    renderAll();
  });
  document.getElementById("offlineSaveBtn")?.addEventListener("click", () => {
    window.BookStudioAddons?.cacheOfflineNow();
  });
  document.getElementById("closeSettingsBtn")?.addEventListener("click", () => settingsModal?.classList.remove("open"));
  settingsModal?.addEventListener("click", (e) => { if (e.target === settingsModal) settingsModal.classList.remove("open"); });

  document.getElementById("exportJsonBtn")?.addEventListener("click", () => {
    let annots = null, lists = null, tries = null, extra = null;
    try { annots = JSON.parse(localStorage.getItem(ANNOTS_KEY) || "null"); } catch { /* ignore */ }
    try { lists = JSON.parse(localStorage.getItem(LISTS_KEY) || "null"); } catch { /* ignore */ }
    try { tries = JSON.parse(localStorage.getItem(TRIES_KEY) || "null"); } catch { /* ignore */ }
    try { extra = JSON.parse(localStorage.getItem(EXTRA_KEY) || "null"); } catch { /* ignore */ }
    const bundle = {
      _bundleV2: 1,
      exportedAt: new Date().toISOString(),
      chapterKey: STORAGE_KEY,
      state: forStorage(state),
      annots,
      lists,
      tries,
      extra
    };
    const blob = new Blob([JSON.stringify(bundle, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = CFG.backupName || `netzwerk_${KAP}_backup.json`;
    a.click();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
    window.BookStudioAddons?.showToast("Komplett-Backup exportiert ✓");
  });

  document.getElementById("importJsonInput")?.addEventListener("change", (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      try {
        const parsed = JSON.parse(reader.result);
        if (parsed && parsed._bundleV2 && parsed.state) {
          state = fromStorage({ ...defaultState(), ...parsed.state });
          saveState();
          if (parsed.annots && typeof parsed.annots === "object") {
            localStorage.setItem(ANNOTS_KEY, JSON.stringify(parsed.annots));
            window.BookAnnotations?.reloadFromStorage?.(document.getElementById("v2Workspace"));
          }
          if (parsed.lists && typeof parsed.lists === "object") {
            localStorage.setItem(LISTS_KEY, JSON.stringify(parsed.lists));
            window.BookStudioAddons?.reloadFromStorage?.();
          }
          if (parsed.extra && typeof parsed.extra === "object") {
            localStorage.setItem(EXTRA_KEY, JSON.stringify(parsed.extra));
            window.BookStudioAddons?.reloadFromStorage?.();
          }
          if (parsed.tries && typeof parsed.tries === "object") {
            localStorage.setItem(TRIES_KEY, JSON.stringify(parsed.tries));
            triesMap = loadJson(TRIES_KEY, () => ({}));
          }
        } else {
          state = fromStorage({ ...defaultState(), ...parsed });
          saveState();
        }
        renderAll();
        settingsModal?.classList.remove("open");
        window.BookStudioAddons?.showToast("Backup erfolgreich wiederhergestellt ✓");
      } catch { alert("Ungültige JSON-Datei."); }
    };
    reader.readAsText(file);
  });

  document.getElementById("resetProgressBtn")?.addEventListener("click", () => {
    if (!confirm(`Fortschritt für ${unitLabel} wirklich komplett zurücksetzen?`)) return;
    const keepTheme = state.theme;
    state = { ...defaultState(), theme: keepTheme };
    saveState();
    renderAll();
    settingsModal?.classList.remove("open");
  });

  if (window.NetzwerkCloud && typeof window.NetzwerkCloud.init === "function") {
    window.NetzwerkCloud.init({
      triggerSelector: "#cloudAuthBtn",
      onRemoteApplied: () => {
        state = fromStorage(loadJson(STORAGE_KEY, defaultState));
        triesMap = loadJson(TRIES_KEY, () => ({}));
        window.BookAnnotations?.reloadFromStorage?.(document.getElementById("v2Workspace"));
        window.BookStudioAddons?.reloadFromStorage?.();
        renderAll();
      }
    });
  }

  let lastAutoLayout = resolveBookLayout();
  let resizeRaf = 0;
  const canvasEl = document.getElementById("alCanvas");
  if (canvasEl && "ResizeObserver" in window) {
    new ResizeObserver(() => {
      if (resizeRaf) cancelAnimationFrame(resizeRaf);
      resizeRaf = requestAnimationFrame(() => {
        resizeRaf = 0;
        if (ui.sourceMode === "ALL") return;
        const nowLayout = resolveBookLayout();
        if (ui.pageViewMode === "auto" && nowLayout !== lastAutoLayout) {
          lastAutoLayout = nowLayout;
          renderAll();
        } else {
          applyScale();
        }
      });
    }).observe(canvasEl);
  }
  // Touch Gestures: swipe page-turn, smooth 2-finger pinch zoom (anchored at the fingers), double-tap zoom
  if (canvasEl) {
    let swipeTouch = null;
    let pinch = null;
    let pinchRaf = 0;
    let lastTap = null;
    const touchDist = (t1, t2) => Math.hypot(t2.clientX - t1.clientX, t2.clientY - t1.clientY);
    const bookMode = () => ui.sourceMode !== "ALL" && !readOn() && document.getElementById("bkScaleOuter");
    const canPanX = () => canvasEl.scrollWidth > canvasEl.clientWidth + 4;
    canvasEl.addEventListener("touchstart", (e) => {
      if (ui.sourceMode === "ALL") return;
      if (e.touches.length === 2 && bookMode()) {
        swipeTouch = null;
        lastTap = null;
        const [a, b] = e.touches;
        pinch = { dist: touchDist(a, b), scale: currentScale(), x: (a.clientX + b.clientX) / 2, y: (a.clientY + b.clientY) / 2 };
      } else if (e.touches.length === 1) {
        const tool = window.BookAnnotations?.getTool() || "cursor";
        if (tool !== "cursor" || e.target.closest("input, textarea, select, button, a, label, .al-sticky-wrap, .al-freetext-wrap")) {
          swipeTouch = null;
          return;
        }
        swipeTouch = { x: e.touches[0].clientX, y: e.touches[0].clientY, ts: Date.now() };
      }
    }, { passive: true });
    canvasEl.addEventListener("touchmove", (e) => {
      if (!pinch || e.touches.length !== 2) return;
      const [a, b] = e.touches;
      const dist = touchDist(a, b);
      if (dist < 10) return;
      const target = pinch.scale * (dist / pinch.dist);
      const mx = (a.clientX + b.clientX) / 2;
      const my = (a.clientY + b.clientY) / 2;
      if (pinchRaf) cancelAnimationFrame(pinchRaf);
      pinchRaf = requestAnimationFrame(() => {
        pinchRaf = 0;
        zoomAt(target, pinch.x, pinch.y, { commit: false });
        // two-finger pan while pinching
        canvasEl.scrollLeft -= mx - pinch.x;
        canvasEl.scrollTop -= my - pinch.y;
        pinch.x = mx; pinch.y = my;
      });
    }, { passive: true });
    canvasEl.addEventListener("touchend", (e) => {
      if (pinch && e.touches.length < 2) {
        pinch = null;
        saveUi();
        renderToolbar();
        swipeTouch = null;
        return;
      }
      if (!swipeTouch || e.changedTouches.length !== 1) return;
      const t = e.changedTouches[0];
      const dx = t.clientX - swipeTouch.x;
      const dy = t.clientY - swipeTouch.y;
      const dt = Date.now() - swipeTouch.ts;
      swipeTouch = null;
      // Double tap on the book page: zoom in to reading size around the tap, or back to "Fit".
      if (dt < 260 && Math.abs(dx) < 12 && Math.abs(dy) < 12 && bookMode()) {
        const now = Date.now();
        if (lastTap && now - lastTap.ts < 320 && Math.hypot(t.clientX - lastTap.x, t.clientY - lastTap.y) < 40) {
          lastTap = null;
          const fit = fitScale();
          const cur = currentScale();
          if (cur > fit * 1.15) zoomAt(fit, t.clientX, t.clientY);
          else zoomAt(Math.max(1, fit * 1.8), t.clientX, t.clientY);
          return;
        }
        lastTap = { ts: now, x: t.clientX, y: t.clientY };
      }
      // Page turn by swipe only when the page is not zoomed wider than the screen (then a swipe pans).
      if (dt < 550 && Math.abs(dx) > 72 && Math.abs(dy) < 50 && ui.sourceMode !== "ALL" && !canPanX()) {
        const pages = getPagesList();
        const cur = getCurrentPageNum();
        const step = resolveBookLayout() === "spread" ? 2 : 1;
        const delta = dx < 0 ? 1 : -1;
        const idx = Math.max(0, pages.findIndex(m => m.page === cur));
        const nextIdx = Math.max(0, Math.min(pages.length - 1, idx + delta * step));
        if (nextIdx !== idx) {
          setCurrentPageNum(pages[nextIdx].page);
          renderAll();
        }
      }
    }, { passive: true });

    // Laptop: Ctrl + mouse wheel / trackpad pinch zooms the book page around the pointer.
    canvasEl.addEventListener("wheel", (e) => {
      if (!e.ctrlKey || !bookMode()) return;
      e.preventDefault();
      zoomAt(currentScale() * Math.exp(-e.deltaY * 0.0015), e.clientX, e.clientY, { commit: false });
      clearTimeout(canvasEl._zoomSaveT);
      canvasEl._zoomSaveT = setTimeout(() => { saveUi(); renderToolbar(); }, 250);
    }, { passive: false });
  }

  // "Fit" chip: one tap back to the whole page after zooming (shown only while zoomed).
  {
    const chip = document.createElement("button");
    chip.type = "button";
    chip.className = "al-zoom-chip";
    chip.id = "alZoomChip";
    chip.title = "Ganze Seite anzeigen";
    chip.innerHTML = `${ico("zoomOut", 15)}<span>Ganze Seite</span>`;
    document.querySelector(".al-canvas-stage")?.appendChild(chip);
    chip.addEventListener("click", () => {
      ui.zoomMode = "fit";
      saveUi();
      renderToolbar();
      applyScale();
    });
  }
  // Crossing the phone width (Lesemodus on/off) or the one/two-page width needs a fresh render, not just a rescale.
  let lastViewKey = "";
  const viewKey = () => `${readModeAllowed()}|${readOn()}|${ui.sourceMode !== "ALL" ? resolveBookLayout() : ""}`;
  let resizeTimer = 0;
  window.addEventListener("resize", () => {
    if (ui.sourceMode !== "ALL") applyScale();
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(() => {
      const k = viewKey();
      if (lastViewKey && k !== lastViewKey) { const tid = taskBarState.current; renderAll(); if (tid) requestAnimationFrame(() => scrollToTask(tid, false)); }
      lastViewKey = k;
    }, 200);
  });
  setTimeout(() => { lastViewKey = viewKey(); }, 0);

  function applyUrlParamsOnInit() {
    try {
      const params = new URLSearchParams(location.search);
      const src = (params.get("src") || "").toUpperCase();
      if (src === "KB" || src === "UB" || src === "ALL") ui.sourceMode = src;
      const p = Number(params.get("page"));
      if (p) setCurrentPageNum(p);
      const view = params.get("view");
      if (view === "single" || view === "spread" || view === "auto") ui.pageViewMode = view;
      const off = Number(params.get("offset"));
      if (off === 0 || off === 1) ui.spreadOffset = off;
      const mod = params.get("mod");
      if (mod) ui.activeMod = mod;
      const tid = params.get("task");
      if (tid && DATA.tasksById[tid]) {
        // open the task's own page first (else the modal falls back to the first task of page 1)
        const t = DATA.tasksById[tid];
        if (!p && t.bookPage && src !== "ALL") {
          ui.sourceMode = t.source === "ÜB" ? "UB" : "KB";
          setCurrentPageNum(t.bookPage);
        }
        setTimeout(() => openExerciseModal(tid), 80);
      }
    } catch { /* ignore */ }
  }

  // ---------------- Study flow: page-end navigation, current-task bar, task stepping ----------------
  function pageStepTarget(delta) {
    const pages = getPagesList();
    const cur = getCurrentPageNum();
    const step = resolveBookLayout() === "spread" ? 2 : 1;
    const idx = Math.max(0, pages.findIndex(m => m.page === cur));
    const nextIdx = Math.max(0, Math.min(pages.length - 1, idx + delta * step));
    return nextIdx === idx ? null : pages[nextIdx];
  }

  function pageLabel(meta) {
    if (!meta) return "";
    if (resolveBookLayout() !== "spread") return `S. ${meta.page}`;
    const sp = getSpreads().find(s => s.some(m => m.page === meta.page));
    return sp && sp.length === 2 ? `S. ${sp[0].page}–${sp[1].page}` : `S. ${meta.page}`;
  }

  function pageEndNavHtml() {
    const prev = pageStepTarget(-1);
    const next = pageStepTarget(1);
    if (!prev && !next) return "";
    return `
      <nav class="al-page-end-nav" aria-label="Seitennavigation">
        ${prev ? `<button type="button" class="al-pen-btn is-prev" data-pen-step="-1">${ico("chevL", 16)} ${escapeHtml(pageLabel(prev))}</button>` : "<span></span>"}
        ${next ? `<button type="button" class="al-pen-btn is-next" data-pen-step="1">Weiter zu ${escapeHtml(pageLabel(next))} ${ico("chevR", 16)}</button>` : ui.sourceMode === "KB"
          ? `<button type="button" class="al-pen-btn is-next" data-pen-go="UB">Weiter im Übungsbuch ${ico("chevR", 16)}</button>`
          : `<button type="button" class="al-pen-btn is-next" data-pen-go="test">Weiter zum Abschlusstest ${ico("chevR", 16)}</button>`}
      </nav>`;
  }

  function scrollCanvasTop() {
    const c = document.getElementById("alCanvas");
    if (c) c.scrollTop = 0;
  }

  function stepPage(delta) {
    if (ui.sourceMode === "ALL") return;
    const target = pageStepTarget(delta);
    if (!target) return;
    setCurrentPageNum(target.page);
    ui.fabOpen = null;
    renderAll();
    scrollCanvasTop();
  }

  function taskSequence() {
    if (ui.sourceMode === "ALL") {
      return DATA.modules.flatMap(m => m.tasks.map(t => t.id)).filter(id => document.getElementById(`cutout-${id}`));
    }
    return getPagesList().flatMap(m => m.tasks || []).filter(id => DATA.tasksById[id]);
  }

  function taskElement(tid) {
    return document.getElementById(`ex-${tid}`) || document.getElementById(`cutout-${tid}`) || document.getElementById(`zone-${tid}`);
  }

  // Book pages drawn as artwork (Kap. 1): each task has an invisible zone. The current task gets a green
  // marker at the page edge; a task the student jumps to is spotlighted for a moment (rest of the page dimmed).
  function markCurrentZone(tid) {
    document.querySelectorAll(".k1-zone.is-current").forEach(z => { if (z.getAttribute("data-task-zone") !== tid) z.classList.remove("is-current"); });
    if (tid) document.getElementById(`zone-${tid}`)?.classList.add("is-current");
  }
  let spotTimer = 0;
  function spotlightTask(tid) {
    const z = document.getElementById(`zone-${tid}`);
    if (!z) return;
    document.querySelectorAll(".k1-zone.is-spot").forEach(x => x.classList.remove("is-spot"));
    clearTimeout(spotTimer);
    z.classList.add("is-spot");
    const off = () => { z.classList.remove("is-spot"); document.removeEventListener("pointerdown", off, true); document.removeEventListener("keydown", off, true); };
    spotTimer = setTimeout(off, 2200);
    setTimeout(() => { document.addEventListener("pointerdown", off, true); document.addEventListener("keydown", off, true); }, 50);
  }

  function scrollToTask(tid, smooth) {
    const el = taskElement(tid);
    const canvas = document.getElementById("alCanvas");
    if (!el || !canvas) return false;
    const top = el.getBoundingClientRect().top - canvas.getBoundingClientRect().top + canvas.scrollTop - 10;
    canvas.scrollTo({ top: Math.max(0, top), behavior: smooth ? "smooth" : "auto" });
    taskBarState.current = tid;
    taskBarState.lockUntil = Date.now() + 900; // ignore the scroll events of this jump
    renderTaskBar();
    rememberTask(tid);
    return true;
  }

  // Go to any task of the chapter: switches book/page if needed, then scrolls to it.
  function goToTask(tid, opts = {}) {
    const t = DATA.tasksById[tid];
    if (!t) return;
    if (!taskElement(tid)) {
      const src = t.source === "ÜB" || t.source === "UB" ? "UB" : "KB";
      if (ui.sourceMode !== "ALL") ui.sourceMode = src;
      const pages = getPagesList();
      const meta = pages.find(m => (m.tasks || []).includes(tid));
      if (ui.sourceMode !== "ALL" && meta) setCurrentPageNum(meta.page);
      ui.fabOpen = null;
      saveUi();
      renderAll();
    }
    requestAnimationFrame(() => requestAnimationFrame(() => { if (scrollToTask(tid, opts.smooth !== false)) spotlightTask(tid); }));
    if (opts.followNotes !== false && window.TeacherNotes?.isOpen?.()) window.TeacherNotes.open(tid, { keepScroll: true });
  }

  const taskBarState = { current: null, firstBelow: null, lockUntil: 0, lastPage: null };
  // remember the book page the student works on (used to pick the current task when two pages show)
  ["pointerdown", "focusin"].forEach(ev => document.addEventListener(ev, e => {
    const pg = e.target && e.target.closest && e.target.closest("#v2Workspace .bk-page");
    if (pg) taskBarState.lastPage = pg;
  }, true));

  function detectCurrentTask() {
    const canvas = document.getElementById("alCanvas");
    const ws = document.getElementById("v2Workspace");
    if (!canvas || !ws) return;
    const cTop = canvas.getBoundingClientRect().top;
    const line = cTop + Math.min(160, canvas.clientHeight * 0.3);
    const els = [...ws.querySelectorAll(".kp-ex[data-ex-id], .bk-cutout-card[id^='cutout-'], [data-task-zone]")];
    let cur = null;
    let firstBelow = null;
    // Two pages side by side: each page has its own task at the reading line. Take the one on the page the
    // student last tapped or typed on, else the left page (reading order).
    const curByPage = new Map();
    for (const el of els) {
      const r = el.getBoundingClientRect();
      const id = el.getAttribute("data-ex-id") || el.getAttribute("data-task-zone") || el.id.replace(/^cutout-/, "");
      if (r.top <= line && r.bottom > cTop + 40) curByPage.set(el.closest(".bk-page") || ws, id);
      if (!firstBelow && r.top > line) firstBelow = id;
    }
    if (curByPage.size) {
      const lp = taskBarState.lastPage;
      cur = lp && curByPage.has(lp) ? curByPage.get(lp) : curByPage.values().next().value;
    }
    // Short pages can't scroll a task up to the reading line: a task in the upper part of the view counts as current.
    if (!cur && firstBelow) {
      const fb = taskElement(firstBelow);
      const cRect = canvas.getBoundingClientRect();
      const atEnd = canvas.scrollTop + canvas.clientHeight >= canvas.scrollHeight - 4;
      if (fb && (atEnd || fb.getBoundingClientRect().top < cRect.top + cRect.height * 0.55) && canvas.scrollTop > 20) cur = firstBelow;
    }
    if (taskBarState.lockUntil > Date.now() && taskBarState.current && taskElement(taskBarState.current)) return;
    taskBarState.current = cur;
    taskBarState.firstBelow = cur ? null : firstBelow;
  }

  function tutorButton(id) {
    if (CFG.nr !== 12) return "";
    return `<button type="button" class="kt-launch" data-ki-task="${escapeHtml(id)}" aria-label="KI-Tutor zur Aufgabe öffnen">✦ KI<span>-Tutor</span></button>`;
  }

  function renderTaskBar() {
    const bar = document.getElementById("alTaskBar");
    if (!bar) return;
    const tid = taskBarState.current;
    markCurrentZone(tid);
    const seq = taskSequence();
    if (!tid) {
      const nextId = taskBarState.firstBelow;
      if (!nextId || !DATA.tasksById[nextId]) { bar.classList.add("hidden"); bar.innerHTML = ""; return; }
      const nt = DATA.tasksById[nextId];
      bar.classList.remove("hidden");
      bar.innerHTML = `
        <span class="al-tbar-hint">Aufgaben auf dieser Seite</span>
        ${tutorButton(nextId)}
        <button type="button" class="al-tbar-go" data-tbar-goto="${escapeHtml(nextId)}">Zur Aufgabe ${escapeHtml(String(nt.badge || nextId).split("·")[0].trim())} ↓</button>`;
      return;
    }
    const t = DATA.tasksById[tid];
    if (!t) { bar.classList.add("hidden"); return; }
    const i = seq.indexOf(tid);
    const prevId = i > 0 ? seq[i - 1] : null;
    const nextId = i >= 0 && i < seq.length - 1 ? seq[i + 1] : null;
    const chk = state.checked[tid];
    const solOpen = Boolean(state.shownSol[tid]);
    const nNotes = window.TeacherNotes ? window.TeacherNotes.count(tid) : 0;
    const badge = String(t.badge || tid).split("·")[0].trim();
    bar.classList.remove("hidden");
    bar.innerHTML = `
      <button type="button" class="al-tbar-nav" data-tbar-goto="${escapeHtml(prevId || "")}" ${prevId ? "" : "disabled"} title="Vorherige Aufgabe (K)" aria-label="Vorherige Aufgabe">${ico("chevL", 16)}</button>
      <div class="al-tbar-info">
        <span class="al-tbar-badge">${escapeHtml(badge)}</span>
        <span class="al-tbar-title">${escapeHtml(t.title || "")}</span>
        ${chk ? `<span class="kp-score-pill ${chk.solved ? "ok" : "partial"}">${t.type === "writing" ? (chk.solved ? "✓" : "…") : `${chk.right}/${chk.total}`}</span>` : ""}
        <span class="al-tbar-count">${i + 1} / ${seq.length}</span>
      </div>
      <div class="al-tbar-acts">
        ${ruleButton(t, "al-tbar-btn")}
        ${tutorButton(tid)}
        ${ui.sourceMode !== "ALL" ? `<button type="button" class="al-tbar-btn is-check" data-tbar-act="check" title="Prüfen (Enter)">${ico("check", 13)} <span>Prüfen</span></button>
        <button type="button" class="al-tbar-btn" data-tbar-act="sol" title="Lösung (L)">${ico("bulb", 13)} <span>${solOpen ? "Ausblenden" : "Lösung"}</span></button>` : ""}
        ${nNotes ? `<button type="button" class="al-tbar-btn is-notes ${window.TeacherNotes?.isOpen?.() && window.TeacherNotes.currentTask?.() === tid ? "is-open" : ""}" data-tbar-act="notes" title="Notizen (N)">Notizen · ${nNotes}</button>` : ""}
      </div>
      <button type="button" class="al-tbar-nav" data-tbar-goto="${escapeHtml(nextId || "")}" ${nextId ? "" : "disabled"} title="Nächste Aufgabe (J)" aria-label="Nächste Aufgabe">${ico("chevR", 16)}</button>`;
  }

  function updateTaskBar() {
    detectCurrentTask();
    renderTaskBar();
    rememberTask(taskBarState.current);
  }

  {
    const canvasForBar = document.getElementById("alCanvas");
    let tbRaf = 0;
    canvasForBar?.addEventListener("scroll", () => {
      if (tbRaf) return;
      tbRaf = requestAnimationFrame(() => {
        tbRaf = 0;
        const before = taskBarState.current + "|" + taskBarState.firstBelow;
        detectCurrentTask();
        if (before !== taskBarState.current + "|" + taskBarState.firstBelow) { renderTaskBar(); rememberTask(taskBarState.current); }
      });
    }, { passive: true });

    // Tuck the header + document toolbar away while scrolling down (more page on a 768-px laptop / tablet),
    // bring them back on scroll up, near the top, or when the mouse goes to the top edge. The task bar stays.
    {
      const tealBar = document.querySelector(".al-teal-bar");
      const docBar = document.getElementById("alDocToolbar");
      let lastTop = 0, acc = 0, tucked = false;
      const canTuck = () => !ui.moreOpen && !ui.condBar && !document.getElementById("alApp")?.classList.contains("is-review")
        && !(docBar && docBar.contains(document.activeElement)) && !(tealBar && tealBar.contains(document.activeElement));
      const setTucked = (on) => {
        if (on === tucked || !tealBar) return;
        if (on) {
          const h = tealBar.offsetHeight + (docBar ? docBar.offsetHeight : 0);
          document.documentElement.style.setProperty("--al-chrome-h", h + "px");
        }
        tucked = on;
        document.body.classList.toggle("chrome-tucked", on);
      };
      canvasForBar?.addEventListener("scroll", () => {
        const top = canvasForBar.scrollTop;
        const d = top - lastTop;
        lastTop = top;
        if (top < 60) { acc = 0; setTucked(false); return; }
        acc = (Math.sign(d) === Math.sign(acc)) ? acc + d : d;   // count consecutive movement in one direction
        if (acc > 24 && canTuck()) setTucked(true);
        else if (acc < -36) setTucked(false);
      }, { passive: true });
      document.addEventListener("mousemove", (e) => { if (tucked && e.clientY < 14) setTucked(false); }, { passive: true });
      // page change / re-render starts at the top again
      window.addEventListener("keydown", (e) => { if (tucked && (e.key === "Escape" || (e.ctrlKey && e.key.toLowerCase() === "k"))) setTucked(false); });
    }

    canvasForBar?.addEventListener("click", (e) => {
      const pen = e.target.closest("[data-pen-step]");
      if (pen) stepPage(Number(pen.getAttribute("data-pen-step")));
      // Kursbuch → Übungsbuch → Abschlusstest → next chapter
      const go = e.target.closest("[data-pen-go]")?.getAttribute("data-pen-go");
      if (go === "test") window.StudyModes?.setMode("review", { section: "test" });
      if (go === "UB") {
        document.querySelector('[data-src-mode="UB"]')?.click();
        const first = getPagesList()[0];
        if (first) { setCurrentPageNum(first.page); renderAll(); }
        scrollCanvasTop();
      }
    });

    document.addEventListener("click", (e) => {
      if (!e.target.closest("[data-read-toggle]")) return;
      setReadMode(!readOn());
    });

    // Keep the bar's score/solution label in sync after in-page Prüfen / Lösung clicks.
    document.getElementById("v2Workspace")?.addEventListener("click", (e) => {
      if (e.target.closest("[data-check-task], [data-sol-task], [data-reset-task]")) setTimeout(() => { renderTaskBar(); updateErrorBadge(); }, 60);
      const chk = e.target.closest("[data-check-task]");
      if (chk) { ui.lastTask = { id: chk.getAttribute("data-check-task"), ts: Date.now() }; saveUi(); }
    });

    document.getElementById("alTaskBar")?.addEventListener("click", (e) => {
      const go = e.target.closest("[data-tbar-goto]");
      if (go) {
        const id = go.getAttribute("data-tbar-goto");
        if (id) goToTask(id);
        return;
      }
      const rule = e.target.closest("[data-open-grammar]");
      if (rule) { openGrammarDrawer(rule.getAttribute("data-open-grammar"), rule.getAttribute("data-rule-from")); return; }
      const act = e.target.closest("[data-tbar-act]")?.getAttribute("data-tbar-act");
      const tid = taskBarState.current;
      if (!act || !tid) return;
      const el = taskElement(tid);
      if (act === "notes") {
        if (window.TeacherNotes?.isOpen?.() && window.TeacherNotes.currentTask?.() === tid) window.TeacherNotes.close();
        else window.TeacherNotes?.open(tid);
        setTimeout(renderTaskBar, 30);
        return;
      }
      const sel = act === "check" ? `[data-check-task="${CSS.escape(tid)}"]` : `[data-sol-task="${CSS.escape(tid)}"]`;
      const btn = el?.querySelector(sel);
      if (btn) {
        btn.click();
        setTimeout(() => { scrollToTask(tid, false); }, 80);
      }
    });
  }

  // ---------------- Meine Fehler ----------------
  function errorTasks() {
    const order = [...DATA.kbPages, ...DATA.ubPages].flatMap(m => m.tasks || []);
    const seen = new Set();
    return order.filter(id => !seen.has(id) && seen.add(id))
      .map(id => DATA.tasksById[id])
      .filter(t => t && state.checked[t.id] && !state.checked[t.id].solved);
  }
  function updateErrorBadge() {
    const n = errorTasks().length;
    document.querySelectorAll("[data-err-count]").forEach(el => {
      el.textContent = n ? String(n) : "";
      el.classList.toggle("hidden", !n);
    });
  }
  document.getElementById("alSidebarBody")?.addEventListener("click", (e) => {
    const g = e.target.closest("[data-err-goto]");
    if (!g) return;
    if (window.matchMedia("(max-width: 900px)").matches) closeSidebarIfOpen();
    goToTask(g.getAttribute("data-err-goto"));
  });
  function closeSidebarIfOpen() {
    if (!ui.sidebarOpen) return;
    ui.sidebarOpen = false;
    saveUi();
    renderHeaderState();
    setTimeout(applyScale, 210);
  }

  // ---------------- Weiter, wo ich war ----------------
  const resumeTarget = ui.lastTask && DATA.tasksById[ui.lastTask.id] ? ui.lastTask.id : null;
  let lastTaskSaveTimer = 0;
  function rememberTask(tid) {
    if (!tid || !DATA.tasksById[tid] || ui.lastTask?.id === tid) return;
    clearTimeout(lastTaskSaveTimer);
    // Only count a task the student stays on for a moment (not one scrolled past).
    lastTaskSaveTimer = setTimeout(() => {
      if (taskBarState.current !== tid) return;
      ui.lastTask = { id: tid, ts: Date.now() };
      saveUi();
    }, 2500);
  }
  function showResumeCard() {
    if (!resumeTarget) return;
    const firstTask = [...DATA.kbPages].flatMap(m => m.tasks || [])[0];
    if (resumeTarget === firstTask) return;
    const t = DATA.tasksById[resumeTarget];
    const badge = String(t.badge || t.id).replace(/\s*·.*$/, "");
    const card = document.createElement("div");
    card.className = "al-resume-card";
    card.setAttribute("role", "status");
    card.innerHTML = `
      <button type="button" class="al-resume-go" data-resume-go>
        <span class="al-resume-kicker">Weiter, wo du warst</span>
        <span class="al-resume-task"><strong>${escapeHtml(badge)}</strong> · ${escapeHtml(t.title || "")}</span>
      </button>
      <button type="button" class="al-resume-x" data-resume-x aria-label="Schließen">✕</button>`;
    document.body.appendChild(card);
    const done = () => { card.classList.add("is-out"); setTimeout(() => card.remove(), 250); };
    card.addEventListener("click", (e) => {
      if (e.target.closest("[data-resume-go]")) {
        if (document.getElementById("alApp")?.classList.contains("is-review")) document.querySelector('[data-study-mode="study"]')?.click();
        goToTask(resumeTarget);
      }
      done();
    });
    // Get out of the way quickly: after 7 s, or as soon as the student starts working (scroll, typing, tapping the page).
    const autoHide = () => { if (card.isConnected) done(); off(); };
    const canvasEl = document.getElementById("alCanvas");
    const off = () => {
      canvasEl?.removeEventListener("scroll", onScroll, true);
      window.removeEventListener("scroll", onScroll);
      document.removeEventListener("keydown", autoHide, true);
      canvasEl?.removeEventListener("pointerdown", autoHide, true);
    };
    let scrolled = 0;
    const onScroll = () => { if (++scrolled > 3) autoHide(); };
    setTimeout(() => {
      canvasEl?.addEventListener("scroll", onScroll, true);
      window.addEventListener("scroll", onScroll, { passive: true });
      document.addEventListener("keydown", autoHide, true);
      canvasEl?.addEventListener("pointerdown", autoHide, true);
    }, 1200);
    setTimeout(autoHide, 7000);
  }

  // ---------------- Keyboard shortcuts for tasks (laptop) ----------------
  // Enter = Prüfen (also from inside an answer field), L = Lösung, N = Notizen, J / K = nächste / vorherige Aufgabe.
  document.addEventListener("keydown", (e) => {
    if (e.ctrlKey || e.metaKey || e.altKey || e.defaultPrevented) return;
    if (document.getElementById("alApp")?.classList.contains("is-review")) return;
    if (exModalState && !exModalState.minimized) return;
    if (document.querySelector(".modal-backdrop.open, #settingsModal.open, #imgLightbox.open, .al-ex-modal:not(.hidden)")) return;
    const el = document.activeElement;
    const tag = el?.tagName;
    if (tag === "TEXTAREA" || tag === "SELECT" || el?.isContentEditable) return;
    if (tag === "INPUT") {
      if (e.key !== "Enter" || !["text", "search", ""].includes(el.type || "") || el.closest(".v2-search-input, #alFilterSearch, .al-cond-subbar")) return;
      const host = el.closest(".kp-ex[data-ex-id], .bk-cutout-card[id^='cutout-']");
      // fields drawn on a book page (Kap. 1) sit outside any task box: find the task's Prüfen in its tool strip
      const tid = host ? (host.getAttribute("data-ex-id") || host.id.replace(/^cutout-/, "")) : el.getAttribute("data-task-input");
      const btn = tid ? (host || el.closest(".bk-page") || document).querySelector(`[data-check-task="${CSS.escape(tid)}"]`) : null;
      if (btn) { e.preventDefault(); btn.click(); setTimeout(renderTaskBar, 60); }
      return;
    }
    if (tag === "BUTTON" && e.key === "Enter") return; // keep normal button activation
    const k = e.key.length === 1 ? e.key.toLowerCase() : e.key;
    const bar = document.getElementById("alTaskBar");
    const click = sel => { const b = bar?.querySelector(sel); if (b && !b.disabled) { e.preventDefault(); b.click(); } };
    if (k === "Enter") click('[data-tbar-act="check"]');
    else if (k === "l") click('[data-tbar-act="sol"]');
    else if (k === "n") click('[data-tbar-act="notes"]');
    else if (k === "j") click('.al-tbar-nav:last-of-type');
    else if (k === "k") click('.al-tbar-nav:first-of-type');
  });

  // ---------------- Touch keyboards: keep the answer field visible ----------------
  if (window.matchMedia("(pointer: coarse)").matches) {
    document.getElementById("alCanvas")?.addEventListener("focusin", (e) => {
      const f = e.target;
      if (!f.matches("input, textarea")) return;
      const reveal = () => {
        const vv = window.visualViewport;
        const r = f.getBoundingClientRect();
        const visibleBottom = vv ? vv.offsetTop + vv.height : window.innerHeight;
        if (r.bottom > visibleBottom - 16 || r.top < 60) f.scrollIntoView({ block: "center", behavior: "smooth" });
      };
      setTimeout(reveal, 320);
      window.visualViewport?.addEventListener("resize", reveal, { once: true });
    });
  }

  // ---------------- Phone: bottom navigation ----------------
  const isPhone = () => window.matchMedia("(max-width: 600px)").matches;
  {
    const nav = document.getElementById("alBottomNav");
    nav?.addEventListener("click", (e) => {
      const b = e.target.closest("[data-bn]");
      if (!b) return;
      const act = b.getAttribute("data-bn");
      if (act === "chapters" || act === "errors" || act === "search") {
        document.querySelector(`[data-rail-act="${act}"]`)?.click();
      } else if (act === "media") {
        const inReview = document.getElementById("alApp")?.classList.contains("is-review");
        if (inReview) document.querySelector('[data-study-mode="study"]')?.click();
        document.querySelector('[data-rail-act="media"]')?.click();
      } else if (act === "mode") {
        const inReview = document.getElementById("alApp")?.classList.contains("is-review");
        document.querySelector(`[data-study-mode="${inReview ? "study" : "review"}"]`)?.click();
      }
      syncBottomNav();
    });
  }
  function syncBottomNav() {
    const nav = document.getElementById("alBottomNav");
    if (!nav) return;
    const inReview = document.getElementById("alApp")?.classList.contains("is-review");
    const modeBtn = nav.querySelector('[data-bn="mode"]');
    if (modeBtn) {
      modeBtn.querySelector("span").textContent = inReview ? "Lernen" : "Wiederholen";
      modeBtn.classList.toggle("is-on", Boolean(inReview));
    }
    nav.querySelectorAll('[data-bn="chapters"], [data-bn="errors"], [data-bn="media"]').forEach(b =>
      b.classList.toggle("is-on", ui.sidebarOpen && ui.sidebarTab === b.getAttribute("data-bn")));
  }
  document.querySelectorAll("[data-study-mode]").forEach(b => b.addEventListener("click", () => setTimeout(syncBottomNav, 30)));

  // Exercise window: the cut-out hides what lies past its edge, also the lower part of a long option menu.
  // While such a menu is open, the cut-out gets white room below; it shrinks back when the menu closes.
  function fitOptionMenu() {
    document.querySelectorAll("[data-k1-cut]").forEach(cut => {
      const inner = cut.firstElementChild;
      if (!inner) return;
      const old = inner.querySelector(".k1-cut-room");
      if (old) {
        old.remove();
        cut.style.height = cut.dataset.roomCut;
        inner.style.height = cut.dataset.roomInner;
      }
      const menu = inner.querySelector(".k1-bpick-menu:not([hidden])");
      if (!menu) return;
      menu.style.left = "";
      const box = inner.getBoundingClientRect();
      const scale = box.width / 760 || 1;
      let r = menu.getBoundingClientRect();
      if (r.right > box.right - 4) menu.style.left = `${((box.right - 4 - r.right) / scale).toFixed(1)}px`;
      r = menu.getBoundingClientRect();
      const more = (r.bottom + 8 - box.bottom) / scale;
      if (more > 0) {
        const h = parseFloat(inner.style.height);
        cut.dataset.roomCut = cut.style.height;
        cut.dataset.roomInner = inner.style.height;
        inner.insertAdjacentHTML("beforeend", `<div class="k1-cut-room" style="top:${h}px;height:${more.toFixed(1)}px;"></div>`);
        inner.style.height = `${(h + more).toFixed(1)}px`;
        cut.style.height = `${((h + more) * scale).toFixed(0)}px`;
      }
      menu.scrollIntoView({ block: "nearest" });
    });
  }
  document.addEventListener("click", () => setTimeout(fitOptionMenu, 0), true);

  window.BookStudioHost = {
    DATA,
    initialParams: () => new URLSearchParams(INITIAL_SEARCH),
    goToTask,
    stepPage,
    setReadMode,
    isReadMode: () => readOn(),
    updateTaskBar,
    getState: () => state,
    saveState,
    getUi: () => ui,
    saveUi,
    getTriesMap: () => triesMap,
    resetTries: (tid) => { delete triesMap[tid]; saveTries(); },
    speakText,
    escapeHtml,
    renderAll,
    renderToolbar,
    renderSidebar,
    renderExerciseModal,
    openExerciseModal,
    jumpToPage: (src, pageNum, taskId) => {
      ui.sourceMode = src === "UB" ? "UB" : "KB";
      setCurrentPageNum(pageNum);
      saveUi();
      renderAll();
      if (taskId) setTimeout(() => openExerciseModal(taskId), 50);
    },
    playTrackGroup,
    playAudioSegment,
    syncTranscriptHighlight,
    fmtTime,
    closeAudioDock,
    openGrammarDrawer,
    openRedemittelDrawer,
    getVisiblePagesMeta,
    getCurrentPageNum,
    getVocabForPages,
    isArabicShown: () => Boolean(ui.showArabic),
    setArabicShown: (v) => { ui.showArabic = Boolean(v); saveUi(); renderAll(); }
  };

  if (window.BookStudioAddons) {
    window.BookStudioAddons.init(window.BookStudioHost);
  }

  if ((location.protocol === "http:" || location.protocol === "https:") && "serviceWorker" in navigator) {
    navigator.serviceWorker.register("./sw.js").catch(() => {});
  }

  if (window.innerWidth <= 900) {
    ui.sidebarOpen = false;
  }
  if (window.innerWidth <= 900 || (window.matchMedia?.("(pointer: coarse)").matches && window.innerWidth < 1280)) {
    ui.rightRailOpen = false;
  }
  // Phones: the full book page is too small to study on, so start in Lesemodus unless the student chose otherwise.
  if (window.innerWidth <= 600 && !ui.readModeUserSet) ui.readMode = true;

  // Fill the chapter number/title into the page shell, so every "Kapitel N v2.html" can be a copy.
  function applyChapterShell() {
    const set = (sel, fn) => document.querySelectorAll(sel).forEach(fn);
    document.title = `Netzwerk neu A2 · ${unitLabel} — Digital Edition`;
    set(".al-brand-title", el => { el.textContent = `Netzwerk neu A2 · ${unitLabel}`; });
    set(".al-sb-sub", el => { el.innerHTML = `Digital Edition · ${escapeHtml(unitLabel)}<br>Kurs- und Übungsbuch mit Audios`; });
    set("#resetProgressBtn", el => { el.textContent = `${unitLabel} komplett zurücksetzen`; });
    set("a.al-teal-btn[href^='Kapitel ']", el => { el.setAttribute("href", CFG.classicHref || `${unitLabel}.html`); });
    try { localStorage.setItem("netzwerk_last_chapter", String(NR)); } catch (e) { /* ignore */ }
  }
  applyChapterShell();

  applyUrlParamsOnInit();
  // Initial Render
  renderAll();
  setTimeout(showResumeCard, 700);
})();
