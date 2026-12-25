// Combine the original chapter resources at load time, including under file://.
// The platform has its own exercise and review progress. Source task links stay in their chapter.
(() => {
  "use strict";
  const data = window.BOOK_CHAPTER_DATA;
  const nr = data.config.nr;
  const key = "kap" + nr;
  data.allTasks = Object.values(data.tasksById);
  for (const mod of data.modules) mod.tasks = mod.taskIds.map(id => data.tasksById[id]);
  data.referenceTasks = {};
  window.FLASHCARDS ||= {};
  window.CHAPTER_TESTS ||= {};
  window.TEACHER_NOTES ||= {};
  const deck = window.FLASHCARDS[key] = { chapter: nr, cards: [], wordInfo: {} };
  const bank = window.CHAPTER_TESTS[key] = { title: data.config.unitLabel, questions: [], pick: 18, vocab: 6, passPct: 80 };
  const notes = window.TEACHER_NOTES[key] = { chapter: nr, level: "A2", blocks: [] };
  for (const source of window.PLATFORM_SOURCES || []) {
    const n = source.config.nr;
    const src = "kap" + n;
    const prefix = id => src + "_" + id;
    const label = "Kapitel " + n;
    for (const kind of ["grammarCards", "redemittelCards"]) {
      for (const [id, card] of Object.entries(source[kind] || {})) {
        data[kind][prefix(id)] = { ...card, id: prefix(id), title: label + " · " + card.title };
      }
    }
    const vocab = new Map(source.vocabData.map(v => [v.id, v]));
    const taskLink = value => {
      const match = /^(\S+)\s+(ÜB|KB)$/i.exec(value || "");
      const id = source.tasksById[value] ? value : match ? (match[2] === "ÜB" ? "ub_" : "kb_") + match[1] : "kb_" + value;
      if (value === "k&k" && source.config.specialPages?.kurzKlar) {
        const page = source.config.specialPages.kurzKlar.page;
        data.referenceTasks[prefix("kk")] = { badge: label + " • kurz und klar", href: "Kapitel%20" + n + "%20v2.html?src=KB&page=" + page };
        return prefix("kk");
      }
      const task = source.tasksById[id] || source.tasksById[id.replace(/[a-z]$/, "")];
      if (!task) return "";
      data.referenceTasks[prefix(id)] = {
        badge: label + " • " + task.badge,
        href: "Kapitel%20" + n + "%20v2.html?task=" + encodeURIComponent(task.id)
      };
      return prefix(id);
    };
    for (const word of source.vocabData) {
      data.vocabData.push({ ...word, id: prefix(word.id), thema: label + " · " + word.thema, aufgabe: label + " · " + word.aufgabe });
    }
    const original = window.FLASHCARDS[src] || { cards: [] };
    for (const card of original.cards) {
      const link = taskLink(card.task || vocab.get(card.vocab)?.aufgabe);
      deck.cards.push({ ...card, id: prefix(card.id), task: link,
        vocab: card.vocab ? prefix(card.vocab) : undefined, covers: card.covers?.map(prefix) });
    }
    for (const [id, word] of Object.entries(original.wordInfo || {})) {
      deck.wordInfo[prefix(id)] = { ...word, vocab: prefix(word.vocab || id) };
    }
    for (const q of window.CHAPTER_TESTS[src]?.questions || []) {
      bank.questions.push({ ...q, id: prefix(q.id), cat: label + " · " + q.cat, task: taskLink(q.task) });
    }
    for (const block of window.TEACHER_NOTES[src]?.blocks || []) {
      notes.blocks.push({ ...block, module: label + (block.module ? " · " + block.module : ""), tasks: [] });
    }
  }
  // window.PLATFORM_SOURCES stays: grammar-links.js reads which exercise belongs to which rule.
})();
