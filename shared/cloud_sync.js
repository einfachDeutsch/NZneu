(() => {
  "use strict";

  const SESSION_KEY = "netzwerk_cloud_session_v1";
  const CUSTOM_CFG_KEY = "netzwerk_supabase_cfg_v1";
  const META_SYNC_KEY = "netzwerk_cloud_meta_v1";
  const BASE_KEY = "netzwerk_cloud_base_v1";   // fingerprints of the last synced state (three-way merge)
  const OWNER_KEY = "netzwerk_cloud_owner_v1"; // account the progress on this device belongs to
  const STASH_PREFIX = "netzwerk_stash_";      // progress set aside for another account / for use without account
  const LAST_KEY = "netzwerk_last_chapter";
  const SYNC_RE = /^netzwerk_(interactive_kap\d+_v\d+|v2_(annots|lists|tries|extra|fc|review)_kap\d+)$/;
  // Everything that is personal progress on this device (also the parts that are not synced).
  const PERSONAL_RE = /^netzwerk_(interactive_kap\d+_v\d+(_board)?|v2_(annots|lists|tries|extra|fc|review|ui)_kap\d+|today_v1)$/;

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

  function storageKeys(re) {
    const keys = [];
    try {
      for (let i = 0; i < localStorage.length; i += 1) {
        const k = localStorage.key(i);
        if (k && re.test(k)) keys.push(k);
      }
    } catch { /* ignore */ }
    return keys;
  }
  function readRaw(key) { try { return localStorage.getItem(key); } catch { return null; } }
  function writeRaw(key, raw) {
    try {
      if (raw === null || raw === undefined) localStorage.removeItem(key); else localStorage.setItem(key, raw);
      return true;
    } catch { return false; }
  }

  const isReview = key => /^netzwerk_v2_review_/.test(key);
  // "Wiederholen" also stores what is open on this device; only the results travel.
  const shared = (key, val) => isReview(key) ? { weak: val.weak || {}, testBest: val.testBest ?? null, _updatedAt: val._updatedAt || 0 } : val;

  function collectLocalBundle() {
    const chapters = {};
    for (const key of storageKeys(SYNC_RE)) {
      const val = readJsonLS(key, null);
      if (val && typeof val === "object") chapters[key] = shared(key, val);
    }
    return { v: 2, updatedAt: Date.now(), lastChapter: readRaw(LAST_KEY) || "", chapters };
  }

  // ---------- Three-way merge ----------
  // Compares this device, the cloud and the fingerprints of the last sync, exercise by exercise
  // (card by card, word by word, stroke by stroke). So work done on two devices is added up,
  // and something deleted on one device stays deleted.
  const isObj = v => Boolean(v) && typeof v === "object" && !Array.isArray(v);
  function stable(v) {   // same text for the same content; the database changes the order of the keys
    if (Array.isArray(v)) return "[" + v.map(stable).join(",") + "]";
    if (isObj(v)) return "{" + Object.keys(v).filter(k => v[k] !== undefined).sort().map(k => JSON.stringify(k) + ":" + stable(v[k])).join(",") + "}";
    return JSON.stringify(v === undefined ? null : v);
  }
  function hash(str) {
    let a = 0xdeadbeef, b = 0x41c6ce57;
    for (let i = 0; i < str.length; i += 1) {
      const c = str.charCodeAt(i);
      a = Math.imul(a ^ c, 2654435761); b = Math.imul(b ^ c, 1597334677);
    }
    a = Math.imul(a ^ (a >>> 16), 2246822507) ^ Math.imul(b ^ (b >>> 13), 3266489909);
    b = Math.imul(b ^ (b >>> 16), 2246822507) ^ Math.imul(a ^ (a >>> 13), 3266489909);
    return (4294967296 * (2097151 & b) + (a >>> 0)).toString(36);
  }
  const sameStore = (a, b) => stable({ ...a, _updatedAt: 0 }) === stable({ ...b, _updatedAt: 0 });
  // Annotations and lists are merged down to the single stroke / entry, everything else in two steps (area, exercise).
  const isDeep = key => /^netzwerk_v2_(annots|lists)_/.test(key);
  const itemKey = x => isObj(x) && x.id != null ? "#" + x.id : "=" + hash(stable(x));
  function childrenOf(v, deep, depth, name = "") {   // null: compared as a whole
    if (Array.isArray(v)) return deep && depth > 0 ? v.map(x => [itemKey(x), x]) : null;
    if (!isObj(v)) return null;
    // a single stroke, note or text is one piece
    if (deep ? /^[#=]/.test(name) && !Array.isArray(v.items) : depth > 1) return null;
    return Object.entries(v).filter(([k]) => !(depth === 0 && k === "_updatedAt"));
  }
  function fingerprints(key, store) {
    const out = {}, deep = isDeep(key);
    const walk = (v, path, depth, name) => {
      const kids = childrenOf(v, deep, depth, name);
      if (kids) kids.forEach(([k, x]) => walk(x, path + "\u0001" + k, depth + 1, k));
      else out[hash(path)] = hash(stable(v));
    };
    walk(store, "", 0, "");
    return out;
  }

  // Both devices changed the same piece: "l" keeps this device, "c" the cloud, { val } a combination.
  function resolveConflict(key, path, l, c, L, Cl) {
    const newer = Number(L._updatedAt || 0) >= Number(Cl._updatedAt || 0) ? "l" : "c";
    const [area, id] = path;
    if (l === undefined) return "c";
    if (c === undefined) return "l";
    if (/_interactive_/.test(key) && ["answers", "checked", "shownSol"].includes(area)) {
      const a = Boolean(L.checked?.[id]?.solved), b = Boolean(Cl.checked?.[id]?.solved);
      return a === b ? newer : a ? "l" : "c";   // a solved exercise stays solved, with its answers
    }
    if (/_v2_tries_/.test(key) || (isReview(key) && area === "testBest")) return Number(l || 0) >= Number(c || 0) ? "l" : "c";
    if (/_v2_fc_/.test(key) && area === "cards") {
      const d = (l.reps || 0) - (c.reps || 0) || (l.due || 0) - (c.due || 0);
      return d >= 0 ? "l" : "c";
    }
    if (/_v2_fc_/.test(key) && area === "days") {   // the fuller day wins as a whole, so right + almost + wrong always fit to done
      const rank = d => [d.done || 0, (d.right || 0) + (d.almost || 0) + (d.wrong || 0), d.right || 0, d.almost || 0], a = rank(l), b = rank(c), i = a.findIndex((x, k) => x !== b[k]);
      return { val: { ...(i >= 0 && b[i] > a[i] ? c : l), fresh: Math.max(l.fresh || 0, c.fresh || 0) } };
    }
    return newer;
  }

  function mergeStore(key, L, Cl, base) {
    if (!L) return Cl;
    if (!Cl) return L;
    const deep = isDeep(key);
    let leaves = 0;
    const walk = (l, c, path, depth) => {
      const name = path[path.length - 1];
      const lk = l === undefined ? null : childrenOf(l, deep, depth, name), ck = c === undefined ? null : childrenOf(c, deep, depth, name);
      if ((lk || ck) && (lk || l === undefined) && (ck || c === undefined)) {
        const lm = new Map(lk || []), cm = new Map(ck || []);
        const before = leaves, out = [];
        let had = 0;
        for (const k of new Set([...lm.keys(), ...cm.keys()])) {
          const a = lm.get(k), b = cm.get(k);
          had += 1;
          const r = walk(a, b, path.concat(k), depth + 1);
          if (r !== undefined) out.push([k, r]);
        }
        // everything in it was deleted on the other device
        if (had && leaves === before && (l === undefined || c === undefined) && [...lm, ...cm].some(([k, v]) => !childrenOf(v, deep, depth + 1, k))) return undefined;
        return Array.isArray(l ?? c) ? out.map(x => x[1]) : Object.fromEntries(out);
      }
      const keep = v => { if (v !== undefined) leaves += 1; return v; };
      const lh = l === undefined ? "" : hash(stable(l)), ch = c === undefined ? "" : hash(stable(c));
      if (lh === ch) return keep(l);
      if (base) {
        const bh = base[hash(path.map(k => "\u0001" + k).join(""))] || "";
        if (lh === bh) return keep(c);
        if (ch === bh) return keep(l);
      }
      const r = resolveConflict(key, path, l, c, L, Cl);
      return keep(r === "l" ? l : r === "c" ? c : r.val);
    };
    const out = walk(L, Cl, [], 0) || {};
    out._updatedAt = Math.max(Number(L._updatedAt || 0), Number(Cl._updatedAt || 0));
    if (!sameStore(out, L) && !sameStore(out, Cl)) out._updatedAt += 1;
    return out;
  }

  function mergeBundles(localB, cloudB, base = null) {
    const lCh = localB?.chapters || {}, cCh = cloudB?.chapters || {};
    // An older version of the site replaces whole chapters; what is missing there was not deleted on purpose.
    const known = cloudB?.v === 2 && base ? base : null;
    const chapters = {};
    let remoteChanged = false, localChanged = false;
    for (const k of new Set([...Object.keys(lCh), ...Object.keys(cCh)])) {
      const m = mergeStore(k, lCh[k], cCh[k], known?.stores?.[k]);
      chapters[k] = m;
      if (!lCh[k] || !sameStore(m, lCh[k])) remoteChanged = true;
      if (!cCh[k] || !sameStore(m, cCh[k])) localChanged = true;
    }
    const ll = localB?.lastChapter || "", cl = cloudB?.lastChapter || "";
    const lastChapter = !ll || (known && cl && known.last === ll) ? cl : ll;
    if (lastChapter !== ll) remoteChanged = true;
    if (lastChapter !== cl) localChanged = true;
    return { merged: { v: 2, updatedAt: Date.now(), lastChapter, chapters }, remoteChanged, localChanged };
  }

  const TODAY_KEY = "netzwerk_today_v1";
  const checkedCount = () => storageKeys(/^netzwerk_interactive_kap\d+_v1$/).reduce((n, k) => n + Object.keys(readJsonLS(k, null)?.checked || {}).length, 0);
  // Exercises that arrive from the account were not done here today: keep them out of the plan of the day (today.js).
  function correctPlan(before) {
    const p = readJsonLS(TODAY_KEY, null), more = checkedCount() - before;
    if (!p || !more) return;
    if (!before) writeRaw(TODAY_KEY, null);   // the device was empty: a new plan from the real progress
    else writeRaw(TODAY_KEY, JSON.stringify({ ...p, base: Math.max(0, (Number(p.base) || 0) + more) }));
  }
  function applyBundleToLocal(bundle) {
    const before = checkedCount();
    for (const [key, val] of Object.entries(bundle?.chapters || {})) {
      const cur = readJsonLS(key, null);
      if (cur && sameStore(shared(key, cur), val)) continue;
      if (!writeRaw(key, JSON.stringify(isReview(key) ? { ...(cur || {}), ...val } : val))) throw new Error("Der Speicher auf diesem Gerät ist voll.");
    }
    if (bundle?.lastChapter) writeRaw(LAST_KEY, String(bundle.lastChapter));
    correctPlan(before);
  }

  // ---------- One device, several accounts ----------
  const readBase = uid => { const b = readJsonLS(BASE_KEY, null); return b && b.user === uid ? b : null; };
  function writeBase(uid, bundle) {
    const stores = {};
    for (const [k, v] of Object.entries(bundle.chapters)) stores[k] = fingerprints(k, v);
    if (!writeRaw(BASE_KEY, JSON.stringify({ user: uid, last: bundle.lastChapter, stores }))) writeRaw(BASE_KEY, null);
  }
  const some = o => isObj(o) && Object.keys(o).length > 0;
  function hasProgress() {
    return storageKeys(SYNC_RE).some(k => {
      const v = readJsonLS(k, null) || {};
      return [v.answers, v.checked, v.knownWords, v.flagged, v.homework, v.canDo, v.srs, v.cards, v.weak, v.onlineAns].some(some) || v.testBest != null
        || Object.values(v.versions || {}).some(x => Object.values(x?.pages || {}).some(p => Object.values(p || {}).some(a => a?.length)))
        || Boolean(v.bookmarks?.length || (v.lists || []).some?.(x => x?.items?.length));
    });
  }
  // Is there anything on this device that has not reached the account yet?
  function hasUnsynced(uid) {
    const base = readBase(uid);
    if (!base) return hasProgress();
    return Object.entries(collectLocalBundle().chapters).some(([k, v]) => stable(fingerprints(k, v)) !== stable(base.stores[k] || {}));
  }
  function clearPersonal() {
    storageKeys(PERSONAL_RE).concat(LAST_KEY, BASE_KEY, OWNER_KEY, META_SYNC_KEY).forEach(k => writeRaw(k, null));
  }
  // The copy is written before anything is removed; false = no room, then nothing may be removed.
  function stash(who) {
    const data = {};
    storageKeys(PERSONAL_RE).concat(LAST_KEY, BASE_KEY).forEach(k => { const raw = readRaw(k); if (raw !== null) data[k] = raw; });
    return writeRaw(STASH_PREFIX + who, JSON.stringify(data));
  }
  function unstash(who) {
    const data = readJsonLS(STASH_PREFIX + who, null);
    if (!data) return;
    let ok = true;
    for (const [k, raw] of Object.entries(data)) {
      const here = readRaw(k);
      if (here === null || !SYNC_RE.test(k)) { ok = writeRaw(k, raw) && ok; continue; }
      try { ok = writeRaw(k, JSON.stringify(mergeStore(k, JSON.parse(here), JSON.parse(raw), null))) && ok; } catch { ok = false; }
    }
    if (ok) writeRaw(STASH_PREFIX + who, null);
  }
  const NO_ROOM = "Der Speicher auf diesem Gerät ist voll. Es wurde nichts geändert.";
  // Makes the progress on this device the progress of this account, without mixing two people.
  async function adoptAccount(uid) {
    const owner = readRaw(OWNER_KEY) || "";
    if (owner === uid) return;
    if (owner) {
      if (hasUnsynced(owner) && !stash(owner)) throw new Error(NO_ROOM);
      clearPersonal();
    } else if (hasProgress() && !(await askGuest())) {
      if (!stash("guest")) throw new Error(NO_ROOM);
      clearPersonal();
    }
    unstash(uid);
    writeRaw(OWNER_KEY, uid);
  }

  function remoteApplied(bundle) {
    if (typeof uiOpts.onRemoteApplied === "function") uiOpts.onRemoteApplied(bundle);
    window.dispatchEvent(new Event("nw-remote-applied"));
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
    await adoptAccount(sess.user.id);
    setSession(sess);
    remoteApplied();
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
      await adoptAccount(sess.user.id);
      setSession(sess);
      remoteApplied();
      await syncNow("signup");
      return { sess, needsConfirm: false };
    }
    return { sess: null, needsConfirm: true };
  }

  async function signOut() {
    clearTimeout(pushTimer);
    const uid = getSession()?.user?.id || "";
    const synced = uid ? await syncNow("signout") : { ok: false };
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
    // The next person on this device starts without this progress.
    const owner = readRaw(OWNER_KEY) || uid;
    const open = owner ? !synced.ok || hasUnsynced(owner) : false;
    if (owner && (!open || stash(owner))) {
      clearPersonal();
      unstash("guest");
      statusMsg = open
        ? "Abgemeldet. Ohne Internet konnte nicht alles gespeichert werden: Der Rest bleibt auf diesem Gerät und kommt beim nächsten Anmelden dazu."
        : "Abgemeldet. Ihr Lernstand ist im Konto gespeichert.";
    } else statusMsg = owner ? "Abgemeldet. Ihr Lernstand liegt noch auf diesem Gerät, weil der Speicher voll ist." : "Abgemeldet.";
    setSession(null);
    remoteApplied();
    syncStatus = "idle";
    updateTriggerUI();
    if (modalOpen) renderModalBody();
  }

  // One sync after the other; calls that arrive in the meantime share the next one.
  let running = null, waiting = null;
  function syncNow(reason = "manual", opts = {}) {
    if (!running) {
      running = doSync(reason, opts).finally(() => { running = null; });
      return running;
    }
    if (!waiting) waiting = running.then(() => { waiting = null; return syncNow(reason, opts); });
    return waiting;
  }

  async function doSync(reason, opts) {
    const cfg = getConfig();
    if (!cfg.configured) return { ok: false, reason: "not_configured" };
    const sess = await ensureFreshSession();
    if (!sess || !sess.access_token || !sess.user || !sess.user.id) {
      return { ok: false, reason: "signed_out" };
    }
    const uid = sess.user.id;
    // Signed in before this version, or the account changed in another tab.
    const owner = readRaw(OWNER_KEY) || "";
    if (!owner) writeRaw(OWNER_KEY, uid);
    else if (owner !== uid) return { ok: false, reason: "other_account" };

    syncStatus = "syncing";
    updateTriggerUI();

    try {
      const authHeaders = { Authorization: `Bearer ${sess.access_token}` };
      const mine = `user_id=eq.${encodeURIComponent(uid)}`;
      let changedHere = false, done = false;
      // Another device may write between reading and writing: then read again instead of overwriting it.
      for (let attempt = 0; attempt < 5 && !done; attempt += 1) {
        const rows = await supaFetch(`/rest/v1/user_progress?${mine}&select=data,updated_at`, { method: "GET", headers: authHeaders });
        if (getSession()?.user?.id !== uid || readRaw(OWNER_KEY) !== uid) return { ok: false, reason: "signed_out" };
        const row = Array.isArray(rows) && rows.length ? rows[0] : null;
        const { merged, remoteChanged, localChanged } = mergeBundles(collectLocalBundle(), row?.data || null, readBase(uid));
        if (remoteChanged) { applyBundleToLocal(merged); changedHere = true; remoteApplied(merged); }
        if (row && !localChanged) done = true;
        else {
          const body = { data: merged, updated_at: new Date().toISOString() };
          // keepalive requests are limited to 64 KB by the browser
          const keepalive = Boolean(opts.keepalive) && new Blob([JSON.stringify(body)]).size < 60000;
          const headers = { ...authHeaders, "Prefer": "return=representation" };
          if (row) {
            const hit = await supaFetch(`/rest/v1/user_progress?${mine}&updated_at=eq.${encodeURIComponent(row.updated_at)}&select=user_id`, { method: "PATCH", headers, body, keepalive });
            done = Array.isArray(hit) && hit.length > 0;
          } else {
            try {
              await supaFetch("/rest/v1/user_progress?select=user_id", { method: "POST", headers, body: { user_id: uid, ...body }, keepalive });
              done = true;
            } catch (err) { if (err.status !== 409) throw err; }
          }
        }
        if (done && readRaw(OWNER_KEY) === uid) writeBase(uid, merged);
      }
      if (!done) throw new Error("Gerade speichert ein anderes Gerät. Bitte gleich noch einmal versuchen.");

      const nowStr = new Date().toLocaleTimeString("de-DE", { hour: "2-digit", minute: "2-digit" });
      writeJsonLS(META_SYNC_KEY, { lastSyncAt: Date.now(), lastSyncLabel: nowStr });
      syncStatus = "synced";
      statusMsg = `Synchronisiert um ${nowStr} Uhr`;
      updateTriggerUI();
      if (modalOpen) renderModalBody();
      return { ok: true, remoteChanged: changedHere };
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
      const chCount = storageKeys(/^netzwerk_interactive_kap\d+_v\d+$/).length;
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
        <p class="cloud-hint">Nach dem Abmelden ist Ihr Lernstand nur noch im Konto und nicht mehr auf diesem Gerät.</p>
        ${renderConfigSectionHtml(cfg)}`;

      body.querySelector("#cloudSyncNowBtn").addEventListener("click", () => {
        statusMsg = "";
        syncNow("manual");
      });
      body.querySelector("#cloudLogoutBtn").addEventListener("click", (e) => {
        e.currentTarget.disabled = true;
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

  // Progress without an account is on this device: does it belong to the person who signs in?
  let guestAnswer = null;
  function askGuest() {
    if (!modalOpen) return Promise.resolve(true);
    const body = ensureModalEl().querySelector("#cloudModalBody");
    body.innerHTML = `
      <div class="cloud-account-card" style="display:block;">
        <strong>Auf diesem Gerät gibt es schon einen Lernstand ohne Konto.</strong>
        <p style="margin:6px 0 0;">Ist das Ihr Lernstand?</p>
      </div>
      <div style="display:flex;gap:8px;flex-wrap:wrap;margin:12px 0;">
        <button type="button" class="btn-primary" data-guest="1">Ja, in mein Konto übernehmen</button>
        <button type="button" class="btn-secondary" data-guest="">Nein, nicht übernehmen</button>
      </div>
      <p class="cloud-hint">Bei „Nein“ bleibt er auf diesem Gerät und ist nach dem Abmelden wieder da.</p>`;
    return new Promise((resolve, reject) => {
      guestAnswer = { reject: () => { guestAnswer = null; reject(new Error("Anmeldung abgebrochen.")); } };
      body.querySelectorAll("[data-guest]").forEach(b => b.addEventListener("click", () => {
        guestAnswer = null;
        b.disabled = true;
        resolve(Boolean(b.dataset.guest));
      }));
      body.querySelector("[data-guest]").focus();
    });
  }

  function openModal() {
    modalOpen = true;
    const el = ensureModalEl();
    renderModalBody();
    el.classList.add("open");
  }

  function closeModal() {
    modalOpen = false;
    guestAnswer?.reject();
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
      // Another tab (or a page the browser kept in memory) must not save its old state over the new one.
      let tabTimer = null;
      window.addEventListener("storage", (e) => {
        if (e.key !== null && !SYNC_RE.test(e.key)) return;
        clearTimeout(tabTimer);
        tabTimer = setTimeout(() => remoteApplied(), 80);
      });
      window.addEventListener("pageshow", (e) => { if (e.persisted) remoteApplied(); });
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
    mergeBundles,
    fingerprints
  };
})();
