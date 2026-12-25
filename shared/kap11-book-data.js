/* Netzwerk neu A2 · Kapitel 11 "Wie die Zeit vergeht!" — chapter data (v2 engine). Same task ids and storage key as the classic "Kapitel 11.html". */
(() => {
  "use strict";
  const CHAPTER_CONFIG = {
 "nr": 11,
 "title": "Wie die Zeit vergeht!",
 "storageKey": "netzwerk_interactive_kap11_v1",
 "backupName": "netzwerk_neu_a2_kapitel11_backup.json",
 "mediaSubtitle": "5 Kursbuch-Tracks, 6 Übungsbuch-Tracks (mit offiziellen Transkripten), die Video-Szenen 29 bis 31 der Netzwerk-WG und Phonetik-Clip 4",
 "kbAudioTitle": "Kursbuch Audio-Tracks (KB 2.42 – 2.46)",
 "kbAudioSub": "Original Klett Audios · offizielle Transkripte",
 "ubAudioTitle": "Übungsbuch Audio-Tracks (ÜB 2.33 – 2.38)",
 "ubAudioSub": "Original Klett Audios · offizielle Transkripte",
 "videoTitle": "Die Netzwerk-WG · Video-Szenen 29 bis 31 (KB S. 60)",
 "kkSub": "Redemittel und Grammatik aus Kursbuch S. 61 und Übungsbuch R1–R3 (S. 139) auf einen Blick",
 "vocabSub": "Offizielle Wortliste (ÜB Lernwortschatz S. 140–141)",
 "canDoItems": [
  {
   "id": "c1",
   "txt": "Ich kann über Lebensphasen und Aktivitäten in der Vergangenheit berichten (als, mit … Jahren)."
  },
  {
   "id": "c2",
   "txt": "Ich kann Aussagen über Zeitprobleme verstehen und eigene Wünsche mit Konjunktiv II + „gern“ äußern (hätte, wäre, würde)."
  },
  {
   "id": "c3",
   "txt": "Ich kann Ratschläge geben (sollte, könnte, würde) und höfliche Bitten formulieren."
  },
  {
   "id": "c4",
   "txt": "Ich kann gemeinsam etwas planen (Vorschläge, Gegenvorschläge, Bitten, Zusagen/Absagen)."
  },
  {
   "id": "c5",
   "txt": "Ich kann Verben mit Präpositionen und die passenden W-Fragen („wo(r)-“ vs. „Präposition + wen/wem“) sicher anwenden."
  },
  {
   "id": "c6",
   "txt": "Ich kann Texte über ein einfaches Leben erschließen und über Sprichwörter zum Thema Zeit sprechen."
  }
 ],
 "coverTopic": "Auftakt: Wie die Zeit vergeht!",
 "pageImages": true,
 "specialPages": {
  "kurzKlar": {
   "src": "KB",
   "page": 61
  },
  "rueckblick": {
   "src": "UB",
   "page": 139
  },
  "lernwortschatz": {
   "src": "UB",
   "pages": [
    140,
    141
   ]
  }
 }
};
  const AUDIO_TRACKS = {
 "kb_2_42": {
  "id": "kb_2_42",
  "source": "KB",
  "code": "KB 2.42",
  "title": "Michael Klein erzählt seinem Enkel",
  "dur": "03:50",
  "src": "assets/audio/NWn_A2_KB_Audio_2-042.mp3",
  "transcript": [
   {
    "sp": "Enkel",
    "txt": "Opa, sag mal, als du 10 warst, da bist du doch auch in die Schule gegangen?"
   },
   {
    "sp": "Opa",
    "txt": "Ja, klar. Genauso wie du jetzt. Nur hatten wir kaum Hausaufgaben und lernen musste ich auch nicht viel."
   },
   {
    "sp": "Enkel",
    "txt": "Echt? Warum muss ich dann Hausaufgaben machen?"
   },
   {
    "sp": "Opa",
    "txt": "Na, wir hatten vielleicht nicht viele Hausaufgaben, aber ich musste zu Hause immer viel helfen."
   },
   {
    "sp": "Opa",
    "txt": "Das war so 1960, meine Mutter hatte doch einen kleinen Kiosk und da habe ich mitgeholfen. Das habe ich wirklich gern gemacht!"
   },
   {
    "sp": "Opa",
    "txt": "Und wenn ich frei hatte, dann war ich mit meinen Freunden draußen und wir haben zusammen gespielt."
   },
   {
    "sp": "Opa",
    "txt": "Manchmal waren wir den ganzen Nachmittag unterwegs – und das alles ohne Handy und so."
   },
   {
    "sp": "Enkel",
    "txt": "Und als du älter warst?"
   },
   {
    "sp": "Opa",
    "txt": "Mit so 16, 17 Jahren hat mich eigentlich nur Musik interessiert. Da waren grade die Beatles total beliebt und ich war oft auf Konzerten."
   },
   {
    "sp": "Opa",
    "txt": "1966 war ich sogar auf einem Beatles-Konzert … Das war toll!"
   },
   {
    "sp": "Opa",
    "txt": "Nach der Schule habe ich dann auch das Studium angefangen, aber die ersten Jahre hat mich das nicht besonders interessiert."
   },
   {
    "sp": "Opa",
    "txt": "Mit Anfang 20 waren meine Freunde und ich viel lieber mit unserem VW-Bus unterwegs – und Oma war da auch schon dabei. Wir haben uns nämlich 1972 an der Uni kennengelernt!"
   },
   {
    "sp": "Enkel",
    "txt": "So lange kennt ihr euch schon?"
   },
   {
    "sp": "Opa",
    "txt": "Ja, genau."
   },
   {
    "sp": "Oma",
    "txt": "Oh ja, wir haben viele Seminare zusammen gemacht."
   },
   {
    "sp": "Enkel",
    "txt": "Und habt ihr dann auch gleich geheiratet?"
   },
   {
    "sp": "Oma",
    "txt": "Also nicht gleich, aber schon bald, warum auch nicht? Wir wollten beide eine Familie. Zuerst haben wir beide noch gearbeitet, aber mit den Kindern bin ich dann zehn Jahre zu Hause geblieben."
   },
   {
    "sp": "Opa",
    "txt": "Das war damals in den Achtzigern noch öfter so. Ich habe nur am Wochenende geholfen und manchmal abends."
   },
   {
    "sp": "Oma",
    "txt": "Ja, leider. Und am Wochenende wollte Opa immer Ausflüge machen. Wir hatten manchmal gar keine Lust, aber Opa wollte was Schönes erleben."
   },
   {
    "sp": "Opa",
    "txt": "Na, euch hat es doch auch Spaß gemacht!"
   },
   {
    "sp": "Oma",
    "txt": "Ja, ja. Nur dein Vater hatte andere Pläne, als er ein Teenager war."
   },
   {
    "sp": "Enkel",
    "txt": "Echt? Jetzt will er immer mit uns Ausflüge machen …"
   },
   {
    "sp": "Opa",
    "txt": "Ja, ja. Als dein Papa und dein Onkel dann groß waren, haben Oma und ich beide viel gearbeitet."
   },
   {
    "sp": "Opa",
    "txt": "Wir waren Ende 40 und da sind gerade Computer neu gewesen, das war eine spannende Zeit. Mir hat die Arbeit mit Computern sofort total Spaß gemacht!"
   },
   {
    "sp": "Enkel",
    "txt": "Und seit wann arbeitet ihr nicht mehr?"
   },
   {
    "sp": "Oma",
    "txt": "Seit fünf Jahren!"
   },
   {
    "sp": "Opa",
    "txt": "Aber Oma will nicht, dass ich die ganze Zeit zu Hause bin, …, deshalb spiele ich wieder Gitarre. Du kennst doch meine Band!"
   },
   {
    "sp": "Enkel",
    "txt": "Ja, klar! Und was machst du jetzt eigentlich am liebsten?"
   },
   {
    "sp": "Opa",
    "txt": "Jetzt? In dieser Sekunde? Sitze ich am liebsten mit dir und Oma im Garten und unterhalte mich mit euch. Komm, ich zeig dir …"
   }
  ]
 },
 "kb_2_43": {
  "id": "kb_2_43",
  "source": "KB",
  "code": "KB 2.43",
  "title": "Stress, Stress, Stress — Straßenumfrage",
  "dur": "02:51",
  "src": "assets/audio/NWn_A2_KB_Audio_2-043.mp3",
  "transcript": [
   {
    "sp": "Moderation",
    "txt": "Stress, Stress, Stress. Sie kennen das, liebe Hörerinnen und Hörer. Wir hätten alle gern mehr Zeit, aber es gibt immer was zu tun."
   },
   {
    "sp": "Moderation",
    "txt": "Wir haben uns mal umgehört, warum viele Leute keine Zeit haben und wofür sie gern mehr Zeit hätten."
   },
   {
    "sp": "Antonia Adams",
    "txt": "Ja, also, Zeit habe ich sehr wenig. Ich bin Krankenschwester und arbeite oft auch in der Nacht oder am Wochenende."
   },
   {
    "sp": "Antonia Adams",
    "txt": "Wenn ich dann nach Hause komme, muss ich natürlich erst mal schlafen. Mein Mann hat ganz normale Arbeitszeiten. Wir haben also wirklich wenig gemeinsame Zeit."
   },
   {
    "sp": "Antonia Adams",
    "txt": "Außerdem haben wir drei Kinder. Die Organisation von unserem Alltag ist oft ganz schön schwierig."
   },
   {
    "sp": "Antonia Adams",
    "txt": "Ich würde gern mal wieder mit meinem Mann ins Kino oder ins Theater gehen … oder zum Wandern in die Berge. Aber für Hobbys bleibt im Moment einfach keine Zeit, leider."
   },
   {
    "sp": "Antonia Adams",
    "txt": "Ich würde auch gern mehr lesen, aber meistens bin ich zu müde, wenn ich zu Hause bin."
   },
   {
    "sp": "Dennis Unger",
    "txt": "Ich habe ein kleines Geschäft in der Innenstadt. Ich mache da alles allein."
   },
   {
    "sp": "Dennis Unger",
    "txt": "Tagsüber stehe ich im Geschäft und verkaufe und am Abend muss ich noch die Büroarbeit machen, also Bestellungen, Rechnungen usw."
   },
   {
    "sp": "Dennis Unger",
    "txt": "Da bleibt natürlich nicht mehr viel Zeit übrig. Ich komme meistens erst abends um neun nach Hause."
   },
   {
    "sp": "Dennis Unger",
    "txt": "Richtig frei habe ich nur am Sonntag und dann bin ich meistens so müde, dass ich gar nichts mache. Ich würde gern mehr Sport machen, mich mehr bewegen."
   },
   {
    "sp": "Dennis Unger",
    "txt": "Das wäre auch für meine Gesundheit besser. Ja, ich hätte wirklich gern mehr Zeit."
   },
   {
    "sp": "Dennis Unger",
    "txt": "Ich würde gern mehr mit meinen Freunden machen, auch mal unter der Woche, einfach mehr Zeit mit ihnen verbringen."
   },
   {
    "sp": "Saskia Lorenz",
    "txt": "Tja, mehr Zeit wäre schön! Aber wie soll das gehen? Ich bin Studentin und ich arbeite halbtags in einem Büro."
   },
   {
    "sp": "Saskia Lorenz",
    "txt": "Also, wenn ich nicht arbeite, bin ich an der Uni oder ich muss lernen. Ich wäre gern schon mit meinem Studium fertig."
   },
   {
    "sp": "Saskia Lorenz",
    "txt": "Dann hätte ich mehr Zeit für andere Dinge, zum Beispiel Reisen. Ich würde gern öfter verreisen, auch mal nur für ein Wochenende in andere Städte."
   },
   {
    "sp": "Saskia Lorenz",
    "txt": "Und wenn ich mehr Zeit hätte, dann hätte ich auch gern einen Hund. Dann würde ich auch mehr spazieren gehen."
   },
   {
    "sp": "Moderation",
    "txt": "Ja, die liebe Zeit. Warum haben Sie so wenig davon? Und wofür hätten Sie gern mehr Zeit? Rufen Sie uns an unter 0800 4520402."
   }
  ]
 },
 "kb_2_44": {
  "id": "kb_2_44",
  "source": "KB",
  "code": "KB 2.44",
  "title": "Der Kajak-Ausflug — Planung",
  "dur": "02:28",
  "src": "assets/audio/NWn_A2_KB_Audio_2-044.mp3",
  "transcript": [
   {
    "sp": "Mereth",
    "txt": "Ja, das war echt ein toller Tag."
   },
   {
    "sp": "Thilo",
    "txt": "Stimmt. Und diesen Samstag machen wir doch die Kajak-Tour, oder, Linda?"
   },
   {
    "sp": "Linda",
    "txt": "Ja, genau. Ich freue mich schon total auf den Ausflug. Aber wie machen wir es denn genau. Wann wollen wir losfahren? Vielleicht um elf?"
   },
   {
    "sp": "Thilo",
    "txt": "Ne, lieber nicht, das ist so spät. Wollen wir nicht lieber schon um neun Uhr fahren? Dann sind wir so um zehn Uhr da und haben den ganzen Tag Zeit."
   },
   {
    "sp": "Linda",
    "txt": "Okay. Mereth, geht das bei dir?"
   },
   {
    "sp": "Mereth",
    "txt": "Klar, gern. Aber ich hoffe, wir müssen nicht wieder auf dich warten, Thilo! Wie beim letzten Mal!"
   },
   {
    "sp": "Thilo",
    "txt": "Nein, nein, das schaffe ich schon. Also, um neun Uhr, am besten direkt am Bahnhof. Einverstanden?"
   },
   {
    "sp": "Linda",
    "txt": "Ja, das wäre super. Ich habe gerade nachgeschaut: Um 9:18 Uhr fährt der Zug. Denkst du an die Tickets, Thilo? Die wolltest du doch kaufen."
   },
   {
    "sp": "Thilo",
    "txt": "Genau, um die Tickets kümmere ich mich. Linda, könntest du denn beim Bootsverleih anrufen?"
   },
   {
    "sp": "Linda",
    "txt": "Das habe ich schon gemacht und drei Kajaks reserviert. Ben und seine Freundin wollen auch mitkommen. Passt euch das?"
   },
   {
    "sp": "Mereth",
    "txt": "Natürlich. Ich rufe ihn morgen an und bespreche alles mit ihm. Und wer kümmert sich um das Essen? Erinnert ihr euch an den letzten Ausflug?"
   },
   {
    "sp": "Mereth",
    "txt": "Da hat jeder etwas mitgebracht und das war total lecker. Wir könnten das doch wieder so machen, oder?"
   },
   {
    "sp": "Thilo",
    "txt": "Ich finde, Mereths Idee ist super! Ich kann Brote für alle mitbringen. Und Linda, könntest du wieder einen Kuchen backen?"
   },
   {
    "sp": "Linda",
    "txt": "Klar, gern. Was für einen Kuchen wollt ihr denn?"
   },
   {
    "sp": "Mereth",
    "txt": "Am besten deinen Apfelkuchen, der ist immer so gut! Und Thilo, würdest du bitte noch deine Kamera mitnehmen? Du machst immer so schöne Fotos."
   },
   {
    "sp": "Thilo",
    "txt": "Ja, klar. Das wollte ich sowieso. Kommt eigentlich Milan mit?"
   },
   {
    "sp": "Mereth",
    "txt": "Nee, er schafft es leider nicht. Ich habe gestern mit ihm gesprochen. Er hat eine Prüfung und ist echt traurig, dass er nicht mitkommen kann."
   },
   {
    "sp": "Linda",
    "txt": "Das ist wirklich schade!"
   },
   {
    "sp": "Thilo",
    "txt": "Mhm. Dann haben wir alles besprochen, oder? Oder habt ihr noch andere Vorschläge, was wir …?"
   }
  ]
 },
 "kb_2_45": {
  "id": "kb_2_45",
  "source": "KB",
  "code": "KB 2.45",
  "title": "Gut gesagt: Mitleid ausdrücken",
  "dur": "00:41",
  "src": "assets/audio/NWn_A2_KB_Audio_2-045.mp3",
  "transcript": [
   {
    "sp": "○",
    "txt": "Ich muss noch total viel für die Prüfung lernen."
   },
   {
    "sp": "●",
    "txt": "Oh je, du Arme!"
   },
   {
    "sp": "○",
    "txt": "Beim Ausflug hat es die ganze Zeit geregnet."
   },
   {
    "sp": "●",
    "txt": "Oh, schade."
   },
   {
    "sp": "○",
    "txt": "Linda hat ihre Geldbörse verloren."
   },
   {
    "sp": "●",
    "txt": "Mann, das tut mir leid."
   },
   {
    "sp": "○",
    "txt": "Ich habe Kopfschmerzen. Ich glaube, ich kann heute nicht mit ins Kino kommen."
   },
   {
    "sp": "●",
    "txt": "Ach, Mensch, das ist ja blöd!"
   }
  ]
 },
 "kb_2_46": {
  "id": "kb_2_46",
  "source": "KB",
  "code": "KB 2.46",
  "title": "Phonetik: Satzakzent",
  "dur": "00:27",
  "src": "assets/audio/NWn_A2_KB_Audio_2-046.mp3",
  "transcript": [
   {
    "sp": "1.",
    "txt": "Linda möchte mit ihren FREUNDEN einen Ausflug machen."
   },
   {
    "sp": "2.",
    "txt": "Linda möchte mit ihren Freunden einen AUSFLUG machen."
   },
   {
    "sp": "3.",
    "txt": "Sie sind VIER Stunden mit dem Kajak gefahren."
   },
   {
    "sp": "4.",
    "txt": "Sie sind vier Stunden mit dem KAJAK gefahren."
   }
  ]
 },
 "ub_2_33": {
  "id": "ub_2_33",
  "source": "ÜB",
  "code": "ÜB 2.33",
  "title": "Ratschläge (ÜB 5a)",
  "src": "assets/audio/NWn_A2_UeB_Audio_2-033.mp3",
  "transcript": [
   {
    "sp": "1. ○",
    "txt": "Ich habe ständig zu wenig Geld."
   },
   {
    "sp": "1. ●",
    "txt": "Dann würde ich nicht mehr in das teure Fitness-Studio gehen. Außerdem könntest du mit dem Fahrrad ins Büro fahren. Da würdest du auch etwas für deine Gesundheit tun."
   },
   {
    "sp": "2. ○",
    "txt": "Was soll ich tun, Frau Doktor? Ich bin immer so müde."
   },
   {
    "sp": "2. ●",
    "txt": "Sie arbeiten zu viel. Sie sollten ein paar Tage frei nehmen. An Ihrer Stelle würde ich mich auch mehr bewegen."
   },
   {
    "sp": "3. ○",
    "txt": "Ich habe immer zu wenig Zeit."
   },
   {
    "sp": "3. ●",
    "txt": "Sie sollten unbedingt einen Tagesplan machen. Dann könnten Sie kontrollieren, was Sie wirklich gemacht haben und wo Sie Zeit verlieren."
   },
   {
    "sp": "4. ○",
    "txt": "Ich muss so viele Dinge tun. Zu viele!"
   },
   {
    "sp": "4. ●",
    "txt": "Du arbeitest zu viel. Ich würde mir Hilfe holen. Du solltest dringend für deine Firma einen guten Mitarbeiter oder eine Mitarbeiterin suchen."
   },
   {
    "sp": "4. ●",
    "txt": "Dann hättest du mehr Zeit für dich – und für deine Freunde."
   }
  ],
  "dur": "01:13"
 },
 "ub_2_34": {
  "id": "ub_2_34",
  "source": "ÜB",
  "code": "ÜB 2.34",
  "title": "Sprechen im Gespräch A–F (ÜB 8b)",
  "src": "assets/audio/NWn_A2_UeB_Audio_2-034.mp3",
  "transcript": [
   {
    "sp": "○",
    "txt": "Hallo, wie geht’s?"
   },
   {
    "sp": "● (E)",
    "txt": "Gut, und dir?"
   },
   {
    "sp": "○",
    "txt": "Auch gut. Hast du morgen schon was vor? Wir könnten mal wieder schwimmen gehen."
   },
   {
    "sp": "● (D)",
    "txt": "Klar, gern. Aber ich muss bis um sechs arbeiten. Ich kann erst um sieben am Schwimmbad sein."
   },
   {
    "sp": "○",
    "txt": "Ach, schade, abends geht es bei mir leider nicht. Wollen wir uns dann vielleicht am Samstag treffen? Geht das bei dir?"
   },
   {
    "sp": "● (F)",
    "txt": "Ja, das geht. Wenn das Wetter schön ist, können wir vielleicht sogar an den Wannsee fahren."
   },
   {
    "sp": "○",
    "txt": "Ja, das wäre super. Und wann möchtest du losfahren?"
   },
   {
    "sp": "● (C)",
    "txt": "Hm, ich denke so gegen zehn. Passt dir das?"
   },
   {
    "sp": "○",
    "txt": "Ja, das ist gut. Wo treffen wir uns?"
   },
   {
    "sp": "● (A)",
    "txt": "An der S-Bahn. Einverstanden?"
   },
   {
    "sp": "○",
    "txt": "Ja, dann bis Samstag um 10 Uhr."
   },
   {
    "sp": "● (B)",
    "txt": "Bis dann, ich freue mich!"
   }
  ],
  "dur": "01:19"
 },
 "ub_2_35": {
  "id": "ub_2_35",
  "source": "ÜB",
  "code": "ÜB 2.35",
  "title": "Aussprache: Satzakzent 1–7 (ÜB 10a)",
  "src": "assets/audio/NWn_A2_UeB_Audio_2-035.mp3",
  "transcript": [
   {
    "sp": "1.",
    "txt": "MEIN Freund Markus hat 100 Euro verloren."
   },
   {
    "sp": "2.",
    "txt": "Mein FREUND Markus hat 100 Euro verloren."
   },
   {
    "sp": "3.",
    "txt": "Mein Freund MARKUS hat 100 Euro verloren."
   },
   {
    "sp": "4.",
    "txt": "Mein Freund Markus HAT 100 Euro verloren."
   },
   {
    "sp": "5.",
    "txt": "Mein Freund Markus hat HUNDERT Euro verloren."
   },
   {
    "sp": "6.",
    "txt": "Mein Freund Markus hat 100 EURO verloren."
   },
   {
    "sp": "7.",
    "txt": "Mein Freund Markus hat 100 Euro VERLOREN."
   }
  ],
  "dur": "00:48"
 },
 "ub_2_36": {
  "id": "ub_2_36",
  "source": "ÜB",
  "code": "ÜB 2.36",
  "title": "Gedicht: „die zeit vergeht“ von Ernst Jandl (ÜB 12c)",
  "src": "assets/audio/NWn_A2_UeB_Audio_2-036.mp3",
  "transcript": [
   {
    "sp": "Gedicht",
    "txt": "die zeit vergeht"
   },
   {
    "sp": "",
    "txt": "lustig"
   },
   {
    "sp": "",
    "txt": "luslustigtig"
   },
   {
    "sp": "",
    "txt": "lusluslustigtigtig"
   },
   {
    "sp": "",
    "txt": "luslusluslustigtigtigtig"
   },
   {
    "sp": "",
    "txt": "lusluslusluslustigtigtigtigtig"
   },
   {
    "sp": "",
    "txt": "luslusluslusluslustigtigtigtigtigtig"
   },
   {
    "sp": "",
    "txt": "lusluslusluslusluslustigtigtigtigtigtigtig"
   },
   {
    "sp": "",
    "txt": "luslusluslusluslusluslustigtigtigtigtigtigtigtig"
   },
   {
    "sp": "",
    "txt": "(Ernst Jandl)"
   }
  ],
  "dur": "00:47"
 },
 "ub_2_37": {
  "id": "ub_2_37",
  "source": "ÜB",
  "code": "ÜB 2.37",
  "title": "Rückblick R1: Zeitprobleme, Person 1",
  "src": "assets/audio/NWn_A2_UeB_Audio_2-037.mp3",
  "transcript": [
   {
    "sp": "Person 1",
    "txt": "Ach, ich habe zu wenig Zeit. Die Arbeit, die Familie, immer will jemand was von mir. Ich habe keine Zeit für mich."
   },
   {
    "sp": "Person 1",
    "txt": "Letztes Jahr ist mein Mann allein mit den Kindern in den Urlaub gefahren und ich sollte mich ausruhen. Aber so allein – das ist nichts für mich."
   },
   {
    "sp": "Person 1",
    "txt": "Ich möchte gemeinsam mit ihnen entspannen. Ich muss einfach weniger machen und meine Zeit besser planen. Dann habe ich jede Woche auch ein bisschen Freizeit."
   }
  ],
  "dur": "00:37"
 },
 "ub_2_38": {
  "id": "ub_2_38",
  "source": "ÜB",
  "code": "ÜB 2.38",
  "title": "Rückblick R1: Zeitprobleme, Person 2",
  "src": "assets/audio/NWn_A2_UeB_Audio_2-038.mp3",
  "transcript": [
   {
    "sp": "Person 2",
    "txt": "Ich arbeite 20 Stunden pro Woche und ich studiere. Das geht eigentlich ganz gut. Aber es gibt ein Problem: Der neue Chef macht oft Stress."
   },
   {
    "sp": "Person 2",
    "txt": "Er sagt, die Arbeit muss nächste Woche fertig sein. Das geht aber nicht, weil ich nicht 40 Stunden arbeite. Für 20 Stunden ist es zu viel."
   },
   {
    "sp": "Person 2",
    "txt": "Ich habe schon ein paar Mal mit dem Chef geredet. Er sagt auch, dass er das Problem versteht und dass es nicht mehr passiert. Aber er ändert sich leider nicht."
   },
   {
    "sp": "Person 2",
    "txt": "Ich muss mir eine andere Arbeit suchen. So geht es nicht weiter."
   }
  ],
  "dur": "00:40"
 }
};
  const VIDEO_SCENES = [
 {
  "id": "vid_29",
  "nr": 29,
  "title": "Träume",
  "ref": "KB 13",
  "lines": [
   {
    "sp": "A · Bea",
    "txt": "Bea muss Koffer und Kisten packen, aber sie würde gern auf dem Bett liegen, schlafen oder draußen spazieren gehen."
   },
   {
    "sp": "B · Max",
    "txt": "Max muss für die Uni lernen, aber er würde gern am Handy spielen oder seine Freundin treffen."
   },
   {
    "sp": "C · Luca",
    "txt": "Luca muss die Wohnung putzen, aber er würde gern Zeitung oder ein Buch lesen und Pizza essen."
   }
  ],
  "src": "assets/videos/NWn_A2_Film_029_UT.mp4",
  "allangoUrl": "https://my.allango.net/product/MAXP-607163?tab=Medien&id=978-3-12-607163-5%2F1022toc20024-2&type=video&assetPage=60",
  "duration": "01:37"
 },
 {
  "id": "vid_30",
  "nr": 30,
  "title": "Annas Tag",
  "ref": "KB 14a",
  "lines": [
   {
    "sp": "Anna",
    "txt": "Hey, hallo. Wie war euer Tag?"
   },
   {
    "sp": "Max",
    "txt": "Na ja. Geht so. Ganz okay. Und bei dir Anna?"
   },
   {
    "sp": "Anna",
    "txt": "Super, ich hatte heute ja frei. Ich war im Park Eis essen, dann hab’ ich gelesen und Pizza gegessen und gerade habe ich noch meine Freundin Clara im Café getroffen."
   },
   {
    "sp": "Bea",
    "txt": "Das klingt ja schön. Du hast es gut."
   }
  ],
  "src": "assets/videos/NWn_A2_Film_030_UT.mp4",
  "allangoUrl": "https://my.allango.net/product/MAXP-607163?tab=Medien&id=978-3-12-607163-5%2F1024toc20026-2&type=video&assetPage=60",
  "duration": "00:36"
 },
 {
  "id": "vid_31",
  "nr": 31,
  "title": "Kommt Zeit, kommt Rat",
  "ref": "KB 12b / 15a–b",
  "lines": [
   {
    "sp": "Bea",
    "txt": "Wie soll ich das eigentlich alles wieder in mein Zimmer bekommen, wenn ich zurückkomme?"
   },
   {
    "sp": "Max",
    "txt": "Kommt Zeit, kommt Rat."
   },
   {
    "sp": "Bea",
    "txt": "Das sagt mein Vater auch immer."
   },
   {
    "sp": "Max",
    "txt": "Morgenstund’ hat Gold im Mund."
   },
   {
    "sp": "Luca",
    "txt": "Das sagt der Richtige. Und der frühe Vogel fängt den Wurm."
   },
   {
    "sp": "Anna",
    "txt": "Oh nein, meine Lieblingstasse!"
   },
   {
    "sp": "Max",
    "txt": "Ach, komm. Es ist doch nur eine Tasse. Und außerdem: Die Zeit heilt alle Wunden."
   },
   {
    "sp": "Anna",
    "txt": "Sag mal, Max, was ist denn mit dir los? So viele Sprichwörter!"
   },
   {
    "sp": "Max",
    "txt": "Na, und? So, ich muss jetzt auch wieder los, denn: Zeit ist Geld."
   }
  ],
  "src": "assets/videos/NWn_A2_Film_031_UT.mp4",
  "allangoUrl": "https://my.allango.net/product/MAXP-607163?tab=Medien&id=978-3-12-607163-5%2F1025toc20027-2&type=video&assetPage=60",
  "duration": "01:39"
 }
];
  const ONLINE_EXERCISES = [
 {
  "id": "ou_1",
  "nr": 1,
  "kbRef": "KB 3a",
  "kbPage": 54,
  "taskId": "kb_3a",
  "title": "Ich hätte gern mehr Zeit!",
  "instruction": "Lesen Sie den Text und wählen Sie: richtig oder falsch? „Ich bin Laurenz und arbeite in einem Hotel. Ich mache dort das Frühstück und bin auch für das Mittagessen zuständig. Meine Arbeitszeiten sind von 06:00 Uhr bis 15:00 Uhr. Ich habe nicht an festen Tagen frei. Am Wochenende muss ich oft arbeiten. Nach der Arbeit hole ich meine Kinder von der Schule ab und verbringe Zeit mit ihnen. Abends bin ich meistens viel zu müde und will mich nur ausruhen. Ich würde gern öfter ins Theater oder in die Oper gehen. Außerdem würde ich gern ein Fernstudium im Bereich Tourismus machen. Aber dafür habe ich im Moment leider keine Zeit.“",
  "type": "select",
  "klettUrl": "https://einstufungstests.klett-sprachen.de/eks/netzwerkneu_a2_k11/",
  "items": [
   {
    "q": "1. Laurenz hat am Samstag frei.",
    "opts": [
     "richtig",
     "falsch"
    ],
    "ans": "falsch"
   },
   {
    "q": "2. Am Nachmittag spielt Laurenz mit seinen Kindern.",
    "opts": [
     "richtig",
     "falsch"
    ],
    "ans": "richtig"
   },
   {
    "q": "3. Laurenz würde gern öfter Konzerte besuchen.",
    "opts": [
     "richtig",
     "falsch"
    ],
    "ans": "falsch"
   },
   {
    "q": "4. Er würde gern Tourismus studieren.",
    "opts": [
     "richtig",
     "falsch"
    ],
    "ans": "richtig"
   }
  ]
 },
 {
  "id": "ou_2",
  "nr": 2,
  "kbRef": "KB 4a",
  "kbPage": 54,
  "taskId": "kb_4a",
  "title": "Konjunktiv II",
  "instruction": "Wählen Sie das passende Verb aus.",
  "type": "select",
  "klettUrl": "https://einstufungstests.klett-sprachen.de/eks/netzwerkneu_a2_k11/",
  "items": [
   {
    "q": "80 % … gern mehr mit Familie/Freunden unternehmen.",
    "opts": [
     "hätten",
     "würden",
     "wären"
    ],
    "ans": "würden"
   },
   {
    "q": "72 % … gern mehr Zeit für Hobbys.",
    "opts": [
     "hätten",
     "würden",
     "wären"
    ],
    "ans": "hätten"
   },
   {
    "q": "47 % … gern mehr Sport machen.",
    "opts": [
     "hätten",
     "würden",
     "wären"
    ],
    "ans": "würden"
   },
   {
    "q": "39 % … gern mehr schlafen.",
    "opts": [
     "hätten",
     "würden",
     "wären"
    ],
    "ans": "würden"
   },
   {
    "q": "20 % … gern mehr in der Natur.",
    "opts": [
     "hätten",
     "würden",
     "wären"
    ],
    "ans": "wären"
   },
   {
    "q": "65 % … gern mehr reisen.",
    "opts": [
     "hätten",
     "würden",
     "wären"
    ],
    "ans": "würden"
   }
  ]
 },
 {
  "id": "ou_3",
  "nr": 3,
  "kbRef": "KB 7c",
  "kbPage": 56,
  "taskId": "kb_7c",
  "title": "Sebastian muss viel tun",
  "instruction": "Ergänzen Sie die richtige Präposition.",
  "type": "wordbank",
  "klettUrl": "https://einstufungstests.klett-sprachen.de/eks/netzwerkneu_a2_k11/",
  "wordBank": [],
  "paragraphs": [
   "Sebastian bereitet sich {{0}} ein Meeting vor.",
   "Außerdem wartet er {{1}} einen wichtigen Anruf.",
   "Er freut sich {{2}} das Wochenende und denkt {{3}} seine Familie.",
   "Er muss noch {{4}} seiner Frau sprechen.",
   "Nach der Arbeit muss er sich {{5}} das Abendessen kümmern."
  ],
  "answers": [
   [
    "auf"
   ],
   [
    "auf"
   ],
   [
    "auf"
   ],
   [
    "an"
   ],
   [
    "mit"
   ],
   [
    "um"
   ]
  ]
 },
 {
  "id": "ou_4",
  "nr": 4,
  "kbRef": "KB 9b",
  "kbPage": 57,
  "taskId": "kb_9b",
  "title": "W-Fragen mit Präposition",
  "instruction": "Welche Frage ist richtig? Wählen Sie aus.",
  "type": "select",
  "klettUrl": "https://einstufungstests.klett-sprachen.de/eks/netzwerkneu_a2_k11/",
  "items": [
   {
    "q": "… – „Ich denke an meine Familie.“",
    "opts": [
     "Woran denkst du?",
     "An wen denkst du?"
    ],
    "ans": "An wen denkst du?"
   },
   {
    "q": "… – „Ich freue mich auf lange Abende draußen.“",
    "opts": [
     "Worauf freust du dich im Sommer?",
     "Auf wen freust du dich im Sommer?"
    ],
    "ans": "Worauf freust du dich im Sommer?"
   },
   {
    "q": "… – „Ich warte auf meine Prüfungsergebnisse.“",
    "opts": [
     "Worauf wartest du?",
     "Auf wen wartest du?"
    ],
    "ans": "Worauf wartest du?"
   },
   {
    "q": "… – „Ich erinnere mich an unseren großen Garten mit Apfelbäumen.“",
    "opts": [
     "Woran erinnerst du dich in deiner Kindheit?",
     "An wen erinnerst du dich in deiner Kindheit?"
    ],
    "ans": "Woran erinnerst du dich in deiner Kindheit?"
   },
   {
    "q": "… – „Ich ärgere mich über meinen Mitbewohner. Er hat mal wieder nicht geputzt.“",
    "opts": [
     "Über wen ärgerst du dich?",
     "Worüber ärgerst du dich?"
    ],
    "ans": "Über wen ärgerst du dich?"
   },
   {
    "q": "… – „Ich interessiere mich für Sprachen.“",
    "opts": [
     "Wofür interessierst du dich?",
     "Für wen interessierst du dich?"
    ],
    "ans": "Wofür interessierst du dich?"
   }
  ]
 }
];
  const EXTRA_MEDIA = {
 "clipsOverview": [
  {
   "label": "Video 29",
   "title": "Träume",
   "kbRef": "KB 13 (passt auch zu KB 3b, S. 54)",
   "src": "KB",
   "page": 60,
   "vidId": "vid_29",
   "allangoUrl": "https://my.allango.net/product/MAXP-607163?tab=Medien&id=978-3-12-607163-5%2F1022toc20024-2&type=video&assetPage=60",
   "duration": "01:37"
  },
  {
   "label": "Video 30",
   "title": "Annas Tag",
   "kbRef": "KB 14a (passt auch zu KB 3b, S. 54)",
   "src": "KB",
   "page": 60,
   "vidId": "vid_30",
   "allangoUrl": "https://my.allango.net/product/MAXP-607163?tab=Medien&id=978-3-12-607163-5%2F1024toc20026-2&type=video&assetPage=60",
   "duration": "00:36"
  },
  {
   "label": "Video 31",
   "title": "Kommt Zeit, kommt Rat",
   "kbRef": "KB 15a–b (passt auch zu KB 12b, S. 59)",
   "src": "KB",
   "page": 60,
   "vidId": "vid_31",
   "allangoUrl": "https://my.allango.net/product/MAXP-607163?tab=Medien&id=978-3-12-607163-5%2F1025toc20027-2&type=video&assetPage=60",
   "duration": "01:39"
  },
  {
   "label": "Phonetik-Clip 04",
   "title": "Satzakzent",
   "kbRef": "KB 10a",
   "src": "KB",
   "page": 57,
   "allangoUrl": "https://my.allango.net/product/MAXP-607163?tab=Medien&id=978-3-12-607163-5%2F1032toc20034&type=video&assetPage=57"
  }
 ],
 "wortschatzModules": [
  {
   "id": "ws11_52",
   "title": "Wortschatz üben · KB 1a",
   "detail": "Klett Flipquiz auf Allango",
   "src": "KB",
   "page": 52,
   "allangoUrl": "https://my.allango.net/product/MAXP-607163?tab=Medien&id=978-3-12-607163-5%2F1927toc20042&type=html&assetPage=52"
  },
  {
   "id": "ws11_56",
   "title": "Wortschatz üben · KB 7c",
   "detail": "Klett Flipquiz auf Allango",
   "src": "KB",
   "page": 56,
   "allangoUrl": "https://my.allango.net/product/MAXP-607163?tab=Medien&id=978-3-12-607163-5%2F1928toc20043&type=html&assetPage=56"
  },
  {
   "id": "ws11_130",
   "title": "Wortschatz üben · ÜB 1b",
   "detail": "Klett Flipquiz auf Allango",
   "src": "UB",
   "page": 130,
   "allangoUrl": "https://my.allango.net/product/MAXP-607163?tab=Medien&id=978-3-12-607163-5%2F1936toc20051&type=html&assetPage=130"
  }
 ],
 "klettDecks": []
};
  const GRAMMAR_CARDS = {
 "g_konj2": {
  "id": "g_konj2",
  "title": "1. Konjunktiv II: Formen",
  "subtitle": "KB S. 54 und S. 61 — Wünsche äußern (immer mit „gern“)",
  "headers": [
   "Person",
   "haben",
   "sein",
   "andere Verben (würde + Infinitiv)"
  ],
  "rows": [
   [
    "ich",
    "hätte",
    "wäre",
    "würde lesen"
   ],
   [
    "du",
    "hättest",
    "wärst",
    "würdest reisen"
   ],
   [
    "er / es / sie",
    "hätte",
    "wäre",
    "würde schlafen"
   ],
   [
    "wir",
    "hätten",
    "wären",
    "würden besuchen / machen"
   ],
   [
    "ihr",
    "hättet",
    "wärt",
    "würdet reisen / unternehmen"
   ],
   [
    "sie / Sie",
    "hätten",
    "wären",
    "würden machen / besuchen"
   ]
  ],
  "notes": [
   "Bei Wünschen mit Konjunktiv II verwendet man immer „gern“: Ich hätte gern mehr Zeit.",
   "Position 2 = Konjunktiv II (hätte, wäre, würde …), Satzende bei „würde“ = Infinitiv."
  ],
  "anhang": [
   {
    "page": 164,
    "img": "assets/kap11_v2/anhang/Anhang_S164.webp"
   }
  ]
 },
 "g_konj2_verw": {
  "id": "g_konj2_verw",
  "title": "2. Konjunktiv II: Verwendung (Bitte, Wunsch, Ratschlag)",
  "subtitle": "KB S. 55 und S. 61 — könnte / sollte / würde",
  "headers": [
   "Funktion",
   "Formen / Signal",
   "Beispielsatz"
  ],
  "rows": [
   [
    "höfliche Bitte",
    "Könntest / Würdest …?",
    "Könntest du mir (bitte) helfen? · Würdest du mir bitte das Buch geben?"
   ],
   [
    "Wunsch",
    "hätte / wäre / würde + gern",
    "Ich hätte gern mehr Zeit. · Ich wäre gern öfter zu Hause."
   ],
   [
    "Ratschlag",
    "würde / sollte / könnte",
    "Ich würde mit dem Chef sprechen. · Du solltest mit der U-Bahn fahren."
   ]
  ],
  "notes": [
   "Typische Einleitungen für Ratschläge: „An deiner Stelle würde ich …“, „Du solltest …“, „Du könntest …“."
  ]
 },
 "g_verben_praep": {
  "id": "g_verben_praep",
  "title": "3. Verben mit Präposition",
  "subtitle": "KB S. 56 und S. 61 — Kasus (Akkusativ oder Dativ) mitlernen",
  "headers": [
   "Verb + Präposition",
   "Kasus",
   "Beispielsatz"
  ],
  "rows": [
   [
    "sich freuen auf",
    "+ Akk.",
    "Wir freuen uns auf dich. (Zukunft)"
   ],
   [
    "sich freuen über",
    "+ Akk.",
    "Er freut sich über die Geschenke. (Gegenwart/Vergangenheit)"
   ],
   [
    "sich erinnern an",
    "+ Akk.",
    "Er erinnert sich an den Ausflug."
   ],
   [
    "sprechen / sich unterhalten mit",
    "+ Dat.",
    "Sie spricht mit mir."
   ],
   [
    "sich kümmern um",
    "+ Akk.",
    "Thilo kümmert sich um die Tickets."
   ],
   [
    "sich vorbereiten auf",
    "+ Akk.",
    "Milan bereitet sich auf eine Prüfung vor."
   ],
   [
    "warten auf · denken an · verzichten auf",
    "+ Akk.",
    "Sie wartet auf Ben. · Er verzichtet auf das Auto."
   ],
   [
    "sich ärgern über · berichten über · sich interessieren für",
    "+ Akk.",
    "Er ärgert sich über die Prüfung. · Sie interessiert sich für Sport."
   ],
   [
    "träumen von · verbringen mit",
    "+ Dat.",
    "Sie träumen von einem Leben auf dem Land."
   ]
  ],
  "notes": [
   "Unterschied (ÜB S. 135): sich freuen auf (Geburtstag morgen) vs. sich freuen über (Geschenke gestern).",
   "Lernen Sie Verb und Präposition immer zusammen mit einem Beispielsatz."
  ],
  "anhang": [
   {
    "page": 164,
    "img": "assets/kap11_v2/anhang/Anhang_S164.webp"
   }
  ]
 },
 "g_wfragen_praep": {
  "id": "g_wfragen_praep",
  "title": "4. W-Fragen mit Präposition",
  "subtitle": "KB S. 57 und S. 61 — wo(r)- vs. Präposition + wen/wem",
  "headers": [
   "Bezug",
   "Bildung",
   "Beispiel und Antwort"
  ],
  "rows": [
   [
    "Dinge und Ereignisse",
    "wo(r) + Präposition",
    "Worüber ärgert sich Milan? – Über die Prüfung."
   ],
   [
    "Präposition beginnt mit Vokal",
    "wo + r + Präposition",
    "Worauf freut sich Milan? – Auf den Ausflug. · Woran denkst du?"
   ],
   [
    "Präposition beginnt mit Konsonant",
    "wo + Präposition",
    "Wofür interessierst du dich? – Für Sport."
   ],
   [
    "Personen",
    "Präposition + wen (Akk.) / wem (Dat.)",
    "Über wen ärgert er sich? – Über Ben. · Mit wem hat Mereth gesprochen? – Mit Ben."
   ]
  ],
  "notes": [
   "Wenn die Präposition mit einem Vokal beginnt (an, auf, über, um), braucht man ein „r“: woran, worauf, worüber, worum."
  ],
  "anhang": [
   {
    "page": 169,
    "img": "assets/kap11_v2/anhang/Anhang_S169.webp"
   }
  ]
 }
};
  const REDEMITTEL_CARDS = {
 "r_wuensche": {
  "id": "r_wuensche",
  "title": "1. Wünsche äußern und Ratschläge geben",
  "groups": [
   {
    "h": "Wünsche äußern (KB S. 61)",
    "list": [
     "Ich wäre gern mehr mit Freunden zusammen.",
     "Wir hätten gern einen Hund.",
     "Er würde gern mehr lesen."
    ]
   },
   {
    "h": "Ratschläge geben (KB S. 61)",
    "list": [
     "Ich würde mit dem Chef sprechen.",
     "Du könntest deinen Kollegen sagen, dass sie leise reden sollen.",
     "Du solltest am Abend das Handy ausschalten.",
     "An deiner Stelle würde ich mit der U-Bahn fahren."
    ]
   }
  ]
 },
 "r_planen": {
  "id": "r_planen",
  "title": "2. Gemeinsam etwas planen",
  "groups": [
   {
    "h": "einen Vorschlag machen",
    "list": [
     "Wir könnten …",
     "Wollen wir …?",
     "Ich habe eine Idee: …"
    ]
   },
   {
    "h": "um etwas bitten",
    "list": [
     "Könntest du …?",
     "Denkst du an …?",
     "Kümmerst du dich um …?",
     "Würdest du bitte …?"
    ]
   },
   {
    "h": "einen Gegenvorschlag machen",
    "list": [
     "Wollen wir nicht lieber …?",
     "Wir könnten doch auch …",
     "Ich habe eine andere Idee.",
     "Vielleicht …"
    ]
   },
   {
    "h": "zustimmen",
    "list": [
     "Klar, gern.",
     "Ich finde, … ist gut.",
     "Ja, das passt!",
     "Ja, das wäre super.",
     "Genau!"
    ]
   },
   {
    "h": "ablehnen",
    "list": [
     "Das finde ich nicht so gut.",
     "Nein, das schaffe ich leider nicht.",
     "Nee, lieber nicht.",
     "Das geht bei mir leider nicht."
    ]
   },
   {
    "h": "nachfragen",
    "list": [
     "Geht das bei dir/euch?",
     "Passt dir/euch das?",
     "Einverstanden?"
    ]
   }
  ]
 },
 "r_mitleid": {
  "id": "r_mitleid",
  "title": "3. Mitleid ausdrücken und Sprichwörter / Redewendungen",
  "groups": [
   {
    "h": "Gut gesagt: Mitleid ausdrücken (KB 9a)",
    "list": [
     "Oh je, du Arme/r!",
     "Mann, das tut mir leid.",
     "Oh, schade.",
     "Ach, Mensch, das ist ja blöd!"
    ]
   },
   {
    "h": "Sprichwörter zum Thema Zeit (KB 12a)",
    "list": [
     "Morgenstund’ hat Gold im Mund.",
     "Was du heute kannst besorgen, das verschiebe nicht auf morgen.",
     "Zeit ist Geld.",
     "Kommt Zeit, kommt Rat.",
     "Die Zeit heilt alle Wunden.",
     "Gut’ Ding will Weile haben."
    ]
   },
   {
    "h": "Redewendungen mit Zeit (ÜB 12b)",
    "list": [
     "Wie die Zeit vergeht!",
     "Das lernst du mit der Zeit.",
     "Mir läuft die Zeit davon.",
     "Dafür nehme ich mir viel Zeit.",
     "Es ist höchste Zeit."
    ]
   }
  ]
 }
};
  const MODULES = [
 {
  "id": "mod1",
  "short": "Einstieg & Lebensphasen",
  "title": "Modul 1 · Einstieg & Lebensphasen",
  "subtitle": "KB S. 52–53 · ÜB S. 130–131",
  "tasks": [
   {
    "id": "kb_1a",
    "source": "KB",
    "badge": "KB 1a",
    "title": "Das Leben von Michael Klein",
    "instruction": "Sehen Sie die Bilder an. Beschreiben Sie das Leben von Michael Klein.",
    "wordBank": [
     "zur Arbeit gehen",
     "mit Freunden zusammen sein",
     "viel Freizeit haben",
     "zu einem Konzert gehen",
     "Musik machen",
     "verreisen",
     "spielen",
     "Zeit mit der Familie verbringen",
     "unterwegs sein"
    ],
    "images": [
     {
      "src": "assets/kap11/kb_1a_baby.webp",
      "caption": "1 Jahr",
      "size": "sm"
     },
     {
      "src": "assets/kap11/kb_1a_10jahre.webp",
      "caption": "10 Jahre",
      "size": "sm"
     },
     {
      "src": "assets/kap11/kb_1a_17jahre.webp",
      "caption": "17 Jahre",
      "size": "sm"
     },
     {
      "src": "assets/kap11/kb_1a_22jahre.webp",
      "caption": "22 Jahre",
      "size": "sm"
     },
     {
      "src": "assets/kap11/kb_1a_34jahre.webp",
      "caption": "34 Jahre",
      "size": "sm"
     },
     {
      "src": "assets/kap11/kb_1a_47jahre.webp",
      "caption": "47 Jahre",
      "size": "sm"
     },
     {
      "src": "assets/kap11/kb_1a_69jahre.webp",
      "caption": "69 Jahre",
      "size": "sm"
     }
    ],
    "type": "writing",
    "promptText": "Mit einem Jahr hat Michael Klein die meiste Zeit gespielt oder geschlafen. Als er zehn war, ist er …",
    "solutionText": "Offene Aufgabe. Beispiel:\n• Mit 1 Jahr hat er die meiste Zeit gespielt oder geschlafen.\n• Als er 10 war, ist er oft mit Freunden zusammen gewesen und hat gespielt.\n• Als er 17 war, ist er zu einem Konzert von den Beatles gegangen.\n• Als er 22 war, ist er viel mit Freunden unterwegs gewesen und verreist.\n• Als er 34 war, hat er viel Zeit mit der Familie verbracht.\n• Als er 47 war, ist er zur Arbeit gegangen.\n• Mit 69 Jahren macht er Musik."
   },
   {
    "id": "kb_1b",
    "source": "KB",
    "badge": "KB 1b",
    "title": "Michael Klein erzählt seinem Enkel",
    "instruction": "Michael Klein erzählt seinem Enkel von seinem Leben. Was hat er wann gern gemacht? Notieren Sie und vergleichen Sie im Kurs.",
    "audioId": "kb_2_42",
    "type": "writing",
    "promptText": "Mit 10 Jahren: …\nMit 17 Jahren: …\nMit 22 Jahren: …\nMit 34 Jahren: …\nMit 47 Jahren: …\nMit 69 Jahren: …\n(Redemittel: Als Michael Klein 10 Jahre alt war, hat er …)",
    "solutionText": "Offizielle Lösung (KB 1b):\n• mit 10 Jahren: seiner Mutter im Kiosk helfen, mit Freunden draußen sein/spielen\n• mit 17 Jahren: Musik hören, die Beatles toll finden, auf ein Beatles-Konzert gehen\n• mit 22 Jahren: mit seinen Freunden (und Oma) im VW-Bus unterwegs sein, bald heiraten\n• mit 34 Jahren: am Wochenende Ausflüge mit der Familie machen\n• mit 47 Jahren: viel arbeiten (Arbeit mit dem Computer hat ihm Spaß gemacht)\n• mit 69 Jahren: Gitarre in seiner Band spielen (und im Garten mit Familie sprechen)"
   },
   {
    "id": "kb_2a",
    "source": "KB",
    "badge": "KB 2a",
    "title": "Typische Aktivitäten für Lebensphasen",
    "instruction": "Welche Aktivitäten sind Ihrer Meinung nach typisch für diese Phasen? Notieren Sie.",
    "type": "writing",
    "stimulusHtml": "<div class=\"note-box\" style=\"margin-bottom:10px;\"><strong>Beispiele aus dem Buch:</strong><br>• <em>Schulzeit:</em> Hausaufgaben machen, Zeit mit Freunden verbringen<br>• <em>Ausbildung/Studium:</em> in der Bibliothek lernen</div>",
    "promptText": "im Beruf: …\nals Vater/Mutter: …\nals Rentner/Rentnerin: …",
    "solutionText": "Offizielle Lösungsvorschläge (KB 2a):\n• im Beruf: Karriere machen, Stress haben, Überstunden machen, Kollegen treffen\n• als Vater/Mutter: viel Schlaf brauchen, Sorgen haben, sich um die Kinder kümmern, Ausflüge machen\n• als Rentner/Rentnerin: Zeit haben, reisen, Enkel besuchen, im Garten arbeiten"
   },
   {
    "id": "kb_2b",
    "source": "KB",
    "badge": "KB 2b",
    "title": "Lebensphasen vergleichen und diskutieren",
    "instruction": "Arbeiten Sie zu viert. Vergleichen Sie Ihre Notizen und diskutieren Sie. Wo sind Unterschiede und Gemeinsamkeiten?",
    "type": "writing",
    "promptText": "Unterschiede: …\nGemeinsamkeiten: …",
    "solutionText": "Beispiel:\n„Als Rentner hat man oft viel Freizeit, während man im Beruf häufig Überstunden macht. Eine Gemeinsamkeit ist, dass Freunde und Familie in jeder Phase wichtig sind.“"
   },
   {
    "id": "kb_2c",
    "source": "KB",
    "badge": "KB 2c",
    "title": "Werktag vs. Wochenende",
    "instruction": "Womit verbringen Sie die meiste Zeit – am Werktag und am Wochenende? Machen Sie Notizen und sprechen Sie dann zu zweit.",
    "type": "writing",
    "promptText": "Von Montag bis Freitag arbeite ich jeden Tag circa … Stunden. Abends bin ich meistens …\nAm Wochenende …",
    "solutionText": "Beispiellösung:\n„Von Montag bis Freitag arbeite ich jeden Tag circa 8 Stunden. Abends koche ich und entspanne zu Hause. Am Wochenende treffe ich Freunde, mache Sport und schlafe länger.“"
   },
   {
    "id": "ub_1a",
    "source": "ÜB",
    "badge": "ÜB 1a",
    "title": "Partnerfragen zu Lebensphasen (A und B)",
    "instruction": "Was haben die Personen gemacht? Arbeiten Sie zu zweit. Fragen und antworten Sie. Allein: Ergänzen Sie die Antworten.",
    "type": "book-flow",
    "stimulusHtml": "<div class=\"bk-dlg-cols\" style=\"margin-bottom:10px;\">\n        <div class=\"bk-dlg-col\">\n          <div class=\"bk-dlg-col-head\">Karte A</div>\n          <div>• Jonas mit 8 Jahren?</div>\n          <div>• Anna mit 16 Jahren: eine Ausbildung beginnen</div>\n          <div>• Elena mit 20 Jahren?</div>\n          <div>• Sven mit 28 Jahren: seine Frau kennenlernen</div>\n          <div>• Peter mit 35 Jahren?</div>\n          <div>• Vanessa mit 50 Jahren: im Beruf erfolgreich sein</div>\n        </div>\n        <div class=\"bk-dlg-col\">\n          <div class=\"bk-dlg-col-head\">Karte B</div>\n          <div>• Jonas mit 8 Jahren: oft mit Freunden spielen</div>\n          <div>• Anna mit 16 Jahren?</div>\n          <div>• Elena mit 20 Jahren: große Pläne haben</div>\n          <div>• Sven mit 28 Jahren?</div>\n          <div>• Peter mit 35 Jahren: viel Zeit mit der Familie verbringen</div>\n          <div>• Vanessa mit 50 Jahren?</div>\n        </div>\n      </div>",
    "exampleLine": "Was hat Jonas mit 8 Jahren gemacht? — Mit 8 Jahren hat er oft mit Freunden gespielt.",
    "flowParts": [
     "1. Anna (16 Jahre): Sie hat mit 16 Jahren eine Ausbildung ",
     {
      "num": "(1)",
      "blank": 0
     },
     ".\n",
     "2. Elena (20 Jahre): Mit 20 Jahren hat sie große Pläne ",
     {
      "num": "(2)",
      "blank": 1
     },
     ".\n",
     "3. Sven (28 Jahre): Mit 28 Jahren hat er seine Frau ",
     {
      "num": "(3)",
      "blank": 2
     },
     ".\n",
     "4. Peter (35 Jahre): Mit 35 Jahren hat er viel Zeit mit der Familie ",
     {
      "num": "(4)",
      "blank": 3
     },
     ".\n",
     "5. Vanessa (50 Jahre): Mit 50 Jahren ist sie im Beruf erfolgreich ",
     {
      "num": "(5)",
      "blank": 4
     },
     "."
    ],
    "items": [
     {
      "ans": "begonnen"
     },
     {
      "ans": "gehabt"
     },
     {
      "ans": "kennengelernt"
     },
     {
      "ans": "verbracht"
     },
     {
      "ans": "gewesen"
     }
    ],
    "solutionText": "1. begonnen · 2. gehabt · 3. kennengelernt · 4. verbracht · 5. gewesen."
   },
   {
    "id": "ub_1b",
    "source": "ÜB",
    "badge": "ÜB 1b",
    "title": "Fotos von Oma und Opa",
    "instruction": "Fotos von Oma und Opa. Was ist passiert? Ordnen Sie die Gespräche den Bildern zu.",
    "images": [
     {
      "src": "assets/kap11/ub_1b_oma_opa.webp",
      "caption": "A Backen · B Fenster · C Auto/Garage · D Hausbau",
      "size": "lg"
     }
    ],
    "type": "book-two-col",
    "options": [
     "A",
     "B",
     "C",
     "D"
    ],
    "items": [
     {
      "q": "1. ○ Wann war das? — ● 1969, da haben wir das Haus gebaut. Handwerker haben geholfen, wir mussten einrichten.",
      "ans": "D"
     },
     {
      "q": "2. ○ Oma, was machst du da? — △ Da habe ich fürs Wochenende gebacken. Ich war Hausfrau, als Papa klein war.",
      "ans": "A"
     },
     {
      "q": "3. ○ Das ist ja lustig. — ● Nein, teuer! Ich habe nicht Acht gegeben und zu spät gebremst (Garage).",
      "ans": "C"
     },
     {
      "q": "4. ○ Warum hast du einen Verband? — ● Das Glas ist gebrochen und ich habe mich an der Hand verletzt.",
      "ans": "B"
     }
    ],
    "rightCol": [
     {
      "k": "A",
      "txt": "Oma in der Küche beim Backen"
     },
     {
      "k": "B",
      "txt": "Opa mit Verband vor dem zerbrochenen Fenster"
     },
     {
      "k": "C",
      "txt": "Auto gegen das Garagentor gefahren"
     },
     {
      "k": "D",
      "txt": "Baustelle beim Hausbau 1969"
     }
    ],
    "solutionText": "1 D · 2 A · 3 C · 4 B"
   },
   {
    "id": "ub_1c",
    "source": "ÜB",
    "badge": "ÜB 1c",
    "title": "Was passt nicht in die Reihe?",
    "instruction": "Was passt nicht in die Reihe? Streichen Sie.",
    "type": "choice",
    "items": [
     {
      "q": "1.",
      "opts": [
       "der Führerschein",
       "bremsen",
       "einrichten",
       "Auto fahren"
      ],
      "ans": "einrichten"
     },
     {
      "q": "2.",
      "opts": [
       "die Garage",
       "der Computer",
       "tanken",
       "die Werkstatt"
      ],
      "ans": "der Computer"
     },
     {
      "q": "3.",
      "opts": [
       "der Haushalt",
       "die Hausarbeit machen",
       "sich kennenlernen",
       "zu Hause sein"
      ],
      "ans": "sich kennenlernen"
     },
     {
      "q": "4.",
      "opts": [
       "die Baustelle",
       "einrichten",
       "ein Haus bauen",
       "einen Ausflug machen"
      ],
      "ans": "einen Ausflug machen"
     },
     {
      "q": "5.",
      "opts": [
       "schwanger sein",
       "krank sein",
       "geboren werden",
       "ein Kind bekommen"
      ],
      "ans": "krank sein"
     },
     {
      "q": "6.",
      "opts": [
       "reisen",
       "sich verletzen",
       "einen Unfall haben",
       "bluten"
      ],
      "ans": "reisen"
     }
    ],
    "solutionText": "1. einrichten · 2. der Computer · 3. sich kennenlernen · 4. einen Ausflug machen · 5. krank sein · 6. reisen"
   },
   {
    "id": "ub_1d",
    "source": "ÜB",
    "badge": "ÜB 1d",
    "title": "Eigene Ereignisse nach Alter",
    "instruction": "Was haben Sie schon gemacht oder erlebt? In welchem Alter? Beschreiben Sie fünf bis sieben Ereignisse.",
    "type": "writing",
    "promptText": "Als ich 6 Jahre alt war, …\nMit 18 Jahren …\nAls ich … Jahre alt war, …",
    "solutionText": "Beispiele:\n• Als ich 6 Jahre alt war, bin ich in die Schule gekommen.\n• Mit 18 Jahren habe ich den Führerschein gemacht.\n• Mit 22 Jahren bin ich zum ersten Mal allein verreist."
   },
   {
    "id": "ub_2",
    "source": "ÜB",
    "badge": "ÜB 2",
    "title": "Rätsel: Wie heißen die Wörter?",
    "instruction": "Wie heißen die Wörter? Ergänzen Sie auch das Lösungswort.",
    "type": "book-ub9a",
    "singleCol": true,
    "solPlaceholder": "8 Buchstaben ...",
    "solutionWordAns": "Freizeit",
    "rows": [
     {
      "num": "1.",
      "clue": "Manche Familien machen am Wochenende einen …",
      "wordAns": "Ausflug",
      "len": 7,
      "keyLabels": [
       {
        "pos": 4,
        "label": "1"
       }
      ]
     },
     {
      "num": "2.",
      "clue": "Junge Leute machen oft Reisen. Sie sind viel …",
      "wordAns": "unterwegs",
      "len": 9,
      "keyLabels": [
       {
        "pos": 5,
        "label": "2"
       }
      ]
     },
     {
      "num": "3.",
      "clue": "Schüler/innen müssen am Nachmittag … machen.",
      "wordAns": "Hausaufgaben",
      "len": 12,
      "keyLabels": [
       {
        "pos": 11,
        "label": "3"
       }
      ]
     },
     {
      "num": "4.",
      "clue": "Nach der Schule machen viele eine … oder studieren.",
      "wordAns": "Ausbildung",
      "len": 10,
      "keyLabels": [
       {
        "pos": 5,
        "label": "4"
       }
      ]
     },
     {
      "num": "5.",
      "clue": "Wenn sie vorbei ist, dann denken viele gern an ihre …",
      "wordAns": "Schulzeit",
      "len": 9,
      "keyLabels": [
       {
        "pos": 6,
        "label": "5"
       }
      ]
     },
     {
      "num": "6.",
      "clue": "Anna und Diego lieben sich sehr. Sie wollen bald …",
      "wordAns": "heiraten",
      "len": 8,
      "keyLabels": [
       {
        "pos": 2,
        "label": "6"
       }
      ]
     },
     {
      "num": "7.",
      "clue": "Studierende lernen oft in der …",
      "wordAns": "Bibliothek",
      "len": 10,
      "keyLabels": [
       {
        "pos": 2,
        "label": "7"
       },
       {
        "pos": 7,
        "label": "8"
       }
      ]
     }
    ],
    "solutionText": "1. Ausflug (1=F) · 2. unterwegs (2=R) · 3. Hausaufgaben (3=E) · 4. Ausbildung (4=I) · 5. Schulzeit (5=Z) · 6. heiraten (6=E) · 7. Bibliothek (7=I, 8=T)\nLösungswort: Freizeit"
   }
  ],
  "sub": "KB S. 52–53 · ÜB S. 130–131"
 },
 {
  "id": "mod2",
  "short": "Ich hätte gern mehr Zeit!",
  "title": "Modul 2 · Ich hätte gern mehr Zeit! (Konjunktiv II — Wünsche)",
  "subtitle": "KB S. 54 · ÜB S. 131–132",
  "tasks": [
   {
    "id": "kb_3a",
    "source": "KB",
    "badge": "KB 3a",
    "title": "Zeitprobleme verstehen",
    "instruction": "Hören Sie. Was machen die Personen beruflich? Warum haben sie so wenig Zeit? Notieren Sie.",
    "audioId": "kb_2_43",
    "images": [
     {
      "src": "assets/kap11/kb_3a_portraits.webp",
      "caption": "Antonia Adams · Dennis Unger · Saskia Lorenz",
      "size": "lg"
     }
    ],
    "type": "writing",
    "promptText": "Antonia Adams: Beruf Krankenschwester; wenig Zeit für …\nDennis Unger: …\nSaskia Lorenz: …",
    "solutionText": "Offizielle Lösung (KB 3a):\n• Antonia Adams: Beruf Krankenschwester; arbeitet oft in der Nacht oder am Wochenende, hat drei Kinder → kaum gemeinsame Zeit mit ihrem Mann, zu müde für Hobbys.\n• Dennis Unger: eigenes kleines Geschäft in der Innenstadt; macht fast alles allein (tagsüber verkaufen, abends Büroarbeit), kommt meist erst um 21 Uhr heim, nur Sonntag frei.\n• Saskia Lorenz: Studentin; arbeitet halbtags im Büro → Uni, lernen, Arbeit."
   },
   {
    "id": "kb_3b",
    "source": "KB",
    "badge": "KB 3b",
    "title": "Wer hat diesen Wunsch?",
    "instruction": "Hören Sie noch einmal. Wer hat diesen Wunsch? Ergänzen Sie die Namen.",
    "audioId": "kb_2_43",
    "grammarId": "g_konj2",
    "type": "book-pair-2col",
    "wordBank": [
     "Antonia Adams",
     "Dennis Unger",
     "Saskia Lorenz"
    ],
    "items": [
     {
      "pre": "1.",
      "post": "würde gern öfter verreisen.",
      "ans": "Saskia Lorenz",
      "alt": [
       "S. Lorenz",
       "Saskia"
      ]
     },
     {
      "pre": "4.",
      "post": "würde gern mehr lesen.",
      "ans": "Antonia Adams",
      "alt": [
       "A. Adams",
       "Antonia"
      ]
     },
     {
      "pre": "2.",
      "post": "wäre gern sportlicher.",
      "ans": "Dennis Unger",
      "alt": [
       "D. Unger",
       "Dennis"
      ]
     },
     {
      "pre": "5.",
      "post": "hätte gern einen Hund.",
      "ans": "Saskia Lorenz",
      "alt": [
       "S. Lorenz",
       "Saskia"
      ]
     },
     {
      "pre": "3.",
      "post": "hätte gern mehr Zeit für Hobbys.",
      "ans": "Antonia Adams",
      "alt": [
       "A. Adams",
       "Antonia"
      ]
     },
     {
      "pre": "6.",
      "post": "wäre gern mehr mit Freunden zusammen.",
      "ans": "Dennis Unger",
      "alt": [
       "D. Unger",
       "Dennis"
      ]
     }
    ],
    "solutionText": "1. Saskia Lorenz · 2. Dennis Unger · 3. Antonia Adams · 4. Antonia Adams · 5. Saskia Lorenz · 6. Dennis Unger"
   },
   {
    "id": "kb_3c",
    "source": "KB",
    "badge": "KB 3c",
    "title": "Sprachvergleich Konjunktiv II",
    "instruction": "Wie heißen die Sätze in 3b in Ihrer Sprache? Vergleichen Sie.",
    "grammarId": "g_konj2",
    "type": "writing",
    "promptText": "Mein Vergleich zu Konjunktiv II (hätte, wäre, würde … gern):",
    "solutionText": "Vergleichspunkt: Im Deutschen benutzt man Konjunktiv II + „gern“ (ich hätte gern, ich wäre gern, ich würde gern + Infinitiv), im Englischen z. B. „I wish / I would like to …“."
   },
   {
    "id": "kb_4a",
    "source": "KB",
    "badge": "KB 4a",
    "title": "Statistik: Mehr Zeit – und dann?",
    "instruction": "Was wünschen sich die Leute? Arbeiten Sie zu zweit. Jede/r wählt eine Statistik. Stellen Sie sich gegenseitig Fragen und ergänzen Sie Ihre Statistik.",
    "grammarId": "g_konj2",
    "type": "book-flow",
    "stimulusHtml": "<div class=\"bk-dlg-cols\" style=\"margin-bottom:10px;\">\n        <div class=\"bk-dlg-col\">\n          <div class=\"bk-dlg-col-head\">Statistik A (vorhandene Werte)</div>\n          <div>• mehr Zeit für Hobbys haben: <strong>72 %</strong></div>\n          <div>• mehr schlafen: <strong>39 %</strong></div>\n          <div>• mehr reisen: <strong>65 %</strong></div>\n        </div>\n        <div class=\"bk-dlg-col\">\n          <div class=\"bk-dlg-col-head\">Statistik B (vorhandene Werte)</div>\n          <div>• mehr mit Familie/Freunden unternehmen: <strong>80 %</strong></div>\n          <div>• mehr Sport machen: <strong>47 %</strong></div>\n          <div>• mehr in der Natur sein: <strong>20 %</strong></div>\n        </div>\n      </div>",
    "flowParts": [
     "• 80 % ",
     {
      "num": "(1)",
      "blank": 0
     },
     " gern mehr mit Familie/Freunden ",
     {
      "num": "(2)",
      "blank": 1
     },
     ".\n",
     "• 72 % ",
     {
      "num": "(3)",
      "blank": 2
     },
     " gern mehr Zeit für Hobbys.\n",
     "• 47 % ",
     {
      "num": "(4)",
      "blank": 3
     },
     " gern mehr Sport ",
     {
      "num": "(5)",
      "blank": 4
     },
     ".\n",
     "• 39 % ",
     {
      "num": "(6)",
      "blank": 5
     },
     " gern mehr ",
     {
      "num": "(7)",
      "blank": 6
     },
     ".\n",
     "• 20 % ",
     {
      "num": "(8)",
      "blank": 7
     },
     " gern mehr in der Natur.\n",
     "• 65 % ",
     {
      "num": "(9)",
      "blank": 8
     },
     " gern mehr ",
     {
      "num": "(10)",
      "blank": 9
     },
     "."
    ],
    "items": [
     {
      "ans": "würden"
     },
     {
      "ans": "unternehmen"
     },
     {
      "ans": "hätten"
     },
     {
      "ans": "würden"
     },
     {
      "ans": "machen"
     },
     {
      "ans": "würden"
     },
     {
      "ans": "schlafen"
     },
     {
      "ans": "wären"
     },
     {
      "ans": "würden"
     },
     {
      "ans": "reisen"
     }
    ],
    "solutionText": "80 % würden … unternehmen · 72 % hätten mehr Zeit · 47 % würden … machen · 39 % würden … schlafen · 20 % wären mehr in der Natur · 65 % würden … reisen"
   },
   {
    "id": "kb_4b",
    "source": "KB",
    "badge": "KB 4b",
    "title": "Ihre drei Wünsche (Konjunktiv II)",
    "instruction": "Und Sie? Notieren Sie drei Wünsche mit Konjunktiv II auf einen Zettel. Mischen Sie alle Zettel und ziehen Sie einen neuen Zettel. Wer hat den Zettel geschrieben? Suchen Sie die Person.",
    "redemittelId": "r_wuensche",
    "type": "writing",
    "promptText": "1. Ich hätte gern …\n2. Ich wäre gern …\n3. Ich würde gern …",
    "solutionText": "Beispiele:\n1. Ich hätte gern mehr Freizeit am Wochenende.\n2. Ich wäre gern öfter am Meer.\n3. Ich würde gern besser Deutsch sprechen."
   },
   {
    "id": "ub_3",
    "source": "ÜB",
    "badge": "ÜB 3",
    "title": "So viele Wünsche. Warum nicht möglich?",
    "instruction": "So viele Wünsche. Warum sind sie nicht möglich? Ordnen Sie zu.",
    "exampleLine": "1. Ich hätte am Wochenende so gern frei, → E (aber mein Chef sagt, dass das jetzt nicht möglich ist.)",
    "type": "book-two-col",
    "options": [
     "A",
     "B",
     "C",
     "D",
     "E",
     "F",
     "G"
    ],
    "items": [
     {
      "q": "2. Ich würde gern noch ein paar Tage bei euch bleiben,",
      "ans": "D"
     },
     {
      "q": "3. Ich hätte gern eine große Wohnung,",
      "ans": "A"
     },
     {
      "q": "4. Ich wäre jetzt so gern bei eurer Party,",
      "ans": "F"
     },
     {
      "q": "5. Ich würde heute so gern Ski fahren,",
      "ans": "G"
     },
     {
      "q": "6. Ich würde gern mit meinen Kindern ein paar Tage wegfahren,",
      "ans": "C"
     },
     {
      "q": "7. Ich würde gern länger schlafen,",
      "ans": "B"
     }
    ],
    "rightCol": [
     {
      "k": "A",
      "txt": "aber das ist so teuer und ich habe nicht genug Geld."
     },
     {
      "k": "B",
      "txt": "aber leider muss ich immer schon um 7:00 Uhr in der Arbeit sein."
     },
     {
      "k": "C",
      "txt": "aber sie haben jetzt keine Ferien."
     },
     {
      "k": "D",
      "txt": "aber leider ist mein Urlaub zu Ende."
     },
     {
      "k": "E",
      "txt": "aber mein Chef sagt, dass das jetzt nicht möglich ist. (Beispiel 1)"
     },
     {
      "k": "F",
      "txt": "aber leider muss ich heute Abend arbeiten."
     },
     {
      "k": "G",
      "txt": "aber leider gibt es noch zu wenig Schnee."
     }
    ],
    "solutionText": "1 E (Beispiel) · 2 D · 3 A · 4 F · 5 G · 6 C · 7 B"
   },
   {
    "id": "ub_4a",
    "source": "ÜB",
    "badge": "ÜB 4a",
    "title": "hätte, wäre, würde — Formen ergänzen",
    "instruction": "hätte, wäre, würde. Ergänzen Sie in der richtigen Form.",
    "grammarId": "g_konj2",
    "type": "book-flow",
    "flowParts": [
     "1. Sven ",
     {
      "num": "(1)",
      "blank": 0
     },
     " gern mehr Zeit und ",
     {
      "num": "(2)",
      "blank": 1
     },
     " gern noch länger Urlaub machen.\n",
     "2. Wir ",
     {
      "num": "(3)",
      "blank": 2
     },
     " dich gern öfter besuchen, aber du wohnst so weit weg.\n",
     "3. Kira ",
     {
      "num": "(4)",
      "blank": 3
     },
     " so gern berühmt, sie ",
     {
      "num": "(5)",
      "blank": 4
     },
     " gern viele Fans.\n",
     "4. Lara und Sven ",
     {
      "num": "(6)",
      "blank": 5
     },
     " jetzt gern am Meer, sie ",
     {
      "num": "(7)",
      "blank": 6
     },
     " so gern schwimmen.\n",
     "5. Ich ",
     {
      "num": "(8)",
      "blank": 7
     },
     " so gern ein paar Tage Urlaub und ",
     {
      "num": "(9)",
      "blank": 8
     },
     " gern mal wieder ausschlafen.\n",
     "6. Wir ",
     {
      "num": "(10)",
      "blank": 9
     },
     " heute gern bei eurer Party und ",
     {
      "num": "(11)",
      "blank": 10
     },
     " so gern mit euch feiern."
    ],
    "items": [
     {
      "ans": "hätte"
     },
     {
      "ans": "würde"
     },
     {
      "ans": "würden"
     },
     {
      "ans": "wäre"
     },
     {
      "ans": "hätte"
     },
     {
      "ans": "wären"
     },
     {
      "ans": "würden"
     },
     {
      "ans": "hätte"
     },
     {
      "ans": "würde"
     },
     {
      "ans": "wären"
     },
     {
      "ans": "würden"
     }
    ],
    "solutionText": "1. hätte, würde · 2. würden · 3. wäre, hätte · 4. wären, würden · 5. hätte, würde · 6. wären, würden"
   },
   {
    "id": "ub_4b",
    "source": "ÜB",
    "badge": "ÜB 4b",
    "title": "Das wäre so schön! (Wünsche im Konjunktiv II)",
    "instruction": "Das wäre so schön! Schreiben Sie die Wünsche im Konjunktiv II + gern.",
    "exampleLine": "1. wir – unsere Freunde treffen → Wir würden gern unsere Freunde treffen.",
    "grammarId": "g_konj2",
    "type": "cloze",
    "items": [
     {
      "pre": "2. Jan – mehr Geld haben:",
      "ans": "Jan hätte gern mehr Geld."
     },
     {
      "pre": "3. du – weniger Stress haben:",
      "ans": "Du hättest gern weniger Stress."
     },
     {
      "pre": "4. Theresa – mehr lesen:",
      "ans": "Theresa würde gern mehr lesen."
     },
     {
      "pre": "5. ihr – länger bleiben:",
      "ans": "Ihr würdet gern länger bleiben."
     },
     {
      "pre": "6. Jana und Eva – berühmt sein:",
      "ans": "Jana und Eva wären gern berühmt."
     },
     {
      "pre": "7. du – öfter Sport machen:",
      "ans": "Du würdest gern öfter Sport machen."
     }
    ],
    "solutionText": "2. Jan hätte gern mehr Geld.\n3. Du hättest gern weniger Stress.\n4. Theresa würde gern mehr lesen.\n5. Ihr würdet gern länger bleiben.\n6. Jana und Eva wären gern berühmt.\n7. Du würdest gern öfter Sport machen.\n8. (eigener Satz: Ich hätte/wäre/würde gern …)"
   },
   {
    "id": "ub_4c",
    "source": "ÜB",
    "badge": "ÜB 4c",
    "title": "Welche Wünsche hat Sebastian?",
    "instruction": "Sehen Sie die Zeichnung an. Welche Wünsche hat Sebastian?",
    "images": [
     {
      "src": "assets/kap11/ub_4c_sebastian.webp",
      "caption": "Sebastians Gedankenblasen: Haus, Urlaub/Strand, Geld, Auto, Kinder, Hund",
      "size": "md"
     }
    ],
    "type": "writing",
    "promptText": "Sebastian hätte gern ein großes Haus. (Beispiel)\n1. …\n2. …\n3. …\n4. …\n5. …",
    "solutionText": "Lösungsmuster (ÜB 4c):\n• Sebastian hätte gern ein großes Haus. (Beispiel)\n• Er würde gern Urlaub (am Strand) machen / in der Sonne liegen.\n• Er hätte gern viel Geld.\n• Er hätte gern ein tolles / schnelles Auto.\n• Er hätte gern eine große Familie / viele Kinder.\n• Er hätte gern einen Hund."
   },
   {
    "id": "ub_4d",
    "source": "ÜB",
    "badge": "ÜB 4d",
    "title": "Fotointerview ohne Worte",
    "instruction": "Wofür hätten Sie gern mehr Zeit? Ein Fotointerview ohne Worte. Ergänzen Sie die Wünsche und vergleichen Sie.",
    "images": [
     {
      "src": "assets/kap11/ub_4d_fotos.webp",
      "caption": "1. Annika Rubens · 2. Stefan Antelmi · 3. Marika und Jan Steger",
      "size": "lg"
     }
    ],
    "type": "writing",
    "promptText": "1. Annika Rubens …\n2. Stefan Antelmi …\n3. Marika und Jan Steger …",
    "solutionText": "Lösungsmuster (ÜB 4d):\n1. Annika Rubens würde gern mehr schlafen / länger schlafen.\n2. Stefan Antelmi würde gern mehr lesen.\n3. Marika und Jan Steger würden gern (mehr) reisen / in den Urlaub fahren."
   },
   {
    "id": "ub_4e",
    "source": "UB",
    "badge": "ÜB 4e",
    "title": "Ihr Fotointerview",
    "instruction": "Und Sie? Machen Sie ein Fotointerview zu zweit. Tauschen Sie dann die Fotos mit einem anderen Paar und raten Sie: Wofür hätte er/sie gern mehr Zeit?",
    "type": "writing",
    "promptText": "David hätte gern …\nMarcella würde gern …",
    "solutionText": "Offene Aufgabe. Im Lösungsheft gibt es dazu keine Lösung.\nBeispiel: David hätte gern mehr Zeit für Musik. Marcella würde gern öfter tanzen gehen."
   }
  ],
  "sub": "KB S. 54 · ÜB S. 131–132"
 },
 {
  "id": "mod3",
  "short": "So ein Stress!",
  "title": "Modul 3 · So ein Stress! (Ratschläge & höfliche Bitten)",
  "subtitle": "KB S. 55 · ÜB S. 133",
  "tasks": [
   {
    "id": "kb_5a",
    "source": "KB",
    "badge": "KB 5a",
    "title": "Forumsbeitrag von Tobias2030",
    "instruction": "Lesen Sie den Forumsbeitrag. Wer oder was macht Tobias Probleme? Notieren Sie je ein Stichwort.",
    "exampleLine": "Problem 1: Stau",
    "type": "book-flow",
    "sideImg": {
     "src": "assets/kap11/kb_5a_tobias.webp",
     "caption": "Tobias2030"
    },
    "stimulusHtml": "<div class=\"note-box\" style=\"margin-bottom:10px;\">\n        <strong>Forumsbeitrag · Tobias2030</strong><br>\n        Ich arbeite im Bereich Import und Export und das ist echt stressig. Ich habe überhaupt keine Zeit. Das geht schon morgens los. Mein Büro ist gar nicht so weit weg, aber jeden Morgen stehe ich mit meinem Auto im Stau.<br>\n        Im Büro geht es dann weiter: Meine Kollegen diskutieren laut über ihre Projekte oder enge Fristen. Ständig kommt jemand herein und ich kann nicht richtig arbeiten. Eigentlich darf ich um fünf Uhr nach Hause gehen, aber fast jeden Nachmittag um halb fünf kommt mein Chef mit einer „wichtigen“ Aufgabe: „Könnten Sie das hier noch schnell erledigen?“ Also bin ich meist bis sieben Uhr im Büro oder noch länger. Ich habe Angst, dass mein Chef mich sonst entlässt, und ich will doch meine Stelle behalten. Verabredungen muss ich deshalb oft verschieben.<br>\n        Wenn ich zu Hause bin, will ich nur entspannen und mit meiner Frau gemütlich essen, aber ständig klingelt das Handy oder ich bekomme Nachrichten. Da kann ich mich auch nicht ausruhen – und bald habe ich noch Probleme in meiner Ehe. Meine Frau schimpft schon! Außerdem tut mir der Rücken so weh, weil ich immer nur am Schreibtisch sitze.\n      </div>",
    "flowParts": [
     "Probleme von Tobias:\n",
     "• Stau (Beispiel)\n",
     "• ",
     {
      "num": "2.",
      "blank": 0
     },
     " (laut, keine Ruhe im Büro)\n",
     "• ",
     {
      "num": "3.",
      "blank": 1
     },
     " (Überstunden ab halb fünf)\n",
     "• ",
     {
      "num": "4.",
      "blank": 2
     },
     " (klingelt ständig zu Hause)\n",
     "• ",
     {
      "num": "5.",
      "blank": 3
     },
     " (Eheprobleme, schimpft)\n",
     "• ",
     {
      "num": "6.",
      "blank": 4
     },
     " (tut weh vom langen Sitzen)"
    ],
    "items": [
     {
      "ans": "Kollegen",
      "alt": [
       "die Kollegen",
       "keine Ruhe"
      ]
     },
     {
      "ans": "Chef",
      "alt": [
       "der Chef",
       "Überstunden"
      ]
     },
     {
      "ans": "Handy",
      "alt": [
       "das Handy",
       "Nachrichten"
      ]
     },
     {
      "ans": "Ehefrau",
      "alt": [
       "Frau",
       "die Ehefrau",
       "Ehe"
      ]
     },
     {
      "ans": "Rücken",
      "alt": [
       "Rückenschmerzen",
       "der Rücken"
      ]
     }
    ],
    "solutionText": "Offizielle Lösung (KB 5a): Stau (Beispiel) · Kollegen / keine Ruhe · Chef / Überstunden · Handy · Ehefrau · Rücken."
   },
   {
    "id": "kb_5b",
    "source": "KB",
    "badge": "KB 5b",
    "title": "Ratschläge den Problemen zuordnen",
    "instruction": "Welcher Ratschlag passt zu welchem Problem? Schreiben Sie die Nummern zu den Problemen in 5a.",
    "grammarId": "g_konj2_verw",
    "type": "book-two-col",
    "options": [
     "Kollegen / keine Ruhe",
     "Handy am Abend",
     "Chef / Überstunden",
     "Stau am Morgen"
    ],
    "items": [
     {
      "q": "1. Du könntest deinen Kollegen sagen, dass sie in einem anderen Raum reden sollen.",
      "ans": "Kollegen / keine Ruhe"
     },
     {
      "q": "2. Wenn du dich entspannen willst, solltest du am Abend das Handy ausschalten.",
      "ans": "Handy am Abend"
     },
     {
      "q": "3. Ich würde mit dem Chef über die Situation sprechen.",
      "ans": "Chef / Überstunden"
     },
     {
      "q": "4. An deiner Stelle würde ich mit der U-Bahn zur Arbeit fahren.",
      "ans": "Stau am Morgen"
     }
    ],
    "rightCol": [
     {
      "k": "A",
      "txt": "Kollegen / keine Ruhe"
     },
     {
      "k": "B",
      "txt": "Handy am Abend"
     },
     {
      "k": "C",
      "txt": "Chef / Überstunden"
     },
     {
      "k": "D",
      "txt": "Stau am Morgen"
     }
    ],
    "solutionText": "1 Kollegen/keine Ruhe · 2 Handy · 3 Chef · 4 Stau"
   },
   {
    "id": "kb_5c",
    "source": "KB",
    "badge": "KB 5c",
    "title": "Weitere Ratschläge für Tobias",
    "instruction": "Schreiben Sie weitere Ratschläge zu den Problemen von Tobias.",
    "redemittelId": "r_wuensche",
    "wordBank": [
     "mehr unternehmen",
     "pünktlich nach Hause gehen",
     "sich am Wochenende ausruhen",
     "zum Arzt gehen",
     "sich mehr bewegen",
     "zu Fuß zur Arbeit gehen",
     "mit dem Fahrrad fahren",
     "am Abend spazieren gehen",
     "Sport machen",
     "am Wochenende Freunde treffen"
    ],
    "type": "writing",
    "promptText": "Ich würde …\nDu könntest …\nAn deiner Stelle würde ich …\nDu solltest …",
    "solutionText": "Beispiele:\n• Du solltest dich mehr bewegen und Sport machen.\n• An deiner Stelle würde ich pünktlich nach Hause gehen.\n• Du könntest mit deiner Frau am Abend spazieren gehen.\n• Wenn dir der Rücken wehtut, solltest du zum Arzt gehen."
   },
   {
    "id": "kb_6",
    "source": "KB",
    "badge": "KB 6",
    "title": "Problemzettel und Ratschläge",
    "instruction": "Und Sie? Arbeiten Sie zu fünft. Jede/r schreibt ein Problem auf einen Zettel. Die anderen schreiben je einen Ratschlag dazu. Welcher Ratschlag gefällt Ihnen am besten?",
    "images": [
     {
      "src": "assets/kap11/kb_6_zettel.webp",
      "caption": "Beispiel: Ich schlafe schlecht. → An deiner Stelle würde ich abends heiße Milch trinken.",
      "size": "md"
     }
    ],
    "type": "writing",
    "promptText": "Mein Problem: …\nRatschlag 1: …\nRatschlag 2: …",
    "solutionText": "Beispiel:\n• Problem: „Ich vergesse oft wichtige Termine.“\n• Ratschlag: „Du solltest dir alle Termine sofort ins Handy eintragen.“ / „An deiner Stelle würde ich einen Tagesplan schreiben.“"
   },
   {
    "id": "ub_5a",
    "source": "ÜB",
    "badge": "ÜB 5a",
    "title": "Ratschläge: könnte, sollte oder würde",
    "instruction": "Ratschläge. Wählen Sie. A: Hören Sie. Ergänzen Sie dann könnte, sollte oder würde in der richtigen Form. B: Ergänzen Sie zuerst. Hören Sie dann und kontrollieren Sie.",
    "audioId": "ub_2_33",
    "grammarId": "g_konj2_verw",
    "type": "book-dialogue",
    "dialogueCols": [
     {
      "heading": "Gespräche 1–4",
      "lines": [
       {
        "sp": "1. ○",
        "parts": [
         "Ich habe ständig zu wenig Geld."
        ]
       },
       {
        "sp": "●",
        "parts": [
         "Dann ",
         {
          "num": "(1)",
          "blank": 0
         },
         " ich nicht mehr in das teure Fitness-Studio gehen. Außerdem ",
         {
          "num": "(2)",
          "blank": 1
         },
         " du mit dem Fahrrad ins Büro fahren. Da ",
         {
          "num": "(3)",
          "blank": 2
         },
         " du auch etwas für deine Gesundheit tun."
        ]
       },
       {
        "sp": "2. ○",
        "parts": [
         "Was soll ich tun, Frau Doktor? Ich bin immer so müde."
        ]
       },
       {
        "sp": "●",
        "parts": [
         "Sie arbeiten zu viel. Sie ",
         {
          "num": "(4)",
          "blank": 3
         },
         " ein paar Tage frei nehmen. An Ihrer Stelle ",
         {
          "num": "(5)",
          "blank": 4
         },
         " ich mich auch mehr bewegen."
        ]
       },
       {
        "sp": "3. ○",
        "parts": [
         "Ich habe immer zu wenig Zeit."
        ]
       },
       {
        "sp": "●",
        "parts": [
         "Sie ",
         {
          "num": "(6)",
          "blank": 5
         },
         " unbedingt einen Tagesplan machen. Dann ",
         {
          "num": "(7)",
          "blank": 6
         },
         " Sie kontrollieren, was Sie wirklich gemacht haben und wo Sie Zeit verlieren."
        ]
       },
       {
        "sp": "4. ○",
        "parts": [
         "Ich muss so viele Dinge tun. Zu viele!"
        ]
       },
       {
        "sp": "●",
        "parts": [
         "Du arbeitest zu viel. Ich ",
         {
          "num": "(8)",
          "blank": 7
         },
         " mir Hilfe holen. Du ",
         {
          "num": "(9)",
          "blank": 8
         },
         " dringend für deine Firma einen guten Mitarbeiter oder eine Mitarbeiterin suchen."
        ]
       }
      ]
     }
    ],
    "items": [
     {
      "ans": "würde"
     },
     {
      "ans": "könntest"
     },
     {
      "ans": "würdest"
     },
     {
      "ans": "sollten"
     },
     {
      "ans": "würde"
     },
     {
      "ans": "sollten"
     },
     {
      "ans": "könnten"
     },
     {
      "ans": "würde"
     },
     {
      "ans": "solltest"
     }
    ],
    "solutionText": "1. würde · könntest · würdest\n2. sollten · würde\n3. sollten · könnten\n4. würde · solltest"
   },
   {
    "id": "ub_5b",
    "source": "ÜB",
    "badge": "ÜB 5b",
    "title": "Höfliche Bitten im Konjunktiv II",
    "instruction": "Formulieren Sie höfliche Bitten im Konjunktiv II.",
    "exampleLine": "1. Auf einer Party: Sie möchten noch ein Glas Wein. → Könnte ich noch ein Glas Wein haben?",
    "grammarId": "g_konj2_verw",
    "type": "cloze",
    "items": [
     {
      "pre": "2. Beim Frühstück (Sie möchten das Brot):",
      "ans": "Könnten Sie mir bitte das Brot geben?",
      "alt": [
       "Könntest du mir bitte das Brot geben?",
       "Würden Sie mir bitte das Brot geben?",
       "Könnte ich das Brot haben?",
       "Könnte ich bitte das Brot haben?",
       "Würdest du mir bitte das Brot geben?",
       "Könnten Sie mir das Brot geben?"
      ]
     },
     {
      "pre": "3. Im Restaurant (Sie möchten bezahlen):",
      "ans": "Könnten wir bitte bezahlen?",
      "alt": [
       "Könnte ich bitte bezahlen?",
       "Würden Sie bitte abkassieren?",
       "Könnte ich bezahlen?",
       "Könnten wir bezahlen?"
      ]
     },
     {
      "pre": "4. Im Sprachkurs (Sie brauchen einen Stift):",
      "ans": "Könntest du mir einen Stift leihen?",
      "alt": [
       "Könnte ich einen Stift haben?",
       "Hätten Sie einen Stift für mich?",
       "Könnten Sie mir einen Stift leihen?",
       "Könntest du mir bitte einen Stift geben?"
      ]
     },
     {
      "pre": "5. Im Fitness-Studio (Sie möchten ein Handtuch ausleihen):",
      "ans": "Könnte ich ein Handtuch ausleihen?",
      "alt": [
       "Könnte ich bitte ein Handtuch ausleihen?",
       "Könnten Sie mir ein Handtuch geben?",
       "Könnte ich mir ein Handtuch leihen?",
       "Könnte ich ein Handtuch haben?"
      ]
     }
    ],
    "solutionText": "Mögliche Lösungen (ÜB 5b):\n2. Könnten Sie mir / Könntest du mir bitte das Brot geben? (Oder: Könnte ich bitte das Brot haben?)\n3. Könnte ich / Könnten wir bitte bezahlen?\n4. Könnte ich einen Stift haben? / Könntest du mir einen Stift leihen?\n5. Könnte ich (mir) ein Handtuch ausleihen?"
   },
   {
    "id": "ub_6",
    "source": "ÜB",
    "badge": "ÜB 6",
    "title": "Bilder A–D: Je zwei Ratschläge geben",
    "instruction": "Sehen Sie die Bilder an. Geben Sie je zwei Ratschläge.",
    "images": [
     {
      "src": "assets/kap11/ub_6_bilder.webp",
      "caption": "A Leerer Kühlschrank · B Maries Geburtstag · C 19:30 Arbeit · D 3 % Akku",
      "size": "lg"
     }
    ],
    "type": "writing",
    "promptText": "A 1. Er sollte einkaufen gehen. (Beispiel)\nA 2. Ich würde …\nB 1. …\nB 2. …\nC 1. …\nC 2. …\nD 1. …\nD 2. …",
    "solutionText": "Lösungsmuster (ÜB 6):\n• A: Er sollte einkaufen gehen. / Ich würde Essen bestellen (oder ins Restaurant gehen).\n• B: Er sollte sofort ein Geschenk kaufen. / Er könnte ihr heute Abend noch gratulieren.\n• C: Er sollte nach Hause gehen und schlafen. / Er könnte morgen weiterarbeiten.\n• D: Er sollte das Handy laden. / Er könnte das Handy ausschalten."
   }
  ],
  "sub": "KB S. 55 · ÜB S. 133"
 },
 {
  "id": "mod4",
  "short": "Der Kajak-Ausflug & Fragen",
  "title": "Modul 4 · Der Kajak-Ausflug, Präpositionen & W-Fragen",
  "subtitle": "KB S. 56–57 · ÜB S. 134–136",
  "tasks": [
   {
    "id": "kb_7a",
    "source": "KB",
    "badge": "KB 7a",
    "title": "Planung Kajak-Tour",
    "instruction": "Hören Sie das Gespräch. Was planen die Personen? Wer macht was oder hat was gemacht? Kreuzen Sie an.",
    "audioId": "kb_2_44",
    "type": "book-matrix",
    "rowQuestions": true,
    "colLabels": [
     "Thilo",
     "Linda",
     "Mereth"
    ],
    "sideImg": {
     "src": "assets/kap11/kb_7a_kajak.webp",
     "caption": "Kajak-Tour mit Freunden"
    },
    "rows": [
     {
      "label": "1. Tickets kaufen",
      "ans": "Thilo"
     },
     {
      "label": "2. Kajaks reservieren",
      "ans": "Linda"
     },
     {
      "label": "3. Ben anrufen",
      "ans": "Mereth"
     },
     {
      "label": "4. Brote mitbringen",
      "ans": "Thilo"
     },
     {
      "label": "5. Kuchen backen",
      "ans": "Linda"
     },
     {
      "label": "6. Kamera mitnehmen",
      "ans": "Thilo"
     }
    ],
    "solutionText": "Offizielle Lösung (KB 7a):\nThilo: 1. Tickets kaufen, 4. Brote mitbringen, 6. Kamera mitnehmen\nLinda: 2. Kajaks reservieren, 5. Kuchen backen\nMereth: 3. Ben anrufen"
   },
   {
    "id": "kb_7b",
    "source": "KB",
    "badge": "KB 7b",
    "title": "Wer macht was? Sätze zuordnen",
    "instruction": "Hören Sie noch einmal und ordnen Sie zu. Kontrollieren Sie zu zweit.",
    "audioId": "kb_2_44",
    "grammarId": "g_verben_praep",
    "type": "book-two-col",
    "options": [
     "A",
     "B",
     "C",
     "D",
     "E",
     "F"
    ],
    "items": [
     {
      "q": "1. Thilo kümmert sich …",
      "ans": "E"
     },
     {
      "q": "2. Linda freut sich …",
      "ans": "D"
     },
     {
      "q": "3. Mereth erinnert sich …",
      "ans": "A"
     },
     {
      "q": "4. Mereth wartet nicht gern …",
      "ans": "B"
     },
     {
      "q": "5. Mereth spricht …",
      "ans": "F"
     },
     {
      "q": "6. Milan bereitet sich …",
      "ans": "C"
     }
    ],
    "rightCol": [
     {
      "k": "A",
      "txt": "an den letzten Ausflug."
     },
     {
      "k": "B",
      "txt": "auf Thilo."
     },
     {
      "k": "C",
      "txt": "auf eine Prüfung vor."
     },
     {
      "k": "D",
      "txt": "auf den Ausflug."
     },
     {
      "k": "E",
      "txt": "um die Tickets."
     },
     {
      "k": "F",
      "txt": "mit Ben."
     }
    ],
    "solutionText": "1 E · 2 D · 3 A · 4 B · 5 F · 6 C"
   },
   {
    "id": "kb_7c",
    "source": "KB",
    "badge": "KB 7c",
    "title": "Präpositionen zu den Verben aus 7b",
    "instruction": "Notieren Sie die Präpositionen zu den Verben aus 7b.",
    "grammarId": "g_verben_praep",
    "type": "book-pair-2col",
    "wordBank": [
     "an",
     "auf",
     "mit",
     "um"
    ],
    "items": [
     {
      "pre": "1. sich erinnern",
      "post": "",
      "ans": "an"
     },
     {
      "pre": "2. sich kümmern",
      "post": "",
      "ans": "um"
     },
     {
      "pre": "3. sich freuen",
      "post": "",
      "ans": "auf"
     },
     {
      "pre": "4. warten",
      "post": "",
      "ans": "auf"
     },
     {
      "pre": "5. sich vorbereiten",
      "post": "",
      "ans": "auf"
     },
     {
      "pre": "6. sprechen",
      "post": "",
      "ans": "mit"
     }
    ],
    "solutionText": "1. an · 2. um · 3. auf · 4. auf · 5. auf · 6. mit"
   },
   {
    "id": "kb_7d",
    "source": "KB",
    "badge": "KB 7d",
    "title": "Eigene Sätze mit Verb + Präposition",
    "instruction": "Arbeiten Sie zu dritt. Jede/r schreibt vier Sätze mit Verben aus 7c auf Zettel. Schneiden Sie die Sätze vor der Präposition in zwei Teile. Mischen Sie alle Satzhälften. Geben Sie die Zettel einer anderen Gruppe. Was passt zusammen?",
    "grammarId": "g_verben_praep",
    "type": "writing",
    "promptText": "1. sich erinnern an: …\n2. sich kümmern um: …\n3. sich freuen auf: …\n4. sich vorbereiten auf: …",
    "solutionText": "Beispiele:\n1. Ich erinnere mich gern an unseren letzten Urlaub.\n2. Meine Schwester kümmert sich um die Getränke.\n3. Wir freuen uns schon auf das Wochenende.\n4. Ich bereite mich auf die Prüfung vor."
   },
   {
    "id": "kb_8a",
    "source": "KB",
    "badge": "KB 8a",
    "title": "Einen Ausflug gemeinsam planen",
    "instruction": "Planen Sie zu zweit einen Ausflug. Markieren Sie pro Kategorie zwei Ausdrücke und schreiben Sie das Gespräch. Spielen Sie es einem anderen Paar vor.",
    "redemittelId": "r_planen",
    "type": "writing",
    "promptText": "○ Vorschlag: Wollen wir am Wochenende …?\n● Gegenvorschlag / Rückfrage: …\n○ Bitte: Könntest du …?\n● Zustimmung: …",
    "solutionText": "Beispiel:\n○ Wollen wir am Sonntag eine Radtour machen? — ● Nee, lieber nicht, das ist mir zu weit. Wollen wir nicht lieber an den See fahren? — ○ Ja, das passt! Kümmerst du dich um die Getränke? — ● Klar, gern!"
   },
   {
    "id": "kb_8b",
    "source": "KB",
    "badge": "KB 8b",
    "title": "Wichtigste Infos weitergeben",
    "instruction": "Jemand aus dem Kurs möchte mitkommen. Geben Sie ihm die wichtigsten Informationen aus Ihrem Gespräch in 8a.",
    "type": "writing",
    "promptText": "Wir treffen uns am … um … Uhr bei …\nIch bringe … mit und … kümmert sich um …",
    "solutionText": "Beispiel: „Wir fahren am Sonntag um 10 Uhr an den See. Treffpunkt ist der Hauptbahnhof um 9:45 Uhr. Ich kümmere mich um die Brote und Max bringt Getränke mit.“"
   },
   {
    "id": "kb_9a",
    "source": "KB",
    "badge": "KB 9a",
    "title": "Chat: Milan und Mereth + Gut gesagt (Mitleid)",
    "instruction": "Milan schreibt Mereth. Fassen Sie die Nachrichten zusammen. „Gut gesagt: Mitleid ausdrücken“ hören Sie in KB 2.45.",
    "audioId": "kb_2_45",
    "redemittelId": "r_mitleid",
    "stimulusHtml": "<div class=\"note-box\" style=\"margin-bottom:10px;\">\n        <strong>Chat (KB 9a)</strong><br>\n        <b>Milan:</b> Hey, wie ist die Kajak-Tour? · <b>Mereth:</b> Alles bestens. Und bei dir?<br>\n        <b>Milan:</b> Ich lese gerade eine Mail. Und ich ärgere mich total! · <b>Mereth:</b> <em>Worüber</em> denn?<br>\n        <b>Milan:</b> Über die Prüfung! Sie ist erst nächste Woche. · <b>Mereth:</b> Oh je, du Armer! Aber macht nichts. Ich warte!<br>\n        <b>Milan:</b> <em>Worauf?</em> · <b>Mereth:</b> Nicht worauf – <em>auf wen</em>! Ich warte auf dich natürlich.<br>\n        <b>Milan:</b> Auf mich? Ich freue mich! · <b>Mereth:</b> <em>Worauf?</em> 😉<br>\n        <b>Milan:</b> Ich freue mich auf den Ausflug und auf … · <b>Mereth:</b> <em>Auf wen?</em> Auf mich hoffentlich!<br>\n        <b>Milan:</b> <em>Auf wen</em> sonst??? · <b>Mereth:</b> Na, dann komm schnell!\n      </div>",
    "type": "choice",
    "items": [
     {
      "q": "Warum ärgert sich Milan in dem Chat?",
      "opts": [
       "Weil die Prüfung verschoben worden ist (erst nächste Woche).",
       "Weil die Kajak-Tour ausgefallen ist.",
       "Weil Thilo seine Kamera vergessen hat."
      ],
      "ans": "Weil die Prüfung verschoben worden ist (erst nächste Woche)."
     }
    ],
    "solutionText": "Milan ärgert sich, weil die Prüfung erst nächste Woche ist (sie wurde verschoben)."
   },
   {
    "id": "kb_9b",
    "source": "KB",
    "badge": "KB 9b",
    "title": "W-Fragen mit Präposition: Die Regel",
    "instruction": "Markieren Sie die Fragewörter in 9a. Ergänzen Sie in der Regel Personen, Dingen und Ereignissen.",
    "grammarId": "g_wfragen_praep",
    "type": "cloze",
    "wordBank": [
     "Dingen und Ereignissen",
     "Personen"
    ],
    "items": [
     {
      "pre": "1. wo(r) + Präposition (z. B. Worüber ärgert er sich?) → Frage nach",
      "ans": "Dingen und Ereignissen"
     },
     {
      "pre": "2. Präposition + Fragewort (z. B. Über wen ärgert er sich?) → Frage nach",
      "ans": "Personen"
     }
    ],
    "solutionText": "1. wo(r) + Präposition: Frage nach Dingen und Ereignissen\n2. Präposition + Fragewort: Frage nach Personen"
   },
   {
    "id": "kb_9c",
    "source": "KB",
    "badge": "KB 9c",
    "title": "W-Fragen mit Präposition ergänzen",
    "instruction": "Ergänzen Sie die Fragen.",
    "exampleLine": "1. Milan ärgert sich über [die Prüfung]. → Worüber ärgert sich Milan?",
    "grammarId": "g_wfragen_praep",
    "type": "cloze",
    "items": [
     {
      "pre": "2. Mereth hat mit [Ben] gesprochen. →",
      "post": "hat sie gesprochen?",
      "ans": "Mit wem"
     },
     {
      "pre": "3. Mereth wartet auf [Milan]. →",
      "post": "wartet Mereth?",
      "ans": "Auf wen"
     },
     {
      "pre": "4. Milan freut sich auf [den Ausflug]. →",
      "post": "freut sich Milan?",
      "ans": "Worauf"
     }
    ],
    "solutionText": "1. Worüber (Beispiel) · 2. Mit wem · 3. Auf wen · 4. Worauf"
   },
   {
    "id": "kb_9d",
    "source": "KB",
    "badge": "KB 9d",
    "title": "Fünf Fragen im Kurs",
    "instruction": "Schreiben Sie fünf Fragen. Gehen Sie durch den Kursraum und stellen Sie jede Frage einer anderen Person.",
    "type": "writing",
    "promptText": "1. …\n2. …\n3. …\n4. …\n5. …",
    "solutionText": "Offene Aufgabe. Im Lösungsheft gibt es dazu keine Lösung.\nBeispiel: Woran erinnerst du dich gern? · Worauf freust du dich? · Um wen kümmerst du dich? · Worüber ärgerst du dich? · Mit wem sprichst du oft?",
    "wordBank": [
     "sich erinnern an + Akk.",
     "sich freuen auf + Akk.",
     "sich kümmern um + Akk.",
     "denken an + Akk.",
     "sich ärgern über + Akk.",
     "sprechen mit + Dat.",
     "sich interessieren für + Akk.",
     "warten auf + Akk.",
     "sich vorbereiten auf + Akk."
    ],
    "grammarId": "g_wfragen_praep"
   },
   {
    "id": "kb_10a",
    "source": "KB",
    "badge": "KB 10a",
    "title": "Aussprache: Satzakzent",
    "instruction": "Aussprache: Satzakzent. Hören Sie die Sätze. Welche Information ist dem Sprecher wichtig? Unterstreichen Sie. Den Phonetik-Clip 4 finden Sie bei den Medien.",
    "audioId": "kb_2_46",
    "type": "choice",
    "items": [
     {
      "q": "1. Linda möchte mit ihren Freunden einen Ausflug machen.",
      "opts": [
       "Linda",
       "Freunden",
       "Ausflug"
      ],
      "ans": "Freunden"
     },
     {
      "q": "2. Linda möchte mit ihren Freunden einen Ausflug machen.",
      "opts": [
       "Linda",
       "Freunden",
       "Ausflug"
      ],
      "ans": "Ausflug"
     },
     {
      "q": "3. Sie sind vier Stunden mit dem Kajak gefahren.",
      "opts": [
       "vier",
       "Stunden",
       "Kajak"
      ],
      "ans": "vier"
     },
     {
      "q": "4. Sie sind vier Stunden mit dem Kajak gefahren.",
      "opts": [
       "vier",
       "Stunden",
       "Kajak"
      ],
      "ans": "Kajak"
     }
    ],
    "solutionText": "1. Freunden · 2. Ausflug · 3. vier · 4. Kajak"
   },
   {
    "id": "kb_10b",
    "source": "KB",
    "badge": "KB 10b",
    "title": "Betonungen ausprobieren",
    "instruction": "Probieren Sie es selbst. Sprechen Sie die Sätze mehrmals mit unterschiedlichen Betonungen.",
    "type": "writing",
    "promptText": "Welche Wörter haben Sie betont?",
    "solutionText": "Offene Aufgabe. Im Lösungsheft gibt es dazu keine Lösung.\nBeispiel: 1. THILO macht immer so tolle Fotos. / Thilo macht IMMER so tolle Fotos. / Thilo macht immer so tolle FOTOS."
   },
   {
    "id": "kb_10c",
    "source": "KB",
    "badge": "KB 10c",
    "title": "Drei Sätze über sich",
    "instruction": "Arbeiten Sie zu zweit. Sagen Sie drei Sätze über sich und betonen Sie die wichtige Information. Der/Die andere sagt, welche Information wichtig ist.",
    "type": "writing",
    "promptText": "1. …\n2. …\n3. …",
    "solutionText": "Offene Aufgabe. Im Lösungsheft gibt es dazu keine Lösung.\nBeispiel: Ich stehe jeden Tag um SECHS auf. Mir ist wichtig: um sechs."
   },
   {
    "id": "ub_7a",
    "source": "ÜB",
    "badge": "ÜB 7a",
    "title": "Welche Präposition ist richtig?",
    "instruction": "Welche Präposition ist richtig? Kreuzen Sie an.",
    "grammarId": "g_verben_praep",
    "type": "book-inline-choice",
    "sideImg": {
     "src": "assets/kap11/ub_7a_friends.webp",
     "caption": "Gespräch über Geburtstag & Ausflug"
    },
    "dialogueLines": [
     {
      "sp": "1. ○",
      "parts": [
       "Ich freue mich ",
       {
        "pick": 0,
        "opts": [
         "mit",
         "auf"
        ]
       },
       " Ninas Geburtstag am Samstag. — ● Oh ja, ich auch!"
      ]
     },
     {
      "sp": "2. ○",
      "parts": [
       "Erinnerst du dich noch ",
       {
        "pick": 1,
        "opts": [
         "an",
         "über"
        ]
       },
       " die Party letztes Jahr? — ● Ja, klar, die war toll!"
      ]
     },
     {
      "sp": "3. ○",
      "parts": [
       "Wer kümmert sich ",
       {
        "pick": 2,
        "opts": [
         "um",
         "an"
        ]
       },
       " das Essen? — ● Wir alle!"
      ]
     },
     {
      "sp": "4. ○",
      "parts": [
       "Kommt Nico auch? — ● Nein, er muss sich ",
       {
        "pick": 3,
        "opts": [
         "auf",
         "an"
        ]
       },
       " einen Test vorbereiten."
      ]
     },
     {
      "sp": "5. ○",
      "parts": [
       "Hast du schon ",
       {
        "pick": 4,
        "opts": [
         "zu",
         "mit"
        ]
       },
       " Emma gesprochen? — ● Noch nicht."
      ]
     },
     {
      "sp": "6. ○",
      "parts": [
       "Komm, wir gehen Getränke kaufen. — ● Nein, wir müssen noch ",
       {
        "pick": 5,
        "opts": [
         "um",
         "auf"
        ]
       },
       " Marco warten."
      ]
     }
    ],
    "items": [
     {
      "ans": "auf"
     },
     {
      "ans": "an"
     },
     {
      "ans": "um"
     },
     {
      "ans": "auf"
     },
     {
      "ans": "mit"
     },
     {
      "ans": "auf"
     }
    ],
    "solutionText": "1. auf · 2. an · 3. um · 4. auf · 5. mit · 6. auf"
   },
   {
    "id": "ub_7b",
    "source": "ÜB",
    "badge": "ÜB 7b",
    "title": "Präpositionen und Verben in der richtigen Form",
    "instruction": "Ergänzen Sie die Präpositionen und die Verben in der richtigen Form.",
    "exampleLine": "1. Thilo hat sich um die Tickets gekümmert.",
    "grammarId": "g_verben_praep",
    "type": "book-flow",
    "sideImg": {
     "src": "assets/kap11/kb_7a_kajak.webp",
     "caption": "Kajak-Ausflug"
    },
    "wordBank": [
     "sich erinnern (an)",
     "sich freuen (auf)",
     "sprechen (mit)",
     "sich vorbereiten (auf)",
     "warten (auf)"
    ],
    "flowParts": [
     "2. Mereth hat auch ",
     {
      "num": "(2a)",
      "blank": 0
     },
     " Milan ",
     {
      "num": "(2b)",
      "blank": 1
     },
     ", aber er konnte nicht mitkommen.\n",
     "3. Milan musste ",
     {
      "num": "(3a)",
      "blank": 2
     },
     " eine Prüfung ",
     {
      "num": "(3b)",
      "blank": 3
     },
     ".\n",
     "4. Am Bahnhof mussten sie ",
     {
      "num": "(4a)",
      "blank": 4
     },
     " Thilo ",
     {
      "num": "(4b)",
      "blank": 5
     },
     ", er hat den Bus verpasst!\n",
     "5. Thilo hat Fotos gemacht. So können sie ",
     {
      "num": "(5a)",
      "blank": 6
     },
     " später gut ",
     {
      "num": "(5b)",
      "blank": 7
     },
     " diesen Tag ",
     {
      "num": "(5c)",
      "blank": 8
     },
     ".\n",
     "6. Linda ",
     {
      "num": "(6a)",
      "blank": 9
     },
     " ",
     {
      "num": "(6b)",
      "blank": 10
     },
     " schon ",
     {
      "num": "(6c)",
      "blank": 11
     },
     " den nächsten Kajak-Ausflug."
    ],
    "items": [
     {
      "ans": "mit"
     },
     {
      "ans": "gesprochen"
     },
     {
      "ans": "sich auf"
     },
     {
      "ans": "vorbereiten"
     },
     {
      "ans": "auf"
     },
     {
      "ans": "warten"
     },
     {
      "ans": "sich"
     },
     {
      "ans": "an"
     },
     {
      "ans": "erinnern"
     },
     {
      "ans": "freut"
     },
     {
      "ans": "sich"
     },
     {
      "ans": "auf"
     }
    ],
    "solutionText": "2. mit … gesprochen\n3. sich auf … vorbereiten\n4. auf … warten\n5. sich … an … erinnern\n6. freut sich … auf"
   },
   {
    "id": "ub_8a",
    "source": "ÜB",
    "badge": "ÜB 8a",
    "title": "Ein Treffen planen — Gesprächsteile ordnen",
    "instruction": "Ordnen Sie die Gesprächsteile zu.",
    "audioId": "ub_2_34",
    "exampleLine": "1. ○ Hallo, wie geht’s? → E ● Gut, und dir?",
    "type": "book-two-col",
    "options": [
     "A",
     "B",
     "C",
     "D",
     "E",
     "F"
    ],
    "items": [
     {
      "q": "2. ○ Auch gut. Hast du morgen schon was vor? Wir könnten mal wieder schwimmen gehen.",
      "ans": "D"
     },
     {
      "q": "3. ○ Ach, schade, abends geht es bei mir leider nicht. Wollen wir uns dann am Samstag treffen?",
      "ans": "F"
     },
     {
      "q": "4. ○ Ja, das wäre super. Und wann möchtest du losfahren?",
      "ans": "C"
     },
     {
      "q": "5. ○ Ja, das ist gut. Wo treffen wir uns?",
      "ans": "A"
     },
     {
      "q": "6. ○ Ja, dann bis Samstag um 10 Uhr.",
      "ans": "B"
     }
    ],
    "rightCol": [
     {
      "k": "A",
      "txt": "● An der S-Bahn. Einverstanden?"
     },
     {
      "k": "B",
      "txt": "● Bis dann, ich freue mich!"
     },
     {
      "k": "C",
      "txt": "● Hm, ich denke so gegen zehn. Passt dir das?"
     },
     {
      "k": "D",
      "txt": "● Klar, gern. Aber ich muss bis um sechs arbeiten. Ich kann erst um sieben."
     },
     {
      "k": "E",
      "txt": "● Gut, und dir? (Beispiel 1)"
     },
     {
      "k": "F",
      "txt": "● Ja, das geht. Wenn das Wetter schön ist, fahren wir vielleicht an den Wannsee."
     }
    ],
    "solutionText": "1 E (Beispiel) · 2 D · 3 F · 4 C · 5 A · 6 B"
   },
   {
    "id": "ub_8b",
    "source": "UB",
    "badge": "ÜB 8b",
    "title": "Das Gespräch sprechen",
    "instruction": "Hören Sie und sprechen Sie im Gespräch die Teile A–F.",
    "type": "writing",
    "promptText": "Das habe ich geübt: …",
    "solutionText": "Die Teile A–F stehen in Aufgabe 8a (Reihenfolge: E, D, F, C, A, B).",
    "audioIds": [
     "ub_2_34"
    ]
   },
   {
    "id": "ub_8c",
    "source": "ÜB",
    "badge": "ÜB 8c",
    "title": "Picknick planen (Karten A und B)",
    "instruction": "Gemeinsam etwas planen. Sprechen Sie zu zweit über alle Punkte auf Ihrer Karte. Allein: Schreiben Sie das Gespräch.",
    "redemittelId": "r_planen",
    "type": "writing",
    "stimulusHtml": "<div class=\"bk-dlg-cols\" style=\"margin-bottom:10px;\">\n        <div class=\"bk-dlg-col\">\n          <div class=\"bk-dlg-col-head\">Karte A</div>\n          <div>Sie möchten am Samstag ein Picknick machen:</div>\n          <div>• Beginn gegen 15:00 Uhr</div>\n          <div>• Am Sonntag geht es nicht</div>\n          <div>• Mit dem Fahrrad in den Park fahren</div>\n          <div>• Sie kümmern sich um die Getränke</div>\n        </div>\n        <div class=\"bk-dlg-col\">\n          <div class=\"bk-dlg-col-head\">Karte B</div>\n          <div>Sie planen gemeinsam das Picknick:</div>\n          <div>• Am Samstag erst ab 17:00 Uhr, am Sonntag Zeit</div>\n          <div>• Fragen, wo das Picknick sein soll</div>\n          <div>• Vorschlagen, wer was mitbringt</div>\n          <div>• Sie kümmern sich um Teller und Besteck</div>\n        </div>\n      </div>",
    "promptText": "A: Wollen wir am Samstag ein Picknick machen? …\nB: …",
    "solutionText": "Beispiel:\nA: Wollen wir am Samstag um 15 Uhr im Park ein Picknick machen? — B: Samstag geht bei mir leider erst ab 17 Uhr, Sonntag hätte ich Zeit. — A: Sonntag geht bei mir nicht. Dann lieber Samstag um 17 Uhr! Fahren wir mit dem Fahrrad in den Park? — B: Ja, gern! Ich kümmere mich um Teller und Besteck, und du bringst Getränke mit?"
   },
   {
    "id": "ub_9a",
    "source": "ÜB",
    "badge": "ÜB 9a",
    "title": "Was gehört zusammen? Fragewort + Antwort",
    "instruction": "Was gehört zusammen? Verbinden Sie.",
    "exampleLine": "1. Ich freu‘ mich so! → Auf wen? – Auf meine Freundin. Sie kommt heute zurück.",
    "grammarId": "g_wfragen_praep",
    "type": "book-two-col",
    "options": [
     "Mit wem? – Mit meinen Eltern.",
     "Worüber? – Über ein Problem in meiner Firma.",
     "Worauf? – Auf meine Prüfung. Sie ist echt schwer.",
     "Woran? – An das Treffen letzte Woche."
    ],
    "items": [
     {
      "q": "2. Moment, ich telefoniere.",
      "ans": "Mit wem? – Mit meinen Eltern."
     },
     {
      "q": "3. Wir unterhalten uns gerade.",
      "ans": "Worüber? – Über ein Problem in meiner Firma."
     },
     {
      "q": "4. Ich bereite mich heute vor.",
      "ans": "Worauf? – Auf meine Prüfung. Sie ist echt schwer."
     },
     {
      "q": "5. Erinnerst du dich noch?",
      "ans": "Woran? – An das Treffen letzte Woche."
     }
    ],
    "rightCol": [
     {
      "k": "2",
      "txt": "Mit wem? – Mit meinen Eltern."
     },
     {
      "k": "3",
      "txt": "Worüber? – Über ein Problem in meiner Firma."
     },
     {
      "k": "4",
      "txt": "Worauf? – Auf meine Prüfung. Sie ist echt schwer."
     },
     {
      "k": "5",
      "txt": "Woran? – An das Treffen letzte Woche."
     }
    ],
    "solutionText": "2. Mit wem? – Mit meinen Eltern.\n3. Worüber? – Über ein Problem in meiner Firma.\n4. Worauf? – Auf meine Prüfung. Sie ist echt schwer.\n5. Woran? – An das Treffen letzte Woche."
   },
   {
    "id": "ub_9b",
    "source": "ÜB",
    "badge": "ÜB 9b",
    "title": "Fragewort bilden (Dinge/Ereignisse vs. Personen)",
    "instruction": "Welches Fragewort ist für die unterstrichene Information nötig? Schreiben Sie.",
    "exampleLine": "1. Stefano bereitet sich [auf das Bewerbungsgespräch] vor. → Worauf?",
    "grammarId": "g_wfragen_praep",
    "type": "book-pair-2col",
    "items": [
     {
      "pre": "Dinge: 2. Ilva denkt immer [an ihre Arbeit]. →",
      "ans": "Woran",
      "alt": [
       "Woran?"
      ]
     },
     {
      "pre": "Personen: 6. Mereth unterhält sich [mit Milan]. →",
      "ans": "Mit wem",
      "alt": [
       "Mit wem?"
      ]
     },
     {
      "pre": "Dinge: 3. Yara kümmert sich [um die Tickets]. →",
      "ans": "Worum",
      "alt": [
       "Worum?"
      ]
     },
     {
      "pre": "Personen: 7. Pia wartet [auf Ben]. →",
      "ans": "Auf wen",
      "alt": [
       "Auf wen?"
      ]
     },
     {
      "pre": "Dinge: 4. Franz interessiert sich [für Computer]. →",
      "ans": "Wofür",
      "alt": [
       "Wofür?"
      ]
     },
     {
      "pre": "Personen: 8. Franz denkt [an seine alten Freunde]. →",
      "ans": "An wen",
      "alt": [
       "An wen?"
      ]
     },
     {
      "pre": "Dinge: 5. Valentin freut sich [über das schöne Wetter]. →",
      "ans": "Worüber",
      "alt": [
       "Worüber?"
      ]
     },
     {
      "pre": "Personen: 9. Linda kümmert sich [um das Kind]. →",
      "ans": "Um wen",
      "alt": [
       "Um wen?"
      ]
     },
     {
      "pre": "Personen: 10. Milan ärgert sich [über seinen Bruder]. →",
      "ans": "Über wen",
      "alt": [
       "Über wen?"
      ]
     }
    ],
    "solutionText": "Dinge: 2. Woran? · 3. Worum? · 4. Wofür? · 5. Worüber?\nPersonen: 6. Mit wem? · 7. Auf wen? · 8. An wen? · 9. Um wen? · 10. Über wen?"
   },
   {
    "id": "ub_9c",
    "source": "UB",
    "badge": "ÜB 9c",
    "title": "Fragewörter in Ihrer Sprache",
    "instruction": "Wie ist das in Ihrer Sprache? Gibt es Verben mit Präpositionen? Wie bildet man die Fragewörter? Vergleichen Sie.",
    "type": "writing",
    "promptText": "In meiner Sprache …",
    "solutionText": "Offene Aufgabe. Im Lösungsheft gibt es dazu keine Lösung.\nBeispiel: Im Englischen steht die Präposition oft am Ende: What are you waiting for?",
    "grammarId": "g_wfragen_praep"
   },
   {
    "id": "ub_9d",
    "source": "ÜB",
    "badge": "ÜB 9d",
    "title": "Dialoge mit Fragewörtern ergänzen",
    "instruction": "Wählen Sie. A: Ergänzen Sie die Fragen mit den Wörtern unten. B: Ergänzen Sie die Fragen.",
    "exampleLine": "1. ○ Wir haben lange diskutiert. — ● Und worüber? Wahrscheinlich wieder über Sport?",
    "grammarId": "g_wfragen_praep",
    "type": "book-dialogue",
    "wordBank": [
     "Über wen",
     "Worüber",
     "auf wen",
     "An wen",
     "wofür"
    ],
    "dialogueCols": [
     {
      "heading": "Alltagsgespräche",
      "img": {
       "src": "assets/kap11/ub_9d_buero.webp",
       "caption": "Kollegen im Büroflur"
      },
      "lines": [
       {
        "sp": "2. ○",
        "parts": [
         "Tina hat sich gestern im Büro so über einen Kollegen geärgert!"
        ]
       },
       {
        "sp": "●",
        "parts": [
         {
          "num": "(2)",
          "blank": 0
         },
         "? Wieder über Herrn Keller?"
        ]
       },
       {
        "sp": "3. ○",
        "parts": [
         "Ich habe heute lange mit Björn gesprochen."
        ]
       },
       {
        "sp": "●",
        "parts": [
         {
          "num": "(3)",
          "blank": 1
         },
         "? Über die Arbeit?"
        ]
       },
       {
        "sp": "4. ○",
        "parts": [
         "Hey, ",
         {
          "num": "(4)",
          "blank": 2
         },
         " wartest du denn? Auf Mereth? — ● Nein, auf meinen Freund."
        ]
       },
       {
        "sp": "5. ○",
        "parts": [
         "Sieh mal das Foto mit den Studenten aus Italien! ",
         {
          "num": "(5)",
          "blank": 3
         },
         " erinnerst du dich noch? — ● An Pietro."
        ]
       },
       {
        "sp": "6. ○",
        "parts": [
         "Interessierst du dich eigentlich für Sport? — ● Ja, besonders für Tennis. Und du, ",
         {
          "num": "(6)",
          "blank": 4
         },
         " interessierst du dich?"
        ]
       }
      ]
     }
    ],
    "items": [
     {
      "ans": "Über wen"
     },
     {
      "ans": "Worüber"
     },
     {
      "ans": "auf wen"
     },
     {
      "ans": "An wen"
     },
     {
      "ans": "wofür"
     }
    ],
    "solutionText": "2. Über wen · 3. Worüber · 4. auf wen · 5. An wen · 6. wofür"
   },
   {
    "id": "ub_10a",
    "source": "ÜB",
    "badge": "ÜB 10a",
    "title": "Aussprache: Satzakzent und Bedeutung",
    "instruction": "Aussprache: Satzakzent. Hören Sie. Welche Bedeutung hat der Satz mit dieser Betonung? Ordnen Sie zu. Sprechen Sie die Dialoge dann zu zweit.",
    "audioId": "ub_2_35",
    "exampleLine": "1. MEIN Freund Markus hat 100 Euro verloren. → C Nicht dein Freund.",
    "type": "book-two-col",
    "options": [
     "A",
     "B",
     "C",
     "D",
     "E",
     "F",
     "G"
    ],
    "items": [
     {
      "q": "2. Mein FREUND Markus hat 100 Euro verloren.",
      "ans": "E"
     },
     {
      "q": "3. Mein Freund MARKUS hat 100 Euro verloren.",
      "ans": "F"
     },
     {
      "q": "4. Mein Freund Markus HAT 100 Euro verloren.",
      "ans": "G"
     },
     {
      "q": "5. Mein Freund Markus hat 100 Euro verloren. (Betonung: 100)",
      "ans": "B"
     },
     {
      "q": "6. Mein Freund Markus hat 100 EURO verloren.",
      "ans": "A"
     },
     {
      "q": "7. Mein Freund Markus hat 100 Euro VERLOREN.",
      "ans": "D"
     }
    ],
    "rightCol": [
     {
      "k": "A",
      "txt": "Nicht Dollar, es waren Euro."
     },
     {
      "k": "B",
      "txt": "Nicht 10! Wirklich 100 Euro."
     },
     {
      "k": "C",
      "txt": "Nicht dein Freund. (Beispiel 1)"
     },
     {
      "k": "D",
      "txt": "Er hat das Geld nicht gefunden!"
     },
     {
      "k": "E",
      "txt": "Nicht mein Kollege Markus."
     },
     {
      "k": "F",
      "txt": "Nicht mein Freund Ben!"
     },
     {
      "k": "G",
      "txt": "Wirklich, das ist wahr."
     }
    ],
    "solutionText": "1 C (Beispiel) · 2 E · 3 F · 4 G · 5 B · 6 A · 7 D"
   },
   {
    "id": "ub_10b",
    "source": "UB",
    "badge": "ÜB 10b",
    "title": "Einen Satz anders betonen",
    "instruction": "Arbeiten Sie zu zweit. Jede/r notiert einen Satz und unterstreicht drei verschiedene Betonungen. Tauschen Sie die Sätze und sprechen Sie mit den Betonungen.",
    "type": "writing",
    "promptText": "Mein Satz: …\nBetonungen: 1. …, 2. …, 3. …",
    "solutionText": "Offene Aufgabe. Im Lösungsheft gibt es dazu keine Lösung.\nBeispiel: MEINE Schwester kommt morgen. / Meine SCHWESTER kommt morgen. / Meine Schwester kommt MORGEN."
   }
  ],
  "sub": "KB S. 56–57 · ÜB S. 134–136"
 },
 {
  "id": "mod5",
  "short": "Leben wie damals, Sprichwörter & WG",
  "title": "Modul 5 · Leben wie damals, Sprichwörter, Netzwerk-WG & Rückblick",
  "subtitle": "KB S. 58–61 · ÜB S. 136–141",
  "tasks": [
   {
    "id": "kb_11a",
    "source": "KB",
    "badge": "KB 11a–b",
    "title": "Texte erschließen: Leben wie damals (Text A und Text B)",
    "instruction": "Arbeiten Sie zu zweit. Jede/r liest einen Text. Was vermuten Sie? Was passt in die Lücken?",
    "sideImg": {
     "src": "assets/kap11/kb_11a_bauernhof.webp",
     "caption": "Bauernhof im Schwarzwald"
    },
    "type": "book-flow",
    "wordBank": [
     "zu Fuß gehen",
     "Anzeige",
     "Brot",
     "Supermarkt",
     "Heizung",
     "Internet",
     "Zeitung",
     "Dorf",
     "Gemüse",
     "Auto",
     "Winter",
     "Computer"
    ],
    "flowParts": [
     "Text A – Leben wie damals:\n",
     "Wir haben Familie Ketterer im Schwarzwald besucht. Der Hof liegt weit weg vom nächsten Dorf. Das letzte Stück kann man nicht mit dem Auto fahren, man muss ",
     {
      "num": "(A1)",
      "blank": 0
     },
     ". „Vor sechs Jahren haben wir eine ",
     {
      "num": "(A2)",
      "blank": 1
     },
     " in der Zeitung gelesen.“ Sie produzieren Obst, Gemüse und Fleisch. Auch ihr eigenes ",
     {
      "num": "(A3)",
      "blank": 2
     },
     " backen sie. Wenn sie einkaufen müssen, fahren sie zum ",
     {
      "num": "(A4)",
      "blank": 3
     },
     ". Eine ",
     {
      "num": "(A5)",
      "blank": 4
     },
     " haben sie nicht, sie heizen mit Holz. Sie haben einen Computer und ",
     {
      "num": "(A6)",
      "blank": 5
     },
     ".\n\n",
     "Text B – Unser einfaches Leben:\n",
     "Hallo, wir sind Familie Ketterer! Vor sechs Jahren haben wir eine Anzeige in der ",
     {
      "num": "(B1)",
      "blank": 6
     },
     " gelesen. Wir wohnen weit weg vom nächsten ",
     {
      "num": "(B2)",
      "blank": 7
     },
     ". Wir produzieren Obst, ",
     {
      "num": "(B3)",
      "blank": 8
     },
     " und Fleisch. Ein ",
     {
      "num": "(B4)",
      "blank": 9
     },
     " haben wir nicht. Unser Haus ist alt und im ",
     {
      "num": "(B5)",
      "blank": 10
     },
     " ist es oft kühl. Aber wir haben einen ",
     {
      "num": "(B6)",
      "blank": 11
     },
     " und Internet."
    ],
    "items": [
     {
      "ans": "zu Fuß gehen"
     },
     {
      "ans": "Anzeige"
     },
     {
      "ans": "Brot"
     },
     {
      "ans": "Supermarkt"
     },
     {
      "ans": "Heizung"
     },
     {
      "ans": "Internet"
     },
     {
      "ans": "Zeitung"
     },
     {
      "ans": "Dorf"
     },
     {
      "ans": "Gemüse"
     },
     {
      "ans": "Auto"
     },
     {
      "ans": "Winter"
     },
     {
      "ans": "Computer"
     }
    ],
    "solutionText": "Text A: 1 zu Fuß gehen · 2 Anzeige · 3 Brot · 4 Supermarkt · 5 Heizung · 6 Internet\nText B: 1 Zeitung · 2 Dorf · 3 Gemüse · 4 Auto · 5 Winter · 6 Computer"
   },
   {
    "id": "kb_11b",
    "source": "KB",
    "badge": "KB 11b",
    "title": "Informationen vergleichen",
    "instruction": "Welche Informationen fehlen Ihnen? Fragen Sie Ihren Partner / Ihre Partnerin und vergleichen Sie. Haben Sie die Lücken richtig gefüllt?",
    "type": "writing",
    "promptText": "Das letzte Stück zu dem Bauernhof muss man zu Fuß gehen. Ist das richtig?",
    "solutionText": "Text A: 1 zu Fuß gehen, 2 Anzeige, 3 Brot, 4 Supermarkt, 5 Heizung, 6 Internet\nText B: 1 Zeitung, 2 Dorf, 3 Gemüse, 4 Auto, 5 Winter, 6 Computer"
   },
   {
    "id": "kb_11c",
    "source": "KB",
    "badge": "KB 11c",
    "title": "Das Leben von Familie Ketterer",
    "instruction": "Wie finden Sie das Leben von Familie Ketterer? Sprechen Sie zu zweit.",
    "type": "writing",
    "promptText": "Ich finde das Leben von Familie Ketterer …",
    "solutionText": "Offene Aufgabe. Im Lösungsheft gibt es dazu keine Lösung.\nBeispiel: Ich finde das Leben von Familie Ketterer interessant, aber sehr anstrengend."
   },
   {
    "id": "kb_11d",
    "source": "KB",
    "badge": "KB 11c–d",
    "title": "Worauf könnten Sie verzichten?",
    "instruction": "Worauf könnten Sie gut/nicht verzichten und warum? Schreiben Sie einen kurzen Text.",
    "type": "writing",
    "promptText": "Ich finde das Leben von Familie Ketterer interessant, aber ich könnte nicht …",
    "solutionText": "Beispiellösung:\n„Ich finde das Leben von Familie Ketterer sehr ruhig und gesund. Ich könnte gut auf das Auto verzichten, weil ich gern Fahrrad fahre. Aber auf eine Heizung im Winter und schnelles Internet könnte ich nicht verzichten.“"
   },
   {
    "id": "kb_12a",
    "source": "KB",
    "badge": "KB 12a",
    "title": "Sprichwörter zum Thema „Zeit“",
    "instruction": "Lesen Sie die Sprichwörter zum Thema „Zeit“. Welches Bild passt? Ordnen Sie zu.",
    "images": [
     {
      "src": "assets/kap11/kb_12a_A.webp",
      "caption": "Bild A",
      "size": "sm"
     },
     {
      "src": "assets/kap11/kb_12a_B.webp",
      "caption": "Bild B",
      "size": "sm"
     },
     {
      "src": "assets/kap11/kb_12a_C.webp",
      "caption": "Bild C",
      "size": "sm"
     },
     {
      "src": "assets/kap11/kb_12a_D.webp",
      "caption": "Bild D",
      "size": "sm"
     },
     {
      "src": "assets/kap11/kb_12a_E.webp",
      "caption": "Bild E",
      "size": "sm"
     },
     {
      "src": "assets/kap11/kb_12a_F.webp",
      "caption": "Bild F",
      "size": "sm"
     }
    ],
    "type": "book-two-col",
    "options": [
     "a",
     "b",
     "c",
     "d",
     "e",
     "f"
    ],
    "items": [
     {
      "q": "Bild A (Uhr als Krankenschwester heilt verletztes Herz)",
      "ans": "e"
     },
     {
      "q": "Bild B (Uhr kocht geduldig am Topf – „2 Std“)",
      "ans": "f"
     },
     {
      "q": "Bild C (Frau grübelt auf dem Sofa, Uhr zeigt Idee)",
      "ans": "d"
     },
     {
      "q": "Bild D (Uhr rennt mit Koffer und Geldscheinen)",
      "ans": "c"
     },
     {
      "q": "Bild E (Uhr hakt heute Aufgaben ab)",
      "ans": "b"
     },
     {
      "q": "Bild F (Frühes Aufstehen um 5:00 Uhr neben Gold)",
      "ans": "a"
     }
    ],
    "rightCol": [
     {
      "k": "a",
      "txt": "Morgenstund’ hat Gold im Mund."
     },
     {
      "k": "b",
      "txt": "Was du heute kannst besorgen, das verschiebe nicht auf morgen."
     },
     {
      "k": "c",
      "txt": "Zeit ist Geld."
     },
     {
      "k": "d",
      "txt": "Kommt Zeit, kommt Rat."
     },
     {
      "k": "e",
      "txt": "Die Zeit heilt alle Wunden."
     },
     {
      "k": "f",
      "txt": "Gut’ Ding will Weile haben."
     }
    ],
    "solutionText": "Offizielle Lösung (KB 12a): A e · B f · C d · D c · E b · F a"
   },
   {
    "id": "kb_12b",
    "source": "KB",
    "badge": "KB 12b",
    "title": "Welches Sprichwort passt zu welcher Erklärung?",
    "instruction": "Welches Sprichwort passt zu welcher Erklärung? Ordnen Sie zu.",
    "videoId": "vid_31",
    "type": "book-two-col",
    "options": [
     "a",
     "b",
     "c",
     "d",
     "e",
     "f"
    ],
    "items": [
     {
      "q": "1. Man soll Dinge am besten sofort erledigen.",
      "ans": "b"
     },
     {
      "q": "2. Am Morgen kann man besonders gut arbeiten und viel schaffen.",
      "ans": "a"
     },
     {
      "q": "3. Wenn viel Zeit vergangen ist, vergisst man auch Enttäuschungen.",
      "ans": "e"
     },
     {
      "q": "4. Man sollte seine Zeit effektiv nutzen.",
      "ans": "c"
     },
     {
      "q": "5. Wenn etwas gut werden soll, braucht man Zeit.",
      "ans": "f"
     },
     {
      "q": "6. Man findet die Lösung für ein Problem, wenn man wartet.",
      "ans": "d"
     }
    ],
    "rightCol": [
     {
      "k": "a",
      "txt": "Morgenstund’ hat Gold im Mund."
     },
     {
      "k": "b",
      "txt": "Was du heute kannst besorgen, das verschiebe nicht auf morgen."
     },
     {
      "k": "c",
      "txt": "Zeit ist Geld."
     },
     {
      "k": "d",
      "txt": "Kommt Zeit, kommt Rat."
     },
     {
      "k": "e",
      "txt": "Die Zeit heilt alle Wunden."
     },
     {
      "k": "f",
      "txt": "Gut’ Ding will Weile haben."
     }
    ],
    "solutionText": "1 b · 2 a · 3 e · 4 c · 5 f · 6 d"
   },
   {
    "id": "kb_12c",
    "source": "KB",
    "badge": "KB 12c",
    "title": "Sprichwörter in anderen Sprachen",
    "instruction": "Welche Sprichwörter zum Thema „Zeit“ gibt es in Ihrer oder in anderen Sprachen? Recherchieren und erklären Sie.",
    "type": "writing",
    "promptText": "In meiner Sprache sagt man: …\nDas bedeutet: …",
    "solutionText": "Offene Aufgabe. Im Lösungsheft gibt es dazu keine Lösung.\nBeispiel: Auf Englisch sagt man: “Time flies.” Das bedeutet: Die Zeit vergeht schnell."
   },
   {
    "id": "kb_12d",
    "source": "KB",
    "badge": "KB 12d",
    "title": "Zwei Dialoge mit Sprichwort",
    "instruction": "Arbeiten Sie zu zweit. Wählen Sie zwei Sprichwörter und schreiben Sie zwei kurze Dialoge mit je einem Sprichwort. Spielen Sie die Dialoge vor.",
    "type": "writing",
    "promptText": "Dialog 1: …\nDialog 2: …",
    "solutionText": "Offene Aufgabe. Im Lösungsheft gibt es dazu keine Lösung.\nBeispiel: ○ Ich weiß nicht, welche Stelle ich nehmen soll. ● Warte noch ein paar Tage. Kommt Zeit, kommt Rat."
   },
   {
    "id": "kb_13",
    "source": "KB",
    "badge": "KB 13",
    "title": "Netzwerk-WG Szene 29: Träume",
    "instruction": "Träume. Sehen Sie Szene 29. Was machen Bea, Luca und Max? Was würden sie gern machen? Sprechen Sie zu zweit.",
    "videoId": "vid_29",
    "images": [
     {
      "src": "assets/kap11/kb_13_wg.webp",
      "caption": "A Bea · B Max · C Luca (Szene 29)",
      "size": "lg"
     }
    ],
    "wordBank": [
     "die Wohnung putzen",
     "seine Freundin treffen",
     "draußen sein",
     "schlafen",
     "ein Buch lesen",
     "Koffer und Kisten packen",
     "spazieren gehen",
     "für die Uni lernen",
     "am Handy spielen",
     "Pizza essen",
     "Zeitung lesen",
     "auf dem Bett liegen"
    ],
    "type": "writing",
    "promptText": "Bea muss …, aber sie würde gern …\nMax muss …, aber er würde gern …\nLuca muss …, aber er würde gern …",
    "solutionText": "Offizielle Lösung (KB 13):\n• Bea: muss Koffer und Kisten packen; würde gern auf dem Bett liegen, schlafen oder draußen spazieren gehen.\n• Max: muss für die Uni lernen; würde gern am Handy spielen oder seine Freundin treffen.\n• Luca: muss die Wohnung putzen; würde gern Zeitung oder ein Buch lesen und Pizza essen."
   },
   {
    "id": "kb_14a",
    "source": "KB",
    "badge": "KB 14a",
    "title": "Netzwerk-WG Szene 30: Annas Tag",
    "instruction": "Annas Tag. Sehen Sie Szene 30. Was hat Anna gemacht? Ergänzen Sie und vergleichen Sie zu zweit.",
    "videoId": "vid_30",
    "sideImg": {
     "src": "assets/kap11/kb_14a_anna.webp",
     "caption": "Anna berichtet von ihrem freien Tag"
    },
    "type": "book-flow",
    "flowParts": [
     "Anna hat zuerst im Park ",
     {
      "num": "(1)",
      "blank": 0
     },
     ".\n",
     "Dann hat sie ",
     {
      "num": "(2)",
      "blank": 1
     },
     " und ",
     {
      "num": "(3)",
      "blank": 2
     },
     ".\n",
     "Und gerade hat sie noch ihre Freundin Clara ",
     {
      "num": "(4)",
      "blank": 3
     },
     "."
    ],
    "items": [
     {
      "ans": "Eis gegessen"
     },
     {
      "ans": "gelesen"
     },
     {
      "ans": "Pizza gegessen"
     },
     {
      "ans": "im Café getroffen"
     }
    ],
    "solutionText": "1. Eis gegessen · 2. gelesen · 3. Pizza gegessen · 4. im Café getroffen"
   },
   {
    "id": "kb_14b",
    "source": "KB",
    "badge": "KB 14b",
    "title": "Was würden Sie jetzt gern machen?",
    "instruction": "Was würden Sie jetzt gern machen? Wo wären Sie gern? Sprechen Sie zu zweit.",
    "type": "writing",
    "promptText": "Ich wäre jetzt gern …\nIch würde jetzt gern …",
    "solutionText": "Offene Aufgabe. Im Lösungsheft gibt es dazu keine Lösung.\nBeispiel: Ich wäre jetzt gern am Strand. Ich würde jetzt gern ein Eis essen.",
    "grammarId": "g_konj2"
   },
   {
    "id": "kb_15a",
    "source": "KB",
    "badge": "KB 15a–b",
    "title": "Netzwerk-WG Szene 31: Kommt Zeit, kommt Rat",
    "instruction": "Kommt Zeit, kommt Rat. Sehen Sie die Fotos an und beschreiben Sie sie. Welches Sprichwort passt wo? Ordnen Sie zu. Sehen Sie dann Szene 31 zur Kontrolle.",
    "videoId": "vid_31",
    "images": [
     {
      "src": "assets/kap11/kb_15a_A.webp",
      "caption": "Foto A",
      "size": "sm"
     },
     {
      "src": "assets/kap11/kb_15a_B.webp",
      "caption": "Foto B",
      "size": "sm"
     },
     {
      "src": "assets/kap11/kb_15a_C.webp",
      "caption": "Foto C",
      "size": "sm"
     },
     {
      "src": "assets/kap11/kb_15a_D.webp",
      "caption": "Foto D",
      "size": "sm"
     }
    ],
    "type": "cloze",
    "items": [
     {
      "pre": "Foto A → Nr. (1–4):",
      "ans": "4"
     },
     {
      "pre": "Foto B → Nr. (1–4):",
      "ans": "3"
     },
     {
      "pre": "Foto C → Nr. (1–4):",
      "ans": "2"
     },
     {
      "pre": "Foto D → Nr. (1–4):",
      "ans": "1"
     },
     {
      "pre": "15b. Welches Sprichwort sagt Luca?",
      "ans": "Der frühe Vogel fängt den Wurm.",
      "alt": [
       "Der frühe Vogel fängt den Wurm"
      ]
     }
    ],
    "stimulusHtml": "<div class=\"note-box\" style=\"margin-bottom:10px;\"><strong>Sprichwörter:</strong> 1. Zeit ist Geld. · 2. Die Zeit heilt alle Wunden. · 3. Kommt Zeit, kommt Rat. · 4. Morgenstund’ hat Gold im Mund.</div>",
    "solutionText": "15a: A 4 (Morgenstund’ hat Gold im Mund.) · B 3 (Kommt Zeit, kommt Rat.) · C 2 (Die Zeit heilt alle Wunden.) · D 1 (Zeit ist Geld.)\n15b: Luca sagt: „Der frühe Vogel fängt den Wurm.“"
   },
   {
    "id": "kb_15b",
    "source": "KB",
    "badge": "KB 15b",
    "title": "Lucas Sprichwort",
    "instruction": "Welches Sprichwort sagt Luca? Gibt es ein ähnliches Sprichwort auch in Ihrer Sprache?",
    "type": "writing",
    "promptText": "Luca sagt: …",
    "solutionText": "Luca sagt: „Der frühe Vogel fängt den Wurm.“",
    "videoId": "vid_31"
   },
   {
    "id": "ub_11a",
    "source": "ÜB",
    "badge": "ÜB 11a",
    "title": "Artikel ergänzen: der, die oder das?",
    "instruction": "Ergänzen Sie die Artikel. Der Text im Kursbuch hilft bei vielen Wörtern.",
    "type": "book-pair-2col",
    "wordBank": [
     "der",
     "die",
     "das"
    ],
    "items": [
     {
      "pre": "1.",
      "post": "Bauernhof",
      "ans": "der"
     },
     {
      "pre": "4.",
      "post": "Strom",
      "ans": "der"
     },
     {
      "pre": "7.",
      "post": "Telefon",
      "ans": "das"
     },
     {
      "pre": "2.",
      "post": "Auto",
      "ans": "das"
     },
     {
      "pre": "5.",
      "post": "Fernseher",
      "ans": "der"
     },
     {
      "pre": "8.",
      "post": "Computer",
      "ans": "der"
     },
     {
      "pre": "3.",
      "post": "Heizung",
      "ans": "die"
     },
     {
      "pre": "6.",
      "post": "Handy",
      "ans": "das"
     },
     {
      "pre": "9.",
      "post": "Internet",
      "ans": "das"
     }
    ],
    "solutionText": "1. der Bauernhof · 2. das Auto · 3. die Heizung · 4. der Strom · 5. der Fernseher · 6. das Handy · 7. das Telefon · 8. der Computer · 9. das Internet"
   },
   {
    "id": "ub_11b",
    "source": "ÜB",
    "badge": "ÜB 11b",
    "title": "Das Leben von Familie Ketterer (Verben)",
    "instruction": "Das Leben von Familie Ketterer. Ergänzen Sie die Verben in der richtigen Form.",
    "wordBank": [
     "produzieren",
     "heizen",
     "lesen",
     "backen",
     "genießen",
     "bereuen",
     "fahren"
    ],
    "type": "book-flow",
    "flowParts": [
     "1. Familie Ketterer hat vor sechs Jahren eine interessante Anzeige ",
     {
      "num": "(1)",
      "blank": 0
     },
     ".\n",
     "2. Sie sind auf einen einsamen Bauernhof im Schwarzwald gezogen, aber sie haben diese Entscheidung nie ",
     {
      "num": "(2)",
      "blank": 1
     },
     ".\n",
     "3. Die Familie ",
     {
      "num": "(3a)",
      "blank": 2
     },
     " ihr eigenes Obst und Gemüse. Auch ihr Brot ",
     {
      "num": "(3b)",
      "blank": 3
     },
     " sie selbst.\n",
     "4. Wenn sie im Supermarkt einkaufen möchten, ",
     {
      "num": "(4)",
      "blank": 4
     },
     " sie mit dem Fahrrad oder der Kutsche.\n",
     "5. Der Bauernhof ist groß, aber alt. Im Winter ist es oft kalt, sie müssen mit Holz ",
     {
      "num": "(5)",
      "blank": 5
     },
     ".\n",
     "6. Das Leben von Familie Ketterer ist oft anstrengend, aber sie ",
     {
      "num": "(6)",
      "blank": 6
     },
     " es."
    ],
    "items": [
     {
      "ans": "gelesen"
     },
     {
      "ans": "bereut"
     },
     {
      "ans": "produziert"
     },
     {
      "ans": "backt"
     },
     {
      "ans": "fahren"
     },
     {
      "ans": "heizen"
     },
     {
      "ans": "genießen"
     }
    ],
    "solutionText": "1. gelesen · 2. bereut · 3. produziert / backt · 4. fahren · 5. heizen · 6. genießen"
   },
   {
    "id": "ub_11c",
    "source": "ÜB",
    "badge": "ÜB 11c",
    "title": "Umfrage: Worauf können Sie verzichten?",
    "instruction": "Lesen Sie die Umfrage. Sind die Sätze richtig oder falsch? Kreuzen Sie an.",
    "stimulusHtml": "<div class=\"bk-dlg-cols\" style=\"margin-bottom:12px;\">\n        <div class=\"bk-dlg-col\">\n          <div class=\"bk-dlg-col-head\">Massimo T., 40 &amp; Ingrid P., 58</div>\n          <div style=\"margin-bottom:8px;\">„Leben wie vor hundert Jahren – das ist nichts für mich. Aber letztes Jahr bin ich mit meiner Familie in ein kleines Dorf gezogen. Unser Haus ist alt, einfach und klein, wir brauchen nicht viel Platz. Ich liebe unseren Garten, ohne den könnte ich nicht mehr leben.“ — <em>Massimo T.</em></div>\n          <div>„Ich glaube, ich könnte auf Vieles verzichten. Ständig neue Kleidung oder Schuhe brauche ich nicht. Aber ich gehe gerne ins Museum und ins Theater und treffe dort meine Freunde. Auf diese Dinge möchte ich nicht verzichten.“ — <em>Ingrid P.</em></div>\n        </div>\n        <div class=\"bk-dlg-col\">\n          <div class=\"bk-dlg-col-head\">Lea M., 28 &amp; Fred K., 36</div>\n          <div style=\"margin-bottom:8px;\">„Ich denke, ich könnte auf mein Auto verzichten. Ich fahre gar nicht oft, denn meistens steht man im Stau oder findet keinen Parkplatz. Aber mein Fahrrad brauche ich unbedingt, denn so bin ich mobil und schnell.“ — <em>Lea M.</em></div>\n          <div>„Ich sehe gern Filme, aber auf meinen Fernseher kann ich verzichten. Heute kann man Serien und Filme im Internet ansehen. Ich glaube, ich verkaufe ihn. Aber auf meinen Laptop kann ich nicht verzichten.“ — <em>Fred K.</em></div>\n        </div>\n      </div>",
    "type": "tf",
    "items": [
     {
      "q": "1. Massimo vermisst das Leben in der Stadt.",
      "ans": "falsch"
     },
     {
      "q": "2. Massimo könnte nicht auf seinen Garten verzichten.",
      "ans": "richtig"
     },
     {
      "q": "3. Ingrid geht gern mit ihren Freunden ins Theater.",
      "ans": "richtig"
     },
     {
      "q": "4. Neue Kleidung ist für Ingrid sehr wichtig.",
      "ans": "falsch"
     },
     {
      "q": "5. Lea nimmt selten das Auto.",
      "ans": "richtig"
     },
     {
      "q": "6. Lea könnte nicht auf ihr Fahrrad verzichten.",
      "ans": "richtig"
     },
     {
      "q": "7. Fred sieht gern Serien im Fernsehen.",
      "ans": "falsch"
     },
     {
      "q": "8. Seinen Laptop will Fred bald verkaufen.",
      "ans": "falsch"
     }
    ],
    "solutionText": "1 falsch · 2 richtig · 3 richtig · 4 falsch · 5 richtig · 6 richtig · 7 falsch · 8 falsch"
   },
   {
    "id": "ub_12a",
    "source": "ÜB",
    "badge": "ÜB 12a",
    "title": "Sprichwörter in Situationen wählen",
    "instruction": "Die Zeit. Welche Antwort passt? Kreuzen Sie an.",
    "type": "choice",
    "items": [
     {
      "q": "1. Warum müssen wir so früh aufstehen? Wir können auch später ins Büro gehen, oder?",
      "opts": [
       "a Du weißt doch: Morgenstund‘ hat Gold im Mund.",
       "b Du weißt doch: Gut‘ Ding will Weile haben."
      ],
      "ans": "a Du weißt doch: Morgenstund‘ hat Gold im Mund."
     },
     {
      "q": "2. Ach, ich glaube, ich mache das erst morgen. Ich habe jetzt keine Lust mehr.",
      "opts": [
       "a Hey, mach es lieber gleich. Du kennst doch das Sprichwort: Die Zeit heilt alle Wunden.",
       "b Hey, mach es lieber gleich. Du kennst doch das Sprichwort: Was du heute kannst besorgen, das verschiebe nicht auf morgen."
      ],
      "ans": "b Hey, mach es lieber gleich. Du kennst doch das Sprichwort: Was du heute kannst besorgen, das verschiebe nicht auf morgen."
     },
     {
      "q": "3. Ich weiß gar nicht, was ich machen soll. Die Situation ist wirklich schwierig.",
      "opts": [
       "a Jetzt entspann dich erst mal. Kommt Zeit, kommt Rat.",
       "b Jetzt entspann dich erst mal. Zeit ist Geld."
      ],
      "ans": "a Jetzt entspann dich erst mal. Kommt Zeit, kommt Rat."
     }
    ],
    "solutionText": "1 a · 2 b · 3 a"
   },
   {
    "id": "ub_12b",
    "source": "ÜB",
    "badge": "ÜB 12b",
    "title": "Redewendungen mit „Zeit“ zuordnen",
    "instruction": "Ordnen Sie die Redewendungen A–E den Situationen zu. Manchmal gibt es mehrere Möglichkeiten.",
    "type": "book-two-col",
    "options": [
     "A",
     "B",
     "C",
     "D",
     "E"
    ],
    "items": [
     {
      "q": "1. Wir müssen uns beeilen, es ist schon sehr spät.",
      "ans": "E"
     },
     {
      "q": "2. Was, wir haben uns zwei Jahre lang nicht gesehen?",
      "ans": "A"
     },
     {
      "q": "3. Das geht nicht so schnell, aber bald kannst du es.",
      "ans": "B"
     },
     {
      "q": "4. Das ist mir sehr wichtig.",
      "ans": "D"
     },
     {
      "q": "5. Ich muss bald fertig sein, aber eigentlich brauche ich noch viel mehr Zeit.",
      "ans": "C"
     }
    ],
    "rightCol": [
     {
      "k": "A",
      "txt": "Wie die Zeit vergeht!"
     },
     {
      "k": "B",
      "txt": "Das lernst du mit der Zeit."
     },
     {
      "k": "C",
      "txt": "Mir läuft die Zeit davon."
     },
     {
      "k": "D",
      "txt": "Dafür nehme ich mir viel Zeit."
     },
     {
      "k": "E",
      "txt": "Es ist höchste Zeit."
     }
    ],
    "solutionText": "1 E · 2 A · 3 B · 4 D · 5 C"
   },
   {
    "id": "ub_12c",
    "source": "ÜB",
    "badge": "ÜB 12c",
    "title": "Gedicht: „die zeit vergeht“ (Ernst Jandl)",
    "instruction": "Hören Sie das Gedicht und lesen Sie die Aussagen. Welche passt am besten zu Ihrem Eindruck von dem Gedicht? Sprechen Sie zu zweit.",
    "audioId": "ub_2_36",
    "stimulusHtml": "<div class=\"note-box\" style=\"text-align:center;margin-bottom:10px;line-height:1.45;\"><strong>die zeit vergeht</strong><br>lustig<br>luslustigtig<br>lusluslustigtigtig<br>luslusluslustigtigtigtig<br>lusluslusluslustigtigtigtigtig<br>luslusluslusluslustigtigtigtigtigtig<br>lusluslusluslusluslustigtigtigtigtigtigtig<br>luslusluslusluslusluslustigtigtigtigtigtigtigtig<br><em>(Ernst Jandl)</em></div>",
    "type": "writing",
    "promptText": "Aussagen 1–4 aus dem Buch:\n1. Ich sehe eine Pyramide …\n2. Die Zeit vergeht lustig …\n3. Manche Leute finden nur Spaß wichtig.\n4. „lus-lus-tig-tig“: Uhren machen tick, tick. Man hört hier, wie die Zeit vergeht.\n\nMein Eindruck:",
    "solutionText": "Offene Aufgabe: Jede Aussage kann zu Ihrem Eindruck passen."
   },
   {
    "id": "ub_r1",
    "source": "ÜB",
    "badge": "ÜB R1",
    "title": "Rückblick R1: Aussagen über Zeitprobleme",
    "instruction": "Was sagen die zwei Personen? Notieren Sie Stichwörter zu den Fragen: Was ist das Problem? Was hat die Person schon versucht? Was möchte sie machen?",
    "type": "writing",
    "promptText": "Person 1 (Problem / versucht / Plan): …\nPerson 2 (Problem / versucht / Plan): …",
    "solutionText": "Offizielle Lösung (ÜB R1):\n• Person 1: zu wenig Zeit (Arbeit, Familie) · Mann ist allein mit Kindern in Urlaub gefahren, sie sollte ausruhen, war aber allein · möchte weniger machen, Zeit besser planen, gemeinsam mit Familie entspannen.\n• Person 2: neuer Chef macht oft Stress (zu viel Arbeit für 20 Std./Woche) · mit Chef geredet · muss sich eine andere Arbeit suchen.",
    "audioIds": [
     "ub_2_37",
     "ub_2_38"
    ]
   },
   {
    "id": "ub_r2",
    "source": "ÜB",
    "badge": "ÜB R2",
    "title": "Rückblick R2: Wünsche zu den Bildern 1–3",
    "instruction": "Sehen Sie die Bilder an. Schreiben Sie zu jedem Bild zwei Wünsche.",
    "images": [
     {
      "src": "assets/kap11/ub_r2_wuensche.webp",
      "caption": "1. Am Schreibtisch (Beachvolleyball-Wunsch) · 2. Wohnung (Garten/Hund) · 3. Wecker 6:15 (länger schlafen)",
      "size": "lg"
     }
    ],
    "type": "writing",
    "promptText": "1. Ich wäre gern am Strand. Ich … (Beispiel)\n2. …\n3. …",
    "solutionText": "Offizielle Lösungsvorschläge (ÜB R2):\n1. Ich wäre gern am Strand. Ich würde gern Volleyball spielen.\n2. Ich hätte gern einen Garten. Ich würde gern mit einem Hund spazieren gehen.\n3. Ich würde gern länger schlafen. Ich hätte gern keine Arbeit / mehr frei."
   },
   {
    "id": "ub_r3",
    "source": "UB",
    "badge": "ÜB R3",
    "title": "Rückblick R3: Ratschläge geben",
    "instruction": "Arbeiten Sie zu zweit. Beschreiben Sie „Ihr“ Problem. Ihr Partner / Ihre Partnerin gibt Ratschläge.",
    "type": "writing",
    "promptText": "A: Ich habe in drei Wochen eine große Prüfung. …\nB: An deiner Stelle würde ich …",
    "solutionText": "Offene Aufgabe. Im Lösungsheft gibt es dazu keine Lösung.\nBeispiel: ○ Ich habe in drei Wochen eine große Prüfung, aber ich bekomme oft Besuch von Freunden. ● Du solltest deine Freunde über die Prüfung informieren. An deiner Stelle würde ich einen Zeitplan machen und auch Freizeit einplanen.\n○ Ich bin immer müde und ohne Energie. ● Du solltest nicht so viel arbeiten. Du könntest feste Zeiten für gemeinsame Freizeit planen.",
    "redemittelId": "r_wuensche"
   },
   {
    "id": "ub_lws1",
    "source": "UB",
    "badge": "ÜB Lernwortschatz",
    "title": "Wörter zu den Lebensphasen",
    "instruction": "Sammeln Sie Wörter zu den Lebensphasen.",
    "type": "writing",
    "promptText": "die Schulzeit: Kind sein, Hausaufgaben machen, …\ndas Berufsleben: …\ndie Familie: …",
    "solutionText": "Offene Aufgabe. Im Lösungsheft gibt es dazu keine Lösung.\nBeispiel: die Schulzeit: lernen, Freunde treffen · das Berufsleben: Karriere machen, Stress haben · die Familie: heiraten, Kinder bekommen"
   },
   {
    "id": "ub_lws",
    "source": "ÜB",
    "badge": "ÜB LWS",
    "title": "Lernwortschatz: 12 Wörter in der Wortschlange",
    "instruction": "Rund um das Haus. Finden Sie zwölf Wörter in der Wortschlange.",
    "stimulusHtml": "<div class=\"note-box\" style=\"font-family:Consolas,monospace;letter-spacing:0.8px;word-break:break-all;margin-bottom:10px;\">UBSTROMCERHEIZUNGOPUFENSTERVBUWASCHMASCHINEMSABAUERNHOFPZTEL · GASWILBAUENTRUMZIEHENHIOEINRICHTENEFHANDWERKERLOXREPARIERENSFKÜCHEB</div>",
    "type": "cloze",
    "items": [
     {
      "pre": "1.",
      "ans": "Strom"
     },
     {
      "pre": "2.",
      "ans": "Heizung"
     },
     {
      "pre": "3.",
      "ans": "Fenster"
     },
     {
      "pre": "4.",
      "ans": "Waschmaschine"
     },
     {
      "pre": "5.",
      "ans": "Bauernhof"
     },
     {
      "pre": "6.",
      "ans": "Gas"
     },
     {
      "pre": "7.",
      "ans": "bauen"
     },
     {
      "pre": "8.",
      "ans": "umziehen"
     },
     {
      "pre": "9.",
      "ans": "einrichten"
     },
     {
      "pre": "10.",
      "ans": "Handwerker"
     },
     {
      "pre": "11.",
      "ans": "reparieren"
     },
     {
      "pre": "12.",
      "ans": "Küche"
     }
    ],
    "solutionText": "Alle 12 Wörter: Strom, Heizung, Fenster, Waschmaschine, Bauernhof, Gas, bauen, umziehen, einrichten, Handwerker, reparieren, Küche"
   }
  ],
  "sub": "KB S. 58–61 · ÜB S. 136–141"
 }
];
  const VOCAB_DATA = [
 {
  "id": "v02",
  "thema": "Lebensphasen",
  "aufgabe": "1a",
  "type": "verb",
  "de": "vergehen, er vergeht, ist vergangen",
  "speak": "vergehen, er vergeht, ist vergangen",
  "en": "to pass (time)",
  "ex": "Die Zeit vergeht schnell.",
  "ar": "ينقضى ، يمضى ، يمر"
 },
 {
  "id": "v03",
  "thema": "Lebensphasen",
  "aufgabe": "1a",
  "type": "verb",
  "de": "verreisen",
  "speak": "verreisen",
  "en": "to go on a trip / go away",
  "ex": "Wir verreisen nicht oft.",
  "ar": "ذهب فى رحلة ، قام برحلة"
 },
 {
  "id": "v23",
  "thema": "Lebensphasen",
  "aufgabe": "5a",
  "type": "noun",
  "de": "die Ehe, -n",
  "speak": "die Ehe, die Ehen",
  "en": "marriage",
  "ex": "Bald habe ich Probleme in meiner Ehe.",
  "ar": "الزواج ، الزيجة"
 },
 {
  "id": "v12",
  "thema": "Lebensphasen",
  "aufgabe": "1b ÜB",
  "type": "noun",
  "de": "die Hausfrau, -en",
  "speak": "die Hausfrau, die Hausfrauen",
  "en": "housewife / homemaker",
  "ex": "Sie war Hausfrau, als die Kinder klein waren.",
  "ar": "ربة المنزل"
 },
 {
  "id": "v13",
  "thema": "Lebensphasen",
  "aufgabe": "1b ÜB",
  "type": "noun",
  "de": "der Hausmann, -̈er",
  "speak": "der Hausmann, die Hausmänner",
  "en": "househusband / homemaker",
  "ex": "Immer mehr Väter sind Hausmann.",
  "ar": "رب المنزل"
 },
 {
  "id": "v06",
  "thema": "Lebensphasen",
  "aufgabe": "1b ÜB",
  "type": "verb",
  "de": "backen",
  "speak": "backen",
  "en": "to bake",
  "ex": "Oma hat fürs Wochenende viel gebacken.",
  "ar": "يخبز ، يُسوِّى"
 },
 {
  "id": "v07",
  "thema": "Lebensphasen",
  "aufgabe": "1b ÜB",
  "type": "verb",
  "de": "bauen",
  "speak": "bauen",
  "en": "to build",
  "ex": "1969 haben wir das Haus gebaut.",
  "ar": "يبنى ، يشيد ، يُنشئ"
 },
 {
  "id": "v11",
  "thema": "Lebensphasen",
  "aufgabe": "1b ÜB",
  "type": "verb",
  "de": "ein|richten",
  "speak": "einrichten",
  "en": "to furnish",
  "ex": "Wir möchten das Zimmer schön einrichten.",
  "ar": "يؤثث ، يجهز ، يفرش السكن"
 },
 {
  "id": "v15",
  "thema": "Lebensphasen",
  "aufgabe": "1b ÜB",
  "type": "verb",
  "de": "sparen",
  "speak": "sparen",
  "en": "to save (money/time)",
  "ex": "Für das Auto mussten wir lange sparen.",
  "ar": "يدخر ، يوفر"
 },
 {
  "id": "v16",
  "thema": "Lebensphasen",
  "aufgabe": "1b ÜB",
  "type": "verb",
  "de": "verletzen",
  "speak": "verletzen",
  "en": "to injure / hurt",
  "ex": "Ich habe mich an der Hand verletzt.",
  "ar": "يجرح"
 },
 {
  "id": "v24",
  "thema": "Arbeit",
  "aufgabe": "5a",
  "type": "verb",
  "de": "entlassen, er entlässt, hat entlassen",
  "speak": "entlassen, er entlässt, hat entlassen",
  "en": "to fire / lay off",
  "ex": "Die Firma musste ihn entlassen.",
  "ar": "يفصل (من العمل) ، يخلى سبيل (من السجن)"
 },
 {
  "id": "v22",
  "thema": "Arbeit",
  "aufgabe": "5a",
  "type": "verb",
  "de": "behalten, er behält, hat behalten",
  "speak": "behalten, er behält, hat behalten",
  "en": "to keep",
  "ex": "Er möchte seine Stelle behalten.",
  "ar": "يحتفظ بـ"
 },
 {
  "id": "v19",
  "thema": "Arbeit",
  "aufgabe": "2c",
  "type": "noun",
  "de": "der Werktag, -e",
  "speak": "der Werktag, die Werktage",
  "en": "workday / weekday",
  "ex": "Am Werktag arbeite ich rund neun Stunden.",
  "ar": "يوم العمل"
 },
 {
  "id": "v25",
  "thema": "Arbeit",
  "aufgabe": "5a",
  "type": "noun",
  "de": "der Export, -e",
  "speak": "der Export, die Exporte",
  "en": "export",
  "ex": "Er arbeitet im Bereich Import und Export.",
  "ar": "التصدير"
 },
 {
  "id": "v28",
  "thema": "Arbeit",
  "aufgabe": "5a",
  "type": "noun",
  "de": "der Import, -e",
  "speak": "der Import, die Importe",
  "en": "import",
  "ex": "Import und Export sind sehr stressig.",
  "ar": "الاستيراد"
 },
 {
  "id": "v26",
  "thema": "Arbeit",
  "aufgabe": "5a",
  "type": "noun",
  "de": "die Frist, -en",
  "speak": "die Frist, die Fristen",
  "en": "deadline / period",
  "ex": "Die Kollegen reden laut über enge Fristen.",
  "ar": "المهلة ، المدة ، الموعد"
 },
 {
  "id": "anstellen",
  "thema": "Arbeit",
  "aufgabe": "S. 140 ÜB",
  "type": "verb",
  "de": "an|stellen",
  "en": "to hire / employ",
  "ex": "Die Firma möchte eine neue Mitarbeiterin anstellen.",
  "ar": "يوظَّف ، يُشغَّل"
 },
 {
  "id": "v21",
  "thema": "(Frei-)Zeit",
  "aufgabe": "3b",
  "type": "verb",
  "de": "werden",
  "speak": "werden",
  "en": "would (auxiliary Konj. II)",
  "ex": "Ich würde gern öfter verreisen.",
  "ar": "يميل إلى، يود؛ يصبح ، يصير (أود السفر مراراً .)"
 },
 {
  "id": "v34",
  "thema": "(Frei-)Zeit",
  "aufgabe": "5b",
  "type": "verb",
  "de": "aus|schalten",
  "speak": "ausschalten",
  "en": "to switch off",
  "ex": "Du solltest am Abend das Handy ausschalten.",
  "ar": "يطفئ ، يغلق"
 },
 {
  "id": "v29",
  "thema": "(Frei-)Zeit",
  "aufgabe": "5a",
  "type": "verb",
  "de": "klingeln",
  "speak": "klingeln",
  "en": "to ring",
  "ex": "Das Handy hat ständig geklingelt.",
  "ar": "يدق ، يرن"
 },
 {
  "id": "v32",
  "thema": "(Frei-)Zeit",
  "aufgabe": "5a",
  "type": "adj",
  "de": "ständig",
  "speak": "ständig",
  "en": "constantly",
  "ex": "Sie rufen ständig an.",
  "ar": "دائم ، مستمر ، بشكل مستمر"
 },
 {
  "id": "v31",
  "thema": "(Frei-)Zeit",
  "aufgabe": "5a",
  "type": "verb",
  "de": "schimpfen",
  "speak": "schimpfen",
  "en": "to scold / complain",
  "ex": "Meine Frau schimpft schon!",
  "ar": "يشتم ، يسب"
 },
 {
  "id": "v01",
  "thema": "(Frei-)Zeit",
  "aufgabe": "1a",
  "type": "verb",
  "de": "verbringen (mit + D.), er verbringt, hat verbracht",
  "speak": "verbringen, er verbringt, hat verbracht",
  "en": "to spend (time)",
  "ex": "Zeit mit der Familie verbringen.",
  "ar": "يقضى ، يُمْضى"
 },
 {
  "id": "v35",
  "thema": "(Frei-)Zeit",
  "aufgabe": "5b",
  "type": "noun",
  "de": "die Stelle (Sg.)",
  "speak": "die Stelle",
  "en": "place / position",
  "ex": "An deiner Stelle würde ich mit dem Chef sprechen.",
  "ar": "الموضع ، المحل ، المكان (لو كنت في مكانك سوف ...)"
 },
 {
  "id": "v18",
  "thema": "(Frei-)Zeit",
  "aufgabe": "2a",
  "type": "noun",
  "de": "die Meinung, -en",
  "speak": "die Meinung, die Meinungen",
  "en": "opinion",
  "ex": "Meiner Meinung nach ist das typisch.",
  "ar": "الرأى (طبقا لرأيى)"
 },
 {
  "id": "v46",
  "thema": "Ausflüge organisieren",
  "aufgabe": "9d",
  "type": "verb",
  "de": "interessieren (sich) (für + A.)",
  "speak": "sich interessieren für",
  "en": "to be interested in",
  "ex": "Wofür interessierst du dich?",
  "ar": "يهتم بـ"
 },
 {
  "id": "v42",
  "thema": "Ausflüge organisieren",
  "aufgabe": "9a",
  "type": "adj",
  "de": "bestens",
  "speak": "bestens",
  "en": "great / couldn't be better",
  "ex": "Alles bestens. Und bei dir?",
  "ar": "على أتم وجه ، على خير مايرام ، على أحسن حال (كل شيء على أحسن حال.)"
 },
 {
  "id": "v43",
  "thema": "Ausflüge organisieren",
  "aufgabe": "9a",
  "type": "noun",
  "de": "die Kajaktour, -en",
  "speak": "die Kajaktour, die Kajaktouren",
  "en": "kayak trip",
  "ex": "Hey, wie ist die Kajak-Tour?",
  "ar": "جولة بقوارب الكاياك"
 },
 {
  "id": "v39",
  "thema": "Ausflüge organisieren",
  "aufgabe": "8a",
  "type": "noun",
  "de": "der Gegenvorschlag, -̈e",
  "speak": "der Gegenvorschlag, die Gegenvorschläge",
  "en": "counterproposal",
  "ex": "Einen Gegenvorschlag machen: Wollen wir nicht lieber …?",
  "ar": "الاقتراح المضاد"
 },
 {
  "id": "v40",
  "thema": "Ausflüge organisieren",
  "aufgabe": "8a",
  "type": "noun",
  "de": "die Kategorie, -n",
  "speak": "die Kategorie, die Kategorien",
  "en": "category",
  "ex": "Markieren Sie pro Kategorie zwei Ausdrücke.",
  "ar": "القسم ، الفئة ، النوع"
 },
 {
  "id": "v45",
  "thema": "Ausflüge organisieren",
  "aufgabe": "9a",
  "type": "other",
  "de": "worauf",
  "speak": "worauf",
  "en": "on what / for what",
  "ex": "Worauf freust du dich?",
  "ar": "على ما ، على ماذا"
 },
 {
  "id": "sich_vorbereiten",
  "thema": "Ausflüge organisieren",
  "aufgabe": "7b",
  "type": "verb",
  "de": "vor|bereiten (sich) (auf + A.)",
  "en": "to prepare (for)",
  "ex": "Milan bereitet sich auf eine Prüfung vor.",
  "ar": "يستعد لـ ، يحضّر نفسه لـ",
  "arSource": "Eigene Übersetzung"
 },
 {
  "id": "sich_kuemmern",
  "thema": "Ausflüge organisieren",
  "aufgabe": "7b",
  "type": "verb",
  "de": "kümmern (sich) (um + A.)",
  "en": "to take care of",
  "ex": "Thilo kümmert sich um die Tickets.",
  "ar": "يعتنى بـ ، يهتم بـ"
 },
 {
  "id": "sich_unterhalten",
  "thema": "Ausflüge organisieren",
  "aufgabe": "9a ÜB",
  "type": "verb",
  "de": "unterhalten (sich) (mit + D.)",
  "en": "to talk (with)",
  "ex": "Mit wem hast du dich so lang unterhalten?",
  "ar": "يتحاور ، يتحدث للتسلية"
 },
 {
  "id": "sich_erinnern",
  "thema": "Ausflüge organisieren",
  "aufgabe": "7b",
  "type": "verb",
  "de": "erinnern (sich) (an + A.)",
  "en": "to remember",
  "ex": "Ich erinnere mich noch an den letzten Ausflug.",
  "ar": "يتذكر"
 },
 {
  "id": "v54",
  "thema": "Zeitreise",
  "aufgabe": "11a",
  "type": "noun",
  "de": "das Feuer, -",
  "speak": "das Feuer, die Feuer",
  "en": "fire",
  "ex": "Sie machen Feuer und heizen mit Holz.",
  "ar": "النار ، الحريق"
 },
 {
  "id": "v55",
  "thema": "Zeitreise",
  "aufgabe": "11a",
  "type": "noun",
  "de": "das Gas, -e",
  "speak": "das Gas, die Gase",
  "en": "gas",
  "ex": "Wir haben kein Gas im Haus.",
  "ar": "الغاز"
 },
 {
  "id": "v57",
  "thema": "Zeitreise",
  "aufgabe": "11a",
  "type": "noun",
  "de": "die Heizung, -en",
  "speak": "die Heizung, die Heizungen",
  "en": "heating system / heater",
  "ex": "Eine Heizung haben sie nicht.",
  "ar": "التدفئة ، المِدْفأة ، جهاز التدفئة"
 },
 {
  "id": "v56",
  "thema": "Zeitreise",
  "aufgabe": "11a",
  "type": "verb",
  "de": "heizen",
  "speak": "heizen",
  "en": "to heat",
  "ex": "Sie heizen ihr Haus mit Holz.",
  "ar": "يدّفئ"
 },
 {
  "id": "v68",
  "thema": "Zeitreise",
  "aufgabe": "11a",
  "type": "noun",
  "de": "der Strom (Sg.)",
  "speak": "der Strom",
  "en": "electricity / power",
  "ex": "Wir haben keinen Fernseher, aber Strom.",
  "ar": "التيار الكهربائى"
 },
 {
  "id": "v58",
  "thema": "Zeitreise",
  "aufgabe": "11a",
  "type": "noun",
  "de": "die Hektik (Sg.)",
  "speak": "die Hektik",
  "en": "hectic rush",
  "ex": "Ein Leben auf dem Land ohne Hektik und Stress.",
  "ar": "توتر ، ضغط"
 },
 {
  "id": "v59",
  "thema": "Zeitreise",
  "aufgabe": "11a",
  "type": "noun",
  "de": "der Helfer, -",
  "speak": "der Helfer, die Helfer",
  "en": "helper (male)",
  "ex": "Wir suchen Helfer für den Sommer.",
  "ar": "المساعد ، المعاون"
 },
 {
  "id": "v60",
  "thema": "Zeitreise",
  "aufgabe": "11a",
  "type": "noun",
  "de": "die Helferin, -nen",
  "speak": "die Helferin, die Helferinnen",
  "en": "helper (female)",
  "ex": "Viele Helferinnen melden sich über den Blog.",
  "ar": "المُساعِدة ، المعاون"
 },
 {
  "id": "v65",
  "thema": "Zeitreise",
  "aufgabe": "11a",
  "type": "noun",
  "de": "der Notfall, -̈e",
  "speak": "der Notfall, die Notfälle",
  "en": "emergency",
  "ex": "Bei einem Notfall rufen wir die Polizei.",
  "ar": "حالة طوارئ"
 },
 {
  "id": "v70",
  "thema": "Zeitreise",
  "aufgabe": "11a",
  "type": "noun",
  "de": "die Unterkunft, -̈e",
  "speak": "die Unterkunft, die Unterkünfte",
  "en": "accommodation",
  "ex": "Wir bieten Unterkunft und gesundes Essen.",
  "ar": "المأوى ، المسكن"
 },
 {
  "id": "v53",
  "thema": "Zeitreise",
  "aufgabe": "11a",
  "type": "noun",
  "de": "das Einkaufszentrum, -zentren",
  "speak": "das Einkaufszentrum, die Einkaufszentren",
  "en": "shopping center",
  "ex": "Sie fahren mit der Kutsche zum Einkaufszentrum.",
  "ar": "مركز تسوق"
 },
 {
  "id": "v51",
  "thema": "Zeitreise",
  "aufgabe": "11a",
  "type": "verb",
  "de": "besitzen, er besitzt, hat besessen",
  "speak": "besitzen, er besitzt, hat besessen",
  "en": "to own / possess",
  "ex": "Wir besitzen Handys, Waschmaschinen und Autos.",
  "ar": "يمتلك"
 },
 {
  "id": "v66",
  "thema": "Zeitreise",
  "aufgabe": "11a",
  "type": "verb",
  "de": "produzieren",
  "speak": "produzieren",
  "en": "to produce",
  "ex": "Sie produzieren Obst, Gemüse und Fleisch.",
  "ar": "ينتج"
 },
 {
  "id": "v69",
  "thema": "Zeitreise",
  "aufgabe": "11a",
  "type": "verb",
  "de": "träumen (von + D.)",
  "speak": "träumen von",
  "en": "to dream of",
  "ex": "Viele träumen von einem Leben wie damals.",
  "ar": "يحلم بـ"
 },
 {
  "id": "v73",
  "thema": "Zeitreise",
  "aufgabe": "11d",
  "type": "verb",
  "de": "verzichten (auf + A.)",
  "speak": "verzichten auf",
  "en": "to do without / give up",
  "ex": "Worauf könnten Sie gut verzichten?",
  "ar": "يستغنى عن"
 },
 {
  "id": "v50",
  "thema": "Zeitreise",
  "aufgabe": "11a",
  "type": "adj",
  "de": "altmodisch",
  "speak": "altmodisch",
  "en": "old-fashioned",
  "ex": "Die Räume sind niedrig, die Möbel altmodisch.",
  "ar": "موضة قديمة ، طراز قديم"
 },
 {
  "id": "v52",
  "thema": "Zeitreise",
  "aufgabe": "11a",
  "type": "other",
  "de": "damals",
  "speak": "damals",
  "en": "back then / in those days",
  "ex": "Viele träumen von einem Leben wie damals.",
  "ar": "آنذاك ، حينئذ ، وقتئذ"
 },
 {
  "id": "v62",
  "thema": "Zeitreise",
  "aufgabe": "11a",
  "type": "noun",
  "de": "die Kutsche, -n",
  "speak": "die Kutsche, die Kutschen",
  "en": "horse carriage",
  "ex": "Sie fahren mit der Kutsche zum Supermarkt.",
  "ar": "العربة التى تجرها الخيول ، عربة الحنطور"
 },
 {
  "id": "v71",
  "thema": "Zeitreise",
  "aufgabe": "11a",
  "type": "other",
  "de": "zu (Bauernhof zu verkaufen!)",
  "speak": "zu",
  "en": "to / for",
  "ex": "Einsamer Bauernhof zu verkaufen!",
  "ar": "أنْ ، لـ (مزرعة للبيع!)"
 },
 {
  "id": "bieten",
  "thema": "Zeitreise",
  "aufgabe": "11a",
  "type": "verb",
  "de": "bieten, er bietet, hat geboten",
  "en": "to offer",
  "ex": "Wir bieten Unterkunft und gutes, gesundes Essen.",
  "ar": "يُقدم ، يعرض"
 },
 {
  "id": "v79",
  "thema": "Sprichwörter",
  "aufgabe": "12a",
  "type": "noun",
  "de": "das Sprichwort, -̈er",
  "speak": "das Sprichwort, die Sprichwörter",
  "en": "proverb",
  "ex": "Lesen Sie die Sprichwörter zum Thema Zeit.",
  "ar": "المَثَل الشعبى ، حكمة ، قول مأثور"
 },
 {
  "id": "v82",
  "thema": "Sprichwörter",
  "aufgabe": "12b",
  "type": "noun",
  "de": "die Erklärung, -en",
  "speak": "die Erklärung, die Erklärungen",
  "en": "explanation",
  "ex": "Welches Sprichwort passt zu welcher Erklärung?",
  "ar": "التوضيح ، التفسير ، الشرح"
 },
 {
  "id": "v75",
  "thema": "Sprichwörter",
  "aufgabe": "12a",
  "type": "noun",
  "de": "das Gold (Sg.)",
  "speak": "das Gold",
  "en": "gold",
  "ex": "Morgenstund‘ hat Gold im Mund.",
  "ar": "الذهب"
 },
 {
  "id": "v78",
  "thema": "Sprichwörter",
  "aufgabe": "12a",
  "type": "noun",
  "de": "der Rat (Sg.)",
  "speak": "der Rat",
  "en": "advice",
  "ex": "Kommt Zeit, kommt Rat.",
  "ar": "النصيحة ، المشورة (أعطيك نصيحة: ...)"
 },
 {
  "id": "v76",
  "thema": "Sprichwörter",
  "aufgabe": "12a",
  "type": "verb",
  "de": "heilen",
  "speak": "heilen",
  "en": "to heal",
  "ex": "Die Zeit heilt alle Wunden.",
  "ar": "يشفى ، يداوى"
 },
 {
  "id": "v77",
  "thema": "Sprichwörter",
  "aufgabe": "12a",
  "type": "noun",
  "de": "die Morgenstunde, -n",
  "speak": "die Morgenstunde, die Morgenstunden",
  "en": "morning hour",
  "ex": "Morgenstund‘ hat Gold im Mund.",
  "ar": "ساعة الصبح ، وقت البكور"
 },
 {
  "id": "v80",
  "thema": "Sprichwörter",
  "aufgabe": "12a",
  "type": "noun",
  "de": "die Weile (Sg.)",
  "speak": "die Weile",
  "en": "a while",
  "ex": "Das Kochen dauert eine Weile.",
  "ar": "فترة من الزمن ، مُدّة (الطهى يستغرق بعضاً من الوقت.)"
 },
 {
  "id": "v04",
  "thema": "andere wichtige Wörter und Wendungen",
  "aufgabe": "1b ÜB",
  "type": "other",
  "de": "Acht geben",
  "speak": "Acht geben",
  "en": "to pay attention / be careful",
  "ex": "Ich habe nicht Acht gegeben und zu spät gebremst.",
  "ar": "يحرص على"
 },
 {
  "id": "v27",
  "thema": "andere wichtige Wörter und Wendungen",
  "aufgabe": "5a",
  "type": "verb",
  "de": "herein|kommen, er kommt herein, ist hereingekommen",
  "speak": "hereinkommen, er kommt herein, ist hereingekommen",
  "en": "to come in",
  "ex": "Ständig kommt jemand ins Büro herein.",
  "ar": "يدخل"
 },
 {
  "id": "v10",
  "thema": "andere wichtige Wörter und Wendungen",
  "aufgabe": "1b ÜB",
  "type": "verb",
  "de": "brechen, er bricht, ist gebrochen",
  "speak": "brechen, er bricht, ist gebrochen",
  "en": "to break",
  "ex": "Das Glas ist gebrochen.",
  "ar": "ينكسر ، يتحطم"
 },
 {
  "id": "v63",
  "thema": "andere wichtige Wörter und Wendungen",
  "aufgabe": "11a",
  "type": "noun",
  "de": "die Lücke, -n",
  "speak": "die Lücke, die Lücken",
  "en": "gap / blank",
  "ex": "Was passt in die Lücken?",
  "ar": "الفجوة ، الفراغ"
 },
 {
  "id": "v44",
  "thema": "andere wichtige Wörter und Wendungen",
  "aufgabe": "9a",
  "type": "noun",
  "de": "das Mitleid (Sg.)",
  "speak": "das Mitleid",
  "en": "sympathy / pity",
  "ex": "Ich habe Mitleid mit ihm.",
  "ar": "شفقة ، تعاطف"
 },
 {
  "id": "v41",
  "thema": "andere wichtige Wörter und Wendungen",
  "aufgabe": "9a",
  "type": "noun",
  "de": "der/die Arme, -n",
  "speak": "der Arme, die Arme",
  "en": "poor thing",
  "ex": "Oh je, du Armer! / Du Arme!",
  "ar": "الشخص الفقير، المسكين"
 },
 {
  "id": "v74",
  "thema": "andere wichtige Wörter und Wendungen",
  "aufgabe": "12a",
  "type": "verb",
  "de": "besorgen",
  "speak": "besorgen",
  "en": "to get / take care of",
  "ex": "Was du heute kannst besorgen, das verschiebe nicht auf morgen.",
  "ar": "يجلب ، يحضر ، يوفر (هل يمكن أن تحضر بعض حبات الطماطم.)"
 },
 {
  "id": "v05",
  "thema": "andere wichtige Wörter und Wendungen",
  "aufgabe": "1b ÜB",
  "type": "noun",
  "de": "der Alkohol (Sg.)",
  "speak": "der Alkohol",
  "en": "alcohol",
  "ex": "Ich trinke nie Alkohol, wenn ich fahre.",
  "ar": "الكحول ، الخمور"
 },
 {
  "id": "v08",
  "thema": "andere wichtige Wörter und Wendungen",
  "aufgabe": "1b ÜB",
  "type": "adj",
  "de": "betrunken",
  "speak": "betrunken",
  "en": "drunk",
  "ex": "Warst du da betrunken, Opa?",
  "ar": "سكران ، مخمور"
 },
 {
  "id": "v09",
  "thema": "andere wichtige Wörter und Wendungen",
  "aufgabe": "1b ÜB",
  "type": "verb",
  "de": "bluten",
  "speak": "bluten",
  "en": "to bleed",
  "ex": "Die Wunde hat stark geblutet.",
  "ar": "ينزف (دم)"
 },
 {
  "id": "v81",
  "thema": "andere wichtige Wörter und Wendungen",
  "aufgabe": "12b",
  "type": "adj",
  "de": "effektiv",
  "speak": "effektiv",
  "en": "effective",
  "ex": "Man sollte seine Zeit effektiv nutzen.",
  "ar": "بفاعلية ، بشكل فعّال؛ مؤثر ، فعّال"
 },
 {
  "id": "v61",
  "thema": "andere wichtige Wörter und Wendungen",
  "aufgabe": "11a",
  "type": "adj",
  "de": "kühl",
  "speak": "kühl",
  "en": "cool / chilly",
  "ex": "Im Winter wird es oft kühl im Haus.",
  "ar": "بارد نسبيا، رطب ؛ فاتر"
 },
 {
  "id": "v64",
  "thema": "andere wichtige Wörter und Wendungen",
  "aufgabe": "11a",
  "type": "adj",
  "de": "niedrig",
  "speak": "niedrig",
  "en": "low",
  "ex": "Das Haus ist alt, die Räume sind niedrig.",
  "ar": "منخفض ، زهيد"
 },
 {
  "id": "v67",
  "thema": "andere wichtige Wörter und Wendungen",
  "aufgabe": "11a",
  "type": "adj",
  "de": "reich",
  "speak": "reich",
  "en": "rich",
  "ex": "Wir sind nicht reich, aber glücklich.",
  "ar": "غنى"
 },
 {
  "id": "v30",
  "thema": "andere wichtige Wörter und Wendungen",
  "aufgabe": "5a",
  "type": "adj",
  "de": "meist",
  "speak": "meist",
  "en": "mostly",
  "ex": "Er ist meist bis sieben Uhr im Büro.",
  "ar": "معظم ، على الأغلب"
 },
 {
  "id": "v17",
  "thema": "andere wichtige Wörter und Wendungen",
  "aufgabe": "1b ÜB",
  "type": "other",
  "de": "vor allem (v. a.)",
  "speak": "vor allem",
  "en": "above all / especially",
  "ex": "Der Unfall war vor allem ziemlich teuer.",
  "ar": "خاصة ، لا سيما ، قبل كل شئ (خاصة)"
 },
 {
  "id": "v14",
  "thema": "andere wichtige Wörter und Wendungen",
  "aufgabe": "1b ÜB",
  "type": "noun",
  "de": "der Papa, -s",
  "speak": "der Papa, die Papas",
  "en": "dad",
  "ex": "Hilfst du mir, Papa?",
  "ar": "بابا"
 },
 {
  "id": "v20",
  "thema": "andere wichtige Wörter und Wendungen",
  "aufgabe": "2c",
  "type": "other",
  "de": "womit",
  "speak": "womit",
  "en": "with what",
  "ex": "Womit verbringen Sie die meiste Zeit?",
  "ar": "بأى شئ ، بماذا"
 },
 {
  "id": "v33",
  "thema": "andere wichtige Wörter und Wendungen",
  "aufgabe": "5a",
  "type": "noun",
  "de": "das Stichwort, -̈er",
  "speak": "das Stichwort, die Stichwörter",
  "en": "keyword / bullet point",
  "ex": "Notieren Sie je ein Stichwort.",
  "ar": "نقطة أساسية ، عبارة موجزة"
 },
 {
  "id": "v36",
  "thema": "andere wichtige Wörter und Wendungen",
  "aufgabe": "6",
  "type": "verb",
  "de": "dazu|schreiben, er schreibt dazu, hat dazugeschrieben",
  "speak": "dazuschreiben, er schreibt dazu, hat dazugeschrieben",
  "en": "to write in addition / reply",
  "ex": "Die anderen schreiben je einen Ratschlag dazu.",
  "ar": "يكتب اضافة لذلك"
 },
 {
  "id": "v37",
  "thema": "andere wichtige Wörter und Wendungen",
  "aufgabe": "7c",
  "type": "noun",
  "de": "der Beispielsatz, -̈e",
  "speak": "der Beispielsatz, die Beispielsätze",
  "en": "example sentence",
  "ex": "Lernen Sie Verben am besten mit einem Beispielsatz.",
  "ar": "الجملة المثال"
 },
 {
  "id": "v38",
  "thema": "andere wichtige Wörter und Wendungen",
  "aufgabe": "7d",
  "type": "noun",
  "de": "die Satzhälfte, -n",
  "speak": "die Satzhälfte, die Satzhälften",
  "en": "half of a sentence",
  "ex": "Mischen Sie alle Satzhälften.",
  "ar": "نصف الجملة"
 },
 {
  "id": "v47",
  "thema": "andere wichtige Wörter und Wendungen",
  "aufgabe": "10a",
  "type": "noun",
  "de": "der Sprecher, -",
  "speak": "der Sprecher, die Sprecher",
  "en": "speaker (male)",
  "ex": "Welche Information ist dem Sprecher wichtig?",
  "ar": "المتحدث ، المتكلم"
 },
 {
  "id": "v48",
  "thema": "andere wichtige Wörter und Wendungen",
  "aufgabe": "10a",
  "type": "noun",
  "de": "die Sprecherin, -nen",
  "speak": "die Sprecherin, die Sprecherinnen",
  "en": "speaker (female)",
  "ex": "Achten Sie auf die Betonung der Sprecherin.",
  "ar": "المتحدثة ، المتكلمة"
 },
 {
  "id": "v49",
  "thema": "andere wichtige Wörter und Wendungen",
  "aufgabe": "10b",
  "type": "noun",
  "de": "der Apfelkuchen, -",
  "speak": "der Apfelkuchen, die Apfelkuchen",
  "en": "apple cake",
  "ex": "Mereth schmeckt der Apfelkuchen besonders gut.",
  "ar": "حلوى أو كعكة التفاح"
 },
 {
  "id": "v72",
  "thema": "andere wichtige Wörter und Wendungen",
  "aufgabe": "11b",
  "type": "verb",
  "de": "füllen",
  "speak": "füllen",
  "en": "to fill",
  "ex": "Haben Sie die Lücken richtig gefüllt?",
  "ar": "يملأ ، يحشو"
 },
 {
  "id": "v83",
  "thema": "andere wichtige Wörter und Wendungen",
  "aufgabe": "kurz und klar",
  "type": "verb",
  "de": "äußern",
  "speak": "äußern",
  "en": "to express / voice",
  "ex": "Wünsche äußern und Ratschläge geben.",
  "ar": "يعبرعن ، يصرح بـ ، يقول"
 }
];
  const PAGE_MAP = {"kb_1a": 52, "kb_1b": 52, "kb_2a": 53, "kb_2b": 53, "kb_2c": 53, "kb_3a": 54, "kb_3b": 54, "kb_3c": 54, "kb_4a": 54, "kb_4b": 54, "kb_5a": 55, "kb_5b": 55, "kb_5c": 55, "kb_6": 55, "kb_7a": 56, "kb_7b": 56, "kb_7c": 56, "kb_7d": 56, "kb_8a": 56, "kb_8b": 56, "kb_9a": 57, "kb_9b": 57, "kb_9c": 57, "kb_9d": 57, "kb_10a": 57, "kb_10b": 57, "kb_10c": 57, "kb_11a": 58, "kb_11b": 58, "kb_11c": 58, "kb_11d": 58, "kb_12a": 59, "kb_12b": 59, "kb_12c": 59, "kb_12d": 59, "kb_13": 60, "kb_14a": 60, "kb_14b": 60, "kb_15a": 60, "kb_15b": 60, "ub_1a": 130, "ub_1b": 130, "ub_1c": 130, "ub_1d": 131, "ub_2": 131, "ub_3": 131, "ub_4a": 131, "ub_4b": 132, "ub_4c": 132, "ub_4d": 132, "ub_4e": 132, "ub_5a": 133, "ub_5b": 133, "ub_6": 133, "ub_7a": 134, "ub_7b": 134, "ub_8a": 134, "ub_8b": 134, "ub_8c": 135, "ub_9a": 135, "ub_9b": 135, "ub_9c": 135, "ub_9d": 136, "ub_10a": 136, "ub_10b": 136, "ub_11a": 136, "ub_11b": 137, "ub_11c": 137, "ub_12a": 138, "ub_12b": 138, "ub_12c": 138, "ub_r1": 139, "ub_r2": 139, "ub_r3": 139, "ub_lws1": 141, "ub_lws": 141};
  const tasksById = {};
  const allTasks = [];
  MODULES.forEach(mod => {
    mod.tasks.forEach(t => { t.moduleId = mod.id; t.moduleShort = mod.short; t.bookPage = PAGE_MAP[t.id] || null; tasksById[t.id] = t; allTasks.push(t); });
  });
  const kbPages = [
 {
  "page": 52,
  "word": "zweiundfünfzig",
  "side": "even",
  "topic": "Wie die Zeit vergeht!",
  "tasks": [
   "kb_1a",
   "kb_1b"
  ],
  "img": "assets/kap11_v2/bg/kb52.webp"
 },
 {
  "page": 53,
  "word": "dreiundfünfzig",
  "side": "odd",
  "topic": "Wie die Zeit vergeht!",
  "tasks": [
   "kb_2a",
   "kb_2b",
   "kb_2c"
  ],
  "img": "assets/kap11_v2/bg/kb53.webp"
 },
 {
  "page": 54,
  "word": "vierundfünfzig",
  "side": "even",
  "topic": "Ich hätte gern mehr Zeit!",
  "tasks": [
   "kb_3a",
   "kb_3b",
   "kb_3c",
   "kb_4a",
   "kb_4b"
  ],
  "img": "assets/kap11_v2/bg/kb54.webp"
 },
 {
  "page": 55,
  "word": "fünfundfünfzig",
  "side": "odd",
  "topic": "So ein Stress!",
  "tasks": [
   "kb_5a",
   "kb_5b",
   "kb_5c",
   "kb_6"
  ],
  "img": "assets/kap11_v2/bg/kb55.webp"
 },
 {
  "page": 56,
  "word": "sechsundfünfzig",
  "side": "even",
  "topic": "Der Kajak-Ausflug",
  "tasks": [
   "kb_7a",
   "kb_7b",
   "kb_7c",
   "kb_7d",
   "kb_8a",
   "kb_8b"
  ],
  "img": "assets/kap11_v2/bg/kb56.webp"
 },
 {
  "page": 57,
  "word": "siebenundfünfzig",
  "side": "odd",
  "topic": "W-Fragen mit Präposition · Aussprache",
  "tasks": [
   "kb_9a",
   "kb_9b",
   "kb_9c",
   "kb_9d",
   "kb_10a",
   "kb_10b",
   "kb_10c"
  ],
  "img": "assets/kap11_v2/bg/kb57.webp"
 },
 {
  "page": 58,
  "word": "achtundfünfzig",
  "side": "even",
  "topic": "Leben wie in einer anderen Zeit",
  "tasks": [
   "kb_11a",
   "kb_11b",
   "kb_11c",
   "kb_11d"
  ],
  "img": "assets/kap11_v2/bg/kb58.webp"
 },
 {
  "page": 59,
  "word": "neunundfünfzig",
  "side": "odd",
  "topic": "Sprichwörter",
  "tasks": [
   "kb_12a",
   "kb_12b",
   "kb_12c",
   "kb_12d"
  ],
  "img": "assets/kap11_v2/bg/kb59.webp"
 },
 {
  "page": 60,
  "word": "sechzig",
  "side": "even",
  "topic": "Die Netzwerk-WG",
  "tasks": [
   "kb_13",
   "kb_14a",
   "kb_14b",
   "kb_15a",
   "kb_15b"
  ],
  "img": "assets/kap11_v2/bg/kb60.webp"
 },
 {
  "page": 61,
  "word": "einundsechzig",
  "side": "odd",
  "topic": "Kurz und klar",
  "tasks": [],
  "img": "assets/kap11_v2/bg/kb61.webp"
 }
];
  const ubPages = [
 {
  "page": 130,
  "word": "einhundertdreißig",
  "side": "even",
  "topic": "Wie die Zeit vergeht!",
  "tasks": [
   "ub_1a",
   "ub_1b",
   "ub_1c"
  ],
  "img": "assets/kap11_v2/bg/ub130.webp"
 },
 {
  "page": 131,
  "word": "einhunderteinunddreißig",
  "side": "odd",
  "topic": "Ich hätte gern mehr Zeit!",
  "tasks": [
   "ub_1d",
   "ub_2",
   "ub_3",
   "ub_4a"
  ],
  "img": "assets/kap11_v2/bg/ub131.webp"
 },
 {
  "page": 132,
  "word": "einhundertzweiunddreißig",
  "side": "even",
  "topic": "Ich hätte gern mehr Zeit!",
  "tasks": [
   "ub_4b",
   "ub_4c",
   "ub_4d",
   "ub_4e"
  ],
  "img": "assets/kap11_v2/bg/ub132.webp"
 },
 {
  "page": 133,
  "word": "einhundertdreiunddreißig",
  "side": "odd",
  "topic": "So ein Stress!",
  "tasks": [
   "ub_5a",
   "ub_5b",
   "ub_6"
  ],
  "img": "assets/kap11_v2/bg/ub133.webp"
 },
 {
  "page": 134,
  "word": "einhundertvierunddreißig",
  "side": "even",
  "topic": "Der Kajak-Ausflug",
  "tasks": [
   "ub_7a",
   "ub_7b",
   "ub_8a",
   "ub_8b"
  ],
  "img": "assets/kap11_v2/bg/ub134.webp"
 },
 {
  "page": 135,
  "word": "einhundertfünfunddreißig",
  "side": "odd",
  "topic": "Der Kajak-Ausflug",
  "tasks": [
   "ub_8c",
   "ub_9a",
   "ub_9b",
   "ub_9c"
  ],
  "img": "assets/kap11_v2/bg/ub135.webp"
 },
 {
  "page": 136,
  "word": "einhundertsechsunddreißig",
  "side": "even",
  "topic": "Aussprache · Leben wie in einer anderen Zeit",
  "tasks": [
   "ub_9d",
   "ub_10a",
   "ub_10b",
   "ub_11a"
  ],
  "img": "assets/kap11_v2/bg/ub136.webp"
 },
 {
  "page": 137,
  "word": "einhundertsiebenunddreißig",
  "side": "odd",
  "topic": "Leben wie in einer anderen Zeit",
  "tasks": [
   "ub_11b",
   "ub_11c"
  ],
  "img": "assets/kap11_v2/bg/ub137.webp"
 },
 {
  "page": 138,
  "word": "einhundertachtunddreißig",
  "side": "even",
  "topic": "Sprichwörter",
  "tasks": [
   "ub_12a",
   "ub_12b",
   "ub_12c"
  ],
  "img": "assets/kap11_v2/bg/ub138.webp"
 },
 {
  "page": 139,
  "word": "einhundertneununddreißig",
  "side": "odd",
  "topic": "Das kann ich nach Kapitel 11",
  "tasks": [
   "ub_r1",
   "ub_r2",
   "ub_r3"
  ],
  "img": "assets/kap11_v2/bg/ub139.webp"
 },
 {
  "page": 140,
  "word": "einhundertvierzig",
  "side": "even",
  "topic": "Lernwortschatz",
  "tasks": [],
  "img": "assets/kap11_v2/bg/ub140.webp"
 },
 {
  "page": 141,
  "word": "einhunderteinundvierzig",
  "side": "odd",
  "topic": "Lernwortschatz",
  "tasks": [
   "ub_lws1",
   "ub_lws"
  ],
  "img": "assets/kap11_v2/bg/ub141.webp"
 }
];
  window.BOOK_CHAPTER_DATA = {
    config: CHAPTER_CONFIG, audioTracks: AUDIO_TRACKS, videoScenes: VIDEO_SCENES,
    grammarCards: GRAMMAR_CARDS, redemittelCards: REDEMITTEL_CARDS, modules: MODULES,
    tasksById, allTasks, vocabData: VOCAB_DATA, onlineExercises: ONLINE_EXERCISES,
    extraMedia: EXTRA_MEDIA, kbPages, ubPages
  };
})();
