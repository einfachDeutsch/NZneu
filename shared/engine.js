(() => {
  "use strict";

  const CFG = window.CHAPTER_CONFIG || {};
  const STORAGE_KEY = CFG.storageKey || "netzwerk_interactive_kap_v1";
  const CHAPTER_NR = CFG.nr || 1;
  const CANDO_ITEMS = CFG.canDoItems || [];

  const defaultState = () => ({
    theme: "light",
    focusMode: false,
    view: "book",
    activeMod: "mod1",
    sourceFilter: "ALL",
    listFilter: "ALL", // "ALL" | "FLAG" | "HW"
    examMode: false,
    answers: {},     // { taskId: { idx: value } | string }
    checked: {},     // { taskId: { right: n, total: m, solved: bool } }
    shownSol: {},    // { taskId: bool }
    flagged: {},     // { taskId: true }
    homework: {},    // { taskId: true }
    knownWords: {},  // { wordId: true }
    srs: {},         // { wordId: { box: 1|2|3, due: ms } }
    canDo: {},       // { cId: true }
    vocabSearch: "",
    vocabAufgabe: "ALL",
    vocabType: "ALL",
    vocabThema: "ALL",
    vocabGroupByThema: true,
    fcTrainerTab: "cards", // "cards" | "dict"
    fcMode: "all",
    fcIndex: 0,
    fcFlipped: false,
    dictIndex: 0
  });

  // Crisp uniform-stroke SVG icon system (zero structural emoji dependency)
  const SVG_PATHS = {
    book: '<path d="M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H20v20H6.5a2.5 2.5 0 0 1 0-5H20"/>',
    headphones: '<path d="M3 18v-6a9 9 0 0 1 18 0v6"/><path d="M21 19a2 2 0 0 1-2 2h-1a2 2 0 0 1-2-2v-3a2 2 0 0 1 2-2h3zM3 19a2 2 0 0 0 2 2h1a2 2 0 0 0 2-2v-3a2 2 0 0 0-2-2H3z"/>',
    layers: '<polygon points="12 2 2 7 12 12 22 7 12 2"/><polyline points="2 17 12 22 22 17"/><polyline points="2 12 12 17 22 12"/>',
    cards: '<rect x="2" y="6" width="16" height="14" rx="2"/><path d="M6 2h14a2 2 0 0 1 2 2v12"/>',
    search: '<circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/>',
    list: '<line x1="8" y1="6" x2="21" y2="6"/><line x1="8" y1="12" x2="21" y2="12"/><line x1="8" y1="18" x2="21" y2="18"/><line x1="3" y1="6" x2="3.01" y2="6"/><line x1="3" y1="12" x2="3.01" y2="12"/><line x1="3" y1="18" x2="3.01" y2="18"/>',
    flag: '<path d="M4 15s1-1 4-1 5 2 8 2 4-1 4-1V3s-1 1-4 1-5-2-8-2-4 1-4 1z"/><line x1="4" y1="22" x2="4" y2="15"/>',
    "flag-solid": '<path fill="currentColor" d="M4 15s1-1 4-1 5 2 8 2 4-1 4-1V3s-1 1-4 1-5-2-8-2-4 1-4 1z"/><line x1="4" y1="22" x2="4" y2="15"/>',
    bookmark: '<path d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z"/>',
    "bookmark-solid": '<path fill="currentColor" d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z"/>',
    sliders: '<line x1="4" y1="21" x2="4" y2="14"/><line x1="4" y1="10" x2="4" y2="3"/><line x1="12" y1="21" x2="12" y2="12"/><line x1="12" y1="8" x2="12" y2="3"/><line x1="20" y1="21" x2="20" y2="16"/><line x1="20" y1="12" x2="20" y2="3"/><line x1="1" y1="14" x2="7" y2="14"/><line x1="9" y1="8" x2="15" y2="8"/><line x1="17" y1="16" x2="23" y2="16"/>',
    exam: '<path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><path d="M9 15l2 2 4-4"/>',
    sun: '<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41"/>',
    moon: '<path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/>',
    settings: '<circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z"/>',
    play: '<polygon points="6 3 20 12 6 21 6 3"/>',
    pause: '<rect x="6" y="4" width="4" height="16"/><rect x="14" y="4" width="4" height="16"/>',
    stop: '<rect x="5" y="5" width="14" height="14" rx="2"/>',
    volume: '<polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><path d="M15.54 8.46a5 5 0 0 1 0 7.07"/><path d="M19.07 4.93a10 10 0 0 1 0 14.14"/>',
    chat: '<path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/>',
    check: '<polyline points="20 6 9 17 4 12"/>',
    x: '<line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/>',
    rotate: '<polyline points="1 4 1 10 7 10"/><path d="M3.51 15a9 9 0 1 0 2.13-9.36L1 10"/>',
    video: '<polygon points="23 7 16 12 23 17 23 7"/><rect x="1" y="5" width="15" height="14" rx="2"/>',
    bulb: '<path d="M9 18h6"/><path d="M10 22h4"/><path d="M15.09 14c.18-.98.65-1.74 1.41-2.5A4.65 4.65 0 0 0 18 8 6 6 0 0 0 6 8c0 1 .23 2.23 1.5 3.5A4.61 4.61 0 0 1 8.91 14"/>',
    focus: '<rect x="3" y="3" width="18" height="18" rx="2"/><line x1="9" y1="3" x2="9" y2="21"/>',
    "arrow-left": '<line x1="19" y1="12" x2="5" y2="12"/><polyline points="12 19 5 12 12 5"/>',
    "arrow-right": '<line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/>',
    menu: '<line x1="3" y1="12" x2="21" y2="12"/><line x1="3" y1="6" x2="21" y2="6"/><line x1="3" y1="18" x2="21" y2="18"/>',
    pen: '<path d="M12 20h9"/><path d="M16.5 3.5a2.121 2.121 0 0 1 3 3L7 19l-4 1 1-4L16.5 3.5z"/>',
    clock: '<circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/>',
    transcript: '<path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><line x1="16" y1="13" x2="8" y2="13"/><line x1="16" y1="17" x2="8" y2="17"/><line x1="10" y1="9" x2="8" y2="9"/>',
    download: '<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/>',
    upload: '<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="17 8 12 3 7 8"/><line x1="12" y1="3" x2="12" y2="15"/>',
    trash: '<polyline points="3 6 5 6 21 6"/><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/>',
    "check-circle": '<path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/>'
  };

  function svgIcon(name, size = 15, cls = "") {
    const p = SVG_PATHS[name] || "";
    return `<svg class="ui-ico ${cls}" width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${p}</svg>`;
  }

  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return defaultState();
      const parsed = JSON.parse(raw);
      return { ...defaultState(), ...parsed };
    } catch {
      return defaultState();
    }
  }

  let state = loadState();
  function saveState() {
    try {
      state._updatedAt = Date.now();
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
      if (window.NetzwerkCloud && typeof window.NetzwerkCloud.notifyLocalSave === "function") {
        window.NetzwerkCloud.notifyLocalSave();
      }
    } catch { /* ignore quota issues */ }
  }

  function reloadStateFromStorage() {
    state = loadState();
    applyTheme();
    applyFocusMode();
    updateTopProgress();
    switchView(state.view || "book");
  }

  // Utilities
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

  function getAllTasks() {
    const out = [];
    for (const mod of MODULES) {
      for (const t of mod.tasks) out.push(t);
    }
    return out;
  }

  // SpeechSynthesis helper for words, dialogue lines, and missing MP3 fallback
  let activeSpeechCancel = null;
  let speakSeqToken = 0;
  let cachedVoices = [];
  window._agyActiveUtter = null;

  function refreshVoices() {
    if (!("speechSynthesis" in window)) return [];
    try { cachedVoices = window.speechSynthesis.getVoices() || []; } catch { cachedVoices = []; }
    return cachedVoices;
  }
  if ("speechSynthesis" in window) {
    refreshVoices();
    if ("onvoiceschanged" in window.speechSynthesis) {
      window.speechSynthesis.onvoiceschanged = refreshVoices;
    }
  }

  function pickGermanVoice() {
    const voices = refreshVoices();
    const deVoices = voices.filter(v => /^de([-_]|$)/i.test(v.lang || ""));
    if (!deVoices.length) return null;
    return (
      deVoices.find(v => /de[-_]de/i.test(v.lang || "") && /natural|katja|amala|conrad|killian|google deutsch/i.test(v.name || "")) ||
      deVoices.find(v => /de[-_]de/i.test(v.lang || "")) ||
      deVoices.find(v => /natural/i.test(v.name || "")) ||
      deVoices[0]
    );
  }

  function showAudioToast(msg) {
    let el = document.getElementById("agyAudioToast");
    if (!el) {
      el = document.createElement("div");
      el.id = "agyAudioToast";
      el.style.cssText = "position:fixed;bottom:18px;right:18px;z-index:999;max-width:340px;padding:10px 14px;border-radius:10px;background:var(--surface);border:1.5px solid var(--primary);box-shadow:var(--shadow-md);font-size:12.5px;font-weight:700;color:var(--text);transition:opacity .2s;";
      document.body.appendChild(el);
    }
    el.textContent = msg;
    el.style.opacity = "1";
    clearTimeout(el._t);
    el._t = setTimeout(() => { el.style.opacity = "0"; }, 4200);
  }

  // Sticky Floating Audio Mini-Player
  let miniPlayerCtrl = null;
  function ensureMiniPlayerEl() {
    let el = document.getElementById("floatingAudioDock");
    if (!el) {
      el = document.createElement("div");
      el.id = "floatingAudioDock";
      el.className = "floating-audio-dock hidden";
      el.innerHTML = `
        <div class="fad-dot" aria-hidden="true"></div>
        <div class="fad-info">
          <div class="fad-title" id="fadTitle">Audio</div>
          <div class="fad-sub" id="fadSub">Wiedergabe</div>
        </div>
        <button type="button" class="fad-btn primary" id="fadToggleBtn" title="Pause / Weiter" aria-label="Pause oder Weiter">${svgIcon("stop", 14)}</button>
        <button type="button" class="fad-btn" id="fadCloseBtn" title="Beenden" aria-label="Audio beenden">${svgIcon("x", 14)}</button>`;
      document.body.appendChild(el);
      el.querySelector("#fadToggleBtn").addEventListener("click", () => {
        if (miniPlayerCtrl && miniPlayerCtrl.onToggle) miniPlayerCtrl.onToggle();
      });
      el.querySelector("#fadCloseBtn").addEventListener("click", () => {
        if (miniPlayerCtrl && miniPlayerCtrl.onStop) miniPlayerCtrl.onStop();
        hideMiniPlayer();
      });
    }
    return el;
  }

  function showMiniPlayer(title, sub, isPlaying, ctrl) {
    miniPlayerCtrl = ctrl || null;
    const el = ensureMiniPlayerEl();
    el.querySelector("#fadTitle").textContent = title || "Audio";
    el.querySelector("#fadSub").textContent = sub || "Aktiv";
    const tBtn = el.querySelector("#fadToggleBtn");
    tBtn.innerHTML = isPlaying ? svgIcon("pause", 14) : svgIcon("play", 14);
    el.classList.toggle("is-playing", Boolean(isPlaying));
    el.classList.remove("hidden");
  }

  function hideMiniPlayer() {
    miniPlayerCtrl = null;
    const el = document.getElementById("floatingAudioDock");
    if (el) {
      el.classList.remove("is-playing");
      el.classList.add("hidden");
    }
  }

  function stopSpeech() {
    speakSeqToken += 1;
    if (typeof audioRegistry !== "undefined" && activeAudioCtx) {
      const prevA = audioRegistry.get(activeAudioCtx);
      if (prevA && !prevA.audio.paused) {
        prevA.audio.pause();
        prevA.playBtn.innerHTML = `${svgIcon("play", 13)} Play`;
      }
    }
    if (activeSpeechCancel) {
      activeSpeechCancel();
      activeSpeechCancel = null;
    }
    document.querySelectorAll(".is-speaking").forEach(b => b.classList.remove("is-speaking"));
    if ("speechSynthesis" in window) {
      try {
        if (window.speechSynthesis.speaking || window.speechSynthesis.pending) {
          window.speechSynthesis.cancel();
        }
      } catch { /* noop */ }
    }
    hideMiniPlayer();
  }

  function getVocabSpeakText(w) {
    if (!w) return "";
    if (w.speak && w.speak !== "undefined") return String(w.speak);
    return String(w.de || "").replace(/\|/g, "").replace(/\([^)]*\)/g, "").replace(/,\s*-\S*/g, "").trim();
  }

  function speakText(text, rate = 0.95, btnEl = null) {
    const clean = String(text || "").trim();
    if (!clean || clean === "undefined") return;
    const wasBusy = ("speechSynthesis" in window) && (window.speechSynthesis.speaking || window.speechSynthesis.pending);
    stopSpeech();
    if (!("speechSynthesis" in window)) {
      showAudioToast("Sprachausgabe wird von diesem Browser nicht unterstützt.");
      return;
    }
    const token = speakSeqToken;
    const go = () => {
      if (token !== speakSeqToken) return;
      const u = new SpeechSynthesisUtterance(clean);
      const deVoice = pickGermanVoice();
      if (deVoice) u.voice = deVoice;
      u.lang = deVoice ? deVoice.lang : "de-DE";
      u.rate = rate;
      window._agyActiveUtter = u;
      if (btnEl) btnEl.classList.add("is-speaking");
      u.onend = () => {
        if (btnEl) btnEl.classList.remove("is-speaking");
      };
      u.onerror = () => {
        if (btnEl) btnEl.classList.remove("is-speaking");
        showAudioToast("Hinweis: Für deutsche Sprachausgabe am besten in Microsoft Edge (Online-Stimmen) öffnen.");
      };
      try { window.speechSynthesis.resume(); } catch { /* noop */ }
      window.speechSynthesis.speak(u);
      const voices = refreshVoices();
      if (voices.length && !voices.some(v => /^de([-_]|$)/i.test(v.lang || "")) && !window._agyWarnedNoDeVoice) {
        window._agyWarnedNoDeVoice = true;
        showAudioToast("🔊 " + clean + " — Tipp: Keine deutsche TTS-Stimme im System gefunden (Edge Online-Stimmen oder deutsches Windows-Sprachpaket empfohlen).");
      }
    };
    if (wasBusy) setTimeout(go, 45);
    else go();
  }

  function playTranscriptTTS(lines, boxEl, playBtn, rate = 0.95, trackLabel = "Transkript (TTS)") {
    const wasBusy = ("speechSynthesis" in window) && (window.speechSynthesis.speaking || window.speechSynthesis.pending);
    stopSpeech();
    if (!("speechSynthesis" in window)) {
      if (playBtn) playBtn.textContent = "Kein Audio";
      return;
    }
    let idx = 0;
    let cancelled = false;
    const token = speakSeqToken;
    activeSpeechCancel = () => {
      cancelled = true;
      if (playBtn) playBtn.innerHTML = `${svgIcon("play", 13)} Play`;
      if (boxEl) {
        boxEl.querySelectorAll(".t-line.speaking").forEach(el => el.classList.remove("speaking"));
      }
    };

    if (playBtn) playBtn.innerHTML = `${svgIcon("stop", 13)} Stopp`;
    const lineEls = boxEl ? Array.from(boxEl.querySelectorAll(".t-line")) : [];
    showMiniPlayer(trackLabel, "Deutsche Sprachausgabe", true, {
      onToggle: () => { stopSpeech(); },
      onStop: () => { stopSpeech(); }
    });

    function next() {
      if (cancelled || token !== speakSeqToken || idx >= lines.length) {
        if (!cancelled && activeSpeechCancel) activeSpeechCancel();
        hideMiniPlayer();
        return;
      }
      lineEls.forEach((el, i) => el.classList.toggle("speaking", i === idx));
      const u = new SpeechSynthesisUtterance(lines[idx].txt);
      const deVoice = pickGermanVoice();
      if (deVoice) u.voice = deVoice;
      u.lang = deVoice ? deVoice.lang : "de-DE";
      u.rate = rate;
      window._agyActiveUtter = u;
      u.onend = () => {
        idx += 1;
        next();
      };
      u.onerror = () => {
        if (activeSpeechCancel) activeSpeechCancel();
        hideMiniPlayer();
      };
      try { window.speechSynthesis.resume(); } catch { /* noop */ }
      window.speechSynthesis.speak(u);
    }
    if (wasBusy) setTimeout(next, 45);
    else next();
  }
  function formatTime(sec) {
    if (!isFinite(sec) || sec < 0) return "0:00";
    const m = Math.floor(sec / 60);
    const s = Math.floor(sec % 60);
    return `${m}:${s < 10 ? "0" : ""}${s}`;
  }

  // Audio player controller (supports real MP3 + seamless TTS fallback on error)
  const audioRegistry = new Map();
  let activeAudioCtx = null;

  function renderAudioPlayerHtml(trackId, ctxKey) {
    const t = AUDIO_TRACKS[trackId];
    if (!t) return "";
    const transHtml = t.transcript
      .map((line, i) => `
        <div class="t-line" data-speak-line="${escapeHtml(line.txt)}" title="Klicken zum Vorlesen">
          <span class="t-sp">${escapeHtml(line.sp || "Sprecher")}:</span>
          <span>${escapeHtml(line.txt)}</span>
        </div>`)
      .join("");

    return `
      <div class="audio-box" data-audio-box="${escapeHtml(ctxKey)}" data-track-id="${escapeHtml(trackId)}">
        <div class="audio-row">
          <button type="button" class="audio-play-btn" data-audio-action="toggle">${svgIcon("play", 13)} Play</button>
          <button type="button" class="audio-mini-btn" data-audio-action="rew" title="5 Sekunden zurück">-5s</button>
          <div class="audio-meta">${escapeHtml(t.code)} · ${escapeHtml(t.title)}</div>
          <input type="range" class="audio-seek" min="0" max="100" value="0" step="0.5" aria-label="Audio-Position" />
          <span class="audio-time">0:00 / --:--</span>
          <button type="button" class="audio-mini-btn" data-audio-action="speed" data-rate="1">1.0×</button>
          <button type="button" class="audio-mini-btn" data-audio-action="transcript">${svgIcon("transcript", 13)} Transkript</button>
        </div>
        <div class="audio-fallback-note">MP3-Datei lokal nicht gefunden — Vorlesen über deutsche Sprachausgabe (Transkript) aktiv.</div>
        <div class="transcript-panel hidden">${transHtml}</div>
      </div>`;
  }

  function wireAudioBoxes(container) {
    container.querySelectorAll(".audio-box").forEach(box => {
      const ctxKey = box.getAttribute("data-audio-box");
      const trackId = box.getAttribute("data-track-id");
      const track = AUDIO_TRACKS[trackId];
      if (!track) return;

      const playBtn = box.querySelector('[data-audio-action="toggle"]');
      const rewBtn = box.querySelector('[data-audio-action="rew"]');
      const speedBtn = box.querySelector('[data-audio-action="speed"]');
      const transBtn = box.querySelector('[data-audio-action="transcript"]');
      const transPanel = box.querySelector(".transcript-panel");
      const seekEl = box.querySelector(".audio-seek");
      const timeEl = box.querySelector(".audio-time");

      let useTts = false;
      let rate = 1;
      const audio = new Audio();
      audio.preload = "metadata";
      if (track.src) {
        audio.src = track.src;
      } else {
        useTts = true;
        box.classList.add("using-tts");
      }

      audio.addEventListener("loadedmetadata", () => {
        if (isFinite(audio.duration)) {
          seekEl.max = String(audio.duration);
          timeEl.textContent = `${formatTime(audio.currentTime)} / ${formatTime(audio.duration)}`;
        }
      });
      audio.addEventListener("timeupdate", () => {
        if (!useTts && isFinite(audio.duration) && audio.duration > 0) {
          seekEl.value = String(audio.currentTime);
          timeEl.textContent = `${formatTime(audio.currentTime)} / ${formatTime(audio.duration)}`;
        }
      });
      audio.addEventListener("ended", () => {
        playBtn.innerHTML = `${svgIcon("play", 13)} Play`;
        hideMiniPlayer();
      });
      audio.addEventListener("error", () => {
        useTts = true;
        box.classList.add("using-tts");
        timeEl.textContent = "TTS-Modus";
      });

      audioRegistry.set(ctxKey, { audio, playBtn });

      const triggerMp3Toggle = () => {
        if (audio.paused) {
          audio.playbackRate = rate;
          audio.play().then(() => {
            playBtn.innerHTML = `${svgIcon("pause", 13)} Pause`;
            showMiniPlayer(`${track.code} · ${track.title}`, `Klett Original-Audio · ${rate === 1 ? "1.0" : rate}×`, true, {
              onToggle: triggerMp3Toggle,
              onStop: () => {
                audio.pause();
                audio.currentTime = 0;
                playBtn.innerHTML = `${svgIcon("play", 13)} Play`;
                hideMiniPlayer();
              }
            });
          }).catch(() => {
            useTts = true;
            box.classList.add("using-tts");
            transPanel.classList.remove("hidden");
            playTranscriptTTS(track.transcript, box, playBtn, rate, `${track.code} · ${track.title}`);
          });
        } else {
          audio.pause();
          playBtn.innerHTML = `${svgIcon("play", 13)} Play`;
          showMiniPlayer(`${track.code} · ${track.title}`, "Pausiert", false, {
            onToggle: triggerMp3Toggle,
            onStop: () => {
              audio.pause();
              audio.currentTime = 0;
              playBtn.innerHTML = `${svgIcon("play", 13)} Play`;
              hideMiniPlayer();
            }
          });
        }
      };

      playBtn.addEventListener("click", () => {
        if (activeAudioCtx && activeAudioCtx !== ctxKey) {
          const prev = audioRegistry.get(activeAudioCtx);
          if (prev) {
            prev.audio.pause();
            prev.playBtn.innerHTML = `${svgIcon("play", 13)} Play`;
          }
          stopSpeech();
        }
        activeAudioCtx = ctxKey;

        if (useTts) {
          if (playBtn.textContent.includes("Stopp")) {
            stopSpeech();
          } else {
            transPanel.classList.remove("hidden");
            playTranscriptTTS(track.transcript, box, playBtn, rate, `${track.code} · ${track.title}`);
          }
          return;
        }
        triggerMp3Toggle();
      });

      rewBtn.addEventListener("click", () => {
        if (!useTts && isFinite(audio.currentTime)) {
          audio.currentTime = Math.max(0, audio.currentTime - 5);
        }
      });

      seekEl.addEventListener("input", () => {
        if (!useTts && isFinite(audio.duration)) {
          audio.currentTime = Number(seekEl.value);
        }
      });

      speedBtn.addEventListener("click", () => {
        const rates = [0.75, 1, 1.25];
        rate = rates[(rates.indexOf(rate) + 1) % rates.length];
        speedBtn.textContent = `${rate === 1 ? "1.0" : rate}×`;
        audio.playbackRate = rate;
      });

      transBtn.addEventListener("click", () => {
        transPanel.classList.toggle("hidden");
      });

      box.querySelectorAll("[data-speak-line]").forEach(el => {
        el.addEventListener("click", () => {
          speakText(el.getAttribute("data-speak-line"), rate, el);
        });
      });
    });
  }

  // Grammar & Redemittel & Video HTML builders
  function renderGrammarCardHtml(card) {
    if (!card) return "";
    const ths = card.headers.map(h => `<th>${escapeHtml(h)}</th>`).join("");
    const trs = card.rows.map(r => `<tr>${r.map(c => `<td>${escapeHtml(c)}</td>`).join("")}</tr>`).join("");
    const notes = (card.notes || []).map(n => `<li>${escapeHtml(n)}</li>`).join("");
    return `
      <div class="panel-card" style="margin-bottom:14px;">
        <h3>${escapeHtml(card.title)}</h3>
        <div class="panel-sub">${escapeHtml(card.subtitle || "")}</div>
        <table class="data-table">
          <thead><tr>${ths}</tr></thead>
          <tbody>${trs}</tbody>
        </table>
        ${notes ? `<ul class="note-list">${notes}</ul>` : ""}
      </div>`;
  }

  function renderRedemittelCardHtml(card) {
    if (!card) return "";
    const groups = card.groups.map(g => `
      <div style="margin-bottom:10px;">
        <div style="font-weight:800;font-size:13px;color:var(--primary-dark);margin-bottom:4px;">${escapeHtml(g.h)}</div>
        <ul style="margin:0 0 0 18px;padding:0;font-size:13.5px;">
          ${g.list.map(item => `<li style="margin-bottom:4px;cursor:pointer;" data-speak-text="${escapeHtml(item)}" title="Klicken zum Vorlesen">${escapeHtml(item)} <span style="opacity:0.6;vertical-align:middle;">${svgIcon("volume", 13)}</span></li>`).join("")}
        </ul>
      </div>`).join("");
    return `
      <div class="panel-card" style="margin-bottom:14px;">
        <h3>${escapeHtml(card.title)}</h3>
        ${groups}
      </div>`;
  }

  function renderVideoCardHtml(scene) {
    if (!scene) return "";
    const lines = scene.lines.map(l => `
      <div class="t-line" data-speak-line="${escapeHtml(l.txt)}" title="Klicken zum Vorlesen">
        <span class="t-sp">${escapeHtml(l.sp)}:</span>
        <span>${escapeHtml(l.txt)}</span>
      </div>`).join("");
    return `
      <div class="panel-card" data-video-card="${escapeHtml(scene.id)}" style="margin-bottom:14px;">
        <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;margin-bottom:6px;">
          <h3 style="margin:0;display:flex;align-items:center;gap:7px;">${svgIcon("video", 16)} Szene ${scene.nr}: ${escapeHtml(scene.title)}</h3>
          <span class="task-badge">${escapeHtml(scene.ref)}</span>
        </div>
        <div style="margin-bottom:10px;display:flex;gap:8px;flex-wrap:wrap;">
          <button type="button" class="btn-primary" data-play-video="${escapeHtml(scene.id)}">${svgIcon("play", 13)} Ganze Szene vorlesen</button>
          <button type="button" class="btn-secondary" data-stop-speech="1">${svgIcon("stop", 13)} Stopp</button>
        </div>
        <div class="transcript-panel" style="max-height:none;border-top:1px solid var(--border);">${lines}</div>
      </div>`;
  }

  // Slide-over Drawer
  const drawerEl = document.getElementById("refDrawer");
  const drawerBackdrop = document.getElementById("drawerBackdrop");
  const drawerTitle = document.getElementById("drawerTitle");
  const drawerBody = document.getElementById("drawerBody");

  function openDrawer(mode, key) {
    let title = "Referenz";
    let html = "";
    if (mode === "grammar-all") {
      title = `📐 Alle Grammatik-Boxen (Kapitel ${CHAPTER_NR})`;
      html = Object.values(GRAMMAR_CARDS).map(renderGrammarCardHtml).join("");
    } else if (mode === "grammar") {
      const card = GRAMMAR_CARDS[key];
      title = card ? `📐 ${card.title}` : "Grammatik";
      html = renderGrammarCardHtml(card);
    } else if (mode === "redemittel-all") {
      title = `💬 Alle Redemittel (Kapitel ${CHAPTER_NR})`;
      html = Object.values(REDEMITTEL_CARDS).map(renderRedemittelCardHtml).join("");
    } else if (mode === "redemittel") {
      const card = REDEMITTEL_CARDS[key];
      title = card ? `💬 ${card.title}` : "Redemittel";
      html = renderRedemittelCardHtml(card);
    } else if (mode === "video") {
      const sc = VIDEO_SCENES.find(s => s.id === key);
      title = sc ? `🎬 Szene ${sc.nr}: ${sc.title}` : "Netzwerk-WG Video";
      html = VIDEO_SCENES.map(renderVideoCardHtml).join("");
    }
    drawerTitle.textContent = title;
    drawerBody.innerHTML = html;
    wireSpeechAndVideoTriggers(drawerBody);
    drawerBackdrop.classList.add("open");
    drawerEl.classList.add("open");
    drawerEl.setAttribute("aria-hidden", "false");
  }

  function closeDrawer() {
    drawerBackdrop.classList.remove("open");
    drawerEl.classList.remove("open");
    drawerEl.setAttribute("aria-hidden", "true");
  }

  function wireSpeechAndVideoTriggers(root) {
    root.querySelectorAll("[data-speak-text]").forEach(el => {
      el.addEventListener("click", () => speakText(el.getAttribute("data-speak-text"), 0.95, el));
    });
    root.querySelectorAll("[data-speak-line]").forEach(el => {
      el.addEventListener("click", () => speakText(el.getAttribute("data-speak-line"), 0.95, el));
    });
    root.querySelectorAll("[data-play-video]").forEach(btn => {
      btn.addEventListener("click", () => {
        const sc = VIDEO_SCENES.find(s => s.id === btn.getAttribute("data-play-video"));
        const card = btn.closest("[data-video-card]");
        if (sc) playTranscriptTTS(sc.lines, card, btn, 0.96);
      });
    });
    root.querySelectorAll("[data-stop-speech]").forEach(btn => {
      btn.addEventListener("click", stopSpeech);
    });
  }

  // Exercise Evaluation & Rendering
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
        return { filled: Boolean(uVal.trim()), ok: matchesAnswer(uVal, r.wordAns, r.alt) };
      });
      const solIdx = rows.length;
      const uSol = ansMap[solIdx] || "";
      perItem.push({ filled: Boolean(uSol.trim()), ok: matchesAnswer(uSol, task.solutionWordAns) });
      const right = perItem.filter(r => r.ok).length;
      const total = perItem.length;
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

    const perItem = (task.items || []).map((item, idx) => {
      const userVal = ansMap[idx] || "";
      if (!String(userVal).trim()) return { filled: false, ok: false };
      return { filled: true, ok: matchesAnswer(userVal, item.ans, item.alt) };
    });
    applySwapGroups(task, ansMap, perItem);
    const right = perItem.filter(r => r.ok).length;
    const total = perItem.length;
    return { right, total, solved: total > 0 && right === total, perItem };
  }

  // task.swapGroups: [[i, j, …]] – these items may hold their answers in any order (each answer used once),
  // e.g. ÜB 9b "das Essen / die Rechnung … bestellen / bezahlen".
  function applySwapGroups(task, ansMap, perItem) {
    (task.swapGroups || []).forEach(group => {
      const got = group.map(i => String(ansMap[i] || "").trim());
      if (got.some(v => !v)) return;
      const left = group.map(i => (task.items[i] || {}).ans);
      const permOk = got.every(v => { const k = left.findIndex(exp => exp != null && matchesAnswer(v, exp)); if (k < 0) return false; left[k] = null; return true; });
      if (permOk) group.forEach(i => { if (perItem[i]) perItem[i].ok = true; });
    });
  }

  function buildWordBankHtml(task) {
    if (!task.wordBank || !task.wordBank.length) return "";
    return `<div class="word-bank"><span class="word-bank-label">Wortkasten:</span>${task.wordBank.map(w => `<button type="button" class="wb-chip" data-wb-task="${escapeHtml(task.id)}" data-wb-word="${escapeHtml(w)}">${escapeHtml(w)}</button>`).join("")}</div>`;
  }

  function buildUmlautBarHtml(task) {
    return `<div class="umlaut-bar"><span class="umlaut-label">Sonderzeichen:</span>${["ä", "ö", "ü", "ß", "Ä", "Ö", "Ü"].map(ch => `<button type="button" class="umlaut-btn" data-umlaut-task="${escapeHtml(task.id)}" data-umlaut="${ch}">${ch}</button>`).join("")}</div>`;
  }

  function renderTaskExerciseHtml(task) {
    const checkState = state.checked[task.id];
    const ansMap = getTaskAnswerMap(task.id);
    const exLine = task.exampleLine ? `<div class="bk-example"><strong>Beispiel:</strong> ${escapeHtml(task.exampleLine)}</div>` : "";

    if (task.type === "book-two-col") {
      const opts = task.options && task.options.length ? task.options : Array.from(new Set(task.items.map(i => i.ans)));
      const leftRows = task.items.map((item, idx) => {
        const val = ansMap[idx] || "";
        const itemRes = checkState && checkState.perItem ? checkState.perItem[idx] : null;
        const cls = itemRes ? (itemRes.ok ? "is-right" : "is-wrong") : "";
        const optionTags = [`<option value="">—</option>`]
          .concat(opts.map(o => `<option value="${escapeHtml(o)}"${val === o ? " selected" : ""}>${escapeHtml(o)}</option>`))
          .join("");
        return `
          <div class="bk-stem-row ${cls}">
            <span>${escapeHtml(item.q)}</span>
            <span style="display:inline-flex;align-items:center;gap:6px;">
              <select class="ex-select" style="min-width:74px;padding:4px 8px;" data-task-input="${escapeHtml(task.id)}" data-item-idx="${idx}">
                ${optionTags}
              </select>
              ${itemRes && !itemRes.ok ? `<span class="ans-hint">→ ${escapeHtml(item.ans)}</span>` : ""}
            </span>
          </div>`;
      }).join("");
      const rightItems = (task.rightCol || []).map(r => `
        <div class="bk-opt-item">
          <span class="bk-opt-key">${escapeHtml(r.k)}</span>
          <span>${escapeHtml(r.txt)}</span>
        </div>`).join("");
      const sideHtml = task.sideImg ? `
        <figure class="bk-side-fig">
          <img class="zoomable-img" src="${escapeHtml(task.sideImg.src)}" alt="${escapeHtml(task.sideImg.caption || "")}" loading="lazy" />
          ${task.sideImg.caption ? `<figcaption>${escapeHtml(task.sideImg.caption)}</figcaption>` : ""}
        </figure>` : "";
      return `
        ${exLine}
        <div class="${task.sideImg ? "bk-flow-wrap" : ""}">
          <div class="bk-two-col" style="flex:1 1 420px;">
            <div class="bk-col-list">${leftRows}</div>
            <div class="bk-right-card">${rightItems}</div>
          </div>
          ${sideHtml}
        </div>`;
    }

    if (task.type === "book-pair-2col") {
      const rows = task.items.map((item, idx) => {
        const val = ansMap[idx] || "";
        const itemRes = checkState && checkState.perItem ? checkState.perItem[idx] : null;
        const cls = itemRes ? (itemRes.ok ? "is-right" : "is-wrong") : "";
        return `
          <div class="bk-line-item ${cls}">
            <span>${escapeHtml(item.pre || "")}</span>
            <input type="text" class="bk-blank" value="${escapeHtml(val)}" placeholder=""
              data-task-input="${escapeHtml(task.id)}" data-item-idx="${idx}" autocomplete="off" />
            <span>${escapeHtml(item.post || "")}</span>
            ${itemRes && !itemRes.ok ? `<span class="ans-hint">→ ${escapeHtml(item.ans)}</span>` : ""}
          </div>`;
      }).join("");
      const sideHtml = task.sideImg ? `
        <figure class="bk-side-fig">
          <img class="zoomable-img" src="${escapeHtml(task.sideImg.src)}" alt="${escapeHtml(task.sideImg.caption || "")}" loading="lazy" />
          ${task.sideImg.caption ? `<figcaption>${escapeHtml(task.sideImg.caption)}</figcaption>` : ""}
        </figure>` : "";
      return `${exLine}${buildWordBankHtml(task)}${buildUmlautBarHtml(task)}<div class="${task.sideImg ? "bk-flow-wrap" : ""}"><div class="bk-pair-2col" style="flex:1 1 420px;">${rows}</div>${sideHtml}</div>`;
    }

    if (task.type === "book-double-blank") {
      const rows = task.items.map((item, idx) => {
        const v1 = ansMap[`a1_${idx}`] || "";
        const v2 = ansMap[`a2_${idx}`] || "";
        const itemRes = checkState && checkState.perItem ? checkState.perItem[idx] : null;
        const cls = itemRes ? (itemRes.ok ? "is-right" : "is-wrong") : "";
        const c1 = itemRes ? (itemRes.ok1 ? "is-right" : "is-wrong") : "";
        const c2 = itemRes ? (itemRes.ok2 ? "is-right" : "is-wrong") : "";
        return `
          <div class="bk-line-item ${cls}">
            <span class="bk-num">${escapeHtml(item.num)}</span>
            <input type="text" class="bk-blank tiny ${c1}" value="${escapeHtml(v1)}" placeholder="der/die/das"
              data-task-named="${escapeHtml(task.id)}" data-named-key="a1_${idx}" autocomplete="off" />
            <span> ${escapeHtml(item.mid)} </span>
            <input type="text" class="bk-blank ${c2}" value="${escapeHtml(v2)}" placeholder="Verb"
              data-task-named="${escapeHtml(task.id)}" data-named-key="a2_${idx}" autocomplete="off" />
            ${itemRes && !itemRes.ok ? `<span class="ans-hint">→ ${escapeHtml(item.ans1)} / ${escapeHtml(item.ans2)}</span>` : ""}
          </div>`;
      }).join("");
      return `${exLine}${buildUmlautBarHtml(task)}<div class="bk-pair-2col">${rows}</div>`;
    }

    if (task.type === "book-odd-one") {
      const exHtml = task.exampleRow ? `
        <div class="bk-odd-row" style="opacity:0.85;background:var(--surface-alt);border-radius:6px;margin-bottom:6px;">
          <div class="bk-odd-words">
            <span class="bk-num">${escapeHtml(task.exampleRow.num)}</span>
            ${task.exampleRow.words.map(w => `<span class="odd-word ${w === task.exampleRow.odd ? "struck" : ""}">${escapeHtml(w)}</span>`).join("")}
          </div>
          <span style="color:#2563eb;font-style:italic;font-weight:700;">→ ${escapeHtml(task.exampleRow.cat)} (Beispiel)</span>
        </div>` : "";
      const rows = task.items.map((item, idx) => {
        const uOdd = ansMap[`odd_${idx}`] || "";
        const uCat = ansMap[`cat_${idx}`] || "";
        const itemRes = checkState && checkState.perItem ? checkState.perItem[idx] : null;
        const rowCls = itemRes ? (itemRes.ok ? "is-right" : "is-wrong") : "";
        const catCls = itemRes ? (itemRes.catOk ? "is-right" : "is-wrong") : "";
        return `
          <div class="bk-odd-row ${rowCls}">
            <div class="bk-odd-words">
              <span class="bk-num">${escapeHtml(item.num)}</span>
              ${item.words.map(w => `<button type="button" class="odd-word ${uOdd === w ? "struck" : ""}" data-odd-task="${escapeHtml(task.id)}" data-odd-idx="${idx}" data-odd-word="${escapeHtml(w)}">${escapeHtml(w)}</button>`).join("")}
            </div>
            <div style="display:flex;align-items:center;gap:6px;">
              <input type="text" class="bk-blank ${catCls}" value="${escapeHtml(uCat)}" placeholder="Oberbegriff ..."
                data-task-named="${escapeHtml(task.id)}" data-named-key="cat_${idx}" autocomplete="off" />
              ${itemRes && !itemRes.ok ? `<span class="ans-hint">→ <s>${escapeHtml(item.oddAns)}</s> · ${escapeHtml(item.catAns)}</span>` : ""}
            </div>
          </div>`;
      }).join("");
      return `${buildWordBankHtml(task)}${buildUmlautBarHtml(task)}${exHtml}<div>${rows}</div>`;
    }

    if (task.type === "book-flow") {
      const flowHtml = (task.flowParts || []).map(part => {
        if (typeof part === "string") {
          return escapeHtml(part).replace(/\n\n/g, "<br><br>").replace(/\n/g, "<br>");
        }
        const i = part.blank;
        const val = ansMap[i] || "";
        const itemRes = checkState && checkState.perItem ? checkState.perItem[i] : null;
        const cls = itemRes ? (itemRes.ok ? "is-right" : "is-wrong") : "";
        const ans = task.items[i] ? task.items[i].ans : "";
        return `<span class="bk-num">${escapeHtml(part.num)}</span><input type="text" class="bk-blank ${cls}" value="${escapeHtml(val)}" placeholder="" data-task-input="${escapeHtml(task.id)}" data-item-idx="${i}" autocomplete="off" />${itemRes && !itemRes.ok ? `<span class="ans-hint">(${escapeHtml(ans)})</span>` : ""}`;
      }).join("");

      const sideHtml = task.sideImg ? `
        <figure class="bk-side-fig">
          <img class="zoomable-img" src="${escapeHtml(task.sideImg.src)}" alt="${escapeHtml(task.sideImg.caption || "")}" loading="lazy" />
          ${task.sideImg.caption ? `<figcaption>${escapeHtml(task.sideImg.caption)}</figcaption>` : ""}
        </figure>` : "";

      return `
        ${buildWordBankHtml(task)}${buildUmlautBarHtml(task)}
        <div class="bk-flow-wrap">
          <div class="bk-flow-sheet">${flowHtml}</div>
          ${sideHtml}
        </div>`;
    }

    if (task.type === "book-dialogue") {
      const renderParts = (parts) => (parts || []).map(part => {
        if (typeof part === "string") return escapeHtml(part);
        const i = part.blank;
        const val = ansMap[i] || "";
        const itemRes = checkState && checkState.perItem ? checkState.perItem[i] : null;
        const cls = [part.cls || "", itemRes ? (itemRes.ok ? "is-right" : "is-wrong") : ""].filter(Boolean).join(" ");
        const ans = task.items[i] ? task.items[i].ans : "";
        return `${part.num ? `<span class="bk-num">${escapeHtml(part.num)}</span>` : ""}<input type="text" class="bk-blank ${cls}" value="${escapeHtml(val)}" placeholder="" data-task-input="${escapeHtml(task.id)}" data-item-idx="${i}" autocomplete="off" />${itemRes && !itemRes.ok ? `<span class="ans-hint">(${escapeHtml(ans)})</span>` : ""}`;
      }).join("");

      const cols = task.dialogueCols || [];
      const colsHtml = cols.map(col => {
        const linesHtml = (col.lines || []).map(line =>
          `<div class="bk-dlg-line"><span class="bk-sp">${escapeHtml(line.sp)}</span><span>${renderParts(line.parts)}</span></div>`
        ).join("");
        const imgHtml = col.img ? `<img class="bk-dlg-col-img zoomable-img" src="${escapeHtml(col.img.src)}" alt="${escapeHtml(col.img.caption || "")}" loading="lazy" />` : "";
        return `
          <div class="bk-dlg-col">
            ${col.heading ? `<div class="bk-dlg-col-head">${escapeHtml(col.heading)}</div>` : ""}
            ${imgHtml}
            ${linesHtml}
          </div>`;
      }).join("");

      const gridClass = cols.length > 1 ? "bk-dlg-cols" : "";
      return `${buildWordBankHtml(task)}${buildUmlautBarHtml(task)}<div class="${gridClass}">${colsHtml}</div>`;
    }

    if (task.type === "book-inline-choice") {
      const dlgHtml = (task.dialogueLines || []).map(line => {
        const inner = line.parts.map(part => {
          if (typeof part === "string") return escapeHtml(part);
          const i = part.pick;
          const val = ansMap[i] || "";
          const itemRes = checkState && checkState.perItem ? checkState.perItem[i] : null;
          const cls = itemRes ? (itemRes.ok ? "is-right" : "is-wrong") : "";
          const ans = task.items[i] ? task.items[i].ans : "";
          const btns = part.opts.map(opt => `<button type="button" class="bk-pick-opt ${val === opt ? "selected" : ""}" data-choice-task="${escapeHtml(task.id)}" data-item-idx="${i}" data-choice-val="${escapeHtml(opt)}">${escapeHtml(opt)}</button>`).join("");
          return `<span class="bk-inline-pick ${cls}">${btns}</span>${itemRes && !itemRes.ok ? `<span class="ans-hint">→ ${escapeHtml(ans)}</span>` : ""}`;
        }).join("");
        return `<div class="bk-dlg-line"><span class="bk-sp">${escapeHtml(line.sp)}</span>${inner}</div>`;
      }).join("");

      const sideHtml = task.sideImg ? `
        <figure class="bk-side-fig">
          <img class="zoomable-img" src="${escapeHtml(task.sideImg.src)}" alt="${escapeHtml(task.sideImg.caption || "")}" loading="lazy" />
          ${task.sideImg.caption ? `<figcaption>${escapeHtml(task.sideImg.caption)}</figcaption>` : ""}
        </figure>` : "";

      return `<div class="bk-flow-wrap"><div class="bk-flow-sheet">${dlgHtml}</div>${sideHtml}</div>`;
    }

    if (task.type === "book-matrix" && task.rowQuestions) {
      const thCols = (task.colLabels || []).map(c => `<th style="text-align:center;">${escapeHtml(c)}</th>`).join("");
      const trs = (task.rows || []).map((row, rIdx) => {
        const val = ansMap[rIdx] || "";
        const itemRes = checkState && checkState.perItem ? checkState.perItem[rIdx] : null;
        const tds = (task.colLabels || []).map(cLab => {
          const isSel = val === cLab;
          let tdCls = "";
          if (itemRes && row.ans === cLab && !itemRes.ok) tdCls = "is-right";
          if (itemRes && isSel) tdCls = itemRes.ok ? "is-right" : "is-wrong";
          return `<td class="${tdCls}" style="text-align:center;"><button type="button" class="matrix-box-btn ${isSel ? "selected" : ""}" data-choice-task="${escapeHtml(task.id)}" data-item-idx="${rIdx}" data-choice-val="${escapeHtml(cLab)}">${isSel ? "✓" : ""}</button></td>`;
        }).join("");
        return `<tr><td>${escapeHtml(row.label)}</td>${tds}</tr>`;
      }).join("");
      const sideHtml = task.sideImg ? `
        <figure class="bk-side-fig">
          <img class="zoomable-img" src="${escapeHtml(task.sideImg.src)}" alt="${escapeHtml(task.sideImg.caption || "")}" loading="lazy" />
          ${task.sideImg.caption ? `<figcaption>${escapeHtml(task.sideImg.caption)}</figcaption>` : ""}
        </figure>` : "";
      return `
        <div class="bk-flow-wrap">
          <div style="flex:1 1 420px;overflow-x:auto;">
            <table class="bk-matrix-table">
              <thead><tr><th></th>${thCols}</tr></thead>
              <tbody>${trs}</tbody>
            </table>
          </div>
          ${sideHtml}
        </div>`;
    }

    if (task.type === "book-matrix") {
      const thCols = (task.cols || []).map(c => `<th>${escapeHtml(c.label)}</th>`).join("");
      const trs = (task.rowsLabel || []).map(rowLab => {
        const tds = (task.cols || []).map((col, idx) => {
          const val = ansMap[idx] || "";
          const isSel = val === rowLab;
          const itemRes = checkState && checkState.perItem ? checkState.perItem[idx] : null;
          let tdCls = "";
          if (itemRes && col.ans === rowLab && !itemRes.ok) tdCls = "is-right";
          if (itemRes && isSel) tdCls = itemRes.ok ? "is-right" : "is-wrong";
          return `<td class="${tdCls}"><button type="button" class="matrix-box-btn ${isSel ? "selected" : ""}" data-choice-task="${escapeHtml(task.id)}" data-item-idx="${idx}" data-choice-val="${escapeHtml(rowLab)}">${isSel ? "✓" : ""}</button></td>`;
        }).join("");
        return `<tr><td>${escapeHtml(rowLab)}</td>${tds}</tr>`;
      }).join("");

      const sideHtml = task.sideImg ? `
        <figure class="bk-side-fig">
          <img class="zoomable-img" src="${escapeHtml(task.sideImg.src)}" alt="${escapeHtml(task.sideImg.caption || "")}" loading="lazy" />
          ${task.sideImg.caption ? `<figcaption>${escapeHtml(task.sideImg.caption)}</figcaption>` : ""}
        </figure>` : "";

      return `
        <div class="bk-flow-wrap">
          <div style="flex:1 1 420px;overflow-x:auto;">
            <table class="bk-matrix-table">
              <thead><tr><th></th>${thCols}</tr></thead>
              <tbody>${trs}</tbody>
            </table>
          </div>
          ${sideHtml}
        </div>`;
    }

    if (task.type === "book-order-dialog") {
      const colsHtml = (task.colsData || []).map(col => {
        const lines = col.lines.map(l => {
          if (l.fixedNum) {
            return `<div class="bk-order-line"><span class="bk-fixed-num">${escapeHtml(l.fixedNum)}</span><span class="bk-sp">${escapeHtml(l.sp)}</span><span>${escapeHtml(l.txt)}</span></div>`;
          }
          const i = l.itemIdx;
          const val = ansMap[i] || "";
          const itemRes = checkState && checkState.perItem ? checkState.perItem[i] : null;
          const cls = itemRes ? (itemRes.ok ? "is-right" : "is-wrong") : "";
          return `
            <div class="bk-order-line ${cls}">
              <input type="text" class="bk-blank tiny" style="min-width:34px;max-width:44px;" value="${escapeHtml(val)}" placeholder="?"
                data-task-input="${escapeHtml(task.id)}" data-item-idx="${i}" autocomplete="off" />
              <span class="bk-sp">${escapeHtml(l.sp)}</span>
              <span>${escapeHtml(l.txt)}${itemRes && !itemRes.ok ? ` <span class="ans-hint">→ ${escapeHtml(l.ans)}</span>` : ""}</span>
            </div>`;
        }).join("");
        return `<div class="bk-order-col"><h4>${escapeHtml(col.heading)}</h4>${lines}</div>`;
      }).join("");
      return `<div class="bk-order-grid">${colsHtml}</div>`;
    }

    if (task.type === "book-horizontal") {
      const opts = task.options && task.options.length ? task.options : Array.from(new Set(task.items.map(i => i.ans)));
      const cells = (task.items || []).map((item, idx) => {
        const val = ansMap[idx] || "";
        const itemRes = checkState && checkState.perItem ? checkState.perItem[idx] : null;
        const cls = itemRes ? (itemRes.ok ? "is-right" : "is-wrong") : "";
        const optionTags = [`<option value="">— wählen —</option>`]
          .concat(opts.map(o => `<option value="${escapeHtml(o)}"${val === o ? " selected" : ""}>${escapeHtml(o)}</option>`))
          .join("");
        return `
          <div class="bk-horiz-cell ${cls}">
            <span>${escapeHtml(item.label)}</span>
            <select class="ex-select" style="min-width:0;width:100%;" data-task-input="${escapeHtml(task.id)}" data-item-idx="${idx}">
              ${optionTags}
            </select>
            ${itemRes && !itemRes.ok ? `<span class="ans-hint">→ ${escapeHtml(item.ans)}</span>` : ""}
          </div>`;
      }).join("");
      return `${buildWordBankHtml(task)}<div class="bk-horiz-grid">${cells}</div>`;
    }

    if (task.type === "book-ub9a" && task.singleCol) {
      const renderDashBoxesLabeled = (len, keyLabels) => {
        const map = {};
        (keyLabels || []).forEach(kl => { map[kl.pos] = kl.label; });
        let html = "";
        for (let k = 1; k <= len; k++) {
          const kLab = map[k];
          html += `<span class="dash-cell${kLab ? " key" : ""}"${kLab ? ` data-knum="${escapeHtml(kLab)}"` : ""}></span>`;
        }
        return `<span class="bk-dash-boxes" title="${len} Buchstaben">${html}</span>`;
      };
      const rows = (task.rows || []).map((r, rIdx) => {
        const vW = ansMap[rIdx] || "";
        const rW = checkState && checkState.perItem ? checkState.perItem[rIdx] : null;
        return `
          <div class="bk-ub9a-row" style="grid-template-columns:30px 1fr auto;gap:10px;align-items:center;">
            <span class="bk-num">${escapeHtml(r.num)}</span>
            <div style="font-size:13.5px;">${escapeHtml(r.clue || "")}</div>
            <div class="bk-ub9a-keycell" style="flex-wrap:wrap;justify-content:flex-end;">
              <input type="text" class="bk-blank ${rW ? (rW.ok ? "is-right" : "is-wrong") : ""}" value="${escapeHtml(vW)}" placeholder=""
                data-task-input="${escapeHtml(task.id)}" data-item-idx="${rIdx}" autocomplete="off" />
              ${renderDashBoxesLabeled(r.len, r.keyLabels)}
              ${rW && !rW.ok ? `<span class="ans-hint">${escapeHtml(r.wordAns)}</span>` : ""}
            </div>
          </div>`;
      }).join("");
      const solIdx = (task.rows || []).length;
      const vSol = ansMap[solIdx] || "";
      const rSol = checkState && checkState.perItem ? checkState.perItem[solIdx] : null;
      return `
        ${buildUmlautBarHtml(task)}
        <div class="bk-ub9a-rows">
          <div>${rows}</div>
          <div style="margin-top:12px;padding:9px 12px;background:#fef9c3;color:#713f12;border-radius:8px;font-weight:800;display:flex;align-items:center;gap:10px;flex-wrap:wrap;">
            <span>Lösungswort:</span>
            <input type="text" class="bk-blank ${rSol ? (rSol.ok ? "is-right" : "is-wrong") : ""}" style="background:#fff;border-radius:4px;padding:3px 8px;width:160px;" value="${escapeHtml(vSol)}" placeholder="${escapeHtml(task.solPlaceholder || "")}"
              data-task-input="${escapeHtml(task.id)}" data-item-idx="${solIdx}" autocomplete="off" />
            ${rSol && !rSol.ok ? `<span class="ans-hint">→ ${escapeHtml(task.solutionWordAns)}</span>` : ""}
          </div>
        </div>`;
    }

    if (task.type === "book-ub9a") {
      const renderDashBoxes = (len, keyPos) => {
        let html = "";
        for (let k = 1; k <= len; k++) {
          html += `<span class="dash-cell${k === keyPos ? " key" : ""}"></span>`;
        }
        return `<span class="bk-dash-boxes" title="${len} Buchstaben">${html}</span>`;
      };
      const exRow = task.exampleRow ? `
        <div class="bk-ub9a-row" style="background:var(--surface-alt);border-radius:6px;margin-bottom:6px;">
          <span class="bk-num">${escapeHtml(task.exampleRow.num)}</span>
          <div class="bk-ub9a-keycell">
            <span style="color:#2563eb;font-weight:700;font-style:italic;">${escapeHtml(task.exampleRow.word)}</span>
            ${renderDashBoxes(task.exampleRow.len || 6, task.exampleRow.keyPos || 6)}
          </div>
          <span style="color:#2563eb;font-style:italic;">${escapeHtml(task.exampleRow.full)} (Beispiel)</span>
        </div>` : "";
      const rows = (task.rows || []).map((r, rIdx) => {
        const wIdx = rIdx * 2;
        const fIdx = rIdx * 2 + 1;
        const vW = ansMap[wIdx] || "";
        const vF = ansMap[fIdx] || "";
        const rW = checkState && checkState.perItem ? checkState.perItem[wIdx] : null;
        const rF = checkState && checkState.perItem ? checkState.perItem[fIdx] : null;
        return `
          <div class="bk-ub9a-row">
            <span class="bk-num">${escapeHtml(r.num)}</span>
            <div class="bk-ub9a-keycell">
              <input type="text" class="bk-blank ${rW ? (rW.ok ? "is-right" : "is-wrong") : ""}" value="${escapeHtml(vW)}" placeholder=""
                data-task-input="${escapeHtml(task.id)}" data-item-idx="${wIdx}" autocomplete="off" />
              ${renderDashBoxes(r.len, r.keyPos)}
              ${rW && !rW.ok ? `<span class="ans-hint">${escapeHtml(r.wordAns)}</span>` : ""}
            </div>
            <div>
              <input type="text" class="bk-blank wide ${rF ? (rF.ok ? "is-right" : "is-wrong") : ""}" value="${escapeHtml(vF)}" placeholder="Artikel Singular, Plural"
                data-task-input="${escapeHtml(task.id)}" data-item-idx="${fIdx}" autocomplete="off" />
              ${rF && !rF.ok ? `<span class="ans-hint">${escapeHtml(r.fullAns)}</span>` : ""}
            </div>
          </div>`;
      }).join("");
      const solIdx = (task.rows || []).length * 2;
      const vSol = ansMap[solIdx] || "";
      const rSol = checkState && checkState.perItem ? checkState.perItem[solIdx] : null;
      const stripHtml = task.utensilImg ? `
        <div class="bk-ub9a-strip">
          <img class="zoomable-img" src="${escapeHtml(task.utensilImg.src)}" alt="${escapeHtml(task.utensilImg.caption || "")}" loading="lazy" />
        </div>` : "";
      return `
        ${buildUmlautBarHtml(task)}
        <div class="bk-ub9a-wrap">
          ${stripHtml}
          <div class="bk-ub9a-rows">
            ${exRow}
            <div>${rows}</div>
            <div style="margin-top:10px;padding:9px 12px;background:#fef9c3;color:#713f12;border-radius:8px;font-weight:800;display:flex;align-items:center;gap:10px;flex-wrap:wrap;">
              <span>Lösungswort:</span>
              <input type="text" class="bk-blank ${rSol ? (rSol.ok ? "is-right" : "is-wrong") : ""}" style="background:#fff;border-radius:4px;padding:3px 8px;width:150px;" value="${escapeHtml(vSol)}" placeholder="10 Buchstaben ..."
                data-task-input="${escapeHtml(task.id)}" data-item-idx="${solIdx}" autocomplete="off" />
              ${rSol && !rSol.ok ? `<span class="ans-hint">→ ${escapeHtml(task.solutionWordAns)}</span>` : ""}
            </div>
          </div>
        </div>`;
    }

    if (task.type === "matching") {
      const opts = task.options && task.options.length ? task.options : Array.from(new Set(task.items.map(i => i.ans)));
      const rows = task.items.map((item, idx) => {
        const val = ansMap[idx] || "";
        const itemRes = checkState && checkState.perItem ? checkState.perItem[idx] : null;
        const cls = itemRes ? (itemRes.ok ? "is-right" : "is-wrong") : "";
        const optionTags = [`<option value="">— wählen —</option>`]
          .concat(opts.map(o => `<option value="${escapeHtml(o)}"${val === o ? " selected" : ""}>${escapeHtml(o)}</option>`))
          .join("");
        return `
          <div class="ex-row ${cls}">
            <div class="ex-q">${escapeHtml(item.q)}</div>
            <select class="ex-select" data-task-input="${escapeHtml(task.id)}" data-item-idx="${idx}">
              ${optionTags}
            </select>
            ${itemRes && !itemRes.ok ? `<span class="ans-hint">→ ${escapeHtml(item.ans)}</span>` : ""}
          </div>`;
      }).join("");
      return `${exLine}<div class="ex-list">${rows}</div>`;
    }

    if (task.type === "choice") {
      const cards = task.items.map((item, idx) => {
        const val = ansMap[idx] || "";
        const itemRes = checkState && checkState.perItem ? checkState.perItem[idx] : null;
        const cls = itemRes ? (itemRes.ok ? "is-right" : "is-wrong") : "";
        const optBtns = item.opts.map(opt => `
          <button type="button" class="opt-pill ${val === opt ? "selected" : ""}"
            data-choice-task="${escapeHtml(task.id)}" data-item-idx="${idx}" data-choice-val="${escapeHtml(opt)}">
            ${escapeHtml(opt)}
          </button>`).join("");
        return `
          <div class="choice-card ${cls}">
            <div class="choice-q">${escapeHtml(item.q)}</div>
            <div class="choice-opts">${optBtns}</div>
            ${itemRes && !itemRes.ok ? `<div class="ans-hint" style="margin-top:6px;">Richtig: ${escapeHtml(item.ans)}</div>` : ""}
          </div>`;
      }).join("");
      return `<div class="ex-list">${cards}</div>`;
    }

    if (task.type === "tf") {
      const rows = task.items.map((item, idx) => {
        const val = ansMap[idx] || "";
        const itemRes = checkState && checkState.perItem ? checkState.perItem[idx] : null;
        const cls = itemRes ? (itemRes.ok ? "is-right" : "is-wrong") : "";
        return `
          <div class="ex-row ${cls}">
            <div class="ex-q">${escapeHtml(item.q)}</div>
            <div class="tf-pills">
              <button type="button" class="tf-btn ${val === "richtig" ? "selected" : ""}"
                data-choice-task="${escapeHtml(task.id)}" data-item-idx="${idx}" data-choice-val="richtig">Richtig</button>
              <button type="button" class="tf-btn ${val === "falsch" ? "selected" : ""}"
                data-choice-task="${escapeHtml(task.id)}" data-item-idx="${idx}" data-choice-val="falsch">Falsch</button>
            </div>
            ${itemRes && !itemRes.ok ? `<span class="ans-hint">→ ${escapeHtml(item.ans)}</span>` : ""}
          </div>`;
      }).join("");
      return `<div class="ex-list">${rows}</div>`;
    }

    if (task.type === "cloze") {
      const rows = task.items.map((item, idx) => {
        const val = ansMap[idx] || "";
        const itemRes = checkState && checkState.perItem ? checkState.perItem[idx] : null;
        const cls = itemRes ? (itemRes.ok ? "is-right" : "is-wrong") : "";
        return `
          <div class="cloze-row ${cls}">
            <span>${escapeHtml(item.pre || "")}</span>
            <input type="text" class="bk-blank wide" value="${escapeHtml(val)}" placeholder=""
              data-task-input="${escapeHtml(task.id)}" data-item-idx="${idx}" autocomplete="off" />
            <span>${escapeHtml(item.post || "")}</span>
            ${itemRes && !itemRes.ok ? `<span class="ans-hint">→ ${escapeHtml(item.ans)}</span>` : ""}
          </div>`;
      }).join("");
      return `${exLine}${buildWordBankHtml(task)}${buildUmlautBarHtml(task)}<div class="ex-list">${rows}</div>`;
    }

    if (task.type === "writing") {
      const txt = typeof state.answers[task.id] === "string" ? state.answers[task.id] : "";
      const words = txt.trim() ? txt.trim().split(/\s+/).length : 0;
      return `
        <div>
          ${task.promptText ? `<div class="note-box" style="margin-bottom:10px;white-space:pre-line;"><strong>Startimpuls:</strong>\n${escapeHtml(task.promptText)}</div>` : ""}
          <textarea class="writing-area" data-writing-task="${escapeHtml(task.id)}" placeholder="Schreiben Sie hier Ihren deutschen Text ...">${escapeHtml(txt)}</textarea>
          <div class="writing-meta">
            <span id="wc-${escapeHtml(task.id)}">${words} Wörter</span>
            <span>Tipp: Speichert automatisch beim Tippen</span>
          </div>
        </div>`;
    }

    return "";
  }

  function renderTaskImagesHtml(task) {
    if (!task.images || !task.images.length) return "";
    const figs = task.images.map(img => `
      <figure class="task-img-card img-${escapeHtml(img.size || "md")}">
        <img class="zoomable-img" src="${escapeHtml(img.src)}" alt="${escapeHtml(img.caption || task.title)}" loading="lazy" />
        ${img.caption ? `<figcaption>${escapeHtml(img.caption)}</figcaption>` : ""}
      </figure>`).join("");
    return `<div class="task-img-gallery">${figs}</div>`;
  }

  function renderTaskCardHtml(task, modLabel = "") {
    const chk = state.checked[task.id];
    const isSolved = chk && chk.solved;
    const isFlagged = Boolean(state.flagged && state.flagged[task.id]);
    const isHw = Boolean(state.homework && state.homework[task.id]);
    const isKb = task.source === "KB";
    const feedbackText = chk
      ? (task.type === "writing"
        ? (chk.solved ? "✓ Entwurf gespeichert & erledigt" : "Bitte mindestens einen kurzen Text schreiben (≥ 15 Zeichen)")
        : `${chk.right} / ${chk.total} richtig`)
      : "";

    return `
      <article class="task-card ${isKb ? "is-kb" : "is-ub"} ${isSolved ? "is-solved" : ""} ${isFlagged ? "is-flagged" : ""} ${isHw ? "is-hw" : ""}" id="task-${escapeHtml(task.id)}">
        <div class="task-top">
          <div class="badge-row">
            <span class="source-pill ${isKb ? "source-kb" : "source-ub"}">${escapeHtml(task.source)}</span>
            <span class="task-badge">${escapeHtml(task.badge)}</span>
            ${modLabel ? `<span class="task-badge">${escapeHtml(modLabel)}</span>` : ""}
            ${isSolved ? `<span class="solved-pill">${svgIcon("check", 12)} Gelöst</span>` : ""}
          </div>
          <div class="ref-chips">
            <button type="button" class="flag-btn ${isFlagged ? "flagged" : ""}" data-flag-task="${escapeHtml(task.id)}" title="Wichtig / Wiederholen markieren (Flag)">
              ${svgIcon(isFlagged ? "flag-solid" : "flag", 13)} <span>${isFlagged ? "Flagged" : "Flag"}</span>
            </button>
            <button type="button" class="hw-btn ${isHw ? "active" : ""}" data-hw-task="${escapeHtml(task.id)}" title="Als Hausaufgabe markieren">
              ${svgIcon(isHw ? "bookmark-solid" : "bookmark", 13)} <span>${isHw ? "Hausaufgabe ✓" : "Hausaufgabe"}</span>
            </button>
            ${task.grammarId ? `<button type="button" class="ref-chip" data-open-drawer="grammar" data-ref-key="${escapeHtml(task.grammarId)}">${svgIcon("sliders", 13)} Grammatik</button>` : ""}
            ${task.redemittelId ? `<button type="button" class="ref-chip" data-open-drawer="redemittel" data-ref-key="${escapeHtml(task.redemittelId)}">${svgIcon("chat", 13)} Redemittel</button>` : ""}
            ${task.videoId ? `<button type="button" class="ref-chip" data-open-drawer="video" data-ref-key="${escapeHtml(task.videoId)}">${svgIcon("video", 13)} Video-Szene</button>` : ""}
          </div>
        </div>
        <h2 class="task-title">${escapeHtml(task.title)}</h2>
        <p class="task-instr">${escapeHtml(task.instruction)}</p>
        ${task.audioId ? renderAudioPlayerHtml(task.audioId, `task_${task.id}`) : ""}
        ${task.audioId2 ? renderAudioPlayerHtml(task.audioId2, `task_${task.id}_2`) : ""}
        ${renderTaskImagesHtml(task)}
        ${task.stimulusHtml || ""}
        ${renderTaskExerciseHtml(task)}
        <div class="task-actions">
          <button type="button" class="btn-primary" data-check-task="${escapeHtml(task.id)}">${svgIcon("check", 14)} Prüfen</button>
          ${!state.examMode ? `<button type="button" class="btn-secondary" data-sol-task="${escapeHtml(task.id)}">${svgIcon("bulb", 14)} ${state.shownSol[task.id] ? "Lösung verbergen" : "Lösung zeigen"}</button>` : ""}
          ${chk && !chk.solved && task.type !== "writing" ? `<button type="button" class="btn-retry-wrong" data-retry-wrong="${escapeHtml(task.id)}">${svgIcon("rotate", 13)} Nur Fehler</button>` : ""}
          <button type="button" class="btn-secondary" data-reset-task="${escapeHtml(task.id)}">${svgIcon("rotate", 13)} Neu</button>
          ${feedbackText ? `<span class="task-feedback ${chk.solved ? "ok" : "partial"}">${escapeHtml(feedbackText)}</span>` : ""}
        </div>
        ${!state.examMode && state.shownSol[task.id] && task.solutionText ? `<div class="solution-box"><strong>Lösung &amp; Hinweise:</strong>\n${escapeHtml(task.solutionText)}</div>` : ""}
      </article>`;
  }

  let lastFocusedCloze = { taskId: null, inputEl: null };

  let examSeconds = 0;
  let examRunning = false;
  let examInterval = null;
  let examSummaryMsg = "";

  function formatExamTimer(sec) {
    const m = Math.floor(sec / 60);
    const s = sec % 60;
    return `${m < 10 ? "0" : ""}${m}:${s < 10 ? "0" : ""}${s}`;
  }

  function renderExamBarHtml() {
    if (!state.examMode) return "";
    return `
      <div class="exam-bar">
        <div style="display:flex;align-items:center;gap:10px;flex-wrap:wrap;">
          <strong class="h-with-ico" style="color:var(--danger);">${svgIcon("exam", 15)} Prüfungsmodus aktiv</strong>
          <span style="font-size:12.5px;color:var(--text-muted);">Lösungen sind ausgeblendet.</span>
          <span class="exam-timer-val" id="examTimerVal">${svgIcon("clock", 13)} ${formatExamTimer(examSeconds)}</span>
          <button type="button" class="btn-secondary" style="padding:4px 10px;font-size:12px;" id="examTimerToggleBtn">${examRunning ? `${svgIcon("pause", 12)} Pause` : `${svgIcon("play", 12)} Start`}</button>
          <button type="button" class="btn-secondary" style="padding:4px 10px;font-size:12px;" id="examTimerResetBtn">${svgIcon("rotate", 12)} 00:00</button>
        </div>
        <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;">
          ${examSummaryMsg ? `<span class="task-feedback ok">${escapeHtml(examSummaryMsg)}</span>` : ""}
          <button type="button" class="btn-primary" id="examGradeModBtn">${svgIcon("check", 14)} Modul auswerten</button>
        </div>
      </div>`;
  }

  function renderBookView() {
    document.querySelectorAll("[data-source-filter]").forEach(btn => {
      btn.classList.toggle("active", btn.getAttribute("data-source-filter") === state.sourceFilter);
    });

    const flaggedMap = state.flagged || {};
    const hwMap = state.homework || {};
    const totalFlagged = getAllTasks().filter(t => flaggedMap[t.id]).length;
    const totalHw = getAllTasks().filter(t => hwMap[t.id]).length;

    const flagBtn = document.getElementById("flagFilterBtn");
    const flagCountEl = document.getElementById("flagFilterCount");
    const hwBtn = document.getElementById("hwFilterBtn");
    const hwCountEl = document.getElementById("hwFilterCount");
    if (flagBtn) flagBtn.classList.toggle("active", state.listFilter === "FLAG");
    if (flagCountEl) flagCountEl.textContent = String(totalFlagged);
    if (hwBtn) hwBtn.classList.toggle("active", state.listFilter === "HW");
    if (hwCountEl) hwCountEl.textContent = String(totalHw);

    const modNav = document.getElementById("modNavList");
    modNav.innerHTML = MODULES.map(m => {
      const visibleTasks = m.tasks.filter(t => state.sourceFilter === "ALL" || t.source === state.sourceFilter);
      const solvedCount = visibleTasks.filter(t => state.checked[t.id] && state.checked[t.id].solved).length;
      const modFlagCount = m.tasks.filter(t => flaggedMap[t.id]).length;
      const modHwCount = m.tasks.filter(t => hwMap[t.id]).length;
      return `
        <button type="button" class="mod-item ${state.listFilter === "ALL" && state.activeMod === m.id ? "active" : ""}" data-select-mod="${escapeHtml(m.id)}">
          <span class="mod-name">${escapeHtml(m.short)}</span>
          <span class="mod-mark-pills">
            ${modFlagCount ? `<span class="mod-flag-pill">${svgIcon("flag-solid", 10)}${modFlagCount}</span>` : ""}
            ${modHwCount ? `<span class="mod-hw-pill">${svgIcon("bookmark-solid", 10)}${modHwCount}</span>` : ""}
          </span>
          <span class="mod-count">${solvedCount}/${visibleTasks.length}</span>
        </button>`;
    }).join("");

    const mainEl = document.getElementById("bookMainContent");

    if (state.listFilter === "FLAG" || state.listFilter === "HW") {
      const isHwMode = state.listFilter === "HW";
      const activeMap = isHwMode ? hwMap : flaggedMap;
      const markedItems = [];
      for (const m of MODULES) {
        for (const t of m.tasks) {
          if (activeMap[t.id] && (state.sourceFilter === "ALL" || t.source === state.sourceFilter)) {
            markedItems.push({ task: t, modShort: m.short });
          }
        }
      }
      mainEl.innerHTML = `
        <div class="module-header">
          <div>
            <h1 class="h-with-ico">${svgIcon(isHwMode ? "bookmark-solid" : "flag-solid", 20)} ${isHwMode ? "Alle markierten Hausaufgaben" : "Alle mit Flag markierten Übungen"}</h1>
            <p>${isHwMode ? `Aufgaben, die Sie als Hausaufgabe markiert haben (${markedItems.length})` : `Wichtige / vorgemerkte Übungen mit Flag (${markedItems.length})`}</p>
          </div>
          <div class="mod-pager">
            <button type="button" class="btn-secondary" id="exitListFilterBtn">${svgIcon("arrow-left", 14)} Zurück zur Modulansicht</button>
            ${markedItems.length ? `<button type="button" class="btn-secondary" id="clearListFilterBtn">${svgIcon("trash", 14)} ${isHwMode ? "Alle Hausaufgaben entfernen" : "Alle Flags entfernen"}</button>` : ""}
          </div>
        </div>
        <div class="task-stack">
          ${markedItems.length ? markedItems.map(x => renderTaskCardHtml(x.task, x.modShort)).join("") : `<div class="panel-card empty-state-card">${svgIcon(isHwMode ? "bookmark" : "flag", 24)}<div>${isHwMode ? "Noch keine Übung als Hausaufgabe markiert. Klicken Sie oben rechts bei einer Übung auf <strong>Hausaufgabe</strong>." : "Noch keine Übung mit Flag markiert. Klicken Sie oben rechts auf <strong>Flag</strong>."}</div></div>`}
        </div>`;

      const exitBtn = document.getElementById("exitListFilterBtn");
      if (exitBtn) exitBtn.addEventListener("click", () => {
        state.listFilter = "ALL";
        saveState();
        renderBookView();
      });
      const clearBtn = document.getElementById("clearListFilterBtn");
      if (clearBtn) clearBtn.addEventListener("click", () => {
        const msg = isHwMode ? "Alle Hausaufgaben-Markierungen entfernen?" : "Alle Flag-Markierungen entfernen?";
        if (confirm(msg)) {
          if (isHwMode) state.homework = {};
          else state.flagged = {};
          state.listFilter = "ALL";
          saveState();
          renderBookView();
        }
      });
    } else {
      const activeIdx = Math.max(0, MODULES.findIndex(m => m.id === state.activeMod));
      const mod = MODULES[activeIdx];
      const filteredTasks = mod.tasks.filter(t => state.sourceFilter === "ALL" || t.source === state.sourceFilter);
      const prevMod = activeIdx > 0 ? MODULES[activeIdx - 1] : null;
      const nextMod = activeIdx < MODULES.length - 1 ? MODULES[activeIdx + 1] : null;

      const jumpPillsHtml = filteredTasks.length
        ? `<div class="mod-jump-strip">
             <span class="mod-jump-label">Direkt zu:</span>
             ${filteredTasks.map(t => {
               const fl = flaggedMap[t.id] ? ` ${svgIcon("flag-solid", 10)}` : "";
               const hw = hwMap[t.id] ? ` ${svgIcon("bookmark-solid", 10)}` : "";
               const sv = state.checked && state.checked[t.id] && state.checked[t.id].solved ? ` ${svgIcon("check", 11)}` : "";
               return `<button type="button" class="mod-jump-pill ${t.source === "ÜB" ? "is-ub" : "is-kb"}" data-jump-inline-task="${escapeHtml(t.id)}"><span>${escapeHtml(t.badge.replace(/\s*·.*$/, ""))}</span>${fl}${hw}${sv}</button>`;
             }).join("")}
           </div>`
        : "";

      mainEl.innerHTML = `
        <div class="module-header">
          <div>
            <h1>${escapeHtml(mod.title)}</h1>
            <p>${escapeHtml(mod.sub || mod.subtitle || "")}</p>
          </div>
          <div class="mod-pager">
            ${prevMod ? `<button type="button" class="btn-secondary" data-select-mod="${escapeHtml(prevMod.id)}">← Vorheriges</button>` : ""}
            ${nextMod ? `<button type="button" class="btn-primary" data-select-mod="${escapeHtml(nextMod.id)}">Nächstes Modul →</button>` : ""}
          </div>
          ${jumpPillsHtml}
        </div>
        ${renderExamBarHtml()}
        <div class="task-stack">
          ${filteredTasks.length ? filteredTasks.map(t => renderTaskCardHtml(t)).join("") : `<div class="panel-card">Keine Aufgaben für diesen Filter in diesem Modul.</div>`}
        </div>`;
    }

    wireAudioBoxes(mainEl);
    wireBookInteractions(mainEl);
    mainEl.querySelectorAll("[data-jump-inline-task]").forEach(btn => {
      btn.addEventListener("click", () => {
        const card = document.getElementById(`task-${btn.getAttribute("data-jump-inline-task")}`);
        if (card) {
          card.scrollIntoView({ behavior: "smooth", block: "center" });
          card.classList.remove("jump-highlight");
          void card.offsetWidth;
          card.classList.add("jump-highlight");
          setTimeout(() => card.classList.remove("jump-highlight"), 2500);
        }
      });
    });
    updateTopProgress();
  }

  function wireBookInteractions(root) {
    // Select / text inputs
    root.querySelectorAll("[data-task-input]").forEach(el => {
      const tid = el.getAttribute("data-task-input");
      const idx = Number(el.getAttribute("data-item-idx"));
      const evt = el.tagName === "SELECT" ? "change" : "input";
      if (el.tagName === "INPUT") {
        el.addEventListener("focus", () => { lastFocusedCloze = { taskId: tid, inputEl: el }; });
      }
      el.addEventListener(evt, () => {
        const cur = getTaskAnswerMap(tid);
        cur[idx] = el.value;
        state.answers[tid] = cur;
        saveState();
      });
    });

    // Named inputs (double-blank, odd-one category)
    root.querySelectorAll("[data-task-named]").forEach(el => {
      const tid = el.getAttribute("data-task-named");
      const key = el.getAttribute("data-named-key");
      el.addEventListener("focus", () => { lastFocusedCloze = { taskId: tid, inputEl: el }; });
      el.addEventListener("input", () => {
        const cur = getTaskAnswerMap(tid);
        cur[key] = el.value;
        state.answers[tid] = cur;
        saveState();
      });
    });

    // Odd-one-out clickable words (ÜB 1d)
    root.querySelectorAll("[data-odd-task]").forEach(btn => {
      btn.addEventListener("click", () => {
        const tid = btn.getAttribute("data-odd-task");
        const idx = btn.getAttribute("data-odd-idx");
        const word = btn.getAttribute("data-odd-word");
        const cur = getTaskAnswerMap(tid);
        cur[`odd_${idx}`] = word;
        state.answers[tid] = cur;
        saveState();
        const row = btn.closest(".bk-odd-words");
        if (row) {
          row.querySelectorAll("[data-odd-task]").forEach(b => b.classList.remove("struck"));
          btn.classList.add("struck");
        }
      });
    });

    // Choice, TF, inline-pick & matrix buttons
    root.querySelectorAll("[data-choice-task]").forEach(btn => {
      btn.addEventListener("click", () => {
        const tid = btn.getAttribute("data-choice-task");
        const idx = Number(btn.getAttribute("data-item-idx"));
        const val = btn.getAttribute("data-choice-val");
        const cur = getTaskAnswerMap(tid);
        cur[idx] = val;
        state.answers[tid] = cur;
        saveState();
        const tbl = btn.closest(".bk-matrix-table");
        if (tbl) {
          tbl.querySelectorAll(`[data-choice-task="${tid}"][data-item-idx="${idx}"]`).forEach(b => {
            b.classList.remove("selected");
            b.textContent = "";
          });
          btn.classList.add("selected");
          btn.textContent = "✓";
          return;
        }
        const parent = btn.closest(".choice-opts, .tf-pills, .bk-inline-pick");
        if (parent) {
          parent.querySelectorAll("button").forEach(b => b.classList.remove("selected"));
          btn.classList.add("selected");
        }
      });
    });

    // Writing textarea
    root.querySelectorAll("[data-writing-task]").forEach(ta => {
      const tid = ta.getAttribute("data-writing-task");
      ta.addEventListener("input", () => {
        state.answers[tid] = ta.value;
        saveState();
        const words = ta.value.trim() ? ta.value.trim().split(/\s+/).length : 0;
        const wcEl = document.getElementById(`wc-${tid}`);
        if (wcEl) wcEl.textContent = `${words} Wörter`;
      });
    });

    // Word bank chips
    root.querySelectorAll("[data-wb-task]").forEach(chip => {
      chip.addEventListener("click", () => {
        const tid = chip.getAttribute("data-wb-task");
        const word = chip.getAttribute("data-wb-word");
        let targetInput = (lastFocusedCloze.taskId === tid && lastFocusedCloze.inputEl && document.body.contains(lastFocusedCloze.inputEl))
          ? lastFocusedCloze.inputEl
          : null;
        if (!targetInput) {
          const inputs = Array.from(root.querySelectorAll(`#task-${tid} .cloze-input, #task-${tid} .bk-blank`));
          targetInput = inputs.find(inp => !inp.value.trim()) || inputs[0];
        }
        if (targetInput) {
          targetInput.value = word;
          targetInput.dispatchEvent(new Event("input"));
          targetInput.focus();
        }
      });
    });

    // Umlaut buttons
    root.querySelectorAll("[data-umlaut-task]").forEach(btn => {
      btn.addEventListener("click", () => {
        const tid = btn.getAttribute("data-umlaut-task");
        const ch = btn.getAttribute("data-umlaut");
        let targetInput = (lastFocusedCloze.taskId === tid && lastFocusedCloze.inputEl && document.body.contains(lastFocusedCloze.inputEl))
          ? lastFocusedCloze.inputEl
          : root.querySelector(`#task-${tid} .cloze-input, #task-${tid} .bk-blank`);
        if (targetInput) {
          const start = targetInput.selectionStart ?? targetInput.value.length;
          const end = targetInput.selectionEnd ?? targetInput.value.length;
          targetInput.value = targetInput.value.slice(0, start) + ch + targetInput.value.slice(end);
          targetInput.dispatchEvent(new Event("input"));
          targetInput.focus();
          if (targetInput.setSelectionRange) targetInput.setSelectionRange(start + 1, start + 1);
        }
      });
    });

    // Task footer buttons: Check, Solution, Reset
    root.querySelectorAll("[data-check-task]").forEach(btn => {
      btn.addEventListener("click", () => {
        const tid = btn.getAttribute("data-check-task");
        const task = getAllTasks().find(t => t.id === tid);
        if (!task) return;
        state.checked[tid] = evaluateTask(task);
        saveState();
        renderBookView();
      });
    });

    root.querySelectorAll("[data-sol-task]").forEach(btn => {
      btn.addEventListener("click", () => {
        const tid = btn.getAttribute("data-sol-task");
        state.shownSol[tid] = !state.shownSol[tid];
        saveState();
        renderBookView();
      });
    });

    root.querySelectorAll("[data-retry-wrong]").forEach(btn => {
      btn.addEventListener("click", () => {
        const tid = btn.getAttribute("data-retry-wrong");
        const task = getAllTasks().find(t => t.id === tid);
        const chk = state.checked[tid];
        if (!task || !chk || !chk.perItem) return;
        const ans = getTaskAnswerMap(tid);
        chk.perItem.forEach((itemRes, idx) => {
          if (task.type === "book-odd-one") {
            if (!itemRes.oddOk) delete ans[`odd_${idx}`];
            if (!itemRes.catOk) delete ans[`cat_${idx}`];
          } else if (task.type === "book-double-blank") {
            if (!itemRes.ok1) delete ans[`a1_${idx}`];
            if (!itemRes.ok2) delete ans[`a2_${idx}`];
          } else {
            if (!itemRes.ok) delete ans[idx];
          }
        });
        state.answers[tid] = ans;
        delete state.checked[tid];
        saveState();
        renderBookView();
      });
    });

    root.querySelectorAll("[data-reset-task]").forEach(btn => {
      btn.addEventListener("click", () => {
        const tid = btn.getAttribute("data-reset-task");
        delete state.answers[tid];
        delete state.checked[tid];
        delete state.shownSol[tid];
        saveState();
        renderBookView();
      });
    });

    const timerToggleBtn = document.getElementById("examTimerToggleBtn");
    if (timerToggleBtn) {
      timerToggleBtn.addEventListener("click", () => {
        if (examRunning) {
          examRunning = false;
          clearInterval(examInterval);
        } else {
          examRunning = true;
          clearInterval(examInterval);
          examInterval = setInterval(() => {
            examSeconds += 1;
            const tv = document.getElementById("examTimerVal");
            if (tv) tv.textContent = `⏱ ${formatExamTimer(examSeconds)}`;
          }, 1000);
        }
        renderBookView();
      });
    }
    const timerResetBtn = document.getElementById("examTimerResetBtn");
    if (timerResetBtn) {
      timerResetBtn.addEventListener("click", () => {
        examRunning = false;
        clearInterval(examInterval);
        examSeconds = 0;
        examSummaryMsg = "";
        renderBookView();
      });
    }
    const gradeModBtn = document.getElementById("examGradeModBtn");
    if (gradeModBtn) {
      gradeModBtn.addEventListener("click", () => {
        const activeIdx = Math.max(0, MODULES.findIndex(m => m.id === state.activeMod));
        const mod = MODULES[activeIdx];
        const gradable = mod.tasks.filter(t => t.type !== "writing" && (state.sourceFilter === "ALL" || t.source === state.sourceFilter));
        let solvedN = 0;
        gradable.forEach(t => {
          const r = evaluateTask(t);
          state.checked[t.id] = r;
          if (r.solved) solvedN += 1;
        });
        const pct = gradable.length ? Math.round((solvedN / gradable.length) * 100) : 0;
        examSummaryMsg = `Ergebnis: ${solvedN} / ${gradable.length} Aufgaben komplett richtig (${pct} %)`;
        if (examRunning) { examRunning = false; clearInterval(examInterval); }
        saveState();
        renderBookView();
      });
    }

    // Module pager inside main header
    root.querySelectorAll("[data-select-mod]").forEach(btn => {
      btn.addEventListener("click", () => {
        state.activeMod = btn.getAttribute("data-select-mod");
        saveState();
        renderBookView();
        window.scrollTo({ top: 0, behavior: "smooth" });
      });
    });

    // Drawer triggers inside cards
    root.querySelectorAll("[data-open-drawer]").forEach(btn => {
      btn.addEventListener("click", () => {
        openDrawer(btn.getAttribute("data-open-drawer"), btn.getAttribute("data-ref-key"));
      });
    });

    // Independent Flag (🚩) vs Hausaufgabe (📚) toggles
    root.querySelectorAll("[data-flag-task]").forEach(btn => {
      btn.addEventListener("click", () => {
        const tid = btn.getAttribute("data-flag-task");
        if (!state.flagged) state.flagged = {};
        if (state.flagged[tid]) delete state.flagged[tid];
        else state.flagged[tid] = true;
        saveState();
        renderBookView();
      });
    });
    root.querySelectorAll("[data-hw-task]").forEach(btn => {
      btn.addEventListener("click", () => {
        const tid = btn.getAttribute("data-hw-task");
        if (!state.homework) state.homework = {};
        if (state.homework[tid]) delete state.homework[tid];
        else state.homework[tid] = true;
        saveState();
        renderBookView();
      });
    });
  }

  function updateTopProgress() {
    const all = getAllTasks();
    const solved = all.filter(t => state.checked[t.id] && state.checked[t.id].solved).length;
    const pct = all.length ? Math.round((solved / all.length) * 100) : 0;
    const txt = document.getElementById("progressText");
    const bar = document.getElementById("progressBar");
    if (txt) txt.textContent = `${solved} / ${all.length}`;
    if (bar) bar.style.width = `${pct}%`;
  }

  // VIEW 2: MEDIATHEK
  function renderMediaView() {
    const el = document.getElementById("view-media");
    const tracks = Object.values(AUDIO_TRACKS);
    const kbTracks = tracks.filter(t => t.id.startsWith("kb_"));
    const ubTracks = tracks.filter(t => t.id.startsWith("ub_"));

    el.innerHTML = `
      <div class="module-header">
        <div>
          <h1 class="h-with-ico">${svgIcon("headphones", 20)} Mediathek · Alle Audios &amp; Videos von Kapitel ${CHAPTER_NR}</h1>
          <p>${escapeHtml(CFG.mediaSubtitle || "Kursbuch- & Übungsbuch-Tracks sowie Video-Szenen der Netzwerk-WG")}</p>
        </div>
      </div>
      <div class="section-grid">
        <div class="panel-card">
          <h3>${escapeHtml(CFG.kbAudioTitle || "Kursbuch Audio-Tracks")}</h3>
          <div class="panel-sub">${escapeHtml(CFG.kbAudioSub || "Original Klett Audios direkt integriert · Klick auf Transkript-Zeile liest vor")}</div>
          ${kbTracks.map(t => renderAudioPlayerHtml(t.id, `media_${t.id}`)).join("")}
        </div>
        <div class="panel-card">
          <h3>${escapeHtml(CFG.ubAudioTitle || "Übungsbuch Audio-Tracks")}</h3>
          <div class="panel-sub">${escapeHtml(CFG.ubAudioSub || "Original MP3s & deutsche Sprachausgabe")}</div>
          ${ubTracks.map(t => renderAudioPlayerHtml(t.id, `media_${t.id}`)).join("")}
        </div>
      </div>
      <h2 class="h-with-ico" style="margin:22px 0 12px 0;">${svgIcon("video", 18)} ${escapeHtml(CFG.videoTitle || "Die Netzwerk-WG · Video-Szenen").replace(/^🎬\s*/,"")}</h2>
      <div class="section-grid">
        ${VIDEO_SCENES.map(renderVideoCardHtml).join("")}
      </div>`;

    wireAudioBoxes(el);
    wireSpeechAndVideoTriggers(el);
  }

  // VIEW 3: KURZ & KLAR
  function renderKKView() {
    const el = document.getElementById("view-kk");
    const candoHtml = CANDO_ITEMS.map(item => `
      <label class="cando-item">
        <input type="checkbox" data-cando-id="${escapeHtml(item.id)}" ${state.canDo[item.id] ? "checked" : ""} />
        <span>${escapeHtml(item.txt)}</span>
      </label>`).join("");

    el.innerHTML = `
      <div class="module-header">
        <div>
          <h1 class="h-with-ico">${svgIcon("layers", 20)} Kurz und klar · Grammatik, Redemittel &amp; Rückblick</h1>
          <p>${escapeHtml(CFG.kkSub || "Alle Grammatik-Boxen, Redemittel & Can-Do-Liste")}</p>
        </div>
      </div>
      <div class="section-grid">
        <div>
          <h2 class="h-with-ico" style="margin-top:0;">${svgIcon("sliders", 18)} Grammatik</h2>
          ${Object.values(GRAMMAR_CARDS).map(renderGrammarCardHtml).join("")}
        </div>
        <div>
          <h2 class="h-with-ico" style="margin-top:0;">${svgIcon("chat", 18)} Wichtige Redemittel</h2>
          ${Object.values(REDEMITTEL_CARDS).map(renderRedemittelCardHtml).join("")}
          <div class="panel-card">
            <h3 class="h-with-ico">${svgIcon("check-circle", 17)} Das kann ich nach Kapitel ${CHAPTER_NR} (Selbsteinschätzung)</h3>
            <div class="panel-sub">Haken Sie die Lernziele ab, sobald Sie sich sicher fühlen:</div>
            ${candoHtml}
          </div>
        </div>
      </div>`;

    wireSpeechAndVideoTriggers(el);
    el.querySelectorAll("[data-cando-id]").forEach(cb => {
      cb.addEventListener("change", () => {
        const cid = cb.getAttribute("data-cando-id");
        state.canDo[cid] = cb.checked;
        saveState();
      });
    });
  }

  // VIEW 4: WORTSCHATZ
  function formatArticleDe(deStr) {
    const s = String(deStr || "");
    if (s.startsWith("der/die ")) return `<span class="art-pill art-dual">der/die</span> ${escapeHtml(s.slice(8))}`;
    if (s.startsWith("der ")) return `<span class="art-pill art-der">der</span> ${escapeHtml(s.slice(4))}`;
    if (s.startsWith("die ")) return `<span class="art-pill art-die">die</span> ${escapeHtml(s.slice(4))}`;
    if (s.startsWith("das ")) return `<span class="art-pill art-das">das</span> ${escapeHtml(s.slice(4))}`;
    return escapeHtml(s);
  }

  let dictFeedback = null;
  let dictInputVal = "";

  function getSrsBox(wordId) {
    const entry = state.srs && state.srs[wordId];
    if (entry && entry.box) return entry.box;
    return state.knownWords && state.knownWords[wordId] ? 3 : 0;
  }

  function setSrsRating(wordId, boxLevel) {
    if (!state.srs) state.srs = {};
    const now = Date.now();
    const intervals = { 1: 0, 2: 12 * 3600 * 1000, 3: 3 * 86400 * 1000 };
    state.srs[wordId] = { box: boxLevel, due: now + (intervals[boxLevel] || 0) };
    if (boxLevel >= 3) state.knownWords[wordId] = true;
    else delete state.knownWords[wordId];
    saveState();
  }

  function getVocabDictTargets(w) {
    const rawDe = String(w.de || "");
    const singularPart = rawDe.split(",")[0].replace(/\|/g, "").replace(/\([^)]*\)/g, "").trim();
    const cleanSpeak = getVocabSpeakText(w);
    const bareNoArt = singularPart.replace(/^(der\/die|der|die|das)\s+/i, "").trim();
    const list = [singularPart, cleanSpeak];
    if (w.type !== "noun" && bareNoArt) list.push(bareNoArt);
    return Array.from(new Set(list.filter(Boolean)));
  }

  function getFlashcardDeck() {
    const now = Date.now();
    const hasThemas = VOCAB_DATA.some(w => Boolean(w.thema));
    return VOCAB_DATA.filter(w => {
      if (hasThemas && state.vocabThema && state.vocabThema !== "ALL" && w.thema !== state.vocabThema) return false;
      if (state.fcMode === "srs") {
        const entry = state.srs && state.srs[w.id];
        const box = getSrsBox(w.id);
        return box < 3 || (entry && entry.due <= now);
      }
      if (state.fcMode === "unknown" && state.knownWords[w.id]) return false;
      if (state.fcMode === "noun" && w.type !== "noun") return false;
      if (state.fcMode === "verb" && w.type !== "verb") return false;
      return true;
    });
  }

  function renderVocabRowsHtml(words, includeThemaBadge) {
    return words.map(w => `
      <tr>
        <td><span class="task-badge">${escapeHtml(w.aufgabe)}</span></td>
        <td><strong>${formatArticleDe(w.de)}</strong>${includeThemaBadge && w.thema ? `<br><span class="vocab-thema-badge">${escapeHtml(w.thema)}</span>` : ""}</td>
        <td>${escapeHtml(w.en)}</td>
        <td style="font-size:12.5px;color:var(--text-muted);">${escapeHtml(w.ex)}</td>
        <td>
          <div class="vocab-actions-cell">
            <button type="button" class="audio-mini-btn" data-speak-word="${escapeHtml(getVocabSpeakText(w))}" title="Wort aussprechen">${svgIcon("volume", 13)}</button>
            ${w.ex ? `<button type="button" class="audio-mini-btn" data-speak-word="${escapeHtml(w.ex)}" title="Beispielsatz aussprechen">${svgIcon("chat", 13)}</button>` : ""}
            <button type="button" class="audio-mini-btn ${state.knownWords[w.id] ? "is-known" : ""}" data-toggle-known="${escapeHtml(w.id)}" title="Gewusst umschalten">${state.knownWords[w.id] ? svgIcon("check", 13) : "○"}</button>
          </div>
        </td>
      </tr>`).join("");
  }

  function renderVocabTableHtml(words, includeThemaBadge) {
    return `
      <div style="overflow-x:auto;">
        <table class="data-table">
          <thead>
            <tr>
              <th style="width:72px;">Aufg.</th>
              <th>Deutsch</th>
              <th>Bedeutung (EN)</th>
              <th>Beispielsatz</th>
              <th style="width:142px;">Aktion</th>
            </tr>
          </thead>
          <tbody>
            ${renderVocabRowsHtml(words, includeThemaBadge)}
          </tbody>
        </table>
      </div>`;
  }

  function renderVocabView() {
    const el = document.getElementById("view-vocab");
    const knownCount = VOCAB_DATA.filter(w => state.knownWords[w.id]).length;
    const dueCount = VOCAB_DATA.filter(w => getSrsBox(w.id) < 3).length;
    const themas = Array.from(new Set(VOCAB_DATA.map(w => w.thema).filter(Boolean)));
    const hasThemas = themas.length > 0;
    if (!hasThemas || (state.vocabThema !== "ALL" && !themas.includes(state.vocabThema))) {
      state.vocabThema = "ALL";
    }
    const groupByThema = hasThemas && state.vocabGroupByThema !== false;

    const deck = getFlashcardDeck();
    if (state.fcIndex >= deck.length) state.fcIndex = 0;
    if (state.dictIndex >= deck.length) state.dictIndex = 0;
    const curCard = deck[state.fcIndex];
    const dictCard = deck[state.dictIndex] || deck[0] || VOCAB_DATA[0];

    const aufgaben = ["ALL", ...Array.from(new Set(VOCAB_DATA.map(w => w.aufgabe)))];
    const searchLower = state.vocabSearch.trim().toLowerCase();
    const filteredList = VOCAB_DATA.filter(w => {
      if (hasThemas && state.vocabThema !== "ALL" && w.thema !== state.vocabThema) return false;
      if (state.vocabAufgabe !== "ALL" && w.aufgabe !== state.vocabAufgabe) return false;
      if (state.vocabType !== "ALL" && w.type !== state.vocabType) return false;
      if (searchLower && !(`${w.de} ${w.en} ${w.ex} ${w.thema || ""}`.toLowerCase().includes(searchLower))) return false;
      return true;
    });

    const isDict = state.fcTrainerTab === "dict";
    const curBox = curCard ? getSrsBox(curCard.id) : 0;

    let trainerBodyHtml = "";
    if (!deck.length) {
      trainerBodyHtml = `<div class="note-box">Großartig! Alle Wörter in diesem Filter sind bereits als gewusst / leicht markiert.</div>`;
    } else if (!isDict && curCard) {
      const srsBadge = curBox === 3
        ? `<span class="srs-dot easy"></span> Leicht (Gewusst)`
        : curBox === 2
          ? `<span class="srs-dot mid"></span> Unsicher`
          : curBox === 1
            ? `<span class="srs-dot hard"></span> Schwer`
            : "";
      trainerBodyHtml = `
        <div class="fc-stage fc-3d-scene" id="fcStage">
          <div class="fc-3d-card ${state.fcFlipped ? "is-flipped" : ""}" id="fcCard3d">
            <div class="fc-face fc-front">
              <div class="fc-meta"><span>${curCard.thema ? `${escapeHtml(curCard.thema)} · ` : ""}Aufgabe ${escapeHtml(curCard.aufgabe)} · ${escapeHtml(curCard.type.toUpperCase())}</span> ${srsBadge ? `· <span class="srs-tag">${srsBadge}</span>` : ""}</div>
              <div class="fc-word">${formatArticleDe(curCard.de)}</div>
              <div class="fc-meta">Klicken zum Umdrehen (Leertaste)</div>
            </div>
            <div class="fc-face fc-face-back">
              <div class="fc-meta">${formatArticleDe(curCard.de)}</div>
              <div class="fc-en">${escapeHtml(curCard.en)}</div>
              <div class="fc-ex">„${escapeHtml(curCard.ex)}“ ${curCard.ex ? `<button type="button" class="audio-mini-btn" id="fcSpeakExBtn" title="Beispielsatz vorlesen">${svgIcon("volume", 13)} Satz</button>` : ""}</div>
            </div>
          </div>
        </div>
        <div class="fc-actions">
          <button type="button" class="btn-secondary" id="fcPrevBtn">${svgIcon("arrow-left", 14)} Zurück</button>
          <button type="button" class="btn-secondary" id="fcSpeakBtn">${svgIcon("volume", 14)} Anhören</button>
          <button type="button" class="btn-secondary" id="fcFlipBtn">${svgIcon("rotate", 14)} Umdrehen</button>
          <button type="button" class="btn-secondary" id="fcNextBtn">Weiter ${svgIcon("arrow-right", 14)}</button>
        </div>
        <div class="srs-row" aria-label="Lernfortschritt bewerten">
          <button type="button" class="srs-btn hard ${curBox === 1 ? "active" : ""}" data-srs-rate="1"><span class="srs-dot hard"></span> Schwer (Nochmal)</button>
          <button type="button" class="srs-btn mid ${curBox === 2 ? "active" : ""}" data-srs-rate="2"><span class="srs-dot mid"></span> Unsicher</button>
          <button type="button" class="srs-btn easy ${curBox === 3 ? "active" : ""}" data-srs-rate="3"><span class="srs-dot easy"></span> Leicht (Gewusst)</button>
        </div>`;
    } else if (isDict && dictCard) {
      const cueHint = dictCard.type === "noun" ? "Nomen (mit Artikel der/die/das)" : dictCard.type.toUpperCase();
      const inputCls = dictFeedback ? (dictFeedback.ok ? "is-right" : "is-wrong") : "";
      const targets = getVocabDictTargets(dictCard);
      trainerBodyHtml = `
        <div class="dict-card">
          <div class="fc-meta">Schreib- &amp; Artikeltest (${state.dictIndex + 1} / ${deck.length}) · Aufgabe ${escapeHtml(dictCard.aufgabe)} · ${escapeHtml(cueHint)}</div>
          <div class="dict-prompt">${escapeHtml(dictCard.en)}</div>
          <div style="display:flex;gap:8px;justify-content:center;flex-wrap:wrap;margin:8px 0;">
            <button type="button" class="btn-secondary" id="dictSpeakWordBtn">${svgIcon("volume", 14)} Wort anhören</button>
            ${dictCard.ex ? `<button type="button" class="btn-secondary" id="dictSpeakExBtn">${svgIcon("chat", 14)} Beispielsatz</button>` : ""}
          </div>
          <div class="umlaut-bar" style="justify-content:center;">
            ${["ä", "ö", "ü", "ß", "Ä", "Ö", "Ü"].map(ch => `<button type="button" class="umlaut-btn" data-dict-umlaut="${ch}">${ch}</button>`).join("")}
          </div>
          <div class="dict-input-row">
            <input type="text" id="dictAnswerInput" class="dict-input ${inputCls}" value="${escapeHtml(dictInputVal)}" placeholder="Deutsch eingeben (z. B. mit Artikel) ..." autocomplete="off" />
            <button type="button" class="btn-primary" id="dictCheckBtn">${svgIcon("check", 14)} Prüfen</button>
            <button type="button" class="btn-secondary" id="dictNextBtn">Weiter ${svgIcon("arrow-right", 14)}</button>
          </div>
          ${dictFeedback ? (
            dictFeedback.ok
              ? `<div class="task-feedback ok">✓ Richtig! — ${escapeHtml(targets[0])}${dictCard.ex ? ` · „${escapeHtml(dictCard.ex)}“` : ""}</div>`
              : `<div class="task-feedback partial">✗ Lösung: <strong>${escapeHtml(targets[0])}</strong></div>`
          ) : ""}
        </div>`;
    }

    el.innerHTML = `
      <div class="module-header">
        <div>
          <h1 class="h-with-ico">${svgIcon("cards", 20)} Kapitelwortschatz · Alle ${VOCAB_DATA.length} Wörter</h1>
          <p>${escapeHtml(CFG.vocabSub || `Offizielle Wortliste Kapitel ${CHAPTER_NR}`)} · ${knownCount} von ${VOCAB_DATA.length} gelernt · ${dueCount} noch offen</p>
        </div>
      </div>

      <div class="flashcard-wrap">
        <div class="fc-controls">
          <div style="display:flex;align-items:center;gap:10px;flex-wrap:wrap;">
            <strong>Trainer (${deck.length ? `${(isDict ? state.dictIndex : state.fcIndex) + 1} / ${deck.length}` : "0 / 0"})</strong>
            <div class="trainer-tabs">
              <button type="button" class="trainer-tab-btn ${!isDict ? "active" : ""}" data-trainer-tab="cards">${svgIcon("cards", 14)} Lernkarten</button>
              <button type="button" class="trainer-tab-btn ${isDict ? "active" : ""}" data-trainer-tab="dict">${svgIcon("pen", 14)} Schreib- &amp; Artikeltest</button>
            </div>
          </div>
          <div style="display:flex;gap:6px;flex-wrap:wrap;">
            ${hasThemas ? `
            <select class="ex-select" id="fcThemaSelect" style="min-width:185px;">
              <option value="ALL"${state.vocabThema === "ALL" ? " selected" : ""}>Alle Themen (${VOCAB_DATA.length})</option>
              ${themas.map(t => {
                const cnt = VOCAB_DATA.filter(w => w.thema === t).length;
                return `<option value="${escapeHtml(t)}"${state.vocabThema === t ? " selected" : ""}>${escapeHtml(t)} (${cnt})</option>`;
              }).join("")}
            </select>` : ""}
            <select class="ex-select" id="fcModeSelect" style="min-width:185px;">
              <option value="all"${state.fcMode === "all" ? " selected" : ""}>Alle (${VOCAB_DATA.length})</option>
              <option value="srs"${state.fcMode === "srs" ? " selected" : ""}>Schwierige &amp; fällige (${dueCount})</option>
              <option value="unknown"${state.fcMode === "unknown" ? " selected" : ""}>Nur noch nicht gewusst</option>
              <option value="noun"${state.fcMode === "noun" ? " selected" : ""}>Nur Nomen (Artikel)</option>
              <option value="verb"${state.fcMode === "verb" ? " selected" : ""}>Nur Verben</option>
            </select>
          </div>
        </div>
        ${trainerBodyHtml}
      </div>

      <div class="panel-card">
        <div class="vocab-toolbar">
          <input type="search" class="search-input" id="vocabSearchInput" placeholder="Wort auf Deutsch oder Englisch suchen ..." value="${escapeHtml(state.vocabSearch)}" />
          ${hasThemas ? `
          <select class="ex-select" id="vocabThemaSel" style="min-width:165px;">
            <option value="ALL"${state.vocabThema === "ALL" ? " selected" : ""}>Alle Themen</option>
            ${themas.map(t => `<option value="${escapeHtml(t)}"${state.vocabThema === t ? " selected" : ""}>${escapeHtml(t)}</option>`).join("")}
          </select>` : ""}
          <select class="ex-select" id="vocabAufgabeSel" style="min-width:130px;">
            ${aufgaben.map(a => `<option value="${escapeHtml(a)}"${state.vocabAufgabe === a ? " selected" : ""}>${a === "ALL" ? "Alle Aufgaben" : `Aufgabe ${a}`}</option>`).join("")}
          </select>
          <select class="ex-select" id="vocabTypeSel" style="min-width:130px;">
            <option value="ALL"${state.vocabType === "ALL" ? " selected" : ""}>Alle Wortarten</option>
            <option value="noun"${state.vocabType === "noun" ? " selected" : ""}>Nomen</option>
            <option value="verb"${state.vocabType === "verb" ? " selected" : ""}>Verben</option>
            <option value="adj"${state.vocabType === "adj" ? " selected" : ""}>Adjektive</option>
            <option value="other"${state.vocabType === "other" ? " selected" : ""}>Andere</option>
          </select>
          ${hasThemas ? `
          <div class="trainer-tabs" role="group" aria-label="Darstellung nach Thema oder Liste">
            <button type="button" class="trainer-tab-btn ${groupByThema ? "active" : ""}" data-vocab-group="thema">${svgIcon("layers", 13)} Nach Thema</button>
            <button type="button" class="trainer-tab-btn ${!groupByThema ? "active" : ""}" data-vocab-group="list">${svgIcon("list", 13)} Liste</button>
          </div>` : ""}
          <span style="font-size:12.5px;font-weight:700;color:var(--text-muted);font-variant-numeric:tabular-nums;">${filteredList.length} Treffer</span>
        </div>

        ${hasThemas ? `
        <div class="vocab-thema-pills" aria-label="Nach Thema filtern">
          <button type="button" class="vocab-thema-pill ${state.vocabThema === "ALL" ? "active" : ""}" data-vocab-thema="ALL">Alle <span class="pill-cnt">${VOCAB_DATA.length}</span></button>
          ${themas.map(t => {
            const cnt = VOCAB_DATA.filter(w => w.thema === t).length;
            return `<button type="button" class="vocab-thema-pill ${state.vocabThema === t ? "active" : ""}" data-vocab-thema="${escapeHtml(t)}">${escapeHtml(t)} <span class="pill-cnt">${cnt}</span></button>`;
          }).join("")}
        </div>` : ""}

        ${filteredList.length === 0 ? `<div class="note-box">Keine Wörter für diesen Filter gefunden.</div>` : (
          groupByThema ? `
          <div class="vocab-thema-groups">
            ${themas.map(t => {
              const wordsInGroup = filteredList.filter(w => w.thema === t);
              if (!wordsInGroup.length) return "";
              const knownInGroup = wordsInGroup.filter(w => state.knownWords[w.id]).length;
              return `
                <details class="vocab-thema-card" open>
                  <summary class="vocab-thema-head">
                    <span class="vocab-thema-title-wrap"><span class="vocab-thema-chevron">▶</span> ${escapeHtml(t)}</span>
                    <span class="vocab-thema-meta">
                      <span class="vocab-thema-stat">${knownInGroup} / ${wordsInGroup.length} gelernt</span>
                      <button type="button" class="audio-mini-btn" data-train-thema="${escapeHtml(t)}" title="Nur dieses Thema im Trainer üben">${svgIcon("cards", 13)} Üben</button>
                    </span>
                  </summary>
                  ${renderVocabTableHtml(wordsInGroup, false)}
                </details>`;
            }).join("")}
          </div>` : renderVocabTableHtml(filteredList, hasThemas)
        )}
      </div>`;

    el.querySelectorAll("[data-trainer-tab]").forEach(b => {
      b.addEventListener("click", () => {
        state.fcTrainerTab = b.getAttribute("data-trainer-tab");
        dictFeedback = null;
        dictInputVal = "";
        saveState();
        renderVocabView();
      });
    });

    const fcModeSel = document.getElementById("fcModeSelect");
    if (fcModeSel) fcModeSel.addEventListener("change", () => {
      state.fcMode = fcModeSel.value;
      state.fcIndex = 0;
      state.dictIndex = 0;
      state.fcFlipped = false;
      dictFeedback = null;
      dictInputVal = "";
      saveState();
      renderVocabView();
    });

    const toggleFcFlip = () => {
      state.fcFlipped = !state.fcFlipped;
      saveState();
      const cardEl = document.getElementById("fcCard3d");
      if (cardEl) cardEl.classList.toggle("is-flipped", state.fcFlipped);
      else renderVocabView();
    };

    const stage = document.getElementById("fcStage");
    if (stage) stage.addEventListener("click", (e) => {
      if (e.target.closest("#fcSpeakExBtn")) return;
      toggleFcFlip();
    });

    const prevBtn = document.getElementById("fcPrevBtn");
    const nextBtn = document.getElementById("fcNextBtn");
    const flipBtn = document.getElementById("fcFlipBtn");
    const spkBtn = document.getElementById("fcSpeakBtn");
    const spkExBtn = document.getElementById("fcSpeakExBtn");

    if (prevBtn && deck.length) prevBtn.addEventListener("click", () => {
      state.fcIndex = (state.fcIndex - 1 + deck.length) % deck.length;
      state.fcFlipped = false;
      saveState();
      renderVocabView();
    });
    if (nextBtn && deck.length) nextBtn.addEventListener("click", () => {
      state.fcIndex = (state.fcIndex + 1) % deck.length;
      state.fcFlipped = false;
      saveState();
      renderVocabView();
    });
    if (flipBtn && deck.length) flipBtn.addEventListener("click", toggleFcFlip);
    if (spkBtn && curCard) spkBtn.addEventListener("click", () => speakText(getVocabSpeakText(curCard), 0.95, spkBtn));
    if (spkExBtn && curCard && curCard.ex) spkExBtn.addEventListener("click", (e) => {
      e.stopPropagation();
      speakText(curCard.ex, 0.95, spkExBtn);
    });

    el.querySelectorAll("[data-srs-rate]").forEach(btn => {
      btn.addEventListener("click", () => {
        if (!curCard) return;
        const boxLvl = Number(btn.getAttribute("data-srs-rate"));
        setSrsRating(curCard.id, boxLvl);
        state.fcFlipped = false;
        const newDeck = getFlashcardDeck();
        if (newDeck.length) state.fcIndex = (state.fcIndex + 1) % newDeck.length;
        saveState();
        renderVocabView();
      });
    });

    const dictInp = document.getElementById("dictAnswerInput");
    const dictChk = document.getElementById("dictCheckBtn");
    const dictNxt = document.getElementById("dictNextBtn");
    const dictSW  = document.getElementById("dictSpeakWordBtn");
    const dictSEx = document.getElementById("dictSpeakExBtn");
    if (dictSW && dictCard) dictSW.addEventListener("click", () => speakText(getVocabSpeakText(dictCard), 0.95, dictSW));
    if (dictSEx && dictCard && dictCard.ex) dictSEx.addEventListener("click", () => speakText(dictCard.ex, 0.95, dictSEx));
    if (dictInp) {
      dictInp.addEventListener("input", () => { dictInputVal = dictInp.value; });
      dictInp.addEventListener("keydown", (e) => {
        if (e.key === "Enter" && dictChk) { e.preventDefault(); dictChk.click(); }
      });
    }
    el.querySelectorAll("[data-dict-umlaut]").forEach(ub => {
      ub.addEventListener("click", () => {
        if (!dictInp) return;
        const ch = ub.getAttribute("data-dict-umlaut");
        const st = dictInp.selectionStart ?? dictInp.value.length;
        const en = dictInp.selectionEnd ?? dictInp.value.length;
        dictInp.value = dictInp.value.slice(0, st) + ch + dictInp.value.slice(en);
        dictInputVal = dictInp.value;
        dictInp.focus();
        if (dictInp.setSelectionRange) dictInp.setSelectionRange(st + 1, st + 1);
      });
    });
    if (dictChk && dictCard) {
      dictChk.addEventListener("click", () => {
        const targets = getVocabDictTargets(dictCard);
        const ok = targets.some(t => matchesAnswer(dictInputVal, t));
        dictFeedback = { ok };
        if (ok) setSrsRating(dictCard.id, 3);
        else setSrsRating(dictCard.id, 1);
        renderVocabView();
      });
    }
    if (dictNxt && deck.length) {
      dictNxt.addEventListener("click", () => {
        state.dictIndex = (state.dictIndex + 1) % deck.length;
        dictFeedback = null;
        dictInputVal = "";
        saveState();
        renderVocabView();
      });
    }

    const searchInp = document.getElementById("vocabSearchInput");
    searchInp.addEventListener("input", () => {
      const pos = searchInp.selectionStart;
      state.vocabSearch = searchInp.value;
      saveState();
      renderVocabView();
      const rein = document.getElementById("vocabSearchInput");
      if (rein) { rein.focus(); if (pos !== null) rein.setSelectionRange(pos, pos); }
    });

    const setThemaFilter = (val) => {
      state.vocabThema = val || "ALL";
      state.fcIndex = 0;
      state.dictIndex = 0;
      state.fcFlipped = false;
      dictFeedback = null;
      dictInputVal = "";
      saveState();
      renderVocabView();
    };
    const fcThemaSel = document.getElementById("fcThemaSelect");
    if (fcThemaSel) fcThemaSel.addEventListener("change", (e) => setThemaFilter(e.target.value));
    const vThemaSel = document.getElementById("vocabThemaSel");
    if (vThemaSel) vThemaSel.addEventListener("change", (e) => setThemaFilter(e.target.value));
    el.querySelectorAll("[data-vocab-thema]").forEach(b => {
      b.addEventListener("click", () => setThemaFilter(b.getAttribute("data-vocab-thema")));
    });
    el.querySelectorAll("[data-vocab-group]").forEach(b => {
      b.addEventListener("click", () => {
        state.vocabGroupByThema = b.getAttribute("data-vocab-group") === "thema";
        saveState();
        renderVocabView();
      });
    });
    el.querySelectorAll("[data-train-thema]").forEach(b => {
      b.addEventListener("click", (e) => {
        e.preventDefault();
        e.stopPropagation();
        setThemaFilter(b.getAttribute("data-train-thema"));
        const fcWrap = el.querySelector(".flashcard-wrap");
        if (fcWrap) fcWrap.scrollIntoView({ behavior: "smooth", block: "start" });
      });
    });

    document.getElementById("vocabAufgabeSel").addEventListener("change", (e) => {
      state.vocabAufgabe = e.target.value;
      saveState();
      renderVocabView();
    });
    document.getElementById("vocabTypeSel").addEventListener("change", (e) => {
      state.vocabType = e.target.value;
      saveState();
      renderVocabView();
    });

    el.querySelectorAll("[data-speak-word]").forEach(b => {
      b.addEventListener("click", () => speakText(b.getAttribute("data-speak-word"), 0.95, b));
    });
    el.querySelectorAll("[data-toggle-known]").forEach(b => {
      b.addEventListener("click", () => {
        const wid = b.getAttribute("data-toggle-known");
        if (state.knownWords[wid]) { delete state.knownWords[wid]; setSrsRating(wid, 1); }
        else setSrsRating(wid, 3);
        renderVocabView();
      });
    });
  }
  // View Switcher & Theme & Focus Mode & Modals
  function switchView(viewName) {
    state.view = viewName;
    saveState();
    document.querySelectorAll("[data-view]").forEach(b => {
      b.classList.toggle("active", b.getAttribute("data-view") === viewName);
    });
    const railBookSec = document.getElementById("railBookSection");
    if (railBookSec) railBookSec.classList.toggle("hidden", viewName !== "book");

    const bc = document.getElementById("workspaceBreadcrumb");
    if (bc) {
      const labels = {
        book: "Buch & Übungen",
        media: "Mediathek",
        kk: "Kurz & Klar",
        vocab: `Wortschatz (${VOCAB_DATA.length})`
      };
      bc.textContent = `Kapitel ${CHAPTER_NR} · ${labels[viewName] || "Buch"}`;
    }

    ["book", "media", "kk", "vocab"].forEach(v => {
      const sec = document.getElementById(`view-${v}`);
      if (sec) sec.classList.toggle("hidden", v !== viewName);
    });
    if (viewName === "book") renderBookView();
    if (viewName === "media") renderMediaView();
    if (viewName === "kk") renderKKView();
    if (viewName === "vocab") renderVocabView();

    const sb = document.getElementById("bookSidebar");
    const rb = document.getElementById("railBackdrop");
    if (sb) sb.classList.remove("mobile-open");
    if (rb) rb.classList.remove("open");
  }

  function applyTheme() {
    const isDark = state.theme === "dark";
    document.documentElement.setAttribute("data-theme", isDark ? "dark" : "light");
    const tBtn = document.getElementById("themeToggleBtn");
    if (tBtn) tBtn.innerHTML = svgIcon(isDark ? "sun" : "moon", 16);
  }

  function applyFocusMode() {
    const isFocus = Boolean(state.focusMode);
    document.body.classList.toggle("focus-mode", isFocus);
    const fBtn = document.getElementById("focusToggleBtn");
    if (fBtn) {
      fBtn.classList.toggle("active", isFocus);
      fBtn.setAttribute("aria-pressed", isFocus ? "true" : "false");
    }
  }

  function hydrateShellIcons() {
    const iconMap = {
      backLinkIcon: ["arrow-left", 14],
      searchLeadIcon: ["search", 15],
      pickerListIcon: ["list", 14],
      examBtnIcon: ["exam", 15],
      mobileSidebarBtn: ["menu", 17],
      focusToggleBtn: ["focus", 16],
      settingsBtn: ["settings", 16],
      drawerCloseBtn: ["x", 16],
      closeSettingsBtn: ["x", 16],
      railCloseBtn: ["x", 16],
      navIcoBook: ["book", 16],
      navIcoMedia: ["headphones", 16],
      navIcoKk: ["layers", 16],
      navIcoVocab: ["cards", 16],
      flagFilterIco: ["flag-solid", 14],
      hwFilterIco: ["bookmark-solid", 14],
      refIcoGrammar: ["sliders", 14],
      refIcoRedemittel: ["chat", 14],
      refIcoCanDo: ["check-circle", 14]
    };
    Object.entries(iconMap).forEach(([id, [ico, sz]]) => {
      const el = document.getElementById(id);
      if (el) el.innerHTML = svgIcon(ico, sz);
    });
  }

  function initGlobalEvents() {
    document.querySelectorAll("[data-view]").forEach(btn => {
      btn.addEventListener("click", () => switchView(btn.getAttribute("data-view")));
    });

    document.querySelectorAll("[data-source-filter]").forEach(btn => {
      btn.addEventListener("click", () => {
        state.sourceFilter = btn.getAttribute("data-source-filter");
        saveState();
        renderBookView();
      });
    });

    document.getElementById("modNavList").addEventListener("click", (e) => {
      const btn = e.target.closest("[data-select-mod]");
      if (!btn) return;
      state.listFilter = "ALL";
      state.activeMod = btn.getAttribute("data-select-mod");
      saveState();
      renderBookView();
      document.getElementById("bookSidebar").classList.remove("mobile-open");
    });

    const flagFilterBtn = document.getElementById("flagFilterBtn");
    if (flagFilterBtn) {
      flagFilterBtn.addEventListener("click", () => {
        state.listFilter = state.listFilter === "FLAG" ? "ALL" : "FLAG";
        saveState();
        renderBookView();
      });
    }
    const hwFilterBtn = document.getElementById("hwFilterBtn");
    if (hwFilterBtn) {
      hwFilterBtn.addEventListener("click", () => {
        state.listFilter = state.listFilter === "HW" ? "ALL" : "HW";
        saveState();
        renderBookView();
      });
    }

    // Quick-Jump Exercise Picker & Search
    const searchInput = document.getElementById("taskQuickSearch");
    const pickerBtn = document.getElementById("pickerToggleBtn");
    const searchDrop = document.getElementById("taskSearchDropdown");
    let pickerFilter = "ALL"; // "ALL" | "KB" | "ÜB" | "FLAG" | "HW"

    function normSearch(s) {
      return String(s || "")
        .toLowerCase()
        .replace(/ü/g, "u").replace(/ä/g, "a").replace(/ö/g, "o").replace(/ß/g, "ss")
        .replace(/[\u2013\u2014–—·]/g, " ")
        .trim();
    }

    function taskMatchesPicker(t, q, qCompact) {
      if (pickerFilter === "KB" && t.source !== "KB") return false;
      if (pickerFilter === "ÜB" && t.source !== "ÜB") return false;
      if (pickerFilter === "FLAG" && !(state.flagged && state.flagged[t.id])) return false;
      if (pickerFilter === "HW" && !(state.homework && state.homework[t.id])) return false;
      if (!q) return true;
      const hay = normSearch(`${t.source} ${t.badge} ${t.title} ${t.instruction} ${t.id} ${t.solutionText || ""}`);
      const hayCompact = normSearch(`${t.source}${t.badge}${t.id}`).replace(/\s+/g, "");
      return hay.includes(q) || hayCompact.includes(qCompact);
    }

    function getPickerHits(rawQuery) {
      const q = normSearch(rawQuery);
      const qCompact = q.replace(/\s+/g, "");
      const hits = [];
      for (const m of MODULES) {
        for (const t of m.tasks) {
          if (taskMatchesPicker(t, q, qCompact)) hits.push({ task: t, mod: m });
        }
      }
      return hits;
    }

    function closePicker() {
      if (searchDrop) searchDrop.classList.add("hidden");
      if (pickerBtn) pickerBtn.classList.remove("open");
    }

    function openPicker() {
      renderSearchResults(searchInput ? searchInput.value : "");
      if (pickerBtn) pickerBtn.classList.add("open");
    }

    function jumpToTask(taskId) {
      let targetMod = null;
      let targetTask = null;
      for (const m of MODULES) {
        const found = m.tasks.find(t => t.id === taskId);
        if (found) { targetMod = m; targetTask = found; break; }
      }
      if (!targetMod || !targetTask) return;

      if (state.sourceFilter !== "ALL" && state.sourceFilter !== targetTask.source) {
        state.sourceFilter = "ALL";
      }
      state.listFilter = "ALL";
      state.activeMod = targetMod.id;
      saveState();
      switchView("book");
      closePicker();

      setTimeout(() => {
        const card = document.getElementById(`task-${targetTask.id}`);
        if (card) {
          card.scrollIntoView({ behavior: "smooth", block: "center" });
          card.classList.remove("jump-highlight");
          void card.offsetWidth;
          card.classList.add("jump-highlight");
          setTimeout(() => card.classList.remove("jump-highlight"), 2800);
        }
      }, 40);
    }

    function renderSearchResults(rawQuery = "") {
      if (!searchDrop) return;
      const q = normSearch(rawQuery);
      const qCompact = q.replace(/\s+/g, "");
      const allCount = getAllTasks().length;
      const flagCount = getAllTasks().filter(t => state.flagged && state.flagged[t.id]).length;
      const hwCount = getAllTasks().filter(t => state.homework && state.homework[t.id]).length;

      const filterBarHtml = `
        <div class="qs-filter-bar">
          <button type="button" class="qs-filter-pill ${pickerFilter === "ALL" ? "active" : ""}" data-qs-filter="ALL">Alle (${allCount})</button>
          <button type="button" class="qs-filter-pill ${pickerFilter === "KB" ? "active" : ""}" data-qs-filter="KB">Kursbuch</button>
          <button type="button" class="qs-filter-pill ${pickerFilter === "ÜB" ? "active" : ""}" data-qs-filter="ÜB">Übungsbuch</button>
          <button type="button" class="qs-filter-pill ${pickerFilter === "FLAG" ? "active" : ""}" data-qs-filter="FLAG">${svgIcon("flag-solid", 11)} Flag (${flagCount})</button>
          <button type="button" class="qs-filter-pill ${pickerFilter === "HW" ? "active" : ""}" data-qs-filter="HW">${svgIcon("bookmark-solid", 11)} HA (${hwCount})</button>
        </div>`;

      const groupsHtml = MODULES.map(m => {
        const matched = m.tasks.filter(t => taskMatchesPicker(t, q, qCompact));
        if (!matched.length) return "";
        const itemsHtml = matched.map(t => {
          const fl = state.flagged && state.flagged[t.id] ? ` ${svgIcon("flag-solid", 10)}` : "";
          const hw = state.homework && state.homework[t.id] ? ` ${svgIcon("bookmark-solid", 10)}` : "";
          const sv = state.checked && state.checked[t.id] && state.checked[t.id].solved ? ` ${svgIcon("check", 11)}` : "";
          return `
            <button type="button" class="qs-item" data-jump-task="${escapeHtml(t.id)}">
              <div class="qs-top">
                <span class="source-pill ${t.source === "KB" ? "source-kb" : "source-ub"}">${escapeHtml(t.source)}</span>
                <span class="h-with-ico">${escapeHtml(t.badge)}${fl}${hw}${sv}</span>
              </div>
              <div class="qs-title">${escapeHtml(t.title)}</div>
            </button>`;
        }).join("");
        return `
          <div class="qs-mod-group">
            <div class="qs-mod-title">${escapeHtml(m.short)}</div>
            <div class="qs-chip-grid">${itemsHtml}</div>
          </div>`;
      }).join("");

      searchDrop.innerHTML = `
        ${filterBarHtml}
        <div class="qs-body">
          ${groupsHtml || `<div class="qs-empty">Keine Übung gefunden. Filter oben oder Suchbegriff anpassen.</div>`}
        </div>`;
      searchDrop.classList.remove("hidden");
    }

    if (searchInput && searchDrop) {
      searchInput.addEventListener("input", () => openPicker());
      searchInput.addEventListener("focus", () => openPicker());
      if (pickerBtn) {
        pickerBtn.addEventListener("click", () => {
          if (searchDrop.classList.contains("hidden")) openPicker();
          else closePicker();
        });
      }
      searchInput.addEventListener("keydown", (e) => {
        if (e.key === "Enter") {
          const hits = getPickerHits(searchInput.value);
          if (hits.length) {
            e.preventDefault();
            jumpToTask(hits[0].task.id);
          }
        } else if (e.key === "Escape") {
          closePicker();
          searchInput.blur();
        }
      });
      searchDrop.addEventListener("click", (e) => {
        const fBtn = e.target.closest("[data-qs-filter]");
        if (fBtn) {
          pickerFilter = fBtn.getAttribute("data-qs-filter");
          renderSearchResults(searchInput.value);
          return;
        }
        const item = e.target.closest("[data-jump-task]");
        if (item) jumpToTask(item.getAttribute("data-jump-task"));
      });
      document.addEventListener("click", (e) => {
        if (!e.target.closest(".quick-search-wrap")) closePicker();
      });
    }

    // Global image lightbox zoom
    const lb = document.getElementById("imgLightbox");
    const lbImg = document.getElementById("lightboxImg");
    const lbCap = document.getElementById("lightboxCap");
    document.body.addEventListener("click", (e) => {
      const img = e.target.closest("img.zoomable-img");
      if (img && lb && lbImg) {
        lbImg.src = img.src;
        const fig = img.closest("figure");
        const cap = fig && fig.querySelector("figcaption") ? fig.querySelector("figcaption").textContent : (img.alt || "");
        if (lbCap) lbCap.textContent = cap;
        lb.classList.add("open");
        lb.setAttribute("aria-hidden", "false");
      }
    });
    if (lb) {
      lb.addEventListener("click", () => {
        lb.classList.remove("open");
        lb.setAttribute("aria-hidden", "true");
      });
    }

    document.querySelectorAll(".quick-refs [data-open-drawer]").forEach(btn => {
      btn.addEventListener("click", () => openDrawer(btn.getAttribute("data-open-drawer")));
    });
    document.querySelectorAll("[data-jump-view]").forEach(btn => {
      btn.addEventListener("click", () => switchView(btn.getAttribute("data-jump-view")));
    });

    const examModeBtn = document.getElementById("examModeBtn");
    if (examModeBtn) {
      examModeBtn.classList.toggle("active", Boolean(state.examMode));
      examModeBtn.addEventListener("click", () => {
        state.examMode = !state.examMode;
        examSummaryMsg = "";
        examModeBtn.classList.toggle("active", state.examMode);
        saveState();
        renderBookView();
      });
    }

    document.getElementById("themeToggleBtn").addEventListener("click", () => {
      state.theme = state.theme === "dark" ? "light" : "dark";
      saveState();
      applyTheme();
    });

    const focusBtn = document.getElementById("focusToggleBtn");
    if (focusBtn) {
      focusBtn.addEventListener("click", () => {
        state.focusMode = !state.focusMode;
        saveState();
        applyFocusMode();
      });
    }

    const railEl = document.getElementById("bookSidebar");
    const railBackdrop = document.getElementById("railBackdrop");
    const closeRailMobile = () => {
      if (railEl) railEl.classList.remove("mobile-open");
      if (railBackdrop) railBackdrop.classList.remove("open");
    };
    document.getElementById("mobileSidebarBtn").addEventListener("click", () => {
      if (railEl) {
        const openNow = railEl.classList.toggle("mobile-open");
        if (railBackdrop) railBackdrop.classList.toggle("open", openNow);
      }
    });
    const railCloseBtn = document.getElementById("railCloseBtn");
    if (railCloseBtn) railCloseBtn.addEventListener("click", closeRailMobile);
    if (railBackdrop) railBackdrop.addEventListener("click", closeRailMobile);

    document.getElementById("drawerCloseBtn").addEventListener("click", closeDrawer);
    drawerBackdrop.addEventListener("click", closeDrawer);

    const modal = document.getElementById("settingsModal");
    document.getElementById("settingsBtn").addEventListener("click", () => modal.classList.add("open"));
    document.getElementById("closeSettingsBtn").addEventListener("click", () => modal.classList.remove("open"));
    modal.addEventListener("click", (e) => { if (e.target === modal) modal.classList.remove("open"); });

    document.getElementById("exportJsonBtn").addEventListener("click", () => {
      const blob = new Blob([JSON.stringify(state, null, 2)], { type: "application/json" });
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = CFG.backupName || `netzwerk_neu_a2_kapitel${CHAPTER_NR}_backup.json`;
      document.body.appendChild(a);
      a.click();
      a.remove();
      setTimeout(() => URL.revokeObjectURL(url), 1000);
    });

    document.getElementById("importJsonInput").addEventListener("change", (e) => {
      const file = e.target.files && e.target.files[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = () => {
        try {
          const imported = JSON.parse(String(reader.result || "{}"));
          state = { ...defaultState(), ...imported };
          saveState();
          applyTheme();
          switchView(state.view || "book");
          modal.classList.remove("open");
        } catch {
          alert("Ungültige Backup-Datei.");
        }
      };
      reader.readAsText(file);
    });

    document.getElementById("resetProgressBtn").addEventListener("click", () => {
      if (confirm(`Möchten Sie wirklich den gesamten Lernstand von Kapitel ${CHAPTER_NR} zurücksetzen?`)) {
        state = defaultState();
        saveState();
        applyTheme();
        switchView("book");
        modal.classList.remove("open");
      }
    });

    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") {
        closeDrawer();
        modal.classList.remove("open");
        const lbEl = document.getElementById("imgLightbox");
        if (lbEl) {
          lbEl.classList.remove("open");
          lbEl.setAttribute("aria-hidden", "true");
        }
        closePicker();
      }
      if ((e.key === "/" || (e.ctrlKey && e.key.toLowerCase() === "k")) &&
          !["INPUT", "TEXTAREA", "SELECT"].includes(document.activeElement.tagName)) {
        const sEl = document.getElementById("taskQuickSearch");
        if (sEl) {
          e.preventDefault();
          sEl.focus();
          sEl.select();
        }
      }
      if (state.view === "vocab" && document.activeElement.tagName !== "INPUT" && document.activeElement.tagName !== "SELECT") {
        const deck = getFlashcardDeck();
        if (!deck.length) return;
        if (e.code === "Space") {
          e.preventDefault();
          state.fcFlipped = !state.fcFlipped;
          saveState();
          const cardEl = document.getElementById("fcCard3d");
          if (cardEl) cardEl.classList.toggle("is-flipped", state.fcFlipped);
          else renderVocabView();
        } else if (e.key === "ArrowRight") {
          state.fcIndex = (state.fcIndex + 1) % deck.length;
          state.fcFlipped = false;
          saveState();
          renderVocabView();
        } else if (e.key === "ArrowLeft") {
          state.fcIndex = (state.fcIndex - 1 + deck.length) % deck.length;
          state.fcFlipped = false;
          saveState();
          renderVocabView();
        }
      }
    });
  }

  function handleDeepLink() {
    if (window.location.hash === "#view=kk") { switchView("kk"); return; }
    if (window.location.hash === "#view=vocab") { switchView("vocab"); return; }
    if (window.location.hash === "#view=media") { switchView("media"); return; }
    let targetId = "";
    try {
      const sp = new URLSearchParams(window.location.search);
      targetId = sp.get("task") || "";
    } catch { /* noop */ }
    if (!targetId && window.location.hash && window.location.hash.startsWith("#task-")) {
      targetId = window.location.hash.slice(6);
    }
    if (!targetId) return;
    let targetMod = null;
    for (const m of MODULES) {
      if (m.tasks.some(t => t.id === targetId)) { targetMod = m; break; }
    }
    if (!targetMod) return;
    state.sourceFilter = "ALL";
    state.listFilter = "ALL";
    state.activeMod = targetMod.id;
    state.view = "book";
    saveState();
    switchView("book");
    setTimeout(() => {
      const card = document.getElementById(`task-${targetId}`);
      if (card) {
        card.scrollIntoView({ behavior: "smooth", block: "center" });
        card.classList.add("jump-highlight");
        setTimeout(() => card.classList.remove("jump-highlight"), 2800);
      }
    }, 80);
  }

  // Boot
  try { localStorage.setItem("netzwerk_last_chapter", String(CHAPTER_NR)); } catch { /* noop */ }
  try {
    const tParam = new URLSearchParams(window.location.search).get("theme");
    if (tParam === "dark" || tParam === "light") state.theme = tParam;
  } catch { /* noop */ }
  hydrateShellIcons();
  applyTheme();
  applyFocusMode();
  initGlobalEvents();
  updateTopProgress();
  switchView(state.view || "book");
  handleDeepLink();
  if (window.NetzwerkCloud && typeof window.NetzwerkCloud.init === "function") {
    window.NetzwerkCloud.init({
      triggerSelector: "#cloudAuthBtn",
      onRemoteApplied: reloadStateFromStorage
    });
  }
})();
