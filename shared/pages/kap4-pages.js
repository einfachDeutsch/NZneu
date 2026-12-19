/* ==========================================================================
   Kapitel 4 · Buchseiten & Aufgaben-Renderer (nur Inhalt, kein Engine-Code)
   --------------------------------------------------------------------------
   Diese Datei gehört zu Kapitel 4. Sie zeichnet die Buchseiten (KB S. 44–53,
   ÜB S. 46–57) und jede Aufgabe so, wie sie im gedruckten Buch aussieht.
   Die gemeinsame Engine (shared/book-view.js) ruft die Fabrik unten mit einem
   "kit" auf: Hilfsfunktionen + aktueller Zustand. Für ein neues Kapitel legt
   man eine eigene shared/pages/kap<N>-pages.js an (siehe CHAPTERS.md).
   ========================================================================== */
(() => {
  "use strict";
  window.BOOK_PAGE_RENDERERS = window.BOOK_PAGE_RENDERERS || {};

  window.BOOK_PAGE_RENDERERS.kap4 = function createKap4Pages(kit) {
    // kit.state / kit.ui are getters, so they always point at the live objects
    const {
      DATA, escapeHtml, ico, emotionFaceSvg, smileySvg, getTaskAnswerMap,
      blankHtml, selectBlankHtml, wordBankHtml, writingPadHtml,
      audioTriggerHtml, videoTriggerHtml, onlineTriggerHtml, wrapEx
    } = kit;
    function wordStripHtml(letter, words, taskId1c) {
      const marked = getTaskAnswerMap(taskId1c)._marked || {};
      const toks = words.map((w, i) => {
        const k = `${letter}_${i}`;
        const isM = Boolean(marked[k]);
        return `${i > 0 ? ' <span style="color:#94a3b8;">|</span> ' : ""}<span class="kp-word-tok ${isM ? "is-marked" : ""}" data-mark-tok="${escapeHtml(k)}" title="Klicken zum Markieren (1c)">${escapeHtml(w)}</span>`;
      }).join("");
      return `<div class="kp-cap-strip ${letter === "D" ? "is-top" : ""}"><span class="kp-letter-tag">${escapeHtml(letter)}</span>${toks}</div>`;
    }

    // ---------------- Print-Faithful Exercise Renderers ----------------
    const R = {};

    // --- KB S. 44–45 ---
    R.kb_1a = (t, ctx) => {
      const ans = getTaskAnswerMap(t.id);
      const chk = kit.state.checked[t.id];
      const events = [
        { label: "die Hochzeit", idx: 0 },
        { label: "der erste Schultag", idx: 2 },
        { label: "die Führerscheinprüfung", idx: 5 },
        { label: "die Geburt von einem Kind", idx: 3 },
        { label: "der erste Platz", idx: 4 },
        { label: "neu in der Firma", idx: 1 }
      ];
      const cutoutPhotos = ctx.mode === "cutout" ? `
        <div style="display:grid;grid-template-columns:repeat(2,1fr);gap:8px;margin-bottom:8px;">
          <div class="kp-collage-tile" style="height:215px;"><img loading="lazy" decoding="async" class="zoomable-img" src="assets/kap4_v2/kb_1a_A.webp" alt="Foto A" style="object-position:top;" />${wordStripHtml("A", ["die Ringe","das Fest","das Paar","das Brautkleid","glücklich","lieben"], "kb_1c")}</div>
          <div class="kp-collage-tile" style="height:215px;"><img loading="lazy" decoding="async" class="zoomable-img" src="assets/kap4_v2/kb_1a_B.webp" alt="Foto B" />${wordStripHtml("B", ["die Firma","die Getränke","die Kollegen","das Gebäck","kennenlernen"], "kb_1c")}</div>
          <div class="kp-collage-tile" style="height:215px;"><img loading="lazy" decoding="async" class="zoomable-img" src="assets/kap4_v2/kb_1a_C.webp" alt="Foto C" style="object-position:50% 8%;" />${wordStripHtml("C", ["die Schultüte","die Überraschung","der Schulranzen","aufgeregt sein","beginnen"], "kb_1c")}</div>
          <div class="kp-collage-tile" style="height:215px;"><img loading="lazy" decoding="async" class="zoomable-img" src="assets/kap4_v2/kb_1a_D.webp" alt="Foto D" />${wordStripHtml("D", ["das Baby","die Babykleidung","süß","gratulieren","der Storch","schmücken"], "kb_1c")}</div>
          <div class="kp-collage-tile" style="height:210px;"><img loading="lazy" decoding="async" class="zoomable-img" src="assets/kap4_v2/kb_1a_E.webp" alt="Foto E" />${wordStripHtml("E", ["die Medaille","die Siegerin","der Marathon","stolz sein","laufen","gewinnen"], "kb_1c")}</div>
          <div class="kp-collage-tile" style="height:210px;"><img loading="lazy" decoding="async" class="zoomable-img" src="assets/kap4_v2/kb_1a_F.webp" alt="Foto F" />${wordStripHtml("F", ["das Auto","der Führerschein","nervös sein","die Prüfung bestehen"], "kb_1c")}</div>
        </div>` : "";
      const grid = `<div style="display:flex;flex-wrap:wrap;gap:6px 14px;margin:5px 0;">
        ${events.map(ev => {
          const res = chk && chk.perItem ? chk.perItem[ev.idx] : null;
          return `<span style="display:inline-flex;align-items:center;gap:4px;">${escapeHtml(ev.label)} ${selectBlankHtml(t.id, ev.idx, ["A","B","C","D","E","F"], ans[ev.idx], res, t.items[ev.idx].ans)}</span>`;
        }).join("")}
      </div>`;
      return wrapEx(t.id, "", `
        ${cutoutPhotos}
        <div class="kp-head"><span class="kp-num-main">1</span><span class="kp-num-sub">a</span><span class="kp-instr">Arbeiten Sie in Gruppen. Jede/r wählt ein Foto und beschreibt es. Die anderen raten: Welches Ereignis ist das?</span></div>
        ${grid}
        <div style="text-align:center;"><div class="kp-speech">Auf dem Foto ist ein Kind mit …</div></div>
      `);
    };

    R.kb_1b = (t) => {
      const ans = getTaskAnswerMap(t.id);
      const chk = kit.state.checked[t.id];
      const opts = ["A","B","C","D","E","F"];
      return wrapEx(t.id, audioTriggerHtml(["kb_1_29", "kb_1_30", "kb_1_31"], "1.29–31"), `
        <div class="kp-head"><span class="kp-num-sub">b</span><span class="kp-instr">Hören Sie die drei Gespräche. Zu welchen Fotos passen sie?</span></div>
        <div style="display:flex;gap:18px;flex-wrap:wrap;margin:4px 0;">
          ${t.items.map((it, i) => `<span>Gespräch ${i+1}: Foto ${selectBlankHtml(t.id, i, opts, ans[i], chk?.perItem?.[i], it.ans)}</span>`).join("")}
        </div>
      `);
    };

    const KB1C_GROUPS = [
      {
        label: "Gespräch 1 (Foto E — Marathon)",
        words: ["die Medaille", "die Siegerin", "der Marathon", "stolz sein", "laufen", "gewinnen"],
        expected: ["die Medaille", "die Siegerin", "der Marathon", "stolz sein", "laufen", "gewinnen"]
      },
      {
        label: "Gespräch 2 (Foto C — Erster Schultag)",
        words: ["die Schultüte", "die Überraschung", "der Schulranzen", "aufgeregt sein", "beginnen"],
        expected: ["die Schultüte", "die Überraschung", "der Schulranzen", "aufgeregt sein", "beginnen"]
      },
      {
        label: "Gespräch 3 (Foto B — Neu in der Firma)",
        words: ["die Firma", "die Kollegen", "die Getränke", "das Gebäck", "kennenlernen"],
        expected: ["die Firma", "die Kollegen", "die Getränke"]
      }
    ];

    R.kb_1c = (t) => {
      const ans = getTaskAnswerMap(t.id);
      const chk = kit.state.checked[t.id];
      const wordsMap = (ans._words && typeof ans._words === "object") ? ans._words : {};
      return wrapEx(t.id, "", `
        <div class="kp-head"><span class="kp-num-sub">c</span><span class="kp-instr">Hören Sie noch einmal. Welche Wörter hören Sie? Markieren Sie die Wörter bei den Fotos.</span></div>
        <div class="al-kb1c-grid">
          ${KB1C_GROUPS.map((grp, i) => {
            const res = chk?.perItem?.[i];
            const expectedAns = t.items?.[i]?.ans || "";
            let pickedList = Array.isArray(wordsMap[i]) ? wordsMap[i] : null;
            if (!pickedList) {
              pickedList = (ans[i] === expectedAns && expectedAns)
                ? grp.expected.slice()
                : grp.words.filter(w => String(ans[i] || "").includes(w));
            }
            return `<div style="background:#f8fafc;border:1px solid #e2e8f0;border-radius:5px;padding:6px 7px;">
              <div style="font-size:10.8px;font-weight:800;margin-bottom:4px;color:var(--primary-dark);">${escapeHtml(grp.label)}</div>
              <div style="display:flex;flex-direction:column;gap:3px;">
                ${grp.words.map(w => {
                  const isPicked = pickedList.includes(w);
                  const isExp = grp.expected.includes(w);
                  let cls = isPicked ? "is-picked" : "";
                  if (res) {
                    if (isExp && isPicked) cls = "is-ok";
                    else if (isExp && !isPicked) cls = "is-bad";
                    else if (!isExp && isPicked) cls = "is-bad";
                  }
                  return `<label class="al-kb1c-word ${cls}">
                    <input type="checkbox" data-kb1c-chk="1" data-kb1c-grp="${i}" data-kb1c-word="${escapeHtml(w)}" ${isPicked ? "checked" : ""}>
                    <span>${escapeHtml(w)}</span>
                  </label>`;
                }).join("")}
              </div>
            </div>`;
          }).join("")}
        </div>
      `);
    };

    R.kb_2 = (t) => wrapEx(t.id, `<span class="kp-static-ico">${ico("chat", 15)}</span>`, `
      <div class="kp-head"><span class="kp-num-main">2</span><span class="kp-instr">Und bei Ihnen? Was feiert man auch, was nicht? Wählen Sie ein Ereignis aus 1a und berichten Sie. Zeigen Sie auch Fotos.</span></div>
      <div style="font-size:12px;color:#334155;margin:3px 0 6px;">
        Wer kommt?<br>Was machen die Leute?<br>Gibt es Essen/Musik/Geschenke/…?<br>…?
      </div>
      <div style="text-align:center;"><div class="kp-speech">Bei uns in Indonesien dauert eine Hochzeit oft drei Tage oder länger. Die Gäste …</div></div>
      ${writingPadHtml(t.id, 3, t.promptText)}
    `);

    // --- KB S. 46–47 ---
    R.kb_3a = (t) => wrapEx(t.id, "", `
      <div style="position:relative;">
        <div style="display:flex;justify-content:space-between;align-items:flex-start;gap:10px;">
          <div style="flex:1;">
            <div class="kp-head"><span class="kp-num-main">3</span><span class="kp-num-sub">a</span><span class="kp-instr">Sehen Sie die Fotos an. Welche Gefühle haben Sie in diesen Situationen?</span></div>
            <div style="font-size:12px;line-height:1.8;margin:4px 0;">
              glücklich sein ${emotionFaceSvg("happy")} <span class="kp-wb-sep">|</span>
              traurig/unglücklich sein ${emotionFaceSvg("sad")} <span class="kp-wb-sep">|</span>
              Angst haben ${emotionFaceSvg("afraid")} <span class="kp-wb-sep">|</span>
              nervös sein ${emotionFaceSvg("nervous")} <span class="kp-wb-sep">|</span>
              genervt sein ${emotionFaceSvg("annoyed")}
            </div>
          </div>
          <div class="kp-collage-tile" style="width:128px;height:112px;flex-shrink:0;">
            <img loading="lazy" decoding="async" class="zoomable-img" src="assets/kap4_v2/kb_3a_D.webp" alt="Foto D" />
            <span class="kp-letter-tag" style="top:auto;bottom:4px;left:4px;">D</span>
          </div>
        </div>
        <div style="display:grid;grid-template-columns:1fr 1fr 1fr 0.95fr;gap:6px;margin:6px 0;">
          ${[["A","kb_3a_A.webp"],["B","kb_3a_B.webp"],["C","kb_3a_C.webp"],["E","kb_3a_E.webp"]].map(([lt, fn]) => `
            <div class="kp-collage-tile" style="height:108px;">
              <img loading="lazy" decoding="async" class="zoomable-img" src="assets/kap4_v2/${fn}" alt="Foto ${lt}" />
              <span class="kp-letter-tag" style="top:auto;bottom:4px;left:4px;">${lt}</span>
            </div>`).join("")}
        </div>
        <div style="text-align:center;"><div class="kp-speech">In Situation A bin ich …</div></div>
        ${writingPadHtml(t.id, 2, t.promptText)}
      </div>
    `);

    R.kb_3b = (t) => {
      const ans = getTaskAnswerMap(t.id);
      const chk = kit.state.checked[t.id];
      return wrapEx(t.id, "", `
        <div class="kp-head"><span class="kp-num-sub">b</span><span class="kp-instr">Was passt zusammen? Ordnen Sie zu.</span></div>
        <div style="display:grid;grid-template-columns:1fr 1fr;gap:16px;margin-top:4px;">
          <div>${t.items.map((it, i) => `<div style="margin-bottom:4px;">${escapeHtml(it.q)} ${selectBlankHtml(t.id, i, ["A","B","C","D","E"], ans[i], chk?.perItem?.[i], it.ans)}</div>`).join("")}</div>
          <div>${t.rightCol.map(r => `<div style="margin-bottom:4px;"><strong>${escapeHtml(r.k)}</strong> ${escapeHtml(r.txt)}</div>`).join("")}</div>
        </div>
      `);
    };

    R.kb_3c = (t) => {
      const ans = getTaskAnswerMap(t.id);
      const chk = kit.state.checked[t.id];
      return wrapEx(t.id, "", `
        <div class="kp-head"><span class="kp-num-sub">c</span><span class="kp-instr">Ergänzen Sie die Sätze. Wo stehen die Verben?</span></div>
        <div class="kp-gbox">
          <span class="kp-g-badge">G</span>
          <div class="kp-g-title">Nebensatz mit <em>wenn</em></div>
          <div style="display:grid;grid-template-columns:1fr 1fr;gap:10px;font-size:11.6px;">
            <div>
              <div style="font-weight:700;margin-bottom:3px;">Hauptsatz</div>
              <div class="kp-pos2-cell">
                <span class="kp-pos2-wm">2</span>
                <div class="kp-pos2-fg" style="display:grid;grid-template-columns:36px 50px 1fr;gap:2px;">
                  <span>Ich</span><span class="kp-verb-o">bin</span><span>nervös,</span>
                  <span>Ich</span><span class="kp-verb-o">bin</span><span>glücklich,</span>
                  <span>Ich</span><span class="kp-verb-o">habe</span><span>Angst,</span>
                  <span></span><span style="color:#64748b;font-size:10.5px;">Verb</span><span></span>
                </div>
              </div>
            </div>
            <div>
              <div style="font-weight:700;margin-bottom:3px;">Nebensatz</div>
              <div style="display:grid;grid-template-columns:42px 32px 1fr 78px;gap:2px;">
                <strong>wenn</strong><span>ich</span><span>eine Prüfung</span><span class="kp-verb-o">habe.</span>
                <strong>wenn</strong><span>ich</span><span>mit Freunden</span><span class="kp-verb-o">feiern kann.</span>
                <strong>wenn</strong><span>ich</span><span>einen Horrorfilm</span><span class="kp-verb-o">sehe.</span>
                <em>wenn</em><span style="color:#64748b;font-size:10.5px;">Subjekt</span><span></span><span style="color:#64748b;font-size:10.5px;">Satzende: Verb</span>
              </div>
            </div>
            <div>
              <div style="font-weight:700;margin-bottom:3px;">Nebensatz</div>
              <div style="font-size:11.4px;line-height:1.8;">
                <strong>Wenn</strong> ich eine Prüfung <span class="kp-verb-o">habe,</span><br>
                <strong>Wenn</strong> ich mit Freunden <span class="kp-verb-o">feiern kann,</span><br>
                ${blankHtml(t.id, 1, ans[1], "lg", "Wenn ich einen Horrorfilm sehe", chk?.perItem?.[1], t.items[1].ans)}<br>
                <span style="color:#64748b;font-size:10.5px;"><em>wenn</em> &nbsp; Subjekt &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; Satzende: Verb</span>
              </div>
            </div>
            <div>
              <div style="font-weight:700;margin-bottom:3px;">Hauptsatz</div>
              <div class="kp-pos2-cell">
                <span class="kp-pos2-wm" style="left:56px;">2</span>
                <div class="kp-pos2-fg" style="font-size:11.4px;line-height:1.8;">
                  (dann) <span class="kp-verb-o">bin</span> ich nervös.<br>
                  (dann) ${blankHtml(t.id, 0, ans[0], "md", "bin ich glücklich", chk?.perItem?.[0], t.items[0].ans)}.<br>
                  (dann) <span class="kp-verb-o">habe</span> ich Angst.<br>
                  <span style="color:#64748b;font-size:10.5px;padding-left:44px;">Verb</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      `);
    };

    R.kb_3d = (t) => wrapEx(t.id, `${videoTriggerHtml("vid_g9_11", "9–11")}${onlineTriggerHtml("ou_1", "Online 1")}`, `
      <div class="kp-head"><span class="kp-num-sub">d</span><span class="kp-instr">Und Sie? Ergänzen Sie die Sätze und vergleichen Sie.</span></div>
      <div style="display:grid;grid-template-columns:1fr 1fr;gap:4px 16px;font-size:11.8px;margin-bottom:4px;">
        <div>1. Ich bin glücklich, wenn …</div><div>4. Wenn das Wetter schön ist, …</div>
        <div>2. Wenn ich Geburtstag habe, dann …</div><div>5. Ich bin traurig, wenn …</div>
        <div>3. Ich bin genervt, wenn …</div><div>6. Wenn …, muss ich lachen.</div>
      </div>
      ${writingPadHtml(t.id, 2, t.promptText)}
    `);

    R.kb_3e = (t) => wrapEx(t.id, "", `
      <div class="kp-head"><span class="kp-num-sub">e</span><span class="kp-instr">Was machen Sie, wenn …? Arbeiten Sie zu zweit. Fragen und antworten Sie.</span></div>
      <div style="font-size:11.6px;line-height:1.55;color:#334155;margin-bottom:6px;">
        Urlaub haben | zu spät kommen | dein Handy nicht finden | am Nachmittag müde sein | Kopfschmerzen haben | ein Freund / eine Freundin Geburtstag haben | einen Test schreiben müssen | schlechte Laune haben | das Wetter am Wochenende schön sein | zu einer Hochzeit gehen
      </div>
      <div style="display:flex;gap:20px;justify-content:center;flex-wrap:wrap;margin-bottom:4px;">
        <div class="kp-speech">Was machst du, wenn du Urlaub hast?</div>
        <div class="kp-speech">Wenn ich Urlaub habe, besuche ich meine Familie.</div>
      </div>
      ${writingPadHtml(t.id, 2, t.promptText)}
    `);

    R.kb_4a = (t) => {
      const ans = getTaskAnswerMap(t.id);
      const chk = kit.state.checked[t.id];
      const opts = ["A","B","C","fehlt"];
      return wrapEx(t.id, "", `
        <div class="kp-head"><span class="kp-num-main">4</span><span class="kp-num-sub">a</span><span class="kp-instr">Herzlichen Glückwunsch. Lesen Sie die Karten und ordnen Sie sie den Themen zu. Welche Karte fehlt?</span></div>
        <div style="display:grid;grid-template-columns:1fr 1fr;gap:4px 18px;margin:4px 0 8px;">
          ${t.items.map((it, i) => `<div>${escapeHtml(it.label.replace(/^(\d+\.\s*)/, "$1"))} → ${selectBlankHtml(t.id, i, opts, ans[i], chk?.perItem?.[i], it.ans)}</div>`).join("")}
        </div>
        <div style="display:grid;grid-template-columns:1.05fr 0.92fr 1fr;gap:8px;">
          ${[["A","kb_4a_A.webp","Karte A · Julia & Nils"],["B","kb_4a_B.webp","Karte B · Pia und Jan"],["C","kb_4a_C.webp","Karte C · Liebes Brautpaar"]].map(([lt, fn, cap]) => `
            <div style="border:1px solid #cbd5e1;background:#fff;">
              <img loading="lazy" decoding="async" class="zoomable-img" src="assets/kap4_v2/${fn}" alt="${escapeHtml(cap)}" style="width:100%;height:215px;object-fit:contain;background:#fff;display:block;cursor:zoom-in;" />
            </div>`).join("")}
        </div>
      `);
    };

    R.kb_4b = (t) => {
      const ans = getTaskAnswerMap(t.id);
      const chk = kit.state.checked[t.id];
      const cols = t.colLabels;
      return wrapEx(t.id, "", `
        <div class="kp-head"><span class="kp-num-sub">b</span><span class="kp-instr">Markieren Sie Ausdrücke in den Karten und ordnen Sie sie zu.</span></div>
        <div class="kp-tip-box" style="border-color:#64748b;">
          <span class="kp-dark-badge" style="background:var(--klett-green);">${ico("pen", 12)}</span>
          <div style="display:grid;grid-template-columns:1fr 1fr;gap:8px 14px;font-size:11.4px;">
            <div><strong>Glückwünsche aussprechen</strong><div style="color:#475569;">Viel Glück!</div></div>
            <div><strong>sich bedanken</strong><div style="color:#475569;">Danke! / Danke sehr! / Danke schön für …</div></div>
          </div>
          <div style="margin-top:6px;border-top:1px dashed #cbd5e1;padding-top:5px;">
            ${t.rows.map((r, i) => {
              const res = chk?.perItem?.[i];
              return `<div style="display:flex;justify-content:space-between;align-items:center;gap:6px;margin-bottom:3px;font-size:11.2px;">
                <span>${escapeHtml(r.label)}</span>
                <span style="display:inline-flex;gap:3px;flex-shrink:0;">
                  ${cols.map((c, ci) => {
                    const sel = ans[i] === c;
                    const cls = res ? (c === r.ans ? "is-right" : (sel ? "is-wrong" : "")) : (sel ? "selected" : "");
                    return `<button type="button" class="kp-choice-chip ${cls}" style="padding:1px 6px;font-size:10.5px;" data-choice-task="${t.id}" data-item-idx="${i}" data-choice-val="${escapeHtml(c)}">${ci === 0 ? "Glückwunsch" : "Dank"}</button>`;
                  }).join("")}
                </span>
              </div>`;
            }).join("")}
          </div>
        </div>
      `);
    };

    R.kb_4c = (t) => wrapEx(t.id, `<span class="kp-static-ico">${ico("chat", 14)}</span>`, `
      <div class="kp-head"><span class="kp-num-sub">c</span><span class="kp-instr">Ihre Familie hat Karte A bekommen. Erzählen Sie in Ihrer Sprache: Was steht auf der Karte?</span></div>
      ${writingPadHtml(t.id, 1, t.promptText)}
    `);

    R.kb_4d = (t) => wrapEx(t.id, `<span class="kp-static-ico">${ico("pen", 14)}</span>`, `
      <div class="kp-head"><span class="kp-num-sub">d</span><span class="kp-instr">Wählen Sie eine Situation und schreiben Sie eine Karte oder Mail.</span></div>
      <div style="font-size:11.6px;line-height:1.45;margin-bottom:4px;">
        1. Sie schreiben einem Freund / einer Freundin zum Geburtstag und gratulieren ihm/ihr.<br>
        2. Ein Freund / Eine Freundin hat Sie zu einer Geburtstagsparty eingeladen, aber Sie können nicht kommen.<br>
        3. Sie hatten Geburtstag und möchten sich bei Ihren Freunden für die Geschenke bedanken.
      </div>
      ${writingPadHtml(t.id, 2, t.promptText)}
    `);

    // --- KB S. 48–49 ---
    R.kb_5a = (t) => wrapEx(t.id, "", `
      <div class="kp-head"><span class="kp-num-main">5</span><span class="kp-num-sub">a</span><span class="kp-instr">Wo und wie feiern Sie ein Fest, zum Beispiel Ihren Geburtstag? Sprechen Sie im Kurs.</span></div>
      <div style="display:grid;grid-template-columns:repeat(4,1fr);gap:8px;margin:6px 0;">
        ${[
          ["Wo?", "zu Hause<br>&nbsp;&nbsp;in einem Club<br>in einem Restaurant<br>&nbsp;&nbsp;im Park<br>&nbsp;&nbsp;&nbsp;&nbsp;…"],
          ["Wann?", "am Wochenende<br>&nbsp;&nbsp;abends<br>am Nachmittag<br><br>&nbsp;&nbsp;&nbsp;&nbsp;…"],
          ["Wer?", "mit der Familie<br>&nbsp;&nbsp;mit Freunden<br>mit Kollegen<br><br>&nbsp;&nbsp;&nbsp;&nbsp;…"],
          ["Was?", "etwas mitbringen<br>&nbsp;&nbsp;&nbsp;&nbsp;kochen<br>Essen bestellen<br>&nbsp;&nbsp;tanzen<br>&nbsp;&nbsp;&nbsp;Musik spielen"]
        ].map(([h, body]) => `<div style="border:1px solid #94a3b8;padding:6px 8px;font-size:11.2px;background:#fff;"><strong>${h}</strong><br>${body}</div>`).join("")}
      </div>
      <div style="text-align:center;"><div class="kp-speech">Wenn ich Geburtstag habe, feiere ich mit …</div></div>
      ${writingPadHtml(t.id, 2, t.promptText)}
    `);

    R.kb_5b = (t) => {
      const ans = getTaskAnswerMap(t.id);
      const chk = kit.state.checked[t.id];
      return wrapEx(t.id, audioTriggerHtml(["kb_1_32"], "1.32"), `
        <div class="kp-head"><span class="kp-num-sub">b</span><span class="kp-instr">Hören Sie das Gespräch von Tim und Alia. Was ist das Problem? Was machen sie?</span></div>
        <div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-top:4px;">
          ${t.items.map((it, i) => {
            const res = chk?.perItem?.[i];
            return `<div style="border:1px solid #e2e8f0;border-radius:4px;padding:5px 7px;">
              <div style="font-size:11px;font-weight:700;margin-bottom:3px;">${escapeHtml(it.q)}</div>
              <div style="display:flex;flex-direction:column;gap:2px;">
                ${it.opts.map(o => {
                  const sel = ans[i] === o;
                  const cls = res ? (o === it.ans ? "is-right" : (sel ? "is-wrong" : "")) : (sel ? "selected" : "");
                  return `<button type="button" class="kp-choice-chip ${cls}" data-choice-task="${t.id}" data-item-idx="${i}" data-choice-val="${escapeHtml(o)}">${escapeHtml(o)}</button>`;
                }).join("")}
              </div>
            </div>`;
          }).join("")}
        </div>
      `);
    };

    R.kb_5c = (t) => {
      const ans = getTaskAnswerMap(t.id);
      const chk = kit.state.checked[t.id];
      return wrapEx(t.id, "", `
        <div class="kp-head"><span class="kp-num-sub">c</span><span class="kp-instr">Hören Sie noch einmal. Zu wem passen die Sätze: Tim (T), Alia (A) oder beide (T/A)? Notieren Sie.</span></div>
        <div style="display:flex;gap:12px;align-items:flex-start;">
          <div style="flex:1;">
            ${t.rows.map((r, i) => `
              <div style="margin-bottom:3px;font-size:11.6px;">
                ${selectBlankHtml(t.id, i, ["T","A","T/A"], ans[i], chk?.perItem?.[i], r.ans)}
                <span>${escapeHtml(r.label)}</span>
              </div>`).join("")}
          </div>
          <img loading="lazy" decoding="async" class="zoomable-img" src="assets/kap4_v2/kb_5c_tim.webp" alt="Tim am Telefon" style="width:105px;height:145px;object-fit:contain;flex-shrink:0;cursor:zoom-in;" />
        </div>
      `);
    };

    R.kb_6a = (t) => {
      const ans = getTaskAnswerMap(t.id);
      const chk = kit.state.checked[t.id];
      return wrapEx(t.id, "", `
        <div style="display:grid;grid-template-columns:1fr 1.25fr;gap:12px;align-items:start;">
          <div>
            <div class="kp-head"><span class="kp-num-main">6</span><span class="kp-num-sub">a</span><span class="kp-instr">Markieren Sie das Subjekt und das Reflexivpronomen (<em>mich, dich, …</em>) in den Sätzen in 5c. Ergänzen Sie dann die Regel.</span></div>
          </div>
          <div class="kp-gbox" style="margin:0;">
            <span class="kp-g-badge">G</span>
            <div class="kp-g-title">reflexive Verben</div>
            <div style="display:grid;grid-template-columns:1fr 1fr;gap:6px 12px;font-size:11.6px;">
              <div><strong>ich</strong> erinnere ${blankHtml(t.id, 0, ans[0], "sm", "", chk?.perItem?.[0], t.items[0].ans)}</div>
              <div><strong>wir</strong> treffen ${blankHtml(t.id, 3, ans[3], "sm", "", chk?.perItem?.[3], t.items[3].ans)}</div>
              <div><strong>du</strong> entscheidest ${blankHtml(t.id, 1, ans[1], "sm", "", chk?.perItem?.[1], t.items[1].ans)}</div>
              <div><strong>ihr</strong> freut <strong>euch</strong></div>
              <div><strong>er/es/sie</strong> ärgert ${blankHtml(t.id, 2, ans[2], "sm", "", chk?.perItem?.[2], t.items[2].ans)}</div>
              <div><strong>sie/Sie</strong> unterhalten ${blankHtml(t.id, 4, ans[4], "sm", "", chk?.perItem?.[4], t.items[4].ans)}</div>
            </div>
          </div>
        </div>
      `);
    };

    R.kb_6b = (t) => wrapEx(t.id, `<span class="kp-static-ico">${ico("chat", 14)}</span>`, `
      <div style="display:grid;grid-template-columns:1fr 1.15fr;gap:10px;align-items:center;">
        <div>
          <div class="kp-head"><span class="kp-num-sub">b</span><span class="kp-instr">Gibt es in Ihrer Sprache auch reflexive Verben? Vergleichen Sie.</span></div>
        </div>
        <div class="kp-speech" style="margin:0;">Also, ich spreche Italienisch. Wir haben auch reflexive Verben, aber andere, zum Beispiel „heißen“: „Mi chiamo Lara.“ – „Ich heiße Lara.“</div>
      </div>
      ${writingPadHtml(t.id, 1, t.promptText)}
    `);

    R.kb_6c = (t) => {
      const ans = getTaskAnswerMap(t.id);
      const chk = kit.state.checked[t.id];
      return wrapEx(t.id, onlineTriggerHtml("ou_2", "Online 2"), `
        <div class="kp-head"><span class="kp-num-sub">c</span><span class="kp-instr">Ergänzen Sie zu zweit die Dialoge und lesen Sie sie vor. Es gibt mehrere Möglichkeiten.</span></div>
        ${wordBankHtml(t.id, t.wordBank)}
        <div style="font-size:11.6px;line-height:1.6;">
          <div>1. ○ Schön, dass ihr alle da seid. ${blankHtml(t.id, 0, ans[0], "md", "", chk?.perItem?.[0], t.items[0].ans)}!<br>&nbsp;&nbsp;&nbsp;● Vielen Dank für die Einladung.</div>
          <div>2. ○ Rehan hat abgesagt. Er ist krank und ${blankHtml(t.id, 1, ans[1], "md", "", chk?.perItem?.[1], t.items[1].ans)}.<br>&nbsp;&nbsp;&nbsp;● Oh, schade! Hoffentlich wird er schnell gesund, dann ${blankHtml(t.id, 2, ans[2], "md", "", chk?.perItem?.[2], t.items[2].ans)}.</div>
          <div>3. ○ Kommst du auch zur Party von Tim? Ich ${blankHtml(t.id, 3, ans[3], "md", "", chk?.perItem?.[3], t.items[3].ans)} gut an seine Party letztes Jahr.<br>&nbsp;&nbsp;&nbsp;● Keine Ahnung. Meine Schwester feiert auch. Wohin soll ich gehen? ${blankHtml(t.id, 4, ans[4], "lg", "", chk?.perItem?.[4], t.items[4].ans)}.</div>
          <div>4. ○ Vielen Dank für die Einladung. Leider müssen wir jetzt gehen. Also ${blankHtml(t.id, 5, ans[5], "md", "", chk?.perItem?.[5], t.items[5].ans)}.<br>&nbsp;&nbsp;&nbsp;● Schön, dass ihr da wart!</div>
        </div>
      `);
    };

    R.kb_7 = (t) => wrapEx(t.id, "", `
      <div class="kp-head"><span class="kp-num-main">7</span><span class="kp-num-sub">a</span><span class="kp-instr">Und Sie? Wählen Sie vier Fragen. Gehen Sie durch den Kursraum und fragen Sie verschiedene Personen.</span></div>
      <div style="display:grid;grid-template-columns:1fr 1fr;gap:2px 16px;font-size:11.6px;margin-bottom:6px;">
        <div>1. Mit wem triffst du dich oft?</div><div>5. Wann freust du dich?</div>
        <div>2. Mit wem streitest du dich manchmal?</div><div>6. Wann ruhst du dich aus?</div>
        <div>3. Wann ärgerst du dich?</div><div>7. Mit wem unterhältst du dich gerne?</div>
        <div>4. Wann langweilst du dich?</div><div>8. Bei wem hast du dich heute schon bedankt?</div>
      </div>
      <div style="display:flex;align-items:center;gap:14px;flex-wrap:wrap;">
        <div class="kp-head" style="margin:0;"><span class="kp-num-sub">b</span><span class="kp-instr">Berichten Sie im Kurs.</span></div>
        <div class="kp-speech" style="margin:0;">Aynur trifft sich oft mit ihrer Freundin.</div>
      </div>
      ${writingPadHtml(t.id, 2, t.promptText)}
    `);

    R.kb_8a = (t) => {
      const ans = getTaskAnswerMap(t.id);
      const chk = kit.state.checked[t.id];
      return wrapEx(t.id, audioTriggerHtml(["kb_1_33", "kb_1_34"], "1.33–34"), `
        <div style="display:flex;justify-content:space-between;align-items:center;gap:10px;flex-wrap:wrap;">
          <div class="kp-head" style="flex:1;"><span class="kp-num-main">8</span><span class="kp-num-sub">a</span><span class="kp-instr">Hören Sie die Gespräche. Wer freut sich, wem tut etwas leid? Warum? Erzählen Sie.</span></div>
          <div class="kp-speech" style="margin:0;">Gespräch A: Der Mann …</div>
        </div>
        <div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-top:6px;">
          ${t.items.map((it, i) => {
            const res = chk?.perItem?.[i];
            return `<div style="border:1px solid #e2e8f0;border-radius:4px;padding:5px 7px;">
              <div style="font-size:11px;font-weight:700;margin-bottom:3px;">${escapeHtml(it.q)}</div>
              <div style="display:flex;flex-direction:column;gap:2px;">
                ${it.opts.map(o => {
                  const sel = ans[i] === o;
                  const cls = res ? (o === it.ans ? "is-right" : (sel ? "is-wrong" : "")) : (sel ? "selected" : "");
                  return `<button type="button" class="kp-choice-chip ${cls}" data-choice-task="${t.id}" data-item-idx="${i}" data-choice-val="${escapeHtml(o)}">${escapeHtml(o)}</button>`;
                }).join("")}
              </div>
            </div>`;
          }).join("")}
        </div>
      `);
    };

    R.kb_8b = (t) => {
      const ans = getTaskAnswerMap(t.id);
      const chk = kit.state.checked[t.id];
      const groups = [
        { title: "Freude ausdrücken", range: [0, 5] },
        { title: "Bedauern ausdrücken", range: [5, 9] },
        { title: "beruhigen", range: [9, 13] }
      ];
      return wrapEx(t.id, `${videoTriggerHtml("vid_rc4", "R1")}${onlineTriggerHtml("ou_3", "Online 3")}`, `
        <div class="kp-head"><span class="kp-num-sub">b</span><span class="kp-instr">Hören Sie noch einmal. Welche Ausdrücke hören Sie in welchem Gespräch? Notieren Sie A oder B.</span></div>
        <div class="kp-rede-box" style="margin-top:12px;">
          <span class="kp-rede-badge">${ico("chat", 13)}</span>
          <div style="display:grid;grid-template-columns:1fr 1.15fr 1fr;gap:8px;font-size:11.1px;">
            ${groups.map(g => `
              <div>
                <div style="font-weight:800;margin-bottom:4px;">${g.title}</div>
                ${t.rows.slice(g.range[0], g.range[1]).map((r, offset) => {
                  const idx = g.range[0] + offset;
                  const txt = r.label.replace(/^[^·]+·\s*/, "");
                  return `<div style="margin-bottom:4px;">${escapeHtml(txt)} ${selectBlankHtml(t.id, idx, ["A","B"], ans[idx], chk?.perItem?.[idx], r.ans)}</div>`;
                }).join("")}
              </div>`).join("")}
          </div>
        </div>
      `);
    };

    R.kb_8c = (t) => wrapEx(t.id, "", `
      <div class="kp-head"><span class="kp-num-sub">c</span><span class="kp-instr">Arbeiten Sie zu zweit. Wählen Sie eine Situation und schreiben Sie ein Gespräch. Verwenden Sie die Ausdrücke aus 8b. Spielen Sie dann Ihr Gespräch im Kurs vor.</span></div>
      <div style="display:grid;grid-template-columns:1fr 1fr 1.05fr;gap:8px;align-items:start;margin-top:4px;">
        <div>
          <img loading="lazy" decoding="async" class="zoomable-img" src="assets/kap4_v2/kb_8c_party.webp" alt="Situation 1" style="width:100%;height:100px;object-fit:cover;cursor:zoom-in;" />
          <div style="font-size:10.8px;color:#334155;">zu spät sein | ein Geschenk haben | sich freuen</div>
        </div>
        <div>
          <img loading="lazy" decoding="async" class="zoomable-img" src="assets/kap4_v2/kb_8c_glas.webp" alt="Situation 2" style="width:100%;height:100px;object-fit:cover;cursor:zoom-in;" />
          <div style="font-size:10.8px;color:#334155;">Glas auf den Teppich fallen | alles sauber machen | peinlich sein</div>
        </div>
        <div class="kp-gut-box" style="margin:6px 0 0;">
          <span class="kp-dark-badge">“”</span>
          <div style="display:flex;align-items:center;justify-content:space-between;gap:4px;margin-bottom:3px;">
            <strong style="font-size:11px;">Gut gesagt: Wie unangenehm!</strong>
            ${audioTriggerHtml(["kb_1_35"], "1.35")}
          </div>
          <div style="font-size:11px;line-height:1.45;">
            Oh, ist das peinlich!<br>
            Das ist mir so unangenehm!<br>
            Das tut mir schrecklich leid!
          </div>
        </div>
      </div>
      ${writingPadHtml(t.id, 2, t.promptText)}
    `);

    R.kb_9a = (t) => {
      const ans = getTaskAnswerMap(t.id);
      const chk = kit.state.checked[t.id];
      return wrapEx(t.id, audioTriggerHtml(["kb_1_36"], "1.36"), `
        <div class="kp-head"><span class="kp-num-main">9</span><span class="kp-num-sub">a</span><span class="kp-instr">Emotionales Sprechen. Wie klingt das? Hören Sie und notieren Sie: fröhlich, traurig, gestresst, ärgerlich.</span></div>
        ${wordBankHtml(t.id, t.wordBank)}
        <div style="display:grid;grid-template-columns:repeat(4,1fr);gap:8px;font-size:11.6px;">
          ${t.items.map((it, i) => `<div>${i+1}. ${blankHtml(t.id, i, ans[i], "sm", "", chk?.perItem?.[i], it.ans)}</div>`).join("")}
        </div>
      `);
    };

    R.kb_9b = (t) => {
      const ans = getTaskAnswerMap(t.id);
      const chk = kit.state.checked[t.id];
      return wrapEx(t.id, audioTriggerHtml(["kb_1_37"], "1.37"), `
        <div class="kp-head"><span class="kp-num-sub">b</span><span class="kp-instr">Hören Sie. Erkennen Sie die Emotion? Notieren Sie die Nummer.</span></div>
        <div style="display:grid;grid-template-columns:repeat(4,1fr);gap:8px;font-size:11.6px;margin-top:3px;">
          ${t.items.map((it, i) => `<div>${escapeHtml(it.label)} ${selectBlankHtml(t.id, i, ["1","2","3","4"], ans[i], chk?.perItem?.[i], it.ans)}</div>`).join("")}
        </div>
      `);
    };

    R.kb_9c = (t) => wrapEx(t.id, audioTriggerHtml(["kb_1_38"], "1.38"), `
      <div class="kp-head"><span class="kp-num-sub">c</span><span class="kp-instr">Hören Sie und sprechen Sie nach.</span></div>
      <div style="display:grid;grid-template-columns:repeat(3,1fr);gap:2px 16px;font-size:11.6px;margin-bottom:6px;">
        <div>1. Wie toll!</div><div>3. Wie schön!</div><div>5. Super!</div>
        <div>2. Na und?</div><div>4. Wie schade!</div><div>6. Das tut mir leid!</div>
      </div>
      <div class="kp-head"><span class="kp-num-sub">d</span><span class="kp-instr">Notieren Sie einen Satz. Sprechen Sie Ihren Satz mit Emotion. Die anderen raten die Emotion.</span></div>
      <div class="kp-blue-ink" style="margin-bottom:3px;">Ich suche ein Geschenk.</div>
      ${writingPadHtml(t.id, 1, t.promptText)}
    `);

    // --- KB S. 50–51 ---
    R.kb_10a = (t) => {
      const ans = getTaskAnswerMap(t.id);
      const chk = kit.state.checked[t.id];
      const navTabs = ["Home","Programm","Segelsport","Regatta","Anfahrt","Gästebuch","Links","Kontakt"];
      return wrapEx(t.id, "", `
        <div class="kp-head"><span class="kp-num-main">10</span><span class="kp-num-sub">a</span><span class="kp-instr">Lesen Sie die Texte und ordnen Sie die Fotos zu.</span></div>
        <div class="kp-win" style="padding:10px 12px;">
          <span class="kp-win-x">×</span>
          <div style="text-align:center;margin-bottom:6px;">
            <div style="font-size:26px;font-weight:500;color:#274469;letter-spacing:0.03em;line-height:1;">Kieler Woche</div>
            <svg width="100%" height="12" viewBox="0 0 600 12" preserveAspectRatio="none"><path d="M0 6 Q 15 0 30 6 T 60 6 T 90 6 T 120 6 T 150 6 T 180 6 T 210 6 T 240 6 T 270 6 T 300 6 T 330 6 T 360 6 T 390 6 T 420 6 T 450 6 T 480 6 T 510 6 T 540 6 T 570 6 T 600 6" fill="none" stroke="#47668a" stroke-width="1.6"/></svg>
          </div>
          <div style="display:grid;grid-template-columns:112px 1fr;gap:12px;">
            <div style="display:flex;flex-direction:column;gap:5px;padding-top:4px;">
              ${navTabs.map(n => `<div style="background:#94a3b8;color:#fff;font-size:11px;font-weight:700;padding:2px 8px;text-align:right;">${n}</div>`).join("")}
            </div>
            <div style="font-size:11.6px;line-height:1.42;">
              <div style="font-style:italic;margin-bottom:8px;">Jedes Jahr im Juni findet in Norddeutschland die <strong>Kieler Woche</strong> statt. Sie ist weltweit bekannt und ca. drei Millionen Besucher kommen zu diesem Ereignis nach Kiel.</div>
              ${t.items.map((it, i) => `
                <div style="display:flex;gap:8px;align-items:flex-start;margin-bottom:6px;">
                  <span style="flex-shrink:0;">${selectBlankHtml(t.id, i, ["A","B","C","D","E"], ans[i], chk?.perItem?.[i], it.ans)}</span>
                  <span>${escapeHtml(it.q.replace(/^\d+\.\s*/, ""))}</span>
                </div>`).join("")}
            </div>
          </div>
          <div style="display:grid;grid-template-columns:repeat(5,1fr);gap:4px;margin-top:8px;">
            ${["A","B","C","D","E"].map(lt => `
              <div class="kp-collage-tile" style="height:105px;">
                <img loading="lazy" decoding="async" class="zoomable-img" src="assets/kap4_v2/kb_10a_${lt}.webp" alt="Kieler Woche ${lt}" />
                <span class="kp-letter-tag" style="top:auto;bottom:3px;left:3px;">${lt}</span>
              </div>`).join("")}
          </div>
        </div>
      `);
    };

    R.kb_10b = (t) => {
      const ans = getTaskAnswerMap(t.id);
      const chk = kit.state.checked[t.id];
      return wrapEx(t.id, audioTriggerHtml(["kb_1_39"], "1.39"), `
        <div class="kp-head"><span class="kp-num-sub">b</span><span class="kp-instr">Hören Sie das Gespräch. Was hat den Personen auf der Kieler Woche gut gefallen, was nicht so gut? Machen Sie Notizen und vergleichen Sie zu zweit.</span></div>
        <div style="display:grid;grid-template-columns:1fr 1fr;gap:4px 12px;margin-top:4px;font-size:11px;">
          ${t.rows.map((r, i) => {
            const res = chk?.perItem?.[i];
            return `<div style="display:flex;justify-content:space-between;align-items:center;gap:4px;background:#f8fafc;padding:3px 6px;border-radius:4px;">
              <span>${escapeHtml(r.label)}</span>
              <span style="display:inline-flex;gap:2px;flex-shrink:0;">
                ${[["gut gefallen","👍"],["nicht so gut gefallen","👎"]].map(([v, sym]) => {
                  const sel = ans[i] === v;
                  const cls = res ? (v === r.ans ? "is-right" : (sel ? "is-wrong" : "")) : (sel ? "selected" : "");
                  return `<button type="button" class="kp-choice-chip ${cls}" style="padding:1px 5px;" data-choice-task="${t.id}" data-item-idx="${i}" data-choice-val="${escapeHtml(v)}">${sym}</button>`;
                }).join("")}
              </span>
            </div>`;
          }).join("")}
        </div>
      `);
    };

    R.kb_10c = (t) => wrapEx(t.id, `<span class="kp-static-ico">${ico("book", 14)}</span>`, `
      <div class="kp-head"><span class="kp-num-sub">c</span><span class="kp-instr">Möchten Sie die Kieler Woche besuchen? Warum (nicht)?</span></div>
      <div class="kp-head" style="margin-top:6px;"><span class="kp-num-sub">d</span><span class="kp-instr">Recherchieren Sie Informationen zu einem anderen Fest in D-A-CH. Gestalten Sie ein Plakat und präsentieren Sie wichtige Informationen und Fotos im Kurs.</span></div>
      <div style="display:grid;grid-template-columns:0.85fr 1.25fr;gap:12px;align-items:start;margin-top:6px;">
        <div style="font-size:11.3px;line-height:1.5;color:#334155;">
          Konstanzer Seenachtfest |<br>Donauinselfest in Wien |<br>Schwedenfest in Wismar |<br>Hamburger Hafengeburtstag |<br>Samba-Festival in Coburg |<br>Street Parade in Zürich |<br>Tollwood in München |<br>Klassikfestival in Luzern |<br>…
        </div>
        <div class="kp-rede-box" style="margin:6px 0 0;">
          <span class="kp-rede-badge">${ico("chat", 13)}</span>
          <div style="font-weight:800;font-size:11.5px;margin-bottom:3px;">über ein Ereignis / eine Veranstaltung sprechen</div>
          <div style="font-size:11.2px;line-height:1.45;">
            … ist bekannt für …<br>
            … findet immer im Juni/Herbst/… statt.<br>
            … Menschen besuchen die Veranstaltung.<br>
            Man kann dort … sehen/machen/essen/hören/…<br>
            Es gibt dort (immer) …<br>
            … endet mit …<br>
            … macht (sicher) Spaß, weil …<br>
            Das Fest / Die Veranstaltung ist kostenlos. / Ein Ticket kostet …
          </div>
        </div>
      </div>
      ${writingPadHtml(t.id, 2, t.promptText)}
    `);

    R.kb_11a = (t) => {
      const ans = getTaskAnswerMap(t.id);
      const chk = kit.state.checked[t.id];
      return wrapEx(t.id, onlineTriggerHtml("ou_4", "Online 4"), `
        <div class="kp-head"><span class="kp-num-main">11</span><span class="kp-num-sub">a</span><span class="kp-instr">Paula und Chandan schreiben Blogs über ihr Leben im Ausland. Arbeiten Sie zu viert. Lesen Sie jeweils zu zweit einen Text und notieren Sie: Wo ist die Person? Was macht sie dort? Was gefällt ihr (nicht)?</span></div>
        <div class="kp-win" style="font-size:11.5px;line-height:1.44;padding:12px 28px 12px 14px;">
          <span class="kp-win-x">×</span>
          <div style="position:relative;margin-bottom:12px;">
            <img loading="lazy" decoding="async" class="zoomable-img" src="assets/kap4_v2/kb_11a_paula.webp" alt="Paula" style="float:left;width:128px;height:136px;object-fit:cover;margin:0 12px 6px 0;cursor:zoom-in;" />
            <strong>Paula, 29 Jahre</strong> &nbsp; Ich wollte schon lange ins Ausland und jetzt bin ich seit zwei Monaten in Argentinien. Es ist echt aufregend. Ich arbeite in einer Sprachschule und unterrichte Deutsch. Die Arbeit macht viel Spaß. Im Kurs ist es oft lustig und wir sprechen viel. Manchmal vermisse ich meine Familie in Deutschland, besonders wenn jemand Geburtstag hat und ich nicht dabei sein kann. Aber ich habe auch hier schnell Freunde gefunden. Wenn ich sie treffe, ist meistens niemand pünktlich … nur ich! Am Anfang war ich sauer, aber jetzt ist es schon normal für mich. Jetzt komme ich auch einfach später. Meine Freunde treffen sich meistens ziemlich spät, um 22 Uhr oder noch später. Sie erzählen viel und fragen auch nach Deutschland und Europa. Und ich freue mich, dass mein Spanisch viel besser geworden ist, das ist super! Auch an die andere Währung habe ich mich inzwischen gewöhnt. Musik ist hier sehr wichtig, aber zum Glück nicht nur Tango-Musik. Ich habe gedacht, alle hören immer Tango und können super Tango tanzen, aber das stimmt nicht. Alle gehen gern in Clubs und tanzen auch ganz „normal“. Da kann ich zum Glück auch mitmachen! 😊
            <div style="clear:both;"></div>
            <span style="position:absolute;right:-20px;top:52px;font-size:9.5px;color:#94a3b8;">5</span>
            <span style="position:absolute;right:-20px;top:116px;font-size:9.5px;color:#94a3b8;">10</span>
            <span style="position:absolute;right:-20px;top:180px;font-size:9.5px;color:#94a3b8;">15</span>
          </div>
          <div style="position:relative;">
            <img loading="lazy" decoding="async" class="zoomable-img" src="assets/kap4_v2/kb_11a_chandan.webp" alt="Chandan" style="float:left;width:128px;height:136px;object-fit:cover;margin:0 12px 6px 0;cursor:zoom-in;" />
            <strong>Chandan, 25 Jahre</strong> &nbsp; Ich komme aus Indien und bin seit dem Frühjahr in Kiel. Am Anfang war ich überrascht, dass manche Sachen so einfach sind, z. B. die Anmeldung an der Uni oder im Wohnheim. Die Mitarbeiter waren freundlich und hilfsbereit und nirgends musste ich lange warten. Man sagt, dass die Deutschen so genau und ordentlich sind. Das stimmt sicher nicht immer, aber im Verkehr ist es richtig. Wenn der Bus um 9:12 Uhr abfahren soll, dann fährt er (meistens) auch um 9:12 Uhr ab. 😊<br>
            Das Leben hier gefällt mir eigentlich sehr gut. Am Anfang habe ich mich etwas fremd gefühlt und habe meine Freunde vermisst, aber jetzt fühle ich mich wohl. Die Studenten sind nett und ich habe neue Freunde gefunden. Sie haben mir schon viel gezeigt und finden es nicht schlimm, wenn ich etwas nicht verstehe. Wenn meine Freunde Partys machen, bringt jeder etwas zu essen mit. So ist eine Party billiger, denn als Studenten haben wir natürlich nicht viel Geld. Aber wenn ich Freunde einlade, dann möchte ich ihnen etwas anbieten, weil sie meine Gäste sind!
            <div style="clear:both;"></div>
            <span style="position:absolute;right:-20px;top:44px;font-size:9.5px;color:#94a3b8;">20</span>
            <span style="position:absolute;right:-20px;top:108px;font-size:9.5px;color:#94a3b8;">25</span>
            <span style="position:absolute;right:-20px;top:172px;font-size:9.5px;color:#94a3b8;">30</span>
          </div>
        </div>
        <div style="display:grid;grid-template-columns:1fr 1fr;gap:6px;margin-top:6px;">
          ${t.items.map((it, i) => {
            const res = chk?.perItem?.[i];
            return `<div style="border:1px solid #e2e8f0;border-radius:4px;padding:5px 7px;">
              <div style="font-size:10.8px;font-weight:700;margin-bottom:3px;">${escapeHtml(it.q)}</div>
              <div style="display:flex;flex-direction:column;gap:2px;">
                ${it.opts.map(o => {
                  const sel = ans[i] === o;
                  const cls = res ? (o === it.ans ? "is-right" : (sel ? "is-wrong" : "")) : (sel ? "selected" : "");
                  return `<button type="button" class="kp-choice-chip ${cls}" style="font-size:10.5px;" data-choice-task="${t.id}" data-item-idx="${i}" data-choice-val="${escapeHtml(o)}">${escapeHtml(o)}</button>`;
                }).join("")}
              </div>
            </div>`;
          }).join("")}
        </div>
      `);
    };

    R.kb_11b = (t) => wrapEx(t.id, "", `
      <div style="display:grid;grid-template-columns:1.4fr 0.85fr;gap:12px;align-items:start;">
        <div>
          <div class="kp-head"><span class="kp-num-sub">b</span><span class="kp-instr">Lesen Sie Ihren Text noch einmal in Abschnitten und notieren Sie für jeden Abschnitt das Hauptthema auf einem Zettel.</span></div>
          <div class="kp-blue-ink" style="margin:4px 0 6px;">Zeile 1–4: Mein Sprachkurs in Argentinien</div>
          <div class="kp-head"><span class="kp-num-sub">c</span><span class="kp-instr">Tauschen Sie Ihre Zettel mit Themen aus 11b mit den anderen beiden in der Gruppe. Lesen Sie dann den zweiten Text. Passen die Themen zum Text oder haben Sie andere Vorschläge?</span></div>
        </div>
        <div class="kp-tip-box" style="margin-top:10px;">
          <span class="kp-dark-badge">!</span>
          <strong>Texte strukturieren</strong><br>
          Lesen Sie Texte in Abschnitten und formulieren Sie das Hauptthema für jeden Abschnitt.
        </div>
      </div>
      ${writingPadHtml(t.id, 2, t.promptText)}
    `);

    R.kb_12 = (t) => wrapEx(t.id, `<span class="kp-static-ico">${ico("pen", 14)}</span>`, `
      <div class="kp-head"><span class="kp-num-main">12</span><span class="kp-num-sub">a</span><span class="kp-instr">Ihre Erfahrungen. Schreiben Sie einen kurzen Blogbeitrag über einen Aufenthalt im Ausland oder an einem anderen Ort.</span></div>
      <div class="kp-head"><span class="kp-num-sub">b</span><span class="kp-instr">Hängen Sie alle Texte auf. Gehen Sie durch den Kursraum, lesen Sie drei Texte und tauschen Sie sich mit anderen Personen über die Erfahrungen aus.</span></div>
      ${writingPadHtml(t.id, 2, t.promptText)}
    `);

    // --- KB S. 52–53 ---
    R.kb_13a = (t) => wrapEx(t.id, "", `
      <div style="display:flex;gap:12px;align-items:flex-start;">
        <div style="flex:1;">
          <div class="kp-head"><span class="kp-num-main">13</span><span class="kp-num-sub">a</span><span class="kp-instr"><em>Schlechte Laune.</em> Sehen Sie das Bild an. Was machen die WG-Bewohner?</span></div>
          ${writingPadHtml(t.id, 2, t.promptText)}
        </div>
        <img loading="lazy" decoding="async" class="zoomable-img" src="assets/kap4_v2/kb_13a_wg.webp" alt="WG Szene 9" style="width:170px;height:120px;object-fit:cover;flex-shrink:0;cursor:zoom-in;" />
      </div>
    `);

    R.kb_13b = (t) => {
      const ans = getTaskAnswerMap(t.id);
      const chk = kit.state.checked[t.id];
      return wrapEx(t.id, videoTriggerHtml("vid_9", "9"), `
        <div class="kp-head"><span class="kp-num-sub">b</span><span class="kp-instr">Sehen Sie Szene 9. Warum haben Bea, Max, Luca und Anna schlechte Laune? Ergänzen Sie.</span></div>
        ${wordBankHtml(t.id, t.wordBank)}
        <div style="font-size:11.6px;line-height:1.7;">
          ${t.items.map((it, i) => `<div>${i+1}. ${blankHtml(t.id, i, ans[i], "md", "", chk?.perItem?.[i], it.ans)} ${escapeHtml(it.post)}</div>`).join("")}
        </div>
      `);
    };

    R.kb_13c = (t) => {
      const ans = getTaskAnswerMap(t.id);
      const chk = kit.state.checked[t.id];
      return wrapEx(t.id, "", `
        <div style="display:flex;gap:12px;align-items:flex-start;">
          <div style="flex:1;">
            <div class="kp-head"><span class="kp-num-sub">c</span><span class="kp-instr">Sehen Sie die Szene noch einmal und beantworten Sie die Fragen. Sprechen Sie zu zweit.</span></div>
            ${t.items.map((it, i) => {
              const res = chk?.perItem?.[i];
              return `<div style="margin-bottom:5px;font-size:11.2px;">
                <div style="font-weight:700;">${escapeHtml(it.q)}</div>
                <div style="display:flex;flex-wrap:wrap;gap:3px;margin-top:2px;">
                  ${it.opts.map(o => {
                    const sel = ans[i] === o;
                    const cls = res ? (o === it.ans ? "is-right" : (sel ? "is-wrong" : "")) : (sel ? "selected" : "");
                    return `<button type="button" class="kp-choice-chip ${cls}" style="font-size:10.5px;padding:2px 6px;" data-choice-task="${t.id}" data-item-idx="${i}" data-choice-val="${escapeHtml(o)}">${escapeHtml(o)}</button>`;
                  }).join("")}
                </div>
              </div>`;
            }).join("")}
          </div>
          <img loading="lazy" decoding="async" class="zoomable-img" src="assets/kap4_v2/kb_13c_wg.webp" alt="WG Gespräch" style="width:170px;height:125px;object-fit:cover;flex-shrink:0;cursor:zoom-in;" />
        </div>
      `);
    };

    R.kb_14a = (t) => {
      const ans = getTaskAnswerMap(t.id);
      const chk = kit.state.checked[t.id];
      return wrapEx(t.id, videoTriggerHtml("vid_10", "10"), `
        <div class="kp-head"><span class="kp-num-main">14</span><span class="kp-num-sub">a</span><span class="kp-instr"><em>Alles wieder gut!</em> Sehen Sie Szene 10. Was machen Anna, Max und Bea (nicht)? Bilden Sie Sätze.</span></div>
        <div style="display:grid;grid-template-columns:1fr 1fr;gap:3px 10px;margin-top:4px;">
          ${t.rows.map((r, i) => {
            const res = chk?.perItem?.[i];
            return `<div style="display:flex;justify-content:space-between;align-items:center;gap:4px;font-size:11px;background:#f8fafc;padding:2px 5px;border-radius:3px;">
              <span>${escapeHtml(r.label)}</span>
              <span style="display:inline-flex;gap:2px;flex-shrink:0;">
                ${[["machen sie","✓"],["machen sie nicht","✗"]].map(([v, sym]) => {
                  const sel = ans[i] === v;
                  const cls = res ? (v === r.ans ? "is-right" : (sel ? "is-wrong" : "")) : (sel ? "selected" : "");
                  return `<button type="button" class="kp-choice-chip ${cls}" style="padding:0 5px;font-size:10.5px;" data-choice-task="${t.id}" data-item-idx="${i}" data-choice-val="${escapeHtml(v)}">${sym}</button>`;
                }).join("")}
              </span>
            </div>`;
          }).join("")}
        </div>
      `);
    };

    R.kb_14b = (t) => {
      const ans = getTaskAnswerMap(t.id);
      const chk = kit.state.checked[t.id];
      const lines = [
        { sym: "○", lt: "A", txt: "Dann können wir das ja in Zukunft einmal pro Woche alle zusammen machen.", numIdx: 0, spIdx: 1 },
        { sym: "●", lt: "B", txt: "Eigentlich macht das ja Spaß, wenn wir zusammen aufräumen.", numIdx: 2, spIdx: 3 },
        { sym: "△", lt: "C", txt: "Gute Idee.", numIdx: 4, spIdx: 5 },
        { sym: "▲", lt: "D", txt: "Ja, stimmt. Es ist gar nicht schlimm.", numIdx: 6, spIdx: 7 }
      ];
      return wrapEx(t.id, "", `
        <div class="kp-head"><span class="kp-num-sub">b</span><span class="kp-instr">Wer sagt was? Ordnen Sie zu und bringen Sie den Dialog dann in die richtige Reihenfolge.</span></div>
        <div style="display:grid;grid-template-columns:110px 1fr 110px;gap:10px;align-items:center;margin-top:4px;">
          <div style="display:flex;flex-direction:column;gap:6px;">
            <img loading="lazy" decoding="async" class="zoomable-img" src="assets/kap4_v2/kb_14b_luca.webp" alt="Luca" style="width:100%;height:78px;object-fit:cover;cursor:zoom-in;" />
            <img loading="lazy" decoding="async" class="zoomable-img" src="assets/kap4_v2/kb_14b_bea.webp" alt="Bea" style="width:100%;height:78px;object-fit:cover;cursor:zoom-in;" />
          </div>
          <div style="font-size:11.2px;line-height:1.45;">
            ${lines.map(l => `
              <div style="margin-bottom:6px;">
                ${selectBlankHtml(t.id, l.numIdx, ["1","2","3","4"], ans[l.numIdx], chk?.perItem?.[l.numIdx], t.items[l.numIdx].ans)}
                ${selectBlankHtml(t.id, l.spIdx, ["Max","Bea","Anna","Luca"], ans[l.spIdx], chk?.perItem?.[l.spIdx], t.items[l.spIdx].ans)}
                <span> ${l.sym} <strong>${l.lt}</strong> ${escapeHtml(l.txt)}</span>
              </div>`).join("")}
          </div>
          <div style="display:flex;flex-direction:column;gap:6px;">
            <img loading="lazy" decoding="async" class="zoomable-img" src="assets/kap4_v2/kb_14b_anna.webp" alt="Anna" style="width:100%;height:78px;object-fit:cover;cursor:zoom-in;" />
            <img loading="lazy" decoding="async" class="zoomable-img" src="assets/kap4_v2/kb_14b_max.webp" alt="Max" style="width:100%;height:78px;object-fit:cover;cursor:zoom-in;" />
          </div>
        </div>
      `);
    };

    R.kb_15a = (t) => {
      const ans = getTaskAnswerMap(t.id);
      const chk = kit.state.checked[t.id];
      const msgs = [
        { lt: "A", txt: "Hallo! Jan hat morgen Geburtstag. Was schenken wir ihm? Habt ihr eine Idee?", val: t.items[0].opts[0] },
        { lt: "B", txt: "Hey! Ich habe Geburtstag und möchte euch zu meiner Party einladen! Heute Abend um 20 Uhr bei mir!", val: t.items[0].opts[1] },
        { lt: "C", txt: "Hi! Ich kann leider nicht zu eurer Party kommen. Jan hat Geburtstag. Bis bald!", val: t.items[0].opts[2] }
      ];
      const res0 = chk?.perItem?.[0];
      const res1 = chk?.perItem?.[1];
      return wrapEx(t.id, videoTriggerHtml("vid_11", "11"), `
        <div class="kp-head"><span class="kp-num-main">15</span><span class="kp-num-sub">a</span><span class="kp-instr"><em>Die Nachricht.</em> Sehen Sie Szene 11. Welche Nachricht bekommen die Freunde? Was machen sie dann?</span></div>
        <div style="display:grid;grid-template-columns:repeat(3,1fr);gap:8px;margin-top:4px;">
          ${msgs.map(m => {
            const sel = ans[0] === m.val;
            const cls = res0 ? (m.val === t.items[0].ans ? "is-right" : (sel ? "is-wrong" : "")) : (sel ? "selected" : "");
            return `<div style="display:flex;gap:5px;align-items:flex-start;border:1px solid #94a3b8;padding:5px 7px;background:#fff;font-size:11px;">
              <div style="display:flex;flex-direction:column;gap:3px;align-items:center;">
                <span style="border:1px solid #64748b;width:15px;height:15px;display:inline-flex;align-items:center;justify-content:center;font-weight:700;">${m.lt}</span>
                <button type="button" class="kp-sq ${cls}" data-choice-task="${t.id}" data-item-idx="0" data-choice-val="${escapeHtml(m.val)}">${sel ? "✓" : ""}</button>
              </div>
              <div>${escapeHtml(m.txt)}</div>
            </div>`;
          }).join("")}
        </div>
        <div style="margin-top:5px;font-size:11px;">
          <strong>Was machen sie dann?</strong>
          <div style="display:flex;flex-wrap:wrap;gap:4px;margin-top:2px;">
            ${t.items[1].opts.map(o => {
              const sel = ans[1] === o;
              const cls = res1 ? (o === t.items[1].ans ? "is-right" : (sel ? "is-wrong" : "")) : (sel ? "selected" : "");
              return `<button type="button" class="kp-choice-chip ${cls}" style="font-size:10.5px;" data-choice-task="${t.id}" data-item-idx="1" data-choice-val="${escapeHtml(o)}">${escapeHtml(o)}</button>`;
            }).join("")}
          </div>
        </div>
      `);
    };

    R.kb_15b = (t) => wrapEx(t.id, "", `
      <div style="display:flex;justify-content:space-between;align-items:center;gap:12px;flex-wrap:wrap;">
        <div style="flex:1;"><div class="kp-head"><span class="kp-num-sub">b</span><span class="kp-instr">Geburtstage. Was schenken Sie? Sammeln Sie Ideen für mindestens fünf Personen. Sprechen Sie zu zweit.</span></div></div>
        <div class="kp-speech" style="margin:0;">Für meinen Bruder kaufe ich Kinotickets, weil er gern ins Kino geht.</div>
      </div>
      ${writingPadHtml(t.id, 2, t.promptText)}
    `);

    // --- ÜB S. 46–47 ---
    R.ub_1a = (t, ctx) => {
      const ans = getTaskAnswerMap(t.id);
      const chk = kit.state.checked[t.id];
      const opts = ["A","B","C","D","E"];
      const boxPick = (idx) => `<span style="display:inline-flex;align-items:center;gap:3px;margin-top:4px;"><span style="border:1px solid #475569;padding:0 5px;font-weight:700;font-size:11px;background:#fff;">${idx+1}</span>${selectBlankHtml(t.id, idx, opts, ans[idx], chk?.perItem?.[idx], t.items[idx].ans)}</span>`;
      const circle = (lt, cap, fn) => `
        <div style="display:inline-flex;flex-direction:column;align-items:center;position:relative;">
          <div style="width:128px;height:128px;border-radius:50%;overflow:hidden;border:1.5px solid #64748b;background:#fff;position:relative;">
            <img loading="lazy" decoding="async" class="zoomable-img" src="assets/kap4_v2/${fn}" alt="${escapeHtml(cap)}" style="width:100%;height:100%;object-fit:cover;transform:scale(1.06);cursor:zoom-in;" />
          </div>
          <span class="kp-letter-tag" style="top:auto;bottom:18px;left:6px;">${lt}</span>
          <div style="font-size:11px;margin-top:3px;">${escapeHtml(cap)}</div>
        </div>`;
      return wrapEx(t.id, "", `
        <div class="kp-sec-title" style="margin-bottom:6px;">Große und kleine Gefühle</div>
        <div class="kp-head"><span class="kp-num-main">1</span><span class="kp-num-sub">a</span><span class="kp-instr">Lesen Sie die Texte und ordnen Sie die Fotos zu.</span></div>
        <div style="display:grid;grid-template-columns:1.15fr 1fr;gap:10px;margin-top:6px;">
          <div class="kp-win" style="padding:8px 10px;font-size:11.2px;">
            <span class="kp-win-x">×</span>
            Meine Schwester hat im Juli geheiratet. Wir waren in der Kirche und dann haben wir bis drei Uhr morgens gegessen, getanzt und gefeiert. Alle waren da: Familie und Freunde, ungefähr 80 Leute. Das war schön!<br>${boxPick(0)}
          </div>
          <div style="border:1px solid #94a3b8;background:#fff;font-size:11.2px;">
            <div style="background:#94a3b8;color:#fff;padding:3px 8px;font-weight:700;display:flex;justify-content:space-between;"><span>← &nbsp; Tim</span><span>📹 📞 ⋮</span></div>
            <div style="padding:7px 9px;">Endlich habe ich es geschafft: Ich darf Auto fahren! Jetzt muss ich nur noch viel arbeiten, dann kann ich auch ein Auto kaufen.<br>${boxPick(1)}</div>
          </div>
        </div>
        <div style="display:grid;grid-template-columns:0.38fr 1.1fr 0.55fr;gap:10px;align-items:center;margin-top:8px;">
          ${circle("A", "Leon ist da!", "ub_1a_A.webp")}
          <div style="border:1px solid #94a3b8;background:#fff;font-size:11.2px;">
            <div style="background:#94a3b8;color:#fff;padding:3px 8px;font-weight:700;display:flex;justify-content:space-between;"><span>← &nbsp; Otto</span><span>📹 📞 ⋮</span></div>
            <div style="padding:7px 9px;">Dritter Platz!!! Gestern bin ich beim Stadt-Marathon mitgelaufen und ich habe eine Medaille bekommen! Nächstes Jahr versuche ich es wieder. Vielleicht werde ich dann Erster. 😊<br>${boxPick(2)}</div>
          </div>
          ${circle("D", "Geschafft 😊", "ub_1a_D.webp")}
        </div>
        <div style="display:grid;grid-template-columns:0.65fr 0.65fr 1fr;gap:10px;align-items:center;margin-top:8px;">
          <div style="display:flex;flex-direction:column;gap:8px;align-items:center;">
            ${circle("B", "Hochzeit im Sommer", "ub_1a_B.webp")}
          </div>
          <div style="display:flex;flex-direction:column;gap:8px;align-items:center;">
            ${circle("C", "Endlich mobil!", "ub_1a_C.webp")}
            <div style="border:1px solid #cbd5e1;padding:6px 8px;font-size:11px;background-image:linear-gradient(#e2e8f0 1px,transparent 1px),linear-gradient(90deg,#e2e8f0 1px,transparent 1px);background-size:10px 10px;">
              <span class="kp-blue-ink" style="font-size:10.8px;">Nun bin ich vier Wochen hier! Alle sind nett und helfen mir. Heute habe ich für die Kollegen eine Feier gemacht.</span><br>${boxPick(3)}
            </div>
          </div>
          <div style="display:flex;flex-direction:column;gap:8px;align-items:center;">
            <div style="border:1px solid #cbd5e1;background:#fff;padding:8px 10px;transform:rotate(-1.8deg);box-shadow:0 2px 6px rgba(0,0,0,0.08);">
              <span class="kp-blue-ink" style="font-size:10.6px;line-height:1.35;">Liebe Freunde, vielen Dank für die vielen Glückwünsche und Geschenke zur Geburt von Leon! Wir drei haben uns sehr, sehr, sehr gefreut!!! Die Sachen sind so schön, danke!</span><br>${boxPick(4)}
            </div>
            ${circle("E", "Mein erster Monat!", "ub_1a_E.webp")}
          </div>
        </div>
      `);
    };

    R.ub_1b = (t) => {
      const ans = getTaskAnswerMap(t.id);
      const chk = kit.state.checked[t.id];
      return wrapEx(t.id, "", `
        <div class="kp-head"><span class="kp-num-sub">b</span><span class="kp-instr">Lesen Sie die Texte noch einmal. Sind die Sätze richtig oder falsch? Kreuzen Sie an.</span></div>
        <table style="width:100%;max-width:560px;border-collapse:collapse;font-size:11.6px;margin-top:4px;">
          <thead><tr><th></th><th style="width:52px;font-weight:600;text-align:center;">richtig</th><th style="width:52px;font-weight:600;text-align:center;">falsch</th></tr></thead>
          <tbody>
            ${t.items.map((it, i) => {
              const res = chk?.perItem?.[i];
              return `<tr>
                <td style="padding:2px 6px 2px 0;">${escapeHtml(it.q)}</td>
                ${["richtig","falsch"].map(v => {
                  const sel = ans[i] === v;
                  const cls = res ? (v === it.ans ? "is-right" : (sel ? "is-wrong" : "")) : (sel ? "selected" : "");
                  return `<td style="text-align:center;"><button type="button" class="kp-sq ${cls}" data-choice-task="${t.id}" data-item-idx="${i}" data-choice-val="${v}">${sel ? "✕" : ""}</button></td>`;
                }).join("")}
              </tr>`;
            }).join("")}
          </tbody>
        </table>
      `);
    };

    R.ub_1c = (t) => {
      const ans = getTaskAnswerMap(t.id);
      const chk = kit.state.checked[t.id];
      return wrapEx(t.id, "", `
        <div class="kp-head"><span class="kp-num-sub">c</span><span class="kp-instr">Ergänzen Sie die Sätze.</span></div>
        ${wordBankHtml(t.id, t.wordBank)}
        <div style="font-size:11.8px;line-height:1.75;">
          ${t.items.map((it, i) => `<div>${escapeHtml(it.pre)}${blankHtml(t.id, i, ans[i], "md", "", chk?.perItem?.[i], it.ans)}${escapeHtml(it.post)}</div>`).join("")}
        </div>
      `);
    };

    R.ub_2 = (t) => {
      const ans = getTaskAnswerMap(t.id);
      const chk = kit.state.checked[t.id];
      let bIdx = 0;
      const flowHtml = t.flowParts.map(p => {
        if (typeof p === "string") return escapeHtml(p);
        const i = bIdx++;
        return blankHtml(t.id, i, ans[i], "sm", "", chk?.perItem?.[i], t.items[i].ans);
      }).join("");
      const flipped = !kit.ui.ub2Flipped;
      return wrapEx(t.id, `<span class="kp-static-ico" title="Differenzierung">→•←</span>`, `
        <div class="kp-head"><span class="kp-num-main">2</span><span class="kp-instr">Wählen Sie.</span></div>
        <div style="display:grid;grid-template-columns:1fr 1fr;gap:14px;font-size:11.4px;font-weight:700;margin-bottom:5px;">
          <div>A Ergänzen Sie den Text. Die Wörter unten helfen.</div>
          <div>B Ergänzen Sie den Text.</div>
        </div>
        <div style="font-size:11.8px;line-height:1.85;">${flowHtml}</div>
        <div class="kp-upside-wrap">
          <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;">
            <div class="kp-upside-body ${flipped ? "is-flipped" : ""}" style="flex:1;">
              ${wordBankHtml(t.id, t.wordBank)}
            </div>
            <button type="button" class="kp-flip-btn" data-toggle-flip="ub2">${ico("rotate", 11)} ${flipped ? "Umdrehen" : "Original (180°)"}</button>
          </div>
        </div>
      `);
    };

    // Unified ÜB 3a (T-chart + Dialogue)
    R.ub_3a_1 = (t, ctx) => {
      const ans1 = getTaskAnswerMap("ub_3a_1");
      const chk1 = kit.state.checked["ub_3a_1"];
      const t2 = DATA.tasksById["ub_3a_2"];
      const ans2 = getTaskAnswerMap("ub_3a_2");
      const chk2 = kit.state.checked["ub_3a_2"];
      const posList = [], negList = [], unsetList = [];
      t.cols.forEach((c, idx) => {
        const v = ans1[idx];
        if (v === "😊 positiv") posList.push({ label: c.label, idx, ans: c.ans });
        else if (v === "☹️ negativ") negList.push({ label: c.label, idx, ans: c.ans });
        else unsetList.push({ label: c.label, idx, ans: c.ans });
      });

      const chipHtml = (item, stateCls = "") => {
        const res = chk1?.perItem?.[item.idx];
        const vCls = res ? (res.ok ? "is-right" : "is-wrong") : "";
        return `<button type="button" class="kp-tchart-chip ${stateCls} ${vCls}" data-tchart-idx="${item.idx}" title="Klicken: 😊 ↔ ☹️ wechseln">${escapeHtml(item.label)}</button>`;
      };

      const dlgRender = t2.dialogueCols[0].lines.map(l => {
        const txt = l.parts.map(p => typeof p === "string" ? escapeHtml(p) : `${p.num} ${blankHtml("ub_3a_2", p.blank, ans2[p.blank], "sm", "", chk2?.perItem?.[p.blank], t2.items[p.blank].ans)}`).join("");
        return `<div style="margin-bottom:4px;"><strong>${escapeHtml(l.sp)}</strong> ${txt}</div>`;
      });

      return `
        <div class="kp-sec-title" style="margin-bottom:4px;">Ich bin glücklich, wenn …</div>
        ${wrapEx(t.id, "", `
          <div class="kp-head"><span class="kp-num-main">3</span><span class="kp-num-sub">a</span><span class="kp-instr">Emotionen: positiv oder negativ? Ordnen Sie zu und ergänzen Sie dann das Gespräch.</span></div>
          <div style="display:flex;flex-wrap:wrap;gap:4px;margin:4px 0 8px;">
            ${unsetList.length ? unsetList.map(it => chipHtml(it)).join("") : '<span style="font-size:11px;color:#64748b;font-style:italic;">Alle 10 Ausdrücke zugeordnet (Klick auf Ausdruck ändert Spalte).</span>'}
          </div>
          <div style="display:grid;grid-template-columns:1fr 1fr;border-top:1.3px solid #64748b;margin-bottom:10px;min-height:66px;">
            <div style="border-right:1.3px solid #64748b;padding:4px 8px;">
              <div style="text-align:center;font-size:15px;margin-bottom:4px;">😊</div>
              <div style="display:flex;flex-wrap:wrap;gap:4px;">${posList.map(it => chipHtml(it, "is-pos")).join("")}</div>
            </div>
            <div style="padding:4px 8px;">
              <div style="text-align:center;font-size:15px;margin-bottom:4px;">☹️</div>
              <div style="display:flex;flex-wrap:wrap;gap:4px;">${negList.map(it => chipHtml(it, "is-neg")).join("")}</div>
            </div>
          </div>
        `)}
        ${ctx.mode === "book" ? wrapEx("ub_3a_2", "", `
          <div style="display:grid;grid-template-columns:1fr 1fr;gap:14px;font-size:11.3px;line-height:1.5;">
            <div>${dlgRender.slice(0, 4).join("")}</div>
            <div>${dlgRender.slice(4).join("")}</div>
          </div>
        `) : ""}
      `;
    };

    R.ub_3a_2 = (t) => {
      const ans2 = getTaskAnswerMap(t.id);
      const chk2 = kit.state.checked[t.id];
      const dlgRender = t.dialogueCols[0].lines.map(l => {
        const txt = l.parts.map(p => typeof p === "string" ? escapeHtml(p) : `${p.num} ${blankHtml(t.id, p.blank, ans2[p.blank], "sm", "", chk2?.perItem?.[p.blank], t.items[p.blank].ans)}`).join("");
        return `<div style="margin-bottom:4px;"><strong>${escapeHtml(l.sp)}</strong> ${txt}</div>`;
      });
      return wrapEx(t.id, "", `
        <div class="kp-head"><span class="kp-num-sub">3a (2)</span><span class="kp-instr">Gespräch mit Gefühlen ergänzen.</span></div>
        ${wordBankHtml(t.id, t.wordBank)}
        <div style="display:grid;grid-template-columns:1fr 1fr;gap:14px;font-size:11.5px;line-height:1.55;">
          <div>${dlgRender.slice(0, 4).join("")}</div>
          <div>${dlgRender.slice(4).join("")}</div>
        </div>
      `);
    };

    // --- ÜB S. 48–49 ---
    R.ub_3b = (t) => {
      const ans = getTaskAnswerMap(t.id);
      const chk = kit.state.checked[t.id];
      return wrapEx(t.id, "", `
        <div class="kp-head"><span class="kp-num-sub">b</span><span class="kp-instr">Was ist Glück? Sehen Sie die Fotos an und ordnen Sie zu.</span></div>
        <div style="display:grid;grid-template-columns:repeat(3,1fr);gap:10px;margin:6px 0 8px;">
          ${[["Ralf","ub_3b_ralf.webp"],["Lena","ub_3b_lena.webp"],["Maria","ub_3b_maria.webp"]].map(([n, fn]) => `
            <div>
              <img loading="lazy" decoding="async" class="zoomable-img" src="assets/kap4_v2/${fn}" alt="${n}" style="width:100%;height:142px;object-fit:cover;display:block;cursor:zoom-in;" />
              <div style="font-weight:700;font-size:11.5px;margin-top:3px;">${n}</div>
            </div>`).join("")}
        </div>
        <div style="display:grid;grid-template-columns:1fr 1fr;gap:14px;font-size:11.6px;">
          <div>${t.items.map((it, i) => `<div style="margin-bottom:4px;">${escapeHtml(it.q)} ${selectBlankHtml(t.id, i, ["A","B","C","D"], ans[i], chk?.perItem?.[i], it.ans)}</div>`).join("")}</div>
          <div>${t.rightCol.map(r => `<div style="margin-bottom:4px;"><strong>${escapeHtml(r.k)}</strong> ${escapeHtml(r.txt)}</div>`).join("")}</div>
        </div>
      `);
    };

    R.ub_3c = (t) => {
      const ans = getTaskAnswerMap(t.id);
      const chk = kit.state.checked[t.id];
      return wrapEx(t.id, "", `
        <div class="kp-head"><span class="kp-num-sub">c</span><span class="kp-instr">Nebensatz mit <em>wenn</em>. Wo fehlt das Verb im <em>wenn</em>-Satz? Markieren Sie. Schreiben Sie dann den ganzen Satz.</span></div>
        <div style="font-size:11.6px;line-height:1.55;">
          <div style="margin-bottom:6px;">
            1. Wenn ich Zeit, gehe ich ins Kino. (haben)<br>
            <span class="kp-blue-ink">Wenn ich Zeit habe, gehe ich ins Kino.</span>
          </div>
          ${t.items.map((it, i) => `<div style="margin-bottom:7px;">${escapeHtml(it.pre.replace(/\s*→\s*$/, ""))}<br>${blankHtml(t.id, i, ans[i], "full", "", chk?.perItem?.[i], it.ans)}</div>`).join("")}
        </div>
      `);
    };

    R.ub_3d = (t) => {
      const ans = getTaskAnswerMap(t.id);
      const chk = kit.state.checked[t.id];
      return wrapEx(t.id, "", `
        <div class="kp-head"><span class="kp-num-sub">d</span><span class="kp-instr">Viele Fragen. Antworten Sie mit <em>Ja, wenn …</em></span></div>
        <div style="display:flex;gap:14px;align-items:flex-start;">
          <div style="flex:1;font-size:11.6px;line-height:1.55;">
            <div style="margin-bottom:6px;">
              1. Lernen wir morgen Nachmittag zusammen? (nicht arbeiten müssen)<br>
              <span class="kp-blue-ink">Ja, wenn ich nicht arbeiten muss.</span>
            </div>
            ${t.items.map((it, i) => `<div style="margin-bottom:7px;">${escapeHtml(it.pre.replace(/\s*→\s*$/, ""))}<br>${blankHtml(t.id, i, ans[i], "full", "", chk?.perItem?.[i], it.ans)}</div>`).join("")}
          </div>
          <img loading="lazy" decoding="async" class="zoomable-img" src="assets/kap4_v2/ub_3d_roller.webp" alt="Gespräch auf der Straße" style="width:175px;object-fit:contain;flex-shrink:0;cursor:zoom-in;" />
        </div>
      `);
    };

    R.ub_3e = (t) => {
      const ans = getTaskAnswerMap(t.id);
      const chk = kit.state.checked[t.id];
      const starters = ["Ich", "Wenn", "Wenn"];
      const prompts = ["2. joggen gehen – das Wetter schön sein", "3. es regnet oder schneit – ins Fitness-Studio gehen", "4. Sport machen – gute Laune haben"];
      return wrapEx(t.id, "", `
        <div class="kp-head"><span class="kp-num-sub">e</span><span class="kp-instr">Schreiben Sie Sätze mit <em>wenn</em>.</span></div>
        <div style="font-size:11.6px;line-height:1.55;">
          <div style="margin-bottom:6px;">1. Zeit haben – Sport machen<br><span class="kp-blue-ink">Wenn ich Zeit habe, mache ich Sport.</span></div>
          ${t.items.map((it, i) => `<div style="margin-bottom:7px;">${escapeHtml(prompts[i])}<br><span class="kp-blue-ink">${starters[i]}</span> ${blankHtml(t.id, i, ans[i], "lg", "", chk?.perItem?.[i], it.ans)}.</div>`).join("")}
        </div>
      `);
    };

    R.ub_3f = (t) => {
      const ans = getTaskAnswerMap(t.id);
      const chk = kit.state.checked[t.id];
      return wrapEx(t.id, "", `
        <div class="kp-head"><span class="kp-num-sub">f</span><span class="kp-instr"><em>weil, dass</em> oder <em>wenn</em>? Ergänzen Sie.</span></div>
        <div style="display:flex;gap:14px;align-items:flex-start;margin-top:4px;">
          <div style="flex:1;font-size:11.6px;line-height:1.8;">
            ${t.items.map((it, i) => `<div>${escapeHtml(it.pre)}${blankHtml(t.id, i, ans[i], "sm", "", chk?.perItem?.[i], it.ans)}${escapeHtml(it.post)}</div>`).join("")}
          </div>
          <img loading="lazy" decoding="async" class="zoomable-img" src="assets/kap4_v2/ub_3f_felix.webp" alt="Felix Emotionen" style="width:185px;object-fit:contain;flex-shrink:0;cursor:zoom-in;" />
        </div>
      `);
    };

    R.ub_3g = (t) => wrapEx(t.id, "", `
      <div class="kp-head"><span class="kp-num-sub">g</span><span class="kp-instr">Schreiben Sie die Sätze zu Ende.</span></div>
      ${writingPadHtml(t.id, 3, t.promptText)}
    `);

    R.ub_4a = (t) => {
      const ans = getTaskAnswerMap(t.id);
      const chk = kit.state.checked[t.id];
      return wrapEx(t.id, "", `
        <div class="kp-head"><span class="kp-num-main">4</span><span class="kp-num-sub">a</span><span class="kp-instr">Was passt wo? Lesen Sie die Mails und ergänzen Sie.</span></div>
        ${wordBankHtml(t.id, t.wordBank)}
        <div class="kp-win" style="font-size:11.4px;line-height:1.7;">
          <span class="kp-win-x">×</span>
          Liebe Nelli,<br>
          (1) ${blankHtml(t.id, 0, ans[0], "md", "", chk?.perItem?.[0], t.items[0].ans)} für die Einladung zu deinem Geburtstag. Leider kann ich nicht kommen, weil ich an diesem Wochenende arbeiten muss. 😢<br>
          (2) ${blankHtml(t.id, 1, ans[1], "md", "", chk?.perItem?.[1], t.items[1].ans)} zu deinem Geburtstag und (3) ${blankHtml(t.id, 2, ans[2], "md", "", chk?.perItem?.[2], t.items[2].ans)}.<br>
          Bis bald!<br>Henry
        </div>
        <div class="kp-win" style="font-size:11.4px;line-height:1.7;margin-top:8px;">
          <span class="kp-win-x">×</span>
          Liebe Julia, lieber Marcel,<br>
          wir (4) ${blankHtml(t.id, 3, ans[3], "md", "", chk?.perItem?.[3], t.items[3].ans)} euch herzlich zu eurer (5) ${blankHtml(t.id, 4, ans[4], "md", "", chk?.perItem?.[4], t.items[4].ans)}!<br>
          (6) ${blankHtml(t.id, 5, ans[5], "md", "", chk?.perItem?.[5], t.items[5].ans)} wünschen wir euch viel Glück.<br>
          Herzliche Grüße<br>Linus und Lars
        </div>
      `);
    };

    // --- ÜB S. 50–51 ---
    R.ub_4b = (t) => {
      const ans = getTaskAnswerMap(t.id);
      const chk = kit.state.checked[t.id];
      const names = ["1. Ron", "2. Anja", "3. Emma", "4. Tom"];
      return wrapEx(t.id, audioTriggerHtml(["ub_1_31", "ub_1_32", "ub_1_33", "ub_1_34"], "1.31–34"), `
        <div class="kp-head"><span class="kp-num-sub">b</span><span class="kp-instr">Lesen Sie Monas Nachricht und hören Sie die Mitteilungen auf der Mailbox. Notieren Sie die wichtigsten Informationen in Stichworten.</span></div>
        <div style="display:grid;grid-template-columns:1.1fr 1fr;gap:12px;margin-top:4px;">
          <div style="border:1px solid #94a3b8;border-radius:10px;padding:8px 10px;font-size:11.2px;line-height:1.45;background:#fff;">
            Liebe Freunde,<br>ich werde 25 und das möchte ich mit euch feiern!<br>
            Wann: Samstag, 11. 08., 20 Uhr<br>Wo: Café Schnitt<br>Geht das bei euch? Meldet euch bitte bis 5. August 🎉
          </div>
          <div style="display:flex;flex-direction:column;gap:5px;font-size:11px;">
            ${t.items.map((it, i) => {
              const res = chk?.perItem?.[i];
              return `<div>
                <span class="kp-blue-ink" style="font-size:11.2px;">${names[i]}:</span>
                <div style="display:flex;flex-direction:column;gap:2px;margin-top:1px;">
                  ${it.opts.map(o => {
                    const sel = ans[i] === o;
                    const cls = res ? (o === it.ans ? "is-right" : (sel ? "is-wrong" : "")) : (sel ? "selected" : "");
                    return `<button type="button" class="kp-choice-chip ${cls}" style="font-size:10.3px;padding:2px 6px;" data-choice-task="${t.id}" data-item-idx="${i}" data-choice-val="${escapeHtml(o)}">${escapeHtml(o)}</button>`;
                  }).join("")}
                </div>
              </div>`;
            }).join("")}
          </div>
        </div>
      `);
    };

    R.ub_4c = (t) => wrapEx(t.id, `<span class="kp-static-ico">${ico("pen", 14)}</span>`, `
      <div class="kp-head"><span class="kp-num-sub">c</span><span class="kp-instr">Schreiben Sie Mona eine Nachricht. Bedanken Sie sich für die Einladung und schreiben Sie, dass Sie kommen können.</span></div>
      ${writingPadHtml(t.id, 2, t.promptText)}
    `);

    R.ub_5 = (t) => {
      const ans = getTaskAnswerMap(t.id);
      const chk = kit.state.checked[t.id];
      const ads = [
        { k: "A", title: "Feiern und essen – mal anders!", color: "#6b9916", txt: "Machen Sie mit uns eine Stadtführung und genießen Sie Spezialitäten in vier Restaurants. Beginn immer freitags um 18:00 Uhr.", url: "Stadt-baer.de" },
        { k: "C", title: "Stadtteilzentrum CORI", color: "#579ba6", txt: "<strong>Sie brauchen einen Partyraum, aber er soll nicht so teuer sein?</strong> <em>Da haben wir was für Sie: Mieten Sie unseren Partyraum mit Küche. Sie holen den Schlüssel ab, bereiten alles vor und putzen nach der Party die Räume.</em>", url: "www.c-o-r-i.de" },
        { k: "B", title: "Kochschule Nasch", color: "#d86a1f", txt: "<strong>Firmenfeiern, Feste und Events?</strong> Bei uns sind Sie richtig. Wir bieten nicht nur Kochkurse. Bei uns können Sie auch feiern und wir kochen für Sie. Neugierig?", url: "Koch-Nasch.com" },
        { k: "D", title: "Genießen – Reden – Feiern", color: "#6b9916", txt: "Unser Café ist klein, aber fein. Wir backen selbst und mit Liebe. Gerne bedienen wir Sie und Ihre Gäste auch in unserem Garten.", url: "www.gabis-gartencafe.de" }
      ];
      return `
        <div class="kp-sec-title" style="margin-top:6px;">Die Geburtstagsparty</div>
        ${wrapEx(t.id, `<span class="kp-static-ico">→•←</span>`, `
          <div class="kp-head"><span class="kp-num-main">5</span><span class="kp-instr">Wählen Sie.</span></div>
          <div style="display:grid;grid-template-columns:1fr 1fr;gap:14px;font-size:11.2px;font-weight:700;margin-bottom:6px;">
            <div>A Lesen Sie die Beschreibungen und markieren Sie: Was ist wichtig für die Person? Welche Anzeige passt für wen?</div>
            <div>B Lesen Sie die Beschreibungen und die Anzeigen. Welche Anzeige passt für wen? Eine Anzeige bleibt übrig.</div>
          </div>
          <div style="font-size:11.4px;line-height:1.45;">
            ${t.items.map((it, i) => `
              <div style="display:flex;justify-content:space-between;align-items:center;gap:10px;margin-bottom:5px;">
                <span>${escapeHtml(it.q)}</span>
                <span style="flex-shrink:0;">${selectBlankHtml(t.id, i, ["A","B","C","D"], ans[i], chk?.perItem?.[i], it.ans)}</span>
              </div>`).join("")}
          </div>
          <div style="display:grid;grid-template-columns:1fr 1fr;gap:10px;margin-top:8px;">
            ${ads.map(a => `
              <div style="border:1px solid #94a3b8;padding:8px 10px;background:#fff;font-size:11px;line-height:1.38;">
                <div style="font-weight:700;color:#475569;margin-bottom:2px;">${a.k}</div>
                <div style="font-size:13.5px;font-weight:800;color:${a.color};margin-bottom:4px;">${a.title}</div>
                <div style="margin-bottom:5px;">${a.txt}</div>
                <div style="text-decoration:underline;color:#334155;">${a.url}</div>
              </div>`).join("")}
          </div>
        `)}
      `;
    };

    R.ub_6a = (t) => {
      const ans = getTaskAnswerMap(t.id);
      const chk = kit.state.checked[t.id];
      return wrapEx(t.id, "", `
        <div style="display:grid;grid-template-columns:1.5fr 0.72fr;gap:12px;align-items:start;">
          <div>
            <div class="kp-head"><span class="kp-num-main">6</span><span class="kp-num-sub">a</span><span class="kp-instr">Welche Satzteile gehören zusammen? Verbinden Sie.</span></div>
            <div style="display:grid;grid-template-columns:1fr 1fr;gap:10px;font-size:11.3px;margin-top:4px;">
              <div>${t.items.map((it, i) => `<div style="margin-bottom:4px;">${escapeHtml(it.q)} ${selectBlankHtml(t.id, i, ["A","B","C","D","E","F"], ans[i], chk?.perItem?.[i], it.ans)}</div>`).join("")}</div>
              <div>${t.rightCol.map(r => `<div style="margin-bottom:4px;"><strong>${escapeHtml(r.k)}</strong> ${escapeHtml(r.txt)}</div>`).join("")}</div>
            </div>
          </div>
          <div class="kp-tip-box" style="margin-top:10px;font-size:10.8px;">
            <span class="kp-dark-badge">!</span>
            <strong style="color:var(--klett-green-deep);">Verben mit Reflexivpronomen</strong><br>
            Reflexivpronomen und Personalpronomen im Akkusativ sind gleich.<br>
            <em>Du freust <strong>dich</strong>. – Ich sehe <strong>dich</strong>.</em><br>
            <strong>!</strong> <em>er/es/sie</em> und <em>sie/Sie</em><br>
            <em>Er freut <strong>sich</strong>. – Ich sehe <strong>ihn</strong>.</em><br>
            <em>Sie freuen <strong>sich</strong>. – Ich sehe <strong>sie/Sie</strong>.</em>
          </div>
        </div>
      `);
    };

    R.ub_6b = (t) => {
      const ans = getTaskAnswerMap(t.id);
      const chk = kit.state.checked[t.id];
      const lines = t.dialogueCols[0].lines;
      return wrapEx(t.id, "", `
        <div class="kp-head"><span class="kp-num-sub">b</span><span class="kp-instr">Ergänzen Sie die Reflexivpronomen.</span></div>
        <div style="display:grid;grid-template-columns:1.35fr 0.75fr;gap:10px;align-items:center;margin-top:4px;">
          <div style="font-size:11.4px;line-height:1.58;">
            ${lines.map(l => {
              const html = l.parts.map(p => typeof p === "string" ? escapeHtml(p) : `${p.num} ${blankHtml(t.id, p.blank, ans[p.blank], "sm", "", chk?.perItem?.[p.blank], t.items[p.blank].ans)}`).join("");
              return `<div style="margin-bottom:2px;"><strong>${escapeHtml(l.sp)}</strong> ${html}</div>`;
            }).join("")}
          </div>
          <img loading="lazy" decoding="async" class="zoomable-img" src="assets/kap4_v2/ub_6b_friends.webp" alt="Freunde auf dem Sofa" style="width:100%;height:168px;object-fit:cover;cursor:zoom-in;" />
        </div>
      `);
    };

    R.ub_6c = (t) => {
      const ans = getTaskAnswerMap(t.id);
      const chk = kit.state.checked[t.id];
      let bIdx = 0;
      const flowHtml = t.flowParts.map(p => {
        if (typeof p === "string") return escapeHtml(p).replace(/\n/g, "<br>");
        const i = bIdx++;
        return blankHtml(t.id, i, ans[i], "sm", "", chk?.perItem?.[i], t.items[i].ans);
      }).join("");
      return wrapEx(t.id, "", `
        <div class="kp-head"><span class="kp-num-sub">c</span><span class="kp-instr">Ergänzen Sie die Verben und Reflexivpronomen im Präsens und Perfekt.</span></div>
        ${wordBankHtml(t.id, t.wordBank, ["sich erinnern"])}
        <div class="kp-win" style="font-size:11.4px;line-height:1.78;">
          <span class="kp-win-x">×</span>
          ${flowHtml.replace("(1) erinnerst du", '(1) <span class="kp-blue-ink">erinnerst</span> du')}
        </div>
      `);
    };

    // --- ÜB S. 52–53 ---
    R.ub_7 = (t) => wrapEx(t.id, `<span class="kp-static-ico">${ico("pen", 14)}</span>`, `
      <div class="kp-head"><span class="kp-num-main">7</span><span class="kp-instr">Nelli und Thilo lernen sich auf einer Party kennen. Schreiben Sie eine Geschichte. Verwenden Sie mindestens fünf Ausdrücke.</span></div>
      <div style="font-size:11.3px;color:#334155;margin:3px 0 5px;">nett finden | sich entschuldigen | ins Kino gehen | sich streiten | sich nicht mehr ärgern | einen Ausflug machen | sich oft treffen | sich unterhalten | …</div>
      <div class="kp-blue-ink" style="margin-bottom:3px;">Nelli und Thilo haben sich auf einer Party kennengelernt. Sie haben sich sehr gut unterhalten und …</div>
      ${writingPadHtml(t.id, 2, t.promptText)}
    `);

    R.ub_8a = (t) => {
      const ans = getTaskAnswerMap(t.id);
      const chk = kit.state.checked[t.id];
      const letters = ["a", "b", "c"];
      return wrapEx(t.id, "", `
        <div class="kp-head"><span class="kp-num-main">8</span><span class="kp-num-sub">a</span><span class="kp-instr">Ein Freund / Eine Freundin erzählt. Lesen Sie. Welche Reaktion passt? Kreuzen Sie an.</span></div>
        <div style="display:grid;grid-template-columns:repeat(3,1fr);gap:10px;margin-top:4px;">
          ${t.items.map((it, i) => {
            const res = chk?.perItem?.[i];
            return `<div>
              <div class="kp-speech" style="display:block;font-size:10.9px;margin-bottom:10px;">${escapeHtml(it.q)}</div>
              <div style="display:flex;flex-direction:column;gap:3px;font-size:11px;">
                ${it.opts.map((o, oi) => {
                  const sel = ans[i] === o;
                  const cls = res ? (o === it.ans ? "is-right" : (sel ? "is-wrong" : "")) : (sel ? "selected" : "");
                  return `<div style="display:flex;align-items:center;gap:5px;">
                    <button type="button" class="kp-sq ${cls}" data-choice-task="${t.id}" data-item-idx="${i}" data-choice-val="${escapeHtml(o)}">${letters[oi]}</button>
                    <span>${escapeHtml(o.replace(/^[abc]\s+/, ""))}</span>
                  </div>`;
                }).join("")}
              </div>
            </div>`;
          }).join("")}
        </div>
      `);
    };

    R.ub_8b = (t) => wrapEx(t.id, audioTriggerHtml(["ub_1_35"], "1.35"), `
      <div class="kp-head"><span class="kp-num-sub">b</span><span class="kp-instr">Hören Sie jetzt und reagieren Sie.</span></div>
      ${writingPadHtml(t.id, 1, t.promptText)}
    `);

    R.ub_8c = (t) => {
      const ans = getTaskAnswerMap(t.id);
      const chk = kit.state.checked[t.id];
      return wrapEx(t.id, "", `
        <div class="kp-head"><span class="kp-num-sub">c</span><span class="kp-instr">Ordnen Sie die Gespräche.</span></div>
        <div style="display:grid;grid-template-columns:1fr 1fr;gap:14px;font-size:11.2px;margin-top:4px;">
          ${t.colsData.map(col => `
            <div>
              <div style="font-weight:800;margin-bottom:4px;">${escapeHtml(col.heading)}</div>
              ${col.lines.map(l => {
                const numPart = l.fixedNum
                  ? `<span class="kp-blue-ink" style="display:inline-block;width:28px;text-align:center;border-bottom:1.4px solid #64748b;">${escapeHtml(l.fixedNum)}</span>`
                  : selectBlankHtml(t.id, l.itemIdx, ["2","3","4","5"], ans[l.itemIdx], chk?.perItem?.[l.itemIdx], t.items[l.itemIdx].ans);
                return `<div style="display:flex;gap:6px;align-items:flex-start;margin-bottom:4px;">${numPart}<span>${escapeHtml(l.sp)} ${escapeHtml(l.txt)}</span></div>`;
              }).join("")}
            </div>`).join("")}
        </div>
      `);
    };

    R.ub_9a = (t) => {
      const ans = getTaskAnswerMap(t.id);
      const chk = kit.state.checked[t.id];
      const emos = ["fröhlich", "traurig", "ärgerlich", "gestresst"];
      return wrapEx(t.id, audioTriggerHtml(["ub_1_36"], "1.36"), `
        <div class="kp-head"><span class="kp-num-main">9</span><span class="kp-num-sub">a</span><span class="kp-instr">Wie klingen die Sätze? Hören Sie und notieren Sie.</span></div>
        <div style="display:grid;grid-template-columns:repeat(4,1fr);gap:4px 8px;font-size:11.1px;margin:4px 0 6px;">
          ${t.rows.map((r, i) => `
            <div style="background:#f8fafc;border:1px solid #e2e8f0;border-radius:4px;padding:3px 5px;">
              <div>${escapeHtml(r.label)}</div>
              <div style="margin-top:2px;">${selectBlankHtml(t.id, i, emos, ans[i], chk?.perItem?.[i], r.ans)}</div>
            </div>`).join("")}
        </div>
      `);
    };

    R.ub_9b = (t) => wrapEx(t.id, audioTriggerHtml(["ub_1_37"], "1.37"), `
      <div class="kp-head"><span class="kp-num-sub">b</span><span class="kp-instr">Hören Sie noch einmal und sprechen Sie nach.</span></div>
      <div class="kp-head" style="margin-top:4px;"><span class="kp-num-sub">c</span><span class="kp-instr">Arbeiten Sie zu zweit. Sprechen Sie die Sätze fröhlich, traurig, ärgerlich oder gestresst. Der/Die andere sagt, was passt.</span></div>
      <div style="display:grid;grid-template-columns:repeat(3,1fr);gap:2px 12px;font-size:11.1px;margin:4px 0;">
        <div>1. Morgen ist die Party von Ben.</div><div>3. Ich habe keine Zeit.</div><div>5. Das ist aber schön.</div>
        <div>2. Per hatte echt Glück.</div><div>4. Das ist ja interessant.</div><div>6. Carmen freut sich sehr.</div>
      </div>
      ${writingPadHtml(t.id, 1, t.promptText)}
    `);

    R.ub_10a = (t) => {
      const ans = getTaskAnswerMap(t.id);
      const chk = kit.state.checked[t.id];
      const res = chk?.perItem?.[0];
      return `
        <div class="kp-sec-title" style="margin-bottom:4px;">Ein Fest im Süden</div>
        ${wrapEx(t.id, audioTriggerHtml(["ub_1_38"], "1.38"), `
          <div class="kp-head"><span class="kp-num-main">10</span><span class="kp-num-sub">a</span><span class="kp-instr">Lesen und hören Sie. Was feiert man hier? Warum?</span></div>
          <div class="kp-win" style="padding:10px 14px;">
            <span class="kp-win-x">×</span>
            <div style="font-size:20px;color:#2c5282;font-weight:400;margin-bottom:6px;">Auf zum Almabtrieb – Besuchen Sie uns im Herbst!</div>
            <div style="display:grid;grid-template-columns:1fr 1fr;gap:12px;font-size:11.2px;line-height:1.4;margin-bottom:6px;">
              <div><em>„Almabtrieb“, „Viehscheid“ oder „Alpabzug“</em> – egal, wie man es nennt, es ist ein Erlebnis:<br>Im Sommer sind die Kühe in den Bergen auf der Alm. Im Herbst kommen sie wieder zurück ins Dorf.</div>
              <div>Begrüßen Sie mit uns die Kühe, wenn sie von der Alm zurückkommen. Wenn der Sommer in den Bergen gut war, tragen die Kühe Blumen und Glocken. Das ist jedes Jahr im September ein Fest!</div>
            </div>
            <img loading="lazy" decoding="async" class="zoomable-img" src="assets/kap4_v2/ub_10a_almabtrieb.webp" alt="Almabtrieb Collage" style="width:100%;height:auto;display:block;cursor:zoom-in;" />
            <div style="display:grid;grid-template-columns:1fr 1fr;gap:12px;margin-top:4px;font-size:12px;">
              <div style="color:#2c5282;font-size:15px;">Wir freuen uns auf Ihren Besuch!</div>
              <div>Hören Sie <button type="button" style="border:none;background:none;padding:0;color:#2563eb;text-decoration:underline;font-weight:700;" data-play-tracks="ub_1_38">hier</button> mehr zum Thema.</div>
            </div>
          </div>
          <div style="display:flex;flex-direction:column;gap:3px;margin-top:6px;">
            ${t.items[0].opts.map(o => {
              const sel = ans[0] === o;
              const cls = res ? (o === t.items[0].ans ? "is-right" : (sel ? "is-wrong" : "")) : (sel ? "selected" : "");
              return `<button type="button" class="kp-choice-chip ${cls}" data-choice-task="${t.id}" data-item-idx="0" data-choice-val="${escapeHtml(o)}">${escapeHtml(o)}</button>`;
            }).join("")}
          </div>
        `)}
      `;
    };

    R.ub_10b = (t) => {
      const ans = getTaskAnswerMap(t.id);
      const chk = kit.state.checked[t.id];
      let bIdx = 0;
      const flowHtml = t.flowParts.map(p => {
        if (typeof p === "string") return escapeHtml(p).replace(/\n/g, "<br>");
        const i = bIdx++;
        return blankHtml(t.id, i, ans[i], "md", "", chk?.perItem?.[i], t.items[i].ans);
      }).join("");
      return wrapEx(t.id, "", `
        <div class="kp-head"><span class="kp-num-sub">b</span><span class="kp-instr">Ergänzen Sie den Text.</span></div>
        ${wordBankHtml(t.id, t.wordBank)}
        <div style="font-size:11.6px;line-height:1.8;">${flowHtml}</div>
      `);
    };

    // --- ÜB S. 54 ---
    R.ub_11 = (t) => {
      const ans = getTaskAnswerMap(t.id);
      const chk = kit.state.checked[t.id];
      const opts = ["A","B","C","D","E","F","G","H"];
      return `
        <div class="kp-sec-title" style="margin-bottom:4px;">Hier fühle ich mich wohl</div>
        ${wrapEx(t.id, "", `
          <div class="kp-head"><span class="kp-num-main">11</span><span class="kp-instr">Lesen Sie die Blogeinträge im Kursbuch, Aufgabe 11a noch einmal. Ordnen Sie zu.</span></div>
          <div style="display:flex;justify-content:space-around;margin:8px 0 12px;">
            <img loading="lazy" decoding="async" class="zoomable-img" src="assets/kap4_v2/kb_11a_paula.webp" alt="Paula" style="width:142px;height:142px;border-radius:50%;object-fit:cover;cursor:zoom-in;" />
            <img loading="lazy" decoding="async" class="zoomable-img" src="assets/kap4_v2/kb_11a_chandan.webp" alt="Chandan" style="width:142px;height:142px;border-radius:50%;object-fit:cover;cursor:zoom-in;" />
          </div>
          <div style="display:grid;grid-template-columns:1fr 1fr;gap:12px;font-size:11.4px;line-height:1.55;">
            <div>
              <div>1. Paula ist Deutschlehrerin und freut sich, <span class="kp-blue-ink" style="border-bottom:1.4px solid #64748b;padding:0 6px;">D</span></div>
              ${t.items.map((it, i) => `<div>${escapeHtml(it.q)} ${selectBlankHtml(t.id, i, opts, ans[i], chk?.perItem?.[i], it.ans)}</div>`).join("")}
            </div>
            <div>${t.rightCol.map(r => `<div><strong>${escapeHtml(r.k)}</strong> ${escapeHtml(r.txt)}</div>`).join("")}</div>
          </div>
        `)}
      `;
    };

    R.ub_12a = (t) => {
      const ans = getTaskAnswerMap(t.id);
      const chk = kit.state.checked[t.id];
      const row = (i) => {
        const it = t.items[i];
        return `<div>${escapeHtml(it.pre)}${blankHtml(t.id, i, ans[i], "md", "", chk?.perItem?.[i], it.ans)}</div>`;
      };
      return wrapEx(t.id, `<span class="kp-static-ico">${ico("book", 14)}</span>`, `
        <div style="display:grid;grid-template-columns:1.4fr 0.72fr;gap:12px;align-items:start;">
          <div>
            <div class="kp-head"><span class="kp-num-main">12</span><span class="kp-num-sub">a</span><span class="kp-instr">Wie heißt das Gegenteil? Notieren Sie.</span></div>
            ${wordBankHtml(t.id, t.wordBank)}
          </div>
          <div class="kp-tip-box" style="margin-top:8px;font-size:10.9px;">
            <span class="kp-dark-badge">!</span>
            Das Präfix <strong><em>un-</em></strong> drückt das Gegenteil aus.<br>
            <em>höflich ↔ <strong>un</strong>höflich</em>
          </div>
        </div>
        <div style="display:grid;grid-template-columns:1fr 1fr;gap:4px 16px;font-size:11.6px;line-height:1.7;">
          <div>${[0,1,2,3,4,5].map(row).join("")}</div>
          <div>${[6,7,8,9].map(row).join("")}</div>
        </div>
      `);
    };

    R.ub_12b = (t) => {
      const ans = getTaskAnswerMap(t.id);
      const chk = kit.state.checked[t.id];
      return wrapEx(t.id, "", `
        <div class="kp-head"><span class="kp-num-sub">b</span><span class="kp-instr">An einem anderen Ort / In einem anderen Land. Ergänzen Sie.</span></div>
        ${wordBankHtml(t.id, t.wordBank)}
        <div style="font-size:11.6px;line-height:1.75;">
          ${t.items.map((it, i) => `<div>${escapeHtml(it.pre)}${blankHtml(t.id, i, ans[i], "md", "", chk?.perItem?.[i], it.ans)}${escapeHtml(it.post)}</div>`).join("")}
        </div>
      `);
    };

    // --- ÜB S. 55 (Rückblick) ---
    function canDoStripHtml(id, iconName, text, kbRef, ubRef) {
      const cur = kit.state.canDo[id] ?? -1;
      return `
        <div style="background:#ffffff;padding:5px 12px;margin:6px 0 10px;display:grid;grid-template-columns:36px 1fr 104px 42px 42px;align-items:center;gap:6px;font-size:11.3px;">
          <span style="color:#64748b;">${ico(iconName, 14)}</span>
          <span>${escapeHtml(text)}</span>
          <div style="display:flex;gap:5px;justify-content:center;">
            ${[0,1,2,3].map(lv => `<button type="button" style="border:none;background:none;padding:0;display:flex;flex-direction:column;align-items:center;gap:1px;" data-cando-id="${escapeHtml(id)}" data-cando-lv="${lv}">
              ${smileySvg(lv, cur === lv)}
              <span class="kp-sq ${cur === lv ? "selected" : ""}" style="width:12px;height:12px;font-size:9px;">${cur === lv ? "✓" : ""}</span>
            </button>`).join("")}
          </div>
          <span style="font-size:10.5px;color:#475569;">${escapeHtml(kbRef)}</span>
          <span style="font-size:10.5px;color:#475569;">${escapeHtml(ubRef)}</span>
        </div>`;
    }

    R.ub_r1 = (t, ctx) => `
      ${wrapEx(t.id, "", `
        <div class="kp-head"><span class="kp-num-main">R1</span><span class="kp-instr">Ergänzen Sie die Sätze.</span></div>
        <div style="display:grid;grid-template-columns:1fr 1fr;gap:2px 16px;font-size:11.4px;margin-bottom:4px;">
          <div>1. Ich finde es nicht gut, wenn …</div><div>4. Wenn ich …, habe ich Angst.</div>
          <div>2. Ich bin glücklich, wenn …</div><div>5. Wenn ich …, entspanne ich mich.</div>
          <div>3. Ich bin traurig, wenn …</div><div>6. Wenn …, freue ich mich sehr.</div>
        </div>
        ${writingPadHtml(t.id, 2, t.promptText)}
      `)}
      ${ctx.mode === "book" ? `<div style="display:grid;grid-template-columns:1fr 42px 42px;font-size:10.5px;font-weight:700;padding:0 12px;margin-bottom:-4px;"><span></span><span>KB</span><span>ÜB</span></div>${canDoStripHtml("r1_c", "pen", "Ich kann Emotionen beschreiben.", "3", "3a, b, g")}` : ""}
    `;

    R.ub_r2 = (t, ctx) => {
      const flipped = !kit.ui.r2Flipped;
      return `
        ${wrapEx(t.id, "", `
          <div style="display:flex;justify-content:space-between;align-items:center;">
            <div class="kp-head"><span class="kp-num-main">R2</span><span class="kp-instr">Sprechen Sie zu zweit.</span></div>
            <button type="button" class="kp-flip-btn" data-toggle-flip="r2">${ico("rotate", 11)} ${flipped ? "Karte B drehen" : "Original (180°)"}</button>
          </div>
          <div style="display:grid;grid-template-columns:1fr 1fr;gap:10px;margin-top:4px;font-size:11px;">
            <div style="border:1.2px solid #82b523;background:#fff;padding:7px 9px;">
              <strong style="color:#4f7b13;">A</strong><br>
              Ihr Partner / Ihre Partnerin erzählt. Reagieren Sie passend zu jeder Information.<br>
              Erzählen Sie Ihrem Partner / Ihrer Partnerin: eine Einladung zu einer Party bekommen / an dem Tag lange arbeiten / nach der Arbeit zur Party fahren / nichts mehr zum Essen da sein
            </div>
            <div class="kp-upside-body ${flipped ? "is-flipped" : ""}" style="border:1.2px solid #82b523;background:#fff;padding:7px 9px;">
              <strong style="color:#4f7b13;">B</strong><br>
              Erzählen Sie Ihrem Partner / Ihrer Partnerin: eine Reise nach Basel machen / das Wetter schlecht sein / einen Schulfreund nach zehn Jahren wiedersehen / das Handy verlieren<br>
              Ihr Partner / Ihre Partnerin erzählt. Reagieren Sie passend zu jeder Information.
            </div>
          </div>
          ${writingPadHtml(t.id, 2, t.promptText)}
        `)}
        ${ctx.mode === "book" ? canDoStripHtml("r2_c", "chat", "Ich kann Freude oder Bedauern ausdrücken.", "8b–c", "8a–b") : ""}
      `;
    };

    R.ub_r3 = (t, ctx) => {
      const ans = getTaskAnswerMap(t.id);
      const chk = kit.state.checked[t.id];
      const row = (i, q) => `<div style="margin-bottom:4px;">${escapeHtml(q)} ${blankHtml(t.id, i, ans[i], "md", "", chk?.perItem?.[i], t.items[i].ans)}</div>`;
      return `
        ${wrapEx(t.id, audioTriggerHtml(["ub_1_39", "ub_1_40"], "1.39–40"), `
          <div class="kp-head"><span class="kp-num-main">R3</span><span class="kp-instr">Hören Sie die Veranstaltungstipps und ergänzen Sie die Informationen.</span></div>
          <div style="display:grid;grid-template-columns:1fr 1fr;gap:10px;margin-top:4px;font-size:11.2px;">
            <div style="border:1.2px solid #94a3b8;background:#fff;padding:7px 9px;">
              <div class="kp-blue-ink" style="font-weight:700;margin-bottom:4px;">1. Altstadtfest</div>
              ${row(0, "Wann ist das Fest?")}
              ${row(1, "Was gibt es?")}
              ${row(2, "Welche Straßenbahn fährt hin?")}
            </div>
            <div style="border:1.2px solid #94a3b8;background:#fff;padding:7px 9px;">
              <div class="kp-blue-ink" style="font-weight:700;margin-bottom:4px;">2. Chiemsee-Festival</div>
              ${row(3, "Wie viele Bands spielen?")}
              ${row(4, "Was kostet eine Karte?")}
              ${row(5, "Um wie viel Uhr fängt es an?")}
            </div>
          </div>
        `)}
        ${ctx.mode === "book" ? canDoStripHtml("r3_c", "audio", "Ich kann Informationen über Veranstaltungen verstehen.", "10a–c", "10") : ""}
      `;
    };

    R.ub_lws1 = (t) => wrapEx(t.id, "", `
      <div style="font-weight:700;font-size:11.6px;margin-bottom:4px;">Notieren Sie positive und negative Gefühle.</div>
      <div style="display:grid;grid-template-columns:1fr 1fr;gap:14px;text-align:center;font-size:15px;margin-bottom:4px;"><div>😊</div><div>☹️</div></div>
      ${writingPadHtml(t.id, 2, t.promptText)}
    `);

    R.ub_lws2 = (t) => wrapEx(t.id, "", `
      <div style="font-weight:700;font-size:11.6px;margin-bottom:4px;">Reagieren Sie.</div>
      <div style="font-size:11.3px;line-height:1.5;margin-bottom:4px;">
        1. Sie bekommen eine Einladung zu einer Hochzeit.<br>
        2. Sie haben einen Freund / eine Freundin nicht angerufen.<br>
        3. Ein Wasserglas ist auf den Boden gefallen. Ihr Kollege / Ihre Kollegin entschuldigt sich.
      </div>
      ${writingPadHtml(t.id, 2, t.promptText)}
    `);

    // ---------------- Full Book Page Renderers (Chrome + Layout) ----------------
    function pageChromeTop(meta) {
      return `
        <div class="kp-topbar">
          <div class="kp-rule-teal"></div>
          <div class="kp-chap-tab">${escapeHtml(DATA.config.nr)}</div>
          <div class="kp-rule-green"></div>
          <div class="kp-topic-line">${escapeHtml(meta.topic || "")}</div>
        </div>`;
    }

    function pageChromeFooter(meta) {
      if (meta.side === "even") {
        return `<div class="kp-footer"><span class="kp-footer-num">${meta.page}</span><span class="kp-footer-word">${escapeHtml(meta.word)}</span></div>`;
      }
      return `<div class="kp-footer"><span class="kp-footer-word">${escapeHtml(meta.word)}</span><span class="kp-footer-num">${meta.page}</span></div>`;
    }

    function renderKbPageHtml(meta) {
      const p = meta.page;
      let body = "";
      let extraPageCls = "";

      if (p === 44) {
        extraPageCls = "is-cover-bg";
        body = `
          <div class="kp-cover-banner">
            <div class="kp-cover-goals">über Gefühle sprechen | Glückwünsche ausdrücken | sich bedanken | Freude oder Bedauern ausdrücken | über ein Ereignis / eine Veranstaltung sprechen | Blogs verstehen und schreiben</div>
            <h1 class="kp-cover-h1">Große und kleine Gefühle</h1>
          </div>
          <div style="display:grid;grid-template-columns:1.22fr 1fr;gap:8px;margin:8px -12px 10px;">
            <div class="kp-collage-tile" style="height:495px;">
              <img loading="lazy" decoding="async" class="zoomable-img" src="assets/kap4_v2/kb_1a_A.webp" alt="Foto A" style="object-position:top;" />
              ${wordStripHtml("A", ["die Ringe","das Fest","das Paar","das Brautkleid","glücklich","lieben"], "kb_1c")}
            </div>
            <div style="display:flex;flex-direction:column;gap:8px;">
              <div class="kp-collage-tile" style="height:244px;">
                <img loading="lazy" decoding="async" class="zoomable-img" src="assets/kap4_v2/kb_1a_B.webp" alt="Foto B" />
                ${wordStripHtml("B", ["die Firma","die Getränke","die Kollegen","das Gebäck","kennenlernen"], "kb_1c")}
              </div>
              <div class="kp-collage-tile" style="height:243px;">
                <img loading="lazy" decoding="async" class="zoomable-img" src="assets/kap4_v2/kb_1a_C.webp" alt="Foto C" style="object-position:top;" />
                ${wordStripHtml("C", ["die Schultüte","die Überraschung","der Schulranzen","aufgeregt sein","beginnen"], "kb_1c")}
              </div>
            </div>
          </div>
          ${R.kb_1a(DATA.tasksById.kb_1a, { mode: "book", pageNum: 44 })}
          ${R.kb_1b(DATA.tasksById.kb_1b, { mode: "book", pageNum: 44 })}
          ${R.kb_1c(DATA.tasksById.kb_1c, { mode: "book", pageNum: 44 })}
        `;
        return `<div class="bk-page is-even ${extraPageCls}" data-page-key="KB_${p}">${body}${pageChromeFooter(meta)}</div>`;
      }

      if (p === 45) {
        extraPageCls = "is-cover-bg";
        body = `
          <div class="kp-cover-right-top"></div>
          <div style="display:grid;grid-template-columns:1fr 118px;gap:0;margin:8px -32px 8px -12px;">
            <div class="kp-collage-tile" style="height:316px;">
              <img loading="lazy" decoding="async" class="zoomable-img" src="assets/kap4_v2/kb_1a_D.webp" alt="Foto D" />
              ${wordStripHtml("D", ["das Baby","die Babykleidung","süß","gratulieren","der Storch","schmücken"], "kb_1c")}
            </div>
            <div class="kp-cover-num-card" style="height:316px;">4</div>
          </div>
          <div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;margin:0 -12px 14px;">
            <div class="kp-collage-tile" style="height:245px;">
              <img loading="lazy" decoding="async" class="zoomable-img" src="assets/kap4_v2/kb_1a_E.webp" alt="Foto E" />
              ${wordStripHtml("E", ["die Medaille","die Siegerin","der Marathon","stolz sein","laufen","gewinnen"], "kb_1c")}
            </div>
            <div class="kp-collage-tile" style="height:245px;">
              <img loading="lazy" decoding="async" class="zoomable-img" src="assets/kap4_v2/kb_1a_F.webp" alt="Foto F" />
              ${wordStripHtml("F", ["das Auto","der Führerschein","nervös sein","die Prüfung bestehen"], "kb_1c")}
            </div>
          </div>
          ${R.kb_2(DATA.tasksById.kb_2, { mode: "book", pageNum: 45 })}
        `;
        return `<div class="bk-page is-odd ${extraPageCls}" data-page-key="KB_${p}">${body}${pageChromeFooter(meta)}</div>`;
      }

      if (p === 46) {
        body = `
          <div class="kp-sec-title" style="padding-left:48px;">Ich bin glücklich, wenn …</div>
          ${R.kb_3a(DATA.tasksById.kb_3a, { mode: "book", pageNum: 46 })}
          ${R.kb_3b(DATA.tasksById.kb_3b, { mode: "book", pageNum: 46 })}
          ${R.kb_3c(DATA.tasksById.kb_3c, { mode: "book", pageNum: 46 })}
          ${R.kb_3d(DATA.tasksById.kb_3d, { mode: "book", pageNum: 46 })}
        `;
      } else if (p === 47) {
        body = `
          ${R.kb_3e(DATA.tasksById.kb_3e, { mode: "book", pageNum: 47 })}
          ${R.kb_4a(DATA.tasksById.kb_4a, { mode: "book", pageNum: 47 })}
          ${R.kb_4b(DATA.tasksById.kb_4b, { mode: "book", pageNum: 47 })}
          ${R.kb_4c(DATA.tasksById.kb_4c, { mode: "book", pageNum: 47 })}
          ${R.kb_4d(DATA.tasksById.kb_4d, { mode: "book", pageNum: 47 })}
        `;
      } else if (p === 48) {
        body = `
          <div class="kp-sec-title" style="padding-left:48px;">Die Geburtstagsparty</div>
          ${R.kb_5a(DATA.tasksById.kb_5a, { mode: "book", pageNum: 48 })}
          ${R.kb_5b(DATA.tasksById.kb_5b, { mode: "book", pageNum: 48 })}
          ${R.kb_5c(DATA.tasksById.kb_5c, { mode: "book", pageNum: 48 })}
          ${R.kb_6a(DATA.tasksById.kb_6a, { mode: "book", pageNum: 48 })}
          ${R.kb_6b(DATA.tasksById.kb_6b, { mode: "book", pageNum: 48 })}
          ${R.kb_6c(DATA.tasksById.kb_6c, { mode: "book", pageNum: 48 })}
        `;
      } else if (p === 49) {
        body = `
          ${R.kb_7(DATA.tasksById.kb_7, { mode: "book", pageNum: 49 })}
          ${R.kb_8a(DATA.tasksById.kb_8a, { mode: "book", pageNum: 49 })}
          ${R.kb_8b(DATA.tasksById.kb_8b, { mode: "book", pageNum: 49 })}
          ${R.kb_8c(DATA.tasksById.kb_8c, { mode: "book", pageNum: 49 })}
          ${R.kb_9a(DATA.tasksById.kb_9a, { mode: "book", pageNum: 49 })}
          ${R.kb_9b(DATA.tasksById.kb_9b, { mode: "book", pageNum: 49 })}
          ${R.kb_9c(DATA.tasksById.kb_9c, { mode: "book", pageNum: 49 })}
        `;
      } else if (p === 50) {
        extraPageCls = "is-kk-bg";
        body = `
          <div class="kp-sec-title" style="padding-left:48px;">Ein Fest im Norden</div>
          ${R.kb_10a(DATA.tasksById.kb_10a, { mode: "book", pageNum: 50 })}
          ${R.kb_10b(DATA.tasksById.kb_10b, { mode: "book", pageNum: 50 })}
          ${R.kb_10c(DATA.tasksById.kb_10c, { mode: "book", pageNum: 50 })}
        `;
      } else if (p === 51) {
        extraPageCls = "is-kk-bg";
        body = `
          <div class="kp-sec-title" style="padding-left:48px;">Hier fühle ich mich wohl</div>
          ${R.kb_11a(DATA.tasksById.kb_11a, { mode: "book", pageNum: 51 })}
          ${R.kb_11b(DATA.tasksById.kb_11b, { mode: "book", pageNum: 51 })}
          ${R.kb_12(DATA.tasksById.kb_12, { mode: "book", pageNum: 51 })}
        `;
      } else if (p === 52) {
        body = `
          <div class="kp-filmstrip"></div>
          <div class="kp-sec-title" style="padding-left:48px;">Die Netzwerk-WG</div>
          ${R.kb_13a(DATA.tasksById.kb_13a, { mode: "book", pageNum: 52 })}
          ${R.kb_13b(DATA.tasksById.kb_13b, { mode: "book", pageNum: 52 })}
          ${R.kb_13c(DATA.tasksById.kb_13c, { mode: "book", pageNum: 52 })}
          ${R.kb_14a(DATA.tasksById.kb_14a, { mode: "book", pageNum: 52 })}
          ${R.kb_14b(DATA.tasksById.kb_14b, { mode: "book", pageNum: 52 })}
          ${R.kb_15a(DATA.tasksById.kb_15a, { mode: "book", pageNum: 52 })}
          ${R.kb_15b(DATA.tasksById.kb_15b, { mode: "book", pageNum: 52 })}
        `;
      } else if (p === 53) {
        extraPageCls = "is-kk-bg";
        const redeSp = (txt) => `<div style="cursor:pointer;padding:1px 0;" data-speak-text="${escapeHtml(txt)}" title="Klicken zum Anhören">${escapeHtml(txt)}</div>`;
        body = `
          <div style="background:#fff;padding:14px 18px;margin:10px 0 14px;box-shadow:0 1px 4px rgba(0,0,0,0.06);">
            <div style="color:var(--klett-green-deep);font-weight:700;font-size:11.8px;margin-bottom:3px;">über Gefühle sprechen</div>
            <div style="font-size:11.4px;line-height:1.45;margin-bottom:10px;">
              ${redeSp("Ich bin glücklich / unglücklich / nervös / traurig / genervt / sauer, wenn …")}
              ${redeSp("Wenn …, freue ich mich.")}
              ${redeSp("Wenn …, habe ich Angst.")}
            </div>
            <div style="display:grid;grid-template-columns:1fr 1fr;gap:16px;font-size:11.3px;line-height:1.42;margin-bottom:10px;">
              <div>
                <div style="color:var(--klett-green-deep);font-weight:700;margin-bottom:2px;">Glückwünsche aussprechen</div>
                ${redeSp("Viel Glück! / Alles Gute! / Alles Liebe!")}
                ${redeSp("Wir gratulieren dir/euch/Ihnen sehr herzlich zu …")}
                ${redeSp("Herzlichen Glückwunsch zur Hochzeit / zum Geburtstag / zu …")}
                ${redeSp("Wir wünschen euch für die Zukunft, dass …")}
              </div>
              <div>
                <div style="color:var(--klett-green-deep);font-weight:700;margin-bottom:2px;">sich bedanken</div>
                ${redeSp("Danke! / Danke sehr! / Danke schön für …!")}
                ${redeSp("Herzlichen Dank für die Glückwünsche und Geschenke zu unserer Hochzeit / zu meinem Geburtstag / zu …")}
                ${redeSp("Tausend Dank für die Einladung zu …")}
              </div>
            </div>
            <div style="display:grid;grid-template-columns:1fr 1.1fr 1fr;gap:12px;font-size:11.3px;line-height:1.42;margin-bottom:10px;">
              <div>
                <div style="color:var(--klett-green-deep);font-weight:700;margin-bottom:2px;">Freude ausdrücken</div>
                ${redeSp("Das gibt’s doch nicht!")}${redeSp("Ich freue mich auch!")}${redeSp("Das ist ja toll!")}${redeSp("Ich freue mich riesig.")}${redeSp("So ein Glück!")}
              </div>
              <div>
                <div style="color:var(--klett-green-deep);font-weight:700;margin-bottom:2px;">Bedauern ausdrücken</div>
                ${redeSp("Schade!")}${redeSp("Das tut mir (wirklich) leid.")}${redeSp("So ein Pech!")}${redeSp("Entschuldige, das darf doch nicht wahr sein!")}
              </div>
              <div>
                <div style="color:var(--klett-green-deep);font-weight:700;margin-bottom:2px;">beruhigen</div>
                ${redeSp("Das macht (doch) nichts.")}${redeSp("Keine Sorge. Es geht schon wieder.")}${redeSp("Hauptsache, wir feiern jetzt.")}${redeSp("Es ist alles okay.")}
              </div>
            </div>
            <div style="color:var(--klett-green-deep);font-weight:700;font-size:11.5px;margin-bottom:3px;">über ein Ereignis / eine Veranstaltung sprechen</div>
            <div style="display:grid;grid-template-columns:1fr 1fr;gap:14px;font-size:11.2px;line-height:1.42;">
              <div>
                ${redeSp("… ist bekannt für …")}${redeSp("… findet immer im Juni/Herbst/… statt.")}${redeSp("… Menschen besuchen die Veranstaltung.")}${redeSp("Man kann dort … sehen/machen/essen/hören/…")}${redeSp("Es gibt dort (immer) …")}
              </div>
              <div>
                ${redeSp("… endet mit …")}${redeSp("… macht (sicher) Spaß, weil …")}${redeSp("Das Fest / Die Veranstaltung ist kostenlos. / Ein Ticket kostet …")}
              </div>
            </div>
          </div>
          <div style="background:#fff;padding:14px 18px;box-shadow:0 1px 4px rgba(0,0,0,0.06);">
            <div class="kp-g-title">Nebensatz mit <em>wenn</em></div>
            <div style="border:1px solid #d86a1f;padding:10px 12px;font-size:11.2px;margin-bottom:12px;">
              <div style="display:grid;grid-template-columns:1fr 1fr;gap:10px;">
                <div><strong>Hauptsatz</strong><br><div class="kp-pos2-cell"><span class="kp-pos2-wm">2</span><div class="kp-pos2-fg">Ich <span class="kp-verb-o">bin</span> nervös,<br>Ich <span class="kp-verb-o">bin</span> glücklich,<br>Ich <span class="kp-verb-o">habe</span> Angst,</div></div></div>
                <div><strong>Nebensatz</strong><br><strong>wenn</strong> ich eine Prüfung <span class="kp-verb-o">habe.</span><br><strong>wenn</strong> ich mit Freunden <span class="kp-verb-o">feiern kann.</span><br><strong>wenn</strong> ich einen Horrorfilm <span class="kp-verb-o">sehe.</span></div>
                <div><strong>Nebensatz</strong><br><strong>Wenn</strong> ich eine Prüfung <span class="kp-verb-o">habe,</span><br><strong>Wenn</strong> ich mit Freunden <span class="kp-verb-o">feiern kann,</span><br><strong>Wenn</strong> ich einen Horrorfilm <span class="kp-verb-o">sehe,</span></div>
                <div><strong>Hauptsatz</strong><br><div class="kp-pos2-cell"><span class="kp-pos2-wm" style="left:50px;">2</span><div class="kp-pos2-fg">(dann) <span class="kp-verb-o">bin</span> ich nervös.<br>(dann) <span class="kp-verb-o">bin</span> ich glücklich.<br>(dann) <span class="kp-verb-o">habe</span> ich Angst.</div></div></div>
              </div>
            </div>
            <div class="kp-g-title">reflexive Verben</div>
            <div style="display:grid;grid-template-columns:180px 1fr;gap:16px;align-items:center;font-size:11.2px;">
              <div style="border:1px solid #d86a1f;padding:8px 10px;line-height:1.5;">
                <strong>ich</strong> freue <strong>mich</strong><br><strong>du</strong> freust <strong>dich</strong><br><strong>er/es/sie</strong> freut <strong>sich</strong><br>
                <strong>wir</strong> freuen <strong>uns</strong><br><strong>ihr</strong> freut <strong>euch</strong><br><strong>sie/Sie</strong> freuen <strong>sich</strong>
              </div>
              <div><em>weitere reflexive Verben:</em> sich ärgern, sich ausruhen, sich bedanken, sich entscheiden, sich entschuldigen, sich erinnern, sich langweilen, sich streiten, sich treffen, sich unterhalten, sich verabschieden …</div>
            </div>
          </div>
        `;
      }

      return `<div class="bk-page is-${meta.side} ${extraPageCls}" data-page-key="KB_${p}">${pageChromeTop(meta)}${body}${pageChromeFooter(meta)}</div>`;
    }

    const LWS_CTX = {
      schmuecken: "Das Haus zur Geburt schmücken.",
      bestehen: "Herzlichen Glückwunsch! Prüfung bestanden.",
      dabei_sein: "Schade, wenn ich nicht dabei sein kann.",
      angst_haben: "Wenn ich einen Horrorfilm sehe, habe ich Angst.",
      wohlfuehlen: "Ich fühle mich in Kiel sehr wohl.",
      aergern: "Ich ärgere mich über die Verspätung.",
      streiten: "Mit wem streitest du dich manchmal?",
      beruhigen: "Keine Sorge — jemanden beruhigen.",
      erinnern: "Erinnerst du dich an Tims Party?",
      gewoehnen: "Ich habe mich an die Währung gewöhnt.",
      austauschen: "Wir tauschen uns über Erfahrungen aus.",
      unterhalten: "Auf der Party habe ich mich unterhalten.",
      anbieten: "Ich möchte meinen Gästen etwas anbieten.",
      ausruhen: "Wann ruhst du dich nach der Arbeit aus?",
      entscheiden: "Hast du dich für eine Party entschieden?",
      bewundern: "Man kann viele alte Schiffe bewundern.",
      unterrichten: "Paula unterrichtet Deutsch im Sprachkurs.",
      wegfahren: "Wenn Freunde wegfahren, bin ich traurig.",
      erkennen: "Erkennen Sie die Emotion beim Hören?",
      gestalten: "Ein Plakat über ein Fest gestalten.",
      strukturieren: "Texte mit Überschriften strukturieren."
    };

    function renderLwsColumnHtml(items) {
      const showAr = Boolean(kit.ui.showArabic);
      return items.map(w => {
        const val = (kit.state.lwsNotes && kit.state.lwsNotes[w.id]) || "";
        const ctx = LWS_CTX[w.id] || "";
        const tip = `${w.en}${showAr && w.ar ? " · " + w.ar : ""} (Klick zum Anhören)`;
        return `
          <div style="display:grid;grid-template-columns:1fr 122px;gap:8px;align-items:end;margin-bottom:5px;font-size:10.9px;">
            <div>
              <span style="cursor:pointer;" data-speak-text="${escapeHtml(w.speak || w.de)}" title="${escapeHtml(tip)}">${escapeHtml(w.de)}</span>
              ${ctx ? `<div class="al-lws-ctx">${escapeHtml(ctx)}</div>` : ""}
            </div>
            <input type="text" class="kp-blank" style="width:100%;font-size:10.5px;" value="${escapeHtml(val)}" data-lws-id="${escapeHtml(w.id)}" placeholder="${showAr ? escapeHtml(w.ar || "") : ""}" title="${escapeHtml(tip)}" />
          </div>`;
      }).join("");
    }

    function renderUbPageHtml(meta) {
      const p = meta.page;
      let body = "";
      let extraPageCls = "";

      if (p === 46) {
        body = `
          ${R.ub_1a(DATA.tasksById.ub_1a, { mode: "book", pageNum: 46 })}
          ${R.ub_1b(DATA.tasksById.ub_1b, { mode: "book", pageNum: 46 })}
        `;
      } else if (p === 47) {
        body = `
          ${R.ub_1c(DATA.tasksById.ub_1c, { mode: "book", pageNum: 47 })}
          ${R.ub_2(DATA.tasksById.ub_2, { mode: "book", pageNum: 47 })}
          ${R.ub_3a_1(DATA.tasksById.ub_3a_1, { mode: "book", pageNum: 47 })}
        `;
      } else if (p === 48) {
        body = `
          ${R.ub_3b(DATA.tasksById.ub_3b, { mode: "book", pageNum: 48 })}
          ${R.ub_3c(DATA.tasksById.ub_3c, { mode: "book", pageNum: 48 })}
          ${R.ub_3d(DATA.tasksById.ub_3d, { mode: "book", pageNum: 48 })}
        `;
      } else if (p === 49) {
        body = `
          ${R.ub_3e(DATA.tasksById.ub_3e, { mode: "book", pageNum: 49 })}
          ${R.ub_3f(DATA.tasksById.ub_3f, { mode: "book", pageNum: 49 })}
          ${R.ub_3g(DATA.tasksById.ub_3g, { mode: "book", pageNum: 49 })}
          ${R.ub_4a(DATA.tasksById.ub_4a, { mode: "book", pageNum: 49 })}
        `;
      } else if (p === 50) {
        body = `
          ${R.ub_4b(DATA.tasksById.ub_4b, { mode: "book", pageNum: 50 })}
          ${R.ub_4c(DATA.tasksById.ub_4c, { mode: "book", pageNum: 50 })}
          ${R.ub_5(DATA.tasksById.ub_5, { mode: "book", pageNum: 50 })}
        `;
      } else if (p === 51) {
        body = `
          ${R.ub_6a(DATA.tasksById.ub_6a, { mode: "book", pageNum: 51 })}
          ${R.ub_6b(DATA.tasksById.ub_6b, { mode: "book", pageNum: 51 })}
          ${R.ub_6c(DATA.tasksById.ub_6c, { mode: "book", pageNum: 51 })}
        `;
      } else if (p === 52) {
        body = `
          ${R.ub_7(DATA.tasksById.ub_7, { mode: "book", pageNum: 52 })}
          ${R.ub_8a(DATA.tasksById.ub_8a, { mode: "book", pageNum: 52 })}
          ${R.ub_8b(DATA.tasksById.ub_8b, { mode: "book", pageNum: 52 })}
          ${R.ub_8c(DATA.tasksById.ub_8c, { mode: "book", pageNum: 52 })}
          ${R.ub_9a(DATA.tasksById.ub_9a, { mode: "book", pageNum: 52 })}
          ${R.ub_9b(DATA.tasksById.ub_9b, { mode: "book", pageNum: 52 })}
        `;
      } else if (p === 53) {
        body = `
          ${R.ub_10a(DATA.tasksById.ub_10a, { mode: "book", pageNum: 53 })}
          ${R.ub_10b(DATA.tasksById.ub_10b, { mode: "book", pageNum: 53 })}
        `;
      } else if (p === 54) {
        body = `
          ${R.ub_11(DATA.tasksById.ub_11, { mode: "book", pageNum: 54 })}
          ${R.ub_12a(DATA.tasksById.ub_12a, { mode: "book", pageNum: 54 })}
          ${R.ub_12b(DATA.tasksById.ub_12b, { mode: "book", pageNum: 54 })}
        `;
      } else if (p === 55) {
        extraPageCls = "is-rueck-bg";
        const extraCanDo = [
          ["cd1", "audio", "… Informationen zu besonderen Ereignissen und Festen verstehen.", "1b", "1"],
          ["cd2", "chat", "… ein Fest beschreiben.", "2, 5a", "2"],
          ["cd3", "pen", "… Einladungen, Glückwünsche und Dank verstehen und aussprechen.", "4", "4"],
          ["cd4", "book", "… Anzeigen für Veranstaltungsräume und -orte verstehen.", "", "5"],
          ["cd5", "pen", "… eine kurze Geschichte schreiben.", "", "7"],
          ["cd6", "audio", "… in Gesprächen Freude oder Bedauern verstehen.", "8a", ""],
          ["cd7", "chat", "… über Veranstaltungen berichten.", "10d", ""],
          ["cd8", "book", "… Berichte über Auslandserfahrungen verstehen.", "11", "11"],
          ["cd9", "pen", "… über Erfahrungen im Ausland berichten.", "12", ""]
        ];
        body = `
          ${R.ub_r1(DATA.tasksById.ub_r1, { mode: "book", pageNum: 55 })}
          ${R.ub_r2(DATA.tasksById.ub_r2, { mode: "book", pageNum: 55 })}
          ${R.ub_r3(DATA.tasksById.ub_r3, { mode: "book", pageNum: 55 })}
          <div style="background:#fff;padding:8px 12px;margin-top:8px;">
            <div style="display:grid;grid-template-columns:36px 1fr 104px 42px 42px;align-items:center;font-weight:800;font-size:11px;margin-bottom:4px;">
              <span></span><span>Außerdem kann ich …</span><span style="display:flex;gap:5px;justify-content:center;">${[0,1,2,3].map(lv => smileySvg(lv, false)).join("")}</span><span>KB</span><span>ÜB</span>
            </div>
            ${extraCanDo.map(([id, ic, txt, kb, ub]) => {
              const cur = kit.state.canDo[id] ?? -1;
              return `<div style="display:grid;grid-template-columns:36px 1fr 104px 42px 42px;align-items:center;gap:6px;font-size:10.8px;padding:2px 0;">
                <span style="color:#64748b;">${ico(ic, 12)}</span>
                <span>${escapeHtml(txt)}</span>
                <div style="display:flex;gap:5px;justify-content:center;">
                  ${[0,1,2,3].map(lv => `<button type="button" style="border:none;background:none;padding:0;" data-cando-id="${id}" data-cando-lv="${lv}"><span class="kp-sq ${cur === lv ? "selected" : ""}" style="width:11px;height:11px;font-size:8px;">${cur === lv ? "✓" : ""}</span></button>`).join("")}
                </div>
                <span style="font-size:10px;color:#475569;">${kb}</span>
                <span style="font-size:10px;color:#475569;">${ub}</span>
              </div>`;
            }).join("")}
          </div>
        `;
      } else if (p === 56) {
        const v = DATA.vocabData;
        const t1 = v.filter(w => w.thema === "besondere Ereignisse");
        const t2 = v.filter(w => w.thema === "Glückwünsche ausdrücken");
        const t3 = v.filter(w => w.thema === "Gefühle");
        const t4 = v.filter(w => w.thema === "andere wichtige Wörter und Wendungen");
        const leftCol = [
          `<div style="color:var(--klett-green-deep);font-weight:800;font-size:11.6px;margin-bottom:4px;">besondere Ereignisse</div>`,
          renderLwsColumnHtml(t1.slice(0, 15)),
          `<div style="color:var(--klett-green-deep);font-weight:800;font-size:11.6px;margin:8px 0 4px;">Glückwünsche ausdrücken</div>`,
          renderLwsColumnHtml(t2),
          `<div style="color:var(--klett-green-deep);font-weight:800;font-size:11.6px;margin:8px 0 4px;">Gefühle</div>`,
          renderLwsColumnHtml(t3.slice(0, 3))
        ].join("");
        const rightCol = [
          renderLwsColumnHtml(t3.slice(3, 36)),
          `<div style="color:var(--klett-green-deep);font-weight:800;font-size:11.6px;margin:8px 0 4px;">andere wichtige Wörter und Wendungen</div>`,
          renderLwsColumnHtml(t4.slice(0, 2))
        ].join("");
        body = `
          <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;font-size:10.8px;color:#64748b;margin-bottom:6px;">
            <span>Klicken Sie auf ein deutsches Wort zum Vorlesen · rechts eigene Notiz/Übersetzung eintragen.</span>
            <button type="button" class="al-ad-btn al-ar-toggle ${kit.ui.showArabic ? "is-active" : ""}" data-toggle-arabic="1" title="Arabische Übersetzung ein-/ausblenden" style="padding:2px 8px;font-size:10.5px;">AR</button>
          </div>
          <div style="display:grid;grid-template-columns:1fr 1fr;gap:18px;align-items:start;">
            <div>${leftCol}</div>
            <div>${rightCol}</div>
          </div>
        `;
      } else if (p === 57) {
        const t4 = DATA.vocabData.filter(w => w.thema === "andere wichtige Wörter und Wendungen");
        body = `
          <div style="display:flex;justify-content:flex-end;margin-bottom:4px;">
            <button type="button" class="al-ad-btn al-ar-toggle ${kit.ui.showArabic ? "is-active" : ""}" data-toggle-arabic="1" title="Arabische Übersetzung ein-/ausblenden" style="padding:2px 8px;font-size:10.5px;">AR</button>
          </div>
          <div style="display:grid;grid-template-columns:1fr 1fr;gap:18px;align-items:start;margin-bottom:10px;">
            <div>${renderLwsColumnHtml(t4.slice(2, 12))}</div>
            <div>${renderLwsColumnHtml(t4.slice(12, 30))}</div>
          </div>
          <div style="margin-bottom:10px;">
            <div style="color:var(--klett-green-deep);font-weight:800;font-size:11.6px;margin-bottom:3px;">Wichtig für mich:</div>
            ${writingPadHtml("lws_wichtig_note", 3, "Eigene wichtige Wörter und Notizen ...")}
          </div>
          ${R.ub_lws1(DATA.tasksById.ub_lws1, { mode: "book", pageNum: 57 })}
          ${R.ub_lws2(DATA.tasksById.ub_lws2, { mode: "book", pageNum: 57 })}
        `;
      }

      return `<div class="bk-page is-${meta.side} ${extraPageCls}" data-page-key="UB_${p}">${pageChromeTop(meta)}${body}${pageChromeFooter(meta)}</div>`;
    }


    // Handlers for widgets that only exist in this chapter (called after every render).
    // api: saveState(), updateProgressPill(), rerender(taskId?)
    function bind(root, api) {
      root.querySelectorAll("[data-tchart-idx]").forEach(btn => {
        btn.addEventListener("click", () => {
          const idx = Number(btn.getAttribute("data-tchart-idx"));
          const cur = getTaskAnswerMap("ub_3a_1");
          const c = cur[idx];
          cur[idx] = !c ? "😊 positiv" : (c === "😊 positiv" ? "☹️ negativ" : "😊 positiv");
          kit.state.answers["ub_3a_1"] = cur;
          api.saveState();
          api.rerender();
        });
      });

      root.querySelectorAll("[data-kb1c-chk]").forEach(chk => {
        chk.addEventListener("change", () => {
          const grpIdx = Number(chk.getAttribute("data-kb1c-grp"));
          const cur = getTaskAnswerMap("kb_1c");
          cur._words = (cur._words && typeof cur._words === "object") ? cur._words : {};
          const picked = Array.from(root.querySelectorAll(`[data-kb1c-chk][data-kb1c-grp="${grpIdx}"]:checked`))
            .map(el => el.getAttribute("data-kb1c-word"));
          cur._words[grpIdx] = picked;
          const grp = KB1C_GROUPS[grpIdx];
          const expectedSet = grp ? grp.expected : [];
          const isExact = picked.length === expectedSet.length && expectedSet.every(w => picked.includes(w));
          cur[grpIdx] = isExact ? (DATA.tasksById.kb_1c?.items?.[grpIdx]?.ans || picked.join(", ")) : picked.join(", ");
          kit.state.answers["kb_1c"] = cur;
          api.saveState();
          api.rerender("kb_1c");
          api.updateProgressPill();
        });
      });

      root.querySelectorAll("[data-mark-tok]").forEach(tok => {
        tok.addEventListener("click", () => {
          const k = tok.getAttribute("data-mark-tok");
          const cur = getTaskAnswerMap("kb_1c");
          cur._marked = cur._marked || {};
          cur._marked[k] = !cur._marked[k];
          kit.state.answers["kb_1c"] = cur;
          api.saveState();
          tok.classList.toggle("is-marked", cur._marked[k]);
        });
      });
    }

    return { R, renderKbPageHtml, renderUbPageHtml, bind };
  };
})();
