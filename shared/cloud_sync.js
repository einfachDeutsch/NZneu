(() => {
  "use strict";

  const SESSION_KEY = "netzwerk_cloud_session_v1";
  const CUSTOM_CFG_KEY = "netzwerk_supabase_cfg_v1";
  const META_SYNC_KEY = "netzwerk_cloud_meta_v1";
  const KNOWN_CHAPTER_KEYS = [
    "netzwerk_interactive_kap1_v1",
    "netzwerk_interactive_kap2_v1",
    "netzwerk_interactive_kap3_v1",
    "netzwerk_interactive_kap4_v1",
    "netzwerk_interactive_kap5_v1",
    "netzwerk_interactive_kap6_v1",
    "netzwerk_interactive_kap7_v1",
    "netzwerk_interactive_kap8_v1",
    "netzwerk_interactive_kap9_v1",
    "netzwerk_interactive_kap10_v1",
    "netzwerk_interactive_kap11_v1",
    "netzwerk_interactive_kap12_v1"
  ];

  const ICONS = {
    cloud: '<path d="M18 10h-1.26A8 8 0 1 0 9 20h9a5 5 0 0 0 0-10z"/>',
    user: '<path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/>',
    sync: '<polyline points="23 4 23 10 17 10"/><polyline points="1 20 1 14 7 14"/><path d="M3.51 9a9 9 0 0 1 14.85-3.36L23 10M1 14l4.64 4.36A9 9 0 0 0 20.49 15"/>',
    check: '<polyline points="20 6 9 17 4 12"/>',
    logout: '<path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/><polyline points="16 17 21 12 16 7"/><line x1="21" y1="12" x2="9" y2="12"/>',
    x: '<line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/>',
    settings: '<circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z"/>'
  };

  function ico(name, size = 15) {
    return `<svg class="ui-ico" width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ICONS[name] || ""}</svg>`;
  }

  function esc(str) {
    return String(str || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function readJsonLS(key, fallback = null) {
    try {
      const raw = localStorage.getItem(key);
      return raw ? JSON.parse(raw) : fallback;
    } catch {
      return fallback;
    }
  }

  function writeJsonLS(key, val) {
    try {
      if (val === null || val === undefined) localStorage.removeItem(key);
      else localStorage.setItem(key, JSON.stringify(val));
    } catch { /* ignore quota issues */ }
  }

  function normalizeBaseUrl(url) {
    return String(url || "").trim().replace(/\/+(?:rest|auth)\/v1\/?$/i, "").replace(/\/+$/, "");
  }

  function getConfig() {
    const custom = readJsonLS(CUSTOM_CFG_KEY, {}) || {};
    const baked = window.NETZWERK_CLOUD_CONFIG || {};
    const url = normalizeBaseUrl(custom.supabaseUrl || baked.supabaseUrl || "");
    const anonKey = String(custom.supabaseAnonKey || baked.supabaseAnonKey || "").trim();
    return {
      supabaseUrl: url,
      supabaseAnonKey: anonKey,
      hasCustom: Boolean(custom.supabaseUrl && custom.supabaseAnonKey),
      configured: Boolean(url && anonKey)
    };
  }

  function getSession() {
    return readJsonLS(SESSION_KEY, null);
  }

  function setSession(sess) {
    writeJsonLS(SESSION_KEY, sess);
    window.dispatchEvent(new Event("nw-session-change"));
  }

  let uiOpts = { triggerSelector: "#cloudAuthBtn", onRemoteApplied: null };
  let syncStatus = "idle"; // "idle" | "syncing" | "synced" | "error"
  let statusMsg = "";
  let pushTimer = null;
  let modalOpen = false;
  let authTab = "login"; // "login" | "signup"

  function listAllChapterKeys() {
    const keys = new Set(KNOWN_CHAPTER_KEYS);
    try {
      for (let i = 0; i < localStorage.length; i += 1) {
        const k = localStorage.key(i);
        if (k && (/^netzwerk_interactive_kap\d+_v\d+$/.test(k) || /^netzwerk_v2_(annots|lists|tries|extra|fc)_kap\d+$/.test(k))) keys.add(k);
      }
    } catch { /* ignore */ }
    return Array.from(keys);
  }

  function collectLocalBundle() {
    const chapters = {};
    for (const key of listAllChapterKeys()) {
      const val = readJsonLS(key, null);
      if (val && typeof val === "object") {
        chapters[key] = val;
      }
    }
    let lastChapter = "";
    try { lastChapter = localStorage.getItem("netzwerk_last_chapter") || ""; } catch { /* ignore */ }
    return {
      v: 1,
      updatedAt: Date.now(),
      lastChapter,
      chapters
    };
  }

  function mergeBundles(localB, cloudB) {
    const lCh = (localB && localB.chapters) || {};
    const cCh = (cloudB && cloudB.chapters) || {};
    const allKeys = Array.from(new Set([...Object.keys(lCh), ...Object.keys(cCh)]));
    const mergedChapters = {};
    let remoteChanged = false;
    let localChanged = false;

    for (const k of allKeys) {
      const lv = lCh[k];
      const cv = cCh[k];
      if (lv && !cv) {
        mergedChapters[k] = lv;
        localChanged = true;
      } else if (!lv && cv) {
        mergedChapters[k] = cv;
        remoteChanged = true;
      } else if (lv && cv) {
        const lt = Number(lv._updatedAt || 0);
        const ct = Number(cv._updatedAt || 0);
        if (ct > lt) {
          mergedChapters[k] = cv;
          remoteChanged = true;
        } else {
          mergedChapters[k] = lv;
          if (lt > ct) localChanged = true;
        }
      }
    }

    const lastCh = (cloudB && cloudB.updatedAt > (localB && localB.updatedAt || 0) && cloudB.lastChapter)
      ? cloudB.lastChapter
      : (localB && localB.lastChapter) || (cloudB && cloudB.lastChapter) || "";

    return {
      merged: {
        v: 1,
        updatedAt: Math.max(Number(localB && localB.updatedAt || 0), Number(cloudB && cloudB.updatedAt || 0), Date.now()),
        lastChapter: lastCh,
        chapters: mergedChapters
      },
      remoteChanged,
      localChanged
    };
  }

  function applyBundleToLocal(bundle) {
    if (!bundle || !bundle.chapters) return;
    for (const [key, val] of Object.entries(bundle.chapters)) {
      writeJsonLS(key, val);
    }
    if (bundle.lastChapter) {
      try { localStorage.setItem("netzwerk_last_chapter", String(bundle.lastChapter)); } catch { /* ignore */ }
    }
  }

  async function supaFetch(path, opts = {}) {
    const cfg = getConfig();
    if (!cfg.configured) throw new Error("Supabase nicht konfiguriert.");
    const url = `${cfg.supabaseUrl}${path}`;
    const headers = {
      "apikey": cfg.supabaseAnonKey,
      "Content-Type": "application/json",
      ...(opts.headers || {})
    };
    const res = await fetch(url, {
      method: opts.method || "GET",
      headers,
      body: opts.body ? JSON.stringify(opts.body) : undefined,
      keepalive: Boolean(opts.keepalive)
    });
    const text = await res.text();
    let json = null;
    try { json = text ? JSON.parse(text) : null; } catch { json = null; }
    if (!res.ok) {
      const errMsg = (json && (json.error_description || json.msg || json.message || json.error)) || `HTTP ${res.status}`;
      const err = new Error(errMsg);
      err.status = res.status;
      throw err;
    }
    return json;
  }

  async function ensureFreshSession() {
    let sess = getSession();
    if (!sess || !sess.access_token) return null;
    const nowSec = Math.floor(Date.now() / 1000);
    if (sess.expires_at && sess.expires_at - 90 > nowSec) {
      return sess;
    }
    if (!sess.refresh_token) return sess;
    try {
      const refreshed = await supaFetch("/auth/v1/token?grant_type=refresh_token", {
        method: "POST",
        body: { refresh_token: sess.refresh_token }
      });
      if (refreshed && refreshed.access_token) {
        const nextSess = {
          access_token: refreshed.access_token,
          refresh_token: refreshed.refresh_token || sess.refresh_token,
          expires_at: refreshed.expires_at || (Math.floor(Date.now() / 1000) + Number(refreshed.expires_in || 3600)),
          user: refreshed.user || sess.user
        };
        if (getSession()?.refresh_token !== sess.refresh_token) return getSession();
        setSession(nextSess);
        return nextSess;
      }
    } catch {
      /* keep existing token; caller will handle 401 if invalid */
    }
    return sess;
  }

  async function signIn(email, password) {
    const data = await supaFetch("/auth/v1/token?grant_type=password", {
      method: "POST",
      body: { email: String(email || "").trim(), password }
    });
    if (!data || !data.access_token || !data.user) {
      throw new Error("Anmeldung fehlgeschlagen.");
    }
    const sess = {
      access_token: data.access_token,
      refresh_token: data.refresh_token,
      expires_at: data.expires_at || (Math.floor(Date.now() / 1000) + Number(data.expires_in || 3600)),
      user: { id: data.user.id, email: data.user.email }
    };
    setSession(sess);
    await syncNow("signin");
    return sess;
  }

  async function signUp(email, password) {
    const data = await supaFetch("/auth/v1/signup", {
      method: "POST",
      body: { email: String(email || "").trim(), password }
    });
    if (data && data.access_token && data.user) {
      const sess = {
        access_token: data.access_token,
        refresh_token: data.refresh_token,
        expires_at: data.expires_at || (Math.floor(Date.now() / 1000) + Number(data.expires_in || 3600)),
        user: { id: data.user.id, email: data.user.email }
      };
      setSession(sess);
      await syncNow("signup");
      return { sess, needsConfirm: false };
    }
    return { sess: null, needsConfirm: true };
  }

  async function signOut() {
    const sess = getSession();
    const cfg = getConfig();
    if (cfg.configured && sess && sess.access_token) {
      try {
        await supaFetch("/auth/v1/logout", {
          method: "POST",
          headers: { Authorization: `Bearer ${sess.access_token}` }
        });
      } catch { /* ignore remote logout failure */ }
    }
    setSession(null);
    syncStatus = "idle";
    statusMsg = "Abgemeldet (lokaler Stand bleibt erhalten).";
    updateTriggerUI();
    renderModalBody();
  }

  async function syncNow(reason = "manual", opts = {}) {
    const cfg = getConfig();
    if (!cfg.configured) return { ok: false, reason: "not_configured" };
    const sess = await ensureFreshSession();
    if (!sess || !sess.access_token || !sess.user || !sess.user.id) {
      return { ok: false, reason: "signed_out" };
    }

    syncStatus = "syncing";
    updateTriggerUI();

    try {
      const authHeaders = { Authorization: `Bearer ${sess.access_token}` };
      const rows = await supaFetch(
        `/rest/v1/user_progress?user_id=eq.${encodeURIComponent(sess.user.id)}&select=data,updated_at`,
        { method: "GET", headers: authHeaders }
      );
      const remoteRow = Array.isArray(rows) && rows.length ? rows[0] : null;
      const cloudBundle = remoteRow && remoteRow.data ? remoteRow.data : null;
      const localBundle = collectLocalBundle();
      const { merged, remoteChanged, localChanged } = mergeBundles(localBundle, cloudBundle);

      if (remoteChanged) {
        applyBundleToLocal(merged);
        if (typeof uiOpts.onRemoteApplied === "function") {
          uiOpts.onRemoteApplied(merged);
        }
      }

      if (!cloudBundle || localChanged || reason === "push" || reason === "manual") {
        await supaFetch("/rest/v1/user_progress", {
          method: "POST",
          headers: {
            ...authHeaders,
            "Prefer": "resolution=merge-duplicates,return=minimal"
          },
          body: {
            user_id: sess.user.id,
            data: merged,
            updated_at: new Date().toISOString()
          },
          keepalive: Boolean(opts.keepalive)
        });
      }

      const nowStr = new Date().toLocaleTimeString("de-DE", { hour: "2-digit", minute: "2-digit" });
      writeJsonLS(META_SYNC_KEY, { lastSyncAt: Date.now(), lastSyncLabel: nowStr });
      syncStatus = "synced";
      statusMsg = `Synchronisiert um ${nowStr} Uhr`;
      updateTriggerUI();
      if (modalOpen) renderModalBody();
      return { ok: true, remoteChanged };
    } catch (err) {
      syncStatus = "error";
      statusMsg = err && err.message ? err.message : "Synchronisation fehlgeschlagen.";
      if (err && err.status === 401) {
        setSession(null);
        statusMsg = "Sitzung abgelaufen — bitte erneut anmelden.";
      }
      updateTriggerUI();
      if (modalOpen) renderModalBody();
      return { ok: false, error: statusMsg };
    }
  }

  function notifyLocalSave() {
    const sess = getSession();
    const cfg = getConfig();
    if (!cfg.configured || !sess || !sess.access_token) return;
    syncStatus = "syncing";
    updateTriggerUI();
    clearTimeout(pushTimer);
    pushTimer = setTimeout(() => {
      syncNow("push");
    }, 1100);
  }

  function updateTriggerUI() {
    const btn = document.querySelector(uiOpts.triggerSelector);
    if (!btn) return;
    const cfg = getConfig();
    const sess = getSession();

    if (sess && sess.user && sess.user.email) {
      const shortMail = sess.user.email.split("@")[0];
      const dotCls = syncStatus === "syncing" ? "syncing" : syncStatus === "error" ? "error" : "online";
      const label = syncStatus === "syncing" ? "Sync..." : shortMail;
      btn.classList.add("is-signed-in");
      btn.innerHTML = `<span class="cloud-dot ${dotCls}" aria-hidden="true"></span>${ico("user", 14)}<span class="cloud-btn-txt">${esc(label)}</span>`;
      btn.title = statusMsg || `Angemeldet als ${sess.user.email}`;
    } else if (cfg.configured) {
      btn.classList.remove("is-signed-in");
      btn.innerHTML = `${ico("cloud", 15)}<span class="cloud-btn-txt">Anmelden</span>`;
      btn.title = "Mit Konto anmelden & Lernstand geräteübergreifend synchronisieren";
    } else {
      btn.classList.remove("is-signed-in");
      btn.innerHTML = `${ico("cloud", 15)}<span class="cloud-btn-txt">Cloud-Sync</span>`;
      btn.title = "Konto-Login & Cross-Device Sync einrichten";
    }
  }

  function ensureModalEl() {
    let el = document.getElementById("cloudAuthModal");
    if (!el) {
      el = document.createElement("div");
      el.id = "cloudAuthModal";
      el.className = "modal-backdrop";
      el.innerHTML = `
        <div class="modal-box cloud-modal-box" role="dialog" aria-modal="true" aria-labelledby="cloudModalTitle">
          <div class="cloud-modal-head">
            <div style="display:flex;align-items:center;gap:8px;">
              <span class="cloud-modal-badge">${ico("cloud", 16)}</span>
              <div>
                <h3 id="cloudModalTitle" style="margin:0;font-size:16px;">Konto &amp; Geräte-Sync</h3>
                <div style="font-size:12px;color:var(--text-muted);">Lernstand sicher auf Handy, Tablet &amp; PC synchron halten</div>
              </div>
            </div>
            <button type="button" class="icon-btn" id="cloudModalCloseBtn" aria-label="Schließen">${ico("x", 16)}</button>
          </div>
          <div id="cloudModalBody"></div>
        </div>`;
      document.body.appendChild(el);
      el.querySelector("#cloudModalCloseBtn").addEventListener("click", closeModal);
      el.addEventListener("click", (e) => { if (e.target === el) closeModal(); });
      document.addEventListener("keydown", (e) => {
        if (e.key === "Escape" && modalOpen) closeModal();
      });
    }
    return el;
  }

  function renderConfigSectionHtml(cfg) {
    return `
      <details class="cloud-setup-details" ${!cfg.configured ? "open" : ""}>
        <summary>${ico("settings", 14)} Supabase-Verbindung ${cfg.configured ? "(aktiv)" : "einrichten"}</summary>
        <div class="cloud-setup-inner">
          <p class="cloud-hint">
            Tragen Sie Project URL &amp; Anon Public Key aus Ihrem kostenlosen Supabase-Projekt ein (oder hinterlegen Sie diese fest in <code>shared/cloud_config.js</code>).
          </p>
          <label class="cloud-field">
            <span>Supabase Project URL</span>
            <input type="url" id="cloudUrlInput" value="${esc(cfg.supabaseUrl)}" placeholder="https://xxxx.supabase.co" autocomplete="off" />
          </label>
          <label class="cloud-field">
            <span>Supabase Anon Key</span>
            <input type="text" id="cloudKeyInput" value="${esc(cfg.supabaseAnonKey)}" placeholder="eyJhbGci..." autocomplete="off" />
          </label>
          <div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:4px;">
            <button type="button" class="btn-primary" id="cloudSaveCfgBtn">${ico("check", 14)} Verbindung speichern</button>
            ${cfg.hasCustom ? `<button type="button" class="btn-secondary" id="cloudResetCfgBtn">Lokale Keys löschen</button>` : ""}
          </div>
        </div>
      </details>`;
  }

  function renderModalBody() {
    const el = ensureModalEl();
    const body = el.querySelector("#cloudModalBody");
    const cfg = getConfig();
    const sess = getSession();
    const meta = readJsonLS(META_SYNC_KEY, {}) || {};

    let statusBanner = "";
    if (statusMsg) {
      const cls = syncStatus === "error" ? "partial" : "ok";
      statusBanner = `<div class="task-feedback ${cls}" style="margin-bottom:10px;display:block;">${esc(statusMsg)}</div>`;
    }

    if (sess && sess.user && sess.user.email) {
      const chapters = collectLocalBundle().chapters;
      const chCount = Object.keys(chapters).length;
      body.innerHTML = `
        ${statusBanner}
        <div class="cloud-account-card">
          <div class="cloud-avatar">${ico("user", 20)}</div>
          <div style="min-width:0;flex:1;">
            <div style="font-weight:800;font-size:14px;overflow:hidden;text-overflow:ellipsis;">${esc(sess.user.email)}</div>
            <div style="font-size:12px;color:var(--text-muted);">
              ${meta.lastSyncLabel ? `Letzte Synchronisation: ${esc(meta.lastSyncLabel)} Uhr` : "Bereit zur Synchronisation"} · ${chCount} Kapitel lokal
            </div>
          </div>
          <span class="cloud-pill-live">${syncStatus === "syncing" ? "Sync..." : "Verbunden"}</span>
        </div>
        <div style="display:flex;gap:8px;flex-wrap:wrap;margin:12px 0;">
          <button type="button" class="btn-primary" id="cloudSyncNowBtn">${ico("sync", 14)} Jetzt synchronisieren</button>
          <button type="button" class="btn-secondary" id="cloudLogoutBtn">${ico("logout", 14)} Abmelden</button>
        </div>
        ${renderConfigSectionHtml(cfg)}`;

      body.querySelector("#cloudSyncNowBtn").addEventListener("click", () => {
        statusMsg = "";
        syncNow("manual");
      });
      body.querySelector("#cloudLogoutBtn").addEventListener("click", () => {
        signOut();
      });
    } else {
      body.innerHTML = `
        ${statusBanner}
        ${cfg.configured ? `
          <div class="cloud-auth-tabs">
            <button type="button" class="cloud-tab-btn ${authTab === "login" ? "active" : ""}" data-cloud-tab="login">Anmelden</button>
            <button type="button" class="cloud-tab-btn ${authTab === "signup" ? "active" : ""}" data-cloud-tab="signup">Konto erstellen</button>
          </div>
          <form id="cloudAuthForm" class="cloud-form">
            <label class="cloud-field">
              <span>E-Mail-Adresse</span>
              <input type="email" id="cloudEmailInp" required placeholder="name@beispiel.de" autocomplete="email" />
            </label>
            <label class="cloud-field">
              <span>Passwort</span>
              <input type="password" id="cloudPassInp" required minlength="6" placeholder="Mindestens 6 Zeichen" autocomplete="${authTab === "login" ? "current-password" : "new-password"}" />
            </label>
            <button type="submit" class="btn-primary" id="cloudSubmitBtn" style="width:100%;justify-content:center;padding:10px;">
              ${authTab === "login" ? "Anmelden &amp; synchronisieren" : "Kostenloses Konto erstellen"}
            </button>
          </form>
        ` : `<div class="cloud-unconfigured-note">Noch keine Cloud-Verbindung hinterlegt. Für kostenlosen Geräte-Sync zuerst unten Ihre Supabase-Daten eintragen (Anleitung in <code>README.md</code>).</div>`}
        ${renderConfigSectionHtml(cfg)}`;

      body.querySelectorAll("[data-cloud-tab]").forEach(b => {
        b.addEventListener("click", () => {
          authTab = b.getAttribute("data-cloud-tab");
          statusMsg = "";
          renderModalBody();
        });
      });

      const form = body.querySelector("#cloudAuthForm");
      if (form) {
        form.addEventListener("submit", async (e) => {
          e.preventDefault();
          const email = body.querySelector("#cloudEmailInp").value.trim();
          const pass = body.querySelector("#cloudPassInp").value;
          const submitBtn = body.querySelector("#cloudSubmitBtn");
          submitBtn.disabled = true;
          submitBtn.textContent = "Bitte warten ...";
          statusMsg = "";
          try {
            if (authTab === "login") {
              await signIn(email, pass);
              syncStatus = "synced";
              statusMsg = "Erfolgreich angemeldet und synchronisiert.";
            } else {
              const res = await signUp(email, pass);
              if (res.needsConfirm) {
                syncStatus = "synced";
                statusMsg = "Konto erstellt! Bitte prüfen Sie Ihr E-Mail-Postfach zur Bestätigung.";
              } else {
                syncStatus = "synced";
                statusMsg = "Konto erstellt und direkt angemeldet.";
              }
            }
          } catch (err) {
            syncStatus = "error";
            statusMsg = err && err.message ? err.message : "Anmeldung fehlgeschlagen.";
          }
          renderModalBody();
          updateTriggerUI();
        });
      }
    }

    const saveCfgBtn = body.querySelector("#cloudSaveCfgBtn");
    if (saveCfgBtn) {
      saveCfgBtn.addEventListener("click", () => {
        const u = normalizeBaseUrl(body.querySelector("#cloudUrlInput").value);
        const k = String(body.querySelector("#cloudKeyInput").value || "").trim();
        if (!u || !k) {
          syncStatus = "error";
          statusMsg = "Bitte sowohl Supabase URL als auch Anon Key angeben.";
          renderModalBody();
          return;
        }
        writeJsonLS(CUSTOM_CFG_KEY, { supabaseUrl: u, supabaseAnonKey: k });
        syncStatus = "idle";
        statusMsg = "Supabase-Verbindung gespeichert. Jetzt anmelden oder Konto erstellen.";
        updateTriggerUI();
        renderModalBody();
      });
    }
    const resetCfgBtn = body.querySelector("#cloudResetCfgBtn");
    if (resetCfgBtn) {
      resetCfgBtn.addEventListener("click", () => {
        writeJsonLS(CUSTOM_CFG_KEY, null);
        statusMsg = "Lokale Verbindungsdaten entfernt.";
        updateTriggerUI();
        renderModalBody();
      });
    }
  }

  function openModal() {
    modalOpen = true;
    const el = ensureModalEl();
    renderModalBody();
    el.classList.add("open");
  }

  function closeModal() {
    modalOpen = false;
    const el = document.getElementById("cloudAuthModal");
    if (el) el.classList.remove("open");
  }

  let initialized = false;
  function init(options = {}) {
    uiOpts = { ...uiOpts, ...options };
    const trig = document.querySelector(uiOpts.triggerSelector);
    if (trig && !trig.dataset.cloudBound) {
      trig.dataset.cloudBound = "1";
      trig.addEventListener("click", openModal);
    }
    updateTriggerUI();

    if (!initialized) {
      initialized = true;
      window.addEventListener("visibilitychange", () => {
        if (document.visibilityState === "hidden" && getSession()) {
          syncNow("push", { keepalive: true });
        } else if (document.visibilityState === "visible" && getSession()) {
          syncNow("resume");
        }
      });
      window.addEventListener("focus", () => {
        if (getSession()) syncNow("focus");
      });
    }

    if (getSession() && getConfig().configured) {
      syncNow("boot");
    }
  }

  window.NetzwerkCloud = {
    init,
    openModal,
    closeModal,
    notifyLocalSave,
    syncNow,
    signIn,
    signUp,
    signOut,
    getConfig,
    getSession,
    ensureFreshSession,
    mergeBundles
  };
})();
