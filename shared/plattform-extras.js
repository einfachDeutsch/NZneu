// Local, two-player practice. Each group checks its partner's spoken answers.
(() => {
  "use strict";
  const data = window.BOOK_CHAPTER_DATA;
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
