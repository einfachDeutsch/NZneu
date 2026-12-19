/* Abschlusstest Kapitel 4 (Wiederholen-Modus · Kapiteltest).
   Fragen zu Grammatik, Redemitteln und Landeskunde aus Kursbuch, Übungsbuch und Unterrichtsnotizen.
   opts[0] ist immer die richtige Antwort (wird beim Test gemischt). task = Aufgabe im Buch zum Nachlernen.
   Wortschatzfragen (Artikel, Bedeutung) erzeugt review-mode.js automatisch aus VOCAB_DATA. */
window.CHAPTER_TESTS = window.CHAPTER_TESTS || {};
window.CHAPTER_TESTS["kap4"] = {
  title: "Abschlusstest Kapitel 4",
  pick: 14,          // Fragen aus dieser Liste pro Durchgang
  vocab: 6,          // automatische Wortschatzfragen pro Durchgang
  passPct: 80,
  questions: [
    // Nebensatz mit wenn
    { id: "w1", cat: "Grammatik", q: "Wenn ich eine Prüfung ___, bin ich nervös.", opts: ["habe", "ich habe", "hat"], exp: "Im wenn-Satz steht das konjugierte Verb am Ende.", task: "kb_3c" },
    { id: "w2", cat: "Grammatik", q: "Welcher Satz ist richtig?", opts: ["Wenn ich Zeit habe, besuche ich meine Freunde.", "Wenn ich Zeit habe, ich besuche meine Freunde.", "Wenn ich habe Zeit, besuche ich meine Freunde."], exp: "Verb am Ende des wenn-Satzes, danach beginnt der Hauptsatz mit dem Verb.", task: "kb_3c" },
    { id: "w3", cat: "Grammatik", q: "Welcher Satz ist richtig?", opts: ["Ich bin glücklich, wenn ich mit Freunden feiern kann.", "Ich bin glücklich, wenn ich kann mit Freunden feiern.", "Ich bin glücklich, wenn kann ich mit Freunden feiern."], exp: "Mit Modalverb: das Modalverb steht ganz am Ende (feiern kann).", task: "kb_3b" },
    { id: "w4", cat: "Grammatik", q: "Wenn ich einen Horrorfilm sehe, ___ Angst.", opts: ["habe ich", "ich habe", "ich Angst habe"], exp: "Steht der wenn-Satz zuerst, kommt im Hauptsatz das Verb direkt nach dem Komma.", task: "kb_3c" },
    { id: "w5", cat: "Grammatik", q: "Mit welchem Fragewort fragt man nach einem wenn-Satz?", opts: ["Wann?", "Warum?", "Wo?"], exp: "„Wann bist du glücklich?“ – „Ich bin glücklich, wenn …“", task: "kb_3e" },
    // weil / dass / wenn
    { id: "k1", cat: "Grammatik", q: "Er ist traurig, ___ Mona ihn nicht angerufen hat.", opts: ["weil", "dass", "wenn"], exp: "weil = Grund (Warum?).", task: "ub_3f" },
    { id: "k2", cat: "Grammatik", q: "Felix hofft, ___ er die Prüfung besteht.", opts: ["dass", "weil", "wenn"], exp: "dass nach Verben wie hoffen, sagen, finden.", task: "ub_3f" },
    { id: "k3", cat: "Grammatik", q: "___ er traurig ist, spricht er immer mit einem Freund.", opts: ["Wenn", "Weil", "Dass"], exp: "wenn = Bedingung / Zeit („immer, wenn“).", task: "ub_3f" },
    // reflexive Verben
    { id: "r1", cat: "Grammatik", q: "Ich erinnere ___ gern an die Party.", opts: ["mich", "mir", "sich"], exp: "ich → mich (Akkusativ).", task: "kb_6a" },
    { id: "r2", cat: "Grammatik", q: "Treffen wir ___ heute Abend?", opts: ["uns", "euch", "sich"], exp: "wir → uns.", task: "kb_6a" },
    { id: "r3", cat: "Grammatik", q: "Habt ihr ___ gar nicht getroffen?", opts: ["euch", "uns", "sich"], exp: "ihr → euch.", task: "kb_6a" },
    { id: "r4", cat: "Grammatik", q: "Mein Nachbar ärgert ___, wenn wir laut sind.", opts: ["sich", "ihn", "mich"], exp: "Nur in der 3. Person heißt das Reflexivpronomen „sich“.", task: "kb_6a" },
    { id: "r5", cat: "Grammatik", q: "Hast du ___ schon entschieden?", opts: ["dich", "dir", "sich"], exp: "du → dich.", task: "kb_6a" },
    // Verb + Präposition, wo(r)-Fragen
    { id: "p1", cat: "Grammatik", q: "Ich freue mich ___ den Urlaub nächste Woche.", opts: ["auf", "über", "an"], exp: "sich freuen auf = etwas kommt noch (Zukunft).", task: "kb_7" },
    { id: "p2", cat: "Grammatik", q: "Ich freue mich ___ das schöne Geschenk von gestern.", opts: ["über", "auf", "für"], exp: "sich freuen über = etwas ist schon da oder vorbei.", task: "kb_7" },
    { id: "p3", cat: "Grammatik", q: "Du erinnerst dich ___ deine Kindheit.", opts: ["an", "auf", "um"], exp: "sich erinnern an + Akkusativ.", task: "kb_7" },
    { id: "p4", cat: "Grammatik", q: "Ihr interessiert euch ___ Deutsch.", opts: ["für", "über", "mit"], exp: "sich interessieren für + Akkusativ.", task: "kb_7" },
    { id: "p5", cat: "Grammatik", q: "Wir bedanken uns ___ euch.", opts: ["bei", "für", "an"], exp: "sich bedanken bei (Person) / für (Sache).", task: "kb_7" },
    { id: "p6", cat: "Grammatik", q: "Frage nach einer Sache: „Ich ärgere mich über den Lärm.“ → ___ ärgerst du dich?", opts: ["Worüber", "Über wen", "Wofür"], exp: "Sache: wo(r) + Präposition. Vor Vokal mit „r“: worüber.", task: "kb_7" },
    { id: "p7", cat: "Grammatik", q: "Frage nach einer Person: „Ich denke an meine Mutter.“ → ___ denkst du?", opts: ["An wen", "Woran", "Wen"], exp: "Person: Präposition + wen.", task: "kb_7" },
    // Redemittel
    { id: "m1", cat: "Redemittel", q: "Ihre Freundin hat die Prüfung bestanden. Was sagen Sie?", opts: ["Herzlichen Glückwunsch!", "So ein Pech!", "Das macht doch nichts."], exp: "Glückwünsche aussprechen.", task: "kb_4a" },
    { id: "m2", cat: "Redemittel", q: "Ihr Freund kann leider nicht zu Ihrer Party kommen. Was sagen Sie?", opts: ["Schade!", "So ein Glück!", "Das ist ja toll!"], exp: "Bedauern ausdrücken.", task: "kb_8b" },
    { id: "m3", cat: "Redemittel", q: "Jemand entschuldigt sich, weil er zu spät ist. Sie beruhigen ihn:", opts: ["Keine Sorge. Es ist alles okay.", "Das tut mir leid.", "Viel Glück!"], exp: "Beruhigen: Das macht nichts. / Keine Sorge.", task: "kb_8b" },
    { id: "m4", cat: "Redemittel", q: "„Das gibt’s doch nicht! Ich freue mich riesig.“ Was drückt das aus?", opts: ["Freude", "Bedauern", "Beruhigen"], exp: "Freude ausdrücken.", task: "kb_8b" },
    { id: "m5", cat: "Redemittel", q: "Sie bedanken sich für eine Einladung:", opts: ["Tausend Dank für die Einladung!", "Alles Gute zur Einladung!", "So ein Pech!"], exp: "Sich bedanken: Danke schön für … / Tausend Dank für …", task: "kb_4b" },
    { id: "m6", cat: "Redemittel", q: "Ihnen ist etwas peinlich. Die andere Person antwortet freundlich:", opts: ["Ist nicht so schlimm.", "Herzlichen Glückwunsch!", "Ich freue mich auch!"], exp: "Gut gesagt: Wie unangenehm! – Ist nicht so schlimm. / Schon gut.", task: "kb_8c" },
    // Landeskunde
    { id: "l1", cat: "Landeskunde", q: "Wann findet die Kieler Woche statt?", opts: ["jedes Jahr im Juni", "jedes Jahr im September", "jedes Jahr im Dezember"], exp: "Die Kieler Woche ist ein großes Segel- und Sommerfest im Juni.", task: "kb_10a" },
    { id: "l2", cat: "Landeskunde", q: "Womit endet die Kieler Woche?", opts: ["mit einem großen Feuerwerk", "mit einem Marathon", "mit einer Hochzeit"], exp: "Am Ende der Woche gibt es immer ein großes Feuerwerk.", task: "kb_10a" },
    { id: "l3", cat: "Landeskunde", q: "Was feiert man beim Almabtrieb?", opts: ["Die Kühe kommen im Herbst von den Bergen zurück ins Dorf.", "Die Segler kommen nach Kiel.", "Das Brautpaar feiert Hochzeit."], exp: "Im September kommen die geschmückten Kühe von den Almen zurück.", task: "ub_10a" }
  ]
};
