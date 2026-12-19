/* ============================================================================
   Netzwerk neu A2 · Kapitel 1 — book pages for the v2 engine
   ----------------------------------------------------------------------------
   Every page is real HTML, like Kap. 4: the book text is selectable text, the
   photos are clean images cut from the Allango edition (assets/kap1_v2/img),
   and the tasks sit inline on the page (shared task-type renderer, R = {} so
   the exercise window and Lesemodus keep the generic cards).
   A page without an entry in PAGE_HTML falls back to the Allango page image
   with tappable task markers (PAGE_SPOTS).
   ========================================================================== */
(() => {
  "use strict";

  // Task markers on the original pages (x/y in % of the page, from the Allango PDF text layer).
  // A tap on a marker opens that task; the marker shows its state (solved / tried).
  const PAGE_SPOTS = {
    KB_6: [{"task": "kb_1a", "label": "1a", "x": 10.8, "y": 67.8}, {"task": "kb_1b", "label": "1b", "x": 12.6, "y": 71.8}, {"task": "kb_1c", "label": "1c", "x": 12.9, "y": 80.9}],
    KB_7: [{"task": "kb_2a", "label": "2a", "x": 11.3, "y": 67.8}, {"task": "kb_2b", "label": "2b", "x": 13.1, "y": 85.8}],
    KB_8: [{"task": "kb_3a", "label": "3a", "x": 10.8, "y": 11.2}, {"task": "kb_3b", "label": "3b", "x": 12.6, "y": 68.5}, {"task": "kb_3c", "label": "3c", "x": 12.9, "y": 81.6}],
    KB_9: [{"task": "kb_4a", "label": "4a", "x": 11.3, "y": 8.8}, {"task": "kb_4b", "label": "4b", "x": 13.1, "y": 38.3}, {"task": "kb_4c", "label": "4c", "x": 13.3, "y": 42.3}, {"task": "kb_4d", "label": "4d", "x": 13.1, "y": 64.5}, {"task": "kb_5a", "label": "5a", "x": 11.3, "y": 70.2}, {"task": "kb_5b", "label": "5b", "x": 13.1, "y": 79.2}],
    KB_10: [{"task": "kb_6a", "label": "6a", "x": 10.8, "y": 11.2}, {"task": "kb_6b", "label": "6b", "x": 12.6, "y": 44}, {"task": "kb_7a", "label": "7a", "x": 10.8, "y": 79.2}],
    KB_11: [{"task": "kb_7b", "label": "7b", "x": 13.1, "y": 7.9}, {"task": "kb_7c", "label": "7c", "x": 13.3, "y": 35.8}, {"task": "kb_7d", "label": "7d", "x": 13.1, "y": 49.8}, {"task": "kb_8a", "label": "8a", "x": 11.3, "y": 58.7}, {"task": "kb_8b", "label": "8b", "x": 13.1, "y": 62.9}, {"task": "kb_8c", "label": "8c", "x": 13.3, "y": 84.9}],
    KB_12: [{"task": "kb_9a", "label": "9a", "x": 10.8, "y": 11.2}, {"task": "kb_9b", "label": "9b", "x": 12.6, "y": 24.3}, {"task": "kb_9c", "label": "9c", "x": 12.9, "y": 28.5}, {"task": "kb_9d", "label": "9d", "x": 12.6, "y": 78.4}, {"task": "kb_9e", "label": "9e", "x": 12.8, "y": 84.9}, {"task": "kb_9f", "label": "9f", "x": 13.1, "y": 90.7}],
    KB_13: [{"task": "kb_10", "label": "10a", "x": 10.1, "y": 11.2}, {"task": "kb_10c", "label": "10c", "x": 13.3, "y": 86.6}, {"task": "kb_10d", "label": "10d", "x": 13.1, "y": 90.7}],
    KB_14: [{"task": "kb_11", "label": "11", "x": 11.1, "y": 11}, {"task": "kb_12", "label": "12", "x": 11.3, "y": 40.4}, {"task": "kb_13a", "label": "13a", "x": 9.4, "y": 58.7}, {"task": "kb_13b", "label": "13b", "x": 12.6, "y": 69.4}, {"task": "kb_13c", "label": "13c", "x": 12.9, "y": 86.6}],
    UB_78: [{"task": "ub_1a", "label": "1a", "x": 10.8, "y": 11.2}, {"task": "ub_1b", "label": "1b", "x": 12.6, "y": 44.9}, {"task": "ub_1c", "label": "1c", "x": 12.9, "y": 58.7}, {"task": "ub_1d", "label": "1d", "x": 12.6, "y": 75.1}],
    UB_79: [{"task": "ub_1e", "label": "1e", "x": 13.1, "y": 7.9}, {"task": "ub_2", "label": "2", "x": 12.9, "y": 29}, {"task": "ub_3a", "label": "3a", "x": 11.3, "y": 82.5}],
    UB_80: [{"task": "ub_3b", "label": "3b", "x": 12.6, "y": 7.9}, {"task": "ub_3c", "label": "3c", "x": 12.9, "y": 26}, {"task": "ub_4a", "label": "4a", "x": 10.8, "y": 48.9}, {"task": "ub_4b", "label": "4b", "x": 12.6, "y": 81.6}],
    UB_81: [{"task": "ub_4c", "label": "4c", "x": 13.3, "y": 7.9}, {"task": "ub_4d", "label": "4d", "x": 13.1, "y": 46.5}],
    UB_82: [{"task": "ub_4e", "label": "4e", "x": 12.8, "y": 7.9}, {"task": "ub_4f", "label": "4f", "x": 13.1, "y": 27.6}, {"task": "ub_4g", "label": "4g", "x": 12.6, "y": 73.5}, {"task": "ub_4h", "label": "4h", "x": 12.4, "y": 84.9}],
    UB_83: [{"task": "ub_5a", "label": "5a", "x": 11.3, "y": 7.9}, {"task": "ub_6", "label": "6", "x": 12.9, "y": 28.2}, {"task": "ub_7a", "label": "7a", "x": 11.3, "y": 45.6}, {"task": "ub_7b", "label": "7b", "x": 13.1, "y": 57.1}, {"task": "ub_7c", "label": "7c", "x": 13.3, "y": 76}],
    UB_84: [{"task": "ub_7d", "label": "7d", "x": 12.6, "y": 7.9}, {"task": "ub_7ef", "label": "7e", "x": 12.8, "y": 26.8}, {"task": "ub_7g", "label": "7g", "x": 12.6, "y": 62.9}],
    UB_85: [{"task": "ub_7h", "label": "7h", "x": 12.9, "y": 7.9}, {"task": "ub_8a", "label": "8a", "x": 11.3, "y": 43.2}, {"task": "ub_8b", "label": "8b", "x": 13.1, "y": 71.1}],
    UB_86: [{"task": "ub_9a", "label": "9a", "x": 10.8, "y": 11.2}, {"task": "ub_9b", "label": "9b", "x": 12.6, "y": 56.3}, {"task": "ub_10", "label": "10", "x": 11.1, "y": 74.1}],
    UB_87: [{"task": "ub_r1", "label": "R1", "x": 11.4, "y": 7.7}, {"task": "ub_r2", "label": "R2", "x": 11.4, "y": 28.2}, {"task": "ub_r3", "label": "R3", "x": 11.4, "y": 54.4}],
    UB_89: [{"task": "ub_lws1", "label": "LW 1", "x": 6.7, "y": 49.1}, {"task": "ub_lws2", "label": "LW 2", "x": 6.7, "y": 63}]
  };

  const IMG = "assets/kap1_v2/img/";

  window.BOOK_PAGE_RENDERERS = window.BOOK_PAGE_RENDERERS || {};

  window.BOOK_PAGE_RENDERERS.kap1 = function (kit) {
    const { DATA, escapeHtml } = kit;
    const esc = escapeHtml;

    // ---------------- building blocks ----------------
    function img(file, alt, style) {
      return `<img loading="lazy" decoding="async" class="zoomable-img" src="${IMG}${file}.webp" alt="${esc(alt || "")}"${style ? ` style="${style}"` : ""} draggable="false" />`;
    }
    function photo(file, letter, alt, style) {
      return `<figure class="k1-photo"${style ? ` style="${style}"` : ""}>${img(file, alt)}${letter ? `<span class="k1-letter">${letter}</span>` : ""}</figure>`;
    }
    // photo with the person's text in a speech bubble next to it
    function portrait(file, letter, name, text, opts) {
      const o = opts || {};
      return `<div class="k1-portrait${o.rev ? " is-rev" : ""}"${o.style ? ` style="${o.style}"` : ""}>
        ${photo(file, letter, name)}
        <div class="k1-bubble${o.rev ? " is-rev" : ""}">${text}</div>
      </div>`;
    }
    const sec = (title) => `<div class="kp-sec-title">${title}</div>`;
    const gbox = (title, html) => `<div class="kp-gbox"><span class="kp-g-badge">G</span>${title ? `<div class="kp-g-title">${title}</div>` : ""}${html}</div>`;
    const tip = (title, html) => `<div class="kp-tip-box"><span class="kp-dark-badge">!</span>${title ? `<strong>${title}</strong><br>` : ""}${html}</div>`;
    const rede = (html) => `<div class="kp-rede-box"><span class="kp-rede-badge">${kit.ico ? kit.ico("chat", 13) : "“”"}</span>${html}</div>`;
    const hand = (txt) => `<span class="k1-hand">${txt}</span>`;
    // longer text with a photo beside it (KB 8 Julia/Jonas)
    function article(file, name, html, opts) {
      const o = opts || {};
      return `<div class="k1-article${o.rev ? " is-rev" : ""}">${photo(file, "", name)}<div class="k1-text"><strong class="k1-name">${name}</strong> ${html}</div></div>`;
    }
    // chat message with optional photo (KB 10)
    function msg(opts) {
      return `<div class="k1-msg">
        <div class="k1-msg-head">${opts.to ? `<span class="k1-msg-to">${opts.to}</span>` : ""}</div>
        ${opts.img ? img(opts.img, opts.alt || "", "") : ""}
        <div class="k1-msg-body">${opts.text}${opts.time ? `<span class="k1-msg-time">${opts.time}</span>` : ""}</div>
        ${opts.after ? `<div class="k1-msg-reply">Ben: …</div><div class="k1-msg-body" style="margin-top:6px;">${opts.after}</div>` : ""}
        ${opts.letter ? `<span class="k1-letter">${opts.letter}</span>` : ""}
      </div>`;
    }
    function canDo(txt, kb, ub) {
      return `<div class="k1-cando k1-cando-one"><div class="k1-cando-h"><span>${txt}</span><span>KB ${kb}</span><span>${ub ? "ÜB " + ub : ""}</span></div></div>`;
    }
    const lws = (title, words) => `<div class="k1-lws-grp"><div class="k1-lws-h">${title}</div>${words.map(w => `<div class="k1-lws-w">${w}</div>`).join("")}</div>`;
    // a little table: rows of cells
    const table = (rows, cls) => `<table class="k1-table${cls ? " " + cls : ""}">${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join("")}</tr>`).join("")}</table>`;
    const lbl = (x) => `<span class="k1-lbl">${x}</span>`;
    const o = (x) => `<span class="kp-verb-o">${x}</span>`;

    // a task inline on the page; the page already shows its photos and texts,
    // so the task's own picture/stimulus block is left out unless opts.stim
    let used = null;
    function task(id, opts) {
      const t = DATA.tasksById[id];
      if (!t) return "";
      if (used) used.add(id);
      const o = opts || {};
      const tt = Object.assign({}, t, o.stim ? {} : { stimulusHtml: "", images: [], sideImg: null }, o.title ? { title: o.title.replace(/<[^>]+>/g, "") } : {});
      return kit.genericTaskHtml(tt);
    }

    // ---------------- the pages ----------------
    const PAGE_HTML = {
      KB_6: () => `
        <div class="kp-cover-banner">
          <div class="kp-cover-goals">sich vorstellen | über Vergangenes berichten | sich verabreden | etwas begründen | Informationen auf einer Homepage verstehen | ein Restaurant vorstellen | Wörter mit allen Sinnen lernen</div>
          <h1 class="kp-cover-h1">Und was machst du?</h1>
        </div>
        <div class="k1-cover-grid">
          ${portrait("kb06_1", "A", "Ben", "Meine Eltern sind schon Rentner und leben auf dem Land. Ich habe einen Bruder und eine Schwester. Mein Bruder ist geschieden und hat eine Tochter. Sie ist total süß. Meine Schwester hat noch keine Kinder. Ich auch nicht, aber in ein paar Jahren möchte ich gern Kinder haben.")}
          ${portrait("kb06_2", "B", "Marie", "Nach der Schule habe ich eine Ausbildung gemacht und jetzt arbeite ich als Bankkauffrau. Ich habe nette Kollegen und meine Arbeit macht mir Spaß. Aber vielleicht studiere ich auch noch an der Uni, mal sehen.", { rev: true })}
        </div>
        ${task("kb_1a")}
        ${task("kb_1b")}
        ${task("kb_1c")}
      `,
      KB_7: () => `
        <div class="kp-cover-right-top"></div>
        <div class="k1-cover-grid">
          <div class="k1-row-num">
            ${portrait("kb07_2", "C", "Matteo", "Meine Mutter kommt aus Österreich und mein Vater ist in Italien geboren. Ich habe also zwei Muttersprachen und spreche Italienisch und Deutsch fließend. Ich habe auch Englisch und Französisch gelernt, aber Französisch spreche ich nur ein bisschen.")}
            <div class="kp-cover-num-card k1-num-card">1</div>
          </div>
          ${portrait("kb07_1", "D", "Jonas", "Ich komme aus Basel und lebe jetzt in Zürich. Meine Freundin und ich haben ein Apartment im Stadtzentrum. Wir haben es zusammen renoviert. Es ist klein, aber schön. Uns gefällt das Leben in der Stadt, aber manchmal ist es auch ein bisschen laut und stressig.", { rev: true })}
          ${portrait("kb07_3", "E", "Julia", "Ich treffe gern meine Freundinnen und Freunde. Dann kochen wir zusammen oder gehen ins Restaurant. Ich mache auch gern Sport. Ich spiele Basketball und ich reite. Meine Eltern haben ein Pferd. Am Wochenende auf dem Sofa liegen und ein gutes Buch lesen – das finde ich auch toll.")}
        </div>
        ${task("kb_2a")}
        ${task("kb_2b")}
        <div class="kp-speech">Ich heiße Natascha. Ich bin verheiratet und habe einen Sohn. Er heißt …</div>
      `      ,
      KB_8: () => `
        ${sec("Und was hast du gemacht?")}
        ${task("kb_3a", { title: "Das letzte Jahr. Arbeiten Sie zu zweit. Jede/r liest einen Text und wählt eine Überschrift. Zwei Überschriften passen nicht." })}
        ${article("kb08_2", "Julia", "Das letzte Jahr war echt spannend. Es ist viel passiert. Ich habe meine Ausbildung zur Augenoptikerin beendet. Im Juni habe ich meine Prüfungen geschrieben. Ich habe sehr viel gelernt. Das war natürlich stressig. Zum Glück habe ich gute Noten bekommen. Dann bin ich mit einer Freundin nach Spanien geflogen. Lilly hat früher dort gelebt und spricht perfekt Spanisch. Wir haben ein Auto gemietet und sind drei Wochen lang durch das Land gefahren. Wir haben auch Lillys Freunde in Madrid besucht. Im August hat meine Schwester geheiratet und ich habe mit ihr zusammen das Fest organisiert. Das war viel Arbeit, aber die Hochzeit war wirklich romantisch. Viele Freunde und Verwandte sind gekommen und wir haben zusammen gefeiert.")}
        ${article("kb08_1", "Jonas", "Ich bin letztes Jahr umgezogen, wohne jetzt in Zürich und studiere Biologie. Im Herbst habe ich mein Studium angefangen. Zuerst habe ich keine Wohnung gefunden, aber ich habe immer weitergesucht und jetzt habe ich ein Apartment im Zentrum. Das hat mir gleich gefallen. Meine Freundin ist dann auch nach Zürich gekommen, sie studiert Mathematik. Vorher hat sie in Bern gewohnt, aber jetzt leben wir zusammen. Für zwei Leute ist die Wohnung etwas klein, aber es geht. Wir sind sehr aktiv und haben schon viele Leute kennengelernt, das ist toll. Und ich habe jetzt ein neues Hobby: Ich spiele Tennis. Ich habe an einem Kurs teilgenommen und es macht wirklich Spaß. Vielleicht melde ich mich bald in einem Verein an.", { rev: true })}
        <div class="k1-cols k1-cols-task">
          <div>${task("kb_3b", { title: "Was haben Julia und Jonas letztes Jahr gemacht? Lesen Sie noch einmal Ihren Text und notieren Sie wichtige Informationen. Berichten Sie dann Ihrem Partner / Ihrer Partnerin." })}</div>
          <div>${gbox("Genitiv: Name + <em>s</em>", `
            <div>die Schwester von Julia → Julia<b>s</b> Schwester</div>
            <div><b>!</b> die Freundin von Jona<b>s</b> → Jona<b>s’</b> Freundin</div>
            <div><b>!</b> auch nach <em>-ß, -x, -z</em>: Frau Wei<b>ß’</b> Kollegin, Ma<b>x’</b> Bruder, Li<b>z’</b> Freund</div>`)}</div>
        </div>
        ${task("kb_3c", { title: "Wer hat was gemacht? Ergänzen Sie zu zweit." })}
      `,
      KB_9: () => `
        ${task("kb_4a", { title: "Lesen Sie die Texte in 3a und die Sätze in 3c und markieren Sie alle Verben im Perfekt. Machen Sie dann eine Tabelle.", stim: true })}
        ${gbox("Perfekt", `
          <div class="k1-satz"><span>Jonas</span> ${o("hat")} <span>ein Hobby</span> ${o("gefunden.")}</div>
          <div class="k1-satz"><span>Julia</span> ${o("ist")} <span>durch Spanien</span> ${o("gereist.")}</div>
          <div class="k1-satz k1-satz-lbl"><span></span><span>2: <em>haben / sein</em></span><span></span><span>Partizip II</span></div>
          <div class="kp-g-title" style="margin-top:8px;">Partizip II</div>
          ${table([
            ["regelmäßige Verben:", `sie ist <b>ge</b>reis<b>t</b>`],
            ["Verben auf <em>-ieren</em>:", `es ist passier<b>t</b>`],
            ["unregelmäßige Verben:", `er hat <b>ge</b>f<b>u</b>nd<b>en</b>`],
            ["trennbare Verben:", `er hat weiter<b>ge</b>such<b>t</b>`],
            ["nicht trennbare Verben:", `sie hat beende<b>t</b>`]
          ])}`)}
        ${task("kb_4b", { title: "Wie bildet man das Perfekt in Ihrer Sprache? Vergleichen Sie." })}
        <div class="k1-pics4">
          ${["Wandern in den Bergen", "In Berlin", "Auf einer Party", "Marathon"].map((alt, i) => photo("kb09_" + (i + 1), "ABCD"[i], alt)).join("")}
        </div>
        ${task("kb_4c", { title: "Was hat Greta letztes Jahr gemacht? Hören Sie und ordnen Sie die Bilder in die richtige Reihenfolge. Sprechen Sie dann zu zweit." })}
        <div class="k1-hand-note">${hand("Letztes Jahr hat Greta …")}</div>
        ${task("kb_4d", { title: "Was haben Sie letztes Jahr gemacht? Schreiben Sie einen Text wie in 3a. Sie können auch über ein Fantasie-Jahr schreiben." })}
        ${task("kb_5a", { title: "Aussprache: <em>ch</em>. Hören Sie <em>ch</em> wie in <em>ich</em> oder <em>ch</em> wie in <em>acht</em>? Kreuzen Sie an." })}
        ${task("kb_5b", { title: "Ordnen Sie die Wörter in die Tabelle. Hören Sie dann zur Kontrolle." })}
        ${tip("", `nach <em>a, o, u</em> und <em>au</em> → <em>ch</em> wie in <em>acht</em><br>nach allen anderen Vokalen und Konsonanten → <em>ch</em> wie in <em>ich</em>`)}
      `,
      KB_10: () => `
        ${sec("Wollt ihr kommen?")}
        ${task("kb_6a", { title: "Sehen Sie die Fotos an. Wo ist Ben? Was macht er? Sprechen Sie im Kurs." })}
        <div class="k1-msgs">
          ${msg({ to: "Felix, Marvin, Lea", img: "kb10_1", alt: "Berge im Allgäu", text: "Es ist so schön in Oberstdorf. Aber morgen fahr ich wieder zurück.", time: "10:08" })}
          ${msg({ to: "Felix, Marvin, Lea", img: "kb10_2", alt: "Käse", text: "Wer kann da Nein sagen?", time: "11:39" })}
          ${msg({ to: "Felix, Marvin, Lea", img: "kb10_3", alt: "Ben mit Einkäufen", text: "Wollt ihr morgen Abend kommen? Es gibt Spezialitäten aus dem Allgäu.", time: "17:53" })}
        </div>
        <div class="k1-msgs">
          ${msg({ letter: "A", to: "Felix", text: "Lang nicht gesehen. Komme gern. Kann ich was mitbringen?", after: "Bis heute Abend bei dir!" })}
          ${msg({ letter: "B", to: "Marvin", text: "Ich kann erst später, muss arbeiten. Überstunden! Ist das auch okay?", after: "Mach ich." })}
          ${msg({ letter: "C", to: "Lea", text: "Danke für die Einladung. Ich kann leider nicht.", after: "Besuche meinen Vater. Er hat die Grippe. " + img("kb10_4", "Emoji", "width:22px;height:22px;vertical-align:middle;display:inline-block;margin:0;") })}
        </div>
        ${task("kb_6b", { title: "Lesen Sie die Nachrichten von Bens Freunden. Ordnen Sie Bens Antworten zu." })}
        <div class="kp-gut-box k1-gut"><span class="kp-dark-badge">“</span><strong>Gut gesagt: Kurzformen in Nachrichten</strong>
          ${table([["Das mache ich.", "Mach ich."], ["Ich komme gern.", "Komme gern."], ["Ich habe dich lang nicht gesehen.", "Lang nicht gesehen."], ["Es ist alles da.", "Alles da."]])}
        </div>
        ${task("kb_7a", { title: "Was passt zusammen? Ordnen Sie zu." })}
      `,
      KB_11: () => `
        ${task("kb_7b", { title: "Markieren Sie die Verben in 7a und ergänzen Sie dann die Nebensätze mit <em>weil</em>. Wo stehen die Verben im Hauptsatz und im Nebensatz?" })}
        ${gbox("Nebensatz mit <em>weil</em>: etwas begründen", `
          ${table([
            ["<b>Hauptsatz 1</b>", "", "", "<b>Hauptsatz 2</b>", "", ""],
            ["Lea", o("kann"), "nicht kommen.", "Sie", o("besucht"), "ihren Vater."],
            ["Ben", o("schreibt"), "den Freunden.", "Er", o("will"), "sie einladen."],
            ["Felix", o("kommt"), "gern.", "Er", o("hat"), "Ben lang nicht gesehen."]
          ], "k1-gram")}
          ${table([
            ["<b>Hauptsatz</b>", "", "", "<b>Nebensatz</b>", "", ""],
            ["Lea", o("kann"), "nicht kommen,", "<b>weil</b> sie", "ihren Vater", o("besucht") + "."],
            ["Ben", o("schreibt"), "den Freunden,", "<b>weil</b> er", "sie einladen", o("will") + "."],
            ["Felix", o("kommt"), "gern,", "<b>weil</b> er", "Ben lang nicht gesehen", o("hat") + "."],
            ["", lbl("2"), "", lbl("<b>weil</b> + Subjekt"), "", lbl("Satzende: Verb")]
          ], "k1-gram")}`)}
        ${task("kb_7c", { title: "Was passt zusammen? Ordnen Sie zu und schreiben Sie Sätze mit <em>weil</em>.", stim: true })}
        <div class="k1-cols">
          <div>${task("kb_7d", { title: "Notieren Sie fünf Fragen mit <em>Warum</em>. Gehen Sie durch den Kursraum und stellen Sie jede Frage einer anderen Person. Notieren Sie die Antworten." })}
            <div class="kp-speech">Lara, warum isst du heute nichts?</div> <div class="kp-speech">Weil ich keinen Hunger habe.</div></div>
          <div>${tip("Warum …?", "Oft antwortet man auf Fragen mit <em>Warum</em> nur mit einem <em>weil</em>-Satz.")}</div>
        </div>
        ${task("kb_8a", { title: "Leas Anruf. Hören Sie. Machen Sie Notizen zu den Fragen: Was? Warum? Wann?" })}
        ${task("kb_8b", { title: "Hören Sie das Gespräch noch einmal. Was sagen Lea und Ben? Kreuzen Sie an." })}
        ${task("kb_8c", { title: "Planen und spielen Sie drei Verabredungen. Sprechen Sie mit drei verschiedenen Personen." })}
        <div class="k1-cols">
          <div class="k1-flow"><span>etwas vorschlagen</span><span>den Vorschlag ändern</span><span>antworten: absagen und begründen · nachfragen · zusagen</span></div>
          <div class="k1-chips">ins Kino gehen | zu einem Konzert gehen | zu einem Fußballspiel gehen | einen Kaffee trinken | auf den Flohmarkt gehen | gemeinsam lernen | eine Party machen | …</div>
        </div>
      `,
      KB_12: () => `
        ${sec("Essen ohne Licht")}
        ${task("kb_9a", { title: "Hören Sie das Gespräch von Nele und Gloria. Welche Sätze sind richtig? Kreuzen Sie an." })}
        ${task("kb_9b", { title: "Möchten Sie gern ein Restaurant wie das „lichtlos“ besuchen? Warum? Warum nicht?" })}
        ${task("kb_9c", { title: "Julia informiert sich auf der Homepage. Ordnen Sie die Antworten den Fragen zu." })}
        <div class="kp-win k1-web">
          <div class="k1-web-banner">${img("kb12_1", "Restaurant ohne Licht", "")}${img("kb12_2", "Essen im Dunkeln", "")}</div>
          <div class="k1-web-title">FAQs</div>
          <div class="k1-cols">
            <ol class="k1-faq-q">
              <li>Was macht Essen in einem Restaurant ohne Licht so besonders?</li>
              <li>Was darf man ins Restaurant mitnehmen?</li>
              <li>Wie kann ich mein Essen auswählen? Wie bezahle ich?</li>
              <li>Ich brauche etwas, ich suche das WC, mir ist schlecht, ich habe Angst. Was kann ich machen?</li>
              <li>Wie bekomme ich einen Platz? Wann muss ich reservieren?</li>
            </ol>
            <div class="k1-faq-a">
              <p><b>A</b> Wir empfangen Sie am Eingang. An der Rezeption bestellen Sie aus unserer Speisekarte und hier bekommen Sie nach dem Essen auch Ihre Rechnung.</p>
              <p><b>B</b> Wir sagen Ihnen den Namen vom Kellner / von der Kellnerin. Rufen Sie. Er/Sie kommt sofort und hilft Ihnen weiter.</p>
              <p><b>C</b> Reservieren Sie Ihre Plätze ca. eine Woche vor Ihrem Besuch (<u>Reservierung</u>). Sie bekommen spätestens drei Tage vor dem Termin eine Nachricht.</p>
              <p><b>D</b> Sie lernen eine andere Welt kennen. Man kann nichts sehen, dafür sind die anderen Sinne sehr aktiv: Hören, Schmecken, Riechen und Fühlen werden wichtig.</p>
              <p><b>E</b> Sie können fast alles mitbringen. Handys und Kameras müssen aus sein. Telefonieren und Fotografieren ist bei uns verboten, Zigaretten rauchen wie in allen anderen Restaurants auch.</p>
            </div>
          </div>
        </div>
        ${task("kb_9d", { title: "Welche Informationen finden Sie zu den folgenden Punkten im Text? Notieren Sie." })}
        <div class="k1-chips">Warum ein Restaurant ohne Licht? | Vor und nach dem Essen | Regeln für den Aufenthalt</div>
        ${task("kb_9e", { title: "Sie möchten mit einem Freund / einer Freundin aus Ihrem Land in ein Restaurant wie das „lichtlos“ gehen. Schreiben Sie ihm/ihr in Ihrer Sprache eine kurze Nachricht mit den Informationen aus 9d." })}
        ${task("kb_9f", { title: "Recherchieren Sie: Welche besonderen Restaurants gibt es bei Ihnen? Stellen Sie Ihre Ergebnisse im Kurs vor." })}
      `,
      KB_13: () => `
        ${sec("Lernen mit allen Sinnen")}
        <div class="k1-cols" style="grid-template-columns:1fr 210px;">
          <div class="k1-text"><b>a</b> Lernerfahrungen. Bereiten Sie gemeinsam die Stationen A–E vor. Jede/r muss etwas mitbringen und darf es den anderen nicht zeigen.<br><b>b</b> Spielen Sie zu dritt oder zu viert. Gehen Sie von Station zu Station.</div>
          ${tip("Lernen mit allen Sinnen", "Lernen Sie Wörter so: Bilder ansehen, mit den Händen fühlen, riechen, hören, schmecken.")}
        </div>
        <div class="k1-cols" style="grid-template-columns:1.25fr 1fr;align-items:start;">
          ${photo("kb13_1", "", "Stationen im Kursraum", "margin:0;")}
          <div class="k1-stations">
            <p><b>A</b> A beginnt und beschreibt einen Gegenstand im Kursraum: „Ich sehe etwas. Das ist rot.“ Die anderen raten: „Deine Tasche?“ – A: „Nein. Ich sehe etwas. Das ist rot und klein.“ – „Luisas Stift?“ – A: „Ja, genau.“</p>
            <p><b>B</b> In einer Tasche liegen zehn Gegenstände. A nimmt einen Gegenstand in der Tasche in die Hand und fühlt: Was ist das? Richtig geraten? A bekommt den Gegenstand. B macht weiter. <i>„Ich glaube, das ist ein Stift.“</i></p>
            <p><b>C</b> A macht die Augen zu. Die anderen tun etwas. A hört gut zu: Was machen die anderen? Er/Sie beschreibt.</p>
            <p><b>D</b> Schließen Sie die Augen! Riechen Sie: Was ist das? A beginnt. <i>„Das riecht wie ein Apfel.“</i></p>
            <p><b>E</b> A hat die Augen zu und probiert etwas: Was ist das? Wie schmeckt das? <i>„Das schmeckt süß.“</i></p>
          </div>
        </div>
        ${task("kb_10")}
        ${task("kb_10c", { title: "Notieren Sie. Welche Wörter haben Sie neu gelernt? Welche Wörter haben Sie wiederholt?" })}
        ${task("kb_10d", { title: "Eine Woche später: Welche Wörter wissen Sie noch? Welches Wort haben Sie gesehen, gefühlt, gehört, geschmeckt, gerochen? Notieren Sie." })}
      `,
      KB_14: () => `
        ${sec("Die Netzwerk-WG")}
        <div class="k1-pics4">
          ${["Bea", "Max", "Luca", "Anna"].map((n, i) => `<figure class="k1-photo">${img("kb14_" + (i + 1), n)}<figcaption>${n}</figcaption></figure>`).join("")}
        </div>
        ${task("kb_11", { title: "Das sind wir. Sehen Sie Szene 1. Was passt zu wem? Notieren Sie die Namen." })}
        ${photo("kb14_5", "", "Die WG in der Küche", "width:240px;margin:4px 0 6px 48px;")}
        ${task("kb_12", { title: "Wir haben etwas mitgebracht. Sehen Sie Szene 2. Was wissen Sie über die Personen? Ordnen Sie zu." })}
        ${task("kb_13a", { title: "Lecker! Sehen Sie Szene 3. Wer macht was? Notieren Sie die Namen." })}
        <div class="k1-pics4">${[6, 7, 8, 9].map((n, i) => photo("kb14_" + n, "ABCD"[i], "Szene 3, Bild " + "ABCD"[i])).join("")}</div>
        <div class="k1-chips">1. Hm, schmeckt scharf! | 2. Mhh, super süß! | 3. Riecht nach Fleisch. | 4. Das sieht ja lecker aus!</div>
        ${task("kb_13b", { title: "Sehen Sie die Szene noch einmal. Was sagt Annas Freundin? Ordnen Sie zu." })}
        <div class="k1-text k1-box">Knipp ist eine Spezialität aus Bremen. Es ist wie eine Wurst aus Schweine- und Rindfleisch. Knipp kann man kalt oder warm auf einem Brot essen. Oder man brät es in der Pfanne und isst dazu Kartoffeln und Gurken oder Apfelmus.</div>
        ${task("kb_13c", { title: "Lesen Sie die Beschreibung. Was ist Knipp? Möchten Sie es probieren? Stellen Sie dann eine typische Spezialität aus Ihrem Land / Ihrer Stadt vor." })}
      `,
      KB_15: () => `
        <div class="k1-cols">
          ${rede(`<b>sich vorstellen</b><br>Ich komme aus … / Ich lebe jetzt in … · Meine Eltern / Mein Bruder / Meine Schwester … · Ich bin verheiratet/geschieden/ledig. · Ich habe ein Kind / keine/zwei/… Kinder. · Ich habe eine Ausbildung zum/zur … gemacht. · Ich arbeite als … / Ich studiere … · In der Freizeit mache/gehe/spiele/… ich … / Ich … gern. · Ich spreche Deutsch/Englisch/… / Ich habe Deutsch/Englisch/… gelernt.`)}
          ${rede(`<b>sich verabreden</b><br><b>etwas vorschlagen</b>: Gehen wir zusammen …? · Ich möchte … · Ich gehe … Kommst du mit? · Hast du auch Lust? · Hast du am/um … Zeit?<br><b>zusagen</b>: Das ist eine gute Idee. · Oh ja, gern. · Einverstanden.<br><b>absagen</b>: Ich möchte gern, aber … · Schade, da geht es leider nicht. · Da kann ich leider nicht, weil …<br><b>nachfragen</b>: Wann möchtest du …? · Wann / Um wie viel Uhr geht es los? · Geht es auch (ein bisschen) früher/später? · Kann ich … mitbringen?`)}
        </div>
        ${gbox("Genitiv: Name + <em>s</em>", `<div>die Schwester von Julia → Julia<b>s</b> Schwester · die Freunde von Lilly → Lilly<b>s</b> Freunde</div><div><b>!</b> die Freundin von Jona<b>s</b> → Jona<b>s’</b> Freundin · <b>!</b> auch nach <em>-ß, -x, -z</em>: Frau Wei<b>ß’</b> Kollegin, Ma<b>x’</b> Bruder, Li<b>z’</b> Freund</div>`)}
        ${gbox("Perfekt: Satzklammer", `<div class="k1-satz"><span>Jonas</span> ${o("hat")} <span>ein Hobby</span> ${o("gefunden.")}</div><div class="k1-satz"><span>Julia</span> ${o("ist")} <span>durch Spanien</span> ${o("gereist.")}</div><div class="k1-satz k1-satz-lbl"><span></span><span>2: <em>haben / sein</em></span><span></span><span>Partizip II</span></div>`)}
        ${gbox("Partizip II", table([
          ["regelmäßige Verben:", "<b>ge…(e)t</b>", "ist <b>ge</b>reis<b>t</b>, hat <b>ge</b>lern<b>t</b>, hat <b>ge</b>heirat<b>et</b>"],
          ["Verben auf <em>-ieren</em>:", "<b>…t</b>", "hat studier<b>t</b>, hat organisier<b>t</b>, ist passier<b>t</b>"],
          ["unregelmäßige Verben:", "<b>ge…en</b>", "hat <b>ge</b>f<b>u</b>nd<b>en</b>, hat <b>ge</b>schr<b>ie</b>b<b>en</b>, hat <b>ge</b>h<b>o</b>lf<b>en</b>"],
          ["trennbare Verben:", "<b>…ge…t/en</b>", "hat weiter<b>ge</b>such<b>t</b>, hat kennen<b>ge</b>lern<b>t</b>, ist um<b>ge</b>z<b>ogen</b>"],
          ["nicht trennbare Verben:", "<b>…t/en</b>", "hat beende<b>t</b>, hat besuch<b>t</b>, hat gefall<b>en</b>"]
        ]))}
        ${gbox("Perfekt mit <em>sein</em>: A → B", `<div>er/sie <b>ist</b> gereist, er/sie <b>ist</b> geflogen, er/sie <b>ist</b> gekommen</div><div><b>!</b> es <b>ist</b> passiert, er/sie <b>ist</b> geblieben</div>`)}
        ${gbox("Nebensatz mit <em>weil</em>", `${table([
          ["<b>Hauptsatz</b>", "", "", "<b>Nebensatz</b>", "", ""],
          ["Ben", "lädt", "die Freunde ein,", "<b>weil</b> er", "im Urlaub", o("war") + "."],
          ["Felix", "kommt", "gern,", "<b>weil</b> er", "Ben lang nicht gesehen", o("hat") + "."],
          ["Marvin", "kommt", "erst später,", "<b>weil</b> er", "arbeiten", o("muss") + "."],
          ["", "", "", lbl("<b>weil</b> + Subjekt"), "", lbl("Verb: Satzende")]
        ], "k1-gram")}<div style="margin-top:4px;">Der Nebensatz beginnt mit <em>weil</em>, dann folgt das Subjekt. Das konjugierte Verb steht ganz am Ende.</div>`)}
      `
      ,
      UB_78: () => `
        ${sec("Und was machst du?")}
        <div class="k1-pics4" style="grid-template-columns:150px 150px;justify-content:center;gap:80px;">${photo("ub78_1", "", "Frau mit Fragen")}${photo("ub78_2", "", "Valeria")}</div>
        ${task("ub_1a", { title: "Was passt zusammen? Ordnen Sie zu." })}
        ${task("ub_1b", { title: "Was hat eine gleiche oder ähnliche Bedeutung? Ordnen Sie zu." })}
        ${task("ub_1c", { title: "Welches Verb passt wo? Notieren Sie. Es gibt mehrere Möglichkeiten." })}
        ${task("ub_1d", { title: "Welches Wort passt nicht? Streichen Sie durch. Ordnen Sie dann die Oberbegriffe zu." })}
      `,
      UB_79: () => `
        <div class="k1-cols" style="grid-template-columns:1fr 150px;align-items:start;">
          <div>${task("ub_1e", { title: "Ergänzen Sie Wörter aus 1d." })}</div>
          ${photo("ub79_1", "", "Basketball")}
        </div>
        <div class="k1-profiles">
          ${[["ub79_2", "Lara Martinelli, 18", ["Italien, Rom", "Studium: Politik in Bozen", "Sprachen: Italienisch, Englisch, Deutsch", "Hobbys: Basketball, Kino"]],
             ["ub79_3", "Wayan Taslim, 25", ["Indonesien, Jakarta", "Ausbildung: Hotelfachmann", "jetzt: Hotel „Zur Rose“, Berlin", "Sprachen: Indonesisch, Englisch, Deutsch", "mag: reisen, kochen"]],
             ["ub79_4", "Daria Jalowy, 23", ["Polen, Warschau", "Beruf: Therapeutin", "Sprachen: Polnisch, Englisch, Spanisch, Deutsch", "Hobbys: Bücher, Bücher, Bücher!"]]]
            .map(([f, n, l]) => `<div class="k1-profile">${img(f, n, "")}<b>${n}</b><ul>${l.map(x => `<li>${x}</li>`).join("")}</ul></div>`).join("")}
        </div>
        <div class="k1-text k1-box"><p>Lieber Kadir,</p><p>ich hoffe, es geht dir gut. Du bist ja jetzt nicht mehr im Sprachkurs, sehr schade! Es sind ein paar nette Leute gekommen, zum Beispiel Lara. Sie kommt aus … Wayan ist auch sehr nett. Er … Ich muss dir auch noch von Daria erzählen. Sie … Vielleicht kannst du ja alle im August kennenlernen. Du kommst doch wieder, oder? Schreib mir bald!</p><p>Viele Grüße …</p></div>
        ${task("ub_2", { title: "Diese Personen sind in Ihrem Sprachkurs. Ihr Freund Kadir kann den Kurs nicht mehr besuchen. Beschreiben Sie ihm in einer Mail die neuen Teilnehmer/innen im Kurs." })}
        ${sec("Und was hast du gemacht?")}
        ${task("ub_3a", { title: "Ergänzen Sie die Artikel und notieren Sie ein passendes Verb. Die Texte im Kursbuch, Aufgabe 3a helfen." })}
      `,
      UB_80: () => `
        <div class="k1-cols" style="grid-template-columns:150px 1fr;align-items:start;">
          ${photo("ub80_1", "", "Geschwister")}
          <div>${task("ub_3b", { title: "Schreiben Sie wie im Beispiel." })}</div>
        </div>
        ${task("ub_3c", { title: "Wer macht das? Ergänzen Sie die Sätze.", stim: true })}
        ${task("ub_4a", { title: "Perfekt – regelmäßige Verben. Das letzte Jahr. Schreiben Sie die Sätze im Perfekt." })}
        ${task("ub_4b", { title: "Perfekt – Verben auf -ieren. Ergänzen Sie das Partizip II." })}
      `,
      UB_81: () => `
        ${task("ub_4c", { title: "Perfekt – unregelmäßige Verben. Ergänzen Sie das Partizip II." })}
        ${photo("ub81_1", "", "Kolumbien", "width:300px;margin:0 0 8px 48px;")}
        <div class="k1-cols" style="grid-template-columns:1fr 210px;align-items:start;">
          <div>${task("ub_4d", { title: "Perfekt mit haben oder sein? Was ist richtig? Kreuzen Sie an." })}</div>
          <div>${photo("ub81_2", "", "Zwei Freundinnen")}
            ${gbox("Perfekt mit <em>sein</em>", `<div>Bewegung von A → B</div><div>Ich <b>bin</b> in die Stadt <b>gegangen</b>.</div><div>Wir <b>sind</b> nach Wien <b>gefahren</b>.</div><div><b>!</b> Ich <b>bin</b> zu Hause <b>geblieben</b>.</div><div><b>!</b> Was <b>ist passiert</b>?</div>`)}</div>
        </div>
      `,
      UB_82: () => `
        ${task("ub_4e", { title: "Markieren Sie die Verben und sortieren Sie sie.", stim: true })}
        ${task("ub_4f", { title: "Wählen Sie. A: Hören Sie und ergänzen Sie die Gespräche mit Verben im Perfekt. B: Ergänzen Sie Verben aus 4e im Perfekt und hören Sie die Gespräche zur Kontrolle." })}
        ${task("ub_4g", { title: "Notieren Sie die Perfektformen zu den restlichen Verben aus 4e." })}
        <div class="k1-msgs" style="grid-template-columns:1fr;max-width:360px;">${msg({ to: "Toni", text: "Hallo! Wie geht’s? Wie war dein Wochenende? Schreib doch mal, was du gemacht hast. Liebe Grüße, Toni" })}</div>
        ${task("ub_4h", { title: "Lesen Sie die Nachricht und antworten Sie." })}
      `,
      UB_83: () => `
        ${task("ub_5a", { title: "Aussprache ch. Hören Sie und markieren Sie in den Sätzen ch wie in ich und ch wie in acht. Sprechen Sie die Sätze. Hören Sie noch einmal zur Kontrolle.", stim: true })}
        ${sec("Wollt ihr kommen?")}
        ${task("ub_6", { title: "Welche Nachrichten passen zusammen? Ordnen Sie zu." })}
        ${task("ub_7a", { title: "Hören Sie die Gespräche. Was ist richtig? Kreuzen Sie an." })}
        ${task("ub_7b", { title: "Was passt zusammen? Ordnen Sie zu." })}
        ${task("ub_7c", { title: "Verbinden Sie die Sätze aus 7b mit weil und markieren Sie das Verb im Nebensatz." })}
      `,
      UB_84: () => `
        ${task("ub_7d", { title: "Korrigieren Sie die Sätze." })}
        ${task("ub_7ef", { title: "Schreiben Sie Antworten auf die Fragen. Hören Sie dann die Fragen aus 7e und antworten Sie." })}
        <div class="k1-cols" style="grid-template-columns:1fr 200px;align-items:start;">
          <div>${task("ub_7g", { title: "Was passt? Ergänzen Sie weil oder denn." })}</div>
          ${photo("ub84_1", "", "Am See")}
        </div>
      `,
      UB_85: () => `
        <div class="k1-pics4">${[1, 2, 3, 4].map(n => photo("ub85_" + n, String(n), "Bild " + n)).join("")}</div>
        ${task("ub_7h", { title: "Wählen Sie. A: Ordnen Sie die Ausdrücke den Bildern zu und ergänzen Sie die Sätze. B: Sehen Sie die Bilder an und ergänzen Sie die Sätze." })}
        ${task("ub_8a", { title: "Ordnen Sie die Gespräche und hören Sie zur Kontrolle." })}
        ${task("ub_8b", { title: "Ergänzen Sie das Gespräch." })}
      `,
      UB_86: () => `
        ${sec("Essen ohne Licht")}
        ${task("ub_9a", { title: "Wie heißen die Wörter? Ergänzen Sie und notieren Sie Artikel und Plural. Wie heißt das Lösungswort?", stim: true })}
        <div class="k1-cols" style="grid-template-columns:1fr 220px;align-items:start;">
          <div>${task("ub_9b", { title: "Was passt zusammen? Ordnen Sie zu." })}</div>
          ${photo("ub86_6", "", "Im Restaurant")}
        </div>
        ${sec("Lernen mit allen Sinnen")}
        <div class="k1-pics5">${[1, 2, 3, 4, 5].map(n => photo("ub86_" + n, String(n), "Bild " + n)).join("")}</div>
        ${task("ub_10", { title: "Wie schmeckt das? Wie riecht das? Ordnen Sie zu." })}
      `,
      UB_87: () => `
        ${task("ub_r1", { title: "Sprechen Sie zu zweit. Was haben die Personen letztes Jahr gemacht?", stim: true })}
        ${canDo("Ich kann über Vergangenes berichten und schreiben.", "3b–c, 4d", "4h")}
        ${photo("ub87_1", "", "Bilder A–D", "margin:4px 0 6px 48px;")}
        ${task("ub_r2", { title: "Hören Sie und bringen Sie die Bilder in die richtige Reihenfolge." })}
        ${canDo("Ich kann Gespräche und Berichte über Vergangenes verstehen.", "4c", "4c, d, f")}
        ${task("ub_r3", { title: "Sprechen Sie zu zweit. Jede/r wählt eine Karte und stellt die Fragen. Antworten Sie mit weil.", stim: true })}
        ${canDo("Ich kann etwas begründen.", "7, 9d", "7")}
        <div class="k1-cando">
          <div class="k1-cando-h"><b>Außerdem kann ich …</b><span>KB</span><span>ÜB</span></div>
          ${[["… mich vorstellen.", "1, 2a–b", "1–2"], ["… wichtige Informationen verstehen und weitergeben.", "3", ""], ["… Nachrichten von Freunden verstehen.", "6b", "6"], ["… mich verabreden.", "8", "8"], ["… Informationen zu einem Restaurant verstehen.", "9a–c", ""], ["… ein besonderes Restaurant vorstellen.", "9e", "9"], ["… mich über „Wörter mit allen Sinnen lernen“ austauschen.", "10", ""]]
            .map(([a, k, u]) => `<div class="k1-cando-r"><span>${a}</span><span>${k}</span><span>${u}</span></div>`).join("")}
        </div>
      `,
      UB_88: () => `
        <div class="k1-lws">
          ${lws("Familie", ["geboren sein", "geschieden", "heiraten", "die Hochzeit, -en", "romantisch", "der Rentner, -", "die Rentnerin, -nen"])}
          ${lws("Beruf und Uni", ["die Ausbildung, -en", "ab|schließen, er schließt ab, hat abgeschlossen <i>(Sie hat ihre Ausbildung abgeschlossen.)</i>", "beenden", "die Arbeit (Sg.) <i>(Das war viel Arbeit.)</i>", "die Überstunde, -n", "der Augenoptiker, -", "die Augenoptikerin, -nen", "der Bankkaufmann, -leute", "die Bankkauffrau, -en", "Biologie (Sg. ohne Artikel) <i>(Ich studiere Biologie.)</i>", "Mathematik (Sg. ohne Artikel)", "die Note, -n"])}
          ${lws("wohnen", ["mieten", "renovieren", "das Stadtzentrum, Stadtzentren", "auf dem Land leben", "weiter|suchen", "zusammen|leben"])}
          ${lws("Freizeit", ["vor|schlagen, er schlägt vor, hat vorgeschlagen", "ab|sagen", "zu|sagen", "einverstanden sein <i>(Kommst du? – Einverstanden.)</i>", "einen Plan ändern", "der Verein, -e", "(sich) an|melden", "teil|nehmen, er nimmt teil, hat teilgenommen", "gemeinsam", "organisieren", "der Flohmarkt, ¨-e", "liegen, er liegt, hat gelegen <i>(Er liegt am Wochenende gern auf dem Sofa.)</i>", "das Pferd, -e", "reiten, er reitet, ist geritten", "spannend"])}
          ${lws("im Restaurant", ["der Aufenthalt, -e", "der Eingang, ¨-e", "empfangen, er empfängt, hat empfangen", "der Platz, ¨-e <i>(Ein Kellner führt Sie zum Platz.)</i>", "(sich) informieren (über + A.)", "aus|wählen", "die Reservierung, -en", "spätestens <i>(Ich komme spätestens um drei Uhr.)</i>", "bitter", "salzig", "sauer", "scharf", "das WC, -s", "weiter|helfen, er hilft weiter, hat weitergeholfen", "aus sein <i>(Handys müssen aus sein.)</i>", "die Zigarette, -n"])}
        </div>
      `,
      UB_89: () => `
        <div class="k1-lws">
          ${lws("mit allen Sinnen lernen", ["fühlen", "der Gegenstand, ¨-e", "der Sinn, -e", "zu|hören"])}
          ${lws("andere wichtige Wörter und Wendungen", ["die Angst, ¨-e <i>(Ich habe Angst.)</i>", "die Grippe (Sg.) <i>(Er hat Grippe.)</i>", "das Handy, -s", "fast", "also <i>(Meine Mutter ist Italienerin, mein Vater ist Österreicher. Ich habe also zwei Muttersprachen.)</i>", "fließend", "eine Sprache fließend sprechen", "begründen", "rufen, er ruft, hat gerufen", "ganz <i>(ganz am Ende)</i>", "Mal sehen.", "weil <i>(Marvin kommt später, weil er arbeiten muss.)</i>"])}
        </div>
        <div class="k1-box k1-text"><b>Wichtig für mich:</b><div class="k1-lines"></div></div>
        ${task("ub_lws1", { title: "Ergänzen Sie die Sätze." })}
        ${task("ub_lws2", { title: "Ergänzen Sie je drei passende Wörter.", stim: true })}
      `
    };

    const COVER_PAGES = { KB_6: true, KB_7: true };

    function htmlPage(meta, src) {
      const key = `${src}_${meta.page}`;
      used = new Set();
      let body = PAGE_HTML[key](meta);
      // safety net: every task of the page is on the page
      body += (meta.tasks || []).filter(id => !used.has(id)).map(id => task(id, { stim: true })).join("");
      used = null;
      const cover = COVER_PAGES[key];
      return `<div class="bk-page k1-page is-${meta.side || "even"}${cover ? " is-cover-bg" : ""}" data-page-key="${key}">${cover ? "" : kit.pageChromeTop(meta)}<div class="k1-fit">${body}</div>${kit.pageChromeFooter(meta)}</div>`;
    }

    // ---------------- fallback: Allango page image ----------------
    function taskChipsHtml(meta) {
      const tasks = (meta.tasks || []).map(id => DATA.tasksById[id]).filter(Boolean);
      if (!tasks.length) {
        return `<span class="bk-img-taskbar-empty">Auf dieser Seite gibt es keine interaktiven Aufgaben.</span>`;
      }
      return `<span class="bk-img-taskbar-lbl">Aufgaben:</span>` + tasks.map(t => {
        const chk = kit.state.checked[t.id];
        const cls = chk ? (chk.solved ? "is-solved" : "is-tried") : "";
        const label = String(t.badge || t.id).replace(/^(KB|ÜB)\s*/, "").replace(/\s*·.*$/, "");
        return `<button type="button" class="bk-img-task ${cls}" data-img-task="${esc(t.id)}" title="${esc(t.title || "")}">${esc(label)}${chk && chk.solved ? " ✓" : ""}</button>`;
      }).join("");
    }

    function spotsHtml(spots) {
      return spots.filter(sp => DATA.tasksById[sp.task]).map(sp => {
        const t = DATA.tasksById[sp.task];
        const chk = kit.state.checked[sp.task];
        const cls = chk ? (chk.solved ? "is-solved" : "is-tried") : "";
        return `<button type="button" class="bk-spot ${cls}" style="left:${sp.x}%;top:${sp.y}%;" data-img-task="${esc(sp.task)}" title="Aufgabe ${esc(sp.label)}: ${esc(t.title || "")}" aria-label="Aufgabe ${esc(sp.label)} öffnen"><span class="bk-spot-dot" aria-hidden="true">${chk ? (chk.solved ? "✓" : "!") : ""}</span></button>`;
      }).join("");
    }

    function imagePageHtml(meta, src) {
      const alt = `${src === "UB" ? "Übungsbuch" : "Kursbuch"} Seite ${meta.page}`;
      return `
        <div class="bk-page is-img-page is-${meta.side || "even"}" data-page-key="${src}_${meta.page}">
          <div class="bk-img-wrap">
            <img class="bk-page-img" src="${esc(meta.img)}" alt="${esc(alt)}" width="1601" height="2134" decoding="async" draggable="false" />
            ${spotsHtml(PAGE_SPOTS[`${src}_${meta.page}`] || [])}
          </div>
          <div class="bk-img-taskbar">${taskChipsHtml(meta)}</div>
        </div>`;
    }

    function pageHtml(meta, src) {
      return PAGE_HTML[`${src}_${meta.page}`] ? htmlPage(meta, src) : imagePageHtml(meta, src);
    }

    // Every page has the same size, like the printed book: when a page holds more
    // than fits, its content is zoomed down (CSS zoom keeps it interactive).
    const FOOTER_SPACE = 40;
    function fitPage(page) {
      const fit = page.querySelector(":scope > .k1-fit");
      if (!fit) return;
      fit.style.zoom = "";
      const avail = page.clientHeight - fit.offsetTop - FOOTER_SPACE;
      if (avail <= 0 || fit.scrollHeight <= avail) return;
      let lo = 0.3, hi = 1;
      for (let i = 0; i < 9; i++) {
        const mid = (lo + hi) / 2;
        fit.style.zoom = String(mid);
        if (fit.scrollHeight * mid <= avail) lo = mid; else hi = mid;
      }
      fit.style.zoom = String(lo);
    }
    function fitPages(root) {
      const pages = root.matches && root.matches(".k1-page") ? [root] : Array.from(root.querySelectorAll(".k1-page"));
      pages.forEach(fitPage);
    }

    function bind(root) {
      fitPages(root);
      // photos load lazily; refit once they arrive (their boxes change height)
      root.querySelectorAll(".k1-page img").forEach(im => { if (!im.complete) im.addEventListener("load", () => fitPage(im.closest(".k1-page")), { once: true }); });
      root.querySelectorAll("[data-img-task]").forEach(btn => {
        btn.addEventListener("click", (e) => {
          e.stopPropagation();
          const host = window.BookStudioHost;
          if (host && typeof host.openExerciseModal === "function") host.openExerciseModal(btn.getAttribute("data-img-task"));
        });
      });
    }

    return {
      R: {},
      renderKbPageHtml: (meta) => pageHtml(meta, "KB"),
      renderUbPageHtml: (meta) => pageHtml(meta, "UB"),
      bind
    };
  };
})();
