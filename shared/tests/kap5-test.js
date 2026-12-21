/* Abschlusstest Kapitel 5 (Wiederholen-Modus · Kapiteltest).
   Eigene Fragen zu Grammatik, Redemitteln und Landeskunde des Kapitels "Leben in der Stadt".
   opts[0] ist immer die richtige Antwort (wird beim Test gemischt). task = Aufgabe im Buch zum Nachlernen.
   Wortschatzfragen (Artikel, Bedeutung) erzeugt review-mode.js automatisch aus VOCAB_DATA. */
window.CHAPTER_TESTS = window.CHAPTER_TESTS || {};
window.CHAPTER_TESTS["kap5"] = {
  title: "Abschlusstest Kapitel 5",
  pick: 14,
  vocab: 6,
  passPct: 80,
  questions: [
    { id: "a1", cat: "Grammatik", q: "Der ___ Rock ist sehr schön.", opts: ["schwarze", "schwarzen", "schwarz"], exp: "Nominativ maskulin: der + -e.", task: "kb_4b" },
    { id: "a2", cat: "Grammatik", q: "Ich muss noch den ___ Rock kaufen.", opts: ["schwarzen", "schwarze", "schwarzer"], exp: "Akkusativ maskulin: den + -en.", task: "kb_4b" },
    { id: "a3", cat: "Grammatik", q: "Die ___ Schuhe stehen im Schrank.", opts: ["bequemen", "bequeme", "bequemer"], exp: "Plural nach „die“: immer -en.", task: "kb_4b" },
    { id: "a4", cat: "Grammatik", q: "Valentina zieht die weiße Bluse mit dem ___ Rock an.", opts: ["schwarzen", "schwarze", "schwarzem"], exp: "mit + Dativ: Im Dativ steht immer -en.", task: "kb_4a" },
    { id: "a5", cat: "Grammatik", q: "Das ___ T-Shirt muss ich noch waschen.", opts: ["weiße", "weißen", "weißes"], exp: "Akkusativ neutrum: das + -e.", task: "kb_4b" },
    { id: "a6", cat: "Grammatik", q: "Eva und Hanan finden die ___ Gebäude am Ring schön.", opts: ["alten", "alte", "alter"], exp: "Plural nach „die“: -en.", task: "ub_4c" },
    { id: "a7", cat: "Grammatik", q: "Wir essen heute in der ___ Pizzeria.", opts: ["neuen", "neue", "neuer"], exp: "in + Dativ (Wo?): der + -en.", task: "ub_4e" },
    { id: "a8", cat: "Grammatik", q: "Welche zwei Endungen gibt es nach dem bestimmten Artikel?", opts: ["-e und -en", "-e und -er", "-en und -em"], exp: "Nach der / das / die stehen nur -e oder -en.", task: "ub_4c" },
    { id: "m1", cat: "Grammatik", q: "Ohne ___ Führerschein darf ich nicht Auto fahren.", opts: ["meinen", "meinem", "mein"], exp: "ohne + Akkusativ: meinen Führerschein.", task: "kb_5d" },
    { id: "m2", cat: "Grammatik", q: "Mit ___ Fahrkarte kann man U-Bahn fahren.", opts: ["einer", "eine", "einem"], exp: "mit + Dativ: die Fahrkarte → einer Fahrkarte.", task: "kb_5d" },
    { id: "m3", cat: "Grammatik", q: "Lars ruft mit ___ Handy einen Freund an.", opts: ["seinem", "seinen", "sein"], exp: "mit + Dativ: das Handy → seinem Handy.", task: "ub_5d" },
    { id: "m4", cat: "Grammatik", q: "___ Konto kann man kein Geld überweisen.", opts: ["Ohne ein", "Ohne einem", "Mit ein"], exp: "ohne + Akkusativ: das Konto → ein Konto.", task: "kb_5d" },
    { id: "k1", cat: "Grammatik", q: "___ du mir bitte helfen?", opts: ["Könntest", "Könntet", "Könnte"], exp: "du könntest", task: "ub_6a" },
    { id: "k2", cat: "Grammatik", q: "___ ihr bitte auf mich warten?", opts: ["Könntet", "Könnten", "Könntest"], exp: "ihr könntet", task: "ub_6b" },
    { id: "k3", cat: "Grammatik", q: "___ Sie bitte meine Karte sperren?", opts: ["Könnten", "Könnte", "Könntet"], exp: "Sie könnten", task: "ub_6a" },
    { id: "k4", cat: "Grammatik", q: "Was ist richtig?", opts: ["Könnten Sie mir bitte kurz helfen?", "Könnten Sie helfen mir bitte kurz?", "Konnten bitte Sie mir kurz helfen?"], exp: "Der Infinitiv steht am Satzende.", task: "kb_6c" },
    { id: "r1", cat: "Redemittel", q: "Welche Bitte ist besonders höflich?", opts: ["Könnten Sie bitte meine Karte sperren?", "Sperren Sie meine Karte!", "Können Sie meine Karte sperren?"], exp: "Sehr höflich: „könnte“ + „bitte“.", task: "kb_6b" },
    { id: "r2", cat: "Redemittel", q: "Sie sind im Café und möchten einen Kaffee. Was sagen Sie höflich?", opts: ["Könnte ich bitte einen Kaffee haben?", "Gib mir einen Kaffee!", "Ich will einen Kaffee."], exp: "Könnte ich bitte … haben?", task: "ub_6a" },
    { id: "r3", cat: "Redemittel", q: "„Könnte ich bitte mit deinem Handy telefonieren?“ – Sie sagen höflich nein:", opts: ["Tut mir leid, mein Akku ist leer.", "Ja, gern.", "Hier, bitte!"], exp: "Ablehnen: „Tut mir leid, …“ + Grund.", task: "kb_6d" },
    { id: "r4", cat: "Redemittel", q: "Sie lernen jemanden kennen. Was passt?", opts: ["Freut mich!", "Gute Besserung!", "Guten Appetit!"], exp: "Gut gesagt: Freut mich! / Schön, Sie kennenzulernen.", task: "kb_3c" },
    { id: "r5", cat: "Redemittel", q: "Sie möchten im Vorstellungsgespräch nach dem Geld fragen:", opts: ["Darf ich fragen, wie es mit der Bezahlung ist?", "Wie ist das mit der Kleidung?", "Können Sie auch spontan arbeiten?"], exp: "die Bezahlung = das Geld für die Arbeit.", task: "ub_3a" },
    { id: "r6", cat: "Redemittel", q: "Was sagt man bei der Polizei?", opts: ["Ich möchte einen Diebstahl melden.", "Ich möchte ein Konto eröffnen.", "Ich möchte einen Kredit beantragen."], exp: "Konto und Kredit: Das macht man in der Bank.", task: "kb_5a" },
    { id: "r7", cat: "Redemittel", q: "Wo liegt die Stadt?", opts: ["Sie liegt im Norden von Deutschland.", "Mir gefällt besonders der Park.", "Die Stadt ist nicht so groß."], exp: "Lage: … liegt im Norden / Süden / Osten / Westen von …", task: "kb_9b" },
    { id: "r8", cat: "Redemittel", q: "Sie finden etwas nicht so gut. Was passt?", opts: ["Mir gefällt nicht so gut, dass die Mieten teuer sind.", "Mir ist wichtig, dass die Stadt sauber ist.", "Ich finde schön, dass es Parks gibt."], exp: "Mir gefällt nicht so gut, dass …", task: "kb_9b" },
    { id: "l1", cat: "Landeskunde", q: "Wo machen in Österreich die Politiker neue Gesetze?", opts: ["im Parlament in Wien", "im Burgtheater", "im Museumsquartier"], exp: "Das Parlament steht in Wien am Ring.", task: "kb_8b" },
    { id: "l2", cat: "Landeskunde", q: "Was ist das Burgtheater?", opts: ["das wichtigste Theater in Österreich", "ein Museum für moderne Kunst", "ein Park am Ring"], exp: "Dort arbeiten über 100 Schauspielerinnen und Schauspieler.", task: "kb_8b" },
    { id: "l3", cat: "Landeskunde", q: "Wo ist der Stephansdom?", opts: ["in Wien", "in Bern", "in Rostock"], exp: "Valentina hat ihn in Wien besichtigt.", task: "kb_2a" },
    { id: "l4", cat: "Landeskunde", q: "Wie viele Landessprachen hat die Schweiz?", opts: ["vier", "zwei", "drei"], exp: "Bern, Berne, Berna, Bärn: Die Stadt hat vier Namen.", task: "ub_9" },
    { id: "l5", cat: "Landeskunde", q: "Wo sind in der Schweiz das Parlament und die Regierung?", opts: ["in Bern", "in Zürich", "in Basel"], exp: "Das Parlament und der Bundesrat arbeiten in Bern.", task: "ub_9" }
  ]
};
