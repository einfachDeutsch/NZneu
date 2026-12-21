/* ==========================================================================
   BookStudioAddons — Vocab Trainer, Progress Dashboard, Bookmarks & Lists,
   General Media Hub, Floating Video Player Dock & Offline Helpers
   ========================================================================== */
(() => {
  "use strict";

  // Per-chapter keys: the chapter number comes from the chapter data file (BOOK_CHAPTER_DATA)
  const CHAPTER_DATA = window.BOOK_CHAPTER_DATA || window.KAP4_BOOK_DATA || { config: { nr: 4 } };
  const NR = CHAPTER_DATA.config.nr;
  const unitLabel = CHAPTER_DATA.config.unitLabel || `Kapitel ${NR}`;
  const KAP = "kap" + NR;
  const LISTS_KEY = `netzwerk_v2_lists_${KAP}`;
  const EXTRA_KEY = `netzwerk_v2_extra_${KAP}`;
  const chapterMedia = () => (host && host.DATA.extraMedia) || CHAPTER_DATA.extraMedia || {};
  const picDeck = () => chapterMedia().pictureDeck || chapterMedia().kb1cPictureDeck || [];
  const oppDeck = () => chapterMedia().oppositeDeck || chapterMedia().ub12aGegenteilDeck || [];
  const picInfo = () => chapterMedia().pictureDeckInfo || {};
  const oppInfo = () => chapterMedia().oppositeDeckInfo || {};
  // Further Klett "Wortschatz üben" decks (any number per chapter); each opens as tab "deck:<id>"
  const klettDecks = () => chapterMedia().klettDecks || [];
  const findKlettDeck = (tab) => (tab && tab.startsWith("deck:")) ? klettDecks().find(d => d.id === tab.slice(5)) || null : null;
  // The deck shown by the picture-card player: a "deck:<id>" tab or the classic KB 1c picture deck
  const activePicDeck = (tab) => {
    const kd = findKlettDeck(tab);
    if (kd) return { cards: kd.cards || [], info: kd };
    return { cards: picDeck(), info: { ...picInfo(), allangoUrl: chapterMedia().wortschatzModules?.[0]?.allangoUrl } };
  };
  let host = null;
  let listStore = loadListStore();
  let extraStore = loadExtraStore();
  let toastTimer = 0;

  // Vocab modal state
  let vocabState = {
    open: false,
    tab: "cards", // "cards" | "quiz" | "artikel" | "write" | "kb1c_pics" | "ub12a_opp"
    words: [],
    allPageWords: [],
    scopeLabel: "",
    onlyUnknown: false,
    idx: 0,
    flipped: false,
    quizQuestions: [],
    quizIdx: 0,
    quizScore: 0,
    quizAnswered: null,
    artPool: [],
    artIdx: 0,
    artScore: 0,
    artPick: null,
    writePool: [],
    writeIdx: 0,
    writeScore: 0,
    writeInput: "",
    writeStatus: null,
    picIdx: 0,
    picFlipped: false,
    oppIdx: 0,
    oppFlipped: false,
    showAr: false
  };

  // General Media Hub state
  let genState = {
    open: false,
    tab: "online", // "online" | "zusatz" | "transcripts" | "solutions" | "glossary" | "kurssprache" | "dach"
    subFilter: "ALL",
    query: "",
    selectedPin: "kiel",
    activeOnlineId: "ou_1",
    ytLoaded: false,
    showAr: false
  };

  // Video Dock state
  let vidState = {
    open: false,
    minimized: false,
    maximized: false,
    activeId: "vid_9",
    playing: false,
    rate: 1,
    muted: false,
    lineIdx: 0,
    lastLineIdx: -1,
    lineTimer: 0,
    customUrls: {},
    pendingStart: null,
    showTranscript: true,
    hasVideoFile: false
  };

  function getSceneVideoSrc(scene) {
    if (!scene) return "";
    return vidState.customUrls[scene.id] || scene.src || "";
  }

  function loadListStore() {
    const def = () => ({
      bookmarks: [],
      lists: [
        { id: "exam", name: "Prüfungsvorbereitung", items: [] },
        { id: "hard", name: "Schwierige Übungen", items: [] }
      ]
    });
    try {
      const raw = localStorage.getItem(LISTS_KEY);
      if (!raw) return def();
      const p = JSON.parse(raw);
      return {
        bookmarks: Array.isArray(p.bookmarks) ? p.bookmarks : [],
        lists: Array.isArray(p.lists) && p.lists.length ? p.lists : def().lists
      };
    } catch { return def(); }
  }

  function saveListStore() {
    try {
      listStore._updatedAt = Date.now();
      localStorage.setItem(LISTS_KEY, JSON.stringify(listStore));
      if (window.NetzwerkCloud && typeof window.NetzwerkCloud.notifyLocalSave === "function") {
        window.NetzwerkCloud.notifyLocalSave();
      }
    } catch { /* ignore */ }
  }

  function loadExtraStore() {
    const def = () => ({ onlineAns: {}, onlineChecked: {}, onlineSol: {}, verlagsNotes: "" });
    try {
      const raw = localStorage.getItem(EXTRA_KEY);
      if (!raw) return def();
      const p = JSON.parse(raw);
      return {
        onlineAns: (p.onlineAns && typeof p.onlineAns === "object") ? p.onlineAns : {},
        onlineChecked: (p.onlineChecked && typeof p.onlineChecked === "object") ? p.onlineChecked : {},
        onlineSol: (p.onlineSol && typeof p.onlineSol === "object") ? p.onlineSol : {},
        verlagsNotes: typeof p.verlagsNotes === "string" ? p.verlagsNotes : ""
      };
    } catch { return def(); }
  }

  function saveExtraStore() {
    try {
      extraStore._updatedAt = Date.now();
      localStorage.setItem(EXTRA_KEY, JSON.stringify(extraStore));
      if (window.NetzwerkCloud && typeof window.NetzwerkCloud.notifyLocalSave === "function") {
        window.NetzwerkCloud.notifyLocalSave();
      }
    } catch { /* ignore */ }
  }

  function normOu(s) {
    return String(s || "").trim().replace(/[.!?]+$/g, "").replace(/\s+/g, " ").toLowerCase();
  }

  function evaluateOnlineExercise(ex) {
    const ansMap = extraStore.onlineAns[ex.id] || {};
    let targets = [];
    if (ex.type === "order") {
      targets = ex.items.map((it, i) => {
        const u = normOu(ansMap[i] || "");
        const candidates = [it.ans, ...(it.alt || [])].map(normOu);
        return { filled: Boolean(u), ok: candidates.includes(u) };
      });
    } else if (ex.type === "wordbank") {
      targets = ex.answers.map((ans, i) => {
        const u = normOu(ansMap[i] || "");
        return { filled: Boolean(u), ok: [].concat(ans).map(normOu).includes(u) };
      });
    } else {
      targets = ex.items.map((it, i) => {
        const u = normOu(ansMap[i] || "");
        return { filled: Boolean(u), ok: u === normOu(it.ans) };
      });
    }
    const right = targets.filter(r => r.ok).length;
    const total = targets.length;
    return { right, total, solved: total > 0 && right === total, perItem: targets };
  }

  function getExtraStats() {
    const list = host?.DATA?.onlineExercises || [];
    const solved = list.filter(ex => extraStore.onlineChecked[ex.id]?.solved).length;
    return { solved, total: list.length };
  }

  function esc(str) {
    return host ? host.escapeHtml(str) : String(str || "").replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
  }

  function showToast(msg) {
    const el = document.getElementById("alToast");
    if (!el) return;
    el.textContent = msg;
    el.classList.remove("hidden");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.classList.add("hidden"), 2800);
  }

  /* ========================================================================
     GROUP 1A: Page-Linked Vocabulary Trainer (Flashcards + Quick Quiz)
     ======================================================================== */
  function getFilteredVocabWords() {
    const st = host.getState();
    const base = vocabState.words.length ? vocabState.words : host.DATA.vocabData;
    if (!vocabState.onlyUnknown) return base;
    const rem = base.filter(w => !st.knownWords[w.id]);
    return rem.length ? rem : base;
  }

  function buildQuizRound(pool) {
    const all = host.DATA.vocabData;
    const src = (pool.length ? pool : all).slice();
    for (let i = src.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [src[i], src[j]] = [src[j], src[i]];
    }
    const chosen = src.slice(0, Math.min(10, src.length));
    return chosen.map(w => {
      const distractors = all.filter(x => x.id !== w.id).sort(() => Math.random() - 0.5).slice(0, 3);
      const opts = [w, ...distractors].sort(() => Math.random() - 0.5);
      return { word: w, options: opts.map(o => ({ id: o.id, en: o.en, ar: o.ar || "" })) };
    });
  }

  function parseNounEntry(w) {
    if (!w || w.type !== "noun") return null;
    const m = String(w.de || "").match(/^(der|die|das)\s+(.+)$/i);
    if (!m) return null;
    const article = m[1].toLowerCase();
    const lemma = m[2].replace(/\s*\(Sg\.\)/i, "").split(",")[0].trim();
    return { word: w, article, lemma };
  }

  function buildArtikelRound(pool) {
    const all = host?.DATA?.vocabData || [];
    const scopedNouns = (pool || []).map(parseNounEntry).filter(Boolean);
    const nouns = scopedNouns.length ? scopedNouns : all.map(parseNounEntry).filter(Boolean);
    for (let i = nouns.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [nouns[i], nouns[j]] = [nouns[j], nouns[i]];
    }
    return nouns.slice(0, Math.min(12, nouns.length));
  }

  function extractWriteTarget(w) {
    let base = String(w.de || "").split(",")[0].split("(")[0].replace(/\|/g, "").trim();
    base = base.replace(/[!?.…]+$/g, "").trim();
    const noArt = base.replace(/^(der|die|das)\s+/i, "").trim();
    return { full: base, bare: noArt || base };
  }

  function buildWriteRound(pool) {
    const all = host?.DATA?.vocabData || [];
    const src = (pool && pool.length ? pool : all).filter(w => {
      const t = extractWriteTarget(w);
      return t.bare && t.bare.length >= 2 && !t.bare.includes("…") && !t.bare.includes("-");
    });
    const copy = src.slice();
    for (let i = copy.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [copy[i], copy[j]] = [copy[j], copy[i]];
    }
    return copy.slice(0, Math.min(10, copy.length)).map(w => ({ word: w, target: extractWriteTarget(w) }));
  }

  function resetVocabModes(list) {
    vocabState.idx = 0;
    vocabState.flipped = false;
    vocabState.quizQuestions = buildQuizRound(list);
    vocabState.quizIdx = 0;
    vocabState.quizScore = 0;
    vocabState.quizAnswered = null;
    vocabState.artPool = buildArtikelRound(list);
    vocabState.artIdx = 0;
    vocabState.artScore = 0;
    vocabState.artPick = null;
    vocabState.writePool = buildWriteRound(list);
    vocabState.writeIdx = 0;
    vocabState.writeScore = 0;
    vocabState.writeInput = "";
    vocabState.writeStatus = null;
  }

  function openVocabModal(words, scopeLabel, initialTab) {
    const all = host.DATA.vocabData || [];
    const list = (Array.isArray(words) && words.length) ? words : all;
    vocabState.open = true;
    vocabState.allPageWords = list;
    vocabState.words = list;
    vocabState.scopeLabel = scopeLabel || `${unitLabel} (${all.length} Wörter)`;
    vocabState.onlyUnknown = false;
    vocabState.picIdx = 0;
    vocabState.picFlipped = false;
    vocabState.oppIdx = 0;
    vocabState.oppFlipped = false;
    vocabState.showAr = false;
    resetVocabModes(list);
    if (initialTab) vocabState.tab = initialTab;
    renderVocabModal();
  }

  function openVocabTab(tabName) {
    const all = host.DATA.vocabData || [];
    const kd = findKlettDeck(tabName);
    const lbl = kd
      ? `Klett Wortschatz üben · ${kd.ref || ""} (${(kd.cards || []).length} Karten)`
      : tabName === "kb1c_pics"
      ? `Klett Wortschatz üben · ${picInfo().ref || ""} (${picDeck().length} Bildkarten)`
      : (tabName === "ub12a_opp" ? `Klett Wortschatz üben · ${oppInfo().ref || ""} (${oppDeck().length} Gegenteil-Karten)` : `${unitLabel} (${all.length} Wörter)`);
    openVocabModal(all, lbl, tabName);
  }

  function renderVocabModal() {
    const modal = document.getElementById("alVocabModal");
    if (!modal || !host) return;
    if (!vocabState.open) {
      modal.classList.add("hidden");
      return;
    }
    modal.classList.remove("hidden");
    const st = host.getState();
    const list = getFilteredVocabWords();
    if (vocabState.idx >= list.length) vocabState.idx = 0;
    const totalPool = vocabState.words.length || host.DATA.vocabData.length;
    const masteredCnt = vocabState.words.filter(w => st.knownWords[w.id]).length;
    const isFullChapter = vocabState.words.length >= host.DATA.vocabData.length;
    const showAr = vocabState.showAr || Boolean(host.isArabicShown?.());

    let bodyHtml = "";
    if (vocabState.tab === "cards") {
      const w = list[vocabState.idx];
      const known = Boolean(w && st.knownWords[w.id]);
      bodyHtml = w ? `
        <div class="al-voc-bar">
          <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;">
            <span class="al-voc-stat">Karte ${vocabState.idx + 1} / ${list.length}</span>
            <span class="al-voc-stat is-ok">Beherrscht: ${masteredCnt} / ${totalPool}</span>
          </div>
          <label class="al-radio-lbl" style="font-size:12px;">
            <input type="checkbox" id="alVocOnlyUnknown" ${vocabState.onlyUnknown ? "checked" : ""}> Nur unbekannte
          </label>
        </div>

        <div class="al-fc-card ${vocabState.flipped ? "is-flipped" : ""} ${known ? "is-known" : ""}" id="alFcCard" tabindex="0" role="button" aria-label="Karteikarte umdrehen">
          <div class="al-fc-meta">
            <span class="bk-src-tag kb">${esc(w.thema)}</span>
            <span style="font-size:11px;font-weight:700;color:var(--shell-muted);">Aufg. ${esc(w.aufgabe)} · ${esc(w.type)}</span>
          </div>
          ${!vocabState.flipped ? `
            <div class="al-fc-main">
              <div class="al-fc-de">${esc(w.de)}</div>
              <button type="button" class="al-ad-btn" data-voc-speak="${esc(w.speak || w.de)}">🔊 Anhören</button>
              <div class="al-fc-tip">Klicken oder Leertaste zum Umdrehen</div>
            </div>
          ` : `
            <div class="al-fc-main">
              <div class="al-fc-de" style="font-size:20px;color:var(--al-teal);">${esc(w.en)}</div>
              ${showAr && w.ar ? `<div class="al-voc-ar" dir="rtl">${esc(w.ar)}</div>` : ""}
              <div style="font-size:14px;font-weight:700;margin-top:4px;">${esc(w.de)}</div>
              ${w.ex ? `<div class="al-fc-ex">„${esc(w.ex)}“ <button type="button" class="al-ad-btn" style="padding:2px 6px;margin-left:6px;" data-voc-speak="${esc(w.ex)}">🔊</button></div>` : ""}
            </div>
          `}
        </div>

        <div class="al-fc-actions">
          <button type="button" class="al-ad-btn" id="alVocPrevBtn">← Zurück</button>
          <div style="display:flex;gap:8px;">
            <button type="button" class="al-ad-btn" id="alVocRepeatBtn" style="border-color:var(--amber);color:var(--amber);">↺ Nochmal üben</button>
            <button type="button" class="al-btn-teal" id="alVocKnowBtn" style="background:var(--success);">✓ Kann ich</button>
          </div>
          <button type="button" class="al-ad-btn" id="alVocNextBtn">Weiter →</button>
        </div>
      ` : `<div style="padding:24px;text-align:center;">Keine Wörter in dieser Auswahl.</div>`;
    } else if (vocabState.tab === "quiz") {
      const qs = vocabState.quizQuestions;
      if (vocabState.quizIdx >= qs.length) {
        bodyHtml = `
          <div class="al-qz-done">
            <div style="font-size:32px;font-weight:800;color:var(--al-teal);">${vocabState.quizScore} / ${qs.length}</div>
            <div style="font-size:15px;font-weight:700;margin:6px 0 14px;">Schnell-Quiz abgeschlossen!</div>
            <button type="button" class="al-btn-teal" id="alQzRestart">Neue Quiz-Runde</button>
          </div>`;
      } else {
        const q = qs[vocabState.quizIdx];
        bodyHtml = `
          <div class="al-voc-bar">
            <span class="al-voc-stat">Frage ${vocabState.quizIdx + 1} / ${qs.length}</span>
            <span class="al-voc-stat is-ok">Punkte: ${vocabState.quizScore}</span>
          </div>
          <div class="al-qz-card">
            <div style="font-size:11.5px;font-weight:700;color:var(--shell-muted);margin-bottom:4px;">${showAr ? "Was bedeutet auf Englisch / Arabisch?" : "Was bedeutet auf Englisch?"}</div>
            <div style="display:flex;align-items:center;justify-content:space-between;gap:10px;margin-bottom:14px;">
              <div class="al-fc-de" style="font-size:22px;">${esc(q.word.de)}</div>
              <button type="button" class="al-ad-btn" data-voc-speak="${esc(q.word.speak || q.word.de)}">🔊</button>
            </div>
            <div class="al-qz-grid">
              ${q.options.map(opt => {
                let cls = "al-qz-opt";
                if (vocabState.quizAnswered) {
                  if (opt.id === q.word.id) cls += " is-right";
                  else if (opt.id === vocabState.quizAnswered) cls += " is-wrong";
                }
                return `<button type="button" class="${cls}" data-qz-pick="${esc(opt.id)}" ${vocabState.quizAnswered ? "disabled" : ""}>
                  <div>${esc(opt.en)}</div>
                  ${showAr && opt.ar ? `<div class="al-qz-ar" dir="rtl">${esc(opt.ar)}</div>` : ""}
                </button>`;
              }).join("")}
            </div>
            ${vocabState.quizAnswered ? `
              <div style="margin-top:14px;display:flex;align-items:center;justify-content:space-between;gap:10px;">
                <span style="font-size:12.5px;color:var(--shell-muted);">${esc(q.word.ex || "")}</span>
                <button type="button" class="al-btn-teal" id="alQzNextBtn">${vocabState.quizIdx + 1 >= qs.length ? "Ergebnis" : "Nächste →"}</button>
              </div>` : ""}
          </div>
        `;
      }
    } else if (vocabState.tab === "artikel") {
      const pool = vocabState.artPool;
      if (!pool.length) {
        bodyHtml = `<div style="padding:24px;text-align:center;">Keine Nomen in dieser Auswahl.</div>`;
      } else if (vocabState.artIdx >= pool.length) {
        bodyHtml = `
          <div class="al-qz-done">
            <div style="font-size:32px;font-weight:800;color:var(--al-teal);">${vocabState.artScore} / ${pool.length}</div>
            <div style="font-size:15px;font-weight:700;margin:6px 0 14px;">Artikel-Training abgeschlossen!</div>
            <button type="button" class="al-btn-teal" id="alArtRestart">Neue Artikel-Runde</button>
          </div>`;
      } else {
        const item = pool[vocabState.artIdx];
        bodyHtml = `
          <div class="al-voc-bar">
            <span class="al-voc-stat">Nomen ${vocabState.artIdx + 1} / ${pool.length}</span>
            <span class="al-voc-stat is-ok">Punkte: ${vocabState.artScore}</span>
          </div>
          <div class="al-qz-card">
            <div style="font-size:11.5px;font-weight:700;color:var(--shell-muted);margin-bottom:6px;">Welcher Artikel passt? (der / die / das)</div>
            <div style="display:flex;align-items:center;justify-content:space-between;gap:10px;margin-bottom:6px;">
              <div class="al-fc-de" style="font-size:24px;">${vocabState.artPick ? `<span style="color:var(--al-teal);">${esc(item.article)}</span> ` : "___ "}${esc(item.lemma)}</div>
              <button type="button" class="al-ad-btn" data-voc-speak="${esc(item.word.speak || item.word.de)}">🔊</button>
            </div>
            <div style="font-size:13px;color:var(--shell-muted);margin-bottom:14px;">
              ${esc(item.word.en)}${showAr && item.word.ar ? ` · <span dir="rtl" style="font-weight:700;color:var(--ink);">${esc(item.word.ar)}</span>` : ""}
            </div>
            <div class="al-art-grid">
              ${[["der", "der (maskulin)"], ["die", "die (feminin)"], ["das", "das (neutrum)"]].map(([art, lbl]) => {
                let cls = "al-art-btn is-" + art;
                if (vocabState.artPick) {
                  if (art === item.article) cls += " is-right";
                  else if (art === vocabState.artPick) cls += " is-wrong";
                }
                return `<button type="button" class="${cls}" data-art-pick="${art}" ${vocabState.artPick ? "disabled" : ""}>${lbl}</button>`;
              }).join("")}
            </div>
            ${vocabState.artPick ? `
              <div style="margin-top:14px;display:flex;align-items:center;justify-content:space-between;gap:10px;">
                <span style="font-size:12.5px;color:var(--shell-muted);">${esc(item.word.ex || item.word.de)}</span>
                <button type="button" class="al-btn-teal" id="alArtNextBtn">${vocabState.artIdx + 1 >= pool.length ? "Ergebnis" : "Nächstes →"}</button>
              </div>` : ""}
          </div>
        `;
      }
    } else if (vocabState.tab === "write") {
      const pool = vocabState.writePool;
      if (!pool.length) {
        bodyHtml = `<div style="padding:24px;text-align:center;">Keine Schreib-Aufgaben verfügbar.</div>`;
      } else if (vocabState.writeIdx >= pool.length) {
        bodyHtml = `
          <div class="al-qz-done">
            <div style="font-size:32px;font-weight:800;color:var(--al-teal);">${vocabState.writeScore} / ${pool.length}</div>
            <div style="font-size:15px;font-weight:700;margin:6px 0 14px;">Schreibtraining abgeschlossen!</div>
            <button type="button" class="al-btn-teal" id="alWriteRestart">Neue Runde</button>
          </div>`;
      } else {
        const item = pool[vocabState.writeIdx];
        const w = item.word;
        bodyHtml = `
          <div class="al-voc-bar">
            <span class="al-voc-stat">Wort ${vocabState.writeIdx + 1} / ${pool.length}</span>
            <span class="al-voc-stat is-ok">Richtig: ${vocabState.writeScore}</span>
          </div>
          <div class="al-qz-card">
            <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:6px;">
              <span style="font-size:11.5px;font-weight:700;color:var(--shell-muted);">Schreiben Sie das deutsche Wort (${item.target.bare.length} Buchstaben)</span>
              <span class="bk-src-tag kb">${esc(w.type)}</span>
            </div>
            <div style="font-size:19px;font-weight:800;color:var(--al-teal);margin-bottom:4px;">${esc(w.en)}</div>
            ${showAr && w.ar ? `<div class="al-voc-ar" dir="rtl" style="text-align:right;margin-bottom:10px;">${esc(w.ar)}</div>` : ""}
            <div class="al-umlaut-row">
              ${["ä", "ö", "ü", "ß", "Ä", "Ö", "Ü"].map(ch => `<button type="button" class="al-umlaut-btn" data-ins-char="${ch}">${ch}</button>`).join("")}
            </div>
            <div style="display:flex;gap:8px;align-items:center;margin-top:8px;">
              <input type="text" id="alWriteInp" class="v2-search-input ${vocabState.writeStatus === "right" ? "is-right" : (vocabState.writeStatus === "wrong" ? "is-wrong" : "")}"
                style="flex:1;font-size:15px;padding:9px 12px;" value="${esc(vocabState.writeInput)}" placeholder="Deutsch eingeben ..." autocomplete="off" ${vocabState.writeStatus === "right" ? "readonly" : ""} />
              ${vocabState.writeStatus !== "right"
                ? `<button type="button" class="al-btn-teal" id="alWriteCheckBtn">Prüfen</button>
                   <button type="button" class="al-ad-btn" id="alWriteSolveBtn">Auflösung</button>`
                : `<button type="button" class="al-btn-teal" id="alWriteNextBtn">${vocabState.writeIdx + 1 >= pool.length ? "Ergebnis" : "Weiter →"}</button>`}
            </div>
            ${vocabState.writeStatus ? `
              <div style="margin-top:10px;display:flex;align-items:center;justify-content:space-between;gap:10px;font-size:12.5px;">
                <span style="font-weight:700;color:${vocabState.writeStatus === "right" ? "var(--success)" : "var(--danger)"};">
                  ${vocabState.writeStatus === "right" ? `✓ Richtig: ${esc(w.de)}` : `✗ Gesucht: ${esc(item.target.full)}`}
                </span>
                <button type="button" class="al-ad-btn" data-voc-speak="${esc(w.speak || w.de)}">🔊 Vorlesen</button>
              </div>
            ` : ""}
          </div>
        `;
      }
    } else if (vocabState.tab === "kb1c_pics" || findKlettDeck(vocabState.tab)) {
      const { cards: deck, info } = activePicDeck(vocabState.tab);
      const curIdx = Math.max(0, Math.min(deck.length - 1, vocabState.picIdx));
      const c = deck[curIdx];
      // A card shows a photo (img) or a word on its front (front + optional prompt)
      bodyHtml = c ? `
        <div class="al-klett-banner"><span>Klett · Netzwerk neu A2, ${esc(info.book || "Kursbuch")}</span> <em>${unitLabel}, Aufgabe ${esc(info.aufgabe || "")}</em></div>
        <div class="al-voc-bar">
          <span class="al-voc-stat">Karte ${c.nr} / ${deck.length}</span>
          <a href="${esc(info.allangoUrl || "#")}" target="_blank" rel="noopener" class="al-ad-btn" style="text-decoration:none;">↗ Allango Original</a>
        </div>
        <div class="al-klett-card" id="alKlettPicCard">
          ${!vocabState.picFlipped ? (c.img ? `
            <div class="al-klett-front">
              <img loading="lazy" decoding="async" src="${esc(c.img)}" alt="Bildkarte ${c.nr}" class="al-klett-pic-img" />
              ${c.prompt || info.prompt ? `<div class="al-klett-opp-prompt">${esc(c.prompt || info.prompt)}</div>` : ""}
              <button type="button" class="al-klett-q-btn" id="alKlettPicFlipBtn" title="Auflösung anzeigen">?</button>
            </div>
          ` : `
            <div class="al-klett-front" style="padding:28px 16px;">
              <div class="al-klett-opp-word">${esc(c.front)}</div>
              ${c.prompt || info.prompt ? `<div class="al-klett-opp-prompt">${esc(c.prompt || info.prompt)}</div>` : ""}
              <button type="button" class="al-klett-q-btn" id="alKlettPicFlipBtn" title="Auflösung anzeigen">?</button>
            </div>
          `) : `
            <div class="al-klett-back">
              ${c.img || !c.front ? "" : `<div style="font-size:12px;color:var(--shell-muted);margin-bottom:4px;">${esc(c.front)}</div>`}
              <div class="al-klett-back-de" style="white-space:pre-line;">${esc(c.de)}</div>
              <button type="button" class="al-ad-btn" data-voc-speak="${esc(c.speak || c.de)}">🔊 Anhören</button>
              ${c.en ? `<div style="margin-top:8px;font-size:15px;font-weight:700;color:var(--al-teal);">${esc(c.en)}</div>` : ""}
              ${showAr && c.ar ? `<div class="al-voc-ar" dir="rtl" style="font-size:16px;">${esc(c.ar)}</div>` : ""}
              <div style="display:flex;gap:10px;align-items:center;margin-top:12px;">
                <button type="button" class="al-ad-btn" id="alKlettPicBackFlip">${c.img ? "🖼️ Bild zeigen" : "↺ Frage"}</button>
                <button type="button" class="al-klett-next-btn" id="alKlettPicNextCircle" title="Nächste Karte">→</button>
              </div>
            </div>
          `}
        </div>
        <div class="al-klett-dots">
          ${deck.map((d, di) => `<button type="button" class="al-klett-dot ${di === curIdx ? "active" : ""}" data-pic-dot="${di}" title="Karte ${d.nr}"></button>`).join("")}
        </div>
        <div class="al-fc-actions">
          <button type="button" class="al-ad-btn" id="alKlettPicPrev">← Zurück</button>
          <button type="button" class="al-ad-btn" id="alKlettPicFlipAlt">${vocabState.picFlipped ? "🖼️ Vorderseite" : "💡 Auflösung"}</button>
          <button type="button" class="al-btn-teal" id="alKlettPicNext">Weiter →</button>
        </div>
      ` : `<div style="padding:24px;text-align:center;">Keine Bildkarten geladen.</div>`;
    } else {
      const deck = oppDeck();
      const curIdx = Math.max(0, Math.min(deck.length - 1, vocabState.oppIdx));
      const c = deck[curIdx];
      bodyHtml = c ? `
        <div class="al-klett-banner"><span>Klett · Netzwerk neu A2, ${esc(oppInfo().book || "Übungsbuch")}</span> <em>${unitLabel}, Aufgabe ${esc(oppInfo().aufgabe || "")}</em></div>
        <div class="al-voc-bar">
          <span class="al-voc-stat">Gegenteil-Karte ${c.nr} / ${deck.length}</span>
          <a href="${esc(host.DATA.extraMedia?.wortschatzModules?.[1]?.allangoUrl || "#")}" target="_blank" rel="noopener" class="al-ad-btn" style="text-decoration:none;">↗ Allango Original</a>
        </div>
        <div class="al-klett-card" id="alKlettOppCard">
          ${!vocabState.oppFlipped ? `
            <div class="al-klett-front" style="padding:28px 16px;">
              <div class="al-klett-opp-word">${esc(c.front)}</div>
              <div class="al-klett-opp-prompt">${esc(c.prompt)}</div>
              <button type="button" class="al-klett-q-btn" id="alKlettOppFlipBtn" title="Gegenteil anzeigen">?</button>
            </div>
          ` : `
            <div class="al-klett-back">
              <div style="font-size:12px;color:var(--shell-muted);margin-bottom:4px;">Gegenteil von „${esc(c.front)}“:</div>
              <div class="al-klett-back-de">${esc(c.back)}</div>
              <button type="button" class="al-ad-btn" data-voc-speak="${esc(c.speak || c.back)}">🔊 Paar anhören</button>
              <div style="margin-top:8px;font-size:15px;font-weight:700;color:var(--al-teal);">${esc(c.en)}</div>
              ${showAr && c.ar ? `<div class="al-voc-ar" dir="rtl" style="font-size:16px;">${esc(c.ar)}</div>` : ""}
              <div style="display:flex;gap:10px;align-items:center;margin-top:12px;">
                <button type="button" class="al-ad-btn" id="alKlettOppBackFlip">↺ Frage</button>
                <button type="button" class="al-klett-next-btn" id="alKlettOppNextCircle" title="Nächste Karte">→</button>
              </div>
            </div>
          `}
        </div>
        <div class="al-klett-dots">
          ${deck.map((d, di) => `<button type="button" class="al-klett-dot ${di === curIdx ? "active" : ""}" data-opp-dot="${di}" title="Karte ${d.nr}: ${esc(d.front)}"></button>`).join("")}
        </div>
        <div class="al-fc-actions">
          <button type="button" class="al-ad-btn" id="alKlettOppPrev">← Zurück</button>
          <button type="button" class="al-ad-btn" id="alKlettOppFlipAlt">${vocabState.oppFlipped ? "↺ Vorderseite" : "💡 Gegenteil zeigen"}</button>
          <button type="button" class="al-btn-teal" id="alKlettOppNext">Weiter →</button>
        </div>
      ` : `<div style="padding:24px;text-align:center;">Keine Wortkarten geladen.</div>`;
    }

    modal.innerHTML = `
      <div class="al-ex-dialog" style="max-width:780px;height:min(88vh,720px);">
        <div class="al-ex-head">
          <div style="display:flex;align-items:center;gap:10px;flex-wrap:wrap;">
            <strong>Wortschatz üben</strong>
            <span style="font-size:12px;color:var(--shell-muted);">${esc(vocabState.scopeLabel)}</span>
          </div>
          <div style="display:flex;align-items:center;gap:6px;">
            <button type="button" class="al-ad-btn al-ar-toggle ${showAr ? "is-active" : ""}" id="alVocArBtn" title="Arabische Übersetzung ein-/ausblenden">AR</button>
            <button type="button" class="al-ad-btn" id="alVocScopeAll">${isFullChapter ? "Zurück zur Seite" : `Alle ${host.DATA.vocabData.length} Wörter`}</button>
            <button type="button" class="al-tb-icon-btn" id="alVocCloseBtn" aria-label="Schließen">✕</button>
          </div>
        </div>
        <div class="al-gen-tabs">
          <button type="button" class="al-sb-tab ${vocabState.tab === "cards" ? "active" : ""}" data-voc-tab="cards">Karteikarten</button>
          <button type="button" class="al-sb-tab ${vocabState.tab === "quiz" ? "active" : ""}" data-voc-tab="quiz">Schnell-Quiz</button>
          <button type="button" class="al-sb-tab ${vocabState.tab === "artikel" ? "active" : ""}" data-voc-tab="artikel">Artikel (der/die/das)</button>
          <button type="button" class="al-sb-tab ${vocabState.tab === "write" ? "active" : ""}" data-voc-tab="write">Schreiben</button>
          ${picDeck().length ? `<button type="button" class="al-sb-tab ${vocabState.tab === "kb1c_pics" ? "active" : ""}" data-voc-tab="kb1c_pics">🖼️ Bildkarten (${picDeck().length})</button>` : ""}
          ${oppDeck().length ? `<button type="button" class="al-sb-tab ${vocabState.tab === "ub12a_opp" ? "active" : ""}" data-voc-tab="ub12a_opp">↔️ Gegenteil (${oppDeck().length})</button>` : ""}
          ${klettDecks().map(d => `<button type="button" class="al-sb-tab ${vocabState.tab === "deck:" + d.id ? "active" : ""}" data-voc-tab="deck:${esc(d.id)}" title="Klett Wortschatz üben · ${esc(d.ref || "")}">${esc(d.tabLabel || d.ref || d.id)} (${(d.cards || []).length})</button>`).join("")}
        </div>
        <div class="al-ex-answer-zone" style="padding:18px 22px;overflow-y:auto;">
          ${bodyHtml}
        </div>
      </div>
    `;

    modal.querySelector("#alVocCloseBtn")?.addEventListener("click", () => { vocabState.open = false; renderVocabModal(); });
    modal.querySelector("#alVocArBtn")?.addEventListener("click", () => {
      if (showAr) {
        vocabState.showAr = false;
        if (host.isArabicShown?.()) host.setArabicShown(false);
      } else {
        vocabState.showAr = true;
      }
      renderVocabModal();
    });
    modal.querySelector("#alVocScopeAll")?.addEventListener("click", () => {
      const pageWords = vocabState.allPageWords.length ? vocabState.allPageWords : host.DATA.vocabData;
      if (isFullChapter) {
        vocabState.words = pageWords;
        vocabState.scopeLabel = `Seiten-Wortschatz (${pageWords.length} Wörter)`;
      } else {
        vocabState.words = host.DATA.vocabData;
        vocabState.scopeLabel = `${unitLabel} (${host.DATA.vocabData.length} Wörter)`;
      }
      resetVocabModes(vocabState.words);
      renderVocabModal();
    });
    modal.querySelectorAll("[data-voc-tab]").forEach(b => b.addEventListener("click", () => {
      const nextTab = b.getAttribute("data-voc-tab");
      // the picture-card player is shared by several decks: start a newly picked deck at card 1
      if (nextTab !== vocabState.tab) { vocabState.picIdx = 0; vocabState.picFlipped = false; }
      vocabState.tab = nextTab;
      renderVocabModal();
    }));
    modal.querySelectorAll("[data-voc-speak]").forEach(b => b.addEventListener("click", (e) => {
      e.stopPropagation();
      host.speakText(b.getAttribute("data-voc-speak"));
    }));
    modal.querySelector("#alVocOnlyUnknown")?.addEventListener("change", (e) => {
      vocabState.onlyUnknown = e.target.checked;
      vocabState.idx = 0;
      vocabState.flipped = false;
      renderVocabModal();
    });
    modal.querySelector("#alFcCard")?.addEventListener("click", () => {
      vocabState.flipped = !vocabState.flipped;
      renderVocabModal();
    });
    modal.querySelector("#alVocPrevBtn")?.addEventListener("click", () => {
      vocabState.idx = (vocabState.idx - 1 + list.length) % list.length;
      vocabState.flipped = false;
      renderVocabModal();
    });
    modal.querySelector("#alVocNextBtn")?.addEventListener("click", () => {
      vocabState.idx = (vocabState.idx + 1) % list.length;
      vocabState.flipped = false;
      renderVocabModal();
    });
    modal.querySelector("#alVocRepeatBtn")?.addEventListener("click", () => {
      const w = list[vocabState.idx];
      if (w) { delete st.knownWords[w.id]; host.saveState(); }
      vocabState.idx = (vocabState.idx + 1) % list.length;
      vocabState.flipped = false;
      renderVocabModal();
    });
    modal.querySelector("#alVocKnowBtn")?.addEventListener("click", () => {
      const w = list[vocabState.idx];
      if (w) { st.knownWords[w.id] = true; host.saveState(); }
      const nextList = getFilteredVocabWords();
      vocabState.idx = vocabState.idx >= nextList.length ? 0 : (vocabState.idx + 1) % nextList.length;
      vocabState.flipped = false;
      renderVocabModal();
    });
    modal.querySelectorAll("[data-qz-pick]").forEach(b => b.addEventListener("click", () => {
      const q = vocabState.quizQuestions[vocabState.quizIdx];
      if (!q || vocabState.quizAnswered) return;
      const pick = b.getAttribute("data-qz-pick");
      vocabState.quizAnswered = pick;
      if (pick === q.word.id) {
        vocabState.quizScore += 1;
        st.knownWords[q.word.id] = true;
        host.saveState();
      }
      renderVocabModal();
    }));
    modal.querySelector("#alQzNextBtn")?.addEventListener("click", () => {
      vocabState.quizIdx += 1;
      vocabState.quizAnswered = null;
      renderVocabModal();
    });
    modal.querySelector("#alQzRestart")?.addEventListener("click", () => {
      vocabState.quizQuestions = buildQuizRound(vocabState.words);
      vocabState.quizIdx = 0;
      vocabState.quizScore = 0;
      vocabState.quizAnswered = null;
      renderVocabModal();
    });
    // Artikel handlers
    modal.querySelectorAll("[data-art-pick]").forEach(b => b.addEventListener("click", () => {
      const item = vocabState.artPool[vocabState.artIdx];
      if (!item || vocabState.artPick) return;
      vocabState.artPick = b.getAttribute("data-art-pick");
      if (vocabState.artPick === item.article) {
        vocabState.artScore += 1;
        st.knownWords[item.word.id] = true;
        host.saveState();
      }
      renderVocabModal();
    }));
    modal.querySelector("#alArtNextBtn")?.addEventListener("click", () => {
      vocabState.artIdx += 1;
      vocabState.artPick = null;
      renderVocabModal();
    });
    modal.querySelector("#alArtRestart")?.addEventListener("click", () => {
      vocabState.artPool = buildArtikelRound(vocabState.words);
      vocabState.artIdx = 0;
      vocabState.artScore = 0;
      vocabState.artPick = null;
      renderVocabModal();
    });
    // Schreiben handlers
    const writeInp = modal.querySelector("#alWriteInp");
    const checkWrite = () => {
      const item = vocabState.writePool[vocabState.writeIdx];
      if (!item) return;
      const val = (modal.querySelector("#alWriteInp")?.value || "").trim();
      vocabState.writeInput = val;
      const norm = (s) => s.toLowerCase().replace(/\s+/g, " ").trim();
      const ok = norm(val) === norm(item.target.bare) || norm(val) === norm(item.target.full);
      if (ok) {
        vocabState.writeStatus = "right";
        vocabState.writeScore += 1;
        st.knownWords[item.word.id] = true;
        host.saveState();
      } else {
        vocabState.writeStatus = "wrong";
      }
      renderVocabModal();
    };
    if (writeInp) {
      writeInp.addEventListener("input", () => { vocabState.writeInput = writeInp.value; });
      writeInp.addEventListener("keydown", (e) => {
        if (e.key === "Enter") {
          e.preventDefault();
          if (vocabState.writeStatus === "right") {
            vocabState.writeIdx += 1;
            vocabState.writeInput = "";
            vocabState.writeStatus = null;
            renderVocabModal();
          } else {
            checkWrite();
          }
        }
      });
      if (!vocabState.writeStatus) writeInp.focus();
    }
    modal.querySelectorAll("[data-ins-char]").forEach(b => b.addEventListener("click", () => {
      const ch = b.getAttribute("data-ins-char");
      const inp = modal.querySelector("#alWriteInp");
      if (!inp || inp.readOnly) return;
      const s = inp.selectionStart ?? inp.value.length;
      const end = inp.selectionEnd ?? inp.value.length;
      inp.value = inp.value.slice(0, s) + ch + inp.value.slice(end);
      vocabState.writeInput = inp.value;
      inp.focus();
      inp.setSelectionRange(s + ch.length, s + ch.length);
    }));
    modal.querySelector("#alWriteCheckBtn")?.addEventListener("click", checkWrite);
    modal.querySelector("#alWriteSolveBtn")?.addEventListener("click", () => {
      const item = vocabState.writePool[vocabState.writeIdx];
      if (!item) return;
      vocabState.writeInput = item.target.bare;
      vocabState.writeStatus = "right";
      renderVocabModal();
    });
    modal.querySelector("#alWriteNextBtn")?.addEventListener("click", () => {
      vocabState.writeIdx += 1;
      vocabState.writeInput = "";
      vocabState.writeStatus = null;
      renderVocabModal();
    });
    modal.querySelector("#alWriteRestart")?.addEventListener("click", () => {
      vocabState.writePool = buildWriteRound(vocabState.words);
      vocabState.writeIdx = 0;
      vocabState.writeScore = 0;
      vocabState.writeInput = "";
      vocabState.writeStatus = null;
      renderVocabModal();
    });
    // KB 1c Picture Cards (18) & UB 12a Gegenteil Cards (20) handlers
    const picDeckLen = activePicDeck(vocabState.tab).cards.length || 1;
    const togglePic = () => { vocabState.picFlipped = !vocabState.picFlipped; renderVocabModal(); };
    const nextPic = () => { vocabState.picIdx = (vocabState.picIdx + 1) % picDeckLen; vocabState.picFlipped = false; renderVocabModal(); };
    const prevPic = () => { vocabState.picIdx = (vocabState.picIdx - 1 + picDeckLen) % picDeckLen; vocabState.picFlipped = false; renderVocabModal(); };
    modal.querySelector("#alKlettPicFlipBtn")?.addEventListener("click", (e) => { e.stopPropagation(); togglePic(); });
    modal.querySelector("#alKlettPicBackFlip")?.addEventListener("click", (e) => { e.stopPropagation(); togglePic(); });
    modal.querySelector("#alKlettPicFlipAlt")?.addEventListener("click", (e) => { e.stopPropagation(); togglePic(); });
    modal.querySelector("#alKlettPicNext")?.addEventListener("click", (e) => { e.stopPropagation(); nextPic(); });
    modal.querySelector("#alKlettPicNextCircle")?.addEventListener("click", (e) => { e.stopPropagation(); nextPic(); });
    modal.querySelector("#alKlettPicPrev")?.addEventListener("click", (e) => { e.stopPropagation(); prevPic(); });
    modal.querySelectorAll("[data-pic-dot]").forEach(d => d.addEventListener("click", (e) => {
      e.stopPropagation();
      vocabState.picIdx = Number(d.getAttribute("data-pic-dot"));
      vocabState.picFlipped = false;
      renderVocabModal();
    }));

    const oppDeckLen = oppDeck().length || 1;
    const toggleOpp = () => { vocabState.oppFlipped = !vocabState.oppFlipped; renderVocabModal(); };
    const nextOpp = () => { vocabState.oppIdx = (vocabState.oppIdx + 1) % oppDeckLen; vocabState.oppFlipped = false; renderVocabModal(); };
    const prevOpp = () => { vocabState.oppIdx = (vocabState.oppIdx - 1 + oppDeckLen) % oppDeckLen; vocabState.oppFlipped = false; renderVocabModal(); };
    modal.querySelector("#alKlettOppFlipBtn")?.addEventListener("click", (e) => { e.stopPropagation(); toggleOpp(); });
    modal.querySelector("#alKlettOppBackFlip")?.addEventListener("click", (e) => { e.stopPropagation(); toggleOpp(); });
    modal.querySelector("#alKlettOppFlipAlt")?.addEventListener("click", (e) => { e.stopPropagation(); toggleOpp(); });
    modal.querySelector("#alKlettOppNext")?.addEventListener("click", (e) => { e.stopPropagation(); nextOpp(); });
    modal.querySelector("#alKlettOppNextCircle")?.addEventListener("click", (e) => { e.stopPropagation(); nextOpp(); });
    modal.querySelector("#alKlettOppPrev")?.addEventListener("click", (e) => { e.stopPropagation(); prevOpp(); });
    modal.querySelectorAll("[data-opp-dot]").forEach(d => d.addEventListener("click", (e) => {
      e.stopPropagation();
      vocabState.oppIdx = Number(d.getAttribute("data-opp-dot"));
      vocabState.oppFlipped = false;
      renderVocabModal();
    }));
  }

  /* ========================================================================
     GROUP 1C: Detailed "Mein Lernfortschritt" Dashboard Modal
     ======================================================================== */
  function openProgressModal() {
    const modal = document.getElementById("alProgressModal");
    if (!modal || !host) return;
    const DATA = host.DATA;
    const st = host.getState();
    const all = DATA.allTasks;
    const kbTasks = all.filter(t => t.source !== "ÜB");
    const ubTasks = all.filter(t => t.source === "ÜB");
    const solved = all.filter(t => st.checked[t.id]?.solved);
    const kbSolved = kbTasks.filter(t => st.checked[t.id]?.solved);
    const ubSolved = ubTasks.filter(t => st.checked[t.id]?.solved);
    const vocabMastered = DATA.vocabData.filter(w => st.knownWords[w.id]).length;
    const flagCnt = Object.values(st.flagged || {}).filter(Boolean).length;
    const hwCnt = Object.values(st.homework || {}).filter(Boolean).length;

    const needsReview = all.filter(t => st.checked[t.id] && !st.checked[t.id].solved);
    const unsolved = all.filter(t => !st.checked[t.id]?.solved);

    let totalRight = 0, totalItems = 0;
    Object.values(st.checked || {}).forEach(c => {
      if (c && typeof c.total === "number" && c.total > 0) {
        totalRight += (c.right || 0);
        totalItems += c.total;
      }
    });
    const accPct = totalItems ? Math.round((totalRight / totalItems) * 100) : 0;

    const barCard = (label, num, den, color) => {
      const pct = den ? Math.round((num / den) * 100) : 0;
      return `
        <div class="al-prog-card">
          <div style="display:flex;justify-content:space-between;font-size:12.5px;font-weight:800;margin-bottom:6px;">
            <span>${esc(label)}</span><span>${num} / ${den} (${pct}%)</span>
          </div>
          <div class="al-prog-track"><div class="al-prog-fill" style="width:${pct}%;background:${color};"></div></div>
        </div>`;
    };

    const modRows = DATA.modules.map(m => {
      const tot = m.tasks.length;
      const ok = m.tasks.filter(t => st.checked[t.id]?.solved).length;
      const pct = tot ? Math.round((ok / tot) * 100) : 0;
      return `
        <div class="al-mod-prog-row">
          <div style="min-width:0;flex:1;">
            <div style="font-size:12.5px;font-weight:800;">${esc(m.short)}</div>
            <div class="al-prog-track" style="margin-top:4px;"><div class="al-prog-fill" style="width:${pct}%;background:var(--al-teal);"></div></div>
          </div>
          <span style="font-size:12px;font-weight:800;color:var(--primary-dark);">${ok}/${tot}</span>
        </div>`;
    }).join("");

    modal.classList.remove("hidden");
    modal.innerHTML = `
      <div class="al-ex-dialog" style="max-width:820px;height:min(86vh,720px);">
        <div class="al-ex-head">
          <strong style="font-size:16px;">Mein Lernfortschritt · ${unitLabel}</strong>
          <button type="button" class="al-tb-icon-btn" id="alProgCloseBtn" aria-label="Schließen">✕</button>
        </div>
        <div class="al-ex-body" style="padding:20px 24px;gap:16px;background:var(--shell-surface-alt);">
          <div class="al-prog-grid">
            ${barCard("Gesamt (KB + ÜB)", solved.length, all.length, "#005F7F")}
            ${barCard("Kursbuch (KB)", kbSolved.length, kbTasks.length, "#82b523")}
            ${barCard("Übungsbuch (ÜB)", ubSolved.length, ubTasks.length, "#579ba6")}
            ${barCard("Wortschatz beherrscht", vocabMastered, DATA.vocabData.length, "#F26522")}
          </div>

          <div class="al-prog-card" style="display:flex;gap:18px;flex-wrap:wrap;align-items:center;justify-content:space-between;">
            <div style="display:flex;gap:16px;flex-wrap:wrap;font-size:12.5px;font-weight:700;">
              <span>🎯 Genauigkeit: <strong>${totalItems ? `${accPct}% (${totalRight}/${totalItems})` : "—"}</strong></span>
              <span>🚩 Markiert: <strong>${flagCnt}</strong></span>
              <span>🔖 Hausaufgaben: <strong>${hwCnt}</strong></span>
              <span>⭐ Lesezeichen: <strong>${listStore.bookmarks.length}</strong></span>
            </div>
            ${unsolved.length ? `<button type="button" class="al-btn-teal" id="alProgStartUnsolved">${needsReview.length ? `Fehler & Offenes üben (${needsReview.length + unsolved.length - needsReview.length})` : `Offene Übungen starten (${unsolved.length})`}</button>` : `<span class="kp-score-pill ok">Alles gelöst ✓</span>`}
          </div>

          <div class="al-prog-card">
            <div style="font-size:13px;font-weight:800;margin-bottom:8px;">Fortschritt nach Lernmodulen</div>
            <div style="display:flex;flex-direction:column;gap:8px;">${modRows}</div>
          </div>

          ${needsReview.length ? `
          <div class="al-prog-card">
            <div style="font-size:13px;font-weight:800;margin-bottom:8px;color:var(--amber);">Zur Wiederholung (${needsReview.length} fehlerhafte Übungen)</div>
            <div style="display:flex;flex-wrap:wrap;gap:6px;">
              ${needsReview.slice(0, 14).map(t => `<button type="button" class="al-ad-btn" data-prog-open-task="${esc(t.id)}">${esc(t.badge.replace(/\s*·.*$/, ""))} · ${esc(t.title)}</button>`).join("")}
            </div>
          </div>` : ""}
        </div>
      </div>
    `;

    modal.querySelector("#alProgCloseBtn")?.addEventListener("click", () => modal.classList.add("hidden"));
    modal.querySelector("#alProgStartUnsolved")?.addEventListener("click", () => {
      modal.classList.add("hidden");
      const targetIds = (needsReview.length ? needsReview : unsolved).map(t => t.id);
      if (targetIds.length) host.openExerciseModal(targetIds[0], targetIds);
    });
    modal.querySelectorAll("[data-prog-open-task]").forEach(b => {
      b.addEventListener("click", () => {
        const tid = b.getAttribute("data-prog-open-task");
        modal.classList.add("hidden");
        host.openExerciseModal(tid, [tid]);
      });
    });
  }

  /* ========================================================================
     GROUP 2B: Bookmarks & Custom Study Lists
     ======================================================================== */
  function isBookmarked(key) {
    return listStore.bookmarks.some(b => b.key === key);
  }

  function toggleBookmark(item) {
    if (!item || !item.key) return false;
    const idx = listStore.bookmarks.findIndex(b => b.key === item.key);
    let added = false;
    if (idx >= 0) {
      listStore.bookmarks.splice(idx, 1);
      showToast("Lesezeichen entfernt");
    } else {
      listStore.bookmarks.unshift({ ...item, createdAt: Date.now() });
      added = true;
      showToast(`Lesezeichen gespeichert: ${item.title}`);
    }
    saveListStore();
    host.renderSidebar();
    host.renderToolbar();
    host.renderExerciseModal();
    return added;
  }

  function itemInList(listId, key) {
    const l = listStore.lists.find(x => x.id === listId);
    return Boolean(l && l.items.some(i => i.key === key));
  }

  function toggleItemInList(listId, item) {
    const l = listStore.lists.find(x => x.id === listId);
    if (!l || !item || !item.key) return;
    const idx = l.items.findIndex(i => i.key === item.key);
    if (idx >= 0) l.items.splice(idx, 1);
    else l.items.push({ ...item, addedAt: Date.now() });
    saveListStore();
    host.renderSidebar();
  }

  function closeListPopover() {
    document.getElementById("alListPopover")?.classList.add("hidden");
  }

  function openListPopover(anchorEl, item) {
    const pop = document.getElementById("alListPopover");
    if (!pop || !item) return;
    const renderPop = () => {
      pop.innerHTML = `
        <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:8px;">
          <strong style="font-size:12.5px;">In Liste speichern</strong>
          <button type="button" class="al-tb-icon-btn" id="alListPopClose" style="width:24px;height:24px;">✕</button>
        </div>
        <div style="font-size:11px;color:var(--shell-muted);margin-bottom:8px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">${esc(item.title)}</div>
        <div style="display:flex;flex-direction:column;gap:5px;max-height:170px;overflow-y:auto;margin-bottom:8px;">
          ${listStore.lists.map(l => `
            <label class="al-list-chk-row">
              <input type="checkbox" data-toggle-list="${esc(l.id)}" ${itemInList(l.id, item.key) ? "checked" : ""}>
              <span style="flex:1;">${esc(l.name)}</span>
              <span style="font-size:11px;color:var(--shell-muted);">${l.items.length}</span>
            </label>`).join("")}
        </div>
        <div style="display:flex;gap:5px;">
          <input type="text" id="alNewListPopInp" class="v2-search-input" style="padding:4px 7px;font-size:12px;" placeholder="Neue Liste ..." />
          <button type="button" class="al-btn-teal" id="alNewListPopBtn" style="padding:4px 9px;font-size:11.5px;">+</button>
        </div>
      `;
      pop.querySelector("#alListPopClose")?.addEventListener("click", (e) => { e.stopPropagation(); closeListPopover(); });
      pop.querySelectorAll("[data-toggle-list]").forEach(chk => {
        chk.addEventListener("change", (e) => {
          e.stopPropagation();
          toggleItemInList(chk.getAttribute("data-toggle-list"), item);
          renderPop();
        });
      });
      const createFromPop = () => {
        const inp = pop.querySelector("#alNewListPopInp");
        const name = (inp?.value || "").trim();
        if (!name) return;
        const nl = { id: "lst_" + Date.now().toString(36), name, items: [{ ...item, addedAt: Date.now() }] };
        listStore.lists.push(nl);
        saveListStore();
        host.renderSidebar();
        showToast(`Liste „${name}“ erstellt`);
        renderPop();
      };
      pop.querySelector("#alNewListPopBtn")?.addEventListener("click", (e) => { e.stopPropagation(); createFromPop(); });
      pop.querySelector("#alNewListPopInp")?.addEventListener("keydown", (e) => {
        if (e.key === "Enter") { e.preventDefault(); createFromPop(); }
      });
    };

    renderPop();
    pop.classList.remove("hidden");
    const rect = anchorEl ? anchorEl.getBoundingClientRect() : { right: window.innerWidth / 2, bottom: 100 };
    const left = Math.min(window.innerWidth - 270, Math.max(12, rect.right - 250));
    const top = Math.min(window.innerHeight - 280, Math.max(54, rect.bottom + 6));
    pop.style.left = `${left}px`;
    pop.style.top = `${top}px`;
  }

  function activateStoredItem(it) {
    if (!it) return;
    if (it.type === "audio" && it.audioId) {
      host.playTrackGroup([it.audioId], it.audioId);
    } else if (it.type === "task" && it.taskId) {
      host.jumpToPage(it.src || "KB", it.page || 44, it.taskId);
    } else if (it.page) {
      host.jumpToPage(it.src || "KB", it.page);
    }
  }

  function renderBookmarksSidebar(container) {
    const bms = listStore.bookmarks;
    container.innerHTML = `
      <div class="al-ch-group-lbl" style="display:flex;justify-content:space-between;align-items:center;">
        <span>Lesezeichen (${bms.length})</span>
      </div>
      ${bms.length ? bms.map(b => `
        <div class="al-bm-row">
          <button type="button" class="al-bm-main" data-bm-open="${esc(b.key)}">
            <span style="font-weight:700;font-size:12.5px;">${esc(b.title)}</span>
            <span style="font-size:11px;color:var(--shell-muted);">${esc(b.sub || "")}</span>
          </button>
          <button type="button" class="al-bm-del" data-bm-del="${esc(b.key)}" title="Entfernen">✕</button>
        </div>
      `).join("") : `<div style="padding:14px;font-size:12.5px;color:var(--shell-muted);">Noch keine Lesezeichen. Nutzen Sie <strong>⋮ → Lesezeichen</strong> oder das ★-Symbol in Übungen.</div>`}
    `;
    container.querySelectorAll("[data-bm-open]").forEach(btn => {
      btn.addEventListener("click", () => {
        const key = btn.getAttribute("data-bm-open");
        activateStoredItem(listStore.bookmarks.find(x => x.key === key));
      });
    });
    container.querySelectorAll("[data-bm-del]").forEach(btn => {
      btn.addEventListener("click", (e) => {
        e.stopPropagation();
        const key = btn.getAttribute("data-bm-del");
        listStore.bookmarks = listStore.bookmarks.filter(x => x.key !== key);
        saveListStore();
        renderBookmarksSidebar(container);
        host.renderToolbar();
      });
    });
  }

  function renderListsSidebar(container) {
    container.innerHTML = `
      <div style="padding:10px 12px;border-bottom:1px solid var(--shell-border);display:flex;gap:6px;">
        <input type="text" id="alSbNewListInp" class="v2-search-input" style="padding:5px 8px;" placeholder="Neue Lernliste ..." />
        <button type="button" class="al-btn-teal" id="alSbNewListBtn" style="padding:5px 10px;">+</button>
      </div>
      ${listStore.lists.map(l => `
        <div class="al-media-card">
          <div class="al-media-card-head">
            <span>📋 ${esc(l.name)} (${l.items.length})</span>
            ${l.id !== "exam" && l.id !== "hard" ? `<button type="button" class="al-bm-del" data-del-list="${esc(l.id)}" title="Liste löschen">✕</button>` : ""}
          </div>
          ${l.items.length ? l.items.map(it => `
            <div class="al-bm-row">
              <button type="button" class="al-bm-main" data-list-id="${esc(l.id)}" data-list-open="${esc(it.key)}">
                <span style="font-weight:700;font-size:12px;">${esc(it.title)}</span>
                <span style="font-size:10.5px;color:var(--shell-muted);">${esc(it.sub || "")}</span>
              </button>
              <button type="button" class="al-bm-del" data-list-id="${esc(l.id)}" data-list-rem="${esc(it.key)}" title="Aus Liste entfernen">✕</button>
            </div>
          `).join("") : `<div style="padding:9px 11px;font-size:11.5px;color:var(--shell-muted);">Noch keine Einträge</div>`}
        </div>
      `).join("")}
    `;
    const addFn = () => {
      const inp = container.querySelector("#alSbNewListInp");
      const name = (inp?.value || "").trim();
      if (!name) return;
      listStore.lists.push({ id: "lst_" + Date.now().toString(36), name, items: [] });
      saveListStore();
      renderListsSidebar(container);
    };
    container.querySelector("#alSbNewListBtn")?.addEventListener("click", addFn);
    container.querySelector("#alSbNewListInp")?.addEventListener("keydown", (e) => {
      if (e.key === "Enter") { e.preventDefault(); addFn(); }
    });
    container.querySelectorAll("[data-del-list]").forEach(b => b.addEventListener("click", () => {
      const id = b.getAttribute("data-del-list");
      listStore.lists = listStore.lists.filter(l => l.id !== id);
      saveListStore();
      renderListsSidebar(container);
    }));
    container.querySelectorAll("[data-list-open]").forEach(b => b.addEventListener("click", () => {
      const lid = b.getAttribute("data-list-id");
      const key = b.getAttribute("data-list-open");
      const l = listStore.lists.find(x => x.id === lid);
      activateStoredItem(l?.items.find(i => i.key === key));
    }));
    container.querySelectorAll("[data-list-rem]").forEach(b => b.addEventListener("click", () => {
      const lid = b.getAttribute("data-list-id");
      const key = b.getAttribute("data-list-rem");
      const l = listStore.lists.find(x => x.id === lid);
      if (l) { l.items = l.items.filter(i => i.key !== key); saveListStore(); renderListsSidebar(container); }
    }));
  }

  /* ========================================================================
     GROUP 2C: Allgemeine Medien Hub (Transcripts, Solutions, Glossary, Kurssprache)
     ======================================================================== */
  function openGeneralModal(tab, subFilter) {
    genState.open = true;
    if (tab) genState.tab = tab;
    genState.subFilter = subFilter || "ALL";
    genState.query = "";
    genState.showAr = false;
    renderGeneralModal();
  }

  function openOnlineExercise(ouId) {
    genState.open = true;
    genState.tab = "online";
    if (ouId) genState.activeOnlineId = ouId;
    genState.query = "";
    renderGeneralModal();
  }

  function renderGeneralModal() {
    const modal = document.getElementById("alGeneralModal");
    if (!modal || !host) return;
    if (!genState.open) {
      modal.classList.add("hidden");
      return;
    }
    modal.classList.remove("hidden");
    const DATA = host.DATA;
    const st = host.getState();
    const q = genState.query.trim().toLowerCase();
    const curKey = `${genState.tab}:${genState.tab === "online" ? genState.activeOnlineId : ""}`;
    const prevKey = modal.dataset.genKey || "";
    const prevScroll = prevKey === curKey ? (modal.querySelector(".al-ex-answer-zone")?.scrollTop || 0) : 0;

    let contentHtml = "";
    let footerHtml = "";
    if (genState.tab === "online") {
      const exList = DATA.onlineExercises || [];
      const curEx = exList.find(x => x.id === genState.activeOnlineId) || exList[0];
      const stats = getExtraStats();
      if (curEx) {
        const ansMap = extraStore.onlineAns[curEx.id] || {};
        const chk = extraStore.onlineChecked[curEx.id];
        const showSol = Boolean(extraStore.onlineSol[curEx.id]);
        let exBody = "";
        if (curEx.type === "order") {
          exBody = curEx.items.map((it, i) => {
            const val = ansMap[i] || "";
            const res = chk?.perItem?.[i];
            const stCls = res ? (res.ok ? "is-right" : "is-wrong") : "";
            return `
              <div class="al-ou-order-row">
                <div style="font-size:11.5px;color:var(--shell-muted);margin-bottom:4px;"><strong>${i + 1}.</strong> Wortbausteine: <em>${esc(it.prompt)}</em></div>
                <div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap;margin-bottom:6px;">
                  <span style="font-size:13px;font-weight:700;">${esc(it.prefix)}</span>
                  <input type="text" class="kp-blank lg ${stCls}" style="min-width:220px;flex:1;" value="${esc(val)}" data-ou-inp="${i}" placeholder="Satzteil hier ordnen / tippen ..." autocomplete="off" />
                  <button type="button" class="al-ad-btn" data-ou-clr="${i}" title="Feld leeren">↺</button>
                  <span style="font-weight:700;">.</span>
                </div>
                <div class="al-ou-chips">
                  ${it.tokens.map(tok => `<button type="button" class="al-ou-chip" data-ou-tok="${esc(tok)}" data-ou-idx="${i}">+ ${esc(tok)}</button>`).join("")}
                </div>
                ${(res && !res.ok) || showSol ? `<div class="al-ou-sol">→ ${esc(it.prefix)} <strong>${esc(it.ans)}.</strong></div>` : ""}
              </div>`;
          }).join("");
        } else if (curEx.type === "wordbank") {
          const used = Object.values(ansMap).map(normOu);
          const renderGapPara = (para) => para.replace(/\{\{(\d+)\}\}/g, (_, n) => {
            const idx = Number(n);
            const val = ansMap[idx] || "";
            const res = chk?.perItem?.[idx];
            const stCls = res ? (res.ok ? "is-right" : "is-wrong") : "";
            const exp = [].concat(curEx.answers[idx])[0];
            return `<input type="text" class="kp-blank md ${stCls}" value="${esc(val)}" data-ou-inp="${idx}" autocomplete="off" />${((res && !res.ok) || showSol) ? `<span class="kp-ans-hint">→ ${esc(exp)}</span>` : ""}`;
          });
          exBody = `
            ${(curEx.wordBank || []).length ? `<div class="al-ou-chips" style="margin-bottom:12px;">
              ${curEx.wordBank.map(w => `<button type="button" class="al-ou-chip ${used.includes(normOu(w)) ? "is-used" : ""}" data-ou-wb="${esc(w)}">${esc(w)}</button>`).join("")}
            </div>` : ""}
            <div class="al-ou-card" style="line-height:2;font-size:13.5px;">
              ${curEx.paragraphs.map(p => `<p style="margin:0 0 10px;">${renderGapPara(p)}</p>`).join("")}
            </div>`;
        } else if (curEx.type === "select") {
          exBody = curEx.items.map((it, i) => {
            const val = ansMap[i] || "";
            const res = chk?.perItem?.[i];
            const stCls = res ? (res.ok ? "is-right" : "is-wrong") : "";
            return `
              <div class="al-ou-order-row">
                <div style="font-size:13px;font-weight:700;margin-bottom:6px;">${esc(it.q)}</div>
                ${it.img ? `<img src="${esc(it.img)}" alt="${esc(it.q)}" style="display:block;max-width:100%;width:210px;margin:0 0 10px;border-radius:6px">` : ""}
                <select class="kp-select-blank ${stCls}" style="max-width:100%;font-size:13px;padding:6px 10px;" data-ou-sel="${i}">
                  <option value="">– Auswahl –</option>
                  ${it.opts.map(o => `<option value="${esc(o)}" ${val === o ? "selected" : ""}>${esc(o)}</option>`).join("")}
                </select>
                ${(res && !res.ok) || showSol ? `<div class="al-ou-sol">→ ${esc(it.ans)}</div>` : ""}
              </div>`;
          }).join("");
        } else {
          const clsOpts = curEx.options || ["positiv", "negativ"];
          const clsLabels = curEx.optionLabels || { positiv: "😊 positiv", negativ: "☹️ negativ" };
          exBody = curEx.items.map((it, i) => {
            const val = ansMap[i] || "";
            const res = chk?.perItem?.[i];
            return `
              <div class="al-ou-classify-row">
                <span style="flex:1;font-size:13px;">${esc(it.txt)}</span>
                <div style="display:flex;gap:6px;flex-shrink:0;">
                  ${clsOpts.map(opt => {
                    let cls = "al-ou-cls-btn";
                    if (res) {
                      if (opt === it.ans) cls += " is-right";
                      else if (val === opt) cls += " is-wrong";
                    } else if (val === opt) cls += " is-picked";
                    return `<button type="button" class="${cls}" data-ou-cls="${i}" data-ou-val="${esc(opt)}">${esc(clsLabels[opt] || opt)}</button>`;
                  }).join("")}
                </div>
                ${showSol && !res ? `<span class="kp-ans-hint">→ ${esc(it.ans)}</span>` : ""}
              </div>`;
          }).join("");
        }

        contentHtml = `
          <div style="display:flex;align-items:center;justify-content:space-between;gap:10px;flex-wrap:wrap;margin-bottom:10px;">
            <div class="al-ou-subtabs">
              ${exList.map(ex => {
                const isDone = Boolean(extraStore.onlineChecked[ex.id]?.solved);
                return `<button type="button" class="al-ad-btn ${ex.id === curEx.id ? "is-active-chip" : ""}" data-ou-switch="${esc(ex.id)}">
                  Übung ${ex.nr} (${esc(ex.kbRef)}) ${isDone ? "✓" : ""}
                </button>`;
              }).join("")}
            </div>
            <span class="kp-score-pill ${stats.solved === stats.total ? "ok" : ""}">Onlineübungen: ${stats.solved} / ${stats.total} gelöst</span>
          </div>

          <div class="al-gen-card" style="padding:14px 16px;">
            <div class="al-gen-card-head" style="margin-bottom:8px;">
              <div>
                <div style="font-size:11px;font-weight:800;color:var(--al-teal);">Klett Onlineübung ${curEx.nr} · ${esc(curEx.kbRef)} (S. ${curEx.kbPage})</div>
                <strong style="font-size:15.5px;">${esc(curEx.title)}</strong>
                <div style="font-size:12.5px;color:var(--shell-muted);margin-top:2px;">${esc(curEx.instruction)}</div>
              </div>
              <div style="display:flex;gap:6px;flex-wrap:wrap;">
                <button type="button" class="al-ad-btn" id="alOuJumpBook">Zur Buchseite →</button>
                <a href="${esc(curEx.klettUrl)}" target="_blank" rel="noopener" class="al-ad-btn" style="text-decoration:none;">↗ Original bei Klett</a>
              </div>
            </div>

            ${curEx.audio ? `<div class="al-ou-audio" style="margin:4px 0 12px;"><audio controls preload="none" src="${esc(curEx.audio)}" style="width:100%;max-width:520px;"></audio></div>` : ""}
            ${exBody}
          </div>
        `;
        footerHtml = `
          <div class="al-ex-footer">
            <div style="display:flex;gap:8px;flex-wrap:wrap;">
              <button type="button" class="al-btn-teal" id="alOuCheckBtn">✓ Prüfen</button>
              <button type="button" class="al-ad-btn" id="alOuSolBtn">${showSol ? "Lösung ausblenden" : "💡 Lösung anzeigen"}</button>
              <button type="button" class="al-ad-btn" id="alOuResetBtn">↺ Zurücksetzen</button>
            </div>
            ${chk ? `<span class="kp-score-pill ${chk.solved ? "ok" : "partial"}">${chk.right} / ${chk.total} richtig${chk.solved ? " ✓" : ""}</span>` : ""}
          </div>
        `;
      }
    } else if (genState.tab === "zusatz") {
      const em = DATA.extraMedia || {};
      const vl = em.verlagsliste;
      const clips = em.clipsOverview || [];
      const wsMods = em.wortschatzModules || [];
      const exList = DATA.onlineExercises || [];
      contentHtml = `
        ${vl ? `
        <div class="al-gen-card al-verlags-box">
          <div class="al-gen-card-head">
            <div>
              <div style="font-size:11px;font-weight:800;color:var(--al-teal);">allango Verlagsliste · ${vl.youtubeId ? "Bonus-Videoaktivität" : "Bonus-Aktivität mit Internetseite"}</div>
              <strong style="font-size:15px;">${vl.youtubeId ? "🎬" : "🌐"} ${esc(vl.title)} — ${esc(vl.subtitle)}</strong>
            </div>
            <div style="display:flex;gap:6px;flex-wrap:wrap;">
              ${vl.youtubeUrl ? `<a href="${esc(vl.youtubeUrl)}" target="_blank" rel="noopener" class="al-ad-btn" style="text-decoration:none;">↗ Auf YouTube</a>` : ""}
              <a href="${esc(vl.allangoListUrl)}" target="_blank" rel="noopener" class="al-ad-btn" style="text-decoration:none;">↗ Verlagsliste</a>
            </div>
          </div>
          <div style="margin:8px 0 12px;">
            ${!vl.youtubeId
              ? `<div class="al-yt-placeholder">
                   <div style="font-size:14px;font-weight:800;margin-bottom:4px;">${esc(vl.linkTitle || vl.subtitle)}</div>
                   <div style="font-size:12px;opacity:.85;margin-bottom:10px;">${esc(vl.linkNote || "Die Seite öffnet sich in einem neuen Tab (Internetverbindung erforderlich).")}</div>
                   <a href="${esc(vl.linkUrl)}" target="_blank" rel="noopener" class="al-btn-teal" style="text-decoration:none;display:inline-block;">↗ Seite öffnen</a>
                 </div>`
            : genState.ytLoaded
              ? `<div style="position:relative;padding-bottom:56.25%;height:0;overflow:hidden;border-radius:8px;background:#000;">
                   <iframe src="https://www.youtube-nocookie.com/embed/${esc(vl.youtubeId)}?autoplay=1" title="${esc(vl.subtitle)}" style="position:absolute;top:0;left:0;width:100%;height:100%;border:0;" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowfullscreen></iframe>
                 </div>`
              : `<div class="al-yt-placeholder">
                   <div style="font-size:14px;font-weight:800;margin-bottom:4px;">YouTube-Video: „Wie sind Sie heute drauf?“</div>
                   <div style="font-size:12px;opacity:.85;margin-bottom:10px;">Klicken Sie hier, um das offizielle Klett/YouTube-Video direkt einzubetten (Internetverbindung erforderlich).</div>
                   <button type="button" class="al-btn-teal" id="alLoadYtBtn">▶ Video hier laden</button>
                 </div>`
            }
          </div>
          <div style="display:flex;flex-direction:column;gap:6px;margin-bottom:10px;">
            ${vl.prompts.map(p => `
              <div class="t-line" data-gen-speak="${esc(p.txt + (p.bullets ? " " + p.bullets.join(" ") : ""))}">
                <span class="t-sp">${esc(p.nr)}</span>
                <div style="flex:1;">
                  <div>${esc(p.txt)}</div>
                  ${p.bullets ? `<ul style="margin:4px 0 0 16px;padding:0;font-size:12px;">${p.bullets.map(b => `<li>${esc(b)}</li>`).join("")}</ul>` : ""}
                </div>
              </div>
            `).join("")}
          </div>
          <label style="display:block;font-size:12px;font-weight:700;margin-bottom:4px;">${esc(vl.notesLabel || "Ihre Notizen zu Aufgabe 2–4:")}</label>
          <textarea id="alVerlagsNotes" class="kp-write-pad" rows="3" placeholder="${esc(vl.notesPlaceholder || "Notieren Sie hier Ihre Antworten zum Video ...")}">${esc(extraStore.verlagsNotes || "")}</textarea>
        </div>` : ""}

        ${clips.length ? `<div class="al-gen-card">
          <div class="al-gen-card-head">
            <strong>🎞️ Übersicht Clips · ${unitLabel}${em.clipsOverviewNote ? ` (${esc(em.clipsOverviewNote)})` : ""}</strong>
          </div>
          <div class="al-clips-table">
            ${clips.map(c => `
              <div class="al-clips-row">
                <div style="min-width:0;flex:1;">
                  <div style="font-weight:800;font-size:13px;">${esc(c.label)} · ${esc(c.title)} ${c.inPdf ? `<span class="al-search-res-tag">Clips-Übersicht PDF</span>` : ""}</div>
                  <div style="font-size:11.5px;color:var(--shell-muted);">${esc(c.kbRef)} (S. ${c.page}) · Dauer: ${esc(c.duration)}</div>
                </div>
                <div style="display:flex;gap:6px;flex-shrink:0;">
                  ${c.vidId ? `<button type="button" class="al-ad-btn" data-gen-vid="${esc(c.vidId)}">🎬 Player</button>` : ""}
                  ${c.allangoUrl ? `<a href="${esc(c.allangoUrl)}" target="_blank" rel="noopener" class="al-ad-btn" style="text-decoration:none;">↗ Allango</a>` : ""}
                </div>
              </div>
            `).join("")}
          </div>
        </div>` : ""}

        ${exList.length ? `<div class="al-gen-card">
          <div class="al-gen-card-head"><strong>📋 Übersicht Onlineübungen · ${unitLabel}</strong></div>
          <div class="al-clips-table">
            ${exList.map(ex => `
              <div class="al-clips-row">
                <div style="min-width:0;flex:1;">
                  <div style="font-weight:800;font-size:13px;">Onlineübung ${ex.nr} · ${esc(ex.title)}</div>
                  <div style="font-size:11.5px;color:var(--shell-muted);">${unitLabel}, ${esc(ex.kbRef)} (S. ${ex.kbPage})</div>
                </div>
                <button type="button" class="al-btn-teal" style="padding:5px 12px;font-size:12px;" data-ou-jump-tab="${esc(ex.id)}">Jetzt üben →</button>
              </div>
            `).join("")}
          </div>
        </div>` : ""}

        ${wsMods.length ? `<div class="al-gen-card">
          <div class="al-gen-card-head"><strong>🃏 Offizielle Klett „Wortschatz üben“-Module auf Allango</strong></div>
          <div class="al-clips-table">
            ${wsMods.map(m => `
              <div class="al-clips-row">
                <div style="min-width:0;flex:1;">
                  <div style="font-weight:800;font-size:13px;">${esc(m.title)}</div>
                  <div style="font-size:11.5px;color:var(--shell-muted);">${esc(m.detail)}</div>
                </div>
                <div style="display:flex;gap:6px;flex-shrink:0;">
                  ${m.deck || m.id === "ws_kb1c" || m.id === "ws_ub12a" || findKlettDeck("deck:" + m.id) ? `<button type="button" class="al-ad-btn" data-open-ws-mod="${esc(m.id)}">🎯 Hier üben</button>` : ""}
                  ${m.allangoUrl ? `<a href="${esc(m.allangoUrl)}" target="_blank" rel="noopener" class="al-ad-btn" style="text-decoration:none;">↗ Allango</a>` : ""}
                </div>
              </div>
            `).join("")}
          </div>
        </div>` : ""}
      `;
    } else if (genState.tab === "transcripts") {
      const tracks = Object.values(DATA.audioTracks).filter(tr => {
        const isUb = tr.code.startsWith("ÜB");
        if (genState.subFilter === "KB" && isUb) return false;
        if (genState.subFilter === "UB" && !isUb) return false;
        if (genState.subFilter === "VID") return false;
        if (q) {
          const text = `${tr.code} ${tr.title} ${(tr.transcript || []).map(l => `${l.sp} ${l.txt}`).join(" ")}`.toLowerCase();
          if (!text.includes(q)) return false;
        }
        return true;
      });
      const videos = (genState.subFilter === "KB" || genState.subFilter === "UB") ? [] : DATA.videoScenes.filter(v => {
        if (!q) return true;
        return `Szene ${v.nr} ${v.title} ${v.lines.map(l => `${l.sp} ${l.txt}`).join(" ")}`.toLowerCase().includes(q);
      });

      contentHtml = `
        <div style="display:flex;gap:6px;flex-wrap:wrap;margin-bottom:8px;">
          ${[["ALL", "Alle"], ["KB", "KB Audio"], ["UB", "ÜB Audio"], ["VID", "Videos"]].map(([k, lbl]) =>
            `<button type="button" class="al-ad-btn ${genState.subFilter === k ? "is-active-chip" : ""}" data-gen-sub="${k}">${lbl}</button>`
          ).join("")}
        </div>
        ${genState.subFilter !== "VID" ? `<div style="font-size:12px;color:var(--shell-muted);margin-bottom:10px;">Klicken Sie auf eine Audio-Zeile, um genau diesen Satz aus dem Original-MP3 abzuspielen (erneuter Klick pausiert).</div>` : ""}
        ${tracks.map(tr => `
          <div class="al-gen-card">
            <div class="al-gen-card-head">
              <strong>${esc(tr.code)} · ${esc(tr.title)}</strong>
              <button type="button" class="al-ad-btn" data-gen-play="${esc(tr.id)}">▶ Abspielen</button>
            </div>
            <div>${(tr.transcript || []).map((l, idx) => `<div class="t-line" data-audio-track="${esc(tr.id)}" data-line-idx="${idx}" data-seg-start="${l.start}" data-seg-end="${l.end}"><span class="t-line-play" aria-hidden="true">▶</span>${l.sp ? `<span class="t-sp">${esc(l.sp)}:</span>` : ""}<span style="flex:1;">${esc(l.txt)}</span><span class="t-line-time">${host.fmtTime ? host.fmtTime(l.start) : ""}</span></div>`).join("")}</div>
          </div>
        `).join("")}
        ${videos.map(v => `
          <div class="al-gen-card">
            <div class="al-gen-card-head">
              <strong>🎬 Szene ${esc(v.nr)} · ${esc(v.title)} (${esc(v.ref)})</strong>
              <button type="button" class="al-ad-btn" data-gen-vid="${esc(v.id)}">🎬 Im Video-Player</button>
            </div>
            <div>${(v.lines || []).map(l => v.src && typeof l.start === "number"
              ? `<div class="t-line" data-vid-jump="${esc(v.id)}" data-vid-start="${l.start}"><span class="t-line-play" aria-hidden="true">▶</span>${l.sp ? `<span class="t-sp">${esc(l.sp)}:</span>` : ""}<span style="flex:1;">${esc(l.txt)}</span><span class="t-line-time">${host.fmtTime ? host.fmtTime(l.start) : ""}</span></div>`
              : `<div class="t-line" data-gen-speak="${esc(l.txt)}">${l.sp ? `<span class="t-sp">${esc(l.sp)}:</span>` : ""}<span>${esc(l.txt)}</span></div>`).join("")}</div>
          </div>
        `).join("")}
      `;
    } else if (genState.tab === "solutions") {
      const tasks = DATA.allTasks.filter(t => {
        if (genState.subFilter === "KB" && t.source === "ÜB") return false;
        if (genState.subFilter === "UB" && t.source !== "ÜB") return false;
        if (q && !`${t.badge} ${t.title} ${t.solutionText || ""}`.toLowerCase().includes(q)) return false;
        return true;
      });
      contentHtml = `
        <div style="display:flex;gap:6px;flex-wrap:wrap;margin-bottom:12px;">
          ${[["ALL", "Alle (74)"], ["KB", "Kursbuch (KB)"], ["UB", "Übungsbuch (ÜB)"]].map(([k, lbl]) =>
            `<button type="button" class="al-ad-btn ${genState.subFilter === k ? "is-active-chip" : ""}" data-gen-sub="${k}">${lbl}</button>`
          ).join("")}
        </div>
        ${tasks.map(t => `
          <div class="al-gen-card">
            <div class="al-gen-card-head">
              <span><strong>${esc(t.badge.replace(/\s*·.*$/, ""))}</strong> · ${esc(t.title)} <span style="font-size:11px;color:var(--shell-muted);">(${esc(t.source)} S.${t.bookPage})</span></span>
              <button type="button" class="al-ad-btn" data-gen-jump="${esc(t.id)}">Öffnen →</button>
            </div>
            <div style="font-size:13px;white-space:pre-line;">${esc(t.solutionText || "(Freie / kommunikative Aufgabe)")}</div>
          </div>
        `).join("")}
      `;
    } else if (genState.tab === "glossary") {
      const words = DATA.vocabData.filter(w => !q || `${w.de} ${w.en} ${w.ar || ""} ${w.thema} ${w.ex}`.toLowerCase().includes(q));
      const showAr = genState.showAr || Boolean(host.isArabicShown?.());
      contentHtml = `
        <div style="display:flex;justify-content:space-between;align-items:center;gap:10px;margin-bottom:12px;flex-wrap:wrap;">
          <span style="font-size:12.5px;font-weight:700;color:var(--shell-muted);">${words.length} Einträge im Kapitelwortschatz</span>
          <div style="display:flex;align-items:center;gap:6px;">
            <button type="button" class="al-ad-btn al-ar-toggle ${showAr ? "is-active" : ""}" id="alGenArBtn" title="Arabische Übersetzung ein-/ausblenden">AR</button>
            <button type="button" class="al-btn-teal" id="alGenTrainGlossary">🎯 Mit dieser Auswahl üben</button>
          </div>
        </div>
        <div class="al-gloss-list">
          ${words.map(w => `
            <div class="al-gloss-row">
              <button type="button" class="al-ad-btn" data-gen-speak="${esc(w.speak || w.de)}" title="Vorlesen">🔊</button>
              <div style="min-width:0;flex:1;">
                <div style="font-weight:800;font-size:13.5px;">${esc(w.de)} <span style="font-weight:500;color:var(--al-teal);">— ${esc(w.en)}</span>${showAr && w.ar ? ` <span class="al-gloss-ar" dir="rtl">· ${esc(w.ar)}</span>` : ""}</div>
                <div style="font-size:11.5px;color:var(--shell-muted);">${esc(w.thema)} · Aufg. ${esc(w.aufgabe)}${w.ex ? ` · <em>${esc(w.ex)}</em>` : ""}</div>
              </div>
              <label style="display:flex;align-items:center;gap:4px;font-size:11.5px;font-weight:700;cursor:pointer;">
                <input type="checkbox" data-gen-known="${esc(w.id)}" ${st.knownWords[w.id] ? "checked" : ""}> Bekannt
              </label>
            </div>
          `).join("")}
        </div>
      `;
    } else if (genState.tab === "dach") {
      const DACH_PINS = host.DATA.extraMedia?.dachPins || [];
      const activePin = DACH_PINS.find(p => p.id === genState.selectedPin) || DACH_PINS[0] || { id: "", name: "", country: "", x: 0, y: 0, ref: "", title: "", desc: "" };
      contentHtml = `
        <div class="al-dach-wrap">
          <div class="al-dach-map-box">
            <svg viewBox="0 0 430 450" class="al-dach-svg" role="img" aria-label="Interaktive D-A-CH Landkarte">
              <defs>
                <linearGradient id="dachSea" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#dbeafe"/><stop offset="100%" stop-color="#eff6ff"/></linearGradient>
              </defs>
              <rect x="0" y="0" width="430" height="450" rx="10" fill="url(#dachSea)"/>
              <!-- Nord- & Ostsee Beschriftung -->
              <text x="58" y="34" font-size="11" fill="#0369a1" font-weight="700">Nordsee</text>
              <text x="242" y="34" font-size="11" fill="#0369a1" font-weight="700">Ostsee</text>
              <!-- Deutschland -->
              <path d="M168,38 L205,42 L248,68 L286,78 L302,135 L312,188 L266,216 L248,255 L268,288 L254,335 L202,344 L152,334 L126,338 L92,324 L94,268 L74,230 L68,176 L92,126 L108,84 L152,70 Z"
                    fill="#fef9c3" stroke="#ca8a04" stroke-width="2" stroke-linejoin="round"/>
              <!-- Österreich -->
              <path d="M158,342 L202,344 L254,335 L302,316 L354,314 L374,344 L356,386 L310,398 L256,396 L208,382 L152,374 Z"
                    fill="#fee2e2" stroke="#dc2626" stroke-width="2" stroke-linejoin="round"/>
              <!-- Schweiz -->
              <path d="M68,346 L118,336 L154,346 L150,382 L124,412 L74,406 L44,380 Z"
                    fill="#dcfce7" stroke="#16a34a" stroke-width="2" stroke-linejoin="round"/>
              <!-- Bodensee -->
              <ellipse cx="148" cy="340" rx="14" ry="6" fill="#93c5fd" stroke="#0284c7" stroke-width="1"/>
              <!-- Länder-Labels -->
              <text x="176" y="182" font-size="14" fill="#854d0e" font-weight="800" opacity="0.55">DEUTSCHLAND (D)</text>
              <text x="242" y="366" font-size="11.5" fill="#991b1b" font-weight="800" opacity="0.65">ÖSTERREICH (A)</text>
              <text x="66" y="392" font-size="11" fill="#166534" font-weight="800" opacity="0.65">SCHWEIZ (CH)</text>
              <!-- Interaktive Pins -->
              ${DACH_PINS.map(p => {
                const act = p.id === activePin.id;
                return `
                  <g class="al-dach-pin ${act ? "is-active" : ""}" data-dach-pin="${esc(p.id)}" transform="translate(${p.x},${p.y})" style="cursor:pointer;">
                    <circle r="${act ? 10 : 7}" fill="${act ? "#005F7F" : "#ffffff"}" stroke="${act ? "#0f172a" : "#005F7F"}" stroke-width="${act ? 2.5 : 2}"/>
                    <circle r="${act ? 4 : 2.5}" fill="${act ? "#facc15" : "#005F7F"}"/>
                    <text x="11" y="4" font-size="${act ? 11.5 : 10}" font-weight="${act ? 800 : 700}" fill="#0f172a" stroke="#ffffff" stroke-width="2.5" paint-order="stroke">${esc(p.name)}</text>
                  </g>`;
              }).join("")}
            </svg>
          </div>
          <div class="al-dach-info">
            <div style="font-size:11px;font-weight:800;color:var(--al-teal);text-transform:uppercase;letter-spacing:.04em;">${esc(activePin.country)} · ${esc(activePin.ref)}</div>
            <h3 style="margin:6px 0 8px;font-size:18px;">📍 ${esc(activePin.name)} — ${esc(activePin.title)}</h3>
            <p style="font-size:13.5px;line-height:1.55;margin:0 0 12px;color:var(--ink);">${esc(activePin.desc)}</p>
            <div style="display:flex;gap:8px;flex-wrap:wrap;margin-bottom:14px;">
              <button type="button" class="al-btn-teal" data-gen-speak="${esc(activePin.name + ": " + activePin.title + ". " + activePin.desc)}">🔊 Anhören</button>
              <button type="button" class="al-ad-btn" id="alDachJumpKiel">Zur Buchseite →</button>
            </div>
            <div style="font-size:11.5px;font-weight:700;color:var(--shell-muted);margin-bottom:6px;">Alle Orte in D-A-CH anklicken:</div>
            <div style="display:flex;flex-wrap:wrap;gap:5px;">
              ${DACH_PINS.map(p => `<button type="button" class="al-ad-btn ${p.id === activePin.id ? "is-active-chip" : ""}" data-dach-pin="${esc(p.id)}">${esc(p.name)}</button>`).join("")}
            </div>
          </div>
        </div>
      `;
    } else {
      const kurssprache = [
        ["Wie heißt das auf Deutsch?", "How do you say that in German?"],
        ["Was bedeutet das Wort …?", "What does the word … mean?"],
        ["Können Sie das bitte wiederholen?", "Could you repeat that, please?"],
        ["Können Sie bitte etwas langsamer sprechen?", "Could you speak a bit slower, please?"],
        ["Ich habe eine Frage zu Aufgabe …", "I have a question about exercise …"],
        ["Wie schreibt man das?", "How do you spell that?"],
        ["Entschuldigung, ich habe das nicht verstanden.", "Sorry, I didn't understand that."],
        ["Können wir das zusammen machen?", "Can we do this together?"]
      ];
      const dach = chapterMedia().dachFacts || []; // [title, text] pairs from the chapter data
      contentHtml = `
        <div class="al-gen-card">
          <div class="al-gen-card-head"><strong>💬 Kurssprache im Unterricht</strong></div>
          ${kurssprache.map(([de, en]) => `
            <div class="t-line" data-gen-speak="${esc(de)}">
              <span class="t-sp">🔊</span>
              <span><strong>${esc(de)}</strong> <span style="color:var(--shell-muted);">— ${esc(en)}</span></span>
            </div>`).join("")}
        </div>
        ${dach.length ? `<div class="al-gen-card">
          <div class="al-gen-card-head"><strong>🗺️ D-A-CH Landeskunde · ${unitLabel}</strong></div>
          ${dach.map(([title, desc]) => `
            <div class="t-line" data-gen-speak="${esc(title + ". " + desc)}">
              <span class="t-sp">🔊</span>
              <span><strong>${esc(title)}:</strong> ${esc(desc)}</span>
            </div>`).join("")}
        </div>` : ""}
      `;
    }

    modal.innerHTML = `
      <div class="al-ex-dialog" style="max-width:920px;height:min(88vh,780px);">
        <div class="al-ex-head">
          <strong style="font-size:16px;">Allgemeine Medien · ${unitLabel}</strong>
          <div style="display:flex;align-items:center;gap:8px;">
            <input type="search" id="alGenSearchInp" class="v2-search-input" style="width:220px;" value="${esc(genState.query)}" placeholder="Suchen ..." />
            <button type="button" class="al-ad-btn" id="alGenPrintBtn" title="Als PDF / Druckansicht exportieren">🖨️ Drucken / PDF</button>
            <button type="button" class="al-tb-icon-btn" id="alGenCloseBtn" aria-label="Schließen">✕</button>
          </div>
        </div>
        <div class="al-gen-tabs">
          ${[["online", `🌐 Onlineübungen (${(DATA.onlineExercises || []).length})`], ["zusatz", "✨ Zusatz & Clips"], ["transcripts", "Transkripte"], ["solutions", "Lösungen"], ["glossary", `Kapitelwortschatz (${(DATA.vocabData || []).length})`], ["kurssprache", "Kurssprache & Infos"], ["dach", "🗺️ D-A-CH Karte"]].filter(([k]) => k !== "dach" || (chapterMedia().dachPins || []).length).map(([k, lbl]) =>
            `<button type="button" class="al-sb-tab ${genState.tab === k ? "active" : ""}" data-gen-tab="${k}">${lbl}</button>`
          ).join("")}
        </div>
        <div class="al-ex-answer-zone" style="padding:16px 22px;overflow-y:auto;min-height:0;">
          ${contentHtml}
        </div>
        ${footerHtml}
      </div>
    `;
    modal.dataset.genKey = curKey;
    const zoneEl = modal.querySelector(".al-ex-answer-zone");
    if (zoneEl && prevScroll > 0) zoneEl.scrollTop = prevScroll;

    modal.querySelector("#alGenCloseBtn")?.addEventListener("click", () => { genState.open = false; renderGeneralModal(); });
    modal.querySelector("#alGenSearchInp")?.addEventListener("input", (e) => {
      genState.query = e.target.value;
      const pos = e.target.selectionStart;
      renderGeneralModal();
      const ni = modal.querySelector("#alGenSearchInp");
      if (ni) { ni.focus(); ni.setSelectionRange(pos, pos); }
    });
    modal.querySelectorAll("[data-gen-tab]").forEach(b => b.addEventListener("click", () => {
      genState.tab = b.getAttribute("data-gen-tab");
      genState.subFilter = "ALL";
      renderGeneralModal();
    }));
    modal.querySelectorAll("[data-gen-sub]").forEach(b => b.addEventListener("click", () => {
      genState.subFilter = b.getAttribute("data-gen-sub");
      renderGeneralModal();
    }));
    modal.querySelectorAll("[data-audio-track][data-seg-start]").forEach(el => el.addEventListener("click", () => {
      host.playAudioSegment?.(
        el.getAttribute("data-audio-track"),
        Number(el.getAttribute("data-seg-start")),
        Number(el.getAttribute("data-seg-end")),
        Number(el.getAttribute("data-line-idx"))
      );
    }));
    modal.querySelectorAll("[data-gen-speak]").forEach(b => b.addEventListener("click", () => {
      host.speakText(b.getAttribute("data-gen-speak"));
    }));
    modal.querySelectorAll("[data-gen-play]").forEach(b => b.addEventListener("click", () => {
      const aid = b.getAttribute("data-gen-play");
      genState.open = false;
      renderGeneralModal();
      host.playTrackGroup([aid], aid);
    }));
    modal.querySelectorAll("[data-gen-vid]").forEach(b => b.addEventListener("click", () => {
      const vid = b.getAttribute("data-gen-vid");
      genState.open = false;
      renderGeneralModal();
      openVideoDock(vid);
    }));
    modal.querySelectorAll("[data-vid-jump]").forEach(b => b.addEventListener("click", () => {
      const vid = b.getAttribute("data-vid-jump");
      const stSec = Number(b.getAttribute("data-vid-start"));
      genState.open = false;
      renderGeneralModal();
      openVideoDock(vid, isFinite(stSec) ? stSec : null);
    }));
    modal.querySelectorAll("[data-gen-jump]").forEach(b => b.addEventListener("click", () => {
      const tid = b.getAttribute("data-gen-jump");
      const t = DATA.tasksById[tid];
      genState.open = false;
      renderGeneralModal();
      if (t) host.jumpToPage(t.source === "ÜB" ? "UB" : "KB", t.bookPage, t.id);
    }));
    modal.querySelectorAll("[data-gen-known]").forEach(chk => chk.addEventListener("change", () => {
      const id = chk.getAttribute("data-gen-known");
      if (chk.checked) st.knownWords[id] = true;
      else delete st.knownWords[id];
      host.saveState();
    }));
    modal.querySelector("#alGenPrintBtn")?.addEventListener("click", () => {
      document.body.classList.add("print-general-modal");
      const cleanup = () => document.body.classList.remove("print-general-modal");
      window.addEventListener("afterprint", cleanup, { once: true });
      setTimeout(() => { window.print(); setTimeout(cleanup, 1200); }, 40);
    });
    modal.querySelectorAll("[data-dach-pin]").forEach(el => el.addEventListener("click", () => {
      genState.selectedPin = el.getAttribute("data-dach-pin");
      renderGeneralModal();
    }));
    modal.querySelector("#alDachJumpKiel")?.addEventListener("click", () => {
      genState.open = false;
      renderGeneralModal();
      const mapPage = genState.selectedPin === "dresden" ? 49 : (genState.selectedPin === "muenchen" ? 50 : 50);
      host.jumpToPage(genState.selectedPin === "muenchen" ? "UB" : "KB", mapPage);
    });
    modal.querySelector("#alGenArBtn")?.addEventListener("click", () => {
      const currentlyShown = genState.showAr || Boolean(host.isArabicShown?.());
      if (currentlyShown) {
        genState.showAr = false;
        if (host.isArabicShown?.()) host.setArabicShown(false);
      } else {
        genState.showAr = true;
      }
      renderGeneralModal();
    });
    modal.querySelector("#alGenTrainGlossary")?.addEventListener("click", () => {
      const words = DATA.vocabData.filter(w => !q || `${w.de} ${w.en} ${w.ar || ""} ${w.thema} ${w.ex}`.toLowerCase().includes(q));
      genState.open = false;
      renderGeneralModal();
      openVocabModal(words, q ? `Filter „${genState.query}“ (${words.length})` : `Kapitelwortschatz (${words.length})`);
    });

    // Onlineübungen 1–4 handlers
    const curOu = (DATA.onlineExercises || []).find(x => x.id === genState.activeOnlineId);
    let lastOuFocusIdx = 0;
    modal.querySelectorAll("[data-ou-switch]").forEach(b => b.addEventListener("click", (e) => {
      e.stopPropagation();
      genState.activeOnlineId = b.getAttribute("data-ou-switch");
      renderGeneralModal();
    }));
    modal.querySelectorAll("[data-ou-jump-tab]").forEach(b => b.addEventListener("click", (e) => {
      e.stopPropagation();
      genState.activeOnlineId = b.getAttribute("data-ou-jump-tab");
      genState.tab = "online";
      renderGeneralModal();
    }));
    if (curOu) {
      extraStore.onlineAns[curOu.id] = extraStore.onlineAns[curOu.id] || {};
      const ansMap = extraStore.onlineAns[curOu.id];
      modal.querySelectorAll("[data-ou-inp]").forEach(inp => {
        inp.addEventListener("focus", () => { lastOuFocusIdx = Number(inp.getAttribute("data-ou-inp")); });
        inp.addEventListener("input", () => {
          const i = Number(inp.getAttribute("data-ou-inp"));
          ansMap[i] = inp.value;
          saveExtraStore();
        });
      });
      modal.querySelectorAll("[data-ou-clr]").forEach(b => b.addEventListener("click", (e) => {
        e.stopPropagation();
        const i = Number(b.getAttribute("data-ou-clr"));
        ansMap[i] = "";
        saveExtraStore();
        renderGeneralModal();
      }));
      modal.querySelectorAll("[data-ou-tok]").forEach(b => b.addEventListener("click", (e) => {
        e.stopPropagation();
        const tok = b.getAttribute("data-ou-tok");
        const i = Number(b.getAttribute("data-ou-idx"));
        const curTxt = (ansMap[i] || "").trim();
        ansMap[i] = curTxt ? `${curTxt} ${tok}` : tok;
        saveExtraStore();
        renderGeneralModal();
      }));
      modal.querySelectorAll("[data-ou-wb]").forEach(b => b.addEventListener("click", (e) => {
        e.stopPropagation();
        const word = b.getAttribute("data-ou-wb");
        const inps = Array.from(modal.querySelectorAll("[data-ou-inp]"));
        let idx = lastOuFocusIdx;
        if (!inps[idx] || String(ansMap[idx] || "").trim()) {
          const empty = inps.find(el => !el.value.trim());
          idx = empty ? Number(empty.getAttribute("data-ou-inp")) : 0;
        }
        ansMap[idx] = word;
        saveExtraStore();
        renderGeneralModal();
      }));
      modal.querySelectorAll("[data-ou-sel]").forEach(sel => sel.addEventListener("change", () => {
        const i = Number(sel.getAttribute("data-ou-sel"));
        ansMap[i] = sel.value;
        saveExtraStore();
      }));
      modal.querySelectorAll("[data-ou-cls]").forEach(b => b.addEventListener("click", (e) => {
        e.stopPropagation();
        const i = Number(b.getAttribute("data-ou-cls"));
        const pickedVal = b.getAttribute("data-ou-val");
        ansMap[i] = pickedVal;
        saveExtraStore();
        const rowEl = b.closest(".al-ou-classify-row");
        if (rowEl) {
          rowEl.querySelectorAll("[data-ou-cls]").forEach(sib => {
            sib.classList.remove("is-right", "is-wrong");
            sib.classList.toggle("is-picked", sib.getAttribute("data-ou-val") === pickedVal);
          });
        }
      }));
      modal.querySelector("#alOuCheckBtn")?.addEventListener("click", (e) => {
        e.stopPropagation();
        extraStore.onlineChecked[curOu.id] = evaluateOnlineExercise(curOu);
        saveExtraStore();
        renderGeneralModal();
      });
      modal.querySelector("#alOuSolBtn")?.addEventListener("click", (e) => {
        e.stopPropagation();
        extraStore.onlineSol[curOu.id] = !extraStore.onlineSol[curOu.id];
        saveExtraStore();
        renderGeneralModal();
      });
      modal.querySelector("#alOuResetBtn")?.addEventListener("click", (e) => {
        e.stopPropagation();
        delete extraStore.onlineAns[curOu.id];
        delete extraStore.onlineChecked[curOu.id];
        delete extraStore.onlineSol[curOu.id];
        saveExtraStore();
        renderGeneralModal();
      });
      modal.querySelector("#alOuJumpBook")?.addEventListener("click", () => {
        genState.open = false;
        renderGeneralModal();
        host.jumpToPage("KB", curOu.kbPage, curOu.taskId);
      });
    }

    // Zusatz Tab handlers (Verlagsliste YouTube, Notes, Wortschatz module launchers)
    modal.querySelector("#alLoadYtBtn")?.addEventListener("click", (e) => {
      e.stopPropagation();
      genState.ytLoaded = true;
      renderGeneralModal();
    });
    modal.querySelector("#alVerlagsNotes")?.addEventListener("input", (e) => {
      extraStore.verlagsNotes = e.target.value;
      saveExtraStore();
    });
    modal.querySelectorAll("[data-open-ws-mod]").forEach(b => b.addEventListener("click", () => {
      const mid = b.getAttribute("data-open-ws-mod");
      genState.open = false;
      renderGeneralModal();
      const wsMod = (chapterMedia().wortschatzModules || []).find(x => x.id === mid) || {};
      if (findKlettDeck("deck:" + mid)) { openVocabTab("deck:" + mid); return; }
      openVocabTab((wsMod.deck || (mid === "ws_kb1c" ? "pics" : "opposites")) === "pics" ? "kb1c_pics" : "ub12a_opp");
    }));
    if (genState.tab === "transcripts") {
      host.syncTranscriptHighlight?.();
    }
  }

  /* ========================================================================
     GROUP 3A: Floating / Theatre Video Player Dock
     ======================================================================== */
  function stopVideoPlayback() {
    vidState.playing = false;
    clearTimeout(vidState.lineTimer);
    if ("speechSynthesis" in window) window.speechSynthesis.cancel();
    const vidEl = document.getElementById("alRealVideo");
    if (vidEl && !vidEl.paused) vidEl.pause();
  }

  function stepVideoLine() {
    if (!vidState.playing || vidState.hasVideoFile) return;
    const scene = host.DATA.videoScenes.find(s => s.id === vidState.activeId);
    const lines = scene?.lines || [];
    if (!lines.length || vidState.lineIdx >= lines.length) {
      vidState.playing = false;
      vidState.lineIdx = 0;
      renderVideoDock();
      return;
    }
    const ln = lines[vidState.lineIdx];
    renderVideoDock();
    clearTimeout(vidState.lineTimer);
    const durMs = Math.max(2200, Math.round((ln.txt.length * 68) / vidState.rate));
    if (!vidState.muted && "speechSynthesis" in window) {
      window.speechSynthesis.cancel();
      const u = new SpeechSynthesisUtterance(ln.txt);
      u.lang = "de-DE";
      u.rate = vidState.rate;
      let done = false;
      const adv = () => {
        if (done || !vidState.playing) return;
        done = true;
        vidState.lineIdx += 1;
        stepVideoLine();
      };
      u.onend = adv;
      u.onerror = adv;
      window.speechSynthesis.speak(u);
      vidState.lineTimer = setTimeout(adv, durMs + 2200);
    } else {
      vidState.lineTimer = setTimeout(() => {
        if (!vidState.playing) return;
        vidState.lineIdx += 1;
        stepVideoLine();
      }, durMs);
    }
  }

  function openVideoDock(vidId, startSec) {
    if (!host) return;
    if (typeof host.closeAudioDock === "function") host.closeAudioDock();
    const scenes = host.DATA.videoScenes;
    const found = scenes.find(s => s.id === vidId) || scenes[0];
    if (!found) return;
    stopVideoPlayback();
    vidState.open = true;
    vidState.minimized = false;
    vidState.activeId = found.id;
    vidState.lineIdx = 0;
    vidState.lastLineIdx = -1;
    vidState.pendingStart = (typeof startSec === "number" && isFinite(startSec)) ? Math.max(0, startSec) : null;
    vidState.hasVideoFile = Boolean(getSceneVideoSrc(found));
    renderVideoDock();
  }

  function renderVideoDock() {
    const dock = document.getElementById("alVideoDock");
    if (!dock || !host) return;
    if (!vidState.open) {
      dock.classList.add("hidden");
      return;
    }
    const scenes = host.DATA.videoScenes;
    const scene = scenes.find(s => s.id === vidState.activeId) || scenes[0];
    const lines = scene.lines || [];
    const curLine = lines[vidState.lineIdx] || lines[0];
    const sIdx = scenes.findIndex(s => s.id === scene.id);
    const videoSrc = getSceneVideoSrc(scene);
    vidState.hasVideoFile = Boolean(videoSrc);

    dock.classList.remove("hidden", "is-minimized", "is-theatre");
    if (vidState.minimized) {
      dock.classList.add("is-minimized");
      dock.innerHTML = `
        <div style="display:flex;align-items:center;justify-content:space-between;gap:10px;">
          <span style="font-size:12.5px;font-weight:800;">🎬 Szene ${esc(scene.nr)} · ${esc(scene.title)}</span>
          <div style="display:flex;gap:5px;">
            <button type="button" class="al-ad-btn" data-vid-act="toggleMin">Öffnen</button>
            <button type="button" class="al-ad-btn" data-vid-act="close">✕</button>
          </div>
        </div>
      `;
      bindVideoDockEvents(dock, scene, scenes, lines);
      return;
    }

    if (vidState.maximized) dock.classList.add("is-theatre");

    const pct = lines.length ? Math.round((vidState.lineIdx / Math.max(1, lines.length - 1)) * 100) : 0;
    const sceneTabs = scenes.map(s =>
      `<button type="button" class="al-ad-btn ${s.id === scene.id ? "is-active-chip" : ""}" data-vid-switch="${esc(s.id)}">Szene ${esc(s.nr)}</button>`
    ).join("");

    dock.innerHTML = `
      <div class="al-vd-head">
        <div class="al-vd-title-wrap">
          <div class="al-vd-title">🎬 Szene ${esc(scene.nr)} · ${esc(scene.title)}</div>
          <div class="al-vd-sub">Referenz: ${esc(scene.ref)}${scene.duration ? ` · ⏱ ${esc(scene.duration)}` : ""}</div>
        </div>
        <div class="al-vd-head-btns">
          ${vidState.hasVideoFile ? `<button type="button" class="al-ad-btn ${vidState.showTranscript ? "is-active-chip" : ""}" data-vid-act="toggleTranscript" title="Transkript ein-/ausblenden">📄 Text</button>` : ""}
          ${scene.allangoUrl ? `<a href="${esc(scene.allangoUrl)}" target="_blank" rel="noopener" class="al-ad-btn" style="text-decoration:none;" title="Originalvideo auf Allango abspielen">↗ Allango</a>` : ""}
          <label class="al-ad-btn" style="cursor:pointer;" title="Lokale MP4-Videodatei laden">
            📂 Video
            <input type="file" id="alVidFileInp" accept="video/*" style="display:none;" />
          </label>
          <button type="button" class="al-ad-btn" data-vid-act="toggleMin" title="Minimieren">–</button>
          <button type="button" class="al-ad-btn" id="alVidMaxBtn" data-vid-act="toggleMax" title="Theatermodus">${vidState.maximized ? "⤡" : "⤢"}</button>
          <button type="button" class="al-ad-btn" data-vid-act="close" title="Schließen">✕</button>
        </div>
      </div>

      <div style="display:flex;gap:4px;padding:6px 12px;border-bottom:1px solid var(--shell-border);flex-wrap:wrap;">
        ${sceneTabs}
      </div>

      <div class="al-vd-stage">
        ${vidState.hasVideoFile ? `
          <video id="alRealVideo" class="al-vd-video" controls playsinline preload="metadata" src="${esc(videoSrc)}"></video>
          <div class="al-vd-lines ${vidState.showTranscript ? "" : "hidden"}">
            ${lines.map((l, i) => `
              <button type="button" class="al-vid-line" data-vid-line="${i}" data-vid-start="${typeof l.start === "number" ? l.start : ""}">
                <span class="t-line-play" aria-hidden="true">▶</span>
                ${l.sp ? `<span class="t-sp">${esc(l.sp)}:</span>` : ""}
                <span style="flex:1;">${esc(l.txt)}</span>
                ${typeof l.start === "number" ? `<span class="t-line-time">${host.fmtTime ? host.fmtTime(l.start) : ""}</span>` : ""}
              </button>`).join("")}
          </div>
        ` : `
          <div class="al-vd-storyboard">
            <div class="al-vd-sb-badge">Interaktives Video-Storyboard · Dialog ${vidState.lineIdx + 1} / ${lines.length}</div>
            ${curLine ? `
              <div class="al-vd-sb-speaker">${esc(curLine.sp)}</div>
              <div class="al-vd-sb-text">${esc(curLine.txt)}</div>
            ` : ""}
          </div>
          <div class="al-vd-lines">
            ${lines.map((l, i) => `
              <button type="button" class="al-vid-line ${i === vidState.lineIdx ? "active" : ""}" data-vid-line="${i}">
                ${l.sp ? `<span class="t-sp">${esc(l.sp)}:</span>` : ""}<span>${esc(l.txt)}</span>
              </button>`).join("")}
          </div>
        `}
      </div>

      <div class="al-vd-controls">
        <button type="button" class="al-ad-btn" data-vid-act="prev" ${sIdx <= 0 ? "disabled" : ""}>⏮</button>
        <button type="button" class="al-play-circle" id="alVidPlayBtn" style="width:34px;height:34px;" data-vid-act="togglePlay">${vidState.playing ? "❚❚" : "▶"}</button>
        <button type="button" class="al-ad-btn" data-vid-act="next" ${sIdx >= scenes.length - 1 ? "disabled" : ""}>⏭</button>
        <button type="button" class="al-ad-btn" data-vid-act="rew">${vidState.hasVideoFile ? "-5s" : "-1"}</button>
        <button type="button" class="al-ad-btn" data-vid-act="fwd">${vidState.hasVideoFile ? "+5s" : "+1"}</button>
        ${vidState.hasVideoFile
          ? `<input type="range" class="al-ad-seek" id="alVidSeek" min="0" max="100" step="0.25" value="0" aria-label="Videoposition" style="min-width:52px;flex:1;" />
             <span class="al-ad-time" id="alVidTime" style="white-space:nowrap;">0:00 / ${esc(scene.duration || "--:--")}</span>`
          : `<input type="range" class="al-ad-seek" id="alVidSeek" min="0" max="${Math.max(0, lines.length - 1)}" value="${vidState.lineIdx}" aria-label="Dialogposition" style="min-width:52px;flex:1;" />
             <span class="al-ad-time" id="alVidTime">${pct}%</span>`}
        <button type="button" class="al-ad-btn" id="alVidRateBtn" data-vid-act="rate">${vidState.rate}×</button>
        <button type="button" class="al-ad-btn" id="alVidMuteBtn" data-vid-act="mute">${vidState.muted ? "🔇" : "🔊"}</button>
      </div>
    `;

    bindVideoDockEvents(dock, scene, scenes, lines);
    if (!vidState.hasVideoFile) {
      const activeRow = dock.querySelector(".al-vid-line.active");
      activeRow?.scrollIntoView({ block: "nearest" });
    }
  }

  function bindVideoDockEvents(dock, scene, scenes, lines) {
    const vEl = dock.querySelector("#alRealVideo");
    const fmtT = (s) => (host.fmtTime ? host.fmtTime(s) : "0:00");

    function syncRealVideoUi() {
      if (!vEl) return;
      const cur = vEl.currentTime || 0;
      const dur = vEl.duration || 0;
      const isPlayingNow = !vEl.paused && !vEl.ended;
      vidState.playing = isPlayingNow;
      const playBtn = dock.querySelector("#alVidPlayBtn");
      if (playBtn) playBtn.textContent = isPlayingNow ? "❚❚" : "▶";
      const seekEl = dock.querySelector("#alVidSeek");
      if (seekEl && dur > 0) seekEl.value = String((cur / dur) * 100);
      const timeEl = dock.querySelector("#alVidTime");
      if (timeEl) timeEl.textContent = `${fmtT(cur)} / ${dur > 0 ? fmtT(dur) : (scene.duration || "--:--")}`;

      const hiIdx = lines.findIndex(l => typeof l.start === "number" && typeof l.end === "number" && cur >= (l.start - 0.15) && cur < l.end);
      const changed = hiIdx !== vidState.lastLineIdx;
      vidState.lastLineIdx = hiIdx;
      if (hiIdx >= 0) vidState.lineIdx = hiIdx;

      let activeBtn = null;
      dock.querySelectorAll(".al-vid-line[data-vid-line]").forEach(btn => {
        const idx = Number(btn.getAttribute("data-vid-line"));
        const match = idx === hiIdx;
        btn.classList.toggle("active", match);
        const ico = btn.querySelector(".t-line-play");
        if (ico) ico.textContent = (match && isPlayingNow) ? "⏸" : "▶";
        if (match) activeBtn = btn;
      });
      if (changed && activeBtn && vidState.showTranscript) {
        activeBtn.scrollIntoView({ block: "nearest", behavior: "smooth" });
      }
    }

    if (vEl) {
      vEl.playbackRate = vidState.rate;
      vEl.muted = vidState.muted;
      vEl.addEventListener("loadedmetadata", () => {
        vEl.playbackRate = vidState.rate;
        vEl.muted = vidState.muted;
        if (vidState.pendingStart !== null) {
          const target = Math.min(vEl.duration || vidState.pendingStart, Math.max(0, vidState.pendingStart));
          vidState.pendingStart = null;
          vEl.currentTime = target;
          vEl.play().catch(() => {});
        }
        syncRealVideoUi();
      });
      vEl.addEventListener("play", syncRealVideoUi);
      vEl.addEventListener("pause", syncRealVideoUi);
      vEl.addEventListener("ended", syncRealVideoUi);
      vEl.addEventListener("timeupdate", syncRealVideoUi);
      vEl.addEventListener("seeked", syncRealVideoUi);
    }

    dock.querySelectorAll("[data-vid-switch]").forEach(b => b.addEventListener("click", () => {
      const nextId = b.getAttribute("data-vid-switch");
      const nextScene = scenes.find(s => s.id === nextId);
      stopVideoPlayback();
      vidState.activeId = nextId;
      vidState.lineIdx = 0;
      vidState.lastLineIdx = -1;
      vidState.pendingStart = null;
      vidState.hasVideoFile = Boolean(getSceneVideoSrc(nextScene));
      renderVideoDock();
    }));

    dock.querySelectorAll("[data-vid-line]").forEach(b => b.addEventListener("click", () => {
      const idx = Number(b.getAttribute("data-vid-line"));
      vidState.lineIdx = idx;
      if (vidState.hasVideoFile && vEl) {
        const rawSt = b.getAttribute("data-vid-start");
        const st = Number(rawSt);
        if (rawSt !== "" && rawSt !== null && isFinite(st)) {
          vEl.currentTime = Math.max(0, st);
          vEl.play().catch(() => {});
          syncRealVideoUi();
        }
        return;
      }
      if (vidState.playing) stepVideoLine();
      else {
        renderVideoDock();
        const l = lines[vidState.lineIdx];
        if (l) host.speakText(l.txt, vidState.rate);
      }
    }));

    dock.querySelector("#alVidSeek")?.addEventListener("input", (e) => {
      if (vidState.hasVideoFile && vEl) {
        if (vEl.duration > 0) {
          vEl.currentTime = (Number(e.target.value) / 100) * vEl.duration;
          syncRealVideoUi();
        }
        return;
      }
      vidState.lineIdx = Number(e.target.value);
      if (vidState.playing) stepVideoLine();
      else renderVideoDock();
    });

    dock.querySelector("#alVidFileInp")?.addEventListener("change", (e) => {
      const f = e.target.files && e.target.files[0];
      if (!f) return;
      stopVideoPlayback();
      if (vidState.customUrls[scene.id]) URL.revokeObjectURL(vidState.customUrls[scene.id]);
      vidState.customUrls[scene.id] = URL.createObjectURL(f);
      vidState.pendingStart = null;
      vidState.lastLineIdx = -1;
      vidState.hasVideoFile = true;
      renderVideoDock();
      showToast(`Video geladen: ${f.name}`);
    });

    dock.querySelectorAll("[data-vid-act]").forEach(b => b.addEventListener("click", () => {
      const act = b.getAttribute("data-vid-act");
      const sIdx = scenes.findIndex(s => s.id === scene.id);
      if (act === "close") {
        stopVideoPlayback();
        vidState.open = false;
        vidState.pendingStart = null;
        renderVideoDock();
      } else if (act === "toggleMin") {
        vidState.minimized = !vidState.minimized;
        renderVideoDock();
      } else if (act === "toggleMax") {
        vidState.maximized = !vidState.maximized;
        if (vidState.hasVideoFile && vEl) {
          dock.classList.toggle("is-theatre", vidState.maximized);
          b.textContent = vidState.maximized ? "⤡" : "⤢";
        } else {
          renderVideoDock();
        }
      } else if (act === "toggleTranscript") {
        vidState.showTranscript = !vidState.showTranscript;
        const linesBox = dock.querySelector(".al-vd-lines");
        if (linesBox) linesBox.classList.toggle("hidden", !vidState.showTranscript);
        b.classList.toggle("is-active-chip", vidState.showTranscript);
      } else if (act === "togglePlay") {
        if (vidState.hasVideoFile && vEl) {
          if (vEl.paused) vEl.play().catch(() => {});
          else vEl.pause();
          return;
        }
        vidState.playing = !vidState.playing;
        if (vidState.playing) stepVideoLine();
        else { stopVideoPlayback(); renderVideoDock(); }
      } else if (act === "prev" && sIdx > 0) {
        stopVideoPlayback();
        const prevScene = scenes[sIdx - 1];
        vidState.activeId = prevScene.id;
        vidState.lineIdx = 0;
        vidState.lastLineIdx = -1;
        vidState.pendingStart = null;
        vidState.hasVideoFile = Boolean(getSceneVideoSrc(prevScene));
        renderVideoDock();
      } else if (act === "next" && sIdx < scenes.length - 1) {
        stopVideoPlayback();
        const nextScene = scenes[sIdx + 1];
        vidState.activeId = nextScene.id;
        vidState.lineIdx = 0;
        vidState.lastLineIdx = -1;
        vidState.pendingStart = null;
        vidState.hasVideoFile = Boolean(getSceneVideoSrc(nextScene));
        renderVideoDock();
      } else if (act === "rew") {
        if (vidState.hasVideoFile && vEl) {
          vEl.currentTime = Math.max(0, (vEl.currentTime || 0) - 5);
          syncRealVideoUi();
          return;
        }
        vidState.lineIdx = Math.max(0, vidState.lineIdx - 1);
        if (vidState.playing) stepVideoLine(); else renderVideoDock();
      } else if (act === "fwd") {
        if (vidState.hasVideoFile && vEl) {
          vEl.currentTime = Math.min(vEl.duration || 9999, (vEl.currentTime || 0) + 5);
          syncRealVideoUi();
          return;
        }
        vidState.lineIdx = Math.min(Math.max(0, lines.length - 1), vidState.lineIdx + 1);
        if (vidState.playing) stepVideoLine(); else renderVideoDock();
      } else if (act === "rate") {
        const rates = [0.7, 0.8, 1, 1.2];
        vidState.rate = rates[(rates.indexOf(vidState.rate) + 1) % rates.length];
        if (vidState.hasVideoFile && vEl) {
          vEl.playbackRate = vidState.rate;
          b.textContent = `${vidState.rate}×`;
          return;
        }
        if (vidState.playing) stepVideoLine(); else renderVideoDock();
      } else if (act === "mute") {
        vidState.muted = !vidState.muted;
        if (vidState.hasVideoFile && vEl) {
          vEl.muted = vidState.muted;
          b.textContent = vidState.muted ? "🔇" : "🔊";
          return;
        }
        if (vidState.muted && "speechSynthesis" in window) window.speechSynthesis.cancel();
        renderVideoDock();
      }
    }));
  }

  /* ========================================================================
     GROUP 3D: Deep Link Copy & Offline PWA Cache Trigger
     ======================================================================== */
  function copyDeepLink() {
    const url = location.href;
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(url).then(
        () => showToast("Seiten-Link kopiert ✓"),
        () => showToast("Link: " + url)
      );
    } else {
      showToast("Link: " + url);
    }
  }

  function cacheOfflineNow() {
    if (location.protocol !== "http:" && location.protocol !== "https:") {
      showToast("Lokale Datei (file://) ist bereits offline verfügbar.");
      return;
    }
    if ("serviceWorker" in navigator && navigator.serviceWorker.controller) {
      navigator.serviceWorker.controller.postMessage({ type: "CACHE_CHAPTER", nr: NR });
      showToast(`${unitLabel} wird für die Offline-Nutzung gespeichert ✓`);
    } else {
      showToast("Offline-Cache aktiv, sobald die Seite über HTTPS/HTTP geladen ist.");
    }
  }

  document.addEventListener("click", (e) => {
    const pop = document.getElementById("alListPopover");
    if (pop && !pop.classList.contains("hidden") && !e.target.closest("#alListPopover") && !e.target.closest("[data-open-list-pop]")) {
      pop.classList.add("hidden");
    }
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      if (vocabState.open) { vocabState.open = false; renderVocabModal(); return; }
      if (genState.open) { genState.open = false; renderGeneralModal(); return; }
      const pm = document.getElementById("alProgressModal");
      if (pm && !pm.classList.contains("hidden")) { pm.classList.add("hidden"); return; }
      closeListPopover();
    }
  });

  window.BookStudioAddons = {
    init(h) { host = h; },
    reloadFromStorage() {
      listStore = loadListStore();
      extraStore = loadExtraStore();
      if (host) {
        host.renderSidebar();
        host.renderToolbar();
      }
      if (genState.open) renderGeneralModal();
    },
    showToast,
    openVocabModal,
    openVocabTab,
    openProgressModal,
    isBookmarked,
    toggleBookmark,
    openListPopover,
    renderBookmarksSidebar,
    renderListsSidebar,
    openGeneralModal,
    openOnlineExercise,
    getExtraStats,
    openVideoDock,
    copyDeepLink,
    cacheOfflineNow
  };
})();
