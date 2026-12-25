/* Netzwerk neu A2 · Kapitel 9 "Sportlich, sportlich!" — chapter data (v2 engine). Same task ids and storage key as the classic "Kapitel 9.html". */
(() => {
  "use strict";
  const CHAPTER_CONFIG = {
 "nr": 9,
 "title": "Sportlich, sportlich!",
 "storageKey": "netzwerk_interactive_kap9_v1",
 "backupName": "netzwerk_neu_a2_kapitel9_backup.json",
 "mediaSubtitle": "10 Kursbuch-Tracks, 5 Übungsbuch-Tracks (mit offiziellen Transkripten), die Video-Szenen 23 bis 25 der Netzwerk-WG und Redemittel-Clip 4",
 "kbAudioTitle": "Kursbuch Audio-Tracks (KB 2.19 – 2.28)",
 "kbAudioSub": "Original Klett Audios · offizielle Transkripte",
 "ubAudioTitle": "Übungsbuch Audio-Tracks (ÜB 2.14 – 2.18)",
 "ubAudioSub": "Original Klett Audios · offizielle Transkripte",
 "videoTitle": "Die Netzwerk-WG · Video-Szenen 23 bis 25 (KB S. 34)",
 "kkSub": "Redemittel und Grammatik aus Kursbuch S. 35 und Übungsbuch R1–R3 (S. 111) auf einen Blick",
 "vocabSub": "Offizielle Wortliste (ÜB Lernwortschatz S. 112–113)",
 "canDoItems": [
  {
   "id": "c1",
   "txt": "Ich kann über Sportarten sprechen, Umfragen zum Thema „Sport“ verstehen und über Lieblingsdinge berichten (KB 1–2; ÜB 1–2)."
  },
  {
   "id": "c2",
   "txt": "Ich kann Begeisterung, Hoffnung und Enttäuschung ausdrücken sowie Fan-Kommentare und Live-Ticker verstehen (KB 3–4; ÜB 3–4, R1)."
  },
  {
   "id": "c3",
   "txt": "Ich kann Folgen und Widersprüche mit „deshalb“ und „trotzdem“ ausdrücken, einen Zeitungstext verstehen und r/l deutlich aussprechen (KB 5–7; ÜB 5–7, R2)."
  },
  {
   "id": "c4",
   "txt": "Ich kann Vorschläge machen, zustimmen oder ablehnen, mich verabreden und Verben mit Dativ und Akkusativ (Nomen & Pronomen) richtig verwenden (KB 8–11; ÜB 8–11, R3)."
  },
  {
   "id": "c5",
   "txt": "Ich kann schwierige Texte über Reiseziele und Reiseberichte verstehen und ein Reiseziel vorstellen (KB 12–13; ÜB 12–13)."
  },
  {
   "id": "c6",
   "txt": "Ich kann die Netzwerk-WG (Szenen 23–25) verstehen und Telefongespräche rund um Verabredungen führen (KB 14–16)."
  }
 ],
 "coverTopic": "Auftakt: Sportlich, sportlich!",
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
 "kb_2_19": {
  "id": "kb_2_19",
  "code": "KB 2.19",
  "title": "Umfrage im Radio: Warum machen Sie Sport? (KB 1b)",
  "src": "assets/audio/NWn_A2_KB_Audio_2-019.mp3",
  "transcript": [
   {
    "sp": "Moderation (○)",
    "txt": "Warum machen so viele Leute Sport? Was ist ihre Motivation? Darüber reden wir mit drei sportlichen Personen. Schön, dass ihr da seid. Beginnen wir mit Alina? Wie wichtig ist Sport für dich?"
   },
   {
    "sp": "Alina (●)",
    "txt": "Zuerst einmal danke für die Einladung. Sport ist sehr wichtig für mich, besonders Teamsport. Deshalb spiele ich auch schon 15 Jahre lang Fußball."
   },
   {
    "sp": "Moderation (○)",
    "txt": "Wie wichtig ist dir der Erfolg? Willst du immer gewinnen?"
   },
   {
    "sp": "Alina (●)",
    "txt": "Na klar. Jede Spielerin, jedes Team ist gern erfolgreich und gewinnt gern. Aber wenn wir gut spielen und die Gegnerinnen besser sind und gewinnen, dann ist das eben so."
   },
   {
    "sp": "Alina (●)",
    "txt": "Ich freue mich dann einfach über das gute Spiel."
   },
   {
    "sp": "Moderation (○)",
    "txt": "Wie oft in der Woche ziehst du die Fußballschuhe an? Und hast du noch andere Hobbys?"
   },
   {
    "sp": "Alina (●)",
    "txt": "Na ja, drei Mal in der Woche haben wir Training und am Wochenende ein Spiel."
   },
   {
    "sp": "Moderation (○)",
    "txt": "Bleibt da noch Zeit für was anderes?"
   },
   {
    "sp": "Alina (●)",
    "txt": "Ja, zwei Mal pro Woche gehe ich vor der Arbeit zum Yoga. Mir ist wichtig, dass ich fit und gesund bleibe."
   },
   {
    "sp": "Moderation (○)",
    "txt": "Ein dichtes Programm für Alina. Und wie ist es bei dir, Milan? Wie wichtig ist Sport für dich?"
   },
   {
    "sp": "Milan (△)",
    "txt": "Ziemlich wichtig. Ich surfe gern, das finde ich total spannend. Und ich treffe gern meine Surfer-Freunde. Auf dem Surfbrett denke ich gar nicht mehr an die Arbeit."
   },
   {
    "sp": "Milan (△)",
    "txt": "Der Job ist ganz weit weg. Ich gehe zwei, drei Mal jede Woche nach der Arbeit zum Eisbach."
   },
   {
    "sp": "Moderation (○)",
    "txt": "Zum Eisbach?"
   },
   {
    "sp": "Milan (△)",
    "txt": "Ja, das ist ein kleiner Fluss mitten in München, da kann man gut surfen."
   },
   {
    "sp": "Moderation (○)",
    "txt": "Und sonst? Hast du noch andere Hobbys?"
   },
   {
    "sp": "Milan (△)",
    "txt": "Ja, Kajak fahren. Ich fahre fast an jedem Wochenende. Am liebsten auf wilden Flüssen."
   },
   {
    "sp": "Moderation (○)",
    "txt": "Ist das nicht gefährlich?"
   },
   {
    "sp": "Milan (△)",
    "txt": "Man muss schon aufpassen. Man merkt aber auch, wo die eigene Grenze ist und was man noch trainieren muss. Das gehört zum Sport dazu. Ich will immer besser werden."
   },
   {
    "sp": "Moderation (○)",
    "txt": "Du bist ja sehr viel am Wasser. Was machst du im Winter?"
   },
   {
    "sp": "Milan (△)",
    "txt": "Da gehe ich langlaufen. Ich bin einfach immer gern draußen, in der Natur. Bei jedem Wetter."
   },
   {
    "sp": "Moderation (○)",
    "txt": "Interessant, vielen Dank, Milan. Und du, Saskia? Was ist denn dein Sport?"
   },
   {
    "sp": "Saskia (□)",
    "txt": "Tennis. Ich spiele gern und bin in einem Tennisclub. Im Sommer trainiere ich draußen, im Winter in der Halle."
   },
   {
    "sp": "Moderation (○)",
    "txt": "Wie wichtig ist für dich Erfolg?"
   },
   {
    "sp": "Saskia (□)",
    "txt": "Na ja. Ich trainiere viel und möchte meine Spiele auch gewinnen. Aber am liebsten spiele ich Doppel mit meiner Partnerin. Zu zweit macht das Spielen und Gewinnen noch mehr Spaß."
   },
   {
    "sp": "Moderation (○)",
    "txt": "Bleibt dir noch Zeit für andere Hobbys?"
   },
   {
    "sp": "Saskia (□)",
    "txt": "Nicht viel, aber das ist mir egal. Ich bin in meiner Freizeit gern aktiv, Sport ist für mich einfach wichtig und macht mir viel Spaß."
   },
   {
    "sp": "Saskia (□)",
    "txt": "Im Winter gehe ich auch gern langlaufen. Und als Kind bin ich geritten, aber das ist vorbei."
   },
   {
    "sp": "Moderation (○)",
    "txt": "Wir sprechen gleich noch mehr über die Faszination von Sport, aber jetzt zuerst einmal Musik. Was passt da besser als Queen mit „We are the Champions“."
   }
  ],
  "source": "KB",
  "dur": "03:24"
 },
 "kb_2_20": {
  "id": "kb_2_20",
  "code": "KB 2.20",
  "title": "Stadionszene 1: Tor! 1 zu 0! (KB 3c–d)",
  "src": "assets/audio/NWn_A2_KB_Audio_2-020.mp3",
  "transcript": [
   {
    "sp": "○",
    "txt": "Und jetzt rein damit."
   },
   {
    "sp": "●",
    "txt": "Ohhh, nein."
   },
   {
    "sp": "○",
    "txt": "Doch, doch!"
   },
   {
    "sp": "●",
    "txt": "Ja, du schaffst es!"
   },
   {
    "sp": "○",
    "txt": "JAAAAAAAA!!!"
   },
   {
    "sp": "●",
    "txt": "Tor, Tor! 1 zu 0, endlich!"
   },
   {
    "sp": "○",
    "txt": "Das war großartig."
   },
   {
    "sp": "●",
    "txt": "Wahnsinn, ist das gut! Das ist das Tor des Jahres!"
   },
   {
    "sp": "○",
    "txt": "Ich glaub’ es nicht, das ist super!!!"
   },
   {
    "sp": "Kommentar (□)",
    "txt": "In der 37. Minute schafft es …"
   }
  ],
  "source": "KB",
  "dur": "00:36"
 },
 "kb_2_21": {
  "id": "kb_2_21",
  "code": "KB 2.21",
  "title": "Stadionszene 2: Nach der Niederlage (KB 3c–d)",
  "src": "assets/audio/NWn_A2_KB_Audio_2-021.mp3",
  "transcript": [
   {
    "sp": "○",
    "txt": "Das kann doch nicht wahr sein! Die erste Halbzeit war super und dann?! Dann verlieren sie!"
   },
   {
    "sp": "●",
    "txt": "Ja, echt blöd! Aber jetzt kann man auch nichts mehr machen."
   },
   {
    "sp": "○",
    "txt": "Ja, eben, jetzt nicht mehr. Aber vorhin, in der zweiten Halbzeit … Die müssen doch besser spielen!"
   },
   {
    "sp": "●",
    "txt": "Aber echt! Das ist wirklich eine Katastrophe. So schade nach dem guten Start! Das Spiel war mega schlecht!"
   },
   {
    "sp": "○",
    "txt": "Ja, das ist echt schade."
   },
   {
    "sp": "●",
    "txt": "Das nächste Mal klappt es bestimmt."
   },
   {
    "sp": "○",
    "txt": "Ja, vielleicht beim nächsten Mal."
   },
   {
    "sp": "●",
    "txt": "Sicher. Sie sind doch immer noch die Besten."
   },
   {
    "sp": "○",
    "txt": "Ja, ja."
   }
  ],
  "source": "KB",
  "dur": "00:49"
 },
 "kb_2_22": {
  "id": "kb_2_22",
  "code": "KB 2.22",
  "title": "Stadionszene 3: Vor dem Spiel (KB 3c–d)",
  "src": "assets/audio/NWn_A2_KB_Audio_2-022.mp3",
  "transcript": [
   {
    "sp": "○",
    "txt": "Mann, bin ich froh, dass alle Spieler wieder fit sind."
   },
   {
    "sp": "●",
    "txt": "Genau, heute haben wir richtig gute Chancen."
   },
   {
    "sp": "○",
    "txt": "Ich hoffe, dass wir heute gewinnen."
   },
   {
    "sp": "●",
    "txt": "Ja, heute brauchen wir einen Sieg. Bisher hatte die Mannschaft ja nicht so viel Glück."
   },
   {
    "sp": "○",
    "txt": "Ja, hoffentlich schaffen sie es!"
   },
   {
    "sp": "●",
    "txt": "Olé, olé, olé, olé, olé …"
   }
  ],
  "source": "KB",
  "dur": "00:34"
 },
 "kb_2_23": {
  "id": "kb_2_23",
  "code": "KB 2.23",
  "title": "Gut gesagt: Aussagen verstärken (KB 3d)",
  "src": "assets/audio/NWn_A2_KB_Audio_2-023.mp3",
  "transcript": [
   {
    "sp": "1.",
    "txt": "Das ist super toll!"
   },
   {
    "sp": "2.",
    "txt": "Das war wahnsinnig gut!"
   },
   {
    "sp": "3.",
    "txt": "Das finde ich so blöd!"
   },
   {
    "sp": "4.",
    "txt": "Das Spiel war mega schlecht!"
   }
  ],
  "source": "KB",
  "dur": "00:20"
 },
 "kb_2_24": {
  "id": "kb_2_24",
  "code": "KB 2.24",
  "title": "Aussprache: r und l (KB 7a)",
  "src": "assets/audio/NWn_A2_KB_Audio_2-024.mp3",
  "transcript": [
   {
    "sp": "1.",
    "txt": "reiten"
   },
   {
    "sp": "2.",
    "txt": "Tore"
   },
   {
    "sp": "3.",
    "txt": "drei"
   },
   {
    "sp": "4.",
    "txt": "großartig"
   },
   {
    "sp": "5.",
    "txt": "Freizeit"
   },
   {
    "sp": "6.",
    "txt": "langlaufen"
   },
   {
    "sp": "7.",
    "txt": "Fußball"
   },
   {
    "sp": "8.",
    "txt": "Helm"
   },
   {
    "sp": "9.",
    "txt": "schlecht"
   },
   {
    "sp": "10.",
    "txt": "langweilig"
   }
  ],
  "source": "KB",
  "dur": "00:51"
 },
 "kb_2_25": {
  "id": "kb_2_25",
  "code": "KB 2.25",
  "title": "Aussprache: Deutschsprachige Stars (KB 7b)",
  "src": "assets/audio/NWn_A2_KB_Audio_2-025.mp3",
  "transcript": [
   {
    "sp": "1.",
    "txt": "Alexandra Maria Lara"
   },
   {
    "sp": "2.",
    "txt": "Eric Frenzel"
   },
   {
    "sp": "3.",
    "txt": "Karoline Herfurth"
   },
   {
    "sp": "4.",
    "txt": "Moritz Bleibtreu"
   },
   {
    "sp": "5.",
    "txt": "Patrick Lange"
   },
   {
    "sp": "6.",
    "txt": "Daniel Brühl"
   }
  ],
  "source": "KB",
  "dur": "00:34"
 },
 "kb_2_26": {
  "id": "kb_2_26",
  "code": "KB 2.26",
  "title": "Amelie und Selina: Sport machen (KB 8a)",
  "src": "assets/audio/NWn_A2_KB_Audio_2-026.mp3",
  "transcript": [
   {
    "sp": "Amelie (○)",
    "txt": "Oh, meine Cousine … Hallo Selina!"
   },
   {
    "sp": "Selina (●)",
    "txt": "Hi Amelie, hast du gerade Zeit oder machst du schon wieder Sport?"
   },
   {
    "sp": "Amelie (○)",
    "txt": "Klar, ich bin gerade im Fitness-Studio. Aber kein Problem, ich habe Zeit. Und du? Hast du dich endlich im Fitness-Studio angemeldet?"
   },
   {
    "sp": "Selina (●)",
    "txt": "Ähm, nein. Letzte Woche musste ich so viel arbeiten, da war wirklich keine Zeit …"
   },
   {
    "sp": "Amelie (○)",
    "txt": "Ach Selina, es ist immer das Gleiche mit dir. Wie lange erzählst du mir jetzt schon, dass du unbedingt mehr Sport machen willst? Das ist doch jetzt mindestens schon ein Jahr her."
   },
   {
    "sp": "Selina (●)",
    "txt": "Ja, ja, ich weiß. Schlimm, oder? Nächste Woche melde ich mich an, versprochen, Amelie!"
   },
   {
    "sp": "Amelie (○)",
    "txt": "Ach komm, ich glaube das nicht mehr. Wollen wir mal zusammen Sport machen? Zu zweit ist es doch einfacher. Da macht man dann wirklich was."
   },
   {
    "sp": "Selina (●)",
    "txt": "Ich weiß nicht … Du bist so sportlich und ich habe doch gar keine Kondition."
   }
  ],
  "source": "KB",
  "dur": "01:11"
 },
 "kb_2_27": {
  "id": "kb_2_27",
  "code": "KB 2.27",
  "title": "Amelie und Selina: Hochseilgarten & Kino (KB 8b)",
  "src": "assets/audio/NWn_A2_KB_Audio_2-027.mp3",
  "transcript": [
   {
    "sp": "Amelie (○)",
    "txt": "Ach, Quatsch, Selina! Ich habe einen Vorschlag: Wir gehen in den Hochseilgarten. Das macht total viel Spaß. Geht es bei dir am Samstag?"
   },
   {
    "sp": "Selina (●)",
    "txt": "Nein, da habe ich leider keine Zeit."
   },
   {
    "sp": "Amelie (○)",
    "txt": "Wie wäre es mit Sonntag? Komm, das wird lustig!"
   },
   {
    "sp": "Selina (●)",
    "txt": "Ach, ich weiß nicht. Wollen wir nicht lieber im Park spazieren gehen und dann ins Kino? Im Hochseilgarten braucht man bestimmt viel Kondition."
   },
   {
    "sp": "Amelie (○)",
    "txt": "Also, so schlimm kann es im Hochseilgarten nicht sein, der ist ja auch für Kinder. Ich habe eine Idee: Wir gehen in den Hochseilgarten und danach ins Kino. Wollen wir das so machen?"
   },
   {
    "sp": "Selina (●)",
    "txt": "Okay, dann machen wir es so. Aber ich suche den Film aus!"
   },
   {
    "sp": "Amelie (○)",
    "txt": "Klar! Mach dir keine Sorgen, wir haben am Sonntag bestimmt viel Spaß!"
   },
   {
    "sp": "Selina (●)",
    "txt": "Gut, bis Sonntag! Ciao."
   },
   {
    "sp": "Amelie (○)",
    "txt": "Ciao, bis dann."
   }
  ],
  "source": "KB",
  "dur": "01:07"
 },
 "kb_2_28": {
  "id": "kb_2_28",
  "code": "KB 2.28",
  "title": "Reiseziel Sankt Peter-Ording (KB 13a)",
  "src": "assets/audio/NWn_A2_KB_Audio_2-028.mp3",
  "transcript": [
   {
    "sp": "○",
    "txt": "Sankt Peter-Ording an der Nordsee. Wer diesen Namen hört, der denkt an Wasser, Wind und lange Strände. Und vielleicht an den Leuchtturm."
   },
   {
    "sp": "○",
    "txt": "Er ist das Symbol von Sankt Peter-Ording. Der Ort ist beliebt bei Urlaubern und Sportlern. Aber viele denken auch an Gesundheit: Die Luft ist hier sehr gut."
   },
   {
    "sp": "○",
    "txt": "Viele Leute erholen sich hier von Krankheiten und hoffen, dass sie bald wieder ganz gesund sind. Aber zuerst ein paar Fakten zum Ort selbst."
   },
   {
    "sp": "●",
    "txt": "Sankt Peter-Ording hat ziemlich genau 4.000 Einwohner. Im Ort gibt es eine Grundschule und die Nordseeschule, eine Gesamtschule mit circa 700 Schülerinnen und Schülern."
   },
   {
    "sp": "●",
    "txt": "Außerdem gibt es im Ort 17.000 Betten für Touristen, jedes Jahr kommen circa 400.000 Personen für einen kurzen oder längeren Urlaub hierher."
   },
   {
    "sp": "○",
    "txt": "So weit also die Daten zum Ort. Aber was machen die Touristen hier? Beginnen wir mit den Sportlern."
   },
   {
    "sp": "●",
    "txt": "Die Nordsee und der Wind, das gehört zusammen. Kitesurfer lieben die Strände. Im Sommer bieten mehrere Surfschulen Kurse für Kitesurfer an."
   },
   {
    "sp": "●",
    "txt": "Für Anfänger ist es am besten, wenn es nur ein bisschen windig ist. Gute Surfer lieben starken Wind. Dann fahren sie schnell und fliegen sogar über dem Wasser."
   },
   {
    "sp": "●",
    "txt": "Manche Surfer sind auch im Herbst und Winter auf dem Meer. Sie lieben es, wenn nur wenige Leute da sind."
   },
   {
    "sp": "○",
    "txt": "Nicht nur Kitesurfer fühlen sich hier wohl. Es gibt Badestrände, man kann im Meer schwimmen oder am Strand und durch die Dünen wandern, laufen oder Fahrrad fahren."
   },
   {
    "sp": "●",
    "txt": "Viele Menschen fahren mit dem Auto in den Ort – zu viele. Dann müssen sie auch noch lange einen Parkplatz suchen. Viel entspannter ist es mit dem Zug."
   },
   {
    "sp": "●",
    "txt": "Jede Stunde fahren Züge zwischen Sankt Peter-Ording und Husum. Im Zug kann man auch bequem das Fahrrad mitnehmen."
   },
   {
    "sp": "●",
    "txt": "Es fahren jedes Jahr mehr Menschen mit dem Zug, aber noch mehr nehmen das Auto."
   },
   {
    "sp": "○",
    "txt": "Wie gesagt, Sankt Peter-Ording ist nicht nur für Urlauber und sportlich aktive Personen attraktiv. Viele kommen auch hierher, weil sie wieder gesund werden wollen."
   }
  ],
  "source": "KB",
  "dur": "02:49"
 },
 "ub_2_14": {
  "id": "ub_2_14",
  "code": "ÜB 2.14",
  "title": "Aussprache: r oder l (ÜB 7a)",
  "src": "assets/audio/NWn_A2_UeB_Audio_2-014.mp3",
  "transcript": [
   {
    "sp": "1.",
    "txt": "Land"
   },
   {
    "sp": "2.",
    "txt": "Radtour"
   },
   {
    "sp": "3.",
    "txt": "leben"
   },
   {
    "sp": "4.",
    "txt": "lernen"
   },
   {
    "sp": "5.",
    "txt": "Reise"
   },
   {
    "sp": "6.",
    "txt": "gefallen"
   },
   {
    "sp": "7.",
    "txt": "alle"
   },
   {
    "sp": "8.",
    "txt": "Paddel"
   },
   {
    "sp": "9.",
    "txt": "langlaufen"
   },
   {
    "sp": "10.",
    "txt": "berühmt"
   },
   {
    "sp": "11.",
    "txt": "spielen"
   },
   {
    "sp": "12.",
    "txt": "Beruf"
   }
  ],
  "source": "UB",
  "dur": "01:10"
 },
 "ub_2_15": {
  "id": "ub_2_15",
  "code": "ÜB 2.15",
  "title": "Telefongespräch: Amelie und Selina (ÜB 8b)",
  "src": "assets/audio/NWn_A2_UeB_Audio_2-015.mp3",
  "transcript": [
   {
    "sp": "Amelie (○)",
    "txt": "Hi Selina!"
   },
   {
    "sp": "Selina (●)",
    "txt": "Hallo Amelie! Du, wir wollten doch am Donnerstag ins Schwimmbad gehen."
   },
   {
    "sp": "Amelie (○)",
    "txt": "Ja, genau."
   },
   {
    "sp": "Selina (●)",
    "txt": "Ich kann da leider jetzt doch nicht. Meine Chefin und ich fahren zu einem Kunden nach Hannover und wir kommen erst spät zurück."
   },
   {
    "sp": "Amelie (○)",
    "txt": "Ach, schade."
   },
   {
    "sp": "Selina (●)",
    "txt": "Ja, aber ich wollte fragen, ob du am Samstag Zeit hast."
   },
   {
    "sp": "Amelie (○)",
    "txt": "Samstag, hm. Am Vormittag bin ich bei meinen Eltern, aber am Nachmittag könnte ich. Was meinst du?"
   },
   {
    "sp": "Selina (●)",
    "txt": "Super. Ich habe da eine Idee. Wir könnten erst zum See fahren und schwimmen gehen und dann noch in ein Café."
   },
   {
    "sp": "Amelie (○)",
    "txt": "Ich glaube, am Samstag regnet es. Wollen wir nicht lieber ins Fitness-Studio gehen? Und dann in ein Café?"
   },
   {
    "sp": "Selina (●)",
    "txt": "Einverstanden. Soll ich dich so um zwei abholen?"
   },
   {
    "sp": "Amelie (○)",
    "txt": "Das ist zu früh, da bin ich vielleicht noch nicht zu Hause. Lieber um drei. Okay?"
   },
   {
    "sp": "Selina (●)",
    "txt": "Ja, okay. Ich komme mit der Straßenbahn zu dir und dann gehen wir zu Fuß, oder?"
   },
   {
    "sp": "Amelie (○)",
    "txt": "Ja, gut. Wir können aber auch mein Auto nehmen."
   },
   {
    "sp": "Selina (●)",
    "txt": "Ne, du weißt doch. Ich will jetzt mehr Sport machen."
   },
   {
    "sp": "Amelie (○)",
    "txt": "Sehr gut! Dann bis Samstag. Ich freu’ mich."
   },
   {
    "sp": "Selina (●)",
    "txt": "Ich mich auch. Tschüs."
   },
   {
    "sp": "Amelie (○)",
    "txt": "Tschüs."
   }
  ],
  "source": "UB",
  "dur": "01:27"
 },
 "ub_2_16": {
  "id": "ub_2_16",
  "code": "ÜB 2.16",
  "title": "Gespräch ergänzen und reagieren (ÜB 9c)",
  "src": "assets/audio/NWn_A2_UeB_Audio_2-016.mp3",
  "transcript": [
   {
    "sp": "○",
    "txt": "Sollen wir zusammen joggen gehen?"
   },
   {
    "sp": "●",
    "txt": "…"
   },
   {
    "sp": "○",
    "txt": "Ja, das ist auch gut. Hast du am Dienstag Zeit?"
   },
   {
    "sp": "●",
    "txt": "…"
   },
   {
    "sp": "○",
    "txt": "Schade, kannst du am Mittwoch?"
   },
   {
    "sp": "●",
    "txt": "…"
   },
   {
    "sp": "○",
    "txt": "Wir können zum See fahren und dort ein Picknick machen."
   },
   {
    "sp": "●",
    "txt": "…"
   }
  ],
  "source": "UB",
  "dur": "00:39"
 },
 "ub_2_17": {
  "id": "ub_2_17",
  "code": "ÜB 2.17",
  "title": "Podcast: Tour im Nationalpark Sächsische Schweiz (ÜB 12a–b)",
  "src": "assets/audio/NWn_A2_UeB_Audio_2-017.mp3",
  "transcript": [
   {
    "sp": "Sprecher",
    "txt": "Hey Leute, heute möchte ich von einer Tour im Nationalpark Sächsische Schweiz berichten."
   },
   {
    "sp": "Sprecher",
    "txt": "Wir waren im Sommer dort und haben wunderschöne Ausflüge und Wanderungen gemacht. Eine meiner liebsten Touren beginnt an einem kleinen See, dem Amselsee."
   },
   {
    "sp": "Sprecher",
    "txt": "Die Tour eignet sich auch gut für Familien mit Kindern."
   },
   {
    "sp": "Sprecher",
    "txt": "Als Erstes leihen wir uns ein Boot aus. Die Aussicht vom See auf die Felsberge ist super. Nach der Bootsfahrt geht unsere Wanderung los."
   },
   {
    "sp": "Sprecher",
    "txt": "Am Ende des Sees gehen wir rechts in ein Tal. Am Anfang ist das Tal noch breit, aber dann wird es immer enger und enger."
   },
   {
    "sp": "Sprecher",
    "txt": "Ganz am Ende ist eine Nationalpark-Informationsstelle. Hier können wir uns ausruhen und es gibt ein leckeres Eis."
   },
   {
    "sp": "Sprecher",
    "txt": "Nach der kurzen Pause gehen wir weiter. Zuerst geht es gemütlich an einem Bach entlang. Dann geht es bergauf …"
   },
   {
    "sp": "Sprecher",
    "txt": "Nach 120 Höhenmetern haben wir einen schönen Blick über die Sächsische Schweiz. Auf dem Weg zurück kommt man an einen besonderen Ort: das Steinreich."
   },
   {
    "sp": "Sprecher",
    "txt": "Es ist ein Miniatur-Dorf mit Bächen, Brücken, Türmen und Häusern – alles komplett aus Stein und Holz. Ein schöner und interessanter Abschluss für diese tolle Tour!"
   }
  ],
  "source": "UB",
  "dur": "01:25"
 },
 "ub_2_18": {
  "id": "ub_2_18",
  "code": "ÜB 2.18",
  "title": "Kontrolle: Bericht über Sankt Peter-Ording (ÜB 13)",
  "src": "assets/audio/NWn_A2_UeB_Audio_2-018.mp3",
  "transcript": [
   {
    "sp": "Sprecher",
    "txt": "Sankt Peter-Ording an der Nordsee. Wer diesen Namen hört, der denkt an Wasser, Wind und lange Strände. Der Ort ist beliebt bei Urlaubern und Sportlern."
   },
   {
    "sp": "Sprecher",
    "txt": "Aber viele denken auch an Gesundheit: Die Luft ist hier sehr gut. Viele Leute erholen sich hier von Krankheiten und hoffen, dass sie bald wieder ganz gesund sind."
   },
   {
    "sp": "Sprecher",
    "txt": "Aber zuerst ein paar Fakten zum Ort selbst."
   },
   {
    "sp": "Sprecher",
    "txt": "Sankt Peter-Ording hat ziemlich genau 4.000 Einwohner. Im Ort gibt es eine Grundschule und die Nordseeschule, eine Gesamtschule mit circa 700 Schülerinnen und Schülern."
   },
   {
    "sp": "Sprecher",
    "txt": "Außerdem gibt es im Ort 17.000 Betten für Touristen, jedes Jahr kommen circa 400.000 Personen für einen kurzen oder längeren Urlaub hierher."
   },
   {
    "sp": "Sprecher",
    "txt": "Der Leuchtturm ist das Symbol von Sankt Peter-Ording."
   },
   {
    "sp": "Sprecher",
    "txt": "So weit also die Daten zum Ort. Aber was machen die Touristen hier? Beginnen wir mit den Sportlern. Die Nordsee und der Wind, das gehört zusammen."
   },
   {
    "sp": "Sprecher",
    "txt": "Kitesurfer lieben die Strände. Im Sommer bieten mehrere Surfschulen Kurse für Kitesurfer an. Für Anfänger ist es am besten, wenn es nur ein bisschen windig ist."
   },
   {
    "sp": "Sprecher",
    "txt": "Gute Surfer lieben starken Wind. Dann fahren sie schnell und fliegen sogar über dem Wasser. Manche Surfer sind auch im Herbst und Winter auf dem Meer."
   },
   {
    "sp": "Sprecher",
    "txt": "Sie lieben es, wenn nur wenige Leute da sind."
   },
   {
    "sp": "Sprecher",
    "txt": "Nicht nur Kitesurfer fühlen sich hier wohl. Es gibt Badestrände, man kann im Meer schwimmen oder am Strand und durch die Dünen wandern, laufen oder Fahrrad fahren."
   },
   {
    "sp": "Sprecher",
    "txt": "Viele Menschen fahren mit dem Auto in den Ort – zu viele. Dann müssen sie auch noch lange einen Parkplatz suchen. Viel entspannter ist es mit dem Zug."
   },
   {
    "sp": "Sprecher",
    "txt": "Jede Stunde fahren Züge zwischen Sankt Peter-Ording und Husum. Im Zug kann man auch bequem das Fahrrad mitnehmen."
   },
   {
    "sp": "Sprecher",
    "txt": "Es fahren jedes Jahr mehr Menschen mit dem Zug, aber noch mehr nehmen das Auto."
   },
   {
    "sp": "Sprecher",
    "txt": "Wie gesagt, Sankt Peter-Ording ist nicht nur für Urlauber und sportlich aktive Personen attraktiv. Viele kommen auch hierher, weil sie wieder gesund werden wollen."
   }
  ],
  "source": "UB",
  "dur": "02:44"
 }
};
  const VIDEO_SCENES = [
 {
  "id": "vid_23",
  "nr": 23,
  "title": "Was ist los?",
  "ref": "KB 14a–c",
  "lines": [
   {
    "sp": "Anna",
    "txt": "Mensch, Bea, was ist denn los? Du bist ja total nervös! Du gehst doch nur klettern."
   },
   {
    "sp": "Bea",
    "txt": "Nein, heute ist ein Kletterwettbewerb. Ich bin so aufgeregt. Ich hoffe, dass ich heute richtig gut bin und vielleicht sogar gewinne."
   },
   {
    "sp": "Anna",
    "txt": "Wow, das ist ja toll! Ach, du machst das bestimmt super! Hast du deinen Helm?"
   },
   {
    "sp": "Bea",
    "txt": "Ja, hier!"
   },
   {
    "sp": "Anna",
    "txt": "Und hast du deinen Geldbeutel?"
   },
   {
    "sp": "Bea",
    "txt": "Ja, hab’ ich!"
   },
   {
    "sp": "Anna",
    "txt": "Und nimm was zu trinken mit …"
   },
   {
    "sp": "Bea",
    "txt": "Ja, mach ich! So."
   },
   {
    "sp": "Anna",
    "txt": "Tschüs, viel Glück! Bis später."
   },
   {
    "sp": "Bea",
    "txt": "Danke, bis später!"
   }
  ],
  "src": "assets/videos/NWn_A2_Film_023_UT.mp4",
  "allangoUrl": "https://my.allango.net/product/MAXP-607163?tab=Medien&id=978-3-12-607163-5%2F1014toc20016-2&type=video&assetPage=34",
  "duration": "01:07"
 },
 {
  "id": "vid_24",
  "nr": 24,
  "title": "Nach dem Wettbewerb",
  "ref": "KB 15a–b",
  "lines": [
   {
    "sp": "Anna",
    "txt": "Da freut sich Bea hoffentlich, wenn wir sie abholen."
   },
   {
    "sp": "Fiona",
    "txt": "Bestimmt!"
   },
   {
    "sp": "Bea",
    "txt": "Hallo! Was macht ihr denn hier?"
   },
   {
    "sp": "Anna",
    "txt": "Hallo Bea! Wir holen dich ab!"
   },
   {
    "sp": "Bea",
    "txt": "Das ist aber nett, danke."
   },
   {
    "sp": "Fiona",
    "txt": "Und, wie war’s?"
   },
   {
    "sp": "Bea",
    "txt": "Na ja, nicht so gut, die anderen waren super in Form. Ich war am Anfang gut, aber dann hab’ ich alles falsch gemacht."
   },
   {
    "sp": "Anna",
    "txt": "Das ist doch nicht so schlimm, das kann doch jedem mal passieren."
   },
   {
    "sp": "Fiona",
    "txt": "Komm, beim nächsten Mal wird es bestimmt besser!"
   }
  ],
  "src": "assets/videos/NWn_A2_Film_024_UT.mp4",
  "allangoUrl": "https://my.allango.net/product/MAXP-607163?tab=Medien&id=978-3-12-607163-5%2F1016toc20018-2&type=video&assetPage=34",
  "duration": "00:39"
 },
 {
  "id": "vid_25",
  "nr": 25,
  "title": "Hallo?",
  "ref": "KB 16a–b",
  "lines": [
   {
    "sp": "Bea",
    "txt": "Ja? Hallo? Wer? Ach, Christof, hallo! Ja? In den Ketterpark? Mit dir? Ja, gerne. Wann denn? Morgen um drei? Ja, ja, da kann ich. Ja, ich mich auch."
   },
   {
    "sp": "Bea",
    "txt": "Ja, schön, dann bis morgen. Ja, ciao. Ja, ciao."
   },
   {
    "sp": "Anna",
    "txt": "Wer war denn das?"
   },
   {
    "sp": "Bea",
    "txt": "Ach, nur jemand vom Klettern. Der ist so süß! Ich hab’ ein Bild von ihm."
   },
   {
    "sp": "Anna / Fiona",
    "txt": "Oh. Oho!"
   }
  ],
  "src": "assets/videos/NWn_A2_Film_025_UT.mp4",
  "allangoUrl": "https://my.allango.net/product/MAXP-607163?tab=Medien&id=978-3-12-607163-5%2F1017toc20019-2&type=video&assetPage=34",
  "duration": "01:17"
 }
];
  const ONLINE_EXERCISES = [
 {
  "id": "ou_1",
  "nr": 1,
  "kbRef": "KB 1a",
  "kbPage": 26,
  "taskId": "kb_1a",
  "title": "Sportarten raten",
  "instruction": "Welche Sportart ist das? Ordnen Sie zu. Drei Sportarten passen nicht.",
  "type": "select",
  "klettUrl": "https://einstufungstests.klett-sprachen.de/eks/netzwerkneu_a2_k09/",
  "items": [
   {
    "q": "1. Also, alle haben schlecht gespielt und das Spiel war ziemlich langweilig. Das eine Tor war schon schön, aber Tore sind auch nicht alles.",
    "opts": [
     "Fußball",
     "Kajak",
     "langlaufen",
     "Mountainbike",
     "surfen",
     "tauchen",
     "Yoga"
    ],
    "ans": "Fußball"
   },
   {
    "q": "2. Das macht mir richtig Spaß. Sport im Wasser ist einfach super. Wenn ich eine perfekte Welle sehe und ich sie reite, dann bin ich total frei und glücklich.",
    "opts": [
     "Fußball",
     "Kajak",
     "langlaufen",
     "Mountainbike",
     "surfen",
     "tauchen",
     "Yoga"
    ],
    "ans": "surfen"
   },
   {
    "q": "3. Ich liebe die Natur, wenn es draußen kalt ist. Meinen Sport mache ich im Schnee. Ich fahre meistens viele Kilometer, manchmal auch kleine Berge hoch und wieder runter.",
    "opts": [
     "Fußball",
     "Kajak",
     "langlaufen",
     "Mountainbike",
     "surfen",
     "tauchen",
     "Yoga"
    ],
    "ans": "langlaufen"
   },
   {
    "q": "4. Mein Sport ist sehr ruhig und ich kann ihn überall machen. Ich brauche nur meine Matte, bequeme Kleidung und los geht’s. Danach bin ich immer sehr entspannt.",
    "opts": [
     "Fußball",
     "Kajak",
     "langlaufen",
     "Mountainbike",
     "surfen",
     "tauchen",
     "Yoga"
    ],
    "ans": "Yoga"
   }
  ]
 },
 {
  "id": "ou_2",
  "nr": 2,
  "kbRef": "KB 3d",
  "kbPage": 28,
  "taskId": "kb_3d",
  "title": "Gefühle",
  "instruction": "Ordnen Sie die Ausdrücke den Gefühlen zu.",
  "type": "classify",
  "klettUrl": "https://einstufungstests.klett-sprachen.de/eks/netzwerkneu_a2_k09/",
  "options": [
   "Begeisterung",
   "Hoffnung",
   "Enttäuschung"
  ],
  "optionLabels": {
   "Begeisterung": "Begeisterung",
   "Hoffnung": "Hoffnung",
   "Enttäuschung": "Enttäuschung"
  },
  "items": [
   {
    "txt": "1. Ich habe ein gutes Gefühl!",
    "ans": "Hoffnung"
   },
   {
    "txt": "2. Hoffentlich schaffen Sie es!",
    "ans": "Hoffnung"
   },
   {
    "txt": "3. Das war großartig.",
    "ans": "Begeisterung"
   },
   {
    "txt": "4. Das kann doch nicht wahr sein!",
    "ans": "Enttäuschung"
   },
   {
    "txt": "5. Das nächste Mal klappt es bestimmt.",
    "ans": "Hoffnung"
   },
   {
    "txt": "6. Das ist wirklich eine Katastrophe.",
    "ans": "Enttäuschung"
   },
   {
    "txt": "7. Das ist echt schade.",
    "ans": "Enttäuschung"
   },
   {
    "txt": "8. Ich glaub’ es nicht, das ist echt super!",
    "ans": "Begeisterung"
   }
  ]
 },
 {
  "id": "ou_3",
  "nr": 3,
  "kbRef": "KB 5c",
  "kbPage": 29,
  "taskId": "kb_5c",
  "title": "deshalb, trotzdem",
  "instruction": "Was passt zusammen?",
  "type": "select",
  "klettUrl": "https://einstufungstests.klett-sprachen.de/eks/netzwerkneu_a2_k09/",
  "items": [
   {
    "q": "1. Seine Eltern kommen aus China,",
    "opts": [
     "trotzdem ist sie fit.",
     "deshalb ist sie entspannt.",
     "trotzdem spricht er Spanisch.",
     "deshalb spricht er Spanisch.",
     "deshalb habe ich viele Bücher.",
     "trotzdem habe ich viele Bücher."
    ],
    "ans": "trotzdem spricht er Spanisch."
   },
   {
    "q": "2. Sein Vater ist Spanier,",
    "opts": [
     "trotzdem ist sie fit.",
     "deshalb ist sie entspannt.",
     "trotzdem spricht er Spanisch.",
     "deshalb spricht er Spanisch.",
     "deshalb habe ich viele Bücher.",
     "trotzdem habe ich viele Bücher."
    ],
    "ans": "deshalb spricht er Spanisch."
   },
   {
    "q": "3. Ich sehe gern Serien,",
    "opts": [
     "trotzdem ist sie fit.",
     "deshalb ist sie entspannt.",
     "trotzdem spricht er Spanisch.",
     "deshalb spricht er Spanisch.",
     "deshalb habe ich viele Bücher.",
     "trotzdem habe ich viele Bücher."
    ],
    "ans": "trotzdem habe ich viele Bücher."
   },
   {
    "q": "4. Sie macht viel Yoga,",
    "opts": [
     "trotzdem ist sie fit.",
     "deshalb ist sie entspannt.",
     "trotzdem spricht er Spanisch.",
     "deshalb spricht er Spanisch.",
     "deshalb habe ich viele Bücher.",
     "trotzdem habe ich viele Bücher."
    ],
    "ans": "deshalb ist sie entspannt."
   },
   {
    "q": "5. Ich lese gern,",
    "opts": [
     "trotzdem ist sie fit.",
     "deshalb ist sie entspannt.",
     "trotzdem spricht er Spanisch.",
     "deshalb spricht er Spanisch.",
     "deshalb habe ich viele Bücher.",
     "trotzdem habe ich viele Bücher."
    ],
    "ans": "deshalb habe ich viele Bücher."
   },
   {
    "q": "6. Sie macht keinen Sport,",
    "opts": [
     "trotzdem ist sie fit.",
     "deshalb ist sie entspannt.",
     "trotzdem spricht er Spanisch.",
     "deshalb spricht er Spanisch.",
     "deshalb habe ich viele Bücher.",
     "trotzdem habe ich viele Bücher."
    ],
    "ans": "trotzdem ist sie fit."
   }
  ]
 },
 {
  "id": "ou_4",
  "nr": 4,
  "kbRef": "KB 11a",
  "kbPage": 31,
  "taskId": "kb_11a",
  "title": "Verben mit Dativ und Akkusativ",
  "instruction": "Ergänzen Sie die Sätze mit den Dativ- und Akkusativpronomen.",
  "type": "wordbank",
  "klettUrl": "https://einstufungstests.klett-sprachen.de/eks/netzwerkneu_a2_k09/",
  "wordBank": [],
  "paragraphs": [
   "○ Gibst du mir das Buch? ● Ja, ich gebe {{0}}.",
   "○ Schenkt Manuel ihr den Rock? ● Ja, er schenkt {{1}}.",
   "○ Wann schickst du deinen Eltern die Postkarte? ● Morgen schicke ich {{2}}.",
   "○ Wünscht ihr euch die Tickets zum Geburtstag? ● Nein, wir kaufen {{3}}.",
   "○ Zeigst du mir deine neue Wohnung? ● Ja, ich zeige {{4}} gern.",
   "○ Können Sie mir Ihr Handy leihen? ● Ja, ich leihe {{5}} gern."
  ],
  "answers": [
   [
    "es dir"
   ],
   [
    "ihn ihr"
   ],
   [
    "sie ihnen"
   ],
   [
    "sie uns"
   ],
   [
    "sie dir"
   ],
   [
    "es Ihnen"
   ]
  ]
 }
];
  const EXTRA_MEDIA = {
 "clipsOverview": [
  {
   "label": "Video 23",
   "title": "Was ist los?",
   "kbRef": "KB 14a–c",
   "src": "KB",
   "page": 34,
   "vidId": "vid_23",
   "allangoUrl": "https://my.allango.net/product/MAXP-607163?tab=Medien&id=978-3-12-607163-5%2F1014toc20016-2&type=video&assetPage=34",
   "duration": "01:07"
  },
  {
   "label": "Video 24",
   "title": "Nach dem Wettbewerb",
   "kbRef": "KB 15a–b",
   "src": "KB",
   "page": 34,
   "vidId": "vid_24",
   "allangoUrl": "https://my.allango.net/product/MAXP-607163?tab=Medien&id=978-3-12-607163-5%2F1016toc20018-2&type=video&assetPage=34",
   "duration": "00:39"
  },
  {
   "label": "Video 25",
   "title": "Hallo?",
   "kbRef": "KB 16a–b",
   "src": "KB",
   "page": 34,
   "vidId": "vid_25",
   "allangoUrl": "https://my.allango.net/product/MAXP-607163?tab=Medien&id=978-3-12-607163-5%2F1017toc20019-2&type=video&assetPage=34",
   "duration": "01:17"
  },
  {
   "label": "Redemittel-Clip 04",
   "title": "Vorschläge machen und reagieren",
   "kbRef": "KB 9a",
   "src": "KB",
   "page": 30,
   "allangoUrl": "https://my.allango.net/product/MAXP-607163?tab=Medien&id=978-3-12-607163-5%2F1034toc20036&type=video&assetPage=30"
  }
 ],
 "wortschatzModules": [
  {
   "id": "ws9_26",
   "title": "Wortschatz üben · KB 1a",
   "detail": "Klett Flipquiz auf Allango",
   "src": "KB",
   "page": 26,
   "allangoUrl": "https://my.allango.net/product/MAXP-607163?tab=Medien&id=978-3-12-607163-5%2F1924toc20039&type=html&assetPage=26"
  },
  {
   "id": "ws9_102",
   "title": "Wortschatz üben · ÜB 1b",
   "detail": "Klett Flipquiz auf Allango",
   "src": "UB",
   "page": 102,
   "allangoUrl": "https://my.allango.net/product/MAXP-607163?tab=Medien&id=978-3-12-607163-5%2F1934toc20049&type=html&assetPage=102"
  }
 ],
 "klettDecks": []
};
  const GRAMMAR_CARDS = {
 "g_deshalb_trotzdem": {
  "id": "g_deshalb_trotzdem",
  "title": "1. Sätze verbinden: deshalb und trotzdem",
  "subtitle": "KB S. 29 und 35 — Folge/Konsequenz und Widerspruch/Kontrast",
  "headers": [
   "Verbindung",
   "Bedeutung",
   "Wortstellung (Hauptsatz + Hauptsatz)"
  ],
  "rows": [
   [
    "deshalb",
    "Folge / Konsequenz (→)",
    "Alle spielen schlecht, deshalb haben sie verloren."
   ],
   [
    "trotzdem",
    "Widerspruch / Kontrast (↔)",
    "Alle spielen schlecht, trotzdem haben sie gewonnen."
   ]
  ],
  "notes": [
   "„deshalb“ und „trotzdem“ stehen meistens auf Position 1 des zweiten Hauptsatzes → danach folgt sofort das konjugierte Verb (Inversion: deshalb haben sie …, trotzdem haben sie …).",
   "Zwischen beiden Hauptsätzen steht ein Komma (oder ein Punkt)."
  ],
  "anhang": [
   {
    "page": 159,
    "img": "assets/kap9_v2/anhang/Anhang_S159.webp"
   }
  ]
 },
 "g_dativ_akkusativ": {
  "id": "g_dativ_akkusativ",
  "title": "2. Verben mit Dativ und Akkusativ",
  "subtitle": "KB S. 31 und 35 — Nomen und Pronomen",
  "headers": [
   "Fall / Regel",
   "Reihenfolge",
   "Beispiel"
  ],
  "rows": [
   [
    "Zwei Nomen (oder Dativ-Pron. + Akk.-Nomen)",
    "Dativ (Person) vor Akkusativ (Sache)",
    "Wir erklären den Gästen (Dat.) die Regeln (Akk.). · Wir leihen euch (Dat.) Helme (Akk.)."
   ],
   [
    "Akkusativ = Pronomen",
    "Akkusativ (Pronomen) vor Dativ",
    "Die Regeln? Wir erklären sie (Akk.) den Gästen (Dat.). · Die Helme? Wir leihen sie (Akk.) euch (Dat.)."
   ]
  ],
  "notes": [
   "Der Akkusativ muss nicht immer eine Sache sein: „Ich stelle dir meine Freunde vor.“",
   "Typische Verben mit Dativ + Akkusativ: einer Person etwas bringen, empfehlen, erklären, geben, leihen, schenken, schicken, vorlesen, vorschlagen, vorstellen, wünschen, zeigen."
  ],
  "anhang": [
   {
    "page": 164,
    "img": "assets/kap9_v2/anhang/Anhang_S164.webp"
   }
  ]
 },
 "g_aussprache_rl": {
  "id": "g_aussprache_rl",
  "title": "3. Aussprache: r und l",
  "subtitle": "KB 7a–b, S. 29 · ÜB 7a–b, S. 106",
  "headers": [
   "Laut",
   "Artikulation",
   "Beispiele aus Kapitel 9"
  ],
  "rows": [
   [
    "r",
    "hinten im Rachen (Reibelaut) oder gerollt",
    "reiten, Tore, drei, großartig, Freizeit, Radtour, Reise, berühmt, Beruf"
   ],
   [
    "l",
    "Zungenspitze oben hinter den Zähnen",
    "langlaufen, Fußball, Helm, schlecht, langweilig, Land, leben, lernen, alle, Paddel, spielen"
   ]
  ],
  "notes": [
   "Bei Namen wie Alexandra Maria Lara, Eric Frenzel, Karoline Herfurth, Moritz Bleibtreu, Patrick Lange und Daniel Brühl genau auf den Unterschied zwischen r und l achten."
  ]
 }
};
  const REDEMITTEL_CARDS = {
 "r_gefuehle": {
  "id": "r_gefuehle",
  "title": "1. Gefühle ausdrücken und Aussagen verstärken (KB 3d, S. 28 und 35)",
  "groups": [
   {
    "h": "Begeisterung",
    "list": [
     "So toll!",
     "Das war großartig.",
     "Wahnsinn!",
     "Einfach mega!",
     "Unglaublich – einfach genial!",
     "Ich glaub’ es nicht, das ist super!"
    ]
   },
   {
    "h": "Hoffnung",
    "list": [
     "Ich habe ein gutes Gefühl!",
     "Das nächste Mal klappt es bestimmt.",
     "Ich hoffe, dass wir heute gewinnen.",
     "Hoffentlich schaffen sie es!"
    ]
   },
   {
    "h": "Enttäuschung",
    "list": [
     "Das kann doch nicht wahr sein!",
     "Echt blöd!",
     "Das ist wirklich eine Katastrophe.",
     "So ein Mist!",
     "Das ist echt schade."
    ]
   },
   {
    "h": "Gut gesagt: Aussagen verstärken (KB 3d)",
    "list": [
     "Das ist super toll!",
     "Das war wahnsinnig gut!",
     "Das finde ich so blöd!",
     "Das Spiel war mega schlecht!"
    ]
   }
  ]
 },
 "r_verabreden": {
  "id": "r_verabreden",
  "title": "2. Sich verabreden: Vorschläge machen und reagieren (KB 9a, S. 30 und 35)",
  "groups": [
   {
    "h": "Vorschläge machen",
    "list": [
     "Darf ich etwas vorschlagen?",
     "Wir können …",
     "Ich habe da einen Vorschlag / eine Idee: Wir …",
     "Was denkst du, sollen wir …?",
     "Wir könnten …"
    ]
   },
   {
    "h": "Zustimmen",
    "list": [
     "Okay, das machen wir. / Einverstanden.",
     "Super, das ist eine (sehr) gute Idee.",
     "Ja, das passt mir gut. / Ja, da kann ich."
    ]
   },
   {
    "h": "Ablehnen / Gegenvorschlag",
    "list": [
     "Tut mir leid, ich habe keine Lust/Zeit.",
     "Wollen wir nicht lieber …?",
     "Leider geht es am … nicht.",
     "Am … kann ich leider nicht."
    ]
   }
  ]
 },
 "r_tipps_texte": {
  "id": "r_tipps_texte",
  "title": "3. Schwierige Texte verstehen und ein Reiseziel vorstellen (KB 12–13, S. 32 und 33)",
  "groups": [
   {
    "h": "Strategien ohne Wörterbuch (KB S. 32)",
    "list": [
     "Auf das Foto achten: Was zeigt das Bild (z. B. Flying Fox)?",
     "Komposita teilen: Eis·höhle → das Eis + die Höhle",
     "Auf Wortfamilien achten: wandern, Wanderung, Wanderwege"
    ]
   },
   {
    "h": "Ein Reiseziel vorstellen",
    "list": [
     "Wo liegt der Ort? (im Osten von Deutschland / im Kanton Schwyz / …)",
     "Wie kommt man hin? (mit dem Zug, Bus, Auto, der Seilbahn)",
     "Was kann man dort machen und was ist besonders?"
    ]
   }
  ]
 }
};
  const MODULES = [
 {
  "id": "mod1",
  "short": "1. Sportarten & Motivation",
  "title": "Modul 1 · Sportlich, sportlich: Sportarten, Motivation & Lieblingsdinge (KB S. 26–27 · ÜB S. 102–103)",
  "sub": "Sportgeräte und Sportarten benennen, Radio-Umfrage verstehen & über Lieblingsdinge berichten",
  "tasks": [
   {
    "id": "kb_1a",
    "source": "KB",
    "badge": "KB 1a",
    "title": "Fotos A–J: Zu welchen Sportarten gehören die Gegenstände?",
    "images": [
     {
      "src": "assets/kap9/kb_1a_A.webp",
      "caption": "A",
      "size": "sm"
     },
     {
      "src": "assets/kap9/kb_1a_B.webp",
      "caption": "B",
      "size": "sm"
     },
     {
      "src": "assets/kap9/kb_1a_C.webp",
      "caption": "C",
      "size": "sm"
     },
     {
      "src": "assets/kap9/kb_1a_D.webp",
      "caption": "D",
      "size": "sm"
     },
     {
      "src": "assets/kap9/kb_1a_E.webp",
      "caption": "E",
      "size": "sm"
     },
     {
      "src": "assets/kap9/kb_1a_F.webp",
      "caption": "F",
      "size": "sm"
     },
     {
      "src": "assets/kap9/kb_1a_G.webp",
      "caption": "G",
      "size": "sm"
     },
     {
      "src": "assets/kap9/kb_1a_H.webp",
      "caption": "H",
      "size": "sm"
     },
     {
      "src": "assets/kap9/kb_1a_I.webp",
      "caption": "I",
      "size": "sm"
     },
     {
      "src": "assets/kap9/kb_1a_J.webp",
      "caption": "J",
      "size": "sm"
     }
    ],
    "wordBank": [
     "die Fußballschuhe",
     "Fußball spielen",
     "das Paddel",
     "Kajak fahren",
     "das Mountainbike",
     "Mountainbike fahren",
     "der Schläger",
     "Tennis spielen",
     "der Volleyball",
     "Volleyball spielen",
     "das Surfbrett",
     "surfen",
     "die Taucherbrille",
     "tauchen",
     "die Matte",
     "Yoga machen",
     "der Helm",
     "reiten",
     "der Skistock",
     "langlaufen"
    ],
    "instruction": "Sehen Sie die Fotos A–J an. Zu welchen Sportarten gehören die Gegenstände? Ordnen Sie Gegenstand und Sportart zu.",
    "type": "book-pair-2col",
    "items": [
     {
      "pre": "A · Gegenstand:",
      "ans": "die Fußballschuhe"
     },
     {
      "pre": "A · Sportart:",
      "ans": "Fußball spielen"
     },
     {
      "pre": "B · Gegenstand:",
      "ans": "das Paddel"
     },
     {
      "pre": "B · Sportart:",
      "ans": "Kajak fahren"
     },
     {
      "pre": "C · Gegenstand:",
      "ans": "das Mountainbike"
     },
     {
      "pre": "C · Sportart:",
      "ans": "Mountainbike fahren"
     },
     {
      "pre": "D · Gegenstand:",
      "ans": "der Schläger"
     },
     {
      "pre": "D · Sportart:",
      "ans": "Tennis spielen"
     },
     {
      "pre": "E · Gegenstand:",
      "ans": "der Volleyball"
     },
     {
      "pre": "E · Sportart:",
      "ans": "Volleyball spielen"
     },
     {
      "pre": "F · Gegenstand:",
      "ans": "das Surfbrett"
     },
     {
      "pre": "F · Sportart:",
      "ans": "surfen"
     },
     {
      "pre": "G · Gegenstand:",
      "ans": "die Taucherbrille"
     },
     {
      "pre": "G · Sportart:",
      "ans": "tauchen"
     },
     {
      "pre": "H · Gegenstand:",
      "ans": "die Matte"
     },
     {
      "pre": "H · Sportart:",
      "ans": "Yoga machen"
     },
     {
      "pre": "I · Gegenstand:",
      "ans": "der Helm"
     },
     {
      "pre": "I · Sportart:",
      "ans": "reiten"
     },
     {
      "pre": "J · Gegenstand:",
      "ans": "der Skistock"
     },
     {
      "pre": "J · Sportart:",
      "ans": "langlaufen"
     }
    ],
    "solutionText": "KB 1a:\nA: die Fußballschuhe, Fußball spielen · B: das Paddel, Kajak fahren · C: das Mountainbike, Mountainbike fahren · D: der Schläger, Tennis spielen · E: der Volleyball, Volleyball spielen · F: das Surfbrett, surfen · G: die Taucherbrille, tauchen · H: die Matte, Yoga machen · I: der Helm, reiten · J: der Skistock, langlaufen (Skilanglauf)."
   },
   {
    "id": "kb_1b",
    "source": "KB",
    "badge": "KB 1b · 🎧 2.19",
    "title": "Radiosendung: Warum machen Alina, Milan und Saskia Sport?",
    "audioId": "kb_2_19",
    "wordBank": [
     "Alina",
     "Milan",
     "Saskia",
     "Alina, Saskia"
    ],
    "instruction": "Hören Sie die Sendung im Radio. Warum machen die Personen Sport? Kreuzen Sie an. Manche Sätze passen zu mehreren Personen.",
    "type": "cloze",
    "items": [
     {
      "pre": "1. ... ist gern in der Natur / an der frischen Luft.",
      "ans": "Milan"
     },
     {
      "pre": "2. ... liebt den Erfolg / möchte gewinnen.",
      "ans": "Alina, Saskia",
      "alt": [
       "Alina und Saskia",
       "Saskia, Alina",
       "Saskia und Alina"
      ]
     },
     {
      "pre": "3. ... ist gern Teil von einem Team.",
      "ans": "Alina, Saskia",
      "alt": [
       "Alina und Saskia",
       "Saskia, Alina",
       "Saskia und Alina"
      ]
     },
     {
      "pre": "4. ... kann so nach der Arbeit gut entspannen.",
      "ans": "Milan"
     },
     {
      "pre": "5. ... findet Sport gut für die Gesundheit.",
      "ans": "Alina"
     },
     {
      "pre": "6. ... lernt seine/ihre Grenzen besser kennen.",
      "ans": "Milan"
     }
    ],
    "solutionText": "KB 1b (Offizielle Lösung):\nAlina: 2, 3, 5 · Milan: 1, 4, 6 · Saskia: 2, 3"
   },
   {
    "id": "kb_2a",
    "source": "KB",
    "badge": "KB 2a",
    "title": "Sportarten bewerten und eigene Erfahrungen erzählen",
    "stimulusHtml": "<div class=\"note-box\"><strong>Redemittel-Beispiele:</strong> „Im Urlaub bin ich auch schon einmal Kajak gefahren.“ · „Ich bin noch nie gesurft, aber ich finde es cool. Ich möchte surfen lernen.“</div>",
    "instruction": "Welche Sportart aus 1a finden Sie am interessantesten? Welche haben Sie selbst schon mal gemacht? Welche möchten Sie gern ausprobieren? Erzählen Sie.",
    "type": "writing",
    "promptText": "Ich finde ... am interessantesten, weil ...\nIch bin schon einmal ... / Ich möchte gern ... lernen.",
    "solutionText": "KB 2a Beispiel: Am interessantesten finde ich Kajak fahren und Surfen. Im letzten Urlaub bin ich zum ersten Mal Kajak gefahren, das war toll. Ich bin noch nie getaucht, aber ich möchte es gern einmal ausprobieren."
   },
   {
    "id": "kb_2b",
    "source": "KB",
    "badge": "KB 2b",
    "title": "Über den eigenen Sport und das eigene Hobby sprechen",
    "stimulusHtml": "<div class=\"note-box\"><strong>Beispiel im Buch:</strong> „Ich bastle gern und mache Ketten aus verschiedenen Materialien.“</div>",
    "instruction": "Welchen Sport machen Sie? Welches Hobby haben Sie? Was gefällt Ihnen besonders? Erzählen Sie.",
    "type": "writing",
    "promptText": "Ich mache gern ... / Mein Hobby ist ...\nBesonders gut gefällt mir, dass ...",
    "solutionText": "KB 2b Beispiel: Ich gehe dreimal pro Woche joggen und fahre am Wochenende Fahrrad. Besonders gefällt mir, dass ich dabei draußen in der Natur bin und gut entspannen kann."
   },
   {
    "id": "ub_1a",
    "source": "ÜB",
    "badge": "ÜB 1a",
    "title": "Buchstabengitter: Zwölf Sportarten finden",
    "images": [
     {
      "src": "assets/kap9/ub_1a_gitter.webp",
      "caption": "ÜB 1a · Suchsel mit 12 Sportarten (8 waagerecht, 4 senkrecht)",
      "size": "md"
     }
    ],
    "instruction": "Finden Sie die zwölf Sportarten? Markieren Sie.",
    "type": "book-pair-2col",
    "items": [
     {
      "pre": "1. waagerecht (Zeile 2):",
      "ans": "surfen"
     },
     {
      "pre": "2. waagerecht (Zeile 4):",
      "ans": "Volleyball"
     },
     {
      "pre": "3. waagerecht (Zeile 5):",
      "ans": "reiten"
     },
     {
      "pre": "4. waagerecht (Zeile 6):",
      "ans": "langlaufen"
     },
     {
      "pre": "5. waagerecht (Zeile 7):",
      "ans": "tanzen"
     },
     {
      "pre": "6. waagerecht (Zeile 8):",
      "ans": "tauchen"
     },
     {
      "pre": "7. waagerecht (Zeile 9):",
      "ans": "Fußball",
      "alt": [
       "Fussball"
      ]
     },
     {
      "pre": "8. waagerecht (Zeile 10):",
      "ans": "joggen"
     },
     {
      "pre": "9. senkrecht (Spalte 1):",
      "ans": "schwimmen"
     },
     {
      "pre": "10. senkrecht (Spalte 10):",
      "ans": "Yoga"
     },
     {
      "pre": "11. senkrecht (Spalte 11):",
      "ans": "segeln"
     },
     {
      "pre": "12. senkrecht (Spalte 13):",
      "ans": "Tennis"
     }
    ],
    "solutionText": "ÜB 1a (12 Sportarten):\n• Waagerecht: surfen, Volleyball, reiten, langlaufen, tanzen, tauchen, Fußball, joggen\n• Senkrecht: schwimmen, Yoga, segeln, Tennis"
   },
   {
    "id": "ub_1b",
    "source": "ÜB",
    "badge": "ÜB 1b",
    "title": "Verben ergänzen & passende Sportarten sammeln",
    "images": [
     {
      "src": "assets/kap9/ub_1b_joggen.webp",
      "caption": "joggen",
      "size": "sm"
     },
     {
      "src": "assets/kap9/ub_1b_surfen.webp",
      "caption": "surfen",
      "size": "sm"
     },
     {
      "src": "assets/kap9/ub_1b_langlauf.webp",
      "caption": "langlaufen",
      "size": "sm"
     }
    ],
    "wordBank": [
     "teilnehmen",
     "gewinnen",
     "sein",
     "bewegen",
     "spielen",
     "schießen"
    ],
    "exampleLine": "1. einen Helm tragen: Ski fahren, Rad fahren, klettern",
    "instruction": "Ergänzen Sie die Verben. Sammeln Sie dann je zwei bis drei passende Sportarten.",
    "type": "cloze",
    "items": [
     {
      "pre": "2. an einem Wettbewerb",
      "ans": "teilnehmen"
     },
     {
      "pre": "3. eine Medaille",
      "ans": "gewinnen"
     },
     {
      "pre": "4. auf dem Wasser",
      "ans": "sein"
     },
     {
      "pre": "5. sich draußen",
      "ans": "bewegen"
     },
     {
      "pre": "6. in einer Mannschaft",
      "ans": "spielen"
     },
     {
      "pre": "7. ein Tor",
      "ans": "schießen",
      "alt": [
       "schiessen"
      ]
     }
    ],
    "solutionText": "ÜB 1b (Offizielle Lösung):\n2. teilnehmen: schwimmen, reiten, klettern\n3. gewinnen: laufen, Ski fahren, langlaufen\n4. sein: surfen, segeln, rudern\n5. bewegen: reiten, langlaufen, joggen\n6. spielen: Fußball, Volleyball, Eishockey\n7. schießen: Fußball, Handball, Eishockey"
   },
   {
    "id": "ub_1c",
    "source": "ÜB",
    "badge": "ÜB 1c",
    "title": "Sportart-Rätsel in drei Sätzen schreiben",
    "instruction": "Wählen Sie eine Sportart aus 1b und schreiben Sie drei Sätze dazu, aber ohne den Namen. Kann eine andere Person die Sportart raten?",
    "type": "writing",
    "promptText": "Beispiel: Meine Sportart mache ich draußen und ich brauche einen Helm. Bei Schnee mache ich meinen Sport nicht. Ich bin schnell und ich schaffe viele Kilometer in einer Stunde. (→ Rad fahren)",
    "solutionText": "ÜB 1c Beispiel: Ich mache meinen Sport im Winter draußen in der Natur. Ich brauche dafür Skistöcke und spezielle Ski. Ich bewege mich viel an der frischen Luft. (→ langlaufen)"
   },
   {
    "id": "ub_2a",
    "source": "ÜB",
    "badge": "ÜB 2a",
    "title": "Mein Lieblings …: Fotos A–D den Texten 1–4 zuordnen",
    "images": [
     {
      "src": "assets/kap9/ub_2a_A.webp",
      "caption": "A · Snowboard",
      "size": "sm"
     },
     {
      "src": "assets/kap9/ub_2a_B.webp",
      "caption": "B · Gitarre",
      "size": "sm"
     },
     {
      "src": "assets/kap9/ub_2a_C.webp",
      "caption": "C · Tanzschuhe",
      "size": "sm"
     },
     {
      "src": "assets/kap9/ub_2a_D.webp",
      "caption": "D · Schweißband",
      "size": "sm"
     }
    ],
    "stimulusHtml": "<div class=\"note-box\" style=\"margin-bottom:10px;line-height:1.55;\">\n        <strong>1 · Timo:</strong> Meine Lieblingsdinge habe ich schon seit fünf Jahren: Ich habe sie von meiner Mutter zum Geburtstag bekommen. Sie passen mir immer noch. Ich brauche sie für mein Hobby. Ich mache das sehr gerne, weil ich die Lieder toll finde, mich konzentrieren muss und weil ich danach immer gute Laune habe.<br><br>\n        <strong>2 · Marcin:</strong> Mein Lieblingsding ist immer dabei, wenn ich Sport mache. Schwimmen, reiten, Fitness-Studio, klettern, langlaufen – ich habe es dabei und ich muss es sehr oft waschen. Es sieht nicht mehr neu aus und ist auch schon ein bisschen kaputt, aber ich kann mich von meinem Lieblingsding nicht trennen.<br><br>\n        <strong>3 · Sophie:</strong> Mein Lieblingsding mag es gerne kalt. Wenn ich im Winter Zeit habe, fahre ich nach Garmisch oder ins Zillertal und dann kann es losgehen. Das ist perfekt für mich, weil ich im Beruf sehr viel am Schreibtisch sitzen muss. Da brauche ich die Bewegung und die frische Luft in den Bergen. Im Sommer bin ich gern mit meinem Mountainbike unterwegs. Das Mountainbike ist mein zweites Lieblingsding.<br><br>\n        <strong>4 · Pino:</strong> Mein Lieblingsding hilft mir immer, wenn ich traurig, verliebt, wütend oder fröhlich bin! Ich fahre nie ohne mein Lieblingsding in Urlaub. Auf einer Hütte in den Bergen, in einem Hostel in einer Stadt oder an einem Strand am Meer: Mit meinem Lieblingsding bin ich nie alleine. Oft lerne ich viele Leute kennen und wir singen zusammen und haben Spaß.\n      </div>",
    "instruction": "Mein Lieblings… Um welches Ding geht es? Ordnen Sie die Fotos zu.",
    "type": "book-horizontal",
    "options": [
     "1",
     "2",
     "3",
     "4"
    ],
    "items": [
     {
      "label": "Foto A (Snowboard)",
      "ans": "3"
     },
     {
      "label": "Foto B (Gitarre)",
      "ans": "4"
     },
     {
      "label": "Foto C (Tanzschuhe)",
      "ans": "1"
     },
     {
      "label": "Foto D (Schweißband)",
      "ans": "2"
     }
    ],
    "solutionText": "ÜB 2a: A 3 (Sophie: Snowboard) · B 4 (Pino: Gitarre) · C 1 (Timo: Tanzschuhe) · D 2 (Marcin: Schweißband)"
   },
   {
    "id": "ub_2b",
    "source": "ÜB",
    "badge": "ÜB 2b",
    "title": "Welche Aussage passt zu wem? (Pino, Marcin, Timo, Sophie)",
    "wordBank": [
     "Pino",
     "Marcin",
     "Timo",
     "Sophie"
    ],
    "instruction": "Welche Aussage passt zu wem? Notieren Sie die Namen.",
    "type": "cloze",
    "items": [
     {
      "pre": "1. Ich reise gerne und bin gerne mit anderen Menschen zusammen.",
      "ans": "Pino"
     },
     {
      "pre": "2. Ich finde Sport wichtig und mache viel Sport, drinnen und draußen.",
      "ans": "Marcin"
     },
     {
      "pre": "3. Bewegung mit Musik, das ist meine Welt.",
      "ans": "Timo"
     },
     {
      "pre": "4. Ich bin am liebsten in den Bergen.",
      "ans": "Sophie"
     }
    ],
    "solutionText": "ÜB 2b: 1. Pino · 2. Marcin · 3. Timo · 4. Sophie"
   },
   {
    "id": "ub_2c",
    "source": "ÜB",
    "badge": "ÜB 2c",
    "title": "Ihr Lieblingsding: Sätze ergänzen oder kurzen Text schreiben",
    "instruction": "Ihr Lieblingsding. Wählen Sie: A Ergänzen Sie die Sätze oder B schreiben Sie einen kurzen Text wie in 2a.",
    "type": "writing",
    "promptText": "Mein/e ... brauche ich, wenn ... Ich habe ihn/es/sie vor ... Jahren ... Ich mag ihn/es/sie so gerne, weil ...",
    "solutionText": "ÜB 2c Beispiel: Meine Wanderschuhe habe ich vor drei Jahren gekauft. Ich brauche sie, wenn ich am Wochenende in den Bergen unterwegs bin. Ich mag sie so gerne, weil sie total bequem sind."
   }
  ]
 },
 {
  "id": "mod2",
  "short": "2. Fans, Gefühle & deshalb/trotzdem",
  "title": "Modul 2 · Ich bin Fan von …: Gefühle, Live-Ticker, deshalb/trotzdem & Zeitungstext (KB S. 28–29 · ÜB S. 104–106)",
  "sub": "Begeisterung, Hoffnung & Enttäuschung ausdrücken, Sätze mit deshalb/trotzdem verbinden & Aussprache r/l",
  "tasks": [
   {
    "id": "kb_3a",
    "source": "KB",
    "badge": "KB 3a",
    "title": "Was ist typisch für einen Fan?",
    "stimulusHtml": "<div class=\"note-box\"><strong>Ideenstart:</strong> kauft Fanartikel (z. B. Schal), kennt alle Ergebnisse, ...</div>",
    "instruction": "Was ist typisch für einen Fan von einem Sportverein, einem Sportler / einer Sportlerin oder einer anderen bekannten Person? Sammeln Sie.",
    "type": "writing",
    "promptText": "Ein Fan kauft Fanartikel (z. B. Schal), ...",
    "solutionText": "KB 3a Lösungsvorschlag: liest alles über die Person/Sache, abonniert Social-Media-Angebote, hängt Poster im Zimmer auf, lässt sich ein Tattoo mit dem Namen machen, kauft CDs/Bücher/T-Shirts/Merchandise, bekommt Herzklopfen, möchte ein Autogramm ..."
   },
   {
    "id": "kb_3b",
    "source": "KB",
    "badge": "KB 3b",
    "title": "Fotos A–C ansehen und die Situationen beschreiben",
    "images": [
     {
      "src": "assets/kap9/kb_3b_A.webp",
      "caption": "Foto A",
      "size": "sm"
     },
     {
      "src": "assets/kap9/kb_3b_B.webp",
      "caption": "Foto B",
      "size": "sm"
     },
     {
      "src": "assets/kap9/kb_3b_C.webp",
      "caption": "Foto C",
      "size": "sm"
     }
    ],
    "instruction": "Beschreiben Sie die Situationen auf den Fotos A–C.",
    "type": "writing",
    "promptText": "A: Zwei Fußballfans sind unterwegs. Sie gehen ...\nB: ...\nC: ...",
    "solutionText": "KB 3b Lösungsvorschlag:\n• A: Zwei Fußballfans gehen zu einem Spiel und tragen Fankleidung (Trikots, Schals, Basecap). Sie haben gute Laune.\n• B: Fans jubeln beim Spiel im Stadion. Sie tragen Fankleidung.\n• C: Zwei Fußballfans in Fankleidung verlassen das Stadion. Sie sehen unglücklich aus."
   },
   {
    "id": "kb_3c",
    "source": "KB",
    "badge": "KB 3c · 🎧 2.20–22",
    "title": "Stadionszenen 1–3 den Fotos A–C zuordnen",
    "stimulusHtml": "",
    "instruction": "Hören Sie die Szenen 1–3. Ordnen Sie sie den Fotos zu.",
    "type": "book-horizontal",
    "options": [
     "1",
     "2",
     "3"
    ],
    "items": [
     {
      "label": "Foto A (Vor dem Spiel)",
      "ans": "3"
     },
     {
      "label": "Foto B (Jubel im Stadion)",
      "ans": "1"
     },
     {
      "label": "Foto C (Enttäuscht nach dem Spiel)",
      "ans": "2"
     }
    ],
    "solutionText": "KB 3c: A 3 · B 1 · C 2",
    "audioIds": [
     "kb_2_20",
     "kb_2_21",
     "kb_2_22"
    ]
   },
   {
    "id": "kb_3d",
    "source": "KB",
    "badge": "KB 3d · 🎧 2.23",
    "title": "Ausdrücke für Begeisterung, Hoffnung & Enttäuschung erkennen",
    "redemittelId": "r_gefuehle",
    "instruction": "Hören Sie noch einmal. Welche Ausdrücke hören Sie? Kreuzen Sie an. „Gut gesagt“ (KB 2.23) hilft beim Verstärken.",
    "type": "book-matrix",
    "rowQuestions": true,
    "colLabels": [
     "im Hörtext ✓",
     "nicht im Hörtext"
    ],
    "rows": [
     {
      "label": "Begeisterung: So toll!",
      "ans": "nicht im Hörtext"
     },
     {
      "label": "Begeisterung: Das war großartig.",
      "ans": "im Hörtext ✓"
     },
     {
      "label": "Begeisterung: Wahnsinn!",
      "ans": "im Hörtext ✓"
     },
     {
      "label": "Begeisterung: Einfach mega!",
      "ans": "nicht im Hörtext"
     },
     {
      "label": "Begeisterung: Unglaublich – einfach genial!",
      "ans": "nicht im Hörtext"
     },
     {
      "label": "Begeisterung: Ich glaub’ es nicht, das ist super!",
      "ans": "im Hörtext ✓"
     },
     {
      "label": "Hoffnung: Ich habe ein gutes Gefühl!",
      "ans": "nicht im Hörtext"
     },
     {
      "label": "Hoffnung: Das nächste Mal klappt es bestimmt.",
      "ans": "im Hörtext ✓"
     },
     {
      "label": "Hoffnung: Ich hoffe, dass wir heute gewinnen.",
      "ans": "im Hörtext ✓"
     },
     {
      "label": "Hoffnung: Hoffentlich schaffen sie es!",
      "ans": "im Hörtext ✓"
     },
     {
      "label": "Enttäuschung: Das kann doch nicht wahr sein!",
      "ans": "im Hörtext ✓"
     },
     {
      "label": "Enttäuschung: Echt blöd!",
      "ans": "im Hörtext ✓"
     },
     {
      "label": "Enttäuschung: Das ist wirklich eine Katastrophe.",
      "ans": "im Hörtext ✓"
     },
     {
      "label": "Enttäuschung: So ein Mist!",
      "ans": "nicht im Hörtext"
     },
     {
      "label": "Enttäuschung: Das ist echt schade.",
      "ans": "im Hörtext ✓"
     }
    ],
    "solutionText": "KB 3d (Offizielle Lösung):\n• Begeisterung: Das war großartig. · Wahnsinn! · Ich glaub’ es nicht, das ist super!\n• Hoffnung: Das nächste Mal klappt es bestimmt. · Ich hoffe, dass wir heute gewinnen. · Hoffentlich schaffen sie es!\n• Enttäuschung: Das kann doch nicht wahr sein! · Echt blöd! · Das ist wirklich eine Katastrophe. · Das ist echt schade.",
    "audioIds": [
     "kb_2_20",
     "kb_2_21",
     "kb_2_22",
     "kb_2_23"
    ]
   },
   {
    "id": "kb_4",
    "source": "KB",
    "badge": "KB 4",
    "title": "So ein Glück – so ein Pech! Reaktionen formulieren",
    "redemittelId": "r_gefuehle",
    "stimulusHtml": "<div class=\"note-box\" style=\"margin-bottom:10px;line-height:1.55;\">\n        <strong>Situationen:</strong><br>\n        • Ihre Lieblingsband gibt ein Konzert in Ihrer Stadt.<br>\n        • Das Konzert von Ihrer Lieblingsband fällt aus, der Sänger ist krank.<br>\n        • Ihre Lieblingsschauspielerin spielt vielleicht bald in Ihrer Lieblingsserie mit.<br>\n        • Sie haben eine Reise nach Berlin gewonnen.<br>\n        • Sie wollen mit Freunden eine Radtour machen. Ihr Fahrrad ist kaputt.<br>\n        • Sie wollen mit Freunden klettern, aber es regnet. Der Wetterbericht ist aber gut.<br>\n        • Ihr Lieblingsverein hat ein wichtiges Spiel verloren.<br>\n        • Sie haben Ihr Handy verloren. Sie suchen es zusammen mit einem Freund.\n      </div>",
    "instruction": "So ein Glück – so ein Pech! Wählen Sie drei Situationen und reagieren Sie mit den Ausdrücken aus 3d.",
    "type": "writing",
    "promptText": "1. (Reise gewonnen): Ich glaub’ es nicht, das ist super! / Wahnsinn!\n2. ...\n3. ...",
    "solutionText": "KB 4 Beispielreaktionen:\n• Konzert in der Stadt / Reise gewonnen: Wahnsinn! Das ist ja super toll!\n• Konzert fällt aus / Fahrrad kaputt / Spiel verloren: Das ist echt schade! / Echt blöd!\n• Wetterbericht gut / Handy suchen: Ich habe ein gutes Gefühl! Hoffentlich finden wir es / klappt es!"
   },
   {
    "id": "kb_5a",
    "source": "KB",
    "badge": "KB 5a",
    "title": "Ein Fußballstar: Kommentare auf der Fanseite lesen",
    "stimulusHtml": "<div class=\"note-box\" style=\"margin-bottom:10px;line-height:1.55;\">\n        <strong>Mike07:</strong> Das letzte Spiel war echt super. Du bist noch nicht ganz fit, trotzdem hast du besser gespielt als die anderen. Du warst dabei, deshalb haben wir gewonnen! Danke, du bist super!<br><br>\n        <strong>Bällchen:</strong> Also, ich war im Stadion und mir hat es gar nicht gefallen. So langweilig! Außer dir haben alle schlecht gespielt, trotzdem habt ihr gewonnen. Nur dein Tor war schön.<br><br>\n        <strong>Tor3000:</strong> Ich finde dich super, weil du dich gar nicht wie ein Star benimmst. Du hast schon so viel gewonnen, trotzdem bist du immer freundlich und nett zu deinen Fans. Mach weiter so!<br><br>\n        <strong>LeoB.:</strong> Du spielst großartig, deshalb bist du mein Vorbild. Bleib uns lange treu! Ohne dich haben wir keine Chance. Deine Mannschaft und deine Fans brauchen dich.\n      </div>",
    "instruction": "Ein Fußballstar. Lesen Sie die Kommentare auf der Fanseite. Welche Kommentare sind kritisch, welche sind positiv?",
    "type": "book-matrix",
    "rowQuestions": true,
    "colLabels": [
     "positiv",
     "kritisch"
    ],
    "rows": [
     {
      "label": "Mike07",
      "ans": "positiv"
     },
     {
      "label": "Bällchen",
      "ans": "kritisch"
     },
     {
      "label": "Tor3000",
      "ans": "positiv"
     },
     {
      "label": "LeoB.",
      "ans": "positiv"
     }
    ],
    "solutionText": "KB 5a: Der Kommentar von Bällchen ist kritisch, die anderen Kommentare (Mike07, Tor3000, LeoB.) sind positiv."
   },
   {
    "id": "kb_5b",
    "source": "KB",
    "badge": "KB 5b",
    "title": "Sätze verbinden mit „deshalb“ und „trotzdem“",
    "grammarId": "g_deshalb_trotzdem",
    "instruction": "Lesen Sie die Kommentare in 5a noch einmal und verbinden Sie die Sätze.",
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
      "q": "1. Er war krank, ...",
      "ans": "E"
     },
     {
      "q": "2. Er ist sehr sympathisch, ...",
      "ans": "D"
     },
     {
      "q": "3. Er ist sehr berühmt, ...",
      "ans": "A"
     },
     {
      "q": "4. Er hat ein Tor geschossen, ...",
      "ans": "B",
      "alt": [
       "C"
      ]
     },
     {
      "q": "5. Er hat super gespielt, ...",
      "ans": "C",
      "alt": [
       "B"
      ]
     }
    ],
    "rightCol": [
     {
      "k": "A",
      "txt": "trotzdem ist er zu allen nett."
     },
     {
      "k": "B",
      "txt": "trotzdem war das Spiel langweilig."
     },
     {
      "k": "C",
      "txt": "deshalb hat sein Team gewonnen."
     },
     {
      "k": "D",
      "txt": "deshalb hat er viele Fans."
     },
     {
      "k": "E",
      "txt": "trotzdem hat er gut gespielt."
     }
    ],
    "solutionText": "KB 5b: 1 E · 2 D · 3 A · 4 B · 5 C\n4 C und 5 B passen auch."
   },
   {
    "id": "kb_5c",
    "source": "KB",
    "badge": "KB 5c",
    "title": "Sätze zu den Bildern A–D mit „deshalb“ und „trotzdem“ schreiben",
    "grammarId": "g_deshalb_trotzdem",
    "images": [
     {
      "src": "assets/kap9/kb_5c_A.webp",
      "caption": "A · Im Regen joggen",
      "size": "sm"
     },
     {
      "src": "assets/kap9/kb_5c_B.webp",
      "caption": "B · Sieg & Medaille",
      "size": "sm"
     },
     {
      "src": "assets/kap9/kb_5c_C.webp",
      "caption": "C · Arm gebrochen & Tennis",
      "size": "sm"
     },
     {
      "src": "assets/kap9/kb_5c_D.webp",
      "caption": "D · 0 : 9 verloren",
      "size": "sm"
     }
    ],
    "instruction": "Schreiben Sie Sätze zu den Bildern A–D. Verwenden Sie „deshalb“ und „trotzdem“.",
    "type": "writing",
    "promptText": "A: Es regnet stark, trotzdem ...\nB: ...\nC: ...\nD: ...",
    "solutionText": "KB 5c (Lösungsvorschlag):\n• A: Es regnet stark, trotzdem geht sie joggen.\n• B: Sie hat gewonnen, deshalb bekommt sie eine Medaille.\n• C: Er hat seinen Arm gebrochen, trotzdem spielt er Tennis.\n• D: Ihre Mannschaft hat verloren, deshalb sind sie enttäuscht."
   },
   {
    "id": "kb_6",
    "source": "KB",
    "badge": "KB 6",
    "title": "Einen Fan-Kommentar über eine bekannte Person schreiben",
    "grammarId": "g_deshalb_trotzdem",
    "instruction": "Welche bekannte Person (Sportler/in, Musiker/in …) finden Sie gut? Schreiben Sie einen Kommentar für die Fanseite.",
    "type": "writing",
    "promptText": "Ich finde ... großartig, weil ... Du hast ..., trotzdem / deshalb ...",
    "solutionText": "KB 6 Beispiel: Ich bin ein großer Fan von meiner Lieblingsspielerin. Sie trainiert jeden Tag hart, deshalb hat sie schon so viele Titel gewonnen. Sie ist sehr berühmt, trotzdem bleibt sie immer sympathisch!"
   },
   {
    "id": "kb_7a_7b",
    "source": "KB",
    "badge": "KB 7a–b · 🎧 2.24–25",
    "title": "Aussprache: r und l & Namen deutschsprachiger Stars",
    "audioId": "kb_2_24",
    "audioId2": "kb_2_25",
    "grammarId": "g_aussprache_rl",
    "instruction": "7a: Aussprache r und l. Hören Sie die Wörter und lesen Sie sie laut. 7b: Hören Sie die Namen von deutschsprachigen Stars und ergänzen Sie r oder l.",
    "type": "cloze",
    "items": [
     {
      "pre": "1. A_exand_a Ma_ia _a_a →",
      "ans": "Alexandra Maria Lara"
     },
     {
      "pre": "2. E_ic F_enze_ →",
      "ans": "Eric Frenzel"
     },
     {
      "pre": "3. Ka_o_ine He_fu_th →",
      "ans": "Karoline Herfurth"
     },
     {
      "pre": "4. Mo_itz B_eibt_eu →",
      "ans": "Moritz Bleibtreu"
     },
     {
      "pre": "5. Pat_ick _ange →",
      "ans": "Patrick Lange"
     },
     {
      "pre": "6. Danie_ B_üh_ →",
      "ans": "Daniel Brühl"
     }
    ],
    "solutionText": "KB 7b:\n1. Alexandra Maria Lara (Schauspielerin) · 2. Eric Frenzel (Skifahrer) · 3. Karoline Herfurth (Schauspielerin) · 4. Moritz Bleibtreu (Schauspieler) · 5. Patrick Lange (Triathlet) · 6. Daniel Brühl (Schauspieler)"
   },
   {
    "id": "ub_3",
    "source": "ÜB",
    "badge": "ÜB 3",
    "title": "Welche Reaktion passt? (Begeisterung, Hoffnung, Enttäuschung)",
    "redemittelId": "r_gefuehle",
    "instruction": "Welche Reaktion passt? Kreuzen Sie an.",
    "type": "choice",
    "items": [
     {
      "q": "1. Glaubst du, unser Team gewinnt?",
      "opts": [
       "a) Mist!",
       "b) Ich habe ein gutes Gefühl."
      ],
      "ans": "b) Ich habe ein gutes Gefühl."
     },
     {
      "q": "2. Wow, du hast den ersten Platz gemacht!",
      "opts": [
       "a) Ich glaub’ es nicht, das ist super!",
       "b) Hoffentlich schaffe ich es!"
      ],
      "ans": "a) Ich glaub’ es nicht, das ist super!"
     },
     {
      "q": "3. Ich habe meinen Helm verloren.",
      "opts": [
       "a) Das war großartig!",
       "b) Echt blöd!"
      ],
      "ans": "b) Echt blöd!"
     },
     {
      "q": "4. Mann, die spielen so schlecht!",
      "opts": [
       "a) Unglaublich – einfach genial!",
       "b) Das ist wirklich eine Katastrophe."
      ],
      "ans": "b) Das ist wirklich eine Katastrophe."
     },
     {
      "q": "5. Geschafft! Wir sind ganz oben auf dem Berg.",
      "opts": [
       "a) Das ist echt schade.",
       "b) Wahnsinn!"
      ],
      "ans": "b) Wahnsinn!"
     }
    ],
    "solutionText": "ÜB 3: 1b · 2a · 3b · 4b · 5b"
   },
   {
    "id": "ub_4",
    "source": "ÜB",
    "badge": "ÜB 4",
    "title": "Liveticker: Kommentare im Fußball-Ticker ergänzen",
    "redemittelId": "r_gefuehle",
    "instruction": "Lesen Sie die Ticker-Nachrichten und ergänzen Sie die Kommentare.",
    "type": "book-flow",
    "flowParts": [
     "+++ Los geht’s! Ein Tipp? Viele sagen: Das Spiel gegen Frankreich wird schwer, aber Deutschland gewinnt 2:1.\n",
     "Allez!! Heu",
     {
      "num": "(1)",
      "blank": 0
     },
     " gewinnt Frankr",
     {
      "num": "(2)",
      "blank": 1
     },
     "!\n\n",
     "+++ 12. Min. Tor 0:1 | Es ist passiert: Das erste Tor! Ein schöner Ball von rechts, Griezman ist schneller als Süle. Keine Chance für Tormann Neuer!\n",
     "Simball: Kopf hoch! No",
     {
      "num": "(3)",
      "blank": 2
     },
     " si",
     {
      "num": "(4)",
      "blank": 3
     },
     " 78 Minuten Ze",
     {
      "num": "(5)",
      "blank": 4
     },
     ".\n",
     "Allez!! Oh, wie i",
     {
      "num": "(6)",
      "blank": 5
     },
     " das schön. Wa",
     {
      "num": "(7)",
      "blank": 6
     },
     "sinn!\n\n",
     "+++ 14. Min. Riesenchance für Gnabry. Aber der Ball geht neben das Tor. So ein Pech!\n",
     "SaSo: Der schie",
     {
      "num": "(8)",
      "blank": 7
     },
     " heute bestimmt ein T",
     {
      "num": "(9)",
      "blank": 8
     },
     "! Ganz si",
     {
      "num": "(10)",
      "blank": 9
     },
     "! Gnabry macht es!\n\n",
     "+++ 45.+1 Halbzeit | Pause. Ein gutes Spiel. Für die deutsche Mannschaft ist noch alles möglich! Brandt kommt für Sané ins Spiel.\n",
     "Fan04: Feh",
     {
      "num": "(11)",
      "blank": 10
     },
     " vom Trai",
     {
      "num": "(12)",
      "blank": 11
     },
     "! Sané wa",
     {
      "num": "(13)",
      "blank": 12
     },
     " gut, i",
     {
      "num": "(14)",
      "blank": 13
     },
     " viel be",
     {
      "num": "(15)",
      "blank": 14
     },
     " als Brandt.\n\n",
     "+++ 51. Min. Tor 1:1 | Herrliche Aktion: Hector – Kroos – Gnabry … und der macht den Ball rein!\n",
     "Camacho: Gnabry!!! E",
     {
      "num": "(16)",
      "blank": 15
     },
     "ch ",
     {
      "num": "(17)",
      "blank": 16
     },
     "ial!\n\n",
     "+++ 90.+2 Es ist vorbei. 1:1, ein faires Spiel. Keine Mannschaft hat den Sieg verdient.\n",
     "Allez!! Scha",
     {
      "num": "(18)",
      "blank": 17
     },
     ", Frankreich hatte heu",
     {
      "num": "(19)",
      "blank": 18
     },
     " kein Gl",
     {
      "num": "(20)",
      "blank": 19
     },
     ", aber so gute Chancen!\n",
     "Fan04: Ke",
     {
      "num": "(21)",
      "blank": 20
     },
     " Sieg, w",
     {
      "num": "(22)",
      "blank": 21
     },
     " Sané ni",
     {
      "num": "(23)",
      "blank": 22
     },
     " bis zum Schluss gesp",
     {
      "num": "(24)",
      "blank": 23
     },
     " hat."
    ],
    "items": [
     {
      "ans": "te",
      "alt": [
       "Heute"
      ]
     },
     {
      "ans": "eich",
      "alt": [
       "Frankreich"
      ]
     },
     {
      "ans": "ch",
      "alt": [
       "Noch"
      ]
     },
     {
      "ans": "nd",
      "alt": [
       "sind"
      ]
     },
     {
      "ans": "it",
      "alt": [
       "Zeit"
      ]
     },
     {
      "ans": "st",
      "alt": [
       "ist"
      ]
     },
     {
      "ans": "hn",
      "alt": [
       "Wahnsinn"
      ]
     },
     {
      "ans": "ßt",
      "alt": [
       "sst",
       "schießt"
      ]
     },
     {
      "ans": "or",
      "alt": [
       "Tor"
      ]
     },
     {
      "ans": "cher",
      "alt": [
       "sicher"
      ]
     },
     {
      "ans": "ler",
      "alt": [
       "Fehler"
      ]
     },
     {
      "ans": "ner",
      "alt": [
       "Trainer"
      ]
     },
     {
      "ans": "r",
      "alt": [
       "war"
      ]
     },
     {
      "ans": "st",
      "alt": [
       "ist"
      ]
     },
     {
      "ans": "sser",
      "alt": [
       "besser"
      ]
     },
     {
      "ans": "infa",
      "alt": [
       "Einfach"
      ]
     },
     {
      "ans": "gen",
      "alt": [
       "genial"
      ]
     },
     {
      "ans": "de",
      "alt": [
       "Schade"
      ]
     },
     {
      "ans": "te",
      "alt": [
       "heute"
      ]
     },
     {
      "ans": "ück",
      "alt": [
       "Glück"
      ]
     },
     {
      "ans": "in",
      "alt": [
       "Kein"
      ]
     },
     {
      "ans": "eil",
      "alt": [
       "weil"
      ]
     },
     {
      "ans": "cht",
      "alt": [
       "nicht"
      ]
     },
     {
      "ans": "ielt",
      "alt": [
       "gespielt"
      ]
     }
    ],
    "solutionText": "ÜB 4 (Offizielle Lösung):\n• Allez!! Heute gewinnt Frankreich!\n• Simball: Noch sind 78 Minuten Zeit.\n• Allez!! Oh, wie ist das schön. Wahnsinn!\n• SaSo: Der schießt heute bestimmt ein Tor! Ganz sicher!\n• Fan04: Fehler vom Trainer! Sané war gut, ist viel besser als Brandt.\n• Camacho: Einfach genial!\n• Allez!! Schade, Frankreich hatte heute kein Glück, …\n• Fan04: Kein Sieg, weil Sané nicht bis zum Schluss gespielt hat."
   },
   {
    "id": "ub_5a",
    "source": "ÜB",
    "badge": "ÜB 5a",
    "title": "Sportfans: Sätze mit „deshalb“ und „trotzdem“ zuordnen",
    "images": [
     {
      "src": "assets/kap9/ub_5a_mtb.webp",
      "caption": "Mountainbiken in den Bergen",
      "size": "sm"
     },
     {
      "src": "assets/kap9/ub_5a_volleyball.webp",
      "caption": "Volleyball im Team",
      "size": "sm"
     }
    ],
    "grammarId": "g_deshalb_trotzdem",
    "instruction": "Sportfans. Was passt? Ordnen Sie zu.",
    "type": "book-two-col",
    "options": [
     "A",
     "B",
     "C",
     "D"
    ],
    "items": [
     {
      "q": "1. Wir sind Berg-Fans, ...",
      "ans": "C"
     },
     {
      "q": "2. Gestern war es sehr kalt, ...",
      "ans": "A"
     },
     {
      "q": "3. Ich mache am liebsten im Team Sport, ...",
      "ans": "D"
     },
     {
      "q": "4. Wir haben viel trainiert, ...",
      "ans": "B"
     }
    ],
    "rightCol": [
     {
      "k": "A",
      "txt": "trotzdem haben wir eine Tour gemacht."
     },
     {
      "k": "B",
      "txt": "trotzdem haben wir verloren."
     },
     {
      "k": "C",
      "txt": "deshalb fahren wir oft Mountainbike."
     },
     {
      "k": "D",
      "txt": "deshalb bin ich im Volleyball-Verein."
     }
    ],
    "solutionText": "ÜB 5a: 1 C · 2 A · 3 D · 4 B"
   },
   {
    "id": "ub_5b",
    "source": "ÜB",
    "badge": "ÜB 5b",
    "title": "deshalb oder trotzdem ergänzen",
    "grammarId": "g_deshalb_trotzdem",
    "exampleLine": "1. Viele Leute sind gern in der Natur, deshalb machen sie draußen Sport.",
    "instruction": "Ergänzen Sie „deshalb“ oder „trotzdem“.",
    "type": "book-inline-choice",
    "dialogueLines": [
     {
      "sp": "2.",
      "parts": [
       "Manche Sportarten sind ziemlich teuer, ",
       {
        "pick": 0,
        "opts": [
         "deshalb",
         "trotzdem"
        ]
       },
       " sind sie sehr beliebt."
      ]
     },
     {
      "sp": "3.",
      "parts": [
       "Ich sollte mich mehr bewegen, ",
       {
        "pick": 1,
        "opts": [
         "deshalb",
         "trotzdem"
        ]
       },
       " gehe ich nicht oft zum Sport."
      ]
     },
     {
      "sp": "4.",
      "parts": [
       "Viele Leute sind sehr bequem, ",
       {
        "pick": 2,
        "opts": [
         "deshalb",
         "trotzdem"
        ]
       },
       " sehen sie Sport lieber im Fernsehen an."
      ]
     },
     {
      "sp": "5.",
      "parts": [
       "Joggen kann man überall, ",
       {
        "pick": 3,
        "opts": [
         "deshalb",
         "trotzdem"
        ]
       },
       " machen das viele Leute."
      ]
     }
    ],
    "items": [
     {
      "ans": "trotzdem"
     },
     {
      "ans": "trotzdem"
     },
     {
      "ans": "deshalb"
     },
     {
      "ans": "deshalb"
     }
    ],
    "solutionText": "ÜB 5b: 2. trotzdem · 3. trotzdem · 4. deshalb · 5. deshalb"
   },
   {
    "id": "ub_5c",
    "source": "ÜB",
    "badge": "ÜB 5c",
    "title": "Sätze mit „deshalb“ oder „trotzdem“ fortsetzen",
    "grammarId": "g_deshalb_trotzdem",
    "exampleLine": "1. Clemens ist im Winter gern in der Natur, deshalb geht er gern langlaufen. (er / gern / langlaufen gehen / .)",
    "instruction": "Setzen Sie die Sätze fort. Verwenden Sie „deshalb“ oder „trotzdem“.",
    "type": "cloze",
    "items": [
     {
      "pre": "2. Ich habe Angst vor dem Tauchen, (ich / es / ausprobieren / möchten)",
      "ans": "trotzdem möchte ich es ausprobieren"
     },
     {
      "pre": "3. Viele Leute haben Stress im Beruf, (sie / Yoga / machen)",
      "ans": "deshalb machen sie Yoga"
     },
     {
      "pre": "4. Eva ist schon oft vom Pferd gefallen, (sie / Reiten / toll / finden)",
      "ans": "trotzdem findet sie Reiten toll"
     },
     {
      "pre": "5. Ines hat fünf Tanzkurse gemacht, (sie / sehr gut / tanzen / können)",
      "ans": "deshalb kann sie sehr gut tanzen"
     }
    ],
    "solutionText": "ÜB 5c:\n2. trotzdem möchte ich es ausprobieren.\n3. deshalb machen sie Yoga.\n4. trotzdem findet sie Reiten toll.\n5. deshalb kann sie sehr gut tanzen."
   },
   {
    "id": "ub_5d",
    "source": "ÜB",
    "badge": "ÜB 5d",
    "title": "Welche Fortsetzung passt? (deshalb / weil / denn / trotzdem / aber)",
    "grammarId": "g_deshalb_trotzdem",
    "instruction": "Welche Fortsetzung passt? Kreuzen Sie an.",
    "type": "choice",
    "items": [
     {
      "q": "1. Dennis Schröder hat viele Fans,",
      "opts": [
       "a) weil er ein guter Basketballspieler ist.",
       "b) deshalb ist er ein guter Basketballspieler."
      ],
      "ans": "a) weil er ein guter Basketballspieler ist."
     },
     {
      "q": "2. Alain sieht alle Spiele von seiner Mannschaft an,",
      "opts": [
       "a) trotzdem gewinnt die Mannschaft nicht oft.",
       "b) aber leider gewinnt die Mannschaft nicht oft."
      ],
      "ans": "b) aber leider gewinnt die Mannschaft nicht oft."
     },
     {
      "q": "3. Alexander Zverev ist ein berühmter Tennisspieler,",
      "opts": [
       "a) weil er schon viele Titel gewonnen hat.",
       "b) trotzdem hat er schon viele Titel gewonnen."
      ],
      "ans": "a) weil er schon viele Titel gewonnen hat."
     },
     {
      "q": "4. Gesa Felicitas Krause ist bekannt,",
      "opts": [
       "a) denn sie läuft die 3000 Meter sehr schnell.",
       "b) deshalb läuft sie die 3000 Meter sehr schnell."
      ],
      "ans": "a) denn sie läuft die 3000 Meter sehr schnell."
     },
     {
      "q": "5. Malaika Mihambo hat schon eine Medaille im Weitsprung gewonnen,",
      "opts": [
       "a) trotzdem trainiert sie jeden Tag.",
       "b) deshalb trainiert sie jeden Tag."
      ],
      "ans": "a) trotzdem trainiert sie jeden Tag."
     }
    ],
    "solutionText": "ÜB 5d: 1a · 2b · 3a · 4a · 5a"
   },
   {
    "id": "ub_6",
    "source": "ÜB",
    "badge": "ÜB 6",
    "title": "Zeitungstext: Was macht eigentlich …?",
    "images": [
     {
      "src": "assets/kap9/ub_6_mertesacker.webp",
      "caption": "Per Mertesacker",
      "size": "sm"
     },
     {
      "src": "assets/kap9/ub_6_kaltenbrunner.webp",
      "caption": "Gerlinde Kaltenbrunner",
      "size": "sm"
     },
     {
      "src": "assets/kap9/ub_6_wasmeier.webp",
      "caption": "Markus Wasmeier",
      "size": "sm"
     }
    ],
    "stimulusHtml": "<div class=\"note-box\" style=\"margin-bottom:10px;line-height:1.55;\">\n        <strong>Per Mertesacker</strong> hat nach seiner aktiven Karriere als Fußballprofi eine Stiftung gegründet. Mit der <em>Per Mertesacker Stiftung</em> bietet er Kindern und Jugendlichen in Hannover Hilfe an. Die Stiftung begleitet Jugendliche nicht nur kurzfristig. Sie können zehn Jahre lang am Projekt teilnehmen. Ziel ist, dass die Kinder durch Fußball fit und gesund bleiben und gemeinsam in Teams zusammenspielen. Außerdem bietet die Stiftung Sprachkurse an und unterstützt Kinder und Jugendliche bei Lernproblemen in der Schule oder beim Einstieg ins Berufsleben.<br><br>\n        Die Österreicherin <strong>Gerlinde Kaltenbrunner</strong> klettert auf die höchsten Berge der Welt. Sie war auf allen über 8.000 Meter hohen Bergen, insgesamt 14. Es gibt mehrere Dokumentarfilme über ihre Touren. Was macht die Profi-Bergsteigerin heute? Sie schreibt Bücher, hält Vorträge über ihre Reisen und gibt Seminare. Das Thema der Seminare ist „Gesund leben und Yoga“. Außerdem hilft sie in Nepal beim Bau von Schulen und Krankenhäusern. Und wenn sie Zeit hat, geht sie in die Berge.<br><br>\n        <strong>Markus Wasmeier</strong> war einer der besten Skirennläufer Deutschlands. Er lebt in Bayern und hat am Schliersee 2007 ein Museum mit alten Häusern aus Bayern eröffnet. Auf etwa 60.000 Quadratmetern stehen zehn alte Bauernhäuser. Man kann in die Häuser gehen und alles genau ansehen. So lernt man, wie die Menschen früher gelebt und gearbeitet haben. Oft sind auch Handwerker im Museum. Sie zeigen, wie man früher zum Beispiel Töpfe oder Teller gemacht hat.\n      </div>",
    "instruction": "Lesen Sie den Text. Welche Aussage ist richtig? Kreuzen Sie an.",
    "type": "choice",
    "items": [
     {
      "q": "1. Die Per Mertesacker Stiftung …",
      "opts": [
       "a) bildet Kinder und Jugendliche zu Profispielern aus.",
       "b) will Kindern und Jugendlichen mit Sport und Bildung helfen.",
       "c) betreut Jugendliche für kurze Zeit."
      ],
      "ans": "b) will Kindern und Jugendlichen mit Sport und Bildung helfen."
     },
     {
      "q": "2. Gerlinde Kaltenbrunner …",
      "opts": [
       "a) ist Bergsteigerin und macht Filme.",
       "b) gibt Seminare für Bergsteiger.",
       "c) hilft Menschen in Nepal."
      ],
      "ans": "c) hilft Menschen in Nepal."
     },
     {
      "q": "3. Im Markus Wasmeier Museum …",
      "opts": [
       "a) sieht man moderne Häuser aus Bayern.",
       "b) kann man die Häuser besichtigen.",
       "c) müssen Handwerker viel reparieren."
      ],
      "ans": "b) kann man die Häuser besichtigen."
     },
     {
      "q": "4. Dieser Text informiert über …",
      "opts": [
       "a) verschiedene Sportarten.",
       "b) das Leben und die Arbeit von bekannten Sportlern und Sportlerinnen.",
       "c) Chancen durch den Sport."
      ],
      "ans": "b) das Leben und die Arbeit von bekannten Sportlern und Sportlerinnen."
     }
    ],
    "solutionText": "ÜB 6: 1b · 2c · 3b · 4b"
   },
   {
    "id": "ub_7a_7b",
    "source": "ÜB",
    "badge": "ÜB 7a–b · 🎧 2.14",
    "title": "Aussprache: r oder l hören, ergänzen & laut sprechen",
    "audioId": "ub_2_14",
    "grammarId": "g_aussprache_rl",
    "instruction": "7a: Hören Sie und ergänzen Sie r oder l. 7b: Sprechen Sie die Wörter laut.",
    "type": "book-pair-2col",
    "items": [
     {
      "pre": "1. _and →",
      "ans": "Land"
     },
     {
      "pre": "2. _adtour →",
      "ans": "Radtour"
     },
     {
      "pre": "3. _eben →",
      "ans": "leben",
      "alt": [
       "Leben"
      ]
     },
     {
      "pre": "4. _ernen →",
      "ans": "lernen"
     },
     {
      "pre": "5. _eise →",
      "ans": "Reise"
     },
     {
      "pre": "6. gefa__en →",
      "ans": "gefallen"
     },
     {
      "pre": "7. a__e →",
      "ans": "alle"
     },
     {
      "pre": "8. Padde_ →",
      "ans": "Paddel"
     },
     {
      "pre": "9. _ang_aufen →",
      "ans": "langlaufen"
     },
     {
      "pre": "10. be_ühmt →",
      "ans": "berühmt"
     },
     {
      "pre": "11. spie_en →",
      "ans": "spielen"
     },
     {
      "pre": "12. Be_uf →",
      "ans": "Beruf"
     }
    ],
    "solutionText": "ÜB 7a–b: 1. Land · 2. Radtour · 3. leben · 4. lernen · 5. Reise · 6. gefallen · 7. alle · 8. Paddel · 9. langlaufen · 10. berühmt · 11. spielen · 12. Beruf"
   }
  ]
 },
 {
  "id": "mod3",
  "short": "3. Verabredung & Dativ/Akkusativ",
  "title": "Modul 3 · Auf zum Sport!: Sich verabreden & Verben mit Dativ und Akkusativ (KB S. 30–31 · ÜB S. 107–109)",
  "sub": "Vorschläge machen, zustimmen/ablehnen & Wortstellung bei Verben mit Dativ und Akkusativ",
  "tasks": [
   {
    "id": "kb_8a",
    "source": "KB",
    "badge": "KB 8a · 🎧 2.26",
    "title": "Amelie und Selina: Was passt zu wem?",
    "audioId": "kb_2_26",
    "images": [
     {
      "src": "assets/kap9/kb_8a_amelie.webp",
      "caption": "Amelie",
      "size": "sm"
     },
     {
      "src": "assets/kap9/kb_8a_selina.webp",
      "caption": "Selina",
      "size": "sm"
     }
    ],
    "instruction": "Hören Sie das Gespräch. Was passt zu wem? Kreuzen Sie an.",
    "type": "book-matrix",
    "rowQuestions": true,
    "colLabels": [
     "Amelie",
     "Selina"
    ],
    "rows": [
     {
      "label": "1. ... macht viel Sport.",
      "ans": "Amelie"
     },
     {
      "label": "2. ... musste letzte Woche viel arbeiten.",
      "ans": "Selina"
     },
     {
      "label": "3. ... will seit einem Jahr Sport machen.",
      "ans": "Selina"
     },
     {
      "label": "4. ... will mit ihrer Cousine zusammen Sport machen.",
      "ans": "Amelie"
     },
     {
      "label": "5. ... weiß nicht, ob sie genug Kondition hat.",
      "ans": "Selina"
     }
    ],
    "solutionText": "KB 8a: Amelie: 1, 4 · Selina: 2, 3, 5"
   },
   {
    "id": "kb_8b",
    "source": "KB",
    "badge": "KB 8b · 🎧 2.27",
    "title": "Ende vom Gespräch: Fotos A–C den Fragen zuordnen",
    "audioId": "kb_2_27",
    "images": [
     {
      "src": "assets/kap9/kb_8b_A.webp",
      "caption": "A · Kino",
      "size": "sm"
     },
     {
      "src": "assets/kap9/kb_8b_B.webp",
      "caption": "B · Hochseilgarten",
      "size": "sm"
     },
     {
      "src": "assets/kap9/kb_8b_C.webp",
      "caption": "C · Park",
      "size": "sm"
     }
    ],
    "instruction": "Hören Sie das Ende vom Gespräch. Welche Fotos passen zu welcher Frage? Notieren Sie die Buchstaben und antworten Sie auf die Fragen.",
    "type": "book-two-col",
    "options": [
     "B",
     "C + A",
     "B + A"
    ],
    "items": [
     {
      "q": "1. Wohin will Amelie mit Selina gehen?",
      "ans": "B"
     },
     {
      "q": "2. Was schlägt Selina vor?",
      "ans": "C + A"
     },
     {
      "q": "3. Wofür entscheiden sich Amelie und Selina?",
      "ans": "B + A"
     }
    ],
    "rightCol": [
     {
      "k": "B",
      "txt": "Amelie will in den Hochseilgarten gehen."
     },
     {
      "k": "C + A",
      "txt": "Selina schlägt vor, im Park spazieren zu gehen und dann ins Kino zu gehen."
     },
     {
      "k": "B + A",
      "txt": "Sie gehen am Sonntag in den Hochseilgarten und danach ins Kino."
     }
    ],
    "solutionText": "KB 8b: 1 B (Hochseilgarten) · 2 C + A (Park + Kino) · 3 B + A (Hochseilgarten + Kino)"
   },
   {
    "id": "kb_9a",
    "source": "KB",
    "badge": "KB 9a · R9",
    "title": "Sich verabreden: Zustimmen oder ablehnen?",
    "redemittelId": "r_verabreden",
    "stimulusHtml": "<div class=\"note-box\" style=\"margin-bottom:10px;\"><strong>Vorschläge machen:</strong> Darf ich etwas vorschlagen? · Wir können … · Ich habe da einen Vorschlag / eine Idee: Wir … · Was denkst du, sollen wir …? · Wir könnten …</div>",
    "instruction": "Sich verabreden. Was bedeuten die Reaktionen? Wählen Sie ☺ für „zustimmen“ und ☹ für „ablehnen“. Den Redemittel-Clip 4 finden Sie bei den Medien.",
    "type": "book-matrix",
    "rowQuestions": true,
    "colLabels": [
     "☺ zustimmen",
     "☹ ablehnen"
    ],
    "rows": [
     {
      "label": "Tut mir leid, ich habe keine Lust/Zeit.",
      "ans": "☹ ablehnen"
     },
     {
      "label": "Okay, das machen wir. / Einverstanden.",
      "ans": "☺ zustimmen"
     },
     {
      "label": "Leider geht es am … nicht. / Am … kann ich leider nicht.",
      "ans": "☹ ablehnen"
     },
     {
      "label": "Wollen wir nicht lieber …?",
      "ans": "☹ ablehnen"
     },
     {
      "label": "Super, das ist eine (sehr) gute Idee.",
      "ans": "☺ zustimmen"
     },
     {
      "label": "Ja, das passt mir gut. / Ja, da kann ich.",
      "ans": "☺ zustimmen"
     }
    ],
    "solutionText": "KB 9a:\n• zustimmen (☺): Okay, das machen wir. / Einverstanden. · Super, das ist eine (sehr) gute Idee. · Ja, das passt mir gut. / Ja, da kann ich.\n• ablehnen (☹): Tut mir leid, ich habe keine Lust/Zeit. · Leider geht es am … nicht. / Am … kann ich leider nicht. · Wollen wir nicht lieber …?"
   },
   {
    "id": "kb_9b",
    "source": "KB",
    "badge": "KB 9b",
    "title": "Pläne für das Wochenende: Dialog A und B schreiben",
    "redemittelId": "r_verabreden",
    "stimulusHtml": "<div class=\"two-col-ref\" style=\"margin-bottom:10px;\">\n        <div><strong>Rolle A:</strong> Sie haben neulich den Führerschein gemacht und möchten am Wochenende mit Freunden einen Ausflug mit dem Auto machen. Sie haben keine Lust auf Sport.</div>\n        <div><strong>Rolle B:</strong> Sie möchten sich am Wochenende bewegen und mit Freunden eine Fahrradtour machen oder wandern. Am Samstag müssen Sie arbeiten.</div>\n      </div>",
    "instruction": "Pläne für das Wochenende. Wählen Sie Rolle A oder B, markieren Sie in 9a passende Redemittel und spielen Sie das Gespräch. Allein: Schreiben Sie das Gespräch.",
    "type": "writing",
    "promptText": "A: Hey, hast du am Samstag Zeit? Ich habe da eine Idee: Wir ...\nB: Am Samstag kann ich leider nicht, da ... Wollen wir nicht lieber am Sonntag ...",
    "solutionText": "KB 9b Beispieldialog:\nA: Hey, ich habe da einen Vorschlag: Wir können am Samstag einen Ausflug mit dem Auto machen!\nB: Tut mir leid, am Samstag kann ich leider nicht, da muss ich arbeiten. Wollen wir nicht lieber am Sonntag eine Fahrradtour machen oder wandern?\nA: Auf Sport habe ich eigentlich keine Lust. Aber wir könnten am Sonntag mit dem Auto in die Berge fahren und dort ein bisschen spazieren gehen!\nB: Super, das ist eine gute Idee. Einverstanden!"
   },
   {
    "id": "kb_10a",
    "source": "KB",
    "badge": "KB 10a",
    "title": "Selinas Fragen & Amelies Nachrichten lesen",
    "stimulusHtml": "<div class=\"bk-dlg-cols\" style=\"margin-bottom:10px;\">\n        <div class=\"bk-dlg-col\">\n          <div class=\"bk-dlg-col-head\">Selina an Amelie</div>\n          <div>Ich hab’ noch so viele Fragen …<br>1. Wann fahren wir morgen los?<br>2. Was soll ich anziehen?<br>3. Kannst du mir einen Helm geben?<br>4. Und erklärst du mir dann die Regeln? Zeigst du mir Tricks?<br>5. Können wir dort etwas zu Essen kaufen?<br>6. Schickst du mir noch Infos? Ich bin ganz aufgeregt …</div>\n        </div>\n        <div class=\"bk-dlg-col\">\n          <div class=\"bk-dlg-col-head\">Amelie an Selina</div>\n          <div>Ich hole dich morgen um 8:30 Uhr ab. Die anderen Infos findest du hier:<br><em>Ihr seid neu im Hochseilgarten? So geht’s:<br>• Wir erklären den Gästen alle Regeln.<br>• Kein Klettern ohne Helm! Wir leihen euch Helme. Klettergurte haben wir natürlich auch.<br>• Wir empfehlen allen Kletterern lange Hosen – aber bequem müssen sie sein.<br>• Wollt ihr noch mehr wissen? Wir schicken euch gerne weitere Informationen!</em><br>Bis morgen! Ich schenke dir meine alten Sportschuhe, die brauche ich nicht mehr.</div>\n        </div>\n      </div>",
    "instruction": "Selina hat viele Fragen. Lesen Sie die Nachrichten. Auf welche Frage gibt Amelie keine Antwort?",
    "type": "choice",
    "items": [
     {
      "q": "Auf welche Frage antwortet Amelie nicht?",
      "opts": [
       "Frage 1 (Wann fahren wir morgen los?)",
       "Frage 2 (Was soll ich anziehen?)",
       "Frage 3 (Kannst du mir einen Helm geben?)",
       "Frage 4 (Erklärst du mir Regeln & zeigst Tricks?)",
       "Frage 5 (Können wir dort etwas zu Essen kaufen?)",
       "Frage 6 (Schickst du mir noch Infos?)"
      ],
      "ans": "Frage 5 (Können wir dort etwas zu Essen kaufen?)"
     }
    ],
    "solutionText": "KB 10a: Amelie beantwortet nicht, ob man dort etwas zu essen kaufen kann (Frage 5)."
   },
   {
    "id": "kb_10b",
    "source": "KB",
    "badge": "KB 10b",
    "title": "Grammatik entdecken: Verben mit Dativ und Akkusativ",
    "grammarId": "g_dativ_akkusativ",
    "instruction": "Lesen Sie noch einmal die Informationen auf der Homepage und ergänzen Sie die Regel. Wo steht der Dativ?",
    "type": "book-flow",
    "flowParts": [
     "Wir erklären ",
     {
      "num": "(Dativ: Wem?)",
      "blank": 0
     },
     " alle Regeln.\n",
     "Wir leihen ",
     {
      "num": "(Dativ: Wem?)",
      "blank": 1
     },
     " ",
     {
      "num": "(Akkusativ: Was?)",
      "blank": 2
     },
     ".\n\n",
     "Regel: Bei zwei Nomen (oder Dativ-Pronomen + Akkusativ-Nomen) steht der ",
     {
      "num": "(4)",
      "blank": 3
     },
     " vor dem ",
     {
      "num": "(5)",
      "blank": 4
     },
     "."
    ],
    "items": [
     {
      "ans": "den Gästen"
     },
     {
      "ans": "euch"
     },
     {
      "ans": "Helme"
     },
     {
      "ans": "Dativ"
     },
     {
      "ans": "Akkusativ"
     }
    ],
    "solutionText": "KB 10b: Wir erklären den Gästen alle Regeln. · Wir leihen euch Helme. · Regel: Dativ (Person) steht vor Akkusativ (Sache)."
   },
   {
    "id": "kb_10c",
    "source": "KB",
    "badge": "KB 10c",
    "title": "Verben mit Dativ und Akkusativ in 10a finden",
    "grammarId": "g_dativ_akkusativ",
    "instruction": "Welche Verben stehen mit Dativ und Akkusativ? Notieren Sie Verben aus den Nachrichten in 10a.",
    "type": "book-pair-2col",
    "wordBank": [
     "geben",
     "erklären",
     "zeigen",
     "kaufen",
     "schicken",
     "leihen",
     "empfehlen",
     "schenken"
    ],
    "items": [
     {
      "pre": "1.",
      "ans": "geben"
     },
     {
      "pre": "2.",
      "ans": "erklären"
     },
     {
      "pre": "3.",
      "ans": "zeigen"
     },
     {
      "pre": "4.",
      "ans": "kaufen"
     },
     {
      "pre": "5.",
      "ans": "schicken"
     },
     {
      "pre": "6.",
      "ans": "leihen"
     },
     {
      "pre": "7.",
      "ans": "empfehlen"
     },
     {
      "pre": "8.",
      "ans": "schenken"
     }
    ],
    "solutionText": "KB 10c: geben, erklären, zeigen, kaufen, schicken, leihen, empfehlen, schenken"
   },
   {
    "id": "kb_10d",
    "source": "KB",
    "badge": "KB 10d",
    "title": "Sätze mit Dativ und Akkusativ schreiben",
    "grammarId": "g_dativ_akkusativ",
    "instruction": "Schreiben Sie die Sätze.",
    "type": "cloze",
    "items": [
     {
      "pre": "1. Amelie / schicken / Selina / Informationen / und / Sportschuhe / ihr / schenken →",
      "ans": "Amelie schickt Selina Informationen und schenkt ihr Sportschuhe."
     },
     {
      "pre": "2. Das Team / euch / zeigen / den Park / und / erklären / die Regeln / euch →",
      "ans": "Das Team zeigt euch den Park und erklärt euch die Regeln."
     },
     {
      "pre": "3. Die Trainer / den Kletterern / bequeme Hosen / empfehlen / und / viele Tipps / ihnen / geben →",
      "ans": "Die Trainer empfehlen den Kletterern bequeme Hosen und geben ihnen viele Tipps."
     }
    ],
    "solutionText": "KB 10d:\n1. Amelie schickt Selina Informationen und schenkt ihr Sportschuhe.\n2. Das Team zeigt euch den Park und erklärt euch die Regeln.\n3. Die Trainer empfehlen den Kletterern bequeme Hosen und geben ihnen viele Tipps."
   },
   {
    "id": "kb_11a",
    "source": "KB",
    "badge": "KB 11a",
    "title": "Grammatik entdecken: Akkusativ als Pronomen",
    "grammarId": "g_dativ_akkusativ",
    "stimulusHtml": "<div class=\"note-box\" style=\"margin-bottom:10px;\">\n        ○ Schickst du mir die Fotos? — ● Ja, ich schicke <strong>sie</strong> <em>dir</em> gleich.<br>\n        ○ Gibst du mir auch die Flasche zurück? — ● Klar, ich gebe <strong>sie</strong> <em>dir</em> übermorgen.\n      </div>",
    "instruction": "Nach dem Ausflug. Lesen Sie die Dialoge und markieren Sie Akkusativ und Dativ. Ergänzen Sie dann „Pronomen“, „Dativ“ und „vor“ in der Regel.",
    "type": "book-flow",
    "flowParts": [
     "Normalerweise: ",
     {
      "num": "(1)",
      "blank": 0
     },
     " vor Akkusativ.\n",
     "! Wenn der Akkusativ ein ",
     {
      "num": "(2)",
      "blank": 1
     },
     " ist → Akkusativ ",
     {
      "num": "(3)",
      "blank": 2
     },
     " Dativ!"
    ],
    "items": [
     {
      "ans": "Dativ"
     },
     {
      "ans": "Pronomen"
     },
     {
      "ans": "vor"
     }
    ],
    "solutionText": "KB 11a: Dativ vor Akkusativ · Akkusativ = Pronomen → Akkusativ vor Dativ"
   },
   {
    "id": "kb_11b",
    "source": "KB",
    "badge": "KB 11b",
    "title": "Fragen mit Pronomen beantworten (Ballspiel)",
    "images": [
     {
      "src": "assets/kap9/kb_11b_ball.webp",
      "caption": "KB 11b · Leihst du mir den Stift? — Ja, ich leihe ihn dir.",
      "size": "sm"
     }
    ],
    "grammarId": "g_dativ_akkusativ",
    "exampleLine": "1. Leihst du mir den Stift? → Ja, ich leihe ihn dir.",
    "instruction": "Spielen Sie in Gruppen: A wirft einen Ball und stellt eine Frage. B antwortet, wirft den Ball zu C usw. Allein: Schreiben Sie die Antworten.",
    "type": "cloze",
    "items": [
     {
      "pre": "2. Erklärst du mir die Hausaufgaben? → Ja, ich",
      "ans": "erkläre sie dir",
      "alt": [
       "erkläre sie dir.",
       "erkläre sie dir gerne."
      ]
     },
     {
      "pre": "3. Schickst du mir die Nachricht? → Ja, ich",
      "ans": "schicke sie dir",
      "alt": [
       "schicke sie dir.",
       "schicke sie dir gleich."
      ]
     },
     {
      "pre": "4. Gibst du mir das Buch? → Ja, ich",
      "ans": "gebe es dir",
      "alt": [
       "gebe es dir.",
       "gebe es dir gleich."
      ]
     },
     {
      "pre": "5. Schenkst du mir das Blatt? → Ja, ich",
      "ans": "schenke es dir",
      "alt": [
       "schenke es dir."
      ]
     },
     {
      "pre": "6. Zeigst du mir die Fotos? → Ja, ich",
      "ans": "zeige sie dir",
      "alt": [
       "zeige sie dir.",
       "zeige sie dir gleich."
      ]
     }
    ],
    "solutionText": "KB 11b:\n2. Ja, ich erkläre sie dir.\n3. Ja, ich schicke sie dir.\n4. Ja, ich gebe es dir.\n5. Ja, ich schenke es dir.\n6. Ja, ich zeige sie dir."
   },
   {
    "id": "ub_8a",
    "source": "ÜB",
    "badge": "ÜB 8a",
    "title": "Chat zwischen Amelie und Selina ordnen",
    "instruction": "Ordnen Sie die Nachrichten von Amelie und Selina in die richtige Reihenfolge.",
    "type": "book-horizontal",
    "options": [
     "1",
     "2",
     "3",
     "4",
     "5"
    ],
    "items": [
     {
      "label": "A · Ja, da kann ich auch. Wir könnten ins Fitness-Studio gehen. Was hältst du davon?",
      "ans": "3"
     },
     {
      "label": "B · Hey Selina, am Freitag kann ich leider nicht. Geht auch Donnerstag?",
      "ans": "2"
     },
     {
      "label": "C · Hallo Amelie, wie geht’s? Treffen wir uns am Freitag? LG Selina",
      "ans": "1"
     },
     {
      "label": "D · Gute Idee, das machen wir! Bis Donnerstag!",
      "ans": "5"
     },
     {
      "label": "E · Wollen wir nicht lieber schwimmen gehen? Das Wetter ist so schön!",
      "ans": "4"
     }
    ],
    "solutionText": "ÜB 8a: 1 C · 2 B · 3 A · 4 E · 5 D"
   },
   {
    "id": "ub_8b",
    "source": "ÜB",
    "badge": "ÜB 8b · 🎧 2.15",
    "title": "Telefongespräch: Amelie und Selina (richtig / falsch)",
    "audioId": "ub_2_15",
    "instruction": "Hören Sie das Gespräch. Sind die Sätze richtig oder falsch? Kreuzen Sie an.",
    "type": "tf",
    "items": [
     {
      "q": "1. Selina muss am Donnerstag arbeiten.",
      "ans": "richtig"
     },
     {
      "q": "2. Amelie hat am Samstagvormittag Zeit.",
      "ans": "falsch"
     },
     {
      "q": "3. Amelie und Selina gehen am Samstag ins Fitness-Studio.",
      "ans": "richtig"
     },
     {
      "q": "4. Selina holt Amelie um zwei Uhr ab.",
      "ans": "falsch"
     },
     {
      "q": "5. Sie fahren mit der Straßenbahn.",
      "ans": "falsch"
     }
    ],
    "solutionText": "ÜB 8b: 1 richtig · 2 falsch (sie ist bei ihren Eltern) · 3 richtig · 4 falsch (lieber um drei) · 5 falsch (sie gehen zu Fuß)"
   },
   {
    "id": "ub_9a",
    "source": "ÜB",
    "badge": "ÜB 9a",
    "title": "Vorschläge: Satzteile zuordnen",
    "sideImg": {
     "src": "assets/kap9/ub_9a_telefon.webp",
     "caption": "ÜB 9a · Sich telefonisch verabreden"
    },
    "redemittelId": "r_verabreden",
    "instruction": "Vorschläge. Was gehört zusammen? Ordnen Sie zu.",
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
      "q": "1. Darf ich etwas ...",
      "ans": "B"
     },
     {
      "q": "2. Ich habe da ...",
      "ans": "D"
     },
     {
      "q": "3. Am Samstag kann ...",
      "ans": "E"
     },
     {
      "q": "4. Das passt ...",
      "ans": "F"
     },
     {
      "q": "5. Leider geht es ...",
      "ans": "C"
     },
     {
      "q": "6. Wir könnten am Wochenende ...",
      "ans": "A"
     }
    ],
    "rightCol": [
     {
      "k": "A",
      "txt": "einen Ausflug machen."
     },
     {
      "k": "B",
      "txt": "vorschlagen?"
     },
     {
      "k": "C",
      "txt": "am Samstag nicht."
     },
     {
      "k": "D",
      "txt": "eine Idee: …"
     },
     {
      "k": "E",
      "txt": "ich leider nicht."
     },
     {
      "k": "F",
      "txt": "mir sehr gut."
     }
    ],
    "solutionText": "ÜB 9a: 1 B · 2 D · 3 E · 4 F · 5 C · 6 A"
   },
   {
    "id": "ub_9b_9c",
    "source": "ÜB",
    "badge": "ÜB 9b–c · 🎧 2.16",
    "title": "Gespräch ergänzen und mündlich reagieren",
    "audioId": "ub_2_16",
    "redemittelId": "r_verabreden",
    "wordBank": [
     "Wollen wir nicht lieber eine Radtour machen?",
     "Leider geht es am Dienstag nicht.",
     "Ja, da kann ich.",
     "Super, das ist eine gute Idee."
    ],
    "instruction": "9b: Ergänzen Sie das Gespräch. 9c: Hören Sie das Gespräch und reagieren Sie laut in den Pausen.",
    "type": "cloze",
    "items": [
     {
      "pre": "1. ○ Sollen wir zusammen joggen gehen? — ● Ich weiß nicht.",
      "ans": "Wollen wir nicht lieber eine Radtour machen?"
     },
     {
      "pre": "2. ○ Ja, das ist auch gut. Hast du am Dienstag Zeit? — ●",
      "ans": "Leider geht es am Dienstag nicht."
     },
     {
      "pre": "3. ○ Schade, kannst du am Mittwoch? — ●",
      "ans": "Ja, da kann ich."
     },
     {
      "pre": "4. ○ Wir können zum See fahren und dort ein Picknick machen. — ●",
      "ans": "Super, das ist eine gute Idee."
     }
    ],
    "solutionText": "ÜB 9b–c:\n1. Wollen wir nicht lieber eine Radtour machen?\n2. Leider geht es am Dienstag nicht.\n3. Ja, da kann ich.\n4. Super, das ist eine gute Idee."
   },
   {
    "id": "ub_9d",
    "source": "ÜB",
    "badge": "ÜB 9d",
    "title": "Antwort-Nachricht an Nina schreiben",
    "redemittelId": "r_verabreden",
    "stimulusHtml": "<div class=\"two-col-ref\" style=\"margin-bottom:10px;\">\n        <div><strong>1. Nachricht von Nina:</strong> Hallo …, wir könnten am Samstag reiten gehen. Hast du Lust und Zeit? Oder hast du einen anderen Vorschlag? Viele Grüße Nina</div>\n        <div><strong>2. Nachricht von Nina (Antwort):</strong> Ja, am Sonntag kann ich auch, aber erst ab vier Uhr. Wir können gern auch Tennis spielen, das ist eine gute Idee. Das haben wir schon lange nicht mehr gemacht. 🙂 Bis dann Nina</div>\n      </div>",
    "instruction": "Lesen Sie die beiden Nachrichten von Nina. Schreiben Sie die Antwort auf die erste Nachricht. Die zweite Nachricht von Nina muss zu Ihrer Antwort passen.",
    "type": "writing",
    "promptText": "Hallo Nina,\nvielen Dank für deine Nachricht. Am Samstag ... Wollen wir nicht lieber am Sonntag ...",
    "solutionText": "ÜB 9d Lösungsmuster:\nHallo Nina,\nvielen Dank für deine E-Mail. Am Samstag muss ich leider arbeiten. Kannst du auch am Sonntag um 14 Uhr? Wollen wir nicht lieber Tennis spielen? Zum Reiten habe ich keine Lust. Was meinst du?\nViele Grüße\n…"
   },
   {
    "id": "ub_10a",
    "source": "ÜB",
    "badge": "ÜB 10a",
    "title": "Was passiert hier? Sätze zu den vier Bildern schreiben",
    "images": [
     {
      "src": "assets/kap9/ub_10a_1.webp",
      "caption": "Bild 1",
      "size": "sm"
     },
     {
      "src": "assets/kap9/ub_10a_2.webp",
      "caption": "Bild 2",
      "size": "sm"
     },
     {
      "src": "assets/kap9/ub_10a_3.webp",
      "caption": "Bild 3",
      "size": "sm"
     },
     {
      "src": "assets/kap9/ub_10a_4.webp",
      "caption": "Bild 4",
      "size": "sm"
     }
    ],
    "grammarId": "g_dativ_akkusativ",
    "stimulusHtml": "<div class=\"note-box\" style=\"margin-bottom:10px;\"><strong>Wortbausteine:</strong> <em>Verben:</em> leiht | zeigt | erklärt | bringt · <em>Subjekt:</em> die Verkäuferin | der Lehrer | die Kellnerin | der Trainer · <em>Dativ:</em> dem Gast | den Männern | der Kundin | seiner Schülerin · <em>Akkusativ:</em> die Übung | die Sportschuhe | den Orangensaft | das Buch</div>",
    "instruction": "Was passiert hier? Schreiben Sie Sätze zu den Bildern.",
    "type": "cloze",
    "items": [
     {
      "pre": "1.",
      "ans": "Der Trainer erklärt den Männern die Übung."
     },
     {
      "pre": "2.",
      "ans": "Die Verkäuferin zeigt der Kundin die Sportschuhe."
     },
     {
      "pre": "3.",
      "ans": "Der Lehrer leiht seiner Schülerin das Buch."
     },
     {
      "pre": "4.",
      "ans": "Die Kellnerin bringt dem Gast den Orangensaft."
     }
    ],
    "solutionText": "ÜB 10a:\n1. Der Trainer erklärt den Männern die Übung.\n2. Die Verkäuferin zeigt der Kundin die Sportschuhe.\n3. Der Lehrer leiht seiner Schülerin das Buch.\n4. Die Kellnerin bringt dem Gast den Orangensaft."
   },
   {
    "id": "ub_10b",
    "source": "ÜB",
    "badge": "ÜB 10b",
    "title": "Sechs Sätze aus der Tabelle bilden (Dativ und Akkusativ)",
    "grammarId": "g_dativ_akkusativ",
    "stimulusHtml": "<div class=\"note-box\" style=\"margin-bottom:10px;line-height:1.55;\">\n        <strong>Beispiel:</strong> <em>Amelie schenkt ihrer Freundin die Sportschuhe.</em><br>\n        <strong>Wer?</strong> Amelie · Herr Weber · der Lehrer · die Trainerin · Frau Korkmaz · das Kind · Louis · ich<br>\n        <strong>Verb:</strong> zeigen · geben · leihen · schenken · empfehlen · bringen · schicken · erklären<br>\n        <strong>Wem?</strong> die Touristen · ihre Freundin · die Leute · die Studierenden · ein Mann · eine Frau · die Familie · meine Eltern<br>\n        <strong>Was?</strong> das Restaurant · die Stadt · das Fahrrad · eine Nachricht · ein Kaffee · die Grammatik · die Sportschuhe · der Helm\n      </div>",
    "instruction": "Schreiben Sie sechs Sätze. Achten Sie auf Dativ und Akkusativ.",
    "type": "writing",
    "promptText": "1. Herr Weber ...\n2. Der Lehrer ...\n3. ...",
    "solutionText": "ÜB 10b Lösungsmuster:\n• Herr Weber schenkt seiner Frau ein Fahrrad.\n• Der Lehrer erklärt den Studierenden die Grammatik.\n• Die Trainerin gibt den Leuten die Helme.\n• Frau Korkmaz zeigt den Touristen die Stadt.\n• Das Kind schickt der Familie eine Nachricht.\n• Ich empfehle meinen Eltern ein Restaurant."
   },
   {
    "id": "ub_10c",
    "source": "ÜB",
    "badge": "ÜB 10c",
    "title": "Sätze schreiben (mit den markierten Wörtern beginnen)",
    "grammarId": "g_dativ_akkusativ",
    "exampleLine": "1. den Weg zum Stadion / können / erklären / euch / wir /. → Wir können euch den Weg zum Stadion erklären.",
    "instruction": "Schreiben Sie Sätze. Beginnen Sie mit den markierten Wörtern.",
    "type": "cloze",
    "items": [
     {
      "pre": "2. du / leihen / mir / kannst / deinen Helm / ? (Start: Kannst)",
      "ans": "Kannst du mir deinen Helm leihen?"
     },
     {
      "pre": "3. der Verkäufer / Tickets für das Fußballspiel / geben / den Leuten / . (Start: Der Verkäufer)",
      "ans": "Der Verkäufer gibt den Leuten Tickets für das Fußballspiel."
     },
     {
      "pre": "4. empfehlen / ich / kann / Ihnen / dieses Fitness-Studio / . (Start: Dieses Fitness-Studio)",
      "ans": "Dieses Fitness-Studio kann ich Ihnen empfehlen."
     },
     {
      "pre": "5. die Fotos vom Ausflug / ich / soll / dir / zeigen / ? (Start: Soll)",
      "ans": "Soll ich dir die Fotos vom Ausflug zeigen?"
     }
    ],
    "solutionText": "ÜB 10c:\n2. Kannst du mir deinen Helm leihen?\n3. Der Verkäufer gibt den Leuten Tickets für das Fußballspiel.\n4. Dieses Fitness-Studio kann ich Ihnen empfehlen.\n5. Soll ich dir die Fotos vom Ausflug zeigen?"
   },
   {
    "id": "ub_11a",
    "source": "ÜB",
    "badge": "ÜB 11a",
    "title": "Wo passen die Pronomen? Sätze vervollständigen",
    "grammarId": "g_dativ_akkusativ",
    "wordBank": [
     "ihnen",
     "sie",
     "es",
     "mir"
    ],
    "exampleLine": "1. Selina braucht neue Sportsachen. Wir schenken (ihr) eine Sporthose zum Geburtstag. → Wir schenken ihr eine Sporthose zum Geburtstag.",
    "instruction": "Wo passen die Pronomen? Markieren Sie.",
    "type": "cloze",
    "items": [
     {
      "pre": "2. Zwei Freunde wollten Informationen zum Hochseilgarten. Ich habe sie gegeben. (+ ihnen) →",
      "ans": "Ich habe sie ihnen gegeben."
     },
     {
      "pre": "3. Wir haben die Regeln nicht verstanden. Der Trainer hat uns noch mal erklärt. (+ sie) →",
      "ans": "Der Trainer hat sie uns noch mal erklärt."
     },
     {
      "pre": "4. Ich wollte das Foto sehen. Tim hat mir geschickt. (+ es) →",
      "ans": "Tim hat es mir geschickt."
     },
     {
      "pre": "5. Der Tennisschläger ist super. Meine Eltern haben ihn geschenkt. (+ mir) →",
      "ans": "Meine Eltern haben ihn mir geschenkt."
     }
    ],
    "solutionText": "ÜB 11a:\n2. Ich habe sie ihnen gegeben.\n3. Der Trainer hat sie uns noch mal erklärt.\n4. Tim hat es mir geschickt.\n5. Meine Eltern haben ihn mir geschenkt."
   },
   {
    "id": "ub_11b",
    "source": "ÜB",
    "badge": "ÜB 11b",
    "title": "Schon gemacht! Beide Pronomen richtig einsetzen",
    "sideImg": {
     "src": "assets/kap9/ub_11b_helm.webp",
     "caption": "ÜB 11b · Kletterhelm"
    },
    "grammarId": "g_dativ_akkusativ",
    "wordBank": [
     "sie ihm",
     "ihn ihnen",
     "ihn ihm",
     "es ihr"
    ],
    "exampleLine": "1. ○ Du musst Nelli die Bücher bringen. — ● Ich habe sie ihr schon gebracht.",
    "instruction": "Schon gemacht! Wählen Sie: A mit den Wörtern unten oder B ohne Hilfe. Ergänzen Sie die Pronomen.",
    "type": "cloze",
    "items": [
     {
      "pre": "2. ○ Kannst du Peter die Nummer von Amelie schicken? — ● Ich habe",
      "post": "schon geschickt.",
      "ans": "sie ihm"
     },
     {
      "pre": "3. ○ Hast du deinen Freunden den Weg erklärt? — ● Ja, ich habe",
      "post": "schon erklärt.",
      "ans": "ihn ihnen"
     },
     {
      "pre": "4. ○ Bringst du dem Trainer den Helm zurück? — ● Ich habe",
      "post": "schon gestern zurückgegeben.",
      "ans": "ihn ihm"
     },
     {
      "pre": "5. ○ Du wolltest Selina doch das Buch schenken. — ● Ich habe",
      "post": "schon geschenkt.",
      "ans": "es ihr"
     }
    ],
    "solutionText": "ÜB 11b: 2. sie ihm · 3. ihn ihnen · 4. ihn ihm · 5. es ihr"
   },
   {
    "id": "ub_11c",
    "source": "ÜB",
    "badge": "ÜB 11c",
    "title": "Fünf eigene Sätze mit Dativ und Akkusativ (oder Pronomen) schreiben",
    "grammarId": "g_dativ_akkusativ",
    "instruction": "Schreiben Sie fünf Sätze wie im Beispiel: „Hast du ihm das Geld geliehen?“ Zu zweit: Zerschneiden Sie die Sätze und ordnen Sie sie.",
    "type": "writing",
    "promptText": "1. Hast du ihm das Geld geliehen?\n2. ...\n3. ...",
    "solutionText": "ÜB 11c Beispielsätze:\n• Hast du ihr die Fotos schon geschickt?\n• Ich habe es ihm gestern gegeben.\n• Kannst du sie mir morgen leihen?\n• Wir zeigen ihnen heute die Stadt.\n• Der Trainer hat es uns zweimal erklärt."
   }
  ]
 },
 {
  "id": "mod4",
  "short": "4. Reiseziele & Texte verstehen",
  "title": "Modul 4 · Ein Ort für Sport: Reiseziele in D-A-CH & schwierige Texte verstehen (KB S. 32–33 · ÜB S. 110)",
  "sub": "Sächsische Schweiz, Hoch-Ybrig, Eisriesenwelt, Grünes Band & Sankt Peter-Ording",
  "tasks": [
   {
    "id": "kb_12a_12b",
    "source": "KB",
    "badge": "KB 12a–b",
    "title": "Vier Reiseziele in D-A-CH: Texte verstehen & Steckbriefe ausfüllen",
    "images": [
     {
      "src": "assets/kap9/kb_12a_A.webp",
      "caption": "A · Nationalpark Sächsische Schweiz",
      "size": "sm"
     },
     {
      "src": "assets/kap9/kb_12a_B.webp",
      "caption": "B · Hoch-Ybrig im Kanton Schwyz",
      "size": "sm"
     },
     {
      "src": "assets/kap9/kb_12a_C.webp",
      "caption": "C · Eisriesenwelt Werfen, Salzburg",
      "size": "sm"
     },
     {
      "src": "assets/kap9/kb_12a_D.webp",
      "caption": "D · Das Grüne Band",
      "size": "sm"
     }
    ],
    "redemittelId": "r_tipps_texte",
    "stimulusHtml": "<div class=\"note-box\" style=\"margin-bottom:10px;line-height:1.55;\">\n        <strong>A · Es müssen nicht immer die Alpen sein:</strong> Wandern und klettern kann man auch im Osten von Deutschland, in der Sächsischen Schweiz. Es gibt viele Wanderwege an der Elbe, durch Wälder und über Berge. Man kann auch auf der tschechischen Seite wandern und in gemütlichen Gasthäusern Pause machen. Die meisten Besucher kommen im Sommer. Mit der richtigen Kleidung kann man aber das ganze Jahr lang wandern, denn die Landschaft ist in jeder Jahreszeit schön – auch im Herbst bei Nebel. Man braucht kein Auto, mit öffentlichen Verkehrsmitteln kommt man gut in alle Orte. Das kulturelle Angebot in der Umgebung ist groß, nach Dresden sind es nur 40 Kilometer.<br><br>\n        <strong>B · Nur Fliegen ist schöner:</strong> Ein Flying Fox ist immer ein Spaß und für Fans immer zu kurz. Im Schweizer Hoch-Ybrig fährt man mit der Seilbahn zur Bergstation „Sternen“, den Weg hinunter ins Tal kann man – fast – fliegen: mit dem „Sternensauser“. Man fährt sehr schnell, denn für die 2,3 km lange Strecke braucht man nur etwas mehr als zwei Minuten. Der Blick von oben auf die Alpen-Landschaft ist faszinierend. Hoch-Ybrig liegt zentral. Die Anreise von Zürich dauert nur eine halbe Stunde, von Luzern weniger als eine Stunde. Hoch-Ybrig kann man auch gut mit dem Bus erreichen. Im Sommer ist das Gebiet ideal für Wanderungen und Bergtouren, im Winter zum Ski fahren.<br><br>\n        <strong>C · Wenn der Sommer wieder heiß ist:</strong> Wandern an einem sonnigen Sommertag? Viel zu heiß! Aber nicht hier in der Eishöhle Werfen. Sie brauchen feste Schuhe und warme Kleidung, auch Mütze und Handschuhe sollten Sie nicht vergessen. Die Höhle ist trocken, aber kalt. Die Temperatur liegt fast immer unter null Grad. Sie wandern mit einem Führer durch die Höhle. Die Eisriesenwelt kann man vom 1. Mai bis Ende Oktober besuchen, im Winter ist sie geschlossen. Werfen liegt im Bundesland Salzburg, die Stadt Salzburg ist nur 40 km entfernt. Werfen kann man gut mit dem Bus erreichen. Vom Parkplatz vor der Eisriesenwelt fahren Sie bequem mit der Seilbahn zur Höhle, aber Sie können auch zu Fuß gehen. Für die Wanderung brauchen Sie etwa eineinhalb Stunden.<br><br>\n        <strong>D · Eine Radtour durch die deutsche Geschichte:</strong> Das Grüne Band ist keine Stadt und kein Dorf, es ist ein Streifen Land quer durch Deutschland. Dieser Streifen ist 1.393 km lang und geht von der Ostsee bis nach Bayern. Bis 1989 war hier die Grenze zwischen den beiden deutschen Staaten DDR und BRD. Die Grenze war geschlossen, niemand durfte im Grenzgebiet sein. Alles hat man sehr streng bewacht. Für die Menschen in Deutschland war das sehr schlimm. Aber manche seltenen Pflanzen und Tiere haben hier Platz zum Leben gefunden. Man kann mit dem Fahrrad ein Stück fahren, einen oder mehrere Tage lang wandern und in den oft kleinen Orten am Grünen Band übernachten. Überall findet man viele Hinweise auf die Geschichte Deutschlands.\n      </div>",
    "instruction": "12a: Lesen Sie einen Text und sammeln Sie Informationen: Wo ist das? Was kann man da machen? Was ist besonders? 12b: Stellen Sie Ihren Ort vor und tauschen Sie die Informationen über alle Orte aus.",
    "type": "cloze",
    "items": [
     {
      "pre": "A (Sächsische Schweiz) — Wo?",
      "ans": "im Osten von Deutschland",
      "alt": [
       "Osten von Deutschland",
       "in Deutschland, 40 km von Dresden"
      ]
     },
     {
      "pre": "A — Was kann man machen?",
      "ans": "wandern und klettern",
      "alt": [
       "wandern, klettern"
      ]
     },
     {
      "pre": "B (Hoch-Ybrig) — Wo?",
      "ans": "in der Schweiz, im Kanton Schwyz",
      "alt": [
       "Kanton Schwyz",
       "Schweiz",
       "30 Minuten von Zürich"
      ]
     },
     {
      "pre": "B — Was ist besonders?",
      "ans": "mit Seilbahn und Flying Fox fliegen",
      "alt": [
       "Sternensauser",
       "Flying Fox",
       "Seilbahn und Flying Fox benutzen"
      ]
     },
     {
      "pre": "C (Eisriesenwelt) — Wo?",
      "ans": "im Bundesland Salzburg",
      "alt": [
       "in Österreich",
       "Salzburg",
       "40 km von Salzburg"
      ]
     },
     {
      "pre": "C — Was ist besonders?",
      "ans": "Temperatur fast immer unter null Grad",
      "alt": [
       "unter null Grad",
       "im Winter geschlossen",
       "Eishöhle"
      ]
     },
     {
      "pre": "D (Grünes Band) — Wo?",
      "ans": "von der Ostsee bis nach Bayern",
      "alt": [
       "quer durch Deutschland",
       "in Deutschland"
      ]
     },
     {
      "pre": "D — Was ist besonders?",
      "ans": "1393 km langes ehemaliges Grenzgebiet",
      "alt": [
       "ehemaliges Grenzgebiet",
       "seltene Pflanzen und Tiere",
       "1393 km"
      ]
     }
    ],
    "solutionText": "KB 12a–b (Offizielle Übersicht):\n• A: im Osten von D | wandern, klettern | Wandern nach Tschechien möglich, gut mit ÖPNV erreichbar, großes kulturelles Angebot (40 km bis Dresden).\n• B: in CH im Kanton Schwyz (30 Min. von Zürich) | Wanderungen, Bergtouren, Ski fahren | Seilbahn und Flying Fox („Sternensauser“) benutzen.\n• C: in A im Bundesland Salzburg (40 km von Salzburg) | mit Führer 1,5 Std. in Höhle wandern | fast immer unter 0 Grad, zu Fuß, mit Bus und Seilbahn erreichbar, Mai–Oktober offen.\n• D: in D von der Ostsee bis Bayern | Fahrrad fahren, wandern, übernachten | 1.393 km ehemaliges Grenzgebiet (DDR/BRD), heute mit seltenen Pflanzen und Tieren."
   },
   {
    "id": "kb_13a",
    "source": "KB",
    "badge": "KB 13a · 🎧 2.28",
    "title": "Sankt Peter-Ording: Hörverstehen",
    "audioId": "kb_2_28",
    "images": [
     {
      "src": "assets/kap9/kb_13a_spo.webp",
      "caption": "Sankt Peter-Ording",
      "size": "sm"
     },
     {
      "src": "assets/kap9/kb_13a_kitesurf.webp",
      "caption": "Kitesurfen an der Nordsee",
      "size": "sm"
     }
    ],
    "instruction": "Sankt Peter-Ording. Hören Sie. Was ist richtig? Kreuzen Sie an.",
    "type": "choice",
    "items": [
     {
      "q": "1. Wie viele Einwohner leben in Sankt Peter-Ording?",
      "opts": [
       "a) 700 Personen.",
       "b) 4.000 Personen.",
       "c) 17.000 Personen."
      ],
      "ans": "b) 4.000 Personen."
     },
     {
      "q": "2. Wann kann man in den Surfschulen Kitesurfen lernen?",
      "opts": [
       "a) Das ganze Jahr über.",
       "b) Im Herbst und Winter.",
       "c) Im Sommer."
      ],
      "ans": "c) Im Sommer."
     },
     {
      "q": "3. Wie fahren die meisten Leute nach Sankt Peter-Ording?",
      "opts": [
       "a) Mit dem Zug.",
       "b) Mit dem Fahrrad.",
       "c) Mit dem Auto."
      ],
      "ans": "c) Mit dem Auto."
     }
    ],
    "solutionText": "KB 13a: 1b (4.000 Personen) · 2c (Im Sommer) · 3c (Mit dem Auto)"
   },
   {
    "id": "kb_13b_13c",
    "source": "KB",
    "badge": "KB 13b–c",
    "title": "Ein Reiseziel empfehlen & vorstellen",
    "redemittelId": "r_tipps_texte",
    "instruction": "13b: Ein Freund / Eine Freundin möchte Urlaub in D-A-CH machen. Schreiben Sie eine Mail und empfehlen Sie ein Reiseziel aus 12a oder 13a. 13c: Recherchieren Sie ein Reiseziel und stellen Sie es vor.",
    "type": "writing",
    "promptText": "Liebe/r ...,\ndu möchtest doch Urlaub machen! Ich empfehle dir ... Es liegt in ... Man kann dort ... Besonders toll ist ...",
    "solutionText": "KB 13b–c Beispielmail:\nLieber Sam,\ndu möchtest doch Urlaub in Deutschland machen! Ich empfehle dir den Nationalpark Sächsische Schweiz im Osten von Deutschland, nur 40 km von Dresden. Dort kann man toll wandern und klettern – auch ohne Auto mit Bahn und Bus. Besonders schön sind die Felsen und die gemütlichen Gasthäuser!"
   },
   {
    "id": "ub_12a",
    "source": "ÜB",
    "badge": "ÜB 12a · 🎧 2.17",
    "title": "Podcast: Tour im Nationalpark Sächsische Schweiz (Reihenfolge)",
    "audioId": "ub_2_17",
    "images": [
     {
      "src": "assets/kap9/ub_12a_A.webp",
      "caption": "A · Informationsstelle",
      "size": "sm"
     },
     {
      "src": "assets/kap9/ub_12a_B.webp",
      "caption": "B · Steinreich",
      "size": "sm"
     },
     {
      "src": "assets/kap9/ub_12a_C.webp",
      "caption": "C · Amselsee",
      "size": "sm"
     },
     {
      "src": "assets/kap9/ub_12a_D.webp",
      "caption": "D · Weg durch das enge Tal",
      "size": "sm"
     }
    ],
    "instruction": "Hören Sie den Podcast. In welcher Reihenfolge werden die Orte genannt? Nummerieren Sie.",
    "type": "book-horizontal",
    "options": [
     "1",
     "2",
     "3",
     "4"
    ],
    "items": [
     {
      "label": "A · Informationsstelle",
      "ans": "3"
     },
     {
      "label": "B · Steinreich",
      "ans": "4"
     },
     {
      "label": "C · Amselsee",
      "ans": "1"
     },
     {
      "label": "D · Weg durch das enge Tal",
      "ans": "2"
     }
    ],
    "solutionText": "ÜB 12a: 1 C (Amselsee) · 2 D (Weg durch das enge Tal) · 3 A (Informationsstelle) · 4 B (Steinreich)"
   },
   {
    "id": "ub_12b",
    "source": "ÜB",
    "badge": "ÜB 12b · 🎧 2.17",
    "title": "Zusammenfassung des Podcasts ergänzen",
    "audioId": "ub_2_17",
    "wordBank": [
     "120 Höhenmeter",
     "Boote leihen",
     "einem kleinen See",
     "einem Miniatur-Dorf",
     "ausruhen und Eis essen",
     "Nationalpark Sächsische Schweiz"
    ],
    "instruction": "Hören Sie noch einmal und ergänzen Sie die Zusammenfassung.",
    "type": "book-flow",
    "flowParts": [
     "In dem Bericht geht es um eine Wanderung im ",
     {
      "num": "(1)",
      "blank": 0
     },
     ". Die Tour beginnt an ",
     {
      "num": "(2)",
      "blank": 1
     },
     " und ist auch schön für Familien mit Kindern. Am See kann man ",
     {
      "num": "(3)",
      "blank": 2
     },
     ". Start der Wanderung ist am Ende des Sees. Nach einer Weile kommt eine Informationsstelle zum Nationalpark. Hier kann man sich ",
     {
      "num": "(4)",
      "blank": 3
     },
     ". Danach geht es ",
     {
      "num": "(5)",
      "blank": 4
     },
     " nach oben und man hat einen schönen Blick über die Sächsische Schweiz. Zum Schluss kommt man zum Steinreich, ",
     {
      "num": "(6)",
      "blank": 5
     },
     " aus Stein und Holz."
    ],
    "items": [
     {
      "ans": "Nationalpark Sächsische Schweiz"
     },
     {
      "ans": "einem kleinen See"
     },
     {
      "ans": "Boote leihen"
     },
     {
      "ans": "ausruhen und Eis essen"
     },
     {
      "ans": "120 Höhenmeter"
     },
     {
      "ans": "einem Miniatur-Dorf"
     }
    ],
    "solutionText": "ÜB 12b: 1. Nationalpark Sächsische Schweiz · 2. einem kleinen See · 3. Boote leihen · 4. ausruhen und Eis essen · 5. 120 Höhenmeter · 6. einem Miniatur-Dorf"
   },
   {
    "id": "ub_12c",
    "source": "ÜB",
    "badge": "ÜB 12c",
    "title": "Von einem eigenen Ausflug berichten",
    "instruction": "Und Sie? Berichten Sie von einem Ausflug. Schreiben Sie einen kurzen Text.",
    "type": "writing",
    "promptText": "Im letzten Sommer haben wir einen Ausflug nach ... gemacht. Zuerst sind wir ... Besonders schön war ...",
    "solutionText": "ÜB 12c Beispiel: Letzten Sonntag haben wir einen Ausflug an den See gemacht. Zuerst sind wir mit dem Zug gefahren und dann zwei Stunden durch den Wald gewandert. Am Nachmittag haben wir uns am See ausgeruht und ein Eis gegessen."
   },
   {
    "id": "ub_13",
    "source": "ÜB",
    "badge": "ÜB 13 · 🎧 2.18",
    "title": "Bericht über St. Peter-Ording: Satzteile zuordnen",
    "audioId": "ub_2_18",
    "instruction": "Der Bericht über St. Peter-Ording. Wählen Sie: A Hören Sie noch einmal und ordnen Sie zu oder B ordnen Sie zuerst zu und hören Sie dann zur Kontrolle.",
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
      "q": "1. An der Nordsee gibt es ...",
      "ans": "F"
     },
     {
      "q": "2. Das Symbol von St. Peter-Ording ist ...",
      "ans": "C"
     },
     {
      "q": "3. Die Luft in St. Peter-Ording ist ...",
      "ans": "A"
     },
     {
      "q": "4. St. Peter-Ording hat 4.000 ...",
      "ans": "E"
     },
     {
      "q": "5. Jedes Jahr kommen circa 400.000 ...",
      "ans": "G"
     },
     {
      "q": "6. Wenn der Wind gut ist, können die Kitesurfer ...",
      "ans": "B"
     },
     {
      "q": "7. Am Strand und im Ort kann man auch gut ...",
      "ans": "D"
     }
    ],
    "rightCol": [
     {
      "k": "A",
      "txt": "sehr gesund."
     },
     {
      "k": "B",
      "txt": "über das Wasser fliegen."
     },
     {
      "k": "C",
      "txt": "ein Leuchtturm."
     },
     {
      "k": "D",
      "txt": "mit dem Fahrrad fahren."
     },
     {
      "k": "E",
      "txt": "Einwohner."
     },
     {
      "k": "F",
      "txt": "viele Strände, Wasser und oft Wind."
     },
     {
      "k": "G",
      "txt": "Touristen."
     }
    ],
    "solutionText": "ÜB 13: 1 F · 2 C · 3 A · 4 E · 5 G · 6 B · 7 D"
   }
  ]
 },
 {
  "id": "mod5",
  "short": "5. Netzwerk-WG & Rückblick",
  "title": "Modul 5 · Die Netzwerk-WG (Szenen 23–25), Rückblick R1–R3 & Lernwortschatz (KB S. 34–35 · ÜB S. 111–113)",
  "sub": "Kletterwettbewerb mit Bea, Verabredung mit Christof, Can-Do Rückblick & Wortschatz-Check",
  "tasks": [
   {
    "id": "kb_14a",
    "source": "KB",
    "badge": "KB 14a · 23",
    "title": "Szene 23 „Was ist los?“: Erste Vermutungen ohne Ton",
    "videoId": "vid_23",
    "images": [
     {
      "src": "assets/kap9/kb_14_szene23.webp",
      "caption": "KB 14 · Anna und Bea im Wohnzimmer",
      "size": "md"
     }
    ],
    "instruction": "Was ist los? Sehen Sie Szene 23 ohne Ton. Was denken Sie: Wie geht es Bea? Was sagen die beiden?",
    "type": "writing",
    "promptText": "Ich glaube, Bea ist ... weil ... Anna fragt sie wahrscheinlich ...",
    "solutionText": "KB 14a Beispielidee: Bea packt ihren Rucksack und sieht sehr nervös oder aufgeregt aus. Anna kommt herein und fragt sie, was los ist und ob sie alles dabei hat."
   },
   {
    "id": "kb_14b",
    "source": "KB",
    "badge": "KB 14b · 23",
    "title": "Szene 23 mit Ton: Was sagen Anna und Bea wirklich?",
    "videoId": "vid_23",
    "instruction": "Sehen Sie die Szene noch einmal mit Ton. Was sagen Anna und Bea wirklich? Kreuzen Sie an.",
    "type": "choice",
    "items": [
     {
      "q": "1. Mensch, Bea, was ist denn los?",
      "opts": [
       "a) Du bist ja total nervös!",
       "b) Bist du sauer?",
       "c) Hast du Stress?"
      ],
      "ans": "a) Du bist ja total nervös!"
     },
     {
      "q": "2. Heute ist ein Kletterwettbewerb.",
      "opts": [
       "a) Ich muss da hingehen.",
       "b) Ich bin so aufgeregt.",
       "c) Ich bin dabei."
      ],
      "ans": "b) Ich bin so aufgeregt."
     },
     {
      "q": "3. Ich hoffe, dass ich heute richtig gut bin …",
      "opts": [
       "a) und schnell fertig werde.",
       "b) und keine Fehler mache.",
       "c) und vielleicht sogar gewinne."
      ],
      "ans": "c) und vielleicht sogar gewinne."
     },
     {
      "q": "4. Wow, das ist ja toll!",
      "opts": [
       "a) Das will ich sehen!",
       "b) Schaffst du das?",
       "c) Du machst das bestimmt super!"
      ],
      "ans": "c) Du machst das bestimmt super!"
     }
    ],
    "solutionText": "KB 14b: 1a · 2b · 3c · 4c"
   },
   {
    "id": "kb_14c",
    "source": "KB",
    "badge": "KB 14c · 23",
    "title": "Was packt Bea ein?",
    "videoId": "vid_23",
    "instruction": "Was packt Bea ein? Notieren Sie.",
    "type": "writing",
    "promptText": "Bea packt ... ein.",
    "solutionText": "KB 14c (Offizielle Lösung): kleine Tasche, Helm, Geldbeutel, Getränk (etwas zu trinken), Apfel"
   },
   {
    "id": "kb_15a",
    "source": "KB",
    "badge": "KB 15a · 24",
    "title": "Szene 24 „Nach dem Wettbewerb“: Richtig oder falsch?",
    "videoId": "vid_24",
    "images": [
     {
      "src": "assets/kap9/kb_15_szene24.webp",
      "caption": "KB 15a · Bea nach dem Wettbewerb",
      "size": "sm"
     }
    ],
    "instruction": "Nach dem Wettbewerb. Sehen Sie Szene 24. Welche Aussagen sind richtig? Kreuzen Sie an.",
    "type": "tf",
    "items": [
     {
      "q": "1. Bea weiß, dass Anna und ihre Freundin sie abholen.",
      "ans": "falsch"
     },
     {
      "q": "2. Bea war im Wettbewerb am Anfang gut.",
      "ans": "richtig"
     },
     {
      "q": "3. Am Schluss hat Bea alles richtig gemacht.",
      "ans": "falsch"
     },
     {
      "q": "4. Anna macht Bea Mut für den nächsten Wettbewerb.",
      "ans": "richtig"
     }
    ],
    "solutionText": "KB 15a: 1 falsch · 2 richtig · 3 falsch · 4 richtig"
   },
   {
    "id": "kb_15b",
    "source": "KB",
    "badge": "KB 15b · 24",
    "title": "Falsche Aussagen aus 15a korrigieren",
    "videoId": "vid_24",
    "instruction": "Korrigieren Sie die falschen Aussagen in 15a.",
    "type": "cloze",
    "items": [
     {
      "pre": "Korrektur 1: Bea",
      "post": ", dass Anna und ihre Freundin sie abholen.",
      "ans": "weiß nicht",
      "alt": [
       "weiss nicht"
      ]
     },
     {
      "pre": "Korrektur 3: Am Schluss hat Bea",
      "ans": "alles falsch gemacht",
      "alt": [
       "alles falsch gemacht.",
       "nicht alles richtig gemacht."
      ]
     }
    ],
    "solutionText": "KB 15b (Offizielle Lösung):\n• 1. Bea weiß nicht, dass Anna und ihre Freundin sie abholen.\n• 3. Am Anfang war sie gut, aber dann hat sie alles falsch gemacht."
   },
   {
    "id": "kb_16a",
    "source": "KB",
    "badge": "KB 16a · 25",
    "title": "Szene 25 „Hallo?“: Telefongespräch mit Christof ergänzen",
    "videoId": "vid_25",
    "stimulusHtml": "<div class=\"note-box\" style=\"margin-bottom:10px;line-height:1.6;\">\n        <strong>Beas Seite des Gesprächs:</strong><br>\n        ○ Ja? Hallo?<br>\n        ○ Wer?<br>\n        ○ Ach, Christof, hallo! Ja?<br>\n        ○ In den Kletterpark? Mit dir?<br>\n        ○ Ja, gerne. Wann denn?<br>\n        ○ Morgen um drei? Ja, da kann ich.<br>\n        ○ Ja, ich mich auch.<br>\n        ○ Ja, schön, dann bis morgen.<br>\n        ○ Ja, ciao.\n      </div>",
    "instruction": "Hallo? Sehen Sie Szene 25. Was vereinbaren die beiden? Ergänzen Sie dann das Telefongespräch.",
    "type": "writing",
    "promptText": "Christof: Hallo Bea, ich bin’s, Christof. ...\nVereinbarung: ...",
    "solutionText": "KB 16a (Lösungsvorschlag):\n• Hallo Bea, ich bin’s, Christof.\n• Christof, vom Klettern.\n• Hast du Lust, mit mir in den Kletterpark zu gehen?\n• Ja, klar mit mir.\n• Morgen um drei. Wäre das okay?\n• Toll, ich freue mich!\n• Wir sehen uns also morgen.\n• Ciao Bea."
   },
   {
    "id": "kb_16b",
    "source": "KB",
    "badge": "KB 16b · 25",
    "title": "Wer denkt was? Gedanken zu Szene 25 notieren",
    "videoId": "vid_25",
    "images": [
     {
      "src": "assets/kap9/kb_16_szene25.webp",
      "caption": "KB 16b · Bea telefoniert, Anna und Fiona schauen zu",
      "size": "md"
     }
    ],
    "instruction": "Wer denkt was? Notieren Sie je einen Satz für Anna und ihre Freundin, für Bea und für Christof.",
    "type": "writing",
    "promptText": "Anna und Fiona denken: ...\nBea denkt: ...\nChristof denkt: ...",
    "solutionText": "KB 16b Beispiel:\n• Anna und Fiona denken: „Aha, mit wem telefoniert Bea denn da? Der muss ja ganz süß sein!“\n• Bea denkt: „Wie toll! Christof hat mich angerufen und wir gehen morgen zusammen klettern!“\n• Christof denkt: „Super, Bea hat Zeit und kommt morgen mit mir in den Kletterpark!“"
   },
   {
    "id": "ub_r1",
    "source": "ÜB",
    "badge": "ÜB R1",
    "title": "Rückblick R1: Wie war das Spiel? Nachricht schreiben",
    "images": [
     {
      "src": "assets/kap9/ub_r1_fans.webp",
      "caption": "ÜB R1 · Begeisterung oder Enttäuschung nach dem Spiel",
      "size": "md"
     }
    ],
    "redemittelId": "r_gefuehle",
    "instruction": "Wie war das Spiel? Wählen Sie eine Situation und schreiben Sie eine Nachricht an einen Freund / eine Freundin.",
    "type": "writing",
    "promptText": "Lieber Marco,\nheute war ich im Stadion. Das war großartig! / Das war echt schade! ...",
    "solutionText": "ÜB R1 Beispiel:\nLieber Marco,\nheute war ich im Stadion. Das war großartig! Unser Team hat 2:0 gewonnen. In der zweiten Halbzeit gab es ein Traumtor – Wahnsinn! Schade, dass du nicht dabei warst!\nViele Grüße"
   },
   {
    "id": "ub_r2",
    "source": "ÜB",
    "badge": "ÜB R2",
    "title": "Rückblick R2: Sätze mit „deshalb“ und „trotzdem“ ergänzen",
    "grammarId": "g_deshalb_trotzdem",
    "instruction": "Ergänzen Sie die Sätze.",
    "type": "writing",
    "promptText": "1. Jakob mag Volleyball, deshalb ...\n2. Gestern war ich krank, trotzdem ...\n3. Sport ist gut für die Gesundheit, deshalb ...\n4. Am Wochenende hat es geregnet, trotzdem ...",
    "solutionText": "ÜB R2 (Offizielles Lösungsmuster):\n1. Jakob mag Volleyball, deshalb spielt er oft.\n2. Gestern war ich krank, trotzdem bin ich ins Fitness-Studio gegangen.\n3. Sport ist gut für die Gesundheit, deshalb gehe ich oft schwimmen oder fahre Rad.\n4. Am Wochenende hat es geregnet, trotzdem bin ich gejoggt."
   },
   {
    "id": "ub_r3",
    "source": "ÜB",
    "badge": "ÜB R3",
    "title": "Rückblick R3: Sich für das Wochenende verabreden",
    "images": [
     {
      "src": "assets/kap9/ub_r3_verabreden.webp",
      "caption": "ÜB R3 · Vorschläge machen und sich einigen",
      "size": "sm"
     }
    ],
    "redemittelId": "r_verabreden",
    "instruction": "Verabreden Sie sich für das Wochenende: Was wollen Sie zusammen unternehmen? Wann? Machen Sie Vorschläge und einigen Sie sich.",
    "type": "writing",
    "promptText": "A: Was machen wir am Wochenende? Wir könnten ...\nB: Am ... kann ich leider nicht. Wollen wir nicht lieber ...",
    "solutionText": "ÜB R3 Beispieldialog:\nA: Hast du am Samstag schon etwas vor? Wir könnten zusammen zum See fahren und Kajak fahren.\nB: Leider geht es am Samstag nicht, ich muss lernen. Wollen wir nicht lieber am Sonntag gehen?\nA: Ja, Sonntag passt mir sehr gut. Treffen wir uns um 11 Uhr am Bahnhof?\nB: Einverstanden, das ist eine gute Idee!"
   },
   {
    "id": "ub_lws1",
    "source": "ÜB",
    "badge": "ÜB LWS 1",
    "title": "Lernwortschatz (ÜB S. 113): Acht Outdoor-Sportarten",
    "instruction": "Welchen Sport macht man draußen? Notieren Sie acht Sportarten.",
    "type": "writing",
    "promptText": "Draußen macht man: joggen, ...",
    "solutionText": "ÜB LWS 1 (Offizielle Lösung):\njoggen, langlaufen, Ski fahren, surfen, tauchen, (Beach-)Volleyball, wandern, Fußball, klettern (auch: Kajak fahren, Kitesurfen, Mountainbike fahren, Rad fahren, reiten, segeln)"
   },
   {
    "id": "ub_lws2",
    "source": "ÜB",
    "badge": "ÜB LWS 2",
    "title": "Lernwortschatz (ÜB S. 113): Was passt zusammen?",
    "wordBank": [
     "langlaufen",
     "schießen",
     "klettern",
     "verlieren",
     "entspannen",
     "tragen"
    ],
    "instruction": "Was passt zusammen? Ordnen Sie zu.",
    "type": "cloze",
    "items": [
     {
      "pre": "1. einen Helm",
      "ans": "tragen"
     },
     {
      "pre": "2. sich beim Sport",
      "ans": "entspannen"
     },
     {
      "pre": "3. im Winter",
      "ans": "langlaufen"
     },
     {
      "pre": "4. ein Tor",
      "ans": "schießen",
      "alt": [
       "schiessen"
      ]
     },
     {
      "pre": "5. in den Bergen",
      "ans": "klettern"
     },
     {
      "pre": "6. ein Spiel",
      "ans": "verlieren"
     }
    ],
    "solutionText": "ÜB LWS 2: 1. tragen · 2. entspannen · 3. langlaufen · 4. schießen · 5. klettern · 6. verlieren"
   }
  ]
 }
];
  const VOCAB_DATA = [
 {
  "id": "sportart",
  "thema": "Sport machen",
  "aufgabe": "1a",
  "type": "noun",
  "de": "die Sportart, -en",
  "speak": "die Sportart, die Sportarten",
  "en": "type of sport / sport",
  "ex": "Welche Sportart findest du am interessantesten?",
  "ar": "نوع الرياضة"
 },
 {
  "id": "bewegen",
  "thema": "Sport machen",
  "aufgabe": "1b ÜB",
  "type": "verb",
  "de": "sich bewegen",
  "speak": "sich bewegen",
  "en": "to exercise / move",
  "ex": "Im Beruf sitze ich viel, deshalb muss ich mich am Wochenende bewegen.",
  "ar": "يتحرك ، يمارس نشاطًا بدنيًا",
  "arSource": "Eigene Übersetzung"
 },
 {
  "id": "kajak",
  "thema": "Sport machen",
  "aufgabe": "1a",
  "type": "noun",
  "de": "das Kajak, -s (Kajak fahren)",
  "speak": "das Kajak, die Kajaks",
  "en": "kayak (to go kayaking)",
  "ex": "Im Urlaub bin ich auf dem Fluss Kajak gefahren.",
  "ar": "قارب كاياك (نوع من القوارب الصغيرة أحادية الراكب بمجداف ثنائي)"
 },
 {
  "id": "kitesurfen",
  "thema": "Sport machen",
  "aufgabe": "13a",
  "type": "noun",
  "de": "das Kitesurfen (Sg.)",
  "speak": "das Kitesurfen",
  "en": "kitesurfing",
  "ex": "Im Sommer bieten viele Schulen Kurse für Kitesurfen an.",
  "ar": "التزلج الشراعى"
 },
 {
  "id": "surfen",
  "thema": "Sport machen",
  "aufgabe": "1a",
  "type": "verb",
  "de": "surfen",
  "speak": "surfen",
  "en": "to surf",
  "ex": "Milan geht nach der Arbeit gern am Eisbach surfen.",
  "ar": "يتصفح ، يبحث فى الانترنت"
 },
 {
  "id": "tauchen",
  "thema": "Sport machen",
  "aufgabe": "1a",
  "type": "verb",
  "de": "tauchen",
  "speak": "tauchen",
  "en": "to dive",
  "ex": "Ich habe Angst vor dem Tauchen, trotzdem möchte ich es ausprobieren.",
  "ar": "يغوص"
 },
 {
  "id": "langlaufen",
  "thema": "Sport machen",
  "aufgabe": "1a",
  "type": "verb",
  "de": "lang|laufen, er läuft lang, ist langgelaufen",
  "speak": "langlaufen, er läuft lang, ist langgelaufen",
  "en": "to go cross-country skiing",
  "ex": "Im Winter gehen wir in den Bergen langlaufen.",
  "ar": "يسير مدة طويلة"
 },
 {
  "id": "volleyball_spielen",
  "thema": "Sport machen",
  "aufgabe": "1a",
  "type": "verb",
  "de": "Volleyball spielen",
  "speak": "Volleyball spielen",
  "en": "to play volleyball",
  "ex": "Am Strand kann man super Volleyball spielen.",
  "ar": "الكرة الطائرة"
 },
 {
  "id": "tor",
  "thema": "Sport machen",
  "aufgabe": "1b ÜB",
  "type": "noun",
  "de": "das Tor, -e",
  "speak": "das Tor, die Tore",
  "en": "goal (in sports)",
  "ex": "Tor! Das war das Tor des Jahres!",
  "ar": "البوابة ؛ هدف فى كرة القدم"
 },
 {
  "id": "schiessen",
  "thema": "Sport machen",
  "aufgabe": "1b ÜB",
  "type": "verb",
  "de": "schießen, er schießt, hat geschossen (ein Tor schießen)",
  "speak": "schießen, er schießt, hat geschossen",
  "en": "to shoot / score (a goal)",
  "ex": "Der Stürmer schießt heute bestimmt noch ein Tor.",
  "ar": "يطْلَق (رصاصة) ، يركل (كرة)"
 },
 {
  "id": "werfen",
  "thema": "Sport machen",
  "aufgabe": "11b",
  "type": "verb",
  "de": "werfen, er wirft, hat geworfen (Wirf den Ball zu mir!)",
  "speak": "werfen, er wirft, hat geworfen",
  "en": "to throw",
  "ex": "Wirf den Ball zu mir und stell eine Frage!",
  "ar": "يرمى ، يلقى"
 },
 {
  "id": "mitspielen",
  "thema": "Sport machen",
  "aufgabe": "4",
  "type": "verb",
  "de": "mit|spielen",
  "speak": "mitspielen",
  "en": "to play along / join in",
  "ex": "Unsere Lieblingsspielerin spielt bald wieder mit.",
  "ar": "يمثل مع ؛ يلعب مع"
 },
 {
  "id": "rad",
  "thema": "Sport machen",
  "aufgabe": "1b ÜB",
  "type": "noun",
  "de": "das Rad, \"-er (Rad fahren)",
  "speak": "das Rad, die Räder",
  "en": "bike / wheel (to cycle)",
  "ex": "Sport ist gesund, deshalb fahre ich oft Rad.",
  "ar": "الدراجة"
 },
 {
  "id": "radtour",
  "thema": "Sport machen",
  "aufgabe": "4",
  "type": "noun",
  "de": "die Radtour, -en",
  "speak": "die Radtour, die Radtouren",
  "en": "bike tour / cycling trip",
  "ex": "Wollen wir am Sonntag lieber eine Radtour machen?",
  "ar": "جولة بالدراجة"
 },
 {
  "id": "reiten",
  "thema": "Sport machen",
  "aufgabe": "1a",
  "type": "verb",
  "de": "reiten, er reitet, ist geritten",
  "speak": "reiten, er reitet, ist geritten",
  "en": "to ride (a horse)",
  "ex": "Als Kind bin ich oft und gern geritten.",
  "ar": "يركب (الخيل ، الجمل ...إلخ)"
 },
 {
  "id": "yoga_machen",
  "thema": "Sport machen",
  "aufgabe": "1a",
  "type": "verb",
  "de": "Yoga machen",
  "speak": "Yoga machen",
  "en": "to do yoga",
  "ex": "Alina macht zweimal pro Woche vor der Arbeit Yoga.",
  "ar": "يمارس اليوجا",
  "arSource": "Eigene Übersetzung"
 },
 {
  "id": "kletterer",
  "thema": "Sport machen",
  "aufgabe": "10a",
  "type": "noun",
  "de": "der Kletterer, -",
  "speak": "der Kletterer, die Kletterer",
  "en": "climber (male)",
  "ex": "Die Trainer empfehlen den Kletterern bequeme Hosen.",
  "ar": "مُتَسَلِّقٌ"
 },
 {
  "id": "kletterin",
  "thema": "Sport machen",
  "aufgabe": "10a",
  "type": "noun",
  "de": "die Kletterin, -nen",
  "speak": "die Kletterin, die Kletterinnen",
  "en": "climber (female)",
  "ex": "Bea nimmt als Kletterin an einem Wettbewerb teil.",
  "ar": "مُتَسَلِّقَة"
 },
 {
  "id": "wanderung",
  "thema": "Sport machen",
  "aufgabe": "12a",
  "type": "noun",
  "de": "die Wanderung, -en (eine Wanderung machen)",
  "speak": "die Wanderung, die Wanderungen",
  "en": "hike / walking tour",
  "ex": "Im Sommer ist Hoch-Ybrig ideal für Bergtouren und Wanderungen.",
  "ar": "المشى ، التجول ، السير على الأقدام"
 },
 {
  "id": "strecke",
  "thema": "Sport machen",
  "aufgabe": "12a",
  "type": "noun",
  "de": "die Strecke, -n",
  "speak": "die Strecke, die Strecken",
  "en": "route / distance / stretch",
  "ex": "Für die 2,3 km lange Strecke braucht man nur zwei Minuten.",
  "ar": "المسافة"
 },
 {
  "id": "kondition",
  "thema": "Sport machen",
  "aufgabe": "8a",
  "type": "noun",
  "de": "die Kondition (Sg.) (Ich muss mehr Sport machen, ich habe nicht genug Kondition.)",
  "speak": "die Kondition",
  "en": "stamina / fitness",
  "ex": "Selina meint, sie hat für den Hochseilgarten zu wenig Kondition.",
  "ar": "قوة التحمل ، اللياقة البدنية (أنا لا أعرف ، هل لدى اللياقة الكافية للركض.)"
 },
 {
  "id": "gesundheit",
  "thema": "Sport machen",
  "aufgabe": "1b",
  "type": "noun",
  "de": "die Gesundheit (Sg.)",
  "speak": "die Gesundheit",
  "en": "health",
  "ex": "Sport ist sehr gut für die Gesundheit.",
  "ar": "الصحة"
 },
 {
  "id": "entspannen",
  "thema": "Sport machen",
  "aufgabe": "1b",
  "type": "verb",
  "de": "entspannen (sich) (Beim Sport kann ich mich gut entspannen.)",
  "speak": "sich entspannen",
  "en": "to relax",
  "ex": "Nach einem langen Arbeitstag kann sich Milan beim Surfen entspannen.",
  "ar": "يسترخى"
 },
 {
  "id": "wettbewerb",
  "thema": "Sport machen",
  "aufgabe": "1b ÜB",
  "type": "noun",
  "de": "der Wettbewerb, -e",
  "speak": "der Wettbewerb, die Wettbewerbe",
  "en": "competition / contest",
  "ex": "Bea ist vor dem Kletterwettbewerb total aufgeregt.",
  "ar": "المنافسة ، المسابقة"
 },
 {
  "id": "auf",
  "thema": "Sport machen",
  "aufgabe": "8a",
  "type": "other",
  "de": "auf (Auf zum Sport!)",
  "speak": "auf",
  "en": "let’s go",
  "ex": "Auf zum Sport!",
  "ar": "هيا (هيا إلى الرياضة!)"
 },
 {
  "id": "hochseilgarten",
  "thema": "Sport machen",
  "aufgabe": "10a",
  "type": "noun",
  "de": "der Hochseilgarten, \"-",
  "speak": "der Hochseilgarten, die Hochseilgärten",
  "en": "high ropes course",
  "ex": "Im Hochseilgarten braucht man bestimmt viel Kondition.",
  "ar": "حديقة أو منتزه معد خصيصا لألعاب تسلق بين الأشجار باستخدام الحبال"
 },
 {
  "id": "surfschule",
  "thema": "Sport machen",
  "aufgabe": "13a",
  "type": "noun",
  "de": "die Surfschule, -n",
  "speak": "die Surfschule, die Surfschulen",
  "en": "surf school",
  "ex": "Im Sommer bieten mehrere Surfschulen Kurse für Kitesurfer an.",
  "ar": "مدرسة لتعليم التزلج على الماء"
 },
 {
  "id": "fussballschuh",
  "thema": "Sportgeräte",
  "aufgabe": "1a",
  "type": "noun",
  "de": "der Fußballschuh, -e",
  "speak": "der Fußballschuh, die Fußballschuhe",
  "en": "soccer cleat / football boot",
  "ex": "Wie oft ziehst du in der Woche deine Fußballschuhe an?",
  "ar": "حذاء كرة القدم"
 },
 {
  "id": "klettergurt",
  "thema": "Sportgeräte",
  "aufgabe": "10a",
  "type": "noun",
  "de": "der Klettergurt, -e",
  "speak": "der Klettergurt, die Klettergurte",
  "en": "climbing harness",
  "ex": "Im Hochseilgarten leiht man Helm und Klettergurt.",
  "ar": "حزام أمان التسلق"
 },
 {
  "id": "helm",
  "thema": "Sportgeräte",
  "aufgabe": "1a",
  "type": "noun",
  "de": "der Helm, -e",
  "speak": "der Helm, die Helme",
  "en": "helmet",
  "ex": "Kein Klettern ohne Helm!",
  "ar": "خوذة",
  "arSource": "Eigene Übersetzung"
 },
 {
  "id": "matte",
  "thema": "Sportgeräte",
  "aufgabe": "1a",
  "type": "noun",
  "de": "die Matte, -n",
  "speak": "die Matte, die Matten",
  "en": "mat (yoga/exercise mat)",
  "ex": "Zum Yoga braucht man eine bequeme Matte.",
  "ar": "حصيرة"
 },
 {
  "id": "mountainbike",
  "thema": "Sportgeräte",
  "aufgabe": "1a",
  "type": "noun",
  "de": "das Mountainbike, -s",
  "speak": "das Mountainbike, die Mountainbikes",
  "en": "mountain bike",
  "ex": "Wir sind Berg-Fans, deshalb fahren wir oft Mountainbike.",
  "ar": "دراجة جبلية"
 },
 {
  "id": "schlaeger",
  "thema": "Sportgeräte",
  "aufgabe": "1a",
  "type": "noun",
  "de": "der Schläger, -",
  "speak": "der Schläger, die Schläger",
  "en": "racket / bat",
  "ex": "Zum Tennisspielen braucht man einen Schläger.",
  "ar": "مضرب"
 },
 {
  "id": "skistock",
  "thema": "Sportgeräte",
  "aufgabe": "1a",
  "type": "noun",
  "de": "der Skistock, \"-e",
  "speak": "der Skistock, die Skistöcke",
  "en": "ski pole",
  "ex": "Beim Langlaufen benutzt man zwei Skistöcke.",
  "ar": "عصا التزلج"
 },
 {
  "id": "paddel",
  "thema": "Sportgeräte",
  "aufgabe": "1a",
  "type": "noun",
  "de": "das Paddel, -",
  "speak": "das Paddel, die Paddel",
  "en": "paddle",
  "ex": "Ohne Paddel kann man kein Kajak fahren.",
  "ar": "مِجْداف"
 },
 {
  "id": "surfbrett",
  "thema": "Sportgeräte",
  "aufgabe": "1a",
  "type": "noun",
  "de": "das Surfbrett, -er",
  "speak": "das Surfbrett, die Surfbretter",
  "en": "surfboard",
  "ex": "Auf dem Surfbrett vergisst man alle Sorgen.",
  "ar": "لوح التزحلق على الماء"
 },
 {
  "id": "taucherbrille",
  "thema": "Sportgeräte",
  "aufgabe": "1a",
  "type": "noun",
  "de": "die Taucherbrille, -n",
  "speak": "die Taucherbrille, die Taucherbrillen",
  "en": "diving mask / goggles",
  "ex": "Mit der Taucherbrille sieht man unter Wasser alles klar.",
  "ar": "نظارة الغوص"
 },
 {
  "id": "sportverein",
  "thema": "Vereine und Fans",
  "aufgabe": "3a",
  "type": "noun",
  "de": "der Sportverein, -e (Ich bin im Sportverein.)",
  "speak": "der Sportverein, die Sportvereine",
  "en": "sports club",
  "ex": "Viele Menschen trainieren regelmäßig in einem Sportverein.",
  "ar": "النادى الرياضى"
 },
 {
  "id": "mannschaft",
  "thema": "Vereine und Fans",
  "aufgabe": "1b ÜB",
  "type": "noun",
  "de": "die Mannschaft, -en",
  "speak": "die Mannschaft, die Mannschaften",
  "en": "team / squad",
  "ex": "Unsere Mannschaft hat heute endlich wieder gewonnen.",
  "ar": "الفريق"
 },
 {
  "id": "fussballstar",
  "thema": "Vereine und Fans",
  "aufgabe": "5a",
  "type": "noun",
  "de": "der Fußballstar, -s",
  "speak": "der Fußballstar, die Fußballstars",
  "en": "soccer star / football star",
  "ex": "Der Fußballstar bekommt viele positive Kommentare.",
  "ar": "نجم كرة القدم"
 },
 {
  "id": "fanartikel",
  "thema": "Vereine und Fans",
  "aufgabe": "3a",
  "type": "noun",
  "de": "der Fanartikel, - (Mein Sohn kauft viele Fanartikel von seinem Lieblingsverein.)",
  "speak": "der Fanartikel, die Fanartikel",
  "en": "fan merchandise",
  "ex": "Viele Fans tragen Trikots und Schals als Fanartikel.",
  "ar": "السلع أو الأشياء التي يشتريها المعجبون أو المشجعون (مثل تى شرت يحمل اسم نادى)"
 },
 {
  "id": "treu",
  "thema": "Vereine und Fans",
  "aufgabe": "5a",
  "type": "adj",
  "de": "treu (Sie ist ein treuer Fan.)",
  "speak": "treu",
  "en": "loyal / faithful",
  "ex": "Bleib uns lange treu!",
  "ar": "مُخْلِصٌ ، وَفِيٌّ"
 },
 {
  "id": "benehmen",
  "thema": "Vereine und Fans",
  "aufgabe": "5a",
  "type": "verb",
  "de": "benehmen (sich), er benimmt, hat benommen (Er benimmt sich wie ein Fußballstar.)",
  "speak": "sich benehmen, er benimmt sich, hat sich benommen",
  "en": "to behave",
  "ex": "Ich finde dich super, weil du dich gar nicht wie ein Star benimmst.",
  "ar": "يتَصَرُّفٌ ، يسلك سلوكا"
 },
 {
  "id": "vorbild",
  "thema": "Vereine und Fans",
  "aufgabe": "5a",
  "type": "noun",
  "de": "das Vorbild, -er",
  "speak": "das Vorbild, die Vorbilder",
  "en": "role model",
  "ex": "Du spielst großartig, deshalb bist du mein Vorbild.",
  "ar": "قدوة ، نموذج ، أسوة ، المثل الأعلى"
 },
 {
  "id": "sympathisch",
  "thema": "Vereine und Fans",
  "aufgabe": "5b",
  "type": "adj",
  "de": "sympathisch",
  "speak": "sympathisch",
  "en": "likeable / friendly",
  "ex": "Er ist sehr sympathisch, deshalb hat er viele Fans.",
  "ar": "جذّاب ، لطيف"
 },
 {
  "id": "grossartig",
  "thema": "Vereine und Fans",
  "aufgabe": "3d",
  "type": "adj",
  "de": "großartig",
  "speak": "großartig",
  "en": "great / terrific / magnificent",
  "ex": "Das Tor in der 37. Minute war großartig!",
  "ar": "رائع ، عظيم"
 },
 {
  "id": "genial",
  "thema": "Vereine und Fans",
  "aufgabe": "3d",
  "type": "adj",
  "de": "genial",
  "speak": "genial",
  "en": "brilliant / ingenious",
  "ex": "Unglaublich – das Spiel war einfach genial!",
  "ar": "عبقرى"
 },
 {
  "id": "unglaublich",
  "thema": "Vereine und Fans",
  "aufgabe": "3d",
  "type": "adj",
  "de": "unglaublich (Das Spiel war unglaublich gut!)",
  "speak": "unglaublich",
  "en": "unbelievable / incredible",
  "ex": "Unglaublich – das nächste Tor ist schon gefallen!",
  "ar": "لا يمكن تصديقه ، لا يُصدّق"
 },
 {
  "id": "wahnsinn",
  "thema": "Vereine und Fans",
  "aufgabe": "3d",
  "type": "noun",
  "de": "der Wahnsinn (Sg.) (Wahnsinn! So ein tolles Spiel.)",
  "speak": "der Wahnsinn",
  "en": "madness / amazing! (exclamation)",
  "ex": "Wahnsinn, ist das gut!",
  "ar": "الهوس ، الجنون ، الخبل (شيء يدعو للجنون، هنا رائع حقاً!)"
 },
 {
  "id": "wahnsinnig_gut",
  "thema": "Vereine und Fans",
  "aufgabe": "3c",
  "type": "other",
  "de": "Das war wahnsinnig gut!",
  "speak": "Das war wahnsinnig gut!",
  "en": "That was insanely good!",
  "ex": "Das Konzert gestern Abend war wahnsinnig gut!",
  "ar": "بدرجة بالغة ؛ مجنون"
 },
 {
  "id": "hoffnung",
  "thema": "Vereine und Fans",
  "aufgabe": "3d",
  "type": "noun",
  "de": "die Hoffnung, -en",
  "speak": "die Hoffnung, die Hoffnungen",
  "en": "hope",
  "ex": "Wir haben große Hoffnung auf einen Sieg.",
  "ar": "الأمل"
 },
 {
  "id": "bestimmt",
  "thema": "Vereine und Fans",
  "aufgabe": "3d",
  "type": "other",
  "de": "bestimmt (Das nächste Mal klappt es bestimmt.)",
  "speak": "bestimmt",
  "en": "definitely / surely",
  "ex": "Komm, beim nächsten Mal wird es bestimmt besser!",
  "ar": "بالتأكيد ، أكيد (في المرة القادمة سيتم اكيد بنجاح.)"
 },
 {
  "id": "erfolg",
  "thema": "Vereine und Fans",
  "aufgabe": "1b",
  "type": "noun",
  "de": "der Erfolg, -e",
  "speak": "der Erfolg, die Erfolge",
  "en": "success",
  "ex": "Wie wichtig ist dir der Erfolg beim Sport?",
  "ar": "النجاح ، التفوق"
 },
 {
  "id": "enttaeuschung",
  "thema": "Vereine und Fans",
  "aufgabe": "3d",
  "type": "noun",
  "de": "die Enttäuschung, -en",
  "speak": "die Enttäuschung, die Enttäuschungen",
  "en": "disappointment",
  "ex": "Nach der Niederlage war die Enttäuschung riesig.",
  "ar": "خيبة أمل"
 },
 {
  "id": "verlieren",
  "thema": "Vereine und Fans",
  "aufgabe": "4",
  "type": "verb",
  "de": "verlieren, er verliert, hat verloren (Wir haben das Spiel verloren.)",
  "speak": "verlieren, er verliert, hat verloren",
  "en": "to lose",
  "ex": "Die erste Halbzeit war super, aber dann haben sie verloren.",
  "ar": "يخسر (مباراة ، مسابقة) (خسر النادى مباراة.) ؛ يفقد (لقد فقدت موبايلك.)"
 },
 {
  "id": "katastrophe",
  "thema": "Vereine und Fans",
  "aufgabe": "3d",
  "type": "noun",
  "de": "die Katastrophe, -n (Das ist eine Katastrophe!)",
  "speak": "die Katastrophe, die Katastrophen",
  "en": "catastrophe / disaster",
  "ex": "Das Spiel in der zweiten Halbzeit war wirklich eine Katastrophe.",
  "ar": "الكارثة"
 },
 {
  "id": "fussballfan",
  "thema": "Vereine und Fans",
  "aufgabe": "3b",
  "type": "noun",
  "de": "der Fußballfan, -s",
  "speak": "der Fußballfan, die Fußballfans",
  "en": "football fan",
  "ex": "Zwei Fußballfans gehen zu einem Spiel.",
  "ar": "مشجع كرة القدم"
 },
 {
  "id": "mega",
  "thema": "Vereine und Fans",
  "aufgabe": "3c",
  "type": "adj",
  "de": "mega (Das Spiel war mega schlecht!)",
  "speak": "mega",
  "en": "mega / really",
  "ex": "Ich finde die Mannschaft einfach mega!",
  "ar": "جداً ، بدرجة بالغة (المباراة كانت سيئة جداً) ؛ ممتاز ، رائع (أرى أن الفريق ممتاز!)"
 },
 {
  "id": "fanseite",
  "thema": "Vereine und Fans",
  "aufgabe": "5a",
  "type": "noun",
  "de": "die Fanseite, -n",
  "speak": "die Fanseite, die Fanseiten",
  "en": "fan page",
  "ex": "Schreiben Sie einen Kommentar für die Fanseite.",
  "ar": "موقع المعجبين ، صفحة المعجبين"
 },
 {
  "id": "was_denkst_du",
  "thema": "Vorschläge machen",
  "aufgabe": "9a",
  "type": "other",
  "de": "Was denkst du, sollen wir ...?",
  "speak": "Was denkst du, sollen wir ...?",
  "en": "What do you think, should we ...?",
  "ex": "Was denkst du, sollen wir am Sonntag ins Kino gehen?",
  "ar": "ما رأيك ، هل ...؟ (لتقديم اقتراح)",
  "arSource": "Eigene Übersetzung"
 },
 {
  "id": "wir_koennten",
  "thema": "Vorschläge machen",
  "aufgabe": "9a",
  "type": "other",
  "de": "Wir könnten ...",
  "speak": "Wir könnten ...",
  "en": "We could ...",
  "ex": "Wir könnten am Wochenende einen Ausflug machen.",
  "ar": "يمكننا أن ... ، ممكن أن ... (لتقديم اقتراح)",
  "arSource": "Eigene Übersetzung"
 },
 {
  "id": "einverstanden",
  "thema": "Vorschläge machen",
  "aufgabe": "9a",
  "type": "adj",
  "de": "einverstanden sein",
  "speak": "einverstanden sein",
  "en": "to agree / be fine with it",
  "ex": "Gehen wir zuerst klettern und danach ins Kino? — Einverstanden!",
  "ar": "موافق ، راضى بـ (هل نتقابل اليوم في الساعة الخامسة عصراً؟- موافق.)"
 },
 {
  "id": "passen",
  "thema": "Vorschläge machen",
  "aufgabe": "9a",
  "type": "verb",
  "de": "passen (So machen wir es. Das passt mir gut.)",
  "speak": "passen",
  "en": "to suit / work well",
  "ex": "Ja, Sonntag um drei passt mir sehr gut.",
  "ar": "يناسب ، يلائم (السينما يوم الإثنين؟ هذا يناسبنى جيداً.)"
 },
 {
  "id": "anreise",
  "thema": "unterwegs in D-A-CH",
  "aufgabe": "12a",
  "type": "noun",
  "de": "die Anreise, -n",
  "speak": "die Anreise, die Anreisen",
  "en": "journey / arrival / trip there",
  "ex": "Die Anreise von Zürich nach Hoch-Ybrig dauert nur 30 Minuten.",
  "ar": "الوصول"
 },
 {
  "id": "einwohner",
  "thema": "unterwegs in D-A-CH",
  "aufgabe": "13a",
  "type": "noun",
  "de": "der Einwohner, -",
  "speak": "der Einwohner, die Einwohner",
  "en": "inhabitant / resident (male)",
  "ex": "Sankt Peter-Ording hat circa 4.000 Einwohner.",
  "ar": "الساكن (السُكَّانٌ)"
 },
 {
  "id": "einwohnerin",
  "thema": "unterwegs in D-A-CH",
  "aufgabe": "13a",
  "type": "noun",
  "de": "die Einwohnerin, -nen",
  "speak": "die Einwohnerin, die Einwohnerinnen",
  "en": "inhabitant / resident (female)",
  "ex": "Viele Einwohnerinnen arbeiten im Tourismus.",
  "ar": "الساكنة (السُكَّانٌ)"
 },
 {
  "id": "entfernt",
  "thema": "unterwegs in D-A-CH",
  "aufgabe": "12a",
  "type": "adj",
  "de": "entfernt (Salzburg ist nur 40 km entfernt.)",
  "speak": "entfernt",
  "en": "away / distant",
  "ex": "Die Stadt Dresden ist nur 40 Kilometer entfernt.",
  "ar": "بعيد ، على بعد (+ مسافة)"
 },
 {
  "id": "kulturell",
  "thema": "unterwegs in D-A-CH",
  "aufgabe": "12a",
  "type": "adj",
  "de": "kulturell (Das kulturelle Angebot ist groß.)",
  "speak": "kulturell",
  "en": "cultural",
  "ex": "In der Umgebung gibt es ein großes kulturelles Angebot.",
  "ar": "ثَقافِيٌّ ، ثقافيا"
 },
 {
  "id": "faszinierend",
  "thema": "unterwegs in D-A-CH",
  "aufgabe": "12a",
  "type": "adj",
  "de": "faszinierend",
  "speak": "faszinierend",
  "en": "fascinating",
  "ex": "Der Blick von oben auf die Alpen-Landschaft ist faszinierend.",
  "ar": "خَلاّبٌ ، رائِع ، سَاحِرٌ ، فاتن"
 },
 {
  "id": "gasthaus",
  "thema": "unterwegs in D-A-CH",
  "aufgabe": "12a",
  "type": "noun",
  "de": "das Gasthaus, \"-er",
  "speak": "das Gasthaus, die Gasthäuser",
  "en": "inn / traditional restaurant",
  "ex": "Nach der Wanderung machen wir in einem gemütlichen Gasthaus Pause.",
  "ar": "المطعم"
 },
 {
  "id": "hinunter",
  "thema": "unterwegs in D-A-CH",
  "aufgabe": "12a",
  "type": "other",
  "de": "hinunter",
  "speak": "hinunter",
  "en": "down / downwards",
  "ex": "Den Weg hinunter ins Tal kann man mit dem Flying Fox fliegen.",
  "ar": "إلى أسفل"
 },
 {
  "id": "gebiet",
  "thema": "unterwegs in D-A-CH",
  "aufgabe": "12a",
  "type": "noun",
  "de": "das Gebiet, -e",
  "speak": "das Gebiet, die Gebiete",
  "en": "area / region",
  "ex": "Im Sommer ist das Gebiet ideal für Wanderungen.",
  "ar": "منطقة ، مجال"
 },
 {
  "id": "umgebung",
  "thema": "unterwegs in D-A-CH",
  "aufgabe": "12a",
  "type": "noun",
  "de": "die Umgebung, -en",
  "speak": "die Umgebung, die Umgebungen",
  "en": "surroundings / area",
  "ex": "In der Umgebung gibt es viele kleine Dörfer.",
  "ar": "المنطقة المحيطة ، البيئة المحيطة"
 },
 {
  "id": "nationalpark",
  "thema": "unterwegs in D-A-CH",
  "aufgabe": "12a",
  "type": "noun",
  "de": "der Nationalpark, -s",
  "speak": "der Nationalpark, die Nationalparks",
  "en": "national park",
  "ex": "Der Nationalpark Sächsische Schweiz liegt an der Elbe.",
  "ar": "حديقة وطنية ، مَحميّة طبيعية"
 },
 {
  "id": "tal",
  "thema": "unterwegs in D-A-CH",
  "aufgabe": "12a",
  "type": "noun",
  "de": "das Tal, \"-er",
  "speak": "das Tal, die Täler",
  "en": "valley",
  "ex": "Am Anfang ist das Tal noch breit, dann wird es enger.",
  "ar": "الوادى"
 },
 {
  "id": "hoehle",
  "thema": "unterwegs in D-A-CH",
  "aufgabe": "12a",
  "type": "noun",
  "de": "die Höhle, -n",
  "speak": "die Höhle, die Höhlen",
  "en": "cave",
  "ex": "In der Eishöhle Werfen ist es auch im Sommer kalt.",
  "ar": "كَهْف ، غَارٌ"
 },
 {
  "id": "fuehrer",
  "thema": "unterwegs in D-A-CH",
  "aufgabe": "12a",
  "type": "noun",
  "de": "der Führer, - (Sie wandern mit einem Führer durch die Höhle.)",
  "speak": "der Führer, die Führer",
  "en": "guide (male)",
  "ex": "Die Besucher wandern mit einem Führer durch die Eishöhle.",
  "ar": "مُرشد ، قائِد ، زَعِيم"
 },
 {
  "id": "fuehrerin",
  "thema": "unterwegs in D-A-CH",
  "aufgabe": "12a",
  "type": "noun",
  "de": "die Führerin, -nen",
  "speak": "die Führerin, die Führerinnen",
  "en": "guide (female)",
  "ex": "Unsere Führerin hat uns viel über die Geschichte erzählt.",
  "ar": "مُرشدة ، قائِدة ، زَعِيمة"
 },
 {
  "id": "temperatur",
  "thema": "unterwegs in D-A-CH",
  "aufgabe": "12a",
  "type": "noun",
  "de": "die Temperatur, -en (Die Temperatur liegt unter null Grad.)",
  "speak": "die Temperatur, die Temperaturen",
  "en": "temperature",
  "ex": "In der Eishöhle liegt die Temperatur fast immer unter null Grad.",
  "ar": "درجة الحرارة"
 },
 {
  "id": "nebel",
  "thema": "unterwegs in D-A-CH",
  "aufgabe": "12a",
  "type": "noun",
  "de": "der Nebel, -",
  "speak": "der Nebel",
  "en": "fog / mist",
  "ex": "Auch im Herbst bei Nebel ist die Landschaft wunderschön.",
  "ar": "الضباب"
 },
 {
  "id": "stark",
  "thema": "unterwegs in D-A-CH",
  "aufgabe": "5c",
  "type": "adj",
  "de": "stark (Heute regnet es stark.)",
  "speak": "stark",
  "en": "heavy / strong",
  "ex": "Es regnet stark, trotzdem geht sie joggen.",
  "ar": "قوى ، شديد ؛ بقوة ، بشدة (تمطر اليوم بقوة.)"
 },
 {
  "id": "trocken",
  "thema": "unterwegs in D-A-CH",
  "aufgabe": "12a",
  "type": "adj",
  "de": "trocken (Heute bleibt es trocken.)",
  "speak": "trocken",
  "en": "dry",
  "ex": "Die Höhle ist trocken, aber ziemlich kalt.",
  "ar": "جاف"
 },
 {
  "id": "band",
  "thema": "unterwegs in D-A-CH",
  "aufgabe": "12a",
  "type": "noun",
  "de": "das Band, \"-er (das Grüne Band)",
  "speak": "das Band, die Bänder",
  "en": "ribbon / belt",
  "ex": "Das Grüne Band geht von der Ostsee bis Bayern.",
  "ar": "الشريط ؛ الفرقة الموسيقية (الشريط الأخضر)"
 },
 {
  "id": "bergstation",
  "thema": "unterwegs in D-A-CH",
  "aufgabe": "12a",
  "type": "noun",
  "de": "die Bergstation, -en",
  "speak": "die Bergstation, die Bergstationen",
  "en": "mountain station",
  "ex": "Man fährt mit der Seilbahn zur Bergstation „Sternen“.",
  "ar": "محطة قطار فى أعلى الجبل"
 },
 {
  "id": "eishoehle",
  "thema": "unterwegs in D-A-CH",
  "aufgabe": "12a",
  "type": "noun",
  "de": "die Eishöhle, -n",
  "speak": "die Eishöhle, die Eishöhlen",
  "en": "ice cave",
  "ex": "In der Eishöhle liegt die Temperatur fast immer unter null Grad.",
  "ar": "كهف جليدي"
 },
 {
  "id": "fest",
  "thema": "unterwegs in D-A-CH",
  "aufgabe": "12a",
  "type": "adj",
  "de": "fest (Zum Wandern brauchen Sie feste Schuhe.)",
  "speak": "fest",
  "en": "sturdy",
  "ex": "Zum Wandern brauchen Sie feste Schuhe.",
  "ar": "ثابت ، مُحْكَمٌ (للمشى تحتاج إلى حذاء ثابت.)"
 },
 {
  "id": "gehen_bis",
  "thema": "unterwegs in D-A-CH",
  "aufgabe": "12a",
  "type": "verb",
  "de": "gehen, er geht, ist gegangen (Das Band geht von der Ostsee bis Bayern.)",
  "speak": "gehen, er geht, ist gegangen",
  "en": "to go / run (from … to)",
  "ex": "Das Band geht von der Ostsee bis Bayern.",
  "ar": "يذهب ، يمشى ، يسير (هذا الشريط يسير من بحر البلطيق حتى بافاريا.)"
 },
 {
  "id": "grenzgebiet",
  "thema": "unterwegs in D-A-CH",
  "aufgabe": "12a",
  "type": "noun",
  "de": "das Grenzgebiet, -e",
  "speak": "das Grenzgebiet, die Grenzgebiete",
  "en": "border area",
  "ex": "Niemand durfte im Grenzgebiet sein.",
  "ar": "منطقة الحدود"
 },
 {
  "id": "land",
  "thema": "unterwegs in D-A-CH",
  "aufgabe": "12a",
  "type": "noun",
  "de": "das Land (Sg.) (Das Grüne Band ist ein Streifen Land.)",
  "speak": "das Land",
  "en": "land",
  "ex": "Das Grüne Band ist ein Streifen Land.",
  "ar": "أرض ، يابسة ؛ بلد ، دولة ، قطر (الشريط الأخضر هو قطاع من اليابسة.)"
 },
 {
  "id": "sommertag",
  "thema": "unterwegs in D-A-CH",
  "aufgabe": "12a",
  "type": "noun",
  "de": "der Sommertag, -e",
  "speak": "der Sommertag, die Sommertage",
  "en": "summer’s day",
  "ex": "Wandern an einem sonnigen Sommertag?",
  "ar": "يوم من أيام الصيف"
 },
 {
  "id": "streifen",
  "thema": "unterwegs in D-A-CH",
  "aufgabe": "12a",
  "type": "noun",
  "de": "der Streifen, -",
  "speak": "der Streifen, die Streifen",
  "en": "strip / stripe",
  "ex": "Das Grüne Band ist ein Streifen Land quer durch Deutschland.",
  "ar": "شريط ، خط ، شريحة طولية"
 },
 {
  "id": "tschechisch",
  "thema": "unterwegs in D-A-CH",
  "aufgabe": "12a",
  "type": "adj",
  "de": "tschechisch",
  "speak": "tschechisch",
  "en": "Czech",
  "ex": "Man kann auch auf der tschechischen Seite wandern.",
  "ar": "تشيكى (نسبة إلى دولة التشيك)"
 },
 {
  "id": "unter",
  "thema": "unterwegs in D-A-CH",
  "aufgabe": "12a",
  "type": "other",
  "de": "unter (+ D.) (unter null Grad)",
  "speak": "unter",
  "en": "below",
  "ex": "In der Höhle liegt die Temperatur fast immer unter null Grad.",
  "ar": "تحت ، أسفل (تقع درجة الحرارة في الكهف دائما تحت الصفر.)"
 },
 {
  "id": "wanderweg",
  "thema": "unterwegs in D-A-CH",
  "aufgabe": "12a",
  "type": "noun",
  "de": "der Wanderweg, -e",
  "speak": "der Wanderweg, die Wanderwege",
  "en": "hiking trail",
  "ex": "Es gibt viele Wanderwege an der Elbe.",
  "ar": "طريق السير على الأقدام ، مسار التجول"
 },
 {
  "id": "ausser",
  "thema": "andere wichtige Wörter und Wendungen",
  "aufgabe": "5a",
  "type": "other",
  "de": "außer (+ D.)",
  "speak": "außer",
  "en": "except (for) / besides",
  "ex": "Außer dir haben heute alle schlecht gespielt.",
  "ar": "ما عدا ، باستثناء"
 },
 {
  "id": "ausfallen",
  "thema": "andere wichtige Wörter und Wendungen",
  "aufgabe": "4",
  "type": "verb",
  "de": "aus|fallen, er fällt aus, ist ausgefallen (Das Spiel fällt leider aus.)",
  "speak": "ausfallen, er fällt aus, ist ausgefallen",
  "en": "to be canceled",
  "ex": "Das Konzert fällt aus, weil der Sänger krank ist.",
  "ar": "يتم الغاء ، لا ينعقد ، يُلْغَى"
 },
 {
  "id": "deshalb",
  "thema": "andere wichtige Wörter und Wendungen",
  "aufgabe": "5a",
  "type": "other",
  "de": "deshalb",
  "speak": "deshalb",
  "en": "therefore / that's why",
  "ex": "Du warst dabei, deshalb haben wir gewonnen!",
  "ar": "لذلك ، لهذا السبب"
 },
 {
  "id": "trotzdem",
  "thema": "andere wichtige Wörter und Wendungen",
  "aufgabe": "5a",
  "type": "other",
  "de": "trotzdem",
  "speak": "trotzdem",
  "en": "nevertheless / even so",
  "ex": "Es war sehr kalt, trotzdem haben wir eine Tour gemacht.",
  "ar": "على الرغم من ذلك"
 },
 {
  "id": "basteln",
  "thema": "andere wichtige Wörter und Wendungen",
  "aufgabe": "2b",
  "type": "verb",
  "de": "basteln",
  "speak": "basteln",
  "en": "to do crafts / make things",
  "ex": "Ich bastle gern und mache Ketten aus verschiedenen Materialien.",
  "ar": "يمارس هواية تجميع وتركيب ألعاب أو مشغولات يدوية"
 },
 {
  "id": "kette",
  "thema": "andere wichtige Wörter und Wendungen",
  "aufgabe": "2b",
  "type": "noun",
  "de": "die Kette, -n",
  "speak": "die Kette, die Ketten",
  "en": "necklace / chain",
  "ex": "Sie hat eine schöne Kette aus Holzperlen gebastelt.",
  "ar": "السلسلة"
 },
 {
  "id": "material",
  "thema": "andere wichtige Wörter und Wendungen",
  "aufgabe": "2b",
  "type": "noun",
  "de": "das Material, -ien",
  "speak": "das Material, die Materialien",
  "en": "material",
  "ex": "Ich mache Ketten aus verschiedenen Materialien.",
  "ar": "المواد"
 },
 {
  "id": "zurueckgeben",
  "thema": "andere wichtige Wörter und Wendungen",
  "aufgabe": "11a",
  "type": "verb",
  "de": "zurück|geben, er gibt zurück, hat zurückgegeben",
  "speak": "zurückgeben, er gibt zurück, hat zurückgegeben",
  "en": "to give back / return",
  "ex": "Ich habe dem Trainer den Helm schon gestern zurückgegeben.",
  "ar": "يُرْجِع"
 },
 {
  "id": "bewachen",
  "thema": "andere wichtige Wörter und Wendungen",
  "aufgabe": "12a",
  "type": "verb",
  "de": "bewachen",
  "speak": "bewachen",
  "en": "to guard / watch over",
  "ex": "Bis 1989 hat man die Grenze sehr streng bewacht.",
  "ar": "يحرس"
 },
 {
  "id": "staat",
  "thema": "andere wichtige Wörter und Wendungen",
  "aufgabe": "12a",
  "type": "noun",
  "de": "der Staat, -en",
  "speak": "der Staat, die Staaten",
  "en": "state / country",
  "ex": "Hier war die Grenze zwischen den beiden deutschen Staaten.",
  "ar": "الدولة"
 },
 {
  "id": "kanton",
  "thema": "andere wichtige Wörter und Wendungen",
  "aufgabe": "12a",
  "type": "noun",
  "de": "der Kanton, -e",
  "speak": "der Kanton, die Kantone",
  "en": "canton (Swiss administrative division)",
  "ex": "Hoch-Ybrig liegt im Schweizer Kanton Schwyz.",
  "ar": "مُقاطَعة ، إقْلِيمٌ"
 },
 {
  "id": "cousin",
  "thema": "andere wichtige Wörter und Wendungen",
  "aufgabe": "8a",
  "type": "noun",
  "de": "der Cousin, -s",
  "speak": "der Cousin, die Cousins",
  "en": "cousin (male)",
  "ex": "Mein Cousin spielt am Wochenende Fußball.",
  "ar": "ابن العم أو العمة أو الخال أو الخالة"
 },
 {
  "id": "cousine",
  "thema": "andere wichtige Wörter und Wendungen",
  "aufgabe": "8a",
  "type": "noun",
  "de": "die Cousine, -n",
  "speak": "die Cousine, die Cousinen",
  "en": "cousin (female)",
  "ex": "Amelie telefoniert mit ihrer Cousine Selina.",
  "ar": "ابنة العم أو العمة أو الخال أو الخالة"
 },
 {
  "id": "sendung",
  "thema": "andere wichtige Wörter und Wendungen",
  "aufgabe": "1b",
  "type": "noun",
  "de": "die Sendung, -en",
  "speak": "die Sendung, die Sendungen",
  "en": "broadcast / show / program",
  "ex": "Im Radio kommt heute eine Sendung über Sport.",
  "ar": "البث ، البرنامج"
 },
 {
  "id": "antwort_geben",
  "thema": "andere wichtige Wörter und Wendungen",
  "aufgabe": "10a",
  "type": "verb",
  "de": "eine Antwort geben",
  "speak": "eine Antwort geben",
  "en": "to give an answer",
  "ex": "Auf Frage 5 gibt Amelie keine Antwort.",
  "ar": "يعْطَى (يعطى إجابةَ)"
 },
 {
  "id": "hinweis",
  "thema": "andere wichtige Wörter und Wendungen",
  "aufgabe": "12a",
  "type": "noun",
  "de": "der Hinweis, -e",
  "speak": "der Hinweis, die Hinweise",
  "en": "clue / hint / sign",
  "ex": "Am Grünen Band findet man viele Hinweise auf die Geschichte.",
  "ar": "الإرشاد (الإرشادات ، التعليمات)"
 },
 {
  "id": "quer",
  "thema": "andere wichtige Wörter und Wendungen",
  "aufgabe": "12a",
  "type": "other",
  "de": "quer",
  "speak": "quer",
  "en": "across / diagonally",
  "ex": "Das Grüne Band ist ein Streifen Land quer durch Deutschland.",
  "ar": "عَبْر"
 },
 {
  "id": "uebermorgen",
  "thema": "andere wichtige Wörter und Wendungen",
  "aufgabe": "11a",
  "type": "other",
  "de": "übermorgen",
  "speak": "übermorgen",
  "en": "the day after tomorrow",
  "ex": "Klar, ich gebe dir die Flasche übermorgen zurück.",
  "ar": "بعد غد"
 },
 {
  "id": "neulich",
  "thema": "andere wichtige Wörter und Wendungen",
  "aufgabe": "9b",
  "type": "other",
  "de": "neulich",
  "speak": "neulich",
  "en": "recently / the other day",
  "ex": "Sie haben neulich den Führerschein gemacht.",
  "ar": "مؤخرا ، حديثا"
 },
 {
  "id": "verstaerken",
  "thema": "andere wichtige Wörter und Wendungen",
  "aufgabe": "3c",
  "type": "verb",
  "de": "verstärken",
  "speak": "verstärken",
  "en": "to intensify",
  "ex": "Mit „wahnsinnig“ kann man eine Aussage verstärken.",
  "ar": "يدعم ، يقوى"
 },
 {
  "id": "geben_konzert",
  "thema": "andere wichtige Wörter und Wendungen",
  "aufgabe": "4",
  "type": "verb",
  "de": "geben, er gibt, hat gegeben (ein Konzert geben)",
  "speak": "geben, er gibt, hat gegeben",
  "en": "to give (a concert)",
  "ex": "Meine Lieblingsband gibt ein Konzert.",
  "ar": "يعقد ، يقيم (ستقيم فرقتى المفضلة حفلا موسيقيا.)"
 },
 {
  "id": "folge",
  "thema": "andere wichtige Wörter und Wendungen",
  "aufgabe": "5b",
  "type": "noun",
  "de": "die Folge, -n",
  "speak": "die Folge, die Folgen",
  "en": "consequence",
  "ex": "„deshalb“ zeigt eine Folge.",
  "ar": "النتيجة ، العاقبة"
 },
 {
  "id": "kontrast",
  "thema": "andere wichtige Wörter und Wendungen",
  "aufgabe": "5b",
  "type": "noun",
  "de": "der Kontrast, -e",
  "speak": "der Kontrast, die Kontraste",
  "en": "contrast",
  "ex": "Zwischen Schwarz und Weiß ist ein großer Kontrast.",
  "ar": "تَعَارُضٌ ، تباين"
 },
 {
  "id": "widerspruch",
  "thema": "andere wichtige Wörter und Wendungen",
  "aufgabe": "5b",
  "type": "noun",
  "de": "der Widerspruch, \"-e",
  "speak": "der Widerspruch, die Widersprüche",
  "en": "contradiction",
  "ex": "„trotzdem“ zeigt einen Widerspruch.",
  "ar": "تناقض ، اعتراض ؛ نقض (قانونى)"
 },
 {
  "id": "info",
  "thema": "andere wichtige Wörter und Wendungen",
  "aufgabe": "10a",
  "type": "noun",
  "de": "die Info, -s (= Information)",
  "speak": "die Info, die Infos",
  "en": "info",
  "ex": "Schickst du mir noch Infos?",
  "ar": "اختصار لكلمة مَعْلُومَات"
 },
 {
  "id": "usw",
  "thema": "andere wichtige Wörter und Wendungen",
  "aufgabe": "11b",
  "type": "other",
  "de": "usw. (und so weiter)",
  "speak": "und so weiter",
  "en": "etc.",
  "ex": "Man kann hier wandern, klettern, Rad fahren usw.",
  "ar": "اختصار لعبارة (وهكذا ، إلخ ...، إلى آخره)"
 },
 {
  "id": "eineinhalb",
  "thema": "andere wichtige Wörter und Wendungen",
  "aufgabe": "12a",
  "type": "other",
  "de": "eineinhalb",
  "speak": "eineinhalb",
  "en": "one and a half",
  "ex": "Für die Wanderung brauchen Sie etwa eineinhalb Stunden.",
  "ar": "واحد ونصف"
 },
 {
  "id": "wortfamilie",
  "thema": "andere wichtige Wörter und Wendungen",
  "aufgabe": "12a",
  "type": "noun",
  "de": "die Wortfamilie, -n",
  "speak": "die Wortfamilie, die Wortfamilien",
  "en": "word family",
  "ex": "„wandern“ und „die Wanderung“ gehören zu einer Wortfamilie.",
  "ar": "عائلة الكلمة"
 },
 {
  "id": "ueber",
  "thema": "andere wichtige Wörter und Wendungen",
  "aufgabe": "13a",
  "type": "other",
  "de": "über (das ganze Jahr über)",
  "speak": "über",
  "en": "throughout",
  "ex": "Man kann hier das ganze Jahr über Sport machen.",
  "ar": "طوال ، خلال ، على مدار (على مدار السنة)"
 }
];
  const PAGE_MAP = {"kb_1a": 26, "kb_1b": 26, "kb_2a": 27, "kb_2b": 27, "kb_3a": 28, "kb_3b": 28, "kb_3c": 28, "kb_3d": 28, "kb_4": 28, "kb_5a": 29, "kb_5b": 29, "kb_5c": 29, "kb_6": 29, "kb_7a_7b": 29, "kb_8a": 30, "kb_8b": 30, "kb_9a": 30, "kb_9b": 30, "kb_10a": 31, "kb_10b": 31, "kb_10c": 31, "kb_10d": 31, "kb_11a": 31, "kb_11b": 31, "kb_12a_12b": 32, "kb_13a": 32, "kb_13b_13c": 33, "kb_14a": 34, "kb_14b": 34, "kb_14c": 34, "kb_15a": 34, "kb_15b": 34, "kb_16a": 34, "kb_16b": 34, "ub_1a": 102, "ub_1b": 102, "ub_1c": 102, "ub_2a": 103, "ub_2b": 103, "ub_2c": 103, "ub_3": 104, "ub_4": 104, "ub_5a": 105, "ub_5b": 105, "ub_5c": 105, "ub_5d": 105, "ub_6": 106, "ub_7a_7b": 106, "ub_8a": 107, "ub_8b": 107, "ub_9a": 107, "ub_9b_9c": 107, "ub_9d": 108, "ub_10a": 108, "ub_10b": 108, "ub_10c": 109, "ub_11a": 109, "ub_11b": 109, "ub_11c": 109, "ub_12a": 110, "ub_12b": 110, "ub_12c": 110, "ub_13": 110, "ub_r1": 111, "ub_r2": 111, "ub_r3": 111, "ub_lws1": 113, "ub_lws2": 113};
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
  "topic": "Sportlich, sportlich!",
  "tasks": [
   "kb_1a",
   "kb_1b"
  ],
  "img": "assets/kap9_v2/bg/kb26.webp"
 },
 {
  "page": 27,
  "word": "siebenundzwanzig",
  "side": "odd",
  "topic": "Sportlich, sportlich!",
  "tasks": [
   "kb_2a",
   "kb_2b"
  ],
  "img": "assets/kap9_v2/bg/kb27.webp"
 },
 {
  "page": 28,
  "word": "achtundzwanzig",
  "side": "even",
  "topic": "Ich bin Fan von …",
  "tasks": [
   "kb_3a",
   "kb_3b",
   "kb_3c",
   "kb_3d",
   "kb_4"
  ],
  "img": "assets/kap9_v2/bg/kb28.webp"
 },
 {
  "page": 29,
  "word": "neunundzwanzig",
  "side": "odd",
  "topic": "Ich bin Fan von …",
  "tasks": [
   "kb_5a",
   "kb_5b",
   "kb_5c",
   "kb_6",
   "kb_7a_7b"
  ],
  "img": "assets/kap9_v2/bg/kb29.webp"
 },
 {
  "page": 30,
  "word": "dreißig",
  "side": "even",
  "topic": "Auf zum Sport!",
  "tasks": [
   "kb_8a",
   "kb_8b",
   "kb_9a",
   "kb_9b"
  ],
  "img": "assets/kap9_v2/bg/kb30.webp"
 },
 {
  "page": 31,
  "word": "einunddreißig",
  "side": "odd",
  "topic": "Auf zum Sport!",
  "tasks": [
   "kb_10a",
   "kb_10b",
   "kb_10c",
   "kb_10d",
   "kb_11a",
   "kb_11b"
  ],
  "img": "assets/kap9_v2/bg/kb31.webp"
 },
 {
  "page": 32,
  "word": "zweiunddreißig",
  "side": "even",
  "topic": "Ein Ort für Sport",
  "tasks": [
   "kb_12a_12b",
   "kb_13a"
  ],
  "img": "assets/kap9_v2/bg/kb32.webp"
 },
 {
  "page": 33,
  "word": "dreiunddreißig",
  "side": "odd",
  "topic": "Ein Ort für Sport",
  "tasks": [
   "kb_13b_13c"
  ],
  "img": "assets/kap9_v2/bg/kb33.webp"
 },
 {
  "page": 34,
  "word": "vierunddreißig",
  "side": "even",
  "topic": "Die Netzwerk-WG",
  "tasks": [
   "kb_14a",
   "kb_14b",
   "kb_14c",
   "kb_15a",
   "kb_15b",
   "kb_16a",
   "kb_16b"
  ],
  "img": "assets/kap9_v2/bg/kb34.webp"
 },
 {
  "page": 35,
  "word": "fünfunddreißig",
  "side": "odd",
  "topic": "Kurz und klar",
  "tasks": [],
  "img": "assets/kap9_v2/bg/kb35.webp"
 }
];
  const ubPages = [
 {
  "page": 102,
  "word": "einhundertzwei",
  "side": "even",
  "topic": "Sportlich, sportlich!",
  "tasks": [
   "ub_1a",
   "ub_1b",
   "ub_1c"
  ],
  "img": "assets/kap9_v2/bg/ub102.webp"
 },
 {
  "page": 103,
  "word": "einhundertdrei",
  "side": "odd",
  "topic": "Mein Lieblings…",
  "tasks": [
   "ub_2a",
   "ub_2b",
   "ub_2c"
  ],
  "img": "assets/kap9_v2/bg/ub103.webp"
 },
 {
  "page": 104,
  "word": "einhundertvier",
  "side": "even",
  "topic": "Ich bin Fan von …",
  "tasks": [
   "ub_3",
   "ub_4"
  ],
  "img": "assets/kap9_v2/bg/ub104.webp"
 },
 {
  "page": 105,
  "word": "einhundertfünf",
  "side": "odd",
  "topic": "Ich bin Fan von …",
  "tasks": [
   "ub_5a",
   "ub_5b",
   "ub_5c",
   "ub_5d"
  ],
  "img": "assets/kap9_v2/bg/ub105.webp"
 },
 {
  "page": 106,
  "word": "einhundertsechs",
  "side": "even",
  "topic": "Zeitungstext · Aussprache",
  "tasks": [
   "ub_6",
   "ub_7a_7b"
  ],
  "img": "assets/kap9_v2/bg/ub106.webp"
 },
 {
  "page": 107,
  "word": "einhundertsieben",
  "side": "odd",
  "topic": "Auf zum Sport!",
  "tasks": [
   "ub_8a",
   "ub_8b",
   "ub_9a",
   "ub_9b_9c"
  ],
  "img": "assets/kap9_v2/bg/ub107.webp"
 },
 {
  "page": 108,
  "word": "einhundertacht",
  "side": "even",
  "topic": "Auf zum Sport!",
  "tasks": [
   "ub_9d",
   "ub_10a",
   "ub_10b"
  ],
  "img": "assets/kap9_v2/bg/ub108.webp"
 },
 {
  "page": 109,
  "word": "einhundertneun",
  "side": "odd",
  "topic": "Auf zum Sport!",
  "tasks": [
   "ub_10c",
   "ub_11a",
   "ub_11b",
   "ub_11c"
  ],
  "img": "assets/kap9_v2/bg/ub109.webp"
 },
 {
  "page": 110,
  "word": "einhundertzehn",
  "side": "even",
  "topic": "Ein Ort für Sport",
  "tasks": [
   "ub_12a",
   "ub_12b",
   "ub_12c",
   "ub_13"
  ],
  "img": "assets/kap9_v2/bg/ub110.webp"
 },
 {
  "page": 111,
  "word": "einhundertelf",
  "side": "odd",
  "topic": "Das kann ich nach Kapitel 9",
  "tasks": [
   "ub_r1",
   "ub_r2",
   "ub_r3"
  ],
  "img": "assets/kap9_v2/bg/ub111.webp"
 },
 {
  "page": 112,
  "word": "einhundertzwölf",
  "side": "even",
  "topic": "Lernwortschatz",
  "tasks": [],
  "img": "assets/kap9_v2/bg/ub112.webp"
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
  "img": "assets/kap9_v2/bg/ub113.webp"
 }
];
  window.BOOK_CHAPTER_DATA = {
    config: CHAPTER_CONFIG, audioTracks: AUDIO_TRACKS, videoScenes: VIDEO_SCENES,
    grammarCards: GRAMMAR_CARDS, redemittelCards: REDEMITTEL_CARDS, modules: MODULES,
    tasksById, allTasks, vocabData: VOCAB_DATA, onlineExercises: ONLINE_EXERCISES,
    extraMedia: EXTRA_MEDIA, kbPages, ubPages
  };
})();
