// Builds the data of the Karten app. Run in the site root after every change to cards or vocabulary:
//   deno run -A karten/build.mjs     (or: bun karten/build.mjs / node karten/build.mjs)
// Writes karten/data.js (cards of the 12 chapters with their vocabulary, much smaller than the chapter files)
// and karten/files.js (offline file list + version). Checks shared/flashcards/meine-cards.js first and
// stops without writing when a card has a mistake. For a word that has a card in the book it prints the "shared" line.
import fs from "node:fs";
import crypto from "node:crypto";

const read = f => fs.readFileSync(f, "utf8");
const win = {};
const run = f => new Function("window", read(f))(win);
const norm = s => String(s || "").split(",")[0].replace(/\|/g, "").toLowerCase()
  .replace(/^(der|die|das|sich)\s+/, "").replace(/\(.*?\)/g, "").replace(/[.!?…]/g, "").replace(/\s+/g, " ").trim();

const titles = Object.fromEntries([...read("shared/today.js").matchAll(/chapter\((\d+),\s*"([^"]+)"/g)].map(m => [m[1], m[2]]));
const book = {}, known = new Map(), icons = new Set(), images = new Set();
for (let nr = 1; nr <= 12; nr++) {
  win.BOOK_CHAPTER_DATA = null;
  run(`shared/kap${nr}-book-data.js`);
  const data = win.BOOK_CHAPTER_DATA;
  run(`shared/flashcards/kap${nr}-cards.js`);
  const deck = win.FLASHCARDS["kap" + nr];
  const voc = Object.fromEntries((data.vocabData || []).map(v => [v.id, v]));
  const add = (de, id) => { if (norm(de) && !known.has(norm(de))) known.set(norm(de), { kap: nr, id }); };
  const wordInfo = {};
  const cards = deck.cards.map(c => {
    const { vocab, ...o } = c, v = voc[vocab] || {};
    const full = { ...o, de: c.de || v.de, ex: c.ex || v.ex, ar: c.ar || v.ar, task: c.task || v.aufgabe, speak: c.speak || v.speak };
    for (const id of c.covers || []) {
      const w = { ...(voc[id] || {}), ...((deck.wordInfo || {})[id] || {}) };
      wordInfo[id] = { de: w.de, f: w.f, c: w.c };
    }
    add(full.de, c.id);
    if (c.img) images.add(c.img);
    return full;
  });
  cards.forEach(c => (c.covers || []).forEach(id => add(wordInfo[id].de, c.id)));   // words inside an expression card
  const tasks = Object.fromEntries(Object.entries(data.referenceTasks || data.tasksById || {}).map(([id, t]) => [id, { badge: t.badge }]));
  book["kap" + nr] = { chapter: nr, title: titles[nr] || "", cards, wordInfo, tasks };
}

run("shared/flashcards/meine-cards.js");
const mine = win.FLASHCARDS.kap900, errors = [], seen = new Map(), ids = new Set();
for (const c of mine.cards) {
  const bad = t => errors.push(`${c.id || c.de}: ${t}`), key = norm(c.de);
  if (!/^m_[a-z0-9_]+$/.test(c.id || "")) bad("id must look like m_wort");
  if (ids.has(c.id)) bad("id is used twice");
  ids.add(c.id);
  if (known.has(key)) bad(`"${c.de}" already has a card in the book. Put this in "shared" instead: { kap: ${known.get(key).kap}, id: "${known.get(key).id}", src: "${c.src}" }`);
  if (seen.has(key)) bad(`"${c.de}" is already in Meine Wörter (${seen.get(key)})`);
  seen.set(key, c.id);
  if (!mine.sources[c.src]) bad("src is missing in sources");
  if (!c.ar) bad("ar is missing");
  if (c.kind === "rm") { if (!c.a || !c.who || !c.fn || !/\{[^}]+\}/.test(c.b || "")) bad("rm needs fn, who, a and b with {gap}"); }
  else {
    if (!c.p || !c.i || !c.ex) bad("p, i and ex are needed");
    const stem = key.split(" ").pop().replace(/(en|n)$/, "");
    if (c.kind === "word" && stem.length > 3 && String(c.p).toLowerCase().includes(stem)) bad("p contains the answer");
    if (c.kind === "nv" && (!String(c.cloze).includes("___") || !c.ans)) bad("nv needs cloze with ___ and ans");
    if (c.kind === "word" && /^[A-ZÄÖÜ]/.test(c.de)) bad("nouns need der/die/das");
    if (!["word", "nv"].includes(c.kind)) bad("kind must be word, nv or rm");
  }
}
const shared = mine.shared || [];
for (const [i, x] of shared.entries()) {
  if (!book["kap" + x.kap]?.cards.some(c => c.id === x.id)) errors.push(`shared ${x.kap}/${x.id}: no such card`);
  if (!mine.sources[x.src]) errors.push(`shared ${x.kap}/${x.id}: src is missing in sources`);
  if (shared.findIndex(y => y.kap === x.kap && y.id === x.id) !== i) errors.push(`shared ${x.kap}/${x.id}: listed twice`);
}
if (errors.length) { console.error("Not built:\n- " + errors.join("\n- ")); process.exit(1); }

// ---------- offline files ----------
const seg = new Intl.Segmenter("de", { granularity: "grapheme" });
const iconFile = g => "assets/icons/noto/emoji_u" + Array.from(g).map(c => c.codePointAt(0)).filter(x => x !== 0xfe0f).map(x => x.toString(16).padStart(4, "0")).join("_") + ".svg";
const addIcons = s => { for (const x of seg.segment(String(s || ""))) if (/\p{Extended_Pictographic}|\u20e3/u.test(x.segment)) icons.add(x.segment); };
for (const d of [...Object.values(book), mine]) d.cards.forEach(c => { addIcons(c.i); if (c.img) images.add(c.img); });
addIcons(read("shared/flashcards/karteikarten.js").replace(/\/\*[\s\S]*?\*\//g, ""));
addIcons(read("karten/app.js"));
const noIcon = [...icons].filter(g => !fs.existsSync(iconFile(g)));
const noImage = [...images].filter(f => !fs.existsSync(f));
const cardIcons = new Set([...Object.values(book), mine].flatMap(d => d.cards.flatMap(c => [...seg.segment(c.i || "")].map(x => x.segment))));

fs.writeFileSync("karten/data.js", "// Generated by karten/build.mjs - do not edit.\nwindow.KARTEN_BOOK = " + JSON.stringify(book) + ";\n");
const shell = ["karten/index.html", "karten/app.css", "karten/app.js", "karten/data.js", "karten/manifest.webmanifest",
  "karten/icon-180.png", "karten/icon-192.png", "karten/icon-512.png",
  "shared/cloud_config.js", "shared/cloud_sync.js", "shared/flashcards/fc-icons.js", "shared/flashcards/meine-cards.js",
  "shared/flashcards/karteikarten.js", "shared/flashcards/karteikarten.css"];
const files = [...new Set([...shell, ...[...icons].map(iconFile).filter(f => fs.existsSync(f)), ...[...images].filter(f => fs.existsSync(f))])];
const h = crypto.createHash("sha256");
files.forEach(f => h.update(f).update(fs.readFileSync(f)));
fs.writeFileSync("karten/files.js", `// Generated by karten/build.mjs - do not edit.\nself.KARTEN_VERSION = "${h.digest("hex").slice(0, 12)}";\nself.KARTEN_FILES = ${JSON.stringify(files, null, 1)};\n`);

const n = Object.values(book).reduce((x, d) => x + d.cards.length, 0), size = files.reduce((x, f) => x + fs.statSync(f).size, 0);
console.log(`Book cards: ${n} · Meine Wörter: ${mine.cards.length} own + ${shared.length} shared with the book · offline: ${files.length} files, ${(size / 1048576).toFixed(1)} MB`);
if (noImage.length) console.log("Missing images: " + noImage.join(", "));
const missing = noIcon.filter(g => cardIcons.has(g));
if (missing.length) console.log("Card icons without SVG (the device emoji is shown): " + missing.join(" "));
