(() => {
  "use strict";

  const DATA = window.KAP4_BOOK_DATA;
  if (!DATA) return;

  const CFG = DATA.config;
  const STORAGE_KEY = CFG.storageKey || "netzwerk_interactive_kap4_v1";
  const UI_KEY = "netzwerk_v2_ui_kap4";
  const TRIES_KEY = "netzwerk_v2_tries_kap4";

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
    kbPage: 44,
    ubPage: 46,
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

  let state = loadJson(STORAGE_KEY, defaultState);
  let ui = loadJson(UI_KEY, defaultUi);
  let triesMap = loadJson(TRIES_KEY, () => ({}));

  function saveTries() {
    try { localStorage.setItem(TRIES_KEY, JSON.stringify(triesMap)); } catch { /* ignore */ }
  }

  function saveState() {
    try {
      state._updatedAt = Date.now();
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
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
      if (!String(userVal).trim()) return { filled: false, ok: false };
      return { filled: true, ok: matchesAnswer(userVal, item.ans, item.alt) };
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
      ${t.transcript.map((l, idx) => `<div class="t-line" data-audio-track="${escapeHtml(t.id)}" data-line-idx="${idx}" data-seg-start="${l.start}" data-seg-end="${l.end}"><span class="t-line-play" aria-hidden="true">▶</span><span class="t-sp">${escapeHtml(l.sp)}:</span><span style="flex:1;">${escapeHtml(l.txt)}</span><span class="t-line-time">${fmtTime(l.start)}</span></div>`).join("")}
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
      ${v.lines.map(l => `<div class="t-line" data-speak-line="${escapeHtml(l.txt)}"><span class="t-sp">${escapeHtml(l.sp)}:</span><span>${escapeHtml(l.txt)}</span></div>`).join("")}
    `;
    openDrawer(`Video Szene ${v.nr} · ${v.title}`, html);
  }

  function openGrammarDrawer(gramId) {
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
      </div>
    `).join("");
    openDrawer("Grammatik · Kapitel 4", html);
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
    openDrawer("Redemittel · Kapitel 4", html);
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

  function exToolsHtml(task) {
    const chk = state.checked[task.id];
    const isFlag = Boolean(state.flagged[task.id]);
    const isHw = Boolean(state.homework[task.id]);
    const solOpen = Boolean(state.shownSol[task.id]);
    const isWriting = task.type === "writing";
    const scorePill = chk
      ? `<span class="kp-score-pill ${chk.solved ? "ok" : "partial"}">${isWriting ? (chk.solved ? "✓ Erledigt" : "Min. 15 Zeichen") : `${chk.right}/${chk.total}`}</span>`
      : "";
    const solHtml = solOpen && task.solutionText
      ? `<div class="kp-sol-drawer"><strong>Lösung:</strong> ${escapeHtml(task.solutionText)}</div>`
      : "";

    return `
      <div class="kp-ex-tools">
        <button type="button" class="kp-tool-btn is-check" data-check-task="${escapeHtml(task.id)}">${ico("check", 11)} Prüfen</button>
        <button type="button" class="kp-tool-btn" data-sol-task="${escapeHtml(task.id)}">${ico("bulb", 11)} ${solOpen ? "Ausblenden" : "Lösung"}</button>
        <button type="button" class="kp-tool-btn" data-reset-task="${escapeHtml(task.id)}" title="Zurücksetzen">${ico("rotate", 11)}</button>
        <button type="button" class="kp-tool-btn is-flag ${isFlag ? "active" : ""}" data-flag-task="${escapeHtml(task.id)}" title="Markieren">${ico("flag", 11)}</button>
        <button type="button" class="kp-tool-btn is-hw ${isHw ? "active" : ""}" data-hw-task="${escapeHtml(task.id)}" title="Hausaufgabe">${ico("bookmark", 11)}</button>
        ${task.grammarId ? `<button type="button" class="kp-tool-btn" data-open-grammar="${escapeHtml(task.grammarId)}" title="Grammatik">G</button>` : ""}
        ${task.redemittelId ? `<button type="button" class="kp-tool-btn" data-open-rede="${escapeHtml(task.redemittelId)}" title="Redemittel">${ico("chat", 11)}</button>` : ""}
        ${window.TeacherNotes ? window.TeacherNotes.buttonHtml(task.id) : ""}
        ${scorePill}
      </div>
      ${solHtml}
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

  function wordStripHtml(letter, words, taskId1c) {
    const marked = getTaskAnswerMap(taskId1c)._marked || {};
    const toks = words.map((w, i) => {
      const k = `${letter}_${i}`;
      const isM = Boolean(marked[k]);
      return `${i > 0 ? ' <span style="color:#94a3b8;">|</span> ' : ""}<span class="kp-word-tok ${isM ? "is-marked" : ""}" data-mark-tok="${escapeHtml(k)}" title="Klicken zum Markieren (1c)">${escapeHtml(w)}</span>`;
    }).join("");
    return `<div class="kp-cap-strip ${letter === "D" ? "is-top" : ""}"><span class="kp-letter-tag">${escapeHtml(letter)}</span>${toks}</div>`;
  }

  // ---------------- Print-Faithful Exercise Renderers ----------------
  const R = {};

  // --- KB S. 44–45 ---
  R.kb_1a = (t, ctx) => {
    const ans = getTaskAnswerMap(t.id);
    const chk = state.checked[t.id];
    const events = [
      { label: "die Hochzeit", idx: 0 },
      { label: "der erste Schultag", idx: 2 },
      { label: "die Führerscheinprüfung", idx: 5 },
      { label: "die Geburt von einem Kind", idx: 3 },
      { label: "der erste Platz", idx: 4 },
      { label: "neu in der Firma", idx: 1 }
    ];
    const cutoutPhotos = ctx.mode === "cutout" ? `
      <div style="display:grid;grid-template-columns:repeat(2,1fr);gap:8px;margin-bottom:8px;">
        <div class="kp-collage-tile" style="height:215px;"><img loading="lazy" decoding="async" class="zoomable-img" src="assets/kap4_v2/kb_1a_A.webp" alt="Foto A" style="object-position:top;" />${wordStripHtml("A", ["die Ringe","das Fest","das Paar","das Brautkleid","glücklich","lieben"], "kb_1c")}</div>
        <div class="kp-collage-tile" style="height:215px;"><img loading="lazy" decoding="async" class="zoomable-img" src="assets/kap4_v2/kb_1a_B.webp" alt="Foto B" />${wordStripHtml("B", ["die Firma","die Getränke","die Kollegen","das Gebäck","kennenlernen"], "kb_1c")}</div>
        <div class="kp-collage-tile" style="height:215px;"><img loading="lazy" decoding="async" class="zoomable-img" src="assets/kap4_v2/kb_1a_C.webp" alt="Foto C" style="object-position:50% 8%;" />${wordStripHtml("C", ["die Schultüte","die Überraschung","der Schulranzen","aufgeregt sein","beginnen"], "kb_1c")}</div>
        <div class="kp-collage-tile" style="height:215px;"><img loading="lazy" decoding="async" class="zoomable-img" src="assets/kap4_v2/kb_1a_D.webp" alt="Foto D" />${wordStripHtml("D", ["das Baby","die Babykleidung","süß","gratulieren","der Storch","schmücken"], "kb_1c")}</div>
        <div class="kp-collage-tile" style="height:210px;"><img loading="lazy" decoding="async" class="zoomable-img" src="assets/kap4_v2/kb_1a_E.webp" alt="Foto E" />${wordStripHtml("E", ["die Medaille","die Siegerin","der Marathon","stolz sein","laufen","gewinnen"], "kb_1c")}</div>
        <div class="kp-collage-tile" style="height:210px;"><img loading="lazy" decoding="async" class="zoomable-img" src="assets/kap4_v2/kb_1a_F.webp" alt="Foto F" />${wordStripHtml("F", ["das Auto","der Führerschein","nervös sein","die Prüfung bestehen"], "kb_1c")}</div>
      </div>` : "";
    const grid = `<div style="display:flex;flex-wrap:wrap;gap:6px 14px;margin:5px 0;">
      ${events.map(ev => {
        const res = chk && chk.perItem ? chk.perItem[ev.idx] : null;
        return `<span style="display:inline-flex;align-items:center;gap:4px;">${escapeHtml(ev.label)} ${selectBlankHtml(t.id, ev.idx, ["A","B","C","D","E","F"], ans[ev.idx], res, t.items[ev.idx].ans)}</span>`;
      }).join("")}
    </div>`;
    return wrapEx(t.id, "", `
      ${cutoutPhotos}
      <div class="kp-head"><span class="kp-num-main">1</span><span class="kp-num-sub">a</span><span class="kp-instr">Arbeiten Sie in Gruppen. Jede/r wählt ein Foto und beschreibt es. Die anderen raten: Welches Ereignis ist das?</span></div>
      ${grid}
      <div style="text-align:center;"><div class="kp-speech">Auf dem Foto ist ein Kind mit …</div></div>
    `);
  };

  R.kb_1b = (t) => {
    const ans = getTaskAnswerMap(t.id);
    const chk = state.checked[t.id];
    const opts = ["A","B","C","D","E","F"];
    return wrapEx(t.id, audioTriggerHtml(["kb_1_29", "kb_1_30", "kb_1_31"], "1.29–31"), `
      <div class="kp-head"><span class="kp-num-sub">b</span><span class="kp-instr">Hören Sie die drei Gespräche. Zu welchen Fotos passen sie?</span></div>
      <div style="display:flex;gap:18px;flex-wrap:wrap;margin:4px 0;">
        ${t.items.map((it, i) => `<span>Gespräch ${i+1}: Foto ${selectBlankHtml(t.id, i, opts, ans[i], chk?.perItem?.[i], it.ans)}</span>`).join("")}
      </div>
    `);
  };

  const KB1C_GROUPS = [
    {
      label: "Gespräch 1 (Foto E — Marathon)",
      words: ["die Medaille", "die Siegerin", "der Marathon", "stolz sein", "laufen", "gewinnen"],
      expected: ["die Medaille", "die Siegerin", "der Marathon", "stolz sein", "laufen", "gewinnen"]
    },
    {
      label: "Gespräch 2 (Foto C — Erster Schultag)",
      words: ["die Schultüte", "die Überraschung", "der Schulranzen", "aufgeregt sein", "beginnen"],
      expected: ["die Schultüte", "die Überraschung", "der Schulranzen", "aufgeregt sein", "beginnen"]
    },
    {
      label: "Gespräch 3 (Foto B — Neu in der Firma)",
      words: ["die Firma", "die Kollegen", "die Getränke", "das Gebäck", "kennenlernen"],
      expected: ["die Firma", "die Kollegen", "die Getränke"]
    }
  ];

  R.kb_1c = (t) => {
    const ans = getTaskAnswerMap(t.id);
    const chk = state.checked[t.id];
    const wordsMap = (ans._words && typeof ans._words === "object") ? ans._words : {};
    return wrapEx(t.id, "", `
      <div class="kp-head"><span class="kp-num-sub">c</span><span class="kp-instr">Hören Sie noch einmal. Welche Wörter hören Sie? Markieren Sie die Wörter bei den Fotos.</span></div>
      <div class="al-kb1c-grid">
        ${KB1C_GROUPS.map((grp, i) => {
          const res = chk?.perItem?.[i];
          const expectedAns = t.items?.[i]?.ans || "";
          let pickedList = Array.isArray(wordsMap[i]) ? wordsMap[i] : null;
          if (!pickedList) {
            pickedList = (ans[i] === expectedAns && expectedAns)
              ? grp.expected.slice()
              : grp.words.filter(w => String(ans[i] || "").includes(w));
          }
          return `<div style="background:#f8fafc;border:1px solid #e2e8f0;border-radius:5px;padding:6px 7px;">
            <div style="font-size:10.8px;font-weight:800;margin-bottom:4px;color:var(--primary-dark);">${escapeHtml(grp.label)}</div>
            <div style="display:flex;flex-direction:column;gap:3px;">
              ${grp.words.map(w => {
                const isPicked = pickedList.includes(w);
                const isExp = grp.expected.includes(w);
                let cls = isPicked ? "is-picked" : "";
                if (res) {
                  if (isExp && isPicked) cls = "is-ok";
                  else if (isExp && !isPicked) cls = "is-bad";
                  else if (!isExp && isPicked) cls = "is-bad";
                }
                return `<label class="al-kb1c-word ${cls}">
                  <input type="checkbox" data-kb1c-chk="1" data-kb1c-grp="${i}" data-kb1c-word="${escapeHtml(w)}" ${isPicked ? "checked" : ""}>
                  <span>${escapeHtml(w)}</span>
                </label>`;
              }).join("")}
            </div>
          </div>`;
        }).join("")}
      </div>
    `);
  };

  R.kb_2 = (t) => wrapEx(t.id, `<span class="kp-static-ico">${ico("chat", 15)}</span>`, `
    <div class="kp-head"><span class="kp-num-main">2</span><span class="kp-instr">Und bei Ihnen? Was feiert man auch, was nicht? Wählen Sie ein Ereignis aus 1a und berichten Sie. Zeigen Sie auch Fotos.</span></div>
    <div style="font-size:12px;color:#334155;margin:3px 0 6px;">
      Wer kommt?<br>Was machen die Leute?<br>Gibt es Essen/Musik/Geschenke/…?<br>…?
    </div>
    <div style="text-align:center;"><div class="kp-speech">Bei uns in Indonesien dauert eine Hochzeit oft drei Tage oder länger. Die Gäste …</div></div>
    ${writingPadHtml(t.id, 3, t.promptText)}
  `);

  // --- KB S. 46–47 ---
  R.kb_3a = (t) => wrapEx(t.id, "", `
    <div style="position:relative;">
      <div style="display:flex;justify-content:space-between;align-items:flex-start;gap:10px;">
        <div style="flex:1;">
          <div class="kp-head"><span class="kp-num-main">3</span><span class="kp-num-sub">a</span><span class="kp-instr">Sehen Sie die Fotos an. Welche Gefühle haben Sie in diesen Situationen?</span></div>
          <div style="font-size:12px;line-height:1.8;margin:4px 0;">
            glücklich sein ${emotionFaceSvg("happy")} <span class="kp-wb-sep">|</span>
            traurig/unglücklich sein ${emotionFaceSvg("sad")} <span class="kp-wb-sep">|</span>
            Angst haben ${emotionFaceSvg("afraid")} <span class="kp-wb-sep">|</span>
            nervös sein ${emotionFaceSvg("nervous")} <span class="kp-wb-sep">|</span>
            genervt sein ${emotionFaceSvg("annoyed")}
          </div>
        </div>
        <div class="kp-collage-tile" style="width:128px;height:112px;flex-shrink:0;">
          <img loading="lazy" decoding="async" class="zoomable-img" src="assets/kap4_v2/kb_3a_D.webp" alt="Foto D" />
          <span class="kp-letter-tag" style="top:auto;bottom:4px;left:4px;">D</span>
        </div>
      </div>
      <div style="display:grid;grid-template-columns:1fr 1fr 1fr 0.95fr;gap:6px;margin:6px 0;">
        ${[["A","kb_3a_A.webp"],["B","kb_3a_B.webp"],["C","kb_3a_C.webp"],["E","kb_3a_E.webp"]].map(([lt, fn]) => `
          <div class="kp-collage-tile" style="height:108px;">
            <img loading="lazy" decoding="async" class="zoomable-img" src="assets/kap4_v2/${fn}" alt="Foto ${lt}" />
            <span class="kp-letter-tag" style="top:auto;bottom:4px;left:4px;">${lt}</span>
          </div>`).join("")}
      </div>
      <div style="text-align:center;"><div class="kp-speech">In Situation A bin ich …</div></div>
      ${writingPadHtml(t.id, 2, t.promptText)}
    </div>
  `);

  R.kb_3b = (t) => {
    const ans = getTaskAnswerMap(t.id);
    const chk = state.checked[t.id];
    return wrapEx(t.id, "", `
      <div class="kp-head"><span class="kp-num-sub">b</span><span class="kp-instr">Was passt zusammen? Ordnen Sie zu.</span></div>
      <div style="display:grid;grid-template-columns:1fr 1fr;gap:16px;margin-top:4px;">
        <div>${t.items.map((it, i) => `<div style="margin-bottom:4px;">${escapeHtml(it.q)} ${selectBlankHtml(t.id, i, ["A","B","C","D","E"], ans[i], chk?.perItem?.[i], it.ans)}</div>`).join("")}</div>
        <div>${t.rightCol.map(r => `<div style="margin-bottom:4px;"><strong>${escapeHtml(r.k)}</strong> ${escapeHtml(r.txt)}</div>`).join("")}</div>
      </div>
    `);
  };

  R.kb_3c = (t) => {
    const ans = getTaskAnswerMap(t.id);
    const chk = state.checked[t.id];
    return wrapEx(t.id, "", `
      <div class="kp-head"><span class="kp-num-sub">c</span><span class="kp-instr">Ergänzen Sie die Sätze. Wo stehen die Verben?</span></div>
      <div class="kp-gbox">
        <span class="kp-g-badge">G</span>
        <div class="kp-g-title">Nebensatz mit <em>wenn</em></div>
        <div style="display:grid;grid-template-columns:1fr 1fr;gap:10px;font-size:11.6px;">
          <div>
            <div style="font-weight:700;margin-bottom:3px;">Hauptsatz</div>
            <div class="kp-pos2-cell">
              <span class="kp-pos2-wm">2</span>
              <div class="kp-pos2-fg" style="display:grid;grid-template-columns:36px 50px 1fr;gap:2px;">
                <span>Ich</span><span class="kp-verb-o">bin</span><span>nervös,</span>
                <span>Ich</span><span class="kp-verb-o">bin</span><span>glücklich,</span>
                <span>Ich</span><span class="kp-verb-o">habe</span><span>Angst,</span>
                <span></span><span style="color:#64748b;font-size:10.5px;">Verb</span><span></span>
              </div>
            </div>
          </div>
          <div>
            <div style="font-weight:700;margin-bottom:3px;">Nebensatz</div>
            <div style="display:grid;grid-template-columns:42px 32px 1fr 78px;gap:2px;">
              <strong>wenn</strong><span>ich</span><span>eine Prüfung</span><span class="kp-verb-o">habe.</span>
              <strong>wenn</strong><span>ich</span><span>mit Freunden</span><span class="kp-verb-o">feiern kann.</span>
              <strong>wenn</strong><span>ich</span><span>einen Horrorfilm</span><span class="kp-verb-o">sehe.</span>
              <em>wenn</em><span style="color:#64748b;font-size:10.5px;">Subjekt</span><span></span><span style="color:#64748b;font-size:10.5px;">Satzende: Verb</span>
            </div>
          </div>
          <div>
            <div style="font-weight:700;margin-bottom:3px;">Nebensatz</div>
            <div style="font-size:11.4px;line-height:1.8;">
              <strong>Wenn</strong> ich eine Prüfung <span class="kp-verb-o">habe,</span><br>
              <strong>Wenn</strong> ich mit Freunden <span class="kp-verb-o">feiern kann,</span><br>
              ${blankHtml(t.id, 1, ans[1], "lg", "Wenn ich einen Horrorfilm sehe", chk?.perItem?.[1], t.items[1].ans)}<br>
              <span style="color:#64748b;font-size:10.5px;"><em>wenn</em> &nbsp; Subjekt &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; Satzende: Verb</span>
            </div>
          </div>
          <div>
            <div style="font-weight:700;margin-bottom:3px;">Hauptsatz</div>
            <div class="kp-pos2-cell">
              <span class="kp-pos2-wm" style="left:56px;">2</span>
              <div class="kp-pos2-fg" style="font-size:11.4px;line-height:1.8;">
                (dann) <span class="kp-verb-o">bin</span> ich nervös.<br>
                (dann) ${blankHtml(t.id, 0, ans[0], "md", "bin ich glücklich", chk?.perItem?.[0], t.items[0].ans)}.<br>
                (dann) <span class="kp-verb-o">habe</span> ich Angst.<br>
                <span style="color:#64748b;font-size:10.5px;padding-left:44px;">Verb</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    `);
  };

  R.kb_3d = (t) => wrapEx(t.id, `${videoTriggerHtml("vid_g9_11", "9–11")}${onlineTriggerHtml("ou_1", "Online 1")}`, `
    <div class="kp-head"><span class="kp-num-sub">d</span><span class="kp-instr">Und Sie? Ergänzen Sie die Sätze und vergleichen Sie.</span></div>
    <div style="display:grid;grid-template-columns:1fr 1fr;gap:4px 16px;font-size:11.8px;margin-bottom:4px;">
      <div>1. Ich bin glücklich, wenn …</div><div>4. Wenn das Wetter schön ist, …</div>
      <div>2. Wenn ich Geburtstag habe, dann …</div><div>5. Ich bin traurig, wenn …</div>
      <div>3. Ich bin genervt, wenn …</div><div>6. Wenn …, muss ich lachen.</div>
    </div>
    ${writingPadHtml(t.id, 2, t.promptText)}
  `);

  R.kb_3e = (t) => wrapEx(t.id, "", `
    <div class="kp-head"><span class="kp-num-sub">e</span><span class="kp-instr">Was machen Sie, wenn …? Arbeiten Sie zu zweit. Fragen und antworten Sie.</span></div>
    <div style="font-size:11.6px;line-height:1.55;color:#334155;margin-bottom:6px;">
      Urlaub haben | zu spät kommen | dein Handy nicht finden | am Nachmittag müde sein | Kopfschmerzen haben | ein Freund / eine Freundin Geburtstag haben | einen Test schreiben müssen | schlechte Laune haben | das Wetter am Wochenende schön sein | zu einer Hochzeit gehen
    </div>
    <div style="display:flex;gap:20px;justify-content:center;flex-wrap:wrap;margin-bottom:4px;">
      <div class="kp-speech">Was machst du, wenn du Urlaub hast?</div>
      <div class="kp-speech">Wenn ich Urlaub habe, besuche ich meine Familie.</div>
    </div>
    ${writingPadHtml(t.id, 2, t.promptText)}
  `);

  R.kb_4a = (t) => {
    const ans = getTaskAnswerMap(t.id);
    const chk = state.checked[t.id];
    const opts = ["A","B","C","fehlt"];
    return wrapEx(t.id, "", `
      <div class="kp-head"><span class="kp-num-main">4</span><span class="kp-num-sub">a</span><span class="kp-instr">Herzlichen Glückwunsch. Lesen Sie die Karten und ordnen Sie sie den Themen zu. Welche Karte fehlt?</span></div>
      <div style="display:grid;grid-template-columns:1fr 1fr;gap:4px 18px;margin:4px 0 8px;">
        ${t.items.map((it, i) => `<div>${escapeHtml(it.label.replace(/^(\d+\.\s*)/, "$1"))} → ${selectBlankHtml(t.id, i, opts, ans[i], chk?.perItem?.[i], it.ans)}</div>`).join("")}
      </div>
      <div style="display:grid;grid-template-columns:1.05fr 0.92fr 1fr;gap:8px;">
        ${[["A","kb_4a_A.webp","Karte A · Julia & Nils"],["B","kb_4a_B.webp","Karte B · Pia und Jan"],["C","kb_4a_C.webp","Karte C · Liebes Brautpaar"]].map(([lt, fn, cap]) => `
          <div style="border:1px solid #cbd5e1;background:#fff;">
            <img loading="lazy" decoding="async" class="zoomable-img" src="assets/kap4_v2/${fn}" alt="${escapeHtml(cap)}" style="width:100%;height:215px;object-fit:contain;background:#fff;display:block;cursor:zoom-in;" />
          </div>`).join("")}
      </div>
    `);
  };

  R.kb_4b = (t) => {
    const ans = getTaskAnswerMap(t.id);
    const chk = state.checked[t.id];
    const cols = t.colLabels;
    return wrapEx(t.id, "", `
      <div class="kp-head"><span class="kp-num-sub">b</span><span class="kp-instr">Markieren Sie Ausdrücke in den Karten und ordnen Sie sie zu.</span></div>
      <div class="kp-tip-box" style="border-color:#64748b;">
        <span class="kp-dark-badge" style="background:var(--klett-green);">${ico("pen", 12)}</span>
        <div style="display:grid;grid-template-columns:1fr 1fr;gap:8px 14px;font-size:11.4px;">
          <div><strong>Glückwünsche aussprechen</strong><div style="color:#475569;">Viel Glück!</div></div>
          <div><strong>sich bedanken</strong><div style="color:#475569;">Danke! / Danke sehr! / Danke schön für …</div></div>
        </div>
        <div style="margin-top:6px;border-top:1px dashed #cbd5e1;padding-top:5px;">
          ${t.rows.map((r, i) => {
            const res = chk?.perItem?.[i];
            return `<div style="display:flex;justify-content:space-between;align-items:center;gap:6px;margin-bottom:3px;font-size:11.2px;">
              <span>${escapeHtml(r.label)}</span>
              <span style="display:inline-flex;gap:3px;flex-shrink:0;">
                ${cols.map((c, ci) => {
                  const sel = ans[i] === c;
                  const cls = res ? (c === r.ans ? "is-right" : (sel ? "is-wrong" : "")) : (sel ? "selected" : "");
                  return `<button type="button" class="kp-choice-chip ${cls}" style="padding:1px 6px;font-size:10.5px;" data-choice-task="${t.id}" data-item-idx="${i}" data-choice-val="${escapeHtml(c)}">${ci === 0 ? "Glückwunsch" : "Dank"}</button>`;
                }).join("")}
              </span>
            </div>`;
          }).join("")}
        </div>
      </div>
    `);
  };

  R.kb_4c = (t) => wrapEx(t.id, `<span class="kp-static-ico">${ico("chat", 14)}</span>`, `
    <div class="kp-head"><span class="kp-num-sub">c</span><span class="kp-instr">Ihre Familie hat Karte A bekommen. Erzählen Sie in Ihrer Sprache: Was steht auf der Karte?</span></div>
    ${writingPadHtml(t.id, 1, t.promptText)}
  `);

  R.kb_4d = (t) => wrapEx(t.id, `<span class="kp-static-ico">${ico("pen", 14)}</span>`, `
    <div class="kp-head"><span class="kp-num-sub">d</span><span class="kp-instr">Wählen Sie eine Situation und schreiben Sie eine Karte oder Mail.</span></div>
    <div style="font-size:11.6px;line-height:1.45;margin-bottom:4px;">
      1. Sie schreiben einem Freund / einer Freundin zum Geburtstag und gratulieren ihm/ihr.<br>
      2. Ein Freund / Eine Freundin hat Sie zu einer Geburtstagsparty eingeladen, aber Sie können nicht kommen.<br>
      3. Sie hatten Geburtstag und möchten sich bei Ihren Freunden für die Geschenke bedanken.
    </div>
    ${writingPadHtml(t.id, 2, t.promptText)}
  `);

  // --- KB S. 48–49 ---
  R.kb_5a = (t) => wrapEx(t.id, "", `
    <div class="kp-head"><span class="kp-num-main">5</span><span class="kp-num-sub">a</span><span class="kp-instr">Wo und wie feiern Sie ein Fest, zum Beispiel Ihren Geburtstag? Sprechen Sie im Kurs.</span></div>
    <div style="display:grid;grid-template-columns:repeat(4,1fr);gap:8px;margin:6px 0;">
      ${[
        ["Wo?", "zu Hause<br>&nbsp;&nbsp;in einem Club<br>in einem Restaurant<br>&nbsp;&nbsp;im Park<br>&nbsp;&nbsp;&nbsp;&nbsp;…"],
        ["Wann?", "am Wochenende<br>&nbsp;&nbsp;abends<br>am Nachmittag<br><br>&nbsp;&nbsp;&nbsp;&nbsp;…"],
        ["Wer?", "mit der Familie<br>&nbsp;&nbsp;mit Freunden<br>mit Kollegen<br><br>&nbsp;&nbsp;&nbsp;&nbsp;…"],
        ["Was?", "etwas mitbringen<br>&nbsp;&nbsp;&nbsp;&nbsp;kochen<br>Essen bestellen<br>&nbsp;&nbsp;tanzen<br>&nbsp;&nbsp;&nbsp;Musik spielen"]
      ].map(([h, body]) => `<div style="border:1px solid #94a3b8;padding:6px 8px;font-size:11.2px;background:#fff;"><strong>${h}</strong><br>${body}</div>`).join("")}
    </div>
    <div style="text-align:center;"><div class="kp-speech">Wenn ich Geburtstag habe, feiere ich mit …</div></div>
    ${writingPadHtml(t.id, 2, t.promptText)}
  `);

  R.kb_5b = (t) => {
    const ans = getTaskAnswerMap(t.id);
    const chk = state.checked[t.id];
    return wrapEx(t.id, audioTriggerHtml(["kb_1_32"], "1.32"), `
      <div class="kp-head"><span class="kp-num-sub">b</span><span class="kp-instr">Hören Sie das Gespräch von Tim und Alia. Was ist das Problem? Was machen sie?</span></div>
      <div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-top:4px;">
        ${t.items.map((it, i) => {
          const res = chk?.perItem?.[i];
          return `<div style="border:1px solid #e2e8f0;border-radius:4px;padding:5px 7px;">
            <div style="font-size:11px;font-weight:700;margin-bottom:3px;">${escapeHtml(it.q)}</div>
            <div style="display:flex;flex-direction:column;gap:2px;">
              ${it.opts.map(o => {
                const sel = ans[i] === o;
                const cls = res ? (o === it.ans ? "is-right" : (sel ? "is-wrong" : "")) : (sel ? "selected" : "");
                return `<button type="button" class="kp-choice-chip ${cls}" data-choice-task="${t.id}" data-item-idx="${i}" data-choice-val="${escapeHtml(o)}">${escapeHtml(o)}</button>`;
              }).join("")}
            </div>
          </div>`;
        }).join("")}
      </div>
    `);
  };

  R.kb_5c = (t) => {
    const ans = getTaskAnswerMap(t.id);
    const chk = state.checked[t.id];
    return wrapEx(t.id, "", `
      <div class="kp-head"><span class="kp-num-sub">c</span><span class="kp-instr">Hören Sie noch einmal. Zu wem passen die Sätze: Tim (T), Alia (A) oder beide (T/A)? Notieren Sie.</span></div>
      <div style="display:flex;gap:12px;align-items:flex-start;">
        <div style="flex:1;">
          ${t.rows.map((r, i) => `
            <div style="margin-bottom:3px;font-size:11.6px;">
              ${selectBlankHtml(t.id, i, ["T","A","T/A"], ans[i], chk?.perItem?.[i], r.ans)}
              <span>${escapeHtml(r.label)}</span>
            </div>`).join("")}
        </div>
        <img loading="lazy" decoding="async" class="zoomable-img" src="assets/kap4_v2/kb_5c_tim.webp" alt="Tim am Telefon" style="width:105px;height:145px;object-fit:contain;flex-shrink:0;cursor:zoom-in;" />
      </div>
    `);
  };

  R.kb_6a = (t) => {
    const ans = getTaskAnswerMap(t.id);
    const chk = state.checked[t.id];
    return wrapEx(t.id, "", `
      <div style="display:grid;grid-template-columns:1fr 1.25fr;gap:12px;align-items:start;">
        <div>
          <div class="kp-head"><span class="kp-num-main">6</span><span class="kp-num-sub">a</span><span class="kp-instr">Markieren Sie das Subjekt und das Reflexivpronomen (<em>mich, dich, …</em>) in den Sätzen in 5c. Ergänzen Sie dann die Regel.</span></div>
        </div>
        <div class="kp-gbox" style="margin:0;">
          <span class="kp-g-badge">G</span>
          <div class="kp-g-title">reflexive Verben</div>
          <div style="display:grid;grid-template-columns:1fr 1fr;gap:6px 12px;font-size:11.6px;">
            <div><strong>ich</strong> erinnere ${blankHtml(t.id, 0, ans[0], "sm", "", chk?.perItem?.[0], t.items[0].ans)}</div>
            <div><strong>wir</strong> treffen ${blankHtml(t.id, 3, ans[3], "sm", "", chk?.perItem?.[3], t.items[3].ans)}</div>
            <div><strong>du</strong> entscheidest ${blankHtml(t.id, 1, ans[1], "sm", "", chk?.perItem?.[1], t.items[1].ans)}</div>
            <div><strong>ihr</strong> freut <strong>euch</strong></div>
            <div><strong>er/es/sie</strong> ärgert ${blankHtml(t.id, 2, ans[2], "sm", "", chk?.perItem?.[2], t.items[2].ans)}</div>
            <div><strong>sie/Sie</strong> unterhalten ${blankHtml(t.id, 4, ans[4], "sm", "", chk?.perItem?.[4], t.items[4].ans)}</div>
          </div>
        </div>
      </div>
    `);
  };

  R.kb_6b = (t) => wrapEx(t.id, `<span class="kp-static-ico">${ico("chat", 14)}</span>`, `
    <div style="display:grid;grid-template-columns:1fr 1.15fr;gap:10px;align-items:center;">
      <div>
        <div class="kp-head"><span class="kp-num-sub">b</span><span class="kp-instr">Gibt es in Ihrer Sprache auch reflexive Verben? Vergleichen Sie.</span></div>
      </div>
      <div class="kp-speech" style="margin:0;">Also, ich spreche Italienisch. Wir haben auch reflexive Verben, aber andere, zum Beispiel „heißen“: „Mi chiamo Lara.“ – „Ich heiße Lara.“</div>
    </div>
    ${writingPadHtml(t.id, 1, t.promptText)}
  `);

  R.kb_6c = (t) => {
    const ans = getTaskAnswerMap(t.id);
    const chk = state.checked[t.id];
    return wrapEx(t.id, onlineTriggerHtml("ou_2", "Online 2"), `
      <div class="kp-head"><span class="kp-num-sub">c</span><span class="kp-instr">Ergänzen Sie zu zweit die Dialoge und lesen Sie sie vor. Es gibt mehrere Möglichkeiten.</span></div>
      ${wordBankHtml(t.id, t.wordBank)}
      <div style="font-size:11.6px;line-height:1.6;">
        <div>1. ○ Schön, dass ihr alle da seid. ${blankHtml(t.id, 0, ans[0], "md", "", chk?.perItem?.[0], t.items[0].ans)}!<br>&nbsp;&nbsp;&nbsp;● Vielen Dank für die Einladung.</div>
        <div>2. ○ Rehan hat abgesagt. Er ist krank und ${blankHtml(t.id, 1, ans[1], "md", "", chk?.perItem?.[1], t.items[1].ans)}.<br>&nbsp;&nbsp;&nbsp;● Oh, schade! Hoffentlich wird er schnell gesund, dann ${blankHtml(t.id, 2, ans[2], "md", "", chk?.perItem?.[2], t.items[2].ans)}.</div>
        <div>3. ○ Kommst du auch zur Party von Tim? Ich ${blankHtml(t.id, 3, ans[3], "md", "", chk?.perItem?.[3], t.items[3].ans)} gut an seine Party letztes Jahr.<br>&nbsp;&nbsp;&nbsp;● Keine Ahnung. Meine Schwester feiert auch. Wohin soll ich gehen? ${blankHtml(t.id, 4, ans[4], "lg", "", chk?.perItem?.[4], t.items[4].ans)}.</div>
        <div>4. ○ Vielen Dank für die Einladung. Leider müssen wir jetzt gehen. Also ${blankHtml(t.id, 5, ans[5], "md", "", chk?.perItem?.[5], t.items[5].ans)}.<br>&nbsp;&nbsp;&nbsp;● Schön, dass ihr da wart!</div>
      </div>
    `);
  };

  R.kb_7 = (t) => wrapEx(t.id, "", `
    <div class="kp-head"><span class="kp-num-main">7</span><span class="kp-num-sub">a</span><span class="kp-instr">Und Sie? Wählen Sie vier Fragen. Gehen Sie durch den Kursraum und fragen Sie verschiedene Personen.</span></div>
    <div style="display:grid;grid-template-columns:1fr 1fr;gap:2px 16px;font-size:11.6px;margin-bottom:6px;">
      <div>1. Mit wem triffst du dich oft?</div><div>5. Wann freust du dich?</div>
      <div>2. Mit wem streitest du dich manchmal?</div><div>6. Wann ruhst du dich aus?</div>
      <div>3. Wann ärgerst du dich?</div><div>7. Mit wem unterhältst du dich gerne?</div>
      <div>4. Wann langweilst du dich?</div><div>8. Bei wem hast du dich heute schon bedankt?</div>
    </div>
    <div style="display:flex;align-items:center;gap:14px;flex-wrap:wrap;">
      <div class="kp-head" style="margin:0;"><span class="kp-num-sub">b</span><span class="kp-instr">Berichten Sie im Kurs.</span></div>
      <div class="kp-speech" style="margin:0;">Aynur trifft sich oft mit ihrer Freundin.</div>
    </div>
    ${writingPadHtml(t.id, 2, t.promptText)}
  `);

  R.kb_8a = (t) => {
    const ans = getTaskAnswerMap(t.id);
    const chk = state.checked[t.id];
    return wrapEx(t.id, audioTriggerHtml(["kb_1_33", "kb_1_34"], "1.33–34"), `
      <div style="display:flex;justify-content:space-between;align-items:center;gap:10px;flex-wrap:wrap;">
        <div class="kp-head" style="flex:1;"><span class="kp-num-main">8</span><span class="kp-num-sub">a</span><span class="kp-instr">Hören Sie die Gespräche. Wer freut sich, wem tut etwas leid? Warum? Erzählen Sie.</span></div>
        <div class="kp-speech" style="margin:0;">Gespräch A: Der Mann …</div>
      </div>
      <div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-top:6px;">
        ${t.items.map((it, i) => {
          const res = chk?.perItem?.[i];
          return `<div style="border:1px solid #e2e8f0;border-radius:4px;padding:5px 7px;">
            <div style="font-size:11px;font-weight:700;margin-bottom:3px;">${escapeHtml(it.q)}</div>
            <div style="display:flex;flex-direction:column;gap:2px;">
              ${it.opts.map(o => {
                const sel = ans[i] === o;
                const cls = res ? (o === it.ans ? "is-right" : (sel ? "is-wrong" : "")) : (sel ? "selected" : "");
                return `<button type="button" class="kp-choice-chip ${cls}" data-choice-task="${t.id}" data-item-idx="${i}" data-choice-val="${escapeHtml(o)}">${escapeHtml(o)}</button>`;
              }).join("")}
            </div>
          </div>`;
        }).join("")}
      </div>
    `);
  };

  R.kb_8b = (t) => {
    const ans = getTaskAnswerMap(t.id);
    const chk = state.checked[t.id];
    const groups = [
      { title: "Freude ausdrücken", range: [0, 5] },
      { title: "Bedauern ausdrücken", range: [5, 9] },
      { title: "beruhigen", range: [9, 13] }
    ];
    return wrapEx(t.id, `${videoTriggerHtml("vid_rc4", "R1")}${onlineTriggerHtml("ou_3", "Online 3")}`, `
      <div class="kp-head"><span class="kp-num-sub">b</span><span class="kp-instr">Hören Sie noch einmal. Welche Ausdrücke hören Sie in welchem Gespräch? Notieren Sie A oder B.</span></div>
      <div class="kp-rede-box" style="margin-top:12px;">
        <span class="kp-rede-badge">${ico("chat", 13)}</span>
        <div style="display:grid;grid-template-columns:1fr 1.15fr 1fr;gap:8px;font-size:11.1px;">
          ${groups.map(g => `
            <div>
              <div style="font-weight:800;margin-bottom:4px;">${g.title}</div>
              ${t.rows.slice(g.range[0], g.range[1]).map((r, offset) => {
                const idx = g.range[0] + offset;
                const txt = r.label.replace(/^[^·]+·\s*/, "");
                return `<div style="margin-bottom:4px;">${escapeHtml(txt)} ${selectBlankHtml(t.id, idx, ["A","B"], ans[idx], chk?.perItem?.[idx], r.ans)}</div>`;
              }).join("")}
            </div>`).join("")}
        </div>
      </div>
    `);
  };

  R.kb_8c = (t) => wrapEx(t.id, "", `
    <div class="kp-head"><span class="kp-num-sub">c</span><span class="kp-instr">Arbeiten Sie zu zweit. Wählen Sie eine Situation und schreiben Sie ein Gespräch. Verwenden Sie die Ausdrücke aus 8b. Spielen Sie dann Ihr Gespräch im Kurs vor.</span></div>
    <div style="display:grid;grid-template-columns:1fr 1fr 1.05fr;gap:8px;align-items:start;margin-top:4px;">
      <div>
        <img loading="lazy" decoding="async" class="zoomable-img" src="assets/kap4_v2/kb_8c_party.webp" alt="Situation 1" style="width:100%;height:100px;object-fit:cover;cursor:zoom-in;" />
        <div style="font-size:10.8px;color:#334155;">zu spät sein | ein Geschenk haben | sich freuen</div>
      </div>
      <div>
        <img loading="lazy" decoding="async" class="zoomable-img" src="assets/kap4_v2/kb_8c_glas.webp" alt="Situation 2" style="width:100%;height:100px;object-fit:cover;cursor:zoom-in;" />
        <div style="font-size:10.8px;color:#334155;">Glas auf den Teppich fallen | alles sauber machen | peinlich sein</div>
      </div>
      <div class="kp-gut-box" style="margin:6px 0 0;">
        <span class="kp-dark-badge">“”</span>
        <div style="display:flex;align-items:center;justify-content:space-between;gap:4px;margin-bottom:3px;">
          <strong style="font-size:11px;">Gut gesagt: Wie unangenehm!</strong>
          ${audioTriggerHtml(["kb_1_35"], "1.35")}
        </div>
        <div style="font-size:11px;line-height:1.45;">
          Oh, ist das peinlich!<br>
          Das ist mir so unangenehm!<br>
          Das tut mir schrecklich leid!
        </div>
      </div>
    </div>
    ${writingPadHtml(t.id, 2, t.promptText)}
  `);

  R.kb_9a = (t) => {
    const ans = getTaskAnswerMap(t.id);
    const chk = state.checked[t.id];
    return wrapEx(t.id, audioTriggerHtml(["kb_1_36"], "1.36"), `
      <div class="kp-head"><span class="kp-num-main">9</span><span class="kp-num-sub">a</span><span class="kp-instr">Emotionales Sprechen. Wie klingt das? Hören Sie und notieren Sie: fröhlich, traurig, gestresst, ärgerlich.</span></div>
      ${wordBankHtml(t.id, t.wordBank)}
      <div style="display:grid;grid-template-columns:repeat(4,1fr);gap:8px;font-size:11.6px;">
        ${t.items.map((it, i) => `<div>${i+1}. ${blankHtml(t.id, i, ans[i], "sm", "", chk?.perItem?.[i], it.ans)}</div>`).join("")}
      </div>
    `);
  };

  R.kb_9b = (t) => {
    const ans = getTaskAnswerMap(t.id);
    const chk = state.checked[t.id];
    return wrapEx(t.id, audioTriggerHtml(["kb_1_37"], "1.37"), `
      <div class="kp-head"><span class="kp-num-sub">b</span><span class="kp-instr">Hören Sie. Erkennen Sie die Emotion? Notieren Sie die Nummer.</span></div>
      <div style="display:grid;grid-template-columns:repeat(4,1fr);gap:8px;font-size:11.6px;margin-top:3px;">
        ${t.items.map((it, i) => `<div>${escapeHtml(it.label)} ${selectBlankHtml(t.id, i, ["1","2","3","4"], ans[i], chk?.perItem?.[i], it.ans)}</div>`).join("")}
      </div>
    `);
  };

  R.kb_9c = (t) => wrapEx(t.id, audioTriggerHtml(["kb_1_38"], "1.38"), `
    <div class="kp-head"><span class="kp-num-sub">c</span><span class="kp-instr">Hören Sie und sprechen Sie nach.</span></div>
    <div style="display:grid;grid-template-columns:repeat(3,1fr);gap:2px 16px;font-size:11.6px;margin-bottom:6px;">
      <div>1. Wie toll!</div><div>3. Wie schön!</div><div>5. Super!</div>
      <div>2. Na und?</div><div>4. Wie schade!</div><div>6. Das tut mir leid!</div>
    </div>
    <div class="kp-head"><span class="kp-num-sub">d</span><span class="kp-instr">Notieren Sie einen Satz. Sprechen Sie Ihren Satz mit Emotion. Die anderen raten die Emotion.</span></div>
    <div class="kp-blue-ink" style="margin-bottom:3px;">Ich suche ein Geschenk.</div>
    ${writingPadHtml(t.id, 1, t.promptText)}
  `);

  // --- KB S. 50–51 ---
  R.kb_10a = (t) => {
    const ans = getTaskAnswerMap(t.id);
    const chk = state.checked[t.id];
    const navTabs = ["Home","Programm","Segelsport","Regatta","Anfahrt","Gästebuch","Links","Kontakt"];
    return wrapEx(t.id, "", `
      <div class="kp-head"><span class="kp-num-main">10</span><span class="kp-num-sub">a</span><span class="kp-instr">Lesen Sie die Texte und ordnen Sie die Fotos zu.</span></div>
      <div class="kp-win" style="padding:10px 12px;">
        <span class="kp-win-x">×</span>
        <div style="text-align:center;margin-bottom:6px;">
          <div style="font-size:26px;font-weight:500;color:#274469;letter-spacing:0.03em;line-height:1;">Kieler Woche</div>
          <svg width="100%" height="12" viewBox="0 0 600 12" preserveAspectRatio="none"><path d="M0 6 Q 15 0 30 6 T 60 6 T 90 6 T 120 6 T 150 6 T 180 6 T 210 6 T 240 6 T 270 6 T 300 6 T 330 6 T 360 6 T 390 6 T 420 6 T 450 6 T 480 6 T 510 6 T 540 6 T 570 6 T 600 6" fill="none" stroke="#47668a" stroke-width="1.6"/></svg>
        </div>
        <div style="display:grid;grid-template-columns:112px 1fr;gap:12px;">
          <div style="display:flex;flex-direction:column;gap:5px;padding-top:4px;">
            ${navTabs.map(n => `<div style="background:#94a3b8;color:#fff;font-size:11px;font-weight:700;padding:2px 8px;text-align:right;">${n}</div>`).join("")}
          </div>
          <div style="font-size:11.6px;line-height:1.42;">
            <div style="font-style:italic;margin-bottom:8px;">Jedes Jahr im Juni findet in Norddeutschland die <strong>Kieler Woche</strong> statt. Sie ist weltweit bekannt und ca. drei Millionen Besucher kommen zu diesem Ereignis nach Kiel.</div>
            ${t.items.map((it, i) => `
              <div style="display:flex;gap:8px;align-items:flex-start;margin-bottom:6px;">
                <span style="flex-shrink:0;">${selectBlankHtml(t.id, i, ["A","B","C","D","E"], ans[i], chk?.perItem?.[i], it.ans)}</span>
                <span>${escapeHtml(it.q.replace(/^\d+\.\s*/, ""))}</span>
              </div>`).join("")}
          </div>
        </div>
        <div style="display:grid;grid-template-columns:repeat(5,1fr);gap:4px;margin-top:8px;">
          ${["A","B","C","D","E"].map(lt => `
            <div class="kp-collage-tile" style="height:105px;">
              <img loading="lazy" decoding="async" class="zoomable-img" src="assets/kap4_v2/kb_10a_${lt}.webp" alt="Kieler Woche ${lt}" />
              <span class="kp-letter-tag" style="top:auto;bottom:3px;left:3px;">${lt}</span>
            </div>`).join("")}
        </div>
      </div>
    `);
  };

  R.kb_10b = (t) => {
    const ans = getTaskAnswerMap(t.id);
    const chk = state.checked[t.id];
    return wrapEx(t.id, audioTriggerHtml(["kb_1_39"], "1.39"), `
      <div class="kp-head"><span class="kp-num-sub">b</span><span class="kp-instr">Hören Sie das Gespräch. Was hat den Personen auf der Kieler Woche gut gefallen, was nicht so gut? Machen Sie Notizen und vergleichen Sie zu zweit.</span></div>
      <div style="display:grid;grid-template-columns:1fr 1fr;gap:4px 12px;margin-top:4px;font-size:11px;">
        ${t.rows.map((r, i) => {
          const res = chk?.perItem?.[i];
          return `<div style="display:flex;justify-content:space-between;align-items:center;gap:4px;background:#f8fafc;padding:3px 6px;border-radius:4px;">
            <span>${escapeHtml(r.label)}</span>
            <span style="display:inline-flex;gap:2px;flex-shrink:0;">
              ${[["gut gefallen","👍"],["nicht so gut gefallen","👎"]].map(([v, sym]) => {
                const sel = ans[i] === v;
                const cls = res ? (v === r.ans ? "is-right" : (sel ? "is-wrong" : "")) : (sel ? "selected" : "");
                return `<button type="button" class="kp-choice-chip ${cls}" style="padding:1px 5px;" data-choice-task="${t.id}" data-item-idx="${i}" data-choice-val="${escapeHtml(v)}">${sym}</button>`;
              }).join("")}
            </span>
          </div>`;
        }).join("")}
      </div>
    `);
  };

  R.kb_10c = (t) => wrapEx(t.id, `<span class="kp-static-ico">${ico("book", 14)}</span>`, `
    <div class="kp-head"><span class="kp-num-sub">c</span><span class="kp-instr">Möchten Sie die Kieler Woche besuchen? Warum (nicht)?</span></div>
    <div class="kp-head" style="margin-top:6px;"><span class="kp-num-sub">d</span><span class="kp-instr">Recherchieren Sie Informationen zu einem anderen Fest in D-A-CH. Gestalten Sie ein Plakat und präsentieren Sie wichtige Informationen und Fotos im Kurs.</span></div>
    <div style="display:grid;grid-template-columns:0.85fr 1.25fr;gap:12px;align-items:start;margin-top:6px;">
      <div style="font-size:11.3px;line-height:1.5;color:#334155;">
        Konstanzer Seenachtfest |<br>Donauinselfest in Wien |<br>Schwedenfest in Wismar |<br>Hamburger Hafengeburtstag |<br>Samba-Festival in Coburg |<br>Street Parade in Zürich |<br>Tollwood in München |<br>Klassikfestival in Luzern |<br>…
      </div>
      <div class="kp-rede-box" style="margin:6px 0 0;">
        <span class="kp-rede-badge">${ico("chat", 13)}</span>
        <div style="font-weight:800;font-size:11.5px;margin-bottom:3px;">über ein Ereignis / eine Veranstaltung sprechen</div>
        <div style="font-size:11.2px;line-height:1.45;">
          … ist bekannt für …<br>
          … findet immer im Juni/Herbst/… statt.<br>
          … Menschen besuchen die Veranstaltung.<br>
          Man kann dort … sehen/machen/essen/hören/…<br>
          Es gibt dort (immer) …<br>
          … endet mit …<br>
          … macht (sicher) Spaß, weil …<br>
          Das Fest / Die Veranstaltung ist kostenlos. / Ein Ticket kostet …
        </div>
      </div>
    </div>
    ${writingPadHtml(t.id, 2, t.promptText)}
  `);

  R.kb_11a = (t) => {
    const ans = getTaskAnswerMap(t.id);
    const chk = state.checked[t.id];
    return wrapEx(t.id, onlineTriggerHtml("ou_4", "Online 4"), `
      <div class="kp-head"><span class="kp-num-main">11</span><span class="kp-num-sub">a</span><span class="kp-instr">Paula und Chandan schreiben Blogs über ihr Leben im Ausland. Arbeiten Sie zu viert. Lesen Sie jeweils zu zweit einen Text und notieren Sie: Wo ist die Person? Was macht sie dort? Was gefällt ihr (nicht)?</span></div>
      <div class="kp-win" style="font-size:11.5px;line-height:1.44;padding:12px 28px 12px 14px;">
        <span class="kp-win-x">×</span>
        <div style="position:relative;margin-bottom:12px;">
          <img loading="lazy" decoding="async" class="zoomable-img" src="assets/kap4_v2/kb_11a_paula.webp" alt="Paula" style="float:left;width:128px;height:136px;object-fit:cover;margin:0 12px 6px 0;cursor:zoom-in;" />
          <strong>Paula, 29 Jahre</strong> &nbsp; Ich wollte schon lange ins Ausland und jetzt bin ich seit zwei Monaten in Argentinien. Es ist echt aufregend. Ich arbeite in einer Sprachschule und unterrichte Deutsch. Die Arbeit macht viel Spaß. Im Kurs ist es oft lustig und wir sprechen viel. Manchmal vermisse ich meine Familie in Deutschland, besonders wenn jemand Geburtstag hat und ich nicht dabei sein kann. Aber ich habe auch hier schnell Freunde gefunden. Wenn ich sie treffe, ist meistens niemand pünktlich … nur ich! Am Anfang war ich sauer, aber jetzt ist es schon normal für mich. Jetzt komme ich auch einfach später. Meine Freunde treffen sich meistens ziemlich spät, um 22 Uhr oder noch später. Sie erzählen viel und fragen auch nach Deutschland und Europa. Und ich freue mich, dass mein Spanisch viel besser geworden ist, das ist super! Auch an die andere Währung habe ich mich inzwischen gewöhnt. Musik ist hier sehr wichtig, aber zum Glück nicht nur Tango-Musik. Ich habe gedacht, alle hören immer Tango und können super Tango tanzen, aber das stimmt nicht. Alle gehen gern in Clubs und tanzen auch ganz „normal“. Da kann ich zum Glück auch mitmachen! 😊
          <div style="clear:both;"></div>
          <span style="position:absolute;right:-20px;top:52px;font-size:9.5px;color:#94a3b8;">5</span>
          <span style="position:absolute;right:-20px;top:116px;font-size:9.5px;color:#94a3b8;">10</span>
          <span style="position:absolute;right:-20px;top:180px;font-size:9.5px;color:#94a3b8;">15</span>
        </div>
        <div style="position:relative;">
          <img loading="lazy" decoding="async" class="zoomable-img" src="assets/kap4_v2/kb_11a_chandan.webp" alt="Chandan" style="float:left;width:128px;height:136px;object-fit:cover;margin:0 12px 6px 0;cursor:zoom-in;" />
          <strong>Chandan, 25 Jahre</strong> &nbsp; Ich komme aus Indien und bin seit dem Frühjahr in Kiel. Am Anfang war ich überrascht, dass manche Sachen so einfach sind, z. B. die Anmeldung an der Uni oder im Wohnheim. Die Mitarbeiter waren freundlich und hilfsbereit und nirgends musste ich lange warten. Man sagt, dass die Deutschen so genau und ordentlich sind. Das stimmt sicher nicht immer, aber im Verkehr ist es richtig. Wenn der Bus um 9:12 Uhr abfahren soll, dann fährt er (meistens) auch um 9:12 Uhr ab. 😊<br>
          Das Leben hier gefällt mir eigentlich sehr gut. Am Anfang habe ich mich etwas fremd gefühlt und habe meine Freunde vermisst, aber jetzt fühle ich mich wohl. Die Studenten sind nett und ich habe neue Freunde gefunden. Sie haben mir schon viel gezeigt und finden es nicht schlimm, wenn ich etwas nicht verstehe. Wenn meine Freunde Partys machen, bringt jeder etwas zu essen mit. So ist eine Party billiger, denn als Studenten haben wir natürlich nicht viel Geld. Aber wenn ich Freunde einlade, dann möchte ich ihnen etwas anbieten, weil sie meine Gäste sind!
          <div style="clear:both;"></div>
          <span style="position:absolute;right:-20px;top:44px;font-size:9.5px;color:#94a3b8;">20</span>
          <span style="position:absolute;right:-20px;top:108px;font-size:9.5px;color:#94a3b8;">25</span>
          <span style="position:absolute;right:-20px;top:172px;font-size:9.5px;color:#94a3b8;">30</span>
        </div>
      </div>
      <div style="display:grid;grid-template-columns:1fr 1fr;gap:6px;margin-top:6px;">
        ${t.items.map((it, i) => {
          const res = chk?.perItem?.[i];
          return `<div style="border:1px solid #e2e8f0;border-radius:4px;padding:5px 7px;">
            <div style="font-size:10.8px;font-weight:700;margin-bottom:3px;">${escapeHtml(it.q)}</div>
            <div style="display:flex;flex-direction:column;gap:2px;">
              ${it.opts.map(o => {
                const sel = ans[i] === o;
                const cls = res ? (o === it.ans ? "is-right" : (sel ? "is-wrong" : "")) : (sel ? "selected" : "");
                return `<button type="button" class="kp-choice-chip ${cls}" style="font-size:10.5px;" data-choice-task="${t.id}" data-item-idx="${i}" data-choice-val="${escapeHtml(o)}">${escapeHtml(o)}</button>`;
              }).join("")}
            </div>
          </div>`;
        }).join("")}
      </div>
    `);
  };

  R.kb_11b = (t) => wrapEx(t.id, "", `
    <div style="display:grid;grid-template-columns:1.4fr 0.85fr;gap:12px;align-items:start;">
      <div>
        <div class="kp-head"><span class="kp-num-sub">b</span><span class="kp-instr">Lesen Sie Ihren Text noch einmal in Abschnitten und notieren Sie für jeden Abschnitt das Hauptthema auf einem Zettel.</span></div>
        <div class="kp-blue-ink" style="margin:4px 0 6px;">Zeile 1–4: Mein Sprachkurs in Argentinien</div>
        <div class="kp-head"><span class="kp-num-sub">c</span><span class="kp-instr">Tauschen Sie Ihre Zettel mit Themen aus 11b mit den anderen beiden in der Gruppe. Lesen Sie dann den zweiten Text. Passen die Themen zum Text oder haben Sie andere Vorschläge?</span></div>
      </div>
      <div class="kp-tip-box" style="margin-top:10px;">
        <span class="kp-dark-badge">!</span>
        <strong>Texte strukturieren</strong><br>
        Lesen Sie Texte in Abschnitten und formulieren Sie das Hauptthema für jeden Abschnitt.
      </div>
    </div>
    ${writingPadHtml(t.id, 2, t.promptText)}
  `);

  R.kb_12 = (t) => wrapEx(t.id, `<span class="kp-static-ico">${ico("pen", 14)}</span>`, `
    <div class="kp-head"><span class="kp-num-main">12</span><span class="kp-num-sub">a</span><span class="kp-instr">Ihre Erfahrungen. Schreiben Sie einen kurzen Blogbeitrag über einen Aufenthalt im Ausland oder an einem anderen Ort.</span></div>
    <div class="kp-head"><span class="kp-num-sub">b</span><span class="kp-instr">Hängen Sie alle Texte auf. Gehen Sie durch den Kursraum, lesen Sie drei Texte und tauschen Sie sich mit anderen Personen über die Erfahrungen aus.</span></div>
    ${writingPadHtml(t.id, 2, t.promptText)}
  `);

  // --- KB S. 52–53 ---
  R.kb_13a = (t) => wrapEx(t.id, "", `
    <div style="display:flex;gap:12px;align-items:flex-start;">
      <div style="flex:1;">
        <div class="kp-head"><span class="kp-num-main">13</span><span class="kp-num-sub">a</span><span class="kp-instr"><em>Schlechte Laune.</em> Sehen Sie das Bild an. Was machen die WG-Bewohner?</span></div>
        ${writingPadHtml(t.id, 2, t.promptText)}
      </div>
      <img loading="lazy" decoding="async" class="zoomable-img" src="assets/kap4_v2/kb_13a_wg.webp" alt="WG Szene 9" style="width:170px;height:120px;object-fit:cover;flex-shrink:0;cursor:zoom-in;" />
    </div>
  `);

  R.kb_13b = (t) => {
    const ans = getTaskAnswerMap(t.id);
    const chk = state.checked[t.id];
    return wrapEx(t.id, videoTriggerHtml("vid_9", "9"), `
      <div class="kp-head"><span class="kp-num-sub">b</span><span class="kp-instr">Sehen Sie Szene 9. Warum haben Bea, Max, Luca und Anna schlechte Laune? Ergänzen Sie.</span></div>
      ${wordBankHtml(t.id, t.wordBank)}
      <div style="font-size:11.6px;line-height:1.7;">
        ${t.items.map((it, i) => `<div>${i+1}. ${blankHtml(t.id, i, ans[i], "md", "", chk?.perItem?.[i], it.ans)} ${escapeHtml(it.post)}</div>`).join("")}
      </div>
    `);
  };

  R.kb_13c = (t) => {
    const ans = getTaskAnswerMap(t.id);
    const chk = state.checked[t.id];
    return wrapEx(t.id, "", `
      <div style="display:flex;gap:12px;align-items:flex-start;">
        <div style="flex:1;">
          <div class="kp-head"><span class="kp-num-sub">c</span><span class="kp-instr">Sehen Sie die Szene noch einmal und beantworten Sie die Fragen. Sprechen Sie zu zweit.</span></div>
          ${t.items.map((it, i) => {
            const res = chk?.perItem?.[i];
            return `<div style="margin-bottom:5px;font-size:11.2px;">
              <div style="font-weight:700;">${escapeHtml(it.q)}</div>
              <div style="display:flex;flex-wrap:wrap;gap:3px;margin-top:2px;">
                ${it.opts.map(o => {
                  const sel = ans[i] === o;
                  const cls = res ? (o === it.ans ? "is-right" : (sel ? "is-wrong" : "")) : (sel ? "selected" : "");
                  return `<button type="button" class="kp-choice-chip ${cls}" style="font-size:10.5px;padding:2px 6px;" data-choice-task="${t.id}" data-item-idx="${i}" data-choice-val="${escapeHtml(o)}">${escapeHtml(o)}</button>`;
                }).join("")}
              </div>
            </div>`;
          }).join("")}
        </div>
        <img loading="lazy" decoding="async" class="zoomable-img" src="assets/kap4_v2/kb_13c_wg.webp" alt="WG Gespräch" style="width:170px;height:125px;object-fit:cover;flex-shrink:0;cursor:zoom-in;" />
      </div>
    `);
  };

  R.kb_14a = (t) => {
    const ans = getTaskAnswerMap(t.id);
    const chk = state.checked[t.id];
    return wrapEx(t.id, videoTriggerHtml("vid_10", "10"), `
      <div class="kp-head"><span class="kp-num-main">14</span><span class="kp-num-sub">a</span><span class="kp-instr"><em>Alles wieder gut!</em> Sehen Sie Szene 10. Was machen Anna, Max und Bea (nicht)? Bilden Sie Sätze.</span></div>
      <div style="display:grid;grid-template-columns:1fr 1fr;gap:3px 10px;margin-top:4px;">
        ${t.rows.map((r, i) => {
          const res = chk?.perItem?.[i];
          return `<div style="display:flex;justify-content:space-between;align-items:center;gap:4px;font-size:11px;background:#f8fafc;padding:2px 5px;border-radius:3px;">
            <span>${escapeHtml(r.label)}</span>
            <span style="display:inline-flex;gap:2px;flex-shrink:0;">
              ${[["machen sie","✓"],["machen sie nicht","✗"]].map(([v, sym]) => {
                const sel = ans[i] === v;
                const cls = res ? (v === r.ans ? "is-right" : (sel ? "is-wrong" : "")) : (sel ? "selected" : "");
                return `<button type="button" class="kp-choice-chip ${cls}" style="padding:0 5px;font-size:10.5px;" data-choice-task="${t.id}" data-item-idx="${i}" data-choice-val="${escapeHtml(v)}">${sym}</button>`;
              }).join("")}
            </span>
          </div>`;
        }).join("")}
      </div>
    `);
  };

  R.kb_14b = (t) => {
    const ans = getTaskAnswerMap(t.id);
    const chk = state.checked[t.id];
    const lines = [
      { sym: "○", lt: "A", txt: "Dann können wir das ja in Zukunft einmal pro Woche alle zusammen machen.", numIdx: 0, spIdx: 1 },
      { sym: "●", lt: "B", txt: "Eigentlich macht das ja Spaß, wenn wir zusammen aufräumen.", numIdx: 2, spIdx: 3 },
      { sym: "△", lt: "C", txt: "Gute Idee.", numIdx: 4, spIdx: 5 },
      { sym: "▲", lt: "D", txt: "Ja, stimmt. Es ist gar nicht schlimm.", numIdx: 6, spIdx: 7 }
    ];
    return wrapEx(t.id, "", `
      <div class="kp-head"><span class="kp-num-sub">b</span><span class="kp-instr">Wer sagt was? Ordnen Sie zu und bringen Sie den Dialog dann in die richtige Reihenfolge.</span></div>
      <div style="display:grid;grid-template-columns:110px 1fr 110px;gap:10px;align-items:center;margin-top:4px;">
        <div style="display:flex;flex-direction:column;gap:6px;">
          <img loading="lazy" decoding="async" class="zoomable-img" src="assets/kap4_v2/kb_14b_luca.webp" alt="Luca" style="width:100%;height:78px;object-fit:cover;cursor:zoom-in;" />
          <img loading="lazy" decoding="async" class="zoomable-img" src="assets/kap4_v2/kb_14b_bea.webp" alt="Bea" style="width:100%;height:78px;object-fit:cover;cursor:zoom-in;" />
        </div>
        <div style="font-size:11.2px;line-height:1.45;">
          ${lines.map(l => `
            <div style="margin-bottom:6px;">
              ${selectBlankHtml(t.id, l.numIdx, ["1","2","3","4"], ans[l.numIdx], chk?.perItem?.[l.numIdx], t.items[l.numIdx].ans)}
              ${selectBlankHtml(t.id, l.spIdx, ["Max","Bea","Anna","Luca"], ans[l.spIdx], chk?.perItem?.[l.spIdx], t.items[l.spIdx].ans)}
              <span> ${l.sym} <strong>${l.lt}</strong> ${escapeHtml(l.txt)}</span>
            </div>`).join("")}
        </div>
        <div style="display:flex;flex-direction:column;gap:6px;">
          <img loading="lazy" decoding="async" class="zoomable-img" src="assets/kap4_v2/kb_14b_anna.webp" alt="Anna" style="width:100%;height:78px;object-fit:cover;cursor:zoom-in;" />
          <img loading="lazy" decoding="async" class="zoomable-img" src="assets/kap4_v2/kb_14b_max.webp" alt="Max" style="width:100%;height:78px;object-fit:cover;cursor:zoom-in;" />
        </div>
      </div>
    `);
  };

  R.kb_15a = (t) => {
    const ans = getTaskAnswerMap(t.id);
    const chk = state.checked[t.id];
    const msgs = [
      { lt: "A", txt: "Hallo! Jan hat morgen Geburtstag. Was schenken wir ihm? Habt ihr eine Idee?", val: t.items[0].opts[0] },
      { lt: "B", txt: "Hey! Ich habe Geburtstag und möchte euch zu meiner Party einladen! Heute Abend um 20 Uhr bei mir!", val: t.items[0].opts[1] },
      { lt: "C", txt: "Hi! Ich kann leider nicht zu eurer Party kommen. Jan hat Geburtstag. Bis bald!", val: t.items[0].opts[2] }
    ];
    const res0 = chk?.perItem?.[0];
    const res1 = chk?.perItem?.[1];
    return wrapEx(t.id, videoTriggerHtml("vid_11", "11"), `
      <div class="kp-head"><span class="kp-num-main">15</span><span class="kp-num-sub">a</span><span class="kp-instr"><em>Die Nachricht.</em> Sehen Sie Szene 11. Welche Nachricht bekommen die Freunde? Was machen sie dann?</span></div>
      <div style="display:grid;grid-template-columns:repeat(3,1fr);gap:8px;margin-top:4px;">
        ${msgs.map(m => {
          const sel = ans[0] === m.val;
          const cls = res0 ? (m.val === t.items[0].ans ? "is-right" : (sel ? "is-wrong" : "")) : (sel ? "selected" : "");
          return `<div style="display:flex;gap:5px;align-items:flex-start;border:1px solid #94a3b8;padding:5px 7px;background:#fff;font-size:11px;">
            <div style="display:flex;flex-direction:column;gap:3px;align-items:center;">
              <span style="border:1px solid #64748b;width:15px;height:15px;display:inline-flex;align-items:center;justify-content:center;font-weight:700;">${m.lt}</span>
              <button type="button" class="kp-sq ${cls}" data-choice-task="${t.id}" data-item-idx="0" data-choice-val="${escapeHtml(m.val)}">${sel ? "✓" : ""}</button>
            </div>
            <div>${escapeHtml(m.txt)}</div>
          </div>`;
        }).join("")}
      </div>
      <div style="margin-top:5px;font-size:11px;">
        <strong>Was machen sie dann?</strong>
        <div style="display:flex;flex-wrap:wrap;gap:4px;margin-top:2px;">
          ${t.items[1].opts.map(o => {
            const sel = ans[1] === o;
            const cls = res1 ? (o === t.items[1].ans ? "is-right" : (sel ? "is-wrong" : "")) : (sel ? "selected" : "");
            return `<button type="button" class="kp-choice-chip ${cls}" style="font-size:10.5px;" data-choice-task="${t.id}" data-item-idx="1" data-choice-val="${escapeHtml(o)}">${escapeHtml(o)}</button>`;
          }).join("")}
        </div>
      </div>
    `);
  };

  R.kb_15b = (t) => wrapEx(t.id, "", `
    <div style="display:flex;justify-content:space-between;align-items:center;gap:12px;flex-wrap:wrap;">
      <div style="flex:1;"><div class="kp-head"><span class="kp-num-sub">b</span><span class="kp-instr">Geburtstage. Was schenken Sie? Sammeln Sie Ideen für mindestens fünf Personen. Sprechen Sie zu zweit.</span></div></div>
      <div class="kp-speech" style="margin:0;">Für meinen Bruder kaufe ich Kinotickets, weil er gern ins Kino geht.</div>
    </div>
    ${writingPadHtml(t.id, 2, t.promptText)}
  `);

  // --- ÜB S. 46–47 ---
  R.ub_1a = (t, ctx) => {
    const ans = getTaskAnswerMap(t.id);
    const chk = state.checked[t.id];
    const opts = ["A","B","C","D","E"];
    const boxPick = (idx) => `<span style="display:inline-flex;align-items:center;gap:3px;margin-top:4px;"><span style="border:1px solid #475569;padding:0 5px;font-weight:700;font-size:11px;background:#fff;">${idx+1}</span>${selectBlankHtml(t.id, idx, opts, ans[idx], chk?.perItem?.[idx], t.items[idx].ans)}</span>`;
    const circle = (lt, cap, fn) => `
      <div style="display:inline-flex;flex-direction:column;align-items:center;position:relative;">
        <div style="width:128px;height:128px;border-radius:50%;overflow:hidden;border:1.5px solid #64748b;background:#fff;position:relative;">
          <img loading="lazy" decoding="async" class="zoomable-img" src="assets/kap4_v2/${fn}" alt="${escapeHtml(cap)}" style="width:100%;height:100%;object-fit:cover;transform:scale(1.06);cursor:zoom-in;" />
        </div>
        <span class="kp-letter-tag" style="top:auto;bottom:18px;left:6px;">${lt}</span>
        <div style="font-size:11px;margin-top:3px;">${escapeHtml(cap)}</div>
      </div>`;
    return wrapEx(t.id, "", `
      <div class="kp-sec-title" style="margin-bottom:6px;">Große und kleine Gefühle</div>
      <div class="kp-head"><span class="kp-num-main">1</span><span class="kp-num-sub">a</span><span class="kp-instr">Lesen Sie die Texte und ordnen Sie die Fotos zu.</span></div>
      <div style="display:grid;grid-template-columns:1.15fr 1fr;gap:10px;margin-top:6px;">
        <div class="kp-win" style="padding:8px 10px;font-size:11.2px;">
          <span class="kp-win-x">×</span>
          Meine Schwester hat im Juli geheiratet. Wir waren in der Kirche und dann haben wir bis drei Uhr morgens gegessen, getanzt und gefeiert. Alle waren da: Familie und Freunde, ungefähr 80 Leute. Das war schön!<br>${boxPick(0)}
        </div>
        <div style="border:1px solid #94a3b8;background:#fff;font-size:11.2px;">
          <div style="background:#94a3b8;color:#fff;padding:3px 8px;font-weight:700;display:flex;justify-content:space-between;"><span>← &nbsp; Tim</span><span>📹 📞 ⋮</span></div>
          <div style="padding:7px 9px;">Endlich habe ich es geschafft: Ich darf Auto fahren! Jetzt muss ich nur noch viel arbeiten, dann kann ich auch ein Auto kaufen.<br>${boxPick(1)}</div>
        </div>
      </div>
      <div style="display:grid;grid-template-columns:0.38fr 1.1fr 0.55fr;gap:10px;align-items:center;margin-top:8px;">
        ${circle("A", "Leon ist da!", "ub_1a_A.webp")}
        <div style="border:1px solid #94a3b8;background:#fff;font-size:11.2px;">
          <div style="background:#94a3b8;color:#fff;padding:3px 8px;font-weight:700;display:flex;justify-content:space-between;"><span>← &nbsp; Otto</span><span>📹 📞 ⋮</span></div>
          <div style="padding:7px 9px;">Dritter Platz!!! Gestern bin ich beim Stadt-Marathon mitgelaufen und ich habe eine Medaille bekommen! Nächstes Jahr versuche ich es wieder. Vielleicht werde ich dann Erster. 😊<br>${boxPick(2)}</div>
        </div>
        ${circle("D", "Geschafft 😊", "ub_1a_D.webp")}
      </div>
      <div style="display:grid;grid-template-columns:0.65fr 0.65fr 1fr;gap:10px;align-items:center;margin-top:8px;">
        <div style="display:flex;flex-direction:column;gap:8px;align-items:center;">
          ${circle("B", "Hochzeit im Sommer", "ub_1a_B.webp")}
        </div>
        <div style="display:flex;flex-direction:column;gap:8px;align-items:center;">
          ${circle("C", "Endlich mobil!", "ub_1a_C.webp")}
          <div style="border:1px solid #cbd5e1;padding:6px 8px;font-size:11px;background-image:linear-gradient(#e2e8f0 1px,transparent 1px),linear-gradient(90deg,#e2e8f0 1px,transparent 1px);background-size:10px 10px;">
            <span class="kp-blue-ink" style="font-size:10.8px;">Nun bin ich vier Wochen hier! Alle sind nett und helfen mir. Heute habe ich für die Kollegen eine Feier gemacht.</span><br>${boxPick(3)}
          </div>
        </div>
        <div style="display:flex;flex-direction:column;gap:8px;align-items:center;">
          <div style="border:1px solid #cbd5e1;background:#fff;padding:8px 10px;transform:rotate(-1.8deg);box-shadow:0 2px 6px rgba(0,0,0,0.08);">
            <span class="kp-blue-ink" style="font-size:10.6px;line-height:1.35;">Liebe Freunde, vielen Dank für die vielen Glückwünsche und Geschenke zur Geburt von Leon! Wir drei haben uns sehr, sehr, sehr gefreut!!! Die Sachen sind so schön, danke!</span><br>${boxPick(4)}
          </div>
          ${circle("E", "Mein erster Monat!", "ub_1a_E.webp")}
        </div>
      </div>
    `);
  };

  R.ub_1b = (t) => {
    const ans = getTaskAnswerMap(t.id);
    const chk = state.checked[t.id];
    return wrapEx(t.id, "", `
      <div class="kp-head"><span class="kp-num-sub">b</span><span class="kp-instr">Lesen Sie die Texte noch einmal. Sind die Sätze richtig oder falsch? Kreuzen Sie an.</span></div>
      <table style="width:100%;max-width:560px;border-collapse:collapse;font-size:11.6px;margin-top:4px;">
        <thead><tr><th></th><th style="width:52px;font-weight:600;text-align:center;">richtig</th><th style="width:52px;font-weight:600;text-align:center;">falsch</th></tr></thead>
        <tbody>
          ${t.items.map((it, i) => {
            const res = chk?.perItem?.[i];
            return `<tr>
              <td style="padding:2px 6px 2px 0;">${escapeHtml(it.q)}</td>
              ${["richtig","falsch"].map(v => {
                const sel = ans[i] === v;
                const cls = res ? (v === it.ans ? "is-right" : (sel ? "is-wrong" : "")) : (sel ? "selected" : "");
                return `<td style="text-align:center;"><button type="button" class="kp-sq ${cls}" data-choice-task="${t.id}" data-item-idx="${i}" data-choice-val="${v}">${sel ? "✕" : ""}</button></td>`;
              }).join("")}
            </tr>`;
          }).join("")}
        </tbody>
      </table>
    `);
  };

  R.ub_1c = (t) => {
    const ans = getTaskAnswerMap(t.id);
    const chk = state.checked[t.id];
    return wrapEx(t.id, "", `
      <div class="kp-head"><span class="kp-num-sub">c</span><span class="kp-instr">Ergänzen Sie die Sätze.</span></div>
      ${wordBankHtml(t.id, t.wordBank)}
      <div style="font-size:11.8px;line-height:1.75;">
        ${t.items.map((it, i) => `<div>${escapeHtml(it.pre)}${blankHtml(t.id, i, ans[i], "md", "", chk?.perItem?.[i], it.ans)}${escapeHtml(it.post)}</div>`).join("")}
      </div>
    `);
  };

  R.ub_2 = (t) => {
    const ans = getTaskAnswerMap(t.id);
    const chk = state.checked[t.id];
    let bIdx = 0;
    const flowHtml = t.flowParts.map(p => {
      if (typeof p === "string") return escapeHtml(p);
      const i = bIdx++;
      return blankHtml(t.id, i, ans[i], "sm", "", chk?.perItem?.[i], t.items[i].ans);
    }).join("");
    const flipped = !ui.ub2Flipped;
    return wrapEx(t.id, `<span class="kp-static-ico" title="Differenzierung">→•←</span>`, `
      <div class="kp-head"><span class="kp-num-main">2</span><span class="kp-instr">Wählen Sie.</span></div>
      <div style="display:grid;grid-template-columns:1fr 1fr;gap:14px;font-size:11.4px;font-weight:700;margin-bottom:5px;">
        <div>A Ergänzen Sie den Text. Die Wörter unten helfen.</div>
        <div>B Ergänzen Sie den Text.</div>
      </div>
      <div style="font-size:11.8px;line-height:1.85;">${flowHtml}</div>
      <div class="kp-upside-wrap">
        <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;">
          <div class="kp-upside-body ${flipped ? "is-flipped" : ""}" style="flex:1;">
            ${wordBankHtml(t.id, t.wordBank)}
          </div>
          <button type="button" class="kp-flip-btn" data-toggle-flip="ub2">${ico("rotate", 11)} ${flipped ? "Umdrehen" : "Original (180°)"}</button>
        </div>
      </div>
    `);
  };

  // Unified ÜB 3a (T-chart + Dialogue)
  R.ub_3a_1 = (t, ctx) => {
    const ans1 = getTaskAnswerMap("ub_3a_1");
    const chk1 = state.checked["ub_3a_1"];
    const t2 = DATA.tasksById["ub_3a_2"];
    const ans2 = getTaskAnswerMap("ub_3a_2");
    const chk2 = state.checked["ub_3a_2"];
    const posList = [], negList = [], unsetList = [];
    t.cols.forEach((c, idx) => {
      const v = ans1[idx];
      if (v === "😊 positiv") posList.push({ label: c.label, idx, ans: c.ans });
      else if (v === "☹️ negativ") negList.push({ label: c.label, idx, ans: c.ans });
      else unsetList.push({ label: c.label, idx, ans: c.ans });
    });

    const chipHtml = (item, stateCls = "") => {
      const res = chk1?.perItem?.[item.idx];
      const vCls = res ? (res.ok ? "is-right" : "is-wrong") : "";
      return `<button type="button" class="kp-tchart-chip ${stateCls} ${vCls}" data-tchart-idx="${item.idx}" title="Klicken: 😊 ↔ ☹️ wechseln">${escapeHtml(item.label)}</button>`;
    };

    const dlgRender = t2.dialogueCols[0].lines.map(l => {
      const txt = l.parts.map(p => typeof p === "string" ? escapeHtml(p) : `${p.num} ${blankHtml("ub_3a_2", p.blank, ans2[p.blank], "sm", "", chk2?.perItem?.[p.blank], t2.items[p.blank].ans)}`).join("");
      return `<div style="margin-bottom:4px;"><strong>${escapeHtml(l.sp)}</strong> ${txt}</div>`;
    });

    return `
      <div class="kp-sec-title" style="margin-bottom:4px;">Ich bin glücklich, wenn …</div>
      ${wrapEx(t.id, "", `
        <div class="kp-head"><span class="kp-num-main">3</span><span class="kp-num-sub">a</span><span class="kp-instr">Emotionen: positiv oder negativ? Ordnen Sie zu und ergänzen Sie dann das Gespräch.</span></div>
        <div style="display:flex;flex-wrap:wrap;gap:4px;margin:4px 0 8px;">
          ${unsetList.length ? unsetList.map(it => chipHtml(it)).join("") : '<span style="font-size:11px;color:#64748b;font-style:italic;">Alle 10 Ausdrücke zugeordnet (Klick auf Ausdruck ändert Spalte).</span>'}
        </div>
        <div style="display:grid;grid-template-columns:1fr 1fr;border-top:1.3px solid #64748b;margin-bottom:10px;min-height:66px;">
          <div style="border-right:1.3px solid #64748b;padding:4px 8px;">
            <div style="text-align:center;font-size:15px;margin-bottom:4px;">😊</div>
            <div style="display:flex;flex-wrap:wrap;gap:4px;">${posList.map(it => chipHtml(it, "is-pos")).join("")}</div>
          </div>
          <div style="padding:4px 8px;">
            <div style="text-align:center;font-size:15px;margin-bottom:4px;">☹️</div>
            <div style="display:flex;flex-wrap:wrap;gap:4px;">${negList.map(it => chipHtml(it, "is-neg")).join("")}</div>
          </div>
        </div>
      `)}
      ${ctx.mode === "book" ? wrapEx("ub_3a_2", "", `
        <div style="display:grid;grid-template-columns:1fr 1fr;gap:14px;font-size:11.3px;line-height:1.5;">
          <div>${dlgRender.slice(0, 4).join("")}</div>
          <div>${dlgRender.slice(4).join("")}</div>
        </div>
      `) : ""}
    `;
  };

  R.ub_3a_2 = (t) => {
    const ans2 = getTaskAnswerMap(t.id);
    const chk2 = state.checked[t.id];
    const dlgRender = t.dialogueCols[0].lines.map(l => {
      const txt = l.parts.map(p => typeof p === "string" ? escapeHtml(p) : `${p.num} ${blankHtml(t.id, p.blank, ans2[p.blank], "sm", "", chk2?.perItem?.[p.blank], t.items[p.blank].ans)}`).join("");
      return `<div style="margin-bottom:4px;"><strong>${escapeHtml(l.sp)}</strong> ${txt}</div>`;
    });
    return wrapEx(t.id, "", `
      <div class="kp-head"><span class="kp-num-sub">3a (2)</span><span class="kp-instr">Gespräch mit Gefühlen ergänzen.</span></div>
      ${wordBankHtml(t.id, t.wordBank)}
      <div style="display:grid;grid-template-columns:1fr 1fr;gap:14px;font-size:11.5px;line-height:1.55;">
        <div>${dlgRender.slice(0, 4).join("")}</div>
        <div>${dlgRender.slice(4).join("")}</div>
      </div>
    `);
  };

  // --- ÜB S. 48–49 ---
  R.ub_3b = (t) => {
    const ans = getTaskAnswerMap(t.id);
    const chk = state.checked[t.id];
    return wrapEx(t.id, "", `
      <div class="kp-head"><span class="kp-num-sub">b</span><span class="kp-instr">Was ist Glück? Sehen Sie die Fotos an und ordnen Sie zu.</span></div>
      <div style="display:grid;grid-template-columns:repeat(3,1fr);gap:10px;margin:6px 0 8px;">
        ${[["Ralf","ub_3b_ralf.webp"],["Lena","ub_3b_lena.webp"],["Maria","ub_3b_maria.webp"]].map(([n, fn]) => `
          <div>
            <img loading="lazy" decoding="async" class="zoomable-img" src="assets/kap4_v2/${fn}" alt="${n}" style="width:100%;height:142px;object-fit:cover;display:block;cursor:zoom-in;" />
            <div style="font-weight:700;font-size:11.5px;margin-top:3px;">${n}</div>
          </div>`).join("")}
      </div>
      <div style="display:grid;grid-template-columns:1fr 1fr;gap:14px;font-size:11.6px;">
        <div>${t.items.map((it, i) => `<div style="margin-bottom:4px;">${escapeHtml(it.q)} ${selectBlankHtml(t.id, i, ["A","B","C","D"], ans[i], chk?.perItem?.[i], it.ans)}</div>`).join("")}</div>
        <div>${t.rightCol.map(r => `<div style="margin-bottom:4px;"><strong>${escapeHtml(r.k)}</strong> ${escapeHtml(r.txt)}</div>`).join("")}</div>
      </div>
    `);
  };

  R.ub_3c = (t) => {
    const ans = getTaskAnswerMap(t.id);
    const chk = state.checked[t.id];
    return wrapEx(t.id, "", `
      <div class="kp-head"><span class="kp-num-sub">c</span><span class="kp-instr">Nebensatz mit <em>wenn</em>. Wo fehlt das Verb im <em>wenn</em>-Satz? Markieren Sie. Schreiben Sie dann den ganzen Satz.</span></div>
      <div style="font-size:11.6px;line-height:1.55;">
        <div style="margin-bottom:6px;">
          1. Wenn ich Zeit, gehe ich ins Kino. (haben)<br>
          <span class="kp-blue-ink">Wenn ich Zeit habe, gehe ich ins Kino.</span>
        </div>
        ${t.items.map((it, i) => `<div style="margin-bottom:7px;">${escapeHtml(it.pre.replace(/\s*→\s*$/, ""))}<br>${blankHtml(t.id, i, ans[i], "full", "", chk?.perItem?.[i], it.ans)}</div>`).join("")}
      </div>
    `);
  };

  R.ub_3d = (t) => {
    const ans = getTaskAnswerMap(t.id);
    const chk = state.checked[t.id];
    return wrapEx(t.id, "", `
      <div class="kp-head"><span class="kp-num-sub">d</span><span class="kp-instr">Viele Fragen. Antworten Sie mit <em>Ja, wenn …</em></span></div>
      <div style="display:flex;gap:14px;align-items:flex-start;">
        <div style="flex:1;font-size:11.6px;line-height:1.55;">
          <div style="margin-bottom:6px;">
            1. Lernen wir morgen Nachmittag zusammen? (nicht arbeiten müssen)<br>
            <span class="kp-blue-ink">Ja, wenn ich nicht arbeiten muss.</span>
          </div>
          ${t.items.map((it, i) => `<div style="margin-bottom:7px;">${escapeHtml(it.pre.replace(/\s*→\s*$/, ""))}<br>${blankHtml(t.id, i, ans[i], "full", "", chk?.perItem?.[i], it.ans)}</div>`).join("")}
        </div>
        <img loading="lazy" decoding="async" class="zoomable-img" src="assets/kap4_v2/ub_3d_roller.webp" alt="Gespräch auf der Straße" style="width:175px;object-fit:contain;flex-shrink:0;cursor:zoom-in;" />
      </div>
    `);
  };

  R.ub_3e = (t) => {
    const ans = getTaskAnswerMap(t.id);
    const chk = state.checked[t.id];
    const starters = ["Ich", "Wenn", "Wenn"];
    const prompts = ["2. joggen gehen – das Wetter schön sein", "3. es regnet oder schneit – ins Fitness-Studio gehen", "4. Sport machen – gute Laune haben"];
    return wrapEx(t.id, "", `
      <div class="kp-head"><span class="kp-num-sub">e</span><span class="kp-instr">Schreiben Sie Sätze mit <em>wenn</em>.</span></div>
      <div style="font-size:11.6px;line-height:1.55;">
        <div style="margin-bottom:6px;">1. Zeit haben – Sport machen<br><span class="kp-blue-ink">Wenn ich Zeit habe, mache ich Sport.</span></div>
        ${t.items.map((it, i) => `<div style="margin-bottom:7px;">${escapeHtml(prompts[i])}<br><span class="kp-blue-ink">${starters[i]}</span> ${blankHtml(t.id, i, ans[i], "lg", "", chk?.perItem?.[i], it.ans)}.</div>`).join("")}
      </div>
    `);
  };

  R.ub_3f = (t) => {
    const ans = getTaskAnswerMap(t.id);
    const chk = state.checked[t.id];
    return wrapEx(t.id, "", `
      <div class="kp-head"><span class="kp-num-sub">f</span><span class="kp-instr"><em>weil, dass</em> oder <em>wenn</em>? Ergänzen Sie.</span></div>
      <div style="display:flex;gap:14px;align-items:flex-start;margin-top:4px;">
        <div style="flex:1;font-size:11.6px;line-height:1.8;">
          ${t.items.map((it, i) => `<div>${escapeHtml(it.pre)}${blankHtml(t.id, i, ans[i], "sm", "", chk?.perItem?.[i], it.ans)}${escapeHtml(it.post)}</div>`).join("")}
        </div>
        <img loading="lazy" decoding="async" class="zoomable-img" src="assets/kap4_v2/ub_3f_felix.webp" alt="Felix Emotionen" style="width:185px;object-fit:contain;flex-shrink:0;cursor:zoom-in;" />
      </div>
    `);
  };

  R.ub_3g = (t) => wrapEx(t.id, "", `
    <div class="kp-head"><span class="kp-num-sub">g</span><span class="kp-instr">Schreiben Sie die Sätze zu Ende.</span></div>
    ${writingPadHtml(t.id, 3, t.promptText)}
  `);

  R.ub_4a = (t) => {
    const ans = getTaskAnswerMap(t.id);
    const chk = state.checked[t.id];
    return wrapEx(t.id, "", `
      <div class="kp-head"><span class="kp-num-main">4</span><span class="kp-num-sub">a</span><span class="kp-instr">Was passt wo? Lesen Sie die Mails und ergänzen Sie.</span></div>
      ${wordBankHtml(t.id, t.wordBank)}
      <div class="kp-win" style="font-size:11.4px;line-height:1.7;">
        <span class="kp-win-x">×</span>
        Liebe Nelli,<br>
        (1) ${blankHtml(t.id, 0, ans[0], "md", "", chk?.perItem?.[0], t.items[0].ans)} für die Einladung zu deinem Geburtstag. Leider kann ich nicht kommen, weil ich an diesem Wochenende arbeiten muss. 😢<br>
        (2) ${blankHtml(t.id, 1, ans[1], "md", "", chk?.perItem?.[1], t.items[1].ans)} zu deinem Geburtstag und (3) ${blankHtml(t.id, 2, ans[2], "md", "", chk?.perItem?.[2], t.items[2].ans)}.<br>
        Bis bald!<br>Henry
      </div>
      <div class="kp-win" style="font-size:11.4px;line-height:1.7;margin-top:8px;">
        <span class="kp-win-x">×</span>
        Liebe Julia, lieber Marcel,<br>
        wir (4) ${blankHtml(t.id, 3, ans[3], "md", "", chk?.perItem?.[3], t.items[3].ans)} euch herzlich zu eurer (5) ${blankHtml(t.id, 4, ans[4], "md", "", chk?.perItem?.[4], t.items[4].ans)}!<br>
        (6) ${blankHtml(t.id, 5, ans[5], "md", "", chk?.perItem?.[5], t.items[5].ans)} wünschen wir euch viel Glück.<br>
        Herzliche Grüße<br>Linus und Lars
      </div>
    `);
  };

  // --- ÜB S. 50–51 ---
  R.ub_4b = (t) => {
    const ans = getTaskAnswerMap(t.id);
    const chk = state.checked[t.id];
    const names = ["1. Ron", "2. Anja", "3. Emma", "4. Tom"];
    return wrapEx(t.id, audioTriggerHtml(["ub_1_31", "ub_1_32", "ub_1_33", "ub_1_34"], "1.31–34"), `
      <div class="kp-head"><span class="kp-num-sub">b</span><span class="kp-instr">Lesen Sie Monas Nachricht und hören Sie die Mitteilungen auf der Mailbox. Notieren Sie die wichtigsten Informationen in Stichworten.</span></div>
      <div style="display:grid;grid-template-columns:1.1fr 1fr;gap:12px;margin-top:4px;">
        <div style="border:1px solid #94a3b8;border-radius:10px;padding:8px 10px;font-size:11.2px;line-height:1.45;background:#fff;">
          Liebe Freunde,<br>ich werde 25 und das möchte ich mit euch feiern!<br>
          Wann: Samstag, 11. 08., 20 Uhr<br>Wo: Café Schnitt<br>Geht das bei euch? Meldet euch bitte bis 5. August 🎉
        </div>
        <div style="display:flex;flex-direction:column;gap:5px;font-size:11px;">
          ${t.items.map((it, i) => {
            const res = chk?.perItem?.[i];
            return `<div>
              <span class="kp-blue-ink" style="font-size:11.2px;">${names[i]}:</span>
              <div style="display:flex;flex-direction:column;gap:2px;margin-top:1px;">
                ${it.opts.map(o => {
                  const sel = ans[i] === o;
                  const cls = res ? (o === it.ans ? "is-right" : (sel ? "is-wrong" : "")) : (sel ? "selected" : "");
                  return `<button type="button" class="kp-choice-chip ${cls}" style="font-size:10.3px;padding:2px 6px;" data-choice-task="${t.id}" data-item-idx="${i}" data-choice-val="${escapeHtml(o)}">${escapeHtml(o)}</button>`;
                }).join("")}
              </div>
            </div>`;
          }).join("")}
        </div>
      </div>
    `);
  };

  R.ub_4c = (t) => wrapEx(t.id, `<span class="kp-static-ico">${ico("pen", 14)}</span>`, `
    <div class="kp-head"><span class="kp-num-sub">c</span><span class="kp-instr">Schreiben Sie Mona eine Nachricht. Bedanken Sie sich für die Einladung und schreiben Sie, dass Sie kommen können.</span></div>
    ${writingPadHtml(t.id, 2, t.promptText)}
  `);

  R.ub_5 = (t) => {
    const ans = getTaskAnswerMap(t.id);
    const chk = state.checked[t.id];
    const ads = [
      { k: "A", title: "Feiern und essen – mal anders!", color: "#6b9916", txt: "Machen Sie mit uns eine Stadtführung und genießen Sie Spezialitäten in vier Restaurants. Beginn immer freitags um 18:00 Uhr.", url: "Stadt-baer.de" },
      { k: "C", title: "Stadtteilzentrum CORI", color: "#579ba6", txt: "<strong>Sie brauchen einen Partyraum, aber er soll nicht so teuer sein?</strong> <em>Da haben wir was für Sie: Mieten Sie unseren Partyraum mit Küche. Sie holen den Schlüssel ab, bereiten alles vor und putzen nach der Party die Räume.</em>", url: "www.c-o-r-i.de" },
      { k: "B", title: "Kochschule Nasch", color: "#d86a1f", txt: "<strong>Firmenfeiern, Feste und Events?</strong> Bei uns sind Sie richtig. Wir bieten nicht nur Kochkurse. Bei uns können Sie auch feiern und wir kochen für Sie. Neugierig?", url: "Koch-Nasch.com" },
      { k: "D", title: "Genießen – Reden – Feiern", color: "#6b9916", txt: "Unser Café ist klein, aber fein. Wir backen selbst und mit Liebe. Gerne bedienen wir Sie und Ihre Gäste auch in unserem Garten.", url: "www.gabis-gartencafe.de" }
    ];
    return `
      <div class="kp-sec-title" style="margin-top:6px;">Die Geburtstagsparty</div>
      ${wrapEx(t.id, `<span class="kp-static-ico">→•←</span>`, `
        <div class="kp-head"><span class="kp-num-main">5</span><span class="kp-instr">Wählen Sie.</span></div>
        <div style="display:grid;grid-template-columns:1fr 1fr;gap:14px;font-size:11.2px;font-weight:700;margin-bottom:6px;">
          <div>A Lesen Sie die Beschreibungen und markieren Sie: Was ist wichtig für die Person? Welche Anzeige passt für wen?</div>
          <div>B Lesen Sie die Beschreibungen und die Anzeigen. Welche Anzeige passt für wen? Eine Anzeige bleibt übrig.</div>
        </div>
        <div style="font-size:11.4px;line-height:1.45;">
          ${t.items.map((it, i) => `
            <div style="display:flex;justify-content:space-between;align-items:center;gap:10px;margin-bottom:5px;">
              <span>${escapeHtml(it.q)}</span>
              <span style="flex-shrink:0;">${selectBlankHtml(t.id, i, ["A","B","C","D"], ans[i], chk?.perItem?.[i], it.ans)}</span>
            </div>`).join("")}
        </div>
        <div style="display:grid;grid-template-columns:1fr 1fr;gap:10px;margin-top:8px;">
          ${ads.map(a => `
            <div style="border:1px solid #94a3b8;padding:8px 10px;background:#fff;font-size:11px;line-height:1.38;">
              <div style="font-weight:700;color:#475569;margin-bottom:2px;">${a.k}</div>
              <div style="font-size:13.5px;font-weight:800;color:${a.color};margin-bottom:4px;">${a.title}</div>
              <div style="margin-bottom:5px;">${a.txt}</div>
              <div style="text-decoration:underline;color:#334155;">${a.url}</div>
            </div>`).join("")}
        </div>
      `)}
    `;
  };

  R.ub_6a = (t) => {
    const ans = getTaskAnswerMap(t.id);
    const chk = state.checked[t.id];
    return wrapEx(t.id, "", `
      <div style="display:grid;grid-template-columns:1.5fr 0.72fr;gap:12px;align-items:start;">
        <div>
          <div class="kp-head"><span class="kp-num-main">6</span><span class="kp-num-sub">a</span><span class="kp-instr">Welche Satzteile gehören zusammen? Verbinden Sie.</span></div>
          <div style="display:grid;grid-template-columns:1fr 1fr;gap:10px;font-size:11.3px;margin-top:4px;">
            <div>${t.items.map((it, i) => `<div style="margin-bottom:4px;">${escapeHtml(it.q)} ${selectBlankHtml(t.id, i, ["A","B","C","D","E","F"], ans[i], chk?.perItem?.[i], it.ans)}</div>`).join("")}</div>
            <div>${t.rightCol.map(r => `<div style="margin-bottom:4px;"><strong>${escapeHtml(r.k)}</strong> ${escapeHtml(r.txt)}</div>`).join("")}</div>
          </div>
        </div>
        <div class="kp-tip-box" style="margin-top:10px;font-size:10.8px;">
          <span class="kp-dark-badge">!</span>
          <strong style="color:var(--klett-green-deep);">Verben mit Reflexivpronomen</strong><br>
          Reflexivpronomen und Personalpronomen im Akkusativ sind gleich.<br>
          <em>Du freust <strong>dich</strong>. – Ich sehe <strong>dich</strong>.</em><br>
          <strong>!</strong> <em>er/es/sie</em> und <em>sie/Sie</em><br>
          <em>Er freut <strong>sich</strong>. – Ich sehe <strong>ihn</strong>.</em><br>
          <em>Sie freuen <strong>sich</strong>. – Ich sehe <strong>sie/Sie</strong>.</em>
        </div>
      </div>
    `);
  };

  R.ub_6b = (t) => {
    const ans = getTaskAnswerMap(t.id);
    const chk = state.checked[t.id];
    const lines = t.dialogueCols[0].lines;
    return wrapEx(t.id, "", `
      <div class="kp-head"><span class="kp-num-sub">b</span><span class="kp-instr">Ergänzen Sie die Reflexivpronomen.</span></div>
      <div style="display:grid;grid-template-columns:1.35fr 0.75fr;gap:10px;align-items:center;margin-top:4px;">
        <div style="font-size:11.4px;line-height:1.58;">
          ${lines.map(l => {
            const html = l.parts.map(p => typeof p === "string" ? escapeHtml(p) : `${p.num} ${blankHtml(t.id, p.blank, ans[p.blank], "sm", "", chk?.perItem?.[p.blank], t.items[p.blank].ans)}`).join("");
            return `<div style="margin-bottom:2px;"><strong>${escapeHtml(l.sp)}</strong> ${html}</div>`;
          }).join("")}
        </div>
        <img loading="lazy" decoding="async" class="zoomable-img" src="assets/kap4_v2/ub_6b_friends.webp" alt="Freunde auf dem Sofa" style="width:100%;height:168px;object-fit:cover;cursor:zoom-in;" />
      </div>
    `);
  };

  R.ub_6c = (t) => {
    const ans = getTaskAnswerMap(t.id);
    const chk = state.checked[t.id];
    let bIdx = 0;
    const flowHtml = t.flowParts.map(p => {
      if (typeof p === "string") return escapeHtml(p).replace(/\n/g, "<br>");
      const i = bIdx++;
      return blankHtml(t.id, i, ans[i], "sm", "", chk?.perItem?.[i], t.items[i].ans);
    }).join("");
    return wrapEx(t.id, "", `
      <div class="kp-head"><span class="kp-num-sub">c</span><span class="kp-instr">Ergänzen Sie die Verben und Reflexivpronomen im Präsens und Perfekt.</span></div>
      ${wordBankHtml(t.id, t.wordBank, ["sich erinnern"])}
      <div class="kp-win" style="font-size:11.4px;line-height:1.78;">
        <span class="kp-win-x">×</span>
        ${flowHtml.replace("(1) erinnerst du", '(1) <span class="kp-blue-ink">erinnerst</span> du')}
      </div>
    `);
  };

  // --- ÜB S. 52–53 ---
  R.ub_7 = (t) => wrapEx(t.id, `<span class="kp-static-ico">${ico("pen", 14)}</span>`, `
    <div class="kp-head"><span class="kp-num-main">7</span><span class="kp-instr">Nelli und Thilo lernen sich auf einer Party kennen. Schreiben Sie eine Geschichte. Verwenden Sie mindestens fünf Ausdrücke.</span></div>
    <div style="font-size:11.3px;color:#334155;margin:3px 0 5px;">nett finden | sich entschuldigen | ins Kino gehen | sich streiten | sich nicht mehr ärgern | einen Ausflug machen | sich oft treffen | sich unterhalten | …</div>
    <div class="kp-blue-ink" style="margin-bottom:3px;">Nelli und Thilo haben sich auf einer Party kennengelernt. Sie haben sich sehr gut unterhalten und …</div>
    ${writingPadHtml(t.id, 2, t.promptText)}
  `);

  R.ub_8a = (t) => {
    const ans = getTaskAnswerMap(t.id);
    const chk = state.checked[t.id];
    const letters = ["a", "b", "c"];
    return wrapEx(t.id, "", `
      <div class="kp-head"><span class="kp-num-main">8</span><span class="kp-num-sub">a</span><span class="kp-instr">Ein Freund / Eine Freundin erzählt. Lesen Sie. Welche Reaktion passt? Kreuzen Sie an.</span></div>
      <div style="display:grid;grid-template-columns:repeat(3,1fr);gap:10px;margin-top:4px;">
        ${t.items.map((it, i) => {
          const res = chk?.perItem?.[i];
          return `<div>
            <div class="kp-speech" style="display:block;font-size:10.9px;margin-bottom:10px;">${escapeHtml(it.q)}</div>
            <div style="display:flex;flex-direction:column;gap:3px;font-size:11px;">
              ${it.opts.map((o, oi) => {
                const sel = ans[i] === o;
                const cls = res ? (o === it.ans ? "is-right" : (sel ? "is-wrong" : "")) : (sel ? "selected" : "");
                return `<div style="display:flex;align-items:center;gap:5px;">
                  <button type="button" class="kp-sq ${cls}" data-choice-task="${t.id}" data-item-idx="${i}" data-choice-val="${escapeHtml(o)}">${letters[oi]}</button>
                  <span>${escapeHtml(o.replace(/^[abc]\s+/, ""))}</span>
                </div>`;
              }).join("")}
            </div>
          </div>`;
        }).join("")}
      </div>
    `);
  };

  R.ub_8b = (t) => wrapEx(t.id, audioTriggerHtml(["ub_1_35"], "1.35"), `
    <div class="kp-head"><span class="kp-num-sub">b</span><span class="kp-instr">Hören Sie jetzt und reagieren Sie.</span></div>
    ${writingPadHtml(t.id, 1, t.promptText)}
  `);

  R.ub_8c = (t) => {
    const ans = getTaskAnswerMap(t.id);
    const chk = state.checked[t.id];
    return wrapEx(t.id, "", `
      <div class="kp-head"><span class="kp-num-sub">c</span><span class="kp-instr">Ordnen Sie die Gespräche.</span></div>
      <div style="display:grid;grid-template-columns:1fr 1fr;gap:14px;font-size:11.2px;margin-top:4px;">
        ${t.colsData.map(col => `
          <div>
            <div style="font-weight:800;margin-bottom:4px;">${escapeHtml(col.heading)}</div>
            ${col.lines.map(l => {
              const numPart = l.fixedNum
                ? `<span class="kp-blue-ink" style="display:inline-block;width:28px;text-align:center;border-bottom:1.4px solid #64748b;">${escapeHtml(l.fixedNum)}</span>`
                : selectBlankHtml(t.id, l.itemIdx, ["2","3","4","5"], ans[l.itemIdx], chk?.perItem?.[l.itemIdx], t.items[l.itemIdx].ans);
              return `<div style="display:flex;gap:6px;align-items:flex-start;margin-bottom:4px;">${numPart}<span>${escapeHtml(l.sp)} ${escapeHtml(l.txt)}</span></div>`;
            }).join("")}
          </div>`).join("")}
      </div>
    `);
  };

  R.ub_9a = (t) => {
    const ans = getTaskAnswerMap(t.id);
    const chk = state.checked[t.id];
    const emos = ["fröhlich", "traurig", "ärgerlich", "gestresst"];
    return wrapEx(t.id, audioTriggerHtml(["ub_1_36"], "1.36"), `
      <div class="kp-head"><span class="kp-num-main">9</span><span class="kp-num-sub">a</span><span class="kp-instr">Wie klingen die Sätze? Hören Sie und notieren Sie.</span></div>
      <div style="display:grid;grid-template-columns:repeat(4,1fr);gap:4px 8px;font-size:11.1px;margin:4px 0 6px;">
        ${t.rows.map((r, i) => `
          <div style="background:#f8fafc;border:1px solid #e2e8f0;border-radius:4px;padding:3px 5px;">
            <div>${escapeHtml(r.label)}</div>
            <div style="margin-top:2px;">${selectBlankHtml(t.id, i, emos, ans[i], chk?.perItem?.[i], r.ans)}</div>
          </div>`).join("")}
      </div>
    `);
  };

  R.ub_9b = (t) => wrapEx(t.id, audioTriggerHtml(["ub_1_37"], "1.37"), `
    <div class="kp-head"><span class="kp-num-sub">b</span><span class="kp-instr">Hören Sie noch einmal und sprechen Sie nach.</span></div>
    <div class="kp-head" style="margin-top:4px;"><span class="kp-num-sub">c</span><span class="kp-instr">Arbeiten Sie zu zweit. Sprechen Sie die Sätze fröhlich, traurig, ärgerlich oder gestresst. Der/Die andere sagt, was passt.</span></div>
    <div style="display:grid;grid-template-columns:repeat(3,1fr);gap:2px 12px;font-size:11.1px;margin:4px 0;">
      <div>1. Morgen ist die Party von Ben.</div><div>3. Ich habe keine Zeit.</div><div>5. Das ist aber schön.</div>
      <div>2. Per hatte echt Glück.</div><div>4. Das ist ja interessant.</div><div>6. Carmen freut sich sehr.</div>
    </div>
    ${writingPadHtml(t.id, 1, t.promptText)}
  `);

  R.ub_10a = (t) => {
    const ans = getTaskAnswerMap(t.id);
    const chk = state.checked[t.id];
    const res = chk?.perItem?.[0];
    return `
      <div class="kp-sec-title" style="margin-bottom:4px;">Ein Fest im Süden</div>
      ${wrapEx(t.id, audioTriggerHtml(["ub_1_38"], "1.38"), `
        <div class="kp-head"><span class="kp-num-main">10</span><span class="kp-num-sub">a</span><span class="kp-instr">Lesen und hören Sie. Was feiert man hier? Warum?</span></div>
        <div class="kp-win" style="padding:10px 14px;">
          <span class="kp-win-x">×</span>
          <div style="font-size:20px;color:#2c5282;font-weight:400;margin-bottom:6px;">Auf zum Almabtrieb – Besuchen Sie uns im Herbst!</div>
          <div style="display:grid;grid-template-columns:1fr 1fr;gap:12px;font-size:11.2px;line-height:1.4;margin-bottom:6px;">
            <div><em>„Almabtrieb“, „Viehscheid“ oder „Alpabzug“</em> – egal, wie man es nennt, es ist ein Erlebnis:<br>Im Sommer sind die Kühe in den Bergen auf der Alm. Im Herbst kommen sie wieder zurück ins Dorf.</div>
            <div>Begrüßen Sie mit uns die Kühe, wenn sie von der Alm zurückkommen. Wenn der Sommer in den Bergen gut war, tragen die Kühe Blumen und Glocken. Das ist jedes Jahr im September ein Fest!</div>
          </div>
          <img loading="lazy" decoding="async" class="zoomable-img" src="assets/kap4_v2/ub_10a_almabtrieb.webp" alt="Almabtrieb Collage" style="width:100%;height:auto;display:block;cursor:zoom-in;" />
          <div style="display:grid;grid-template-columns:1fr 1fr;gap:12px;margin-top:4px;font-size:12px;">
            <div style="color:#2c5282;font-size:15px;">Wir freuen uns auf Ihren Besuch!</div>
            <div>Hören Sie <button type="button" style="border:none;background:none;padding:0;color:#2563eb;text-decoration:underline;font-weight:700;" data-play-tracks="ub_1_38">hier</button> mehr zum Thema.</div>
          </div>
        </div>
        <div style="display:flex;flex-direction:column;gap:3px;margin-top:6px;">
          ${t.items[0].opts.map(o => {
            const sel = ans[0] === o;
            const cls = res ? (o === t.items[0].ans ? "is-right" : (sel ? "is-wrong" : "")) : (sel ? "selected" : "");
            return `<button type="button" class="kp-choice-chip ${cls}" data-choice-task="${t.id}" data-item-idx="0" data-choice-val="${escapeHtml(o)}">${escapeHtml(o)}</button>`;
          }).join("")}
        </div>
      `)}
    `;
  };

  R.ub_10b = (t) => {
    const ans = getTaskAnswerMap(t.id);
    const chk = state.checked[t.id];
    let bIdx = 0;
    const flowHtml = t.flowParts.map(p => {
      if (typeof p === "string") return escapeHtml(p).replace(/\n/g, "<br>");
      const i = bIdx++;
      return blankHtml(t.id, i, ans[i], "md", "", chk?.perItem?.[i], t.items[i].ans);
    }).join("");
    return wrapEx(t.id, "", `
      <div class="kp-head"><span class="kp-num-sub">b</span><span class="kp-instr">Ergänzen Sie den Text.</span></div>
      ${wordBankHtml(t.id, t.wordBank)}
      <div style="font-size:11.6px;line-height:1.8;">${flowHtml}</div>
    `);
  };

  // --- ÜB S. 54 ---
  R.ub_11 = (t) => {
    const ans = getTaskAnswerMap(t.id);
    const chk = state.checked[t.id];
    const opts = ["A","B","C","D","E","F","G","H"];
    return `
      <div class="kp-sec-title" style="margin-bottom:4px;">Hier fühle ich mich wohl</div>
      ${wrapEx(t.id, "", `
        <div class="kp-head"><span class="kp-num-main">11</span><span class="kp-instr">Lesen Sie die Blogeinträge im Kursbuch, Aufgabe 11a noch einmal. Ordnen Sie zu.</span></div>
        <div style="display:flex;justify-content:space-around;margin:8px 0 12px;">
          <img loading="lazy" decoding="async" class="zoomable-img" src="assets/kap4_v2/kb_11a_paula.webp" alt="Paula" style="width:142px;height:142px;border-radius:50%;object-fit:cover;cursor:zoom-in;" />
          <img loading="lazy" decoding="async" class="zoomable-img" src="assets/kap4_v2/kb_11a_chandan.webp" alt="Chandan" style="width:142px;height:142px;border-radius:50%;object-fit:cover;cursor:zoom-in;" />
        </div>
        <div style="display:grid;grid-template-columns:1fr 1fr;gap:12px;font-size:11.4px;line-height:1.55;">
          <div>
            <div>1. Paula ist Deutschlehrerin und freut sich, <span class="kp-blue-ink" style="border-bottom:1.4px solid #64748b;padding:0 6px;">D</span></div>
            ${t.items.map((it, i) => `<div>${escapeHtml(it.q)} ${selectBlankHtml(t.id, i, opts, ans[i], chk?.perItem?.[i], it.ans)}</div>`).join("")}
          </div>
          <div>${t.rightCol.map(r => `<div><strong>${escapeHtml(r.k)}</strong> ${escapeHtml(r.txt)}</div>`).join("")}</div>
        </div>
      `)}
    `;
  };

  R.ub_12a = (t) => {
    const ans = getTaskAnswerMap(t.id);
    const chk = state.checked[t.id];
    const row = (i) => {
      const it = t.items[i];
      return `<div>${escapeHtml(it.pre)}${blankHtml(t.id, i, ans[i], "md", "", chk?.perItem?.[i], it.ans)}</div>`;
    };
    return wrapEx(t.id, `<span class="kp-static-ico">${ico("book", 14)}</span>`, `
      <div style="display:grid;grid-template-columns:1.4fr 0.72fr;gap:12px;align-items:start;">
        <div>
          <div class="kp-head"><span class="kp-num-main">12</span><span class="kp-num-sub">a</span><span class="kp-instr">Wie heißt das Gegenteil? Notieren Sie.</span></div>
          ${wordBankHtml(t.id, t.wordBank)}
        </div>
        <div class="kp-tip-box" style="margin-top:8px;font-size:10.9px;">
          <span class="kp-dark-badge">!</span>
          Das Präfix <strong><em>un-</em></strong> drückt das Gegenteil aus.<br>
          <em>höflich ↔ <strong>un</strong>höflich</em>
        </div>
      </div>
      <div style="display:grid;grid-template-columns:1fr 1fr;gap:4px 16px;font-size:11.6px;line-height:1.7;">
        <div>${[0,1,2,3,4,5].map(row).join("")}</div>
        <div>${[6,7,8,9].map(row).join("")}</div>
      </div>
    `);
  };

  R.ub_12b = (t) => {
    const ans = getTaskAnswerMap(t.id);
    const chk = state.checked[t.id];
    return wrapEx(t.id, "", `
      <div class="kp-head"><span class="kp-num-sub">b</span><span class="kp-instr">An einem anderen Ort / In einem anderen Land. Ergänzen Sie.</span></div>
      ${wordBankHtml(t.id, t.wordBank)}
      <div style="font-size:11.6px;line-height:1.75;">
        ${t.items.map((it, i) => `<div>${escapeHtml(it.pre)}${blankHtml(t.id, i, ans[i], "md", "", chk?.perItem?.[i], it.ans)}${escapeHtml(it.post)}</div>`).join("")}
      </div>
    `);
  };

  // --- ÜB S. 55 (Rückblick) ---
  function canDoStripHtml(id, iconName, text, kbRef, ubRef) {
    const cur = state.canDo[id] ?? -1;
    return `
      <div style="background:#ffffff;padding:5px 12px;margin:6px 0 10px;display:grid;grid-template-columns:36px 1fr 104px 42px 42px;align-items:center;gap:6px;font-size:11.3px;">
        <span style="color:#64748b;">${ico(iconName, 14)}</span>
        <span>${escapeHtml(text)}</span>
        <div style="display:flex;gap:5px;justify-content:center;">
          ${[0,1,2,3].map(lv => `<button type="button" style="border:none;background:none;padding:0;display:flex;flex-direction:column;align-items:center;gap:1px;" data-cando-id="${escapeHtml(id)}" data-cando-lv="${lv}">
            ${smileySvg(lv, cur === lv)}
            <span class="kp-sq ${cur === lv ? "selected" : ""}" style="width:12px;height:12px;font-size:9px;">${cur === lv ? "✓" : ""}</span>
          </button>`).join("")}
        </div>
        <span style="font-size:10.5px;color:#475569;">${escapeHtml(kbRef)}</span>
        <span style="font-size:10.5px;color:#475569;">${escapeHtml(ubRef)}</span>
      </div>`;
  }

  R.ub_r1 = (t, ctx) => `
    ${wrapEx(t.id, "", `
      <div class="kp-head"><span class="kp-num-main">R1</span><span class="kp-instr">Ergänzen Sie die Sätze.</span></div>
      <div style="display:grid;grid-template-columns:1fr 1fr;gap:2px 16px;font-size:11.4px;margin-bottom:4px;">
        <div>1. Ich finde es nicht gut, wenn …</div><div>4. Wenn ich …, habe ich Angst.</div>
        <div>2. Ich bin glücklich, wenn …</div><div>5. Wenn ich …, entspanne ich mich.</div>
        <div>3. Ich bin traurig, wenn …</div><div>6. Wenn …, freue ich mich sehr.</div>
      </div>
      ${writingPadHtml(t.id, 2, t.promptText)}
    `)}
    ${ctx.mode === "book" ? `<div style="display:grid;grid-template-columns:1fr 42px 42px;font-size:10.5px;font-weight:700;padding:0 12px;margin-bottom:-4px;"><span></span><span>KB</span><span>ÜB</span></div>${canDoStripHtml("r1_c", "pen", "Ich kann Emotionen beschreiben.", "3", "3a, b, g")}` : ""}
  `;

  R.ub_r2 = (t, ctx) => {
    const flipped = !ui.r2Flipped;
    return `
      ${wrapEx(t.id, "", `
        <div style="display:flex;justify-content:space-between;align-items:center;">
          <div class="kp-head"><span class="kp-num-main">R2</span><span class="kp-instr">Sprechen Sie zu zweit.</span></div>
          <button type="button" class="kp-flip-btn" data-toggle-flip="r2">${ico("rotate", 11)} ${flipped ? "Karte B drehen" : "Original (180°)"}</button>
        </div>
        <div style="display:grid;grid-template-columns:1fr 1fr;gap:10px;margin-top:4px;font-size:11px;">
          <div style="border:1.2px solid #82b523;background:#fff;padding:7px 9px;">
            <strong style="color:#4f7b13;">A</strong><br>
            Ihr Partner / Ihre Partnerin erzählt. Reagieren Sie passend zu jeder Information.<br>
            Erzählen Sie Ihrem Partner / Ihrer Partnerin: eine Einladung zu einer Party bekommen / an dem Tag lange arbeiten / nach der Arbeit zur Party fahren / nichts mehr zum Essen da sein
          </div>
          <div class="kp-upside-body ${flipped ? "is-flipped" : ""}" style="border:1.2px solid #82b523;background:#fff;padding:7px 9px;">
            <strong style="color:#4f7b13;">B</strong><br>
            Erzählen Sie Ihrem Partner / Ihrer Partnerin: eine Reise nach Basel machen / das Wetter schlecht sein / einen Schulfreund nach zehn Jahren wiedersehen / das Handy verlieren<br>
            Ihr Partner / Ihre Partnerin erzählt. Reagieren Sie passend zu jeder Information.
          </div>
        </div>
        ${writingPadHtml(t.id, 2, t.promptText)}
      `)}
      ${ctx.mode === "book" ? canDoStripHtml("r2_c", "chat", "Ich kann Freude oder Bedauern ausdrücken.", "8b–c", "8a–b") : ""}
    `;
  };

  R.ub_r3 = (t, ctx) => {
    const ans = getTaskAnswerMap(t.id);
    const chk = state.checked[t.id];
    const row = (i, q) => `<div style="margin-bottom:4px;">${escapeHtml(q)} ${blankHtml(t.id, i, ans[i], "md", "", chk?.perItem?.[i], t.items[i].ans)}</div>`;
    return `
      ${wrapEx(t.id, audioTriggerHtml(["ub_1_39", "ub_1_40"], "1.39–40"), `
        <div class="kp-head"><span class="kp-num-main">R3</span><span class="kp-instr">Hören Sie die Veranstaltungstipps und ergänzen Sie die Informationen.</span></div>
        <div style="display:grid;grid-template-columns:1fr 1fr;gap:10px;margin-top:4px;font-size:11.2px;">
          <div style="border:1.2px solid #94a3b8;background:#fff;padding:7px 9px;">
            <div class="kp-blue-ink" style="font-weight:700;margin-bottom:4px;">1. Altstadtfest</div>
            ${row(0, "Wann ist das Fest?")}
            ${row(1, "Was gibt es?")}
            ${row(2, "Welche Straßenbahn fährt hin?")}
          </div>
          <div style="border:1.2px solid #94a3b8;background:#fff;padding:7px 9px;">
            <div class="kp-blue-ink" style="font-weight:700;margin-bottom:4px;">2. Chiemsee-Festival</div>
            ${row(3, "Wie viele Bands spielen?")}
            ${row(4, "Was kostet eine Karte?")}
            ${row(5, "Um wie viel Uhr fängt es an?")}
          </div>
        </div>
      `)}
      ${ctx.mode === "book" ? canDoStripHtml("r3_c", "audio", "Ich kann Informationen über Veranstaltungen verstehen.", "10a–c", "10") : ""}
    `;
  };

  R.ub_lws1 = (t) => wrapEx(t.id, "", `
    <div style="font-weight:700;font-size:11.6px;margin-bottom:4px;">Notieren Sie positive und negative Gefühle.</div>
    <div style="display:grid;grid-template-columns:1fr 1fr;gap:14px;text-align:center;font-size:15px;margin-bottom:4px;"><div>😊</div><div>☹️</div></div>
    ${writingPadHtml(t.id, 2, t.promptText)}
  `);

  R.ub_lws2 = (t) => wrapEx(t.id, "", `
    <div style="font-weight:700;font-size:11.6px;margin-bottom:4px;">Reagieren Sie.</div>
    <div style="font-size:11.3px;line-height:1.5;margin-bottom:4px;">
      1. Sie bekommen eine Einladung zu einer Hochzeit.<br>
      2. Sie haben einen Freund / eine Freundin nicht angerufen.<br>
      3. Ein Wasserglas ist auf den Boden gefallen. Ihr Kollege / Ihre Kollegin entschuldigt sich.
    </div>
    ${writingPadHtml(t.id, 2, t.promptText)}
  `);

  // ---------------- Full Book Page Renderers (Chrome + Layout) ----------------
  function pageChromeTop(meta) {
    return `
      <div class="kp-topbar">
        <div class="kp-rule-teal"></div>
        <div class="kp-chap-tab">4</div>
        <div class="kp-rule-green"></div>
        <div class="kp-topic-line">${escapeHtml(meta.topic || "")}</div>
      </div>`;
  }

  function pageChromeFooter(meta) {
    if (meta.side === "even") {
      return `<div class="kp-footer"><span class="kp-footer-num">${meta.page}</span><span class="kp-footer-word">${escapeHtml(meta.word)}</span></div>`;
    }
    return `<div class="kp-footer"><span class="kp-footer-word">${escapeHtml(meta.word)}</span><span class="kp-footer-num">${meta.page}</span></div>`;
  }

  function renderKbPageHtml(meta) {
    const p = meta.page;
    let body = "";
    let extraPageCls = "";

    if (p === 44) {
      extraPageCls = "is-cover-bg";
      body = `
        <div class="kp-cover-banner">
          <div class="kp-cover-goals">über Gefühle sprechen | Glückwünsche ausdrücken | sich bedanken | Freude oder Bedauern ausdrücken | über ein Ereignis / eine Veranstaltung sprechen | Blogs verstehen und schreiben</div>
          <h1 class="kp-cover-h1">Große und kleine Gefühle</h1>
        </div>
        <div style="display:grid;grid-template-columns:1.22fr 1fr;gap:8px;margin:8px -12px 10px;">
          <div class="kp-collage-tile" style="height:495px;">
            <img loading="lazy" decoding="async" class="zoomable-img" src="assets/kap4_v2/kb_1a_A.webp" alt="Foto A" style="object-position:top;" />
            ${wordStripHtml("A", ["die Ringe","das Fest","das Paar","das Brautkleid","glücklich","lieben"], "kb_1c")}
          </div>
          <div style="display:flex;flex-direction:column;gap:8px;">
            <div class="kp-collage-tile" style="height:244px;">
              <img loading="lazy" decoding="async" class="zoomable-img" src="assets/kap4_v2/kb_1a_B.webp" alt="Foto B" />
              ${wordStripHtml("B", ["die Firma","die Getränke","die Kollegen","das Gebäck","kennenlernen"], "kb_1c")}
            </div>
            <div class="kp-collage-tile" style="height:243px;">
              <img loading="lazy" decoding="async" class="zoomable-img" src="assets/kap4_v2/kb_1a_C.webp" alt="Foto C" style="object-position:top;" />
              ${wordStripHtml("C", ["die Schultüte","die Überraschung","der Schulranzen","aufgeregt sein","beginnen"], "kb_1c")}
            </div>
          </div>
        </div>
        ${R.kb_1a(DATA.tasksById.kb_1a, { mode: "book", pageNum: 44 })}
        ${R.kb_1b(DATA.tasksById.kb_1b, { mode: "book", pageNum: 44 })}
        ${R.kb_1c(DATA.tasksById.kb_1c, { mode: "book", pageNum: 44 })}
      `;
      return `<div class="bk-page is-even ${extraPageCls}" data-page-key="KB_${p}">${body}${pageChromeFooter(meta)}</div>`;
    }

    if (p === 45) {
      extraPageCls = "is-cover-bg";
      body = `
        <div class="kp-cover-right-top"></div>
        <div style="display:grid;grid-template-columns:1fr 118px;gap:0;margin:8px -32px 8px -12px;">
          <div class="kp-collage-tile" style="height:316px;">
            <img loading="lazy" decoding="async" class="zoomable-img" src="assets/kap4_v2/kb_1a_D.webp" alt="Foto D" />
            ${wordStripHtml("D", ["das Baby","die Babykleidung","süß","gratulieren","der Storch","schmücken"], "kb_1c")}
          </div>
          <div class="kp-cover-num-card" style="height:316px;">4</div>
        </div>
        <div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;margin:0 -12px 14px;">
          <div class="kp-collage-tile" style="height:245px;">
            <img loading="lazy" decoding="async" class="zoomable-img" src="assets/kap4_v2/kb_1a_E.webp" alt="Foto E" />
            ${wordStripHtml("E", ["die Medaille","die Siegerin","der Marathon","stolz sein","laufen","gewinnen"], "kb_1c")}
          </div>
          <div class="kp-collage-tile" style="height:245px;">
            <img loading="lazy" decoding="async" class="zoomable-img" src="assets/kap4_v2/kb_1a_F.webp" alt="Foto F" />
            ${wordStripHtml("F", ["das Auto","der Führerschein","nervös sein","die Prüfung bestehen"], "kb_1c")}
          </div>
        </div>
        ${R.kb_2(DATA.tasksById.kb_2, { mode: "book", pageNum: 45 })}
      `;
      return `<div class="bk-page is-odd ${extraPageCls}" data-page-key="KB_${p}">${body}${pageChromeFooter(meta)}</div>`;
    }

    if (p === 46) {
      body = `
        <div class="kp-sec-title" style="padding-left:48px;">Ich bin glücklich, wenn …</div>
        ${R.kb_3a(DATA.tasksById.kb_3a, { mode: "book", pageNum: 46 })}
        ${R.kb_3b(DATA.tasksById.kb_3b, { mode: "book", pageNum: 46 })}
        ${R.kb_3c(DATA.tasksById.kb_3c, { mode: "book", pageNum: 46 })}
        ${R.kb_3d(DATA.tasksById.kb_3d, { mode: "book", pageNum: 46 })}
      `;
    } else if (p === 47) {
      body = `
        ${R.kb_3e(DATA.tasksById.kb_3e, { mode: "book", pageNum: 47 })}
        ${R.kb_4a(DATA.tasksById.kb_4a, { mode: "book", pageNum: 47 })}
        ${R.kb_4b(DATA.tasksById.kb_4b, { mode: "book", pageNum: 47 })}
        ${R.kb_4c(DATA.tasksById.kb_4c, { mode: "book", pageNum: 47 })}
        ${R.kb_4d(DATA.tasksById.kb_4d, { mode: "book", pageNum: 47 })}
      `;
    } else if (p === 48) {
      body = `
        <div class="kp-sec-title" style="padding-left:48px;">Die Geburtstagsparty</div>
        ${R.kb_5a(DATA.tasksById.kb_5a, { mode: "book", pageNum: 48 })}
        ${R.kb_5b(DATA.tasksById.kb_5b, { mode: "book", pageNum: 48 })}
        ${R.kb_5c(DATA.tasksById.kb_5c, { mode: "book", pageNum: 48 })}
        ${R.kb_6a(DATA.tasksById.kb_6a, { mode: "book", pageNum: 48 })}
        ${R.kb_6b(DATA.tasksById.kb_6b, { mode: "book", pageNum: 48 })}
        ${R.kb_6c(DATA.tasksById.kb_6c, { mode: "book", pageNum: 48 })}
      `;
    } else if (p === 49) {
      body = `
        ${R.kb_7(DATA.tasksById.kb_7, { mode: "book", pageNum: 49 })}
        ${R.kb_8a(DATA.tasksById.kb_8a, { mode: "book", pageNum: 49 })}
        ${R.kb_8b(DATA.tasksById.kb_8b, { mode: "book", pageNum: 49 })}
        ${R.kb_8c(DATA.tasksById.kb_8c, { mode: "book", pageNum: 49 })}
        ${R.kb_9a(DATA.tasksById.kb_9a, { mode: "book", pageNum: 49 })}
        ${R.kb_9b(DATA.tasksById.kb_9b, { mode: "book", pageNum: 49 })}
        ${R.kb_9c(DATA.tasksById.kb_9c, { mode: "book", pageNum: 49 })}
      `;
    } else if (p === 50) {
      extraPageCls = "is-kk-bg";
      body = `
        <div class="kp-sec-title" style="padding-left:48px;">Ein Fest im Norden</div>
        ${R.kb_10a(DATA.tasksById.kb_10a, { mode: "book", pageNum: 50 })}
        ${R.kb_10b(DATA.tasksById.kb_10b, { mode: "book", pageNum: 50 })}
        ${R.kb_10c(DATA.tasksById.kb_10c, { mode: "book", pageNum: 50 })}
      `;
    } else if (p === 51) {
      extraPageCls = "is-kk-bg";
      body = `
        <div class="kp-sec-title" style="padding-left:48px;">Hier fühle ich mich wohl</div>
        ${R.kb_11a(DATA.tasksById.kb_11a, { mode: "book", pageNum: 51 })}
        ${R.kb_11b(DATA.tasksById.kb_11b, { mode: "book", pageNum: 51 })}
        ${R.kb_12(DATA.tasksById.kb_12, { mode: "book", pageNum: 51 })}
      `;
    } else if (p === 52) {
      body = `
        <div class="kp-filmstrip"></div>
        <div class="kp-sec-title" style="padding-left:48px;">Die Netzwerk-WG</div>
        ${R.kb_13a(DATA.tasksById.kb_13a, { mode: "book", pageNum: 52 })}
        ${R.kb_13b(DATA.tasksById.kb_13b, { mode: "book", pageNum: 52 })}
        ${R.kb_13c(DATA.tasksById.kb_13c, { mode: "book", pageNum: 52 })}
        ${R.kb_14a(DATA.tasksById.kb_14a, { mode: "book", pageNum: 52 })}
        ${R.kb_14b(DATA.tasksById.kb_14b, { mode: "book", pageNum: 52 })}
        ${R.kb_15a(DATA.tasksById.kb_15a, { mode: "book", pageNum: 52 })}
        ${R.kb_15b(DATA.tasksById.kb_15b, { mode: "book", pageNum: 52 })}
      `;
    } else if (p === 53) {
      extraPageCls = "is-kk-bg";
      const redeSp = (txt) => `<div style="cursor:pointer;padding:1px 0;" data-speak-text="${escapeHtml(txt)}" title="Klicken zum Anhören">${escapeHtml(txt)}</div>`;
      body = `
        <div style="background:#fff;padding:14px 18px;margin:10px 0 14px;box-shadow:0 1px 4px rgba(0,0,0,0.06);">
          <div style="color:var(--klett-green-deep);font-weight:700;font-size:11.8px;margin-bottom:3px;">über Gefühle sprechen</div>
          <div style="font-size:11.4px;line-height:1.45;margin-bottom:10px;">
            ${redeSp("Ich bin glücklich / unglücklich / nervös / traurig / genervt / sauer, wenn …")}
            ${redeSp("Wenn …, freue ich mich.")}
            ${redeSp("Wenn …, habe ich Angst.")}
          </div>
          <div style="display:grid;grid-template-columns:1fr 1fr;gap:16px;font-size:11.3px;line-height:1.42;margin-bottom:10px;">
            <div>
              <div style="color:var(--klett-green-deep);font-weight:700;margin-bottom:2px;">Glückwünsche aussprechen</div>
              ${redeSp("Viel Glück! / Alles Gute! / Alles Liebe!")}
              ${redeSp("Wir gratulieren dir/euch/Ihnen sehr herzlich zu …")}
              ${redeSp("Herzlichen Glückwunsch zur Hochzeit / zum Geburtstag / zu …")}
              ${redeSp("Wir wünschen euch für die Zukunft, dass …")}
            </div>
            <div>
              <div style="color:var(--klett-green-deep);font-weight:700;margin-bottom:2px;">sich bedanken</div>
              ${redeSp("Danke! / Danke sehr! / Danke schön für …!")}
              ${redeSp("Herzlichen Dank für die Glückwünsche und Geschenke zu unserer Hochzeit / zu meinem Geburtstag / zu …")}
              ${redeSp("Tausend Dank für die Einladung zu …")}
            </div>
          </div>
          <div style="display:grid;grid-template-columns:1fr 1.1fr 1fr;gap:12px;font-size:11.3px;line-height:1.42;margin-bottom:10px;">
            <div>
              <div style="color:var(--klett-green-deep);font-weight:700;margin-bottom:2px;">Freude ausdrücken</div>
              ${redeSp("Das gibt’s doch nicht!")}${redeSp("Ich freue mich auch!")}${redeSp("Das ist ja toll!")}${redeSp("Ich freue mich riesig.")}${redeSp("So ein Glück!")}
            </div>
            <div>
              <div style="color:var(--klett-green-deep);font-weight:700;margin-bottom:2px;">Bedauern ausdrücken</div>
              ${redeSp("Schade!")}${redeSp("Das tut mir (wirklich) leid.")}${redeSp("So ein Pech!")}${redeSp("Entschuldige, das darf doch nicht wahr sein!")}
            </div>
            <div>
              <div style="color:var(--klett-green-deep);font-weight:700;margin-bottom:2px;">beruhigen</div>
              ${redeSp("Das macht (doch) nichts.")}${redeSp("Keine Sorge. Es geht schon wieder.")}${redeSp("Hauptsache, wir feiern jetzt.")}${redeSp("Es ist alles okay.")}
            </div>
          </div>
          <div style="color:var(--klett-green-deep);font-weight:700;font-size:11.5px;margin-bottom:3px;">über ein Ereignis / eine Veranstaltung sprechen</div>
          <div style="display:grid;grid-template-columns:1fr 1fr;gap:14px;font-size:11.2px;line-height:1.42;">
            <div>
              ${redeSp("… ist bekannt für …")}${redeSp("… findet immer im Juni/Herbst/… statt.")}${redeSp("… Menschen besuchen die Veranstaltung.")}${redeSp("Man kann dort … sehen/machen/essen/hören/…")}${redeSp("Es gibt dort (immer) …")}
            </div>
            <div>
              ${redeSp("… endet mit …")}${redeSp("… macht (sicher) Spaß, weil …")}${redeSp("Das Fest / Die Veranstaltung ist kostenlos. / Ein Ticket kostet …")}
            </div>
          </div>
        </div>
        <div style="background:#fff;padding:14px 18px;box-shadow:0 1px 4px rgba(0,0,0,0.06);">
          <div class="kp-g-title">Nebensatz mit <em>wenn</em></div>
          <div style="border:1px solid #d86a1f;padding:10px 12px;font-size:11.2px;margin-bottom:12px;">
            <div style="display:grid;grid-template-columns:1fr 1fr;gap:10px;">
              <div><strong>Hauptsatz</strong><br><div class="kp-pos2-cell"><span class="kp-pos2-wm">2</span><div class="kp-pos2-fg">Ich <span class="kp-verb-o">bin</span> nervös,<br>Ich <span class="kp-verb-o">bin</span> glücklich,<br>Ich <span class="kp-verb-o">habe</span> Angst,</div></div></div>
              <div><strong>Nebensatz</strong><br><strong>wenn</strong> ich eine Prüfung <span class="kp-verb-o">habe.</span><br><strong>wenn</strong> ich mit Freunden <span class="kp-verb-o">feiern kann.</span><br><strong>wenn</strong> ich einen Horrorfilm <span class="kp-verb-o">sehe.</span></div>
              <div><strong>Nebensatz</strong><br><strong>Wenn</strong> ich eine Prüfung <span class="kp-verb-o">habe,</span><br><strong>Wenn</strong> ich mit Freunden <span class="kp-verb-o">feiern kann,</span><br><strong>Wenn</strong> ich einen Horrorfilm <span class="kp-verb-o">sehe,</span></div>
              <div><strong>Hauptsatz</strong><br><div class="kp-pos2-cell"><span class="kp-pos2-wm" style="left:50px;">2</span><div class="kp-pos2-fg">(dann) <span class="kp-verb-o">bin</span> ich nervös.<br>(dann) <span class="kp-verb-o">bin</span> ich glücklich.<br>(dann) <span class="kp-verb-o">habe</span> ich Angst.</div></div></div>
            </div>
          </div>
          <div class="kp-g-title">reflexive Verben</div>
          <div style="display:grid;grid-template-columns:180px 1fr;gap:16px;align-items:center;font-size:11.2px;">
            <div style="border:1px solid #d86a1f;padding:8px 10px;line-height:1.5;">
              <strong>ich</strong> freue <strong>mich</strong><br><strong>du</strong> freust <strong>dich</strong><br><strong>er/es/sie</strong> freut <strong>sich</strong><br>
              <strong>wir</strong> freuen <strong>uns</strong><br><strong>ihr</strong> freut <strong>euch</strong><br><strong>sie/Sie</strong> freuen <strong>sich</strong>
            </div>
            <div><em>weitere reflexive Verben:</em> sich ärgern, sich ausruhen, sich bedanken, sich entscheiden, sich entschuldigen, sich erinnern, sich langweilen, sich streiten, sich treffen, sich unterhalten, sich verabschieden …</div>
          </div>
        </div>
      `;
    }

    return `<div class="bk-page is-${meta.side} ${extraPageCls}" data-page-key="KB_${p}">${pageChromeTop(meta)}${body}${pageChromeFooter(meta)}</div>`;
  }

  const LWS_CTX = {
    schmuecken: "Das Haus zur Geburt schmücken.",
    bestehen: "Herzlichen Glückwunsch! Prüfung bestanden.",
    dabei_sein: "Schade, wenn ich nicht dabei sein kann.",
    angst_haben: "Wenn ich einen Horrorfilm sehe, habe ich Angst.",
    wohlfuehlen: "Ich fühle mich in Kiel sehr wohl.",
    aergern: "Ich ärgere mich über die Verspätung.",
    streiten: "Mit wem streitest du dich manchmal?",
    beruhigen: "Keine Sorge — jemanden beruhigen.",
    erinnern: "Erinnerst du dich an Tims Party?",
    gewoehnen: "Ich habe mich an die Währung gewöhnt.",
    austauschen: "Wir tauschen uns über Erfahrungen aus.",
    unterhalten: "Auf der Party habe ich mich unterhalten.",
    anbieten: "Ich möchte meinen Gästen etwas anbieten.",
    ausruhen: "Wann ruhst du dich nach der Arbeit aus?",
    entscheiden: "Hast du dich für eine Party entschieden?",
    bewundern: "Man kann viele alte Schiffe bewundern.",
    unterrichten: "Paula unterrichtet Deutsch im Sprachkurs.",
    wegfahren: "Wenn Freunde wegfahren, bin ich traurig.",
    erkennen: "Erkennen Sie die Emotion beim Hören?",
    gestalten: "Ein Plakat über ein Fest gestalten.",
    strukturieren: "Texte mit Überschriften strukturieren."
  };

  function renderLwsColumnHtml(items) {
    const showAr = Boolean(ui.showArabic);
    return items.map(w => {
      const val = (state.lwsNotes && state.lwsNotes[w.id]) || "";
      const ctx = LWS_CTX[w.id] || "";
      const tip = `${w.en}${showAr && w.ar ? " · " + w.ar : ""} (Klick zum Anhören)`;
      return `
        <div style="display:grid;grid-template-columns:1fr 122px;gap:8px;align-items:end;margin-bottom:5px;font-size:10.9px;">
          <div>
            <span style="cursor:pointer;" data-speak-text="${escapeHtml(w.speak || w.de)}" title="${escapeHtml(tip)}">${escapeHtml(w.de)}</span>
            ${ctx ? `<div class="al-lws-ctx">${escapeHtml(ctx)}</div>` : ""}
          </div>
          <input type="text" class="kp-blank" style="width:100%;font-size:10.5px;" value="${escapeHtml(val)}" data-lws-id="${escapeHtml(w.id)}" placeholder="${showAr ? escapeHtml(w.ar || "") : ""}" title="${escapeHtml(tip)}" />
        </div>`;
    }).join("");
  }

  function renderUbPageHtml(meta) {
    const p = meta.page;
    let body = "";
    let extraPageCls = "";

    if (p === 46) {
      body = `
        ${R.ub_1a(DATA.tasksById.ub_1a, { mode: "book", pageNum: 46 })}
        ${R.ub_1b(DATA.tasksById.ub_1b, { mode: "book", pageNum: 46 })}
      `;
    } else if (p === 47) {
      body = `
        ${R.ub_1c(DATA.tasksById.ub_1c, { mode: "book", pageNum: 47 })}
        ${R.ub_2(DATA.tasksById.ub_2, { mode: "book", pageNum: 47 })}
        ${R.ub_3a_1(DATA.tasksById.ub_3a_1, { mode: "book", pageNum: 47 })}
      `;
    } else if (p === 48) {
      body = `
        ${R.ub_3b(DATA.tasksById.ub_3b, { mode: "book", pageNum: 48 })}
        ${R.ub_3c(DATA.tasksById.ub_3c, { mode: "book", pageNum: 48 })}
        ${R.ub_3d(DATA.tasksById.ub_3d, { mode: "book", pageNum: 48 })}
      `;
    } else if (p === 49) {
      body = `
        ${R.ub_3e(DATA.tasksById.ub_3e, { mode: "book", pageNum: 49 })}
        ${R.ub_3f(DATA.tasksById.ub_3f, { mode: "book", pageNum: 49 })}
        ${R.ub_3g(DATA.tasksById.ub_3g, { mode: "book", pageNum: 49 })}
        ${R.ub_4a(DATA.tasksById.ub_4a, { mode: "book", pageNum: 49 })}
      `;
    } else if (p === 50) {
      body = `
        ${R.ub_4b(DATA.tasksById.ub_4b, { mode: "book", pageNum: 50 })}
        ${R.ub_4c(DATA.tasksById.ub_4c, { mode: "book", pageNum: 50 })}
        ${R.ub_5(DATA.tasksById.ub_5, { mode: "book", pageNum: 50 })}
      `;
    } else if (p === 51) {
      body = `
        ${R.ub_6a(DATA.tasksById.ub_6a, { mode: "book", pageNum: 51 })}
        ${R.ub_6b(DATA.tasksById.ub_6b, { mode: "book", pageNum: 51 })}
        ${R.ub_6c(DATA.tasksById.ub_6c, { mode: "book", pageNum: 51 })}
      `;
    } else if (p === 52) {
      body = `
        ${R.ub_7(DATA.tasksById.ub_7, { mode: "book", pageNum: 52 })}
        ${R.ub_8a(DATA.tasksById.ub_8a, { mode: "book", pageNum: 52 })}
        ${R.ub_8b(DATA.tasksById.ub_8b, { mode: "book", pageNum: 52 })}
        ${R.ub_8c(DATA.tasksById.ub_8c, { mode: "book", pageNum: 52 })}
        ${R.ub_9a(DATA.tasksById.ub_9a, { mode: "book", pageNum: 52 })}
        ${R.ub_9b(DATA.tasksById.ub_9b, { mode: "book", pageNum: 52 })}
      `;
    } else if (p === 53) {
      body = `
        ${R.ub_10a(DATA.tasksById.ub_10a, { mode: "book", pageNum: 53 })}
        ${R.ub_10b(DATA.tasksById.ub_10b, { mode: "book", pageNum: 53 })}
      `;
    } else if (p === 54) {
      body = `
        ${R.ub_11(DATA.tasksById.ub_11, { mode: "book", pageNum: 54 })}
        ${R.ub_12a(DATA.tasksById.ub_12a, { mode: "book", pageNum: 54 })}
        ${R.ub_12b(DATA.tasksById.ub_12b, { mode: "book", pageNum: 54 })}
      `;
    } else if (p === 55) {
      extraPageCls = "is-rueck-bg";
      const extraCanDo = [
        ["cd1", "audio", "… Informationen zu besonderen Ereignissen und Festen verstehen.", "1b", "1"],
        ["cd2", "chat", "… ein Fest beschreiben.", "2, 5a", "2"],
        ["cd3", "pen", "… Einladungen, Glückwünsche und Dank verstehen und aussprechen.", "4", "4"],
        ["cd4", "book", "… Anzeigen für Veranstaltungsräume und -orte verstehen.", "", "5"],
        ["cd5", "pen", "… eine kurze Geschichte schreiben.", "", "7"],
        ["cd6", "audio", "… in Gesprächen Freude oder Bedauern verstehen.", "8a", ""],
        ["cd7", "chat", "… über Veranstaltungen berichten.", "10d", ""],
        ["cd8", "book", "… Berichte über Auslandserfahrungen verstehen.", "11", "11"],
        ["cd9", "pen", "… über Erfahrungen im Ausland berichten.", "12", ""]
      ];
      body = `
        ${R.ub_r1(DATA.tasksById.ub_r1, { mode: "book", pageNum: 55 })}
        ${R.ub_r2(DATA.tasksById.ub_r2, { mode: "book", pageNum: 55 })}
        ${R.ub_r3(DATA.tasksById.ub_r3, { mode: "book", pageNum: 55 })}
        <div style="background:#fff;padding:8px 12px;margin-top:8px;">
          <div style="display:grid;grid-template-columns:36px 1fr 104px 42px 42px;align-items:center;font-weight:800;font-size:11px;margin-bottom:4px;">
            <span></span><span>Außerdem kann ich …</span><span style="display:flex;gap:5px;justify-content:center;">${[0,1,2,3].map(lv => smileySvg(lv, false)).join("")}</span><span>KB</span><span>ÜB</span>
          </div>
          ${extraCanDo.map(([id, ic, txt, kb, ub]) => {
            const cur = state.canDo[id] ?? -1;
            return `<div style="display:grid;grid-template-columns:36px 1fr 104px 42px 42px;align-items:center;gap:6px;font-size:10.8px;padding:2px 0;">
              <span style="color:#64748b;">${ico(ic, 12)}</span>
              <span>${escapeHtml(txt)}</span>
              <div style="display:flex;gap:5px;justify-content:center;">
                ${[0,1,2,3].map(lv => `<button type="button" style="border:none;background:none;padding:0;" data-cando-id="${id}" data-cando-lv="${lv}"><span class="kp-sq ${cur === lv ? "selected" : ""}" style="width:11px;height:11px;font-size:8px;">${cur === lv ? "✓" : ""}</span></button>`).join("")}
              </div>
              <span style="font-size:10px;color:#475569;">${kb}</span>
              <span style="font-size:10px;color:#475569;">${ub}</span>
            </div>`;
          }).join("")}
        </div>
      `;
    } else if (p === 56) {
      const v = DATA.vocabData;
      const t1 = v.filter(w => w.thema === "besondere Ereignisse");
      const t2 = v.filter(w => w.thema === "Glückwünsche ausdrücken");
      const t3 = v.filter(w => w.thema === "Gefühle");
      const t4 = v.filter(w => w.thema === "andere wichtige Wörter und Wendungen");
      const leftCol = [
        `<div style="color:var(--klett-green-deep);font-weight:800;font-size:11.6px;margin-bottom:4px;">besondere Ereignisse</div>`,
        renderLwsColumnHtml(t1.slice(0, 15)),
        `<div style="color:var(--klett-green-deep);font-weight:800;font-size:11.6px;margin:8px 0 4px;">Glückwünsche ausdrücken</div>`,
        renderLwsColumnHtml(t2),
        `<div style="color:var(--klett-green-deep);font-weight:800;font-size:11.6px;margin:8px 0 4px;">Gefühle</div>`,
        renderLwsColumnHtml(t3.slice(0, 3))
      ].join("");
      const rightCol = [
        renderLwsColumnHtml(t3.slice(3, 36)),
        `<div style="color:var(--klett-green-deep);font-weight:800;font-size:11.6px;margin:8px 0 4px;">andere wichtige Wörter und Wendungen</div>`,
        renderLwsColumnHtml(t4.slice(0, 2))
      ].join("");
      body = `
        <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;font-size:10.8px;color:#64748b;margin-bottom:6px;">
          <span>Klicken Sie auf ein deutsches Wort zum Vorlesen · rechts eigene Notiz/Übersetzung eintragen.</span>
          <button type="button" class="al-ad-btn al-ar-toggle ${ui.showArabic ? "is-active" : ""}" data-toggle-arabic="1" title="Arabische Übersetzung ein-/ausblenden" style="padding:2px 8px;font-size:10.5px;">AR</button>
        </div>
        <div style="display:grid;grid-template-columns:1fr 1fr;gap:18px;align-items:start;">
          <div>${leftCol}</div>
          <div>${rightCol}</div>
        </div>
      `;
    } else if (p === 57) {
      const t4 = DATA.vocabData.filter(w => w.thema === "andere wichtige Wörter und Wendungen");
      body = `
        <div style="display:flex;justify-content:flex-end;margin-bottom:4px;">
          <button type="button" class="al-ad-btn al-ar-toggle ${ui.showArabic ? "is-active" : ""}" data-toggle-arabic="1" title="Arabische Übersetzung ein-/ausblenden" style="padding:2px 8px;font-size:10.5px;">AR</button>
        </div>
        <div style="display:grid;grid-template-columns:1fr 1fr;gap:18px;align-items:start;margin-bottom:10px;">
          <div>${renderLwsColumnHtml(t4.slice(2, 12))}</div>
          <div>${renderLwsColumnHtml(t4.slice(12, 30))}</div>
        </div>
        <div style="margin-bottom:10px;">
          <div style="color:var(--klett-green-deep);font-weight:800;font-size:11.6px;margin-bottom:3px;">Wichtig für mich:</div>
          ${writingPadHtml("lws_wichtig_note", 3, "Eigene wichtige Wörter und Notizen ...")}
        </div>
        ${R.ub_lws1(DATA.tasksById.ub_lws1, { mode: "book", pageNum: 57 })}
        ${R.ub_lws2(DATA.tasksById.ub_lws2, { mode: "book", pageNum: 57 })}
      `;
    }

    return `<div class="bk-page is-${meta.side} ${extraPageCls}" data-page-key="UB_${p}">${pageChromeTop(meta)}${body}${pageChromeFooter(meta)}</div>`;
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
    if ((ui.sourceMode === "UB" && (pNums.includes(56) || pNums.includes(57))) ||
        (ui.sourceMode === "KB" && pNums.includes(53))) {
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
    return w >= 980 ? "spread" : "single";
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
      if (ui.sourceMode === "KB" && m.page === 53) {
        Object.keys(DATA.grammarCards).forEach(g => pushUniq(grammars, g));
        Object.keys(DATA.redemittelCards).forEach(r => pushUniq(redes, r));
      }
      (m.tasks || []).forEach(tid => {
        const t = DATA.tasksById[tid];
        if (!t) return;
        pushUniq(tasks, tid);
        if (t.audioId) pushUniq(audios, t.audioId);
        if (t.audioId2) pushUniq(audios, t.audioId2);
        if (tid === "kb_1b") ["kb_1_29","kb_1_30","kb_1_31"].forEach(a => pushUniq(audios, a));
        if (tid === "ub_4b") ["ub_1_31","ub_1_32","ub_1_33","ub_1_34"].forEach(a => pushUniq(audios, a));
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
    if (txtEl) txtEl.textContent = `${solved} / ${all.length}`;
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
        const topic = sp[0].topic || (sp[0].page === 44 ? "Auftakt: Große und kleine Gefühle" : "");
        return `<button type="button" class="al-ch-row ${isActive ? "active" : ""}" data-sb-jump-src="${src}" data-sb-jump-p="${sp[0].page}">
          <span style="min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">${escapeHtml(lbl)} · ${escapeHtml(topic)}</span>
          <span class="al-ch-sub">${tids.length ? `${solvedCnt}/${tids.length}` : "Info"}</span>
        </button>`;
      };
      const modRows = DATA.modules.map(m => {
        const isActive = ui.sourceMode === "ALL" && ui.activeMod === m.id;
        const solvedCnt = m.tasks.filter(t => state.checked[t.id]?.solved).length;
        return `<button type="button" class="al-ch-row ${isActive ? "active" : ""}" data-sb-mod="${escapeHtml(m.id)}">
          <span>${escapeHtml(m.short)}</span>
          <span class="al-ch-sub">${solvedCnt}/${m.tasks.length}</span>
        </button>`;
      }).join("");
      body.innerHTML = `
        <div class="al-ch-group-lbl">Kursbuch · Kapitel 4 (S. 44–53)</div>
        ${kbSpreads.map(sp => spreadRow("KB", sp)).join("")}
        <div class="al-ch-group-lbl">Übungsbuch · Kapitel 4 (S. 46–57)</div>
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
          ${res.tasks.includes("kb_1c") ? `<button type="button" class="al-media-item" data-open-vocab-tab="kb1c_pics"><span>🖼️</span><span>Klett Bildkarten (18 · KB 1c)</span></button>` : ""}
          ${res.tasks.includes("ub_12a") ? `<button type="button" class="al-media-item" data-open-vocab-tab="ub12a_opp"><span>↔️</span><span>Klett Gegenteil-Karten (20 · ÜB 12a)</span></button>` : ""}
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
          <button type="button" class="al-media-item" data-open-vocab-tab="kb1c_pics"><span>🖼️</span><span>Klett Bildkarten (18 · KB 1c)</span></button>
          <button type="button" class="al-media-item" data-open-vocab-tab="ub12a_opp"><span>↔️</span><span>Klett Gegenteil-Karten (20 · ÜB 12a)</span></button>
          <button type="button" class="al-media-item" data-open-gen="kurssprache">${ico("chat", 13)}<span>Kurssprache &amp; Infos</span></button>
          <button type="button" class="al-media-item" data-open-gen="dach">${ico("link", 13)}<span>D-A-CH Landkarte (Feste &amp; Orte)</span></button>
        </div>
        <div class="al-media-card">
          <div class="al-media-card-head"><span>📄 Buch-Referenzen</span></div>
          <button type="button" class="al-media-item" data-sb-jump-src="KB" data-sb-jump-p="53">${ico("book", 13)}<span>Kurz &amp; Klar (KB S. 53)</span></button>
          <button type="button" class="al-media-item" data-sb-jump-src="UB" data-sb-jump-p="55">${ico("check", 13)}<span>Rückblick &amp; Can-Do (ÜB S. 55)</span></button>
          <button type="button" class="al-media-item" data-sb-jump-src="UB" data-sb-jump-p="56">${ico("list", 13)}<span>Lernwortschatz (ÜB S. 56–57)</span></button>
        </div>` : ""}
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
        <input type="number" class="al-page-inp" id="alPageInput" value="${cur}" min="${ui.sourceMode === "UB" ? 46 : 44}" max="${ui.sourceMode === "UB" ? 57 : 53}" aria-label="Seitenzahl" />
        <button type="button" class="al-tb-icon-btn" data-step-page="1" title="Nächste Seite">${ico("chevR", 16)}</button>
        <span style="font-size:12px;font-weight:700;color:var(--shell-muted);margin-left:4px;">${ui.sourceMode === "UB" ? "Übungsbuch" : "Kursbuch"} · S. ${rangeLbl}</span>
      `;
      const zVal = ui.zoomMode === "fit" ? "fit" : String(ui.zoomMode);
      const curKey = `page:${ui.sourceMode}:${cur}`;
      const isPageBm = window.BookStudioAddons?.isBookmarked(curKey);
      right.innerHTML = `
        <button type="button" class="al-read-toggle ${ui.readMode ? "active" : ""}" data-read-toggle aria-pressed="${ui.readMode ? "true" : "false"}" title="${ui.readMode ? "Zurück zur Buchseite (mit Zeichnungen)" : "Lesemodus: Aufgaben in normaler Größe"}">${ico(ui.readMode ? "book" : "list", 15)}<span>${ui.readMode ? "Buchseite" : "Lesemodus"}</span></button>
        <button type="button" class="al-tb-icon-btn ${ui.condBar === "search" ? "active" : ""}" data-cond-toggle="search" title="Im Kapitel suchen (Ctrl+K)">${ico("search", 16)}</button>
        <button type="button" class="al-tb-icon-btn ${ui.condBar === "view" ? "active" : ""}" data-cond-toggle="view" title="Seitenansicht (Einzel / Doppel / Auto)">${ico("spread", 16)}</button>
        <button type="button" class="al-tb-icon-btn ${ui.condBar === "version" ? "active" : ""}" id="alVersionBtn" data-cond-toggle="version" title="Notiz-Versionen anzeigen/wechseln">${ico("version", 16)}</button>
        <button type="button" class="al-tb-icon-btn" data-page-act="check" title="Sichtbare Seite(n) prüfen">${ico("check", 16)}</button>
        <button type="button" class="al-tb-icon-btn" data-page-act="sol" title="Lösungen ein-/ausblenden">${ico("bulb", 16)}</button>
        <div class="al-more-wrap">
          <button type="button" class="al-tb-icon-btn" id="alMoreBtn" title="Weitere Optionen">${ico("more", 16)}</button>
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
            <input type="search" class="v2-search-input" id="v2SearchInput" placeholder="Im gesamten Kapitel suchen (z. B. KB 3b, ÜB 6c, Kieler Woche) ..." autocomplete="off" />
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

    if (!exModalState) {
      modal.classList.add("hidden");
      minBar.classList.add("hidden");
      return;
    }

    const t = DATA.tasksById[exModalState.taskId];
    if (!t) return;
    const idx = exModalState.taskIds.indexOf(t.id);
    const total = exModalState.taskIds.length;

    if (exModalState.minimized) {
      modal.classList.add("hidden");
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
    if (t.id === "kb_1b") taskAudios.push("kb_1_29", "kb_1_30", "kb_1_31");
    if (t.id === "ub_4b") taskAudios.push("ub_1_31", "ub_1_32", "ub_1_33", "ub_1_34");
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
    const innerHtml = R[t.id] ? R[t.id](t, { mode: "cutout", pageNum: t.bookPage }) : "";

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
            <div class="al-ex-eyebrow">${escapeHtml(t.badge.replace(/\s*·.*$/, ""))} | Kapitel 4 · ${t.source === "ÜB" ? "Übungsbuch" : "Kursbuch"} S. ${t.bookPage}</div>
            <h2 class="al-ex-title" id="alExTitle">${escapeHtml(t.title)}</h2>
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
    const fn = R[t.id];
    const inner = fn ? fn(t, { mode: "cutout", pageNum: t.bookPage }) : "";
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
    document.body.classList.toggle("read-mode", Boolean(ui.readMode) && ui.sourceMode !== "ALL");
    if (ui.sourceMode !== "ALL" && ui.readMode) {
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
      requestAnimationFrame(() => { applyScale(); updateTaskBar(); });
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

    root.querySelectorAll("[data-tchart-idx]").forEach(btn => {
      btn.addEventListener("click", () => {
        const idx = Number(btn.getAttribute("data-tchart-idx"));
        const cur = getTaskAnswerMap("ub_3a_1");
        const c = cur[idx];
        cur[idx] = !c ? "😊 positiv" : (c === "😊 positiv" ? "☹️ negativ" : "😊 positiv");
        state.answers["ub_3a_1"] = cur;
        saveState();
        if (exModalState && !exModalState.minimized) renderExerciseModal();
        else renderWorkspace();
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

    root.querySelectorAll("[data-kb1c-chk]").forEach(chk => {
      chk.addEventListener("change", () => {
        const grpIdx = Number(chk.getAttribute("data-kb1c-grp"));
        const cur = getTaskAnswerMap("kb_1c");
        cur._words = (cur._words && typeof cur._words === "object") ? cur._words : {};
        const picked = Array.from(root.querySelectorAll(`[data-kb1c-chk][data-kb1c-grp="${grpIdx}"]:checked`))
          .map(el => el.getAttribute("data-kb1c-word"));
        cur._words[grpIdx] = picked;
        const grp = KB1C_GROUPS[grpIdx];
        const expectedSet = grp ? grp.expected : [];
        const isExact = picked.length === expectedSet.length && expectedSet.every(w => picked.includes(w));
        cur[grpIdx] = isExact ? (DATA.tasksById.kb_1c?.items?.[grpIdx]?.ans || picked.join(", ")) : picked.join(", ");
        state.answers["kb_1c"] = cur;
        saveState();
        if (exModalState && !exModalState.minimized && exModalState.taskId === "kb_1c") renderExerciseModal();
        else renderWorkspace();
        updateProgressPill();
      });
    });

    root.querySelectorAll("[data-mark-tok]").forEach(tok => {
      tok.addEventListener("click", () => {
        const k = tok.getAttribute("data-mark-tok");
        const cur = getTaskAnswerMap("kb_1c");
        cur._marked = cur._marked || {};
        cur._marked[k] = !cur._marked[k];
        state.answers["kb_1c"] = cur;
        saveState();
        tok.classList.toggle("is-marked", cur._marked[k]);
      });
    });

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
        if (w === "ub2") ui.ub2Flipped = !ui.ub2Flipped;
        else ui.r2Flipped = !ui.r2Flipped;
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

    root.querySelectorAll("[data-sol-task]").forEach(btn => {
      btn.addEventListener("click", () => {
        const tid = btn.getAttribute("data-sol-task");
        state.shownSol[tid] = !state.shownSol[tid];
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
      btn.addEventListener("click", () => openGrammarDrawer(btn.getAttribute("data-open-grammar")));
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
      const lbl = scope === "page" ? `Seite ${vis.map(m => m.page).join("–")} (${words.length} Wörter)` : `Kapitel 4 (${DATA.vocabData.length} Wörter)`;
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
        sub: meta?.topic || "Kapitel 4"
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
        sub: meta?.topic || "Kapitel 4"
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
      if (vlHit) rows.push(`<button type="button" class="v2-search-hit" data-search-zusatz="1"><span><span class="al-search-res-tag">Zusatz</span><strong>${escapeHtml(vlHit.subtitle)}</strong></span><span style="font-size:11px;color:var(--shell-muted);">YouTube</span></button>`);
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
      const lbl = scope === "page" ? `Seite ${vis.map(m => m.page).join("–")} (${words.length} Wörter)` : `Kapitel 4 (${DATA.vocabData.length} Wörter)`;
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
    try { annots = JSON.parse(localStorage.getItem("netzwerk_v2_annots_kap4") || "null"); } catch { /* ignore */ }
    try { lists = JSON.parse(localStorage.getItem("netzwerk_v2_lists_kap4") || "null"); } catch { /* ignore */ }
    try { tries = JSON.parse(localStorage.getItem(TRIES_KEY) || "null"); } catch { /* ignore */ }
    try { extra = JSON.parse(localStorage.getItem("netzwerk_v2_extra_kap4") || "null"); } catch { /* ignore */ }
    const bundle = {
      _bundleV2: 1,
      exportedAt: new Date().toISOString(),
      chapterKey: STORAGE_KEY,
      state,
      annots,
      lists,
      tries,
      extra
    };
    const blob = new Blob([JSON.stringify(bundle, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = CFG.backupName || "netzwerk_kap4_backup.json";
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
          state = { ...defaultState(), ...parsed.state };
          saveState();
          if (parsed.annots && typeof parsed.annots === "object") {
            localStorage.setItem("netzwerk_v2_annots_kap4", JSON.stringify(parsed.annots));
            window.BookAnnotations?.reloadFromStorage?.(document.getElementById("v2Workspace"));
          }
          if (parsed.lists && typeof parsed.lists === "object") {
            localStorage.setItem("netzwerk_v2_lists_kap4", JSON.stringify(parsed.lists));
            window.BookStudioAddons?.reloadFromStorage?.();
          }
          if (parsed.extra && typeof parsed.extra === "object") {
            localStorage.setItem("netzwerk_v2_extra_kap4", JSON.stringify(parsed.extra));
            window.BookStudioAddons?.reloadFromStorage?.();
          }
          if (parsed.tries && typeof parsed.tries === "object") {
            localStorage.setItem(TRIES_KEY, JSON.stringify(parsed.tries));
            triesMap = loadJson(TRIES_KEY, () => ({}));
          }
        } else {
          state = { ...defaultState(), ...parsed };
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
    if (!confirm("Fortschritt für Kapitel 4 wirklich komplett zurücksetzen?")) return;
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
        state = loadJson(STORAGE_KEY, defaultState);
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
    const bookMode = () => ui.sourceMode !== "ALL" && !ui.readMode && document.getElementById("bkScaleOuter");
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
  window.addEventListener("resize", () => {
    if (ui.sourceMode !== "ALL") applyScale();
  });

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
        ${next ? `<button type="button" class="al-pen-btn is-next" data-pen-step="1">Weiter zu ${escapeHtml(pageLabel(next))} ${ico("chevR", 16)}</button>` : `<span class="al-pen-done">Ende des ${ui.sourceMode === "UB" ? "Übungsbuch" : "Kursbuch"}-Kapitels ✓</span>`}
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
    return document.getElementById(`ex-${tid}`) || document.getElementById(`cutout-${tid}`);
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
    requestAnimationFrame(() => requestAnimationFrame(() => scrollToTask(tid, opts.smooth !== false)));
    if (opts.followNotes !== false && window.TeacherNotes?.isOpen?.()) window.TeacherNotes.open(tid, { keepScroll: true });
  }

  const taskBarState = { current: null, firstBelow: null, lockUntil: 0 };

  function detectCurrentTask() {
    const canvas = document.getElementById("alCanvas");
    const ws = document.getElementById("v2Workspace");
    if (!canvas || !ws) return;
    const cTop = canvas.getBoundingClientRect().top;
    const line = cTop + Math.min(160, canvas.clientHeight * 0.3);
    const els = [...ws.querySelectorAll(".kp-ex[data-ex-id], .bk-cutout-card[id^='cutout-']")];
    let cur = null;
    let firstBelow = null;
    for (const el of els) {
      const r = el.getBoundingClientRect();
      const id = el.getAttribute("data-ex-id") || el.id.replace(/^cutout-/, "");
      if (r.top <= line && r.bottom > cTop + 40) cur = id;
      if (!firstBelow && r.top > line) firstBelow = id;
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

  function renderTaskBar() {
    const bar = document.getElementById("alTaskBar");
    if (!bar) return;
    const tid = taskBarState.current;
    const seq = taskSequence();
    if (!tid) {
      const nextId = taskBarState.firstBelow;
      if (!nextId || !DATA.tasksById[nextId]) { bar.classList.add("hidden"); bar.innerHTML = ""; return; }
      const nt = DATA.tasksById[nextId];
      bar.classList.remove("hidden");
      bar.innerHTML = `
        <span class="al-tbar-hint">Aufgaben auf dieser Seite</span>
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

    canvasForBar?.addEventListener("click", (e) => {
      const pen = e.target.closest("[data-pen-step]");
      if (pen) stepPage(Number(pen.getAttribute("data-pen-step")));
    });

    document.addEventListener("click", (e) => {
      if (!e.target.closest("[data-read-toggle]")) return;
      setReadMode(!ui.readMode);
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
    setTimeout(() => { if (card.isConnected) done(); }, 15000);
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
      const tid = host ? (host.getAttribute("data-ex-id") || host.id.replace(/^cutout-/, "")) : null;
      const btn = tid ? host.querySelector(`[data-check-task="${CSS.escape(tid)}"]`) : null;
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

  window.BookStudioHost = {
    DATA,
    goToTask,
    stepPage,
    setReadMode,
    isReadMode: () => Boolean(ui.readMode) && ui.sourceMode !== "ALL",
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

  applyUrlParamsOnInit();
  // Initial Render
  renderAll();
  setTimeout(showResumeCard, 700);
})();
