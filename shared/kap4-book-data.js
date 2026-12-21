(() => {
  "use strict";
  const CHAPTER_CONFIG = {
  nr: 4,
  title: "Große und kleine Gefühle",
  storageKey: "netzwerk_interactive_kap4_v1",
  searchExample: "KB 3b, ÜB 6c, Kieler Woche",
  // Sidebar title for the opening spread (KB p. 1 of the chapter has no topic line)
  coverTopic: "Auftakt: Große und kleine Gefühle",
  // Special book pages the engine links to (Buch-Referenzen, full vocab on these pages)
  specialPages: {
    kurzKlar: { src: "KB", page: 51 },
    rueckblick: { src: "UB", page: 127 },
    lernwortschatz: { src: "UB", pages: [128, 129] }
  },
  backupName: "netzwerk_neu_a2_kapitel4_backup.json",
  mediaSubtitle: "11 Kursbuch-Tracks (MP3 + Transkripte), 10 Übungsbuch-Tracks (MP3 + Transkripte), 3 Netzwerk-WG-Szenen & 1 Redemittelclip",
  kbAudioTitle: "Kursbuch Audio-Tracks (KB 1.29 – 1.39)",
  kbAudioSub: "Original Klett Audios direkt integriert · Klick auf Transkript-Zeile spielt den Original-Satz",
  ubAudioTitle: "Übungsbuch Audio-Tracks (ÜB 1.31 – 1.40)",
  ubAudioSub: "Original Klett Audios direkt integriert · Klick auf Transkript-Zeile spielt den Original-Satz",
  videoTitle: "Die Netzwerk-WG (Szenen 9–11) & Redemittelclip R1",
  kkSub: "Alle Strukturen und Wendungen aus Kursbuch S. 51 & Übungsbuch R1–R3 auf einen Blick",
  vocabSub: "Offizieller Lernwortschatz (ÜB S. 128–129) & Kapitelwortschatz (S. 10–13) nach Themen",
  canDoItems: [
    { id: "c1", txt: "Ich kann Emotionen beschreiben und über Gefühle sprechen (Nebensatz mit „wenn“)." },
    { id: "c2", txt: "Ich kann Glückwünsche aussprechen, auf Einladungen reagieren und mich bedanken." },
    { id: "c3", txt: "Ich kann reflexive Verben („sich freuen“, „sich ärgern“, „sich treffen“ …) richtig anwenden." },
    { id: "c4", txt: "Ich kann Freude oder Bedauern ausdrücken und jemanden beruhigen." },
    { id: "c5", txt: "Ich kann Informationen über ein Ereignis oder eine Veranstaltung verstehen und präsentieren." },
    { id: "c6", txt: "Ich kann Blogbeiträge über Auslandserfahrungen strukturieren und über eigene Erfahrungen schreiben." }
  ]
};

// ============================================================================
// NETZWERK NEU A2 · KAPITEL 4 — UNIFIED INTERACTIVE DATA STORE
// ============================================================================

const AUDIO_TRACKS = {
  "kb_1_29": {
    id: "kb_1_29", code: "KB 1.29", title: "Gespräch 1: Marathon-Sieg (KB 1b–c)",
    src: "assets/audio/NWn_A2_KB_Audio_1-029.mp3",
    transcript: [
      { sp: "○", txt: "Hallo und herzlichen Glückwunsch! Erster Platz! Darf ich fragen: Wie fühlen Sie sich jetzt?", start: 3.0, end: 9.6 },
      { sp: "●", txt: "Ja, unglaublich, das ist wirklich der Wahnsinn. Ich bin so stolz! Ich hab‘ es geschafft!", start: 9.6, end: 18.0 },
      { sp: "○", txt: "Wie oft sind Sie denn schon einen Marathon gelaufen?", start: 18.0, end: 21.0 },
      { sp: "●", txt: "Oh, noch nicht so oft, drei Mal. Ach, ich bin so glücklich! Ich kann es gar nicht glauben: Ich habe gewonnen!", start: 21.2, end: 33.8 },
      { sp: "○", txt: "Ja, Sie sind die Siegerin! Wissen Sie schon Ihre Zeit?", start: 33.8, end: 37.8 },
      { sp: "●", txt: "Nein, die weiß ich noch gar nicht.", start: 37.8, end: 40.2 },
      { sp: "○", txt: "4 Stunden und 28 Minuten!", start: 40.2, end: 42.5 },
      { sp: "●", txt: "Wow, super, so gut war ich noch nie!", start: 42.5, end: 45.4 },
      { sp: "○", txt: "Na dann, herzlichen Glückwunsch noch mal! Dann gehen Sie jetzt mal lieber zur Siegerehrung und holen Sie sich Ihre Medaille. Viel Spaß!", start: 45.4, end: 52.6 },
      { sp: "●", txt: "Vielen Dank, ja, danke!", start: 52.6, end: 55.6 }
    ]
  },
  "kb_1_30": {
    id: "kb_1_30", code: "KB 1.30", title: "Gespräch 2: Erster Schultag (KB 1b–c)",
    src: "assets/audio/NWn_A2_KB_Audio_1-030.mp3",
    transcript: [
      { sp: "○", txt: "Oh, Linus, du hast aber eine schöne Schultüte. Hast du die selbst gebastelt?", start: 2.8, end: 8.6 },
      { sp: "●", txt: "Mhm.", start: 8.6, end: 9.8 },
      { sp: "○", txt: "Und, bist du aufgeregt? Heute ist dein erster Schultag! Toll, oder? Junge, jetzt beginnt der Ernst des Lebens.", start: 9.8, end: 19.0 },
      { sp: "●", txt: "Hm. Mama, darf ich jetzt die Schultüte aufmachen?", start: 19.0, end: 23.0 },
      { sp: "△", txt: "Nein, noch nicht. Die machst du erst nach der Schule auf.", start: 23.0, end: 27.6 },
      { sp: "○", txt: "Was ist denn da drin? Weißt du das schon?", start: 27.6, end: 30.8 },
      { sp: "●", txt: "Nein, es ist ja eine Überraschung. Aber ich hoffe, dass Schokolade drin ist. Und Spielsachen!", start: 30.8, end: 37.4 },
      { sp: "△", txt: "Na ja, vielleicht … So, jetzt geht’s los! Komm, nimm deinen Schulranzen, wir gehen rein.", start: 37.4, end: 45.6 }
    ]
  },
  "kb_1_31": {
    id: "kb_1_31", code: "KB 1.31", title: "Gespräch 3: Neu in der Firma (KB 1b–c)",
    src: "assets/audio/NWn_A2_KB_Audio_1-031.mp3",
    transcript: [
      { sp: "○", txt: "Ja, also ich freue mich sehr, dass Sie alle gekommen sind und ich möchte mich bei Ihnen bedanken. Ich bin ja erst seit drei Wochen hier in der Firma. Sie alle haben mich sehr freundlich aufgenommen. Das war wirklich toll. Ich bin sehr froh, dass ich so nette Kolleginnen und Kollegen habe. Vielen Dank auch für Ihre Geduld, denn ich habe Ihnen allen in den letzten Wochen viele Fragen gestellt.", start: 3.0, end: 26.2 },
      { sp: "●", txt: "Ach, das war doch nicht schlimm. Das ist doch ganz normal!", start: 26.2, end: 29.8 },
      { sp: "○", txt: "Danke. Bitte greifen Sie zu. Und bedienen Sie sich bitte bei den Getränken. Es ist von allem genug da.", start: 29.8, end: 36.2 },
      { sp: "●", txt: "Vielen Dank.", start: 36.6, end: 39.2 }
    ]
  },
  "kb_1_32": {
    id: "kb_1_32", code: "KB 1.32", title: "Tim und Alia: Geburtstagsparty planen (KB 5b–c)",
    src: "assets/audio/NWn_A2_KB_Audio_1-032.mp3",
    transcript: [
      { sp: "○", txt: "Hallo?", start: 2.8, end: 4.1 },
      { sp: "●", txt: "Hi Tim, ich bin’s. Und, alles klar?", start: 4.1, end: 7.7 },
      { sp: "○", txt: "Hallo Alia, ja, alles okay. Und bei dir?", start: 7.7, end: 11.4 },
      { sp: "●", txt: "Auch alles gut. Ähm, du, sag mal, du hast doch bald Geburtstag … Machst du jetzt eigentlich eine Party oder nicht? Hast du dich entschieden?", start: 11.4, end: 23.6 },
      { sp: "○", txt: "Ach, ich bin irgendwie viel zu spät dran mit allem. Vielleicht will ich eine Feier machen, aber ich weiß nicht, wann und wo.", start: 23.6, end: 32.0 },
      { sp: "●", txt: "Na, vielleicht kann ich dir ja helfen. Und klar machst du eine Feier! Ich erinnere mich noch gut an letztes Jahr, die Party war doch super!", start: 32.0, end: 42.0 },
      { sp: "○", txt: "Ja, vielleicht. Hast du eine Idee?", start: 42.0, end: 45.0 },
      { sp: "●", txt: "Warum feierst du nicht bei dir zu Hause? Jeder bringt was zu Essen mit, dann ist es doch gar nicht so viel Arbeit.", start: 45.0, end: 51.8 },
      { sp: "○", txt: "Ja, aber du kennst doch unseren Nachbarn. Der mag uns nicht und schimpft immer, dass wir so laut sind … Ich glaube, da kann ich nicht zu Hause feiern. Das gibt nur Ärger. Ich will ja, dass die Leute auf meiner Party Spaß haben, sich unterhalten und tanzen.", start: 51.8, end: 67.2 },
      { sp: "●", txt: "Ach so – hm. Vielleicht kannst du in einer Bar feiern? Weißt du denn schon, wie viele Leute du einladen willst?", start: 67.2, end: 75.2 },
      { sp: "○", txt: "Ich weiß noch nicht, vielleicht 30 oder 40 Personen. Aber ich weiß ja auch gar nicht, wer Zeit hat.", start: 75.2, end: 82.0 },
      { sp: "●", txt: "Also komm, jetzt sei mal nicht so negativ! Hast du heute Abend Zeit? Wir können uns doch treffen und deine Party richtig planen.", start: 82.0, end: 91.0 },
      { sp: "○", txt: "Echt? Das ist wirklich nett. Danke!", start: 91.0, end: 94.0 },
      { sp: "●", txt: "Na also! Treffen wir uns im „Café Kosmos“ um halb acht?", start: 94.0, end: 98.4 },
      { sp: "○", txt: "Im „Café Kosmos“? Das ist eine super Idee – vielleicht kann ich ja auch da feiern.", start: 98.4, end: 104.0 },
      { sp: "●", txt: "Das können wir ja dann nachher gleich fragen. Also, ich freue mich schon sehr auf die Party!", start: 104.0, end: 110.2 },
      { sp: "○", txt: "Super, bis heute Abend!", start: 110.2, end: 112.0 },
      { sp: "●", txt: "Ciao!", start: 112.0, end: 114.0 }
    ]
  },
  "kb_1_33": {
    id: "kb_1_33", code: "KB 1.33", title: "Gespräch A: Auf den Fuß getreten (KB 8a–b)",
    src: "assets/audio/NWn_A2_KB_Audio_1-033.mp3",
    transcript: [
      { sp: "○", txt: "Aua! Pass doch auf! Du bist auf meinen Fuß getreten!", start: 3.3, end: 7.8 },
      { sp: "●", txt: "Oh! Entschuldige bitte. Das tut mir leid!", start: 7.8, end: 12.8 },
      { sp: "○", txt: "Hmm. Das macht nichts.", start: 12.8, end: 16.4 },
      { sp: "●", txt: "Ähm – geht es wieder?", start: 16.4, end: 19.4 },
      { sp: "○", txt: "Ja, ja, keine Sorge. Es geht schon wieder.", start: 19.4, end: 23.6 },
      { sp: "●", txt: "Es tut mir wirklich leid. Kann ich dir ein Wasser holen?", start: 23.6, end: 27.6 },
      { sp: "○", txt: "Nein, danke, es ist alles okay.", start: 27.6, end: 30.3 },
      { sp: "●", txt: "Entschuldige, das darf doch nicht wahr sein. Immer passiert mir sowas … So ein Pech!", start: 30.3, end: 37.4 },
      { sp: "○", txt: "Also, jetzt geht es wirklich wieder. Komm, wir tanzen, okay?", start: 37.4, end: 42.8 }
    ]
  },
  "kb_1_34": {
    id: "kb_1_34", code: "KB 1.34", title: "Gespräch B: Wiedersehen mit Steve (KB 8a–b)",
    src: "assets/audio/NWn_A2_KB_Audio_1-034.mp3",
    transcript: [
      { sp: "○", txt: "Du, Tim, schau mal, wer hier ist!", start: 2.8, end: 5.5 },
      { sp: "●", txt: "Was? Wer? Wow, das gibt‘s doch nicht! Steve!!! Oh Mann, wir haben uns ja schon ewig nicht mehr gesehen!", start: 5.5, end: 14.9 },
      { sp: "△", txt: "Hallo Tim. Ich freue mich auch.", start: 14.9, end: 17.8 },
      { sp: "●", txt: "Ich denke, du lebst in Singapur!", start: 17.8, end: 20.0 },
      { sp: "△", txt: "Ja, aber ich bin gerade hier und besuche meine Eltern. Und da hat mir Alia gesagt, dass du eine Party machst.", start: 20.0, end: 26.8 },
      { sp: "●", txt: "Cool! Mensch, erzähl mal, wie geht es dir denn so?", start: 26.8, end: 30.8 },
      { sp: "△", txt: "Gut, danke! Hey, wir haben uns sicher 10 Jahre nicht mehr gesehen, oder?", start: 30.8, end: 35.8 },
      { sp: "●", txt: "Ja, ich glaube auch, zehn Jahre. Auf dem Klassentreffen haben wir uns das letzte Mal gesehen.", start: 35.8, end: 41.8 },
      { sp: "△", txt: "Ja, die Zeit vergeht! Schade, dass wir uns so wenig sehen.", start: 41.8, end: 46.0 },
      { sp: "●", txt: "Hauptsache, wir feiern jetzt! Prost!", start: 46.0, end: 49.4 },
      { sp: "△", txt: "Prost!", start: 49.2, end: 50.8 },
      { sp: "●", txt: "Hey Alia, komm mal her! Wahnsinn! Das ist ja toll, ich freue mich riesig!!! Danke, dass du Steve Bescheid gesagt hast!", start: 51.0, end: 60.0 },
      { sp: "○", txt: "Ist doch klar! So ein Glück, dass er gerade in Deutschland ist!", start: 59.8, end: 64.5 }
    ]
  },
  "kb_1_35": {
    id: "kb_1_35", code: "KB 1.35", title: "Gut gesagt: Wie unangenehm! (KB 8c)",
    src: "assets/audio/NWn_A2_KB_Audio_1-035.mp3",
    transcript: [
      { sp: "○", txt: "Oh, ist das peinlich!", start: 5.6, end: 7.6 },
      { sp: "●", txt: "Ist nicht so schlimm.", start: 7.6, end: 9.8 },
      { sp: "○", txt: "Das ist mir so unangenehm.", start: 10.2, end: 12.6 },
      { sp: "●", txt: "Das tut mir schrecklich leid.", start: 14.8, end: 16.8 },
      { sp: "○", txt: "Schon gut.", start: 16.8, end: 18.8 }
    ]
  },
  "kb_1_36": {
    id: "kb_1_36", code: "KB 1.36", title: "Phonetik: Emotionales Sprechen (KB 9a)",
    src: "assets/audio/NWn_A2_KB_Audio_1-036.mp3",
    transcript: [
      { sp: "1.", txt: "Heute ist Tims Party. (fröhlich)", start: 0.4, end: 5.0 },
      { sp: "2.", txt: "Heute ist Tims Party. (ärgerlich)", start: 6.4, end: 10.8 },
      { sp: "3.", txt: "Heute ist Tims Party. (traurig)", start: 11.8, end: 16.5 },
      { sp: "4.", txt: "Heute ist Tims Party. (gestresst)", start: 18.4, end: 22.8 }
    ]
  },
  "kb_1_37": {
    id: "kb_1_37", code: "KB 1.37", title: "Phonetik: Emotion erkennen (KB 9b)",
    src: "assets/audio/NWn_A2_KB_Audio_1-037.mp3",
    transcript: [
      { sp: "1.", txt: "lalalalalala (ärgerlich)", start: 0.4, end: 4.8 },
      { sp: "2.", txt: "lalalalalala (gestresst)", start: 6.4, end: 10.5 },
      { sp: "3.", txt: "lalalalalala (traurig)", start: 11.4, end: 16.0 },
      { sp: "4.", txt: "lalalalalala (fröhlich)", start: 17.5, end: 22.0 }
    ]
  },
  "kb_1_38": {
    id: "kb_1_38", code: "KB 1.38", title: "Phonetik: Ausdrücke mit Emotion nachsprechen (KB 9c)",
    src: "assets/audio/NWn_A2_KB_Audio_1-038.mp3",
    transcript: [
      { sp: "1.", txt: "Wie toll!", start: 0.4, end: 3.8 },
      { sp: "2.", txt: "Na und?", start: 6.0, end: 9.2 },
      { sp: "3.", txt: "Wie schön!", start: 11.4, end: 15.0 },
      { sp: "4.", txt: "Wie schade!", start: 16.6, end: 20.4 },
      { sp: "5.", txt: "Super!", start: 22.0, end: 25.0 },
      { sp: "6.", txt: "Das tut mir leid!", start: 26.8, end: 30.2 }
    ]
  },
  "kb_1_39": {
    id: "kb_1_39", code: "KB 1.39", title: "Gespräch über die Kieler Woche (KB 10b)",
    src: "assets/audio/NWn_A2_KB_Audio_1-039.mp3",
    transcript: [
      { sp: "○", txt: "Ach schade, dass die Kieler Woche schon wieder vorbei ist.", start: 0.6, end: 4.2 },
      { sp: "●", txt: "Ja, es war schön, aber es waren viel zu viele Leute da. Überall war es eng und voll. Das hat mir nicht gefallen.", start: 4.2, end: 13.0 },
      { sp: "○", txt: "Stimmt, aber mir gefällt es, wenn Menschen aus der ganzen Welt zu so einem Fest kommen. Es war richtig international, überall hat man unterschiedliche Sprachen gehört.", start: 13.0, end: 23.6 },
      { sp: "●", txt: "Und das Essen war auch so international. Ich habe viele verschiedene Sachen probiert. Aber das war manchmal ganz schön teuer, oder?", start: 23.6, end: 32.0 },
      { sp: "○", txt: "Ja, aber ich habe auch billige Sachen gefunden. Sag mal, warst du auf einem Konzert?", start: 32.0, end: 38.8 },
      { sp: "●", txt: "Klar, Musikveranstaltungen gefallen mir immer besonders gut. Ich war insgesamt auf vier Konzerten. Und du?", start: 38.8, end: 46.8 },
      { sp: "○", txt: "Ich war auf keinem Konzert. Ich finde die Segelboote und die Regatta toll, mehr brauche ich nicht. Aber das Feuerwerk am Ende war super, oder?", start: 46.8, end: 56.6 },
      { sp: "●", txt: "Ja, das war wunderbar!", start: 56.6, end: 59.5 }
    ]
  },
  "ub_1_31": {
    id: "ub_1_31", code: "ÜB 1.31", title: "Mailbox 1: Ron (ÜB 4b)",
    src: "assets/audio/NWn_A2_UeB_Audio_1-031.mp3",
    transcript: [
      { sp: "Mona (Mailbox)", txt: "Hallo, hier ist Mona Diazzi. Nachrichten bitte nach dem Piep.", start: 2.4, end: 7.2 },
      { sp: "Ron", txt: "Hallo Mona, hier ist Ron. Du, tausend Dank für deine Einladung.", start: 7.4, end: 12.2 },
      { sp: "Ron", txt: "Ich komme auch sehr gern. Aber ich kann erst so um 9 kommen, weil ich an diesem Tag aus dem Urlaub zurückkomme.", start: 12.2, end: 20.0 },
      { sp: "Ron", txt: "Ich hoffe, das ist okay. Tschüs, bis Samstag!", start: 20.0, end: 24.4 }
    ]
  },
  "ub_1_32": {
    id: "ub_1_32", code: "ÜB 1.32", title: "Mailbox 2: Anja (ÜB 4b)",
    src: "assets/audio/NWn_A2_UeB_Audio_1-032.mp3",
    transcript: [
      { sp: "Anja", txt: "Hi Mona, hier ist Anja. Vielen Dank für die Einladung! Ich komme sehr gern.", start: 2.4, end: 8.2 },
      { sp: "Anja", txt: "Und sag mal, kann ich Patrick mitbringen? Er ist an dem Wochenende gerade hier zu Besuch.", start: 8.6, end: 15.0 },
      { sp: "Anja", txt: "Ruf mich doch mal zurück. Ciao!", start: 15.0, end: 17.8 }
    ]
  },
  "ub_1_33": {
    id: "ub_1_33", code: "ÜB 1.33", title: "Mailbox 3: Emma (ÜB 4b)",
    src: "assets/audio/NWn_A2_UeB_Audio_1-033.mp3",
    transcript: [
      { sp: "Emma", txt: "Hallo, hier ist Emma. Herzlichen Dank für die Einladung, aber ich kann da leider nicht kommen.", start: 2.8, end: 9.6 },
      { sp: "Emma", txt: "Mein Vater feiert an diesem Tag auch Geburtstag, den 60.! Das kann ich leider nicht absagen.", start: 9.8, end: 16.6 },
      { sp: "Emma", txt: "Aber ich wünsche dir ein schönes Fest! Bis bald, tschüs!", start: 16.6, end: 21.0 }
    ]
  },
  "ub_1_34": {
    id: "ub_1_34", code: "ÜB 1.34", title: "Mailbox 4: Tom (ÜB 4b)",
    src: "assets/audio/NWn_A2_UeB_Audio_1-034.mp3",
    transcript: [
      { sp: "Tom", txt: "Hi Mona, hier Tom. Du, ich komm‘ gern am Samstag, danke für die Einladung.", start: 2.4, end: 9.2 },
      { sp: "Tom", txt: "Ich kann aber leider nicht lange bleiben, weil ich später noch arbeiten muss.", start: 9.6, end: 14.8 },
      { sp: "Tom", txt: "Ich muss also so um 10 wieder gehen. Schade, aber besser als gar nicht feiern. Also, bis dann!", start: 14.8, end: 23.4 }
    ]
  },
  "ub_1_35": {
    id: "ub_1_35", code: "ÜB 1.35", title: "Hören & Reagieren (ÜB 8b)",
    src: "assets/audio/NWn_A2_UeB_Audio_1-035.mp3",
    transcript: [
      { sp: "1.", txt: "Gestern habe ich auf einem Fest einen Schulfreund getroffen. Wir haben uns 10 Jahre nicht gesehen.", start: 0.4, end: 8.8 },
      { sp: "2.", txt: "Gestern ist mein Handy auf den Boden gefallen. Aber es ist nicht kaputt.", start: 12.6, end: 19.6 },
      { sp: "3.", txt: "Du hattest doch gestern Geburtstag. Und ich habe dich nicht angerufen. Entschuldige bitte.", start: 26.5, end: 35.4 }
    ]
  },
  "ub_1_36": {
    id: "ub_1_36", code: "ÜB 1.36", title: "Phonetik: Wie klingen die Sätze? (ÜB 9a)",
    src: "assets/audio/NWn_A2_UeB_Audio_1-036.mp3",
    transcript: [
      { sp: "1.", txt: "Ich bin am Samstag nicht da.", start: 0.4, end: 5.5 },
      { sp: "2.", txt: "Weißt du, wie spät es ist?", start: 6.4, end: 11.2 },
      { sp: "3.", txt: "Das weiß ich nicht.", start: 11.8, end: 16.5 },
      { sp: "4.", txt: "Ich komme gleich.", start: 17.5, end: 21.6 },
      { sp: "5.", txt: "Das geht nicht.", start: 22.0, end: 26.2 },
      { sp: "6.", txt: "Es regnet.", start: 26.8, end: 31.2 },
      { sp: "7.", txt: "Ich hab’ keine Zeit.", start: 31.8, end: 36.6 },
      { sp: "8.", txt: "Das ist ja toll.", start: 37.2, end: 41.8 }
    ]
  },
  "ub_1_37": {
    id: "ub_1_37", code: "ÜB 1.37", title: "Phonetik: Nachsprechen (ÜB 9b)",
    src: "assets/audio/NWn_A2_UeB_Audio_1-037.mp3",
    transcript: [
      { sp: "1.", txt: "Ich bin am Samstag nicht da.", start: 0.4, end: 5.8 },
      { sp: "2.", txt: "Weißt du, wie spät es ist?", start: 11.4, end: 16.5 },
      { sp: "3.", txt: "Das weiß ich nicht.", start: 21.8, end: 26.8 },
      { sp: "4.", txt: "Ich komme gleich.", start: 32.8, end: 37.6 },
      { sp: "5.", txt: "Das geht nicht.", start: 41.8, end: 46.2 },
      { sp: "6.", txt: "Es regnet.", start: 51.4, end: 56.0 },
      { sp: "7.", txt: "Ich hab’ keine Zeit.", start: 60.5, end: 65.8 },
      { sp: "8.", txt: "Das ist ja toll.", start: 70.6, end: 75.2 }
    ]
  },
  "ub_1_38": {
    id: "ub_1_38", code: "ÜB 1.38", title: "Ein Fest im Süden: Almabtrieb (ÜB 10a)",
    src: "assets/audio/NWn_A2_UeB_Audio_1-038.mp3",
    transcript: [
      { sp: "Text", txt: "Herbst in den Bergen!", start: 2.0, end: 4.1 },
      { sp: "Text", txt: "In den Dörfern in Deutschland, Österreich und der Schweiz feiern die Menschen jedes Jahr im September den Almabtrieb.", start: 4.2, end: 11.2 },
      { sp: "Text", txt: "Im Sommer sind viele Kühe nicht im Dorf im Stall, sondern oben in den Bergen auf der Alm.", start: 11.8, end: 17.8 },
      { sp: "Text", txt: "Dort haben sie viel Platz und können sich mehr bewegen.", start: 18.0, end: 21.6 },
      { sp: "Text", txt: "Die Natur ist gut für die Kühe und die Milch schmeckt dann viel besser.", start: 21.6, end: 25.6 },
      { sp: "Text", txt: "Vor dem Winter und dem Schnee müssen die Kühe wieder zurück ins Dorf.", start: 26.2, end: 30.2 },
      { sp: "Text", txt: "Wenn der Sommer gut war und alle Kühe gesund aus den Bergen zurückkommen, tragen die Kühe Blumen und Glocken.", start: 30.2, end: 36.8 },
      { sp: "Text", txt: "Besuchen Sie uns! Der Almabtrieb ist ein Erlebnis für die ganze Familie.", start: 37.0, end: 42.6 }
    ]
  },
  "ub_1_39": {
    id: "ub_1_39", code: "ÜB 1.39", title: "Rückblick R3: Veranstaltungstipp 1 · Altstadtfest",
    src: "assets/audio/NWn_A2_UeB_Audio_1-039.mp3",
    transcript: [
      { sp: "Tipp 1", txt: "Haben Sie am Wochenende noch nichts vor? Dann besuchen Sie doch das Altstadtfest:", start: 3.6, end: 9.0 },
      { sp: "Tipp 1", txt: "Samstag und Sonntag von 12 bis 22 Uhr.", start: 9.0, end: 13.0 },
      { sp: "Tipp 1", txt: "Feiern Sie mit und genießen Sie Musik, Tanz, Theater und gutes Essen.", start: 13.2, end: 18.5 },
      { sp: "Tipp 1", txt: "Die Straßenbahn Nummer 16 fährt direkt zum Fest.", start: 18.5, end: 22.4 }
    ]
  },
  "ub_1_40": {
    id: "ub_1_40", code: "ÜB 1.40", title: "Rückblick R3: Veranstaltungstipp 2 · Chiemsee-Festival",
    src: "assets/audio/NWn_A2_UeB_Audio_1-040.mp3",
    transcript: [
      { sp: "Tipp 2", txt: "Das Wetter ist fantastisch, genau richtig für einen Besuch auf dem Chiemsee-Festival.", start: 3.2, end: 8.8 },
      { sp: "Tipp 2", txt: "Heute spielen dort die Bands LaBrassBanda und Gentleman.", start: 9.0, end: 12.8 },
      { sp: "Tipp 2", txt: "Es gibt noch Karten für 34 Euro an der Abendkasse.", start: 12.8, end: 16.4 },
      { sp: "Tipp 2", txt: "Um 20 Uhr geht‘s los!", start: 16.4, end: 18.6 }
    ]
  }
};

const VIDEO_SCENES = [
  {
    id: "vid_9",
    nr: 9,
    title: "Schlechte Laune",
    ref: "KB 13a–c",
    duration: "02:04",
    src: "assets/videos/NWn_A2_Film_009_UT.mp4",
    allangoUrl: "https://www.allango.net/product/MAXP-607162/aug/978-3-12-607162-8?page=50&id=978-3-12-607162-8%2F1047toc20214&type=video",
    lines: [
      { sp: "Bea", txt: "Warum hast du eigentlich so schlechte Laune?", start: 18.8, end: 21.6 },
      { sp: "Max", txt: "Ich hatte heute eine Prüfung und die war total schwer.", start: 21.6, end: 25.4 },
      { sp: "Bea", txt: "Das sagst du immer, wenn du Prüfungen hast, und am Ende bekommst du meistens eine gute Note.", start: 25.6, end: 30.8 },
      { sp: "Max", txt: "Und außerdem hab‘ ich gerade total wenig Geld.", start: 30.8, end: 34.4 },
      { sp: "Luca", txt: "Wenn du Geld brauchst, dann such dir doch einen anderen Job.", start: 35.4, end: 38.8 },
      { sp: "Max", txt: "Ja, aber was für einen Job?", start: 38.8, end: 41.8 },
      { sp: "Luca", txt: "Für Studenten gibt es doch genug Jobs: Verkäufer, Fahrer, Kellner …", start: 41.8, end: 49.4 },
      { sp: "Max", txt: "Ja, es ist nicht so einfach. Mal sehen. Was ist eigentlich mit euch los? Auch schlechte Laune?", start: 49.4, end: 56.6 },
      { sp: "Bea", txt: "Ja, ich habe heute mein Handy verloren.", start: 56.6, end: 59.8 },
      { sp: "Luca", txt: "Oh nein! Wie ist das denn passiert?", start: 60.4, end: 62.8 },
      { sp: "Bea", txt: "Ich habe keine Ahnung. Ich weiß es nicht. Ich bin mit dem Fahrrad nach Hause gefahren. Das Handy war in meiner Jackentasche und jetzt ist es weg. So ein Mist!", start: 62.8, end: 74.2 },
      { sp: "Luca", txt: "Oh Mann, das ist ja blöd! Ich hatte heute auch einen schlimmen Tag!", start: 74.8, end: 80.6 },
      { sp: "Max", txt: "Warum denn?", start: 80.6, end: 82.0 },
      { sp: "Luca", txt: "Ich hatte eine Diskussion mit meiner Chefin. Ich bin immer ein bisschen nervös, wenn ich einen Termin mit ihr habe. Ich habe ein paar Vorschläge gemacht, was wir verändern können. Aber immer, wenn wir diskutieren, hab‘ ich das Gefühl, sie hört mir gar nicht richtig zu. Das nervt echt!", start: 82.0, end: 102.6 },
      { sp: "Anna", txt: "Und mich nervt, dass ihr hier alle nichts macht und euch beschwert und nichts passiert. Hier ist so ein Chaos. Ihr räumt nie auf! Los, helft mir mal. Ach Bea, dein Handy habe ich übrigens auch gefunden.", start: 102.6, end: 115.6 },
      { sp: "Bea", txt: "Mein Handy! Wo war das denn? Danke! Oh, cool!", start: 115.6, end: 120.2 }
    ]
  },
  {
    id: "vid_10",
    nr: 10,
    title: "Alles wieder gut!",
    ref: "KB 14a–b",
    duration: "00:41",
    src: "assets/videos/NWn_A2_Film_010_UT.mp4",
    allangoUrl: "https://www.allango.net/product/MAXP-607162/aug/978-3-12-607162-8?page=50&id=978-3-12-607162-8%2F1048toc20215&type=video",
    lines: [
      { sp: "Max", txt: "Ach, eigentlich macht das ja Spaß, wenn wir zusammen aufräumen.", start: 25.5, end: 29.8 },
      { sp: "Bea", txt: "Ja, stimmt. Es ist gar nicht schlimm.", start: 29.8, end: 32.5 },
      { sp: "Anna", txt: "Dann können wir das ja in Zukunft einmal pro Woche alle zusammen machen.", start: 32.5, end: 36.2 },
      { sp: "Luca", txt: "Gute Idee.", start: 36.5, end: 38.6 }
    ]
  },
  {
    id: "vid_11",
    nr: 11,
    title: "Die Nachricht",
    ref: "KB 15a",
    duration: "00:48",
    src: "assets/videos/NWn_A2_Film_011_UT.mp4",
    allangoUrl: "https://www.allango.net/product/MAXP-607162/aug/978-3-12-607162-8?page=50&id=978-3-12-607162-8%2F1049toc20216&type=video",
    lines: [
      { sp: "Bea", txt: "Oh, Jan hat Geburtstag.", start: 15.6, end: 18.0 },
      { sp: "Luca", txt: "Und er macht eine Party. Super! Da gehen wir hin, oder?", start: 18.8, end: 23.4 },
      { sp: "Anna", txt: "Ja, klar. Aber was schenken wir ihm?", start: 23.4, end: 25.8 },
      { sp: "Bea", txt: "Ein Buch? Er liest gern, oder?", start: 25.8, end: 28.6 },
      { sp: "Max", txt: "Oder Fußballtickets? Er liebt Fußball!", start: 28.6, end: 31.6 },
      { sp: "Bea", txt: "Stimmt!", start: 31.6, end: 32.8 },
      { sp: "Anna", txt: "Oder ein cooles T-Shirt?", start: 32.8, end: 34.8 },
      { sp: "Luca", txt: "Kommt, wir gehen los und wir kaufen etwas.", start: 34.8, end: 38.2 }
    ]
  },
  {
    id: "vid_rc4",
    nr: "R1 (Redemittelclip)",
    title: "Freude oder Bedauern ausdrücken",
    ref: "KB 8b",
    duration: "00:59",
    allangoUrl: "https://www.allango.net/product/MAXP-607162/aug/978-3-12-607162-8?page=47&id=978-3-12-607162-8%2F1061toc20228&type=video",
    lines: [
      { sp: "Anna", txt: "Wow, das ist ja toll!" },
      { sp: "Max", txt: "Was denn?" },
      { sp: "Anna", txt: "Ich habe eine Reise nach Dresden gewonnen." },
      { sp: "Luca", txt: "Das gibt‘s doch gar nicht. Was für ein Glück!" },
      { sp: "Anna", txt: "Ja, ich freue mich riesig!" },
      { sp: "Bea", txt: "Zeig mal. Ich glaube, das ist nur Werbung." },
      { sp: "Anna", txt: "Was? Das darf doch nicht wahr sein!" },
      { sp: "Bea", txt: "Doch, schau mal hier. „Reservieren Sie noch heute Ihre Reise und überweisen Sie das Geld auf folgendes Konto, blablabla.“ Das tut mir leid, aber das ist kein Gewinn." },
      { sp: "Anna", txt: "Das ist ja schade!" },
      { sp: "Luca", txt: "So ein Pech!" },
      { sp: "Max", txt: "Aber das macht doch nichts! Wir können auch einfach so nach Dresden fahren." },
      { sp: "Anna", txt: "Au ja!" },
      { sp: "Bea", txt: "Ja, gute Idee!" },
      { sp: "Luca", txt: "Ja, prima." }
    ]
  },
  {
    id: "vid_g9_11",
    nr: "9–11",
    title: "Die Netzwerk-WG: Szenen 9–11 komplett (V09–11)",
    ref: "KB 3d · Gesamtfilm",
    duration: "03:13",
    src: "assets/videos/NWn_A2_Film_009-011_UT.mp4",
    allangoUrl: "https://www.allango.net/product/MAXP-607162/aug/978-3-12-607162-8?page=44&id=978-3-12-607162-8%2F1046toc20213&type=video",
    lines: [
      { sp: "Bea [Sz. 9]", txt: "Warum hast du eigentlich so schlechte Laune?", start: 18.8, end: 21.6 },
      { sp: "Max", txt: "Ich hatte heute eine Prüfung und die war total schwer.", start: 21.6, end: 25.4 },
      { sp: "Bea", txt: "Das sagst du immer, wenn du Prüfungen hast, und am Ende bekommst du meistens eine gute Note.", start: 25.6, end: 30.8 },
      { sp: "Max", txt: "Und außerdem hab‘ ich gerade total wenig Geld.", start: 30.8, end: 34.4 },
      { sp: "Luca", txt: "Wenn du Geld brauchst, dann such dir doch einen anderen Job.", start: 35.4, end: 38.8 },
      { sp: "Max", txt: "Ja, aber was für einen Job?", start: 38.8, end: 41.8 },
      { sp: "Luca", txt: "Für Studenten gibt es doch genug Jobs: Verkäufer, Fahrer, Kellner …", start: 41.8, end: 49.4 },
      { sp: "Max", txt: "Ja, es ist nicht so einfach. Mal sehen. Was ist eigentlich mit euch los? Auch schlechte Laune?", start: 49.4, end: 56.6 },
      { sp: "Bea", txt: "Ja, ich habe heute mein Handy verloren.", start: 56.6, end: 59.8 },
      { sp: "Luca", txt: "Oh nein! Wie ist das denn passiert?", start: 60.4, end: 62.8 },
      { sp: "Bea", txt: "Ich habe keine Ahnung. Ich weiß es nicht. Ich bin mit dem Fahrrad nach Hause gefahren. Das Handy war in meiner Jackentasche und jetzt ist es weg. So ein Mist!", start: 62.8, end: 74.2 },
      { sp: "Luca", txt: "Oh Mann, das ist ja blöd! Ich hatte heute auch einen schlimmen Tag!", start: 74.8, end: 80.6 },
      { sp: "Max", txt: "Warum denn?", start: 80.6, end: 82.0 },
      { sp: "Luca", txt: "Ich hatte eine Diskussion mit meiner Chefin. Ich bin immer ein bisschen nervös, wenn ich einen Termin mit ihr habe. Ich habe ein paar Vorschläge gemacht, was wir verändern können. Aber immer, wenn wir diskutieren, hab‘ ich das Gefühl, sie hört mir gar nicht richtig zu. Das nervt echt!", start: 82.0, end: 102.6 },
      { sp: "Anna", txt: "Und mich nervt, dass ihr hier alle nichts macht und euch beschwert und nichts passiert. Hier ist so ein Chaos. Ihr räumt nie auf! Los, helft mir mal. Ach Bea, dein Handy habe ich übrigens auch gefunden.", start: 102.6, end: 115.6 },
      { sp: "Bea", txt: "Mein Handy! Wo war das denn? Danke! Oh, cool!", start: 115.6, end: 120.2 },
      { sp: "Max [Sz. 10]", txt: "Ach, eigentlich macht das ja Spaß, wenn wir zusammen aufräumen.", start: 142.5, end: 146.8 },
      { sp: "Bea", txt: "Ja, stimmt. Es ist gar nicht schlimm.", start: 146.8, end: 149.5 },
      { sp: "Anna", txt: "Dann können wir das ja in Zukunft einmal pro Woche alle zusammen machen.", start: 149.5, end: 153.2 },
      { sp: "Luca", txt: "Gute Idee.", start: 153.5, end: 155.6 },
      { sp: "Bea [Sz. 11]", txt: "Oh, Jan hat Geburtstag.", start: 160.8, end: 163.2 },
      { sp: "Luca", txt: "Und er macht eine Party. Super! Da gehen wir hin, oder?", start: 164.0, end: 168.6 },
      { sp: "Anna", txt: "Ja, klar. Aber was schenken wir ihm?", start: 168.6, end: 171.0 },
      { sp: "Bea", txt: "Ein Buch? Er liest gern, oder?", start: 171.0, end: 173.8 },
      { sp: "Max", txt: "Oder Fußballtickets? Er liebt Fußball!", start: 173.8, end: 176.8 },
      { sp: "Bea", txt: "Stimmt!", start: 176.8, end: 178.0 },
      { sp: "Anna", txt: "Oder ein cooles T-Shirt?", start: 178.0, end: 180.0 },
      { sp: "Luca", txt: "Kommt, wir gehen los und wir kaufen etwas.", start: 180.0, end: 183.4 }
    ]
  }
];

const GRAMMAR_CARDS = {
  "g_wenn": {
    id: "g_wenn",
    title: "1. Nebensatz mit wenn",
    subtitle: "KB S. 44 & S. 51 — Bedingungen und wiederkehrende Situationen",
    headers: ["Position / Teil", "Reihenfolge 1: Hauptsatz + Nebensatz", "Reihenfolge 2: Nebensatz + Hauptsatz"],
    rows: [
      ["Teil 1", "Ich bin nervös,", "Wenn ich eine Prüfung habe,"],
      ["Teil 2", "wenn ich eine Prüfung habe.", "(dann) bin ich nervös."],
      ["Beispiel 2", "Ich bin glücklich, wenn ich mit Freunden feiern kann.", "Wenn ich mit Freunden feiern kann, (dann) bin ich glücklich."],
      ["Beispiel 3", "Ich habe Angst, wenn ich einen Horrorfilm sehe.", "Wenn ich einen Horrorfilm sehe, (dann) habe ich Angst."]
    ],
    notes: [
      "Im Nebensatz mit „wenn“ steht das konjugierte Verb ganz am Satzende.",
      "Steht der wenn-Satz zuerst, steht im Hauptsatz das konjugierte Verb direkt nach dem Komma (oder nach „dann“)."
    ]
  },
  "g_weil_dass_wenn": {
    id: "g_weil_dass_wenn",
    title: "2. Nebensätze mit weil, dass und wenn",
    subtitle: "ÜB S. 121 (3f) — Bedeutung und Verbstellung",
    headers: ["Konjunktion", "Funktion", "Beispielsatz (Verb am Ende!)"],
    rows: [
      ["wenn", "Bedingung / Zeit („immer, wenn“)", "Wenn er traurig ist, spricht er immer mit einem Freund."],
      ["weil", "Grund / Begründung („Warum?“)", "Er ist traurig, weil Mona ihn nicht angerufen hat."],
      ["dass", "Aussage / Meinung / Hoffnung nach Verben (sagen, hoffen, finden …)", "Felix hofft, dass er die Prüfung besteht."]
    ],
    notes: [
      "Alle drei Konjunktionen (weil, dass, wenn) leiten einen Nebensatz ein: das konjugierte Verb steht am Satzende."
    ]
  },
  "g_reflexiv": {
    id: "g_reflexiv",
    title: "3. Reflexive Verben",
    subtitle: "KB S. 46 & S. 51 · ÜB S. 123 — Verben mit Reflexivpronomen",
    headers: ["Pronomen", "Präsens (sich freuen)", "Beispielsatz"],
    rows: [
      ["ich", "freue mich", "Ich erinnere mich gern an die Party."],
      ["du", "freust dich", "Hast du dich schon entschieden?"],
      ["er / es / sie", "freut sich", "Mein Nachbar ärgert sich, wenn wir laut sind."],
      ["wir", "freuen uns", "Treffen wir uns heute Abend?"],
      ["ihr", "freut euch", "Habt ihr euch gar nicht getroffen?"],
      ["sie / Sie", "freuen sich", "Die Gäste unterhalten sich gut."]
    ],
    notes: [
      "Nur in der 3. Person (er/es/sie & sie/Sie) unterscheidet sich das Reflexivpronomen „sich“ vom Personalpronomen.",
      "Weitere reflexive Verben: sich ärgern (über), sich ausruhen, sich bedanken (bei/für), sich entscheiden (für), sich entschuldigen, sich erinnern (an), sich interessieren (für), sich langweilen, sich streiten (mit), sich treffen (mit), sich unterhalten (mit), sich verabschieden, sich wohlfühlen."
    ]
  }
};

const REDEMITTEL_CARDS = {
  "r_gefuehle": {
    id: "r_gefuehle",
    title: "1. Über Gefühle sprechen (KB S. 51)",
    groups: [
      {
        h: "Gefühle ausdrücken",
        list: [
          "Ich bin glücklich / unglücklich / nervös / traurig / genervt / sauer, wenn …",
          "Wenn …, freue ich mich.",
          "Wenn …, habe ich Angst."
        ]
      }
    ]
  },
  "r_glueckwunsch": {
    id: "r_glueckwunsch",
    title: "2. Glückwünsche aussprechen & sich bedanken (KB 4a–b, S. 51)",
    groups: [
      {
        h: "Glückwünsche aussprechen",
        list: [
          "Viel Glück! / Alles Gute! / Alles Liebe!",
          "Wir gratulieren dir/euch/Ihnen sehr herzlich zu …",
          "Herzlichen Glückwunsch zur Hochzeit / zum Geburtstag / zu …",
          "Wir wünschen euch für die Zukunft, dass …"
        ]
      },
      {
        h: "Sich bedanken",
        list: [
          "Danke! / Danke sehr! / Danke schön für …!",
          "Herzlichen Dank für die Glückwünsche und Geschenke zu unserer Hochzeit / zu meinem Geburtstag / zu …",
          "Tausend Dank für die Einladung zu …"
        ]
      }
    ]
  },
  "r_freude_bedauern": {
    id: "r_freude_bedauern",
    title: "3. Freude, Bedauern & Beruhigen (KB 8b–c, S. 51)",
    groups: [
      {
        h: "Freude ausdrücken",
        list: [
          "Das gibt’s doch nicht!",
          "Ich freue mich auch!",
          "Das ist ja toll!",
          "Ich freue mich riesig.",
          "So ein Glück!"
        ]
      },
      {
        h: "Bedauern ausdrücken",
        list: [
          "Schade!",
          "Das tut mir (wirklich) leid.",
          "So ein Pech!",
          "Entschuldige, das darf doch nicht wahr sein!"
        ]
      },
      {
        h: "Beruhigen",
        list: [
          "Das macht (doch) nichts.",
          "Keine Sorge. Es geht schon wieder.",
          "Hauptsache, wir feiern jetzt.",
          "Es ist alles okay."
        ]
      },
      {
        h: "Gut gesagt: Wie unangenehm! (KB 8c)",
        list: [
          "Oh, ist das peinlich! — Ist nicht so schlimm.",
          "Das ist mir so unangenehm. — Schon gut.",
          "Das tut mir schrecklich leid."
        ]
      }
    ]
  },
  "r_veranstaltung": {
    id: "r_veranstaltung",
    title: "4. Über ein Ereignis / eine Veranstaltung sprechen (KB S. 48 & S. 51)",
    groups: [
      {
        h: "Veranstaltungen beschreiben",
        list: [
          "… ist bekannt für …",
          "… findet immer im Juni/Herbst/… statt.",
          "… Menschen besuchen die Veranstaltung.",
          "Man kann dort … sehen/machen/essen/hören/…",
          "Es gibt dort (immer) …",
          "… endet mit …",
          "… macht (sicher) Spaß, weil …",
          "Das Fest / Die Veranstaltung ist kostenlos. / Ein Ticket kostet …"
        ]
      }
    ]
  }
};

// Helper for inline audio players when a task has 3 or 4 audio tracks
function extraAudioHtml(trackId, ctxKey) {
  const t = AUDIO_TRACKS[trackId];
  if (!t) return "";
  const esc = (s) => String(s || "").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#39;");
  const transHtml = t.transcript.map(line =>
    `<div class="t-line" data-speak-line="${esc(line.txt)}" title="Klicken zum Vorlesen"><span class="t-sp">${esc(line.sp || "Sprecher")}:</span><span>${esc(line.txt)}</span></div>`
  ).join("");
  return `<div class="audio-box" data-audio-box="${esc(ctxKey)}" data-track-id="${esc(trackId)}">
    <div class="audio-row">
      <button type="button" class="audio-play-btn" data-audio-action="toggle">▶ Play</button>
      <button type="button" class="audio-mini-btn" data-audio-action="rew" title="5 Sekunden zurück">-5s</button>
      <div class="audio-meta">${esc(t.code)} · ${esc(t.title)}</div>
      <input type="range" class="audio-seek" min="0" max="100" value="0" step="0.5" aria-label="Audio-Position" />
      <span class="audio-time">0:00 / --:--</span>
      <button type="button" class="audio-mini-btn" data-audio-action="speed" data-rate="1">1.0×</button>
      <button type="button" class="audio-mini-btn" data-audio-action="transcript">Transkript</button>
    </div>
    <div class="audio-fallback-note">MP3-Datei lokal nicht gefunden — Vorlesen über deutsche Sprachausgabe (Transkript) aktiv.</div>
    <div class="transcript-panel hidden">${transHtml}</div>
  </div>`;
}

// ============================================================================
// MODULES & INTERACTIVE TASKS (KURSBUCH + ÜBUNGSBUCH UNIFIED)
// ============================================================================

const MOD1 = {
  id: "mod1",
  short: "1. Ereignisse & Gefühle",
  title: "Modul 1 · Los geht’s! & Ich bin glücklich, wenn … (KB S. 42–44 · ÜB S. 118–121)",
  sub: "Besondere Ereignisse, Gefühle beschreiben & Nebensätze mit wenn (weil, dass, wenn)",
  tasks: [
    {
      id: "kb_1a", source: "KB", badge: "KB 1a", title: "Fotos beschreiben & Ereignis zuordnen",
      instruction: "Betrachten Sie die sechs Fotos A–F und ordnen Sie jedes Ereignis dem passenden Foto zu.",
      images: [
        { src: "assets/kap4_v2/kb_1a_A.webp", caption: "A · Brautpaar", size: "sm" },
        { src: "assets/kap4_v2/kb_1a_B.webp", caption: "B · Kollegen & Gebäck", size: "sm" },
        { src: "assets/kap4_v2/kb_1a_C.webp", caption: "C · Kind mit Schultüte", size: "sm" },
        { src: "assets/kap4_v2/kb_1a_D.webp", caption: "D · Storch & Babykleidung", size: "sm" },
        { src: "assets/kap4_v2/kb_1a_E.webp", caption: "E · Marathon-Medaillen", size: "sm" },
        { src: "assets/kap4_v2/kb_1a_F.webp", caption: "F · Autoschlüssel & Karte", size: "sm" }
      ],
      type: "book-two-col",
      options: ["A", "B", "C", "D", "E", "F"],
      rightCol: [
        { k: "A", txt: "die Ringe | das Fest | das Paar | das Brautkleid | glücklich | lieben" },
        { k: "B", txt: "die Firma | die Getränke | die Kollegen | das Gebäck | kennenlernen" },
        { k: "C", txt: "die Schultüte | die Überraschung | der Schulranzen | aufgeregt sein | beginnen" },
        { k: "D", txt: "das Baby | die Babykleidung | süß | gratulieren | der Storch | schmücken" },
        { k: "E", txt: "die Medaille | die Siegerin | der Marathon | stolz sein | laufen | gewinnen" },
        { k: "F", txt: "das Auto | der Führerschein | nervös sein | die Prüfung bestehen" }
      ],
      items: [
        { q: "1. die Hochzeit", ans: "A" },
        { q: "2. neu in der Firma", ans: "B" },
        { q: "3. der erste Schultag", ans: "C" },
        { q: "4. die Geburt von einem Kind", ans: "D" },
        { q: "5. der erste Platz", ans: "E" },
        { q: "6. die Führerscheinprüfung", ans: "F" }
      ],
      solutionText: "KB 1a: A die Hochzeit · B neu in der Firma · C der erste Schultag · D die Geburt von einem Kind · E der erste Platz · F die Führerscheinprüfung."
    },
    {
      id: "kb_1b", source: "KB", badge: "KB 1b · 🎧 1.29–1.31", title: "Drei Gespräche hören und Fotos zuordnen",
      audioId: "kb_1_29", audioId2: "kb_1_30", audioIds: ["kb_1_29", "kb_1_30", "kb_1_31"],
      stimulusHtml: extraAudioHtml("kb_1_31", "task_kb_1b_3"),
      instruction: "Hören Sie die drei Gespräche (1.29, 1.30, 1.31). Zu welchen Fotos aus 1a passen sie?",
      type: "book-horizontal",
      options: ["A", "B", "C", "D", "E", "F"],
      items: [
        { label: "Gespräch 1 (KB 1.29)", ans: "E" },
        { label: "Gespräch 2 (KB 1.30)", ans: "C" },
        { label: "Gespräch 3 (KB 1.31)", ans: "B" }
      ],
      solutionText: "KB 1b: Gespräch 1 → Foto E (Marathon) · Gespräch 2 → Foto C (erster Schultag) · Gespräch 3 → Foto B (neu in der Firma)."
    },
    {
      id: "kb_1c", audioIds: ["kb_1_29","kb_1_30","kb_1_31"], source: "KB", badge: "KB 1c · 🎧 1.29–1.31", title: "Welche Wörter hören Sie? Prüfen Sie pro Gespräch",
      instruction: "Wählen Sie aus, welche Wörter von den Fotos in den drei Gesprächen vorkommen.",
      type: "choice",
      items: [
        {
          q: "Gespräch 1 (Foto E — Marathon):",
          opts: [
            "alle Wörter von Foto E (Medaille, Siegerin, Marathon, stolz sein, laufen, gewinnen)",
            "nur „der Marathon“ und „laufen“",
            "nur „die Medaille“"
          ],
          ans: "alle Wörter von Foto E (Medaille, Siegerin, Marathon, stolz sein, laufen, gewinnen)"
        },
        {
          q: "Gespräch 2 (Foto C — Erster Schultag):",
          opts: [
            "alle Wörter von Foto C (Schultüte, Überraschung, Schulranzen, aufgeregt sein, beginnen)",
            "nur „die Schultüte“ und „aufgeregt sein“",
            "keine der Wörter"
          ],
          ans: "alle Wörter von Foto C (Schultüte, Überraschung, Schulranzen, aufgeregt sein, beginnen)"
        },
        {
          q: "Gespräch 3 (Foto B — Neu in der Firma):",
          opts: [
            "die Firma, die Kollegen, die Getränke",
            "nur „kennenlernen“ und „das Gebäck“",
            "alle fünf Wörter von Foto B"
          ],
          ans: "die Firma, die Kollegen, die Getränke"
        }
      ],
      solutionText: "KB 1c (Schlüssel): Gespräch 1: alle Wörter von Foto E · Gespräch 2: alle Wörter von Foto C · Gespräch 3: die Firma, die Kollegen, die Getränke (Gebäck/kennenlernen werden nicht wörtlich genannt; vgl. auch offiziellen Hinweis)."
    },
    {
      id: "kb_2", source: "KB", badge: "KB 2", title: "Und bei Ihnen? Was feiert man auch, was nicht?",
      instruction: "Wählen Sie ein Ereignis aus 1a und berichten Sie darüber (Wer kommt? Was machen die Leute? Gibt es Essen/Musik/Geschenke?).",
      type: "writing",
      promptText: "Bei uns feiert man ... Es kommen ... Die Gäste machen ... Es gibt Essen, Musik und Geschenke: ...",
      solutionText: "KB 2 Beispiel: Bei uns in Indonesien dauert eine Hochzeit oft drei Tage oder länger. Die Gäste bringen Geschenke mit. Es gibt sehr viel Essen, traditionelle Musik und alle tanzen."
    },
    {
      id: "ub_1a", source: "ÜB", badge: "ÜB 1a", title: "Texte lesen und Fotos A–E zuordnen",
      instruction: "Lesen Sie die fünf kurzen Texte (1–5) und ordnen Sie die Fotos A–E zu.",
      images: [
        { src: "assets/kap4_v2/ub_1a_A.webp", caption: "A · Leon ist da!", size: "sm" },
        { src: "assets/kap4_v2/ub_1a_B.webp", caption: "B · Hochzeit im Sommer", size: "sm" },
        { src: "assets/kap4_v2/ub_1a_C.webp", caption: "C · Endlich mobil!", size: "sm" },
        { src: "assets/kap4_v2/ub_1a_D.webp", caption: "D · Geschafft", size: "sm" },
        { src: "assets/kap4_v2/ub_1a_E.webp", caption: "E · Mein erster Monat!", size: "sm" }
      ],
      type: "book-two-col",
      options: ["A", "B", "C", "D", "E"],
      rightCol: [
        { k: "A", txt: "Leon ist da! (Babyhand)" },
        { k: "B", txt: "Hochzeit im Sommer (Brautpaar)" },
        { k: "C", txt: "Endlich mobil! (Autofahren)" },
        { k: "D", txt: "Geschafft (Marathonlauf)" },
        { k: "E", txt: "Mein erster Monat! (Kollegen im Büro)" }
      ],
      items: [
        { q: "1. „Meine Schwester hat im Juli geheiratet. Wir waren in der Kirche und dann haben wir bis drei Uhr morgens gegessen, getanzt und gefeiert. Alle waren da: Familie und Freunde, ungefähr 80 Leute. Das war schön!“", ans: "B" },
        { q: "2. „Tim: Endlich habe ich es geschafft: Ich darf Auto fahren! Jetzt muss ich nur noch viel arbeiten, dann kann ich auch ein Auto kaufen.“", ans: "C" },
        { q: "3. „Otto: Dritter Platz!!! Gestern bin ich beim Stadt-Marathon mitgelaufen und ich habe eine Medaille bekommen! Nächstes Jahr versuche ich es wieder. Vielleicht werde ich dann Erster.“", ans: "D" },
        { q: "4. „Nun bin ich vier Wochen hier! Alle sind nett und helfen mir. Heute habe ich für die Kollegen eine Feier gemacht.“", ans: "E" },
        { q: "5. „Liebe Freunde, vielen Dank für die vielen Glückwünsche und Geschenke zur Geburt von Leon! Wir drei haben uns sehr, sehr, sehr gefreut!!! Die Sachen sind so schön, danke!“", ans: "A" }
      ],
      solutionText: "ÜB 1a: 1B · 2C · 3D · 4E · 5A."
    },
    {
      id: "ub_1b", source: "ÜB", badge: "ÜB 1b", title: "Lesen Sie die Texte noch einmal: Richtig oder falsch?",
      instruction: "Entscheiden Sie zu den Texten aus ÜB 1a: richtig oder falsch?",
      type: "tf",
      items: [
        { q: "1. Die Hochzeit hat drei Tage gedauert.", ans: "falsch" },
        { q: "2. Die Person mit dem Führerschein hat ein Auto gekauft.", ans: "falsch" },
        { q: "3. Der Marathonläufer möchte nie wieder so lange laufen.", ans: "falsch" },
        { q: "4. Die Person ist neu in der Firma.", ans: "richtig" },
        { q: "5. Die Familie hat viele Geschenke bekommen.", ans: "richtig" }
      ],
      solutionText: "ÜB 1b: 1 falsch · 2 falsch · 3 falsch · 4 richtig · 5 richtig."
    },
    {
      id: "ub_1c", source: "ÜB", badge: "ÜB 1c", title: "Sätze mit Wörtern rund um Ereignisse ergänzen",
      instruction: "Ergänzen Sie jeweils das passende Wort.",
      type: "cloze",
      wordBank: ["Prüfung", "stolz", "süß", "aufgeregt"],
      items: [
        { pre: "1. Herzlichen Glückwunsch! Du hast die ", post: " bestanden.", ans: "Prüfung" },
        { pre: "2. Meine Schwester hat jetzt ihren Führerschein. Sie ist sehr ", post: " und erzählt es jedem.", ans: "stolz" },
        { pre: "3. Hast du schon den kleinen Bruder von Lina gesehen? Der ist ja so ", post: ".", ans: "süß" },
        { pre: "4. Was ist denn im Paket? Ich bin schon ganz ", post: ".", ans: "aufgeregt" }
      ],
      solutionText: "ÜB 1c: 1. Prüfung · 2. stolz · 3. süß · 4. aufgeregt."
    },
    {
      id: "ub_2", source: "ÜB", badge: "ÜB 2", title: "Eine Hochzeit beschreiben (Lückentext)",
      instruction: "Ergänzen Sie den Text mit den acht Wörtern aus dem Wortkasten.",
      type: "book-flow",
      wordBank: ["kommen", "feiert", "Gäste", "machen", "Männer", "Tag", "tanzen", "Essen"],
      flowParts: [
        "Bei uns (1) ", { blank: 0, num: "(1)" }, " man eine Hochzeit so: Oft machen die Frauen und die Männer vor dem Hochzeitstag einen Ausflug oder eine Party – die Frauen mit ihren Freundinnen und die (2) ", { blank: 1, num: "(2)" }, " mit ihren Freunden. Zur Hochzeit (3) ", { blank: 2, num: "(3)" }, " Familie und Freunde. Danach gibt es Getränke und viele Leute (4) ", { blank: 3, num: "(4)" }, " Fotos. Dann fahren die (5) ", { blank: 4, num: "(5)" }, " und das Brautpaar zu einem Restaurant. Dort gibt es (6) ", { blank: 5, num: "(6)" }, " und Getränke und man feiert bis spät in der Nacht. Auf Hochzeitsfeiern gibt es oft Reden für das Paar und Spiele. Es gibt auch Musik und alle (7) ", { blank: 6, num: "(7)" }, ". Oft fährt das Paar am nächsten (8) ", { blank: 7, num: "(8)" }, " in Urlaub."
      ],
      items: [
        { ans: "feiert" }, { ans: "Männer" }, { ans: "kommen" }, { ans: "machen" },
        { ans: "Gäste" }, { ans: "Essen" }, { ans: "tanzen" }, { ans: "Tag" }
      ],
      solutionText: "ÜB 2: 1. feiert · 2. Männer · 3. kommen · 4. machen · 5. Gäste · 6. Essen · 7. tanzen · 8. Tag."
    },
    {
      id: "kb_3a", source: "KB", badge: "KB 3a", title: "Welche Gefühle haben Sie in den Situationen A–E?",
      redemittelId: "r_gefuehle",
      instruction: "Betrachten Sie die fünf Fotos A–E und beschreiben Sie Ihre Gefühle mit den Ausdrücken.",
      images: [
        { src: "assets/kap4_v2/kb_3a_A.webp", caption: "A · Prüfungssituation", size: "sm" },
        { src: "assets/kap4_v2/kb_3a_B.webp", caption: "B · Party mit Freunden", size: "sm" },
        { src: "assets/kap4_v2/kb_3a_C.webp", caption: "C · Horrorfilm schauen", size: "sm" },
        { src: "assets/kap4_v2/kb_3a_D.webp", caption: "D · Abschied am Bahnhof", size: "sm" },
        { src: "assets/kap4_v2/kb_3a_E.webp", caption: "E · Im Regen warten", size: "sm" }
      ],
      stimulusHtml: `<div class="note-box"><strong>Gefühle:</strong> glücklich sein · traurig/unglücklich sein · Angst haben · nervös sein · genervt sein</div>`,
      type: "writing",
      promptText: "In Situation A bin ich nervös. In Situation B ...\nIn Situation C ...\nIn Situation D ...\nIn Situation E ...",
      solutionText: "KB 3a Muster: A nervös sein · B glücklich sein · C Angst haben · D traurig / unglücklich sein · E genervt sein."
    },
    {
      id: "kb_3b", source: "KB", badge: "KB 3b", title: "Was passt zusammen? (Nebensatz mit wenn)",
      grammarId: "g_wenn",
      instruction: "Ordnen Sie die Satzteile 1–5 den passenden Fortsetzungen A–E zu.",
      type: "book-two-col",
      options: ["A", "B", "C", "D", "E"],
      rightCol: [
        { k: "A", txt: "wenn ich mit Freunden feiern kann." },
        { k: "B", txt: "bin ich traurig." },
        { k: "C", txt: "wenn ich im Regen warten muss." },
        { k: "D", txt: "dann habe ich Angst." },
        { k: "E", txt: "wenn ich eine Prüfung habe." }
      ],
      items: [
        { q: "1. Ich bin nervös,", ans: "E" },
        { q: "2. Ich bin glücklich,", ans: "A" },
        { q: "3. Wenn ich einen Horrorfilm sehe,", ans: "D" },
        { q: "4. Wenn meine Freundin wegfährt,", ans: "B" },
        { q: "5. Ich bin genervt,", ans: "C" }
      ],
      solutionText: "KB 3b: 1E · 2A · 3D · 4B · 5C."
    },
    {
      id: "kb_3c", source: "KB", badge: "KB 3c", title: "Grammatik-Tabelle: Nebensatz mit wenn ergänzen",
      grammarId: "g_wenn",
      instruction: "Ergänzen Sie die Lücken in der Grammatik-Übersicht (beachten Sie: im wenn-Satz steht das konjugierte Verb am Satzende!).",
      type: "cloze",
      items: [
        { pre: "Hauptsatz + Nebensatz: Wenn ich mit Freunden feiern kann, (dann) ", post: ".", ans: "bin ich glücklich" },
        { pre: "Nebensatz + Hauptsatz: ", post: ", (dann) habe ich Angst.", ans: "Wenn ich einen Horrorfilm sehe" }
      ],
      solutionText: "KB 3c: …, (dann) bin ich glücklich. · Wenn ich einen Horrorfilm sehe, (dann) habe ich Angst."
    },
    {
      id: "kb_3d", source: "KB", badge: "KB 3d · 🎬 9–11", title: "Und Sie? Ergänzen Sie die Sätze mit wenn",
      videoId: "vid_g9_11",
      grammarId: "g_wenn", redemittelId: "r_gefuehle",
      instruction: "Vervollständigen Sie die sechs Sätze frei über sich selbst.",
      type: "writing",
      promptText: "1. Ich bin glücklich, wenn ...\n2. Wenn ich Geburtstag habe, dann ...\n3. Ich bin genervt, wenn ...\n4. Wenn das Wetter schön ist, ...\n5. Ich bin traurig, wenn ...\n6. Wenn ..., muss ich lachen.",
      solutionText: "KB 3d Beispiele: 1. … wenn ich Urlaub habe. · 2. … feiere ich mit meinen Freunden. · 3. … wenn der Bus zu spät kommt. · 4. … gehe ich in den Park. · 5. … wenn meine Freunde wegfahren. · 6. Wenn ich eine gute Komödie sehe, …"
    },
    {
      id: "kb_3e", source: "KB", badge: "KB 3e", title: "Was machen Sie, wenn …? Fragen und antworten",
      grammarId: "g_wenn",
      instruction: "Bilden Sie zu den Situationen Fragen und Antworten im Muster „Was machst du, wenn …?“ — „Wenn …, dann …“.",
      stimulusHtml: `<div class="note-box"><strong>Situationen:</strong> Urlaub haben | zu spät kommen | dein Handy nicht finden | am Nachmittag müde sein | Kopfschmerzen haben | ein Freund / eine Freundin Geburtstag haben | einen Test schreiben müssen | schlechte Laune haben | das Wetter am Wochenende schön sein | zu einer Hochzeit gehen</div>`,
      type: "writing",
      promptText: "Was machst du, wenn du Urlaub hast? — Wenn ich Urlaub habe, besuche ich meine Familie.\nWas machst du, wenn ...",
      solutionText: "KB 3e Lösungsvorschläge:\n• …, wenn du zu spät kommst? Wenn ich zu spät komme, dann entschuldige ich mich.\n• …, wenn du dein Handy nicht findest? Wenn ich mein Handy nicht finde, dann suche ich es.\n• …, wenn du am Nachmittag müde bist? Wenn ich am Nachmittag müde bin, dann schlafe ich eine halbe Stunde.\n• …, wenn du Kopfschmerzen hast? Dann trinke ich ganz viel Wasser.\n• …, wenn ein Freund/eine Freundin Geburtstag hat? Dann kaufe ich ein kleines Geschenk.\n• …, wenn du einen Test schreiben musst? Dann bin ich pünktlich.\n• …, wenn du schlechte Laune hast? Dann bleibe ich zu Hause.\n• …, wenn das Wetter am Wochenende schön ist? Dann gehe ich in den Park.\n• …, wenn du zu einer Hochzeit gehst? Dann ziehe ich ein schönes Kleid an."
    },
    {
      id: "ub_3a_1", source: "ÜB", badge: "ÜB 3a (1)", title: "Emotionen: positiv oder negativ?",
      instruction: "Ordnen Sie alle 10 Ausdrücke der passenden Kategorie zu (positiv 😊 oder negativ ☹️).",
      type: "book-matrix",
      rowsLabel: ["😊 positiv", "☹️ negativ"],
      cols: [
        { label: "Angst haben", ans: "☹️ negativ" },
        { label: "froh sein", ans: "😊 positiv" },
        { label: "traurig sein", ans: "☹️ negativ" },
        { label: "etwas schade finden", ans: "☹️ negativ" },
        { label: "etwas schön finden", ans: "😊 positiv" },
        { label: "unglücklich sein", ans: "☹️ negativ" },
        { label: "etwas cool finden", ans: "😊 positiv" },
        { label: "nervös sein", ans: "☹️ negativ" },
        { label: "glücklich sein", ans: "😊 positiv" },
        { label: "stolz sein", ans: "😊 positiv" }
      ],
      items: [
        { ans: "☹️ negativ" }, { ans: "😊 positiv" }, { ans: "☹️ negativ" }, { ans: "☹️ negativ" }, { ans: "😊 positiv" },
        { ans: "☹️ negativ" }, { ans: "😊 positiv" }, { ans: "☹️ negativ" }, { ans: "😊 positiv" }, { ans: "😊 positiv" }
      ],
      solutionText: "ÜB 3a (1): 😊 froh sein, etwas schön finden, etwas cool finden, glücklich sein, stolz sein · ☹️ Angst haben, traurig sein, etwas schade finden, unglücklich sein, nervös sein."
    },
    {
      id: "ub_3a_2", source: "ÜB", badge: "ÜB 3a (2)", title: "Gespräch mit Gefühlen ergänzen",
      instruction: "Ergänzen Sie die vier Lücken (1)–(4) im Gespräch.",
      type: "book-dialogue",
      wordBank: ["nervös", "glücklich", "traurig", "Angst"],
      dialogueCols: [
        {
          lines: [
            { sp: "○", parts: ["Na, wie geht’s?"] },
            { sp: "●", parts: ["Es geht so. Ich habe gleich eine Präsentation vor 20 Leuten und bin schrecklich ", { blank: 0, num: "(1)" }, "."] },
            { sp: "○", parts: ["Oh, das verstehe ich, aber das schaffst du schon. Aber sag mal, wie geht es denn Fiona?"] },
            { sp: "●", parts: ["Gut! Fiona hat letzte Woche geheiratet. Sie ist sehr ", { blank: 1, num: "(2)" }, "."] },
            { sp: "○", parts: ["Ach, stimmt ja. Und wie geht es Gabriel?"] },
            { sp: "●", parts: ["Na ja, seine Freundin ist gestern nach Australien geflogen und jetzt ist er natürlich ", { blank: 2, num: "(3)" }, ". Aber wie geht es dir denn?"] },
            { sp: "○", parts: ["Nicht so gut. Heute Nachmittag muss ich zum Zahnarzt und ich habe ", { blank: 3, num: "(4)" }, "!"] },
            { sp: "●", parts: ["Du Arme!"] }
          ]
        }
      ],
      items: [
        { ans: "nervös" }, { ans: "glücklich" }, { ans: "traurig" }, { ans: "Angst" }
      ],
      solutionText: "ÜB 3a (2): 1. nervös · 2. glücklich · 3. traurig · 4. Angst."
    },
    {
      id: "ub_3b", source: "ÜB", badge: "ÜB 3b", title: "Was ist Glück? Fotos Ralf, Lena, Maria zuordnen",
      images: [
        { src: "assets/kap4_v2/ub_3b_ralf.webp", caption: "Ralf", size: "sm" },
        { src: "assets/kap4_v2/ub_3b_lena.webp", caption: "Lena", size: "sm" },
        { src: "assets/kap4_v2/ub_3b_maria.webp", caption: "Maria", size: "sm" }
      ],
      instruction: "Ordnen Sie die Satzanfänge 1–4 den passenden Satzenden A–D zu.",
      type: "book-two-col",
      options: ["A", "B", "C", "D"],
      rightCol: [
        { k: "A", txt: "wenn sie Zeit für Bücher hat." },
        { k: "B", txt: "wenn er mit seinem Hund spazieren geht." },
        { k: "C", txt: "geht es Lena sehr gut." },
        { k: "D", txt: "wenn sie shoppen geht." }
      ],
      items: [
        { q: "1. Ralf ist glücklich,", ans: "B" },
        { q: "2. Lena ist froh,", ans: "D" },
        { q: "3. Für Maria ist Glück,", ans: "A" },
        { q: "4. Wenn sie Freunde trifft,", ans: "C" }
      ],
      solutionText: "ÜB 3b: 1B · 2D · 3A · 4C."
    },
    {
      id: "ub_3c", source: "ÜB", badge: "ÜB 3c", title: "Nebensatz mit wenn: Verb einfügen und Satz schreiben",
      grammarId: "g_wenn",
      instruction: "Ergänzen Sie das Verb in Klammern an der richtigen Stelle und schreiben Sie den ganzen Satz.",
      type: "cloze",
      exampleLine: "1. Wenn ich Zeit (haben), gehe ich ins Kino. → Wenn ich Zeit habe, gehe ich ins Kino.",
      items: [
        { pre: "2. Ich bin froh, wenn eine Freundin (mitkommen). → ", post: "", ans: "Ich bin froh, wenn eine Freundin mitkommt." },
        { pre: "3. Nach dem Film gehe ich in ein Restaurant, wenn ich nicht zu müde (sein). → ", post: "", ans: "Nach dem Film gehe ich in ein Restaurant, wenn ich nicht zu müde bin." },
        { pre: "4. Wenn es nicht (regnen), fahre ich mit dem Rad nach Hause. → ", post: "", ans: "Wenn es nicht regnet, fahre ich mit dem Rad nach Hause." }
      ],
      solutionText: "ÜB 3c: 2. Ich bin froh, wenn eine Freundin mitkommt. · 3. Nach dem Film gehe ich in ein Restaurant, wenn ich nicht zu müde bin. · 4. Wenn es nicht regnet, fahre ich mit dem Rad nach Hause."
    },
    {
      id: "ub_3d", source: "ÜB", badge: "ÜB 3d", title: "Viele Fragen: Antworten mit Ja, wenn …",
      grammarId: "g_wenn",
      sideImg: { src: "assets/kap4_v2/ub_3d_roller.webp", caption: "ÜB 3d · Gespräch auf der Straße" },
      instruction: "Antworten Sie auf die Fragen mit „Ja, wenn …“ und den Wörtern in Klammern.",
      type: "cloze",
      exampleLine: "1. Lernen wir morgen Nachmittag zusammen? (nicht arbeiten müssen) → Ja, wenn ich nicht arbeiten muss.",
      items: [
        { pre: "2. Rufst du mich später an? (zu Hause sein) → ", post: "", ans: "Ja, wenn ich zu Hause bin." },
        { pre: "3. Gehen wir am Samstag zusammen wandern? (das Wetter gut sein) → ", post: "", ans: "Ja, wenn das Wetter gut ist." },
        { pre: "4. Holst du mich vom Bahnhof ab? (das Auto von Tom haben können) → ", post: "", ans: "Ja, wenn ich das Auto von Tom haben kann." }
      ],
      solutionText: "ÜB 3d: 2. Ja, wenn ich zu Hause bin. · 3. Ja, wenn das Wetter gut ist. · 4. Ja, wenn ich das Auto von Tom haben kann."
    },
    {
      id: "ub_3e", source: "ÜB", badge: "ÜB 3e", title: "Sätze mit wenn schreiben",
      grammarId: "g_wenn",
      instruction: "Bilden Sie aus den Wortgruppen vollständige Sätze mit wenn.",
      type: "cloze",
      exampleLine: "1. Zeit haben – Sport machen → Wenn ich Zeit habe, mache ich Sport.",
      items: [
        { pre: "2. joggen gehen – das Wetter schön sein → Ich ", post: ".", ans: "gehe joggen, wenn das Wetter schön ist" },
        { pre: "3. es regnet oder schneit – ins Fitness-Studio gehen → Wenn ", post: ".", ans: "es regnet oder schneit, gehe ich ins Fitness-Studio" },
        { pre: "4. Sport machen – gute Laune haben → Wenn ", post: ".", ans: "ich Sport mache, habe ich gute Laune" }
      ],
      solutionText: "ÜB 3e: 2. Ich gehe joggen, wenn das Wetter schön ist. · 3. Wenn es regnet oder schneit, gehe ich ins Fitness-Studio. · 4. Wenn ich Sport mache, habe ich gute Laune."
    },
    {
      id: "ub_3f", source: "ÜB", badge: "ÜB 3f", title: "weil, dass oder wenn? Ergänzen Sie",
      grammarId: "g_weil_dass_wenn",
      sideImg: { src: "assets/kap4_v2/ub_3f_felix.webp", caption: "ÜB 3f · Felix’ Gefühle" },
      instruction: "Ergänzen Sie weil, dass oder wenn (Groß-/Kleinschreibung am Satzanfang beachten!).",
      type: "cloze",
      wordBank: ["weil", "dass", "wenn", "Wenn"],
      items: [
        { pre: "1. Felix sagt, ", post: " er nie Angst hat.", ans: "dass" },
        { pre: "2. Er ist traurig, ", post: " Mona ihn nicht angerufen hat.", ans: "weil", alt: ["wenn"] },
        { pre: "3. ", post: " er traurig ist, spricht er immer mit einem Freund.", ans: "Wenn" },
        { pre: "4. Felix hofft, ", post: " er die Prüfung besteht.", ans: "dass" },
        { pre: "5. Was macht Felix, ", post: " er es nicht schafft?", ans: "wenn" }
      ],
      solutionText: "ÜB 3f: 1. dass · 2. weil (oder: wenn) · 3. Wenn · 4. dass · 5. wenn."
    },
    {
      id: "ub_3g", source: "ÜB", badge: "ÜB 3g", title: "Sätze zu Ende schreiben",
      grammarId: "g_weil_dass_wenn",
      instruction: "Schreiben Sie die drei Satzanfänge mit weil, dass und wenn sinnvoll zu Ende.",
      type: "writing",
      promptText: "1. Ich bin müde, weil ...\n2. Ich hoffe, dass ...\n3. Ich bin froh, wenn ...",
      solutionText: "ÜB 3g Beispiele: 1. Ich bin müde, weil ich gestern spät geschlafen habe. · 2. Ich hoffe, dass morgen die Sonne scheint. · 3. Ich bin froh, wenn wir uns bald wiedersehen."
    }
  ]
};

const MOD2 = {
  id: "mod2",
  short: "2. Glückwünsche & Party",
  title: "Modul 2 · Glückwünsche & Die Geburtstagsparty (KB S. 45–47 · ÜB S. 121–124)",
  sub: "Karten, Einladungen, Anzeigen für Partys & reflexive Verben",
  tasks: [
    {
      id: "kb_4a", source: "KB", badge: "KB 4a", title: "Herzlichen Glückwunsch! Karten A–C den Themen zuordnen",
      redemittelId: "r_glueckwunsch",
      images: [
        { src: "assets/kap4_v2/kb_4a_A.webp", caption: "Karte A · Julia & Nils", size: "md" },
        { src: "assets/kap4_v2/kb_4a_B.webp", caption: "Karte B · Pia und Jan", size: "md" },
        { src: "assets/kap4_v2/kb_4a_C.webp", caption: "Karte C · Liebes Brautpaar", size: "md" }
      ],
      instruction: "Lesen Sie die drei Karten A–C und ordnen Sie sie den Themen 1–4 zu. Welche Karte fehlt?",
      type: "book-horizontal",
      options: ["A", "B", "C", "fehlt"],
      items: [
        { label: "1. Einladung zur Hochzeit", ans: "fehlt" },
        { label: "2. Glückwunschkarte von Gästen", ans: "C" },
        { label: "3. Dankeskarte nach der Hochzeit", ans: "A" },
        { label: "4. Glückwunschkarte und Absage", ans: "B" }
      ],
      solutionText: "KB 4a: 1 fehlt · 2 C · 3 A · 4 B."
    },
    {
      id: "kb_4b", source: "KB", badge: "KB 4b", title: "Ausdrücke aus den Karten ordnen",
      redemittelId: "r_glueckwunsch",
      instruction: "Ordnen Sie die Ausdrücke aus den Karten A–C zu: Glückwünsche aussprechen oder sich bedanken?",
      type: "book-matrix",
      rowQuestions: true,
      colLabels: ["Glückwünsche aussprechen", "sich bedanken"],
      rows: [
        { label: "Wir gratulieren euch sehr herzlich.", ans: "Glückwünsche aussprechen" },
        { label: "Alles Gute!", ans: "Glückwünsche aussprechen" },
        { label: "Herzlichen Glückwunsch zur Hochzeit!", ans: "Glückwünsche aussprechen" },
        { label: "Wir wünschen euch, dass …", ans: "Glückwünsche aussprechen" },
        { label: "Herzlichen Dank für …", ans: "sich bedanken" },
        { label: "Tausend Dank für …", ans: "sich bedanken" }
      ],
      solutionText: "KB 4b: Glückwünsche: Wir gratulieren euch sehr herzlich. / Alles Gute! / Herzlichen Glückwunsch zur Hochzeit! / Wir wünschen euch, dass … · Sich bedanken: Herzlichen Dank für … / Tausend Dank für …"
    },
    {
      id: "kb_4c", source: "KB", badge: "KB 4c", title: "Karte A in Ihrer Sprache erklären",
      instruction: "Ihre Familie hat Karte A bekommen. Schreiben Sie auf (in Ihrer Sprache oder auf Deutsch), was auf der Karte steht.",
      type: "writing",
      promptText: "Auf Karte A bedanken sich Julia und Nils für ...",
      solutionText: "KB 4c Hinweis: Julia und Nils schreiben eine Dankeskarte nach ihrer Hochzeit („Ein Traum“) und bedanken sich herzlich für Blumen, Glückwünsche und Geschenke."
    },
    {
      id: "kb_4d", source: "KB", badge: "KB 4d", title: "Eine Karte oder Mail schreiben (Situation 1, 2 oder 3)",
      redemittelId: "r_glueckwunsch",
      instruction: "Wählen Sie eine der drei Situationen und schreiben Sie eine passende Karte oder E-Mail.",
      stimulusHtml: `<div class="note-box">
        1. Sie schreiben einem Freund / einer Freundin zum Geburtstag und gratulieren ihm/ihr.<br>
        2. Ein Freund / Eine Freundin hat Sie zu einer Geburtstagsparty eingeladen, aber Sie können nicht kommen.<br>
        3. Sie hatten Geburtstag und möchten sich bei Ihren Freunden für die Geschenke bedanken.
      </div>`,
      type: "writing",
      promptText: "Liebe/r ...,\n...",
      solutionText: "KB 4d Muster (Situation 2): Lieber Sam, tausend Dank für deine Einladung zum Geburtstag! Leider kann ich nicht kommen, weil ich arbeiten muss. Ich gratuliere dir aber sehr herzlich und wünsche dir alles Gute und viel Spaß!"
    },
    {
      id: "ub_4a", source: "ÜB", badge: "ÜB 4a", title: "Zwei Mails lesen und ergänzen",
      redemittelId: "r_glueckwunsch",
      instruction: "Ergänzen Sie die beiden Mails mit den Ausdrücken aus dem Wortkasten.",
      type: "book-flow",
      wordBank: ["gratulieren", "viel Spaß", "Für die Zukunft", "Alles Gute", "herzlichen Dank", "Hochzeit"],
      flowParts: [
        "Liebe Nelli,\n(1) ", { blank: 0, num: "(1)" }, " für die Einladung zu deinem Geburtstag. Leider kann ich nicht kommen, weil ich an diesem Wochenende arbeiten muss.\n(2) ", { blank: 1, num: "(2)" }, " zu deinem Geburtstag und (3) ", { blank: 2, num: "(3)" }, ".\nBis bald! Henry\n\n",
        "Liebe Julia, lieber Marcel,\nwir (4) ", { blank: 3, num: "(4)" }, " euch herzlich zu eurer (5) ", { blank: 4, num: "(5)" }, "!\n(6) ", { blank: 5, num: "(6)" }, " wünschen wir euch viel Glück.\nHerzliche Grüße\nLinus und Lars"
      ],
      items: [
        { ans: "herzlichen Dank" }, { ans: "Alles Gute" }, { ans: "viel Spaß" },
        { ans: "gratulieren" }, { ans: "Hochzeit" }, { ans: "Für die Zukunft" }
      ],
      solutionText: "ÜB 4a: 1. herzlichen Dank · 2. Alles Gute · 3. viel Spaß · 4. gratulieren · 5. Hochzeit · 6. Für die Zukunft."
    },
    {
      id: "ub_4b", source: "ÜB", badge: "ÜB 4b · 🎧 1.31–1.34", title: "Monas Einladung & Mailbox-Nachrichten",
      audioId: "ub_1_31", audioId2: "ub_1_32", audioIds: ["ub_1_31", "ub_1_32", "ub_1_33", "ub_1_34"],
      stimulusHtml: `
        <div class="note-box" style="margin-bottom:10px;">
          <strong>Monas Einladung:</strong> „Liebe Freunde, ich werde 25 und das möchte ich mit euch feiern! Wann: Samstag, 11.08., 20 Uhr · Wo: Café Schnitt · Geht das bei euch? Meldet euch bitte bis 5. August.“
        </div>
        ${extraAudioHtml("ub_1_33", "task_ub_4b_3")}
        ${extraAudioHtml("ub_1_34", "task_ub_4b_4")}`,
      instruction: "Hören Sie die vier Mailbox-Nachrichten (1.31–1.34) und wählen Sie die passenden Informationen aus.",
      type: "choice",
      items: [
        {
          q: "1. Ron (ÜB 1.31):",
          opts: [
            "kann erst um 9 Uhr kommen (kommt aus dem Urlaub zurück)",
            "kommt nicht, weil er im Urlaub ist",
            "kommt pünktlich um 20 Uhr"
          ],
          ans: "kann erst um 9 Uhr kommen (kommt aus dem Urlaub zurück)"
        },
        {
          q: "2. Anja (ÜB 1.32):",
          opts: [
            "kommt und fragt, ob sie Patrick mitbringen darf",
            "kommt leider nicht, weil Patrick zu Besuch ist",
            "kann erst um 22 Uhr kommen"
          ],
          ans: "kommt und fragt, ob sie Patrick mitbringen darf"
        },
        {
          q: "3. Emma (ÜB 1.33):",
          opts: [
            "kommt nicht, weil ihr Vater seinen 60. Geburtstag feiert",
            "kommt mit ihrem Vater zusammen",
            "kommt, aber bleibt nicht lange"
          ],
          ans: "kommt nicht, weil ihr Vater seinen 60. Geburtstag feiert"
        },
        {
          q: "4. Tom (ÜB 1.34):",
          opts: [
            "kommt, aber nur bis 10 Uhr, weil er noch arbeiten muss",
            "kommt erst nach der Arbeit um 10 Uhr",
            "sagt komplett ab, weil er arbeitet"
          ],
          ans: "kommt, aber nur bis 10 Uhr, weil er noch arbeiten muss"
        }
      ],
      solutionText: "ÜB 4b: 1. Ron: erst um 9 Uhr (aus Urlaub zurück) · 2. Anja: kommt, fragt ob Patrick mitkommen kann · 3. Emma: kommt nicht (Vater feiert 60. Geburtstag) · 4. Tom: kommt bis ca. 10 Uhr (muss arbeiten)."
    },
    {
      id: "ub_4c", source: "ÜB", badge: "ÜB 4c", title: "Schreiben Sie Mona eine Nachricht",
      redemittelId: "r_glueckwunsch",
      instruction: "Bedanken Sie sich für Monas Einladung und schreiben Sie, dass Sie kommen können.",
      type: "writing",
      promptText: "Liebe Mona,\nvielen Dank für ...",
      solutionText: "ÜB 4c Lösungsmuster: Liebe Mona, vielen Dank für die Einladung. Ich freue mich sehr und komme sehr gern. Bis Samstag!"
    },
    {
      id: "ub_5", source: "ÜB", badge: "ÜB 5", title: "Welche Anzeige passt für wen?",
      instruction: "Lesen Sie die drei Wünsche (1–3) und ordnen Sie die Anzeigen A–D zu. Eine Anzeige bleibt übrig.",
      stimulusHtml: `<div class="bk-dlg-cols" style="margin-bottom:12px;">
        <div class="bk-dlg-col">
          <div class="bk-dlg-col-head">A · Feiern und essen – mal anders!</div>
          <div>Machen Sie mit uns eine Stadtführung und genießen Sie Spezialitäten in vier Restaurants. Beginn immer freitags um 18:00 Uhr.</div>
        </div>
        <div class="bk-dlg-col">
          <div class="bk-dlg-col-head">B · Kochschule Nasch</div>
          <div>Firmenfeiern, Feste und Events? Wir bieten nicht nur Kochkurse. Bei uns können Sie auch feiern und wir kochen für Sie.</div>
        </div>
        <div class="bk-dlg-col">
          <div class="bk-dlg-col-head">C · Stadtteilzentrum CORI</div>
          <div>Sie brauchen einen Partyraum, aber er soll nicht so teuer sein? Mieten Sie unseren Partyraum mit Küche. Sie bereiten alles vor und putzen nach der Party die Räume.</div>
        </div>
        <div class="bk-dlg-col">
          <div class="bk-dlg-col-head">D · Genießen – Reden – Feiern</div>
          <div>Unser Café ist klein, aber fein. Wir backen selbst und mit Liebe. Gerne bedienen wir Sie und Ihre Gäste auch in unserem Garten.</div>
        </div>
      </div>`,
      type: "book-two-col",
      options: ["A", "B", "C", "D"],
      rightCol: [
        { k: "A", txt: "Stadtführung & Essen (freitags 18 Uhr)" },
        { k: "B", txt: "Kochschule Nasch (Firmenfeiern mit Kochen)" },
        { k: "C", txt: "Stadtteilzentrum CORI (günstiger Partyraum mit Küche)" },
        { k: "D", txt: "Café mit selbst gebackenem Kuchen & Garten" }
      ],
      items: [
        { q: "1. Ramon möchte eine Geburtstagsparty machen. Er sucht einen Raum für die Feier. Er möchte das Essen und die Getränke selbst mitbringen. Dann ist es günstiger.", ans: "C" },
        { q: "2. Lenas Oma wird 70 Jahre alt. Das möchte die Familie an einem Nachmittag feiern. Sie möchten draußen sitzen und es soll Kaffee und Kuchen geben.", ans: "D" },
        { q: "3. Caro arbeitet in einer Firma und sucht einen Raum für die Weihnachtsfeier. Auf der Feier gibt es Reden, Essen und Getränke für alle. Die Feier soll von 17:00 bis 21:00 Uhr gehen.", ans: "B" }
      ],
      solutionText: "ÜB 5: 1C · 2D · 3B (Anzeige A bleibt übrig)."
    },
    {
      id: "kb_5a", source: "KB", badge: "KB 5a", title: "Wo und wie feiern Sie Ihren Geburtstag?",
      instruction: "Sammeln Sie eigene Ideen zu Wo?, Wann?, Wer? und Was? und schreiben Sie kurze Sätze.",
      stimulusHtml: `<div class="note-box"><strong>Ideen aus KB 5a:</strong> Wo? zu Hause / im Club / im Restaurant / im Park · Wann? am Wochenende / abends / am Nachmittag · Wer? mit der Familie / Freunden / Kollegen · Was? etwas mitbringen / kochen / Essen bestellen / tanzen / Musik spielen</div>`,
      type: "writing",
      promptText: "Wenn ich Geburtstag habe, feiere ich mit ... Wir ...",
      solutionText: "KB 5a Beispiel: Wenn ich Geburtstag habe, feiere ich am Wochenende zu Hause oder im Park mit Freunden und meiner Familie. Alle bringen etwas zu essen mit und wir hören Musik."
    },
    {
      id: "kb_5b", source: "KB", badge: "KB 5b · 🎧 1.32", title: "Gespräch von Tim und Alia: Problem & Plan",
      audioId: "kb_1_32",
      instruction: "Hören Sie das Gespräch (Track 1.32). Was ist Tims Problem und was machen Tim und Alia?",
      type: "choice",
      items: [
        {
          q: "1. Was ist Tims Problem?",
          opts: [
            "Er ist spät dran, weiß noch keinen Termin/Ort und kann wegen des Nachbarn nicht zu Hause feiern.",
            "Alia möchte nicht auf seine Party kommen.",
            "Er hat keine Freunde in der Stadt."
          ],
          ans: "Er ist spät dran, weiß noch keinen Termin/Ort und kann wegen des Nachbarn nicht zu Hause feiern."
        },
        {
          q: "2. Was machen Tim und Alia?",
          opts: [
            "Sie treffen sich am Abend um halb acht im „Café Kosmos“ und planen die Party.",
            "Sie sagen die Party komplett ab.",
            "Sie feiern sofort bei Alia zu Hause."
          ],
          ans: "Sie treffen sich am Abend um halb acht im „Café Kosmos“ und planen die Party."
        }
      ],
      solutionText: "KB 5b: Tim denkt, er ist zu spät dran und weiß weder Zeit noch Ort; zu Hause geht es wegen des Nachbarn nicht. Sie treffen sich abends im „Café Kosmos“ (19:30 Uhr) und planen die Party."
    },
    {
      id: "kb_5c", source: "KB", badge: "KB 5c · 🎧 1.32", title: "Zu wem passen die Sätze: Tim (T), Alia (A) oder beide (T/A)?",
      audioId: "kb_1_32",
      sideImg: { src: "assets/kap4_v2/kb_5c_tim.webp", caption: "Tim am Telefon (KB 5c)" },
      instruction: "Hören Sie Track 1.32 noch einmal und kreuzen Sie T, A oder T/A an.",
      type: "book-matrix",
      rowQuestions: true,
      colLabels: ["T", "A", "T/A"],
      rows: [
        { label: "1. Machst du eine Party? Hast du dich entschieden?", ans: "A" },
        { label: "2. Ich erinnere mich gern an die Party vor einem Jahr.", ans: "A" },
        { label: "3. Mein Nachbar ärgert sich, wenn wir laut sind.", ans: "T" },
        { label: "4. Ich hoffe, die Gäste tanzen auf der Party und unterhalten sich.", ans: "T" },
        { label: "5. Treffen wir uns heute Abend?", ans: "A" },
        { label: "6. Ich freue mich auf die Feier.", ans: "A" }
      ],
      solutionText: "KB 5c: 1A · 2A · 3T · 4T · 5A · 6A."
    },
    {
      id: "kb_6a", source: "KB", badge: "KB 6a", title: "Reflexive Verben: Regel ergänzen",
      grammarId: "g_reflexiv",
      instruction: "Ergänzen Sie die fehlenden Reflexivpronomen (mich, dich, sich, uns, euch, sich) aus den Sätzen in 5c.",
      type: "cloze",
      items: [
        { pre: "ich erinnere ", post: "", ans: "mich" },
        { pre: "du entscheidest ", post: "", ans: "dich" },
        { pre: "er/es/sie ärgert ", post: "", ans: "sich" },
        { pre: "wir treffen ", post: "", ans: "uns" },
        { pre: "ihr freut euch · sie/Sie unterhalten ", post: "", ans: "sich" }
      ],
      solutionText: "KB 6a: ich erinnere mich · du entscheidest dich · er/es/sie ärgert sich · wir treffen uns · ihr freut euch · sie/Sie unterhalten sich."
    },
    {
      id: "kb_6b", source: "KB", badge: "KB 6b", title: "Sprachvergleich: Reflexive Verben",
      grammarId: "g_reflexiv",
      instruction: "Gibt es in Ihrer Sprache auch reflexive Verben? Vergleichen Sie mit dem Deutschen.",
      type: "writing",
      promptText: "In meiner Sprache gibt es auch / keine reflexiven Verben, zum Beispiel ...",
      solutionText: "KB 6b Hinweis: Im Italienischen ist z. B. „Mi chiamo …“ reflexiv, im Deutschen dagegen „Ich heiße …“ (nicht reflexiv); umgekehrt ist „sich freuen / sich erinnern“ im Deutschen reflexiv."
    },
    {
      id: "kb_6c", source: "KB", badge: "KB 6c", title: "Dialoge mit reflexiven Verben ergänzen",
      grammarId: "g_reflexiv",
      instruction: "Ergänzen Sie die passenden reflexiven Verben (in der richtigen Form + Pronomen).",
      type: "book-dialogue",
      wordBank: ["sich freuen", "sich entscheiden", "sich entschuldigen", "sich treffen", "sich erinnern", "sich verabschieden"],
      dialogueCols: [
        {
          lines: [
            { sp: "1. ○", parts: ["Schön, dass ihr alle da seid. ", { blank: 0, num: "(1)" }, "!"] },
            { sp: "1. ●", parts: ["Vielen Dank für die Einladung."] },
            { sp: "2. ○", parts: ["Rehan hat abgesagt. Er ist krank und ", { blank: 1, num: "(2)" }, "."] },
            { sp: "2. ●", parts: ["Oh, schade! Hoffentlich wird er schnell gesund, dann ", { blank: 2, num: "(3)" }, "."] },
            { sp: "3. ○", parts: ["Kommst du auch zur Party von Tim? Ich ", { blank: 3, num: "(4)" }, " gut an seine Party letztes Jahr."] },
            { sp: "3. ●", parts: ["Keine Ahnung. Meine Schwester feiert auch. Wohin soll ich gehen? ", { blank: 4, num: "(5)" }, "."] },
            { sp: "4. ○", parts: ["Vielen Dank für die Einladung. Leider müssen wir jetzt gehen. Also ", { blank: 5, num: "(6)" }, "."] },
            { sp: "4. ●", parts: ["Schön, dass ihr da wart!"] }
          ]
        }
      ],
      items: [
        { ans: "Ich freue mich sehr", alt: ["Ich freue mich"] },
        { ans: "entschuldigt sich" },
        { ans: "treffen wir uns" },
        { ans: "erinnere mich" },
        { ans: "Ich kann mich nicht entscheiden" },
        { ans: "verabschieden wir uns" }
      ],
      solutionText: "KB 6c Lösungsvorschlag: 1. Ich freue mich sehr · 2. entschuldigt sich · 3. treffen wir uns · 4. erinnere mich · 5. Ich kann mich nicht entscheiden · 6. verabschieden wir uns."
    },
    {
      id: "kb_7", source: "KB", badge: "KB 7a–b", title: "Fragen mit reflexiven Verben beantworten & berichten",
      grammarId: "g_reflexiv",
      instruction: "Wählen Sie vier Fragen aus 7a, beantworten Sie sie und formulieren Sie einen kurzen Bericht in der 3. Person (7b).",
      stimulusHtml: `<div class="note-box">
        1. Mit wem triffst du dich oft? · 2. Mit wem streitest du dich manchmal? · 3. Wann ärgerst du dich? · 4. Wann langweilst du dich? · 5. Wann freust du dich? · 6. Wann ruhst du dich aus? · 7. Mit wem unterhältst du dich gerne? · 8. Bei wem hast du dich heute schon bedankt?
      </div>`,
      type: "writing",
      promptText: "Ich treffe mich oft mit ... Ich ärgere mich, wenn ...\nBericht: Aynur trifft sich oft mit ihrer Freundin.",
      solutionText: "KB 7a–b Beispiel: Aynur trifft sich oft mit ihrer Freundin im Café. Sie ärgert sich, wenn die U-Bahn zu spät kommt, und ruht sich am Sonntag gern aus."
    },
    {
      id: "ub_6a", source: "ÜB", badge: "ÜB 6a", title: "Welche Satzteile gehören zusammen?",
      grammarId: "g_reflexiv",
      instruction: "Verbinden Sie die Satzanfänge 1–6 mit den Enden A–F.",
      type: "book-two-col",
      options: ["A", "B", "C", "D", "E", "F"],
      rightCol: [
        { k: "A", txt: "sich entschuldigt. Sie ist krank." },
        { k: "B", txt: "uns um acht Uhr, oder?" },
        { k: "C", txt: "mich nächste Woche mit ihr." },
        { k: "D", txt: "dich?" },
        { k: "E", txt: "mich schon auf die Party." },
        { k: "F", txt: "mich über Ida. Sie ist nicht da!" }
      ],
      items: [
        { q: "1. ○ Mona, wir treffen", ans: "B" },
        { q: "2. ● Ja, ich freue", ans: "E" },
        { q: "3. △ Mona, warum ärgerst du", ans: "D" },
        { q: "4. ● Ach, ich ärgere", ans: "F" },
        { q: "5. △ Ja, schade, aber Ida hat", ans: "A" },
        { q: "6. ● Ach so! Dann treffe ich", ans: "C" }
      ],
      solutionText: "ÜB 6a: 1B · 2E · 3D · 4F · 5A · 6C."
    },
    {
      id: "ub_6b", source: "ÜB", badge: "ÜB 6b", title: "Reflexivpronomen im Dialog ergänzen",
      grammarId: "g_reflexiv",
      sideImg: { src: "assets/kap4_v2/ub_6b_friends.webp", caption: "ÜB 6b · Gespräch auf dem Sofa" },
      instruction: "Ergänzen Sie das passende Reflexivpronomen (mich, dich, sich, uns, euch).",
      type: "book-dialogue",
      wordBank: ["mich", "dich", "sich", "uns", "euch"],
      dialogueCols: [
        {
          lines: [
            { sp: "○", parts: ["Gestern Abend habe ich ", { blank: 0, num: "(1)" }, " über Tim geärgert."] },
            { sp: "●", parts: ["Warum? Was hat er gemacht?"] },
            { sp: "○", parts: ["Wir wollten ", { blank: 1, num: "(2)" }, " treffen, aber Tim hat eine Stunde mit seinem Bruder telefoniert. Sie haben ", { blank: 2, num: "(3)" }, " schon seit zwei Monaten nicht mehr unterhalten."] },
            { sp: "●", parts: ["Ja und? Das ist doch nett!"] },
            { sp: "○", parts: ["Ja, aber wir wollten ins Kino gehen. Das war dann zu spät."] },
            { sp: "●", parts: ["Habt ihr ", { blank: 3, num: "(4)" }, " dann gar nicht getroffen?"] },
            { sp: "○", parts: ["Doch, doch. Er hat mich noch zum Essen eingeladen."] },
            { sp: "●", parts: ["Und hast du ", { blank: 4, num: "(5)" }, " nicht gefreut?"] },
            { sp: "○", parts: ["Doch. Aber den Film habe ich immer noch nicht gesehen. Wollen wir ", { blank: 5, num: "(6)" }, " morgen treffen und ins Kino gehen?"] },
            { sp: "●", parts: ["Gern!"] }
          ]
        }
      ],
      items: [
        { ans: "mich" }, { ans: "uns" }, { ans: "sich" }, { ans: "euch" }, { ans: "dich" }, { ans: "uns" }
      ],
      solutionText: "ÜB 6b: 1. mich · 2. uns · 3. sich · 4. euch · 5. dich · 6. uns."
    },
    {
      id: "ub_6c", source: "ÜB", badge: "ÜB 6c", title: "Mail an Shirin: Verben & Reflexivpronomen (Präsens/Perfekt)",
      grammarId: "g_reflexiv",
      instruction: "Ergänzen Sie die Verben aus dem Wortkasten mit dem richtigen Reflexivpronomen in der passenden Zeitform (1. „erinnerst … dich“ als Beispiel).",
      type: "book-flow",
      wordBank: ["sich ärgern", "sich entscheiden", "sich treffen", "sich freuen", "sich erinnern", "sich unterhalten", "sich interessieren"],
      exampleLine: "(1) erinnerst du dich",
      flowParts: [
        "Hallo Shirin,\n(1) erinnerst du ", { blank: 0, num: "(1b)" }, " noch an mich? Wir haben (2) ", { blank: 1, num: "(2a)" }, " letzte Woche bei der Party sehr gut ", { blank: 2, num: "(2b)" }, ". Du hast mir viel über dein Studium erzählt und das war sehr spannend. Ich habe (3) ", { blank: 3, num: "(3a)" }, " jetzt auch für ein Studium ", { blank: 4, num: "(3b)" }, ". Ich (4) ", { blank: 5, num: "(4)" }, " sehr für Jura und fange im September mit dem Studium an. Ich habe dir ja erzählt, dass ich (5) ", { blank: 6, num: "(5a)" }, " jeden Tag über meine Chefin ", { blank: 7, num: "(5b)" }, ". Das ist dann ab Herbst vorbei! Vielleicht können wir (6) ", { blank: 8, num: "(6a)" }, " ja mal ", { blank: 9, num: "(6b)" }, "? Ich (7) ", { blank: 10, num: "(7)" }, ", wenn du dich meldest.\nViele Grüße und bis bald\nIvana"
      ],
      items: [
        { ans: "dich" },
        { ans: "uns" }, { ans: "unterhalten" },
        { ans: "mich" }, { ans: "entschieden" },
        { ans: "interessiere mich" },
        { ans: "mich" }, { ans: "ärgere" },
        { ans: "uns" }, { ans: "treffen" },
        { ans: "freue mich" }
      ],
      solutionText: "ÜB 6c: 1. erinnerst … dich · 2. uns … unterhalten · 3. mich … entschieden · 4. interessiere mich · 5. mich … ärgere · 6. uns … treffen · 7. freue mich."
    },
    {
      id: "ub_7", source: "ÜB", badge: "ÜB 7", title: "Eine Geschichte über Nelli und Thilo schreiben",
      grammarId: "g_reflexiv",
      instruction: "Schreiben Sie eine Geschichte über Nelli und Thilo und verwenden Sie mindestens fünf Ausdrücke aus dem Kasten.",
      stimulusHtml: `<div class="note-box"><strong>Ausdrücke:</strong> nett finden | sich entschuldigen | ins Kino gehen | sich streiten | sich nicht mehr ärgern | einen Ausflug machen | sich oft treffen | sich unterhalten | …</div>`,
      type: "writing",
      promptText: "Nelli und Thilo haben sich auf einer Party kennengelernt. Sie haben sich sehr gut unterhalten und ...",
      solutionText: "ÜB 7 Lösungsmuster: … und haben bald einen Ausflug gemacht. Dann sind sie ins Kino gegangen. Sie haben sich oft getroffen und sehr nett gefunden. Aber dann haben sie sich gestritten. Thilo ist so oft zu spät gekommen. Thilo hat sich entschuldigt und Nelli ärgert sich nicht mehr. Sie kommt jetzt auch einfach oft später. Ich glaube, die beiden haben sich verliebt …"
    }
  ]
};

const MOD3 = {
  id: "mod3",
  short: "3. Freude, Bedauern & Feste",
  title: "Modul 3 · Freude, Bedauern, Emotionen & Feste (KB S. 47–48 · ÜB S. 124–125)",
  sub: "Freude/Bedauern ausdrücken, Phonetik (Emotionen) & Kieler Woche / Almabtrieb",
  tasks: [
    {
      id: "kb_8a", source: "KB", badge: "KB 8a · 🎧 1.33–1.34", title: "Gespräche A & B hören: Freude und Bedauern",
      audioId: "kb_1_33", audioId2: "kb_1_34",
      instruction: "Hören Sie beide Gespräche (1.33 und 1.34). Wer freut sich, wem tut etwas leid und warum?",
      type: "choice",
      items: [
        {
          q: "Gespräch A (Track 1.33): Wem tut etwas leid und warum?",
          opts: [
            "Der Mann ist einer Frau auf den Fuß getreten und entschuldigt sich.",
            "Die Frau hat das Glas des Mannes kaputt gemacht.",
            "Der Mann ist zu spät zur Party gekommen."
          ],
          ans: "Der Mann ist einer Frau auf den Fuß getreten und entschuldigt sich."
        },
        {
          q: "Gespräch B (Track 1.34): Wer freut sich und warum?",
          opts: [
            "Tim freut sich riesig, weil er Steve nach 10 Jahren auf der Party wiedersieht.",
            "Alia freut sich, weil sie nach Singapur zieht.",
            "Steve freut sich, weil er eine Prüfung bestanden hat."
          ],
          ans: "Tim freut sich riesig, weil er Steve nach 10 Jahren auf der Party wiedersieht."
        }
      ],
      solutionText: "KB 8a: Gespräch A: Der Mann ist einer Frau auf den Fuß getreten; es tut ihm leid und er entschuldigt sich. · Gespräch B: Tim freut sich; er und Steve haben sich zehn Jahre nicht gesehen (Alia hat Steve eingeladen)."
    },
    {
      id: "kb_8b", source: "KB", badge: "KB 8b · 🎧 1.33–1.34 · 🎬 R1", title: "Ausdrücke den Gesprächen A oder B zuordnen",
      audioId: "kb_1_33", audioId2: "kb_1_34", videoId: "vid_rc4", redemittelId: "r_freude_bedauern",
      instruction: "Hören Sie die Gespräche noch einmal. Welche Ausdrücke hören Sie in Gespräch A, welche in Gespräch B?",
      type: "book-matrix",
      rowQuestions: true,
      colLabels: ["A", "B"],
      rows: [
        { label: "Freude · Das gibt’s doch nicht!", ans: "B" },
        { label: "Freude · Ich freue mich auch!", ans: "B" },
        { label: "Freude · Das ist ja toll!", ans: "B" },
        { label: "Freude · Ich freue mich riesig.", ans: "B" },
        { label: "Freude · So ein Glück!", ans: "B" },
        { label: "Bedauern · Schade!", ans: "B" },
        { label: "Bedauern · Das tut mir (wirklich) leid.", ans: "A" },
        { label: "Bedauern · Entschuldige, das darf doch nicht wahr sein!", ans: "A" },
        { label: "Bedauern · So ein Pech!", ans: "A" },
        { label: "Beruhigen · Das macht (doch) nichts.", ans: "A" },
        { label: "Beruhigen · Keine Sorge. Es geht schon wieder.", ans: "A" },
        { label: "Beruhigen · Hauptsache, wir feiern jetzt.", ans: "B" },
        { label: "Beruhigen · Es ist alles okay.", ans: "A" }
      ],
      solutionText: "KB 8b: Gespräch A: Das tut mir (wirklich) leid. / Das macht nichts. / Keine Sorge, es geht schon wieder. / Es ist alles okay. / Entschuldige, das darf doch nicht wahr sein. / So ein Pech! · Gespräch B: Das gibt’s doch nicht! / Ich freue mich auch! / Schade! / Hauptsache, wir feiern jetzt. / Das ist ja toll! / Ich freue mich riesig. / So ein Glück!"
    },
    {
      id: "kb_8c", source: "KB", badge: "KB 8c · 🎧 1.35", title: "Gespräch schreiben & Gut gesagt: Wie unangenehm!",
      audioId: "kb_1_35", redemittelId: "r_freude_bedauern",
      images: [
        { src: "assets/kap4_v2/kb_8c_party.webp", caption: "Situation 1: zu spät sein · ein Geschenk haben · sich freuen", size: "md" },
        { src: "assets/kap4_v2/kb_8c_glas.webp", caption: "Situation 2: Glas auf den Teppich fallen · alles sauber machen · peinlich sein", size: "md" }
      ],
      instruction: "Wählen Sie eine der beiden Situationen und schreiben Sie einen kurzen Dialog mit Ausdrücken aus 8b und „Gut gesagt“ (1.35).",
      type: "writing",
      promptText: "A: Entschuldige, ich bin zu spät ...\nB: Das macht doch nichts! ...",
      solutionText: "KB 8c Beispieldialog (Glas): A: „Oh, ist das peinlich! Das Glas ist auf den Teppich gefallen! Das tut mir schrecklich leid!“ — B: „Schon gut, das macht doch nichts. Wir machen das schnell sauber. Es ist alles okay!“"
    },
    {
      id: "kb_9a", source: "KB", badge: "KB 9a · 🎧 1.36", title: "Phonetik: Emotionales Sprechen („Heute ist Tims Party.“)",
      audioId: "kb_1_36",
      instruction: "Hören Sie Track 1.36 und notieren Sie zu 1–4 die passende Emotion: fröhlich, traurig, gestresst oder ärgerlich.",
      type: "cloze",
      wordBank: ["fröhlich", "traurig", "gestresst", "ärgerlich"],
      items: [
        { pre: "1. Heute ist Tims Party. → ", post: "", ans: "fröhlich" },
        { pre: "2. Heute ist Tims Party. → ", post: "", ans: "ärgerlich" },
        { pre: "3. Heute ist Tims Party. → ", post: "", ans: "traurig" },
        { pre: "4. Heute ist Tims Party. → ", post: "", ans: "gestresst" }
      ],
      solutionText: "KB 9a: 1. fröhlich · 2. ärgerlich · 3. traurig · 4. gestresst."
    },
    {
      id: "kb_9b", source: "KB", badge: "KB 9b · 🎧 1.37", title: "Phonetik: Emotion bei „lalalalalala“ erkennen",
      audioId: "kb_1_37",
      instruction: "Hören Sie Track 1.37 und tragen Sie zu jeder Emotion die Nummer (1–4) ein.",
      type: "book-horizontal",
      options: ["1", "2", "3", "4"],
      items: [
        { label: "fröhlich", ans: "4" },
        { label: "traurig", ans: "3" },
        { label: "ärgerlich", ans: "1" },
        { label: "gestresst", ans: "2" }
      ],
      solutionText: "KB 9b: fröhlich = 4 · traurig = 3 · ärgerlich = 1 · gestresst = 2."
    },
    {
      id: "kb_9c", source: "KB", badge: "KB 9c–d · 🎧 1.38", title: "Ausdrücke mit Emotion sprechen & eigenen Satz notieren",
      audioId: "kb_1_38",
      instruction: "Hören Sie Track 1.38, sprechen Sie die sechs Ausdrücke nach und schreiben Sie in 9d eigene Sätze mit verschiedenen Emotionen.",
      stimulusHtml: `<div class="note-box">1. Wie toll! · 2. Na und? · 3. Wie schön! · 4. Wie schade! · 5. Super! · 6. Das tut mir leid!</div>`,
      type: "writing",
      promptText: "Mein Satz (z. B. „Ich suche ein Geschenk.“) mit Emotion: ...",
      solutionText: "KB 9c–d Tipp: Üben Sie den Satz „Ich suche ein Geschenk.“ nacheinander fröhlich, ärgerlich, traurig und gestresst."
    },
    {
      id: "ub_8a", source: "ÜB", badge: "ÜB 8a", title: "Welche Reaktion passt? Kreuzen Sie an",
      redemittelId: "r_freude_bedauern",
      instruction: "Lesen Sie die drei Aussagen und wählen Sie jeweils die passende Reaktion (a, b oder c).",
      type: "choice",
      items: [
        {
          q: "1. „Gestern habe ich auf einem Fest einen Schulfreund getroffen. Wir haben uns 10 Jahre nicht gesehen.“",
          opts: ["a Das macht doch nichts.", "b Wirklich?", "c Das ist mir aber peinlich!"],
          ans: "b Wirklich?"
        },
        {
          q: "2. „Gestern ist mein Handy auf den Boden gefallen. Aber es ist nicht kaputt.“",
          opts: ["a So ein Pech.", "b Das tut mir leid.", "c Da hast du aber Glück gehabt!"],
          ans: "c Da hast du aber Glück gehabt!"
        },
        {
          q: "3. „Du hattest doch gestern Geburtstag und ich habe dich nicht angerufen. Entschuldige bitte.“",
          opts: ["a Da freue ich mich sehr.", "b Das darf doch nicht wahr sein.", "c Das macht doch nichts."],
          ans: "c Das macht doch nichts."
        }
      ],
      solutionText: "ÜB 8a: 1b · 2c · 3c."
    },
    {
      id: "ub_8b", source: "ÜB", badge: "ÜB 8b · 🎧 1.35", title: "Hören Sie jetzt und reagieren Sie frei",
      audioId: "ub_1_35", redemittelId: "r_freude_bedauern",
      instruction: "Hören Sie die drei Situationen (Track 1.35) und formulieren Sie jeweils eine passende Reaktion.",
      type: "writing",
      promptText: "1. Reaktion (Schulfreund getroffen): ...\n2. Reaktion (Handy gefallen, nicht kaputt): ...\n3. Reaktion (Geburtstag vergessen): ...",
      solutionText: "ÜB 8b Beispiele: 1. Wirklich? Das ist ja toll! / Wie schön! · 2. Da hast du aber Glück gehabt! · 3. Das macht doch nichts. / Schon gut!"
    },
    {
      id: "ub_8c", source: "ÜB", badge: "ÜB 8c", title: "Gespräche A (Auf der Straße) und B (Im Zug) ordnen",
      redemittelId: "r_freude_bedauern",
      instruction: "Bringen Sie beide Gespräche in die richtige Reihenfolge (Satz 1 ist jeweils vorgegeben).",
      type: "book-order-dialog",
      colsData: [
        {
          heading: "A · Auf der Straße (1–5)",
          lines: [
            { sp: "○", txt: "Ich arbeite hier in der Nähe. Und du?", ans: "3", itemIdx: 0 },
            { sp: "●", txt: "Ja. Hallo Tina! Wir haben uns ja schon so lange nicht mehr gesehen. Was machst du hier?", ans: "2", itemIdx: 1 },
            { sp: "○", txt: "Sehr gerne, ich freue mich riesig!", ans: "5", itemIdx: 2 },
            { sp: "○", txt: "Hallo, Maria? Bist du das?", fixedNum: "1" },
            { sp: "●", txt: "Ich arbeite auch hier in der Nähe! Das ist ja toll! Dann können wir uns ja öfter treffen.", ans: "4", itemIdx: 3 }
          ]
        },
        {
          heading: "B · Im Zug (1–5)",
          lines: [
            { sp: "○", txt: "Danke, Ihnen auch.", ans: "5", itemIdx: 4 },
            { sp: "○", txt: "Keine Sorge. Es geht schon wieder.", ans: "3", itemIdx: 5 },
            { sp: "○", txt: "Aua! Passen Sie doch auf! Sie sind auf meinen Fuß getreten.", fixedNum: "1" },
            { sp: "●", txt: "Da bin ich aber froh. Ich wünsche Ihnen noch einen schönen Tag.", ans: "4", itemIdx: 6 },
            { sp: "●", txt: "Oh … Entschuldigung. Das tut mir leid! Tut es sehr weh?", ans: "2", itemIdx: 7 }
          ]
        }
      ],
      items: [
        { ans: "3" }, { ans: "2" }, { ans: "5" }, { ans: "4" },
        { ans: "5" }, { ans: "3" }, { ans: "4" }, { ans: "2" }
      ],
      solutionText: "ÜB 8c A: 1 Hallo, Maria? → 2 Ja. Hallo Tina! → 3 Ich arbeite hier in der Nähe. → 4 Ich arbeite auch hier in der Nähe! → 5 Sehr gerne, ich freue mich riesig!\nÜB 8c B: 1 Aua! Passen Sie doch auf! → 2 Oh … Entschuldigung. → 3 Keine Sorge. → 4 Da bin ich aber froh. → 5 Danke, Ihnen auch."
    },
    {
      id: "ub_9a", source: "ÜB", badge: "ÜB 9a · 🎧 1.36", title: "Phonetik: Wie klingen die acht Sätze?",
      audioId: "ub_1_36",
      instruction: "Hören Sie Track 1.36 und bestimmen Sie für jeden Satz (1–8), ob er fröhlich, traurig, ärgerlich oder gestresst klingt.",
      type: "book-matrix",
      rowQuestions: true,
      colLabels: ["fröhlich", "traurig", "ärgerlich", "gestresst"],
      rows: [
        { label: "1. Ich bin am Samstag nicht da.", ans: "gestresst" },
        { label: "2. Weißt du, wie spät es ist?", ans: "ärgerlich" },
        { label: "3. Das weiß ich nicht.", ans: "gestresst" },
        { label: "4. Ich komme gleich.", ans: "fröhlich" },
        { label: "5. Das geht nicht.", ans: "traurig" },
        { label: "6. Es regnet.", ans: "fröhlich" },
        { label: "7. Ich hab’ keine Zeit.", ans: "traurig" },
        { label: "8. Das ist ja toll.", ans: "ärgerlich" }
      ],
      solutionText: "ÜB 9a: fröhlich: 4, 6 · traurig: 5, 7 · ärgerlich: 2, 8 · gestresst: 1, 3."
    },
    {
      id: "ub_9b", source: "ÜB", badge: "ÜB 9b–c · 🎧 1.37", title: "Sätze nachsprechen & Emotionen raten",
      audioId: "ub_1_37",
      instruction: "Hören Sie Track 1.37 und sprechen Sie nach. Üben Sie dann die sechs Sätze aus 9c in verschiedenen Emotionen.",
      stimulusHtml: `<div class="note-box">1. Morgen ist die Party von Ben. · 2. Per hatte echt Glück. · 3. Ich habe keine Zeit. · 4. Das ist ja interessant. · 5. Das ist aber schön. · 6. Carmen freut sich sehr.</div>`,
      type: "writing",
      promptText: "Notiz zur Aussprache / eigene Sätze mit Emotionen:",
      solutionText: "ÜB 9b–c Tipp: Achten Sie auf Sprechtempo, Lautstärke und Satzmelodie (steigend/fallend) je nach Emotion."
    },
    {
      id: "kb_10a", source: "KB", badge: "KB 10a", title: "Ein Fest im Norden: Kieler Woche — Fotos zuordnen",
      redemittelId: "r_veranstaltung",
      images: [
        { src: "assets/kap4_v2/kb_10a_A.webp", caption: "A · Feuerwerk", size: "sm" },
        { src: "assets/kap4_v2/kb_10a_B.webp", caption: "B · Segelregatta", size: "sm" },
        { src: "assets/kap4_v2/kb_10a_C.webp", caption: "C · Musikkonzert", size: "sm" },
        { src: "assets/kap4_v2/kb_10a_D.webp", caption: "D · Alte Schiffe", size: "sm" },
        { src: "assets/kap4_v2/kb_10a_E.webp", caption: "E · Spezialitäten", size: "sm" }
      ],
      stimulusHtml: `<div class="note-box"><strong>Kieler Woche:</strong> Jedes Jahr im Juni findet in Norddeutschland die <em>Kieler Woche</em> statt. Sie ist weltweit bekannt und ca. drei Millionen Besucher kommen zu diesem Ereignis nach Kiel.</div>`,
      instruction: "Lesen Sie die fünf Abschnitte der Homepage und ordnen Sie jeweils das passende Foto (A–E) zu.",
      type: "book-two-col",
      options: ["A", "B", "C", "D", "E"],
      rightCol: [
        { k: "A", txt: "Feuerwerk über dem Wasser" },
        { k: "B", txt: "Segelregatta mit vielen Booten" },
        { k: "C", txt: "Publikum beim Musikkonzert" },
        { k: "D", txt: "Großes altes Segelschiff" },
        { k: "E", txt: "Fisch-Spezialitäten vom Grill" }
      ],
      items: [
        { q: "1. Die Kieler Woche ist eine Segelregatta und 4.000 Segler aus 70 Nationen nehmen an der größten Segelsport-Veranstaltung der Welt teil.", ans: "B" },
        { q: "2. Außerdem kann man auf der Kieler Woche viele alte Schiffe bewundern.", ans: "D" },
        { q: "3. Es gibt auch ein Sommerfest für Kinder und Erwachsene mit vielen Attraktionen. Wenn man Hunger und Durst hat, findet man dort viele internationale Spezialitäten.", ans: "E" },
        { q: "4. Auch Musikfans haben Spaß auf der Kieler Woche: Jedes Jahr finden über 400 Konzerte statt.", ans: "C" },
        { q: "5. Die Kieler Woche endet immer mit einem Feuerwerk. Alle freuen sich auf nächstes Jahr, weil es so schön war.", ans: "A" }
      ],
      solutionText: "KB 10a: 1B · 2D · 3E · 4C · 5A."
    },
    {
      id: "kb_10b", source: "KB", badge: "KB 10b · 🎧 1.39", title: "Gespräch über die Kieler Woche: Was hat gefallen?",
      audioId: "kb_1_39",
      instruction: "Hören Sie Track 1.39 und ordnen Sie zu: Was hat den Personen gut gefallen, was nicht so gut?",
      type: "book-matrix",
      rowQuestions: true,
      colLabels: ["gut gefallen", "nicht so gut gefallen"],
      rows: [
        { label: "Menschen aus der ganzen Welt / viele Sprachen (international)", ans: "gut gefallen" },
        { label: "viel zu viele Leute / überall eng und voll", ans: "nicht so gut gefallen" },
        { label: "internationales Essen (viele verschiedene Sachen, auch billige)", ans: "gut gefallen" },
        { label: "Essen war manchmal ganz schön teuer", ans: "nicht so gut gefallen" },
        { label: "Musikveranstaltungen / Konzerte", ans: "gut gefallen" },
        { label: "Segelboote, Regatta & das Feuerwerk am Ende", ans: "gut gefallen" }
      ],
      solutionText: "KB 10b: Gut gefallen: international (Menschen/Sprachen), internationales Essen (auch billige Sachen), Musikveranstaltungen/Konzerte, Segelboote, Regatta, Feuerwerk. · Nicht so gut gefallen: viel zu viele Leute (eng und voll), Essen war ganz schön teuer."
    },
    {
      id: "kb_10c", source: "KB", badge: "KB 10c–d", title: "Kieler Woche besuchen? & Ein anderes Fest in D-A-CH vorstellen",
      redemittelId: "r_veranstaltung",
      instruction: "Begründen Sie, ob Sie die Kieler Woche besuchen möchten (10c), und stellen Sie ein anderes Fest aus D-A-CH vor (10d).",
      stimulusHtml: `<div class="note-box"><strong>Fest-Ideen (10d):</strong> Konstanzer Seenachtfest | Donauinselfest in Wien | Schwedenfest in Wismar | Hamburger Hafengeburtstag | Samba-Festival in Coburg | Street Parade in Zürich | Tollwood in München | Klassikfestival in Luzern</div>`,
      type: "writing",
      promptText: "10c: Ich möchte die Kieler Woche (nicht) besuchen, weil ...\n10d: Das Fest ... ist bekannt für ... Es findet immer im ... statt. Man kann dort ...",
      solutionText: "KB 10c–d Beispiel: Das Donauinselfest in Wien findet immer im Juni statt und ist eines der größten Open-Air-Festivals Europas. Der Eintritt ist kostenlos und man kann dort viele Konzerte hören und gut essen."
    },
    {
      id: "ub_10a", source: "ÜB", badge: "ÜB 10a · 🎧 1.38", title: "Ein Fest im Süden: Der Almabtrieb",
      audioId: "ub_1_38",
      images: [{ src: "assets/kap4_v2/ub_10a_almabtrieb.webp", caption: "ÜB 10a · Auf zum Almabtrieb (Kühe, Glocken, Musik & regionale Gerichte)", size: "lg" }],
      instruction: "Lesen Sie die Anzeige und hören Sie Track 1.38. Was feiert man beim Almabtrieb und warum?",
      type: "choice",
      items: [
        {
          q: "Was feiert man beim Almabtrieb und warum?",
          opts: [
            "Der Sommer ist vorbei und die Kühe kommen gesund von den Bergen (der Alm) zurück ins Dorf.",
            "Man feiert den Beginn des Sommers, wenn die Kühe auf die Alm gehen.",
            "Man feiert ein großes Stadtfest in Norddeutschland mit Segelbooten."
          ],
          ans: "Der Sommer ist vorbei und die Kühe kommen gesund von den Bergen (der Alm) zurück ins Dorf."
        }
      ],
      solutionText: "ÜB 10a: Man feiert den Almabtrieb: Der Sommer ist vorbei und die Kühe kommen gesund von den Bergen zurück ins Dorf (mit Blumen und Glocken geschmückt)."
    },
    {
      id: "ub_10b", source: "ÜB", badge: "ÜB 10b", title: "Text über den Almabtrieb ergänzen",
      redemittelId: "r_veranstaltung",
      instruction: "Ergänzen Sie den Informationstext mit den Ausdrücken aus dem Wortkasten.",
      type: "book-flow",
      wordBank: ["ist auch bekannt für", "im September", "macht sicher Spaß", "besuchen die Veranstaltung", "Im Sommer"],
      flowParts: [
        "Der Almabtrieb\nIn den Alpen-Regionen im Süden Deutschlands, in Österreich und in der Schweiz findet immer (1) ", { blank: 0, num: "(1)" }, " der Almabtrieb statt. In der Schweiz sagt man auch Alpabzug. (2) ", { blank: 1, num: "(2)" }, " sind die Kühe in den Bergen. Im Herbst kommen sie wieder in die Dörfer. Im Winter und bei Schnee können sie nicht in den Bergen bleiben. Wenn alle Tiere gesund sind, tragen sie Glocken und sind geschmückt.\nEs gibt ein Fest und viele Menschen (3) ", { blank: 2, num: "(3)" }, ".\nDer Almabtrieb (4) ", { blank: 3, num: "(4)" }, " traditionelle Musik und Essen aus der Region. Ein Besuch beim Almabtrieb (5) ", { blank: 4, num: "(5)" }, "."
      ],
      items: [
        { ans: "im September" },
        { ans: "Im Sommer" },
        { ans: "besuchen die Veranstaltung" },
        { ans: "ist auch bekannt für" },
        { ans: "macht sicher Spaß" }
      ],
      solutionText: "ÜB 10b: 1. im September · 2. Im Sommer · 3. besuchen die Veranstaltung · 4. ist auch bekannt für · 5. macht sicher Spaß."
    }
  ]
};

const MOD4 = {
  id: "mod4",
  short: "4. Blogs & Ausland",
  title: "Modul 4 · Hier fühle ich mich wohl (KB S. 49 · ÜB S. 126)",
  sub: "Blogs über das Leben im Ausland verstehen, strukturieren & Gegenteile (un-)",
  tasks: [
    {
      id: "kb_11a", source: "KB", badge: "KB 11a", title: "Blogs über das Leben im Ausland: Paula & Chandan",
      instruction: "Lesen Sie beide Blogbeiträge. Wo ist die Person? Was macht sie dort? Was gefällt ihr (nicht)?",
      stimulusHtml: `<div class="two-col-ref">
        <div class="bk-clearfix">
          <img loading="lazy" decoding="async" class="bk-inline-portrait left zoomable-img" src="assets/kap4_v2/kb_11a_paula.webp" alt="Paula (KB 11a)" />
          <strong>Paula, 29 Jahre:</strong> Ich wollte schon lange ins Ausland und jetzt bin ich seit zwei Monaten in Argentinien. Es ist echt aufregend. Ich arbeite in einer Sprachschule und unterrichte Deutsch. Die Arbeit macht viel Spaß. Im Kurs ist es oft lustig und wir sprechen viel. Manchmal vermisse ich meine Familie in Deutschland, besonders wenn jemand Geburtstag hat und ich nicht dabei sein kann. Aber ich habe auch hier schnell Freunde gefunden. Wenn ich sie treffe, ist meistens niemand pünktlich … nur ich! Am Anfang war ich sauer, aber jetzt ist es schon normal für mich. Jetzt komme ich auch einfach später. Meine Freunde treffen sich meistens ziemlich spät, um 22 Uhr oder noch später. Sie erzählen viel und fragen auch nach Deutschland und Europa. Und ich freue mich, dass mein Spanisch viel besser geworden ist, das ist super! Auch an die andere Währung habe ich mich inzwischen gewöhnt. Musik ist hier sehr wichtig, aber zum Glück nicht nur Tango-Musik. Ich habe gedacht, alle hören immer Tango und können super Tango tanzen, aber das stimmt nicht. Alle gehen gern in Clubs und tanzen auch ganz „normal“. Da kann ich zum Glück auch mitmachen!
        </div>
        <div class="bk-clearfix">
          <img loading="lazy" decoding="async" class="bk-inline-portrait left zoomable-img" src="assets/kap4_v2/kb_11a_chandan.webp" alt="Chandan (KB 11a)" />
          <strong>Chandan, 25 Jahre:</strong> Ich komme aus Indien und bin seit dem Frühjahr in Kiel. Am Anfang war ich überrascht, dass manche Sachen so einfach sind, z. B. die Anmeldung an der Uni oder im Wohnheim. Die Mitarbeiter waren freundlich und hilfsbereit und nirgends musste ich lange warten. Man sagt, dass die Deutschen so genau und ordentlich sind. Das stimmt sicher nicht immer, aber im Verkehr ist es richtig. Wenn der Bus um 9:12 Uhr abfahren soll, dann fährt er (meistens) auch um 9:12 Uhr ab. Das Leben hier gefällt mir eigentlich sehr gut. Am Anfang habe ich mich etwas fremd gefühlt und habe meine Freunde vermisst, aber jetzt fühle ich mich wohl. Die Studenten sind nett und ich habe neue Freunde gefunden. Sie haben mir schon viel gezeigt und finden es nicht schlimm, wenn ich etwas nicht verstehe. Wenn meine Freunde Partys machen, bringt jeder etwas zu essen mit. So ist eine Party billiger, denn als Studenten haben wir natürlich nicht viel Geld. Aber wenn ich Freunde einlade, dann möchte ich ihnen etwas anbieten, weil sie meine Gäste sind!
        </div>
      </div>`,
      type: "choice",
      items: [
        {
          q: "1. Paula: Wo ist sie und was macht sie dort?",
          opts: [
            "Sie ist in Argentinien und unterrichtet Deutsch an einer Sprachschule.",
            "Sie studiert Spanisch in Spanien.",
            "Sie arbeitet in einem Hotel in Kiel."
          ],
          ans: "Sie ist in Argentinien und unterrichtet Deutsch an einer Sprachschule."
        },
        {
          q: "2. Paula: Was gefällt ihr (und was nicht)?",
          opts: [
            "Gefällt: Arbeit, neue Freunde, besseres Spanisch, Tanzen · Nicht: Familie vermissen, am Anfang Unpünktlichkeit",
            "Gefällt: nur Tango-Musik · Nicht: ihre Arbeit in der Sprachschule",
            "Gefällt: pünktliche Freunde · Nicht: die Clubs"
          ],
          ans: "Gefällt: Arbeit, neue Freunde, besseres Spanisch, Tanzen · Nicht: Familie vermissen, am Anfang Unpünktlichkeit"
        },
        {
          q: "3. Chandan: Wo ist er und was macht er dort?",
          opts: [
            "Er kommt aus Indien und studiert in Kiel (Deutschland).",
            "Er unterrichtet Englisch in Argentinien.",
            "Er arbeitet in einem Wohnheim in Indien."
          ],
          ans: "Er kommt aus Indien und studiert in Kiel (Deutschland)."
        },
        {
          q: "4. Chandan: Was gefällt ihm (und was nicht)?",
          opts: [
            "Gefällt: einfache Anmeldung, hilfsbereite Mitarbeiter, pünktliche Busse, nette Studenten · Nicht: Partys zum Selbermitbringen",
            "Gefällt: langes Warten auf Ämtern · Nicht: die Busse in Kiel",
            "Gefällt: alles ohne Ausnahme"
          ],
          ans: "Gefällt: einfache Anmeldung, hilfsbereite Mitarbeiter, pünktliche Busse, nette Studenten · Nicht: Partys zum Selbermitbringen"
        }
      ],
      solutionText: "KB 11a: Paula unterrichtet Deutsch in Argentinien (positiv: Arbeit, Freunde, Spanisch, Tanzen; negativ: Familie vermissen, Unpünktlichkeit am Anfang). · Chandan studiert in Kiel (positiv: einfache Anmeldung, hilfsbereite Mitarbeiter, pünktliche Busse, nette Studenten; negativ: wenn Gäste auf Partys Essen mitbringen sollen)."
    },
    {
      id: "kb_11b", source: "KB", badge: "KB 11b–c", title: "Texte strukturieren: Hauptthema für jeden Abschnitt",
      instruction: "Lesen Sie die Blogbeiträge in Abschnitten und formulieren Sie zu jedem Abschnitt das Hauptthema.",
      stimulusHtml: `<div class="note-box"><strong>Lern-Tipp (Texte strukturieren):</strong> Lesen Sie Texte in Abschnitten und formulieren Sie das Hauptthema für jeden Abschnitt (z. B. Paula Z. 1–4: <em>Mein Sprachkurs in Argentinien</em>).</div>`,
      type: "writing",
      promptText: "Paula (Z. 1–4): Mein Sprachkurs in Argentinien\nPaula (Z. 5–7): ...\nPaula (Z. 7–10): ...\nPaula (Z. 11–16): ...\nChandan (Z. 17–21): ...\nChandan (Z. 21–24): ...\nChandan (Z. 25–31): ...",
      solutionText: "KB 11b Vorschlag:\n• Paula: Z. 1–4 Arbeit als Sprachlehrerin · Z. 5–7 Familie & neue Freunde · Z. 7–10 Pünktlichkeit & späte Treffen · Z. 11–16 Spanisch, Währung & Freizeit/Musik.\n• Chandan: Z. 17–21 Herkunft, Studienort & Formalitäten · Z. 21–24 Ordnung & Pünktlichkeit · Z. 25–27 Schwierigkeiten am Anfang · Z. 27–28 Neue Freunde · Z. 29–31 Deutsche Partys."
    },
    {
      id: "kb_12", source: "KB", badge: "KB 12a–b", title: "Blogbeitrag über einen Aufenthalt im Ausland / an einem anderen Ort",
      instruction: "Schreiben Sie einen kurzen Blogbeitrag über Ihre eigenen Erfahrungen im Ausland oder an einem anderen Ort.",
      type: "writing",
      promptText: "Seit ... bin ich in ... Am Anfang war ich überrascht, dass ... Besonders gefällt mir, dass ... Nicht so gut finde ich, dass ...",
      solutionText: "KB 12a–b Schreibhilfe: Strukturieren Sie Ihren Beitrag in 3 Abschnitte: 1. Wo bin ich und was mache ich? · 2. Was war am Anfang neu/überraschend? · 3. Was gefällt mir gut / weniger gut?"
    },
    {
      id: "ub_11", source: "ÜB", badge: "ÜB 11", title: "Sätze zu den Blogeinträgen (Paula & Chandan) zuordnen",
      images: [
        { src: "assets/kap4_v2/kb_11a_paula.webp", caption: "Paula (Argentinien)", size: "sm" },
        { src: "assets/kap4_v2/kb_11a_chandan.webp", caption: "Chandan (Kiel)", size: "sm" }
      ],
      instruction: "Ordnen Sie die Satzanfänge 2–8 den passenden Enden A–H zu (1D als Beispiel).",
      type: "book-two-col",
      exampleLine: "1. Paula ist Deutschlehrerin und freut sich, → D dass sie im Ausland arbeitet.",
      options: ["A", "B", "C", "D", "E", "F", "G", "H"],
      rightCol: [
        { k: "A", txt: "sind ihre Freunde nie pünktlich." },
        { k: "B", txt: "die Busse meistens pünktlich fahren." },
        { k: "C", txt: "zu einer Party Essen und Getränke mitbringt." },
        { k: "D", txt: "dass sie im Ausland arbeitet." },
        { k: "E", txt: "man in Argentinien nicht nur Tango tanzt." },
        { k: "F", txt: "wenn Chandan etwas nicht versteht." },
        { k: "G", txt: "dass die Anmeldung an der Uni so einfach ist." },
        { k: "H", txt: "wenn im Kurs alle Spaß haben." }
      ],
      items: [
        { q: "2. Paula unterrichtet gern und ist froh,", ans: "H" },
        { q: "3. Wenn sie am Abend ausgeht, dann", ans: "A" },
        { q: "4. Paula ist froh, dass", ans: "E" },
        { q: "5. Chandan hat nicht gedacht,", ans: "G" },
        { q: "6. Er findet es schön, dass", ans: "B" },
        { q: "7. Für seine Freunde ist es kein Problem,", ans: "F" },
        { q: "8. Chandan war überrascht, dass man", ans: "C" }
      ],
      solutionText: "ÜB 11: 1D (Beispiel) · 2H · 3A · 4E · 5G · 6B · 7F · 8C."
    },
    {
      id: "ub_12a", source: "ÜB", badge: "ÜB 12a", title: "Wie heißt das Gegenteil? (inkl. Präfix un-)",
      instruction: "Notieren Sie zu jedem Adjektiv 1–10 das Gegenteil aus dem Wortkasten.",
      stimulusHtml: `<div class="note-box"><strong>Tipp:</strong> Das Präfix <em>un-</em> drückt das Gegenteil aus: <em>höflich ↔ unhöflich</em>.</div>`,
      type: "book-pair-2col",
      wordBank: ["spät", "spannend", "schwierig", "teuer", "unordentlich", "kurz", "pünktlich", "traurig", "unsympathisch", "unwichtig"],
      items: [
        { pre: "1. fröhlich ↔ ", post: "", ans: "traurig" },
        { pre: "2. verspätet ↔ ", post: "", ans: "pünktlich" },
        { pre: "3. nett ↔ ", post: "", ans: "unsympathisch" },
        { pre: "4. langweilig ↔ ", post: "", ans: "spannend" },
        { pre: "5. ordentlich ↔ ", post: "", ans: "unordentlich" },
        { pre: "6. einfach ↔ ", post: "", ans: "schwierig" },
        { pre: "7. wichtig ↔ ", post: "", ans: "unwichtig" },
        { pre: "8. billig ↔ ", post: "", ans: "teuer" },
        { pre: "9. lang ↔ ", post: "", ans: "kurz" },
        { pre: "10. früh ↔ ", post: "", ans: "spät" }
      ],
      solutionText: "ÜB 12a: 1. traurig · 2. pünktlich · 3. unsympathisch · 4. spannend · 5. unordentlich · 6. schwierig · 7. unwichtig · 8. teuer · 9. kurz · 10. spät."
    },
    {
      id: "ub_12b", source: "ÜB", badge: "ÜB 12b", title: "An einem anderen Ort / In einem anderen Land",
      instruction: "Ergänzen Sie die vier Sätze mit den passenden Adjektiven aus dem Wortkasten.",
      type: "cloze",
      wordBank: ["hilfsbereit", "überrascht", "unpünktlich", "wichtig"],
      items: [
        { pre: "1. Ich habe gedacht, dass hier die Busse immer ", post: " sind. Aber das stimmt nicht!", ans: "unpünktlich" },
        { pre: "2. Es ist hier sehr ", post: ", dass man seine Freunde einlädt.", ans: "wichtig" },
        { pre: "3. Ich hatte Angst, dass die Menschen unfreundlich sind. Aber das ist nicht so, alle sind sehr ", post: ".", ans: "hilfsbereit" },
        { pre: "4. Ich war sehr ", post: ", dass man hier so spät am Abend isst.", ans: "überrascht" }
      ],
      solutionText: "ÜB 12b: 1. unpünktlich · 2. wichtig · 3. hilfsbereit · 4. überrascht."
    }
  ]
};

const MOD5 = {
  id: "mod5",
  short: "5. Netzwerk-WG & Check",
  title: "Modul 5 · Die Netzwerk-WG (Szenen 9–11), Rückblick R1–R3 & Wortschatz (KB S. 50–51 · ÜB S. 127–129)",
  sub: "Video-Szenen 9–11, Rückblick R1–R3 & Lernwortschatz-Übungen",
  tasks: [
    {
      id: "kb_13a", source: "KB", badge: "KB 13a · 🎬 Szene 9", title: "Schlechte Laune: Was machen die WG-Bewohner auf dem Bild?",
      videoId: "vid_9",
      sideImg: { src: "assets/kap4_v2/kb_13a_wg.webp", caption: "KB 13a · Die Netzwerk-WG" },
      instruction: "Sehen Sie das Bild an und beschreiben Sie, was Anna, Luca, Bea und Max gerade machen.",
      type: "writing",
      promptText: "Anna putzt im Wohnzimmer. Luca ... Bea ... Max ...",
      solutionText: "KB 13a Lösungsvorschlag: Anna putzt im Wohnzimmer. Luca liest die Zeitung. Bea steht an der Tür. Max schaut auf sein Smartphone. Max und Luca sitzen am Tisch."
    },
    {
      id: "kb_13b", source: "KB", badge: "KB 13b · 🎬 Szene 9", title: "Warum haben Bea, Max, Luca und Anna schlechte Laune?",
      videoId: "vid_9",
      instruction: "Sehen/lesen Sie Szene 9 und ergänzen Sie die passenden Namen (Luca, Max, Anna, Bea).",
      type: "cloze",
      wordBank: ["Luca", "Max", "Anna", "Bea"],
      items: [
        { pre: "1. ", post: " hatte eine Diskussion mit der Chefin.", ans: "Luca" },
        { pre: "2. ", post: " hatte eine schwere Prüfung.", ans: "Max" },
        { pre: "3. ", post: " ist sauer, weil die anderen nicht helfen.", ans: "Anna" },
        { pre: "4. ", post: " denkt, dass das Handy nicht mehr da ist.", ans: "Bea" },
        { pre: "5. ", post: " hat wenig Geld.", ans: "Max" }
      ],
      solutionText: "KB 13b: 1. Luca · 2. Max · 3. Anna · 4. Bea · 5. Max."
    },
    {
      id: "kb_13c", source: "KB", badge: "KB 13c · 🎬 Szene 9", title: "Detailfragen zu Szene 9 beantworten",
      videoId: "vid_9",
      sideImg: { src: "assets/kap4_v2/kb_13c_wg.webp", caption: "KB 13c · Gespräch im Wohnzimmer" },
      instruction: "Beantworten Sie die fünf Fragen zu Szene 9.",
      type: "choice",
      items: [
        {
          q: "1. Was sagt Bea über Max’ Prüfung?",
          opts: [
            "Er sagt immer, dass die Prüfungen schwer waren, und bekommt dann doch gute Noten.",
            "Er soll das Studium beenden.",
            "Sie findet die Prüfung selbst sehr leicht."
          ],
          ans: "Er sagt immer, dass die Prüfungen schwer waren, und bekommt dann doch gute Noten."
        },
        {
          q: "2. Welchen Tipp hat Luca für Max?",
          opts: [
            "Max soll sich einen anderen Job suchen (z. B. Verkäufer, Fahrer, Kellner).",
            "Max soll weniger Geld ausgeben.",
            "Max soll bei Beas Firma anfangen."
          ],
          ans: "Max soll sich einen anderen Job suchen (z. B. Verkäufer, Fahrer, Kellner)."
        },
        {
          q: "3. Was denkt Bea: Wie hat sie ihr Handy verloren?",
          opts: [
            "Sie hat keine Ahnung (sie fuhr mit dem Fahrrad und hatte das Handy in der Jackentasche).",
            "Sie hat es in der U-Bahn liegen lassen.",
            "Max hat es versteckt."
          ],
          ans: "Sie hat keine Ahnung (sie fuhr mit dem Fahrrad und hatte das Handy in der Jackentasche)."
        },
        {
          q: "4. Warum ist Luca unzufrieden mit seinem Gespräch mit der Chefin?",
          opts: [
            "Er hat Vorschläge gemacht und glaubt, dass sie ihm gar nicht richtig zuhört.",
            "Sie hat ihm zu wenig Urlaub gegeben.",
            "Sie ist zu spät zum Termin gekommen."
          ],
          ans: "Er hat Vorschläge gemacht und glaubt, dass sie ihm gar nicht richtig zuhört."
        },
        {
          q: "5. Warum ist Bea am Ende glücklich?",
          opts: [
            "Anna hat Beas Handy gefunden — es ist wieder da.",
            "Luca schenkt ihr ein neues Handy.",
            "Sie hat eine gute Note bekommen."
          ],
          ans: "Anna hat Beas Handy gefunden — es ist wieder da."
        }
      ],
      solutionText: "KB 13c: 1. Max sagt immer, Prüfungen seien schwer, schreibt aber gute Noten. · 2. Neuen Job suchen (Verkäufer, Fahrer, Kellner). · 3. Keine Ahnung (Fahrrad, Jackentasche). · 4. Chefin hört bei seinen Vorschlägen nicht richtig zu. · 5. Anna hat ihr Handy gefunden."
    },
    {
      id: "kb_14a", source: "KB", badge: "KB 14a · 🎬 Szene 10", title: "Alles wieder gut! Was machen Anna, Max und Bea (nicht)?",
      videoId: "vid_10",
      instruction: "Sehen/lesen Sie Szene 10 und entscheiden Sie, welche Aufgaben die WG-Bewohner machen und welche nicht.",
      type: "book-matrix",
      rowQuestions: true,
      colLabels: ["machen sie", "machen sie nicht"],
      rows: [
        { label: "die Küche putzen", ans: "machen sie nicht" },
        { label: "die Bücher aufräumen", ans: "machen sie nicht" },
        { label: "den Tisch sauber machen", ans: "machen sie" },
        { label: "die Kleidung in den Schrank legen", ans: "machen sie nicht" },
        { label: "die Kissen auf das Sofa legen", ans: "machen sie" },
        { label: "die Zeitungen aufräumen", ans: "machen sie" },
        { label: "das Geschirr spülen", ans: "machen sie nicht" },
        { label: "die Stühle vom Tisch nehmen", ans: "machen sie" }
      ],
      solutionText: "KB 14a: Machen sie: den Tisch sauber machen (Bea), die Kissen auf das Sofa legen (Anna), die Zeitungen aufräumen (Max), die Stühle vom Tisch nehmen. · Machen sie nicht: die Küche putzen, die Bücher aufräumen, die Kleidung in den Schrank legen, das Geschirr spülen."
    },
    {
      id: "kb_14b", source: "KB", badge: "KB 14b · 🎬 Szene 10", title: "Wer sagt was? Sprecher zuordnen & Dialog ordnen",
      videoId: "vid_10",
      images: [
        { src: "assets/kap4_v2/kb_14b_luca.webp", caption: "Luca", size: "sm" },
        { src: "assets/kap4_v2/kb_14b_bea.webp", caption: "Bea", size: "sm" },
        { src: "assets/kap4_v2/kb_14b_anna.webp", caption: "Anna", size: "sm" },
        { src: "assets/kap4_v2/kb_14b_max.webp", caption: "Max", size: "sm" }
      ],
      instruction: "Ordnen Sie jeder Aussage A–D die Position (1–4) im Dialog und den richtigen Namen (Max, Bea, Anna, Luca) zu.",
      type: "cloze",
      wordBank: ["1", "2", "3", "4", "Max", "Bea", "Anna", "Luca"],
      items: [
        { pre: "A „Dann können wir das ja in Zukunft einmal pro Woche alle zusammen machen.“ — Nr. ", post: "", ans: "3" },
        { pre: "A — Sprecher/in: ", post: "", ans: "Anna" },
        { pre: "B „Eigentlich macht das ja Spaß, wenn wir zusammen aufräumen.“ — Nr. ", post: "", ans: "1" },
        { pre: "B — Sprecher/in: ", post: "", ans: "Max" },
        { pre: "C „Gute Idee.“ — Nr. ", post: "", ans: "4" },
        { pre: "C — Sprecher/in: ", post: "", ans: "Luca" },
        { pre: "D „Ja, stimmt. Es ist gar nicht schlimm.“ — Nr. ", post: "", ans: "2" },
        { pre: "D — Sprecher/in: ", post: "", ans: "Bea" }
      ],
      solutionText: "KB 14b: 1 B Max · 2 D Bea · 3 A Anna · 4 C Luca."
    },
    {
      id: "kb_15a", source: "KB", badge: "KB 15a · 🎬 Szene 11", title: "Die Nachricht: Welche Nachricht bekommen die Freunde?",
      videoId: "vid_11",
      instruction: "Sehen/lesen Sie Szene 11. Welche Nachricht (A, B oder C) bekommen die Freunde und was machen sie dann?",
      type: "choice",
      items: [
        {
          q: "1. Welche Nachricht bekommen die Freunde?",
          opts: [
            "A · „Hallo! Jan hat morgen Geburtstag. Was schenken wir ihm? Habt ihr eine Idee?“",
            "B · „Hey! Ich habe Geburtstag und möchte euch zu meiner Party einladen! Heute Abend um 20 Uhr bei mir!“",
            "C · „Hi! Ich kann leider nicht zu eurer Party kommen. Jan hat Geburtstag. Bis bald!“"
          ],
          ans: "B · „Hey! Ich habe Geburtstag und möchte euch zu meiner Party einladen! Heute Abend um 20 Uhr bei mir!“"
        },
        {
          q: "2. Was machen die WG-Bewohner dann?",
          opts: [
            "Sie machen Vorschläge für ein Geschenk (Buch, Fußballtickets, T-Shirt) und gehen los, um ein Geschenk zu kaufen.",
            "Sie bleiben zu Hause und backen eine Torte.",
            "Sie schreiben eine Absage."
          ],
          ans: "Sie machen Vorschläge für ein Geschenk (Buch, Fußballtickets, T-Shirt) und gehen los, um ein Geschenk zu kaufen."
        }
      ],
      solutionText: "KB 15a: B („Hey! Ich habe Geburtstag und möchte euch zu meiner Party einladen!“). Sie machen Vorschläge für ein Geschenk (Buch, Fußballtickets, T-Shirt) und gehen los, um ein Geschenk zu kaufen."
    },
    {
      id: "kb_15b", source: "KB", badge: "KB 15b", title: "Geburtstage: Geschenkideen für fünf Personen sammeln",
      instruction: "Überlegen Sie: Was schenken Sie fünf verschiedenen Personen und warum?",
      type: "writing",
      promptText: "Für meinen Bruder kaufe ich Kinotickets, weil er gern ins Kino geht.\nFür meine Mutter / meinen Freund / ... kaufe ich ...",
      solutionText: "KB 15b Beispiele: Für meine Schwester kaufe ich ein Buch, weil sie gern liest. Für meinen Freund kaufe ich Fußballtickets, weil er Fußball liebt."
    },
    {
      id: "ub_r1", source: "ÜB", badge: "ÜB R1", title: "Rückblick R1: Emotionen beschreiben (Sätze mit wenn)",
      grammarId: "g_wenn", redemittelId: "r_gefuehle",
      instruction: "Ergänzen Sie alle sechs Sätze über Ihre eigenen Gefühle.",
      type: "writing",
      promptText: "1. Ich finde es nicht gut, wenn ...\n2. Ich bin glücklich, wenn ...\n3. Ich bin traurig, wenn ...\n4. Wenn ich ..., habe ich Angst.\n5. Wenn ich ..., entspanne ich mich.\n6. Wenn ich ..., freue ich mich sehr.",
      solutionText: "ÜB R1 Beispiele: 1. … wenn Leute unpünktlich sind. · 2. … wenn ich Urlaub habe. · 3. … wenn meine Freunde weit weg wohnen. · 4. Wenn ich allein im Dunkeln bin, habe ich Angst. · 5. Wenn ich Musik höre, entspanne ich mich. · 6. Wenn ich gute Nachrichten bekomme, freue ich mich sehr."
    },
    {
      id: "ub_r2", source: "ÜB", badge: "ÜB R2", title: "Rückblick R2: Freude oder Bedauern ausdrücken",
      redemittelId: "r_freude_bedauern",
      instruction: "Lesen Sie die Informationen auf den Partnerkarten A und B und schreiben Sie zu jeder Information eine passende Reaktion.",
      stimulusHtml: `<div class="two-col-ref">
        <div><strong>Karte A:</strong> eine Einladung zu einer Party bekommen / an dem Tag lange arbeiten / nach der Arbeit zur Party fahren / nichts mehr zum Essen da sein</div>
        <div><strong>Karte B:</strong> eine Reise nach Basel machen / das Wetter schlecht sein / einen Schulfreund nach zehn Jahren wiedersehen / das Handy verlieren</div>
      </div>`,
      type: "writing",
      promptText: "A1 (Einladung bekommen): Super, das ist ja toll!\nA2 (lange arbeiten): Oh, schade! ...\nB1 (Reise nach Basel): ...\nB4 (Handy verlieren): ...",
      solutionText: "ÜB R2 Beispiele:\n• Freude: Das ist ja toll! / Ich freue mich riesig! / So ein Glück! / Das gibt’s doch nicht!\n• Bedauern: Schade! / Das tut mir (wirklich) leid. / So ein Pech! / Das darf doch nicht wahr sein!"
    },
    {
      id: "ub_r3", source: "ÜB", badge: "ÜB R3 · 🎧 1.39–1.40", title: "Rückblick R3: Veranstaltungstipps hören",
      audioId: "ub_1_39", audioId2: "ub_1_40", redemittelId: "r_veranstaltung",
      instruction: "Hören Sie die beiden Veranstaltungstipps (1.39 und 1.40) und ergänzen Sie die Informationen.",
      type: "cloze",
      items: [
        { pre: "1. Altstadtfest — Wann ist das Fest? ", post: "", ans: "Samstag und Sonntag von 12 bis 22 Uhr", alt: ["Samstag und Sonntag, 12 bis 22 Uhr", "Sa und So 12–22 Uhr"] },
        { pre: "1. Altstadtfest — Was gibt es? ", post: "", ans: "Musik, Tanz, Theater und gutes Essen" },
        { pre: "1. Altstadtfest — Welche Straßenbahn fährt hin? ", post: "", ans: "Nummer 16", alt: ["16", "Straßenbahn 16"] },
        { pre: "2. Chiemsee-Festival — Wie viele Bands spielen? ", post: "", ans: "zwei", alt: ["2", "zwei Bands"] },
        { pre: "2. Chiemsee-Festival — Was kostet eine Karte? ", post: "", ans: "34 Euro", alt: ["34 €"] },
        { pre: "2. Chiemsee-Festival — Um wie viel Uhr fängt es an? ", post: "", ans: "20 Uhr", alt: ["um 20 Uhr", "20:00 Uhr"] }
      ],
      solutionText: "ÜB R3: 1. Altstadtfest: Samstag und Sonntag von 12 bis 22 Uhr · Musik, Tanz, Theater und gutes Essen · Nummer 16. · 2. Chiemsee-Festival: zwei Bands · 34 Euro · 20 Uhr."
    },
    {
      id: "ub_lws1", source: "ÜB", badge: "ÜB LWS 1", title: "Lernwortschatz (ÜB S. 129): Positive und negative Gefühle",
      instruction: "Notieren Sie aus dem Lernwortschatz möglichst viele positive (😊) und negative (☹️) Gefühle.",
      type: "writing",
      promptText: "😊 Positive Gefühle: glücklich, froh, stolz, die Freude, ...\n☹️ Negative Gefühle: traurig, genervt, nervös, gestresst, ärgerlich, sauer, Angst haben, ...",
      solutionText: "ÜB LWS 1 Beispiel:\n• 😊 die Freude, glücklich, stolz, sich wohlfühlen, sich freuen\n• ☹️ Angst haben, traurig, unglücklich, ärgerlich, genervt, gestresst, nervös, sauer, unangenehm"
    },
    {
      id: "ub_lws2", source: "ÜB", badge: "ÜB LWS 2", title: "Lernwortschatz (ÜB S. 129): In Situationen reagieren",
      redemittelId: "r_freude_bedauern",
      instruction: "Schreiben Sie zu jeder der drei Situationen aus dem Lernwortschatz eine passende Reaktion.",
      stimulusHtml: `<div class="note-box">
        1. Sie bekommen eine Einladung zu einer Hochzeit.<br>
        2. Sie haben einen Freund / eine Freundin nicht angerufen.<br>
        3. Ein Wasserglas ist auf den Boden gefallen. Ihr Kollege / Ihre Kollegin entschuldigt sich.
      </div>`,
      type: "writing",
      promptText: "1. (Einladung zur Hochzeit): ...\n2. (nicht angerufen): ...\n3. (Wasserglas gefallen): ...",
      solutionText: "ÜB LWS 2 Beispiele:\n1. Tausend Dank für die Einladung! Ich freue mich riesig und komme sehr gern!\n2. Entschuldige bitte, ich habe dich gestern nicht angerufen. Es tut mir wirklich leid!\n3. Das macht doch nichts! Keine Sorge, es ist alles okay."
    }
  ]
};

const MODULES = [MOD1, MOD2, MOD3, MOD4, MOD5];

// ============================================================================
// VOCABULARY — OFFICIAL ÜB LERNWORTSCHATZ (THEMA SECTIONS) + KAPITELWORTSCHATZ
// ============================================================================

const VOCAB_DATA = [
  // Thema 1: besondere Ereignisse (27)
  { id: "geburt", thema: "besondere Ereignisse", aufgabe: "1a", type: "noun", de: "die Geburt, -en", speak: "die Geburt, die Geburten", en: "birth", ar: "الولادة / الميلاد", ex: "Vielen Dank für die Glückwünsche zur Geburt von Leon!" },
  { id: "schmuecken", thema: "besondere Ereignisse", aufgabe: "1a", type: "verb", de: "schmücken", speak: "schmücken", en: "to decorate", ar: "يزين", ex: "Zur Geburt schmücken sie das Haus mit einem Storch." },
  { id: "geburtstagsparty", thema: "besondere Ereignisse", aufgabe: "4d", type: "noun", de: "die Geburtstagsparty, -s", speak: "die Geburtstagsparty, die Geburtstagspartys", en: "birthday party", ar: "حفلة عيد ميلاد", ex: "Hast du Lust, zu meiner Geburtstagsparty zu kommen?" },
  { id: "schultag", thema: "besondere Ereignisse", aufgabe: "1a", type: "noun", de: "der Schultag, -e", speak: "der Schultag, die Schultage", en: "school day", ar: "اليوم الدراسي", ex: "Heute ist dein erster Schultag!" },
  { id: "fuehrerschein", thema: "besondere Ereignisse", aufgabe: "1a", type: "noun", de: "der Führerschein, -e", speak: "der Führerschein, die Führerscheine", en: "driver's license", ar: "رخصة القيادة", ex: "Meine Schwester hat jetzt ihren Führerschein." },
  { id: "fuehrerscheinpruefung", thema: "besondere Ereignisse", aufgabe: "1a", type: "noun", de: "die Führerscheinprüfung, -en", speak: "die Führerscheinprüfung, die Führerscheinprüfungen", en: "driving test", ar: "امتحان القيادة", ex: "Vor der Führerscheinprüfung war ich sehr nervös." },
  { id: "bestehen", thema: "besondere Ereignisse", aufgabe: "1a", type: "verb", de: "bestehen, er besteht, hat bestanden", speak: "bestehen, er besteht, hat bestanden", en: "to pass (an exam)", ar: "ينجح / يجتاز (امتحاناً)", ex: "Herzlichen Glückwunsch! Du hast die Prüfung bestanden." },
  { id: "club", thema: "besondere Ereignisse", aufgabe: "5a", type: "noun", de: "der Club, -s", speak: "der Club, die Clubs", en: "club / nightclub", ar: "النادي (الليلي)", ex: "Alle gehen gern in Clubs und tanzen." },
  { id: "brautpaar", thema: "besondere Ereignisse", aufgabe: "4a", type: "noun", de: "das Brautpaar, -e", speak: "das Brautpaar, die Brautpaare", en: "bridal couple / bride and groom", ar: "العروسان", ex: "Liebes Brautpaar, herzlichen Glückwunsch zur Hochzeit!" },
  { id: "ring", thema: "besondere Ereignisse", aufgabe: "1a", type: "noun", de: "der Ring, -e", speak: "der Ring, die Ringe", en: "ring", ar: "الخاتم", ex: "Das Brautpaar trägt Ringe am Finger." },
  { id: "platz", thema: "besondere Ereignisse", aufgabe: "1a", type: "noun", de: "der Platz, \"-e", speak: "der Platz, die Plätze", en: "place / rank", ar: "المركز / المكان", ex: "Erster Platz! Ich habe gewonnen!" },
  { id: "sieg", thema: "besondere Ereignisse", aufgabe: "1a", type: "noun", de: "der Sieg, -e", speak: "der Sieg, die Siege", en: "victory / win", ar: "الفوز / النصر", ex: "Der Sieg beim Marathon war ein großes Erlebnis." },
  { id: "medaille", thema: "besondere Ereignisse", aufgabe: "1a", type: "noun", de: "die Medaille, -n", speak: "die Medaille, die Medaillen", en: "medal", ar: "الميدالية", ex: "Ich bin beim Marathon mitgelaufen und habe eine Medaille bekommen." },
  { id: "feuerwerk", thema: "besondere Ereignisse", aufgabe: "10a", type: "noun", de: "das Feuerwerk, -e", speak: "das Feuerwerk, die Feuerwerke", en: "fireworks", ar: "الألعاب النارية", ex: "Die Kieler Woche endet immer mit einem Feuerwerk." },
  { id: "dabei_sein", thema: "besondere Ereignisse", aufgabe: "11a", type: "verb", de: "dabei sein", speak: "dabei sein", en: "to be there / participate", ar: "يكون حاضراً / يشارك", ex: "Schade, wenn jemand Geburtstag hat und ich nicht dabei sein kann." },
  { id: "babykleidung", thema: "besondere Ereignisse", aufgabe: "1a", type: "noun", de: "die Babykleidung (Sg.)", speak: "die Babykleidung", en: "baby clothes", ar: "ملابس الأطفال الرضع", ex: "Vor dem Fenster hängt süße Babykleidung." },
  { id: "brautkleid", thema: "besondere Ereignisse", aufgabe: "1a", type: "noun", de: "das Brautkleid, -er", speak: "das Brautkleid, die Brautkleider", en: "wedding dress", ar: "فستان الزفاف", ex: "Die Braut trägt ein weißes Brautkleid." },
  { id: "gebaeck", thema: "besondere Ereignisse", aufgabe: "1a", type: "noun", de: "das Gebäck (Sg.)", speak: "das Gebäck", en: "pastries / baked goods", ar: "المخبوزات / الحلويات", ex: "Sie hat Gebäck für die neuen Kollegen mitgebracht." },
  { id: "schulranzen", thema: "besondere Ereignisse", aufgabe: "1a", type: "noun", de: "der Schulranzen, -", speak: "der Schulranzen, die Schulranzen", en: "schoolbag / satchel", ar: "الحقيبة المدرسية", ex: "Nimm deinen Schulranzen, wir gehen in die Schule!" },
  { id: "schultuete", thema: "besondere Ereignisse", aufgabe: "1a", type: "noun", de: "die Schultüte, -n", speak: "die Schultüte, die Schultüten", en: "first-day-of-school cone", ar: "قرطاس أول يوم دراسي (مملوء بالحلوى)", ex: "In der Schultüte sind Schokolade und Spielsachen." },
  { id: "storch", thema: "besondere Ereignisse", aufgabe: "1a", type: "noun", de: "der Storch, \"-e", speak: "der Storch, die Störche", en: "stork", ar: "طائر اللقلق", ex: "An der Wand hängt ein großer Storch zur Geburt." },
  { id: "horrorfilm", thema: "besondere Ereignisse", aufgabe: "3b", type: "noun", de: "der Horrorfilm, -e", speak: "der Horrorfilm, die Horrorfilme", en: "horror movie", ar: "فيلم رعب", ex: "Wenn ich einen Horrorfilm sehe, habe ich Angst." },
  { id: "musikfan", thema: "besondere Ereignisse", aufgabe: "10a", type: "noun", de: "der Musikfan, -s", speak: "der Musikfan, die Musikfans", en: "music fan", ar: "محب الموسيقى", ex: "Auch Musikfans haben Spaß auf der Kieler Woche." },
  { id: "segelregatta", thema: "besondere Ereignisse", aufgabe: "10a", type: "noun", de: "die Segelregatta, Segelregatten", speak: "die Segelregatta, die Segelregatten", en: "sailing regatta", ar: "سباق القوارب الشراعية", ex: "Die Kieler Woche ist eine berühmte Segelregatta." },
  { id: "segelsport", thema: "besondere Ereignisse", aufgabe: "10a", type: "noun", de: "der Segelsport (Sg.)", speak: "der Segelsport", en: "sailing (sport)", ar: "رياضة الإبحار الشراعي", ex: "4.000 Segler nehmen an der größten Segelsport-Veranstaltung teil." },
  { id: "segler", thema: "besondere Ereignisse", aufgabe: "10a", type: "noun", de: "der Segler, -", speak: "der Segler, die Segler", en: "sailor (male)", ar: "البحار / متسابق القوارب الشراعية", ex: "Die Segler kommen aus 70 Nationen." },
  { id: "seglerin", thema: "besondere Ereignisse", aufgabe: "10a", type: "noun", de: "die Seglerin, -nen", speak: "die Seglerin, die Seglerinnen", en: "sailor (female)", ar: "البحّارة / متسابقة القوارب الشراعية", ex: "Viele Seglerinnen fahren bei der Regatta mit." },

  // Thema 2: Glückwünsche ausdrücken (10)
  { id: "glueckwunschkarte", thema: "Glückwünsche ausdrücken", aufgabe: "4a", type: "noun", de: "die Glückwunschkarte, -n", speak: "die Glückwunschkarte, die Glückwunschkarten", en: "greeting / congratulations card", ar: "بطاقة تهنئة", ex: "Sie haben viele Glückwunschkarten zur Hochzeit bekommen." },
  { id: "karte", thema: "Glückwünsche ausdrücken", aufgabe: "4a", type: "noun", de: "die Karte, -n", speak: "die Karte, die Karten", en: "card", ar: "البطاقة", ex: "Sie hat eine Karte zum Geburtstag bekommen." },
  { id: "gratulieren", thema: "Glückwünsche ausdrücken", aufgabe: "4a", type: "verb", de: "gratulieren", speak: "gratulieren", en: "to congratulate", ar: "يهنئ", ex: "Wir gratulieren euch sehr herzlich zur Hochzeit!" },
  { id: "wie", thema: "Glückwünsche ausdrücken", aufgabe: "4a", type: "other", de: "wie (Wie schön, ihr heiratet!)", speak: "wie schön", en: "how (exclamation)", ar: "كم (يا له من أمر جميل!)", ex: "Wie schön, ihr heiratet!" },
  { id: "alles_gute", thema: "Glückwünsche ausdrücken", aufgabe: "4a", type: "other", de: "Alles Gute!", speak: "Alles Gute!", en: "All the best!", ar: "كل التمنيات الطيبة / كل عام وأنت بخير!", ex: "Alles Gute zum Geburtstag!" },
  { id: "bedanken", thema: "Glückwünsche ausdrücken", aufgabe: "4b", type: "verb", de: "sich bedanken (bei + D.)", speak: "sich bedanken", en: "to thank / say thank you", ar: "يشكر (لدى...)", ex: "Wir möchten uns für die Geschenke bedanken." },
  { id: "tausend_dank", thema: "Glückwünsche ausdrücken", aufgabe: "4a", type: "other", de: "tausend Dank", speak: "tausend Dank", en: "thanks a million / many thanks", ar: "ألف شكر", ex: "Tausend Dank für die Einladung zu eurer Hochzeit!" },
  { id: "absage", thema: "Glückwünsche ausdrücken", aufgabe: "4a", type: "noun", de: "die Absage, -n", speak: "die Absage, die Absagen", en: "cancellation / polite refusal", ar: "الاعتذار عن الحضور / الإلغاء", ex: "Karte B ist eine Glückwunschkarte und eine Absage." },
  { id: "stehen", thema: "Glückwünsche ausdrücken", aufgabe: "4c", type: "verb", de: "stehen, er steht, hat gestanden", speak: "stehen, er steht, hat gestanden", en: "to be written (on a card)", ar: "مكتوب / يقف", ex: "Was steht auf der Karte?" },
  { id: "dankeskarte", thema: "Glückwünsche ausdrücken", aufgabe: "4a", type: "noun", de: "die Dankeskarte, -n", speak: "die Dankeskarte, die Dankeskarten", en: "thank-you card", ar: "بطاقة شكر", ex: "Nach der Hochzeit schicken Julia und Nils eine Dankeskarte." },

  // Thema 3: Gefühle (36)
  { id: "gefuehl", thema: "Gefühle", aufgabe: "1a", type: "noun", de: "das Gefühl, -e", speak: "das Gefühl, die Gefühle", en: "feeling / emotion", ar: "الشعور / الإحساس", ex: "In diesem Kapitel sprechen wir über große und kleine Gefühle." },
  { id: "emotion", thema: "Gefühle", aufgabe: "9b", type: "noun", de: "die Emotion, -en", speak: "die Emotion, die Emotionen", en: "emotion", ar: "العاطفة / الانفعال", ex: "Erkennen Sie die Emotion beim Hören?" },
  { id: "angst_haben", thema: "Gefühle", aufgabe: "3a", type: "verb", de: "Angst haben", speak: "Angst haben", en: "to be scared / afraid", ar: "يشعر بالخوف", ex: "Wenn ich einen Horrorfilm sehe, habe ich Angst." },
  { id: "keine_ahnung", thema: "Gefühle", aufgabe: "6c", type: "other", de: "keine Ahnung haben", speak: "keine Ahnung haben", en: "to have no idea", ar: "لا يملك أي فكرة", ex: "Kommst du heute? — Keine Ahnung!" },
  { id: "laune", thema: "Gefühle", aufgabe: "3e", type: "noun", de: "die Laune, -n", speak: "die Laune, die Launen", en: "mood", ar: "المزاج", ex: "Ich habe heute schlechte Laune." },
  { id: "liebe", thema: "Gefühle", aufgabe: "4a", type: "noun", de: "die Liebe (Sg.)", speak: "die Liebe", en: "love (Alles Liebe = Lots of love)", ar: "الحب / المودة", ex: "Alles Liebe zur Hochzeit!" },
  { id: "wohlfuehlen", thema: "Gefühle", aufgabe: "11a", type: "verb", de: "sich wohl|fühlen", speak: "sich wohlfühlen", en: "to feel comfortable / at ease", ar: "يشعر بالراحة / الارتياح", ex: "Jetzt fühle ich mich in Kiel sehr wohl." },
  { id: "freude", thema: "Gefühle", aufgabe: "8b", type: "noun", de: "die Freude, -n", speak: "die Freude, die Freuden", en: "joy / pleasure", ar: "الفرح / السرور", ex: "Freude oder Bedauern ausdrücken." },
  { id: "das_ist_ja_toll", thema: "Gefühle", aufgabe: "8b", type: "other", de: "Das ist ja toll!", speak: "Das ist ja toll!", en: "That's great!", ar: "هذا رائع حقاً!", ex: "Du bist auch hier? Das ist ja toll!" },
  { id: "freue_mich_riesig", thema: "Gefühle", aufgabe: "8b", type: "other", de: "Ich freue mich riesig.", speak: "Ich freue mich riesig.", en: "I'm really / hugely happy.", ar: "أنا سعيد جداً للغاية.", ex: "Wahnsinn! Ich freue mich riesig!" },
  { id: "so_ein_glueck", thema: "Gefühle", aufgabe: "8b", type: "other", de: "So ein Glück!", speak: "So ein Glück!", en: "What luck! / How lucky!", ar: "يا لحسن الحظ!", ex: "So ein Glück, dass er gerade in Deutschland ist!" },
  { id: "aergern", thema: "Gefühle", aufgabe: "5c", type: "verb", de: "sich ärgern (über + A.)", speak: "sich ärgern", en: "to get annoyed / angry (about)", ar: "ينزعج / يغضب (من...)", ex: "Ich ärgere mich über meinen Bruder." },
  { id: "streiten", thema: "Gefühle", aufgabe: "7a", type: "verb", de: "sich streiten, er streitet, hat gestritten", speak: "sich streiten, er streitet, hat gestritten", en: "to argue / quarrel", ar: "يتشاجر / يتجادل", ex: "Mit wem streitest du dich manchmal?" },
  { id: "bedauern", thema: "Gefühle", aufgabe: "8b", type: "noun", de: "das Bedauern (Sg.)", speak: "das Bedauern", en: "regret / sympathy", ar: "الأسف / التعاطف", ex: "Mit „Schade!“ drückt man Bedauern aus." },
  { id: "tut_mir_leid", thema: "Gefühle", aufgabe: "8b", type: "other", de: "Das tut mir (wirklich) leid.", speak: "Das tut mir wirklich leid.", en: "I'm (really) sorry.", ar: "أنا آسف (حقاً).", ex: "Entschuldige bitte, das tut mir wirklich leid." },
  { id: "schade", thema: "Gefühle", aufgabe: "8b", type: "other", de: "Schade!", speak: "Schade!", en: "What a pity! / Too bad!", ar: "يا للأسف!", ex: "Schade, dass wir uns so wenig sehen!" },
  { id: "beruhigen", thema: "Gefühle", aufgabe: "8b", type: "verb", de: "beruhigen", speak: "beruhigen", en: "to calm down / reassure", ar: "يهدئ / يطمئن", ex: "Mit „Keine Sorge“ kann man jemanden beruhigen." },
  { id: "macht_nichts", thema: "Gefühle", aufgabe: "8b", type: "other", de: "Das macht (doch) nichts.", speak: "Das macht doch nichts.", en: "It doesn't matter. / Never mind.", ar: "لا بأس / لا يهم.", ex: "Kein Problem, das macht doch nichts." },
  { id: "geht_schon_wieder", thema: "Gefühle", aufgabe: "8b", type: "other", de: "Es geht schon wieder.", speak: "Es geht schon wieder.", en: "I'm fine again now.", ar: "لقد تحسّن الوضع / أنا بخير الآن.", ex: "Keine Sorge. Es geht schon wieder." },
  { id: "alles_okay", thema: "Gefühle", aufgabe: "8b", type: "other", de: "Es ist alles okay.", speak: "Es ist alles okay.", en: "Everything is okay.", ar: "كل شيء على ما يرام.", ex: "Nein, danke, es ist alles okay." },
  { id: "hoffen", thema: "Gefühle", aufgabe: "5c", type: "verb", de: "hoffen", speak: "hoffen", en: "to hope", ar: "يأمل / يتمنى", ex: "Ich hoffe, die Gäste tanzen auf der Party." },
  { id: "langweilen", thema: "Gefühle", aufgabe: "7a", type: "verb", de: "sich langweilen", speak: "sich langweilen", en: "to be bored", ar: "يشعر بالملل", ex: "Wann langweilst du dich?" },
  { id: "aufregend", thema: "Gefühle", aufgabe: "11a", type: "adj", de: "aufregend", speak: "aufregend", en: "exciting", ar: "مثير / مشوق", ex: "Das Leben im Ausland ist echt aufregend." },
  { id: "aufgeregt", thema: "Gefühle", aufgabe: "1a", type: "adj", de: "aufgeregt sein", speak: "aufgeregt sein", en: "to be excited / nervous", ar: "متحمس / متوتر", ex: "Am ersten Schultag ist Linus ganz aufgeregt." },
  { id: "aergerlich", thema: "Gefühle", aufgabe: "9a", type: "adj", de: "ärgerlich", speak: "ärgerlich", en: "annoyed / angry", ar: "غاضب / منزعج", ex: "Satz 2 klingt sehr ärgerlich." },
  { id: "genervt", thema: "Gefühle", aufgabe: "3a", type: "adj", de: "genervt", speak: "genervt", en: "annoyed / irritated", ar: "متضايق / منزعج", ex: "Ich bin genervt, wenn ich im Regen warten muss." },
  { id: "gestresst", thema: "Gefühle", aufgabe: "9a", type: "adj", de: "gestresst", speak: "gestresst", en: "stressed", ar: "مضغوط / متوتر", ex: "Ich bin am Abend oft gestresst." },
  { id: "nervoes", thema: "Gefühle", aufgabe: "1a", type: "adj", de: "nervös", speak: "nervös", en: "nervous", ar: "متوتر / قلق", ex: "Ich bin nervös, wenn ich eine Prüfung habe." },
  { id: "sauer", thema: "Gefühle", aufgabe: "11a", type: "adj", de: "sauer, saurer, am sauersten", speak: "sauer", en: "angry / mad (colloquial)", ar: "غاضب / مستاء جداً", ex: "Er kommt schon wieder zu spät. Ich bin richtig sauer!" },
  { id: "schlimm", thema: "Gefühle", aufgabe: "11a", type: "adj", de: "schlimm", speak: "schlimm", en: "bad / terrible", ar: "سيئ / فظيع", ex: "Sie finden es nicht schlimm, wenn ich etwas nicht verstehe." },
  { id: "stolz", thema: "Gefühle", aufgabe: "1a", type: "adj", de: "stolz", speak: "stolz", en: "proud", ar: "فخور", ex: "Ich bin so stolz! Ich habe es geschafft!" },
  { id: "traurig", thema: "Gefühle", aufgabe: "3a", type: "adj", de: "traurig", speak: "traurig", en: "sad", ar: "حزين", ex: "Wenn meine Freundin wegfährt, bin ich traurig." },
  { id: "unangenehm", thema: "Gefühle", aufgabe: "8c", type: "adj", de: "unangenehm", speak: "unangenehm", en: "unpleasant / awkward", ar: "غير مريح / محرج", ex: "Oh, das ist mir so unangenehm!" },
  { id: "ungluecklich", thema: "Gefühle", aufgabe: "3a", type: "adj", de: "unglücklich", speak: "unglücklich", en: "unhappy", ar: "تعيس / غير سعيد", ex: "Nach dem Streit war sie unglücklich." },
  { id: "emotional", thema: "Gefühle", aufgabe: "9a", type: "adj", de: "emotional", speak: "emotional", en: "emotional", ar: "عاطفي / انفعالي", ex: "Emotionales Sprechen: Wie klingt der Satz?" },
  { id: "riesig", thema: "Gefühle", aufgabe: "8b", type: "adj", de: "riesig", speak: "riesig", en: "huge / enormously", ar: "هائل / كبير جداً", ex: "Ich freue mich riesig über deinen Besuch!" },

  // Thema 4: andere wichtige Wörter und Wendungen (51)
  { id: "erinnern", thema: "andere wichtige Wörter und Wendungen", aufgabe: "5c", type: "verb", de: "sich erinnern (an + A.)", speak: "sich erinnern", en: "to remember", ar: "يتذكر (شيئاً)", ex: "Erinnerst du dich an Tims Party?" },
  { id: "gewoehnen", thema: "andere wichtige Wörter und Wendungen", aufgabe: "11a", type: "verb", de: "sich gewöhnen (an + A.)", speak: "sich gewöhnen", en: "to get used to", ar: "يعتاد (على...)", ex: "Ich bin an die andere Währung gewöhnt." },
  { id: "austauschen", thema: "andere wichtige Wörter und Wendungen", aufgabe: "12b", type: "verb", de: "sich aus|tauschen", speak: "sich austauschen", en: "to exchange (ideas/experiences)", ar: "يتبادل (الآراء/الخبرات)", ex: "Wir tauschen uns über unsere Erfahrungen aus." },
  { id: "fallen", thema: "andere wichtige Wörter und Wendungen", aufgabe: "8c", type: "verb", de: "fallen, er fällt, ist gefallen", speak: "fallen, er fällt, ist gefallen", en: "to fall", ar: "يسقط / يقع", ex: "Das Glas ist auf den Teppich gefallen." },
  { id: "unterhalten", thema: "andere wichtige Wörter und Wendungen", aufgabe: "5c", type: "verb", de: "sich unterhalten, er unterhält, hat unterhalten", speak: "sich unterhalten, er unterhält, hat unterhalten", en: "to talk / chat / converse", ar: "يتحادث / يدردش", ex: "Auf der Party habe ich mich mit Tim unterhalten." },
  { id: "anbieten", thema: "andere wichtige Wörter und Wendungen", aufgabe: "11a", type: "verb", de: "an|bieten, er bietet an, hat angeboten", speak: "anbieten, er bietet an, hat angeboten", en: "to offer", ar: "يعرض / يقدم", ex: "Wenn ich Freunde einlade, möchte ich ihnen etwas anbieten." },
  { id: "ausruhen", thema: "andere wichtige Wörter und Wendungen", aufgabe: "7a", type: "verb", de: "sich aus|ruhen", speak: "sich ausruhen", en: "to rest / relax", ar: "يستريح / يرتاح", ex: "Wann ruhst du dich nach der Arbeit aus?" },
  { id: "aussprechen", thema: "andere wichtige Wörter und Wendungen", aufgabe: "4b", type: "verb", de: "aus|sprechen, er spricht aus, hat ausgesprochen", speak: "aussprechen, er spricht aus, hat ausgesprochen", en: "to express (wishes) / pronounce", ar: "ينطق / يعبّر عن", ex: "Glückwünsche aussprechen: Alles Gute!" },
  { id: "bewundern", thema: "andere wichtige Wörter und Wendungen", aufgabe: "10a", type: "verb", de: "bewundern", speak: "bewundern", en: "to admire", ar: "يُعجب بـ / يتأمل بإعجاب", ex: "Man kann auf der Kieler Woche viele alte Schiffe bewundern." },
  { id: "entscheiden", thema: "andere wichtige Wörter und Wendungen", aufgabe: "5c", type: "verb", de: "sich entscheiden, er entscheidet, hat entschieden", speak: "sich entscheiden, er entscheidet, hat entschieden", en: "to decide", ar: "يقرر", ex: "Hast du dich schon für eine Party entschieden?" },
  { id: "unterrichten", thema: "andere wichtige Wörter und Wendungen", aufgabe: "11a", type: "verb", de: "unterrichten", speak: "unterrichten", en: "to teach", ar: "يدرّس / يعلّم", ex: "Paula arbeitet in einer Sprachschule und unterrichtet Deutsch." },
  { id: "wegfahren", thema: "andere wichtige Wörter und Wendungen", aufgabe: "3b", type: "verb", de: "weg|fahren, er fährt weg, ist weggefahren", speak: "wegfahren, er fährt weg, ist weggefahren", en: "to go away / leave", ar: "يسافر بعيداً / يرحل", ex: "Wenn meine Freundin wegfährt, bin ich traurig." },
  { id: "ausserdem", thema: "andere wichtige Wörter und Wendungen", aufgabe: "10a", type: "other", de: "außerdem", speak: "außerdem", en: "besides / in addition", ar: "علاوة على ذلك / بالإضافة إلى ذلك", ex: "Außerdem kann man viele alte Schiffe bewundern." },
  { id: "inzwischen", thema: "andere wichtige Wörter und Wendungen", aufgabe: "11a", type: "other", de: "inzwischen", speak: "inzwischen", en: "meanwhile / by now", ar: "في غضون ذلك / الآن", ex: "Auch an die andere Währung habe ich mich inzwischen gewöhnt." },
  { id: "fruehjahr", thema: "andere wichtige Wörter und Wendungen", aufgabe: "11a", type: "noun", de: "das Frühjahr, -e", speak: "das Frühjahr, die Frühjahre", en: "spring (season)", ar: "فصل الربيع", ex: "Chandan ist seit dem Frühjahr in Kiel." },
  { id: "zukunft", thema: "andere wichtige Wörter und Wendungen", aufgabe: "4a", type: "noun", de: "die Zukunft (Sg.)", speak: "die Zukunft", en: "future", ar: "المستقبل", ex: "Für die Zukunft wünschen wir euch viel Glück." },
  { id: "gegenteil", thema: "andere wichtige Wörter und Wendungen", aufgabe: "12a ÜB", type: "noun", de: "das Gegenteil, -e", speak: "das Gegenteil, die Gegenteile", en: "opposite", ar: "العكس / الضد", ex: "Das Präfix un- drückt das Gegenteil aus." },
  { id: "wohnheim", thema: "andere wichtige Wörter und Wendungen", aufgabe: "11a", type: "noun", de: "das Wohnheim, -e", speak: "das Wohnheim, die Wohnheime", en: "dormitory / student residence", ar: "السكن الطلابي", ex: "Die Anmeldung im Wohnheim war sehr einfach." },
  { id: "verkehr", thema: "andere wichtige Wörter und Wendungen", aufgabe: "11a", type: "noun", de: "der Verkehr (Sg.)", speak: "der Verkehr", en: "traffic / public transport", ar: "حركة المرور / المواصلات", ex: "Im Verkehr sind die Busse meistens sehr pünktlich." },
  { id: "verspaetet", thema: "andere wichtige Wörter und Wendungen", aufgabe: "12a ÜB", type: "adj", de: "verspätet", speak: "verspätet", en: "delayed / late", ar: "متأخر", ex: "Das Gegenteil von verspätet ist pünktlich." },
  { id: "waehrung", thema: "andere wichtige Wörter und Wendungen", aufgabe: "11a", type: "noun", de: "die Währung, -en", speak: "die Währung, die Währungen", en: "currency", ar: "العملة", ex: "An die andere Währung habe ich mich inzwischen gewöhnt." },
  { id: "kostenlos", thema: "andere wichtige Wörter und Wendungen", aufgabe: "10d", type: "adj", de: "kostenlos", speak: "kostenlos", en: "free of charge", ar: "مجاني / بدون رسوم", ex: "Das Fest im Park ist kostenlos." },
  { id: "niemand", thema: "andere wichtige Wörter und Wendungen", aufgabe: "11a", type: "other", de: "niemand", speak: "niemand", en: "nobody / no one", ar: "لا أحد", ex: "Wenn ich sie treffe, ist meistens niemand pünktlich." },
  { id: "nirgends", thema: "andere wichtige Wörter und Wendungen", aufgabe: "11a", type: "other", de: "nirgends", speak: "nirgends", en: "nowhere", ar: "في أي مكان (نفي)", ex: "Nirgends musste ich lange warten." },
  { id: "fremd", thema: "andere wichtige Wörter und Wendungen", aufgabe: "11a", type: "adj", de: "fremd", speak: "fremd", en: "strange / unfamiliar", ar: "غريب / غير مألوف", ex: "Am Anfang habe ich mich etwas fremd gefühlt." },
  { id: "hilfsbereit", thema: "andere wichtige Wörter und Wendungen", aufgabe: "11a", type: "adj", de: "hilfsbereit", speak: "hilfsbereit", en: "helpful", ar: "متعاون / مستعد للمساعدة", ex: "Die Mitarbeiter waren sehr freundlich und hilfsbereit." },
  { id: "ordentlich", thema: "andere wichtige Wörter und Wendungen", aufgabe: "11a", type: "adj", de: "ordentlich", speak: "ordentlich", en: "tidy / orderly", ar: "مرتب / منظم", ex: "Man sagt, dass die Deutschen genau und ordentlich sind." },
  { id: "wahr", thema: "andere wichtige Wörter und Wendungen", aufgabe: "8b", type: "adj", de: "wahr", speak: "wahr", en: "true", ar: "حقيقي / صحيح", ex: "Entschuldige, das darf doch nicht wahr sein!" },
  { id: "weltweit", thema: "andere wichtige Wörter und Wendungen", aufgabe: "10a", type: "adj", de: "weltweit", speak: "weltweit", en: "worldwide", ar: "على مستوى العالم / عالمياً", ex: "Die Kieler Woche ist weltweit bekannt." },
  { id: "wenn_dann", thema: "andere wichtige Wörter und Wendungen", aufgabe: "3b", type: "other", de: "wenn …, dann …", speak: "wenn, dann", en: "when / if …, then …", ar: "عندما / إذا... فعندئذٍ...", ex: "Wenn meine Freundin wegfährt, dann bin ich traurig." },
  { id: "indonesien", thema: "andere wichtige Wörter und Wendungen", aufgabe: "2", type: "other", de: "Indonesien", speak: "Indonesien", en: "Indonesia", ar: "إندونيسيا", ex: "Bei uns in Indonesien dauert eine Hochzeit oft drei Tage." },
  { id: "dann", thema: "andere wichtige Wörter und Wendungen", aufgabe: "3b", type: "other", de: "dann", speak: "dann", en: "then", ar: "عندئذٍ / ثم", ex: "Wenn ich einen Horrorfilm sehe, dann habe ich Angst." },
  { id: "wenn", thema: "andere wichtige Wörter und Wendungen", aufgabe: "3b", type: "other", de: "wenn", speak: "wenn", en: "when / whenever / if", ar: "عندما / إذا / كلما", ex: "Ich bin nervös, wenn ich eine Prüfung habe." },
  { id: "reflexiv", thema: "andere wichtige Wörter und Wendungen", aufgabe: "6a", type: "adj", de: "reflexiv", speak: "reflexiv", en: "reflexive", ar: "منعكس (نحو)", ex: "Gibt es in Ihrer Sprache auch reflexive Verben?" },
  { id: "reflexivpronomen", thema: "andere wichtige Wörter und Wendungen", aufgabe: "6a", type: "noun", de: "das Reflexivpronomen, -", speak: "das Reflexivpronomen, die Reflexivpronomen", en: "reflexive pronoun", ar: "ضمير منعكس", ex: "Markieren Sie das Subjekt und das Reflexivpronomen." },
  { id: "erkennen", thema: "andere wichtige Wörter und Wendungen", aufgabe: "9b", type: "verb", de: "erkennen, er erkennt, hat erkannt", speak: "erkennen, er erkennt, hat erkannt", en: "to recognize", ar: "يتعرف على / يميّز", ex: "Erkennen Sie die Emotion im Hörtext?" },
  { id: "nation", thema: "andere wichtige Wörter und Wendungen", aufgabe: "10a", type: "noun", de: "die Nation, -en", speak: "die Nation, die Nationen", en: "nation", ar: "الأمة / الدولة", ex: "4.000 Segler aus 70 Nationen nehmen teil." },
  { id: "nord", thema: "andere wichtige Wörter und Wendungen", aufgabe: "10a", type: "other", de: "Nord-", speak: "Norddeutschland", en: "north- / northern", ar: "شمال-", ex: "Jedes Jahr findet in Norddeutschland die Kieler Woche statt." },
  { id: "gestalten", thema: "andere wichtige Wörter und Wendungen", aufgabe: "10d", type: "verb", de: "gestalten", speak: "gestalten", en: "to design / create", ar: "يصمم / ينسق", ex: "Gestalten Sie ein Plakat über ein Fest in D-A-CH." },
  { id: "argentinien", thema: "andere wichtige Wörter und Wendungen", aufgabe: "11a", type: "other", de: "Argentinien", speak: "Argentinien", en: "Argentina", ar: "الأرجنتين", ex: "Paula ist seit zwei Monaten in Argentinien." },
  { id: "europa", thema: "andere wichtige Wörter und Wendungen", aufgabe: "11a", type: "other", de: "Europa", speak: "Europa", en: "Europe", ar: "أوروبا", ex: "Die Kursteilnehmer fragen oft nach Deutschland und Europa." },
  { id: "jeweils", thema: "andere wichtige Wörter und Wendungen", aufgabe: "11a", type: "other", de: "jeweils", speak: "jeweils", en: "each / in each case", ar: "في كل حالة / على التوالي", ex: "Lesen Sie jeweils zu zweit einen Text." },
  { id: "tango", thema: "andere wichtige Wörter und Wendungen", aufgabe: "11a", type: "noun", de: "der Tango, -s", speak: "der Tango, die Tangos", en: "tango", ar: "رقصة التانغو", ex: "Ich habe gedacht, alle können super Tango tanzen." },
  { id: "tango_musik", thema: "andere wichtige Wörter und Wendungen", aufgabe: "11a", type: "noun", de: "die Tango-Musik (Sg.)", speak: "die Tango-Musik", en: "tango music", ar: "موسيقى التانغو", ex: "Zum Glück hören nicht alle nur Tango-Musik." },
  { id: "zu_inf", thema: "andere wichtige Wörter und Wendungen", aufgabe: "11a", type: "other", de: "zu (etwas zu essen)", speak: "etwas zu essen", en: "to (something to eat)", ar: "لـ (شيء للأكل)", ex: "Sie bringen immer etwas zu essen mit." },
  { id: "hauptthema", thema: "andere wichtige Wörter und Wendungen", aufgabe: "11b", type: "noun", de: "das Hauptthema, Hauptthemen", speak: "das Hauptthema, die Hauptthemen", en: "main topic", ar: "الموضوع الرئيسي", ex: "Notieren Sie für jeden Abschnitt das Hauptthema." },
  { id: "zeile", thema: "andere wichtige Wörter und Wendungen", aufgabe: "11b", type: "noun", de: "die Zeile, -n", speak: "die Zeile, die Zeilen", en: "line (of text)", ar: "السطر", ex: "Zeile 1–4: Mein Sprachkurs in Argentinien." },
  { id: "strukturieren", thema: "andere wichtige Wörter und Wendungen", aufgabe: "11c", type: "verb", de: "strukturieren", speak: "strukturieren", en: "to structure", ar: "ينظم / يهيكل", ex: "Texte strukturieren hilft beim Verstehen." },
  { id: "unordentlich", thema: "andere wichtige Wörter und Wendungen", aufgabe: "12a ÜB", type: "adj", de: "unordentlich", speak: "unordentlich", en: "untidy / messy", ar: "غير مرتب / فوضوي", ex: "Das Gegenteil von ordentlich ist unordentlich." },
  { id: "unsympathisch", thema: "andere wichtige Wörter und Wendungen", aufgabe: "12a ÜB", type: "adj", de: "unsympathisch", speak: "unsympathisch", en: "unlikable / unpleasant", ar: "غير لطيف / بغيض", ex: "Das Gegenteil von nett ist unsympathisch." },
  { id: "unwichtig", thema: "andere wichtige Wörter und Wendungen", aufgabe: "12a ÜB", type: "adj", de: "unwichtig", speak: "unwichtig", en: "unimportant", ar: "غير مهم", ex: "Das Gegenteil von wichtig ist unwichtig." }
];
  

  const PAGE_MAP = {
    kb_1a: 42, kb_1b: 42, kb_1c: 42,
    kb_2: 43,
    kb_3a: 44, kb_3b: 44, kb_3c: 44, kb_3d: 44,
    kb_3e: 45, kb_4a: 45, kb_4b: 45, kb_4c: 45, kb_4d: 45,
    kb_5a: 46, kb_5b: 46, kb_5c: 46, kb_6a: 46, kb_6b: 46, kb_6c: 46,
    kb_7: 47, kb_8a: 47, kb_8b: 47, kb_8c: 47, kb_9a: 47, kb_9b: 47, kb_9c: 47,
    kb_10a: 48, kb_10b: 48, kb_10c: 48,
    kb_11a: 49, kb_11b: 49, kb_12: 49,
    kb_13a: 50, kb_13b: 50, kb_13c: 50, kb_14a: 50, kb_14b: 50, kb_15a: 50, kb_15b: 50,
    ub_1a: 118, ub_1b: 118,
    ub_1c: 119, ub_2: 119, ub_3a_1: 119, ub_3a_2: 119,
    ub_3b: 120, ub_3c: 120, ub_3d: 120,
    ub_3e: 121, ub_3f: 121, ub_3g: 121, ub_4a: 121,
    ub_4b: 122, ub_4c: 122, ub_5: 122,
    ub_6a: 123, ub_6b: 123, ub_6c: 123,
    ub_7: 124, ub_8a: 124, ub_8b: 124, ub_8c: 124, ub_9a: 124, ub_9b: 124,
    ub_10a: 125, ub_10b: 125,
    ub_11: 126, ub_12a: 126, ub_12b: 126,
    ub_r1: 127, ub_r2: 127, ub_r3: 127,
    ub_lws1: 129, ub_lws2: 129
  };

  const tasksById = {};
  const allTasks = [];
  MODULES.forEach(mod => {
    mod.tasks.forEach(t => {
      t.moduleId = mod.id;
      t.moduleShort = mod.short;
      t.bookPage = PAGE_MAP[t.id] || null;
      tasksById[t.id] = t;
      allTasks.push(t);
    });
  });

  const kbPages = [
  {
    "page": 42,
    "word": "zweiundvierzig",
    "side": "even",
    "topic": "",
    "tasks": [
      "kb_1a",
      "kb_1b",
      "kb_1c"
    ],
    "img": "assets/kap4_v2/bg/kb42.webp"
  },
  {
    "page": 43,
    "word": "dreiundvierzig",
    "side": "odd",
    "topic": "",
    "tasks": [
      "kb_2"
    ],
    "img": "assets/kap4_v2/bg/kb43.webp"
  },
  {
    "page": 44,
    "word": "vierundvierzig",
    "side": "even",
    "topic": "über Gefühle sprechen",
    "tasks": [
      "kb_3a",
      "kb_3b",
      "kb_3c",
      "kb_3d"
    ],
    "img": "assets/kap4_v2/bg/kb44.webp"
  },
  {
    "page": 45,
    "word": "fünfundvierzig",
    "side": "odd",
    "topic": "über Gefühle sprechen, Glückwünsche ausdrücken, sich bedanken",
    "tasks": [
      "kb_3e",
      "kb_4a",
      "kb_4b",
      "kb_4c",
      "kb_4d"
    ],
    "img": "assets/kap4_v2/bg/kb45.webp"
  },
  {
    "page": 46,
    "word": "sechsundvierzig",
    "side": "even",
    "topic": "Freude oder Bedauern ausdrücken",
    "tasks": [
      "kb_5a",
      "kb_5b",
      "kb_5c",
      "kb_6a",
      "kb_6b",
      "kb_6c"
    ],
    "img": "assets/kap4_v2/bg/kb46.webp"
  },
  {
    "page": 47,
    "word": "siebenundvierzig",
    "side": "odd",
    "topic": "Freude oder Bedauern ausdrücken",
    "tasks": [
      "kb_7",
      "kb_8a",
      "kb_8b",
      "kb_8c",
      "kb_9a",
      "kb_9b",
      "kb_9c"
    ],
    "img": "assets/kap4_v2/bg/kb47.webp"
  },
  {
    "page": 48,
    "word": "achtundvierzig",
    "side": "even",
    "topic": "über ein Ereignis / eine Veranstaltung sprechen",
    "tasks": [
      "kb_10a",
      "kb_10b",
      "kb_10c"
    ],
    "img": "assets/kap4_v2/bg/kb48.webp"
  },
  {
    "page": 49,
    "word": "neunundvierzig",
    "side": "odd",
    "topic": "Blogs verstehen und schreiben",
    "tasks": [
      "kb_11a",
      "kb_11b",
      "kb_12"
    ],
    "img": "assets/kap4_v2/bg/kb49.webp"
  },
  {
    "page": 50,
    "word": "fünfzig",
    "side": "even",
    "topic": "hören und sehen",
    "tasks": [
      "kb_13a",
      "kb_13b",
      "kb_13c",
      "kb_14a",
      "kb_14b",
      "kb_15a",
      "kb_15b"
    ],
    "img": "assets/kap4_v2/bg/kb50.webp"
  },
  {
    "page": 51,
    "word": "einundfünfzig",
    "side": "odd",
    "topic": "kurz und klar: Redemittel und Grammatik",
    "tasks": [],
    "img": "assets/kap4_v2/bg/kb51.webp"
  }
];

  const ubPages = [
  {
    "page": 118,
    "word": "einhundertachtzehn",
    "side": "even",
    "topic": "Informationen in Texten verstehen",
    "tasks": [
      "ub_1a",
      "ub_1b"
    ],
    "img": "assets/kap4_v2/bg/ub118.webp"
  },
  {
    "page": 119,
    "word": "einhundertneunzehn",
    "side": "odd",
    "topic": "über Gefühle sprechen, ein Fest beschreiben",
    "tasks": [
      "ub_1c",
      "ub_2",
      "ub_3a_1",
      "ub_3a_2"
    ],
    "img": "assets/kap4_v2/bg/ub119.webp"
  },
  {
    "page": 120,
    "word": "einhundertzwanzig",
    "side": "even",
    "topic": "über Gefühle sprechen",
    "tasks": [
      "ub_3b",
      "ub_3c",
      "ub_3d"
    ],
    "img": "assets/kap4_v2/bg/ub120.webp"
  },
  {
    "page": 121,
    "word": "einhunderteinundzwanzig",
    "side": "odd",
    "topic": "über Gefühle sprechen, Glückwünsche ausdrücken",
    "tasks": [
      "ub_3e",
      "ub_3f",
      "ub_3g",
      "ub_4a"
    ],
    "img": "assets/kap4_v2/bg/ub121.webp"
  },
  {
    "page": 122,
    "word": "einhundertzweiundzwanzig",
    "side": "even",
    "topic": "auf eine Einladung reagieren, aus Anzeigen passende Angebote auswählen",
    "tasks": [
      "ub_4b",
      "ub_4c",
      "ub_5"
    ],
    "img": "assets/kap4_v2/bg/ub122.webp"
  },
  {
    "page": 123,
    "word": "einhundertdreiundzwanzig",
    "side": "odd",
    "topic": "über eine Party / einen Abend sprechen",
    "tasks": [
      "ub_6a",
      "ub_6b",
      "ub_6c"
    ],
    "img": "assets/kap4_v2/bg/ub123.webp"
  },
  {
    "page": 124,
    "word": "einhundertvierundzwanzig",
    "side": "even",
    "topic": "über eine Party / einen Abend sprechen, Freude oder Bedauern ausdrücken",
    "tasks": [
      "ub_7",
      "ub_8a",
      "ub_8b",
      "ub_8c",
      "ub_9a",
      "ub_9b"
    ],
    "img": "assets/kap4_v2/bg/ub124.webp"
  },
  {
    "page": 125,
    "word": "einhundertfünfundzwanzig",
    "side": "odd",
    "topic": "über eine Veranstaltung sprechen",
    "tasks": [
      "ub_10a",
      "ub_10b"
    ],
    "img": "assets/kap4_v2/bg/ub125.webp"
  },
  {
    "page": 126,
    "word": "einhundertsechsundzwanzig",
    "side": "even",
    "topic": "über Erfahrungen im Ausland sprechen und schreiben",
    "tasks": [
      "ub_11",
      "ub_12a",
      "ub_12b"
    ],
    "img": "assets/kap4_v2/bg/ub126.webp"
  },
  {
    "page": 127,
    "word": "einhundertsiebenundzwanzig",
    "side": "odd",
    "topic": "Rückblick",
    "tasks": [
      "ub_r1",
      "ub_r2",
      "ub_r3"
    ],
    "img": "assets/kap4_v2/bg/ub127.webp"
  },
  {
    "page": 128,
    "word": "einhundertachtundzwanzig",
    "side": "even",
    "topic": "Lernwortschatz",
    "tasks": [],
    "img": "assets/kap4_v2/bg/ub128.webp"
  },
  {
    "page": 129,
    "word": "einhundertneunundzwanzig",
    "side": "odd",
    "topic": "Lernwortschatz",
    "tasks": [
      "ub_lws1",
      "ub_lws2"
    ],
    "img": "assets/kap4_v2/bg/ub129.webp"
  }
];

  // Official Klett Onlineübungen 1–4 + Verlagsliste + Clips Overview + Wortschatz üben links
  const ONLINE_EXERCISES = [
    {
      id: "ou_1",
      nr: 1,
      kbRef: "KB 3d",
      kbPage: 44,
      taskId: "kb_3d",
      title: "Nebensätze mit wenn",
      instruction: "Bringen Sie die Sätze in die richtige Reihenfolge.",
      type: "order",
      klettUrl: "https://einstufungstests.klett-sprachen.de/eks/uebungen-nneu-a2-k04/",
      items: [
        { prefix: "Ich bin glücklich, wenn", prompt: "ich | kann | reisen", tokens: ["ich", "reisen", "kann"], ans: "ich reisen kann", alt: ["Ich bin glücklich, wenn ich reisen kann"] },
        { prefix: "Er ist traurig, wenn", prompt: "ich | bin | genervt", tokens: ["ich", "genervt", "bin"], ans: "ich genervt bin", alt: ["Er ist traurig, wenn ich genervt bin"] },
        { prefix: "Wir müssen lachen, wenn", prompt: "wir | sehen | Komödien | an", tokens: ["wir", "Komödien", "anschauen", "ansehen"], ans: "wir Komödien anschauen", alt: ["wir Komödien ansehen", "Wir müssen lachen, wenn wir Komödien anschauen", "Wir müssen lachen, wenn wir Komödien ansehen"] },
        { prefix: "Wenn du böse bist,", prompt: "du | sprichst | nicht | mit mir", tokens: ["sprichst", "du", "nicht", "mit mir"], ans: "sprichst du nicht mit mir", alt: ["Wenn du böse bist, sprichst du nicht mit mir"] },
        { prefix: "Wenn ihr eine Prüfung geschrieben habt,", prompt: "ihr | dann | schlaft | den ganzen Tag", tokens: ["dann", "schlaft", "ihr", "den ganzen Tag"], ans: "dann schlaft ihr den ganzen Tag", alt: ["schlaft ihr den ganzen Tag", "Wenn ihr eine Prüfung geschrieben habt, dann schlaft ihr den ganzen Tag"] },
        { prefix: "Wenn sie feiern,", prompt: "fröhlich | tanzen | sie", tokens: ["tanzen", "sie", "fröhlich"], ans: "tanzen sie fröhlich", alt: ["Wenn sie feiern, tanzen sie fröhlich"] }
      ]
    },
    {
      id: "ou_2",
      nr: 2,
      kbRef: "KB 6c",
      kbPage: 46,
      taskId: "kb_6c",
      title: "Reflexive Verben",
      instruction: "Ergänzen Sie die Sätze.",
      type: "wordbank",
      klettUrl: "https://einstufungstests.klett-sprachen.de/eks/uebungen-nneu-a2-k04/",
      wordBank: ["ausruhen", "entschuldigt", "Erinnerst", "gefreut", "gelangweilt", "gestritten", "geärgert", "unterhalten"],
      paragraphs: [
        "{{0}} du dich noch an die Geburtstagsparty letztes Jahr? Ich habe mich total auf die Feier {{1}} und meine Freunde eingeladen. Alle haben sich gut {{2}} und hatten Spaß. Niemand hat sich {{3}}.",
        "Nur Laura hatte schlechte Laune. Sie hat sich sehr laut mit ihrem Freund Sven {{4}}. Sie hat sich {{5}}, weil er das Geschenk für mich vergessen hat. Das war echt unangenehm. Zum Glück hat sie sich dann doch bei ihm {{6}}.",
        "Dieses Jahr feiere ich meinen Geburtstag nicht. Ich will mich lieber {{7}}."
      ],
      answers: ["Erinnerst", "gefreut", "unterhalten", "gelangweilt", "gestritten", "geärgert", "entschuldigt", "ausruhen"]
    },
    {
      id: "ou_3",
      nr: 3,
      kbRef: "KB 8b",
      kbPage: 47,
      taskId: "kb_8b",
      title: "Herzlichen Glückwunsch!",
      instruction: "Wie reagieren Sie? Wählen Sie aus.",
      type: "select",
      klettUrl: "https://einstufungstests.klett-sprachen.de/eks/uebungen-nneu-a2-k04/",
      items: [
        { q: "1. Ihre Großmutter feiert ihren 80. Geburtstag.", opts: ["Herzlichen Dank, liebe Oma!", "So ein Pech, Oma!", "Herzlichen Glückwunsch, liebe Oma!"], ans: "Herzlichen Glückwunsch, liebe Oma!" },
        { q: "2. Ihre beste Freundin hat gerade die Führerscheinprüfung bestanden.", opts: ["Ich gratuliere dir herzlich!", "Das tut mir so leid!", "Ich wünsche dir gute Besserung!"], ans: "Ich gratuliere dir herzlich!" },
        { q: "3. Sie haben eine Einladung zu einer Hochzeit bekommen.", opts: ["So ein Glück!", "Vielen Dank für die Einladung.", "Hauptsache, wir feiern jetzt."], ans: "Vielen Dank für die Einladung." },
        { q: "4. Sie machen eine Geburtstagsparty. Ein Freund ist leider krank und kann nicht kommen.", opts: ["Oh, schade! Hoffentlich wirst du schnell wieder gesund.", "Oh, ist das peinlich!", "Es ist alles okay."], ans: "Oh, schade! Hoffentlich wirst du schnell wieder gesund." },
        { q: "5. Sie haben zum Schulabschluss ein Geschenk bekommen.", opts: ["Danke, ich ärgere mich sehr.", "Danke, ich gratuliere dir sehr.", "Danke, ich freue mich sehr."], ans: "Danke, ich freue mich sehr." }
      ]
    },
    {
      id: "ou_4",
      nr: 4,
      kbRef: "KB 11a",
      kbPage: 49,
      taskId: "kb_11a",
      title: "Emotionen",
      instruction: "Sind die Emotionen positiv oder negativ? Wählen Sie.",
      type: "classify",
      klettUrl: "https://einstufungstests.klett-sprachen.de/eks/uebungen-nneu-a2-k04/",
      items: [
        { txt: "1. Sie ärgert sich sehr oft.", ans: "negativ" },
        { txt: "2. Ich finde es schön, wenn ihr mit mir feiert.", ans: "positiv" },
        { txt: "3. Ich freue mich sehr, dass ich hier Freunde gefunden habe.", ans: "positiv" },
        { txt: "4. Wir sind glücklich.", ans: "positiv" },
        { txt: "5. Sie sind genervt.", ans: "negativ" },
        { txt: "6. Ich finde es schade, wenn du nicht pünktlich bist.", ans: "negativ" },
        { txt: "7. Ich finde die Idee wunderbar!", ans: "positiv" },
        { txt: "8. Er ist sauer auf seinen Freund.", ans: "negativ" },
        { txt: "9. Ich fühle mich hier sehr wohl.", ans: "positiv" },
        { txt: "10. Meine Freundin ist seit gestern traurig.", ans: "negativ" },
        { txt: "11. Ich finde das Leben im Ausland aufregend.", ans: "positiv" },
        { txt: "12. Das Wohnheim gefällt mir so sehr.", ans: "positiv" },
        { txt: "13. Manchmal habe ich Angst.", ans: "negativ" },
        { txt: "14. Sie ist nervös, wenn sie lange warten muss.", ans: "negativ" }
      ]
    }
  ];

  const EXTRA_MEDIA = {
    verlagsliste: {
      title: "Kapitel 4: Große und kleine Gefühle",
      subtitle: "Wie sind Sie heute drauf? (Video)",
      youtubeId: "j6GRUVK_drw",
      youtubeUrl: "https://www.youtube.com/watch?v=j6GRUVK_drw",
      allangoListUrl: "https://www.allango.net/lists/detail/allango/a4666033-1703-4cb9-8151-fa7593f23ebe?shared=true",
      prompts: [
        { nr: "1.", txt: "„Wie sind Sie heute drauf?“ Was kann diese Frage bedeuten? Sprechen Sie zu zweit." },
        {
          nr: "2.",
          txt: "Sehen Sie das Video und notieren Sie:",
          bullets: [
            "Was bedeutet die Frage „Wie sind Sie heute drauf?“?",
            "Welche Gefühle nennen die Personen?",
            "Wann sind die Personen gut drauf?",
            "Was machen die Personen, wenn sie schlecht drauf sind?"
          ]
        },
        { nr: "3.", txt: "Vergleichen Sie zu zweit." },
        { nr: "4.", txt: "Wann sind Sie gut drauf? Was machen Sie, wenn sie schlecht drauf sind? Sprechen Sie zu zweit." }
      ]
    },
    clipsOverview: [
      { vidId: "vid_rc4", label: "Redemittel-Clip 1", title: "Freude oder Bedauern ausdrücken", kbRef: "KB 8b", src: "KB", page: 47, duration: "00:59", inPdf: true, allangoUrl: "https://www.allango.net/product/MAXP-607162/aug/978-3-12-607162-8?page=47&id=978-3-12-607162-8%2F1061toc20228&type=video" },
      { vidId: "vid_g9_11", label: "V09–11 (Gesamtfilm)", title: "Die Netzwerk-WG: Szenen 9–11 komplett", kbRef: "KB 3d", src: "KB", page: 44, duration: "03:13", inPdf: false, allangoUrl: "https://www.allango.net/product/MAXP-607162/aug/978-3-12-607162-8?page=44&id=978-3-12-607162-8%2F1046toc20213&type=video" },
      { vidId: "vid_9", label: "Video 9", title: "Schlechte Laune", kbRef: "KB 13a–c", src: "KB", page: 50, duration: "02:04", inPdf: false, allangoUrl: "https://www.allango.net/product/MAXP-607162/aug/978-3-12-607162-8?page=50&id=978-3-12-607162-8%2F1047toc20214&type=video" },
      { vidId: "vid_10", label: "Video 10", title: "Alles wieder gut!", kbRef: "KB 14a–b", src: "KB", page: 50, duration: "00:41", inPdf: false, allangoUrl: "https://www.allango.net/product/MAXP-607162/aug/978-3-12-607162-8?page=50&id=978-3-12-607162-8%2F1048toc20215&type=video" },
      { vidId: "vid_11", label: "Video 11", title: "Die Nachricht", kbRef: "KB 15a", src: "KB", page: 50, duration: "00:48", inPdf: false, allangoUrl: "https://www.allango.net/product/MAXP-607162/aug/978-3-12-607162-8?page=50&id=978-3-12-607162-8%2F1049toc20216&type=video" }
    ],
    wortschatzModules: [
      { id: "ws_kb1c", deck: "pics", title: "Wortschatz üben · KB Kap. 4, Aufg. 1c", detail: "18 Bildkarten (besondere Ereignisse & Gefühle · Klett Originalbilder)", src: "KB", page: 42, allangoUrl: "https://www.allango.net/product/MAXP-607162/aug/978-3-12-607162-8?page=42&id=978-3-12-607162-8%2F1955toc20186&type=html" },
      { id: "ws_ub12a", deck: "opposites", title: "Wortschatz üben · ÜB Kap. 4, Aufg. 12a", detail: "20 Wortkarten („Wie heißt das Gegenteil?“ z. B. teuer / billig · Klett Originaldeck)", src: "UB", page: 126, allangoUrl: "https://www.allango.net/product/MAXP-607162/aug/978-3-12-607162-8?page=126&id=978-3-12-607162-8%2F1956toc20187&type=html" }
    ],
    clipsOverviewNote: "inkl. Redemittel-Clip 1 PDF",
    // Short D-A-CH facts (Allgemeine Medien → Kurssprache & Infos)
    dachFacts: [
      ["Kieler Woche (D)", "Das größte Segelfest der Welt im Norden Deutschlands (Ende Juni in Kiel)."],
      ["Almabtrieb in Tirol (A)", "Traditionelles Fest im Herbst in Österreich, wenn die Kühe geschmückt ins Tal kommen."],
      ["Grüezi / Servus / Moin", "Typische Begrüßungen in der Schweiz (Grüezi), Süddeutschland/Österreich (Servus) und Norddeutschland (Moin)."]
    ],
    // D-A-CH map pins (Allgemeine Medien → D-A-CH). x/y are coordinates on the built-in map.
    dachPins: [
      { id: "kiel", name: "Kiel", country: "D · Schleswig-Holstein", x: 185, y: 58, ref: "KB 10a–b (S. 48)", title: "Kieler Woche (Juni)", desc: "Weltweit bekanntes Segelfest und Sommerfestival mit über 3 Millionen Besuchern, 4.000 Seglern aus 70 Nationen und großem Abschlussfeuerwerk." },
      { id: "hamburg", name: "Hamburg", country: "D · Hansestadt", x: 175, y: 92, ref: "KB 12a / S. 50", title: "Hafengeburtstag & Moin!", desc: "Norddeutscher Gruß „Moin!“. Zweitgrößte Stadt Deutschlands mit dem großen Hafen an der Elbe." },
      { id: "berlin", name: "Berlin", country: "D · Hauptstadt", x: 268, y: 122, ref: "KB 10c–d", title: "Karneval der Kulturen", desc: "Bundeshauptstadt an der Spree mit großen Straßenfesten, Musikbühnen und internationaler Kultur." },
      { id: "dresden", name: "Dresden", country: "D · Sachsen", x: 278, y: 192, ref: "KB 8b (R1)", title: "Reise nach Dresden (Video R1)", desc: "Im Redemittelclip „Freude oder Bedauern“ freut sich Anna zuerst riesig über einen vermeintlichen Gewinn einer Reise nach Dresden!" },
      { id: "koeln", name: "Köln", country: "D · NRW", x: 92, y: 190, ref: "KB 10c", title: "Kölner Karneval", desc: "Berühmter rheinischer Karneval mit Umzügen, Musik, Kostümen und guter Laune im Februar/März." },
      { id: "frankfurt", name: "Frankfurt a.M.", country: "D · Hessen", x: 132, y: 236, ref: "Kapitel 4", title: "Museumsuferfest am Main", desc: "Großes Kultur- und Stadtfest rund um die Museen am Mainufer mit Live-Musik und internationalem Essen." },
      { id: "muenchen", name: "München & Chiemsee", country: "D · Bayern", x: 222, y: 318, ref: "ÜB R2 (Hörtext)", title: "Oktoberfest & Chiemsee-Festival", desc: "In ÜB Audio R2 gibt es Veranstaltungstipps für das Chiemsee-Festival (LaBrassBanda & Gentleman) bei München." },
      { id: "zugspitze", name: "Zugspitze (2962 m)", country: "D / A · Alpen", x: 192, y: 356, ref: "D-A-CH Geografie", title: "Höchster Berg Deutschlands", desc: "Liegt an der Grenze zwischen Bayern (Deutschland) und Tirol (Österreich)." },
      { id: "innsbruck", name: "Tirol / Innsbruck", country: "A · Österreich", x: 204, y: 376, ref: "KB 10c (S. 48)", title: "Almabtrieb in Tirol", desc: "Traditionelles Fest im Herbst in den österreichischen Alpen, wenn die geschmückten Kühe von den Bergen ins Tal kommen." },
      { id: "wien", name: "Wien", country: "A · Hauptstadt", x: 344, y: 350, ref: "D-A-CH Kultur", title: "Donauinselfest & „Servus“", desc: "Österreichs Hauptstadt an der Donau — bekannt für klassische Musik, Kaffeehauskultur und eines der größten Open-Air-Feste Europas." },
      { id: "zuerich", name: "Zürich", country: "CH · Schweiz", x: 112, y: 368, ref: "KB 10c", title: "Street Parade & „Grüezi!“", desc: "Typische Begrüßung in der Deutschschweiz („Grüezi!“). Größte Stadt der Schweiz am Zürichsee." }
    ],
    // Labels for the two Klett "Wortschatz üben" decks below
    pictureDeckInfo: { book: "Kursbuch", ref: "KB 1c", aufgabe: "1c", taskId: "kb_1c" },
    oppositeDeckInfo: { book: "Übungsbuch", ref: "ÜB 12a", aufgabe: "12a", taskId: "ub_12a" },
    kb1cPictureDeck: [
      { nr: 1, img: "assets/kap4_v2/ws_kb1c/card_01.webp", de: "das Baby, -s", speak: "das Baby, die Babys", en: "baby", ar: "الطفل الرضيع" },
      { nr: 2, img: "assets/kap4_v2/ws_kb1c/card_02.webp", de: "der Ring, -e", speak: "der Ring, die Ringe", en: "ring", ar: "الخاتم" },
      { nr: 3, img: "assets/kap4_v2/ws_kb1c/card_03.webp", de: "der Führerschein, -e", speak: "der Führerschein, die Führerscheine", en: "driver's license", ar: "رخصة القيادة" },
      { nr: 4, img: "assets/kap4_v2/ws_kb1c/card_04.webp", de: "die Hochzeit, -en", speak: "die Hochzeit, die Hochzeiten", en: "wedding", ar: "حفل الزفاف" },
      { nr: 5, img: "assets/kap4_v2/ws_kb1c/card_05.webp", de: "das Gebäck, -e", speak: "das Gebäck, die Gebäcke", en: "pastries / baked goods", ar: "المخبوزات / الحلويات" },
      { nr: 6, img: "assets/kap4_v2/ws_kb1c/card_06.webp", de: "die Geburt, -en", speak: "die Geburt, die Geburten", en: "birth", ar: "الولادة / الميلاد" },
      { nr: 7, img: "assets/kap4_v2/ws_kb1c/card_07.webp", de: "gratulieren\ner/sie gratuliert, hat gratuliert", speak: "gratulieren, er gratuliert, hat gratuliert", en: "to congratulate", ar: "يهنئ" },
      { nr: 8, img: "assets/kap4_v2/ws_kb1c/card_08.webp", de: "die Medaille, -n", speak: "die Medaille, die Medaillen", en: "medal", ar: "الميدالية" },
      { nr: 9, img: "assets/kap4_v2/ws_kb1c/card_09.webp", de: "die Überraschung, -en", speak: "die Überraschung, die Überraschungen", en: "surprise", ar: "المفاجأة" },
      { nr: 10, img: "assets/kap4_v2/ws_kb1c/card_10.webp", de: "das Getränk, -e", speak: "das Getränk, die Getränke", en: "drink / beverage", ar: "المشروب" },
      { nr: 11, img: "assets/kap4_v2/ws_kb1c/card_11.webp", de: "das Paar, -e", speak: "das Paar, die Paare", en: "couple / pair", ar: "الزوجان / الثنائي" },
      { nr: 12, img: "assets/kap4_v2/ws_kb1c/card_12.webp", de: "schmücken\ner/sie schmückt, hat geschmückt", speak: "schmücken, er schmückt, hat geschmückt", en: "to decorate", ar: "يزين" },
      { nr: 13, img: "assets/kap4_v2/ws_kb1c/card_13.webp", de: "der Schulranzen, -", speak: "der Schulranzen, die Schulranzen", en: "schoolbag / satchel", ar: "الحقيبة المدرسية" },
      { nr: 14, img: "assets/kap4_v2/ws_kb1c/card_14.webp", de: "gewinnen\ner/sie gewinnt, hat gewonnen", speak: "gewinnen, er gewinnt, hat gewonnen", en: "to win", ar: "يفوز" },
      { nr: 15, img: "assets/kap4_v2/ws_kb1c/card_15.webp", de: "die Schultüte, -n", speak: "die Schultüte, die Schultüten", en: "first-day-of-school cone", ar: "قرطاس أول يوم دراسي" },
      { nr: 16, img: "assets/kap4_v2/ws_kb1c/card_16.webp", de: "der Sieg, -e", speak: "der Sieg, die Siege", en: "victory / win", ar: "الفوز / النصر" },
      { nr: 17, img: "assets/kap4_v2/ws_kb1c/card_17.webp", de: "das Auto, -s", speak: "das Auto, die Autos", en: "car", ar: "السيارة" },
      { nr: 18, img: "assets/kap4_v2/ws_kb1c/card_18.webp", de: "der Storch, \"-e", speak: "der Storch, die Störche", en: "stork", ar: "طائر اللقلق" }
    ],
    ub12aGegenteilDeck: [
      { nr: 1, front: "teuer", prompt: "Wie heißt das Gegenteil?", back: "billig", speak: "teuer, billig", en: "expensive ↔ cheap", ar: "غالي ↔ رخيص" },
      { nr: 2, front: "schwierig", prompt: "Wie heißt das Gegenteil?", back: "einfach", speak: "schwierig, einfach", en: "difficult ↔ easy", ar: "صعب ↔ سهل" },
      { nr: 3, front: "traurig", prompt: "Wie heißt das Gegenteil?", back: "fröhlich", speak: "traurig, fröhlich", en: "sad ↔ cheerful / happy", ar: "حزين ↔ مبتهج" },
      { nr: 4, front: "spät", prompt: "Wie heißt das Gegenteil?", back: "früh", speak: "spät, früh", en: "late ↔ early", ar: "متأخر ↔ مبكر" },
      { nr: 5, front: "lang", prompt: "Wie heißt das Gegenteil?", back: "kurz", speak: "lang, kurz", en: "long ↔ short", ar: "طويل ↔ قصير" },
      { nr: 6, front: "kurz", prompt: "Wie heißt das Gegenteil?", back: "lang", speak: "kurz, lang", en: "short ↔ long", ar: "قصير ↔ طويل" },
      { nr: 7, front: "spannend", prompt: "Wie heißt das Gegenteil?", back: "langweilig", speak: "spannend, langweilig", en: "exciting ↔ boring", ar: "مثير / مشوق ↔ ممل" },
      { nr: 8, front: "unsympathisch", prompt: "Wie heißt das Gegenteil?", back: "nett", speak: "unsympathisch, nett", en: "unlikable ↔ nice", ar: "غير لطيف ↔ لطيف" },
      { nr: 9, front: "unordentlich", prompt: "Wie heißt das Gegenteil?", back: "ordentlich", speak: "unordentlich, ordentlich", en: "untidy ↔ tidy", ar: "غير مرتب ↔ مرتب" },
      { nr: 10, front: "verspätet", prompt: "Wie heißt das Gegenteil?", back: "pünktlich", speak: "verspätet, pünktlich", en: "delayed ↔ punctual / on time", ar: "متأخر ↔ منضبط في الموعد" },
      { nr: 11, front: "einfach", prompt: "Wie heißt das Gegenteil?", back: "schwierig", speak: "einfach, schwierig", en: "easy ↔ difficult", ar: "سهل ↔ صعب" },
      { nr: 12, front: "langweilig", prompt: "Wie heißt das Gegenteil?", back: "spannend", speak: "langweilig, spannend", en: "boring ↔ exciting", ar: "ممل ↔ مشوق / مثير" },
      { nr: 13, front: "früh", prompt: "Wie heißt das Gegenteil?", back: "spät", speak: "früh, spät", en: "early ↔ late", ar: "مبكر ↔ متأخر" },
      { nr: 14, front: "billig", prompt: "Wie heißt das Gegenteil?", back: "teuer", speak: "billig, teuer", en: "cheap ↔ expensive", ar: "رخيص ↔ غالي" },
      { nr: 15, front: "fröhlich", prompt: "Wie heißt das Gegenteil?", back: "traurig", speak: "fröhlich, traurig", en: "cheerful ↔ sad", ar: "مبتهج ↔ حزين" },
      { nr: 16, front: "ordentlich", prompt: "Wie heißt das Gegenteil?", back: "unordentlich", speak: "ordentlich, unordentlich", en: "tidy ↔ untidy", ar: "مرتب ↔ غير مرتب" },
      { nr: 17, front: "nett", prompt: "Wie heißt das Gegenteil?", back: "unsympathisch", speak: "nett, unsympathisch", en: "nice ↔ unlikable", ar: "لطيف ↔ غير لطيف" },
      { nr: 18, front: "wichtig", prompt: "Wie heißt das Gegenteil?", back: "unwichtig", speak: "wichtig, unwichtig", en: "important ↔ unimportant", ar: "مهم ↔ غير مهم" },
      { nr: 19, front: "pünktlich", prompt: "Wie heißt das Gegenteil?", back: "verspätet", speak: "pünktlich, verspätet", en: "punctual ↔ delayed", ar: "في الموعد ↔ متأخر" },
      { nr: 20, front: "unwichtig", prompt: "Wie heißt das Gegenteil?", back: "wichtig", speak: "unwichtig, wichtig", en: "unimportant ↔ important", ar: "غير مهم ↔ مهم" }
    ]
  };

  // BOOK_CHAPTER_DATA is what the shared engine reads; KAP4_BOOK_DATA stays as an alias.
  GRAMMAR_CARDS.g_wenn.anhang = [{"page": 160, "img": "assets/kap4_v2/anhang/Anhang_S160.webp"}];
  GRAMMAR_CARDS.g_weil_dass_wenn.anhang = [{"page": 159, "img": "assets/kap4_v2/anhang/Anhang_S159.webp"}, {"page": 160, "img": "assets/kap4_v2/anhang/Anhang_S160.webp"}];
  GRAMMAR_CARDS.g_reflexiv.anhang = [{"page": 161, "img": "assets/kap4_v2/anhang/Anhang_S161.webp"}];
  window.BOOK_CHAPTER_DATA = window.KAP4_BOOK_DATA = {
    config: CHAPTER_CONFIG,
    audioTracks: AUDIO_TRACKS,
    videoScenes: VIDEO_SCENES,
    grammarCards: GRAMMAR_CARDS,
    redemittelCards: REDEMITTEL_CARDS,
    modules: MODULES,
    tasksById,
    allTasks,
    vocabData: VOCAB_DATA,
    onlineExercises: ONLINE_EXERCISES,
    extraMedia: EXTRA_MEDIA,
    kbPages,
    ubPages
  };
})();