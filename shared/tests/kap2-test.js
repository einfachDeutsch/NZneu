/* Abschlusstest Kapitel 2 (Wiederholen-Modus · Kapiteltest).
   Eigene Fragen zu Grammatik, Redemitteln und Landeskunde des Kapitels "Nach der Schulzeit".
   opts[0] ist immer die richtige Antwort (wird beim Test gemischt). task = Aufgabe im Buch zum Nachlernen.
   Wortschatzfragen (Artikel, Bedeutung) erzeugt review-mode.js automatisch aus VOCAB_DATA. */
window.CHAPTER_TESTS = window.CHAPTER_TESTS || {};
window.CHAPTER_TESTS["kap2"] = {
  title: "Abschlusstest Kapitel 2",
  pick: 14,
  vocab: 6,
  passPct: 80,
  questions: [
    // Modalverben im Präteritum
    { id: "m1", cat: "Grammatik", q: "Früher ___ ich jeden Tag um sechs Uhr aufstehen.", opts: ["musste", "muss", "mussten"], exp: "müssen im Präteritum: ich musste (ohne Umlaut).", task: "kb_3c" },
    { id: "m2", cat: "Grammatik", q: "Als Kind ___ du nicht lange fernsehen, oder?", opts: ["durftest", "darfst", "durfte"], exp: "dürfen im Präteritum: du durftest.", task: "kb_3c" },
    { id: "m3", cat: "Grammatik", q: "Wir ___ in der Schule nicht am Computer lernen.", opts: ["konnten", "könnten", "konntet"], exp: "können im Präteritum: wir konnten (ohne Umlaut).", task: "ub_3f" },
    { id: "m4", cat: "Grammatik", q: "___ ihr am Wochenende auch Hausaufgaben machen?", opts: ["Musstet", "Musstest", "Müsst"], exp: "ihr musstet: Endung -tet.", task: "ub_4a" },
    { id: "m5", cat: "Grammatik", q: "Mein Bruder ___ immer Pilot werden.", opts: ["wollte", "wollten", "will"], exp: "er/sie/es wollte: gleiche Form wie ich wollte.", task: "ub_4c" },
    { id: "m6", cat: "Grammatik", q: "Die Lehrerin sagte, wir ___ mehr Vokabeln lernen.", opts: ["sollten", "solltet", "sollen"], exp: "sollen (Auftrag von jemand anderem) im Präteritum: wir sollten.", task: "ub_4b" },
    { id: "m7", cat: "Grammatik", q: "Welche Endung hat „du“ bei Modalverben im Präteritum?", opts: ["-test", "-te", "-tet"], exp: "ich -te, du -test, er -te, wir -ten, ihr -tet, sie -ten.", task: "ub_3f" },
    { id: "m8", cat: "Grammatik", q: "Welche Form ist richtig?", opts: ["Ich konnte gut schwimmen.", "Ich könnte gut schwimmen gestern.", "Ich konnten gut schwimmen."], exp: "ich konnte + Infinitiv am Satzende.", task: "kb_3c" },
    // haben / sein im Präteritum
    { id: "p1", cat: "Grammatik", q: "Die Schulzeit ___ für mich sehr schön.", opts: ["war", "hatte", "waren"], exp: "sein im Präteritum: die Schulzeit war.", task: "ub_3d" },
    { id: "p2", cat: "Grammatik", q: "Wir ___ jeden Tag sechs Stunden Unterricht.", opts: ["hatten", "waren", "hattet"], exp: "haben im Präteritum: wir hatten.", task: "ub_3d" },
    { id: "p3", cat: "Grammatik", q: "___ du in der Schule ein Lieblingsfach?", opts: ["Hattest", "Warst", "Hattet"], exp: "haben: du hattest.", task: "ub_3d" },
    // Artikel im Dativ
    { id: "d1", cat: "Grammatik", q: "Ich arbeite seit ___ Jahr in einem Kindergarten.", opts: ["einem", "einen", "ein"], exp: "seit + Dativ; das Jahr → einem Jahr.", task: "kb_7d" },
    { id: "d2", cat: "Grammatik", q: "Sie hilft ___ Familie mit zwei Kindern.", opts: ["einer", "eine", "einem"], exp: "helfen + Dativ; die Familie → einer Familie.", task: "kb_7d" },
    { id: "d3", cat: "Grammatik", q: "Er wohnt noch bei ___ Eltern.", opts: ["seinen", "seine", "seiner"], exp: "bei + Dativ Plural: seinen Eltern (Endung -en, Nomen auch -n).", task: "kb_7d" },
    { id: "d4", cat: "Grammatik", q: "Nach ___ Abitur möchte ich reisen.", opts: ["dem", "den", "der"], exp: "nach + Dativ; das Abitur → dem Abitur.", task: "ub_7c" },
    { id: "d5", cat: "Grammatik", q: "Ich gehe mit ___ Freundin ins Kino.", opts: ["meiner", "meine", "meinem"], exp: "mit + Dativ; die Freundin → meiner Freundin.", task: "kb_7e" },
    { id: "d6", cat: "Grammatik", q: "Akkusativ oder Dativ? „Ich besuche ___ Sprachkurs.“", opts: ["einen", "einem", "ein"], exp: "besuchen + Akkusativ; der Kurs → einen Sprachkurs.", task: "ub_7d" },
    { id: "d7", cat: "Grammatik", q: "Am Wochenende fahre ich zu ___ Familie.", opts: ["meiner", "meine", "meinen"], exp: "zu + Dativ; die Familie → meiner Familie.", task: "ub_7d" },
    // Meinung sagen
    { id: "r1", cat: "Redemittel", q: "Welcher Satz sagt: Ich bin nicht einverstanden?", opts: ["Das sehe ich anders.", "Genau.", "Das stimmt."], exp: "ablehnen: Das sehe ich anders. / So einfach ist das nicht.", task: "kb_8c" },
    { id: "r2", cat: "Redemittel", q: "Welcher Satz drückt Zustimmung aus?", opts: ["Das ist eine super Idee.", "Ich denke, das geht nicht.", "So einfach ist das nicht."], exp: "zustimmen: Das stimmt. Genau. Das ist eine super Idee.", task: "kb_8c" },
    { id: "r3", cat: "Redemittel", q: "Wie sagt man die eigene Meinung?", opts: ["Ich finde das nicht gut.", "Echt?", "Ach, komm!"], exp: "Meinung sagen: Ich finde … (nicht) gut. Das ist meine Meinung.", task: "ub_8a" },
    { id: "r4", cat: "Redemittel", q: "Jemand erzählt etwas Überraschendes. Was passt?", opts: ["Echt?", "Das stimmt nicht.", "Das ist richtig."], exp: "überrascht sein: Echt? Ehrlich? Ach, komm! Ach, nee!", task: "kb_4b_c" },
    // Landeskunde
    { id: "l1", cat: "Landeskunde", q: "Wie lange dauert die Grundschule in Hessen?", opts: ["vier Jahre", "sechs Jahre", "neun Jahre"], exp: "Alle Kinder gehen zuerst vier Jahre in die Grundschule.", task: "kb_11a" },
    { id: "l2", cat: "Landeskunde", q: "Welchen Abschluss macht man am Gymnasium?", opts: ["das Abitur", "den Hauptschulabschluss", "eine Lehre"], exp: "Gymnasium → Abitur (Hochschulreife).", task: "kb_11a" },
    { id: "l3", cat: "Landeskunde", q: "Welche Schule bietet alle drei Abschlüsse an?", opts: ["die Gesamtschule", "die Grundschule", "die Hauptschule"], exp: "An der Gesamtschule kann man alle Abschlüsse machen.", task: "kb_11b_c" },
    { id: "l4", cat: "Landeskunde", q: "Was ist ein FSJ?", opts: ["ein Freiwilliges Soziales Jahr", "eine Prüfung am Gymnasium", "ein Studium im Ausland"], exp: "FSJ = Freiwilliges Soziales Jahr, z. B. in einem Kindergarten oder Hort.", task: "kb_7a" },
    { id: "l5", cat: "Landeskunde", q: "Wie kommt Max in Video 4 in die Schule?", opts: ["mit Lucas Fahrrad", "mit dem Bus", "zu Fuß"], exp: "Max ist spät dran und nimmt Lucas Fahrrad.", task: "kb_13b" },
    { id: "l6", cat: "Landeskunde", q: "Warum wollte Max Lehrer werden?", opts: ["Er hat im FSJ gern mit Kindern gearbeitet.", "Sein Vater war Lehrer.", "Er mag Gartenarbeit."], exp: "Max hat ein FSJ in einem Hort gemacht und dort gern mit Kindern gelernt und gespielt.", task: "kb_14a" },
    { id: "w1", cat: "Wortschatz", q: "„jobben“ bedeutet …", opts: ["nebenbei für Geld arbeiten", "eine Ausbildung machen", "an der Uni studieren"], exp: "jobben ist umgangssprachlich: eine Arbeit nebenbei, oft für Studenten.", task: "kb_1c" }
  ]
};
