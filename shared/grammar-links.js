/* ============================================================================
   Which exercise practises which rule (grammar card).
   Most exercises carry their `grammarId` in the chapter data; this list completes and corrects it.
   "" = the exercise is about reading / listening, the rule wouldn't help.
   Plattform pages use the cards of their three chapters: "kap7_g_indirekt_w".
   Loaded after the chapter data and before the engine (book-view.js).
   ============================================================================ */
(() => {
  "use strict";
  const LINKS = {
    1: { perfekt: "ub_4f ub_4h", "": "kb_3a" },
    2: { modal_praet: "kb_4b_c kb_5a ub_3d" },
    3: { superlativ: "kb_6d_e", "": "kb_6a kb_6b" },
    5: { g_koennte: "kb_6d kb_7c ub_6d ub_7a" },
    6: { g_adj_unbest: "kb_6", g_werden: "kb_9a ub_9b" },
    7: { g_indirekt_w: "kb_5b ub_5b", g_ort_prep: "kb_8f kb_16a ub_8f" },
    8: { g_auslautverhaertung: "ub_8c" },
    10: { g_wechselpraep: "kb_5e ub_5a", g_diminutiv_akzent: "kb_9c ub_9a ub_9b" },
    11: { g_konj2: "kb_4b ub_4c ub_4d ub_4e ub_r2", g_konj2_verw: "kb_5c kb_6 ub_6 ub_r3" },
    12: { g_satzzeichen: "kb_5b ub_5b ub_5c", g_indefinit: "ub_4b", g_relativ_akk: "ub_8c" },
    101: { kap1_perfekt: "kb_2", kap1_weil: "kb_3", kap2_modal_praet: "kb_5a kb_5b", kap3_komparativ: "kb_6" },
    102: { kap4_g_wenn: "kb_4" },
    103: { kap7_g_indirekt_w: "kb_2", kap9_g_deshalb_trotzdem: "kb_5" },
    104: { kap10_g_wechselpraep: "kb_2a kb_2b", kap10_g_als_wenn: "kb_3a kb_3b" }
  };
  // Test questions whose rule is not the one of the exercise they name.
  const QUESTIONS = {
    1: { h1: "perfekt_sein", h2: "perfekt_sein", h3: "perfekt_sein", h5: "perfekt_sein" },
    3: { k3_3: "superlativ", k3_4: "superlativ", k3_5: "superlativ" },
    4: { p6: "", p7: "" },
    5: { a4: "g_adj_best" },
    6: { k6_5: "g_adj_kein_poss", k6_6: "g_adj_kein_poss" },
    10: { k10_12: "g_diminutiv_akzent" },
    12: { k12_11: "g_relativ_nom" }
  };
  // Rules that belong together: used when a rule has no other exercise of its own.
  const FAMILY = [
    ["perfekt", "perfekt_sein"], ["artikel_kasus", "poss_dativ", "kasus_praep"], ["komparativ", "superlativ", "vergleich"],
    ["g_wenn", "g_weil_dass_wenn"], ["g_adj_unbest", "g_adj_kein_poss"], ["g_indirekt_w", "g_indirekt_ob"],
    ["g_konj2", "g_konj2_verw"], ["g_verben_praep", "g_wfragen_praep"], ["g_relativ_nom", "g_relativ_akk"]
  ];

  const apply = D => {
    for (const [card, ids] of Object.entries(LINKS[D.config.nr] || {})) {
      if (card && !D.grammarCards[card]) { console.warn("grammar-links: no card", D.config.nr, card); continue; }
      for (const id of ids.split(" ")) {
        const t = D.tasksById[id];
        if (!t) { console.warn("grammar-links: no exercise", D.config.nr, id); continue; }
        if (card) t.grammarId = card; else delete t.grammarId;
      }
    }
  };
  const D = window.BOOK_CHAPTER_DATA, sources = window.PLATFORM_SOURCES || [];
  [...sources, D].filter(Boolean).forEach(apply);

  // Rule of an exercise; on a Plattform also for "kap7_ub_4b" (an exercise of one of its chapters).
  function ruleOf(taskId) {
    const own = D.tasksById[taskId]?.grammarId;
    if (own) return D.grammarCards[own] ? own : "";
    const src = sources.find(s => String(taskId).startsWith(`kap${s.config.nr}_`));
    if (!src) return "";
    const prefix = `kap${src.config.nr}_`, id = src.tasksById[String(taskId).slice(prefix.length)]?.grammarId;
    return id && D.grammarCards[prefix + id] ? prefix + id : "";
  }

  // Rule of a question of the chapter test ({ id, task, cat }).
  function ruleOfQuestion(q) {
    if (!/Grammatik|Aussprache|Kommunikation/.test(q.cat || "")) return "";
    const m = /^kap(\d+)_(.+)$/.exec(q.id || ""), own = QUESTIONS[m ? m[1] : D.config.nr]?.[m ? m[2] : q.id];
    const rule = own === undefined ? ruleOf(q.task) : own && (m ? `kap${m[1]}_` : "") + own;
    return D.grammarCards[rule] ? rule : "";
  }

  // Exercises for the same rule: [{ nr, id, badge, title }], for a Plattform also those of its chapters.
  function similar(rule, except) {
    const m = /^kap(\d+)_(.+)$/.exec(rule), src = m && sources.find(s => s.config.nr === Number(m[1]));
    const of = (data, ids) => Object.values(data.tasksById).filter(t => ids.includes(t.grammarId))
      .map(t => ({ nr: data.config.nr, id: t.id, badge: String(t.badge || t.id).split("·")[0].trim(), title: t.title }));
    const find = ids => [...of(D, ids.map(i => (src ? `kap${m[1]}_` : "") + i)), ...(src ? of(src, ids) : [])]
      .filter(t => !(t.nr === D.config.nr && t.id === except) && `kap${t.nr}_${t.id}` !== except);
    const id = src ? m[2] : rule, own = find([id]);
    return own.length ? own : find(FAMILY.find(f => f.includes(id)) || []);
  }

  window.GrammarLinks = { ruleOf, ruleOfQuestion, similar };
})();
