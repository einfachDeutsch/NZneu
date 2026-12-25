// Plattform 3 (coin game) and 4 (net of ropes): the board comes from data.game.
window.PlatformGame = data => {
  "use strict";
  const g = data.game, coin = g.kind === "coin", goal = coin ? g.a.length + 1 : g.goal;
  const names = ["Team 1", "Team 2"], storage = data.config.storageKey + "_board";
  const esc = t => String(t).replace(/[&<>]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;" })[c]).replace(/\n/g, "<br>");
  const start = coin ? 0 : g.start;
  const fresh = () => ({ pos: [start, start], prev: [start, start], side: [0, 1], used: { g: [], r: [] }, turn: 0, open: false, moved: false, card: null, message: coin ? "Team 1 spielt A, Team 2 spielt B. Team 1 beginnt." : "Team 1 beginnt." });
  let game = fresh();
  try { game = JSON.parse(localStorage.getItem(storage)) || game; } catch {}
  const dialog = document.createElement("dialog");
  dialog.className = "pf-game pf-game-" + g.kind;
  dialog.setAttribute("aria-label", "Wiederholungsspiel");
  const board = p => "assets/kap" + data.config.nr + "_v2/bg/kb" + p + ".webp";
  window.PlatformExtras = { page: key => g.pages.some(p => key === "KB_" + p) ? '<button type="button" class="pf-play pf-play-' + data.config.nr + ' pf-play-' + key + '" data-board-open>' + (coin ? "Münzspiel starten" : "Spiel starten") + '</button>' : "" };
  const button = (cmd, text, off) => '<button type="button" data-play-action="' + cmd + '"' + (off ? " disabled" : "") + '>' + text + '</button>';
  const near = i => g.edges.flatMap(([a, b]) => a === i ? [b] : b === i ? [a] : []);
  // One or two coloured fields in any direction; the knots between them are only the way.
  const targets = from => {
    const best = new Map([[from, 0]]), queue = [from];
    while (queue.length) {
      const i = queue.shift();
      for (const j of near(i)) {
        const d = best.get(i) + (g.nodes[j][0] === "k" ? 0 : 1);
        if (d <= 2 && (!best.has(j) || d < best.get(j))) { best.set(j, d); queue.push(j); }
      }
    }
    return [...best.keys()].filter(i => i !== from && g.nodes[i][0] !== "k" && i !== g.start);
  };
  const task = () => {
    const t = game.turn;
    if (coin) return (game.side[t] ? g.b : g.a)[game.pos[t] - 1];
    const kind = g.nodes[game.pos[t]][0];
    return game.card == null ? null : (kind === "g" ? g.dialogs : g.tasks)[game.card];
  };
  // Example answers, written for this site (the publisher's answer sheet is not part of the sources).
  const solution = () => {
    const t = game.turn;
    if (coin) return (game.side[t] ? g.solB : g.solA)?.[game.pos[t] - 1];
    return game.card != null && g.nodes[game.pos[t]][0] !== "g" ? g.solTasks?.[game.card] : "";
  };
  function boardHtml() {
    if (coin) return '<div class="pf-route">' + Array.from({ length: goal + 1 }, (_, i) => '<span class="' + (game.pos.includes(i) ? "occupied" : "") + '">' + (i === 0 ? "Start" : i === goal ? "Ziel" : i) + (g.luck.includes(i) ? " ☘" : "") + game.pos.map((p, j) => p === i ? "<b> T" + (j + 1) + "</b>" : "").join("") + "</span>").join("") + "</div>";
    const can = game.open || game.pos.includes(goal) ? [] : targets(game.pos[game.turn]);
    return '<div class="pf-net"><img src="' + board(g.pages[0]) + '" alt="Spielfeld Seite ' + g.pages[0] + '">' + g.nodes.map(([k, x, y], i) => {
      const here = game.pos.map((p, j) => p === i ? "T" + (j + 1) : "").filter(Boolean).join(" ");
      const label = k === "z" ? "Ziel" : k === "s" ? "Start" : k === "g" ? "Grünes Feld" : "Rotes Feld";
      const at = ' style="left:' + x + '%;top:' + (y - 30) / 0.65 + '%"';
      return (can.includes(i) ? '<button type="button" class="pf-go" data-play-go="' + i + '" aria-label="' + label + '"' + at + '></button>' : "") + (here ? '<b class="pf-pawn"' + at + '>' + here + "</b>" : "");
    }).join("") + "</div>";
  }
  function actionsHtml() {
    const t = game.turn;
    if (game.pos.includes(goal)) return "<strong>" + names[game.pos.indexOf(goal)] + " ist zuerst im Ziel und gewinnt!</strong>";
    if (!game.open) return coin ? button("coin", names[t] + " · Münze werfen") : "<strong>" + names[t] + ": Wählen Sie ein markiertes Feld.</strong>";
    if (!coin && game.card == null) {
      const kind = g.nodes[game.pos[t]][0], list = kind === "g" ? g.dialogs : g.tasks;
      return '<div class="pf-pick"><strong>' + (kind === "g" ? "Wählen Sie einen Dialog" : "Wählen Sie eine Aufgabe") + "</strong>" + list.map((_, i) => button("card" + i, i + 1, game.used[kind].includes(i))).join("") + "</div>";
    }
    return '<div class="pf-task"><p>' + esc(task()) + "</p>" + (solution() ? '<details class="pf-sol"><summary>Lösung zeigen</summary><p>' + esc(solution()) + "</p><small>Unser Beispiel, nicht vom Verlag. Andere richtige Antworten sind möglich.</small></details>" : "") + button("yes", "Richtig") + button("no", "Falsch") + "</div>";
  }
  function show() {
    try { localStorage.setItem(storage, JSON.stringify(game)); } catch {}
    const open = dialog.querySelector("details.pf-rules")?.open;
    dialog.innerHTML = "<header><strong>Wiederholungsspiel</strong>" + button("close", "Schließen") + "</header>" +
      '<div class="pf-scores">' + names.map((n, j) => '<span class="' + (j === game.turn ? "active" : "") + '">' + n + (coin ? " · Seite " + "AB"[game.side[j]] : "") + "</span>").join("") + (coin && !game.moved ? button("swap", "Seiten tauschen") : "") + "</div>" +
      '<p aria-live="polite">' + esc(game.message) + "</p>" + '<div class="pf-actions">' + actionsHtml() + "</div>" + boardHtml() +
      '<details class="pf-rules" ' + (open ? "open" : "") + "><summary>Aufgaben und Spielregeln</summary><p>" + (coin ?
        "Kopf: ein Feld vor. Zahl: zwei Felder vor. Richtig: Bleiben Sie auf dem Feld. Falsch: ein Feld zurück. Glücksfeld ☘: Richtig – zwei Felder vor, falsch – Sie bleiben stehen." :
        "Gehen Sie ein oder zwei Felder weiter, in alle Richtungen. Grünes Feld: ein Dialog. Rotes Feld: eine Aufgabe. Jede Aufgabe kommt nur einmal. Richtig: Bleiben Sie stehen. Falsch: ein Feld zurück.") +
      " Das andere Team prüft die Antwort. Wer ist zuerst im Ziel?</p>" + '<div class="pf-images">' + g.pages.map(p => '<img src="' + board(p) + '" alt="Kursbuch Seite ' + p + '">').join("") + "</div></details>" + button("reset", "Neues Spiel");
  }
  const next = () => { game.open = false; game.card = null; game.turn = 1 - game.turn; };
  function land(i, text) {
    const t = game.turn;
    game.moved = true; game.prev[t] = game.pos[t]; game.pos[t] = i; game.message = names[t] + ": " + text;
    if (i === goal) return;
    const kind = coin ? "" : g.nodes[i][0];
    if (!coin && game.used[kind].length >= (kind === "g" ? g.dialogs : g.tasks).length) { game.message += " Alle Karten sind schon gespielt."; return next(); }
    game.open = true;
  }
  function answer(ok) {
    const t = game.turn, luck = coin && g.luck.includes(game.pos[t]);
    if (!coin) game.used[g.nodes[game.pos[t]][0]].push(game.card);
    if (ok) { if (luck) game.pos[t] = Math.min(goal, game.pos[t] + 2); }
    else if (!luck) {
      if (coin) game.pos[t] -= 1;
      else {   // one coloured field back on the way to the last position
        const one = targets(game.pos[t]).concat(g.start), from = game.prev[t];
        const step = near2(game.pos[t]);
        game.pos[t] = step.includes(from) ? from : step.find(i => near2(i).includes(from)) ?? (one.includes(from) ? from : game.pos[t]);
      }
    }
    game.message = names[t] + (ok ? luck ? ": Richtig! Zwei Felder vor." : ": Richtig! Sie bleiben auf dem Feld." : luck ? ": Falsch. Sie bleiben auf dem Feld." : ": Falsch. Ein Feld zurück.");
    if (game.pos[t] === goal) { game.open = false; return; }
    next();
  }
  // The coloured fields exactly one step away.
  function near2(from) {
    const seen = new Set([from]), queue = [from], out = [];
    while (queue.length) for (const j of near(queue.shift())) {
      if (seen.has(j)) continue;
      seen.add(j);
      if (g.nodes[j][0] === "k") queue.push(j); else out.push(j);
    }
    return out;
  }
  document.addEventListener("click", e => {
    if (e.target.closest("[data-board-open]")) { document.body.append(dialog); show(); dialog.showModal(); return; }
    const go = e.target.closest("[data-play-go]");
    if (go && !game.open) { const i = Number(go.dataset.playGo), k = g.nodes[i][0]; land(i, k === "z" ? "Ziel!" : k === "g" ? "Grünes Feld." : "Rotes Feld."); show(); return; }
    const act = e.target.closest("[data-play-action]")?.dataset.playAction;
    if (!act) return;
    if (act === "close") return dialog.close();
    if (act === "reset") { if (!confirm("Neues Spiel beginnen und den Spielstand löschen?")) return; game = fresh(); }
    else if (act === "swap" && !game.moved) { game.side.reverse(); game.message = "Team 1 spielt " + "AB"[game.side[0]] + ", Team 2 spielt " + "AB"[game.side[1]] + ". Team 1 beginnt."; }
    else if (act === "coin" && !game.open) {
      const n = 1 + Math.floor(Math.random() * 2), to = Math.min(goal, game.pos[game.turn] + n);
      land(to, (n === 1 ? "Kopf – ein Feld vor" : "Zahl – zwei Felder vor") + (to === goal ? ". Ziel!" : " auf Feld " + to + (g.luck.includes(to) ? " (Glücksfeld ☘)." : ".")));
    } else if (act.startsWith("card") && game.open) game.card = Number(act.slice(4));
    else if (game.open && (act === "yes" || act === "no")) answer(act === "yes");
    show(); dialog.scrollTop = 0;
  });
};
// Local, two-player practice. Each group checks its partner's spoken answers.
(() => {
  "use strict";
  const data = window.BOOK_CHAPTER_DATA;
  // Plattform 4: the two poems are read from the text of page 76, so the transcript is the poem itself.
  for (const [id, x0, x1] of [["kb_2_58", 100, 130], ["kb_2_59", 290, 320]]) {
    const track = data.config.nr === 104 && data.audioTracks[id];
    if (!track) continue;
    const note = track.transcript;
    Object.defineProperty(track, "transcript", { enumerable: true, get() {
      const rows = (window.KAP104_PAGE_TEXT?.["76"] || []).filter(r => r[0] > x0 && r[0] < x1 && r[1] > 140 && r[1] < 430).sort((a, b) => a[1] - b[1]);
      return rows.length ? rows.map(r => ({ sp: "", txt: r[6] })) : note;
    } });
  }
  if (data.game) return window.PlatformGame(data);
  const first = data.config.nr === 101;
  const start = first ? 36 : 72;
  const tracks = first
    ? "Start 1 +2 ☕ X 2 -1 ☕ 3 +2 ☕ 4 X -1 ☕ 5 +2 ☕ X 6 ☕ -1 7 ☕ +2 8 -1 ☕ X 9 +2 ☕ -1 10 ☕ X 11 +2 ☕ 12 -1 ☕ X +2 ☕ 13 -1 ☕ 14 +2 ☕ 15 -1 Ziel"
    : "Start A B C ↑ D E F G H ↑ ↓ I J K ↓ ↑ L M N O P Q ↓ R S – Ziel";
  const route = tracks.split(" ");
  const names = ["Team 1", "Team 2"];
  const storage = data.config.storageKey + "_board";
  const fresh = () => ({ pos: [0,0], scores: [0,0], skip: [false,false], used: [[],[]], turn: 0, roll: 0, pending: false, message: "Team 1 beginnt." });
  let game = fresh();
  try { game = JSON.parse(localStorage.getItem(storage)) || game; } catch {}
  const dialog = document.createElement("dialog");
  dialog.className = "pf-game";
  dialog.setAttribute("aria-label", "Wiederholungsspiel");
  const last = route.length - 1;
  const board = p => "assets/kap" + data.config.nr + "_v2/bg/kb" + p + ".webp";
  window.PlatformExtras = {
    page(key) {
      if (key === "KB_" + start || key === "KB_" + (start+1)) {
        return '<button type="button" class="pf-play" data-board-open>⚄ Spiel starten</button>';
      }
      if (key === "KB_75") return '<div class="pf-song">' + data.songLinks.map((href,i) =>
        '<a target="_blank" rel="noopener noreferrer" href="'+href+'">'+(i ? "Spotify" : "YouTube")+'</a>').join("") + '</div>';
      return "";
    }
  };
  const button = (cmd, text) => '<button type="button" data-play-action="'+cmd+'">'+text+'</button>';
  function show() {
    try { localStorage.setItem(storage, JSON.stringify(game)); } catch {}
    const over = game.pos.includes(last);
    const t = game.turn;
    const field = route[game.pos[t]];
    const high = game.scores[0] === game.scores[1] ? "Gleichstand" : names[Number(game.scores[1] > game.scores[0])] + " gewinnt";
    const prompts = first ? ["A","B"].filter(k => !game.used[t].includes(k+field)) : [field];
    const grid = route.map((v,i) => '<span class="'+(game.pos.includes(i) ? 'occupied' : '')+'">'+v+
      game.pos.map((pos,j)=>pos===i ? '<b> T'+(j+1)+'</b>' : '').join("")+'</span>').join("");
    const choices = prompts.map(k => '<div><strong>'+(first ? k+field : "Feld "+k)+'</strong> '+
      button("yes"+k,"Richtig") + button("no"+k,"Falsch")+'</div>').join("");
    dialog.innerHTML = '<header><strong>Wiederholungsspiel</strong>'+button("close","Schließen")+'</header>'+
      '<div class="pf-scores">'+names.map((name,j)=>'<span class="'+(j===t?'active':'')+'">'+name+' · '+game.scores[j]+' P.</span>').join("")+'</div>'+
      '<div class="pf-route">'+grid+'</div><p aria-live="polite">'+game.message+'</p>'+
      '<div class="pf-actions">'+(over ? '<strong>'+high+'</strong>' : game.pending ? choices :
      button("roll",names[t]+" · Würfeln"))+'</div>'+
      '<details '+(game.pending?'open':'')+'><summary>Aufgaben und Spielregeln</summary>'+
      '<p>Antworten Sie mündlich. Das andere Team prüft die Antwort. '+(first?'A zählt einen Punkt, B zwei. Bei einem Fehler verlieren Sie die Punkte.':'Für jede richtige Antwort gibt es einen Punkt.')+'</p>'+
      '<div class="pf-images">'+[start,start+1].map(p=>'<img src="'+board(p)+'" alt="Kursbuch Seite '+p+'">').join("")+'</div></details>'+
      button("reset","Neues Spiel");
  }
  function next() {
    game.pending = false;
    game.turn = 1-game.turn;
    while (game.skip[game.turn]) {
      game.skip[game.turn] = false;
      game.message += " "+names[game.turn]+" setzt aus.";
      game.turn = 1-game.turn;
    }
  }
  function roll() {
    const t = game.turn;
    game.roll = 1 + Math.floor(Math.random()*6);
    let pos = Math.min(last,game.pos[t]+game.roll);
    const old = route[pos];
    const moves = {4:8,10:18,11:2,15:13,16:26,23:19};
    if (!first && moves[pos]) pos = moves[pos];
    game.pos[t] = pos;
    const f = route[pos];
    game.message = names[t]+" würfelt "+game.roll+" · "+(old!==f ? old+" → " : "")+f+".";
    if (pos===last) return;
    if (first && (f==="+2" || f==="-1")) game.scores[t]+=Number(f);
    else if (f==="X") game.skip[t]=true;
    else if (first ? /^\d+$/.test(f) : /^[A-S]$/.test(f)) {
      if (!first || !["A","B"].every(k=>game.used[t].includes(k+f))) {
        game.pending=true;
        return;
      }
      game.message+=" Schon gelöst.";
    }
    next();
  }
  document.addEventListener("click", e => {
    if (e.target.closest("[data-board-open]")) {
      document.body.append(dialog);
      show(); dialog.showModal(); return;
    }
    const action=e.target.closest("[data-play-action]")?.dataset.playAction;
    if (!action) return;
    if (action==="close") return dialog.close();
    if (action==="reset") {
      if (!confirm("Neues Spiel beginnen und den Spielstand löschen?")) return;
      game=fresh();
    } else if (action==="roll" && !game.pending) roll();
    else if (game.pending) {
      const t=game.turn, letter=action.slice(-1), ok=action.startsWith("yes");
      const points=first ? (letter==="A"?1:2)*(ok?1:-1) : Number(ok);
      game.scores[t]+=points;
      game.used[t].push(letter+route[game.pos[t]]);
      game.message=names[t]+(ok?" · Richtig! ":" · Falsch. ")+(points>0?"+":"")+points+" P.";
      next();
    }
    show();
    dialog.scrollTop=0;
  });
})();
