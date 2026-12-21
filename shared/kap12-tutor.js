(() => {
  "use strict";
  const host = window.BookStudioHost, cloud = window.NetzwerkCloud;
  if (host?.DATA.config.nr !== 12 || !cloud) return;
  const data = host.DATA;
  const dialog = document.createElement("dialog");
  dialog.id = "k12-tutor";
  dialog.setAttribute("aria-labelledby", "kt-heading");
  dialog.innerHTML = `
    <form method="dialog" class="kt-head">
      <strong id="kt-heading">✦ KI-Tutor</strong>
      <select aria-label="Sprache" id="kt-lang"><option value="de">DE</option><option value="ar">AR</option></select>
      <button title="Schließen" aria-label="Schließen">×</button>
    </form>
    <section class="kt-task">
      <label for="kt-task">Kapitel 12 · Aufgabe</label>
      <select id="kt-task"></select>
      <p id="kt-instruction"></p>
      <details><summary id="kt-summary"></summary><div id="kt-answer"></div></details>
      <label id="kt-share"><input type="checkbox"> Antwort auch bei Fragen und Tipps mitsenden</label>
    </section>
    <div id="kt-log" role="log" aria-label="Gespräch"></div>
    <div class="kt-foot">
      <div id="kt-status" role="status"></div>
      <div class="kt-actions"><button data-kt="hint">Tipp</button><button data-kt="explain">Erklären</button><button data-kt="check">KI-Korrektur</button></div>
      <form id="kt-form"><textarea id="kt-question" dir="auto" rows="2" maxlength="1000" aria-label="Frage zur Aufgabe" placeholder="Was möchtest du wissen?"></textarea><button id="kt-send">Fragen</button></form>
      <small>Aufgabentext, Antwort und letzte Nachrichten gehen erst beim Senden an Groq. Keine persönlichen Daten eingeben. KI-Hilfe ändert deinen Lernstand nicht.</small>
      <div class="kt-meta"><span id="kt-usage"></span><button id="kt-clear">Chat leeren</button></div>
    </div>`;
  document.body.append(dialog);
  const el = id => dialog.querySelector("#kt-" + id);
  const picker = el("task"), log = el("log"), input = el("question");
  const ordered = [...data.kbPages, ...data.ubPages].flatMap(p => p.tasks);
  for (const id of ordered) {
    const t = data.tasksById[id];
    picker.add(new Option(t.badge + " · S. " + t.bookPage + " · " + t.title, id));
  }
  // Only in this tab's memory. Sign-out and user changes discard all messages.
  const chats = new Map();
  let owner = cloud.getSession()?.user?.id, pending = null;
  function syncAccount() {
    const id = cloud.getSession()?.user?.id;
    if (owner === id) return;
    owner = id;
    chats.clear();
    if (dialog.open) dialog.close();
    reset();
    log.replaceChildren();
    el("usage").textContent = el("answer").textContent = "";
  }
  window.addEventListener("storage", syncAccount);
  window.addEventListener("nw-session-change", syncAccount);
  window.addEventListener("pageshow", syncAccount);
  function reset() {
    pending?.abort();
    pending = null;
    input.value = "";
    el("status").textContent = "";
    setBusy(false);
  }
  function setBusy(busy) {
    for (const b of dialog.querySelectorAll("[data-kt],#kt-send,#kt-lang")) b.disabled = busy;
    input.disabled = busy;
    el("send").textContent = busy ? "…" : "Fragen";
  }
  function answer(id) {
    const a = host.getState().answers[id];
    if (typeof a === "string") return a.trim();
    return Object.entries(a || {}).filter(([i,v]) => Number(i)<1000 && String(v).trim())
      .map(([i,v]) => (Number(i)+1) + ". " + v).join("\n");
  }
  function context(t, mode) {
    const frag = document.createElement("template");
    frag.innerHTML = t.stimulusHtml || "";
    const lines = (t.items || []).map((it,i) =>
      [i+1, it.q || it.pre, it.post, it.opts?.join(" / ")].filter(Boolean).join(" "));
    const notes = window.TEACHER_NOTES?.kap12.blocks.filter(b => b.tasks.includes(t.id) && b.kind === "rule")
      .flatMap(b => b.lines || []).join(" ").slice(0,450);
    const tracks = [...new Set([t.audioId, t.audioId2, ...(t.audioIds || [])])];
    const spoken = tracks.flatMap(id => data.audioTracks[id]?.transcript || [])
      .concat(data.videoScenes.find(v => v.id === t.videoId)?.lines || []).map(l => l.txt).join(" ");
    return [t.title, t.instruction, t.promptText, lines.join("\n"),
      mode === "check" ? t.solutionText : "", frag.content.textContent.replace(/\s+/g," ").trim(),
      notes, spoken].filter(Boolean).join("\n").slice(0,6500);
  }
  function render() {
    const id = picker.value;
    const t = data.tasksById[id];
    el("instruction").textContent = t.instruction || t.title;
    const a = answer(id);
    el("summary").textContent = a ? "Deine Antwort ansehen" : "Noch keine Antwort";
    el("answer").textContent = a;
    el("share").hidden = !a;
    log.replaceChildren();
    const chat = chats.get(id) || [];
    if (!chat.length) {
      const p = document.createElement("p");
      p.textContent = "Brauchst du einen Tipp? Ich kann dir die Aufgabe erklären oder deine Antwort prüfen.";
      log.append(p);
    }
    for (const entry of chat) {
      const bubble = document.createElement("div");
      bubble.className = entry.mine ? "kt-mine" : "kt-reply";
      for (const text of entry.text.split("\n")) {
        const line = document.createElement("div");
        line.dir = "auto";
        line.textContent = text;
        bubble.append(line);
      }
      log.append(bubble);
    }
    log.scrollTop = log.scrollHeight;
  }
  function open(id) {
    syncAccount();
    if (!owner) { cloud.openModal(); return; }
    reset();
    const current = data.tasksById[id] ? id : host.getVisiblePagesMeta().flatMap(p => p.tasks)[0];
    picker.value = current || ordered[0];
    el("lang").value = host.isArabicShown() ? "ar" : "de";
    dialog.querySelector("details").open = false;
    el("share").querySelector("input").checked = false;
    render();
    dialog.showModal();
  }
  document.addEventListener("click", e => {
    const b = e.target.closest("[data-ki-task]");
    if (b) open(b.dataset.kiTask);
  });
  picker.onchange = () => {
    reset();
    el("share").querySelector("input").checked = false;
    render();
  };
  dialog.onclose = reset;
  dialog.addEventListener("keydown", e => e.stopPropagation());
  el("clear").onclick = () => { reset(); chats.delete(picker.value); render(); };
  const errors = {
    401: "Bitte erneut anmelden.", 403: "Dein Konto ist für den Tutor nicht freigeschaltet.",
    404: "Der Tutor ist noch nicht eingerichtet.", 429: "Groq-Limit erreicht. Bitte später erneut versuchen.",
    413: "Der Text ist zu lang. Bitte kürzen.", 503: "Der Tutor ist gerade nicht verfügbar."
  };
  async function send(mode) {
    syncAccount();
    if (!dialog.open || pending || !owner) return;
    const id = picker.value, t = data.tasksById[id], user = owner;
    const a = mode === "check" || el("share").querySelector("input").checked ? answer(id) : "";
    const question = mode === "ask" ? input.value.trim() : "";
    const status = el("status");
    if (mode === "check" && !a) { status.textContent = "Schreib zuerst deine Antwort in die Aufgabe."; return; }
    if (mode === "ask" && !question) { input.focus(); return; }
    if (a.length > 3000) { status.textContent = errors[413]; return; }
    const chat = chats.get(id) || [];
    const history = chat.slice(-6).map(m => (m.mine ? "Lernende: " : "Tutor: ") + m.text).join("\n").slice(-2800);
    const payload = {task:id, mode, lang:el("lang").value, context:context(t,mode), answer:a, question, history};
    const controller = pending = new AbortController();
    setBusy(true);
    status.textContent = "Der Tutor liest die Aufgabe …";
    const timer = setTimeout(() => controller.abort(), 48000);
    try {
      const session = await cloud.ensureFreshSession();
      syncAccount();
      if (controller !== pending || user !== owner) return;
      if (!session?.access_token || session.user?.id !== user) {status.textContent = errors[401];return;}
      const cfg = cloud.getConfig();
      if (cfg.supabaseUrl !== window.NETZWERK_CLOUD_CONFIG.supabaseUrl) {
        status.textContent = "Der Tutor benötigt das Netzwerk-Projekt."; return;
      }
      const response = await fetch(cfg.supabaseUrl + "/functions/v1/kap12-tutor", {
        method:"POST", signal:controller.signal, body:JSON.stringify(payload),
        headers: { "Content-Type":"application/json", apikey:cfg.supabaseAnonKey, Authorization:"Bearer "+session.access_token }
      });
      const result = await response.json().catch(() => ({}));
      syncAccount();
      if (controller !== pending || user !== owner) return;
      if (!response.ok || !result.message) {
        status.textContent = errors[response.status] || "Keine Antwort erhalten. Bitte erneut versuchen."; return;
      }
      const label = question || ({hint:"Tipp",explain:"Aufgabe erklären",check:"KI-Korrektur\n"+a})[mode];
      chats.set(id, [...chat,{mine:true,text:label},{mine:false,text:result.message}].slice(-24));
      if (mode === "ask") input.value = "";
      if (result.remaining != null) el("usage").textContent = "Groq · " + result.remaining + " Anfragen übrig (geteilt)";
      status.textContent = "";
      render();
    } catch {
      if (controller === pending) status.textContent = "Verbindung unterbrochen. Bitte erneut versuchen.";
    } finally {
      clearTimeout(timer);
      if (pending === controller) { pending=null; setBusy(false); }
    }
  }
  dialog.querySelectorAll("[data-kt]").forEach(b => b.onclick = () => send(b.dataset.kt));
  el("form").onsubmit = e => { e.preventDefault(); send("ask"); };
  input.onkeydown = e => {
    if (e.key === "Enter" && !e.shiftKey && !e.isComposing) { e.preventDefault(); send("ask"); }
  };
})();
