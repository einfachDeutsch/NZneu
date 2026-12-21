/* Netzwerk neu A2 · Kapitel 3 "Immer online?" — chapter data (v2 engine). Same task ids and storage key as the classic "Kapitel 3.html". */
(() => {
  "use strict";
  const CHAPTER_CONFIG = {
 "nr": 3,
 "title": "Immer online?",
 "storageKey": "netzwerk_interactive_kap3_v1",
 "backupName": "netzwerk_neu_a2_kapitel3_backup.json",
 "mediaSubtitle": "10 Kursbuch-Tracks, 8 Übungsbuch-Tracks (mit vollständigen Transkripten) & 3 Video-Szenen der Netzwerk-WG",
 "kbAudioTitle": "Kursbuch Audio-Tracks (KB 1.18 – 1.27)",
 "kbAudioSub": "Original Klett Audios direkt integriert · Klick auf Transkript-Zeile liest vor",
 "ubAudioTitle": "Übungsbuch Audio-Tracks (ÜB 1.17 – 1.24)",
 "ubAudioSub": "Original Klett Audios direkt integriert · Klick auf Transkript-Zeile liest vor",
 "videoTitle": "🎬 Die Netzwerk-WG · Szenen 6–8 (KB S. 34)",
 "kkSub": "Alle Strukturen und Wendungen aus Kursbuch S. 35 & Übungsbuch S. 111 (R1/R3) auf einen Blick",
 "vocabSub": "Offizieller Lernwortschatz (ÜB S. 112–113 · 7 Themenbereiche)",
 "canDoItems": [
  {
   "id": "c1",
   "txt": "Ich kann über Medien, Geräte und eigene Online-Aktivitäten sprechen."
  },
  {
   "id": "c2",
   "txt": "Ich kann Vor- und Nachteile nennen sowie Dinge und Personen mit Komparativ + „als“ und „(nicht/genau)so ... wie“ vergleichen."
  },
  {
   "id": "c3",
   "txt": "Ich kann Vorlieben mit dem Superlativ ausdrücken und ein Interview über Gewohnheiten führen."
  },
  {
   "id": "c4",
   "txt": "Ich kann meine eigene Meinung mit Nebensätzen mit „dass“ (Verb am Ende) äußern."
  },
  {
   "id": "c5",
   "txt": "Ich kann Filmbeschreibungen verstehen, einen Film kurz beschreiben und Kommentare zu Filmen formulieren."
  },
  {
   "id": "c6",
   "txt": "Ich kann b und w am Wortanfang sicher unterscheiden und aussprechen."
  }
 ],
 "coverTopic": "Auftakt: Immer online?",
 "pageImages": true,
 "specialPages": {
  "kurzKlar": {
   "src": "KB",
   "page": 35
  },
  "rueckblick": {
   "src": "UB",
   "page": 111
  },
  "lernwortschatz": {
   "src": "UB",
   "pages": [
    112,
    113
   ]
  }
 }
};
  const AUDIO_TRACKS = {
 "kb_1_18": {
  "id": "kb_1_18",
  "code": "KB 1.18",
  "title": "Nora und ihr Bruder Sven: Was gestern online gemacht? (KB 2a)",
  "src": "assets/audio/NWn_A2_KB_Audio_1-018.mp3",
  "transcript": [
   {
    "sp": "Nora",
    "txt": "Hi Sven! Willst du auch einen Tee?",
    "start": 0.0,
    "end": 3.7
   },
   {
    "sp": "Sven",
    "txt": "Danke, gern. Was machst du denn gerade?",
    "start": 3.7,
    "end": 7.5
   },
   {
    "sp": "Nora",
    "txt": "Ach, da gibt es so eine Online-Umfrage zum Thema „Medien“.",
    "start": 7.5,
    "end": 11.7
   },
   {
    "sp": "Sven",
    "txt": "Echt? Und was sind das für Fragen?",
    "start": 11.7,
    "end": 14.6
   },
   {
    "sp": "Nora",
    "txt": "Na, zum Beispiel, was ich gestern online gemacht habe.",
    "start": 14.6,
    "end": 18.2
   },
   {
    "sp": "Sven",
    "txt": "Und?",
    "start": 18.2,
    "end": 19.4
   },
   {
    "sp": "Nora",
    "txt": "Na, beim Frühstück lese ich ja immer die Zeitung online und in der Arbeit musste ich Artikel recherchieren und lesen.",
    "start": 19.8,
    "end": 26.7
   },
   {
    "sp": "Sven",
    "txt": "Und wahrscheinlich E-Mails schreiben.",
    "start": 27.1,
    "end": 29.5
   },
   {
    "sp": "Nora",
    "txt": "Genau, in der Arbeit lese und schreibe ich bestimmt so ein bis zwei Stunden E-Mails. Mindestens! Und in der Freizeit checke ich auch noch meine privaten Mails ...",
    "start": 29.6,
    "end": 40.7
   },
   {
    "sp": "Sven",
    "txt": "Machst du das auch in der Arbeit?",
    "start": 40.7,
    "end": 42.7
   },
   {
    "sp": "Nora",
    "txt": "Nee, dafür habe ich gar keine Zeit. Aber in der Pause oder wenn ich mit der U-Bahn fahre, da habe ich ja mein Smartphone. Oder abends auf meinem Tablet.",
    "start": 42.8,
    "end": 53.7
   },
   {
    "sp": "Sven",
    "txt": "Und abends hast du wahrscheinlich wieder eine Serie geschaut und dein Handyspiel gespielt?",
    "start": 53.7,
    "end": 57.6
   },
   {
    "sp": "Nora",
    "txt": "Gestern Abend nicht, aber eigentlich hast du ja recht. Gestern war ich mit Matthias essen, aber ein paar Minuten habe ich bestimmt auch mal was gespielt ... Und du, bist du immer online?",
    "start": 57.6,
    "end": 71.9
   },
   {
    "sp": "Sven",
    "txt": "Immer online? Na ja, also gestern habe ich ein paar Fotos gepostet und Nachrichten geschrieben. Und sonst? Ach ja, ich habe mir ein paar Songs runtergeladen.",
    "start": 71.9,
    "end": 84.8
   },
   {
    "sp": "Nora",
    "txt": "Und du hast doch bestimmt eine Serie gesehen?",
    "start": 84.8,
    "end": 87.5
   },
   {
    "sp": "Sven",
    "txt": "Ja, schon. Kevin war abends da. Wir haben zuerst ein paar Videos angesehen und danach noch so eine coole Serie.",
    "start": 87.5,
    "end": 94.7
   },
   {
    "sp": "Nora",
    "txt": "Und das war alles. Nicht mehr?",
    "start": 94.9,
    "end": 97.7
   },
   {
    "sp": "Sven",
    "txt": "Puh, also natürlich habe ich was im Internet gelesen. Ach ja, Kevin und ich haben noch Kinotickets gekauft.",
    "start": 97.8,
    "end": 106.4
   },
   {
    "sp": "Nora",
    "txt": "Na, also bist du ja auch ganz schön viel online.",
    "start": 106.5,
    "end": 110.0
   },
   {
    "sp": "Sven",
    "txt": "Klar, ich habe ja auch nie was anderes gesagt!",
    "start": 110.1,
    "end": 113.3
   }
  ]
 },
 "kb_1_19": {
  "id": "kb_1_19",
  "code": "KB 1.19",
  "title": "Gespräch 1: Laptop oder Tablet? (KB 4b)",
  "src": "assets/audio/NWn_A2_KB_Audio_1-019.mp3",
  "transcript": [
   {
    "sp": "A",
    "txt": "Mhm, das sind aber viele Laptops hier. Da weiß man ja gar nicht, was man nehmen soll.",
    "start": 2.9,
    "end": 8.9
   },
   {
    "sp": "B",
    "txt": "Kauf doch ein Tablet. Das ist viel leichter als ein Laptop. Und praktischer ist es auch.",
    "start": 8.9,
    "end": 14.9
   },
   {
    "sp": "A",
    "txt": "Findest du? Auf dem Laptop kann man aber besser schreiben und der Bildschirm ist größer.",
    "start": 14.9,
    "end": 21.8
   },
   {
    "sp": "B",
    "txt": "Aber ein Laptop kostet mehr als ein Tablet. Tablets sind billiger als Laptops.",
    "start": 21.8,
    "end": 26.7
   },
   {
    "sp": "A",
    "txt": "Das stimmt. Aber ich arbeite lieber mit einem Laptop. Also, ich glaube, der hier ist gut. Wo ist denn hier ein Verkäufer? Ah, hallo, Entschuldigung, ...?",
    "start": 26.7,
    "end": 40.0
   }
  ]
 },
 "kb_1_20": {
  "id": "kb_1_20",
  "code": "KB 1.20",
  "title": "Gespräch 2: Bücher oder E-Book-Reader? (KB 4b)",
  "src": "assets/audio/NWn_A2_KB_Audio_1-020.mp3",
  "transcript": [
   {
    "sp": "A",
    "txt": "Warum willst du denn noch in den Buchladen? Hast du keinen E-Book-Reader?",
    "start": 1.4,
    "end": 6.3
   },
   {
    "sp": "B",
    "txt": "Nee, habe ich nicht. Ich weiß, E-Books sind praktischer als Bücher. Aber ich mag Bücher lieber.",
    "start": 6.5,
    "end": 12.5
   },
   {
    "sp": "A",
    "txt": "Hast du es denn schon mal ausprobiert? Ich hab' seit einem Jahr einen E-Book-Reader und find' ihn super.",
    "start": 12.5,
    "end": 18.8
   },
   {
    "sp": "B",
    "txt": "Aber viele E-Books sind doch auch nicht billiger als Bücher.",
    "start": 18.8,
    "end": 22.0
   },
   {
    "sp": "A",
    "txt": "Das stimmt, neue Bücher nicht. Aber es gibt viel kostenlos oder ganz billig. Und nachts lesen ist viel angenehmer. Man braucht keine Lampe und stört niemanden.",
    "start": 22.0,
    "end": 33.9
   },
   {
    "sp": "B",
    "txt": "Hmm, vielleicht probiere ich es mal aus. Kannst du mir deinen E-Book-Reader mal leihen? Dann ...",
    "start": 33.9,
    "end": 39.3
   }
  ]
 },
 "kb_1_21": {
  "id": "kb_1_21",
  "code": "KB 1.21",
  "title": "Gespräch 3: Uhr oder Smartwatch? (KB 4b)",
  "src": "assets/audio/NWn_A2_KB_Audio_1-021.mp3",
  "transcript": [
   {
    "sp": "A",
    "txt": "Was wünschst du dir eigentlich zum Geburtstag?"
   },
   {
    "sp": "B",
    "txt": "Vielleicht eine Uhr. Meine gefällt mir nicht mehr."
   },
   {
    "sp": "A",
    "txt": "Aber dann eine Smartwatch, oder? Die kann viel mehr als eine Uhr."
   },
   {
    "sp": "B",
    "txt": "Du meinst beim Sport und so?"
   },
   {
    "sp": "A",
    "txt": "Nein, nicht nur. Da bekommst du Nachrichten und hast auch andere Apps drauf. Das ist fast wie ein Tablet, nur viel, viel kleiner."
   },
   {
    "sp": "B",
    "txt": "Sind Smartwatches nicht superteuer?"
   },
   {
    "sp": "A",
    "txt": "Nein, die sind nicht unbedingt teurer. Komm, wir schauen mal im Internet nach. Vielleicht gefällt dir da was ..."
   }
  ]
 },
 "kb_1_22": {
  "id": "kb_1_22",
  "code": "KB 1.22",
  "title": "Kontrolle: Tablet vs. Laptop (KB 4c)",
  "src": "assets/audio/NWn_A2_KB_Audio_1-022.mp3",
  "transcript": [
   {
    "sp": "A",
    "txt": "Kauf doch ein Tablet. Das ist viel leichter als ein Laptop. Und praktischer ist es auch."
   },
   {
    "sp": "B",
    "txt": "Findest du? Auf dem Laptop kann man aber besser schreiben und der Bildschirm ist größer."
   },
   {
    "sp": "A",
    "txt": "Aber ein Laptop kostet mehr als ein Tablet. Tablets sind billiger als Laptops."
   },
   {
    "sp": "B",
    "txt": "Das stimmt. Aber ich arbeite lieber mit einem Laptop."
   }
  ]
 },
 "kb_1_23": {
  "id": "kb_1_23",
  "code": "KB 1.23",
  "title": "Gut gesagt: Beim Sprechen Zeit gewinnen (KB 6)",
  "src": "assets/audio/NWn_A2_KB_Audio_1-023.mp3",
  "transcript": [
   {
    "sp": "",
    "txt": "Er macht lieber Fotos von Tieren als von – ähm ..., wie sagt man gleich? – Landschaften."
   },
   {
    "sp": "",
    "txt": "Für das Projekt haben sie – warte mal – eine, eine Umfrage gemacht."
   },
   {
    "sp": "",
    "txt": "Sie entwickeln gerade ein, ein Dings, für das Smartphone. Wie heißt das?"
   }
  ]
 },
 "kb_1_24": {
  "id": "kb_1_24",
  "code": "KB 1.24",
  "title": "Im Restaurant: Fotos vom Essen posten (KB 8a)",
  "src": "assets/audio/NWn_A2_KB_Audio_1-024.mp3",
  "transcript": [
   {
    "sp": "Kellner",
    "txt": "So, hier ist einmal das Schnitzel mit Pommes und Salat."
   },
   {
    "sp": "Frau",
    "txt": "Ja, das ist für mich – danke."
   },
   {
    "sp": "Kellner",
    "txt": "Und die Spaghetti mit Lachs für Sie."
   },
   {
    "sp": "Konsti",
    "txt": "Vielen Dank. Hm, das sieht ja lecker aus. Guten Appetit!"
   },
   {
    "sp": "Frau",
    "txt": "Ja, ich habe echt Hunger! Guten Appetit."
   },
   {
    "sp": "Konsti",
    "txt": "Ach, Moment. Warte mal kurz, noch nicht essen, ich mache noch ein Foto von deinem Schnitzel."
   },
   {
    "sp": "Frau",
    "txt": "Ach, jetzt leg doch das Handy weg. Ich habe Hunger und will jetzt essen."
   },
   {
    "sp": "Konsti",
    "txt": "Nur ganz kurz, das sieht so lecker aus!"
   },
   {
    "sp": "Frau",
    "txt": "So, können wir jetzt essen?"
   },
   {
    "sp": "Konsti",
    "txt": "Ja, fang ruhig an, ich poste das nur noch schnell."
   },
   {
    "sp": "Frau",
    "txt": "Oh Mann, Konsti, das nervt echt! Willst du hier mit mir essen oder deinen Freunden Fotos schicken? Glaubst du wirklich, dass die das interessant finden?"
   },
   {
    "sp": "Konsti",
    "txt": "Ach, jetzt sei doch nicht so! Ich bin doch schon fertig. Also, guten Appetit."
   },
   {
    "sp": "Frau",
    "txt": "N' Guten!"
   }
  ]
 },
 "kb_1_25": {
  "id": "kb_1_25",
  "code": "KB 1.25",
  "title": "Aussprache b oder w: Web-Adressen (KB 11a)",
  "src": "assets/audio/NWn_A2_KB_Audio_1-025.mp3",
  "transcript": [
   {
    "sp": "",
    "txt": "1. www.balder.de · 2. www.beiser.at · 3. www.wenger.ch · 4. www.willner.ch"
   },
   {
    "sp": "",
    "txt": "5. www.walter.at · 6. www.bachmann.de · 7. www.busch.de · 8. www.wock.at"
   }
  ]
 },
 "kb_1_26": {
  "id": "kb_1_26",
  "code": "KB 1.26",
  "title": "Aussprache b oder w: Sätze kontrollieren (KB 11b)",
  "src": "assets/audio/NWn_A2_KB_Audio_1-026.mp3",
  "transcript": [
   {
    "sp": "",
    "txt": "1. Wann willst du das Buch bezahlen?"
   },
   {
    "sp": "",
    "txt": "2. Wahrscheinlich will er wieder ein E-Book."
   },
   {
    "sp": "",
    "txt": "3. Warum willst du den Blogbeitrag nicht lesen?"
   },
   {
    "sp": "",
    "txt": "4. Wer braucht wie oft sein Handy?"
   },
   {
    "sp": "",
    "txt": "5. Wo bist du am Wochenende?"
   },
   {
    "sp": "",
    "txt": "6. Warum hat Ben die Nachricht nicht beantwortet?"
   }
  ]
 },
 "kb_1_27": {
  "id": "kb_1_27",
  "code": "KB 1.27",
  "title": "Nach dem Kinobesuch: „Der Junge muss an die frische Luft“ (KB 13a)",
  "src": "assets/audio/NWn_A2_KB_Audio_1-027.mp3",
  "transcript": [
   {
    "sp": "A",
    "txt": "Und, wie hat dir der Film gefallen?"
   },
   {
    "sp": "B",
    "txt": "Sehr gut! Ich finde, die Schauspieler waren super."
   },
   {
    "sp": "A",
    "txt": "Ja, vor allem der Junge hat wirklich toll gespielt. Aber ich fand den Film auch ein bisschen langweilig."
   },
   {
    "sp": "B",
    "txt": "Langweilig? Echt??? Nein, das finde ich gar nicht. Ich finde die Geschichte sehr interessant. Ich kann mir richtig gut vorstellen, wie die Kindheit damals war. Und der Film war lustig, ich habe viel gelacht! Aber er war auch sehr traurig. Solche Filme mag ich gern."
   },
   {
    "sp": "A",
    "txt": "Ja, du hast schon recht, schlecht war der Film nicht. Aber ich finde es einfach nicht so gut, dass der Film nur um das Leben von einer Person geht. Ich bin kein Fan von Autobiografien."
   },
   {
    "sp": "B",
    "txt": "Ach, du hast doch immer irgendetwas zu meckern."
   },
   {
    "sp": "A",
    "txt": "Ja, ja, ich weiß! Aber die Schauspieler waren wirklich toll! Sollen wir noch etwas trinken gehen?"
   },
   {
    "sp": "B",
    "txt": "Ja, gerne, komm."
   }
  ]
 },
 "ub_1_17": {
  "id": "ub_1_17",
  "code": "ÜB 1.17",
  "title": "Was ist Janis passiert? Teil 1 (ÜB 2b)",
  "src": "assets/audio/NWn_A2_UeB_Audio_1-017.mp3",
  "transcript": [
   {
    "sp": "A",
    "txt": "Oh, nein, dieses blöde Handy. Das nervt mich wirklich. Immer klingelt es ... Ich mache es jetzt einfach aus!"
   },
   {
    "sp": "Janis",
    "txt": "Ach, kein Stress! Ich finde Handys super."
   },
   {
    "sp": "A",
    "txt": "Echt? Also praktisch ist so ein Smartphone schon, aber super?"
   },
   {
    "sp": "Janis",
    "txt": "Na ja, weil man mit dem Handy Nachrichten schicken kann."
   },
   {
    "sp": "A",
    "txt": "Äh, ja, das stimmt."
   },
   {
    "sp": "Janis",
    "txt": "Also, ich habe vor ein paar Jahren eine Nachricht bekommen, aber die war gar nicht für mich."
   },
   {
    "sp": "A",
    "txt": "Oh, und dann?"
   },
   {
    "sp": "Janis",
    "txt": "Eine Frau – Patricia – wollte einen Freund treffen. Ich habe dann nett geantwortet, so in der Art: Ich habe Zeit und gehe auch gern essen und ins Kino, aber ich kenne keine Patricia. Sie hat sofort geantwortet und hat sich entschuldigt. Und dann haben wir über einen Monat ganz viel geschrieben ... Das war immer sehr lustig und nett."
   },
   {
    "sp": "A",
    "txt": "Aha – und habt ihr euch getroffen?"
   }
  ]
 },
 "ub_1_18": {
  "id": "ub_1_18",
  "code": "ÜB 1.18",
  "title": "Das Ende der Geschichte von Janis (ÜB 2c)",
  "src": "assets/audio/NWn_A2_UeB_Audio_1-018.mp3",
  "transcript": [
   {
    "sp": "A",
    "txt": "Aha – und habt ihr euch getroffen?"
   },
   {
    "sp": "Janis",
    "txt": "O ja, wir haben uns ein paar Wochen später getroffen. Wir sind essen gegangen und dann ins Kino. Seit einem Jahr sind wir verheiratet."
   },
   {
    "sp": "A",
    "txt": "Na, herzlichen Glückwunsch! Das ist ja eine tolle Geschichte. Na, dann ist klar, warum du Handys toll findest!"
   }
  ]
 },
 "ub_1_19": {
  "id": "ub_1_19",
  "code": "ÜB 1.19",
  "title": "Radioumfrage: Immer online – ist das gut oder schlecht? (ÜB 9b)",
  "src": "assets/audio/NWn_A2_UeB_Audio_1-019.mp3",
  "transcript": [
   {
    "sp": "Moderation",
    "txt": "Und heute unsere Umfrage zum Thema „Immer online – ist das gut oder schlecht?“. Viele Hörerinnen und Hörer haben schon angerufen und ihre Meinung gesagt. Nun habe ich die nächste Anruferin am Telefon. Hallo, wer spricht da?"
   },
   {
    "sp": "Susanna Kolar",
    "txt": "Hallo, mein Name ist Susanna Kolar. Ich bin Studentin und brauche das Internet natürlich viel für mein Studium. Aber in der Freizeit bin ich gern offline. Das Internet kostet einfach zu viel Zeit, man fängt zum Beispiel an, sucht etwas im Internet und klickt weiter ... und weiter ... und vergisst so total die Zeit. Ich finde, andere Dinge sind wichtiger: Freunde treffen, etwas in der Stadt machen, draußen sein. Man sollte einfach nicht zu viel Zeit online sein."
   },
   {
    "sp": "Moderation",
    "txt": "Danke, Susanna. Dann viel Spaß mit deinen Aktivitäten! Und wie ist das bei dir? Wer bist du?"
   },
   {
    "sp": "Laurenz Schiweck",
    "txt": "Also, ich heiße Laurenz Schiweck und komme aus Berlin. Ich brauche das Internet viel in der Arbeit. Das ist super und total nützlich für mich. Eigentlich bin ich in der Arbeit den ganzen Tag online und das finde ich okay. Ich suche Informationen, ich kann schnell Mails und Dateien schicken oder im Forum etwas fragen. Aber ich finde es auch wichtig, dass man mit Kollegen oder Kunden spricht und nicht nur Nachrichten oder Mails schickt."
   },
   {
    "sp": "Moderation",
    "txt": "Danke schön! Dann haben wir noch einen Hörer aus Leipzig. Kostas, oder? Wie ist deine Meinung?"
   },
   {
    "sp": "Kostas Petridis",
    "txt": "Genau, Kostas Petridis. Natürlich nutze ich das Internet, aber nur wenig. Ich sehe auch die Nachteile. Die Menschen haben weniger direkten Kontakt. Meine Freunde und ich schreiben Nachrichten und posten Fotos. Aber für ein Treffen haben sie keine Zeit, weil sie Videos sehen oder online spielen wollen. Für Kinder ist das auch ganz schlecht. Ich finde, Kinder sollen nur wenig Zeit online sein. Sie sollen lieber mit Freunden zusammen spielen."
   },
   {
    "sp": "Moderation",
    "txt": "Danke schön, Kostas, für deine Meinung. Und unsere letzte Hörerin ist ...?"
   },
   {
    "sp": "Mia Feldmann",
    "txt": "Ja, guten Abend, mein Name ist Mia Feldmann. Ich sehe das ganz anders als Kostas. Ich habe viele Freunde im Ausland und mit ihnen habe ich viel mehr Kontakt durch das Internet. Ich bin mit meinem Smartphone oft online und finde das überhaupt nicht schlimm. Für andere ist das doch egal und mir ist so nie langweilig: Ich kann Nachrichten schreiben, Zeitung lesen, Serien schauen ... Im Internet gibt es fast alles und das nutze ich. Warum denn nicht?"
   },
   {
    "sp": "Moderation",
    "txt": "Danke, es gibt also positive und kritische Stimmen und es gibt natürlich ..."
   }
  ]
 },
 "ub_1_20": {
  "id": "ub_1_20",
  "code": "ÜB 1.20",
  "title": "Aussprache b oder w: Namen (ÜB 11a)",
  "src": "assets/audio/NWn_A2_UeB_Audio_1-020.mp3",
  "transcript": [
   {
    "sp": "",
    "txt": "1. Herr Bolling · 2. Thomas Weiß · 3. Sandra Bauer · 4. Christiane Weber · 5. Frau Wersch",
    "start": 0.25,
    "end": 21.35
   }
  ]
 },
 "ub_1_21": {
  "id": "ub_1_21",
  "code": "ÜB 1.21",
  "title": "Peter über Film 1 (ÜB 13a–b)",
  "src": "assets/audio/NWn_A2_UeB_Audio_1-021.mp3",
  "transcript": [
   {
    "sp": "Peter (Film 1)",
    "txt": "Den Film habe ich bestimmt schon fünf Mal gesehen und finde ihn immer noch superklasse. Manche sagen vielleicht, die Schauspieler sind nicht toll, aber mir gefällt alles: die Schauspieler, die Bilder, die Musik. Echt super!",
    "start": 0,
    "end": 20.05
   }
  ]
 },
 "ub_1_22": {
  "id": "ub_1_22",
  "code": "ÜB 1.22",
  "title": "Peter über Film 2 (ÜB 13a–b)",
  "src": "assets/audio/NWn_A2_UeB_Audio_1-022.mp3",
  "transcript": [
   {
    "sp": "Peter (Film 2)",
    "txt": "Also, den Film habe ich mit meiner Freundin angesehen und er war ziemlich langweilig. Ein, zwei Situationen waren auch lustig, aber eigentlich habe ich schon am Anfang gewusst, wie es zu Ende geht – natürlich mit einem Happy End. Das war nicht so spannend.",
    "start": 0,
    "end": 22.64
   }
  ]
 },
 "ub_1_23": {
  "id": "ub_1_23",
  "code": "ÜB 1.23",
  "title": "Peter über Film 3 (ÜB 13a–b)",
  "src": "assets/audio/NWn_A2_UeB_Audio_1-023.mp3",
  "transcript": [
   {
    "sp": "Peter (Film 3)",
    "txt": "Gestern war ich im Kino und war eigentlich positiv überrascht. Das war ein guter Film mit einer interessanten Geschichte und auch noch ein paar Action-Szenen. Die Schauspieler waren nicht sooo gut, aber das hat mich nicht gestört.",
    "start": 0.22,
    "end": 18.68
   }
  ]
 },
 "ub_1_24": {
  "id": "ub_1_24",
  "code": "ÜB 1.24",
  "title": "Peter über Film 4 (ÜB 13a–b)",
  "src": "assets/audio/NWn_A2_UeB_Audio_1-024.mp3",
  "transcript": [
   {
    "sp": "Peter (Film 4)",
    "txt": "Ich habe mich über den Film geärgert. Ich habe schon viele Filme von diesem Regisseur gesehen und die waren alle sehr gut, dieser hier war okay, aber mehr auch nicht. Der Film war einfach nicht spannend genug und manches war nicht logisch.",
    "start": 0,
    "end": 19.35
   }
  ]
 }
};
  const VIDEO_SCENES = [
 {
  "id": "vid_6",
  "nr": "Szene 6",
  "title": "Habt ihr Zeit?",
  "ref": "KB 14",
  "lines": [
   {
    "sp": "Anna",
    "txt": "Hey Max, wollen wir nicht zusammen in den Park? Es ist super Wetter."
   },
   {
    "sp": "Max",
    "txt": "Ne, keine Lust. Muss hier noch was machen."
   },
   {
    "sp": "Anna",
    "txt": "Spielst du schon wieder?"
   },
   {
    "sp": "Max",
    "txt": "Nein, viel besser: Ich schaue gerade ein paar Videos an."
   },
   {
    "sp": "Anna",
    "txt": "Mhm. Video sehen ist natürlich viel besser als Computer spielen. Aber in den Park gehen ist doch am besten, oder?"
   },
   {
    "sp": "Max",
    "txt": "Mhm."
   },
   {
    "sp": "Bea",
    "txt": "... Feiertag, oder? Dann könnten wir doch zusammen ..."
   },
   {
    "sp": "Anna",
    "txt": "Bea?"
   },
   {
    "sp": "Bea",
    "txt": "Äh, ich telefoniere grade."
   },
   {
    "sp": "Anna",
    "txt": "Ah, okay."
   },
   {
    "sp": "Bea",
    "txt": "Und das ist auf jeden Fall wichtig, dass du ..."
   },
   {
    "sp": "Anna",
    "txt": "Sag mal, Luca, was machst du denn gerade so?"
   },
   {
    "sp": "Luca",
    "txt": "Also, ich hab' dir doch erzählt, dass ich mal nach Griechenland fahren will. Und da such' ich mir grad die Infos im Internet raus. Ich freu mich schon so, endlich Sonne und Spaß."
   },
   {
    "sp": "Anna",
    "txt": "Schau mal raus, draußen scheint auch die Sonne und Spaß können wir jetzt auch haben."
   },
   {
    "sp": "Luca",
    "txt": "Ach, später vielleicht. Ich muss jetzt hier noch weitersuchen. Es gibt gerade ganz, ganz tolle Angebote."
   },
   {
    "sp": "Anna",
    "txt": "Die gibt es später auch noch. Und der Park ist noch viel billiger! Der ist nämlich umsonst!"
   },
   {
    "sp": "Luca",
    "txt": "Morgen vielleicht! Ich muss jetzt wirklich hier weiterschauen."
   },
   {
    "sp": "Anna",
    "txt": "Morgen regnet es bestimmt."
   }
  ],
  "src": "assets/videos/NWn_A2_Film_006_UT.mp4",
  "allangoUrl": "https://www.allango.net/product/MAXP-607162/aug/978-3-12-607162-8?id=978-3-12-607162-8%2F1042toc20209&type=video&assetPage=27"
 },
 {
  "id": "vid_7",
  "nr": "Szene 7",
  "title": "Warte mal!",
  "ref": "KB 15",
  "lines": [
   {
    "sp": "Luca",
    "txt": "He, ich hab' keinen Empfang mehr!"
   },
   {
    "sp": "Max",
    "txt": "Oh Mann, das Internet geht schon wieder nicht!"
   },
   {
    "sp": "Bea",
    "txt": "Hallo, hörst du mich? Äh ... Ähm, was ist denn mit dem Internet los?"
   },
   {
    "sp": "Max",
    "txt": "Oh Mann, das Internet geht schon wieder nicht, so ein Mist!"
   },
   {
    "sp": "Anna",
    "txt": "Bestimmt ist der Router wieder kaputt. Keine Ahnung, was da los ist. Das war gestern auch schon so. Ich hab' auch schon die Hotline angerufen. Die melden sich noch mal. Habe ich euch das nicht gesagt?"
   },
   {
    "sp": "Bea",
    "txt": "Nö!"
   },
   {
    "sp": "Max",
    "txt": "Nö!"
   },
   {
    "sp": "Luca",
    "txt": "Ne."
   },
   {
    "sp": "Max",
    "txt": "So ein Mist!"
   },
   {
    "sp": "Anna",
    "txt": "Also, ich gehe jetzt in den Park und lese ein bisschen."
   },
   {
    "sp": "Luca",
    "txt": "Warte mal, ich komme auch mit. Ist doch eigentlich ganz schön draußen!"
   },
   {
    "sp": "Bea",
    "txt": "Ich bin auch dabei. Brauchen wir noch was?"
   },
   {
    "sp": "Max",
    "txt": "Oh, ich hab' ja ganz vergessen: Meine Lerngruppe trifft sich. Die warten schon auf mich. Schade!!!"
   },
   {
    "sp": "Anna",
    "txt": "Na gut. Ciao!"
   },
   {
    "sp": "Bea",
    "txt": "Bis dann."
   },
   {
    "sp": "Max",
    "txt": "Tschüs."
   }
  ],
  "src": "assets/videos/NWn_A2_Film_007_UT.mp4",
  "allangoUrl": "https://www.allango.net/product/MAXP-607162/aug/978-3-12-607162-8?id=978-3-12-607162-8%2F1043toc20210&type=video&assetPage=27"
 },
 {
  "id": "vid_8",
  "nr": "Szene 8",
  "title": "Picknick im Park",
  "ref": "KB 16",
  "lines": [
   {
    "sp": "Luca",
    "txt": "Bea, du machst die coolsten Fotos hier."
   },
   {
    "sp": "Bea",
    "txt": "Sehr schön! Das sieht gut aus."
   },
   {
    "sp": "Luca",
    "txt": "Toll."
   },
   {
    "sp": "Anna",
    "txt": "Jetzt hab' ich's dir nicht einfach gemacht hier. Komm, wir machen 'ne Pause."
   },
   {
    "sp": "Luca",
    "txt": "Oh, ja."
   },
   {
    "sp": "Anna",
    "txt": "Ich hab' echt Hunger."
   },
   {
    "sp": "Luca",
    "txt": "Gute Idee."
   },
   {
    "sp": "Bea",
    "txt": "Ja."
   },
   {
    "sp": "Anna",
    "txt": "Lösch das bitte sofort! Ich sehe ja schrecklich aus."
   },
   {
    "sp": "Bea",
    "txt": "Nein. Nein."
   },
   {
    "sp": "Luca",
    "txt": "Findest du? Ich finde das Foto eigentlich ziemlich lustig!"
   },
   {
    "sp": "Anna",
    "txt": "Ich finde das nicht okay. Du kannst ja ein anderes Foto machen und es posten, aber das löschst du bitte sofort."
   },
   {
    "sp": "Bea",
    "txt": "Das tut mir leid! Ich wollte nur zeigen, dass wir Spaß haben – und das sieht man auf dem Foto."
   },
   {
    "sp": "Bea",
    "txt": "Hm, Luca, was meinst du? Soll ich wirklich?"
   },
   {
    "sp": "Bea",
    "txt": "Okay. Gelöscht. Kommt, wir machen ein Foto zusammen. Komm schon. Hey Max, hier ist es! Lernst du noch oder kannst du kommen?"
   }
  ],
  "src": "assets/videos/NWn_A2_Film_008_UT.mp4",
  "allangoUrl": "https://www.allango.net/product/MAXP-607162/aug/978-3-12-607162-8?id=978-3-12-607162-8%2F1044toc20211&type=video&assetPage=30"
 },
 {
  "id": "vid_g6_8",
  "nr": "6–8",
  "title": "Szenen 6 bis 8 komplett",
  "ref": "KB 14–16",
  "src": "assets/videos/NWn_A2_Film_006-008_UT.mp4",
  "lines": [
   {
    "sp": "Anna [Sz. 6]",
    "txt": "Hey Max, wollen wir nicht zusammen in den Park? Es ist super Wetter."
   },
   {
    "sp": "Max [Sz. 6]",
    "txt": "Ne, keine Lust. Muss hier noch was machen."
   },
   {
    "sp": "Anna [Sz. 6]",
    "txt": "Spielst du schon wieder?"
   },
   {
    "sp": "Max [Sz. 6]",
    "txt": "Nein, viel besser: Ich schaue gerade ein paar Videos an."
   },
   {
    "sp": "Anna [Sz. 6]",
    "txt": "Mhm. Video sehen ist natürlich viel besser als Computer spielen. Aber in den Park gehen ist doch am besten, oder?"
   },
   {
    "sp": "Max [Sz. 6]",
    "txt": "Mhm."
   },
   {
    "sp": "Bea [Sz. 6]",
    "txt": "... Feiertag, oder? Dann könnten wir doch zusammen ..."
   },
   {
    "sp": "Anna [Sz. 6]",
    "txt": "Bea?"
   },
   {
    "sp": "Bea [Sz. 6]",
    "txt": "Äh, ich telefoniere grade."
   },
   {
    "sp": "Anna [Sz. 6]",
    "txt": "Ah, okay."
   },
   {
    "sp": "Bea [Sz. 6]",
    "txt": "Und das ist auf jeden Fall wichtig, dass du ..."
   },
   {
    "sp": "Anna [Sz. 6]",
    "txt": "Sag mal, Luca, was machst du denn gerade so?"
   },
   {
    "sp": "Luca [Sz. 6]",
    "txt": "Also, ich hab' dir doch erzählt, dass ich mal nach Griechenland fahren will. Und da such' ich mir grad die Infos im Internet raus. Ich freu mich schon so, endlich Sonne und Spaß."
   },
   {
    "sp": "Anna [Sz. 6]",
    "txt": "Schau mal raus, draußen scheint auch die Sonne und Spaß können wir jetzt auch haben."
   },
   {
    "sp": "Luca [Sz. 6]",
    "txt": "Ach, später vielleicht. Ich muss jetzt hier noch weitersuchen. Es gibt gerade ganz, ganz tolle Angebote."
   },
   {
    "sp": "Anna [Sz. 6]",
    "txt": "Die gibt es später auch noch. Und der Park ist noch viel billiger! Der ist nämlich umsonst!"
   },
   {
    "sp": "Luca [Sz. 6]",
    "txt": "Morgen vielleicht! Ich muss jetzt wirklich hier weiterschauen."
   },
   {
    "sp": "Anna [Sz. 6]",
    "txt": "Morgen regnet es bestimmt."
   },
   {
    "sp": "Luca [Sz. 7]",
    "txt": "He, ich hab' keinen Empfang mehr!"
   },
   {
    "sp": "Max [Sz. 7]",
    "txt": "Oh Mann, das Internet geht schon wieder nicht!"
   },
   {
    "sp": "Bea [Sz. 7]",
    "txt": "Hallo, hörst du mich? Äh ... Ähm, was ist denn mit dem Internet los?"
   },
   {
    "sp": "Max [Sz. 7]",
    "txt": "Oh Mann, das Internet geht schon wieder nicht, so ein Mist!"
   },
   {
    "sp": "Anna [Sz. 7]",
    "txt": "Bestimmt ist der Router wieder kaputt. Keine Ahnung, was da los ist. Das war gestern auch schon so. Ich hab' auch schon die Hotline angerufen. Die melden sich noch mal. Habe ich euch das nicht gesagt?"
   },
   {
    "sp": "Bea [Sz. 7]",
    "txt": "Nö!"
   },
   {
    "sp": "Max [Sz. 7]",
    "txt": "Nö!"
   },
   {
    "sp": "Luca [Sz. 7]",
    "txt": "Ne."
   },
   {
    "sp": "Max [Sz. 7]",
    "txt": "So ein Mist!"
   },
   {
    "sp": "Anna [Sz. 7]",
    "txt": "Also, ich gehe jetzt in den Park und lese ein bisschen."
   },
   {
    "sp": "Luca [Sz. 7]",
    "txt": "Warte mal, ich komme auch mit. Ist doch eigentlich ganz schön draußen!"
   },
   {
    "sp": "Bea [Sz. 7]",
    "txt": "Ich bin auch dabei. Brauchen wir noch was?"
   },
   {
    "sp": "Max [Sz. 7]",
    "txt": "Oh, ich hab' ja ganz vergessen: Meine Lerngruppe trifft sich. Die warten schon auf mich. Schade!!!"
   },
   {
    "sp": "Anna [Sz. 7]",
    "txt": "Na gut. Ciao!"
   },
   {
    "sp": "Bea [Sz. 7]",
    "txt": "Bis dann."
   },
   {
    "sp": "Max [Sz. 7]",
    "txt": "Tschüs."
   },
   {
    "sp": "Luca [Sz. 8]",
    "txt": "Bea, du machst die coolsten Fotos hier."
   },
   {
    "sp": "Bea [Sz. 8]",
    "txt": "Sehr schön! Das sieht gut aus."
   },
   {
    "sp": "Luca [Sz. 8]",
    "txt": "Toll."
   },
   {
    "sp": "Anna [Sz. 8]",
    "txt": "Jetzt hab' ich's dir nicht einfach gemacht hier. Komm, wir machen 'ne Pause."
   },
   {
    "sp": "Luca [Sz. 8]",
    "txt": "Oh, ja."
   },
   {
    "sp": "Anna [Sz. 8]",
    "txt": "Ich hab' echt Hunger."
   },
   {
    "sp": "Luca [Sz. 8]",
    "txt": "Gute Idee."
   },
   {
    "sp": "Bea [Sz. 8]",
    "txt": "Ja."
   },
   {
    "sp": "Anna [Sz. 8]",
    "txt": "Lösch das bitte sofort! Ich sehe ja schrecklich aus."
   },
   {
    "sp": "Bea [Sz. 8]",
    "txt": "Nein. Nein."
   },
   {
    "sp": "Luca [Sz. 8]",
    "txt": "Findest du? Ich finde das Foto eigentlich ziemlich lustig!"
   },
   {
    "sp": "Anna [Sz. 8]",
    "txt": "Ich finde das nicht okay. Du kannst ja ein anderes Foto machen und es posten, aber das löschst du bitte sofort."
   },
   {
    "sp": "Bea [Sz. 8]",
    "txt": "Das tut mir leid! Ich wollte nur zeigen, dass wir Spaß haben – und das sieht man auf dem Foto."
   },
   {
    "sp": "Bea [Sz. 8]",
    "txt": "Hm, Luca, was meinst du? Soll ich wirklich?"
   },
   {
    "sp": "Bea [Sz. 8]",
    "txt": "Okay. Gelöscht. Kommt, wir machen ein Foto zusammen. Komm schon. Hey Max, hier ist es! Lernst du noch oder kannst du kommen?"
   }
  ],
  "allangoUrl": "https://www.allango.net/product/MAXP-607162/aug/978-3-12-607162-8?id=978-3-12-607162-8%2F1045toc20212&type=video&assetPage=34"
 }
];
  const ONLINE_EXERCISES = [
 {
  "id": "ou_1",
  "nr": 1,
  "kbRef": "KB 1b",
  "kbPage": 26,
  "taskId": "kb_1b",
  "title": "Medien und Geräte",
  "instruction": "Welche Wörter passen zu den Bildern und zum Hinweis? Wählen Sie die Wörter mit Artikel.",
  "type": "wordbank",
  "klettUrl": "https://einstufungstests.klett-sprachen.de/eks/uebungen-nneu-a2-k03/",
  "answers": [
   "der Computer",
   "das Tablet",
   "das Handy",
   "der Fernseher",
   "der E-Book-Reader",
   "das Radio",
   "der Laptop",
   "das Buch",
   "die Smartwatch"
  ],
  "wordBank": [
   "das Buch",
   "das Handy",
   "das Radio",
   "das Tablet",
   "der Computer",
   "der E-Book-Reader",
   "der Fernseher",
   "der Laptop",
   "die Smartwatch"
  ],
  "paragraphs": [
   "1. <img src=\"assets/kap3_v2/extra/device0.webp\" alt=\"Gerät 1\" style=\"width:112px;height:78px;object-fit:contain;vertical-align:middle;border-radius:6px;background:white\">  {{0}}",
   "2. <img src=\"assets/kap3_v2/extra/device1.webp\" alt=\"Gerät 2\" style=\"width:112px;height:78px;object-fit:contain;vertical-align:middle;border-radius:6px;background:white\">  {{1}}",
   "3. <img src=\"assets/kap3_v2/extra/device2.webp\" alt=\"Gerät 3\" style=\"width:112px;height:78px;object-fit:contain;vertical-align:middle;border-radius:6px;background:white\">  {{2}}",
   "4. <img src=\"assets/kap3_v2/extra/device3.webp\" alt=\"Gerät 4\" style=\"width:112px;height:78px;object-fit:contain;vertical-align:middle;border-radius:6px;background:white\">  {{3}}",
   "5. <img src=\"assets/kap3_v2/extra/device4.webp\" alt=\"Gerät 5\" style=\"width:112px;height:78px;object-fit:contain;vertical-align:middle;border-radius:6px;background:white\">  {{4}}",
   "6. Damit hört man Musik und Nachrichten, aber man sieht keine Bilder.  {{5}}",
   "7. <img src=\"assets/kap3_v2/extra/device6.webp\" alt=\"Gerät 7\" style=\"width:112px;height:78px;object-fit:contain;vertical-align:middle;border-radius:6px;background:white\">  {{6}}",
   "8. <img src=\"assets/kap3_v2/extra/device7.webp\" alt=\"Gerät 8\" style=\"width:112px;height:78px;object-fit:contain;vertical-align:middle;border-radius:6px;background:white\">  {{7}}",
   "9. <img src=\"assets/kap3_v2/extra/device8.webp\" alt=\"Gerät 9\" style=\"width:112px;height:78px;object-fit:contain;vertical-align:middle;border-radius:6px;background:white\">  {{8}}"
  ]
 },
 {
  "id": "ou_2",
  "nr": 2,
  "kbRef": "KB 5b",
  "kbPage": 28,
  "taskId": "kb_5b",
  "title": "Vergleiche",
  "instruction": "Sehen Sie sich jedes Bild an. Welcher Satz passt dazu?",
  "type": "select",
  "klettUrl": "https://einstufungstests.klett-sprachen.de/eks/uebungen-nneu-a2-k03/",
  "items": [
   {
    "q": "Bild A",
    "img": "assets/kap3_v2/extra/pair0.webp",
    "ans": "Der Laptop ist größer als das Tablet.",
    "opts": [
     "Das Tablet ist größer als der Laptop.",
     "Der Laptop ist größer als das Tablet."
    ]
   },
   {
    "q": "Bild B",
    "img": "assets/kap3_v2/extra/pair1.webp",
    "ans": "Die Smartwatch ist so teuer wie das Smartphone.",
    "opts": [
     "Die Smartwatch ist so teuer wie das Smartphone.",
     "Die Smartwatch ist billiger als das Smartphone."
    ]
   },
   {
    "q": "Bild C",
    "img": "assets/kap3_v2/extra/pair2.webp",
    "ans": "Das Buch ist dicker als der E-Book-Reader.",
    "opts": [
     "Das Buch ist dicker als der E-Book-Reader.",
     "Das Buch ist dünner als der E-Book-Reader."
    ]
   },
   {
    "q": "Bild D",
    "img": "assets/kap3_v2/extra/pair3.webp",
    "ans": "Das Computerspiel ist billiger als die VR-Brille.",
    "opts": [
     "Das Computerspiel ist teurer als die VR-Brille.",
     "Das Computerspiel ist billiger als die VR-Brille."
    ]
   }
  ]
 },
 {
  "id": "ou_3",
  "nr": 3,
  "kbRef": "KB 6c",
  "kbPage": 29,
  "taskId": "kb_6c",
  "title": "Komparativ und Superlativ",
  "instruction": "Schreiben Sie die fehlenden Formen. Beim Superlativ gehört „am“ dazu.",
  "type": "wordbank",
  "klettUrl": "https://einstufungstests.klett-sprachen.de/eks/uebungen-nneu-a2-k03/",
  "answers": [
   "praktischer",
   "am leichtesten",
   "gut",
   "am besten",
   "schwieriger",
   "am schwierigsten",
   [
    "gern",
    "gerne"
   ],
   "lieber",
   "schöner",
   "am schönsten",
   "teuer",
   "teurer",
   "mehr",
   "am meisten",
   "kürzer",
   "am kürzesten",
   "nah",
   "näher"
  ],
  "paragraphs": [
   "1. praktisch – {{0}} – am praktischsten",
   "2. leicht – leichter – {{1}}",
   "3. {{2}} – besser – {{3}}",
   "4. schwierig – {{4}} – {{5}}",
   "5. {{6}} – {{7}} – am liebsten",
   "6. schön – {{8}} – {{9}}",
   "7. {{10}} – {{11}} – am teuersten",
   "8. viel – {{12}} – {{13}}",
   "9. kurz – {{14}} – {{15}}",
   "10. {{16}} – {{17}} – am nächsten"
  ],
  "wordBank": []
 },
 {
  "id": "ou_4",
  "nr": 4,
  "kbRef": "KB 9b",
  "kbPage": 31,
  "taskId": "kb_9a_b",
  "title": "Nebensätze mit dass",
  "instruction": "Ordnen Sie die Bausteine. Das Verb steht am Ende des Nebensatzes.",
  "type": "order",
  "klettUrl": "https://einstufungstests.klett-sprachen.de/eks/uebungen-nneu-a2-k03/",
  "items": [
   {
    "prefix": "Nora mag es, dass",
    "prompt": "Fotos · ihre Freunde · schicken · ihr",
    "tokens": [
     "Fotos",
     "ihre Freunde",
     "schicken",
     "ihr"
    ],
    "ans": "ihre Freunde ihr Fotos schicken"
   },
   {
    "prefix": "Ich finde es praktisch, dass",
    "prompt": "überall · Informationen · ich · kann · recherchieren",
    "tokens": [
     "überall",
     "Informationen",
     "ich",
     "kann",
     "recherchieren"
    ],
    "ans": "ich überall Informationen recherchieren kann"
   },
   {
    "prefix": "Es freut uns, dass",
    "prompt": "für das Foto · wir · bekommen · viele Likes · haben",
    "tokens": [
     "für das Foto",
     "wir",
     "bekommen",
     "viele Likes",
     "haben"
    ],
    "ans": "wir viele Likes für das Foto bekommen haben",
    "alt": [
     "wir für das Foto viele Likes bekommen haben"
    ]
   },
   {
    "prefix": "Es nervt Sven, dass",
    "prompt": "zu viele Videos · ansieht · er",
    "tokens": [
     "zu viele Videos",
     "ansieht",
     "er"
    ],
    "ans": "er zu viele Videos ansieht"
   },
   {
    "prefix": "Nadica meint, dass",
    "prompt": "posten · nicht alles · man · muss",
    "tokens": [
     "posten",
     "nicht alles",
     "man",
     "muss"
    ],
    "ans": "man nicht alles posten muss",
    "alt": []
   },
   {
    "prefix": "Ich möchte, dass",
    "prompt": "meine Freunde · anrufen · mich",
    "tokens": [
     "meine Freunde",
     "anrufen",
     "mich"
    ],
    "ans": "meine Freunde mich anrufen"
   }
  ]
 }
];
  const EXTRA_MEDIA = {
 "clipsOverview": [
  {
   "vidId": "vid_6",
   "label": "Video 06",
   "title": "Habt ihr Zeit?",
   "kbRef": "KB 2b",
   "src": "KB",
   "page": 27,
   "allangoUrl": "https://www.allango.net/product/MAXP-607162/aug/978-3-12-607162-8?id=978-3-12-607162-8%2F1042toc20209&type=video&assetPage=27",
   "duration": "02:00"
  },
  {
   "vidId": "vid_7",
   "label": "Video 07",
   "title": "Warte mal!",
   "kbRef": "KB 2b",
   "src": "KB",
   "page": 27,
   "allangoUrl": "https://www.allango.net/product/MAXP-607162/aug/978-3-12-607162-8?id=978-3-12-607162-8%2F1043toc20210&type=video&assetPage=27",
   "duration": "01:33"
  },
  {
   "vidId": "vid_8",
   "label": "Video 08",
   "title": "Picknick im Park",
   "kbRef": "KB 8c",
   "src": "KB",
   "page": 30,
   "allangoUrl": "https://www.allango.net/product/MAXP-607162/aug/978-3-12-607162-8?id=978-3-12-607162-8%2F1044toc20211&type=video&assetPage=30",
   "duration": "02:26"
  },
  {
   "vidId": "vid_g6_8",
   "label": "Video 06–08",
   "title": "Szenen 6 bis 8 komplett",
   "kbRef": "KB 14–16",
   "src": "KB",
   "page": 34,
   "allangoUrl": "https://www.allango.net/product/MAXP-607162/aug/978-3-12-607162-8?id=978-3-12-607162-8%2F1045toc20212&type=video&assetPage=34",
   "duration": "05:42"
  },
  {
   "label": "Grammatik-Clip 02",
   "title": "Vergleiche mit als und wie",
   "kbRef": "KB 5a",
   "src": "KB",
   "page": 28,
   "allangoUrl": "https://www.allango.net/product/MAXP-607162/aug/978-3-12-607162-8?id=978-3-12-607162-8%2F1058toc20225&type=video&assetPage=28",
   "inPdf": true,
   "duration": "02:57"
  }
 ],
 "wortschatzModules": [
  {
   "id": "ws_1947toc20178",
   "title": "Wortschatz üben · KB 1a",
   "detail": "Klett Flipquiz auf Allango",
   "src": "KB",
   "page": 26,
   "allangoUrl": "https://www.allango.net/product/MAXP-607162/aug/978-3-12-607162-8?id=978-3-12-607162-8%2F1947toc20178&type=html&assetPage=26"
  },
  {
   "id": "ws_1954toc20185",
   "title": "Wortschatz üben · ÜB 1a",
   "detail": "Klett Flipquiz auf Allango",
   "src": "UB",
   "page": 102,
   "allangoUrl": "https://www.allango.net/product/MAXP-607162/aug/978-3-12-607162-8?id=978-3-12-607162-8%2F1954toc20185&type=html&assetPage=102"
  },
  {
   "id": "ws_1955toc20186",
   "title": "Wortschatz üben · ÜB 1b",
   "detail": "Klett Flipquiz auf Allango",
   "src": "UB",
   "page": 102,
   "allangoUrl": "https://www.allango.net/product/MAXP-607162/aug/978-3-12-607162-8?id=978-3-12-607162-8%2F1955toc20186&type=html&assetPage=102"
  }
 ],
 "klettDecks": [],
 "verlagsliste": {
  "title": "Immer online?",
  "subtitle": "Onlineübungen 1–4",
  "linkTitle": "KB 1b · 5b · 6c · 9b",
  "linkUrl": "https://einstufungstests.klett-sprachen.de/eks/uebungen-nneu-a2-k03/",
  "allangoListUrl": "https://www.allango.net/lists/detail/allango/a4666033-1703-4cb9-8151-fa7593f23ebe?shared=true"
 }
};
  const GRAMMAR_CARDS = {
 "komparativ": {
  "id": "komparativ",
  "title": "1. Adjektive: Komparativ",
  "subtitle": "Unterschiede beschreiben (KB S. 28 & S. 35)",
  "headers": [
   "Grundform",
   "Komparativ",
   "Besonderheit"
  ],
  "rows": [
   [
    "billig / leicht / klein",
    "billiger / leichter / kleiner",
    "Standard: Grundform + -er"
   ],
   [
    "teuer / dunkel",
    "teurer / dunkler",
    "e fällt weg vor -er!"
   ],
   [
    "alt / groß / kurz / lang / jung / nah",
    "älter / größer / kürzer / länger / jünger / näher",
    "kurze Adjektive mit a, o, u → Umlaut ä, ö, ü"
   ],
   [
    "gut",
    "besser",
    "unregelmäßig (!)"
   ],
   [
    "gern",
    "lieber",
    "unregelmäßig (!)"
   ],
   [
    "viel",
    "mehr",
    "unregelmäßig (!)"
   ]
  ],
  "notes": [
   "Viele einsilbige Adjektive mit <strong>a, o, u</strong> bekommen im Komparativ und Superlativ einen Umlaut: <em>alt → älter, groß → größer, kurz → kürzer</em>."
  ],
  "anhang": [
   {
    "page": 165,
    "img": "assets/kap3_v2/anhang/Anhang_S165.webp"
   }
  ]
 },
 "superlativ": {
  "id": "superlativ",
  "title": "2. Adjektive: Superlativ",
  "subtitle": "Vorlieben & Spitzenreiter ausdrücken (KB S. 29 & S. 35)",
  "headers": [
   "Grundform",
   "Komparativ",
   "Superlativ (am ...sten)"
  ],
  "rows": [
   [
    "schön / billig / leicht",
    "schöner / billiger / leichter",
    "am schönsten / am billigsten / am leichtesten"
   ],
   [
    "kurz / interessant / nett",
    "kürzer / interessanter / netter",
    "am kürzesten / am interessantesten / am nettesten (-esten!)"
   ],
   [
    "groß",
    "größer",
    "am größten (! nur -ten nach ß)"
   ],
   [
    "nah",
    "näher",
    "am nächsten (!)"
   ],
   [
    "gut",
    "besser",
    "am besten (!)"
   ],
   [
    "gern",
    "lieber",
    "am liebsten (!)"
   ],
   [
    "viel",
    "mehr",
    "am meisten (!)"
   ]
  ],
  "notes": [
   "Endet das Adjektiv auf <strong>-d, -t, -s, -ss, -ß oder -z</strong>, bildet man den Superlativ meist mit <strong>-esten</strong>: <em>am interessantesten, am kürzesten</em> (Ausnahme: <em>am größten</em>)."
  ],
  "anhang": [
   {
    "page": 165,
    "img": "assets/kap3_v2/anhang/Anhang_S165.webp"
   }
  ]
 },
 "vergleich": {
  "id": "vergleich",
  "title": "3. Vergleiche mit als und wie",
  "subtitle": "Gleichheit vs. Unterschied (KB 5a & S. 35)",
  "headers": [
   "Bedeutung",
   "Struktur",
   "Beispiel"
  ],
  "rows": [
   [
    "Unterschied (≠)",
    "Komparativ + als",
    "Das Tablet ist praktischer als der Laptop."
   ],
   [
    "Gleichheit (=)",
    "(genau)so + Grundform + wie",
    "Der Laptop ist genauso praktisch wie das Tablet."
   ],
   [
    "Ungleichheit (≠)",
    "nicht so + Grundform + wie",
    "Der Laptop ist nicht so leicht wie das Tablet."
   ]
  ],
  "notes": [
   "Merksatz: Bei <strong>Gleichheit</strong> (=) steht immer <strong>wie</strong> mit der Grundform; bei <strong>Unterschied</strong> mit Komparativ steht immer <strong>als</strong>!"
  ],
  "anhang": [
   {
    "page": 165,
    "img": "assets/kap3_v2/anhang/Anhang_S165.webp"
   }
  ]
 },
 "dass": {
  "id": "dass",
  "title": "4. Nebensatz mit dass",
  "subtitle": "Meinungen und Aussagen wiedergeben (KB 9b & S. 35)",
  "headers": [
   "Hauptsatz",
   "Nebensatz (dass + Subjekt + ... + Verb am Ende)"
  ],
  "rows": [
   [
    "Ich finde es sehr gut,",
    "dass man immer Kontakt mit Freunden hat."
   ],
   [
    "Meinen Freunden hat gefallen,",
    "dass ich gleich Fotos vom Konzert gepostet habe."
   ],
   [
    "Ich mag es,",
    "dass ich alles sofort mit meinen Freunden teilen kann."
   ],
   [
    "Ich möchte,",
    "dass sie mich anruft."
   ]
  ],
  "notes": [
   "Der Nebensatz beginnt mit <strong>dass</strong> (mit Doppel-s!), dann folgt das <strong>Subjekt</strong>. Das konjugierte Verb steht <strong>ganz am Satzende</strong>.",
   "<strong>Trennbare Verben</strong> sind im Nebensatz <strong>nicht getrennt</strong>: <em>..., dass sie mich anruft.</em>"
  ],
  "anhang": [
   {
    "page": 159,
    "img": "assets/kap3_v2/anhang/Anhang_S159.webp"
   }
  ]
 }
};
  const REDEMITTEL_CARDS = {
 "meinung": {
  "id": "meinung",
  "title": "1. Die eigene Meinung ausdrücken (KB S. 31 & S. 35)",
  "groups": [
   {
    "h": "Meinung mit dass-Satz äußern",
    "list": [
     "Ich glaube / denke / finde / meine (nicht), dass ...",
     "Ich finde es (nicht) gut / wichtig / interessant, dass ...",
     "Ich bin (nicht) froh / glücklich / ..., dass ...",
     "Es ist gut / schlecht / ..., dass ...",
     "Ich mag es (nicht), dass ..."
    ]
   }
  ]
 },
 "filme": {
  "id": "filme",
  "title": "2. Über Filme sprechen und schreiben (KB 12c, 13b & S. 35)",
  "groups": [
   {
    "h": "Einen Film beschreiben",
    "list": [
     "Der Film heißt ...",
     "Der Film erzählt die Geschichte von ...",
     "Die Geschichte spielt in ...",
     "Die Hauptperson ist / Die Hauptpersonen sind ...",
     "Es geht um ...",
     "Der Film zeigt, dass ..."
    ]
   },
   {
    "h": "Positiv kommentieren ☺",
    "list": [
     "Der Film ist/war (sehr) toll / lustig / spannend.",
     "Ich finde den Film sehr gut / super.",
     "Der Film hat mir sehr gut gefallen.",
     "Die Geschichte war sehr interessant.",
     "Die Filmmusik war sehr gut.",
     "... hat wirklich toll gespielt.",
     "Ich finde, die Schauspieler waren super."
    ]
   },
   {
    "h": "Negativ kommentieren ☹",
    "list": [
     "Der Film hat mir überhaupt nicht gefallen.",
     "Die Handlung ist nicht logisch.",
     "Der Film ist (ein bisschen) langweilig.",
     "Ich finde, dass der Film sehr lang war.",
     "Die Schauspieler haben nicht gut gespielt.",
     "Das Ende hat mir nicht so gut gefallen."
    ]
   }
  ]
 },
 "zeit_gewinnen": {
  "id": "zeit_gewinnen",
  "title": "3. Gut gesagt: Beim Sprechen Zeit gewinnen (KB S. 29)",
  "groups": [
   {
    "h": "Nachdenken & Wörter suchen (KB 1.23)",
    "list": [
     "Wie sagt man gleich?",
     "Warten Sie mal! / Warte mal!",
     "Äh / Ähm ...",
     "Ein, ein ... Dings. Wie heißt das?"
    ]
   }
  ]
 }
};
  const MODULES = [
 {
  "id": "mod1",
  "short": "1. Medien & Aktivitäten",
  "title": "Teil A · Immer online? Medien, Geräte & Nachrichten (KB S. 26–27 · ÜB S. 102–103)",
  "sub": "Nora & Sven, Computer-Wortschatz, Piktogramme, SMS-Geschichte & Café-Cartoon",
  "tasks": [
   {
    "id": "kb_1a",
    "source": "KB",
    "badge": "KB 1a",
    "title": "Was macht Nora? Was machen die Personen auf den Fotos?",
    "instruction": "Betrachten Sie die sechs Fotos (KB S. 26–27) und beschreiben Sie mit den Ausdrücken aus dem Wortkasten, was die Personen machen.",
    "wordBank": [
     "E-Mails checken",
     "Zeitung lesen",
     "mit ... sprechen",
     "Radio hören",
     "bezahlen",
     "fernsehen",
     "Musik hören",
     "etwas (he)runterladen/downloaden",
     "spielen",
     "Nachrichten schicken",
     "chatten",
     "Serien sehen",
     "ein Rezept lesen",
     "Tickets kaufen",
     "telefonieren",
     "lernen",
     "eine VR-Brille ausprobieren",
     "etwas posten",
     "auf Webseiten Informationen recherchieren",
     "einen Link kopieren"
    ],
    "images": [
     {
      "src": "assets/kap3/kb_1a_nora_pc.webp",
      "caption": "Nora am Computer",
      "size": "sm"
     },
     {
      "src": "assets/kap3/kb_1a_nora_bus.webp",
      "caption": "Nora an der Bushaltestelle",
      "size": "sm"
     },
     {
      "src": "assets/kap3/kb_1a_kochen.webp",
      "caption": "Beim Kochen/Backen",
      "size": "sm"
     },
     {
      "src": "assets/kap3/kb_1a_videochat.webp",
      "caption": "Videochat am Tablet",
      "size": "sm"
     },
     {
      "src": "assets/kap3/kb_1a_bezahlen.webp",
      "caption": "Kontaktlos bezahlen",
      "size": "sm"
     },
     {
      "src": "assets/kap3/kb_1a_vr.webp",
      "caption": "Auf dem Sofa mit VR-Brille",
      "size": "sm"
     }
    ],
    "type": "writing",
    "promptText": "1. Auf Foto 1 sitzt Nora am Schreibtisch und ...\n2. Auf Foto 2 steht sie an der Haltestelle und ...\n3. Auf den anderen Fotos ...",
    "solutionText": "KB 1a Lösungsmuster:\n• Foto 1: Nora sitzt am Computer, recherchiert auf Webseiten Informationen / kauft Tickets / checkt E-Mails.\n• Foto 2: Nora hört Musik (mit Kopfhörern), liest Nachrichten oder chattet auf dem Smartphone.\n• Foto 3: Mutter und Sohn backen und lesen ein Rezept auf dem Laptop.\n• Foto 4: Eine Frau telefoniert per Videochat mit dem Tablet.\n• Foto 5: Eine Frau bezahlt ein Buch kontaktlos.\n• Foto 6: Zwei Freundinnen probieren auf dem Sofa eine VR-Brille aus und machen Fotos/Videos."
   },
   {
    "id": "kb_1b",
    "source": "KB",
    "badge": "KB 1b",
    "title": "Welche Medien und Geräte haben Sie gestern benutzt?",
    "instruction": "Notieren Sie, welche der 12 Medien/Geräte Sie gestern benutzt haben (z. B. für eine Kursstatistik).",
    "stimulusHtml": "<div class=\"note-box\"><strong>Geräte &amp; Medien:</strong> der Computer / der Laptop · das Handy / das Smartphone · das Buch / das E-Book · das Radio · die Spielekonsole · die Zeitschrift · der Fernseher · die VR-Brille · das Tablet · die Zeitung · die Smartwatch</div>",
    "type": "writing",
    "promptText": "Gestern habe ich mein Smartphone, ... und ... benutzt. Ich habe kein/keine ... benutzt.",
    "solutionText": "KB 1b Beispiel: Gestern habe ich mein Smartphone, meinen Laptop und ein Buch benutzt. Eine VR-Brille oder eine Spielekonsole habe ich gestern nicht benutzt."
   },
   {
    "id": "kb_2a",
    "source": "KB",
    "badge": "KB 2a · 🎧 1.18",
    "title": "Gespräch Nora & Sven: Was haben die beiden gestern online gemacht?",
    "audioId": "kb_1_18",
    "instruction": "Hören Sie Track 1.18 und kreuzen Sie an, wer was gestern online gemacht hat (Nora oder Sven).",
    "type": "book-matrix",
    "rowQuestions": true,
    "colLabels": [
     "Nora",
     "Sven"
    ],
    "rows": [
     {
      "label": "1. Artikel recherchiert und gelesen",
      "ans": "Nora"
     },
     {
      "label": "2. Berufliche und private E-Mails gelesen und geschrieben",
      "ans": "Nora"
     },
     {
      "label": "3. Auf dem Smartphone gespielt",
      "ans": "Nora"
     },
     {
      "label": "4. Fotos gepostet und Nachrichten geschrieben",
      "ans": "Sven"
     },
     {
      "label": "5. Songs runtergeladen",
      "ans": "Sven"
     },
     {
      "label": "6. Videos und eine Serie angesehen",
      "ans": "Sven"
     },
     {
      "label": "7. Etwas im Internet gelesen & Kinotickets gekauft",
      "ans": "Sven"
     }
    ],
    "items": [
     {
      "ans": "Nora"
     },
     {
      "ans": "Nora"
     },
     {
      "ans": "Nora"
     },
     {
      "ans": "Sven"
     },
     {
      "ans": "Sven"
     },
     {
      "ans": "Sven"
     },
     {
      "ans": "Sven"
     }
    ],
    "solutionText": "KB 2a:\n• Nora: Artikel recherchiert & gelesen, berufliche & private E-Mails gelesen/geschrieben, auf dem Smartphone gespielt (außerdem liest sie beim Frühstück immer online Zeitung).\n• Sven: Fotos gepostet, Nachrichten geschrieben, Songs runtergeladen, Videos & eine Serie gesehen, im Internet etwas gelesen, Kinotickets gekauft."
   },
   {
    "id": "kb_2b",
    "source": "KB",
    "badge": "KB 2b",
    "title": "Was machen Sie wie oft mit dem Handy?",
    "instruction": "Ordnen Sie Ihre eigenen Aktivitäten auf der Häufigkeitsskala (oft – manchmal – selten – nie) und schreiben Sie kurze Sätze.",
    "stimulusHtml": "<div class=\"note-box\"><strong>Skala:</strong> oft ━━━━━━━━━━ manchmal ━━━━━━━━━━ selten ━━━━━━━━━━ nie</div>",
    "type": "writing",
    "promptText": "Oft: Ich schicke oft Nachrichten und höre Musik.\nManchmal: ...\nSelten: ...\nNie: ...",
    "solutionText": "KB 2b Beispiel:\n• Oft: Nachrichten schicken, Musik hören, im Internet suchen.\n• Manchmal: Fotos posten, Videos ansehen, Tickets kaufen.\n• Selten: E-Mails auf dem Handy schreiben, Spiele spielen.\n• Nie: lange Texte auf dem Handy lesen."
   },
   {
    "id": "kb_3",
    "source": "KB",
    "badge": "KB 3",
    "title": "Internet-Verben aus dem Englischen (Sprachvergleich)",
    "instruction": "Lesen Sie die deutschen Beispiele zu den englischen Verben (posten, bloggen, downloaden, mailen) und notieren Sie die Übersetzung in Ihrer Sprache.",
    "stimulusHtml": "\n        <table class=\"data-table\">\n          <thead><tr><th>Englisch</th><th>Deutsch</th><th>Beispiel</th></tr></thead>\n          <tbody>\n            <tr><td>to post</td><td>posten</td><td>Postest du manchmal etwas?</td></tr>\n            <tr><td>to blog</td><td>bloggen</td><td>Er bloggt über seine Reisen.</td></tr>\n            <tr><td>to download</td><td>downloaden</td><td>Du kannst die Datei downloaden.</td></tr>\n            <tr><td>to mail</td><td>mailen</td><td>Ich habe Ihnen die Informationen gemailt.</td></tr>\n          </tbody>\n        </table>",
    "type": "writing",
    "promptText": "In meiner Sprache:\nto post = ...\nto blog = ...\nto download = ...\nto mail = ...",
    "solutionText": "KB 3 Hinweis: Viele Internet-Verben kommen aus dem Englischen und bekommen im Deutschen die Endung -(e)n (posten, bloggen, downloaden, mailen). Im Partizip II heißen sie gepostet, gebloggt, gedownloadet, gemailt."
   },
   {
    "id": "ub_1a",
    "source": "ÜB",
    "badge": "ÜB 1a",
    "title": "Am Schreibtisch: Geräte und Teile 1–8 zuordnen",
    "images": [
     {
      "src": "assets/kap3/ub_1a_schreibtisch.webp",
      "caption": "ÜB 1a · Arbeitsplatz mit Nummern 1–8",
      "size": "md"
     }
    ],
    "instruction": "Sehen Sie das Bild an und ordnen Sie die Wörter den Nummern 1–8 zu.",
    "type": "book-pair-2col",
    "wordBank": [
     "das Papier",
     "der Drucker",
     "der Bildschirm",
     "der Lautsprecher",
     "die Tastatur",
     "das Tablet",
     "die Maus",
     "das Kabel"
    ],
    "items": [
     {
      "pre": "1. ",
      "post": "",
      "ans": "das Papier"
     },
     {
      "pre": "2. ",
      "post": "",
      "ans": "der Drucker"
     },
     {
      "pre": "3. ",
      "post": " (Beispiel)",
      "ans": "der Bildschirm"
     },
     {
      "pre": "4. ",
      "post": "",
      "ans": "der Lautsprecher"
     },
     {
      "pre": "5. ",
      "post": " (Beispiel)",
      "ans": "die Tastatur"
     },
     {
      "pre": "6. ",
      "post": "",
      "ans": "das Tablet"
     },
     {
      "pre": "7. ",
      "post": "",
      "ans": "die Maus"
     },
     {
      "pre": "8. ",
      "post": "",
      "ans": "das Kabel"
     }
    ],
    "solutionText": "ÜB 1a: 1. das Papier · 2. der Drucker · 3. der Bildschirm · 4. der Lautsprecher · 5. die Tastatur · 6. das Tablet · 7. die Maus · 8. das Kabel."
   },
   {
    "id": "ub_1b",
    "source": "ÜB",
    "badge": "ÜB 1b",
    "title": "Symbole (Piktogramme 1–9) den Verben zuordnen",
    "sideImg": {
     "src": "assets/kap3/ub_1b_piktos.webp",
     "caption": "ÜB 1b · Piktos 1–9"
    },
    "instruction": "Welches Wort passt zu welchem Symbol 1–9 in der Tabelle? Ordnen Sie zu.",
    "type": "matching",
    "options": [
     "suchen",
     "weiterleiten",
     "speichern",
     "kopieren",
     "drucken",
     "senden",
     "löschen",
     "herunterladen",
     "anklicken"
    ],
    "items": [
     {
      "q": "1. Lupe",
      "ans": "suchen"
     },
     {
      "q": "2. Pfeil nach rechts",
      "ans": "weiterleiten"
     },
     {
      "q": "3. Diskette",
      "ans": "speichern"
     },
     {
      "q": "4. Zwei Blätter",
      "ans": "kopieren"
     },
     {
      "q": "5. Drucker",
      "ans": "drucken"
     },
     {
      "q": "6. Papierflieger",
      "ans": "senden"
     },
     {
      "q": "7. Papierkorb",
      "ans": "löschen"
     },
     {
      "q": "8. Pfeil nach unten",
      "ans": "herunterladen"
     },
     {
      "q": "9. Mauszeiger (Klick)",
      "ans": "anklicken"
     }
    ],
    "solutionText": "ÜB 1b: 1. suchen · 2. weiterleiten · 3. speichern · 4. kopieren · 5. drucken · 6. senden · 7. löschen · 8. herunterladen · 9. anklicken."
   },
   {
    "id": "ub_2a",
    "source": "ÜB",
    "badge": "ÜB 2a",
    "title": "Eine Nachricht von einer unbekannten „Patricia“",
    "instruction": "Sie bekommen diese SMS von Patricia, kennen sie aber nicht. Wählen Sie eine Antwort (1–3) oder schreiben Sie Ihre eigene (4).",
    "stimulusHtml": "\n        <div class=\"note-box\">\n          <strong>Nachricht:</strong> „Wann treffen wir uns morgen? Um 20:00 Uhr am Kino oder schon um 18:30 Uhr – zum Essen? LG Patricia“<br><br>\n          <strong>Option 1:</strong> ??? Wer bist du? Ich kenne dich nicht ...<br>\n          <strong>Option 2:</strong> Habe eine Nachricht von dir bekommen. Die ist aber nicht für mich.<br>\n          <strong>Option 3:</strong> Um 18:30 vor der Pizzeria Italia. Bis morgen!\n        </div>",
    "type": "writing",
    "promptText": "Ich wähle Option ... / Meine eigene Antwort (4): ...",
    "solutionText": "ÜB 2a Beispiel: Option 2 ist höflich und klar („Entschuldigung, ich glaube, du hast die falsche Nummer. Ich kenne keine Patricia.“)."
   },
   {
    "id": "ub_2b",
    "source": "ÜB",
    "badge": "ÜB 2b · 🎧 1.17",
    "title": "Was ist Janis passiert? (Teil 1)",
    "audioId": "ub_1_17",
    "instruction": "Hören Sie Track ÜB 1.17 und beantworten Sie die Fragen 1–3.",
    "type": "choice",
    "items": [
     {
      "q": "1. Was findet Janis toll?",
      "opts": [
       "das Handy / Smartphone",
       "die Zeitung",
       "das Kino"
      ],
      "ans": "das Handy / Smartphone"
     },
     {
      "q": "2. Warum findet Janis das toll?",
      "opts": [
       "Weil man damit telefonieren kann.",
       "Weil man damit Nachrichten (SMS) schicken kann / er eine Nachricht von Patricia bekommen hat.",
       "Weil er damit Fotos posten kann."
      ],
      "ans": "Weil man damit Nachrichten (SMS) schicken kann / er eine Nachricht von Patricia bekommen hat."
     },
     {
      "q": "3. Wie geht die Geschichte vermutlich weiter?",
      "opts": [
       "Sie haben sich getroffen.",
       "Sie haben nie wieder geschrieben.",
       "Patricia war verärgert."
      ],
      "ans": "Sie haben sich getroffen."
     }
    ],
    "solutionText": "ÜB 2b: 1. das Handy · 2. Weil man mit dem Handy SMS/Nachrichten schreiben kann bzw. weil er eine Nachricht von Patricia bekommen hat. · 3. Offene Vermutung (sie haben sich getroffen)."
   },
   {
    "id": "ub_2c",
    "source": "ÜB",
    "badge": "ÜB 2c · 🎧 1.18",
    "title": "Das Ende der Geschichte von Janis",
    "audioId": "ub_1_18",
    "instruction": "Hören Sie Track ÜB 1.18. Wie endet die Geschichte von Janis und Patricia?",
    "type": "choice",
    "items": [
     {
      "q": "Was ist passiert?",
      "opts": [
       "Sie haben sich getroffen, sind essen und ins Kino gegangen und seit einem Jahr verheiratet.",
       "Sie haben sich im Café gestritten.",
       "Patricia hatte schon einen Freund."
      ],
      "ans": "Sie haben sich getroffen, sind essen und ins Kino gegangen und seit einem Jahr verheiratet."
     }
    ],
    "solutionText": "ÜB 2c: Janis und Patricia haben sich ein paar Wochen später getroffen, sind essen und ins Kino gegangen und sind seit einem Jahr verheiratet."
   },
   {
    "id": "ub_3a",
    "source": "ÜB",
    "badge": "ÜB 3a",
    "title": "Cartoon im Café: Nachrichten von Bild 4 schreiben",
    "images": [
     {
      "src": "assets/kap3/ub_3a_cartoon.webp",
      "caption": "ÜB 3a · Cartoon (Bilder 1–4)",
      "size": "lg"
     }
    ],
    "instruction": "Sehen Sie die vier Bilder des Cartoons an. Schreiben Sie den Chat-Dialog in Bild 4 weiter.",
    "type": "writing",
    "promptText": "Sie: Hallo Tim, wie geht's? Hast du Lust, etwas zu reden?\nTim: Hallo! Ja, sorry, ich war kurz weg. Wollen wir ...",
    "solutionText": "ÜB 3a Beispiel:\n• Sie: „Hallo Tim, sitzt du auch hier im Café? Wollen wir wieder miteinander sprechen?“\n• Tim: „Hallo! Gute Idee, legen wir die Handys weg!“"
   },
   {
    "id": "ub_3b",
    "source": "ÜB",
    "badge": "ÜB 3b",
    "title": "Smartphone im Restaurant oder Café?",
    "instruction": "Wie finden Sie die Situation im Cartoon? Wie oft benutzen Sie das Smartphone im Restaurant oder Café?",
    "type": "writing",
    "promptText": "Ich finde die Situation im Cartoon ... Wenn ich mit Freunden im Café bin, benutze ich mein Smartphone ...",
    "solutionText": "ÜB 3b Beispiel: Ich finde die Situation lustig, aber auch ein bisschen traurig. Im Restaurant oder Café lasse ich mein Smartphone meistens in der Tasche, weil ich mich lieber unterhalte."
   }
  ]
 },
 {
  "id": "mod2",
  "short": "2. Vergleiche & Komparativ",
  "title": "Teil B · Was ist besser? Vergleiche mit als und wie (KB S. 28 · ÜB S. 104–106)",
  "sub": "Geräte-Vergleiche, Komparativ-Formen, Forum E-Books & früher vs. heute",
  "tasks": [
   {
    "id": "kb_4a",
    "source": "KB",
    "badge": "KB 4a",
    "title": "Was sehen Sie auf den Fotos A, B und C?",
    "images": [
     {
      "src": "assets/kap3/kb_4a_uhren.webp",
      "caption": "Foto A",
      "size": "sm"
     },
     {
      "src": "assets/kap3/kb_4a_laptop.webp",
      "caption": "Foto B",
      "size": "sm"
     },
     {
      "src": "assets/kap3/kb_4a_buecher.webp",
      "caption": "Foto C",
      "size": "sm"
     }
    ],
    "instruction": "Ordnen Sie den drei Fotos A–C die passenden Gerätepaare zu.",
    "type": "matching",
    "options": [
     "Uhr und Smartwatch",
     "Tablet und Laptop",
     "Bücher und E-Book"
    ],
    "items": [
     {
      "q": "Foto A:",
      "ans": "Uhr und Smartwatch"
     },
     {
      "q": "Foto B:",
      "ans": "Tablet und Laptop"
     },
     {
      "q": "Foto C:",
      "ans": "Bücher und E-Book"
     }
    ],
    "solutionText": "KB 4a: A = Uhr und Smartwatch · B = Tablet und Laptop · C = Bücher und E-Book (E-Book-Reader)."
   },
   {
    "id": "kb_4b", "audioIds": [
 "kb_1_19",
 "kb_1_20",
 "kb_1_21"
],
    "source": "KB",
    "badge": "KB 4b · 🎧 1.19–21",
    "title": "Hören Sie die Gespräche 1–3 und ordnen Sie die Fotos A–C zu",
    "audioId": "kb_1_19",
    "audioId2": "kb_1_20",
    "stimulusHtml": "\n        <div class=\"audio-box\" data-audio-box=\"task_kb_4b_3\" data-track-id=\"kb_1_21\" style=\"margin-bottom:10px;\">\n          <div class=\"audio-row\">\n            <button type=\"button\" class=\"audio-play-btn\" data-audio-action=\"toggle\">▶ Play</button>\n            <button type=\"button\" class=\"audio-mini-btn\" data-audio-action=\"rew\">-5s</button>\n            <div class=\"audio-meta\">KB 1.21 · Gespräch 3: Uhr oder Smartwatch?</div>\n            <input type=\"range\" class=\"audio-seek\" min=\"0\" max=\"100\" value=\"0\" step=\"0.5\" aria-label=\"Audio-Position\" />\n            <span class=\"audio-time\">0:00 / --:--</span>\n            <button type=\"button\" class=\"audio-mini-btn\" data-audio-action=\"speed\" data-rate=\"1\">1.0×</button>\n            <button type=\"button\" class=\"audio-mini-btn\" data-audio-action=\"transcript\">Transkript</button>\n          </div>\n          <div class=\"audio-fallback-note\">MP3-Datei lokal nicht gefunden — Vorlesen über deutsche Sprachausgabe (Transkript) aktiv.</div>\n          <div class=\"transcript-panel hidden\">\n            <div class=\"t-line\" data-speak-line=\"Was wünschst du dir eigentlich zum Geburtstag?\"><span class=\"t-sp\">A:</span><span>Was wünschst du dir eigentlich zum Geburtstag?</span></div>\n            <div class=\"t-line\" data-speak-line=\"Vielleicht eine Uhr. Meine gefällt mir nicht mehr.\"><span class=\"t-sp\">B:</span><span>Vielleicht eine Uhr. Meine gefällt mir nicht mehr.</span></div>\n            <div class=\"t-line\" data-speak-line=\"Aber dann eine Smartwatch, oder? Die kann viel mehr als eine Uhr.\"><span class=\"t-sp\">A:</span><span>Aber dann eine Smartwatch, oder? Die kann viel mehr als eine Uhr.</span></div>\n            <div class=\"t-line\" data-speak-line=\"Du meinst beim Sport und so?\"><span class=\"t-sp\">B:</span><span>Du meinst beim Sport und so?</span></div>\n            <div class=\"t-line\" data-speak-line=\"Nein, nicht nur. Da bekommst du Nachrichten und hast auch andere Apps drauf. Das ist fast wie ein Tablet, nur viel, viel kleiner.\"><span class=\"t-sp\">A:</span><span>Nein, nicht nur. Da bekommst du Nachrichten und hast auch andere Apps drauf. Das ist fast wie ein Tablet, nur viel, viel kleiner.</span></div>\n            <div class=\"t-line\" data-speak-line=\"Sind Smartwatches nicht superteuer?\"><span class=\"t-sp\">B:</span><span>Sind Smartwatches nicht superteuer?</span></div>\n            <div class=\"t-line\" data-speak-line=\"Nein, die sind nicht unbedingt teurer. Komm, wir schauen mal im Internet nach. Vielleicht gefällt dir da was ...\"><span class=\"t-sp\">A:</span><span>Nein, die sind nicht unbedingt teurer. Komm, wir schauen mal im Internet nach. Vielleicht gefällt dir da was ...</span></div>\n          </div>\n        </div>",
    "instruction": "Hören Sie die drei Gespräche (KB 1.19, 1.20 und 1.21) und ordnen Sie Foto A, B oder C zu.",
    "type": "book-horizontal",
    "options": [
     "1",
     "2",
     "3"
    ],
    "items": [
     {
      "label": "Foto A (Uhr / Smartwatch)",
      "ans": "3"
     },
     {
      "label": "Foto B (Tablet / Laptop)",
      "ans": "1"
     },
     {
      "label": "Foto C (Bücher / E-Book)",
      "ans": "2"
     }
    ],
    "solutionText": "KB 4b: Foto A = Gespräch 3 (1.21) · Foto B = Gespräch 1 (1.19) · Foto C = Gespräch 2 (1.20)."
   },
   {
    "id": "kb_4c",
    "source": "KB",
    "badge": "KB 4c · 🎧 1.22",
    "title": "Gespräch ergänzen: Tablet vs. Laptop (Komparativ)",
    "audioId": "kb_1_22",
    "grammarId": "komparativ",
    "instruction": "Ergänzen Sie die Komparative (2–7) im Dialog und hören Sie Track 1.22 zur Kontrolle.",
    "type": "book-flow",
    "wordBank": [
     "lieber",
     "besser",
     "praktischer",
     "größer",
     "billiger",
     "mehr",
     "leichter"
    ],
    "flowParts": [
     "○ Kauf doch ein Tablet. Das ist viel (1) leichter als ein Laptop. Und ",
     {
      "blank": 0,
      "num": "(2)"
     },
     " ist es auch.\n\n",
     "● Findest du? Auf dem Laptop kann man aber ",
     {
      "blank": 1,
      "num": "(3)"
     },
     " schreiben und der Bildschirm ist ",
     {
      "blank": 2,
      "num": "(4)"
     },
     ".\n\n",
     "○ Aber ein Laptop kostet ",
     {
      "blank": 3,
      "num": "(5)"
     },
     " als ein Tablet. Tablets sind ",
     {
      "blank": 4,
      "num": "(6)"
     },
     " als Laptops.\n\n",
     "● Das stimmt. Aber ich arbeite ",
     {
      "blank": 5,
      "num": "(7)"
     },
     " mit einem Laptop."
    ],
    "items": [
     {
      "ans": "praktischer"
     },
     {
      "ans": "besser"
     },
     {
      "ans": "größer"
     },
     {
      "ans": "mehr"
     },
     {
      "ans": "billiger"
     },
     {
      "ans": "lieber"
     }
    ],
    "solutionText": "KB 4c: 1. leichter (Beispiel) · 2. praktischer · 3. besser · 4. größer · 5. mehr · 6. billiger · 7. lieber."
   },
   {
    "id": "kb_5a",
    "source": "KB",
    "badge": "KB 5a",
    "title": "Was passt zusammen? Vergleiche mit als und wie",
    "grammarId": "vergleich",
    "images": [
     {
      "src": "assets/kap3/kb_5a_vergleiche.webp",
      "caption": "KB 5a · Uhr/Smartwatch · Handy/Smartphone · Tablet 499 € / E-Book 99 € · Fernseher/Laptop",
      "size": "lg"
     }
    ],
    "instruction": "Ordnen Sie die Satzanfänge 1–4 den passenden Enden A–D zu.",
    "type": "book-two-col",
    "options": [
     "A",
     "B",
     "C",
     "D"
    ],
    "rightCol": [
     {
      "k": "A",
      "txt": "wie ein Tablet."
     },
     {
      "k": "B",
      "txt": "als der Fernseher."
     },
     {
      "k": "C",
      "txt": "wie die Uhr."
     },
     {
      "k": "D",
      "txt": "als das Smartphone."
     }
    ],
    "items": [
     {
      "q": "1. Die Smartwatch ist so groß ...",
      "ans": "C"
     },
     {
      "q": "2. Das Handy ist älter ...",
      "ans": "D"
     },
     {
      "q": "3. Ein E-Book-Reader ist nicht so teuer ...",
      "ans": "A"
     },
     {
      "q": "4. Der Laptop ist kleiner ...",
      "ans": "B"
     }
    ],
    "solutionText": "KB 5a: 1C (so groß wie die Uhr) · 2D (älter als das Smartphone) · 3A (nicht so teuer wie ein Tablet) · 4B (kleiner als der Fernseher)."
   },
   {
    "id": "kb_5b",
    "source": "KB",
    "badge": "KB 5b",
    "title": "Vergleichen Sie die Sachen A–D",
    "grammarId": "vergleich",
    "images": [
     {
      "src": "assets/kap3/kb_5b_sachen.webp",
      "caption": "KB 5b · A Laptop/Tablet · B Smartwatch/Smartphone (169 €) · C Roman/E-Book · D Computerspiel (32 €) / VR-Brille (199 €)",
      "size": "lg"
     }
    ],
    "instruction": "Schreiben Sie zu jedem Bild A–D einen Vergleichssatz mit „als“ oder „(nicht/genau)so ... wie“.",
    "type": "writing",
    "promptText": "A: Der Laptop ist größer als das Tablet.\nB: ...\nC: ...\nD: ...",
    "solutionText": "KB 5b Lösungsvorschlag:\n• A: Der Laptop ist größer als das Tablet.\n• B: Die Smartwatch ist genauso teuer wie das Smartphone.\n• C: Das Buch ist dicker als das E-Book (oder: Das E-Book ist leichter als das Buch).\n• D: Das Computerspiel ist billiger als die VR-Brille."
   },
   {
    "id": "ub_4a",
    "source": "ÜB",
    "badge": "ÜB 4a",
    "title": "Medienwelt: Komparativ-Formen 2–12 notieren",
    "grammarId": "komparativ",
    "instruction": "Notieren Sie zu jedem Adjektiv (2–12) den richtigen Komparativ.",
    "exampleLine": "1. alt → älter",
    "type": "book-pair-2col",
    "items": [
     {
      "pre": "2. neu → ",
      "post": "",
      "ans": "neuer"
     },
     {
      "pre": "3. groß → ",
      "post": "",
      "ans": "größer"
     },
     {
      "pre": "4. klein → ",
      "post": "",
      "ans": "kleiner"
     },
     {
      "pre": "5. lang → ",
      "post": "",
      "ans": "länger"
     },
     {
      "pre": "6. kurz → ",
      "post": "",
      "ans": "kürzer"
     },
     {
      "pre": "7. leicht → ",
      "post": "",
      "ans": "leichter"
     },
     {
      "pre": "8. schwer → ",
      "post": "",
      "ans": "schwerer"
     },
     {
      "pre": "9. lustig → ",
      "post": "",
      "ans": "lustiger"
     },
     {
      "pre": "10. jung → ",
      "post": "",
      "ans": "jünger"
     },
     {
      "pre": "11. viel → ",
      "post": "",
      "ans": "mehr"
     },
     {
      "pre": "12. wenig → ",
      "post": "",
      "ans": "weniger"
     }
    ],
    "solutionText": "ÜB 4a: 2. neuer · 3. größer · 4. kleiner · 5. länger · 6. kürzer · 7. leichter · 8. schwerer · 9. lustiger · 10. jünger · 11. mehr · 12. weniger."
   },
   {
    "id": "ub_4b",
    "source": "ÜB",
    "badge": "ÜB 4b",
    "title": "Forum zum Thema „E-Books“: Komparativ ergänzen",
    "grammarId": "komparativ",
    "instruction": "Lesen Sie die Forumsbeiträge und ergänzen Sie die Adjektive in Klammern im Komparativ (1–8).",
    "type": "book-dialogue",
    "dialogueCols": [
     {
      "heading": "Forum: Geschenk zum Geburtstag — E-Book oder Buch?",
      "lines": [
       {
        "sp": "123",
        "parts": [
         "Hallo, mein Freund hat nächste Woche Geburtstag. Er hat jetzt einen E-Book-Reader und ich schenke ihm vielleicht ein E-Book. Was meint ihr: Ist das eine gute Idee? Oder soll ich ihm ein normales Buch kaufen?"
        ]
       },
       {
        "sp": "Rumpel",
        "parts": [
         "Super Idee! Schenk ihm ein E-Book. Auf dem E-Book-Reader kann er viele Bücher haben – das ist viel ",
         {
          "blank": 0,
          "num": "(1)"
         },
         " (praktisch)."
        ]
       },
       {
        "sp": "Lia",
        "parts": [
         "Ich weiß nicht. Ich finde ein Buch viel ",
         {
          "blank": 1,
          "num": "(2)"
         },
         " (schön), ich liebe Papier. Ein E-Book ist natürlich ",
         {
          "blank": 2,
          "num": "(3)"
         },
         " (modern), aber ich lese ",
         {
          "blank": 3,
          "num": "(4)"
         },
         " (gern) Bücher aus Papier. Und Bücher sind eigentlich nicht ",
         {
          "blank": 4,
          "num": "(5)"
         },
         " (teuer) als ein E-Book, der Preis ist fast gleich."
        ]
       },
       {
        "sp": "Rumpel",
        "parts": [
         "@Lia: Na ja, das stimmt so nicht. Das Gerät ist natürlich teuer, aber ein E-Book ist meistens ",
         {
          "blank": 5,
          "num": "(6)"
         },
         " (billig) als ein Buch. Und man bekommt sie viel ",
         {
          "blank": 6,
          "num": "(7)"
         },
         " (schnell), man kann sie sofort herunterladen."
        ]
       },
       {
        "sp": "Totter",
        "parts": [
         "E-Books sind viel ",
         {
          "blank": 7,
          "num": "(8)"
         },
         " (gut) als Bücher. Warum? Weil sie keinen Platz brauchen! Kauf ihm ein E-Book."
        ]
       }
      ]
     }
    ],
    "items": [
     {
      "ans": "praktischer"
     },
     {
      "ans": "schöner"
     },
     {
      "ans": "moderner"
     },
     {
      "ans": "lieber"
     },
     {
      "ans": "teurer"
     },
     {
      "ans": "billiger"
     },
     {
      "ans": "schneller"
     },
     {
      "ans": "besser"
     }
    ],
    "solutionText": "ÜB 4b: 1. praktischer · 2. schöner · 3. moderner · 4. lieber · 5. teurer · 6. billiger · 7. schneller · 8. besser."
   },
   {
    "id": "ub_5a",
    "source": "ÜB",
    "badge": "ÜB 5a",
    "title": "Gegenstände 1–12 mit als vergleichen",
    "grammarId": "vergleich",
    "images": [
     {
      "src": "assets/kap3/ub_5a_geraete.webp",
      "caption": "ÜB 5a · 1 Telefon · 2 VR-Brille · 3 Buch · 4 E-Book-Reader · 5 Smartwatch · 6 Uhr · 7 Computer · 8 Spielekonsole · 9 Fernseher · 10 Laptop · 11 Smartphone · 12 Tablet",
      "size": "lg"
     }
    ],
    "instruction": "Vergleichen Sie je zwei Gegenstände mit „als“ und schreiben Sie fünf eigene Sätze.",
    "type": "writing",
    "promptText": "1. Das Telefon ist älter als das Smartphone.\n2. Das Buch ist ...\n3. ...\n4. ...\n5. ...",
    "solutionText": "ÜB 5a Lösungsmuster:\n1. Das Telefon (1) ist älter als das Handy/Smartphone (11). / Das Smartphone ist moderner als das Telefon.\n2. Das Buch (3) ist schwerer als der E-Book-Reader (4).\n3. Der Bildschirm vom Laptop (10) ist größer als das Tablet (12).\n4. Die Uhr (6) ist schöner als die Smartwatch (5).\n5. Die VR-Brille (2) ist cooler als die Spielekonsole (8)."
   },
   {
    "id": "ub_5b",
    "source": "ÜB",
    "badge": "ÜB 5b",
    "title": "Vorlieben vergleichen (lieber, öfter, seltener + als)",
    "grammarId": "vergleich",
    "instruction": "Schreiben Sie zu den Wortpaaren 2–5 eigene Vergleichssätze mit „als“ (Komparativ von gern, oft, selten).",
    "type": "writing",
    "promptText": "1. (Beispiel) Ich kaufe lieber im Kaufhaus als online.\n2. Bücher / Zeitschriften lesen: ...\n3. unterwegs / zu Hause telefonieren: ...\n4. einen Film im Kino / zu Hause sehen: ...\n5. Fotos / Nachrichten schicken: ...",
    "solutionText": "ÜB 5b Lösungsmuster:\n2. Ich lese öfter Bücher als Zeitschriften.\n3. Ich telefoniere lieber zu Hause als unterwegs.\n4. Ich sehe seltener einen Film im Kino als zu Hause.\n5. Ich schicke weniger Fotos als Nachrichten."
   },
   {
    "id": "ub_5c",
    "source": "ÜB",
    "badge": "ÜB 5c",
    "title": "Laptop A & B: Vergleiche mit als oder wie",
    "grammarId": "vergleich",
    "images": [
     {
      "src": "assets/kap3/ub_5c_laptop_a.webp",
      "caption": "Laptop A: 349,- Euro · 2,1 kg",
      "size": "sm"
     },
     {
      "src": "assets/kap3/ub_5c_laptop_b.webp",
      "caption": "Laptop B: 349,- Euro · 1,5 kg",
      "size": "sm"
     }
    ],
    "instruction": "Vergleichen Sie Laptop A und Laptop B und ergänzen Sie „als“ oder „wie“.",
    "type": "cloze",
    "wordBank": [
     "als",
     "wie"
    ],
    "items": [
     {
      "pre": "1. Laptop A ist genauso teuer ",
      "post": " Laptop B.",
      "ans": "wie"
     },
     {
      "pre": "2. Laptop B ist nicht so schwer ",
      "post": " Laptop A.",
      "ans": "wie"
     },
     {
      "pre": "3. Laptop B ist leichter ",
      "post": " Laptop A.",
      "ans": "als"
     }
    ],
    "solutionText": "ÜB 5c: 1. wie · 2. wie · 3. als."
   },
   {
    "id": "ub_5d",
    "source": "ÜB",
    "badge": "ÜB 5d",
    "title": "Telefonieren oder Nachrichten schreiben? (als oder wie)",
    "grammarId": "vergleich",
    "images": [
     {
      "src": "assets/kap3/ub_5d_telefon.webp",
      "caption": "Telefonieren",
      "size": "sm"
     },
     {
      "src": "assets/kap3/ub_5d_sprachnachricht.webp",
      "caption": "Sprachnachrichten schicken",
      "size": "sm"
     }
    ],
    "instruction": "Lesen Sie beide Meinungen und ergänzen Sie „als“ oder „wie“ (1–4).",
    "type": "book-flow",
    "wordBank": [
     "als",
     "wie"
    ],
    "flowParts": [
     "Telefonieren mag ich viel lieber ",
     {
      "blank": 0,
      "num": "(1)"
     },
     " Nachrichten schreiben. Schreiben geht nicht so schnell ",
     {
      "blank": 1,
      "num": "(2)"
     },
     " ein Anruf.\n\n",
     "Ich finde Sprachnachrichten super. Man kann auch erst später reagieren – das ist also nicht so stressig ",
     {
      "blank": 2,
      "num": "(3)"
     },
     " telefonieren. Und es ist lustiger ",
     {
      "blank": 3,
      "num": "(4)"
     },
     " ein Telefonat, weil man Videos oder Fotos schicken kann."
    ],
    "items": [
     {
      "ans": "als"
     },
     {
      "ans": "wie"
     },
     {
      "ans": "wie"
     },
     {
      "ans": "als"
     }
    ],
    "solutionText": "ÜB 5d: 1. als · 2. wie · 3. wie · 4. als."
   },
   {
    "id": "ub_5e",
    "source": "ÜB",
    "badge": "ÜB 5e",
    "title": "Früher und heute vergleichen (vor zehn Jahren)",
    "grammarId": "vergleich",
    "instruction": "Schreiben Sie zu den Stichpunkten 2–6 Vergleiche zwischen früher und heute (drei Sätze mit „wie“ und drei mit Komparativ + „als“).",
    "type": "writing",
    "promptText": "1. (Beispiel) Früher habe ich nicht so viel online gelernt wie heute.\n2. draußen sein: ...\n3. Freunde besuchen: ...\n4. ins Kino gehen: ...\n5. Postkarten schreiben: ...\n6. Fotos machen: ...",
    "solutionText": "ÜB 5e Lösungsmuster:\n2. Heute bin ich genauso viel draußen wie früher.\n3. Heute besuche ich meine Freunde nicht öfter als früher.\n4. Früher bin ich lieber ins Kino gegangen als heute.\n5. Früher habe ich genauso wenige Postkarten geschrieben wie heute.\n6. Heute mache ich viel mehr Fotos als früher."
   }
  ]
 },
 {
  "id": "mod3",
  "short": "3. Vorlieben & Superlativ",
  "title": "Teil C · Das mache ich am liebsten: Superlativ & Interview (KB S. 29 · ÜB S. 106–107)",
  "sub": "Porträts Gloria & Lars, Superlativ-Formen, Zeit gewinnen & Fragen formulieren",
  "tasks": [
   {
    "id": "kb_6a",
    "source": "KB",
    "badge": "KB 6a",
    "title": "Porträts Gloria Rubens & Lars Brinkhoff: Fragen zuordnen",
    "grammarId": "superlativ",
    "instruction": "Lesen Sie beide Texte und ordnen Sie die Fragen 1–6 der passenden Person zu.",
    "stimulusHtml": "\n        <div class=\"two-col-ref\">\n          <div class=\"bk-clearfix\">\n            <img loading=\"lazy\" decoding=\"async\" class=\"bk-inline-portrait left zoomable-img\" src=\"assets/kap3/kb_6a_gloria.webp\" alt=\"Gloria Rubens\" />\n            <strong>Gloria Rubens, Informatik-Studentin:</strong> studiert seit 3 Jahren an der Uni · findet ihre Informatik-Professorin am interessantesten (nie langweilig) · Projekt: App für Studierende („Günstig leben“) – erst Umfrage, jetzt programmieren · will später mit zwei Freunden ein Start-Up gründen und Apps mit Tipps zum Helfen entwickeln (das findet sie am wichtigsten) · Freizeit: weniger online, am liebsten draußen in der Natur und Menschen treffen (am schönsten, bringt neue Ideen).\n          </div>\n          <div class=\"bk-clearfix\">\n            <img loading=\"lazy\" decoding=\"async\" class=\"bk-inline-portrait right zoomable-img\" src=\"assets/kap3/kb_6a_lars.webp\" alt=\"Lars Brinkhoff\" />\n            <strong>Lars Brinkhoff, Fotograf:</strong> wollte unbedingt Fotograf werden · Ausbildung zum Fotografen nach der Schule war viel spannender als Schule · am Anfang hat die Ausbildung nicht gefallen, weil er vieles noch nicht konnte · hat jetzt ein eigenes Studio und macht am liebsten Fotos von Tieren · braucht viel Vorbereitung und Zeit am Computer nach dem Shooting · möchte perfekte Fotos machen und Menschen glücklich machen – dann ist er selbst am glücklichsten.\n          </div>\n        </div>",
    "type": "book-matrix",
    "rowQuestions": true,
    "colLabels": [
     "Gloria Rubens",
     "Lars Brinkhoff"
    ],
    "rows": [
     {
      "label": "1. Wen findet er/sie am tollsten?",
      "ans": "Gloria Rubens"
     },
     {
      "label": "2. Was war am Anfang am schwierigsten?",
      "ans": "Lars Brinkhoff"
     },
     {
      "label": "3. Was gefällt ihm/ihr im Beruf am besten?",
      "ans": "Lars Brinkhoff"
     },
     {
      "label": "4. Was macht er/sie in der Freizeit am liebsten?",
      "ans": "Gloria Rubens"
     },
     {
      "label": "5. Was macht ihn/sie am glücklichsten?",
      "ans": "Lars Brinkhoff"
     },
     {
      "label": "6. Was ist ihm/ihr am wichtigsten?",
      "ans": "Gloria Rubens"
     }
    ],
    "items": [
     {
      "ans": "Gloria Rubens"
     },
     {
      "ans": "Lars Brinkhoff"
     },
     {
      "ans": "Lars Brinkhoff"
     },
     {
      "ans": "Gloria Rubens"
     },
     {
      "ans": "Lars Brinkhoff"
     },
     {
      "ans": "Gloria Rubens"
     }
    ],
    "solutionText": "KB 6a: Gloria Rubens: 1, 4, 6 · Lars Brinkhoff: 2, 3, 5."
   },
   {
    "id": "kb_6b",
    "source": "KB",
    "badge": "KB 6b",
    "title": "Antworten zu den Fragen aus 6a notieren",
    "grammarId": "superlativ",
    "instruction": "Notieren Sie die Antworten aus den beiden Porträts (6a) zu den Fragen 1–6.",
    "type": "writing",
    "promptText": "Gloria Rubens:\n1. (Beispiel) Informatik-Professorin\n4. ...\n6. ...\n\nLars Brinkhoff:\n2. ...\n3. ...\n5. ...",
    "solutionText": "KB 6b Schlüssel:\n• Gloria Rubens: 1. Informatik-Professorin · 4. In der Natur sein und Menschen treffen · 6. Menschen helfen.\n• Lars Brinkhoff: 2. Er konnte am Anfang vieles noch nicht · 3. Fotos von Tieren machen · 5. Menschen glücklich machen."
   },
   {
    "id": "kb_6c",
    "source": "KB",
    "badge": "KB 6c",
    "title": "Alle Superlative in 6a finden und notieren",
    "grammarId": "superlativ",
    "instruction": "Suchen Sie die sechs Superlativ-Formen aus den Fragen und Texten von 6a und ergänzen Sie die Grundform.",
    "type": "book-pair-2col",
    "items": [
     {
      "pre": "1. interessant → ",
      "post": "",
      "ans": "am interessantesten"
     },
     {
      "pre": "2. wichtig → ",
      "post": "",
      "ans": "am wichtigsten"
     },
     {
      "pre": "3. gern → ",
      "post": "",
      "ans": "am liebsten"
     },
     {
      "pre": "4. schön → ",
      "post": "",
      "ans": "am schönsten"
     },
     {
      "pre": "5. glücklich → ",
      "post": "",
      "ans": "am glücklichsten"
     },
     {
      "pre": "6. schwierig / gut (in Fragen) → ",
      "post": "",
      "ans": "am schwierigsten",
      "alt": [
       "am besten"
      ]
     }
    ],
    "solutionText": "KB 6c: In den Texten: am interessantesten, am wichtigsten, am liebsten, am schönsten, am glücklichsten · In den Fragen: am tollsten, am schwierigsten, am besten, am liebsten, am glücklichsten, am wichtigsten."
   },
   {
    "id": "kb_6d_e",
    "source": "KB",
    "badge": "KB 6d–e · 🎧 1.23",
    "title": "Interview machen & berichten (Zeit gewinnen beim Sprechen)",
    "audioId": "kb_1_23",
    "redemittelId": "zeit_gewinnen",
    "instruction": "Hören Sie „Gut gesagt: Beim Sprechen Zeit gewinnen“ (Track 1.23). Wählen Sie drei Fragen aus 6a, schreiben Sie ein kurzes Interview und berichten Sie in der 3. Person.",
    "type": "writing",
    "promptText": "Frage: Was gefällt dir im Beruf am besten?\nAntwort: Also, ähm ... warte mal ... am besten gefällt mir ...\n\nBericht: Eric ist im Beruf am liebsten ...",
    "solutionText": "KB 6d–e Beispiel:\n• Interview: „Was machst du in der Freizeit am liebsten?“ – „Ähm, wie sagt man gleich? Ich gehe am liebsten in die Natur.“\n• Bericht: „Eric ist im Beruf am liebsten mit Menschen zusammen. Er findet die Arbeit im Team am schönsten.“"
   },
   {
    "id": "kb_7",
    "source": "KB",
    "badge": "KB 7",
    "title": "Gruppen-Umfrage: Wer lernt am meisten? Wer singt am schönsten?",
    "grammarId": "superlativ",
    "instruction": "Beantworten Sie die sechs Superlativ-Fragen über sich oder Ihre Lerngruppe.",
    "stimulusHtml": "\n        <div class=\"note-box\">\n          1. Wer lernt am Wochenende am meisten? · 2. Wer macht am liebsten Grammatikaufgaben? · 3. Wer kommt immer am frühesten zum Kurs? · 4. Wer singt am schönsten? · 5. Wer tippt am schnellsten Nachrichten auf dem Handy? · 6. Wer wohnt am nächsten zur Sprachschule?\n        </div>",
    "type": "writing",
    "promptText": "In unserer Gruppe lernt ... am meisten. ... tippt am schnellsten Nachrichten.",
    "solutionText": "KB 7 Beispiel: In unserer Gruppe lernt Sara am Wochenende am meisten. Tom macht am liebsten Grammatikaufgaben und wohnt am nächsten zur Sprachschule."
   },
   {
    "id": "ub_6a",
    "source": "ÜB",
    "badge": "ÜB 6a",
    "title": "Informatik-Studium: Wörter im Text ergänzen",
    "instruction": "Lesen Sie die Sätze 1–7 und ergänzen Sie die passenden Wörter aus dem Wortkasten.",
    "type": "book-flow",
    "wordBank": [
     "gründen",
     "perfekt",
     "programmieren",
     "entwickeln",
     "Projekte",
     "spannender",
     "Vorbereitung"
    ],
    "flowParts": [
     "1. Mein Informatik-Studium gefällt mir, weil wir oft ",
     {
      "blank": 0,
      "num": "(1)"
     },
     " machen.\n",
     "2. Das ist ",
     {
      "blank": 1,
      "num": "(2)"
     },
     " als die Vorlesungen oder Seminare.\n",
     "3. So kann man zusammen mit anderen Ideen für Apps ",
     {
      "blank": 2,
      "num": "(3)"
     },
     " – das finde ich super.\n",
     "4. Natürlich starten wir nicht sofort. Die ",
     {
      "blank": 3,
      "num": "(4)"
     },
     " ist wichtig, dann klappt es danach auch gut.\n",
     "5. Am liebsten ",
     {
      "blank": 4,
      "num": "(5)"
     },
     " ich Spiele für Smartphones, das habe ich an der Uni gelernt.\n",
     "6. Später möchte ich gern eine Firma ",
     {
      "blank": 5,
      "num": "(6)"
     },
     " und so mein Geld verdienen.\n",
     "7. Meine Spiele sind nicht ",
     {
      "blank": 6,
      "num": "(7)"
     },
     ", aber die Leute spielen sie hoffentlich gern."
    ],
    "items": [
     {
      "ans": "Projekte"
     },
     {
      "ans": "spannender"
     },
     {
      "ans": "entwickeln"
     },
     {
      "ans": "Vorbereitung"
     },
     {
      "ans": "programmieren"
     },
     {
      "ans": "gründen"
     },
     {
      "ans": "perfekt"
     }
    ],
    "solutionText": "ÜB 6a: 1. Projekte · 2. spannender · 3. entwickeln · 4. Vorbereitung · 5. programmieren · 6. gründen · 7. perfekt."
   },
   {
    "id": "ub_6b",
    "source": "ÜB",
    "badge": "ÜB 6b",
    "title": "Komparativ und Superlativ ergänzen (1–10)",
    "grammarId": "superlativ",
    "instruction": "Ergänzen Sie bei 1–6 den passenden Komparativ aus dem Kasten + den Superlativ, und bei 7–10 beide Formen selbst.",
    "wordBank": [
     "billiger",
     "besser",
     "länger",
     "mehr",
     "wichtiger",
     "größer",
     "langsamer",
     "teurer",
     "lieber",
     "dunkler"
    ],
    "type": "book-flow",
    "flowParts": [
     "1. billig → ",
     {
      "blank": 0,
      "num": "Komp."
     },
     " · ",
     {
      "blank": 1,
      "num": "Sup."
     },
     "\n",
     "2. gut → ",
     {
      "blank": 2,
      "num": "Komp."
     },
     " · ",
     {
      "blank": 3,
      "num": "Sup."
     },
     "\n",
     "3. lang → ",
     {
      "blank": 4,
      "num": "Komp."
     },
     " · ",
     {
      "blank": 5,
      "num": "Sup."
     },
     "\n",
     "4. viel → ",
     {
      "blank": 6,
      "num": "Komp."
     },
     " · ",
     {
      "blank": 7,
      "num": "Sup."
     },
     "\n",
     "5. wichtig → ",
     {
      "blank": 8,
      "num": "Komp."
     },
     " · ",
     {
      "blank": 9,
      "num": "Sup."
     },
     "\n",
     "6. groß → ",
     {
      "blank": 10,
      "num": "Komp."
     },
     " · ",
     {
      "blank": 11,
      "num": "Sup."
     },
     "\n",
     "7. langsam → ",
     {
      "blank": 12,
      "num": "Komp."
     },
     " · ",
     {
      "blank": 13,
      "num": "Sup."
     },
     "\n",
     "8. teuer → ",
     {
      "blank": 14,
      "num": "Komp."
     },
     " · ",
     {
      "blank": 15,
      "num": "Sup."
     },
     "\n",
     "9. gern → ",
     {
      "blank": 16,
      "num": "Komp."
     },
     " · ",
     {
      "blank": 17,
      "num": "Sup."
     },
     "\n",
     "10. dunkel → ",
     {
      "blank": 18,
      "num": "Komp."
     },
     " · ",
     {
      "blank": 19,
      "num": "Sup."
     }
    ],
    "items": [
     {
      "ans": "billiger"
     },
     {
      "ans": "am billigsten"
     },
     {
      "ans": "besser"
     },
     {
      "ans": "am besten"
     },
     {
      "ans": "länger"
     },
     {
      "ans": "am längsten"
     },
     {
      "ans": "mehr"
     },
     {
      "ans": "am meisten"
     },
     {
      "ans": "wichtiger"
     },
     {
      "ans": "am wichtigsten"
     },
     {
      "ans": "größer"
     },
     {
      "ans": "am größten"
     },
     {
      "ans": "langsamer"
     },
     {
      "ans": "am langsamsten"
     },
     {
      "ans": "teurer"
     },
     {
      "ans": "am teuersten"
     },
     {
      "ans": "lieber"
     },
     {
      "ans": "am liebsten"
     },
     {
      "ans": "dunkler"
     },
     {
      "ans": "am dunkelsten"
     }
    ],
    "solutionText": "ÜB 6b: 1. billiger – am billigsten · 2. besser – am besten · 3. länger – am längsten · 4. mehr – am meisten · 5. wichtiger – am wichtigsten · 6. größer – am größten · 7. langsamer – am langsamsten · 8. teurer – am teuersten · 9. lieber – am liebsten · 10. dunkler – am dunkelsten."
   },
   {
    "id": "ub_6c",
    "source": "ÜB",
    "badge": "ÜB 6c",
    "title": "Zu jedem Bild einen Satz mit Superlativ schreiben",
    "grammarId": "superlativ",
    "images": [
     {
      "src": "assets/kap3/ub_6c_bilder.webp",
      "caption": "ÜB 6c · 1 schnell · 2 teuer (799 €) · 3 schwierig · 4 leicht (220 g)",
      "size": "lg"
     }
    ],
    "instruction": "Schreiben Sie zu jedem Bild 1–4 einen vollständigen Satz mit Superlativ (am ...sten / am ...esten).",
    "type": "cloze",
    "items": [
     {
      "pre": "1. (schnell): ",
      "post": "",
      "ans": "Der Mann war am schnellsten.",
      "alt": [
       "Der Mann ist am schnellsten.",
       "Der Mann war am schnellsten",
       "Der Mann ist am schnellsten"
      ]
     },
     {
      "pre": "2. (teuer): ",
      "post": "",
      "ans": "Das Handy war am teuersten.",
      "alt": [
       "Das Handy ist am teuersten.",
       "Das Smartphone war am teuersten.",
       "Das Smartphone ist am teuersten."
      ]
     },
     {
      "pre": "3. (schwierig): ",
      "post": "",
      "ans": "Die Hausaufgabe war am schwierigsten.",
      "alt": [
       "Die Mathe-Hausaufgabe war am schwierigsten.",
       "Die Hausaufgabe ist am schwierigsten.",
       "Die Mathe-Hausaufgabe ist am schwierigsten."
      ]
     },
     {
      "pre": "4. (leicht): ",
      "post": "",
      "ans": "Das Tablet ist am leichtesten.",
      "alt": [
       "Das Tablet war am leichtesten.",
       "Das Tablet ist am leichtesten"
      ]
     }
    ],
    "solutionText": "ÜB 6c: 1. Der Mann war am schnellsten. · 2. Das Handy war am teuersten. · 3. Die Hausaufgabe war am schwierigsten. · 4. Das Tablet ist am leichtesten."
   },
   {
    "id": "ub_7a",
    "source": "ÜB",
    "badge": "ÜB 7a",
    "title": "Fragen mit Superlativ formulieren (2–6)",
    "grammarId": "superlativ",
    "instruction": "Formulieren Sie wie im Beispiel Fragen mit „du“ (oder „Sie“) und dem Superlativ.",
    "exampleLine": "1. gut gefallen – welche Musik → Welche Musik gefällt dir/Ihnen am besten?",
    "type": "cloze",
    "items": [
     {
      "pre": "2. lustig sein – welcher Film → ",
      "post": "",
      "ans": "Welcher Film ist am lustigsten?",
      "alt": [
       "Welcher Film ist am lustigsten"
      ]
     },
     {
      "pre": "3. interessant finden – welches Buch → ",
      "post": "",
      "ans": "Welches Buch findest du am interessantesten?",
      "alt": [
       "Welches Buch finden Sie am interessantesten?",
       "Welches Buch findest du am interessantesten"
      ]
     },
     {
      "pre": "4. schön finden – welche Sprache → ",
      "post": "",
      "ans": "Welche Sprache findest du am schönsten?",
      "alt": [
       "Welche Sprache finden Sie am schönsten?",
       "Welche Sprache findest du am schönsten"
      ]
     },
     {
      "pre": "5. gut können – welchen Sport → ",
      "post": "",
      "ans": "Welchen Sport kannst du am besten?",
      "alt": [
       "Welchen Sport können Sie am besten?",
       "Welchen Sport kannst du am besten"
      ]
     },
     {
      "pre": "6. gern mögen – welche Schauspielerin → ",
      "post": "",
      "ans": "Welche Schauspielerin magst du am liebsten?",
      "alt": [
       "Welche Schauspielerin mögen Sie am liebsten?",
       "Welche Schauspielerin magst du am liebsten"
      ]
     }
    ],
    "solutionText": "ÜB 7a: 2. Welcher Film ist am lustigsten? · 3. Welches Buch findest du / finden Sie am interessantesten? · 4. Welche Sprache findest du / finden Sie am schönsten? · 5. Welchen Sport kannst du / können Sie am besten? · 6. Welche Schauspielerin magst du / mögen Sie am liebsten?"
   },
   {
    "id": "ub_7b",
    "source": "ÜB",
    "badge": "ÜB 7b",
    "title": "Fragen aus 7a beantworten (Interview)",
    "grammarId": "superlativ",
    "instruction": "Beantworten Sie die Fragen 1–6 aus Aufgabe 7a persönlich im Superlativ.",
    "type": "writing",
    "promptText": "1. Rockmusik gefällt mir am besten.\n2. ...\n3. ...",
    "solutionText": "ÜB 7b Beispiel: 1. Popmusik gefällt mir am besten. · 2. „Ziemlich beste Freunde“ ist am lustigsten. · 3. Ich finde Krimis am interessantesten."
   }
  ]
 },
 {
  "id": "mod4",
  "short": "4. Meinung & dass-Sätze",
  "title": "Teil D · Meine Meinung ist ... Nebensätze mit dass & b/w (KB S. 30–31 · ÜB S. 107–109)",
  "sub": "Kommentare zu Fotos, Nebensatz mit dass, Radioumfrage & Aussprache b oder w",
  "tasks": [
   {
    "id": "kb_8a",
    "source": "KB",
    "badge": "KB 8a · 🎧 1.24",
    "title": "Im Restaurant: Wo sind die Personen? Was ist das Problem?",
    "audioId": "kb_1_24",
    "instruction": "Hören Sie Track 1.24 und wählen Sie die passenden Antworten aus.",
    "type": "choice",
    "items": [
     {
      "q": "1. Wo sind die Personen?",
      "opts": [
       "in einem Restaurant",
       "im Kino",
       "auf einer Party"
      ],
      "ans": "in einem Restaurant"
     },
     {
      "q": "2. Was ist das Problem?",
      "opts": [
       "Der Mann will zuerst das Essen fotografieren und posten, die Frau hat Hunger und findet das nervig.",
       "Der Kellner hat das falsche Essen gebracht.",
       "Die Rechnung ist zu hoch."
      ],
      "ans": "Der Mann will zuerst das Essen fotografieren und posten, die Frau hat Hunger und findet das nervig."
     }
    ],
    "solutionText": "KB 8a: Die Personen sind in einem Restaurant. Der Mann (Konsti) möchte das Essen fotografieren und sein Foto posten, die Frau findet das nicht gut und will essen."
   },
   {
    "id": "kb_8b",
    "source": "KB",
    "badge": "KB 8b",
    "title": "Immer und überall: Wer findet das Posten von Fotos gut, wer nicht?",
    "redemittelId": "meinung",
    "instruction": "Lesen Sie die vier Kommentare („Immer und überall“, KB S. 30) und wählen Sie die Haltung jeder Person.",
    "stimulusHtml": "\n        <div class=\"two-col-ref\">\n          <div class=\"bk-clearfix\">\n            <img loading=\"lazy\" decoding=\"async\" class=\"bk-inline-portrait left zoomable-img\" src=\"assets/kap3/kb_8b_carla.webp\" alt=\"Carla Riemer\" />\n            <strong>Carla Riemer:</strong> Findet Handy praktisch, aber blöd, dass Leute jede Aktivität mitteilen. Es nervt, dass Leute Fotos immer an alle schicken – sie möchte lieber, dass eine Freundin anruft und alles erzählt.\n          </div>\n          <div class=\"bk-clearfix\">\n            <img loading=\"lazy\" decoding=\"async\" class=\"bk-inline-portrait right zoomable-img\" src=\"assets/kap3/kb_8b_konstantin.webp\" alt=\"Konstantin Bührer\" />\n            <strong>Konstantin Bührer:</strong> Findet es sehr gut, dass man immer Kontakt mit Freunden hat. Hat Konzertfotos gepostet, viele Likes bekommen. Mag es, dass er alles sofort mit Freunden teilen kann.\n          </div>\n          <div class=\"bk-clearfix\">\n            <img loading=\"lazy\" decoding=\"async\" class=\"bk-inline-portrait left zoomable-img\" src=\"assets/kap3/kb_8b_nadica.webp\" alt=\"Nadica Horvat\" />\n            <strong>Nadica Horvat:</strong> Findet es toll, dass man Freunde schnell informieren kann, aber das Handy muss nicht immer an sein und man soll nicht jede Party posten (Beispiel: Kollege meldete sich krank, postete Partyfoto → verlor Job).\n          </div>\n          <div class=\"bk-clearfix\">\n            <img loading=\"lazy\" decoding=\"async\" class=\"bk-inline-portrait right zoomable-img\" src=\"assets/kap3/kb_8b_ferdinand.webp\" alt=\"Ferdinand Weisensee\" />\n            <strong>Ferdinand Weisensee:</strong> Sieht es kritisch: Fotos/Videos posten (z. B. Oma sieht Enkel) ist okay, aber nicht gut, dass viele Fotos von Kindern posten ohne Erlaubnis; Leute sollen vorsichtiger sein.\n          </div>\n        </div>",
    "type": "choice",
    "items": [
     {
      "q": "Carla Riemer",
      "opts": [
       "findet es gut",
       "findet es okay, aber nicht immer",
       "findet es nicht gut"
      ],
      "ans": "findet es nicht gut"
     },
     {
      "q": "Konstantin Bührer",
      "opts": [
       "findet es gut",
       "findet es okay, aber nicht immer",
       "findet es nicht gut"
      ],
      "ans": "findet es gut"
     },
     {
      "q": "Nadica Horvat",
      "opts": [
       "findet es gut",
       "findet es gut / okay, aber nicht immer",
       "findet es nicht gut"
      ],
      "ans": "findet es gut / okay, aber nicht immer"
     },
     {
      "q": "Ferdinand Weisensee",
      "opts": [
       "findet es gut",
       "findet es okay, aber nicht immer (nicht bei Kinderfotos)",
       "findet es nicht gut"
      ],
      "ans": "findet es okay, aber nicht immer (nicht bei Kinderfotos)"
     }
    ],
    "solutionText": "KB 8b: Carla: nicht gut · Nadica: gut, aber nicht immer · Konstantin: gut · Ferdinand: okay, aber nicht immer (nicht bei Kinderfotos)."
   },
   {
    "id": "kb_8c",
    "source": "KB",
    "badge": "KB 8c",
    "title": "Fotos posten: Vor- und Nachteile aus 8b sammeln",
    "instruction": "Notieren Sie in Stichpunkten die Vorteile und Nachteile aus den Kommentaren in 8b.",
    "type": "writing",
    "promptText": "Vorteil:\n– sehr praktisch\n– ...\n\nNachteil:\n– jede Aktivität mitteilen\n– ...",
    "solutionText": "KB 8c Schlüssel:\n• Vorteile: sehr praktisch; Freunde/Bekannte schnell und einfach informieren; immer Kontakt mit Freunden; viele Likes bekommen; alles sofort mit Freunden teilen; Oma kann jeden Tag ein Foto vom Enkel sehen.\n• Nachteile: jede Aktivität mitteilen; es nervt, dass Leute Fotos an alle schicken; alles posten ist oft peinlich; Leute posten Fotos von Kindern/Freunden ohne Erlaubnis."
   },
   {
    "id": "kb_9a_b",
    "source": "KB",
    "badge": "KB 9a–b",
    "title": "Grammatik entdecken: Nebensatz mit dass ergänzen",
    "grammarId": "dass",
    "instruction": "Ergänzen Sie im Grammatik-Kasten die Konjunktion „dass“ sowie das Verb am Satzende (aus 8b).",
    "type": "book-flow",
    "wordBank": [
     "dass",
     "hat",
     "gepostet habe",
     "teilen kann",
     "anrufen"
    ],
    "flowParts": [
     "1. Ich finde es sehr gut, ",
     {
      "blank": 0,
      "num": ""
     },
     " man immer Kontakt mit Freunden ",
     {
      "blank": 1,
      "num": ""
     },
     ".\n",
     "2. Meinen Freunden hat gefallen, ",
     {
      "blank": 2,
      "num": ""
     },
     " ich gleich Fotos vom Konzert ",
     {
      "blank": 3,
      "num": ""
     },
     ".\n",
     "3. Ich mag es, ",
     {
      "blank": 4,
      "num": ""
     },
     " ich alles mit meinen Freunden ",
     {
      "blank": 5,
      "num": ""
     },
     ".\n",
     "4. Ich möchte, ",
     {
      "blank": 6,
      "num": ""
     },
     " sie mich ",
     {
      "blank": 7,
      "num": ""
     },
     "."
    ],
    "items": [
     {
      "ans": "dass"
     },
     {
      "ans": "hat"
     },
     {
      "ans": "dass"
     },
     {
      "ans": "gepostet habe"
     },
     {
      "ans": "dass"
     },
     {
      "ans": "teilen kann"
     },
     {
      "ans": "dass"
     },
     {
      "ans": "anrufen"
     }
    ],
    "solutionText": "KB 9b: 1. dass ... hat · 2. dass ... gepostet habe · 3. dass ... teilen kann · 4. dass ... anrufen (trennbares Verb im Nebensatz nicht getrennt!)."
   },
   {
    "id": "kb_9c",
    "source": "KB",
    "badge": "KB 9c",
    "title": "Wer sagt was in 8b? Sätze mit dass schreiben",
    "grammarId": "dass",
    "instruction": "Formulieren Sie zu den Aussagen 2–5 jeweils einen passenden Hauptsatz + „dass“-Nebensatz (Verb am Ende!).",
    "exampleLine": "1. Handys sind praktisch. → Carla Riemer sagt, dass Handys praktisch sind.",
    "type": "cloze",
    "items": [
     {
      "pre": "2. Ein Kollege hat durch Posten seinen Job verloren. → ",
      "post": "",
      "ans": "Nadica Horvat sagt, dass ein Kollege durch Posten seinen Job verloren hat.",
      "alt": [
       "Nadica Horvat erzählt, dass ein Kollege durch Posten seinen Job verloren hat."
      ]
     },
     {
      "pre": "3. Man kann sofort viele Likes bekommen. → ",
      "post": "",
      "ans": "Konstantin Bührer findet es gut, dass man sofort viele Likes bekommen kann.",
      "alt": [
       "Konstantin Bührer sagt, dass man sofort viele Likes bekommen kann.",
       "Konstantin Bührer findet, dass man sofort viele Likes bekommen kann."
      ]
     },
     {
      "pre": "4. Man soll keine Fotos von Kindern posten. → ",
      "post": "",
      "ans": "Ferdinand Weisensee ist der Meinung, dass man keine Fotos von Kindern posten soll.",
      "alt": [
       "Ferdinand Weisensee findet, dass man keine Fotos von Kindern posten soll.",
       "Ferdinand Weisensee denkt, dass man keine Fotos von Kindern posten soll."
      ]
     },
     {
      "pre": "5. Manche Leute schicken Fotos immer an alle. → ",
      "post": "",
      "ans": "Carla Riemer mag es nicht, dass manche Leute Fotos immer an alle schicken.",
      "alt": [
       "Carla Riemer findet es nicht gut, dass manche Leute Fotos immer an alle schicken."
      ]
     }
    ],
    "solutionText": "KB 9c Lösungsvorschlag:\n2. Nadica Horvat sagt, dass ein Kollege durch Posten seinen Job verloren hat.\n3. Konstantin Bührer findet es gut, dass man sofort viele Likes bekommen kann.\n4. Ferdinand Weisensee ist der Meinung, dass man keine Fotos von Kindern posten soll.\n5. Carla Riemer mag es nicht, dass manche Leute Fotos immer an alle schicken."
   },
   {
    "id": "kb_10",
    "source": "KB",
    "badge": "KB 10",
    "title": "Ihre Meinung zum Posten von Fotos",
    "redemittelId": "meinung",
    "grammarId": "dass",
    "instruction": "Welche Vor- und Nachteile sehen Sie beim Posten von Fotos? Schreiben Sie Ihre Meinung mit „dass“-Sätzen.",
    "type": "writing",
    "promptText": "Ich finde, dass das Posten praktisch ist. Man kann ...\nAber ich mag es nicht, dass ...",
    "solutionText": "KB 10 Beispiel: Ich finde, dass man Freunde mit Fotos schnell informieren kann. Aber ich finde es nicht gut, dass manche Leute zu viel Privates zeigen."
   },
   {
    "id": "kb_11a",
    "source": "KB",
    "badge": "KB 11a · 🎧 1.25",
    "title": "Aussprache b oder w: Welche Web-Adresse hören Sie?",
    "audioId": "kb_1_25",
    "instruction": "Hören Sie Track 1.25 und wählen Sie bei 2–8 die gehörte Web-Adresse aus.",
    "exampleLine": "1. balder.de (Beispiel)",
    "type": "choice",
    "items": [
     {
      "q": "2.",
      "opts": [
       "beiser.at",
       "weiser.at"
      ],
      "ans": "beiser.at"
     },
     {
      "q": "3.",
      "opts": [
       "benger.ch",
       "wenger.ch"
      ],
      "ans": "wenger.ch"
     },
     {
      "q": "4.",
      "opts": [
       "billner.ch",
       "willner.ch"
      ],
      "ans": "willner.ch"
     },
     {
      "q": "5.",
      "opts": [
       "balter.at",
       "walter.at"
      ],
      "ans": "walter.at"
     },
     {
      "q": "6.",
      "opts": [
       "bachmann.de",
       "wachmann.de"
      ],
      "ans": "bachmann.de"
     },
     {
      "q": "7.",
      "opts": [
       "busch.de",
       "wusch.de"
      ],
      "ans": "busch.de"
     },
     {
      "q": "8.",
      "opts": [
       "bock.at",
       "wock.at"
      ],
      "ans": "wock.at"
     }
    ],
    "solutionText": "KB 11a: 1. balder.de · 2. beiser.at · 3. wenger.ch · 4. willner.ch · 5. walter.at · 6. bachmann.de · 7. busch.de · 8. wock.at."
   },
   {
    "id": "kb_11b_c",
    "source": "KB",
    "badge": "KB 11b–c · 🎧 1.26",
    "title": "Aussprache-Training b und w: Sätze lesen & Stille Post",
    "audioId": "kb_1_26",
    "instruction": "Lesen Sie die Sätze 1–6 laut, hören Sie Track 1.26 zur Kontrolle und sammeln Sie eigene Wörter mit B oder W am Anfang (für Stille Post).",
    "stimulusHtml": "\n        <div class=\"note-box\">\n          1. Wann willst du das Buch bezahlen? · 2. Wahrscheinlich will er wieder ein E-Book. · 3. Warum willst du den Blogbeitrag nicht lesen? · 4. Wer braucht wie oft sein Handy? · 5. Wo bist du am Wochenende? · 6. Warum hat Ben die Nachricht nicht beantwortet?\n        </div>",
    "type": "writing",
    "promptText": "Meine Wörter mit B: Buch, bezahlen, ...\nMeine Wörter mit W: Wann, Woche, ...",
    "solutionText": "KB 11b–c Tipp: Bei b schließen sich beide Lippen kurz (wie Ball), bei w berühren die oberen Zähne leicht die Unterlippe (wie Wasser)."
   },
   {
    "id": "ub_8a",
    "source": "ÜB",
    "badge": "ÜB 8a",
    "title": "Meine ersten Wochen in Spanien! Kommentare den Fotos A–D zuordnen",
    "images": [
     {
      "src": "assets/kap3/ub_8a_spanien.webp",
      "caption": "ÜB 8a · Isas Spanien-Fotos A–D",
      "size": "md"
     }
    ],
    "instruction": "Welcher Kommentar (2–8) passt zu welchem Foto (A–D)? Ordnen Sie zu.",
    "exampleLine": "1. Was ist das hinter dir? Die Universität? → B",
    "type": "book-two-col",
    "options": [
     "A",
     "B",
     "C",
     "D"
    ],
    "rightCol": [
     {
      "k": "A",
      "txt": "Foto A (Selfie zu zweit mit Sonnenbrillen)"
     },
     {
      "k": "B",
      "txt": "Foto B (Selfie allein vor Platz mit Statue)"
     },
     {
      "k": "C",
      "txt": "Foto C (mit Stadtplan & Rucksack)"
     },
     {
      "k": "D",
      "txt": "Foto D (im Park liegend mit Buch)"
     }
    ],
    "items": [
     {
      "q": "2. Du hast also nicht nur Freizeit – da bin ich aber froh!",
      "ans": "D"
     },
     {
      "q": "3. Gefällt es dir in Spanien? Der Platz sieht schön aus!",
      "ans": "B"
     },
     {
      "q": "4. Alles nicht so einfach in der neuen Stadt, oder?",
      "ans": "C"
     },
     {
      "q": "5. Du hast also schon Freunde gefunden! Sprichst du schon besser Spanisch?",
      "ans": "A"
     },
     {
      "q": "6. Warum suchst du nicht auf deinem Handy? Das ist doch einfacher ...",
      "ans": "C"
     },
     {
      "q": "7. Musst du viel lernen oder was machst du da?",
      "ans": "D"
     },
     {
      "q": "8. Wo hast du den Hut gekauft? Der steht ihm auch gut.",
      "ans": "A"
     }
    ],
    "solutionText": "ÜB 8a: 1B · 2D · 3B · 4C · 5A · 6C · 7D · 8A."
   },
   {
    "id": "ub_8b",
    "source": "ÜB",
    "badge": "ÜB 8b",
    "title": "Eigene Kommentare zu den Fotos A–D schreiben",
    "instruction": "Schreiben Sie zu zwei oder allen vier Fotos aus 8a eigene freundliche Kommentare.",
    "type": "writing",
    "promptText": "Zu Foto A: Tolles Selfie! Ihr seht sehr glücklich aus!\nZu Foto C: ...",
    "solutionText": "ÜB 8b Beispiel: Zu Foto B: Schöner Hut! · Zu Foto D: Viel Erfolg beim Lernen im Park!"
   },
   {
    "id": "ub_9a",
    "source": "ÜB",
    "badge": "ÜB 9a",
    "title": "Nebensätze verbinden (weil & dass)",
    "grammarId": "dass",
    "instruction": "Ordnen Sie den Hauptsätzen 1–5 die passenden Nebensätze A–E zu.",
    "type": "book-two-col",
    "options": [
     "A",
     "B",
     "C",
     "D",
     "E"
    ],
    "rightCol": [
     {
      "k": "A",
      "txt": "weil er sie nicht gut genug findet."
     },
     {
      "k": "B",
      "txt": "dass die Fotos von ihren Freunden oft lustig sind."
     },
     {
      "k": "C",
      "txt": "weil die Fotos dann besser aussehen."
     },
     {
      "k": "D",
      "txt": "dass meine Freunde so viel posten."
     },
     {
      "k": "E",
      "txt": "weil sie ihren Freunden Fotos schicken wollen."
     }
    ],
    "items": [
     {
      "q": "1. Fotos machen ist für viele wichtig,",
      "ans": "E"
     },
     {
      "q": "2. Ich mag es nicht,",
      "ans": "D"
     },
     {
      "q": "3. Mein Bruder postet nicht gern Fotos,",
      "ans": "A"
     },
     {
      "q": "4. Johanna findet Foto-Apps sehr gut,",
      "ans": "C"
     },
     {
      "q": "5. Johanna denkt,",
      "ans": "B"
     }
    ],
    "solutionText": "ÜB 9a: 1E · 2D · 3A · 4C · 5B."
   },
   {
    "id": "ub_9b",
    "source": "ÜB",
    "badge": "ÜB 9b · 🎧 1.19",
    "title": "Radioumfrage „Immer online“: Stichpunkte zuordnen",
    "audioId": "ub_1_19",
    "images": [
     {
      "src": "assets/kap3/ub_9b_personen.webp",
      "caption": "ÜB 9b · Susanna Kolar · Laurenz Schiweck · Kostas Petridis · Mia Feldmann",
      "size": "lg"
     }
    ],
    "instruction": "Hören Sie Track ÜB 1.19 und ordnen Sie die Stichpunkte 1–8 den vier Personen zu.",
    "type": "book-matrix",
    "rowQuestions": true,
    "colLabels": [
     "Susanna Kolar",
     "Laurenz Schiweck",
     "Kostas Petridis",
     "Mia Feldmann"
    ],
    "rows": [
     {
      "label": "1. schlecht für Kinder",
      "ans": "Kostas Petridis"
     },
     {
      "label": "2. Kontakt zu Freunden in anderen Ländern",
      "ans": "Mia Feldmann"
     },
     {
      "label": "3. nützlich für die Arbeit",
      "ans": "Laurenz Schiweck"
     },
     {
      "label": "4. zu viel Zeit kosten",
      "ans": "Susanna Kolar"
     },
     {
      "label": "5. weniger Kontakt mit anderen",
      "ans": "Kostas Petridis"
     },
     {
      "label": "6. Gespräch mit Kollegen und Kunden wichtig",
      "ans": "Laurenz Schiweck"
     },
     {
      "label": "7. andere Sachen wichtiger",
      "ans": "Susanna Kolar"
     },
     {
      "label": "8. nie langweilig",
      "ans": "Mia Feldmann"
     }
    ],
    "items": [
     {
      "ans": "Kostas Petridis"
     },
     {
      "ans": "Mia Feldmann"
     },
     {
      "ans": "Laurenz Schiweck"
     },
     {
      "ans": "Susanna Kolar"
     },
     {
      "ans": "Kostas Petridis"
     },
     {
      "ans": "Laurenz Schiweck"
     },
     {
      "ans": "Susanna Kolar"
     },
     {
      "ans": "Mia Feldmann"
     }
    ],
    "solutionText": "ÜB 9b: Susanna Kolar: 4, 7 · Laurenz Schiweck: 3, 6 · Kostas Petridis: 1, 5 · Mia Feldmann: 2, 8."
   },
   {
    "id": "ub_9c",
    "source": "ÜB",
    "badge": "ÜB 9c",
    "title": "Meinungen aus 9b in ganzen Sätzen mit dass formulieren",
    "grammarId": "dass",
    "instruction": "Formulieren Sie die Aussagen der vier Personen aus 9b als vollständige Nebensätze mit „dass“.",
    "exampleLine": "1. Susanna Kolar sagt, dass das Internet viel Zeit kostet.",
    "type": "cloze",
    "items": [
     {
      "pre": "1b. Sie findet, dass ",
      "post": ".",
      "ans": "andere Sachen wichtiger sind"
     },
     {
      "pre": "2a. Laurenz Schiweck meint, dass ",
      "post": ".",
      "ans": "das Internet nützlich für die Arbeit ist",
      "alt": [
       "das Internet für die Arbeit nützlich ist"
      ]
     },
     {
      "pre": "2b. Er findet aber, dass ",
      "post": ".",
      "ans": "das Gespräch mit Kollegen und Kunden wichtig ist"
     },
     {
      "pre": "3a. Kostas Petridis findet, dass ",
      "post": ".",
      "ans": "das Internet schlecht für Kinder ist",
      "alt": [
       "das Internet für Kinder schlecht ist"
      ]
     },
     {
      "pre": "3b. Er sagt, dass ",
      "post": ".",
      "ans": "man dann weniger Kontakt mit anderen hat"
     },
     {
      "pre": "4a. Mia Feldmann sagt, dass ",
      "post": ".",
      "ans": "sie so Kontakt zu Freunden in anderen Ländern haben kann",
      "alt": [
       "sie durch das Internet mehr Kontakt zu Freunden im Ausland hat"
      ]
     },
     {
      "pre": "4b. Sie meint, dass ",
      "post": ".",
      "ans": "ihr nie langweilig ist"
     }
    ],
    "solutionText": "ÜB 9c: 1. ... dass andere Sachen wichtiger sind. · 2. ... dass das Internet nützlich für die Arbeit ist. Er findet aber, dass das Gespräch mit Kollegen und Kunden wichtig ist. · 3. ... dass das Internet schlecht für Kinder ist. Er sagt, dass man dann weniger Kontakt mit anderen hat. · 4. ... dass sie so Kontakt zu Freunden in anderen Ländern haben kann. Sie meint, dass ihr nie langweilig ist."
   },
   {
    "id": "ub_9d",
    "source": "ÜB",
    "badge": "ÜB 9d",
    "title": "Ihre eigene Meinung zur Umfrage in 9b",
    "redemittelId": "meinung",
    "grammarId": "dass",
    "instruction": "Schreiben Sie Ihre eigene Meinung zum Thema „Immer online – gut oder schlecht?“ (mit „dass“-Sätzen).",
    "type": "writing",
    "promptText": "Ich finde, dass das Internet sehr nützlich ist, aber ...",
    "solutionText": "ÜB 9d Beispiel: Ich finde, dass man mit dem Internet gut Kontakt zu Freunden halten kann. Aber ich meine auch, dass man in der Freizeit öfter offline sein sollte."
   },
   {
    "id": "ub_10a",
    "source": "ÜB",
    "badge": "ÜB 10a",
    "title": "Carmen und Marco: Sätze mit dass schreiben",
    "grammarId": "dass",
    "instruction": "Bilden Sie aus den Wortgruppen 1–4 richtige „dass“-Nebensätze (konjugiertes Verb am Ende!).",
    "type": "cloze",
    "items": [
     {
      "pre": "1. ihr Smartphone / mitnehmen / sie / immer → Carmen sagt, dass ",
      "post": ".",
      "ans": "sie ihr Smartphone immer mitnimmt",
      "alt": [
       "sie immer ihr Smartphone mitnimmt"
      ]
     },
     {
      "pre": "2. Fotos zum Posten / lange auswählen / sie → Sie sagt auch, dass ",
      "post": ".",
      "ans": "sie Fotos zum Posten lange auswählt",
      "alt": [
       "sie lange Fotos zum Posten auswählt"
      ]
     },
     {
      "pre": "3. Carmen / im Urlaub / zu viele Fotos / hochladen → Marco sagt, dass ",
      "post": ".",
      "ans": "Carmen im Urlaub zu viele Fotos hochlädt"
     },
     {
      "pre": "4. am Wochenende / sein Smartphone / nur kurz anmachen / er → Er sagt auch, dass ",
      "post": ".",
      "ans": "er sein Smartphone am Wochenende nur kurz anmacht",
      "alt": [
       "er am Wochenende sein Smartphone nur kurz anmacht"
      ]
     }
    ],
    "solutionText": "ÜB 10a: 1. Carmen sagt, dass sie ihr Smartphone immer mitnimmt. · 2. Sie sagt auch, dass sie Fotos zum Posten lange auswählt. · 3. Marco sagt, dass Carmen im Urlaub zu viele Fotos hochlädt. · 4. Er sagt auch, dass er sein Smartphone am Wochenende nur kurz anmacht."
   },
   {
    "id": "ub_10b",
    "source": "ÜB",
    "badge": "ÜB 10b",
    "title": "Sechs Sätze mit dass kombinieren",
    "grammarId": "dass",
    "redemittelId": "meinung",
    "instruction": "Kombinieren Sie die Ausdrücke links mit den Aussagen rechts zu sechs Sätzen mit „dass“.",
    "stimulusHtml": "\n        <div class=\"two-col-ref\">\n          <div><strong>Links:</strong> gut finden · sicher sein · glauben · (nicht) hoffen · denken · glücklich sein · (nicht) interessant finden · meinen</div>\n          <div><strong>Rechts:</strong> das Internet ist kostenlos · man kann überall online sein · man muss noch andere Hobbys haben · man kann mit Freunden im Ausland kostenlos sprechen · das Einkaufen ist billiger im Netz · viele Menschen sind auch ohne Internet glücklich</div>\n        </div>",
    "type": "writing",
    "promptText": "1. (Beispiel) Meine Schwester findet gut, dass man mit Freunden im Ausland kostenlos sprechen kann.\n2. Ich finde interessant, dass ...\n3. ...",
    "solutionText": "ÜB 10b Lösungsmuster:\n1. Ich finde interessant, dass das Internet an manchen Orten kostenlos ist.\n2. Mein Freund hofft, dass man überall online sein kann.\n3. Ich denke, dass Einkaufen im Netz billiger ist.\n4. Wir sind glücklich, dass wir noch andere Hobbys haben.\n5. Ich meine, dass viele Menschen auch ohne Internet glücklich sind.\n6. Du findest nicht, dass das Einkaufen im Netz billiger ist."
   },
   {
    "id": "ub_11a",
    "source": "ÜB",
    "badge": "ÜB 11a · 🎧 1.20",
    "title": "Aussprache b oder w: Namen richtig schreiben",
    "audioId": "ub_1_20",
    "instruction": "Hören Sie Track ÜB 1.20 und ergänzen Sie den richtigen Anfangsbuchstaben (B oder W).",
    "type": "book-pair-2col",
    "items": [
     {
      "pre": "1. Herr ",
      "post": "olling",
      "ans": "B",
      "alt": [
       "Bolling"
      ]
     },
     {
      "pre": "2. Thomas ",
      "post": "eiß",
      "ans": "W",
      "alt": [
       "Weiß"
      ]
     },
     {
      "pre": "3. Sandra ",
      "post": "auer",
      "ans": "B",
      "alt": [
       "Bauer"
      ]
     },
     {
      "pre": "4. Christiane ",
      "post": "eber",
      "ans": "W",
      "alt": [
       "Weber"
      ]
     },
     {
      "pre": "5. Frau ",
      "post": "ersch",
      "ans": "W",
      "alt": [
       "Wersch"
      ]
     }
    ],
    "solutionText": "ÜB 11a: 1. Herr Bolling · 2. Thomas Weiß · 3. Sandra Bauer · 4. Christiane Weber · 5. Frau Wersch."
   },
   {
    "id": "ub_11b",
    "source": "ÜB",
    "badge": "ÜB 11b",
    "title": "Wortliste B oder W für Stille Post",
    "sideImg": {
     "src": "assets/kap3/ub_11b_wecker.webp",
     "caption": "ÜB 11b · Wecker → W"
    },
    "instruction": "Notieren Sie zehn Wörter mit b oder w am Wortanfang aus der Wortliste (z. B. Bildschirm, Webseite, wenig, Witz, blöd, bloggen).",
    "type": "writing",
    "promptText": "5 Wörter mit B: ...\n5 Wörter mit W: ...",
    "solutionText": "ÜB 11b Beispiel: B: Bildschirm, Blogbeitrag, bloggen, blöd, bleiben · W: Webseite, weiterleiten, Witz, weinen, wenig."
   }
  ]
 },
 {
  "id": "mod5",
  "short": "5. Kino, WG & Check",
  "title": "Teil E · Kino! Kino!, Netzwerk-WG (Szenen 6–8), Rückblick & LWS (KB S. 32–34 · ÜB S. 109–113)",
  "sub": "Filmbeschreibungen, Nora Tschirner, Video-Szenen 6–8, Rückblick R1–R3 & Lernwortschatz",
  "tasks": [
   {
    "id": "kb_12a",
    "source": "KB",
    "badge": "KB 12a",
    "title": "Über Filme sprechen (Fragen 1–6)",
    "redemittelId": "filme",
    "instruction": "Beantworten Sie die sechs Fragen rund um Ihre Filmgewohnheiten.",
    "stimulusHtml": "\n        <div class=\"note-box\">\n          1. Wie oft sehen Sie Filme? · 2. Welche Filme (Komödien, Thriller, Liebesfilme, Krimis, Fantasy-Filme, Actionfilme ...) sehen Sie gern? · 3. Wo sehen Sie Filme (Fernsehen, Kino, Internet)? · 4. Was ist Ihr Lieblingsfilm? · 5. Wer sind Ihre Lieblingsschauspieler/innen? · 6. Bei welchem Film haben Sie viel gelacht oder geweint?\n        </div>",
    "type": "writing",
    "promptText": "Ich sehe oft/manchmal Filme im ... Am liebsten sehe ich ...",
    "solutionText": "KB 12a Beispiel: Ich sehe zweimal im Monat Filme, meistens zu Hause im Internet oder im Kino. Am liebsten sehe ich Komödien und Thriller."
   },
   {
    "id": "kb_12b",
    "source": "KB",
    "badge": "KB 12b",
    "title": "Filmbeschreibungen lesen und Überschriften zuordnen",
    "images": [
     {
      "src": "assets/kap3/kb_12b_club.webp",
      "caption": "Film A · Club der roten Bänder",
      "size": "sm"
     },
     {
      "src": "assets/kap3/kb_12b_rueckenwind.webp",
      "caption": "Film B · Rückenwind von vorn",
      "size": "sm"
     },
     {
      "src": "assets/kap3/kb_12b_junge.webp",
      "caption": "Film C · Der Junge muss an die frische Luft",
      "size": "sm"
     }
    ],
    "stimulusHtml": "\n        <div class=\"two-col-ref\">\n          <div><strong>A · Club der roten Bänder:</strong> Sechs Jugendliche im Krankenhaus mit unterschiedlichen Leben und Sorgen werden trotz Krankheit/Unfall plötzlich Freunde.</div>\n          <div><strong>B · Rückenwind von vorn:</strong> Lehrerin Charlie lebt mit Marco in Berlin; sie findet ihr Leben langweilig, ihre Oma wird krank – plötzlich reist sie nach Tschechien.</div>\n          <div><strong>C · Der Junge muss an die frische Luft:</strong> Kindheit des deutschen Entertainers Hape (Hans-Peter) Kerkeling; schon mit 9 Jahren viel Talent, doch seine Mutter ist schwer krank und stirbt früh.</div>\n        </div>",
    "instruction": "Ordnen Sie den drei Filmbeschreibungen A–C die passenden Überschriften zu.",
    "type": "matching",
    "options": [
     "Freunde fürs Leben",
     "Ist das Leben langweilig?",
     "Eine Autobiografie zum Lachen und zum Weinen"
    ],
    "items": [
     {
      "q": "Film A (Club der roten Bänder):",
      "ans": "Freunde fürs Leben"
     },
     {
      "q": "Film B (Rückenwind von vorn):",
      "ans": "Ist das Leben langweilig?"
     },
     {
      "q": "Film C (Der Junge muss an die frische Luft):",
      "ans": "Eine Autobiografie zum Lachen und zum Weinen"
     }
    ],
    "solutionText": "KB 12b: A = Freunde fürs Leben · B = Ist das Leben langweilig? · C = Eine Autobiografie zum Lachen und zum Weinen."
   },
   {
    "id": "kb_12c_d",
    "source": "KB",
    "badge": "KB 12c–d",
    "title": "Eigene Kurzbeschreibung zu einem Film aus 12b schreiben",
    "redemittelId": "filme",
    "wordBank": [
     "die Lehrerin",
     "das Kind",
     "der Club",
     "die Familie",
     "die Krankheit",
     "die Reise",
     "der Unfall",
     "in Berlin",
     "die Kindheit",
     "die Träume",
     "die Mutter",
     "die Freundschaft",
     "der Humor",
     "tot"
    ],
    "instruction": "Wählen Sie einen Film aus 12b und schreiben Sie mit den Redemitteln eine eigene Kurzbeschreibung (12c). Welchen Film möchten Sie sehen (12d)?",
    "type": "writing",
    "promptText": "Der Film heißt ...\nDie Geschichte spielt in ...\nEs geht um ...\nIch möchte gern ... sehen, weil ...",
    "solutionText": "KB 12c–d Beispiel: Der Film heißt „Club der roten Bänder“. Die Hauptpersonen sind sechs Jugendliche. Es geht um Freundschaft im Krankenhaus nach einer Krankheit oder einem Unfall."
   },
   {
    "id": "kb_13a",
    "source": "KB",
    "badge": "KB 13a · 🎧 1.27",
    "title": "Nach dem Kinobesuch: Welchen Film haben sie gesehen?",
    "audioId": "kb_1_27",
    "instruction": "Hören Sie Track 1.27 und wählen Sie den richtigen Film und was beiden gefallen hat.",
    "type": "choice",
    "items": [
     {
      "q": "1. Welchen Film aus 12b haben die Personen gesehen?",
      "opts": [
       "Club der roten Bänder",
       "Rückenwind von vorn",
       "Der Junge muss an die frische Luft"
      ],
      "ans": "Der Junge muss an die frische Luft"
     },
     {
      "q": "2. Was hat beiden besonders gut gefallen?",
      "opts": [
       "die Schauspieler",
       "die Filmmusik",
       "das Ende"
      ],
      "ans": "die Schauspieler"
     }
    ],
    "solutionText": "KB 13a: Sie haben „Der Junge muss an die frische Luft“ gesehen. Beide fanden die Schauspieler sehr gut."
   },
   {
    "id": "kb_13b",
    "source": "KB",
    "badge": "KB 13b",
    "title": "Filmkommentare: Positiv oder negativ?",
    "redemittelId": "filme",
    "instruction": "Kreuzen Sie an, welche Formulierungen 1–11 positiv (☺) und welche negativ (☹) sind.",
    "type": "book-matrix",
    "rowQuestions": true,
    "colLabels": [
     "positiv ☺",
     "negativ ☹"
    ],
    "rows": [
     {
      "label": "1. Ich finde, die Schauspieler waren super.",
      "ans": "positiv ☺"
     },
     {
      "label": "2. ... hat wirklich toll gespielt.",
      "ans": "positiv ☺"
     },
     {
      "label": "3. Der Film ist ein bisschen langweilig.",
      "ans": "negativ ☹"
     },
     {
      "label": "4. Die Geschichte war sehr interessant.",
      "ans": "positiv ☺"
     },
     {
      "label": "5. Der Film war sehr lustig.",
      "ans": "positiv ☺"
     },
     {
      "label": "6. Das Ende hat mir nicht so gut gefallen.",
      "ans": "negativ ☹"
     },
     {
      "label": "7. Die Handlung ist nicht logisch.",
      "ans": "negativ ☹"
     },
     {
      "label": "8. Die Filmmusik war sehr gut.",
      "ans": "positiv ☺"
     },
     {
      "label": "9. Der Film hat mir überhaupt nicht gefallen.",
      "ans": "negativ ☹"
     },
     {
      "label": "10. Ich finde, dass der Film sehr lang war.",
      "ans": "negativ ☹"
     },
     {
      "label": "11. Sehr spannend!",
      "ans": "positiv ☺"
     }
    ],
    "items": [
     {
      "ans": "positiv ☺"
     },
     {
      "ans": "positiv ☺"
     },
     {
      "ans": "negativ ☹"
     },
     {
      "ans": "positiv ☺"
     },
     {
      "ans": "positiv ☺"
     },
     {
      "ans": "negativ ☹"
     },
     {
      "ans": "negativ ☹"
     },
     {
      "ans": "positiv ☺"
     },
     {
      "ans": "negativ ☹"
     },
     {
      "ans": "negativ ☹"
     },
     {
      "ans": "positiv ☺"
     }
    ],
    "solutionText": "KB 13b: positiv: 1, 2, 4, 5, 8, 11 · negativ: 3, 6, 7, 9, 10."
   },
   {
    "id": "kb_13c_f",
    "source": "KB",
    "badge": "KB 13c–f",
    "title": "Einen gesehenen Film beschreiben & kommentieren („Amelie rennt“)",
    "sideImg": {
     "src": "assets/kap3/kb_13c_amelie.webp",
     "caption": "KB 13c · Filmplakat „Amelie rennt“"
    },
    "redemittelId": "filme",
    "instruction": "Beschreiben und kommentieren Sie einen Film, den Sie zuletzt gesehen haben (wie im Beispiel „Amelie rennt“), und notieren Sie optional aktuelle Top-Filme.",
    "type": "writing",
    "promptText": "Der Film heißt ...\nEr erzählt die Geschichte von ...\nIch finde den Film super/nicht so gut, denn ...",
    "solutionText": "KB 13c Beispiel (aus dem Buch): Der Film heißt „Amelie rennt“. Er erzählt die Geschichte von ... Ich finde den Film super, denn ich habe viel gelacht. Die Schauspieler waren einfach toll. Und die Bilder von der Landschaft haben mir sehr gut gefallen."
   },
   {
    "id": "kb_14a",
    "source": "KB",
    "badge": "KB 14a · 🎬 Szene 6",
    "title": "Netzwerk-WG Szene 6: Habt ihr Zeit?",
    "videoId": "vid_6",
    "images": [
     {
      "src": "assets/kap3/kb_14a_wg.webp",
      "caption": "KB 14a · Max, Bea, Luca und Anna in der WG",
      "size": "lg"
     }
    ],
    "wordBank": [
     "in den Park gehen",
     "Videos ansehen",
     "telefonieren",
     "Informationen suchen",
     "spielen",
     "Musik runterladen",
     "Fotos posten"
    ],
    "instruction": "Lesen/sehen Sie Szene 6. Was machen Max, Bea und Luca gerade? Was möchte Anna machen?",
    "type": "book-pair-2col",
    "items": [
     {
      "pre": "1. Max: ",
      "post": "",
      "ans": "Videos ansehen",
      "alt": [
       "sieht Videos an",
       "Videos sehen"
      ]
     },
     {
      "pre": "2. Bea: ",
      "post": "",
      "ans": "telefonieren",
      "alt": [
       "telefoniert"
      ]
     },
     {
      "pre": "3. Luca: ",
      "post": "",
      "ans": "Informationen suchen",
      "alt": [
       "sucht Informationen",
       "Infos im Internet suchen"
      ]
     },
     {
      "pre": "4. Anna möchte: ",
      "post": "",
      "ans": "in den Park gehen",
      "alt": [
       "zusammen in den Park gehen"
      ]
     }
    ],
    "solutionText": "KB 14a: Anna möchte in den Park gehen. Max sieht Videos an, Bea telefoniert, Luca sucht Informationen (für Griechenland)."
   },
   {
    "id": "kb_14b_c",
    "source": "KB",
    "badge": "KB 14b–c · 🎬 Szene 6–7",
    "title": "Was hat Anna gemacht? Wie finden Sie ihre Idee?",
    "videoId": "vid_7",
    "instruction": "Vermuten Sie in 14b, was Anna gemacht hat (und prüfen Sie in Szene 7), und schreiben Sie Ihre Meinung zu Annas Idee (14c).",
    "type": "writing",
    "promptText": "Anna hat ...\nWenn meine Freunde immer online sind, ... Ich finde Annas Idee ...",
    "solutionText": "KB 14b Schlüssel: Anna hat die Internetverbindung getrennt / das Kabel aus dem Router gezogen."
   },
   {
    "id": "kb_15a_b",
    "source": "KB",
    "badge": "KB 15a–b · 🎬 Szene 7",
    "title": "Netzwerk-WG Szene 7: Warte mal! Warum kann Max nicht mitkommen?",
    "videoId": "vid_7",
    "instruction": "Lesen/sehen Sie Szene 7. Warum kann Max nicht mit in den Park kommen?",
    "type": "choice",
    "items": [
     {
      "q": "Warum bleibt Max zu Hause?",
      "opts": [
       "Seine Lerngruppe macht/hat ein Treffen und wartet auf ihn.",
       "Er will weiter Videos ansehen.",
       "Er muss telefonieren."
      ],
      "ans": "Seine Lerngruppe macht/hat ein Treffen und wartet auf ihn."
     }
    ],
    "solutionText": "KB 15b: Max' Lerngruppe macht/hat ein Treffen."
   },
   {
    "id": "kb_16a_b",
    "source": "KB",
    "badge": "KB 16a–b · 🎬 Szene 8",
    "title": "Netzwerk-WG Szene 8: Picknick im Park",
    "videoId": "vid_8",
    "images": [
     {
      "src": "assets/kap3/kb_16a_park.webp",
      "caption": "KB 16a · Anna, Bea und Luca im Park",
      "size": "lg"
     }
    ],
    "instruction": "Lesen/sehen Sie Szene 8 und beantworten Sie die Fragen zu 16a und 16b.",
    "type": "choice",
    "items": [
     {
      "q": "1. Was machen Anna, Bea und Luca zuerst im Park?",
      "opts": [
       "Sie spielen Frisbee.",
       "Sie gehen schwimmen.",
       "Sie fahren Rad."
      ],
      "ans": "Sie spielen Frisbee."
     },
     {
      "q": "2. Warum ist Anna sauer?",
      "opts": [
       "Weil Bea ein Foto von ihr gepostet hat, ohne zu fragen – und das Foto gefällt ihr nicht.",
       "Weil Luca das Essen vergessen hat.",
       "Weil es regnet."
      ],
      "ans": "Weil Bea ein Foto von ihr gepostet hat, ohne zu fragen – und das Foto gefällt ihr nicht."
     },
     {
      "q": "3. Was soll Bea machen?",
      "opts": [
       "Sie soll das Foto sofort löschen.",
       "Sie soll es an Max schicken.",
       "Sie soll nach Hause gehen."
      ],
      "ans": "Sie soll das Foto sofort löschen."
     }
    ],
    "solutionText": "KB 16a–b: Sie spielen Frisbee. Anna ist sauer, weil Bea ein Foto von ihr gepostet hat, ohne zu fragen. Das Foto gefällt Anna nicht; Bea soll es sofort löschen."
   },
   {
    "id": "kb_16c_d",
    "source": "KB",
    "badge": "KB 16c–d · 🎬 Szene 8",
    "title": "Nachricht an Max beantworten & Freizeit mit Freunden",
    "videoId": "vid_8",
    "sideImg": {
     "src": "assets/kap3/kb_16c_selfie.webp",
     "caption": "KB 16c · Selfie aus dem Park an Max"
    },
    "instruction": "Lesen Sie die Nachricht an Max („Hey Max, hier ist es ...! Lernst du noch oder kannst du kommen?“). Schreiben Sie eine Antwort von Max (16c) und was Sie gern mit Freunden machen (16d).",
    "type": "writing",
    "promptText": "Antwort von Max: Hey ihr drei! Tolles Foto! Ich lerne noch bis ..., dann ...\nMit Freunden mache ich gern: ...",
    "solutionText": "KB 16c–d Beispiel: Max schreibt: „Hey! Sieht super aus! Leider muss ich noch lernen, aber heute Abend können wir zusammen kochen!“"
   },
   {
    "id": "ub_12a",
    "source": "ÜB",
    "badge": "ÜB 12a",
    "title": "Wortschatz zum Thema „Film“ sammeln",
    "redemittelId": "filme",
    "instruction": "Sammeln Sie Wörter in den drei Gruppen: Filmtyp, Wie sind Filme? und Berufe beim Film.",
    "type": "writing",
    "promptText": "Filmtyp: der Thriller, die Komödie, ...\nWie sind Filme?: spannend, ...\nBerufe beim Film: der Regisseur, ...",
    "solutionText": "ÜB 12a Beispiele:\n• Filmtyp: der Thriller, der Actionfilm, der Fantasy-Film, die Komödie, der Krimi, der Liebesfilm.\n• Wie sind Filme?: spannend, lustig, langweilig, logisch, real, interessant, traurig.\n• Berufe beim Film: der Regisseur / die Regisseurin, der Schauspieler / die Schauspielerin, der Kameramann."
   },
   {
    "id": "ub_12b",
    "source": "ÜB",
    "badge": "ÜB 12b",
    "title": "Nadja, Ines & Anton: Lieblingsfilm-Genre zuordnen",
    "instruction": "Lesen Sie, was die drei Freunde am liebsten sehen, und ordnen Sie den passenden Filmtyp zu.",
    "stimulusHtml": "\n        <div class=\"two-col-ref\">\n          <div><strong>Nadja:</strong> „Ich sehe am liebsten Filme mit viel Action – und die Musik muss toll sein. Die Schauspieler und die Geschichte sind für mich nicht so wichtig.“</div>\n          <div><strong>Ines:</strong> „Ich liebe Filme mit Humor. Das Leben ist schon stressig genug, da möchte ich im Kino lachen können. Dazu gehört auch ein Happy-End, dann bin ich zufrieden.“</div>\n          <div><strong>Anton:</strong> „Im Kino will ich alles vergessen. Der Film muss spannend sein und die Geschichte logisch. Auch die Schauspieler müssen sehr gut sein, denn der Film soll real wirken.“</div>\n        </div>",
    "type": "matching",
    "options": [
     "die Komödie",
     "der Thriller",
     "der Krimi",
     "der Fantasy-Film",
     "der Actionfilm"
    ],
    "items": [
     {
      "q": "Nadja:",
      "ans": "der Actionfilm"
     },
     {
      "q": "Ines:",
      "ans": "die Komödie"
     },
     {
      "q": "Anton:",
      "ans": "der Krimi"
     }
    ],
    "solutionText": "ÜB 12b: Nadja = der Actionfilm · Ines = die Komödie · Anton = der Krimi."
   },
   {
    "id": "ub_12c_d",
    "source": "ÜB",
    "badge": "ÜB 12c–d",
    "title": "Mögen Sie Filme? & Fragen zu Ihrem letzten Film beantworten",
    "redemittelId": "filme",
    "instruction": "Schreiben Sie kurz, welche Filme Sie mögen (12c), und beantworten Sie die Fragen 1–5 zu einem kürzlich gesehenen Film (12d).",
    "type": "writing",
    "promptText": "1. Wie heißt der Film? ...\n2. Welche Geschichte erzählt der Film? ...\n3. Wo spielt die Geschichte? ...\n4. Wer ist die Hauptperson? ...\n5. Was zeigt der Film? ...",
    "solutionText": "ÜB 12c–d Beispiel: Der Film heißt „Ziemlich beste Freunde“. Er erzählt die Geschichte von zwei sehr unterschiedlichen Männern in Paris und zeigt, dass Freundschaft alles verändern kann."
   },
   {
    "id": "ub_13a", "audioIds": [
 "ub_1_21",
 "ub_1_22",
 "ub_1_23",
 "ub_1_24"
],
    "source": "ÜB",
    "badge": "ÜB 13a · 🎧 1.21–24",
    "title": "Peter erzählt von vier Filmen: Wie haben sie ihm gefallen?",
    "audioId": "ub_1_21",
    "audioId2": "ub_1_22",
    "stimulusHtml": "\n        <div class=\"audio-box\" data-audio-box=\"task_ub_13a_3\" data-track-id=\"ub_1_23\" style=\"margin-bottom:8px;\">\n          <div class=\"audio-row\">\n            <button type=\"button\" class=\"audio-play-btn\" data-audio-action=\"toggle\">▶ Play</button>\n            <button type=\"button\" class=\"audio-mini-btn\" data-audio-action=\"rew\">-5s</button>\n            <div class=\"audio-meta\">ÜB 1.23 · Peter über Film 3</div>\n            <input type=\"range\" class=\"audio-seek\" min=\"0\" max=\"100\" value=\"0\" step=\"0.5\" aria-label=\"Audio-Position\" />\n            <span class=\"audio-time\">0:00 / --:--</span>\n            <button type=\"button\" class=\"audio-mini-btn\" data-audio-action=\"speed\" data-rate=\"1\">1.0×</button>\n            <button type=\"button\" class=\"audio-mini-btn\" data-audio-action=\"transcript\">Transkript</button>\n          </div>\n          <div class=\"audio-fallback-note\">MP3-Datei lokal nicht gefunden — Vorlesen über deutsche Sprachausgabe (Transkript) aktiv.</div>\n          <div class=\"transcript-panel hidden\">\n            <div class=\"t-line\" data-speak-line=\"Gestern war ich im Kino und war eigentlich positiv überrascht. Das war ein guter Film mit einer interessanten Geschichte und auch noch ein paar Action-Szenen. Die Schauspieler waren nicht sooo gut, aber das hat mich nicht gestört.\"><span class=\"t-sp\">Peter (Film 3):</span><span>Gestern war ich im Kino und war eigentlich positiv überrascht. Das war ein guter Film mit einer interessanten Geschichte und auch noch ein paar Action-Szenen. Die Schauspieler waren nicht sooo gut, aber das hat mich nicht gestört.</span></div>\n          </div>\n        </div>\n        <div class=\"audio-box\" data-audio-box=\"task_ub_13a_4\" data-track-id=\"ub_1_24\" style=\"margin-bottom:10px;\">\n          <div class=\"audio-row\">\n            <button type=\"button\" class=\"audio-play-btn\" data-audio-action=\"toggle\">▶ Play</button>\n            <button type=\"button\" class=\"audio-mini-btn\" data-audio-action=\"rew\">-5s</button>\n            <div class=\"audio-meta\">ÜB 1.24 · Peter über Film 4</div>\n            <input type=\"range\" class=\"audio-seek\" min=\"0\" max=\"100\" value=\"0\" step=\"0.5\" aria-label=\"Audio-Position\" />\n            <span class=\"audio-time\">0:00 / --:--</span>\n            <button type=\"button\" class=\"audio-mini-btn\" data-audio-action=\"speed\" data-rate=\"1\">1.0×</button>\n            <button type=\"button\" class=\"audio-mini-btn\" data-audio-action=\"transcript\">Transkript</button>\n          </div>\n          <div class=\"audio-fallback-note\">MP3-Datei lokal nicht gefunden — Vorlesen über deutsche Sprachausgabe (Transkript) aktiv.</div>\n          <div class=\"transcript-panel hidden\">\n            <div class=\"t-line\" data-speak-line=\"Ich habe mich über den Film geärgert. Ich habe schon viele Filme von diesem Regisseur gesehen und die waren alle sehr gut, dieser hier war okay, aber mehr auch nicht. Der Film war einfach nicht spannend genug und manches war nicht logisch.\"><span class=\"t-sp\">Peter (Film 4):</span><span>Ich habe mich über den Film geärgert. Ich habe schon viele Filme von diesem Regisseur gesehen und die waren alle sehr gut, dieser hier war okay, aber mehr auch nicht. Der Film war einfach nicht spannend genug und manches war nicht logisch.</span></div>\n          </div>\n        </div>",
    "instruction": "Hören Sie die Tracks ÜB 1.21–1.24 und wählen Sie Peters Bewertung (☺☺, ☺, 😐 oder ☹) für Film 1–4.",
    "type": "choice",
    "items": [
     {
      "q": "Film 1 (Beispiel):",
      "opts": [
       "☺☺ superklasse",
       "☺ gut",
       "😐 okay / langweilig",
       "☹ geärgert / schlecht"
      ],
      "ans": "☺☺ superklasse"
     },
     {
      "q": "Film 2:",
      "opts": [
       "☺☺ superklasse",
       "☺ gut",
       "😐 okay / langweilig",
       "☹ geärgert / schlecht"
      ],
      "ans": "😐 okay / langweilig"
     },
     {
      "q": "Film 3:",
      "opts": [
       "☺☺ superklasse",
       "☺ gut",
       "😐 okay / langweilig",
       "☹ geärgert / schlecht"
      ],
      "ans": "☺ gut"
     },
     {
      "q": "Film 4:",
      "opts": [
       "☺☺ superklasse",
       "☺ gut",
       "😐 okay / langweilig",
       "☹ geärgert / schlecht"
      ],
      "ans": "☹ geärgert / schlecht"
     }
    ],
    "solutionText": "ÜB 13a: Film 1: ☺☺ · Film 2: 😐 · Film 3: ☺ · Film 4: ☹."
   },
   {
    "id": "ub_13b", "audioIds": [
 "ub_1_21",
 "ub_1_22",
 "ub_1_23",
 "ub_1_24"
],
    "source": "ÜB",
    "badge": "ÜB 13b · 🎧 1.21–24",
    "title": "Je einen Grund für Peters Meinung zu Film 1–4 notieren",
    "audioId": "ub_1_21",
    "instruction": "Hören Sie die vier Kommentare aus 13a noch einmal und notieren Sie je einen Grund für Peters Meinung.",
    "type": "writing",
    "promptText": "Film 1: ...\nFilm 2: ...\nFilm 3: ...\nFilm 4: ...",
    "solutionText": "ÜB 13b Lösungsmuster:\n• Film 1: alles gut (Schauspieler, Bilder, Musik).\n• Film 2: langweilig, ohne Überraschung.\n• Film 3: guter Film, interessante Geschichte (und Action-Szenen).\n• Film 4: nicht spannend genug, manches war unlogisch."
   },
   {
    "id": "ub_13c",
    "source": "ÜB",
    "badge": "ÜB 13c",
    "title": "Starporträt Nora Tschirner: Welche Berufe hatte und hat sie?",
    "sideImg": {
     "src": "assets/kap3/ub_13c_tschirner.webp",
     "caption": "ÜB 13c · Nora Tschirner"
    },
    "stimulusHtml": "\n        <div class=\"note-box\">\n          <strong>Starporträt Nora Tschirner (Kurzfassung):</strong> 1981 in Ost-Berlin geboren · schon in der Schule in der Theatergruppe · seit 2001 als <em>Musik-Moderatorin</em> bekannt und erster Film · in vielen Kinohits („Keinohrhasen“, „Gut gegen Nordwind“) und seit 2013 Polizistin im „Tatort“ · war auch <em>Musikerin</em> in einer Band, am liebsten ist sie <em>Schauspielerin</em> · hat auch als <em>Regisseurin</em> gearbeitet und hilft bei Afrika-Projekten.\n        </div>",
    "instruction": "Notieren Sie die vier künstlerischen Berufe von Nora Tschirner aus dem Porträt.",
    "type": "cloze",
    "items": [
     {
      "pre": "1. Seit 2001 bekannt als ",
      "post": "",
      "ans": "Musik-Moderatorin",
      "alt": [
       "Moderatorin"
      ]
     },
     {
      "pre": "2. In einer Band als ",
      "post": "",
      "ans": "Musikerin"
     },
     {
      "pre": "3. Am liebsten ist sie ",
      "post": "",
      "ans": "Schauspielerin"
     },
     {
      "pre": "4. Hat auch gearbeitet als ",
      "post": "",
      "ans": "Regisseurin"
     }
    ],
    "solutionText": "ÜB 13c: Musik-Moderatorin, Musikerin, Schauspielerin, Regisseurin."
   },
   {
    "id": "ub_13d",
    "source": "ÜB",
    "badge": "ÜB 13d",
    "title": "Starporträt Nora Tschirner: Richtig oder falsch?",
    "instruction": "Lesen Sie das Porträt in 13c noch einmal und entscheiden Sie: richtig oder falsch?",
    "type": "tf",
    "items": [
     {
      "q": "1. Nora Tschirner ist Schauspielerin am Theater.",
      "ans": "falsch"
     },
     {
      "q": "2. Sie ist schon lange als Schauspielerin bekannt.",
      "ans": "richtig"
     },
     {
      "q": "3. Sie ist lieber Musikerin als Schauspielerin.",
      "ans": "falsch"
     },
     {
      "q": "4. Sie ist auch sozial aktiv.",
      "ans": "richtig"
     }
    ],
    "solutionText": "ÜB 13d: 1. falsch (in Filmen/Kino & TV „Tatort“, in der Schule Theatergruppe) · 2. richtig · 3. falsch (am liebsten Schauspielerin) · 4. richtig (hilft bei Projekten für Afrika)."
   },
   {
    "id": "ub_r1",
    "source": "ÜB",
    "badge": "ÜB R1",
    "title": "Rückblick R1: Vor- und Nachteile nennen & vergleichen",
    "grammarId": "vergleich",
    "images": [
     {
      "src": "assets/kap3/ub_r1_bilder.webp",
      "caption": "ÜB R1 · Fotoapparat vs. Handy · zu Hause kochen vs. Restaurant",
      "size": "lg"
     }
    ],
    "instruction": "Was machen Sie lieber? Was ist besser? Vergleichen Sie Fotoapparat vs. Handy und zu Hause kochen vs. ins Restaurant gehen.",
    "type": "writing",
    "promptText": "Ein Fotoapparat ist schwerer als ein Handy, aber ...\nZu Hause kochen ist billiger als ins Restaurant gehen, aber ...",
    "solutionText": "ÜB R1 Beispiel: Ein Fotoapparat ist schwerer als ein Handy, aber die Fotos sind oft besser. Ein Handy ist praktischer. Zu Hause kochen ist billiger und gesünder als im Restaurant, aber im Restaurant muss man nicht abwaschen."
   },
   {
    "id": "ub_r2",
    "source": "ÜB",
    "badge": "ÜB R2",
    "title": "Rückblick R2: Wie finden die Personen Actionfilme?",
    "redemittelId": "filme",
    "instruction": "Lesen Sie die drei kurzen Meinungen zu Actionfilmen und ordnen Sie zu: Toll ☺, okay 😐 oder blöd ☹?",
    "stimulusHtml": "\n        <div class=\"two-col-ref\">\n          <div><strong>1:</strong> „Ich gehe oft ins Kino und letzte Woche habe ich einen Actionfilm gesehen. Alle waren begeistert, nur ich nicht so. Der Film war nicht schlecht, aber auch nicht super.“</div>\n          <div><strong>2:</strong> „Diesen Film habe ich am Wochenende gesehen und ich habe mich geärgert. Nicht logisch und langweilig – wie oft bei Actionfilmen. Das nächste Mal suche ich den Film besser aus.“</div>\n          <div><strong>3:</strong> „Actionfilme sind für mich Erholung. Im Kino sitzen und an nichts denken, das kann ich nur bei Actionfilmen. Für mich war der Film genau richtig!“</div>\n        </div>",
    "type": "choice",
    "items": [
     {
      "q": "Person 1:",
      "opts": [
       "Toll ☺",
       "okay 😐",
       "blöd ☹"
      ],
      "ans": "okay 😐"
     },
     {
      "q": "Person 2:",
      "opts": [
       "Toll ☺",
       "okay 😐",
       "blöd ☹"
      ],
      "ans": "blöd ☹"
     },
     {
      "q": "Person 3:",
      "opts": [
       "Toll ☺",
       "okay 😐",
       "blöd ☹"
      ],
      "ans": "Toll ☺"
     }
    ],
    "solutionText": "ÜB R2: 1. okay (😐) · 2. blöd (☹) · 3. Toll (☺)."
   },
   {
    "id": "ub_r3",
    "source": "ÜB",
    "badge": "ÜB R3",
    "title": "Rückblick R3: Fünf Interview-Fragen formulieren",
    "grammarId": "superlativ",
    "instruction": "Notieren Sie zu den fünf Stichpunkten (Freizeit, Beruf, Musik, Essen, Film) fünf Interview-Fragen (gern im Superlativ).",
    "type": "writing",
    "promptText": "1. (Freizeit) Was machst du in deiner Freizeit am liebsten?\n2. (Beruf) ...\n3. (Musik) ...\n4. (Essen) ...\n5. (Film) ...",
    "solutionText": "ÜB R3 Lösungsmuster:\n1. Was machst du in deiner Freizeit am liebsten?\n2. Was bist du von Beruf? / Was gefällt dir im Beruf am besten?\n3. Hörst du gern Musik? / Welche Musik findest du am besten?\n4. Was isst du am liebsten?\n5. Welchen Film findest du am spannendsten?"
   },
   {
    "id": "ub_lws1",
    "source": "ÜB",
    "badge": "ÜB LWS 1",
    "title": "Lernwortschatz (ÜB S. 113): Welche Filme gibt es?",
    "instruction": "Ergänzen Sie die sechs Filmtypen anhand der Buchstabenhinweise (inkl. Artikel).",
    "type": "book-pair-2col",
    "items": [
     {
      "pre": "1. die K__m__di__ → ",
      "post": "",
      "ans": "die Komödie",
      "alt": [
       "Komödie"
      ]
     },
     {
      "pre": "2. der Th__ill__ __ → ",
      "post": "",
      "ans": "der Thriller",
      "alt": [
       "Thriller"
      ]
     },
     {
      "pre": "3. der Ac__i__nf__l__ → ",
      "post": "",
      "ans": "der Actionfilm",
      "alt": [
       "Actionfilm"
      ]
     },
     {
      "pre": "4. der K__i__ __ → ",
      "post": "",
      "ans": "der Krimi",
      "alt": [
       "Krimi"
      ]
     },
     {
      "pre": "5. der __a__t__s__-Fi__m → ",
      "post": "",
      "ans": "der Fantasy-Film",
      "alt": [
       "Fantasy-Film"
      ]
     },
     {
      "pre": "6. der L__ __be__f__ __m → ",
      "post": "",
      "ans": "der Liebesfilm",
      "alt": [
       "Liebesfilm"
      ]
     }
    ],
    "solutionText": "ÜB LWS 1: 1. die Komödie · 2. der Thriller · 3. der Actionfilm · 4. der Krimi · 5. der Fantasy-Film · 6. der Liebesfilm."
   },
   {
    "id": "ub_lws2",
    "source": "ÜB",
    "badge": "ÜB LWS 2",
    "title": "Lernwortschatz (ÜB S. 113): Was kann man damit machen?",
    "instruction": "Notieren Sie zu jedem Nomen (die Mail, die App, das Foto, das Smartphone) möglichst viele passende Verben aus dem Kapitelwortschatz.",
    "type": "writing",
    "promptText": "die Mail: schreiben, lesen, checken, ...\ndie App: ...\ndas Foto: ...\ndas Smartphone: ...",
    "solutionText": "ÜB LWS 2 Beispiele:\n• die Mail: schreiben, lesen, checken, senden, beantworten, weiterleiten, löschen.\n• die App: herunterladen/downloaden, entwickeln, programmieren, anklicken, nutzen, löschen.\n• das Foto: machen, posten, teilen, schicken, hochladen, speichern, löschen.\n• das Smartphone: anmachen/ausmachen, benutzen, mitnehmen, aufladen, kaufen."
   }
  ]
 }
];
  const VOCAB_DATA = [
 {
  "id": "v01",
  "thema": "Medien und Geräte",
  "aufgabe": "1b",
  "type": "noun",
  "de": "das E-Book, -s",
  "speak": "das E-Book, die E-Books",
  "en": "e-book",
  "ex": "Ein E-Book ist meistens billiger als ein gedrucktes Buch.",
  "ar": "كتاب إلكتروني"
 },
 {
  "id": "v02",
  "thema": "Medien und Geräte",
  "aufgabe": "5a",
  "type": "noun",
  "de": "der E-Book-Reader, -",
  "speak": "der E-Book-Reader, die E-Book-Reader",
  "en": "e-book reader",
  "ex": "Auf einem E-Book-Reader kann man viele Bücher speichern.",
  "ar": "قارئ الكتب الإلكترونية"
 },
 {
  "id": "v03",
  "thema": "Medien und Geräte",
  "aufgabe": "1b",
  "type": "noun",
  "de": "der Laptop, -s",
  "speak": "der Laptop, die Laptops",
  "en": "laptop",
  "ex": "Auf dem Laptop kann ich besser schreiben als auf dem Tablet.",
  "ar": "الكمبيوتر المحمول"
 },
 {
  "id": "v04",
  "thema": "Medien und Geräte",
  "aufgabe": "1b",
  "type": "noun",
  "de": "das Radio, -s",
  "speak": "das Radio, die Radios",
  "en": "radio",
  "ex": "Morgens höre ich beim Frühstück immer Radio.",
  "ar": "الراديو"
 },
 {
  "id": "v05",
  "thema": "Medien und Geräte",
  "aufgabe": "1b",
  "type": "noun",
  "de": "das Smartphone, -s",
  "speak": "das Smartphone, die Smartphones",
  "en": "smartphone",
  "ex": "In der U-Bahn habe ich immer mein Smartphone dabei.",
  "ar": "الهاتف الذكي"
 },
 {
  "id": "v06",
  "thema": "Medien und Geräte",
  "aufgabe": "1b",
  "type": "noun",
  "de": "die Spielekonsole, -n",
  "speak": "die Spielekonsole, die Spielekonsolen",
  "en": "game console",
  "ex": "Die VR-Brille ist teurer als die Spielekonsole.",
  "ar": "مشغل ألعاب الفيديو"
 },
 {
  "id": "v07",
  "thema": "Medien und Geräte",
  "aufgabe": "1b",
  "type": "noun",
  "de": "das Tablet, -s",
  "speak": "das Tablet, die Tablets",
  "en": "tablet",
  "ex": "Ein Tablet ist viel leichter als ein Laptop.",
  "ar": "التابلت"
 },
 {
  "id": "v08",
  "thema": "Medien und Geräte",
  "aufgabe": "4c",
  "type": "noun",
  "de": "der Bildschirm, -e",
  "speak": "der Bildschirm, die Bildschirme",
  "en": "screen / monitor",
  "ex": "Der Bildschirm von meinem Laptop ist schön groß.",
  "ar": "الشاشة"
 },
 {
  "id": "v09",
  "thema": "Medien und Geräte",
  "aufgabe": "1a ÜB",
  "type": "noun",
  "de": "die Tastatur, -en",
  "speak": "die Tastatur, die Tastaturen",
  "en": "keyboard",
  "ex": "Auf dieser Tastatur kann ich schnell tippen.",
  "ar": "لوحة المفاتيح"
 },
 {
  "id": "v10",
  "thema": "Medien und Geräte",
  "aufgabe": "1a ÜB",
  "type": "noun",
  "de": "die Maus, -̈e",
  "speak": "die Maus, die Mäuse",
  "en": "computer mouse",
  "ex": "Zum Klicken braucht man am Computer die Maus.",
  "ar": "الماوس"
 },
 {
  "id": "v11",
  "thema": "Medien und Geräte",
  "aufgabe": "1a ÜB",
  "type": "noun",
  "de": "das Kabel, -",
  "speak": "das Kabel, die Kabel",
  "en": "cable / cord",
  "ex": "Das Kabel verbindet die Maus mit dem Computer.",
  "ar": "الكابل"
 },
 {
  "id": "v12",
  "thema": "Medien und Geräte",
  "aufgabe": "1a ÜB",
  "type": "noun",
  "de": "der Lautsprecher, -",
  "speak": "der Lautsprecher, die Lautsprecher",
  "en": "speaker / loudspeaker",
  "ex": "Links und rechts neben dem Bildschirm stehen Lautsprecher.",
  "ar": "مكبر الصوت"
 },
 {
  "id": "v13",
  "thema": "Medien und Geräte",
  "aufgabe": "1a",
  "type": "noun",
  "de": "die Webseite, -n",
  "speak": "die Webseite, die Webseiten",
  "en": "website / webpage",
  "ex": "Ich recherchiere Informationen auf verschiedenen Webseiten.",
  "ar": "صفحة على الإنترنت"
 },
 {
  "id": "v14",
  "thema": "Medien und Geräte",
  "aufgabe": "1a",
  "type": "noun",
  "de": "der Link, -s",
  "speak": "der Link, die Links",
  "en": "link (web)",
  "ex": "Kannst du mir den Link zu dem Artikel kopieren?",
  "ar": "الرابط"
 },
 {
  "id": "v15",
  "thema": "Medien und Geräte",
  "aufgabe": "8b",
  "type": "noun",
  "de": "der Kontakt, -e",
  "speak": "der Kontakt, die Kontakte",
  "en": "contact",
  "ex": "Durch das Internet hat man immer Kontakt zu Freunden.",
  "ar": "الاتصال"
 },
 {
  "id": "v16",
  "thema": "Medien und Geräte",
  "aufgabe": "10",
  "type": "other",
  "de": "in Kontakt bleiben",
  "speak": "in Kontakt bleiben",
  "en": "to stay in touch",
  "ex": "Mit Nachrichten können wir leicht in Kontakt bleiben.",
  "ar": "يبقى على تواصل"
 },
 {
  "id": "v17",
  "thema": "Aktivitäten mit Medien",
  "aufgabe": "8b",
  "type": "verb",
  "de": "an sein (Mein Handy ist immer an.)",
  "speak": "an sein",
  "en": "to be switched on",
  "ex": "Mein Handy muss nicht immer an sein.",
  "ar": "مفتوح"
 },
 {
  "id": "v18",
  "thema": "Aktivitäten mit Medien",
  "aufgabe": "1b ÜB",
  "type": "verb",
  "de": "an|klicken",
  "speak": "anklicken",
  "en": "to click on",
  "ex": "Du musst einfach diesen Link anklicken.",
  "ar": "ينقر"
 },
 {
  "id": "v19",
  "thema": "Aktivitäten mit Medien",
  "aufgabe": "7",
  "type": "verb",
  "de": "tippen",
  "speak": "tippen",
  "en": "to type",
  "ex": "Wer tippt am schnellsten Nachrichten auf dem Handy?",
  "ar": "يكتب"
 },
 {
  "id": "v20",
  "thema": "Aktivitäten mit Medien",
  "aufgabe": "1a",
  "type": "verb",
  "de": "checken (Mails checken)",
  "speak": "checken",
  "en": "to check",
  "ex": "In der Freizeit checke ich kurz meine privaten Mails.",
  "ar": "يتفقد"
 },
 {
  "id": "v21",
  "thema": "Aktivitäten mit Medien",
  "aufgabe": "1a",
  "type": "verb",
  "de": "downloaden",
  "speak": "downloaden",
  "en": "to download",
  "ex": "Du kannst die Datei kostenlos downloaden.",
  "ar": "يُحمّل"
 },
 {
  "id": "v22",
  "thema": "Aktivitäten mit Medien",
  "aufgabe": "1a",
  "type": "verb",
  "de": "herunter|laden, er lädt herunter, hat heruntergeladen",
  "speak": "herunterladen, er lädt herunter, hat heruntergeladen",
  "en": "to download",
  "ex": "Sven hat sich gestern ein paar Songs heruntergeladen.",
  "ar": "ينزل"
 },
 {
  "id": "v23",
  "thema": "Aktivitäten mit Medien",
  "aufgabe": "8b",
  "type": "verb",
  "de": "hoch|laden, er lädt hoch, hat hochgeladen",
  "speak": "hochladen, er lädt hoch, hat hochgeladen",
  "en": "to upload",
  "ex": "Ich möchte nicht, dass jemand ein Foto von mir hochlädt.",
  "ar": "يرفع إلى الإنترنت"
 },
 {
  "id": "v24",
  "thema": "Aktivitäten mit Medien",
  "aufgabe": "1a",
  "type": "verb",
  "de": "kopieren",
  "speak": "kopieren",
  "en": "to copy",
  "ex": "Einen Link kopieren und weiterschicken.",
  "ar": "ينسخ"
 },
 {
  "id": "v25",
  "thema": "Aktivitäten mit Medien",
  "aufgabe": "16b",
  "type": "verb",
  "de": "löschen",
  "speak": "löschen",
  "en": "to delete",
  "ex": "Lösch das Foto bitte sofort!",
  "ar": "يحذف"
 },
 {
  "id": "v26",
  "thema": "Aktivitäten mit Medien",
  "aufgabe": "3",
  "type": "verb",
  "de": "mailen",
  "speak": "mailen",
  "en": "to email",
  "ex": "Ich habe Ihnen die Informationen schon gemailt.",
  "ar": "يرسل إيميل أو بريد إلكتروني"
 },
 {
  "id": "v27",
  "thema": "Aktivitäten mit Medien",
  "aufgabe": "1b ÜB",
  "type": "verb",
  "de": "senden",
  "speak": "senden",
  "en": "to send",
  "ex": "Drück auf „Senden“, um die Nachricht zu schicken.",
  "ar": "يرسل"
 },
 {
  "id": "v28",
  "thema": "Aktivitäten mit Medien",
  "aufgabe": "1b ÜB",
  "type": "verb",
  "de": "weiter|leiten",
  "speak": "weiterleiten",
  "en": "to forward",
  "ex": "Kannst du mir die E-Mail bitte weiterleiten?",
  "ar": "يعيد توجيه"
 },
 {
  "id": "v29",
  "thema": "Aktivitäten mit Medien",
  "aufgabe": "3",
  "type": "verb",
  "de": "bloggen",
  "speak": "bloggen",
  "en": "to blog",
  "ex": "Er bloggt regelmäßig über seine Reisen.",
  "ar": "يدون في الإنترنت"
 },
 {
  "id": "v30",
  "thema": "Aktivitäten mit Medien",
  "aufgabe": "11b",
  "type": "noun",
  "de": "der Blogbeitrag, -̈e",
  "speak": "der Blogbeitrag, die Blogbeiträge",
  "en": "blog post",
  "ex": "Warum willst du den Blogbeitrag nicht lesen?",
  "ar": "كتابة في مدونة"
 },
 {
  "id": "v31",
  "thema": "Aktivitäten mit Medien",
  "aufgabe": "1a",
  "type": "verb",
  "de": "chatten",
  "speak": "chatten",
  "en": "to chat (online)",
  "ex": "Abends chatte ich oft mit meinen Freunden.",
  "ar": "يدردش على الإنترنت"
 },
 {
  "id": "v32",
  "thema": "Aktivitäten mit Medien",
  "aufgabe": "1a",
  "type": "verb",
  "de": "posten",
  "speak": "posten",
  "en": "to post (online)",
  "ex": "Er hat gleich Fotos vom Konzert gepostet.",
  "ar": "ينشر"
 },
 {
  "id": "v33",
  "thema": "Aktivitäten mit Medien",
  "aufgabe": "8b",
  "type": "verb",
  "de": "teilen",
  "speak": "teilen",
  "en": "to share",
  "ex": "Ich mag es, dass ich alles sofort mit Freunden teilen kann.",
  "ar": "يتشارك"
 },
 {
  "id": "v34",
  "thema": "Aktivitäten mit Medien",
  "aufgabe": "8b",
  "type": "other",
  "de": "Fotos teilen",
  "speak": "Fotos teilen",
  "en": "to share photos",
  "ex": "Viele Menschen möchten ihre Urlaubsfotos teilen.",
  "ar": "يتشارك الصور",
  "arSource": "Aus den Einträgen des arabischen Glossars zusammengesetzt"
 },
 {
  "id": "v35",
  "thema": "Dinge vergleichen",
  "aufgabe": "k&k",
  "type": "noun",
  "de": "der Vergleich, -e",
  "speak": "der Vergleich, die Vergleiche",
  "en": "comparison",
  "ex": "Im Vergleich zum Laptop ist das Tablet leichter.",
  "ar": "المقارنة"
 },
 {
  "id": "v36",
  "thema": "Dinge vergleichen",
  "aufgabe": "4c",
  "type": "adj",
  "de": "leicht",
  "speak": "leicht",
  "en": "light (weight) / easy",
  "ex": "Das Tablet ist viel leichter als der Laptop.",
  "ar": "خفيف"
 },
 {
  "id": "v37",
  "thema": "Dinge vergleichen",
  "aufgabe": "4c",
  "type": "other",
  "de": "als (Das Tablet ist leichter als der Laptop.)",
  "speak": "als",
  "en": "than",
  "ex": "Ein Smartphone ist moderner als ein altes Telefon.",
  "ar": "مِن"
 },
 {
  "id": "v38",
  "thema": "Dinge vergleichen",
  "aufgabe": "5a",
  "type": "other",
  "de": "wie (Der Laptop ist nicht so leicht wie das Tablet.)",
  "speak": "wie",
  "en": "as (in comparisons)",
  "ex": "Die Smartwatch ist so groß wie die Uhr.",
  "ar": "مثل"
 },
 {
  "id": "v39",
  "thema": "Dinge vergleichen",
  "aufgabe": "5a",
  "type": "other",
  "de": "genauso (Der Laptop ist genauso praktisch wie das Tablet.)",
  "speak": "genauso",
  "en": "just as",
  "ex": "Laptop A ist genauso teuer wie Laptop B.",
  "ar": "بالمثل"
 },
 {
  "id": "v40",
  "thema": "über Arbeit sprechen",
  "aufgabe": "6a",
  "type": "noun",
  "de": "das Start-up, -s",
  "speak": "das Start-up, die Start-ups",
  "en": "start-up company",
  "ex": "Gloria möchte mit Freunden ein Start-up gründen.",
  "ar": "شركة ناشئة"
 },
 {
  "id": "v41",
  "thema": "über Arbeit sprechen",
  "aufgabe": "6a",
  "type": "verb",
  "de": "gründen",
  "speak": "gründen",
  "en": "to found / establish",
  "ex": "Nach dem Studium wollen sie eine Firma gründen.",
  "ar": "يؤسس"
 },
 {
  "id": "v42",
  "thema": "über Arbeit sprechen",
  "aufgabe": "6a",
  "type": "other",
  "de": "ein Start-up gründen",
  "speak": "ein Start-up gründen",
  "en": "to found a start-up",
  "ex": "Es ist viel Arbeit, ein Start-up zu gründen.",
  "ar": "يؤسس شركة ناشئة",
  "arSource": "Aus den Einträgen des arabischen Glossars zusammengesetzt"
 },
 {
  "id": "v43",
  "thema": "über Arbeit sprechen",
  "aufgabe": "6a",
  "type": "noun",
  "de": "der/die Studierende, -n",
  "speak": "der Studierende, die Studierenden",
  "en": "university student",
  "ex": "Wir entwickeln eine App für Studierende.",
  "ar": "الطالب، الطالبة في الجامعة"
 },
 {
  "id": "v44",
  "thema": "über Arbeit sprechen",
  "aufgabe": "6a",
  "type": "verb",
  "de": "entwickeln (eine App entwickeln)",
  "speak": "entwickeln",
  "en": "to develop",
  "ex": "Gloria und ihre Freunde entwickeln eine neue App.",
  "ar": "يطور"
 },
 {
  "id": "v45",
  "thema": "über Arbeit sprechen",
  "aufgabe": "6a",
  "type": "verb",
  "de": "programmieren",
  "speak": "programmieren",
  "en": "to program / code",
  "ex": "Am liebsten programmiere ich Spiele für Smartphones.",
  "ar": "يبرمج"
 },
 {
  "id": "v46",
  "thema": "Meinung äußern",
  "aufgabe": "6a",
  "type": "noun",
  "de": "die Umfrage, -n",
  "speak": "die Umfrage, die Umfragen",
  "en": "survey / poll",
  "ex": "Zuerst haben wir eine Online-Umfrage gemacht.",
  "ar": "استطلاع الرأي"
 },
 {
  "id": "v47",
  "thema": "Meinung äußern",
  "aufgabe": "13c",
  "type": "verb",
  "de": "kommentieren",
  "speak": "kommentieren",
  "en": "to comment on",
  "ex": "Beschreiben und kommentieren Sie einen Film.",
  "ar": "يعلق"
 },
 {
  "id": "v48",
  "thema": "Meinung äußern",
  "aufgabe": "10",
  "type": "verb",
  "de": "meinen",
  "speak": "meinen",
  "en": "to think / be of the opinion",
  "ex": "Ich meine, dass andere Dinge wichtiger sind.",
  "ar": "يقصد، يرى"
 },
 {
  "id": "v49",
  "thema": "Meinung äußern",
  "aufgabe": "8b",
  "type": "verb",
  "de": "mit|teilen",
  "speak": "mitteilen",
  "en": "to share / communicate / inform",
  "ex": "Manche Leute teilen jede Aktivität online mit.",
  "ar": "يبلغ"
 },
 {
  "id": "v50",
  "thema": "Meinung äußern",
  "aufgabe": "8b",
  "type": "adj",
  "de": "kritisch",
  "speak": "kritisch",
  "en": "critical",
  "ex": "Ferdinand sieht das Posten von Kinderfotos sehr kritisch.",
  "ar": "نقدي"
 },
 {
  "id": "v51",
  "thema": "Meinung äußern",
  "aufgabe": "8b",
  "type": "adj",
  "de": "blöd",
  "speak": "blöd",
  "en": "silly / annoying / stupid",
  "ex": "Ich finde es echt blöd, wenn man immer nur aufs Handy schaut.",
  "ar": "غبي"
 },
 {
  "id": "v52",
  "thema": "Meinung äußern",
  "aufgabe": "8b",
  "type": "adj",
  "de": "peinlich",
  "speak": "peinlich",
  "en": "embarrassing",
  "ex": "Jede Party zu posten kann manchmal peinlich sein.",
  "ar": "محرج"
 },
 {
  "id": "v53",
  "thema": "Meinung äußern",
  "aufgabe": "10",
  "type": "adj",
  "de": "privat (Das ist privat.)",
  "speak": "privat",
  "en": "private",
  "ex": "In meiner Pause checke ich meine privaten Mails.",
  "ar": "خاص"
 },
 {
  "id": "v54",
  "thema": "Meinung äußern",
  "aufgabe": "9b",
  "type": "other",
  "de": "dass (Ich finde, dass das gut ist.)",
  "speak": "dass",
  "en": "that (subordinating conjunction)",
  "ex": "Ich finde es gut, dass wir heute in den Park gehen.",
  "ar": "أنّ"
 },
 {
  "id": "v55",
  "thema": "Kino und Filme",
  "aufgabe": "12a",
  "type": "noun",
  "de": "der Actionfilm, -e",
  "speak": "der Actionfilm, die Actionfilme",
  "en": "action movie",
  "ex": "Nadja sieht am liebsten Actionfilme.",
  "ar": "فيلم أكشن"
 },
 {
  "id": "v56",
  "thema": "Kino und Filme",
  "aufgabe": "12a",
  "type": "noun",
  "de": "der Fantasy-Film, -e",
  "speak": "der Fantasy-Film, die Fantasy-Filme",
  "en": "fantasy film",
  "ex": "Magst du lieber Fantasy-Filme oder Krimis?",
  "ar": "فيلم خيالي"
 },
 {
  "id": "v57",
  "thema": "Kino und Filme",
  "aufgabe": "12a",
  "type": "noun",
  "de": "die Komödie, -n",
  "speak": "die Komödie, die Komödien",
  "en": "comedy",
  "ex": "Ines liebt Komödien mit einem Happy-End.",
  "ar": "الكوميديا"
 },
 {
  "id": "v58",
  "thema": "Kino und Filme",
  "aufgabe": "12a",
  "type": "noun",
  "de": "der Krimi, -s",
  "speak": "der Krimi, die Krimis",
  "en": "crime film / detective story",
  "ex": "Am Sonntag sehen wir oft einen spannenden Krimi.",
  "ar": "فيلم بوليسي"
 },
 {
  "id": "v59",
  "thema": "Kino und Filme",
  "aufgabe": "12a",
  "type": "noun",
  "de": "der Liebesfilm, -e",
  "speak": "der Liebesfilm, die Liebesfilme",
  "en": "romance film",
  "ex": "„Gut gegen Nordwind“ ist ein Liebesfilm.",
  "ar": "فيلم عاطفي"
 },
 {
  "id": "v60",
  "thema": "Kino und Filme",
  "aufgabe": "12a",
  "type": "noun",
  "de": "der Thriller, -",
  "speak": "der Thriller, die Thriller",
  "en": "thriller",
  "ex": "Dieser Thriller ist wirklich spannend!",
  "ar": "قصة مثيرة"
 },
 {
  "id": "v61",
  "thema": "Kino und Filme",
  "aufgabe": "13b",
  "type": "noun",
  "de": "die Filmmusik (Sg.)",
  "speak": "die Filmmusik",
  "en": "film score / soundtrack",
  "ex": "Die Filmmusik hat mir sehr gut gefallen.",
  "ar": "موسيقى الفيلم"
 },
 {
  "id": "v62",
  "thema": "Kino und Filme",
  "aufgabe": "13b",
  "type": "noun",
  "de": "die Handlung, -en",
  "speak": "die Handlung, die Handlungen",
  "en": "plot / storyline",
  "ex": "Die Handlung des Films war nicht logisch.",
  "ar": "أحداث فيلم"
 },
 {
  "id": "v63",
  "thema": "Kino und Filme",
  "aufgabe": "12c",
  "type": "other",
  "de": "Worum geht es im Film?",
  "speak": "Worum geht es im Film?",
  "en": "What is the film about?",
  "ex": "Worum geht es im Film „Amelie rennt“?",
  "ar": "حول ماذا يدور الفيلم؟",
  "arSource": "Aus den Einträgen des arabischen Glossars zusammengesetzt"
 },
 {
  "id": "v64",
  "thema": "Kino und Filme",
  "aufgabe": "13e",
  "type": "noun",
  "de": "der Trailer, -",
  "speak": "der Trailer, die Trailer",
  "en": "trailer (movie)",
  "ex": "Sehen Sie die Trailer zu den aktuellen Filmen an.",
  "ar": "عرض أو إعلان ترويجي"
 },
 {
  "id": "v65",
  "thema": "Kino und Filme",
  "aufgabe": "12c",
  "type": "noun",
  "de": "die Hauptperson, -en",
  "speak": "die Hauptperson, die Hauptpersonen",
  "en": "main character / protagonist",
  "ex": "Die Hauptpersonen sind sechs Jugendliche.",
  "ar": "الشخصية الرئيسية"
 },
 {
  "id": "v66",
  "thema": "Kino und Filme",
  "aufgabe": "12b",
  "type": "noun",
  "de": "das Talent, -e",
  "speak": "das Talent, die Talente",
  "en": "talent",
  "ex": "Hans-Peter hatte schon mit neun Jahren viel Talent.",
  "ar": "الموهبة"
 },
 {
  "id": "v67",
  "thema": "Kino und Filme",
  "aufgabe": "12b",
  "type": "noun",
  "de": "der Humor (Sg.)",
  "speak": "der Humor",
  "en": "humor",
  "ex": "Mit seinem Humor möchte er seine Mutter fröhlich machen.",
  "ar": "الفكاهة"
 },
 {
  "id": "v68",
  "thema": "Kino und Filme",
  "aufgabe": "12b",
  "type": "noun",
  "de": "der Witz, -e",
  "speak": "der Witz, die Witze",
  "en": "joke",
  "ex": "Seine Familie lacht über seine Witze.",
  "ar": "النكتة"
 },
 {
  "id": "v69",
  "thema": "Kino und Filme",
  "aufgabe": "12c",
  "type": "verb",
  "de": "spielen (Der Film spielt in Berlin.)",
  "speak": "spielen",
  "en": "to be set in (a place)",
  "ex": "Die Geschichte spielt in Berlin.",
  "ar": "يمثل"
 },
 {
  "id": "v70",
  "thema": "Kino und Filme",
  "aufgabe": "13c",
  "type": "adj",
  "de": "einfach (Der Film war einfach toll.)",
  "speak": "einfach",
  "en": "simply / just",
  "ex": "Die Schauspieler waren einfach toll.",
  "ar": "ببساطة"
 },
 {
  "id": "v71",
  "thema": "Kino und Filme",
  "aufgabe": "13b",
  "type": "adj",
  "de": "logisch",
  "speak": "logisch",
  "en": "logical",
  "ex": "Der Krimi muss spannend und logisch sein.",
  "ar": "منطقي"
 },
 {
  "id": "v72",
  "thema": "Kino und Filme",
  "aufgabe": "12b ÜB",
  "type": "adj",
  "de": "real",
  "speak": "real",
  "en": "real / realistic",
  "ex": "Die Handlung soll real wirken.",
  "ar": "حقيقي"
 },
 {
  "id": "v73",
  "thema": "andere wichtige Wörter und Wendungen",
  "aufgabe": "1a",
  "type": "verb",
  "de": "aus|probieren",
  "speak": "ausprobieren",
  "en": "to try out",
  "ex": "Sie probieren eine VR-Brille aus.",
  "ar": "يجرب"
 },
 {
  "id": "v74",
  "thema": "andere wichtige Wörter und Wendungen",
  "aufgabe": "6d",
  "type": "verb",
  "de": "gewinnen, er gewinnt, hat gewonnen",
  "speak": "gewinnen, er gewinnt, hat gewonnen",
  "en": "to win / gain",
  "ex": "Unsere Mannschaft möchte das Spiel gewinnen.",
  "ar": "يربح"
 },
 {
  "id": "v75",
  "thema": "andere wichtige Wörter und Wendungen",
  "aufgabe": "12a",
  "type": "verb",
  "de": "lachen",
  "speak": "lachen",
  "en": "to laugh",
  "ex": "Bei dem Film habe ich viel gelacht.",
  "ar": "يضحك"
 },
 {
  "id": "v76",
  "thema": "andere wichtige Wörter und Wendungen",
  "aufgabe": "12a",
  "type": "verb",
  "de": "weinen",
  "speak": "weinen",
  "en": "to cry",
  "ex": "Der Film war zum Lachen und zum Weinen.",
  "ar": "يبكي"
 },
 {
  "id": "v77",
  "thema": "andere wichtige Wörter und Wendungen",
  "aufgabe": "11c",
  "type": "verb",
  "de": "flüstern",
  "speak": "flüstern",
  "en": "to whisper",
  "ex": "Flüstern Sie Ihrem Nachbarn ein Wort ins Ohr.",
  "ar": "يهمس"
 },
 {
  "id": "v78",
  "thema": "andere wichtige Wörter und Wendungen",
  "aufgabe": "8b",
  "type": "adj",
  "de": "dumm, dümmer, am dümmsten",
  "speak": "dumm, dümmer, am dümmsten",
  "en": "stupid / foolish",
  "ex": "Er hat das Partyfoto gepostet – dumm, oder?",
  "ar": "غبي"
 },
 {
  "id": "v79",
  "thema": "andere wichtige Wörter und Wendungen",
  "aufgabe": "12b",
  "type": "adj",
  "de": "fröhlich",
  "speak": "fröhlich",
  "en": "cheerful / happy",
  "ex": "Er macht seine Mutter mit seinem Humor fröhlich.",
  "ar": "مبتهج"
 },
 {
  "id": "v80",
  "thema": "andere wichtige Wörter und Wendungen",
  "aufgabe": "7",
  "type": "adj",
  "de": "nah, näher, am nächsten",
  "speak": "nah, näher, am nächsten",
  "en": "near / close",
  "ex": "Wer wohnt am nächsten an der Sprachschule?",
  "ar": "قريب"
 },
 {
  "id": "v81",
  "thema": "andere wichtige Wörter und Wendungen",
  "aufgabe": "6a",
  "type": "adj",
  "de": "schwierig",
  "speak": "schwierig",
  "en": "difficult",
  "ex": "Was war am Anfang am schwierigsten?",
  "ar": "صعب"
 },
 {
  "id": "v82",
  "thema": "andere wichtige Wörter und Wendungen",
  "aufgabe": "11c",
  "type": "adj",
  "de": "still",
  "speak": "still",
  "en": "quiet / silent",
  "ex": "Wir spielen „Stille Post“ im Kurs.",
  "ar": "هادئ"
 },
 {
  "id": "v83",
  "thema": "andere wichtige Wörter und Wendungen",
  "aufgabe": "8b",
  "type": "adj",
  "de": "vorsichtig",
  "speak": "vorsichtig",
  "en": "careful / cautious",
  "ex": "Ich denke, dass die Leute beim Posten vorsichtiger sein sollen.",
  "ar": "بحذر"
 },
 {
  "id": "v84",
  "thema": "andere wichtige Wörter und Wendungen",
  "aufgabe": "8b",
  "type": "noun",
  "de": "der Enkel, -",
  "speak": "der Enkel, die Enkel",
  "en": "grandson",
  "ex": "Die Oma freut sich über ein Foto von ihrem Enkel.",
  "ar": "الحفيد"
 },
 {
  "id": "v85",
  "thema": "andere wichtige Wörter und Wendungen",
  "aufgabe": "8b",
  "type": "noun",
  "de": "die Enkelin, -nen",
  "speak": "die Enkelin, die Enkelinnen",
  "en": "granddaughter",
  "ex": "Unsere Enkelin ruft uns am Wochenende per Video an.",
  "ar": "الحفيدة"
 },
 {
  "id": "v86",
  "thema": "andere wichtige Wörter und Wendungen",
  "aufgabe": "12c",
  "type": "noun",
  "de": "die Freundschaft, -en",
  "speak": "die Freundschaft, die Freundschaften",
  "en": "friendship",
  "ex": "Im Film geht es um eine besondere Freundschaft.",
  "ar": "الصداقة"
 },
 {
  "id": "v87",
  "thema": "andere wichtige Wörter und Wendungen",
  "aufgabe": "12b",
  "type": "noun",
  "de": "die Kindheit (Sg.)",
  "speak": "die Kindheit",
  "en": "childhood",
  "ex": "Der Film beschreibt Hape Kerkelings Kindheit.",
  "ar": "الطفولة"
 },
 {
  "id": "v88",
  "thema": "andere wichtige Wörter und Wendungen",
  "aufgabe": "12b",
  "type": "noun",
  "de": "das Schicksal, -e",
  "speak": "das Schicksal, die Schicksale",
  "en": "fate / destiny",
  "ex": "Die Jugendlichen im Film haben ein ähnliches Schicksal.",
  "ar": "المصير"
 },
 {
  "id": "v89",
  "thema": "andere wichtige Wörter und Wendungen",
  "aufgabe": "12b",
  "type": "noun",
  "de": "die Sorge, -n (Sorgen haben)",
  "speak": "die Sorge, die Sorgen",
  "en": "worry / concern",
  "ex": "Sie macht sich Sorgen um ihren Sohn.",
  "ar": "القلق"
 },
 {
  "id": "v90",
  "thema": "andere wichtige Wörter und Wendungen",
  "aufgabe": "12b",
  "type": "verb",
  "de": "sterben, er stirbt, ist gestorben",
  "speak": "sterben, er stirbt, ist gestorben",
  "en": "to die",
  "ex": "Seine Mutter stirbt leider viel zu jung.",
  "ar": "يموت"
 },
 {
  "id": "v91",
  "thema": "andere wichtige Wörter und Wendungen",
  "aufgabe": "12c",
  "type": "adj",
  "de": "tot",
  "speak": "tot",
  "en": "dead",
  "ex": "Im Krimi ist am Anfang jemand tot.",
  "ar": "ميت"
 },
 {
  "id": "v92",
  "thema": "andere wichtige Wörter und Wendungen",
  "aufgabe": "6a",
  "type": "noun",
  "de": "das Tier, -e",
  "speak": "das Tier, die Tiere",
  "en": "animal",
  "ex": "Lars macht am liebsten Fotos von Tieren.",
  "ar": "الحيوان"
 },
 {
  "id": "v93",
  "thema": "andere wichtige Wörter und Wendungen",
  "aufgabe": "8b",
  "type": "other",
  "de": "manche, mancher",
  "speak": "manche",
  "en": "some",
  "ex": "Manche Leute teilen jede Aktivität mit.",
  "ar": "بعض"
 },
 {
  "id": "v94",
  "thema": "andere wichtige Wörter und Wendungen",
  "aufgabe": "8c",
  "type": "other",
  "de": "mehrmals",
  "speak": "mehrmals",
  "en": "several times",
  "ex": "Lesen Sie lange Texte am besten mehrmals.",
  "ar": "مرات عديدة"
 },
 {
  "id": "v95",
  "thema": "andere wichtige Wörter und Wendungen",
  "aufgabe": "12b",
  "type": "other",
  "de": "plötzlich",
  "speak": "plötzlich",
  "en": "suddenly",
  "ex": "Nach einem Unfall ist plötzlich alles anders.",
  "ar": "فجأة"
 },
 {
  "id": "v96",
  "thema": "andere wichtige Wörter und Wendungen",
  "aufgabe": "13b",
  "type": "other",
  "de": "überhaupt (Das hat mir überhaupt nicht gefallen.)",
  "speak": "überhaupt",
  "en": "at all",
  "ex": "Der Film hat mir überhaupt nicht gefallen.",
  "ar": "على الإطلاق"
 },
 {
  "id": "v97",
  "thema": "andere wichtige Wörter und Wendungen",
  "aufgabe": "6a",
  "type": "other",
  "de": "unbedingt",
  "speak": "unbedingt",
  "en": "definitely / absolutely",
  "ex": "Ich wollte unbedingt Fotograf werden.",
  "ar": "بالتأكيد"
 },
 {
  "id": "v98",
  "thema": "andere wichtige Wörter und Wendungen",
  "aufgabe": "13c",
  "type": "other",
  "de": "zuletzt",
  "speak": "zuletzt",
  "en": "last / most recently",
  "ex": "Welchen Film haben Sie zuletzt gesehen?",
  "ar": "في النهاية"
 },
 {
  "id": "v99",
  "thema": "Medien und Geräte",
  "aufgabe": "1a",
  "type": "verb",
  "de": "runter|laden, er lädt runter, hat runtergeladen",
  "speak": "runterladen",
  "en": "download",
  "ar": "ينزّل، يحمّل",
  "ex": "Ich lade Songs runter."
 },
 {
  "id": "v100",
  "thema": "Medien und Geräte",
  "aufgabe": "1a",
  "type": "noun",
  "de": "die VR-Brille, -n",
  "speak": "die VR-Brille, die VR-Brillen",
  "en": "VR headset",
  "ar": "نظارة الواقع الافتراضي",
  "ex": "Ich möchte eine VR-Brille ausprobieren."
 },
 {
  "id": "v101",
  "thema": "Medien und Geräte",
  "aufgabe": "1b",
  "type": "noun",
  "de": "die Smartwatch, -es",
  "speak": "die Smartwatch, die Smartwatches",
  "en": "smartwatch",
  "ar": "الساعة الذكية",
  "ex": "Die Smartwatch ist so teuer wie das Smartphone."
 },
 {
  "id": "v102",
  "thema": "Dinge vergleichen",
  "aufgabe": "4c",
  "type": "noun",
  "de": "der Komparativ, -e",
  "speak": "der Komparativ, die Komparative",
  "en": "comparative",
  "ar": "المقارنة، صيغة المقارنة",
  "ex": "Leichter ist der Komparativ von leicht."
 },
 {
  "id": "v103",
  "thema": "Dinge vergleichen",
  "aufgabe": "5a",
  "type": "other",
  "de": "so (Vergleich)",
  "speak": "so",
  "en": "as",
  "ar": "كذا، كذلك",
  "ex": "Der Laptop ist nicht so leicht wie das Tablet."
 },
 {
  "id": "v104",
  "thema": "über Arbeit sprechen",
  "aufgabe": "6a",
  "type": "noun",
  "de": "das Shooting, -s",
  "speak": "das Shooting, die Shootings",
  "en": "photo shoot",
  "ar": "التصوير",
  "ex": "Lars hat ein Shooting."
 },
 {
  "id": "v105",
  "thema": "über Arbeit sprechen",
  "aufgabe": "6a",
  "type": "other",
  "de": "so (Folge)",
  "speak": "so",
  "en": "in this way",
  "ar": "هكذا، ولذلك",
  "ex": "Ich bin gerne draußen und so bekomme ich auch wieder Ideen für Projekte."
 },
 {
  "id": "v106",
  "thema": "über Arbeit sprechen",
  "aufgabe": "6a",
  "type": "other",
  "de": "so ein, so eine",
  "speak": "so ein",
  "en": "such a",
  "ar": "مثل هذا، مثل هذه",
  "ex": "So ein Projekt macht Spaß."
 },
 {
  "id": "v107",
  "thema": "über Arbeit sprechen",
  "aufgabe": "6b",
  "type": "noun",
  "de": "der Superlativ, -e",
  "speak": "der Superlativ, die Superlative",
  "en": "superlative",
  "ar": "المرتبة العليا في أفعل التفضيل",
  "ex": "Am besten ist der Superlativ von gut."
 },
 {
  "id": "v108",
  "thema": "über Arbeit sprechen",
  "aufgabe": "6d",
  "type": "noun",
  "de": "das Dings (Sg.)",
  "speak": "das Dings",
  "en": "thingy",
  "ar": "الشيء، الأمر",
  "ex": "Wie heißt dieses Dings noch mal?"
 },
 {
  "id": "v109",
  "thema": "über Arbeit sprechen",
  "aufgabe": "7",
  "type": "noun",
  "de": "die Grammatikaufgabe, -n",
  "speak": "die Grammatikaufgabe, die Grammatikaufgaben",
  "en": "grammar exercise",
  "ar": "واجب في قواعد اللغة",
  "ex": "Wer macht am liebsten Grammatikaufgaben?"
 },
 {
  "id": "v110",
  "thema": "Meinung äußern",
  "aufgabe": "8b",
  "type": "other",
  "de": "ganz",
  "speak": "ganz",
  "en": "quite",
  "ar": "بالكامل، كلّ",
  "ex": "Ich habe ganz viele Likes bekommen."
 },
 {
  "id": "v111",
  "thema": "Meinung äußern",
  "aufgabe": "8b",
  "type": "noun",
  "de": "das Käsebrot, -e",
  "speak": "das Käsebrot, die Käsebrote",
  "en": "cheese sandwich",
  "ar": "سندوتش الجبنة",
  "ex": "Ich esse ein Käsebrot."
 },
 {
  "id": "v112",
  "thema": "Meinung äußern",
  "aufgabe": "8b",
  "type": "noun",
  "de": "der Like, -s",
  "speak": "der Like, die Likes",
  "en": "like",
  "ar": "زر الإعجاب على مواقع التواصل الاجتماعي",
  "ex": "Ich habe ganz viele Likes bekommen."
 },
 {
  "id": "v113",
  "thema": "Meinung äußern",
  "aufgabe": "8b",
  "type": "verb",
  "de": "sollen, er soll, hat gesollt",
  "speak": "sollen",
  "en": "be supposed to",
  "ar": "ينبغي أن",
  "ex": "Wir sollen heute die Fotos auswählen."
 },
 {
  "id": "v114",
  "thema": "Meinung äußern",
  "aufgabe": "8b",
  "type": "adj",
  "de": "super",
  "speak": "super",
  "en": "great",
  "ar": "رائع، ممتاز",
  "ex": "Sie sind super aktiv."
 },
 {
  "id": "v115",
  "thema": "Meinung äußern",
  "aufgabe": "8c",
  "type": "noun",
  "de": "das Detail, -s",
  "speak": "das Detail, die Details",
  "en": "detail",
  "ar": "أحد التفاصيل",
  "ex": "Ich verstehe nicht jedes Detail."
 },
 {
  "id": "v116",
  "thema": "Meinung äußern",
  "aufgabe": "8c",
  "type": "verb",
  "de": "gehen, es geht, ist gegangen",
  "speak": "gehen",
  "en": "be about",
  "ar": "يدور حول",
  "ex": "Worum geht es im Text?"
 },
 {
  "id": "v117",
  "thema": "Meinung äußern",
  "aufgabe": "8c",
  "type": "other",
  "de": "worum",
  "speak": "worum",
  "en": "what about",
  "ar": "عن ماذا، حول ماذا؟",
  "ex": "Worum geht es im Text?"
 },
 {
  "id": "v118",
  "thema": "Meinung äußern",
  "aufgabe": "10",
  "type": "verb",
  "de": "bleiben, er bleibt, ist geblieben",
  "speak": "bleiben",
  "en": "stay",
  "ar": "يبقى، يظل",
  "ex": "Wir bleiben heute zu Hause."
 },
 {
  "id": "v119",
  "thema": "Aktivitäten mit Medien",
  "aufgabe": "11a",
  "type": "noun",
  "de": "die Web-Adresse, -n",
  "speak": "die Web-Adresse, die Web-Adressen",
  "en": "web address",
  "ar": "عنوان الويب، عنوان الإنترنت",
  "ex": "Welche Web-Adresse hören Sie?"
 },
 {
  "id": "v120",
  "thema": "Aktivitäten mit Medien",
  "aufgabe": "11c",
  "type": "noun",
  "de": "der Anfangsbuchstabe, -n",
  "speak": "der Anfangsbuchstabe, die Anfangsbuchstaben",
  "en": "first letter",
  "ar": "الحرف الأول",
  "ex": "B ist der Anfangsbuchstabe von Buch."
 },
 {
  "id": "v121",
  "thema": "Aktivitäten mit Medien",
  "aufgabe": "11c",
  "type": "noun",
  "de": "der/die Letzte, -n",
  "speak": "der Letzte, die Letzten",
  "en": "last person",
  "ar": "الشخص الأخير",
  "ex": "Der Letzte schreibt das Wort an die Tafel."
 },
 {
  "id": "v122",
  "thema": "Aktivitäten mit Medien",
  "aufgabe": "11c",
  "type": "noun",
  "de": "die Runde, -n",
  "speak": "die Runde, die Runden",
  "en": "round",
  "ar": "الجولة، الدورة",
  "ex": "Dann beginnt eine neue Runde."
 },
 {
  "id": "v123",
  "thema": "Aktivitäten mit Medien",
  "aufgabe": "11c",
  "type": "verb",
  "de": "weiter|flüstern",
  "speak": "weiterflüstern",
  "en": "whisper to the next person",
  "ar": "يواصل الهمس في الأذن",
  "ex": "Sie flüstert das Wort weiter."
 },
 {
  "id": "v124",
  "thema": "Kino und Filme",
  "aufgabe": "12b",
  "type": "noun",
  "de": "die Autobiografie, -n",
  "speak": "die Autobiografie, die Autobiografien",
  "en": "autobiography",
  "ar": "السيرة الذاتية",
  "ex": "Der Film erzählt die Geschichte aus Hape Kerkelings Autobiografie."
 },
 {
  "id": "v125",
  "thema": "Kino und Filme",
  "aufgabe": "12b",
  "type": "noun",
  "de": "das Band, -̈er",
  "speak": "das Band, die Bänder",
  "en": "ribbon",
  "ar": "الشريط",
  "ex": "Kennst du den Film „Der Club der roten Bänder“?"
 },
 {
  "id": "v126",
  "thema": "Kino und Filme",
  "aufgabe": "12b",
  "type": "noun",
  "de": "der Entertainer, -",
  "speak": "der Entertainer, die Entertainer",
  "en": "entertainer",
  "ar": "الفنان الترفيهي",
  "ex": "Hape Kerkeling ist Entertainer."
 },
 {
  "id": "v127",
  "thema": "Kino und Filme",
  "aufgabe": "12b",
  "type": "noun",
  "de": "die Entertainerin, -nen",
  "speak": "die Entertainerin, die Entertainerinnen",
  "en": "female entertainer",
  "ar": "الفنانة الترفيهية",
  "ex": "Sie arbeitet als Entertainerin."
 },
 {
  "id": "v128",
  "thema": "Kino und Filme",
  "aufgabe": "12b",
  "type": "noun",
  "de": "die Filmbeschreibung, -en",
  "speak": "die Filmbeschreibung, die Filmbeschreibungen",
  "en": "film description",
  "ar": "وصف الفيلم",
  "ex": "Lesen Sie die Filmbeschreibungen."
 },
 {
  "id": "v129",
  "thema": "Kino und Filme",
  "aufgabe": "12b",
  "type": "other",
  "de": "Tschechien",
  "speak": "Tschechien",
  "en": "Czechia",
  "ar": "دولة التشيك",
  "ex": "Charlie reist nach Tschechien."
 },
 {
  "id": "v130",
  "thema": "Kino und Filme",
  "aufgabe": "12c",
  "type": "noun",
  "de": "die Kurzbeschreibung, -en",
  "speak": "die Kurzbeschreibung, die Kurzbeschreibungen",
  "en": "brief description",
  "ar": "وصف موجز",
  "ex": "Schreiben Sie eine Kurzbeschreibung."
 },
 {
  "id": "v131",
  "thema": "Kino und Filme",
  "aufgabe": "13a",
  "type": "noun",
  "de": "der Kinobesuch, -e",
  "speak": "der Kinobesuch, die Kinobesuche",
  "en": "trip to the cinema",
  "ar": "الذهاب إلى السينما",
  "ex": "Nach dem Kinobesuch sprechen sie über den Film."
 },
 {
  "id": "v132",
  "thema": "Kino und Filme",
  "aufgabe": "13b",
  "type": "noun",
  "de": "die Formulierung, -en",
  "speak": "die Formulierung, die Formulierungen",
  "en": "expression",
  "ar": "الصياغة",
  "ex": "Welche Formulierungen sind positiv?"
 }
];
  const PAGE_MAP = {"kb_1a": 26, "kb_1b": 26, "kb_2a": 26, "kb_2b": 27, "kb_3": 27, "kb_4a": 28, "kb_4b": 28, "kb_4c": 28, "kb_5a": 28, "kb_5b": 28, "kb_6a": 29, "kb_6b": 29, "kb_6c": 29, "kb_6d_e": 29, "kb_7": 29, "kb_8a": 30, "kb_8b": 30, "kb_8c": 30, "kb_9a_b": 31, "kb_9c": 31, "kb_10": 31, "kb_11a": 31, "kb_11b_c": 31, "kb_12a": 32, "kb_12b": 32, "kb_12c_d": 33, "kb_13a": 33, "kb_13b": 33, "kb_13c_f": 33, "kb_14a": 34, "kb_14b_c": 34, "kb_15a_b": 34, "kb_16a_b": 34, "kb_16c_d": 34, "ub_1a": 102, "ub_1b": 102, "ub_2a": 103, "ub_2b": 103, "ub_2c": 103, "ub_3a": 103, "ub_3b": 103, "ub_4a": 104, "ub_4b": 104, "ub_5a": 104, "ub_5b": 105, "ub_5c": 105, "ub_5d": 105, "ub_5e": 105, "ub_6a": 106, "ub_6b": 106, "ub_6c": 106, "ub_7a": 107, "ub_7b": 107, "ub_8a": 107, "ub_8b": 107, "ub_9a": 108, "ub_9b": 108, "ub_9c": 108, "ub_9d": 108, "ub_10a": 109, "ub_10b": 109, "ub_11a": 109, "ub_11b": 109, "ub_12a": 109, "ub_12b": 109, "ub_12c_d": 110, "ub_13a": 110, "ub_13b": 110, "ub_13c": 110, "ub_13d": 110, "ub_r1": 111, "ub_r2": 111, "ub_r3": 111, "ub_lws1": 113, "ub_lws2": 113};
  const tasksById = {};
  const allTasks = [];
  MODULES.forEach(mod => {
    mod.tasks.forEach(t => { t.moduleId = mod.id; t.moduleShort = mod.short; t.bookPage = PAGE_MAP[t.id] || null; tasksById[t.id] = t; allTasks.push(t); });
  });
  const kbPages = [
 {
  "page": 26,
  "word": "sechsundzwanzig",
  "side": "even",
  "topic": "Immer online?",
  "tasks": [
   "kb_1a",
   "kb_1b",
   "kb_2a"
  ],
  "img": "assets/kap3_v2/bg/kb26.webp"
 },
 {
  "page": 27,
  "word": "siebenundzwanzig",
  "side": "odd",
  "topic": "Aktivitäten mit dem Handy",
  "tasks": [
   "kb_2b",
   "kb_3"
  ],
  "img": "assets/kap3_v2/bg/kb27.webp"
 },
 {
  "page": 28,
  "word": "achtundzwanzig",
  "side": "even",
  "topic": "Was ist besser?",
  "tasks": [
   "kb_4a",
   "kb_4b",
   "kb_4c",
   "kb_5a",
   "kb_5b"
  ],
  "img": "assets/kap3_v2/bg/kb28.webp"
 },
 {
  "page": 29,
  "word": "neunundzwanzig",
  "side": "odd",
  "topic": "Das mache ich am liebsten.",
  "tasks": [
   "kb_6a",
   "kb_6b",
   "kb_6c",
   "kb_6d_e",
   "kb_7"
  ],
  "img": "assets/kap3_v2/bg/kb29.webp"
 },
 {
  "page": 30,
  "word": "dreißig",
  "side": "even",
  "topic": "Meine Meinung ist …",
  "tasks": [
   "kb_8a",
   "kb_8b",
   "kb_8c"
  ],
  "img": "assets/kap3_v2/bg/kb30.webp"
 },
 {
  "page": 31,
  "word": "einunddreißig",
  "side": "odd",
  "topic": "Nebensätze mit dass",
  "tasks": [
   "kb_9a_b",
   "kb_9c",
   "kb_10",
   "kb_11a",
   "kb_11b_c"
  ],
  "img": "assets/kap3_v2/bg/kb31.webp"
 },
 {
  "page": 32,
  "word": "zweiunddreißig",
  "side": "even",
  "topic": "Kino! Kino!",
  "tasks": [
   "kb_12a",
   "kb_12b"
  ],
  "img": "assets/kap3_v2/bg/kb32.webp"
 },
 {
  "page": 33,
  "word": "dreiunddreißig",
  "side": "odd",
  "topic": "Über Filme sprechen",
  "tasks": [
   "kb_12c_d",
   "kb_13a",
   "kb_13b",
   "kb_13c_f"
  ],
  "img": "assets/kap3_v2/bg/kb33.webp"
 },
 {
  "page": 34,
  "word": "vierunddreißig",
  "side": "even",
  "topic": "Die Netzwerk-WG",
  "tasks": [
   "kb_14a",
   "kb_14b_c",
   "kb_15a_b",
   "kb_16a_b",
   "kb_16c_d"
  ],
  "img": "assets/kap3_v2/bg/kb34.webp"
 },
 {
  "page": 35,
  "word": "fünfunddreißig",
  "side": "odd",
  "topic": "Kurz und klar",
  "tasks": [],
  "img": "assets/kap3_v2/bg/kb35.webp"
 }
];
  const ubPages = [
 {
  "page": 102,
  "word": "einhundertzwei",
  "side": "even",
  "topic": "Über Medien sprechen",
  "tasks": [
   "ub_1a",
   "ub_1b"
  ],
  "img": "assets/kap3_v2/bg/ub102.webp"
 },
 {
  "page": 103,
  "word": "einhundertdrei",
  "side": "odd",
  "topic": "Nachrichten",
  "tasks": [
   "ub_2a",
   "ub_2b",
   "ub_2c",
   "ub_3a",
   "ub_3b"
  ],
  "img": "assets/kap3_v2/bg/ub103.webp"
 },
 {
  "page": 104,
  "word": "einhundertvier",
  "side": "even",
  "topic": "Was ist besser?",
  "tasks": [
   "ub_4a",
   "ub_4b",
   "ub_5a"
  ],
  "img": "assets/kap3_v2/bg/ub104.webp"
 },
 {
  "page": 105,
  "word": "einhundertfünf",
  "side": "odd",
  "topic": "Vergleiche mit als und wie",
  "tasks": [
   "ub_5b",
   "ub_5c",
   "ub_5d",
   "ub_5e"
  ],
  "img": "assets/kap3_v2/bg/ub105.webp"
 },
 {
  "page": 106,
  "word": "einhundertsechs",
  "side": "even",
  "topic": "Das mache ich am liebsten.",
  "tasks": [
   "ub_6a",
   "ub_6b",
   "ub_6c"
  ],
  "img": "assets/kap3_v2/bg/ub106.webp"
 },
 {
  "page": 107,
  "word": "einhundertsieben",
  "side": "odd",
  "topic": "Ein Interview machen",
  "tasks": [
   "ub_7a",
   "ub_7b",
   "ub_8a",
   "ub_8b"
  ],
  "img": "assets/kap3_v2/bg/ub107.webp"
 },
 {
  "page": 108,
  "word": "einhundertacht",
  "side": "even",
  "topic": "Meine Meinung ist …",
  "tasks": [
   "ub_9a",
   "ub_9b",
   "ub_9c",
   "ub_9d"
  ],
  "img": "assets/kap3_v2/bg/ub108.webp"
 },
 {
  "page": 109,
  "word": "einhundertneun",
  "side": "odd",
  "topic": "Kino! Kino!",
  "tasks": [
   "ub_10a",
   "ub_10b",
   "ub_11a",
   "ub_11b",
   "ub_12a",
   "ub_12b"
  ],
  "img": "assets/kap3_v2/bg/ub109.webp"
 },
 {
  "page": 110,
  "word": "einhundertzehn",
  "side": "even",
  "topic": "Filme und Schauspieler",
  "tasks": [
   "ub_12c_d",
   "ub_13a",
   "ub_13b",
   "ub_13c",
   "ub_13d"
  ],
  "img": "assets/kap3_v2/bg/ub110.webp"
 },
 {
  "page": 111,
  "word": "einhundertelf",
  "side": "odd",
  "topic": "Das kann ich nach Kapitel 3",
  "tasks": [
   "ub_r1",
   "ub_r2",
   "ub_r3"
  ],
  "img": "assets/kap3_v2/bg/ub111.webp"
 },
 {
  "page": 112,
  "word": "einhundertzwölf",
  "side": "even",
  "topic": "Lernwortschatz",
  "tasks": [],
  "img": "assets/kap3_v2/bg/ub112.webp"
 },
 {
  "page": 113,
  "word": "einhundertdreizehn",
  "side": "odd",
  "topic": "Lernwortschatz",
  "tasks": [
   "ub_lws1",
   "ub_lws2"
  ],
  "img": "assets/kap3_v2/bg/ub113.webp"
 }
];
  window.BOOK_CHAPTER_DATA = {
    config: CHAPTER_CONFIG, audioTracks: AUDIO_TRACKS, videoScenes: VIDEO_SCENES,
    grammarCards: GRAMMAR_CARDS, redemittelCards: REDEMITTEL_CARDS, modules: MODULES,
    tasksById, allTasks, vocabData: VOCAB_DATA, onlineExercises: ONLINE_EXERCISES,
    extraMedia: EXTRA_MEDIA, kbPages, ubPages
  };
})();
