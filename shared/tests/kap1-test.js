/* Abschlusstest Kapitel 1 (Wiederholen-Modus · Kapiteltest).
   Fragen zu Grammatik, Redemitteln und Landeskunde aus Kursbuch und Übungsbuch.
   opts[0] ist immer die richtige Antwort (wird beim Test gemischt). task = Aufgabe im Buch zum Nachlernen.
   Wortschatzfragen (Artikel, Bedeutung) erzeugt review-mode.js automatisch aus VOCAB_DATA. */
window.CHAPTER_TESTS = window.CHAPTER_TESTS || {};
window.CHAPTER_TESTS["kap1"] = {
  title: "Abschlusstest Kapitel 1",
  pick: 14,          // Fragen aus dieser Liste pro Durchgang
  vocab: 6,          // automatische Wortschatzfragen pro Durchgang
  passPct: 80,
  questions: [
    // Perfekt: haben oder sein
    { id: "h1", cat: "Grammatik", q: "Letztes Jahr ___ ich nach Brasilien geflogen.", opts: ["bin", "habe", "hat"], exp: "Bewegung von A nach B (fliegen) → Perfekt mit sein.", task: "kb_4a" },
    { id: "h2", cat: "Grammatik", q: "Wir ___ den ganzen Abend getanzt.", opts: ["haben", "sind", "hat"], exp: "tanzen ist keine Ortsveränderung → Perfekt mit haben.", task: "kb_4a" },
    { id: "h3", cat: "Grammatik", q: "Was ___ letztes Jahr passiert?", opts: ["ist", "hat", "sind"], exp: "passieren bildet das Perfekt immer mit sein.", task: "kb_4a" },
    { id: "h4", cat: "Grammatik", q: "Am Wochenende ___ ich zu Hause geblieben.", opts: ["bin", "habe", "hat"], exp: "bleiben ist eine Ausnahme: Perfekt mit sein.", task: "ub_4d" },
    { id: "h5", cat: "Grammatik", q: "Im Urlaub ___ ich mich richtig ausgeruht.", opts: ["habe", "bin", "hat"], exp: "Reflexive Verben bilden das Perfekt mit haben.", task: "kb_4a" },
    // Partizip II
    { id: "p1", cat: "Grammatik", q: "Welches Partizip ist richtig? (studieren)", opts: ["studiert", "gestudiert", "gestudieren"], exp: "Verben auf -ieren: Partizip ohne ge-.", task: "kb_4a" },
    { id: "p2", cat: "Grammatik", q: "Welches Partizip ist richtig? (kennenlernen)", opts: ["kennengelernt", "gekennenlernt", "kennenlernt"], exp: "Trennbare Verben: ge- steht zwischen Präfix und Verb.", task: "kb_4a" },
    { id: "p3", cat: "Grammatik", q: "Welches Partizip ist richtig? (besuchen)", opts: ["besucht", "gebesucht", "besuchen"], exp: "Nicht trennbare Präfixe (be-, ver-, er- …): kein ge-.", task: "kb_4a" },
    { id: "p4", cat: "Grammatik", q: "Welches Partizip ist richtig? (finden)", opts: ["gefunden", "gefindet", "gefinden"], exp: "Unregelmäßiges Verb: ge- … -en mit Vokalwechsel.", task: "kb_4a" },
    { id: "p5", cat: "Grammatik", q: "Vor zwei Wochen sind wir nach Deutschland ___.", opts: ["zurückgekommen", "gezurückkommen", "zurückgekommt"], exp: "zurück|kommen ist trennbar und unregelmäßig: zurückgekommen.", task: "kb_4a" },
    { id: "p6", cat: "Grammatik", q: "Wo steht das Partizip im Perfektsatz?", opts: ["ganz am Ende", "auf Position 2", "direkt nach dem Subjekt"], exp: "Satzklammer: haben/sein auf Position 2, Partizip am Satzende.", task: "kb_4a" },
    // weil / denn
    { id: "w1", cat: "Grammatik", q: "Lea kann nicht kommen, weil sie ___.", opts: ["arbeiten muss", "muss arbeiten", "arbeiten müssen"], exp: "Im weil-Satz steht das konjugierte Verb am Ende.", task: "kb_7b" },
    { id: "w2", cat: "Grammatik", q: "Welcher Satz ist richtig?", opts: ["Ron ist böse, weil seine Freundin nicht gekommen ist.", "Ron ist böse, weil seine Freundin ist nicht gekommen.", "Ron ist böse, weil ist seine Freundin nicht gekommen."], exp: "Perfekt im weil-Satz: Partizip, dann haben/sein ganz am Ende.", task: "kb_7b" },
    { id: "w3", cat: "Grammatik", q: "Ich gehe heute früh nach Hause, ___ ich bin müde.", opts: ["denn", "weil", "dass"], exp: "Nach denn bleibt die normale Wortstellung (Verb auf Position 2).", task: "kb_7b" },
    { id: "w4", cat: "Grammatik", q: "Mit welchem Fragewort fragt man nach einem Grund?", opts: ["Warum?", "Wann?", "Wie lange?"], exp: "Warum …? – Weil …", task: "kb_7d" },
    { id: "w5", cat: "Grammatik", q: "Frau Koch ist müde, weil sie ___.", opts: ["viel gearbeitet hat", "hat viel gearbeitet", "viel hat gearbeitet"], exp: "Das konjugierte Verb (hat) steht ganz am Ende.", task: "kb_7c" },
    // Genitiv bei Namen
    { id: "g1", cat: "Grammatik", q: "die Schwester von Julia = ___", opts: ["Julias Schwester", "Julia Schwester", "Schwester Julias"], exp: "Name + s steht ohne Artikel vor dem Nomen.", task: "kb_3b" },
    { id: "g2", cat: "Grammatik", q: "die Freundin von Jonas = ___", opts: ["Jonas’ Freundin", "Jonass Freundin", "Jonases Freundin"], exp: "Name endet auf -s: nur Apostroph.", task: "kb_3b" },
    // Redemittel: sich verabreden
    { id: "r1", cat: "Redemittel", q: "Sie schlagen etwas vor:", opts: ["Gehen wir am Samstag zusammen ins Kino?", "Da kann ich leider nicht.", "Einverstanden."], exp: "Etwas vorschlagen: Gehen wir zusammen …? / Hast du Lust …?", task: "kb_8b" },
    { id: "r2", cat: "Redemittel", q: "Sie sagen zu:", opts: ["Oh ja, gern. Das passt.", "Schade, da geht es leider nicht.", "Ich möchte gern, aber …"], exp: "Zusagen: Gute Idee! / Gern. / Einverstanden.", task: "kb_8b" },
    { id: "r3", cat: "Redemittel", q: "Sie sagen höflich ab:", opts: ["Da kann ich leider nicht, weil ich Besuch habe.", "Das ist eine gute Idee.", "Wann geht es los?"], exp: "Absagen und begründen: Da kann ich leider nicht, weil …", task: "kb_8b" },
    { id: "r4", cat: "Redemittel", q: "Sie fragen nach der Uhrzeit:", opts: ["Um wie viel Uhr geht es los?", "Kommst du mit?", "Hast du auch Lust?"], exp: "Nachfragen: Wann / Um wie viel Uhr geht es los?", task: "kb_8b" },
    { id: "r5", cat: "Redemittel", q: "„Geht es auch ein bisschen später?“ – Was macht die Person?", opts: ["Sie fragt nach einer anderen Uhrzeit.", "Sie sagt ab.", "Sie bedankt sich."], exp: "Nachfragen / einen anderen Vorschlag machen.", task: "kb_8b" },
    // Kurzformen
    { id: "k1", cat: "Redemittel", q: "In einer Nachricht: „Das mache ich.“ → kurz:", opts: ["Mach ich.", "Ich mach das gemacht.", "Mache das ich."], exp: "Gut gesagt: Im Alltag lässt man das Pronomen oft weg.", task: "kb_6b" },
    { id: "k2", cat: "Redemittel", q: "„Ich habe dich lang nicht gesehen.“ → kurz:", opts: ["Lang nicht gesehen!", "Gesehen lang nicht!", "Nicht gesehen dich!"], exp: "Kurzform in Nachrichten.", task: "kb_6b" },
    // sich vorstellen
    { id: "v1", cat: "Redemittel", q: "Was passt? „Ich habe eine Ausbildung ___ Koch gemacht.“", opts: ["zum", "als", "für"], exp: "eine Ausbildung zum/zur … machen; arbeiten als …", task: "kb_2b" },
    { id: "v2", cat: "Redemittel", q: "Was passt? „Ich arbeite ___ Lehrerin.“", opts: ["als", "zur", "wie"], exp: "Beruf nennen: Ich arbeite als …", task: "kb_2b" },
    // Landeskunde / Lesetexte
    { id: "l1", cat: "Landeskunde", q: "Was ist besonders am Restaurant „lichtlos“?", opts: ["Man isst im Dunkeln.", "Es gibt nur kaltes Essen.", "Es ist nur am Morgen geöffnet."], exp: "Im „lichtlos“ ist es immer dunkel. Die Kellner bringen die Gäste an der Hand zum Tisch.", task: "kb_9a" },
    { id: "l2", cat: "Landeskunde", q: "Wo wohnt die Netzwerk-WG?", opts: ["in München", "in Hamburg", "in Wien"], exp: "Anna, Bea, Luca und Max wohnen zusammen in München (Video 1).", task: "kb_11" }
  ]
};
